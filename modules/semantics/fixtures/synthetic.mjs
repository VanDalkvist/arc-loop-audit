// Synthetic-only fixtures for the limited local semantic projection.
// No real sessions, databases, paths, raw arguments/results or private values.

import {
  SEMANTIC_INPUT_SCHEMA,
  SEMANTIC_INPUT_VERSION,
  SEMANTIC_PAIRS_SCHEMA,
  SEMANTIC_PAIRS_VERSION,
} from "../schema.mjs";

export const SYNTHETIC_SHA256 = "a".repeat(64);

export function sourceFor(threads, overrides = {}) {
  return {
    datasetId: "synthetic-semantic-dataset-v1",
    sha256: SYNTHETIC_SHA256,
    sourceKind: "published-aggregate-control",
    scope: {
      threads,
      bounds: { maxEvents: 2000, maxEntriesPerThread: 500 },
    },
    ...overrides,
  };
}

export function emptyAuditThread(id, role, entries = []) {
  return { id, role, entries };
}

export function pairItem(overrides = {}) {
  return {
    threadId: "thread-1",
    role: "worker",
    callEntryId: "call-1",
    resultEntryId: "result-1",
    toolName: "bash",
    transport: "CLI",
    scope: "ordinary",
    ...overrides,
  };
}

export function semanticInput({
  threads = [{ id: "thread-1", role: "worker" }],
  auditThreads,
  items,
  capabilities,
  manualWork,
  nativeRecords,
  sourceOverrides = {},
  pairsPresent = true,
} = {}) {
  const source = sourceFor(threads, sourceOverrides);
  const audit = {
    threads: auditThreads ?? threads.map((thread) => emptyAuditThread(thread.id, thread.role)),
  };
  const input = {
    schema: SEMANTIC_INPUT_SCHEMA,
    schemaVersion: SEMANTIC_INPUT_VERSION,
    source,
    audit,
  };
  if (nativeRecords !== undefined) input.nativeRecords = nativeRecords;
  if (pairsPresent) {
    const envelope = {
      schema: SEMANTIC_PAIRS_SCHEMA,
      schemaVersion: SEMANTIC_PAIRS_VERSION,
      recognizerVersion: "synthetic-semantic-pairs-v1",
      items: items ?? [],
    };
    if (capabilities !== undefined) envelope.capabilities = capabilities;
    if (manualWork !== undefined) envelope.manualWork = manualWork;
    input.pairs = envelope;
  }
  return input;
}

export function genericPairs(count, overrides = {}) {
  const base = {
    threadId: "thread-1",
    role: "worker",
    transport: "CLI",
    scope: "ordinary",
    toolName: "bash",
  };
  const items = [];
  for (let index = 0; index < count; index += 1) {
    const n = String(index + 1).padStart(4, "0");
    items.push({
      ...base,
      ...overrides,
      callEntryId: `c-${n}`,
      resultEntryId: `r-${n}`,
      toolCallId: `tc-${n}`,
    });
  }
  return items;
}

// Public aggregate control: 399 explicit 48 callsites with role breakdown
// 93 developer / 68 executor / 67 successor / 87 reviewer / 47 reader A /
// 37 reader B, including e398 (30023->30025) and e399 (31220->31222).
export function control48Aggregate() {
  const threads = [
    { id: "dev", role: "worker" },
    { id: "exec", role: "worker" },
    { id: "succ", role: "worker" },
    { id: "rev", role: "reviewer" },
    { id: "reader-a", role: "worker" },
    { id: "reader-b", role: "worker" },
  ];
  const counts = { dev: 93, exec: 68, succ: 67, rev: 87, "reader-a": 47, "reader-b": 37 };
  const items = [];
  for (const [threadId, count] of Object.entries(counts)) {
    for (let index = 0; index < count; index += 1) {
      items.push(pairItem({
        threadId,
        role: threadId === "rev" ? "reviewer" : "worker",
        callEntryId: `${threadId}-c-${index + 1}`,
        resultEntryId: `${threadId}-r-${index + 1}`,
        toolName: "bash",
        transport: "CLI",
        scope: "ordinary",
        signalCode: "none",
        resultClass: "ok",
      }));
    }
  }
  // Replace three synthetic reviewer entries and one developer entry with exact
  // published control addresses (still synthetic metadata, no raw content).
  const replace = (threadId, oldCall, oldResult, next) => {
    const index = items.findIndex((item) => item.threadId === threadId && item.callEntryId === oldCall);
    items[index] = {
      ...items[index],
      ...next,
      threadId,
      callEntryId: next.callEntryId,
      resultEntryId: next.resultEntryId,
    };
  };
  replace("rev", "rev-c-1", "rev-r-1", {
    callEntryId: "30023",
    resultEntryId: "30025",
    toolName: "tools",
    commandClass: "tools",
    capabilityClass: "field-notes-editorial",
    signalCode: "contract-unavailable",
    resultClass: "not-verified",
    isError: false,
  });
  replace("rev", "rev-c-2", "rev-r-2", {
    callEntryId: "30027",
    resultEntryId: "30029",
    toolName: "read",
    signalCode: "unknown",
    resultClass: "unavailable",
  });
  replace("rev", "rev-c-3", "rev-r-3", {
    callEntryId: "30031",
    resultEntryId: "30033",
    toolName: "bash",
    signalCode: "verified",
    resultClass: "verified",
    receiptRefs: [{
      arcId: "arc-000048",
      loopId: "loop-000001",
      turnId: "turn-000001",
      runId: "run-000001",
      checkId: "check-0001",
    }],
  });
  replace("dev", "dev-c-1", "dev-r-1", {
    callEntryId: "31220",
    resultEntryId: "31222",
    toolName: "vision",
    commandClass: "vision",
    signalCode: "ok",
    resultClass: "verified",
  });
  return { threads, items };
}

export function control48Input() {
  const { threads, items } = control48Aggregate();
  return semanticInput({
    threads,
    items,
    auditThreads: threads.map((thread) => emptyAuditThread(thread.id, thread.role)),
    capabilities: [{
      capabilityClass: "field-notes-editorial",
      role: "reviewer",
      availability: "active",
      discovery: "observed",
      stateDeclared: "active",
      catalogRows: 5,
      packageVersion: "0.1.0",
      runtimeBeforeRestore: "unavailable",
      runtimeAfterRestore: "observed",
      reasonCode: "missing-package-files-dangling-symlink",
      resultCode: "verified-4-of-4",
      evidenceEntryIds: ["30023", "30025", "30027", "30029", "30031", "30033"],
    }],
    nativeRecords: [{
      kind: "observations",
      arcId: "arc-000048",
      loopId: "loop-000001",
      turnId: "turn-000001",
      runId: "run-000001",
      checkId: "check-0001",
      outcome: "VERIFIED",
    }],
  });
}

// 11 known false literal exclusions + 3 source/handoff prose controls.
export function controlExclusionsInput() {
  const exclusionIds = [
    "28256", "28361", "28391", "28795", "29208", "29382",
    "29575", "29759", "30935", "30939", "30943",
  ];
  const items = exclusionIds.map((id) => pairItem({
    callEntryId: id,
    resultEntryId: `${id}-result`,
    toolName: "bash",
    transport: "CLI",
    scope: "source-only",
  }));
  for (const id of ["50180", "50190"]) {
    items.push(pairItem({
      callEntryId: id,
      resultEntryId: `${id}-result`,
      toolName: "write",
      transport: "CLI",
      scope: "source-only",
    }));
  }
  items.push(pairItem({
    callEntryId: "50408",
    resultEntryId: "50408-result",
    toolName: "write",
    transport: "CLI",
    scope: "handoff",
  }));
  return semanticInput({ items });
}

export function control44Pairs() {
  const items = genericPairs(89, { threadId: "44", role: "worker", toolName: "bash" });
  items[88] = {
    ...items[88],
    callEntryId: "27886",
    resultEntryId: "27898",
    toolName: "vision",
  };
  return semanticInput({
    threads: [{ id: "44", role: "worker" }],
    items,
    auditThreads: [emptyAuditThread("44", "worker")],
  });
}

export function control49Pairs() {
  const items = genericPairs(63, { threadId: "49", role: "worker", toolName: "bash" });
  return semanticInput({
    threads: [{ id: "49", role: "worker" }],
    items,
    auditThreads: [emptyAuditThread("49", "worker")],
  });
}

export function controlAuditPairInput() {
  const auditCall = {
    id: "1",
    kind: "pi.assistant",
    timestamp: 1000,
    durationMs: 100,
    stopReason: "toolUse",
    usage: {
      input: 10, output: 5, cacheRead: 2, cacheWrite: 1, reasoning: 3,
      totalTokens: 18, costTotal: 0.01, totalFromProvider: false,
    },
    toolCalls: [{ id: "call-1", name: "bash" }],
    error: false,
  };
  const auditResult = {
    id: "2",
    kind: "pi.tool-result",
    timestamp: 1100,
    durationMs: 50,
    toolCallId: "call-1",
    toolName: "bash",
    isError: false,
    nested: { present: true, complete: true, count: 2, okCount: 2, errorCount: 0 },
  };
  return semanticInput({
    threads: [{ id: "thread-1", role: "worker" }],
    auditThreads: [{
      id: "thread-1",
      role: "worker",
      entries: [auditCall, auditResult],
    }],
    items: [pairItem({
      callEntryId: "1",
      resultEntryId: "2",
      toolCallId: "call-1",
      toolName: "bash",
      transport: "CLI",
      scope: "ordinary",
      signalCode: "none",
      resultClass: "ok",
    })],
  });
}

export function controlDetailsVariants() {
  const cases = [
    { id: "complete", details: { present: true, complete: true, count: 253, okCount: 250, errorCount: 3 } },
    { id: "complete-clean", details: { present: true, complete: true, count: 20, okCount: 20, errorCount: 0 } },
    { id: "empty", details: { present: true, complete: true, count: 0, okCount: 0, errorCount: 0 } },
    { id: "incomplete", details: { present: true, complete: null, count: 10 } },
    { id: "ambiguous", details: { present: true, complete: true, count: 10, ambiguous: true } },
    { id: "malformed", details: { present: true, complete: true, count: 10, malformed: true } },
    { id: "absent", details: { present: false, complete: true, count: 0 } },
  ];
  const items = cases.map(({ id, details }) => pairItem({
    callEntryId: `call-${id}`,
    resultEntryId: `result-${id}`,
    toolName: "codemode",
    transport: "codemode",
    signalCode: "none",
    resultClass: "ok",
    details,
  }));
  return semanticInput({
    threads: [{ id: "thread-1", role: "worker" }],
    auditThreads: [emptyAuditThread("thread-1", "worker")],
    items,
  });
}

export function controlErrorPlaceholderInput() {
  const auditThread = {
    id: "thread-1",
    role: "worker",
    entries: [
      {
        id: "10",
        kind: "pi.assistant",
        timestamp: 1000,
        durationMs: 10,
        stopReason: "error",
        error: true,
        usage: {
          input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: null,
          totalTokens: 0, costTotal: 0, totalFromProvider: null,
        },
        toolCalls: [{ id: "call-err", name: "bash" }],
      },
      {
        id: "11",
        kind: "pi.tool-result",
        timestamp: 1100,
        durationMs: 5,
        toolCallId: "call-err",
        toolName: "bash",
        isError: false,
        nested: null,
      },
    ],
  };
  return semanticInput({
    threads: [{ id: "thread-1", role: "worker" }],
    auditThreads: [auditThread],
    items: [pairItem({
      callEntryId: "10",
      resultEntryId: "11",
      toolCallId: "call-err",
      toolName: "bash",
      transport: "CLI",
      scope: "ordinary",
      signalCode: "contract-unavailable",
      resultClass: "unknown",
      isError: false,
    })],
  });
}
