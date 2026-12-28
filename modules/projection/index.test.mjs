import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BASIS,
  PROJECTION_SCHEMA,
  PortableSnapshotError,
  STATE,
  canonicalJson,
  projectSnapshot,
  sha256Hex,
  validatePortableSnapshot,
} from "./index.mjs";
import {
  completeSnapshot,
  partialSnapshot,
  unsupportedSchemaVersionSnapshot,
  unsupportedStatusSnapshot,
} from "./test-fixtures.mjs";

const byId = (projection) => new Map(projection.cells.map((cell) => [cell.id, cell]));

test("canonicalJson sorts object keys deterministically and hashes stably", () => {
  const a = { b: 1, a: [{ z: 2, y: 3 }] };
  const b = { a: [{ y: 3, z: 2 }], b: 1 };
  assert.equal(canonicalJson(a), '{"a":[{"y":3,"z":2}],"b":1}');
  assert.equal(canonicalJson(a), canonicalJson(b));
  assert.equal(sha256Hex(canonicalJson(a)), sha256Hex(canonicalJson(b)));
});

test("complete synthetic snapshot yields deterministic addressed cells with explicit basis and states", () => {
  const snapshot = completeSnapshot();
  const before = canonicalJson(snapshot);
  const first = projectSnapshot(snapshot);
  const second = projectSnapshot(completeSnapshot());
  assert.equal(canonicalJson(snapshot), before, "projection does not mutate input");
  assert.deepEqual(first, second);
  assert.equal(sha256Hex(canonicalJson(first)), sha256Hex(canonicalJson(second)));
  assert.equal(first.schema, PROJECTION_SCHEMA);
  assert.equal(first.schemaVersion, 1);
  assert.equal(first.status, "observed");
  assert.equal(first.source.snapshotSchemaVersion, 1);
  assert.equal(first.source.threadCount, 1);

  for (const cell of first.cells) {
    assert.ok(STATE.includes(cell.state), cell.id);
    assert.ok(BASIS.includes(cell.basis), cell.id);
    assert.equal(cell.address.sourceKind, "portable-snapshot");
    assert.ok(cell.address.sourceId);
    assert.ok(cell.address.field);
    assert.ok(cell.method);
    if (["unknown", "not-applicable", "unsupported", "not-observed"].includes(cell.state)) {
      assert.equal(cell.value, null, `${cell.id} must not turn missing into a value`);
    }
  }

  const cells = byId(first);
  const thread = (metric) => cells.get(`thread:thread-1:${metric}`);
  assert.equal(thread("entries.total").value, 10);
  assert.equal(thread("entries.user").value, 1);
  assert.equal(thread("entries.assistant").value, 3);
  assert.equal(thread("entries.toolResult").value, 3);
  assert.equal(thread("entries.system").value, 1);
  assert.equal(thread("entries.compaction").value, 1);
  assert.equal(thread("entries.reset").value, 1);
  assert.equal(thread("entries.harnessInput").value, 0);
  assert.equal(thread("entries.unknown").value, 0);

  assert.equal(thread("toolCalls.total").value, 3);
  assert.equal(thread("toolPairs.matched").value, 3);
  assert.equal(thread("toolPairs.matched").basis, "exact");
  assert.equal(thread("toolPairs.unmatchedCalls").value, 0);
  assert.equal(thread("toolPairs.orphanResults").value, 0);
  assert.equal(thread("toolResults.errorCount").value, 1);
  assert.equal(thread("toolResults.errorUnknownCount").value, 0);
  assert.equal(thread("nested.callCount").value, 3);
  assert.equal(thread("nested.incompleteCount").value, 1);

  assert.equal(thread("usage.presentCount").value, 2);
  assert.equal(thread("usage.missingCount").value, 0);
  assert.equal(thread("usage.placeholderCount").value, 1);
  assert.equal(thread("usage.placeholderCount").basis, "derived");

  assert.equal(thread("tokens.input").value, 150);
  assert.equal(thread("tokens.output").value, 70);
  assert.equal(thread("tokens.cacheRead").value, 500);
  assert.equal(thread("tokens.cacheWrite").value, 15);
  assert.equal(thread("tokens.reasoning").value, 24);
  assert.equal(thread("tokens.totalTokens").value, 735);
  assert.equal(thread("tokens.totalTokens").state, "partial");
  assert.deepEqual(thread("tokens.totalTokens").coverage, { observed: 2, total: 3 });
  assert.equal(thread("tokens.totalFormulaMismatchCount").value, 0);
  assert.equal(thread("tokens.totalFormulaMismatchCount").state, "partial");

  assert.equal(thread("cost.total").value, 0.75);
  assert.equal(thread("cost.total").state, "partial");
  assert.equal(thread("cost.providerReportedCount").value, 1);
  assert.equal(thread("cost.catalogEstimateCount").value, 1);
  assert.equal(thread("cost.missingCount").value, 1);
  assert.equal(thread("cost.provenance").value, "mixed");
  assert.equal(thread("cost.provenance").state, "partial");
  assert.equal(thread("cost.payment").state, "unknown");
  assert.equal(thread("cost.payment").value, null);

  assert.equal(thread("tasks.total").value, 2);
  assert.deepEqual(thread("tasks.byStatus").value, { completed: 1, running: 1 });

  assert.equal(thread("ledger.present").value, true);
  assert.equal(thread("ledger.modelUsages.count").value, 1);
  assert.equal(thread("ledger.toolUsages.count").value, 0);
  assert.equal(thread("ledger.models.totalTokens").value, 1000);
  assert.equal(thread("ledger.tools.totalTokens").state, "not-applicable");
  assert.equal(thread("ledger.tools.totalTokens").value, null);

  assert.equal(cells.get("total:entries.total").value, 10);
  assert.equal(cells.get("total:tokens.input").value, 150);
  assert.equal(cells.get("total:toolPairs.matched").value, 3);
  assert.equal(cells.has("total:ledger.present"), false);

  assert.ok(first.cells.every((cell, index) => index === 0 || first.cells[index - 1].id < cell.id));
});

test("partial snapshot keeps unknown values null instead of zero and distinguishes states", () => {
  const projection = projectSnapshot(partialSnapshot());
  assert.equal(projection.status, "partial");
  const cells = byId(projection);
  const entries = cells.get("thread:thread-p:entries.total");
  assert.equal(entries.state, "partial");
  assert.equal(entries.value, 2);
  assert.deepEqual(entries.coverage, { observed: 2, total: null });
  assert.equal(cells.get("thread:thread-p:entries.unknown").value, 1);
  assert.equal(cells.get("thread:thread-p:entries.harnessInput").value, 0);

  const tokens = cells.get("thread:thread-p:tokens.input");
  assert.equal(tokens.state, "unknown");
  assert.equal(tokens.value, null);
  assert.deepEqual(tokens.coverage, { observed: 0, total: null });

  assert.equal(cells.get("thread:thread-p:usage.missingCount").value, 1);
  assert.equal(cells.get("thread:thread-p:cost.total").state, "unknown");
  assert.equal(cells.get("thread:thread-p:cost.total").value, null);
  assert.equal(cells.get("thread:thread-p:ledger.present").state, "not-observed");
  assert.equal(cells.get("thread:thread-p:ledger.present").value, null);
  assert.equal(cells.get("thread:thread-p:cost.payment").state, "unknown");

  const codes = projection.issues.map((issue) => issue.code);
  assert.ok(codes.includes("THREAD_PARTIAL"));
  assert.ok(codes.includes("UNKNOWN_ENTRIES_PRESENT"));
  assert.deepEqual(validatePortableSnapshot(partialSnapshot()), []);
});

test("unknown schema version and unsupported snapshot produce explicit unsupported projection", () => {
  const versionTwo = projectSnapshot(unsupportedSchemaVersionSnapshot());
  assert.equal(versionTwo.status, "unsupported");
  assert.equal(versionTwo.source.snapshotSchemaVersion, 2);
  assert.deepEqual(versionTwo.cells, []);
  assert.ok(versionTwo.issues.some((issue) => issue.code === "UNSUPPORTED_SCHEMA_VERSION"));

  const unsupported = projectSnapshot(unsupportedStatusSnapshot());
  assert.equal(unsupported.status, "unsupported");
  assert.deepEqual(unsupported.cells, []);
  assert.ok(unsupported.issues.some((issue) => issue.code === "UNSUPPORTED_STORE_SCHEMA"));
  assert.ok(unsupported.issues.some((issue) => issue.code === "SNAPSHOT_STATUS_UNSUPPORTED"));
});

test("malformed snapshots are rejected with safe codes and without echoing raw values", () => {
  const extra = { ...completeSnapshot(), secret: "canary-value" };
  assert.throws(
    () => projectSnapshot(extra),
    (error) => error instanceof PortableSnapshotError && !JSON.stringify(error.issues).includes("canary-value"),
  );

  const wrongKindField = completeSnapshot();
  wrongKindField.threads[0].entries[0].usage = null;
  assert.throws(() => projectSnapshot(wrongKindField), PortableSnapshotError);

  const missingField = completeSnapshot();
  delete missingField.source.bounds;
  assert.throws(() => projectSnapshot(missingField), PortableSnapshotError);

  const badSchema = { ...completeSnapshot(), schema: "other" };
  assert.throws(() => projectSnapshot(badSchema), PortableSnapshotError);

  const badThreadId = completeSnapshot();
  badThreadId.threads[0].id = "../secret";
  assert.throws(() => projectSnapshot(badThreadId), PortableSnapshotError);

  const badLedger = completeSnapshot();
  badLedger.threads[0].ledger.present = false;
  assert.throws(() => projectSnapshot(badLedger), PortableSnapshotError);

  const invalid = validatePortableSnapshot({ schema: "arc-loop-audit.snapshot", schemaVersion: 2 });
  assert.ok(invalid.includes("snapshot.schemaVersion:UNSUPPORTED_SCHEMA_VERSION"));
});

test("metadata allowlist rejects path/canary values and unsupported path never echoes raw source", () => {
  const canary = "CANARY_READER_SECRET_sk-1234567890";
  const badReader = completeSnapshot();
  badReader.source.reader = canary;
  assert.throws(() => projectSnapshot(badReader), PortableSnapshotError);
  const badFormat = completeSnapshot();
  badFormat.source.inputFormatVersion = "/Users/vanya/CANARY_TASK_PATH/secret";
  assert.throws(() => projectSnapshot(badFormat), PortableSnapshotError);
  const badStatus = completeSnapshot();
  badStatus.threads[0].tasks[0].status = "/Users/vanya/CANARY_TASK_PATH/secret";
  assert.throws(() => projectSnapshot(badStatus), (error) => {
    assert.ok(error instanceof PortableSnapshotError);
    assert.equal(JSON.stringify(error.issues).includes("CANARY_TASK_PATH"), false);
    return true;
  });

  const unsupported = unsupportedSchemaVersionSnapshot();
  unsupported.source = {
    kind: "synthetic-fixture",
    reader: canary,
    inputFormatVersion: "/Users/vanya/CANARY_TASK_PATH/secret",
    storeSchemaVersion: "secret.sqlite",
    redaction: "metadata-only-allowlist",
    completeness: "complete",
    bounds: { nested: { secret: "/Users/vanya/CANARY_TASK_PATH/secret" } },
  };
  const projection = projectSnapshot(unsupported);
  assert.equal(projection.status, "unsupported");
  assert.equal(projection.source.reader, "unknown");
  assert.equal(projection.source.inputFormatVersion, "unknown");
  assert.equal(projection.source.storeSchemaVersion, "unknown");
  assert.equal(projection.source.bounds, null);
  const text = canonicalJson(projection);
  assert.equal(text.includes("CANARY"), false);
  assert.equal(text.includes("/Users/"), false);
});

test("duplicate thread ids and unexpected keys are rejected without echoing key names", () => {
  const duplicate = completeSnapshot();
  duplicate.threads.push({ ...completeSnapshot().threads[0] });
  assert.throws(() => projectSnapshot(duplicate), (error) => {
    assert.ok(error instanceof PortableSnapshotError);
    assert.ok(error.issues.some((issue) => issue.includes("DUPLICATE_THREAD_ID")));
    return true;
  });

  const canaryKey = "CANARY_KEY_SECRET_NAME";
  const unexpected = completeSnapshot();
  unexpected.threads[0].entries[0][canaryKey] = "value";
  assert.throws(() => projectSnapshot(unexpected), (error) => {
    assert.ok(error instanceof PortableSnapshotError);
    assert.equal(JSON.stringify(error.issues).includes(canaryKey), false);
    assert.ok(error.issues.some((issue) => issue.includes("UNEXPECTED_KEY")));
    return true;
  });

  const duplicateId = completeSnapshot();
  duplicateId.threads[0].id = ".hidden";
  assert.throws(() => projectSnapshot(duplicateId), PortableSnapshotError);

  const markerId = completeSnapshot();
  markerId.threads[0].id = "CANARY_SECRET_sk_live_123456";
  assert.throws(() => projectSnapshot(markerId), PortableSnapshotError);
  const markerParent = completeSnapshot();
  markerParent.threads[0].parentId = "/Users/private/thread";
  assert.throws(() => projectSnapshot(markerParent), PortableSnapshotError);

  const badStopReason = completeSnapshot();
  badStopReason.threads[0].entries[1].stopReason = "CANARY_STOP_REASON";
  assert.throws(() => projectSnapshot(badStopReason), PortableSnapshotError);

  const negativeValues = completeSnapshot();
  negativeValues.threads[0].entries[0].timestamp = -1;
  assert.throws(() => projectSnapshot(negativeValues), PortableSnapshotError);
  const negativeUsage = completeSnapshot();
  negativeUsage.threads[0].entries[1].usage.input = -5;
  assert.throws(() => projectSnapshot(negativeUsage), PortableSnapshotError);
  const negativeTask = completeSnapshot();
  negativeTask.threads[0].tasks[0].startedAt = -10;
  assert.throws(() => projectSnapshot(negativeTask), PortableSnapshotError);
});

test("pi.harness.input is a standard metadata-only kind; extra fields are still rejected", () => {
  const snapshot = completeSnapshot();
  snapshot.threads[0].entries.push({
    id: "e11",
    kind: "pi.harness.input",
    timestamp: 1400,
    durationMs: null,
  });
  const cells = byId(projectSnapshot(snapshot));
  assert.equal(cells.get("thread:thread-1:entries.total").value, 11);
  assert.equal(cells.get("thread:thread-1:entries.harnessInput").value, 1);
  assert.equal(cells.get("thread:thread-1:entries.unknown").value, 0);
  assert.equal(cells.get("total:entries.harnessInput").value, 1);

  const withExtraField = completeSnapshot();
  withExtraField.threads[0].entries.push({
    id: "e11",
    kind: "pi.harness.input",
    timestamp: 1400,
    durationMs: null,
    author: "raw-value-must-not-pass",
  });
  assert.throws(() => projectSnapshot(withExtraField), PortableSnapshotError);
});

test("usage with all-null fields is missing, not a catalog estimate or measured zero", () => {
  const snapshot = completeSnapshot();
  snapshot.threads[0].entries = snapshot.threads[0].entries.filter((entry) => entry.id === "e1" || entry.id === "e2");
  const entry = snapshot.threads[0].entries[1];
  entry.usage = {
    input: null,
    output: null,
    cacheRead: null,
    cacheWrite: null,
    reasoning: null,
    totalTokens: null,
    costTotal: null,
    totalFromProvider: null,
  };
  entry.error = false;
  entry.stopReason = "stop";
  snapshot.threads[0].tasks = [];
  const cells = byId(projectSnapshot(snapshot));
  assert.equal(cells.get("thread:thread-1:usage.presentCount").value, 0);
  assert.equal(cells.get("thread:thread-1:usage.missingCount").value, 1);
  assert.equal(cells.get("thread:thread-1:tokens.input").state, "unknown");
  assert.equal(cells.get("thread:thread-1:tokens.input").value, null);
  assert.equal(cells.get("thread:thread-1:cost.total").state, "unknown");
  assert.equal(cells.get("thread:thread-1:cost.total").value, null);
  assert.equal(cells.get("thread:thread-1:cost.catalogEstimateCount").value, 0);
  assert.equal(cells.get("thread:thread-1:cost.catalogEstimateCount").state, "partial");
  assert.equal(cells.get("thread:thread-1:cost.missingCount").value, 1);
  assert.equal(cells.get("thread:thread-1:cost.provenance").state, "unknown");
  assert.equal(cells.get("thread:thread-1:cost.provenance").value, null);
});
