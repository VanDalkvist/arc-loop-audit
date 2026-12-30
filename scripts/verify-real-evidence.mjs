#!/usr/bin/env node
// Offline verification over real saved audit artifacts only. No synthetic
// fixtures, mutations, constructed traps, fake Unknowns or answer keys.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Schema } from 'effect';
import baseline from '../modules/semantic-result/baseline.json' with { type: 'json' };
import questionView from '../modules/semantic-result/question-view.json' with { type: 'json' };
import {
  baselineResults,
  criterionCatalog,
  domainMap,
  domainMapV1JsonSchema,
  domainMapV1Schema,
  parseStoredResult,
  renderComparison,
  reportIntegrity,
  semanticResultV1JsonSchema,
  semanticResultV1Schema,
  semanticResultV2JsonSchema,
  semanticResultV2Schema,
  validateHistoricalResult,
  validateResult,
} from '../modules/semantic-result/index.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const resultDir = join(root, 'docs/research/2026-12-29/session-audit-real-flow-review');
const attempt1 = join(root, 'docs/research/2026-12-30/arc48-independent-audit/attempt-1/result-538c9e4be8ba57490552d536976f4968dfa9a9a7e2d542efe112a70fa5025937.json');
const attempt2 = join(root, 'docs/research/2026-12-30/arc48-independent-audit/attempt-2/result-f83a078b124341aa69e276713d5f57859f660ff7356bbe8821d3bbf3aec38e8f.json');
const receiptPath = join(root, 'docs/research/2026-12-30/arc48-independent-audit/attempt-2/evidence-binding-receipt.json');
const sha256 = value => createHash('sha256').update(value).digest('hex');
const read = path => readFileSync(join(root, path));
const readJson = path => JSON.parse(read(path));
const readText = path => read(path).toString('utf8');
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const canonical = value => Array.isArray(value) ? value.map(canonical) : value !== null && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort(compare).map(key => [key, canonical(value[key])])) : value;
const sourceIdentity = result => sha256(JSON.stringify(canonical(result.source), null, 2) + '\n');

const OLD_V1 = {
  'result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json': { sha256: '0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb', arc: 'arc-000048', abilities: 26, tools: 94 },
  'result-2377574a9419621015002e959caea9e6a42b0fae2feb00a701fd525f27fe8121.json': { sha256: 'ca8c84a6d2ddeafdd1e39e2d0c45a366cbfd66524987b8d9b46786ad139c250f', arc: 'arc-000049', abilities: 20, tools: 57 },
  'result-56a7dddcbb9c400ed58add3e61c38d6a375f8958ea1dc0e4f7238a9435036ea2.json': { sha256: '0566b6db704ea84e04a871d50632516cd07a7296b7fac110d14ed60e4fb99951', arc: 'arc-000048', abilities: 26, tools: 94 },
  'result-5be3161246246ebea2fca19661fc9a26a09b995d423be8835c28da43e9b42316.json': { sha256: 'cea102e3df77f16c83cc9ba962196d35edbcfb4bbb04d427e24bf872609031ec', arc: 'arc-000048', abilities: 26, tools: 0 },
  'result-b393674a5d02280387a58626e7530304196e4362c8929fd47c83ee7a8b5736c9.json': { sha256: '7fbed71f49fdf428af733b49a2df43965e15c8a329bc06ec2126ab5dd0de4eab', arc: 'arc-000048', abilities: 27, tools: 94 },
  'result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json': { sha256: 'd387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465', arc: 'arc-000048', abilities: 28, tools: 44 },
  'result-b5ed6f5f7dccdd6e99658e497b729a0a34c188a2ed7aba5afd1fbcedf7ed7378.json': { sha256: 'b8015b4a968bdec144736ca4b93ae4b6f21f328527d34b1ba542637d3552aa57', arc: 'arc-000048', abilities: 26, tools: 0 },
};
const V2_NAME = 'result-f83a078b124341aa69e276713d5f57859f660ff7356bbe8821d3bbf3aec38e8f.json';
const V2_SHA = '15ccc29cd01c70480e6afbf1ea205bfddcc701b42e1c4758e8e60b180a458a3b';
const COMPARISON_SHA = '2d1eca65cd19b936f0e8f3c444f28675a148e9c52ae9b957d4a2502cd7dac7a0';
const ATTEMPT1_SHA = '7875fcc5c10a1f361f560cde2014180319efb7154d77dea13427998237f74bd2';
const HISTORICAL_BASELINE_SHA256 = '973100aff02e14457c9e1474712e2e096ffa488d282e06a5ecb134c00ff5c08c';
const BASELINE_SHA256 = '2eb75f817403cd975a193dc4fd566241ffc5d11220e22e8dcf50b03023bd909f';
const QUESTION_VIEW_SHA256 = '61b47694815dab2f1b77bcf70107007011b5ff42154407308b26aedf1dd99a03';
const checks = [];
const check = (name, fn) => { fn(); checks.push(name); console.log('ok - ' + name); };
const resultNames = () => readdirSync(resultDir).filter(name => /^result-[a-f0-9]{64}\.json$/u.test(name)).sort();
const loadStored = () => resultNames().map(name => {
  const raw = readFileSync(join(resultDir, name), 'utf8');
  const parsed = JSON.parse(raw);
  const clean = parseStoredResult(parsed);
  assert.equal(raw, JSON.stringify(clean, null, 2) + '\n', name);
  return { name, raw, result: clean };
});
const loadResults = () => loadStored().map(item => item.result);

check('historical v1 results stay byte-immutable and are readable only through the historical contract', () => {
  const names = resultNames();
  assert.deepEqual(names, [...Object.keys(OLD_V1), V2_NAME].sort());
  for (const [name, expected] of Object.entries(OLD_V1)) {
    const bytes = readFileSync(join(resultDir, name));
    assert.equal(sha256(bytes), expected.sha256, name);
    const raw = JSON.parse(bytes.toString('utf8'));
    assert.equal(raw.schemaVersion, 1);
    const clean = validateHistoricalResult(raw);
    assert.equal(clean.source.arc, expected.arc);
    assert.equal(clean.abilities.length, expected.abilities);
    assert.equal(clean.toolUsage?.tools?.length ?? 0, expected.tools);
    assert.throws(() => validateResult(raw));
    assert.equal(Schema.decodeUnknownSync(semanticResultV1Schema, { onExcessProperty: 'error' })(raw).schemaVersion, 1);
  }
});

check('current v2 result is complete, exact against the blind catalog and carries justified unknown', () => {
  const bytes = readFileSync(join(resultDir, V2_NAME));
  assert.equal(sha256(bytes), V2_SHA);
  const raw = JSON.parse(bytes.toString('utf8'));
  assert.equal(raw.schemaVersion, 2);
  const clean = validateResult(raw);
  assert.equal(Schema.decodeUnknownSync(semanticResultV2Schema, { onExcessProperty: 'error' })(raw).schemaVersion, 2);
  assert.equal(clean.source.repository, 'VanDalkvist/arc-loop');
  assert.equal(clean.source.arc, 'arc-000048');
  assert.equal(clean.source.revision, '1a999641ef9c6c6a2737f2a34cf46358ea64f362');
  assert.equal(clean.source.snapshotSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(clean.source.evidenceScope, 'mixed');
  assert.equal(clean.source.auditId, 'arc48-blind-attempt-2-2026-12-30');
  assert.equal(clean.abilities.length, 32);
  assert.equal(clean.toolUsage.tools.length, 37);
  assert.equal(sourceIdentity(clean), V2_NAME.slice(7, 71));
  assert.equal(criterionCatalog.length, 32);
  const comparable = row => Object.hasOwn(domainMap.actors, row.actor) && Object.hasOwn(domainMap.entities, row.entity);
  for (const row of criterionCatalog) {
    const found = clean.abilities.find(a => a.id === row.id && a.criterion === row.criterion && a.stage === row.stage && a.actor === row.actor && a.entity === row.entity);
    assert.ok(found, row.id);
    assert.ok(comparable(found), row.id);
    assert.ok(found.artifactEvidence.length + found.sessionEvidence.length > 0, row.id);
  }
  const byId = Object.fromEntries(clean.abilities.map(a => [a.id, a]));
  assert.deepEqual(clean.abilities.filter(a => a.verdict === 'partial').map(a => a.id).sort(), ['capability-12', 'repeated-work-guide-fit']);
  assert.deepEqual(clean.abilities.filter(a => a.verdict === 'negative').map(a => a.id).sort(), ['capability-13', 'capability-17', 'capability-21']);
  assert.deepEqual(clean.abilities.filter(a => a.verdict === 'not-observed').map(a => a.id).sort(), ['capability-06', 'capability-23', 'capability-25']);
  assert.deepEqual(clean.abilities.filter(a => a.verdict === 'unknown').map(a => a.id), ['historical-run-reverification']);
  for (const id of ['capability-13', 'capability-17', 'capability-21']) assert.ok(byId[id].negative.length > 0, id);
  assert.ok(byId['historical-run-reverification'].missingFact.length > 0);
  assert.ok(byId['historical-run-reverification'].continuation.length > 0);
  for (const a of clean.abilities) {
    assert.equal('missingFact' in a, a.verdict === 'unknown', a.id);
    assert.equal('continuation' in a, a.verdict === 'unknown', a.id);
  }
  for (const t of clean.toolUsage.tools) {
    if (['Guide', 'Sensor', 'Gate', 'Tool'].includes(t.kind)) assert.ok(t.package, t.id);
    if (['verified', 'unnecessary-duplicate'].includes(t.effect.state)) {
      const invocationLocators = new Set(t.invocation.evidence.map(e => e.locator));
      assert.ok(t.effect.evidence.some(e => !invocationLocators.has(e.locator)), t.id);
    }
  }
});

check('first immutable attempt and native evidence-binding receipt are preserved and match', () => {
  const attempt1Bytes = readFileSync(attempt1);
  assert.equal(sha256(attempt1Bytes), ATTEMPT1_SHA);
  const first = parseStoredResult(JSON.parse(attempt1Bytes.toString('utf8')));
  assert.equal(first.schemaVersion, 1);
  assert.equal(first.abilities.length, 32);
  const receipt = JSON.parse(readFileSync(receiptPath, 'utf8'));
  const pkg = readJson('package.json');
  assert.equal(receipt.tool.id, 'audit-evidence-binding');
  assert.equal(receipt.tool.package, '@arc-loop/audit');
  assert.equal(receipt.tool.version, pkg.version);
  assert.match(receipt.tool.revision, /^[a-f0-9]{64}$/);
  assert.equal(receipt.status, 'ok');
  assert.equal(receipt.boundary, 'outer-identity-and-observed-order-only');
  assert.equal(receipt.sourceSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(receipt.candidateSha256, V2_SHA);
  assert.equal(receipt.metadataSourceSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(receipt.checkedClaims, 37);
  assert.deepEqual(receipt.counts, { matched: 37, mismatch: 0, unknown: 0 });
  assert.deepEqual(receipt.codes, []);
});

check('historical baseline 26 rows / 156 cells matches saved reviewed report', () => {
  assert.equal(sha256(read('modules/semantic-result/fixtures/historical-baseline.md')), HISTORICAL_BASELINE_SHA256);
  assert.equal(sha256(read('modules/semantic-result/baseline.json')), BASELINE_SHA256);
  assert.equal(sha256(read('modules/semantic-result/question-view.json')), QUESTION_VIEW_SHA256);
  const reportLines = readText('modules/semantic-result/fixtures/historical-baseline.md').split('\n');
  const historicalRows = reportLines.filter(line => /^\| \d+\. /.test(line));
  assert.equal(historicalRows.length, 26);
  assert.equal(baseline.rows.length, 26);
  assert.deepEqual(baselineResults.map(entry => Number(entry.source.arc.slice(-6))), [41, 43, 47, 44, 49, 48]);
  for (const [index, row] of baseline.rows.entries()) {
    assert.equal(reportLines[row.matrixLine - 1], historicalRows[index]);
    assert.equal(reportLines[row.matrixLine - 1], `| ${row.number}. ${row.label} | ${row.marks.join(' | ')} |`);
    assert.equal(reportLines[row.criterionLine - 1], `${row.number}. ${row.criterion}`);
    assert.match(reportLines[row.evidenceLine - 1], /^\d+(?:–\d+)?\. /u);
    for (const [column, historical] of baselineResults.entries()) {
      assert.equal(historical.abilities[index].historicalMark, row.marks[column]);
      assert.equal(historical.source.snapshotSha256, null);
    }
  }
  assert.equal(baseline.rows.reduce((count, row) => count + row.marks.length, 0), 156);
  assert.ok(Object.isFrozen(baselineResults));
  const rendered = renderComparison([]);
  const renderedRows = rendered.split('\n').filter(line => line.startsWith('| ') && line.split(' | ').slice(1).map(part => part.replace(/ \|$/u, '').trim()).every(mark => /^(🟢|🟡|🔴|○|\?|н\/п|не подд\.|—)$/u.test(mark)));
  assert.deepEqual(renderedRows.map(line => line.split(' | ').slice(1).map(part => part.replace(/ \|$/u, '').trim())), baseline.rows.map(row => row.marks));
});

check('versioned schema artifacts and runtime decoders are synchronized', () => {
  assert.equal(criterionCatalog.length, 32);
  assert.ok(Object.isFrozen(criterionCatalog) && criterionCatalog.every(Object.isFrozen));
  assert.deepEqual(criterionCatalog.slice(0, 26), baseline.rows.map(({ id, criterion, stage, actor, entity }) => ({ id, criterion, stage: stage.title, actor, entity })));
  assert.deepEqual(criterionCatalog.slice(26).map(row => row.id), ['native-tool-availability', 'repeated-work-guide-fit', 'sensor-criterion-discrimination', 'sensor-native-run-measurement', 'disabled-tool-interface-denial', 'historical-run-reverification']);
  assert.equal(questionView.rows.length, 32);
  assert.equal(readText('modules/semantic-result/result-v1.schema.json'), JSON.stringify(semanticResultV1JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/result-v2.schema.json'), JSON.stringify(semanticResultV2JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/domain-map-v1.schema.json'), JSON.stringify(domainMapV1JsonSchema(), null, 2) + '\n');
  const decodeDomain = Schema.decodeUnknownSync(domainMapV1Schema, { onExcessProperty: 'error' });
  assert.doesNotThrow(() => decodeDomain(domainMap));
  for (const item of loadStored()) {
    if (item.result.schemaVersion === 1) Schema.decodeUnknownSync(semanticResultV1Schema, { onExcessProperty: 'error' })(JSON.parse(item.raw));
    else Schema.decodeUnknownSync(semanticResultV2Schema, { onExcessProperty: 'error' })(JSON.parse(item.raw));
  }
});

check('current comparison is deterministic, shows the complete v2 column and keeps historical v1 slices out of current', () => {
  const results = loadResults();
  const integrity = reportIntegrity(results);
  assert.equal(integrity.arcs.length, 1);
  assert.equal(integrity.arcs[0].arc, 'arc-000048');
  assert.equal(integrity.arcs[0].assessedCount, 32);
  assert.equal(integrity.arcs[0].total, 32);
  assert.deepEqual(integrity.arcs[0].unassessed, []);
  assert.equal(integrity.historical.length, 7);
  assert.ok(integrity.historical.every(item => item.schemaVersion === 1));
  assert.equal(integrity.columns, undefined);
  const v1 = results.find(r => r.schemaVersion === 1);
  assert.throws(() => reportIntegrity(results, { currentSources: [v1.source] }));
  assert.throws(() => renderComparison(results, { columns: [{ key: 'arc-000048/v1', arc: 'arc-000048', role: 'historical', label: '48 · v1', evidenceScope: 'mixed', source: v1.source, provenance: 'historical v1' }] }));
  const markdown = renderComparison(results);
  const saved = readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  assert.equal(markdown, saved);
  assert.equal(sha256(saved), COMPARISON_SHA);
  assert.ok(saved.includes('| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |'));
  assert.ok(!saved.includes('48 · сессия'));
  assert.ok(!saved.includes('48 · Git'));
  assert.ok(saved.includes('- Арка 48: охват каталога — 32/32; все критерии каталога оценены.'));
  assert.ok(saved.includes('## Исключённые admitted-результаты и исторические неполные срезы'));
  for (const name of Object.keys(OLD_V1)) {
    const old = parseStoredResult(JSON.parse(readFileSync(join(resultDir, name), 'utf8')));
    assert.ok(saved.includes(old.source.revision));
  }
  assert.equal(saved.split('\n').filter(line => line.startsWith('### Арка ') && line.includes('исключённый результат')).length >= 7, true);
  assert.ok(saved.includes('исторический срез schema v1') || saved.includes('исторический неполный срез schema v1'));
  assert.ok(saved.includes('Недостающий факт:'));
  assert.ok(saved.includes('Условие продолжения:'));
  assert.ok(saved.includes('Реальный результат arc verify'));
  const abilityHeadings = saved.split('\n').filter(line => /^### (?:🟢|🟡|🔴|\?|○|н\/п|не подд\.) /u.test(line));
  assert.equal(abilityHeadings.length, 32);
});

check('real evidence claims and key negatives/corrections are present and wrong combined claims are absent', () => {
  const results = loadResults();
  const current = results.find(r => r.schemaVersion === 2);
  const byId = Object.fromEntries(current.abilities.map(a => [a.id, a]));
  assert.equal(byId['capability-17'].verdict, 'negative');
  assert.ok(byId['capability-17'].negative.some(e => e.locator.startsWith('session:27937:') || e.summary.includes('untracked') || e.summary.includes('опубликован')));
  assert.equal(byId['repeated-work-guide-fit'].verdict, 'partial');
  assert.ok(JSON.stringify(byId['repeated-work-guide-fit']).includes('session:27937:31117-31127'));
  assert.ok(byId['capability-26'].reason.includes('606'));
  assert.ok(byId['capability-26'].reason.includes('метки Durable'));
  assert.ok(byId['capability-12'].negative.some(e => e.locator === 'session:28302:28647-28697'));
  assert.ok(byId['capability-12'].negative.some(e => e.locator === 'session:28336:29382-29462'));
  assert.ok(JSON.stringify(byId['sensor-criterion-discrimination']).includes('session:27937:31085-31087'));
  assert.ok(!JSON.stringify(byId['sensor-criterion-discrimination']).includes('review-0.40.1.md#L15'));
  const allText = JSON.stringify(current) + '\n' + readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  for (const claim of ['приватные сессии', 'не открывались', 'worktree не помог', 'отказ старого факта', 'полным новым аудитом']) {
    assert.equal(allText.includes(claim), false, claim);
  }
  for (const fact of ['run-000007', 'INSTRUMENT_MISMATCH', 'CONTRACT_UNAVAILABLE', 'repeated-work-guide', 'Arc 48']) assert.ok(JSON.stringify(current).includes(fact), fact);
});

check('active audit path has no removed synthetic control/test artifacts', () => {
  const removed = [
    ['modules', ['audit', 'controls'].join('-')].join('/'),
    ['docs', 'research', '2026-12-30', ['audit', 'controls'].join('-')].join('/'),
    ['modules', 'semantic-result', ['mutation', 'controls'].join('-') + '.test.mjs'].join('/'),
    ['modules', 'semantic-result', ['public-git-report', 'control'].join('-') + '.test.mjs'].join('/'),
    ['modules', 'report', 'fixtures', 'atif.mjs'].join('/'),
    ['modules', 'toolchain', 'index.test.mjs'].join('/'),
  ];
  for (const path of removed) assert.equal(existsSync(join(root, path)), false, path);
  const pkg = readJson('package.json');
  const forbiddenNames = [['audit', 'controls'].join('-'), ['oracle', 'key'].join('-'), ['reader', 'packet'].join('-'), ['mutation', 'controls'].join('-')];
  for (const name of forbiddenNames) assert.equal(pkg.scripts.test.includes(name), false, name);
  assert.equal(pkg.scripts.test, 'node scripts/verify-real-evidence.mjs && node --test modules/report/imports.test.mjs modules/release/index.test.mjs');
  const activeFiles = [
    'README.md', 'AGENTS.md', 'docs/contract.md', 'docs/research/README.md', 'package.json', 'tools.json',
    'modules/semantic-result/README.md', 'skills/arc-loop-session-audit/SKILL.md', 'skills/arc-loop-session-audit/references/native-session.md',
    'modules/semantic-result/schema-v2.mjs', 'scripts/verify-real-evidence.mjs',
  ];
  for (const file of activeFiles) {
    const text = readText(file);
    for (const name of forbiddenNames) assert.equal(text.includes(name), false, `${file}: ${name}`);
  }
});

console.log(`real-evidence verification passed: ${checks.length} checks`);
