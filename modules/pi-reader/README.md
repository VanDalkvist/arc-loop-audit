# modules/pi-reader

Offline edge adapter for one explicitly supplied frozen Pi Roam 1.12.0 worker snapshot
(SQLite Chord store with Durable `pi.harness.durable` tables). It emits only the strict
metadata-only portable snapshot allowlist; raw sessions, prompts, thinking, summaries,
handoffs, tool arguments/results, paths, secrets and SQL rows never leave the reader.

## Boundaries

- Input: one explicit regular-file path to a frozen copy (`snapshotPath`) and explicit
  allowlisted conversation IDs with explicit limits. Directories, auto-discovery, live
  servers and `.../server/store.sqlite` / `server` directory paths are refused.
- The source snapshot and its `-wal` / `-shm` sidecars are never opened by SQLite and
  never modified. The reader reads the source bytes and copies the main file plus, when
  the SQLite header declares WAL mode, an existing `-wal` file into a private temporary
  working directory (`0700`, files `0600`). The working copy is always removed.
- Version gate before reading: SQLite header/quick_check, UTF-8 encoding,
  `chord_store_schema.version = 4`, Durable table definitions
  (conversations/entries/entry_heads/record_ids v1, tasks/submissions v2), physical
  columns, and official Chord 1.12.0 row versions: each row's `$v` equals its table
  definition version (v1 tables -> `$v`=1; tasks/submissions v2 -> `$v`=2; empty
  tables allowed), while every `record$v` equals the record JSON column version 1.
  Mixed, old, wrong or unknown values are rejected.
  A valid SQLite file that fails the version gate returns a valid portable snapshot with
  `status: "unsupported"`, `threads: []` and safe issue codes (never zeros or success).
  A non-SQLite, missing, unreadable or corrupt file throws `PiReaderError` with a safe
  code only.
- Read paths: `durable-readonly` uses the installed Pi 1.12.0 stack
  (`openNodeSqliteDatabase(read-only)` -> `openStore` -> `StoreStorage.open` ->
  `Harness.open({readOnly: true})`). `metadata-sql` is a version-gated SQLite-only
  fallback using Node's built-in `node:sqlite`. `auto` tries the durable path, then
  falls back to the gated SQL path (also when Pi SDK packages are not installed).
- Fork history is filtered to the requested conversation ID only; parent prefixes are
  never counted or emitted. Standard `pi.harness.input` entries are recognized with
  common metadata only (no input text/author fields); unknown fields are ignored safely;
  truly unknown entry kinds mark only their thread `partial` with
  `UNKNOWN_ENTRY_KIND`, never zeroing other threads or entries. Task `abortRequested`
  and `background` preserve manual boolean values, stay `null` when absent/unfilled,
  and flag truncation for present non-boolean values.
- Truncation at a limit sets `thread.completeness = "partial"`, contributes an issue code
  and sets `source.completeness = "partial"`; it never silently succeeds. An allowlisted
  thread absent from the snapshot is reported as `completeness: "unknown"` with an issue
  code, not an empty success.

## Dependencies

Only this module declares the Pi SDK packages (wide `1.*` ranges, `package-lock.json`
pinned to 1.12.0): `@earendil-works/chord`, `@earendil-works/pi-durable`,
`@earendil-works/pi-ai`. They are loaded dynamically inside the durable read path only;
the runtime files import without them and `metadata-sql`/CLI keep working via the
built-in SQLite. Tests run with `node --test` and require the module's own `npm ci` for
fixture generation through the installed Pi 1.12.0 APIs.

## API and CLI

```js
import { readOfflinePiSnapshot } from "./modules/pi-reader/index.mjs";

const snapshot = await readOfflinePiSnapshot({
  snapshotPath: "/path/to/frozen-copy.sqlite",
  allow: { threadIds: ["1", "2"], roles: { "1": "main" } },
  limits: { maxThreads: 4, maxEntriesPerThread: 100, maxTasksPerThread: 10 },
  mode: "auto", // "durable-readonly" | "metadata-sql"
});
```

```sh
node modules/pi-reader/offline.mjs \
  --snapshot /path/to/frozen-copy.sqlite \
  --thread 1 --thread 2 --role 1=main \
  --max-threads 4 --max-entries-per-thread 100 --max-tasks-per-thread 10 \
  [--mode auto|durable-readonly|metadata-sql]
```

The CLI writes one JSON portable snapshot to stdout; errors write only
`{"error":{"code":"..."}}` to stderr and exit non-zero. Limits are required positive
integers with hard caps 16 / 500 / 64.

## Runtime files

`index.mjs`, `offline.mjs`, `src/constants.mjs`, `src/errors.mjs`,
`src/options.mjs`, `src/source.mjs`, `src/sqlite-gate.mjs`, `src/projection.mjs`,
`src/chord-delta.mjs`, `src/read-durable.mjs`, `src/read-metadata-sql.mjs`,
`src/snapshot.mjs`. Tests, fixtures and lockfile are development-only.
