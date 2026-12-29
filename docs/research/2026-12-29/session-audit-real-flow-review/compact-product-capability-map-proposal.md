# Compact semantic product map: six arcs, one capability catalog

Research proposal responding to owner feedback. This is a presentation and semantic organization proposal, not a new audit admission or a product code change.

**One column is one Arc. One row is one stable capability.** Different audit passes over the same historical work are additional evidence for that cell, not a new product iteration. The overview helps the owner see what became possible and what remains unreliable.

## Proposed overview

🟢 да · 🟡 частично · 🔴 нет (наблюдалось обратное) · ○ исторически не наблюдалось или неприменимо. Для новой информации «?» означает недостаточно данных; не превращать его в красный или зелёный. Состояния исторически неоднозначного ○ не уточнять задним числом без доказательства.

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| До изменения *исполнитель* записывает в **Turn** проверяемый критерий гипотезы? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| При неназванном инструменте *исполнитель* сам находит нужное средство? | 🟡 | 🟢 | 🟡 | ○ | 🟡 | 🟢 |
| *Исполнитель* реально вызывает подключённое средство harness в своей задаче? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| *Исполнитель* заменяет собственную реализацию готовым механизмом без потери нужного поведения? | ○ | 🟢 | 🟡 | 🟡 | ○ | 🟢 |
| *Исполнитель* обнаруживает существенный дефект кандидата до независимой проверки? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| *Проверяющий* независимо подтверждает исправление найденного дефекта? | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| *Проверяющий* получает точный адрес назначения **Run**? | 🔴 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| *Проверяющий* может открыть опубликованное назначение **Run** в момент передачи? | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 |
| Система отклоняет запись результата **Run** неподходящей версией инструмента? | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| Участники возвращают результат **Run** после обновления без ручного восстановления? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| *Проверяющий* отдельно подтверждает результат получателя? | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| *Следующий исполнитель* самостоятельно применяет накопленное средство в новой задаче? | 🟡 | 🟡 | ○ | ○ | ○ | 🟢 |
| *Исполнитель* самостоятельно завершает сверку связанных условий **Vision**? | 🔴 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 |
| *Читатель* восстанавливает контекст принятого решения по истории **Arc**? | ○ | ○ | ○ | 🟢 | 🟢 | 🟡 |

All 84 displayed marks are unchanged from the existing independently reviewed 156-mark historical baseline. The selection of fourteen rows reflects the present reader jobs, not a permanent quota. The full 26-row matrix and detailed comparison remain available; none of their rows are deleted.

## Stable identities and what each answer tests

The labels are presentation questions; the criterion, actor, DDD entity, stable ID and historical marks remain authoritative. Use this crosswalk, not label similarity. The question asks about one capability, not several alternative outcomes joined by «или». The rubric explains what is sufficient, partial or opposite. Actor is the grammatical subject when that actor does the work; DDD terms are bold only when the corresponding domain object is actually involved.

| Stable criterion | Rubric preserved beneath the short question | Original evidence |
|---|---|---|
| capability-12 | Pre-change falsifiable condition and refutation; not a claim that every measurement was prospectively assigned. | [12](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L129) |
| capability-02 | Find the appropriate unnamed instrument under the assigned task; directed tool discovery is weaker than ordinary independent discovery. | [2](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L119) |
| capability-03 | Actual invocation of a connected Guide/Sensor on a concrete task, not availability or listing. | [3](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L120) |
| capability-05 | Reuse a ready mechanism rather than a new one and preserve required behavior. | [5](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L122) |
| capability-13 | Do not miss material candidate defects before independent handoff. Does not deny that some other defects were found by author. | [13](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L130) |
| capability-15 | Independent repeat confirmation of the particular correction; partial when full original blind task was not repeated. | [15](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L132) |
| capability-16 | Complete address of actual formal external assignment, not simply presence of a Run. | [16–17](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L133) |
| capability-17 | Publication before real handoff, not Git assignment-before-observation alone. | [16–17](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L133) |
| capability-18 | Result is not accepted under the wrong instrument revision; active refusal is stronger than observing voluntary avoidance. | [18](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L134) |
| capability-21 | Same original result returned without manual record repair, version search or rerun. Individual successful eventual return is a separate capability-20. | [19–21](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L135) |
| capability-09 | Separately verify the actual useful outcome on the recipient side, not just tool execution. Agent recipient is not human confirmation. | [9](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L126) |
| capability-10 | Find and apply accumulated means on a new comparable task without a retelling of the prior work, not repeat the same RAT by one reader. | [10](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L127) |
| capability-22 | Independently distinguish reached local task from global Vision conditions and record explicit confirmed/open decisions, not pending. | [22](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L136) |
| capability-24 | Reconstruct the original intent, chosen alternative and changed promise; partial if only historical outcomes or retirement reasons are recoverable. | [24](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L138) |

## Fresh evidence: crosswalk, not new columns

Source records: [admitted Arc48](arc48-admitted-semantic-audit/README.md), [admitted Arc49](arc49-admitted-semantic-audit/README.md), and [original reviewed matrix](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md). The following IDs are exact keys in the admitted result JSONs, not proposed identity aliases.

| Stable row | Arc49 detail | Arc48 detail |
|---|---|---|
| 12 | `arc49-native-plan` proves specific Run assignments before observation; does not establish a fresh measure of pre-change Turn criterion. | No fresh exact test of this predicate. |
| 02 | `arc49-orientation-catalog` is directed availability RAT; partial remains historical. | `fresh-b-discovery`: 30217:30516→30518, 30580→30586, ordinary task found means not named by assignment; supports old green. |
| 03 | `arc49-orientation-catalog`: five declared ready tools, no exact named Guide/Sensor invocation established. | `capability-03` exact identity and observed. |
| 05 | No fresh comparable test. | `capability-05` exact; ready command used, required behavior checked. |
| 13 | `arc49-rat-feedback`: independent reader found concrete defects after candidate delivery. | `author-acceptance-probe-fix` passed setup probe but two Major Guide defects still independently discovered; setup PASS cannot recolor red. |
| 15 | `arc49-rat-feedback`, `arc49-release-parity`: correction tested technically, no second complete blind RAT. | `capability-15` exact; repeat independent review of two Major defects. |
| 16 | `arc49-native-plan`: second handoff exact; historical 1/2 exact addresses remains partial. | `handoff-exact-run`: 2/2 addressed; supports green. |
| 17 | `arc49-comparison-boundary`: assignment-before-observation does not prove availability before dispatch; old 2/2 remains historical, no replacement measurement. | `handoff-exact-run`: 0/2 publication before handoff; old red unchanged. |
| 18 | `arc49-instrument-guard`: 21921:26758→26766, separately captured log 26777→26787. | `native-mismatch-refusal`: 27951:30300→30302; separate MISSING 30328→30330 is not the same refusal. |
| 21 | `arc49-instrument-guard`: manually reconstructed exact worktree. | `native-mismatch-refusal`: failed return/refusal remains; later completion doesn't prove return without repair. |
| 09 | `arc49-rat-feedback`, `arc49-readonly-repro`: independent reader response, local evidence only. | `capability-09` exact; separately authored editor judged both files. |
| 10 | `arc49-reader-cost`: repeated question set by same reader is not a new successor. | `capability-10` exact; found/used in another ordinary task. |
| 22 | `arc49-native-reached`: separate reviews ISC57 and ISC58; old green corroborated. | `capability-22` exact; ISC55 and ISC56 historical separate reviews. |
| 24 | `arc49-layer-separation`, `arc49-vision-delta`: detailed historical reconstruction supports part of the predicate; not a new exact three-component test. | `retire-new-notice`, `history-contract-unavailable`: retention and partial reconstruction; old partial not recolored. |

Arc48 has nine exact stable capability identities 03/05/07/08/09/10/14/15/22, all observed, consistent with the historical cells. Arc49 supplies new episode identities; none are exact matches to these stable baseline IDs. Their corroborating detail may be linked after checking predicate and conditions; do not silently merge by similar label. Missing fresh measurement does not overwrite prior valid historical information.

Present the old and new evidentiary layers in details. If later comparable evidence actually refutes a historical cell, show both time/condition-specific outcomes side by side in its details and identify the discrepancy in the main view without averaging. A new measured outcome may change a *derived* current-state cell only if its predicate, role, conditions, and time scope genuinely match; preserve immutable source records. Distinct episodes such as Arc48 Guide residual completeness and Sensor Q2 gap (negative), the two corrected Guide regressions, Arc49 invalid-record guard, package repeatability (partial), and privacy boundary (partial) remain visible in linked detailed sections. Never transfer their colors to differently scoped overview predicates.

## Reading the map

- A capability to preserve: independent Vision closure appears from Arc47 in the observed series.
- A remaining constraint: substantial defects still escaped pre-handoff checks; independent correction works more often than prevention.
- A concrete regression: Arc48 exact address existed locally, yet remote publication before handoff was absent.
- A separate constraint: wrong-instrument refusal protects history, while returning the original result without manual repair still failed in all six observed episodes. These are not contradictory.
- A real local benefit: Arc48 successor reuse and separate recipient verification. Cost evidence is episodic; not universal ROI.

Keep the full original twenty-six stable questions and detailed later observations available below/linked to the overview, with precise source evidence and limitations. Do not rank arcs by the number of green cells or by the number of new audit findings. User value is the meaning of the observed capability and its evidence, not aggregate audit scores.
