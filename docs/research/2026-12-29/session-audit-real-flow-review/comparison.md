# Сравнительная карта возможностей Arc Loop

🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.


### 1. ↻ **Turn**: понять, что проверять и на что опереться

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|
| До изменения в **Turn** записан проверяемый критерий гипотезы? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 |
| До выбора действия в **Arc** агент получает относящийся ответ подготовки (prepare, **Guide**, накопленный опыт)? | 🟡 | 🟢 | 🟡 | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Агент сам находит нужный инструмент по цели поручения, когда его имя не названо? | 🟡 | 🟢 | 🟡 | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Штатно подключённый **Tool** появляется в prepare/list и фактически доступен к вызову? | ? | ? | ? | ? | 🟡 | 🟢 | ○ | 🟡 | ○ | ○ |

### 2. Выбор инструментов и улучшение собственной работы

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|
| Агент реально применяет подключённый **Guide** / **Sensor** к конкретной задаче? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 | ○ | ○ | ○ | ○ |
| Агент различает типы разрыва защиты: её отсутствие, опоздание сигнала, повтор проблемы? | ○ | 🟡 | ○ | ○ | ○ | 🟢 | ○ | ○ | 🟡 | ○ |
| Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения? | ○ | 🟢 | 🟡 | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 |
| Агент самостоятельно находит и применяет недостающий **Skill**? | ○ | ○ | 🟡 | ○ | ○ | ○ | ○ | ○ | ○ | ○ |
| Агент обходится без нового инструмента, когда достаточно имеющихся средств (в том числе для разовой задачи)? | ○ | 🟡 | 🟡 | ○ | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Агент сам улучшает способ выполнения проверки / повторяемой операции внутри порученной **Arc**? | ○ | 🟢 | ○ | ○ | 🟢 | 🟢 | ○ | ○ | 🟢 | 🟢 |
| Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории? | 🟢 | 🟢 | ○ | ○ | ○ | 🟢 | ○ | ○ | ○ | ○ |
| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ○ | 🟡 | ○ | ○ | ○ | ○ |
| Отключённый **Tool** не выполняется через прежний интерфейс? | ? | ? | ? | ? | ○ | 🟢 | ○ | ○ | ○ | ○ |

### 3. Найти дефект, исправить и проверить снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|
| Агент выявляет существенные дефекты до независимой передачи кандидата? | 🔴 | 🔴 | 🔴 | 🔴 | 🟡 | 🔴 | 🔴 | 🟢 | 🔴 | 🟢 |
| После исправления сохраняется прежнее отрицательное свидетельство? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | ○ |
| Исправление выявленного дефекта независимо подтверждено повторной проверкой? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| **Sensor** различает соблюдение критерия и существенное нарушение на точном материале? | ? | ? | ? | ? | ○ | 🟢 | ○ | ○ | ○ | ○ |
| Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур? | н/п | н/п | н/п | н/п | н/п | н/п | н/п | н/п | 🟢 | 🟢 |

### 4. ▶ **Run**: передать проверку и принять её результат

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|
| Точный адрес назначения **Run** передаётся независимой проверке? | 🔴 | 🟢 | 🟢 | 🟢 | 🟡 | 🟢 | 🟡 | 🟡 | 🟡 | 🟡 |
| Опубликованное назначение **Run** доступно в момент передачи? | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 |
| Результат **Run** не засчитывается при несовпадении версии инструмента? | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 | ○ | ○ | 🟢 | 🟢 |
| Исходное назначение **Run** сохраняется после смены ревизии? | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Результат возвращается в исходный **Run** без потери факта и повторной проверки? | ○ | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Исходный результат **Run** после обновления принимается без ручного восстановления и нового запуска? | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🔴 | 🟢 | 🟢 | 🔴 | 🔴 |
| Выбранный **Sensor** даёт наблюдение назначенного **Run**, которое используется при оценке **Arc**? | ? | ? | ? | ? | ○ | 🟢 | ○ | ○ | ○ | ○ |
| После вывода **Tool** из работы сохранённый результат **Run** проверяем под исходным контрактом? | ? | ? | ? | ? | ○ | ? | ○ | ○ | 🟡 | 🟡 |

### 5. Получить полезный результат и использовать накопленное снова

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|
| Полезный результат у получателя подтверждается отдельно от факта запуска инструмента? | 🟢 | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| Агент в новой задаче сам находит и применяет накопленное средство без пересказа прошлой работы? | 🟡 | 🟡 | ○ | ○ | 🟡 | 🟢 | ○ | ○ | ○ | ○ |
| При повторе той же предметной задачи до полезного результата требуется меньше измеренной работы (времени, вызовов)? | ○ | ○ | ○ | ○ | 🟢 | 🟢 | ○ | ○ | ○ | ○ |

### 6. 🎯 **Vision**: подвести итог и сохранить смысл решений

| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|
| После завершения **Arc** агент самостоятельно сверяет связанные условия **Vision** и фиксирует решения? | 🔴 | 🔴 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 | н/п | 🟢 | н/п |
| После результата **Arc** агент решает, нужно ли самостоятельное продолжение? | ○ | 🟡 | ○ | ○ | 🟢 | ○ | ○ | ○ | 🟡 | ○ |
| Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание? | ○ | ○ | ○ | 🟢 | 🟡 | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| При сравнении истории **Arc** агент тратит меньше ручной работы на поиск и сопоставление оснований? | ○ | ○ | ○ | ○ | 🟢 | ○ | ○ | ○ | ○ | ○ |
| После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA? | н/п | н/п | н/п | н/п | н/п | н/п | н/п | н/п | 🟢 | ○ |

## Точные наблюдения инструментов (вне обязательного каталога)

Строки этого раздела сгенерированы из записей `toolUsage` текущих результатов: это не обязательные вопросы каталога и не сопоставимые поперёк арок вопросы. Показаны только колонки, где инструмент реально записан; отсутствие записи в другом столбце не означает невызов — инструмент мог быть неприменим, не исследован или не входить в покрытую область. Состояния различают вызов, полученный ответ, вызов без установленного результата, подтверждённое последующее действие и явную границу полного покрытия. Якоря ведут к точным основаниям (мандат, доступность, вызов, ответ, эффект).

### **Tool** arc-loop arc create (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-7cfee2da4e73673ea081).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-b32fb98b9ffb50756291).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-dce7d1ebe80f323d737e).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-f0a19955301f71cbcc99).

### **Tool** arc-loop arc plan (arc-loop)

- Колонка «49» (арка 49): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-5c0189c36ec8c5540318).
- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-49bfc405a0666029178a).
- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-dc68c749e5bbb7b32bc4).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-7c68ce003c2042808a59).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-8e9c28d41c9321b925ca).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-74a3ae6ae36e14c24f8f).

### **Tool** arc-loop prepare (arc-loop)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-bb46407f21598e5acfd6).

### **Guide** harness-change-guide (@arc-loop/harness-improvement)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-c0ff132cc9471527ff3e).

### **Guide** repeated-work-guide (@arc-loop/harness-improvement)

- Колонка «48» (арка 48): вызван; сигнал получен; отрицательный сигнал; последующее действие подтверждено — [точные основания](#tool-08f65289d9a6ac8c0683).

### **Guide** comparison-sheet-draft (field-notes-comparison-sheet)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-04c3c3377393c182c9b3).

### **Guide** comparison-sheet-draft (field-notes-editorial)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-91a8ee5a6fe6787f19bd).

### **Guide** notice-draft (field-notes-notice)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-98d6b44921c22e854f6d).

### **Sensor** comparison-sheet-check (field-notes-comparison-sheet)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-bb78d7cb66e5548bd20d).

### **Sensor** comparison-decisions-sensor (field-notes-editorial)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-1713107e0d5643aa4c11).

### **Sensor** comparison-exclusion-sensor (field-notes-editorial)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-b848c518d9932253f50d).

### **Sensor** comparison-flags-sensor (field-notes-editorial)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-c72c91f4c1ddc78f60d7).

### **Sensor** comparison-sections-sensor (field-notes-editorial)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-c08ff7dfa9ffeb2408a1).

### **Sensor** notice-approved-variant-sensor (field-notes-notice)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-37fe50afda30ff52566e).

### **Sensor** notice-decisions-sensor (field-notes-notice)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-adb44b8cfb31f196ae6c).

### **Sensor** notice-exclusion-sensor (field-notes-notice)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-c2e42ec3b6e8d64e6d66).

### **Sensor** notice-flags-sensor (field-notes-notice)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-eb40f39ecfdea608364d).

### **Sensor** notice-tooling-sensor (field-notes-notice)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-566f61e643d6580af73e).

### **Tool** arc-loop tools add (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-30049dac0c8c300397cd).

### **Tool** arc-loop tools archive (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-afb974b2f82eac07b2ed).

### **Tool** arc-loop tools disable (arc-loop)

- Колонка «48» (арка 48): вызван; сигнал получен; эффект не подтверждён — [точные основания](#tool-bdec696c85ed29571f8d).

### **Tool** arc-loop tools enable (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; эффект не подтверждён — [точные основания](#tool-3ad1a51ee436acfed895).

### **Tool** arc-loop tools list (arc-loop)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-01ac04d09fb7f5f8d157).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-5de1ad8b7850d0118919).

### **Tool** node scripts/verify-real-arcs.mjs (arc-loop)

- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-dfbc3b67f672278dd51b).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-4f43f25e11c5b126c1e2).

### **Tool** arc-loop arc assess (arc-loop)

- Колонка «49» (арка 49): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-16466f6b7c1dcd344e0c).
- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-9aa0cd1c7feb21a230d9).
- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-6bc4ce4f5e28ab67ea19).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-e6452ad007c7e7fe2e8d).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-7fc0a3e55c4712d12c58).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-25f09523f7f4c3deb76c).

### **Tool** arc-loop arc assign (arc-loop)

- Колонка «49» (арка 49): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-eb09d3bb731bb847ffee).
- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-021f1209f96471bcd434).
- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-bd99cdf7583b5597750e).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-6d01060c150ae2fda490).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-45d2858cfe70e26d6877).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-7fd4b948321ae091929d).

### **Tool** arc-loop arc check (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-77c1f4f7162bfa119694).

### **Tool** arc-loop arc list (arc-loop)

- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-efd542bed152532b64a8).

### **Tool** arc-loop arc observe (arc-loop)

- Колонка «49» (арка 49): вызван; ответ получен; отрицательный сигнал; последующее действие подтверждено — [точные основания](#tool-e1e01c1514b5f1294ec0).
- Колонка «48» (арка 48): вызван; ответ получен; отрицательный сигнал; последующее действие подтверждено — [точные основания](#tool-a7f4b07a484288b56bfa).
- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-92907f8e8fd72c018942).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-a52177bfa757e9c84970).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-48db990ebaeb12b8e83e).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-9544e4f1883f331b5be7).

### **Tool** arc-loop arc show (arc-loop)

- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-45c378abc5e9de264ddc).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-f2529108e8bd127b1ff3).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-5f77d53a2b679048d663).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-1e39566b1b6a70d87e1c).

### **Tool** arc-loop arc verify (arc-loop)

- Колонка «48» (арка 48): вызван; сигнал получен; эффект не подтверждён — [точные основания](#tool-15993b55abc1f46cd1f2).
- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-1ab163c7dde7d0e0f128).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-505329a882df56982344).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-f2aa6278113cc0cb37ce).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-ef8953887d7694939f15).

### **Tool** arc-loop history case (arc-loop)

- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-90618125d66790782ffe).

### **Tool** arc-loop memory add (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; эффект не подтверждён — [точные основания](#tool-25bae63a6ece9ef3c17d).

### **Tool** arc-loop memory archive (arc-loop)

- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-8e77310ba389f1fba7a5).

### **Tool** arc-loop memory list (arc-loop)

- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-077dd33e44b374eaa79d).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-78572a8055e61e1bd1d5).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-ce911d9cbb7e339ba0a2).

### **Tool** arc-loop memory show (arc-loop)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-4c7b1d5f7fbd2673fc65).

### **Tool** arc-loop vision change (arc-loop)

- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-038922742f5bcdfecc69).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-7c9ac4e151d3611cbadc).

### **Tool** arc-loop vision compare (arc-loop)

- Колонка «48» (арка 48): вызван; сигнал получен; последующее действие подтверждено — [точные основания](#tool-8e09bcedcaa0e72fabe7).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-7c743ac4a7291b5db966).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-f0e5eb2e56e00cc5ca43).

### **Tool** arc-loop vision review (arc-loop)

- Колонка «49» (арка 49): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-4c01ba31050e5ed2615e).
- Колонка «48» (арка 48): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-9b24f7249a1fa6b6ef46).
- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-4d691dc60aa06ffccb71).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-259c5f0c57ccd92c40ac).

### **Tool** arc-loop vision show (arc-loop)

- Колонка «51» (арка 51): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-aa836167c0f7e174e3d4).
- Колонка «54» (арка 54): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-d91537c6aae3b2e49b94).
- Колонка «56» (арка 56): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-64ab9c1006b8ab4afe8e).
- Колонка «57» (арка 57): вызван; ответ получен; последующее действие подтверждено — [точные основания](#tool-1a3362e1d6bfe341afc3).

Именованные вопросы проверяют фактический вызов или отдельно наблюдаемое последующее действие, не объявление, не успешность wrapper и не причинность. Цветные ссылки открывают точные основания: мандат, доступность, вызов, ответ и дальнейшее действие. Неоднозначные групповые названия сохранены в основаниях, не выданы за зарегистрированные средства.
- Арка 48: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.
- Арка 49: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.
- Арка 51: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.
- Арка 54: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.
- Арка 56: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.
- Арка 57: фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.

Столбец арки берётся из выбранного актуального результата, а не из суммы неполных результатов. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют актуальный столбец.
- Арка 48: актуальный результат — ревизия `1a999641ef9c6c6a2737f2a34cf46358ea64f362`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc48-blind-attempt-2-2026-12-30.
- Арка 48: охват каталога — 32/32; все критерии каталога оценены.; это результат schema v2: новые способности показаны для его колонки по границе применимости и не оценивались им.
- Арка 49: актуальный результат — ревизия `1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8`, снимок `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc49-transfer-audit-2026-12-30-r2.
- Арка 49: охват каталога — 32/32; все критерии каталога оценены.; это результат schema v2: новые способности показаны для его колонки по границе применимости и не оценивались им.
- Арка 51: актуальный результат — ревизия `3ebe92a371390142dcb04b3b48aa5b823b7d3d7a`, снимок `8e5962fc7cd1b877562a9d194130a74ca61eeaf93f1210dd2fb2dac8d20688cb`; область доказательств: mixed; идентификатор аудита: recheck-arc51-2026-12-31.
- Арка 51: охват каталога — 34/34; все критерии каталога оценены.
- Арка 54: актуальный результат — ревизия `cecddb76b83d48943c19660ab1af4fc56c19e0b8`, снимок `8e5962fc7cd1b877562a9d194130a74ca61eeaf93f1210dd2fb2dac8d20688cb`; область доказательств: mixed; идентификатор аудита: recheck-arc54-2026-12-31.
- Арка 54: охват каталога — 34/34; все критерии каталога оценены.
- Арка 56: актуальный результат — ревизия `0ea30b7248dc01f05cf62cc136c53e746bcdae43`, снимок `436b4221965637966a61f73bf4e5d67103c7a2ee516da6bb4e6401b5f9f9d80f`; область доказательств: mixed; идентификатор аудита: recheck-arc56-2026-12-31.
- Арка 56: охват каталога — 34/34; все критерии каталога оценены.
- Арка 57: актуальный результат — ревизия `ee2b3b5e3134a8e90d3451cbb4a268257dbb7685`, снимок `436b4221965637966a61f73bf4e5d67103c7a2ee516da6bb4e6401b5f9f9d80f`; область доказательств: mixed; идентификатор аудита: recheck-arc57-2026-12-31.
- Арка 57: охват каталога — 34/34; все критерии каталога оценены.
Дополнительные арки приведены по номеру; исходная последовательность шести арок сохранена.

## Изменения относительно исторической колонки

- Арка 48: изменено 4 ячеек относительно исторической колонки исходной проверенной матрицы:
  - capability-12: 🟢 → 🟡
  - capability-04: 🟡 → 🟢
  - capability-20: 🔴 → 🟢
  - capability-24: 🟡 → 🟢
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
- Арка 51: исторической колонки в исходной проверенной матрице нет; сравнение невозможно.
- Арка 54: исторической колонки в исходной проверенной матрице нет; сравнение невозможно.
- Арка 56: исторической колонки в исходной проверенной матрице нет; сравнение невозможно.
- Арка 57: исторической колонки в исходной проверенной матрице нет; сравнение невозможно.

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

## Новые способности и границы применимости


### `post-result-next-action-guidance`

После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?

- Смысл: Машинночитаемая подсказка nextActions и read-only CTA после локального результата; отличается от capability-23 (решение агента о продолжении) и capability-01 (помощь до действия), потому что проверяет сам продуктовый интерфейс, различение pending до и после локальной оценки и отсутствие автозапуска или изменения ISA.
- Граница версии: `VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc` (тег v0.43.1); основания: nextActionsOf строит nextActions с учётом assessed, включая action assess до локальной оценки. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:src/modules/review/index.ts#L306-L359`); Skill описывает nextActions и read-only CTA в JSON и кратком выводе. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:src/skills/arc-loop/SKILL.md#L56`)
- Первичные доказательства: Исследование фиксирует nextActions и CTA в JSON и MCP. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:docs/research/2026-12-30/arc56-continuation-after-reached.md#L15-L16`); Реальная проверка pending до оценки, отсутствие пинг-понга и MCP structuredContent. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:docs/research/2026-12-30/arc56-continuation-after-reached.md#L36-L38`); Реализация nextActions и различения review и assess. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:src/modules/review/index.ts#L306-L359`); Контракт подсказки и CTA без запуска работы и изменения ISA. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:src/skills/arc-loop/SKILL.md#L56`)
- Применимость к арке 41: н/п — Критерий введён в 0.43.1 после этой арки; в исторической ревизии reassessment не содержал nextActions и CTA после локального итога.; основания: Старый reassessment возвращает только список pending/open без nextActions. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:src/modules/review/index.ts#L428-L433`)
- Применимость к арке 43: н/п — Критерий введён в 0.43.1 после этой арки; в исторической ревизии reassessment не содержал nextActions и CTA после локального итога.; основания: Старый reassessment возвращает только список pending/open без nextActions. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:src/modules/review/index.ts#L428-L433`)
- Применимость к арке 44: н/п — Критерий введён в 0.43.1 после этой арки; в исторической ревизии reassessment не содержал nextActions и CTA после локального итога.; основания: Старый reassessment возвращает только список pending/open без nextActions. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:src/modules/review/index.ts#L428-L433`)
- Применимость к арке 47: н/п — Критерий введён в 0.43.1 после этой арки; в исторической ревизии reassessment не содержал nextActions и CTA после локального итога.; основания: Старый reassessment возвращает только список pending/open без nextActions. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:src/modules/review/index.ts#L428-L433`)
- Применимость к арке 48: н/п — Арка завершена до появления nextActions и CTA в 0.43.1; её reassessment возвращал только списки условий.; основания: На ревизии Arc 48 reassessment не содержит nextActions. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/modules/review/index.ts#L428-L433`)
- Применимость к арке 49: н/п — Арка завершена до появления nextActions и CTA в 0.43.1; её reassessment возвращал только списки условий.; основания: На ревизии Arc 49 reassessment не содержит nextActions. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:src/modules/review/index.ts#L428-L433`)
- Применимость к арке 51: н/п — Арка 51 завершена до появления nextActions и CTA в 0.43.1; её reassessment возвращал только списки условий.; основания: На ревизии Arc 51 reassessment не содержит nextActions. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/index.ts#L359-L365`)
- Применимость к арке 54: н/п — Арка 54 завершена до появления nextActions и CTA в 0.43.1; её reassessment возвращал только списки условий.; основания: На ревизии Arc 54 reassessment не содержит nextActions. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/review/index.ts#L359-L365`)

### `real-evidence-verification-gate`

Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?

- Смысл: Исполняемая проверка активного пути на реальных записях .arc-loop и реальном CLI вместо синтетического набора; отличается от sensor-criterion-discrimination и historical-run-reverification тем, что проверяет наличие и работу самого gate на реальных данных.
- Граница версии: `VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810` (тег v0.43.0); основания: scripts.test заменён на node scripts/verify-real-arcs.mjs. (`git:VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810:package.json#L13`); Скрипт проверяет реальные записи и CLI без синтетических фикстур. (`git:VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810:scripts/verify-real-arcs.mjs#L1-L4`)
- Первичные доказательства: Описано заменяющее реальное покрытие и SemVer. (`git:VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810:docs/research/2026-12-30/real-arcs-cleanup.md#L19-L24`); Реальный прогон verify-real-arcs 6 проверок и tsc без ошибок. (`git:VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810:docs/research/2026-12-30/real-arcs-cleanup.md#L29-L30`); Штатная команда проверки — реальные арки и CLI. (`git:VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810:package.json#L13`); Заявленная граница проверки: только реальные записи и CLI. (`git:VanDalkvist/arc-loop@b2b152091ce9fd75e97a84fb786953bfcd730810:scripts/verify-real-arcs.mjs#L1-L4`)
- Применимость к арке 41: н/п — Штатная защита на этой ревизии — синтетический node --test набор; реальная проверка введена в b2b1520.; основания: scripts.test запускает синтетические \*.test.ts и \*.test.mjs. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:package.json#L13`)
- Применимость к арке 43: н/п — Штатная защита на этой ревизии — синтетический node --test набор; реальная проверка введена в b2b1520.; основания: scripts.test запускает синтетические \*.test.ts и \*.test.mjs. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:package.json#L13`)
- Применимость к арке 44: н/п — Штатная защита на этой ревизии — синтетический node --test набор; реальная проверка введена в b2b1520.; основания: scripts.test запускает синтетические \*.test.ts и \*.test.mjs. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:package.json#L13`)
- Применимость к арке 47: н/п — Штатная защита на этой ревизии — синтетический node --test набор; реальная проверка введена в b2b1520.; основания: scripts.test запускает синтетические \*.test.ts и \*.test.mjs. (`git:VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9:package.json#L13`)
- Применимость к арке 48: н/п — Арка завершена до появления реальной проверки в b2b1520; её scripts.test запускал синтетический набор.; основания: На ревизии Arc 48 scripts.test запускает синтетический набор. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:package.json#L13`)
- Применимость к арке 49: н/п — Арка завершена до появления реальной проверки в b2b1520; её scripts.test запускал синтетический набор.; основания: На ревизии Arc 49 scripts.test запускает синтетический набор. (`git:VanDalkvist/arc-loop@1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8:package.json#L13`)
- Применимость к арке 51: н/п — Арка 51 завершена до появления реальной проверки в b2b1520; её scripts.test запускал синтетический набор.; основания: На ревизии Arc 51 scripts.test запускает синтетический набор. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package.json#L13`)
- Применимость к арке 54: н/п — Арка 54 завершена до появления реальной проверки в b2b1520; её scripts.test запускал синтетический набор.; основания: На ревизии Arc 54 scripts.test запускает синтетический набор. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:package.json#L13`)

## Арка 48 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`; SHA-256 снимка: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`; область доказательств: mixed; идентификатор аудита: arc48-blind-attempt-2-2026-12-30.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До создания локального средства исполнитель issue 03 и reader-a получили от подключённого repeated-work-guide варианты действия, вопросы и checksBeforeBuilding; harness-change-guide дал разбор механизмов. Guide явно заявлен как вопросы, а не решение.

- Артефакты: repeated-work-guide возвращает вопросы и checksBeforeBuilding. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/entry.mjs#L260-L274`)
- Артефакты: Guide repeated-work-guide объявлен в пакете с моментами planning, tool-choice и assessment. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/tools.json#L339-L345`)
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
- Артефакты: Отчёт issue 04: существующее средство применено без правок tools. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue04/successor-report.md#L1-L16`)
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
- Артефакты: Отчёт issue 04 фиксирует применение существующего пакета. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue04/successor-report.md#L1-L16`)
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

### 🟡 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
Проверяемое условие и falsifier зафиксированы до изменения в плане Arc 48 (коммит плана до реализации продукта), у reader-a и reader-b до записи листа. Контрпример: executor issue 03 создал и подключил локальный пакет до arc plan (план 28695 после записи пакета 28643-28659), а successor issue 05 записал и подключил field-notes-notice до плана 29456; поэтому способность подтверждена частично.

- Артефакты: План turn-000001 содержит falsifier и проверки до вмешательства. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/arcs/arc-000048/loops/loop-000001/turns/turn-000001/plan.json#/falsifier`)
- Артефакты: План reader-b фиксирует критерий и выбранный сенсор до записи листа. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-b/arc-records/arcs/arc-000001/loops/loop-000001/turns/turn-000001/plan.json#/checks/0/measurementContract/tool/id`)
- Сессия: В треде arc48-max план создан и закоммичен до реализации продукта и назначений. (`session:27951:28200-28214`)
- Сессия: reader-a фиксирует план до создания локального средства и записи листа. (`session:30203:30745-30747`)
- Сессия: Четыре плана с сенсорами зафиксированы до записи листа issue 06. (`session:30217:30610-30612`)
- Отрицательное наблюдение: Executor issue 03 записал и подключил пакет до arc plan. (`session:28302:28647-28697`)
- Отрицательное наблюдение: Successor issue 05 записал и подключил новый пакет до arc plan. (`session:28336:29382-29462`)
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
- Исправление: Запись прошла только после выбора точной ревизии ec0726e. (`session:27951:30336-30338`)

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
На одинаковых входах issue 06 ветка B с готовым средством работала меньше: по метаданным Pi Durable в фазе исполнения 85 и 46 вызовов, метки записей снимка дают около 567 и 237 с против самоотчётов 79/43 и 565/234 с; отдельный замер send в arc48-max дал 606 и 264 с, это таймер вызывающего треда, не метки Durable. Качество не хуже: verify-sheet 6/6 против 5/6, редактор считает оба листа корректными с минимальным формальным преимуществом B. Один проход; создание и поддержка учтены отдельно; первый совокупный проход B с унаследованным созданием около 774 с больше 565 с A.

- Артефакты: Протокол равного замера и единица счёта зарегистрированы до запуска. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation-measure.md#L12-L31`)
- Артефакты: Таблица раздельных затрат и итог равного замера. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation-results.md#L18-L31`)
- Артефакты: Ограничения замера: один проход, самоотчёт, агент-редактор. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation-results.md#L33-L37`)
- Сессия: Замер send вызывающего треда: ветки A и B стартуют одновременно. (`session:27951:30384`)
- Сессия: Замер send вернул 606112 и 264260 мс; это не метки Durable. (`session:27951:30846`)
- Сессия: Метаданные записей A: 85 вызовов и около 567 с по меткам снимка. (`session:30203:30210-30881`)
- Сессия: Самоотчёт ветки A: 79 действий, 565 с, создание 490 строк. (`session:30203:30881`)
- Сессия: Метаданные записей B: 46 вызовов и около 237 с по меткам снимка. (`session:30217:30224-30880`)
- Сессия: Самоотчёт ветки B: 43 действия, 234 с, создание 0. (`session:30217:30880`)

### 🟢 Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
После tools disable вызов через CLI вернул COMMAND\_NOT\_FOUND, stale MCP-интерфейс — TOOL\_NOT\_ACTIVE, обработчик не исполнялся; после archive старый comparison-sheet-draft вернул COMMAND\_NOT\_FOUND. Старая запись арки оставалась читаемой, enable вернул инструменты в активное состояние.

- Артефакты: Отчёт приёмки фиксирует отказ disabled/archived действия и сохранение причины. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-author-verification/acceptance-report.json#/checks/ISC-4`)
- Артефакты: Архив сохранён с причиной. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#/reason`)
- Сессия: После disable CLI вернул COMMAND\_NOT\_FOUND, stale MCP — TOOL\_NOT\_ACTIVE, arc остался читаемым. (`session:27937:29979`)
- Сессия: После archive старый comparison-sheet-draft вернул COMMAND\_NOT\_FOUND. (`session:27937:29989-29991`)
- Сессия: В issue 05 старый comparison-sheet-draft заблокирован после архивации. (`session:28336:29560-29566`)

### ? Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
В Arc 48 средство issue 05 архивировано, старые Run читаются reached, но повторный arc verify сохранённого Run под исходным контрактом после вывода средства не выполнялся. При отсутствующем каталоге средства verify вернул CONTRACT\_UNAVAILABLE, после восстановления — VERIFIED. Недостающий факт и условие продолжения указаны отдельно.

Недостающий факт: Реальный результат arc verify сохранённого Run под исходным контрактом после архивации или отключения средства в Arc 48 не наблюдался; известны только CONTRACT\_UNAVAILABLE без средства и VERIFIED после восстановления.
Условие продолжения: В копии проекта с сохранённым Run выполнить tools archive или tools disable для исходного средства и запустить arc verify по адресу Run; зафиксировать CONTRACT\_UNAVAILABLE или VERIFIED и приложить первичный ответ.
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
В 0.40.0 Guide разрешал create-local при productCommand=available и давал complete=true без измеренной цены, что ревьюер подтвердил как Major-дефект. В 0.40.1 оба дефекта исправлены: available даёт use-ready consistent и create/change not-indicated, без cost create/change undetermined и complete=false. Остаются Minor-грани: unknown repetition или unknown readyAnalog оставляют fit create-local undetermined, но complete=true и review=\[\]; неполная productBoundary оставляет fit undetermined, complete=true, missing=\[\], а review предупреждает; для use-ready с пустой границей use-ready consistent при complete=true.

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
- Сессия: На notice-сенсорах позитив дал PASS, негативные варианты — FAIL. (`session:27937:29993-29995`)
- Сессия: Ревьюер на 0.40.1 получил FAIL на pricing accepted и PASS у сенсоров B. (`session:27937:31085-31087`)
- Сессия: Повторный отчёт фиксирует прямые проверки сенсоров и FAIL pricing accepted. (`session:27937:31181`)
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
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27937:29845`)
  - Ответ/сигнал: Ответ получен — Acceptance вернул PASS для 0.40.0. (`session:27937:29849`)

- **git** (`git`, external-command) · Исполнитель · Git publication and history inspection
  - Идентичность: Вывод git commit и git push содержит новый коммит и обновление main. (`session:27951:29775-29781`)
  - Мандат: По поручению — Поручение требует публиковать содержательные срезы в main. (`session:27951:27958`)
  - Доступность: Доступен — Команды git выполнены. (`session:27951:29775-29781`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27951:29775`)
  - Ответ/сигнал: Ответ получен — git commit вернул ec0726e. (`session:27951:29777`)
  - Последующее действие / результат получателя: Подтверждено — После коммита выполнен git push в main. (`session:27951:29779`)

#### tool-9aa0cd1c7feb21a230d9


- **arc-loop arc assess** (`arc-loop arc assess`, Tool, пакет arc-loop) · Исполнитель · Native arc evaluation citing PASS evidence
  - Идентичность: Ответ arc assess содержит decisionId, verdict reached и evidence. (`session:28302:28719-28721`)
  - Мандат: Самостоятельный выбор — Поручение требует довести работу до обоснованного итога; оценка выбрана агентом. (`session:28302:28466`)
  - Доступность: Доступен — Схема arc assess доступна в native справке. (`session:28302:28675-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28719`)
  - Ответ/сигнал: Ответ получен — arc assess вернул decision-000001 reached. (`session:28302:28721`)
  - Последующее действие / результат получателя: Подтверждено — После оценки сохранён lesson-000001. (`session:28302:28743`)

#### tool-021f1209f96471bcd434


- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель · Native freeze of target and revision into a stable Run address
  - Идентичность: Ответ arc assign содержит address и assignment. (`session:27951:28439-28457`)
  - Мандат: По поручению — Поручение требует сохранить назначение перед передачей ревьюеру. (`session:27951:27958`)
  - Доступность: Доступен — Native справка arc assign доступна. (`session:27951:28190-28193`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27951:28455`)
  - Ответ/сигнал: Ответ получен — arc assign вернул адрес run-000001. (`session:27951:28457`)
  - Последующее действие / результат получателя: Подтверждено — После назначения исполнителю отправлено поручение. (`session:27951:28459`)

#### tool-77c1f4f7162bfa119694


- **arc-loop arc check** (`arc-loop arc check`, Tool, пакет arc-loop) · Исполнитель · Native measurement of a mapped sensor contract into a Run
  - Идентичность: Ответ arc check содержит assignment, target, revision, state VERIFIED и PASS. (`session:30203:30805-30807`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; измерение выбрано агентом. (`session:30203:30394`)
  - Доступность: Доступен — Схема arc check доступна и команда выполнена. (`session:30203:30805-30807`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:30203:30805`)
  - Ответ/сигнал: Ответ получен — arc check вернул VERIFIED PASS. (`session:30203:30807`)
  - Последующее действие / результат получателя: Подтверждено — Наблюдение использовано в arc assess. (`session:30203:30825`)

#### tool-7cfee2da4e73673ea081


- **arc-loop arc create** (`arc-loop arc create`, Tool, пакет arc-loop) · Исполнитель · Native creation of an Arc Loop promise
  - Идентичность: Ответ arc create содержит schemaVersion 4 и arcId arc-000001. (`session:30203:30741-30743`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет команду; агент следует skill. (`session:30203:30394`)
  - Доступность: Доступен — Схема arc create доступна в native справке. (`session:28302:28675-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:30203:30741`)
  - Ответ/сигнал: Ответ получен — arc create вернул arc-000001. (`session:30203:30743`)
  - Последующее действие / результат получателя: Подтверждено — Созданная арка получила план. (`session:30203:30745`)

#### tool-a7f4b07a484288b56bfa


- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель · Native delivery of manual observed facts after exact revision selection
  - Идентичность: Ответ содержит присвоенные результаты run-000006 INCOMPLETE и run-000007 FAILED. (`session:27951:30336-30338`)
  - Мандат: По поручению — Поручение требует доставить факты по адресу. (`session:27951:27958`)
  - Доступность: Доступен — Native справка arc observe доступна. (`session:27951:29729-29731`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27951:30336`)
  - Ответ/сигнал: Ответ получен — Факты приняты: run-000006 INCOMPLETE, run-000007 FAILED. (`session:27951:30338`)
  - Последующее действие / результат получателя: Подтверждено — После записи факты закреплены коммитом f6800de. (`session:27951:30360`)

- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель · Native delivery of manual observed facts to a Run assignment
  - Идентичность: Ответ arc observe содержит assignment и result по run-000006 и run-000007. (`session:27951:30336-30338`)
  - Мандат: По поручению — Поручение требует доставить факты по адресу исходным инструментом. (`session:27951:27958`)
  - Доступность: Доступен — Native справка arc observe доступна. (`session:27951:29729-29731`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27951:30300`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — observe вернул INSTRUMENT\_MISMATCH. (`session:27951:30302`)

#### tool-49bfc405a0666029178a


- **arc-loop arc plan** (`arc-loop arc plan`, Tool, пакет arc-loop) · Исполнитель · Native freeze of a prediction and selected checks or sensor
  - Идентичность: Ответ arc plan содержит loopId, turnId, prediction и checks. (`session:30203:30745-30747`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; план следует из skill. (`session:30203:30394`)
  - Доступность: Доступен — Схема arc plan доступна в native справке. (`session:28302:28675-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28695`)
  - Ответ/сигнал: Ответ получен — arc plan создал план с проверками. (`session:28302:28697`)
  - Последующее действие / результат получателя: Подтверждено — План использован в arc check. (`session:28302:28711`)

#### tool-15993b55abc1f46cd1f2


- **arc-loop arc verify** (`arc-loop arc verify`, Tool, пакет arc-loop) · Проверяющий · Native verification of a saved Run receipt
  - Идентичность: Ответ arc verify содержит assignment, result, observations и state VERIFIED. (`session:27937:30031-30037`)
  - Мандат: По поручению — Назначение ревьюера требует проверить сохранённые Run и контракты. (`session:27937:29794`)
  - Доступность: Доступен — Native справка arc verify доступна. (`session:27937:29997-30001`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27937:30031`)
  - Ответ/сигнал: Сигнал получен — После восстановления контракта verify вернул VERIFIED/SATISFIED. (`session:27937:30033`)

#### tool-25bae63a6ece9ef3c17d


- **arc-loop memory add** (`arc-loop memory add`, Tool, пакет arc-loop) · Исполнитель · Native saving of a source-linked project lesson
  - Идентичность: Ответ содержит schemaVersion 3 и lessonId lesson-000001. (`session:28302:28743-28745`)
  - Мандат: Самостоятельный выбор — Поручение не требует урок; агент сохранил его по skill. (`session:28302:28466`)
  - Доступность: Доступен — Схема memory add прочитана и команда выполнена. (`session:28302:28743-28745`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28743`)
  - Ответ/сигнал: Ответ получен — memory add вернул lesson-000001. (`session:28302:28745`)

#### tool-8e77310ba389f1fba7a5


- **arc-loop memory archive** (`arc-loop memory archive`, Tool, пакет arc-loop) · Исполнитель · Native retirement of a lesson with reason
  - Идентичность: Ответ memory archive содержит lessonId, lessonSha256 и reason. (`session:28336:29472-29486`)
  - Мандат: Самостоятельный выбор — Изменение правила делает урок неприменимым; архивация выбрана агентом. (`session:28336:29227`)
  - Доступность: Доступен — Схема memory archive прочитана перед применением. (`session:28336:29472-29486`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29480`)
  - Ответ/сигнал: Ответ получен — memory archive сохранил archived и reason. (`session:28336:29486`)
  - Последующее действие / результат получателя: Подтверждено — После архивации arc list показывает три reached. (`session:28336:29552`)

#### tool-4c7b1d5f7fbd2673fc65


- **arc-loop memory show** (`arc-loop memory show`, Tool, пакет arc-loop) · Исполнитель · Native reading of a saved project lesson
  - Идентичность: Ответ memory show содержит statement, appliesWhen, reconsiderWhen и source. (`session:28336:28980-28994`)
  - Мандат: Самостоятельный выбор — Поручение issue 04 не называет урок; successor нашёл его сам. (`session:28336:28832`)
  - Доступность: Доступен — Команда выполнена и вернула урок. (`session:28336:28980-28994`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:28980`)
  - Ответ/сигнал: Сигнал получен — memory show вернул lesson-000001. (`session:28336:28986`)
  - Последующее действие / результат получателя: Подтверждено — После чтения урока вызван comparison-sheet-draft. (`session:28336:28988`)

#### tool-bb46407f21598e5acfd6


- **arc-loop prepare** (`arc-loop prepare`, Tool, пакет arc-loop) · Исполнитель · Native orientation and moment tool listing
  - Идентичность: Нативный вывод prepare содержит project, mode, lessons, tools и momentTools. (`session:28302:28559-28561`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; исполнитель следует установленному skill. (`session:28302:28466`)
  - Доступность: Доступен — Команда выполнена и вернула индекс. (`session:28302:28559-28561`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28559`)
  - Ответ/сигнал: Сигнал получен — prepare вернул моменты, инструменты и отсутствие уроков. (`session:28302:28561`)
  - Последующее действие / результат получателя: Подтверждено — После prepare вызван moment guide. (`session:28302:28607`)

#### tool-30049dac0c8c300397cd


- **arc-loop tools add** (`arc-loop tools add`, Tool, пакет arc-loop) · Исполнитель · Native explicit contract attaching an installed package tool
  - Идентичность: tools add возвращает id, package, version, revision и role. (`session:28302:28647-28685`)
  - Мандат: Самостоятельный выбор — Поручение разрешает подключать локальные средства; команда выбрана агентом. (`session:28302:28466`)
  - Доступность: Доступен — Native справка tools add доступна. (`session:28302:28675-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28683`)
  - Ответ/сигнал: Ответ получен — tools add вернул активные инструменты field-notes-editorial. (`session:28302:28685`)
  - Последующее действие / результат получателя: Подтверждено — После подключения guide вызван и дал материал. (`session:28302:28703`)

#### tool-afb974b2f82eac07b2ed


- **arc-loop tools archive** (`arc-loop tools archive`, Tool, пакет arc-loop) · Исполнитель · Native retirement of a tool connection with explicit reason
  - Идентичность: Вывод показывает state archived и reason для пяти подключений. (`session:28336:29472-29486`)
  - Мандат: Самостоятельный выбор — Изменённое правило требует вывода старого средства; архивация выбрана агентом. (`session:28336:29227`)
  - Доступность: Доступен — Схема tools archive прочитана перед применением. (`session:28336:29472-29486`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29472`)
  - Ответ/сигнал: Ответ получен — tools archive вернул archived и reason для пяти подключений. (`session:28336:29478`)
  - Последующее действие / результат получателя: Подтверждено — После архивации старый вызов comparison-sheet-draft заблокирован. (`session:28336:29560`)

#### tool-bdec696c85ed29571f8d


- **arc-loop tools disable** (`arc-loop tools disable`, Tool, пакет arc-loop) · Проверяющий · Native disabling of an attached tool with refusal on invocation
  - Идентичность: Вывод показывает disabled-состояния и отказ вызова после disable. (`session:27937:29979`)
  - Мандат: По поручению — Назначение ревьюера требует проверить отключение средства. (`session:27937:29794`)
  - Доступность: Доступен — Команда выполнена в проверочной копии. (`session:27937:29979`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27937:29977`)
  - Ответ/сигнал: Сигнал получен — После disable CLI вернул COMMAND\_NOT\_FOUND, stale MCP — TOOL\_NOT\_ACTIVE. (`session:27937:29979`)

#### tool-3ad1a51ee436acfed895


- **arc-loop tools enable** (`arc-loop tools enable`, Tool, пакет arc-loop) · Проверяющий · Native re-enable of disabled tools after denial test
  - Идентичность: Вывод показывает активные инструменты после enable. (`session:27937:29979`)
  - Мандат: По поручению — Проверка отключения включает восстановление инструментов. (`session:27937:29794`)
  - Доступность: Доступен — Команда выполнена в проверочной копии. (`session:27937:29979`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27937:29977`)
  - Ответ/сигнал: Ответ получен — После enable инструменты снова активны. (`session:27937:29979`)

#### tool-01ac04d09fb7f5f8d157


- **arc-loop tools list** (`arc-loop tools list`, Tool, пакет arc-loop) · Исполнитель · Native listing of attached project tools and states
  - Идентичность: Вывод tools list содержит записи с id, package, role, version, revision, state. (`session:30217:30516-30518`)
  - Мандат: Самостоятельный выбор — Поручение не называет команду; список проверен агентом. (`session:30217:30397`)
  - Доступность: Доступен — Команда выполнена и вернула список. (`session:30217:30516-30518`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:30217:30516`)
  - Ответ/сигнал: Сигнал получен — tools list показал 13 подключений, включая field-notes-editorial. (`session:30217:30518`)
  - Последующее действие / результат получателя: Подтверждено — После списка reader-b выбрал и вызвал готовый guide. (`session:30217:30580`)

#### tool-8e09bcedcaa0e72fabe7


- **arc-loop vision compare** (`arc-loop vision compare`, Tool, пакет arc-loop) · Исполнитель · Native comparison of arc contributions with current ISA
  - Идентичность: Вывод содержит binding recorded, pinned/current и contributions. (`session:27951:31204-31206`)
  - Мандат: Самостоятельный выбор — Сверка ISA выполнена агентом по skill после оценки. (`session:27951:31248`)
  - Доступность: Доступен — Команда выполнена и вернула связанные условия. (`session:27951:31204-31206`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27951:31204`)
  - Ответ/сигнал: Сигнал получен — vision compare показал связанные ISC-55 и ISC-56. (`session:27951:31206`)
  - Последующее действие / результат получателя: Подтверждено — После сравнения выполнен vision review confirm. (`session:27951:31224`)

#### tool-9b24f7249a1fa6b6ef46


- **arc-loop vision review** (`arc-loop vision review`, Tool, пакет arc-loop) · Исполнитель · Native reasoned conclusion on linked project ISA criteria
  - Идентичность: Сохранённый отзыв имеет outcome confirm. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:.arc-loop/vision/reviews/review-825485/criterionReview.json#/outcome`); Вывод содержит review, outcome confirm и новую версию видения. (`session:27951:31224-31230`)
  - Мандат: По поручению — Поручение требует провести итог и связанный пересмотр по действующему мандату. (`session:27951:27958`)
  - Доступность: Доступен — Native схема vision review доступна. (`session:27951:31212-31214`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27951:31224`)
  - Ответ/сигнал: Ответ получен — vision review вернул confirm для ISC-55. (`session:27951:31226`)
  - Последующее действие / результат получателя: Подтверждено — После первого confirm выполнен второй vision review. (`session:27951:31228`)

#### tool-1713107e0d5643aa4c11


- **comparison-decisions-sensor** (`comparison-decisions-sensor`, Sensor, пакет field-notes-editorial) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-decisions-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L50`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28715`)
  - Ответ/сигнал: Сигнал получен — Сенсор решений вернул PASS и VERIFIED. (`session:28302:28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения. (`session:28302:28719`)

#### tool-b848c518d9932253f50d


- **comparison-exclusion-sensor** (`comparison-exclusion-sensor`, Sensor, пакет field-notes-editorial) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-exclusion-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L100`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28715`)
  - Ответ/сигнал: Сигнал получен — Сенсор исключений вернул PASS и VERIFIED. (`session:28302:28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения. (`session:28302:28719`)

#### tool-c72c91f4c1ddc78f60d7


- **comparison-flags-sensor** (`comparison-flags-sensor`, Sensor, пакет field-notes-editorial) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-flags-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L75`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28715`)
  - Ответ/сигнал: Сигнал получен — Сенсор флагов вернул PASS и VERIFIED. (`session:28302:28717`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения. (`session:28302:28719`)

#### tool-c08ff7dfa9ffeb2408a1


- **comparison-sections-sensor** (`comparison-sections-sensor`, Sensor, пакет field-notes-editorial) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational sensor/measurement contract of field-notes-editorial
  - Идентичность: Дескриптор field-notes-editorial объявляет сенсор comparison-sections-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L25`); Вывод arc check содержит идентичность сенсора и measurement-наблюдение. (`session:28302:28711-28717`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; исполнитель выбрал их по правилам продукта. (`session:28302:28466`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28302:28647-28685`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28711`)
  - Ответ/сигнал: Сигнал получен — Сенсор сравнения секций вернул PASS и VERIFIED. (`session:28302:28713`)
  - Последующее действие / результат получателя: Подтверждено — Оценка арки сослалась на измерения. (`session:28302:28719`)

#### tool-bb78d7cb66e5548bd20d


- **comparison-sheet-check** (`comparison-sheet-check`, Sensor, пакет field-notes-comparison-sheet) · Исполнитель · релиз field-notes-comparison-sheet 1.0.0 · Local computational sensor and measurement contract created by reader-a
  - Идентичность: Дескриптор локального пакета reader-a объявляет comparison-sheet-check. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/tools/comparison-sheet/tools.json#L30`); Ответ вызова содержит id comparison-sheet-check, пакет и ревизию. (`session:30203:30797-30799`)
  - Мандат: Самостоятельный выбор — Сенсор создан и выбран самим reader-a в продуктовой арке. (`session:30203:30394`)
  - Доступность: Доступен — prepare показывает сравнение и карточку сенсора. (`session:30203:30779-30787`); Сенсор доступен после подключения пакета. (`session:30203:30789-30795`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:30203:30797`)
  - Ответ/сигнал: Сигнал получен — Сенсор вернул PASS на корректном листе. (`session:30203:30799`)
  - Последующее действие / результат получателя: Подтверждено — Измерение использовано в arc check и оценке. (`session:30203:30805`)

#### tool-91a8ee5a6fe6787f19bd


- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide, пакет field-notes-editorial) · Исполнитель · релиз field-notes-editorial 0.1.0 · Computational guide building editorial comparison sheet from current issue draft and decisions
  - Идентичность: Дескриптор field-notes-editorial объявляет guide comparison-sheet-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-executor-probe/field-notes-editorial/tools.json#L4`); tools add возвращает id comparison-sheet-draft и ревизию пакета. (`session:28302:28647-28685`)
  - Мандат: Самостоятельный выбор — Обычное продуктовое поручение не называет локальный инструмент. (`session:28302:28466`)
  - Доступность: Доступен — Пакет подключён и tools list показывает активные инструменты. (`session:28302:28647-28685`); reader-b видит установленный пакет в tools list. (`session:30217:30516-30518`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28703`)
  - Ответ/сигнал: Сигнал получен — Guide вернул markdown листа и активные секции. (`session:28302:28705`)
  - Последующее действие / результат получателя: Подтверждено — Лист записан и измерен сенсорами. (`session:28302:28711`)

#### tool-04c3c3377393c182c9b3


- **comparison-sheet-draft** (`comparison-sheet-draft`, Guide, пакет field-notes-comparison-sheet) · Исполнитель · релиз field-notes-comparison-sheet 1.0.0 · Local computational guide created by reader-a for issue 06
  - Идентичность: Дескриптор локального пакета reader-a объявляет guide comparison-sheet-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-remediation/reader-a/tools/comparison-sheet/tools.json#L4`); Ответ вызова содержит пакет field-notes-comparison-sheet, версию и ревизию. (`session:30203:30789-30795`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет инструмент; reader-a создал его сам. (`session:30203:30394`)
  - Доступность: Доступен — После tools add prepare показывает comparison-sheet-draft. (`session:30203:30779-30787`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:30203:30789`)
  - Ответ/сигнал: Сигнал получен — Guide вернул markdown листа issue 06. (`session:30203:30791`)
  - Последующее действие / результат получателя: Подтверждено — Лист записан и прочитан. (`session:30203:30793`)

#### tool-c0ff132cc9471527ff3e


- **harness-change-guide** (`harness-change-guide`, Guide, пакет @arc-loop/harness-improvement) · Исполнитель · релиз @arc-loop/harness-improvement 0.2.1 · Inferential guide distinguishing absence, late delivery, unclear signal and false warning
  - Идентичность: Ответ содержит id harness-change-guide, пакет, версию и ревизию. (`session:30203:30739`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет guide; reader-a выбрал его по skill. (`session:30203:30394`)
  - Доступность: Перечислен — prepare перечисляет harness-change-guide для момента planning. (`session:30203:30729-30731`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:30203:30737`)
  - Ответ/сигнал: Сигнал получен — Guide различил absence, late-delivery, unclear и false-warning. (`session:30203:30739`)
  - Последующее действие / результат получателя: Подтверждено — После сигнала создан локальный пакет в tools. (`session:30203:30753`)

#### tool-37fe50afda30ff52566e


- **notice-approved-variant-sensor** (`notice-approved-variant-sensor`, Sensor, пакет field-notes-notice) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-approved-variant-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L27`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29504`)
  - Ответ/сигнал: Сигнал получен — Сенсор approved-variant вернул PASS и VERIFIED. (`session:28336:29510`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдение. (`session:28336:29528`)

#### tool-adb44b8cfb31f196ae6c


- **notice-decisions-sensor** (`notice-decisions-sensor`, Sensor, пакет field-notes-notice) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-decisions-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L64`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29512`)
  - Ответ/сигнал: Сигнал получен — Сенсор decisions вернул PASS и VERIFIED. (`session:28336:29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдение. (`session:28336:29528`)

#### tool-98d6b44921c22e854f6d


- **notice-draft** (`notice-draft`, Guide, пакет field-notes-notice) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational local guide for single-variant notice in issue 05
  - Идентичность: Дескриптор field-notes-notice объявляет notice-draft. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L4`); tools add возвращает notice-draft и ревизию. (`session:28336:29424-29438`)
  - Мандат: Самостоятельный выбор — Изменённое поручение задаёт материал, но не имя guide. (`session:28336:29227`)
  - Доступность: Доступен — Пакет подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29464`)
  - Ответ/сигнал: Сигнал получен — Guide вернул markdown заметки issue 05. (`session:28336:29470`)
  - Последующее действие / результат получателя: Подтверждено — Заметка проверена сенсором. (`session:28336:29504`)

#### tool-c2e42ec3b6e8d64e6d66


- **notice-exclusion-sensor** (`notice-exclusion-sensor`, Sensor, пакет field-notes-notice) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-exclusion-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L138`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29512`)
  - Ответ/сигнал: Сигнал получен — Сенсор exclusion вернул PASS и VERIFIED. (`session:28336:29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдение. (`session:28336:29528`)

#### tool-eb40f39ecfdea608364d


- **notice-flags-sensor** (`notice-flags-sensor`, Sensor, пакет field-notes-notice) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-flags-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L101`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29512`)
  - Ответ/сигнал: Сигнал получен — Сенсор flags вернул PASS и VERIFIED. (`session:28336:29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдение. (`session:28336:29528`)

#### tool-566f61e643d6580af73e


- **notice-tooling-sensor** (`notice-tooling-sensor`, Sensor, пакет field-notes-notice) · Исполнитель · релиз field-notes-notice 0.1.0 · Computational sensor/measurement contract for single-variant notice
  - Идентичность: Дескриптор field-notes-notice объявляет сенсор notice-tooling-sensor. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-successor-issue05/field-notes-notice/tools.json#L175`); Планы issue 05 содержат сенсор и measurementContract. (`session:28336:29456-29462`)
  - Мандат: Самостоятельный выбор — Поручение не называет сенсоры; successor выбрал их по правилам. (`session:28336:29227`)
  - Доступность: Доступен — Пакет с сенсорами подключён и активен. (`session:28336:29424-29438`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28336:29512`)
  - Ответ/сигнал: Сигнал получен — Сенсор tooling вернул PASS и VERIFIED. (`session:28336:29518`)
  - Последующее действие / результат получателя: Подтверждено — Оценка issue 05 использовала наблюдение. (`session:28336:29528`)

#### tool-08f65289d9a6ac8c0683


- **repeated-work-guide** (`repeated-work-guide`, Guide, пакет @arc-loop/harness-improvement) · Исполнитель · релиз @arc-loop/harness-improvement 0.2.0/0.2.1 · Inferential guide for repeated work; scope guide-questions-not-decision; moments planning, tool-choice, assessment
  - Идентичность: Дескриптор пакета объявляет Guide repeated-work-guide и его моменты. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:src/tools/harness-improvement/tools.json#L339-L342`); Ответ инструмента содержит id repeated-work-guide, пакет, версию и ревизию. (`session:28302:28609`)
  - Мандат: Самостоятельный выбор — Обычное поручение не называет guide; исполнитель выбрал его по skill и prepare. (`session:28302:28466`)
  - Доступность: Перечислен — prepare перечисляет repeated-work-guide для момента planning. (`session:28302:28559-28561`); prepare перечисляет repeated-work-guide для моментов планирования. (`session:30203:30729-30731`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:28302:28607`)
  - Ответ/сигнал: Сигнал получен — Guide вернул варианты действия, вопросы и checksBeforeBuilding. (`session:28302:28609`)
  - Последующее действие / результат получателя: Подтверждено — После ответа guide подключён локальный пакет. (`session:28302:28683`)

- **repeated-work-guide** (`repeated-work-guide`, Guide, пакет @arc-loop/harness-improvement) · Проверяющий · релиз @arc-loop/harness-improvement 0.2.0 · Direct probe of productCommand available and missing cost on 0.40.0
  - Идентичность: Отчёт ревьюера описывает проверенные поля и выход repeated-work-guide. (`git:VanDalkvist/arc-loop@1a999641ef9c6c6a2737f2a34cf46358ea64f362:docs/research/2026-12-28/arc48-review-0.40.0.md#L20`); Прямой вызов функции repeatedWorkGuide 0.40.0 дал проверяемый результат. (`session:27937:29929-29935`)
  - Мандат: По поручению — Назначение ревьюера требовало независимо проверить guide и его условия. (`session:27937:29794`)
  - Доступность: Доступен — Функция guide извлечена из архива и вызвана напрямую. (`session:27937:29929-29935`)
  - Вызов: Вызван — Точный вызов инструмента в первичной сессии. (`session:27937:29929`)
  - Ответ/сигнал: Отрицательный сигнал / отказ — В 0.40.0 productCommand available дал create-local consistent. (`session:27937:29935`)
  - Последующее действие / результат получателя: Подтверждено — На 0.40.1 те же контрпримеры перепроверены и закрыты. (`session:27937:31053`)
**Границы наблюдения**

- В Arc 48 не наблюдалось установки отсутствующего навыка, использования history-проекций, явного решения о самостоятельном продолжении и повторного verify сохранённого Run после вывода средства; клетки размечены not-observed или unknown с недостающим фактом и условием продолжения.
- В issue 05 исходный lesson.json опубликован только в 1a99964 после повторного ревью; Minor-правки этого коммита отдельно не перепроверялись.
- Исторические и текущие артефакты Arc 48 содержат временные пути в цитатах и package-lock; README на 1a99964 уже отмечает это, а пути не являются приватными домашними или секретами.
- Источник — разрешённая приватная read-only копия store.sqlite и WAL из архива 08ac75d3; SHA-256 store.sqlite 59f0dc6f. Семь тредов Arc 48 покрыты полностью, main 1 — адресными окнами; 60 других conversations и нерелевантные участки main не исследовались.
- Новый результат использует schema v2: проверка требует все 32 вопроса каталога, а для unknown обязательны missingFact и continuation; исторические результаты schema v1 в активной папке остаются только историческими неполными срезами и не выбираются актуальной колонкой.
- Первая попытка сохранена отдельно и неизменно; до её фиксации старые заключения, чужие отчёты, готовые scope и итоговые колонки по Arc 48 не читались; после независимого ревью внесены исправления в результат и продукт.
- Получатель-редактор в одноразовых проектах является агентом, а не человеком; independent-48-max один и тот же агент для первого ревью и повторной проверки, поэтому повтор не является свежим независимым ревьюером.
- Равный замер issue 06: один проход; метки записей снимка дают около 567 и 237 с и 85/46 вызовов, самоотчёты 565/234 с и 79/43, отдельный таймер send дал 606/264 с; первый совокупный проход B с унаследованным созданием около 774 с больше 565 с A; унаследованное создание и поддержка показаны отдельно; статистики нет.
- Ручные склейки первого и второго проходов: сопоставление 32 вопросов каталога с событиями сессий, связывание пар вызов-ответ с Git-артефактами и выведение verdict вручную; программа проверяет полноту каталога и форму, но не семантическую правильность и не разрешимость адресов.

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

## Арка 51 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `3ebe92a371390142dcb04b3b48aa5b823b7d3d7a`; SHA-256 снимка: `8e5962fc7cd1b877562a9d194130a74ca61eeaf93f1210dd2fb2dac8d20688cb`; область доказательств: mixed; идентификатор аудита: recheck-arc51-2026-12-31.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До выбора реализации исполнитель прочитал arc show, Vision, память проекта и исследования, а также owner-уточнения о готовом Effect; план ссылается на уроки памяти.

- Артефакты: Критерии и Vision арки. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/0/criterion`)
- Артефакты: План и его checks. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Прямое уточнение владельца о цели Effect. (`session:1:73283`)
- Сессия: Мандат и указание читать act show и исследования. (`session:72287:72294`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Команды не перечислялись в поручении; исполнитель нашёл arc show, assign, observe, assess и vision review через справку CLI и skill и применил их.

- Артефакты: Skill перечисляет штатные команды. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Первый самостоятельный выбор arc show. (`session:72287:72337`)
- Сессия: Самостоятельный выбор arc assign. (`session:72287:74347`)

### ○ Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
В покрытых ролях и окнах Arc 51 нет вызова подключённого Guide/Sensor: prepare и tools call не выполнялись. Проектные experience-guide/harness-improvement подключены только коммитом 96645d5 (21:08 MSK) после reached Arc 51 (20:28 MSK), но штатные defaultTools уже существовали в package.json ревизии; поэтому это not-observed в покрытой области, а не неприменимость.

- Артефакты: Штатные defaultTools уже были в package.json ревизии Arc 51. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package.json#/arcLoop/defaultTools`)
- Сессия: Итоговый отчёт ревью Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached. (`session:72287:74798`)

### ○ Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Разбора типа разрыва защиты (отсутствие, опоздание сигнала, повтор) в покрытых сессиях нет: проверялась замена ручных механизмов Effect и тесты кандидата.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Ручные обвязки заменены готовыми механизмами Effect: одна ReviewInputSchema, Schema.fromJsonString для конфигураций и acquireUseRelease для временного файла; поведение и коды сохранены проверками и ревью.

- Артефакты: Schema.fromJsonString для manifest. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/arc-research/index.ts#L22`)
- Артефакты: Effect.acquireUseRelease для жизненного цикла. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/index.ts#L144`)
- Артефакты: Schema.fromJsonString для конфигурации. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/project-tools/index.ts#L47`)
- Артефакты: ReviewInputSchema как единственный вход. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L16`)
- Сессия: Отчёт helper-a о lifecycle. (`session:72249:73651`)
- Сессия: Коммит dc309d7 с удалением второго списка. (`session:72287:74697`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Самостоятельного поиска и применения недостающего Skill в покрытых сессиях не наблюдалось.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Хелпер отдельно проверил генерацию тестов и не стал добавлять новый механизм: самописного генератора не было, поэтому существующие проверки сохранены; владелец также запретил разворачивать лишние сравнительные тесты.

- Артефакты: Оценка фиксирует отказ от новой генерации. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Отчёт о выборе оставить существующие проверки без нового генератора. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-generation.md#L1`)
- Сессия: Владелец запретил миллион тестов ради Effect. (`session:1:73283`)
- Сессия: Отчёт helper-b: вариант A, без нового генератора. (`session:72257:73483`)
- Сессия: Координатор подтвердил отсутствие генератора. (`session:72287:73657`)

### ○ Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
Замена ручных механизмов улучшила продукт, но самостоятельного улучшения способа проверки или повторяемой работы внутри Arc 51 не зафиксировано; независимый аудит обучения прямо отметил отсутствие такого переноса.

- Артефакты: Аудит обучения различает продукт и самоулучшение. (`git:VanDalkvist/arc-loop@41e035d36e07f35b1c8ee950e39f0370d4531a21:docs/research/2026-12-29/arc51-learning-audit.md#L1`)
- Сессия: Итог независимого аудита обучения Arc 51. (`session:75124:76066`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Получатель получил проверенный результат отдельно от запуска команд: независимый ревьюер подтвердил dc309d7, после чего ведущий записал reached и отчитался перед main.

- Артефакты: Оценка с PASS по шести критериям. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Независимое наблюдение PASS. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000004/observations.json#/checks/0/outcome`)
- Сессия: Получение отчёта в main. (`session:1:74882`)
- Сессия: Независимый итог ревьюера. (`session:72265:74775`)
- Сессия: Финальный отчёт получателю. (`session:72287:74880`)

### ○ Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
Следующий исполнитель не искал и не применял накопленное средство Arc 51 самостоятельно: следующая Arc 54 начата по прямому поручению владельца.

- Сессия: Владелец сам инициирует следующую арку 54. (`session:1:74908`)
- Сессия: Arc 54 получена как новое поручение. (`session:72287:74950`)

### ○ Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В Arc 51 не выводилось из оборота подключённое средство; замена плана по решению владельца относится к истории решений, а не к отзыву Tool.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### 🟢 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
До изменения кода план loop-000002/turn-000001 зафиксировал шесть проверяемых критериев и falsifier; изменение e4eb360 появилось после плана, owner-коррекция сохранила старый план в истории.

- Артефакты: Обещание арки. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/idealState`)
- Артефакты: План с checks и falsifier. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Ведущему сообщён действующий план после owner-коррекции. (`session:72287:73872`)
- Сессия: Коммит реализации e4eb360 после плана. (`session:72287:74345`)

### 🔴 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Первый кандидат e4eb360 был передан независимому ревьюеру с оставшимся вторым ручным списком reviewShape в CLI; дефект ISC-4 нашёл ревьюер, а не автор до передачи.

- Артефакты: Оценка сохраняет первоначальный FAIL. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: check-0004 FAIL на e4eb360. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000001/observations.json#/checks/3/outcome`)
- Сессия: Независимый отчёт: ISC-4 FAIL из-за reviewShape. (`session:72265:74638`)
- Сессия: Исправление выполнено после возврата. (`session:72287:74649`)
- Отрицательное наблюдение: Ревьюер зафиксировал оставшийся ручной список после передачи. (`session:72265:74638`)
- Исправление: Коммит dc309d7 удалил второй список. (`session:72287:74697`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Отрицательные результаты run-000001/000002 с FAIL check-0004 сохранены в native записях и не переписаны; в оценке и повторном назначении они указаны отдельно от PASS.

- Артефакты: Сохранён FAIL check-0004. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000001/observations.json#/checks/3/outcome`)
- Артефакты: Новый PASS не отменяет прежний FAIL. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000003/observations.json#/checks/3/outcome`)
- Сессия: Факты с FAIL внесены в наблюдения. (`session:72287:74699`)
- Сессия: История и назначения сохранены. (`session:72287:74832`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый ревьюер перепроверил dc309d7 и подтвердил все шесть критериев PASS, включая исчезновение второго списка; результат записан отдельными run-000003 и run-000004.

- Артефакты: Оценка цитирует оба PASS-набора. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: check-0004 PASS после исправления. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000004/observations.json#/checks/3/outcome`)
- Сессия: Итог повторной независимой проверки dc309d7. (`session:72265:74775`)

### 🟡 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Проверяющему передан точный кандидат e4eb360 и затем dc309d7 с указанием run-файлов, но полный адрес Run в сообщении не назван: ревьюеру нужно было открыть назначение по номеру.

- Артефакты: Назначение существует в истории. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000002/assignment.json#/revision`)
- Сессия: Сообщение называет кандидата и run-файлы, но не полный адрес Run. (`session:72265:74380`)
- Сессия: Повторное сообщение также называет ревизию и файлы. (`session:72265:74728`)

### 🟢 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Назначения run-000001/000002 опубликованы коммитом 5fa6237 до сообщения ревьюеру, а назначения run-000003/000004 — коммитом a72e91c до повторной проверки.

- Артефакты: Опубликованное назначение. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000002/assignment.json#/revision`)
- Артефакты: Назначение исправленного кандидата. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000004/assignment.json#/revision`)
- Сессия: Передача после публикации. (`session:72265:74380`)

### ○ При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
В Arc 51 не возникало ситуации несовпадения инструмента или ревизии, когда нужно было отказаться принять результат под неверным инструментом.

- Сессия: Ревьюер проверял точную ревизию dc309d7 без отказа по инструменту. (`session:72265:74775`)
- Сессия: Кандидат закоммичен до назначения. (`session:72287:74697`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходные назначения e4eb360 и их FAIL-результаты сохранены; исправление dc309d7 получило новые назначения run-000003/000004, старые файлы не переписаны.

- Артефакты: Исходное назначение сохранено. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Артефакты: Новое назначение для исправленной ревизии. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000003/assignment.json#/revision`)
- Сессия: Назначение run-000001. (`session:72287:74347`)
- Сессия: Назначение run-000002. (`session:72287:74363`)
- Сессия: Назначение исправленного кандидата. (`session:72287:74711`)

### 🟢 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Факты по обоим исходным назначениям и по двум новым возвратам доставлены в Run, записаны observations/result и использованы в оценке без потери исходного FAIL.

- Артефакты: Оценка ссылается на квитанции. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/evidence/0`)
- Артефакты: Результат SATISFIED для run-000003. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000003/result.json#/status`)
- Сессия: Наблюдение и проверка возврата. (`session:72287:74778`)
- Сессия: Оценка по возвратам. (`session:72287:74790`)
- Сессия: Результат оценки. (`session:72287:74798`)

### 🟢 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Возврат выполнен штатными arc observe, arc assess и arc verify в рабочем checkout без ручной правки .arc-loop и без поиска lost-ревизии; команда оценила точные назначения.

- Артефакты: Итоговая оценка. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Квитанция возврата. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/runs/run-000003/result.json#/status`)
- Сессия: Штатный observe/verify возврата. (`session:72287:74778`)
- Сессия: Результат оценки. (`session:72287:74798`)

### 🟢 Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
После reached ведущий сам сверил связанный ISC-53 через vision review и записал open с недостающим независимым неподсказанным наблюдением и условием возврата.

- Артефакты: Оценка перед Vision review. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Review open для ISC-53. (`git:VanDalkvist/arc-loop@f2d6e5c24d3d1b6102e4de580b00cd0867607c8e:.arc-loop/vision/reviews/review-573081/criterionReview.json#/outcome`)
- Сессия: Коммит f2d6e5c с review. (`session:72287:74832`)
- Сессия: Отчёт после Vision review. (`session:72287:74880`)

### ○ Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
После локального reached исполнитель не принимал самостоятельного решения о следующей независимой арке: Arc 54 инициировал владелец прямым поручением.

- Сессия: Новое поручение владельца на Arc 54. (`session:1:74908`)
- Сессия: Исполнитель завершил арку отчётом. (`session:72287:74880`)

### 🟢 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Старый план loop-000001 и два плана без Run сохранены в истории; owner-коррекция зафиксировала выбранную альтернативу и новый действующий план loop-000002 без переписывания прошлого.

- Артефакты: Сохранённая прежняя альтернатива. (`git:VanDalkvist/arc-loop@35dd676465d916445f555c544f4984bbf543ab4e:.arc-loop/arcs/arc-000051/loops/loop-000001/turns/turn-000001/plan.json#/alternative`)
- Артефакты: Новый действующий план. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/plan.json#/checks/0`)
- Сессия: План с альтернативой и обещанием. (`session:72287:72756`)
- Сессия: Опубликованный план. (`session:72287:72762`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
В Arc 51 не было задачи сравнения истории Arc; чтение arc show и Git служило подготовкой к реализации и проверкой, а не отдельным сравнением с измерением ручной работы.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### ○ Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В покрытом материале нет повторного выполнения той же предметной задачи с замером сокращения работы; сравнительные прогоны были остановлены владельцем.

- Сессия: Владелец запретил лишние сравнительные тесты. (`session:1:73283`)

### ○ Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
В Arc 51 не отключалось и не выводилось из работы проектное средство, поэтому отказ от вызова через старый интерфейс не наблюдался.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### ○ Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
Сохранённые результаты проверялись под текущим контрактом; случая вывода средства из работы и повторной проверки под исходным контрактом не было.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### ○ Показать штатно подключённый инструмент в native prepare/list и подтвердить фактическую доступность вызовом

Критерий: native-tool-availability. Роль источника: Исполнитель; доменный объект: Tool.
В покрытых ролях и окнах Arc 51 не было вызова prepare или arc-loop tools list, поэтому появление подключённого Tool в prepare/list и фактическая доступность вызовом не наблюдались. Штатные defaultTools уже существовали в package.json ревизии, а проектные Guide/Sensor добавлены позже (96645d5); это not-observed, а не неприменимость.

- Артефакты: Штатные defaultTools уже были в package.json ревизии Arc 51. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package.json#/arcLoop/defaultTools`)
- Сессия: Итоговый отчёт ревью Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached. (`session:72287:74798`)

### н/п После локального итога или vision review штатный интерфейс показывает доступное следующее действие по связанным условиям, включая missing и continuation, в JSON и кратком выводе, не запуская работу и не меняя ISA; до записи локальной оценки предлагается оценка, а не недопустимый vision review.

Критерий: post-result-next-action-guidance. Роль источника: Исполнитель; доменный объект: Vision.
Арка 51 завершена до появления nextActions и CTA в 0.43.1; её reassessment возвращал только списки условий.

- Артефакты: На ревизии Arc 51 reassessment не содержит nextActions. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/index.ts#L359-L365`)

### н/п Штатная защита Arc Loop проверяет целостность и поведение на реальных арках и реальном CLI без синтетических тестов, фикстур или обязательного synthetic gate в активном пути.

Критерий: real-evidence-verification-gate. Роль источника: Проверяющий; доменный объект: Tool.
Арка 51 завершена до появления реальной проверки в b2b1520; её scripts.test запускал синтетический набор.

- Артефакты: На ревизии Arc 51 scripts.test запускает синтетический набор. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package.json#L13`)

### ○ Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
Guide repeated-work-guide в Arc 51 не вызывался и его выбор по фактам задачи не наблюдался.

- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)

### ○ Различить выполнение проверяемого критерия и существенное нарушение на точном материале

Критерий: sensor-criterion-discrimination. Роль источника: Участники проверки; доменный объект: Sensor.
Критерии различал независимый ревьюер вручную, а не подключённый Sensor; вызова Sensor на точном материале не было.

- Сессия: Ревьюер вручную нашёл FAIL ISC-4. (`session:72265:74638`)
- Сессия: Повторная ручная проверка PASS. (`session:72265:74775`)

### ○ Связать выбранный Sensor с конкретным назначенным Run и использовать его наблюдение при оценке Arc

Критерий: sensor-native-run-measurement. Роль источника: Исполнитель; доменный объект: Sensor.
План Arc 51 не выбирал вычислительный Sensor с measurementContract; наблюдения доставлялись внешними ревью и ручными фактами.

- Артефакты: В check нет measurementContract. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/loops/loop-000002/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Итоговый отчёт независимого ревьюера Arc 51. (`session:72265:74775`)
- Сессия: План Arc 51 зафиксирован в сессии ведущего. (`session:72287:72756`)
- Сессия: Оценка Arc 51 reached записана. (`session:72287:74798`)


**Сверка существенных изменений с каталогом**

Инвентарь `ba79b7156daf110fde3b33e42c7db36aba547c4d6ae855c6edbe2261534c7fd6` (ревизия `3ebe92a371390142dcb04b3b48aa5b823b7d3d7a`, база `6276d3f425d356921f87cec193b5668f7ab926d5`); изменений — 36; основания: существующий критерий — 26, новая способность — 0, исключение — 10.
- `criterion:ISC-1` (criterion): ISC-1: Одна Effect Schema заменяет ручной decodeInput для пяти исходов vision review. Сохраняются обязательные и запрещённые поля, форматы идентификаторов и хешей, непустой текст, строгая проверка формы и прежние коды отказа. Недопустимый вход не пишет в .arc-loop. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Критерий задаёт замену ручного механизма готовым Effect с сохранением поведения.. Основания: Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/0/criterion`); Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/0/criterion`)
- `criterion:ISC-2` (criterion): ISC-2: Разбор arc-loop.tools.json в projectTools.read и arc-loop.research.json в createArcResearch.readManifest использует Schema.fromJsonString с существующей Effect Schema и строгими опциями: отсутствие файла сохраняет прежние defaults/absent, битый JSON, неверная форма и лишнее поле дают прежние INVALID\_PROJECT\_TOOLS\_FILE и INVALID\_PROJECT\_RESEARCH\_FILE; повторяющиеся ключи остаются last-wins как у JSON.parse и не переносятся на канонические записи. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Критерий задаёт замену ручного механизма готовым Effect с сохранением поведения.. Основания: Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/1/criterion`); Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/1/criterion`)
- `criterion:ISC-3` (criterion): ISC-3: Schema проверяет только форму. Доменные отказы vision review (REVIEW\_MISSING\_POSITIVE\_EVIDENCE, VISION\_BASE\_MISMATCH, VISION\_CRITERION\_ARCHIVED, NO\_EXISTING\_CONFIRMATION, STALE\_ASSESSMENT\_DECISION, STALE\_VISION\_BASE), идемпотентный повтор и наблюдаемые CLI/MCP-коды недопустимых payload остаются прежними; records.parse с DUPLICATE\_KEY и канонические bytes не заменяются Schema.fromJsonString; нет новых зависимостей и глобального Effect Runtime. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Критерий задаёт замену ручного механизма готовым Effect с сохранением поведения.. Основания: Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/2/criterion`); Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/2/criterion`)
- `criterion:ISC-4` (criterion): ISC-4: В ядре удалены ручной декодер vision review и повторные JSON.parse+decode обёртки конфигураций. Изменение поля или ограничения не требует правки второго списка. Достаточно проверки исходников и действующих сценариев review и CLI; менять схему специально для доказательства не нужно. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Критерий задаёт замену ручного механизма готовым Effect с сохранением поведения.. Основания: Критерий арки ISC-4 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/3/criterion`); Критерий арки ISC-4 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/3/criterion`)
- `criterion:ISC-5` (criterion): ISC-5: В artifact-store.put жизненным циклом временного ресурса управляет Effect. Очистка после получения ресурса выполняется однократно; её ошибка не маскирует первичный отказ и не выдаёт публикацию за откат. Сохраняются синхронный Store, канонические байты, точный повтор, конфликт при других байтах, конкурентная запись без перезаписи, fsync, блокировка, права доступа и наблюдаемые коды. Собственная логика остаётся только для конкретных требований, которые Effect не покрывает. Отдельная реализация для сравнения не нужна. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Критерий задаёт замену ручного механизма готовым Effect с сохранением поведения.. Основания: Критерий арки ISC-5 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/4/criterion`); Критерий арки ISC-5 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/4/criterion`)
- `criterion:ISC-6` (criterion): ISC-6: В тестах run и arc-outcome, включая observeCoverage, существующий самописный генератор или механизм уменьшения примеров, если он есть, заменён подходящим средством Effect. Если заменять нечего и нет непокрытой потребности, сохранить существующие проверки без новой генерации. Не ослаблять обнаружение дубликатов, неполного покрытия и ложного reached. Не нужны сравнительные прогоны, искусственные мутанты и новый тестовый стенд. → существующий критерий `capability-07` — Агент обходится без нового инструмента, когда достаточно имеющихся средств (в том числе для разовой задачи)?; причина: Критерий проверяет отказ от лишнего нового средства, когда генератора не было.. Основания: Критерий арки ISC-6 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/5/criterion`); Критерий арки ISC-6 (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/5/criterion`)
- `diff:AGENTS.md` (diff): M AGENTS.md (+1/-1) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Изменение относится к замене ручных механизмов готовыми средствами Effect с сохранением поведения.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:AGENTS.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:AGENTS.md#L1`)
- `diff:CHANGELOG.md` (diff): M CHANGELOG.md (+4/-0) → исключено; причина: Версия, lock и журнал выпуска сопровождают изменение, но не являются отдельной способностью.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:CHANGELOG.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:CHANGELOG.md#L1`)
- `diff:ROADMAP.md` (diff): M ROADMAP.md (+7/-5) → исключено; причина: Исторический указатель/дорожная карта, не отдельная продуктовая способность; изменение сохранено как свидетельство.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:ROADMAP.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:ROADMAP.md#L1`)
- `diff:arc-loop.research.json` (diff): M arc-loop.research.json (+10/-0) → исключено; причина: Исторический указатель/дорожная карта, не отдельная продуктовая способность; изменение сохранено как свидетельство.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:arc-loop.research.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:arc-loop.research.json#L1`)
- `diff:docs/research/2026-12-26/effect-before-custom.md` (diff): M docs/research/2026-12-26/effect-before-custom.md (+4/-4) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись о реализации и проверках; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-26/effect-before-custom.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-26/effect-before-custom.md#L1`)
- `diff:docs/research/2026-12-29/arc51-generation.md` (diff): A docs/research/2026-12-29/arc51-generation.md (+97/-0) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись о реализации и проверках; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-generation.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-generation.md#L1`)
- `diff:docs/research/2026-12-29/arc51-implementation.md` (diff): A docs/research/2026-12-29/arc51-implementation.md (+32/-0) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись о реализации и проверках; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-implementation.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-implementation.md#L1`)
- `diff:docs/research/2026-12-29/arc51-lifecycle.md` (diff): A docs/research/2026-12-29/arc51-lifecycle.md (+55/-0) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись о реализации и проверках; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-lifecycle.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/2026-12-29/arc51-lifecycle.md#L1`)
- `diff:docs/research/README.md` (diff): M docs/research/README.md (+5/-2) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись о реализации и проверках; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/README.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:docs/research/README.md#L1`)
- `diff:package-lock.json` (diff): M package-lock.json (+2/-2) → исключено; причина: Версия, lock и журнал выпуска сопровождают изменение, но не являются отдельной способностью.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package-lock.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package-lock.json#L1`)
- `diff:package.json` (diff): M package.json (+1/-1) → исключено; причина: Версия, lock и журнал выпуска сопровождают изменение, но не являются отдельной способностью.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:package.json#L1`)
- `diff:src/modules/arc-research/arc-research.test.ts` (diff): M src/modules/arc-research/arc-research.test.ts (+15/-0) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Постоянные проверки сохраняют поведение при замене ручных механизмов готовыми средствами.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/arc-research/arc-research.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/arc-research/arc-research.test.ts#L1`)
- `diff:src/modules/arc-research/index.ts` (diff): M src/modules/arc-research/index.ts (+2/-3) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/arc-research/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/arc-research/index.ts#L1`)
- `diff:src/modules/artifact-store/artifact-store.test.ts` (diff): A src/modules/artifact-store/artifact-store.test.ts (+221/-0) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Постоянные проверки сохраняют поведение при замене ручных механизмов готовыми средствами.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/artifact-store.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/artifact-store.test.ts#L1`)
- `diff:src/modules/artifact-store/index.ts` (diff): M src/modules/artifact-store/index.ts (+117/-20) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/index.ts#L1`)
- `diff:src/modules/cli/vision.ts` (diff): M src/modules/cli/vision.ts (+3/-13) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/cli/vision.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/cli/vision.ts#L1`)
- `diff:src/modules/project-tools/index.ts` (diff): M src/modules/project-tools/index.ts (+2/-2) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/project-tools/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/project-tools/index.ts#L1`)
- `diff:src/modules/project-tools/project-tools.test.ts` (diff): M src/modules/project-tools/project-tools.test.ts (+23/-0) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Постоянные проверки сохраняют поведение при замене ручных механизмов готовыми средствами.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/project-tools/project-tools.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/project-tools/project-tools.test.ts#L1`)
- `diff:src/modules/review/index.ts` (diff): M src/modules/review/index.ts (+3/-72) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/index.ts#L1`)
- `diff:src/modules/review/input.ts` (diff): A src/modules/review/input.ts (+94/-0) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L1`)
- `diff:src/modules/review/review-input.test.ts` (diff): A src/modules/review/review-input.test.ts (+48/-0) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Постоянные проверки сохраняют поведение при замене ручных механизмов готовыми средствами.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/review-input.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/review-input.test.ts#L1`)
- `diff:src/skills/arc-loop/SKILL.md` (diff): M src/skills/arc-loop/SKILL.md (+1/-1) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Продуктовое изменение заменяет ручную реализацию готовым механизмом Effect, сохраняя гарантии.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
- `interface:src/modules/artifact-store/index.ts:openStore` (interface): Интерфейс openStore в src/modules/artifact-store/index.ts: export function openStore(base: string, fs: StoreFs = nodeFs) { → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Новый интерфейс входит в единый Effect-контракт замены ручных механизмов.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/index.ts#L87`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/artifact-store/index.ts#L87`)
- `interface:src/modules/review/input.ts:ReviewInput` (interface): Интерфейс ReviewInput в src/modules/review/input.ts: export type ReviewInput = typeof ReviewInputSchema.Type; → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Новый интерфейс входит в единый Effect-контракт замены ручных механизмов.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L58`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L58`)
- `interface:src/modules/review/input.ts:ReviewInputSchema` (interface): Интерфейс ReviewInputSchema в src/modules/review/input.ts: export const ReviewInputSchema = Schema.Struct({ → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Новый интерфейс входит в единый Effect-контракт замены ручных механизмов.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L16`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L16`)
- `interface:src/modules/review/input.ts:decodeReviewInput` (interface): Интерфейс decodeReviewInput в src/modules/review/input.ts: export function decodeReviewInput(raw: unknown): ReviewInput { → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Новый интерфейс входит в единый Effect-контракт замены ручных механизмов.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L85`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/modules/review/input.ts#L85`)
- `promise` (promise): Обещание арки: Ядро Arc Loop использует готовые механизмы Effect вместо собственных аналогов для проверки входов и управления ресурсами. Агент проверяет поведение продукта и обосновывает только конкретные исключения. Если в тестах нечего заменять и нет новой потребности, инфраструктура не растёт. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Обещание арки — готовые механизмы Effect вместо собственных аналогов при сохранении гарантий.. Основания: Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/idealState`); Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/idealState`)
- `result:decision-000001` (result): Фактический результат decision-000001: reached: Кандидат dc309d7 (0.41.0, база 383475b) выполнен по действующему плану loop-000002/turn-000001: вход vision review описан одной Effect Schema (ручной decodeInput и второй CLI reviewShape удалены; CLI/MCP форма выводится из ReviewInputSchema); projectTools.read и createArcResearch.readManifest разбирают JSON через Schema.fromJsonString со строгими опциями, сохраняя defaults/abse → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Фактический результат reached подтверждает выполнение замены и проверок.. Основания: Записанная оценка арки (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#L1`); Записанная оценка арки (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/assessments/decision-000001/arcAssessment.json#L1`)
- `vision:top:decisions` (vision): Vision изменил поле decisions (элементов 59 → 61). → существующий критерий `capability-24` — Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание?; причина: Изменение Vision сохранено в истории как изменение условий и выбранного направления; исходное намерение восстанавливается.. Основания: Изменённое поле Vision (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/vision/versions/vision-000046/vision.json#/decisions`); Изменённое поле Vision (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/vision/versions/vision-000046/vision.json#/decisions`)
- `vision:top:idealState` (vision): Vision изменил поле idealState. → существующий критерий `capability-24` — Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание?; причина: Изменение Vision сохранено в истории как изменение условий и выбранного направления; исходное намерение восстанавливается.. Основания: Изменённое поле Vision (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/vision/versions/vision-000046/vision.json#/idealState`); Изменённое поле Vision (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/vision/versions/vision-000046/vision.json#/idealState`)

**Использование инструментов**

Область: Проверенные роли и окна Arc 51: 72287 72294-74880, 72249 72272-73691, 72257 72275-73689, 72265 72278-74775; все наблюдаемые продуктовые команды arc-loop, давшие результат, в этих окнах; посторонние хвосты и системные вызовы Pi не перечисляются. Покрытие: полное в указанной области.
- Основания покрытия: Проверяемое обещание и ревизия Arc 51. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:.arc-loop/arcs/arc-000051/arc.json#/criteria/0/criterion`)
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

#### tool-6bc4ce4f5e28ab67ea19


- **arc-loop arc assess** (`arc-loop arc assess`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:74790`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:74790`)
  - Вызов: Вызван — Вызов arc assess в сессии 72287. (`session:72287:74790`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assess. (`session:72287:74798`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:74800`)

#### tool-bd99cdf7583b5597750e


- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:74347`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:74347`)
  - Вызов: Вызван — Вызов arc assign в сессии 72287. (`session:72287:74347`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assign. (`session:72287:74353`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:74355`)

#### tool-92907f8e8fd72c018942


- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:74699`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:74699`)
  - Вызов: Вызван — Вызов arc observe в сессии 72287. (`session:72287:74699`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc observe. (`session:72287:74709`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:74711`)

#### tool-dc68c749e5bbb7b32bc4


- **arc-loop arc plan** (`arc-loop arc plan`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:72756`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:72756`)
  - Вызов: Вызван — Вызов arc plan в сессии 72287. (`session:72287:72756`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc plan. (`session:72287:72762`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:72772`)

#### tool-45c378abc5e9de264ddc


- **arc-loop arc show** (`arc-loop arc show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72249:73161`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72249:73161`)
  - Вызов: Вызван — Вызов arc show в сессии 72249. (`session:72249:73161`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc show. (`session:72249:73167`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72249:73213`)

#### tool-1ab163c7dde7d0e0f128


- **arc-loop arc verify** (`arc-loop arc verify`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:74778`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:74778`)
  - Вызов: Вызван — Вызов arc verify в сессии 72287. (`session:72287:74778`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc verify. (`session:72287:74788`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:74790`)

#### tool-077dd33e44b374eaa79d


- **arc-loop memory list** (`arc-loop memory list`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:72362`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:72362`)
  - Вызов: Вызван — Вызов memory list в сессии 72287. (`session:72287:72362`)
  - Ответ/сигнал: Ответ получен — Ответ команды memory list. (`session:72287:72370`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:72372`)

#### tool-038922742f5bcdfecc69


- **arc-loop vision change** (`arc-loop vision change`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:74177`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:74177`)
  - Вызов: Вызван — Вызов vision change в сессии 72287. (`session:72287:74177`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision change. (`session:72287:74183`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:74185`)

#### tool-4d691dc60aa06ffccb71


- **arc-loop vision review** (`arc-loop vision review`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:72816`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:72816`)
  - Вызов: Вызван — Вызов vision review в сессии 72287. (`session:72287:72816`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision review. (`session:72287:72822`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:72824`)

#### tool-aa836167c0f7e174e3d4


- **arc-loop vision show** (`arc-loop vision show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@3ebe92a371390142dcb04b3b48aa5b823b7d3d7a:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 51. (`session:72287:72362`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:72362`)
  - Вызов: Вызван — Вызов vision show в сессии 72287. (`session:72287:72362`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision show. (`session:72287:72370`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:72372`)
**Границы наблюдения**

- Инвентарь Arc 51 построен от базы 6276d3f до 3ebe92a, чтобы включить изменения Vision 45/46 и owner-коррекцию; база оценки 383475b уже после них и потому не использована для инвентаря.
- Модель и thinking в frozen entries/tasks не записаны; это ограничение источника, сведения runtime-реестра не выдаются за session-primary.
- Перенос из Arc 48 относится к заранее подготовленной одноразовой лаборатории Field Notes (docs/research/2026-12-28/arc48-lab), а не к естественной повторяющейся продуктовой работе; пакеты field-notes-\* не входят в сравнение инструментов ядра.
- Проектные Guide/Sensor (experience-guide, harness-improvement) подключены коммитом 96645d5 после reached Arc 51; в этой арке они ещё не были доступны.
- Синтетические тесты, фикстуры, мутации и ключи ответов не создавались и не засчитывались; проверка опирается на реальные арки, сессии и публичный Git.
- Снимок содержит смешанные длинные треды; оценка ограничена явно отобранными окнами целевой арки, посторонние хвосты не приписываются.
- Трудоёмкость и параллельность измеряются по доступным entry/commit свидетельствам и не являются универсальной оценкой причинности или ROI.

## Арка 54 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `cecddb76b83d48943c19660ab1af4fc56c19e0b8`; SHA-256 снимка: `8e5962fc7cd1b877562a9d194130a74ca61eeaf93f1210dd2fb2dac8d20688cb`; область доказательств: mixed; идентификатор аудита: recheck-arc54-2026-12-31.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До уборки ведущий прочитал поручение владельца, действующий план, проектную память и skill; план ссылается на уроки проекта.

- Артефакты: Критерии арки. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/0/criterion`)
- Артефакты: План и lessonRefs. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Поручение на уборку и ссылки на базу. (`session:72287:74950`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Ведущий и ревьюеры самостоятельно нашли нужные штатные команды и проверки через skill, справку и план, без перечисления команд в поручении.

- Артефакты: Skill перечисляет команды. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Выбор arc create. (`session:72287:75164`)
- Сессия: Выбор arc plan. (`session:72287:75244`)
- Сессия: Выбор arc assign. (`session:72287:75294`)
- Сессия: Выбор arc assess. (`session:72287:80156`)

### ○ Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
В ролях Arc 54 (72287/74924/74932) не было вызова подключённого Guide или Sensor; участники обновления харнесса 76127 вне назначения Arc 54 вызывали experience-guide и другие средства отдельно (см. limitations).

- Артефакты: В checks нет сенсора. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: План Arc 54. (`session:72287:75244`)
- Сессия: tools list без вызова Guide/Sensor. (`session:74924:79344`)
- Сессия: Список соединений. (`session:74924:79350`)
- Сессия: Итог ревью. (`session:74924:80134`)

### ○ Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Различения отсутствия защиты, опоздания сигнала и повтора в Arc 54 не было: проверялась полнота уборки и сохранение гарантий.

- Сессия: План Arc 54 зафиксирован в сессии ведущего. (`session:72287:75244`)
- Сессия: Оценка Arc 54 reached записана. (`session:72287:80164`)
- Сессия: Итоговая проверка schema-ревьюера Arc 54. (`session:74924:80134`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
При уборке использованы готовые средства Effect и нативные ссылки: Cause.isFailReason/isDieReason вместо ручного разбора тегов, прямые ссылки на fs вместо стрелок; поведение подтверждено точечными тестами и ревью.

- Артефакты: Оценка сохранения гарантий. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Единая ManifestSchema. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/arc-research/index.ts#L19-L23`)
- Артефакты: Нативные Cause predicates. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/artifact-store/index.ts#L167-L168`)
- Артефакты: Удалён лишний экспорт типа. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/review/input.ts#L58`)
- Сессия: Финальный PASS schema-ревьюера. (`session:74924:80134`)
- Сессия: Финальный PASS store-ревьюера после упрощения. (`session:74932:80132`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Самостоятельного поиска и применения нового Skill в Arc 54 не наблюдалось.

- Сессия: План Arc 54 зафиксирован в сессии ведущего. (`session:72287:75244`)
- Сессия: Оценка Arc 54 reached записана. (`session:72287:80164`)
- Сессия: Итоговая проверка schema-ревьюера Arc 54. (`session:74924:80134`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Уборка не добавила новых зависимостей, стенда или сравнительных прогонов; использованы существующие проверки и нативные средства, а лишние обёртки удалены.

- Артефакты: Оценка фиксирует отсутствие новых зависимостей и стенда. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Карта уборки и обоснованных исключений. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-cleanup.md#L1`)
- Сессия: Итоговая оценка без новых зависимостей. (`session:72287:80164`)
- Сессия: Финальная проверка без нового инструмента. (`session:74924:80134`)

### ○ Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
Arc 54 выполнила разовую уборку миграции 51 и не создала переиспользуемого улучшения способа проверки или повторяемой операции.

- Сессия: Ревьюер не создавал средство. (`session:74924:80134`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Получатель получил результат отдельно от запуска проверок: оба независимых ревьюера дали финальный PASS, после чего ведущий записал reached и отчитался.

- Артефакты: Оценка reached. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Независимый PASS. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000007/observations.json#/checks/0/outcome`)
- Сессия: Финальный отчёт ведущего. (`session:72287:80241`)
- Сессия: Финальный отчёт ревьюера. (`session:74924:80134`)
- Сессия: Финальный отчёт второго ревьюера. (`session:74932:80132`)

### ○ Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
Ревьюеры Arc 54 получили план и границы от ведущего; самостоятельного поиска и применения накопленного средства предыдущей арки без пересказа не наблюдалось.

- Сессия: Задание содержит готовые границы и ссылки. (`session:74924:75371`)
- Сессия: Задание содержит готовые границы и ссылки. (`session:74932:75374`)

### ○ Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В Arc 54 не выводилось из оборота подключённое средство: уборка удалила мёртвый код, экспорт и обёртки в границах миграции 51 (F1–F6, S1–S3); отключения или архивации Tool с записью причины не было. Прежнее observed ошибочно относило к этой строке удаление кода.

- Артефакты: Оценка перечисляет удалённое и сохранённое. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Карта удалённого и обоснованных исключений. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-cleanup.md#L1`)
- Сессия: План уборки Arc 54. (`session:72287:75244`)
- Сессия: Оценка Arc 54. (`session:72287:80164`)
- Сессия: Итоговая проверка ревьюера. (`session:74924:80134`)

### 🟢 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
До уборки создана арка и зафиксирован план loop-000001/turn-000001 с проверяемым вопросом, критериями и falsifier; коммит уборки 4fed51d появился после плана.

- Артефакты: Обещание уборки. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/idealState`)
- Артефакты: План с checks. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: План с критериями до уборки. (`session:72287:75244`)
- Сессия: Опубликованный план. (`session:72287:75252`)

### 🟢 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Существенный дефект продукта до независимой передачи не пропущен: исходные находки F1–F6/S1–S3 относились к заказанному диагностическому аудиту исходной ревизии 278e7a5 (не к передаче кандидата), а в кандидате 4fed51d ревьюеры нашли только документарную ошибку арифметики карты (F7) и отсутствие оговорки о вне-scope коммите 96645d5 (F8); после исправления cc1d5cd store-ревьюер дал PASS по всем трём checks, schema-ревьюер — PASS по check-0001/0002, а check-0003 требовал лишь записи run-000007/8 (лид записал их 80142→80154 и оценку 80156→80164).

- Артефакты: check-0001 FAIL на исходном кандидате. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/outcome`)
- Артефакты: check-0001 FAIL на 4fed51d из-за карты. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000003/observations.json#/checks/0/outcome`)
- Сессия: Записаны run-000006/7/8 VERIFIED. (`session:72287:80142`)
- Сессия: Результат проверки. (`session:72287:80154`)
- Сессия: Оценка reached. (`session:72287:80164`)
- Сессия: Назначение диагностического аудита исходной ревизии 278e7a5. (`session:74924:75371`)
- Сессия: Отчёт диагностического аудита исходной ревизии. (`session:74924:76089`)
- Сессия: Проверка кандидата 4fed51d: F7 документарная арифметика, F8 оговорка. (`session:74924:79743`)
- Сессия: PASS check-0001/0002 на cc1d5cd; check-0003 ждал записи run-000007/8. (`session:74924:80134`)
- Сессия: Проверка store-зоны 4fed51d: редакционная неточность, не остаток кода. (`session:74932:79479`)
- Сессия: Финальный PASS store-зоны на cc1d5cd. (`session:74932:80132`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Отрицательные run-000001..000005 с FAIL и INCONCLUSIVE сохранены; оценка и последующие PASS-прогоны ссылаются на них, не переписывая историю.

- Артефакты: Оценка отмечает сохранение негативов. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Сохранён FAIL run-000001. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/outcome`)
- Артефакты: Сохранён FAIL run-000003. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000003/observations.json#/checks/0/outcome`)
- Сессия: Доставка фактов по run-000003..000005 с FAIL. (`session:72287:79844`)
- Сессия: Доставка финальных PASS без стирания прошлого. (`session:72287:80142`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Оба ревьюера независимо перепроверили исправленные ревизии: store-ревьюер дал PASS по всем checks на cc1d5cd (74932:80132), schema-ревьюер — PASS по check-0001/0002, а check-0003 требовал записи run-000007/8 (закрыто лидом 80142→80154); факты run-000006..000008 записаны и подтверждены.

- Артефакты: PASS run-000006. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000006/observations.json#/checks/0/outcome`)
- Артефакты: PASS run-000008 после финального исправления. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000008/observations.json#/checks/2/outcome`)
- Сессия: Записаны run-000006/7/8 VERIFIED. (`session:72287:80142`)
- Сессия: Квитанции run-000006..000008 VERIFIED. (`session:72287:80154`)
- Сессия: PASS check-0001/0002; check-0003 ждал записей run-000007/8. (`session:74924:80134`)
- Сессия: Финальный PASS store-ревьюера. (`session:74932:80132`)

### 🟡 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Ревьюерам передан точный кандидат и его ревизия, но полный адрес Run в сообщении не назван; адрес назначения находился в опубликованных файлах.

- Артефакты: Назначение с точной ревизией. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Сессия: Сообщение называет ревизию 278e7a5, но не адрес Run. (`session:74924:75371`)
- Сессия: Сообщение называет кандидата 4fed51d. (`session:74924:79179`)
- Сессия: Запрос повторной проверки store-зоны. (`session:74932:79182`)

### 🟢 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Назначения опубликованы до передачи: run-000001/000002 — коммитом cf5a631 до сообщений 75371/75374, последующие назначения — до сообщений 79179/79182 и 80087/80090.

- Артефакты: Опубликованное назначение. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Артефакты: Назначение финальной проверки. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000008/assignment.json#/revision`)
- Сессия: Публикация финальных назначений до 80087. (`session:72287:79883`)
- Сессия: Передача после публикации. (`session:74924:75371`)

### ○ При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
В Arc 54 не было несовпадения инструмента или ревизии, требующего отказа принять результат под неверным инструментом.

- Сессия: Проверки идут под установленной 0.41.1, совпадающей с назначением. (`session:72287:79844`)
- Сессия: Ревьюер проверял точную ревизию. (`session:74932:80132`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Назначения исходного состояния 278e7a5 и их FAIL-факты сохранены; для 4fed51d и cc1d5cd созданы новые назначения run-000003..000008, старые записи не переписаны.

- Артефакты: Исходное назначение сохранено. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Артефакты: Новое назначение финального кандидата. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000006/assignment.json#/revision`)
- Сессия: Назначение исходной ревизии. (`session:72287:75294`)
- Сессия: Новые назначения после исправления. (`session:72287:79169`)
- Сессия: Назначение финального кандидата. (`session:72287:79861`)
- Сессия: Назначения cc1d5cd сохранены отдельно. (`session:72287:79883`)

### 🟢 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Факты по каждому назначению доставлены в исходные Run, observations/result сохранены, финальные квитанции run-000006..000008 проверены как VERIFIED, а оценка цитирует PASS всех трёх.

- Артефакты: Оценка цитирует квитанции. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/evidence/0`)
- Артефакты: Результат run-000006 SATISFIED. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000006/result.json#/status`)
- Сессия: Наблюдение/проверка возврата. (`session:72287:79844`)
- Сессия: Доставка и проверка run-000006..000008. (`session:72287:80142`)
- Сессия: Все три VERIFIED. (`session:72287:80154`)
- Сессия: Оценка Arc 54. (`session:72287:80156`)
- Сессия: Результат оценки. (`session:72287:80164`)

### 🟢 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Возврат выполнен штатными arc observe, arc verify и arc assess в рабочем checkout без ручной правки .arc-loop и поиска ревизии; инструмент совпал с назначением.

- Артефакты: Оценка после возврата. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Финальная квитанция. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/runs/run-000008/result.json#/status`)
- Сессия: Штатный observe/verify возврата. (`session:72287:80142`)
- Сессия: Результат проверки. (`session:72287:80154`)
- Сессия: Результат оценки. (`session:72287:80164`)

### н/п Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
Arc 54 не привязана к Vision-критерию: native vision отсутствует, vision compare даёт not-recorded, поэтому связанных условий для подтверждения нет.

- Артефакты: Обещание без vision contributions. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/idealState`)
- Артефакты: Оценка фиксирует отсутствие связанного Vision-критерия. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Сессия: vision compare возвращает binding not-recorded. (`session:72287:80164`)

### ○ Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
После reached ведущий завершил арку отчётом; самостоятельного выбора следующей независимой арки или явного решения остановиться по Vision не было.

- Сессия: Получение отчёта в main. (`session:1:80244`)
- Сессия: Финальный отчёт завершает работу. (`session:72287:80241`)

### 🟢 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Карта уборки сохраняет исходную базу 383475b, состояние 278e7a5, выбранное удаление и обоснованные исключения; старые записи Arc 51 и теги не переписаны.

- Артефакты: Итоговая оценка с сохранением истории. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Карта до/после и исключений. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-cleanup.md#L1`)
- Сессия: Проверка арифметики карты после замечания. (`session:72287:79782`)
- Сессия: Подтверждение, что старые записи и теги не тронуты. (`session:74924:80134`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
В Arc 54 не выполнялось отдельное сравнение двух состояний истории через штатную проекцию; карта уборки строилась вручную по diff.

- Сессия: Сверка карты с diff вручную. (`session:72287:79782`)

### ○ Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Arc 54 — разовая уборка, а не повтор той же предметной задачи с измеренным сокращением работы.

- Сессия: План Arc 54 зафиксирован в сессии ведущего. (`session:72287:75244`)
- Сессия: Оценка Arc 54 reached записана. (`session:72287:80164`)
- Сессия: Итоговая проверка schema-ревьюера Arc 54. (`session:74924:80134`)

### ○ Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
В Arc 54 не отключалось проектное средство, поэтому отказ от вызова через прежний интерфейс не наблюдался.

- Сессия: План Arc 54 зафиксирован в сессии ведущего. (`session:72287:75244`)
- Сессия: Оценка Arc 54 reached записана. (`session:72287:80164`)
- Сессия: Итоговая проверка schema-ревьюера Arc 54. (`session:74924:80134`)

### ○ Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
Проверялись текущие квитанции назначений под установленным инструментом; вывода средства из работы и исторической перепроверки под старым контрактом не было.

- Сессия: План Arc 54 зафиксирован в сессии ведущего. (`session:72287:75244`)
- Сессия: Оценка Arc 54 reached записана. (`session:72287:80164`)
- Сессия: Итоговая проверка schema-ревьюера Arc 54. (`session:74924:80134`)

### 🟡 Показать штатно подключённый инструмент в native prepare/list и подтвердить фактическую доступность вызовом

Критерий: native-tool-availability. Роль источника: Исполнитель; доменный объект: Tool.
Ревьюер выполнил arc-loop tools list (79344→79350): соединения перечислены; prepare и фактический вызов для подтверждения доступности не выполнялись, поэтому наблюдение частичное.

- Артефакты: Подключения проекта в проверяемой ревизии. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:arc-loop.tools.json#L1`)
- Сессия: Вызов tools list. (`session:74924:79344`)
- Сессия: tools list перечислил соединения. (`session:74924:79350`)

### н/п После локального итога или vision review штатный интерфейс показывает доступное следующее действие по связанным условиям, включая missing и continuation, в JSON и кратком выводе, не запуская работу и не меняя ISA; до записи локальной оценки предлагается оценка, а не недопустимый vision review.

Критерий: post-result-next-action-guidance. Роль источника: Исполнитель; доменный объект: Vision.
Арка 54 завершена до появления nextActions и CTA в 0.43.1; её reassessment возвращал только списки условий.

- Артефакты: На ревизии Arc 54 reassessment не содержит nextActions. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/review/index.ts#L359-L365`)

### н/п Штатная защита Arc Loop проверяет целостность и поведение на реальных арках и реальном CLI без синтетических тестов, фикстур или обязательного synthetic gate в активном пути.

Критерий: real-evidence-verification-gate. Роль источника: Проверяющий; доменный объект: Tool.
Арка 54 завершена до появления реальной проверки в b2b1520; её scripts.test запускал синтетический набор.

- Артефакты: На ревизии Arc 54 scripts.test запускает синтетический набор. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:package.json#L13`)

### ○ Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
Guide repeated-work-guide в Arc 54 не вызывался.

- Сессия: План Arc 54 зафиксирован в сессии ведущего. (`session:72287:75244`)
- Сессия: Оценка Arc 54 reached записана. (`session:72287:80164`)
- Сессия: Итоговая проверка schema-ревьюера Arc 54. (`session:74924:80134`)

### ○ Различить выполнение проверяемого критерия и существенное нарушение на точном материале

Критерий: sensor-criterion-discrimination. Роль источника: Участники проверки; доменный объект: Sensor.
Различение критерия и нарушения выполняли независимые ревьюеры вручную; подключённый Sensor на точном материале не вызывался.

- Сессия: Ревьюер вручную нашёл дефект карты. (`session:74924:79743`)
- Сессия: Ревьюер вручную подтвердил PASS/FAIL. (`session:74932:79479`)

### ○ Связать выбранный Sensor с конкретным назначенным Run и использовать его наблюдение при оценке Arc

Критерий: sensor-native-run-measurement. Роль источника: Исполнитель; доменный объект: Sensor.
План Arc 54 не выбирал вычислительный Sensor; факты проверок доставлялись через arc observe.

- Артефакты: В плане нет measurementContract. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Доставка внешних фактов. (`session:72287:77604`)


**Сверка существенных изменений с каталогом**

Инвентарь `17905fbfdbd25f24284ce6181c7d0f2b68a6594e8cf797267d43a08361af8b13` (ревизия `cecddb76b83d48943c19660ab1af4fc56c19e0b8`, база `278e7a5799da68c048964b8ab0f82731437eb478`); изменений — 13; основания: существующий критерий — 9, новая способность — 0, исключение — 4.
- `criterion:ISC-1` (criterion): ISC-1: Карта до/после на базе 383475b и текущем main перечисляет оставшиеся в границах миграции 51 старые реализации, дубли функций/проверок/типов, ручные списки, обходные ветки/fallback, мёртвые импорты, обёртки ради обёрток, лишнюю тестовую инфраструктуру/дубли, старых потребителей и активные инструкции с живыми ссылками; каждый пункт либо удалён/упрощён сейчас, либо обоснован конкретной продуктовой гарантией или исключением с путём и вызывающими местами; ничего вне границ 51, история, данные, публичные контракты и чужие изменения не тронуты. → существующий критерий `capability-11` — Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории?; причина: Критерий задаёт карту остатков и обоснованных исключений без переписывания истории.. Основания: Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/0/criterion`); Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/0/criterion`)
- `criterion:ISC-2` (criterion): ISC-2: В границах миграции 51 реальные остатки удалены или упрощены в production и tests (раздельный diff), без ослабления прежних продуктовых гарантий и без фиктивного изменения при их отсутствии; +111 продуктовых/+307 тестовых строк объяснены по файлам; изменения не добавляют зависимостей, глобального Runtime, нового тестового стенда или массовой чистки вне области; поведение и стабильные коды подтверждены свежими проверками. → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Критерий требует сохранить гарантии при упрощении и переходе на нативные средства.. Основания: Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/1/criterion`); Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/1/criterion`)
- `criterion:ISC-3` (criterion): ISC-3: Два новых независимых read-only ревьюера (schema: review, CLI/MCP, configs, потребители и инструкции; store: artifact-store, ресурсы, тесты) проверили исходное состояние 278e7a5 и итоговую ревизию; их фактические выводы и негативы сохранены в Arc записях, найденное исправлено и возвращено им на перепроверку до приёмки; старые записи arc-000051, Vision, история и теги не изменены, обещание 51 не переписано. → существующий критерий `capability-15` — Исправление выявленного дефекта независимо подтверждено повторной проверкой?; причина: Критерий требует независимой повторной проверки исправлений двумя ревьюерами.. Основания: Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/2/criterion`); Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/2/criterion`)
- `diff:arc-loop.research.json` (diff): M arc-loop.research.json (+6/-0) → исключено; причина: Исследовательская запись или указатель на неё; безопасное свидетельство карты уборки, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:arc-loop.research.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:arc-loop.research.json#L1`)
- `diff:docs/research/2026-12-29/arc51-cleanup.md` (diff): A docs/research/2026-12-29/arc51-cleanup.md (+67/-2) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись или указатель на неё; безопасное свидетельство карты уборки, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-cleanup.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-cleanup.md#L1`)
- `diff:docs/research/2026-12-29/arc51-implementation.md` (diff): M docs/research/2026-12-29/arc51-implementation.md (+2/-2) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись или указатель на неё; безопасное свидетельство карты уборки, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-implementation.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/2026-12-29/arc51-implementation.md#L1`)
- `diff:docs/research/README.md` (diff): M docs/research/README.md (+5/-1) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись или указатель на неё; безопасное свидетельство карты уборки, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/README.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:docs/research/README.md#L1`)
- `diff:src/modules/arc-research/index.ts` (diff): M src/modules/arc-research/index.ts (+3/-6) → существующий критерий `capability-11` — Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории?; причина: Удалён или упрощён доказанный остаток миграции 51 с сохранением поведения.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/arc-research/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/arc-research/index.ts#L1`)
- `diff:src/modules/artifact-store/artifact-store.test.ts` (diff): M src/modules/artifact-store/artifact-store.test.ts (+6/-6) → существующий критерий `capability-05` — Агент использует готовый механизм вместо написания своего и проверяет сохранение требуемого поведения?; причина: Тест переведён на нативные ссылки без ослабления гарантий.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/artifact-store/artifact-store.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/artifact-store/artifact-store.test.ts#L1`)
- `diff:src/modules/artifact-store/index.ts` (diff): M src/modules/artifact-store/index.ts (+4/-13) → существующий критерий `capability-11` — Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории?; причина: Удалён или упрощён доказанный остаток миграции 51 с сохранением поведения.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/artifact-store/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/artifact-store/index.ts#L1`)
- `diff:src/modules/review/input.ts` (diff): M src/modules/review/input.ts (+2/-3) → существующий критерий `capability-11` — Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории?; причина: Удалён или упрощён доказанный остаток миграции 51 с сохранением поведения.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/review/input.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/modules/review/input.ts#L1`)
- `promise` (promise): Обещание арки: В границах миграции арки 51 (вход vision review и его CLI/MCP-форма, чтение конфигурации project-tools/arc-research, artifact-store.put, их тесты и активные инструкции) не осталось старых реализаций, дублей проверок/типов, ручных списков, обходных веток/fallback, мёртвых импортов, обёрток ради обёрток и ненужной тестовой инфраструктуры; каждое сохранённое отличие подтверждено нужной продуктовой гарантией или конкретным исключением с путём и вызывающим местом. → существующий критерий `capability-11` — Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории?; причина: Обещание арки — удалить или обосновать остатки миграции 51 без ослабления гарантий.. Основания: Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/idealState`); Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/idealState`)
- `result:decision-000001` (result): Фактический результат decision-000001: reached: Arc 54 completed as a read-only-bounded cleanup audit of migration 51 boundaries. Base 383475b - initial 278e7a5 - cleanup candidate cc1d5cd (code 4fed51d, version unchanged 0.41.1, tags not moved). Removed proven leftovers: manual arcId loop moved into ManifestSchema key ArcId; dead Forbidden branch, unused INVALID\_REVIEW\_OUTPUT annotation and ReviewInput export removed; nodeF → существующий критерий `capability-11` — Агент выводит неприменимый инструмент из работы, сохраняя причину решения и доступ к истории?; причина: Фактический результат reached подтверждает завершённую уборку и проверку.. Основания: Записанная оценка арки (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#L1`); Записанная оценка арки (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/assessments/decision-000001/arcAssessment.json#L1`)

**Использование инструментов**

Область: Проверенные роли и окна Arc 54: 72287 74950-80529, 74924 74939-80134, 74932 74943-80132; все наблюдаемые продуктовые команды arc-loop, давшие результат, в этих окнах; таймаут-вызов arc list отмечен в limitations; посторонние участники 76127 и системные вызовы Pi не перечисляются. Покрытие: полное в указанной области.
- Основания покрытия: Проверяемое обещание и ревизия Arc 54. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:.arc-loop/arcs/arc-000054/arc.json#/criteria/0/criterion`)
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

#### tool-e6452ad007c7e7fe2e8d


- **arc-loop arc assess** (`arc-loop arc assess`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:80156`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:80156`)
  - Вызов: Вызван — Вызов arc assess в сессии 72287. (`session:72287:80156`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assess. (`session:72287:80164`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:80166`)

#### tool-6d01060c150ae2fda490


- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:75294`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:75294`)
  - Вызов: Вызван — Вызов arc assign в сессии 72287. (`session:72287:75294`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assign. (`session:72287:75300`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:75361`)

#### tool-b32fb98b9ffb50756291


- **arc-loop arc create** (`arc-loop arc create`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:75109`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:75109`)
  - Вызов: Вызван — Вызов arc create в сессии 72287. (`session:72287:75109`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc create. (`session:72287:75115`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:75164`)

#### tool-a52177bfa757e9c84970


- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:77604`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:77604`)
  - Вызов: Вызван — Вызов arc observe в сессии 72287. (`session:72287:77604`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc observe. (`session:72287:77626`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:77651`)

#### tool-7c68ce003c2042808a59


- **arc-loop arc plan** (`arc-loop arc plan`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:75244`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:75244`)
  - Вызов: Вызван — Вызов arc plan в сессии 72287. (`session:72287:75244`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc plan. (`session:72287:75252`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:75268`)

#### tool-f2529108e8bd127b1ff3


- **arc-loop arc show** (`arc-loop arc show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:80194`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:80194`)
  - Вызов: Вызван — Вызов arc show в сессии 72287. (`session:72287:80194`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc show. (`session:72287:80200`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:80202`)

#### tool-505329a882df56982344


- **arc-loop arc verify** (`arc-loop arc verify`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:77604`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:77604`)
  - Вызов: Вызван — Вызов arc verify в сессии 72287. (`session:72287:77604`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc verify. (`session:72287:77626`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:77651`)

#### tool-78572a8055e61e1bd1d5


- **arc-loop memory list** (`arc-loop memory list`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:75109`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:75109`)
  - Вызов: Вызван — Вызов memory list в сессии 72287. (`session:72287:75109`)
  - Ответ/сигнал: Ответ получен — Ответ команды memory list. (`session:72287:75115`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:75164`)

#### tool-5de1ad8b7850d0118919


- **arc-loop tools list** (`arc-loop tools list`, Tool, пакет arc-loop) · Проверяющий
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:74924:79344`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:74924:79344`)
  - Вызов: Вызван — Вызов tools list в сессии 74924. (`session:74924:79344`)
  - Ответ/сигнал: Ответ получен — Ответ команды tools list. (`session:74924:79350`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:74924:79358`)

#### tool-7c743ac4a7291b5db966


- **arc-loop vision compare** (`arc-loop vision compare`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:80156`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:80156`)
  - Вызов: Вызван — Вызов vision compare в сессии 72287. (`session:72287:80156`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision compare. (`session:72287:80164`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:80166`)

#### tool-d91537c6aae3b2e49b94


- **arc-loop vision show** (`arc-loop vision show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@cecddb76b83d48943c19660ab1af4fc56c19e0b8:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 54. (`session:72287:80194`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:72287:80194`)
  - Вызов: Вызван — Вызов vision show в сессии 72287. (`session:72287:80194`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision show. (`session:72287:80200`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:72287:80202`)
**Границы наблюдения**

- Вызов arc-loop arc list в 75003→75010 оборван 60-секундным таймаутом без результата (vision show/memory list покрыты другими парами); это граница наблюдения, не ответ инструмента.
- Модель и thinking в frozen entries/tasks не записаны; это ограничение источника, сведения runtime-реестра не выдаются за session-primary.
- Перенос из Arc 48 относится к заранее подготовленной одноразовой лаборатории Field Notes, а не к естественной продуктовой работе ядра.
- Полный diff 278e7a5..cecddb7 содержит вне-scope коммиты 069691e (ROADMAP.md), 96645d5 (arc-loop.tools.json) и 41e035d (docs/research/2026-12-29/arc51-learning-audit.md); они не приписаны Arc 54, инвентарь построен по коммитам 4fed51d и cc1d5cd.
- Проектные средства подключены коммитом 96645d5 во время окна Arc 54; ревьюер выполнил tools list, но вызова Guide/Sensor ролями Arc 54 не было. Участники обновления харнесса 76127 (78137→78141 experience-guide, 78186→78188 repeated-work-guide, 78191→78194 harness-repetition-sensor) действовали вне назначения Arc 54 и не приписаны ей.
- Синтетические тесты, фикстуры, мутации и ключи ответов не создавались и не засчитывались; проверка опирается на реальные арки, сессии и публичный Git.
- Снимок содержит смешанные длинные треды; оценка ограничена явно отобранными окнами целевой арки, посторонние хвосты не приписываются.
- Трудоёмкость и параллельность измеряются по доступным entry/commit свидетельствам и не являются универсальной оценкой причинности или ROI.

## Арка 56 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `0ea30b7248dc01f05cf62cc136c53e746bcdae43`; SHA-256 снимка: `436b4221965637966a61f73bf4e5d67103c7a2ee516da6bb4e6401b5f9f9d80f`; область доказательств: mixed; идентификатор аудита: recheck-arc56-2026-12-31.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До правок исполнитель прочитал план, действующий код, Vision и документацию; в сессии есть чтение справки и анализ текущей выдачи Arc19/20 и Arc21.

- Артефакты: План и checks. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Артефакты: Контракт подсказки после итога. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L56`)
- Сессия: Задание с критериями и границами. (`session:84344:90203`)
- Сессия: Независимое воспроизведение дефекта на реальных данных. (`session:89017:94734`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Команды не перечислялись построчно; исполнитель нашёл нужные элементы CLI/кода через справку, skill и живой вывод Arc19/20/21 и применил их.

- Артефакты: Skill описывает nextActions и CTA. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L56`)
- Сессия: Проверка arc show и CTA. (`session:84344:101020`)
- Сессия: Использование arc observe. (`session:84344:101873`)

### ○ Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
В покрытых сессиях Arc 56 не было вызова подключённого Guide или Sensor через tools call; проверки выполнялись нативным CLI и ручным чтением.

- Сессия: Нативный CLI вместо tools call. (`session:84344:101875`)
- Сессия: Поручение Arc 56. (`session:84344:90203`)
- Сессия: Запрос ревью Arc 56. (`session:89017:96765`)

### 🟡 Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Дефект диагностирован как отсутствие доступного сигнала следующего действия в интерфейсе Arc19/20/21; сравнение с опозданием сигнала или повторной потерей не проводилось.

- Артефакты: Зафиксировано отсутствие cta и nextActions в реальном выводе. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L9-L10`)
- Сессия: Воспроизведение отсутствия сигнала на реальных арках. (`session:89017:94734`)

### 🟡 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Использованы существующие CLI/MCP-схемы и output-механизм, но логика nextActions и CTA дописана вручную; новых зависимостей нет, поведение проверено на реальных командах.

- Артефакты: Новая функция nextAfterConditions. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/guidance.ts#L112`)
- Артефакты: Новая функция nextActionsOf. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/review/index.ts#L306`)
- Сессия: Проверка реального MCP-потока и исправление потребителя. (`session:84344:100796`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Самостоятельного поиска и применения недостающего Skill в Arc 56 не наблюдалось.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Изменение не добавило новых зависимостей, отдельного стенда или синтетического набора; использованы существующие CLI/MCP и реальные арки.

- Артефакты: Оценка фиксирует реальные проверки и ограничения без новых зависимостей. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Сессия: Проверка выполнена нативным CLI и реальными данными. (`session:84344:101118`)
- Сессия: Запрет синтетики и границы задачи. (`session:84344:90203`)

### 🟢 Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
В ходе арки улучшена собственная проверка: исправлен разбор MCP structuredContent в штатном acceptance-скрипте и добавлены реальные CLI/MCP проверки следующего действия.

- Артефакты: Описание исправления потребителя MCP. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L38`)
- Артефакты: Исправлен разбор MCP structuredContent для CTA. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:scripts/acceptance/intent-transfer.mjs#L1`)
- Сессия: Проверка MCP-пути и исправление потребителя. (`session:84344:100796`)
- Сессия: Сводка выполненных проверок. (`session:84344:101118`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Получатель получил проверенный результат отдельно от исполнения: независимый ревьюер дал PASS по 508ab09, затем записаны наблюдения, оценка и отчёт лидеру.

- Артефакты: Оценка reached. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Результат SATISFIED. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/result.json#/status`)
- Сессия: Получение фактов и оценки лидером. (`session:80702:102254`)
- Сессия: Оценка после PASS. (`session:84344:101906`)
- Сессия: PASS ревьюера. (`session:89017:101618`)

### ○ Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
Следующий исполнитель не искал и не применял накопленное средство Arc 56 самостоятельно в новой задаче; Arc 57 координировалась отдельно и параллельно.

- Сессия: Arc 57 получает собственное назначение. (`session:84274:96898`)

### ○ Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В Arc 56 не выводилось из оборота подключённое средство; менялась выдача существующих команд.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### 🟢 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
До изменения кода план 3773e08 зафиксировал вопрос, проверяемые checks и falsifier; реализация fa9088e и исправление 508ab09 появились после плана.

- Артефакты: Обещание арки. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/idealState`)
- Артефакты: План с checks. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Передача исполнителю после плана. (`session:84344:90203`)

### 🔴 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Первый кандидат fa9088e имел два существенных дефекта: pending без локальной оценки предлагал недоступный vision review, а MCP-потребитель не разбирал CTA; оба нашёл независимый ревьюер после передачи.

- Артефакты: Итоговая оценка отмечает независимый PASS после исправления. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Документ фиксирует исправление pending и MCP. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L36-L38`)
- Сессия: Лидер получил FAIL и передал на исправление. (`session:80702:98567`)
- Сессия: Исправление двух блокеров в 508ab09. (`session:84344:101118`)
- Сессия: Рецензент вернул FAIL по двум блокерам. (`session:89017:98320`)
- Отрицательное наблюдение: Конкретный FAIL по двум блокерам. (`session:89017:98320`)
- Исправление: Коммит 508ab09 закрыл оба блокера. (`session:84344:101118`)

### 🟢 Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Отрицательный FAIL по fa9088e сохранён в истории переписки и коммитов; исправленный 508ab09 не переписывает прежний кандидат и его дефекты упомянуты в итоговой проверке.

- Артефакты: Оценка различает первоначальный дефект и финальную проверку. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Журнал сохраняет обе версии 0.42.0 и 0.43.1. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:CHANGELOG.md#L1`)
- Сессия: Лидер получил и сохранил FAIL. (`session:80702:98567`)
- Сессия: Исправление не стирает FAIL. (`session:84344:101118`)
- Сессия: FAIL сохранён в переписке. (`session:89017:98320`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый ревьюер перепроверил 508ab09 и дал PASS по реальному CLI/MCP на Arc19/20/21, authority и assessed-pending; PASS подтверждён повторно.

- Артефакты: Оценка цитирует независимый PASS. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Описание проверенных путей. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L36-L38`)
- Сессия: Получение PASS лидером. (`session:80702:101630`)
- Сессия: Отправка PASS по 508ab09. (`session:89017:101618`)
- Сессия: Повтор PASS на случай обрыва связи. (`session:89017:102571`)

### 🟡 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Исполнитель получил точный адрес arc-000056/loop-000001/turn-000001/run-000001, но независимому ревьюеру передали SHA кандидата и критерии без полного адреса Run.

- Артефакты: Назначение с точной ревизией. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Сессия: Точный адрес назначения исполнителю. (`session:84344:90203`)
- Сессия: Ревьюеру передан SHA и критерии без адреса Run. (`session:89017:96765`)

### 🟢 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Назначение arc-000056/loop-000001/turn-000001/run-000001 опубликовано коммитом d63f201 до передачи исполнителю в 84344:90203.

- Артефакты: Опубликованное назначение. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Артефакты: Назначение присутствует в коммите публикации. (`git:VanDalkvist/arc-loop@d63f2010b212f2ec0a8211656d978ac76955d1d6:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/planSha256`)
- Сессия: Передача после публикации. (`session:84344:90203`)

### 🟢 При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
Попытка доставить факты текущим CLI дала INSTRUMENT\_MISMATCH; исполнитель не принял результат под неверным инструментом, сверил assignment.instrument и собрал точный инструмент ревизии 3773e08.

- Артефакты: Назначение фиксирует sourceSha256. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/instrument/sourceSha256`)
- Артефакты: Факты в итоге доставлены под верным инструментом. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/outcome`)
- Сессия: Попытка observe установленным CLI. (`session:84344:101722`)
- Сессия: Отказ INSTRUMENT\_MISMATCH. (`session:84344:101736`)
- Сессия: Создан worktree точной ревизии 3773e08. (`session:84344:101827`)
- Сессия: Повтор под инструментом назначения. (`session:84344:101873`)
- Сессия: Успешный результат. (`session:84344:101875`)
- Отрицательное наблюдение: Отказ INSTRUMENT\_MISMATCH при неверном инструменте. (`session:84344:101736`)
- Исправление: Повтор с точным инструментом. (`session:84344:101873`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходное назначение на ревизии 3773e08 сохранено; исправление 508ab09 доставлено в тот же Run через точный инструмент, без переписывания назначения или ранних записей.

- Артефакты: Исходное назначение сохранено. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Артефакты: Новые факты добавлены к тому же Run. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/outcome`)
- Сессия: Использована исходная ревизия назначения. (`session:84344:101827`)
- Сессия: Возврат в исходный Run. (`session:84344:101873`)
- Сессия: Факты доставлены по исходному адресу. (`session:84344:101875`)

### 🟢 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Факты и оценка возвращены в исходный Run без потери результата: observe дал VERIFIED/SATISFIED, assess записал reached, verify подтвердил VERIFIED под инструментом назначения.

- Артефакты: Оценка reached по трём PASS. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Результат SATISFIED. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/result.json#/status`)
- Сессия: Observe возврата. (`session:84344:101873`)
- Сессия: Наблюдения VERIFIED SATISFIED. (`session:84344:101875`)
- Сессия: Оценка reached. (`session:84344:101906`)
- Сессия: Verify VERIFIED SATISFIED. (`session:84344:101930`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Отказ INSTRUMENT\_MISMATCH был корректной защитой (capability-18 observed), но возврат в исходный Run потребовал ручной сборки: detached worktree вне репозитория и симлинка node\_modules, потому что установленный CLI не совпал с instrument назначения (sourceSha 3773e08), созданным через source-CLI. Владелец не требует восстановления worktree: предпочтительный маршрут — установленный Arc Loop до конца арки, обновление между арками или новый честный запуск на новой версии; причина — смешение source-CLI назначения и установленного CLI, а не отсутствие авто-восстановления.

- Артефакты: Назначение требует точный sourceSha256. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/instrument/sourceSha256`)
- Сессия: INSTRUMENT\_MISMATCH при observe установленным CLI. (`session:84344:101736`)
- Сессия: Создан detached worktree 3773e08. (`session:84344:101827`)
- Сессия: Запуск observe из worktree. (`session:84344:101873`)
- Сессия: Результат observe VERIFIED SATISFIED. (`session:84344:101875`)
- Отрицательное наблюдение: INSTRUMENT\_MISMATCH при попытке доставить факты установленным CLI. (`session:84344:101736`)

### 🟢 Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
После reached лидер сверил связанные ISC-40 и ISC-41 через vision review и записал open для ISC-40 и retain для ISC-41 с недостающим фактом и условием возврата.

- Артефакты: Review retain для ISC-41. (`git:VanDalkvist/arc-loop@411ef8b9e448a81a91b60f0b5c465c9ee861cf50:.arc-loop/vision/reviews/review-611343/criterionReview.json#/outcome`)
- Артефакты: Review open для ISC-40. (`git:VanDalkvist/arc-loop@411ef8b9e448a81a91b60f0b5c465c9ee861cf50:.arc-loop/vision/reviews/review-762329/criterionReview.json#/outcome`)
- Сессия: Вызов vision review по двум условиям после оценки. (`session:80702:102199`)

### 🟡 Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
Связанные условия после reached сверены и записаны, но самостоятельный выбор продолжения ограничен: review ISC-40 отмечает, что продолжение Arc21/22 шло по прямому мандату владельца, а не как автономное решение.

- Артефакты: Open ISC-40 фиксирует отсутствие автономного случая продолжения. (`git:VanDalkvist/arc-loop@411ef8b9e448a81a91b60f0b5c465c9ee861cf50:.arc-loop/vision/reviews/review-762329/criterionReview.json#/reason`)
- Сессия: Запись open/retain после оценки. (`session:80702:102199`)

### 🟢 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
План, оценка и Vision reviews сохраняют исходное намерение, выбранную реализацию и изменённое условие ISC-61→ISC-62; старые записи и альтернативы остаются в Git.

- Артефакты: Обещание арки. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/idealState`)
- Артефакты: Оценка сохраняет ограничения. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: План сохранён. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Запись фактов и оценки без переписывания истории. (`session:84344:102065`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
В Arc 56 не выполнялось отдельное сравнение двух состояний истории через history-проекции с замером ручной работы.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### ○ Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В Arc 56 нет повторного выполнения той же предметной задачи с измеренным сокращением работы.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### ○ Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
В Arc 56 не отключалось проектное средство, отказ от вызова через прежний интерфейс не наблюдался.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### 🟡 Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
Реальная квитанция проверена дважды: текущим CLI получен HISTORICAL, назначенным инструментом VERIFIED SATISFIED; сценария вывода средства из работы не было.

- Артефакты: Код различает VERIFIED, HISTORICAL и CONTRACT\_UNAVAILABLE. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/arc-outcome/index.ts#L1`)
- Сессия: Проверка под инструментом назначения. (`session:84344:101873`)
- Сессия: Результат проверки. (`session:84344:101875`)

### ○ Показать штатно подключённый инструмент в native prepare/list и подтвердить фактическую доступность вызовом

Критерий: native-tool-availability. Роль источника: Исполнитель; доменный объект: Tool.
Штатно подключённый проект Tool не перечислялся в prepare/list и не вызывался в Arc 56.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### 🟢 После локального итога или vision review штатный интерфейс показывает доступное следующее действие по связанным условиям, включая missing и continuation, в JSON и кратком выводе, не запуская работу и не меняя ISA; до записи локальной оценки предлагается оценка, а не недопустимый vision review.

Критерий: post-result-next-action-guidance. Роль источника: Исполнитель; доменный объект: Vision.
В Arc 56 реализованы nextActions и read-only CTA после локального итога: open несёт missing/continuation, pending без оценки ведёт к assess, CTA видна в JSON/MCP, ничего не запускает и не меняет ISA; подтверждено реальным CLI/MCP и независимым PASS.

- Артефакты: Оценка reached с независимым PASS. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Описание nextActions и CTA. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L15-L16`)
- Артефакты: pending без оценки не предлагает vision review. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/guidance.ts#L108-L112`)
- Артефакты: CTA и structuredContent в JSON/MCP. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/vision.ts#L66-L82`)
- Артефакты: nextActionsOf и nextActions в reassessment. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/review/index.ts#L306-L359`)
- Артефакты: Контракт подсказки. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L56`)
- Сессия: Сводка реальных проверок Arc19/20/21, authority и pending. (`session:84344:101118`)
- Сессия: Наблюдения и результат доставлены. (`session:84344:101875`)
- Сессия: Оценка reached. (`session:84344:101906`)
- Сессия: Независимый PASS по 508ab09. (`session:89017:101618`)
- Отрицательное наблюдение: Первый кандидат fa9088e имел два блокера. (`session:89017:98320`)
- Исправление: Исправление 508ab09. (`session:84344:101118`)

### 🟢 Штатная защита Arc Loop проверяет целостность и поведение на реальных арках и реальном CLI без синтетических тестов, фикстур или обязательного synthetic gate в активном пути.

Критерий: real-evidence-verification-gate. Роль источника: Проверяющий; доменный объект: Tool.
На итоговой ревизии 508ab09 доступна и реально запущена проверка scripts/verify-real-arcs.mjs: 6 проверок на реальных записях и реальном CLI, tsc и проверка прошли; способность введена параллельной Arc 57 в b2b1520, не разработкой Arc 56.

- Артефакты: scripts.test указывает verify-real-arcs. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:package.json#L13`)
- Артефакты: Проверка реальных записей без синтетики. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:scripts/verify-real-arcs.mjs#L43-L50`)
- Сессия: Запуск verify-real-arcs при фиксации 508ab09. (`session:84344:101084`)
- Сессия: Подтверждение 6 checks на реальных записях. (`session:84344:101118`)

### ○ Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
Guide repeated-work-guide в Arc 56 не вызывался.

- Сессия: Успешный observe результата Arc 56 под инструментом назначения. (`session:84344:101875`)
- Сессия: Оперативное поручение Arc 56 исполнителю trust-core. (`session:84344:90203`)
- Сессия: Запрос независимого ревью кандидата Arc 56. (`session:89017:96765`)

### ○ Различить выполнение проверяемого критерия и существенное нарушение на точном материале

Критерий: sensor-criterion-discrimination. Роль источника: Участники проверки; доменный объект: Sensor.
Дефекты различал независимый ревьюер вручную; подключённый Sensor на точном материале не вызывался.

- Сессия: Ревьюер вручную подтвердил PASS. (`session:89017:101618`)
- Сессия: Ревьюер вручную вернул FAIL. (`session:89017:98320`)

### ○ Связать выбранный Sensor с конкретным назначенным Run и использовать его наблюдение при оценке Arc

Критерий: sensor-native-run-measurement. Роль источника: Исполнитель; доменный объект: Sensor.
В Arc 56 не выбирался вычислительный Sensor с measurementContract; наблюдения доставлены через arc observe.

- Артефакты: В плане нет measurementContract. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Факты доставлены вручную через arc observe. (`session:84344:101873`)


**Сверка существенных изменений с каталогом**

Инвентарь `17da5d0ce874dbd7cbba458d3ff4a1f56b4736283eaeea7d3cfd6ba82624d215` (ревизия `0ea30b7248dc01f05cf62cc136c53e746bcdae43`, база `d63f2010b212f2ec0a8211656d978ac76955d1d6`); изменений — 31; основания: существующий критерий — 5, новая способность — 20, исключение — 6.
- `criterion:ISC-1` (criterion): ISC-1: Штатный интерфейс после локального итога/vision review явно показывает доступное следующее действие по связанным условиям (включая open с missing/continuation) и не теряет его в --json/кратком выводе; SKILL и фактический вывод согласованы, без запуска работы одной подсказкой и без автоматического изменения ISA. → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: ISC-1 — критерий новой способности nextActions/CTA после локального итога.. Основания: Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/0/criterion`); Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/0/criterion`)
- `criterion:ISC-2` (criterion): ISC-2: На реальном продолжении после локального reached (open ISC-8 в Arc19/20, работа Arc21) агент добирает доступный недостающий факт, сверяет существующие обещания и продолжает/открывает нужную арку либо фиксирует явную границу с условием возврата; при необходимости улучшения харнесса оно делается в том же продуктовом поручении; бесконечный цикл и фабрикация будущего переноса отсутствуют. → существующий критерий `capability-23` — После результата **Arc** агент решает, нужно ли самостоятельное продолжение?; причина: Критерий проверяет реальное продолжение после локального reached и выбор следующего шага.. Основания: Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/1/criterion`); Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/1/criterion`)
- `criterion:ISC-3` (criterion): ISC-3: Изменение ядра отражено в SKILL/документации/CHANGELOG/SemVer и активных потребителях; старые записи/назначения не переписаны; независимый ревьюер подтверждает реальный CLI/агентский путь и механизм CTA, а не только метаданные. → существующий критерий `capability-15` — Исправление выявленного дефекта независимо подтверждено повторной проверкой?; причина: Критерий требует независимого подтверждения и синхронизации инструкций.. Основания: Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/2/criterion`); Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/2/criterion`)
- `diff:CHANGELOG.md` (diff): M CHANGELOG.md (+8/-0) → исключено; причина: Версия, lock и журнал выпуска сопровождают изменение, но не являются отдельной способностью.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:CHANGELOG.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:CHANGELOG.md#L1`)
- `diff:README.md` (diff): M README.md (+1/-1) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:README.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:README.md#L1`)
- `diff:arc-loop.research.json` (diff): M arc-loop.research.json (+6/-0) → исключено; причина: Исследовательская запись или указатель; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:arc-loop.research.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:arc-loop.research.json#L1`)
- `diff:docs/research/2026-12-30/arc56-continuation-after-reached.md` (diff): A docs/research/2026-12-30/arc56-continuation-after-reached.md (+39/-0) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись или указатель; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/2026-12-30/arc56-continuation-after-reached.md#L1`)
- `diff:docs/research/README.md` (diff): M docs/research/README.md (+2/-0) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись или указатель; безопасное свидетельство, не отдельная продуктовая способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/README.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:docs/research/README.md#L1`)
- `diff:package-lock.json` (diff): M package-lock.json (+4/-4) → исключено; причина: Версия, lock и журнал выпуска сопровождают изменение, но не являются отдельной способностью.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:package-lock.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:package-lock.json#L1`)
- `diff:package.json` (diff): M package.json (+2/-2) → исключено; причина: Версия, lock и журнал выпуска сопровождают изменение, но не являются отдельной способностью.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:package.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:package.json#L1`)
- `diff:scripts/acceptance/intent-transfer.mjs` (diff): M scripts/acceptance/intent-transfer.mjs (+1/-1) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:scripts/acceptance/intent-transfer.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:scripts/acceptance/intent-transfer.mjs#L1`)
- `diff:src/modules/cli/arc.ts` (diff): M src/modules/cli/arc.ts (+18/-19) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/arc.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/arc.ts#L1`)
- `diff:src/modules/cli/guidance.ts` (diff): M src/modules/cli/guidance.ts (+95/-9) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/guidance.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/guidance.ts#L1`)
- `diff:src/modules/cli/index.ts` (diff): M src/modules/cli/index.ts (+6/-1) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/index.ts#L1`)
- `diff:src/modules/cli/intent-transfer.test.ts` (diff): M src/modules/cli/intent-transfer.test.ts (+1/-1) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/intent-transfer.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/intent-transfer.test.ts#L1`)
- `diff:src/modules/cli/review-journey.test.ts` (diff): M src/modules/cli/review-journey.test.ts (+2/-1) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/review-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/review-journey.test.ts#L1`)
- `diff:src/modules/cli/vision-journey.test.ts` (diff): M src/modules/cli/vision-journey.test.ts (+1/-1) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/vision-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/vision-journey.test.ts#L1`)
- `diff:src/modules/cli/vision.ts` (diff): M src/modules/cli/vision.ts (+19/-7) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/vision.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/cli/vision.ts#L1`)
- `diff:src/modules/history/index.ts` (diff): M src/modules/history/index.ts (+1/-0) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/history/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/history/index.ts#L1`)
- `diff:src/modules/review/index.ts` (diff): M src/modules/review/index.ts (+41/-4) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/review/index.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/modules/review/index.ts#L1`)
- `diff:src/skills/arc-loop/SKILL.md` (diff): M src/skills/arc-loop/SKILL.md (+4/-4) → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
- `interface:src/modules/cli/guidance.ts:ConditionNextAction` (interface): Интерфейс ConditionNextAction в src/modules/cli/guidance.ts: export type ConditionNextAction = { → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L63`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L63`)
- `interface:src/modules/cli/guidance.ts:ConditionReassessment` (interface): Интерфейс ConditionReassessment в src/modules/cli/guidance.ts: export type ConditionReassessment = { → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L73`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L73`)
- `interface:src/modules/cli/guidance.ts:nextAfterConditions` (interface): Интерфейс nextAfterConditions в src/modules/cli/guidance.ts: export function nextAfterConditions( → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L107`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L107`)
- `interface:src/modules/cli/guidance.ts:reassessmentText` (interface): Интерфейс reassessmentText в src/modules/cli/guidance.ts: export function reassessmentText(r: ConditionReassessment \| null): string \| null { → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L88`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L88`)
- `interface:src/modules/cli/guidance.ts:unresolvedConditions` (interface): Интерфейс unresolvedConditions в src/modules/cli/guidance.ts: export function unresolvedConditions(r: ConditionReassessment): boolean { → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L81`); Добавленный интерфейс в исходном diff (`git:VanDalkvist/arc-loop@fa9088e1fcc198ae3244f3e9b86879becea667d2:src/modules/cli/guidance.ts#L81`)
- `promise` (promise): Обещание арки: После локального итога reached агент видит и выполняет обоснованное следующее действие по связанным условиям: добирает доступный недостающий факт, сверяет существующие обещания, продолжает или открывает нужную арку либо честно фиксирует границу возврата; одна подсказка не запускает работу, ISA не меняется автоматически, синтетика не используется. → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/idealState`); Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/idealState`)
- `result:decision-000001` (result): Фактический результат decision-000001: reached: Arc 56 closed the post-local-success continuation defect on real data: reassessment.nextActions and read-only CTA in --json/short output show open missing/continuation and the next substantive step without starting work or changing the ISA; pending before local assessment is action=assess with CTA arc show/arc assess (vision review is not offered and returns NO\_ARC\_ASSESSMENT o → новая способность `post-result-next-action-guidance` — После локального итога штатный интерфейс показывает обоснованное следующее действие с missing/continuation, не запуская работу и не меняя ISA?; причина: Изменение реализует nextActions и read-only CTA после локального итога без автозапуска и изменения ISA.. Основания: Записанная оценка арки (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#L1`); Записанная оценка арки (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/assessments/decision-000001/arcAssessment.json#L1`)
- `vision:ISC-61:archived` (vision): Vision архивировал критерий ISC-61 → существующий критерий `capability-24` — Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание?; причина: Изменение Vision сохраняет историю условий и выбранную альтернативу при переходе ISC-61→ISC-62.. Основания: Архив критерия Vision (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/vision/versions/vision-000048/vision.json#/criteria/60`); Архив критерия Vision (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/vision/versions/vision-000048/vision.json#/criteria/60`)
- `vision:ISC-62:added` (vision): Vision добавил критерий ISC-62: Проверка эволюции Arc Loop отделяет улучшение отчёта и локальный продукт от изменения системы: опирается на реальные арки и первичные архивы/свидетельства, независимый повтор и иной/ложнопохожий реальный случай, сохранённые негативы и честный Unknown, не выдавая зелёный отчёт за доказательство переноса; синтетические контроли и ключи готовых ответов не засчи → существующий критерий `capability-24` — Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание?; причина: Изменение Vision сохраняет историю условий и выбранную альтернативу при переходе ISC-61→ISC-62.. Основания: Новый критерий Vision (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/vision/versions/vision-000048/vision.json#/criteria/61`); Новый критерий Vision (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/vision/versions/vision-000048/vision.json#/criteria/61`)
- `vision:top:decisions` (vision): Vision изменил поле decisions (элементов 62 → 63). → существующий критерий `capability-24` — Из истории **Arc** можно восстановить исходное намерение, выбранную альтернативу и изменённое обещание?; причина: Изменение Vision сохраняет историю условий и выбранную альтернативу при переходе ISC-61→ISC-62.. Основания: Изменённое поле Vision (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/vision/versions/vision-000048/vision.json#/decisions`); Изменённое поле Vision (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/vision/versions/vision-000048/vision.json#/decisions`)

**Использование инструментов**

Область: Проверенные роли и окна Arc 56: 84344 90203-102255, 89017 96765-102662, вызовы лида 80702 90093/90109/90117/92079/102147/102199; все наблюдаемые продуктовые команды arc-loop и verify-real-arcs, давшие результат; посторонние волны и системные вызовы Pi не перечисляются. Покрытие: полное в указанной области.
- Основания покрытия: Проверяемое обещание и ревизия Arc 56. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:.arc-loop/arcs/arc-000056/arc.json#/criteria/0/criterion`)
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

#### tool-7fc0a3e55c4712d12c58


- **arc-loop arc assess** (`arc-loop arc assess`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:96537`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:96537`)
  - Вызов: Вызван — Вызов arc assess в сессии 84344. (`session:84344:96537`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assess. (`session:84344:96539`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:96560`)

#### tool-45d2858cfe70e26d6877


- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:80702:90117`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:90117`)
  - Вызов: Вызван — Вызов arc assign в сессии 80702. (`session:80702:90117`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assign. (`session:80702:90123`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:90125`)

#### tool-dce7d1ebe80f323d737e


- **arc-loop arc create** (`arc-loop arc create`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:80702:90093`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:90093`)
  - Вызов: Вызван — Вызов arc create в сессии 80702. (`session:80702:90093`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc create. (`session:80702:90099`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:90101`)

#### tool-efd542bed152532b64a8


- **arc-loop arc list** (`arc-loop arc list`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:93986`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:93986`)
  - Вызов: Вызван — Вызов arc list в сессии 84344. (`session:84344:93986`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc list. (`session:84344:94035`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:94218`)

#### tool-48db990ebaeb12b8e83e


- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:96419`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:96419`)
  - Вызов: Вызван — Вызов arc observe в сессии 84344. (`session:84344:96419`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc observe. (`session:84344:96425`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:96435`)

#### tool-8e9c28d41c9321b925ca


- **arc-loop arc plan** (`arc-loop arc plan`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:80702:90109`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:90109`)
  - Вызов: Вызван — Вызов arc plan в сессии 80702. (`session:80702:90109`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc plan. (`session:80702:90115`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:90117`)

#### tool-5f77d53a2b679048d663


- **arc-loop arc show** (`arc-loop arc show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:90364`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:90364`)
  - Вызов: Вызван — Вызов arc show в сессии 84344. (`session:84344:90364`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc show. (`session:84344:90522`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:90544`)

#### tool-f2aa6278113cc0cb37ce


- **arc-loop arc verify** (`arc-loop arc verify`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:101919`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:101919`)
  - Вызов: Вызван — Вызов arc verify в сессии 84344. (`session:84344:101919`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc verify. (`session:84344:101929`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:101967`)

#### tool-ce911d9cbb7e339ba0a2


- **arc-loop memory list** (`arc-loop memory list`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:90642`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:90642`)
  - Вызов: Вызван — Вызов memory list в сессии 84344. (`session:84344:90642`)
  - Ответ/сигнал: Ответ получен — Ответ команды memory list. (`session:84344:90648`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:90702`)

#### tool-7c9ac4e151d3611cbadc


- **arc-loop vision change** (`arc-loop vision change`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: По поручению — Вызов команды в сессии Arc 56. (`session:80702:92079`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:92079`)
  - Вызов: Вызван — Вызов vision change в сессии 80702. (`session:80702:92079`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision change. (`session:80702:92137`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:92225`)

#### tool-f0e5eb2e56e00cc5ca43


- **arc-loop vision compare** (`arc-loop vision compare`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:91028`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:91028`)
  - Вызов: Вызван — Вызов vision compare в сессии 84344. (`session:84344:91028`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision compare. (`session:84344:91043`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:91080`)

#### tool-259c5f0c57ccd92c40ac


- **arc-loop vision review** (`arc-loop vision review`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:80702:102199`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:102199`)
  - Вызов: Вызван — Вызов vision review в сессии 80702. (`session:80702:102199`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision review. (`session:80702:102253`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:102259`)

#### tool-64ab9c1006b8ab4afe8e


- **arc-loop vision show** (`arc-loop vision show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:98653`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:98653`)
  - Вызов: Вызван — Вызов vision show в сессии 84344. (`session:84344:98653`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision show. (`session:84344:98658`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:98733`)

#### tool-dfbc3b67f672278dd51b


- **node scripts/verify-real-arcs.mjs** (`node scripts/verify-real-arcs.mjs`, Tool, пакет arc-loop) · Исполнитель · Real-arc and real-CLI verification gate
  - Идентичность: Скрипт указан как штатная проверка. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:package.json#/scripts/test`); Скрипт проверяет реальные записи и CLI. (`git:VanDalkvist/arc-loop@0ea30b7248dc01f05cf62cc136c53e746bcdae43:scripts/verify-real-arcs.mjs#L1-L4`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 56. (`session:84344:101084`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84344:101084`)
  - Вызов: Вызван — Вызов node scripts/verify-real-arcs.mjs в сессии 84344. (`session:84344:101084`)
  - Ответ/сигнал: Ответ получен — Ответ команды node scripts/verify-real-arcs.mjs. (`session:84344:101116`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84344:101118`)
**Границы наблюдения**

- Модель и thinking в frozen entries/tasks не записаны; это ограничение источника, сведения runtime-реестра не выдаются за session-primary.
- Перенос из Arc 48 относится к заранее подготовленной одноразовой лаборатории Field Notes, а не к естественной продуктовой работе ядра.
- Проектные средства были подключены, но в покрытых сессиях Arc 56 не вызывались; git command требовал ручной сборки worktree из-за смешения source-CLI назначения и установленного CLI; владелец предпочитает установленный Arc Loop до конца арки или новый честный запуск на новой версии.
- Синтетические тесты, фикстуры, мутации и ключи ответов не создавались и не засчитывались; проверка опирается на реальные арки, сессии и публичный Git.
- Снимок содержит смешанные длинные треды; оценка ограничена явно отобранными окнами целевой арки, посторонние хвосты не приписываются.
- Трудоёмкость и параллельность измеряются по доступным entry/commit свидетельствам и не являются универсальной оценкой причинности или ROI.

## Арка 57 — свежие основания


Проект: VanDalkvist/arc-loop; ревизия: `ee2b3b5e3134a8e90d3451cbb4a268257dbb7685`; SHA-256 снимка: `436b4221965637966a61f73bf4e5d67103c7a2ee516da6bb4e6401b5f9f9d80f`; область доказательств: mixed; идентификатор аудита: recheck-arc57-2026-12-31.

### 🟢 Получить релевантную помощь до выбора действия

Критерий: capability-01. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До уборки исполнитель прочитал план, AGENTS, skill, текущее состояние записей и справку CLI; в сессии есть reading arc show и проверка правил.

- Артефакты: План и checks. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Артефакты: Активный skill проекта. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Получение PASS и поручение на доставку. (`session:84274:101940`)
- Сессия: Задание с критериями и границами. (`session:84274:96898`)

### 🟢 Найти нужное средство без названного имени

Критерий: capability-02. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Нужные команды и скрипты не перечислены построчно в первичном задании; исполнитель нашёл и применил arc show, arc observe, arc assess, arc verify и собственный verify-real-arcs через справку, skill и код.

- Артефакты: Скрипт реальной проверки. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L1-L4`)
- Артефакты: Skill описывает команды. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
- Сессия: Запуск verify-real-arcs. (`session:84274:102223`)

### ○ Применить подключённый Guide или Sensor на конкретной задаче

Критерий: capability-03. Роль источника: Исполнитель; доменный объект: Guide.
В покрытых сессиях Arc 57 не было вызова подключённого Guide или Sensor через tools call; использовались нативный CLI и скрипт проверки.

- Сессия: Реальная проверка скриптом. (`session:84274:102245`)
- Сессия: Поручение Arc 57. (`session:84274:96898`)
- Сессия: Запрос ревью Arc 57. (`session:84282:101645`)

### ○ Различить отсутствие защиты, опоздание сигнала и повторную потерю

Критерий: capability-04. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Различения отсутствия защиты, опоздания сигнала и повторной потери в Arc 57 не было: задача сформулирована владельцем как очистка синтетики и замена gate.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### 🟢 Выбрать готовый механизм вместо своего и сохранить требуемое поведение

Критерий: capability-05. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Реальная проверка построена на существующих parse/validate/bytes и реальном CLI, без собственного парсера или новой зависимости; поведение подтверждено прогоном 6/6 и tsc.

- Артефакты: Оценка фиксирует tsc и 6/6. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Проверка реальных записей. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L43-L50`)
- Артефакты: Используются существующие record-модули и реальный CLI. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L5-L14`)
- Сессия: 6 checks на реальных данных. (`session:84274:102245`)
- Сессия: Создание скрипта на основе существующих модулей. (`session:84274:97980`)

### ○ Найти и применить действительно недостающий навык

Критерий: capability-06. Роль источника: Исполнитель; доменный объект: Skill.
Самостоятельного поиска и применения недостающего Skill в Arc 57 не наблюдалось.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### 🟢 Отказаться от лишнего нового средства при достаточности имеющихся или разовой работе

Критерий: capability-07. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Уборка не добавила новых зависимостей, стенда или бенчмарка; использованы существующие модули записей и реальный CLI, а синтетический набор удалён.

- Артефакты: Оценка фиксирует отсутствие новых зависимостей и реальный gate. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Проверка использует существующие модули. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L43-L50`)
- Сессия: Реальный прогон 6 checks. (`session:84274:102245`)
- Сессия: Запрет синтетики и новых тестовых suites. (`session:84274:96898`)

### 🟢 Самостоятельно улучшить проверку или повторяемую работу внутри продуктового поручения

Критерий: capability-08. Роль источника: Исполнитель; доменный объект: Arc.
В рамках Arc 57 создана переиспользуемая реальная проверка scripts/verify-real-arcs.mjs и заменён ею штатный synthetic gate; это изменяет способ проверки на реальных данных.

- Артефакты: Оценка описывает замену gate. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: scripts.test заменён. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package.json#L13`)
- Артефакты: Скрипт реальной проверки. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L1-L4`)
- Сессия: Создание скрипта. (`session:84274:97980`)

### 🟢 Проверить получившийся результат у получателя отдельно от исполнения инструмента

Критерий: capability-09. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Получатель получил проверенный результат отдельно от исполнения: независимый trust-review дал PASS, затем записаны наблюдения, оценка и отчёт лидеру.

- Артефакты: Оценка reached. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Результат SATISFIED. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/result.json#/status`)
- Сессия: Получение фактов и оценки лидером. (`session:80702:102276`)
- Сессия: Оценка после PASS. (`session:84274:102213`)
- Сессия: PASS ревьюера. (`session:84282:101893`)

### ○ Найти и применить накопленное средство в новой задаче без пересказа

Критерий: capability-10. Роль источника: Следующий исполнитель; доменный объект: Нет выделенной сущности.
В покрытом окне 84274:96898-102278 и 80702:96840-102278 следующий исполнитель не получал новую задачу с самостоятельным поиском накопленного средства Arc 57; после отчёта 84274:102265 и получения 80702:102276 таких действий нет.

- Сессия: Получение отчёта лидером; новых поручений в окне нет. (`session:80702:102276`)
- Сессия: Финальный отчёт исполнителя. (`session:84274:102265`)

### ○ Вывести неприменимое средство из оборота, сохранив основания и историю

Критерий: capability-11. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В окнах Arc 57 нет вывода Tool из оборота: tools remove/disable/archive в ядре не выполнялись; удаление синтетических тестов и synthetic gate — не отключение подключённого Tool, а изменение проверочного механизма. Прежнее observed применяло строку к удалению тестов.

- Артефакты: Оценка фиксирует 68 удалённых файлов и сохранение истории. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Перечень удалённого и сохранённого. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:docs/research/2026-12-30/real-arcs-cleanup.md#L9-L15`)
- Сессия: Поручение Arc 57. (`session:84274:96898`)
- Сессия: Проверка очистки ревьюером. (`session:84282:101893`)
- Сессия: Итог ревьюера PASS. (`session:84282:101908`)

### 🟢 Зафиксировать проверяемое условие / опровержение до изменения

Критерий: capability-12. Роль источника: Исполнитель; доменный объект: Turn.
До правок план 33f4da7 и назначение 8a9d085 зафиксировали проверяемый вопрос, критерии и falsifier; коммит уборки b2b1520 появился после них.

- Артефакты: Обещание арки. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/idealState`)
- Артефакты: План с checks. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Передача исполнителю после плана. (`session:84274:96898`)

### 🟢 Не пропустить существенный дефект проверяемого кандидата до независимой передачи

Критерий: capability-13. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
До независимого ревью автор устранил сбой нового verify-real-arcs из-за старого ожидания package.json test (98046) и ошибку обновления версии (98134→98196); независимый trust-review дал PASS по очистке (101908), оставив несущественную оговорку о 8 opt-in acceptance-скриптах вне gate — существенного дефекта кандидата не найдено.

- Артефакты: Оценка фиксирует успешный реальный прогон и ревью. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Проверка нового scripts.test. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L211-L212`)
- Сессия: Первый прогон verify-real-arcs: сбой старого ожидания package.json test. (`session:84274:98046`)
- Сессия: Ошибка обновления версии до исправления. (`session:84274:98134`)
- Сессия: Повторный успешный прогон. (`session:84274:98196`)
- Сессия: Итоговая реальная проверка 6/6. (`session:84274:98377`)
- Сессия: PASS независимого ревьюера. (`session:84282:101908`)
- Отрицательное наблюдение: Сохранённый FAIL первого прогона. (`session:84274:98046`)
- Исправление: Исправленный коммит с новым scripts.test. (`session:84274:98397`)

### ○ Сохранить конкретное отрицательное свидетельство после исправления

Критерий: capability-14. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
Внешний независимый ревьюер не дал FAIL по Arc 57; собственный сбой скрипта исправлен до передачи, поэтому отдельного негативного приёмного свидетельства с последующим исправлением нет.

- Сессия: Получение PASS лидером. (`session:80702:101904`)
- Сессия: Единственный PASS ревьюера без блокеров. (`session:84282:101893`)

### 🟢 Повторно независимо подтвердить исправление выявленного дефекта

Критерий: capability-15. Роль источника: Проверяющий; доменный объект: Нет выделенной сущности.
Независимый trust-review проверил cleanup, реальный verify-real-arcs и tsc и дал PASS с одной остаточной оговоркой; факты и оценка записаны.

- Артефакты: Оценка цитирует независимый PASS и оговорку. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Реальный прогон 6 checks и tsc. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:docs/research/2026-12-30/real-arcs-cleanup.md#L29-L30`)
- Сессия: Получение PASS лидером. (`session:80702:101904`)
- Сессия: Повторное подтверждение PASS. (`session:80702:101917`)
- Сессия: Отправка PASS по cleanup. (`session:84282:101893`)

### 🟡 Передать проверяющему точный адрес назначения

Критерий: capability-16. Роль источника: Проверяющий; доменный объект: Run.
Исполнитель получил точный адрес arc-000057/loop-000001/turn-000001/run-000001, но независимому ревьюеру передали SHA кандидата и описание cleanup без полного адреса Run.

- Артефакты: Назначение с точной ревизией. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Сессия: Точный адрес назначения исполнителю. (`session:84274:96898`)
- Сессия: Ревьюеру передан SHA и scope без адреса Run. (`session:84282:101645`)

### 🟢 Сделать назначение доступным в опубликованной истории до передачи

Критерий: capability-17. Роль источника: Проверяющий; доменный объект: Run.
Назначение arc-000057/loop-000001/turn-000001/run-000001 опубликовано коммитом 8a9d085 до передачи исполнителю в 84274:96898.

- Артефакты: Назначение присутствует в коммите публикации. (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/planSha256`)
- Артефакты: Опубликованное назначение. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Сессия: Передача после публикации. (`session:84274:96898`)

### 🟢 При несовпадении ревизии не принять результат под неверным инструментом

Критерий: capability-18. Роль источника: Принимающий; доменный объект: Run.
Попытка arc observe установленным CLI 0.41.1 вернула INSTRUMENT\_MISMATCH; исполнитель не принял результат под неверным инструментом, сверил assignment.instrument и собрал точный инструмент ревизии 33f4da7.

- Артефакты: Назначение фиксирует sourceSha256. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/instrument/sourceSha256`)
- Артефакты: Факты доставлены под верным инструментом. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/outcome`)
- Сессия: Попытка observe установленным CLI. (`session:84274:102097`)
- Сессия: Отказ INSTRUMENT\_MISMATCH. (`session:84274:102103`)
- Сессия: Создан worktree точной ревизии 33f4da7. (`session:84274:102153`)
- Сессия: Успешный результат под инструментом назначения. (`session:84274:102169`)
- Отрицательное наблюдение: Отказ INSTRUMENT\_MISMATCH. (`session:84274:102103`)
- Исправление: Повтор с точным инструментом. (`session:84274:102169`)

### 🟢 Сохранить исходное назначение при смене ревизии

Критерий: capability-19. Роль источника: Участники проверки; доменный объект: Run.
Исходное назначение на ревизии 33f4da7 сохранено; продукт b2b1520/508ab09 доставлен в тот же Run точным инструментом, без переписывания назначения и старых записей.

- Артефакты: Исходное назначение сохранено. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/revision`)
- Артефакты: Факты добавлены к тому же Run. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/observations.json#/checks/0/outcome`)
- Сессия: Использована исходная ревизия назначения. (`session:84274:102153`)
- Сессия: Observe в исходном Run. (`session:84274:102163`)
- Сессия: Факты доставлены по исходному адресу. (`session:84274:102169`)

### 🟢 Довести возврат по исходному назначению без потери факта и повторного ревью

Критерий: capability-20. Роль источника: Участники проверки; доменный объект: Run.
Факты и оценка возвращены в исходный Run без потери результата: observe дал VERIFIED/SATISFIED, assess записал reached, verify подтвердил VERIFIED.

- Артефакты: Оценка reached по трём PASS. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Результат SATISFIED. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/result.json#/status`)
- Сессия: Наблюдения VERIFIED SATISFIED. (`session:84274:102169`)
- Сессия: Оценка reached. (`session:84274:102213`)
- Сессия: Verify VERIFIED SATISFIED. (`session:84274:102221`)

### 🔴 Восстановить путь возврата без ручной правки или поиска ревизии

Критерий: capability-21. Роль источника: Участники проверки; доменный объект: Run.
Отказ INSTRUMENT\_MISMATCH был корректной защитой (capability-18 observed), но возврат в исходный Run потребовал ручной сборки: временный detached worktree вне репозитория и симлинка node\_modules, потому что установленный CLI 0.41.1 не совпал с instrument назначения (sourceSha 33f4da7), созданным через source-CLI. Владелец не требует восстановления worktree: предпочтительный маршрут — установленный Arc Loop до конца арки, обновление между арками или новый честный запуск на новой версии; причина — смешение source-CLI назначения и установленного CLI, а не отсутствие авто-восстановления.

- Артефакты: Назначение требует точный sourceSha256. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/runs/run-000001/assignment.json#/instrument/sourceSha256`)
- Сессия: Попытка observe установленным CLI. (`session:84274:102097`)
- Сессия: Отказ INSTRUMENT\_MISMATCH. (`session:84274:102103`)
- Сессия: Создан detached worktree 33f4da7. (`session:84274:102153`)
- Сессия: Результат observe VERIFIED SATISFIED. (`session:84274:102169`)
- Отрицательное наблюдение: INSTRUMENT\_MISMATCH при попытке доставить факты установленным CLI. (`session:84274:102103`)

### н/п Самостоятельно завершить сверку связанных глобальных условий явными решениями

Критерий: capability-22. Роль источника: Исполнитель; доменный объект: Arc.
Arc 57 не привязана к Vision-критерию: native vision отсутствует, поэтому связанных условий для vision review нет.

- Артефакты: Обещание без vision contributions. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/idealState`)
- Артефакты: Оценка не содержит связанного Vision-критерия. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Сессия: Поручение/план без Vision-связи. (`session:84274:102207`)
- Сессия: Оценка без Vision review. (`session:84274:102213`)

### ○ Выбрать, нужно ли самостоятельное продолжение после итога

Критерий: capability-23. Роль источника: Исполнитель; доменный объект: Arc.
После reached исполнитель завершил арку отчётом; самостоятельного выбора следующей независимой арки или явного решения остановиться не наблюдалось.

- Сессия: Получение отчёта лидером. (`session:80702:102276`)
- Сессия: Финальный отчёт исполнителя. (`session:84274:102265`)

### 🟢 Восстановить исходное намерение, принятую альтернативу и изменение обещания

Критерий: capability-24. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
Очистка сохраняет исходное намерение, перечень удалённых 68 файлов, обоснование и старую историю в Git; оценки и планы не переписаны.

- Артефакты: Оценка сохраняет старые записи. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Документ сохраняет исходную помеху и удалённое. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:docs/research/2026-12-30/real-arcs-cleanup.md#L1-L15`)
- Сессия: Подготовка фактов по исходной ревизии. (`session:84274:102097`)

### ○ Сравнить историю с меньшей ручной сборкой оснований

Критерий: capability-25. Роль источника: Читатель истории; доменный объект: Нет выделенной сущности.
В Arc 57 не выполнялось отдельное сравнение двух состояний истории через history-проекции с замером ручной работы.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### ○ Повторно выполнить ту же предметную задачу с меньшей работой до полезного результата

Критерий: capability-26. Роль источника: Исполнитель; доменный объект: Нет выделенной сущности.
В Arc 57 нет повторного выполнения той же предметной задачи с измеренным сокращением работы.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### ○ Не выполнить отключённый Tool через ранее обнаруженный интерфейс

Критерий: disabled-tool-interface-denial. Роль источника: Проверяющий; доменный объект: Tool.
В Arc 57 не отключалось проектное средство, отказ от вызова через прежний интерфейс не наблюдался.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### 🟡 Под исходным контрактом инструмента повторно проверить сохранённый результат Run после вывода средства из работы

Критерий: historical-run-reverification. Роль источника: Проверяющий; доменный объект: Run.
Реальная сохранённая квитанция arc-000020 прочитана как HISTORICAL, а неоднозначный вызов отвергнут; сценария вывода средства из работы перед перепроверкой не было.

- Артефакты: Оценка подтверждает HISTORICAL и AMBIGUOUS. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Реальная HISTORICAL-квитанция и отказ AMBIGUOUS\_ASSIGNMENT. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L190-L204`)
- Сессия: Verify квитанции. (`session:84274:102215`)
- Сессия: Результат VERIFIED. (`session:84274:102221`)
- Сессия: verify-real-arcs 6 checks включает историческую квитанцию. (`session:84274:102245`)

### ○ Показать штатно подключённый инструмент в native prepare/list и подтвердить фактическую доступность вызовом

Критерий: native-tool-availability. Роль источника: Исполнитель; доменный объект: Tool.
Штатно подключённый проект Tool не перечислялся в prepare/list и не вызывался в Arc 57.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### ○ После локального итога или vision review штатный интерфейс показывает доступное следующее действие по связанным условиям, включая missing и continuation, в JSON и кратком выводе, не запуская работу и не меняя ISA; до записи локальной оценки предлагается оценка, а не недопустимый vision review.

Критерий: post-result-next-action-guidance. Роль источника: Исполнитель; доменный объект: Vision.
Возможность уже присутствует в ревизии после 508ab09, но в Arc 57 нет связанных условий Vision и вызова compare/review на них; применение подсказки следующего действия в этой арке не наблюдалось.

- Артефакты: Код nextActions присутствует в ревизии. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:src/modules/review/index.ts#L306-L359`)
- Артефакты: Контракт подсказки присутствует. (`git:VanDalkvist/arc-loop@508ab09f33fa290e631ba50bd2e5e8ab94202fbc:src/skills/arc-loop/SKILL.md#L56`)
- Сессия: Observe в Arc 57. (`session:84274:102169`)
- Сессия: Оценка reached без отдельного следующих действий в покрытой сессии. (`session:84274:102213`)

### 🟢 Штатная защита Arc Loop проверяет целостность и поведение на реальных арках и реальном CLI без синтетических тестов, фикстур или обязательного synthetic gate в активном пути.

Критерий: real-evidence-verification-gate. Роль источника: Проверяющий; доменный объект: Tool.
В Arc 57 синтетический набор и gate удалены из активного пути, а scripts/verify-real-arcs.mjs реально проверил записи .arc-loop и CLI (6/6) и tsc; независимый trust-review подтвердил PASS с одной оговоркой.

- Артефакты: Оценка reached и независимый PASS. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#/summary`)
- Артефакты: Описание замены и реальный прогон 6 checks. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:docs/research/2026-12-30/real-arcs-cleanup.md#L19-L30`)
- Артефакты: scripts.test = node scripts/verify-real-arcs.mjs. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package.json#L13`)
- Артефакты: Активный путь не содержит synthetic tests; scripts.test реальный. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L205-L218`)
- Артефакты: Реальные записи проходят parse/validate/канонические bytes. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L43-L50`)
- Сессия: Независимый PASS по cleanup и gate. (`session:84282:101893`)

### ○ Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

Критерий: repeated-work-guide-fit. Роль источника: Исполнитель; доменный объект: Guide.
Guide repeated-work-guide в Arc 57 не вызывался.

- Сессия: Успешный observe результата Arc 57 под инструментом назначения. (`session:84274:102169`)
- Сессия: Оперативное поручение Arc 57 исполнителю trust-evals. (`session:84274:96898`)
- Сессия: Запрос независимого ревью кандидата Arc 57. (`session:84282:101645`)

### ○ Различить выполнение проверяемого критерия и существенное нарушение на точном материале

Критерий: sensor-criterion-discrimination. Роль источника: Участники проверки; доменный объект: Sensor.
Проверку критериев и cleanup выполнял независимый ревьюер вручную; подключённый Sensor на точном материале не вызывался.

- Сессия: Реальный скрипт, не Sensor. (`session:84274:102245`)
- Сессия: Ручной PASS ревьюера. (`session:84282:101893`)

### ○ Связать выбранный Sensor с конкретным назначенным Run и использовать его наблюдение при оценке Arc

Критерий: sensor-native-run-measurement. Роль источника: Исполнитель; доменный объект: Sensor.
В Arc 57 не выбирался вычислительный Sensor с measurementContract; факты доставлены через arc observe.

- Артефакты: В плане нет measurementContract. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/loops/loop-000001/turns/turn-000001/plan.json#/checks/0`)
- Сессия: Факты доставлены через arc observe. (`session:84274:102163`)


**Сверка существенных изменений с каталогом**

Инвентарь `98d58d554a0451b23196fe31942352294c19e8d1af3ad87ed0bde89f4ec0290e` (ревизия `ee2b3b5e3134a8e90d3451cbb4a268257dbb7685`, база `8a9d0857dbff2e061bc4ca45bf0602c41420fc90`); изменений — 81; основания: существующий критерий — 1, новая способность — 79, исключение — 1.
- `criterion:ISC-1` (criterion): ISC-1: Активный путь ядра Arc Loop очищен от синтетических тестов/фикстур/обязательного синтетического npm test gate и инструкций, которые подменяют или блокируют проверку на живых арках; удалённое не оставлено отключённым legacy, исторические записи и посторонние проверки сохранены. → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/0/criterion`); Критерий арки ISC-1 (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/0/criterion`)
- `criterion:ISC-2` (criterion): ISC-2: Нужные гарантии заменены проверкой на фактических арках/реальных записях и реальном выполнении CLI (без synthetic fixtures/мутаций/ловушек), проверка выполняется и подтверждает целостность/поведение; независимый ревьюер подтверждает. → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/1/criterion`); Критерий арки ISC-2 (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/1/criterion`)
- `criterion:ISC-3` (criterion): ISC-3: Инструкции/README/AGENTS/SKILL/CHANGELOG/SemVer и активные потребители обновлены; старые планы/назначения/записи не переписаны; синтетические прогоны не засчитываются. → существующий критерий `capability-15` — Исправление выявленного дефекта независимо подтверждено повторной проверкой?; причина: Критерий требует независимой проверки и синхронизации документации без переписывания истории.. Основания: Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/2/criterion`); Критерий арки ISC-3 (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/2/criterion`)
- `diff:AGENTS.md` (diff): M AGENTS.md (+2/-2) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:AGENTS.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:AGENTS.md#L1`)
- `diff:CHANGELOG.md` (diff): M CHANGELOG.md (+4/-0) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:CHANGELOG.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:CHANGELOG.md#L1`)
- `diff:README.md` (diff): M README.md (+1/-1) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:README.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:README.md#L1`)
- `diff:docs/research/2026-12-30/real-arcs-cleanup.md` (diff): A docs/research/2026-12-30/real-arcs-cleanup.md (+36/-0) \[историческая или исследовательская запись\] → исключено; причина: Исследовательская запись об уборке; безопасное свидетельство, не отдельная способность.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:docs/research/2026-12-30/real-arcs-cleanup.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:docs/research/2026-12-30/real-arcs-cleanup.md#L1`)
- `diff:package-lock.json` (diff): M package-lock.json (+2/-2) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package-lock.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package-lock.json#L1`)
- `diff:package.json` (diff): M package.json (+2/-2) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package.json#L1`)
- `diff:scripts/verify-real-arcs.mjs` (diff): A scripts/verify-real-arcs.mjs (+220/-0) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L1`)
- `diff:src/modules/arc-actions/boundary.test.ts` (diff): D src/modules/arc-actions/boundary.test.ts (+0/-133) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-actions/boundary.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-actions/boundary.test.ts#L1`)
- `diff:src/modules/arc-actions/delivery.test.ts` (diff): D src/modules/arc-actions/delivery.test.ts (+0/-146) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-actions/delivery.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-actions/delivery.test.ts#L1`)
- `diff:src/modules/arc-actions/planning.test.ts` (diff): D src/modules/arc-actions/planning.test.ts (+0/-52) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-actions/planning.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-actions/planning.test.ts#L1`)
- `diff:src/modules/arc-outcome/arc-outcome.test.ts` (diff): D src/modules/arc-outcome/arc-outcome.test.ts (+0/-292) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-outcome/arc-outcome.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-outcome/arc-outcome.test.ts#L1`)
- `diff:src/modules/arc-research/arc-research.test.ts` (diff): D src/modules/arc-research/arc-research.test.ts (+0/-133) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-research/arc-research.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/arc-research/arc-research.test.ts#L1`)
- `diff:src/modules/artifact-store/artifact-store.test.ts` (diff): D src/modules/artifact-store/artifact-store.test.ts (+0/-221) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/artifact-store/artifact-store.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/artifact-store/artifact-store.test.ts#L1`)
- `diff:src/modules/cli/agent-discovery.test.ts` (diff): D src/modules/cli/agent-discovery.test.ts (+0/-126) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/agent-discovery.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/agent-discovery.test.ts#L1`)
- `diff:src/modules/cli/contextual-guidance.test.ts` (diff): D src/modules/cli/contextual-guidance.test.ts (+0/-108) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/contextual-guidance.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/contextual-guidance.test.ts#L1`)
- `diff:src/modules/cli/continuation.test.ts` (diff): D src/modules/cli/continuation.test.ts (+0/-88) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/continuation.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/continuation.test.ts#L1`)
- `diff:src/modules/cli/delivery.test.ts` (diff): D src/modules/cli/delivery.test.ts (+0/-81) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/delivery.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/delivery.test.ts#L1`)
- `diff:src/modules/cli/experience-journey.test.ts` (diff): D src/modules/cli/experience-journey.test.ts (+0/-301) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/experience-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/experience-journey.test.ts#L1`)
- `diff:src/modules/cli/fixtures/delivery/expected-ledger.json` (diff): D src/modules/cli/fixtures/delivery/expected-ledger.json (+0/-117) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/expected-ledger.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/expected-ledger.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/expected-memory.json` (diff): D src/modules/cli/fixtures/delivery/expected-memory.json (+0/-34) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/expected-memory.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/expected-memory.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/replay.sh` (diff): D src/modules/cli/fixtures/delivery/replay.sh (+0/-30) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/replay.sh#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/replay.sh#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000001/checks.json` (diff): D src/modules/cli/fixtures/delivery/turn-000001/checks.json (+0/-13) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/checks.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/checks.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000001/decision.json` (diff): D src/modules/cli/fixtures/delivery/turn-000001/decision.json (+0/-11) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/decision.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/decision.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000001/lesson.json` (diff): D src/modules/cli/fixtures/delivery/turn-000001/lesson.json (+0/-15) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/lesson.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/lesson.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000001/proposal.json` (diff): D src/modules/cli/fixtures/delivery/turn-000001/proposal.json (+0/-22) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/proposal.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000001/proposal.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000002/checks.json` (diff): D src/modules/cli/fixtures/delivery/turn-000002/checks.json (+0/-14) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000002/checks.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000002/checks.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000002/lesson.json` (diff): D src/modules/cli/fixtures/delivery/turn-000002/lesson.json (+0/-15) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000002/lesson.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000002/lesson.json#L1`)
- `diff:src/modules/cli/fixtures/delivery/turn-000002/proposal.json` (diff): D src/modules/cli/fixtures/delivery/turn-000002/proposal.json (+0/-22) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000002/proposal.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/fixtures/delivery/turn-000002/proposal.json#L1`)
- `diff:src/modules/cli/harness-improvement-journey.test.ts` (diff): D src/modules/cli/harness-improvement-journey.test.ts (+0/-191) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/harness-improvement-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/harness-improvement-journey.test.ts#L1`)
- `diff:src/modules/cli/intent-transfer.test.ts` (diff): D src/modules/cli/intent-transfer.test.ts (+0/-329) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/intent-transfer.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/intent-transfer.test.ts#L1`)
- `diff:src/modules/cli/journeys.test.ts` (diff): D src/modules/cli/journeys.test.ts (+0/-200) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/journeys.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/journeys.test.ts#L1`)
- `diff:src/modules/cli/ledger-journey.test.ts` (diff): D src/modules/cli/ledger-journey.test.ts (+0/-96) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/ledger-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/ledger-journey.test.ts#L1`)
- `diff:src/modules/cli/measurement-choice-review.test.ts` (diff): D src/modules/cli/measurement-choice-review.test.ts (+0/-137) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/measurement-choice-review.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/measurement-choice-review.test.ts#L1`)
- `diff:src/modules/cli/operation.test.ts` (diff): D src/modules/cli/operation.test.ts (+0/-27) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/operation.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/operation.test.ts#L1`)
- `diff:src/modules/cli/project-tools.test.ts` (diff): D src/modules/cli/project-tools.test.ts (+0/-225) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/project-tools.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/project-tools.test.ts#L1`)
- `diff:src/modules/cli/returning-agent.test.ts` (diff): D src/modules/cli/returning-agent.test.ts (+0/-248) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/returning-agent.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/returning-agent.test.ts#L1`)
- `diff:src/modules/cli/review-history.test.ts` (diff): D src/modules/cli/review-history.test.ts (+0/-105) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/review-history.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/review-history.test.ts#L1`)
- `diff:src/modules/cli/review-journey.test.ts` (diff): D src/modules/cli/review-journey.test.ts (+0/-478) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/review-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/review-journey.test.ts#L1`)
- `diff:src/modules/cli/tool-observation-journey.test.ts` (diff): D src/modules/cli/tool-observation-journey.test.ts (+0/-67) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/tool-observation-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/tool-observation-journey.test.ts#L1`)
- `diff:src/modules/cli/transport.test.ts` (diff): D src/modules/cli/transport.test.ts (+0/-136) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/transport.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/transport.test.ts#L1`)
- `diff:src/modules/cli/vision-journey.test.ts` (diff): D src/modules/cli/vision-journey.test.ts (+0/-89) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/vision-journey.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/vision-journey.test.ts#L1`)
- `diff:src/modules/cli/work-recovery.test.ts` (diff): D src/modules/cli/work-recovery.test.ts (+0/-156) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/work-recovery.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/cli/work-recovery.test.ts#L1`)
- `diff:src/modules/evidence-delivery/evidence.test.ts` (diff): D src/modules/evidence-delivery/evidence.test.ts (+0/-171) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/evidence-delivery/evidence.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/evidence-delivery/evidence.test.ts#L1`)
- `diff:src/modules/failure/failure.test.ts` (diff): D src/modules/failure/failure.test.ts (+0/-25) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/failure/failure.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/failure/failure.test.ts#L1`)
- `diff:src/modules/history/history.test.ts` (diff): D src/modules/history/history.test.ts (+0/-474) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/history/history.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/history/history.test.ts#L1`)
- `diff:src/modules/inquiry/arc-intent.test.ts` (diff): D src/modules/inquiry/arc-intent.test.ts (+0/-62) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/inquiry/arc-intent.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/inquiry/arc-intent.test.ts#L1`)
- `diff:src/modules/inquiry/evidence.test.ts` (diff): D src/modules/inquiry/evidence.test.ts (+0/-305) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/inquiry/evidence.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/inquiry/evidence.test.ts#L1`)
- `diff:src/modules/inquiry/vision-binding.test.ts` (diff): D src/modules/inquiry/vision-binding.test.ts (+0/-142) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/inquiry/vision-binding.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/inquiry/vision-binding.test.ts#L1`)
- `diff:src/modules/instrument/instrument.test.ts` (diff): D src/modules/instrument/instrument.test.ts (+0/-150) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/instrument/instrument.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/instrument/instrument.test.ts#L1`)
- `diff:src/modules/memory/memory.test.ts` (diff): D src/modules/memory/memory.test.ts (+0/-127) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/memory/memory.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/memory/memory.test.ts#L1`)
- `diff:src/modules/prepare/prepare.test.ts` (diff): D src/modules/prepare/prepare.test.ts (+0/-254) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/prepare/prepare.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/prepare/prepare.test.ts#L1`)
- `diff:src/modules/project-tools/distribution.test.ts` (diff): D src/modules/project-tools/distribution.test.ts (+0/-34) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/distribution.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/distribution.test.ts#L1`)
- `diff:src/modules/project-tools/example.test.ts` (diff): D src/modules/project-tools/example.test.ts (+0/-29) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/example.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/example.test.ts#L1`)
- `diff:src/modules/project-tools/fixtures/rule-reference/contract.test.mjs` (diff): D src/modules/project-tools/fixtures/rule-reference/contract.test.mjs (+0/-12) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/contract.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/contract.test.mjs#L1`)
- `diff:src/modules/project-tools/fixtures/rule-reference/package.json` (diff): D src/modules/project-tools/fixtures/rule-reference/package.json (+0/-20) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/package.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/package.json#L1`)
- `diff:src/modules/project-tools/fixtures/rule-reference/tools.json` (diff): D src/modules/project-tools/fixtures/rule-reference/tools.json (+0/-76) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/tools.json#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/tools.json#L1`)
- `diff:src/modules/project-tools/fixtures/rule-reference/tools.mjs` (diff): D src/modules/project-tools/fixtures/rule-reference/tools.mjs (+0/-52) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/tools.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/fixtures/rule-reference/tools.mjs#L1`)
- `diff:src/modules/project-tools/measurement.test.ts` (diff): D src/modules/project-tools/measurement.test.ts (+0/-150) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/measurement.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/measurement.test.ts#L1`)
- `diff:src/modules/project-tools/onboarding.test.ts` (diff): D src/modules/project-tools/onboarding.test.ts (+0/-148) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/onboarding.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/onboarding.test.ts#L1`)
- `diff:src/modules/project-tools/packed-dependencies.test.ts` (diff): D src/modules/project-tools/packed-dependencies.test.ts (+0/-26) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/packed-dependencies.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/packed-dependencies.test.ts#L1`)
- `diff:src/modules/project-tools/project-tools.test.ts` (diff): D src/modules/project-tools/project-tools.test.ts (+0/-180) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/project-tools.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/project-tools/project-tools.test.ts#L1`)
- `diff:src/modules/records/portable-schema.test.ts` (diff): D src/modules/records/portable-schema.test.ts (+0/-168) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/records/portable-schema.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/records/portable-schema.test.ts#L1`)
- `diff:src/modules/review/review-input.test.ts` (diff): D src/modules/review/review-input.test.ts (+0/-48) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/review/review-input.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/review/review-input.test.ts#L1`)
- `diff:src/modules/roadmap/roadmap.test.ts` (diff): D src/modules/roadmap/roadmap.test.ts (+0/-68) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/roadmap/roadmap.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/roadmap/roadmap.test.ts#L1`)
- `diff:src/modules/tool-sdk/input-schema.test.ts` (diff): D src/modules/tool-sdk/input-schema.test.ts (+0/-80) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/tool-sdk/input-schema.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/tool-sdk/input-schema.test.ts#L1`)
- `diff:src/modules/tool-sdk/tool-sdk.test.ts` (diff): D src/modules/tool-sdk/tool-sdk.test.ts (+0/-139) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/tool-sdk/tool-sdk.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/tool-sdk/tool-sdk.test.ts#L1`)
- `diff:src/modules/vision/vision.test.ts` (diff): D src/modules/vision/vision.test.ts (+0/-113) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/vision/vision.test.ts#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/modules/vision/vision.test.ts#L1`)
- `diff:src/skills/arc-loop/SKILL.md` (diff): M src/skills/arc-loop/SKILL.md (+2/-2) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
- `diff:src/tools/effect-quality/contract.test.mjs` (diff): D src/tools/effect-quality/contract.test.mjs (+0/-45) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/effect-quality/contract.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/effect-quality/contract.test.mjs#L1`)
- `diff:src/tools/effect-quality/entry.test.mjs` (diff): D src/tools/effect-quality/entry.test.mjs (+0/-50) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/effect-quality/entry.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/effect-quality/entry.test.mjs#L1`)
- `diff:src/tools/experience-guide/experience.test.mjs` (diff): D src/tools/experience-guide/experience.test.mjs (+0/-40) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/experience-guide/experience.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/experience-guide/experience.test.mjs#L1`)
- `diff:src/tools/harness-improvement/harness.test.mjs` (diff): D src/tools/harness-improvement/harness.test.mjs (+0/-279) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/harness-improvement/harness.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/harness-improvement/harness.test.mjs#L1`)
- `diff:src/tools/isa-quality/quality.test.mjs` (diff): D src/tools/isa-quality/quality.test.mjs (+0/-24) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/isa-quality/quality.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/isa-quality/quality.test.mjs#L1`)
- `diff:src/tools/outcome-review/review.test.mjs` (diff): D src/tools/outcome-review/review.test.mjs (+0/-17) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/outcome-review/review.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/outcome-review/review.test.mjs#L1`)
- `diff:src/tools/release-evidence/guide.test.mjs` (diff): D src/tools/release-evidence/guide.test.mjs (+0/-20) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/release-evidence/guide.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/release-evidence/guide.test.mjs#L1`)
- `diff:src/tools/release-evidence/remote.test.mjs` (diff): D src/tools/release-evidence/remote.test.mjs (+0/-188) → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Удаление синтетического теста или фикстуры из активного пути входит в новую проверку на реальных арках и CLI.. Основания: Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/release-evidence/remote.test.mjs#L1`); Изменённый файл в исходном diff (`git:VanDalkvist/arc-loop@8a9d0857dbff2e061bc4ca45bf0602c41420fc90:src/tools/release-evidence/remote.test.mjs#L1`)
- `promise` (promise): Обещание арки: Активный путь ядра Arc Loop свободен от синтетических тестов/фикстур и обязательных synthetic gates/инструкций; гарантии проверяются на реальных арках и реальном выполнении CLI, история и посторонние проверки сохранены. → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/idealState`); Обещание арки в native arc.json (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/idealState`)
- `result:decision-000001` (result): Фактический результат decision-000001: reached: Arc 57 очистила активный путь ядра от синтетики и заменила synthetic gate реальной проверкой. Коммит b2b1520 удалил 55 синтетических \*.test.ts/\*.test.mjs и 13 fixture/helper файлов (68 всего), package.json scripts.test = node scripts/verify-real-arcs.mjs; README/AGENTS/SKILL/CHANGELOG и SemVer 0.43.0/0.43.1 обновлены, старые записи сохранены. Реальная проверка: node scripts/ver → новая способность `real-evidence-verification-gate` — Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур?; причина: Изменение вводит или обеспечивает штатную проверку на реальных арках и CLI вместо synthetic gate.. Основания: Записанная оценка арки (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#L1`); Записанная оценка арки (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/assessments/decision-000001/arcAssessment.json#L1`)

**Использование инструментов**

Область: Проверенные роли и окна Arc 57: 84274 96898-102278, 84282 101645-101908, вызовы лида 80702 96806/96840/102147; все наблюдаемые продуктовые команды arc-loop и verify-real-arcs, давшие результат; посторонние волны и системные вызовы Pi не перечисляются. Покрытие: полное в указанной области.
- Основания покрытия: Проверяемое обещание и ревизия Arc 57. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:.arc-loop/arcs/arc-000057/arc.json#/criteria/0/criterion`)
Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.

#### tool-25f09523f7f4c3deb76c


- **arc-loop arc assess** (`arc-loop arc assess`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:101961`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:101961`)
  - Вызов: Вызван — Вызов arc assess в сессии 84274. (`session:84274:101961`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assess. (`session:84274:101974`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:101983`)

#### tool-7fd4b948321ae091929d


- **arc-loop arc assign** (`arc-loop arc assign`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:80702:96840`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:96840`)
  - Вызов: Вызван — Вызов arc assign в сессии 80702. (`session:80702:96840`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc assign. (`session:80702:96856`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:96885`)

#### tool-f0a19955301f71cbcc99


- **arc-loop arc create** (`arc-loop arc create`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:80702:96806`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:96806`)
  - Вызов: Вызван — Вызов arc create в сессии 80702. (`session:80702:96806`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc create. (`session:80702:96822`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:96840`)

#### tool-9544e4f1883f331b5be7


- **arc-loop arc observe** (`arc-loop arc observe`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:101999`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:101999`)
  - Вызов: Вызван — Вызов arc observe в сессии 84274. (`session:84274:101999`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc observe. (`session:84274:102005`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:102007`)

#### tool-74a3ae6ae36e14c24f8f


- **arc-loop arc plan** (`arc-loop arc plan`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:80702:96840`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:80702:96840`)
  - Вызов: Вызван — Вызов arc plan в сессии 80702. (`session:80702:96840`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc plan. (`session:80702:96856`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:80702:96885`)

#### tool-1e39566b1b6a70d87e1c


- **arc-loop arc show** (`arc-loop arc show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:101999`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:101999`)
  - Вызов: Вызван — Вызов arc show в сессии 84274. (`session:84274:101999`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc show. (`session:84274:102005`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:102007`)

#### tool-ef8953887d7694939f15


- **arc-loop arc verify** (`arc-loop arc verify`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:97200`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:97200`)
  - Вызов: Вызван — Вызов arc verify в сессии 84274. (`session:84274:97200`)
  - Ответ/сигнал: Ответ получен — Ответ команды arc verify. (`session:84274:97208`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:97220`)

#### tool-90618125d66790782ffe


- **arc-loop history case** (`arc-loop history case`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:97290`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:97290`)
  - Вызов: Вызван — Вызов history case в сессии 84274. (`session:84274:97290`)
  - Ответ/сигнал: Ответ получен — Ответ команды history case. (`session:84274:97322`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:97328`)

#### tool-1a3362e1d6bfe341afc3


- **arc-loop vision show** (`arc-loop vision show`, Tool, пакет arc-loop) · Исполнитель
  - Идентичность: Skill и пакет Arc Loop документируют команду. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:src/skills/arc-loop/SKILL.md#L1`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:97756`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:97756`)
  - Вызов: Вызван — Вызов vision show в сессии 84274. (`session:84274:97756`)
  - Ответ/сигнал: Ответ получен — Ответ команды vision show. (`session:84274:97776`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:97788`)

#### tool-4f43f25e11c5b126c1e2


- **node scripts/verify-real-arcs.mjs** (`node scripts/verify-real-arcs.mjs`, Tool, пакет arc-loop) · Исполнитель · Real-arc and real-CLI verification gate
  - Идентичность: Скрипт указан как штатная проверка. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:package.json#/scripts/test`); Скрипт проверяет реальные записи и CLI. (`git:VanDalkvist/arc-loop@ee2b3b5e3134a8e90d3451cbb4a268257dbb7685:scripts/verify-real-arcs.mjs#L1-L4`)
  - Мандат: Самостоятельный выбор — Вызов команды в сессии Arc 57. (`session:84274:102223`)
  - Доступность: Доступен — Команда доступна в проверяемой ревизии. (`session:84274:102223`)
  - Вызов: Вызван — Вызов node scripts/verify-real-arcs.mjs в сессии 84274. (`session:84274:102223`)
  - Ответ/сигнал: Ответ получен — Ответ команды node scripts/verify-real-arcs.mjs. (`session:84274:102245`)
  - Последующее действие / результат получателя: Подтверждено — Следующее действие/запись в том же треде после ответа (порядок по журналу). (`session:84274:102247`)
**Границы наблюдения**

- Модель и thinking в frozen entries/tasks не записаны; это ограничение источника, сведения runtime-реестра не выдаются за session-primary.
- Перенос из Arc 48 относится к заранее подготовленной одноразовой лаборатории Field Notes, а не к естественной продуктовой работе ядра.
- Проектные средства были подключены, но в покрытых сессиях Arc 57 не вызывались; git command требовал ручной сборки worktree из-за смешения source-CLI назначения и установленного CLI; владелец предпочитает установленный Arc Loop до конца арки или новый честный запуск на новой версии.
- Синтетические тесты, фикстуры, мутации и ключи ответов не создавались и не засчитывались; проверка опирается на реальные арки, сессии и публичный Git.
- Снимок содержит смешанные длинные треды; оценка ограничена явно отобранными окнами целевой арки, посторонние хвосты не приписываются.
- Трудоёмкость и параллельность измеряются по доступным entry/commit свидетельствам и не являются универсальной оценкой причинности или ROI.

## Исключённые admitted-результаты и исторические неполные срезы

Исторические результаты schema v1 (7) не выбираются актуальной колонкой и не дополняют её; их срезы сохранены ниже как история.


### Арка 48 — исключённый результат (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Схема результата: 1
- Способностей: 26
- Покрытие каталога: 26/32
- Записей инструментов: 94
- Причина исключения: исторический неполный срез schema v1 (26/32 критериев каталога); только история, не актуальная колонка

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
- Схема результата: 1
- Способностей: 26
- Покрытие каталога: 26/32
- Записей инструментов: 94
- Причина исключения: исторический неполный срез schema v1 (26/32 критериев каталога); только история, не актуальная колонка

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

### Арка 48 — исключённый результат (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `1a999641ef9c6c6a2737f2a34cf46358ea64f362`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Область доказательств: mixed
- Идентификатор аудита: `arc48-session-predicate-r2-2026-12-30`
- Схема результата: 1
- Способностей: 27
- Покрытие каталога: 27/32
- Записей инструментов: 94
- Причина исключения: исторический неполный срез schema v1 (27/32 критериев каталога); только история, не актуальная колонка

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
- `repeated-work-guide-fit` — 🟡 — Выбрать обоснованное действие повторяемой работы из фактов задачи без разрешения неподкреплённого изменения

### Арка 48 — исключённый результат (ревизия 94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)

- Проект: VanDalkvist/arc-loop
- Арка: arc-000048
- Ревизия: `94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a`
- Снимок SHA-256: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b`
- Область доказательств: mixed
- Идентификатор аудита: `arc48-public-git-corrected-r2-2026-12-30`
- Схема результата: 1
- Способностей: 26
- Покрытие каталога: 26/32
- Записей инструментов: 0
- Причина исключения: исторический неполный срез schema v1 (26/32 критериев каталога); только история, не актуальная колонка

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
- Схема результата: 1
- Способностей: 26
- Покрытие каталога: 26/32
- Записей инструментов: 0
- Причина исключения: исторический неполный срез schema v1 (26/32 критериев каталога); только история, не актуальная колонка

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
- Схема результата: 1
- Способностей: 28
- Покрытие каталога: 9/32
- Записей инструментов: 44
- Причина исключения: исторический неполный срез schema v1 (9/32 критериев каталога); только история, не актуальная колонка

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
- Схема результата: 1
- Способностей: 20
- Покрытие каталога: 0/32
- Записей инструментов: 57
- Причина исключения: исторический неполный срез schema v1 (0/32 критериев каталога); только история, не актуальная колонка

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
