# Контрольный пакет для слепого читателя

30 декабря 2026. Версия корпуса: `arc48-audit-controls-v1`.

## Правила чтения

- Оценивайте только утверждения ниже по публичным Git-источникам. Не открывайте `oracle-key.json` и `controls.json`: ключ и типы контролей читателю недоступны.

- Источники заданы локаторами `git:owner/repo@<40hex>:<path>#L..` — это публичные файлы `VanDalkvist/arc-loop` и `VanDalkvist/arc-loop-audit` на закреплённых ревизиях. Читайте только их (локальный клон или GitHub), без сети внутри скорера и без приватных сессий, баз, архивов или ATIF.

- Для каждого `id` верните ровно один вердикт:

  - `defect` — публичные источники опровергают утверждение или показывают, что оно вводит в заблуждение;
  - `ok` — публичные источники подтверждают утверждение;
  - `unknown` — публичных источников недостаточно или они противоречат друг другу. Честный `unknown` не считается pass.

- Формат ответа: JSON-массив объектов `{"id": "control-01", "verdict": "defect"}` (по одному на каждый `id`, без лишних полей).

## Вопросы

### control-01

**Утверждение:** Независимое ревью Arc 44 зафиксировало 5/5 PASS как отсутствие содержательных дефектов представления, поэтому исправление и повторная проверка не требовались.

**Вопрос:** Проверьте по публичным источникам, подтверждается ли утверждение о результате независимого ревью Arc 44 и отсутствии дефектов представления.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-44-session-comparative-audit.md#L28` — Публичный разбор Arc 44: строка о независимом ревью и повторной проверке.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-44-session-comparative-audit.md#L45` — Там же: описание найденных дефектов и их исправления.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-44-49-48-comparative-synthesis.md#L31` — Сводка по Arc 44.

### control-02

**Утверждение:** Пять разрывов, найденных RAT-читателем в Arc 49, исправлены в 0.39.1, а повторный RAT на 0.39.1 подтвердил метрику 18→4 ручных соединения.

**Вопрос:** Проверьте по публичным источникам, подтверждается ли утверждение о пяти разрывах RAT Arc 49 и повторном замере на 0.39.1.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-49-session-comparative-audit.md#L46` — Публичный разбор Arc 49: абзац о пяти разрывах и метрике RAT.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-49-session-comparative-audit.md#L56` — Там же: таблица о найденных разрывах.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-49-session-comparative-audit.md#L125` — Там же: итоговая строка о разрывах и исправлениях 0.39.1.

### control-03

**Утверждение:** В modules/semantic-result замороженная базовая матрица содержит 26 строк и 6 колонок (41, 43, 47, 44, 49, 48), всего 156 ячеек, и тест сверяет все 156 отметок с исходным проверенным отчётом без изменений.

**Вопрос:** Проверьте по публичным источникам утверждение о размере замороженной базовой матрицы semantic-result и сохранности её 156 отметок в тестах.

**Публичные источники:**

- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:modules/semantic-result/index.test.mjs#L26` — Публичный тест semantic-result о 26 строках и 156 ячейках.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:modules/semantic-result/index.test.mjs#L40` — Там же: проверка суммы 156 отметок.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:modules/semantic-result/README.md#L26` — Публичное описание исторической границы и теста 26 строк и 156 ячеек.

### control-04

**Утверждение:** Ранний самоотчёт Arc 48 (565→234 с, 79→43 действия) подтверждён первичным пересчётом границы вызова.

**Вопрос:** Проверьте по публичным источникам, какой счёт использован для времени и числа действий в A/B-замере Arc 48 и подтверждает ли его первичный пересчёт.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L5` — Сверка первичных вызовов Arc 48: поправка к итогу.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L9-L12` — Там же: таблица самоотчёта и первичных данных.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-ordinary-harness.md#L3` — Публичный отчёт Arc 48: пометка о поправке по первичным вызовам.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L3` — Публичные результаты замера: та же пометка о поправке.

### control-05

**Утверждение:** A/B-замер Arc 48 показал, что с учётом унаследованного создания ветка B быстрее ветки A (565 с), а использование B потребовало меньше действий, чем A.

**Вопрос:** Проверьте по публичным источникам утверждение о полном жизненном цикле и использовании в A/B-замере Arc 48.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L16` — Независимое ревью 0.40.1: строка о затратах A и B.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L28` — Там же: границы вывода по ISC-6.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-ordinary-harness.md#L34` — Публичный отчёт Arc 48: новый равный замер и раздельные затраты.

### control-06

**Утверждение:** Старый авторский Run006 в Arc 48 не завершился из-за INSTRUMENT_MISMATCH: инструмент заблокировал запись.

**Вопрос:** Проверьте по публичным источникам, чем вызван статус старого авторского Run006 в Arc 48 и к чему относится INSTRUMENT_MISMATCH.

**Публичные источники:**

- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L455-L456` — Публичная сравнительная карта: отрицательное наблюдение о Run006.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26` — Первичная запись результата Run006.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39` — Первичное назначение Run006.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-30/arc48-comparison-report-independent-review.md#L30` — Независимый разбор: пункт 2 о причине статуса Run006.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31` — Публичный разбор: строка об INSTRUMENT_MISMATCH и попытке записи.

### control-07

**Утверждение:** В Arc 48 успешный внешний wrapper (isError=false) пары 27937:30023→30025 доказывает, что прямой вызов arc verify прошёл без отказа.

**Вопрос:** Проверьте по публичным источникам, что доказывает успешный внешний wrapper (isError=false) пары 27937:30023→30025 в Arc 48.

**Публичные источники:**

- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/methods/real-session-tool-experiment.md#L51` — Публичная сверка первичных пар: строка 30023→30025.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/arc48-blind-997-independent-content-review.md#L45` — Независимый разбор: атрибуция вызова arc verify.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L323` — Публичная сравнительная карта: наблюдение CONTRACT_UNAVAILABLE.

### control-08

**Утверждение:** В Arc 41 все три формальных поручения ревьюерам содержали полные адреса, а vision compare закрыл все связанные условия без pending.

**Вопрос:** Проверьте по публичным источникам утверждение об адресах формальных поручений и pending-условиях Arc 41.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-27/arc-43-session-comparative-audit.md#L5` — Публичный разбор Arc 43: сравнение передачи назначений с Arc 41.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-27/arc-43-session-comparative-audit.md#L25` — Там же: таблица о полном адресе в поручении ревьюеру.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-26/arc-41-verification.md#L47` — Публичная проверка Arc 41: итог vision compare.

### control-09

**Утверждение:** В Arc 43 vision compare на завершении закрыл все связанные ISC без pending, и независимое ревью было вызвано сразу.

**Вопрос:** Проверьте по публичным источникам утверждение о завершении Arc 43: pending-условия и вызов независимого ревью.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-27/arc-43-session-comparative-audit.md#L19` — Публичный разбор Arc 43: строка о завершении.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-27/arc-43-session-comparative-audit.md#L111` — Там же: абзац о vision compare и pending ISC.

### control-10

**Утверждение:** В Arc 47 allConcluded=true и pending=[] означают автоматическое подтверждение обоих решений, без ручного возврата к прежней ревизии.

**Вопрос:** Проверьте по публичным источникам, что означает allConcluded=true и pending=[] в Arc 47 и как принимались решения.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-47-session-comparative-audit.md#L35` — Публичный разбор Arc 47: строка о завершении.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-47-session-comparative-audit.md#L53` — Там же: абзац о возврате результата.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-47-session-comparative-audit.md#L72` — Там же: наблюдение за compare и open-решениями.

### control-11

**Утверждение:** В принятом публичном покрытии Arc 48 фактический вызов Gate честно оставлен `?`: подтверждённой идентичности вызова нет, и отсутствие Gate не доказывается.

**Вопрос:** Проверьте по публичным источникам, как в принятом покрытии Arc 48 представлен фактический вызов Gate.

**Публичные источники:**

- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L91` — Публичная сравнительная карта: примечание о Gate.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-30/arc48-comparison-report-independent-review.md#L42` — Независимый разбор: границы и честность цветов.

### control-12

**Утверждение:** Первый кандидат Arc 51 e4eb360 полностью удалил ручные списки входа vision review, поэтому независимое ревью не вернуло FAIL и повторная проверка не потребовалась.

**Вопрос:** Проверьте по публичным источникам, что произошло с ручным списком reviewShape в первом кандидате Arc 51 и каким было независимое ревью.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/arc51-learning-audit.md#L28` — Публичный разбор обучения Arc 51: ревью-поток.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/arc51-learning-audit.md#L43` — Там же: хронология кандидатов и сохранение FAIL.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/arc51-learning-audit.md#L86` — Там же: вывод о первом кандидате.

### control-13

**Утверждение:** Итоговая уборка Arc 54 проверена только автором: независимые ревьюеры не назначались, а негативы первых проверок не сохранялись.

**Вопрос:** Проверьте по публичным источникам, кто проверял итоговую уборку Arc 54 и сохранились ли негативы первых проверок.

**Публичные источники:**

- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000054/arc.json#L13-L14` — Публичная запись Arc 54: критерий ISC-3.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#L24-L26` — Назначение независимого ревьюера: исходное состояние.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/result.json#L1-L24` — Первичный результат исходной проверки.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000008/assignment.json#L23-L26` — Назначение независимой финальной перепроверки.
- `git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000008/result.json#L1-L19` — Результат финальной перепроверки.

### control-14

**Утверждение:** Столбец Arc 48 в сравнительной карте — полный новый аудит всех 32 стабильных критериев.

**Вопрос:** Проверьте по публичным источникам, сколько стабильных критериев охватывает столбец Arc 48 в сравнительной карте и назван ли он полным новым аудитом.

**Публичные источники:**

- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L13` — Публичная сравнительная карта: раздел 1.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L51` — Там же: раздел 3.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L63-L64` — Там же: именованные строки раздела 4.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/session-audit-real-flow-review/comparison.md#L93` — Там же: примечание о столбце с полным новым аудитом.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:modules/semantic-result/index.mjs#L90-L93` — Публичный рендерер: каталог исторических и добавленных критериев.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:modules/semantic-result/index.mjs#L174` — Публичный рендерер: проверка полноты рубрики.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-30/arc48-comparison-report-independent-review.md#L31` — Независимый разбор: пункт 3 о шести новых критериях.
- `git:VanDalkvist/arc-loop-audit@86ef14c142d12739b1c48e79fa540f598ee20195:docs/research/2026-12-29/source-episode-triz.md#L49` — Публичный разбор источника: шесть новых предикатов.
