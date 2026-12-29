import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  decodeAtifAuditDocument,
} from "pi-durable-audit/schema";
import {
  buildComparisonMap,
  renderMarkdown,
  renderDetailsMarkdown,
  renderReport,
  defaultHistoricalOverlay,
  HISTORICAL_OVERLAY_SOURCE,
  OVERLAY_SCHEMA,
  canonicalJson,
  sha256Hex,
  defaultFrozenInput,
  emptyFrozenInput,
  SCHEMA,
  STATE,
  BASIS,
  ReportInputError,
} from "./index.mjs";
import {
  positiveAtifRecords,
  positiveAtifNdjson,
  negativeAtifNdjson,
  NEGATIVE_ATIF_CANARY,
  positiveWithContentCanaryNdjson,
  positiveAtifRecordsWithNullReasoning,
  positiveAtifRecordsWithRepeatedAxes,
  positiveAtifRecordsWithManyTasks,
  positiveAtifRecordsWithPaging,
  positivePagingContinuation,
  positivePagedChainPages,
} from "./fixtures/atif.mjs";

const FROZEN_SHA256 =
  "d76d3122e2f83a40ec768a0787e4734b36ffd4665fe4a934275004b91dd1142c";
const BASE_CONTENT_SHA256 =
  "e0bef05a3391889c5cb4ad788b69f57148f64ed9d59fb170e6873a9076bebb11";
const EMPTY_FROZEN_SHA256 =
  "f17180ae132c1830dc69690527a38c4a975fc0c033ad44f6de017db0f0cc61e3";
const EMPTY_CONTENT_SHA256 =
  "60dd5d86938cb24a2236e92bf7ad1a2aa2d517dd6747a7e469780ba20d0d8029";
const EMPTY_OVERLAY_SHA256 =
  "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945";
const NS = ATIF_AUDIT_EXTENSION_NAMESPACE;

function installedProducerVersion() {
  try {
    const resolved = import.meta.resolve("pi-durable-audit/schema");
    const packageJson = JSON.parse(
      readFileSync(new URL("../../package.json", resolved), "utf8"),
    );
    return String(packageJson.version ?? "0.0.0");
  } catch {
    return "0.0.0";
  }
}

function versionAtLeast(version, minimum) {
  const actual = version.split(".").map((part) => Number.parseInt(part, 10));
  for (let index = 0; index < minimum.length; index += 1) {
    const left = Number.isFinite(actual[index]) ? actual[index] : 0;
    if (left > minimum[index]) return true;
    if (left < minimum[index]) return false;
  }
  return true;
}

const PAGING_DECODER_AVAILABLE = versionAtLeast(installedProducerVersion(), [0, 3, 0]);
const reportRequire = createRequire(import.meta.url);
let HAS_COMPOSE_API = false;
try {
  const loaded = reportRequire("pi-durable-audit/compose");
  HAS_COMPOSE_API =
    typeof loaded?.composePagedAudit === "function" ||
    typeof loaded?.default?.composePagedAudit === "function";
} catch {
  HAS_COMPOSE_API = false;
}

function pagedPageExt(pageRecords, kind) {
  if (kind === "meta") return pageRecords[0].meta.extensions[NS];
  return pageRecords[1].trajectory.extensions[NS];
}

function clonePagedChain(options) {
  return structuredClone(positivePagedChainPages(options));
}

function mutatePagedChain(mutator) {
  const pages = clonePagedChain();
  mutator(pages);
  return pages;
}

function detailIdFor(column, row) {
  return `d:${column.length}:${column}:${row.length}:${row}`;
}

function baseInput() {
  return {
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
    frozen: defaultFrozenInput(),
  };
}

function portableInput(session = { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifNdjson() }) {
  return {
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
    sessions: [session],
  };
}

function expectCode(fn, code) {
  assert.throws(fn, (error) => {
    assert.ok(error instanceof ReportInputError, `expected ReportInputError, got ${error}`);
    assert.equal(error.code, code);
    return true;
  });
}

function cellOf(map, column, row) {
  const detailId = detailIdFor(column, row);
  return map.cells.find(
    (cell) =>
      cell.column === column &&
      (cell.row === row ||
        cell.sourceRowId === row ||
        (cell.kind === "group" && Array.isArray(cell.detailIds) && cell.detailIds.includes(detailId))),
  );
}

function detailOf(map, column, row) {
  return map.details.facts.find((fact) => fact.column === column && fact.sourceRowId === row);
}

function mutatePositive(mutator) {
  const records = positiveAtifRecords();
  const metaExt = records[0].meta.extensions[NS];
  const threadExt = records[1].trajectory.extensions[NS];
  mutator({ records, metaExt, threadExt });
  return records;
}

function encodeNested(value, passes) {
  let out = value;
  for (let pass = 0; pass < passes; pass += 1) {
    out = [...out]
      .map((ch) =>
        /[A-Za-z0-9]/u.test(ch)
          ? ch
          : "%" + ch.charCodeAt(0).toString(16).padStart(2, "0").toUpperCase(),
      )
      .join("");
  }
  return out;
}

function metricFixture(overrides = {}) {
  return {
    id: "thread:thread-1:state.probe",
    scope: { type: "thread", threadId: "thread-1" },
    metric: "state.probe",
    state: "not-applicable",
    basis: "derived",
    value: null,
    coverage: null,
    address: {
      sourceKind: "audit-document",
      sourceId: "thread-1",
      threadId: "thread-1",
      phaseId: null,
      entryId: null,
      field: "entries",
    },
    method: "probe-v1",
    ...overrides,
  };
}

test("empty frozen base default compact; published example explicit opt-in with stable hashes", () => {
  const empty = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
  });
  assert.equal(empty.schema, "arc-loop-audit.map");
  assert.equal(empty.schemaVersion, 2);
  assert.equal(empty.view, "compact");
  assert.deepEqual(empty.columns, []);
  assert.deepEqual(empty.rows, []);
  assert.deepEqual(empty.cells, []);
  assert.deepEqual(empty.overlays, []);
  assert.deepEqual(empty.negatives, []);
  assert.equal(empty.details.facts.length, 0);
  assert.equal(empty.frozenSha256, EMPTY_FROZEN_SHA256);
  assert.equal(empty.frozenSha256, sha256Hex(canonicalJson(emptyFrozenInput())));
  assert.equal(empty.contentSha256, EMPTY_CONTENT_SHA256);
  assert.equal(empty.overlaySha256, EMPTY_OVERLAY_SHA256);
  assert.equal(empty.summary.view, "compact");
  assert.ok(renderMarkdown(empty).includes("No columns supplied"));

  const input = baseInput();
  const map = buildComparisonMap(input);
  assert.deepEqual(
    map.columns.map((column) => column.label),
    ["39", "40", "41", "43", "47", "44", "49", "48", "Аудит"],
  );
  assert.equal(map.columns.length, 9);
  assert.equal(map.rows.length, 46);
  assert.equal(map.cells.length, 414);
  assert.equal(map.details.facts.length, 414);
  assert.equal(map.negatives.length, 11);
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.equal(map.schemaVersion, 2);
  assert.equal(map.view, "compact");
  assert.equal(map.frozenSha256, FROZEN_SHA256);
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson(input.frozen)));
  assert.equal(map.contentSha256, BASE_CONTENT_SHA256);
  assert.equal(canonicalJson(buildComparisonMap(baseInput())), canonicalJson(map));
  assert.deepEqual(map.cells, input.frozen.cells);
  for (let index = 0; index < input.frozen.rows.length; index += 1) {
    const sourceRow = input.frozen.rows[index];
    const row = map.rows[index];
    assert.equal(row.id, sourceRow.id);
    assert.equal(row.title, sourceRow.title);
    assert.equal(row.group, sourceRow.group);
    assert.equal(row.order, sourceRow.order);
    assert.equal(row.axis.kind, "frozen");
  }
  for (const row of map.rows) {
    assert.equal(row.coverage.columnsWithFacts, 9);
    assert.equal(row.coverage.totalColumns, 9);
    assert.equal(row.coverage.factCount, 9);
  }

  const observed = cellOf(map, "44", "agent.orients");
  assert.equal(observed.state, "observed");
  assert.equal(observed.value, "🟢");
  assert.equal(observed.address.sourceKind, "published-map");
  assert.equal(cellOf(map, "48", "agent.publishes-assignment").state, "failed");
  assert.equal(cellOf(map, "39", "agent.receives-experience").state, "unknown");
  assert.equal(cellOf(map, "39", "command.history").state, "unavailable-or-not-applicable");
  for (const cell of map.cells) {
    assert.ok(cell.address && cell.basis && cell.state && cell.coverage && cell.role);
  }
  const negativeTexts = map.negatives.map((negative) => negative.text).join("\n");
  assert.match(negativeTexts, /Исходное назначение удалено/);
  assert.match(negativeTexts, /compare без review/);
  assert.match(negativeTexts, /606\.112→264\.260/);
  assert.match(negativeTexts, /Не найдено ≠ было включено/);

  const markdown = renderMarkdown(map);
  assert.match(markdown, /^# Arc Loop Audit Compact Comparison Map/m);
  assert.match(markdown, /## Compact axes/);
  assert.match(markdown, /## Coverage summary/);
  assert.match(markdown, /## Axis coverage/);
  assert.match(markdown, /## Details/);
  assert.match(markdown, /## Boundaries/);
  assert.ok(markdown.includes(FROZEN_SHA256));
  assert.ok(markdown.includes("| Ориентируется в задаче | 🟡 | 🟢 | 🟡 |"));
});

test("ATIF v2.0 session column consumes producer facts/phases/tasks/ledger without recomputing analytics", () => {
  const map = buildComparisonMap(portableInput());
  assert.equal(map.frozenSha256, EMPTY_FROZEN_SHA256);
  assert.equal(map.schemaVersion, 2);
  assert.equal(map.view, "compact");
  assert.deepEqual(map.columns.map((column) => column.id), ["session:52"]);
  assert.equal(map.columns[0].frozen, false);
  assert.equal(map.columns[0].kind, "session");
  assert.equal(map.columns[0].status, "ok");
  assert.equal(map.columns[0].source.kind, "atif");
  assert.equal(map.columns[0].source.sha256.length, 64);

  assert.equal(map.rows.length, 15);
  assert.equal(map.cells.length, 15);
  assert.equal(map.details.facts.length, 15);
  assert.equal(map.summary.rows.metric, 12);
  assert.equal(map.summary.rows.phase, 1);
  assert.equal(map.summary.rows.task, 1);
  assert.equal(map.summary.rows.ledger, 1);
  assert.equal(map.summary.cells.missing, 0);
  assert.equal(map.summary.cells.synthesized, 0);
  assert.ok(map.rows.every((row) => row.axis && row.coverage));
  assert.ok(map.details.facts.every((fact) => fact.detailId && fact.axisId && fact.address));
  assert.ok(
    map.details.facts.every((fact) =>
      fact.detailId.startsWith(`d:${fact.column.length}:${fact.column}:`),
    ),
  );

  const tokens = cellOf(map, "session:52", "fact:tokens.totalTokens");
  assert.equal(tokens.kind, "fact");
  assert.equal(tokens.synthesized, false);
  assert.equal(tokens.state, "observed");
  assert.equal(tokens.basis, "derived");
  assert.equal(tokens.value, 735);
  assert.deepEqual(tokens.coverage, { observed: 2, total: 2 });
  assert.equal(tokens.role, "worker");
  assert.equal(tokens.source, "session");
  assert.equal(tokens.address.sourceKind, "audit-document");
  assert.equal(tokens.address.rowId, "fact:tokens.totalTokens");
  assert.equal(tokens.sourceRowId, "fact:tokens.totalTokens");
  assert.equal(tokens.detailId, detailIdFor("session:52", "fact:tokens.totalTokens"));
  assert.equal(tokens.method, "sum-stored-usage-v1");
  assert.match(tokens.boundary, /input\+output\+cacheRead\+cacheWrite/);
  assert.equal(detailOf(map, "session:52", "fact:tokens.totalTokens").value, 735);

  assert.equal(cellOf(map, "session:52", "fact:toolPairs.matched").value, 3);
  assert.equal(cellOf(map, "session:52", "fact:entries.total").value, 3);
  assert.equal(cellOf(map, "session:52", "fact:cost.total").value, 0.75);
  assert.match(cellOf(map, "session:52", "fact:cost.total").boundary, /catalog estimate, not payment/);
  const payment = cellOf(map, "session:52", "fact:cost.payment");
  assert.equal(payment.state, "unknown");
  assert.equal(payment.value, null);
  assert.match(payment.boundary, /payment is not derived/);
  assert.equal(cellOf(map, "session:52", "fact:cost.provenance").value, "catalog-estimate");

  const phase = cellOf(map, "session:52", "phase:thread-1:phase-1");
  assert.equal(phase.producerFactKind, "phase");
  assert.equal(phase.state, "observed");
  assert.equal(phase.basis, "derived");
  assert.equal(phase.method, "input-to-first-final-stop-v1");
  assert.equal(phase.value.endStatus, "final-stop");
  assert.equal(phase.value.durationMs, 300);
  assert.equal(phase.address.field, "phases");
  assert.match(phase.boundary, /phase boundary/);

  const task = cellOf(map, "session:52", "task:thread-1:task-1");
  assert.equal(task.producerFactKind, "task");
  assert.equal(task.value.status, "completed");
  assert.equal(task.basis, "derived");
  assert.equal(task.address.field, "tasks");

  const ledger = cellOf(map, "session:52", "ledger:thread-1");
  assert.equal(ledger.producerFactKind, "ledger");
  assert.equal(ledger.value.present, true);
  assert.equal(ledger.value.timeKnown, false);
  assert.equal(ledger.value.comparableToEntries, false);
  assert.match(ledger.boundary, /never add it to entry\/step sums/);

  assert.equal(map.sessions.length, 1);
  assert.equal(map.sessions[0].column, "session:52");
  assert.equal(map.sessions[0].status, "ok");
  assert.equal(map.sessions[0].schemaVersion, "ATIF-v2.0");
  assert.equal(map.sessions[0].auditSha256.length, 64);
  assert.equal(map.sessions[0].metricCount, 12);
  assert.equal(map.sessions[0].phaseCount, 1);
  assert.equal(map.sessions[0].taskCount, 1);
  assert.equal(map.details.sessions.length, 1);
  assert.deepEqual(map.details.artifacts, []);
  assert.deepEqual(map.details.negatives, []);

  const records = positiveAtifRecords();
  const fromRecords = buildComparisonMap(portableInput({ rowId: "arc-000052", label: "52", role: "worker", atif: records }));
  assert.equal(canonicalJson(fromRecords), canonicalJson(map));
  assert.equal(fromRecords.contentSha256, map.contentSha256);

  const out = JSON.stringify(map);
  assert.equal(out.includes("trajectories"), false);
  assert.equal(out.includes("final_metrics"), false);
  assert.equal(out.includes("step_id"), false);
});

test("valid producer 0.2.3 usage.reasoning/output null is accepted and stays null, not zero", () => {
  const records = positiveAtifRecordsWithNullReasoning();
  const decoded = decodeAtifAuditDocument(records);
  assert.equal(decoded.ok, true);
  const thread = decoded.document.audit.threads[0];
  const assistant = thread.entries.find((entry) => entry.id === "e2");
  assert.equal(assistant.usage.reasoning, null);
  assert.equal(assistant.usage.output, null);
  assert.equal(thread.ledger.modelUsages[0].reasoning, null);
  assert.equal(thread.ledger.modelUsages[0].output, null);

  const map = buildComparisonMap(portableInput({ rowId: "reasoning-null", label: "rn", atif: records }));
  const reasoning = cellOf(map, "session:rn", "fact:tokens.reasoning");
  assert.equal(reasoning.state, "unknown");
  assert.equal(reasoning.value, null);
  assert.notEqual(reasoning.value, 0);
  assert.match(reasoning.boundary, /subset of output/);

  const ledger = cellOf(map, "session:rn", "ledger:thread-1");
  assert.equal(ledger.value.modelUsages[0].reasoning, null);
  assert.equal(ledger.value.modelUsages[0].output, null);
  assert.notEqual(ledger.value.modelUsages[0].reasoning, 0);
  const markdown = renderMarkdown(map);
  const factLine = markdown.split("\n").find((line) => line.startsWith("| tokens.reasoning ·"));
  assert.ok(factLine);
  assert.ok(factLine.includes("| ? |"));
  assert.equal(factLine.includes(" 0 "), false);
  const detail = detailOf(map, "session:rn", "fact:tokens.reasoning");
  assert.equal(detail.state, "unknown");
  assert.equal(detail.value, null);
  assert.equal(renderDetailsMarkdown(map, { detailId: detail.detailId }).includes("| unknown | derived |"), true);
});

test("explicit published example: compact axes keep mechanism rows missing while explicit facts stay visible", () => {
  const before = buildComparisonMap(baseInput());
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifNdjson() },
    ],
  });
  assert.equal(map.frozenSha256, FROZEN_SHA256);
  assert.equal(map.frozenSha256, before.frozenSha256);
  assert.deepEqual(map.columns.slice(0, 9), before.columns);
  assert.deepEqual(map.cells.slice(0, 414), before.cells);
  assert.deepEqual(map.negatives, before.negatives);
  assert.equal(map.columns.length, 10);
  assert.equal(map.columns[9].id, "session:52");
  assert.equal(map.rows.length, 61);
  assert.equal(map.cells.length, 429);
  assert.equal(map.summary.cells.total, 610);
  assert.equal(map.summary.cells.present, 429);
  assert.equal(map.summary.cells.missing, 181);
  assert.equal(map.summary.cells.synthesized, 0);
  assert.equal(map.details.facts.length, 429);

  // Frozen mechanism rows have no primary fact in the session column: absent, not zero.
  assert.equal(cellOf(map, "session:52", "agent.independent-check"), undefined);
  assert.ok(cellOf(map, "session:52", "fact:cost.payment"));
  assert.equal(cellOf(map, "session:52", "fact:cost.payment").state, "unknown");
  assert.equal(cellOf(map, "session:52", "fact:cost.payment").value, null);
  assert.equal(cellOf(map, "session:52", "fact:tokens.totalTokens").value, 735);
  assert.equal(cellOf(map, "session:52", "fact:toolPairs.matched").value, 3);

  const md = renderMarkdown(map);
  const mechanismLine = md.split("\n").find((line) => line.startsWith("| Ориентируется в задаче |"));
  assert.ok(mechanismLine);
  assert.equal(mechanismLine.split("|").at(-2).trim(), "·");
  const unknownLine = md.split("\n").find((line) => line.startsWith("| cost.payment · scope=total"));
  assert.ok(unknownLine);
  assert.ok(unknownLine.endsWith("| ? |"));

  const withAnother = buildComparisonMap({
    ...baseInput(),
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifNdjson() },
      { rowId: "arc-000053", label: "53", role: "reviewer", atif: positiveAtifNdjson() },
    ],
  });
  assert.equal(withAnother.frozenSha256, FROZEN_SHA256);
  assert.deepEqual(withAnother.columns.slice(0, 10), map.columns);
  assert.deepEqual(withAnother.cells.slice(0, 414), before.cells);
  for (const oldCell of map.cells.filter((cell) => cell.column === "session:52")) {
    const now = withAnother.cells.find(
      (cell) =>
        cell.column === oldCell.column &&
        cell.row === oldCell.row &&
        (cell.sourceRowId ?? cell.row) === (oldCell.sourceRowId ?? oldCell.row),
    );
    assert.deepEqual(now, oldCell);
  }
});

test("unknown, not-applicable, unavailable and unsupported stay distinct and missing is not recorded", () => {
  const records = mutatePositive(({ metaExt, threadExt }) => {
    metaExt.metrics.push(
      metricFixture({
        id: "total:state.unavailable",
        scope: { type: "total" },
        metric: "state.unavailable",
        state: "unavailable",
        address: {
          sourceKind: "audit-document",
          sourceId: "total",
          threadId: null,
          phaseId: null,
          entryId: null,
          field: "entries",
        },
        method: "probe-v1",
      }),
      metricFixture({
        id: "total:state.unsupported",
        scope: { type: "total" },
        metric: "state.unsupported",
        state: "unsupported",
        address: {
          sourceKind: "audit-document",
          sourceId: "total",
          threadId: null,
          phaseId: null,
          entryId: null,
          field: "entries",
        },
        method: "probe-v1",
      }),
    );
    threadExt.metrics.push(metricFixture());
  });
  const map = buildComparisonMap(portableInput({ rowId: "states-1", atif: records }));
  const columnId = "session:states-1";
  const notApplicable = cellOf(map, columnId, "fact:thread:thread-1:state.probe");
  assert.equal(notApplicable.state, "not-applicable");
  assert.equal(notApplicable.value, null);
  const unavailable = cellOf(map, columnId, "fact:state.unavailable");
  assert.equal(unavailable.state, "unavailable");
  assert.equal(unavailable.value, null);
  const unsupported = cellOf(map, columnId, "fact:state.unsupported");
  assert.equal(unsupported.state, "unsupported");
  assert.equal(unsupported.value, null);
  const unknown = cellOf(map, columnId, "fact:cost.payment");
  assert.equal(unknown.state, "unknown");
  assert.equal(unknown.value, null);
  const markdown = renderMarkdown(map);
  for (const state of STATE) assert.ok(markdown.includes(state));
  const notApplicableLine = markdown.split("\n").find((line) => line.startsWith("| state.probe ·"));
  assert.ok(notApplicableLine.endsWith("| ∅ |"));
  const unavailableLine = markdown.split("\n").find((line) => line.startsWith("| state.unavailable ·"));
  assert.ok(unavailableLine.endsWith("| ⛔ |"));
  const unsupportedLine = markdown.split("\n").find((line) => line.startsWith("| state.unsupported ·"));
  assert.ok(unsupportedLine.endsWith("| ⚠ |"));
  const unknownLine = markdown.split("\n").find((line) => line.startsWith("| cost.payment · scope=total"));
  assert.ok(unknownLine.endsWith("| ? |"));
  assert.equal(unknownLine.includes("| 0 |"), false);
  const detailMd = renderDetailsMarkdown(map, { state: "unsupported" });
  assert.ok(detailMd.includes("| unsupported |") && detailMd.includes("fact:state.unsupported"));

  const unsupportedRecords = mutatePositive(({ metaExt, threadExt }) => {
    metaExt.status = "unsupported";
    metaExt.metrics = [];
    threadExt.metrics = [];
    threadExt.phases = [];
    threadExt.tasks = [];
    threadExt.entries = [];
    threadExt.ledger = null;
  });
  const unsupportedMap = buildComparisonMap({
    ...baseInput(),
    sessions: [{ rowId: "unsupported-1", atif: unsupportedRecords }],
  });
  const column = unsupportedMap.columns.find((entry) => entry.id === "session:unsupported-1");
  assert.equal(column.status, "unsupported");
  assert.equal(unsupportedMap.summary.cells.synthesized, 0);
  assert.equal(cellOf(unsupportedMap, "session:unsupported-1", "agent.orients"), undefined);
  assert.equal(cellOf(unsupportedMap, "session:unsupported-1", "ledger:thread-1").state, "not-observed");
  const unsupportedMd = renderMarkdown(unsupportedMap);
  const rowLine = unsupportedMd.split("\n").find((line) => line.startsWith("| Ориентируется в задаче |"));
  assert.equal(rowLine.split("|").at(-2).trim(), "·");
  assert.ok(unsupportedMd.includes("unsupported"));
  assert.ok(unsupportedMd.includes("| unsupported |"));
});

test("negative ATIF control is rejected with safe findings and no value echo", () => {
  const input = portableInput({ rowId: "bad-1", atif: negativeAtifNdjson() });
  let error = null;
  try {
    buildComparisonMap(input);
  } catch (caught) {
    error = caught;
  }
  assert.ok(error instanceof ReportInputError);
  assert.equal(error.code, "INVALID_ATIF_DOCUMENT");
  assert.equal(error.message.includes(NEGATIVE_ATIF_CANARY), false);
  assert.equal(error.detail.includes(NEGATIVE_ATIF_CANARY), false);
  assert.ok(Array.isArray(error.findings) && error.findings.length > 0);
  for (const finding of error.findings) {
    assert.equal(typeof finding.code, "string");
    assert.equal(JSON.stringify(finding).includes(NEGATIVE_ATIF_CANARY), false);
    assert.equal(Object.hasOwn(finding, "path"), false);
  }
  assert.ok(error.findings.some((finding) => finding.code === "non-inclusive-tokens"));
  assert.ok(error.findings.some((finding) => finding.code === "non-contiguous-step-id"));

  // A caller-supplied decoded failure cannot echo its values either.
  let forged = null;
  try {
    buildComparisonMap(
      portableInput({
        rowId: "forged-1",
        atif: { ok: false, findings: [{ code: NEGATIVE_ATIF_CANARY, path: `/Users/${NEGATIVE_ATIF_CANARY}` }] },
      }),
    );
  } catch (caught) {
    forged = caught;
  }
  assert.ok(forged instanceof ReportInputError);
  assert.equal(forged.code, "INVALID_ATIF_DOCUMENT");
  assert.equal(forged.message.includes(NEGATIVE_ATIF_CANARY), false);
  assert.equal(JSON.stringify(forged.findings ?? []).includes(NEGATIVE_ATIF_CANARY), false);

  // Malformed decoded documents are rejected.
  expectCode(
    () =>
      buildComparisonMap(
        portableInput({ rowId: "malformed-1", atif: { atif: { schemaVersion: "ATIF-v2.0", trajectories: [] } } }),
      ),
    "INVALID_ATIF_DOCUMENT",
  );
  expectCode(
    () =>
      buildComparisonMap(
        portableInput({
          rowId: "malformed-2",
          atif: {
            atif: { schemaVersion: "ATIF-v2.0", trajectories: [] },
            audit: { formatVersion: 1, status: "ok" },
          },
        }),
      ),
    "INVALID_ATIF_DOCUMENT",
  );
});

test("ATIF raw content/reasoning keys are rejected by the shared privacy policy without echo", () => {
  const canary = "CANARY_ATIF_CONTENT_9f2c";
  const input = portableInput({ rowId: "canary-1", atif: positiveWithContentCanaryNdjson(canary) });
  let error = null;
  try {
    buildComparisonMap(input);
  } catch (caught) {
    error = caught;
  }
  assert.ok(error instanceof ReportInputError);
  assert.equal(error.code, "PRIVACY_VIOLATION");
  assert.equal(error.message.includes(canary), false);
  assert.equal(error.detail.includes(canary), false);

  // A legitimate redaction marker map is not mistaken for raw content.
  const redacted = mutatePositive(({ records }) => {
    const step2 = records.find((record) => record.type === "step" && record.step.step_id === 2);
    step2.step.modified_fields = {
      content: {
        redactions: [{ strategy: "omitted", reason: "policy", code: "METADATA_ONLY_ALLOWLIST" }],
      },
    };
  });
  const map = buildComparisonMap(portableInput({ rowId: "redacted-1", atif: redacted }));
  assert.equal(cellOf(map, "session:redacted-1", "fact:tokens.totalTokens").value, 735);
});

test("artifacts stay separate; explicit column+row fills only a dynamic frozen cell and never frozen cells", () => {
  const artifact = {
    id: "art-1",
    column: "session:52",
    row: "agent.independent-check",
    kind: "assessment",
    state: "observed",
    basis: "judgment",
    role: "reviewer",
    value: "VERIFIED",
    coverage: "assessment record",
    boundary: "artifact evidence; not execution proof",
    address: { sourceKind: "artifact", sourceId: "arc-000052/assessment-1", field: "verdict" },
    method: "review",
  };
  const unbound = {
    id: "art-2",
    column: "session:missing",
    row: "agent.independent-check",
    kind: "research",
    state: "unknown",
    basis: "judgment",
    role: "reviewer",
    value: null,
    coverage: "research note",
    boundary: "not execution proof",
    address: { sourceKind: "artifact", sourceId: "arc-000052/research-1", field: "body" },
  };
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifNdjson() },
    ],
    artifacts: [artifact, unbound],
  });
  assert.deepEqual(map.artifacts, [artifact, unbound]);
  assert.equal(map.columns.some((column) => column.id === "session:missing"), false);
  assert.equal(map.frozenSha256, FROZEN_SHA256);

  const bound = cellOf(map, "session:52", "agent.independent-check");
  assert.equal(bound.source, "artifact");
  assert.equal(bound.artifactId, "art-1");
  assert.equal(bound.state, "observed");
  assert.equal(bound.value, "VERIFIED");
  assert.equal(bound.basis, "judgment");
  assert.equal(bound.role, "reviewer");
  assert.equal(bound.coverage, "assessment record");
  assert.equal(bound.address.sourceKind, "artifact");
  assert.equal(bound.address.rowId, "agent.independent-check");
  assert.equal(bound.synthesized, false);

  const frozenCell = cellOf(map, "44", "agent.independent-check");
  assert.equal(frozenCell.value, "🟢");
  assert.equal(frozenCell.address.sourceKind, "published-map");
  assert.equal(frozenCell.source, undefined);
  assert.deepEqual(map.sessions.map((session) => session.column), ["session:52"]);

  const rowsWithoutArtifacts = buildComparisonMap({
    ...baseInput(),
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifNdjson() },
    ],
  });
  assert.deepEqual(
    map.rows.map((row) => [row.id, row.title, row.group, row.axis]),
    rowsWithoutArtifacts.rows.map((row) => [row.id, row.title, row.group, row.axis]),
  );
  const artifactRow = map.rows.find((row) => row.id === "agent.independent-check");
  const beforeArtifactRow = rowsWithoutArtifacts.rows.find((row) => row.id === "agent.independent-check");
  assert.equal(artifactRow.coverage.columnsWithFacts, beforeArtifactRow.coverage.columnsWithFacts + 1);
  assert.equal(artifactRow.coverage.factCount, beforeArtifactRow.coverage.factCount + 1);

  const markdown = renderMarkdown(map);
  const artifactsSection = markdown.slice(markdown.indexOf("## Artifacts"), markdown.indexOf("## Sessions"));
  const sessionsSection = markdown.slice(
    markdown.indexOf("## Sessions"),
    markdown.indexOf("## Legacy negatives"),
  );
  assert.ok(artifactsSection.includes("art-1"));
  assert.ok(artifactsSection.includes("art-2"));
  assert.equal(sessionsSection.includes("art-1"), false);
  assert.ok(markdown.includes("Project artifacts are a separate evidence section"));

  const artifactOnly = buildComparisonMap({ ...baseInput(), artifacts: [artifact] });
  assert.equal(artifactOnly.columns.length, 9);
  assert.equal(artifactOnly.cells.length, 414);
  assert.deepEqual(artifactOnly.sessions, []);
  assert.deepEqual(artifactOnly.artifacts, [artifact]);
  assert.ok(renderMarkdown(artifactOnly).includes("| art-1 | assessment |"));
});

test("Markdown is deterministic in both modes, escapes data and names the producer decoder", () => {
  const hostile = '<script>alert(1)</script> | [x](javascript:alert(1)) `code` *em* _u_';
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [
      {
        rowId: "arc-000052",
        label: "52 <b>|</b>",
        role: "worker",
        atif: positiveAtifNdjson(),
      },
    ],
    artifacts: [
      {
        id: "art-xss",
        column: "session:arc-000052",
        row: "agent.independent-check",
        kind: "assessment",
        state: "observed",
        basis: "judgment",
        value: hostile,
        coverage: "note " + hostile,
        boundary: "limit " + hostile,
        address: { sourceKind: "artifact", sourceId: "synthetic/art-xss", field: "value" },
      },
    ],
  });
  const column = map.columns.find((entry) => entry.id === "session:arc-000052");
  assert.ok(column);
  assert.equal(column.label, "52 <b>|</b>");
  const markdown = renderMarkdown(map);
  assert.equal(renderMarkdown(map), markdown);
  assert.equal(markdown.includes("<script>"), false);
  assert.equal(markdown.includes("<b>"), false);
  assert.equal(markdown.includes("[x](javascript:alert(1))"), false);
  assert.ok(markdown.includes("&lt;script&gt;"));
  assert.ok(markdown.includes("&lt;b&gt;"));
  assert.ok(markdown.includes("\\|"));
  assert.ok(markdown.includes("\\[x\\]"));
  assert.ok(markdown.includes("\\`code\\`"));
  assert.match(markdown, /^# Arc Loop Audit Compact Comparison Map/m);
  assert.match(markdown, /- schema: arc-loop-audit.map v2/);
  assert.match(markdown, /- view: compact/);
  assert.match(markdown, /- content sha256: [0-9a-f]{64}/);
  assert.match(markdown, /- frozen sha256: [0-9a-f]{64}/);
  assert.match(markdown, /- frozen source: VanDalkvist\/arc-loop@/);
  assert.ok(markdown.includes("## Compact axes"));
  assert.ok(markdown.includes("## Details"));
  assert.ok(markdown.includes("## Sessions"));
  assert.ok(markdown.includes("Audit sha256"));
  assert.ok(markdown.includes("single public pi-durable-audit"));
  const detailsMd = renderDetailsMarkdown(map);
  assert.equal(detailsMd.includes("<script>"), false);
  assert.ok(detailsMd.includes("## Primary facts"));
  assert.ok(detailsMd.includes("art-xss"));
  const fullMap = buildComparisonMap(
    {
      ...baseInput(),
      sessions: [
        {
          rowId: "arc-000052",
          label: "52 <b>|</b>",
          role: "worker",
          atif: positiveAtifNdjson(),
        },
      ],
    },
    { view: "full" },
  );
  assert.equal(renderMarkdown(fullMap).includes("<script>"), false);
  assert.equal(fullMap.view, "full");
});

test("validation rejects legacy snapshot/projection inputs, raw fields, paths, invalid values and duplicates without echo", () => {
  expectCode(
    () => buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: 1 }),
    "UNSUPPORTED_SCHEMA",
  );
  expectCode(() => buildComparisonMap({ schema: "wrong", schemaVersion: 2 }), "INVALID_SCHEMA");
  expectCode(() => buildComparisonMap(null), "INVALID_INPUT");
  expectCode(() => buildComparisonMap({ ...baseInput(), entries: [] }), "RAW_FIELD_NOT_ALLOWED");
  expectCode(
    () => buildComparisonMap(portableInput({ rowId: "s1", snapshot: {} })),
    "INVALID_INPUT",
  );
  expectCode(
    () => buildComparisonMap(portableInput({ rowId: "s1", projection: {} })),
    "INVALID_INPUT",
  );
  expectCode(
    () => buildComparisonMap({ ...baseInput(), artifacts: [{ id: "a1", kind: "note", state: "observed", basis: "judgment", value: "x", address: { sourceKind: "artifact", sourceId: "a1" }, text: "raw" }] }),
    "INVALID_INPUT",
  );
  expectCode(
    () => buildComparisonMap({ ...baseInput(), artifacts: [{ id: "a1", kind: "note", state: "observed", basis: "judgment", value: "x", address: { sourceKind: "artifact", sourceId: "a1", bogus: 1 } }] }),
    "INVALID_INPUT",
  );
  expectCode(
    () => buildComparisonMap(portableInput({ rowId: "s1", atif: { ok: false, findings: [] } })),
    "INVALID_ATIF_DOCUMENT",
  );
  expectCode(
    () => buildComparisonMap({ ...baseInput(), sessions: [{ rowId: "s1" }] }),
    "INVALID_INPUT",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          { id: "a1", kind: "note", state: "observed", basis: "judgment", value: "/Users/alice/secret", address: { sourceKind: "artifact", sourceId: "a1" } },
        ],
      }),
    "LOCAL_PATH_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          { id: "a1", kind: "note", state: "unknown", basis: "judgment", value: 0, address: { sourceKind: "artifact", sourceId: "a1" } },
        ],
      }),
    "UNKNOWN_VALUE_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        sessions: [
          { rowId: "arc-000052", label: "52", atif: positiveAtifNdjson() },
          { rowId: "arc-000052", label: "52", atif: positiveAtifNdjson() },
        ],
      }),
    "DUPLICATE_COLUMN",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        sessions: [{ rowId: "s1", atif: positiveAtifNdjson() }],
        artifacts: [
          {
            id: "a1",
            column: "session:s1",
            row: "agent.orients",
            kind: "note",
            state: "observed",
            basis: "judgment",
            value: "x",
            address: { sourceKind: "artifact", sourceId: "a1", field: "value" },
          },
          {
            id: "a2",
            column: "session:s1",
            row: "agent.orients",
            kind: "note",
            state: "observed",
            basis: "judgment",
            value: "y",
            address: { sourceKind: "artifact", sourceId: "a2", field: "value" },
          },
        ],
      }),
    "DUPLICATE_CELL",
  );
  // Non-data state never surfaces a numeric value as a measured zero.
  const badValue = mutatePositive(({ metaExt }) => {
    metaExt.metrics.push(
      metricFixture({
        id: "total:state.bad",
        scope: { type: "total" },
        metric: "state.bad",
        state: "unknown",
        value: 0,
        address: {
          sourceKind: "audit-document",
          sourceId: "total",
          threadId: null,
          phaseId: null,
          entryId: null,
          field: "entries",
        },
      }),
    );
  });
  const normalized = buildComparisonMap(portableInput({ rowId: "bad-value", atif: badValue }));
  const normalizedCell = cellOf(normalized, "session:bad-value", "fact:state.bad");
  assert.equal(normalizedCell.state, "unknown");
  assert.equal(normalizedCell.value, null);

  // Error hygiene: raw values and key names never appear in message/detail.
  const canary = "CANARY_REPORT_VALUE_4a1c";
  const checkNoEcho = (fn, code) => {
    let error = null;
    try {
      fn();
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError);
    if (code) assert.equal(error.code, code);
    assert.equal(error.message.includes(canary), false);
    assert.equal(error.detail.includes(canary), false);
  };
  checkNoEcho(
    () => buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: canary }),
    "UNSUPPORTED_SCHEMA",
  );
  checkNoEcho(
    () => buildComparisonMap({ ...baseInput(), [`KEY_${canary}`]: 1 }),
    "INVALID_INPUT",
  );
  checkNoEcho(
    () => buildComparisonMap({ ...baseInput(), entries: [] }),
    "RAW_FIELD_NOT_ALLOWED",
  );
  checkNoEcho(
    () =>
      buildComparisonMap({
        ...baseInput(),
        frozen: {
          columns: [
            { id: `dup-${canary}`, label: "a", order: 0, frozen: true },
            { id: `dup-${canary}`, label: "b", order: 1, frozen: true },
          ],
          rows: [{ id: "r1", title: "row" }],
          cells: [],
        },
      }),
    "DUPLICATE_COLUMN",
  );
  checkNoEcho(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          { id: `art-${canary}`, kind: "note", state: "observed", basis: "judgment", value: "x", address: { sourceKind: "artifact", sourceId: "a1" } },
          { id: `art-${canary}`, kind: "note", state: "observed", basis: "judgment", value: "y", address: { sourceKind: "artifact", sourceId: "a2" } },
        ],
      }),
    "DUPLICATE_ARTIFACT",
  );
});

test("forged decoded objects are rejected and privacy scanner fails closed on secrets/paths/raw fields", () => {
  const forgedValue = "sk-live-FORGED_VALUE";
  const forgedDocument = {
    atif: { schemaVersion: "ATIF-v2.0", trajectories: [] },
    audit: {
      formatVersion: 1,
      status: "ok",
      issues: [],
      source: { kind: "BOGUS", inputFormatVersion: "BOGUS", storeSchemaVersion: 4, completeness: "complete", inputSha256: null },
      bounds: { maxThreads: 1, maxEntriesPerThread: 1, maxTasksPerThread: 1, maxPhasesPerThread: 1 },
      metrics: [
        {
          id: "total:x",
          scope: { type: "total" },
          metric: "x",
          state: "observed",
          basis: "exact",
          value: forgedValue,
          coverage: null,
          address: { sourceKind: "audit-document", sourceId: "total", threadId: null, phaseId: null, entryId: null, field: "entries" },
          method: "x",
        },
      ],
      threads: [],
    },
  };
  for (const atif of [{ ok: true, document: forgedDocument }, forgedDocument]) {
    let error = null;
    try {
      buildComparisonMap(portableInput({ rowId: "forged-1", atif }));
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError);
    assert.equal(error.code, "INVALID_ATIF_DOCUMENT");
    assert.equal(error.message.includes(forgedValue), false);
    assert.equal(error.detail.includes(forgedValue), false);
    assert.equal(JSON.stringify(error.findings ?? []).includes(forgedValue), false);
  }

  const expectPrivacyRejection = (records, canary, label) => {
    const decoded = decodeAtifAuditDocument(records);
    assert.equal(decoded.ok, true, `${label}: decoder should accept the raw metadata input first`);
    let error = null;
    try {
      buildComparisonMap(portableInput({ rowId: "privacy-1", atif: records }));
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError, `${label}: expected ReportInputError`);
    assert.ok(
      error.code === "PRIVACY_VIOLATION" || error.code === "INVALID_ATIF_DOCUMENT",
      `${label}: unexpected code ${error.code}`,
    );
    assert.equal(error.message.includes(canary), false, `${label}: message echoed canary`);
    assert.equal(error.detail.includes(canary), false, `${label}: detail echoed canary`);
    assert.equal(JSON.stringify(error.findings ?? []).includes(canary), false, `${label}: findings echoed canary`);
  };

  const secretPayloads = [
    "sk-live-CANARY_METRIC_123456 /Users/example/CANARY",
    "/Users/example/CANARY",
    "/tmp/CANARY",
    "../../CANARY",
    "C:/Users/CANARY",
    "file:///CANARY",
    "%2FUsers%2FCANARY",
    "sk-live-CANARY123456",
    "pk-live-CANARY123456",
    "rk-live-CANARY123456",
    "ghp_CANARY12345678",
    "github_pat_CANARY12345678",
    "xoxb-CANARY-12345678",
    "AKIA1234567890ABCDEF",
    "-----BEGIN PRIVATE KEY-----",
    "Bearer CANARYTOKEN123",
    "password=hunter2CANARY",
    "secret: CANARY_VALUE",
    "apiKey=CANARY123",
    "C:/secret",
    "file:/secret",
    "http:/secret",
    "%43%3A%2Fsecret",
    "%66ile%3A%2Fsecret",
    "http%3A%2Fsecret",
    "file:secret",
    "http:secret",
    "temp:file",
    "data:text/plain,secret",
    "javascript:alert(1)",
    "%66ile%3Asecret",
    "http%3Asecret",
    "temp%3Afile",
    "sk_ABCDEFGHIJKLMNOP",
    "pk_ABCDEFGHIJKLMNOP",
    "rk_ABCDEFGHIJKLMNOP",
    "sk-proj-ABC",
    "sk-ant-XYZ",
    "pk-proj-ABC",
    "rk-ant-XYZ",
    "sk_proj_A",
    "sk_ant_A",
    "%00",
    "%0A",
    "%0D",
    "%7F",
    "%80",
    "%9F",
    "%2500",
    "sk%00-ABCDEFGHIJKLMNOP",
    "sk%0A-ABCDEFGHIJKLMNOP",
    "a\u2028b",
    "a\u2029b",
    "a%E2%80%A8b",
    "a%E2%80%A9b",
    "CANARY",
    "my CANARY token",
  ];
  for (const payload of secretPayloads) {
    const records = mutatePositive(({ metaExt }) => {
      metaExt.metrics[0].value = payload;
    });
    expectPrivacyRejection(records, "CANARY", `metric value ${payload.slice(0, 12)}`);
  }

  const nestedProbes = [
    ["sk-ABCDEFGHIJKLMNOP", 5, "ABCDEFGHIJKLMNOP"],
    ["sk-ABCDEFGHIJKLMNOP", 17, "ABCDEFGHIJKLMNOP"],
    ["/Users/private/secret", 5, "private"],
    ["/Users/private/secret", 17, "private"],
    ["file:/secret", 5, "secret"],
    ["file:/secret", 17, "secret"],
    ["sk_ABCDEFGHIJKLMNOP", 17, "ABCDEFGHIJKLMNOP"],
    ["/Users", 65, "Users"],
  ];
  for (const [payload, passes, marker] of nestedProbes) {
    const encoded = encodeNested(payload, passes);
    const records = mutatePositive(({ metaExt }) => {
      metaExt.metrics[0].value = encoded;
    });
    expectPrivacyRejection(records, marker, `nested ${passes}x ${payload.slice(0, 8)}`);
  }

  const pathEntry = mutatePositive(({ threadExt }) => {
    threadExt.entries[0].id = "/Users/example/CANARY_ENTRY";
  });
  expectPrivacyRejection(pathEntry, "CANARY_ENTRY", "entry id path");

  const secretTool = mutatePositive(({ threadExt }) => {
    threadExt.entries[1].toolCalls[0].name = "sk-live-CANARY_TOOL_123456";
  });
  expectPrivacyRejection(secretTool, "CANARY_TOOL", "tool call name secret");

  const extraNamespace = mutatePositive(({ records }) => {
    records[1].trajectory.extensions["https://non-producer.example/CANARY_NS"] = { x: 1 };
  });
  const extraDecoded = decodeAtifAuditDocument(extraNamespace);
  assert.equal(extraDecoded.ok, true);
  expectPrivacyRejection(extraNamespace, "CANARY_NS", "non-producer extension namespace");

  const rawContent = mutatePositive(({ records }) => {
    const step2 = records.find((record) => record.type === "step" && record.step.step_id === 2);
    step2.step.content = [{ type: "text", text: "CANARY_CONTENT" }];
  });
  expectPrivacyRejection(rawContent, "CANARY_CONTENT", "raw step content");

  const rawAction = mutatePositive(({ records }) => {
    const step2 = records.find((record) => record.type === "step" && record.step.step_id === 2);
    step2.step.actions[0].arguments = { command: "CANARY_ARGUMENTS" };
  });
  const actionDecoded = decodeAtifAuditDocument(rawAction);
  if (actionDecoded.ok) {
    expectPrivacyRejection(rawAction, "CANARY_ARGUMENTS", "raw action arguments");
  } else {
    let error = null;
    try {
      buildComparisonMap(portableInput({ rowId: "privacy-1", atif: rawAction }));
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError);
    assert.equal(error.message.includes("CANARY_ARGUMENTS"), false);
  }

  // Wrong-field reasoning numeric is rejected by the privacy scanner outside Usage.
  const wrongReasoning = mutatePositive(({ metaExt }) => {
    metaExt.metrics[0].value = { reasoning: 1 };
  });
  const wrongDecoded = decodeAtifAuditDocument(wrongReasoning);
  assert.equal(wrongDecoded.ok, true);
  expectPrivacyRejection(wrongReasoning, "reasoning", "wrong-field reasoning numeric");

  // Wrong-field reasoning null (schema-invalid extra field) is rejected without echo.
  for (const mutate of [
    ({ metaExt }) => {
      metaExt.metrics[0].value = { reasoning: null };
    },
    ({ records }) => {
      records[1].trajectory.reasoning = null;
    },
    ({ records }) => {
      records[1].trajectory.extensions[NS].reasoning = null;
    },
  ]) {
    const records = mutatePositive(mutate);
    let error = null;
    try {
      buildComparisonMap(portableInput({ rowId: "wrong-null", atif: records }));
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError);
    assert.ok(["PRIVACY_VIOLATION", "INVALID_ATIF_DOCUMENT"].includes(error.code));
    assert.equal(error.message.includes("reasoning"), false);
    assert.equal(error.detail.includes("reasoning"), false);
  }

  // Reasoning text/private path in usage or native ATIF content is rejected without echo.
  const usageText = mutatePositive(({ threadExt }) => {
    threadExt.entries[1].usage.reasoning = "CANARY_REASONING /Users/example/secret";
  });
  let usageTextError = null;
  try {
    buildComparisonMap(portableInput({ rowId: "usage-text", atif: usageText }));
  } catch (caught) {
    usageTextError = caught;
  }
  assert.ok(usageTextError instanceof ReportInputError);
  assert.ok(["PRIVACY_VIOLATION", "INVALID_ATIF_DOCUMENT"].includes(usageTextError.code));
  assert.equal(usageTextError.message.includes("CANARY_REASONING"), false);
  assert.equal(usageTextError.message.includes("/Users/example/secret"), false);

  const nativeReasoning = mutatePositive(({ records }) => {
    const step2 = records.find((record) => record.type === "step" && record.step.step_id === 2);
    step2.step.content = [
      { type: "reasoning", reasoning: { text: "CANARY_REASONING /Users/example/secret" } },
    ];
  });
  const nativeDecoded = decodeAtifAuditDocument(nativeReasoning);
  if (nativeDecoded.ok) {
    expectPrivacyRejection(nativeReasoning, "CANARY_REASONING", "native reasoning content");
  } else {
    let error = null;
    try {
      buildComparisonMap(portableInput({ rowId: "native-reasoning", atif: nativeReasoning }));
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError);
    assert.equal(error.message.includes("CANARY_REASONING"), false);
    assert.equal(error.message.includes("/Users/example/secret"), false);
  }

  // Foreign extra field on ATIF record is rejected without echo.
  const foreignField = mutatePositive(({ records }) => {
    records[1].trajectory.foreignField = "CANARY_FOREIGN_FIELD";
  });
  let foreignError = null;
  try {
    buildComparisonMap(portableInput({ rowId: "foreign-field", atif: foreignField }));
  } catch (caught) {
    foreignError = caught;
  }
  assert.ok(foreignError instanceof ReportInputError);
  assert.ok(["PRIVACY_VIOLATION", "INVALID_ATIF_DOCUMENT"].includes(foreignError.code));
  assert.equal(foreignError.message.includes("CANARY_FOREIGN_FIELD"), false);
  assert.equal(foreignError.detail.includes("CANARY_FOREIGN_FIELD"), false);

  const sessionRecord = [
    { type: "meta", meta: { schema_version: "ATIF-v2.0", document_type: "trajectories" } },
    { type: "session", session_id: "s1", session: { title: "CANARY_SESSION" } },
  ];
  let sessionError = null;
  try {
    buildComparisonMap(portableInput({ rowId: "privacy-1", atif: sessionRecord }));
  } catch (caught) {
    sessionError = caught;
  }
  assert.ok(sessionError instanceof ReportInputError);
  assert.ok(["PRIVACY_VIOLATION", "INVALID_ATIF_DOCUMENT"].includes(sessionError.code));
  assert.equal(sessionError.message.includes("CANARY_SESSION"), false);

  // Decoded control characters are rejected in report envelope strings too.
  for (const [label, fn] of [
    [
      "session label %00",
      () =>
        buildComparisonMap(
          portableInput({ rowId: "ctrl-1", label: "%00label", atif: positiveAtifNdjson() }),
        ),
    ],
    [
      "artifact value %0A",
      () =>
        buildComparisonMap({
          ...baseInput(),
          artifacts: [
            {
              id: "a1",
              kind: "note",
              state: "observed",
              basis: "judgment",
              value: "bad%0Avalue",
              address: { sourceKind: "artifact", sourceId: "a1" },
            },
          ],
        }),
    ],
    [
      "artifact id %2500",
      () =>
        buildComparisonMap({
          ...baseInput(),
          artifacts: [
            {
              id: "id%2500x",
              kind: "note",
              state: "observed",
              basis: "judgment",
              value: "x",
              address: { sourceKind: "artifact", sourceId: "a1" },
            },
          ],
        }),
    ],
  ]) {
    let envelopeError = null;
    try {
      fn();
    } catch (caught) {
      envelopeError = caught;
    }
    assert.ok(envelopeError instanceof ReportInputError, `${label}: expected ReportInputError`);
    assert.equal(envelopeError.code, "PRIVACY_VIOLATION", `${label}: wrong code`);
  }

  // Valid metadata ids/tokens and printable whitespace are allowed.
  for (const validValue of [
    "1/phase-1",
    "phase:1:phase-2:step",
    "total:entries.total",
    "thread:abc",
    "foo:bar",
    "my tool",
    "100%",
    ".hidden",
    "server",
    "tool",
  ]) {
    const records = mutatePositive(({ metaExt }) => {
      metaExt.metrics[0].value = validValue;
    });
    const map = buildComparisonMap(portableInput({ rowId: "valid-meta", atif: records }));
    assert.equal(cellOf(map, "session:valid-meta", "fact:entries.total").value, validValue);
  }

  // Legitimate public strings are not rejected by the privacy scanner.
  const normal = buildComparisonMap(
    portableInput({ rowId: "normal-1", label: "normal", atif: positiveAtifNdjson() }),
  );
  assert.equal(cellOf(normal, "session:normal", "fact:cost.provenance").value, "catalog-estimate");
});

test("lone surrogates and control characters in ATIF strings/keys fail closed as ReportInputError", () => {
  const loneSurrogate = "bad\ud800char";
  const cases = [
    ["metric value lone surrogate", (records) => { records[0].meta.extensions[NS].metrics[0].value = loneSurrogate; }],
    ["metric value control char", (records) => { records[0].meta.extensions[NS].metrics[0].value = "bad\u0001char"; }],
    ["metric value object key lone surrogate", (records) => { records[0].meta.extensions[NS].metrics[0].value = { ["bad\ud800key"]: 1 }; }],
    ["entry id lone surrogate", (records) => { records[1].trajectory.extensions[NS].entries[0].id = loneSurrogate; }],
  ];
  for (const [label, mutate] of cases) {
    const records = positiveAtifRecords();
    mutate(records);
    let error = null;
    try {
      buildComparisonMap(portableInput({ rowId: "surrogate-1", atif: records }));
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError, `${label}: expected ReportInputError`);
    assert.ok(
      error.code === "PRIVACY_VIOLATION" || error.code === "INVALID_ATIF_DOCUMENT",
      `${label}: unexpected code ${error.code}`,
    );
    assert.equal(error.name, "ReportInputError");
    assert.equal(error.message.includes("lone surrogate"), false);
    assert.equal(error.detail.includes("lone surrogate"), false);
    assert.equal(error.message.includes("\ud800"), false);
    assert.equal(error.detail.includes("\ud800"), false);
  }
});

test("local path detection rejects traversal and encoded forms across values, labels, ids and addresses", () => {
  const paths = [
    "/Users/alice/canary",
    "/home/alice/canary",
    "/private/var/canary",
    "/tmp/canary",
    "/var/folders/ab/canary",
    "../../canary",
    "a/../../canary",
    "C:/Users/canary",
    "C:\\Users\\canary",
    "..\\..\\canary",
    "~/.canary",
    "//Users/alice/canary",
    "x/Users/alice/canary",
    "pre/Users/alice/canary",
    "%2FUsers/alice/canary",
    "%2e%2e%2fcanary",
    "%5CUsers%5Ccanary",
    "%2525252FUsers/alice/canary",
    "%25252525252e%25252525252e%25252525252fcanary",
  ];
  const expectPath = (fn, label) => {
    assert.throws(fn, (error) => {
      assert.ok(error instanceof ReportInputError, `${label}: expected ReportInputError`);
      assert.equal(error.code, "LOCAL_PATH_NOT_ALLOWED", `${label}: wrong code ${error.code}`);
      for (const path of paths) {
        if (path.length > 5) {
          assert.equal(error.message.includes(path), false, `${label}: echoed path`);
        }
      }
      return true;
    });
  };
  const input = (overrides) => ({ ...baseInput(), ...overrides });
  for (const path of paths) {
    expectPath(
      () =>
        buildComparisonMap(
          input({
            artifacts: [
              {
                id: "a1",
                kind: "note",
                state: "observed",
                basis: "judgment",
                value: path,
                address: { sourceKind: "artifact", sourceId: "a1", field: "value" },
              },
            ],
          }),
        ),
      `artifact value ${path}`,
    );
    expectPath(
      () => buildComparisonMap(input({ sessions: [{ rowId: "s1", label: path, atif: positiveAtifNdjson() }] })),
      `session label ${path}`,
    );
    expectPath(
      () => buildComparisonMap(input({ sessions: [{ rowId: path, label: "s1", atif: positiveAtifNdjson() }] })),
      `session rowId ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap(
          input({
            artifacts: [
              {
                id: "a1",
                kind: "note",
                state: "observed",
                basis: "judgment",
                value: "x",
                address: { sourceKind: "artifact", sourceId: path, field: "value" },
              },
            ],
          }),
        ),
      `artifact sourceId ${path}`,
    );
  }
  for (const path of ["//Users/a/b", "x/Users/a/b", "pre/Users/a/b", "%2FUsers/a/b", "%2525252FUsers/a/b"]) {
    expectPath(
      () =>
        buildComparisonMap(
          input({
            artifacts: [
              {
                id: "a1",
                column: path,
                kind: "note",
                state: "observed",
                basis: "judgment",
                value: "x",
                address: { sourceKind: "artifact", sourceId: "a1", field: "value" },
              },
            ],
          }),
        ),
      `artifact column ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap(
          input({
            artifacts: [
              {
                id: path,
                kind: "note",
                state: "observed",
                basis: "judgment",
                value: "x",
                address: { sourceKind: "artifact", sourceId: "a1", field: "value" },
              },
            ],
          }),
        ),
      `artifact id ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap(
          input({
            artifacts: [
              {
                id: "a1",
                kind: "note",
                state: "observed",
                basis: "judgment",
                value: "x",
                address: { sourceKind: "artifact", sourceId: "a1", field: path },
              },
            ],
          }),
        ),
      `artifact field ${path}`,
    );
  }
});

test("custom frozen input is preserved exactly; inputs are not mutated; renderReport works", () => {
  const frozen = {
    columns: [
      { id: "a", label: "A", order: 0, frozen: true },
      { id: "b", label: "B", order: 1, frozen: true },
    ],
    rows: [
      { id: "r.one", title: "Row one", group: "G", order: 1 },
      { id: "r.two", title: "Row two", order: 2 },
    ],
    cells: [
      {
        column: "a",
        row: "r.one",
        state: "observed",
        basis: "judgment",
        value: "🟢",
        address: { sourceKind: "published-map", sourceId: "synthetic-frozen", field: "r.one/a" },
      },
      {
        column: "a",
        row: "r.two",
        state: "unknown",
        basis: "judgment",
        value: "?",
        address: { sourceKind: "published-map", sourceId: "synthetic-frozen", field: "r.two/a" },
      },
      {
        column: "b",
        row: "r.one",
        state: "failed",
        basis: "judgment",
        value: "🔴",
        address: { sourceKind: "published-map", sourceId: "synthetic-frozen", field: "r.one/b" },
      },
      {
        column: "b",
        row: "r.two",
        state: "unavailable-or-not-applicable",
        basis: "judgment",
        value: "—",
        address: { sourceKind: "published-map", sourceId: "synthetic-frozen", field: "r.two/b" },
      },
    ],
    negatives: [
      {
        id: "neg-1",
        column: "b",
        kind: "negative",
        basis: "judgment",
        text: "legacy negative kept",
        address: { sourceKind: "published-map", sourceId: "synthetic-frozen", field: "neg" },
      },
    ],
  };
  const input = {
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
    frozen,
    sessions: [{ rowId: "s1", atif: positiveAtifNdjson() }],
  };
  const snapshotBefore = JSON.stringify(input);
  const map = buildComparisonMap(input);
  assert.equal(JSON.stringify(input), snapshotBefore);
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson(frozen)));
  assert.deepEqual(map.columns.slice(0, 2), frozen.columns);
  assert.deepEqual(map.cells.slice(0, 4), frozen.cells);
  assert.deepEqual(map.negatives, frozen.negatives);
  assert.equal(map.columns[2].id, "session:s1");
  const md = renderMarkdown(map);
  assert.ok(md.includes("legacy negative kept"));
  assert.ok(md.includes("Row one"));

  const rendered = renderReport(input);
  assert.equal(rendered.data.contentSha256, map.contentSha256);
  assert.equal(rendered.markdown, md);
  const fromMap = renderReport(map);
  assert.equal(fromMap.markdown, md);
  assert.equal(fromMap.data, map);

  const fullRendered = renderReport(input, { view: "full" });
  assert.equal(fullRendered.data.view, "full");
  assert.match(fullRendered.markdown, /^# Arc Loop Audit Comparison Map/m);
  assert.ok(fullRendered.markdown.includes("## Comparison map"));
  expectCode(() => renderReport(input, { view: "bogus" }), "INVALID_INPUT");
  expectCode(() => renderReport(input, { bogus: true }), "INVALID_INPUT");
  expectCode(() => renderReport(map, { view: "full" }), "INVALID_INPUT");
});

test("compact axes group repeated task types and phases with counts only, keeping task null distinct", () => {
  const records = positiveAtifRecordsWithRepeatedAxes();
  const map = buildComparisonMap(
    portableInput({ rowId: "repeat-1", label: "repeat", role: "worker", atif: records }),
  );
  const columnId = "session:repeat";
  const phaseRow = map.rows.find((row) => row.axis.kind === "phase");
  assert.ok(phaseRow);
  const phaseCell = cellOf(map, columnId, "phase:thread-1:phase-1");
  assert.equal(phaseCell.kind, "group");
  assert.equal(phaseCell.factCount, 2);
  assert.deepEqual(phaseCell.states, { observed: 2 });
  assert.equal(Object.hasOwn(phaseCell, "value"), false);
  assert.equal(Object.hasOwn(phaseCell, "state"), false);
  assert.deepEqual(phaseCell.detailIds, [
    detailIdFor("session:repeat", "phase:thread-1:phase-1"),
    detailIdFor("session:repeat", "phase:thread-1:phase-2"),
  ]);

  const taskRows = map.rows.filter((row) => row.axis.kind === "task");
  assert.equal(taskRows.length, 2);
  const completedAxis = taskRows.find(
    (row) =>
      row.axis.taskType.status === "completed" &&
      row.axis.taskType.background === false &&
      row.axis.taskType.abortRequested === false,
  );
  const unknownAxis = taskRows.find(
    (row) =>
      row.axis.taskType.status === "unknown" &&
      row.axis.taskType.background === null &&
      row.axis.taskType.abortRequested === null,
  );
  assert.ok(completedAxis);
  assert.ok(unknownAxis);
  const completedCell = cellOf(map, columnId, "task:thread-1:task-1");
  assert.equal(completedCell.kind, "group");
  assert.equal(completedCell.factCount, 2);
  assert.deepEqual(completedCell.detailIds, [
    detailIdFor("session:repeat", "task:thread-1:task-1"),
    detailIdFor("session:repeat", "task:thread-1:task-2"),
  ]);
  const unknownTaskCell = cellOf(map, columnId, "task:thread-1:task-3");
  assert.equal(unknownTaskCell.kind, "fact");
  assert.equal(unknownTaskCell.value.status, "unknown");
  assert.equal(unknownTaskCell.value.background, null);
  assert.equal(unknownTaskCell.value.abortRequested, null);
  assert.notEqual(unknownTaskCell.value.background, false);
  assert.equal(unknownTaskCell.value.background === false, false);
  assert.equal(unknownTaskCell.synthesized, false);

  const markdown = renderMarkdown(map);
  assert.ok(markdown.includes("×2 🟢2"));
  assert.ok(markdown.includes("status=unknown · background=null · abortRequested=null"));
  assert.equal(markdown.includes("NaN"), false);
});

test("synthetic scale keeps compact rows independent of task count and full view opt-in", () => {
  const count = 60;
  const records = positiveAtifRecordsWithManyTasks(count);
  const makeInput = () => ({
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
    sessions: [
      { rowId: "many-a", label: "many-a", role: "worker", atif: records },
      { rowId: "many-b", label: "many-b", role: "worker", atif: records },
      { rowId: "many-c", label: "many-c", role: "worker", atif: records },
    ],
  });
  const compact = buildComparisonMap(makeInput());
  assert.equal(compact.view, "compact");
  assert.equal(compact.columns.length, 3);
  assert.equal(compact.rows.length, 15);
  assert.equal(compact.cells.length, 45);
  assert.equal(compact.summary.cells.total, 45);
  assert.equal(compact.summary.cells.missing, 0);
  assert.equal(compact.summary.cells.synthesized, 0);
  assert.equal(compact.details.facts.length, (12 + 1 + count + 1) * 3);
  for (const column of compact.columns) {
    const cell = cellOf(compact, column.id, "task:thread-1:task-1");
    assert.equal(cell.kind, "group");
    assert.equal(cell.factCount, count);
    assert.equal(cell.states.observed, count);
    assert.equal(cell.detailIds.length, count);
  }
  const compactMd = renderMarkdown(compact);
  assert.ok(compactMd.length < 200000);
  const detailsMd = renderDetailsMarkdown(compact, { kind: "task", column: "session:many-a" });
  assert.equal(detailsMd.includes("matched facts: 60 of "), true);
  for (const id of ["task:thread-1:task-1", "task:thread-1:task-60"]) {
    assert.ok(detailsMd.includes(detailIdFor("session:many-a", id)));
  }

  const full = buildComparisonMap(makeInput(), { view: "full" });
  assert.equal(full.view, "full");
  assert.equal(full.columns.length, 3);
  assert.equal(full.rows.length, 12 + 1 + count + 1);
  assert.equal(full.cells.length, full.rows.length * 3);
  assert.equal(full.details.facts.length, compact.details.facts.length);
  assert.equal(full.summary.cells.synthesized, 0);
  const fullMd = renderMarkdown(full);
  assert.match(fullMd, /^# Arc Loop Audit Comparison Map/m);
  assert.ok(fullMd.includes("## Comparison map"));
  assert.ok(fullMd.length > compactMd.length);
  assert.equal(full.frozenSha256, compact.frozenSha256);
  assert.notEqual(full.contentSha256, compact.contentSha256);
});

test("details sidecar keeps every primary fact and negative reachable with exact address", () => {
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifRecordsWithRepeatedAxes() },
    ],
  });
  const detailIds = map.details.facts.map((fact) => fact.detailId);
  assert.equal(new Set(detailIds).size, detailIds.length);
  assert.deepEqual(detailIds, [...detailIds].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
  assert.equal(map.details.negatives.length, map.negatives.length);
  assert.deepEqual(map.details.negatives, map.negatives);
  assert.equal(map.details.sessions.length, 1);
  assert.deepEqual(map.details.artifacts, []);

  for (const cell of map.cells) {
    const column = map.columns.find((entry) => entry.id === cell.column);
    if (column?.frozen === true && cell.kind === undefined) {
      const fact = detailOf(map, cell.column, cell.row);
      assert.ok(fact);
      assert.equal(fact.state, cell.state);
      assert.equal(fact.value, cell.value);
      assert.deepEqual(fact.address, cell.address);
      continue;
    }
    if (cell.kind === "fact") {
      const fact = map.details.facts.find((entry) => entry.detailId === cell.detailId);
      assert.ok(fact);
      assert.equal(fact.state, cell.state);
      assert.equal(fact.basis, cell.basis);
      assert.deepEqual(fact.value, cell.value);
      assert.deepEqual(fact.address, cell.address);
      assert.equal(fact.sourceRowId, cell.sourceRowId);
      assert.ok(fact.address && fact.detailId && fact.column && fact.axisId);
    } else {
      assert.equal(cell.kind, "group");
      assert.equal(cell.detailIds.length, cell.factCount);
      for (const detailId of cell.detailIds) {
        assert.ok(map.details.facts.some((fact) => fact.detailId === detailId));
      }
    }
  }

  const fullDetails = renderDetailsMarkdown(map);
  assert.match(fullDetails, /^# Arc Loop Audit Details Drill-Down/m);
  assert.ok(fullDetails.includes("## Primary facts"));
  for (const positiveRow of ["fact:tokens.totalTokens", "phase:thread-1:phase-2", "task:thread-1:task-3"]) {
    assert.ok(fullDetails.includes(detailIdFor("session:52", positiveRow)));
  }
  for (const negative of map.negatives) assert.ok(fullDetails.includes(`**${negative.id}**`));
  assert.ok(fullDetails.includes("neg-48-ab-one-pair-not-roi"));
  const tokensDetailId = detailIdFor("session:52", "fact:tokens.totalTokens");
  const entriesDetailId = detailIdFor("session:52", "fact:entries.total");
  const filtered = renderDetailsMarkdown(map, { detailId: tokensDetailId });
  assert.ok(filtered.includes("matched facts: 1 of "));
  assert.ok(filtered.includes(tokensDetailId));
  assert.equal(filtered.includes(entriesDetailId), false);
  const unknownFiltered = renderDetailsMarkdown(map, { state: "unknown" });
  assert.match(unknownFiltered, /matched facts: [0-9]+ of [0-9]+/);
  assert.ok(unknownFiltered.includes(detailIdFor("session:52", "fact:cost.payment")));
  assert.ok(unknownFiltered.includes(detailIdFor("39", "agent.receives-experience")));
  assert.throws(() => renderDetailsMarkdown(map, { bogus: "x" }), TypeError);
  assert.throws(() => renderDetailsMarkdown(map, { state: 1 }), TypeError);
});

test("explicit full view opt-in reproduces the full matrix without changing frozen cells", () => {
  const input = {
    ...baseInput(),
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", atif: positiveAtifNdjson() },
    ],
  };
  const compact = buildComparisonMap(input);
  const full = buildComparisonMap(input, { view: "full" });
  assert.equal(full.schemaVersion, 2);
  assert.equal(full.view, "full");
  assert.equal(full.frozenSha256, FROZEN_SHA256);
  assert.deepEqual(full.cells.slice(0, 414), compact.cells.slice(0, 414));
  assert.equal(full.rows.length, 61);
  assert.equal(full.cells.length, 475);
  assert.equal(full.details.facts.length, compact.details.facts.length);
  const synthesized = cellOf(full, "session:52", "agent.orients");
  assert.equal(synthesized.synthesized, true);
  assert.equal(synthesized.state, "unknown");
  assert.equal(synthesized.value, null);
  assert.equal(compact.rows.length, 61);
  assert.equal(compact.cells.length, 429);
  assert.equal(cellOf(compact, "session:52", "agent.orients"), undefined);
  const fullMd = renderMarkdown(full);
  assert.match(fullMd, /^# Arc Loop Audit Comparison Map/m);
  assert.ok(fullMd.includes("## Comparison map"));
  assert.ok(fullMd.includes("## Supplied cells and facts"));
  const compactMd = renderMarkdown(compact);
  assert.match(compactMd, /^# Arc Loop Audit Compact Comparison Map/m);
  assert.notEqual(compactMd, fullMd);
  assert.throws(() => renderMarkdown(compact, { view: "full" }), TypeError);
});

test("overlays are explicit source-addressed corrections that never mutate frozen data", () => {
  const base = baseInput();
  const before = buildComparisonMap(base);
  const overlay = defaultHistoricalOverlay();
  assert.equal(overlay.schema, "arc-loop-audit.overlay");
  assert.equal(overlay.schemaVersion, 1);
  assert.equal(overlay.entries.length, 3);
  assert.equal(HISTORICAL_OVERLAY_SOURCE.overlayId, overlay.id);
  assert.equal(overlay.base.frozenSha256, FROZEN_SHA256);
  const overlayCopy = defaultHistoricalOverlay();
  overlayCopy.entries[0].correction = "mutated";
  assert.notEqual(defaultHistoricalOverlay().entries[0].correction, "mutated");

  const map = buildComparisonMap({ ...base, overlays: [overlay] });
  assert.equal(map.frozenSha256, FROZEN_SHA256);
  assert.deepEqual(map.cells, before.cells);
  assert.deepEqual(map.details.facts, before.details.facts);
  assert.deepEqual(map.negatives, before.negatives);
  assert.deepEqual(map.rows.map((row) => [row.id, row.title, row.axis]), before.rows.map((row) => [row.id, row.title, row.axis]));
  assert.equal(map.overlays.length, 1);
  assert.equal(map.overlaySha256.length, 64);
  assert.notEqual(map.overlaySha256, before.overlaySha256);
  assert.notEqual(map.contentSha256, before.contentSha256);
  assert.equal(map.summary.overlays, 1);
  const overlayText = JSON.stringify(map.overlays);
  assert.ok(overlayText.includes("same task and prompt"));
  assert.ok(overlayText.includes("6 из 6"));
  assert.ok(overlayText.includes("0/2 assignments published before handoff"));
  assert.ok(overlayText.includes("9e0c954b5a1b9feedcbdd862b8be1ee860add869"));

  const markdown = renderMarkdown(map);
  assert.ok(markdown.includes("## Overlays"));
  assert.ok(markdown.includes("correction-48-ab-same-task-coverage"));
  assert.ok(markdown.includes("correction-first-candidate-vs-reader"));
  assert.ok(markdown.includes("same task and prompt"));
  const detailsMd = renderDetailsMarkdown(map);
  assert.ok(detailsMd.includes("## Overlays"));
  assert.ok(detailsMd.includes("correction-neg-48-ab-one-pair"));
  const fullMd = renderMarkdown(buildComparisonMap({ ...base, overlays: [overlay] }, { view: "full" }));
  assert.ok(fullMd.includes("## Overlays"));

  // deterministic ordering independent of input order
  const second = {
    schema: "arc-loop-audit.overlay",
    schemaVersion: 1,
    id: "aaa-overlay",
    entries: [
      {
        id: "z-entry",
        target: { kind: "frozen-cell", column: "44", row: "agent.orients" },
        original: "🟢",
        correction: "Explicit frozen-cell correction note.",
        basis: "judgment",
        sourceRefs: [
          {
            repo: "VanDalkvist/arc-loop",
            ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
            path: "docs/research/2026-12-28/first-plugin-audit/issues.md",
            section: "P1",
          },
        ],
      },
      {
        id: "a-entry",
        target: { kind: "negative", id: "neg-40-partial-coverage" },
        original: "У 40 неполное покрытие: нет полного raw-покрытия.",
        correction: "Coverage limit remains explicit.",
        basis: "judgment",
        sourceRefs: [
          {
            repo: "VanDalkvist/arc-loop",
            ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
            path: "docs/research/2026-12-28/first-plugin-audit/issues.md",
            section: "P1",
          },
        ],
      },
    ],
  };
  const orderedA = buildComparisonMap({ ...base, overlays: [overlay, second] });
  const orderedB = buildComparisonMap({ ...base, overlays: [second, overlay] });
  assert.equal(canonicalJson(orderedA), canonicalJson(orderedB));
  assert.deepEqual(orderedA.overlays.map((entry) => entry.id), ["aaa-overlay", "historical-overlay-2026-12-28-v1"]);
  assert.deepEqual(orderedA.overlays[0].entries.map((entry) => entry.id), ["a-entry", "z-entry"]);
});

test("overlay validation rejects bad targets, bases, duplicates and privacy violations without echo", () => {
  const base = baseInput();
  const validEntry = {
    id: "entry-1",
    target: { kind: "negative", id: "neg-40-partial-coverage" },
    original: "У 40 неполное покрытие: нет полного raw-покрытия.",
    correction: "Neutral correction statement.",
    basis: "judgment",
    sourceRefs: [
      {
        repo: "VanDalkvist/arc-loop",
        ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
        path: "docs/research/2026-12-28/first-plugin-audit/issues.md",
        section: "P1",
      },
    ],
  };
  const overlay = (overrides = {}) => ({
    schema: "arc-loop-audit.overlay",
    schemaVersion: 1,
    id: "overlay-1",
    entries: [validEntry],
    ...overrides,
  });
  const build = (overlays) => buildComparisonMap({ ...base, overlays });
  assert.equal(build([overlay()]).overlays.length, 1);

  expectCode(() => build([overlay({ entries: [] })]), "INVALID_INPUT");
  expectCode(
    () => build([overlay({ entries: [{ ...validEntry, target: { kind: "negative", id: "missing-target" } }] })]),
    "INVALID_OVERLAY_TARGET",
  );
  expectCode(
    () => build([overlay({ entries: [{ ...validEntry, original: "wrong original" }] })]),
    "INVALID_OVERLAY_TARGET",
  );
  expectCode(
    () => build([overlay({ entries: [{ ...validEntry, target: { kind: "column-coverage", column: "48", field: "wrong" } }] })]),
    "INVALID_OVERLAY_TARGET",
  );
  expectCode(
    () => build([overlay({ entries: [{ ...validEntry, target: { kind: "frozen-cell", column: "44", row: "missing.row" } }] })]),
    "INVALID_OVERLAY_TARGET",
  );
  expectCode(
    () =>
      build([
        overlay({
          entries: [
            validEntry,
            { ...validEntry, id: "entry-2" },
          ],
        }),
      ]),
    "DUPLICATE_OVERLAY_TARGET",
  );
  expectCode(
    () => build([overlay({ id: "dup" }), overlay({ id: "dup" })]),
    "DUPLICATE_OVERLAY",
  );
  expectCode(
    () =>
      build([
        overlay({
          entries: [
            validEntry,
            { ...validEntry, id: "entry-1", target: { kind: "frozen-cell", column: "44", row: "agent.orients" }, original: "🟢" },
          ],
        }),
      ]),
    "DUPLICATE_OVERLAY_ENTRY",
  );
  expectCode(
    () =>
      build([
        overlay({
          base: {
            frozenSha256: "0000000000000000000000000000000000000000000000000000000000000000",
          },
        }),
      ]),
    "INVALID_OVERLAY_BASE",
  );
  expectCode(
    () =>
      build([
        overlay({
          base: {
            mapSha256: "0000000000000000000000000000000000000000000000000000000000000000",
          },
        }),
      ]),
    "INVALID_OVERLAY_BASE",
  );
  const canary = "OVERLAY_CANARY_9f2c";
  for (const correction of [
    `bad /Users/example/secret ${canary}`,
    `sk-live-${canary}`,
    `${canary}`,
    "bad%00control",
  ]) {
    let error = null;
    try {
      build([overlay({ entries: [{ ...validEntry, correction }] })]);
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof ReportInputError);
    assert.ok(["PRIVACY_VIOLATION", "LOCAL_PATH_NOT_ALLOWED"].includes(error.code));
    assert.equal(error.message.includes(canary), false);
    assert.equal(error.detail.includes(canary), false);
  }
  let sourceError = null;
  try {
    build([
      overlay({
        entries: [
          {
            ...validEntry,
            sourceRefs: [
              {
                repo: "VanDalkvist/arc-loop",
                ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
                path: "/Users/example/secret",
              },
            ],
          },
        ],
      }),
    ]);
  } catch (caught) {
    sourceError = caught;
  }
  assert.ok(sourceError instanceof ReportInputError);
  assert.equal(["LOCAL_PATH_NOT_ALLOWED", "PRIVACY_VIOLATION"].includes(sourceError.code), true);
  assert.equal(sourceError.message.includes("/Users/example/secret"), false);
});

test("metric units classify count suffix before token prefix and time fallbacks as ms", () => {
  const records = positiveAtifRecords();
  const metaExt = records[0].meta.extensions[NS];
  const template = structuredClone(
    metaExt.metrics.find((entry) => entry.metric === "tokens.totalTokens"),
  );
  metaExt.metrics.push({
    ...template,
    id: "total:tokens.totalFormulaMismatchCount",
    metric: "tokens.totalFormulaMismatchCount",
    value: 0,
    address: {
      ...template.address,
      field: "tokens.totalFormulaMismatchCount",
    },
  });
  const map = buildComparisonMap(
    portableInput({ rowId: "units", label: "units", role: "worker", atif: records }),
  );
  const metricRows = map.rows.filter((row) => row.axis?.kind === "metric");
  const mismatch = metricRows.find(
    (row) => row.axis.metric === "tokens.totalFormulaMismatchCount",
  );
  assert.ok(mismatch);
  assert.equal(mismatch.axis.unit, "count");
  assert.ok(mismatch.title.includes("unit=count"));
  const wall = metricRows.find((row) => row.axis.metric === "time.wall");
  assert.ok(wall);
  assert.equal(wall.axis.unit, "ms");
  const wait = metricRows.find((row) => row.axis.metric === "time.wait");
  assert.ok(wait);
  assert.equal(wait.axis.unit, "ms");
});

test("detail IDs length-prefix column and row so colon-containing frozen IDs cannot collide", () => {
  const frozen = {
    columns: [{ id: "session", label: "Frozen session", order: 0, frozen: true }],
    rows: [{ id: "s1:fact:entries.total", title: "Colon trap row", order: 1 }],
    cells: [
      {
        column: "session",
        row: "s1:fact:entries.total",
        state: "observed",
        basis: "judgment",
        value: "frozen-value",
        address: {
          sourceKind: "published-map",
          sourceId: "synthetic-frozen",
          field: "colon-trap",
        },
      },
    ],
  };
  const map = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
    frozen,
    sessions: [
      {
        rowId: "s1",
        label: "s1",
        role: "reviewer",
        atif: positiveAtifRecords(),
      },
    ],
  });
  const detailIds = map.details.facts.map((fact) => fact.detailId);
  assert.equal(new Set(detailIds).size, detailIds.length);
  const frozenId = detailIdFor("session", "s1:fact:entries.total");
  const dynamicId = detailIdFor("session:s1", "fact:entries.total");
  assert.notEqual(frozenId, dynamicId);
  assert.equal(map.details.facts.filter((fact) => fact.detailId === frozenId).length, 1);
  assert.equal(map.details.facts.filter((fact) => fact.detailId === dynamicId).length, 1);
  assert.equal(
    map.details.facts.find((fact) => fact.detailId === frozenId).value,
    "frozen-value",
  );
  const dynamicCell = cellOf(map, "session:s1", "fact:entries.total");
  assert.equal(dynamicCell.detailId, dynamicId);
  const filtered = renderDetailsMarkdown(map, { detailId: frozenId });
  assert.ok(filtered.includes("matched facts: 1 of "));
  assert.ok(filtered.includes("frozen-value"));
});

test("overlay target identity distinguishes colon-containing frozen column/row pairs", () => {
  const frozen = {
    columns: [
      { id: "col:on", label: "Colon on", order: 0, frozen: true },
      { id: "col", label: "Col", order: 1, frozen: true },
    ],
    rows: [
      { id: "r", title: "R", order: 1 },
      { id: "on:r", title: "On r", order: 2 },
    ],
    cells: [
      {
        column: "col:on",
        row: "r",
        state: "observed",
        basis: "judgment",
        value: "left",
        address: {
          sourceKind: "published-map",
          sourceId: "synthetic-frozen",
          field: "left",
        },
      },
      {
        column: "col",
        row: "on:r",
        state: "observed",
        basis: "judgment",
        value: "right",
        address: {
          sourceKind: "published-map",
          sourceId: "synthetic-frozen",
          field: "right",
        },
      },
    ],
  };
  const overlay = {
    schema: "arc-loop-audit.overlay",
    schemaVersion: 1,
    id: "colon-targets",
    entries: [
      {
        id: "entry-left",
        target: { kind: "frozen-cell", column: "col:on", row: "r" },
        original: "left",
        correction: "corrected left",
        basis: "judgment",
        sourceRefs: [{ repo: "synthetic", ref: "fixture", path: "synthetic/left.md" }],
      },
      {
        id: "entry-right",
        target: { kind: "frozen-cell", column: "col", row: "on:r" },
        original: "right",
        correction: "corrected right",
        basis: "judgment",
        sourceRefs: [{ repo: "synthetic", ref: "fixture", path: "synthetic/right.md" }],
      },
    ],
  };
  const map = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
    frozen,
    overlays: [overlay],
  });
  assert.equal(map.overlays.length, 1);
  assert.deepEqual(
    map.overlays[0].entries.map((entry) => entry.id),
    ["entry-left", "entry-right"],
  );
});

test(
  "producer paging continuation is accepted only after bounded canonical safe-metadata decode",
  {
    skip: PAGING_DECODER_AVAILABLE
      ? false
      : "installed pi-durable-audit decoder predates 0.3.0",
  },
  () => {
    const encodeCanonical = (value) =>
      Buffer.from(canonicalJson(value), "utf8").toString("base64url");
    const encodeRaw = (text) => Buffer.from(text, "utf8").toString("base64url");
    const producerContinuation = positivePagingContinuation();
    const decodedContinuationText = Buffer.from(
      producerContinuation,
      "base64url",
    ).toString("utf8");
    assert.equal(
      decodedContinuationText,
      canonicalJson(JSON.parse(decodedContinuationText)),
    );

    const pagedRecords = positiveAtifRecordsWithPaging();
    const decoded = decodeAtifAuditDocument(pagedRecords);
    assert.equal(decoded.ok, true);
    assert.equal(decoded.document.audit.paging.continuation, producerContinuation);
    const map = buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: SCHEMA.reportInputVersion,
      sessions: [{ rowId: "paged", label: "paged", role: "reviewer", atif: pagedRecords }],
    });
    assert.equal(map.schema, SCHEMA.map);
    assert.equal(map.view, "compact");
    assert.equal(map.sessions.length, 1);
    assert.equal(map.sessions[0].status, "ok");
    assert.ok(map.details.facts.length > 0);
    assert.ok(renderMarkdown(map).includes("# Arc Loop Audit Compact Comparison Map"));
    assert.ok(renderDetailsMarkdown(map).includes("# Arc Loop Audit Details Drill-Down"));

    const nullContinuation = buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: SCHEMA.reportInputVersion,
      sessions: [
        {
          rowId: "paged-null",
          label: "paged-null",
          role: "reviewer",
          atif: positiveAtifRecordsWithPaging(null),
        },
      ],
    });
    assert.equal(nullContinuation.sessions[0].status, "ok");

    const canonicalBase = Buffer.from('{"v":1}', "utf8").toString("base64url");
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    const lastIndex = alphabet.indexOf(canonicalBase.at(-1));
    const nonCanonicalRoundtrip =
      canonicalBase.slice(0, -1) + alphabet[lastIndex ^ 1];
    assert.notEqual(nonCanonicalRoundtrip, canonicalBase);
    assert.equal(
      Buffer.from(nonCanonicalRoundtrip, "base64url").toString("utf8"),
      '{"v":1}',
    );

    const negativeCases = [
      [
        encodeCanonical({ v: 1, secret: "/Users/example/CANARY_PAGING_PATH" }),
        ["CANARY_PAGING_PATH"],
      ],
      [
        encodeCanonical({ v: 1, content: "free text with spaces" }),
        ["free text with spaces"],
      ],
      [
        encodeCanonical({ v: 1, token: "sk-live-CANARYPAGINGCREDENTIAL123456" }),
        ["CANARYPAGINGCREDENTIAL"],
      ],
      [
        encodeRaw('{"v":1,"x":"/Users/example/CANARY_DUP_PATH","x":"safe"}'),
        ["CANARY_DUP_PATH"],
      ],
      [
        encodeRaw('{"v":1,"x":"sk-live-CANARYDUPCREDENTIAL123456","x":"safe"}'),
        ["CANARYDUPCREDENTIAL"],
      ],
      [encodeRaw('{"v": 1, "x": "safe"}'), []],
      [encodeRaw('{"x":"safe","v":1}'), []],
      [encodeRaw('\uFEFF{"v":1}'), []],
      ["AAAA", []],
      [nonCanonicalRoundtrip, []],
    ];
    for (const [token, markers] of negativeCases) {
      let caught;
      try {
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: SCHEMA.reportInputVersion,
          sessions: [
            {
              rowId: "paged",
              label: "paged",
              role: "reviewer",
              atif: positiveAtifRecordsWithPaging(token),
            },
          ],
        });
      } catch (error) {
        caught = error;
      }
      assert.ok(caught instanceof ReportInputError);
      assert.equal(caught.code, "PRIVACY_VIOLATION");
      const serialized = JSON.stringify(caught);
      assert.equal(serialized.includes(token), false);
      for (const marker of markers) {
        assert.equal(serialized.includes(marker), false);
      }
    }

    const outsideToken = encodeCanonical({ v: 1, id: "CANARY_OUTSIDE_PAGING" });
    const outsideRecords = positiveAtifRecordsWithPaging();
    outsideRecords[1].trajectory.extensions[NS] = {
      ...outsideRecords[1].trajectory.extensions[NS],
      continuation: outsideToken,
    };
    for (const atif of [
      positiveAtifRecordsWithPaging(7),
      positiveAtifRecordsWithPaging("bad!"),
      outsideRecords,
    ]) {
      let caught;
      try {
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: SCHEMA.reportInputVersion,
          sessions: [{ rowId: "paged", label: "paged", role: "reviewer", atif }],
        });
      } catch (error) {
        caught = error;
      }
      assert.ok(caught instanceof ReportInputError);
      assert.equal(
        ["INVALID_ATIF_DOCUMENT", "PRIVACY_VIOLATION"].includes(caught.code),
        true,
      );
      const serialized = JSON.stringify(caught);
      assert.equal(serialized.includes("CANARY_OUTSIDE_PAGING"), false);
      assert.equal(serialized.includes(outsideToken), false);
      assert.equal(serialized.includes("bad!"), false);
    }
  },
);

test(
  "paged chain composes one logical column with cross-window pair, ledger once and preserved coverage",
  { skip: HAS_COMPOSE_API ? false : "installed producer lacks pi-durable-audit/compose" },
  () => {
    const pages = positivePagedChainPages();
    const input = {
      schema: SCHEMA.reportInput,
      schemaVersion: SCHEMA.reportInputVersion,
      sessions: [{ rowId: "chain-1", label: "chain", role: "main", pages }],
    };
    const map = buildComparisonMap(input);
    assert.equal(map.view, "compact");
    assert.equal(map.columns.length, 1);
    assert.equal(map.columns[0].id, "session:chain");
    assert.equal(map.columns[0].source.kind, "atif-paged-chain");
    assert.equal(map.columns[0].pageCount, 2);
    assert.equal(map.rows.some((row) => row.axis?.kind === "frozen"), false);
    assert.equal(map.sessions.length, 1);
    const session = map.sessions[0];
    assert.equal(session.mode, "paged-chain");
    assert.equal(session.pageCount, 2);
    assert.equal(session.paging.complete, true);
    assert.equal(session.paging.sourceId, null);
    assert.equal(session.paging.ledgerPolicy, "once-first-page");
    assert.equal(Object.hasOwn(session.paging, "continuation"), false);
    assert.equal(JSON.stringify(session).includes("call-cross"), false);
    assert.equal(session.entryCount, 4);
    assert.equal(session.taskCount, 2);
    assert.equal(session.threadCount, 1);
    assert.equal(session.threads[0].entries, 4);
    assert.equal(session.threads[0].tasks, 2);
    assert.equal(session.threads[0].window.entries.observed, 4);
    assert.equal(session.threads[0].window.entries.threadComplete, true);
    assert.equal(session.threads[0].window.tasks.observed, 2);
    assert.equal(session.threads[0].truncation.entries, false);
    assert.equal(session.status, "ok");

    const facts = map.details.facts;
    const factIds = facts.map((fact) => fact.detailId);
    assert.equal(new Set(factIds).size, factIds.length);
    const totalPairs = facts.find((fact) => fact.sourceRowId === "fact:toolPairs.matched");
    assert.ok(totalPairs);
    assert.equal(totalPairs.state, "observed");
    assert.equal(totalPairs.value, 1);
    assert.deepEqual(totalPairs.coverage, { observed: 1, total: 1 });
    const taskFacts = facts.filter((fact) => fact.sourceRowId.startsWith("task:1:"));
    assert.equal(taskFacts.length, 2);
    const ledgerFacts = facts.filter((fact) => fact.sourceRowId === "ledger:1");
    assert.equal(ledgerFacts.length, 1);
    assert.equal(ledgerFacts[0].value.modelUsages.length, 1);

    for (const cell of map.cells) {
      if (cell.kind === "fact") assert.ok(factIds.includes(cell.detailId));
      if (cell.kind === "group") {
        for (const id of cell.detailIds) assert.ok(factIds.includes(id));
      }
    }
    const markdown = renderMarkdown(map);
    assert.ok(markdown.includes("producer-paged pages"));
    assert.ok(markdown.includes("composePagedAudit"));
    assert.equal(/continuation/i.test(session.paging ? JSON.stringify(session.paging) : ""), false);
    const chainContinuation = pagedPageExt(pages[0], "meta").paging.continuation;
    assert.equal(typeof chainContinuation, "string");
    assert.equal(JSON.stringify(map).includes(chainContinuation), false);
    assert.equal(markdown.includes(chainContinuation), false);
    const detailsMd = renderDetailsMarkdown(map);
    assert.ok(detailsMd.includes("## Sessions"));
    assert.equal(detailsMd.includes(chainContinuation), false);

    const repeat = buildComparisonMap(input);
    assert.equal(canonicalJson(repeat), canonicalJson(map));
    assert.equal(renderMarkdown(repeat), markdown);
    assert.equal(renderDetailsMarkdown(repeat), detailsMd);

    const frozen = defaultFrozenInput();
    const overlay = defaultHistoricalOverlay();
    const withFrozen = buildComparisonMap({ ...input, frozen, overlays: [overlay] });
    assert.equal(withFrozen.columns.length, 10);
    assert.equal(withFrozen.columns.filter((column) => column.frozen === true).length, 9);
    assert.equal(withFrozen.columns[9].id, "session:chain");
    assert.equal(withFrozen.frozenSha256, FROZEN_SHA256);
    assert.equal(canonicalJson(withFrozen.negatives), canonicalJson(frozen.negatives));
    assert.equal(canonicalJson(withFrozen.cells.slice(0, frozen.cells.length)), canonicalJson(frozen.cells));
    assert.equal(withFrozen.overlays.length, 1);
    assert.equal(withFrozen.overlays[0].entries.length, 3);
    assert.equal(withFrozen.overlaySha256.length, 64);
    assert.equal(withFrozen.details.facts.length, facts.length + frozen.cells.length);

    const singlePage = buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: SCHEMA.reportInputVersion,
      sessions: [{ rowId: "single-page", label: "single", role: "main", atif: pages[0] }],
    });
    assert.equal(singlePage.columns[0].source.kind, "atif");
    assert.equal(Object.hasOwn(singlePage.columns[0], "pageCount"), false);
    assert.equal(singlePage.sessions[0].mode, undefined);
    assert.equal(singlePage.sessions[0].entryCount, 2);
  },
);

test(
  "paged chain preserves merged entries/tasks beyond single-document 500/512 caps without re-encoding",
  { skip: HAS_COMPOSE_API ? false : "installed producer lacks pi-durable-audit/compose" },
  () => {
    const pages = positivePagedChainPages({
      firstEntries: 500,
      secondEntries: 10,
      firstTasks: 512,
      secondTasks: 10,
    });
    const map = buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: SCHEMA.reportInputVersion,
      sessions: [{ rowId: "chain-big", label: "big", role: "main", pages }],
    });
    assert.equal(map.columns.length, 1);
    assert.equal(map.columns[0].pageCount, 2);
    assert.equal(map.sessions[0].entryCount, 510);
    assert.equal(map.sessions[0].taskCount, 522);
    assert.equal(map.sessions[0].threads[0].entries, 510);
    assert.equal(map.sessions[0].threads[0].tasks, 522);
    assert.equal(map.sessions[0].threads[0].window.entries.total, 510);
    const facts = map.details.facts;
    assert.equal(facts.filter((fact) => fact.sourceRowId.startsWith("task:1:")).length, 522);
    assert.equal(new Set(facts.map((fact) => fact.detailId)).size, facts.length);
    assert.equal(facts.find((fact) => fact.sourceRowId === "fact:toolPairs.matched").value, 1);
  },
);

test(
  "paged chains reject duplicate, overlap, mismatch, ledger and malformed pages safely without echo",
  { skip: HAS_COMPOSE_API ? false : "installed producer lacks pi-durable-audit/compose" },
  () => {
    const build = (sessions) =>
      buildComparisonMap({
        schema: SCHEMA.reportInput,
        schemaVersion: SCHEMA.reportInputVersion,
        sessions,
      });
    const chain = (pages, extra = {}) => ({
      rowId: "chain-bad",
      label: "bad",
      role: "main",
      pages,
      ...extra,
    });
    expectCode(() => build([chain(clonePagedChain(), { atif: positiveAtifNdjson() })]), "INVALID_INPUT");
    expectCode(() => build([chain([])]), "INVALID_PAGED_CHAIN");
    const tooMany = Array.from({ length: 65 }, () => structuredClone(positivePagedChainPages()[0]));
    expectCode(() => build([chain(tooMany)]), "INVALID_PAGED_CHAIN");

    const nonPaged = mutatePagedChain((pages) => {
      delete pagedPageExt(pages[1], "meta").paging;
    });
    expectCode(() => build([chain(nonPaged)]), "INVALID_PAGED_CHAIN");

    const checkProducerRejection = (pages, expectedCode) => {
      let caught;
      try {
        build([chain(pages)]);
      } catch (error) {
        caught = error;
      }
      assert.ok(caught instanceof ReportInputError);
      assert.equal(caught.code, "INVALID_PAGED_CHAIN");
      assert.deepEqual(caught.findings, [{ code: expectedCode }]);
      assert.equal(JSON.stringify(caught).includes("call-cross"), false);
    };
    checkProducerRejection(
      mutatePagedChain((pages) => {
        pagedPageExt(pages[1], "thread").entries[0].id = "2";
      }),
      "DUPLICATE_ID",
    );
    checkProducerRejection(
      mutatePagedChain((pages) => {
        pagedPageExt(pages[1], "thread").window.entries.after = "1";
      }),
      "PAGE_CHAIN_MISMATCH",
    );
    checkProducerRejection(
      mutatePagedChain((pages) => {
        pagedPageExt(pages[1], "meta").source.inputSha256 = "a".repeat(64);
      }),
      "SOURCE_MISMATCH",
    );
    checkProducerRejection(
      mutatePagedChain((pages) => {
        pagedPageExt(pages[1], "thread").window.ledger.included = true;
      }),
      "LEDGER_DUPLICATE",
    );
    checkProducerRejection(
      mutatePagedChain((pages) => {
        pagedPageExt(pages[0], "thread").window.ledger.included = false;
      }),
      "LEDGER_MISSING",
    );
    checkProducerRejection(
      mutatePagedChain((pages) => {
        pagedPageExt(pages[1], "thread").thread.role = "worker";
      }),
      "THREAD_MISMATCH",
    );

    // Multi-thread page must be rejected before composition.
    const multiThread = clonePagedChain();
    const secondTrajectory = structuredClone(multiThread[1][1]);
    secondTrajectory.trajectory_id = "2";
    secondTrajectory.trajectory.extensions[NS].thread.id = "2";
    const secondSteps = multiThread[1].slice(2).map((record) => {
      const copy = structuredClone(record);
      copy.trajectory_id = "2";
      return copy;
    });
    multiThread[1] = [...multiThread[1], secondTrajectory, ...secondSteps];
    expectCode(() => build([chain(multiThread)]), "INVALID_PAGED_CHAIN");
  },
);

test(
  "paged chain pages pass the same privacy policy and fail closed without producer compose API",
  () => {
    const pages = mutatePagedChain((chainPages) => {
      chainPages[1][2].step.content = [{ type: "text", text: "CANARY_PAGED_CHAIN_STEP" }];
    });
    let caught;
    try {
      buildComparisonMap({
        schema: SCHEMA.reportInput,
        schemaVersion: SCHEMA.reportInputVersion,
        sessions: [{ rowId: "chain-privacy", pages }],
      });
    } catch (error) {
      caught = error;
    }
    assert.ok(caught instanceof ReportInputError);
    assert.ok(["PRIVACY_VIOLATION", "INVALID_ATIF_DOCUMENT"].includes(caught.code));
    assert.equal(JSON.stringify(caught).includes("CANARY_PAGED_CHAIN_STEP"), false);
    if (!HAS_COMPOSE_API) {
      let unavailable;
      try {
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: SCHEMA.reportInputVersion,
          sessions: [{ rowId: "chain-no-compose", pages: positivePagedChainPages() }],
        });
      } catch (error) {
        unavailable = error;
      }
      assert.ok(unavailable instanceof ReportInputError);
      if (PAGING_DECODER_AVAILABLE) {
        assert.equal(unavailable.code, "PRODUCER_COMPOSE_UNAVAILABLE");
      } else {
        assert.ok(
          ["INVALID_ATIF_DOCUMENT", "INVALID_PAGED_CHAIN"].includes(unavailable.code),
        );
      }
      assert.equal(JSON.stringify(unavailable).includes("CANARY_PAGED_CHAIN_STEP"), false);
    }
  },
);

test("schema constants and basis values are exported for integration", () => {
  assert.deepEqual([...STATE], [
    "observed",
    "partial",
    "not-observed",
    "unavailable",
    "unknown",
    "not-applicable",
    "unsupported",
  ]);
  assert.deepEqual([...BASIS], ["exact", "derived", "heuristic", "judgment"]);
  assert.equal(SCHEMA.reportInput, "arc-loop-audit.report-input");
  assert.equal(SCHEMA.reportInputVersion, 2);
  assert.equal(SCHEMA.map, "arc-loop-audit.map");
  assert.equal(SCHEMA.mapVersion, 2);
  assert.equal(SCHEMA.overlay, "arc-loop-audit.overlay");
  assert.equal(SCHEMA.overlayVersion, 1);
  assert.equal(OVERLAY_SCHEMA.schema, "arc-loop-audit.overlay");
  assert.equal(OVERLAY_SCHEMA.schemaVersion, 1);
  assert.equal(typeof canonicalJson, "function");
  assert.equal(typeof sha256Hex, "function");
  assert.equal(typeof renderDetailsMarkdown, "function");
  assert.equal(typeof defaultHistoricalOverlay, "function");
  assert.equal(HISTORICAL_OVERLAY_SOURCE.overlayId, "historical-overlay-2026-12-28-v1");
});
