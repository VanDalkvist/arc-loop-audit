# Arc Loop Audit

**0.4.1 · current release on main (compact-map release superseding premature v0.4.0 tag; not published to npm, not installed on a live project).**

Release history/tags are immutable: use **v0.4.1** for this release. Historical tag `v0.4.0` points to premature/unaccepted candidate `a9ec523` (automation tag before independent PASS and docs sync) and must never be used or moved. Historical `v0.3.0` (rejected `5fc65e6`) and `v0.3.1` (premature/unaccepted `d4aad9b`) are never used or moved; `v0.3.2` and `v0.3.3` remain immutable; `v0.1.0` and `v0.2.0` are unchanged and never moved.

Strict read-only Arc Loop Audit adapter sensor and comparison map over metadata-only **ATIF v2.0** trajectories produced by [pi-durable-audit](https://github.com/VanDalkvist/pi-durable-audit). Pi Durable session reading and session analytics live in the producer package; this repository owns Arc Loop/harness consumption and comparison, not a second reader or analytics engine. No live collection, database access, automatic local discovery or LLM.

Only synthetic inputs and public sources belong in this repository. Raw session databases, transcripts, prompts, tool arguments/results, personal paths and secrets are never exported or packaged.

## Transfer contract: ATIF v2.0

- Standard: [ATIF v2.0 Specification](https://atif.harborframework.com/spec/v2.0) (`ATIF-v2.0`, official JSON Schema 2020-12 pinned by the producer from `harbor-framework/atif` commit `8fae085020bd737a3fc712cfbcae032cb8433c49`).
- Producer package: `pi-durable-audit` 0.2.3 (separate public repo/package; reviewed commit `0dc7ac7`, exact tar SHA-256 `6e98aa834423186559d1b4cf9298ec97b7dd789bddfe4561117e767c7fc42edc`). System entry metadata no longer carries arbitrary `sectionKeys` strings; it carries only numeric `sectionCount` (0..64), while `toolsAdded`/`toolsRemoved` remain. The transfer document is a consolidated metadata-only ATIF v2.0 `trajectories` NDJSON document; Pi-specific tasks/phases/ledger/coverage/basis/address/provenance live in the producer-owned audit extension namespace.
- **Single public schema/decoder source:** `pi-durable-audit/schema` (pure Node ESM, Effect Schema + Ajv, embedded official ATIF schemas, **no filesystem reads**, no `@earendil-works` runtime imports) exports `ATIF_SCHEMA_VERSION`, `ATIF_AUDIT_EXTENSION_NAMESPACE`, `ATIF_AUDIT_EXTENSION_SCHEMA`, `validateAtifAuditDocument`, `decodeAtifAuditDocument`, `canonicalJson`. The generated extension JSON Schema is `pi-durable-audit/atif.schema.json`. This repository does not redeclare those fields or implement a second validator; its code imports the producer decoder directly. Pi peer packages are optional peers of the producer and are not installed when importing `pi-durable-audit/schema`.
- Producer interface details, field semantics and known ATIF gaps/losses are owned by `pi-durable-audit` (`docs/contract.md`). This repository documents only consumer behavior, strict policy and guarantees.

## Layout and public surface

| Module / file | Responsibility | Public contract |
|---|---|---|
| `modules/project-tool/index.mjs` | Strict read-only Arc Loop adapter sensor over inline metadata-only ATIF | `auditAtif`, `TOOL_INPUT_SCHEMA`, `TOOL_ID = "audit-atif"`, `AtifSensorError` |
| `modules/report/` | Compact comparison axes + separate exact details/drill-down + source-addressed overlays over producer ATIF facts/phases/tasks/ledger; no Pi/DB/analytics | `buildComparisonMap`, `renderMarkdown`, `renderDetailsMarkdown`, `renderReport`, `defaultFrozenInput`, `emptyFrozenInput`, `FROZEN_SOURCE`, `defaultHistoricalOverlay`, `HISTORICAL_OVERLAY_SOURCE`, `SCHEMA`, `OVERLAY_SCHEMA`, `ReportInputError`, `STATE`, `BASIS`, `canonicalJson`, `sha256Hex` |
| `modules/release/` | Package allowlist, dependency, pack and privacy-canary checks | tests only; not in package |
| `modules/integration/` | Portable route and clean-consumer acceptance tests | tests only; not in package |

Root package `@arc-loop/audit` 0.4.1 is ESM (`"type": "module"`), private, with direct dependency `effect` (`4.*`) and optional peer dependency `pi-durable-audit` (`>=0.2.3 <1`). Consumer installs must install the producer package; no Pi runtime packages are required for `@arc-loop/audit/report` or `@arc-loop/audit/sensor`. Exports:

- `@arc-loop/audit/arc-loop-tools` → `tools.json`
- `@arc-loop/audit/sensor` → `modules/project-tool/index.mjs`
- `@arc-loop/audit/report` → `modules/report/index.mjs`

Package files are an explicit runtime allowlist: `tools.json`, `modules/project-tool/index.mjs`, `modules/report/{index,frozen,render,metrics}.mjs`. Tests, fixtures, locks, node_modules, databases, transcripts, docs and the removed Pi reader/analytics are not packed.

## Strict adapter sensor (`audit-atif`)

`tools.json` declares one computational read-only sensor: id `audit-atif`, entry `./sensor`, handler `auditAtif`.

- **Input:** `{ "atif": "<ATIF v2.0 trajectories NDJSON>" }` — strict Effect Schema-derived JSON Schema with `additionalProperties: false`, input length 1..4,000,000 characters and at most 12,000 records. No path, file, target, URL, command, SQL or context fields exist; no measurement contract/`arc check` or database surface.
- **Single decoder:** the handler calls `decodeAtifAuditDocument(input.atif)` from `pi-durable-audit/schema`. Official ATIF schema and document rules plus the producer Effect Schema extension are validated there; this package never re-implements them.
- **Strict metadata-only policy on top of ATIF:** because ATIF itself permits raw content and the producer extension schema permits general strings, the adapter applies a fail-closed privacy filter before returning anything: (1) a raw ATIF core allowlist permits only producer-emitted record kinds/fields (`meta`/`trajectory`/`step`, numeric metrics, safe identifiers, metadata redactions); raw content/reasoning/arguments/output/citations/summary/command/cwd/parameters/approval/notes/titles/tags/principal/system-instructions/tools/environments/model/agent extras and `session`/`extension` records are rejected; (2) every string key/value, including inside producer extension payloads, is checked (raw plus every percent-decoded candidate; unresolved percent escapes fail closed after a bounded 64-pass decode) for path-like values and credential-like patterns (known relative path roots, absolute paths, traversal, drive prefixes, URI schemes with slash or known dangerous scheme names, backslashes, control chars; generic sk/pk/rk with `-`/`_` and live/test/prod/proj/ant or 12+ chars, gh*, github_pat_, xox*, AKIA/ASIA, PEM, Bearer, password/secret/api-key assignments, JWT, canaries), with safe printable producer metadata (tool/section names with spaces, safe punctuation such as `%`, colon tokens like `foo:bar`, leading dots, safe slash tokens such as `server/tool`, and producer `thread/phase` ids like `1/phase-1`) allowed while raw enum-like fields stay token-only; `/`-containing names are allowed only when every segment is a safe metadata token and not a known path root/dot/traversal, so this policy does not claim to distinguish every relative name from a path; (3) only the producer audit namespace is admitted and `modified_fields` must be omitted policy redactions with code `METADATA_ONLY_ALLOWLIST`. Raw values, paths, keys and canaries are never echoed in errors or results; decoder exceptions and `canonicalJson` failures are wrapped in safe `AtifSensorError` codes.
- **Schema-bound compatibility (Wave 1 external audit P0):** valid metadata-only producer 0.2.3 documents with schema-defined `entries[].usage.reasoning: null` (and its sibling nullable `usage.output`) pass both the sensor and comparison map. Only direct fields of schema-validated `usage` objects (entry and ledger usage records) may carry `reasoning`/`output` as number or null; `reasoning`/`output` or arbitrary forbidden keys anywhere else are rejected, as are reasoning text, private paths, canaries and forged decoded inputs, with no echo. Null/unknown remains null/unknown, never zero; the fix does not use a null→0 substitution. The audit source is `VanDalkvist/arc-loop@9e0c954` `docs/research/2026-12-28/first-plugin-audit/issues.md` P0 and `coverage.json` (29/29 validator+sensor, 21/29 map before patch). Operational limits: the producer `pi-durable-audit/schema` decoder owns all field/schema validity; the privacy scan is a policy layer rather than a second validator; source coverage caps/limits remain producer-owned; the compatibility control set is run separately against exact producer 0.2.3 and any new producer without mixing results.
- **Output:** deterministic envelope `{ schema: "arc-loop-audit.atif-sensor-result", schemaVersion: 1, tool: "audit-atif", atifSchemaVersion: "ATIF-v2.0", extensionNamespace, documentSha256, status, audit }`, where `audit` is the producer-decoded ready facts/metrics/phases/tasks/ledger. The adapter does not recompute session analytics. Invalid ATIF throws `AtifSensorError("INVALID_ATIF_DOCUMENT")` with safe finding codes; privacy policy violations throw `METADATA_ONLY_POLICY_VIOLATION`; invalid input envelope throws `INVALID_ATIF_INPUT`. A valid producer document with `audit.status = "unsupported"` stays explicitly `unsupported`, never zero or success.
- **Trusted provider:** the Arc Loop host is not a sandbox. Guarantees come from the strict schema, single producer decoder (pure no-fs in producer 0.2.3), self-contained entry with no local runtime imports, code review and negative tests. The host revision covers package.json, tools.json and entry bytes; the external `pi-durable-audit` dependency is pinned by the consumer's package manager/lock (`>=0.2.3 <1`; acceptance uses exact producer tar SHA-256 `6e98aa834423186559d1b4cf9298ec97b7dd789bddfe4561117e767c7fc42edc`), not by the host revision. Raw snapshots/databases stay outside the project root.

## Compact comparison map (`report`)

`buildComparisonMap(input, options?)` accepts `schema: "arc-loop-audit.report-input"`, `schemaVersion: 2`, optional `frozen`, optional `artifacts`, optional `overlays`, and `sessions: [{ rowId, label?, role?, atif }]` where ATIF input is validated/decoded only through `pi-durable-audit/schema`. Output map schema is `arc-loop-audit.map` `schemaVersion: 2`.

- **View/default:** default `view: "compact"`; explicit `options.view="full"` opts into the previous full matrix for regression/comparison. `renderMarkdown(map)` renders according to `map.view`; `renderDetailsMarkdown(map, options?)` provides the separate deterministic details/drill-down with filters; `renderReport(input, options?)` remains the convenience entrypoint.
- **Compact axes:** metric axis (`metric + unit + scope + role`), phase axis (`role + producer method`), task type (`status + background + abortRequested`, null distinct from false), ledger axis (`role`), and frozen mechanism rows only with explicit frozen. Sparse cells exist only for primary facts: single fact keeps exact state/basis/value/coverage/address/method; multiple primary facts become a count-only group cell (`factCount`, state/basis counts, `detailIds`) with no composite state/value/score; zero facts are absent and rendered as missing/not-recorded, distinct from explicit unknown primary facts. Descriptive coverage counts are shown; no unknown becomes zero.
- **Details sidecar:** `map.details.facts` retains every primary non-synthesized fact (producer metrics/phases/tasks/ledger, frozen cells, artifact-bound cells) with deterministic length-prefixed `detailId` (`d:<columnLength>:<column>:<rowLength>:<sourceRowId>`), original row id and exact producer address; negatives/artifacts/sessions are preserved. Every primary non-null fact and negative result is reachable by `detailId`/address and via `renderDetailsMarkdown` (filters `column`, `axis`, `kind`, `state`, `detailId`).
- **Historical frozen opt-in:** default frozen is still empty; `frozen: defaultFrozenInput()` explicitly opts into the published 46-row/9-column/414-cell/11-negative example with unchanged `frozenSha256`. Original frozen cells/negatives and historical assessment are never rewritten.
- **Overlays:** `overlays` is an explicit opt-in strict `arc-loop-audit.overlay` v1 list of source-addressed corrections (target `column-coverage`, `negative`, or `frozen-cell`); overlay never mutates frozen cells/negatives/`frozenSha256`, is reported separately with `overlaySha256`, and original bytes remain intact. `defaultHistoricalOverlay()` contains only verified public corrections from `VanDalkvist/arc-loop@9e0c954` (A/B 48 is the same task with differing tool availability; independent reader 6/6 vs native first candidate 2/6), with source refs/hashes and limits.
- **Invariants:** no unknown-to-zero conversion, no composite score, no silent dropping of primary facts/negatives, no raw/private/DB data and no semantic/causal/ROI/payment inference; cost stays producer provenance. `unknown / not-applicable / unsupported / unavailable / not-observed` remain distinct in compact, full and details renderings.

Full consumer contract and removal ledger: [`docs/contract.md`](docs/contract.md).

## Arc Loop clean-consumer integration

Reviewed host archive used in acceptance: Arc Loop v0.40.1 built from tag `f6800de` (`arc-loop-0.40.1.tgz` SHA-256 `ee61dc21bbf90aee6a06db2a139a3a6f1480714811bad351e14ac0608d4a99f5`); no Arc Loop core files or built-in history are modified.

```sh
OUT=$(mktemp -d)
npm pack --pack-destination "$OUT" --ignore-scripts        # arc-loop-audit-0.4.1.tgz
cd "$OUT"
printf '{"name":"audit-pilot","private":true,"type":"module"}\n' > package.json
npm install --ignore-scripts /path/to/reviewed/arc-loop-0.40.1.tgz
npm install --ignore-scripts /path/to/pi-durable-audit-0.2.3.tgz   # producer peer (schema/decoder, pure no-fs)
npm install --ignore-scripts "$OUT/arc-loop-audit-0.4.1.tgz"
npx arc-loop tools add @arc-loop/audit --tool audit-atif
npx arc-loop tools list --json
npx arc-loop prepare --all-tools --json
npx arc-loop tools call audit-atif --payload "$(jq -Rs '{atif: .}' path/to/session.atif.jsonl)" --json
npx arc-loop tools disable @arc-loop/audit --tool audit-atif
```

MCP uses `arc-loop --mcp`: `tools/call` name `tools_call_audit-atif`, arguments `{ payload: { atif: <ATIF v2.0 NDJSON string> } }`. Owner management stays CLI-only. Disabling/uninstalling removes the sensor from discovery/calls while recorded facts and `arc-loop history` remain readable. The clean-consumer test verifies producer install without Pi packages, one `effect` copy, add/discover/CLI/MCP/negative/privacy/tamper/disable/uninstall/history, fake local SQLite untouched, package allowlist and privacy canaries.

## Controls and tests

Baseline synthetic controls are frozen in [`docs/research/2026-12-28/control-examples/`](docs/research/2026-12-28/control-examples/): legacy portable baseline, report controls, realistic synthetic Pi Durable controls and the official ATIF v2.0 positive/negative examples plus producer fixtures (updated with provenance `pi-durable-audit` 0.2.3 `0dc7ac7`, tar SHA-256 `6e98aa834423186559d1b4cf9298ec97b7dd789bddfe4561117e767c7fc42edc`; narrow positive `36590fdc…c5e4a` and negative `ed423859…a1004` bytes unchanged, 44 total + 125 thread/phase MetricFacts; new `producer-narrow-system-section.atif.jsonl` `3a74a50a…1b9f` has a synthetic `pi.system` entry with `sectionCount: 2`, no `sectionKeys`, and no path/canary strings; `reasoning-null.atif.jsonl` `0690507c…9ae0` is a schema-valid `usage.reasoning:null` control with unknown reasoning metric). Official `atif` CLI 2.0.0 `validate --strict` gives 0 findings on positive/system-section/reasoning-null controls and rejects negatives (non-inclusive tokens, non-contiguous step ids, missing action name). The strict adapter and report add metadata-only policy tests: schema-bound `usage.reasoning:null` compatibility with unknown/null preserved and wrong-field reasoning/forbidden keys rejected, U+2028/U+2029 parity, raw content/arguments/output/summary/model.payload canaries, credential/path strings injected into producer extension metric values/entry ids/tool names/raw fields, old `sectionKeys`/path injection rejection, unexpected extension namespaces, unsafe redactions, unallowed record types, path/SQL/extra payload fields and oversized input all fail without echo; decoder exceptions and lone-surrogate canonicalization are safe errors. Both surfaces follow the common rule that sensor-admitted metadata-only controls pass the map (tested across the shared control set). Compact map tests cover sparse axis/group cells without composite scores, unknown≠zero/missing distinction, exact detail reachability for primary facts/negatives, full-view opt-in, frozen immutability, opt-in source-addressed overlays and deterministic render/details output; external audit P1 controls (`VanDalkvist/arc-loop@9e0c954` `issues.md`, `coverage.json`, reader/first-candidate checks) supply the verified overlay facts.

Only the main-approved aggregate real observation is recorded with controls: both producer read modes gave identical canonical JSON, 154+84 entries, `status: partial`, 132 tool pairs; this is not full coverage, not transferable to tasks without phase boundaries, and no real database was opened by this repository.

```sh
npm ci --ignore-scripts
# install producer package for tests (tar or local link); no Pi peers are installed
npm install --no-save /path/to/pi-durable-audit-0.2.3.tgz
npm test
# full clean-consumer acceptance with reviewed host and producer archives:
ARC_TGZ=/path/to/arc-loop-0.40.1.tgz \
PI_DURABLE_AUDIT_TGZ=/path/to/pi-durable-audit-0.2.3.tgz npm test
```

## Limits and non-claims

- No live collection, automatic discovery, network, LLM, semantic/causal/ROI/payment inference; no automatic recovery of meaning or transfer of a result to another task without phase boundaries.
- Compact map summary is a comparison view, not a composite score or coverage claim; details/drill-down and exact source addresses remain the evidence surface, and historical frozen corrections are explicit opt-in source-addressed overlays rather than silent rewrites of the original map/assessment.
- Producer 0.2.3 removes arbitrary `sectionKeys` strings from system entry metadata and replaces them with numeric `sectionCount`; real section keys can be absolute instruction-file paths, so the strict path/credential filter is intentionally not weakened and these arbitrary strings do not enter the transfer. `toolsAdded`/`toolsRemoved` remain subject to the same strict string filter.
- ATIF JSON Schema is record-level; official document invariants and audit extension are enforced by the producer decoder. ATIF permits content fields; metadata-only is a producer allowlist plus this adapter's strict rejection policy, not schema enforcement.
- ATIF has no native phases/tasks/ledger/coverage/basis/address/method: those live only in the producer extension namespace. Pi catalog estimates are not payment; ledger is separate from entries; error placeholders are not measured zero.
- Removed from this repository after extraction: SQL metadata fallback, Chord delta decoder, row-version `$v`/`record$v` SQL gate, Pi/Durable packages and Pi-specific fixtures/tests. Public Pi Durable 1.12 read paths do not expose that row-version gate; incompatible/old store schema handling is now the producer's explicit responsibility/limit.
- The Arc Loop host is not a sandbox; trusted provider code is bounded by strict input schema, single decoder, code review and tests. Host revision does not hash dependency bytes; reproducibility of `pi-durable-audit` comes from the consumer lock/package manager. Producer 0.2.3 schema/decoder is pure ESM with embedded official schemas (no `node:fs`/`readFileSync`); the clean-consumer test deletes producer schema files before calling the sensor to verify no filesystem dependency. The clean-consumer single-`effect`-copy check follows the documented sequential install order (host, producer, audit); an arbitrary combined install order may hoist two compatible `effect` copies, so one-copy is verified for the documented order rather than every npm resolution.
- Tests use synthetic/public data only. No npm publication, live-project installation, deployment or claim of research-wide proof/cost savings is made.
