# Arc 48 independent audit — attempt 1 (immutable first pass)

Status: first attempt saved before independent review and before reading old Arc 48 audits, maps, columns or comparisons.

## Artifacts

- Candidate result: `attempt-1/result-538c9e4be8ba57490552d536976f4968dfa9a9a7e2d542efe112a70fa5025937.json` (SHA-256 `7875fcc5c10a1f361f560cde2014180319efb7154d77dea13427998237f74bd2`).
- Deterministic render: `attempt-1/comparison.md`.
- Product arc assignment: `arc-000027/loop-000001/turn-000001/run-000001`, target `docs/research/2026-12-30/arc48-independent-audit/route.md`.
- Source scope: private read-only copy made only from the authorized archive's `store.sqlite` and `store.sqlite-wal`; Pi Durable native metadata-only ATIF (paged, composed) and local source reading; Git revision `1a999641ef9c6c6a2737f2a34cf46358ea64f362` and candidate revisions `fa2ef8a14b7e5a600f4ea21a20f0310a41d69add` / `f6800de441419db44b981fbc44f1f58d64ee3337`.

## Scope and coverage of the first pass

- Accepted full threads: 27951 (Arc 48 lead), 27937 (independent reviewer), 28302 (executor), 28336 (successor), 30203 (reader-a), 30217 (reader-b), 30231 (editor). Total 1352 entries.
- Mixed coordinator main thread `1`: only addressed Arc 48 windows (owner instruction, spawn/reserve, returns, final acceptance).
- 68 conversations exist in the snapshot; 60 unrelated conversations were not read. 746 matched tool pairs were indexed; 520 candidate anchors and 179 published evidence locators were checked locally for address/scope resolution.
- All 32 current catalog questions were assessed from primary sources. No new capability beyond the 32 catalog rows was admitted.

## Manual joins and known weaknesses of this first pass (kept on purpose)

1. The 32 catalog questions were mapped to session events and Git artifacts manually. `validateResult` checks shape, not that every catalog question is assessed, and provides no programmatic check that a cited primary address resolves or supports a claim.
2. `unknown` vs `not-observed` justification lives only in free-text `reason`; the result schema has no dedicated field for a missing fact or continuation condition. One row (`historical-run-reverification`) is intentionally `unknown` with an explicit missing fact; three rows are `not-observed` after full-thread search.
3. Tool usage stages (mandate, availability, invocation, result, effect) were classified manually per source pair. The same local tool id `comparison-sheet-draft` exists in two different packages; both records are retained with different releases, while the named map key would group them.
4. Nested `codemode` calls in the successor thread were read from the outer pair's native `details.calls` and its output; the source-episode helper only indexes the outer pair.
5. The mixed main thread is covered by selected windows, not as a full-thread session row; its unrelated research work was intentionally excluded.
6. `arc verify` of a saved Run under the original contract after the tool connection was archived was not attempted in Arc 48; removing the tool directory produced `CONTRACT_UNAVAILABLE`, restoring it produced `VERIFIED`. This is the missing fact recorded in the `unknown` row.
7. Equal-input timings/action counts are largely self-reported; deterministic metadata gives 85/46 tool calls and 606/264 s for the execution phase vs self-report 79/43 and 565/234 s. One pass; inherited creation cost and support are separate; editor is an agent, not a human.
8. The same independent reviewer `independent-48-max` performed the first review and the re-review; the re-review is not a fresh reviewer. The first version of issue 05's slice lacked the original `lesson.json` (`memory show` returned ENOENT at review time); the file was added in `1a99964` after the re-review and that minor addition was not independently rechecked.
9. Historical `/tmp` paths remain in some Arc 48 published artifacts and lock files; they are not private home paths or secrets, but conflict with the README's blanket statement.
10. Publication ordering finding: reviewer assignments `run-000007` and `run-000005` were created after the last commit/push and transferred before being published in Git; the reviewer saw `run-000006`/`run-000007` as untracked.

## Review requested

Independent read-only review against the same primary sources: verify the candidate on all 32 catalog questions, check material omissions in both directions (source events missing from the candidate and candidate claims not grounded in source), check the session/Git locators and the `unknown`/`not-observed` distinctions, and report concrete problems with exact addresses. Do not consult old Arc 48 audit reports, comparisons, answer keys or prior columns; use only the authorized snapshot, Git primary artifacts and this candidate. Do not edit files.
