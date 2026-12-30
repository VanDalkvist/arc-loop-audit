# Baseline control examples (historical, not a public API)

> **Исторические синтетические примеры; не засчитываются и не являются активным gate/инструкцией (0.9.0).** Только архив для истории; активная проверка использует реальные сохранённые артефакты.

Provenance: extracted from `arc-loop-audit` baseline `ab5b2afb1b3d0a65c03d4b6b98d0819b16148f43` (v0.2.0, tag `v0.2.0`) and arc records `adf29b3`. These files freeze the exact synthetic inputs and behavioral expectations used before extracting Pi Durable session reading/analytics to the separate `pi-durable-audit` repository.

**Not a contract or schema proposal.** Field names in these baseline snapshots belong to the pre-extraction `arc-loop-audit.snapshot`/`projection` internal API. They must not be published as the new public contract, and consumers must not keep a second field description. The producer/reuse comparison must choose the contract/standards first (JSON Schema 2020-12 + Effect Schema candidate, existing contracts compared on positive and counterexample, one public schema/decoder source, no transitive Pi dependency when importing the schema).

## Contents

- `portable-baseline.json`: synthetic complete/partial/unsupported baseline snapshots, deterministic projection hash/cell controls, and rejected-input expectations (unknown/unsupported never zero or success; canary values not echoed).
- `report-controls.json`: comparison-map controls — default empty frozen base (no Arc Loop 46 rows attributed to a third-party project), explicit opt-in published map (9 columns, 46 rows, 414 cells, legacy negatives), mechanism rows `unknown` without evidence, factual metric rows populated, cost payment unknown, stable hashes.
- `pi-durable-controls.json`: synthetic Pi Roam 1.12.0/Durable metadata snapshot from the realistic fixture (generated through official Chord/Durable APIs plus table-version-correct task rows), positive/negative gate and metadata controls, and the **aggregate-only** real observation permitted by main (both explicit modes identical canonical JSON, 154+84 entries, status `partial`, 132 pairs).

## Guarantees to compare before/after the Effect + standards refactor

- Determinism: identical canonical JSON/SHA-256 for identical input; no hidden clock/random/locale.
- Explicit states: `observed/partial/not-observed/unavailable/unknown/not-applicable/unsupported` distinct; non-data values are `null`, never `0`/success.
- Evidence basis/address/coverage/method preserved for every fact; session analytics owned by `pi-durable-audit`, arc-loop-audit only consumes/compares.
- Metadata-only allowlist: no prompts/thinking/summaries/handoffs/tool arguments/results/error text/paths/SQL rows/secrets; canaries and raw DBs never enter Git, tests or package.
- Gate strictness: official Chord 1.12.0 row version `$v` equals table definition version (v1 tables 1; tasks/submissions 2), `record$v`=1; mixed/old/wrong/unknown versions rejected; empty tables allowed; both read branches byte-identical.
- Standard input/unknown fields: standard `pi.harness.input` is metadata-only and not partial; unknown fields ignored safely; truly unknown kinds mark only their thread partial without zeroing others; task manual abort/missing/invalid flags explicit.
- Strict bounded sensor input/privacy: extra/path/SQL/oversized/canary payloads rejected without echo; self-contained entry imports only `node:crypto`; trusted provider is not a sandbox; no measurement/`arc check` DB surface.
- Consumer integration: add/discover/CLI/MCP/disable/uninstall, built-in history intact, helper/entry tamper behavior, package allowlist/privacy.

## Limits

- Only synthetic/public data here. No real database was opened or copied by the agent/reviewer; the real observation is aggregate-only as reported by main and is not claimed as full coverage or transferable to tasks without phase boundaries.
- These controls compare guarantees on examples, not a proof of semantic correctness, payment, causality or ROI.
