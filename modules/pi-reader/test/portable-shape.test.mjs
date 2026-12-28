import assert from "node:assert/strict";
import test from "node:test";
import { DatabaseSync } from "node:sqlite";
import {
  CANARIES,
  CANARY_LIST,
  buildSyntheticSnapshot,
  createTempDir,
  removeDir,
  snapshotDirState,
} from "./helpers/build-fixture.mjs";
import { assertEntryShape, assertSnapshotShape } from "./helpers/assert-shape.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";

const LIMITS = { maxThreads: 4, maxEntriesPerThread: 100, maxTasksPerThread: 10 };

test("durable-readonly emits the strict metadata allowlist, preserves absence vs zero, and never leaks canaries", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const before = await snapshotDirState(dir);
    const snapshot = await readOfflinePiSnapshot({
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: LIMITS,
      mode: "durable-readonly",
    });
    const after = await snapshotDirState(dir);
    assert.deepEqual(after, before, "snapshot bytes and sidecars must remain unchanged");

    assertSnapshotShape(snapshot);
    assert.equal(snapshot.status, "partial");
    assert.deepEqual(snapshot.issues, [{ code: "UNKNOWN_ENTRY_KIND" }]);
    assert.equal(snapshot.source.inputFormatVersion, "pi-roam-1.12.0");
    assert.equal(snapshot.source.storeSchemaVersion, 4);
    assert.equal(snapshot.source.completeness, "partial");
    assert.deepEqual(snapshot.source.bounds, LIMITS);

    assert.equal(snapshot.threads.length, 2);
    const [main, fork] = snapshot.threads;
    assert.equal(main.id, fixture.mainId);
    assert.equal(main.role, "main");
    assert.equal(main.parentId, null);
    assert.equal(main.completeness, "partial");
    assert.equal(fork.id, fixture.forkId);
    assert.equal(fork.role, "unknown");
    assert.equal(fork.parentId, fixture.mainId);
    assert.equal(fork.completeness, "complete");

    // Fork contains only its own entry, never the parent's prefix.
    assert.deepEqual(
      fork.entries.map((entry) => entry.id),
      [fixture.entryIds.forkEntry],
    );
    assert.equal(fork.entries[0].kind, "pi.user");

    const byId = new Map(main.entries.map((entry) => [entry.id, entry]));
    assert.deepEqual(
      main.entries.map((entry) => entry.id),
      [
        fixture.entryIds.system,
        fixture.entryIds.user,
        fixture.entryIds.inputPlugin,
        fixture.entryIds.inputSubagent,
        fixture.entryIds.assistant,
        fixture.entryIds.toolResult,
        fixture.entryIds.toolResultError,
        fixture.entryIds.assistantError,
        fixture.entryIds.compaction,
        fixture.entryIds.resetHandoff,
        fixture.entryIds.resetPlain,
      ],
    );

    const system = byId.get(fixture.entryIds.system);
    assert.equal(system.kind, "pi.system");
    assert.deepEqual(system.sectionKeys, ["alpha", "beta"]);
    assert.deepEqual(system.toolsAdded, ["bash", "codemode"]);
    assert.deepEqual(system.toolsRemoved, ["oldTool"]);
    assert.equal(Object.hasOwn(system, "stopReason"), false);

    const user = byId.get(fixture.entryIds.user);
    assert.equal(user.kind, "pi.user");
    assert.equal(Object.hasOwn(user, "stopReason"), false);
    assert.deepEqual(Object.keys(user).sort(), ["durationMs", "id", "kind", "timestamp"]);

    // pi.harness.input is outside the v1 kind allowlist: mapped to unknown, thread marked partial.
    for (const id of [fixture.entryIds.inputPlugin, fixture.entryIds.inputSubagent]) {
      const entry = byId.get(id);
      assert.equal(entry.kind, "unknown");
      assert.deepEqual(Object.keys(entry).sort(), ["durationMs", "id", "kind", "timestamp"]);
    }

    const assistant = byId.get(fixture.entryIds.assistant);
    assert.equal(assistant.kind, "pi.assistant");
    assert.equal(assistant.stopReason, "toolUse");
    assert.deepEqual(assistant.usage, {
      input: 100,
      output: 50,
      cacheRead: 10,
      cacheWrite: 5,
      reasoning: 7,
      totalTokens: 165,
      costTotal: 0.0033,
      totalFromProvider: false,
    });
    assert.deepEqual(assistant.toolCalls, [
      { id: "call-1", name: "codemode" },
      { id: "call-2", name: "bash" },
    ]);
    assert.equal(assistant.error, false);

    const toolResult = byId.get(fixture.entryIds.toolResult);
    assert.equal(toolResult.kind, "pi.tool-result");
    assert.equal(toolResult.toolCallId, "call-1");
    assert.equal(toolResult.toolName, "codemode");
    assert.equal(toolResult.isError, false);
    assert.deepEqual(toolResult.nested, { present: true, complete: false, count: 2 });
    assert.equal(Object.hasOwn(toolResult, "usage"), false);

    const toolResultError = byId.get(fixture.entryIds.toolResultError);
    assert.equal(toolResultError.isError, true);
    assert.equal(toolResultError.nested, null);

    const assistantError = byId.get(fixture.entryIds.assistantError);
    assert.equal(assistantError.stopReason, "error");
    assert.equal(assistantError.error, true);
    assert.deepEqual(assistantError.usage, {
      input: 0,
      output: 0,
      cacheRead: 0,
      cacheWrite: 0,
      reasoning: null,
      totalTokens: 0,
      costTotal: 0,
      totalFromProvider: null,
    });
    assert.deepEqual(assistantError.toolCalls, []);

    const compaction = byId.get(fixture.entryIds.compaction);
    assert.equal(compaction.kind, "pi.compaction");
    assert.equal(compaction.reason, "threshold");
    assert.equal(compaction.head, fixture.entryIds.system);
    assert.equal(compaction.timestamp, 1766900004000);
    assert.equal(Object.hasOwn(compaction, "stopReason"), false);

    const resetHandoff = byId.get(fixture.entryIds.resetHandoff);
    assert.equal(resetHandoff.kind, "pi.reset");
    assert.equal(resetHandoff.hadHandoff, true);
    assert.equal(resetHandoff.timestamp, 1766900005000);
    const resetPlain = byId.get(fixture.entryIds.resetPlain);
    assert.equal(resetPlain.hadHandoff, false);
    assert.equal(resetPlain.timestamp, null);

    assert.deepEqual(main.tasks, [
      {
        id: "9001",
        status: "terminal",
        startedAt: 1766900000100,
        endedAt: 1766900000200,
        abortRequested: false,
        background: true,
      },
      {
        id: "9002",
        status: "running",
        startedAt: 1766900000300,
        endedAt: null,
        abortRequested: true,
        background: false,
      },
    ]);
    assert.deepEqual(fork.tasks, [
      {
        id: "9003",
        status: "terminal",
        startedAt: 1766900000400,
        endedAt: 1766900000500,
        abortRequested: false,
        background: false,
      },
    ]);

    assert.deepEqual(main.ledger, {
      present: true,
      timeKnown: false,
      comparableToEntries: false,
      modelUsages: [
        {
          input: 105,
          output: 56,
          cacheRead: 10,
          cacheWrite: 5,
          reasoning: 7,
          totalTokens: 176,
          costTotal: 0.0037,
          totalFromProvider: false,
        },
      ],
      toolUsages: [
        {
          input: 1,
          output: 2,
          cacheRead: 0,
          cacheWrite: 0,
          reasoning: null,
          totalTokens: 3,
          costTotal: 0.0003,
          totalFromProvider: null,
        },
      ],
    });
    assert.deepEqual(fork.ledger, {
      present: true,
      timeKnown: false,
      comparableToEntries: false,
      modelUsages: [],
      toolUsages: [],
    });

    const serialized = JSON.stringify(snapshot);
    for (const canary of CANARY_LIST) {
      assert.equal(serialized.includes(canary), false, `canary leaked: ${canary}`);
    }
    assert.equal(serialized.includes(dir), false);
    assert.equal(serialized.includes("/Users/synthetic-private"), false);
    assert.equal(serialized.includes("sk-ARCLOOP_CANARY_SECRET"), false);
    assert.equal(serialized.includes("synthetic-provider"), false);
    assert.equal(serialized.includes("synthetic-model"), false);
    assert.equal(serialized.includes("9004"), false);
    assert.equal(snapshot.threads.some((thread) => thread.id === fixture.disallowedId), false);

    for (const entry of main.entries) assertEntryShape(entry);
  } finally {
    await removeDir(dir);
  }
});

test("modes auto, durable-readonly and metadata-sql are byte-identical and deterministic", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const base = {
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: LIMITS,
    };
    const durable = await readOfflinePiSnapshot({ ...base, mode: "durable-readonly" });
    const sql = await readOfflinePiSnapshot({ ...base, mode: "metadata-sql" });
    const auto = await readOfflinePiSnapshot(base);
    const durableAgain = await readOfflinePiSnapshot({ ...base, mode: "durable-readonly" });
    assert.equal(JSON.stringify(durable), JSON.stringify(sql));
    assert.equal(JSON.stringify(durable), JSON.stringify(auto));
    assert.equal(JSON.stringify(durable), JSON.stringify(durableAgain));
  } finally {
    await removeDir(dir);
  }
});

test("limits truncate deterministically, flag partial, and report missing allowlisted threads as unknown", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const snapshot = await readOfflinePiSnapshot({
      snapshotPath: fixture.dbPath,
      allow: {
        threadIds: [fixture.mainId, fixture.forkId, "999999"],
        roles: { [fixture.mainId]: "main", [fixture.forkId]: "reviewer" },
      },
      limits: { maxThreads: 3, maxEntriesPerThread: 2, maxTasksPerThread: 1 },
    });
    assertSnapshotShape(snapshot);
    assert.equal(snapshot.status, "partial");
    assert.equal(snapshot.source.completeness, "partial");
    assert.deepEqual(snapshot.issues, [
      { code: "ALLOWED_THREAD_NOT_FOUND" },
      { code: "ENTRIES_TRUNCATED" },
      { code: "TASKS_TRUNCATED" },
    ]);
    assert.deepEqual(
      snapshot.threads.map((thread) => [thread.id, thread.completeness, thread.role]),
      [
        [fixture.mainId, "partial", "main"],
        [fixture.forkId, "complete", "reviewer"],
        ["999999", "unknown", "unknown"],
      ],
    );
    assert.deepEqual(
      snapshot.threads[0].entries.map((entry) => entry.id),
      [fixture.entryIds.system, fixture.entryIds.user],
    );
    assert.deepEqual(snapshot.threads[0].tasks.map((task) => task.id), ["9001"]);
    assert.deepEqual(snapshot.threads[0].ledger.modelUsages[0].input, 105);
    const missing = snapshot.threads[2];
    assert.equal(missing.parentId, null);
    assert.deepEqual(missing.entries, []);
    assert.deepEqual(missing.tasks, []);
    assert.equal(missing.ledger, null);
    const serialized = JSON.stringify(snapshot);
    for (const canary of CANARY_LIST) assert.equal(serialized.includes(canary), false);
  } finally {
    await removeDir(dir);
  }
});

test("ledger deltas in chord_revisions are applied identically by both modes", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const sqlite = new DatabaseSync(fixture.dbPath);
    const document = sqlite
      .prepare(
        "SELECT id, version FROM chord_documents WHERE owner = 'pi.harness.durable' AND namespace = 'conversation:1' AND kind = 'pi.usage' AND key = '' AND retired_at IS NULL",
      )
      .get();
    assert.ok(document);
    const maxSeq = sqlite.prepare("SELECT max(seq) AS seq FROM chord_revisions").get().seq;
    sqlite
      .prepare('INSERT INTO chord_revisions (document_id, seq, kind, version, content) VALUES (?, ?, ?, ?, ?)')
      .run(
        document.id,
        maxSeq + 1,
        "delta",
        document.version,
        JSON.stringify([["s", ["models", "synthetic-provider/synthetic-model", "input"], 777]]),
      );
    sqlite.prepare("UPDATE chord_documents SET revision = revision + 1 WHERE id = ?").run(document.id);
    sqlite.close();

    const options = {
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId] },
      limits: { maxThreads: 1, maxEntriesPerThread: 20, maxTasksPerThread: 5 },
    };
    const durable = await readOfflinePiSnapshot({ ...options, mode: "durable-readonly" });
    const sql = await readOfflinePiSnapshot({ ...options, mode: "metadata-sql" });
    assert.equal(JSON.stringify(durable), JSON.stringify(sql));
    assert.equal(durable.threads[0].ledger.modelUsages[0].input, 777);
    assert.equal(durable.threads[0].ledger.toolUsages[0].input, 1);
  } finally {
    await removeDir(dir);
  }
});
