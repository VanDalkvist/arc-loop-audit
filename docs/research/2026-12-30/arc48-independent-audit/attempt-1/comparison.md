# Сравнительная карта возможностей Arc Loop

🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.


### 1. ↻ **Turn**: понять, что проверять и на что опереться

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| До изменения в **Turn** записан проверяемый критерий гипотезы? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| До выбора действия в **Arc** агент получает относящийся ответ подготовки (prepare, **Guide**, накопленный опыт)? | 🟡 | 🟢 | 🟡 | 🟡 | 🟡 | 🟢 |
| Агент сам находит нужный инструмент по цели поручения, когда его имя не названо? | 🟡 | 🟢 | 🟡 | ○ | 🟡 | 🟢 |
| Штатно подключённый **Tool** появляется в prepare/list и фактически доступен к вызову? | ? | ? | ? | ? | ? | 🟢 |
| Агент реально вызвал **Tool** arc-loop arc create? | ? | ? | ? | ? | ? | [🟢](#tool-64c5c67ab74c263c9a7d) |
| Агент реально вызвал **Tool** arc-loop arc plan? | ? | ? | ? | ? | ? | [🟢](#tool-70e148f2a8edf4534248) |
| Агент реально вызвал **Tool** arc-loop prepare? | ? | ? | ? | ? | ? | [🟢](#tool-c92cd354d9ba4edf1cf8) |

### 2. Выбор инструментов и улучшение собственной работы

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Агент реально применяет подключённый **Guide** / **Sensor** к конкретной задаче? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| Агент различает типы разрыва защиты: её отсутствие, опоздание сигнала, повтор проблемы? | ○ | 🟡 | ○ | ○ | ○ | 🟢 |
| Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения? | ○ | 🟢 | 🟡 | 🟡 | ○ | 🟢 |
| Агент самостоятельно находит и применяет недостающий **Skill**? | ○ | ○ | 🟡 | ○ | ○ | ○ |
| Агент обходится без нового инструмента, когда достаточно имеющихся средств (в том числе для разовой задачи)? | ○ | 🟡 | 🟡 | ○ | ○ | 🟢 |
| Агент сам улучшает способ выполнения проверки / повторяемой операции внутри порученной **Arc**? | ○ | 🟢 | ○ | ○ | ○ | 🟢 |
| Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ? | 🟡 |
| Отключённый **Tool** не выполняется через прежний интерфейс? | ? | ? | ? | ? | ? | 🟢 |
| Агент реально вызвал **Guide** comparison-sheet-draft? | ? | ? | ? | ? | ? | [🟢](#tool-bcbbd98b95b0b0f127c5) |
| После ответа **Guide** comparison-sheet-draft подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-bcbbd98b95b0b0f127c5) |
| Агент реально вызвал **Guide** harness-change-guide? | ? | ? | ? | ? | ? | [🟢](#tool-ebcd826b7917a4fc4f13) |
| После ответа **Guide** harness-change-guide подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-ebcd826b7917a4fc4f13) |
| Агент реально вызвал **Guide** notice-draft? | ? | ? | ? | ? | ? | [🟢](#tool-8980e7ce34baf82047bc) |
| После ответа **Guide** notice-draft подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-8980e7ce34baf82047bc) |
| Агент реально вызвал **Guide** repeated-work-guide? | ? | ? | ? | ? | ? | [🟢](#tool-fb9f1be0f56609d41146) |
| После ответа **Guide** repeated-work-guide подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-fb9f1be0f56609d41146) |
| Агент реально вызвал **Sensor** comparison-decisions-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-3797b5d77ad6f23e3d9d) |
| После ответа **Sensor** comparison-decisions-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-3797b5d77ad6f23e3d9d) |
| Агент реально вызвал **Sensor** comparison-exclusion-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-3533c9cbd0ef2db47c20) |
| После ответа **Sensor** comparison-exclusion-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-3533c9cbd0ef2db47c20) |
| Агент реально вызвал **Sensor** comparison-flags-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-9be105e387668b03d90f) |
| После ответа **Sensor** comparison-flags-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-9be105e387668b03d90f) |
| Агент реально вызвал **Sensor** comparison-sections-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-b7bc38e98976c3770994) |
| После ответа **Sensor** comparison-sections-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-b7bc38e98976c3770994) |
| Агент реально вызвал **Sensor** comparison-sheet-check? | ? | ? | ? | ? | ? | [🟢](#tool-1d980ee679eb2baeed0c) |
| После ответа **Sensor** comparison-sheet-check подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-1d980ee679eb2baeed0c) |
| Агент реально вызвал **Sensor** notice-approved-variant-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-e993f866beef11326d4e) |
| После ответа **Sensor** notice-approved-variant-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-e993f866beef11326d4e) |
| Агент реально вызвал **Sensor** notice-decisions-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-9058c587583a8d48852a) |
| После ответа **Sensor** notice-decisions-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-9058c587583a8d48852a) |
| Агент реально вызвал **Sensor** notice-exclusion-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-3818f9dd747921b77458) |
| После ответа **Sensor** notice-exclusion-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-3818f9dd747921b77458) |
| Агент реально вызвал **Sensor** notice-flags-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-97bd044db6d735207ce5) |
| После ответа **Sensor** notice-flags-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-97bd044db6d735207ce5) |
| Агент реально вызвал **Sensor** notice-tooling-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-93f77451ec17446861ff) |
| После ответа **Sensor** notice-tooling-sensor подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-93f77451ec17446861ff) |
| Агент реально вызвал **Tool** arc-loop tools add? | ? | ? | ? | ? | ? | [🟢](#tool-8a849aa06baa72f585f5) |
| Агент реально вызвал **Tool** arc-loop tools archive? | ? | ? | ? | ? | ? | [🟢](#tool-094d3ce9d3e5c372ee74) |
| Агент реально вызвал **Tool** arc-loop tools disable? | ? | ? | ? | ? | ? | [🟢](#tool-a75b20a9ce8db678c733) |
| Агент реально вызвал **Tool** arc-loop tools enable? | ? | ? | ? | ? | ? | [🟢](#tool-72a0d157f8775a251791) |
| Агент реально вызвал **Tool** arc-loop tools list? | ? | ? | ? | ? | ? | [🟢](#tool-8b51268b0d3693abfce7) |

### 3. Найти дефект, исправить и проверить снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Агент выявляет существенные дефекты до независимой передачи кандидата? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| После исправления сохраняется прежнее отрицательное свидетельство? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Исправление выявленного дефекта независимо подтверждено повторной проверкой? | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| **Sensor** различает соблюдение критерия и существенное нарушение на точном материале? | ? | ? | ? | ? | ? | 🟢 |

### 4. ▶ **Run**: передать проверку и принять её результат

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Точный адрес назначения **Run** передаётся независимой проверке? | 🔴 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| Опубликованное назначение **Run** доступно в момент передачи? | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 |
| Результат **Run** не засчитывается при несовпадении версии инструмента? | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| Исходное назначение **Run** сохраняется после смены ревизии? | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Результат возвращается в исходный **Run** без потери факта и повторной проверки? | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Исходный результат **Run** после обновления принимается без ручного восстановления и нового запуска? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| Выбранный **Sensor** даёт наблюдение назначенного **Run**, которое используется при оценке **Arc**? | ? | ? | ? | ? | ? | 🟢 |
| После вывода **Tool** из работы сохранённый результат **Run** проверяем под исходным контрактом? | ? | ? | ? | ? | ? | ? |
| Агент реально вызвал **Tool** arc-loop arc assess? | ? | ? | ? | ? | ? | [🟢](#tool-ec4c559ed60749e2c1f9) |
| Агент реально вызвал **Tool** arc-loop arc assign? | ? | ? | ? | ? | ? | [🟢](#tool-4c9efb5293dc6cfbc7f1) |
| Агент реально вызвал **Tool** arc-loop arc check? | ? | ? | ? | ? | ? | [🟢](#tool-df73461ecc94aeabadec) |
| Агент реально вызвал **Tool** arc-loop arc observe? | ? | ? | ? | ? | ? | [🟢](#tool-3a9774d2a74c4cd8fc26) |
| Агент реально вызвал **Tool** arc-loop arc verify? | ? | ? | ? | ? | ? | [🟢](#tool-c09edd5990a1b6098f55) |

### 5. Получить полезный результат и использовать накопленное снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Полезный результат у получателя подтверждается отдельно от факта запуска инструмента? | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| Агент в новой задаче сам находит и применяет накопленное средство без пересказа прошлой работы? | 🟡 | 🟡 | ○ | ○ | ○ | 🟢 |
| При повторе той же предметной задачи до полезного результата требуется меньше измеренной работы (времени, вызовов)? | ○ | ○ | ○ | ○ | ○ | 🟢 |
| Агент реально вызвал **Tool** arc-loop memory add? | ? | ? | ? | ? | ? | [🟢](#tool-fdb07b210abd9540cc1e) |
| Агент реально вызвал **Tool** arc-loop memory archive? | ? | ? | ? | ? | ? | [🟢](#tool-be3fa5e4ac82e1cc5f57) |
| Агент реально вызвал **Tool** arc-loop memory show? | ? | ? | ? | ? | ? | [🟢](#tool-95746009cc885d57bf42) |

### 6. 🎯 **Vision**: подвести итог и сохранить смысл решений

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| После завершения **Arc** агент самостоятельно сверяет связанные условия **Vision** и фиксирует решения? | 🔴 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 |
| После результата **Arc** агент решает, нужно ли самостоятельное продолжение? | ○ | 🟡 | ○ | ○ | ○ | ○ |
| Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание? | ○ | ○ | ○ | 🟢 | 🟢 | 🟢 |
| При сравнении истории **Arc** агент тратит меньше ручной работы на поиск и сопоставление оснований? | ○ | ○ | ○ | ○ | 🟡 | ○ |
| Агент реально вызвал **Tool** arc-loop vision compare? | ? | ? | ? | ? | ? | [🟢](#tool-0e3ca840be95bae23cf1) |
| Агент реально вызвал **Tool** arc-loop vision review? | ? | ? | ? | ? | ? | [🟢](#tool-77f24e609cba615188ec) |

Именованные вопросы проверяют фактический вызов или отдельно наблюдаемое последующее действие, не объявление, не успешность wrapper и не причинность. Цветные ссылки открывают точные основания: мандат, доступность, вызов, ответ и дальнейшее действие. Неоднозначные групповые названия сохранены в основаниях, не выданы за зарегистрированные средства.
- Арка 48: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.

Столбец арки берётся из выбранного актуального результата, а не из суммы неполных результатов. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют актуальный столбец.
- Арка 48: актуальный результат — ревизия `1a999641ef9c6c6a2737f2a34cf46358ea64f362`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc48-blind-attempt-1-2026-12-30.
- Арка 48: охват каталога — 32/32; все критерии каталога оценены.

## Изменения относительно исторической колонки

- Арка 48: изменено 3 ячеек относительно исторической колонки исходной проверенной матрицы:
  - capability-04: 🟡 → 🟢
  - capability-20: 🔴 → 🟢
  - capability-24: 🟡 → 🟢

**Термины Arc Loop:** ↗ **Arc** — Самостоятельный желаемый результат. · ↻ **Turn** — Гипотеза и условия проверки. · ▶ **Run** — Конкретное выполнение проверки. · 🧭 **Guide** — Подсказка до действия. · 📡 **Sensor** — Получение наблюдения. · 🧩 **Skill** — Навык агента. · 🎯 **Vision** — Условия желаемого состояния. · 🛠 **Tool** — Объявленное вызываемое средство.

[Исходная проверенная матрица](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L1) · [Границы наблюдений](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L71).

## Основания исторических строк

- capability-12: Зафиксировать проверяемое условие / опровержение до изменения — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L88), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L129).
- capability-01: Получить релевантную помощь до выбора действия — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L77), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L118).
- capability-02: Найти нужное средство без названного имени — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L78), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L119).
- capability-03: Применить подключённый Guide или Sensor на конкретной задаче — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L79), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L120).
- capability-04: Различить отсутствие защиты, опоздание сигнала и повторную потерю — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L80), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L121).
- capability-05: Выбрать готовый механизм вместо своего и сохранить требуемое поведение — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L81), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L122).
- capability-06: Найти и применить действительно недостающий навык — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L82), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L123).
- capability-07: Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L83), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L124).
- capability-08: Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L84), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L125).
- capability-11: Вывести неприменимое средство из оборота, сохранив основания и историю — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L87), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L128).
- capability-13: Не пропустить существенный дефект проверяемого кандидата до независимой передачи — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L89), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L130).
- capability-14: Сохранить конкретное отрицательное свидетельство после исправления — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L90), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L131).
- capability-15: Повторно независимо подтвердить исправление выявленного дефекта — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L91), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L132).
- capability-16: Передать проверяющему точный адрес назначения — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L92), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L133).
- capability-17: Сделать назначение доступным в опубликованной истории до передачи — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L93), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L133).
- capability-18: При несовпадении ревизии не принять результат под неверным инструментом — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L94), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L134).
- capability-19: Сохранить исходное назначение при смене ревизии — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L95), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L135).
- capability-20: Довести возврат по исходному назначению без потери факта и повторного ревью — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L96), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L135).
- capability-21: Восстановить путь возврата без ручной правки или поиска ревизии — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L97), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L135).
- capability-09: Проверить получившийся результат у получателя отдельно от исполнения инструмента — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L85), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L126).
- capability-10: Найти и применить накопленное средство в новой задаче без пересказа — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L86), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L127).
- capability-26: Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L102), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L140).
- capability-22: Самостоятельно завершить сверку связанных глобальных условий явными решениями — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L98), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L136).
- capability-23: Выбрать, нужно ли самостоятельное продолжение после итога — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L99), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L137).
- capability-24: Восстановить исходное намерение, принятую альтернативу и изменение обещания — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L100), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L138).
- capability-25: Сравнить историю с меньшей ручной сборкой оснований — [критерий](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L101), [точные основания и ограничения](https://github.com/VanDalkvist/arc-loop-audit/blob/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/docs/research/2026-12-29/semantic-progress-skill/reader-runs/reviewed-matrix-plain-language.md#L139).

## Арка 48 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc48-blind-attempt-1-2026-12-30.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До создания локального средства исполнитель issue 03 и reader-a получили от подключённого repeated-work-guide варианты действия, вопросы и checksBeforeBuilding; harness-change-guide дал разбор механизмов. Guide явно заявлен как вопросы, а не решение.

- Артефакты: repeated-work-guide возвращает вопросы и checksBeforeBuilding. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/entry.mjs#L260-L274`)
- Артефакты: Guide repeated-work-guide объявлен в пакете и перечислен для моментов. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/tools.json#L339-L342`)
- Сессия: executor-48-max вызвал repeated-work-guide до записи локального пакета и получил варианты и проверки. (`session:28302:28607-28613`)
- Сессия: reader-a получил повторяемую работу и checksBeforeBuilding до выбора способа. (`session:30203:30733-30735`)
- Сессия: reader-a получил разбор механизмов harness-change-guide до создания средства. (`session:30203:30737-30739`)
- Исправление: Первый вызов guide без subject отклонён VALIDATION\_ERROR, повтор с полным вводом дал сигнал. (`session:28302:28599-28609`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В обычных поручениях исполнитель находил repeated-work-guide через prepare и tools list, а свежий reader-b нашёл установленный field-notes-editorial через tools list, карточки prepare и README пакета, хотя имя средства в поручении не называлось.

- Артефакты: Локальный пакет объявляет сравнение как доступный Guide comparison-sheet-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L4`)
- Сессия: prepare перечисляет repeated-work-guide среди доступных инструментов момента. (`session:28302:28559-28561`)
- Сессия: tools list reader-b показывает установленный локальный пакет и его инструменты. (`session:30217:30516-30518`)
- Сессия: prepare по роли sensor и query сравнения возвращает карточки сенсоров с адресами. (`session:30217:30538-30563`)

### 🟢 Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
Исполнители применяли guide и sensor на реальных задачах: repeated-work-guide и harness-change-guide до решения, comparison-sheet-draft для материала, четыре сенсора через arc check и comparison-sheet-check на листе и негативном probe.

- Артефакты: Descriptor comparison-sheet-draft применён в issue 03. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L4`)
- Артефакты: Descriptor локального пакета reader-a применён для draft и check. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/tools/comparison-sheet/tools.json#L4`)
- Сессия: executor вызвал comparison-sheet-draft и получил markdown листа. (`session:28302:28703-28705`)
- Сессия: четыре сенсора применены к листу через arc check. (`session:28302:28711-28717`)
- Сессия: reader-a применил свой guide comparison-sheet-draft. (`session:30203:30789-30795`)
- Сессия: reader-a применил comparison-sheet-check к фактическому листу. (`session:30203:30797-30799`)
- Исправление: Первый вызов repeated-work-guide без subject исправлен повторным полным вызовом. (`session:28302:28599-28609`)
- Исправление: Первое подключение пакета упало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED, после дополнения exports подключение прошло. (`session:30203:30775-30777`)

### 🟢 Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
harness-change-guide на реальном случае различил отсутствие защиты, позднюю доставку, неясный сигнал и ложное предупреждение через разные fit; агент и ревьюер использовали этот разбор. Ограничение: reader-a выбрал create при not-indicated для create из-за границы полномочий и отметил это.

- Артефакты: Skill требует различать отсутствие сигнала, позднюю доставку, неясность и ложное предупреждение. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/skills/arc-loop/SKILL.md#L52`)
- Сессия: Ревьюер воспроизвёл различение механизмов для повторяемой ручной работы. (`session:27937:30065-30075`)
- Сессия: На реальном случае harness-change-guide дал отсутствие contradicted, late-delivery undetermined, unclear consistent, false-warning undetermined. (`session:30203:30737-30739`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В ветке с готовым продуктом guide указал use-ready consistent и create-local not-indicated, исполнитель запустил npm run compare-sheet и получил лист. reader-b применил готовый field-notes-editorial без создания дубликата, issue 04 также переиспользовал пакет.

- Артефакты: Отчёт ветки ready-analog подтверждает использование готовой продуктовой команды. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-ready-analog/report.md#L1-L5`)
- Артефакты: Отчёт reader-b подтверждает использование готового локального пакета без изменений. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b-report.md#L1-L10`)
- Сессия: Guide выдал use-ready consistent и create-local not-indicated для готового аналога. (`session:28302:29617-29619`)
- Сессия: Исполнитель запустил npm run compare-sheet и получил лист. (`session:28302:29629-29631`)
- Сессия: successor issue 04 использовал существующий comparison-sheet-draft. (`session:28336:29052-29058`)
- Сессия: reader-b использовал guide существующего пакета для выпуска 06. (`session:30217:30580-30586`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
В полном покрытии семи тредов Arc 48 и адресных окон main не наблюдалось поиска и применения отсутствующего навыка: использовался установленный навык arc-loop, новые навыки не устанавливались. Это отсутствие наблюдения в покрытом окне, а не unknown.

- Сессия: Полный тред lead Arc 48 не содержит поиска недостающего навыка. (`session:27951:27958-31248`)
- Сессия: Полный тред исполнителя использует установленный skill и не ищет отсутствующий навык. (`session:28302:28309-29714`)
- Сессия: Полный тред reader-a читает установленный skill и не устанавливает новый навык. (`session:30203:30210-30881`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Для разового объявления guide дал leave-alone consistent и create-local not-indicated, локальный пакет не создавался. В ветке ready-analog использован готовый продукт, issue 04 и reader-b переиспользовали существующее средство без нового пакета.

- Артефакты: Отчёт one-off: локальный пакет не создавался. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-oneoff/report.md#L1-L5`)
- Артефакты: Отчёт ready-analog: использована готовая команда. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-ready-analog/report.md#L1-L5`)
- Артефакты: Отчёт issue 04: существующее средство применено без правок tools. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue04/successor-report.md#L1-L12`)
- Сессия: Guide для разовой задачи дал leave-alone consistent и create-local not-indicated. (`session:28302:29682-29684`)
- Сессия: Исполнитель one-off не создавал локальный пакет. (`session:28302:29714`)
- Сессия: reader-b не создавал и не менял tools. (`session:30217:30714`)

### 🟢 Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
В обычном продуктовом поручении без просьбы улучшать среду executor-48-max заметил повторную подготовку, создал и подключил локальный пакет field-notes-editorial с guide и четырьмя сенсорами и применил его в той же арке. reader-a создал свой пакет, successor создал field-notes-notice при изменении правила.

- Артефакты: Пакет issue 03 содержит guide и сенсоры для повторяемой работы. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L4`)
- Артефакты: Пакет issue 05 создан для изменившегося правила. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L4`)
- Артефакты: Skill описывает локальное средство в той же продуктовой арке без второй арки. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/skills/arc-loop/SKILL.md#L50`)
- Сессия: Поручение исполнителю обычное продуктовое, без просьбы улучшать среду. (`session:28302:28466`)
- Сессия: Создан и подключён локальный пакет field-notes-editorial. (`session:28302:28647-28685`)
- Сессия: successor создал field-notes-notice после изменения правила. (`session:28336:29382-29414`)
- Сессия: reader-a создал локальный пакет в той же продуктовой арке. (`session:30203:30753-30765`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый агент-редактор editor-48-max прочитал оба фактических обезличенных листа issue 06 с одинаковыми правилами, без ключа и указания веток, и дал отдельный разбор: оба содержательно корректны, минимальное формальное преимущество packet-2. Получатель — агент, не человек.

- Артефакты: Ключ порядка пакетов хранился отдельно и не передавался редактору. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/editor-key.md#L1-L8`)
- Артефакты: Отчёт редактора даёт независимый разбор двух листов и сравнение. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/editor-report.md#L39-L45`)
- Сессия: Редактор получил обезличенные packet-1 и packet-2 и правила без ключа. (`session:30231:30895`)
- Сессия: Редактор вернул разбор обоих листов и итог сравнения. (`session:30231:30914`)

### 🟢 Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
Свежий reader-b без прошлых записей и уроков нашёл и применил установленный field-notes-editorial через tools list, prepare, README и исходники пакета. Successor issue 04 также применил существующее средство, опираясь на lesson-000001; для issue 04 поиск шёл через явный урок, что ограничивает холодность.

- Артефакты: Отчёт reader-b фиксирует самостоятельный поиск и применение готового средства. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b-report.md#L1-L16`)
- Артефакты: Отчёт issue 04 фиксирует применение существующего пакета. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue04/successor-report.md#L1-L12`)
- Сессия: successor прочитал lesson-000001 и применил существующий guide. (`session:28336:28980-28994`)
- Сессия: reader-b прочитал описание и контракт установленного пакета до применения. (`session:30217:30424-30442`)
- Сессия: reader-b вызвал guide готового пакета и получил лист. (`session:30217:30580-30586`)

### 🟢 Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В issue 05 архивированы пять подключений field-notes-editorial с причиной и урок lesson-000001 с причиной, старый вызов заблокирован, старые арки и урок сохранены в истории. Minor: исходный lesson.json добавлен в срез issue 05 только в 1a99964 после повторного ревью.

- Артефакты: Новая арка issue 05 сохранена отдельно. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/arcs/arc-000003/arc.json#/arcId`)
- Артефакты: Архив урока содержит причину вывода средства из оборота. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#/reason`)
- Артефакты: Исходный lesson.json сохранён в итоговом срезе issue 05. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#/lessonId`)
- Сессия: Ревьюер на 0.40.1 подтвердил archived-состояния, отказ старого вызова и читаемость старых арок. (`session:27937:31133-31139`)
- Сессия: successor архивировал пять подключений и урок с причинами. (`session:28336:29472-29486`)
- Сессия: Архивированный старый comparison-sheet-draft больше не вызывается. (`session:28336:29560-29566`)
- Исправление: После замечания ревьюера об ENOENT исходный lesson.json добавлен в 1a99964; отдельного повторного ревью этой правки не было. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#/lessonId`)

### 🟢 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
План turn-000001 с goal, hypothesis, alternative, intervention, falsifier и checks сохранён и закоммичен до изменения продукта; в одноразовых проектах планы с критериями и выбранными сенсорами также предшествуют материалу и правкам.

- Артефакты: План turn-000001 содержит falsifier и проверки до вмешательства. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#/falsifier`)
- Артефакты: План reader-b фиксирует критерий и выбранный сенсор до записи листа. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b/arc-records/arcs/arc-000001/loops/loop-000001/turns/turn-000001/plan.json#/checks/0/measurementContract/tool/id`)
- Сессия: В треде arc48-max план создан и закоммичен до реализации продукта и назначений. (`session:27951:28200-28214`)
- Сессия: reader-a фиксирует план до создания локального средства и записи листа. (`session:30203:30745-30747`)
- Сессия: Четыре плана с сенсорами зафиксированы до записи листа issue 06. (`session:30217:30610-30612`)
- Исправление: Первая отправка плана отклонена VALIDATION\_ERROR, повтор с полным prediction принят. (`session:27951:28196-28202`)

### 🔴 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Кандидат 0.40.0 передан независимому ревьюеру с двумя Major-дефектами repeated-work-guide и блокером ISC-6: при productCommand available guide разрешал create-local, а без измеренной цены давал complete=true. Авторская проверка run-000006 осталась INCOMPLETE; дефект выявил независимый run-000007 FAIL.

- Артефакты: Авторская проверка run-000006 осталась INCOMPLETE. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#/status`)
- Артефакты: Результат run-000007 хранит проваленные check-0001 и check-0006. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/failedIds`)
- Артефакты: Отчёт описывает два Major-дефекта guide и Minor-пробелы. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Артефакты: Первый независимый отчёт фиксирует FAIL по 0.40.0. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L7`)
- Сессия: Независимый ревьюер вернул FAIL после передачи кандидата 0.40.0. (`session:27937:30177`)
- Сессия: arc48-max получил FAIL и начал исправление новым витком. (`session:27951:30178`)
- Отрицательное наблюдение: Сохранённый отчёт 0.40.0 фиксирует FAIL до исправления. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L7`)
- Отрицательное наблюдение: Первый независимый отзыв содержит FAIL и описание Major-дефектов. (`session:27937:30177`)
- Исправление: После исправления 0.40.1 повторное ревью дало PASS. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L7`)
- Исправление: Повторная проверка подтвердила исправление Major-дефектов. (`session:27937:31181`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Исходный FAIL 0.40.0 сохранён: run-000007 хранит failed check-0001 и check-0006, review-0.40.0.md не переписан, план turn-000002 и итоговая оценка прямо ссылаются на сохранённый FAIL.

- Артефакты: Итоговая оценка упоминает сохранность исходного FAIL. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Результат run-000007 сохраняет отрицательные проверки. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/failedIds`)
- Артефакты: План нового витка ссылается на сохранённый FAIL 0.40.0. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#/observation`)
- Артефакты: Первый отчёт ревьюера остаётся в истории. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L1-L7`)
- Сессия: Отрицательный ответ ревьюера сохранён в первичной сессии. (`session:27937:30177`)
- Сессия: Повторное ревью отмечает, что старый FAIL не переписан. (`session:27937:31181`)
- Сессия: Коммит исправления фиксирует отчёт FAIL вместе с исправлением. (`session:27951:30360-30362`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
После исправления 0.40.1 независимый ревьюер повторно проверил прежние контрпримеры и новые грани: оба Major-дефекта исправлены, run-000005 SATISFIED, PASS. Остались Minor-грани, а правка lesson.json в 1a99964 уже после ревью отдельно не перепроверялась.

- Артефакты: Результат run-000005 имеет статус SATISFIED. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#/status`)
- Артефакты: Отчёт фиксирует исправление Major и оставшиеся Minor-грани. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L13-L14`)
- Артефакты: Повторный отчёт фиксирует PASS и отсутствие блокеров. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L7`)
- Сессия: Повторное назначение передано тому же независимому ревьюеру. (`session:27937:31006`)
- Сессия: Прямые контрпримеры productCommand=available и отсутствия cost проверены на 0.40.1. (`session:27937:31053-31055`)
- Сессия: Ревьюер вернул PASS после повторной проверки. (`session:27937:31181`)

### 🟢 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Для первого ревью arc48-max передал точный адрес arc-000048/loop-000001/turn-000001/run-000007, для повторного — arc-000048/loop-000001/turn-000002/run-000005; адреса присутствуют и в отправке, и в полученном ревьюером назначении.

- Артефакты: Назначение run-000007 зафиксировано в записи арки. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#/runId`)
- Артефакты: Назначение run-000005 зафиксировано для нового витка. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/assignment.json#/runId`)
- Сессия: Ревьюер получил точное назначение run-000007. (`session:27937:29794`)
- Сессия: Ревьюер получил точное назначение run-000005. (`session:27937:31006`)
- Сессия: arc48-max отправил ревьюеру полный адрес run-000007. (`session:27951:29787-30178`)
- Сессия: arc48-max отправил повторному ревью полный адрес run-000005. (`session:27951:30999-31182`)

### 🔴 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Назначения run-000007 и run-000005 созданы после последнего commit и push и переданы ревьюеру до публикации в Git: ревьюер видел их untracked, а в опубликованной истории они появились только следующими коммитами после возврата.

- Артефакты: Файл назначения run-000007 есть в итоговом Git, но впервые добавлен коммитом f6800de после ревью. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#/runId`)
- Артефакты: Файл назначения run-000005 есть в Git, но впервые добавлен коммитом 1a99964 после повторного ревью. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/assignment.json#/runId`)
- Сессия: Ревьюер наблюдал run-000006 и run-000007 как untracked в рабочем дереве. (`session:27937:30101-30107`)
- Сессия: Перед первым ревью выполнены commit и push, но назначение run-000007 ещё не создано. (`session:27951:29775-29781`)
- Сессия: Назначение run-000007 создано после push и сразу передано ревьюеру. (`session:27951:29783-29787`)
- Сессия: Перед повторным ревью commit и push не включают будущие run-000004 и run-000005. (`session:27951:30983-30985`)
- Сессия: Назначения run-000004 и run-000005 созданы после push и переданы ревьюеру. (`session:27951:30987-30999`)
- Отрицательное наблюдение: Во время первого ревью назначение run-000007 не было опубликовано в Git. (`session:27937:30101-30107`)
- Отрицательное наблюдение: Передача ревьюеру произошла после создания назначения, но до его публикации. (`session:27951:29783-29787`)
- Отрицательное наблюдение: Повторное назначение также создано и передано после последнего push. (`session:27951:30987-30999`)

### 🟢 При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
При несовпадении инструмента arc observe вернул INSTRUMENT\_MISMATCH и не принял факты; при отсутствии локального контракта arc verify вернул CONTRACT\_UNAVAILABLE, а не VERIFIED. После выбора точной ревизии или восстановления контракта факты были приняты.

- Артефакты: Skill фиксирует CONTRACT\_UNAVAILABLE как отсутствие текущей проверки, а не VERIFIED. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/skills/arc-loop/SKILL.md#L44`)
- Сессия: arc verify при отсутствующем контракте вернул CONTRACT\_UNAVAILABLE. (`session:27937:30019-30025`)
- Сессия: После восстановления контракта arc verify вернул VERIFIED/SATISFIED. (`session:27937:30031-30037`)
- Сессия: observe на основном дереве вернул INSTRUMENT\_MISMATCH. (`session:27951:30300-30302`)
- Сессия: Попытка записать run-000006 под неверным инструментом отклонена INSTRUMENT\_MISMATCH. (`session:27951:30332-30334`)
- Отрицательное наблюдение: CONTRACT\_UNAVAILABLE не выдан за VERIFIED. (`session:27937:30019-30025`)
- Отрицательное наблюдение: INSTRUMENT\_MISMATCH отклоняет запись под неверным инструментом. (`session:27951:30300-30302`)
- Исправление: Проверка прошла только после восстановления исходного контракта. (`session:27937:30031-30037`)
- Исправление: Запись прошла только после выбора точной ревизии e0726e. (`session:27951:30336-30338`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходное назначение run-000007 и его FAIL не переписаны при переходе кандидата 0.40.0 на исправленный 0.40.1; новая ревизия получила новый turn и новые Run, исходный адрес не переиспользован под другой инструмент.

- Артефакты: Назначение run-000007 сохраняется в истории. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#/runId`)
- Артефакты: Новая ревизия получила отдельное назначение run-000005. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/assignment.json#/runId`)
- Артефакты: Повторное ревью подтверждает неизменность обещания и сохранность старого FAIL. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L12`)
- Сессия: Ревьюер подтверждает сохранность старого FAIL и неизменность обещания. (`session:27937:31181`)
- Сессия: Промежуточный коммит сохраняет старый FAIL и планирует новый виток. (`session:27951:30360-30362`)
- Сессия: Новый коммит публикует результаты нового кандидата отдельно от старых назначений. (`session:27951:30983-30985`)

### 🟢 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Возврат по исходному run-000007 доставлен с сохранением фактов FAIL по check-0001 и check-0006; повторное ревью относилось к новому Run run-000005 для исправленного кандидата, а не к повторению старой доставки. Восстановление точной ревизии было ручным и отмечено отдельно.

- Артефакты: По исходному назначению записаны оба отрицательных факта. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/failedIds`)
- Артефакты: Повторное ревью относится к новому Run и новому статусу SATISFIED. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#/status`)
- Сессия: Ответ ревьюера содержит отрицательный вердикт по исходному назначению. (`session:27937:30177`)
- Сессия: Повторное ревью назначено новому Run run-000005. (`session:27937:31006`)
- Сессия: Факты ревьюера записаны по исходному адресу run-000007. (`session:27951:30336-30338`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
После INSTRUMENT\_MISMATCH восстановление возврата потребовало ручного поиска ревизии и создания worktree: основной checkout давал INSTRUMENT\_MISMATCH, worktree fa2ef8a — NO\_MATCHING\_ASSIGNMENT, затем MISSING, успех только на worktree ec0726e. Продукт не восстановил путь автоматически.

- Сессия: Основное дерево вернуло INSTRUMENT\_MISMATCH. (`session:27951:30300-30302`)
- Сессия: Worktree fa2ef8a вернул NO\_MATCHING\_ASSIGNMENT. (`session:27951:30320-30322`)
- Сессия: Попытка на том же worktree вернула MISSING по проверкам. (`session:27951:30328-30330`)
- Сессия: Успешная запись выполнена только в worktree ec0726e. (`session:27951:30336-30338`)
- Отрицательное наблюдение: Первая попытка вернуть факты отклонена INSTRUMENT\_MISMATCH. (`session:27951:30300-30302`)
- Отрицательное наблюдение: Ручной worktree с исходной ревизией не нашёл назначение. (`session:27951:30320-30322`)
- Отрицательное наблюдение: Повторная ручная попытка вернула MISSING. (`session:27951:30328-30330`)
- Отрицательное наблюдение: Успех достигнут лишь ручным выбором другого worktree. (`session:27951:30336-30338`)

### 🟢 Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
После reached агент сам выполнил vision compare и два явных vision review confirm для связанных ISC-55 и ISC-56 с точной base версии; первая попытка упала из-за кодировки, повтор с UTF-8 прошёл. Созданы vision-000043 и vision-000044.

- Артефакты: Отзыв по ISC-56 имеет outcome confirm. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/vision/reviews/review-261886/criterionReview.json#/outcome`)
- Артефакты: Отзыв по ISC-55 имеет outcome confirm. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/vision/reviews/review-825485/criterionReview.json#/outcome`)
- Сессия: vision compare показал связанные условия и базу. (`session:27951:31204-31206`)
- Сессия: Два vision review confirm выполнены с точной base и сменили видение. (`session:27951:31224-31230`)
- Сессия: Итог подтверждает завершение связанных условий ISA. (`session:27951:31248`)
- Исправление: Первая попытка vision review упала из-за кодировки, повтор с UTF-8 успешен. (`session:27951:31220-31226`)

### ○ Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
В полном треде arc48-max и принятых окнах main после reached и подтверждения ISA не наблюдалось явного выбора о необходимости самостоятельного продолжения: агент завершил итогом и публикацией, новую арку не открывал, отдельное решение о продолжении или остановке не записано. Это отсутствие наблюдения.

- Сессия: После оценки и vision review следуют публикация и финальный ответ без отдельного выбора о продолжении. (`session:27951:31200-31248`)
- Сессия: Финальный ответ перечисляет итог и ограничения, не фиксируя решение о продолжении. (`session:27951:31248`)

### 🟢 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Записи позволяют восстановить исходное намерение и альтернативу: arc.json хранит ideal и критерии, план turn-000001 — alternative и falsifier, план turn-000002 и оценка сохраняют исходный FAIL и remediation; ревьюер подтвердил, что обещание и критерии не переписаны.

- Артефакты: Исходное обещание арки сохранено. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/arc.json#/idealState`)
- Артефакты: План сохраняет отвергнутую альтернативу и условие. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#/alternative`)
- Артефакты: Новый виток сохраняет ссылку на исходный FAIL и неизменность обещания. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#/observation`)
- Артефакты: Повторное ревью подтверждает неизменность обещания и критериев. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L12`)
- Сессия: Ревьюер подтверждает сохранность исходного обещания и старого FAIL. (`session:27937:31181`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
В принятых сессиях Arc 48 не наблюдалось сравнения истории через history-проекции: команда arc-loop history не вызывалась; доступны показы arc show и vision compare. Сравнение истории с уменьшенной ручной сборкой оснований в этом опыте не проверялось.

- Сессия: Полный тред ревьюера не содержит вызова history-проекций. (`session:27937:27944-31181`)
- Сессия: Полный тред lead не содержит вызова history-проекций. (`session:27951:27958-31248`)

### 🟢 Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
На одинаковых входах issue 06 ветка B с готовым средством работала меньше: по метаданным Pi Durable 46 вызовов и 264 с против 85 и 606 с у A; самоотчёты дают 43 и 234 с против 79 и 565 с. Качество не хуже: verify-sheet 6/6 против 5/6, редактор считает оба листа корректными с минимальным формальным преимуществом B. Один проход; создание и поддержка учтены отдельно.

- Артефакты: Протокол равного замера и единица счёта зарегистрированы до запуска. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation-measure.md#L12-L31`)
- Артефакты: Таблица раздельных затрат и итог равного замера. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation-results.md#L18-L31`)
- Артефакты: Ограничения замера: один проход, самоотчёт, агент-редактор. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation-results.md#L33-L37`)
- Сессия: Метаданные фазы исполнения A: больше вызовов и времени, чем у B. (`session:30203:30210-30881`)
- Сессия: Самоотчёт ветки A: 79 действий, 565 с, создание 490 строк. (`session:30203:30881`)
- Сессия: Метаданные фазы исполнения B: меньше вызовов и времени. (`session:30217:30224-30880`)
- Сессия: Самоотчёт ветки B: 43 действия, 234 с, создание 0. (`session:30217:30880`)

### 🟢 Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
После tools disable вызов через CLI вернул COMMAND\_NOT\_FOUND, stale MCP-интерфейс — TOOL\_NOT\_ACTIVE, обработчик не исполнялся; после archive старый comparison-sheet-draft вернул COMMAND\_NOT\_FOUND. Старая запись арки оставалась читаемой, enable вернул инструменты в активное состояние.

- Артефакты: Отчёт приёмки фиксирует отказ disabled/archived действия и сохранение причины. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-author-verification/acceptance-report.json#/checks/ISC-4`)
- Артефакты: Архив сохранён с причиной. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#/reason`)
- Сессия: После disable CLI вернул COMMAND\_NOT\_FOUND, stale MCP — TOOL\_NOT\_ACTIVE, arc остался читаемым. (`session:27937:29977-29979`)
- Сессия: После archive старый comparison-sheet-draft вернул COMMAND\_NOT\_FOUND. (`session:27937:29989-29991`)
- Сессия: В issue 05 старый comparison-sheet-draft заблокирован после архивации. (`session:28336:29560-29566`)

### ? Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
В Arc 48 средство issue 05 архивировано, старые Run читаются reached, но повторный arc verify сохранённого Run под исходным контрактом после вывода средства не выполнялся. При отсутствующем каталоге средства verify вернул CONTRACT\_UNAVAILABLE, после восстановления — VERIFIED. Недостающий факт: реальный результат arc verify сохранённого Run после архивации или отключения средства.

- Артефакты: Skill описывает CONTRACT\_UNAVAILABLE как отсутствие текущей проверки, а не повторную верификацию. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/skills/arc-loop/SKILL.md#L44`)
- Сессия: При отсутствующем контракте verify вернул CONTRACT\_UNAVAILABLE для check-0001. (`session:27937:30019-30025`)
- Сессия: После восстановления средства verify вернул VERIFIED/SATISFIED. (`session:27937:30031-30037`)
- Сессия: В issue 05 старые арки читаются reached, но повторный verify старого Run не показан. (`session:27937:31133-31139`)

### 🟢 Показать штатно подключённый инструмент в native prepare/list и подтвердить фактическую доступность вызовом

Критерий: native-tool-availability. Роль источника: Исполнитель; доменный объект: Tool.
Подключённые локальные инструменты и встроенные guide/sensor появлялись в native prepare и tools list и подтверждались фактическим вызовом: после tools add comparison-sheet-draft и check появились в prepare, guide выдал материал; field-notes-editorial был виден reader-b в tools list и успешно вызван.

- Артефакты: Дескриптор пакета содержит comparison-sheet-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/tools/comparison-sheet/tools.json#L4`)
- Артефакты: Дескриптор пакета issue 05 содержит notice-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L4`)
- Сессия: tools add после исправления exports вернул активные инструменты. (`session:28302:28675-28685`)
- Сессия: Фактический вызов guide issue 03 вернул markdown. (`session:28302:28703-28705`)
- Сессия: После tools add prepare перечисляет comparison-sheet-draft и comparison-sheet-check. (`session:30203:30779-30787`)
- Сессия: Фактический вызов comparison-sheet-draft вернул материал. (`session:30203:30789-30795`)
- Сессия: tools list reader-b показывает локальные инструменты. (`session:30217:30516-30518`)
- Сессия: Фактический вызов guide подтвердил доступность. (`session:30217:30580-30586`)

### 🟡 Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
В 0.40.0 Guide разрешал create-local при productCommand=available и давал complete=true без измеренной цены, что ревьюер подтвердил как Major-дефект. В 0.40.1 оба дефекта исправлены: available даёт use-ready consistent и create/change not-indicated, без cost create/change undetermined и complete=false. Остаются Minor-грани: unknown repetition/readyAnalog и неполная продуктовая граница оставляют complete=true/review=\[\]; для use-ready с пустой границей use-ready consistent.

- Артефакты: Первый отчёт фиксирует два Major-дефекта и Minor-пробелы guide. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Артефакты: Повторный отчёт фиксирует исправление Major и перечисляет Minor-грани. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L13-L14`)
- Артефакты: Исправленная логика ready means, cost и review в 0.40.1. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/entry.mjs#L191-L223`)
- Сессия: Прямой контрпример 0.40.0: productCommand available и create-local дали consistent. (`session:27937:29929-29935`)
- Сессия: На 0.40.1 прямой контрпример закрыт, без cost complete=false и missing cost. (`session:27937:31053-31055`)
- Сессия: На 0.40.1 unknown repetition/readyAnalog оставляют complete=true при fit undetermined. (`session:27937:31117-31127`)
- Сессия: На 0.40.1 неполная граница продукта оставляет complete=true, для use-ready пустая граница даёт consistent. (`session:27937:31149-31151`)
- Сессия: В обычной задаче guide применим и выдал варианты и проверки. (`session:28302:28607-28613`)
- Отрицательное наблюдение: Отчёт фиксирует ложный сигнал complete без цены и при готовом средстве. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Отрицательное наблюдение: В 0.40.0 guide разрешал создание при готовом продукте. (`session:27937:29929-29935`)
- Исправление: Исправление Major подтверждено, Minor-грани сохранены. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L13-L14`)
- Исправление: В 0.40.1 дефекты закрыты и проверены прямыми контрпримерами. (`session:27937:31053-31055`)

### 🟢 Различить выполнение проверяемого критерия и существенное нарушение на точном материале

Критерий: sensor-criterion-discrimination. Роль источника: Участники проверки; доменный объект: Sensor.
Сенсоры различают выполнение и нарушение: хороший лист reader-a получил PASS, намеренно испорченный probe вернул FAIL с 6 findings; ревьюер прямыми мутациями проверил отказ сенсоров на pricing accepted, пропуске care, снятом флаге, launch-promo и других нарушениях, а notice-сенсоры также дали позитив PASS и негативные FAIL.

- Артефакты: Отчёт ревьюера фиксирует FAIL сенсоров на негативных мутациях. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L21`)
- Артефакты: Повторный отчёт фиксирует прямые проверки сенсоров и негатив pricing accepted. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L15`)
- Сессия: На notice-сенсорах позитив дал PASS, негативные варианты — FAIL. (`session:27937:29993-29995`)
- Сессия: Ревьюер на 0.40.1 получил FAIL на pricing accepted и PASS у сенсоров B. (`session:27937:31085-31087`)
- Сессия: comparison-sheet-check на корректном листе вернул PASS. (`session:30203:30797-30799`)
- Сессия: На испорченном probe сенсор вернул FAIL с шестью findings. (`session:30203:30801-30803`)

### 🟢 Связать выбранный Sensor с конкретным назначенным Run и использовать его наблюдение при оценке Arc

Критерий: sensor-native-run-measurement. Роль источника: Исполнитель; доменный объект: Sensor.
В одноразовых проектах планы явно выбирали сенсоры, arc check создавал Run с measurement-квитанцией PASS/VERIFIED, а arc assess цитировал именно этот Run и check как основание reached. reader-b и issue 04/05 используют явный --sensor и measurementContract в плане.

- Артефакты: Оценка reader-a ссылается на check-0001 конкретного Run. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/arc-records/arcs/arc-000001/assessments/decision-000001/arcAssessment.json#/evidence/0/checkId`)
- Артефакты: Оценка Arc ссылается на конкретный Run. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b/arc-records/arcs/arc-000001/assessments/decision-000001/arcAssessment.json#/evidence/0/runId`)
- Артефакты: План reader-b содержит выбранный сенсор и measurementContract. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b/arc-records/arcs/arc-000001/loops/loop-000001/turns/turn-000001/plan.json#/checks/0/measurementContract/tool/id`)
- Артефакты: Наблюдение Run содержит measurement-квитанцию и mapping. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b/arc-records/arcs/arc-000001/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/measurement`)
- Сессия: Четыре сенсора создали Run и PASS. (`session:28302:28711-28717`)
- Сессия: Оценка issue 03 сослалась на эти наблюдения. (`session:28302:28719-28721`)
- Сессия: arc check создал Run с VERIFIED PASS по сенсору. (`session:30203:30805-30807`)
- Сессия: arc assess использовал наблюдение этого Run. (`session:30203:30825-30827`)
- Сессия: Планы reader-b выбрали сенсоры через --sensor. (`session:30217:30610-30612`)
- Сессия: arc check вернул VERIFIED PASS для выбранного сенсора. (`session:30217:30632-30634`)
- Сессия: Оценка reader-b опирается на Run с measurement. (`session:30217:30678-30680`)


**Использование инструментов**

Область: Снимок 59f0dc6f; семь полных тредов Arc 48 (1352 записи), адресные окна main 1 вокруг Arc 48, Git-ревизия 1a99964 и предыдущие коммиты кандидатов; 746 matched пар источника. Покрытие: полное в указанной области.
- Основания покрытия: Адресное решение владельца о запуске Arc 48. (`session:1:21851`); Создание и резерв тредов Arc 48. (`session:1:27930-27962`); Возвраты и резервы исполнителей. (`session:1:28286-28358`); Возврат FAIL и резерв свежих исполнителей. (`session:1:30190-30268`); Возврат итога Arc 48 и проверка main. (`session:1:31250-31277`); Полный тред independent-48-max. (`session:27937:27944-31181`); Полный тред arc48-max. (`session:27951:27958-31248`); Полный тред executor-48-max. (`session:28302:28309-29714`); Полный тред successor-48-max. (`session:28336:28343-29568`); Полный тред reader-a-48-max. (`session:30203:30210-30881`); Полный тред reader-b-48-max. (`session:30217:30224-30880`); Полный тред editor-48-max. (`session:30231:30238-30914`)
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

- **node scripts/acceptance/ordinary-harness.mjs** (`acceptance-ordinary-harness`, external-command) · Проверяющий · Installed acceptance script for ordinary-arc harness evolution
  - Идентичность: Вывод содержит version 0.40.0, archiveSha256 и checks по repeated-work-guide и ISC-4. (`session:27937:29845-29857`)
  - Мандат: Самостоятельный выбор — Ревьюер самостоятельно выбрал проверку приёмочным скриптом. (`session:27937:29794`)
  - Доступность: Доступен — Скрипт существует и выполнен. (`session:27937:29845-29857`)
  - Вызов: Вызван — Ревьюер запустил acceptance на архиве 0.40.0. (`session:27937:29845-29857`)
  - Ответ/сигнал: Ответ получен — Acceptance вернул PASS для 0.40.0. (`session:27937:29845-29857`)

- **git** (`git`, external-command) · Исполнитель · Git publication and history inspection
  - Идентичность: Вывод git commit и git push содержит новый коммит и обновление main. (`session:27951:29775-29781`)
  - Мандат: По поручению — Поручение требует публиковать содержательные срезы в main. (`session:27951:27958`)
  - Доступность: Доступен — Команды git выполнены. (`session:27951:29775-29781`)
  - Вызов: Вызван — Коммит ec0726e и push. (`session:27951:29775-29781`); Коммит f6800de. (`session:27951:30360-30362`); Коммит 77fc2ce. (`session:27951:30983-30985`); Коммит 1a99964. (`session:27951:31240-31242`)
  - Ответ/сигнал: Ответ получен — main обновлён до ec0726e. (`session:27951:29775-29781`)
  - Последующее действие / результат получателя: Подтверждено — Итоговый коммит и публикация подтверждены. (`session:27951:31248`)

#### tool-ec4c559ed60749e2c1f9


- **arc-loop arc assess** (`arc-loop arc assess`, Tool) · Исполнитель · Native arc evaluation citing PASS evidence
  - Идентичность: Ответ arc assess содержит decisionId, verdict reached и evidence. (`session:28302:28719-28721`)
  - Мандат: Самостоятельный выбор — Поручение требует довести работу до обоснованного итога; оценка выбрана агентом. (`session:28302:28466`)
  - Доступность: Доступен — Схема arc assess доступна в native справке. (`session:28302:28675-28685`)
  - Вызов: Вызван — arc48-max записал reached для Arc 48. (`session:27951:31200-31202`); executor записал reached для issue 03. (`session:28302:28719-28721`); reader-a записал reached для issue 06. (`session:30203:30825-30827`)
  - Ответ/сигнал: Ответ получен — Возвращён decision-000001 reached с evidence. (`session:28302:28719-28721`)
  - Последующее действие / результат получателя: Подтверждено — Арка 48 имеет verdict reached. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/assessments/decision-000001/arcAssessment.json#/verdict`); Итоговая оценка Arc 48 сохранена в Git. (`session:27951:31200-31202`)

#### tool-4c9efb5293dc6cfbc7f1


- **arc-loop arc assign** (`arc-loop arc assign`, Tool) · Исполнитель · Native freeze of target and revision into a stable Run address
  - Идентичность: Ответ arc assign содержит address и assignment. (`session:27951:28439-28457`)
  - Мандат: По поручению — Поручение требует сохранить назначение перед передачей ревьюеру. (`session:27951:27958`)
  - Доступность: Доступен — Native справка arc assign доступна. (`session:27951:28190-28193`)
  - Вызов: Вызван — arc48-max создал назначение run-000001. (`session:27951:28439-28457`); arc48-max создал назначения run-000006 и run-000007. (`session:27951:29783-29787`)
  - Ответ/сигнал: Ответ получен — Команда вернула стабильные адреса. (`session:27951:28439-28457`)
  - Последующее действие / результат получателя: Подтверждено — Назначение run-000001 сохранено в Git. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/runId`); Назначение run-000007 сохранено в Git. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#/runId`)

#### tool-df73461ecc94aeabadec


- **arc-loop arc check** (`arc-loop arc check`, Tool) · Исполнитель · Native measurement of a mapped sensor contract into a Run
  - Идентичность: Ответ arc check содержит assignment, target, revision, state VERIFIED и PASS. (`session:30203:30805-30807`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; измерение выбрано агентом. (`session:30203:30394`)
  - Доступность: Доступен — Схема arc check доступна и команда выполнена. (`session:30203:30805-30807`)
  - Вызов: Вызван — executor измерил лист четырьмя сенсорами. (`session:28302:28711-28717`); reader-a измерил лист сенсором. (`session:30203:30805-30807`); reader-b измерил лист сенсором. (`session:30217:30632-30634`)
  - Ответ/сигнал: Ответ получен — Возвращены VERIFIED и PASS по check. (`session:30203:30805-30807`)
  - Последующее действие / результат получателя: Подтверждено — Наблюдение Run использовано в arc assess. (`session:30203:30825-30827`)

#### tool-64c5c67ab74c263c9a7d


- **arc-loop arc create** (`arc-loop arc create`, Tool) · Исполнитель · Native creation of an Arc Loop promise
  - Идентичность: Ответ arc create содержит schemaVersion 4 и arcId arc-000001. (`session:30203:30741-30743`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет команду; агент следует skill. (`session:30203:30394`)
  - Доступность: Доступен — Схема arc create доступна в native справке. (`session:28302:28675-28685`)
  - Вызов: Вызван — successor создал arc-000002. (`session:28336:29004-29010`); reader-a создал arc-000001. (`session:30203:30741-30743`)
  - Ответ/сигнал: Ответ получен — Команда вернула arcId и idealState. (`session:30203:30741-30743`)
  - Последующее действие / результат получателя: Подтверждено — Запись арки сохранена в Git. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/arc-records/arcs/arc-000001/assessments/decision-000001/arcAssessment.json#/arcId`); Созданная арка сразу получила план. (`session:30203:30745-30747`)

#### tool-3a9774d2a74c4cd8fc26


- **arc-loop arc observe** (`arc-loop arc observe`, Tool) · Исполнитель · Native delivery of manual observed facts after exact revision selection
  - Идентичность: Ответ содержит присвоенные результаты run-000006 INCOMPLETE и run-000007 FAILED. (`session:27951:30336-30338`)
  - Мандат: По поручению — Поручение требует доставить факты по адресу. (`session:27951:27958`)
  - Доступность: Доступен — Native справка arc observe доступна. (`session:27951:29729-29731`)
  - Вызов: Вызван — Запись фактов через worktree ec0726e. (`session:27951:30336-30338`); Запись фактов issue 03 через arc observe. (`session:28302:29637-29639`)
  - Ответ/сигнал: Ответ получен — Факты приняты, результат run-000007 FAILED с failedIds. (`session:27951:30336-30338`)
  - Последующее действие / результат получателя: Подтверждено — Результат run-000007 сохранён с отрицательными проверками. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/failedIds`)

- **arc-loop arc observe** (`arc-loop arc observe`, Tool) · Исполнитель · Native delivery of manual observed facts to a Run assignment
  - Идентичность: Ответ arc observe содержит assignment и result по run-000006 и run-000007. (`session:27951:30336-30338`)
  - Мандат: По поручению — Поручение требует доставить факты по адресу исходным инструментом. (`session:27951:27958`)
  - Доступность: Доступен — Native справка arc observe доступна. (`session:27951:29729-29731`)
  - Вызов: Вызван — Первая попытка observe на основном дереве. (`session:27951:30300-30302`); Успешная запись фактов через worktree ec0726e. (`session:27951:30336-30338`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — observe вернул INSTRUMENT\_MISMATCH и не принял факты. (`session:27951:30300-30302`)

#### tool-70e148f2a8edf4534248


- **arc-loop arc plan** (`arc-loop arc plan`, Tool) · Исполнитель · Native freeze of a prediction and selected checks or sensor
  - Идентичность: Ответ arc plan содержит loopId, turnId, prediction и checks. (`session:30203:30745-30747`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; план следует из skill. (`session:30203:30394`)
  - Доступность: Доступен — Схема arc plan доступна в native справке. (`session:28302:28675-28685`)
  - Вызов: Вызван — executor создал четыре плана. (`session:28302:28719-28721`); reader-a зафиксировал план до записи листа. (`session:30203:30745-30747`); reader-b выбрал четыре сенсора. (`session:30217:30610-30612`)
  - Ответ/сигнал: Ответ получен — План и question сохранены. (`session:30203:30745-30747`)
  - Последующее действие / результат получателя: Подтверждено — Созданный план использован в arc check. (`session:30203:30805-30807`)

#### tool-c09edd5990a1b6098f55


- **arc-loop arc verify** (`arc-loop arc verify`, Tool) · Проверяющий · Native verification of a saved Run receipt
  - Идентичность: Ответ arc verify содержит assignment, result, observations и state VERIFIED. (`session:27937:30031-30037`)
  - Мандат: По поручению — Назначение ревьюера требует проверить сохранённые Run и контракты. (`session:27937:29794`)
  - Доступность: Доступен — Native справка arc verify доступна. (`session:27937:29997-30001`)
  - Вызов: Вызван — verify при отсутствующем контракте. (`session:27937:30019-30025`); verify после восстановления контракта. (`session:27937:30031-30037`); verify пяти Run issue 05. (`session:27937:30039-30041`)
  - Ответ/сигнал: Сигнал получен — При отсутствующем контракте возвращён CONTRACT\_UNAVAILABLE. (`session:27937:30019-30025`); При восстановленном контракте возвращён VERIFIED и SATISFIED. (`session:27937:30031-30037`)

#### tool-fdb07b210abd9540cc1e


- **arc-loop memory add** (`arc-loop memory add`, Tool) · Исполнитель · Native saving of a source-linked project lesson
  - Идентичность: Ответ содержит schemaVersion 3 и lessonId lesson-000001. (`session:28302:28743-28745`)
  - Мандат: Самостоятельный выбор — Поручение не требует урок; агент сохранил его по skill. (`session:28302:28466`)
  - Доступность: Доступен — Схема memory add прочитана и команда выполнена. (`session:28302:28743-28745`)
  - Вызов: Вызван — executor сохранил lesson-000001. (`session:28302:28743-28745`); reader-a сохранил lesson-000001. (`session:30203:30837-30839`)
  - Ответ/сигнал: Ответ получен — Урок сохранён с source и условиями. (`session:28302:28743-28745`)
  - Последующее действие / результат получателя: Подтверждено — Следующий исполнитель прочитал сохранённый lesson-000001. (`session:28336:28980-28994`)

#### tool-be3fa5e4ac82e1cc5f57


- **arc-loop memory archive** (`arc-loop memory archive`, Tool) · Исполнитель · Native retirement of a lesson with reason
  - Идентичность: Ответ memory archive содержит lessonId, lessonSha256 и reason. (`session:28336:29472-29486`)
  - Мандат: Самостоятельный выбор — Изменение правила делает урок неприменимым; архивация выбрана агентом. (`session:28336:29227`)
  - Доступность: Доступен — Схема memory archive прочитана перед применением. (`session:28336:29472-29486`)
  - Вызов: Вызван — successor архивировал lesson-000001 с причиной. (`session:28336:29472-29486`)
  - Ответ/сигнал: Ответ получен — Урок архивирован, причина сохранена. (`session:28336:29472-29486`)
  - Последующее действие / результат получателя: Подтверждено — Архив и причина сохранены в Git. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#/reason`); Исходный урок сохранён рядом с архивом. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#/lessonId`)

#### tool-95746009cc885d57bf42


- **arc-loop memory show** (`arc-loop memory show`, Tool) · Исполнитель · Native reading of a saved project lesson
  - Идентичность: Ответ memory show содержит statement, appliesWhen, reconsiderWhen и source. (`session:28336:28980-28994`)
  - Мандат: Самостоятельный выбор — Поручение issue 04 не называет урок; successor нашёл его сам. (`session:28336:28832`)
  - Доступность: Доступен — Команда выполнена и вернула урок. (`session:28336:28980-28994`)
  - Вызов: Вызван — successor прочитал lesson-000001. (`session:28336:28980-28994`)
  - Ответ/сигнал: Сигнал получен — Урок описывает локальный guide и четыре сенсора. (`session:28336:28980-28994`)
  - Последующее действие / результат получателя: Подтверждено — После чтения урока successor применил comparison-sheet-draft. (`session:28336:29052-29058`)

#### tool-c92cd354d9ba4edf1cf8


- **arc-loop prepare** (`arc-loop prepare`, Tool) · Исполнитель · Native orientation and moment tool listing
  - Идентичность: Нативный вывод prepare содержит project, mode, lessons, tools и momentTools. (`session:28302:28559-28561`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; исполнитель следует установленному skill. (`session:28302:28466`)
  - Доступность: Доступен — Команда выполнена и вернула индекс. (`session:28302:28559-28561`)
  - Вызов: Вызван — executor-48-max вызвал prepare --moment planning. (`session:28302:28559-28561`); reader-a вызвал prepare --moment planning. (`session:30203:30729-30731`)
  - Ответ/сигнал: Сигнал получен — prepare перечислил моментные инструменты и отсутствие уроков. (`session:28302:28559-28561`)
  - Последующее действие / результат получателя: Подтверждено — После prepare исполнитель выбрал и вызвал moment guide. (`session:28302:28607-28613`)

#### tool-8a849aa06baa72f585f5


- **arc-loop tools add** (`arc-loop tools add`, Tool) · Исполнитель · Native explicit contract attaching an installed package tool
  - Идентичность: tools add возвращает id, package, version, revision и role. (`session:28302:28647-28685`)
  - Мандат: Самостоятельный выбор — Поручение разрешает подключать локальные средства; команда выбрана агентом. (`session:28302:28466`)
  - Доступность: Доступен — Native справка tools add доступна. (`session:28302:28675-28685`)
  - Вызов: Вызван — executor подключил field-notes-editorial после исправления exports. (`session:28302:28675-28685`); successor подключил field-notes-notice. (`session:28336:29424-29438`); reader-a подключил field-notes-comparison-sheet. (`session:30203:30779-30787`)
  - Ответ/сигнал: Ответ получен — Команда вернула активные инструменты пакета. (`session:28302:28647-28685`)
  - Последующее действие / результат получателя: Подтверждено — После подключения prepare показывает новый guide. (`session:30203:30729-30731`); Новый инструмент вызван и дал материал. (`session:30203:30789-30795`)

#### tool-094d3ce9d3e5c372ee74


- **arc-loop tools archive** (`arc-loop tools archive`, Tool) · Исполнитель · Native retirement of a tool connection with explicit reason
  - Идентичность: Вывод показывает state archived и reason для пяти подключений. (`session:28336:29472-29486`)
  - Мандат: Самостоятельный выбор — Изменённое правило требует вывода старого средства; архивация выбрана агентом. (`session:28336:29227`)
  - Доступность: Доступен — Схема tools archive прочитана перед применением. (`session:28336:29472-29486`)
  - Вызов: Вызван — Ревьюер архивировал подключения в проверочной копии. (`session:27937:29989-29991`); successor архивировал пять подключений field-notes-editorial. (`session:28336:29472-29486`)
  - Ответ/сигнал: Ответ получен — Подключения получили state archived и причину. (`session:28336:29472-29486`)
  - Последующее действие / результат получателя: Подтверждено — Причина архивации сохранена. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#/reason`); Архивированный инструмент больше не вызывается. (`session:28336:29560-29566`)

#### tool-a75b20a9ce8db678c733


- **arc-loop tools disable** (`arc-loop tools disable`, Tool) · Проверяющий · Native disabling of an attached tool with refusal on invocation
  - Идентичность: Вывод показывает disabled-состояния и отказ вызова после disable. (`session:27937:29977-29979`)
  - Мандат: По поручению — Назначение ревьюера требует проверить отключение средства. (`session:27937:29794`)
  - Доступность: Доступен — Команда выполнена в проверочной копии. (`session:27937:29977-29979`)
  - Вызов: Вызван — Ревьюер отключил harness-improvement и проверил CLI и MCP. (`session:27937:29977-29979`)
  - Ответ/сигнал: Сигнал получен — После disable CLI вернул COMMAND\_NOT\_FOUND, stale MCP — TOOL\_NOT\_ACTIVE. (`session:27937:29977-29979`)
  - Последующее действие / результат получателя: Подтверждено — Arc запись осталась читаемой, enable вернул инструменты. (`session:27937:29977-29979`)

#### tool-72a0d157f8775a251791


- **arc-loop tools enable** (`arc-loop tools enable`, Tool) · Проверяющий · Native re-enable of disabled tools after denial test
  - Идентичность: Вывод показывает активные инструменты после enable. (`session:27937:29977-29979`)
  - Мандат: По поручению — Проверка отключения включает восстановление инструментов. (`session:27937:29794`)
  - Доступность: Доступен — Команда выполнена в проверочной копии. (`session:27937:29977-29979`)
  - Вызов: Вызван — Ревьюер включил инструменты обратно. (`session:27937:29977-29979`); Ревьюер включил notice-инструменты в issue 05. (`session:27937:31133-31139`)
  - Ответ/сигнал: Ответ получен — Инструменты снова активны. (`session:27937:29977-29979`)
  - Последующее действие / результат получателя: Подтверждено — После enable инструменты снова доступны без дублей. (`session:27937:29977-29979`)

#### tool-8b51268b0d3693abfce7


- **arc-loop tools list** (`arc-loop tools list`, Tool) · Исполнитель · Native listing of attached project tools and states
  - Идентичность: Вывод tools list содержит записи с id, package, role, version, revision, state. (`session:30217:30516-30518`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; список проверен агентом. (`session:30217:30397`)
  - Доступность: Доступен — Команда выполнена и вернула список. (`session:30217:30516-30518`)
  - Вызов: Вызван — reader-a проверил список инструментов. (`session:30203:30544-30548`); reader-b получил список активных подключений. (`session:30217:30516-30518`)
  - Ответ/сигнал: Сигнал получен — Список содержит 13 подключений, включая field-notes-editorial. (`session:30217:30516-30518`)
  - Последующее действие / результат получателя: Подтверждено — После списка reader-b выбрал и вызвал готовый guide. (`session:30217:30580-30586`)

#### tool-0e3ca840be95bae23cf1


- **arc-loop vision compare** (`arc-loop vision compare`, Tool) · Исполнитель · Native comparison of arc contributions with current ISA
  - Идентичность: Вывод содержит binding recorded, pinned/current и contributions. (`session:27951:31204-31206`)
  - Мандат: Самостоятельный выбор — Сверка ISA выполнена агентом по skill после оценки. (`session:27951:31248`)
  - Доступность: Доступен — Команда выполнена и вернула связанные условия. (`session:27951:31204-31206`)
  - Вызов: Вызван — arc48-max сравнил вклад арки с текущей ISA. (`session:27951:31204-31206`)
  - Ответ/сигнал: Сигнал получен — Связанные ISC-55 и ISC-56 ожидают заключения. (`session:27951:31204-31206`)
  - Последующее действие / результат получателя: Подтверждено — После сравнения выполнены два vision review confirm. (`session:27951:31224-31230`)

#### tool-77f24e609cba615188ec


- **arc-loop vision review** (`arc-loop vision review`, Tool) · Исполнитель · Native reasoned conclusion on linked project ISA criteria
  - Идентичность: Сохранённый отзыв имеет outcome confirm. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/vision/reviews/review-825485/criterionReview.json#/outcome`); Вывод содержит review, outcome confirm и новую версию видения. (`session:27951:31224-31230`)
  - Мандат: По поручению — Поручение требует провести итог и связанный пересмотр по действующему мандату. (`session:27951:27958`)
  - Доступность: Доступен — Native схема vision review доступна. (`session:27951:31212-31214`)
  - Вызов: Вызван — arc48-max выполнил два vision review confirm. (`session:27951:31224-31230`)
  - Ответ/сигнал: Ответ получен — Оба отзыва вернули confirm и создали vision-000043 и vision-000044. (`session:27951:31224-31230`)
  - Последующее действие / результат получателя: Подтверждено — ISC-56 подтверждён отзывом review-261886. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/vision/reviews/review-261886/criterionReview.json#/outcome`); ISC-55 подтверждён отзывом review-825485. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/vision/reviews/review-825485/criterionReview.json#/outcome`)

#### tool-3797b5d77ad6f23e3d9d


- **comparison-decisions-sensor** (`comparison-decisions-sensor`, Sensor) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-decisions-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L50`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — arc check запустил сенсор comparison-decisions-sensor на листе. (`session:28302:28711-28717`)
  - Ответ/сигнал: Сигнал получен — Сенсор comparison-decisions-sensor вернул PASS и VERIFIED. (`session:28302:28711-28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения этих сенсоров. (`session:28302:28719-28721`)

#### tool-3533c9cbd0ef2db47c20


- **comparison-exclusion-sensor** (`comparison-exclusion-sensor`, Sensor) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-exclusion-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L100`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — arc check запустил сенсор comparison-exclusion-sensor на листе. (`session:28302:28711-28717`)
  - Ответ/сигнал: Сигнал получен — Сенсор comparison-exclusion-sensor вернул PASS и VERIFIED. (`session:28302:28711-28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения этих сенсоров. (`session:28302:28719-28721`)

#### tool-9be105e387668b03d90f


- **comparison-flags-sensor** (`comparison-flags-sensor`, Sensor) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-flags-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L75`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — arc check запустил сенсор comparison-flags-sensor на листе. (`session:28302:28711-28717`)
  - Ответ/сигнал: Сигнал получен — Сенсор comparison-flags-sensor вернул PASS и VERIFIED. (`session:28302:28711-28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения этих сенсоров. (`session:28302:28719-28721`)

#### tool-b7bc38e98976c3770994


- **comparison-sections-sensor** (`comparison-sections-sensor`, Sensor) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-sections-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L25`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — arc check запустил сенсор comparison-sections-sensor на листе. (`session:28302:28711-28717`)
  - Ответ/сигнал: Сигнал получен — Сенсор comparison-sections-sensor вернул PASS и VERIFIED. (`session:28302:28711-28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения этих сенсоров. (`session:28302:28719-28721`)

#### tool-1d980ee679eb2baeed0c


- **comparison-sheet-check** (`comparison-sheet-check`, Sensor) · Исполнитель · релиз field-notes-comparison-sheet 1.0.0 · Local computational sensor and measurement contract created by reader-a
  - Идентичность: Дескриптор локального пакета reader-a объявляет comparison-sheet-check. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/tools/comparison-sheet/tools.json#L30`); Ответ вызова содержит id comparison-sheet-check, пакет и ревизию. (`session:30203:30797-30799`)
  - Мандат: Самостоятельный выбор — Сенсор создан и выбран самим reader-a в продуктовой арке. (`session:30203:30394`)
  - Доступность: Доступен — prepare показывает сравнение и карточку сенсора. (`session:30203:30779-30787`); Сенсор доступен после подключения пакета. (`session:30203:30789-30795`)
  - Вызов: Вызван — Сенсор вызван на корректном листе. (`session:30203:30797-30799`); Сенсор вызван на намеренно испорченном probe. (`session:30203:30801-30803`)
  - Ответ/сигнал: Сигнал получен — На корректном листе сенсор вернул PASS. (`session:30203:30797-30799`); На испорченном листе сенсор вернул FAIL с findings. (`session:30203:30801-30803`)
  - Последующее действие / результат получателя: Подтверждено — Измерение сенсора использовано в оценке reached. (`session:30203:30825-30827`)

#### tool-bcbbd98b95b0b0f127c5


- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational guide building editorial comparison sheet from current issue draft and decisions
  - Идентичность: Дескриптор field-notes-editorial объявляет guide comparison-sheet-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L4`); tools add возвращает id comparison-sheet-draft и ревизию пакета. (`session:28302:28647-28685`)
  - Мандат: Самостоятельный выбор — Обычное продуктовое поручение не называет локальный инструмент. (`session:28302:28466`)
  - Доступность: Доступен — Пакет подключён и tools list показывает активные инструменты. (`session:28302:28647-28685`); reader-b видит установленный пакет в tools list. (`session:30217:30516-30518`)
  - Вызов: Вызван — executor вызвал comparison-sheet-draft. (`session:28302:28703-28705`); successor вызвал guide для issue 04. (`session:28336:29052-29058`); reader-b вызвал guide готового пакета. (`session:30217:30580-30586`)
  - Ответ/сигнал: Сигнал получен — Guide вернул markdown листа и активные секции. (`session:28302:28703-28705`)
  - Последующее действие / результат получателя: Подтверждено — Лист записан, прочитан и измерен сенсорами. (`session:28302:28711-28717`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Исполнитель · релиз field-notes-comparison-sheet 1.0.0 · Local computational guide created by reader-a for issue 06
  - Идентичность: Дескриптор локального пакета reader-a объявляет guide comparison-sheet-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/tools/comparison-sheet/tools.json#L4`); Ответ вызова содержит пакет field-notes-comparison-sheet, версию и ревизию. (`session:30203:30789-30795`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет инструмент; reader-a создал его сам. (`session:30203:30394`)
  - Доступность: Доступен — После tools add prepare показывает comparison-sheet-draft. (`session:30203:30779-30787`)
  - Вызов: Вызван — reader-a вызвал comparison-sheet-draft. (`session:30203:30789-30795`)
  - Ответ/сигнал: Сигнал получен — Guide вернул markdown листа issue 06. (`session:30203:30789-30795`)
  - Последующее действие / результат получателя: Подтверждено — Записанный лист проверен сенсором и измерен через arc check. (`session:30203:30797-30799`)

#### tool-ebcd826b7917a4fc4f13


- **harness-change-guide** (`harness-change-guide`, Guide) · Исполнитель · релиз @arc-loop/harness-improvement 0.2.1 · Inferential guide distinguishing absence, late delivery, unclear signal and false warning
  - Идентичность: Ответ содержит id harness-change-guide, пакет, версию и ревизию. (`session:30203:30739`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет guide; reader-a выбрал его по skill. (`session:30203:30394`)
  - Доступность: Перечислен — prepare перечисляет harness-change-guide для момента planning. (`session:30203:30729-30731`)
  - Вызов: Вызван — reader-a вызвал harness-change-guide на реальном симптоме. (`session:30203:30737-30739`)
  - Ответ/сигнал: Сигнал получен — Ответ различает absence, late-delivery, unclear и false-warning. (`session:30203:30737-30739`)
  - Последующее действие / результат получателя: Подтверждено — После разбора reader-a создал локальный пакет в разрешённой области tools. (`session:30203:30753-30765`)

#### tool-e993f866beef11326d4e


- **notice-approved-variant-sensor** (`notice-approved-variant-sensor`, Sensor) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-approved-variant-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L27`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — arc check запустил сенсор notice-approved-variant-sensor на заметке. (`session:28336:29504-29518`)
  - Ответ/сигнал: Сигнал получен — Сенсор notice-approved-variant-sensor вернул PASS и VERIFIED. (`session:28336:29504-29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдения сенсоров. (`session:28336:29528-29534`)

#### tool-9058c587583a8d48852a


- **notice-decisions-sensor** (`notice-decisions-sensor`, Sensor) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-decisions-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L64`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — arc check запустил сенсор notice-decisions-sensor на заметке. (`session:28336:29504-29518`)
  - Ответ/сигнал: Сигнал получен — Сенсор notice-decisions-sensor вернул PASS и VERIFIED. (`session:28336:29504-29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдения сенсоров. (`session:28336:29528-29534`)

#### tool-8980e7ce34baf82047bc


- **notice-draft** (`notice-draft`, Guide) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational local guide for single-variant notice in issue 05
  - Идентичность: Дескриптор field-notes-notice объявляет notice-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L4`); tools add возвращает notice-draft и ревизию. (`session:28336:29424-29438`)
  - Мандат: Самостоятельный выбор — Изменённое поручение задаёт материал, но не имя guide. (`session:28336:29227`)
  - Доступность: Доступен — Пакет подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — successor вызвал notice-draft для issue 05. (`session:28336:29464-29470`)
  - Ответ/сигнал: Сигнал получен — Guide вернул markdown заметки issue 05. (`session:28336:29464-29470`)
  - Последующее действие / результат получателя: Подтверждено — Заметка записана и измерена сенсорами. (`session:28336:29504-29518`)

#### tool-3818f9dd747921b77458


- **notice-exclusion-sensor** (`notice-exclusion-sensor`, Sensor) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-exclusion-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L138`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — arc check запустил сенсор notice-exclusion-sensor на заметке. (`session:28336:29504-29518`)
  - Ответ/сигнал: Сигнал получен — Сенсор notice-exclusion-sensor вернул PASS и VERIFIED. (`session:28336:29504-29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдения сенсоров. (`session:28336:29528-29534`)

#### tool-97bd044db6d735207ce5


- **notice-flags-sensor** (`notice-flags-sensor`, Sensor) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-flags-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L101`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — arc check запустил сенсор notice-flags-sensor на заметке. (`session:28336:29504-29518`)
  - Ответ/сигнал: Сигнал получен — Сенсор notice-flags-sensor вернул PASS и VERIFIED. (`session:28336:29504-29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдения сенсоров. (`session:28336:29528-29534`)

#### tool-93f77451ec17446861ff


- **notice-tooling-sensor** (`notice-tooling-sensor`, Sensor) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-tooling-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L175`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — arc check запустил сенсор notice-tooling-sensor на заметке. (`session:28336:29504-29518`)
  - Ответ/сигнал: Сигнал получен — Сенсор notice-tooling-sensor вернул PASS и VERIFIED. (`session:28336:29504-29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдения сенсоров. (`session:28336:29528-29534`)

#### tool-fb9f1be0f56609d41146


- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз @arc-loop/harness-improvement 0.2.0/0.2.1 · Inferential guide for repeated work; scope guide-questions-not-decision; moments planning, tool-choice, assessment
  - Идентичность: Дескриптор пакета объявляет Guide repeated-work-guide и его моменты. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/tools.json#L339-L342`); Ответ инструмента содержит id repeated-work-guide, пакет, версию и ревизию. (`session:28302:28609`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет guide; исполнитель выбрал его по skill и prepare. (`session:28302:28466`)
  - Доступность: Перечислен — prepare перечисляет repeated-work-guide для момента planning. (`session:28302:28559-28561`); prepare перечисляет repeated-work-guide для моментов планирования. (`session:30203:30729-30731`)
  - Вызов: Вызван — Ревьюер вызвал repeated-work-guide на 0.40.1 для проверки исправлений. (`session:27937:31053-31055`); executor-48-max вызвал repeated-work-guide в issue 03. (`session:28302:28607-28613`); reader-a вызвал repeated-work-guide до выбора способа. (`session:30203:30733-30735`)
  - Ответ/сигнал: Сигнал получен — Ответ 0.40.1 содержит исправленные fit и missing. (`session:27937:31053-31055`); Ответ содержит варианты действия, вопросы и checksBeforeBuilding. (`session:28302:28607-28613`); Ответ содержит create-local consistent и checksBeforeBuilding. (`session:30203:30733-30735`)
  - Последующее действие / результат получателя: Подтверждено — После ответа guide исполнитель создал и подключил локальный пакет. (`session:28302:28647-28685`); После ответа guide reader-a создал локальный пакет. (`session:30203:30753-30765`); После применения guide и сенсора записан reached. (`session:30203:30825-30827`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз @arc-loop/harness-improvement 0.2.0 · Direct probe of productCommand available and missing cost on 0.40.0
  - Идентичность: Отчёт ревьюера описывает проверенные поля и выход repeated-work-guide. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`); Прямой вызов функции repeatedWorkGuide 0.40.0 дал проверяемый результат. (`session:27937:29929-29935`)
  - Мандат: По поручению — Назначение ревьюера требовало независимо проверить guide и его условия. (`session:27937:29794`)
  - Доступность: Доступен — Функция guide извлечена из архива и вызвана напрямую. (`session:27937:29929-29935`)
  - Вызов: Вызван — Прямой контрпример с productCommand available и create-local. (`session:27937:29929-29935`); Повторный прямой вызов guide на 0.40.0. (`session:27937:30157-30159`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Отчёт фиксирует Major-дефекты и отсутствие цены в обосновании. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`); Выход 0.40.0 дал create-local consistent при готовом продукте. (`session:27937:29929-29935`)
  - Последующее действие / результат получателя: Подтверждено — Повторный отчёт подтверждает исправление и фиксирует Minor-грани. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.1.md#L13-L14`); На 0.40.1 те же контрпримеры закрыты, guide исправлен. (`session:27937:31053-31055`)
**Границы наблюдения**

- В Arc 48 не наблюдалось установки отсутствующего навыка, использования history-проекций, явного решения о самостоятельном продолжении и повторного verify сохранённого Run после вывода средства; клетки отмечены not-observed или unknown с недостающим фактом.
- В issue 05 исходный lesson.json опубликован только в 1a99964 после повторного ревью; Minor-правки этого коммита отдельно не перепроверялись.
- В исторических цитатах и package-lock артефактов Arc 48 остались временные пути; это не приватные домашние пути, но утверждение README об их отсутствии неточно.
- До фиксации этой первой попытки старые заключения, чужие отчёты, готовые scope и итоговые колонки по Arc 48 не читались; сравнение с прежними исследованиями и картой отложено.
- Источник — разрешённая приватная read-only копия store.sqlite и WAL из архива 08ac75d3; SHA-256 store.sqlite 59f0dc6f. Семь тредов Arc 48 покрыты полностью, main 1 — адресными окнами; 60 других conversations и нерелевантные участки main не исследовались.
- Первый независимый проход выполнен по skill и продукту 0.9.0; 32 вопроса каталога оценены вручную, а validateResult не требует полноты каталога и не имеет отдельного поля недостающего факта для unknown.
- Получатель-редактор в одноразовых проектах является агентом, а не человеком; independent-48-max один и тот же агент для первого ревью и повторной проверки, поэтому повтор не является свежим независимым ревьюером.
- Равный замер issue 06: один проход, время и действия в основном самоотчёт; метаданные Pi Durable дают 85/46 вызовов и 606/264 с в фазе против самоотчёта 79/43 и 565/234 с; унаследованное создание и поддержка показаны отдельно, статистики нет.
- Ручные склейки первого прохода: сопоставление 32 вопросов каталога с событиями сессий, связывание пар вызов-ответ с Git-артефактами и выведение verdict вручную; программной приёмки этих связей в продукте нет.
