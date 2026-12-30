# Результат среза доверия Arc 48 — арка 19

> **Историческая запись; не засчитывается (решение владельца 2026-12-30, очистка 0.9.0).** Синтетические контроли, ключи готовых ответов, мутации и идеальные прогоны из этого документа удалены из активного пути или сохранены только как архив; их результаты (включая 14/14 и синтетические проверки) не являются доказательством. Актуальная проверка идёт по реальным сохранённым артефактам через `scripts/verify-real-evidence.mjs`.

30 декабря 2026. Реализация по [карте решений](arc48-audit-evolution-decision-map.md) и обновлённой Vision arc-loop-audit `vision-000002` (SHA-256 `f2ddd10397fe2aab8d3b710b15e0fea38aeac8b24a94ec1f1c53e8f9c0a74dcf`), связанной с Arc Loop Vision `vision-000047` (SHA-256 `bf9159374d51cb1711a78c75b02f612e40468e269810afe116e7542070861840`, ISC-61). Нативный учёт: `arc-000019/loop-000001/turn-000001/run-000001`, коммиты `bafb1f8` (Vision+план), `86ef14c` (публикация назначения), `1d81a2c` (реализация), `9603b7d` (исправления по независимому ревью).

## Что изменилось для человека на реально сгенерированном отчёте Arc 48

Отчёт перегенерирован через `persistResult` из **неизменяемого** `result-220b85…json` (SHA-256 `0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb`, байты не изменились; прежний `comparison.md` SHA-256 `a3e30fa9…` доступен в Git-истории `86ef14c`).

- Старый отчёт: 991 строка, SHA-256 `a3e30fa95fcf43553360652963090c9e8f31b956f23e2ab7dc99e6b217aa7314`.
- Новый отчёт: 1004 строки, SHA-256 `74c84d56c507bc1b82fa83ed62cdc818623fbcafb4539879ee52002098e4ce40`; побайтово воспроизводится `renderComparison`/`persistResult`.

| Было в отчёте 48 | Стало | Где |
|---|---|---|
| Столбец назван «полным новым аудитом»; шесть новых критериев — `?` без объяснения | Явно: «охват каталога — 26/32; неполный охват, не оценено (6): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`»; формулировка про «полный» удалена | `comparison.md:93-95` |
| Восемь изменений относительно исходной проверенной колонки 48 нигде не перечислены (в т.ч. 🔴→? и 🟡→○) | Новая секция «Изменения относительно исторической колонки» перечисляет все 8: capability-12,11,18,19 🟢→🟡; 20,21 🔴→?; 23 ○→?; 24 🟡→○ | `comparison.md:97-108` |
| «Системные вызовы Pi сохранены… относящиеся к передаче Run и результату получателя основания приведены в соответствующих критериях» — ложная для 54 из 81 локаторов фраза | «Системные вызовы Pi скрыты из этого списка и сохранены в исходном JSON: записей — 21, уникальных адресов — 81, из них вне видимых критериев и показанных записей — 54» | `comparison.md:569` |
| Двойная точка в строке области инструментов | Исправлено без изменения данных | `comparison.md:567` |

Детерминированная сводка доступна API: `reportIntegrity(results, {currentSources})` возвращает замороженный объект с `assessedCount/total`, `unassessed`, `changed[{id,before,after}]` и `transport{records,locators,notVisible}`. Для Arc48: `26/32`, 6 неоценённых, 8 изменений, `21/81/54`.

**Что не изменилось:** все 156 исторических ячеек (`41,43,47,44,49,48`) и 26 текущих ячеек 48 сохранены; `result-220b…json` побайтово прежний; сырые сессии/БД не публиковались; новых зависимостей, движков, БД, package exports и обязательных полей агенту нет. `modules/audit-controls/` — операторский слой вне runtime-пакета.

## Замороженный контрольный корпус и независимая проверка

- 14 контролей: 12 `trap` с публичной истиной-дефектом + 2 `good-control`; [controls.json](audit-controls/controls.json), отдельный [oracle-key.json](audit-controls/oracle-key.json), [reader-packet.md](audit-controls/reader-packet.md), [README](audit-controls/README.md). Все 50 публичных Git-локаторов разрешимы, приватных данных нет.
- Чистый скорер `modules/audit-controls/index.mjs`: `validateControlCorpus`, `scoreControlAnswers`; Unknown сохраняется и не засчитывается как pass; missing/extra id явны. 12/12 тестов модуля.
- Мутационные контроли `modules/semantic-result/mutation-controls.test.mjs`: 8 тестов; инъекции (удаление способности, смена вердикта, удаление скрытой записи, недопустимые локаторы/пути, конфликт identity, мутации корпуса) ловятся; синтетический 32/32 good control проходит без ложных предупреждений; реальный corpus 14/14 ideal.
- Слепой независимый читатель `trust-reader` получил только `reader-packet.md` и публичные источники (без ключа/controls/README) и вернул 14 вердиктов; `scoreControlAnswers`: **14/14 matched, 0 missed, 0 falsePass, 0 falseAlarm, 0 unknown, 0 unanswered, 0 extraIds**. Ограничение: ключ лежит в том же публичном Git, слепота обеспечена протоколом; часть источников — публичные разборы, поэтому это проверка следования публичным основаниям, а не новая ревизия приватных сессий.
- Независимый read-only ревьюер `trust-review`: **PASS** для `1d81a2c` и **PASS** для дельты `9603b7d` после исправления двух неблокирующих замечаний (заморозка `reportIntegrity` и пропущенный `question-view.json` в списке allowlist контракта). Тесты: `npm test` — 154 tests, 153 pass, 0 fail, 1 pre-existing env-gated skip. Остаточные границы: фраза `unknown в receipt` в immutable `result.limitations` не может быть исправлена без изменения результата; внешние репозитории-потребители `@arc-loop/audit` и независимый пересчёт revision привязки 0.7.0 не проверялись.
- Vision review после оценки арки: **ISC-7 подтверждён** (`review-930262`, `vision-000003`, SHA-256 `85303cd9e50b897cfc8714413014264b5e1135f7dbc9657d8ef8b0336798e06e`); **ISC-8 оставлен open** (`review-108411`): ключ корпуса лежит в публичном Git, изоляция читателя обеспечивается только протоколом, калибровка сверх двух хороших контролей не измерена. Прогресс Vision: 1/8, оба новых отрицательных/неизвестных факта сохранены.

## Что осталось открытым и неизвестным

Неизменяемый `result-220b…json` по-прежнему содержит семантические дефекты, найденные аудитом `e8c0c22`:
- строка capability-19 «Старый авторский Run006 не завершился из-за инструмента» (`comparison.md:468-469`) противоречит `run-000006/result.json` (`INCOMPLETE`, 6 NOT_RUN);
- потерянные ограничения и негативы (Guide residual, полный первый проход B ≈774>565 с, использование B 14 против 11, сломанный `lint-content`, редактор: содержательная равноценность при формальном Q5/Q6);
- неполное раскрытие manual-assisted происхождения (первый FAIL → corrected PASS) в самом отчёте;
- другие по объёму admitted-результаты Arc48/49 не добавляются в 26-базовую колонку; их ссылки остаются в [README](../README.md) как исторические.

Эти пункты нельзя честно исправить перерисовкой или правкой истории; нужен новый допустимый смысловой аудит/новая сессия. Полная калибровка смысловых судей, проспективный перенос на новой задаче, ROI и стоимость поддержки корпуса не измерялись; улучшение отчёта не является доказательством эволюции агента (ISC-61).

## Воспроизведение

```bash
node --test modules/semantic-result/index.test.mjs modules/semantic-result/mutation-controls.test.mjs modules/audit-controls/index.test.mjs
npm test
node --input-type=module -e "import fs from 'node:fs'; import {renderComparison,reportIntegrity} from './modules/semantic-result/index.mjs'; const r=JSON.parse(fs.readFileSync('docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json','utf8')); console.log(reportIntegrity([r],{currentSources:[r.source]})); console.log(renderComparison([r],{currentSources:[r.source]}).length);"
```
