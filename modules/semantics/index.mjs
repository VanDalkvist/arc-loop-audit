// Arc Loop Audit · limited local semantic projection
//
// Pure deterministic leaf over explicitly supplied scoped safe metadata:
// Input A = decoded public producer audit metadata (pi-durable-audit/schema),
// Input B = optional owner/main-supplied normalized matched-pair envelope.
// No SQL, Pi, filesystem, network, database, paths, raw arguments/results/text,
// persistent log or collector. No product/report/sensor imports.

import { createHash } from "node:crypto";
import { Schema } from "effect";
import { canonicalJson } from "pi-durable-audit/schema";
import {
  AVAILABILITY_VALUES,
  BASES,
  CAPABILITY_CLASSES,
  COMMAND_CLASSES,
  ISSUE_CODES,
  KINDS,
  LIMIT_CODES,
  MANUAL_METHODS,
  MANUAL_PROXIES,
  RESULT_CLASSES,
  ROLES,
  SEMANTIC_FACTS_SCHEMA,
  SEMANTIC_FACTS_VERSION,
  SEMANTIC_INPUT_SCHEMA,
  SEMANTIC_INPUT_VERSION,
  SEMANTIC_PAIRS_SCHEMA,
  SEMANTIC_PAIRS_VERSION,
  SEMANTIC_RECOGNIZER_VERSION,
  SIGNAL_CODES,
  SOURCE_KINDS,
  SCOPES,
  STATES,
  TOOL_CLASSES,
  TRANSPORTS,
  AuditViewSchema,
  NativeRecordSchema,
  PairsEnvelopeSchema,
  SemanticFactsDocumentSchema,
  SemanticInputEnvelopeSchema,
} from "./schema.mjs";

export {
  AVAILABILITY_VALUES,
  BASES,
  CAPABILITY_CLASSES,
  COMMAND_CLASSES,
  ISSUE_CODES,
  KINDS,
  LIMIT_CODES,
  RESULT_CLASSES,
  ROLES,
  SEMANTIC_FACTS_SCHEMA,
  SEMANTIC_FACTS_VERSION,
  SEMANTIC_INPUT_SCHEMA,
  SEMANTIC_INPUT_VERSION,
  SEMANTIC_PAIRS_SCHEMA,
  SEMANTIC_PAIRS_VERSION,
  SEMANTIC_RECOGNIZER_VERSION,
  SIGNAL_CODES,
  SOURCE_KINDS,
  SCOPES,
  STATES,
  TOOL_CLASSES,
  TRANSPORTS,
};

const RECOGNIZER = Object.freeze({
  pair: "exact-pair-v1",
  callsite: "scoped-codemode-details-v1",
  signal: "scoped-context-signal-v1",
  result: "proven-result-v1",
  capability: "manifest-snapshot-v1",
  sequence: "scoped-sequence-v1",
  native: "native-receipt-v1",
  manual: "manual-proxy-v1",
  scope: "scope-classifier-v1",
});

const SCOPE_LIMITS = Object.freeze({
  "source-only": "source-only-not-executable",
  handoff: "handoff-not-invocation",
  test: "test-not-transfer",
  fixture: "fixture-not-transfer",
  "help-schema": "help-schema-not-invocation",
  unknown: "unknown-insufficient-evidence",
});
const NON_EXECUTABLE_SCOPES = new Set(["source-only", "handoff", "test", "fixture", "help-schema"]);

const FORBIDDEN_RAW_KEYS = new Set([
  "content",
  "contents",
  "text",
  "thinking",
  "summary",
  "summaries",
  "handoff",
  "handoffs",
  "arguments",
  "args",
  "details",
  "errorMessage",
  "errorText",
  "diagnostics",
  "prompt",
  "prompts",
  "path",
  "paths",
  "result",
  "results",
  "stdout",
  "stderr",
  "command",
  "commands",
  "cwd",
  "workingDirectory",
  "working_directory",
  "raw",
  "transcript",
  "transcripts",
  "messages",
  "subject",
  "errorDetail",
  "reasonText",
  "inputText",
  "outputText",
  "toolArguments",
  "toolOutput",
]);

const LOCAL_PATH_PATTERNS = [
  /\/Users\//u,
  /\/home\//u,
  /\/private\//u,
  /\/tmp\//u,
  /(?:^|\s)\/var\//u,
  /^file:/iu,
  /^[A-Za-z]:[\\/]/u,
  /\\\\[^\\\s]+\\/u,
  /^~(?:[\\/]|$)/u,
  /[\u0000-\u001f\u007f]/u,
];

export class SemanticInputError extends Error {
  constructor(code = "INVALID_SEMANTIC_INPUT", findings = [{ code }]) {
    super(code);
    this.name = "SemanticInputError";
    this.code = code;
    this.findings = findings;
  }
}

const sha256Hex = (text) => createHash("sha256").update(text).digest("hex");

const isPlain = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

const compact = (value) => {
  const out = {};
  for (const [key, entry] of Object.entries(value)) {
    if (entry !== undefined) out[key] = entry;
  }
  return out;
};

function hasUnsafeString(value) {
  if (typeof value !== "string") return false;
  return LOCAL_PATH_PATTERNS.some((pattern) => pattern.test(value));
}

function scanAuditRaw(value, inUsage = false) {
  if (value === null) return true;
  if (typeof value === "string") return !hasUnsafeString(value);
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "boolean") return true;
  if (Array.isArray(value)) return value.every((item) => scanAuditRaw(item, inUsage));
  if (!isPlain(value)) return false;
  for (const [key, entry] of Object.entries(value)) {
    if (FORBIDDEN_RAW_KEYS.has(key)) return false;
    if (key === "output" || key === "reasoning") {
      if (!inUsage) return false;
      if (!(entry === null || (typeof entry === "number" && Number.isFinite(entry)))) {
        return false;
      }
      continue;
    }
    if (key === "usage" || key === "modelUsages" || key === "toolUsages") {
      if (!(entry === null || isPlain(entry) || Array.isArray(entry))) return false;
      if (entry !== null && !scanAuditRaw(entry, true)) return false;
      continue;
    }
    if (!scanAuditRaw(entry, inUsage)) return false;
  }
  return true;
}

function decodeStrict(schema, value, options) {
  try {
    return { ok: true, value: Schema.decodeUnknownSync(schema, options)(value) };
  } catch {
    return { ok: false };
  }
}

function decodeSafe(schema, value, options) {
  try {
    return { ok: true, value: Schema.decodeUnknownSync(schema, options)(value) };
  } catch {
    return { ok: false };
  }
}

function pathSafeFailure(code, path) {
  return { ok: false, findings: [{ code, path }] };
}

export function decodeSemanticInput(input) {
  if (!isPlain(input)) return pathSafeFailure("INVALID_SEMANTIC_INPUT", "input");
  const envelope = decodeStrict(SemanticInputEnvelopeSchema, input, { onExcessProperty: "error" });
  if (!envelope.ok) return pathSafeFailure("INVALID_SEMANTIC_INPUT", "input");
  const { source, audit, nativeRecords, pairs } = envelope.value;

  if (!scanAuditRaw(audit)) return pathSafeFailure("RAW_FIELD_REJECTED", "audit");
  if (pairs !== undefined) {
    // Input B is already strictly typed; scan for local-path-like strings too.
    const pairsRaw = JSON.stringify(pairs);
    if (hasUnsafeString(pairsRaw)) return pathSafeFailure("RAW_FIELD_REJECTED", "pairs");
  }

  const auditView = decodeSafe(AuditViewSchema, audit, { onExcessProperty: "ignore" });
  if (!auditView.ok) return pathSafeFailure("INVALID_AUDIT_METADATA", "audit");

  const scopeIds = new Set(source.scope.threads.map((thread) => thread.id));
  for (const thread of auditView.value.threads) {
    if (!scopeIds.has(thread.id)) return pathSafeFailure("OUT_OF_SCOPE_THREAD", "audit");
  }
  if (pairs !== undefined) {
    for (const item of pairs.items) {
      if (!scopeIds.has(item.threadId)) return pathSafeFailure("OUT_OF_SCOPE_THREAD", "pairs");
    }
    const maxEvents = source.scope.bounds?.maxEvents;
    if (maxEvents !== undefined && pairs.items.length > maxEvents) {
      return pathSafeFailure("INPUT_BOUNDS_EXCEEDED", "pairs");
    }
  }

  return {
    ok: true,
    input: { source, nativeRecords: nativeRecords ?? [], pairs },
    audit: auditView.value,
  };
}

const toolClassOf = (raw) => {
  if (typeof raw !== "string" || raw.length === 0) return "unknown";
  const lower = raw.toLowerCase();
  if (TOOL_CLASSES.includes(lower) && lower !== "other" && lower !== "unknown") return lower;
  if (lower.includes("codemode")) return "codemode";
  if (lower.includes("bash") || lower.includes("shell")) return "bash";
  if (lower.includes("read")) return "read";
  if (lower.includes("write")) return "write";
  if (lower.includes("edit")) return "edit";
  if (lower.includes("tool")) return "tools";
  if (lower.includes("prepare")) return "prepare";
  if (lower.includes("vision")) return "vision";
  if (lower.includes("memory")) return "memory";
  if (lower.includes("history")) return "history";
  if (lower.includes("git")) return "git";
  if (lower.includes("npm")) return "npm";
  if (lower.includes("node")) return "node";
  if (lower.includes("arc")) return "arc";
  if (lower.includes("mcp")) return "mcp";
  return "other";
};

const numericCompare = (a, b) => {
  const an = /^\d+$/u.test(a) ? Number(a) : null;
  const bn = /^\d+$/u.test(b) ? Number(b) : null;
  if (an !== null && bn !== null && an !== bn) return an - bn;
  return a < b ? -1 : a > b ? 1 : 0;
};

function makeFactBuilder() {
  const facts = new Map();
  const issues = new Map();
  const addFact = ({
    kind,
    subject = {},
    state,
    value,
    basis,
    coverage = null,
    address,
    method,
    limits = [],
    discriminator = "",
  }) => {
    const cleanSubject = compact(subject);
    const cleanAddress = compact(address);
    const cleanLimits = [...new Set(limits)].sort();
    const key = canonicalJson({
      kind,
      subject: cleanSubject,
      state,
      value,
      basis,
      coverage,
      address: cleanAddress,
      method,
      limits: cleanLimits,
      discriminator,
    });
    const id = `${kind}:${sha256Hex(key).slice(0, 32)}`;
    if (!facts.has(id)) {
      facts.set(id, {
        id,
        kind,
        subject: cleanSubject,
        state,
        value,
        basis,
        coverage,
        address: cleanAddress,
        method,
        recognizerVersion: SEMANTIC_RECOGNIZER_VERSION,
        limits: cleanLimits,
        causality: "not-claimed",
      });
    }
  };
  const addIssue = (code, address) => {
    const cleanAddress = address === undefined ? undefined : compact(address);
    const key = `${code}:${cleanAddress === undefined ? "" : canonicalJson(cleanAddress)}`;
    if (!issues.has(key)) {
      issues.set(key, cleanAddress === undefined ? { code } : { code, address: cleanAddress });
    }
  };
  return { facts, issues, addFact, addIssue };
}

function pairAddress(source, pair, field) {
  return compact({
    sourceKind: "semantic-input",
    sourceId: source.datasetId,
    datasetSha256: source.sha256,
    threadId: pair.threadId,
    role: pair.role,
    callEntryId: pair.callEntryId,
    resultEntryId: pair.resultEntryId,
    field,
  });
}

function sourceAddress(source, field) {
  return compact({
    sourceKind: "semantic-input",
    sourceId: source.datasetId,
    datasetSha256: source.sha256,
    field,
  });
}

function nativeAddress(record, field) {
  return compact({
    sourceKind: "native-record",
    sourceId: `${record.arcId}:${record.loopId}:${record.turnId}:${record.runId}`,
    arcId: record.arcId,
    loopId: record.loopId,
    turnId: record.turnId,
    runId: record.runId,
    checkId: record.checkId,
    decisionId: record.decisionId,
    field,
  });
}

function capabilityAddress(source, observation, field, entryId) {
  return compact({
    sourceKind: "semantic-input",
    sourceId: source.datasetId,
    datasetSha256: source.sha256,
    role: observation.role,
    entryId,
    field: `capabilities.${field}`,
  });
}

const isErrorPlaceholder = (auditCall, auditResult) => {
  if (auditCall?.kind === "pi.assistant") {
    const usage = auditCall.usage;
    const zeroUsage =
      usage !== null &&
      usage !== undefined &&
      usage.totalTokens === 0 &&
      (usage.input ?? 0) === 0 &&
      (usage.output ?? 0) === 0 &&
      (usage.cacheRead ?? 0) === 0 &&
      (usage.cacheWrite ?? 0) === 0;
    if (zeroUsage && (auditCall.stopReason === "error" || auditCall.error === true)) return true;
  }
  return auditResult?.isError === true && auditResult?.kind === "pi.tool-result" &&
    auditResult?.toolName === null;
};

export function buildSemanticFacts(input) {
  const decoded = decodeSemanticInput(input);
  if (!decoded.ok) {
    const failure = decoded.findings[0];
    throw new SemanticInputError(failure.code, decoded.findings);
  }
  const { source, nativeRecords, pairs } = decoded.input;
  const audit = decoded.audit;
  const { facts, issues, addFact, addIssue } = makeFactBuilder();
  const hasPairs = pairs !== undefined;

  const scopeThreads = new Map(source.scope.threads.map((thread) => [thread.id, thread]));
  const auditThreads = new Map(audit.threads.map((thread) => [thread.id, thread]));
  for (const scoped of source.scope.threads) {
    if (!auditThreads.has(scoped.id)) {
      addIssue("AUDIT_THREAD_MISSING", sourceAddress(source, "scope.threads"));
    }
  }
  if (!hasPairs) addIssue("INPUT_PAIRS_ABSENT", sourceAddress(source, "pairs"));

  const roleForThread = (threadId) => {
    const auditRole = auditThreads.get(threadId)?.role;
    if (typeof auditRole === "string" && ROLES.includes(auditRole)) return auditRole;
    return scopeThreads.get(threadId)?.role ?? "unknown";
  };

  const pairRecords = new Map();
  const pairKey = (threadId, callEntryId, resultEntryId) =>
    `${threadId}\u0000${callEntryId}\u0000${resultEntryId}`;
  const entriesByThread = new Map();

  for (const thread of audit.threads) {
    const entryMap = new Map();
    for (const entry of thread.entries) entryMap.set(entry.id, entry);
    entriesByThread.set(thread.id, entryMap);

    const pendingCalls = new Map();
    const calls = [];
    for (const entry of thread.entries) {
      if (entry.kind !== "pi.assistant" || !Array.isArray(entry.toolCalls)) continue;
      for (const call of entry.toolCalls) {
        const record = {
          callEntryId: entry.id,
          toolCallId: call.id,
          toolNameRaw: call.name,
          callEntry: entry,
          matched: false,
        };
        calls.push(record);
        if (!pendingCalls.has(call.id)) pendingCalls.set(call.id, []);
        pendingCalls.get(call.id).push(record);
      }
    }
    for (const entry of thread.entries) {
      if (entry.kind !== "pi.tool-result") continue;
      const toolCallId = entry.toolCallId ?? null;
      const queue = toolCallId !== null ? pendingCalls.get(toolCallId) : undefined;
      const call = queue && queue.length > 0 ? queue.shift() : undefined;
      if (call === undefined) {
        addIssue("TOOL_RESULT_ORPHAN", pairAddress(source, {
          threadId: thread.id,
          role: roleForThread(thread.id),
          callEntryId: entry.id,
          resultEntryId: entry.id,
        }, "orphan-result"));
        addFact({
          kind: "pair",
          subject: { role: roleForThread(thread.id), toolClass: toolClassOf(entry.toolName), scope: "ordinary" },
          state: "observed",
          value: "orphan-result",
          basis: "exact",
          coverage: null,
          address: pairAddress(source, {
            threadId: thread.id,
            role: roleForThread(thread.id),
            callEntryId: entry.id,
            resultEntryId: entry.id,
          }, "pair"),
          method: RECOGNIZER.pair,
          limits: ["orphan-result", "no-input-pairs"].filter(() => !hasPairs).concat(hasPairs ? ["orphan-result"] : []),
          discriminator: "orphan",
        });
        continue;
      }
      call.matched = true;
      const key = pairKey(thread.id, call.callEntryId, entry.id);
      pairRecords.set(key, {
        threadId: thread.id,
        role: roleForThread(thread.id),
        callEntryId: call.callEntryId,
        resultEntryId: entry.id,
        toolCallId: toolCallId ?? undefined,
        toolClass: toolClassOf(call.toolNameRaw),
        transport: "unknown",
        scope: "ordinary",
        auditCall: call.callEntry,
        auditResult: entry,
        nested: entry.nested ?? null,
        isError: entry.isError ?? undefined,
        fromInputB: false,
        fromAudit: true,
        signalCode: undefined,
        resultClass: undefined,
        commandClass: undefined,
        capabilityClass: undefined,
        details: undefined,
        receiptRefs: [],
      });
    }
    for (const call of calls) {
      if (call.matched) continue;
      const address = pairAddress(source, {
        threadId: thread.id,
        role: roleForThread(thread.id),
        callEntryId: call.callEntryId,
        resultEntryId: call.callEntryId,
      }, "unmatched-call");
      addIssue("TOOL_CALL_UNMATCHED", address);
      addFact({
        kind: "invocation",
        subject: { role: roleForThread(thread.id), toolClass: toolClassOf(call.toolNameRaw), transport: "unknown", scope: "ordinary" },
        state: "observed",
        value: "attempted",
        basis: "exact",
        coverage: null,
        address,
        method: RECOGNIZER.pair,
        limits: ["unmatched-call", ...(!hasPairs ? ["no-input-pairs"] : [])],
        discriminator: "unmatched-call",
      });
    }
  }

  if (pairs !== undefined) {
    for (const item of pairs.items) {
      const key = pairKey(item.threadId, item.callEntryId, item.resultEntryId);
      const existing = pairRecords.get(key);
      if (existing !== undefined) {
        if (existing.fromInputB) {
          addIssue("PAIR_DUPLICATE", pairAddress(source, item, "pairs"));
          continue;
        }
        existing.fromInputB = true;
        existing.role = item.role;
        existing.toolCallId = item.toolCallId ?? existing.toolCallId;
        existing.toolClass = item.toolName;
        existing.transport = item.transport;
        existing.scope = item.scope;
        existing.timestamp = item.timestamp;
        existing.durationMs = item.durationMs;
        existing.isError = item.isError ?? existing.isError;
        existing.signalCode = item.signalCode;
        existing.resultClass = item.resultClass;
        existing.commandClass = item.commandClass;
        existing.capabilityClass = item.capabilityClass;
        existing.details = item.details;
        existing.receiptRefs = item.receiptRefs ?? [];
        continue;
      }
      const entryMap = entriesByThread.get(item.threadId);
      const auditCall = entryMap?.get(item.callEntryId);
      const auditResult = entryMap?.get(item.resultEntryId);
      pairRecords.set(key, {
        threadId: item.threadId,
        role: item.role,
        callEntryId: item.callEntryId,
        resultEntryId: item.resultEntryId,
        toolCallId: item.toolCallId ?? undefined,
        toolClass: item.toolName,
        transport: item.transport,
        scope: item.scope,
        timestamp: item.timestamp,
        durationMs: item.durationMs,
        auditCall,
        auditResult,
        nested: auditResult?.nested ?? null,
        isError: item.isError,
        fromInputB: true,
        fromAudit: auditCall !== undefined || auditResult !== undefined,
        signalCode: item.signalCode,
        resultClass: item.resultClass,
        commandClass: item.commandClass,
        capabilityClass: item.capabilityClass,
        details: item.details,
        receiptRefs: item.receiptRefs ?? [],
      });
    }
  }

  const orderedPairs = [...pairRecords.values()].sort((left, right) => {
    const byThread = left.threadId < right.threadId ? -1 : left.threadId > right.threadId ? 1 : 0;
    if (byThread !== 0) return byThread;
    const byCall = numericCompare(left.callEntryId, right.callEntryId);
    if (byCall !== 0) return byCall;
    return numericCompare(left.resultEntryId, right.resultEntryId);
  });

  const executableByThread = new Map();
  for (const pair of orderedPairs) {
    const baseSubject = compact({
      role: pair.role,
      toolClass: pair.toolClass,
      transport: pair.fromInputB ? pair.transport : "unknown",
      scope: pair.fromInputB ? pair.scope : "ordinary",
      commandClass: pair.commandClass,
      capabilityClass: pair.capabilityClass,
    });
    const pairLimit = pair.fromInputB && !pair.fromAudit ? ["pair-outside-audit-view"] : [];

    if (NON_EXECUTABLE_SCOPES.has(pair.scope)) {
      const scopeLimit = SCOPE_LIMITS[pair.scope];
      const address = pairAddress(source, pair, "scope");
      addIssue("SCOPE_NOT_EXECUTABLE", address);
      addFact({
        kind: "non-use",
        subject: baseSubject,
        state: "observed",
        value: "not-executable",
        basis: "exact",
        coverage: null,
        address,
        method: RECOGNIZER.scope,
        limits: [scopeLimit, "prose-not-invocation"].filter((code, index, all) => all.indexOf(code) === index),
      });
      continue;
    }

    if (!executableByThread.has(pair.threadId)) executableByThread.set(pair.threadId, []);
    executableByThread.get(pair.threadId).push(pair);

    addFact({
      kind: "pair",
      subject: baseSubject,
      state: "observed",
      value: "matched",
      basis: "exact",
      coverage: null,
      address: pairAddress(source, pair, "pair"),
      method: RECOGNIZER.pair,
      limits: pairLimit,
    });
    addFact({
      kind: "invocation",
      subject: baseSubject,
      state: "observed",
      value: "performed",
      basis: "exact",
      coverage: null,
      address: pairAddress(source, pair, "invocation"),
      method: RECOGNIZER.pair,
      limits: [...pairLimit, ...(pair.fromInputB ? [] : ["no-input-pairs"])],
    });

    // Signal fact: only from explicit Input B normalized signal code; Input A
    // alone yields unavailable, never a prose/keyword-inferred signal.
    if (!pair.fromInputB) {
      addFact({
        kind: "signal",
        subject: baseSubject,
        state: "unavailable",
        value: null,
        basis: "exact",
        coverage: null,
        address: pairAddress(source, pair, "signal"),
        method: RECOGNIZER.signal,
        limits: ["no-input-pairs", "keyword-not-classifier"],
      });
    } else if (pair.signalCode === undefined) {
      addFact({
        kind: "signal",
        subject: baseSubject,
        state: "unknown",
        value: null,
        basis: "heuristic",
        coverage: null,
        address: pairAddress(source, pair, "signal"),
        method: RECOGNIZER.signal,
        limits: ["unknown-insufficient-evidence", "keyword-not-classifier"],
      });
      addIssue("SIGNAL_UNKNOWN", pairAddress(source, pair, "signal"));
    } else if (pair.signalCode === null || pair.signalCode === "none") {
      addFact({
        kind: "signal",
        subject: baseSubject,
        state: "observed",
        value: "none",
        basis: "exact",
        coverage: null,
        address: pairAddress(source, pair, "signal"),
        method: RECOGNIZER.signal,
        limits: ["keyword-not-classifier"],
      });
    } else if (pair.signalCode === "unknown") {
      addFact({
        kind: "signal",
        subject: baseSubject,
        state: "unknown",
        value: null,
        basis: "heuristic",
        coverage: null,
        address: pairAddress(source, pair, "signal"),
        method: RECOGNIZER.signal,
        limits: ["unknown-insufficient-evidence", "keyword-not-classifier"],
      });
      addIssue("SIGNAL_UNKNOWN", pairAddress(source, pair, "signal"));
    } else {
      addFact({
        kind: "signal",
        subject: baseSubject,
        state: "observed",
        value: pair.signalCode,
        basis: "derived",
        coverage: null,
        address: pairAddress(source, pair, "signal"),
        method: RECOGNIZER.signal,
        limits: ["keyword-not-classifier"],
      });
    }

    // Proven result fact: normalized Input B result or explicit unknown.
    const placeholder = isErrorPlaceholder(pair.auditCall, pair.auditResult);
    if (!pair.fromInputB || pair.resultClass === undefined) {
      addFact({
        kind: "result",
        subject: baseSubject,
        state: "unknown",
        value: null,
        basis: "exact",
        coverage: null,
        address: pairAddress(source, pair, "result"),
        method: RECOGNIZER.result,
        limits: [
          ...(!pair.fromInputB ? ["no-input-pairs"] : []),
          "native-flag-not-result",
          ...(placeholder ? ["error-zero-placeholder"] : []),
        ],
      });
      if (!pair.fromInputB) addIssue("RESULT_UNKNOWN", pairAddress(source, pair, "result"));
    } else if (pair.resultClass === "unknown") {
      addFact({
        kind: "result",
        subject: baseSubject,
        state: "unknown",
        value: null,
        basis: "derived",
        coverage: null,
        address: pairAddress(source, pair, "result"),
        method: RECOGNIZER.result,
        limits: ["unknown-insufficient-evidence", ...(placeholder ? ["error-zero-placeholder"] : [])],
      });
      addIssue("RESULT_UNKNOWN", pairAddress(source, pair, "result"));
    } else {
      const verifiedLimits = [];
      if (pair.resultClass === "verified" || pair.receiptRefs.length > 0) {
        verifiedLimits.push("historical-receipts-not-new-measurement");
      }
      if (placeholder) verifiedLimits.push("error-zero-placeholder");
      addFact({
        kind: "result",
        subject: baseSubject,
        state: "observed",
        value: pair.resultClass,
        basis: "derived",
        coverage: null,
        address: pairAddress(source, pair, "result"),
        method: RECOGNIZER.result,
        limits: verifiedLimits,
      });
    }
    for (const ref of pair.receiptRefs) {
      addFact({
        kind: "result",
        subject: baseSubject,
        state: "observed",
        value: "referenced",
        basis: "exact",
        coverage: null,
        address: compact({
          sourceKind: "native-record",
          sourceId: `${ref.arcId}:${ref.loopId}:${ref.turnId}:${ref.runId}`,
          arcId: ref.arcId,
          loopId: ref.loopId,
          turnId: ref.turnId,
          runId: ref.runId,
          checkId: ref.checkId,
          field: "receiptRefs",
        }),
        method: "native-receipt-ref-v1",
        limits: ["historical-receipts-not-new-measurement"],
      });
    }

    // details.calls / nested structure is observable metadata, not business meaning.
    const details = pair.details ?? pair.nested ?? null;
    if (details === null) {
      addFact({
        kind: "callsite",
        subject: baseSubject,
        state: "not-observed",
        value: null,
        basis: "exact",
        coverage: null,
        address: pairAddress(source, pair, "details"),
        method: RECOGNIZER.callsite,
        limits: ["no-details-metadata", "recognized-shape-only"],
      });
    } else {
      const counts = compact({
        count: details.count,
        ok: details.okCount,
        error: details.errorCount,
      });
      if (details.present === false) {
        addFact({
          kind: "callsite",
          subject: baseSubject,
          state: "not-observed",
          value: null,
          basis: "exact",
          coverage: null,
          address: pairAddress(source, pair, "details"),
          method: RECOGNIZER.callsite,
          limits: ["recognized-shape-only"],
        });
      } else if (details.malformed === true) {
        addIssue("NESTED_MALFORMED", pairAddress(source, pair, "details"));
        addFact({
          kind: "callsite",
          subject: baseSubject,
          state: "unknown",
          value: null,
          basis: "heuristic",
          coverage: null,
          address: pairAddress(source, pair, "details"),
          method: RECOGNIZER.callsite,
          limits: ["nested-malformed", "recognized-shape-only"],
        });
      } else if (details.ambiguous === true) {
        addIssue("NESTED_AMBIGUOUS", pairAddress(source, pair, "details"));
        addFact({
          kind: "callsite",
          subject: baseSubject,
          state: "partial",
          value: counts,
          basis: "heuristic",
          coverage: compact({ observed: details.count, total: null }),
          address: pairAddress(source, pair, "details"),
          method: RECOGNIZER.callsite,
          limits: ["nested-ambiguous", "recognized-shape-only"],
        });
      } else if (details.complete !== true) {
        addIssue("NESTED_INCOMPLETE", pairAddress(source, pair, "details"));
        addFact({
          kind: "callsite",
          subject: baseSubject,
          state: "partial",
          value: counts,
          basis: "derived",
          coverage: compact({ observed: details.count, total: null }),
          address: pairAddress(source, pair, "details"),
          method: RECOGNIZER.callsite,
          limits: ["nested-completeness-unknown", "recognized-shape-only"],
        });
      } else {
        addFact({
          kind: "callsite",
          subject: baseSubject,
          state: "observed",
          value: counts,
          basis: "exact",
          coverage: compact({ observed: details.count, total: details.count }),
          address: pairAddress(source, pair, "details"),
          method: RECOGNIZER.callsite,
          limits: ["recognized-shape-only"],
        });
      }
    }

    if (pair.capabilityClass !== undefined && pair.capabilityClass !== null) {
      addFact({
        kind: "capability",
        subject: baseSubject,
        state: "observed",
        value: "invoked",
        basis: "derived",
        coverage: null,
        address: pairAddress(source, pair, "capability"),
        method: "scoped-pair-capability-v1",
        limits: ["scope-limited"],
      });
    }
  }

  // Subsequent observed actions: sequence only, explicitly no causality.
  for (const [threadId, threadPairs] of executableByThread.entries()) {
    for (let index = 1; index < threadPairs.length; index += 1) {
      const previous = threadPairs[index - 1];
      const current = threadPairs[index];
      if (previous.signalCode === undefined || previous.signalCode === null ||
          previous.signalCode === "none" || previous.signalCode === "unknown") continue;
      addFact({
        kind: "action",
        subject: compact({
          role: current.role,
          toolClass: current.toolClass,
          transport: current.fromInputB ? current.transport : "unknown",
          scope: current.fromInputB ? current.scope : "ordinary",
          commandClass: current.commandClass,
          capabilityClass: current.capabilityClass,
        }),
        state: "observed",
        value: "subsequent-observed",
        basis: "heuristic",
        coverage: null,
        address: pairAddress(source, current, "sequence"),
        method: RECOGNIZER.sequence,
        limits: ["causal-not-claimed"],
        discriminator: `${threadId}:${previous.callEntryId}:${current.callEntryId}`,
      });
    }
  }

  // R3/R5 capability observations (optional Input B envelope extension).
  if (pairs?.capabilities !== undefined) {
    for (const observation of pairs.capabilities) {
      const capability = observation.capabilityClass;
      const baseSubject = compact({ capabilityClass: capability, role: observation.role });
      const unknownAvailability = observation.availability === "unknown";
      const availabilityLimits = unknownAvailability
        ? ["unknown-insufficient-evidence"]
        : ["active-not-executable"];
      addFact({
        kind: "availability",
        subject: baseSubject,
        state: unknownAvailability ? "unknown" : "observed",
        value: unknownAvailability ? null : observation.availability,
        basis: "derived",
        coverage: null,
        address: capabilityAddress(source, observation, "availability"),
        method: RECOGNIZER.capability,
        limits: availabilityLimits,
        discriminator: capability,
      });
      const discoveryState =
        observation.discovery === "observed"
          ? "observed"
          : observation.discovery === "not-observed"
            ? "not-observed"
            : "unknown";
      addFact({
        kind: "discovery",
        subject: baseSubject,
        state: discoveryState,
        value: discoveryState === "observed" ? "observed" : null,
        basis: "derived",
        coverage: null,
        address: capabilityAddress(source, observation, "discovery"),
        method: "manifest-discovery-v1",
        limits: discoveryState === "unknown" ? ["unknown-insufficient-evidence"] : [],
        discriminator: capability,
      });
      if (observation.stateDeclared !== undefined && observation.stateDeclared !== null) {
        addFact({
          kind: "availability",
          subject: baseSubject,
          state: "observed",
          value: observation.stateDeclared,
          basis: "derived",
          coverage: null,
          address: capabilityAddress(source, observation, "stateDeclared"),
          method: RECOGNIZER.capability,
          limits: ["active-not-executable"],
          discriminator: `${capability}:stateDeclared`,
        });
      }
      if (observation.catalogRows !== undefined && observation.catalogRows !== null) {
        addFact({
          kind: "availability",
          subject: baseSubject,
          state: "observed",
          value: observation.catalogRows,
          basis: "derived",
          coverage: null,
          address: capabilityAddress(source, observation, "catalogRows"),
          method: "manifest-catalog-v1",
          limits: ["active-not-executable"],
          discriminator: `${capability}:catalogRows`,
        });
      }
      if (observation.packageVersion !== undefined && observation.packageVersion !== null) {
        addFact({
          kind: "capability",
          subject: baseSubject,
          state: "observed",
          value: observation.packageVersion,
          basis: "derived",
          coverage: null,
          address: capabilityAddress(source, observation, "packageVersion"),
          method: "manifest-package-v1",
          limits: ["scope-limited"],
          discriminator: `${capability}:packageVersion`,
        });
      }
      for (const [field, value] of [
        ["runtimeBeforeRestore", observation.runtimeBeforeRestore],
        ["runtimeAfterRestore", observation.runtimeAfterRestore],
      ]) {
        if (value === undefined || value === null) continue;
        const unknown = value === "unknown";
        addFact({
          kind: "availability",
          subject: baseSubject,
          state: unknown ? "unknown" : "observed",
          value: unknown ? null : value,
          basis: "exact",
          coverage: null,
          address: capabilityAddress(source, observation, field, observation.evidenceEntryIds?.[0]),
          method: "runtime-result-v1",
          limits: [
            ...(unknown ? ["unknown-insufficient-evidence"] : []),
            ...(field === "runtimeBeforeRestore" && value === "unavailable"
              ? ["active-not-executable"]
              : []),
          ],
          discriminator: `${capability}:${field}`,
        });
      }
      if (observation.resultCode !== undefined && observation.resultCode !== null) {
        const unknown = observation.resultCode === "unknown";
        addFact({
          kind: "result",
          subject: baseSubject,
          state: unknown ? "unknown" : "observed",
          value: unknown ? null : observation.resultCode,
          basis: "exact",
          coverage: null,
          address: capabilityAddress(source, observation, "resultCode"),
          method: "recovery-receipt-v1",
          limits: observation.resultCode === "verified-4-of-4"
            ? ["historical-receipts-not-new-measurement"]
            : [],
          discriminator: `${capability}:resultCode`,
        });
      }
    }
  }

  // R6 native Arc records: structured receipts only.
  for (const record of nativeRecords) {
    const field = record.outcome !== undefined && record.outcome !== null
      ? "outcome"
      : record.status !== undefined && record.status !== null
        ? "status"
        : record.verdict !== undefined && record.verdict !== null
          ? "verdict"
          : "record";
    const rawValue = field === "outcome" ? record.outcome : field === "status" ? record.status : field === "verdict" ? record.verdict : null;
    const unknown = rawValue === undefined || rawValue === null || rawValue === "unknown";
    addFact({
      kind: "result",
      subject: {},
      state: unknown ? "unknown" : "observed",
      value: unknown ? null : rawValue,
      basis: "exact",
      coverage: null,
      address: nativeAddress(record, field),
      method: RECOGNIZER.native,
      limits: unknown ? ["unknown-insufficient-evidence"] : [],
      discriminator: `${record.kind}:${field}`,
    });
  }

  // Manual work: never inferred from session metadata; explicit external/proxy
  // observations only, otherwise unknown (not 0).
  const manual = pairs?.manualWork;
  if (manual !== undefined && manual.length > 0) {
    for (const observation of manual) {
      const unknown = observation.value === null || observation.method === "unknown";
      const limits = ["manual-external-not-derivable"];
      if (observation.method === "self-report") limits.push("self-report-not-primary");
      addFact({
        kind: "manual",
        subject: compact({ role: observation.role }),
        state: unknown ? "unknown" : "observed",
        value: unknown ? null : observation.value,
        basis: observation.basis,
        coverage: null,
        address: sourceAddress(source, `manualWork.${observation.proxy}`),
        method: RECOGNIZER.manual,
        limits,
        discriminator: `${observation.proxy}:${observation.method}`,
      });
    }
  } else {
    addIssue("MANUAL_EXTERNAL_UNKNOWN", sourceAddress(source, "manualWork"));
    addFact({
      kind: "manual",
      subject: {},
      state: "unknown",
      value: null,
      basis: "judgment",
      coverage: null,
      address: sourceAddress(source, "manualWork"),
      method: RECOGNIZER.manual,
      limits: ["manual-external-not-derivable"],
      discriminator: "manual-default",
    });
  }

  const factsSorted = [...facts.values()].sort((left, right) =>
    left.id < right.id ? -1 : left.id > right.id ? 1 : 0,
  );
  const issueKey = (issue) => `${issue.code}:${issue.address === undefined ? "" : canonicalJson(issue.address)}`;
  const issuesSorted = [...issues.values()].sort((left, right) => {
    const a = issueKey(left);
    const b = issueKey(right);
    return a < b ? -1 : a > b ? 1 : 0;
  });

  const threads = [...source.scope.threads]
    .map((thread) => compact({
      id: thread.id,
      role: thread.role,
      entryRanges: thread.entryRanges === undefined
        ? undefined
        : [...thread.entryRanges]
            .map((range) => ({ from: range.from, to: range.to }))
            .sort((left, right) => left.from - right.from || left.to - right.to),
    }))
    .sort((left, right) => (left.id < right.id ? -1 : left.id > right.id ? 1 : 0));

  const document = {
    schema: SEMANTIC_FACTS_SCHEMA,
    schemaVersion: SEMANTIC_FACTS_VERSION,
    source: compact({
      datasetId: source.datasetId,
      sha256: source.sha256,
      sourceKind: source.sourceKind,
      scope: compact({
        threads,
        bounds: source.scope.bounds === undefined
          ? undefined
          : compact({
              maxEvents: source.scope.bounds.maxEvents,
              maxEntriesPerThread: source.scope.bounds.maxEntriesPerThread,
            }),
      }),
      recognizerVersion: SEMANTIC_RECOGNIZER_VERSION,
      pairsRecognizerVersion: hasPairs ? pairs.recognizerVersion : undefined,
    }),
    facts: factsSorted,
    issues: issuesSorted,
  };

  const output = decodeSafe(SemanticFactsDocumentSchema, document, { onExcessProperty: "error" });
  if (!output.ok) throw new SemanticInputError("INVALID_SEMANTIC_OUTPUT");
  if (hasUnsafeString(JSON.stringify(output.value))) {
    // Defensive: output is built only from allowlists/safe IDs, so this must
    // never happen; fail closed without echoing the value.
    throw new SemanticInputError("RAW_FIELD_REJECTED");
  }
  return output.value;
}

export function validateSemanticFacts(document) {
  if (!isPlain(document)) return { ok: false, findings: [{ code: "INVALID_SEMANTIC_FACTS", path: "document" }] };
  const decoded = decodeStrict(SemanticFactsDocumentSchema, document, { onExcessProperty: "error" });
  if (!decoded.ok) return { ok: false, findings: [{ code: "INVALID_SEMANTIC_FACTS", path: "document" }] };
  return { ok: true };
}

export function validateSemanticInput(input) {
  const decoded = decodeSemanticInput(input);
  return decoded.ok
    ? { ok: true }
    : { ok: false, findings: decoded.findings };
}

// Re-exported schema artifact builders for consumer/documentation tests.
export function semanticInputJsonSchema() {
  const doc = Schema.toJsonSchemaDocument(SemanticInputEnvelopeSchema, { onExcessProperty: "error" });
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    ...doc.schema,
    ...(Object.keys(doc.definitions).length > 0 ? { $defs: doc.definitions } : {}),
  };
}

export function semanticFactsJsonSchema() {
  const doc = Schema.toJsonSchemaDocument(SemanticFactsDocumentSchema, { onExcessProperty: "error" });
  return {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    ...doc.schema,
    ...(Object.keys(doc.definitions).length > 0 ? { $defs: doc.definitions } : {}),
  };
}
