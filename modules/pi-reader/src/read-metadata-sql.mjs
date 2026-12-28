import { DatabaseSync } from "node:sqlite";
import { ERROR_CODES } from "./constants.mjs";
import { PiReaderError } from "./errors.mjs";
import { applyChordDelta } from "./chord-delta.mjs";
import { isPlainObject, projectEntry, projectLedger, projectParentId, projectTask } from "./projection.mjs";

const DURABLE_OWNER = "pi.harness.durable";

function corrupt() {
  throw new PiReaderError(ERROR_CODES.SNAPSHOT_CORRUPT);
}

function parseJsonRecord(value) {
  if (typeof value !== "string") corrupt();
  try {
    const parsed = JSON.parse(value);
    if (!isPlainObject(parsed)) corrupt();
    return parsed;
  } catch (error) {
    if (error instanceof PiReaderError) throw error;
    corrupt();
  }
}

function loadLedger(db, conversationId) {
  const document = db
    .prepare(
      "SELECT id FROM chord_documents WHERE owner = ? AND namespace = ? AND kind = ? AND key = '' AND retired_at IS NULL ORDER BY id DESC LIMIT 1",
    )
    .get(DURABLE_OWNER, `conversation:${conversationId}`, "pi.usage");
  if (document === undefined) return { ledger: null, invalid: false, truncated: false };

  const revisions = db
    .prepare("SELECT seq, kind, version, content FROM chord_revisions WHERE document_id = ? ORDER BY seq ASC")
    .all(document.id);
  let baseIndex = -1;
  for (let i = revisions.length - 1; i >= 0; i -= 1) {
    if (revisions[i].kind === "base") {
      baseIndex = i;
      break;
    }
  }
  if (baseIndex < 0) corrupt();

  let value;
  try {
    value = JSON.parse(revisions[baseIndex].content);
  } catch {
    corrupt();
  }
  const baseVersion = revisions[baseIndex].version;
  for (let i = baseIndex + 1; i < revisions.length; i += 1) {
    const revision = revisions[i];
    if (revision.kind !== "delta" || revision.version !== baseVersion) corrupt();
    let ops;
    try {
      ops = JSON.parse(revision.content);
      value = applyChordDelta(value, ops);
    } catch {
      corrupt();
    }
  }
  return projectLedger(value);
}

/**
 * Version-gated metadata SQL fallback (built-ins only, no Pi SDK). Only runs after gateSnapshot
 * verified chord_store_schema = 4, Durable table versions, columns and record$v/$v = 1.
 */
export function readMetadataSql(workingPath, normalized, gate) {
  let db;
  try {
    try {
      db = new DatabaseSync(workingPath, { readOnly: true });
    } catch {
      corrupt();
    }
    const threads = [];
    const conversationStatement = db.prepare(
      'SELECT record FROM "pi.harness.durable:conversations" WHERE id = ?',
    );
    const entriesStatement = db.prepare(
      'SELECT id, record FROM "pi.harness.durable:entries" WHERE conversation_id = ? ORDER BY id ASC LIMIT ?',
    );
    const tasksStatement = db.prepare(
      'SELECT id, record FROM "pi.harness.durable:tasks" WHERE conversation_id = ? ORDER BY id ASC LIMIT ?',
    );

    for (const idText of normalized.allow.threadIds) {
      const id = Number(idText);
      let conversationRow;
      try {
        conversationRow = conversationStatement.get(id);
      } catch {
        corrupt();
      }
      if (conversationRow === undefined) {
        threads.push({
          id: idText,
          found: false,
          parentId: null,
          entries: [],
          unknownKind: false,
          fieldsTruncated: false,
          entriesTruncated: false,
          tasks: [],
          tasksTruncated: false,
          ledger: null,
          ledgerInvalid: false,
          ledgerTruncated: false,
        });
        continue;
      }
      const conversation = parseJsonRecord(conversationRow.record);

      let entryRows;
      let taskRows;
      try {
        entryRows = entriesStatement.all(id, normalized.limits.maxEntriesPerThread + 1);
        taskRows = tasksStatement.all(id, normalized.limits.maxTasksPerThread + 1);
      } catch {
        corrupt();
      }

      let entriesTruncated = false;
      if (entryRows.length > normalized.limits.maxEntriesPerThread) {
        entriesTruncated = true;
        entryRows = entryRows.slice(0, normalized.limits.maxEntriesPerThread);
      }
      const entries = [];
      let unknownKind = false;
      let fieldsTruncated = false;
      for (const row of entryRows) {
        const record = parseJsonRecord(row.record);
        const projected = projectEntry(record);
        if (projected.unknownKind) unknownKind = true;
        if (projected.truncated) fieldsTruncated = true;
        entries.push(projected.entry);
      }

      let tasksTruncated = false;
      if (taskRows.length > normalized.limits.maxTasksPerThread) {
        tasksTruncated = true;
        taskRows = taskRows.slice(0, normalized.limits.maxTasksPerThread);
      }
      const tasks = [];
      let tasksFieldsTruncated = false;
      for (const row of taskRows) {
        const record = parseJsonRecord(row.record);
        if (record.id === undefined && row.id !== undefined) record.id = row.id;
        const projected = projectTask(record);
        if (projected.truncated) tasksFieldsTruncated = true;
        tasks.push(projected.task);
      }
      const parent = projectParentId(conversation);

      let ledger = null;
      let ledgerInvalid = false;
      let ledgerTruncated = false;
      try {
        const loaded = loadLedger(db, id);
        ledger = loaded.ledger;
        ledgerInvalid = loaded.invalid;
        ledgerTruncated = loaded.truncated === true;
      } catch {
        ledger = null;
        ledgerInvalid = true;
      }

      threads.push({
        id: idText,
        found: true,
        parentId: parent.parentId,
        entries,
        unknownKind,
        fieldsTruncated: fieldsTruncated || parent.truncated || tasksFieldsTruncated,
        entriesTruncated,
        tasks,
        tasksTruncated,
        ledger,
        ledgerInvalid,
        ledgerTruncated,
      });
    }
    return { threads };
  } catch (error) {
    if (error instanceof PiReaderError) throw error;
    corrupt();
  } finally {
    if (db !== undefined) {
      try {
        db.close();
      } catch {
        // ignore close failure
      }
    }
  }
}
