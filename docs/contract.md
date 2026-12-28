# Contract v1 — portable metadata, projection, report and sensor

Status: 0.2.0 development contract. No compatibility layer is promised before 1.0; `schemaVersion: 1` is the only accepted portable/projection/report version. Unknown versions are explicitly `unsupported`.

## 1. Portable snapshot (`arc-loop-audit.snapshot`, version 1)

Emitted by `modules/pi-reader` or produced as a portable anonymised export. Strict allowlist — unknown keys are rejected.

```json
{
  "schema": "arc-loop-audit.snapshot",
  "schemaVersion": 1,
  "status": "ok | partial | unsupported",
  "issues": [{ "code": "SAFE_CODE" }],
  "source": {
    "kind": "pi-roam-worker-snapshot | portable-export | synthetic-fixture",
    "reader": "arc-loop-audit/pi-reader@0.2.0 | synthetic | unknown",
    "inputFormatVersion": "pi-roam-1.12.0 | unknown",
    "storeSchemaVersion": 4,
    "redaction": "metadata-only-allowlist",
    "completeness": "complete | partial | unknown",
    "bounds": { "maxThreads": 16, "maxEntriesPerThread": 500, "maxTasksPerThread": 64 }
  },
  "threads": [
    {
      "id": "allowlisted-thread-id",
      "role": "main | reviewer | worker | unknown",
      "parentId": "thread-id | null",
      "completeness": "complete | partial | unknown",
      "entries": [],
      "tasks": [],
      "ledger": null
    }
  ]
}
```

Hard bounds: at most 16 threads, 500 entries per thread, 64 tasks per thread. Thread ids and parent ids are opaque lowercase tokens `[a-z0-9][a-z0-9-]{0,63}` and thread ids must be unique (duplicate thread ids are rejected). Identifiers are addresses, not secrets: never put credentials or personal data in any snapshot identifier. `source.reader` is one of `arc-loop-audit/pi-reader@0.2.0 | synthetic | unknown`, `source.inputFormatVersion` is `pi-roam-1.12.0 | unknown`, and `source.storeSchemaVersion` is `4 | "unknown"`. The portable snapshot contains no paths, raw database rows, text, prompts, thinking, summaries, handoffs, tool arguments/results or secrets. Unknown keys are rejected; the projection validator does not echo their names or values.

### Entries

Common fields: `id`, `kind`, `timestamp` (non-negative number|null), `durationMs` (non-negative number|null), optional `stopReason` (allowlisted value `pending | stop | length | toolUse | error | aborted | deferred | unknown` or null, emitted only when present). All numeric usage fields, cost and task times are non-negative (or null); compaction `reason` is an allowlisted value (`manual | threshold | overflow | unknown`) or null. `kind` is one of `pi.user`, `pi.assistant`, `pi.tool-result`, `pi.system`, `pi.compaction`, `pi.reset`, `pi.harness.input`, `unknown`.

Kind-specific allowlist (all other keys rejected):

| Kind | Allowed additional fields |
|---|---|
| `pi.user` | none |
| `pi.assistant` | `usage` (Usage|null), `toolCalls: [{id, name}]` (max 32), `error` (boolean) |
| `pi.tool-result` | `toolCallId` (string|null), `toolName` (string|null), `isError` (boolean|null), `nested: {present, complete, count} | null` |
| `pi.system` | `sectionKeys`, `toolsAdded`, `toolsRemoved` (string arrays, max 64) — names only, no text |
| `pi.compaction` | `reason` (string|null), `head` (string|null) — no summary text |
| `pi.reset` | `hadHandoff` (boolean) |
| `pi.harness.input` | none (standard Pi Roam 1.12.0 input entry; common metadata only) |
| `unknown` | none (unknown entry kinds never leak the raw kind) |

`Usage` has exactly: `input`, `output`, `cacheRead`, `cacheWrite`, `reasoning`, `totalTokens`, `costTotal` (number|null) and `totalFromProvider` (boolean|null). Absence is `null`/missing, never zero.

`Task`: `{id, status, startedAt, endedAt, abortRequested, background}`. `status` is an allowlisted token (`pending | running | waiting | sleeping | completing | terminal | completed | failed | aborted | cancelled | unknown`), not arbitrary text. `abortRequested` and `background` are boolean or `null` when absent/unfilled; a present non-boolean is truncated and marks the snapshot partial (manual abort true/false is preserved). No task input/outcome/checkpoint text.

`ledger` (optional, nullable): `{present: true, timeKnown: false, comparableToEntries: false, modelUsages: [Usage], toolUsages: [Usage]}` — anonymous usage objects only, no provider/model/tool name keys.

### Reader behaviour

`readOfflinePiSnapshot({snapshotPath, allow:{threadIds, roles?}, limits:{maxThreads,maxEntriesPerThread,maxTasksPerThread}, mode?})` is the explicit offline entrypoint. `offline.mjs` exposes it via `--snapshot`, repeated `--thread`, optional `--role id=role`, the three required limit flags and optional `--mode auto|durable-readonly|metadata-sql`.

- Refuses directories, auto-discovery, live servers and server-store paths with safe codes.
- Never opens the source through SQLite or writes to it/sidecars; copies main file and an existing `-wal` for WAL headers into a private temporary directory.
- Version gate: Chord store schema 4, Durable table definition versions and state, physical columns, and official Chord 1.12.0 row columns: each table's row `$v` must equal its table definition version (`conversations`, `entries`, `entry_heads`, `record_ids` version 1 -> `$v`=1; `tasks`, `submissions` version 2 -> `$v`=2; empty tables have no rows to stamp), while `record$v` must equal the `json(record)` column version 1. Mixed, old, wrong or unknown values are rejected as unsupported. A foreign/unsupported SQLite snapshot returns `status: "unsupported"`, `threads: []`, `source` unknown and an issue code; a non-SQLite/missing/corrupt file throws `PiReaderError` with a safe code.
- Both `durable-readonly` (public Pi 1.12.0 Durable read-only composition) and `metadata-sql` (version-gated built-in SQLite fallback) must accept the same realistic schema and return byte-identical snapshots. Fork prefixes are excluded; truncation at limits marks `partial` and adds an issue; missing allowlisted threads are `unknown` with an issue (not empty success); standard `pi.harness.input` entries are normal metadata and do not mark a thread partial; unknown fields inside records are ignored safely; truly unknown entry kinds are mapped to `unknown` and mark only that thread partial without discarding other threads or entries.
- Pi/Durable packages are declared only in `modules/pi-reader/package.json` (included in the packed manifest allowlist; its lockfile/node_modules stay development-only) and loaded dynamically only on the durable read path.

## 2. Projection (`arc-loop-audit.projection`, version 1)

`projectSnapshot(snapshot)` is pure and deterministic. Unknown `schemaVersion` (or `status: "unsupported"`) returns `status: "unsupported"`, empty cells and an explicit issue. Malformed snapshots throw `PortableSnapshotError` containing field paths/codes only.

```json
{
  "schema": "arc-loop-audit.projection",
  "schemaVersion": 1,
  "status": "observed | partial | unknown | unsupported",
  "source": { "snapshotSchemaVersion": 1, "kind": "...", "reader": "...", "inputFormatVersion": "...", "storeSchemaVersion": 4, "redaction": "metadata-only-allowlist", "completeness": "...", "bounds": {}, "threadCount": 1 },
  "cells": [
    {
      "id": "thread:thread-1:tokens.totalTokens",
      "scope": { "type": "thread", "id": "thread-1" },
      "metric": "tokens.totalTokens",
      "state": "observed | partial | not-observed | unavailable | unknown | not-applicable | unsupported",
      "basis": "exact | derived | heuristic | judgment",
      "value": null,
      "coverage": { "observed": 2, "total": 3 },
      "address": { "sourceKind": "portable-snapshot", "sourceId": "thread-1", "threadId": "thread-1", "entryId": null, "field": "entries[].usage.totalTokens" },
      "method": "sum-stored-usage-v1"
    }
  ],
  "issues": [{ "code": "SAFE_CODE", "severity": "warning | error", "address": { "sourceKind": "portable-snapshot", "sourceId": "snapshot", "threadId": null, "entryId": null, "field": "..." } }]
}
```

Cells are sorted by `id`. Every cell has an address `(sourceKind, sourceId, threadId, entryId, field)` and explicit `basis`. Non-data states carry `value: null` (never 0 or success). `canonicalJson` sorts object keys; `sha256Hex(canonicalJson(value))` is the deterministic digest.

### Metrics

Per-thread (`thread:<id>:<metric>`) and total (`total:<metric>`) scopes use the same metric names (ledger metrics are per-thread only):

- `entries.total`, `entries.user`, `entries.assistant`, `entries.toolResult`, `entries.system`, `entries.compaction`, `entries.reset`, `entries.harnessInput`, `entries.unknown`
- `toolCalls.total`, `toolResults.total`, `toolResults.errorCount`, `toolResults.errorUnknownCount`, `toolPairs.matched`, `toolPairs.unmatchedCalls`, `toolPairs.orphanResults`, `nested.callCount`, `nested.incompleteCount`
- `usage.presentCount`, `usage.missingCount`, `usage.placeholderCount`
- `tokens.input`, `tokens.output`, `tokens.cacheRead`, `tokens.cacheWrite`, `tokens.reasoning`, `tokens.totalTokens`, `tokens.totalFormulaMismatchCount`
- `cost.total`, `cost.providerReportedCount`, `cost.catalogEstimateCount`, `cost.missingCount`, `cost.provenance`, `cost.payment`
- `tasks.total`, `tasks.byStatus`
- ledger: `ledger.present`, `ledger.modelUsages.count`, `ledger.toolUsages.count`, `ledger.models.totalTokens`, `ledger.tools.totalTokens`

Rules: tool pairs join by `toolCallId`; assistant error responses with all-zero usage and absent reasoning are classified as placeholders (derived rule) and excluded from measured token sums; a usage object with no numeric fields is missing, not a measured zero or catalog estimate; cost counts/provenance only include entries with numeric `costTotal` (missing cost is counted as missing, never as an estimate); reasoning is reported separately (subset of output), cacheRead separately; total formula is `input+output+cacheRead+cacheWrite`; catalog estimates are never called payment (`cost.payment` is explicitly `unknown`/`null`); the ledger is never merged into entry sums. Unknown/unsupported schema paths sanitize `source` to allowlisted values only and never copy raw input strings or arbitrary bounds.

## 3. Report (`arc-loop-audit.report-input` → `arc-loop-audit.map`, version 1)

`modules/report/index.mjs` exports `buildComparisonMap(input)`, `renderMarkdown(map)`, `renderReport(input)`, `defaultFrozenInput()`, `emptyFrozenInput()`, `FROZEN_SOURCE`, `SCHEMA`, `ReportInputError`, `STATE`, `BASIS`, `canonicalJson`, `sha256Hex`.

Input: `{schema:"arc-loop-audit.report-input", schemaVersion:1, frozen?, artifacts?, sessions?}`. Without explicit `frozen`, the frozen base is empty — no Arc Loop rows or columns are attributed to another project. `frozen: defaultFrozenInput()` opts into the published Arc Loop example snapshot (columns `39,40,41,43,47,44,49,48,audit`, 46 rows, 414 cells, 11 legacy negatives). `frozenSha256` covers only the frozen part and is stable when sessions/artifacts are added.

`sessions: [{rowId, label?, role?, snapshot | projection}]` append a dynamic column `session:<safe label|rowId>`. Projection cells become fact rows (`fact:<metric>`, `fact:thread:<id>:<metric>`) with the actual metric value/state/basis/coverage/address/boundary. Frozen mechanism rows in that dynamic column default to `unknown`, `value: null`, `synthesized: true` unless an artifact explicitly binds `column` + frozen `row`. Artifacts remain a separate section and never overwrite frozen cells or synthesize session numeric facts from text. Unknown/not-applicable/unsupported/unavailable/not-observed remain distinct; non-data state values must be null. Supplied projection validation requires unique cell ids, a non-empty `address.field`, allowlisted status and empty cells for `unsupported`. Local path-like input (absolute POSIX/Windows/traversal patterns such as `/tmp/`, `/var/folders/`, `../../`, `C:/`) is rejected, and error details never interpolate raw input values or key names. The module does not import filesystem, SQLite, shell, network, Pi or Arc Loop core/history.

`renderMarkdown(map)` is deterministic, uses English headings/metadata, escapes supplied labels/values and renders comparison map, dynamic columns, supplied cells/facts with boundaries, artifacts, sessions, unknown/not-applicable/unsupported and legacy negatives/boundaries. No hidden conversion of unknown to zero or success.

## 4. Project sensor (`audit-projection`, Arc Loop project tools SDK)

`tools.json` declares one tool: id `audit-projection`, role `sensor`, execution `computational`, entry `./projection` (package export maps to `modules/projection/index.mjs`), export `projectAudit`. The input schema is the strict portable snapshot schema with `additionalProperties: false` and the bounds above. No path, file, target, URL, command, SQL or arbitrary fields exist; no measurement contract is declared (no `arc check` file target or database surface).

`projectAudit(input)` is self-contained in `modules/projection/index.mjs` (only `node:crypto` import; no filesystem, database, network, environment, clock, randomness or context reads). It returns:

```json
{
  "schema": "arc-loop-audit.sensor-result",
  "schemaVersion": 1,
  "tool": "audit-projection",
  "snapshotSha256": "<hex>",
  "projectionSha256": "<hex>",
  "projection": { "...": "projection v1" }
}
```

The result is bounded by the input bounds and deterministic. Because Arc Loop host revision covers package.json + tools.json + entry bytes (not imported helpers), keeping the entire sensor logic in the single entry means other packed files cannot alter sensor results under an old pin; changing the entry triggers `PROVIDER_REVISION_CHANGED` and the host refuses the old pin. The host is **not** a sandbox: boundary guarantees are code review, self-contained entry, strict schema, package allowlist and negative tests. Raw snapshots/databases must stay outside the project root and are never accepted by tool calls.

## 5. Versioning and private data

Package `@arc-loop/audit` 0.2.0 is development/pre-release, private and not published to npm. Any runtime change bumps SemVer and produces a new packed archive/pin. Only synthetic fixtures and public published data live in Git, tests and the package; raw databases, transcripts, local paths, secrets and personal data never do. Version 0.2.0 fixes row-version gating for Pi Roam 1.12.0 v2 tables, recognizes standard `pi.harness.input`, and keeps `$v`=1 only for v1 tables; the historical v0.1.0 tag is unchanged.
