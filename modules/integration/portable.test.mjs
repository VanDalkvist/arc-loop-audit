import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildComparisonMap,
  defaultFrozenInput,
  renderMarkdown,
  canonicalJson,
  sha256Hex,
  SCHEMA,
  ReportInputError,
} from "../report/index.mjs";
import { auditAtif } from "../project-tool/index.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const positive = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow.atif.jsonl"), "utf8");
const negative = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-negative.atif.jsonl"), "utf8");
const systemPositive = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/producer-narrow-system-section.atif.jsonl"), "utf8");
const reasoningNull = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/reasoning-null.atif.jsonl"), "utf8");
const positiveSimple = readFileSync(join(root, "docs/research/2026-12-28/control-examples/atif/positive.atif.jsonl"), "utf8");

const input = (extra = {}) => ({
  schema: SCHEMA.reportInput,
  schemaVersion: 2,
  sessions: [{ rowId: "s1", label: "new", role: "reviewer", atif: positive }],
  ...extra,
});

test("ATIF report path without frozen does not attribute the 46-row Arc Loop map to another project", () => {
  const map = buildComparisonMap(input());
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.deepEqual(map.columns.map((column) => column.id), ["session:new"]);
  assert.ok(!map.columns.some((column) => ["39", "40", "41", "43", "47", "44", "49", "48", "audit"].includes(column.id)));
  assert.equal(map.rows.length, 172);
  assert.ok(map.rows.every((row) => !row.id.startsWith("agent.")));
  assert.ok(!map.rows.some((row) => /Аудит/.test(row.title ?? "")));
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson({ columns: [], rows: [], cells: [], negatives: [] })));
  const markdown = renderMarkdown(map);
  assert.ok(!markdown.includes("agent.orients"));
  assert.ok(!markdown.includes("| 39 |"));
  assert.ok(markdown.includes("session:new"));
});

test("session column consumes producer metrics and phase facts without recomputation", () => {
  const map = buildComparisonMap(input());
  const cells = new Map(map.cells.map((cell) => [cell.row, cell]));
  const entry = cells.get("fact:entries.total");
  assert.equal(entry.column, "session:new");
  assert.equal(entry.value, 4);
  assert.equal(entry.state, "observed");
  assert.equal(entry.basis, "exact");
  assert.deepEqual(entry.coverage, { observed: 4, total: 4 });
  assert.equal(entry.address.sourceKind, "audit-document");
  assert.ok(entry.address.field);
  assert.match(entry.boundary, /entry counts/i);

  assert.equal(cells.get("fact:tokens.totalTokens").value, 24);
  assert.equal(cells.get("fact:tokens.totalTokens").state, "observed");
  assert.equal(cells.get("fact:toolPairs.matched").value, 0);
  assert.equal(cells.get("fact:cost.total").value, 0.012);
  assert.equal(cells.get("fact:cost.payment").state, "unknown");
  assert.equal(cells.get("fact:cost.payment").value, null);

  const phase1 = cells.get("phase:1:phase-1");
  assert.equal(phase1.state, "observed");
  assert.equal(phase1.value.id, "phase-1");
  assert.equal(phase1.value.endStatus, "final-stop");
  assert.equal(phase1.value.durationMs, 200);
  assert.equal(phase1.value.method, "input-to-first-final-stop-v1");
  assert.equal(phase1.basis, "derived");
  assert.equal(cells.get("phase:1:phase-2").value.durationMs, 150);

  const ledger = cells.get("ledger:1");
  assert.equal(ledger.state, "not-observed");
  assert.equal(ledger.value, null);
});

test("published Arc Loop map is explicit opt-in; unevidenced capability rows stay unknown while metric facts are filled", () => {
  const frozen = defaultFrozenInput();
  const map = buildComparisonMap(input({ frozen }));
  assert.deepEqual(
    map.columns.map((column) => column.id),
    ["39", "40", "41", "43", "47", "44", "49", "48", "audit", "session:new"],
  );
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson(frozen)));
  const frozenCells = map.cells.filter((cell) => cell.column !== "session:new");
  assert.equal(frozenCells.length, 414);

  const byColumnRow = new Map(map.cells.filter((cell) => cell.column === "session:new").map((cell) => [cell.row, cell]));
  const mechanics = byColumnRow.get("agent.orients");
  assert.equal(mechanics.state, "unknown");
  assert.equal(mechanics.value, null);
  assert.equal(mechanics.synthesized, true);
  const unknownFrozenRows = [...byColumnRow.values()].filter((cell) => !cell.row.startsWith("fact:") && !cell.row.startsWith("phase:") && !cell.row.startsWith("task:") && !cell.row.startsWith("ledger:") && cell.state === "unknown");
  assert.equal(unknownFrozenRows.length, 46);
  assert.equal(byColumnRow.get("fact:tokens.totalTokens").value, 24);
  assert.equal(byColumnRow.get("phase:1:phase-1").value.durationMs, 200);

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
  assert.equal(withArtifact.frozenSha256, map.frozenSha256);
  assert.deepEqual(
    withArtifact.cells.filter((cell) => cell.column !== "session:new"),
    frozenCells,
  );
  const filled = withArtifact.cells.find((cell) => cell.column === "session:new" && cell.row === "agent.orients");
  assert.equal(filled.state, "observed");
  assert.equal(filled.value, "Explicit synthetic artifact evidence.");
  assert.equal(filled.source, "artifact");
});

test("producer 0.2.3 system section fixture maps without arbitrary section strings", () => {
  const map = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: 2,
    sessions: [{ rowId: "sys", label: "sys", role: "reviewer", atif: systemPositive }],
  });
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.equal(map.rows.length, 172);
  const serialized = JSON.stringify(map);
  assert.equal(serialized.includes("sectionKeys"), false);
  assert.equal(serialized.includes("PI_AUDIT_CANARY_SECTION"), false);
  assert.equal(serialized.includes("/Users/example/"), false);
  const cells = new Map(map.cells.map((cell) => [cell.row, cell]));
  assert.equal(cells.get("fact:entries.total").value, 5);
});

test("valid schema-bound usage.reasoning null passes both sensor and map and stays unknown/null, not zero", () => {
  const sensor = auditAtif({ atif: reasoningNull });
  assert.equal(sensor.status, "ok");
  assert.equal(sensor.audit.threads[0].entries.find((entry) => entry.id === "e2").usage.reasoning, null);

  const map = buildComparisonMap({
    schema: SCHEMA.reportInput,
    schemaVersion: 2,
    sessions: [{ rowId: "rn", label: "rn", role: "reviewer", atif: reasoningNull }],
  });
  assert.equal(map.rows.length, 16);
  const cell = map.cells.find((item) => item.column === "session:rn" && item.row === "fact:tokens.reasoning");
  assert.equal(cell.state, "unknown");
  assert.equal(cell.value, null);
  assert.notEqual(cell.value, 0);
  assert.match(cell.boundary, /subset of output/);
  const markdown = renderMarkdown(map);
  const line = markdown.split("\n").find((row) => row.includes("| fact:tokens.reasoning |"));
  assert.ok(line.includes("| unknown |"));
  assert.equal(line.includes("| 0 |"), false);
});

test("sensor-admitted metadata-only controls pass map; wrong-field reasoning rejected by both", () => {
  for (const atif of [positiveSimple, positive, systemPositive, reasoningNull]) {
    assert.equal(auditAtif({ atif }).status, "ok");
    const map = buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 2,
      sessions: [{ rowId: "p", label: "p", role: "reviewer", atif }],
    });
    assert.equal(map.schema, "arc-loop-audit.map");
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
    buildComparisonMap({
      schema: SCHEMA.reportInput,
      schemaVersion: 2,
      sessions: [{ rowId: "bad", label: "bad", role: "reviewer", atif: wrong }],
    });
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

test("rendering is deterministic and never prints unknown as zero", () => {
  const portable = buildComparisonMap(input());
  const first = renderMarkdown(portable);
  const second = renderMarkdown(buildComparisonMap(input()));
  assert.equal(first, second);
  assert.match(first, /Unknown|unknown/);
  const withFrozen = buildComparisonMap(input({ frozen: defaultFrozenInput() }));
  const markdown = renderMarkdown(withFrozen);
  assert.match(markdown, /agent\.orients/);
  assert.match(markdown, /unknown/);
  assert.ok(markdown.includes("cost.payment"));
});
