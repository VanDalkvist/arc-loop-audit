import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  canonicalBytes, digest, evaluateToolchain, parseAssignmentInstrument, parseLatest, parseReleaseRecord,
  packageSourceSha256, pathInsideProject, sha256Hex, ToolchainError,
} from "./index.mjs";

const TAG = "v0.41.1";
const OBJECT = "946bac9f505ee7c0d9f06c649d82a656cc9e19dd";
const SHA = "97f7a30da82456d0ffe7d2abb05954ac3038c3bfc7c590eb15a0304727f164d7";
const IDENTITY = "c5dfd3d301f9e716e4c7db33b4af8bc98da15eb39fa959930ac4913ffd5f68b3";

const latest = { tag: TAG, tagObject: OBJECT, tagCommit: OBJECT };
const record = { tag: TAG, tagObject: OBJECT, tagCommit: OBJECT, version: "0.41.1", archive: "/cache/archives/arc-loop-v0.41.1.tgz", sha256: SHA };

test("parseLatest accepts only three lines with a stable vMAJOR.MINOR.PATCH tag", () => {
  assert.deepEqual(parseLatest(TAG + "\n" + OBJECT + "\n" + OBJECT + "\n"), latest);
  for (const bad of ["", "v0.41.1\n" + OBJECT, "v0.41.1-rc.1\n" + OBJECT + "\n" + OBJECT, "0.41.1\n" + OBJECT + "\n" + OBJECT, "v0.41.1\nabc\n" + OBJECT]) {
    assert.throws(() => parseLatest(bad), (error) => error instanceof ToolchainError && error.code === "INVALID_LATEST_OUTPUT");
  }
});

test("parseReleaseRecord binds tag, commit, version, archive and sha256", () => {
  assert.deepEqual(parseReleaseRecord(JSON.stringify(record)), record);
  for (const bad of [
    "not json",
    JSON.stringify({ ...record, version: "0.41.2" }),
    JSON.stringify({ ...record, tagCommit: "abc" }),
    JSON.stringify({ ...record, sha256: "not-a-hash" }),
    JSON.stringify({ ...record, archive: "" }),
  ]) assert.throws(() => parseReleaseRecord(bad), (error) => error instanceof ToolchainError && error.code === "INVALID_RELEASE_RECORD");
});

test("parseAssignmentInstrument requires a 64-hex instrument.sourceSha256", () => {
  assert.equal(parseAssignmentInstrument(JSON.stringify({ instrument: { sourceSha256: IDENTITY } })), IDENTITY);
  for (const bad of ["not json", "{}", JSON.stringify({ instrument: {} }), JSON.stringify({ instrument: { sourceSha256: "abc" } })]) {
    assert.throws(() => parseAssignmentInstrument(bad), (error) => error instanceof ToolchainError && error.code === "INVALID_ASSIGNMENT");
  }
});

test("canonical bytes and digest are deterministic with sorted keys", () => {
  assert.equal(canonicalBytes({ b: 1, a: 2 }), '{\n  "a": 2,\n  "b": 1\n}\n');
  assert.equal(digest({ b: 1, a: 2 }), sha256Hex('{\n  "a": 2,\n  "b": 1\n}\n'));
});

test("packageSourceSha256 matches the arc-loop build identity scope and changes with dist bytes", (t) => {
  const root = mkdtempSync(join(tmpdir(), "toolchain-fixture-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "dist", "nested"), { recursive: true });
  mkdirSync(join(root, "dist", "fixtures"), { recursive: true });
  writeFileSync(join(root, "package.json"), JSON.stringify({ name: "arc-loop", version: "0.41.1" }));
  writeFileSync(join(root, "dist", "dependency-input.json"), "{}");
  writeFileSync(join(root, "dist", "a.js"), "export const a = 1;\n");
  writeFileSync(join(root, "dist", "nested", "b.js"), "export const b = 2;\n");
  writeFileSync(join(root, "dist", "skip.test.js"), "ignored test\n");
  writeFileSync(join(root, "dist", "fixtures", "c.js"), "ignored fixture\n");
  const files = ["dist/a.js", "dist/dependency-input.json", "dist/nested/b.js", "package.json"]
    .map((path) => ({ path, sha256: sha256Hex(readFileSync(join(root, path))) }));
  const expected = digest(files);
  assert.equal(packageSourceSha256(root), expected);
  writeFileSync(join(root, "dist", "nested", "b.js"), "export const b = 3;\n");
  assert.notEqual(packageSourceSha256(root), expected);
});

const base = { latest, record, archiveSha256: SHA, archiveIdentity: IDENTITY };
const installed = { version: "0.41.1", identity: IDENTITY, cliVersion: "0.41.1" };

test("evaluateToolchain: current, absent, stale, identity mismatch, CLI mismatch, record/archive errors", () => {
  assert.equal(evaluateToolchain({ ...base, installed }).code, 0);
  assert.equal(evaluateToolchain({ ...base, installed }).status, "current");
  assert.equal(evaluateToolchain({ ...base, installed: null }).code, 4);
  assert.equal(evaluateToolchain({ ...base, installed: { ...installed, version: "0.32.0" } }).code, 3);
  const headBuild = evaluateToolchain({ ...base, installed: { ...installed, identity: "a".repeat(64) } });
  assert.equal(headBuild.code, 5);
  assert.match(headBuild.message, /differs from the v0.41.1 archive build/);
  assert.equal(evaluateToolchain({ ...base, installed: { ...installed, cliVersion: "0.32.0" } }).code, 5);
  assert.equal(evaluateToolchain({ ...base, record: { ...record, tagCommit: "f".repeat(40) }, installed }).code, 1);
  assert.equal(evaluateToolchain({ ...base, archiveSha256: "0".repeat(64), installed }).code, 1);
  assert.equal(evaluateToolchain({ ...base, installed: { ...installed, identity: "b".repeat(64) } }).status, "mismatch");
});

test("pathInsideProject rejects escapes", () => {
  assert.equal(pathInsideProject("/proj", ".arc-loop/a.json"), "/proj/.arc-loop/a.json");
  assert.throws(() => pathInsideProject("/proj", "../other/a.json"), (error) => error instanceof ToolchainError && error.code === "OUTSIDE_PROJECT");
});
