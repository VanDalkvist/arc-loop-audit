# Независимая перепроверка coverage-review (arc-000029)

Ревьюер: coverage-review (conversation 120572), read-only; входы — те же приватные read-only копии источников, публичный Git ~/Projects/arc-loop, новые результаты/карта/receipts; сырьё не публиковалось. Ревьюер не получал ожидаемых ответов, сам сверял первичку и обратное покрытие.

## Вердикт первого прохода

**PASS с границами** + 3 средние находки и низкие/гигиенические замечания. Подтверждены первичкой: 54 capability-13 (диагностический аудит 278e7a5 vs кандидат 4fed51d; только F7/F8 → observed), 54 capability-11 not-observed и native-tool-availability partial (79344→79350), 51 capability-13 negative (72265:74638 FAIL reviewShape → dc309d7 → 74775), 56 capability-13 negative (89017:98320 два блокера), 56/57 INSTRUMENT_MISMATCH и worktree (56: 101736/101827/101873→101875; 57: 102097→102103/102153/102169), 57 capability-13 observed (98046, 98134→98196, 98377, 101908), все 47/40/58/47 session-адресов точные и существуют, все 44 (на тот момент) tool-пары/эффекты в порядке, карта детерминирована, 34 строки каталога, 48/49 и 156 исторических отметок сохранены.

Найдено и исправлено:
1. Arc 57 capability-11 переведён observed→**not-observed** (нет tools remove/disable/archive; удаление synthetic gate — не вывод Tool; согласовано с 51/54/56).
2. Arc 51 capability-03/native-tool-availability возвращены в **not-observed** (defaultTools уже были в package.json ревизии 3ebe92a; проектные experience-guide/harness-improvement добавлены 96645d5 позже; как в Arc 49).
3. Arc 56: добавлен пропущенный реальный вызов `arc-loop vision change` (80702:92079→92137, коммит f6c30a5) → 14 tool records.
4. Arc 54: добавлена явная граница участников 76127 (experience-guide/repeated-work-guide/harness-repetition-sensor вне назначения Arc 54), таймаут `arc list` 75003→75010 и уточнение про PASS schema-ревьюера (check-0003 ждал записей run-000007/8, закрыто 80142→80154).
5. Карта: `arc-loop history case` получил stage и отображается в секции точных наблюдений; scope-строки toolUsage перечисляют роли/окна; формулировка о «чужих коммитах» заменена на «вне-scope коммиты».
6. Гигиена: случайно изменённая копия a20261229 восстановлена из архива (sha 8e5962fc… / WAL 922938bd… снова совпадают); дальнейшие чтения только read-only.

После исправлений результаты/карта/receipts пересобраны заново (receipts 10/11/14/10 matched, 0 mismatch/unknown; `npm test` 12+6 проверок) и переданы ревьюеру на повторную проверку.


## Повторная проверка после исправлений

**PASS по содержанию исправлений.** Ревьюер подтвердил первичкой: 57 capability-11 not-observed; 51 capability-03/native-tool-availability not-observed (defaultTools в 3ebe92a, проектные 96645d5 позже); 56 vision change 80702:92079→92137 (effect 92225) и 14 записей/receipt 14 matched; 54 граница 76127 (78137→78141 experience-guide, 78186→78188 repeated-work-guide, 78191→78194 harness-repetition-sensor), таймаут arc list и уточнение PASS schema-ревьюера; history case в карте; 45 tool-пар/эффектов 45/45, session-локаторы 47/40/61/47 все точные и существуют, 569 git-локаторов разрешаются, 34 строки каталога, 48/49 и 156 отметок сохранены, `npm test` проходит.

Остаточные замечания и их закрытие: (1) средняя процессная находка — копия a20261229 снова была чекпоинтнута пересборкой без read-only; исправлен вызов sqlite3 на file:...?mode=ro и копия восстановлена из архива после последней пересборки, sha сверены; (2) низкие уточнения — Arc 54 capability-15 приведён к той же точности (store PASS все checks, schema PASS 1/2, check-3 ждал run-000007/8), 56 vision change mandate=directed, добавлен git-локатор defaultTools в 51 и вызов лида 102147 в scope. После этих правок результаты/карта/receipts пересобраны и проверены; независимая повторная проверка касалась исправлений и обратного покрытия, не переисполняла sensor и не переоценивала все 136 строк семантически с нуля.
## Финальное подтверждение

**PASS, остающихся замечаний нет.** Ревьюер подтвердил финальные файлы и низкие уточнения: Arc 54 capability-15 (store PASS все checks, schema PASS 1/2, check-0003 ждал run-000007/8, закрыто 80142→80154); Arc 56 vision change mandate=directed (92079→92137→92225), 14 записей и receipt 14/14 matched; Arc 51 capability-03/native-tool-availability с git-локатором 3ebe92a:package.json#/arcLoop/defaultTools; scope 56/57 с вызовом лида 102147; копия a20261229 sha 8e5962fc…/WAL 922938bd…, build использует file:...?mode=ro. Финальные хэши: результаты b89ae16b…/e702f78d…/5e322630…/f14230ca…, comparison.md 7be9e39f…; receipts 10/11/14/10 matched, 0 mismatch/unknown, все later-observed; 570 git-локаторов разрешаются, session 47/40/61/47 точные и существуют, 45 tool-записей корректны, 34 строки карты (4/9/5/8/3/5), 48/49 и 156 отметок сохранены; verify-real-evidence 12 checks OK; npm test 12+6 (6/6).