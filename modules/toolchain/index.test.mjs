import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assignmentInsideProject, main, sharedScriptPath, ToolchainError } from "./index.mjs";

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

test("new work checks first and installs before running when stale or absent", (t) => {
  const { root, env } = fixture(t);
  for (const staleCode of [3, 4, 5]) {
    const calls = [];
    const run = (command, args) => {
      if (command === "git") return { status: 0, stdout: root, stderr: "" };
      calls.push(args.slice(1));
      if (args[1] === "check") return { status: staleCode, stdout: "stale\n", stderr: "" };
      return { status: 0, stdout: "", stderr: "" };
    };
    const code = main(["arc", "show", "arc-000015"], { cwd: root, root, env, stdout: stream(), stderr: stream(), run });
    assert.equal(code, 0);
    assert.deepEqual(calls, [["check", root], ["install", root], ["run", root, "--require-latest", "--", "arc", "show", "arc-000015"]]);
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
