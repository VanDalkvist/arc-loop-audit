import { DatabaseSync } from "node:sqlite";
import {
  ERROR_CODES,
  ISSUE_CODES,
  SUPPORTED_DURABLE_TABLES,
  SUPPORTED_INPUT_FORMAT_VERSION,
  SUPPORTED_RECORD_VERSION,
  SUPPORTED_STORE_SCHEMA_VERSION,
} from "./constants.mjs";
import { PiReaderError } from "./errors.mjs";

const CORE_TABLES = ["chord_store_schema", "chord_meta", "chord_tables", "chord_documents", "chord_revisions"];
const CHORD_DOCUMENT_COLUMNS = [
  "id",
  "owner",
  "namespace",
  "kind",
  "key",
  "history",
  "created_at",
  "retired_at",
  "revision",
  "version",
  "fingerprint",
  "host",
];
const CHORD_REVISION_COLUMNS = ["document_id", "seq", "kind", "version", "content"];

function quoteIdent(name) {
  return `"${name.replaceAll('"', '""')}"`;
}

function unsupported(codes) {
  return { kind: "unsupported", codes: [...new Set(codes)].sort() };
}

function tableNames(db) {
  const rows = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all();
  return new Set(rows.map((row) => row.name).filter((name) => typeof name === "string"));
}

function tableColumns(db, table) {
  const rows = db.prepare(`PRAGMA table_info(${quoteIdent(table)})`).all();
  return new Set(rows.map((row) => row.name).filter((name) => typeof name === "string"));
}

function distinctColumnValues(db, table, column) {
  const rows = db.prepare(`SELECT DISTINCT ${column} AS v FROM ${quoteIdent(table)}`).all();
  return rows.map((row) => row.v);
}

/**
 * Version-gated acceptance check. Runs on the private working copy only.
 * Corrupt/not-SQLite input throws a safe PiReaderError; a valid SQLite database whose
 * Chord/Durable versions are not the supported Pi Roam 1.12.0 layout returns an
 * explicit unsupported result (never zeros or success).
 */
export function gateSnapshot(workingPath) {
  let db;
  try {
    db = new DatabaseSync(workingPath, { readOnly: true });
  } catch {
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_CORRUPT);
  }
  try {
    let checkRows;
    try {
      checkRows = db.prepare("PRAGMA quick_check(1)").all();
    } catch {
      throw new PiReaderError(ERROR_CODES.SNAPSHOT_CORRUPT);
    }
    const firstValue = checkRows.length > 0 ? Object.values(checkRows[0])[0] : undefined;
    if (firstValue !== "ok") {
      throw new PiReaderError(ERROR_CODES.SNAPSHOT_CORRUPT);
    }

    let tables;
    try {
      tables = tableNames(db);
    } catch {
      throw new PiReaderError(ERROR_CODES.SNAPSHOT_CORRUPT);
    }

    if (!tables.has("chord_store_schema")) {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }

    let encodingRow;
    try {
      encodingRow = db.prepare("PRAGMA encoding").get();
    } catch {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }
    if (!encodingRow || encodingRow.encoding !== "UTF-8") {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }

    let schemaVersion;
    try {
      const row = db.prepare("SELECT version FROM chord_store_schema WHERE singleton = 1").get();
      schemaVersion = row ? row.version : undefined;
    } catch {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }
    if (schemaVersion !== SUPPORTED_STORE_SCHEMA_VERSION) {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }

    for (const table of CORE_TABLES.slice(1)) {
      if (!tables.has(table)) {
        return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
      }
    }

    try {
      const docColumns = tableColumns(db, "chord_documents");
      const revColumns = tableColumns(db, "chord_revisions");
      if (
        CHORD_DOCUMENT_COLUMNS.some((column) => !docColumns.has(column)) ||
        CHORD_REVISION_COLUMNS.some((column) => !revColumns.has(column))
      ) {
        return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
      }
    } catch {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }

    let meta;
    try {
      meta = db.prepare("SELECT last_seq, next_id FROM chord_meta WHERE singleton = 1").get();
    } catch {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }
    if (
      !meta ||
      !Number.isSafeInteger(meta.last_seq) ||
      meta.last_seq < 0 ||
      !Number.isSafeInteger(meta.next_id) ||
      meta.next_id < 0
    ) {
      return unsupported([ISSUE_CODES.UNSUPPORTED_STORE_SCHEMA]);
    }

    for (const table of Object.keys(SUPPORTED_DURABLE_TABLES)) {
      if (!tables.has(table)) {
        return unsupported([ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES]);
      }
    }

    let definitions = new Map();
    try {
      for (const row of db.prepare("SELECT name, definition FROM chord_tables").all()) {
        if (typeof row.name === "string" && typeof row.definition === "string") {
          definitions.set(row.name, row.definition);
        }
      }
    } catch {
      return unsupported([ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES]);
    }

    const issues = new Set();
    for (const [table, spec] of Object.entries(SUPPORTED_DURABLE_TABLES)) {
      const rawDefinition = definitions.get(table);
      if (rawDefinition === undefined) {
        issues.add(ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES);
        continue;
      }
      let definition;
      try {
        definition = JSON.parse(rawDefinition);
      } catch {
        return unsupported([ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES]);
      }
      if (definition === null || typeof definition !== "object" || Array.isArray(definition)) {
        return unsupported([ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES]);
      }
      if (definition.table !== table || (definition.state !== undefined && definition.state !== "ready")) {
        issues.add(ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES);
        continue;
      }
      if (definition.version !== spec.version) {
        issues.add(ISSUE_CODES.UNSUPPORTED_TABLE_VERSION);
        continue;
      }
      if (spec.recordColumn) {
        const recordColumn = definition.columns && definition.columns.record;
        if (
          !recordColumn ||
          typeof recordColumn !== "object" ||
          recordColumn.version !== SUPPORTED_RECORD_VERSION
        ) {
          issues.add(ISSUE_CODES.UNSUPPORTED_RECORD_VERSION);
          continue;
        }
      }
      let columns;
      try {
        columns = tableColumns(db, table);
      } catch {
        issues.add(ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES);
        continue;
      }
      if (spec.columns.some((column) => !columns.has(column))) {
        issues.add(ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES);
        continue;
      }
      try {
        // Chord 1.12.0 rows.js/table-migration.js: "record$v" is the json(record) column
        // version (1 in this Durable layout), while "$v" is stamped with the table
        // definition version (1 for v1 tables; 2 for tasks/submissions v2). Empty
        // tables have no rows to check; any other value is unsupported.
        if (spec.recordColumn) {
          const recordVersions = distinctColumnValues(db, table, '"record$v"');
          if (recordVersions.some((value) => value !== SUPPORTED_RECORD_VERSION)) {
            issues.add(ISSUE_CODES.UNSUPPORTED_RECORD_VERSION);
          }
        }
        const rowVersions = distinctColumnValues(db, table, '"$v"');
        if (rowVersions.some((value) => value !== spec.version)) {
          issues.add(ISSUE_CODES.UNSUPPORTED_RECORD_VERSION);
        }
      } catch {
        issues.add(ISSUE_CODES.UNSUPPORTED_DURABLE_TABLES);
      }
    }

    if (issues.size > 0) {
      return unsupported([...issues]);
    }

    return {
      kind: "supported",
      storeSchemaVersion: SUPPORTED_STORE_SCHEMA_VERSION,
      inputFormatVersion: SUPPORTED_INPUT_FORMAT_VERSION,
    };
  } finally {
    try {
      db.close();
    } catch {
      // ignore close failure
    }
  }
}
