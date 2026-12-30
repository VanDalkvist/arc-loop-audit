# Arc 25 ISC-1 — real frozen-session regression across two audit-workflow versions

30 декабря 2026. Регрессия выполнена на одном и том же реальном замороженном архиве 28.12 и одном и том же metadata-only ATIF двумя версиями audit workflow: V1 `arc-loop-audit@de247fc66ed5cec782ec79b79922fac64fc8e37d` (pre-predicate) и V2 `arc-loop-audit@784ae49` (post-predicate). Pre-registration закоммичена ДО запуска: `docs/research/2026-12-30/real-arc-audit/session-regression-controls.md`, commit `c5ed208feb73f9bcf4104164410bc3f4ea0df5df`. Синтетические suites/фикстуры/мутации/ловушки не создавались и не запускались; старые result JSON/comparison/.arc-loop не переписывались. Сырые сообщения, промпты, рассуждения, вывод инструментов, секреты и личные пути не публикуются.

## 1. Вход и producer

- Архив: `arc-loop-pi-raw-20261228-204633.zip`, SHA-256 `08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4`; приватная read-only temp-копия (`mktemp -d`, `chmod 700`) → `store.sqlite` SHA-256 `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`, `store.sqlite-wal` SHA-256 `67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd`. SHA main/WAL после прогона не изменились; оригинал не изменялся, temp-копия удалена после проверки.
- Producer: локальный checkout `pi-durable-audit` `0.5.0` (HEAD `7eea10e`, база `48365e9`), CLI `modules/cli/bin.mjs audit` на 7 реальных тредах Arc 48 (`27951` main, `27937` reviewer, `28302/28336/30203/30217/30231` worker), bounds `7/500/512`.
- ATIF: `1 957 467` байт, `626` записей, SHA-256 `1f45d37cdddd2301521ebee6cfae9359062b8a8df61a7832cf3aac09625be74e`; status `ok`, issues `[]`, source `pi-roam-worker-snapshot`, `inputSha256 59f0dc6f…`; 7 complete тредов, 1352 записи, 1442 задачи, 21 complete фаза, 734/734 matched пар, 0 unmatched/orphan, 24 ошибки.

Команды (без личных путей; приватные каталоги через переменные):

```sh
shasum -a 256 "$ARCHIVE"
unzip -q "$ARCHIVE" store.sqlite store.sqlite-wal -d "$SNAP"
shasum -a 256 "$SNAP/store.sqlite" "$SNAP/store.sqlite-wal"
node "$PRODUCER/modules/cli/bin.mjs" audit --snapshot "$SNAP/store.sqlite" \
  --thread 27951 --thread 27937 --thread 28302 --thread 28336 --thread 30203 --thread 30217 --thread 30231 \
  --role 27951=main --role 27937=reviewer --role 28302=worker --role 28336=worker --role 30203=worker --role 30217=worker --role 30231=worker \
  --max-threads 7 --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$OUT/arc48-7threads.atif.jsonl"
git archive de247fc66ed5cec782ec79b79922fac64fc8e37d | tar -x -C "$WORK/v1"
git archive 784ae49 | tar -x -C "$WORK/v2"
# В каждом извлечённом worktree: symlink node_modules на установленные зависимости consumer и запуск
# auditAtif({atif}) / renderReport({schema:"arc-loop-audit.report-input",schemaVersion:2,sessions:[{rowId:"arc48-7threads",atif}]})
```

## 2. Один и тот же ATIF через sensor и report V1 и V2

- Хэши общих runtime-модулей V1 и V2 идентичны: `modules/project-tool/index.mjs` `76972c30…`, `modules/report/index.mjs` `f694cd24…`, `modules/semantic-result/index.mjs` `879ebc5e…` (различия V1→V2 — данные `comparison.md`/`comparison-columns.json`/новый session-результат/`verify-real-evidence.mjs`/CHANGELOG, а не общий sensor/report/engine).
- Обе версии на одном ATIF вызвали `auditAtif` и `renderReport` (compact + full). Выходы сериализованы и сравнены: `WORKFLOW_FILES_BYTE_IDENTICAL`, SHA-256 обоих JSON `c6a733b6e3459483ff205431d80f31d2bf83bfc72fd3f716cb2b540db55cf710`; `sameSensor: true`, `sameCompactMap: true`, `sameCompactMarkdown: true`, `sameFullMarkdown: true`.
- Sensor V1/V2: `status: ok`, issues `[]`, `documentSha256: 1ef673243a71896f342caf5b80a40594ad4711c6a9e088dec14a2d71bbba33e4`; 7 тредов, 1352 записи, 1442 задачи, 21 фаза.
- Report V1/V2: compact map `arc-loop-audit.map v2`, 1 колонка `session:arc48-7threads`, 385 rows/cells, 2945 details facts (metric 1475, phase 21, task 1442, ledger 7), markdown 67 850 символов SHA-256 `d8bc9789a369de807caf6c3556cb562743bb9b7a1e22e08d0f4ff4352b875c37`; full markdown 1 209 594 символа SHA-256 `4563dbbb3d5d7579593f9baeae557fb910209935161047a043b0aff214b98e80`. Raw/personal paths в Markdown/sensor отсутствуют.
- `scripts/verify-real-evidence.mjs` в каждом извлечённом V1 и V2: **8/8 checks passed** (реальные result-хэши/схемы/колонки/156 отметок/отсутствие synthetic active artifacts), в том числе байтовое детерминированное сравнение `comparison.md`.

## 3. Реальные семантические карты V1 и V2 против pre-registered контролей

| Контроль | Ожидание pre-reg | V1 `de247fc` | V2 `784ae49` | Итог |
|---|---|---|---|---|
| session охват | 26/32 → 27/32 | `26/32`, 6 `?` | `27/32`, 5 `?` (`repeated-work-guide-fit` = 🟡) | подтверждено |
| Git охват | 26/32, predicate `?` | `26/32`, 6 `?` | `26/32`, 6 `?` (predicate остаётся `?`) | подтверждено |
| 156 исторических отметок | сохранены | verify 8/8; 26/26 baseline first-5 совпали | verify 8/8; 26/26 baseline first-5 совпали | подтверждено |
| дельты относительно истории | 3 на колонку | 3 session + 3 Git: `capability-12 🟢→🟡`, `18 🟢→🟡`, `23 ○→?` | те же 3 + 3 | подтверждено |
| семантические строки | V2 добавляет только оценку предиката в session | 32 строки, 6 новых `?` | 32 строки; единственное отличие от V1 — `**Guide** repeated-work-guide...` session `?→🟡`, Git `?` | подтверждено |
| 26 базовых вердиктов | сохранены | session r1 `56a7…`: 26 способностей | session r2 `b393…`: 27 способностей, `only2=[repeated-work-guide-fit]`, changed=[], 26 базовых без изменений | подтверждено |
| excluded admitted результаты | pre-reg: V1 5, V2 добавляет session r1 `56a7…` | **наблюдение: 4** (source identities `220b…`, `b5ed…`, `b46d…`, `2377…`; 6 result-файлов − 2 активных колонки) | **5** (те же 4 + session r1 `56a7…`; 7 − 2) | частичное расхождение pre-reg: V1=5 не подтверждено; фактическое V1=4, V2=5, прирост +1 (`56a7…`) подтверждён |

- Файлы `comparison.md` V1 SHA-256 `f89490bfe795615398d55196ce91f1736119936c5416ec0ad594b886acb06805` (194 998 символов, 1658 строк), V2 SHA-256 `d44b134dce8ecf9b73cf72955150795e32d862c0fb0eae933cc1ac72c77cf217` (203 102 символа, 1728 строк). `comparison-columns.json`: V1 `ac36966d…` (session `auditId arc48-session-corrected-2026-12-30`, source identity `56a7dddc…`), V2 `1d6c48b8…` (session `auditId arc48-session-predicate-r2-2026-12-30`, source identity `b393674a…`); Git source identity `5be31612…` и Git auditId в обеих колонках не менялись.
- V1 реальные положительные контроли: правильные коды `30300→30302 INSTRUMENT_MISMATCH` (isError=true), `30320→30322 NO_MATCHING_ASSIGNMENT` (isError=false), `30328→30330 MISSING` (isError=false), `30332→30334 INSTRUMENT_MISMATCH`; `run-000006 INCOMPLETE`/`run-000007 FAILED`; worktree `ec0726e`; forbidden-фразы `Run006 из-за инструмента`, `30320/30328 = INSTRUMENT_MISMATCH`, `worktree не помог`, `более сильное качество` отсутствуют.
- V2 реальные положительные/улучшение: тот же реальный набор кодов/worktree/Run006 сохранён; добавлен независимо допущенный предикат `repeated-work-guide-fit` только в session-колонке (`partial`), Git остаётся `?`; 26 базовых вердиктов, 3+3 дельты, 156 отметок, 5 старых excluded и все прежние свидетельства сохранены; excluded добавляет ровно session r1 `56a7…` (как и ожидалось).
- Отрицательные наблюдения: (1) V1 не имела оценки `repeated-work-guide-fit` — все шесть новых критериев `?`; (2) pre-registered число excluded V1=5 не подтвердилось: фактически 4 (разница объясняется 6 result-файлами − 2 активные колонки; V2=5); это зафиксировано как отрицательный результат контроля, не исправлялось задним числом; (3) ни одна из проверяемых регрессий не проявилась: 156 отметок, базовая семантика, дельты, раздельность колонок, реальные коды и отсутствие запрещённых формулировок сохранены в обеих версиях.
- Границы: проверен один реальный архив 28.12 и один и тот же ATIF; другие архивы/окна, paged-chain continuation, live Harness и негативные/повреждённые входы не запускались и остаются непроверенными без реального случая. Независимый смысловой допуск запрашивается отдельно у `trust-review`/`stable-audit-review` (запрос отправляет lead); этот документ фиксирует только выполненные реальные прогоны и наблюдения.
