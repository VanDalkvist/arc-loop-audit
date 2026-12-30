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
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const canonical = value => Array.isArray(value) ? value.map(canonical) : value !== null && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort(compare).map(key => [key, canonical(value[key])])) : value;
const sourceIdentity = result => sha256(JSON.stringify(canonical(result.source), null, 2) + '\n');

const REAL_RESULTS = {
  'result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json': { sha256: '0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb', arc: 'arc-000048', abilities: 26, tools: 94 },
  'result-2377574a9419621015002e959caea9e6a42b0fae2feb00a701fd525f27fe8121.json': { sha256: 'ca8c84a6d2ddeafdd1e39e2d0c45a366cbfd66524987b8d9b46786ad139c250f', arc: 'arc-000049', abilities: 20, tools: 57 },
  'result-b393674a5d02280387a58626e7530304196e4362c8929fd47c83ee7a8b5736c9.json': { sha256: '7fbed71f49fdf428af733b49a2df43965e15c8a329bc06ec2126ab5dd0de4eab', arc: 'arc-000048', abilities: 27, tools: 94 },
  'result-5be3161246246ebea2fca19661fc9a26a09b995d423be8835c28da43e9b42316.json': { sha256: 'cea102e3df77f16c83cc9ba962196d35edbcfb4bbb04d427e24bf872609031ec', arc: 'arc-000048', abilities: 26, tools: 0 },
  'result-56a7dddcbb9c400ed58add3e61c38d6a375f8958ea1dc0e4f7238a9435036ea2.json': { sha256: '0566b6db704ea84e04a871d50632516cd07a7296b7fac110d14ed60e4fb99951', arc: 'arc-000048', abilities: 26, tools: 94 },
  'result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json': { sha256: 'd387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465', arc: 'arc-000048', abilities: 28, tools: 44 },
  'result-b5ed6f5f7dccdd6e99658e497b729a0a34c188a2ed7aba5afd1fbcedf7ed7378.json': { sha256: 'b8015b4a968bdec144736ca4b93ae4b6f21f328527d34b1ba542637d3552aa57', arc: 'arc-000048', abilities: 26, tools: 0 },
};
const COMPARISON_SHA256 = 'd44b134dce8ecf9b73cf72955150795e32d862c0fb0eae933cc1ac72c77cf217';
const HISTORICAL_BASELINE_SHA256 = '973100aff02e14457c9e1474712e2e096ffa488d282e06a5ecb134c00ff5c08c';
const BASELINE_SHA256 = '2eb75f817403cd975a193dc4fd566241ffc5d11220e22e8dcf50b03023bd909f';
const QUESTION_VIEW_SHA256 = '61b47694815dab2f1b77bcf70107007011b5ff42154407308b26aedf1dd99a03';
const SESSION_RESULT = 'result-b393674a5d02280387a58626e7530304196e4362c8929fd47c83ee7a8b5736c9.json';
const SESSION_R1_RESULT = 'result-56a7dddcbb9c400ed58add3e61c38d6a375f8958ea1dc0e4f7238a9435036ea2.json';
const GIT_RESULT = 'result-5be3161246246ebea2fca19661fc9a26a09b995d423be8835c28da43e9b42316.json';
const OLD_RESULT = 'result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json';
const OLD_PUBLIC_GIT_RESULT = 'result-b5ed6f5f7dccdd6e99658e497b729a0a34c188a2ed7aba5afd1fbcedf7ed7378.json';
const UNSASSESSED = ['native-tool-availability', 'repeated-work-guide-fit', 'sensor-criterion-discrimination', 'sensor-native-run-measurement', 'disabled-tool-interface-denial', 'historical-run-reverification'];
const CHANGED = [
  { id: 'capability-12', before: '🟢', after: '🟡' },
  { id: 'capability-18', before: '🟢', after: '🟡' },
  { id: 'capability-23', before: '○', after: '?' },
];
const FORBIDDEN_CLAIMS = [
  'INSTRUMENT_MISMATCH 30300/30320/30328',
  'INSTRUMENT_MISMATCH 30300→30302, 30320→30322, 30328→30330',
  'mismatch авторского Run006',
  'Старый авторский Run006 не завершился из-за инструмента',
  'worktree не помог',
  'не устранила отказ',
  'приватные сессии',
  'не открывались',
  'session-колонке',
  'более сильное качество',
  'отказ старого факта',
  'session:27951:30031',
  'session:27951:30033',
  'В реальных ветках A/B guide применён к повторной работе.',
  'вернул совет use-ready/create-local',
];
const checks = [];
const check = (name, fn) => { fn(); checks.push(name); console.log('ok - ' + name); };
const resultNames = () => readdirSync(resultDir).filter(name => /^result-[a-f0-9]{64}\.json$/u.test(name)).sort();
const loadResults = () => resultNames().map(name => JSON.parse(readFileSync(join(resultDir, name), 'utf8')));
const loadColumns = () => {
  const config = readJson('docs/research/2026-12-29/session-audit-real-flow-review/comparison-columns.json');
  assert.equal(config.schemaVersion, 1);
  assert.ok(Array.isArray(config.columns));
  return config.columns;
};

check('real immutable result files: exact names, hashes, shape and counts', () => {
  assert.deepEqual(resultNames(), Object.keys(REAL_RESULTS).sort());
  for (const name of resultNames()) {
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

check('session and public-Git corrected sources carry explicit audit identity and scope', () => {
  const results = loadResults();
  const session = results.find(result => result.source.auditId === 'arc48-session-predicate-r2-2026-12-30');
  const oldSession = results.find(result => result.source.auditId === 'arc48-session-corrected-2026-12-30');
  const git = results.find(result => result.source.auditId === 'arc48-public-git-corrected-r2-2026-12-30');
  assert.ok(session && oldSession && git);
  assert.equal(session.source.evidenceScope, 'mixed');
  assert.equal(session.source.auditId, 'arc48-session-predicate-r2-2026-12-30');
  assert.equal(oldSession.abilities.length, 26);
  assert.equal(oldSession.toolUsage?.tools?.length, 94);
  assert.equal(session.source.revision, '1a999641ef9c6c6a2737f2a34cf46358ea64f362');
  assert.equal(session.source.snapshotSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(session.abilities.length, 27);
  assert.equal(session.toolUsage?.tools?.length, 94);
  assert.equal(git.source.evidenceScope, 'mixed');
  assert.equal(git.source.auditId, 'arc48-public-git-corrected-r2-2026-12-30');
  assert.ok(git.limitations.some(line => line.includes('Основа public-Git') && line.includes('сырые данные не публикуются')));
  assert.equal(git.limitations.some(line => line.includes('приватные сессии') || line.includes('не открывались')), false);
  assert.equal(git.source.revision, '94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a');
  assert.equal(git.source.snapshotSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(git.abilities.length, 26);
  assert.equal(git.toolUsage, undefined);
  const old = results.find(result => JSON.stringify(result.source) === JSON.stringify({ arc: 'arc-000048', repository: 'VanDalkvist/arc-loop', revision: '1a999641ef9c6c6a2737f2a34cf46358ea64f362', snapshotSha256: '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b' }));
  assert.ok(old);
  assert.equal(sha256(readFileSync(join(resultDir, OLD_RESULT))), REAL_RESULTS[OLD_RESULT].sha256);
  assert.equal(sha256(readFileSync(join(resultDir, OLD_PUBLIC_GIT_RESULT))), REAL_RESULTS[OLD_PUBLIC_GIT_RESULT].sha256);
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
  for (const name of resultNames()) decodeResult(JSON.parse(readFileSync(join(resultDir, name), 'utf8')));
  assert.doesNotThrow(() => decodeDomain(domainMap));
});

check('saved comparison columns are data-driven and selected explicitly', () => {
  const columns = loadColumns();
  assert.equal(columns.length, 2);
  assert.deepEqual(columns.map(column => ({ key: column.key, role: column.role, label: column.label, evidenceScope: column.evidenceScope })), [
    { key: 'arc-000048/session', role: 'session', label: '48 · сессия', evidenceScope: 'mixed' },
    { key: 'arc-000048/corrected-git', role: 'public-git', label: '48 · Git', evidenceScope: 'mixed' },
  ]);
  for (const column of columns) {
    assert.equal(column.arc, 'arc-000048');
    assert.ok(column.provenance.length > 0);
    assert.equal(column.source.arc, 'arc-000048');
  }
  const results = loadResults();
  const sources = results.map(result => JSON.stringify(canonical(result.source)));
  for (const column of columns) assert.ok(sources.includes(JSON.stringify(canonical(column.source))));
  assert.equal(JSON.stringify(canonical(columns[0].source)), JSON.stringify(canonical(results.find(result => result.source.auditId === 'arc48-session-predicate-r2-2026-12-30').source)));
  assert.equal(JSON.stringify(canonical(columns[1].source)), JSON.stringify(canonical(results.find(result => result.source.auditId === 'arc48-public-git-corrected-r2-2026-12-30').source)));
});

check('actual comparison is byte-identical deterministic render of explicit columns and discloses coverage/deltas/exclusions', () => {
  const results = loadResults();
  const columns = loadColumns();
  const summary = reportIntegrity(results, { columns });
  assert.equal(Object.isFrozen(summary), true);
  assert.equal(summary.arcs.length, 0);
  assert.equal(summary.columns.length, 2);
  for (const [index, entry] of summary.columns.entries()) {
    const isSession = index === 0;
    assert.equal(entry.key, columns[index].key);
    assert.equal(Object.isFrozen(entry), true);
    assert.equal(entry.arc, 'arc-000048');
    assert.equal(entry.evidenceScope, columns[index].evidenceScope);
    assert.equal(entry.assessedCount, isSession ? 27 : 26);
    assert.equal(entry.total, 32);
    assert.deepEqual(entry.unassessed, isSession ? UNSASSESSED.filter(id => id !== 'repeated-work-guide-fit') : UNSASSESSED);
    assert.deepEqual(entry.changed, CHANGED);
  }
  assert.deepEqual(summary.columns[0].transport, { records: 21, locators: 81, notVisible: 54 });
  assert.deepEqual(summary.columns[1].transport, { records: 0, locators: 0, notVisible: 0 });
  assert.equal(summary.columns[0].auditId, 'arc48-session-predicate-r2-2026-12-30');
  assert.equal(summary.columns[1].auditId, 'arc48-public-git-corrected-r2-2026-12-30');
  const markdown = renderComparison(results, { columns });
  const saved = readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  assert.equal(markdown, saved);
  assert.equal(sha256(saved), COMPARISON_SHA256);
  assert.ok(saved.includes('| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 · сессия | 48 · Git |'));
  assert.ok(saved.includes('## Арка 48 — свежие основания (колонка «48 · сессия», mixed)'));
  assert.ok(saved.includes('## Арка 48 — свежие основания (колонка «48 · Git», mixed)'));
  assert.ok(!saved.includes('\n## Арка 48 — свежие основания\n'));
  for (const [index, column] of columns.entries()) {
    const line = saved.split('\n').find(item => item.includes('колонка «' + column.label + '» (ключ'));
    assert.ok(line && line.includes(column.source.revision) && line.includes(column.source.snapshotSha256) && line.includes(column.evidenceScope) && line.includes(column.provenance) && line.includes(column.source.auditId));
    if (index === 0) {
      assert.ok(saved.includes('колонка «' + column.label + '»: охват каталога — 27/32; неполный охват, не оценено (5): `native-tool-availability`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`'));
    } else {
      assert.ok(saved.includes('колонка «' + column.label + '»: охват каталога — 26/32; неполный охват, не оценено (6): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`'));
    }
  }
  const changesSection = saved.split('## Изменения относительно исторической колонки')[1].split('**Термины Arc Loop:**')[0];
  for (const column of columns) {
    assert.ok(changesSection.includes('колонка «' + column.label + '»: изменено 3 ячеек'));
    for (const change of CHANGED) assert.ok(changesSection.includes(column.label) || changesSection.includes(change.id + ': ' + change.before + ' → ' + change.after));
  }
  for (const change of CHANGED) assert.ok(changesSection.includes(change.id + ': ' + change.before + ' → ' + change.after));
  assert.doesNotMatch(saved, /полным новым аудитом/u);
  assert.ok(saved.includes('## Исключённые admitted-результаты'));
  const activeIdentities = new Set(columns.map(column => sourceIdentity({ source: column.source })));
  const excluded = results.filter(result => !activeIdentities.has(sourceIdentity(result)));
  assert.equal(excluded.length, 5);
  assert.deepEqual(new Set(excluded.map(result => result.source.revision)), new Set(['1a999641ef9c6c6a2737f2a34cf46358ea64f362', '94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a', 'af3f194c87fbfb82f0051346c5d29a2ae91ea642', '1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8']));
  const excludedSection = saved.split('## Исключённые admitted-результаты')[1];
  for (const result of excluded) {
    assert.ok(excludedSection.includes('### Арка ' + Number(result.source.arc.slice(-6)) + ' — исключённый результат (ревизия ' + result.source.revision + ', снимок ' + result.source.snapshotSha256 + ')'));
    assert.ok(excludedSection.includes('Source identity: `' + sourceIdentity(result) + '`'));
  }
  for (const identity of activeIdentities) assert.equal(excludedSection.includes('Source identity: `' + identity + '`'), false);
  assert.ok(excludedSection.includes('неполный результат другого объёма (9/26 базовых критериев)'));
  assert.ok(excludedSection.includes('неполный результат другого объёма (0/26 базовых критериев)'));
  assert.ok(excludedSection.includes('другой результат той же арки; выбраны явные колонки-источники columns'));
  for (const id of UNSASSESSED) {
    const row = questionView.rows.find(entry => entry.id === id);
    const line = saved.split('\n').find(item => item.startsWith('| ' + row.question + ' |'));
    assert.ok(line, id);
    const parts = line.split(' | ').slice(1).map(part => part.replace(/\s*\|\s*$/u, '').trim());
    assert.deepEqual(parts.slice(5), id === 'repeated-work-guide-fit' ? ['🟡', '?'] : ['?', '?'], id);
  }
});

check('real locators, corrected facts and retained session evidence are present; wrong combined claim is absent', () => {
  const results = loadResults();
  const session = results.find(result => result.source.auditId === 'arc48-session-predicate-r2-2026-12-30');
  const oldSession = results.find(result => result.source.auditId === 'arc48-session-corrected-2026-12-30');
  const git = results.find(result => result.source.auditId === 'arc48-public-git-corrected-r2-2026-12-30');
  const saved = readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  const gitLocator = /^git:VanDalkvist\/arc-loop@(?:1a999641ef9c6c6a2737f2a34cf46358ea64f362|94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a):[A-Za-z0-9._/-]+#(?:L[1-9]\d*(?:-L[1-9]\d*)?|\/[A-Za-z0-9._~/-]*)$/u;
  const sessionLocator = /^session:\d+:\d+$/u;
  for (const [result, kind] of [[session, 'session'], [git, 'public-git']]) {
    const seen = new Set();
    for (const ability of result.abilities) {
      for (const entry of [...ability.artifactEvidence, ...ability.sessionEvidence, ...ability.negative, ...ability.correction]) {
        assert.ok(gitLocator.test(entry.locator) || sessionLocator.test(entry.locator), entry.locator);
        assert.ok(saved.includes(entry.locator), entry.locator);
        seen.add(entry.locator);
      }
    }
    assert.ok(seen.size > 0);
    assert.ok([...seen].some(locator => locator.startsWith('git:VanDalkvist/arc-loop@')));
    assert.ok([...seen].some(locator => locator.startsWith('session:')));
  }
  const sessionAbilities = new Map(session.abilities.map(ability => [ability.id, ability]));
  for (const id of ['capability-11', 'capability-19']) assert.equal(sessionAbilities.get(id).verdict, 'observed');
  for (const id of ['capability-12', 'capability-18', 'capability-24']) assert.equal(sessionAbilities.get(id).verdict, 'partial');
  for (const id of ['capability-20', 'capability-21']) assert.equal(sessionAbilities.get(id).verdict, 'negative');
  assert.equal(sessionAbilities.get('capability-23').verdict, 'unknown');
  const allText = JSON.stringify({ session, git, comparison: saved });
  for (const claim of FORBIDDEN_CLAIMS) assert.equal(allText.includes(claim), false, claim);
  const facts = ['30300→30302 INSTRUMENT_MISMATCH', '30320→30322 NO_MATCHING_ASSIGNMENT', '30328→30330 MISSING:check-0002…0006', '30332→30334 INSTRUMENT_MISMATCH', '30031→30033', 'run-000006 INCOMPLETE', 'run-000007 FAILED', 'worktree на fa2ef8a дал NO_MATCHING_ASSIGNMENT/MISSING', 'worktree на ec0726e успешно записал run-000006 INCOMPLETE и run-000007 FAILED'];
  for (const text of [JSON.stringify(session), JSON.stringify(git)]) for (const fact of facts) assert.ok(text.includes(fact), fact);
  for (const id of ['capability-18', 'capability-20', 'capability-21']) {
    const a = session.abilities.find(x => x.id === id); const b = git.abilities.find(x => x.id === id);
    for (const text of [a.reason, b.reason]) {
      assert.match(text, /worktree на fa2ef8a дал NO_MATCHING_ASSIGNMENT\/MISSING/iu, id);
      assert.match(text, /worktree на ec0726e/iu, id);
      assert.equal(/worktree не помог|не устранила отказ/u.test(text), false, id);
    }
  }
  const newAbility = sessionAbilities.get('repeated-work-guide-fit');
  const q = questionView.rows.find(entry => entry.id === 'repeated-work-guide-fit');
  assert.equal(newAbility.verdict, 'partial');
  assert.equal(newAbility.actor, q.actor);
  assert.equal(newAbility.entity, q.entity);
  assert.equal(newAbility.criterion, q.criterion);
  assert.equal(newAbility.label, q.question);
  assert.equal(newAbility.stage, baseline.rows.find(row => row.stage.order === 2).stage.title);
  assert.ok(newAbility.reason.includes('ветка B вызывала guide своего готового пакета comparison-sheet-draft, не repeated-work-guide'));
  assert.ok(newAbility.reason.includes('Guide вызван в ветке A (30203:30733→30735)'));
  assert.equal(newAbility.sessionEvidence.find(entry => entry.locator === 'session:30203:30735').summary, 'Результат: use-ready: not-indicated, create-local: consistent, complete: true.');
  for (const locator of ['session:28302:28607', 'session:28302:28609', 'session:30203:30733', 'session:30203:30735', 'session:27937:29929', 'session:27937:29935', 'session:27937:31053', 'session:27937:31055']) assert.ok(JSON.stringify(newAbility).includes(locator), locator);
  assert.ok(saved.includes('| **Guide** repeated-work-guide выбирает обоснованное действие по фактам задачи, блокируя неподкреплённое изменение? | ? | ? | ? | ? | ? | 🟡 | ? |'));
  const excludedSectionR1 = saved.split('## Исключённые admitted-результаты')[1];
  assert.ok(excludedSectionR1.includes('Source identity: `' + sourceIdentity(oldSession) + '`'));
  assert.ok(excludedSectionR1.includes('### Арка 48 — исключённый результат (ревизия 1a999641ef9c6c6a2737f2a34cf46358ea64f362, снимок 59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b)'));
  assert.equal(sessionAbilities.get('capability-11').artifactEvidence.some(entry => entry.locator.includes('arc48-successor-issue05/arc-records/memory/lesson-000001/lesson.json#L1-L21')), true);
  assert.equal(sessionAbilities.get('capability-11').artifactEvidence.some(entry => entry.locator.includes('arc48-successor-issue05/arc-records/memory/lesson-000001/archive.json#L1-L6')), true);
  assert.ok(session.limitations.some(line => line.includes('addb5c167') && line.includes('Unknown')));
  assert.ok(git.limitations.some(line => line.includes('addb5c16') && line.includes('Unknown')));
  assert.equal(session.abilities.length, 27);
  assert.equal(session.toolUsage.tools.length, 94);
  const old = validateResult(JSON.parse(readFileSync(join(resultDir, OLD_RESULT), 'utf8')));
  assert.equal(old.abilities.length, 26);
  assert.equal(old.toolUsage.tools.length, 94);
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
