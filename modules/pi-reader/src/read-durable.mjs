import { ERROR_CODES } from "./constants.mjs";
import { PiReaderError } from "./errors.mjs";
import { isPlainObject, projectEntry, projectLedger, projectParentId, projectTask } from "./projection.mjs";

export class SdkUnavailableError extends Error {
  constructor() {
    super("Pi SDK modules are unavailable");
    this.name = "SdkUnavailableError";
  }
}

const DURABLE_OWNER = "pi.harness.durable";
const PAGE_SIZE = 50;

async function loadSdk() {
  try {
    const [chord, chordContext, chordSqlite, durable, durableStore, ai] = await Promise.all([
      import("@earendil-works/chord"),
      import("@earendil-works/chord/context"),
      import("@earendil-works/chord/sqlite/node"),
      import("@earendil-works/pi-durable"),
      import("@earendil-works/pi-durable/storage/store"),
      import("@earendil-works/pi-ai"),
    ]);
    return {
      openStore: chord.openStore,
      sqliteBackend: chord.sqliteBackend,
      BACKGROUND_CONTEXT: chordContext.BACKGROUND_CONTEXT,
      openNodeSqliteDatabase: chordSqlite.openNodeSqliteDatabase,
      Harness: durable.Harness,
      createRegistry: durable.createRegistry,
      UsageDoc: durable.UsageDoc,
      StoreStorage: durableStore.StoreStorage,
      createModels: ai.createModels,
    };
  } catch {
    throw new SdkUnavailableError();
  }
}

async function readConversationMeta(harness, context, normalized) {
  return harness.commit(async (tx) => {
    const out = [];
    for (const idText of normalized.allow.threadIds) {
      const id = Number(idText);
      const conversation = await tx.conversation(id);
      const tasks = [];
      let tasksTruncated = false;
      if (conversation !== undefined) {
        const maxTasks = normalized.limits.maxTasksPerThread;
        let cursor;
        while (true) {
          const page = await tx.scanTasks(
            { conversationId: id, order: "ascending" },
            Math.min(maxTasks + 1 - tasks.length, PAGE_SIZE),
            cursor,
          );
          for (const task of page.items) {
            if (isPlainObject(task) && task.conversationId !== undefined && task.conversationId !== id) continue;
            tasks.push(task);
            if (tasks.length > maxTasks) {
              tasksTruncated = true;
              break;
            }
          }
          if (tasksTruncated || page.next === undefined || page.items.length === 0) break;
          cursor = page.next;
        }
        if (tasksTruncated) tasks.length = maxTasks;
      }
      out.push({ idText, id, conversation, tasks, tasksTruncated });
    }
    return out;
  }, context);
}

async function readThreadEntries(harness, context, idText, id, conversation, maxEntries) {
  const handle = await harness.conversation(id, context);
  if (handle === undefined) {
    return { entries: [], unknownKind: false, fieldsTruncated: false, entriesTruncated: false };
  }
  const query = { order: "ascending" };
  if (isPlainObject(conversation) && isPlainObject(conversation.parent)) {
    const at = conversation.parent.at;
    if (Number.isSafeInteger(at) && at >= 0) query.minEntryId = at + 1;
  }
  const rawEntries = [];
  let cursor;
  let truncated = false;
  while (true) {
    const remaining = maxEntries + 1 - rawEntries.length;
    const page = await handle.entries(query, Math.min(remaining, PAGE_SIZE), cursor, context);
    for (const entry of page.items) {
      if (!isPlainObject(entry) || entry.conversationId !== id) continue;
      rawEntries.push(entry);
      if (rawEntries.length > maxEntries) {
        truncated = true;
        break;
      }
    }
    if (truncated || page.next === undefined || page.items.length === 0) break;
    cursor = page.next;
  }
  if (truncated) rawEntries.length = maxEntries;

  const entries = [];
  let unknownKind = false;
  let fieldsTruncated = false;
  for (const rawEntry of rawEntries) {
    const projected = projectEntry(rawEntry);
    if (projected.unknownKind) unknownKind = true;
    if (projected.truncated) fieldsTruncated = true;
    entries.push(projected.entry);
  }
  return { entries, unknownKind, fieldsTruncated, entriesTruncated: truncated };
}

/**
 * Primary read-only path through the installed Pi Roam 1.12.0 Durable/Chord composition.
 * Requires an already schema-gated working copy; never opens the original snapshot path.
 */
export async function readDurableSnapshot(workingPath, normalized, gate) {
  const sdk = await loadSdk();
  const context = sdk.BACKGROUND_CONTEXT;
  let db;
  let store;
  let harness;
  try {
    try {
      db = await sdk.openNodeSqliteDatabase(workingPath, { mode: "read-only" });
      store = await sdk.openStore(sdk.sqliteBackend(db), context);
      const storage = await sdk.StoreStorage.open(store, DURABLE_OWNER, context);
      harness = await sdk.Harness.open(
        storage,
        { models: sdk.createModels(), registry: sdk.createRegistry(), readOnly: true },
        context,
      );
    } catch {
      throw new PiReaderError(ERROR_CODES.READ_FAILED);
    }

    const meta = await readConversationMeta(harness, context, normalized);
    const threads = [];
    for (const item of meta) {
      if (item.conversation === undefined) {
        threads.push({
          id: item.idText,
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
      const entryResult = await readThreadEntries(
        harness,
        context,
        item.idText,
        item.id,
        item.conversation,
        normalized.limits.maxEntriesPerThread,
      );
      const parent = projectParentId(item.conversation);
      const projectedTasks = item.tasks.map(projectTask);
      const tasks = projectedTasks.map((projected) => projected.task);
      const tasksFieldsTruncated = projectedTasks.some((projected) => projected.truncated);
      let ledger = null;
      let ledgerInvalid = false;
      let ledgerTruncated = false;
      try {
        const state = await harness.snapshot(sdk.UsageDoc, item.id, context);
        const projectedLedger = projectLedger(state);
        ledger = projectedLedger.ledger;
        ledgerInvalid = projectedLedger.invalid;
        ledgerTruncated = projectedLedger.truncated;
      } catch {
        ledger = null;
        ledgerInvalid = true;
      }
      threads.push({
        id: item.idText,
        found: true,
        parentId: parent.parentId,
        entries: entryResult.entries,
        unknownKind: entryResult.unknownKind,
        fieldsTruncated:
          entryResult.fieldsTruncated || parent.truncated || tasksFieldsTruncated,
        entriesTruncated: entryResult.entriesTruncated,
        tasks,
        tasksTruncated: item.tasksTruncated,
        ledger,
        ledgerInvalid,
        ledgerTruncated,
      });
    }
    return { threads };
  } finally {
    if (harness !== undefined) {
      try {
        await harness.close(context);
      } catch {
        // ignore close failure
      }
    }
    if (store !== undefined) {
      try {
        await store.close(context);
      } catch {
        // ignore close failure
      }
    }
    if (db !== undefined) {
      try {
        await db.close();
      } catch {
        // ignore close failure
      }
    }
  }
}
