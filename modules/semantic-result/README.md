# Stored semantic results

This module saves **admitted final conclusions**, not a session input contract or another reader. The agent audits the requested arc with primary sources first (without using historical judgments as an answer key), then writes its own concise conclusions. The user supplies only the ordinary arc + SQLite request. Choose an authorized local output directory; keep the raw SQLite and source content elsewhere. Do not publish this directory unless the selected conclusions and source IDs have been reviewed for the intended audience.

## Public API

```js
import { baselineResults, validateResult, persistResult, renderComparison } from '@arc-loop/audit/semantic-result';
// result is built by the auditing agent from admitted findings.
const {resultPath, comparisonPath} = persistResult({directory, result});
```

`validateResult(value)` returns canonical validated JSON or throws `INVALID_SEMANTIC_RESULT` without echoing content. `renderComparison(results, {includeBaseline:false})` is also available for a standalone view; the default extends the exact historical six-column map. Both accept fresh result objects. `baselineResults` is a frozen read-only view of the inherited data; it is not a fresh result and cannot be submitted to `persistResult` or `validateResult`.

Each fresh result has `schemaVersion: 1`, `source: {repository, arc, revision, snapshotSha256}`, `abilities` and `limitations`:

- Source repository `owner/repo`, exact `arc-000NNN`, full 40 hex Git revision, full 64 hex SHA-256 of the scoped original snapshot (not a local path, not a zip label). Preserve the snapshot's actual scope and any source availability limits in `limitations`; do not invent a hash or claim a missing source was examined.
- Each ability: `id` (stable lowercase hyphenated ID), **criterion** (what would count as this capability), `label` (plain-language action), `stage` (readable grouping), `actor`, `entity`, `verdict`, `reason`, and four evidence arrays: `artifactEvidence`, `sessionEvidence`, `negative`, `correction`. Each evidence item is `{locator, summary}`. Summaries and reasons are brief original assessment paraphrases, not source excerpts, tool contents, prompts, commands, secrets, or personal paths. `actor`/`entity` are actual observed role/domain names, not an ontology: known historical role keys `executor`, `reviewer`, `recipient`, `review-participants`, `next-executor`, `history-reader`, `unknown` and entity `Arc`, `Turn`, `Run`, `Guide`, `Sensor`, `Vision`, `Skill`, `none` have rendering badges; other real readable role/entity labels are allowed. Keep evidence and conclusions scoped to the target, and mark missing coverage explicitly.
- Verdict: `observed`, `partial`, `negative`, `not-observed`, `unknown`, `not-applicable`, `unsupported`. A positive, partial, negative or non-observed claim must have explicit artifact or session evidence; a negative verdict must additionally include its negative observation. Corrections do not remove negative observations. Absence of inspected evidence is `unknown`, not `not-observed`; no observed outcome should be inferred solely from static availability, an action call or an unsupported source.
- Artifact locator: `git:owner/repo@<40hex>:<repo-relative tracked path>#L12-L14` or `git:owner/repo@<40hex>:.arc-loop/arcs/arc-000001/arc.json#/goal`. Session locator: `session:<conversation-id>:<entry-id-or-range>` (opaque safe ASCII IDs, e.g. `session:123:456-457`; use the actual conversation and entry identity, not an invented number). Negative and correction items use either locator type. Evidence stays split; a Git report is not direct session evidence. Structured validation and privacy markers cannot prove a prose paraphrase is sanitized, a locator resolves or the semantic claim follows from it: the auditing reader and independent review own that admission.
- Comparison: reuse a historical `capability-01` … `capability-26` only when the exact original criterion, actor and domain entity actually apply. The renderer matches repository, ID, literal criterion, role and entity; it never fuzzy-matches a label or changes an old cell. A different criterion, role or entity is a separate row; another repository or explicitly incompatible row is `—`, missing evidence is `?`, a stated `not-applicable` is `н/п`. Stage is presentation grouping, not a second meaning for an identical criterion. New groups and columns are deterministically sorted; label clashes in a group include the distinguishing identity, and colliding short lineage headers expand to full hashes; historical order is 41,43,47,44,49,48. No scoreboard or cross-product claim.
- Persistence: one immutable canonical `result-<sha256(canonical source identity)>.json` per source identity, 1:1 retry if bytes match; conflicting re-audit of the same identity fails (`RESULT_IDENTITY_CONFLICT`) rather than replacing earlier claims. Different snapshots/revisions make different columns. `comparison.md` is regenerated deterministically from the bundled baseline and all valid result files in the chosen directory. Do not modify the JSON files by hand. A malformed existing result blocks regeneration. A directory lock prevents concurrent writes; if a process crashes and leaves `.comparison.lock`, verify no active writer before removing that lock, then retry. An interruption after committing a result but before regenerating Markdown is recovered by the same idempotent invocation.

## Historical conversion boundary

`baseline.json` is a minimal exact conversion of `docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md` at `9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a`, including row identities, original criteria, exact display text, six marks per row, and exact line addresses to the original evidence/limitations. Historical source revision `VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9` comes from the original real-audit-input manifest. Historical marks are inherited, including the original combined `○` semantics; a snapshot hash and direct artifact/session split are not inferred. No prior report is rewritten, no source material is copied into the package. Tests compare all 26 rows / 156 cells against the original tracked report.

## Shared actors and domain terms

`domainMap` exports the same frozen JSON dictionary as `domain-map.json`. Stable IDs, safe definitions and pinned source references are independent of human labels/icons. Arc/Loop/Turn/Run and related actual domain vocabulary are distinct from Guide/Sensor/Gate harness roles and Skill; no new Arc Loop entity classes are claimed. `unknown` is not a known role/entity, `none` is explicit absence of a named entity. Known IDs and literal criterion only compare when the exact role/entity also agrees. A legacy unmapped label or unknown role/entity is supported as a local observation but cannot match another audit. A genuinely new scoped term may be named through optional `domainDefinitions:{actors:[{id,label,icon?,definition,source}],entities:[...]}`; `source` is an exact artifact/session locator for the actual definition, not an arbitrary label. Shared IDs cannot be overridden. These scoped definitions label only the admitting audit and never automatically unify with another audit, even if names coincide. The historical report labels/marks stay unchanged.

## Observed tool-use inventory

A fresh auditing agent should include `toolUsage:{scope,completeness,scopeEvidence?,tools}` in the final result. Legacy omissions remain readable and explicitly report missing inventory, not zero uses. `scope` describes the inspected source window; `completeness` is `complete`, `partial` or `unknown`. A `complete` claim requires direct `scopeEvidence` (evidence item array). Completeness pertains only to that window, not the whole database or all possible tools.

Each `tools` record names an actual observed dynamic tool/command using `id`, `name`, `kind` (`Guide`, `Sensor`, `Gate`, `Tool`, `external-command`, `unknown`), `actor`, optional `release`/`descriptor` and nonempty `identityEvidence` (evidence items with exact primary locators). `kind`, actor, identity and release/descriptor must follow those sources. No catalog of every possible external tool is needed. A concrete negative occurrence and later correction may be separate records with the same tool ID but distinct evidence, not overwritten; exact duplicate records are rejected.

Each record has five independent `{state,evidence}` objects. Any non-unknown state requires exact evidence. `result` other than unknown, and `effect` equal to `verified` or `unnecessary-duplicate`, additionally require actual invocation. Explicit ignored/non-use may be recorded without invocation when its own direct evidence supports it. Each evidence item is the existing `{locator,summary}` shape; summarize original findings, do not paste raw arguments/results or commands with arguments.

| Field | Allowed states |
|---|---|
| `mandate` | `directed`, `self-selected`, `unknown` |
| `availability` | `listed`, `configured`, `available`, `discovered`, `unavailable`, `unknown` |
| `invocation` | `invoked`, `not-invoked`, `unknown` |
| `result` | `signal`, `ok`, `negative`, `unknown` |
| `effect` | `verified`, `not-verified`, `ignored`, `unnecessary-duplicate`, `unknown` |

`listed` does not mean executable; `invoked` requires primary matching call/result or an actual execution receipt, and does not mean a recipient got a useful result. A negative/positive signal, wrapper green, or return message is not sufficient evidence for subsequent action/decision or verified effect. `ignored`, `unnecessary-duplicate`, `not-invoked` and `self-selected` must be justified by concrete evidence, never assumed from a missing trace. `effect` describes an admitted later observed action/outcome with its own source, not a causal estimate. Unsupported/truncated/incomplete source windows remain unknown. The reader independently checks locator fidelity and meaning; validation only enforces shape, basic safety and stage separation. Markdown renders an independent concise inventory per fresh audit, with no tool-wide scoreboard and no changes to historical cells.

## Versioned schema contracts

The version 1 structural contract lives in `schema-v1.mjs`, shared by runtime strict Effect decoding and generated Draft 2020-12 JSON Schemas:

| Contract | Versioned schema file | Stable `$id` |
|---|---|---|
| Persisted audit | `result-v1.schema.json` | `urn:arc-loop-audit:semantic-result:v1` |
| Shared role/entity dictionary | `domain-map-v1.schema.json` | `urn:arc-loop-audit:domain-map:v1` |

Both still use `schemaVersion: 1`; additive optional `domainDefinitions`/`toolUsage` fields do not force old v1 results to be rewritten. Use `semanticResultV1Schema`, `domainMapV1Schema`, `semanticResultV1JsonSchema()` and `domainMapV1JsonSchema()` through `@arc-loop/audit/semantic-result`. Regenerate the tracked JSON artifacts from the owning repository with `node modules/semantic-result/generate-schemas.mjs` (Effect 4.2.2); tests compare exact emitted bytes against the files, enforce version and excess-field refusal, and verify the actual bundled dictionary through the same shape. Machine consumers can import or resolve the packaged versioned artifacts `@arc-loop/audit/semantic-result/result-v1.schema.json` and `@arc-loop/audit/semantic-result/domain-map-v1.schema.json` directly. The generator is developer-only and is not included in the package. Never hand-edit the generated JSON schemas. A future incompatible structural change needs an explicit new version; retain the historical evidence.

JSON Schema validates shape, not whether an evidence locator resolves or the claim follows from the referenced source. `validateResult` also applies semantic stage consistency, identity, data minimization and locator safety checks; independent primary-source review is still required for admission. The versioned schema does not introduce raw session capture or another transport format.
