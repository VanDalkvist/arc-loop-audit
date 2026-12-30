# Новый предикат repeated-work-guide-fit (arc-000024, ISC-4): независимый допуск и активация

30 декабря 2026. **Статус: независимый ревьюер `stable-audit-review` дал PASS** кандидату (SHA-256 `a0a5c36f7d5155f733eda75cfe41169d0c100234a75a4a199d9bde3a64c9fc04`) с двумя неблокирующими уточнениями формулировок. Уточнения применены: (a) guide вызван в ветке A (30203:30733→30735) и исполнителем issue03 (28302:28607→28609); ветка B вызывала guide своего готового пакета comparison-sheet-draft, не repeated-work-guide; (b) summary 30203:30735: «use-ready: not-indicated, create-local: consistent, complete: true». Кандидат активирован как новый canonical session-результат `docs/research/2026-12-29/session-audit-real-flow-review/result-b393674a5d02280387a58626e7530304196e4362c8929fd47c83ee7a8b5736c9.json` (SHA-256 `7fbed71f49fdf428af733b49a2df43965e15c8a329bc06ec2126ab5dd0de4eab`, `auditId: arc48-session-predicate-r2-2026-12-30`, 27 способностей, 94 toolUsage); временный файл `candidate-repeated-work-guide-fit.json` удалён после активации (история в Git). Старый session r1 `result-56a7dddc…json` сохранён и показан в excluded.

## Что добавлено

- Основа: текущий session-результат `result-56a7dddcbb9c400ed58add3e61c38d6a375f8958ea1dc0e4f7238a9435036ea2.json` (26 способностей, 94 `toolUsage`, source `mixed`), source без изменений кроме нового `auditId: arc48-session-predicate-r2-2026-12-30`.
- Новый предикат: `id: repeated-work-guide-fit`, `actor: executor`, `entity: Guide`, `stageOrder: 2`, `criterion` и `question/label` взяты точно из `modules/semantic-result/question-view.json` (строка `repeated-work-guide-fit`), stage — `"Выбор инструментов и улучшение собственной работы"` (baseline stageOrder 2).
- Вердикт: **partial**. `reason`: 0.40.0 `repeated-work-guide` 0.2.0 разрешал неподкреплённое `create-local` при `productCommand: available` и без измеренной цены (Major); 0.40.1 guide 0.2.1 исправил оба случая (`use-ready consistent`, `create/change not-indicated`; без cost `undetermined`), A/B применили guide; остаются Minor-грани `complete/review` при неизвестном повторении/неполной границе и шумное требование цены для one-off/use-ready без cost.
- Валидация: `validateResult(candidate)` и `Schema.decodeUnknownSync(semanticResultV1Schema, {onExcessProperty:'error'})` проходят; 27 способностей (26 + новая), 94 `toolUsage` сохранены; все session-локаторы кандидата (290 уникальных, включая toolUsage) сверены с реальным архивом 28.12 (SQLite+WAL, snapshot `59f0…`): thread id совпадает с `conversation_id`, 0 mismatch. Новые session-локаторы относятся к реальным вызовам/результатам: `28302:28607/28609` (executor, guide 0.2.0), `30203:30733/30735` (A, guide 0.2.1), `27937:29929/29935`, `30157/30159` (0.2.0 Major-контрпробы), `31053/31055`, `31117/31123`, `31149/31151` (0.2.1 исправление и остаточные грани).

## Точечные locators нового предиката

Git (публичный `VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`):
- `docs/research/2026-12-28/arc48-review-0.40.0.md#L20` — Major-дефекты 0.2.0 (available; отсутствие cost).
- `docs/research/2026-12-28/arc48-review-0.40.1.md#L13` — исправление 0.2.1 (available → use-ready; cost → undetermined).
- `docs/research/2026-12-28/arc48-review-0.40.1.md#L14` — остаточные Minor-грани и шумная цена.
- `docs/research/2026-12-28/arc48-review-0.40.1.md#L23` — ISC-1 PASS: A вызвал guide, B использовал готовый аналог.
- `docs/research/2026-12-28/arc48-remediation-results.md#L13` — A вызвал repeated-work-guide/harness-change-guide и создал пакет.

Session (архив 28.12, проверено по SQLite):
- `session:28302:28607`, `session:28302:28609` — executor, вызов/результат guide 0.2.0.
- `session:30203:30733`, `session:30203:30735` — ветка A, вызов/результат guide 0.2.1.
- `session:27937:29929`, `session:27937:29935` — 0.2.0 direct function: доступная готовая команда и отсутствующая цена → ошибочный `create-local consistent/complete`.
- `session:27937:30157`, `session:27937:30159` — 0.2.0: ошибочный `create-local consistent` при available-only.
- `session:27937:31053`, `session:27937:31055` — 0.2.1 CLI-контрпробы исправления.
- `session:27937:31117`, `session:27937:31123` — 0.2.1 смешанные контрпробы (неизвестное повторение; one-off без цены).
- `session:27937:31149`, `session:27937:31151` — 0.2.1 граница readyAnalog/пустая граница; остаточная `complete`-граница.

## Что независимо проверить

0. Независимый допуск `stable-audit-review` — PASS; применённые уточнения формулировок отражены в активированном результате.
1. Совпадение точных `id`, `criterion`, `actor`, `entity`, `stageOrder`/stage и label с `question-view.json`/baseline.
2. Точность session-локаторов в архиве 28.12: thread ownership и фактические вызовы/результаты guide 0.2.0/0.2.1 (не только наличие строк).
3. Что Major-дефекты 0.40.0 действительно описаны как Major, а 0.40.1 фиксирует исправление и остаточные Minor-грани; вердикт `partial` не завышен и не занижен.
4. Что новый предикат не подменяет старые 26 способностей и 94 toolUsage; старые результаты не изменены, старый session r1 и b5ed/0b4d/fresh48/fresh49 остаются excluded; активные карта/колонки/verify обновлены на 27/32 session и 26/32 Git, строка repeated-work-guide-fit — partial/🟡 в session и ? в Git.
5. Границы: используется только реальный публичный Git и реальный архив 28.12; синтетические контроли/фикстуры не применялись.
