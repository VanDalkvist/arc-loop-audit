import { createHash } from "node:crypto";

export const SNAPSHOT_SCHEMA = "arc-loop-audit.snapshot";
export const SNAPSHOT_SCHEMA_VERSION = 1;
export const PROJECTION_SCHEMA = "arc-loop-audit.projection";
export const PROJECTION_SCHEMA_VERSION = 1;
export const SNAPSHOT_STATUS = Object.freeze(["ok", "partial", "unsupported"]);
export const STATE = Object.freeze([
  "observed",
  "partial",
  "not-observed",
  "unavailable",
  "unknown",
  "not-applicable",
  "unsupported",
]);
export const BASIS = Object.freeze(["exact", "derived", "heuristic", "judgment"]);
export const LIMITS = Object.freeze({ maxThreads: 16, maxEntriesPerThread: 500, maxTasksPerThread: 64 });
export const READER_IDS = Object.freeze(["arc-loop-audit/pi-reader@0.2.0", "synthetic", "unknown"]);
export const INPUT_FORMAT_VERSIONS = Object.freeze(["pi-roam-1.12.0", "unknown"]);
export const STOP_REASONS = Object.freeze([
  "pending",
  "stop",
  "length",
  "toolUse",
  "error",
  "aborted",
  "deferred",
  "unknown",
]);
export const COMPACTION_REASONS = Object.freeze(["manual", "threshold", "overflow", "unknown"]);
export const THREAD_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
export const TASK_STATUSES = Object.freeze([
  "pending",
  "running",
  "waiting",
  "sleeping",
  "completing",
  "terminal",
  "completed",
  "failed",
  "aborted",
  "cancelled",
  "unknown",
]);
export const SENSOR_RESULT_SCHEMA = "arc-loop-audit.sensor-result";
export const SENSOR_RESULT_SCHEMA_VERSION = 1;
export const SENSOR_TOOL_ID = "audit-projection";

export class PortableSnapshotError extends Error {
  constructor(code, issues = []) {
    super(code);
    this.name = "PortableSnapshotError";
    this.code = code;
    this.issues = issues;
  }
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function sortValue(value) {
  if (Array.isArray(value)) return value.map(sortValue);
  if (isObject(value)) {
    const out = {};
    for (const key of Object.keys(value).sort()) out[key] = sortValue(value[key]);
    return out;
  }
  return value;
}

/** Deterministic JSON with sorted object keys and no insignificant whitespace. */
export function canonicalJson(value) {
  return JSON.stringify(sortValue(value));
}

export function sha256Hex(text) {
  return createHash("sha256").update(text).digest("hex");
}

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function isNullableNumber(value) {
  return value === null || isFiniteNumber(value);
}

function isNullableNonNegativeNumber(value) {
  return value === null || (isFiniteNumber(value) && value >= 0);
}

function isSafeString(value, maxLength = 128) {
  return typeof value === "string" && value.length > 0 && value.length <= maxLength;
}

function isOptionalString(value, maxLength = 128) {
  return value === undefined || value === null || isSafeString(value, maxLength);
}

function onlyKeys(value, allowed, path, issues) {
  let unexpected = 0;
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) {
      issues.push(`${path}:UNEXPECTED_KEY[${unexpected}]`);
      unexpected += 1;
    }
  }
}

function compareText(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

function requireKeys(value, required, path, issues) {
  for (const key of required) {
    if (!Object.hasOwn(value, key)) issues.push(`${path}.${key}:MISSING`);
  }
}

function validateUsage(value, path, issues, { nullable = true } = {}) {
  if (value === null) {
    if (!nullable) issues.push(`${path}:NULL_NOT_ALLOWED`);
    return;
  }
  if (!isObject(value)) {
    issues.push(`${path}:EXPECTED_OBJECT`);
    return;
  }
  const allowed = [
    "input",
    "output",
    "cacheRead",
    "cacheWrite",
    "reasoning",
    "totalTokens",
    "costTotal",
    "totalFromProvider",
  ];
  onlyKeys(value, allowed, path, issues);
  requireKeys(value, allowed, path, issues);
  for (const key of allowed.slice(0, 7)) {
    if (Object.hasOwn(value, key) && !isNullableNonNegativeNumber(value[key])) {
      issues.push(`${path}.${key}:EXPECTED_NON_NEGATIVE_NUMBER_OR_NULL`);
    }
  }
  if (
    Object.hasOwn(value, "totalFromProvider") &&
    value.totalFromProvider !== null &&
    typeof value.totalFromProvider !== "boolean"
  ) {
    issues.push(`${path}.totalFromProvider:EXPECTED_BOOLEAN_OR_NULL`);
  }
}

function validateEntry(entry, path, issues) {
  if (!isObject(entry)) {
    issues.push(`${path}:EXPECTED_OBJECT`);
    return;
  }
  const common = ["id", "kind", "timestamp", "durationMs", "stopReason"];
  const byKind = {
    "pi.user": [],
    "pi.assistant": ["usage", "toolCalls", "error"],
    "pi.tool-result": ["toolCallId", "toolName", "isError", "nested"],
    "pi.system": ["sectionKeys", "toolsAdded", "toolsRemoved"],
    "pi.compaction": ["reason", "head"],
    "pi.reset": ["hadHandoff"],
    "pi.harness.input": [],
    unknown: [],
  };
  if (!isSafeString(entry.id, 64)) issues.push(`${path}.id:INVALID_STRING`);
  if (typeof entry.kind !== "string" || !Object.hasOwn(byKind, entry.kind)) {
    issues.push(`${path}.kind:INVALID_KIND`);
    return;
  }
  const kind = entry.kind;
  onlyKeys(entry, [...common, ...byKind[kind]], path, issues);
  requireKeys(entry, ["id", "kind", "timestamp", "durationMs"], path, issues);
  if (!isNullableNonNegativeNumber(entry.timestamp)) {
    issues.push(`${path}.timestamp:EXPECTED_NON_NEGATIVE_NUMBER_OR_NULL`);
  }
  if (entry.durationMs !== null && (!isFiniteNumber(entry.durationMs) || entry.durationMs < 0)) {
    issues.push(`${path}.durationMs:EXPECTED_NON_NEGATIVE_NUMBER_OR_NULL`);
  }
  if (
    entry.stopReason !== undefined &&
    entry.stopReason !== null &&
    !STOP_REASONS.includes(entry.stopReason)
  ) {
    issues.push(`${path}.stopReason:INVALID_STOP_REASON`);
  }
  if (kind === "pi.assistant") {
    requireKeys(entry, ["usage", "toolCalls", "error"], path, issues);
    if (Object.hasOwn(entry, "usage")) validateUsage(entry.usage, `${path}.usage`, issues);
    if (!Array.isArray(entry.toolCalls) || entry.toolCalls.length > 32) {
      issues.push(`${path}.toolCalls:EXPECTED_ARRAY_MAX_32`);
    } else {
      entry.toolCalls.forEach((call, index) => {
        const callPath = `${path}.toolCalls[${index}]`;
        if (!isObject(call)) return issues.push(`${callPath}:EXPECTED_OBJECT`);
        onlyKeys(call, ["id", "name"], callPath, issues);
        requireKeys(call, ["id", "name"], callPath, issues);
        if (!isSafeString(call.id, 128)) issues.push(`${callPath}.id:INVALID_STRING`);
        if (!isSafeString(call.name, 128)) issues.push(`${callPath}.name:INVALID_STRING`);
      });
    }
    if (typeof entry.error !== "boolean") issues.push(`${path}.error:EXPECTED_BOOLEAN`);
  }
  if (kind === "pi.tool-result") {
    requireKeys(entry, ["toolCallId", "toolName", "isError", "nested"], path, issues);
    for (const key of ["toolCallId", "toolName"]) {
      if (!isOptionalString(entry[key], 128)) issues.push(`${path}.${key}:EXPECTED_STRING_OR_NULL`);
    }
    if (entry.isError !== null && typeof entry.isError !== "boolean") {
      issues.push(`${path}.isError:EXPECTED_BOOLEAN_OR_NULL`);
    }
    if (Object.hasOwn(entry, "nested") && entry.nested !== null) {
      if (!isObject(entry.nested)) {
        issues.push(`${path}.nested:EXPECTED_OBJECT_OR_NULL`);
      } else {
        onlyKeys(entry.nested, ["present", "complete", "count"], `${path}.nested`, issues);
        requireKeys(entry.nested, ["present", "complete", "count"], `${path}.nested`, issues);
        if (typeof entry.nested.present !== "boolean") {
          issues.push(`${path}.nested.present:EXPECTED_BOOLEAN`);
        }
        if (entry.nested.complete !== null && typeof entry.nested.complete !== "boolean") {
          issues.push(`${path}.nested.complete:EXPECTED_BOOLEAN_OR_NULL`);
        }
        if (!Number.isInteger(entry.nested.count) || entry.nested.count < 0 || entry.nested.count > 10000) {
          issues.push(`${path}.nested.count:EXPECTED_INTEGER_0_10000`);
        }
      }
    }
  }
  if (kind === "pi.system") {
    requireKeys(entry, ["sectionKeys", "toolsAdded", "toolsRemoved"], path, issues);
    for (const key of ["sectionKeys", "toolsAdded", "toolsRemoved"]) {
      const value = entry[key];
      if (!Array.isArray(value) || value.length > 64) {
        issues.push(`${path}.${key}:EXPECTED_ARRAY_MAX_64`);
      } else {
        value.forEach((item, index) => {
          if (!isSafeString(item, 128)) issues.push(`${path}.${key}[${index}]:INVALID_STRING`);
        });
      }
    }
  }
  if (kind === "pi.compaction") {
    requireKeys(entry, ["reason", "head"], path, issues);
    if (
      entry.reason !== undefined &&
      entry.reason !== null &&
      !COMPACTION_REASONS.includes(entry.reason)
    ) {
      issues.push(`${path}.reason:INVALID_COMPACTION_REASON`);
    }
    if (!isOptionalString(entry.head, 128)) issues.push(`${path}.head:EXPECTED_STRING_OR_NULL`);
  }
  if (kind === "pi.reset") {
    requireKeys(entry, ["hadHandoff"], path, issues);
    if (typeof entry.hadHandoff !== "boolean") issues.push(`${path}.hadHandoff:EXPECTED_BOOLEAN`);
  }
}

function validateTask(task, path, issues) {
  if (!isObject(task)) {
    issues.push(`${path}:EXPECTED_OBJECT`);
    return;
  }
  const allowed = ["id", "status", "startedAt", "endedAt", "abortRequested", "background"];
  onlyKeys(task, allowed, path, issues);
  requireKeys(task, allowed, path, issues);
  if (!isSafeString(task.id, 64)) issues.push(`${path}.id:INVALID_STRING`);
  if (!TASK_STATUSES.includes(task.status)) issues.push(`${path}.status:INVALID_STATUS`);
  if (!isNullableNonNegativeNumber(task.startedAt)) {
    issues.push(`${path}.startedAt:EXPECTED_NON_NEGATIVE_NUMBER_OR_NULL`);
  }
  if (!isNullableNonNegativeNumber(task.endedAt)) {
    issues.push(`${path}.endedAt:EXPECTED_NON_NEGATIVE_NUMBER_OR_NULL`);
  }
  for (const key of ["abortRequested", "background"]) {
    if (task[key] !== null && typeof task[key] !== "boolean") {
      issues.push(`${path}.${key}:EXPECTED_BOOLEAN_OR_NULL`);
    }
  }
}

function validateLedger(ledger, path, issues) {
  if (ledger === null) return;
  if (!isObject(ledger)) {
    issues.push(`${path}:EXPECTED_OBJECT_OR_NULL`);
    return;
  }
  const allowed = ["present", "timeKnown", "comparableToEntries", "modelUsages", "toolUsages"];
  onlyKeys(ledger, allowed, path, issues);
  requireKeys(ledger, allowed, path, issues);
  if (ledger.present !== true) issues.push(`${path}.present:EXPECTED_TRUE`);
  if (ledger.timeKnown !== false) issues.push(`${path}.timeKnown:EXPECTED_FALSE`);
  if (ledger.comparableToEntries !== false) issues.push(`${path}.comparableToEntries:EXPECTED_FALSE`);
  for (const key of ["modelUsages", "toolUsages"]) {
    const value = ledger[key];
    if (!Array.isArray(value) || value.length > 64) {
      issues.push(`${path}.${key}:EXPECTED_ARRAY_MAX_64`);
    } else {
      value.forEach((usage, index) => validateUsage(usage, `${path}.${key}[${index}]`, issues, { nullable: false }));
    }
  }
}

function validateIssue(issue, path, issues) {
  if (!isObject(issue)) {
    issues.push(`${path}:EXPECTED_OBJECT`);
    return;
  }
  onlyKeys(issue, ["code"], path, issues);
  requireKeys(issue, ["code"], path, issues);
  if (!isSafeString(issue.code, 64) || !/^[A-Z][A-Z0-9_]*$/.test(issue.code)) {
    issues.push(`${path}.code:INVALID_CODE`);
  }
}

/** Structural validation of portable snapshot v1. Returns field paths/codes, never raw values. */
export function validatePortableSnapshot(snapshot) {
  const issues = [];
  if (!isObject(snapshot)) return ["root:EXPECTED_OBJECT"];
  const top = ["schema", "schemaVersion", "status", "issues", "source", "threads"];
  onlyKeys(snapshot, top, "snapshot", issues);
  requireKeys(snapshot, top, "snapshot", issues);
  if (snapshot.schema !== SNAPSHOT_SCHEMA) issues.push("snapshot.schema:INVALID_SCHEMA");
  if (snapshot.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) {
    issues.push("snapshot.schemaVersion:UNSUPPORTED_SCHEMA_VERSION");
  }
  if (!SNAPSHOT_STATUS.includes(snapshot.status)) issues.push("snapshot.status:INVALID_STATUS");
  if (!Array.isArray(snapshot.issues) || snapshot.issues.length > 16) {
    issues.push("snapshot.issues:EXPECTED_ARRAY_MAX_16");
  } else {
    snapshot.issues.forEach((issue, index) => validateIssue(issue, `snapshot.issues[${index}]`, issues));
  }
  if (!isObject(snapshot.source)) {
    issues.push("snapshot.source:EXPECTED_OBJECT");
  } else {
    const allowed = [
      "kind",
      "reader",
      "inputFormatVersion",
      "storeSchemaVersion",
      "redaction",
      "completeness",
      "bounds",
    ];
    onlyKeys(snapshot.source, allowed, "snapshot.source", issues);
    requireKeys(snapshot.source, allowed, "snapshot.source", issues);
    if (!["pi-roam-worker-snapshot", "portable-export", "synthetic-fixture"].includes(snapshot.source.kind)) {
      issues.push("snapshot.source.kind:INVALID_KIND");
    }
    if (!READER_IDS.includes(snapshot.source.reader)) issues.push("snapshot.source.reader:INVALID_READER");
    if (!INPUT_FORMAT_VERSIONS.includes(snapshot.source.inputFormatVersion)) {
      issues.push("snapshot.source.inputFormatVersion:INVALID_VERSION");
    }
    const sv = snapshot.source.storeSchemaVersion;
    if (sv !== 4 && sv !== "unknown") {
      issues.push("snapshot.source.storeSchemaVersion:INVALID_VERSION");
    }
    if (snapshot.source.redaction !== "metadata-only-allowlist") {
      issues.push("snapshot.source.redaction:EXPECTED_METADATA_ONLY_ALLOWLIST");
    }
    if (!["complete", "partial", "unknown"].includes(snapshot.source.completeness)) {
      issues.push("snapshot.source.completeness:INVALID_COMPLETENESS");
    }
    const bounds = snapshot.source.bounds;
    if (bounds === null) {
      issues.push("snapshot.source.bounds:NULL_NOT_ALLOWED");
    } else if (!isObject(bounds)) {
      issues.push("snapshot.source.bounds:EXPECTED_OBJECT");
    } else {
      const keys = ["maxThreads", "maxEntriesPerThread", "maxTasksPerThread"];
      onlyKeys(bounds, keys, "snapshot.source.bounds", issues);
      requireKeys(bounds, keys, "snapshot.source.bounds", issues);
      const caps = [
        ["maxThreads", LIMITS.maxThreads],
        ["maxEntriesPerThread", LIMITS.maxEntriesPerThread],
        ["maxTasksPerThread", LIMITS.maxTasksPerThread],
      ];
      for (const [key, max] of caps) {
        const value = bounds[key];
        if (!Number.isInteger(value) || value < 1 || value > max) {
          issues.push(`snapshot.source.bounds.${key}:EXPECTED_INTEGER_1_${max}`);
        }
      }
    }
  }
  if (!Array.isArray(snapshot.threads) || snapshot.threads.length > LIMITS.maxThreads) {
    issues.push(`snapshot.threads:EXPECTED_ARRAY_MAX_${LIMITS.maxThreads}`);
  } else {
    const threadIds = new Set();
    snapshot.threads.forEach((thread, index) => {
      const path = `snapshot.threads[${index}]`;
      if (!isObject(thread)) return issues.push(`${path}:EXPECTED_OBJECT`);
      const allowed = ["id", "role", "parentId", "completeness", "entries", "tasks", "ledger"];
      onlyKeys(thread, allowed, path, issues);
      requireKeys(thread, allowed, path, issues);
      if (!isSafeString(thread.id, 64) || !THREAD_ID_PATTERN.test(thread.id)) {
        issues.push(`${path}.id:INVALID_STRING`);
      } else if (threadIds.has(thread.id)) {
        issues.push(`${path}.id:DUPLICATE_THREAD_ID`);
      } else {
        threadIds.add(thread.id);
      }
      if (!["main", "reviewer", "worker", "unknown"].includes(thread.role)) {
        issues.push(`${path}.role:INVALID_ROLE`);
      }
      if (
        thread.parentId !== null &&
        (!isSafeString(thread.parentId, 64) || !THREAD_ID_PATTERN.test(thread.parentId))
      ) {
        issues.push(`${path}.parentId:EXPECTED_THREAD_ID_OR_NULL`);
      }
      if (!["complete", "partial", "unknown"].includes(thread.completeness)) {
        issues.push(`${path}.completeness:INVALID_COMPLETENESS`);
      }
      if (!Array.isArray(thread.entries) || thread.entries.length > LIMITS.maxEntriesPerThread) {
        issues.push(`${path}.entries:EXPECTED_ARRAY_MAX_${LIMITS.maxEntriesPerThread}`);
      } else {
        thread.entries.forEach((entry, entryIndex) =>
          validateEntry(entry, `${path}.entries[${entryIndex}]`, issues),
        );
      }
      if (!Array.isArray(thread.tasks) || thread.tasks.length > LIMITS.maxTasksPerThread) {
        issues.push(`${path}.tasks:EXPECTED_ARRAY_MAX_${LIMITS.maxTasksPerThread}`);
      } else {
        thread.tasks.forEach((task, taskIndex) => validateTask(task, `${path}.tasks[${taskIndex}]`, issues));
      }
      validateLedger(thread.ledger, `${path}.ledger`, issues);
    });
  }
  return issues;
}

function safeBounds(bounds) {
  if (!isObject(bounds)) return null;
  const keys = Object.keys(bounds);
  const expected = ["maxThreads", "maxEntriesPerThread", "maxTasksPerThread"];
  if (keys.length !== expected.length || !expected.every((key) => Object.hasOwn(bounds, key))) return null;
  for (const key of expected) {
    if (!Number.isInteger(bounds[key]) || bounds[key] < 1 || bounds[key] > LIMITS[key]) return null;
  }
  return {
    maxEntriesPerThread: bounds.maxEntriesPerThread,
    maxTasksPerThread: bounds.maxTasksPerThread,
    maxThreads: bounds.maxThreads,
  };
}

function projectionSource(snapshot) {
  const source = isObject(snapshot) && isObject(snapshot.source) ? snapshot.source : {};
  const kind = ["pi-roam-worker-snapshot", "portable-export", "synthetic-fixture"].includes(source.kind)
    ? source.kind
    : "unknown";
  const reader = READER_IDS.includes(source.reader) ? source.reader : "unknown";
  const inputFormatVersion = INPUT_FORMAT_VERSIONS.includes(source.inputFormatVersion)
    ? source.inputFormatVersion
    : "unknown";
  const storeSchemaVersion = source.storeSchemaVersion === 4 ? 4 : "unknown";
  const completeness = ["complete", "partial", "unknown"].includes(source.completeness)
    ? source.completeness
    : "unknown";
  const snapshotSchemaVersion =
    isObject(snapshot) && Number.isInteger(snapshot.schemaVersion) ? snapshot.schemaVersion : "unknown";
  return {
    snapshotSchemaVersion,
    kind,
    reader,
    inputFormatVersion,
    storeSchemaVersion,
    redaction: "metadata-only-allowlist",
    completeness,
    bounds: safeBounds(source.bounds),
    threadCount: isObject(snapshot) && Array.isArray(snapshot.threads) ? snapshot.threads.length : 0,
  };
}

function address(scope, field) {
  return {
    sourceKind: "portable-snapshot",
    sourceId: scope.type === "thread" ? scope.id : "total",
    threadId: scope.type === "thread" ? scope.id : null,
    entryId: null,
    field,
  };
}

function makeCell(scope, metric, { state, basis, value = null, coverage = null, field, method }) {
  if (!STATE.includes(state)) throw new Error(`Invalid projection state: ${state}`);
  if (!BASIS.includes(basis)) throw new Error(`Invalid projection basis: ${basis}`);
  return {
    id: `${scope.type === "thread" ? `thread:${scope.id}` : "total"}:${metric}`,
    scope,
    metric,
    state,
    basis,
    value: value === undefined ? null : value,
    coverage,
    address: address(scope, field),
    method,
  };
}

function baseState(completeness, hasObservation = true) {
  if (!hasObservation) return "unknown";
  if (completeness === "complete") return "observed";
  if (completeness === "partial") return "partial";
  return "unknown";
}

function countCell(scope, metric, count, completeness, field, method) {
  const state0 = baseState(completeness, true);
  const state = state0 === "unknown" ? "unknown" : state0;
  return makeCell(scope, metric, {
    state,
    basis: "exact",
    value: state === "unknown" ? null : count,
    coverage:
      completeness === "complete"
        ? { observed: count, total: count }
        : { observed: count, total: null },
    field,
    method,
  });
}

function numberCell(scope, metric, value, state, basis, coverage, field, method) {
  return makeCell(scope, metric, {
    state,
    basis,
    value: state === "unknown" || state === "not-applicable" || state === "unsupported" ? null : value,
    coverage,
    field,
    method,
  });
}

function usageClass(entry) {
  if (entry.kind !== "pi.assistant") return null;
  if (entry.usage === null || entry.usage === undefined) return "missing";
  const numericFields = [
    "input",
    "output",
    "cacheRead",
    "cacheWrite",
    "reasoning",
    "totalTokens",
    "costTotal",
  ];
  const hasNumeric = numericFields.some(
    (key) => typeof entry.usage[key] === "number" && Number.isFinite(entry.usage[key]),
  );
  if (!hasNumeric) return "missing";
  const flags = ["input", "output", "cacheRead", "cacheWrite", "totalTokens"];
  const zero = flags.every((key) => entry.usage[key] === 0);
  const reasoningAbsent = entry.usage.reasoning === null || entry.usage.reasoning === 0;
  const isError = entry.error === true || entry.stopReason === "error";
  if (isError && zero && reasoningAbsent) return "placeholder";
  return "present";
}

function sumValues(values) {
  return values.reduce((total, value) => total + value, 0);
}

function computeMetricCells(scope, thread, completeness) {
  const entries = thread.entries;
  const assistants = entries.filter((entry) => entry.kind === "pi.assistant");
  const toolResults = entries.filter((entry) => entry.kind === "pi.tool-result");
  const account = (kind) => entries.filter((entry) => entry.kind === kind).length;
  const cells = [];

  cells.push(countCell(scope, "entries.total", entries.length, completeness, "entries", "count-entries-v1"));
  for (const [kind, metric] of [
    ["pi.user", "entries.user"],
    ["pi.assistant", "entries.assistant"],
    ["pi.tool-result", "entries.toolResult"],
    ["pi.system", "entries.system"],
    ["pi.compaction", "entries.compaction"],
    ["pi.reset", "entries.reset"],
    ["pi.harness.input", "entries.harnessInput"],
    ["unknown", "entries.unknown"],
  ]) {
    cells.push(countCell(scope, metric, account(kind), completeness, "entries[].kind", "count-entries-by-kind-v1"));
  }

  const calls = assistants.flatMap((entry) =>
    entry.toolCalls.map((call) => ({ id: call.id, name: call.name })),
  );
  const results = toolResults.filter((entry) => typeof entry.toolCallId === "string" && entry.toolCallId.length > 0);
  const resultIds = new Map();
  for (const result of results) resultIds.set(result.toolCallId, (resultIds.get(result.toolCallId) ?? 0) + 1);
  let matched = 0;
  for (const call of calls) {
    const available = resultIds.get(call.id) ?? 0;
    if (available > 0) {
      matched += 1;
      resultIds.set(call.id, available - 1);
    }
  }
  const unmatchedCalls = calls.length - matched;
  const orphanResults = results.length - matched;
  cells.push(countCell(scope, "toolCalls.total", calls.length, completeness, "entries[].toolCalls", "count-tool-calls-v1"));
  cells.push(countCell(scope, "toolResults.total", toolResults.length, completeness, "entries[].kind", "count-tool-results-v1"));
  cells.push(
    makeCell(scope, "toolPairs.matched", {
      state: baseState(completeness, true),
      basis: "exact",
      value: completeness === "unknown" ? null : matched,
      coverage:
        completeness === "complete" ? { observed: matched, total: calls.length } : { observed: matched, total: null },
      field: "entries[].toolCalls[].id",
      method: "join-by-toolCallId-v1",
    }),
  );
  cells.push(
    makeCell(scope, "toolPairs.unmatchedCalls", {
      state: baseState(completeness, true),
      basis: "exact",
      value: completeness === "unknown" ? null : unmatchedCalls,
      coverage:
        completeness === "complete"
          ? { observed: calls.length, total: calls.length }
          : { observed: calls.length, total: null },
      field: "entries[].toolCalls[].id",
      method: "join-by-toolCallId-v1",
    }),
  );
  cells.push(
    makeCell(scope, "toolPairs.orphanResults", {
      state: baseState(completeness, true),
      basis: "exact",
      value: completeness === "unknown" ? null : orphanResults,
      coverage:
        completeness === "complete"
          ? { observed: results.length, total: results.length }
          : { observed: results.length, total: null },
      field: "entries[].toolCallId",
      method: "join-by-toolCallId-v1",
    }),
  );
  const errorResults = toolResults.filter((entry) => entry.isError === true).length;
  const unknownErrorResults = toolResults.filter((entry) => entry.isError === null || entry.isError === undefined).length;
  cells.push(
    countCell(scope, "toolResults.errorCount", errorResults, completeness, "entries[].isError", "count-errored-results-v1"),
  );
  cells.push(
    countCell(
      scope,
      "toolResults.errorUnknownCount",
      unknownErrorResults,
      completeness,
      "entries[].isError",
      "count-unknown-error-results-v1",
    ),
  );
  const nestedResults = toolResults.filter((entry) => entry.nested && entry.nested.present);
  const nestedCalls = nestedResults.reduce((total, entry) => total + entry.nested.count, 0);
  const nestedIncomplete = nestedResults.filter((entry) => entry.nested.complete === false).length;
  cells.push(
    countCell(scope, "nested.callCount", nestedCalls, completeness, "entries[].nested.count", "sum-nested-count-v1"),
  );
  cells.push(
    countCell(
      scope,
      "nested.incompleteCount",
      nestedIncomplete,
      completeness,
      "entries[].nested.complete",
      "count-incomplete-nested-v1",
    ),
  );

  const usageClasses = assistants.map((entry) => ({ entry, cls: usageClass(entry) }));
  const presentUsage = usageClasses.filter(({ cls }) => cls === "present").map(({ entry }) => entry);
  const missingUsage = usageClasses.filter(({ cls }) => cls === "missing").length;
  const placeholderUsage = usageClasses.filter(({ cls }) => cls === "placeholder").length;
  cells.push(
    makeCell(scope, "usage.presentCount", {
      state: baseState(completeness, true),
      basis: "exact",
      value: completeness === "unknown" ? null : presentUsage.length,
      coverage:
        completeness === "complete"
          ? { observed: presentUsage.length, total: assistants.length }
          : { observed: presentUsage.length, total: null },
      field: "entries[].usage",
      method: "classify-assistant-usage-v1",
    }),
  );
  cells.push(
    makeCell(scope, "usage.missingCount", {
      state: baseState(completeness, true),
      basis: "exact",
      value: completeness === "unknown" ? null : missingUsage,
      coverage:
        completeness === "complete"
          ? { observed: assistants.length, total: assistants.length }
          : { observed: assistants.length, total: null },
      field: "entries[].usage",
      method: "classify-assistant-usage-v1",
    }),
  );
  cells.push(
    makeCell(scope, "usage.placeholderCount", {
      state: baseState(completeness, true),
      basis: "derived",
      value: completeness === "unknown" ? null : placeholderUsage,
      coverage:
        completeness === "complete"
          ? { observed: assistants.length, total: assistants.length }
          : { observed: assistants.length, total: null },
      field: "entries[].usage",
      method: "error-placeholder-rule-v1",
    }),
  );

  const tokenFields = ["input", "output", "cacheRead", "cacheWrite", "reasoning", "totalTokens"];
  for (const field of tokenFields) {
    if (assistants.length === 0) {
      cells.push(
        makeCell(scope, `tokens.${field}`, {
          state: completeness === "unknown" ? "unknown" : "not-applicable",
          basis: "derived",
          value: null,
          coverage: completeness === "unknown" ? null : { observed: 0, total: 0 },
          field: `entries[].usage.${field}`,
          method: "sum-stored-usage-v1",
        }),
      );
      continue;
    }
    const values = presentUsage
      .map((entry) => entry.usage[field])
      .filter((value) => typeof value === "number" && Number.isFinite(value));
    const observed = values.length;
    let state;
    if (completeness === "unknown" || observed === 0) state = "unknown";
    else if (completeness === "partial" || observed < assistants.length) state = "partial";
    else state = "observed";
    const sum = sumValues(values);
    cells.push(
      numberCell(
        scope,
        `tokens.${field}`,
        sum,
        state,
        "derived",
        { observed, total: completeness === "complete" ? assistants.length : null },
        `entries[].usage.${field}`,
        "sum-stored-usage-v1",
      ),
    );
  }
  const presentWithTotal = presentUsage.filter(
    (entry) => typeof entry.usage.totalTokens === "number" && Number.isFinite(entry.usage.totalTokens),
  );
  const mismatchCount = presentWithTotal.filter((entry) => {
    const u = entry.usage;
    const parts = [u.input, u.output, u.cacheRead, u.cacheWrite];
    if (parts.some((part) => typeof part !== "number" || !Number.isFinite(part))) return true;
    return u.totalTokens !== sumValues(parts);
  }).length;
  {
    let mismatchState;
    if (completeness === "unknown" || presentWithTotal.length === 0) mismatchState = "unknown";
    else if (completeness === "partial" || presentWithTotal.length < assistants.length) mismatchState = "partial";
    else mismatchState = "observed";
    cells.push(
      makeCell(scope, "tokens.totalFormulaMismatchCount", {
        state: mismatchState,
        basis: "derived",
        value: mismatchState === "unknown" ? null : mismatchCount,
        coverage: { observed: presentWithTotal.length, total: completeness === "complete" ? assistants.length : null },
        field: "entries[].usage.totalTokens",
        method: "check-total-equals-input-output-cache-v1",
      }),
    );
  }

  const costValues = presentUsage
    .map((entry) => entry.usage.costTotal)
    .filter((value) => typeof value === "number" && Number.isFinite(value));
  {
    let state;
    if (assistants.length === 0) state = completeness === "unknown" ? "unknown" : "not-applicable";
    else if (completeness === "unknown" || costValues.length === 0) state = "unknown";
    else if (completeness === "partial" || costValues.length < assistants.length) state = "partial";
    else state = "observed";
    cells.push(
      numberCell(
        scope,
        "cost.total",
        sumValues(costValues),
        state,
        "derived",
        { observed: costValues.length, total: completeness === "complete" ? assistants.length : null },
        "entries[].usage.costTotal",
        "sum-stored-cost-v1",
      ),
    );
  }
  let providerReported = 0;
  let catalogEstimate = 0;
  let costMissing = 0;
  for (const entry of assistants) {
    const cls = usageClass(entry);
    if (cls !== "present") {
      costMissing += 1;
      continue;
    }
    const costValue = entry.usage.costTotal;
    if (typeof costValue !== "number" || !Number.isFinite(costValue)) {
      costMissing += 1;
      continue;
    }
    if (entry.usage.totalFromProvider === true) providerReported += 1;
    else catalogEstimate += 1;
  }
  const presentCostCount = providerReported + catalogEstimate;
  const costCountState =
    assistants.length === 0
      ? completeness === "unknown"
        ? "unknown"
        : "not-applicable"
      : completeness === "unknown"
        ? "unknown"
        : completeness === "partial" || presentCostCount < assistants.length
          ? "partial"
          : "observed";
  const costCoverage = {
    observed: presentCostCount,
    total: completeness === "complete" ? assistants.length : null,
  };
  for (const [metric, value, field] of [
    ["cost.providerReportedCount", providerReported, "entries[].usage.totalFromProvider"],
    ["cost.catalogEstimateCount", catalogEstimate, "entries[].usage.totalFromProvider"],
    ["cost.missingCount", costMissing, "entries[].usage.costTotal"],
  ]) {
    cells.push(
      makeCell(scope, metric, {
        state: costCountState,
        basis: "exact",
        value: costCountState === "observed" || costCountState === "partial" ? value : null,
        coverage: costCountState === "not-applicable" ? { observed: 0, total: 0 } : costCoverage,
        field,
        method: "classify-cost-provenance-v1",
      }),
    );
  }
  {
    let provenance = null;
    let state = "unknown";
    if (assistants.length === 0) {
      state = completeness === "unknown" ? "unknown" : "not-applicable";
    } else if (completeness !== "unknown" && presentCostCount > 0) {
      if (providerReported > 0 && catalogEstimate === 0) provenance = "provider";
      else if (providerReported === 0) provenance = "catalog-estimate";
      else provenance = "mixed";
      state = completeness === "partial" || costMissing > 0 ? "partial" : "observed";
    }
    cells.push(
      makeCell(scope, "cost.provenance", {
        state,
        basis: "derived",
        value: state === "observed" || state === "partial" ? provenance : null,
        coverage: {
          observed: presentCostCount,
          total: completeness === "complete" ? assistants.length : null,
        },
        field: "entries[].usage.totalFromProvider",
        method: "catalog-is-not-payment-v1",
      }),
    );
  }
  cells.push(
    makeCell(scope, "cost.payment", {
      state: "unknown",
      basis: "derived",
      value: null,
      coverage: null,
      field: "entries[].usage.costTotal",
      method: "payment-not-derived-from-catalog-v1",
    }),
  );

  const statuses = {};
  for (const task of thread.tasks) statuses[task.status] = (statuses[task.status] ?? 0) + 1;
  cells.push(countCell(scope, "tasks.total", thread.tasks.length, completeness, "tasks", "count-tasks-v1"));
  cells.push(
    makeCell(scope, "tasks.byStatus", {
      state: baseState(completeness, true),
      basis: "exact",
      value: completeness === "unknown" ? null : sortValue(statuses),
      coverage:
        completeness === "complete"
          ? { observed: thread.tasks.length, total: thread.tasks.length }
          : { observed: thread.tasks.length, total: null },
      field: "tasks[].status",
      method: "count-tasks-by-status-v1",
    }),
  );

  if (thread.ledger === null) {
    cells.push(
      makeCell(scope, "ledger.present", {
        state: "not-observed",
        basis: "exact",
        value: null,
        coverage: null,
        field: "ledger",
        method: "ledger-presence-v1",
      }),
    );
  } else {
    cells.push(
      makeCell(scope, "ledger.present", {
        state: baseState(completeness, true),
        basis: "exact",
        value: completeness === "unknown" ? null : true,
        coverage: { observed: 1, total: completeness === "complete" ? 1 : null },
        field: "ledger",
        method: "ledger-presence-v1",
      }),
    );
    cells.push(
      countCell(
        scope,
        "ledger.modelUsages.count",
        thread.ledger.modelUsages.length,
        completeness,
        "ledger.modelUsages",
        "count-ledger-usages-v1",
      ),
    );
    cells.push(
      countCell(
        scope,
        "ledger.toolUsages.count",
        thread.ledger.toolUsages.length,
        completeness,
        "ledger.toolUsages",
        "count-ledger-usages-v1",
      ),
    );
    for (const [key, label] of [
      ["modelUsages", "models"],
      ["toolUsages", "tools"],
    ]) {
      const values = thread.ledger[key]
        .map((usage) => usage.totalTokens)
        .filter((value) => typeof value === "number" && Number.isFinite(value));
      const total = thread.ledger[key].length;
      const state =
        completeness === "unknown"
          ? "unknown"
          : total === 0
            ? "not-applicable"
            : values.length === 0
              ? "unknown"
              : values.length < total || completeness === "partial"
                ? "partial"
                : "observed";
      cells.push(
        numberCell(
          scope,
          `ledger.${label}.totalTokens`,
          sumValues(values),
          state,
          "derived",
          { observed: values.length, total: completeness === "complete" ? total : null },
          `ledger.${key}[].totalTokens`,
          "sum-ledger-separate-v1",
        ),
      );
    }
  }
  return cells;
}

function computeTotalCells(threads, totalCompleteness) {
  const scope = { type: "total" };
  const entries = threads.flatMap((thread) => thread.entries);
  const tasks = threads.flatMap((thread) => thread.tasks);
  const synthetic = { entries, tasks, ledger: null };
  const cells = computeMetricCells(scope, synthetic, totalCompleteness);
  return cells.filter((cell) => !cell.metric.startsWith("ledger."));
}

function unsupportedProjection(snapshot, extraIssues = []) {
  const issues = [];
  if (isObject(snapshot) && isObject(snapshot.source) && Array.isArray(snapshot.issues)) {
    for (const issue of snapshot.issues) {
      if (isObject(issue) && isSafeString(issue.code, 64) && /^[A-Z][A-Z0-9_]*$/.test(issue.code)) {
        issues.push({
          code: issue.code,
          severity: "warning",
          address: {
            sourceKind: "portable-snapshot",
            sourceId: "snapshot",
            threadId: null,
            entryId: null,
            field: "issues",
          },
        });
      }
    }
  }
  if (isObject(snapshot) && snapshot.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) {
    issues.push({
      code: "UNSUPPORTED_SCHEMA_VERSION",
      severity: "error",
      address: {
        sourceKind: "portable-snapshot",
        sourceId: "snapshot",
        threadId: null,
        entryId: null,
        field: "schemaVersion",
      },
    });
  }
  for (const code of extraIssues) {
    issues.push({
      code,
      severity: "warning",
      address: {
        sourceKind: "portable-snapshot",
        sourceId: "snapshot",
        threadId: null,
        entryId: null,
        field: "status",
      },
    });
  }
  const unique = new Map();
  for (const issue of issues) unique.set(`${issue.code}:${issue.address.sourceId}:${issue.address.field}`, issue);
  const sortedIssues = [...unique.values()].sort(
    (a, b) =>
      compareText(a.code, b.code) ||
      compareText(String(a.address.sourceId), String(b.address.sourceId)) ||
      compareText(String(a.address.field), String(b.address.field)),
  );
  return {
    schema: PROJECTION_SCHEMA,
    schemaVersion: PROJECTION_SCHEMA_VERSION,
    status: "unsupported",
    source: projectionSource(snapshot),
    cells: [],
    issues: sortedIssues,
  };
}

/**
 * Pure deterministic projection of a portable metadata-only snapshot.
 * Unknown schema versions return an explicit `unsupported` projection;
 * structurally invalid snapshots throw a safe PortableSnapshotError.
 */
export function projectSnapshot(snapshot) {
  if (!isObject(snapshot)) throw new PortableSnapshotError("INVALID_PORTABLE_SNAPSHOT", ["root:EXPECTED_OBJECT"]);
  if (snapshot.schema !== SNAPSHOT_SCHEMA) {
    throw new PortableSnapshotError("INVALID_PORTABLE_SNAPSHOT", ["snapshot.schema:INVALID_SCHEMA"]);
  }
  if (snapshot.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) {
    return unsupportedProjection(snapshot);
  }
  if (snapshot.status === "unsupported") {
    return unsupportedProjection(snapshot, ["SNAPSHOT_STATUS_UNSUPPORTED"]);
  }
  const validation = validatePortableSnapshot(snapshot);
  if (validation.length > 0) throw new PortableSnapshotError("INVALID_PORTABLE_SNAPSHOT", validation);

  const threads = snapshot.threads
    .map((thread) => ({
      ...thread,
      entries: thread.entries.map((entry) => ({ ...entry })),
      tasks: thread.tasks.map((task) => ({ ...task })),
    }))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  const cells = [];
  const issues = [];
  for (const issue of snapshot.issues) {
    issues.push({
      code: issue.code,
      severity: "warning",
      address: {
        sourceKind: "portable-snapshot",
        sourceId: "snapshot",
        threadId: null,
        entryId: null,
        field: "issues",
      },
    });
  }
  for (const thread of threads) {
    const scope = { type: "thread", id: thread.id };
    cells.push(...computeMetricCells(scope, thread, thread.completeness));
    if (thread.completeness === "partial") {
      issues.push({
        code: "THREAD_PARTIAL",
        severity: "warning",
        address: address(scope, "completeness"),
      });
    } else if (thread.completeness === "unknown") {
      issues.push({
        code: "THREAD_UNKNOWN_COMPLETENESS",
        severity: "warning",
        address: address(scope, "completeness"),
      });
    }
    if (thread.entries.some((entry) => entry.kind === "unknown")) {
      issues.push({
        code: "UNKNOWN_ENTRIES_PRESENT",
        severity: "warning",
        address: address(scope, "entries[].kind"),
      });
    }
  }

  const unknownEntries = threads.reduce(
    (total, thread) => total + thread.entries.filter((entry) => entry.kind === "unknown").length,
    0,
  );
  const placeholderCount = threads.reduce(
    (total, thread) =>
      total + thread.entries.filter((entry) => entry.kind === "pi.assistant" && usageClass(entry) === "placeholder").length,
    0,
  );
  if (placeholderCount > 0) {
    issues.push({
      code: "USAGE_PLACEHOLDERS_PRESENT",
      severity: "warning",
      address: {
        sourceKind: "portable-snapshot",
        sourceId: "total",
        threadId: null,
        entryId: null,
        field: "entries[].usage",
      },
    });
  }

  let status;
  if (threads.length === 0) {
    status = "unknown";
    issues.push({
      code: "NO_THREADS_PRESENT",
      severity: "warning",
      address: {
        sourceKind: "portable-snapshot",
        sourceId: "snapshot",
        threadId: null,
        entryId: null,
        field: "threads",
      },
    });
  } else {
    const completions = threads.map((thread) => thread.completeness);
    if (completions.every((completion) => completion === "unknown")) status = "unknown";
    else if (
      snapshot.status === "partial" ||
      completions.some((completion) => completion !== "complete") ||
      unknownEntries > 0
    ) {
      status = "partial";
    } else {
      status = "observed";
    }
  }

  const totalCompleteness =
    threads.length === 0
      ? "unknown"
      : threads.every((thread) => thread.completeness === "complete")
        ? "complete"
        : threads.every((thread) => thread.completeness === "unknown")
          ? "unknown"
          : "partial";
  cells.push(...computeTotalCells(threads, totalCompleteness));
  cells.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

  const uniqueIssues = new Map();
  for (const issue of issues) {
    uniqueIssues.set(`${issue.code}:${issue.address.sourceId}:${issue.address.field}`, issue);
  }
  const sortedIssues = [...uniqueIssues.values()].sort(
    (a, b) =>
      compareText(a.code, b.code) ||
      compareText(String(a.address.sourceId), String(b.address.sourceId)) ||
      compareText(String(a.address.field), String(b.address.field)),
  );

  return {
    schema: PROJECTION_SCHEMA,
    schemaVersion: PROJECTION_SCHEMA_VERSION,
    status,
    source: projectionSource(snapshot),
    cells,
    issues: sortedIssues,
  };
}

/**
 * Read-only computational sensor entry. Its only input is the supplied
 * portable metadata-only snapshot; it reads no files, databases, network,
 * environment or tool context. This module is intentionally self-contained
 * (only node:crypto) so the host-pinned entry bytes cover the whole logic.
 */
export function projectAudit(input, _context) {
  const projection = projectSnapshot(input);
  return {
    schema: SENSOR_RESULT_SCHEMA,
    schemaVersion: SENSOR_RESULT_SCHEMA_VERSION,
    tool: SENSOR_TOOL_ID,
    snapshotSha256: sha256Hex(canonicalJson(input)),
    projectionSha256: sha256Hex(canonicalJson(projection)),
    projection,
  };
}
