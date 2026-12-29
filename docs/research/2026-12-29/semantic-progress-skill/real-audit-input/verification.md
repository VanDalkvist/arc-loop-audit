# Проверка карты входа реального аудита 41→43→47→44→49→48

Дата: 29.12.2026. Ревизия источника: `VanDalkvist/arc-loop@68211443aa8c162be7143e63bdedf9f4c06ed3e9`. Манифест: [manifest.json](manifest.json). Рецепт: [preparer-recipe.md](preparer-recipe.md).

## Итог

```json
{"ok":true,"revision":"68211443aa8c162be7143e63bdedf9f4c06ed3e9","manifestSha256":"24ed386e82acf9683264dc33c9faaad1963cbb88f530a29ce82086f889be23fe","sources":196,"kinds":{"native-arc":132,"vision-version":2,"vision-review":15,"prior-audit-evidence":26,"deterministic-audit-report":10,"deterministic-audit":11},"results":8,"negativeCases":3}
```

Размер манифеста: 65 819 байт. Состав: 132 файла шести нативных арок (41:15, 43:15, 47:27, 44:18, 49:16, 48:41), 2 версии Vision (27, 44), 15 записей Vision review, 26 документов прошлых аудитов 26–28 декабря, 21 артефакт `plugin-audit-replay` (11 JSON выполненных детерминированных артефактов + 10 отчётов/заметок).

## Что проверено

1. **Закреплённая ревизия:** `git -C "$ARC_LOOP_CHECKOUT" cat-file -t 6821144…` → `commit`; `rev-parse 6821144^{commit}` совпадает с пином. Рабочий checkout arc-loop не изменялся (HEAD `3b18f60…`, `git status --short` пуст); копия архива в audit не создавалась.
2. **Все пути существуют на ревизии:** 196/196 путей прошли `git -C "$ARC_LOOP_CHECKOUT" cat-file -e 6821144:<path>` (выполнено скриптом проверки из рецепта).
3. **Полнота нативного списка:** список `native-arc` в манифесте побайтово совпадает с `git ls-tree -r --name-only 6821144 -- .arc-loop/arcs/arc-0000{41,43,47,44,49,48}` (132 файла); список Vision/исследований/детерминированных артефактов задан явно.
4. **Адреса `deterministicAudit`:** все 8 `results[].address` и 3 `negativeCases[].address` разрешаются в объектах `git show 6821144:<path>` (JSON pointer или метка раздела); 0 ошибок.
5. **Исключённые готовые ответы отсутствуют в allowlist:** проверено по шаблонам `semantic-audit-core.md`, `semantic-progress-dot-map.md`, `product-progress-map.*`, `semantic-reader-experiment/`, `audit-from-metrics-to-product-meaning.md`, `session-audit-independent-validity.md`, `agent-bottleneck-transitions.*` — 0 совпадений.
6. **Сверка нейтральных агрегатов с артефактами:** пересчитано из `git show 6821144:` файлов `plugin-audit-replay/`:
   - producer: 29 тредов, 50 страниц, 13 207 записей, 16 793 задачи;
   - producer-page-check: validPages 50, metricsPairs 6 480, rawTasks 16 793, списки несоответствий пусты;
   - consumer: 50 страниц, pair:observed 6 480, result:unknown 6 472, semantic facts 32 430;
   - core-inventory (44/49/48): 11 тредов, 2 707 записей, 1 442 пары, 472 nested, 541 событие-кандидат, 39 excluded, 108 uncertain;
   - core-summary: 541 bounded literal candidates, 39 excluded, 108 uncertain, 240 unavailable shell args; limits про эвристичность и исторические прошлые выводы совпадают;
   - coord-inventory (41/43/47): 8 тредов (включая родительский тред 1), 5 748 записей, 2 771 пара, 1 409 nested details, 222 unparseable nested args;
   - phase control: первые окна 1 438/1 559 мс против legacy inputPhases 606 022/264 164 мс и 85/46 пар для тредов 30203/30217;
   - semantic control: 3 контроля, 4 пары, 20 фактов без нормализованного Input B → 24 с ним.
7. **Нет персональных путей/копий:** `grep -c '/Users/' manifest.json preparer-recipe.md` → 0; `sourceRoot.path` — плейсхолдер, локальный путь передаётся вызывающим при чтении и в Git не хранится.
8. **Воспроизводимость:** блок проверки из `preparer-recipe.md` запущен дважды подряд — оба раза одинаковый вывод `ok:true` и SHA-256 `24ed386e82acf9683264dc33c9faaad1963cbb88f530a29ce82086f889be23fe`; повторная генерация манифеста из закреплённого checkout дала тот же SHA-256 (`REGEN_DETERMINISTIC`).

## Как повторить

Из корня `arc-loop-audit` с `ARC_LOOP_CHECKOUT`, указывающим на локальный checkout `VanDalkvist/arc-loop` с коммитом `6821144…`:

```sh
export ARC_LOOP_CHECKOUT=/path/to/arc-loop
# выполнить блок проверки из preparer-recipe.md, Шаг 2
```

## Пределы проверки

- Проверены наличие путей, разрешение адресов и совпадение агрегатов с артефактами; смысловое чтение реальных шести арок этим рецептом не выполнялось и готовый ответ не создавался.
- `sourceRoot` зависит от переданного локального checkout; без него источники не открыть. Читатель следует allowlist по самоотчёту; технической песочницы нет.
- Списки Vision-записей и исследовательских/детерминированных документов выбраны и зафиксированы явно (не метка каждого события владельцем); нативные файлы берутся из `git ls-tree` без ручного перечисления.
