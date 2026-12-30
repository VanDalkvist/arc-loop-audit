# Arc 49 transfer audit — corrected candidate r2

Status: independently rechecked PASS after the first transfer candidate was reviewed and preserved unchanged.

## Artifacts

- Corrected result: result-e0759e8d945b4909a3dfd9b7859a50aa9324ff2666eeb8b77a71e2eb5a86320e.json (SHA-256 f1d659f1ec35bd57836258c247245b8bf59ada61d4d6243e0be833ef3cbc29fc), source identity e0759e8d945b4909a3dfd9b7859a50aa9324ff2666eeb8b77a71e2eb5a86320e, auditId arc49-transfer-audit-2026-12-30-r2.
- Preserved first candidate: transfer-arc49/result-dbbc3cce5fbcdc05ff16f3fb5439cec48b810d98bd31f0662e2914d3b6eeadd6.json (SHA-256 4420ca90522d195a14438675564b0a52f700c3b13d2abc76f186466234935154), review findings recorded in reviews.md.
- Native evidence-binding receipt: evidence-binding-receipt.json, status ok, checkedClaims 9, counts matched 9 / mismatch 0 / unknown 0, metadataSha256 3509b84a41513b5b18bd85335efe9a327f97477e60f75b1f203f737be9040511.
- Source: authorized read-only store.sqlite and store.sqlite-wal copy SHA-256 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b; Git VanDalkvist/arc-loop revision 1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8.
- Scope: full thread 21921 (entries 21932-27915), full thread 21881 (entries 21892-27326), addressed windows of main 1 (21851-21938 and 27507-27539); 60 unrelated conversations not read. Scoped ATIF for receipt has 394, 243 and 19 entries respectively.

## Outcome summary

- 32/32 catalog criteria assessed; verdicts: 16 observed, 5 partial, 1 negative, 10 not-observed; no unknown rows in this arc.
- Key transferred findings: published assignments before handoff (capability-17 observed), exact Run address delivered for final review but missing in RAT request (capability-16 partial), defect-to-fix chronology preserved (capability-13 partial: five real gaps were found after the 0.39.0 handoff and fixed in 0.39.1), INSTRUMENT_MISMATCH refusal observed but manual worktree recovery still required (capability-18 observed, capability-21 negative), explicit stop decision after result observed in entries 27894-27915 (capability-23 observed), history comparison reduced manual connections from 18/27 to 4/0 with equal accuracy in one reader pass (capability-25/26 observed).
- Limitations: same reviewer audit-cold-review checked Arc 48 and Arc 49, so repeat is not a fresh reviewer; independent-49-max did RAT and final 0.39.1 review; RAT had one reader and route A before B; manual mapping remains manual; no Guide/Sensor/Gate invocation observed; historical native citations contain temporary paths; two real arcs repeat the manual worktree defect but are not a population measurement.
