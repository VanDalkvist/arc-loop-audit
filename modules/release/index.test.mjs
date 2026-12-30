import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  isRuntimeFileAllowed,
  scanPackedTextFiles,
  validatePackageManifest,
  validatePackedFileList,
} from "./index.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (path) => readFileSync(join(root, path), "utf8");

test("package version is synchronized across root, ATIF adapter, report, semantic-result, docs and schema", () => {
  const pkg = JSON.parse(read("package.json"));
  const rootLock = JSON.parse(read("package-lock.json"));
  const report = read("modules/report/index.mjs");
  const adapter = read("modules/project-tool/index.mjs");
  const tools = JSON.parse(read("tools.json"));
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  assert.equal(rootLock.version, pkg.version);
  assert.equal(rootLock.packages[""].version, pkg.version);
  assert.equal(tools.tools[0].id, "audit-atif");
  assert.equal(tools.tools[0].entry, "./sensor");
  assert.equal(tools.tools[0].export, "auditAtif");
  assert.match(adapter, /pi-durable-audit\/schema/);
  assert.match(report, /pi-durable-audit\/schema/);
  assert.match(report, /pi-durable-audit\/compose/);
  assert.match(report, /composePagedAudit/);
  const readme = read("README.md");
  assert.match(readme, /\]\(CHANGELOG\.md\)/);
  assert.match(readme, /\]\(ROADMAP\.md\)/);
  assert.doesNotMatch(readme, /^#{1,6}\s+(?:v?\d+\.\d+\.\d+|Released versions|Rejected or premature tags)\b/m);
  assert.ok(read("CHANGELOG.md").includes(pkg.version));
  assert.ok(read("docs/contract.md").includes(pkg.version));
  assert.equal(pkg.exports["./sensor"], "./modules/project-tool/index.mjs");
  assert.equal(pkg.exports["./report"], "./modules/report/index.mjs");
  assert.equal(pkg.exports["./semantics"], undefined);
  assert.ok(!pkg.files.some(path => path.startsWith("modules/semantics/")));
  assert.equal(pkg.exports["./semantic-result"], "./modules/semantic-result/index.mjs");
  assert.ok(pkg.files.includes("modules/semantic-result/baseline.json"));
  assert.ok(pkg.files.includes("modules/semantic-result/question-view.json"));
  assert.ok(pkg.files.includes("modules/semantic-result/domain-map.json"));
  assert.ok(pkg.files.includes("modules/semantic-result/schema-v1.mjs"));
  assert.ok(pkg.files.includes("modules/semantic-result/schema-v2.mjs"));
  assert.ok(pkg.files.includes("modules/semantic-result/schema-v3.mjs"));
  assert.ok(pkg.files.includes("modules/semantic-result/capabilities.json"));
  assert.ok(pkg.files.includes("modules/reconciliation/index.mjs"));
  assert.equal(pkg.exports["./reconciliation"], "./modules/reconciliation/index.mjs");
  for (const file of ["result-v1.schema.json", "result-v2.schema.json", "result-v3.schema.json", "capability-registry-v1.schema.json", "domain-map-v1.schema.json"]) {
    assert.equal(pkg.exports[`./semantic-result/${file}`], `./modules/semantic-result/${file}`);
    assert.ok(pkg.files.includes(`modules/semantic-result/${file}`));
  }
  assert.ok(!pkg.files.includes("modules/semantic-result/generate-schemas.mjs"));
  assert.equal(pkg.scripts.test, "node scripts/verify-real-evidence.mjs && node --test modules/report/imports.test.mjs modules/release/index.test.mjs");
  assert.equal(pkg.exports["./pi-reader"], undefined);
  assert.equal(pkg.exports["./projection"], undefined);
  assert.deepEqual(Object.keys(pkg.dependencies ?? {}), ["effect"]);
  assert.equal(pkg.peerDependencies["pi-durable-audit"], "0.*");
  assert.equal(Object.keys(pkg.dependencies).some((name) => name.startsWith("@earendil-works/")), false);
});

test("package manifest declares only ATIF consumer runtime files and allowed dependencies", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.deepEqual(validatePackageManifest(pkg), []);
  assert.deepEqual(Object.keys(pkg.dependencies ?? {}).sort(), ["effect"]);
  assert.deepEqual(Object.keys(pkg.peerDependencies ?? {}).sort(), ["pi-durable-audit"]);
  assert.equal(pkg.devDependencies, undefined);
  assert.equal(pkg.optionalDependencies, undefined);
  const tools = JSON.parse(read("tools.json"));
  assert.equal(tools.tools[0].entry, "./sensor");
  assert.equal(pkg.exports["./sensor"], "./modules/project-tool/index.mjs");
});

test("npm pack contains only the reviewed allowlist and passes privacy canary scan", (t) => {
  const temp = mkdtempSync(join(tmpdir(), "arc-audit-pack-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const packDir = join(temp, "pack");
  mkdirSync(packDir);
  const pkg = JSON.parse(read("package.json"));
  const packed = spawnSync(
    "npm",
    ["pack", "--json", "--ignore-scripts", "--pack-destination", packDir],
    { cwd: root, encoding: "utf8" },
  );
  assert.equal(packed.status, 0, packed.stdout + packed.stderr);
  const parsed = JSON.parse(packed.stdout);
  const result = Array.isArray(parsed) ? parsed : [parsed[pkg.name]];
  assert.equal(result.length, 1);
  assert.ok(result[0]);
  assert.equal(result[0].filename, `arc-loop-audit-${pkg.version}.tgz`);
  assert.equal(result[0].version, pkg.version);
  assert.deepEqual(validatePackedFileList(result[0].files, pkg), []);

  const extract = join(temp, "extract");
  mkdirSync(extract);
  const untar = spawnSync("tar", ["-xzf", join(packDir, result[0].filename), "-C", extract], { encoding: "utf8" });
  assert.equal(untar.status, 0, untar.stderr);
  const entries = result[0].files.map((file) => ({
    path: file.path,
    bytes: readFileSync(join(extract, "package", file.path)),
  }));
  assert.deepEqual(scanPackedTextFiles(entries), []);

  for (const file of entries) {
    assert.ok(isRuntimeFileAllowed(file.path) || ["package.json", "README.md"].includes(file.path), file.path);
    assert.ok(!/\.(?:sqlite|sqlite3|db|wal|shm|tgz|log|env)$/i.test(file.path), file.path);
    assert.ok(!/\.test\.mjs$/.test(file.path), file.path);
    assert.ok(!file.path.startsWith("modules/pi-reader/node_modules/"), file.path);
  }
  const packedPkg = JSON.parse(entries.find((file) => file.path === "package.json").bytes.toString("utf8"));
  assert.equal(packedPkg.name, "@arc-loop/audit");
  assert.equal(packedPkg.version, pkg.version);
  assert.deepEqual(Object.keys(packedPkg.dependencies).sort(), ["effect"]);
  assert.deepEqual(Object.keys(packedPkg.peerDependencies).sort(), ["pi-durable-audit"]);
  assert.equal(packedPkg.exports["./arc-loop-tools"], "./tools.json");

  const coreFiles = entries.filter(
    (file) =>
      file.path === "tools.json" ||
      file.path.startsWith("modules/project-tool/") ||
      file.path.startsWith("modules/report/"),
  );
  for (const file of coreFiles) {
    const text = file.bytes.toString("utf8");
    for (const forbidden of [
      "node:fs",
      "node:sqlite",
      "node:child_process",
      "node:net",
      "node:http",
      "node:https",
      "process.getBuiltinModule",
      "fetch(",
      "@earendil-works",
    ]) {
      assert.equal(text.includes(forbidden), false, `${file.path} must not contain ${forbidden}`);
    }
  }
  const entry = entries.find((file) => file.path === "modules/project-tool/index.mjs").bytes.toString("utf8");
  const imports = [...entry.matchAll(/^import\s+[^;]+from\s+["']([^"']+)["'];/gm)].map((match) => match[1]);
  assert.deepEqual(imports, ["node:crypto", "effect", "pi-durable-audit/schema"]);
  assert.ok(!/\bimport\s*\(/.test(entry));
  assert.ok(!/\brequire\s*\(/.test(entry));
  assert.ok(!/\bprocess\b/.test(entry));
  assert.ok(!/\beval\s*\(|new Function/.test(entry));
  assert.equal(entry.includes("@earendil-works"), false);
});

test('current owning checkout activates its exact package version before release',()=>{
  const pkg=JSON.parse(read('package.json')),connections=JSON.parse(read('arc-loop.tools.json')).connections;
  const selected=connections.filter(t=>t.package==='@arc-loop/audit'&&t.id==='audit-evidence-binding');
  assert.equal(selected.length,1);assert.equal(selected[0].state,'active');assert.equal(selected[0].version,pkg.version);assert.match(selected[0].revision,/^[a-f0-9]{64}$/);
});
