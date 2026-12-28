import assert from "node:assert/strict";
import test from "node:test";
import { chmod, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import {
  CANARY_LIST,
  buildSyntheticSnapshot,
  buildWalSnapshotFixture,
  createTempDir,
  fileSha256,
  removeDir,
  snapshotDirState,
} from "./helpers/build-fixture.mjs";
import { assertSnapshotShape } from "./helpers/assert-shape.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";

test("a WAL snapshot with -wal sidecar is read fully without touching source or sidecars", async () => {
  const sourceDir = await createTempDir("arc-loop-pi-reader-src-");
  const snapshotDir = await createTempDir("arc-loop-pi-reader-snap-");
  let fixture;
  try {
    fixture = await buildWalSnapshotFixture(sourceDir, snapshotDir);
    const beforeState = await snapshotDirState(snapshotDir);
    assert.deepEqual(
      beforeState.map((entry) => entry.name),
      ["snapshot.sqlite", "snapshot.sqlite-wal"],
    );
    const sourceMainBefore = await fileSha256(fixture.sourcePath);
    const sourceWalBefore = await fileSha256(fixture.walPath);

    const options = {
      snapshotPath: fixture.snapshotPath,
      allow: { threadIds: [fixture.threadId] },
      limits: { maxThreads: 1, maxEntriesPerThread: 40, maxTasksPerThread: 4 },
    };
    const durable = await readOfflinePiSnapshot({ ...options, mode: "durable-readonly" });
    const sql = await readOfflinePiSnapshot({ ...options, mode: "metadata-sql" });
    const auto = await readOfflinePiSnapshot(options);

    assertSnapshotShape(durable);
    assert.equal(durable.status, "ok");
    assert.deepEqual(durable.issues, []);
    assert.equal(durable.source.completeness, "complete");
    assert.equal(durable.threads[0].entries.length, fixture.count);
    assert.equal(durable.threads[0].completeness, "complete");
    assert.equal(JSON.stringify(durable), JSON.stringify(sql));
    assert.equal(JSON.stringify(durable), JSON.stringify(auto));
    const serialized = JSON.stringify(durable);
    for (const canary of CANARY_LIST) assert.equal(serialized.includes(canary), false);

    const afterState = await snapshotDirState(snapshotDir);
    assert.deepEqual(afterState, beforeState, "source snapshot bytes must not change and no -shm/-wal may be created");
    assert.equal(await fileSha256(fixture.sourcePath), sourceMainBefore);
    assert.equal(await fileSha256(fixture.walPath), sourceWalBefore);
  } finally {
    if (fixture) await fixture.close();
    await removeDir(sourceDir);
    await removeDir(snapshotDir);
  }
});

test("snapshot can live in a read-only directory and closed WAL-mode files gain no sidecars", async () => {
  const dir = await createTempDir();
  const roDir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const roSnapshot = join(roDir, "frozen.sqlite");
    const { copyFile } = await import("node:fs/promises");
    await copyFile(fixture.dbPath, roSnapshot);
    const before = await snapshotDirState(roDir);
    assert.deepEqual(before.map((entry) => entry.name), ["frozen.sqlite"]);
    await chmod(roSnapshot, 0o444);
    await chmod(roDir, 0o555);
    try {
      const options = {
        snapshotPath: roSnapshot,
        allow: { threadIds: [fixture.mainId], roles: { [fixture.mainId]: "main" } },
        limits: { maxThreads: 2, maxEntriesPerThread: 50, maxTasksPerThread: 5 },
      };
      const durable = await readOfflinePiSnapshot({ ...options, mode: "durable-readonly" });
      const sql = await readOfflinePiSnapshot({ ...options, mode: "metadata-sql" });
      assert.equal(JSON.stringify(durable), JSON.stringify(sql));
      assert.equal(durable.threads[0].entries.length, 11);
      assert.deepEqual((await readdir(roDir)).sort(), ["frozen.sqlite"]);
      assert.deepEqual(await snapshotDirState(roDir), before);
    } finally {
      await chmod(roDir, 0o755);
      await chmod(roSnapshot, 0o600);
    }
  } finally {
    await removeDir(dir);
    await removeDir(roDir);
  }
});
