# Real session tool experiment — result

2026-12-29 · [preregistration](./real-session-tool-plan.md), commit `192a6d4d`. External authorized frozen-session replay, not product work. No live reads, no code changes, no raw session/transcript/payloads, no private paths, no continuation tokens persisted here. Source addresses below are the previously scoped opaque session/entry references; they locate private evidence only for an authorized reader. This report does not publish that evidence.

## Decision

**Deterministic tool is useful as the structural evidence floor, but insufficient by itself for semantic assessment.** It reliably rebuilt pages, tool pairs, author/phase boundaries and returned explicit unknown business-result classes. It cannot determine what a successful outer shell wrapper actually said or whether the reviewed capability was available, corrected, or useful. A small, read-only, scoped source reader still has value; a second general session collector or another analytics engine is not warranted by this run.

## Input and execution

- Same owner-provided frozen archive, 51,881,864 bytes, SHA-256 `08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4`. SQLite backup of archive main+WAL: `addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9`, identical before and after the replay.
- Producer source exactly `VanDalkvist/pi-durable-audit@13df9f48eb31a0fbb26410f3d43959eb5e69e752`, CLI `--version` 0.3.3, pre-release. Consumer source exactly `VanDalkvist/arc-loop-audit@e1d8c7cdff792ae5389dd2b6fa80203223a9a0db` 0.5.4. Node 24.24.0, lock-based npm ci, consumer linked to exact producer source. Both source worktrees stayed clean.
- Four bounded conversations: Arc48 reviewer/developer, Arc49 reviewer/developer. Explicit max bounds, one conversation per page chain. Producer CLI audit and validate were actually invoked; consumer sensor, report, and semantics are separate package entrypoints invoked directly (not an Arc Loop host install or MCP call).
- Setup: frozen input materialized from Library; consolidated once; two public source checkouts, two dependency installations, one consumer peer link. Five successful CLI audits + five successful validates; one initial README example failure (see below); one invalid continuation extraction attempt from raw record layout, corrected by using public decoder. One in-memory consumer report/semantic invocation, one supplemental structural/targeted-reader pass. No runtime source edits or newly instrumented collector.

```sh
# Exact pinned package sources checked out and installed as above.
node "$PRODUCER/modules/cli/bin.mjs" --version
node "$PRODUCER/modules/cli/bin.mjs" audit --paged --snapshot "$FROZEN" \
  --thread "$THREAD" --role "$THREAD=$ROLE" --max-threads 1 \
  --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$PAGE"
node "$PRODUCER/modules/cli/bin.mjs" validate "$PAGE"
# Obtain continuation from decodeAtifAuditDocument(page).document.audit.paging.continuation;
# use --continuation "$TOKEN" instead of --paged; repeat until null.
```

Consumer calls: `decodeAtifAuditDocument` for each page, `auditAtif({atif})` per page, `composePagedAudit(decodedAudits)` per chain, `buildComparisonMap({schema:"arc-loop-audit.report-input",schemaVersion:2,sessions:[{rowId,label,pages},...]},{view:"compact"})`. Semantics Input A per page: `buildSemanticFacts({schema:"arc-loop-audit.semantic-input",schemaVersion:1,source:{datasetId,sha256:audit.source.inputSha256,sourceKind:"pi-roam-worker-snapshot",scope:{threads:audit.threads.map(({id,role})=>({id,role}))}},audit})`, then `validateSemanticFacts`. No Input B or native Arc receipts were supplied.

## 1. Deterministic output

| Scope | Pages | Entries | Tasks | Matched wrapper pairs | Composed task phases | Signals available / results known |
|---|---:|---:|---:|---:|---:|---:|
| Arc48 reviewer (27937) | 1 | 283 | 279 | 178 | 3 | 0 / 0 |
| Arc48 developer (27951) | 1 | 436 | 465 | 239 | 1 | 0 / 0 |
| Arc49 reviewer (21881) | 1 | 243 | 239 | 118 | 3 | 0 / 0 |
| Arc49 developer (21921) | 2 | 394 | 642 | 189 | 2 | 0 / 0 |
| Total | 5 | 1,356 | 1,625 | 724 | 9 | 0 / 0 |

All 5/5 producer page validators PASSED; consumer admitted 5/5 (3 ok, 2 partial), producer composed 4/4 logical chains to status ok. Arc49 developer first page had 394 entries / 512 tasks, second 0 entries / 130 tasks; composed both into one logical thread, no entries or tasks lost due to the extra page. Consumer report: 4 columns, 275 rows, 658 cells and 2,522 detail facts; rendered Markdown 60,704 bytes and details 1,213,029 bytes. Audit+validate timings per page: 1,802 / 2,207 / 1,618 / 1,527 / 1,729 ms (9 s aggregate wall on this machine, not a causal speedup). Setup time not included. No second full-dataset claim.

Input A semantic docs validated 5/5, yielded 3,625 facts and 734 issues (including per-result unknowns). 724 matched pairs, 724 performed **outer wrapper** invocations, 199 callsite structures observed, 525 not observed, 724 result classes unknown, 724 signals unavailable; 5 page-level manual proxies unknown (not five distinct people/tasks). Input A gives structure, not the business interpretation of a tool result.

**Handoff boundary is materially improved:** Arc48 reviewer opens initialization at 27944 then actual recipient inputs from conversation 27951 with `authorMain=false` at 29794 and 31006; the latter task phases end at 30177 and 31181. Arc49 reviewer similarly opens delegated phases from 21921 at 24622 and 26889. Arc49 developer receives two `subagent` answered notifications at 26767 and 27909; neither becomes an extra task phase. This demonstrates author metadata/phase segmentation, not the assignment content, reviewer independence, or whether the task fulfilled a mandate. No reclassification using native artifacts.

## 2. Narrow primary spot-check of the semantic loss

To distinguish real-world means from wrapper metadata, direct read-only inspection was bounded to the six existing opaque entry addresses below in the frozen SQLite, plus matched tool IDs. Only allowlisted command/status tokens and boolean comparisons were emitted in the local analysis. Relevant historic source-addressed control already identified these pairs in public Arc Loop research; this run rechecked their source, rather than taking the historical report as a substitute.

| Arc48 reviewer source pair | Deterministic output (both producer and Input A) | Targeted primary observation |
|---|---|---|
| 30023 → 30025 | bash wrapper matched, performed, isError=false; callsite not observed, signal unavailable, result unknown | command has `tools list` and the target capability label; result contains `CONTRACT_UNAVAILABLE` despite wrapper success |
| 30027 → 30029 | same structure and unknown states | command/result carry the same target capability label; neither the unavailable nor VERIFIED token appears. Do not infer completion from this intermediate step. |
| 30031 → 30033 | same structure and unknown states | call carries same target capability label; result contains explicit `VERIFIED` status lines. This is a historical reported result only, not a measurement of current capability or proof of its subsequent invocation. |

No tool arguments or output are present in the deterministic metadata. Local primary comparison emitted only selected known token-hit booleans, not raw strings; this spot-check demonstrates loss of signal classes, not an exhaustive parse of shell semantics or causal restoration. The three pairs are equally successful at the outer wrapper level yet semantically different. Native Arc outcome artifacts were not used to turn these into executed-tool evidence.

## 3. Friction and remaining unknowns

- README's standalone paged command example omits all three required bounds; actual CLI returned `INVALID_OPTIONS`. The real CLI help states bounds; adding them resolved it. This is a small documented operator-path defect, not producer data corruption.
- First continuation extraction tried to treat a raw first NDJSON record as the consumer shape and failed; use the documented decoder instead. No continuation value was published.
- The two-page logical thread is now joined in report correctly. This does not imply semantics accepts a merged >cap audit; this experiment validated separate Input A pages and used pure composition for report only.
- Private content was intentionally not exported. A semantic conclusion requires narrow source review (or explicit, source-addressed Input B whose extraction is independently checked). The current tools already make such a check addressable; they do not choose which evidence matters, reconstruct mandate or establish causal effect.
- Primary evidence spot-check is small and not blind. No claim about overall accuracy on all historical arcs, no cost/ROI claim, no blind-reader result here; independent reader experiment is separate.

**Criteria met:** authorized frozen input and digest confirmed; pinned real tool execution succeeded; page/phase and semantic output were compared with targeted primary evidence; unknown/limits preserved. Preregistered hypothesis supported within these four conversations. A supplemental source reader, not forced manual steps for the product executor, is the candidate to test independently.
