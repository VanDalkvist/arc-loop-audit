# Cold-reader real session audit — bounded current-flow probe

**Result:** metadata audit and page-chain comparison succeeded; a source-addressed semantic account of the owner's decisions or the agent's independent choices was not possible through the currently documented flow. This is a deliberately bounded cold-reader run on **one thread (19419, Arc47 work)**, not the complete historical six-arc set or a matched equal-scope quality A/B. Unknown here must not be compared as if it were the same evidence/coverage as another reader's product-semantic findings.

## Scope and versions

- User-authorized frozen Pi Roam archive, WAL-consolidated immutable snapshot SHA-256 `addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9`. Only conversation 19419 was authorized for this probe; no raw archive, transcript, prompts, tool args/results, paths or private content are included in this report.
- Producer `pi-durable-audit` 0.3.3, exact replay checkout `13df9f48`; consumer `@arc-loop/audit` 0.5.4, exact replay checkout `e1d8c7cd`. Shared installed tooling and immutable snapshot furnished by a separate preparation process; Node v24.24.0. No user project code/dependencies changed, no prior semantic conclusions or other reader findings consulted.
- Current main SKILL.md blob `683f162ba2fc435eabc80afff634c63431ea25bf`; input contract blob `bddd0d5b2c5373588ee12ee6c12725f7f418e933`. The current skill is a downstream reader over a completed manifest and explicitly allowed artifacts, not the session extractor.

## Actual execution

Commands below use placeholders for executable, frozen snapshot and temporary output paths; only fresh producer outputs of conversation 19419 were inspected.

1. `node "$PRODUCER/modules/cli/bin.mjs" --version` → 0.3.3; `--help` identifies required page bounds.
2. README's paged example style, `node "$PRODUCER/modules/cli/bin.mjs" audit --paged --snapshot "$FROZEN" --thread 19419 --role 19419=worker`, actually returned exit 1 / `INVALID_OPTIONS`. The role was provided as an explicit probe label, not inferred from source.
3. `node "$PRODUCER/modules/cli/bin.mjs" audit --paged --snapshot "$FROZEN" --thread 19419 --role 19419=worker --max-threads 1 --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$PAGE1"`. `validate "$PAGE1"` returned `{"ok":true,"trajectories":1,"status":"partial"}`. Read only the metadata continuation token to resume.
4. `node "$PRODUCER/modules/cli/bin.mjs" audit --continuation "$TOKEN" --snapshot "$FROZEN" --thread 19419 --role 19419=worker --max-threads 1 --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$PAGE2"`. `validate "$PAGE2"` returned `{"ok":true,"trajectories":1,"status":"partial"}`; pagination complete, no remaining continuation.
5. Imported current consumer `buildComparisonMap` and `renderMarkdown` from its documented public report module. Called
   ```js
   buildComparisonMap({
     schema:"arc-loop-audit.report-input", schemaVersion:2,
     sessions:[{rowId:"19419",label:"Arc47 work",role:"worker",pages}]
   })
   ```
   where pages are the two validated NDJSON strings. No historical frozen material, artifact input, or overlays. The actual compact map is one column, mode paged-chain, pageCount 2, status ok, completeness complete, 629 entries, 624 tasks, 5 phases and 983 primary detail facts (353 metric, 5 phase, 624 task, 1 ledger). Content SHA-256 `a21afd4f85f2e47b34dc59d5e337a965316de83a9844f1494171d762459efafe`.
6. Imported `decodeAtifAuditDocument`, `composePagedAudit` and `buildSemanticFacts` from documented public modules. For each page separately, supplied `schema:"arc-loop-audit.semantic-input"`, `schemaVersion:1`, source dataset id `cold-thread19419`, same snapshot hash, `sourceKind:"pi-roam-worker-snapshot"`, scope thread 19419 role worker, and the producer-decoded audit. Did not invent optional normalized pairs (Input B).
   - Page 1: `INPUT_PAIRS_ABSENT`, `MANUAL_EXTERNAL_UNKNOWN`, 318 `RESULT_UNKNOWN`, 1 `TOOL_CALL_UNMATCHED`.
   - Page 2: `INPUT_PAIRS_ABSENT`, `MANUAL_EXTERNAL_UNKNOWN`, 71 `RESULT_UNKNOWN`, 1 `TOOL_RESULT_ORPHAN`.
   - Both outputs carry manual fact kind manual, state unknown, value null, address field `manualWork` on semantic input source. Page-local unmatched/orphan does not establish a logical-thread error.
   - Tried passing the real `composePagedAudit(pages).audit` into that same semantic-input shape: `SemanticInputError INVALID_AUDIT_METADATA`. Current semantic `AuditThreadView` schema still caps entries/tasks at 500/512. This is an observed semantic-leaf composition limitation distinct from the successful compact-map composition.

## Primary observations and exact session addresses

These are metadata-only observations, not reconstructed historical interpretations. Address convention: `pageN` denotes that newly produced ATIF file; entry IDs are native IDs in the trajectory audit extension `entries` array, thread 19419. No recovered raw content is quoted or implied.

| Evidence | Address | Boundary |
| --- | --- | --- |
| First page has 500 entries / 512 tasks with more-pages, second has 129 / 112 and complete windows. | page1 and page2 trajectory extension `window.entries` / `window.tasks` | Coverage by entry/task domain, not semantic quality. |
| An assistant invoked a read tool and a matching result reported isError=false. | page1 entry 19432 `toolCalls`, 19436 `toolCallId/isError` | Which source was read, what was learned and whether that choice helped a recipient are deliberately omitted. |
| A bash wrapper call returned a tool error. | page1 entry 19679 → 19683 `toolCalls/toolCallId/isError` | Underlying command, failure cause, recovery and business impact unknown. |
| A later bash wrapper call returned a tool error. | page2 entry 22458 → 22463 `toolCalls/toolCallId/isError` | Not evidence of the same error or a regression without command/result context. |
| Person-kind inputs are present. | page1 entry 20507 (index 376); page2 entries 22423, 22567, 22568 (indexes 104, 113, 114), `authorKind=person` | Identity, content, necessity of intervention, owner decision and subsequent causal effect unknown. |
| Main conversation inputs are also present. | entries 19426, 20421, 20632, 20633, 20848, 21703; `authorKind=conversation, authorMain=true, authorConversationId=1` | These are distinct from the recorded person author kind. No semantic handoff content or ownership inferred. |

## Cold-start gap and minimum upstream handoff

The shipped `arc-loop-semantic-progress` skill explicitly starts only *after* another party completes a deterministic audit and produces the manifest (`arc-loop-semantic-progress.input`, v1) containing the promise, recipients and criteria, comparable arc boundary/order, completed deterministic audit with definitions/provenance/limits and the source allowlist. It forbids the reader opening SQLite, raw sessions/transcripts, running commands, collecting data or reading outside the allowlist. This run began from a frozen archive and thread ID, not such a completed kit. The native producer/consumer intentionally omit arguments/content/results and the semantic projection explicitly depends on optional caller-supplied normalized pairs. The reader skill cannot bridge that missing input by itself.

An upstream authorized preparer must provide a sanitized session-evidence bundle with matched input → action → result → recipient observation, exact native entry IDs, relevant owner interventions and outcomes, explicit scope and provenance, and a valid manifest. The existing deterministic facts can be its structural spine. This is not a request to export raw transcripts or prescribe a new flow: it identifies the missing handoff between currently documented components.

No product capability, owner necessity, autonomous choice, causal improvement, transferred skill, ROI, or absence of intervention is concluded. The evidence supports structural trace and limitations only; no native Arc artifact records were substituted. A meaningful semantic comparison with another reader needs equal or explicitly differing source scope and task, not a count of unknowns.
