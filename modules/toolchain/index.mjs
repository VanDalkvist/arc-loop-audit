import { existsSync, lstatSync, mkdirSync, readFileSync, readlinkSync, realpathSync, symlinkSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Development-only, thin project adapter over the shared workspace helper
// (~/Projects/tools/setup/arc-loop-cli.sh, override ARC_LOOP_CLI_SCRIPT).
// The helper owns stable tag resolution, archive build, build identity,
// install/restore and the installed CLI launch. This module only anchors the
// command to this checkout (current directory and project root are the same
// project), refuses a missing shared helper, and passes explicit project paths.
// Nothing here is imported by the audit package runtime, sensor, report,
// semantics or semantic-result entries; no network or dependency is added there.

export class ToolchainError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "ToolchainError";
    this.code = code;
  }
}

const moduleRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

export function projectRoot() {
  return moduleRoot;
}

export function sharedScriptPath(root, env = {}) {
  return env.ARC_LOOP_CLI_SCRIPT || join(dirname(root), "tools", "setup", "arc-loop-cli.sh");
}

export function defaultRun(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", ...options });
  if (options.stdio === "inherit") return { status: result.status ?? 1, stdout: "", stderr: "" };
  return { status: result.status ?? 1, stdout: result.stdout ?? "", stderr: result.stderr ?? "" };
}

function write(stream, text) {
  if (text) stream.write(text.endsWith("\n") ? text : text + "\n");
}

export function assertSameProject(cwd, root, run) {
  const expected = realpathSync(root);
  const top = run("git", ["rev-parse", "--show-toplevel"], { cwd });
  if (top.status !== 0)
    throw new ToolchainError("OUTSIDE_PROJECT", "cannot resolve the Git project of the current directory");
  const actual = realpathSync(top.stdout.trim());
  if (actual !== expected)
    throw new ToolchainError("OUTSIDE_PROJECT", "current directory belongs to " + actual + ", not " + expected + "; run this command inside the project checkout");
  return expected;
}

export function assignmentInsideProject(root, inputPath) {
  const resolved = resolve(root, inputPath);
  const rel = relative(root, resolved);
  if (rel === "" || rel === ".." || rel.startsWith(".." + sep) || rel.startsWith(sep))
    throw new ToolchainError("OUTSIDE_PROJECT", "assignment path must stay inside the project checkout");
  return resolved;
}

// Native Arc Loop resolves providers through explicit project node_modules before
// resolving package exports (including this checkout's self-reference). Only
// connect this checkout's selected own provider; never install or repin it here.
export function ensureOwnProviderLink(root) {
  const rootPath = realpathSync(root);
  const fail = message => { throw new ToolchainError("OWN_PROVIDER_LINK", message); };
  const stat = path => {
    try { return lstatSync(path); }
    catch (error) { if (error.code === "ENOENT") return null; throw error; }
  };
  const json = (path, label) => {
    if (!stat(path)?.isFile()) fail(label + " must be a regular project file");
    try { return JSON.parse(readFileSync(path, "utf8")); }
    catch { return fail("invalid " + label); }
  };
  const configPath = join(rootPath, "arc-loop.tools.json");
  if (!stat(configPath)) return false;
  const config = json(configPath, "arc-loop.tools.json");
  if (!Array.isArray(config?.connections)) fail("invalid project tool connections");
  if (!config.connections.some(row => row?.package === "@arc-loop/audit" && row.id === "audit-evidence-binding" && row.state === "active")) return false;
  if (json(join(rootPath, "package.json"), "package.json")?.name !== "@arc-loop/audit") fail("own provider package name does not match");

  const modules = join(rootPath, "node_modules");
  const scope = join(modules, "@arc-loop");
  for (const dir of [modules, scope]) {
    if (!stat(dir)) {
      try { mkdirSync(dir); }
      catch (error) { if (error.code !== "EEXIST") throw error; }
    }
    // Refuse even a symlink into the checkout: the fixed relative link relies
    // on these two exact physical parent directories, not a redirected path.
    if (!stat(dir)?.isDirectory() || realpathSync(dir) !== dir) fail("provider parent is not its expected project directory");
  }
  const link = join(scope, "audit");
  if (!stat(link)) {
    try { symlinkSync("../..", link, "dir"); }
    catch (error) { if (error.code !== "EEXIST") throw error; }
  }
  if (!stat(link)?.isSymbolicLink() || readlinkSync(link) !== "../.." || realpathSync(link) !== rootPath)
    fail("existing own provider entry is not the expected checkout link; refusing replacement");
  return true;
}

const forward = (result, stdout, stderr) => {
  if (result.stdout) stdout.write(result.stdout);
  if (result.stderr) stderr.write(result.stderr);
  return result.status;
};

export function main(argv, { cwd = process.cwd(), env = process.env, stdout = process.stdout, stderr = process.stderr, run = defaultRun, root = moduleRoot } = {}) {
  try {
    const rootPath = assertSameProject(cwd, root, run);
    const sharedScript = sharedScriptPath(rootPath, env);
    if (!existsSync(sharedScript)) {
      write(stderr, "arc-loop: shared Arc Loop CLI helper not found at " + sharedScript + "; set ARC_LOOP_CLI_SCRIPT (do not add a private installer)");
      return 1;
    }
    const shared = (args, options = {}) => run("bash", [sharedScript, ...args], { cwd: rootPath, ...options });
    const command = argv[0];
    if (command === "check")
      return forward(shared(["check", rootPath, ...argv.slice(1)], { stdio: "inherit" }), stdout, stderr);
    if (command === "latest")
      return forward(shared(["latest"], { stdio: "inherit" }), stdout, stderr);
    if (command === "update") {
      const status = forward(shared(["install", rootPath], { stdio: "inherit" }), stdout, stderr);
      if (status === 0) ensureOwnProviderLink(rootPath);
      return status;
    }
    if (command === "restore")
      return forward(shared(["restore", rootPath, ...argv.slice(1)], { stdio: "inherit" }), stdout, stderr);
    if (command === "assigned") {
      const input = argv[1];
      if (!input) {
        write(stderr, "arc-loop: usage: arc-loop assigned <assignment.json> -- <cli args>");
        return 1;
      }
      const assignment = assignmentInsideProject(rootPath, input);
      const rest = argv[2] === "--" ? argv.slice(3) : argv.slice(2);
      return forward(shared(["run", rootPath, "--assigned", assignment, "--", ...rest], { stdio: "inherit" }), stdout, stderr);
    }
    const cliArgs = command === "run" ? argv.slice(1) : argv;
    // New work start: check freshness and build identity through the shared helper.
    // Never replace the CLI silently inside a call; updating is an explicit between-works action.
    const check = shared(["check", rootPath]);
    if (check.status !== 0) {
      if (check.stdout) stderr.write(check.stdout);
      if (check.stderr) stderr.write(check.stderr);
      if (check.status === 3 || check.status === 4 || check.status === 5)
        write(stderr, "arc-loop: refusing to run: the installed CLI is not the verified latest stable build. Between works run: npm run arc-loop -- update");
      else
        write(stderr, "arc-loop: refusing to run without a verified current stable CLI");
      return check.status || 1;
    }
    ensureOwnProviderLink(rootPath);
    // shared run re-checks freshness/identity and anchors cwd to the project root; diagnostics go to stderr.
    return forward(shared(["run", rootPath, "--require-latest", "--", ...cliArgs], { stdio: "inherit" }), stdout, stderr);
  } catch (error) {
    const message = error instanceof ToolchainError
      ? error.code + ": " + error.message
      : (error && error.message ? error.message : String(error));
    write(stderr, "arc-loop: " + message);
    return 1;
  }
}
