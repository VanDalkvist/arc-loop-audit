import assert from "node:assert/strict";
import test from "node:test";
import { copyFile } from "node:fs/promises";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  buildSyntheticSnapshot,
  createTempDir,
  removeDir,
  fileSha256,
} from "./helpers/build-fixture.mjs";
import { assertSnapshotShape } from "./helpers/assert-shape.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";
import { validatePortableSnapshot, projectSnapshot } from "../../projection/index.mjs";

const LIMITS = { maxThreads: 4, maxEntriesPerThread: 100, maxTasksPerThread: 10 };
const OPTIONS = (dbPath) => ({
  snapshotPath: dbPath,
  allow: { threadIds: ["1", "2"], roles: { "1": "main" } },
  limits: LIMITS,
});

async function readAllModes(dbPath, options = OPTIONS(dbPath)) {
  const durable = await readOfflinePiSnapshot({ ...options, mode: "durable-readonly" });
  const sql = await readOfflinePiSnapshot({ ...options, mode: "metadata-sql" });
  const auto = await readOfflinePiSnapshot({ ...options, mode: "auto" });
  assert.equal(JSON.stringify(durable), JSON.stringify(sql), "durable-readonly and metadata-sql must agree");
  assert.equal(JSON.stringify(durable), JSON.stringify(auto), "auto must agree with explicit modes");
  assert.deepEqual(validatePortableSnapshot(durable), []);
  assert.doesNotThrow(() => projectSnapshot(durable));
  return durable;
}

async function unsupportedBoth(dbPath) {
  const before = await fileSha256(dbPath);
  for (const mode of ["durable-readonly", "metadata-sql"]) {
    const snapshot = await readOfflinePiSnapshot({ ...OPTIONS(dbPath), mode });
    assert.equal(snapshot.status, "unsupported");
    assert.equal(snapshot.source.inputFormatVersion, "unknown");
    assert.equal(snapshot.source.storeSchemaVersion, "unknown");
    assert.deepEqual(snapshot.threads, []);
    assert.deepEqual(snapshot.issues, [{ code: "UNSUPPORTED_RECORD_VERSION" }]);
    assertSnapshotShape(snapshot, { allowEmptyThreads: true });
    assert.deepEqual(validatePortableSnapshot(snapshot), []);
  }
  assert.equal(await fileSha256(dbPath), before);
}

function mutateRow(dbPath, table, id, mutate) {
  const db = new DatabaseSync(dbPath);
  const row = db.prepare(`SELECT record FROM "${table}" WHERE id = ?`).get(id);
  assert.ok(row, `row ${table}:${id}`);
  const record = JSON.parse(row.record);
  mutate(record);
  db.prepare(`UPDATE "${table}" SET record = ? WHERE id = ?`).run(JSON.stringify(record), id);
  db.close();
}

test("realistic Pi Roam 1.12.0 fixture uses official row versions and reads identically in both branches", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const db = new DatabaseSync(fixture.dbPath, { readOnly: true });
    const definitions = new Map(
      db
        .prepare("SELECT name, definition FROM chord_tables")
        .all()
        .map((row) => [row.name, JSON.parse(row.definition)]),
    );
    for (const tableName of ["pi.harness.durable:tasks", "pi.harness.durable:submissions"]) {
      const definition = definitions.get(tableName);
      assert.equal(definition.version, 2, `${tableName} definition version is 2`);
      assert.equal(definition.columns.record.version, 1, `${tableName} record json version is 1`);
    }
    const distinct = (table, column) =>
      db
        .prepare(`SELECT DISTINCT "${column}" AS v FROM "${table}" ORDER BY 1`)
        .all()
        .map((row) => row.v);
    assert.deepEqual(distinct("pi.harness.durable:tasks", "$v"), [2]);
    assert.deepEqual(distinct("pi.harness.durable:submissions", "$v"), [2]);
    for (const table of [
      "pi.harness.durable:conversations",
      "pi.harness.durable:entries",
    ]) {
      assert.deepEqual(distinct(table, "$v"), [1], `${table} rows are v1`);
    }
    for (const table of ["pi.harness.durable:tasks", "pi.harness.durable:submissions"]) {
      assert.deepEqual(distinct(table, "record$v"), [1]);
    }
    db.close();

    const options = {
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: LIMITS,
    };
    const snapshot = await readAllModes(fixture.dbPath, options);
    assertSnapshotShape(snapshot);
    assert.equal(snapshot.status, "ok");
    assert.deepEqual(snapshot.issues, []);
    assert.equal(snapshot.source.completeness, "complete");
    assert.equal(snapshot.source.inputFormatVersion, "pi-roam-1.12.0");
    assert.equal(snapshot.source.storeSchemaVersion, 4);
    const [main, fork] = snapshot.threads;
    assert.equal(main.completeness, "complete");
    assert.equal(fork.completeness, "complete");
    const inputs = main.entries.filter((entry) => entry.kind === "pi.harness.input");
    assert.equal(inputs.length, 2);
    assert.equal(main.entries.some((entry) => entry.kind === "unknown"), false);
    assert.deepEqual(
      main.tasks.map((task) => [task.id, task.abortRequested, task.background]),
      [
        ["9001", false, true],
        ["9002", true, false],
      ],
    );

    // Empty tables are valid (no rows to stamp), not a reason to reject the schema.
    const empty = join(dir, "empty-tables.sqlite");
    await copyFile(fixture.dbPath, empty);
    const sqlite = new DatabaseSync(empty);
    sqlite.exec('DELETE FROM "pi.harness.durable:tasks"; DELETE FROM "pi.harness.durable:submissions"');
    sqlite.close();
    const emptyOptions = { ...options, snapshotPath: empty };
    const emptySnapshot = await readAllModes(empty, emptyOptions);
    assert.equal(emptySnapshot.status, "ok");
    assert.deepEqual(emptySnapshot.threads[0].tasks, []);
  } finally {
    await removeDir(dir);
  }
});

test("gate rejects wrong, mixed or old row versions and wrong record versions in both branches", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const cases = [
      ["tasks-row-v3.sqlite", (db) => db.prepare('UPDATE "pi.harness.durable:tasks" SET "$v" = 3 WHERE id = 9001').run()],
      ["tasks-mixed-v.sqlite", (db) => db.prepare('UPDATE "pi.harness.durable:tasks" SET "$v" = 1 WHERE id = 9001').run()],
      ["submissions-row-v1.sqlite", (db) => db.prepare('UPDATE "pi.harness.durable:submissions" SET "$v" = 1').run()],
      ["entries-row-v2.sqlite", (db) => db.prepare('UPDATE "pi.harness.durable:entries" SET "$v" = 2 WHERE id = (SELECT min(id) FROM "pi.harness.durable:entries")').run()],
      ["tasks-record-v2.sqlite", (db) => db.prepare('UPDATE "pi.harness.durable:tasks" SET "record$v" = 2 WHERE id = 9001').run()],
      ["submissions-record-v2.sqlite", (db) => db.prepare('UPDATE "pi.harness.durable:submissions" SET "record$v" = 2').run()],
    ];
    for (const [name, mutate] of cases) {
      const path = join(dir, name);
      await copyFile(fixture.dbPath, path);
      const db = new DatabaseSync(path);
      mutate(db);
      db.close();
      await unsupportedBoth(path);
    }
  } finally {
    await removeDir(dir);
  }
});

test("standard pi.harness.input and unknown fields do not zero threads; unknown kinds stay explicit", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const options = {
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: LIMITS,
    };
    const baseline = await readAllModes(fixture.dbPath, options);
    const canary = "CANARY_UNKNOWN_FIELD_6c31";
    const withUnknownFields = join(dir, "unknown-fields.sqlite");
    await copyFile(fixture.dbPath, withUnknownFields);
    mutateRow(withUnknownFields, "pi.harness.durable:entries", fixture.entryIds.inputPlugin, (record) => {
      record.unknownTopLevel = canary;
      record.data = { ...(record.data ?? {}), unknownNested: canary };
      record.model[0].unknownMessageField = canary;
    });
    const unknownFieldsSnapshot = await readAllModes(withUnknownFields, { ...options, snapshotPath: withUnknownFields });
    assert.equal(unknownFieldsSnapshot.status, "ok");
    assert.deepEqual(unknownFieldsSnapshot.issues, []);
    assert.equal(JSON.stringify(unknownFieldsSnapshot).includes(canary), false);
    assert.equal(JSON.stringify(unknownFieldsSnapshot.threads), JSON.stringify(baseline.threads));

    const withUnknownKind = join(dir, "unknown-kind.sqlite");
    await copyFile(fixture.dbPath, withUnknownKind);
    mutateRow(withUnknownKind, "pi.harness.durable:entries", fixture.entryIds.inputPlugin, (record) => {
      record.kind = "pi.future.unknown";
    });
    const unknownKindSnapshot = await readAllModes(withUnknownKind, { ...options, snapshotPath: withUnknownKind });
    assert.equal(unknownKindSnapshot.status, "partial");
    assert.ok(unknownKindSnapshot.issues.some((issue) => issue.code === "UNKNOWN_ENTRY_KIND"));
    assert.equal(unknownKindSnapshot.threads.length, 2);
    const main = unknownKindSnapshot.threads.find((thread) => thread.id === fixture.mainId);
    const fork = unknownKindSnapshot.threads.find((thread) => thread.id === fixture.forkId);
    assert.equal(main.completeness, "partial");
    assert.equal(fork.completeness, "complete");
    assert.equal(main.entries.length, baseline.threads.find((thread) => thread.id === fixture.mainId).entries.length);
    assert.equal(main.entries.find((entry) => entry.id === fixture.entryIds.inputPlugin).kind, "unknown");
    assert.equal(fork.entries.length, 1);
  } finally {
    await removeDir(dir);
  }
});

test("manual abort and missing or invalid task flags are explicit and identical in both branches", async () => {
  const dir = await createTempDir();
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    const options = {
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: LIMITS,
    };
    const baseline = await readAllModes(fixture.dbPath, options);
    const mainBaseline = baseline.threads.find((thread) => thread.id === fixture.mainId);
    assert.equal(mainBaseline.tasks.find((task) => task.id === "9002").abortRequested, true);
    assert.equal(mainBaseline.tasks.find((task) => task.id === "9002").background, false);

    const unfilled = join(dir, "unfilled-flags.sqlite");
    await copyFile(fixture.dbPath, unfilled);
    mutateRow(unfilled, "pi.harness.durable:tasks", 9001, (record) => {
      delete record.abortRequested;
      delete record.background;
    });
    const unfilledSnapshot = await readAllModes(unfilled, { ...options, snapshotPath: unfilled });
    assert.equal(unfilledSnapshot.status, "ok");
    assert.deepEqual(unfilledSnapshot.issues, []);
    const unfilledTask = unfilledSnapshot.threads[0].tasks.find((task) => task.id === "9001");
    assert.equal(unfilledTask.abortRequested, null);
    assert.equal(unfilledTask.background, null);
    assert.equal(unfilledSnapshot.threads[0].tasks.find((task) => task.id === "9002").abortRequested, true);
    assert.deepEqual(
      unfilledSnapshot.threads[0].tasks.find((task) => task.id === "9002"),
      mainBaseline.tasks.find((task) => task.id === "9002"),
    );

    const invalid = join(dir, "invalid-flags.sqlite");
    await copyFile(fixture.dbPath, invalid);
    mutateRow(invalid, "pi.harness.durable:tasks", 9001, (record) => {
      record.abortRequested = 1;
      record.background = "yes";
    });
    const invalidSnapshot = await readAllModes(invalid, { ...options, snapshotPath: invalid });
    assert.equal(invalidSnapshot.status, "partial");
    assert.ok(invalidSnapshot.issues.some((issue) => issue.code === "ENTRY_FIELDS_TRUNCATED"));
    const invalidTask = invalidSnapshot.threads[0].tasks.find((task) => task.id === "9001");
    assert.equal(invalidTask.abortRequested, null);
    assert.equal(invalidTask.background, null);
  } finally {
    await removeDir(dir);
  }
});
