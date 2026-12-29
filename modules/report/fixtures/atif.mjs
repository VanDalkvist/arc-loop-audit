// Synthetic ATIF v2.0 + pi-durable-audit extension fixtures.
// Public metadata-only synthetic data only; no real sessions, databases or paths.

import {
  ATIF_AUDIT_EXTENSION_NAMESPACE as NS,
  canonicalJson,
} from "pi-durable-audit/schema";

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

const metric = (id, scope, name, state, basis, value, coverage, field, method) => ({
  id,
  scope,
  metric: name,
  state,
  basis,
  value,
  coverage,
  address: {
    sourceKind: "audit-document",
    sourceId: scope.type === "total" ? "total" : scope.threadId,
    threadId: scope.type === "total" ? null : scope.threadId,
    phaseId: scope.type === "phase" ? scope.phaseId : null,
    entryId: null,
    field,
  },
  method,
});

export function positiveAtifRecords() {
  const total = { type: "total" };
  const thread = { type: "thread", threadId: "thread-1" };
  const phase = { type: "phase", threadId: "thread-1", phaseId: "phase-1" };
  const documentExtension = {
    formatVersion: 1,
    status: "ok",
    issues: [],
    source: {
      kind: "synthetic-fixture",
      inputFormatVersion: "pi-roam-1.12.0",
      storeSchemaVersion: "unknown",
      completeness: "complete",
      inputSha256: null,
    },
    bounds: {
      maxThreads: 16,
      maxEntriesPerThread: 500,
      maxTasksPerThread: 64,
      maxPhasesPerThread: 32,
    },
    metrics: [
      metric("total:entries.total", total, "entries.total", "observed", "exact", 3, { observed: 3, total: 3 }, "entries", "count-entries-v1"),
      metric("total:tokens.totalTokens", total, "tokens.totalTokens", "observed", "derived", 735, { observed: 2, total: 2 }, "entries[].usage.totalTokens", "sum-stored-usage-v1"),
      metric("total:toolPairs.matched", total, "toolPairs.matched", "observed", "exact", 3, { observed: 3, total: 3 }, "entries[].toolCalls[].id", "join-by-toolcallid-v1"),
      metric("total:cost.total", total, "cost.total", "observed", "derived", 0.75, { observed: 2, total: 2 }, "entries[].usage.costTotal", "sum-stored-cost-v1"),
      metric("total:cost.payment", total, "cost.payment", "unknown", "derived", null, null, "entries[].usage.costTotal", "payment-not-derived-v1"),
      metric("total:cost.provenance", total, "cost.provenance", "observed", "derived", "catalog-estimate", { observed: 2, total: 2 }, "entries[].usage.totalFromProvider", "classify-cost-provenance-v1"),
    ],
  };
  const threadExtension = {
    thread: {
      id: "thread-1",
      role: "reviewer",
      parentId: null,
      present: true,
      completeness: "complete",
    },
    truncation: {
      entries: false,
      entriesFields: false,
      unknownKind: false,
      tasks: false,
      ledger: false,
    },
    phases: [
      {
        id: "phase-1",
        sequence: 1,
        inputEntryId: "e1",
        startEntryId: "e1",
        endEntryId: "e3",
        endStatus: "final-stop",
        startTimestamp: 1000,
        endTimestamp: 1300,
        durationMs: 300,
        completeness: "complete",
        method: "input-to-first-final-stop-v1",
        basis: "derived",
      },
    ],
    metrics: [
      metric("thread:thread-1:entries.total", thread, "entries.total", "observed", "exact", 3, { observed: 3, total: 3 }, "entries", "count-entries-v1"),
      metric("thread:thread-1:tokens.totalTokens", thread, "tokens.totalTokens", "observed", "derived", 735, { observed: 2, total: 2 }, "entries[].usage.totalTokens", "sum-stored-usage-v1"),
      metric("thread:thread-1:toolPairs.matched", thread, "toolPairs.matched", "observed", "exact", 3, { observed: 3, total: 3 }, "entries[].toolCalls[].id", "join-by-toolcallid-v1"),
      metric("thread:thread-1:cost.payment", thread, "cost.payment", "unknown", "derived", null, null, "entries[].usage.costTotal", "payment-not-derived-v1"),
      metric("phase:thread-1:phase-1:time.wall", phase, "time.wall", "observed", "derived", 300, { observed: 1, total: 1 }, "phases[].durationMs", "phase-wall-ms-v1"),
      metric("phase:thread-1:phase-1:time.wait", phase, "time.wait", "unknown", "derived", null, null, "phases[].durationMs", "phase-wait-ms-v1"),
    ],
    entries: [
      { id: "e1", kind: "pi.harness.input", timestamp: 1000, durationMs: null },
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
        toolCalls: [{ id: "call-1", name: "bash" }],
        error: false,
      },
      {
        id: "e3",
        kind: "pi.assistant",
        timestamp: 1200,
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
          totalFromProvider: false,
        }),
        toolCalls: [],
        error: false,
      },
    ],
    tasks: [
      {
        id: "task-1",
        status: "completed",
        startedAt: 1000,
        endedAt: 1300,
        abortRequested: false,
        background: false,
      },
    ],
    ledger: {
      present: true,
      timeKnown: false,
      comparableToEntries: false,
      modelUsages: [
        usage({
          input: 100,
          output: 50,
          cacheRead: 400,
          cacheWrite: 10,
          reasoning: 20,
          totalTokens: 560,
          costTotal: 0.5,
          totalFromProvider: false,
        }),
      ],
      toolUsages: [],
    },
  };
  const meta = {
    type: "meta",
    meta: {
      schema_version: "ATIF-v2.0",
      document_type: "trajectories",
      extensions: { [NS]: documentExtension },
    },
  };
  const trajectory = {
    type: "trajectory",
    session_id: "synthetic-session-1",
    trajectory_id: "thread-1",
    trajectory: {
      agent: { name: "pi-durable-audit-synthetic", role: "reviewer" },
      status: "completed",
      start_time: "2026-12-28T00:00:00Z",
      end_time: "2026-12-28T00:00:10Z",
      step_count: 3,
      first_step_id: 1,
      final_metrics: {
        total_input_tokens: 665,
        total_output_tokens: 70,
        total_cache_read_tokens: 500,
        total_cache_write_tokens: 15,
        total_reasoning_tokens: 24,
        total_cost_usd: 0.75,
        total_steps: 3,
        total_llm_calls: 2,
        total_duration_ms: 10000,
      },
      extensions: { [NS]: threadExtension },
    },
  };
  const step1 = {
    type: "step",
    trajectory_id: "thread-1",
    step: {
      step_id: 1,
      source: "user",
      start_time: "2026-12-28T00:00:00Z",
      end_time: "2026-12-28T00:00:00Z",
      extensions: { [NS]: { entryId: "e1", kind: "pi.harness.input", phaseId: "phase-1" } },
    },
  };
  const step2 = {
    type: "step",
    trajectory_id: "thread-1",
    step: {
      step_id: 2,
      source: "agent",
      start_time: "2026-12-28T00:00:01Z",
      end_time: "2026-12-28T00:00:05Z",
      stop_reason: "tools",
      actions: [{ action_id: "call-1", name: "bash", errored: false }],
      metrics: {
        input_tokens: 510,
        output_tokens: 50,
        cache_read_tokens: 400,
        cache_write_tokens: 10,
        reasoning_tokens: 20,
        cost_usd: 0.5,
        cost_source: "estimated",
        duration_ms: 4000,
      },
      extensions: { [NS]: { entryId: "e2", kind: "pi.assistant", phaseId: "phase-1" } },
    },
  };
  const step3 = {
    type: "step",
    trajectory_id: "thread-1",
    step: {
      step_id: 3,
      source: "agent",
      start_time: "2026-12-28T00:00:06Z",
      end_time: "2026-12-28T00:00:10Z",
      stop_reason: "completed",
      metrics: {
        input_tokens: 155,
        output_tokens: 20,
        cache_read_tokens: 100,
        cache_write_tokens: 5,
        reasoning_tokens: 4,
        cost_usd: 0.25,
        cost_source: "estimated",
        duration_ms: 4000,
      },
      extensions: { [NS]: { entryId: "e3", kind: "pi.assistant", phaseId: "phase-1" } },
    },
  };
  return [meta, trajectory, step1, step2, step3];
}

export function positiveAtifNdjson() {
  return positiveAtifRecords().map((record) => JSON.stringify(record)).join("\n") + "\n";
}

export function positiveAtifRecordsWithNullReasoning() {
  const records = positiveAtifRecords();
  const metaExt = records[0].meta.extensions[NS];
  const threadExt = records[1].trajectory.extensions[NS];
  const assistant = threadExt.entries.find((entry) => entry.id === "e2");
  assistant.usage.reasoning = null;
  assistant.usage.output = null;
  threadExt.ledger.modelUsages[0].reasoning = null;
  threadExt.ledger.modelUsages[0].output = null;
  metaExt.metrics.push(
    metric(
      "total:tokens.reasoning",
      { type: "total" },
      "tokens.reasoning",
      "unknown",
      "derived",
      null,
      null,
      "entries[].usage.reasoning",
      "sum-stored-usage-v1",
    ),
  );
  return records;
}

export function positivePagingContinuation() {
  const payload = {
    v: 1,
    sourceId: null,
    threads: [
      {
        id: "thread-1",
        entries: {
          after: null,
          upTo: null,
          observed: 2,
          startedAtBeginning: true,
          complete: false,
        },
        tasks: {
          after: null,
          upTo: null,
          observed: 0,
          startedAtBeginning: true,
          complete: true,
        },
      },
    ],
  };
  return Buffer.from(canonicalJson(payload), "utf8").toString("base64url");
}

export function positiveAtifRecordsWithPaging(
  continuation = positivePagingContinuation(),
) {
  const records = positiveAtifRecords();
  const metaExt = records[0].meta.extensions[NS];
  metaExt.paging = {
    version: 1,
    sourceId: null,
    continuation,
    complete: continuation === null,
    ledgerPolicy: "once-first-page",
  };
  return records;
}

export function positiveAtifNdjsonWithPaging(
  continuation = positivePagingContinuation(),
) {
  return (
    positiveAtifRecordsWithPaging(continuation)
      .map((record) => JSON.stringify(record))
      .join("\n") + "\n"
  );
}

export function positiveAtifNdjsonWithNullReasoning() {
  return (
    positiveAtifRecordsWithNullReasoning()
      .map((record) => JSON.stringify(record))
      .join("\n") + "\n"
  );
}

export function positiveAtifRecordsWithRepeatedAxes() {
  const records = positiveAtifRecords();
  const threadExt = records[1].trajectory.extensions[NS];
  threadExt.phases.push({
    id: "phase-2",
    sequence: 2,
    inputEntryId: "e4",
    startEntryId: "e4",
    endEntryId: "e5",
    endStatus: "final-stop",
    startTimestamp: 1400,
    endTimestamp: 1500,
    durationMs: 100,
    completeness: "complete",
    method: "input-to-first-final-stop-v1",
    basis: "derived",
  });
  threadExt.tasks.push(
    {
      id: "task-2",
      status: "completed",
      startedAt: 1400,
      endedAt: 1500,
      abortRequested: false,
      background: false,
    },
    {
      id: "task-3",
      status: "unknown",
      startedAt: null,
      endedAt: null,
      abortRequested: null,
      background: null,
    },
  );
  return records;
}

export function positiveAtifRecordsWithManyTasks(count = 60) {
  const records = positiveAtifRecords();
  const threadExt = records[1].trajectory.extensions[NS];
  threadExt.tasks = Array.from({ length: count }, (_, index) => ({
    id: `task-${index + 1}`,
    status: "completed",
    startedAt: 1000 + index,
    endedAt: 1050 + index,
    abortRequested: false,
    background: false,
  }));
  return records;
}

function pagedWindow({
  after = null,
  count,
  hasMore,
  observed,
  firstId,
  lastId,
  threadComplete,
}) {
  return {
    after,
    upTo: null,
    firstId: count === 0 ? null : firstId,
    lastId: count === 0 ? null : lastId,
    count,
    hasMore,
    complete: !hasMore,
    nextAfter: hasMore ? lastId : null,
    observed,
    rangeComplete: !hasMore,
    threadComplete,
    total: hasMore ? null : observed,
    missing: hasMore ? null : (threadComplete ? 0 : null),
    missingReason: hasMore ? "more-pages" : (threadComplete ? "none" : "unknown"),
  };
}

function pagedContinuationToken({ entriesAfter, entriesObserved, tasksAfter, tasksObserved }) {
  return Buffer.from(
    canonicalJson({
      v: 1,
      sourceId: null,
      threads: [
        {
          id: "1",
          entries: {
            after: entriesAfter,
            upTo: null,
            observed: entriesObserved,
            startedAtBeginning: true,
            complete: false,
          },
          tasks: {
            after: tasksAfter,
            upTo: null,
            observed: tasksObserved,
            startedAtBeginning: true,
            complete: false,
          },
        },
      ],
    }),
    "utf8",
  ).toString("base64url");
}

function pagedEntryTimestamp(index) {
  return 1000 + index * 100;
}

function pagedEntry(id, index, kind) {
  const timestamp = pagedEntryTimestamp(index);
  if (kind === "pi.assistant") {
    return {
      id,
      kind,
      timestamp,
      durationMs: 50,
      stopReason: "toolUse",
      usage: {
        input: 10,
        output: 5,
        cacheRead: 1,
        cacheWrite: 0,
        reasoning: 1,
        totalTokens: 16,
        costTotal: 0.01,
        totalFromProvider: false,
      },
      toolCalls: [],
      error: false,
    };
  }
  if (kind === "pi.tool-result") {
    return {
      id,
      kind,
      timestamp,
      durationMs: 20,
      toolCallId: "call-cross",
      toolName: "bash",
      isError: false,
      nested: null,
    };
  }
  if (kind === "pi.harness.input") {
    return { id, kind, timestamp, durationMs: null };
  }
  return { id, kind, timestamp, durationMs: null };
}

function pagedStep(index, entry) {
  const timestamp = pagedEntryTimestamp(index);
  const io = new Date(timestamp).toISOString().replace(".000Z", "Z");
  return {
    type: "step",
    trajectory_id: "1",
    step: {
      step_id: index + 1,
      source: entry.kind === "pi.harness.input" ? "user" : "agent",
      start_time: io,
      end_time: io,
      extensions: {
        [NS]: {
          entryId: entry.id,
          kind: entry.kind,
          phaseId: null,
        },
      },
    },
  };
}

function pagedPageRecords({
  entries,
  tasks,
  windowEntries,
  windowTasks,
  ledgerIncluded,
  ledger,
  continuation,
  complete,
  status,
  truncation,
  threadCompleteness,
}) {
  const documentExtension = {
    formatVersion: 1,
    status,
    issues: [],
    source: {
      kind: "synthetic-fixture",
      inputFormatVersion: "pi-roam-1.12.0",
      storeSchemaVersion: "unknown",
      completeness: status === "ok" ? "complete" : "partial",
      inputSha256: null,
    },
    bounds: {
      maxThreads: 16,
      maxEntriesPerThread: 500,
      maxTasksPerThread: 512,
      maxPhasesPerThread: 32,
    },
    metrics: [],
    paging: {
      version: 1,
      sourceId: null,
      continuation,
      complete,
      ledgerPolicy: "once-first-page",
    },
  };
  const threadExtension = {
    thread: {
      id: "1",
      role: "main",
      parentId: null,
      ownerConversationId: null,
      present: true,
      completeness: threadCompleteness,
    },
    truncation,
    window: {
      entries: windowEntries,
      tasks: windowTasks,
      ledger: { included: ledgerIncluded },
    },
    phases: [],
    metrics: [],
    entries,
    tasks,
    ledger,
  };
  const startIo = new Date(pagedEntryTimestamp(0)).toISOString().replace(".000Z", "Z");
  const endIndex = Math.max(entries.length - 1, 0);
  const endIo = new Date(pagedEntryTimestamp(endIndex)).toISOString().replace(".000Z", "Z");
  const meta = {
    type: "meta",
    meta: {
      schema_version: "ATIF-v2.0",
      document_type: "trajectories",
      extensions: { [NS]: documentExtension },
    },
  };
  const trajectory = {
    type: "trajectory",
    session_id: "synthetic-paged-chain-session",
    trajectory_id: "1",
    trajectory: {
      agent: { name: "pi-durable-audit-synthetic", role: "main" },
      status: "completed",
      start_time: startIo,
      end_time: endIo,
      step_count: entries.length,
      first_step_id: 1,
      extensions: { [NS]: threadExtension },
    },
  };
  const steps = entries.map((entry, index) => pagedStep(index, entry));
  return [meta, trajectory, ...steps];
}

export function positivePagedChainPages({
  firstEntries = 2,
  secondEntries = 2,
  firstTasks = 1,
  secondTasks = 1,
} = {}) {
  if (
    !Number.isInteger(firstEntries) || firstEntries < 1 || firstEntries > 500 ||
    !Number.isInteger(secondEntries) || secondEntries < 1 || secondEntries > 500 ||
    !Number.isInteger(firstTasks) || firstTasks < 1 || firstTasks > 512 ||
    !Number.isInteger(secondTasks) || secondTasks < 1 || secondTasks > 512
  ) {
    throw new RangeError("positivePagedChainPages: page sizes out of schema bounds");
  }
  const totalEntries = firstEntries + secondEntries;
  const totalTasks = firstTasks + secondTasks;
  const firstPageEntries = [];
  for (let index = 0; index < firstEntries; index += 1) {
    const id = String(index + 1);
    if (index === firstEntries - 1) {
      const entry = pagedEntry(id, index, "pi.assistant");
      entry.toolCalls = [{ id: "call-cross", name: "bash" }];
      entry.stopReason = "toolUse";
      firstPageEntries.push(entry);
    } else {
      firstPageEntries.push(pagedEntry(id, index, "pi.harness.input"));
    }
  }
  const secondPageEntries = [];
  for (let index = 0; index < secondEntries; index += 1) {
    const id = String(firstEntries + index + 1);
    const globalIndex = firstEntries + index;
    if (index === 0) {
      secondPageEntries.push(pagedEntry(id, globalIndex, "pi.tool-result"));
    } else if (index === secondEntries - 1) {
      const entry = pagedEntry(id, globalIndex, "pi.assistant");
      entry.stopReason = "stop";
      secondPageEntries.push(entry);
    } else {
      secondPageEntries.push(pagedEntry(id, globalIndex, "pi.user"));
    }
  }
  const firstPageTasks = Array.from({ length: firstTasks }, (_, index) => ({
    id: String(9001 + index),
    status: "completed",
    startedAt: pagedEntryTimestamp(Math.min(index, firstEntries - 1)),
    endedAt: pagedEntryTimestamp(Math.min(index, firstEntries - 1)) + 10,
    abortRequested: false,
    background: false,
  }));
  const secondPageTasks = Array.from({ length: secondTasks }, (_, index) => ({
    id: String(9001 + firstTasks + index),
    status: "completed",
    startedAt: pagedEntryTimestamp(firstEntries + Math.min(index, secondEntries - 1)),
    endedAt: pagedEntryTimestamp(firstEntries + Math.min(index, secondEntries - 1)) + 10,
    abortRequested: false,
    background: false,
  }));
  const ledger = {
    present: true,
    timeKnown: false,
    comparableToEntries: false,
    modelUsages: [
      {
        input: 10,
        output: 5,
        cacheRead: 1,
        cacheWrite: 0,
        reasoning: 1,
        totalTokens: 16,
        costTotal: 0.01,
        totalFromProvider: false,
      },
    ],
    toolUsages: [],
  };
  const firstEntriesWindow = pagedWindow({
    after: null,
    count: firstEntries,
    hasMore: true,
    observed: firstEntries,
    firstId: "1",
    lastId: String(firstEntries),
    threadComplete: false,
  });
  const secondEntriesWindow = pagedWindow({
    after: String(firstEntries),
    count: secondEntries,
    hasMore: false,
    observed: totalEntries,
    firstId: String(firstEntries + 1),
    lastId: String(totalEntries),
    threadComplete: true,
  });
  const firstTasksWindow = pagedWindow({
    after: null,
    count: firstTasks,
    hasMore: true,
    observed: firstTasks,
    firstId: "9001",
    lastId: String(9000 + firstTasks),
    threadComplete: false,
  });
  const secondTasksWindow = pagedWindow({
    after: String(9000 + firstTasks),
    count: secondTasks,
    hasMore: false,
    observed: totalTasks,
    firstId: String(9001 + firstTasks),
    lastId: String(9000 + totalTasks),
    threadComplete: true,
  });
  const page1 = pagedPageRecords({
    entries: firstPageEntries,
    tasks: firstPageTasks,
    windowEntries: firstEntriesWindow,
    windowTasks: firstTasksWindow,
    ledgerIncluded: true,
    ledger,
    continuation: pagedContinuationToken({
      entriesAfter: String(firstEntries),
      entriesObserved: firstEntries,
      tasksAfter: String(9000 + firstTasks),
      tasksObserved: firstTasks,
    }),
    complete: false,
    status: "partial",
    truncation: {
      entries: true,
      entriesFields: false,
      unknownKind: false,
      tasks: true,
      ledger: false,
    },
    threadCompleteness: "partial",
  });
  const page2 = pagedPageRecords({
    entries: secondPageEntries,
    tasks: secondPageTasks,
    windowEntries: secondEntriesWindow,
    windowTasks: secondTasksWindow,
    ledgerIncluded: false,
    ledger: null,
    continuation: null,
    complete: true,
    status: "partial",
    truncation: {
      entries: false,
      entriesFields: false,
      unknownKind: false,
      tasks: false,
      ledger: false,
    },
    threadCompleteness: "complete",
  });
  return [page1, page2];
}

export const NEGATIVE_ATIF_CANARY = "CANARY_ATIF_NEGATIVE_001";

export function negativeAtifNdjson() {
  return [
    JSON.stringify({
      type: "meta",
      meta: { schema_version: "ATIF-v2.0", document_type: "trajectories" },
    }),
    JSON.stringify({
      type: "trajectory",
      trajectory_id: NEGATIVE_ATIF_CANARY,
      trajectory: { agent: { name: "synthetic" }, status: "completed", step_count: 2, first_step_id: 1 },
    }),
    JSON.stringify({
      type: "step",
      trajectory_id: NEGATIVE_ATIF_CANARY,
      step: {
        step_id: 1,
        source: "agent",
        metrics: {
          input_tokens: 100,
          output_tokens: 10,
          cache_read_tokens: 200,
          cache_write_tokens: 0,
          reasoning_tokens: 20,
          cost_usd: 0.1,
        },
      },
    }),
    JSON.stringify({
      type: "step",
      trajectory_id: NEGATIVE_ATIF_CANARY,
      step: {
        step_id: 3,
        source: "agent",
        actions: [{ action_id: `${NEGATIVE_ATIF_CANARY}_ACTION` }],
      },
    }),
  ].join("\n") + "\n";
}

export function positiveWithContentCanaryNdjson(canary) {
  const records = positiveAtifRecords();
  const step2 = records.find(
    (record) => record.type === "step" && record.step.step_id === 2,
  );
  step2.step.content = [{ type: "text", text: canary }];
  return records.map((record) => JSON.stringify(record)).join("\n") + "\n";
}
