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
  renderComparison,
  reportIntegrity,
  semanticResultV1JsonSchema,
  semanticResultV1Schema,
  validateResult,
} from '../modules/semantic-result/index.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const resultDir = join(root, 'docs/research/2026-12-29/session-audit-real-flow-review');
const sha256 = value => createHash('sha256').update(value).digest('hex');
const read = path => readFileSync(join(root, path));
const readJson = path => JSON.parse(read(path));
const readText = path => read(path).toString('utf8');

const REAL_RESULTS = {
  'result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json': { sha256: '0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb', arc: 'arc-000048', abilities: 26, tools: 94 },
  'result-2377574a9419621015002e959caea9e6a42b0fae2feb00a701fd525f27fe8121.json': { sha256: 'ca8c84a6d2ddeafdd1e39e2d0c45a366cbfd66524987b8d9b46786ad139c250f', arc: 'arc-000049', abilities: 20, tools: 57 },
  'result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json': { sha256: 'd387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465', arc: 'arc-000048', abilities: 28, tools: 44 },
  'result-b5ed6f5f7dccdd6e99658e497b729a0a34c188a2ed7aba5afd1fbcedf7ed7378.json': { sha256: 'b8015b4a968bdec144736ca4b93ae4b6f21f328527d34b1ba542637d3552aa57', arc: 'arc-000048', abilities: 26, tools: 0 },
};
const COMPARISON_SHA256 = 'bd48f1b5141b02ea7afd5b78b2869ce126281d247eb6b7b4e6a9d8aa0e3af21b';
const HISTORICAL_BASELINE_SHA256 = '973100aff02e14457c9e1474712e2e096ffa488d282e06a5ecb134c00ff5c08c';
const BASELINE_SHA256 = '2eb75f817403cd975a193dc4fd566241ffc5d11220e22e8dcf50b03023bd909f';
const QUESTION_VIEW_SHA256 = '61b47694815dab2f1b77bcf70107007011b5ff42154407308b26aedf1dd99a03';
const UNSASSESSED = ['native-tool-availability', 'repeated-work-guide-fit', 'sensor-criterion-discrimination', 'sensor-native-run-measurement', 'disabled-tool-interface-denial', 'historical-run-reverification'];
const CHANGED = [
  { id: 'capability-12', before: '🟢', after: '🟡' },
  { id: 'capability-18', before: '🟢', after: '🟡' },
  { id: 'capability-23', before: '○', after: '?' },
];
const checks = [];
const check = (name, fn) => { fn(); checks.push(name); console.log('ok - ' + name); };

check('real immutable result files: exact names, hashes, shape and counts', () => {
  const names = readdirSync(resultDir).filter(name => /^result-[a-f0-9]{64}\.json$/u.test(name)).sort();
  assert.deepEqual(names, Object.keys(REAL_RESULTS).sort());
  for (const name of names) {
    const bytes = readFileSync(join(resultDir, name));
    const expected = REAL_RESULTS[name];
    assert.equal(sha256(bytes), expected.sha256, name);
    const raw = JSON.parse(bytes.toString('utf8'));
    const clean = validateResult(raw);
    assert.equal(clean.source.arc, expected.arc);
    assert.equal(clean.source.repository, 'VanDalkvist/arc-loop');
    assert.equal(clean.abilities.length, expected.abilities);
    assert.equal(clean.toolUsage?.tools?.length ?? 0, expected.tools);
  }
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

check('real criterion catalog and versioned schemas match runtime definitions', () => {
  assert.equal(criterionCatalog.length, 32);
  assert.ok(Object.isFrozen(criterionCatalog) && criterionCatalog.every(Object.isFrozen));
  assert.deepEqual(criterionCatalog.slice(0, 26), baseline.rows.map(({ id, criterion, stage, actor, entity }) => ({ id, criterion, stage: stage.title, actor, entity })));
  assert.deepEqual(criterionCatalog.slice(26).map(row => row.id), UNSASSESSED);
  assert.equal(questionView.rows.length, 32);
  assert.equal(readText('modules/semantic-result/result-v1.schema.json'), JSON.stringify(semanticResultV1JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/domain-map-v1.schema.json'), JSON.stringify(domainMapV1JsonSchema(), null, 2) + '\n');
  const decodeResult = Schema.decodeUnknownSync(semanticResultV1Schema, { onExcessProperty: 'error' });
  const decodeDomain = Schema.decodeUnknownSync(domainMapV1Schema, { onExcessProperty: 'error' });
  for (const name of Object.keys(REAL_RESULTS)) decodeResult(JSON.parse(readFileSync(join(resultDir, name), 'utf8')));
  assert.doesNotThrow(() => decodeDomain(domainMap));
});

check('actual comparison is byte-identical deterministic render and discloses real coverage/deltas', () => {
  const results = Object.keys(REAL_RESULTS).sort().map(name => JSON.parse(readFileSync(join(resultDir, name), 'utf8')));
  const current = results.find(result => result.source.evidenceScope === 'public-git');
  assert.ok(current);
  assert.equal(current.source.arc, 'arc-000048');
  assert.equal(current.source.revision, '94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a');
  assert.equal(current.source.snapshotSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  const summary = reportIntegrity(results, { currentSources: [current.source] });
  assert.equal(Object.isFrozen(summary), true);
  assert.equal(Object.isFrozen(summary.arcs[0].transport), true);
  assert.equal(summary.arcs.length, 1);
  const [arc] = summary.arcs;
  assert.equal(arc.arc, 'arc-000048');
  assert.equal(arc.assessedCount, 26);
  assert.equal(arc.total, 32);
  assert.deepEqual(arc.unassessed, UNSASSESSED);
  assert.deepEqual(arc.changed, CHANGED);
  assert.deepEqual(arc.transport, { records: 0, locators: 0, notVisible: 0 });
  const markdown = renderComparison(results, { currentSources: [current.source] });
  const saved = readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  assert.equal(markdown, saved);
  assert.equal(sha256(saved), COMPARISON_SHA256);
  assert.match(saved, /охват каталога — 26\/32; неполный охват, не оценено \(6\): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`/u);
  for (const change of CHANGED) assert.ok(saved.includes(change.id + ': ' + change.before + ' → ' + change.after));
  assert.doesNotMatch(saved, /полным новым аудитом/u);
  assert.ok(saved.includes('## Исключённые admitted-результаты'));
  const excluded = results.filter(result => result !== current);
  for (const result of excluded) {
    assert.ok(saved.includes(`### Арка ${Number(result.source.arc.slice(-6))} — исключённый результат (ревизия ${result.source.revision}, снимок ${result.source.snapshotSha256})`));
  }
  for (const ability of current.abilities) {
    assert.ok(saved.includes(`Критерий: ${ability.id}.`));
    for (const entry of [...ability.artifactEvidence, ...ability.sessionEvidence, ...ability.negative, ...ability.correction]) assert.ok(saved.includes(entry.locator));
  }
});

check('real session and public-Git columns render separately without replacing each other', () => {
  const results = Object.keys(REAL_RESULTS).sort().map(name => JSON.parse(readFileSync(join(resultDir, name), 'utf8')));
  const session = results.find(result => result.source.arc === 'arc-000048' && result.abilities.length === 26 && !result.source.evidenceScope);
  const git = results.find(result => result.source.evidenceScope === 'public-git');
  assert.ok(session && git);
  const columns = [
    { key: 'arc-000048/session', arc: 'arc-000048', role: 'session', label: '48 · сессия', evidenceScope: 'authorized-session', source: session.source, provenance: 'result-0b4d3b9c — реальный session-аудит Arc 48 (manual-assisted)' },
    { key: 'arc-000048/public-git', arc: 'arc-000048', role: 'public-git', label: '48 · Git', evidenceScope: 'public-git', source: git.source, provenance: 'result-b8015b4a — реальный public-Git аудит Arc 48' },
  ];
  const summary = reportIntegrity(results, { columns });
  assert.equal(summary.arcs.length, 0);
  assert.equal(summary.columns.length, 2);
  const [sessionColumn, gitColumn] = summary.columns;
  assert.equal(sessionColumn.key, columns[0].key);
  assert.equal(sessionColumn.assessedCount, 26);
  assert.equal(sessionColumn.total, 32);
  assert.deepEqual(sessionColumn.unassessed, UNSASSESSED);
  assert.equal(sessionColumn.changed.length, 8);
  assert.deepEqual(sessionColumn.transport, { records: 21, locators: 81, notVisible: 54 });
  assert.equal(gitColumn.key, columns[1].key);
  assert.equal(gitColumn.assessedCount, 26);
  assert.equal(gitColumn.total, 32);
  assert.deepEqual(gitColumn.unassessed, UNSASSESSED);
  assert.deepEqual(gitColumn.changed, CHANGED);
  assert.deepEqual(gitColumn.transport, { records: 0, locators: 0, notVisible: 0 });
  const markdown = renderComparison(results, { columns });
  assert.ok(markdown.includes('| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |'));
  assert.ok(markdown.includes('## Арка 48 — свежие основания (колонка «48 · сессия», authorized-session)'));
  assert.ok(markdown.includes('## Арка 48 — свежие основания (колонка «48 · Git», public-git)'));
  assert.ok(!markdown.includes('\n## Арка 48 — свежие основания\n'));
  for (const [column, revision] of [[columns[0], session.source.revision], [columns[1], git.source.revision]]) {
    const line = markdown.split('\n').find(item => item.includes('колонка «' + column.label + '» (ключ'));
    assert.ok(line && line.includes(revision) && line.includes(column.evidenceScope) && line.includes(column.provenance));
    assert.ok(markdown.includes('колонка «' + column.label + '»: охват каталога — 26/32'));
  }
  const changesSection = markdown.split('## Изменения относительно исторической колонки')[1].split('**Термины Arc Loop:**')[0];
  assert.ok(changesSection.includes('колонка «48 · сессия»: изменено 8 ячеек'));
  assert.ok(changesSection.includes('колонка «48 · Git»: изменено 3 ячеек'));
  assert.ok(markdown.includes('### Арка 48 — исключённый результат (ревизия ' + results.find(result => result.abilities.length === 28).source.revision));
  assert.ok(markdown.includes('### Арка 49 — исключённый результат (ревизия ' + results.find(result => result.source.arc === 'arc-000049').source.revision));
  assert.ok(!markdown.includes('### Арка 48 — исключённый результат (ревизия ' + session.source.revision));
  const rowLine = question => markdown.split('\n').find(line => line.startsWith('| ' + question + ' |'));
  for (const row of baseline.rows) {
    const question = questionView.rows.find(entry => entry.id === row.id && entry.criterion === row.criterion && entry.actor === row.actor && entry.entity === row.entity).question;
    const line = rowLine(question);
    assert.ok(line, row.id);
    const parts = line.split(' | ').slice(1).map(part => part.replace(/ \|$/u, ''));
    assert.deepEqual(parts.slice(0, 5), row.marks.slice(0, 5), row.id);
    assert.equal(parts.length, 7, row.id);
  }
  for (const id of UNSASSESSED) {
    const row = questionView.rows.find(entry => entry.id === id);
    const line = rowLine(row.question);
    assert.ok(line, id);
    const parts = line.split(' | ').slice(1).map(part => part.replace(/ \|$/u, ''));
    assert.deepEqual(parts.slice(5), ['?', '?'], id);
  }
});

check('active audit path has no removed synthetic control/test artifacts', () => {
  const removed = [
    ['modules', ['audit','controls'].join('-')].join('/'),
    ['docs', 'research', '2026-12-30', ['audit','controls'].join('-')].join('/'),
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
    'scripts/verify-real-evidence.mjs',
  ];
  for (const file of activeFiles) {
    const text = readText(file);
    for (const name of forbiddenNames) assert.equal(text.includes(name), false, `${file}: ${name}`);
  }
});

console.log(`real-evidence verification passed: ${checks.length} checks`);
