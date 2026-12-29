# Arc 14 / Loop 4 Turn 3 — independent canonical schema review

29 December 2026. Exact product candidate `d845bc9af794449bd5977786245b15aa0cbc14d1`; native independent assignment `6d18d11`, Run 3. Scope: extracted versioned shape contract, generated schema artifacts, nested constraints, package boundary and preservation. Real source-reader acceptance is separate.

**PASS for reviewed schema extraction and distribution. Fresh source admission/automatic append NOT_RUN in this review.**

## Contract

- `modules/semantic-result/schema-v1.mjs` is the canonical single Effect source for semanticResultV1Schema and domainMapV1Schema. Runtime validation imports the same schema; generated JSON Schema derives via Effect with excess properties rejected. Version-1 JSON files have unique stable URN identities and declare draft 2020-12. Generator is developer-only; package exports schemas and direct runtime API but not generator.
- Independent recursive inspection: all 13 object nodes in result schema set additionalProperties false (top-level, source, abilities, evidence and scoped-definition references, tool inventory, tool record and five stage objects); all 5 dictionary object nodes close additional properties and dictionary keys are pattern-constrained. All 13 reference occurrences resolve to named EvidenceV1 or ScopedDefinitionV1 definitions. No nested raw payload property added.
- Existing actual DDD dictionary is byte-identical Git blob 59b9f751d54bf511c85aade72df25a4dac21ff36; historical baseline is byte-identical b83341c61301a11b1f801112345ceaf653a87b11. Tests compare all 26 original row labels, criteria, evidence line addresses and 156 marks. Unknown/incompatible roles and entity scope remain separately represented; no aggregate counts. Prior tool-use guard tests retain stage separation, including rejecting verified/duplicate effects from explicit unknown or non-invocation.
- JSON Schema is intentionally shape-only. Semantic source admission, safe summary checks, evidence sufficiency and cross-field contradiction checks remain validateResult/reader responsibilities. Passing draft schema does not authenticate locators or prove factual claims.

## Executed independent tests

Exact Git archive at candidate, disposable temporary directory, Node 24.24.0, installed lock-pinned Effect 4.2.2, producer 0.3.3; no dependency download or real source access. Five relevant Git object blob hashes checked against exact remote reads.

- Explicit semantic-result suite **14/14 PASS**.
- Full `npm test`: **95 PASS, 1 SKIP, 0 FAIL** (96 tests; archive-supplied clean-consumer integration test not configured).
- Actual developer generator run: original and regenerated SHA-256 identical, domain-map-v1 d6a2f2ec7b5da0424f64791343afc6724e131434d9e7d581140cef69c8b19e7b, result-v1 8422d5e14b5b5dac69777e108f3620eb730ea644de2833729e200db53f2ca496.
- Independent Python jsonschema 4.26.0 Draft202012Validator: both meta-schema checks PASS; valid actual dictionary and independently constructed nested synthetic result PASS. 14/14 negative cases rejected: unexpected property at root, source, ability, session evidence, tool scope, tool record, effect stage, tool identity evidence, scoped definitions and local actor definition; map root, actor entry, entity entry and mismatched map key. This was an independent validator, not Effect's test asserting its own generated JSON.
- Actual locally packed 0.5.4 tarball (16 files; no generator, tests or research/raw materials) was unpacked into separate clean consumer node_modules with existing Effect dependency. Public imports of both versioned JSON schema subpaths plus semantic-result runtime and Effect schema exports resolve. Both imported JSON documents deep-equal their generators; baseline contains six inherited columns. No external registry publication or install/download.

No product/native modifications. Temporary directories removed. These controls establish current schema bytes, strict nested shape fidelity and packaged public access; they do not prove source truth or that a fresh reader result can be accepted without separate evidence review.
