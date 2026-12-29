# Arc 8 · Independent final archive check · 2026-12-29

Post-assessment readback, not the source of the earlier run or a new preassigned run. Prior records describe a replay via the map implementer on report `8037b9e`; attribution to the coordinating agent there is not verified. This separate check was performed by the coordinator on both final tarballs after the decisions.

- Pi Durable Audit 0.3.3 `ddb6b4d`, SHA-256 `2cf8eea45bc046f62d0bf1d6d6e7534d6504d86a8b3b30a4c210d1d78692a7ba`.
- Arc Loop Audit 0.5.4 `ddb57be`, SHA-256 `21f2560cc86e9a5e90354a01defdae300b97b7b9876317121cb72435275fc85d`.
- Private frozen ZIP SHA-256 `08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4`, SQLite with WAL; [scope and roles](https://github.com/VanDalkvist/arc-loop/blob/68211443aa8c162be7143e63bdedf9f4c06ed3e9/docs/research/2026-12-29/plugin-audit-replay/scope.json). No raw artifacts in Git.

Read paged snapshots (500 entries, 512 tasks), encode/decode each ATIF page, compose each chain with composePagedAudit, compare sorted entry and task IDs per thread against independent read-only SQL. Exact match: 13,207 entries and 16,793 tasks. One ledger-bearing page per thread. Thread metrics: 6,480 matched pairs (8 more than the page-wise sum), 4 unmatched calls, 0 orphan results. Passing the same 50 pages grouped as 29 chains to buildComparisonMap v2 returned 29 sessions and 29 columns, not INVALID_INPUT. Counts and ID equality checked on the composed inputs, not inferred from column count.

148 phase windows. A/B second windows 30394→30845 and 30397→30714: 606022/264164 ms, 85/46 pairs; follow-ups separate. First windows still 1438/1559 ms: selecting index 0 is not task identification. Long control 44497: six windows, durations 5081487, 8948, 9166, 7258, 30558, 1000780 ms, no null durations. This verifies boundaries on known controls, not that every window is a distinct semantic task. These are tool checks, not evidence of product transfer.
