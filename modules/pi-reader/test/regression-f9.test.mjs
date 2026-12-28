import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import { buildSyntheticSnapshot, createTempDir, removeDir } from "./helpers/build-fixture.mjs";
import { assertSnapshotShape } from "./helpers/assert-shape.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";
import { projectEntry, projectTask } from "../src/projection.mjs";
import { validatePortableSnapshot } from "../../projection/index.mjs";

const LIMITS = { maxThreads: 2, maxEntriesPerThread: 50, maxTasksPerThread: 10 };

function mutateEntryRecord(dbPath, entryId, mutate) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare('SELECT record FROM "pi.harness.durable:entries" WHERE id = ?').get(entryId);
  assert.ok(row, "synthetic entry row exists");
  const record = JSON.parse(row.record);
  mutate(record);
  db.prepare('UPDATE "pi.harness.durable:entries" SET record = ? WHERE id = ?').run(
    JSON.stringify(record),
    entryId,
  );
  db.close();
}

function mutateTaskRecord(dbPath, rowId, mutate) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare('SELECT record FROM "pi.harness.durable:tasks" WHERE id = ?').get(rowId);
  assert.ok(row, "synthetic task row exists");
  const record = JSON.parse(row.record);
  mutate(record);
  db.prepare('UPDATE "pi.harness.durable:tasks" SET record = ? WHERE id = ?').run(
    JSON.stringify(record),
    rowId,
  );
  db.close();
}

async function readBothModes(fixture) {
  const base = {
    snapshotPath: fixture.dbPath,
    allow: { threadIds: [fixture.mainId], roles: { [fixture.mainId]: "main" } },
    limits: LIMITS,
  };
  const durable = await readOfflinePiSnapshot({ ...base, mode: "durable-readonly" });
  const sql = await readOfflinePiSnapshot({ ...base, mode: "metadata-sql" });
  const auto = await readOfflinePiSnapshot(base);
  assert.equal(JSON.stringify(durable), JSON.stringify(sql));
  assert.equal(JSON.stringify(durable), JSON.stringify(auto));
  assertSnapshotShape(durable);
  assert.deepEqual(validatePortableSnapshot(durable), []);
  return durable;
}

test("F9 regression: overlong tool-result toolCallId/toolName cannot be dropped silently", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    mutateEntryRecord(fixture.dbPath, fixture.entryIds.toolResult, (record) => {
      record.model[0].toolCallId = "T".repeat(200);
      record.model[0].toolName = "N".repeat(200);
    });
    const snapshot = await readBothModes(fixture);
    assert.equal(snapshot.status, "partial");
    assert.equal(snapshot.source.completeness, "partial");
    assert.ok(snapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
    const thread = snapshot.threads[0];
    assert.equal(thread.completeness, "partial");
    const entry = thread.entries.find((item) => item.id === fixture.entryIds.toolResult);
    assert.equal(entry.kind, "pi.tool-result");
    assert.equal(entry.toolCallId, null);
    assert.equal(entry.toolName, null);
    assert.equal(entry.isError, false);
    assert.deepEqual(entry.nested, { present: true, complete: false, count: 2 });
    assert.equal(JSON.stringify(snapshot).includes("T".repeat(200)), false);
    assert.equal(JSON.stringify(snapshot).includes("N".repeat(200)), false);
  } finally {
    await removeDir(dir);
  }
});

test("F9 regression: 70-character entry id and task id are bounded and flagged", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const longEntryId = "9".repeat(70);
    const longTaskId = "8".repeat(70);
    mutateEntryRecord(fixture.dbPath, fixture.entryIds.user, (record) => {
      record.id = longEntryId;
    });
    mutateTaskRecord(fixture.dbPath, 9001, (record) => {
      record.id = longTaskId;
    });
    const snapshot = await readBothModes(fixture);
    assert.equal(snapshot.status, "partial");
    assert.equal(snapshot.source.completeness, "partial");
    assert.ok(snapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
    const thread = snapshot.threads[0];
    assert.equal(thread.completeness, "partial");
    const boundedEntry = thread.entries.find((entry) => entry.id === "9".repeat(64));
    assert.ok(boundedEntry, "overlong entry id is deterministically bounded to the v1 limit");
    assert.equal(boundedEntry.id.length, 64);
    assert.equal(boundedEntry.kind, "pi.user");
    const boundedTask = thread.tasks.find((task) => task.id === "8".repeat(64));
    assert.ok(boundedTask, "overlong task id is deterministically bounded to the v1 limit");
    assert.equal(boundedTask.id.length, 64);
    assert.equal(boundedTask.status, "terminal");
    assert.equal(JSON.stringify(snapshot).includes(longEntryId), false);
    assert.equal(JSON.stringify(snapshot).includes(longTaskId), false);
  } finally {
    await removeDir(dir);
  }
});

test("F9 regression: 200-character compaction head is replaced safely and flagged", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const longHead = "7".repeat(200);
    mutateEntryRecord(fixture.dbPath, fixture.entryIds.compaction, (record) => {
      record.head = longHead;
    });
    const snapshot = await readBothModes(fixture);
    assert.equal(snapshot.status, "partial");
    assert.equal(snapshot.source.completeness, "partial");
    assert.ok(snapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
    const thread = snapshot.threads[0];
    assert.equal(thread.completeness, "partial");
    const compaction = thread.entries.find((entry) => entry.id === fixture.entryIds.compaction);
    assert.equal(compaction.kind, "pi.compaction");
    assert.equal(compaction.head, null);
    assert.equal(compaction.reason, "threshold");
    assert.equal(JSON.stringify(snapshot).includes(longHead), false);
  } finally {
    await removeDir(dir);
  }
});

test("F9 regression: every bounded projection field flags length/cap loss", () => {
  const toolResult = projectEntry({
    id: 1,
    kind: "pi.tool-result",
    model: [
      {
        role: "toolResult",
        toolCallId: "id".repeat(100),
        toolName: "name".repeat(100),
        content: [],
        isError: false,
        nestedCalls: { calls: [], complete: "not-bool" },
        timestamp: 1,
      },
    ],
  });
  assert.equal(toolResult.truncated, true);
  assert.equal(toolResult.entry.toolCallId, null);
  assert.equal(toolResult.entry.toolName, null);
  assert.equal(toolResult.entry.nested.complete, null);

  const compaction = projectEntry({
    id: 2,
    kind: "pi.compaction",
    head: "h".repeat(200),
    data: { reason: "future-reason" },
    model: [{ role: "user", content: "text", timestamp: 2 }],
  });
  assert.equal(compaction.truncated, true);
  assert.equal(compaction.entry.head, null);
  assert.equal(compaction.entry.reason, null);

  const assistant = projectEntry({
    id: 3,
    kind: "pi.assistant",
    model: [
      {
        role: "assistant",
        content: [
          { type: "toolCall", id: "c".repeat(200), name: "bash" },
          { type: "toolCall", id: "ok", name: "n".repeat(200) },
        ],
        stopReason: "future-stop-reason",
        usage: null,
        timestamp: 3,
      },
    ],
  });
  assert.equal(assistant.truncated, true);
  assert.deepEqual(assistant.entry.toolCalls, []);
  assert.equal(Object.hasOwn(assistant.entry, "stopReason"), false);

  const system = projectEntry({
    id: 4,
    kind: "pi.system",
    model: [
      {
        role: "system",
        content: "hidden",
        sections: { ["s".repeat(200)]: "value", ["k".repeat(200)]: "value" },
        toolsAdded: [{ name: "t".repeat(200), description: "x", parameters: {} }],
        toolsRemoved: ["r".repeat(200)],
        timestamp: 4,
      },
    ],
  });
  assert.equal(system.truncated, true);
  assert.deepEqual(system.entry.sectionKeys, []);
  assert.deepEqual(system.entry.toolsAdded, []);
  assert.deepEqual(system.entry.toolsRemoved, []);

  const task = projectTask({
    id: "i".repeat(70),
    state: { status: "s".repeat(70) },
    startedAt: 1,
    abortRequested: false,
    background: false,
  });
  assert.equal(task.truncated, true);
  assert.equal(task.task.id.length, 64);
  assert.equal(task.task.status, "unknown");
});
