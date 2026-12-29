// Deterministic Markdown renderer for an arc-loop-audit.map document.
//
// Headings and metadata are English; row/column labels and output values are
// preserved verbatim, but every input-derived string is escaped so report data
// can never inject uncontrolled Markdown or HTML. No timestamps, randomness,
// filesystem or environment reads.

import { canonicalJson } from "pi-durable-audit/schema";
import { DYNAMIC_SYMBOL_BY_STATE, LEGACY_SYMBOL_BY_STATE } from "./frozen.mjs";
import { metricBoundary } from "./metrics.mjs";

function safeCanonicalJson(value) {
  try {
    return canonicalJson(value);
  } catch {
    return "[invalid-json-value]";
  }
}

const STATE_ORDER = [
  "observed",
  "partial",
  "not-observed",
  "unavailable",
  "unknown",
  "not-applicable",
  "unsupported",
];
const FROZEN_STATE_ORDER = [
  "observed",
  "partial",
  "failed",
  "not-observed",
  "unavailable-or-not-applicable",
  "unknown",
];

function escapeMarkdown(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]+/gu, " ")
    .replace(/&/g, "&amp;")
    .replace(/\\/g, "\\\\")
    .replace(/\|/g, "\\|")
    .replace(/`/g, "\\`")
    .replace(/\*/g, "\\*")
    .replace(/_/g, "\\_")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function truncate(value, max = 200) {
  const text = String(value);
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`;
}

function formatValue(value) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "string") return escapeMarkdown(truncate(value));
  if (typeof value === "number" || typeof value === "boolean") return escapeMarkdown(String(value));
  return escapeMarkdown(truncate(safeCanonicalJson(value)));
}

function formatCoverage(coverage) {
  if (coverage === null || coverage === undefined) return "n/a";
  if (typeof coverage === "string") return escapeMarkdown(truncate(coverage));
  if (typeof coverage === "object" && !Array.isArray(coverage)) {
    if (Object.hasOwn(coverage, "observed") || Object.hasOwn(coverage, "total")) {
      const observed = coverage.observed ?? "?";
      const total = coverage.total ?? "?";
      return `${escapeMarkdown(observed)}/${escapeMarkdown(total)}`;
    }
    return escapeMarkdown(truncate(safeCanonicalJson(coverage)));
  }
  return escapeMarkdown(String(coverage));
}

function formatAddress(address) {
  if (address === null || address === undefined) return "n/a";
  if (typeof address === "string") return escapeMarkdown(truncate(address));
  const parts = [];
  const kind = address.sourceKind ?? address.kind;
  const id = address.sourceId ?? address.id;
  if (kind !== undefined) parts.push(String(kind));
  if (id !== undefined) parts.push(String(id));
  let text = parts.join(":");
  if (address.field !== undefined && address.field !== null) text += `#${address.field}`;
  if (address.threadId !== undefined && address.threadId !== null) text += ` thread=${address.threadId}`;
  if (address.entryId !== undefined && address.entryId !== null) text += ` entry=${address.entryId}`;
  if (address.rowId !== undefined && address.rowId !== null) text += ` row=${address.rowId}`;
  return escapeMarkdown(truncate(text, 240));
}

function formatSource(source) {
  if (source === null || source === undefined) return "n/a";
  if (typeof source === "string") return escapeMarkdown(truncate(source));
  return escapeMarkdown(truncate(safeCanonicalJson(source)));
}

function stateSymbol(column, cell) {
  if (!cell) return "?";
  if (column && column.frozen === true) {
    if (typeof cell.value === "string" && cell.value.length > 0) return escapeMarkdown(cell.value);
    return escapeMarkdown(LEGACY_SYMBOL_BY_STATE[cell.state] ?? "?");
  }
  return escapeMarkdown(DYNAMIC_SYMBOL_BY_STATE[cell.state] ?? "?");
}

function cellKey(columnId, rowId) {
  return `${columnId}\u0000${rowId}`;
}

function table(headers, rows) {
  const lines = [];
  lines.push(`| ${headers.join(" | ")} |`);
  lines.push(`| ${headers.map(() => "---").join(" | ")} |`);
  for (const row of rows) lines.push(`| ${row.join(" | ")} |`);
  return lines;
}

function assertMap(map) {
  if (typeof map !== "object" || map === null || Array.isArray(map)) {
    throw new TypeError("renderMarkdown: map must be an object");
  }
  if (map.schema !== "arc-loop-audit.map" || map.schemaVersion !== 2) {
    throw new TypeError("renderMarkdown: expected arc-loop-audit.map schemaVersion 2");
  }
  if (map.view !== "compact" && map.view !== "full") {
    throw new TypeError("renderMarkdown: map.view must be compact or full");
  }
  for (const key of ["columns", "rows", "cells", "artifacts", "sessions"]) {
    if (!Array.isArray(map[key])) throw new TypeError(`renderMarkdown: map.${key} must be an array`);
  }
}

function renderFullMarkdown(map) {
  assertMap(map);
  const columns = map.columns;
  const rows = map.rows;
  const frozenColumns = columns.filter((column) => column.frozen === true);
  const dynamicColumns = columns.filter((column) => column.frozen !== true);
  const columnById = new Map(columns.map((column) => [column.id, column]));
  const rowById = new Map(rows.map((row) => [row.id, row]));
  const cellByKey = new Map();
  for (const cell of map.cells) cellByKey.set(cellKey(cell.column, cell.row), cell);
  const negatives = Array.isArray(map.negatives) ? map.negatives : [];
  const artifacts = map.artifacts;
  const sessions = map.sessions;

  const lines = [];
  lines.push("# Arc Loop Audit Comparison Map");
  lines.push("");
  lines.push(`- schema: ${escapeMarkdown(map.schema)} v${escapeMarkdown(map.schemaVersion)}`);
  lines.push(`- content sha256: ${escapeMarkdown(map.contentSha256 ?? "n/a")}`);
  lines.push(`- frozen sha256: ${escapeMarkdown(map.frozenSha256 ?? "n/a")}`);
  lines.push(`- dynamic sha256: ${escapeMarkdown(map.dynamicSha256 ?? "n/a")}`);
  const sourceColumn = frozenColumns.find((column) => column.source && column.source.ref);
  if (sourceColumn) {
    lines.push(
      `- frozen source: ${escapeMarkdown(sourceColumn.source.ref)}` +
        (sourceColumn.source.sha256 ? ` (sha256 ${escapeMarkdown(sourceColumn.source.sha256)})` : ""),
    );
  }
  lines.push(
    "- legend: 🟢 observed · 🟡 partial · 🔴 failed (frozen legacy) · ○ not-observed · " +
      "— unavailable-or-not-applicable (frozen legacy, fused in published map) · ? unknown · " +
      "⛔ unavailable · ∅ not-applicable · ⚠ unsupported",
  );
  lines.push("");
  lines.push("## Comparison map");
  lines.push("");
  lines.push(
    `Columns: ${columns.map((column) => escapeMarkdown(column.label)).join(", ")}. ` +
      "Frozen columns and cells (when an explicit frozen map is supplied) are preserved verbatim; " +
      "dynamic columns are appended after them.",
  );
  lines.push("");
  if (columns.length === 0) {
    lines.push("No columns supplied.");
  } else {
    lines.push(`| Capability / command / tool | ${columns.map((column) => escapeMarkdown(column.label)).join(" | ")} |`);
    lines.push(`| ${["---", ...columns.map(() => "---")].join(" | ")} |`);
    let currentGroup = null;
    for (const row of rows) {
      if (row.group && row.group !== currentGroup) {
        currentGroup = row.group;
        lines.push(
          `| **${escapeMarkdown(row.group)}** | ${columns.map((column) => escapeMarkdown(column.label)).join(" | ")} |`,
        );
      }
      const rendered = columns.map((column) => {
        const cell = cellByKey.get(cellKey(column.id, row.id));
        return stateSymbol(columnById.get(column.id), cell);
      });
      lines.push(`| ${escapeMarkdown(row.title)} | ${rendered.join(" | ")} |`);
    }
  }
  lines.push("");
  lines.push(
    "Missing cells are unknown (`?`). Frozen `—` keeps the published fused meaning; new columns distinguish " +
      "unavailable (`⛔`), not-applicable (`∅`) and unsupported (`⚠`).",
  );
  lines.push("");

  lines.push("## Dynamic columns");
  lines.push("");
  if (dynamicColumns.length === 0) {
    lines.push("None supplied.");
  } else {
    for (const column of dynamicColumns) {
      lines.push(`### ${escapeMarkdown(column.label)} (${escapeMarkdown(column.id)})`);
      lines.push("");
      lines.push(`- kind: ${escapeMarkdown(column.kind ?? "session")}`);
      lines.push(`- status: ${escapeMarkdown(column.status ?? "unknown")}`);
      lines.push(`- role: ${escapeMarkdown(column.role ?? "n/a")}`);
      lines.push(`- source: ${formatSource(column.source ?? null)}`);
      lines.push(`- order: ${escapeMarkdown(column.order ?? "n/a")}`);
      lines.push("");
    }
  }

  const suppliedCells = map.cells.filter(
    (cell) => columnById.get(cell.column)?.frozen !== true && cell.synthesized === false,
  );
  lines.push("## Supplied cells and facts");
  lines.push("");
  if (suppliedCells.length === 0) {
    lines.push("No supplied cells or facts; all dynamic-column cells are synthesized unknown/unsupported.");
  } else {
    lines.push(
      ...table(
        ["Column", "Row", "State", "Basis", "Role", "Value", "Coverage", "Boundary", "Address", "Source", "Method"],
        suppliedCells.map((cell) => [
          escapeMarkdown(cell.column),
          escapeMarkdown(cell.row),
          escapeMarkdown(cell.state),
          escapeMarkdown(cell.basis),
          escapeMarkdown(cell.role ?? "n/a"),
          formatValue(cell.value),
          formatCoverage(cell.coverage),
          escapeMarkdown(truncate(cell.boundary ?? metricBoundary(cell.metric), 160)),
          formatAddress(cell.address),
          escapeMarkdown(cell.source ?? "n/a"),
          escapeMarkdown(truncate(cell.method ?? "n/a", 160)),
        ]),
      ),
    );
  }
  lines.push("");

  lines.push("## Artifacts");
  lines.push("");
  lines.push("Project artifacts are a separate evidence section; they are not agent sessions and do not prove command usage.");
  lines.push("");
  if (artifacts.length === 0) {
    lines.push("None supplied.");
  } else {
    lines.push(
      ...table(
        ["Id", "Kind", "State", "Basis", "Role", "Value", "Coverage", "Boundary", "Column", "Row", "Address", "Method"],
        artifacts.map((artifact) => [
          escapeMarkdown(artifact.id),
          escapeMarkdown(artifact.kind),
          escapeMarkdown(artifact.state),
          escapeMarkdown(artifact.basis),
          escapeMarkdown(artifact.role ?? "n/a"),
          formatValue(artifact.value),
          formatCoverage(artifact.coverage),
          escapeMarkdown(truncate(artifact.boundary ?? "n/a", 160)),
          escapeMarkdown(artifact.column ?? "n/a"),
          escapeMarkdown(artifact.row ?? "n/a"),
          formatAddress(artifact.address),
          escapeMarkdown(truncate(artifact.method ?? "n/a", 160)),
        ]),
      ),
    );
  }
  lines.push("");

  lines.push("## Sessions");
  lines.push("");
  lines.push("Agent-session evidence comes only from the single public pi-durable-audit ATIF v2.0 decoder; artifacts never supply it.");
  lines.push("");
  if (sessions.length === 0) {
    lines.push("None supplied.");
  } else {
    lines.push(
      ...table(
        [
          "Column",
          "Row id",
          "Label",
          "Role",
          "Status",
          "Source",
          "Audit sha256",
          "Threads",
          "Metrics",
          "Phases",
          "Tasks",
          "Issues",
        ],
        sessions.map((session) => [
          escapeMarkdown(session.column),
          escapeMarkdown(session.rowId),
          escapeMarkdown(session.label),
          escapeMarkdown(session.role ?? "n/a"),
          escapeMarkdown(session.status),
          formatSource(session.source ?? null),
          escapeMarkdown(session.auditSha256 ?? "n/a"),
          escapeMarkdown(session.threadCount ?? 0),
          escapeMarkdown(session.metricCount ?? 0),
          escapeMarkdown(session.phaseCount ?? 0),
          escapeMarkdown(session.taskCount ?? 0),
          escapeMarkdown(
            Array.isArray(session.issues) && session.issues.length > 0
              ? session.issues.map((issue) => issue.code ?? "issue").join(", ")
              : "none",
          ),
        ]),
      ),
    );
  }
  lines.push("");

  lines.push("## Unknown, not-applicable and unsupported");
  lines.push("");
  const frozenCounts = new Map(FROZEN_STATE_ORDER.map((state) => [state, 0]));
  for (const cell of map.cells) {
    if (columnById.get(cell.column)?.frozen === true) {
      frozenCounts.set(cell.state, (frozenCounts.get(cell.state) ?? 0) + 1);
    }
  }
  lines.push(
    `- Frozen cells by state: ${FROZEN_STATE_ORDER.map((state) => `${state}=${frozenCounts.get(state) ?? 0}`).join(", ")}.`,
  );
  lines.push(
    "- Synthesized cells carry value null and never imply zero or success; unsupported cells come from an " +
      "unsupported audit status or an explicitly unsupported state.",
  );
  for (const column of dynamicColumns) {
    const columnCells = map.cells.filter((cell) => cell.column === column.id);
    const counts = new Map(STATE_ORDER.map((state) => [state, 0]));
    const rowLists = new Map(STATE_ORDER.map((state) => [state, []]));
    for (const cell of columnCells) {
      counts.set(cell.state, (counts.get(cell.state) ?? 0) + 1);
      rowLists.get(cell.state)?.push(cell.row);
    }
    lines.push(
      `- ${escapeMarkdown(column.id)}: ` +
        STATE_ORDER.map((state) => `${state}=${counts.get(state) ?? 0}`).join(", "),
    );
    const flagged = STATE_ORDER.filter((state) => state !== "observed" && state !== "partial");
    for (const state of flagged) {
      const list = rowLists.get(state) ?? [];
      if (list.length > 0) {
        lines.push(`  - ${state} rows: ${list.map((rowId) => escapeMarkdown(rowId)).join(", ")}`);
      }
    }
  }
  if (dynamicColumns.length === 0) lines.push("- No dynamic columns supplied.");
  lines.push("");

  lines.push("## Legacy negatives and boundaries");
  lines.push("");
  if (negatives.length === 0) {
    lines.push("No frozen negatives supplied.");
  } else {
    for (const negative of negatives) {
      const flags = [];
      if (negative.column !== undefined) flags.push(`column ${negative.column}`);
      if (negative.kind !== undefined) flags.push(String(negative.kind));
      lines.push(
        `- **${escapeMarkdown(negative.id)}**` +
          (flags.length > 0 ? ` (${escapeMarkdown(flags.join(", "))})` : "") +
          `: ${escapeMarkdown(negative.text)}`,
      );
    }
  }
  lines.push("");
  lines.push("Boundaries:");
  lines.push("");
  lines.push("- Missing or unsupplied evidence stays unknown or unsupported; it is never zero or success.");
  lines.push(
    "- unknown, not-applicable, unsupported, unavailable and not-observed are distinct states; frozen `—` is " +
      "the published map's legacy fused unavailable-or-not-applicable state.",
  );
  lines.push(
    "- Artifacts are project records, not execution evidence; artifact text never proves command/tool usage " +
      "and never supplies numeric session facts.",
  );
  lines.push(
    "- Cost fields are catalog estimates, not payment; provider-reported cost is distinct from payment and " +
      "is not inferred here.",
  );
  lines.push(
    "- wait is a gap inside the measured boundary, not confirmed human waiting; shell segments are heuristic, " +
      "not command counts; one tool pair is not one command.",
  );
  lines.push("- Adding a session column does not change frozen columns, cells, negatives or frozenSha256.");
  lines.push(
    "- ATIF validation and session metrics/phases come from the single public pi-durable-audit decoder; " +
      "the report does not recompute entries, tokens, pairs, cost, tasks, ledger or phases.",
  );
  lines.push("- No causal, equivalence or ROI claim is made from co-occurrence, one pair or neighboring timestamps.");
  lines.push("");
  const overlays = Array.isArray(map.overlays) ? map.overlays : [];
  if (overlays.length > 0) {
    lines.push(...overlaySectionLines(overlays));
    lines.push("");
  }
  return lines.join("\n");
}

function formatCompactValue(value) {
  if (typeof value === "string") return escapeMarkdown(truncate(value, 60));
  if (typeof value === "number" || typeof value === "boolean") return escapeMarkdown(String(value));
  return escapeMarkdown(truncate(safeCanonicalJson(value), 60));
}

function compactCellText(cell, column) {
  if (!cell) return "·";
  if (column && column.frozen === true && cell.kind === undefined) {
    if (typeof cell.value === "string" && cell.value.length > 0) return escapeMarkdown(cell.value);
    return escapeMarkdown(LEGACY_SYMBOL_BY_STATE[cell.state] ?? "?");
  }
  if (cell.kind === "group") {
    const stateEntries = cell.states && typeof cell.states === "object"
      ? Object.entries(cell.states)
      : [];
    const parts = stateEntries
      .filter(([, count]) => count > 0)
      .map(([state, count]) => `${escapeMarkdown(DYNAMIC_SYMBOL_BY_STATE[state] ?? state)}${escapeMarkdown(count)}`)
      .join(" ");
    return `×${escapeMarkdown(cell.factCount)}${parts.length > 0 ? ` ${parts}` : ""}`;
  }
  const symbol = escapeMarkdown(DYNAMIC_SYMBOL_BY_STATE[cell.state] ?? "?");
  if (cell.value === null || cell.value === undefined) return symbol;
  return `${symbol} ${formatCompactValue(cell.value)}`;
}

function artifactsSectionLines(artifacts) {
  const lines = ["## Artifacts", ""];
  lines.push("Project artifacts are a separate evidence section; they are not agent sessions and do not prove command usage.");
  lines.push("");
  if (artifacts.length === 0) {
    lines.push("None supplied.");
    return lines;
  }
  lines.push(
    ...table(
      ["Id", "Kind", "State", "Basis", "Role", "Value", "Coverage", "Boundary", "Column", "Row", "Address", "Method"],
      artifacts.map((artifact) => [
        escapeMarkdown(artifact.id),
        escapeMarkdown(artifact.kind),
        escapeMarkdown(artifact.state),
        escapeMarkdown(artifact.basis),
        escapeMarkdown(artifact.role ?? "n/a"),
        formatValue(artifact.value),
        formatCoverage(artifact.coverage),
        escapeMarkdown(truncate(artifact.boundary ?? "n/a", 160)),
        escapeMarkdown(artifact.column ?? "n/a"),
        escapeMarkdown(artifact.row ?? "n/a"),
        formatAddress(artifact.address),
        escapeMarkdown(truncate(artifact.method ?? "n/a", 160)),
      ]),
    ),
  );
  return lines;
}

function sessionsSectionLines(sessions) {
  const lines = ["## Sessions", ""];
  lines.push("Agent-session evidence comes only from the single public pi-durable-audit ATIF v2.0 decoder; artifacts never supply it.");
  lines.push("");
  if (sessions.length === 0) {
    lines.push("None supplied.");
    return lines;
  }
  lines.push(
    ...table(
      ["Column", "Row id", "Label", "Role", "Status", "Source", "Audit sha256", "Threads", "Metrics", "Phases", "Tasks", "Issues"],
      sessions.map((session) => [
        escapeMarkdown(session.column),
        escapeMarkdown(session.rowId),
        escapeMarkdown(session.label),
        escapeMarkdown(session.role ?? "n/a"),
        escapeMarkdown(session.status),
        formatSource(session.source ?? null),
        escapeMarkdown(session.auditSha256 ?? "n/a"),
        escapeMarkdown(session.threadCount ?? 0),
        escapeMarkdown(session.metricCount ?? 0),
        escapeMarkdown(session.phaseCount ?? 0),
        escapeMarkdown(session.taskCount ?? 0),
        escapeMarkdown(
          Array.isArray(session.issues) && session.issues.length > 0
            ? session.issues.map((issue) => issue.code ?? "issue").join(", ")
            : "none",
        ),
      ]),
    ),
  );
  const chains = sessions.filter((session) => session.mode === "paged-chain");
  if (chains.length > 0) {
    lines.push("");
    lines.push(
      "Paged chains are composed once by the producer native composePagedAudit API; pages are not separate columns and page facts are never summed.",
    );
    for (const session of chains) {
      lines.push(
        `- ${escapeMarkdown(session.column)}: ${escapeMarkdown(session.pageCount ?? 0)} producer-paged pages; ` +
          `sourceId=${escapeMarkdown(session.paging?.sourceId ?? "n/a")}; ` +
          `complete=${escapeMarkdown(session.paging?.complete === true)}; ` +
          `ledgerPolicy=${escapeMarkdown(session.paging?.ledgerPolicy ?? "n/a")}`,
      );
    }
  }
  return lines;
}

function negativesSectionLines(negatives) {
  const lines = ["## Legacy negatives", ""];
  if (negatives.length === 0) {
    lines.push("No frozen negatives supplied.");
    return lines;
  }
  for (const negative of negatives) {
    const flags = [];
    if (negative.column !== undefined) flags.push(`column ${negative.column}`);
    if (negative.kind !== undefined) flags.push(String(negative.kind));
    lines.push(
      `- **${escapeMarkdown(negative.id)}**` +
        (flags.length > 0 ? ` (${escapeMarkdown(flags.join(", "))})` : "") +
        `: ${escapeMarkdown(negative.text)}`,
    );
  }
  return lines;
}

function overlayTargetText(target) {
  if (!target) return "n/a";
  if (target.kind === "column-coverage") {
    return `column-coverage ${escapeMarkdown(target.column)} field ${escapeMarkdown(target.field)}`;
  }
  if (target.kind === "negative") return `negative ${escapeMarkdown(target.id)}`;
  if (target.kind === "frozen-cell") {
    return `frozen-cell ${escapeMarkdown(target.column)}/${escapeMarkdown(target.row)}`;
  }
  return escapeMarkdown(target.kind ?? "n/a");
}

function sourceRefText(ref) {
  const parts = [`${escapeMarkdown(ref.repo)}@${escapeMarkdown(ref.ref)}`];
  if (ref.path !== undefined) parts.push(escapeMarkdown(ref.path));
  if (ref.section !== undefined) parts.push(`section ${escapeMarkdown(ref.section)}`);
  if (ref.lines !== undefined) parts.push(`lines ${escapeMarkdown(ref.lines)}`);
  if (ref.sha256 !== undefined) parts.push(`sha256 ${escapeMarkdown(ref.sha256)}`);
  return parts.join(" ");
}

function overlaySectionLines(overlays) {
  const lines = ["## Overlays", ""];
  if (overlays.length === 0) {
    lines.push("None supplied.");
    return lines;
  }
  for (const overlay of overlays) {
    lines.push(`### ${escapeMarkdown(overlay.id)}`);
    lines.push("");
    if (overlay.base && typeof overlay.base === "object") {
      lines.push(`- base: ${escapeMarkdown(truncate(safeCanonicalJson(overlay.base), 240))}`);
    }
    for (const entry of overlay.entries) {
      lines.push(`- **${escapeMarkdown(entry.id)}** target: ${overlayTargetText(entry.target)}; basis: ${escapeMarkdown(entry.basis)}`);
      lines.push(`  - original: ${escapeMarkdown(truncate(entry.original, 600))}`);
      lines.push(`  - correction: ${escapeMarkdown(truncate(entry.correction, 900))}`);
      if (entry.limits !== undefined) lines.push(`  - limits: ${escapeMarkdown(truncate(entry.limits, 600))}`);
      for (const ref of entry.sourceRefs) lines.push(`  - source: ${sourceRefText(ref)}`);
    }
    lines.push("");
  }
  return lines;
}

function summaryLines(summary) {
  if (!summary || typeof summary !== "object") return ["- summary: n/a"];
  const lines = [];
  lines.push(
    `- columns: total=${summary.columns.total}, frozen=${summary.columns.frozen}, dynamic=${summary.columns.dynamic}`,
  );
  lines.push(
    `- rows: total=${summary.rows.total}, frozen=${summary.rows.frozen}, metric=${summary.rows.metric}, ` +
      `phase=${summary.rows.phase}, task=${summary.rows.task}, ledger=${summary.rows.ledger}`,
  );
  lines.push(
    `- cells: total=${summary.cells.total}, present=${summary.cells.present}, primary=${summary.cells.primary}, ` +
      `grouped=${summary.cells.grouped}, synthesized=${summary.cells.synthesized}, missing=${summary.cells.missing}`,
  );
  const kinds = Object.entries(summary.facts.byKind)
    .map(([kind, count]) => `${kind}=${count}`)
    .join(", ");
  lines.push(`- primary facts: total=${summary.facts.total}${kinds.length > 0 ? ` (${kinds})` : ""}`);
  const states = Object.entries(summary.facts.states)
    .map(([state, count]) => `${state}=${count}`)
    .join(", ");
  lines.push(`- primary fact states: ${states}`);
  lines.push(
    `- negatives=${summary.negatives}, artifacts=${summary.artifacts}, sessions=${summary.sessions}, overlays=${summary.overlays}`,
  );
  return lines;
}

function renderCompactMarkdown(map) {
  assertMap(map);
  const columns = map.columns;
  const rows = map.rows;
  const columnById = new Map(columns.map((column) => [column.id, column]));
  const cellByKey = new Map();
  for (const cell of map.cells) cellByKey.set(cellKey(cell.column, cell.row), cell);
  const lines = [];
  lines.push("# Arc Loop Audit Compact Comparison Map");
  lines.push("");
  lines.push(`- schema: ${escapeMarkdown(map.schema)} v${escapeMarkdown(map.schemaVersion)}`);
  lines.push(`- view: ${escapeMarkdown(map.view)}`);
  lines.push(`- content sha256: ${escapeMarkdown(map.contentSha256 ?? "n/a")}`);
  lines.push(`- frozen sha256: ${escapeMarkdown(map.frozenSha256 ?? "n/a")}`);
  lines.push(`- dynamic sha256: ${escapeMarkdown(map.dynamicSha256 ?? "n/a")}`);
  lines.push(`- details sha256: ${escapeMarkdown(map.detailsSha256 ?? "n/a")}`);
  lines.push(`- overlay sha256: ${escapeMarkdown(map.overlaySha256 ?? "n/a")}`);
  const sourceColumn = columns.find((column) => column.frozen === true && column.source && column.source.ref);
  if (sourceColumn) {
    lines.push(
      `- frozen source: ${escapeMarkdown(sourceColumn.source.ref)}` +
        (sourceColumn.source.sha256 ? ` (sha256 ${escapeMarkdown(sourceColumn.source.sha256)})` : ""),
    );
  }
  lines.push(
    "- legend: 🟢 observed · 🟡 partial · 🔴 failed (frozen legacy) · ○ not-observed · " +
      "— unavailable-or-not-applicable (frozen legacy, fused in published map) · ? explicit unknown primary fact · " +
      "⛔ unavailable · ∅ not-applicable · ⚠ unsupported · · not recorded (no primary fact in this axis/column)",
  );
  lines.push("");
  lines.push("## Coverage summary");
  lines.push("");
  lines.push(...summaryLines(map.summary));
  lines.push("");
  lines.push("## Compact axes");
  lines.push("");
  if (columns.length === 0) {
    lines.push("No columns supplied.");
  } else {
    lines.push(`| Comparable axis / item | ${columns.map((column) => escapeMarkdown(column.label)).join(" | ")} |`);
    lines.push(`| ${["---", ...columns.map(() => "---")].join(" | ")} |`);
    let currentGroup = null;
    for (const row of rows) {
      if (row.group && row.group !== currentGroup) {
        currentGroup = row.group;
        lines.push(
          `| **${escapeMarkdown(row.group)}** | ${columns.map((column) => escapeMarkdown(column.label)).join(" | ")} |`,
        );
      }
      const rendered = columns.map((column) => {
        const cell = cellByKey.get(cellKey(column.id, row.id));
        return compactCellText(cell, columnById.get(column.id));
      });
      lines.push(`| ${escapeMarkdown(row.title)} | ${rendered.join(" | ")} |`);
    }
  }
  lines.push("");
  lines.push(
    "`·` means no primary fact was recorded for this axis/column; it is distinct from an explicit primary " +
      "`?` unknown (value null). Compact cells show a single primary fact's state and short value, or grouped " +
      "counts of primary facts by state (`×N`); group cells carry no composite value, state or score.",
  );
  lines.push("");
  lines.push("## Axis coverage");
  lines.push("");
  if (rows.length === 0) {
    lines.push("No axes supplied.");
  } else {
    lines.push(
      ...table(
        ["Axis", "Group", "Columns with facts", "Total columns", "Primary facts"],
        rows.map((row) => [
          escapeMarkdown(row.title),
          escapeMarkdown(row.group ?? "n/a"),
          escapeMarkdown(row.coverage?.columnsWithFacts ?? 0),
          escapeMarkdown(row.coverage?.totalColumns ?? columns.length),
          escapeMarkdown(row.coverage?.factCount ?? 0),
        ]),
      ),
    );
  }
  lines.push("");
  lines.push("## Details");
  lines.push("");
  lines.push(
    `Primary facts and negatives are separated from this compact summary (${map.details?.facts?.length ?? 0} primary facts). ` +
      "Use `renderDetailsMarkdown(map, filters)` or read `map.details`; detail IDs have the form " +
      "`d:<columnLength>:<column>:<rowLength>:<sourceRowId>`.",
  );
  lines.push("");
  lines.push(...overlaySectionLines(Array.isArray(map.overlays) ? map.overlays : []));
  lines.push("");
  lines.push(...artifactsSectionLines(map.artifacts));
  lines.push("");
  lines.push(...sessionsSectionLines(map.sessions));
  lines.push("");
  lines.push(...negativesSectionLines(Array.isArray(map.negatives) ? map.negatives : []));
  lines.push("");
  lines.push("## Boundaries");
  lines.push("");
  lines.push("- No composite score; descriptive counts, producer coverage and primary states only.");
  lines.push("- Missing/not recorded (`·`) is distinct from explicit unknown (`?`, value null) and not-applicable (`∅`).");
  lines.push("- Unknown is never zero; explicit null/unknown values stay visible and null.");
  lines.push("- ATIF validation and session metrics/phases come only from the public pi-durable-audit decoder; no analytics recomputation.");
  lines.push("- Artifacts are project records, not execution evidence; cost is catalog estimate, not payment.");
  lines.push("- Original frozen map/assessment is immutable; overlays are a separate explicit source-addressed layer.");
  lines.push("- Details/drill-down is separate from this compact summary; every primary fact keeps its exact address.");
  lines.push("");
  return lines.join("\n");
}

function validateDetailsOptions(options) {
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("renderDetailsMarkdown: options must be an object");
  }
  const allowed = ["column", "axis", "kind", "state", "detailId"];
  for (const key of Object.keys(options)) {
    if (!allowed.includes(key)) throw new TypeError(`renderDetailsMarkdown: unexpected option ${key}`);
    if (options[key] !== undefined && typeof options[key] !== "string") {
      throw new TypeError(`renderDetailsMarkdown: option ${key} must be a string`);
    }
  }
  return options;
}

export function renderDetailsMarkdown(map, options = {}) {
  assertMap(map);
  if (typeof map.details !== "object" || map.details === null || !Array.isArray(map.details.facts)) {
    throw new TypeError("renderDetailsMarkdown: map.details.facts must be an array");
  }
  const filters = validateDetailsOptions(options);
  const facts = map.details.facts.filter(
    (fact) =>
      (filters.column === undefined || fact.column === filters.column) &&
      (filters.axis === undefined || fact.axisId === filters.axis) &&
      (filters.kind === undefined || fact.producerFactKind === filters.kind) &&
      (filters.state === undefined || fact.state === filters.state) &&
      (filters.detailId === undefined || fact.detailId === filters.detailId),
  );
  const lines = [];
  lines.push("# Arc Loop Audit Details Drill-Down");
  lines.push("");
  lines.push(`- schema: ${escapeMarkdown(map.schema)} v${escapeMarkdown(map.schemaVersion)}`);
  lines.push(`- view: ${escapeMarkdown(map.view)}`);
  lines.push(`- content sha256: ${escapeMarkdown(map.contentSha256 ?? "n/a")}`);
  lines.push(`- frozen sha256: ${escapeMarkdown(map.frozenSha256 ?? "n/a")}`);
  lines.push(`- details sha256: ${escapeMarkdown(map.detailsSha256 ?? "n/a")}`);
  lines.push(`- overlay sha256: ${escapeMarkdown(map.overlaySha256 ?? "n/a")}`);
  const activeFilters = Object.entries(filters)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key}=${escapeMarkdown(value)}`);
  lines.push(`- filters: ${activeFilters.length > 0 ? activeFilters.join(", ") : "none"}`);
  lines.push(`- matched facts: ${facts.length} of ${map.details.facts.length}`);
  lines.push("");
  lines.push("## Primary facts");
  lines.push("");
  if (facts.length === 0) {
    lines.push("No primary facts matched the filters.");
  } else {
    lines.push(
      ...table(
        [
          "Detail ID",
          "Column",
          "Axis",
          "Source row",
          "Producer kind",
          "State",
          "Basis",
          "Role",
          "Value",
          "Coverage",
          "Boundary",
          "Address",
          "Method",
          "Source",
        ],
        facts.map((fact) => [
          escapeMarkdown(fact.detailId),
          escapeMarkdown(fact.column),
          escapeMarkdown(fact.axisId),
          escapeMarkdown(fact.sourceRowId),
          escapeMarkdown(fact.producerFactKind),
          escapeMarkdown(fact.state),
          escapeMarkdown(fact.basis),
          escapeMarkdown(fact.role ?? "n/a"),
          formatValue(fact.value),
          formatCoverage(fact.coverage),
          escapeMarkdown(truncate(fact.boundary ?? "n/a", 160)),
          formatAddress(fact.address),
          escapeMarkdown(truncate(fact.method ?? "n/a", 160)),
          escapeMarkdown(fact.source ?? "n/a"),
        ]),
      ),
    );
  }
  lines.push("");
  const negatives = Array.isArray(map.details.negatives)
    ? map.details.negatives
    : Array.isArray(map.negatives)
      ? map.negatives
      : [];
  lines.push(...negativesSectionLines(negatives));
  lines.push("");
  lines.push(...artifactsSectionLines(Array.isArray(map.details.artifacts) ? map.details.artifacts : map.artifacts));
  lines.push("");
  lines.push(...sessionsSectionLines(Array.isArray(map.details.sessions) ? map.details.sessions : map.sessions));
  lines.push("");
  lines.push(...overlaySectionLines(Array.isArray(map.overlays) ? map.overlays : []));
  lines.push("");
  lines.push("## Boundaries");
  lines.push("");
  lines.push("- Every primary fact and negative is reachable here with its exact detail ID, source row and address.");
  lines.push("- Unknown stays null/unknown and is never converted to zero; missing is not recorded.");
  lines.push("- Overlay corrections are separate source-addressed annotations; original frozen data remains immutable.");
  lines.push("");
  return lines.join("\n");
}

export function renderMarkdown(map, options = {}) {
  assertMap(map);
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("renderMarkdown: options must be an object");
  }
  for (const key of Object.keys(options)) {
    if (key !== "view") throw new TypeError("renderMarkdown: unexpected option");
  }
  if (options.view !== undefined && options.view !== map.view) {
    throw new TypeError("renderMarkdown: view option must match map.view");
  }
  return map.view === "full" ? renderFullMarkdown(map) : renderCompactMarkdown(map);
}
