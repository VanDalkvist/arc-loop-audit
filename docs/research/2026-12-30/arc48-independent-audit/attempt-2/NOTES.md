# Arc 48 independent audit — attempt 2 (corrected real audit)

Status: second immutable attempt produced after the independent review of attempt 1 and product/harness fixes; awaiting independent recheck. Attempt 1 remains unchanged at `attempt-1/` (`result-538c9e4b...json`, SHA-256 `7875fcc5c10a1f361f560cde2014180319efb7154d77dea13427998237f74bd2`).

## Artifacts

- Candidate result: `attempt-2/result-f83a078b124341aa69e276713d5f57859f660ff7356bbe8821d3bbf3aec38e8f.json` (SHA-256 `15ccc29cd01c70480e6afbf1ea205bfddcc701b42e1c4758e8e60b180a458a3b`), schemaVersion 2.
- Deterministic render: `attempt-2/comparison.md`.
- Native prehandoff Sensor receipt: `attempt-2/evidence-binding-receipt.json` (status `ok`, 37/37 matched, 0 mismatch/unknown; tool `@arc-loop/audit` 0.10.0 revision `6285b608445c845d1a849ed03f616a2aad0a0d86fa400d5f2f99b9d39b397ee0`; candidate SHA matches the saved result file SHA).
- Product arc assignment: `arc-000027/loop-000001/turn-000001/run-000001`, target `docs/research/2026-12-30/arc48-independent-audit/route.md`.

## Substantive corrections after attempt-1 review

1. `sensor-criterion-discrimination`: removed the wrong `arc48-review-0.40.1.md#L15` artifact citation; the claim is grounded by `session:27937:31085-31087` (pricing accepted mutation FAIL), `session:27937:31181`, and `arc48-review-0.40.0.md#L21`.
2. `capability-12`: now `partial` with recorded counterexamples — executor issue 03 wrote/connected its package before arc plan (`session:28302:28647-28697`) and successor issue 05 wrote/connected `field-notes-notice` before arc plan (`session:28336:29382-29462`); positive cases remain (Arc 48 plan, reader-a, reader-b).
3. `repeated-work-guide-fit`: reason now separates unknown repetition/readyAnalog (`complete=true`, `review=[]`) from incomplete product boundary (`complete=true`, `missing=[]`, review warns) and from use-ready with empty boundary (`consistent`, `complete=true`).
4. Timing attribution: 606/264 s is explicitly the caller-side send timer (`session:27951:30384/30846`), not Durable timestamps; Durable entry metadata gives 85/46 tool calls and about 567/237 s, self-reports 565/234 s and 79/43 actions. First combined B pass with inherited creation (~774 s) > A 565 s is explicit.
5. Fixed `ec0726e` typo, `tools.json#L339-L345`, `successor-report.md#L1-L16`, and the outdated README `/tmp` limitation (final `arc48-lab/README.md` at `1a99964` already records historical `/tmp` paths).
6. `historical-run-reverification` remains `unknown` and now carries `missingFact` plus an explicit `continuation` condition in the v2 result.
7. Tool-use records use exact native pair entry IDs for invocation/result and exact later same-thread entries for verified effects; the native Sensor gives `ok` (37 matched).
8. The product/harness root causes were fixed in the same arc: schema v2 requires complete exact 32-question catalog coverage, evidence on every ability, `missingFact`/`continuation` only on `unknown`, package-aware Guide/Sensor/Gate/Tool identity and distinct effect evidence; `validateResult` admits only complete v2, historical v1 results are read-only incomplete slices rendered only under the historical/excluded section; `persistResult` writes only v2; instruction/reference/contract and the real-evidence verification gate are being aligned with the regenerated current map.

## Scope and limits

- Same authorized source scope as attempt 1: private read-only `store.sqlite` + WAL (store.sqlite SHA-256 `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`), seven full Arc 48 threads (1352 entries), addressed main-1 windows, Git revision `1a999641ef9c6c6a2737f2a34cf46358ea64f362` and candidate revisions. 242 locators in the candidate resolve in the snapshot or Git.
- Manual semantic mapping remains manual; the program enforces catalog completeness, required fields, evidence presence and safety, not semantic truth or locator resolution.
- Independent reviewer `audit-cold-review` is the same agent that reviewed attempt 1; this recheck is not a fresh reviewer. No old conclusions, comparisons or answer keys were consulted.

## Recheck requested

Independent read-only recheck of this attempt against the same primary sources: verify all 32 catalog rows, the corrections above, the Native Sensor receipt and the new v2 fields; confirm whether any material omission or wrong claim remains, and report concrete findings with exact addresses. Do not edit files.
