# Arc Loop Audit

**Development · 0.2.0 · pre-release, not published to npm, not installed on a live project.**

Optional offline session evidence for [Arc Loop](https://github.com/VanDalkvist/arc-loop). It provides a pure, deterministic projection of portable anonymised metadata, a data-driven comparison-map report, an explicit offline Pi Roam reader edge, and a read-only Arc Loop project sensor that accepts only inline portable data. It does **not** replace Arc Loop's built-in artifact history, does not read live sessions, does not discover local files or databases, and does not access a database from a project-tool call.

Only synthetic fixtures and public sources belong in this repository. Raw session databases, transcripts, prompts, tool arguments/results, local paths and secrets are never committed, packaged or emitted by the project sensor.

## Layout and public surface

| Module / file | Responsibility | Public contract |
|---|---|---|
| `modules/projection/index.mjs` | Pure deterministic projection of portable snapshot v1 **and** the self-contained sensor entry | `projectSnapshot`, `projectAudit`, `validatePortableSnapshot`, `canonicalJson`, `sha256Hex`, constants/enums |
| `modules/report/` | Pure comparison map and deterministic Markdown; no Pi, SQLite, shell, fs or Arc Loop core imports | `buildComparisonMap`, `renderMarkdown`, `renderReport`, `defaultFrozenInput`, `emptyFrozenInput`, `STATE`, `BASIS` |
| `modules/pi-reader/` | Explicit offline Pi Roam 1.12.0 worker-snapshot reader with its own `package.json`/`package-lock.json` and Pi-only dependencies | `readOfflinePiSnapshot`, `modules/pi-reader/offline.mjs` CLI |
| `modules/project-tool/` | Manifest schema and tests for the Arc Loop project tool | `tools.json`, `audit-projection` sensor |
| `modules/release/` | Package allowlist, pack and privacy-canary checks | tests only; not in the package |
| `modules/integration/` | Portable route and clean-consumer acceptance tests | tests only; not in the package |

Root package `@arc-loop/audit` is ESM (`"type": "module"`) with **no runtime dependencies** in `package.json`. Package exports:

- `@arc-loop/audit/arc-loop-tools` → `tools.json`
- `@arc-loop/audit/projection` → `modules/projection/index.mjs`
- `@arc-loop/audit/report` → `modules/report/index.mjs`
- `@arc-loop/audit/pi-reader` → `modules/pi-reader/index.mjs`

Pi/Durable packages (`@earendil-works/chord`, `@earendil-works/pi-durable`, `@earendil-works/pi-ai`, `1.*` locked to 1.12.0) are declared **only** in `modules/pi-reader/package.json` (its manifest is included in the packed allowlist for disclosure; its lockfile and node_modules are development-only and excluded). The portable route works without Pi packages, without a database and without Pi. Root package files are an explicit allowlist reviewed by `modules/release/` and `npm pack --dry-run`/pack tests: runtime files only, no tests, fixtures, lockfiles, node_modules, databases or transcripts.

Full field-level contract: [`docs/contract.md`](docs/contract.md). SDK and host limits verified on Arc Loop v0.40.1: [`docs/research/2026-12-28/plugin-contract.md`](docs/research/2026-12-28/plugin-contract.md).

## Portable snapshot and deterministic projection

A portable snapshot is strict metadata-only JSON (`schema: "arc-loop-audit.snapshot"`, `schemaVersion: 1`, `status: "ok" | "partial" | "unsupported"`, `issues`, `source`, `threads`). A thread contains allowlisted metadata entries (`pi.user`, `pi.assistant`, `pi.tool-result`, `pi.system`, `pi.compaction`, `pi.reset`, `pi.harness.input`, `unknown`), tasks and an optional anonymous usage ledger. Entries may include timestamps, durations, stop reason, model/provider-independent usage numbers and cost provenance, tool call/result ids and names, nested call counts, section/tool names and event flags — never prompts, thinking, summaries, handoffs, tool arguments/results, error text, paths, SQL rows or secrets.

`projectSnapshot(snapshot)` returns canonical data (`arc-loop-audit.projection` v1) with:

- identical canonical JSON/SHA-256 on repeated runs;
- every cell carrying `state`, `basis` (`exact | derived | heuristic | judgment`), `value`, `coverage`, `address` and `method`;
- explicit `observed | partial | unknown | not-applicable | unsupported` states; missing/unsupported values stay `null`, never zero or success;
- explicit token/cost accounting: `reasoning` is not added to `output`, `cacheRead` is not added to `output`, error placeholders are not measured zero, cost is a stored catalog estimate unless provider-reported and is never called payment, and the `pi.usage` ledger is reported separately from entry sums;
- unknown schema versions return an explicit `unsupported` projection with an issue code; structurally malformed or extra data throws a safe `PortableSnapshotError` without echoing values.

## Report and the published Arc Loop map are explicit opt-in

`buildComparisonMap(input)` is pure and deterministic. By default it creates an **empty frozen base** and only the dynamic columns/fact rows derived from supplied sessions or artifacts. A third-party project is **not** attributed Arc Loop's published 46-row comparison map unless it explicitly passes `frozen: defaultFrozenInput()`.

When explicitly opted in, `defaultFrozenInput()` is the published Arc Loop example snapshot (columns `39,40,41,43,47,44,49,48,audit`, 46 rows, 414 cells, 11 legacy negatives). Its `frozenSha256` is byte/value-stable when sessions or artifacts are added. In the new session column:

- projection cells become fact rows (`fact:<metric>` / `fact:thread:<threadId>:<metric>`) filled with the actual projection metrics (entries, exact tool pairs, token sums, cost and provenance, tasks, ledger facts) with address, basis, coverage and boundary;
- frozen mechanism rows without supplied evidence stay `unknown` with `value: null`, never zero, success or inferred meaning;
- artifacts are a separate section; a binding with `column` + frozen `row` can fill only that dynamic cell, never overwrite frozen cells or synthesize numeric session facts from text;
- `unknown | not-applicable | unsupported | unavailable | not-observed` remain distinct, including in `renderMarkdown(map)`.

The report does not parse Arc Loop history or claim automatic recovery of meaning, causality, human wait, ROI or payment.

## Offline Pi reader edge

The reader is a separate explicit entrypoint, not part of the sensor/core route:

```js
import { readOfflinePiSnapshot } from "@arc-loop/audit/pi-reader";

const snapshot = await readOfflinePiSnapshot({
  snapshotPath: "/explicit/path/to/frozen-worker-store-copy.sqlite",
  allow: { threadIds: ["1", "2"], roles: { "1": "main" } },
  limits: { maxThreads: 4, maxEntriesPerThread: 100, maxTasksPerThread: 10 },
  mode: "auto", // "durable-readonly" | "metadata-sql"
});
```

```sh
node modules/pi-reader/offline.mjs \
  --snapshot /explicit/path/to/frozen-worker-store-copy.sqlite \
  --thread 1 --thread 2 --role 1=main \
  --max-threads 4 --max-entries-per-thread 100 --max-tasks-per-thread 10 \
  [--mode auto|durable-readonly|metadata-sql]
```

Input is one explicit regular file plus explicit allowlisted conversation ids and required limits (hard caps 16 / 500 / 64). The reader refuses directories, auto-discovery, live servers and `server/store.sqlite` / server paths; it never modifies the source snapshot or its `-wal`/`-shm` sidecars (it copies the main file and, for WAL headers, the existing `-wal` to a private temporary working directory). A version gate checks Chord store schema 4, Durable table definition versions/state/columns, and official Chord 1.12.0 row versions: each row's `$v` equals its table definition version (`tasks`/`submissions` v2 -> `$v`=2; `conversations`/`entries`/`entry_heads`/`record_ids` v1 -> `$v`=1; empty tables allowed), while `record$v` equals the record json column version 1; mixed/old/wrong values are rejected as `unsupported`. Both `durable-readonly` and `metadata-sql` accept the same realistic schema and return byte-identical snapshots. Standard `pi.harness.input` entries are recognized as metadata; unknown fields are ignored safely; truly unknown kinds mark only their thread partial without discarding other threads. Missing allowlisted threads are reported as `unknown` with an issue, truncation marks `partial`, and fork prefixes are never counted. See [`modules/pi-reader/README.md`](modules/pi-reader/README.md).

## Arc Loop project sensor — trusted, self-contained, inline-only

`tools.json` declares one computational read-only sensor, `audit-projection`, whose entry is `./projection` and handler `projectAudit`.

- **Input:** only the inline portable snapshot object (strict JSON Schema, `additionalProperties: false`, bounded max 16 threads / 500 entries per thread / 64 tasks per thread, allowlisted source/status/format/reason/status tokens, non-negative numbers). No path, file, target, URL, command or SQL fields exist. Invalid, extra, oversized or malformed payloads are rejected without success, zero or an echoed canary. Thread ids are opaque lowercase addresses (echoed in cell addresses by design); never put credentials or personal data in any identifier.
- **Self-contained entry:** `modules/projection/index.mjs` imports only `node:crypto` and performs no filesystem, database, network, environment or clock I/O. Because the Arc Loop host revision covers the entry bytes and not imported helper files, keeping the entire sensor logic in the single entry means changing any other package file cannot change sensor results under the old pin; changing the entry invalidates the host pin (`PROVIDER_REVISION_CHANGED`) rather than silently executing changed logic. Helper-substitution and entry-tamper negative tests are in `modules/integration/consumer.test.mjs`.
- **No `arc check`/DB surface:** the manifest intentionally declares no measurement contract. Project tool calls take inline portable data only; there is no file-target or database surface through CLI/MCP tools call. Keep raw snapshots and databases outside the project root and never commit or package them.
- **Trusted provider, not a sandbox:** Arc Loop executes trusted provider code in-process with normal Node permissions. This package's guarantees come from its reviewed allowlist, self-contained entry, static boundary checks, strict input schema and negative tests — not from host isolation. See the verified host limits in `docs/research/2026-12-28/plugin-contract.md`. The host's strict schema rejection may name an unrecognized input property (never its value); do not put sensitive strings in property names, and the package's own validator emits only paths/codes without key names or values.

Result envelope returned by the sensor:

```json
{
  "schema": "arc-loop-audit.sensor-result",
  "schemaVersion": 1,
  "tool": "audit-projection",
  "snapshotSha256": "<sha256 of canonical input snapshot>",
  "projectionSha256": "<sha256 of canonical projection>",
  "projection": { "schema": "arc-loop-audit.projection", "schemaVersion": 1, "status": "observed", "source": {}, "cells": [], "issues": [] }
}
```

### Clean-consumer integration (Arc Loop v0.40.1)

Reviewed host archive in this acceptance was built from tag `f6800de` (v0.40.1), `arc-loop-0.40.1.tgz` SHA-256 `ee61dc21bbf90aee6a06db2a139a3a6f1480714811bad351e14ac0608d4a99f5`; no Arc Loop core files or built-in history were modified.

```sh
OUT=$(mktemp -d)
# Build/obtain the reviewed host archive, then in a clean disposable consumer:
npm pack --pack-destination "$OUT" --ignore-scripts     # produces arc-loop-audit-0.2.0.tgz
cd "$OUT"
printf '{"name":"audit-pilot","private":true,"type":"module"}\n' > package.json
npm install --ignore-scripts /path/to/reviewed/arc-loop-0.40.1.tgz
npm install --ignore-scripts "$OUT/arc-loop-audit-0.2.0.tgz"
npx arc-loop tools add @arc-loop/audit --tool audit-projection
npx arc-loop tools list --json
npx arc-loop prepare --all-tools --json
npx arc-loop tools call audit-projection --payload "$(cat synthetic-snapshot.json)" --json
npx arc-loop tools disable @arc-loop/audit --tool audit-projection
```

MCP uses `arc-loop --mcp`: after discovery the call is `tools/call` with `name: "tools_call_audit-projection"` and `arguments: { payload: <portable snapshot object> }`. Owner management (add/list/disable/archive) stays CLI-only. Disabling removes the sensor from fresh discovery and live calls while recorded facts and `arc-loop history` remain readable; uninstalling the package keeps history readable as well. The clean-consumer test verifies add, discovery, CLI and MCP calls, negative payloads, helper-substitution/entry-tamper behaviour, disable, uninstall, built-in `history runs`/`history case` before/after, package allowlist, version/pack and privacy canaries.

## Reproduce tests

The portable suite and package checks need no Pi packages:

```sh
npm test
```

Optional host SDK manifest preflight (uses the reviewed host's public SDK):

```sh
ARC_LOOP_TOOL_SDK=/path/to/arc-loop/dist/modules/tool-sdk/index.js npm test
```

Optional clean-consumer acceptance with a reviewed Arc Loop 0.40.1 archive:

```sh
ARC_TGZ=/path/to/arc-loop-0.40.1.tgz npm test
```

Offline Pi reader tests use its own lockfile and Pi 1.12.0 packages only inside the module:

```sh
npm ci --prefix modules/pi-reader --ignore-scripts
npm run test:pi-reader
```

`npm run test:all` runs both the portable suite and the Pi-reader suite. Integration consumer tests skip unless `ARC_TGZ` is set.

## Release 0.2.0 — Pi Roam 1.12.0 v2 row compatibility

- Fixed the offline reader schema gate described above: `tasks` and `submissions` table definitions are version 2 and their rows legitimately carry `$v`=2 (official Chord 1.12.0 semantics: `put` and migration steps stamp the table definition version), while `record$v` is the record JSON column version 1. The previous gate wrongly required `$v`=1 for every table and returned `unsupported` for realistic 1.12.0 worker snapshots. The gate remains strict: mixed/old/wrong row or record versions and wrong table definitions/state/columns are rejected as `unsupported`; empty tables are allowed.
- `pi.harness.input` is recognized as a standard metadata-only entry kind; unknown fields in records are ignored safely; truly unknown kinds mark only their thread partial without zeroing other threads.
- Task flags: manual abort (`abortRequested` true/false) is preserved; missing/unfilled `abortRequested`/`background` stay explicit `null`; present non-boolean values are nulled and flagged truncated.
- Both `durable-readonly` and `metadata-sql` are tested byte-identical on a realistic synthetic 1.12.0 fixture with official table definitions, `$v`=2 task/submission rows and `$v`=1 v1 tables. Version 0.2.0 is synchronized across root package/lock, `modules/pi-reader` package/lock/constants/README, docs, tests and package allowlist. The historical `v0.1.0` tag is untouched. No real database or transcript was opened by this repository; real-snapshot verification is reported separately by the owner/main.

## Limits and non-claims

- No live collection, automatic path discovery, network, LLM or semantic judgement; no automatic reconstruction of meaning, tool application, recipient understanding, causality, human wait or ROI.
- `unknown` is not zero or success; catalog cost is not payment; ledger totals are not added to entry sums; raw prompts/thinking/summaries/arguments/results/paths/DB rows/secrets are not exported.
- The product sensor is trusted code, not a sandbox; absence of I/O is enforced by reviewed code, self-contained entry, static checks and tests, not by host permissions.
- Tests use synthetic fixtures and public published data (no real Pi sessions or databases were opened). No claim of research-wide proof, cost savings without equal-question comparison, npm publication, live-project installation or deployment is made. Reader temporary-copy cleanup on abrupt process crash and cross-platform behaviour beyond the tested Node/POSIX environment were not separately verified.
