import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import {
  assertSameProject, checkToolchain, gatherRun, installLatest, installedPackage,
  parseAssignmentInstrument, pathInsideProject, resolveCliBin, resolveSharedPaths, ToolchainError,
} from "./index.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

function write(stream, line) { stream.write(line + "\n"); }

function runCli(childArgs, { cwd, stdio = "inherit" }) {
  const bin = resolveCliBin(projectRoot);
  const result = spawnSync(bin, childArgs, { cwd, stdio });
  return result.status ?? 1;
}

function ensureLatest({ env, stdout, stderr, run = gatherRun }) {
  const { sharedScript, cacheHome } = resolveSharedPaths(projectRoot, env);
  let check = checkToolchain({ projectRoot, sharedScript, cacheHome, run });
  if (check.code === 0) return { check, sharedScript, cacheHome };
  if (check.status === "absent" || check.status === "stale") {
    write(stdout, "arc-loop: updating to latest stable Arc Loop CLI via the shared helper: " + check.message);
    const installed = installLatest({ projectRoot, sharedScript, run });
    write(stdout, installed.message);
    if (!installed.ok) {
      write(stderr, "arc-loop: shared install failed; refusing to run an outdated or missing CLI");
      return { check: { code: 1, status: "error", message: "shared install failed" }, sharedScript, cacheHome };
    }
    check = checkToolchain({ projectRoot, sharedScript, cacheHome, run });
  }
  if (check.code !== 0 && check.status === "mismatch") {
    write(stderr, "arc-loop: installed CLI build does not match the latest stable tag archive (not trusting a version string alone).");
    write(stderr, "arc-loop: preserved copies are under " + join(cacheHome, "cli-backups") + " and " + join(cacheHome, "preserved") + "; restore the exact recorded build or move the mismatched .agent-tools/node_modules/arc-loop aside and rerun this command.");
  }
  return { check, sharedScript, cacheHome };
}

function assignedMode(assignmentInput, cliArgs, { stdout, stderr }) {
  const assignmentPath = pathInsideProject(projectRoot, assignmentInput);
  const expected = parseAssignmentInstrument(readFileSync(assignmentPath, "utf8"));
  const installed = installedPackage(projectRoot);
  if (!installed) {
    write(stderr, "arc-loop: assigned run needs its exact recorded CLI, but .agent-tools is absent; restore the build with identity " + expected + " and retry");
    return 4;
  }
  if (installed.identity !== expected) {
    write(stderr, "arc-loop: assigned run expects instrument sourceSha256 " + expected + ", installed build is " + installed.identity + " (version " + installed.version + "); refusing to substitute another CLI");
    write(stderr, "arc-loop: restore the recorded build from .arc-loop-cli/cli-backups or .arc-loop-cli/preserved, or check out the exact version, then retry this command");
    return 5;
  }
  return runCli(cliArgs, { cwd: projectRoot });
}

export function main(argv, { cwd = process.cwd(), env = process.env, stdout = process.stdout, stderr = process.stderr, run = gatherRun } = {}) {
  try {
    const root = assertSameProject(cwd, projectRoot, run);
    const command = argv[0];
    if (command === "check") {
      const { sharedScript, cacheHome } = resolveSharedPaths(root, env);
      const check = checkToolchain({ projectRoot: root, sharedScript, cacheHome, run });
      write(check.code === 0 ? stdout : stderr, check.message);
      return check.code;
    }
    if (command === "latest") {
      const { sharedScript } = resolveSharedPaths(root, env);
      const result = run("bash", [sharedScript, "latest"], { cwd: root });
      if (result.status !== 0) {
        write(stderr, "arc-loop: cannot resolve latest stable Arc Loop tag: " + (result.stderr || result.stdout || "exit " + result.status).trim());
        return 1;
      }
      write(stdout, result.stdout.trim());
      return 0;
    }
    if (command === "update") {
      const { sharedScript, cacheHome } = resolveSharedPaths(root, env);
      const installed = installLatest({ projectRoot: root, sharedScript, run });
      write(installed.ok ? stdout : stderr, installed.message);
      if (!installed.ok) return 1;
      const check = checkToolchain({ projectRoot: root, sharedScript, cacheHome, run });
      write(check.code === 0 ? stdout : stderr, check.message);
      if (check.code === 5) write(stderr, "arc-loop: if the version string already matched, the shared installer kept the mismatched package; move .agent-tools/node_modules/arc-loop aside (keep a backup) and run update again so it installs the verified tag archive.");
      return check.code;
    }
    if (command === "assigned") {
      const assignmentInput = argv[1];
      if (!assignmentInput) {
        write(stderr, "arc-loop: usage: arc-loop assigned <assignment.json> -- <cli args>");
        return 1;
      }
      const rest = argv[2] === "--" ? argv.slice(3) : argv.slice(2);
      return assignedMode(assignmentInput, rest, { stdout, stderr });
    }
    const cliArgs = command === "run" ? argv.slice(1) : argv;
    const { check } = ensureLatest({ env, stdout, stderr, run });
    if (check.code !== 0) {
      if (check.status !== "mismatch") write(stderr, check.message);
      return check.code;
    }
    return runCli(cliArgs, { cwd: root });
  } catch (error) {
    const message = error instanceof ToolchainError ? error.code + ": " + error.message : (error?.message || String(error));
    write(stderr, "arc-loop: " + message);
    return 1;
  }
}
