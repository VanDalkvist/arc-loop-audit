import assert from "node:assert/strict";

const USAGE_KEYS = [
  "cacheRead",
  "cacheWrite",
  "costTotal",
  "input",
  "output",
  "reasoning",
  "totalFromProvider",
  "totalTokens",
];
const ENTRY_BASE = ["durationMs", "id", "kind", "timestamp"];
const ENTRY_EXTRA = {
  "pi.assistant": ["error", "toolCalls", "usage"],
  "pi.tool-result": ["isError", "nested", "toolCallId", "toolName"],
  "pi.system": ["sectionKeys", "toolsAdded", "toolsRemoved"],
  "pi.compaction": ["head", "reason"],
  "pi.reset": ["hadHandoff"],
  "pi.user": [],
  "pi.harness.input": [],
  unknown: [],
};

function keys(object) {
  return Object.keys(object).sort();
}

export function assertUsageShape(usage) {
  assert.deepEqual(keys(usage), USAGE_KEYS);
}

export function assertEntryShape(entry) {
  const allowed = [...ENTRY_BASE, ...ENTRY_EXTRA[entry.kind]];
  if (Object.hasOwn(entry, "stopReason")) allowed.push("stopReason");
  assert.deepEqual(keys(entry), allowed.sort(), `unexpected entry keys for kind ${entry.kind}`);
  if (entry.kind === "pi.assistant") {
    if (entry.usage !== null) assertUsageShape(entry.usage);
    for (const call of entry.toolCalls) {
      assert.deepEqual(keys(call), ["id", "name"]);
    }
    assert.equal(typeof entry.error, "boolean");
  }
  if (entry.kind === "pi.tool-result") {
    if (entry.nested !== null) {
      assert.deepEqual(keys(entry.nested), ["complete", "count", "present"]);
    }
  }
  if (entry.kind === "pi.system") {
    assert.ok(Array.isArray(entry.sectionKeys));
    assert.ok(Array.isArray(entry.toolsAdded));
    assert.ok(Array.isArray(entry.toolsRemoved));
  }
  if (entry.kind === "pi.compaction") {
    assert.equal(typeof entry.reason === "string" || entry.reason === null, true);
    assert.equal(typeof entry.head === "string" || entry.head === null, true);
  }
  if (entry.kind === "pi.reset") assert.equal(typeof entry.hadHandoff, "boolean");
}

export function assertSnapshotShape(snapshot, { allowEmptyThreads = false } = {}) {
  assert.deepEqual(keys(snapshot), ["issues", "schema", "schemaVersion", "source", "status", "threads"]);
  assert.equal(snapshot.schema, "arc-loop-audit.snapshot");
  assert.equal(snapshot.schemaVersion, 1);
  assert.ok(["ok", "partial", "unsupported"].includes(snapshot.status));
  assert.ok(Array.isArray(snapshot.issues));
  for (const issue of snapshot.issues) {
    assert.deepEqual(keys(issue), ["code"]);
    assert.equal(typeof issue.code, "string");
    assert.ok(!issue.code.includes("/"));
  }
  assert.deepEqual(keys(snapshot.source), [
    "bounds",
    "completeness",
    "inputFormatVersion",
    "kind",
    "reader",
    "redaction",
    "storeSchemaVersion",
  ]);
  assert.deepEqual(keys(snapshot.source.bounds), [
    "maxEntriesPerThread",
    "maxTasksPerThread",
    "maxThreads",
  ]);
  assert.equal(snapshot.source.kind, "pi-roam-worker-snapshot");
  assert.equal(snapshot.source.redaction, "metadata-only-allowlist");
  assert.equal(snapshot.source.reader, "arc-loop-audit/pi-reader@0.2.0");
  assert.ok(["complete", "partial", "unknown"].includes(snapshot.source.completeness));
  assert.ok(
    snapshot.source.inputFormatVersion === "pi-roam-1.12.0" ||
      snapshot.source.inputFormatVersion === "unknown",
  );
  assert.ok(snapshot.source.storeSchemaVersion === 4 || snapshot.source.storeSchemaVersion === "unknown");
  if (!allowEmptyThreads) assert.ok(snapshot.threads.length > 0);
  for (const thread of snapshot.threads) {
    assert.deepEqual(keys(thread), [
      "completeness",
      "entries",
      "id",
      "ledger",
      "parentId",
      "role",
      "tasks",
    ]);
    assert.equal(typeof thread.id, "string");
    assert.ok(["main", "reviewer", "worker", "unknown"].includes(thread.role));
    assert.ok(thread.parentId === null || typeof thread.parentId === "string");
    assert.ok(["complete", "partial", "unknown"].includes(thread.completeness));
    assert.ok(Array.isArray(thread.entries));
    assert.ok(Array.isArray(thread.tasks));
    for (const entry of thread.entries) assertEntryShape(entry);
    for (const task of thread.tasks) {
      assert.deepEqual(keys(task), [
        "abortRequested",
        "background",
        "endedAt",
        "id",
        "startedAt",
        "status",
      ]);
    }
    if (thread.ledger !== null) {
      assert.deepEqual(keys(thread.ledger), [
        "comparableToEntries",
        "modelUsages",
        "present",
        "timeKnown",
        "toolUsages",
      ]);
      assert.equal(thread.ledger.present, true);
      assert.equal(thread.ledger.timeKnown, false);
      assert.equal(thread.ledger.comparableToEntries, false);
      for (const usage of thread.ledger.modelUsages) assertUsageShape(usage);
      for (const usage of thread.ledger.toolUsages) assertUsageShape(usage);
    }
  }
}
