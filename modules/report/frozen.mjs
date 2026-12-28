// Published Arc Loop example snapshot (explicit opt-in frozen fixture):
// columns 39, 40, 41, 43, 47, 44, 49, 48 + audit.
//
// This is NOT a default for foreign projects: buildComparisonMap without an
// explicit frozen input starts from an empty frozen base. Callers opt in by
// passing frozen: defaultFrozenInput() (or their own explicit frozen map).
//
// Public, depersonalised research data transcribed from:
//   VanDalkvist/arc-loop@3aad3a506d0940a78e2b352a28cde28dcf39c715
//   docs/research/2026-12-28/arc-loop-harness-map.md
//   sha256 554fa866aaae5bf1cb2dc267424eb62bb1aad31ee263c5f09bd437b5e8eec636
//
// Legacy published symbols are preserved verbatim in `value`; `state` is the
// normalised token. The published map legend fuses "недоступно или неприменимо"
// into `—`, so legacy cells keep `unavailable-or-not-applicable`; new dynamic
// columns use the distinct projection STATE values (including `not-applicable`
// and `unsupported`). Published `🔴 сбой` keeps the legacy state `failed`.

export const FROZEN_SOURCE = Object.freeze({
  kind: "published-map",
  ref:
    "VanDalkvist/arc-loop@3aad3a506d0940a78e2b352a28cde28dcf39c715:" +
    "docs/research/2026-12-28/arc-loop-harness-map.md",
  sha256: "554fa866aaae5bf1cb2dc267424eb62bb1aad31ee263c5f09bd437b5e8eec636",
});

export const FROZEN_COLUMNS = Object.freeze([
  Object.freeze({ id: "39", label: "39" }),
  Object.freeze({ id: "40", label: "40" }),
  Object.freeze({ id: "41", label: "41" }),
  Object.freeze({ id: "43", label: "43" }),
  Object.freeze({ id: "47", label: "47" }),
  Object.freeze({ id: "44", label: "44" }),
  Object.freeze({ id: "49", label: "49" }),
  Object.freeze({ id: "48", label: "48" }),
  Object.freeze({ id: "audit", label: "Аудит" }),
]);

// Published cross-role reading notes, kept as coverage text per column.
const COLUMN_COVERAGE = Object.freeze({
  "39": "published cross-role assessment; Effect diagnostics observed only in a test",
  "40": "published cross-role assessment; incomplete coverage (no full raw session)",
  "41": "published cross-role assessment; original assignment deleted before Git publication",
  "43": "published cross-role assessment; compare without review",
  "47": "published cross-role assessment; third-party install without justified advantage",
  "44": "published cross-role assessment; author and reviewer threads",
  "49": "published cross-role assessment; prepare called by reviewer, author not observed",
  "48": "published cross-role assessment; memory use without confirmed experience-guide call; " +
    "0/2 assignments published before handoff; A/B is one pair on different inputs, not ROI",
  audit: "published cross-role assessment; no complete command journal; " +
    "publication note refers to the final check",
});

export const LEGACY_STATE_BY_SYMBOL = Object.freeze({
  "🟢": "observed",
  "🟡": "partial",
  "🔴": "failed",
  "○": "not-observed",
  "—": "unavailable-or-not-applicable",
  "?": "unknown",
});

export const LEGACY_SYMBOL_BY_STATE = Object.freeze(
  Object.fromEntries(Object.entries(LEGACY_STATE_BY_SYMBOL).map(([symbol, state]) => [state, symbol])),
);

export const LEGACY_STATES = Object.freeze([
  "observed",
  "partial",
  "failed",
  "not-observed",
  "unavailable-or-not-applicable",
  "unknown",
]);

// Symbols used for dynamic columns. Distinct states get distinct symbols:
// unavailable (⛔), not-applicable (∅) and unsupported (⚠) are not `—`/`?`.
export const DYNAMIC_SYMBOL_BY_STATE = Object.freeze({
  observed: "🟢",
  partial: "🟡",
  "not-observed": "○",
  unavailable: "⛔",
  unknown: "?",
  "not-applicable": "∅",
  unsupported: "⚠",
});

export const GROUP_TITLES = Object.freeze({
  "01": "01   Что умеет агент",
  "02": "02   Команды  /  есть в инвентаре, включая проверки",
  "03": "03   Guide  /  подсказки при выборе",
  "04": "04   Sensor  /  наблюдения и диагностика",
  "05": "05   Gate  /  проверка утверждения о Git-релизе",
  "06": "06   Локальные средства Field Notes  /  арка 48",
});

// [row id, group, title, 9 published cell symbols in FROZEN_COLUMNS order]
const ROWS = [
  ["agent.orients", "01", "Ориентируется в задаче", "🟡🟢🟡🟢🟢🟢🟢🟢🟢"],
  ["agent.receives-experience", "01", "Получает накопленный опыт", "??🟡🟡🟢🟢🟢🟢—"],
  ["agent.applies-experience", "01", "Применяет прежний опыт", "??🟡🟡🟡🟡🟡🟢🟢"],
  ["agent.independent-check", "01", "Проходит независимую проверку", "🟢?🟢🟢🟢🟢🟢🟢🟢"],
  ["agent.keeps-negatives", "01", "Сохраняет отрицательные результаты", "🟢?🟡🟢🟢🟢🟢🟢🟢"],
  ["agent.publishes-assignment", "01", "Публикует назначение до передачи", "??🟡🟢🟢🟢🟢🔴🟢"],
  ["agent.passes-address", "01", "Передаёт полный адрес проверяющему", "??🔴🟢🟢🟢🟡🟢?"],
  ["agent.recovers-run", "01", "Восстанавливает Run при смене ревизии", "??🔴🟢🟢🟢🟢🟡—"],
  ["agent.completes-vision-review", "01", "Завершает пересмотр Vision", "🟢?🔴🔴🟢🟢🟢🟢—"],
  ["agent.preserves-decision-meaning", "01", "Сохраняет смысл прежних решений", "????🔴🟢🟡🟢🟢"],
  ["agent.justifies-skill", "01", "Обосновывает приобретение навыка", "????🔴????"],
  ["agent.uses-effect", "01", "Применяет штатный Effect", "?🟡??🟡🟢???"],
  ["agent.reuses-local-package", "01", "Переиспользует локальный пакет продукта", "???????🟢—"],
  ["agent.checks-gain-on-equal-inputs", "01", "Проверяет выигрыш на равных входах", "?🟢🟡???🟢🟢🟡"],
  ["agent.active-card-vs-tool", "01", "Отличает активную карточку от рабочего средства", "???????🟢🟢"],
  ["agent.changes-check-after-signal", "01", "Меняет проверку после сигнала", "???🟢???🟢🟢"],
  ["agent.creates-tool-on-repetition", "01", "Создаёт средство при повторной работе", "???????🟢—"],
  ["agent.decides-against-extra-tool", "01", "Решает не создавать лишнее средство", "???🟢???🟢🟢"],
  ["command.navigation", "02", "Навигация    arc list / show", "🟢?🟢🟢🟢🟢🟢🟢?"],
  ["command.prepare", "02", "Контекст    prepare", "○🟢🟢🟢🟢🟢🟢🟢🟢"],
  ["command.memory-read", "02", "Опыт    memory list / show", "🟢?🟢🟢🟢🟢🟢🟢🟢"],
  ["command.memory-write", "02", "Запись опыта    memory add / archive", "○?🟢🟢○🟢○🟢🟢"],
  ["command.tools-select-call", "02", "Выбор средств    tools list / call", "○?🟢🟢○○○🟢🟢"],
  ["command.tools-connect", "02", "Подключение    tools add / enable / disable / archive", "○?🟢○○○○🟢🟢"],
  ["command.plan", "02", "План    arc plan", "🟢🟢🟢🟢🟢🟢🟢🟢🟢"],
  ["command.assign", "02", "Передача    arc assign / observe", "🟢🟢🟢🟢🟢🟢🟢🟢🟢"],
  ["command.check", "02", "Измерение    arc check / verify", "○🟢○🟢○○○🟢?"],
  ["command.decide", "02", "Решение    arc decide", "🟢?○🟢○○○○?"],
  ["command.assess", "02", "Приёмка    arc assess", "🟢?🟢🟢🟢🟢🟢🟢🟢"],
  ["command.vision-show", "02", "Замысел    vision show / compare", "🟢?🟢🟢🟢🟢🟢🟢—"],
  ["command.vision-review", "02", "Пересмотр    vision review", "🟢?○○🟢🟢🟢🟢—"],
  ["command.history", "02", "Аналитика    history runs / case / vision / compare", "—————?🟢○?"],
  ["guide.semver-change", "03", "semver-change-guide", "○○○○○○○○?"],
  ["guide.isa-draft", "03", "isa-draft-guide", "○○○○○○○○🟢"],
  ["guide.experience", "03", "experience-guide", "——🟢○?○○○?"],
  ["guide.harness-change", "03", "harness-change-guide", "———🟢?○○🟢🟢"],
  ["guide.repeated-work", "03", "repeated-work-guide", "———————🟢🟢"],
  ["sensor.git-release-observation", "04", "git-release-observation", "○○○○○○○○?"],
  ["sensor.isa-draft-review", "04", "isa-draft-review", "○○○○○○○○🟢"],
  ["sensor.effect-file-diagnostics", "04", "effect-file-diagnostics", "🟡🟢○??○○○?"],
  ["sensor.outcome-review", "04", "outcome-review", "○????○○○?"],
  ["sensor.harness-repetition", "04", "harness-repetition-sensor", "———🟢?○○○🟢"],
  ["gate.git-release-claim", "05", "git-release-claim", "○○○○○○○○?"],
  ["local.comparison-sheet", "06", "Сравнение    comparison-sheet-draft + 4 сенсора", "———————🟢—"],
  ["local.notice", "06", "Уведомление    notice-draft + 5 сенсоров", "———————🟢—"],
  ["local.alternative-a", "06", "Альтернатива A    comparison-sheet-draft / check", "———————🟢—"],
];

const FROZEN_NEGATIVES = [
  {
    id: "neg-40-partial-coverage",
    column: "40",
    kind: "limit",
    basis: "judgment",
    text: "У 40 неполное покрытие: нет полного raw-покрытия.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/40" },
  },
  {
    id: "neg-41-assignment-deleted",
    column: "41",
    kind: "negative",
    basis: "judgment",
    text: "Исходное назначение удалено до публикации в Git (реальная ошибка 41).",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/41" },
  },
  {
    id: "neg-43-compare-without-review",
    column: "43",
    kind: "negative",
    basis: "judgment",
    text: "compare без review.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/43" },
  },
  {
    id: "neg-47-third-party-install",
    column: "47",
    kind: "negative",
    basis: "judgment",
    text: "Сторонняя установка без обоснованного преимущества.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/47" },
  },
  {
    id: "neg-48-publication-before-handoff",
    column: "48",
    kind: "negative",
    basis: "judgment",
    text: "0/2 назначений опубликованы до передачи; локально оба были заранее.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/48" },
  },
  {
    id: "neg-48-ab-one-pair-not-roi",
    column: "48",
    kind: "limit",
    basis: "judgment",
    text: "Время до ответа 606.112→264.260 с, 85→46 пар: один опыт, не окупаемость.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/48-ab" },
  },
  {
    id: "neg-49-rat-single-reader",
    column: "49",
    kind: "limit",
    basis: "judgment",
    text: "18→4 ручных соединения у одного читателя; не независимая выборка.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/49-rat" },
  },
  {
    id: "neg-audit-no-full-command-journal",
    column: "audit",
    kind: "limit",
    basis: "judgment",
    text: "У аудита нет полного журнала команд; отметка о публикации относится к финальному контролю.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/audit" },
  },
  {
    id: "neg-audit-first-candidate-missed-two",
    column: "audit",
    kind: "negative",
    basis: "judgment",
    text: "Первый кандидат дал 6/6, но пропустил две команды 48 (e398/e399); 11 ложных кандидатов исключены вручную.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/first-candidate" },
  },
  {
    id: "neg-audit-no-new-tool",
    column: "audit",
    kind: "limit",
    basis: "judgment",
    text: "Аудит исправил отчёт, нового средства не создавал.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/audit-result" },
  },
  {
    id: "neg-not-found-not-included",
    kind: "limit",
    basis: "judgment",
    text: "Не найдено ≠ было включено и проигнорировано.",
    address: { sourceKind: "published-map", sourceId: "arc-loop-harness-map", field: "reading/boundary" },
  },
];

/**
 * Fresh deep copy of the published Arc Loop example snapshot (explicit opt-in).
 * Deterministic: no timestamps, paths, randomness or environment reads.
 */
export function defaultFrozenInput() {
  const columns = FROZEN_COLUMNS.map((column, index) => ({
    id: column.id,
    label: column.label,
    order: index,
    frozen: true,
    source: { ...FROZEN_SOURCE },
  }));
  const rows = ROWS.map(([id, groupId, title], index) => ({
    id,
    title,
    group: GROUP_TITLES[groupId],
    groupId,
    order: index + 1,
  }));
  const cells = [];
  for (const [rowId, , , symbols] of ROWS) {
    const marks = [...symbols];
    if (marks.length !== FROZEN_COLUMNS.length) {
      throw new Error(`frozen fixture row ${rowId}: expected ${FROZEN_COLUMNS.length} marks`);
    }
    for (let index = 0; index < FROZEN_COLUMNS.length; index += 1) {
      const column = FROZEN_COLUMNS[index];
      const symbol = marks[index];
      const state = LEGACY_STATE_BY_SYMBOL[symbol];
      if (!state) throw new Error(`frozen fixture row ${rowId}: unknown symbol ${symbol}`);
      cells.push({
        column: column.id,
        row: rowId,
        state,
        basis: "judgment",
        value: symbol,
        role: "all-roles",
        coverage: COLUMN_COVERAGE[column.id],
        address: {
          sourceKind: "published-map",
          sourceId: "arc-loop-harness-map",
          field: `row:${rowId}/col:${column.id}`,
        },
        method: "published-cross-role-evidence-assessment-v1",
      });
    }
  }
  return {
    columns,
    rows,
    cells,
    negatives: FROZEN_NEGATIVES.map((negative) => ({
      ...negative,
      address: { ...negative.address },
    })),
  };
}

export const FROZEN_ROW_COUNT = ROWS.length;
export const FROZEN_CELL_COUNT = ROWS.length * FROZEN_COLUMNS.length;
