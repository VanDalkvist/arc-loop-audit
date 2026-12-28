import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import {
  CANARIES,
  buildSyntheticSnapshot,
  createTempDir,
  removeDir,
} from "./helpers/build-fixture.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const offline = join(here, "..", "offline.mjs");

function runCli(args) {
  return spawnSync(process.execPath, [offline, ...args], { encoding: "utf8" });
}

test("offline CLI prints only a valid PortableSnapshot to stdout", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const args = [
      "--snapshot",
      fixture.dbPath,
      "--thread",
      fixture.mainId,
      "--thread",
      fixture.forkId,
      "--role",
      `${fixture.mainId}=main`,
      "--max-threads",
      "4",
      "--max-entries-per-thread",
      "100",
      "--max-tasks-per-thread",
      "10",
      "--mode",
      "durable-readonly",
    ];
    const result = runCli(args);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, "");
    const parsed = JSON.parse(result.stdout);
    const api = await readOfflinePiSnapshot({
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: { maxThreads: 4, maxEntriesPerThread: 100, maxTasksPerThread: 10 },
      mode: "durable-readonly",
    });
    assert.equal(result.stdout, JSON.stringify(api) + "\n");
    assert.equal(JSON.stringify(parsed).includes(CANARIES.userText), false);

    const sqlResult = runCli([...args.slice(0, -1), "metadata-sql"]);
    assert.equal(sqlResult.status, 0, sqlResult.stderr);
    assert.equal(sqlResult.stdout, result.stdout);
  } finally {
    await removeDir(dir);
  }
});

test("offline CLI reports safe codes on stderr and non-zero exit without paths or raw values", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const plain = runCli([]);
    assert.notEqual(plain.status, 0);
    assert.equal(plain.stdout, "");
    assert.deepEqual(JSON.parse(plain.stderr), { error: { code: "INVALID_OPTIONS" } });

    const unknownFlag = runCli(["--mode", "auto", "--unknown", "x"]);
    assert.notEqual(unknownFlag.status, 0);
    assert.deepEqual(JSON.parse(unknownFlag.stderr), { error: { code: "INVALID_OPTIONS" } });

    const limits = runCli([
      "--snapshot",
      fixture.dbPath,
      "--thread",
      fixture.mainId,
      "--max-threads",
      "99",
      "--max-entries-per-thread",
      "10",
      "--max-tasks-per-thread",
      "4",
    ]);
    assert.notEqual(limits.status, 0);
    assert.equal(limits.stdout, "");
    assert.deepEqual(JSON.parse(limits.stderr), { error: { code: "LIMIT_OUT_OF_RANGE" } });

    const missing = join(dir, "missing.sqlite");
    const missingResult = runCli([
      "--snapshot",
      missing,
      "--thread",
      fixture.mainId,
      "--max-threads",
      "2",
      "--max-entries-per-thread",
      "10",
      "--max-tasks-per-thread",
      "4",
    ]);
    assert.notEqual(missingResult.status, 0);
    assert.equal(missingResult.stdout, "");
    assert.equal(missingResult.stderr.includes(missing), false);
    assert.deepEqual(JSON.parse(missingResult.stderr), { error: { code: "SNAPSHOT_NOT_FOUND" } });

    const serverDir = join(dir, "server");
    await mkdir(serverDir);
    const serverStore = join(serverDir, "store.sqlite");
    await writeFile(serverStore, "not a database");
    const serverResult = runCli([
      "--snapshot",
      serverStore,
      "--thread",
      fixture.mainId,
      "--max-threads",
      "2",
      "--max-entries-per-thread",
      "10",
      "--max-tasks-per-thread",
      "4",
    ]);
    assert.notEqual(serverResult.status, 0);
    assert.equal(serverResult.stdout, "");
    assert.equal(serverResult.stderr.includes(serverStore), false);
    assert.deepEqual(JSON.parse(serverResult.stderr), { error: { code: "SERVER_STORE_REFUSED" } });
  } finally {
    await removeDir(dir);
  }
});

test("offline CLI returns valid unsupported snapshot JSON with exit 0 for a foreign SQLite file", async () => {
  const dir = await createTempDir();
  try {
    const foreign = join(dir, "foreign.sqlite");
    const db = new DatabaseSync(foreign);
    db.exec("CREATE TABLE foreign_rows (value TEXT)");
    db.prepare("INSERT INTO foreign_rows VALUES (?)").run(CANARIES.foreignSecret);
    db.close();
    const result = runCli([
      "--snapshot",
      foreign,
      "--thread",
      "1",
      "--max-threads",
      "2",
      "--max-entries-per-thread",
      "10",
      "--max-tasks-per-thread",
      "4",
    ]);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, "");
    const snapshot = JSON.parse(result.stdout);
    assert.equal(snapshot.status, "unsupported");
    assert.deepEqual(snapshot.issues, [{ code: "UNSUPPORTED_STORE_SCHEMA" }]);
    assert.equal(result.stdout.includes(CANARIES.foreignSecret), false);
  } finally {
    await removeDir(dir);
  }
});
