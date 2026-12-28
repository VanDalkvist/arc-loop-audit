# Arc 6 — archive-to-archive field check

After assessment, independently checked two allowlisted threads from one consistent offline worker backup (238 entries, CLI caps 2/500/512). Used unpacked archives with local dependencies; no live installation, no raw data in Git. Not a new preassigned run or real-data MCP check.

- Pi Durable Audit 0.2.3 SHA-256 `6e98aa834423186559d1b4cf9298ec97b7dd789bddfe4561117e767c7fc42edc`.
- Arc Loop Audit 0.3.2 SHA-256 `97707aa3faf4627fbddc62af5574156a4b9271ab01c1ac03ae05a0359ba08929`, reproduced via git archive 0704b4f and npm pack --ignore-scripts with standard permissions. Extracting sources under umask 077 before packing gave a different digest; do not assume permission-independent bytes.

Producer CLI → ATIF → direct packed auditAtif status ok → buildComparisonMap (one combined session, no historical example) → renderMarkdown, 608 rows. No sectionKeys or local user path prefix detected in ATIF or Markdown. This checks the specific regression, not arbitrary identifiers or complete anonymisation.

Phase 2 A/B: 606022/264164 ms, 6560781/2266059 tokens, 85/46 matched pairs. [Earlier independent scope control](https://github.com/VanDalkvist/pi-durable-audit/blob/9f449b2/docs/research/2026-12-28/scope-check.md).
