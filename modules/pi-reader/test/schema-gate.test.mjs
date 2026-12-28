import assert from "node:assert/strict";
import test from "node:test";
import { copyFile } from "node:fs/promises";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  CANARIES,
  buildSyntheticSnapshot,
  createTempDir,
  removeDir,
  fileSha256,
} from "./helpers/build-fixture.mjs";
import { assertSnapshotShape } from "./helpers/assert-shape.mjs";
import { readOfflinePiSnapshot, PiReaderError } from "../index.mjs";

const LIMITS = { maxThreads: 2, maxEntriesPerThread: 20, maxTasksPerThread: 5 };

async function readUnsupported(dbPath, mode = "durable-readonly") {
  const before = await fileSha256(dbPath);
  const snapshot = await readOfflinePiSnapshot({
    snapshotPath: dbPath,
    allow: { threadIds: ["1"] },
    limits: LIMITS,
    mode,
  });
  assert.equal(await fileSha256(dbPath), before);
  assertSnapshotShape(snapshot, { allowEmptyThreads: true });
  assert.equal(snapshot.status, "unsupported");
  assert.equal(snapshot.source.inputFormatVersion, "unknown");
  assert.equal(snapshot.source.storeSchemaVersion, "unknown");
  assert.equal(snapshot.source.completeness, "unknown");
  assert.deepEqual(snapshot.threads, []);
  assert.ok(snapshot.issues.length > 0);
  return snapshot;
}

test("foreign SQLite databases return an explicit unsupported snapshot without reading their data", async () => {
  const dir = await createTempDir();
  try {
    const dbPath = join(dir, "foreign.sqlite");
    const db = new DatabaseSync(dbPath);
    db.exec("CREATE TABLE agent_sessions (name TEXT, secret TEXT)");
    db.prepare("INSERT INTO agent_sessions VALUES (?, ?)").run("synthetic", CANARIES.foreignSecret);
    db.close();
    const snapshot = await readUnsupported(dbPath);
    assert.deepEqual(snapshot.issues, [{ code: "UNSUPPORTED_STORE_SCHEMA" }]);
    assert.equal(JSON.stringify(snapshot).includes(CANARIES.foreignSecret), false);
  } finally {
    await removeDir(dir);
  }
});

test("unsupported Chord schema versions and Durable table versions are explicit", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir, { name: "base.sqlite" });

    for (const version of [3, 5]) {
      const path = join(dir, `schema-${version}.sqlite`);
      await copyFile(fixture.dbPath, path);
      const db = new DatabaseSync(path);
      db.prepare("UPDATE chord_store_schema SET version = ?").run(version);
      db.close();
      const snapshot = await readUnsupported(path);
      assert.deepEqual(snapshot.issues, [{ code: "UNSUPPORTED_STORE_SCHEMA" }]);
    }

    const missingTable = join(dir, "missing-table.sqlite");
    await copyFile(fixture.dbPath, missingTable);
    {
      const db = new DatabaseSync(missingTable);
      db.exec('DROP TABLE "pi.harness.durable:entries"');
      db.close();
    }
    assert.deepEqual((await readUnsupported(missingTable)).issues, [{ code: "UNSUPPORTED_DURABLE_TABLES" }]);

    const missingDefinition = join(dir, "missing-definition.sqlite");
    await copyFile(fixture.dbPath, missingDefinition);
    {
      const db = new DatabaseSync(missingDefinition);
      db.prepare("DELETE FROM chord_tables WHERE name = ?").run("pi.harness.durable:tasks");
      db.close();
    }
    assert.deepEqual((await readUnsupported(missingDefinition)).issues, [{ code: "UNSUPPORTED_DURABLE_TABLES" }]);

    const tableVersion = join(dir, "table-version.sqlite");
    await copyFile(fixture.dbPath, tableVersion);
    {
      const db = new DatabaseSync(tableVersion);
      const row = db.prepare("SELECT definition FROM chord_tables WHERE name = ?").get("pi.harness.durable:tasks");
      const definition = JSON.parse(row.definition);
      definition.version = 1;
      db.prepare("UPDATE chord_tables SET definition = ? WHERE name = ?").run(
        JSON.stringify(definition),
        "pi.harness.durable:tasks",
      );
      db.close();
    }
    assert.deepEqual((await readUnsupported(tableVersion)).issues, [{ code: "UNSUPPORTED_TABLE_VERSION" }]);

    const recordVersion = join(dir, "record-version.sqlite");
    await copyFile(fixture.dbPath, recordVersion);
    {
      const db = new DatabaseSync(recordVersion);
      db.prepare('UPDATE "pi.harness.durable:entries" SET "record$v" = 2 WHERE id = (SELECT min(id) FROM "pi.harness.durable:entries")').run();
      db.close();
    }
    assert.deepEqual((await readUnsupported(recordVersion)).issues, [{ code: "UNSUPPORTED_RECORD_VERSION" }]);

    const columnVersion = join(dir, "row-version.sqlite");
    await copyFile(fixture.dbPath, columnVersion);
    {
      const db = new DatabaseSync(columnVersion);
      db.prepare('UPDATE "pi.harness.durable:tasks" SET "$v" = 1 WHERE id = (SELECT min(id) FROM "pi.harness.durable:tasks")').run();
      db.close();
    }
    assert.deepEqual((await readUnsupported(columnVersion)).issues, [{ code: "UNSUPPORTED_RECORD_VERSION" }]);

    for (const path of [missingTable, tableVersion, recordVersion]) {
      assert.deepEqual((await readUnsupported(path, "metadata-sql")).issues, await readUnsupported(path).then((s) => s.issues));
    }
  } finally {
    await removeDir(dir);
  }
});

test("corrupt record JSON fails safely without leaking raw rows", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir, { name: "base.sqlite" });
    const corrupt = join(dir, "bad-json.sqlite");
    await copyFile(fixture.dbPath, corrupt);
    const db = new DatabaseSync(corrupt);
    db.prepare('UPDATE "pi.harness.durable:entries" SET record = ? WHERE id = 14').run(
      JSON.stringify({ id: 14, kind: "pi.assistant", model: [{ secret: CANARIES.foreignSecret }] }).slice(0, 7),
    );
    db.close();

    for (const mode of ["metadata-sql", "auto"]) {
      let caught;
      try {
        await readOfflinePiSnapshot({
          snapshotPath: corrupt,
          allow: { threadIds: ["1"] },
          limits: LIMITS,
          mode,
        });
      } catch (error) {
        caught = error;
      }
      assert.ok(caught instanceof PiReaderError);
      assert.ok(["SNAPSHOT_CORRUPT", "READ_FAILED"].includes(caught.code));
      assert.equal(JSON.stringify({ code: caught.code, message: caught.message }).includes(CANARIES.foreignSecret), false);
      assert.equal(caught.message.includes(corrupt), false);
    }
  } finally {
    await removeDir(dir);
  }
});
