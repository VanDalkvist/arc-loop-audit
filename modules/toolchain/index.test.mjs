import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, lstatSync, mkdtempSync, mkdirSync, readlinkSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assignmentInsideProject, ensureOwnProviderLink, main, sharedScriptPath, ToolchainError } from "./index.mjs";

const stream = () => { let text = ""; return { write: (chunk) => { text += chunk; }, get text() { return text; } }; };

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "toolchain-wrapper-"));
  const root = realpathSync(dir);
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const script = join(root, "shared", "arc-loop-cli.sh");
  mkdirSync(join(root, "shared"), { recursive: true });
  writeFileSync(script, "#!/bin/sh\n");
  return { root, env: { ARC_LOOP_CLI_SCRIPT: script } };
}

function fakeRun(calls, responses = {}) {
  return (command, args, options = {}) => {
    calls.push({ command, args, options });
    if (command === "git" && args[0] === "rev-parse") return { status: 0, stdout: options.cwd_override ?? calls.top ?? calls.root, stderr: "" };
    const key = args.slice(1).find((part) => ["latest", "check", "install", "run", "restore"].includes(part));
    const response = typeof responses[key] === "function" ? responses[key](args) : responses[key];
    return response ?? { status: 0, stdout: "", stderr: "" };
  };
}

test("sharedScriptPath prefers explicit override and otherwise resolves the workspace sibling", () => {
  assert.equal(sharedScriptPath("/w/arc-loop-audit", { ARC_LOOP_CLI_SCRIPT: "/x/arc-loop-cli.sh" }), "/x/arc-loop-cli.sh");
  assert.equal(sharedScriptPath("/w/arc-loop-audit", {}), "/w/tools/setup/arc-loop-cli.sh");
});

test("assignmentInsideProject rejects escapes", () => {
  assert.equal(assignmentInsideProject("/proj", ".arc-loop/a.json"), "/proj/.arc-loop/a.json");
  assert.throws(() => assignmentInsideProject("/proj", "../other/a.json"), (error) => error instanceof ToolchainError && error.code === "OUTSIDE_PROJECT");
});

test("cwd in another repository is refused before any shared helper call", (t) => {
  const { root, env } = fixture(t);
  const calls = [];
  const other = realpathSync(tmpdir());
  const run = (command, args, options) => {
    calls.push({ command, args });
    if (command === "git") return { status: 0, stdout: other, stderr: "" };
    return { status: 0, stdout: "", stderr: "" };
  };
  const stderr = stream();
  const code = main(["check"], { cwd: other, root, env, stdout: stream(), stderr, run });
  assert.equal(code, 1);
  assert.match(stderr.text, /OUTSIDE_PROJECT/);
  assert.equal(calls.some((call) => call.command === "bash"), false);
});

test("missing shared helper fails closed", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "toolchain-missing-"));
  const root = realpathSync(dir);
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const calls = [];
  const run = (command, args) => {
    calls.push({ command, args });
    if (command === "git") return { status: 0, stdout: root, stderr: "" };
    return { status: 0, stdout: "", stderr: "" };
  };
  const stderr = stream();
  const code = main(["check"], { cwd: root, root, env: {}, stdout: stream(), stderr, run });
  assert.equal(code, 1);
  assert.match(stderr.text, /shared Arc Loop CLI helper not found/);
  assert.equal(calls.some((call) => call.command === "bash"), false);
});

test("check/update/latest/restore delegate to the shared helper with the anchored project root", (t) => {
  const { root, env } = fixture(t);
  const run = (command, args) => {
    if (command === "git") return { status: 0, stdout: root, stderr: "" };
    return { status: args.includes("check") ? 0 : 0, stdout: "ok\n", stderr: "" };
  };
  for (const [argv, expected] of [[["check"], ["check", root]], [["check", "--no-network"], ["check", root, "--no-network"]], [["update"], ["install", root]], [["latest"], ["latest"]], [["restore", "--list"], ["restore", root, "--list"]]]) {
    const calls = [];
    const recording = (command, args) => {
      if (command !== "git") calls.push(args.slice(1));
      return run(command, args);
    };
    const code = main(argv, { cwd: root, root, env, stdout: stream(), stderr: stream(), run: recording });
    assert.equal(code, 0);
    assert.deepEqual(calls, [expected]);
  }
});

test("new work fails closed without installing when the CLI is stale, absent, or mismatched", (t) => {
  const { root, env } = fixture(t);
  for (const staleCode of [3, 4, 5]) {
    const calls = [];
    const run = (command, args) => {
      if (command === "git") return { status: 0, stdout: root, stderr: "" };
      calls.push(args.slice(1));
      return { status: staleCode, stdout: "stale\n", stderr: "" };
    };
    const stderr = stream();
    const code = main(["arc", "show", "arc-000015"], { cwd: root, root, env, stdout: stream(), stderr, run });
    assert.equal(code, staleCode);
    assert.deepEqual(calls, [["check", root]]);
    assert.match(stderr.text, /npm run arc-loop -- update/);
  }
});

test("new work does not run when freshness check fails for a non-stale reason", (t) => {
  const { root, env } = fixture(t);
  for (const failure of [1, 6, 2]) {
    const calls = [];
    const run = (command, args) => {
      if (command === "git") return { status: 0, stdout: root, stderr: "" };
      calls.push(args.slice(1));
      return { status: failure, stdout: "", stderr: "network down\n" };
    };
    const stderr = stream();
    const code = main(["--version"], { cwd: root, root, env, stdout: stream(), stderr, run });
    assert.equal(code, failure);
    assert.equal(calls.length, 1);
    assert.match(stderr.text, /refusing to run/);
  }
});

test("current CLI runs directly without install", (t) => {
  const { root, env } = fixture(t);
  const calls = [];
  const run = (command, args) => {
    if (command === "git") return { status: 0, stdout: root, stderr: "" };
    calls.push(args.slice(1));
    return { status: 0, stdout: "", stderr: "" };
  };
  const code = main(["tools", "list", "--json"], { cwd: root, root, env, stdout: stream(), stderr: stream(), run });
  assert.equal(code, 0);
  assert.deepEqual(calls, [["check", root], ["run", root, "--require-latest", "--", "tools", "list", "--json"]]);
});

test("assigned mode passes the exact assignment file to shared run --assigned", (t) => {
  const { root, env } = fixture(t);
  const assignment = join(root, ".arc-loop", "assignment.json");
  mkdirSync(join(root, ".arc-loop"), { recursive: true });
  writeFileSync(assignment, "{}");
  const calls = [];
  const run = (command, args) => {
    if (command === "git") return { status: 0, stdout: root, stderr: "" };
    calls.push(args.slice(1));
    return { status: 0, stdout: "", stderr: "" };
  };
  const code = main(["assigned", ".arc-loop/assignment.json", "--", "arc", "show", "arc-000015"], { cwd: root, root, env, stdout: stream(), stderr: stream(), run });
  assert.equal(code, 0);
  assert.deepEqual(calls, [["run", root, "--assigned", assignment, "--", "arc", "show", "arc-000015"]]);
  const outside = main(["assigned", "../assignment.json", "--", "--version"], { cwd: root, root, env, stdout: stream(), stderr: stream(), run });
  assert.equal(outside, 1);
  assert.equal(calls.length, 1);
});


const ownProvider = (root, state = "active", name = "@arc-loop/audit") => {
  writeFileSync(join(root, "package.json"), JSON.stringify({ name }));
  writeFileSync(join(root, "arc-loop.tools.json"), JSON.stringify({ schemaVersion: 1, connections: [
    { package: "@arc-loop/audit", id: "audit-evidence-binding", state },
    { package: "@arc-loop/other", id: "another", state: "active" },
  ] }));
  return join(root, "node_modules", "@arc-loop", "audit");
};

test("active own provider creates its exact local link on fresh run and explicit update, idempotently", t => {
  for (const argv of [["tools", "list"], ["update"]]) {
    const {root,env} = fixture(t);
    const link = ownProvider(root);
    const other = join(root, "node_modules", "@arc-loop", "other");
    mkdirSync(other, { recursive: true });
    writeFileSync(join(other, "marker"), "preserve");
    const otherInode = lstatSync(other).ino;
    const calls = [];
    const run = (command,args) => {
      if (command === "git") return { status: 0, stdout: root, stderr: "" };
      calls.push(args.slice(1));
      if (args.includes("run")) assert.equal(realpathSync(link), root);
      return {status:0,stdout:"",stderr:""};
    };
    assert.equal(main(argv,{cwd:root,root,env,stdout:stream(),stderr:stream(),run}),0);
    assert.equal(readlinkSync(link), "../..");
    assert.equal(realpathSync(link),root);
    const inode=lstatSync(link).ino;
    ensureOwnProviderLink(root);
    assert.equal(lstatSync(link).ino,inode);
    assert.equal(lstatSync(other).ino,otherInode);
    assert.ok(existsSync(join(other,"marker")));
    assert.equal(calls.filter(c=>c[0]==="install").length,argv[0]==="update"?1:0);
  }
});

test("inactive or absent own provider and assigned/check/restore do not create or alter links", t => {
  const {root,env}=fixture(t);const link=ownProvider(root,"disabled");
  ensureOwnProviderLink(root);assert.equal(existsSync(link),false);
  ownProvider(root,"active");
  const run=(command,args)=>({status:0,stdout:command==="git"?root:"",stderr:""});
  for(const argv of [["check"],["restore","--list"],["assigned",".arc-loop/assignment.json","--","--version"]]) {
    assert.equal(main(argv,{cwd:root,root,env,stdout:stream(),stderr:stream(),run}),0);
    assert.equal(existsSync(link),false);
  }
  rmSync(join(root,"arc-loop.tools.json"));ensureOwnProviderLink(root);assert.equal(existsSync(link),false);
});

test("wrong provider, foreign link, directory or external parent fail closed without replacement", t => {
  const code=e=>e instanceof ToolchainError&&e.code==="OWN_PROVIDER_LINK";
  { const {root}=fixture(t); const link=ownProvider(root,"active","@arc-loop/other");
    assert.throws(()=>ensureOwnProviderLink(root),code);assert.equal(existsSync(link),false); }
  for(const kind of ["foreign-link","wrong-directory","outside-parent","dangling-link"]) {
    const {root}=fixture(t);const link=ownProvider(root);const foreign=mkdtempSync(join(tmpdir(),"toolchain-foreign-"));t.after(()=>rmSync(foreign,{recursive:true,force:true}));
    if(kind==="outside-parent")symlinkSync(foreign,join(root,"node_modules"),"dir");
    else {mkdirSync(join(root,"node_modules","@arc-loop"),{recursive:true});if(kind==="wrong-directory")mkdirSync(link);else symlinkSync(kind==="dangling-link"?join(foreign,"missing"):foreign,link,"dir");}
    assert.throws(()=>ensureOwnProviderLink(root),code);
    if(kind==="outside-parent")assert.equal(readlinkSync(join(root,"node_modules")),foreign);
    else if(kind==="wrong-directory")assert.equal(lstatSync(link).isDirectory(),true);
    else assert.equal(readlinkSync(link),kind==="dangling-link"?join(foreign,"missing"):foreign);
  }
});


test("unsuccessful shared install or stale check does not create active own provider link", t => {
  const {root,env}=fixture(t);const link=ownProvider(root);
  for(const [argv,status] of [[["tools","list"],3],[["update"],1]]) {
    const run=(command,args)=>({status:command==="git"?0:status,stdout:command==="git"?root:"",stderr:""});
    assert.equal(main(argv,{cwd:root,root,env,stdout:stream(),stderr:stream(),run}),status);
    assert.equal(existsSync(link),false);
  }
});
