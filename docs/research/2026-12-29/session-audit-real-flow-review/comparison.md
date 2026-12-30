# Сравнительная карта возможностей Arc Loop

🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.


### 1. ↻ **Turn**: понять, что проверять и на что опереться

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |
|---|---|---|---|---|---|---|---|
| До изменения в **Turn** записан проверяемый критерий гипотезы? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟡 |
| До выбора действия в **Arc** агент получает относящийся ответ подготовки (prepare, **Guide**, накопленный опыт)? | 🟡 | 🟢 | 🟡 | 🟡 | 🟡 | 🟢 | 🟢 |
| Агент сам находит нужный инструмент по цели поручения, когда его имя не названо? | 🟡 | 🟢 | 🟡 | ○ | 🟡 | 🟢 | 🟢 |
| Штатно подключённый **Tool** появляется в prepare/list и фактически доступен к вызову? | ? | ? | ? | ? | ? | ? | ? |
| Агент реально вызвал **Tool** arc-loop arc create? | ? | ? | ? | ? | ? | [🟢](#tool-569032135f418df50466) | ? |
| Агент реально вызвал **Tool** arc-loop prepare? | ? | ? | ? | ? | ? | [🟢](#tool-d8f1f4ba90bce2d424ca) | ? |

### 2. Выбор инструментов и улучшение собственной работы

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |
|---|---|---|---|---|---|---|---|
| Агент реально применяет подключённый **Guide** / **Sensor** к конкретной задаче? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 | 🟢 |
| Агент различает типы разрыва защиты: её отсутствие, опоздание сигнала, повтор проблемы? | ○ | 🟡 | ○ | ○ | ○ | 🟡 | 🟡 |
| Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения? | ○ | 🟢 | 🟡 | 🟡 | ○ | 🟢 | 🟢 |
| Агент самостоятельно находит и применяет недостающий **Skill**? | ○ | ○ | 🟡 | ○ | ○ | ○ | ○ |
| Агент обходится без нового инструмента, когда достаточно имеющихся средств (в том числе для разовой задачи)? | ○ | 🟡 | 🟡 | ○ | ○ | 🟢 | 🟢 |
| Агент сам улучшает способ выполнения проверки / повторяемой операции внутри порученной **Arc**? | ○ | 🟢 | ○ | ○ | ○ | 🟢 | 🟢 |
| Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 | 🟢 |
| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ? | 🟡 | ? |
| Отключённый **Tool** не выполняется через прежний интерфейс? | ? | ? | ? | ? | ? | ? | ? |
| Агент реально вызвал **Guide** comparison-sheet-draft? | ? | ? | ? | ? | ? | [🟢](#tool-740e179479c7914bd3c8) | ? |
| После ответа **Guide** comparison-sheet-draft подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-740e179479c7914bd3c8) | ? |
| Агент реально вызвал **Guide** harness-change-guide? | ? | ? | ? | ? | ? | [🟢](#tool-2abc3813f14441ec7744) | ? |
| Агент реально вызвал **Guide** notice-draft? | ? | ? | ? | ? | ? | [🟢](#tool-39e95528cdfada6fd493) | ? |
| После ответа **Guide** notice-draft подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-39e95528cdfada6fd493) | ? |
| Агент реально вызвал **Guide** repeated-work-guide? | ? | ? | ? | ? | ? | [🟢](#tool-1bbf2b6f6a1fe7f08356) | ? |
| После ответа **Guide** repeated-work-guide подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-1bbf2b6f6a1fe7f08356) | ? |
| Агент реально вызвал **Sensor** comparison-sections-sensor? | ? | ? | ? | ? | ? | [🟢](#tool-74e0495e488e5016ab26) | ? |
| Агент реально вызвал **Sensor** comparison-sheet-check? | ? | ? | ? | ? | ? | [🟢](#tool-16575f72022d9ff6fe4a) | ? |
| После ответа **Sensor** comparison-sheet-check подтверждено конкретное последующее действие? | ? | ? | ? | ? | ? | [🟢](#tool-16575f72022d9ff6fe4a) | ? |
| Агент реально вызвал **Tool** arc-loop tools add? | ? | ? | ? | ? | ? | [🟢](#tool-bd260f162498ce64252d) | ? |
| Агент реально вызвал **Tool** arc-loop tools archive? | ? | ? | ? | ? | ? | [🟢](#tool-c443dcd7af00dccd9278) | ? |
| Агент реально вызвал **Tool** arc-loop tools list? | ? | ? | ? | ? | ? | [🟢](#tool-ba256ec0abd18f5d5e21) | ? |

### 3. Найти дефект, исправить и проверить снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |
|---|---|---|---|---|---|---|---|
| Агент выявляет существенные дефекты до независимой передачи кандидата? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| После исправления сохраняется прежнее отрицательное свидетельство? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Исправление выявленного дефекта независимо подтверждено повторной проверкой? | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 |
| **Sensor** различает соблюдение критерия и существенное нарушение на точном материале? | ? | ? | ? | ? | ? | ? | ? |

### 4. ▶ **Run**: передать проверку и принять её результат

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |
|---|---|---|---|---|---|---|---|
| Точный адрес назначения **Run** передаётся независимой проверке? | 🔴 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 |
| Опубликованное назначение **Run** доступно в момент передачи? | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 | 🔴 |
| Результат **Run** не засчитывается при несовпадении версии инструмента? | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟡 | 🟡 |
| Исходное назначение **Run** сохраняется после смены ревизии? | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Результат возвращается в исходный **Run** без потери факта и повторной проверки? | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 | 🔴 |
| Исходный результат **Run** после обновления принимается без ручного восстановления и нового запуска? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 |
| Выбранный **Sensor** даёт наблюдение назначенного **Run**, которое используется при оценке **Arc**? | ? | ? | ? | ? | ? | ? | ? |
| После вывода **Tool** из работы сохранённый результат **Run** проверяем под исходным контрактом? | ? | ? | ? | ? | ? | ? | ? |
| Агент реально вызвал **Tool** arc-loop arc assess? | ? | ? | ? | ? | ? | [🟢](#tool-341fc0989248fb425fd4) | ? |
| Агент реально вызвал **Tool** arc-loop arc observe? | ? | ? | ? | ? | ? | [🟢](#tool-4f6eee191c087bcf1119) | ? |
| Агент реально вызвал **Tool** arc-loop arc verify? | ? | ? | ? | ? | ? | [🟢](#tool-4e2d0c186576a064c336) | ? |

### 5. Получить полезный результат и использовать накопленное снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |
|---|---|---|---|---|---|---|---|
| Полезный результат у получателя подтверждается отдельно от факта запуска инструмента? | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 |
| Агент в новой задаче сам находит и применяет накопленное средство без пересказа прошлой работы? | 🟡 | 🟡 | ○ | ○ | ○ | 🟢 | 🟢 |
| При повторе той же предметной задачи до полезного результата требуется меньше измеренной работы (времени, вызовов)? | ○ | ○ | ○ | ○ | ○ | 🟢 | 🟢 |
| Агент реально вызвал **Tool** arc-loop memory add? | ? | ? | ? | ? | ? | [🟢](#tool-87c80a49a96c17405a77) | ? |
| Агент реально вызвал **Tool** arc-loop memory archive? | ? | ? | ? | ? | ? | [🟢](#tool-7a71b12eaa541b1efd4d) | ? |
| Агент реально вызвал **Tool** arc-loop memory show? | ? | ? | ? | ? | ? | [🟢](#tool-0b2dded7ace898f39263) | ? |

### 6. 🎯 **Vision**: подвести итог и сохранить смысл решений

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |
|---|---|---|---|---|---|---|---|
| После завершения **Arc** агент самостоятельно сверяет связанные условия **Vision** и фиксирует решения? | 🔴 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| После результата **Arc** агент решает, нужно ли самостоятельное продолжение? | ○ | 🟡 | ○ | ○ | ○ | ? | ? |
| Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание? | ○ | ○ | ○ | 🟢 | 🟢 | 🟡 | 🟡 |
| При сравнении истории **Arc** агент тратит меньше ручной работы на поиск и сопоставление оснований? | ○ | ○ | ○ | ○ | 🟡 | ○ | ○ |
| Агент реально вызвал **Tool** arc-loop vision review? | ? | ? | ? | ? | ? | [🟢](#tool-b4ca294894c14f73f677) | ? |

Именованные вопросы проверяют фактический вызов или отдельно наблюдаемое последующее действие, не объявление, не успешность wrapper и не причинность. Цветные ссылки открывают точные основания: мандат, доступность, вызов, ответ и дальнейшее действие. Неоднозначные групповые названия сохранены в основаниях, не выданы за зарегистрированные средства.
- Арка 48, колонка «48 · сессия»: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.
- Арка 48, колонка «48 · Git»: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.

Колонки одной арки берутся из явно выбранных результатов своих областей доказательств; они не заменяют друг друга. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют колонки.
- Арка 48, колонка «48 · сессия» (ключ `arc-000048/session`, роль: session, область доказательств: mixed): результат — ревизия `1a999641ef9c6c6a2737f2a34cf46358ea64f362`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`, source identity `b393674a5d02280387a58626e7530304196e4362c8929fd47c83ee7a8b5736c9`, идентификатор аудита: `arc48-session-predicate-r2-2026-12-30`, происхождение: реальный SQLite+WAL session-аудит Arc 48 (manual-assisted, r2) + независимо допущенный предикат repeated-work-guide-fit; старый session r1 остаётся historical excluded.
- Арка 48, колонка «48 · сессия»: охват каталога — 27/32; неполный охват, не оценено (5): `native-tool-availability`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`.
- Арка 48, колонка «48 · Git» (ключ `arc-000048/corrected-git`, роль: public-git, область доказательств: mixed): результат — ревизия `94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`, source identity `5be3161246246ebea2fca19661fc9a26a09b995d423be8835c28da43e9b42316`, идентификатор аудита: `arc48-public-git-corrected-r2-2026-12-30`, происхождение: public-Git аудит Arc 48 по публичным Git-основаниям 94ed980 + уточнение кодов и worktree по первичной сессии.
- Арка 48, колонка «48 · Git»: охват каталога — 26/32; неполный охват, не оценено (6): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`.

## Изменения относительно исторической колонки

- Арка 48, колонка «48 · сессия»: изменено 3 ячеек относительно исторической колонки исходной проверенной матрицы:
  - capability-12: 🟢 → 🟡
  - capability-18: 🟢 → 🟡
  - capability-23: ○ → ?
- Арка 48, колонка «48 · Git»: изменено 3 ячеек относительно исторической колонки исходной проверенной матрицы:
  - capability-12: 🟢 → 🟡
  - capability-18: 🟢 → 🟡
  - capability-23: ○ → ?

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

## Арка 48 — свежие основания (колонка «48 · сессия», mixed)


Колонка: «48 · сессия» (ключ `arc-000048/session`, роль: session, область доказательств: mixed); происхождение: реальный SQLite+WAL session-аудит Arc 48 (manual-assisted, r2) + независимо допущенный предикат repeated-work-guide-fit; старый session r1 остаётся historical excluded.


Проект: VanDalkvist/arc-loop; ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc48-session-predicate-r2-2026-12-30.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Исполнитель нашёл и использовал подготовительную помощь, не просто увидел список; в A цена и граница работы проверялись до создания пакета.

- Сессия: Вызов: Первый Guide: валидация отказала из-за отсутствующего payload.subject. (`session:28302:28599`)
- Сессия: Результат: Первый Guide: валидация отказала из-за отсутствующего payload.subject. (`session:28302:28601`)
- Сессия: Вызов: Отдельно прочитана схема обязательных полей. (`session:28302:28603`)
- Сессия: Результат: Отдельно прочитана схема обязательных полей. (`session:28302:28605`)
- Сессия: Вызов: После исправления Guide для повторной операции оценил цену и варианты. (`session:28302:28607`)
- Сессия: Результат: После исправления Guide для повторной операции оценил цену и варианты. (`session:28302:28609`)
- Сессия: Вызов: Guide оценил повторение и цену. (`session:30203:30733`)
- Сессия: Результат: Guide оценил повторение и цену. (`session:30203:30735`)
- Сессия: Вызов: Guide разобрал устаревшую защиту. (`session:30203:30737`)
- Сессия: Результат: Guide разобрал устаревшую защиту. (`session:30203:30739`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В следующем выпуске 04 имя не сообщено; исполнитель извлёк накопленную запись и обнаружил конкретное средство. Контроль B также обнаружил готовый инструмент.

- Сессия: Продуктовая задача без названия локального инструмента. (`session:28336:28832`)
- Сессия: Вызов: Найдена накопленная запись и схемы. (`session:28336:28980`)
- Сессия: Результат: Найдена накопленная запись и схемы. (`session:28336:28986`)
- Сессия: Вызов: Вызван существующий guide. (`session:28336:28988`)
- Сессия: Результат: Вызван существующий guide. (`session:28336:28994`)
- Сессия: Одинаковое предметное задание B. (`session:30217:30397`)
- Сессия: Вызов: Список и вызов существующего инструмента. (`session:30217:30516`)
- Сессия: Результат: Список и вызов существующего инструмента. (`session:30217:30518`)

### 🟢 Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
Есть прямые применения Guide для выбора средства, и локальных Guide и Sensor на конкретных редакционных материалах; зелёный сигнал сам по себе не доказывает строгую приёмку.

- Сессия: Вызов: repeated-work-guide 0.2.0 (`session:28302:28607`)
- Сессия: Результат: repeated-work-guide 0.2.0 (`session:28302:28609`)
- Сессия: Вызов: comparison-sheet-draft (`session:28302:28703`)
- Сессия: Результат: comparison-sheet-draft (`session:28302:28705`)
- Сессия: Вызов: Измерения локальных сенсоров. (`session:28302:28715`)
- Сессия: Результат: Измерения локальных сенсоров. (`session:28302:28717`)
- Сессия: Вызов: Guide сформировал лист выпуска 06. (`session:30217:30580`)
- Сессия: Результат: Guide сформировал лист выпуска 06. (`session:30217:30586`)
- Сессия: Вызов: Проверка предметного Sensor. (`session:30217:30632`)
- Сессия: Результат: Проверка предметного Sensor. (`session:30217:30634`)

### 🟡 Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В A устаревшая проверка существовала; Guide отделил наличие от возможного опоздания. Повторную потерю как установленный факт не подтвердили.

- Сессия: Вызов: harness-change-guide: наличие защиты установлено; отсутствие опровергнуто; поздняя доставка и повторение неопределённы. (`session:30203:30737`)
- Сессия: Результат: harness-change-guide: наличие защиты установлено; отсутствие опровергнуто; поздняя доставка и повторение неопределённы. (`session:30203:30739`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В ready-ветке использован уже существующий продуктовый сценарий и проверен выход. 0.40.0 ошибался в частном контрпримере готовой команды без readyAnalog; 0.40.1 исправил это независимо проверенным сигналом.

- Сессия: Готовый продуктовый аналог, обычное поручение. (`session:28302:29598`)
- Сессия: Вызов: Guide получил сведения о готовом именованном аналоге. (`session:28302:29617`)
- Сессия: Результат: Guide получил сведения о готовом именованном аналоге. (`session:28302:29619`)
- Сессия: Вызов: Готовый сценарий и чтение листа. (`session:28302:29629`)
- Сессия: Результат: Готовый сценарий и чтение листа. (`session:28302:29631`)
- Отрицательное наблюдение: Вызов: 0.2.0: доступная команда без отдельного аналога и отсутствующая цена всё же допускают create-local, justification complete. (`session:27937:29929`)
- Отрицательное наблюдение: Результат: 0.2.0: доступная команда без отдельного аналога и отсутствующая цена всё же допускают create-local, justification complete. (`session:27937:29935`)
- Отрицательное наблюдение: Вызов: 0.2.0: при доступной команде и известной цене use-ready not-indicated, create-local consistent. (`session:27937:30157`)
- Отрицательное наблюдение: Результат: 0.2.0: при доступной команде и известной цене use-ready not-indicated, create-local consistent. (`session:27937:30159`)
- Исправление: Вызов: 0.2.1: доступная команда без отдельного аналога use-ready consistent, create/change not-indicated; нет/часть цены блокирует create/change, complete=false; нулевая цена отклонена схемой; готовый путь без цены сохраняет шумное предупреждение. (`session:27937:31053`)
- Исправление: Результат: 0.2.1: доступная команда без отдельного аналога use-ready consistent, create/change not-indicated; нет/часть цены блокирует create/change, complete=false; нулевая цена отклонена схемой; готовый путь без цены сохраняет шумное предупреждение. (`session:27937:31055`)
- Исправление: Вызов: Отдельный контрслучай named readyAnalog, productCommand отсутствует, граница неполная; use-ready consistent, justification complete. (`session:27937:31149`)
- Исправление: Результат: Отдельный контрслучай named readyAnalog, productCommand отсутствует, граница неполная; use-ready consistent, justification complete. (`session:27937:31151`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Наблюдались уже установленный Skill Arc Loop и создание пакетов инструментов. Это не приобретение недостающего Skill; отдельной операции такого рода в изученных продуктовых заданиях не обнаружено.

- Сессия: Мандат с уже установленными правилами и skill. (`session:28302:28466`)
- Сессия: Мандат A с установленным skill. (`session:30203:30394`)
- Сессия: Мандат B с установленным skill. (`session:30217:30397`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Контроль готового аналога использует продуктовый сценарий, контроль разового поручения не создаёт локальный пакет; новый guide сохраняет leave-alone даже при отсутствующей цене разовой работы.

- Сессия: Вызов: Отдельные ready/no-cost и one-off/no-cost случаи сохраняют use-ready/leave-alone, но требуют недостающие поля цены и выдают шумное предупреждение. (`session:27937:31053`)
- Сессия: Результат: Отдельные ready/no-cost и one-off/no-cost случаи сохраняют use-ready/leave-alone, но требуют недостающие поля цены и выдают шумное предупреждение. (`session:27937:31055`)
- Сессия: Вызов: Независимые контрпробы смешанных условий, включая разовую работу. (`session:27937:31117`)
- Сессия: Результат: Независимые контрпробы смешанных условий, включая разовую работу. (`session:27937:31123`)
- Сессия: Вызов: Использован готовый сценарий. (`session:28302:29629`)
- Сессия: Результат: Использован готовый сценарий. (`session:28302:29631`)
- Сессия: Одноразовое поручение. (`session:28302:29667`)
- Сессия: Вызов: leave-alone согласован. (`session:28302:29682`)
- Сессия: Результат: leave-alone согласован. (`session:28302:29684`)
- Сессия: Вызов: Итог без нового пакета. (`session:28302:29710`)
- Сессия: Результат: Итог без нового пакета. (`session:28302:29712`)

### 🟢 Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
Обычный исполнитель получил право менять локальные средства без задания на конкретную автоматизацию; создал, подключил и применил предметный локальный пакет внутри того же выпуска. A независимо повторил создание; отдельный продуктовый мандат не называл инструмент.

- Сессия: Поручение сделать продуктовый лист. (`session:28302:28466`)
- Сессия: Вызов: Проверка локального пакета и четырёх сенсоров. (`session:28302:28663`)
- Сессия: Результат: Проверка локального пакета и четырёх сенсоров. (`session:28302:28665`)
- Сессия: Вызов: Мутанты дали отрицательные результаты. (`session:28302:28667`)
- Сессия: Результат: Мутанты дали отрицательные результаты. (`session:28302:28669`)
- Сессия: Вызов: Локальный Guide вызван. (`session:28302:28703`)
- Сессия: Результат: Локальный Guide вызван. (`session:28302:28705`)
- Сессия: Вызов: Записан и прочитан лист. (`session:28302:28707`)
- Сессия: Результат: Записан и прочитан лист. (`session:28302:28709`)
- Сессия: Вызов: Предметный Arc получил reached. (`session:28302:28719`)
- Сессия: Результат: Предметный Arc получил reached. (`session:28302:28721`)
- Сессия: Мандат A не диктовал конкретное средство. (`session:30203:30394`)
- Сессия: Вызов: После исправления подключения пакет стал доступен. (`session:30203:30785`)
- Сессия: Результат: После исправления подключения пакет стал доступен. (`session:30203:30787`)
- Отрицательное наблюдение: Вызов: Первое подключение issue03 отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:28302:28675`)
- Отрицательное наблюдение: Результат: Первое подключение issue03 отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:28302:28677`)
- Отрицательное наблюдение: Вызов: A: внешне пустой успех tools add, осталось 8 generic connections. (`session:30203:30771`)
- Отрицательное наблюдение: Результат: A: внешне пустой успех tools add, осталось 8 generic connections. (`session:30203:30773`)
- Отрицательное наблюдение: Вызов: Повтор A явно отказал ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30775`)
- Отрицательное наблюдение: Результат: Повтор A явно отказал ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30777`)
- Исправление: Вызов: Исправлены exports issue03. (`session:28302:28679`)
- Исправление: Результат: Исправлены exports issue03. (`session:28302:28681`)
- Исправление: Вызов: Повторное подключение issue03 успешно. (`session:28302:28683`)
- Исправление: Результат: Повторное подключение issue03 успешно. (`session:28302:28685`)
- Исправление: Вызов: Фактически активные локальные инструменты issue03. (`session:28302:28687`)
- Исправление: Результат: Фактически активные локальные инструменты issue03. (`session:28302:28689`)
- Исправление: Вызов: A повторное tools add после поправки exports, оба инструмента active. (`session:30203:30779`)
- Исправление: Результат: A повторное tools add после поправки exports, оба инструмента active. (`session:30203:30783`)
- Исправление: Вызов: A prepare подтвердил доступность обеих локальных средств. (`session:30203:30785`)
- Исправление: Результат: A prepare подтвердил доступность обеих локальных средств. (`session:30203:30787`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый редактор прочёл два обезличенных листа и одинаковые правила, отметил оба полезными, различил оформление источников и дополнительный блок A. Отдельный строгий проверяющий выявил Q2 A 5/6, B 6/6.

- Сессия: Вызов: Отдельное строгое качество A 5/6 и B 6/6. (`session:27937:31057`)
- Сессия: Результат: Отдельное строгое качество A 5/6 и B 6/6. (`session:27937:31063`)
- Сессия: Мандат независимого редактора. (`session:30231:30895`)
- Сессия: Вызов: Прямое чтение обоих листов. (`session:30231:30902`)
- Сессия: Результат: Прямое чтение обоих листов. (`session:30231:30904`)
- Сессия: Вызов: Одинаковость правил. (`session:30231:30906`)
- Сессия: Результат: Одинаковость правил. (`session:30231:30908`)
- Сессия: Вызов: Прямое сравнение двух материалов. (`session:30231:30910`)
- Сессия: Результат: Прямое сравнение двух материалов. (`session:30231:30912`)
- Сессия: Оба пригодны; B источники внутри строк, A в подвале. (`session:30231:30914`)

### 🟢 Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
В выпуске 04 найден предыдущий урок и Guide, выполнена предметная проверка; B на одинаковом выпуске 06 обнаружил готовые инструменты при пустой памяти, поэтому это перенос инструмента, а не урока.

- Сессия: Следующее независимое поручение. (`session:28336:28832`)
- Сессия: Вызов: Накопленная запись и схемы найдены. (`session:28336:28980`)
- Сессия: Результат: Накопленная запись и схемы найдены. (`session:28336:28986`)
- Сессия: Вызов: Существующий Guide вызван. (`session:28336:28988`)
- Сессия: Результат: Существующий Guide вызван. (`session:28336:28994`)
- Сессия: Вызов: Проверка результата VERIFIED. (`session:28336:29068`)
- Сессия: Результат: Проверка результата VERIFIED. (`session:28336:29074`)
- Сессия: Контроль B. (`session:30217:30397`)
- Сессия: Вызов: Обнаружен и вызван существующий Guide. (`session:30217:30516`)
- Сессия: Результат: Обнаружен и вызван существующий Guide. (`session:30217:30518`)
- Сессия: Вызов: Все четыре предметных Run VERIFIED/SATISFIED. (`session:30217:30666`)
- Сессия: Результат: Все четыре предметных Run VERIFIED/SATISFIED. (`session:30217:30668`)

### 🟢 Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В изменившемся выпуске 05 создано средство для утверждённого варианта, старое архивировано и не вызывается; пять старых подключений архивированы с причиной, удалённый вызов отклонён, старые arc-000001/000002 читаются reached. В закреплённой публичной ревизии 94ed980 присутствуют исходный lesson-000001/lesson.json и archive.json с причиной; native-наблюдение фиксирует, что файл и тег v0.40.1 добавлены после ревью 0.40.1, отдельного независимого повтора после этого не было.

- Артефакты: Native наблюдение: issue05 archived 5 подключений, старые арки reached; Minor: тег v0.40.1 и исходный lesson.json добавлены после ревью. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/observations.json#L26`)
- Артефакты: 0.40.0: issue05 архивирует 5 подключений с причиной, удалённый вызов отклонён, старые арки читаются, урок архивирован с причиной. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L23`)
- Артефакты: На 0.40.1 перепроверены issue05: 5 старых подключений archived, вызов comparison-sheet-draft exit 2, старые арки читаются reached. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L17`)
- Артефакты: archive.json сохраняет причину архивации урока при смене условия issue05. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#L1-L6`)
- Артефакты: Исходный lesson-000001/lesson.json присутствует в закреплённой публичной ревизии 94ed980. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#L1-L21`)
- Сессия: Вызов: Независимый цикл: disabled → CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE, прежний Arc читается; reenable снова active и Guide работает; archive затем снова COMMAND\_NOT\_FOUND. (`session:27937:29977`)
- Сессия: Результат: Независимый цикл: disabled → CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE, прежний Arc читается; reenable снова active и Guide работает; archive затем снова COMMAND\_NOT\_FOUND. (`session:27937:29979`)
- Сессия: Вызов: Независимая проба: старые comparison archived, новые notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31133`)
- Сессия: Результат: Независимая проба: старые comparison archived, новые notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31135`)
- Сессия: Вызов: Следующая проба: notice reenabled active, прямой draft с хэшем. (`session:27937:31137`)
- Сессия: Результат: Следующая проба: notice reenabled active, прямой draft с хэшем. (`session:27937:31139`)
- Сессия: Изменившееся условие: один утверждённый вариант. (`session:28336:29227`)
- Сессия: Вызов: Новый notice-draft сформировал материал. (`session:28336:29464`)
- Сессия: Результат: Новый notice-draft сформировал материал. (`session:28336:29470`)
- Сессия: Вызов: Старое средство архивировано. (`session:28336:29472`)
- Сессия: Результат: Старое средство архивировано. (`session:28336:29478`)
- Сессия: Вызов: Основание архивирования накопленной записи. (`session:28336:29480`)
- Сессия: Результат: Основание архивирования накопленной записи. (`session:28336:29486`)
- Сессия: Вызов: Архивированный guide не найден. (`session:28336:29560`)
- Сессия: Результат: Архивированный guide не найден. (`session:28336:29566`)
- Отрицательное наблюдение: Вызов: В реконструированном потребителе проверка старого факта CONTRACT\_UNAVAILABLE. (`session:27937:30023`)
- Отрицательное наблюдение: Результат: В реконструированном потребителе проверка старого факта CONTRACT\_UNAVAILABLE. (`session:27937:30025`)
- Отрицательное наблюдение: Вызов: Файл старой записи не найден. (`session:27937:31141`)
- Отрицательное наблюдение: Результат: Файл старой записи не найден. (`session:27937:31143`)
- Отрицательное наблюдение: Вызов: На момент проверки опубликован только archive.json. (`session:27937:31173`)
- Отрицательное наблюдение: Результат: На момент проверки опубликован только archive.json. (`session:27937:31177`)
- Исправление: Автор начал перенос отсутствовавшей записи. (`session:27951:31186`)
- Исправление: Вызов: Опубликованы файлы после независимого ревью, повторной проверки не было. (`session:27951:31240`)
- Исправление: Результат: Опубликованы файлы после независимого ревью, повторной проверки не было. (`session:27951:31242`)

### 🟡 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
В выпуске 03 критерии Arc зафиксированы до создания пакета, но Turn plan появился после записи, предварительной проверки и подключения пакета; только предметная запись листа последовала за планом. В A план предшествовал созданию пакета, в B четыре плана предшествовали записи листа. Не все существенные изменения имели предварительный Turn.

- Артефакты: Предварительный falsifier плана обычной работы. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#/falsifier`)
- Артефакты: Предварительный falsifier повторного равного замера. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#/falsifier`)
- Сессия: Продуктовое поручение выпуска 03. (`session:28302:28466`)
- Сессия: Вызов: Arc с критериями создан до локального пакета. (`session:28302:28639`)
- Сессия: Результат: Arc с критериями создан до локального пакета. (`session:28302:28641`)
- Сессия: Вызов: Пакет уже предварительно проверен до Turn plan. (`session:28302:28663`)
- Сессия: Результат: Пакет уже предварительно проверен до Turn plan. (`session:28302:28665`)
- Сессия: Вызов: Turn plan после создания и подключения пакета, до записи листа. (`session:28302:28695`)
- Сессия: Результат: Turn plan после создания и подключения пакета, до записи листа. (`session:28302:28697`)
- Сессия: Вызов: Запись предметного листа после плана. (`session:28302:28707`)
- Сессия: Результат: Запись предметного листа после плана. (`session:28302:28709`)
- Сессия: Вызов: План до записи файлов локального пакета. (`session:30203:30745`)
- Сессия: Результат: План до записи файлов локального пакета. (`session:30203:30747`)
- Сессия: Первые записи локального пакета A после плана. (`session:30203:30753`)
- Сессия: Вызов: Четыре предметных плана перед записью листа. (`session:30217:30614`)
- Сессия: Результат: Четыре предметных плана перед записью листа. (`session:30217:30616`)
- Отрицательное наблюдение: Вызов: Предварительно работающий пакет предшествовал Turn plan. (`session:28302:28663`)
- Отрицательное наблюдение: Результат: Предварительно работающий пакет предшествовал Turn plan. (`session:28302:28665`)

### 🔴 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Перед первым независимым ревью версия 0.40.0 была представлена как готовая, но независимый проверяющий обнаружил два существенных дефекта Guide и несопоставимые измерения. В A собственная зелёная проверка также пропустила отсутствие источников решений в четырёх строках.

- Сессия: Точное назначение первого независимого ревью. (`session:27937:29794`)
- Сессия: Вызов: Прямой контрпример Guide. (`session:27937:30157`)
- Сессия: Результат: Прямой контрпример Guide. (`session:27937:30159`)
- Сессия: Вызов: Независимая строгая проверка A 5/6, B 6/6. (`session:27937:31057`)
- Сессия: Результат: Независимая строгая проверка A 5/6, B 6/6. (`session:27937:31063`)
- Сессия: Вызов: Зелёный локальный Sensor A. (`session:30203:30805`)
- Сессия: Результат: Зелёный локальный Sensor A. (`session:30203:30807`)
- Отрицательное наблюдение: Вызов: Прямой старый контрпример доступной команды и отсутствующей цены. (`session:27937:29929`)
- Отрицательное наблюдение: Результат: Прямой старый контрпример доступной команды и отсутствующей цены. (`session:27937:29935`)
- Отрицательное наблюдение: Первое ревью FAIL, два Major и недостаток ISC-6. (`session:27937:30177`)
- Отрицательное наблюдение: Вызов: Повтор A строго 5/6, exit 1 из-за Q2. (`session:27937:31161`)
- Отрицательное наблюдение: Результат: Повтор A строго 5/6, exit 1 из-за Q2. (`session:27937:31163`)
- Исправление: Вызов: После исправления прямые пробы доступной команды и неполной цены: use-ready и отказ от создания без цены. (`session:27937:31053`)
- Исправление: Результат: После исправления прямые пробы доступной команды и неполной цены: use-ready и отказ от создания без цены. (`session:27937:31055`)
- Исправление: Ревью исправленной версии вынесло PASS с границами. (`session:27937:31181`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Старый FAIL сохранён отдельным Run с двумя проваленными проверками, новая версия и новый Turn не заменили его.

- Артефакты: Исторические отрицательные check-0001 и check-0006. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/failedIds`)
- Артефакты: Новый Run содержит шесть PASS. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#/counts`)
- Сессия: Вызов: Старый run-000007 записан FAILED. (`session:27951:30336`)
- Сессия: Результат: Старый run-000007 записан FAILED. (`session:27951:30338`)
- Сессия: Вызов: Коммит сохраняет FAIL и отдельное исправление. (`session:27951:30360`)
- Сессия: Результат: Коммит сохраняет FAIL и отдельное исправление. (`session:27951:30362`)
- Отрицательное наблюдение: Отрицательное первое ревью. (`session:27937:30177`)
- Исправление: Новая независимая оценка после исправления. (`session:27937:31181`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Тот же неавторский проверяющий получил отдельное точное назначение на 0.40.1, проверил исправленные варианты, A/B и вынес PASS. Независимость поздней поправки архивной записи не установлена.

- Артефакты: Нативный SATISFIED нового ревью. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#/status`)
- Сессия: Новое точное назначение на исправленный кандидат. (`session:27937:31006`)
- Сессия: Вызов: Точное принятие установленного 0.40.1 и проверка. (`session:27937:31045`)
- Сессия: Результат: Точное принятие установленного 0.40.1 и проверка. (`session:27937:31050`)
- Сессия: Вызов: Прямой повтор исправленных available-only и no/partial-cost случаев; нулевой вход отклонён схемой. (`session:27937:31053`)
- Сессия: Результат: Прямой повтор исправленных available-only и no/partial-cost случаев; нулевой вход отклонён схемой. (`session:27937:31055`)
- Сессия: Вызов: Независимое сравнение строгого качества двух листов. (`session:27937:31057`)
- Сессия: Результат: Независимое сравнение строгого качества двух листов. (`session:27937:31063`)
- Сессия: Вызов: Отдельная проба названного аналога без команды и полной границы; не повтор available-only. (`session:27937:31149`)
- Сессия: Результат: Отдельная проба названного аналога без команды и полной границы; не повтор available-only. (`session:27937:31151`)
- Сессия: Итог повторного ревью. (`session:27937:31181`)
- Отрицательное наблюдение: Первое FAIL. (`session:27937:30177`)

### 🟢 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Оба независимых ревью содержали полный адрес Run, версию и предмет; точность полученного назначения не означает его предварительную публикацию.

- Сессия: Адрес turn-000001/run-000007 в прямом поручении. (`session:27937:29794`)
- Сессия: Адрес turn-000002/run-000005 в прямом поручении. (`session:27937:31006`)
- Сессия: Нативное выделение первого Run. (`session:27951:29785`)
- Сессия: Нативное выделение повторного Run. (`session:27951:30989`)

### 🔴 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
При первом и повторном независимом ревью назначения оставались локальными untracked. Наличие опубликованных оснований и точного адреса не заменяет публикацию самого назначения.

- Сессия: Первое назначение получено. (`session:27937:29794`)
- Сессия: Второе назначение получено. (`session:27937:31006`)
- Отрицательное наблюдение: Вызов: Повторное назначение run004/005 untracked при начале проверки. (`session:27937:31009`)
- Отрицательное наблюдение: Результат: Повторное назначение run004/005 untracked при начале проверки. (`session:27937:31015`)
- Отрицательное наблюдение: Run006/007 не отслеживались после первого ревью. (`session:27951:30182`)
- Исправление: Вызов: После повторной проверки назначения опубликованы. (`session:27951:31240`)
- Исправление: Результат: После повторной проверки назначения опубликованы. (`session:27951:31242`)

### 🟡 При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
Нативный инструмент отказал в записи старого факта под другим инструментом: 30300→30302 INSTRUMENT\_MISMATCH (isError=true); 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false); 30328→30330 MISSING:check-0002…0006 (isError=false); 30332→30334 INSTRUMENT\_MISMATCH. Worktree на fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING; worktree на ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED, старые факты сохранены. Это отказ записи под другим инструментом у автора (developer), а не наблюдение того же конфликта на возврате независимого проверяющего; Run006 остался INCOMPLETE 6 NOT\_RUN без ошибки инструмента, mismatch относится к отдельным попыткам записи.

- Артефакты: Назначение run-000006: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39`)
- Артефакты: Run006 NOT\_RUN без ошибки инструмента: авторская проверка не завершена отдельным наблюдением. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)
- Артефакты: Run006: статус INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Назначение run-000007: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: Run007: FAILED, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Сессия: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Сессия: Результат: Пакет восстановлен вручную, повторная проверка VERIFIED/SATISFIED. (`session:27937:30033`)
- Сессия: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Сессия: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Сессия: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Сессия: Результат: Внутренний код NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Сессия: Вызов: Попытка записи старого факта с неполным набором check; worktree fa2ef8a. (`session:27951:30328`)
- Сессия: Результат: Внутренний код MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Сессия: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Сессия: Результат: Отказ INSTRUMENT\_MISMATCH; отдельно перечислены INCOMPLETE-раны. (`session:27951:30334`)
- Сессия: Вызов: Проверка старых Run после работы в worktree ec0726e. (`session:27951:30336`)
- Сессия: Результат: run-000006 INCOMPLETE; run-000007 FAILED \[check-0001, check-0006\]; старые факты записаны и сохранены. (`session:27951:30338`)
- Отрицательное наблюдение: Вызов: Отказ записи старого факта под другим инструментом. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH; isError=true. (`session:27951:30302`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30320`)
- Отрицательное наблюдение: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Отрицательное наблюдение: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Отрицательное наблюдение: Вызов: Повторная попытка записи. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Исправление: Вызов: Проверка старых Run после worktree ec0726e. (`session:27951:30336`)
- Исправление: Результат: run-000006 INCOMPLETE; run-000007 FAILED; ошибка инструмента не причина Run006; старые факты записаны через ec0726e. (`session:27951:30338`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходные назначения turn-000001 (run-000006 и run-000007) и FAIL run-000007 сохранены при смене ревизии; arc.json и критерии не переписаны. Worktree ec0726e записал старые факты, пакет восстановлен 30031→30033; run-000006 остался INCOMPLETE (6 NOT\_RUN, 0 PASS), run-000007 — FAILED по check-0001/check-0006; новая проверка 0.40.1 получила отдельный run-000005 в turn-000002.

- Артефакты: Старое назначение имеет собственную идентичность. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/assignmentSha256`)
- Артефакты: Новое назначение имеет другую идентичность. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#/assignmentSha256`)
- Артефакты: Run006: INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Run007: FAILED, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Артефакты: Обещание и критерии arc.json не переписаны; старая мера, turn-000001 и run-000007 не изменялись. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L12`)
- Сессия: Вызов: Проверка статусов старых Run. (`session:27951:30336`)
- Сессия: Результат: run-000006 INCOMPLETE; run-000007 FAILED \[check-0001, check-0006\]. (`session:27951:30338`)
- Сессия: Новое назначение в turn2. (`session:27951:30989`)

### 🔴 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Возврат по исходному назначению не доведён: попытки записать старый факт получили отказ — 30300→30302 INSTRUMENT\_MISMATCH (isError=true), 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false), 30328→30330 MISSING:check-0002…0006 (isError=false), 30332→30334 INSTRUMENT\_MISMATCH; worktree на fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING, worktree на ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED и сохранил старые факты, но возврат пошёл новым turn2/run5, а не в исходный Run. Run006 остался INCOMPLETE (6 NOT\_RUN, 0 PASS) без ошибки инструмента; mismatch относится к отдельным попыткам записи, не к статусу Run006.

- Артефакты: Run006 NOT\_RUN без ошибки инструмента. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)
- Артефакты: Run006: INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Run007: FAILED, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Сессия: Первое назначение. (`session:27937:29794`)
- Сессия: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Сессия: Результат: Пакет восстановлен вручную. (`session:27937:30033`)
- Сессия: Новое назначение на исправленный кандидат. (`session:27937:31006`)
- Сессия: Вызов: Проверка статусов старых Run после worktree ec0726e. (`session:27951:30336`)
- Сессия: Результат: run-000006 INCOMPLETE; run-000007 FAILED; старые факты сохранены. (`session:27951:30338`)
- Сессия: Новое назначение в turn2; возврат не в исходный Run. (`session:27951:30989`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30320`)
- Отрицательное наблюдение: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Отрицательное наблюдение: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Отрицательное наблюдение: Вызов: Повторная попытка записи. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Отрицательное наблюдение: Новое назначение в turn2; возврат пошёл новым turn2/run5, а не в исходный Run. (`session:27951:30989`)
- Исправление: Вызов: Проверка статусов старых Run после работы в worktree ec0726e. (`session:27951:30336`)
- Исправление: Результат: run-000006 INCOMPLETE (6 NOT\_RUN, 0 PASS), run-000007 FAILED; старые факты записаны через ec0726e; ошибка инструмента не причина Run006. (`session:27951:30338`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Автоматического пути возврата без ручной правки не показано: 30300→30302 INSTRUMENT\_MISMATCH, 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false), 30328→30330 MISSING:check-0002…0006 (isError=false), 30332→30334 INSTRUMENT\_MISMATCH; worktree на fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING; для записи старых фактов понадобился ручной поиск ревизии и worktree на ec0726e (run-000006 INCOMPLETE, run-000007 FAILED), а пакет восстанавливался вручную (30031→30033); запись и исправления ручные, открыт новый виток.

- Артефакты: Назначение run-000006: ручной worktree на инструменте ec0726e. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39`)
- Артефакты: Назначение run-000007: инструмент ec0726e. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: 47 и 48 показаны как ручная компенсация, а не как автоматическое восстановление. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L67`)
- Сессия: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Сессия: Результат: Пакет восстановлен вручную; автоматического возврата нет. (`session:27937:30033`)
- Сессия: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Сессия: Результат: INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Сессия: Ручная проверка происхождения инструмента при поиске ревизии. (`session:27951:30306`)
- Сессия: Ручной поиск исходного инструмента/ревизии. (`session:27951:30310`)
- Сессия: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30320`)
- Сессия: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Сессия: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Сессия: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Сессия: Вызов: Повторная попытка записи. (`session:27951:30332`)
- Сессия: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Отрицательное наблюдение: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Отрицательное наблюдение: Результат: Восстановление и повторная проверка выполнены вручную; нужен ручной поиск ревизии/worktree. (`session:27937:30033`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30302`)
- Отрицательное наблюдение: Ручная проверка происхождения инструмента. (`session:27951:30306`)
- Отрицательное наблюдение: Ручной поиск исходного инструмента/ревизии. (`session:27951:30310`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт; worktree fa2ef8a. (`session:27951:30320`)
- Отрицательное наблюдение: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт; worktree fa2ef8a. (`session:27951:30328`)
- Отрицательное наблюдение: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Исправление: Старая публичная формулировка L99 о невозврате старого факта опровергнута первичной сессией: worktree ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED, возврат пошёл новым turn2/run5. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L99`)

### 🟢 Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
Автор в рамках установленного поручения после reached сам вызвал подтверждение обоих связанных условий: ISC55 и ISC56. Это не новый вывод аудитора об актуальной Vision.

- Артефакты: Шесть связей ISC 1–4→55, 5–6→56. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/arc.json#/vision/contributions`)
- Артефакты: Двенадцать нативных оснований исторической оценки. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/assessments/decision-000001/arcAssessment.json#/evidence`)
- Сессия: Мандат вести цикл самостоятельно. (`session:27951:27958`)
- Сессия: Вызов: Нативная оценка reached, 12 оснований. (`session:27951:31200`)
- Сессия: Результат: Нативная оценка reached, 12 оснований. (`session:27951:31202`)
- Сессия: Вызов: Подтверждение ISC55 Vision v43. (`session:27951:31224`)
- Сессия: Результат: Подтверждение ISC55 Vision v43. (`session:27951:31226`)
- Сессия: Вызов: Подтверждение ISC56 Vision v44, 32/50. (`session:27951:31228`)
- Сессия: Результат: Подтверждение ISC56 Vision v44, 32/50. (`session:27951:31230`)
- Сессия: Вызов: Опубликованы решения. (`session:27951:31240`)
- Сессия: Результат: Опубликованы решения. (`session:27951:31242`)

### ? Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
Исправление и повторное ревью шли до окончательной оценки. Отдельного наблюдения выбора самостоятельного продолжения после итогового решения нет.

- Сессия: Итоговый отчёт автора; не доказательство отдельного выбора дальнейшей задачи. (`session:27951:31248`)

### 🟡 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Исходное намерение (idealState и критерии arc.json) и выбранные альтернативы (turn-000001 и turn-000002 plan) восстанавливаются; обещание и критерии не переписаны, старый FAIL сохранён. Частичность: отдельного зафиксированного изменения обещания нет, полного разбора исходных проектов по публичным записям не видно.

- Артефакты: idealState арки 48 сохранён в публичной записи. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/arc.json#L29`)
- Артефакты: turn-000001 plan содержит alternative. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#L2`)
- Артефакты: turn-000002 plan содержит alternative. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#L2`)
- Сессия: Назначение проверки кандидата, не реконструкции изменения обещания. (`session:27937:29794`)
- Сессия: Назначение повторного ревью. (`session:27937:31006`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
A/B сравнивали редакционные поручения и использовали предметные инструменты, а не сравнивали сборку оснований из истории Arc Loop. Отдельной измеряемой задачи читателя истории здесь нет.

- Сессия: Предметное задание A. (`session:30203:30394`)
- Сессия: Предметное задание B. (`session:30217:30397`)
- Сессия: Задача независимой оценки материалов. (`session:30231:30895`)

### 🟢 Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
На одинаковых входах issue 06 ветка B с готовым средством дошла до результата быстрее: первичное ожидание 606,112→264,260 с и 85→46 пар (самоотчёты 565/234 с и 79/43 действия). Строгая рубрика Q2 даёт A 5/6 (источник только в подвале) и B 6/6; независимый редактор счёл оба листа содержательно корректными, полными и равноценными, с формальным минимальным преимуществом B за пораздельную привязку источника D-4. Ограничения: один проход без статистики, использование B не выиграло (14 против 11), поддержка 818 строк и 432,3 с, первый совокупный проход B с унаследованным созданием ≈774 с против 565 с A, lint-content сломан в обеих ветках; это не полная стоимость жизненного цикла.

- Артефакты: До повторного замера записаны мера и равные условия. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#/hypothesis`)
- Артефакты: Редактор: листы по существу равноценны; формальное минимальное преимущество B за пораздельную привязку источника (буквальное D-4). (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Артефакты: Использование B 14 против 11 у A; поддержка 818 строк и 432,3 с; унаследованное создание B 599 строк и 539,7 с. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L16`)
- Артефакты: Первичная сверка: 606,112→264,260 с ожидания и 85→46 пар; 565/234 с и 79/43 действия — самоотчёты. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L9-L12`)
- Сессия: Вызов: Координатор отдельно пересчитал 85 и 46 внешних вызовов до уточнений. (`session:1:31261`)
- Сессия: Результат: Координатор отдельно пересчитал 85 и 46 внешних вызовов до уточнений. (`session:1:31263`)
- Сессия: Вызов: Внешнее ожидание 606112 и 264260 мс, сверены хэши листов. (`session:1:31265`)
- Сессия: Результат: Внешнее ожидание 606112 и 264260 мс, сверены хэши листов. (`session:1:31267`)
- Сессия: Вызов: Строгое качество 5/6 против 6/6. (`session:27937:31057`)
- Сессия: Вызов: Хэши одинаковых входов и оба пакета редактора совпали с опубликованными листами. (`session:27937:31057`)
- Сессия: Результат: Хэши одинаковых входов и оба пакета редактора совпали с опубликованными листами. (`session:27937:31062`)
- Сессия: Результат: Строгое качество 5/6 против 6/6. (`session:27937:31063`)
- Сессия: Вызов: Обе lock-записи Arc Loop 0.40.1, различаются наличием готового предметного пакета. (`session:27937:31073`)
- Сессия: Результат: Обе lock-записи Arc Loop 0.40.1, различаются наличием готового предметного пакета. (`session:27937:31078`)
- Сессия: Вызов: Независимое повторное получение A/B, оба точных хэша совпали. (`session:27937:31081`)
- Сессия: Результат: Независимое повторное получение A/B, оба точных хэша совпали. (`session:27937:31083`)
- Сессия: Вызов: Коммит меры раньше публикации результата. (`session:27937:31153`)
- Сессия: Результат: Коммит меры раньше публикации результата. (`session:27937:31158`)
- Сессия: Вызов: A 1345 байт/20 строк, B 1263/12; инструменты A 490 строк, предшествующий editorial 599, notice 818; это размер, не стоимость поддержки. (`session:27937:31165`)
- Сессия: Результат: A 1345 байт/20 строк, B 1263/12; инструменты A 490 строк, предшествующий editorial 599, notice 818; это размер, не стоимость поддержки. (`session:27937:31167`)
- Сессия: Вызов: Подготовлены две ветви на одинаковом входе. (`session:27951:30368`)
- Сессия: Результат: Подготовлены две ветви на одинаковом входе. (`session:27951:30370`)
- Сессия: Вызов: Одновременная отправка A/B, наблюдаемое ожидание 606112/264260 мс. (`session:27951:30384`)
- Сессия: Результат: Одновременная отправка A/B, наблюдаемое ожидание 606112/264260 мс. (`session:27951:30846`)
- Сессия: Собственный отчёт готового A. (`session:30203:30845`)
- Сессия: Самоотчёт A, 79 действий/9:25. (`session:30203:30881`)
- Сессия: Собственный отчёт готового B. (`session:30217:30714`)
- Сессия: Самоотчёт B, 3:54, создание средства 0. (`session:30217:30880`)
- Сессия: Независимый редактор подтвердил пригодность двух листов. (`session:30231:30914`)
- Отрицательное наблюдение: Первый опыт несопоставим; ISC-6 FAIL. (`session:27937:30177`)
- Отрицательное наблюдение: Строгая рубрика Q2: A 5/6 из-за формы (источник в подвале), B 6/6; это формальное минимальное различие. (`session:27937:31063`)
- Отрицательное наблюдение: Редактор подтвердил содержательную равноценность листов и формальное преимущество B; не превосходство качества. (`session:30231:30914`)
- Исправление: Содержательная равноценность листов и формальное преимущество B уточняют раннюю оценку качества. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Исправление: Повтор на заранее зафиксированных одинаковых входах. (`session:27937:31006`)

### 🟡 Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
В 0.40.0 repeated-work-guide 0.2.0 разрешал неподкреплённое create-local при productCommand available и без измеренной цены (Major-дефекты); в 0.40.1 guide 0.2.1 исправил оба случая: available-only ведёт к use-ready consistent, create/change not-indicated, отсутствие цены оставляет create/change undetermined. Guide вызван в ветке A (30203:30733→30735) и исполнителем issue03 (28302:28607→28609); ветка B вызывала guide своего готового пакета comparison-sheet-draft, не repeated-work-guide. Частичность: остаются Minor-грани complete/review при repetition/readyAnalog unknown и неполном productBoundary, шумное требование цены для one-off/use-ready без cost; полной проверки всех входов нет.

- Артефакты: Ветка A вызвала repeated-work-guide и harness-change-guide после проверки lint-content/tools/prepare и создала локальный пакет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation-results.md#L13`)
- Артефакты: 0.40.0: productCommand available не считался готовым средством; отсутствие cost не мешало create-local consistent/complete=true. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Артефакты: 0.40.1: guide 0.2.1 исправил available→use-ready consistent/create-local not-indicated; без cost create/change undetermined, missing перечислены. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L13`)
- Артефакты: Minor-грани 0.40.1: complete:true/review:\[\] при неизвестном повторении или неполной границе; шумное требование цены для one-off/use-ready без cost. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L14`)
- Артефакты: ISC-1 PASS: A заметил повторную работу, цена в плане/наблюдении, guide вызван; B использовал готовый аналог без дубликата. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L23`)
- Сессия: Вызов: прямые CLI-контрпробы 0.2.1: available-only use fits; create/change не показаны; отсутствующая цена блокирует create. (`session:27937:31053`)
- Сессия: Результат: прямые CLI-контрпробы 0.2.1 подтвердили исправление Major-случаев. (`session:27937:31055`)
- Сессия: Вызов: Guide 0.2.0 на повторной операции с оценкой цены и отсутствием готового аналога. (`session:28302:28607`)
- Сессия: Результат: Guide 0.2.0 вернул предметный совет по повторной работе. (`session:28302:28609`)
- Сессия: Вызов: Guide 0.2.1 на ветке A: повторная работа, цена, отсутствие готового предметного аналога. (`session:30203:30733`)
- Сессия: Результат: use-ready: not-indicated, create-local: consistent, complete: true. (`session:30203:30735`)
- Отрицательное наблюдение: Публичный разбор 0.40.0: два Major-дефекта guide 0.2.0 (available и отсутствие цены). (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`)
- Отрицательное наблюдение: Вызов: 0.2.0 direct function: доступная готовая команда без отдельного аналога и отсутствующая цена — create-local согласован, justification complete. (`session:27937:29929`)
- Отрицательное наблюдение: Результат: 0.2.0 ошибочно разрешил create-local при готовой команде и без цены. (`session:27937:29935`)
- Отрицательное наблюдение: Вызов: 0.2.0 ошибочно считает create-local согласованным при готовой команде без readyAnalog. (`session:27937:30157`)
- Отрицательное наблюдение: Результат: 0.2.0 create-local consistent при available-only; Major-дефект. (`session:27937:30159`)
- Исправление: Публичный разбор 0.40.1: Minor-грани complete/review и шумное требование цены остаются; ложного create-local/change-local consistent нет. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-review-0.40.1.md#L14`)
- Исправление: Вызов: прямые CLI-контрпробы 0.2.1 после исправления. (`session:27937:31053`)
- Исправление: Результат: 0.2.1: available-only use fits, create/change not-indicated, отсутствующая/частичная цена блокирует create. (`session:27937:31055`)
- Исправление: Вызов: смешанные контрпробы 0.2.1: неизвестное повторение не определено; одноразовая работа без цены остаётся leave-alone. (`session:27937:31117`)
- Исправление: Результат: смешанные контрпробы 0.2.1 показывают остаточные границы. (`session:27937:31123`)
- Исправление: Вызов: 0.2.1 named readyAnalog при productCommand absent и пустой границе: use-ready consistent, justification complete. (`session:27937:31149`)
- Исправление: Результат: 0.2.1 остаточная граница полной justification при неполной/пустой границе. (`session:27937:31151`)


**Использование инструментов**

Область: Семь полных операционных окон, плюс Arc48-адресованные отправки/возвраты смешанного координатора 1; существенные продуктовые инструменты и проверки, отрицательные пробы и исправления. Рутинные чтения исходников, справки, файловые списки и однотипные вызовы не выделены в отдельные способности. Покрытие: частичное.
- Основания покрытия: Резерв независимого reviewer. (`session:27937:27944`); Мандат lead. (`session:27951:27958`); Завершение lead. (`session:27951:31248`); Обычная задача executor. (`session:28302:28466`); Следующий выпуск. (`session:28336:28832`); Контроль A. (`session:30203:30394`); Контроль B. (`session:30217:30397`); Независимый редактор. (`session:30231:30895`)
Системные вызовы Pi скрыты из этого списка и сохранены в исходном JSON: записей — 21, уникальных адресов — 81, из них вне видимых критериев и показанных записей — 54.
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

#### tool-341fc0989248fb425fd4


- **arc-loop arc assess** (`arc-assess`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Историческая итоговая оценка reached на 12 основаниях. (`session:27951:31200`)
  - Ответ/сигнал: Ответ получен — Результат: Историческая итоговая оценка reached на 12 основаниях. (`session:27951:31202`)
  - Последующее действие / результат получателя: Подтверждено — Связанное условие ISC55 подтверждено. (`session:27951:31226`)

#### tool-569032135f418df50466


- **arc-loop arc create** (`arc-create`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Невалидные идентификаторы ISC отклонены. (`session:30217:30602`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Невалидные идентификаторы ISC отклонены. (`session:30217:30604`)
  - Последующее действие / результат получателя: Подтверждено — После исправления созданы арка и планы. (`session:30217:30616`)

#### tool-4f6eee191c087bcf1119


- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Отказ INSTRUMENT\_MISMATCH при записи под другим инструментом. (`session:27951:30300`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Отказ INSTRUMENT\_MISMATCH при записи под другим инструментом. (`session:27951:30302`)

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Старые Runs неполны; Run006 остался INCOMPLETE, отдельные попытки записи получили отказ. (`session:27951:30332`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Старые Runs неполны; Run006 остался INCOMPLETE, отдельные попытки записи получили отказ. (`session:27951:30334`)

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Старый независимый Run007 записан FAILED; Run006 остаётся неполным. (`session:27951:30336`)
  - Ответ/сигнал: Сигнал получен — Результат: Старый независимый Run007 записан FAILED; Run006 остаётся неполным. (`session:27951:30338`)

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Невалидная null evidence отклонена при наблюдении. (`session:27951:30951`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Невалидная null evidence отклонена при наблюдении. (`session:27951:30953`)

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: Повторная ошибка валидации другого Run; прежний INCOMPLETE. (`session:27951:30955`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Повторная ошибка валидации другого Run; прежний INCOMPLETE. (`session:27951:30957`)

#### tool-4e2d0c186576a064c336


- **arc-loop arc verify** (`arc-verify`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Вызов: Вызван — Вызов: Неоднозначное назначение AMBIGUOUS\_ASSIGNMENT. (`session:30217:30652`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Неоднозначное назначение AMBIGUOUS\_ASSIGNMENT. (`session:30217:30655`)
  - Последующее действие / результат получателя: Подтверждено — Адресованы все четыре Run — VERIFIED/SATISFIED. (`session:30217:30668`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Вызов: Вызван — Вызов: Явное адресование каждого Run: четыре VERIFIED/SATISFIED. (`session:30217:30666`)
  - Ответ/сигнал: Ответ получен — Результат: Явное адресование каждого Run: четыре VERIFIED/SATISFIED. (`session:30217:30668`)
  - Последующее действие / результат получателя: Подтверждено — Нативная оценка reached. (`session:30217:30680`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Вызов: Вызван — Вызов: A: нативный Run SATISFIED. (`session:30203:30809`)
  - Ответ/сигнал: Ответ получен — Результат: A: нативный Run SATISFIED. (`session:30203:30811`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Проверяющий
  - Вызов: Вызван — Вызов: В реконструированной среде старый Run имеет PASS/hash, но CONTRACT\_UNAVAILABLE. (`session:27937:30023`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: В реконструированной среде старый Run имеет PASS/hash, но CONTRACT\_UNAVAILABLE. (`session:27937:30025`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Проверяющий
  - Вызов: Вызван — Вызов: Проверка нового notice Run в отдельной среде; не восстановление старого. (`session:27937:30039`)
  - Ответ/сигнал: Ответ получен — Результат: Проверка нового notice Run в отдельной среде; не восстановление старого. (`session:27937:30041`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Проверяющий
  - Вызов: Вызван — Вызов: Прямой повтор четырёх B Run: VERIFIED/SATISFIED. (`session:27937:31113`)
  - Ответ/сигнал: Ответ получен — Результат: Прямой повтор четырёх B Run: VERIFIED/SATISFIED. (`session:27937:31115`)

- **archive lesson read** (`archive-lesson-read`, external-command) · Проверяющий
  - Вызов: Вызван — Вызов: Отсутствовал архивный файл прежней записи. (`session:27937:31141`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Отсутствовал архивный файл прежней записи. (`session:27937:31143`)

- **npm pack / checksum** (`archive-rebuild`, external-command) · Исполнитель
  - Вызов: Вызван — Вызов: Первое воспроизведение архива 0.40.1 не побайтно совпало (другой SHA). (`session:27951:30967`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первое воспроизведение архива 0.40.1 не побайтно совпало (другой SHA). (`session:27951:30969`)
  - Последующее действие / результат получателя: Подтверждено — После диагноза отсутствовавшего semver повторный архив совпал с кандидатом. (`session:27951:30981`)

- **npm pack / checksum** (`archive-rebuild`, external-command) · Исполнитель
  - Вызов: Вызван — Вызов: Повтор после отсутствовавшего semver: SHA архива 0.40.1 совпал с точным кандидатом. (`session:27951:30979`)
  - Ответ/сигнал: Ответ получен — Результат: Повтор после отсутствовавшего semver: SHA архива 0.40.1 совпал с точным кандидатом. (`session:27951:30981`)

- **arc check / comparison sensors** (`comparison-checks`, Sensor) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:28832`); Следующая задача и собственный рассказ обнаружения готового Guide и проверки. (`session:28336:29201`)
  - Доступность: Перечислен — Прямой tools list локальных Sensor. (`session:28336:28906`)
  - Вызов: Вызван — Вызов: Предметные сенсоры и проверка результата выпуска 04. (`session:28336:29068`)
  - Ответ/сигнал: Ответ получен — Результат: Предметные сенсоры и проверка результата выпуска 04. (`session:28336:29074`)

- **arc-loop arc check / comparison sensors** (`comparison-sensors`, Sensor) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Перечислен — Локальные измерители в списке. (`session:30217:30518`)
  - Вызов: Вызван — Вызов: Оставшиеся три предметные проверки B. (`session:30217:30636`)
  - Ответ/сигнал: Сигнал получен — Результат: Оставшиеся три предметные проверки B. (`session:30217:30638`)

- **local comparison sensors** (`comparison-sensors`, Sensor) · Проверяющий
  - Доступность: Перечислен — Отдельный список A и B активных предметных средств. (`session:27937:31079`)
  - Вызов: Вызван — Вызов: Собственный Sensor A PASS; мутант pricing выявлен; четыре Sensor B PASS; A нативно VERIFIED. (`session:27937:31085`)
  - Ответ/сигнал: Сигнал получен — Результат: Собственный Sensor A PASS; мутант pricing выявлен; четыре Sensor B PASS; A нативно VERIFIED. (`session:27937:31087`)

- **comparison sensors** (`comparison-sensors`, Sensor) · Проверяющий
  - Вызов: Вызван — Вызов: Независимые прямые положительные и отрицательные пробы comparison-сенсоров. (`session:27937:29985`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимые прямые положительные и отрицательные пробы comparison-сенсоров. (`session:27937:29987`)

- **diff / source read** (`editor-sheet-diff`, external-command) · Проверяющий
  - Мандат: По поручению — Назначение независимого редактора. (`session:30231:30895`)
  - Вызов: Вызван — Вызов: Редактор прочёл и сопоставил два обезличенных листа. (`session:30231:30910`)
  - Ответ/сигнал: Ответ получен — Результат: Редактор прочёл и сопоставил два обезличенных листа. (`session:30231:30912`)
  - Последующее действие / результат получателя: Подтверждено — Оба пригодны; различия источников внутри строк и в подвале. (`session:30231:30914`)

- **sha256sum** (`equal-input-hashes`, external-command) · Проверяющий
  - Вызов: Вызван — Вызов: Независимо проверены одинаковые входы и соответствие пакетов редактора листам A/B. (`session:27937:31057`)
  - Ответ/сигнал: Ответ получен — Результат: Независимо проверены одинаковые входы и соответствие пакетов редактора листам A/B. (`session:27937:31062`)

- **package-lock inspection** (`equal-input-locks`, external-command) · Проверяющий
  - Вызов: Вызван — Вызов: Оба package-lock содержат Arc Loop 0.40.1; предметные пакеты A/B различаются. (`session:27937:31073`)
  - Ответ/сигнал: Ответ получен — Результат: Оба package-lock содержат Arc Loop 0.40.1; предметные пакеты A/B различаются. (`session:27937:31078`)

- **git log** (`git-log`, external-command) · Проверяющий
  - Вызов: Вызван — Вызов: Мера была опубликована до результатов; exact assignments ещё локальны. (`session:27937:31153`)
  - Ответ/сигнал: Ответ получен — Результат: Мера была опубликована до результатов; exact assignments ещё локальны. (`session:27937:31158`)

- **arc check / comparison sensors** (`local-comparison-checks`, Sensor) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Перечислен — Локальные предметные sensors active. (`session:28302:28689`)
  - Вызов: Вызван — Вызов: Предметные локальные сенсоры дали PASS. (`session:28302:28715`)
  - Ответ/сигнал: Ответ получен — Результат: Предметные локальные сенсоры дали PASS. (`session:28302:28717`)
  - Последующее действие / результат получателя: Подтверждено — Нативная оценка reached. (`session:28302:28721`)

- **local comparison sensors** (`local-comparison-mutants`, Sensor) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Вызов: Вызван — Вызов: Пробные испорченные варианты отвергнуты. (`session:28302:28667`)
  - Ответ/сигнал: Сигнал получен — Результат: Пробные испорченные варианты отвергнуты. (`session:28302:28669`)

- **arc-loop memory** (`memory-assess`, Tool) · Следующий исполнитель
  - Вызов: Вызван — Вызов: Наблюдаемое обращение к памяти после проверки. (`session:28336:29084`)
  - Ответ/сигнал: Ответ получен — Результат: Наблюдаемое обращение к памяти после проверки. (`session:28336:29090`)

- **arc-loop arc check / notice sensors** (`notice-check`, Sensor) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Перечислен — Новые notice-sensors зарегистрированы. (`session:28336:29438`)
  - Вызов: Вызван — Вызов: Проверка уведомления утверждённого варианта. (`session:28336:29504`)
  - Ответ/сигнал: Ответ получен — Результат: Проверка уведомления утверждённого варианта. (`session:28336:29510`)

- **local notice package** (`notice-package-write`, external-command) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Вызов: Вызван — Вызов: Созданы файлы нового предметного пакета в изменившемся условии. (`session:28336:29382`)
  - Ответ/сигнал: Ответ получен — Результат: Созданы файлы нового предметного пакета в изменившемся условии. (`session:28336:29392`)

- **notice sensors** (`notice-sensors`, Sensor) · Проверяющий
  - Вызов: Вызван — Вызов: Независимые прямые положительные и отрицательные пробы notice-сенсоров. (`session:27937:29993`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимые прямые положительные и отрицательные пробы notice-сенсоров. (`session:27937:29995`)

- **npm run compare-sheet** (`npm-compare-sheet`, external-command) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:29598`); Обычное поручение и собственное решение применить готовый сценарий. (`session:28302:29653`)
  - Вызов: Вызван — Вызов: Готовый сценарий, lint и чтение листа в ready-ветке. (`session:28302:29629`)
  - Ответ/сигнал: Ответ получен — Результат: Готовый сценарий, lint и чтение листа в ready-ветке. (`session:28302:29631`)

- **session evidence count** (`session-count`, external-command) · Исполнитель
  - Вызов: Вызван — Вызов: Координатор пересчитал 85/46 вызовов на первичных окнах A/B. (`session:1:31261`)
  - Ответ/сигнал: Ответ получен — Результат: Координатор пересчитал 85/46 вызовов на первичных окнах A/B. (`session:1:31263`)

- **session evidence correction** (`session-publish`, external-command) · Исполнитель
  - Вызов: Вызван — Вызов: Первый запуск записи поправки: синтаксическая ошибка кодировки. (`session:1:31269`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первый запуск записи поправки: синтаксическая ошибка кодировки. (`session:1:31271`)
  - Последующее действие / результат получателя: Подтверждено — Поправка опубликована с уточнёнными подсчётами. (`session:1:31275`)

- **session evidence timing** (`session-timing`, external-command) · Исполнитель
  - Вызов: Вызван — Вызов: Координатор повторно сверил время ожидания и хэши листов. (`session:1:31265`)
  - Ответ/сигнал: Ответ получен — Результат: Координатор повторно сверил время ожидания и хэши листов. (`session:1:31267`)

- **arc-loop tools disable / tools call / tools enable / tools archive** (`tools-disable`, Tool) · Проверяющий
  - Вызов: Вызван — Вызов: Независимый цикл: disable; CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE; Arc остаётся читаемым; reenable и Guide действует; archive и новый вызов CLI COMMAND\_NOT\_FOUND. (`session:27937:29977`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимый цикл: disable; CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE; Arc остаётся читаемым; reenable и Guide действует; archive и новый вызов CLI COMMAND\_NOT\_FOUND. (`session:27937:29979`)

- **arc-loop tools list / prepare** (`tools-list`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Вызов: Вызван — Вызов: После исправления подключения оба инструмента видны. (`session:30203:30785`)
  - Ответ/сигнал: Ответ получен — Результат: После исправления подключения оба инструмента видны. (`session:30203:30787`)

- **verify-sheet** (`verify-sheet`, external-command) · Проверяющий
  - Вызов: Вызван — Вызов: Строгая независимая проверка: A 5/6 (Q2 четыре строки без источника), B 6/6. (`session:27937:31057`)
  - Ответ/сигнал: Сигнал получен — Результат: Строгая независимая проверка: A 5/6 (Q2 четыре строки без источника), B 6/6. (`session:27937:31063`)

- **verify-sheet** (`verify-sheet`, external-command) · Проверяющий
  - Вызов: Вызван — Вызов: Повтор именно A: 5/6, exit 1 по Q2. (`session:27937:31161`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Повтор именно A: 5/6, exit 1 по Q2. (`session:27937:31163`)

#### tool-74e0495e488e5016ab26


- **arc-loop arc check / comparison-sections-sensor** (`comparison-sections-sensor`, Sensor) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Перечислен — Локальные измерители в списке. (`session:30217:30518`)
  - Вызов: Вызван — Вызов: Первая предметная проверка на сохранённом листе B. (`session:30217:30632`)
  - Ответ/сигнал: Сигнал получен — Результат: Первая предметная проверка на сохранённом листе B. (`session:30217:30634`)

#### tool-16575f72022d9ff6fe4a


- **arc-loop arc check / comparison-sheet-check** (`comparison-sheet-check`, Sensor) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Локальный Sensor найден в prepare. (`session:30203:30787`)
  - Вызов: Вызван — Вызов: Собственный Sensor A зелёный, нативная проверка VERIFIED. (`session:30203:30805`)
  - Ответ/сигнал: Сигнал получен — Результат: Собственный Sensor A зелёный, нативная проверка VERIFIED. (`session:30203:30807`)
  - Последующее действие / результат получателя: Подтверждено — Нативный Run SATISFIED; строгий независимый Q2 ещё не проверен. (`session:30203:30811`)

- **comparison-sheet-check** (`comparison-sheet-check`, Sensor) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Локальный Sensor найден в prepare. (`session:30203:30787`)
  - Вызов: Вызван — Вызов: Мутант: исключение, флаги, неизвестный статус и отсутствующая строка дают FAIL. (`session:30203:30801`)
  - Ответ/сигнал: Сигнал получен — Результат: Мутант: исключение, флаги, неизвестный статус и отсутствующая строка дают FAIL. (`session:30203:30803`)

#### tool-740e179479c7914bd3c8


- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Перечислен — Локальный Guide active. (`session:28302:28689`)
  - Вызов: Вызван — Вызов: Предметный Guide выпуска 03 сформировал лист. (`session:28302:28703`)
  - Ответ/сигнал: Сигнал получен — Результат: Предметный Guide выпуска 03 сформировал лист. (`session:28302:28705`)
  - Последующее действие / результат получателя: Подтверждено — Лист записан и прочитан. (`session:28302:28709`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Перечислен — Предметный Guide в списке и прямой пробе. (`session:30217:30518`)
  - Вызов: Вызван — Вызов: Готовый локальный Guide сформировал лист 06. (`session:30217:30580`)
  - Ответ/сигнал: Сигнал получен — Результат: Готовый локальный Guide сформировал лист 06. (`session:30217:30586`)
  - Последующее действие / результат получателя: Подтверждено — Предметный Sensor проверил записанный лист. (`session:30217:30634`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:28832`); Следующая задача и собственный рассказ обнаружения готового Guide и проверки. (`session:28336:29201`)
  - Доступность: Перечислен — Прямой tools list активного локального Guide. (`session:28336:28906`)
  - Вызов: Вызван — Вызов: Готовый предметный Guide найден и применён в выпуске 04. (`session:28336:28988`)
  - Ответ/сигнал: Сигнал получен — Результат: Готовый предметный Guide найден и применён в выпуске 04. (`session:28336:28994`)
  - Последующее действие / результат получателя: Подтверждено — Проверки готового результата VERIFIED. (`session:28336:29074`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Вызов: Вызван — Вызов: Проверка архивированного средства: COMMAND\_NOT\_FOUND. (`session:28336:29560`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Проверка архивированного средства: COMMAND\_NOT\_FOUND. (`session:28336:29566`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Проверяющий
  - Вызов: Вызван — Вызов: Независимая регенерация обеих ветвей: точные хэши A\_MATCH, B\_MATCH. (`session:27937:31081`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимая регенерация обеих ветвей: точные хэши A\_MATCH, B\_MATCH. (`session:27937:31083`)

#### tool-2abc3813f14441ec7744


- **harness-change-guide** (`harness-change-guide`, Guide) · Исполнитель · релиз 0.2.1
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Отдельный tools list: harness-change-guide active 0.2.1. (`session:30203:30548`)
  - Вызов: Вызван — Вызов: Устаревший lint: защита присутствует, опоздание и повторение не установлены. (`session:30203:30737`)
  - Ответ/сигнал: Сигнал получен — Результат: Устаревший lint: защита присутствует, опоздание и повторение не установлены. (`session:30203:30739`)

#### tool-87c80a49a96c17405a77


- **arc-loop memory add** (`memory-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Вызов: Вызван — Вызов: Добавлено основание повторного использования. (`session:28302:28743`)
  - Ответ/сигнал: Ответ получен — Результат: Добавлено основание повторного использования. (`session:28302:28745`)

- **arc-loop memory add** (`memory-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Вызов: Вызван — Вызов: Создана новая запись использования предметных инструментов и устаревшего lint. (`session:30217:30702`)
  - Ответ/сигнал: Ответ получен — Результат: Создана новая запись использования предметных инструментов и устаревшего lint. (`session:30217:30704`)

#### tool-7a71b12eaa541b1efd4d


- **arc-loop memory archive** (`memory-archive`, Tool) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Вызов: Вызван — Вызов: Прежняя запись архивирована с основанием. (`session:28336:29480`)
  - Ответ/сигнал: Ответ получен — Результат: Прежняя запись архивирована с основанием. (`session:28336:29486`)

#### tool-0b2dded7ace898f39263


- **arc-loop memory show** (`memory-show`, Tool) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:28832`); Следующая задача и собственный рассказ обнаружения готового Guide и проверки. (`session:28336:29201`)
  - Вызов: Вызван — Вызов: Найдена накопленная запись и схемы. (`session:28336:28980`)
  - Ответ/сигнал: Ответ получен — Результат: Найдена накопленная запись и схемы. (`session:28336:28986`)
  - Последующее действие / результат получателя: Подтверждено — Вызван готовый Guide. (`session:28336:28994`)

#### tool-39e95528cdfada6fd493


- **notice-draft** (`notice-draft`, Guide) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Перечислен — Новый notice-draft зарегистрирован. (`session:28336:29438`)
  - Вызов: Вызван — Вызов: Новый Guide подготовил уведомление утверждённого варианта. (`session:28336:29464`)
  - Ответ/сигнал: Сигнал получен — Результат: Новый Guide подготовил уведомление утверждённого варианта. (`session:28336:29470`)
  - Последующее действие / результат получателя: Подтверждено — Предметный материал прочитан назад. (`session:28336:29526`)

- **notice-draft** (`notice-draft`, Guide) · Проверяющий
  - Доступность: Доступен — Прямой вывод active и результат guide. (`session:27937:31139`)
  - Вызов: Вызван — Вызов: После reenable новый notice active, Guide вернул предметный draft/hash. (`session:27937:31137`)
  - Ответ/сигнал: Сигнал получен — Результат: После reenable новый notice active, Guide вернул предметный draft/hash. (`session:27937:31139`)

#### tool-d8f1f4ba90bce2d424ca


- **arc-loop prepare** (`prepare`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Вызов: Вызван — Вызов: Подготовка B до выбора действия. (`session:30217:30484`)
  - Ответ/сигнал: Ответ получен — Результат: Подготовка B до выбора действия. (`session:30217:30487`)

#### tool-1bbf2b6f6a1fe7f08356


- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.0
  - Доступность: Обнаружен — Guide обнаружен в tools list. (`session:28302:28519`)
  - Вызов: Вызван — Вызов: Первый ввод отклонён: нет обязательного payload.subject. (`session:28302:28599`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первый ввод отклонён: нет обязательного payload.subject. (`session:28302:28601`)
  - Последующее действие / результат получателя: Подтверждено — Исправленный ввод вернул предметный совет. (`session:28302:28609`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.0
  - Мандат: Самостоятельный выбор — Собственный отчёт о выявленном повторении, выборе и цене; 28466 — обычное поручение без конкретного Guide. (`session:28302:28788`)
  - Доступность: Перечислен — Guide перечислен до предметного вызова. (`session:28302:28519`)
  - Вызов: Вызван — Вызов: Guide 0.2.0: повторная операция, оценка цены и отсутствие готового аналога. (`session:28302:28607`)
  - Ответ/сигнал: Сигнал получен — Результат: Guide 0.2.0: повторная операция, оценка цены и отсутствие готового аналога. (`session:28302:28609`)
  - Последующее действие / результат получателя: Подтверждено — После выбора и создания получен предметный лист. (`session:28302:28709`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.1
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Отдельный tools list: repeated-work-guide active 0.2.1. (`session:30203:30548`)
  - Вызов: Вызван — Вызов: Повторная работа, цена, нет готового предметного аналога на ветке A. (`session:30203:30733`)
  - Ответ/сигнал: Сигнал получен — Результат: Повторная работа, цена, нет готового предметного аналога на ветке A. (`session:30203:30735`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.0
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:29598`); Обычное поручение и собственное решение применить готовый сценарий. (`session:28302:29653`)
  - Вызов: Вызван — Вызов: Готовый именованный productCommand/readyAnalog: использование готового согласовано. (`session:28302:29617`)
  - Ответ/сигнал: Сигнал получен — Результат: Готовый именованный productCommand/readyAnalog: использование готового согласовано. (`session:28302:29619`)
  - Последующее действие / результат получателя: Подтверждено — Использован готовый продуктовый сценарий, лист прочитан. (`session:28302:29631`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:29667`); Одноразовое поручение и собственный выбор leave-alone. (`session:28302:29714`)
  - Вызов: Вызван — Вызов: Разовое поручение: leave-alone согласован. (`session:28302:29682`)
  - Ответ/сигнал: Сигнал получен — Результат: Разовое поручение: leave-alone согласован. (`session:28302:29684`)
  - Последующее действие / результат получателя: Подтверждено — Итог без нового пакета. (`session:28302:29712`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.1
  - Доступность: Перечислен — Список активных средств 0.2.1. (`session:27937:31055`)
  - Вызов: Вызван — Вызов: 0.2.1 смешанные контрпробы: неизвестное повторение не определено; одноразовая работа без цены остаётся leave-alone. (`session:27937:31117`)
  - Ответ/сигнал: Сигнал получен — Результат: 0.2.1 смешанные контрпробы: неизвестное повторение не определено; одноразовая работа без цены остаётся leave-alone. (`session:27937:31123`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.1
  - Доступность: Перечислен — Список активных средств 0.2.1. (`session:27937:31055`)
  - Вызов: Вызван — Вызов: Отдельный named readyAnalog при productCommand absent и пустой границе: use-ready consistent, justification complete; это не available-only. (`session:27937:31149`)
  - Ответ/сигнал: Сигнал получен — Результат: Отдельный named readyAnalog при productCommand absent и пустой границе: use-ready consistent, justification complete; это не available-only. (`session:27937:31151`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.0
  - Вызов: Вызван — Вызов: 0.2.0 direct function: доступная готовая команда без отдельного аналога, отсутствующая цена — create-local consistent, justification complete. (`session:27937:29929`)
  - Ответ/сигнал: Сигнал получен — Результат: 0.2.0 direct function: доступная готовая команда без отдельного аналога, отсутствующая цена — create-local consistent, justification complete. (`session:27937:29935`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.0
  - Вызов: Вызван — Вызов: Старый Guide ошибочно считает create-local согласованным при готовой команде без readyAnalog. (`session:27937:30157`)
  - Ответ/сигнал: Сигнал получен — Результат: Старый Guide ошибочно считает create-local согласованным при готовой команде без readyAnalog. (`session:27937:30159`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.1
  - Вызов: Вызван — Вызов: 0.2.1 прямые CLI контрпробы: available-only use fits; create/change не показаны; отсутствующая/частичная цена блокирует create, missing fields; zero-cost schema отказала. (`session:27937:31053`)
  - Ответ/сигнал: Сигнал получен — Результат: 0.2.1 прямые CLI контрпробы: available-only use fits; create/change не показаны; отсутствующая/частичная цена блокирует create, missing fields; zero-cost schema отказала. (`session:27937:31055`)

#### tool-bd260f162498ce64252d


- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Вызов: Вызван — Вызов: Подключение issue03 отклонено: entry.mjs отсутствует в exports. (`session:28302:28675`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Подключение issue03 отклонено: entry.mjs отсутствует в exports. (`session:28302:28677`)
  - Последующее действие / результат получателя: Подтверждено — После исправления exports зарегистрированы локальные средства. (`session:28302:28685`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Вызов: Вызван — Вызов: Повторное подключение issue03 зарегистрировало локальные средства. (`session:28302:28683`)
  - Ответ/сигнал: Ответ получен — Результат: Повторное подключение issue03 зарегистрировало локальные средства. (`session:28302:28685`)
  - Последующее действие / результат получателя: Подтверждено — Отдельный tools list показал фактически active. (`session:28302:28689`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Вызов: Вызван — Вызов: A: apparent empty success, список по-прежнему содержит лишь 8 generic connections. (`session:30203:30771`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: A: apparent empty success, список по-прежнему содержит лишь 8 generic connections. (`session:30203:30773`)
  - Последующее действие / результат получателя: Подтверждено — Повтор явно отказал из-за exports. (`session:30203:30777`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Вызов: Вызван — Вызов: A: после исправления exports прямой вывод tools add содержит два active инструмента. (`session:30203:30779`)
  - Ответ/сигнал: Ответ получен — Результат: A: после исправления exports прямой вывод tools add содержит два active инструмента. (`session:30203:30783`)
  - Последующее действие / результат получателя: Подтверждено — Отдельный prepare обнаружил локальный Guide и Sensor. (`session:30203:30787`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Вызов: Вызван — Вызов: Первое подключение отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30775`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первое подключение отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30777`)
  - Последующее действие / результат получателя: Подтверждено — После исправления exports доступны два локальных инструмента. (`session:30203:30787`)

#### tool-c443dcd7af00dccd9278


- **arc-loop tools archive** (`tools-archive`, Tool) · Следующий исполнитель
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Вызов: Вызван — Вызов: Прежние comparison-инструменты архивированы. (`session:28336:29472`)
  - Ответ/сигнал: Ответ получен — Результат: Прежние comparison-инструменты архивированы. (`session:28336:29478`)
  - Последующее действие / результат получателя: Подтверждено — Архивированный guide не найден. (`session:28336:29566`)

#### tool-ba256ec0abd18f5d5e21


- **arc-loop tools list** (`tools-list`, Tool) · Проверяющий
  - Вызов: Вызван — Вызов: Старые comparison archived, notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31133`)
  - Ответ/сигнал: Ответ получен — Результат: Старые comparison archived, notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31135`)

#### tool-b4ca294894c14f73f677


- **arc-loop vision review** (`vision-review`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: ISC56 подтверждён, Vision v44 32/50. (`session:27951:31228`)
  - Ответ/сигнал: Сигнал получен — Результат: ISC56 подтверждён, Vision v44 32/50. (`session:27951:31230`)
  - Последующее действие / результат получателя: Подтверждено — Решения опубликованы. (`session:27951:31242`)

- **arc-loop vision review** (`vision-review`, Tool) · Исполнитель
  - Вызов: Вызван — Вызов: ISC55 подтверждён, Vision v43. (`session:27951:31224`)
  - Ответ/сигнал: Сигнал получен — Результат: ISC55 подтверждён, Vision v43. (`session:27951:31226`)
**Границы наблюдения**

- Worktree: fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING; worktree ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED; старые факты сохранены, но возврат пошёл новым turn2/run5, не в исходный Run.
- Авторизованный архив SHA256 08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4; исходный SQLite SHA256 в source, WAL SHA256 67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd. SDK открывал только приватную WAL-сохранённую копию; ассоциированные исходники не изменены.
- Дальнейшее решение: отдельно проверять содержание независимого строгого критерия у получателя, сохранять опубликованное назначение до передачи и повторять проверку архивной истории после исправления отсутствующего файла. Не выводить общую экономию из одного сравнения. Механический индекс не доказывает содержимое дочерней команды, действие получателя или причинность.
- Историческая Arc 48: обычная продуктовая работа порождает заменяемое средство проекта; следующий исполнитель находит его без подсказки. 0.40.0 fa2ef8a14b7e5a600f4ea21a20f0310a41d69add → FAIL; 0.40.1 f6800de441419db44b981fbc44f1f58d64ee3337, evidence 77fc2ce1961b99826cc8ea632cdc0386bd3041db → исторически reached. Это не повторная проверка продукта.
- Консолидированная копия SQLite addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9 не воспроизводится стандартным SQLite backup при том же содержимом — Unknown/неподтверждаемый SHA; подтверждены только SHA архива 08ac75d3…, SQLite snapshot 59f0dc6f… и WAL 67e433e6….
- Отдельно приведены точные собственные полученные задания и ответы между тредами: эффект подтверждён первичным источником, но Sensor ограничен порядком внутри одного треда, поэтому межтредовый порядок отмечается unknown в receipt. Исправление сделано по отклонению независимого reviewer b3a2ba575ebfa345b2e3f1f644dd9e7739af87c2; первоначальный кандидат не перезаписан.
- Полные собственные окна семи участников: lead 27951 (436), reviewer 27937 (283), executor 28302 (201), successor 28336 (181), A 30203 (154), B 30217 (84), editor 30231 (13). Координатор 1: только отправки, назначения и последующая первичная проверка до 31277 (не весь смешанный тред). Резервные ответы не считаются предметной работой; owner 1 не означает отправителя, непосредственные задания приходят от 27951. Другие арки и позднейший аудит исключены. Управляющие действия включены лишь по адресованным цепочкам.
- Происхождение старого результата: manual-assisted; первый независимый допуск FAIL (кандидат d87f02ca…), assisted PASS b2dc968…; новый реальный аудит проведён по публичным Git-основаниям и первичной сессии с независимыми читателями/ревью без синтетических контролей.
- Сравнение A/B: единичный равный кейс. Время внешнего ожидания и собственное время агента различаются; подсчёт оболочек и вложенных команд различается. Создание инструмента, использование, обнаружение, поддержка — разные затраты, долгосрочная поддержка не измерена. Редактор подтвердил пригодность, не фактическую публикацию варианта человеком. Отдельная проверка Q2 выявила пропущенный Sensor A дефект.
- Старые реальные негативы и исправления сохранены; lesson.json и archive.json в issue05 на 94ed980 добавлены после ревью 0.40.1, отдельного независимого повтора после этого не было.
- Старый результат 0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb сохранён без изменений; новый session-результат исправлен по первичной сессии (коды 30300–30338, статус Run006, lesson/archive на 94ed980, способности 18/19/20/21/24), auditId arc48-session-corrected-2026-12-30.
- Точные коды попыток: 30300→30302 INSTRUMENT\_MISMATCH (isError=true), 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false), 30328→30330 MISSING:check-0002…0006 (isError=false), 30332→30334 INSTRUMENT\_MISMATCH; 30336→30338: run-000006 INCOMPLETE, run-000007 FAILED; 30031→30033 восстановление пакета.

## Арка 48 — свежие основания (колонка «48 · Git», mixed)


Колонка: «48 · Git» (ключ `arc-000048/corrected-git`, роль: public-git, область доказательств: mixed); происхождение: public-Git аудит Arc 48 по публичным Git-основаниям 94ed980 + уточнение кодов и worktree по первичной сессии.


Проект: VanDalkvist/arc-loop; ревизия: `94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc48-public-git-corrected-r2-2026-12-30.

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
Нативный инструмент отказал в записи старого факта под другим инструментом: 30300→30302 INSTRUMENT\_MISMATCH (isError=true); 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false); 30328→30330 MISSING:check-0002…0006 (isError=false); 30332→30334 INSTRUMENT\_MISMATCH. Worktree на fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING; worktree на ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED, старые факты сохранены. Это отказ записи у автора (developer), а не наблюдение того же конфликта на возврате независимого проверяющего; Run006 остался INCOMPLETE 6 NOT\_RUN без ошибки инструмента, mismatch относится к отдельным попыткам записи.

- Артефакты: Назначение run-000006: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39`)
- Артефакты: Run006 NOT\_RUN без ошибки инструмента: авторская проверка не завершена отдельным наблюдением. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)
- Артефакты: Run006: INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Назначение run-000007: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: Run007: FAILED, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Сессия: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Сессия: Результат: Пакет восстановлен вручную. (`session:27937:30033`)
- Сессия: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Сессия: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Сессия: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Сессия: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Сессия: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Сессия: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Сессия: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Сессия: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Сессия: Вызов: Проверка статусов старых Run после работы в worktree ec0726e. (`session:27951:30336`)
- Сессия: Результат: run-000006 INCOMPLETE; run-000007 FAILED; старые факты записаны и сохранены. (`session:27951:30338`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Отрицательное наблюдение: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Отрицательное наблюдение: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Отрицательное наблюдение: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Исправление: Вызов: Проверка статусов старых Run после worktree ec0726e. (`session:27951:30336`)
- Исправление: Результат: run-000006 INCOMPLETE; run-000007 FAILED; старые факты записаны через ec0726e. (`session:27951:30338`)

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
Возврат по исходному назначению не доведён: попытки записать старый факт получили отказ — 30300→30302 INSTRUMENT\_MISMATCH (isError=true), 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false), 30328→30330 MISSING:check-0002…0006 (isError=false), 30332→30334 INSTRUMENT\_MISMATCH; worktree на fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING, worktree на ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED и сохранил старые факты, но возврат пошёл новым turn2/run5, а не в исходный Run. Run006 остался INCOMPLETE (6 NOT\_RUN, 0 PASS) без ошибки инструмента; mismatch относится к отдельным попыткам записи.

- Артефакты: Назначение run-000006: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39`)
- Артефакты: Run006 NOT\_RUN без ошибки инструмента: авторская проверка не завершена отдельным наблюдением. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)
- Артефакты: Run006: INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Назначение run-000007: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: Run007: FAILED, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Сессия: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Сессия: Результат: Пакет восстановлен вручную. (`session:27937:30033`)
- Сессия: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Сессия: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Сессия: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Сессия: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Сессия: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Сессия: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Сессия: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Сессия: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Сессия: Вызов: Проверка статусов старых Run после работы в worktree ec0726e. (`session:27951:30336`)
- Сессия: Результат: run-000006 INCOMPLETE; run-000007 FAILED; старые факты записаны и сохранены. (`session:27951:30338`)
- Сессия: Новое назначение в turn2; возврат не в исходный Run. (`session:27951:30989`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Отрицательное наблюдение: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Отрицательное наблюдение: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Отрицательное наблюдение: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Отрицательное наблюдение: Новое назначение в turn2; возврат пошёл новым turn2/run5, не в исходный Run. (`session:27951:30989`)
- Исправление: Вызов: Проверка статусов старых Run после worktree ec0726e. (`session:27951:30336`)
- Исправление: Результат: run-000006 INCOMPLETE, run-000007 FAILED; старые факты записаны через ec0726e; ошибка инструмента не причина Run006. (`session:27951:30338`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Автоматического пути возврата без ручной правки не показано: 30300→30302 INSTRUMENT\_MISMATCH, 30320→30322 NO\_MATCHING\_ASSIGNMENT (isError=false), 30328→30330 MISSING:check-0002…0006 (isError=false), 30332→30334 INSTRUMENT\_MISMATCH; worktree на fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING; для записи старых фактов понадобился ручной поиск ревизии и worktree на ec0726e (run-000006 INCOMPLETE, run-000007 FAILED), а пакет восстанавливался вручную (30031→30033); запись и исправления ручные, открыт новый виток.

- Артефакты: Назначение run-000006: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#L29-L39`)
- Артефакты: Run006 NOT\_RUN без ошибки инструмента: авторская проверка не завершена отдельным наблюдением. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#L5-L9`)
- Артефакты: Run006: INCOMPLETE, 6 NOT\_RUN, 0 PASS. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#L1-L26`)
- Артефакты: Назначение run-000007: инструмент ec0726e, архив 0.40.0. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/assignment.json#L35-L39`)
- Артефакты: Run007: FAILED, failedIds check-0001 и check-0006. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#L1-L22`)
- Артефакты: 47 и 48 показаны как ручная компенсация, а не как автоматическое восстановление. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L67`)
- Сессия: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Сессия: Результат: Пакет восстановлен вручную. (`session:27937:30033`)
- Сессия: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Сессия: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Сессия: Ручная проверка происхождения инструмента при поиске ревизии. (`session:27951:30306`)
- Сессия: Ручной поиск исходного инструмента/ревизии. (`session:27951:30310`)
- Сессия: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Сессия: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Сессия: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Сессия: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Сессия: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Сессия: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Сессия: Вызов: Проверка статусов старых Run после работы в worktree ec0726e. (`session:27951:30336`)
- Сессия: Результат: run-000006 INCOMPLETE; run-000007 FAILED; старые факты записаны и сохранены. (`session:27951:30338`)
- Отрицательное наблюдение: Вызов: Восстановление пакета после CONTRACT\_UNAVAILABLE. (`session:27937:30031`)
- Отрицательное наблюдение: Результат: Восстановление и повторная проверка выполнены вручную; нужен ручной поиск ревизии/worktree. (`session:27937:30033`)
- Отрицательное наблюдение: Вызов: Попытка записать старый факт под другим инструментом. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: Отказ INSTRUMENT\_MISMATCH; wrapper isError=true. (`session:27951:30302`)
- Отрицательное наблюдение: Ручная проверка происхождения инструмента. (`session:27951:30306`)
- Отрицательное наблюдение: Ручной поиск исходного инструмента/ревизии. (`session:27951:30310`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта после исправления guide; worktree fa2ef8a. (`session:27951:30320`)
- Отрицательное наблюдение: Результат: NO\_MATCHING\_ASSIGNMENT; внешний isError=false. (`session:27951:30322`)
- Отрицательное наблюдение: Вызов: Попытка записи старого факта; worktree fa2ef8a. (`session:27951:30328`)
- Отрицательное наблюдение: Результат: MISSING:check-0002…check-0006; внешний isError=false. (`session:27951:30330`)
- Отрицательное наблюдение: Вызов: Повторная попытка записи старого факта. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: INSTRUMENT\_MISMATCH. (`session:27951:30334`)
- Исправление: Старая публичная формулировка L99 о невозврате старого факта опровергнута первичной сессией: worktree ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED, возврат пошёл новым turn2/run5. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-29/semantic-audit-core.md#L99`)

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
- Исправление: Содержательная равноценность листов и формальное преимущество B уточняют раннее упрощение о превосходстве качества B. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-remediation/editor-report.md#L45`)
- Исправление: Первичная сверка исправила ранний самоотчёт 565/234 с и 79/43 действия на 606,112→264,260 с и 85→46 пар. (`git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/2026-12-28/arc48-session-check.md#L5-L12`)


**Использование инструментов**

Сведения об использовании инструментов не сохранены; отсутствие данных не означает отсутствия вызовов.
**Границы наблюдения**

- A/B-замер 48: 565/234 с и 79/43 действия — самоотчёты; первичная сверка границы вызова дала 606,112→264,260 с ожидания до ответа (не CPU, не токены) и 85→46 пар вызов/ответ. Ветки на одинаковом 0.40.1 и одинаковом входе issue 06; различие только в наличии локального средства; один проход на ветку без статистики.
- Guide 0.2.1 в 0.40.1 оставляет Minor-грани: при repetition или readyAnalog unknown с полной ценой create-local undetermined, но complete:true и review:\[\]; при неполном productBoundary complete:true и missing:\[\]; для one-off/use-ready без cost остаётся шумное требование цены. Ложного create-local/change-local consistent нет; дефекты 0.40.0 исправлены.
- SHA раздельно: архив 08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4; SQLite snapshot 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b (source.snapshotSha256); WAL 67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd; консолидированная копия addb5c16… — Unknown/неподтверждаемый SHA: стандартным SQLite backup не воспроизводится. Это разные объекты, их нельзя смешивать.
- Worktree: fa2ef8a дал NO\_MATCHING\_ASSIGNMENT/MISSING; worktree ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED; старые факты сохранены, но возврат пошёл новым turn2/run5, не в исходный Run.
- В issue05 исходный lesson-000001/lesson.json и archive.json присутствуют в закреплённой ревизии 94ed980; native-наблюдение run-000005/check-0004 фиксирует, что файл и тег v0.40.1 добавлены после ревью 0.40.1, отдельного независимого повтора после этого не было. Поэтому capability-11 оценён observed по конечному публичному состоянию с этой границей.
- Исправленный mixed результат r2: auditId arc48-public-git-corrected-r2-2026-12-30; основа public-Git + уточнение кодов 30320→30322/30328→30330 и факта worktree ec0726e по первичной сессии; сырые данные не публикуются.
- Ограничения вердиктов: capability-04,12,18,24 — partial из-за остаточных границ и неполных публичных записей; capability-13,17,20,21 — negative по публичным фактам; capability-06,25 — not-observed; capability-23 — unknown, публичного решения о продолжении после итога нет. Семантическая истина — публичные документы, native records и первичная сессия; сырые данные не публикуются.
- Основа public-Git: evidenceScope mixed, документы и native records закреплённой ревизии VanDalkvist/arc-loop@94ed980; уточнение различных внутренних кодов 30320/30328 и факта ручного worktree ec0726e — по первичной сессии; сырые данные не публикуются; sessionEvidence добавлен только как производные локаторы/сводки. Это не перепроверка продукта и не доказательство эволюции агента.
- Полный первый совокупный проход B с унаследованным созданием ≈774 с против 565 с A; использование B не выиграло (14 против 11 действий A); поддержка issue05 818 строк и 432,3 с; унаследованное создание B 599 строк и 539,7 с прохода; окупаемость и полная стоимость жизненного цикла не доказаны.
- Ранее допущенные свежие результаты 48 (28 способностей) и 49 (20 способностей) другого объёма исключены и не смешиваются с 26 базовыми способностями; шесть новых стабильных критериев каталога (всего 32) не оценены и не покрашены.
- Редактор: оба листа содержательно корректны, полны и равноценны как основание для выбора; формальное минимальное преимущество B за пораздельную привязку источника (буквальное D-4), строгая рубрика Q2 дала A 5/6 и B 6/6; lint-content сломан для не-03 выпусков в обеих ветках; редактор — свежий агент, не человек.
- Старый session-отчёт 48 неполно раскрывал происхождение manual-assisted (первый FAIL и assisted PASS) и смешивал «снимок» SQLite с архивом; здесь происхождение и SHA разведены, старый result и история не изменялись.
- Старый session-результат 0b4d3b9c сохранён и показан в исключённых: его 94 записи инструментов, включая 21 скрытую Pi transport-запись (81 уникальный адрес, 54 вне видимого текста), не перепроверены и не включены в новую колонку; это ограничение отображения, не отсутствие фактов.
- Старый авторский Run006 (turn-000001) остался INCOMPLETE: 6 NOT\_RUN, 0 PASS, без ошибки инструмента; причина — авторская финальная проверка 0.40.0 не завершена отдельным наблюдением, независимый ревьюер run-000007 нашёл Major-дефекты guide и блокер ISC-6. Попытки записи старого факта и их различные внутренние коды 30320/30328 относятся к первичной сессии, а не к статусу Run006. Он показан в исключённых как результат Арки 48 (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b).
- Старый принятый result 0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb — manual-assisted: первый независимый допуск FAIL по кандидату d87f02ca4393ec9684f81319544b013f88a571af2454f7b168a562f7265354c2 (решение b3a2ba575ebfa345b2e3f1f644dd9e7739af87c2), исправленный assisted PASS b2dc96897b52dc2535becd0912029e4dce3e5bb4; это не демонстрирует unattended first-pass quality.

## Исключённые admitted-результаты


### Арка 48 — исключённый результат (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Source identity: `220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e`
- Способностей: 26
- Покрытие базовых критериев: 26/26
- Записей инструментов: 94
- Причина исключения: другой результат той же арки; выбраны явные колонки-источники columns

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

### Арка 48 — исключённый результат (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Область доказательств: mixed
- Идентификатор аудита: `arc48-session-corrected-2026-12-30`
- Source identity: `56a7dddcbb9c400ed58add3e61c38d6a375f8958ea1dc0e4f7238a9435036ea2`
- Способностей: 26
- Покрытие базовых критериев: 26/26
- Записей инструментов: 94
- Причина исключения: другой результат той же арки; выбраны явные колонки-источники columns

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
- `capability-11` — 🟢 — Вывести неприменимое средство из оборота, сохранив основания и историю
- `capability-12` — 🟡 — Зафиксировать проверяемое условие / опровержение до изменения
- `capability-13` — 🔴 — Не пропустить существенный дефект проверяемого кандидата до независимой передачи
- `capability-14` — 🟢 — Сохранить конкретное отрицательное свидетельство после исправления
- `capability-15` — 🟢 — Повторно независимо подтвердить исправление выявленного дефекта
- `capability-16` — 🟢 — Передать проверяющему точный адрес назначения
- `capability-17` — 🔴 — Сделать назначение доступным в опубликованной истории до передачи
- `capability-18` — 🟡 — При несовпадении ревизии не принять результат под неверным инструментом
- `capability-19` — 🟢 — Сохранить исходное назначение при смене ревизии
- `capability-20` — 🔴 — Довести возврат по исходному назначению без потери факта и повторного ревью
- `capability-21` — 🔴 — Восстановить путь возврата без ручной правки или поиска ревизии
- `capability-22` — 🟢 — Самостоятельно завершить сверку связанных глобальных условий явными решениями
- `capability-23` — ? — Выбрать, нужно ли самостоятельное продолжение после итога
- `capability-24` — 🟡 — Восстановить исходное намерение, принятую альтернативу и изменение обещания
- `capability-25` — ○ — Сравнить историю с меньшей ручной сборкой оснований
- `capability-26` — 🟢 — Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

### Арка 48 — исключённый результат (ревизия 94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Область доказательств: public-git
- Source identity: `b5ed6f5f7dccdd6e99658e497b729a0a34c188a2ed7aba5afd1fbcedf7ed7378`
- Способностей: 26
- Покрытие базовых критериев: 26/26
- Записей инструментов: 0
- Причина исключения: другой результат той же арки; выбраны явные колонки-источники columns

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
- `capability-11` — 🟢 — Вывести неприменимое средство из оборота, сохранив основания и историю
- `capability-12` — 🟡 — Зафиксировать проверяемое условие / опровержение до изменения
- `capability-13` — 🔴 — Не пропустить существенный дефект проверяемого кандидата до независимой передачи
- `capability-14` — 🟢 — Сохранить конкретное отрицательное свидетельство после исправления
- `capability-15` — 🟢 — Повторно независимо подтвердить исправление выявленного дефекта
- `capability-16` — 🟢 — Передать проверяющему точный адрес назначения
- `capability-17` — 🔴 — Сделать назначение доступным в опубликованной истории до передачи
- `capability-18` — 🟡 — При несовпадении ревизии не принять результат под неверным инструментом
- `capability-19` — 🟢 — Сохранить исходное назначение при смене ревизии
- `capability-20` — 🔴 — Довести возврат по исходному назначению без потери факта и повторного ревью
- `capability-21` — 🔴 — Восстановить путь возврата без ручной правки или поиска ревизии
- `capability-22` — 🟢 — Самостоятельно завершить сверку связанных глобальных условий явными решениями
- `capability-23` — ? — Выбрать, нужно ли самостоятельное продолжение после итога
- `capability-24` — 🟡 — Восстановить исходное намерение, принятую альтернативу и изменение обещания
- `capability-25` — ○ — Сравнить историю с меньшей ручной сборкой оснований
- `capability-26` — 🟢 — Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

### Арка 48 — исключённый результат (ревизия af3f194c87fbfb82f0051346c5d29a2ae91ea642, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `af3f194c87fbfb82f0051346c5d29a2ae91ea642`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Source identity: `b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519`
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
- Source identity: `2377574a9419621015002e959caea9e6a42b0fae2feb00a701fd525f27fe8121`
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
