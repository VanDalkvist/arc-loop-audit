import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildComparisonMap,
  defaultFrozenInput,
  renderMarkdown,
  canonicalJson,
  sha256Hex,
} from "../report/index.mjs";
import { completeSnapshot } from "../projection/test-fixtures.mjs";

const input = (extra = {}) => ({
  schema: "arc-loop-audit.report-input",
  schemaVersion: 1,
  sessions: [{ rowId: "s1", label: "new", role: "reviewer", snapshot: completeSnapshot() }],
  ...extra,
});

test("portable route without frozen does not attribute the 46-row Arc Loop map to another project", () => {
  const map = buildComparisonMap(input());
  assert.equal(map.schema, "arc-loop-audit.map");
  assert.deepEqual(map.columns.map((column) => column.id), ["session:new"]);
  assert.ok(!map.columns.some((column) => ["39", "40", "41", "43", "47", "44", "49", "48", "audit"].includes(column.id)));
  assert.equal(map.rows.length, 75);
  assert.ok(map.rows.every((row) => row.id.startsWith("fact:")));
  assert.ok(!map.rows.some((row) => row.id === "agent.orients" || /Аудит/.test(row.title ?? "")));
  assert.equal(map.frozenSha256, sha256Hex(canonicalJson({ columns: [], rows: [], cells: [], negatives: [] })));
  const markdown = renderMarkdown(map);
  assert.ok(!markdown.includes("agent.orients"), "no Arc Loop capability rows without opt-in frozen");
  assert.ok(!markdown.includes("| 39 |"), "no Arc Loop arc columns without opt-in frozen");
  assert.ok(markdown.includes("session:new"));
});

test("session column is filled with factual projection metrics and keeps unknown/partial states", () => {
  const map = buildComparisonMap(input());
  const cells = new Map(map.cells.map((cell) => [cell.row, cell]));
  const tokens = cells.get("fact:thread:thread-1:tokens.totalTokens");
  assert.equal(tokens.column, "session:new");
  assert.equal(tokens.value, 735);
  assert.equal(tokens.state, "partial");
  assert.equal(tokens.basis, "derived");
  assert.deepEqual(tokens.coverage, { observed: 2, total: 3 });
  assert.equal(tokens.address.sourceKind, "portable-snapshot");
  assert.equal(tokens.address.threadId, "thread-1");
  assert.equal(tokens.address.field, "entries[].usage.totalTokens");
  assert.match(tokens.boundary, /input\+output\+cacheRead\+cacheWrite/i);

  assert.equal(cells.get("fact:thread:thread-1:toolPairs.matched").value, 3);
  assert.equal(cells.get("fact:thread:thread-1:toolPairs.matched").basis, "exact");
  assert.equal(cells.get("fact:thread:thread-1:entries.total").value, 10);
  assert.equal(cells.get("fact:thread:thread-1:cost.total").value, 0.75);
  assert.equal(cells.get("fact:thread:thread-1:cost.payment").state, "unknown");
  assert.equal(cells.get("fact:thread:thread-1:cost.payment").value, null);
  assert.equal(cells.get("fact:thread:thread-1:cost.provenance").value, "mixed");
  assert.equal(cells.get("fact:thread:thread-1:usage.placeholderCount").value, 1);
  assert.equal(cells.get("fact:thread:thread-1:tasks.total").value, 2);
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
  const unknownFrozenRows = [...byColumnRow.values()].filter((cell) => !cell.row.startsWith("fact:") && cell.state === "unknown");
  assert.equal(unknownFrozenRows.length, 46, "all 46 mechanism rows remain unknown without evidence");
  assert.equal(byColumnRow.get("fact:thread:thread-1:tokens.totalTokens").value, 735);
  assert.equal(byColumnRow.get("fact:thread:thread-1:toolPairs.matched").value, 3);

  // Explicit artifact evidence fills only its named dynamic frozen-row cell; frozen cells stay byte-stable.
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
    "frozen published cells are unchanged",
  );
  const filled = withArtifact.cells.find((cell) => cell.column === "session:new" && cell.row === "agent.orients");
  assert.equal(filled.state, "observed");
  assert.equal(filled.basis, "judgment");
  assert.equal(filled.value, "Explicit synthetic artifact evidence.");
  assert.equal(filled.source, "artifact");
  assert.equal(withArtifact.artifacts.length, 1);
});

test("rendering is deterministic in both modes and never prints unknown as zero", () => {
  const portable = buildComparisonMap(input());
  const first = renderMarkdown(portable);
  const second = renderMarkdown(buildComparisonMap(input()));
  assert.equal(first, second);
  assert.match(first, /Arc Loop Audit Comparison Map/);
  assert.match(first, /Unknown|unknown/);
  const withFrozen = buildComparisonMap(input({ frozen: defaultFrozenInput() }));
  const markdown = renderMarkdown(withFrozen);
  assert.match(markdown, /agent\.orients/);
  assert.match(markdown, /unknown/);
  assert.ok(markdown.includes("cost.payment"));
});
