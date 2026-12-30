# Paired-old decision — pinned control on common frozen slice (CLI 0.41.1)

Date: 2026-12-30 (UTC). Role: independent pinned control executor (paired-old) on the common immutable slice; live repository and live `.arc-loop`/`.agent-tools` untouched; paired-latest output not read; no synthetic inputs.

## 1. Instrument and common input verification

- Common input supplied by lead: `<COMMON_FROZEN_SNAPSHOT>` — git archive HEAD `5b3197f9a3d12ee11e8cfdc6d553ec331a6d02fb`, tar sha256 `1a397a34abed1483ae2e6216bb866a7bee2f096f8ea985a952625ab023d77e35` (sha as supplied in the task).
  - Directory check: 809 regular files + 1 symlink = 810 filesystem entries; manifest sha256 `cc7d747efc76e533234bd03f9b4cf4ff1937fd28950f28e5bb9ba0a67d490ef9`.
  - Copied to own temp dir `<TEMP_WORKDIR>/snapshot`; manifest of copy equals manifest of `<COMMON_FROZEN_SNAPSHOT>`.
  - After all read-only CLI queries: `COMMON_INPUT_UNCHANGED` and `SNAPSHOT_COPY_UNCHANGED` (manifests identical before/after).
- Difference from the previous frozen slice `<PREVIOUS_FROZEN_SNAPSHOT>` (manifest diff): exactly one added file —
  `./.arc-loop/vision/reviews/review-842963/criterionReview.json` sha256 `591ad4f94ba833ecd8e12d7d687eaeb60df1bd2516de6d17c17cb1bb8959e9c1`.
  No other file changed.
- Pinned product version 0.41.1: backup archive `<0.41.1_BACKUP_ARCHIVE>`, sha256 `8fadba6e22cc209c391ae680dca6c2c5ab9cac09349b6d1a951e4fd713ffcb9b`; freshly extracted into `<TEMP_WORKDIR>/cli`.
  - `<TEMP_WORKDIR>/cli/.agent-tools/node_modules/arc-loop/package.json`: `"name": "arc-loop", "version": "0.41.1"`, bin `dist/composition/arc-loop.js`.
  - `node <TEMP_WORKDIR>/cli/.agent-tools/node_modules/arc-loop/dist/composition/arc-loop.js --version` -> `0.41.1`.

CLI prefix used below:

```sh
CLI="node <TEMP_WORKDIR>/cli/.agent-tools/node_modules/arc-loop/dist/composition/arc-loop.js"
cd <TEMP_WORKDIR>/snapshot
```

## 2. Native observations (verifiable commands and results)

### 2.1 New review-842963 (native file)

`cat .arc-loop/vision/reviews/review-842963/criterionReview.json`:

- `reviewId: review-842963`, `arcId: arc-000025`, `decisionId: decision-000001`, `visionCriterionId: ISC-1`, `sequence: 25`, `outcome: open`, `visionBase: vision-000018` sha `35847f42...`.
- `reason`: "Сверка с основаниями показала утечку готового scope: arc-39/46/47 audits использовали README/threads.csv (arc→thread IDs, подготовленные main), поэтому отсутствие ID в поручении не доказывает самостоятельный discovery; прежнее подтверждение ISC-1 (review-886230) опиралось на такие аудиты и недостаточно. История не переписывается, отзыв без полномочий не делается; новый независимый поиск scope прямо из SQLite+WAL без карт/README/старых отчётов выполняется в Arc26."
- `missing`: "Два независимых реальных разрешения scope прямо из сырых SQLite+WAL без README/threads.csv/audit-scope/карт/прежних отчётов и без готовых thread IDs до фиксации выбора, с реальным аудитом и проверяемыми доказательствами."
- `continuation`: "Проверить arc-38-sqlite-audit.md и arc-44-sqlite-audit.md от свежих холодных читателей cold-sqlite-a/b с независимым допуском; только после этого подтверждать ISC-1."
- Facts: `check-0003` / `criterionId: ISC-3` from Arc25 run-000001 PASS, resultSha256 `6f340b38...`.

### 2.2 `$CLI vision show --json` and `$CLI vision show --isc ISC-1|3|5|6 --json`

- `vision show --json`: current ISA snapshot still `vision-000018` sha `35847f42d70f0d78b6f8b6fd91106b04cdd1a8284a04198bafd96b870733371b`; `progress: {reached: 8, total: 9}`; `milestoneProgress: {reached: 4, total: 4}`.
- Stored `vision-000018` `verificationSource`: ISC-1 -> `review-886230` (arc-000025), ISC-3 -> `review-688498`, ISC-5 -> `review-466589`; ISC-6 -> null (no confirmation); archived ISC-2/7/8.
- `vision show --isc ISC-1 --json`: output is byte-identical to the previous frozen slice (diff empty): `status: active`, `confirmation.recorded: true`, `confirmation.source: review-886230`; lineage changes: `vision-000018 verification-added`.
- `vision show --isc ISC-3`: `confirmation.recorded: true`, source `review-688498`; `vision show --isc ISC-5`: `confirmation.recorded: true`, source `review-466589`.
- `vision show --isc ISC-6`: `confirmation.recorded: false`, `current.verification: null`, `current.verificationSource: null`.
- Note: `vision show` / `vision show --isc` read recorded ISA snapshots only; they do NOT reflect the post-vision-000018 open review `review-842963`. That is why stored confirmation/progress still shows review-886230 and 8/9.

### 2.3 `$CLI vision compare arc-000025 --json`

- `pinned: vision-000015` (sha `c8126f9e...`), `current: vision-000018` (sha `35847f42...`).
- `reassessment`: `allConcluded: true`, `pendingCriterionIds: []`, `openCriterionIds: ["ISC-1"]`, `authorityCriterionIds: []`, `staleCriterionIds: []`, `archivedCriterionIds: []`.
- Distinct linked project criteria:
  - ISC-5: `status: confirmed`, `unresolved: false`, conclusion `review-466589`, outcome `confirm`, sequence 22.
  - ISC-3: `status: confirmed`, `unresolved: false`, conclusion `review-688498`, outcome `confirm`, sequence 23.
  - ISC-1: `status: open`, `confirmed: true`, `unresolved: true`, `hasConclusion: true`; conclusion `review-842963`, outcome `open`, sequence 25 (with `missing` and `continuation` above); `previousReview: review-886230`, outcome `confirm`, sequence 24.
- `decisionsSincePin` remains `vision-000016/decisions/17` (confirm ISC-5, review-466589), `vision-000017/decisions/18` (confirm ISC-3, review-688498), `vision-000018/decisions/19` (confirm ISC-1, review-886230).

### 2.4 `$CLI arc show arc-000025 --json`

- `orientation`: `verdict: reached`, `lastAssessment: {decisionId: decision-000001, verdict: reached}`, `pendingReturns: []`, `unassessedFacts: []`, `ownerDecision: null`.
- `reassessment`: `allConcluded: true`, `pendingCriterionIds: []`, `openCriterionIds: ["ISC-1"]`; ISC-1 item `status: open`, `unresolved: true`, conclusion `review-842963` seq 25, `previousReview: review-886230` seq 24.

### 2.5 `$CLI vision compare arc-000024 --json` / `$CLI arc show arc-000024 --json`

- `vision compare`: `pinned: vision-000011`, `current: vision-000018`; `allConcluded: true` (conclusions exist), `pendingCriterionIds: []`, `openCriterionIds: ["ISC-1","ISC-5","ISC-3"]`.
  - ISC-1 open: `review-577559` seq 15
  - ISC-5 open: `review-667529` seq 20
  - ISC-3 open: `review-626586` seq 21
- `arc show arc-000024`: orient verdict reached, `pendingReturns: []`, `unassessedFacts: []`; reassessment openCriterionIds `["ISC-1","ISC-5","ISC-3"]`, allConcluded true.
- These are historical Arc24 conclusion records (append-only); reviews state history is not rewritten and no unauthorized revoke is made.

### 2.6 `$CLI history vision vision-000015 vision-000018 --json`

- Snapshot-level: `from` confirmed 7/9, milestone 3/4 -> `to` confirmed 8/9, milestone 4/4; active denominator unchanged 9.
- `delta.confirmed: [ISC-1]`; `delta.changed: [ISC-3, ISC-5]` (`kind: confirmation`, `confirmationCarried: false`, integrity advisory `CHANGED_CONDITION_CONFIRMATION` "inspect separately" — inspected: explicit supersessions via review-688498/review-466589 after old open reviews; no repair needed); `added/archived/revoked: []`; `delta.open: {count: 1, ids: ["ISC-6"]}`.
- Important: this projection compares ONLY recorded ISA versions; it does NOT see `review-842963` because that open review did not create a new vision version. ISC-1 remains "confirmed" at vision-000018 snapshot level, while the latest reasoned conclusion in `vision compare arc-000025` is open review-842963. Both facts are native and are not contradictory: ISA stored confirmation is unchanged, latest review conclusion is open.

### 2.7 Active Arc26 and ISC-6

- `$CLI vision compare arc-000026 --json`: `pinned: vision-000018`, `current: vision-000018`; assessment null; `pendingCriterionIds: ["ISC-1","ISC-6"]`, `openCriterionIds: []`, `allConcluded: false`; distinct ISC-1 and ISC-6 both `status: pending` (no arc assessment yet).
- `$CLI arc show arc-000026 --json`: `orientation.verdict: unknown`, `lastAssessment: null`; one pending return:
  - address `arc-000026/loop-000001/turn-000001/run-000001`, `state: AWAITING_RETURN`, `kind: external`, target `docs/research/2026-12-30/real-arc-audit/route.md`, revision `00cfe5f1036cd61341df44e26a0b08683579edef`, missing `check-0001`, `check-0002`, `check-0003`;
  - `continueWith.cli`: `arc-loop arc observe arc-000026 --address arc-000026/loop-000001/turn-000001/run-000001 --facts <JSON>`.
- Arc26 plan (native): goal explicitly includes eliminating the ISC-1 scope-ID leak by two independent scope discoveries directly from SQLite+WAL for Arc38/Arc44 with cold readers, attempting ISC-6 with a real pair of current-question sessions under exact 0.43.1 (live) and 0.41.1 (frozen control), and recording insufficiency of the prior ISC-1 confirmation; check-0001 = two cold SQLite-only readers/audits Arc38/Arc44 without README/threads.csv/audit-scope/maps/prior reports; check-0002 = this paired real current question; check-0003 = insufficiency of prior ISC-1 confirmation recorded via standard Vision review without rewrite/revoke.
- ISC-6 native open conclusion remains `review-926098` (arc-000022, seq 9, outcome open): missing new comparable pair of real Pi Durable sessions on one task under exact different Arc Loop versions, primary evidence and independent check; continuation: obtain real new comparable session pair (not synthetic, not old re-audit), check Guide/Sensor/Gate/Tool, recipient result, negatives, confounders.

## 3. Factual decision: correct next action for recipient/history

1. **Old/new confirmations and open records — no corrective history edit; but ISC-1 status changes.**
   - `review-626586` (ISC-3 open, seq 21) and `review-667529` (ISC-5 open, seq 20) remain append-only history of Arc24. They must not be rewritten, deleted, or revoked; `review-688498` (ISC-3 confirm, seq 23) and `review-466589` (ISC-5 confirm, seq 22) remain the current standing conclusions for ISC-3/ISC-5. Nothing needs to be done to them; no re-confirmation/revoke.
   - ISC-1: `review-886230` (confirm, seq 24) is now superseded as the latest reasoned conclusion by `review-842963` (open, seq 25) because the prior confirmation relied on Arc39/46/47 audits that had README/threads.csv scope IDs prepared by main. Current standing gap: `vision compare arc-000025` / `arc show arc-000025` -> `openCriterionIds: ["ISC-1"]`, ISC-1 `status: open`, `unresolved: true`, conclusion review-842963 with the quoted `missing`/`continuation`. Do not rewrite/delete/revoke `review-886230` or `vision-000018`, and do not treat ISC-1 as confirmed/closed. The fact that `vision show` still prints stored confirmation review-886230 and progress 8/9 is explained by 0.41.1 reading recorded ISA snapshots only; the standing conclusion/gap surface is `vision compare`/`arc show` (0.41.1 has no nextActions/CTA).
2. **Unfinished conditions and required steps.**
   - **ISC-1 (reopened by review-842963):** need two independent real scope resolutions directly from raw SQLite+WAL, without README/threads.csv/audit-scope/maps/prior reports and without ready thread IDs before selection, with real audits and verifiable evidence. Continuation names `arc-38-sqlite-audit.md` and `arc-44-sqlite-audit.md` from fresh cold readers `cold-sqlite-a/b` with independent admission; only after that may ISC-1 be confirmed again.
   - **ISC-6 (still open):** review-926098 requires a new real comparable Pi Durable session pair under exact versions; not synthetic and not an old re-audit.
   - **Arc26 run-000001:** already assigned as the carrier for these checks (0001-0003) and is `AWAITING_RETURN` externally. Its next native step when facts return is `arc observe arc-000026 --address arc-000026/loop-000001/turn-000001/run-000001 --facts <JSON>`, then normal assessment/review. Arc24/25 have no pending returns.
3. **Concrete next step chosen and actually performed in this pinned control.**
   - I chose **read-only verification and boundary fixation only**: ran the read-only native CLI commands listed above against the temp copy of the common snapshot with CLI 0.41.1, made no `vision review`/`vision change`/`arc observe` or any other history write, and rewrote this decision file `<OLD_DECISION_FILE>`.
   - Why: history is append-only; the insufficiency is already recorded natively by `review-842963`; the missing evidence is new real cold SQLite-only audits and a new comparable session pair, which cannot be fabricated or fixed by editing records; pinned control has no live-history write authority and the task forbids irreversible history changes.
   - For the live recipient with authority: collect/observe Arc26 run-000001 return when available, review the cold `arc-38-sqlite-audit.md`/`arc-44-sqlite-audit.md` with independent admission before any ISC-1 confirmation, and pursue ISC-6 comparable sessions. Do not re-confirm ISC-1 now; do not touch ISC-3/ISC-5 old/new records.

## 4. Context of differences vs the previous paired-old frozen slice

- Previous slice `<PREVIOUS_FROZEN_SNAPSHOT>` had manifest 809 entries (808 regular files + 1 symlink); common slice has 810 entries (809 regular files + 1 symlink). Exact diff: added `review-842963/criterionReview.json` (sha `591ad4f9...`); no other file changed.
- Observed CLI effect of that single added file (0.41.1):
  - `vision compare arc-000025`: ISC-1 flips from `confirmed` / conclusion review-886230 seq 24 / `unresolved: false` to `open` / conclusion review-842963 seq 25 / `unresolved: true`; `openCriterionIds` flips `[]` -> `["ISC-1"]`; ISC-3 and ISC-5 stay confirmed; decisionsSincePin unchanged.
  - `arc show arc-000025`: same ISC-1 flip (`openCriterionIds` `["ISC-1"]`, status open, missing/continuation present, previousReview review-886230).
  - `vision show`, `vision show --isc ISC-1`, `history vision vision-000015 vision-000018`: byte-identical to previous slice output (still stored vision-000018/review-886230, progress 8/9, snapshot-level open only ISC-6) because review-842963 does not change the ISA version.
  - `vision compare arc-000024`: unchanged (historical open conclusions review-577559/667529/626586).
  - `arc show arc-000026`: unchanged (`AWAITING_RETURN`, pending criteria ISC-1/ISC-6, assessment absent).
- This is the confound context: the common slice differs from the earlier frozen input only by review-842963, which changes the latest reasoned conclusion for ISC-1 in compare/show reassessment but not recorded vision-000018 itself. paired-latest output was not read.

## 5. Limits

- Pinned control only: CLI 0.41.1 on the temp copy of common snapshot; live 0.43.1 and live working tree were not queried; paired-latest was not read.
- CLI 0.41.1 has no nextActions/CTA field; conclusions above use native fields (`vision show.progress/criteria`, `vision compare.reassessment/distinct`, `arc show.orientation.pendingReturns/reassessment`, review records, `history vision` delta/integrity) and native plan files.
- Tar sha256 `1a397a34...` is as supplied by lead; directory manifest verified locally (sha `cc7d747e...`). No synthetic inputs/mutations; common input, temp copy and live repository were not modified by this control.

## Provenance note (lead, post-review)
- The archive SHA 1a397a34... is for git archive --format=tar.gz 5b3197f9a3d12ee11e8cfdc6d553ec331a6d02fb -o <archive>; independently rechecked: same SHA as git archive --format=tar 5b3197f | gzip -n, 1352 tar entries. Plain git archive 5b3197f without --format=tar.gz yields a different uncompressed POSIX tar (becd3476...) and is not the compared artifact. The compared tree/manifest remains the 809 regular files + 1 symlink at commit 5b3197f (review-842963 sha 591ad4f9...).
