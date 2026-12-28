import {
  COMPACTION_REASONS,
  INPUT_FORMAT_VERSIONS,
  LIMITS,
  READER_IDS,
  STOP_REASONS,
  TASK_STATUSES,
  THREAD_ID_PATTERN,
} from "../projection/index.mjs";

const nullable = (node) => ({ anyOf: [node, { type: "null" }] });
const string = (maxLength) => ({ type: "string", minLength: 1, maxLength });
const nullableString = (maxLength) => nullable(string(maxLength));
const nonNegative = () => ({ type: "number", minimum: 0 });
const nullableNonNegative = () => nullable(nonNegative());
const boolean = () => ({ type: "boolean" });
const nullableBoolean = () => nullable(boolean());

const usage = {
  type: "object",
  additionalProperties: false,
  required: [
    "input",
    "output",
    "cacheRead",
    "cacheWrite",
    "reasoning",
    "totalTokens",
    "costTotal",
    "totalFromProvider",
  ],
  properties: {
    input: nullableNonNegative(),
    output: nullableNonNegative(),
    cacheRead: nullableNonNegative(),
    cacheWrite: nullableNonNegative(),
    reasoning: nullableNonNegative(),
    totalTokens: nullableNonNegative(),
    costTotal: nullableNonNegative(),
    totalFromProvider: nullableBoolean(),
  },
};

const entry = {
  type: "object",
  additionalProperties: false,
  required: ["id", "kind", "timestamp", "durationMs"],
  properties: {
    id: string(64),
    kind: {
      type: "string",
      enum: [
        "pi.user",
        "pi.assistant",
        "pi.tool-result",
        "pi.system",
        "pi.compaction",
        "pi.reset",
        "pi.harness.input",
        "unknown",
      ],
    },
    timestamp: nullableNonNegative(),
    durationMs: nullableNonNegative(),
    stopReason: nullable({ type: "string", enum: STOP_REASONS }),
    usage: nullable(usage),
    toolCalls: {
      type: "array",
      maxItems: 32,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["id", "name"],
        properties: { id: string(128), name: string(128) },
      },
    },
    error: boolean(),
    toolCallId: nullableString(128),
    toolName: nullableString(128),
    isError: nullableBoolean(),
    nested: nullable({
      type: "object",
      additionalProperties: false,
      required: ["present", "complete", "count"],
      properties: {
        present: boolean(),
        complete: nullableBoolean(),
        count: { type: "integer", minimum: 0, maximum: 10000 },
      },
    }),
    sectionKeys: { type: "array", maxItems: 64, items: string(128) },
    toolsAdded: { type: "array", maxItems: 64, items: string(128) },
    toolsRemoved: { type: "array", maxItems: 64, items: string(128) },
    reason: nullable({ type: "string", enum: COMPACTION_REASONS }),
    head: nullableString(128),
    hadHandoff: boolean(),
  },
};

const task = {
  type: "object",
  additionalProperties: false,
  required: ["id", "status", "startedAt", "endedAt", "abortRequested", "background"],
  properties: {
    id: string(64),
    status: { type: "string", enum: TASK_STATUSES },
    startedAt: nullableNonNegative(),
    endedAt: nullableNonNegative(),
    abortRequested: nullableBoolean(),
    background: nullableBoolean(),
  },
};

const ledger = {
  type: "object",
  additionalProperties: false,
  required: ["present", "timeKnown", "comparableToEntries", "modelUsages", "toolUsages"],
  properties: {
    present: { type: "boolean", enum: [true] },
    timeKnown: { type: "boolean", enum: [false] },
    comparableToEntries: { type: "boolean", enum: [false] },
    modelUsages: { type: "array", maxItems: 64, items: usage },
    toolUsages: { type: "array", maxItems: 64, items: usage },
  },
};

const thread = {
  type: "object",
  additionalProperties: false,
  required: ["id", "role", "parentId", "completeness", "entries", "tasks", "ledger"],
  properties: {
    id: { type: "string", minLength: 1, maxLength: 64, pattern: THREAD_ID_PATTERN.source },
    role: { type: "string", enum: ["main", "reviewer", "worker", "unknown"] },
    parentId: nullable({ type: "string", minLength: 1, maxLength: 64, pattern: THREAD_ID_PATTERN.source }),
    completeness: { type: "string", enum: ["complete", "partial", "unknown"] },
    entries: { type: "array", maxItems: LIMITS.maxEntriesPerThread, items: { $ref: "#/$defs/entry" } },
    tasks: { type: "array", maxItems: LIMITS.maxTasksPerThread, items: { $ref: "#/$defs/task" } },
    ledger: nullable({ $ref: "#/$defs/ledger" }),
  },
};

export const TOOL_INPUT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["schema", "schemaVersion", "status", "issues", "source", "threads"],
  properties: {
    schema: { type: "string", const: "arc-loop-audit.snapshot" },
    schemaVersion: { type: "integer", minimum: 0, maximum: 1000 },
    status: { type: "string", enum: ["ok", "partial", "unsupported"] },
    issues: {
      type: "array",
      maxItems: 16,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["code"],
        properties: { code: { type: "string", pattern: "^[A-Z][A-Z0-9_]{0,63}$" } },
      },
    },
    source: {
      type: "object",
      additionalProperties: false,
      required: [
        "kind",
        "reader",
        "inputFormatVersion",
        "storeSchemaVersion",
        "redaction",
        "completeness",
        "bounds",
      ],
      properties: {
        kind: {
          type: "string",
          enum: ["pi-roam-worker-snapshot", "portable-export", "synthetic-fixture"],
        },
        reader: { type: "string", enum: READER_IDS },
        inputFormatVersion: { type: "string", enum: INPUT_FORMAT_VERSIONS },
        storeSchemaVersion: {
          anyOf: [
            { type: "integer", enum: [4] },
            { type: "string", enum: ["unknown"] },
          ],
        },
        redaction: { type: "string", enum: ["metadata-only-allowlist"] },
        completeness: { type: "string", enum: ["complete", "partial", "unknown"] },
        bounds: {
          type: "object",
          additionalProperties: false,
          required: ["maxThreads", "maxEntriesPerThread", "maxTasksPerThread"],
          properties: {
            maxThreads: { type: "integer", minimum: 1, maximum: LIMITS.maxThreads },
            maxEntriesPerThread: {
              type: "integer",
              minimum: 1,
              maximum: LIMITS.maxEntriesPerThread,
            },
            maxTasksPerThread: { type: "integer", minimum: 1, maximum: LIMITS.maxTasksPerThread },
          },
        },
      },
    },
    threads: { type: "array", maxItems: LIMITS.maxThreads, items: { $ref: "#/$defs/thread" } },
  },
  $defs: { entry, task, ledger, thread },
};
