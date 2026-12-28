import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  ATIF_SCHEMA_VERSION,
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
  assert.equal(manifest.tools.length, 1);
  const tool = manifest.tools[0];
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
  assert.deepEqual(error.findings, [{ code: "PRIVACY_FIELD_FORBIDDEN" }]);
  assert.equal(JSON.stringify(error).includes(canary), false);
  assert.equal(JSON.stringify(error).includes("/Users/"), false);

  const withArgs = records(positive);
  withArgs[2].step.actions = [
    { action_id: "call-1", name: "bash", arguments: { command: canary }, output: [{ type: "text", text: canary }] },
  ];
  error = expectError({ atif: serialize(withArgs) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [{ code: "PRIVACY_FIELD_FORBIDDEN" }]);
  assert.equal(JSON.stringify(error).includes(canary), false);

  const withExtension = records(positive);
  withExtension[0].meta.extensions["com.example.private"] = { value: canary };
  error = expectError({ atif: serialize(withExtension) }, "METADATA_ONLY_POLICY_VIOLATION");
  assert.deepEqual(error.findings, [{ code: "PRIVACY_EXTENSION_NAMESPACE" }]);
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
  assert.equal(out.audit.metrics.length, 43);
  const thread = out.audit.threads[0];
  assert.equal(thread.metrics.length, 122);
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
