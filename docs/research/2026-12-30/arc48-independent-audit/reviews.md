# Independent reviews for Arc 48 audit, product fixes and Arc 49 transfer

Reviewer: audit-cold-review, read-only agent, separate from the author. No files were edited by the reviewer; temporary reading stayed outside the repository.

## 1. Independent review of the first Arc 48 attempt

Date: 2026-12-30. Object: attempt-1/result-538c9e4be8ba57490552d536976f4968dfa9a9a7e2d542efe112a70fa5025937.json (SHA-256 7875fcc5c10a1f361f560cde2014180319efb7154d77dea13427998237f74bd2).

Outcome: PASS by substance; all 32 current catalog rows were present and grounded, 179 locators resolved. The review nevertheless found two Medium issues and several Low issues in the conclusions and citations:

- Medium, sensor-criterion-discrimination: citation of arc48-review-0.40.1.md#L15 did not support the stated claim. Corrected in attempt-2 with direct citations to the reviewer probe and the product code path.
- Medium, capability-12: the statement that the testable condition was fixed before changes was too broad; in Arc 48 the executor wrote and connected a local package before arc plan, and the successor wrote and connected another package before its plan. Attempt-2 changed the verdict to partial and kept inclusive negative addresses, including session:28302:28647-28697 and session:28336:29382-29462.
- Low: inaccurate attribution in the timing note for ec0726e; inaccurate line-range citations; README statement about temporary paths did not match saved records; missing-fact and continuation condition needed explicit treatment; the first combined B pass was 774 s, larger than A at 565 s. Attempt-2 addressed these in the result, limitations, README and deterministic render.

## 2. Independent review of the second Arc 48 attempt and product/harness fixes

Date: 2026-12-30. Object: attempt-2/result-f83a078b124341aa69e276713d5f57859f660ff7356bbe8821d3bbf3aec38e8f.json (SHA-256 15ccc29cd01c70480e6afbf1ea205bfddcc701b42e1c4758e8e60b180a458a3b).

Outcome on the candidate: PASS; all corrections to attempt-1 were accepted and the native evidence-binding receipt matched 37 of 37 claims with zero mismatch and zero unknown. The reviewer found two Medium and two Low issues in the product/harness delivery:

- Medium: scripts/verify-real-evidence.mjs was not yet updated for schema v2, immutable historical v1 slices and the real snapshot boundary. Fixed and rechecked: the gate now runs 9 checks.
- Medium: modules/semantic-result/README.md was partly old and contradictory about v2 admission and historical v1. Fixed.
- Low-1: the historical v1 reason said incomplete slice even for 32/32 coverage. Fixed to historical-schema-v1-slice and an explicit historical slice label.
- Low-2: product changes existed only in the working tree while the committed receipt named 0.10.0. Fixed by commit 461c1ac46cbe847420bd2f717eb0c19794bf6e3e on main and the repinned audit-evidence-binding registration.

Follow-up by the same reviewer after that commit confirmed both Medium and both Low findings closed, and found one remaining Low documentation mismatch: the README claimed an excluded 26/32 v1 result lists the six unassessed criteria, while renderComparison only shows coverage and reason; the unassessed IDs are available through reportIntegrity(...).historical. That documentation line was corrected in the current main commit.

Repetition limit: the same reviewer audited attempt-1, attempt-2 and the follow-up; this is not a fresh independent reviewer for the repeat, only an independent non-author check.

## 3. Independent transfer review of Arc 49

Arc 49 was not disclosed to the reviewer before the transfer candidate was handed over, and no answer key, prior Arc 49 column or old audit report was supplied. Reviewer roles and limits: the executor of the audited arc was arc49-max, its independent reviewer was independent-49-max, and the transfer review was done by audit-cold-review, the same agent that reviewed Arc 48; therefore the transfer reviewer is independent of the Arc 49 author but not fresh relative to the Arc 48 pair.

First transfer candidate: transfer-arc49/result-dbbc3cce5fbcdc05ff16f3fb5439cec48b810d98bd31f0662e2914d3b6eeadd6.json (SHA-256 4420ca90522d195a14438675564b0a52f700c3b13d2abc76f186466234935154). Outcome: PASS by substance after review found one Medium and four Low findings:

- Medium: missing last four entries of thread 21921 (27894-27915) made the claim of full-thread coverage inconsistent; those entries contain explicit "Дополнительных действий не требуется" replies and affect capability-23.
- Low: native-tool-availability attributed bundled harness-improvement information to prepare --all-tools instead of history case arc-000039; two toolUsage locators pointed to adjacent entries; test chronology was reversed; receipt metadataSha256 was computed over a different scoped input than declared.
- Verdict review confirmed capability-13, capability-16, capability-17, capability-10, capability-18, capability-19, capability-20, capability-21, capability-25 and capability-26, and asked to reconsider capability-23 after including the thread tail.

Corrected candidate: transfer-arc49-r2/result-e0759e8d945b4909a3dfd9b7859a50aa9324ff2666eeb8b77a71e2eb5a86320e.json (SHA-256 f1d659f1ec35bd57836258c247245b8bf59ada61d4d6243e0be833ef3cbc29fc), new auditId arc49-transfer-audit-2026-12-30-r2; the first candidate and its receipt remain unchanged. Independent recheck outcome: PASS; all previous Medium and Low findings closed, no new factual errors or verdict-changing issues. capability-23 was changed to observed with the explicit limitation that stopping was reactive to a coordination message, not an independent search for a new turn. The reviewer independently reproduced metadataSha256 3509b84a41513b5b18bd85335efe9a327f97477e60f75b1f203f737be9040511 and matched the receipt byte-for-byte in meaning and all nine claims (matched 9, mismatch 0, unknown 0).
