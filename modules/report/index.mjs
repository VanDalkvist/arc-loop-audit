// Arc Loop Audit · report module
//
// Pure deterministic comparison map composer and Markdown renderer.
// No filesystem, shell, SQLite, network, clock, randomness, Pi or Arc Loop
// core imports. Inputs are portable metadata-only report facts; missing data
// stays unknown/unsupported (never zero or success).

import {
  STATE,
  BASIS,
  canonicalJson,
  sha256Hex,
  projectSnapshot,
} from "../projection/index.mjs";
import {
  defaultFrozenInput,
  FROZEN_SOURCE,
  LEGACY_STATES,
} from "./frozen.mjs";
import { renderMarkdown } from "./render.mjs";
import { metricBoundary } from "./metrics.mjs";

export {
  STATE,
  BASIS,
  canonicalJson,
  sha256Hex,
  renderMarkdown,
  defaultFrozenInput,
  FROZEN_SOURCE,
};

export const SCHEMA = Object.freeze({
  reportInput: "arc-loop-audit.report-input",
  map: "arc-loop-audit.map",
  projection: "arc-loop-audit.projection",
  snapshot: "arc-loop-audit.snapshot",
  version: 1,
});

export class ReportInputError extends Error {
  constructor(code, detail) {
    super(`${code}: ${detail}`);
    this.name = "ReportInputError";
    this.code = code;
    this.detail = detail;
  }
}

function fail(code, detail) {
  throw new ReportInputError(code, detail);
}

const isObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const HEX64 = /^[0-9a-f]{64}$/;
const SAFE_TOKEN = /^[A-Za-z0-9][A-Za-z0-9._:#-]{0,127}$/;
const SAFE_LABEL_TOKEN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;
const SAFE_ROW_TOKEN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,47}$/;
const SAFE_ROLE_TOKEN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;
const SAFE_METRIC = /^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$/;
const LOCAL_PATH_SEGMENTS = /\/+(?:Users|home|private|tmp|var|opt|root|etc|mnt|media|Volumes|usr|bin|srv|Library|System|Applications)\//iu;
const LOCAL_PATH_TRAVERSAL = /(?:^|[\\/])\.\.(?:[\\/]|$)/u;
const LOCAL_PATH_DRIVE = /(?:^|[\\/\s"'([=:,])[A-Za-z]:[\\/]/u;
const LOCAL_PATH_UNC = /\\\\[^\\\s]+\\/u;
const LOCAL_PATH_BACKSLASH_ROOT = /\\+(?:Users|home|private|tmp|var)\\+/iu;
const LOCAL_PATH_FILE = /file:\/\//iu;
const LOCAL_PATH_HOME = /(?:^|[\s"'([=:,])~[\\/]/u;

const MAX_PERCENT_DECODE_PASSES = 16;

function decodePercent(value) {
  let current = value;
  for (let pass = 0; pass < MAX_PERCENT_DECODE_PASSES; pass += 1) {
    const next = current.replace(/%([0-9A-Fa-f]{2})/gu, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16)),
    );
    if (next === current) break;
    current = next;
  }
  return current;
}

function hasLocalPath(value) {
  if (typeof value !== "string") return false;
  const candidates = [value];
  const decoded = decodePercent(value);
  if (decoded !== value) candidates.push(decoded);
  for (const text of candidates) {
    if (
      text.startsWith("//") ||
      text.startsWith("\\\\") ||
      LOCAL_PATH_SEGMENTS.test(text) ||
      LOCAL_PATH_TRAVERSAL.test(text) ||
      LOCAL_PATH_DRIVE.test(text) ||
      LOCAL_PATH_UNC.test(text) ||
      LOCAL_PATH_BACKSLASH_ROOT.test(text) ||
      LOCAL_PATH_FILE.test(text) ||
      LOCAL_PATH_HOME.test(text)
    ) {
      return true;
    }
  }
  return false;
}
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/u;

const FROZEN_STATES = Object.freeze([...new Set([...STATE, ...LEGACY_STATES])]);
const ARTIFACT_KINDS = Object.freeze([
  "plan",
  "assessment",
  "review",
  "research",
  "record",
  "commit",
  "note",
]);
const RAW_FIELD_NAMES = new Set([
  "entries",
  "messages",
  "content",
  "prompt",
  "prompts",
  "thinking",
  "toolResult",
  "toolResults",
  "arguments",
  "args",
  "raw",
  "transcript",
  "sqlite",
  "database",
  "path",
  "paths",
  "cwd",
  "env",
  "secret",
  "secrets",
  "apiKey",
]);

function checkObject(value, path) {
  if (!isObject(value)) fail("INVALID_INPUT", `${path}: expected object`);
  return value;
}

function checkKeys(value, allowed, path) {
  const keys = Object.keys(value);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    if (!allowed.includes(key)) {
      if (RAW_FIELD_NAMES.has(key)) {
        fail("RAW_FIELD_NOT_ALLOWED", `${path}: forbidden raw field at key index ${index}`);
      }
      fail("INVALID_INPUT", `${path}: unexpected field at key index ${index}`);
    }
  }
}

function checkText(value, path, { min = 1, max = 240 } = {}) {
  if (typeof value !== "string") fail("INVALID_INPUT", `${path}: expected string`);
  if (CONTROL_CHARS.test(value)) fail("INVALID_INPUT", `${path}: control characters are not allowed`);
  if (value.length < min || value.length > max) {
    fail("INVALID_INPUT", `${path}: length must be ${min}..${max}`);
  }
  if (hasLocalPath(value)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local paths are not allowed`);
  return value;
}

function checkToken(value, path, pattern = SAFE_TOKEN) {
  if (typeof value === "string" && hasLocalPath(value)) {
    fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local paths are not allowed`);
  }
  if (typeof value !== "string" || !pattern.test(value)) {
    fail("INVALID_INPUT", `${path}: invalid token`);
  }
  return value;
}

function checkOptionalText(value, path, options) {
  if (value === undefined || value === null) return value;
  return checkText(value, path, options);
}

function checkOrder(value, path) {
  if (!Number.isInteger(value) || value < 0) fail("INVALID_INPUT", `${path}: expected non-negative integer`);
  return value;
}

function cloneJson(value, path = "value", depth = 0) {
  if (depth > 24) fail("INPUT_TOO_LARGE", `${path}: nested value is too deep`);
  if (value === null || typeof value === "boolean") return value;
  if (typeof value === "string") {
    if (CONTROL_CHARS.test(value)) fail("INVALID_INPUT", `${path}: control characters are not allowed`);
    if (hasLocalPath(value)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local paths are not allowed`);
    if (value.length > 4000) fail("INPUT_TOO_LARGE", `${path}: string is too long`);
    return value;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) fail("INVALID_INPUT", `${path}: non-finite number`);
    return value;
  }
  if (Array.isArray(value)) {
    if (value.length > 512) fail("INPUT_TOO_LARGE", `${path}: array is too long`);
    return value.map((item, index) => cloneJson(item, `${path}[${index}]`, depth + 1));
  }
  if (isObject(value)) {
    const keys = Object.keys(value);
    if (keys.length > 256) fail("INPUT_TOO_LARGE", `${path}: object has too many fields`);
    const out = {};
    for (let index = 0; index < keys.length; index += 1) {
      const key = keys[index];
      if (hasLocalPath(key)) {
        fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local path in key at key index ${index}`);
      }
      if (CONTROL_CHARS.test(key)) {
        fail("INVALID_INPUT", `${path}: invalid field name at key index ${index}`);
      }
      if (RAW_FIELD_NAMES.has(key)) {
        fail("RAW_FIELD_NOT_ALLOWED", `${path}: forbidden raw field at key index ${index}`);
      }
      out[key] = cloneJson(value[key], `${path}[field ${index}]`, depth + 1);
    }
    return out;
  }
  fail("INVALID_INPUT", `${path}: unsupported JSON value`);
}

function validateAddress(address, path, { allowedExtraKeys = [], requireField = false } = {}) {
  checkObject(address, path);
  checkKeys(
    address,
    ["sourceKind", "sourceId", "field", "rowId", "threadId", "entryId", ...allowedExtraKeys],
    path,
  );
  checkText(address.sourceKind, `${path}.sourceKind`, { min: 1, max: 64 });
  checkText(address.sourceId, `${path}.sourceId`, { min: 1, max: 160 });
  if (address.field !== undefined) {
    if (address.field === null) {
      if (requireField) fail("INVALID_INPUT", `${path}.field: required`);
    } else {
      checkText(address.field, `${path}.field`, { min: 1, max: 160 });
      if (address.field.trim().length === 0) {
        fail("INVALID_INPUT", `${path}.field: required`);
      }
    }
  } else if (requireField) {
    fail("INVALID_INPUT", `${path}.field: required`);
  }
  for (const key of ["rowId", "threadId", "entryId"]) {
    if (address[key] !== undefined && address[key] !== null) {
      checkText(address[key], `${path}.${key}`, { min: 1, max: 160 });
    }
  }
  return address;
}

function validateCoverageObject(coverage, path) {
  if (coverage === null) return null;
  checkObject(coverage, path);
  checkKeys(coverage, ["observed", "total"], path);
  for (const key of ["observed", "total"]) {
    const value = coverage[key];
    if (value === null) continue;
    if (!Number.isInteger(value) || value < 0) {
      fail("INVALID_INPUT", `${path}: coverage field expected non-negative integer or null`);
    }
  }
  if (
    typeof coverage.observed === "number" &&
    typeof coverage.total === "number" &&
    coverage.observed > coverage.total
  ) {
    fail("INVALID_INPUT", `${path}: observed exceeds total`);
  }
  return coverage;
}

function validateProjectionCoverage(coverage, path) {
  if (coverage === null || coverage === undefined) return null;
  return validateCoverageObject(coverage, path);
}

// ---------------------------------------------------------------------------
// Frozen input

/** Empty frozen base used when the caller does not supply an explicit frozen map. */
export function emptyFrozenInput() {
  return { columns: [], rows: [], cells: [], negatives: [] };
}

function validateFrozenInput(frozen) {
  checkObject(frozen, "frozen");
  checkKeys(frozen, ["columns", "rows", "cells", "negatives"], "frozen");
  for (const key of ["columns", "rows", "cells"]) {
    if (!Array.isArray(frozen[key])) fail("INVALID_INPUT", "frozen: expected array field");
  }
  if (frozen.columns.length > 64) {
    fail("INVALID_INPUT", "frozen.columns: expected at most 64 columns");
  }
  if (frozen.rows.length > 512) {
    fail("INVALID_INPUT", "frozen.rows: expected at most 512 rows");
  }
  if (frozen.cells.length > 8192) fail("INPUT_TOO_LARGE", "frozen.cells: too many cells");
  if (frozen.negatives !== undefined) {
    if (!Array.isArray(frozen.negatives) || frozen.negatives.length > 128) {
      fail("INVALID_INPUT", "frozen.negatives: expected array of at most 128 items");
    }
  }

  const columnIds = new Set();
  for (const [index, column] of frozen.columns.entries()) {
    const path = `frozen.columns[${index}]`;
    checkObject(column, path);
    checkKeys(column, ["id", "label", "order", "frozen", "source"], path);
    checkToken(column.id, `${path}.id`, SAFE_TOKEN);
    if (columnIds.has(column.id)) fail("DUPLICATE_COLUMN", `${path}.id: duplicate id`);
    columnIds.add(column.id);
    checkText(column.label, `${path}.label`, { min: 1, max: 60 });
    checkOrder(column.order, `${path}.order`);
    if (column.frozen !== true) fail("INVALID_INPUT", `${path}.frozen: must be true`);
    if (column.source !== undefined) {
      checkObject(column.source, `${path}.source`);
      checkKeys(column.source, ["kind", "ref", "sha256"], `${path}.source`);
      checkText(column.source.kind, `${path}.source.kind`, { min: 1, max: 64 });
      checkText(column.source.ref, `${path}.source.ref`, { min: 1, max: 200 });
      if (column.source.sha256 !== undefined) {
        if (typeof column.source.sha256 !== "string" || !HEX64.test(column.source.sha256)) {
          fail("INVALID_INPUT", `${path}.source.sha256: expected sha256 hex`);
        }
      }
    }
  }

  const rowIds = new Set();
  for (const [index, row] of frozen.rows.entries()) {
    const path = `frozen.rows[${index}]`;
    checkObject(row, path);
    checkKeys(row, ["id", "title", "group", "groupId", "order"], path);
    checkToken(row.id, `${path}.id`, SAFE_TOKEN);
    if (rowIds.has(row.id)) fail("DUPLICATE_ROW", `${path}.id: duplicate id`);
    rowIds.add(row.id);
    checkText(row.title, `${path}.title`, { min: 1, max: 160 });
    checkOptionalText(row.group, `${path}.group`, { max: 160 });
    if (row.groupId !== undefined) checkToken(row.groupId, `${path}.groupId`, SAFE_TOKEN);
    if (row.order !== undefined) checkOrder(row.order, `${path}.order`);
  }

  const cellKeys = new Set();
  for (const [index, cell] of frozen.cells.entries()) {
    const path = `frozen.cells[${index}]`;
    checkObject(cell, path);
    checkKeys(cell, ["column", "row", "state", "basis", "value", "role", "coverage", "address", "method"], path);
    checkToken(cell.column, `${path}.column`, SAFE_TOKEN);
    checkToken(cell.row, `${path}.row`, SAFE_TOKEN);
    if (!columnIds.has(cell.column)) fail("INVALID_INPUT", `${path}.column: unknown frozen column`);
    if (!rowIds.has(cell.row)) fail("INVALID_INPUT", `${path}.row: unknown frozen row`);
    const pair = `${cell.column}\u0000${cell.row}`;
    if (cellKeys.has(pair)) fail("DUPLICATE_CELL", `${path}: duplicate column/row cell`);
    cellKeys.add(pair);
    if (!FROZEN_STATES.includes(cell.state)) fail("INVALID_INPUT", `${path}.state: invalid state`);
    if (!BASIS.includes(cell.basis)) fail("INVALID_INPUT", `${path}.basis: invalid basis`);
    if (cell.value !== undefined) cloneJson(cell.value, `${path}.value`);
    if (cell.role !== undefined) checkText(cell.role, `${path}.role`, { max: 64 });
    if (cell.coverage !== undefined) cloneJson(cell.coverage, `${path}.coverage`);
    validateAddress(cell.address, `${path}.address`);
    checkOptionalText(cell.method, `${path}.method`, { max: 240 });
  }

  if (frozen.negatives !== undefined) {
    const negativeIds = new Set();
    for (const [index, negative] of frozen.negatives.entries()) {
      const path = `frozen.negatives[${index}]`;
      checkObject(negative, path);
      checkKeys(
        negative,
        ["id", "column", "row", "kind", "state", "basis", "text", "value", "address", "method", "coverage"],
        path,
      );
      checkToken(negative.id, `${path}.id`, SAFE_TOKEN);
      if (negativeIds.has(negative.id)) fail("DUPLICATE_NEGATIVE", `${path}.id: duplicate id`);
      negativeIds.add(negative.id);
      checkText(negative.text, `${path}.text`, { min: 1, max: 400 });
      if (negative.column !== undefined) checkToken(negative.column, `${path}.column`, SAFE_TOKEN);
      if (negative.row !== undefined) checkToken(negative.row, `${path}.row`, SAFE_TOKEN);
      if (negative.state !== undefined) checkText(negative.state, `${path}.state`, { max: 64 });
      if (negative.basis !== undefined && !BASIS.includes(negative.basis)) {
        fail("INVALID_INPUT", `${path}.basis: invalid basis`);
      }
      if (negative.address !== undefined) validateAddress(negative.address, `${path}.address`);
    }
  }

  return cloneJson(frozen, "frozen");
}

// ---------------------------------------------------------------------------
// Projection / session input

const PROJECTION_SOURCE_KEYS = Object.freeze([
  "snapshotSchemaVersion",
  "kind",
  "reader",
  "inputFormatVersion",
  "storeSchemaVersion",
  "redaction",
  "completeness",
  "bounds",
  "threadCount",
]);
const PROJECTION_SOURCE_KINDS = Object.freeze([
  "pi-roam-worker-snapshot",
  "portable-export",
  "synthetic-fixture",
  "unknown",
]);
const PROJECTION_SOURCE_READERS = Object.freeze([
  "arc-loop-audit/pi-reader@0.2.0",
  "synthetic",
  "unknown",
]);
const PROJECTION_SOURCE_INPUT_FORMATS = Object.freeze(["pi-roam-1.12.0", "unknown"]);
const PROJECTION_SOURCE_COMPLETENESS = Object.freeze(["complete", "partial", "unknown"]);
const PROJECTION_SOURCE_BOUNDS_LIMITS = Object.freeze({
  maxThreads: 16,
  maxEntriesPerThread: 500,
  maxTasksPerThread: 64,
});

function validateProjectionSource(source, path) {
  if (!isObject(source)) fail("INVALID_PROJECTION_SOURCE", `${path}: expected object`);
  const keys = Object.keys(source);
  for (let index = 0; index < keys.length; index += 1) {
    if (!PROJECTION_SOURCE_KEYS.includes(keys[index])) {
      fail("INVALID_PROJECTION_SOURCE", `${path}: unexpected field at key index ${index}`);
    }
  }
  for (const required of [
    "kind",
    "reader",
    "inputFormatVersion",
    "storeSchemaVersion",
    "redaction",
    "completeness",
    "bounds",
  ]) {
    if (!Object.hasOwn(source, required)) {
      fail("INVALID_PROJECTION_SOURCE", `${path}.${required}: required`);
    }
  }
  if (!PROJECTION_SOURCE_KINDS.includes(source.kind)) {
    fail("INVALID_PROJECTION_SOURCE", `${path}.kind: not allowed`);
  }
  if (!PROJECTION_SOURCE_READERS.includes(source.reader)) {
    fail("INVALID_PROJECTION_SOURCE", `${path}.reader: not allowed`);
  }
  if (!PROJECTION_SOURCE_INPUT_FORMATS.includes(source.inputFormatVersion)) {
    fail("INVALID_PROJECTION_SOURCE", `${path}.inputFormatVersion: not allowed`);
  }
  if (!(source.storeSchemaVersion === 4 || source.storeSchemaVersion === "unknown")) {
    fail("INVALID_PROJECTION_SOURCE", `${path}.storeSchemaVersion: not allowed`);
  }
  if (source.redaction !== "metadata-only-allowlist") {
    fail("INVALID_PROJECTION_SOURCE", `${path}.redaction: not allowed`);
  }
  if (!PROJECTION_SOURCE_COMPLETENESS.includes(source.completeness)) {
    fail("INVALID_PROJECTION_SOURCE", `${path}.completeness: not allowed`);
  }
  if (source.bounds !== null) {
    if (!isObject(source.bounds)) {
      fail("INVALID_PROJECTION_SOURCE", `${path}.bounds: expected object or null`);
    }
    const boundsKeys = Object.keys(source.bounds);
    const expected = ["maxThreads", "maxEntriesPerThread", "maxTasksPerThread"];
    if (boundsKeys.length !== expected.length) {
      fail("INVALID_PROJECTION_SOURCE", `${path}.bounds: invalid fields`);
    }
    for (const key of expected) {
      if (!Object.hasOwn(source.bounds, key)) {
        fail("INVALID_PROJECTION_SOURCE", `${path}.bounds: missing field`);
      }
      const value = source.bounds[key];
      if (
        !Number.isInteger(value) ||
        value < 1 ||
        value > PROJECTION_SOURCE_BOUNDS_LIMITS[key]
      ) {
        fail("INVALID_PROJECTION_SOURCE", `${path}.bounds: invalid value`);
      }
    }
    for (const key of boundsKeys) {
      if (!expected.includes(key)) {
        fail("INVALID_PROJECTION_SOURCE", `${path}.bounds: invalid fields`);
      }
    }
  }
  if (source.snapshotSchemaVersion !== undefined) {
    if (
      source.snapshotSchemaVersion !== "unknown" &&
      !(Number.isInteger(source.snapshotSchemaVersion) && source.snapshotSchemaVersion >= 0)
    ) {
      fail("INVALID_PROJECTION_SOURCE", `${path}.snapshotSchemaVersion: not allowed`);
    }
  }
  if (source.threadCount !== undefined) {
    if (
      !Number.isInteger(source.threadCount) ||
      source.threadCount < 0 ||
      source.threadCount > 1024
    ) {
      fail("INVALID_PROJECTION_SOURCE", `${path}.threadCount: not allowed`);
    }
  }
  return cloneJson(source, path);
}

function validateProjection(projection, path) {
  checkObject(projection, path);
  checkKeys(projection, ["schema", "schemaVersion", "status", "source", "cells", "issues"], path);
  if (projection.schema !== SCHEMA.projection) fail("INVALID_PROJECTION", `${path}.schema`);
  if (projection.schemaVersion !== SCHEMA.version) fail("INVALID_PROJECTION", `${path}.schemaVersion`);
  if (!["observed", "partial", "unknown", "unsupported"].includes(projection.status)) {
    fail("INVALID_PROJECTION", `${path}.status`);
  }
  const source = validateProjectionSource(projection.source, `${path}.source`);
  if (!Array.isArray(projection.cells) || projection.cells.length > 4096) {
    fail("INPUT_TOO_LARGE", `${path}.cells: expected bounded array`);
  }
  const issues = projection.issues ?? [];
  if (!Array.isArray(issues) || issues.length > 512) {
    fail("INPUT_TOO_LARGE", `${path}.issues: expected bounded array`);
  }
  cloneJson(issues, `${path}.issues`);

  if (projection.status === "unsupported" && projection.cells.length !== 0) {
    fail("INVALID_PROJECTION", `${path}.cells: expected empty cells for unsupported status`);
  }
  const cells = [];
  const cellIds = new Set();
  for (const [index, cell] of projection.cells.entries()) {
    const cellPath = `${path}.cells[${index}]`;
    checkObject(cell, cellPath);
    checkKeys(
      cell,
      ["id", "scope", "metric", "state", "basis", "value", "coverage", "address", "method"],
      cellPath,
    );
    checkText(cell.id, `${cellPath}.id`, { min: 1, max: 256 });
    if (cellIds.has(cell.id)) {
      fail("DUPLICATE_CELL", `${cellPath}.id: duplicate cell id`);
    }
    cellIds.add(cell.id);
    checkObject(cell.scope, `${cellPath}.scope`);
    checkKeys(cell.scope, ["type", "id"], `${cellPath}.scope`);
    if (!["total", "thread"].includes(cell.scope.type)) {
      fail("INVALID_PROJECTION", `${cellPath}.scope.type`);
    }
    if (cell.scope.type === "thread") {
      checkToken(cell.scope.id, `${cellPath}.scope.id`, SAFE_TOKEN);
    } else if (cell.scope.id !== undefined) {
      fail("INVALID_PROJECTION", `${cellPath}.scope.id: not allowed for total scope`);
    }
    checkToken(cell.metric, `${cellPath}.metric`, SAFE_METRIC);
    if (!STATE.includes(cell.state)) fail("INVALID_PROJECTION", `${cellPath}.state`);
    if (!BASIS.includes(cell.basis)) fail("INVALID_PROJECTION", `${cellPath}.basis`);
    const value = cell.value === undefined ? null : cloneJson(cell.value, `${cellPath}.value`);
    if (!["observed", "partial"].includes(cell.state) && value !== null) {
      fail("UNKNOWN_VALUE_NOT_ALLOWED", `${cellPath}.value: must be null for a non-data state`);
    }
    const coverage = validateProjectionCoverage(cell.coverage, `${cellPath}.coverage`);
    validateAddress(cell.address, `${cellPath}.address`, {
      allowedExtraKeys: ["threadId", "entryId"],
      requireField: true,
    });
    const method = cell.method === undefined || cell.method === null
      ? null
      : checkText(cell.method, `${cellPath}.method`, { max: 160 });
    cells.push({
      id: cell.id,
      scope: cell.scope.type === "thread"
        ? { type: "thread", id: cell.scope.id }
        : { type: "total" },
      metric: cell.metric,
      state: cell.state,
      basis: cell.basis,
      value,
      coverage: coverage === null ? null : { observed: coverage.observed, total: coverage.total },
      address: cloneJson(cell.address, `${cellPath}.address`),
      method,
    });
  }
  return {
    schema: projection.schema,
    schemaVersion: projection.schemaVersion,
    status: projection.status,
    source,
    cells,
    issues: cloneJson(issues, `${path}.issues`),
  };
}

function validateSessions(input, frozenColumnIds) {
  const sessions = input.sessions ?? [];
  if (!Array.isArray(sessions)) fail("INVALID_INPUT", "sessions: expected array");
  if (sessions.length > 32) fail("INPUT_TOO_LARGE", "sessions: at most 32 sessions");
  const usedColumns = new Set(frozenColumnIds);
  const out = [];
  for (const [index, session] of sessions.entries()) {
    const path = `sessions[${index}]`;
    checkObject(session, path);
    checkKeys(session, ["rowId", "label", "role", "snapshot", "projection"], path);
    checkToken(session.rowId, `${path}.rowId`, SAFE_ROW_TOKEN);
    const label = session.label === undefined
      ? session.rowId
      : checkText(session.label, `${path}.label`, { min: 1, max: 60 });
    let role = null;
    if (session.role !== undefined) {
      role = checkToken(session.role, `${path}.role`, SAFE_ROLE_TOKEN);
    }
    const hasSnapshot = Object.hasOwn(session, "snapshot");
    const hasProjection = Object.hasOwn(session, "projection");
    if (hasSnapshot === hasProjection) {
      fail("INVALID_INPUT", `${path}: exactly one of snapshot or projection is required`);
    }
    let projection;
    if (hasProjection) {
      projection = validateProjection(session.projection, `${path}.projection`);
    } else {
      projection = validateProjection(projectSnapshot(session.snapshot), `${path}.projection`);
    }
    const suffix = typeof session.label === "string" && SAFE_LABEL_TOKEN.test(session.label)
      ? session.label
      : session.rowId;
    const columnId = `session:${suffix}`;
    if (usedColumns.has(columnId)) fail("DUPLICATE_COLUMN", `${path}: duplicate column`);
    usedColumns.add(columnId);
    out.push({ rowId: session.rowId, label, role, columnId, projection });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Artifacts input

function validateArtifacts(input) {
  const artifacts = input.artifacts ?? [];
  if (!Array.isArray(artifacts)) fail("INVALID_INPUT", "artifacts: expected array");
  if (artifacts.length > 128) fail("INPUT_TOO_LARGE", "artifacts: at most 128 items");
  const ids = new Set();
  const out = [];
  for (const [index, artifact] of artifacts.entries()) {
    const path = `artifacts[${index}]`;
    checkObject(artifact, path);
    checkKeys(
      artifact,
      ["id", "column", "row", "kind", "state", "basis", "role", "value", "coverage", "boundary", "address", "method"],
      path,
    );
    checkToken(artifact.id, `${path}.id`, SAFE_TOKEN);
    if (ids.has(artifact.id)) fail("DUPLICATE_ARTIFACT", `${path}.id: duplicate id`);
    ids.add(artifact.id);
    if (artifact.column !== undefined) checkToken(artifact.column, `${path}.column`, SAFE_TOKEN);
    if (artifact.row !== undefined) checkToken(artifact.row, `${path}.row`, SAFE_TOKEN);
    if (!ARTIFACT_KINDS.includes(artifact.kind)) fail("INVALID_INPUT", `${path}.kind: invalid artifact kind`);
    if (!STATE.includes(artifact.state)) fail("INVALID_INPUT", `${path}.state: invalid state`);
    if (!BASIS.includes(artifact.basis)) fail("INVALID_INPUT", `${path}.basis: invalid basis`);
    if (artifact.role !== undefined) checkToken(artifact.role, `${path}.role`, SAFE_ROLE_TOKEN);
    if (artifact.value !== undefined) {
      cloneJson(artifact.value, `${path}.value`);
      if (!["observed", "partial"].includes(artifact.state) && artifact.value !== null) {
        fail("UNKNOWN_VALUE_NOT_ALLOWED", `${path}.value: must be null for a non-data state`);
      }
    }
    if (artifact.coverage !== undefined && artifact.coverage !== null) {
      if (typeof artifact.coverage === "string") {
        checkText(artifact.coverage, `${path}.coverage`, { max: 240 });
      } else {
        validateCoverageObject(artifact.coverage, `${path}.coverage`);
      }
    }
    checkOptionalText(artifact.boundary, `${path}.boundary`, { max: 240 });
    validateAddress(artifact.address, `${path}.address`, {
      allowedExtraKeys: ["threadId", "entryId"],
    });
    checkOptionalText(artifact.method, `${path}.method`, { max: 240 });
    out.push(cloneJson(artifact, path));
  }
  return out;
}

// ---------------------------------------------------------------------------
// Map builder

function compareIds(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function buildComparisonMap(input) {
  checkObject(input, "input");
  checkKeys(input, ["schema", "schemaVersion", "frozen", "artifacts", "sessions"], "input");
  if (input.schema !== SCHEMA.reportInput) fail("INVALID_SCHEMA", "input.schema");
  if (input.schemaVersion !== SCHEMA.version) {
    fail("UNSUPPORTED_SCHEMA", "input.schemaVersion: unsupported schema version");
  }

  const frozen = input.frozen === undefined
    ? validateFrozenInput(emptyFrozenInput())
    : validateFrozenInput(input.frozen);
  const frozenColumns = frozen.columns;
  const frozenRows = frozen.rows;
  const frozenCells = frozen.cells;
  const negatives = frozen.negatives ?? [];
  const frozenColumnIds = frozenColumns.map((column) => column.id);
  const frozenRowIds = new Set(frozenRows.map((row) => row.id));

  const sessionsInput = validateSessions(input, new Set(frozenColumnIds));
  const artifacts = validateArtifacts(input);

  const frozenMaxColumnOrder = Math.max(-1, ...frozenColumns.map((column) => column.order));
  const frozenMaxRowOrder = Math.max(
    frozenRows.length,
    ...frozenRows.map((row) => (Number.isInteger(row.order) ? row.order : 0)),
  );

  const dynamicColumns = [];
  const rows = [...frozenRows];
  const rowById = new Map(rows.map((row) => [row.id, row]));
  const dynamicRows = [];
  const cellMaps = new Map();
  const sessions = [];

  let rowOrder = frozenMaxRowOrder;

  for (const [index, session] of sessionsInput.entries()) {
    const projectionSha256 = sha256Hex(canonicalJson(session.projection));
    const columnId = session.columnId;
    const column = {
      id: columnId,
      label: session.label,
      order: frozenMaxColumnOrder + 1 + index,
      frozen: false,
      kind: "session",
      role: session.role,
      status: session.projection.status,
      source: {
        kind: "session",
        ref: session.rowId,
        sha256: projectionSha256,
      },
    };
    dynamicColumns.push(column);

    const cellsForColumn = new Map();
    const sortedCells = [...session.projection.cells].sort((a, b) => compareIds(a.id, b.id));
    for (const cell of sortedCells) {
      const rowId = cell.scope.type === "total"
        ? `fact:${cell.metric}`
        : `fact:thread:${cell.scope.id}:${cell.metric}`;
      if (!rowById.has(rowId)) {
        rowOrder += 1;
        const title = cell.scope.type === "total"
          ? cell.metric
          : `${cell.metric} (thread: ${cell.scope.id})`;
        const row = {
          id: rowId,
          title,
          group: "session facts",
          order: rowOrder,
        };
        rows.push(row);
        dynamicRows.push(row);
        rowById.set(rowId, row);
      }
      if (cellsForColumn.has(rowId)) {
        fail("DUPLICATE_CELL", "projection cells map to the same report row");
      }
      const role = session.role ?? (cell.scope.type === "total" ? "all" : `thread:${cell.scope.id}`);
      const record = {
        column: columnId,
        row: rowId,
        state: cell.state,
        basis: cell.basis,
        value: cell.value,
        coverage: cell.coverage,
        boundary: metricBoundary(cell.metric),
        address: { ...cell.address, rowId },
        method: cell.method,
        role,
        metric: cell.metric,
        scope: cell.scope,
        source: "session",
        synthesized: false,
      };
      cellsForColumn.set(rowId, record);
    }
    cellMaps.set(columnId, cellsForColumn);
    sessions.push({
      rowId: session.rowId,
      label: session.label,
      role: session.role,
      column: columnId,
      status: session.projection.status,
      projectionSha256,
      source: session.projection.source,
      cellCount: session.projection.cells.length,
      issues: session.projection.issues,
    });
  }

  // Artifacts can fill a dynamic column's frozen capability row only with an
  // explicit column + frozen-row binding. Frozen cells themselves are never
  // touched, and artifacts never create session fact rows or numeric facts.
  for (const artifact of artifacts) {
    if (
      artifact.column === undefined ||
      artifact.row === undefined ||
      !cellMaps.has(artifact.column) ||
      !frozenRowIds.has(artifact.row)
    ) {
      continue;
    }
    const cellsForColumn = cellMaps.get(artifact.column);
    if (cellsForColumn.has(artifact.row)) {
      fail("DUPLICATE_CELL", "artifact binding conflicts with an existing cell");
    }
    const state = artifact.state;
    const value = ["observed", "partial"].includes(state)
      ? (artifact.value === undefined ? null : cloneJson(artifact.value, "artifact.value"))
      : null;
    cellsForColumn.set(artifact.row, {
      column: artifact.column,
      row: artifact.row,
      state,
      basis: artifact.basis,
      value,
      coverage: artifact.coverage === undefined ? null : cloneJson(artifact.coverage, "artifact.coverage"),
      boundary: artifact.boundary ?? "artifact evidence; not execution proof",
      address: { ...artifact.address, rowId: artifact.row },
      method: artifact.method ?? null,
      role: artifact.role ?? "all",
      source: "artifact",
      artifactId: artifact.id,
      synthesized: false,
    });
  }

  // Materialize the complete matrix: any row without supplied evidence stays
  // unknown (or unsupported when the projection itself is unsupported), with
  // value null and coverage null — never zero and never success.
  const dynamicCells = [];
  for (const session of sessionsInput) {
    const columnId = session.columnId;
    const cellsForColumn = cellMaps.get(columnId);
    const defaultState = session.projection.status === "unsupported" ? "unsupported" : "unknown";
    for (const row of rows) {
      let cell = cellsForColumn.get(row.id);
      if (!cell) {
        cell = {
          column: columnId,
          row: row.id,
          state: defaultState,
          basis: "judgment",
          value: null,
          coverage: null,
          boundary: defaultState === "unsupported"
            ? "projection status unsupported; no measurements"
            : "no evidence supplied; unknown is not zero or success",
          address: {
            sourceKind: "report",
            sourceId: columnId,
            rowId: row.id,
            field: `row:${row.id}`,
          },
          method: defaultState === "unsupported"
            ? "synthesized: projection status unsupported"
            : "synthesized: no evidence supplied by report input",
          role: session.role ?? "all",
          source: "synthesized",
          synthesized: true,
        };
        cellsForColumn.set(row.id, cell);
      }
      dynamicCells.push(cell);
    }
  }

  const frozenSha256 = sha256Hex(canonicalJson(frozen));
  const dynamicSha256 = sha256Hex(
    canonicalJson({ columns: dynamicColumns, rows: dynamicRows, cells: dynamicCells, artifacts, sessions }),
  );
  const base = {
    schema: SCHEMA.map,
    schemaVersion: SCHEMA.version,
    columns: [...frozenColumns, ...dynamicColumns],
    rows: [...frozenRows, ...dynamicRows],
    cells: [...frozenCells, ...dynamicCells],
    artifacts,
    sessions,
    negatives,
    frozenSha256,
    dynamicSha256,
  };
  const contentSha256 = sha256Hex(canonicalJson(base));
  return { ...base, contentSha256 };
}

export function renderReport(input) {
  const map = isObject(input) && input.schema === SCHEMA.map
    ? input
    : buildComparisonMap(input);
  return { markdown: renderMarkdown(map), data: map };
}
