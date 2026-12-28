import assert from "node:assert/strict";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSyntheticSnapshot, createTempDir, removeDir } from "./helpers/build-fixture.mjs";
import { readOfflinePiSnapshot } from "../index.mjs";

const moduleDir = join(dirname(fileURLToPath(import.meta.url)), "..");

test("portable runtime files work without Pi SDK packages (version-gated metadata-sql fallback)", async () => {
  const dir = await createTempDir();
  const runtimeDir = join(dir, "runtime");
  try {
    const fixture = await buildSyntheticSnapshot(dir);
    await mkdir(join(runtimeDir, "src"), { recursive: true });
    await cp(join(moduleDir, "index.mjs"), join(runtimeDir, "index.mjs"));
    await cp(join(moduleDir, "offline.mjs"), join(runtimeDir, "offline.mjs"));
    await cp(join(moduleDir, "src"), join(runtimeDir, "src"), { recursive: true });
    await writeFile(join(runtimeDir, "package.json"), JSON.stringify({ type: "module" }));

    const args = [
      join(runtimeDir, "offline.mjs"),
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
    ];
    const auto = spawnSync(process.execPath, [...args, "--mode", "auto"], { encoding: "utf8" });
    assert.equal(auto.status, 0, auto.stderr);
    assert.equal(auto.stderr, "");
    const durableArgs = args.filter((arg, index) => args[index - 1] !== "--mode");
    const api = await readOfflinePiSnapshot({
      snapshotPath: fixture.dbPath,
      allow: { threadIds: [fixture.mainId, fixture.forkId], roles: { [fixture.mainId]: "main" } },
      limits: { maxThreads: 4, maxEntriesPerThread: 100, maxTasksPerThread: 10 },
      mode: "durable-readonly",
    });
    assert.equal(auto.stdout, JSON.stringify(api) + "\n");

    const explicitDurable = spawnSync(process.execPath, [...durableArgs, "--mode", "durable-readonly"], {
      encoding: "utf8",
    });
    assert.notEqual(explicitDurable.status, 0);
    assert.equal(explicitDurable.stdout, "");
    assert.deepEqual(JSON.parse(explicitDurable.stderr), { error: { code: "MODE_UNAVAILABLE" } });
  } finally {
    await removeDir(dir);
  }
});
