import test from "node:test";
import assert from "node:assert/strict";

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
  completeSnapshot,
  emptyThreadSnapshot,
  noThreadsSnapshot,
  unsupportedSnapshot,
  allStatesProjection,
} from "./fixtures/synthetic.mjs";

const FROZEN_SHA256 =
  "d76d3122e2f83a40ec768a0787e4734b36ffd4665fe4a934275004b91dd1142c";
const BASE_CONTENT_SHA256 =
  "7be1aa66272136c626efe715086210ec125ec54cc6c3ac96a578d47dcabe09cc";
const EMPTY_FROZEN_SHA256 =
  "f17180ae132c1830dc69690527a38c4a975fc0c033ad44f6de017db0f0cc61e3";
const EMPTY_CONTENT_SHA256 =
  "57dfb6734ddf91f52a1fd2be5615c91748ccdd8279db4d947bb32f548d4b46f0";

const VALID_PROJECTION_SOURCE = {
  snapshotSchemaVersion: 1,
  kind: "synthetic-fixture",
  reader: "synthetic",
  inputFormatVersion: "pi-roam-1.12.0",
  storeSchemaVersion: 4,
  redaction: "metadata-only-allowlist",
  completeness: "partial",
  bounds: { maxThreads: 16, maxEntriesPerThread: 500, maxTasksPerThread: 64 },
  threadCount: 0,
};

function baseInput() {
  return { schema: SCHEMA.reportInput, schemaVersion: 1, frozen: defaultFrozenInput() };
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

test("published Arc Loop example snapshot (explicit opt-in): deterministic hash, 9 columns, 46 rows, 414 cells, legacy negatives", () => {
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
  assert.equal(renderMarkdown(buildComparisonMap(baseInput())), renderMarkdown(map));

  const second = buildComparisonMap(baseInput());
  assert.equal(canonicalJson(second), canonicalJson(map));
  assert.equal(second.contentSha256, map.contentSha256);

  // The published Arc Loop example snapshot is explicit opt-in only.
  const mapWithoutExplicitFrozen = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: 1,
  });
  assert.notEqual(canonicalJson(mapWithoutExplicitFrozen), canonicalJson(map));
  assert.deepEqual(mapWithoutExplicitFrozen.columns, []);
  assert.deepEqual(mapWithoutExplicitFrozen.rows, []);
  assert.deepEqual(mapWithoutExplicitFrozen.cells, []);
  assert.deepEqual(mapWithoutExplicitFrozen.negatives, []);
  assert.equal(mapWithoutExplicitFrozen.frozenSha256, EMPTY_FROZEN_SHA256);
  assert.equal(mapWithoutExplicitFrozen.frozenSha256, sha256Hex(canonicalJson(emptyFrozenInput())));
  assert.equal(mapWithoutExplicitFrozen.contentSha256, EMPTY_CONTENT_SHA256);
  const emptyMd = renderMarkdown(mapWithoutExplicitFrozen);
  assert.ok(emptyMd.includes("No columns supplied"));
  assert.equal(emptyMd.includes("Аудит"), false);

  // Published legacy symbols/states and boundaries survive unchanged.
  const observed = cellOf(map, "44", "agent.orients");
  assert.equal(observed.state, "observed");
  assert.equal(observed.value, "🟢");
  assert.equal(observed.address.sourceKind, "published-map");
  assert.equal(cellOf(map, "48", "agent.publishes-assignment").state, "failed");
  assert.equal(cellOf(map, "48", "agent.publishes-assignment").value, "🔴");
  assert.equal(cellOf(map, "39", "agent.receives-experience").state, "unknown");
  assert.equal(cellOf(map, "39", "agent.receives-experience").value, "?");
  assert.equal(
    cellOf(map, "39", "command.history").state,
    "unavailable-or-not-applicable",
  );
  assert.equal(cellOf(map, "39", "command.history").value, "—");
  for (const cell of map.cells) {
    assert.ok(cell.address && cell.basis && cell.state);
    assert.ok(cell.coverage && cell.role);
  }

  const negativeTexts = map.negatives.map((negative) => negative.text).join("\n");
  assert.match(negativeTexts, /Исходное назначение удалено/);
  assert.match(negativeTexts, /compare без review/);
  assert.match(negativeTexts, /0\/2 назначений/);
  assert.match(negativeTexts, /606\.112→264\.260/);
  assert.match(negativeTexts, /Не найдено ≠ было включено/);

  const markdown = renderMarkdown(map);
  assert.match(markdown, /^# Arc Loop Audit Comparison Map/m);
  assert.match(markdown, /## Comparison map/);
  assert.match(markdown, /## Legacy negatives and boundaries/);
  assert.ok(markdown.includes(FROZEN_SHA256));
  assert.ok(markdown.includes("| Ориентируется в задаче | 🟡 | 🟢 | 🟡 |"));
  assert.ok(markdown.includes("Аудит"));
});

test("frozen part stays byte/value-stable when sessions and artifacts are added", () => {
  const base = baseInput();
  const before = buildComparisonMap(base);
  const withSession = buildComparisonMap({
    ...base,
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", snapshot: completeSnapshot() },
    ],
  });
  const withArtifacts = buildComparisonMap({
    ...base,
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", snapshot: completeSnapshot() },
    ],
    artifacts: [
      {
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
      },
    ],
  });

  assert.equal(withSession.frozenSha256, before.frozenSha256);
  assert.equal(withArtifacts.frozenSha256, before.frozenSha256);
  assert.equal(withSession.frozenSha256, FROZEN_SHA256);
  assert.notEqual(withSession.contentSha256, before.contentSha256);
  assert.deepEqual(withSession.columns.slice(0, 9), before.columns);
  assert.deepEqual(withSession.rows.slice(0, 46), before.rows);
  assert.deepEqual(withSession.cells.slice(0, 414), before.cells);
  assert.deepEqual(withSession.negatives, before.negatives);
  assert.deepEqual(withArtifacts.cells.slice(0, 414), before.cells);

  // Appending another session column does not rewrite an existing dynamic column's cells.
  const twoSessions = buildComparisonMap({
    ...base,
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", snapshot: completeSnapshot() },
      { rowId: "arc-000053", label: "53", role: "reviewer", snapshot: emptyThreadSnapshot() },
    ],
  });
  assert.equal(twoSessions.frozenSha256, before.frozenSha256);
  assert.deepEqual(twoSessions.columns.slice(0, 10), withSession.columns);
  for (const oldCell of withSession.cells.filter((cell) => cell.column === "session:52")) {
    const now = cellOf(twoSessions, oldCell.column, oldCell.row);
    assert.deepEqual(now, oldCell);
  }
  assert.equal(
    cellOf(twoSessions, "session:52", "fact:state.observed"),
    undefined,
  );
  assert.equal(cellOf(twoSessions, "session:53", "fact:entries.total").state, "observed");
  assert.equal(cellOf(twoSessions, "session:53", "fact:entries.total").value, 0);
  assert.equal(cellOf(twoSessions, "session:53", "agent.orients").state, "unknown");
});

test("without explicit frozen: portable session column only, no Arc Loop 46 rows or 9 columns", () => {
  const map = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: 1,
    sessions: [
      { rowId: "arc-000052", label: "52", role: "worker", snapshot: completeSnapshot() },
    ],
  });
  assert.equal(map.frozenSha256, EMPTY_FROZEN_SHA256);
  assert.equal(map.columns.length, 1);
  assert.equal(map.columns[0].id, "session:52");
  assert.equal(map.columns[0].frozen, false);
  assert.equal(map.columns.some((column) => ["39", "40", "41", "43", "47", "44", "49", "48", "audit"].includes(column.id)), false);
  assert.equal(map.rows.length, 75);
  assert.ok(map.rows.every((row) => row.id.startsWith("fact:") && row.group === "session facts"));
  assert.equal(map.cells.length, 75);
  assert.ok(map.cells.every((cell) => cell.row.startsWith("fact:")));
  assert.equal(cellOf(map, "session:52", "fact:entries.total").value, 10);
  assert.equal(cellOf(map, "session:52", "fact:toolPairs.matched").value, 3);
  assert.equal(cellOf(map, "session:52", "fact:tokens.totalTokens").value, 735);
  assert.equal(cellOf(map, "session:52", "fact:cost.total").value, 0.75);
  assert.equal(cellOf(map, "session:52", "fact:cost.payment").state, "unknown");
  assert.equal(cellOf(map, "session:52", "fact:cost.payment").value, null);
  assert.equal(map.negatives.length, 0);

  const markdown = renderMarkdown(map);
  assert.equal(markdown.includes("Ориентируется в задаче"), false);
  assert.equal(markdown.includes("| Аудит |"), false);
  assert.equal(markdown.includes("46 rows"), false);
  assert.ok(markdown.includes("session:52"));
  assert.ok(markdown.includes("fact:tokens.totalTokens"));
  assert.ok(markdown.includes("fact:cost.payment"));
  const paymentLine = markdown.split("\n").find((line) => line.includes("| fact:cost.payment |"));
  assert.ok(paymentLine);
  assert.ok(paymentLine.includes("| unknown |"));
  assert.equal(paymentLine.includes("| 0 |"), false);
  assert.match(markdown, /## Dynamic columns/);
  assert.match(markdown, /## Sessions/);
});

test("session column is generated from a portable snapshot without Pi or manual rows", () => {
  const input = {
    ...baseInput(),
    sessions: [
      {
        rowId: "arc-000052",
        label: "52",
        role: "worker",
        snapshot: completeSnapshot(),
      },
    ],
  };
  const map = buildComparisonMap(input);
  assert.equal(map.columns.length, 10);
  const column = map.columns[9];
  assert.equal(column.id, "session:52");
  assert.equal(column.label, "52");
  assert.equal(column.frozen, false);
  assert.equal(column.kind, "session");
  assert.equal(column.role, "worker");
  assert.equal(column.status, "observed");
  assert.equal(column.order, 9);

  assert.equal(map.rows.length, 121);
  assert.equal(map.cells.length, 535);
  assert.equal(map.sessions.length, 1);
  assert.equal(map.sessions[0].column, "session:52");
  assert.equal(map.sessions[0].rowId, "arc-000052");
  assert.equal(map.sessions[0].status, "observed");
  assert.equal(map.sessions[0].projectionSha256.length, 64);

  const factRows = map.rows.filter((row) => row.group === "session facts");
  assert.equal(factRows.length, 75);
  assert.ok(map.rows.indexOf(factRows[0]) >= 46);
  assert.ok(factRows.every((row, index) => index === 0 || row.order > factRows[index - 1].order));

  const entries = cellOf(map, "session:52", "fact:entries.total");
  assert.equal(entries.state, "observed");
  assert.equal(entries.basis, "exact");
  assert.equal(entries.value, 10);
  assert.deepEqual(entries.coverage, { observed: 10, total: 10 });
  assert.equal(entries.role, "worker");
  assert.equal(entries.source, "session");
  assert.equal(entries.synthesized, false);
  assert.equal(entries.address.sourceKind, "portable-snapshot");
  assert.equal(entries.address.rowId, "fact:entries.total");
  assert.equal(entries.boundary, "entry counts by kind in the bounded snapshot");

  const threadEntries = cellOf(
    map,
    "session:52",
    "fact:thread:thread-synthetic-1:entries.total",
  );
  assert.equal(threadEntries.value, 10);
  assert.equal(threadEntries.address.threadId, "thread-synthetic-1");
  assert.equal(threadEntries.address.rowId, "fact:thread:thread-synthetic-1:entries.total");

  const matchedPairs = cellOf(map, "session:52", "fact:toolPairs.matched");
  assert.equal(matchedPairs.state, "observed");
  assert.equal(matchedPairs.value, 3);
  assert.equal(matchedPairs.address.rowId, "fact:toolPairs.matched");

  const tokens = cellOf(map, "session:52", "fact:tokens.totalTokens");
  assert.equal(tokens.state, "partial");
  assert.equal(tokens.value, 735);
  assert.deepEqual(tokens.coverage, { observed: 2, total: 3 });
  assert.equal(tokens.boundary, "input+output+cacheRead+cacheWrite; do not add subsets again");

  const cost = cellOf(map, "session:52", "fact:cost.total");
  assert.equal(cost.value, 0.75);
  assert.match(cost.boundary, /catalog estimate, not payment/);
  const payment = cellOf(map, "session:52", "fact:cost.payment");
  assert.equal(payment.state, "unknown");
  assert.equal(payment.value, null);
  assert.match(payment.boundary, /payment is not derived/);

  const placeholder = cellOf(map, "session:52", "fact:usage.placeholderCount");
  assert.equal(placeholder.value, 1);
  assert.equal(placeholder.basis, "derived");

  const ledger = cellOf(
    map,
    "session:52",
    "fact:thread:thread-synthetic-1:ledger.models.totalTokens",
  );
  assert.equal(ledger.value, 1000);
  assert.match(ledger.boundary, /cumulative ledger total/);

  // Frozen capability rows are synthesized unknown (null value), not zero/success.
  const frozenRow = cellOf(map, "session:52", "agent.orients");
  assert.equal(frozenRow.state, "unknown");
  assert.equal(frozenRow.basis, "judgment");
  assert.equal(frozenRow.value, null);
  assert.equal(frozenRow.coverage, null);
  assert.equal(frozenRow.synthesized, true);
  assert.equal(frozenRow.address.sourceKind, "report");
  assert.equal(frozenRow.address.rowId, "agent.orients");
  assert.equal(frozenRow.role, "worker");

  const factsMd = renderMarkdown(map);
  assert.match(factsMd, /## Dynamic columns/);
  assert.match(factsMd, /## Supplied cells and facts/);
  assert.match(factsMd, /## Sessions/);
  assert.ok(factsMd.includes("session:52"));
  assert.ok(factsMd.includes("fact:tokens.totalTokens"));
  assert.ok(factsMd.includes("735"));
  assert.match(factsMd, /catalog estimate, not payment/);
});

test("missing data stays unknown/unsupported with null value and is never emitted as zero", () => {
  const input = {
    ...baseInput(),
    sessions: [{ rowId: "empty-1", label: "empty-1", snapshot: noThreadsSnapshot() }],
  };
  const map = buildComparisonMap(input);
  const column = map.columns.find((entry) => entry.id === "session:empty-1");
  assert.equal(column.status, "unknown");
  const dynamicCells = map.cells.filter((cell) => cell.column === "session:empty-1");
  assert.ok(dynamicCells.length >= 46);
  for (const cell of dynamicCells) {
    assert.equal(cell.state, "unknown");
    assert.equal(cell.value, null);
  }
  const markdown = renderMarkdown(map);
  assert.match(markdown, /unknown=\d+/);
  assert.ok(markdown.includes("## Unknown, not-applicable and unsupported"));
  // Every synthesized frozen-row cell renders `?`, never 0.
  const rowLine = markdown.split("\n").find((line) => line.startsWith("| Ориентируется в задаче |"));
  assert.ok(rowLine);
  assert.equal(rowLine.split("|").at(-2).trim(), "?");
  assert.ok(!rowLine.includes("| 0 |"));

  // Empty thread: genuine observed zero is allowed, not-applicable/not-observed stay distinct from zero.
  const emptyThread = buildComparisonMap({
    ...baseInput(),
    sessions: [{ rowId: "empty-thread", snapshot: emptyThreadSnapshot() }],
  });
  assert.equal(cellOf(emptyThread, "session:empty-thread", "fact:entries.total").value, 0);
  assert.equal(cellOf(emptyThread, "session:empty-thread", "fact:entries.total").state, "observed");
  const notApplicable = cellOf(emptyThread, "session:empty-thread", "fact:tokens.output");
  assert.equal(notApplicable.state, "not-applicable");
  assert.equal(notApplicable.value, null);
  const notObserved = cellOf(
    emptyThread,
    "session:empty-thread",
    "fact:thread:thread-empty-1:ledger.present",
  );
  assert.equal(notObserved.state, "not-observed");
  assert.equal(notObserved.value, null);
  const emptyMd = renderMarkdown(emptyThread);
  assert.ok(emptyMd.includes("∅"));
  assert.ok(emptyMd.includes("○"));
  assert.match(emptyMd, /not-applicable=22/);
  assert.match(emptyMd, /not-observed=1/);
  assert.ok(emptyMd.includes("Agent-session evidence comes only from structured portable projection cells"));
});

test("unsupported projection marks synthesized cells unsupported, distinct from unknown/zero", () => {
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [{ rowId: "unsupported-1", snapshot: unsupportedSnapshot() }],
  });
  const column = map.columns.find((entry) => entry.id === "session:unsupported-1");
  assert.equal(column.status, "unsupported");
  const dynamicCells = map.cells.filter((cell) => cell.column === "session:unsupported-1");
  assert.equal(dynamicCells.length, 46);
  for (const cell of dynamicCells) {
    assert.equal(cell.state, "unsupported");
    assert.equal(cell.value, null);
  }
  const markdown = renderMarkdown(map);
  const rowLine = markdown.split("\n").find((line) => line.startsWith("| Ориентируется в задаче |"));
  assert.equal(rowLine.split("|").at(-2).trim(), "⚠");
  assert.match(markdown, /session:unsupported-1: observed=0, partial=0, not-observed=0, unavailable=0, unknown=0, not-applicable=0, unsupported=46/);
  assert.match(markdown, /- status: unsupported/);
  assert.match(markdown, /unsupported rows: agent\.orients/);
});

test("all projection states stay distinct in data and Markdown, unknown values never become zero", () => {
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [{ rowId: "states-1", projection: allStatesProjection() }],
  });
  const columnId = "session:states-1";
  for (const state of STATE) {
    const cell = map.cells.find(
      (entry) => entry.column === columnId && entry.state === state && entry.row.startsWith("fact:"),
    );
    assert.ok(cell, `missing state ${state}`);
    if (state === "observed" || state === "partial") {
      assert.equal(typeof cell.value, "number");
    } else {
      assert.equal(cell.value, null);
      assert.ok(!String(cell.value).includes("0"));
    }
  }
  const observed = cellOf(map, columnId, "fact:state.observed");
  assert.equal(observed.value, 5);
  const unknown = cellOf(map, columnId, "fact:state.unknown");
  assert.equal(unknown.value, null);
  assert.notEqual(unknown.state, "not-applicable");
  assert.notEqual(unknown.state, "unsupported");
  const markdown = renderMarkdown(map);
  for (const state of STATE) {
    assert.ok(markdown.includes(state), `markdown missing state ${state}`);
  }
  const symbols = ["🟢", "🟡", "○", "⛔", "?", "∅", "⚠"];
  for (const symbol of symbols) assert.ok(markdown.includes(symbol), `markdown missing ${symbol}`);
  assert.ok(markdown.includes("| fact:state.unknown | unknown |"));
  assert.ok(!markdown.includes("| fact:state.unknown | unknown | 0 |"));
});

test("artifact facts stay in a separate section; explicit binding fills only the dynamic frozen cell", () => {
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
      { rowId: "arc-000052", label: "52", role: "worker", snapshot: completeSnapshot() },
    ],
    artifacts: [artifact, unbound],
  });
  assert.deepEqual(map.artifacts, [artifact, unbound]);
  assert.equal(map.columns.some((column) => column.id === "session:missing"), false);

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

  const frozenCell = cellOf(map, "44", "agent.independent-check");
  assert.equal(frozenCell.value, "🟢");
  assert.equal(frozenCell.address.sourceKind, "published-map");
  assert.equal(frozenCell.source, undefined);

  const sessionsIds = map.sessions.map((session) => session.column);
  assert.deepEqual(sessionsIds, ["session:52"]);
  assert.equal(map.sessions.some((session) => JSON.stringify(session).includes("art-1")), false);

  const markdown = renderMarkdown(map);
  const artifactsSection = markdown.slice(
    markdown.indexOf("## Artifacts"),
    markdown.indexOf("## Sessions"),
  );
  const sessionsSection = markdown.slice(
    markdown.indexOf("## Sessions"),
    markdown.indexOf("## Unknown, not-applicable and unsupported"),
  );
  assert.ok(artifactsSection.includes("art-1"));
  assert.ok(artifactsSection.includes("art-2"));
  assert.equal(sessionsSection.includes("art-1"), false);
  assert.ok(markdown.includes("Project artifacts are a separate evidence section"));

  // Artifact-only input never creates a dynamic column or session fact rows.
  const artifactOnly = buildComparisonMap({ ...baseInput(), artifacts: [artifact] });
  assert.equal(artifactOnly.columns.length, 9);
  assert.equal(artifactOnly.cells.length, 414);
  assert.equal(artifactOnly.sessions.length, 0);
  assert.deepEqual(artifactOnly.artifacts, [artifact]);
  assert.ok(renderMarkdown(artifactOnly).includes("| art-1 | assessment |"));
});

test("Markdown escapes untrusted labels/values and keeps headings/metadata deterministic", () => {
  const hostile = '<script>alert(1)</script> | [x](javascript:alert(1)) `code` *em* _u_';
  const map = buildComparisonMap({
    ...baseInput(),
    sessions: [
      {
        rowId: "arc-000052",
        label: "52 <b>|</b>",
        role: "worker",
        snapshot: completeSnapshot(),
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
  assert.ok(markdown.includes("52 &lt;b&gt;\\|&lt;/b&gt;"));
  assert.match(markdown, /^# Arc Loop Audit Comparison Map/m);
  assert.match(markdown, /- schema: arc-loop-audit.map v1/);
  assert.match(markdown, /- content sha256: [0-9a-f]{64}/);
  assert.match(markdown, /- frozen sha256: [0-9a-f]{64}/);
  assert.match(markdown, /- frozen source: VanDalkvist\/arc-loop@/);
});

test("input validation rejects raw fields, paths, invalid schemas and unknown-as-zero", () => {
  expectCode(
    () => buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: 2 }),
    "UNSUPPORTED_SCHEMA",
  );
  expectCode(() => buildComparisonMap({ schema: "wrong", schemaVersion: 1 }), "INVALID_SCHEMA");
  expectCode(() => buildComparisonMap(null), "INVALID_INPUT");
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        entries: [{ content: "raw" }],
      }),
    "RAW_FIELD_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          {
            id: "a1",
            kind: "assessment",
            state: "observed",
            basis: "judgment",
            value: "x",
            text: "raw artifact text is not accepted",
            address: { sourceKind: "artifact", sourceId: "a1" },
          },
        ],
      }),
    "INVALID_INPUT",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        sessions: [
          {
            rowId: "s1",
            label: "/Users/alice/private",
            snapshot: completeSnapshot(),
          },
        ],
      }),
    "LOCAL_PATH_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          {
            id: "a1",
            kind: "assessment",
            state: "unknown",
            basis: "judgment",
            value: 0,
            address: { sourceKind: "artifact", sourceId: "a1" },
          },
        ],
      }),
    "UNKNOWN_VALUE_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          {
            id: "a1",
            kind: "assessment",
            state: "observed",
            basis: "judgment",
            value: "/Users/alice/secret",
            address: { sourceKind: "artifact", sourceId: "a1" },
          },
        ],
      }),
    "LOCAL_PATH_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        sessions: [
          { rowId: "arc-000052", label: "52", snapshot: completeSnapshot() },
          { rowId: "arc-000052", label: "52", snapshot: completeSnapshot() },
        ],
      }),
    "DUPLICATE_COLUMN",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        sessions: [
          {
            rowId: "s1",
            projection: {
              schema: "arc-loop-audit.projection",
              schemaVersion: 1,
              status: "observed",
              source: { ...VALID_PROJECTION_SOURCE },
              cells: [
                {
                  id: "total:x",
                  scope: { type: "total" },
                  metric: "x",
                  state: "unknown",
                  basis: "exact",
                  value: 0,
                  coverage: null,
                  address: {
                    sourceKind: "portable-snapshot",
                    sourceId: "total",
                    threadId: null,
                    entryId: null,
                    field: "x",
                  },
                  method: "x",
                },
              ],
              issues: [],
            },
          },
        ],
      }),
    "UNKNOWN_VALUE_NOT_ALLOWED",
  );
  expectCode(
    () =>
      buildComparisonMap({
        ...baseInput(),
        artifacts: [
          {
            id: "a1",
            kind: "assessment",
            state: "observed",
            basis: "judgment",
            value: "x",
            address: { sourceKind: "artifact", sourceId: "/Users/alice/x" },
          },
        ],
      }),
    "LOCAL_PATH_NOT_ALLOWED",
  );

  // Raw snapshot fields are rejected by the shared projection contract.
  assert.throws(
    () =>
      buildComparisonMap({
        ...baseInput(),
        sessions: [
          {
            rowId: "raw-1",
            snapshot: { ...completeSnapshot(), content: "raw transcript" },
          },
        ],
      }),
    (error) => error && error.name === "PortableSnapshotError",
  );
});

test("custom frozen input is preserved exactly and optional artifacts/input are not mutated", () => {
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
    schemaVersion: 1,
    frozen,
    sessions: [{ rowId: "s1", snapshot: completeSnapshot() }],
  };
  const snapshotBefore = JSON.stringify(input);
  const map = buildComparisonMap(input);
  assert.equal(JSON.stringify(input), snapshotBefore);
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson(frozen)));
  assert.deepEqual(map.columns.slice(0, 2), frozen.columns);
  assert.deepEqual(map.cells.slice(0, 4), frozen.cells);
  assert.deepEqual(map.negatives, frozen.negatives);
  assert.equal(map.columns[2].id, "session:s1");
  const customMd = renderMarkdown(map);
  assert.ok(customMd.includes("legacy negative kept"));
  assert.ok(customMd.includes("Row one"));

  const rendered = renderReport(input);
  assert.equal(rendered.data.contentSha256, map.contentSha256);
  assert.equal(rendered.markdown, customMd);
  const fromMap = renderReport(map);
  assert.equal(fromMap.markdown, customMd);
  assert.equal(fromMap.data, map);
});

test("error details never echo raw input values or raw key names", () => {
  const canary = "CANARY_SECRET_VALUE_7f3a";
  const thrown = (fn) => {
    try {
      fn();
      assert.fail("expected error");
    } catch (error) {
      return error;
    }
  };

  const schemaError = thrown(() =>
    buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: `/Users/alice/${canary}` }),
  );
  assert.equal(schemaError.code, "UNSUPPORTED_SCHEMA");
  assert.equal(schemaError.message.includes(canary), false);
  assert.equal(schemaError.detail.includes(canary), false);
  assert.equal(schemaError.message.includes("/Users/"), false);

  const keyError = thrown(() =>
    buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: 1, [`KEY_${canary}`]: 1 }),
  );
  assert.equal(keyError.code, "INVALID_INPUT");
  assert.equal(keyError.message.includes(canary), false);
  assert.equal(keyError.detail.includes(canary), false);

  const rawKeyError = thrown(() =>
    buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: 1, entries: [] }),
  );
  assert.equal(rawKeyError.code, "RAW_FIELD_NOT_ALLOWED");
  assert.equal(rawKeyError.message.includes("entries"), false);

  const dupColumnError = thrown(() =>
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 1,
      frozen: {
        columns: [
          { id: `dup-${canary}`, label: "a", order: 0, frozen: true },
          { id: `dup-${canary}`, label: "b", order: 1, frozen: true },
        ],
        rows: [{ id: "r1", title: "row" }],
        cells: [],
      },
    }),
  );
  assert.equal(dupColumnError.code, "DUPLICATE_COLUMN");
  assert.equal(dupColumnError.message.includes(canary), false);

  const dupSessionError = thrown(() =>
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 1,
      sessions: [
        { rowId: `row-${canary}`, snapshot: completeSnapshot() },
        { rowId: `row-${canary}`, snapshot: completeSnapshot() },
      ],
    }),
  );
  assert.equal(dupSessionError.code, "DUPLICATE_COLUMN");
  assert.equal(dupSessionError.message.includes(canary), false);

  const dupArtifactError = thrown(() =>
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 1,
      artifacts: [
        {
          id: `art-${canary}`,
          kind: "note",
          state: "observed",
          basis: "judgment",
          value: "x",
          address: { sourceKind: "artifact", sourceId: "s1", field: "f" },
        },
        {
          id: `art-${canary}`,
          kind: "note",
          state: "observed",
          basis: "judgment",
          value: "x",
          address: { sourceKind: "artifact", sourceId: "s2", field: "f" },
        },
      ],
    }),
  );
  assert.equal(dupArtifactError.code, "DUPLICATE_ARTIFACT");
  assert.equal(dupArtifactError.message.includes(canary), false);

  const dupCellError = thrown(() =>
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 1,
      frozen: defaultFrozenInput(),
      artifacts: [
        {
          id: "art-1",
          column: "session:s1",
          row: "agent.orients",
          kind: "note",
          state: "observed",
          basis: "judgment",
          value: "a",
          address: { sourceKind: "artifact", sourceId: "a1", field: "f" },
        },
        {
          id: "art-2",
          column: "session:s1",
          row: "agent.orients",
          kind: "note",
          state: "observed",
          basis: "judgment",
          value: "b",
          address: { sourceKind: "artifact", sourceId: "a2", field: "f" },
        },
      ],
      sessions: [{ rowId: "s1", snapshot: completeSnapshot() }],
    }),
  );
  assert.equal(dupCellError.code, "DUPLICATE_CELL");
  assert.equal(dupCellError.message.includes("session:s1"), false);
  assert.equal(dupCellError.message.includes("agent.orients"), false);
});

test("local path and traversal forms are rejected across values, labels, ids, columns and addresses", () => {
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
    "%252525252FUsers/alice/canary",
    "%25252525252FUsers/alice/canary",
    "%2525252e%2525252e%2525252fcanary",
    "%252525252e%252525252e%252525252fcanary",
    "%2525252525252FUsers/alice/canary",
    "%2525252525252e%2525252525252e%2525252525252fcanary",
  ];
  const expectPath = (fn, label) => {
    assert.throws(fn, (error) => {
      assert.ok(error instanceof ReportInputError, `${label}: expected ReportInputError`);
      assert.equal(error.code, "LOCAL_PATH_NOT_ALLOWED", `${label}: wrong code ${error.code}`);
      return true;
    });
  };
  for (const path of paths) {
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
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
      `artifact value ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
          sessions: [{ rowId: "s1", label: path, snapshot: {} }],
        }),
      `session label ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
          sessions: [{ rowId: path, label: "s1", snapshot: {} }],
        }),
      `session rowId ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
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
      `artifact id ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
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
      `artifact column ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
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
      `artifact address sourceId ${path}`,
    );
    expectPath(
      () =>
        buildComparisonMap({
          schema: SCHEMA.reportInput,
          schemaVersion: 1,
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
      `artifact address field ${path}`,
    );
  }
});

test("projection validation requires address.field, unique cell ids, empty cells when unsupported and known status", () => {
  const projection = (overrides = {}) => ({
    schema: "arc-loop-audit.projection",
    schemaVersion: 1,
    status: "partial",
    source: { ...VALID_PROJECTION_SOURCE },
    cells: [],
    issues: [],
    ...overrides,
  });
  const cell = (overrides = {}) => ({
    id: "total:x",
    scope: { type: "total" },
    metric: "x",
    state: "observed",
    basis: "exact",
    value: 1,
    coverage: null,
    address: {
      sourceKind: "portable-snapshot",
      sourceId: "total",
      threadId: null,
      entryId: null,
      field: "entries",
    },
    method: "synthetic",
    ...overrides,
  });
  const buildWith = (proj) =>
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 1,
      sessions: [{ rowId: "s1", projection: proj }],
    });

  expectCode(() => buildWith(projection({ cells: [cell({ address: undefined })] })), "INVALID_INPUT");
  expectCode(() => buildWith(projection({ cells: [cell({ address: "not-an-object" })] })), "INVALID_INPUT");
  expectCode(
    () =>
      buildWith(
        projection({
          cells: [
            cell({
              address: {
                sourceKind: "portable-snapshot",
                sourceId: "total",
                threadId: null,
                entryId: null,
              },
            }),
          ],
        }),
      ),
    "INVALID_INPUT",
  );
  expectCode(
    () =>
      buildWith(
        projection({
          cells: [
            cell({
              address: {
                sourceKind: "portable-snapshot",
                sourceId: "total",
                threadId: null,
                entryId: null,
                field: null,
              },
            }),
          ],
        }),
      ),
    "INVALID_INPUT",
  );
  expectCode(
    () =>
      buildWith(
        projection({
          cells: [
            cell({
              address: {
                sourceKind: "portable-snapshot",
                sourceId: "total",
                threadId: null,
                entryId: null,
                field: "   ",
              },
            }),
          ],
        }),
      ),
    "INVALID_INPUT",
  );
  expectCode(
    () =>
      buildWith(
        projection({
          cells: [cell({ id: "dup-id" }), cell({ id: "dup-id", metric: "y" })],
        }),
      ),
    "DUPLICATE_CELL",
  );
  expectCode(
    () => buildWith(projection({ status: "unsupported", cells: [cell()] })),
    "INVALID_PROJECTION",
  );
  expectCode(
    () => buildWith(projection({ status: "not-a-status", cells: [] })),
    "INVALID_PROJECTION",
  );
  // Supported statuses still work.
  assert.equal(buildWith(projection({ status: "observed", cells: [cell()] })).sessions.length, 1);
  assert.equal(buildWith(projection({ status: "unknown", cells: [] })).columns[0].status, "unknown");
  assert.equal(buildWith(projection({ status: "unsupported", cells: [] })).columns[0].status, "unsupported");
});

test("projection source is strictly allowlisted; credential-like values are rejected without echo", () => {
  const canary = "CANARY_CREDENTIAL_9c1d";
  const projection = (source, overrides = {}) => ({
    schema: "arc-loop-audit.projection",
    schemaVersion: 1,
    status: "partial",
    source,
    cells: [],
    issues: [],
    ...overrides,
  });
  const buildWith = (proj) =>
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 1,
      sessions: [{ rowId: "s1", projection: proj }],
    });
  const expectSourceError = (source, label) => {
    assert.throws(
      () => buildWith(projection(source)),
      (error) => {
        assert.ok(error instanceof ReportInputError, `${label}: expected ReportInputError`);
        assert.ok(
          error.code === "INVALID_PROJECTION_SOURCE" || error.code === "INVALID_PROJECTION",
          `${label}: unexpected code ${error.code}`,
        );
        assert.equal(error.message.includes(canary), false, `${label}: message echoed canary`);
        assert.equal(error.detail.includes(canary), false, `${label}: detail echoed canary`);
        return true;
      },
    );
  };

  // Valid allowlisted source passes; bounds:null and unknown enums pass.
  const valid = buildWith(projection({ ...VALID_PROJECTION_SOURCE }));
  assert.equal(valid.sessions.length, 1);
  const validUnknown = buildWith(
    projection({
      kind: "unknown",
      reader: "unknown",
      inputFormatVersion: "unknown",
      storeSchemaVersion: "unknown",
      redaction: "metadata-only-allowlist",
      completeness: "unknown",
      bounds: null,
    }),
  );
  assert.equal(validUnknown.columns[0].status, "partial");

  expectSourceError(undefined, "missing source");
  expectSourceError(null, "null source");
  expectSourceError(`Bearer ${canary}`, "string source");
  expectSourceError([], "array source");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, reader: `Bearer ${canary}` }, "credential reader");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, kind: canary }, "kind canary");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, inputFormatVersion: canary }, "format canary");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, storeSchemaVersion: 5 }, "store schema 5");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, storeSchemaVersion: canary }, "store schema canary");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, redaction: `none ${canary}` }, "redaction");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, completeness: canary }, "completeness canary");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, bounds: `bounds ${canary}` }, "bounds string");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, bounds: { ...VALID_PROJECTION_SOURCE.bounds, extra: 1 } }, "bounds extra");
  expectSourceError(
    {
      ...VALID_PROJECTION_SOURCE,
      bounds: { maxThreads: 16, maxEntriesPerThread: 500 },
    },
    "bounds missing",
  );
  expectSourceError({ ...VALID_PROJECTION_SOURCE, bounds: { ...VALID_PROJECTION_SOURCE.bounds, maxThreads: 0 } }, "bounds zero");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, bounds: { ...VALID_PROJECTION_SOURCE.bounds, maxThreads: 17 } }, "bounds too large");
  expectSourceError(
    { ...VALID_PROJECTION_SOURCE, bounds: { ...VALID_PROJECTION_SOURCE.bounds, maxTasksPerThread: 1.5 } },
    "bounds non-integer",
  );
  expectSourceError({ ...VALID_PROJECTION_SOURCE, snapshotSchemaVersion: canary }, "snapshot version canary");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, snapshotSchemaVersion: -1 }, "snapshot version negative");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, threadCount: -1 }, "thread count negative");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, threadCount: canary }, "thread count canary");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, threadCount: 1025 }, "thread count too large");
  expectSourceError({ ...VALID_PROJECTION_SOURCE, [`key-${canary}`]: "x" }, "unknown source key");
  const missingReader = { ...VALID_PROJECTION_SOURCE };
  delete missingReader.reader;
  expectSourceError(missingReader, "missing reader");
  const missingRedaction = { ...VALID_PROJECTION_SOURCE };
  delete missingRedaction.redaction;
  expectSourceError(missingRedaction, "missing redaction");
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
  assert.equal(SCHEMA.map, "arc-loop-audit.map");
  assert.equal(SCHEMA.projection, "arc-loop-audit.projection");
  assert.equal(typeof canonicalJson, "function");
  assert.equal(typeof sha256Hex, "function");
});
