// Effect Schema definitions for the limited local semantic projection.
// Pure: effect only; no filesystem, Pi, SQLite, network or Arc Loop core.

import { Schema } from "effect";

export const SEMANTIC_INPUT_SCHEMA = "arc-loop-audit.semantic-input";
export const SEMANTIC_INPUT_VERSION = 1;
export const SEMANTIC_PAIRS_SCHEMA = "arc-loop-audit.semantic-pairs";
export const SEMANTIC_PAIRS_VERSION = 1;
export const SEMANTIC_FACTS_SCHEMA = "arc-loop-audit.semantic-facts";
export const SEMANTIC_FACTS_VERSION = 1;
export const SEMANTIC_RECOGNIZER_VERSION = "arc-loop-audit-semantics-v1";

export const STATES = Object.freeze([
  "observed",
  "partial",
  "not-observed",
  "unavailable",
  "unknown",
  "not-applicable",
  "unsupported",
]);
export const BASES = Object.freeze(["exact", "derived", "heuristic", "judgment"]);
export const KINDS = Object.freeze([
  "capability",
  "callsite",
  "pair",
  "availability",
  "discovery",
  "invocation",
  "signal",
  "action",
  "result",
  "non-use",
  "manual",
  "unknown",
]);
export const ROLES = Object.freeze(["main", "worker", "reviewer", "unknown"]);
export const SOURCE_KINDS = Object.freeze([
  "pi-roam-worker-snapshot",
  "pi-durable-store",
  "published-aggregate-control",
]);
export const TRANSPORTS = Object.freeze(["CLI", "MCP", "codemode", "nested", "direct", "unknown"]);
export const SCOPES = Object.freeze([
  "ordinary",
  "test",
  "help-schema",
  "fixture",
  "handoff",
  "source-only",
  "unknown",
]);
export const TOOL_CLASSES = Object.freeze([
  "bash",
  "read",
  "write",
  "edit",
  "codemode",
  "tools",
  "arc",
  "prepare",
  "vision",
  "memory",
  "history",
  "npm",
  "node",
  "git",
  "mcp",
  "other",
  "unknown",
]);
export const COMMAND_CLASSES = Object.freeze([
  "arc",
  "prepare",
  "tools",
  "vision",
  "memory",
  "history",
  "npm",
  "node",
  "git",
  "other",
  "unknown",
  "not-applicable",
]);
export const CAPABILITY_CLASSES = Object.freeze([
  "semver-change-guide",
  "isa-draft-guide",
  "isa-draft-review",
  "experience-guide",
  "harness-change-guide",
  "repeated-work-guide",
  "git-release-observation",
  "git-release-claim",
  "effect-file-diagnostics",
  "outcome-review",
  "harness-repetition-sensor",
  "comparison-sheet-draft",
  "notice-draft",
  "approved-variant-sensor",
  "decisions-sensor",
  "flags-sensor",
  "exclusion-sensor",
  "tooling-sensor",
  "field-notes-editorial",
  "portable-tool-contract",
  "other",
  "unknown",
]);
export const SIGNAL_CODES = Object.freeze([
  "contract-unavailable",
  "instrument-mismatch",
  "command-not-found",
  "verified",
  "refused",
  "error",
  "ok",
  "none",
  "unknown",
]);
export const RESULT_CLASSES = Object.freeze([
  "ok",
  "verified",
  "pass",
  "fail",
  "error",
  "not-verified",
  "refused",
  "unavailable",
  "unknown",
]);
export const AVAILABILITY_VALUES = Object.freeze([
  "shipped",
  "default",
  "config",
  "active",
  "executable",
  "unavailable",
  "unknown",
]);
export const DISCOVERY_VALUES = Object.freeze(["observed", "not-observed", "unknown"]);
export const LIMIT_CODES = Object.freeze([
  "no-full-ast",
  "args-truncated",
  "scope-limited",
  "truncation",
  "ambiguity",
  "causal-not-claimed",
  "historical-receipts-not-new-measurement",
  "active-not-executable",
  "keyword-not-classifier",
  "recognized-shape-only",
  "no-input-pairs",
  "no-details-metadata",
  "unknown-insufficient-evidence",
  "manual-external-not-derivable",
  "nested-completeness-unknown",
  "error-zero-placeholder",
  "source-only-not-executable",
  "handoff-not-invocation",
  "prose-not-invocation",
  "test-not-transfer",
  "fixture-not-transfer",
  "help-schema-not-invocation",
  "self-report-not-primary",
  "orphan-result",
  "unmatched-call",
  "nested-malformed",
  "nested-ambiguous",
  "partial-scope",
  "native-flag-not-result",
  "pair-outside-audit-view",
  "contradictory-result-unknown",
]);
export const ISSUE_CODES = Object.freeze([
  "INPUT_PAIRS_ABSENT",
  "AUDIT_THREAD_MISSING",
  "TOOL_RESULT_ORPHAN",
  "TOOL_CALL_UNMATCHED",
  "NESTED_AMBIGUOUS",
  "NESTED_MALFORMED",
  "NESTED_INCOMPLETE",
  "SIGNAL_UNKNOWN",
  "RESULT_UNKNOWN",
  "CAPABILITY_UNKNOWN",
  "MANUAL_EXTERNAL_UNKNOWN",
  "SCOPE_NOT_EXECUTABLE",
  "PAIR_DUPLICATE",
  "PAIR_OUTSIDE_AUDIT",
  "RAW_FIELD_REJECTED",
  "INVALID_SEMANTIC_INPUT",
  "INVALID_AUDIT_METADATA",
  "OUT_OF_SCOPE_THREAD",
  "INPUT_BOUNDS_EXCEEDED",
  "PRIVACY_UNSAFE_VALUE",
  "PRIVACY_FORBIDDEN_FIELD",
]);
export const MANUAL_PROXIES = Object.freeze([
  "manual-joins",
  "files-opened",
  "wrappers",
  "self-report-actions",
  "self-report-time-ms",
  "editor-bash-calls",
  "cells-null",
  "other",
  "unknown",
]);
export const MANUAL_METHODS = Object.freeze([
  "self-report",
  "derived-proxy",
  "external-measure",
  "unknown",
]);

const safeToken = (max = 64) =>
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxLength(max),
    Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/u),
  );
const safeId = () =>
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxLength(128),
    Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/u),
  );
const sha256Hex = () =>
  Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/u));
const revisionHex = () =>
  Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/u));
const intNonNegative = (max = Number.MAX_SAFE_INTEGER) =>
  Schema.Int.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(max));
const finiteNonNegative = () =>
  Schema.Finite.check(Schema.isGreaterThanOrEqualTo(0));
const literalList = (values) => Schema.Literals([...values]);

export const SafeIdSchema = safeId();
export const RoleSchema = literalList(ROLES);
export const BasisSchema = literalList(BASES);
export const StateSchema = literalList(STATES);
export const KindSchema = literalList(KINDS);
export const TransportSchema = literalList(TRANSPORTS);
export const ScopeSchema = literalList(SCOPES);
export const ToolClassSchema = literalList(TOOL_CLASSES);
export const CommandClassSchema = literalList(COMMAND_CLASSES);
export const CapabilityClassSchema = literalList(CAPABILITY_CLASSES);
export const SignalCodeSchema = literalList(SIGNAL_CODES);
export const ResultClassSchema = literalList(RESULT_CLASSES);
export const AvailabilityValueSchema = literalList(AVAILABILITY_VALUES);
export const DiscoveryValueSchema = literalList(DISCOVERY_VALUES);
export const LimitCodeSchema = literalList(LIMIT_CODES);
export const IssueCodeSchema = literalList(ISSUE_CODES);
export const ManualProxySchema = literalList(MANUAL_PROXIES);
export const ManualMethodSchema = literalList(MANUAL_METHODS);

export const EntryRangeSchema = Schema.Struct({
  from: intNonNegative(),
  to: intNonNegative(),
}).annotate({ identifier: "SemanticEntryRange" });

export const SourceSchema = Schema.Struct({
  datasetId: safeId(),
  sha256: sha256Hex(),
  sourceKind: literalList(SOURCE_KINDS),
  scope: Schema.Struct({
    threads: Schema.Array(
      Schema.Struct({
        id: safeId(),
        role: RoleSchema,
        entryRanges: Schema.optionalKey(
          Schema.Array(EntryRangeSchema).check(Schema.isMaxLength(32)),
        ),
      }),
    ).check(Schema.isMaxLength(16), Schema.isMinLength(1)),
    bounds: Schema.optionalKey(
      Schema.Struct({
        maxEvents: Schema.optionalKey(intNonNegative(20000)),
        maxEntriesPerThread: Schema.optionalKey(intNonNegative(100000)),
      }),
    ),
  }),
}).annotate({ identifier: "SemanticSource" });

// Producer-decoded metadata view. Strict allowlist of the public producer
// decoded-audit fields (0.2.3 through 0.3.1+ additive optional fields are
// optional here). Additive unknown fields are rejected, not silently ignored.
// Provenance caveat: Input A is caller-supplied producer-decoded metadata, not
// raw ATIF; this module validates its allowlisted shape/privacy but does not
// authenticate the producer origin or re-run ATIF decoding.
const NullableOptional = (schema) => Schema.optionalKey(Schema.NullOr(schema));
const AuditString = (max = 256) => Schema.String.check(Schema.isMaxLength(max));
const UsageView = Schema.Struct({
  input: NullableOptional(finiteNonNegative()),
  output: NullableOptional(finiteNonNegative()),
  cacheRead: NullableOptional(finiteNonNegative()),
  cacheWrite: NullableOptional(finiteNonNegative()),
  reasoning: NullableOptional(finiteNonNegative()),
  totalTokens: NullableOptional(finiteNonNegative()),
  costTotal: NullableOptional(finiteNonNegative()),
  totalFromProvider: NullableOptional(Schema.Boolean),
}).annotate({ identifier: "SemanticUsageView" });

const NestedView = Schema.Struct({
  present: Schema.Boolean,
  complete: Schema.NullOr(Schema.Boolean),
  count: intNonNegative(10000),
  okCount: NullableOptional(intNonNegative(10000)),
  errorCount: NullableOptional(intNonNegative(10000)),
  incompleteCallCount: NullableOptional(intNonNegative(10000)),
  unknownStatusCount: NullableOptional(intNonNegative(10000)),
  source: NullableOptional(AuditString(128)),
  ambiguous: NullableOptional(Schema.Boolean),
  malformed: NullableOptional(Schema.Boolean),
}).annotate({ identifier: "SemanticNestedView" });

const AuditEntryView = Schema.Struct({
  id: safeId(),
  kind: AuditString(64),
  timestamp: NullableOptional(finiteNonNegative()),
  durationMs: NullableOptional(finiteNonNegative()),
  stopReason: NullableOptional(AuditString(64)),
  error: NullableOptional(Schema.Boolean),
  toolCalls: NullableOptional(
    Schema.Array(
      Schema.Struct({ id: AuditString(128), name: AuditString(256) }),
    ).check(Schema.isMaxLength(64)),
  ),
  toolCallId: NullableOptional(AuditString(128)),
  toolName: NullableOptional(AuditString(256)),
  isError: NullableOptional(Schema.Boolean),
  nested: NullableOptional(NestedView),
  usage: NullableOptional(UsageView),
  authorKind: NullableOptional(AuditString(64)),
  authorMain: NullableOptional(Schema.Boolean),
  authorOutcome: NullableOptional(AuditString(64)),
  authorConversationId: NullableOptional(safeId()),
  sectionCount: NullableOptional(intNonNegative(10000)),
  toolsAdded: NullableOptional(Schema.Array(AuditString(256)).check(Schema.isMaxLength(64))),
  toolsRemoved: NullableOptional(Schema.Array(AuditString(256)).check(Schema.isMaxLength(64))),
  reason: NullableOptional(AuditString(64)),
  head: NullableOptional(AuditString(128)),
  hadHandoff: NullableOptional(Schema.Boolean),
}).annotate({ identifier: "SemanticAuditEntryView" });

const TaskView = Schema.Struct({
  id: safeId(),
  status: AuditString(64),
  startedAt: NullableOptional(finiteNonNegative()),
  endedAt: NullableOptional(finiteNonNegative()),
  abortRequested: NullableOptional(Schema.Boolean),
  background: NullableOptional(Schema.Boolean),
}).annotate({ identifier: "SemanticTaskView" });

const PhaseView = Schema.Struct({
  id: safeId(),
  sequence: intNonNegative(10000),
  inputEntryId: safeId(),
  startEntryId: safeId(),
  endEntryId: Schema.NullOr(safeId()),
  endStatus: AuditString(64),
  startTimestamp: Schema.NullOr(finiteNonNegative()),
  endTimestamp: Schema.NullOr(finiteNonNegative()),
  durationMs: Schema.NullOr(finiteNonNegative()),
  completeness: AuditString(64),
  method: AuditString(128),
  basis: AuditString(64),
}).annotate({ identifier: "SemanticPhaseView" });

const MetricView = Schema.Struct({
  id: AuditString(256),
  scope: Schema.Struct({
    type: AuditString(32),
    threadId: NullableOptional(safeId()),
    phaseId: NullableOptional(safeId()),
  }),
  metric: AuditString(128),
  state: AuditString(64),
  basis: AuditString(64),
  value: Schema.Json,
  coverage: NullableOptional(Schema.Struct({
    observed: Schema.NullOr(intNonNegative(1000000)),
    total: Schema.NullOr(intNonNegative(1000000)),
  })),
  address: Schema.Struct({
    sourceKind: AuditString(64),
    sourceId: AuditString(128),
    threadId: NullableOptional(safeId()),
    phaseId: NullableOptional(safeId()),
    entryId: NullableOptional(safeId()),
    field: NullableOptional(AuditString(256)),
  }),
  method: AuditString(128),
}).annotate({ identifier: "SemanticMetricView" });

const WindowDomainView = Schema.Struct({
  after: Schema.NullOr(AuditString(128)),
  upTo: Schema.NullOr(AuditString(128)),
  firstId: Schema.NullOr(AuditString(128)),
  lastId: Schema.NullOr(AuditString(128)),
  count: intNonNegative(1000000),
  hasMore: Schema.Boolean,
  complete: Schema.Boolean,
  nextAfter: Schema.NullOr(AuditString(128)),
  observed: intNonNegative(1000000),
  rangeComplete: Schema.Boolean,
  threadComplete: Schema.Boolean,
  total: Schema.NullOr(intNonNegative(1000000)),
  missing: Schema.NullOr(intNonNegative(1000000)),
  missingReason: AuditString(64),
}).annotate({ identifier: "SemanticWindowDomainView" });

const LedgerView = Schema.Struct({
  present: Schema.Boolean,
  timeKnown: Schema.Boolean,
  comparableToEntries: Schema.Boolean,
  modelUsages: Schema.Array(UsageView),
  toolUsages: Schema.Array(UsageView),
}).annotate({ identifier: "SemanticLedgerView" });

const AuditThreadView = Schema.Struct({
  id: safeId(),
  role: NullableOptional(AuditString(64)),
  parentId: NullableOptional(Schema.NullOr(safeId())),
  ownerConversationId: NullableOptional(Schema.NullOr(safeId())),
  present: NullableOptional(Schema.Boolean),
  completeness: NullableOptional(AuditString(64)),
  truncation: NullableOptional(Schema.Struct({
    entries: Schema.Boolean,
    entriesFields: Schema.Boolean,
    unknownKind: Schema.Boolean,
    tasks: Schema.Boolean,
    tasksFields: NullableOptional(Schema.Boolean),
    ledger: Schema.Boolean,
  })),
  window: NullableOptional(Schema.Struct({
    entries: WindowDomainView,
    tasks: WindowDomainView,
    ledger: Schema.Struct({ included: Schema.Boolean }),
  })),
  phases: Schema.optionalKey(Schema.Array(PhaseView).check(Schema.isMaxLength(64))),
  inputPhases: NullableOptional(Schema.Array(PhaseView).check(Schema.isMaxLength(64))),
  metrics: Schema.optionalKey(Schema.Array(MetricView)),
  entries: Schema.Array(AuditEntryView).check(Schema.isMaxLength(500)),
  tasks: Schema.optionalKey(Schema.Array(TaskView).check(Schema.isMaxLength(512))),
  ledger: NullableOptional(LedgerView),
}).annotate({ identifier: "SemanticAuditThreadView" });

export const AuditViewSchema = Schema.Struct({
  formatVersion: Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(0))),
  status: Schema.optionalKey(AuditString(32)),
  issues: Schema.optionalKey(Schema.Array(Schema.Struct({ code: AuditString(128) }))),
  source: Schema.optionalKey(Schema.Struct({
    kind: AuditString(128),
    inputFormatVersion: NullableOptional(AuditString(128)),
    storeSchemaVersion: NullableOptional(Schema.Union([AuditString(64), finiteNonNegative()])),
    completeness: NullableOptional(AuditString(64)),
    inputSha256: NullableOptional(AuditString(128)),
  })),
  bounds: Schema.optionalKey(Schema.Struct({
    maxThreads: intNonNegative(16),
    maxEntriesPerThread: intNonNegative(500),
    maxTasksPerThread: intNonNegative(512),
    maxPhasesPerThread: intNonNegative(64),
  })),
  metrics: Schema.optionalKey(Schema.Array(MetricView)),
  paging: NullableOptional(Schema.Struct({
    version: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
    sourceId: Schema.NullOr(AuditString(128)),
    continuation: Schema.NullOr(Schema.String.check(Schema.isMaxLength(60000))),
    complete: Schema.Boolean,
    ledgerPolicy: AuditString(64),
  })),
  threads: Schema.Array(AuditThreadView).check(Schema.isMaxLength(16)),
}).annotate({ identifier: "SemanticAuditView" });

const DetailsSummarySchema = Schema.Struct({
  present: Schema.Boolean,
  complete: Schema.NullOr(Schema.Boolean),
  count: intNonNegative(10000),
  okCount: NullableOptional(intNonNegative(10000)),
  errorCount: NullableOptional(intNonNegative(10000)),
  incompleteCallCount: NullableOptional(intNonNegative(10000)),
  unknownStatusCount: NullableOptional(intNonNegative(10000)),
  source: NullableOptional(safeToken(64)),
  ambiguous: NullableOptional(Schema.Boolean),
  malformed: NullableOptional(Schema.Boolean),
}).annotate({ identifier: "SemanticDetailsSummary" });

const ReceiptRefSchema = Schema.Struct({
  arcId: Schema.String.check(Schema.isPattern(/^arc-[0-9]{6}$/u)),
  loopId: Schema.String.check(Schema.isPattern(/^loop-[0-9]{6}$/u)),
  turnId: Schema.String.check(Schema.isPattern(/^turn-[0-9]{6}$/u)),
  runId: Schema.String.check(Schema.isPattern(/^run-[0-9]{6}$/u)),
  checkId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^check-[0-9]{4}$/u))),
}).annotate({ identifier: "SemanticReceiptRef" });

export const PairSchema = Schema.Struct({
  threadId: safeId(),
  role: RoleSchema,
  callEntryId: safeId(),
  resultEntryId: safeId(),
  toolCallId: NullableOptional(AuditString(128)),
  toolName: ToolClassSchema,
  transport: TransportSchema,
  scope: ScopeSchema,
  timestamp: NullableOptional(finiteNonNegative()),
  durationMs: NullableOptional(finiteNonNegative()),
  isError: NullableOptional(Schema.Boolean),
  signalCode: NullableOptional(SignalCodeSchema),
  resultClass: NullableOptional(ResultClassSchema),
  commandClass: NullableOptional(CommandClassSchema),
  capabilityClass: NullableOptional(CapabilityClassSchema),
  details: NullableOptional(DetailsSummarySchema),
  receiptRefs: NullableOptional(
    Schema.Array(ReceiptRefSchema).check(Schema.isMaxLength(16)),
  ),
}).annotate({ identifier: "SemanticPair" });

const RestoreStateSchema = literalList(["observed", "unavailable", "unknown"]);
export const CapabilityObservationSchema = Schema.Struct({
  capabilityClass: CapabilityClassSchema,
  role: Schema.optionalKey(RoleSchema),
  availability: AvailabilityValueSchema,
  discovery: DiscoveryValueSchema,
  manifestRevision: NullableOptional(revisionHex()),
  manifestBlobSha: NullableOptional(sha256Hex()),
  evidenceEntryIds: Schema.optionalKey(
    Schema.Array(safeId()).check(Schema.isMaxLength(32)),
  ),
  stateDeclared: NullableOptional(literalList(["active", "default", "optional", "unknown"])),
  catalogRows: NullableOptional(intNonNegative(1000)),
  packageVersion: NullableOptional(
    Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+\.[0-9]+(?:-[A-Za-z0-9.-]+)?$/u)),
  ),
  runtimeBeforeRestore: NullableOptional(RestoreStateSchema),
  runtimeAfterRestore: NullableOptional(RestoreStateSchema),
  reasonCode: NullableOptional(
    literalList([
      "missing-package-files-dangling-symlink",
      "absent-in-snapshot",
      "not-configured",
      "unknown",
    ]),
  ),
  resultCode: NullableOptional(literalList(["verified-4-of-4", "restored", "unknown"])),
}).annotate({ identifier: "SemanticCapabilityObservation" });

export const ManualObservationSchema = Schema.Struct({
  role: Schema.optionalKey(RoleSchema),
  proxy: ManualProxySchema,
  value: Schema.NullOr(finiteNonNegative()),
  method: ManualMethodSchema,
  basis: BasisSchema,
}).annotate({ identifier: "SemanticManualObservation" });

export const PairsEnvelopeSchema = Schema.Struct({
  schema: Schema.Literal(SEMANTIC_PAIRS_SCHEMA),
  schemaVersion: Schema.Literal(SEMANTIC_PAIRS_VERSION),
  recognizerVersion: safeToken(64),
  items: Schema.Array(PairSchema).check(Schema.isMaxLength(2000)),
  capabilities: Schema.optionalKey(
    Schema.Array(CapabilityObservationSchema).check(Schema.isMaxLength(256)),
  ),
  manualWork: Schema.optionalKey(
    Schema.Array(ManualObservationSchema).check(Schema.isMaxLength(128)),
  ),
}).annotate({ identifier: "SemanticPairsEnvelope" });

const NativeOutcomeSchema = literalList([
  "PASS",
  "FAIL",
  "INCONCLUSIVE",
  "BLOCKED",
  "NOT_RUN",
  "VERIFIED",
  "SATISFIED",
  "INCOMPLETE",
  "IN_PLAN",
  "reached",
  "open",
  "unknown",
]);
export const NativeRecordSchema = Schema.Struct({
  kind: literalList(["assignment", "observations", "result", "assessment"]),
  arcId: Schema.String.check(Schema.isPattern(/^arc-[0-9]{6}$/u)),
  loopId: Schema.String.check(Schema.isPattern(/^loop-[0-9]{6}$/u)),
  turnId: Schema.String.check(Schema.isPattern(/^turn-[0-9]{6}$/u)),
  runId: Schema.String.check(Schema.isPattern(/^run-[0-9]{6}$/u)),
  decisionId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^decision-[0-9]{6}$/u))),
  checkId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^check-[0-9]{4}$/u))),
  outcome: NullableOptional(NativeOutcomeSchema),
  status: NullableOptional(NativeOutcomeSchema),
  verdict: NullableOptional(literalList(["reached", "open", "unknown"])),
  sha256: NullableOptional(sha256Hex()),
  timestamp: NullableOptional(finiteNonNegative()),
}).annotate({ identifier: "SemanticNativeRecord" });

export const SemanticInputEnvelopeSchema = Schema.Struct({
  schema: Schema.Literal(SEMANTIC_INPUT_SCHEMA),
  schemaVersion: Schema.Literal(SEMANTIC_INPUT_VERSION),
  source: SourceSchema,
  audit: Schema.Json,
  nativeRecords: Schema.optionalKey(
    Schema.Array(NativeRecordSchema).check(Schema.isMaxLength(1000)),
  ),
  pairs: Schema.optionalKey(PairsEnvelopeSchema),
}).annotate({ identifier: "SemanticInput" });

const AddressSchema = Schema.Struct({
  sourceKind: literalList([
    "semantic-input",
    "snapshot",
    "atif-document",
    "native-record",
    "published-aggregate",
  ]),
  sourceId: safeId(),
  datasetSha256: Schema.optionalKey(sha256Hex()),
  threadId: Schema.optionalKey(safeId()),
  role: Schema.optionalKey(RoleSchema),
  phaseId: Schema.optionalKey(safeId()),
  callEntryId: Schema.optionalKey(safeId()),
  resultEntryId: Schema.optionalKey(safeId()),
  entryId: Schema.optionalKey(safeId()),
  arcId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^arc-[0-9]{6}$/u))),
  loopId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^loop-[0-9]{6}$/u))),
  turnId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^turn-[0-9]{6}$/u))),
  runId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^run-[0-9]{6}$/u))),
  checkId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^check-[0-9]{4}$/u))),
  decisionId: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^decision-[0-9]{6}$/u))),
  field: Schema.optionalKey(safeToken(96)),
}).annotate({ identifier: "SemanticAddress" });

const SubjectSchema = Schema.Struct({
  capabilityClass: Schema.optionalKey(CapabilityClassSchema),
  toolClass: Schema.optionalKey(ToolClassSchema),
  commandClass: Schema.optionalKey(CommandClassSchema),
  transport: Schema.optionalKey(TransportSchema),
  scope: Schema.optionalKey(ScopeSchema),
  role: Schema.optionalKey(RoleSchema),
}).annotate({ identifier: "SemanticSubject" });

const CountsValueSchema = Schema.Struct({
  count: Schema.optionalKey(intNonNegative(1000000)),
  ok: Schema.optionalKey(intNonNegative(1000000)),
  error: Schema.optionalKey(intNonNegative(1000000)),
  other: Schema.optionalKey(intNonNegative(1000000)),
}).annotate({ identifier: "SemanticCountsValue" });

const ValueSchema = Schema.Union(
  [
    Schema.Null,
    Schema.Boolean,
    finiteNonNegative(),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxLength(96),
      Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/u),
    ),
    CountsValueSchema,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SemanticValue" });

const CoverageSchema = Schema.Struct({
  observed: Schema.NullOr(intNonNegative(1000000)),
  total: Schema.NullOr(intNonNegative(1000000)),
}).annotate({ identifier: "SemanticCoverage" });

export const FactSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isMinLength(3),
    Schema.isMaxLength(160),
    Schema.isPattern(/^[a-z0-9][a-z0-9.:_-]{2,159}$/u),
  ),
  kind: KindSchema,
  subject: SubjectSchema,
  state: StateSchema,
  value: ValueSchema,
  basis: BasisSchema,
  coverage: Schema.NullOr(CoverageSchema),
  address: AddressSchema,
  method: safeToken(64),
  recognizerVersion: safeToken(64),
  limits: Schema.Array(LimitCodeSchema).check(Schema.isMaxLength(24), Schema.isUnique()),
  causality: Schema.Literal("not-claimed"),
}).annotate({ identifier: "SemanticFact" });

export const IssueSchema = Schema.Struct({
  code: IssueCodeSchema,
  address: Schema.optionalKey(AddressSchema),
}).annotate({ identifier: "SemanticIssue" });

export const SemanticFactsDocumentSchema = Schema.Struct({
  schema: Schema.Literal(SEMANTIC_FACTS_SCHEMA),
  schemaVersion: Schema.Literal(SEMANTIC_FACTS_VERSION),
  source: Schema.Struct({
    datasetId: safeId(),
    sha256: sha256Hex(),
    sourceKind: literalList(SOURCE_KINDS),
    scope: Schema.Struct({
      threads: Schema.Array(
        Schema.Struct({
          id: safeId(),
          role: RoleSchema,
          entryRanges: Schema.optionalKey(
            Schema.Array(EntryRangeSchema).check(Schema.isMaxLength(32)),
          ),
        }),
      ).check(Schema.isMaxLength(16)),
      bounds: Schema.optionalKey(
        Schema.Struct({
          maxEvents: Schema.optionalKey(intNonNegative(20000)),
          maxEntriesPerThread: Schema.optionalKey(intNonNegative(100000)),
        }),
      ),
    }),
    recognizerVersion: safeToken(64),
    pairsRecognizerVersion: Schema.optionalKey(safeToken(64)),
  }),
  // Both output arrays share the same 50000-element safety bound. A schema-max
  // audit view is at most 16 threads x 500 entries = 8000 result entries, so
  // Input B absence can require up to 8000 explicit RESULT_UNKNOWN issues plus
  // per-pair/nested/signal/scope issues (each backed by facts); 256 truncated
  // legitimate schema-max threads. Keeping issues aligned with facts preserves
  // every explicit per-result issue whenever output facts fit, and overflow
  // still fails closed (INVALID_SEMANTIC_OUTPUT) rather than dropping issues.
  facts: Schema.Array(FactSchema).check(Schema.isMaxLength(50000)),
  issues: Schema.Array(IssueSchema).check(Schema.isMaxLength(50000)),
}).annotate({ identifier: "SemanticFactsDocument" });
