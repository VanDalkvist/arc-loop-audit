import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve, sep } from "node:path";

// Development-only toolchain helpers for this project's pinned Arc Loop CLI.
// Nothing in this module is imported by the audit package runtime, sensor,
// report, semantics or semantic-result entries, and tests never use the network.

export class ToolchainError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "ToolchainError";
    this.code = code;
  }
}

export const canonicalBytes = (value) =>
  JSON.stringify(value, (_key, item) =>
    item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]]))
      : item, 2) + "\n";

export const sha256Hex = (bytes) => createHash("sha256").update(bytes).digest("hex");

export const digest = (value) => sha256Hex(canonicalBytes(value));

const SHA = /^[0-9a-f]{40,64}$/u;
const STABLE_TAG = /^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/u;

export function parseLatest(stdout) {
  const lines = String(stdout).split(/\r?\n/u).map((line) => line.trim()).filter(Boolean);
  if (lines.length !== 3) throw new ToolchainError("INVALID_LATEST_OUTPUT", "latest stable output must contain tag, tag object and commit");
  const [tag, tagObject, tagCommit] = lines;
  if (!STABLE_TAG.test(tag)) throw new ToolchainError("INVALID_LATEST_OUTPUT", "latest stable tag is not vMAJOR.MINOR.PATCH without prerelease or build metadata");
  if (!SHA.test(tagObject) || !SHA.test(tagCommit)) throw new ToolchainError("INVALID_LATEST_OUTPUT", "latest stable object/commit is not a full Git id");
  return { tag, tagObject, tagCommit };
}

export function parseReleaseRecord(text) {
  let record;
  try { record = JSON.parse(String(text)); }
  catch { throw new ToolchainError("INVALID_RELEASE_RECORD", "release record is not JSON"); }
  if (!record || typeof record !== "object" || Array.isArray(record))
    throw new ToolchainError("INVALID_RELEASE_RECORD", "release record must be an object");
  const { tag, tagObject, tagCommit, version, archive, sha256 } = record;
  if (typeof tag !== "string" || !STABLE_TAG.test(tag) || version !== tag.slice(1))
    throw new ToolchainError("INVALID_RELEASE_RECORD", "release record tag/version mismatch");
  if (typeof tagObject !== "string" || !SHA.test(tagObject) || typeof tagCommit !== "string" || !SHA.test(tagCommit))
    throw new ToolchainError("INVALID_RELEASE_RECORD", "release record object/commit is invalid");
  if (typeof archive !== "string" || archive.length === 0 || typeof sha256 !== "string" || !/^[0-9a-f]{64}$/u.test(sha256))
    throw new ToolchainError("INVALID_RELEASE_RECORD", "release record archive/sha256 is invalid");
  return { tag, tagObject, tagCommit, version, archive, sha256 };
}

export function parseAssignmentInstrument(text) {
  let assignment;
  try { assignment = JSON.parse(String(text)); }
  catch { throw new ToolchainError("INVALID_ASSIGNMENT", "assignment is not JSON"); }
  const sourceSha256 = assignment?.instrument?.sourceSha256;
  if (typeof sourceSha256 !== "string" || !/^[0-9a-f]{64}$/u.test(sourceSha256))
    throw new ToolchainError("INVALID_ASSIGNMENT", "assignment has no instrument.sourceSha256");
  return sourceSha256;
}

const production = (path) =>
  !path.startsWith("src/skills/") && !path.split("/").includes("fixtures") &&
  !path.endsWith(".test.ts") && !path.endsWith(".test.js");

// Same build identity as arc-loop's identifyInstrument for an emitted dist package:
// package.json plus every production file under dist (including dist/dependency-input.json).
export function packageSourceSha256(root) {
  const rootPath = resolve(root);
  for (const required of ["package.json", "dist/dependency-input.json"]) {
    if (!lstatSync(join(rootPath, required)).isFile())
      throw new ToolchainError("UNSUPPORTED_INSTRUMENT_FILE", "installed package lacks " + required);
  }
  const files = ["package.json"];
  function walk(dir) {
    if (!lstatSync(join(rootPath, dir)).isDirectory())
      throw new ToolchainError("UNSUPPORTED_INSTRUMENT_FILE", "missing directory " + dir);
    for (const entry of readdirSync(join(rootPath, dir), { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (!production(path)) continue;
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile()) files.push(path);
      else throw new ToolchainError("UNSUPPORTED_INSTRUMENT_FILE", "unexpected entry " + path);
    }
  }
  walk("dist");
  const manifest = files.sort().map((path) => ({ path, sha256: sha256Hex(readFileSync(join(rootPath, path))) }));
  return digest(manifest);
}

export function sha256File(path) {
  return sha256Hex(readFileSync(path));
}

export function archivePackageSourceSha256(archivePath) {
  const temporary = mkdtempSync(join(tmpdir(), "arc-loop-archive-identity-"));
  try {
    const extracted = spawnSync("tar", ["-xzf", archivePath, "-C", temporary, "package/package.json", "package/dist"], {
      encoding: "utf8",
    });
    if (extracted.status !== 0)
      throw new ToolchainError("ARCHIVE_EXTRACT_FAILED", "cannot extract tag archive: " + (extracted.stderr || "").trim());
    return packageSourceSha256(join(temporary, "package"));
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

// Pure evaluation over gathered facts so behavior is testable without network or a real archive.
export function evaluateToolchain({ latest, record, archiveSha256, archiveIdentity, installed }) {
  if (!latest || typeof latest.tag !== "string")
    return { code: 1, status: "error", message: "latest stable tag was not resolved" };
  if (!record)
    return { code: 1, status: "error", message: "release record for " + latest.tag + " is missing; run the shared archive step" };
  if (record.tag !== latest.tag || record.tagObject !== latest.tagObject || record.tagCommit !== latest.tagCommit)
    return { code: 1, status: "error", message: "release record does not match resolved latest stable tag " + latest.tag + " (" + latest.tagCommit + ")" };
  if (typeof archiveSha256 !== "string" || archiveSha256 !== record.sha256)
    return { code: 1, status: "error", message: "cached archive sha256 does not match release record for " + latest.tag };
  if (typeof archiveIdentity !== "string" || !/^[0-9a-f]{64}$/u.test(archiveIdentity))
    return { code: 1, status: "error", message: "tag archive identity could not be computed for " + latest.tag };
  if (!installed)
    return { code: 4, status: "absent", message: "no installed Arc Loop CLI; latest stable is " + latest.tag + " (" + latest.tagCommit + ")" };
  if (installed.version !== record.version)
    return { code: 3, status: "stale", message: "installed " + installed.version + ", latest stable " + latest.tag + " (" + latest.tagCommit + ")" };
  if (installed.identity !== archiveIdentity)
    return { code: 5, status: "mismatch", message: "installed build " + installed.identity + " differs from the " + latest.tag + " archive build " + archiveIdentity + " although the version string matches; this can be an untagged main HEAD build and must not be used as the stable tag" };
  if (installed.cliVersion !== record.version)
    return { code: 5, status: "mismatch", message: "installed CLI reports " + JSON.stringify(installed.cliVersion) + ", expected " + record.version };
  return { code: 0, status: "current", message: "current: " + record.version + " == latest stable " + latest.tag + " (" + latest.tagCommit + ") archive " + archiveSha256 + " identity " + archiveIdentity };
}

export function gatherRun(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: "utf8", ...options });
  return { status: result.status ?? 1, stdout: result.stdout ?? "", stderr: result.stderr ?? "", error: result.error };
}

export function installedPackage(projectRoot) {
  const packageRoot = join(projectRoot, ".agent-tools", "node_modules", "arc-loop");
  const binPath = join(projectRoot, ".agent-tools", "node_modules", ".bin", "arc-loop");
  if (!existsSync(join(packageRoot, "package.json")) || !existsSync(binPath)) return null;
  let version;
  try { version = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")).version; }
  catch { throw new ToolchainError("INVALID_INSTALLED_PACKAGE", "installed arc-loop package.json is unreadable"); }
  const identity = packageSourceSha256(packageRoot);
  const cli = gatherRun(binPath, ["--version"], { cwd: projectRoot });
  return { version, identity, cliVersion: cli.status === 0 ? cli.stdout.trim() : "(failed: " + (cli.stderr || cli.error?.message || "exit " + cli.status) + ")" };
}

export function resolveSharedPaths(projectRoot, env = {}) {
  const workspaceRoot = dirname(resolve(projectRoot));
  const sharedScript = env.ARC_LOOP_CLI_SCRIPT || join(workspaceRoot, "tools", "setup", "arc-loop-cli.sh");
  const cacheHome = env.ARC_LOOP_CLI_HOME || join(workspaceRoot, ".arc-loop-cli");
  return { sharedScript, cacheHome };
}

export function checkToolchain({ projectRoot, sharedScript, cacheHome, run = gatherRun, readFile = (path) => readFileSync(path, "utf8") }) {
  if (!existsSync(sharedScript))
    return { code: 1, status: "error", message: "shared Arc Loop CLI helper not found at " + sharedScript + "; set ARC_LOOP_CLI_SCRIPT (do not add a private installer)" };
  const latestResult = run("bash", [sharedScript, "latest"], { cwd: projectRoot });
  if (latestResult.status !== 0)
    return { code: 1, status: "error", message: "cannot resolve latest stable Arc Loop tag: " + (latestResult.stderr || latestResult.stdout || "exit " + latestResult.status).trim() };
  let latest;
  try { latest = parseLatest(latestResult.stdout); }
  catch (error) { return { code: 1, status: "error", message: error.message }; }
  const recordPath = join(cacheHome, "releases", latest.tag + ".json");
  if (!existsSync(recordPath))
    return { code: 1, status: "error", message: "release record missing at " + recordPath + " for latest stable " + latest.tag + "; run the shared archive step" };
  let record;
  try { record = parseReleaseRecord(readFile(recordPath)); }
  catch (error) { return { code: 1, status: "error", message: error.message }; }
  if (!existsSync(record.archive))
    return { code: 1, status: "error", message: "cached archive missing for " + latest.tag + ": " + record.archive };
  let archiveSha256;
  try { archiveSha256 = sha256File(record.archive); }
  catch (error) { return { code: 1, status: "error", message: "cannot read cached archive: " + error.message }; }
  if (archiveSha256 !== record.sha256)
    return evaluateToolchain({ latest, record, archiveSha256, archiveIdentity: "", installed: null });
  let archiveIdentity;
  try { archiveIdentity = archivePackageSourceSha256(record.archive); }
  catch (error) { return { code: 1, status: "error", message: error.message }; }
  let installed;
  try { installed = installedPackage(projectRoot); }
  catch (error) { return { code: 1, status: "error", message: error.message }; }
  return { ...evaluateToolchain({ latest, record, archiveSha256, archiveIdentity, installed }), latest, record, archiveSha256, archiveIdentity, installed };
}

export function installLatest({ projectRoot, sharedScript, run = gatherRun }) {
  if (!existsSync(sharedScript))
    return { ok: false, message: "shared Arc Loop CLI helper not found at " + sharedScript };
  const result = run("bash", [sharedScript, "install", projectRoot], { cwd: projectRoot });
  const output = (result.stdout + result.stderr).trim();
  return { ok: result.status === 0, status: result.status, message: output };
}

export function projectRootFromModule(moduleUrl) {
  return resolve(dirname(new URL(moduleUrl).pathname), "../..");
}

export function assertSameProject(cwd, projectRoot, run = gatherRun) {
  const expected = realpathSync(projectRoot);
  const top = run("git", ["rev-parse", "--show-toplevel"], { cwd });
  if (top.status !== 0)
    throw new ToolchainError("OUTSIDE_PROJECT", "cannot resolve the Git project of the current directory");
  const actual = realpathSync(top.stdout.trim());
  if (actual !== expected)
    throw new ToolchainError("OUTSIDE_PROJECT", "current directory belongs to " + actual + ", not " + expected + "; run this command inside the project checkout");
  return expected;
}

export function pathInsideProject(projectRoot, inputPath) {
  const resolved = resolve(projectRoot, inputPath);
  const rel = relative(projectRoot, resolved);
  if (rel === "" || rel.startsWith(".." + sep) || rel === ".." || rel.startsWith(sep))
    throw new ToolchainError("OUTSIDE_PROJECT", "assignment path must stay inside the project checkout");
  return resolved;
}

export function resolveCliBin(projectRoot) {
  const binPath = join(projectRoot, ".agent-tools", "node_modules", ".bin", "arc-loop");
  if (!existsSync(binPath)) throw new ToolchainError("CLI_ABSENT", "installed Arc Loop CLI is missing at " + binPath + "; run the shared installer");
  return binPath;
}

export const EXIT_OK = 0;
export const EXIT_ERROR = 1;
export const EXIT_STALE = 3;
export const EXIT_ABSENT = 4;
export const EXIT_MISMATCH = 5;
