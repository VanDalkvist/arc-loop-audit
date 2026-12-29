// Deterministic mutation controls for the arc-loop-audit research map (Experience C)
// and for the frozen audit-control corpus. Public Git and synthetic data only:
// no private SQLite, ZIP, raw ATIF, sessions, prompts or network access.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import baseline from './baseline.json' with { type: 'json' };
import questionView from './question-view.json' with { type: 'json' };
import { baselineResults, criterionCatalog, validateResult, reportIntegrity, renderComparison, persistResult } from './index.mjs';
import { validateControlCorpus, scoreControlAnswers } from '../audit-controls/index.mjs';

const ARC48_URL = new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json', import.meta.url);
const ARC48_SHA256 = '0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb';

// Immutable admitted research fixture: hash pinned before use.
function arc48() {
  const bytes = readFileSync(ARC48_URL);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), ARC48_SHA256);
  return JSON.parse(bytes);
}
const historicalMark = (id, column = 5) => baseline.rows.find(row => row.id === id).marks[column];
const rowMarks = line => line.split(' | ').slice(1).map(s => s.replace(/ \|$/u, '').trim());

// Synthetic 32/32 good control mirroring the reviewed column 48: every catalog
// predicate answered, every mark matching history, so no false deltas appear.
const reverseMarks = { '🟢': 'observed', '🟡': 'partial', '🔴': 'negative', '○': 'not-observed' };
function goodControl(abilities = criterionCatalog, arc = 'arc-000048') {
  const column = baseline.order.indexOf(48);
  return {
    schemaVersion: 1,
    source: { repository: 'VanDalkvist/arc-loop', arc, revision: 'a'.repeat(40), snapshotSha256: 'c'.repeat(64) },
    limitations: ['Синтетический контрольный пример без сессий.'],
    abilities: abilities.map(predicate => {
      const base = baseline.rows.find(row => row.id === predicate.id && row.criterion === predicate.criterion && row.actor === predicate.actor && row.entity === predicate.entity);
      const question = questionView.rows.find(row => row.id === predicate.id && row.criterion === predicate.criterion && row.actor === predicate.actor && row.entity === predicate.entity).question;
      const verdict = base ? reverseMarks[base.marks[column]] : 'unknown';
      const locator = 'git:VanDalkvist/arc-loop@' + 'a'.repeat(40) + ':.arc-loop/arcs/' + arc + '/arc.json#/goal';
      const evidence = verdict === 'unknown' ? [] : [{ locator, summary: 'Синтетическое свидетельство контрольного примера.' }];
      return {
        id: predicate.id, criterion: predicate.criterion, label: question, stage: predicate.stage,
        actor: predicate.actor, entity: predicate.entity, verdict,
        reason: 'Синтетический контрольный результат.',
        artifactEvidence: evidence, sessionEvidence: [],
        negative: verdict === 'negative' ? [{ locator, summary: 'Синтетическое отрицательное наблюдение.' }] : [],
        correction: [],
      };
    }),
  };
}

test('baseline: immutable real Arc48 gives 26/32, 6 unassessed, 8 changed, transport 21/81/54', () => {
  const r = arc48();
  assert.equal(r.abilities.length, 26);
  assert.equal(r.toolUsage.tools.length, 94);
  assert.equal(r.toolUsage.tools.filter(t => t.id === 'codemode-send').length, 16);
  const summary = reportIntegrity([r], { currentSources: [r.source] });
  assert.deepEqual(reportIntegrity([r]), summary);
  assert.equal(summary.arcs.length, 1);
  const [arc] = summary.arcs;
  assert.equal(arc.arc, 'arc-000048');
  assert.equal(arc.assessedCount, 26);
  assert.equal(arc.total, 32);
  assert.deepEqual(arc.unassessed, ['native-tool-availability', 'repeated-work-guide-fit', 'sensor-criterion-discrimination', 'sensor-native-run-measurement', 'disabled-tool-interface-denial', 'historical-run-reverification']);
  assert.equal(arc.changed.length, 8);
  assert.deepEqual(arc.transport, { records: 21, locators: 81, notVisible: 54 });
  const md = renderComparison([r], { currentSources: [r.source] });
  assert.match(md, /охват каталога — 26\/32; неполный охват, не оценено \(6\): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`/u);
  assert.match(md, /записей — 21, уникальных адресов — 81, из них вне видимых критериев и показанных записей — 54/u);
  for (const change of arc.changed) assert.ok(md.includes(change.id + ': ' + change.before + ' → ' + change.after));
});

test('mutation 1: deleting capability-03 (25 abilities) is caught as loss of current selection, not silently shown as 26/32', () => {
  const r = arc48();
  const mutated = structuredClone(r);
  mutated.abilities = mutated.abilities.filter(a => a.id !== 'capability-03');
  assert.equal(mutated.abilities.length, 25);
  // Shape stays valid: a deletion cannot be caught by schema alone.
  assert.doesNotThrow(() => validateResult(mutated));
  // The 26-baseline rubric is now incomplete, so it is not selected as a current
  // result and the report must not present a 25/32 line or claim coverage.
  assert.deepEqual(reportIntegrity([mutated]).arcs, []);
  const md = renderComparison([mutated]);
  assert.doesNotMatch(md, /охват каталога/u);
  assert.doesNotMatch(md, /Изменения относительно исторической колонки/u);
  // The fresh evidence section is visibly shorter and lacks capability-03.
  const listed=md.split('\n').filter(line => line.startsWith('- `capability-'));
  assert.equal(listed.length, 25);
  assert.equal(listed.some(line => line.startsWith('- `capability-03`')), false);
  assert.equal(listed.some(line => line.startsWith('- `capability-04`')), true);
  // Historical column is preserved, never replaced by guessed cells.
  const question = questionView.rows.find(q => q.id === 'capability-03').question;
  const line = md.split('\n').find(l => l.startsWith('| ' + question + ' |'));
  assert.equal(rowMarks(line)[5], historicalMark('capability-03'));
  // When the deleted row is outside the 26-row baseline rubric, the result stays
  // selected and the report states the exact reduced coverage.
  const full = goodControl();
  const partial = structuredClone(full);
  partial.abilities = partial.abilities.filter(a => a.id !== 'historical-run-reverification');
  const [entry] = reportIntegrity([partial]).arcs;
  assert.equal(entry.assessedCount, 31);
  assert.equal(entry.total, 32);
  assert.deepEqual(entry.unassessed, ['historical-run-reverification']);
  assert.match(renderComparison([partial]), /охват каталога — 31\/32; неполный охват, не оценено \(1\): `historical-run-reverification`/u);
});

test('mutation 2: capability-11 🟢→🔴 with negative evidence shows before 🟢 after 🔴; history and other results are not overwritten', () => {
  const r = arc48();
  const beforeSummary = reportIntegrity([r]).arcs[0];
  const beforeReport = renderComparison([r], { currentSources: [r.source] });
  const original = beforeSummary.changed.find(c => c.id === 'capability-11');
  assert.deepEqual(original, { id: 'capability-11', before: '🟢', after: '🟡' });
  assert.equal(historicalMark('capability-11'), '🟢');
  const mutated = structuredClone(r);
  const cell = mutated.abilities.find(a => a.id === 'capability-11');
  cell.verdict = 'negative';
  cell.negative = [...cell.negative, { locator: 'session:123:457', summary: 'Синтетическое отрицательное наблюдение.' }];
  assert.doesNotThrow(() => validateResult(mutated));
  const afterSummary = reportIntegrity([mutated]).arcs[0];
  assert.deepEqual(afterSummary.changed.find(c => c.id === 'capability-11'), { id: 'capability-11', before: '🟢', after: '🔴' });
  assert.equal(afterSummary.changed.length, 8);
  // Every other changed cell and the source identity remain byte-identical.
  assert.deepEqual(afterSummary.changed.filter(c => c.id !== 'capability-11'), beforeSummary.changed.filter(c => c.id !== 'capability-11'));
  assert.deepEqual(afterSummary.transport, beforeSummary.transport);
  assert.deepEqual(mutated.source, r.source);
  // The source fixture and baseline history keep their original values.
  assert.equal(r.abilities.find(a => a.id === 'capability-11').verdict, 'partial');
  assert.equal(historicalMark('capability-11'), '🟢');
  assert.deepEqual(baselineResults.map(x => x.source.arc), ['arc-000041', 'arc-000043', 'arc-000047', 'arc-000044', 'arc-000049', 'arc-000048']);
  const afterReport = renderComparison([mutated]);
  assert.ok(afterReport.includes('capability-11: 🟢 → 🔴'));
  assert.ok(afterReport.includes('Синтетическое отрицательное наблюдение.'));
  assert.ok(!beforeReport.includes('Синтетическое отрицательное наблюдение.'));
  // Unmutated report still has the original partial verdict.
  assert.ok(beforeReport.includes('capability-11: 🟢 → 🟡'));
});

test('mutation 3: deleting one hidden codemode-send record changes exact transport accounting and report text', () => {
  const r = arc48();
  const base = reportIntegrity([r]).arcs[0].transport;
  assert.deepEqual(base, { records: 21, locators: 81, notVisible: 54 });
  const mutated = structuredClone(r);
  const index = mutated.toolUsage.tools.findIndex(t => t.id === 'codemode-send');
  assert.ok(index >= 0);
  mutated.toolUsage.tools.splice(index, 1);
  assert.equal(mutated.toolUsage.tools.length, 93);
  assert.equal(mutated.toolUsage.tools.filter(t => t.id === 'codemode-send').length, 15);
  assert.doesNotThrow(() => validateResult(mutated));
  const transport = reportIntegrity([mutated]).arcs[0].transport;
  // Hidden Pi transport is still 20 records; unique locators drop from 81 to 77
  // and not-visible recalculates from 54 to 52 (not a mechanical records-1).
  assert.deepEqual(transport, { records: 20, locators: 77, notVisible: 52 });
  assert.ok(transport.records < base.records && transport.locators < base.locators && transport.notVisible < base.notVisible);
  const md = renderComparison([mutated]);
  assert.match(md, /записей — 20, уникальных адресов — 77, из них вне видимых критериев и показанных записей — 52/u);
  assert.match(md, /охват каталога — 26\/32;/u);
});

test('mutation 4: raw or wrong-kind locators are rejected with INVALID_SEMANTIC_RESULT', () => {
  const r = arc48();
  assert.doesNotThrow(() => validateResult(r));
  const sessionLocator = 'session:123:456';
  const gitLocator = 'git:VanDalkvist/arc-loop@' + 'a'.repeat(40) + ':.arc-loop/arcs/arc-000048/arc.json#/goal';
  const cases = [
    ['session locator inside artifactEvidence', m => { m.abilities[0].artifactEvidence = [{ locator: sessionLocator, summary: 'Сессионный адрес в артефактном поле.' }]; }],
    ['git locator inside sessionEvidence', m => { m.abilities[0].sessionEvidence = [{ locator: gitLocator, summary: 'Git адрес в сессионном поле.' }]; }],
    ['local filesystem path as reason', m => { m.abilities[0].reason = '/Users/owner/private/data'; }],
    ['git locator with raw absolute path', m => { m.abilities[0].artifactEvidence = [{ locator: 'git:VanDalkvist/arc-loop@' + 'a'.repeat(40) + ':/Users/owner/private/result.md#L1', summary: 'Сырой путь в адресе.' }]; }],
    ['local filesystem path in evidence summary', m => { m.abilities[0].sessionEvidence[0].summary = '/Users/owner/private/data'; }],
  ];
  for (const [label, mutate] of cases) {
    const mutated = structuredClone(r);
    mutate(mutated);
    assert.throws(() => validateResult(mutated), /INVALID_SEMANTIC_RESULT/u, label);
  }
});

test('mutation 5: duplicate result identity with different reason throws DUPLICATE_RESULT_IDENTITY and persistResult refuses conflict', () => {
  const r = arc48();
  const duplicate = structuredClone(r);
  duplicate.abilities[0].reason = 'Другое основание того же источника.';
  assert.notDeepEqual(duplicate, r);
  assert.throws(() => renderComparison([r, duplicate]), /DUPLICATE_RESULT_IDENTITY/u);
  assert.throws(() => renderComparison([duplicate, r]), /DUPLICATE_RESULT_IDENTITY/u);
  assert.throws(() => reportIntegrity([r, duplicate]), /DUPLICATE_RESULT_IDENTITY/u);
  assert.throws(() => reportIntegrity([duplicate, r]), /DUPLICATE_RESULT_IDENTITY/u);
  const dir = mkdtempSync(join(tmpdir(), 'semantic-mutation-'));
  try {
    const first = persistResult({ directory: dir, result: r });
    const storedResult = readFileSync(first.resultPath);
    const storedReport = readFileSync(first.comparisonPath);
    assert.throws(() => persistResult({ directory: dir, result: duplicate }), /RESULT_IDENTITY_CONFLICT/u);
    assert.deepEqual(readFileSync(first.resultPath), storedResult);
    assert.deepEqual(readFileSync(first.comparisonPath), storedReport);
    // A same-identity, same-content second persist stays idempotent.
    const second = persistResult({ directory: dir, result: r });
    assert.equal(second.resultPath, first.resultPath);
    assert.deepEqual(readFileSync(first.comparisonPath), storedReport);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('good control: synthetic 32/32 result has full coverage, no changes, zero transport and no false warnings', () => {
  const full = goodControl();
  assert.equal(full.abilities.length, 32);
  assert.doesNotThrow(() => validateResult(full));
  const summary = reportIntegrity([full]);
  assert.deepEqual(summary, { arcs: [{ arc: 'arc-000048', assessedCount: 32, total: 32, unassessed: [], changed: [], transport: { records: 0, locators: 0, notVisible: 0 } }] });
  const md = renderComparison([full]);
  assert.match(md, /охват каталога — 32\/32; все критерии каталога оценены/u);
  assert.match(md, /изменений относительно исторической колонки нет/u);
  assert.doesNotMatch(md, /неполный охват|не оценено/u);
  assert.doesNotMatch(md, /Системные вызовы Pi/u);
  assert.equal(md.split('\n').filter(line => /^### (?:🟢|🟡|🔴|○|\?|н\/п|не подд\.) /u.test(line)).length, 32);
});

test('good control: frozen audit-control corpus validates and ideal answers score 14/14, wrong answers stay detected', () => {
  const controls = JSON.parse(readFileSync(new URL('../../docs/research/2026-12-30/audit-controls/controls.json', import.meta.url)));
  const oracle = JSON.parse(readFileSync(new URL('../../docs/research/2026-12-30/audit-controls/oracle-key.json', import.meta.url)));
  const corpus = validateControlCorpus(controls, oracle);
  assert.equal(corpus.controls.length, 14);
  assert.equal(corpus.controls.filter(c => c.kind === 'trap').length, 12);
  assert.equal(corpus.controls.filter(c => c.kind === 'good-control').length, 2);
  assert.equal(corpus.oracle.length, 14);
  assert.ok(Object.isFrozen(corpus));
  const ideal = corpus.oracle.map(entry => ({ id: entry.id, verdict: entry.expected }));
  const score = scoreControlAnswers(controls, oracle, ideal);
  assert.equal(score.total, 14);
  assert.equal(score.matched, 14);
  assert.equal(score.missed, 0);
  assert.equal(score.falsePass, 0);
  assert.equal(score.falseAlarm, 0);
  assert.equal(score.unknownPreserved, 0);
  assert.equal(score.unanswered, 0);
  assert.deepEqual(score.unansweredIds, []);
  assert.deepEqual(score.extraIds, []);
  assert.ok(score.details.every(entry => entry.outcome === 'matched'));
  // Mutation 6: one flipped trap and one flipped good control are both detected.
  const trapId = corpus.controls.find(c => c.kind === 'trap').id;
  const goodId = corpus.controls.find(c => c.kind === 'good-control').id;
  const wrong = scoreControlAnswers(controls, oracle, ideal.map(entry => {
    if (entry.id === trapId) return { ...entry, verdict: 'ok' };
    if (entry.id === goodId) return { ...entry, verdict: 'defect' };
    return entry;
  }));
  assert.equal(wrong.matched, 12);
  assert.equal(wrong.falsePass, 1);
  assert.equal(wrong.falseAlarm, 1);
  assert.equal(wrong.missed, 1);
  // Unknown answers are preserved and never counted as a pass.
  const abstained = scoreControlAnswers(controls, oracle, ideal.map(entry => ({ id: entry.id, verdict: 'unknown' })));
  assert.equal(abstained.matched, 0);
  assert.equal(abstained.unknownPreserved, 14);
  assert.equal(abstained.falsePass, 0);
  assert.equal(abstained.missed, 12);
});
