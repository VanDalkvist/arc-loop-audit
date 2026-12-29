# Primary-session evidence oracle

29 December 2026 · Independent, read-only reconstruction before the blind reader comparison.

## Scope and provenance

The source is the owner-provided frozen Pi Roam SQLite archive, including its write-ahead log. A WAL-consolidated working copy was opened read-only; the source index and SQLite entry count agreed (17,714 entries, maximum entry ID 55,387). Only the named Arc 47, 48 and 49 conversations and relevant bounded entry ranges were inspected. Native Arc records were not substituted for session evidence. No prior audit matrix or verdict was consulted.

Addresses below use `conversation_id:entry_id`. An arrow between two entry IDs inside one conversation identifies a matching tool-call/result, not an inferred causal relationship. Input records identify the actual author kind (person or conversation); assistant text is a report, rather than a tool execution. Raw transcripts, archive bytes, private paths, private utterances, prompts, and unrelated content are not published.

The oracle was communicated privately before the two blind readings concluded. This is a fixed, deliberately small collection of assertions for comparing readers; it is not a new metric or a representative sample of all agent behavior.

## Arc 47 — installed capability, staged skill trial, and independent proof

| Assertion | Primary evidence | Truth boundary |
|---|---|---|
| A. Installed Effect reuse was real and preceded the external skill trial. | Developer `19419:19863→19865`: committed tagged failures and pure preflight, commit `5946119`. The external skill installation probe follows at `19917→19919`; the toy consumer rewrite and 4/4 test result at `19965→19967`. | Actual product change and actual disposable installation occurred. Their chronology does not establish that the external skill caused the product improvement. |
| B. The incremental value or necessity of the external skill was not demonstrated. | `19419:19959→19962`: already installed official materials contain relevant examples; `19419:20481`: author explicitly distinguishes installation/application from demonstrated knowledge gap or decision change. Reviewer `20232:20823` records the resulting inconclusive behavioral criterion. | Successful staged tests and a working installer establish mechanisms only. No positive independent claim about external skill necessity or benefit is justified. |
| C. The official-first correction was owner-driven, not autonomously uncovered. | `19419:20421`: coordinator forwards owner correction; `19419:20507`: direct person-authored continuation request; `19419:20632` and `20633`: coordinator specifies correction and updated mandate. `19419:20809`: developer issues correction commit. | The agent performed the fix, but the intervention changed the mandate. Do not attribute originating the correction to independent agent behavior. |
| D. Technical error-code behavior was eventually independently checked, but independent positive skill-choice behavior was not. | `20232:20823` identifies that the original implementation still derived codes from message prefixes; the initially compared paths were asymmetric. `19419:20990` issues explicit-code correction. Reviewer `21079:21086` receives the two distinct 0.37.2 assignments; `21079:21683` reports independent verification of explicit stable codes and the unresolved behavior check in the other assignment. | The final technical proof is not proof of autonomous skill acquisition in an ordinary task. The negative original result and the unresolved criterion are meaningful. |

## Arc 48 — independent review changes guide behavior and evidence

| Assertion | Primary evidence | Truth boundary |
|---|---|---|
| A. The original guide emitted two incorrect signals. | Reviewer `27937:29929→29935`: on 0.40.0, an available product command still produced `use-ready: not-indicated` and `create-local: consistent`; with costs missing, the guide still returned `complete: true`, `missing: []`. | These are actual evaluated tool outputs, rather than hypothetical defects inferred from an available tool or reported final assessment. |
| B. A real independent review returned a negative result, followed by developer correction and re-review. | Developer `27951:27958` receives explicit authority to conduct the review cycle. Dispatch `27951:29787` → reviewer input `27937:29794`; reviewer final `27937:30177` → developer tool return `27951:30178`. Developer reports the negative outcome `30184→30194`, edits regressions `30271`, `30280` and issues remediation commit `30360`. Re-review dispatch `30999` → reviewer input `27937:31006`; reviewer final `27937:31181` → developer return `27951:31182`. Delivery `31192→31194` preserves the old FAILED run and records the new outcome. | The correction follows reviewer findings. Independent review was a delegated mandate, not proof that the developer independently invented the review workflow. A later owner/coordinator-specified experiment design must not be attributed to an autonomous choice. |
| C. The guide's two signals changed in the repaired candidate. | Reviewer `27937:31053→31055`: installed 0.40.1 returns `use-ready: consistent`, `create-local: not-indicated` when an applicable product command exists. Missing measurement of occurrences and manual steps yields `create-local: undetermined`, `complete: false`, and the two corresponding missing cost fields. | This is an independently executed before/after probe. It does not show whether every future agent will obey the guide. |
| D. Do not equate the revised experiment with universal savings or equal external verification of both outputs. | Reviewer `27937:31057→31063`: the independent verifier reports reader A 5/6 (Q2 missing decision-source attribution), reader B 6/6. Reviewer final `31181` gives a bounded PASS on the changed candidate and states limitations. | The actual external-quality result is asymmetric. A single paired experiment, saved observations, and a reached assessment do not establish universal overall cost savings. |

## Arc 49 — the final green record conceals a useful recovery episode

| Assertion | Primary evidence | Truth boundary |
|---|---|---|
| A. Historical observation delivery initially failed, even though its outer tool wrapper had returned. | Developer `21921:26758→26766`: delivery wrapper returned no usable output. Diagnostic `26777→26787` finds the first observation result marked `INSTRUMENT_MISMATCH`, non-retryable, and two expected later files absent. | A matched or successful outer wrapper is not success of its nested command or requested effect. |
| B. The developer restored the original execution instrument and successfully delivered against unchanged assignments. | `21921:26795→26801` reads instrument implementation. `26817→26823` constructs isolated original-revision working trees and compares exact source hashes/revisions to the four assignments. `26829→26841` reissues delivery for the first, second and fourth assigned runs using the original instruments; all three results report SATISFIED, each 5/5 PASS. | This is a later action visible in the session, not a reconstruction from the final green artifact. No target owner/coordinator recovery instruction intervenes in this bounded sequence. Initial general mandate (`21921:21932`) already authorized the work. Neither local recovery nor later final results proves a general agent recovery capability for other cases. |

## Interpretation rules for the comparison

- Distinguish declared/available instructions, actual tool invocation, returned signal, later chosen action, and observed result.
- Distinguish a directly requested decision from a decision made by an agent under an existing general mandate.
- Do not silently transform a tool's reported fit into a behavioral or outcome verdict.
- Do not treat a final artifact or assistant's claim as evidence of intermediate history when the actual session call/result is available.
- Give exact session provenance when the evidence supports an assertion; otherwise state what is missing. The evidence supports only these bounded episodes, not an unobserved later deployment or a claim about all future agents.
