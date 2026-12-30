# Consumer real path — real Arc 48 ATIF → Arc Loop Audit sensor → report

30 декабря 2026. Проверка фактического end-to-end пути `pi-durable-audit` → `@arc-loop/audit` sensor (`audit-atif`) → report (`buildComparisonMap`/`renderReport`) на реальном архиве 28.12. Arc 21, ISC-2. Синтетические тесты, фикстуры, мутации и сконструированные контроли не создавались и не запускались; старые `result-*.json`, `comparison.md` и `.arc-loop` не изменялись. Сырые сообщения, промпты, рассуждения, вывод инструментов и личные пути не публикуются; ниже только безопасные агрегаты, SHA-256, числовые id/счётчики и команды с переменными.

## 1. Вход и producer 0.5.0

- Архив 28.12: SHA-256 `08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4`. Оригинал не изменялся и не открывался SQLite-инструментами.
- Отдельная приватная read-only temp-копия (`mktemp -d`, `chmod 700`): распакованы `store.sqlite` и `store.sqlite-wal`. SHA-256 копий: `59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b` и `67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd` (совпали с README архива). На копии: `PRAGMA integrity_check = ok`, `17714` записей, `68` диалогов, диапазон id `8..55387`. После чтений SHA-256 main/WAL не изменились; temp-копия и выход удалены после проверки.
- Producer: локальный checkout `pi-durable-audit` `0.5.0`, HEAD `7eea10e` (база `48365e9`), CLI/SDK из `modules/cli/bin.mjs`. Consumer: `@arc-loop/audit` `0.9.0`; установленный в `node_modules` `pi-durable-audit` сообщает `0.4.0`, но `diff -rq` показал, что модули `schema`/`reader`/`report`/`compose` в нём байтово идентичны локальному `0.5.0` (отличаются только README, `package.json` версия/скрипт test и docs); поэтому декодирование/композиция в consumer использовали те же модули, что и producer `0.5.0`.

Безопасные команды (пути переданы через приватные переменные, не публикуются):

```sh
shasum -a 256 "$ARCHIVE"   # 08ac75d3…
unzip -q "$ARCHIVE" store.sqlite store.sqlite-wal -d "$SNAP"
shasum -a 256 "$SNAP/store.sqlite" "$SNAP/store.sqlite-wal"
sqlite3 "file:$SNAP/store.sqlite?mode=ro" \
  "PRAGMA query_only=ON; PRAGMA integrity_check; SELECT count(*), count(DISTINCT conversation_id), min(id), max(id) FROM \"pi.harness.durable:entries\";"
node "$PRODUCER/modules/cli/bin.mjs" audit --snapshot "$SNAP/store.sqlite" \
  --thread 27951 --thread 27937 --thread 28302 --thread 28336 --thread 30203 --thread 30217 --thread 30231 \
  --role 27951=main --role 27937=reviewer --role 28302=worker --role 28336=worker --role 30203=worker --role 30217=worker --role 30231=worker \
  --max-threads 7 --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$OUT/arc48-7threads.atif.jsonl"
```

## 2. Реальный metadata-only ATIF (7 тредов Arc 48)

- Выход producer: `1 957 467` байт, `626` записей NDJSON (под лимитом sensor `4 000 000` символов / `12 000` записей), SHA-256 `1f45d37cdddd2301521ebee6cfae9359062b8a8df61a7832cf3aac09625be74e`.
- `decodeAtifAuditDocument`: `ok: true`; `audit.status: ok`, `issues: []`; `source.kind: pi-roam-worker-snapshot`, `source.inputSha256: 59f0dc6f…`; bounds `maxThreads 7 / maxEntriesPerThread 500 / maxTasksPerThread 512 / maxPhasesPerThread 32`. Все 7 тредов `completeness: complete`, все truncation-флаги `false`.
- Все фазы `complete` (`task-input-to-first-final-stop-v1`), все пары вызов/результат `matched`, без unmatched/orphan. `indexToolPairs` (producer 0.5.0): `734` пар, `matched=734`, `unmatched-call=0`, `orphan-result=0`, `ambiguous=0`; ошибок wrapper `isError=true` — `24`. Имена вызовов: `bash` 590, `codemode` 104, `read` 28, `write` 11, `edit` 1. Nested: `presentCount=104`, `callCount=107`, `okCount=106`, `errorCount=1`, `incompleteCallCount=0`, `malformedCount=0`.

| Тред | Роль | Записей | Задач | Фаз (complete) | Пар вызов/результат | Ошибок |
|---|---|---:|---:|---:|---:|---:|
| 27937 | reviewer | 283 | 279 | 3 (3) | 178 / 178 | 7 |
| 27951 | main | 436 | 465 | 1 (1) | 239 / 239 | 13 |
| 28302 | worker | 201 | 195 | 5 (5) | 95 / 95 | 1 |
| 28336 | worker | 181 | 263 | 4 (4) | 86 / 86 | 1 |
| 30203 | worker | 154 | 150 | 3 (3) | 86 / 86 | 0 |
| 30217 | worker | 84 | 80 | 3 (3) | 46 / 46 | 1 |
| 30231 | worker | 13 | 10 | 2 (2) | 4 / 4 | 1 |
| **Всего** | | **1352** | **1442** | **21 (21)** | **734 / 734** | **24** |

## 3. Sensor `audit-atif` (`modules/project-tool/index.mjs`)

Вызов: `auditAtif({ atif: <реальный NDJSON string> })` (без `_context`, без файловых/сетевых/БД чтений внутри модуля).

- Результат: `schema: arc-loop-audit.atif-sensor-result`, `schemaVersion: 1`, `tool: audit-atif`, `atifSchemaVersion: ATIF-v2.0`, `status: ok`, `issues: []`, `documentSha256: 1ef673243a71896f342caf5b80a40594ad4711c6a9e088dec14a2d71bbba33e4`, `audit.status: ok`, `audit.source.kind: pi-roam-worker-snapshot`, `audit.source.inputSha256: 59f0dc6f…`, bounds совпадают; `AtifSensorError` не брошен.
- Агрегаты sensor: 7 тредов, 1352 записи, 1442 задачи, 21 фаза, те же 734 пар/24 ошибки и 1475 метрик; поля `audit.threads`/`metrics`/`tasks`/`phases` готовы от producer, consumer их не пересчитывает.
- Privacy/отсутствие raw: в исходном ATIF ключи `content`/`arguments`/`output` встречаются только внутри `modified_fields` (redaction-объекты), `usage.output`/`usage.reasoning` — только числа; в sensor-результате нет строковых значений под raw-полями (только числовые `usage.output`/`reasoning`), нет личных путей, файловых схем и сырых текстов. Повторный вызов дал идентичный результат (`sensorEqual: true`).

## 4. Report `buildComparisonMap`/`renderReport` (`modules/report/index.mjs`)

Вход: `{ schema: "arc-loop-audit.report-input", schemaVersion: 2, sessions: [{ rowId: "arc48-7threads", label: "arc48-7threads", atif: <тот же реальный NDJSON> }] }`; `renderReport(input)` и `renderReport(input, { view: "full" })`.

- Compact map: `schema: arc-loop-audit.map`, `schemaVersion: 2`, `view: compact`, 1 динамическая колонка `session:arc48-7threads` (`kind: session`, `status: ok`, `source.kind: atif`, `source.sha256: e67b9b048be6c26db94599d3f8422ef531fb620b16906fae16aa605e6e379f43`), `rows/cells: 385`, `details.facts: 2945` (`metric 1475`, `phase 21`, `task 1442`, `ledger 7`), `sessions[0]`: `status ok`, `threadCount 7`, `entryCount 1352`, `taskCount 1442`, `phaseCount 21`, `metricCount 1475`, `issues []`.
- Строки карты: `metric 375`, `phase 3`, `task 4`, `ledger 3`; cells: `total 385`, `present 385`, `primary 223`, `grouped 162`, `synthesized 0`, `missing 0`; факты по готовым producer-состояниям: `observed 2679`, `unknown 29`, `not-observed 140`, `not-applicable 97`, `partial 0`, `unavailable 0`, `unsupported 0`, `failed 0`. Ни один `unknown` не превращён в ноль.
- Markdown: compact `67 850` символов, SHA-256 `d8bc9789a369de807caf6c3556cb562743bb9b7a1e22e08d0f4ff4352b875c37`; full view `1 209 594` символа. Повторный рендер байтово идентичен (`reportMarkdownEqual: true`, `reportMapEqual: true`).
- Privacy/отсутствие raw: privacy-scan отчёта прошёл без исключений; в Markdown и sensor-результате нет абсолютных личных/временных путей и файловых URL, нет сырых полей; единственные совпадения имён `summary`/`output`/`reasoning` — служебный объект `summary` карты и числовые usage-метрики.

## 5. Итог и границы

Реальный путь подтверждён на одном и том же архиве 28.12: producer CLI/SDK `0.5.0` из локального checkout прочитал 7 реальных тредов Arc 48 из read-only копии SQLite+WAL, выдал self-validating metadata-only ATIF; consumer sensor `audit-atif` принял его без privacy-ошибок (`status ok`, `documentSha256 1ef673…`); report `buildComparisonMap`/`renderReport` построил compact/full карту без потери пар/фаз/задач и без raw content (734/734 пар, 21/21 complete фаз, 1352 записи). Синтетические проверки не участвовали. Границы: это единичный реальный архив и 7 тредов Arc 48; другие архивы/окна, paged-chain continuation, live Harness и негативные/повреждённые входы здесь не запускались и остаются непроверенными без реального случая. Установленный в consumer `pi-durable-audit` `0.4.0` имеет те же модули, что `0.5.0`; при следующей возможности локальную зависимость consumer следует обновить до `0.5.0` без публикации npm.
