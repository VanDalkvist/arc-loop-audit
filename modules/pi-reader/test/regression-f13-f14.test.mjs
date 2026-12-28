import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import { buildSyntheticSnapshot, createTempDir, removeDir } from "./helpers/build-fixture.mjs";
import { assertSnapshotShape } from "./helpers/assert-shape.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";
import { projectLedger } from "../src/projection.mjs";
import { projectSnapshot, validatePortableSnapshot } from "../../projection/index.mjs";

const LIMITS = { maxThreads: 2, maxEntriesPerThread: 50, maxTasksPerThread: 10 };

function mutateEntryRecord(dbPath, entryId, mutate) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare('SELECT record FROM "pi.harness.durable:entries" WHERE id = ?').get(entryId);
  assert.ok(row);
  const record = JSON.parse(row.record);
  mutate(record);
  db.prepare('UPDATE "pi.harness.durable:entries" SET record = ? WHERE id = ?').run(JSON.stringify(record), entryId);
  db.close();
}

function mutateTaskRecord(dbPath, rowId, mutate) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare('SELECT record FROM "pi.harness.durable:tasks" WHERE id = ?').get(rowId);
  assert.ok(row);
  const record = JSON.parse(row.record);
  mutate(record);
  db.prepare('UPDATE "pi.harness.durable:tasks" SET record = ? WHERE id = ?').run(JSON.stringify(record), rowId);
  db.close();
}

function mutateConversationRecord(dbPath, conversationId, mutate) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare('SELECT record FROM "pi.harness.durable:conversations" WHERE id = ?').get(conversationId);
  assert.ok(row);
  const record = JSON.parse(row.record);
  mutate(record);
  db.prepare('UPDATE "pi.harness.durable:conversations" SET record = ? WHERE id = ?').run(
    JSON.stringify(record),
    conversationId,
  );
  db.close();
}

function mutateUsageDocument(dbPath, conversationId, mutate) {
  const db = new DatabaseSync(dbPath);
  const document = db
    .prepare(
      "SELECT id FROM chord_documents WHERE owner = 'pi.harness.durable' AND namespace = ? AND kind = 'pi.usage' AND key = '' AND retired_at IS NULL ORDER BY id DESC LIMIT 1",
    )
    .get(`conversation:${conversationId}`);
  assert.ok(document);
  const base = db
    .prepare("SELECT seq, content, version FROM chord_revisions WHERE document_id = ? AND kind = 'base' ORDER BY seq DESC LIMIT 1")
    .get(document.id);
  assert.ok(base);
  const value = JSON.parse(base.content);
  mutate(value);
  db.prepare("UPDATE chord_revisions SET content = ? WHERE document_id = ? AND seq = ?").run(
    JSON.stringify(value),
    document.id,
    base.seq,
  );
  db.close();
}

function assertNoNegativeNumbers(value, path = "root") {
  if (typeof value === "number") {
    assert.ok(value >= 0, `negative number at ${path}: ${value}`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoNegativeNumbers(item, `${path}[${index}]`));
    return;
  }
  if (value !== null && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      assertNoNegativeNumbers(item, `${path}.${key}`);
    }
  }
}

async function readValidated(fixture, threadIds = [fixture.mainId]) {
  const base = {
    snapshotPath: fixture.dbPath,
    allow: { threadIds, roles: { [fixture.mainId]: "main" } },
    limits: LIMITS,
  };
  const durable = await readOfflinePiSnapshot({ ...base, mode: "durable-readonly" });
  const sql = await readOfflinePiSnapshot({ ...base, mode: "metadata-sql" });
  const auto = await readOfflinePiSnapshot(base);
  assert.equal(JSON.stringify(durable), JSON.stringify(sql));
  assert.equal(JSON.stringify(durable), JSON.stringify(auto));
  assertSnapshotShape(durable);
  assert.deepEqual(validatePortableSnapshot(durable), []);
  const projected = projectSnapshot(durable);
  assert.ok(projected && typeof projected === "object");
  assertNoNegativeNumbers(durable);
  return durable;
}

test("F13 regression: invalid/path-like task status is replaced with unknown + partial, never leaked", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    mutateTaskRecord(fixture.dbPath, 9001, (record) => {
      record.state.status = "/Users/canary-secret";
    });
    mutateTaskRecord(fixture.dbPath, 9002, (record) => {
      record.state.status = "future-status";
    });
    const snapshot = await readValidated(fixture);
    assert.equal(snapshot.status, "partial");
    assert.equal(snapshot.source.completeness, "partial");
    assert.ok(snapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
    const thread = snapshot.threads[0];
    assert.equal(thread.completeness, "partial");
    const tasks = new Map(thread.tasks.map((task) => [task.id, task]));
    assert.equal(tasks.get("9001").status, "unknown");
    assert.equal(tasks.get("9002").status, "unknown");
    const serialized = JSON.stringify(snapshot);
    assert.equal(serialized.includes("/Users/canary-secret"), false);
    assert.equal(serialized.includes("future-status"), false);
  } finally {
    await removeDir(dir);
  }
});

test("F13b regression: invalid parentId values become null + partial", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    for (const invalidParentId of ["9".repeat(70), "UPPER", "bad_id"]) {
      mutateConversationRecord(fixture.dbPath, Number(fixture.forkId), (record) => {
        record.parent.conversationId = invalidParentId;
      });
      const snapshot = await readValidated(fixture, [fixture.mainId, fixture.forkId]);
      assert.equal(snapshot.status, "partial");
      assert.equal(snapshot.source.completeness, "partial");
      assert.ok(snapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
      const fork = snapshot.threads.find((thread) => thread.id === fixture.forkId);
      assert.ok(fork);
      assert.equal(fork.parentId, null);
      assert.equal(fork.completeness, "partial");
      assert.equal(JSON.stringify(snapshot).includes(invalidParentId), false);
    }
  } finally {
    await removeDir(dir);
  }
});

test("F14 regression: negative timestamps, durations, usage numbers and task times become null + partial", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    mutateEntryRecord(fixture.dbPath, fixture.entryIds.user, (record) => {
      record.model[0].timestamp = -5;
      record.model[0].durationMs = -1;
    });
    mutateEntryRecord(fixture.dbPath, fixture.entryIds.assistant, (record) => {
      record.model[0].usage.input = -3;
      record.model[0].usage.cost.total = -0.5;
    });
    mutateTaskRecord(fixture.dbPath, 9001, (record) => {
      record.startedAt = -5;
    });
    mutateUsageDocument(fixture.dbPath, Number(fixture.mainId), (value) => {
      value.models["synthetic-provider/synthetic-model"].input = -3;
      value.models["synthetic-provider/synthetic-model"].cost.total = -0.5;
    });
    const snapshot = await readValidated(fixture);
    assert.equal(snapshot.status, "partial");
    assert.equal(snapshot.source.completeness, "partial");
    assert.ok(snapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
    assert.ok(snapshot.issues.some((issue) => issue.code === "LEDGER_TRUNCATED"));
    const thread = snapshot.threads[0];
    assert.equal(thread.completeness, "partial");

    const user = thread.entries.find((entry) => entry.id === fixture.entryIds.user);
    assert.equal(user.timestamp, null);
    assert.equal(user.durationMs, null);

    const assistant = thread.entries.find((entry) => entry.id === fixture.entryIds.assistant);
    assert.equal(assistant.usage.input, null);
    assert.equal(assistant.usage.costTotal, null);
    assert.equal(assistant.usage.output, 50);
    assert.equal(assistant.usage.totalTokens, 165);

    const task = thread.tasks.find((item) => item.id === "9001");
    assert.equal(task.startedAt, null);
    assert.equal(task.endedAt, 1766900000200);

    assert.equal(thread.ledger.modelUsages[0].input, null);
    assert.equal(thread.ledger.modelUsages[0].costTotal, null);
    assert.equal(thread.ledger.modelUsages[0].output, 56);
  } finally {
    await removeDir(dir);
  }
});

test("F14 unit: projectLedger flags negative Usage values and keeps zero/positive values", () => {
  const result = projectLedger({
    models: {
      m: {
        input: -3,
        output: 0,
        cacheRead: 0,
        cacheWrite: 0,
        reasoning: 0,
        totalTokens: 0,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: -0.5 },
      },
    },
    tools: {},
  });
  assert.equal(result.truncated, true);
  assert.equal(result.invalid, false);
  assert.equal(result.ledger.modelUsages[0].input, null);
  assert.equal(result.ledger.modelUsages[0].costTotal, null);
  assert.equal(result.ledger.modelUsages[0].output, 0);
});
