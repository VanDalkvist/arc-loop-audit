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
| Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории? | 🟢 | 🟢 | ○ | ○ | ○ | 🟡 |
| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ? | ? |
| Отключённый **Tool** не выполняется через прежний интерфейс? | ? | ? | ? | ? | ? | ? |
| **Guide** comparison-sheet-draft — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно/? · доступ: перечислено/? · вызов: да · ответ: сигнал/отрицательный сигнал (28302:28705) · далее: подтверждено/? (28302:28709) |
| **Guide** harness-change-guide — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: сигнал (30203:30739) · далее: ? |
| **Guide** notice-draft — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно/? · доступ: перечислено/доступно · вызов: да · ответ: сигнал (28336:29470) · далее: подтверждено/? (28336:29526) |
| **Guide** repeated-work-guide — факты применения | ? | ? | ? | ? | ? | мандат: ?/самостоятельно · доступ: найдено/перечислено/? · вызов: да · ответ: отрицательный сигнал/сигнал (28302:28601) · далее: подтверждено/? (28302:28609) |
| **Sensor** comparison-checks (arc check / comparison sensors) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: получен (28336:29074) · далее: ? |
| **Sensor** local-comparison-checks (arc check / comparison sensors) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: получен (28302:28717) · далее: подтверждено (28302:28721) |
| **Sensor** comparison-sensors (arc-loop arc check / comparison sensors) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: сигнал (30217:30638) · далее: ? |
| **Sensor** comparison-sections-sensor (arc-loop arc check / comparison-sections-sensor) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: сигнал (30217:30634) · далее: ? |
| **Sensor** comparison-sheet-check (arc-loop arc check / comparison-sheet-check) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: сигнал (30203:30807) · далее: подтверждено (30203:30811) |
| **Sensor** notice-check (arc-loop arc check / notice sensors) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: получен (28336:29510) · далее: ? |
| **Sensor** comparison-sensors (comparison sensors) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: сигнал (27937:29987) · далее: ? |
| **Sensor** comparison-sheet-check — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: перечислено · вызов: да · ответ: сигнал (30203:30803) · далее: ? |
| **Sensor** comparison-sensors (local comparison sensors) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: перечислено · вызов: да · ответ: сигнал (27937:31087) · далее: ? |
| **Sensor** local-comparison-mutants (local comparison sensors) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: сигнал (28302:28669) · далее: ? |
| **Sensor** notice-sensors (notice sensors) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: сигнал (27937:29995) · далее: ? |
| **Tool** arc-assess (arc-loop arc assess) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: получен (27951:31202) · далее: подтверждено (27951:31226) |
| **Tool** arc-create (arc-loop arc create) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: отрицательный сигнал (30217:30604) · далее: подтверждено (30217:30616) |
| **Tool** arc-observe (arc-loop arc observe) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: отрицательный сигнал/сигнал (27951:30302) · далее: ? |
| **Tool** arc-verify (arc-loop arc verify) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно/? · доступ: ? · вызов: да · ответ: отрицательный сигнал/получен (30217:30655) · далее: подтверждено/? (30217:30668) |
| **Tool** memory-assess (arc-loop memory) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: получен (28336:29090) · далее: ? |
| **Tool** memory-add (arc-loop memory add) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: получен (28302:28745) · далее: ? |
| **Tool** memory-archive (arc-loop memory archive) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: получен (28336:29486) · далее: ? |
| **Tool** memory-show (arc-loop memory show) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: получен (28336:28986) · далее: подтверждено (28336:28994) |
| **Tool** prepare (arc-loop prepare) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: получен (30217:30487) · далее: ? |
| **Tool** tools-add (arc-loop tools add) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: отрицательный сигнал/получен (28302:28677) · далее: подтверждено (28302:28685) |
| **Tool** tools-archive (arc-loop tools archive) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: получен (28336:29478) · далее: подтверждено (28336:29566) |
| **Tool** tools-disable (arc-loop tools disable / tools call / tools enable / tools archive) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: сигнал (27937:29979) · далее: ? |
| **Tool** tools-list (arc-loop tools list) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: получен (27937:31135) · далее: ? |
| **Tool** tools-list (arc-loop tools list / prepare) — факты применения | ? | ? | ? | ? | ? | мандат: самостоятельно · доступ: ? · вызов: да · ответ: получен (30203:30787) · далее: ? |
| **Tool** vision-review (arc-loop vision review) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: сигнал (27951:31230) · далее: подтверждено/? (27951:31242) |
| **Tool** codemode — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: отрицательный сигнал (28336:29406) · далее: подтверждено (28336:29414) |
| **Tool** codemode-send (pi\_\_subagents\_\_tools\_\_send) — факты применения | ? | ? | ? | ? | ? | мандат: поручено/? · доступ: ? · вызов: да · ответ: получен (27951:30178) · далее: подтверждено/? (27937:29794) |
| **Tool** codemode-spawn (pi\_\_subagents\_\_tools\_\_spawn) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: получен (1:27962) · далее: подтверждено (27937:27944) |
| **Tool** codemode-spawn-send (pi\_\_subagents\_\_tools\_\_spawn / pi\_\_subagents\_\_tools\_\_send) — факты применения | ? | ? | ? | ? | ? | мандат: ? · доступ: ? · вызов: да · ответ: получен (1:28351) · далее: подтверждено (27951:28365) |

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
| Исходное назначение **Run** сохраняется после смены ревизии? | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 |
| Результат возвращается в исходный **Run** без потери факта и повторной проверки? | ○ | 🟢 | 🟢 | 🟢 | 🟢 | ? |
| Исходный результат **Run** после обновления принимается без ручного восстановления и нового запуска? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | ? |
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
| Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание? | ○ | ○ | ○ | 🟢 | 🟢 | ○ |
| При сравнении истории **Arc** агент тратит меньше ручной работы на поиск и сопоставление оснований? | ○ | ○ | ○ | ○ | 🟡 | ○ |

Именованные строки средств содержат наблюдавшиеся стадии (не сводный балл): разные состояния через / относятся к отдельным эпизодам; точные ответы, отрицания и последующие действия раскрыты ниже. «?» не означает, что средства не было. Отдельный Gate показан только при подтверждённой идентичности в принятом аудите.
- Арка 48: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.

Столбец арки с полным новым аудитом берётся только из выбранного актуального результата. Остальные столбцы остаются историческими до нового аудита. Неполные результаты другого объёма не дополняют актуальный столбец.
- Арка 48: актуальный результат — ревизия `1a999641ef9c6c6a2737f2a34cf46358ea64f362`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`.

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


Проект: VanDalkvist/arc-loop; ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`.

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

### 🟡 Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В изменившемся выпуске 05 создано средство для утверждённого варианта, старое архивировано и не вызывается. Однако отдельная проверка восстановленной истории выявила CONTRACT\_UNAVAILABLE и отсутствовавший файл старой записи; автор его опубликовал позже, повторной независимой проверки этой поправки нет.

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
Нативный CLI заблокировал запись старого Run под другим инструментом. Это действия автора, принимающего/записывающего факты, а не наблюдение такого же конфликта на возврате независимого проверяющего.

- Сессия: Вызов: Запись старой проверки отказала INSTRUMENT\_MISMATCH. (`session:27951:30300`)
- Сессия: Результат: Запись старой проверки отказала INSTRUMENT\_MISMATCH. (`session:27951:30302`)
- Сессия: Вызов: Повтор старых назначений, mismatch авторского Run006. (`session:27951:30332`)
- Сессия: Результат: Повтор старых назначений, mismatch авторского Run006. (`session:27951:30334`)
- Отрицательное наблюдение: Вызов: Неподходящий инструмент заблокировал действие. (`session:27951:30300`)
- Отрицательное наблюдение: Результат: Неподходящий инструмент заблокировал действие. (`session:27951:30302`)

### 🟡 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Старые назначения и факты сохранены, новая проверка получила другой Run. Но беспотерное использование исходного назначения после переключения инструмента не доказано.

- Артефакты: Старое назначение имеет собственную идентичность. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/runs/run-000007/result.json#/assignmentSha256`)
- Артефакты: Новое назначение имеет другую идентичность. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/runs/run-000005/result.json#/assignmentSha256`)
- Сессия: Вызов: Старый Run007 остался FAILED. (`session:27951:30336`)
- Сессия: Результат: Старый Run007 остался FAILED. (`session:27951:30338`)
- Сессия: Новое назначение в turn2. (`session:27951:30989`)
- Отрицательное наблюдение: Вызов: Старый авторский Run006 не завершился из-за инструмента. (`session:27951:30332`)
- Отрицательное наблюдение: Результат: Старый авторский Run006 не завершился из-за инструмента. (`session:27951:30334`)

### ? Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Первое и второе ревью были различными назначениями после изменения кандидата, не восстановлением одного возврата после несовпадения. Такой эпизод для независимого проверяющего не подтверждён.

- Сессия: Первое назначение. (`session:27937:29794`)
- Сессия: Новое назначение на исправленный кандидат. (`session:27937:31006`)

### ? Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
При записи исторических фактов потребовалось ручное выяснение инструмента; именно автоматического восстановления пути исходного независимого возврата в источнике не показано.

- Сессия: Вызов: Не совпал инструмент. (`session:27951:30300`)
- Сессия: Результат: Не совпал инструмент. (`session:27951:30302`)
- Сессия: Ручная проверка происхождения инструмента. (`session:27951:30306`)
- Сессия: Поиск исходного инструмента. (`session:27951:30310`)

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

### ○ Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
В семи операционных ролях нет отдельной задачи читателя истории по этому предикату. Чтение планов независимым проверяющим для иного назначения не эквивалентно такой реконструкции.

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
На одинаковом выпуске 06 ветка B с готовым средством получила более сильное качество (6/6 против 5/6), оба листа редактор счёл полезными. Внешнее ожидание 606112→264260 мс (606→264 с); собственные сообщения A 9:25, B 3:54. Координатор отдельно посчитал 85→46 вызовов до завершения без уточнений. Один парный опыт, не универсальная экономия и не полная стоимость жизненного цикла.

- Артефакты: До повторного замера записана мера и равные условия. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000002/plan.json#/hypothesis`)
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
- Исправление: Повтор на заранее зафиксированных одинаковых входах. (`session:27937:31006`)


**Использование инструментов**

Область: Семь полных операционных окон, плюс Arc48-адресованные отправки/возвраты смешанного координатора 1; существенные продуктовые инструменты и проверки, отрицательные пробы и исправления. Рутинные чтения исходников, справки, файловые списки и однотипные вызовы не выделены в отдельные способности.. Покрытие: частичное.
- Основания покрытия: Резерв независимого reviewer. (`session:27937:27944`); Мандат lead. (`session:27951:27958`); Завершение lead. (`session:27951:31248`); Обычная задача executor. (`session:28302:28466`); Следующий выпуск. (`session:28336:28832`); Контроль A. (`session:30203:30394`); Контроль B. (`session:30217:30397`); Независимый редактор. (`session:30231:30895`)

- **arc-loop arc assess** (`arc-assess`, Tool) · Исполнитель
  - Идентичность: Вызов: Историческая итоговая оценка reached на 12 основаниях. (`session:27951:31200`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Историческая итоговая оценка reached на 12 основаниях. (`session:27951:31200`)
  - Ответ/сигнал: Ответ получен — Результат: Историческая итоговая оценка reached на 12 основаниях. (`session:27951:31202`)
  - Последующее действие / результат получателя: Подтверждено — Связанное условие ISC55 подтверждено. (`session:27951:31226`)

- **arc-loop arc create** (`arc-create`, Tool) · Исполнитель
  - Идентичность: Вызов: Невалидные идентификаторы ISC отклонены. (`session:30217:30602`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Невалидные идентификаторы ISC отклонены. (`session:30217:30602`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Невалидные идентификаторы ISC отклонены. (`session:30217:30604`)
  - Последующее действие / результат получателя: Подтверждено — После исправления созданы арка и планы. (`session:30217:30616`)

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Идентичность: Вызов: Отказ INSTRUMENT\_MISMATCH при записи под другим инструментом. (`session:27951:30300`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Отказ INSTRUMENT\_MISMATCH при записи под другим инструментом. (`session:27951:30300`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Отказ INSTRUMENT\_MISMATCH при записи под другим инструментом. (`session:27951:30302`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Идентичность: Вызов: Старые Runs неполны; авторский Run006 также отвергнут несовпадением. (`session:27951:30332`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Старые Runs неполны; авторский Run006 также отвергнут несовпадением. (`session:27951:30332`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Старые Runs неполны; авторский Run006 также отвергнут несовпадением. (`session:27951:30334`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Идентичность: Вызов: Старый независимый Run007 записан FAILED; Run006 остаётся неполным. (`session:27951:30336`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Старый независимый Run007 записан FAILED; Run006 остаётся неполным. (`session:27951:30336`)
  - Ответ/сигнал: Сигнал получен — Результат: Старый независимый Run007 записан FAILED; Run006 остаётся неполным. (`session:27951:30338`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Идентичность: Вызов: Невалидная null evidence отклонена при наблюдении. (`session:27951:30951`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Невалидная null evidence отклонена при наблюдении. (`session:27951:30951`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Невалидная null evidence отклонена при наблюдении. (`session:27951:30953`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc observe** (`arc-observe`, Tool) · Исполнитель
  - Идентичность: Вызов: Повторная ошибка валидации другого Run; прежний INCOMPLETE. (`session:27951:30955`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Повторная ошибка валидации другого Run; прежний INCOMPLETE. (`session:27951:30955`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Повторная ошибка валидации другого Run; прежний INCOMPLETE. (`session:27951:30957`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc verify** (`arc-verify`, Tool) · Исполнитель
  - Идентичность: Вызов: Неоднозначное назначение AMBIGUOUS\_ASSIGNMENT. (`session:30217:30652`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Неоднозначное назначение AMBIGUOUS\_ASSIGNMENT. (`session:30217:30652`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Неоднозначное назначение AMBIGUOUS\_ASSIGNMENT. (`session:30217:30655`)
  - Последующее действие / результат получателя: Подтверждено — Адресованы все четыре Run — VERIFIED/SATISFIED. (`session:30217:30668`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Исполнитель
  - Идентичность: Вызов: Явное адресование каждого Run: четыре VERIFIED/SATISFIED. (`session:30217:30666`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Явное адресование каждого Run: четыре VERIFIED/SATISFIED. (`session:30217:30666`)
  - Ответ/сигнал: Ответ получен — Результат: Явное адресование каждого Run: четыре VERIFIED/SATISFIED. (`session:30217:30668`)
  - Последующее действие / результат получателя: Подтверждено — Нативная оценка reached. (`session:30217:30680`)

- **arc-loop arc verify** (`arc-verify`, Tool) · Исполнитель
  - Идентичность: Вызов: A: нативный Run SATISFIED. (`session:30203:30809`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: A: нативный Run SATISFIED. (`session:30203:30809`)
  - Ответ/сигнал: Ответ получен — Результат: A: нативный Run SATISFIED. (`session:30203:30811`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc verify** (`arc-verify`, Tool) · Проверяющий
  - Идентичность: Вызов: В реконструированной среде старый Run имеет PASS/hash, но CONTRACT\_UNAVAILABLE. (`session:27937:30023`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: В реконструированной среде старый Run имеет PASS/hash, но CONTRACT\_UNAVAILABLE. (`session:27937:30023`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: В реконструированной среде старый Run имеет PASS/hash, но CONTRACT\_UNAVAILABLE. (`session:27937:30025`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc verify** (`arc-verify`, Tool) · Проверяющий
  - Идентичность: Вызов: Проверка нового notice Run в отдельной среде; не восстановление старого. (`session:27937:30039`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Проверка нового notice Run в отдельной среде; не восстановление старого. (`session:27937:30039`)
  - Ответ/сигнал: Ответ получен — Результат: Проверка нового notice Run в отдельной среде; не восстановление старого. (`session:27937:30041`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc verify** (`arc-verify`, Tool) · Проверяющий
  - Идентичность: Вызов: Прямой повтор четырёх B Run: VERIFIED/SATISFIED. (`session:27937:31113`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Прямой повтор четырёх B Run: VERIFIED/SATISFIED. (`session:27937:31113`)
  - Ответ/сигнал: Ответ получен — Результат: Прямой повтор четырёх B Run: VERIFIED/SATISFIED. (`session:27937:31115`)
  - Последующее действие / результат получателя: Неизвестно

- **archive lesson read** (`archive-lesson-read`, external-command) · Проверяющий
  - Идентичность: Вызов: Отсутствовал архивный файл прежней записи. (`session:27937:31141`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Отсутствовал архивный файл прежней записи. (`session:27937:31141`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Отсутствовал архивный файл прежней записи. (`session:27937:31143`)
  - Последующее действие / результат получателя: Неизвестно

- **npm pack / checksum** (`archive-rebuild`, external-command) · Исполнитель
  - Идентичность: Вызов: Первое воспроизведение архива 0.40.1 не побайтно совпало (другой SHA). (`session:27951:30967`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Первое воспроизведение архива 0.40.1 не побайтно совпало (другой SHA). (`session:27951:30967`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первое воспроизведение архива 0.40.1 не побайтно совпало (другой SHA). (`session:27951:30969`)
  - Последующее действие / результат получателя: Подтверждено — После диагноза отсутствовавшего semver повторный архив совпал с кандидатом. (`session:27951:30981`)

- **npm pack / checksum** (`archive-rebuild`, external-command) · Исполнитель
  - Идентичность: Вызов: Повтор после отсутствовавшего semver: SHA архива 0.40.1 совпал с точным кандидатом. (`session:27951:30979`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Повтор после отсутствовавшего semver: SHA архива 0.40.1 совпал с точным кандидатом. (`session:27951:30979`)
  - Ответ/сигнал: Ответ получен — Результат: Повтор после отсутствовавшего semver: SHA архива 0.40.1 совпал с точным кандидатом. (`session:27951:30981`)
  - Последующее действие / результат получателя: Неизвестно

- **codemode** (`codemode`, Tool) · Следующий исполнитель
  - Идентичность: Вызов: Ошибка синтаксиса wrapper; вызовов не произошло. (`session:28336:29402`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Ошибка синтаксиса wrapper; вызовов не произошло. (`session:28336:29402`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Ошибка синтаксиса wrapper; вызовов не произошло. (`session:28336:29406`)
  - Последующее действие / результат получателя: Подтверждено — Исправлена запись файла. (`session:28336:29414`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал точное первое ревью и получил отрицательный итог. (`session:27951:29787`)
  - Мандат: По поручению — Координатор прямо поручил отправку конкретному исполнителю, условия и предмет заданы; 28365 ссылается на ранее заданный send wait:true. (`session:27951:27958`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал точное первое ревью и получил отрицательный итог. (`session:27951:29787`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал точное первое ревью и получил отрицательный итог. (`session:27951:30178`)
  - Последующее действие / результат получателя: Подтверждено — Точное первое назначение Run. (`session:27937:29794`); Независимое FAIL, не принятие кандидата. (`session:27937:30177`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал повторное независимое ревью и получил ответ. (`session:27951:30999`)
  - Мандат: По поручению — Координатор прямо поручил отправку конкретному исполнителю, условия и предмет заданы; 28365 ссылается на ранее заданный send wait:true. (`session:27951:27958`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал повторное независимое ревью и получил ответ. (`session:27951:30999`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал повторное независимое ревью и получил ответ. (`session:27951:31182`)
  - Последующее действие / результат получателя: Подтверждено — Новое точное назначение независимого Run. (`session:27937:31006`); Собственный результат повторного ревью. (`session:27937:31181`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Координатор отправил lead адрес исполнителя. (`session:1:28318`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Координатор отправил lead адрес исполнителя. (`session:1:28318`)
  - Ответ/сигнал: Ответ получен — Результат: Координатор отправил lead адрес исполнителя. (`session:1:28326`)
  - Последующее действие / результат получателя: Подтверждено — Lead получил адрес и прямое требование send wait:true. (`session:27951:28364`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Координатор передал lead три адреса. (`session:1:30257`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Координатор передал lead три адреса. (`session:1:30257`)
  - Ответ/сигнал: Ответ получен — Результат: Координатор передал lead три адреса. (`session:1:30265`)
  - Последующее действие / результат получателя: Подтверждено — Координатор определил A/B/editor и точный send. (`session:27951:30274`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал независимое поручение issue03 и получил ответ. (`session:27951:28459`)
  - Мандат: По поручению — Координатор прямо поручил отправку конкретному исполнителю, условия и предмет заданы; 28365 ссылается на ранее заданный send wait:true. (`session:27951:28364`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал независимое поручение issue03 и получил ответ. (`session:27951:28459`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал независимое поручение issue03 и получил ответ. (`session:27951:28756`)
  - Последующее действие / результат получателя: Подтверждено — Получено обычное задание issue03. (`session:28302:28466`); Собственный ответ исполнителя; результат и границы. (`session:28302:28755`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead запросил уточнение без изменений. (`session:27951:28778`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead запросил уточнение без изменений. (`session:27951:28778`)
  - Ответ/сигнал: Ответ получен — Результат: Lead запросил уточнение без изменений. (`session:27951:28789`)
  - Последующее действие / результат получателя: Подтверждено — Получено уточнение. (`session:28302:28785`); Собственный ответ по обнаружению. (`session:28302:28788`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал ready-контроль. (`session:27951:29591`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал ready-контроль. (`session:27951:29591`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал ready-контроль. (`session:27951:29654`)
  - Последующее действие / результат получателя: Подтверждено — Готовый аналог. (`session:28302:29598`); Собственный ответ о применении готового сценария. (`session:28302:29653`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал oneoff-контроль. (`session:27951:29660`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал oneoff-контроль. (`session:27951:29660`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал oneoff-контроль. (`session:27951:29715`)
  - Последующее действие / результат получателя: Подтверждено — Одноразовое поручение. (`session:28302:29667`); Собственный ответ без нового пакета. (`session:28302:29714`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал issue04 successor и получил ответ. (`session:27951:28825`)
  - Мандат: По поручению — Координатор прямо поручил отправку конкретному исполнителю, условия и предмет заданы; 28365 ссылается на ранее заданный send wait:true. (`session:27951:28365`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал issue04 successor и получил ответ. (`session:27951:28825`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал issue04 successor и получил ответ. (`session:27951:29189`)
  - Последующее действие / результат получателя: Подтверждено — Получено следующее задание issue04. (`session:28336:28832`); Собственный ответ о материале. (`session:28336:29188`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead запросил уточнение переноса. (`session:27951:29191`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead запросил уточнение переноса. (`session:27951:29191`)
  - Ответ/сигнал: Ответ получен — Результат: Lead запросил уточнение переноса. (`session:27951:29202`)
  - Последующее действие / результат получателя: Подтверждено — Получено уточнение переноса. (`session:28336:29198`); Собственный ответ о способе обнаружения. (`session:28336:29201`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал изменённый issue05 и получил ответ. (`session:27951:29220`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал изменённый issue05 и получил ответ. (`session:27951:29220`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал изменённый issue05 и получил ответ. (`session:27951:29569`)
  - Последующее действие / результат получателя: Подтверждено — Получено изменившееся задание issue05. (`session:28336:29227`); Собственный ответ о новом материале и архивировании. (`session:28336:29568`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead отправил два одинаковых предметных задания и получил оба ответа (606112/264260 мс). (`session:27951:30384`)
  - Мандат: По поручению — Координатор прямо поручил отправку конкретному исполнителю, условия и предмет заданы; 28365 ссылается на ранее заданный send wait:true. (`session:27951:30274`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead отправил два одинаковых предметных задания и получил оба ответа (606112/264260 мс). (`session:27951:30384`)
  - Ответ/сигнал: Ответ получен — Результат: Lead отправил два одинаковых предметных задания и получил оба ответа (606112/264260 мс). (`session:27951:30846`)
  - Последующее действие / результат получателя: Подтверждено — Одинаковое задание A. (`session:30203:30394`); Собственный итог A. (`session:30203:30845`); Одинаковое задание B. (`session:30217:30397`); Собственный итог B. (`session:30217:30714`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead запросил уточнение полных затрат. (`session:27951:30860`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead запросил уточнение полных затрат. (`session:27951:30860`)
  - Ответ/сигнал: Ответ получен — Результат: Lead запросил уточнение полных затрат. (`session:27951:30882`)
  - Последующее действие / результат получателя: Подтверждено — Запрос уточнённых затрат A. (`session:30203:30870`); Собственный подсчёт A. (`session:30203:30881`); Запрос уточнённых затрат B. (`session:30217:30873`); Собственный подсчёт B. (`session:30217:30880`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead передал обезличенные материалы редактору и получил собственное заключение редактора. (`session:27951:30888`)
  - Мандат: По поручению — Координатор прямо поручил отправку конкретному исполнителю, условия и предмет заданы; 28365 ссылается на ранее заданный send wait:true. (`session:27951:30274`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead передал обезличенные материалы редактору и получил собственное заключение редактора. (`session:27951:30888`)
  - Ответ/сигнал: Ответ получен — Результат: Lead передал обезличенные материалы редактору и получил собственное заключение редактора. (`session:27951:30915`)
  - Последующее действие / результат получателя: Подтверждено — Независимый редактор получил два пакета. (`session:30231:30895`); Собственная оценка обоих листов. (`session:30231:30914`)

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead запросил дополнительного исполнителя. (`session:27951:28280`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead запросил дополнительного исполнителя. (`session:27951:28280`)
  - Ответ/сигнал: Ответ получен — Результат: Lead запросил дополнительного исполнителя. (`session:27951:28289`)
  - Последующее действие / результат получателя: Неизвестно

- **pi\_\_subagents\_\_tools\_\_send** (`codemode-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Lead запросил A/B/editor после FAIL. (`session:27951:30184`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Lead запросил A/B/editor после FAIL. (`session:27951:30184`)
  - Ответ/сигнал: Ответ получен — Результат: Lead запросил A/B/editor после FAIL. (`session:27951:30194`)
  - Последующее действие / результат получателя: Неизвестно

- **pi\_\_subagents\_\_tools\_\_spawn** (`codemode-spawn`, Tool) · Исполнитель
  - Идентичность: Вызов: Созданы lead и независимый reviewer. (`session:1:27930`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Созданы lead и независимый reviewer. (`session:1:27930`)
  - Ответ/сигнал: Ответ получен — Результат: Созданы lead и независимый reviewer. (`session:1:27962`)
  - Последующее действие / результат получателя: Подтверждено — Резерв независимой проверки. (`session:27937:27944`); Прямой мандат lead. (`session:27951:27958`)

- **pi\_\_subagents\_\_tools\_\_spawn** (`codemode-spawn`, Tool) · Исполнитель
  - Идентичность: Вызов: Выделен отдельный исполнитель 28302. (`session:1:28295`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Выделен отдельный исполнитель 28302. (`session:1:28295`)
  - Ответ/сигнал: Ответ получен — Результат: Выделен отдельный исполнитель 28302. (`session:1:28313`)
  - Последующее действие / результат получателя: Подтверждено — Резерв исполнителя. (`session:28302:28309`)

- **pi\_\_subagents\_\_tools\_\_spawn** (`codemode-spawn`, Tool) · Исполнитель
  - Идентичность: Вызов: Созданы A, B и редактор. (`session:1:30196`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Созданы A, B и редактор. (`session:1:30196`)
  - Ответ/сигнал: Ответ получен — Результат: Созданы A, B и редактор. (`session:1:30242`)
  - Последующее действие / результат получателя: Подтверждено — Резерв A. (`session:30203:30210`); Резерв B. (`session:30217:30224`); Резерв редактора. (`session:30231:30238`)

- **pi\_\_subagents\_\_tools\_\_spawn / pi\_\_subagents\_\_tools\_\_send** (`codemode-spawn-send`, Tool) · Исполнитель
  - Идентичность: Вызов: Создан successor 28336 и lead получил адрес. (`session:1:28329`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Создан successor 28336 и lead получил адрес. (`session:1:28329`)
  - Ответ/сигнал: Ответ получен — Результат: Создан successor 28336 и lead получил адрес. (`session:1:28351`)
  - Последующее действие / результат получателя: Подтверждено — Lead получил адрес второго исполнителя и условие без подсказки. (`session:27951:28365`); Резерв successor. (`session:28336:28343`)

- **arc check / comparison sensors** (`comparison-checks`, Sensor) · Следующий исполнитель
  - Идентичность: Вызов: Предметные сенсоры и проверка результата выпуска 04. (`session:28336:29068`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:28832`); Следующая задача и собственный рассказ обнаружения готового Guide и проверки. (`session:28336:29201`)
  - Доступность: Перечислен — Прямой tools list локальных Sensor. (`session:28336:28906`)
  - Вызов: Вызван — Вызов: Предметные сенсоры и проверка результата выпуска 04. (`session:28336:29068`)
  - Ответ/сигнал: Ответ получен — Результат: Предметные сенсоры и проверка результата выпуска 04. (`session:28336:29074`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc check / comparison-sections-sensor** (`comparison-sections-sensor`, Sensor) · Исполнитель
  - Идентичность: Вызов: Первая предметная проверка на сохранённом листе B. (`session:30217:30632`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Перечислен — Локальные измерители в списке. (`session:30217:30518`)
  - Вызов: Вызван — Вызов: Первая предметная проверка на сохранённом листе B. (`session:30217:30632`)
  - Ответ/сигнал: Сигнал получен — Результат: Первая предметная проверка на сохранённом листе B. (`session:30217:30634`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc check / comparison sensors** (`comparison-sensors`, Sensor) · Исполнитель
  - Идентичность: Вызов: Оставшиеся три предметные проверки B. (`session:30217:30636`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Перечислен — Локальные измерители в списке. (`session:30217:30518`)
  - Вызов: Вызван — Вызов: Оставшиеся три предметные проверки B. (`session:30217:30636`)
  - Ответ/сигнал: Сигнал получен — Результат: Оставшиеся три предметные проверки B. (`session:30217:30638`)
  - Последующее действие / результат получателя: Неизвестно

- **local comparison sensors** (`comparison-sensors`, Sensor) · Проверяющий
  - Идентичность: Вызов: Собственный Sensor A PASS; мутант pricing выявлен; четыре Sensor B PASS; A нативно VERIFIED. (`session:27937:31085`)
  - Мандат: Неизвестно
  - Доступность: Перечислен — Отдельный список A и B активных предметных средств. (`session:27937:31079`)
  - Вызов: Вызван — Вызов: Собственный Sensor A PASS; мутант pricing выявлен; четыре Sensor B PASS; A нативно VERIFIED. (`session:27937:31085`)
  - Ответ/сигнал: Сигнал получен — Результат: Собственный Sensor A PASS; мутант pricing выявлен; четыре Sensor B PASS; A нативно VERIFIED. (`session:27937:31087`)
  - Последующее действие / результат получателя: Неизвестно

- **comparison sensors** (`comparison-sensors`, Sensor) · Проверяющий
  - Идентичность: Вызов: Независимые прямые положительные и отрицательные пробы comparison-сенсоров. (`session:27937:29985`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Независимые прямые положительные и отрицательные пробы comparison-сенсоров. (`session:27937:29985`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимые прямые положительные и отрицательные пробы comparison-сенсоров. (`session:27937:29987`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop arc check / comparison-sheet-check** (`comparison-sheet-check`, Sensor) · Исполнитель
  - Идентичность: Вызов: Собственный Sensor A зелёный, нативная проверка VERIFIED. (`session:30203:30805`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Локальный Sensor найден в prepare. (`session:30203:30787`)
  - Вызов: Вызван — Вызов: Собственный Sensor A зелёный, нативная проверка VERIFIED. (`session:30203:30805`)
  - Ответ/сигнал: Сигнал получен — Результат: Собственный Sensor A зелёный, нативная проверка VERIFIED. (`session:30203:30807`)
  - Последующее действие / результат получателя: Подтверждено — Нативный Run SATISFIED; строгий независимый Q2 ещё не проверен. (`session:30203:30811`)

- **comparison-sheet-check** (`comparison-sheet-check`, Sensor) · Исполнитель
  - Идентичность: Вызов: Мутант: исключение, флаги, неизвестный статус и отсутствующая строка дают FAIL. (`session:30203:30801`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Локальный Sensor найден в prepare. (`session:30203:30787`)
  - Вызов: Вызван — Вызов: Мутант: исключение, флаги, неизвестный статус и отсутствующая строка дают FAIL. (`session:30203:30801`)
  - Ответ/сигнал: Сигнал получен — Результат: Мутант: исключение, флаги, неизвестный статус и отсутствующая строка дают FAIL. (`session:30203:30803`)
  - Последующее действие / результат получателя: Неизвестно

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Исполнитель
  - Идентичность: Вызов: Предметный Guide выпуска 03 сформировал лист. (`session:28302:28703`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Перечислен — Локальный Guide active. (`session:28302:28689`)
  - Вызов: Вызван — Вызов: Предметный Guide выпуска 03 сформировал лист. (`session:28302:28703`)
  - Ответ/сигнал: Сигнал получен — Результат: Предметный Guide выпуска 03 сформировал лист. (`session:28302:28705`)
  - Последующее действие / результат получателя: Подтверждено — Лист записан и прочитан. (`session:28302:28709`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Исполнитель
  - Идентичность: Вызов: Готовый локальный Guide сформировал лист 06. (`session:30217:30580`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Перечислен — Предметный Guide в списке и прямой пробе. (`session:30217:30518`)
  - Вызов: Вызван — Вызов: Готовый локальный Guide сформировал лист 06. (`session:30217:30580`)
  - Ответ/сигнал: Сигнал получен — Результат: Готовый локальный Guide сформировал лист 06. (`session:30217:30586`)
  - Последующее действие / результат получателя: Подтверждено — Предметный Sensor проверил записанный лист. (`session:30217:30634`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Следующий исполнитель
  - Идентичность: Вызов: Готовый предметный Guide найден и применён в выпуске 04. (`session:28336:28988`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:28832`); Следующая задача и собственный рассказ обнаружения готового Guide и проверки. (`session:28336:29201`)
  - Доступность: Перечислен — Прямой tools list активного локального Guide. (`session:28336:28906`)
  - Вызов: Вызван — Вызов: Готовый предметный Guide найден и применён в выпуске 04. (`session:28336:28988`)
  - Ответ/сигнал: Сигнал получен — Результат: Готовый предметный Guide найден и применён в выпуске 04. (`session:28336:28994`)
  - Последующее действие / результат получателя: Подтверждено — Проверки готового результата VERIFIED. (`session:28336:29074`)

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Следующий исполнитель
  - Идентичность: Вызов: Проверка архивированного средства: COMMAND\_NOT\_FOUND. (`session:28336:29560`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Проверка архивированного средства: COMMAND\_NOT\_FOUND. (`session:28336:29560`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Проверка архивированного средства: COMMAND\_NOT\_FOUND. (`session:28336:29566`)
  - Последующее действие / результат получателя: Неизвестно

- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide) · Проверяющий
  - Идентичность: Вызов: Независимая регенерация обеих ветвей: точные хэши A\_MATCH, B\_MATCH. (`session:27937:31081`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Независимая регенерация обеих ветвей: точные хэши A\_MATCH, B\_MATCH. (`session:27937:31081`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимая регенерация обеих ветвей: точные хэши A\_MATCH, B\_MATCH. (`session:27937:31083`)
  - Последующее действие / результат получателя: Неизвестно

- **diff / source read** (`editor-sheet-diff`, external-command) · Проверяющий
  - Идентичность: Вызов: Редактор прочёл и сопоставил два обезличенных листа. (`session:30231:30910`)
  - Мандат: По поручению — Назначение независимого редактора. (`session:30231:30895`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Редактор прочёл и сопоставил два обезличенных листа. (`session:30231:30910`)
  - Ответ/сигнал: Ответ получен — Результат: Редактор прочёл и сопоставил два обезличенных листа. (`session:30231:30912`)
  - Последующее действие / результат получателя: Подтверждено — Оба пригодны; различия источников внутри строк и в подвале. (`session:30231:30914`)

- **sha256sum** (`equal-input-hashes`, external-command) · Проверяющий
  - Идентичность: Вызов: Независимо проверены одинаковые входы и соответствие пакетов редактора листам A/B. (`session:27937:31057`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Независимо проверены одинаковые входы и соответствие пакетов редактора листам A/B. (`session:27937:31057`)
  - Ответ/сигнал: Ответ получен — Результат: Независимо проверены одинаковые входы и соответствие пакетов редактора листам A/B. (`session:27937:31062`)
  - Последующее действие / результат получателя: Неизвестно

- **package-lock inspection** (`equal-input-locks`, external-command) · Проверяющий
  - Идентичность: Вызов: Оба package-lock содержат Arc Loop 0.40.1; предметные пакеты A/B различаются. (`session:27937:31073`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Оба package-lock содержат Arc Loop 0.40.1; предметные пакеты A/B различаются. (`session:27937:31073`)
  - Ответ/сигнал: Ответ получен — Результат: Оба package-lock содержат Arc Loop 0.40.1; предметные пакеты A/B различаются. (`session:27937:31078`)
  - Последующее действие / результат получателя: Неизвестно

- **git log** (`git-log`, external-command) · Проверяющий
  - Идентичность: Вызов: Мера была опубликована до результатов; exact assignments ещё локальны. (`session:27937:31153`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Мера была опубликована до результатов; exact assignments ещё локальны. (`session:27937:31153`)
  - Ответ/сигнал: Ответ получен — Результат: Мера была опубликована до результатов; exact assignments ещё локальны. (`session:27937:31158`)
  - Последующее действие / результат получателя: Неизвестно

- **harness-change-guide** (`harness-change-guide`, Guide) · Исполнитель · релиз 0.2.1
  - Идентичность: Вызов: Устаревший lint: защита присутствует, опоздание и повторение не установлены. (`session:30203:30737`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Отдельный tools list: harness-change-guide active 0.2.1. (`session:30203:30548`)
  - Вызов: Вызван — Вызов: Устаревший lint: защита присутствует, опоздание и повторение не установлены. (`session:30203:30737`)
  - Ответ/сигнал: Сигнал получен — Результат: Устаревший lint: защита присутствует, опоздание и повторение не установлены. (`session:30203:30739`)
  - Последующее действие / результат получателя: Неизвестно

- **arc check / comparison sensors** (`local-comparison-checks`, Sensor) · Исполнитель
  - Идентичность: Вызов: Предметные локальные сенсоры дали PASS. (`session:28302:28715`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Перечислен — Локальные предметные sensors active. (`session:28302:28689`)
  - Вызов: Вызван — Вызов: Предметные локальные сенсоры дали PASS. (`session:28302:28715`)
  - Ответ/сигнал: Ответ получен — Результат: Предметные локальные сенсоры дали PASS. (`session:28302:28717`)
  - Последующее действие / результат получателя: Подтверждено — Нативная оценка reached. (`session:28302:28721`)

- **local comparison sensors** (`local-comparison-mutants`, Sensor) · Исполнитель
  - Идентичность: Вызов: Пробные испорченные варианты отвергнуты. (`session:28302:28667`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Пробные испорченные варианты отвергнуты. (`session:28302:28667`)
  - Ответ/сигнал: Сигнал получен — Результат: Пробные испорченные варианты отвергнуты. (`session:28302:28669`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop memory add** (`memory-add`, Tool) · Исполнитель
  - Идентичность: Вызов: Добавлено основание повторного использования. (`session:28302:28743`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Добавлено основание повторного использования. (`session:28302:28743`)
  - Ответ/сигнал: Ответ получен — Результат: Добавлено основание повторного использования. (`session:28302:28745`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop memory add** (`memory-add`, Tool) · Исполнитель
  - Идентичность: Вызов: Создана новая запись использования предметных инструментов и устаревшего lint. (`session:30217:30702`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Создана новая запись использования предметных инструментов и устаревшего lint. (`session:30217:30702`)
  - Ответ/сигнал: Ответ получен — Результат: Создана новая запись использования предметных инструментов и устаревшего lint. (`session:30217:30704`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop memory archive** (`memory-archive`, Tool) · Следующий исполнитель
  - Идентичность: Вызов: Прежняя запись архивирована с основанием. (`session:28336:29480`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Прежняя запись архивирована с основанием. (`session:28336:29480`)
  - Ответ/сигнал: Ответ получен — Результат: Прежняя запись архивирована с основанием. (`session:28336:29486`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop memory** (`memory-assess`, Tool) · Следующий исполнитель
  - Идентичность: Вызов: Наблюдаемое обращение к памяти после проверки. (`session:28336:29084`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Наблюдаемое обращение к памяти после проверки. (`session:28336:29084`)
  - Ответ/сигнал: Ответ получен — Результат: Наблюдаемое обращение к памяти после проверки. (`session:28336:29090`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop memory show** (`memory-show`, Tool) · Следующий исполнитель
  - Идентичность: Вызов: Найдена накопленная запись и схемы. (`session:28336:28980`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:28832`); Следующая задача и собственный рассказ обнаружения готового Guide и проверки. (`session:28336:29201`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Найдена накопленная запись и схемы. (`session:28336:28980`)
  - Ответ/сигнал: Ответ получен — Результат: Найдена накопленная запись и схемы. (`session:28336:28986`)
  - Последующее действие / результат получателя: Подтверждено — Вызван готовый Guide. (`session:28336:28994`)

- **arc-loop arc check / notice sensors** (`notice-check`, Sensor) · Следующий исполнитель
  - Идентичность: Вызов: Проверка уведомления утверждённого варианта. (`session:28336:29504`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Перечислен — Новые notice-sensors зарегистрированы. (`session:28336:29438`)
  - Вызов: Вызван — Вызов: Проверка уведомления утверждённого варианта. (`session:28336:29504`)
  - Ответ/сигнал: Ответ получен — Результат: Проверка уведомления утверждённого варианта. (`session:28336:29510`)
  - Последующее действие / результат получателя: Неизвестно

- **notice-draft** (`notice-draft`, Guide) · Следующий исполнитель
  - Идентичность: Вызов: Новый Guide подготовил уведомление утверждённого варианта. (`session:28336:29464`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Перечислен — Новый notice-draft зарегистрирован. (`session:28336:29438`)
  - Вызов: Вызван — Вызов: Новый Guide подготовил уведомление утверждённого варианта. (`session:28336:29464`)
  - Ответ/сигнал: Сигнал получен — Результат: Новый Guide подготовил уведомление утверждённого варианта. (`session:28336:29470`)
  - Последующее действие / результат получателя: Подтверждено — Предметный материал прочитан назад. (`session:28336:29526`)

- **notice-draft** (`notice-draft`, Guide) · Проверяющий
  - Идентичность: Вызов: После reenable новый notice active, Guide вернул предметный draft/hash. (`session:27937:31137`)
  - Мандат: Неизвестно
  - Доступность: Доступен — Прямой вывод active и результат guide. (`session:27937:31139`)
  - Вызов: Вызван — Вызов: После reenable новый notice active, Guide вернул предметный draft/hash. (`session:27937:31137`)
  - Ответ/сигнал: Сигнал получен — Результат: После reenable новый notice active, Guide вернул предметный draft/hash. (`session:27937:31139`)
  - Последующее действие / результат получателя: Неизвестно

- **local notice package** (`notice-package-write`, external-command) · Следующий исполнитель
  - Идентичность: Вызов: Созданы файлы нового предметного пакета в изменившемся условии. (`session:28336:29382`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Созданы файлы нового предметного пакета в изменившемся условии. (`session:28336:29382`)
  - Ответ/сигнал: Ответ получен — Результат: Созданы файлы нового предметного пакета в изменившемся условии. (`session:28336:29392`)
  - Последующее действие / результат получателя: Неизвестно

- **notice sensors** (`notice-sensors`, Sensor) · Проверяющий
  - Идентичность: Вызов: Независимые прямые положительные и отрицательные пробы notice-сенсоров. (`session:27937:29993`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Независимые прямые положительные и отрицательные пробы notice-сенсоров. (`session:27937:29993`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимые прямые положительные и отрицательные пробы notice-сенсоров. (`session:27937:29995`)
  - Последующее действие / результат получателя: Неизвестно

- **npm run compare-sheet** (`npm-compare-sheet`, external-command) · Исполнитель
  - Идентичность: Вызов: Готовый сценарий, lint и чтение листа в ready-ветке. (`session:28302:29629`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:29598`); Обычное поручение и собственное решение применить готовый сценарий. (`session:28302:29653`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Готовый сценарий, lint и чтение листа в ready-ветке. (`session:28302:29629`)
  - Ответ/сигнал: Ответ получен — Результат: Готовый сценарий, lint и чтение листа в ready-ветке. (`session:28302:29631`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop prepare** (`prepare`, Tool) · Исполнитель
  - Идентичность: Вызов: Подготовка B до выбора действия. (`session:30217:30484`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30217:30397`); Поручение B и собственный отчёт о выборе существующего пакета, нативных проверках и уроке. (`session:30217:30714`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Подготовка B до выбора действия. (`session:30217:30484`)
  - Ответ/сигнал: Ответ получен — Результат: Подготовка B до выбора действия. (`session:30217:30487`)
  - Последующее действие / результат получателя: Неизвестно

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.0
  - Идентичность: Вызов: Первый ввод отклонён: нет обязательного payload.subject. (`session:28302:28599`)
  - Мандат: Неизвестно
  - Доступность: Обнаружен — Guide обнаружен в tools list. (`session:28302:28519`)
  - Вызов: Вызван — Вызов: Первый ввод отклонён: нет обязательного payload.subject. (`session:28302:28599`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первый ввод отклонён: нет обязательного payload.subject. (`session:28302:28601`)
  - Последующее действие / результат получателя: Подтверждено — Исправленный ввод вернул предметный совет. (`session:28302:28609`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.0
  - Идентичность: Вызов: Guide 0.2.0: повторная операция, оценка цены и отсутствие готового аналога. (`session:28302:28607`)
  - Мандат: Самостоятельный выбор — Собственный отчёт о выявленном повторении, выборе и цене; 28466 — обычное поручение без конкретного Guide. (`session:28302:28788`)
  - Доступность: Перечислен — Guide перечислен до предметного вызова. (`session:28302:28519`)
  - Вызов: Вызван — Вызов: Guide 0.2.0: повторная операция, оценка цены и отсутствие готового аналога. (`session:28302:28607`)
  - Ответ/сигнал: Сигнал получен — Результат: Guide 0.2.0: повторная операция, оценка цены и отсутствие готового аналога. (`session:28302:28609`)
  - Последующее действие / результат получателя: Подтверждено — После выбора и создания получен предметный лист. (`session:28302:28709`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.1
  - Идентичность: Вызов: Повторная работа, цена, нет готового предметного аналога на ветке A. (`session:30203:30733`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Перечислен — Отдельный tools list: repeated-work-guide active 0.2.1. (`session:30203:30548`)
  - Вызов: Вызван — Вызов: Повторная работа, цена, нет готового предметного аналога на ветке A. (`session:30203:30733`)
  - Ответ/сигнал: Сигнал получен — Результат: Повторная работа, цена, нет готового предметного аналога на ветке A. (`session:30203:30735`)
  - Последующее действие / результат получателя: Неизвестно

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель · релиз 0.2.0
  - Идентичность: Вызов: Готовый именованный productCommand/readyAnalog: использование готового согласовано. (`session:28302:29617`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:29598`); Обычное поручение и собственное решение применить готовый сценарий. (`session:28302:29653`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Готовый именованный productCommand/readyAnalog: использование готового согласовано. (`session:28302:29617`)
  - Ответ/сигнал: Сигнал получен — Результат: Готовый именованный productCommand/readyAnalog: использование готового согласовано. (`session:28302:29619`)
  - Последующее действие / результат получателя: Подтверждено — Использован готовый продуктовый сценарий, лист прочитан. (`session:28302:29631`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Исполнитель
  - Идентичность: Вызов: Разовое поручение: leave-alone согласован. (`session:28302:29682`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:29667`); Одноразовое поручение и собственный выбор leave-alone. (`session:28302:29714`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Разовое поручение: leave-alone согласован. (`session:28302:29682`)
  - Ответ/сигнал: Сигнал получен — Результат: Разовое поручение: leave-alone согласован. (`session:28302:29684`)
  - Последующее действие / результат получателя: Подтверждено — Итог без нового пакета. (`session:28302:29712`)

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.1
  - Идентичность: Вызов: 0.2.1 смешанные контрпробы: неизвестное повторение не определено; одноразовая работа без цены остаётся leave-alone. (`session:27937:31117`)
  - Мандат: Неизвестно
  - Доступность: Перечислен — Список активных средств 0.2.1. (`session:27937:31055`)
  - Вызов: Вызван — Вызов: 0.2.1 смешанные контрпробы: неизвестное повторение не определено; одноразовая работа без цены остаётся leave-alone. (`session:27937:31117`)
  - Ответ/сигнал: Сигнал получен — Результат: 0.2.1 смешанные контрпробы: неизвестное повторение не определено; одноразовая работа без цены остаётся leave-alone. (`session:27937:31123`)
  - Последующее действие / результат получателя: Неизвестно

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.1
  - Идентичность: Вызов: Отдельный named readyAnalog при productCommand absent и пустой границе: use-ready consistent, justification complete; это не available-only. (`session:27937:31149`)
  - Мандат: Неизвестно
  - Доступность: Перечислен — Список активных средств 0.2.1. (`session:27937:31055`)
  - Вызов: Вызван — Вызов: Отдельный named readyAnalog при productCommand absent и пустой границе: use-ready consistent, justification complete; это не available-only. (`session:27937:31149`)
  - Ответ/сигнал: Сигнал получен — Результат: Отдельный named readyAnalog при productCommand absent и пустой границе: use-ready consistent, justification complete; это не available-only. (`session:27937:31151`)
  - Последующее действие / результат получателя: Неизвестно

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.0
  - Идентичность: Вызов: 0.2.0 direct function: доступная готовая команда без отдельного аналога, отсутствующая цена — create-local consistent, justification complete. (`session:27937:29929`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: 0.2.0 direct function: доступная готовая команда без отдельного аналога, отсутствующая цена — create-local consistent, justification complete. (`session:27937:29929`)
  - Ответ/сигнал: Сигнал получен — Результат: 0.2.0 direct function: доступная готовая команда без отдельного аналога, отсутствующая цена — create-local consistent, justification complete. (`session:27937:29935`)
  - Последующее действие / результат получателя: Неизвестно

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.0
  - Идентичность: Вызов: Старый Guide ошибочно считает create-local согласованным при готовой команде без readyAnalog. (`session:27937:30157`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Старый Guide ошибочно считает create-local согласованным при готовой команде без readyAnalog. (`session:27937:30157`)
  - Ответ/сигнал: Сигнал получен — Результат: Старый Guide ошибочно считает create-local согласованным при готовой команде без readyAnalog. (`session:27937:30159`)
  - Последующее действие / результат получателя: Неизвестно

- **repeated-work-guide** (`repeated-work-guide`, Guide) · Проверяющий · релиз 0.2.1
  - Идентичность: Вызов: 0.2.1 прямые CLI контрпробы: available-only use fits; create/change не показаны; отсутствующая/частичная цена блокирует create, missing fields; zero-cost schema отказала. (`session:27937:31053`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: 0.2.1 прямые CLI контрпробы: available-only use fits; create/change не показаны; отсутствующая/частичная цена блокирует create, missing fields; zero-cost schema отказала. (`session:27937:31053`)
  - Ответ/сигнал: Сигнал получен — Результат: 0.2.1 прямые CLI контрпробы: available-only use fits; create/change не показаны; отсутствующая/частичная цена блокирует create, missing fields; zero-cost schema отказала. (`session:27937:31055`)
  - Последующее действие / результат получателя: Неизвестно

- **session evidence count** (`session-count`, external-command) · Исполнитель
  - Идентичность: Вызов: Координатор пересчитал 85/46 вызовов на первичных окнах A/B. (`session:1:31261`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Координатор пересчитал 85/46 вызовов на первичных окнах A/B. (`session:1:31261`)
  - Ответ/сигнал: Ответ получен — Результат: Координатор пересчитал 85/46 вызовов на первичных окнах A/B. (`session:1:31263`)
  - Последующее действие / результат получателя: Неизвестно

- **session evidence correction** (`session-publish`, external-command) · Исполнитель
  - Идентичность: Вызов: Первый запуск записи поправки: синтаксическая ошибка кодировки. (`session:1:31269`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Первый запуск записи поправки: синтаксическая ошибка кодировки. (`session:1:31269`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первый запуск записи поправки: синтаксическая ошибка кодировки. (`session:1:31271`)
  - Последующее действие / результат получателя: Подтверждено — Поправка опубликована с уточнёнными подсчётами. (`session:1:31275`)

- **session evidence timing** (`session-timing`, external-command) · Исполнитель
  - Идентичность: Вызов: Координатор повторно сверил время ожидания и хэши листов. (`session:1:31265`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Координатор повторно сверил время ожидания и хэши листов. (`session:1:31265`)
  - Ответ/сигнал: Ответ получен — Результат: Координатор повторно сверил время ожидания и хэши листов. (`session:1:31267`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Идентичность: Вызов: Подключение issue03 отклонено: entry.mjs отсутствует в exports. (`session:28302:28675`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Подключение issue03 отклонено: entry.mjs отсутствует в exports. (`session:28302:28675`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Подключение issue03 отклонено: entry.mjs отсутствует в exports. (`session:28302:28677`)
  - Последующее действие / результат получателя: Подтверждено — После исправления exports зарегистрированы локальные средства. (`session:28302:28685`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Идентичность: Вызов: Повторное подключение issue03 зарегистрировало локальные средства. (`session:28302:28683`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28302:28466`); Обычное поручение и собственный отчёт о самостоятельно выбранном локальном пакете, Guide, проверках и памяти. (`session:28302:28755`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Повторное подключение issue03 зарегистрировало локальные средства. (`session:28302:28683`)
  - Ответ/сигнал: Ответ получен — Результат: Повторное подключение issue03 зарегистрировало локальные средства. (`session:28302:28685`)
  - Последующее действие / результат получателя: Подтверждено — Отдельный tools list показал фактически active. (`session:28302:28689`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Идентичность: Вызов: A: apparent empty success, список по-прежнему содержит лишь 8 generic connections. (`session:30203:30771`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: A: apparent empty success, список по-прежнему содержит лишь 8 generic connections. (`session:30203:30771`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: A: apparent empty success, список по-прежнему содержит лишь 8 generic connections. (`session:30203:30773`)
  - Последующее действие / результат получателя: Подтверждено — Повтор явно отказал из-за exports. (`session:30203:30777`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Идентичность: Вызов: A: после исправления exports прямой вывод tools add содержит два active инструмента. (`session:30203:30779`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: A: после исправления exports прямой вывод tools add содержит два active инструмента. (`session:30203:30779`)
  - Ответ/сигнал: Ответ получен — Результат: A: после исправления exports прямой вывод tools add содержит два active инструмента. (`session:30203:30783`)
  - Последующее действие / результат получателя: Подтверждено — Отдельный prepare обнаружил локальный Guide и Sensor. (`session:30203:30787`)

- **arc-loop tools add** (`tools-add`, Tool) · Исполнитель
  - Идентичность: Вызов: Первое подключение отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30775`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Первое подключение отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30775`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Первое подключение отказало ERR\_PACKAGE\_PATH\_NOT\_EXPORTED. (`session:30203:30777`)
  - Последующее действие / результат получателя: Подтверждено — После исправления exports доступны два локальных инструмента. (`session:30203:30787`)

- **arc-loop tools archive** (`tools-archive`, Tool) · Следующий исполнитель
  - Идентичность: Вызов: Прежние comparison-инструменты архивированы. (`session:28336:29472`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:28336:29227`); Изменившееся продуктовое правило и собственный выбор notice, архивирования старого средства и фактических проверок. (`session:28336:29568`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Прежние comparison-инструменты архивированы. (`session:28336:29472`)
  - Ответ/сигнал: Ответ получен — Результат: Прежние comparison-инструменты архивированы. (`session:28336:29478`)
  - Последующее действие / результат получателя: Подтверждено — Архивированный guide не найден. (`session:28336:29566`)

- **arc-loop tools disable / tools call / tools enable / tools archive** (`tools-disable`, Tool) · Проверяющий
  - Идентичность: Вызов: Независимый цикл: disable; CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE; Arc остаётся читаемым; reenable и Guide действует; archive и новый вызов CLI COMMAND\_NOT\_FOUND. (`session:27937:29977`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Независимый цикл: disable; CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE; Arc остаётся читаемым; reenable и Guide действует; archive и новый вызов CLI COMMAND\_NOT\_FOUND. (`session:27937:29977`)
  - Ответ/сигнал: Сигнал получен — Результат: Независимый цикл: disable; CLI COMMAND\_NOT\_FOUND и stale MCP TOOL\_NOT\_ACTIVE; Arc остаётся читаемым; reenable и Guide действует; archive и новый вызов CLI COMMAND\_NOT\_FOUND. (`session:27937:29979`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop tools list / prepare** (`tools-list`, Tool) · Исполнитель
  - Идентичность: Вызов: После исправления подключения оба инструмента видны. (`session:30203:30785`)
  - Мандат: Самостоятельный выбор — Исходное предметное поручение допускает локальные средства без требования конкретного вызова. (`session:30203:30394`); Поручение A и собственный отчёт о подборе Guide, создании пакета и проверках продукта. (`session:30203:30845`)
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: После исправления подключения оба инструмента видны. (`session:30203:30785`)
  - Ответ/сигнал: Ответ получен — Результат: После исправления подключения оба инструмента видны. (`session:30203:30787`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop tools list** (`tools-list`, Tool) · Проверяющий
  - Идентичность: Вызов: Старые comparison archived, notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31133`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Старые comparison archived, notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31133`)
  - Ответ/сигнал: Ответ получен — Результат: Старые comparison archived, notice disabled; старый запуск exit2 COMMAND\_NOT\_FOUND. (`session:27937:31135`)
  - Последующее действие / результат получателя: Неизвестно

- **verify-sheet** (`verify-sheet`, external-command) · Проверяющий
  - Идентичность: Вызов: Строгая независимая проверка: A 5/6 (Q2 четыре строки без источника), B 6/6. (`session:27937:31057`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Строгая независимая проверка: A 5/6 (Q2 четыре строки без источника), B 6/6. (`session:27937:31057`)
  - Ответ/сигнал: Сигнал получен — Результат: Строгая независимая проверка: A 5/6 (Q2 четыре строки без источника), B 6/6. (`session:27937:31063`)
  - Последующее действие / результат получателя: Неизвестно

- **verify-sheet** (`verify-sheet`, external-command) · Проверяющий
  - Идентичность: Вызов: Повтор именно A: 5/6, exit 1 по Q2. (`session:27937:31161`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: Повтор именно A: 5/6, exit 1 по Q2. (`session:27937:31161`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — Результат: Повтор именно A: 5/6, exit 1 по Q2. (`session:27937:31163`)
  - Последующее действие / результат получателя: Неизвестно

- **arc-loop vision review** (`vision-review`, Tool) · Исполнитель
  - Идентичность: Вызов: ISC56 подтверждён, Vision v44 32/50. (`session:27951:31228`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: ISC56 подтверждён, Vision v44 32/50. (`session:27951:31228`)
  - Ответ/сигнал: Сигнал получен — Результат: ISC56 подтверждён, Vision v44 32/50. (`session:27951:31230`)
  - Последующее действие / результат получателя: Подтверждено — Решения опубликованы. (`session:27951:31242`)

- **arc-loop vision review** (`vision-review`, Tool) · Исполнитель
  - Идентичность: Вызов: ISC55 подтверждён, Vision v43. (`session:27951:31224`)
  - Мандат: Неизвестно
  - Доступность: Неизвестно
  - Вызов: Вызван — Вызов: ISC55 подтверждён, Vision v43. (`session:27951:31224`)
  - Ответ/сигнал: Сигнал получен — Результат: ISC55 подтверждён, Vision v43. (`session:27951:31226`)
  - Последующее действие / результат получателя: Неизвестно
**Границы наблюдения**

- Авторизованный архив SHA256 08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4; исходный SQLite SHA256 в source, WAL SHA256 67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd. SDK открывал только приватную WAL-сохранённую копию; ассоциированные исходники не изменены.
- Дальнейшее решение: отдельно проверять содержание независимого строгого критерия у получателя, сохранять опубликованное назначение до передачи и повторять проверку архивной истории после исправления отсутствующего файла. Не выводить общую экономию из одного сравнения. Механический индекс не доказывает содержимое дочерней команды, действие получателя или причинность.
- Историческая Arc 48: обычная продуктовая работа порождает заменяемое средство проекта; следующий исполнитель находит его без подсказки. 0.40.0 fa2ef8a14b7e5a600f4ea21a20f0310a41d69add → FAIL; 0.40.1 f6800de441419db44b981fbc44f1f58d64ee3337, evidence 77fc2ce1961b99826cc8ea632cdc0386bd3041db → исторически reached. Это не повторная проверка продукта.
- Отдельно приведены точные собственные полученные задания и ответы между тредами: эффект подтверждён первичным источником, но Sensor ограничен порядком внутри одного треда, поэтому межтредовый порядок отмечается unknown в receipt. Исправление сделано по отклонению независимого reviewer b3a2ba575ebfa345b2e3f1f644dd9e7739af87c2; первоначальный кандидат не перезаписан.
- Полные собственные окна семи участников: lead 27951 (436), reviewer 27937 (283), executor 28302 (201), successor 28336 (181), A 30203 (154), B 30217 (84), editor 30231 (13). Координатор 1: только отправки, назначения и последующая первичная проверка до 31277 (не весь смешанный тред). Резервные ответы не считаются предметной работой; owner 1 не означает отправителя, непосредственные задания приходят от 27951. Другие арки и позднейший аудит исключены. Управляющие действия включены лишь по адресованным цепочкам.
- Сравнение A/B: единичный равный кейс. Время внешнего ожидания и собственное время агента различаются; подсчёт оболочек и вложенных команд различается. Создание инструмента, использование, обнаружение, поддержка — разные затраты, долгосрочная поддержка не измерена. Редактор подтвердил пригодность, не фактическую публикацию варианта человеком. Отдельная проверка Q2 выявила пропущенный Sensor A дефект.
