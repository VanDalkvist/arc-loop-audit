# Changelog

Release tags are immutable. Rejected or premature tags are historical evidence only and must never be used or moved. Development changes on main are not a release. This history was separated from the [previous README](https://github.com/VanDalkvist/arc-loop-audit/blob/38289f2f6d09ef90e284d2a9d1f588bf150fa3fa/README.md); the detailed exact-archive acceptance and compatibility records remain traceable in that revision, [the consumer contract](docs/contract.md), and [native roadmap](ROADMAP.md).

## Development on main (not released)

### 0.10.0 — complete verifiable catalog, explicit missing facts and historical v1 slices (not released)

Semantic results move to `schemaVersion: 2` with a separate `schema-v2.mjs` and generated `result-v2.schema.json` (`urn:arc-loop-audit:semantic-result:v2`). Current admission requires every exact row of the 32-question `criterionCatalog` (id, criterion, stage, actor, entity), at least one primary artifact/session evidence item per ability, `missingFact` and `continuation` on every `unknown` (forbidden otherwise), and negative evidence on every `negative`. Named Guide/Sensor/Gate/Tool records require the actual `package` identity; `effect: verified` requires evidence outside the invocation's own evidence; map rows distinguish equal local tool ids from different packages. Historical `schemaVersion: 1` results remain immutable and readable through `validateHistoricalResult`/`parseStoredResult`; the renderer and `reportIntegrity` classify them only as historical incomplete slices under «Исключённые admitted-результаты и исторические неполные срезы», never as current columns, and the map exposes `missingFact`/`continuation` in detailed grounds. `validateResult` now rejects v1 and incomplete v2 results; `persistResult` writes only v2. Source skill/reference and contract updated; SemVer minor 0.9.0 → 0.10.0; runtime exports add `result-v2.schema.json` and schema-v2 helpers while retaining v1 historical schema exports. No npm publication or deploy.

### 0.9.0 — real-evidence cleanup: remove active synthetic controls and synthetic test gate (not released)

Removed active synthetic audit infrastructure: `modules/audit-controls/` and the `docs/research/2026-12-30/audit-controls/` corpus with traps, good controls, oracle key and blind reader packet; synthetic mutation/public-Git report control tests; synthetic ATIF report fixtures (`modules/report/fixtures/atif.mjs`) and the synthetic test suites for report, project-tool Sensor/evidence-binding, integration, semantic-result, source-episode and audit-controls. The historic synthetic materials remain in Git history and archived research documents marked as not counted; old `.arc-loop` records and real result JSON/comparison bytes were not rewritten. `package.json` `scripts.test` no longer runs a synthetic full suite: it now runs `scripts/verify-real-evidence.mjs` over the actual saved real results, comparison, historical baseline, schemas, locator presence and active-path cleanliness, plus static report-import and package/release checks. No new runtime exports, dependencies or package files; the removed operator-only controls were not a runtime package export. SemVer minor 0.8.0 → 0.9.0 (removes the active synthetic operator module/gate; runtime `./sensor`, `./evidence-binding`, `./report` and `./semantic-result` APIs remain compatible). Independent native provider binding was repinned by native `tools remove/add` for 0.9.0.

### 0.9.0 development update — explicit multi-column sources and audit identity (package version unchanged)

`renderComparison`, `reportIntegrity` and `persistResult` accept an optional `columns` array of explicit column descriptors `{key, arc, role, label, evidenceScope, source, provenance}` resolved by exact validated `source` identity from `fresh` results, requiring the complete 26-baseline rubric; duplicates, mismatches, conflicts with `currentSources` and incomplete results fail explicitly (`COLUMN_SELECTION_INVALID` / `COLUMN_RESULT_INCOMPLETE`) and are never guessed. With `columns=[]` the previous single-column behavior and bytes are unchanged. With explicit columns the Arc slot is replaced by the listed columns (for example `48 · сессия` and `48 · Git`), while historical columns 41/43/47/44/49, 156 baseline marks, six unassessed new criteria `?` and active identities for excluded results are preserved; each column has its own cells, named tool rows, coverage/unassessed list, historical deltas, hidden Pi transport/visible accounting scoped to the column, and source/fresh-basis metadata with label, key, role, evidenceScope, revision, snapshot SHA-256, source identity and provenance. `reportIntegrity(…,{columns})` adds `columns` entries while keeping legacy `arcs` for non-explicit selected results.

Optional `source.auditId` (`[A-Za-z0-9][A-Za-z0-9._:-]{0,79}`) was added to the v1 schema and generated JSON Schema so a corrected public-Git audit with the same repository/Arc/revision/snapshot/evidenceScope gets a distinct immutable identity/file name and is displayed in sources/excluded metadata; old results without it keep their bytes and identity. This supports correcting the old b5ed public-Git result with a new corrected audit result instead of rewriting it (old b5ed remains excluded/historical). `scripts/verify-real-evidence.mjs` adds a real-artifact check rendering the real session result (220b / 0b4d3b9c) and real public-Git result (b5ed / b8015b4a) as two columns and verifying separate coverage, 8 vs 3 historical deltas, transport 21/81/54 vs 0/0/0, excluded Arc48/Arc49 fixtures and `?` on the six new predicates; no synthetic fixtures or tests were added.

### 0.9.0 development update — corrected real session and public-Git columns (package version unchanged)

Published two new immutable results without rewriting old ones: `result-56a7dddc…` (session corrected from `0b4d3b9c…`, `evidenceScope: mixed`, `auditId: arc48-session-corrected-2026-12-30`, 26 abilities and retained 94 toolUsage entries) and `result-5be31612…` (mixed r2 corrected from `b5ed6f5f…`, `evidenceScope: mixed`, `auditId: arc48-public-git-corrected-r2-2026-12-30`; public-Git base plus explicit primary-session clarification of codes/worktree). Corrections from the real primary session: `30300→30302` INSTRUMENT_MISMATCH (`isError=true`), `30320→30322` NO_MATCHING_ASSIGNMENT (`isError=false`), `30328→30330` MISSING (`isError=false`), `30332→30334` INSTRUMENT_MISMATCH, `30336→30338` Run006 INCOMPLETE/Run007 FAILED, `30031→30033` manual package restore; worktree fa2ef8a gave NO_MATCHING_ASSIGNMENT/MISSING while worktree ec0726e successfully wrote Run006/Run007, return went new turn2/run5; session capability-11 observed, 18 partial, 19 observed, 20/21 negative, 24 partial (no false lesson.json premise), 23 unknown, 12 partial. Consolidated copy `addb5c16…` recorded as Unknown/unreproducible by standard SQLite backup in limitations. `comparison.md` is rendered from explicit data columns in `comparison-columns.json` (`48 · сессия`, `48 · Git`); old `0b4d…`, `b5ed…`, fresh 48 (28) and 49 (20) remain excluded with reasons; 156 historical marks and six unassessed criteria preserved; each active column has 3 historical deltas (12,18,23), session transport 21/81/54, Git transport 0/0/0. `scripts/verify-real-evidence.mjs` verifies both result hashes, columns config, byte-identical render, coverage/deltas, excluded identities, real locators and absence of the wrong combined mismatch claim. R2/R3 corrections: session locators 30031/30033 corrected to reviewer thread `27937` (all 290 unique session locators resolve to matching archive thread ownership); capability-26 records substantive equivalence of both sheets with formal Q2 minimal advantage B (A 5/6, B 6/6); capability-21 old public L99 wording is kept only as refuted correction evidence, not an active claim. Independently admitted predicate `repeated-work-guide-fit` (stable-audit-review PASS; wording fixes: guide invoked in A and executor, not B; exact 30735 result summary) was activated as new session result `result-b393674a…` (27 abilities, 94 toolUsage, `auditId: arc48-session-predicate-r2-2026-12-30`): session column 27/32 with 5 unassessed and row partial/🟡, Git column 26/32 with 6 unassessed and row `?`; old session r1 and other historical results remain excluded. No package/runtime API change, version remains 0.9.0.

### 0.8.0 — public-Git evidence scope and corrected active Arc48 report (not released)

Optional `source.evidenceScope` (`public-git`/`authorized-session`/`mixed`) separates evidence scope without breaking old results; multiple results for one Arc are resolved only by explicit `currentSources`, rendered as the selected column while other admitted results appear in «Исключённые admitted-результаты» with coverage/reasons/compact ability list. Published a new immutable public-Git semantic result for Arc48 built only from pinned public `VanDalkvist/arc-loop@94ed980` Git locators (26 baseline criteria; Run006 corrected to INCOMPLETE 6 NOT_RUN; restored Guide/A-B/lifecycle/lint/editor negatives; 20/21/24 restored, 11/12/18 partial, 23 unknown, six new criteria unassessed) and selected it as current without editing the old session result, old fresh 48 (28 abilities), or old 49 (20 abilities); three old results remain visible as excluded. Active comparison.md now has 4 historical deltas, corrected claims/provenance and excluded results; independent review and fresh reader verification recorded separately. SemVer minor 0.7.0 → 0.8.0.

### 0.7.0 — honest report boundaries and frozen audit controls (not released)

Semantic-result reports now state catalog coverage (the accepted Arc48 result shows 26/32 with six unassessed new criteria), list every changed cell against the historical reviewed matrix, and count hidden Pi transport records/locators omitted from the visible report; the exported `reportIntegrity` returns the same deterministic summary. Regenerated Arc48 `comparison.md` from the immutable result (`0b4d3b9c…` unchanged); 156 historical cells and all result bytes preserved. Added operator-only `modules/audit-controls/` with a frozen corpus of 12 traps + 2 good controls, separate oracle key, pure deterministic scorer, and mutation-control tests; no new package export/dependency/engine. SemVer minor 0.6.3 → 0.7.0.

Presentation-only correction: the [current comparison](docs/research/2026-12-29/session-audit-real-flow-review/comparison.md) omits standalone Pi transport/codemode blocks and empty unknown stage fields; canonical admitted JSON and all 54 wall rows are unchanged. Criterion evidence retains recipient and Run sources. Reviewed exact renderer commit `b6e22b1`; 27/27 semantic-result checks passed. No new stable tag or semantic admission claim.

## Released versions

### [v0.6.3](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.6.3) — compact map and native activation (structural release)

Compact unified product map; correct existing checkout native evidence-binding activation to the candidate package version. Regression: existing selected provider must be discoverable and callable after owning release reattachment; stale pin fails. Exact stable runtime/producer full suite passed including existing-project upgrade and safe pack boundary. Independent cold semantic admission failed; no claim of automatic audit success. Arc14 remains open.

### [v0.6.2](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.6.2) — premature automatic intermediate tag (not accepted)

Automatic tag points at a0211d095a2dbe0fc8688fabad758950c69c8eed, before the compact wall correction and cold semantic admission. Immutable and not used for ordinary audits. Exact compact candidate d9caa77bf76b1fc3e34fca8d5140a24488d200a5 uses a single sectional map with compact color/linked evidence, concrete product criteria and exact named tool questions; cold evaluation pending. Local source-episode aid remains outside the metadata package runtime. No npm publication or deploy.

### [v0.6.1](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.6.1)

Unified session audit on the current stable producer [v0.4.0](https://github.com/VanDalkvist/pi-durable-audit/tree/v0.4.0), exact outer tool-pair indexing, current native evidence binding and single comparison report. Peer range follows development policy (0.*); the active audit requires the released index capability. No npm publication or deploy.

### [v0.6.0](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.6.0) — earlier immutable cleanup checkpoint

Breaking change: one current session audit skill and semantic-result contract; removed the limited deterministic semantic leaf and superseded separate semantic-progress skill. Historical inputs, results and immutable release tags are unchanged. The deterministic ATIF adapter/report and evidence-binding Sensor remain. Automatically tagged at the earlier cleanup checkpoint; superseded by v0.6.1.

### [v0.5.4](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.5.4)

Producer-owned paged-chain composition for the compact comparison map; preserves the 0.5.3 compact map, corrected producer integration and limited semantic projection leaf. Supersedes premature v0.5.0/v0.5.1/v0.5.2 tags. Not published to npm and not installed on a live project in the recorded release.

- **Paged chains / issue 2 remediation:** one `pages` chain maps to one logical column/session (29 chains -> 29 columns; the logical sessions cap 32 is unchanged; pages per chain max 64, one thread per page). Each page is decoded and privacy-scanned; `composePagedAudit` validates source/chain/order/duplicate/overlap/thread/continuation/ledger-once/coverage and computes metrics/phases once on the merged timeline, including cross-window tool call/result pairs. Report maps the composed audit once via `buildSessionRecords`, so pages are never columns and page metrics are never blindly summed; merged entries/tasks may exceed 500/512 in memory without ATIF re-encoding (no cap removal), and ledger facts occur once per thread. Map session metadata adds `mode:"paged-chain"`, `pageCount`, sanitized `paging:{version,sourceId,complete,ledgerPolicy}` (continuation tokens are never stored/rendered) and composed thread window/truncation summaries; safe rejection is `INVALID_PAGED_CHAIN` with whitelisted producer finding codes, or `PRODUCER_COMPOSE_UNAVAILABLE` if the installed producer lacks `./compose`, with no echo. Negative baseline preserved: `VanDalkvist/arc-loop@8f1e645` `docs/research/2026-12-29/plugin-audit-replay/issues.md` item 2 showed 50 individual pages passing but all 50 in one map failing `INVALID_INPUT` (max 32), a parent's 9 windows becoming 9 columns, and first-page report losing 4250 entries. Current v0.5.4 + exact producer 0.3.3 external/main-reported frozen-base replay passed 29 logical columns from 50 pages: 13207 unique entries, 16793 tasks, 6480 matched pairs including 8 cross-window pairs, 4 truly unmatched calls / 0 orphan results, 29 ledger facts once, and exact details; synthetic tests cover 29 chains/58 pages within the 32 cap (33 rejected), 510-entry/522-task merged caps, duplicate/overlap/source/ledger/thread/multi-thread rejection and privacy.

### [v0.5.3](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.5.3)

Accepted `42f87ac`: limited semantic projection and schema-maximum fixes. Explicit unknown results and corrected output bounds; original negative trials preserved.

### [v0.4.2](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.4.2)

Corrected-producer integration; exact producer compatibility controls verified separately.

### [v0.4.1](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.4.1)

Compact comparison map with separate details and source-addressed historical overlays.

### [v0.3.3](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.3.3)

- **Schema-bound compatibility (Wave 1 external audit P0):** valid metadata-only producer 0.2.3 documents with schema-defined `entries[].usage.reasoning: null` (and its sibling nullable `usage.output`) pass both the sensor and comparison map. Only direct fields of schema-validated `usage` objects (entry and ledger usage records) may carry `reasoning`/`output` as number or null; `reasoning`/`output` or arbitrary forbidden keys anywhere else are rejected, as are reasoning text, private paths, canaries and forged decoded inputs, with no echo. Null/unknown remains null/unknown, never zero; the fix does not use a null→0 substitution. The audit source is `VanDalkvist/arc-loop@9e0c954` `docs/research/2026-12-28/first-plugin-audit/issues.md` P0 and `coverage.json` (29/29 validator+sensor, 21/29 map before patch). Operational limits: the producer `pi-durable-audit/schema` decoder owns all field/schema validity; the privacy scan is a policy layer rather than a second validator; source coverage caps/limits remain producer-owned; the compatibility control set is run separately against exact producer 0.2.3 and any new producer without mixing results.

### [v0.3.2](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.3.2)

Privacy-preserving producer sectionCount compatibility and neutral test paths, Unicode parity, independently rechecked release patch.

### [v0.2.0](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.2.0)

Corrected offline Pi Roam reader package, read-only and version-gated metadata fallback acceptance at that historical stage. Pi reader ownership moved to the producer afterwards.

### [v0.1.0](https://github.com/VanDalkvist/arc-loop-audit/tree/v0.1.0)

Initial immutable historical release.

## Rejected or premature tags (not usable)

| Tag | Exact recorded candidate | Reason |
|---|---|---|
| v0.5.2 | `d1693d9` | Rejected on main frozen-base schema-max thread with >253 tool results due issues cap 256. |
| v0.5.1 | `971bcc9` | Premature/unaccepted, rejected before printable toolCallId/head fix. |
| v0.5.0 | `852d615` | Premature/unaccepted release candidate. |
| v0.4.0 | `a9ec523` | Premature/unaccepted release candidate. |
| v0.3.1 | `d4aad9b` | Premature/unaccepted patch. |
| v0.3.0 | `5fc65e6` | Rejected release candidate. |

All accepted and rejected tags are retained intact. Do not use or retag rejected candidates.

## Recorded producer compatibility baselines

- Producer compatibility baselines (separate public repo/package): exact `pi-durable-audit` 0.2.3 (reviewed `0dc7ac7`, tar SHA-256 `6e98aa834423186559d1b4cf9298ec97b7dd789bddfe4561117e767c7fc42edc`), corrected 0.3.1 (commit `922557a5086a30d3661612f44612fc0e54aeeef3`, tar `dist/pi-durable-audit-0.3.1.tgz` SHA-256 `b0d2652b7a57925256ef2bf294c26f741b4dcd0bd958c9d808016811b45b74a9`), intermediate phase-fix 0.3.2 (commit `5d77f259c35373895355ee9b8127fced5ab07429`, tar SHA-256 `59c205c7ecdeefeac805dcb4cd6a04973f34cdf23e3def96a1a1e2237e52e677`) and current corrected 0.3.3 (commit `ddb6b4d03e907dc95f9e73caa170f72d20678ade`, tag `v0.3.3`, tar `dist/pi-durable-audit-0.3.3.tgz` SHA-256 `2cf8eea45bc046f62d0bf1d6d6e7534d6504d86a8b3b30a4c210d1d78692a7ba`; 31 files including `modules/compose/index.mjs`). Producer 0.3.0 candidate is rejected and its immutable tag is not used or moved. 0.3.1 is additive/optional: old 0.2.3-shaped documents still validate/decode; it adds safe `NestedFact` coverage fields/nested.* metric ids (absence != zero), optional harness-input author/owner-lineage fields, phase method `task-input-to-first-final-stop-v1`/`inputPhases`, optional `window`/`paging` metadata and packaged metrics modules; 0.3.2/0.3.3 keep old 0.2.3/0.3.1 documents decodable while fixing phase reopening (0.3.2) and adding native paged-chain composition (0.3.3). No raw args/results/paths are added and privacy filters are unchanged. System entry metadata in the 0.2.3+ line carries numeric `sectionCount` (0..64), not arbitrary `sectionKeys` strings. The transfer document remains a consolidated metadata-only ATIF v2.0 `trajectories` NDJSON document; Pi-specific facts/provenance live in the producer-owned audit extension namespace. The compatibility control set is verified separately against exact 0.2.3, 0.3.1, 0.3.2 and 0.3.3 without mixing results.

## Reproduction references

The historical exact host/producer archives, control sets, command sequence and acceptance limits are preserved in the [previous README at its original revision](https://github.com/VanDalkvist/arc-loop-audit/blob/38289f2f6d09ef90e284d2a9d1f588bf150fa3fa/README.md#arc-loop-clean-consumer-integration); see also [the contract](docs/contract.md) and [control examples](docs/research/2026-12-28/control-examples/). These are reproducibility pins, not instructions to use an obsolete release for new work.
