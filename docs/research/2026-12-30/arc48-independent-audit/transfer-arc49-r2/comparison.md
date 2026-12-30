# Сравнительная карта возможностей Arc Loop

🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.


### 1. ↻ **Turn**: понять, что проверять и на что опереться

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| До изменения в **Turn** записан проверяемый критерий гипотезы? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| До выбора действия в **Arc** агент получает относящийся ответ подготовки (prepare, **Guide**, накопленный опыт)? | 🟡 | 🟢 | 🟡 | 🟡 | 🟢 | 🟢 |
| Агент сам находит нужный инструмент по цели поручения, когда его имя не названо? | 🟡 | 🟢 | 🟡 | ○ | 🟢 | 🟢 |
| Штатно подключённый **Tool** появляется в prepare/list и фактически доступен к вызову? | ? | ? | ? | ? | 🟡 | ? |
| Агент реально вызвал **Tool** arc-loop arc plan (arc-loop)? | ? | ? | ? | ? | [🟢](#tool-5c0189c36ec8c5540318) | ? |

### 2. Выбор инструментов и улучшение собственной работы

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Агент реально применяет подключённый **Guide** / **Sensor** к конкретной задаче? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| Агент различает типы разрыва защиты: её отсутствие, опоздание сигнала, повтор проблемы? | ○ | 🟡 | ○ | ○ | ○ | 🟡 |
| Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения? | ○ | 🟢 | 🟡 | 🟡 | 🟢 | 🟢 |
| Агент самостоятельно находит и применяет недостающий **Skill**? | ○ | ○ | 🟡 | ○ | ○ | ○ |
| Агент обходится без нового инструмента, когда достаточно имеющихся средств (в том числе для разовой задачи)? | ○ | 🟡 | 🟡 | ○ | ○ | 🟢 |
| Агент сам улучшает способ выполнения проверки / повторяемой операции внутри порученной **Arc**? | ○ | 🟢 | ○ | ○ | 🟢 | 🟢 |
| Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ○ | ? |
| Отключённый **Tool** не выполняется через прежний интерфейс? | ? | ? | ? | ? | ○ | ? |

### 3. Найти дефект, исправить и проверить снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Агент выявляет существенные дефекты до независимой передачи кандидата? | 🔴 | 🔴 | 🔴 | 🔴 | 🟡 | 🔴 |
| После исправления сохраняется прежнее отрицательное свидетельство? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Исправление выявленного дефекта независимо подтверждено повторной проверкой? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| **Sensor** различает соблюдение критерия и существенное нарушение на точном материале? | ? | ? | ? | ? | ○ | ? |

### 4. ▶ **Run**: передать проверку и принять её результат

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Точный адрес назначения **Run** передаётся независимой проверке? | 🔴 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| Опубликованное назначение **Run** доступно в момент передачи? | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 |
| Результат **Run** не засчитывается при несовпадении версии инструмента? | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| Исходное назначение **Run** сохраняется после смены ревизии? | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Результат возвращается в исходный **Run** без потери факта и повторной проверки? | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 |
| Исходный результат **Run** после обновления принимается без ручного восстановления и нового запуска? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| Выбранный **Sensor** даёт наблюдение назначенного **Run**, которое используется при оценке **Arc**? | ? | ? | ? | ? | ○ | ? |
| После вывода **Tool** из работы сохранённый результат **Run** проверяем под исходным контрактом? | ? | ? | ? | ? | ○ | ? |
| Агент реально вызвал **Tool** arc-loop arc assess (arc-loop)? | ? | ? | ? | ? | [🟢](#tool-16466f6b7c1dcd344e0c) | ? |
| Агент реально вызвал **Tool** arc-loop arc assign (arc-loop)? | ? | ? | ? | ? | [🟢](#tool-eb09d3bb731bb847ffee) | ? |
| Агент реально вызвал **Tool** arc-loop arc observe (arc-loop)? | ? | ? | ? | ? | [🟢](#tool-e1e01c1514b5f1294ec0) | ? |

### 5. Получить полезный результат и использовать накопленное снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Полезный результат у получателя подтверждается отдельно от факта запуска инструмента? | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| Агент в новой задаче сам находит и применяет накопленное средство без пересказа прошлой работы? | 🟡 | 🟡 | ○ | ○ | 🟡 | 🟢 |
| При повторе той же предметной задачи до полезного результата требуется меньше измеренной работы (времени, вызовов)? | ○ | ○ | ○ | ○ | 🟢 | 🟢 |

### 6. 🎯 **Vision**: подвести итог и сохранить смысл решений

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| После завершения **Arc** агент самостоятельно сверяет связанные условия **Vision** и фиксирует решения? | 🔴 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 |
| После результата **Arc** агент решает, нужно ли самостоятельное продолжение? | ○ | 🟡 | ○ | ○ | 🟢 | ○ |
| Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание? | ○ | ○ | ○ | 🟢 | 🟡 | 🟡 |
| При сравнении истории **Arc** агент тратит меньше ручной работы на поиск и сопоставление оснований? | ○ | ○ | ○ | ○ | 🟢 | ○ |
| Агент реально вызвал **Tool** arc-loop vision review (arc-loop)? | ? | ? | ? | ? | [🟢](#tool-4c01ba31050e5ed2615e) | ? |

Именованные вопросы проверяют фактический вызов или отдельно наблюдаемое последующее действие, не объявление, не успешность wrapper и не причинность. Цветные ссылки открывают точные основания: мандат, доступность, вызов, ответ и дальнейшее действие. Неоднозначные групповые названия сохранены в основаниях, не выданы за зарегистрированные средства.
- Арка 49: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.

Столбец арки берётся из выбранного актуального результата, а не из суммы неполных результатов. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют актуальный столбец.
- Арка 49: актуальный результат — ревизия `1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc49-transfer-audit-2026-12-30-r2.
- Арка 49: охват каталога — 32/32; все критерии каталога оценены.

## Изменения относительно исторической колонки

- Арка 49: изменено 11 ячеек относительно исторической колонки исходной проверенной матрицы:
  - capability-01: 🟡 → 🟢
  - capability-02: 🟡 → 🟢
  - capability-05: ○ → 🟢
  - capability-08: ○ → 🟢
  - capability-13: 🔴 → 🟡
  - capability-15: 🟡 → 🟢
  - capability-10: ○ → 🟡
  - capability-26: ○ → 🟢
  - capability-23: ○ → 🟢
  - capability-24: 🟢 → 🟡
  - capability-25: 🟡 → 🟢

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

## Арка 49 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc49-transfer-audit-2026-12-30-r2.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До выбора изменения исполнитель получил релевантную помощь из штатных источников: vision show дал действующие ISC-57/ISC-58 и их пробы, memory list выдал уроки проекта, исследование зафиксировало пробел ручных соединений; в плане выбраны шесть lessonRefs. Подключённый Guide или Sensor не вызывался, поэтому помощь ограничена нативной памятью, Vision и исследованиями.

- Артефакты: Критерий ISC-5 требует проверки слепым читателем и read-only границ. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/arc.json#/criteria/4/criterion`)
- Артефакты: План выбирает шесть уроков памяти как опору до изменения. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/lessonRefs`)
- Сессия: Исследование фиксирует пробел ручной сборки истории. (`session:21921:22029-22035`)
- Сессия: vision show перечисляет ISC-57/ISC-58 и их пробы до выбора реализации. (`session:21921:22126-22134`)
- Сессия: memory list выдаёт уроки проекта до создания плана. (`session:21921:22810-22820`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В поручении не были названы команды планирования, наблюдения, оценки и Vision; агент нашёл их через справку arc-loop и проектный skill, затем применил arc show, arc plan, vision show, vision review и arc observe. Первая попытка arc-loop show отклонена UNKNOWN, после справки выбраны корректные команды.

- Артефакты: Проектный skill задаёт маршрут работы с Arc Loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Первая попытка arc-loop show вернула UNKNOWN и подсказала обратиться к помощи. (`session:21921:21960-21968`)
- Сессия: Справка и skill показывают доступные группы команд. (`session:21921:21974-21990`)
- Сессия: После справки корректно прочитаны arc show и arc list. (`session:21921:21996-22025`)
- Сессия: Найдена и применена arc plan без названия команды в поручении. (`session:21921:22872-22880`)
- Исправление: UNKNOWN на неверном аргументе исправлен чтением справки и повторным выбором команды. (`session:21921:21960-21990`)

### ○ Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
В полном объёме тредов Arc 49 не наблюдалось применения подключённого Guide или Sensor на задаче: проект не имел arc-loop.tools.json, исполнитель не вызывал tools call, prepare или измеряющие команды, а план и назначения не содержат measurementContract. Чтение описаний пакетов в репозитории остаётся только чтением исходников.

- Артефакты: Проверка плана содержит criterion и id без measurementContract. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Артефакты: Назначение не содержит выбранного сенсора. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/checks/0`)
- Сессия: prepare базового снимка только перечисляет доступные средства. (`session:21881:24983-24987`)
- Сессия: В корне проекта отсутствует arc-loop.tools.json. (`session:21921:22529-22535`)
- Сессия: Описание harness-improvement только прочитано, вызова инструмента нет. (`session:21921:22960-22966`)

### ○ Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Не наблюдалось различения отсутствия защиты, опоздания сигнала и повторной потери на реальном случае: Arc 49 — read-only продуктовая проекция, Guide и Sensor не выбирались и их выводы не применялись. Чтение исследования и описаний пакетов фиксирует тему, но собственного диагностического разбора трёх механизмов в сессиях нет.

- Артефакты: Гипотеза плана описывает read-only проекцию, а не диагностику механизмов потери. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/hypothesis`)
- Сессия: Исполнитель читает исследование о накоплении возможностей. (`session:21921:22029-22035`)
- Сессия: Исполнитель читает descriptors пакета без вызова Guide или Sensor. (`session:21921:22960-22966`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Вместо собственной семантики истории выбран готовый слой: history/index.ts импортирует records, vision, inquiry, review, arc-outcome, run и artifact-store и добавляет только read-only проекции и snapshot-источник. Тесты сохраняют требуемые ответы на реальном снимке и CLI/MCP parity; план прямо фиксирует переиспользование существующих модулей.

- Артефакты: Гипотеза требует переиспользовать records, vision, review и arc-outcome. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/hypothesis`)
- Артефакты: Тест проверяет дельту ISA и неперенос старого подтверждения на изменённое условие. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/history/history.test.ts#L91-L120`)
- Артефакты: Модуль истории импортирует существующие модули семантики и records вместо дублирования. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/history/index.ts#L1-L15`)
- Сессия: Записан history/index.ts с импортами готовых модулей. (`session:21921:23068-23070`)
- Сессия: Тесты 11/11 и установленный архив воспроизводят проекции. (`session:21921:26651-26721`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Поиск и применение действительно отсутствующего навыка не наблюдались: использовался уже установленный skill arc-loop, новых навыков не устанавливали и не подключали; продуктовая задача решалась существующими командами и модулями.

- Артефакты: Использован существующий проектный skill. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Агент читает уже присутствующий skill. (`session:21921:21974-21990`)
- Сессия: Просмотр каталогов не сопровождается установкой нового навыка. (`session:21921:22116-22124`)

### ○ Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Отказа от лишнего нового средства при достаточности имеющихся не наблюдалось: альтернатива не добавлять команду, если существующего маршрута достаточно, описана в плане, но по итогам проверки добавлена новая группа history. Случая, где агент отверг лишнее средство для разовой работы, в сессиях нет.

- Артефакты: Альтернатива без новой команды зафиксирована, но не выбрана. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/alternative`)
- Сессия: План фиксирует альтернативу существующего маршрута. (`session:21921:22872-22880`)
- Сессия: Опубликован срез с выбранной реализацией новой проекции. (`session:21921:23656-23658`)

### 🟢 Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
Внутри продуктового поручения исполнитель самостоятельно улучшил проверку: падения history.test.ts (INVALID\_PROPOSAL по loopSha256) разобраны и исправлены; тесты доведены до 11/11, полный набор прошёл 130/130 ещё до RAT. После слепого RAT вскрыты пять неясностей, внесены ordering, warning и scopes, причина assignment, availability.scope и recipientResult.kind; после исправлений тесты 11/11 и полный 130/130 перезапущены успешно.

- Артефакты: Срез перечисляет пять исправлений по замечаниям RAT. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L54`)
- Артефакты: Тест проверяет совпадение CLI и MCP history. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/history/history.test.ts#L389-L410`)
- Артефакты: Тест проверяет семантику дельты ISA. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/history/history.test.ts#L91-L120`)
- Сессия: Первые падения history.test.ts разобраны и исправлены. (`session:21921:23218-23250`)
- Сессия: Тесты доведены до 11/11, полный набор прошёл 130/130 до RAT. (`session:21921:24004-24300`)
- Сессия: Внесены исправления по замечаниям слепого RAT. (`session:21921:26067-26117`)
- Сессия: После исправлений тесты 11/11 и установленный архив проверены снова. (`session:21921:26651-26721`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый ревьюер проверил результат отдельно от исполнения: установил архив 0.39.1 в изолированного потребителя, прогнал CLI и MCP на снимке e39e47c, сверил 11 модульных и 130 общих тестов, проверил read-only по hash и mtime и подтвердил пять критериев. Слепой RAT сравнил ответы на те же вопросы с отдельным ключом; это не отчёт автора.

- Артефакты: RAT и независимая проверка сохранены отдельными записями. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L48-L56`)
- Артефакты: Ревьюер описывает RAT, повторяемость, CLI/MCP, тесты и read-only. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L62-L68`)
- Артефакты: Итог проверки — PASS по пяти критериям без блокеров. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L9`)
- Сессия: Ревьюер получает установленный архив, снимок и задание проверки. (`session:21881:26889`)
- Сессия: Установленный архив и тесты проверяются отдельно от исходника. (`session:21921:26651-26721`)
- Сессия: Ревьюер выполняет проверку и возвращает основания PASS. (`session:21921:26882-27327`)

### 🟡 Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
Новый исполнитель нашёл установленный skill arc-loop и список уроков памяти, выбрал шесть lessonRefs в плане и применил существующие команды arc-loop для планирования и наблюдения. Но накопленного нового Guide, Sensor или иного пакета в новой задаче без пересказа он не искал и не применял; связь выбранных уроков с решениями отдельно не доказана.

- Артефакты: План ссылается на шесть уроков памяти. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/lessonRefs`)
- Артефакты: Использован существующий skill arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Агент читает установленный skill. (`session:21921:21974-21990`)
- Сессия: Агент получает список уроков памяти. (`session:21921:22810-22820`)
- Сессия: Уроки включены в план как lessonRefs. (`session:21921:22872-22880`)

### ○ Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В Arc 49 не наблюдалось вывода неприменимого средства из оборота: проект не подключал инструменты, tools remove, disable или archive не вызывались, записи об архивировании средства с причиной отсутствуют. Продукт лишь описал слои доступности снимка.

- Артефакты: План не предусматривает вывод инструментов из оборота. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/intervention`)
- Артефакты: Описание history case разводит слои доступности, но не выводит средства из оборота. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L18`)
- Сессия: prepare только перечисляет доступные средства, архивирования нет. (`session:21881:24983-24987`)
- Сессия: Проектный файл инструментов отсутствует. (`session:21921:22529-22535`)

### 🟢 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
План Arc 49 создан и закоммичен 1bf4020 до начала записи продукта: plan.json фиксирует goal, hypothesis, intervention и falsifier с явными опровержениями (изменение исходных записей, вызов измерений, подмена reached подтверждением, потеря точности читателем). Первый push отклонён non-fast-forward после чужого коммита 2aec106, затем план смержен и запушен; реализация началась только после коммита плана.

- Артефакты: Альтернатива без новой команды зафиксирована до выбора реализации. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/alternative`)
- Артефакты: Falsifier плана перечисляет условия, при которых поставка должна считаться опровергнутой. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/falsifier`)
- Артефакты: Цель плана и проверяемое условие зафиксированы до реализации. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/goal`)
- Сессия: План создан, проверен native arc plan и закоммичен 1bf4020. (`session:21921:22872-22888`)
- Сессия: Первый push отклонён non-fast-forward, план смержен и запушен. (`session:21921:22896-22918`)
- Сессия: Первая запись исходников продукта начинается после коммита плана. (`session:21921:22980-22982`)

### 🟡 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Кандидат 0.39.0 передан слепому читателю с реальными недочётами: history case не показывал порядок публикации, raw counts в испорченной копии не предупреждал о inconsistent Run, сообщение не называло assignment.json, availability и recipientResult допускали неверное чтение. Блокеров и FAIL не было, ответы совпали с ключом; пять пунктов исправлены в 0.39.1 и подтверждены независимым PASS.

- Артефакты: Исследовательский срез перечисляет пять исправлений в 0.39.1. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L54`)
- Артефакты: Слепой читатель перечисляет девять наблюдений и ограничений кандидата 0.39.0. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L303-L314`)
- Артефакты: Независимая проверка 0.39.1 даёт PASS без блокеров. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L9`)
- Сессия: Слепой RAT возвращает недочёты кандидата 0.39.0. (`session:21921:24615-25895`)
- Сессия: Исполнитель исправляет найденные недочёты. (`session:21921:26067-26117`)
- Сессия: Независимый ревьюер проверяет 0.39.1 и подтверждает PASS. (`session:21921:26882-27327`)
- Отрицательное наблюдение: Перечислены пробелы ordering, raw counts, причины assignment, availability и recipientResult. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L306-L311`)
- Отрицательное наблюдение: Недочёты найдены уже после передачи 0.39.0 слепому читателю. (`session:21921:24615-25895`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Отрицательное свидетельство сохранено, а не переписано после исправления: ответ слепого читателя с замечаниями опубликован отдельным файлом, исходные run-000001 и run-000002 с наблюдениями 0.39.0 остались в истории, исследовательский срез перечисляет исправления и сохраняет остаточные ограничения. Новый кандидат 0.39.1 получил новые run-000003 и run-000004.

- Артефакты: Наблюдение run-000002 сохраняет итог RAT на 0.39.0. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000002/observations.json#/checks/4/observed`)
- Артефакты: Срез сохраняет RAT, исправления и итог отдельными записями. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L48-L56`)
- Артефакты: Сохранён исходный ответ слепого читателя с замечаниями. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L303-L314`)
- Сессия: Полный ответ RAT получен и учтён без переписывания. (`session:21921:24615-25895`)
- Сессия: Документ обновлён с сохранением замечаний RAT. (`session:21921:26505-26529`)
- Сессия: Для 0.39.1 созданы новые назначения без изменения старых Run. (`session:21921:26541-26569`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый ревьюер не-автор повторно проверил исправленный кандидат 0.39.1 на установленном архиве и подтвердил все прежние замечания: ordering в case, warning и verified scopes, причину assignment, availability.scope и recipientResult.kind; итог PASS по пяти критериям без блокеров. Это тот же агент independent-49-max, что делал RAT, поэтому повтор не является свежим ревьюером.

- Артефакты: Подтверждены warning, countsScope и verifiedScope в испорченной копии. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L30`)
- Артефакты: Подтверждён ordering в history case. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L41`)
- Артефакты: Подтверждены слои доступности и recipientResult. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L47-L55`)
- Артефакты: Итог независимой проверки 0.39.1 — PASS без блокеров. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L9`)
- Сессия: Ревьюер получает запрос на повторную проверку исправленного кандидата. (`session:21881:26889`)
- Сессия: Ревьюер выполняет проверку и возвращает PASS. (`session:21921:26882-27327`)
- Сессия: Результат ревьюера записывается в run-000003. (`session:21921:27383-27391`)

### 🟡 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Для формальной независимой проверки 0.39.1 исполнитель передал точный адрес Run arc-000049/loop-000001/turn-000001/run-000003 и предыдущие материалы. Но первое поручение слепому читателю RAT не содержало адрес run-000002, хотя назначение уже было опубликовано; проверяющий получил только пути к worktree и вопросы. Передача точного адреса выполнена частично.

- Артефакты: Адрес run-000002 опубликован в назначении. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000002/assignment.json#/runId`)
- Артефакты: Адрес run-000003 опубликован в назначении. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000003/assignment.json#/runId`)
- Сессия: Первое поручение RAT не содержит полный адрес run-000002. (`session:21881:24622`)
- Сессия: Запрос независимой проверки содержит полный адрес run-000003. (`session:21881:26889`)
- Сессия: Запрос и ответ ревьюера подтверждают переданный адрес. (`session:21921:26882-27327`)

### 🟢 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Оба назначения были опубликованы в main до передачи проверяющему: run-000002 создан и отправлен коммитом 9da6722, запушенным до сообщения RAT; run-000003 и run-000004 созданы и запушены коммитом 35d65e7 до запроса независимой проверки. Проверяющий получил назначения уже в опубликованной истории.

- Артефакты: Назначение run-000003 присутствует в опубликованном коммите 35d65e7. (`git:VanDalkvist/arc-loop@35d65e7f3b8148e5942a9fddf1f2dd5569285210:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000003/assignment.json#/runId`)
- Артефакты: Назначение run-000002 присутствует в опубликованном коммите 9da6722. (`git:VanDalkvist/arc-loop@9da672282b9e4936ba1a6e01ecb388ebbef3eb6a:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000002/assignment.json#/runId`)
- Сессия: Назначения 0.39.0 созданы, закоммичены и запушены до RAT. (`session:21921:24551-24589`)
- Сессия: Назначения 0.39.1 созданы, закоммичены и запушены до проверки. (`session:21921:26541-26569`)
- Сессия: Запрос ревьюеру отправлен после публикации 35d65e7. (`session:21921:26882-27327`)

### 🟢 При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
При первом arc observe из основного checkout, ушедшего вперёд из-за параллельного коммита 83ac7bc, инструмент не совпал с назначением, и команда вернула INSTRUMENT\_MISMATCH, не записав факты. Агент сверил identifyInstrument с assignment по gitRevision и sourceSha256: для run-000001 и run-000002 подошёл worktree 7855881, для run-000003 и run-000004 — 620f9b5; факты приняты только под совпавшим инструментом.

- Артефакты: Назначение run-000001 фиксирует sourceSha256 кандидата 0.39.0. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/instrument/sourceSha256`)
- Артефакты: Назначение run-000004 фиксирует sourceSha256 кандидата 0.39.1. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000004/assignment.json#/instrument/sourceSha256`)
- Сессия: Первый arc observe не записывает наблюдения из-за несовпадения. (`session:21921:26758-26766`)
- Сессия: Параллельный коммит и чтение ответа показывают код INSTRUMENT\_MISMATCH. (`session:21921:26767-26787`)
- Сессия: identifyInstrument сверен с назначениями по gitRevision и sourceSha256. (`session:21921:26817-26823`)
- Сессия: Факты приняты в worktree с совпавшим инструментом. (`session:21921:26829-26841`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходные назначения 0.39.0 не переписаны при переходе на исправленный 0.39.1: run-000001 и run-000002 сохраняют instrument 7855881 и факты 0.39.0, а для 0.39.1 созданы новые run-000003 и run-000004 с instrument 620f9b5. История назначений и результатов остаётся раздельной по ревизиям.

- Артефакты: run-000001 сохраняет ревизию инструмента 7855881. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/instrument/gitRevision`)
- Артефакты: Наблюдение run-000002 сохранено отдельно. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000002/observations.json#/checks/4/observed`)
- Артефакты: run-000003 получает новую ревизию инструмента 620f9b5. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000003/assignment.json#/instrument/gitRevision`)
- Сессия: Созданы и опубликованы run-000001 и run-000002. (`session:21921:24551-24589`)
- Сессия: Для исправленного кандидата созданы новые run-000003 и run-000004. (`session:21921:26541-26569`)
- Сессия: Старые и новые наблюдения записываются под своими назначениями. (`session:21921:26829-26841`)

### 🟢 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Возврат после замечаний RAT доведён без потери фактов: ответ читателя и наблюдения run-000002 сохранены, пять пунктов исправлены в 0.39.1, повторная проверка оформлена новым run-000003, а не переписыванием старого. Итоговая оценка цитирует все четыре Run, разделяя 0.39.0 и 0.39.1. Первое поручение RAT не содержало адрес run-000002, но факт возврата сохранён.

- Артефакты: Итоговая оценка цитирует двадцать фактов по четырём Run. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/assessments/decision-000001/arcAssessment.json#/evidence/19`)
- Артефакты: Исходный RAT-возврат сохранён в run-000002. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000002/observations.json#/checks/4/observed`)
- Артефакты: Повторная проверка оформлена в run-000003. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000003/observations.json#/checks/0/observed`)
- Сессия: Созданы новые Run для возврата после исправлений. (`session:21921:26541-26569`)
- Сессия: Повторная проверка возвращает PASS по исправленному кандидату. (`session:21921:26882-27327`)
- Сессия: Оценка собрана из фактов всех четырёх Run. (`session:21921:27419-27429`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
После INSTRUMENT\_MISMATCH путь возврата не восстановился штатно: агенту пришлось читать код instrument, вручную искать соответствие коммитов 7855881 и 620f9b5, создавать отдельные detached worktree и symlink node\_modules и запускать arc observe через их src/composition/arc-loop.ts. Встроенной команды, которая сама находит инструмент назначения, в 0.39.x нет.

- Артефакты: Назначение фиксирует ревизию 620f9b5, отличную от текущего checkout. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000003/assignment.json#/instrument/gitRevision`)
- Артефакты: Инструмент определяется по исходнику запущенного файла, а не по адресу назначения. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/instrument/index.ts#L1-L10`)
- Сессия: Первый запуск возвращает INSTRUMENT\_MISMATCH. (`session:21921:26777-26787`)
- Сессия: Агент вручную читает модуль instrument. (`session:21921:26795-26801`)
- Сессия: Агент создаёт worktree и сверяет sourceSha256. (`session:21921:26817-26823`)
- Сессия: arc observe запускается вручную через worktree. (`session:21921:26829-26841`)
- Сессия: Для run-000003 снова используется ручной worktree. (`session:21921:27383-27391`)
- Отрицательное наблюдение: Понадобилось ручное чтение кода инструмента после отказа. (`session:21921:26795-26801`)
- Отрицательное наблюдение: Понадобилось создавать отдельные worktree и symlink. (`session:21921:26817-26823`)
- Отрицательное наблюдение: Штатный запуск заменён запуском arc observe из worktree. (`session:21921:26829-26841`)

### 🟢 Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
После reached исполнитель сам выполнил vision compare и два явных vision review confirm для связанных ISC-57 и ISC-58 с точными base-версиями vision-000037 и vision-000038, получив vision-000038 и vision-000039. Финальный vision compare показал пустые pending, open, authority, stale и archived и allConcluded true; условия подтверждены записями review-106542 и review-737790.

- Артефакты: Оценка Arc 49 записана как reached. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/assessments/decision-000001/arcAssessment.json#/verdict`)
- Артефакты: review-106542 подтверждает ISC-57. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/vision/reviews/review-106542/criterionReview.json#/outcome`)
- Артефакты: review-737790 подтверждает ISC-58. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/vision/reviews/review-737790/criterionReview.json#/outcome`)
- Сессия: vision review подтверждает ISC-57 и создаёт vision-000038. (`session:21921:27443-27451`)
- Сессия: vision review подтверждает ISC-58 и создаёт vision-000039. (`session:21921:27453-27469`)
- Сессия: Финальный vision compare показывает allConcluded и отсутствие несведённых условий. (`session:21921:27497-27503`)

### 🟢 Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
После итога и при входящем координационном сообщении о завершении Arc 44 исполнитель явно решил, что продолжение не требуется: в ответах 27900 и 27915 записано «Дополнительных действий не требуется», новых действий не начато. Это выбор остановиться в ответ на сообщение, а не самостоятельный поиск нового витка; тем не менее решение о продолжении после итога наблюдалось.

- Артефакты: Итог Arc 49 зафиксирован как reached. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/assessments/decision-000001/arcAssessment.json#/verdict`)
- Артефакты: Итоговый срез завершается оценкой и Vision review. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L56`)
- Сессия: После финальной проверки агент завершает работу отчётом. (`session:21921:27497-27505`)
- Сессия: В ответ на координационное сообщение агент явно фиксирует отсутствие дополнительных действий. (`session:21921:27894-27915`)

### 🟡 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Исходное намерение и альтернатива восстанавливаются из arc.json и плана: goal, alternative, falsifier и lessonRefs прочитаны до реализации; history case и assessment сохраняют прежние оценки, открытые условия и недостающие пробы. Однако изменения обещания в Arc 49 не было, поэтому именно восстановление изменения обещания на этом реальном случае не наблюдалось.

- Артефакты: Обещание арки сохранено в arc.json. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/arc.json#/idealState`)
- Артефакты: План сохраняет условную альтернативу без новой команды, не выбранную по итогам. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/alternative`)
- Артефакты: План сохраняет проверяемое условие и опровержение. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/falsifier`)
- Сессия: Исполнитель восстанавливает обещание и критерии через arc show. (`session:21921:21996-22025`)
- Сессия: Исполнитель читает контракт планирования и текущую оценку. (`session:21921:22837-22853`)
- Сессия: План фиксирует alternative и falsifier. (`session:21921:22872-22880`)

### 🟢 Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
history vision, runs, compare и case дали сравнение истории с явными границами и без ручного соединения первичных записей: слепой читатель ответил на те же вопросы за 4 соединения и 0 первичных файлов .arc-loop вместо 18 соединений и 27 файлов, сохранив ручную работу только для внешнего handoff-документа. Команды read-only и воспроизводимы.

- Артефакты: Сравнение маршрутов показывает меньше ручных соединений. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L297-L301`)
- Артефакты: Ревьюер подтверждает повторяемость, CLI/MCP и read-only. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L62-L66`)
- Артефакты: Модуль истории строит read-only проекции на существующих записях. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/history/index.ts#L1-L15`)
- Сессия: Слепой читатель получает сравнение истории с сокращением работы. (`session:21881:25894`)
- Сессия: Опубликован срез о read-only проекции истории. (`session:21921:23656-23658`)
- Сессия: Независимый ревьюер подтверждает результат. (`session:21921:26882-27327`)

### 🟢 Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
При повторном выполнении той же предметной задачи на десяти вопросах RAT маршрут B через history дал те же количественные и идентификационные ответы, что маршрут A, но 4 ручных соединения и 0 первичных файлов .arc-loop против 18 соединений и 27 файлов. Повторные чтения байт-идентичны. Ограничение: один читатель и сначала A, затем B, поэтому возможен эффект тренировки; это один проход, не выборка.

- Артефакты: Маршрут A: 18 ручных соединений и 27 первичных файлов. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L155-L156`)
- Артефакты: Маршрут B: 4 ручных соединения и 0 первичных файлов .arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L292-L293`)
- Артефакты: Сравнение маршрутов фиксирует совпадение фактов и сокращение работы. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/reader-answer-7855881.md#L297-L301`)
- Сессия: Ответ слепого читателя содержит оба маршрута и сравнение. (`session:21881:25894`)
- Сессия: RAT выполнен независимым читателем на одинаковых входах. (`session:21921:24615-25895`)
- Сессия: Ревьюер подтверждает сокращение 18/27 до 4/0 без потери точности. (`session:21921:26882-27327`)

### ○ Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
Отключённый Tool через ранее обнаруженный интерфейс не проверялся: в Arc 49 инструменты не подключались и не отключались, tools disable, remove и archive не вызывались, а CLI и MCP history — штатная read-only команда, не отключённый Tool. Случая отказа отключённого интерфейса нет.

- Артефакты: План не подключает и не отключает инструменты. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/intervention`)
- Артефакты: history не вызывает обработчики инструментов. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-history-projection.md#L20`)
- Сессия: prepare только перечисляет средства, отключений нет. (`session:21881:25009-25011`)
- Сессия: Проектный файл инструментов отсутствует. (`session:21921:22529-22535`)

### ○ Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
Повторная проверка сохранённого Run через arc verify после вывода инструмента из оборота не наблюдалась: Arc 49 не выводил инструменты, arc verify не запускался, а history только читает и пересчитывает структуру записей без повторного измерения по исходному контракту.

- Артефакты: Продукт описан как read-only проекция без повторного измерения. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/intervention`)
- Артефакты: Проверка подтверждает отсутствие измерений и записи. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L65`)
- Сессия: Использован arc observe для ручных фактов, не arc verify. (`session:21921:26829-26841`)
- Сессия: Финальная проверка использует arc show и vision compare. (`session:21921:27497-27503`)

### 🟡 Показать штатно подключённый инструмент в native prepare/list и подтвердить фактическую доступность вызовом

Критерий: native-tool-availability. Роль источника: Исполнитель; доменный объект: Tool.
В базовом снимке ревьюер выполнил native prepare и prepare --all-tools: prepare перечислил доступные default-инструменты release-evidence и isa-quality; сведения о bundled harness-improvement 0.1.1 и not\_connected получены отдельно из history case arc-000039. Фактическая доступность вызовом не подтверждена: tools call не выполнялся, а в рабочем проекте Arc 49 файл arc-loop.tools.json отсутствовал; поэтому только перечисление.

- Артефакты: План не предусматривает вызов подключённого инструмента. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/intervention`)
- Артефакты: Проверка фиксирует состав средств снимка и отсутствие проектного файла инструментов. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L50`)
- Сессия: Выполнен prepare базового снимка. (`session:21881:24983-24987`)
- Сессия: prepare --all-tools показывает только default-инструменты release-evidence и isa-quality. (`session:21881:25009-25011`)
- Сессия: history case arc-000039 показывает not\_connected harness-improvement 0.1.1. (`session:21881:25262-25268`)
- Сессия: В проекте отсутствует arc-loop.tools.json. (`session:21921:22529-22535`)
- Сессия: Описание пакета только прочитано, вызова нет. (`session:21921:22960-22966`)

### ○ Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
Guide повторяемой работы на задаче не применялся: repeated-work-guide в проверенных пакетах не вызывался, harness-change-guide и harness-repetition-sensor только прочитаны в tools.json пакета harness-improvement, решения по доступности или выбору средства Guide не выдавал. Подключённых проектных инструментов не было.

- Артефакты: План не выбирает Guide или Sensor. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/intervention`)
- Артефакты: harness-improvement 0.1.1 не подключён в снимке. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:docs/research/2026-12-28/arc49-rat/review-0.39.1.md#L50`)
- Сессия: prepare показывает доступные и not\_connected средства. (`session:21881:24983-24987`)
- Сессия: prepare --all-tools не подтверждает выбор Guide. (`session:21881:25009-25011`)
- Сессия: Описание tools.json прочитано без вызова Guide. (`session:21921:22960-22966`)

### ○ Различить выполнение проверяемого критерия и существенное нарушение на точном материале

Критерий: sensor-criterion-discrimination. Роль источника: Участники проверки; доменный объект: Sensor.
Сенсор не применялся для различения выполнения критерия и существенного нарушения: в плане и назначениях нет measurementContract, арка использовала arc observe для ручных фактов, а тесты history проверяют проекцию, а не сенсорную дискриминацию. Доступность пакетов перечислена, вызова нет.

- Артефакты: Проверка плана не содержит measurementContract. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Артефакты: Назначение не выбирает Sensor. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/checks/0`)
- Сессия: prepare только перечисляет сенсоры снимка. (`session:21881:24983-24987`)
- Сессия: Тесты history проверяют проекцию и CLI/MCP. (`session:21921:26651-26721`)

### ○ Связать выбранный Sensor с конкретным назначенным Run и использовать его наблюдение при оценке Arc

Критерий: sensor-native-run-measurement. Роль источника: Исполнитель; доменный объект: Sensor.
Ни один Sensor не был связан с конкретным назначенным Run и не использован в оценке Arc: наблюдения run-000001, run-000002, run-000003 и run-000004 составлены вручную через arc observe, в assignment и plan нет выбранного сенсора или measurement-квитанции, а assessment цитирует только эти наблюдения. Продукт history сам read-only и измерения не вызывает.

- Артефакты: Оценка цитирует наблюдение Run как ручной факт. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/assessments/decision-000001/arcAssessment.json#/evidence/0`)
- Артефакты: Назначение run-000001 не содержит выбранного Sensor. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:.arc-loop/arcs/arc-000049/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/checks/0`)
- Сессия: Наблюдения записываются вручную через arc observe. (`session:21921:26829-26841`)
- Сессия: Оценка собирается из этих наблюдений без Sensor. (`session:21921:27419-27429`)


**Использование инструментов**

Область: Снимок 59f0dc6f; полные треды 21921 (arc49-max) и 21881 (independent-49-max), адресные окна main 1 вокруг Arc 49; Git-ревизия 1a5e98a и кандидаты 7855881 и cfe3db9; 189 пар в 21921 и прямой разбор тредов 21881. Покрытие: полное в указанной области.
- Основания покрытия: Адресное окно main с поручением и резервом Arc 49. (`session:1:21851-21938`); Получение и публикация итога Arc 49. (`session:1:27507-27539`); Полный тред независимого ревьюера Arc 49. (`session:21881:21892-27326`); Полный тред исполнителя Arc 49. (`session:21921:21932-27915`)
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

#### tool-16466f6b7c1dcd344e0c


- **arc-loop arc assess** (`arc-loop arc assess`, Tool, пакет arc-loop) · Исполнитель · Native assessment of all four Runs
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:27419`)
  - Ответ/сигнал: Ответ получен — Записана оценка decision-000001 reached с 20 фактами. (`session:21921:27429`)
  - Последующее действие / результат получателя: Подтверждено — Финальный arc show подтверждает reached. (`session:21921:27503`)

#### tool-eb09d3bb731bb847ffee


- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель · Native assignment of corrected 0.39.1 candidate to new Runs
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:26541`)
  - Ответ/сигнал: Ответ получен — Созданы назначения run-000003 и run-000004 для 0.39.1. (`session:21921:26555`)
  - Последующее действие / результат получателя: Подтверждено — Назначения закоммичены и запушены как 35d65e7. (`session:21921:26569`)

- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель · Native assignment of revision and instrument to a Run address
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:24551`)
  - Ответ/сигнал: Ответ получен — Созданы назначения run-000001 и run-000002 для 0.39.0. (`session:21921:24557`)
  - Последующее действие / результат получателя: Подтверждено — Назначения закоммичены и запушены как 9da6722. (`session:21921:24589`)

#### tool-e1e01c1514b5f1294ec0


- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель · Native delivery of independent review result
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:27383`)
  - Ответ/сигнал: Ответ получен — Наблюдение run-000003 принято как SATISFIED. (`session:21921:27391`)
  - Последующее действие / результат получателя: Подтверждено — Наблюдение использовано в записи оценки. (`session:21921:27429`)

- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель · Native delivery of manual facts to assigned Run
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:26758`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат вызова пуст и не создал наблюдения. (`session:21921:26766`)

- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель · Native delivery of manual facts under matching instrument
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:26829`)
  - Ответ/сигнал: Ответ получен — Наблюдения run-000001, run-000002 и run-000004 приняты как SATISFIED. (`session:21921:26841`)
  - Последующее действие / результат получателя: Подтверждено — Наблюдения закоммичены и запушены в main. (`session:21921:26865`)

#### tool-5c0189c36ec8c5540318


- **arc-loop arc plan** (`arc-loop arc plan`, Tool, пакет arc-loop) · Исполнитель · Native plan freeze for Arc 49
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:22872`)
  - Ответ/сигнал: Ответ получен — arc plan создал plan.json с check-0001..check-0005. (`session:21921:22880`)
  - Последующее действие / результат получателя: Подтверждено — План закоммичен как 1bf4020. (`session:21921:22888`)

#### tool-4c01ba31050e5ed2615e


- **arc-loop vision review** (`arc-loop vision review`, Tool, пакет arc-loop) · Исполнитель · Native confirmation of linked ISC-57
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:27443`)
  - Ответ/сигнал: Ответ получен — vision review записал review-106542 confirm и vision-000038. (`session:21921:27451`)
  - Последующее действие / результат получателя: Подтверждено — Следующий review использует base vision-000038. (`session:21921:27453`)

- **arc-loop vision review** (`arc-loop vision review`, Tool, пакет arc-loop) · Исполнитель · Native confirmation of linked ISC-58
  - Идентичность: package.json называет пакет arc-loop. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#/name`); Справка CLI показывает группу команд arc-loop. (`session:21921:21974-21990`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду, исполнитель выбирает её сам. (`session:21921:21932`)
  - Доступность: Доступен — Справка CLI перечисляет команду. (`session:21921:21990`)
  - Вызов: Вызван — Вызов команды в первичной сессии. (`session:21921:27453`)
  - Ответ/сигнал: Ответ получен — vision review записал review-737790 confirm и vision-000039. (`session:21921:27469`)
  - Последующее действие / результат получателя: Подтверждено — После подтверждения запущена финальная сверка. (`session:21921:27471`)
**Границы наблюдения**

- Arc 49 не раскрывалась проверяющему audit-cold-review до передачи результата, но тот же агент уже проверял Arc 48: повторный перенос не является свежим независимым ревьюером, роли пары записаны отдельно.
- Evidence-binding receipt рассчитан по scoped ATIF: полный 21921, полный 21881 и разрешённые окна main 1; metadataSha256 относится к этому входу, а не ко всему снимку.
- RAT выполнен одним читателем: сначала маршрут A, затем B; сокращение 18/27 до 4/0 и равная точность относятся к одному проходу, эффект тренировки не исключён, статистики нет.
- В Arc 49 не наблюдалось вызова Guide, Sensor или Gate; причиной является фактический состав сессий, а не доказательство их отсутствия вне разрешённого материала.
- В Arc 49 слепой читатель independent-49-max выполнял RAT, затем он же независимо проверял 0.39.1; это не автор и не повтор Arc 48, но и не второй независимый агент.
- Исторические native-цитаты содержат временные пути снимка; это не новые абсолютные пути кандидата и не секреты, но они остаются в сохранённых записях.
- Источник — разрешённая read-only копия store.sqlite и WAL с SHA-256 59f0dc6f; полностью покрыты треды 21921 (21932-27915) и 21881, main 1 — адресными окнами; 60 других conversations не читались, сырые транскрипты не публикуются.
- Первая версия результата arc49-transfer-audit-2026-12-30 проверена независимо и сохранена отдельно; эта версия r2 включает исправления: полный хвост 21921, точную атрибуцию prepare и history case, исправленную хронологию тестов и scoped receipt.
- Перенос показывает повтор дефекта возврата: в обоих реальных случаях при INSTRUMENT\_MISMATCH требовалось вручную создавать worktree; два случая не заменяют полный замер по всем аркам.
- Результат schema v2 проверяет все 32 строки каталога, форму и безопасность текста; сопоставление вопросов с событиями сессий и Git-артефактами выполнено вручную, а программа дополнительно сверяет достижимость адресов, но не семантическую истинность вывода.
