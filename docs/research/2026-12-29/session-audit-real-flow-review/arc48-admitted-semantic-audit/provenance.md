# Arc 48 — admitted semantic audit: provenance

**Admission:** independent review PASS, 29 December 2026. See the [exact independent admission verdict](https://github.com/VanDalkvist/arc-loop-audit/blob/7fd58906ce8f595de7db8413f8e1e773171c8356/docs/research/2026-12-29/session-audit-real-flow-review/arc48-candidate4-final-independent-admission.md). This is an independently admitted, coached evidence-pointer repair of a real Arc 48 audit, not a fresh blind-reader or skill-generalization trial. Earlier rejected results remain unchanged.

## Exact admitted files

| Artifact | SHA-256 |
| --- | --- |
| [Result JSON](result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json) | d387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465 |
| [Comparison Markdown](comparison.md) | ef03be5ba6b16d38c546f4ab955198a8cd368e8d2827354f67ead546797ba32c |

These files are the exact reviewed bytes. This public provenance summary is derived from the reviewed private provenance (SHA-256 168a6f1109e9a19a0b59f526d9a913d8371f3411b1a9510850dc7431d2fdc15f); the private library reference and local file logistics are omitted, and the admission status and final coverage counts are updated. No substantive result or comparison content was edited.

## Source and execution

- Authorized frozen SQLite with WAL, not a live store. SQLite SHA-256 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b (226705408 bytes); WAL SHA-256 67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd (6468432 bytes). Both digests matched before and after read-only opens. Archive SHA-256 08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4. No source archive, database, or raw conversation content is published.
- Product source revision: af3f194c87fbfb82f0051346c5d29a2ae91ea642; exact inspected product candidate v0.40.1: f6800de441419db44b981fbc44f1f58d64ee3337.
- Audit consumer: d845bc9af794449bd5977786245b15aa0cbc14d1 (0.5.4); producer v0.3.3: ddb6b4d03e907dc95f9e73caa170f72d20678ade; Node 24.24.0, Pi Durable/Chord/Pi AI 1.12.0. Installed from exact pinned sources using npm ci.
- Native SDK: StoreStorage.scanConversations and Harness conversation.entries. Producer audit --paged with explicit authorized frozen snapshot, conversation and role, page bound of 500 entries / 512 tasks; validate for every page. Consumer buildComparisonMap/renderMarkdown/renderDetailsMarkdown and semantic-result persistResult. No native product mutation.
- Source metadata scope: 7 selected logical conversations, 1352 own entries (734 tool-result entries); 7 complete validated ATIF pages. General coordinator's unrelated work excluded from whole-session metrics. Tool inventory is deliberately partial and receipt-based, not an exhaustive nested execution catalog.
- Final result: 28 abilities, 44 selected tool occurrences, 239 distinct locators: 177 session-locator addresses (including bounded ranges) and 62 Git pointers. Independent delta review recited and checked the 22 newly added SDK endpoints plus all 62 current Git pointers.

## Evidence and bounds

- The matched A/B workload windows were separately extracted and validated, partial by intentional range and continuation complete: A 85 matched pairs, 606022 ms wall; B 46 matched pairs, 264164 ms wall. Parent call-return timings 606112 / 264260 ms use a distinct boundary; action/time self-reports likewise use other boundaries. No subtraction across unlike metrics.
- Independent 0.40.0 negative and 0.40.1 corrected Guide controls, exact A/B form result 5/6 versus 6/6, and editorial substantive equivalence retained; original negative not overwritten. Earlier distinct productive pass of 539.7 seconds recorded separately, not combined into a first-use counterfactual. No universal savings, causal benefit, human recipient acceptance or newly observed Gate claimed.
- All 13 historical sensor result.json hashes independently matched the assessment's exact resultSha256; actual named observations and status match corresponding Run/criterion. The bounded issue04 assessmentBasis output only names the first two measurements; pinned native receipts identify the other two. Issue05 basis shows five VERIFIED/PASS states; individual names established by native receipts. B's four individual named 0.1.0 sensors were independently verified.
- Runtime validateResult and independent Draft 2020-12 JSON Schema validation passed. Re-rendered comparison exactly matches the admitted Markdown; all six historical columns and 156 old marks preserved. Privacy marker checks and selected content review passed; no claim that marker scanning proves semantic privacy.
- Final admission scope is only this corrected Arc 48 case, under the exact versions and source identity above. Separate fresh blind-reader, 47/49 audits, broader tool coverage and generalization are not established by this publication.
