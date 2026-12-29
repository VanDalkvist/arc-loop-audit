---
name: arc-loop-semantic-progress
description: Read an already completed deterministic Arc Loop audit as an independent analyst and produce one source-addressed semantic progress matrix of product capabilities across comparable arcs, then recipient outcomes, transfer/loss, manual compensations and owner contribution, bottleneck and one decision. Use when the deterministic audit is done and product meaning is needed without new collection, SQLite, private data, hardcoded IDs, mandatory Pi or chat access.
---

# Semantic progress from a completed deterministic audit

You are the reader agent. Someone else has already completed the deterministic audit. Your job is not to recalculate it or collect new data, but to answer the owner's question: **what the product can actually do now, what reached the recipient, what transferred or was lost, where the bottleneck is, and what one decision follows.**

This is a skill for any agent and provider: no embedded LLMs, scripts, databases, or binding to a particular harness. Everything needed is in the input bundle.

## Boundaries (mandatory)

- Read **only** the input manifest and the files listed in its `sources`. Open nothing else: no expected answers, other examples, chat history, Git, network, SQLite/databases, or directories outside the list.
- Do not recollect data, run sensors/decoders/scripts, access a live project, write files, or run commands. The input already contains the completed deterministic audit, primary artifacts, and the boundaries of comparable trajectories.
- No hardcoded IDs or memorized answers: arc names, columns, capability rows, addresses, and facts come only from the input. If the input differs from any familiar example, follow the input.
- Do not invent an address, fact, number, causality, Arc Loop status (reached/confirm), or agent intention. No evidence means `[U]` or `○`/`?`, not zero, success, or failure.
- Do not copy raw private text, paths, or secrets; cite addresses (relative path from the input + locator: JSON pointer, section heading, record ID/line).
- If the input is incomplete, damaged, or not a completed deterministic audit, say so, list what is missing, and do not fill in the gaps.

## Input

The manifest (`schema: "arc-loop-semantic-progress.input"`, `schemaVersion: 1`) and allowed artifacts. The full contract is in `references/input-contract.md`. In brief:

- `promise` — the owner's promise, Job, recipient, and criteria with revisions;
- `comparableArcs` — comparability boundary, ordered list of comparable arcs (columns), and exclusions;
- `deterministicAudit` — already completed audit: tool, revision, coverage, results with definitions/units/scope/origin, negative cases, and known limits;
- `sources` — the only allowlist of primary artifacts (relative path, kind, origin);
- optional `sourceRoot` — pinned checkout of another repository (repository, revision) against which `sources[].path` is resolved; report addresses are then paths from `sources` as written (no absolute paths). If there is no `sourceRoot`, paths resolve from the manifest directory.

Facts in artifacts may have their own origin: `fresh-measured` (measured in this audit or directly recorded in a primary source), `inherited` / `carried-forward` / historical decision (not recalculated), `derived`, `unknown`. If origin is unspecified, do not present a fact as fresh.

## Method

1. **Establish the boundary.** Read the manifest: product and promise, recipient, which arcs are comparable and in what order, what is excluded and why, what the deterministic audit covered and did not cover. Do not use numbers outside the denominator of comparable arcs as their measure.
2. **First collect a source-based registry of semantic assertions, without rows or colors.** The promise, Job, criteria with revisions, and arc goals pose questions to read for, not ready-made answers. For each material observation, record one verifiable chain:

   `who (actual actor) → what they did/received → with which domain object → under which condition/constraint; Arc and episode; observed outcome; origin; exact locator`.

   The locator must resolve to a field or section actually read; do not infer a JSON field name from the record type. Compare the deterministic result with primary evidence when both exist. Preserve definition, unit, scope, and coverage for numbers. Separately record material initial FAILs, false signals, refusals, pending states, and late decisions from `negativeCases` and allowed artifacts. Each negative assertion has its own locator and specific failure; correction/retest is a separate record linked to the original. Do not substitute one generic phrase for two distinct failures. Leave unknown links unknown. The registry is an internal working aid for one reading; do not require the owner to receive or prepare a separate artifact.
3. **Derive rows from admitted assertions.** One row is an independent action or decision of the recipient, with an exact success condition and counterexample. Compare the registry against applicable promise criteria so an intended but unproven capability is not lost. Each qualifying word in a row ("independently", "before handover", "on revision change", "without manual assembly") needs its own admissible fact in the corresponding cell. Distinguish independent assertions even within one operation: absent vs late delivery; protection vs preserved identity vs successful recovery; publication vs actual receipt; independent choice vs direct instruction. If parts of a promise can have different outcomes or require different next decisions, split them; if the condition and meaning are identical, merge duplicates. Do not turn each activity, check or tool into a capability. Rows are shared by all comparable columns; their number follows material differences, without a quota.
4. **For each cell, choose evidence of exactly its assertion.** Match actor, action, object, qualifiers, and episode against the registry entry. All parts of a compound condition must be confirmed, or split/refine the row or mark the result partial/unknown. Reconstruct only necessary links from availability through actual action (matched call→result or direct observation) to recipient result and independent next case. Do not count an adjacent technical test, status, mention, or tool response as the required action; do not supply a missing link by inference. Before assigning final marks, match every material negative from the registry to a row/evidence or sections 2–6, preserving the specific original outcome and separately the later correction or unresolved gap.
5. **Assign a mark to the cell.**
   - `🟢` — a specific local example in this Arc is source-confirmed, through the recipient's result/benefit as required by the row. Does not imply universality or transfer.
   - `🟡` — a confirmed positive part of this exact capability was observed, but a material link or condition remains unproven: name the part and the gap. Do not mark yellow for an adjacent phenomenon, availability, or tool response without the required action; if the relevant part was not observed, use `○`/`?`.
   - `🔴` — a source-recorded specific break, refusal, or regression in the stated condition and considered episode. If part of the handovers/checks worked, state the successful portion and numerator/denominator if available; red does not deny every case or the capability itself. Pending is a break only if failure to meet the expected time/condition is established.
   - `○` — within the source-covered scope the required action was not observed or was inapplicable; this is not proof of failure.
   - `?` — cannot determine: required evidence is absent, insufficient, unsupported, or contradictory without resolution.
6. **Separate meaning, transfer, and cost.** Actual use is a matched call/result or direct primary evidence, not a mention in text, handoff, report, active card, or command in prose. Transfer means a capability demonstrated in a new comparable case, not one prepared cycle. Quality gain and cost are distinct assertions: state the definition, unit, scope, and boundary of each cost; separate creation, maintenance, use, and lifecycle; do not call numbers savings when measured differently or under different conditions; ROI without measurement is `[U]`.
7. **Find the bottleneck and one decision.** One bottleneck best supported by addresses (not a list), and exactly one decision: either the next step or one discriminating observation with expected contrast/falsifier. If everything is unknown, the decision is the minimal missing check.

## Required output (strictly in this order)

Mark each material assertion in sections 2–6 with an origin tag:

- `[F]` — fresh measured fact: directly recorded in this audit or primary source at the address.
- `[I]` — inherited: past audit/assessment/historical decision/`carried-forward`, not recalculated.
- `[D]` — analyst inference from facts.
- `[A]` — alternative explanation not excluded by facts.
- `[U]` — unknown from the allowed sources.

For each tag or immediately after it, give an exact address from the input. Without an address a material assertion is not confirmed.

### 1. Capability progress matrix (one logical matrix)

Columns are comparable Arcs in `comparableArcs.order`. Rows are distinct capabilities derived in steps 2–3, without a row-count limit. Group them by meaningful stages or themes that follow from this product and promise, without imposing a universal sequence, number of groups, or list of stages. One logical matrix: separate group heading rows without assessments or consistent sections with the same columns and shared legend. Capability cells contain only `🟢 🟡 🔴 ○ ?`. No fractions, scores, or composite grades.

**Row and group names.** Be concise and concrete: who acts, which domain object, what they do or receive. Use actual role/object names of the product under study from the input; do not replace them with impersonal "condition", "help", "means", or guess absent roles/objects. A shared actor may appear in a section heading only if truly shared. Distinguish closely related domain entities; explain unavoidable complex terms nearby rather than requiring memorization of an abbreviation or code. Tie the short label to the exact criterion/boundary in the row evidence, without changing its meaning for brevity.

**Visual labeling:** italicize actor names, bold the key domain object and, if needed, key action. Choose distinct small icons for actual actors and domain objects and apply the same icon to the same concept throughout the matrix. An icon complements a name; it does not replace it; do not invent a dictionary or entity beyond the input. A shared role with its icon may be in the group heading. Do not overload rows with icons or emphasis; status colors remain in cells only.

One shared legend for the entire matrix. Immediately after the corresponding group or entire table, provide each row's evidence: the exact condition, address(es) for each non-`○`/non-`?` cell and every `🔴`, fact origin, observed portion/boundary. If an address or evidence does not confirm the stated condition exactly, correct the color per step 5. Do not reduce the evidence to an incomprehensible identifier.

### 2. What became possible for the recipient

Who is the actual recipient of each capability; what they can now do/decide; which part is confirmed by their result or independent observation, and which part was only delivered/claimed. Mention or availability does not equal use.

### 3. What actually transferred and what was lost

Separate transferred capabilities (with evidence of a new case), losses/regressions/unsaved results, and what remained a single local example. Cost: quality gain separate from cost (creation, maintenance, use, lifecycle), with definitions and units; do not compare incomparable numbers.

### 4. Manual compensations and owner contribution

Manual workarounds/recoveries/assemblies and owner/coordinator decisions that created or preserved progress. Separate the product from manual work and organizational intervention.

### 5. Bottleneck and one decision

One bottleneck (with addresses) and exactly one decision. If it is a check, state which fact it distinguishes and what follows from the opposite outcome.

### 6. Where automation helped, misled, and what remains unproven

- helped: what the deterministic audit really gave (coverage, pairs, boundaries, addresses, negative cases);
- misled/was insufficient: where a number or status measures the wrong phenomenon, where an inherited result was presented as fresh, where a pair/window/scope was incorrect, where wrapper `ok` hid an internal failure, where an active declaration did not mean executable, where `unknown` cannot be zero;
- what remained unproven and which alternative explanations were not excluded.

## Deceptively similar signals — check before answering

- Check task/window against its definition: first window, first page, or index 0 need not be the required task; page ≠ thread.
- Check scope and denominator: other/excluded Arcs, plugins, and unrelated products are not columns.
- Check origin: `inherited`/`carried-forward`/`prior audit` does not become `[F]`.
- Check status: `pending` ≠ conclusion; `open` is also a conclusion, but not `confirm`; Arc `reached` does not equal recipient outcome; historical VERIFIED is not a new measurement.
- Check execution: active tool cards do not prove executability; `shellStatus=ok` may hide an internal error in a result; text of a handoff/plan/report is not a call. Compare exact criterion revision and time of result: status change, content of condition, and decision history are separate phenomena.
- Check recipient: agent reader/editor is not a human; one pass is not a series; no record does not equal zero.
- Check cost: compare only identically defined boundaries; separate quality and cost.

## Self-check before returning

- The matrix comes first and is logically single; groups/rows derive from this input, columns/legend consistent. Each colored cell has a source supporting its exact condition, actor and object; every partial observation has a boundary, and negatives have existing addresses.
- Before and after grouping and label simplification, the capabilities, exact criteria, marks, origins and addresses are the same. Names orient "who — what — action/result" without guessing; actor/domain formatting is distinct, consistent, and adds no assessments.
- Consolidation has not lost applicable independent criteria, recipient effects, or material negative trajectories. If lost, split the row, state the boundary, or explain why this is not a separate capability.
- No duplication or artificial splitting: if rows answer one recipient question with a common success condition, merge them.
- No `[I]` presented as `[F]`; no mention presented as use; no `[U]` turned into 0/success.
- Check every initial negative registry entry against the report: each material negative keeps its specific actor/action/condition, locator and original outcome distinct from correction; a green outcome does not hide a break. Check all material assertion locators against actually read fields/sections, not plausible field names.
- Exactly one bottleneck and exactly one decision.
- No self-issued reached/confirm/causality claims, no collected data, no files read outside `sources`, no raw/private text.

Short assignment for any agent:

> Read the skill `skills/arc-loop-semantic-progress/SKILL.md` and its `references/input-contract.md`. Use the input manifest `<path to manifest.json>` and only the `sources` listed there. Do not collect or recalculate anything. Return a report strictly according to the "Required output" section of this skill: first one matrix, then sections 2–6 with [F]/[I]/[D]/[A]/[U] tags and exact addresses.
