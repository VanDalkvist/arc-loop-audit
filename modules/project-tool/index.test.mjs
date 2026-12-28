import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import {
  PortableSnapshotError,
  SENSOR_RESULT_SCHEMA,
  SNAPSHOT_SCHEMA,
  projectAudit,
  projectSnapshot,
} from "../projection/index.mjs";
import { TOOL_INPUT_SCHEMA } from "./schema.mjs";
import { baseSnapshot, completeSnapshot, partialSnapshot } from "../projection/test-fixtures.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const readJson = (relative) => JSON.parse(readFileSync(join(root, relative), "utf8"));

test("published manifest matches generated schema and package exports", () => {
  const manifest = readJson("tools.json");
  const pkg = readJson("package.json");
  assert.equal(manifest.tools.length, 1);
  const tool = manifest.tools[0];
  assert.equal(tool.id, "audit-projection");
  assert.equal(tool.role, "sensor");
  assert.equal(tool.execution, "computational");
  assert.equal(tool.entry, "./projection");
  assert.equal(tool.export, "projectAudit");
  assert.deepEqual(tool.inputSchema, TOOL_INPUT_SCHEMA);
  assert.equal(pkg.exports["./arc-loop-tools"], "./tools.json");
  assert.equal(pkg.exports["./projection"], "./modules/projection/index.mjs");
  assert.equal(tool.inputSchema.additionalProperties, false);
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "path"));
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "snapshotPath"));
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "sql"));
  assert.ok(!Object.hasOwn(tool.inputSchema.properties, "command"));
  assert.ok(!("measurement" in tool), "no local-file measurement contract: no arc check target/DB surface");
});

test("sensor entry is a self-contained module with only the node:crypto builtin import", () => {
  const source = readFileSync(join(root, "modules/projection/index.mjs"), "utf8");
  const imports = [...source.matchAll(/^import\s+[^;]+from\s+["']([^"']+)["'];/gm)].map((match) => match[1]);
  assert.deepEqual(imports, ["node:crypto"]);
  assert.ok(!/\bimport\s*\(/.test(source), "no dynamic imports");
  assert.ok(!/\bprocess\b|\brequire\s*\(/.test(source), "no process or require");
  const pkg = readJson("package.json");
  assert.ok(pkg.files.includes("modules/projection/index.mjs"));
  const tools = readJson("tools.json");
  assert.equal(tools.tools[0].entry, "./projection");
});

test("sensor returns deterministic bounded evidence for valid portable data", () => {
  const snapshot = completeSnapshot();
  const first = projectAudit(snapshot, { settings: { ignored: true }, projectDir: "/never/read" });
  const second = projectAudit(snapshot);
  assert.deepEqual(first, second);
  assert.equal(first.schema, SENSOR_RESULT_SCHEMA);
  assert.equal(first.tool, "audit-projection");
  assert.equal(first.projection.schema, "arc-loop-audit.projection");
  assert.equal(first.projection.status, "observed");
  assert.equal(first.projectionSha256, second.projectionSha256);
  assert.match(first.projectionSha256, /^[a-f0-9]{64}$/);
  assert.match(first.snapshotSha256, /^[a-f0-9]{64}$/);
  assert.ok(first.projection.cells.length > 0);
  assert.ok(first.projection.cells.length <= 2000);
  const partial = projectAudit(partialSnapshot());
  assert.equal(partial.projection.status, "partial");
  assert.equal(partial.projection.cells.find((c) => c.id === "thread:thread-p:tokens.input").value, null);
});

test("unsupported version is explicit, malformed or extra data fails without success", () => {
  const unsupported = projectAudit({ ...baseSnapshot(), schemaVersion: 2 });
  assert.equal(unsupported.projection.status, "unsupported");
  assert.deepEqual(unsupported.projection.cells, []);
  assert.ok(unsupported.projection.issues.some((i) => i.code === "UNSUPPORTED_SCHEMA_VERSION"));

  const extra = { ...completeSnapshot(), snapshotPath: "/tmp/store.sqlite" };
  assert.throws(() => projectAudit(extra), PortableSnapshotError);
  assert.throws(() => projectAudit({ sql: "select * from entries" }), PortableSnapshotError);
  assert.throws(() => projectAudit("not-an-object"), PortableSnapshotError);
  assert.equal(projectSnapshot(completeSnapshot()).status, "observed");
});

test("host tool SDK preflight accepts manifest and rejects extra/path payloads", {
  skip: !process.env.ARC_LOOP_TOOL_SDK,
}, async () => {
  const sdk = await import(pathToFileURL(process.env.ARC_LOOP_TOOL_SDK).href);
  const manifest = readJson("tools.json");
  sdk.preflightToolManifest(manifest);
  const validate = sdk.compileToolInputSchema(manifest.tools[0].inputSchema);
  assert.equal(validate(completeSnapshot()), true);
  assert.equal(validate({ ...completeSnapshot(), extra: true }), false);
  assert.equal(validate({ ...completeSnapshot(), snapshotPath: "/tmp/store.sqlite" }), false);
  assert.equal(validate(completeSnapshot().source), false);
});
