import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildComparisonMap,
  defaultFrozenInput,
  defaultHistoricalOverlay,
  renderMarkdown,
  renderDetailsMarkdown,
  canonicalJson,
  sha256Hex,
  SCHEMA,
  ReportInputError,
} from "../report/index.mjs";
import { auditAtif } from "../project-tool/index.mjs";
import { decodeAtifAuditDocument } from "pi-durable-audit/schema";
import { positivePagedChainPages } from "../report/fixtures/atif.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const positive = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow.atif.jsonl"), "utf8");
const negative = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-negative.atif.jsonl"), "utf8");
const systemPositive = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-system-section.atif.jsonl"), "utf8");
const reasoningNull = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/reasoning-null.atif.jsonl"), "utf8");
const positiveSimple = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/positive.atif.jsonl"), "utf8");
const producer031 = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-031.atif.jsonl"), "utf8");
const producerPaged031 = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-paged-031.atif.jsonl"), "utf8");
const producerSystem031 = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-system-section-031.atif.jsonl"), "utf8");

const requireFromIntegration = createRequire(import.meta.url);
let HAS_COMPOSE_API = false;
try {
  const loaded = requireFromIntegration("pi-durable-audit/compose");
  HAS_COMPOSE_API =
    typeof loaded?.composePagedAudit === "function" ||
    typeof loaded?.default?.composePagedAudit === "function";
} catch {
  HAS_COMPOSE_API = false;
}

const input = (extra = {}) => ({
  schema: SCHEMA.reportInput,
  schemaVersion: 2,
  sessions: [{ rowId: "s1", label: "new", role: "reviewer", atif: positive }],
  ...extra,
});
const singleInput = (rowId, atif, extra = {}) => ({
  schema: SCHEMA.reportInput,
  schemaVersion: 2,
  sessions: [{ rowId, label: rowId, role: "reviewer", atif }],
  ...extra,
});
const factBySourceRow = (map, sourceRowId, column = "session:new") =>
  map.details.facts.find((fact) => fact.sourceRowId === sourceRowId && fact.column === column);

test("compact ATIF report default has no historical attribution and keeps exact primary facts", () => {
  const map = buildComparisonMap(input());
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.equal(map.schemaVersion, 2);
  assert.equal(map.view, "compact");
  assert.deepEqual(map.columns.map((column) => column.id), ["session:new"]);
  assert.ok(!map.columns.some((column) => ["39", "40", "41", "43", "47", "44", "49", "48", "audit"].includes(column.id)));
  assert.equal(map.rows.length, 133);
  assert.equal(map.cells.length, 133);
  assert.equal(map.details.facts.length, 172);
  assert.equal(map.cells.some((cell) => cell.synthesized), false);
  assert.ok(map.rows.every((row) => row.id.startsWith("axis:")));
  assert.ok(!map.rows.some((row) => row.id.startsWith("agent.")));
  assert.ok(!map.rows.some((row) => /Аудит/.test(row.title ?? row.label ?? "")));
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson({ columns: [], rows: [], cells: [], negatives: [] })));
  const markdown = renderMarkdown(map);
  assert.ok(!markdown.includes("agent.orients"));
  assert.ok(!markdown.includes("| 39 |"));
  assert.ok(markdown.includes("session:new"));
  assert.ok(markdown.includes("Coverage summary"));
  const details = renderDetailsMarkdown(map);
  assert.ok(details.includes("d:11:session:new:18:fact:entries.total"));
  assert.ok(details.includes("entries.total"));
});

test("compact map consumes producer metrics and phases without recomputation", () => {
  const map = buildComparisonMap(input());
  const entry = factBySourceRow(map, "fact:entries.total");
  assert.equal(entry.state, "observed");
  assert.equal(entry.basis, "exact");
  assert.equal(entry.value, 4);
  assert.deepEqual(entry.coverage, { observed: 4, total: 4 });
  assert.equal(entry.address.sourceKind, "audit-document");
  assert.ok(entry.address.field);
  assert.match(entry.boundary, /entry counts/i);
  assert.equal(factBySourceRow(map, "fact:tokens.totalTokens").value, 24);
  assert.equal(factBySourceRow(map, "fact:toolPairs.matched").value, 0);
  assert.equal(factBySourceRow(map, "fact:cost.total").value, 0.012);
  const payment = factBySourceRow(map, "fact:cost.payment");
  assert.equal(payment.state, "unknown");
  assert.equal(payment.value, null);
  assert.notEqual(payment.value, 0);

  const phase1 = map.details.facts.find((fact) => fact.sourceRowId === "phase:1:phase-1" && fact.column === "session:new");
  const phase2 = map.details.facts.find((fact) => fact.sourceRowId === "phase:1:phase-2" && fact.column === "session:new");
  assert.equal(phase1.state, "observed");
  assert.equal(phase1.value.id, "phase-1");
  assert.equal(phase1.value.endStatus, "final-stop");
  assert.equal(phase1.value.durationMs, 200);
  assert.equal(phase1.value.method, "input-to-first-final-stop-v1");
  assert.equal(phase2.value.durationMs, 150);

  const phaseCell = map.cells.find((cell) => cell.column === "session:new" && cell.row.startsWith("axis:phase:"));
  assert.equal(phaseCell.kind, "group");
  assert.equal(phaseCell.factCount, 2);
  assert.equal(phaseCell.states.observed, 2);
  assert.equal(Object.hasOwn(phaseCell, "value"), false);
  assert.equal(Object.hasOwn(phaseCell, "state"), false);
  assert.equal(phaseCell.detailIds.length, 2);

  const ledger = factBySourceRow(map, "ledger:1");
  assert.equal(ledger.state, "not-observed");
  assert.equal(ledger.value, null);
});

test("published Arc Loop map is explicit opt-in; compact and full views preserve frozen and artifacts", () => {
  const frozen = defaultFrozenInput();
  const compact = buildComparisonMap(input({ frozen }));
  assert.deepEqual(
    compact.columns.map((column) => column.id),
    ["39", "40", "41", "43", "47", "44", "49", "48", "audit", "session:new"],
  );
  assert.equal(compact.frozenSha256, sha256Hex(canonicalJson(frozen)));
  assert.equal(compact.rows.length, 179);
  assert.equal(compact.cells.length, 547);
  const frozenCells = compact.cells.filter((cell) => cell.column !== "session:new");
  assert.equal(frozenCells.length, 414);
  assert.equal(compact.cells.some((cell) => cell.column === "session:new" && cell.synthesized), false);
  assert.equal(compact.cells.filter((cell) => cell.column === "session:new" && cell.row.startsWith("axis:")).length > 0, true);
  assert.equal(compact.details.facts.length, 586);

  const full = buildComparisonMap(input({ frozen }), { view: "full" });
  assert.equal(full.view, "full");
  assert.equal(full.schemaVersion, 2);
  assert.equal(full.rows.length, 218);
  assert.equal(full.cells.length, 632);
  assert.equal(full.cells.filter((cell) => cell.column !== "session:new").length, 414);
  assert.deepEqual(full.cells.filter((cell) => cell.column !== "session:new"), frozenCells);
  assert.equal(full.cells.filter((cell) => cell.column === "session:new" && cell.synthesized).length, 46);
  assert.equal(full.rows.some((row) => row.id === "agent.orients"), true);
  assert.match(renderMarkdown(full), /agent\.orients/);

  const artifact = {
    id: "artifact-1",
    column: "session:new",
    row: "agent.orients",
    kind: "assessment",
    state: "observed",
    basis: "judgment",
    role: "reviewer",
    value: "Explicit synthetic artifact evidence.",
    coverage: "supplied artifact covers only this row",
    address: { sourceKind: "artifact", sourceId: "artifact-1", field: "value" },
    method: "synthetic-test-artifact",
  };
  const withArtifact = buildComparisonMap(input({ frozen, artifacts: [artifact] }));
  assert.equal(withArtifact.frozenSha256, compact.frozenSha256);
  assert.deepEqual(withArtifact.cells.filter((cell) => cell.column !== "session:new"), frozenCells);
  const filled = withArtifact.cells.find((cell) => cell.column === "session:new" && cell.row === "agent.orients");
  assert.equal(filled?.state, "observed");
  assert.equal(filled?.value, "Explicit synthetic artifact evidence.");
  assert.equal(filled?.source, "artifact");
});

test("producer 0.2.3 system section fixture maps compactly without arbitrary section strings", () => {
  const map = buildComparisonMap({ ...singleInput("sys", systemPositive) });
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.equal(map.view, "compact");
  assert.equal(map.rows.length, 133);
  assert.equal(map.cells.length, 133);
  assert.equal(map.details.facts.length, 172);
  assert.equal(factBySourceRow(map, "fact:entries.total", "session:sys").value, 5);
  const serialized = JSON.stringify(map);
  assert.equal(serialized.includes("sectionKeys"), false);
  assert.equal(serialized.includes("PI_AUDIT_CANARY_SECTION"), false);
  assert.equal(serialized.includes("/Users/example/"), false);
});

test("valid schema-bound usage.reasoning null passes both sensor and map and stays unknown/null, not zero", () => {
  const sensor = auditAtif({ atif: reasoningNull });
  assert.equal(sensor.status, "ok");
  assert.equal(sensor.audit.threads[0].entries.find((entry) => entry.id === "e2").usage.reasoning, null);

  const map = buildComparisonMap(singleInput("rn", reasoningNull));
  assert.equal(map.rows.length, 16);
  assert.equal(map.cells.length, 16);
  const fact = map.details.facts.find((item) => item.sourceRowId === "fact:tokens.reasoning");
  assert.equal(fact.state, "unknown");
  assert.equal(fact.value, null);
  assert.notEqual(fact.value, 0);
  assert.match(fact.boundary, /subset of output/);
  const cell = map.cells.find((item) => item.column === "session:rn" && item.row.startsWith("axis:metric:total:tokens.reasoning"));
  assert.equal(cell.state, "unknown");
  assert.equal(cell.value, null);
  assert.notEqual(cell.value, 0);
  const filtered = renderDetailsMarkdown(map, { detailId: "d:10:session:rn:21:fact:tokens.reasoning" });
  assert.match(filtered, /unknown/i);
  assert.match(filtered, /null/);
  assert.equal(filtered.includes("| 0 |"), false);
});

test("sensor-admitted metadata-only controls pass compact map; wrong-field reasoning rejected by both", () => {
  for (const atif of [positiveSimple, positive, systemPositive, reasoningNull]) {
    assert.equal(auditAtif({ atif }).status, "ok");
    const map = buildComparisonMap({ ...singleInput("p", atif) });
    assert.equal(map.schema, "arc-loop-audit.map");
    assert.equal(map.view, "compact");
  }
  const ns = "https://github.com/VanDalkvist/pi-durable-audit/schema/audit/v1";
  const mutated = positive.trimEnd().split("\n").map((line) => JSON.parse(line));
  mutated[0].meta.extensions[ns].metrics = [{ reasoning: 1 }];
  const wrong = mutated.map((line) => JSON.stringify(line)).join("\n") + "\n";
  let sensorError;
  try { auditAtif({ atif: wrong }); } catch (error) { sensorError = error; }
  assert.ok(sensorError);
  let reportError;
  try {
    buildComparisonMap(singleInput("bad", wrong));
  } catch (error) { reportError = error; }
  assert.ok(reportError);
  assert.equal(JSON.stringify(sensorError).includes("reasoning"), false);
  assert.equal(JSON.stringify(reportError).includes("reasoning"), false);
});

test("negative ATIF input is rejected with sanitized findings and no echo", () => {
  let caught;
  try {
    buildComparisonMap({ ...input(), sessions: [{ rowId: "bad", atif: negative }] });
  } catch (error) {
    caught = error;
  }
  assert.ok(caught instanceof ReportInputError);
  assert.equal(caught.code, "INVALID_ATIF_DOCUMENT");
  assert.equal(JSON.stringify(caught).includes("CANARY"), false);
  assert.ok(Array.isArray(caught.findings));
  assert.ok(caught.findings.every((finding) => typeof finding.code === "string"));
  const codes = caught.findings.map((finding) => finding.code);
  assert.ok(codes.includes("non-inclusive-tokens"));
  assert.ok(codes.includes("non-contiguous-step-id"));
  assert.ok(codes.includes("schema-violation"));
});

test("rendering and details drill-down are deterministic; overlay is opt-in and frozen remains immutable", () => {
  const portable = buildComparisonMap(input());
  assert.equal(renderMarkdown(portable), renderMarkdown(buildComparisonMap(input())));
  assert.equal(renderDetailsMarkdown(portable), renderDetailsMarkdown(buildComparisonMap(input())));
  assert.match(renderMarkdown(portable), /unknown|Unknown|·/);
  assert.match(renderDetailsMarkdown(portable), /Details Drill-Down/i);

  const frozenBefore = JSON.stringify(defaultFrozenInput());
  const frozen = defaultFrozenInput();
  const base = buildComparisonMap(input({ frozen }));
  const withOverlay = buildComparisonMap(input({ frozen, overlays: [defaultHistoricalOverlay()] }));
  assert.equal(withOverlay.frozenSha256, base.frozenSha256);
  assert.deepEqual(withOverlay.cells.filter((cell) => cell.column !== "session:new"), base.cells.filter((cell) => cell.column !== "session:new"));
  assert.equal(base.overlays.length, 0);
  assert.equal(withOverlay.overlays.length, 1);
  assert.equal(withOverlay.overlays[0].entries.length, 3);
  assert.notEqual(withOverlay.overlaySha256, base.overlaySha256);
  assert.match(renderDetailsMarkdown(withOverlay), /Overlays|Overlay/);
  assert.equal(JSON.stringify(defaultFrozenInput()), frozenBefore);
  assert.equal(withOverlay.details.negatives.length, 11);
  assert.equal(withOverlay.details.artifacts.length, 0);
  assert.equal(withOverlay.details.sessions.length, 1);
});

test("producer 0.3.1 additive/paged fixture is accepted when decoder supports it; unsafe continuation rejected", (t) => {
  if (!decodeAtifAuditDocument(producerPaged031).ok) {
    t.skip("installed producer decoder predates 0.3.1 additive/paging schema");
    return;
  }
  const sensor = auditAtif({ atif: producerPaged031 });
  assert.equal(sensor.status, "ok");
  assert.equal(sensor.audit.paging.continuation.length, 304);
  assert.equal(sensor.audit.threads[0].window.entries.count, 4);
  assert.equal(sensor.audit.threads[0].ownerConversationId, "owner-1");

  const map = buildComparisonMap(singleInput("paged", producerPaged031));
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.equal(map.view, "compact");
  assert.ok(map.details.facts.some((fact) => fact.sourceRowId.includes("nested.presentCount")));
  assert.equal(JSON.stringify(map).includes(sensor.audit.paging.continuation), false);

  assert.equal(decodeAtifAuditDocument(producer031).ok, true);
  assert.equal(auditAtif({ atif: producer031 }).status, "ok");
  assert.equal(decodeAtifAuditDocument(producerSystem031).ok, true);
  assert.equal(auditAtif({ atif: producerSystem031 }).status, "ok");
  assert.equal(buildComparisonMap(singleInput("n031", producer031)).schema, "arc-loop-audit.map");

  const ns = "https://github.com/VanDalkvist/pi-durable-audit/schema/audit/v1";
  const probes = [
    Buffer.from('{"v":1,"x":"/Users/example/CANARY","x":"safe"}', "utf8").toString("base64url"),
    Buffer.from('{ "v" : 1 , "a" : "safe" }', "utf8").toString("base64url"),
    Buffer.from(JSON.stringify({ v: 1, x: "sk-live-CANARYHIDDEN123456" }), "utf8").toString("base64url"),
    Buffer.from('{"continuation":{"v":1},"v":1}', "utf8").toString("base64url"),
    Buffer.from('{"continuation":"safe","v":1}', "utf8").toString("base64url"),
    Buffer.from('[{"continuation":"safe"}]', "utf8").toString("base64url"),
  ];
  for (const token of probes) {
    const records = producerPaged031.trimEnd().split("\n").map((line) => JSON.parse(line));
    records[0].meta.extensions[ns].paging.continuation = token;
    const bad = records.map((row) => JSON.stringify(row)).join("\n") + "\n";
    let sensorError;
    try { auditAtif({ atif: bad }); } catch (error) { sensorError = error; }
    assert.ok(sensorError);
    assert.equal(JSON.stringify(sensorError).includes("CANARY"), false);
    assert.equal(JSON.stringify(sensorError).includes("sk-live"), false);
    let reportError;
    try { buildComparisonMap(singleInput("badpage", bad)); } catch (error) { reportError = error; }
    assert.ok(reportError);
    assert.equal(JSON.stringify(reportError).includes("CANARY"), false);
    assert.equal(JSON.stringify(reportError).includes("sk-live"), false);
  }
});

test(
  "29 logical columns from paged chains stay within the unchanged 32-session cap with ledger once and exact details",
  { skip: HAS_COMPOSE_API ? false : "installed producer lacks pi-durable-audit/compose" },
  () => {
    const sessions = Array.from({ length: 29 }, (_, index) => ({
      rowId: `chain-${index + 1}`,
      label: `chain-${index + 1}`,
      role: "reviewer",
      pages: positivePagedChainPages(),
    }));
    const request = {
      schema: SCHEMA.reportInput,
      schemaVersion: SCHEMA.reportInputVersion,
      sessions,
    };
    const map = buildComparisonMap(request);
    assert.equal(map.view, "compact");
    assert.equal(map.columns.length, 29);
    assert.equal(map.sessions.length, 29);
    assert.ok(map.columns.every((column) => column.source.kind === "atif-paged-chain" && column.pageCount === 2));
    assert.equal(map.sessions.reduce((sum, session) => sum + session.pageCount, 0), 58);
    assert.ok(map.sessions.every((session) => session.mode === "paged-chain" && session.paging.complete === true));
    const pairFacts = map.details.facts.filter((fact) => fact.sourceRowId === "fact:toolPairs.matched");
    assert.equal(pairFacts.length, 29);
    assert.ok(pairFacts.every((fact) => fact.value === 1 && fact.state === "observed"));
    const ledgerFacts = map.details.facts.filter((fact) => fact.sourceRowId === "ledger:1");
    assert.equal(ledgerFacts.length, 29);
    assert.ok(ledgerFacts.every((fact) => fact.value.modelUsages.length === 1));
    const detailIds = map.details.facts.map((fact) => fact.detailId);
    assert.equal(new Set(detailIds).size, detailIds.length);
    assert.equal(/continuation/i.test(JSON.stringify(map.sessions.map((session) => session.paging))), false);
    const repeat = buildComparisonMap(request);
    assert.equal(canonicalJson(repeat), canonicalJson(map));

    const tooMany = Array.from({ length: 33 }, (_, index) => ({
      rowId: `too-${index + 1}`,
      label: `too-${index + 1}`,
      role: "reviewer",
      pages: positivePagedChainPages(),
    }));
    assert.throws(
      () => buildComparisonMap({ schema: SCHEMA.reportInput, schemaVersion: SCHEMA.reportInputVersion, sessions: tooMany }),
      (error) => error instanceof ReportInputError && error.code === "INVALID_INPUT",
    );
  },
);
