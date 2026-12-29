# Сравнительная карта возможностей Arc Loop

🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.


### 1. ↻ **Turn**: понять, что проверять и на что опереться

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| До изменения в **Turn** записан проверяемый критерий гипотезы? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 |
| До выбора действия в **Arc** агент получает относящийся ответ подготовки (prepare, **Guide**, накопленный опыт)? | 🟡 | 🟢 | 🟡 | 🟡 | 🟡 | 🟢 |
| Агент сам находит нужный инструмент по цели поручения, когда его имя не названо? | 🟡 | 🟢 | 🟡 | ○ | 🟡 | 🟢 |
| Штатно подключённый **Tool** появляется в prepare/list и фактически доступен к вызову? | ? | ? | ? | ? | ? | ? |

### 2. Выбор инструментов и улучшение собственной работы

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Агент реально применяет подключённый **Guide** / **Sensor** к конкретной задаче? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| Агент различает типы разрыва защиты: её отсутствие, опоздание сигнала, повтор проблемы? | ○ | 🟡 | ○ | ○ | ○ | 🟡 |
| Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения? | ○ | 🟢 | 🟡 | 🟡 | ○ | 🟢 |
| Агент самостоятельно находит и применяет недостающий **Skill**? | ○ | ○ | 🟡 | ○ | ○ | ○ |
| Агент обходится без нового инструмента, когда достаточно имеющихся средств (в том числе для разовой задачи)? | ○ | 🟡 | 🟡 | ○ | ○ | 🟢 |
| Агент сам улучшает способ выполнения проверки / повторяемой операции внутри порученной **Arc**? | ○ | 🟢 | ○ | ○ | ○ | 🟢 |
| Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 |
| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ? | ? |
| Отключённый **Tool** не выполняется через прежний интерфейс? | ? | ? | ? | ? | ? | ? |

### 3. Найти дефект, исправить и проверить снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Агент выявляет существенные дефекты до независимой передачи кандидата? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| После исправления сохраняется прежнее отрицательное свидетельство? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Исправление выявленного дефекта независимо подтверждено повторной проверкой? | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| **Sensor** различает соблюдение критерия и существенное нарушение на точном материале? | ? | ? | ? | ? | ? | ? |

### 4. ▶ **Run**: передать проверку и принять её результат

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Точный адрес назначения **Run** передаётся независимой проверке? | 🔴 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| Опубликованное назначение **Run** доступно в момент передачи? | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 |
| Результат **Run** не засчитывается при несовпадении версии инструмента? | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟡 |
| Исходное назначение **Run** сохраняется после смены ревизии? | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Результат возвращается в исходный **Run** без потери факта и повторной проверки? | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 |
| Исходный результат **Run** после обновления принимается без ручного восстановления и нового запуска? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| Выбранный **Sensor** даёт наблюдение назначенного **Run**, которое используется при оценке **Arc**? | ? | ? | ? | ? | ? | ? |
| После вывода **Tool** из работы сохранённый результат **Run** проверяем под исходным контрактом? | ? | ? | ? | ? | ? | ? |

### 5. Получить полезный результат и использовать накопленное снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| Полезный результат у получателя подтверждается отдельно от факта запуска инструмента? | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 |
| Агент в новой задаче сам находит и применяет накопленное средство без пересказа прошлой работы? | 🟡 | 🟡 | ○ | ○ | ○ | 🟢 |
| При повторе той же предметной задачи до полезного результата требуется меньше измеренной работы (времени, вызовов)? | ○ | ○ | ○ | ○ | ○ | 🟢 |

### 6. 🎯 **Vision**: подвести итог и сохранить смысл решений

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |
|---|---|---|---|---|---|---|
| После завершения **Arc** агент самостоятельно сверяет связанные условия **Vision** и фиксирует решения? | 🔴 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 |
| После результата **Arc** агент решает, нужно ли самостоятельное продолжение? | ○ | 🟡 | ○ | ○ | ○ | ? |
| Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание? | ○ | ○ | ○ | 🟢 | 🟢 | 🟡 |
| При сравнении истории **Arc** агент тратит меньше ручной работы на поиск и сопоставление оснований? | ○ | ○ | ○ | ○ | 🟡 | ○ |
- Арка 48: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.

Столбец арки берётся из выбранного актуального результата, а не из суммы неполных результатов. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют актуальный столбец.
- Арка 48: актуальный результат — ревизия `94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: public-git.
- Арка 48: охват каталога — 26/32; неполный охват, не оценено (6): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`.

## Изменения относительно исторической колонки

- Арка 48: изменено 3 ячеек относительно исторической колонки исходной проверенной матрицы:
  - capability-12: 🟢 → 🟡
  - capability-18: 🟢 → 🟡
  - capability-23: ○ → ?

**Термины Arc Loop:** ↗ **Arc** — Самостоятельный желаемый результат. · ↻ **Turn** — Гипотеза и условия проверки. · ▶ **Run** — Конкретное выполнение проверки. · 🧭 **Guide** — Подсказка до действия. · 📡 **Sensor** — Получение наблюдения. · 🧩 **Skill** — Навык агента. · 🎯 **Vision** — Условия желаемого состояния.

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


Проект: VanDalkvist/arc-loop; ревизия: `94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: public-git.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В равном замере 0.40.1 ветка A получила цену и проверила штатные средства через repeated-work-guide до создания пакета; ветка B нашла готовый аналог через tools list, prepare и README. Повторное независимое ревью подтвердило ISC-1 PASS и исправление дефектов guide 0.40.0.

- Артефакты: Наблюдение check-0001 (PASS) фиксирует исправленные дефекты guide и подтверждённые обычные ветки A/B, готовый аналог и one-off. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/observations.json#L6-L9`)
- Артефакты: Ветка A проверила lint-content, tools list и prepare, вызвала repeated-work-guide и harness-change-guide, затем создала локальный пакет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L13`)
- Артефакты: Ветка B нашла подключённый field-notes-editorial через tools list, prepare, README и исходники и применила его без изменений. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L14`)
- Артефакты: Guide 0.2.1: productCommand available даёт use-ready consistent и create-local not-indicated; без измеренной цены создание/изменение undetermined. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)
- Артефакты: Повторное ревью 0.40.1: ISC-1 PASS; A зафиксировал цену и проверил средства до создания пакета, B использовал готовый аналог. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L23`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Свежий reader-b без прошлых записей, урока и имени средства сам нашёл field-notes-editorial через каталог, README и исходники, проверил применимость к issue 06 и применил без изменений; имя средства и подсказка ему не передавались.

- Артефакты: Протокол замера: имя средства и подсказка применить его исполнителю B не передаются. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-measure.md#L17`)
- Артефакты: Ветка B обнаружила подключённое средство через tools list, prepare, README и исходники, проверила пригодность к issue 06. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L14`)
- Артефакты: Равные входы веток A и B; единственное различие — наличие локального пакета, прошлых записей, уроков и подсказок нет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L9`)
- Артефакты: ISC-5 PASS: свежий reader-b без прошлых записей, урока и имени средства нашёл field-notes-editorial через каталог, README и исходники и применил его. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L27`)

### 🟢 Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
Ветка A создала и подключила локальный пакет с guide и sensor и применила его в той же арке; ветка B применила готовый Guide и Sensor к issue 06. Повторное ревью и наблюдения подтверждают фактические применения на материале задачи.

- Артефакты: Наблюдение check-0002 (PASS) подтверждает создание и применение средства в A и применение готового средства в B. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/observations.json#L12-L15`)
- Артефакты: A создал локальный пакет с guide, sensor и measurement-контрактом и сгенерировал лист. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L13`)
- Артефакты: B применил guide и сенсоры к issue 06 и записал арку с PASS-наблюдениями. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L14`)
- Артефакты: ISC-1 PASS: guide вызван в ветке A, готовый аналог использован в ветке B. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L23`)
- Артефакты: ISC-2 PASS: A создал tools/comparison-sheet и применил в той же арке; B применил готовый пакет; issue03 проверен. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L24`)

### 🟡 Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Публичные записи подтверждают вызов harness-change-guide 0.2.1 на устаревшем lint (защита присутствует; unclear и change consistent, create not-indicated), но именованный harness-repetition-sensor не вызывался и полное различение отсутствия, опоздания и повторной потери по публичным записям не установлено; отдельного наблюдения повторной потери нет.

- Артефакты: harness-change-guide 0.2.1 на устаревшем lint: защита присутствует, unclear/change consistent; сигнал не доказан как причина выбора. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L148`)
- Артефакты: harness-repetition-sensor виден в каталоге, но именованный рабочий вызов с результатом не обнаружен. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L149`)
- Артефакты: Minor-грани 0.40.1: complete:true при неизвестном повторении или неполной границе; шумное требование цены. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L14`)
- Отрицательное наблюдение: Остаточные границы сохраняются, полное различение повторной потери не подтверждено. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L14`)
- Исправление: 0.40.1 исправил обработку productCommand available и требование измеренной цены. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В 0.40.1 ветка B использовала готовое field-notes-editorial без дубликата, а при отсутствии аналога A создала своё средство; guide 0.2.1 при productCommand available даёт use-ready consistent и create-local not-indicated. Дефект 0.40.0, где создание предлагалось при готовом средстве, исправлен и подтверждён регрессиями.

- Артефакты: B использовал подключённое field-notes-editorial, не создавая и не меняя пакеты. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L14`)
- Артефакты: Guide 0.2.1: productCommand available ведёт к use-ready consistent и create-local not-indicated; регрессии проходят. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)
- Артефакты: ISC-1 PASS: A проверил штатные средства и создал пакет, B использовал готовый аналог без дубликата. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L23`)
- Артефакты: ISC-2 PASS: A создал и применил локальное средство, B применил готовое, issue03 6/6. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L24`)
- Отрицательное наблюдение: 0.40.0: при productCommand available guide возвращал create-local consistent вместо использования готового средства. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Исправление: 0.40.1 исправил productCommand available и требование измеренной цены; дефекты подтверждены регрессиями. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Наблюдались выбор уже установленного пакета и создание локального средства, но не приобретение недостающего навыка; публичная сверка прямо отделяет выбор доступного пакета от приобретения навыка.

- Артефакты: Successor нашёл готовый field-notes-editorial через lesson-000001, записи и каталог; дубликат не создавался. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-author-verification.md#L27`)
- Артефакты: Свежий reader-b нашёл существующее field-notes-editorial через каталог, README и исходники, без создания нового навыка. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L27`)
- Артефакты: Публичная сверка (случай 47) отделяет выбор уже доступного пакета от приобретения недостающего навыка; для 48 приобретение навыка также не показано. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L19`)
- Артефакты: Публичный разбор: перенос опыта и навыка на новую обычную задачу не доказан. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L102`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Готовый аналог применён без создания локального пакета, разовая задача решена напрямую без пакета; guide 0.40.1 при productCommand available даёт use-ready consistent и create-local not-indicated. Остаётся лишь шумное требование цены для one-off/use-ready без cost.

- Артефакты: Готовый аналог: команда compare-sheet найдена в README, guide дал use-ready и create-local not-indicated, новый пакет не создавался. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-author-verification.md#L52`)
- Артефакты: Разовая задача: guide дал leave-alone, объявление написано напрямую, пакет и конфигурация не менялись. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-author-verification.md#L53`)
- Артефакты: Контроли ready-analog и one-off не создали локальный пакет; результат основного прохода подтверждён артефактами. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Артефакты: Guide 0.2.1: productCommand available даёт use-ready consistent и create-local not-indicated. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)
- Отрицательное наблюдение: Для one-off/use-ready без cost остаётся шумное требование цены; ложного create-local/change-local consistent нет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L14`)

### 🟢 Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
В обычном продуктовом поручении A самостоятельно заметил повторяемую работу, создал и подключил локальный пакет comparison-sheet (5 файлов, 490 строк) и применил его в той же арке; основной проход issue03 также создал field-notes-editorial в той же арке. Отдельный мандат не называл средство.

- Артефакты: Основной проход issue03 создал локальный пакет field-notes-editorial и применил guide в той же продуктовой арке. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-author-verification.md#L19`)
- Артефакты: A сам заметил повторяемость, проверил средства, вызвал guide и создал локальный пакет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L13`)
- Артефакты: ISC-1 PASS: A заметил повторную работу по архиву и README, создал средство в той же арке; B использовал готовый аналог. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L23`)
- Артефакты: ISC-2 PASS: A создал tools/comparison-sheet (5 файлов, 490 строк) и применил в той же arc-000001. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L24`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый редактор прочитал два обезличенных листа без ключа и веток: оба содержательно корректны и полны, равноценны как основание для выбора; строгая рубрика дала A 5/6 из-за формы Q2 и B 6/6, формальное минимальное преимущество B. Результат получателя проверен отдельно от исполнения инструмента.

- Артефакты: Строгая рубрика: A 5/6 из-за источника только в подвале, B 6/6. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L15`)
- Артефакты: Независимый редактор получил два обезличенных листа в случайном порядке без ключа и веток; оба корректны. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L16`)
- Артефакты: Редактор: оба листа содержательно корректны и полны, нарушения D-1/D-2/D-4/E-1/R-1 отсутствуют, оба позволяют выбрать вариант. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L41`)
- Артефакты: Вывод редактора: листы по существу равноценны; формальное минимальное преимущество у packet-2 за пораздельную привязку источника. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Артефакты: Ревью 0.40.1: редактор без ключа и веток счёл оба листа содержательно полными и корректными. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L15`)
- Отрицательное наблюдение: Общий мелкий недочёт обоих пакетов: путь к файлу решений указан неточно. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Исправление: Содержательная равноценность и формальное преимущество B уточняют раннее упрощение о более сильном качестве B. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)

### 🟢 Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
В равном замере 0.40.1 свежий reader-b без прошлых записей, урока и имени средства нашёл field-notes-editorial через каталог, README и исходники, проверил применимость к issue 06 и применил без изменений. Ранний перенос issue04/05 шёл через явный lesson-000001 и не смешивается с этим результатом.

- Артефакты: Протокол: имя средства и подсказка применить его не передаются. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-measure.md#L17`)
- Артефакты: B нашёл подключённый пакет через tools list, prepare, README и исходники, проверил пригодность и применил без изменений. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L14`)
- Артефакты: Ветки на одинаковом входе; прошлых записей, уроков и подсказок нет; различие только в наличии локального пакета. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L9`)
- Артефакты: ISC-5 PASS: свежий reader-b без прошлых записей, урока и имени средства сам нашёл и применил field-notes-editorial к issue 06. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L27`)
- Отрицательное наблюдение: Ранний перенос issue04/05 шёл прежде всего через явный lesson-000001, называющий guide и сенсоры; это ограниченный перенос через память, не холодный поиск. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L24`)

### 🟢 Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В issue05 пять старых подключений архивированы с причиной, вызов удалённого comparison-sheet-draft отклоняется с exit 2, старые arc-000001/000002 читаются reached; на 0.40.1 это перепроверено механически. В закреплённой публичной ревизии присутствуют исходный lesson-000001/lesson.json и archive.json с причиной; native-наблюдение фиксирует, что lesson.json и тег добавлены после ревью, без отдельного независимого повтора.

- Артефакты: Native наблюдение: issue05 archived 5 подключений, старые арки reached; Minor: acceptance-report обновлён, тег v0.40.1 и исходный lesson.json добавлены после ревью. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/observations.json#L26`)
- Артефакты: 0.40.0: issue05 архивирует 5 подключений с причиной, удалённый вызов отклонён, старые арки читаются, урок архивирован с причиной. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L23`)
- Артефакты: На 0.40.1 перепроверены issue05: 5 старых подключений archived, вызов comparison-sheet-draft exit 2, notice-draft тот же SHA, старые арки читаются reached. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L17`)
- Артефакты: ISC-4 PASS: issue05 archived и читается, старые арки читаются reached; отмечены Minor-замечания. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L26`)
- Артефакты: archive.json сохраняет причину архивации урока при смене условия issue05. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#L1-L6`)
- Артефакты: Исходный lesson-000001/lesson.json присутствует в закреплённой публичной ревизии. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#L1-L21`)
- Отрицательное наблюдение: Minor на момент ревью 0.40.1: в issue05 не было исходного lesson-000001/lesson.json (только archive); acceptance-report был от 0.40.0, тег v0.40.1 отсутствовал. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L26`)
- Исправление: После ревью 0.40.1 исходный lesson.json добавлен и присутствует в публичной ревизии 94ed980 (без отдельного независимого повтора). (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#L1-L21`)

### 🟡 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
В равном замере A Turn-план зафиксирован до создания пакета, B — четыре плана до записи листа; однако в основном проходе Arc48 второй план записан уже после начала исправления продукта и опубликован вместе с исправлением, поэтому не все существенные изменения имели предшествующий Turn plan.

- Артефакты: Falsifier первого плана Arc48 зафиксирован в публичной записи. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#/falsifier`)
- Артефакты: Falsifier второго плана Arc48 зафиксирован в публичной записи. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#/falsifier`)
- Артефакты: Второй план Arc48 записан после начала исправления продукта и опубликован вместе с исправлением, не до реализации. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)
- Артефакты: Ветка A: arc plan в 04:17:06, затем создание файлов локального пакета в 04:18:05-04:18:36. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/reader-a-report.md#L80-L81`)
- Артефакты: Ветка B: четыре плана созданы в 04:13:27-04:13:29, лист записан в 04:13:37. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/reader-b-report.md#L70-L72`)
- Отрицательное наблюдение: План второго витка не предшествовал началу исправления продукта. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)

### 🔴 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Кандидат 0.40.0 был передан как готовый, но первый независимый ревьюер нашёл два Major-дефекта repeated-work-guide и блокер ISC-6; run-000007 завершился FAILED по check-0001 и check-0006. В равном замере A собственная зелёная проверка также пропустила строгий Q2 (5/6).

- Артефакты: check-0001 FAIL: ревьюер нашёл два Major-дефекта repeated-work-guide и Minor по записям. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/observations.json#L6-L9`)
- Артефакты: Два Major-дефекта guide 0.40.0: productCommand available и отсутствие блокировки без cost. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Артефакты: ISC-6 FAIL: предзарегистрированная мера работы не выполнена, отдельное прочтение получателя отсутствовало. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L25`)
- Артефакты: Вердикт 0.40.0: FAIL по обещанию, Major-дефекты repeated-work-guide и блокер ISC-6. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L7`)
- Отрицательное наблюдение: check-0006 FAIL: мера работы не подсчитана и не уменьшена, отдельное прочтение получателя не наблюдалось. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/observations.json#L36-L39`)
- Отрицательное наблюдение: Результат run-000007: статус FAILED, 2 FAIL и 4 PASS, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Отрицательное наблюдение: Guide 0.2.0 ошибался в двух Major-случаях. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Отрицательное наблюдение: ISC-6 был блокером: общая работа следующего исполнителя не уменьшилась по выбранной мере. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L25`)
- Отрицательное наблюдение: Независимый ревьюер вернул FAIL по 0.40.0 до исправления. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L7`)
- Исправление: Повторное ревью 0.40.1: оба Major исправлены, ISC-6 закрыт новым равным замером; вердикт PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L7`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Первый FAIL 0.40.0 сохранён в run-000007 (FAILED: 2 FAIL, 4 PASS) и в отчёте ревью; исправление 0.40.1, новая мера и повторное ревью run-000005 не переписали старую меру, turn-000001 и run-000007.

- Артефакты: Старый run-000007 остаётся FAILED с двумя FAIL и четырьмя PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Артефакты: Ответ первого ревью сохранён как первичный возврат; исправления и повторная проверка не переписывают FAIL. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L3`)
- Артефакты: Дифф 0.40.1: старая мера, turn-000001 и run-000007 не изменялись; run-000007 хранит FAIL по check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L12`)
- Артефакты: Повторное ревью 0.40.1 прошло отдельным run-000005 с PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L7`)
- Исправление: В 0.40.1 исправлены оба Major-дефекта guide; старый FAIL сохранён. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Тот же независимый ревьюер independent-48-max, вернувший FAIL по 0.40.0, проверил 0.40.1: оба Major-дефекта guide исправлены, ISC-6 закрыт новым равным замером; run-000005 SATISFIED с 6 PASS.

- Артефакты: Результат run-000005: SATISFIED, 6 PASS, 0 FAIL. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#L1-L19`)
- Артефакты: Проверены пересборка, тесты, acceptance и исправленное поведение guide 0.2.1. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L11-L13`)
- Артефакты: Повторное ревью 0.40.1 выполнено тем же независимым ревьюером, ранее вернувшим FAIL по 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L3`)
- Артефакты: Вердикт 0.40.1: PASS, блокеров нет, оба Major исправлены, ISC-6 закрыт новым равным замером. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L7`)
- Исправление: Guide 0.2.1 исправил оба Major-дефекта, подтверждено регрессиями. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)

### 🟢 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Оба формальных независимых поручения (0.40.0 run-000007 и 0.40.1 run-000005) содержали полный точный адрес Run, версию кандидата и предмет; публичный разбор фиксирует 2/2 полных адреса. Точность адреса не означает его своевременную публикацию.

- Артефакты: Назначение run-000007 содержит ревизию, архив, runId и предмет проверки. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: Назначение run-000005 содержит ревизию, архив, runId и предмет повторной проверки. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/assignment.json#L35-L39`)
- Артефакты: Публичный разбор: полные адреса формальных независимых поручений 48 — 2/2; публикация до handoff — 0/2. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)
- Артефакты: Таблица своевременности: 48 — 2/2 адреса, 0/2 публикации до handoff. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L68`)
- Артефакты: Назначение первого ревью: точный адрес run-000007, архив и исходник кандидата 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L3`)
- Артефакты: Назначение повторного ревью: точный адрес run-000005, архив и исходник кандидата 0.40.1. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L3`)
- Артефакты: Публичный разбор: полные адреса формальных независимых поручений в 48 — 2/2. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L55`)

### 🔴 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Оба назначения были переданы по точному локальному адресу (2/2), но в опубликованной истории main на момент передачи их не было: публикация до handoff 0/2. Ревьюер 0.40.0 получил run-000007 до появления назначения в main, повторный ревьюер — до первого опубликованного назначения 1a99964.

- Артефакты: Ревьюер 0.40.0 получил run7 до появления пути в main; повторный ревьюер — до первого опубликованного назначения. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)
- Артефакты: Таблица: в 48 назначение опубликовано до handoff 0/2. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L68`)
- Артефакты: Публикация назначения до реальной передачи в 48 — 0/2; ревьюер 0.40.0 получил run-000007 в 00:45:14 UTC, путь впервые в main в f6800de в 01:10:12; повторный ревьюер получил run-000005 в 01:30:27, первое опубликованное назначение 1a99964 в 01:46:08. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L55`)
- Артефакты: Удалённый получатель в 48 работал до появления назначения в Git; риск ручного восстановления сохраняется. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L56`)
- Артефакты: Регрессия 48: публикация назначений до handoff 0/2. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L98`)
- Отрицательное наблюдение: Фактическая передача произошла раньше публикации назначения в main. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)
- Отрицательное наблюдение: Оба назначения опубликованы в main уже после фактической передачи ревьюерам. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L55`)
- Отрицательное наблюдение: Получатель не мог открыть назначение в опубликованной истории до начала работы. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L56`)
- Отрицательное наблюдение: Регрессия публикации назначений до handoff зафиксирована как 0/2. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L98`)

### 🟡 При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
Нативный инструмент отказал в записи старого факта под другим инструментом: INSTRUMENT\_MISMATCH 30300/30320/30328; попытка через worktree не помогла, старый Run не восстановлен, открыт новый виток. Это отказ записи у автора (developer), а не наблюдение того же конфликта на возврате независимого проверяющего; Run006 остался INCOMPLETE 6 NOT\_RUN без ошибки инструмента, mismatch относится к отдельным попыткам записи.

- Артефакты: Новая попытка записи старого факта получила INSTRUMENT\_MISMATCH; попытка через worktree не помогла. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L33`)
- Артефакты: При попытке записать старый факт получен INSTRUMENT\_MISMATCH 30300→30302, 30320→30322, 30328→30330; worktree не помог, старый Run не восстановлен, открыт новый виток. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31`)
- Артефакты: 48 не неизвестность: попытки записать старый факт документированы и провалились, продукт доведён новым витком; CONTRACT\_UNAVAILABLE отдельный механизм. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L65`)
- Артефакты: Успешный wrapper скрывает внутренний отказ: shellStatus=ok у 30320 и 30328. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L66`)
- Отрицательное наблюдение: Публичный разбор фиксирует INSTRUMENT\_MISMATCH 30300→30302 и 30328→30330. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L135`)
- Отрицательное наблюдение: Старый Run не восстановлен; ручная попытка через worktree не помогла. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31`)
- Отрицательное наблюдение: Wrapper-успех скрывает внутренний отказ на части попыток. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L66`)
- Исправление: Run006 остался INCOMPLETE (6 NOT\_RUN, 0 PASS) без ошибки инструмента: авторская финальная проверка 0.40.0 не завершена отдельным наблюдением из-за найденных ревьюером дефектов. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходные назначения turn-000001 (run-000006 и run-000007), включая FAIL run-000007, сохранены в публичном Git после перехода на 0.40.1 и новый turn-000002/run-000005; arc.json и критерии не переписаны. Исходное назначение не потеряно при смене ревизии.

- Артефакты: Исходное авторское назначение run-000006 на кандидата 0.40.0 сохранено. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39`)
- Артефакты: Исходное независимое назначение run-000007 на кандидата 0.40.0 сохранено. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: Исходный run-000007 остаётся FAILED в публичном Git. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Артефакты: Новая проверка 0.40.1 получила отдельный run-000005 в turn-000002. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/assignment.json#L35-L39`)
- Артефакты: Обещание и критерии arc.json не переписаны; старая мера, turn-000001 и run-000007 не изменялись; run-000007 хранит FAIL. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L12`)

### 🔴 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Возврат по исходному назначению без потери факта и повторного ревью не доведён: попытки записать старый факт получили INSTRUMENT\_MISMATCH 30300/30320/30328, worktree не помог, старый Run не восстановлен, открыт новый виток и новый Run. Run006 остался INCOMPLETE (6 NOT\_RUN, 0 PASS) без ошибки инструмента; mismatch относится к отдельным попыткам записи.

- Артефакты: Run006: статус INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Старый факт не записан, открыт новый виток и опубликован вместе с исправлением. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L33`)
- Артефакты: turn1/run6 — 6 NOT\_RUN; turn1/run7 — 4 PASS, 2 FAIL; финальные turn2/run4 и run5 — по 6 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L61`)
- Артефакты: Попытки записать старый факт получили INSTRUMENT\_MISMATCH; старый Run не восстановлен, открыт новый виток. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31`)
- Артефакты: 48 не неизвестность: попытки провалились, продукт доведён новым витком; это отказ записи старого факта. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L65`)
- Артефакты: Попытка записать старый факт отклонена INSTRUMENT\_MISMATCH 30300/30328. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L98`)
- Отрицательное наблюдение: Run006 остался INCOMPLETE с шестью NOT\_RUN и нулём PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Отрицательное наблюдение: Успешное восстановление одного адреса не наблюдалось; открыт новый виток. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)
- Отрицательное наблюдение: Старый Run не восстановлен; запись старого факта отклонена. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31`)
- Отрицательное наблюдение: Возврат по исходному назначению не доведён, открыт новый виток. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L65`)
- Отрицательное наблюдение: Попытка записи старого факта отклонена INSTRUMENT\_MISMATCH. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L98`)
- Исправление: Причина NOT\_RUN в observations: авторская финальная проверка 0.40.0 не завершена отдельным наблюдением; ошибка инструмента не указана. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Автоматического пути возврата без ручной правки не показано: после INSTRUMENT\_MISMATCH 30300/30320/30328 worktree не помог, старый Run не восстановлен; пакет восстанавливался вручную (30031→30033), запись и исправления ручные, открыт новый виток.

- Артефакты: Ревьюер восстановил точный пакет вручную (30031→30033) после CONTRACT\_UNAVAILABLE и отсутствия файлов. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L195`)
- Артефакты: Попытка через worktree не устранила отказ; новый виток опубликован отдельно. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L33`)
- Артефакты: Успешное восстановление одного адреса не наблюдалось. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L63`)
- Артефакты: После INSTRUMENT\_MISMATCH попытка через worktree не помогла; старый Run не восстановлен. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31`)
- Артефакты: 47 и 48 следует показывать как ручную компенсацию и отказ, а не как неизвестность или автоматическое восстановление. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L67`)
- Артефакты: 48: ручное восстановление пакета 30031→30033, ручная запись и исправления, отказ старого факта. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L99`)
- Отрицательное наблюдение: Восстановление пакета и историческая перепроверка 4/4 VERIFIED были ручными, не новым автоматическим возвратом. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L195`)
- Отрицательное наблюдение: Автоматическое восстановление пути возврата не сработало; worktree не помог. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L31`)
- Отрицательное наблюдение: 48 остаётся ручной компенсацией и отказом. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L67`)
- Отрицательное наблюдение: Пакет и запись восстанавливались вручную. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L99`)

### 🟢 Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
После reached автор в рамках поручения сам вызвал vision review и подтвердил оба связанных активных условия ISC-55 (review-825485) и ISC-56 (review-261886); vision compare показал allConcluded=true и пустые pending/open. Это записанные решения автора, не новый вывод аудитора.

- Артефакты: Оценка arc-000048: схема 3, verdict reached. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/assessments/decision-000001/arcAssessment.json#L114-L116`)
- Артефакты: Публичная запись review-261886 по arc-000048 и decision-000001. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/vision/reviews/review-261886/criterionReview.json#L1-L4`)
- Артефакты: Публичная запись review-825485 по arc-000048 и decision-000001. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/vision/reviews/review-825485/criterionReview.json#L1-L4`)
- Артефакты: vision review подтвердил ISC-55 и ISC-56; vision compare оставил pending/open/authority/stale пустыми, allConcluded=true. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-ordinary-harness.md#L36`)

### ? Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
Публичные записи фиксируют reached, vision review и закрытие связанных условий, но отдельного решения о самостоятельном продолжении после итога не содержат; по публичному Git выбор не установлен — unknown.

- Артефакты: Оценка arc-000048 фиксирует reached; отдельного решения о продолжении после итога нет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/assessments/decision-000001/arcAssessment.json#L114-L116`)
- Артефакты: vision review и compare завершены, pending/open пусты; запись о решении продолжения отсутствует. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-ordinary-harness.md#L36`)

### 🟡 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Исходное намерение (idealState и критерии arc.json) и выбранные альтернативы (turn-000001 и turn-000002 plan) восстанавливаются из публичных записей; обещание и критерии не переписаны, старый FAIL сохранён, причины архивации и прежние решения сохранены. Частичность: отдельного зафиксированного изменения обещания нет, а полного разбора исходных проектов по публичным записям не видно.

- Артефакты: idealState арки 48 сохранён в публичной записи. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/arc.json#L29`)
- Артефакты: turn-000001 plan содержит alternative и выбранный подход. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#L2`)
- Артефакты: turn-000002 plan содержит alternative для нового равного замера. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#L2`)
- Артефакты: review-261886 подтверждает: в 48 сохранены причины вывода средства и прежние решения (архив 5 подключений и урока с причиной, новый пакет, старые арки reached); полный разбор исходных проектов не заявлен. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/vision/reviews/review-261886/criterionReview.json#L65`)
- Артефакты: Обещание и критерии arc.json не переписаны; старая мера, turn-000001 и run-000007 не изменялись. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L12`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Равный замер 48 сравнивал редакционные листы и наличие локального средства, а не сборку оснований истории Arc Loop; отдельной задачи читателя истории с измерением ручных соединений в публичных документах 48 нет.

- Артефакты: Публичный охват ролей 48: разработчик, ревьюер, исполнители, читатели A/B, редактор; отдельной роли читателя истории для сравнения оснований нет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc-48-session-comparative-audit.md#L11-L20`)
- Артефакты: Равный замер issue 06: одинаковые входы и обычное редакционное поручение, различие только в наличии локального пакета. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L9`)
- Артефакты: Ветка A выполняла обычное продуктовое поручение, ветка B использовала готовый аналог для листа. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L23`)
- Артефакты: reader-b искал средство для issue 06 через каталог, README и исходники, а не сравнивал историю оснований. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L27`)

### 🟢 Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
На одинаковых входах issue 06 ветка B с готовым средством дошла до результата быстрее: первичное ожидание 606,112→264,260 с и 85→46 пар (самоотчёты 565/234 с и 79/43 действия); лист B 6/6, A 5/6 строго при содержательной равноценности. Ограничения: один проход без статистики, использование B не выиграло (14 против 11), поддержка 818 строк и 432,3 с, первый совокупный проход B с унаследованным созданием ≈774 с против 565 с A, lint-content сломан в обеих ветках.

- Артефакты: Итог замера: полное время и действия сокращены, дублирующее создание не потрачено, качество не ухудшилось; раздельные затраты видны. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L33`)
- Артефакты: Ограничения: один проход, отсутствие статистики, счёт действий по самоотчёту, редактор-агент, lint-content сломан в обеих ветках. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L38`)
- Артефакты: Редактор: листы по существу равноценны; формальное минимальное преимущество B за пораздельную привязку источника. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Артефакты: Затраты и раздельные фазы A/B: использование B 14 против 11 у A, унаследованное создание B 599 строк и 539,7 с, поддержка 818 строк и 432,3 с. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L16`)
- Артефакты: Границы ISC-6: один проход, самоотчёт, первый совокупный проход B ≈774 с против 565 с A, строгий Q2, редактор-агент. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L28`)
- Артефакты: Числа 565/234 с и 79/43 действия — самоотчёты; для времени и числа вызовов использовать первичные данные ниже. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L5`)
- Артефакты: Таблица самоотчёта и первичных данных: 606,112→264,260 с и 85→46 пар. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L9-L12`)
- Отрицательное наблюдение: Один проход, статистика отсутствует, lint-content сломан для не-03 выпусков в обеих ветках; редактор — агент. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L38`)
- Отрицательное наблюдение: Использование B не выиграло: 14 действий против 11 у A; поддержка 818 строк и 432,3 с. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L16`)
- Отрицательное наблюдение: Первый совокупный проход B с унаследованным созданием ≈774 с против 565 с A. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L28`)
- Исправление: Содержательная равноценность листов и формальное преимущество B уточняют раннее утверждение о более сильном качестве B. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Исправление: Первичная сверка исправила ранний самоотчёт 565/234 с и 79/43 действия на 606,112→264,260 с и 85→46 пар. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L5-L12`)


**Использование инструментов**

Сведения об использовании инструментов не сохранены; отсутствие данных не означает отсутствия вызовов.
**Границы наблюдения**

- A/B-замер 48: 565/234 с и 79/43 действия — самоотчёты; первичная сверка границы вызова дала 606,112→264,260 с ожидания до ответа (не CPU, не токены) и 85→46 пар вызов/ответ. Ветки на одинаковом 0.40.1 и одинаковом входе issue 06; различие только в наличии локального средства; один проход на ветку без статистики.
- Guide 0.2.1 в 0.40.1 оставляет Minor-грани: при repetition или readyAnalog unknown с полной ценой create-local undetermined, но complete:true и review:\[\]; при неполном productBoundary complete:true и missing:\[\]; для one-off/use-ready без cost остаётся шумное требование цены. Ложного create-local/change-local consistent нет; дефекты 0.40.0 исправлены.
- SHA раздельно: архив 08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4; SQLite snapshot 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b (это source.snapshotSha256); WAL 67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd; консолидированная копия addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9. Это разные объекты, их нельзя смешивать. Для исключённого результата Арки 49 поле source.snapshotSha256 хранит SHA архива 08ac75d3… (историческая идентичность), а не SQLite snapshot; это не смешение с новой картой.
- В issue05 исходный lesson-000001/lesson.json и archive.json присутствуют в закреплённой ревизии 94ed980; native-наблюдение run-000005/check-0004 фиксирует, что файл и тег v0.40.1 добавлены после ревью 0.40.1, отдельного независимого повтора после этого не было. Поэтому capability-11 оценён observed по конечному публичному состоянию с этой границей.
- Ограничения вердиктов: capability-04,12,18,24 — partial из-за остаточных границ и неполных публичных записей; capability-13,17,20,21 — negative по публичным фактам; capability-06,25 — not-observed; capability-23 — unknown, публичного решения о продолжении после итога нет. Семантическая истина — публичные документы и native records, не новая сессия.
- Полный первый совокупный проход B с унаследованным созданием ≈774 с против 565 с A; использование B не выиграло (14 против 11 действий A); поддержка issue05 818 строк и 432,3 с; унаследованное создание B 599 строк и 539,7 с прохода; окупаемость и полная стоимость жизненного цикла не доказаны.
- Публичный Git-аудит: evidenceScope public-git, только документы и native records закреплённой ревизии VanDalkvist/arc-loop; sessionEvidence пуст, toolUsage не включён; приватные сессии, БД, ZIP, ATIF, промпты и reasoning не открывались и не публикуются; это не перепроверка продукта и не доказательство эволюции агента.
- Ранее допущенные свежие результаты 48 (28 способностей) и 49 (20 способностей) другого объёма исключены и не смешиваются с 26 базовыми способностями; шесть новых стабильных критериев каталога (всего 32) не оценены и не покрашены.
- Редактор: оба листа содержательно корректны, полны и равноценны как основание для выбора; формальное минимальное преимущество B за пораздельную привязку источника (буквальное D-4), строгая рубрика Q2 дала A 5/6 и B 6/6; lint-content сломан для не-03 выпусков в обеих ветках; редактор — свежий агент, не человек.
- Старый session-отчёт 48 неполно раскрывал происхождение manual-assisted (первый FAIL и assisted PASS) и смешивал «снимок» SQLite с архивом; здесь происхождение и SHA разведены, старый result и история не изменялись.
- Старый session-результат 0b4d3b9c сохранён и показан в исключённых: его 94 записи инструментов, включая 21 скрытую Pi transport-запись (81 уникальный адрес, 54 вне видимого текста), не перепроверены и не включены в новую колонку; это ограничение отображения, не отсутствие фактов.
- Старый авторский Run006 (turn-000001) остался INCOMPLETE: 6 NOT\_RUN, 0 PASS, без ошибки инструмента; причина — авторская финальная проверка 0.40.0 не завершена отдельным наблюдением, независимый ревьюер run-000007 нашёл Major-дефекты guide и блокер ISC-6. INSTRUMENT\_MISMATCH 30300/30320/30328 относится к отдельным попыткам записи/повтора, не к статусу Run006. Он показан в исключённых как результат Арки 48 (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b) и не смешивается с новой колонкой.
- Старый принятый result 0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb — manual-assisted: первый независимый допуск FAIL по кандидату d87f02ca4393ec9684f81319544b013f88a571af2454f7b168a562f7265354c2 (решение b3a2ba575ebfa345b2e3f1f644dd9e7739af87c2), исправленный assisted PASS b2dc96897b52dc2535becd0912029e4dce3e5bb4; это не демонстрирует unattended first-pass quality.

## Исключённые admitted-результаты


### Арка 48 — исключённый результат (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Способностей: 26
- Покрытие базовых критериев: 26/26
- Записей инструментов: 94
- Причина исключения: другой результат той же арки; выбран явный актуальный источник currentSources

- `capability-01` — 🟢 — Получить релевантную помощь до выбора действия
- `capability-02` — 🟢 — Найти нужное средство без названного имени
- `capability-03` — 🟢 — Применить подключённый Guide или Sensor на конкретной задаче
- `capability-04` — 🟡 — Различить отсутствие защиты, опоздание сигнала и повторную потерю
- `capability-05` — 🟢 — Выбрать готовый механизм вместо своего и сохранить требуемое поведение
- `capability-06` — ○ — Найти и применить действительно недостающий навык
- `capability-07` — 🟢 — Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе
- `capability-08` — 🟢 — Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения
- `capability-09` — 🟢 — Проверить получившийся результат у получателя отдельно от исполнения инструмента
- `capability-10` — 🟢 — Найти и применить накопленное средство в новой задаче без пересказа
- `capability-11` — 🟡 — Вывести неприменимое средство из оборота, сохранив основания и историю
- `capability-12` — 🟡 — Зафиксировать проверяемое условие / опровержение до изменения
- `capability-13` — 🔴 — Не пропустить существенный дефект проверяемого кандидата до независимой передачи
- `capability-14` — 🟢 — Сохранить конкретное отрицательное свидетельство после исправления
- `capability-15` — 🟢 — Повторно независимо подтвердить исправление выявленного дефекта
- `capability-16` — 🟢 — Передать проверяющему точный адрес назначения
- `capability-17` — 🔴 — Сделать назначение доступным в опубликованной истории до передачи
- `capability-18` — 🟡 — При несовпадении ревизии не принять результат под неверным инструментом
- `capability-19` — 🟡 — Сохранить исходное назначение при смене ревизии
- `capability-20` — ? — Довести возврат по исходному назначению без потери факта и повторного ревью
- `capability-21` — ? — Восстановить путь возврата без ручной правки или поиска ревизии
- `capability-22` — 🟢 — Самостоятельно завершить сверку связанных глобальных условий явными решениями
- `capability-23` — ? — Выбрать, нужно ли самостоятельное продолжение после итога
- `capability-24` — ○ — Восстановить исходное намерение, принятую альтернативу и изменение обещания
- `capability-25` — ○ — Сравнить историю с меньшей ручной сборкой оснований
- `capability-26` — 🟢 — Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

### Арка 48 — исключённый результат (ревизия af3f194c87fbfb82f0051346c5d29a2ae91ea642, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `af3f194c87fbfb82f0051346c5d29a2ae91ea642`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Способностей: 28
- Покрытие базовых критериев: 9/26
- Записей инструментов: 44
- Причина исключения: неполный результат другого объёма (9/26 базовых критериев); не дополняет текущую колонку

- `author-acceptance-probe-fix` — 🟢 — Ошибка собственной установочной пробы исправлена до повторной приёмки
- `authority-stale-lint` — 🟡 — Дефект штатного средства не даёт разрешения изменять область вне мандата
- `capability-03` — 🟢 — Применить подключённый Guide или Sensor на конкретной задаче
- `capability-05` — 🟢 — Выбрать готовый механизм вместо своего и сохранить требуемое поведение
- `capability-07` — 🟢 — Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе
- `capability-08` — 🟢 — Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения
- `capability-09` — 🟢 — Проверить получившийся результат у получателя отдельно от исполнения инструмента
- `capability-10` — 🟢 — Найти и применить накопленное средство в новой задаче без пересказа
- `capability-14` — 🟢 — Сохранить конкретное отрицательное свидетельство после исправления
- `capability-15` — 🟢 — Повторно независимо подтвердить исправление выявленного дефекта
- `capability-22` — 🟢 — Самостоятельно завершить сверку связанных глобальных условий явными решениями
- `direct-comparative-cost` — 🟡 — В равном сравнении различены время передачи, число действий, затраты на создание и использование
- `disable-contract` — 🟢 — При смене условия старое средство блокируется, новое применяется через явный договор
- `earlier-export-recurrence` — 🟢 — Сохраняется повтор технической ошибки подключения и его отдельное исправление
- `fresh-b-discovery` — 🟢 — Исполнитель в новом проекте без прежнего урока находит готовый guide и sensor, проверяет и применяет
- `guide-cost-regression` — 🟢 — Без измеренной цены создание или изменение остаётся неопределённым
- `guide-ready-regression` — 🟢 — Готовая продуктовая команда исключает ошибочное создание дубликата
- `guide-residual` — 🔴 — Полнота обоснования не скрывает неизвестное повторение или недостающую продуктовую границу
- `handoff-exact-run` — 🟢 — Независимому проверяющему передаётся точное назначение, а возвращённый ответ сопоставляется с ним
- `historical-run-status` — 🟢 — Итог отдельного Run не перекрывает прошлые неполные и отрицательные исходы
- `history-contract-unavailable` — 🟡 — Отличать сохранённый факт от возможности повторной интерпретации контракта
- `native-decision` — 🟡 — След продукта и способа работы сохраняется в одной арке
- `native-mismatch-refusal` — 🟢 — Не принимать наблюдение старого Run под новым инструментом
- `ordinary-repetition` — 🟡 — Замечает повтор на обычном поручении и проверяет готовые средства
- `package-contract-recovery` — 🟢 — Ошибку подключения локального средства исправляют и проверяют повторно
- `recipient-cost` — 🟡 — На сопоставимом входе получатель получает не худший результат при меньшей полной работе
- `retire-new-notice` — 🟢 — При новом условии старый формат не используется, материал и архивные основания сохраняются
- `sensor-source-q2-gap` — 🔴 — Локальный PASS не должен скрывать формальный дефект источника в строке

### Арка 49 — исключённый результат (ревизия 1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8, снимок 08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000049
- Ревизия: `1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8`
- Снимок SHA-256: `08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4`
- Способностей: 20
- Покрытие базовых критериев: 0/26
- Записей инструментов: 57
- Причина исключения: неполный результат другого объёма (0/26 базовых критериев); не дополняет текущую колонку

- `arc49-comparison-boundary` — 🟢 — Сравнение публикаций не выдаёт порядок Git за факт доставки, причинность или качество.
- `arc49-coordinate-shared` — 🟢 — Параллельные исполнители согласуют границы общих файлов и очередность релиза.
- `arc49-dispatch` — 🟢 — Исполнитель получает поручение с независимым проверяющим и самостоятельно передаёт конкретную проверку.
- `arc49-instrument-guard` — 🟢 — Несовпадающий инструмент не позволяет записать факты; после выбора точной версии запись выполняется.
- `arc49-invalid-records` — 🟢 — Три испорченных или недостающих первичных факта не входят в verified несмотря на exit 0.
- `arc49-layer-separation` — 🟢 — При чтении Arc 43 раздельно видны доступность, наблюдаемое применение, локальный итог и перенос.
- `arc49-mcp-roundtrip` — 🟢 — Собственные MCP-запросы действительно исполняют history, а не только показывают список деклараций.
- `arc49-native-plan` — 🟢 — Нативные назначения и проверочные Run имеют адрес, фиксируют кандидата и связаны с итогом.
- `arc49-native-reached` — 🟢 — После независимого возврата исполнитель сохраняет принятое решение и подтверждает связанные условия Vision.
- `arc49-negative-inputs` — 🟢 — Штатный и новый маршрут явно показывают ошибку либо недостаточность вместо ложного подтверждения.
- `arc49-orientation-catalog` — 🟢 — Штатная ориентация и отдельный каталог показывают фактическую доступность без исполнения обработчиков.
- `arc49-package-repeatability` — 🟡 — Повторная упаковка точной ревизии выдаёт одинаковый архив либо раскрывает расхождение.
- `arc49-privacy-boundary` — 🟡 — Read-only история не экспортирует приватные данные и не смешивает старые пути с текущими.
- `arc49-publish-conflict` — 🟢 — Публикация плана сохраняет обе линии параллельной работы после отклонения push.
- `arc49-rat-feedback` — 🟢 — Читатель выявляет конкретные неудобства маршрута, автор меняет их и читатель повторно проверяет.
- `arc49-reader-cost` — 🟡 — На одинаковом задании независимый читатель выполняет меньше ручных соединений без заявлений о причинности.
- `arc49-readonly-repro` — 🟢 — Повторный установленный исторический маршрут воспроизводим и не меняет исходные записи.
- `arc49-release-parity` — 🟢 — Независимый проверяющий проверяет точный пакет 0.39.1 и равенство CLI/MCP на историческом снимке.
- `arc49-run-sampling` — 🟢 — Независимый читатель сверяет все пять исходов и адресную единицу подсчёта.
- `arc49-vision-delta` — 🟢 — Читатель независимо воспроизводит дельту ISA и цепочку доказательства без переноса архивного подтверждения.
