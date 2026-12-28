import test from "node:test";
import assert from "node:assert/strict";

import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  decodeAtifAuditDocument,
} from "pi-durable-audit/schema";
import {
  buildComparisonMap,
  renderMarkdown,
  renderReport,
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
} from "./fixtures/atif.mjs";

const FROZEN_SHA256 =
  "d76d3122e2f83a40ec768a0787e4734b36ffd4665fe4a934275004b91dd1142c";
const BASE_CONTENT_SHA256 =
  "7be1aa66272136c626efe715086210ec125ec54cc6c3ac96a578d47dcabe09cc";
const EMPTY_FROZEN_SHA256 =
  "f17180ae132c1830dc69690527a38c4a975fc0c033ad44f6de017db0f0cc61e3";
const EMPTY_CONTENT_SHA256 =
  "57dfb6734ddf91f52a1fd2be5615c91748ccdd8279db4d947bb32f548d4b46f0";
const NS = ATIF_AUDIT_EXTENSION_NAMESPACE;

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
  return map.cells.find((cell) => cell.column === column && cell.row === row);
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

test("empty frozen base is default; published Arc Loop example snapshot is explicit opt-in with stable hashes", () => {
  const empty = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: SCHEMA.reportInputVersion,
  });
  assert.deepEqual(empty.columns, []);
  assert.deepEqual(empty.rows, []);
  assert.deepEqual(empty.cells, []);
  assert.deepEqual(empty.negatives, []);
  assert.equal(empty.frozenSha256, EMPTY_FROZEN_SHA256);
  assert.equal(empty.frozenSha256, sha256Hex(canonicalJson(emptyFrozenInput())));
  assert.equal(empty.contentSha256, EMPTY_CONTENT_SHA256);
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
  assert.equal(map.negatives.length, 11);
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.equal(map.schemaVersion, 1);
  assert.equal(map.frozenSha256, FROZEN_SHA256);
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson(input.frozen)));
  assert.equal(map.contentSha256, BASE_CONTENT_SHA256);
  assert.equal(canonicalJson(buildComparisonMap(baseInput())), canonicalJson(map));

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
  assert.match(markdown, /^# Arc Loop Audit Comparison Map/m);
  assert.match(markdown, /## Comparison map/);
  assert.match(markdown, /## Legacy negatives and boundaries/);
  assert.ok(markdown.includes(FROZEN_SHA256));
  assert.ok(markdown.includes("| Ориентируется в задаче | 🟡 | 🟢 | 🟡 |"));
});

test("ATIF v2.0 session column consumes producer facts/phases/tasks/ledger without recomputing analytics", () => {
  const map = buildComparisonMap(portableInput());
  assert.equal(map.frozenSha256, EMPTY_FROZEN_SHA256);
  assert.deepEqual(map.columns.map((column) => column.id), ["session:52"]);
  assert.equal(map.columns[0].frozen, false);
  assert.equal(map.columns[0].kind, "session");
  assert.equal(map.columns[0].status, "ok");
  assert.equal(map.columns[0].source.kind, "atif");
  assert.equal(map.columns[0].source.sha256.length, 64);

  const factRows = map.rows.filter((row) => row.group === "session facts");
  assert.equal(factRows.length, 15);
  assert.equal(map.rows.length, 15);
  assert.equal(map.cells.length, 15);
  assert.ok(map.rows.every((row) => row.id.startsWith("fact:") || row.id.startsWith("phase:") || row.id.startsWith("task:") || row.id.startsWith("ledger:")));
  assert.ok(!map.rows.some((row) => row.id === "agent.orients" || /Аудит/.test(row.title)));

  const tokens = cellOf(map, "session:52", "fact:tokens.totalTokens");
  assert.equal(tokens.state, "observed");
  assert.equal(tokens.basis, "derived");
  assert.equal(tokens.value, 735);
  assert.deepEqual(tokens.coverage, { observed: 2, total: 2 });
  assert.equal(tokens.role, "worker");
  assert.equal(tokens.source, "session");
  assert.equal(tokens.synthesized, false);
  assert.equal(tokens.address.sourceKind, "audit-document");
  assert.equal(tokens.address.rowId, "fact:tokens.totalTokens");
  assert.equal(tokens.method, "sum-stored-usage-v1");
  assert.match(tokens.boundary, /input\+output\+cacheRead\+cacheWrite/);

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
  const factLine = markdown.split("\n").find((line) => line.includes("| fact:tokens.reasoning |"));
  assert.ok(factLine);
  assert.ok(factLine.includes("| unknown |"));
  assert.equal(factLine.includes("| 0 |"), false);
});

test("explicit published example: mechanism rows stay unknown/null while ATIF facts fill dynamic cells", () => {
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
  assert.deepEqual(map.rows.slice(0, 46), before.rows);
  assert.deepEqual(map.cells.slice(0, 414), before.cells);
  assert.deepEqual(map.negatives, before.negatives);
  assert.equal(map.columns.length, 10);
  assert.equal(map.columns[9].id, "session:52");
  assert.equal(map.rows.length, 61);
  assert.equal(map.cells.length, 475);

  for (const row of before.rows) {
    const cell = cellOf(map, "session:52", row.id);
    assert.equal(cell.state, "unknown");
    assert.equal(cell.value, null);
    assert.equal(cell.coverage, null);
    assert.equal(cell.basis, "judgment");
    assert.equal(cell.synthesized, true);
    assert.equal(cell.address.rowId, row.id);
    assert.equal(cell.role, "worker");
  }
  const mechanism = cellOf(map, "session:52", "agent.independent-check");
  assert.equal(mechanism.state, "unknown");
  assert.equal(mechanism.value, null);
  assert.equal(cellOf(map, "session:52", "fact:tokens.totalTokens").value, 735);
  assert.equal(cellOf(map, "session:52", "fact:toolPairs.matched").value, 3);
  assert.equal(cellOf(map, "session:52", "fact:cost.payment").state, "unknown");

  const md = renderMarkdown(map);
  const rowLine = md.split("\n").find((line) => line.startsWith("| Ориентируется в задаче |"));
  assert.ok(rowLine);
  assert.equal(rowLine.split("|").at(-2).trim(), "?");
  assert.match(md, /unknown=49/);

  // Another session and an artifact keep the frozen part unchanged.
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
    assert.deepEqual(cellOf(withAnother, "session:52", oldCell.row), oldCell);
  }
});

test("unknown, not-applicable, unavailable and unsupported stay distinct and never become zero", () => {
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
  const unknown = cellOf(map, columnId, "fact:cost.payment");
  assert.equal(unknown.state, "unknown");
  assert.equal(unknown.value, null);
  const markdown = renderMarkdown(map);
  for (const state of STATE) assert.ok(markdown.includes(state));
  for (const symbol of ["🟢", "🟡", "○", "⛔", "?", "∅", "⚠"]) {
    if (symbol === "⚠") continue;
    assert.ok(markdown.includes(symbol), `missing ${symbol}`);
  }
  const unknownLine = markdown.split("\n").find((line) => line.includes("| fact:cost.payment |"));
  assert.ok(unknownLine);
  assert.ok(unknownLine.includes("| unknown |"));
  assert.equal(unknownLine.includes("| 0 |"), false);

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
  const frozenRow = cellOf(unsupportedMap, "session:unsupported-1", "agent.orients");
  assert.equal(frozenRow.state, "unsupported");
  assert.equal(frozenRow.value, null);
  assert.equal(frozenRow.synthesized, true);
  const unsupportedMd = renderMarkdown(unsupportedMap);
  const rowLine = unsupportedMd.split("\n").find((line) => line.startsWith("| Ориентируется в задаче |"));
  assert.equal(rowLine.split("|").at(-2).trim(), "⚠");
  assert.match(unsupportedMd, /unsupported=46/);
  assert.match(unsupportedMd, /- status: unsupported/);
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
  assert.deepEqual(map.rows, rowsWithoutArtifacts.rows);

  const markdown = renderMarkdown(map);
  const artifactsSection = markdown.slice(markdown.indexOf("## Artifacts"), markdown.indexOf("## Sessions"));
  const sessionsSection = markdown.slice(
    markdown.indexOf("## Sessions"),
    markdown.indexOf("## Unknown, not-applicable and unsupported"),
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
  assert.match(markdown, /^# Arc Loop Audit Comparison Map/m);
  assert.match(markdown, /- schema: arc-loop-audit.map v1/);
  assert.match(markdown, /- content sha256: [0-9a-f]{64}/);
  assert.match(markdown, /- frozen sha256: [0-9a-f]{64}/);
  assert.match(markdown, /- frozen source: VanDalkvist\/arc-loop@/);
  assert.ok(markdown.includes("## Dynamic columns"));
  assert.ok(markdown.includes("## Supplied cells and facts"));
  assert.ok(markdown.includes("## Sessions"));
  assert.ok(markdown.includes("Audit sha256"));
  assert.ok(markdown.includes("single public pi-durable-audit decoder"));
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
});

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
  assert.equal(SCHEMA.mapVersion, 1);
  assert.equal(typeof canonicalJson, "function");
  assert.equal(typeof sha256Hex, "function");
});
