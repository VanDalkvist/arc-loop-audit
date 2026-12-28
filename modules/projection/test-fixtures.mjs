const bounds = { maxThreads: 16, maxEntriesPerThread: 500, maxTasksPerThread: 64 };
const usage = (overrides = {}) => ({
  input: 0,
  output: 0,
  cacheRead: 0,
  cacheWrite: 0,
  reasoning: 0,
  totalTokens: 0,
  costTotal: 0,
  totalFromProvider: null,
  ...overrides,
});
const zeroUsage = usage({});
export function baseSnapshot(overrides = {}) {
  return {
    schema: "arc-loop-audit.snapshot",
    schemaVersion: 1,
    status: "ok",
    issues: [],
    source: {
      kind: "synthetic-fixture",
      reader: "synthetic",
      inputFormatVersion: "pi-roam-1.12.0",
      storeSchemaVersion: 4,
      redaction: "metadata-only-allowlist",
      completeness: "complete",
      bounds: { ...bounds },
    },
    threads: [],
    ...overrides,
  };
}

export function completeSnapshot() {
  return baseSnapshot({
    threads: [
      {
        id: "thread-1",
        role: "reviewer",
        parentId: null,
        completeness: "complete",
        entries: [
          { id: "e1", kind: "pi.user", timestamp: 1000, durationMs: null },
          {
            id: "e2",
            kind: "pi.assistant",
            timestamp: 1100,
            durationMs: 100,
            stopReason: "toolUse",
            usage: usage({
              input: 100,
              output: 50,
              cacheRead: 400,
              cacheWrite: 10,
              reasoning: 20,
              totalTokens: 560,
              costTotal: 0.5,
              totalFromProvider: false,
            }),
            toolCalls: [
              { id: "c1", name: "bash" },
              { id: "c2", name: "read" },
            ],
            error: false,
          },
          {
            id: "e3",
            kind: "pi.tool-result",
            timestamp: 1110,
            durationMs: 7,
            toolCallId: "c1",
            toolName: "bash",
            isError: false,
            nested: { present: true, complete: false, count: 2 },
          },
          {
            id: "e4",
            kind: "pi.tool-result",
            timestamp: 1120,
            durationMs: 3,
            toolCallId: "c2",
            toolName: "read",
            isError: true,
            nested: null,
          },
          {
            id: "e5",
            kind: "pi.assistant",
            timestamp: 1200,
            durationMs: 10,
            stopReason: "error",
            usage: usage({}),
            toolCalls: [],
            error: true,
          },
          {
            id: "e6",
            kind: "pi.system",
            timestamp: 1010,
            durationMs: null,
            sectionKeys: ["system", "tools"],
            toolsAdded: ["read"],
            toolsRemoved: [],
          },
          {
            id: "e7",
            kind: "pi.compaction",
            timestamp: 1130,
            durationMs: null,
            reason: "threshold",
            head: "e2",
          },
          { id: "e8", kind: "pi.reset", timestamp: 1140, durationMs: null, hadHandoff: true },
          {
            id: "e9",
            kind: "pi.assistant",
            timestamp: 1300,
            durationMs: 50,
            stopReason: "stop",
            usage: usage({
              input: 50,
              output: 20,
              cacheRead: 100,
              cacheWrite: 5,
              reasoning: 4,
              totalTokens: 175,
              costTotal: 0.25,
              totalFromProvider: true,
            }),
            toolCalls: [{ id: "c3", name: "bash" }],
            error: false,
          },
          {
            id: "e10",
            kind: "pi.tool-result",
            timestamp: 1310,
            durationMs: 9,
            toolCallId: "c3",
            toolName: "bash",
            isError: false,
            nested: { present: true, complete: true, count: 1 },
          },
        ],
        tasks: [
          { id: "t1", status: "completed", startedAt: 1000, endedAt: 1400, abortRequested: false, background: false },
          { id: "t2", status: "running", startedAt: 1200, endedAt: null, abortRequested: false, background: true },
        ],
        ledger: {
          present: true,
          timeKnown: false,
          comparableToEntries: false,
          modelUsages: [usage({ input: 999, output: 1, cacheRead: 0, cacheWrite: 0, reasoning: 0, totalTokens: 1000, costTotal: 1, totalFromProvider: false })],
          toolUsages: [],
        },
      },
    ],
  });
}

export function partialSnapshot() {
  const snapshot = baseSnapshot({
    status: "partial",
    source: {
      kind: "synthetic-fixture",
      reader: "synthetic",
      inputFormatVersion: "pi-roam-1.12.0",
      storeSchemaVersion: 4,
      redaction: "metadata-only-allowlist",
      completeness: "partial",
      bounds: { ...bounds },
    },
    threads: [
      {
        id: "thread-p",
        role: "unknown",
        parentId: "thread-root",
        completeness: "partial",
        entries: [
          {
            id: "p1",
            kind: "pi.assistant",
            timestamp: 2000,
            durationMs: null,
            stopReason: "stop",
            usage: null,
            toolCalls: [],
            error: false,
          },
          { id: "p2", kind: "unknown", timestamp: 2001, durationMs: null },
        ],
        tasks: [],
        ledger: null,
      },
    ],
  });
  return snapshot;
}

export function unsupportedSchemaVersionSnapshot() {
  return { ...baseSnapshot(), schemaVersion: 2 };
}

export function unsupportedStatusSnapshot() {
  return baseSnapshot({
    status: "unsupported",
    issues: [{ code: "UNSUPPORTED_STORE_SCHEMA" }],
    source: {
      kind: "pi-roam-worker-snapshot",
      reader: "arc-loop-audit/pi-reader@0.1.0",
      inputFormatVersion: "unknown",
      storeSchemaVersion: "unknown",
      redaction: "metadata-only-allowlist",
      completeness: "unknown",
      bounds: { ...bounds },
    },
    threads: [],
  });
}
