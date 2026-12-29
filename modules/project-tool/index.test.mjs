import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  ATIF_SCHEMA_VERSION,
  decodeAtifAuditDocument,
} from "pi-durable-audit/schema";
import {
  MAX_ATIF_INPUT_LENGTH,
  SENSOR_RESULT_SCHEMA,
  SENSOR_RESULT_SCHEMA_VERSION,
  TOOL_ID,
  TOOL_INPUT_SCHEMA,
  AtifSensorError,
  auditAtif,
} from "./index.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (path) => readFileSync(join(root, path), "utf8");
const positive = read("docs/research/2026-12-28/control-examples/atif/positive.atif.jsonl");
const negative = read("docs/research/2026-12-28/control-examples/atif/negative.atif.jsonl");
const producerPositive = read("docs/research/2026-12-28/control-examples/atif/producer-narrow.atif.jsonl");
const producerNegative = read("docs/research/2026-12-28/control-examples/atif/producer-narrow-negative.atif.jsonl");
const producerSystem = read("docs/research/2026-12-28/control-examples/atif/producer-narrow-system-section.atif.jsonl");
const reasoningNull = read("docs/research/2026-12-28/control-examples/atif/reasoning-null.atif.jsonl");
const producer031 = read("docs/research/2026-12-28/control-examples/atif/producer-narrow-031.atif.jsonl");
const producerPaged031 = read("docs/research/2026-12-28/control-examples/atif/producer-narrow-paged-031.atif.jsonl");
const producerSystem031 = read("docs/research/2026-12-28/control-examples/atif/producer-narrow-system-section-031.atif.jsonl");
const records = (text) => text.trimEnd().split("\n").map((line) => JSON.parse(line));
const serialize = (lines) => lines.map((line) => JSON.stringify(line)).join("\n") + "\n";

const expectError = (input, code) => {
  let caught;
  try {
    auditAtif(input);
  } catch (error) {
    caught = error;
  }
  assert.ok(caught instanceof AtifSensorError);
  assert.equal(caught.code, code);
  return caught;
};

test("manifest matches the Effect Schema input and new sensor identity", () => {
  const manifest = JSON.parse(read("tools.json"));
  assert.equal(manifest.tools.length, 2);
  const tool = manifest.tools.find((row) => row.id === "audit-atif");
  assert.equal(tool.id, "audit-atif");
  assert.equal(tool.role, "sensor");
  assert.equal(tool.execution, "computational");
  assert.equal(tool.entry, "./sensor");
  assert.equal(tool.export, "auditAtif");
  assert.deepEqual(tool.inputSchema, TOOL_INPUT_SCHEMA);
  assert.equal(tool.inputSchema.additionalProperties, false);
  assert.deepEqual(Object.keys(tool.inputSchema.properties), ["atif"]);
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "path"));
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "target"));
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "sql"));
  assert.ok(!("measurement" in tool), "no local-file measurement/arc-check surface");
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.exports["./sensor"], "./modules/project-tool/index.mjs");
});

test("metadata-only ATIF positive control is strictly accepted and deterministic", () => {
  const first = auditAtif({ atif: positive }, { settings: { ignored: true }, projectDir: "/never/read" });
  const second = auditAtif({ atif: positive });
  assert.deepEqual(first, second);
  assert.equal(first.schema, SENSOR_RESULT_SCHEMA);
  assert.equal(first.schemaVersion, SENSOR_RESULT_SCHEMA_VERSION);
  assert.equal(first.tool, TOOL_ID);
  assert.equal(first.atifSchemaVersion, ATIF_SCHEMA_VERSION);
  assert.equal(first.extensionNamespace, ATIF_AUDIT_EXTENSION_NAMESPACE);
  assert.match(first.documentSha256, /^[a-f0-9]{64}$/);
  assert.equal(first.status, "ok");
  assert.equal(first.audit.formatVersion, 1);
  assert.equal(first.audit.threads.length, 1);
  assert.equal(first.audit.threads[0].id, "thread-1");
  assert.equal(first.audit.threads[0].entries.length, 2);
  assert.equal(first.audit.threads[0].entries[0].kind, "pi.harness.input");
  assert.equal(first.audit.threads[0].entries[1].kind, "pi.assistant");
  assert.equal(JSON.stringify(first).includes("CANARY"), false);
});

test("official ATIF negative control is rejected with safe finding codes", () => {
  const error = expectError({ atif: negative }, "INVALID_ATIF_DOCUMENT");
  const codes = error.findings.map((finding) => finding.code);
  assert.ok(codes.includes("non-contiguous-step-id"));
  assert.ok(codes.includes("non-inclusive-tokens"));
  assert.ok(codes.includes("schema-violation"));
  assert.ok(codes.includes("audit-extension-missing"));
  assert.equal(JSON.stringify(error.findings), JSON.stringify(error.findings));
  assert.equal(JSON.stringify(error).includes("CANARY"), false);
});

test("strict privacy policy rejects raw content, unexpected extensions and unsafe modifications without echo", () => {
  const canary = "CANARY_SECRET_PATH_/Users/private/value";
  const withContent = records(positive);
  withContent[3].step.content = [{ type: "text", text: canary }];
  let error = expectError({ atif: serialize(withContent) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [
    { code: "PRIVACY_FIELD_FORBIDDEN" },
    { code: "PRIVACY_UNSAFE_METADATA_VALUE" },
  ]);
  assert.equal(JSON.stringify(error).includes(canary), false);
  assert.equal(JSON.stringify(error).includes("/Users/"), false);

  const withArgs = records(positive);
  withArgs[2].step.actions = [
    { action_id: "call-1", name: "bash", arguments: { command: canary }, output: [{ type: "text", text: canary }] },
  ];
  error = expectError({ atif: serialize(withArgs) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [
    { code: "PRIVACY_FIELD_FORBIDDEN" },
    { code: "PRIVACY_UNSAFE_METADATA_VALUE" },
  ]);
  assert.equal(JSON.stringify(error).includes(canary), false);

  const withExtension = records(positive);
  withExtension[0].meta.extensions["com.example.private"] = { value: canary };
  error = expectError({ atif: serialize(withExtension) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [
    { code: "PRIVACY_EXTENSION_NAMESPACE" },
    { code: "PRIVACY_UNSAFE_METADATA_VALUE" },
  ]);
  assert.equal(JSON.stringify(error).includes("com.example.private"), false);

  const withModification = records(positive);
  withModification[2].step.modified_fields = {
    content: { redactions: [{ strategy: "masked", reason: "policy", code: "OTHER" }] },
  };
  error = expectError({ atif: serialize(withModification) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [{ code: "PRIVACY_MODIFIED_FIELDS" }]);

  const withSession = records(positive);
  withSession.splice(1, 0, { type: "session", session_id: "s1", session: {} });
  error = expectError({ atif: serialize(withSession) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [{ code: "UNALLOWED_RECORD_TYPE" }]);
});

test("strict inline input bounds reject paths, extra fields, malformed and oversized input", () => {
  expectError({ atif: positive, path: "/tmp/store.sqlite" }, "INVALID_ATIF_INPUT");
  expectError({ atif: positive, sql: "select * from entries" }, "INVALID_ATIF_INPUT");
  expectError({ atif: 12 }, "INVALID_ATIF_INPUT");
  expectError({ atif: "" }, "INVALID_ATIF_INPUT");
  expectError("not-an-object", "INVALID_ATIF_INPUT");
  expectError({ atif: "x".repeat(MAX_ATIF_INPUT_LENGTH + 1) }, "INVALID_ATIF_INPUT");
  const malformed = expectError({ atif: "{\"type\":\"meta\"\nnot-json\n" }, "INVALID_ATIF_DOCUMENT");
  assert.ok(malformed.findings.some((finding) => finding.code === "invalid-json"));
});

test("producer narrow ATIF positive/negative fixtures pass through the strict adapter", () => {
  const out = auditAtif({ atif: producerPositive });
  assert.equal(out.status, "ok");
  assert.equal(out.audit.threads.length, 1);
  assert.equal(out.audit.metrics.length, 44);
  const thread = out.audit.threads[0];
  assert.equal(thread.metrics.length, 125);
  assert.deepEqual(
    thread.phases.map((phase) => [phase.id, phase.sequence, phase.endStatus, phase.completeness]),
    [
      ["phase-1", 1, "final-stop", "complete"],
      ["phase-2", 2, "final-stop", "complete"],
    ],
  );
  assert.equal(thread.entries.length, 4);
  assert.match(out.documentSha256, /^[a-f0-9]{64}$/);

  const error = expectError({ atif: producerNegative }, "INVALID_ATIF_DOCUMENT");
  const codes = error.findings.map((finding) => finding.code);
  assert.ok(codes.includes("schema-violation"));
  assert.ok(codes.includes("non-inclusive-tokens"));
  assert.ok(codes.includes("non-contiguous-step-id"));
  assert.equal(JSON.stringify(error).includes("CANARY"), false);
});

test("strict extension/raw payload privacy rejects credentials and paths without echo", () => {
  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const probes = [
    (lines) => {
      const metrics = lines[0].meta.extensions[ns].metrics;
      metrics.find((metric) => metric.id === "total:cost.provenance").value =
        "sk-live-CANARY_METRIC_123456 /Users/example/CANARY";
    },
    (lines) => {
      lines[1].trajectory.extensions[ns].entries[0].id = "/Users/example/CANARY_ENTRY_PATH";
    },
    (lines) => {
      lines[1].trajectory.extensions[ns].entries[1].toolCalls = [
        { id: "sk-live-CANARY_TOOL_ID", name: "sk-live-CANARY_TOOL_NAME" },
      ];
    },
    (lines) => {
      lines[1].trajectory.agent.name = "sk-live-CANARY_AGENT_NAME";
    },
  ];
  for (const mutate of probes) {
    const lines = records(producerPositive);
    mutate(lines);
    const error = expectError({ atif: serialize(lines) }, "METADATA_ONLY_POLICY_VIOLATION");
    assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
    const text = JSON.stringify(error);
    assert.equal(text.includes("CANARY"), false);
    assert.equal(text.includes("/Users/"), false);
    assert.equal(text.includes("sk-live-"), false);
  }

  const rawCompaction = records(positive);
  rawCompaction[3].step.compaction = { summary: "CANARY_RAW_SUMMARY /Users/example/CANARY" };
  let error = expectError({ atif: serialize(rawCompaction) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_FIELD_FORBIDDEN"));
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
  assert.equal(JSON.stringify(error).includes("CANARY"), false);

  const rawModel = records(positive);
  rawModel[3].step.model = {
    name: "synthetic",
    provider: "synthetic",
    parameters: { prompt: "CANARY_RAW_PROMPT /Users/example/CANARY" },
  };
  error = expectError({ atif: serialize(rawModel) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_FIELD_FORBIDDEN"));
  assert.equal(JSON.stringify(error).includes("CANARY"), false);
});

test("guard path/credential probes are rejected; valid producer whitespace metadata is accepted", () => {
  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const badValues = [
    "Users/private/secret",
    "home/example/key",
    "etc/passwd",
    "tmp/foo",
    "file:/Users/x",
    "./secret",
    "sk-ant-api03-ABCDEFGHIJKLMNOP",
    "sk-ABCDEFGHIJKLMNOP",
    "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature",
  ];
  for (const value of badValues) {
    const lines = records(producerPositive);
    lines[0].meta.extensions[ns].metrics.find((metric) => metric.id === "total:cost.provenance").value =
      value;
    const metricError = expectError({ atif: serialize(lines) }, "METADATA_ONLY_POLICY_VIOLATION");
    assert.ok(metricError.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
    assert.equal(JSON.stringify(metricError).includes(value), false);

    const toolLines = records(producerPositive);
    toolLines[1].trajectory.extensions[ns].entries[1].toolCalls = [
      { id: "call-1", name: value },
    ];
    const toolError = expectError({ atif: serialize(toolLines) }, "METADATA_ONLY_POLICY_VIOLATION");
    assert.ok(toolError.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
    assert.equal(JSON.stringify(toolError).includes(value), false);
  }

  const whitespace = records(producerPositive);
  whitespace[1].trajectory.extensions[ns].entries[1].toolCalls = [{ id: "call-1", name: "my tool" }];
  const out = auditAtif({ atif: serialize(whitespace) });
  assert.equal(out.status, "ok");
  assert.equal(out.audit.threads[0].entries[1].toolCalls[0].name, "my tool");
});

test("credential boundaries, encoded probes and producer printable metadata match policy", () => {
  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const boundaryCredentials = [
    "thread:sk-ABCDEFGHIJKLMNOP",
    "phase:1:sk-ABCDEFGHIJKLMNOP",
    "total:sk-live-ABCDEFGHIJKLMNOP",
    "thread:sk-ant-api03-ABCDEFGHIJKLMNOP",
    "x(sk-ABCDEFGHIJKLMNOP)",
    "x=sk-ABCDEFGHIJKLMNOP",
    "x,sk-ABCDEFGHIJKLMNOP",
    "x;sk-ABCDEFGHIJKLMNOP",
    "[sk-ABCDEFGHIJKLMNOP]",
    "%73k-ABCDEFGHIJKLMNOP",
    "%2FUsers%2Fprivate",
  ];
  for (const value of boundaryCredentials) {
    const lines = records(producerPositive);
    lines[0].meta.extensions[ns].metrics.find((metric) => metric.id === "total:cost.provenance").value = value;
    const error = expectError({ atif: serialize(lines) }, "METADATA_ONLY_POLICY_VIOLATION");
    assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
    assert.equal(JSON.stringify(error).includes("sk-"), false);
  }

  for (const name of ["foo:bar", "100%", ".hidden", "server/tool", "my tool"]) {
    const lines = records(producerPositive);
    lines[1].trajectory.extensions[ns].entries[1].toolCalls = [{ id: "call 1", name }];
    const out = auditAtif({ atif: serialize(lines) });
    assert.equal(out.status, "ok");
    assert.equal(out.audit.threads[0].entries[1].toolCalls[0].name, name);
  }

  const withAction = records(positive);
  withAction[2].step.actions = [{ action_id: "call 1", type: "tool", name: "my tool" }];
  const actionOut = auditAtif({ atif: serialize(withAction) });
  assert.equal(actionOut.status, "ok");
});

test("schema-valid usage.reasoning null is accepted; wrong-field reasoning and strings fail closed", () => {
  const out = auditAtif({ atif: reasoningNull });
  assert.equal(out.status, "ok");
  const e2 = out.audit.threads[0].entries.find((entry) => entry.id === "e2");
  assert.equal(e2.usage.reasoning, null);
  assert.notEqual(e2.usage.reasoning, 0);
  assert.equal(out.audit.threads[0].ledger.modelUsages[0].reasoning, null);

  const wrongField = records(producerPositive);
  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  wrongField[0].meta.extensions[ns].metrics[0].value = { reasoning: 1 };
  let error = expectError({ atif: serialize(wrongField) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_FIELD_FORBIDDEN"));
  assert.equal(JSON.stringify(error).includes("reasoning"), false);

  const wrongOutput = records(producerPositive);
  wrongOutput[0].meta.extensions[ns].metrics[0].value = { output: 1 };
  error = expectError({ atif: serialize(wrongOutput) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_FIELD_FORBIDDEN"));
  assert.equal(JSON.stringify(error).includes("output"), false);

  const textReasoning = records(producerPositive);
  textReasoning[1].trajectory.extensions[ns].entries[1].usage.reasoning =
    "CANARY_REASONING /Users/example/secret";
  let caught;
  try {
    auditAtif({ atif: serialize(textReasoning) });
  } catch (failure) {
    caught = failure;
  }
  assert.ok(caught instanceof AtifSensorError);
  assert.ok(["INVALID_ATIF_DOCUMENT", "METADATA_ONLY_POLICY_VIOLATION"].includes(caught.code));
  assert.equal(JSON.stringify(caught).includes("CANARY_REASONING"), false);
  assert.equal(JSON.stringify(caught).includes("/Users/example/"), false);
});

test("producer 0.2.3 system fixture exposes only sectionCount and keeps path negatives", () => {
  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const out = auditAtif({ atif: producerSystem });
  assert.equal(out.status, "ok");
  const system = out.audit.threads[0].entries.find((entry) => entry.kind === "pi.system");
  assert.ok(system);
  assert.equal(system.sectionCount, 2);
  assert.equal(Object.hasOwn(system, "sectionKeys"), false);
  const serialized = JSON.stringify(out);
  assert.equal(serialized.includes("sectionKeys"), false);
  assert.equal(serialized.includes("PI_AUDIT_CANARY_SECTION"), false);
  assert.equal(serialized.includes("/Users/example/"), false);
  assert.equal(out.audit.threads[0].entries.length, 5);

  const injectedOld = records(producerSystem);
  const threadExt = injectedOld[1].trajectory.extensions[ns];
  const systemExt = threadExt.entries.find((entry) => entry.kind === "pi.system");
  systemExt.sectionKeys = ["/Users/example/CANARY_SECTION_PATH"];
  let caught;
  try {
    auditAtif({ atif: serialize(injectedOld) });
  } catch (error) {
    caught = error;
  }
  assert.ok(caught instanceof AtifSensorError);
  assert.ok(["INVALID_ATIF_DOCUMENT", "METADATA_ONLY_POLICY_VIOLATION"].includes(caught.code));
  assert.equal(JSON.stringify(caught).includes("CANARY_SECTION_PATH"), false);

  const injectedPath = records(producerSystem);
  const threadExtPath = injectedPath[1].trajectory.extensions[ns];
  const systemExtPath = threadExtPath.entries.find((entry) => entry.kind === "pi.system");
  systemExtPath.toolsAdded = ["/Users/example/CANARY_SECTION_PATH"];
  const error = expectError({ atif: serialize(injectedPath) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
  assert.equal(JSON.stringify(error).includes("CANARY_SECTION_PATH"), false);
});

test("nested percent encodings, underscore credentials and canaries fail closed", () => {
  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const encodeLayers = (text, layers) => {
    let encoded = text.replace(/-/gu, "%2D").replace(/\//gu, "%2F").replace(/:/gu, "%3A");
    for (let layer = 1; layer < layers; layer += 1) {
      encoded = encoded.replace(/%/gu, "%25");
    }
    return encoded;
  };
  const probes = [];
  for (const text of ["sk-ABCDEFGHIJKLMNOP", "/Users/private/secret", "file:/secret"]) {
    for (const layers of [5, 17, 65]) {
      const encoded = encodeLayers(text, layers);
      if (encoded.length <= 256) probes.push(encoded);
    }
  }
  probes.push(
    "sk_ABCDEFGHIJKLMNOP",
    "pk_ABCDEFGHIJKLMNOP",
    "rk_ABCDEFGHIJKLMNOP",
    "CANARY",
    "my CANARY token",
    "a\u2028b",
    "a\u2029b",
    "a%E2%80%A8b",
    "a%E2%80%A9b",
  );
  for (const value of probes) {
    const lines = records(producerPositive);
    lines[0].meta.extensions[ns].metrics.find((metric) => metric.id === "total:cost.provenance").value = value;
    let caught;
    try {
      auditAtif({ atif: serialize(lines) });
    } catch (error) {
      caught = error;
    }
    assert.ok(caught instanceof AtifSensorError, value);
    assert.ok(
      ["METADATA_ONLY_POLICY_VIOLATION", "INVALID_ATIF_DOCUMENT"].includes(caught.code),
      value + " -> " + caught.code,
    );
    assert.equal(JSON.stringify(caught).includes(value), false);
    assert.equal(JSON.stringify(caught).includes("CANARY"), false);
  }
});

test("extra raw metadata fields and malformed strings fail closed as safe errors", () => {
  const withParent = records(positive);
  withParent[1].trajectory.parent_reason = "CANARY_RAW_PARENT /Users/example/CANARY";
  let error = expectError({ atif: serialize(withParent) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
  assert.equal(JSON.stringify(error).includes("CANARY"), false);

  const withAgentName = records(positive);
  withAgentName[3].step.agent_name = "sk-live-CANARY_AGENT";
  error = expectError({ atif: serialize(withAgentName) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_FIELD_FORBIDDEN"));
  assert.equal(JSON.stringify(error).includes("sk-live-"), false);

  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const withSurrogate = records(producerPositive);
  withSurrogate[0].meta.extensions[ns].metrics.find((metric) => metric.id === "total:cost.provenance").value =
    "bad\ud800char";
  let caught;
  try {
    auditAtif({ atif: serialize(withSurrogate) });
  } catch (failure) {
    caught = failure;
  }
  assert.ok(caught instanceof AtifSensorError, "lone surrogate must not escape raw");
  assert.ok(["METADATA_ONLY_POLICY_VIOLATION", "ATIF_PROCESSING_FAILED", "INVALID_ATIF_DOCUMENT"].includes(caught.code));
  assert.equal(caught.message, caught.code);
  assert.equal(JSON.stringify(caught).includes("ud800"), false);
});

test("producer 0.3.1 additive paging/fields accepted when decoder supports it; unsafe continuation rejected", (t) => {
  if (!decodeAtifAuditDocument(producerPaged031).ok) {
    t.skip("installed producer decoder predates 0.3.1 additive/paging schema");
    return;
  }
  const paged = auditAtif({ atif: producerPaged031 });
  assert.equal(paged.status, "ok");
  assert.equal(paged.audit.paging.continuation.length, 304);
  assert.equal(paged.audit.threads[0].window.entries.count, 4);
  assert.equal(paged.audit.threads[0].ownerConversationId, "owner-1");
  const system = auditAtif({ atif: producerSystem031 });
  assert.equal(system.status, "ok");
  assert.equal(system.audit.threads[0].entries.find((entry) => entry.kind === "pi.system").sectionCount, 2);
  assert.equal(auditAtif({ atif: producer031 }).status, "ok");

  const ns = ATIF_AUDIT_EXTENSION_NAMESPACE;
  const base = records(producerPaged031);
  const probes = [
    Buffer.from('{"v":1,"x":"/Users/example/CANARY","x":"safe"}', "utf8").toString("base64url"),
    Buffer.from('{ "v" : 1 , "a" : "safe" }', "utf8").toString("base64url"),
    Buffer.from(JSON.stringify({ v: 1, x: "sk-live-CANARYHIDDEN123456" }), "utf8").toString("base64url"),
    Buffer.from('{"continuation":{"v":1},"v":1}', "utf8").toString("base64url"),
    Buffer.from('{"continuation":"safe","v":1}', "utf8").toString("base64url"),
    Buffer.from('[{"continuation":"safe"}]', "utf8").toString("base64url"),
  ];
  for (const token of probes) {
    const lines = records(producerPaged031);
    lines[0].meta.extensions[ns].paging.continuation = token;
    const error = expectError({ atif: serialize(lines) }, "METADATA_ONLY_POLICY_VIOLATION");
    assert.ok(error.findings.some((finding) => finding.code === "PRIVACY_UNSAFE_METADATA_VALUE"));
    assert.equal(JSON.stringify(error).includes("CANARY"), false);
    assert.equal(JSON.stringify(error).includes("sk-live"), false);
  }
  const invalidBase = records(producerPaged031);
  invalidBase[0].meta.extensions[ns].paging.continuation = "/Users/example/CANARY";
  const invalidError = expectError({ atif: serialize(invalidBase) }, "INVALID_ATIF_DOCUMENT");
  assert.equal(JSON.stringify(invalidError).includes("CANARY"), false);
  assert.equal(base.length > 0, true);
});

test("valid unsupported audit status stays explicit unsupported, never success or zero", () => {
  const lines = records(positive);
  const meta = lines[0];
  meta.meta.extensions[ATIF_AUDIT_EXTENSION_NAMESPACE].status = "unsupported";
  meta.meta.extensions[ATIF_AUDIT_EXTENSION_NAMESPACE].source.completeness = "unknown";
  meta.meta.extensions[ATIF_AUDIT_EXTENSION_NAMESPACE].metrics = [];
  meta.meta.extensions[ATIF_AUDIT_EXTENSION_NAMESPACE].issues = [{ code: "UNSUPPORTED_STORE_SCHEMA" }];
  const output = auditAtif({ atif: serialize([meta]) });
  assert.equal(output.status, "unsupported");
  assert.deepEqual(output.audit.threads, []);
  assert.deepEqual(output.audit.metrics, []);
  assert.deepEqual(output.audit.issues, [{ code: "UNSUPPORTED_STORE_SCHEMA" }]);
  assert.match(output.documentSha256, /^[a-f0-9]{64}$/);
});
