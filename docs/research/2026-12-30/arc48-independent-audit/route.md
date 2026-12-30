# Independent audit of Arc 48 and the product arc for a complete verifiable audit

Status: assignment published before measurements. This document records the intended outcome, criteria, counterexample, lessons, plan and destination for the work; it contains no audit findings yet.

## Product promise

An agent given the ordinary assignment "audit Arc N" with an authorized frozen SQLite+WAL snapshot independently produces a complete, verifiable audit suitable for an owner's decision without a second manual audit.

The work must make verifiable completeness of every current catalog question a property of the product and harness, not of one hand-edited map:

- every current catalog question is assessed from primary sources, with exact primary addresses and preserved contradictions;
- an evidence-based `unknown` names the missing fact and its continuation condition, and is distinct from "not investigated";
- instruction, programmatic acceptance and final render agree with the current map and with historical incomplete slices;
- the recipient's action and result are distinguished;
- the root cause of any discovered problem is fixed in the product/harness, not by editing a single map.

## Criteria (recorded natively as arc-000027)

- **ISC-1:** Before measurements through the latest stable CLI, the native promise, criteria, counterexample, lessons and plan are recorded and linked to the current Vision; the first Arc 48 audit attempt is performed from scratch through the current skill and tools using only authorized primary sources (SQLite+WAL, Git), without reading old conclusions, and is saved as an immutable first attempt with all problems and manual joins.
- **ISC-2:** An independent read-only reviewer checks the first attempt against primary sources for completeness of every current catalog question and material omissions in both directions; discovered problems, contradictions, manual joins and unknowns without a missing fact are recorded with exact addresses.
- **ISC-3:** Root causes of the discovered problems are fixed in the product and harness of this same arc (skill, programmatic acceptance, schema/validation, render, real-evidence verification), not by editing one map; catalog-question completeness and justified unknown with a missing fact are programmatically verifiable; instruction, acceptance, render, current map and historical incomplete slices agree; SemVer and consumers are updated.
- **ISC-4:** After correction, a repeated real Arc 48 audit is performed from the same primary sources and saved as a new immutable attempt; every material conclusion has primary addresses and preserved contradictions, recipient action and result are distinguished, and an independent recheck confirms completeness while the first attempt and history remain intact.
- **ISC-5:** Transfer is checked on another real arc not known to the reviewer in advance, without answer hints; roles in the pair and repetition limits are recorded (a repeat by the same agent is not called fresh); only real arcs and sessions are used, without synthetic data, fixtures, mutations or old answers as truth.
- **ISC-6:** Work is main-first without legacy, preserving history and others' work; changes are committed and pushed to main with readback; Vision review is performed against the exact current ISA; the final report contains the map, findings, evidence, effort and honest limits.

## Counterexample (must not count as success)

Any of the following falsifies the promise:

- using prepared archive indexes/markup (README, threads.csv, ready scope, keys, final columns or comparisons) or old conclusions as answer keys before the independent result is fixed;
- publicizing raw transcripts, reasoning, secrets, personal data or local paths;
- omitting any current catalog question or material source event, or filling a verdict from availability, a wrapper status or an adjacent address instead of the matched primary source;
- calling "not investigated" an evidence-based `unknown`, or failing to name the missing fact and continuation condition for an `unknown`;
- stopping at one `reached` outcome or editing a single map/report instead of fixing the product/harness cause;
- claiming a repeat by the same agent is a fresh reader, or using synthetic controls, fixtures or mutations as evidence;
- overwriting immutable earlier attempts or historical results, losing contradictions, or failing independent review.

## Vision link

- Vision version: `vision-000020` (`eae8487abbf3accb2fb4ed720b5f5d679936eb5483be9248c93ee10f8e6fd660`).
- Contributions: ISC-1 -> Vision ISC-1; ISC-2 -> Vision ISC-3; ISC-3 -> Vision ISC-11; ISC-4 -> Vision ISC-9; ISC-5 -> Vision ISC-12.

## Lessons consulted

- `lesson-000001`: semantic reading needs a fresh reader with explicit authorized source boundaries, independent transfer on another input and a near-miss counterexample.
- `lesson-000002`: exact source-backed bindings must be checked before handoff; unknown is not success; reverse semantic coverage of actors, mandates and material events stays independent.

## Plan

- Goal: record the promise and publish the assignment, then perform a blind first audit of Arc 48 with the current product, have it independently reviewed, fix root causes in the product/harness, repeat the real audit, check transfer to another real arc, and publish with readback and Vision review.
- Observation: the authorized archive `arc-loop-pi-raw-20261228-204633.zip` (SHA-256 `08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4`) contains `store.sqlite` and `store.sqlite-wal`; the current product is `@arc-loop/audit` 0.9.0 on `main` and the latest stable Arc Loop CLI is 0.43.1. The current blind criterion catalog has 32 questions.
- Hypothesis: the current skill, tools and renderer may not yet enforce complete assessment of all 32 catalog questions or distinguish an evidence-based unknown with a missing fact from "not investigated"; a real blind audit and independent review will reveal concrete root causes.
- Intervention: only original `store.sqlite` and `store.sqlite-wal` from the archive are copied into a private read-only workspace; Pi Durable SDK metadata, producer ATIF paging/compose, local source-episode aid, Arc Loop native records and Git primary artifacts are used; the first attempt is persisted immutably before review; fixes target product/harness; a second real audit and a transfer arc follow.
- Alternative rejected: reading old reports/comparisons or editing a single map/result by hand; synthetic controls, fixtures or mutations; treating one `reached` as completion.
- Falsifier: the counterexample above.

## Destination

- Assignment target (published before measurements): this route document.
- First immutable attempt: `docs/research/2026-12-30/arc48-independent-audit/attempt-1/`.
- Repeated attempt and admitted result: `docs/research/2026-12-30/arc48-independent-audit/attempt-2/` and the authorized comparison surface after independent admission.
