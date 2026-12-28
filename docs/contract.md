# Consumer contract — Arc Loop Audit 0.3.0 (ATIF v2.0 adapter)

Status: 0.3.0 development. This repository is a strict consumer/comparison layer for metadata-only **ATIF v2.0** trajectories produced by `pi-durable-audit` 0.2.0. The producer owns Pi Durable reading, session analytics, phase boundaries and the single public schema/decoder. This contract describes only consumer behavior and guarantees; it does not redeclare ATIF or producer extension fields.

## 1. Single public source and transfer boundary

- Transfer standard: [ATIF v2.0](https://atif.harborframework.com/spec/v2.0), schema version `ATIF-v2.0`, official JSON Schema 2020-12 from `harbor-framework/atif` pinned by the producer at `8fae085020bd737a3fc712cfbcae032cb8433c49`.
- Producer package: `pi-durable-audit` 0.2.0 (separate public repository). The transfer document is a consolidated metadata-only `trajectories` NDJSON document. Producer audit facts, phases, tasks, ledger, coverage and provenance live in the producer-owned extension namespace `https://github.com/VanDalkvist/pi-durable-audit/schema/audit/v1`; native ATIF fields carry only ATIF-native metadata/metrics.
- Public decoder/schema (the only definition of fields): `pi-durable-audit/schema` (`modules/contract/index.mjs` in the producer package) and `pi-durable-audit/atif.schema.json`. Exports used here: `ATIF_SCHEMA_VERSION`, `ATIF_AUDIT_EXTENSION_NAMESPACE`, `ATIF_AUDIT_EXTENSION_SCHEMA`, `validateAtifAuditDocument`, `decodeAtifAuditDocument`, `canonicalJson`. The producer package depends on `effect` and `ajv`; Pi/Durable packages are optional peers only and are not imported or installed by importing `pi-durable-audit/schema`.
- This package does not copy or re-describe those fields, does not implement a parallel ATIF validator and does not recompute session analytics. The old `arc-loop-audit.snapshot` / `arc-loop-audit.projection` internal API is retired and is not published as ATIF.

## 2. Strict adapter sensor (`@arc-loop/audit/sensor`)

Exports: `TOOL_ID = "audit-atif"`, `TOOL_INPUT_SCHEMA`, `auditAtif(input, context?)`, `AtifSensorError`, `MAX_ATIF_INPUT_LENGTH`, `MAX_ATIF_RECORDS`, result schema constants.

- Input envelope: one object `{ "atif": string }` (Effect Schema, strict generated JSON Schema, `additionalProperties: false`). `atif` is inline metadata-only ATIF v2.0 `trajectories` NDJSON, 1..4,000,000 characters and at most 12,000 records. No path/file/target/URL/command/SQL/context input fields; no measurement contract (`arc check`) or database surface.
- Decoding: `decodeAtifAuditDocument(input.atif)` from `pi-durable-audit/schema` is the only syntax/schema/document/extension validator. Its findings are reduced to safe code strings (no values, keys, paths or lines echoed by this adapter). Invalid documents fail with `AtifSensorError` code `INVALID_ATIF_DOCUMENT`; invalid input envelope fails `INVALID_ATIF_INPUT`.
- Metadata-only policy enforced on top of ATIF (because ATIF schema permits raw content): reject with `METADATA_ONLY_POLICY_VIOLATION` and safe codes if the document contains raw content/reasoning/arguments/output/citations/system instructions/descriptions/tool or skill catalogs/environments/notes/titles/tags/principal/error messages/text/data fields; if any extension namespace other than the producer audit namespace is present; if `modified_fields` is anything other than omitted policy redactions with code `METADATA_ONLY_ALLOWLIST`; or if records other than `meta`, `trajectory`, `step` appear. Nothing from the rejected payload is returned or echoed.
- Result: deterministic envelope `{ schema: "arc-loop-audit.atif-sensor-result", schemaVersion: 1, tool: "audit-atif", atifSchemaVersion, extensionNamespace, documentSha256, status, audit }`. `audit` is the producer-decoded ready evidence (issues/source/bounds/total metrics/threads with phases/metrics/entries/tasks/ledger); this package adds no analytics. `documentSha256` is SHA-256 of canonical JSON of the decoded `{atif,audit}`. A valid producer document with `audit.status = "unsupported"` returns `status: "unsupported"` with empty threads/metrics and explicit issues, never zero or success.
- The handler performs no filesystem, database, network, environment/clock/random or tool-context reads. It is trusted provider code (the Arc Loop host is not a sandbox); the entry imports only `node:crypto`, `effect` and `pi-durable-audit/schema`. The host revision covers package.json/tools.json/entry; the external producer dependency is pinned by package manager/lock, not by the host revision.

## 3. Comparison map (`@arc-loop/audit/report`)

Exports: `buildComparisonMap`, `renderMarkdown`, `renderReport`, `defaultFrozenInput`, `emptyFrozenInput`, `FROZEN_SOURCE`, `SCHEMA`, `ReportInputError`, `STATE`, `BASIS`, `canonicalJson`, `sha256Hex`.

- Input: `schema: "arc-loop-audit.report-input"`, `schemaVersion: 2`, optional `frozen`/`artifacts`, `sessions: [{ rowId, label?, role?, atif }]` where `atif` is NDJSON string, record array, or decoded producer document accepted by the same `pi-durable-audit/schema` decoder. There is no snapshot/projection input path.
- Envelope/frozen/artifacts/sessions are validated with Effect Schema; ATIF and audit extension only through `decodeAtifAuditDocument`. Report never recomputes entries/tokens/tool pairs/cost/tasks/phases/ledger.
- Mapping: producer total/thread/phase metric facts become fact rows (`fact:<metric>`, `fact:thread:<threadId>:<metric>`, `fact:thread:<threadId>:<phaseId>:<metric>`); producer phases, tasks and ledger become phase/task/ledger rows. Every cell preserves producer state/basis/value/coverage/address/method plus row id, role and boundary. Non-data states carry `value: null`.
- Frozen base is empty by default (no Arc Loop 46-row history attributed to another project). `frozen: defaultFrozenInput()` explicitly opts into the published Arc Loop example snapshot (9 columns, 46 rows, 414 cells, 11 legacy negatives; pinned hashes unchanged). Frozen cells never change when sessions/artifacts are added. Mechanism rows in a dynamic column without supplied evidence remain `unknown`/`null` (or `unsupported` when audit status is unsupported). Artifacts are separate and only an explicit `column`+`row` binding fills that dynamic frozen-row cell.
- `renderMarkdown(map)` is deterministic, escapes data, distinguishes `observed/partial/not-observed/unavailable/unknown/not-applicable/unsupported`, and never prints unknown as zero. Errors are sanitized to codes/indices without raw values or key names; local path-like inputs are rejected.

## 4. Removal ledger (from baseline `ab5b2af` / v0.2.0)

Removed from `arc-loop-audit` after transfer:

- `modules/pi-reader/**`: Pi Roam worker snapshot reader, WAL-safe source copy, public Durable read-only path, metadata SQL fallback, Chord delta decoder, SQL row-version gate, options/limits, Pi fixtures/tests/README and `modules/pi-reader/package.json`/`package-lock.json`. Its Pi/Durable/Chord/pi-ai dependencies and exports (`./pi-reader`) are gone.
- `modules/projection/**`: deterministic session analysis engine, portable snapshot validation/projection shapes and old fixtures/tests. All session analytics/validation now come from `pi-durable-audit`.
- Old `arc-loop-audit.snapshot` / `arc-loop-audit.projection` input path in report and sensor; old tool id/input/output `audit-projection`.

Explicit guarantee changes/gaps (not silently hidden):

- The old SQL `$v`/`record$v` row-version gate is not ported to the producer's public Durable read path; public Pi Durable 1.12 read paths do not expose row-level versions. Old/unknown store-schema handling is the producer's responsibility and is documented there.
- ATIF schema is record-level; document/extension invariants are implemented by the producer decoder. ATIF permits raw content, so metadata-only relies on the producer allowlist plus this adapter's strict rejection policy.
- ATIF has no native phase/task/ledger/coverage/basis/address/method; these live only in the producer extension. `trajectory.agent.name` falls back to `unknown` when identity is absent. ATIF inclusive token accounting and all-or-nothing total cost mean partial totals/error placeholders are omitted in native metrics and detailed in the extension; catalog estimates are not payment.

## 5. Controls, version and dependencies

- Baseline controls preserved before transfer: `docs/research/2026-12-28/control-examples/` (historical portable baseline, report controls, Pi Durable controls, official ATIF positive/negative examples and producer narrow fixtures with provenance; synthetic/public only).
- Release 0.3.0 synchronizes root package/lock, sensor/report/docs/tests and tools manifest. Package files allowlist: `tools.json`, `modules/project-tool/index.mjs`, `modules/report/{index,frozen,render,metrics}.mjs` (plus npm package.json/README). Direct dependency: `effect` (`4.*`); optional peer: `pi-durable-audit` (`>=0.2.0 <1`); no Pi/Durable dependencies in root.
- Real database was never opened by this repository or reviewer; the only real observation is the main-reported aggregate (both explicit producer modes identical canonical JSON, 154+84 entries, `status: partial`, 132 pairs) with no full-coverage or phase-transfer claim.
