import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const auditManifest = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8"));
const arcTgz = process.env.ARC_TGZ ? resolve(process.env.ARC_TGZ) : "";
const durableTgz = process.env.PI_DURABLE_AUDIT_TGZ ? resolve(process.env.PI_DURABLE_AUDIT_TGZ) : "";
const skip = !arcTgz || !durableTgz
  ? "Set ARC_TGZ to a reviewed stable Arc Loop archive and PI_DURABLE_AUDIT_TGZ to a verified stable pi-durable-audit archive exposing indexToolPairs"
  : false;

const positive = readFileSync(join(repoRoot, "docs/research/2026-12-28/control-examples/atif/positive.atif.jsonl"), "utf8");
const producerPositive = readFileSync(join(repoRoot, "docs/research/2026-12-28/control-examples/atif/producer-narrow.atif.jsonl"), "utf8");
const negative = readFileSync(join(repoRoot, "docs/research/2026-12-28/control-examples/atif/negative.atif.jsonl"), "utf8");
const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const byId = (items, id) => items.find((item) => item.id === id);

function rpcClient(child) {
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  let next = 0;
  return async function rpc(method, params) {
    const id = ++next;
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    for (;;) {
      const row = await lines.next();
      assert.equal(row.done, false, "MCP server closed before replying");
      const reply = JSON.parse(row.value);
      if (reply.id === id) return reply;
    }
  };
}

test("clean consumer: ATIF adapter add/discover/CLI/MCP/disable/history/tamper boundaries", { skip, timeout: 180000 }, async (t) => {
  const root = mkdtempSync(join(tmpdir(), "arc-audit-consumer-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const consumer = join(root, "consumer");
  const home = join(root, "home");
  const tmp = join(root, "tmp");
  const packDir = join(root, "pack");
  for (const dir of [consumer, home, tmp, packDir, join(home, ".config"), join(home, ".local/share"), join(home, ".cache")]) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(join(consumer, "package.json"), JSON.stringify({ name: "audit-consumer-pilot", private: true, type: "module" }) + "\n");
  const env = {
    ...process.env,
    HOME: home,
    USERPROFILE: home,
    XDG_CONFIG_HOME: join(home, ".config"),
    XDG_DATA_HOME: join(home, ".local/share"),
    XDG_CACHE_HOME: join(home, ".cache"),
    TMPDIR: tmp,
    npm_config_cache: join(root, "npm-cache"),
  };
  const run = (command, args, cwd = consumer) =>
    spawnSync(command, args, { cwd, env, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  const npm = (...args) => {
    const result = run("npm", [...args, "--ignore-scripts", "--no-audit", "--no-fund"]);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return result.stdout;
  };
  const cliResult = (...args) => run(join(consumer, "node_modules/.bin/arc-loop"), args);
  const cli = (...args) => {
    const result = cliResult(...args);
    assert.equal(result.status, 0, `arc-loop ${args.join(" ")}\n${result.stdout}\n${result.stderr}`);
    return result;
  };
  const cliJson = (...args) => JSON.parse(cli(...args).stdout);

  // Pack this repository with npm pack and verify the exact runtime allowlist.
  const packed = spawnSync("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", packDir], {
    cwd: repoRoot,
    env,
    encoding: "utf8",
  });
  assert.equal(packed.status, 0, packed.stdout + packed.stderr);
  const packJson = JSON.parse(packed.stdout);
  const packInfo = Array.isArray(packJson) ? packJson[0] : packJson[Object.keys(packJson)[0]];
  const auditTgz = join(packDir, packInfo.filename);
  assert.ok(existsSync(auditTgz));
  assert.match(sha256(readFileSync(auditTgz)), /^[a-f0-9]{64}$/);
  const packedPaths = packInfo.files.map((file) => file.path);
  assert.deepEqual(
    packedPaths.filter((path) => path !== "README.md" && path !== "package.json").sort(),
    [
      "modules/project-tool/evidence-binding.mjs",
      "modules/project-tool/index.mjs",
      "modules/report/frozen.mjs",
      "modules/report/index.mjs",
      "modules/report/metrics.mjs",
      "modules/report/render.mjs",
      "modules/semantic-result/baseline.json",
      "modules/semantic-result/domain-map-v1.schema.json",
      "modules/semantic-result/domain-map.json",
      "modules/semantic-result/index.mjs",
      "modules/semantic-result/question-view.json",
      "modules/semantic-result/result-v1.schema.json",
      "modules/semantic-result/schema-v1.mjs",
      "tools.json",
    ],
  );
  assert.ok(!packedPaths.some((path) => /.(?:sqlite|sqlite3|db|wal|shm|tgz)$/i.test(path)));
  assert.ok(!packedPaths.some((path) => /.test.mjs$/.test(path) || path.includes("/fixtures/")));
  assert.ok(!packedPaths.some((path) => path.startsWith("modules/pi-reader/") || path.startsWith("modules/projection/")));

  // Reviewed stable Arc Loop archive, producer package, and packed audit package in a clean disposable consumer.
  npm("install", arcTgz);
  const arcManifest = spawnSync("tar", ["-xOzf", arcTgz, "package/package.json"], { encoding: "utf8" });
  assert.equal(arcManifest.status, 0, arcManifest.stderr);
  const selectedArcVersion = JSON.parse(arcManifest.stdout).version;
  assert.match(selectedArcVersion, /^\d+\.\d+\.\d+$/);
  assert.equal(cli("--version").stdout.trim(), selectedArcVersion);
  npm("install", durableTgz);
  npm("install", auditTgz);
  assert.ok(existsSync(join(consumer, "node_modules/@arc-loop/audit/package.json")));
  assert.ok(existsSync(join(consumer, "node_modules/pi-durable-audit/package.json")));
  assert.equal(existsSync(join(consumer, "node_modules/@earendil-works")), false, "Pi packages are not installed");
  const effectCopies = spawnSync(
    "find",
    [join(consumer, "node_modules"), "-path", "*/effect/package.json"],
    { encoding: "utf8" },
  ).stdout.trim().split("\n").filter(Boolean);
  assert.equal(effectCopies.length, 1, "single effect copy in clean consumer");
  const installedPkg = JSON.parse(readFileSync(join(consumer, "node_modules/@arc-loop/audit/package.json"), "utf8"));
  assert.equal(installedPkg.version, auditManifest.version);
  assert.equal(installedPkg.peerDependencies["pi-durable-audit"], auditManifest.peerDependencies["pi-durable-audit"]);
  assert.equal(installedPkg.exports["./semantics"], undefined);
  assert.equal(existsSync(join(consumer, "node_modules/@arc-loop/audit/modules/semantics")), false);
  const obsoleteImport = run("node", ["--input-type=module", "-e", 'await import("@arc-loop/audit/semantics")']);
  assert.notEqual(obsoleteImport.status, 0);
  assert.match(obsoleteImport.stderr, /ERR_PACKAGE_PATH_NOT_EXPORTED/);
  assert.equal(installedPkg.exports["./semantic-result"], "./modules/semantic-result/index.mjs");
  const semanticResultImport = run("node", ["--input-type=module", "-e", 'import {baselineResults,domainMap,validateResult,persistResult,renderComparison} from "@arc-loop/audit/semantic-result"; console.log(typeof validateResult,typeof persistResult,typeof renderComparison,Array.isArray(baselineResults),Object.isFrozen(domainMap));']);
  assert.equal(semanticResultImport.status, 0, semanticResultImport.stderr);
  assert.match(semanticResultImport.stdout, /function function function true true/);
  const schemasImport = run("node", ["--input-type=module", "-e", 'import assert from "node:assert/strict"; import result from "@arc-loop/audit/semantic-result/result-v1.schema.json" with {type:"json"}; import dict from "@arc-loop/audit/semantic-result/domain-map-v1.schema.json" with {type:"json"}; import {semanticResultV1Schema,domainMapV1Schema,semanticResultV1JsonSchema,domainMapV1JsonSchema} from "@arc-loop/audit/semantic-result"; assert.ok(semanticResultV1Schema && domainMapV1Schema); assert.deepEqual(result,semanticResultV1JsonSchema()); assert.deepEqual(dict,domainMapV1JsonSchema()); assert.equal(result.$id,"urn:arc-loop-audit:semantic-result:v1"); assert.equal(dict.$id,"urn:arc-loop-audit:domain-map:v1");']);
  assert.equal(schemasImport.status, 0, schemasImport.stderr);
  const reportImport = run("node", ["--input-type=module", "-e", 'import {SCHEMA,buildComparisonMap} from "@arc-loop/audit/report"; console.log(SCHEMA.reportInput,typeof buildComparisonMap);']);
  assert.equal(reportImport.status, 0, reportImport.stderr);
  assert.match(reportImport.stdout, /arc-loop-audit\.report-input function/);
  const installedProducer = JSON.parse(readFileSync(join(consumer, "node_modules/pi-durable-audit/package.json"), "utf8"));
  const producerManifest = spawnSync("tar", ["-xOzf", durableTgz, "package/package.json"], { encoding: "utf8" });
  assert.equal(producerManifest.status, 0, producerManifest.stderr);
  assert.equal(installedProducer.version, JSON.parse(producerManifest.stdout).version);
  const composeProbe = run("node", ["--input-type=module", "-e", 'import {composePagedAudit,indexToolPairs} from "pi-durable-audit/compose"; console.log(typeof composePagedAudit,typeof indexToolPairs)']);
  assert.equal(composeProbe.status, 0, composeProbe.stderr);
  assert.equal(composeProbe.stdout.trim(), "function function");
  const producerContract = join(consumer, "node_modules/pi-durable-audit/modules/contract");
  for (const file of ["index.mjs", "extension-schema.mjs", "encode.mjs", "atif-schema-embedded.mjs"]) {
    const source = readFileSync(join(producerContract, file), "utf8");
    assert.equal(source.includes("node:fs"), false, file);
    assert.equal(source.includes("readFileSync"), false, file);
  }
  rmSync(join(producerContract, "atif-schema"), { recursive: true, force: true });
  rmSync(join(producerContract, "atif-extension.schema.json"), { force: true });

  // A fake local database inside the project must never be needed or affected; the tool has no measurement contract.
  const fakeDb = join(consumer, "fake-store.sqlite");
  const fakeDbBytes = Buffer.concat([Buffer.from("SQLite format 3\0", "utf8"), Buffer.from("CANARY_LOCAL_DB_9f3a", "utf8")]);
  writeFileSync(fakeDb, fakeDbBytes);
  const fakeDbSha = sha256(fakeDbBytes);

  // Built-in history before adding any tool, with a real recorded synthetic run.
  const arc = cliJson("arc", "create", "--json", "--ideal", "Synthetic consumer history stays readable.",
    "--criteria", JSON.stringify([{ id: "ISC-1", criterion: "Synthetic record exists." }]));
  cliJson("arc", "plan", arc.arcId, "--json", "--question", "Is the synthetic record visible?",
    "--prediction", JSON.stringify({
      goal: "Keep synthetic history readable.",
      observation: "The synthetic arc exists.",
      hypothesis: "History reads the recorded synthetic facts.",
      alternative: "History fails or hides the record.",
      intervention: "Record a synthetic manual observation and read history.",
      falsifier: "History exits nonzero or changes across tool changes.",
      checks: ["Synthetic record exists."],
    }));
  const targetText = "synthetic target\n";
  writeFileSync(join(consumer, "synthetic.txt"), targetText);
  const targetRevision = sha256(targetText);
  const assigned = cliJson("arc", "assign", arc.arcId, "--json", "--target", "synthetic.txt", "--revision", targetRevision);
  cliJson("arc", "observe", arc.arcId, "--json", "--address", assigned.address, "--facts",
    JSON.stringify([{ outcome: "PASS", observed: "Synthetic check passed.", evidence: "synthetic.txt sha256:" + targetRevision }]));
  const historyBefore = {
    runs: cliJson("history", "runs", "--json"),
    case: cliJson("history", "case", arc.arcId, "--json"),
  };
  assert.ok(historyBefore.runs.counts.runs >= 1);
  assert.equal(historyBefore.case.arc.arcId, arc.arcId);

  const historySignature = (h) => ({
    runs: h.runs.runs,
    counts: h.runs.counts,
    integrity: h.runs.integrity,
    arc: h.case.arc,
    assessments: h.case.assessments,
    linked: h.case.linkedCriteria,
    caseIntegrity: h.case.integrity,
  });

  // Existing-project release upgrade: the actual owned descriptor must
  // activate with this exact packed candidate, not merely a clean add later.
  const ownedConfig=JSON.parse(readFileSync(join(repoRoot,"arc-loop.tools.json"),"utf8"));
  const selected=ownedConfig.connections.find(t=>t.package==="@arc-loop/audit"&&t.id==="audit-evidence-binding");
  assert.ok(selected&&selected.state==="active");assert.equal(selected.version,auditManifest.version);
  const configFile=join(consumer,"arc-loop.tools.json");
  const setOwn=connection=>writeFileSync(configFile,JSON.stringify({schemaVersion:ownedConfig.schemaVersion,connections:[connection]})+"\n");
  setOwn(selected);
  const ownedPrepare=cliJson("prepare","--moment","handover","--json");
  assert.equal(byId(ownedPrepare.momentTools.items,"audit-evidence-binding")?.revision,selected.revision);
  // Reproduce the actual stale own package version failure, then exercise the
  // canonical release-author refresh. No user/reader-side automatic repin.
  setOwn({...selected,version:"0.6.1",revision:"8da94a5367147341a84752ce5d218afa80ef3ce18a372b1b097e4849a685f050"});
  const stale=cliJson("prepare","--moment","handover","--json");
  assert.equal(byId(stale.momentTools.items,"audit-evidence-binding"),undefined);
  assert.ok(stale.tools.issues.some(x=>x.id==="audit-evidence-binding"&&x.code==="READ_FAILED"));
  const duplicate=cliResult("tools","add","@arc-loop/audit","--tool","audit-evidence-binding","--json");
  assert.notEqual(duplicate.status,0);assert.match(duplicate.stdout,/TOOL_ID_ALREADY_CONNECTED/u);
  cliJson("tools","remove","@arc-loop/audit","--tool","audit-evidence-binding","--json");
  const freshOwn=cliJson("tools","add","@arc-loop/audit","--tool","audit-evidence-binding","--json")[0];
  assert.equal(freshOwn.revision,selected.revision);assert.equal(freshOwn.version,auditManifest.version);
  assert.ok(byId(cliJson("prepare","--moment","handover","--json").momentTools.items,"audit-evidence-binding"));
  assert.deepEqual(historySignature({runs:cliJson("history","runs","--json"),case:cliJson("history","case",arc.arcId,"--json")}),historySignature(historyBefore));
  cliJson("tools","remove","@arc-loop/audit","--tool","audit-evidence-binding","--json");

  const toolsBefore = cliJson("tools", "list", "--json");
  assert.equal(byId(toolsBefore, "audit-atif"), undefined);
  const prepareBefore = cliJson("prepare", "--all-tools", "--json");
  assert.equal(byId(prepareBefore.tools.items, "audit-atif"), undefined);

  // Add and discover through the public project-tool interface.
  const added = cliJson("tools", "add", "@arc-loop/audit", "--tool", "audit-atif", "--json");
  assert.equal(added.length, 1);
  const addedRow = added[0];
  assert.equal(addedRow.id, "audit-atif");
  assert.equal(addedRow.package, "@arc-loop/audit");
  assert.equal(addedRow.version, auditManifest.version);
  assert.equal(addedRow.role, "sensor");
  assert.equal(addedRow.execution, "computational");
  assert.match(addedRow.revision, /^[a-f0-9]{64}$/);
  assert.equal(addedRow.measurement, undefined);
  assert.deepEqual(Object.keys(addedRow.inputSchema.properties), ["atif"]);
  assert.equal(addedRow.inputSchema.additionalProperties, false);

  const toolsAfter = cliJson("tools", "list", "--json");
  const activeRow = byId(toolsAfter, "audit-atif");
  assert.equal(activeRow.state, "active");
  assert.equal(activeRow.revision, addedRow.revision);
  const prepareAfter = cliJson("prepare", "--all-tools", "--json");
  const card = byId(prepareAfter.tools.items, "audit-atif");
  assert.ok(card, "prepare discovers the selected sensor");
  assert.equal(card.input.cli, "arc-loop tools call audit-atif --schema");
  assert.equal(card.input.mcp.toolName, "tools_call_audit-atif");
  assert.match(cli("tools", "call", "--help").stdout, /audit-atif/);

  const payload = JSON.stringify({ atif: positive });
  const reply = cliJson("tools", "call", "audit-atif", "--payload", payload, "--json");
  assert.equal(reply.tool.revision, addedRow.revision);
  assert.equal(reply.result.tool, "audit-atif");
  assert.equal(reply.result.status, "ok");
  assert.equal(reply.result.audit.threads.length, 1);
  assert.equal(reply.result.audit.threads[0].entries.length, 2);
  assert.match(reply.result.documentSha256, /^[a-f0-9]{64}$/);
  const replyAgain = cliJson("tools", "call", "audit-atif", "--payload", payload, "--json");
  assert.deepEqual(reply, replyAgain);
  const richPayload = JSON.stringify({ atif: producerPositive });
  const richReply = cliJson("tools", "call", "audit-atif", "--payload", richPayload, "--json");
  assert.equal(richReply.result.status, "ok");
  assert.equal(richReply.result.audit.metrics.length, 44);
  assert.equal(richReply.result.audit.threads[0].metrics.length, 125);
  assert.equal(richReply.result.audit.threads[0].phases.length, 2);

  // Negative inputs: official ATIF violations, privacy policy violations, extra fields, paths, SQL-like or malformed payloads must fail.
  const canary = "CANARY_REJECTED_VALUE_5c7d";
  const withContent = positive.trimEnd().split("\n").map((line) => JSON.parse(line));
  withContent[3].step.content = [{ type: "text", text: canary }];
  const contentAtif = withContent.map((line) => JSON.stringify(line)).join("\n") + "\n";
  for (const bad of [
    { atif: negative },
    { atif: contentAtif },
    { atif: positive, path: "/tmp/private/store.sqlite" },
    { atif: positive, extra: canary },
    { atif: positive, sql: "SELECT * FROM entries" },
    { atif: "{not-json" },
  ]) {
    const rejected = cliResult("tools", "call", "audit-atif", "--payload", JSON.stringify(bad), "--json");
    assert.notEqual(rejected.status, 0, JSON.stringify(bad).slice(0, 120));
    assert.equal(rejected.stdout.includes("documentSha256"), false);
    assert.equal(rejected.stdout.includes(canary), false);
    assert.equal(rejected.stderr.includes(canary), false);
  }
  assert.equal(sha256(readFileSync(fakeDb)), fakeDbSha, "sensor call did not touch the local fake DB file");

  // Test installed evidence binding through both native interfaces and the released producer.
  const evidenceTool = cliJson("tools", "add", "@arc-loop/audit", "--tool", "audit-evidence-binding", "--json")[0];
  assert.equal(evidenceTool.version, auditManifest.version);
  assert.ok(byId(cliJson("prepare", "--moment", "handover", "--json").momentTools.items, "audit-evidence-binding"));
  const projected = run("node", ["--input-type=module", "-e", `
    import {prepareEvidenceBindingInput} from "@arc-loop/audit/evidence-binding";
    const digest = "a".repeat(64), ref = id => ({locator:"session:1:"+id});
    const call = (id,x) => ({id,kind:"pi.assistant",toolCalls:[{id:x,name:"codemode"}]});
    const result = (id,x) => ({id,kind:"pi.tool-result",toolCallId:x,toolName:"codemode",isError:false});
    const audit = {formatVersion:1,source:{inputSha256:digest},threads:[{id:"1",entries:[call("11","x"),result("12","x"),call("13","y"),result("14","y"),{id:"15",kind:"pi.user"}]}]};
    const candidate = id => ({source:{snapshotSha256:digest},toolUsage:{tools:[{invocation:{state:"invoked",evidence:[ref("11")]},result:{state:"ok",evidence:[ref(id)]},effect:{state:"verified",evidence:[ref("15")]}}]}});
    console.log(JSON.stringify(["12","14"].map(id=>prepareEvidenceBindingInput([audit],candidate(id)))));
  `]);
  assert.equal(projected.status, 0, projected.stderr);
  const bindingPayloads = JSON.parse(projected.stdout);
  const bindingReplies = bindingPayloads.map(p => cliJson("tools", "call", "audit-evidence-binding", "--payload", JSON.stringify(p), "--json"));
  assert.deepEqual(bindingReplies.map(r=>r.result.status), ["ok","mismatch"]);
  assert.ok(bindingReplies.every(r=>r.tool.revision===evidenceTool.revision));
  assert.ok(bindingReplies[1].result.rows[0].codes.includes("DIRECT_RESULT_MISMATCH"));

  // MCP: discover and call the same selected sensor; keep the live connection for the disable check.
  const mcpChild = spawn(join(consumer, "node_modules/.bin/arc-loop"), ["--mcp"], { cwd: consumer, env, stdio: ["pipe", "pipe", "pipe"] });
  t.after(() => { mcpChild.stdin.destroy(); mcpChild.kill(); });
  const rpc = rpcClient(mcpChild);
  const init = await rpc("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "audit-consumer-test", version: "1" } });
  assert.equal(init.result.serverInfo.name, "arc-loop");
  mcpChild.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const mcpList = await rpc("tools/list", {});
  const mcpNames = mcpList.result.tools.map((tool) => tool.name);
  assert.ok(mcpNames.includes("tools_call_audit-atif"));
  assert.ok(mcpNames.includes("tools_call_audit-evidence-binding"));
  for (let i=0;i<bindingPayloads.length;i++) {
    const bound = await rpc("tools/call", {name:"tools_call_audit-evidence-binding",arguments:{payload:bindingPayloads[i]}});
    assert.equal(bound.result?.isError ?? false,false);
    assert.deepEqual(JSON.parse(bound.result.content[0].text),bindingReplies[i]);
  }
  const mcpCall = await rpc("tools/call", { name: "tools_call_audit-atif", arguments: { payload: { atif: positive } } });
  assert.equal(mcpCall.result?.isError ?? false, false, JSON.stringify(mcpCall));
  const mcpReply = JSON.parse(mcpCall.result.content[0].text);
  assert.equal(mcpReply.result.documentSha256, reply.result.documentSha256);
  const mcpBad = await rpc("tools/call", { name: "tools_call_audit-atif", arguments: { payload: { atif: positive, path: "/etc/passwd" } } });
  assert.ok(mcpBad.error || mcpBad.result?.isError, "MCP rejects extra path input");
  assert.equal(JSON.stringify(mcpBad).includes("documentSha256"), false);

  // Helper substitution after pin: non-entry files in this package are never imported by the sensor entry.
  const installed = join(consumer, "node_modules/@arc-loop/audit");
  const helperPath = join(installed, "modules/report/index.mjs");
  const helperOriginal = readFileSync(helperPath);
  writeFileSync(helperPath, Buffer.concat([helperOriginal, Buffer.from("\n// tampered helper bytes\n")]));
  const afterHelperTamper = cliJson("tools", "list", "--json");
  assert.equal(byId(afterHelperTamper, "audit-atif").revision, addedRow.revision);
  const replyHelperTampered = cliJson("tools", "call", "audit-atif", "--payload", payload, "--json");
  assert.equal(replyHelperTampered.result.documentSha256, reply.result.documentSha256);
  writeFileSync(helperPath, helperOriginal);

  // Entry substitution changes the host-pinned revision and is refused, not silently executed.
  const entryPath = join(installed, "modules/project-tool/index.mjs");
  const entryOriginal = readFileSync(entryPath);
  const tamperedEntry = entryOriginal.toString("utf8").replace("tool: TOOL_ID,", 'tool: "tampered",');
  assert.notEqual(tamperedEntry, entryOriginal.toString("utf8"));
  writeFileSync(entryPath, tamperedEntry);
  const tamperedList = cliJson("tools", "list", "--json");
  const tamperedRow = byId(tamperedList, "audit-atif");
  assert.match(String(tamperedRow.issue), /PROVIDER_REVISION_CHANGED/);
  const tamperedCall = cliResult("tools", "call", "audit-atif", "--payload", payload, "--json");
  assert.notEqual(tamperedCall.status, 0, "changed entry must not be called under the old pin");
  assert.equal(tamperedCall.stdout.includes("documentSha256"), false);
  writeFileSync(entryPath, entryOriginal);
  const restored = cliJson("tools", "call", "audit-atif", "--payload", payload, "--json");
  assert.equal(restored.result.documentSha256, reply.result.documentSha256);

  // Disable: discovery/call disappear, live MCP refuses, history and recorded facts stay readable.
  cliJson("tools", "disable", "@arc-loop/audit", "--tool", "audit-atif", "--json");
  const disabledList = cliJson("tools", "list", "--json");
  assert.equal(byId(disabledList, "audit-atif").state, "disabled");
  const prepareDisabled = cliJson("prepare", "--all-tools", "--json");
  assert.equal(byId(prepareDisabled.tools.items, "audit-atif"), undefined);
  assert.doesNotMatch(cli("tools", "call", "--help").stdout, /audit-atif/);
  const callDisabled = cliResult("tools", "call", "audit-atif", "--payload", payload, "--json");
  assert.notEqual(callDisabled.status, 0);
  const mcpDisabled = await rpc("tools/call", { name: "tools_call_audit-atif", arguments: { payload: { atif: positive } } });
  assert.ok(mcpDisabled.error || mcpDisabled.result?.isError, "live MCP refuses a disabled tool");
  mcpChild.stdin.destroy();
  mcpChild.kill();

  const freshMcp = spawn(join(consumer, "node_modules/.bin/arc-loop"), ["--mcp"], { cwd: consumer, env, stdio: ["pipe", "pipe", "pipe"] });
  t.after(() => { freshMcp.stdin.destroy(); freshMcp.kill(); });
  const freshRpc = rpcClient(freshMcp);
  await freshRpc("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "audit-consumer-test-2", version: "1" } });
  freshMcp.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const freshList = await freshRpc("tools/list", {});
  assert.ok(!freshList.result.tools.some((tool) => tool.name === "tools_call_audit-atif"));
  freshMcp.stdin.destroy();
  freshMcp.kill();

  const historyAfter = {
    runs: cliJson("history", "runs", "--json"),
    case: cliJson("history", "case", arc.arcId, "--json"),
  };
  assert.deepEqual(historySignature(historyAfter), historySignature(historyBefore), "built-in history keeps recorded facts across add/call/disable");
  const disabledConnection = historyAfter.case.capabilityLayers.availability.projectConnections.entries.find((entry) => entry.id === "audit-atif");
  assert.equal(disabledConnection.state, "disabled");
  const shown = cliJson("arc", "show", arc.arcId, "--json");
  assert.equal(shown.arcId, arc.arcId);

  // Uninstall also leaves recorded history readable.
  npm("uninstall", "@arc-loop/audit");
  assert.equal(existsSync(join(consumer, "node_modules/@arc-loop/audit")), false);
  const historyUninstalled = {
    runs: cliJson("history", "runs", "--json"),
    case: cliJson("history", "case", arc.arcId, "--json"),
  };
  assert.deepEqual(historySignature(historyUninstalled), historySignature(historyBefore));
  assert.equal(sha256(readFileSync(fakeDb)), fakeDbSha);
});
