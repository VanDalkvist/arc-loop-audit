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
  if (map.schema !== "arc-loop-audit.map" || map.schemaVersion !== 1) {
    throw new TypeError("renderMarkdown: expected arc-loop-audit.map schemaVersion 1");
  }
  for (const key of ["columns", "rows", "cells", "artifacts", "sessions"]) {
    if (!Array.isArray(map[key])) throw new TypeError(`renderMarkdown: map.${key} must be an array`);
  }
}

export function renderMarkdown(map) {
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
  lines.push("Agent-session evidence comes only from the public pi-durable-audit ATIF v2.0 decoder; artifacts never supply it.");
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
  return lines.join("\n");
}
