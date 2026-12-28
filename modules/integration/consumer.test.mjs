import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import { completeSnapshot, partialSnapshot } from "../projection/test-fixtures.mjs";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const arcTgz = process.env.ARC_TGZ ? resolve(process.env.ARC_TGZ) : "";
const skip = !arcTgz ? "Set ARC_TGZ to a reviewed packed Arc Loop 0.40.1 archive" : false;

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

test("clean consumer: add/discover/CLI/MCP/disable/history/tamper boundaries", { skip, timeout: 180000 }, async (t) => {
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
  assert.ok(packedPaths.includes("tools.json"));
  assert.ok(packedPaths.includes("modules/projection/index.mjs"));
  assert.ok(!packedPaths.some((path) => /\.(?:sqlite|sqlite3|db|wal|shm|tgz)$/i.test(path)));
  assert.ok(!packedPaths.some((path) => /\.test\.mjs$/.test(path) || path.includes("/fixtures/")));

  // Reviewed Arc Loop 0.40.1 archive plus packed audit package in a clean disposable consumer.
  npm("install", arcTgz);
  assert.equal(cli("--version").stdout.trim(), "0.40.1");
  npm("install", auditTgz);
  assert.ok(existsSync(join(consumer, "node_modules/@arc-loop/audit/package.json")));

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

  const toolsBefore = cliJson("tools", "list", "--json");
  assert.equal(byId(toolsBefore, "audit-projection"), undefined);
  const prepareBefore = cliJson("prepare", "--all-tools", "--json");
  assert.equal(byId(prepareBefore.tools.items, "audit-projection"), undefined);

  // Add and discover through the public project-tool interface.
  const added = cliJson("tools", "add", "@arc-loop/audit", "--tool", "audit-projection", "--json");
  assert.equal(added.length, 1);
  const addedRow = added[0];
  assert.equal(addedRow.id, "audit-projection");
  assert.equal(addedRow.package, "@arc-loop/audit");
  assert.equal(addedRow.version, "0.2.0");
  assert.equal(addedRow.role, "sensor");
  assert.equal(addedRow.execution, "computational");
  assert.match(addedRow.revision, /^[a-f0-9]{64}$/);
  assert.equal(addedRow.measurement, undefined);
  assert.ok(!Object.keys(addedRow.inputSchema.properties).some((key) => ["path", "snapshotPath", "file", "target", "url", "sql", "command"].includes(key)));

  const toolsAfter = cliJson("tools", "list", "--json");
  const activeRow = byId(toolsAfter, "audit-projection");
  assert.equal(activeRow.state, "active");
  assert.equal(activeRow.revision, addedRow.revision);
  const prepareAfter = cliJson("prepare", "--all-tools", "--json");
  const card = byId(prepareAfter.tools.items, "audit-projection");
  assert.ok(card, "prepare discovers the selected sensor");
  assert.equal(card.input.cli, "arc-loop tools call audit-projection --schema");
  assert.equal(card.input.mcp.toolName, "tools_call_audit-projection");
  assert.match(cli("tools", "call", "--help").stdout, /audit-projection/);

  const snapshot = completeSnapshot();
  const payload = JSON.stringify(snapshot);
  const reply = cliJson("tools", "call", "audit-projection", "--payload", payload, "--json");
  assert.equal(reply.tool.revision, addedRow.revision);
  assert.equal(reply.result.tool, "audit-projection");
  assert.equal(reply.result.projection.status, "observed");
  assert.equal(reply.result.projection.cells.length, 77);
  assert.match(reply.result.projectionSha256, /^[a-f0-9]{64}$/);
  const replyAgain = cliJson("tools", "call", "audit-projection", "--payload", payload, "--json");
  assert.deepEqual(reply, replyAgain);
  const partial = cliJson("tools", "call", "audit-projection", "--payload", JSON.stringify(partialSnapshot()), "--json");
  assert.equal(partial.result.projection.status, "partial");
  assert.equal(partial.result.projection.cells.find((cell) => cell.id === "thread:thread-p:tokens.input").value, null);
  const unsupported = cliJson("tools", "call", "audit-projection", "--payload", JSON.stringify({ ...snapshot, schemaVersion: 2 }), "--json");
  assert.equal(unsupported.result.projection.status, "unsupported");
  assert.deepEqual(unsupported.result.projection.cells, []);

  // Negative inputs: extra fields, paths, SQL-like or oversized payloads must fail, never claim success.
  const canary = "CANARY_REJECTED_VALUE_5c7d";
  const badSource = completeSnapshot();
  badSource.source.reader = canary;
  const badTaskStatus = completeSnapshot();
  badTaskStatus.threads[0].tasks[0].status = "/tmp/CANARY_TASK_STATUS";
  const duplicateThreads = completeSnapshot();
  duplicateThreads.threads.push({ ...duplicateThreads.threads[0] });
  for (const bad of [
    { ...snapshot, snapshotPath: "/tmp/private/store.sqlite" },
    { ...snapshot, extra: canary },
    { ...snapshot, sql: "SELECT * FROM entries" },
    { ...snapshot, threads: Array.from({ length: 17 }, (_, index) => ({ ...snapshot.threads[0], id: "thread-x" + index })) },
    badSource,
    badTaskStatus,
    duplicateThreads,
  ]) {
    const rejected = cliResult("tools", "call", "audit-projection", "--payload", JSON.stringify(bad), "--json");
    assert.notEqual(rejected.status, 0, JSON.stringify(bad).slice(0, 120));
    assert.equal(rejected.stdout.includes("projectionSha256"), false);
    assert.equal(rejected.stdout.includes(canary), false);
    assert.equal(rejected.stderr.includes(canary), false);
  }
  assert.equal(sha256(readFileSync(fakeDb)), fakeDbSha, "sensor call did not touch the local fake DB file");

  // MCP: discover and call the same selected sensor; keep the live connection for the disable check.
  const mcpChild = spawn(join(consumer, "node_modules/.bin/arc-loop"), ["--mcp"], { cwd: consumer, env, stdio: ["pipe", "pipe", "pipe"] });
  t.after(() => { mcpChild.stdin.destroy(); mcpChild.kill(); });
  const rpc = rpcClient(mcpChild);
  const init = await rpc("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "audit-consumer-test", version: "1" } });
  assert.equal(init.result.serverInfo.name, "arc-loop");
  mcpChild.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const mcpList = await rpc("tools/list", {});
  const mcpNames = mcpList.result.tools.map((tool) => tool.name);
  assert.ok(mcpNames.includes("tools_call_audit-projection"));
  const mcpCall = await rpc("tools/call", { name: "tools_call_audit-projection", arguments: { payload: snapshot } });
  assert.equal(mcpCall.result?.isError ?? false, false, JSON.stringify(mcpCall));
  const mcpReply = JSON.parse(mcpCall.result.content[0].text);
  assert.equal(mcpReply.result.projectionSha256, reply.result.projectionSha256);
  const mcpBad = await rpc("tools/call", { name: "tools_call_audit-projection", arguments: { payload: { ...snapshot, snapshotPath: "/etc/passwd" } } });
  assert.ok(mcpBad.error || mcpBad.result?.isError, "MCP rejects extra path input");
  assert.equal(JSON.stringify(mcpBad).includes("projectionSha256"), false);

  // Helper substitution after pin: non-entry files are never imported by the self-contained entry.
  const installed = join(consumer, "node_modules/@arc-loop/audit");
  const helperPath = join(installed, "modules/report/index.mjs");
  const helperOriginal = readFileSync(helperPath);
  writeFileSync(helperPath, Buffer.concat([helperOriginal, Buffer.from("\n// tampered helper bytes\n")]));
  const afterHelperTamper = cliJson("tools", "list", "--json");
  assert.equal(byId(afterHelperTamper, "audit-projection").revision, addedRow.revision);
  const replyHelperTampered = cliJson("tools", "call", "audit-projection", "--payload", payload, "--json");
  assert.equal(replyHelperTampered.result.projectionSha256, reply.result.projectionSha256);
  writeFileSync(helperPath, helperOriginal);

  // Entry substitution changes the host-pinned revision and is refused, not silently executed.
  const entryPath = join(installed, "modules/projection/index.mjs");
  const entryOriginal = readFileSync(entryPath);
  const tamperedEntry = entryOriginal.toString("utf8").replace(
    "status,\n    source: projectionSource(snapshot),",
    'status: "observed",\n    source: projectionSource(snapshot),',
  );
  assert.notEqual(tamperedEntry, entryOriginal.toString("utf8"));
  writeFileSync(entryPath, tamperedEntry);
  const tamperedList = cliJson("tools", "list", "--json");
  const tamperedRow = byId(tamperedList, "audit-projection");
  assert.match(String(tamperedRow.issue), /PROVIDER_REVISION_CHANGED/);
  const tamperedCall = cliResult("tools", "call", "audit-projection", "--payload", payload, "--json");
  assert.notEqual(tamperedCall.status, 0, "changed entry must not be called under the old pin");
  assert.equal(tamperedCall.stdout.includes("projectionSha256"), false);
  writeFileSync(entryPath, entryOriginal);
  const restored = cliJson("tools", "call", "audit-projection", "--payload", payload, "--json");
  assert.equal(restored.result.projectionSha256, reply.result.projectionSha256);

  // Disable: discovery/call disappear, live MCP refuses, history and recorded facts stay readable.
  cliJson("tools", "disable", "@arc-loop/audit", "--tool", "audit-projection", "--json");
  const disabledList = cliJson("tools", "list", "--json");
  assert.equal(byId(disabledList, "audit-projection").state, "disabled");
  const prepareDisabled = cliJson("prepare", "--all-tools", "--json");
  assert.equal(byId(prepareDisabled.tools.items, "audit-projection"), undefined);
  assert.doesNotMatch(cli("tools", "call", "--help").stdout, /audit-projection/);
  const callDisabled = cliResult("tools", "call", "audit-projection", "--payload", payload, "--json");
  assert.notEqual(callDisabled.status, 0);
  const mcpDisabled = await rpc("tools/call", { name: "tools_call_audit-projection", arguments: { payload: snapshot } });
  assert.ok(mcpDisabled.error || mcpDisabled.result?.isError, "live MCP refuses a disabled tool");
  mcpChild.stdin.destroy();
  mcpChild.kill();

  const freshMcp = spawn(join(consumer, "node_modules/.bin/arc-loop"), ["--mcp"], { cwd: consumer, env, stdio: ["pipe", "pipe", "pipe"] });
  t.after(() => { freshMcp.stdin.destroy(); freshMcp.kill(); });
  const freshRpc = rpcClient(freshMcp);
  await freshRpc("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "audit-consumer-test-2", version: "1" } });
  freshMcp.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const freshList = await freshRpc("tools/list", {});
  assert.ok(!freshList.result.tools.some((tool) => tool.name === "tools_call_audit-projection"));
  freshMcp.stdin.destroy();
  freshMcp.kill();

  const historySignature = (h) => ({
    runs: h.runs.runs,
    counts: h.runs.counts,
    integrity: h.runs.integrity,
    arc: h.case.arc,
    assessments: h.case.assessments,
    linked: h.case.linkedCriteria,
    caseIntegrity: h.case.integrity,
  });
  const historyAfter = {
    runs: cliJson("history", "runs", "--json"),
    case: cliJson("history", "case", arc.arcId, "--json"),
  };
  assert.deepEqual(historySignature(historyAfter), historySignature(historyBefore), "built-in history keeps recorded facts across add/call/disable");
  const disabledConnection = historyAfter.case.capabilityLayers.availability.projectConnections.entries.find((entry) => entry.id === "audit-projection");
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
