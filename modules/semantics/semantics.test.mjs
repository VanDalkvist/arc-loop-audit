import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { canonicalJson, decodeAtifAuditDocument } from "pi-durable-audit/schema";
import {
  buildSemanticFacts,
  decodeSemanticInput,
  validateSemanticFacts,
  validateSemanticInput,
  SemanticInputError,
  SEMANTIC_FACTS_SCHEMA,
  SEMANTIC_FACTS_VERSION,
  SEMANTIC_INPUT_SCHEMA,
  SEMANTIC_INPUT_VERSION,
  SEMANTIC_RECOGNIZER_VERSION,
  semanticInputJsonSchema,
  semanticFactsJsonSchema,
} from "./index.mjs";
import {
  SYNTHETIC_SHA256,
  semanticInput,
  pairItem,
  genericPairs,
  emptyAuditThread,
  control48Input,
  control48Aggregate,
  controlExclusionsInput,
  control44Pairs,
  control49Pairs,
  controlAuditPairInput,
  controlDetailsVariants,
  controlErrorPlaceholderInput,
} from "./fixtures/synthetic.mjs";

const sha = (value) => createHash("sha256").update(canonicalJson(value)).digest("hex");
const factsOf = (doc, predicate) => doc.facts.filter(predicate);
const addressesText = (doc) => JSON.stringify(doc);

test("public schema identifiers and operators are exported", () => {
  assert.equal(SEMANTIC_INPUT_SCHEMA, "arc-loop-audit.semantic-input");
  assert.equal(SEMANTIC_INPUT_VERSION, 1);
  assert.equal(SEMANTIC_FACTS_SCHEMA, "arc-loop-audit.semantic-facts");
  assert.equal(SEMANTIC_FACTS_VERSION, 1);
  assert.equal(SEMANTIC_RECOGNIZER_VERSION, "arc-loop-audit-semantics-v1");
  for (const schema of [semanticInputJsonSchema(), semanticFactsJsonSchema()]) {
    assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
    assert.ok(schema.type === "object" || schema.$ref);
  }
});

test("Input A exact metadata pairing produces invocation/callsite facts and keeps unknown explicit", () => {
  const input = semanticInput({
    threads: [{ id: "thread-1", role: "worker" }],
    auditThreads: [{
      id: "thread-1",
      role: "worker",
      entries: [
        {
          id: "1",
          kind: "pi.assistant",
          timestamp: 1000,
          durationMs: 100,
          stopReason: "toolUse",
          error: false,
          toolCalls: [{ id: "call-1", name: "bash" }],
        },
        {
          id: "2",
          kind: "pi.tool-result",
          timestamp: 1100,
          durationMs: 50,
          toolCallId: "call-1",
          toolName: "bash",
          isError: false,
          nested: { present: true, complete: true, count: 2, okCount: 2, errorCount: 0 },
        },
      ],
    }],
    pairsPresent: false,
  });
  const doc = buildSemanticFacts(input);
  assert.equal(validateSemanticFacts(doc).ok, true);
  assert.equal(doc.schema, SEMANTIC_FACTS_SCHEMA);
  assert.equal(doc.schemaVersion, SEMANTIC_FACTS_VERSION);
  assert.equal(doc.source.recognizerVersion, SEMANTIC_RECOGNIZER_VERSION);
  assert.equal(factsOf(doc, (f) => f.kind === "pair" && f.value === "matched").length, 1);
  assert.equal(factsOf(doc, (f) => f.kind === "invocation" && f.value === "performed").length, 1);
  const callsite = factsOf(doc, (f) => f.kind === "callsite")[0];
  assert.deepEqual(callsite.value, { count: 2, ok: 2, error: 0 });
  assert.equal(callsite.state, "observed");
  const signal = factsOf(doc, (f) => f.kind === "signal")[0];
  assert.equal(signal.state, "unavailable");
  assert.equal(signal.value, null);
  assert.ok(signal.limits.includes("no-input-pairs"));
  assert.ok(signal.limits.includes("keyword-not-classifier"));
  const result = factsOf(doc, (f) => f.kind === "result")[0];
  assert.equal(result.state, "unknown");
  assert.equal(result.value, null);
  assert.ok(result.limits.includes("native-flag-not-result"));
  assert.ok(doc.issues.some((issue) => issue.code === "INPUT_PAIRS_ABSENT"));
  const manual = factsOf(doc, (f) => f.kind === "manual")[0];
  assert.equal(manual.state, "unknown");
  assert.equal(manual.value, null);
  for (const fact of doc.facts) {
    assert.equal(fact.causality, "not-claimed");
    if (["not-observed", "unavailable", "unknown", "not-applicable", "unsupported"].includes(fact.state)) {
      assert.equal(fact.value, null);
    }
  }
});

test("orphan results and unmatched calls are explicit pair/invocation facts", () => {
  const input = semanticInput({
    threads: [{ id: "thread-1", role: "worker" }],
    auditThreads: [{
      id: "thread-1",
      role: "worker",
      entries: [
        {
          id: "1",
          kind: "pi.assistant",
          error: false,
          toolCalls: [{ id: "call-a", name: "bash" }],
        },
        {
          id: "2",
          kind: "pi.tool-result",
          toolCallId: "call-b",
          toolName: "read",
          isError: true,
        },
      ],
    }],
    pairsPresent: false,
  });
  const doc = buildSemanticFacts(input);
  assert.equal(factsOf(doc, (f) => f.kind === "invocation" && f.value === "performed").length, 0);
  assert.equal(factsOf(doc, (f) => f.kind === "invocation" && f.value === "attempted").length, 1);
  assert.equal(factsOf(doc, (f) => f.kind === "pair" && f.value === "orphan-result").length, 1);
  assert.ok(doc.issues.some((issue) => issue.code === "TOOL_CALL_UNMATCHED"));
  assert.ok(doc.issues.some((issue) => issue.code === "TOOL_RESULT_ORPHAN"));
});

test("48 aggregate control: 399 explicit callsites with role counts, e398/e399 and exclusions", () => {
  const doc = buildSemanticFacts(control48Input());
  assert.equal(validateSemanticFacts(doc).ok, true);
  const invocations = factsOf(doc, (f) => f.kind === "invocation" && f.value === "performed");
  assert.equal(invocations.length, 399);
  assert.equal(invocations.filter((f) => f.subject.role === "reviewer").length, 87);
  assert.equal(invocations.filter((f) => f.subject.role === "worker").length, 312);
  assert.equal(factsOf(doc, (f) => f.kind === "pair" && f.value === "matched").length, 399);

  const findPair = (call, result) => factsOf(doc, (f) => f.address.callEntryId === call && f.address.resultEntryId === result);
  const unavailable = findPair("30023", "30025");
  assert.ok(unavailable.some((f) => f.kind === "invocation" && f.value === "performed"));
  assert.ok(unavailable.some((f) => f.kind === "signal" && f.value === "contract-unavailable"));
  assert.ok(unavailable.some((f) => f.kind === "result" && f.value === "not-verified"));
  assert.equal(unavailable.some((f) => f.kind === "result" && f.value === "ok"), false);

  const recovery = findPair("30031", "30033");
  assert.ok(recovery.some((f) => f.kind === "result" && f.value === "verified" &&
    f.limits.includes("historical-receipts-not-new-measurement")));
  assert.ok(factsOf(doc, (f) => f.kind === "result" && f.method === "native-receipt-ref-v1" &&
    f.value === "referenced" && f.address.arcId === "arc-000048").length === 1);
  assert.ok(factsOf(doc, (f) => f.kind === "result" && f.method === "native-receipt-v1" &&
    f.value === "VERIFIED" && f.address.arcId === "arc-000048").length === 1);
  assert.ok(findPair("31220", "31222").some((f) => f.kind === "invocation" && f.value === "performed"));

  const availability = factsOf(doc, (f) => f.kind === "availability" && f.subject.capabilityClass === "field-notes-editorial");
  assert.ok(availability.some((f) => f.value === "active"));
  assert.ok(availability.some((f) => f.value === "unavailable" && f.limits.includes("active-not-executable")));
  assert.ok(availability.some((f) => f.value === "observed" && f.method === "runtime-result-v1"));
  assert.ok(availability.some((f) => f.value === 5 && f.method === "manifest-catalog-v1"));
  assert.equal(availability.some((f) => f.value === "executable"), false);
  const recoverySummary = factsOf(doc, (f) => f.kind === "result" && f.method === "recovery-receipt-v1");
  assert.ok(recoverySummary.some((f) => f.value === "verified-4-of-4" &&
    f.limits.includes("historical-receipts-not-new-measurement")));

  const actions = factsOf(doc, (f) => f.kind === "action");
  assert.ok(actions.length > 0);
  for (const action of actions) {
    assert.equal(action.value, "subsequent-observed");
    assert.equal(action.causality, "not-claimed");
    assert.ok(action.limits.includes("causal-not-claimed"));
  }
});

test("44 89/89 and 49 63/63 source pairs are retained independently of ATIF cap", () => {
  const doc44 = buildSemanticFacts(control44Pairs());
  assert.equal(factsOf(doc44, (f) => f.kind === "invocation" && f.value === "performed").length, 89);
  assert.ok(factsOf(doc44, (f) => f.address.callEntryId === "27886" && f.address.resultEntryId === "27898" &&
    f.kind === "invocation" && f.value === "performed").length === 1);
  const doc49 = buildSemanticFacts(control49Pairs());
  assert.equal(factsOf(doc49, (f) => f.kind === "invocation" && f.value === "performed").length, 63);
});

test("prose/source/handoff controls are not executable and never become invocation", () => {
  const doc = buildSemanticFacts(controlExclusionsInput());
  assert.equal(factsOf(doc, (f) => f.kind === "invocation").length, 0);
  const nonUse = factsOf(doc, (f) => f.kind === "non-use");
  assert.equal(nonUse.length, 14);
  for (const fact of nonUse) {
    assert.equal(fact.value, "not-executable");
    assert.ok(fact.limits.includes("prose-not-invocation"));
  }
  assert.ok(nonUse.some((f) => f.address.callEntryId === "50180" && f.limits.includes("source-only-not-executable")));
  assert.ok(nonUse.some((f) => f.address.callEntryId === "50408" && f.limits.includes("handoff-not-invocation")));
  assert.ok(doc.issues.some((issue) => issue.code === "SCOPE_NOT_EXECUTABLE"));
  assert.equal(factsOf(doc, (f) => f.kind === "non-use" && f.value === "0").length, 0);
});

test("details.calls metadata variants: observed zero, incomplete, ambiguous, malformed, absent", () => {
  const doc = buildSemanticFacts(controlDetailsVariants());
  const byCall = (id) => factsOf(doc, (f) => f.kind === "callsite" && f.address.callEntryId === `call-${id}`)[0];
  assert.deepEqual(byCall("complete").value, { count: 253, ok: 250, error: 3 });
  assert.equal(byCall("complete").state, "observed");
  assert.deepEqual(byCall("complete-clean").value, { count: 20, ok: 20, error: 0 });
  assert.deepEqual(byCall("empty").value, { count: 0, ok: 0, error: 0 });
  assert.equal(byCall("empty").state, "observed");
  assert.equal(byCall("incomplete").state, "partial");
  assert.ok(byCall("incomplete").limits.includes("nested-completeness-unknown"));
  assert.equal(byCall("ambiguous").state, "partial");
  assert.ok(byCall("ambiguous").limits.includes("nested-ambiguous"));
  assert.equal(byCall("malformed").state, "unknown");
  assert.equal(byCall("malformed").value, null);
  assert.ok(byCall("malformed").limits.includes("nested-malformed"));
  assert.equal(byCall("absent").state, "not-observed");
  assert.equal(byCall("absent").value, null);
  assert.ok(doc.issues.some((issue) => issue.code === "NESTED_INCOMPLETE"));
  assert.ok(doc.issues.some((issue) => issue.code === "NESTED_AMBIGUOUS"));
  assert.ok(doc.issues.some((issue) => issue.code === "NESTED_MALFORMED"));
});

test("keyword/error-placeholder controls: flight result unknown is never zero or success", () => {
  const doc = buildSemanticFacts(controlErrorPlaceholderInput());
  const signal = factsOf(doc, (f) => f.kind === "signal")[0];
  assert.equal(signal.state, "observed");
  assert.equal(signal.value, "contract-unavailable");
  assert.ok(signal.limits.includes("keyword-not-classifier"));
  const results = factsOf(doc, (f) => f.kind === "result");
  assert.equal(results.some((f) => f.state === "observed" && f.value === "ok"), false);
  assert.equal(results.some((f) => f.value === 0), false);
  assert.ok(results.some((f) => f.state === "unknown" && f.value === null &&
    f.limits.includes("error-zero-placeholder")));
});

test("manual work is explicit proxy/unknown and never inferred from session metadata", () => {
  const explicit = buildSemanticFacts(semanticInput({
    items: [pairItem({ signalCode: "none", resultClass: "ok" })],
    manualWork: [
      { role: "reviewer", proxy: "manual-joins", value: 4, method: "derived-proxy", basis: "derived" },
      { proxy: "self-report-actions", value: 79, method: "self-report", basis: "derived" },
      { proxy: "files-opened", value: null, method: "unknown", basis: "judgment" },
    ],
  }));
  const manual = factsOf(explicit, (f) => f.kind === "manual");
  assert.equal(manual.length, 3);
  assert.ok(manual.some((f) => f.value === 4 && f.method === "manual-proxy-v1"));
  assert.ok(manual.some((f) => f.value === 79 && f.limits.includes("self-report-not-primary")));
  assert.ok(manual.some((f) => f.state === "unknown" && f.value === null &&
    f.limits.includes("manual-external-not-derivable")));
  const absent = buildSemanticFacts(semanticInput({ items: [], pairsPresent: false }));
  const fallback = factsOf(absent, (f) => f.kind === "manual");
  assert.equal(fallback.length, 1);
  assert.equal(fallback[0].state, "unknown");
  assert.equal(fallback[0].value, null);
  assert.ok(absent.issues.some((issue) => issue.code === "MANUAL_EXTERNAL_UNKNOWN"));
});

test("policy/validation rejects raw/forged/extra/path/canary inputs without echo and drops raw fields", () => {
  const CANARY = "CANARY_SEMANTIC_SECRET_7f2a";
  const PATH = "/Users/example/private/secret.txt";
  const assertRejected = (input, code, forbidden = CANARY) => {
    const result = validateSemanticInput(input);
    assert.equal(result.ok, false);
    assert.ok(result.findings.length > 0);
    assert.ok(result.findings.every((finding) => typeof finding.code === "string"));
    assert.equal(JSON.stringify(result.findings).includes(forbidden), false);
    assert.throws(() => buildSemanticFacts(input), (error) => {
      assert.ok(error instanceof SemanticInputError);
      assert.equal(error.message.includes(forbidden), false);
      assert.equal(JSON.stringify(error.findings).includes(forbidden), false);
      return true;
    });
  };
  const valid = semanticInput({ items: [pairItem()] });
  assertRejected({ ...valid, extra: CANARY }, "INVALID_SEMANTIC_INPUT");
  assertRejected({ ...valid, source: { ...valid.source, extra: CANARY } }, "INVALID_SEMANTIC_INPUT");
  assertRejected({
    ...valid,
    pairs: { ...valid.pairs, items: [{ ...valid.pairs.items[0], reasoning: CANARY }] },
  }, "INVALID_SEMANTIC_INPUT");
  assertRejected({
    ...valid,
    nativeRecords: [{ kind: "result", arcId: "arc-000001", loopId: "loop-000001",
      turnId: "turn-000001", runId: "run-000001", extra: CANARY }],
  }, "INVALID_SEMANTIC_INPUT");
  assertRejected({
    ...valid,
    audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", content: CANARY }] }] },
  }, "RAW_FIELD_REJECTED");
  assertRejected({
    ...valid,
    audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", note: PATH }] }] },
  }, "RAW_FIELD_REJECTED", PATH);
  assertRejected({
    ...valid,
    audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", output: CANARY }] }] },
  }, "RAW_FIELD_REJECTED");
  // Numeric usage.output/reasoning and ledger usages are valid producer metadata.
  const numericUsage = semanticInput({
    items: [pairItem()],
    auditThreads: [{
      id: "thread-1",
      role: "worker",
      entries: [{
        id: "1",
        kind: "pi.assistant",
        usage: { input: 1, output: 2, cacheRead: 3, cacheWrite: 4, reasoning: 1,
          totalTokens: 10, costTotal: 0.1, totalFromProvider: false },
        toolCalls: [],
      }],
    }],
  });
  assert.equal(validateSemanticInput(numericUsage).ok, true);
  const doc = buildSemanticFacts(numericUsage);
  assert.equal(addressesText(doc).includes(CANARY), false);
  assert.equal(addressesText(doc).includes(PATH), false);
  assert.equal(JSON.stringify(doc).includes("CANARY"), false);
  // Unrecognized tool name from Input A is normalized to allowlist, not echoed.
  const MYSTERY_TOOL = "MYSTERY_XYZ";
  const rawTool = semanticInput({
    pairsPresent: false,
    auditThreads: [{
      id: "thread-1", role: "worker",
      entries: [
        { id: "1", kind: "pi.assistant", toolCalls: [{ id: "c1", name: MYSTERY_TOOL }] },
        { id: "2", kind: "pi.tool-result", toolCallId: "c1", toolName: MYSTERY_TOOL, isError: false },
      ],
    }],
  });
  const rawDoc = buildSemanticFacts(rawTool);
  assert.equal(JSON.stringify(rawDoc).includes(MYSTERY_TOOL), false);
  assert.ok(factsOf(rawDoc, (f) => f.kind === "invocation")[0].subject.toolClass === "other");
  // Forged output validation (including unsafe strings not start-anchored).
  assert.equal(validateSemanticFacts({ ...doc, extra: true }).ok, false);
  assert.equal(validateSemanticFacts({ ...doc, facts: [{ ...doc.facts[0], causality: "caused" }] }).ok, false);
  assert.equal(validateSemanticFacts({ ...doc, source: { ...doc.source, datasetId: "sk-live-ABCDEFGHIJKLMNOP123456" } }).ok, false);
  const forgedValue = structuredClone(doc);
  forgedValue.facts[0].value = "sk-live-ABCDEFGHIJKLMNOP123456";
  const forgedValueResult = validateSemanticFacts(forgedValue);
  assert.equal(forgedValueResult.ok, false);
  assert.equal(JSON.stringify(forgedValueResult.findings).includes("sk-live"), false);
});

test("strict recursive privacy scanner rejects guard probes everywhere without echo", () => {
  const valid = semanticInput({ items: [pairItem()] });
  const probes = [
    ["\.dataset-credential", { ...valid, source: { ...valid.source, datasetId: "sk-live-ABCDEFGHIJKLMNOP123456" } }, "sk-live-ABCDEFGHIJKLMNOP123456"],
    [".dataset-canary", { ...valid, source: { ...valid.source, datasetId: "CANARY_DATASET" } }, "CANARY_DATASET"],
    [".dataset-file", { ...valid, source: { ...valid.source, datasetId: "file:secret" } }, "file:secret"],
    [".thread-canary", { ...valid, source: { ...valid.source, scope: { threads: [{ id: "CANARY_THREAD", role: "worker" }] } } }, "CANARY_THREAD"],
    [".call-canary", { ...valid, pairs: { ...valid.pairs, items: [{ ...valid.pairs.items[0], callEntryId: "CANARY_CALL" }] } }, "CANARY_CALL"],
    [".audit-extra-content", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", Content: "CANARY_CONTENT" }] }] } }, "CANARY_CONTENT"],
    [".audit-extra-note", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", note: "hello" }] }] } }, "hello"],
    [".audit-extra-payload", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", PAYLOAD: "%2FUsers%2Fexample%2Fsecret" }] }] } }, "%2FUsers"],
    [".audit-lone-surrogate", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "\ud800" }] }] } }, "\ud800"],
    [".audit-line-sep", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "a\u2028b" }] }] } }, "\u2028"],
    [".audit-percent-path", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "%2FUsers%2Fexample%2Fsecret" }] }] } }, "%2FUsers"],
    [".audit-drive", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "C:\\secret" }] }] } }, "C:\\secret"],
    [".audit-uri", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "https://example.test/x" }] }] } }, "https://"],
    [".audit-traversal", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "../secret" }] }] } }, "../secret"],
    [".audit-bearer", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "Bearer abcdefgh123456" }] }] } }, "Bearer"],
    [".audit-jwt", { ...valid, audit: { threads: [{ id: "thread-1", entries: [{ id: "1", kind: "pi.user", authorKind: "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.x" }] }] } }, "eyJ"],
    [".pairs-extra-raw", { ...valid, pairs: { ...valid.pairs, items: [{ ...valid.pairs.items[0], Content: "CANARY_PAIR" }] } }, "CANARY_PAIR"],
    [".native-extra-raw", { ...valid, nativeRecords: [{ kind: "result", arcId: "arc-000001", loopId: "loop-000001", turnId: "turn-000001", runId: "run-000001", payload: "CANARY_NATIVE" }] }, "CANARY_NATIVE"],
  ];
  for (const [label, input, forbidden] of probes) {
    assert.equal(validateSemanticInput(input).ok, false, label);
    const result = validateSemanticInput(input);
    assert.equal(JSON.stringify(result.findings).includes(forbidden), false, label);
    assert.throws(() => buildSemanticFacts(input), (error) => {
      assert.ok(error instanceof SemanticInputError, label);
      assert.equal(error.message.includes(forbidden), false, label);
      assert.equal(JSON.stringify(error.findings).includes(forbidden), false, label);
      return true;
    }, label);
  }
  // Percent-encoded and nested unsafe strings in valid fields also fail closed.
  for (const unsafe of ["%252FUsers%252Fexample%252Fsecret", "..%2F..%2Fsecret", "file%3A%2F%2Fsecret", "%2525252FUsers%2525252Fsecret"]) {
    const input = semanticInput({ items: [pairItem()] });
    input.source.datasetId = unsafe;
    assert.equal(validateSemanticInput(input).ok, false, unsafe);
    assert.equal(JSON.stringify(validateSemanticInput(input).findings).includes("Users"), false, unsafe);
  }
});

test("error placeholder never becomes observed success when Input B claims ok/verified/pass", () => {
  for (const resultClass of ["ok", "verified", "pass"]) {
    const input = controlErrorPlaceholderInput();
    input.pairs.items[0].resultClass = resultClass;
    const doc = buildSemanticFacts(input);
    const result = factsOf(doc, (f) => f.kind === "result")[0];
    assert.equal(result.state, "unknown");
    assert.equal(result.value, null);
    assert.ok(result.limits.includes("error-zero-placeholder"));
    assert.ok(result.limits.includes("contradictory-result-unknown"));
    assert.equal(factsOf(doc, (f) => f.kind === "result" && f.state === "observed" && ["ok", "verified", "pass"].includes(f.value)).length, 0);
  }
});

test("duplicate pair identity keys are rejected independent of input order", () => {
  const first = pairItem({ callEntryId: "call-dup", resultEntryId: "result-dup", resultClass: "ok" });
  const second = { ...first, resultClass: "not-verified" };
  for (const items of [[first, second], [second, first]]) {
    const input = semanticInput({ items });
    const result = validateSemanticInput(input);
    assert.equal(result.ok, false);
    assert.equal(result.findings[0].code, "PAIR_DUPLICATE");
    assert.equal(JSON.stringify(result.findings).includes("call-dup"), false);
    assert.throws(() => buildSemanticFacts(input), (error) => {
      assert.ok(error instanceof SemanticInputError);
      assert.equal(error.code, "PAIR_DUPLICATE");
      return true;
    });
  }
});

test("paging continuation: only exact audit.paging.continuation with canonical safe JSON is accepted", () => {
  const encodeRaw = (text) => Buffer.from(text, "utf8").toString("base64url");
  const encodeCanonical = (value) => encodeRaw(canonicalJson(value));
  const validPayload = {
    v: 1,
    sourceId: "a".repeat(64),
    threads: [{
      id: "thread-1",
      entries: { after: "537", upTo: null, observed: 500, startedAtBeginning: true, complete: false },
      tasks: { after: null, upTo: null, observed: 512, startedAtBeginning: true, complete: false },
    }],
  };
  const validToken = encodeCanonical(validPayload);
  assert.ok(validToken.length > 256);
  const withPaging = (continuation, mutate) => {
    const input = semanticInput({ items: [pairItem()] });
    input.audit.paging = {
      version: 1,
      sourceId: "a".repeat(64),
      continuation,
      complete: continuation === null,
      ledgerPolicy: "once-first-page",
    };
    if (mutate) mutate(input);
    return input;
  };
  const accepted = withPaging(validToken);
  const acceptedResult = validateSemanticInput(accepted);
  assert.equal(acceptedResult.ok, true, JSON.stringify(acceptedResult.findings));
  const acceptedDoc = buildSemanticFacts(accepted);
  assert.equal(validateSemanticFacts(acceptedDoc).ok, true);
  assert.equal(JSON.stringify(acceptedDoc).includes(validToken), false);
  assert.equal(validateSemanticInput(withPaging(null)).ok, true);

  const rejected = [
    ["hidden-path-canary", encodeCanonical({ ...validPayload, x: "/Users/example/CANARY_HIDDEN" }), "CANARY_HIDDEN"],
    ["canary-token", encodeCanonical({ ...validPayload, x: "CANARY_VALUE" }), "CANARY_VALUE"],
    ["credential-token", encodeCanonical({ ...validPayload, x: "sk-live-ABCDEFGHIJKLMNOP123456" }), "sk-live"],
    ["password-token", encodeCanonical({ ...validPayload, x: "password=supersecret" }), "supersecret"],
    ["duplicate-keys", encodeRaw('{"v":1,"x":"safe","x":"/Users/example/secret"}'), "/Users"],
    ["whitespace-json", encodeRaw(JSON.stringify(validPayload, null, 2)), "sourceId"],
    ["unsorted-keys", encodeRaw('{"x":1,"v":1}'), "sourceId"],
    ["bom-json", encodeRaw("\uFEFF" + canonicalJson(validPayload)), "sourceId"],
    ["invalid-json", encodeRaw("{not json"), "not json"],
    ["padding", validToken + "=", validToken.slice(0, 20)],
    ["forbidden-nested-key", encodeCanonical({ ...validPayload, nested: { continuation: null } }), "continuation"],
    ["shared-output", encodeCanonical({ v: 1, output: "safe" }), "output"],
    ["shared-reasoning", encodeCanonical({ v: 1, reasoning: "safe" }), "reasoning"],
    ["shared-url", encodeCanonical({ v: 1, url: "safe" }), "url"],
    ["shared-uri", encodeCanonical({ v: 1, uri: "safe" }), "uri"],
    ["shared-metadata", encodeCanonical({ v: 1, metadata: "safe" }), "metadata"],
    ["shared-session", encodeCanonical({ v: 1, session: "safe" }), "session"],
    ["shared-sessions", encodeCanonical({ v: 1, sessions: [] }), "sessions"],
    ["shared-workdir", encodeCanonical({ v: 1, workdir: "safe" }), "workdir"],
    ["shared-stdin", encodeCanonical({ v: 1, stdin: "safe" }), "stdin"],
    ["shared-link", encodeCanonical({ v: 1, link: "safe" }), "link"],
    ["shared-links", encodeCanonical({ v: 1, links: [] }), "links"],
    ["shared-toolresult", encodeCanonical({ v: 1, toolResult: "safe" }), "toolResult"],
    ["shared-toolresults", encodeCanonical({ v: 1, toolResults: [] }), "toolResults"],
    ["shared-usage-output", encodeCanonical({ v: 1, usage: { output: 1 } }), "output"],
    ["shared-nested-output", encodeCanonical({ v: 1, nested: { output: "safe" } }), "output"],
  ];
  for (const [label, token, forbidden] of rejected) {
    const input = withPaging(token);
    const result = validateSemanticInput(input);
    assert.equal(result.ok, false, label);
    assert.equal(JSON.stringify(result.findings).includes(forbidden), false, label);
    assert.equal(JSON.stringify(result.findings).includes(token), false, label);
    assert.throws(() => buildSemanticFacts(input), (error) => {
      assert.ok(error instanceof SemanticInputError, label);
      assert.equal(error.message.includes(forbidden), false, label);
      assert.equal(JSON.stringify(error.findings).includes(token), false, label);
      return true;
    }, label);
  }
  // Noncanonical base64url encoding of the same bytes (unused low bits set).
  const canonicalEmpty = encodeRaw("{}");
  const nonCanonical = canonicalEmpty.slice(0, -1) + (canonicalEmpty.endsWith("0") ? "1" : "0");
  assert.notEqual(Buffer.from(nonCanonical, "base64url").toString("base64url"), nonCanonical);
  assert.equal(validateSemanticInput(withPaging(nonCanonical)).ok, false);
  // Continuation key under metric.value (Schema.Json) or other non-exact paths is forbidden.
  const metricValueContinuation = withPaging(validToken, (input) => {
    input.audit.threads[0].metrics = [{
      id: "thread:thread-1:probe",
      scope: { type: "thread", threadId: "thread-1" },
      metric: "probe",
      state: "observed",
      basis: "exact",
      value: { nested: { continuation: validToken } },
      coverage: { observed: 1, total: 1 },
      address: { sourceKind: "audit-document", sourceId: "thread-1", threadId: "thread-1", phaseId: null, entryId: null, field: "probe" },
      method: "probe-v1",
    }];
  });
  const metricResult = validateSemanticInput(metricValueContinuation);
  assert.equal(metricResult.ok, false);
  assert.equal(JSON.stringify(metricResult.findings).includes(validToken), false);
  // Valid continuation also works alongside an otherwise valid 0.3.1-shaped minimal audit.
  assert.equal(validateSemanticInput(withPaging(validToken)).ok, true);
});

test("scoped input boundaries: out-of-scope threads, bounds and missing audit threads", () => {
  const outOfScope = semanticInput({
    items: [pairItem({ threadId: "other" })],
  });
  const rejected = validateSemanticInput(outOfScope);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.findings[0].code, "OUT_OF_SCOPE_THREAD");
  assert.equal(JSON.stringify(rejected.findings).includes("other"), false);

  const overBound = semanticInput({
    sourceOverrides: { scope: { threads: [{ id: "thread-1", role: "worker" }], bounds: { maxEvents: 1 } } },
    items: genericPairs(2),
  });
  assert.equal(validateSemanticInput(overBound).findings[0].code, "INPUT_BOUNDS_EXCEEDED");

  const missingThread = semanticInput({
    threads: [{ id: "thread-1", role: "worker" }],
    pairsPresent: false,
  });
  // audit has thread-1; add a scoped thread absent from audit to check issue.
  const missing = structuredClone(missingThread);
  missing.source.scope.threads.push({ id: "thread-2", role: "worker" });
  const doc = buildSemanticFacts(missing);
  assert.ok(doc.issues.some((issue) => issue.code === "AUDIT_THREAD_MISSING"));
});

test("determinism: repeated and reordered inputs yield identical canonical output/hash", () => {
  const input = controlAuditPairInput();
  const a = buildSemanticFacts(input);
  const b = buildSemanticFacts(structuredClone(input));
  assert.equal(sha(a), sha(b));
  const reversed = structuredClone(input);
  reversed.pairs.items = [...reversed.pairs.items].reverse();
  assert.equal(sha(buildSemanticFacts(reversed)), sha(a));
  const big = control48Input();
  const bigA = buildSemanticFacts(big);
  const bigB = buildSemanticFacts(structuredClone(big));
  assert.equal(sha(bigA), sha(bigB));
  assert.equal(sha(bigA), sha(buildSemanticFacts({
    ...structuredClone(big),
    pairs: { ...big.pairs, items: [...big.pairs.items].reverse() },
  })));
  for (const fact of bigA.facts) {
    assert.match(fact.id, /^[a-z0-9][a-z0-9.:_-]{2,159}$/u);
    assert.equal(fact.causality, "not-claimed");
  }
});

test("ID fields reject whitespace consistently in validate and build without echo", () => {
  const assertInvalidConsistent = (input, forbidden) => {
    const result = validateSemanticInput(input);
    assert.equal(result.ok, false);
    const code = result.findings[0].code;
    assert.ok(typeof code === "string" && code.length > 0);
    assert.equal(JSON.stringify(result.findings).includes(forbidden), false);
    assert.throws(() => buildSemanticFacts(input), (error) => {
      assert.ok(error instanceof SemanticInputError);
      assert.equal(error.code, code);
      assert.equal(error.message.includes(forbidden), false);
      assert.equal(JSON.stringify(error.findings).includes(forbidden), false);
      return true;
    });
  };
  const badEntry = semanticInput({
    pairsPresent: false,
    auditThreads: [{
      id: "thread-1",
      role: "worker",
      entries: [
        { id: "private call note", kind: "pi.assistant", toolCalls: [{ id: "c1", name: "bash" }] },
        { id: "private result id", kind: "pi.tool-result", toolCallId: "c1", toolName: "bash", isError: false },
      ],
    }],
  });
  assertInvalidConsistent(badEntry, "private call note");
  assertInvalidConsistent(badEntry, "private result id");
  const badThread = semanticInput({
    pairsPresent: false,
    auditThreads: [{ id: "private thread", role: "worker", entries: [] }],
  });
  assertInvalidConsistent(badThread, "private thread");
  const badPair = semanticInput({
    items: [pairItem({ callEntryId: "private call", resultEntryId: "private result", toolCallId: "call 1" })],
  });
  assertInvalidConsistent(badPair, "private call");
  assertInvalidConsistent(badPair, "private result");
  // Pair toolCallId is printable producer metadata (spaces allowed) and is not echoed raw.
  const spacedPairToolCall = semanticInput({ items: [pairItem({ toolCallId: "call 1" })] });
  assert.equal(validateSemanticInput(spacedPairToolCall).ok, true);
  const spacedDoc = buildSemanticFacts(spacedPairToolCall);
  assert.equal(JSON.stringify(spacedDoc).includes("call 1"), false);
  // Tool names with spaces remain valid producer metadata and are normalized, not echoed.
  const validToolName = semanticInput({
    pairsPresent: false,
    auditThreads: [{
      id: "thread-1",
      role: "worker",
      entries: [
        { id: "1", kind: "pi.assistant", toolCalls: [{ id: "c1", name: "private widget name" }] },
        { id: "2", kind: "pi.tool-result", toolCallId: "c1", toolName: "private widget name", isError: false },
      ],
    }],
  });
  assert.equal(validateSemanticInput(validToolName).ok, true);
  const validDoc = buildSemanticFacts(validToolName);
  assert.equal(JSON.stringify(validDoc).includes("private widget name"), false);
  assert.equal(factsOf(validDoc, (f) => f.kind === "invocation")[0].subject.toolClass, "other");
});

test("schema-max valid producer fixture (500 entries, 288 tool results) preserves every explicit unknown issue", () => {
  const here = dirname(fileURLToPath(import.meta.url));
  // Producer 0.3.1 CLI output from a synthetic store (9 assistant entries x 32 tool calls = 288
  // matched results, 203 user entries; 500 entries total), stripped of 0.3.1-only
  // ownerConversationId/inputPhases so the same fixture decodes under both 0.2.3 and 0.3.1.
  const text = gunzipSync(readFileSync(join(here, "fixtures", "producer-031-schema-max.atif.gz"))).toString("utf8");
  const decoded = decodeAtifAuditDocument(text);
  assert.equal(decoded.ok, true, JSON.stringify(decoded.findings));
  const audit = decoded.document.audit;
  assert.equal(audit.threads.length, 1);
  const thread = audit.threads[0];
  assert.equal(thread.entries.length, 500);
  const resultEntries = thread.entries.filter((entry) => entry.kind === "pi.tool-result");
  assert.equal(resultEntries.length, 288);
  assert.equal(
    thread.entries
      .filter((entry) => entry.kind === "pi.assistant")
      .reduce((count, entry) => count + (entry.toolCalls?.length ?? 0), 0),
    288,
  );
  const input = {
    schema: SEMANTIC_INPUT_SCHEMA,
    schemaVersion: SEMANTIC_INPUT_VERSION,
    source: {
      datasetId: "synthetic-producer-031-schema-max",
      sha256: "d".repeat(64),
      sourceKind: "pi-durable-store",
      scope: {
        threads: [{ id: thread.id, role: thread.role }],
        bounds: { maxEntriesPerThread: 500 },
      },
    },
    audit,
  };
  const validation = validateSemanticInput(input);
  assert.equal(validation.ok, true, JSON.stringify(validation.findings));
  const doc = buildSemanticFacts(input);
  assert.equal(validateSemanticFacts(doc).ok, true);
  // One explicit unknown result fact and issue per matched result; no truncation/aggregation.
  const resultIssues = doc.issues.filter((issue) => issue.code === "RESULT_UNKNOWN");
  assert.equal(resultIssues.length, 288);
  const expectedResultIds = resultEntries.map((entry) => entry.id).sort();
  assert.deepEqual(
    resultIssues.map((issue) => issue.address.resultEntryId).sort(),
    expectedResultIds,
  );
  const resultFacts = factsOf(doc, (fact) => fact.kind === "result");
  assert.equal(resultFacts.length, 288);
  assert.deepEqual(
    resultFacts.map((fact) => fact.address.resultEntryId).sort(),
    expectedResultIds,
  );
  for (const fact of resultFacts) {
    assert.equal(fact.state, "unknown");
    assert.equal(fact.value, null);
    assert.ok(fact.limits.includes("no-input-pairs"));
  }
  assert.equal(doc.issues.filter((issue) => issue.code === "INPUT_PAIRS_ABSENT").length, 1);
  assert.equal(doc.issues.filter((issue) => issue.code === "MANUAL_EXTERNAL_UNKNOWN").length, 1);
  assert.equal(doc.issues.filter((issue) => issue.code === "TOOL_RESULT_ORPHAN").length, 0);
  assert.equal(doc.issues.filter((issue) => issue.code === "TOOL_CALL_UNMATCHED").length, 0);
  assert.equal(doc.issues.length, 290);
  assert.equal(doc.facts.length, 1441);
  assert.ok(doc.issues.length > 256);
  const repeated = buildSemanticFacts(structuredClone(input));
  assert.equal(sha(repeated), sha(doc));
  assert.equal(canonicalJson(repeated), canonicalJson(doc));
  assert.equal(JSON.stringify(doc).includes("call-1"), false);
});

// Fixture generated by exact pi-durable-audit 0.3.1 CLI from a synthetic store,
// then stripped of 0.3.1-only fields (ownerConversationId/inputPhases) so the
// same printable-ID/head control decodes and validates under both 0.2.3 and 0.3.1.
test("producer 0.2.3-compatible printable tool-call IDs and compaction head are accepted safely", () => {
  const here = dirname(fileURLToPath(import.meta.url));
  const text = readFileSync(join(here, "fixtures", "producer-031-printable.atif.txt"), "utf8");
  const decoded = decodeAtifAuditDocument(text);
  assert.equal(decoded.ok, true);
  const audit = decoded.document.audit;
  const thread = audit.threads[0];
  const assistant = thread.entries.find((entry) => entry.kind === "pi.assistant");
  const resultEntry = thread.entries.find((entry) => entry.kind === "pi.tool-result");
  const compaction = thread.entries.find((entry) => entry.kind === "pi.compaction");
  assert.equal(assistant.toolCalls[0].id, "call 1");
  assert.equal(resultEntry.toolCallId, "call 1");
  assert.equal(compaction.head, "head 1");
  const input = {
    schema: SEMANTIC_INPUT_SCHEMA,
    schemaVersion: 1,
    source: {
      datasetId: "synthetic-producer-031-printable",
      sha256: "c".repeat(64),
      sourceKind: "published-aggregate-control",
      scope: { threads: [{ id: thread.id, role: thread.role }] },
    },
    audit,
  };
  const validation = validateSemanticInput(input);
  assert.equal(validation.ok, true, JSON.stringify(validation.findings));
  const doc = buildSemanticFacts(input);
  assert.equal(validateSemanticFacts(doc).ok, true);
  const outText = JSON.stringify(doc);
  assert.equal(outText.includes("call 1"), false);
  assert.equal(outText.includes("head 1"), false);
  assert.equal(factsOf(doc, (f) => f.kind === "invocation" && f.value === "performed").length, 1);
});

test("decodeSemanticInput is safe and non-throwing on malformed values", () => {
  for (const value of [null, undefined, 1, "x", [], {}, { schema: SEMANTIC_INPUT_SCHEMA }]) {
    const result = decodeSemanticInput(value);
    assert.equal(result.ok, false);
    assert.ok(result.findings[0].code);
  }
  const valid = semanticInput({ items: [pairItem()] });
  const decoded = decodeSemanticInput(valid);
  assert.equal(decoded.ok, true);
  assert.equal(decoded.input.source.sha256, SYNTHETIC_SHA256);
});
