# Очистка активного пути от синтетики — arc-000021, шаг 1

30 декабря 2026. Основание: решение владельца 2026-12-30 («никаких синтетических тестов — только на живых арках») и назначение `arc-000021/loop-000001/turn-000001/run-000001`. База до очистки: `809404f9ff26be66cab3b5824dc09b90a479b000` (назначение), фактический HEAD перед коммитом очистки: `9f998b3bddab370f6ec9a73816411982f9accdb9`.

## Исходная помеха

В активном пути лежали синтетические контроли и обязывающий `npm test` gate: `modules/audit-controls/` и корпус `docs/research/2026-12-30/audit-controls/` (12 сконструированных ловушек, 2 хороших контроля, отдельный ключ готовых ответов, blind packet, 14/14 идеальных ответов); мутационные тесты `modules/semantic-result/mutation-controls.test.mjs`; `public-git-report-control.test.mjs`; синтетические ATIF-фикстуры `modules/report/fixtures/atif.mjs` и построенные на них/иных подставных данных тесты report, project-tool, integration, semantic-result и source-episode. `package.json` `scripts.test` запускал весь этот синтетический suite, а активные README/contract/instructions ссылались на корпус и ключи как на проверку. Такие прогоны не являются реальными арками и в новых рамках не засчитываются.

## Удалено из активного пути

- `modules/audit-controls/` целиком: `README.md`, `index.mjs`, `index.test.mjs` (SHA-256 до удаления: `d400e511…`, `ddd810bc…`, `a868486b…`).
- `docs/research/2026-12-30/audit-controls/` целиком: `README.md`, `controls.json`, `oracle-key.json`, `reader-packet.md` (SHA-256 до удаления: `c8418868…`, `01596cd9…`, `87a0dbf2…`, `822b9b77…`).
- `modules/semantic-result/mutation-controls.test.mjs` (`0ce56658…`), `modules/semantic-result/public-git-report-control.test.mjs` (`2a21070c…`), `modules/semantic-result/index.test.mjs` (`bf9bf8f5…`; синтетические тесты/хелперы удалены, реальные проверки вынесены в `scripts/verify-real-evidence.mjs`).
- `modules/report/fixtures/atif.mjs` (`0be284b8…`) и синтетический `modules/report/report.test.mjs`, а также `modules/project-tool/index.test.mjs`, `modules/project-tool/evidence-binding.test.mjs`, `modules/integration/consumer.test.mjs`, `modules/integration/portable.test.mjs`, `modules/source-episode/index.test.mjs`, `modules/source-episode/arc-loop-coverage.test.mjs`, `modules/source-episode/tool-occurrences.test.mjs`.

Все удалённые файлы остаются в истории Git и не являются активными. Старые `.arc-loop` записи, `.arc-loop/arcs/...`, и неизменяемые result JSON не переписывались.

## Заменено и обновлено

- Добавлен `scripts/verify-real-evidence.mjs`: офлайн-проверка только реальных сохранённых артефактов — immutable `result-*.json` (4 файла, SHA-256, `validateResult`, количества способностей/инструментов), `historical-baseline.md`/`baseline.json`/`question-view.json` (26 строк, 156 ячеек), `criterionCatalog` (32) и сгенерированные JSON-схемы, `renderComparison` побайтово против `comparison.md` с реальным `currentSources`, `reportIntegrity` (26/32, 6 неоценённых, 3 реальных исторических изменения, transport 0/0/0), наличие локаторов выбранного результата в отчёте и отсутствие удалённых синтетических артефактов в активном пути. Никаких фикстур, мутаций, ловушек, искусственных Unknown или ключей ответов скрипт не создаёт.
- `package.json` `scripts.test` заменён с синтетического полного suite на `node scripts/verify-real-evidence.mjs && node --test modules/report/imports.test.mjs modules/release/index.test.mjs` — реальная проверка артефактов плюс статические проверки границ импорта отчёта и allowlist/пакета/версии. `modules/release/index.test.mjs` синхронизирован с новым gate; `modules/toolchain/index.test.mjs` (синтетические временные файлы dev-обёртки) удалён из активного дерева в 63d04fe после независимого ревью как отключённый legacy; реальные вызовы wrapper проверяются фактическими командами на живых арках, в новый gate он не входит.
- Версия пакета поднята `0.8.0 → 0.9.0` (SemVer minor: удалён активный операторский синтетический модуль/gate; runtime exports `./sensor`, `./evidence-binding`, `./report`, `./semantic-result` не ломались, новых exports/files/dependencies нет). Обновлены `package.json`, `package-lock.json`, `README.md`, `docs/contract.md`, `CHANGELOG.md`, `modules/semantic-result/README.md`, `AGENTS.md`, `docs/research/README.md`, `skills/arc-loop-session-audit/SKILL.md` и `references/native-session.md`. `arc-loop.tools.json` перепривязан нативными `arc-loop tools remove @arc-loop/audit --tool audit-evidence-binding` и `arc-loop tools add @arc-loop/audit --tool audit-evidence-binding`: active `@arc-loop/audit 0.9.0`, revision `d0f294a5f73a4c7136cd65c56a5ea84d610a7ce520649b4dc58f120d6eedb407`.
- Исторические research-документы сохранены с явной пометкой «не засчитывается»: `docs/research/2026-12-30/arc48-audit-trust-slice-result.md`, `arc48-audit-evolution-decision-map.md`, `arc48-public-git-audit/result.md`, `docs/research/2026-12-28/control-examples/README.md`; активные ссылки/инструкции на ключи и контроли убраны из README, contract и research TOC.

## Реальная проверка

- `node scripts/verify-real-evidence.mjs` → 5/5 checks ok: real immutable result files; historical baseline 26/156; criterion catalog + versioned schemas; actual comparison/determinism/coverage; active path clean.
- `node --test modules/report/imports.test.mjs modules/release/index.test.mjs` → 6 tests, 6 pass, 0 fail (только статические/реальные проверки, без синтетических фикстур). `npm test` не запускался согласно указанию.
- Реальные артефакты до/после не изменились: `result-220b…json` `0b4d3b9c…`, `result-2377…json` `ca8c84a6…`, `result-b46d…json` `d387fc1a…`, `result-b5ed…json` `b8015b4a…`, `comparison.md` `bd48f1b5…` (исторические файлы не изменены).
- `npm run arc-loop -- tools list` показывает активный binding `@arc-loop/audit 0.9.0`.

## Остатки и границы

- Синтетический `modules/toolchain/index.test.mjs` удалён в 63d04fe после независимого ревью как отключённый legacy; `scripts/verify-real-evidence.mjs` проверяет его отсутствие; реальные вызовы wrapper проверяются фактическими командами на живых арках. Исторические синтетические материалы в `docs/research/2026-12-28/control-examples/` и упомянутые research-документы сохранены только как архив с пометкой «не засчитывается»; их содержимое не является активной инструкцией или gate. Упоминания удалённой синтетики в `CHANGELOG.md` — история версий.
- Реальные приватные SQLite/архивы/ATIF/сессии в этом шаге не открывались и не публиковались; проверенный реальный путь — сохранённые реальные result/comparison артефакты и публичные Git-данные. Полный живой SQLite+WAL проход и последующие шаги arc-000021 остаются отдельной работой.
