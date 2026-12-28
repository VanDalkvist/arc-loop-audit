// Synthetic report fixtures. No real sessions, databases, paths or personal data.

const BOUNDS = { maxThreads: 16, maxEntriesPerThread: 500, maxTasksPerThread: 64 };

function usage(overrides = {}) {
  return {
    input: 0,
    output: 0,
    cacheRead: 0,
    cacheWrite: 0,
    reasoning: 0,
    totalTokens: 0,
    costTotal: 0,
    totalFromProvider: null,
    ...overrides,
  };
}

function source(completeness = "complete") {
  return {
    kind: "synthetic-fixture",
    reader: "synthetic-report-test",
    inputFormatVersion: "pi-roam-1.12.0",
    storeSchemaVersion: 4,
    redaction: "metadata-only-allowlist",
    completeness,
    bounds: { ...BOUNDS },
  };
}

/** A complete synthetic portable snapshot with usage, tools, nested calls and tasks. */
export function completeSnapshot() {
  return {
    schema: "arc-loop-audit.snapshot",
    schemaVersion: 1,
    status: "ok",
    issues: [],
    source: source("complete"),
    threads: [
      {
        id: "thread-synthetic-1",
        role: "worker",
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
              { id: "call-1", name: "bash" },
              { id: "call-2", name: "read" },
            ],
            error: false,
          },
          {
            id: "e3",
            kind: "pi.tool-result",
            timestamp: 1110,
            durationMs: 7,
            toolCallId: "call-1",
            toolName: "bash",
            isError: false,
            nested: { present: true, complete: false, count: 2 },
          },
          {
            id: "e4",
            kind: "pi.tool-result",
            timestamp: 1120,
            durationMs: 3,
            toolCallId: "call-2",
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
            sectionKeys: ["instructions", "tools"],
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
            toolCalls: [{ id: "call-3", name: "bash" }],
            error: false,
          },
          {
            id: "e10",
            kind: "pi.tool-result",
            timestamp: 1310,
            durationMs: 9,
            toolCallId: "call-3",
            toolName: "bash",
            isError: false,
            nested: { present: true, complete: true, count: 1 },
          },
        ],
        tasks: [
          {
            id: "task-1",
            status: "completed",
            startedAt: 1000,
            endedAt: 1400,
            abortRequested: false,
            background: false,
          },
          {
            id: "task-2",
            status: "running",
            startedAt: 1200,
            endedAt: null,
            abortRequested: false,
            background: true,
          },
        ],
        ledger: {
          present: true,
          timeKnown: false,
          comparableToEntries: false,
          modelUsages: [
            usage({
              input: 999,
              output: 1,
              cacheRead: 0,
              cacheWrite: 0,
              reasoning: 0,
              totalTokens: 1000,
              costTotal: 1,
              totalFromProvider: false,
            }),
          ],
          toolUsages: [
            usage({
              input: 10,
              output: 2,
              cacheRead: 0,
              cacheWrite: 0,
              reasoning: 0,
              totalTokens: 12,
              costTotal: 0.01,
              totalFromProvider: false,
            }),
          ],
        },
      },
    ],
  };
}

/** A valid snapshot with one empty complete thread: yields not-applicable/not-observed cells. */
export function emptyThreadSnapshot() {
  return {
    schema: "arc-loop-audit.snapshot",
    schemaVersion: 1,
    status: "ok",
    issues: [],
    source: source("complete"),
    threads: [
      {
        id: "thread-empty-1",
        role: "reviewer",
        parentId: null,
        completeness: "complete",
        entries: [],
        tasks: [],
        ledger: null,
      },
    ],
  };
}

/** A valid snapshot with no threads: projection status becomes unknown. */
export function noThreadsSnapshot() {
  return {
    schema: "arc-loop-audit.snapshot",
    schemaVersion: 1,
    status: "ok",
    issues: [],
    source: source("unknown"),
    threads: [],
  };
}

/** An unsupported schema version snapshot: projection status becomes unsupported. */
export function unsupportedSnapshot() {
  return {
    schema: "arc-loop-audit.snapshot",
    schemaVersion: 2,
    status: "ok",
    issues: [],
    source: source("unknown"),
    threads: [],
  };
}

/** Direct projection with every distinct STATE value (used to test state separation). */
export function allStatesProjection() {
  const metrics = [
    ["observed", 5, "exact"],
    ["partial", 3, "derived"],
    ["not-observed", null, "exact"],
    ["unavailable", null, "exact"],
    ["unknown", null, "exact"],
    ["not-applicable", null, "derived"],
    ["unsupported", null, "judgment"],
  ];
  return {
    schema: "arc-loop-audit.projection",
    schemaVersion: 1,
    status: "partial",
    source: {
      kind: "synthetic-fixture",
      reader: "synthetic-report-test",
      inputFormatVersion: "pi-roam-1.12.0",
      storeSchemaVersion: 4,
      redaction: "metadata-only-allowlist",
      completeness: "partial",
      bounds: { ...BOUNDS },
      threadCount: 0,
      snapshotSchemaVersion: 1,
    },
    cells: metrics.map(([state, value, basis], index) => ({
      id: `total:state.${state}`,
      scope: { type: "total" },
      metric: `state.${state}`,
      state,
      basis,
      value,
      coverage: { observed: index, total: metrics.length },
      address: {
        sourceKind: "portable-snapshot",
        sourceId: "total",
        threadId: null,
        entryId: null,
        field: `states.${state}`,
      },
      method: "synthetic-state-probe-v1",
    })),
    issues: [],
  };
}
