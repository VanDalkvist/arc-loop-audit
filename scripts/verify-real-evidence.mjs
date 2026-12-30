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
  capabilityRegistry,
  capabilityRegistryV1JsonSchema,
  capabilityRegistryV1Schema,
  criterionCatalog,
  domainMap,
  domainMapV1JsonSchema,
  domainMapV1Schema,
  parseStoredResult,
  renderComparison,
  reportIntegrity,
  schemaV2CriterionCatalog,
  semanticResultV1JsonSchema,
  semanticResultV1Schema,
  semanticResultV2JsonSchema,
  semanticResultV2Schema,
  semanticResultV3JsonSchema,
  semanticResultV3Schema,
  validateHistoricalResult,
  validateResult,
  validateSchemaV2Result,
} from '../modules/semantic-result/index.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const resultDir = join(root, 'docs/research/2026-12-29/session-audit-real-flow-review');
const attempt1 = join(root, 'docs/research/2026-12-30/arc48-independent-audit/attempt-1/result-538c9e4be8ba57490552d536976f4968dfa9a9a7e2d542efe112a70fa5025937.json');
const attempt2 = join(root, 'docs/research/2026-12-30/arc48-independent-audit/attempt-2/result-f83a078b124341aa69e276713d5f57859f660ff7356bbe8821d3bbf3aec38e8f.json');
const receiptPath = join(root, 'docs/research/2026-12-30/arc48-independent-audit/attempt-2/evidence-binding-receipt.json');
const transferDir = join(root, 'docs/research/2026-12-30/arc48-independent-audit/transfer-arc49-r2');
const transferCandidate1 = join(root, 'docs/research/2026-12-30/arc48-independent-audit/transfer-arc49/result-dbbc3cce5fbcdc05ff16f3fb5439cec48b810d98bd31f0662e2914d3b6eeadd6.json');
const transferReceiptPath = join(transferDir, 'evidence-binding-receipt.json');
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
const TRANSFER_NAME = 'result-e0759e8d945b4909a3dfd9b7859a50aa9324ff2666eeb8b77a71e2eb5a86320e.json';
const TRANSFER_SHA = 'f1d659f1ec35bd57836258c247245b8bf59ada61d4d6243e0be833ef3cbc29fc';
const TRANSFER_CANDIDATE1_SHA = '4420ca90522d195a14438675564b0a52f700c3b13d2abc76f186466234935154';
const TRANSFER_RECEIPT_SHA = '2ee41fa5a1d8ee6206f952cc28592ae10c34fd0cfccd5669a5ce3abb0eb01294';
const COMPARISON_SHA = '7be9e39fc3bfc78a764d8e02cd983a1115fd06b031b21f57178a017434979127';
const V3_RESULTS = {
  'result-47649d1088d120e6b50fc0ed31bd7ff7dcd27f054ca293fe857582684d5be6e8.json': { sha256: 'b89ae16ba8cb4aacc4775af5e06b32e58760bc7562e7de4c2f72ae459bcf0b38', arc: 'arc-000051', revision: '3ebe92a371390142dcb04b3b48aa5b823b7d3d7a', auditId: 'recheck-arc51-2026-12-31', changes: 36, tools: 10, newCapabilities: [] },
  'result-bfbf8655ec406510425e535915ef618b61be02d3f0b848cf0965607c479fc786.json': { sha256: 'e702f78d79b3dd88bb9739918c5cf9834ded7a9051d26f913eef298819484f64', arc: 'arc-000054', revision: 'cecddb76b83d48943c19660ab1af4fc56c19e0b8', auditId: 'recheck-arc54-2026-12-31', changes: 13, tools: 11, newCapabilities: [] },
  'result-b78326eeabd73629c32c1e3c0b6916fcf6057536300479fa37c1acae27e4b83d.json': { sha256: '5e3226301541f4daef9608547e036f6e1c7b693d90cf8358945a44df5c1d7c1b', arc: 'arc-000056', revision: '0ea30b7248dc01f05cf62cc136c53e746bcdae43', auditId: 'recheck-arc56-2026-12-31', changes: 31, tools: 14, newCapabilities: ['post-result-next-action-guidance'] },
  'result-db77152717846cf207eb8284021bddba616dbe90c5f7da17f6668773032dd949.json': { sha256: 'f14230ca76589e0f6cd777149ebc9f80f3ba8dd75d37302a0e3949a749745068', arc: 'arc-000057', revision: 'ee2b3b5e3134a8e90d3451cbb4a268257dbb7685', auditId: 'recheck-arc57-2026-12-31', changes: 81, tools: 10, newCapabilities: ['real-evidence-verification-gate'] }
};
const SUPERSEDED_RESULTS = {
  'result-9ba451dea64e3a4f03c687e7803a8877af8134f984190bdb06f7c7f1cc2ed188.json': '0e3f187343739a947903833eb01248d0f6171a74bfcad0eb4c75de4ccc91434e',
  'result-663215353f3d8d47241071b95e5b9a25bf3d722046dadc0abcd184728ebe663e.json': '4bbcac9e57374afabbb048bdf2ccd89c1f717f3082187f6619a45d908a0c8fc2',
  'result-ef0b03fe16fe1124ff6dd2be861816d3531743c7b6b158e96baac22395f0d45e.json': 'b53994dea30492a64b23129b231e59749035d19db28b4ee2394299009368a870',
  'result-cdbb4b2f5cabb005ec0ced454a0126d953bfbfa323e0b9690ff974d6fcf0ea86.json': '4aeaa9849ecd80c290dccb28e2010a9dd5ac85c9ceed7d929b2648fdb38b9af1'
};
const V3_RECEIPTS = {
  'arc-000051': { file: 'arc-51-evidence-binding-receipt.json', sha256: 'a7383294604935ebe8655892ef496340990b5730273d86cd696cfed75e2995cd' },
  'arc-000054': { file: 'arc-54-evidence-binding-receipt.json', sha256: 'bb0fab9c33200acb71c1a0579fae2437275b69684e24c3ea9f881c97bf60843c' },
  'arc-000056': { file: 'arc-56-evidence-binding-receipt.json', sha256: 'f0c0dc84bb864097970618e7144f52fa62a81f847848e5924fe219469cca361b' },
  'arc-000057': { file: 'arc-57-evidence-binding-receipt.json', sha256: '82cc17fab02ee439a56863bbcde17184e1877223b54ee723cfd6570e40e441a0' }
};
const ATTEMPT1_SHA = '7875fcc5c10a1f361f560cde2014180319efb7154d77dea13427998237f74bd2';
const HISTORICAL_BASELINE_SHA256 = '973100aff02e14457c9e1474712e2e096ffa488d282e06a5ecb134c00ff5c08c';
const BASELINE_SHA256 = '2eb75f817403cd975a193dc4fd566241ffc5d11220e22e8dcf50b03023bd909f';
const QUESTION_VIEW_SHA256 = '61b47694815dab2f1b77bcf70107007011b5ff42154407308b26aedf1dd99a03';
const V2_TOOL_VERSION = '0.10.0';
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
  assert.deepEqual(names, [...Object.keys(OLD_V1), V2_NAME, TRANSFER_NAME, ...Object.keys(V3_RESULTS)].sort());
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
    assert.throws(() => validateSchemaV2Result(raw));
    assert.equal(Schema.decodeUnknownSync(semanticResultV1Schema, { onExcessProperty: 'error' })(raw).schemaVersion, 1);
  }
});

check('current v2 results for Arc 48 and Arc 49 are complete and exact against the blind catalog', () => {
  assert.equal(schemaV2CriterionCatalog.length, 32);
  const comparable = row => Object.hasOwn(domainMap.actors, row.actor) && Object.hasOwn(domainMap.entities, row.entity);
  const verifyOne = (name, sha, expected) => {
    const bytes = readFileSync(join(resultDir, name));
    assert.equal(sha256(bytes), sha);
    const raw = JSON.parse(bytes.toString('utf8'));
    assert.equal(raw.schemaVersion, 2);
    const clean = validateSchemaV2Result(raw);
    assert.equal(Schema.decodeUnknownSync(semanticResultV2Schema, { onExcessProperty: 'error' })(raw).schemaVersion, 2);
    assert.equal(clean.source.repository, 'VanDalkvist/arc-loop');
    assert.equal(clean.source.arc, expected.arc);
    assert.equal(clean.source.revision, expected.revision);
    assert.equal(clean.source.snapshotSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
    assert.equal(clean.source.evidenceScope, 'mixed');
    assert.equal(clean.source.auditId, expected.auditId);
    assert.equal(clean.abilities.length, 32);
    assert.equal(clean.toolUsage.tools.length, expected.tools);
    assert.equal(sourceIdentity(clean), name.slice(7, 71));
    for (const row of schemaV2CriterionCatalog) {
      const found = clean.abilities.find(a => a.id === row.id && a.criterion === row.criterion && a.stage === row.stage && a.actor === row.actor && a.entity === row.entity);
      assert.ok(found, row.id);
      assert.ok(comparable(found), row.id);
      assert.ok(found.artifactEvidence.length + found.sessionEvidence.length > 0, row.id);
    }
    const byId = Object.fromEntries(clean.abilities.map(a => [a.id, a]));
    for (const [verdict, expectedIds] of Object.entries(expected.verdicts)) { const actual = clean.abilities.filter(a => a.verdict === verdict).map(a => a.id).sort(); if (Array.isArray(expectedIds)) assert.deepEqual(actual, expectedIds.sort(), expected.arc + ':' + verdict); else assert.equal(actual.length, expectedIds, expected.arc + ':' + verdict); }
    for (const id of expected.negatives) assert.ok(byId[id].negative.length > 0, id);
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
    return clean;
  };
  verifyOne(V2_NAME, V2_SHA, {arc:'arc-000048', revision:'1a999641ef9c6c6a2737f2a34cf46358ea64f362', auditId:'arc48-blind-attempt-2-2026-12-30', tools:37,
    verdicts:{observed:23, partial:['capability-12','repeated-work-guide-fit'], negative:['capability-13','capability-17','capability-21'], 'not-observed':['capability-06','capability-23','capability-25'], unknown:['historical-run-reverification']}, negatives:['capability-13','capability-17','capability-21']});
  verifyOne(TRANSFER_NAME, TRANSFER_SHA, {arc:'arc-000049', revision:'1a5e98ab7a5a062b85e61e67e44b1d0bf8d9a8f8', auditId:'arc49-transfer-audit-2026-12-30-r2', tools:9,
    verdicts:{observed:16, partial:['capability-10','capability-13','capability-16','capability-24','native-tool-availability'], negative:['capability-21'], 'not-observed':['capability-03','capability-04','capability-06','capability-07','capability-11','repeated-work-guide-fit','sensor-criterion-discrimination','sensor-native-run-measurement','disabled-tool-interface-denial','historical-run-reverification'], unknown:[]}, negatives:['capability-21']});
});

check('transfer Arc 49 preserves first candidate and r2 evidence-binding receipt matches scoped input', () => {
  const firstBytes = readFileSync(transferCandidate1);
  assert.equal(sha256(firstBytes), TRANSFER_CANDIDATE1_SHA);
  const first = parseStoredResult(JSON.parse(firstBytes.toString('utf8')));
  assert.equal(first.source.arc, 'arc-000049');
  assert.equal(first.source.auditId, 'arc49-transfer-audit-2026-12-30');
  assert.equal(first.abilities.length, 32);
  const r2 = validateSchemaV2Result(JSON.parse(readFileSync(join(transferDir, TRANSFER_NAME), 'utf8')));
  assert.notEqual(first.source.auditId, r2.source.auditId);
  const receiptBytes = readFileSync(transferReceiptPath);
  assert.equal(sha256(receiptBytes), TRANSFER_RECEIPT_SHA);
  const receipt = JSON.parse(receiptBytes.toString('utf8'));
  const bound = receipt.result ?? receipt;
  const pkg = readJson('package.json');
  assert.equal(receipt.tool.id, 'audit-evidence-binding');
  assert.equal(receipt.tool.package, '@arc-loop/audit');
  assert.equal(receipt.tool.version, V2_TOOL_VERSION);
  assert.match(receipt.tool.revision, /^[a-f0-9]{64}$/);
  assert.equal(bound.status, 'ok');
  assert.equal(bound.boundary, 'outer-identity-and-observed-order-only');
  assert.equal(bound.sourceSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(bound.candidateSha256, TRANSFER_SHA);
  assert.equal(bound.metadataSourceSha256, '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b');
  assert.equal(bound.metadataSha256, '3509b84a41513b5b18bd85335efe9a327f97477e60f75b1f203f737be9040511');
  assert.equal(bound.checkedClaims, 9);
  assert.deepEqual(bound.counts, { matched: 9, mismatch: 0, unknown: 0 });
  assert.equal(bound.rows.length, 9);
  assert.ok(bound.rows.every(row => row.binding === 'matched' && row.codes.length === 0));
  if (bound.codes !== undefined) assert.deepEqual(bound.codes, []);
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
  assert.equal(receipt.tool.version, V2_TOOL_VERSION);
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
  const renderedMarks = renderedRows.map(line => line.split(' | ').slice(1).map(part => part.replace(/ \|$/u, '').trim()));
  assert.equal(renderedMarks.length, baseline.rows.length + capabilityRegistry.length);
  const baselineMarked = renderedMarks.filter(row => !row.every(mark => mark === 'н/п'));
  assert.equal(baselineMarked.length, baseline.rows.length);
  assert.deepEqual(baselineMarked, baseline.rows.map(row => row.marks));
  assert.equal(renderedMarks.filter(row => row.every(mark => mark === 'н/п')).length, capabilityRegistry.length);
});

check('versioned schema artifacts and runtime decoders are synchronized', () => {
  assert.equal(schemaV2CriterionCatalog.length, 32);
  assert.equal(criterionCatalog.length, 32 + capabilityRegistry.length);
  assert.ok(Object.isFrozen(criterionCatalog) && criterionCatalog.every(Object.isFrozen));
  assert.deepEqual(criterionCatalog.slice(0, 26), baseline.rows.map(({ id, criterion, stage, actor, entity }) => ({ id, criterion, stage: stage.title, actor, entity })));
  assert.deepEqual(criterionCatalog.slice(26, 32).map(row => row.id), ['native-tool-availability', 'repeated-work-guide-fit', 'sensor-criterion-discrimination', 'sensor-native-run-measurement', 'disabled-tool-interface-denial', 'historical-run-reverification']);
  assert.equal(questionView.rows.length, 32);
  assert.equal(readText('modules/semantic-result/result-v1.schema.json'), JSON.stringify(semanticResultV1JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/result-v2.schema.json'), JSON.stringify(semanticResultV2JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/result-v3.schema.json'), JSON.stringify(semanticResultV3JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/capability-registry-v1.schema.json'), JSON.stringify(capabilityRegistryV1JsonSchema(), null, 2) + '\n');
  assert.equal(readText('modules/semantic-result/domain-map-v1.schema.json'), JSON.stringify(domainMapV1JsonSchema(), null, 2) + '\n');
  const decodeDomain = Schema.decodeUnknownSync(domainMapV1Schema, { onExcessProperty: 'error' });
  assert.doesNotThrow(() => decodeDomain(domainMap));
  for (const item of loadStored()) {
    const raw = JSON.parse(item.raw);
    if (item.result.schemaVersion === 1) Schema.decodeUnknownSync(semanticResultV1Schema, { onExcessProperty: 'error' })(raw);
    else if (item.result.schemaVersion === 2) Schema.decodeUnknownSync(semanticResultV2Schema, { onExcessProperty: 'error' })(raw);
    else Schema.decodeUnknownSync(semanticResultV3Schema, { onExcessProperty: 'error' })(raw);
  }
});

check('current comparison is deterministic, shows both complete v2 columns and keeps historical v1 slices out of current', () => {
  const results = loadResults();
  const integrity = reportIntegrity(results);
  assert.deepEqual(integrity.arcs.map(a => a.arc).sort(), ['arc-000048', 'arc-000049', 'arc-000051', 'arc-000054', 'arc-000056', 'arc-000057']);
  for (const arc of integrity.arcs) {
    const expectedTotal = arc.schemaVersion === 3 ? criterionCatalog.length : 32;
    assert.equal(arc.assessedCount, expectedTotal);
    assert.equal(arc.total, expectedTotal);
    assert.deepEqual(arc.unassessed, []);
  }
  assert.equal(integrity.capabilityRegistry.length, 2);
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
  assert.ok(saved.includes('- Арка 49: охват каталога — 32/32; все критерии каталога оценены.'));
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
  assert.equal(abilityHeadings.length, integrity.arcs.reduce((count, arc) => count + (arc.schemaVersion === 3 ? criterionCatalog.length : 32), 0));
});

check('real evidence claims and key negatives/corrections are present and wrong combined claims are absent', () => {
  const results = loadResults();
  const current = results.find(r => r.schemaVersion === 2 && r.source.arc === 'arc-000048');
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
  const transfer = results.find(r => r.schemaVersion === 2 && r.source.arc === 'arc-000049');
  const t = Object.fromEntries(transfer.abilities.map(a => [a.id, a]));
  assert.equal(t['capability-21'].verdict, 'negative');
  assert.equal(t['capability-23'].verdict, 'observed');
  assert.ok(t['capability-23'].reason.includes('Дополнительных действий не требуется'));
  assert.ok(t['capability-23'].sessionEvidence.some(e => e.locator === 'session:21921:27894-27915'));
  assert.equal(t['capability-13'].verdict, 'partial');
  assert.equal(t['capability-16'].verdict, 'partial');
  assert.equal(t['capability-18'].verdict, 'observed');
  assert.equal(t['capability-20'].verdict, 'observed');
  assert.equal(t['capability-26'].verdict, 'observed');
  assert.equal(t['native-tool-availability'].verdict, 'partial');
  assert.ok(t['native-tool-availability'].reason.includes('history case'));
  for (const row of transfer.abilities) {
    assert.ok(!('missingFact' in row), row.id);
    assert.ok(!('continuation' in row), row.id);
    assert.ok(row.artifactEvidence.length + row.sessionEvidence.length > 0, row.id);
  }
  const allText = JSON.stringify(current) + JSON.stringify(transfer) + '\n' + readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  for (const claim of ['приватные сессии', 'не открывались', 'worktree не помог', 'отказ старого факта', 'полным новым аудитом']) {
    assert.equal(allText.includes(claim), false, claim);
  }
  for (const fact of ['run-000007', 'INSTRUMENT_MISMATCH', 'CONTRACT_UNAVAILABLE', 'repeated-work-guide', 'Arc 48', 'Arc 49', '620f9b5', '35d65e7', '27915']) assert.ok(allText.includes(fact), fact);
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


check('schema v3 results for Arcs 51/54/56/57 are complete, reconciled and registered', () => {
  const stored = loadStored();
  const byName = Object.fromEntries(stored.map(item => [item.name, item]));
  for (const [name, expected] of Object.entries(V3_RESULTS)) {
    const item = byName[name];
    assert.ok(item, name);
    assert.equal(sha256(item.raw), expected.sha256, name);
    const result = item.result;
    assert.equal(result.schemaVersion, 3);
    assert.equal(result.source.repository, 'VanDalkvist/arc-loop');
    assert.equal(result.source.arc, expected.arc);
    assert.equal(result.source.revision, expected.revision);
    assert.equal(result.source.auditId, expected.auditId);
    assert.equal(result.source.evidenceScope, 'mixed');
    assert.equal(result.abilities.length, criterionCatalog.length);
    for (const row of criterionCatalog) {
      const found = result.abilities.find(a => a.id === row.id && a.criterion === row.criterion && a.stage === row.stage && a.actor === row.actor && a.entity === row.entity);
      assert.ok(found, expected.arc + ':' + row.id);
      assert.ok(found.artifactEvidence.length + found.sessionEvidence.length > 0, row.id);
    }
    const { inventory, changes, capabilities } = result.reconciliation;
    assert.equal(inventory.changes.length, expected.changes);
    assert.equal(changes.length, expected.changes);
    assert.deepEqual(changes.map(d => d.changeId).sort(), inventory.changes.map(c => c.id).sort());
    assert.deepEqual(capabilities.map(c => c.id).sort(), [...expected.newCapabilities].sort());
    assert.equal(result.toolUsage.tools.length, expected.tools);
    if (expected.arc === 'arc-000051' || expected.arc === 'arc-000054') {
      for (const cap of capabilityRegistry) {
        const row = result.abilities.find(a => a.id === cap.id);
        assert.equal(row.verdict, 'not-applicable', expected.arc + ':' + cap.id);
        assert.ok(row.artifactEvidence.length > 0, cap.id);
      }
    }
    if (expected.arc === 'arc-000056') assert.equal(result.abilities.find(a => a.id === 'post-result-next-action-guidance').verdict, 'observed');
    if (expected.arc === 'arc-000057') assert.equal(result.abilities.find(a => a.id === 'real-evidence-verification-gate').verdict, 'observed');
    if (expected.arc === 'arc-000056') {
      assert.ok(result.toolUsage.tools.some(t => t.id === 'arc-loop arc plan' && t.invocation.evidence.some(e => e.locator === 'session:80702:90109')));
      assert.ok(result.toolUsage.tools.some(t => t.id === 'arc-loop arc assign' && t.invocation.evidence.some(e => e.locator === 'session:80702:90117')));
      assert.ok(result.toolUsage.tools.some(t => t.id === 'arc-loop vision review' && t.invocation.evidence.some(e => e.locator === 'session:80702:102199')));
    }
    if (expected.arc === 'arc-000057') assert.ok(result.toolUsage.tools.some(t => t.id === 'arc-loop arc plan' && t.invocation.evidence.some(e => e.locator === 'session:80702:96840')));
    const receiptEntry = V3_RECEIPTS[expected.arc];
    const receiptPathV3 = join(root, 'docs/research/2026-12-30/evolution-arcs/receipts', receiptEntry.file);
    const receiptBytes = readFileSync(receiptPathV3);
    assert.equal(sha256(receiptBytes), receiptEntry.sha256);
    const receipt = JSON.parse(receiptBytes.toString('utf8'));
    const bound = receipt.result ?? receipt;
    assert.equal(receipt.tool.id, 'audit-evidence-binding');
    assert.equal(receipt.tool.package, '@arc-loop/audit');
    assert.equal(receipt.tool.version, '0.12.0');
    assert.match(receipt.tool.revision, /^[a-f0-9]{64}$/);
    assert.equal(bound.status, 'ok');
    assert.equal(bound.candidateSha256, expected.sha256);
    assert.equal(bound.counts.mismatch, 0);
    assert.equal(bound.counts.unknown, 0);
    assert.equal(bound.checkedClaims, expected.tools);
  }
  assert.deepEqual(capabilityRegistry.map(c => c.id).sort(), ['post-result-next-action-guidance', 'real-evidence-verification-gate']);
  for (const capability of capabilityRegistry) {
    assert.equal(capability.versionBoundary.repository, 'VanDalkvist/arc-loop');
    assert.match(capability.versionBoundary.introducedRevision, /^[a-f0-9]{40}$/);
    assert.ok(capability.primaryEvidence.length > 0);
    assert.ok(capability.versionBoundary.basis.length > 0);
    for (const arc of ['arc-000041', 'arc-000043', 'arc-000047', 'arc-000044', 'arc-000048', 'arc-000049', 'arc-000051', 'arc-000054']) {
      const app = capability.applicability.find(entry => entry.arc === arc);
      assert.ok(app, capability.id + ':' + arc);
      assert.equal(app.verdict, 'not-applicable');
      assert.ok(app.evidence.length > 0);
    }
  }
});

check('discovered capabilities enter the same map without losing 48/49 or hardcoding arcs in code', () => {
  const results = loadResults();
  const integrity = reportIntegrity(results);
  const summary = Object.fromEntries(integrity.arcs.map(entry => [entry.arc, entry]));
  assert.equal(summary['arc-000051'].reconciliation.inventorySha256, 'ba79b7156daf110fde3b33e42c7db36aba547c4d6ae855c6edbe2261534c7fd6');
  assert.equal(summary['arc-000051'].reconciliation.changeCount, 36);
  assert.equal(summary['arc-000054'].reconciliation.changeCount, 13);
  assert.equal(summary['arc-000056'].reconciliation.changeCount, 31);
  assert.equal(summary['arc-000057'].reconciliation.changeCount, 81);
  assert.equal(summary['arc-000048'].schemaVersion, 2);
  assert.equal(summary['arc-000049'].schemaVersion, 2);
  assert.equal(summary['arc-000048'].assessedCount, 32);
  assert.equal(summary['arc-000049'].assessedCount, 32);
  const markdown = readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  assert.equal(sha256(markdown), COMPARISON_SHA);
  assert.equal(markdown, renderComparison(results));
  assert.ok(markdown.includes('| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 | 51 | 54 | 56 | 57 |'));
  assert.ok(markdown.includes('| Штатная проверка Arc Loop подтверждает целостность и поведение на реальных арках и CLI без синтетических тестов и фикстур? | н/п | н/п | н/п | н/п | н/п | н/п | н/п | н/п | 🟢 | 🟢 |'));
  assert.equal((markdown.match(/Сверка существенных изменений с каталогом/g) ?? []).length, 4);
  assert.ok(markdown.includes('## Новые способности и границы применимости'));
  const codeFiles = [
    'modules/reconciliation/index.mjs', 'modules/change-inventory/index.mjs', 'modules/change-inventory/cli.mjs',
    'modules/session-discovery/index.mjs', 'modules/session-discovery/cli.mjs', 'modules/atif-export/cli.mjs',
    'modules/semantic-result/schema-v3.mjs', 'modules/semantic-result/index.mjs'
  ];
  for (const file of codeFiles) {
    const text = readText(file);
    assert.equal(/arc-0000(?:41|43|44|47|48|49|51|54|56|57)/u.test(text), false, file);
  }
});


check('current v3 evidence uses exact session entries and map separates mandatory questions from generated tool observations', () => {
  const stored = loadStored();
  for (const [name, expected] of Object.entries(V3_RESULTS)) {
    const item = stored.find(s => s.name === name);
    assert.ok(item, name);
    const locs = [...item.raw.matchAll(/"locator": "(session:[^"]+)"/g)].map(m => m[1]);
    for (const loc of locs) assert.match(loc, /^session:\d+:\d+$/, name + ':' + loc);
    const tools = item.result.toolUsage.tools;
    assert.equal(item.result.toolUsage.completeness, 'complete');
    assert.ok(tools.length >= 10, name);
    for (const t of tools) {
      assert.equal(t.invocation.state, 'invoked', name + ':' + t.id);
      assert.ok(t.result.state === 'ok' || t.result.state === 'negative', name + ':' + t.id);
    }
  }
  const markdown = readFileSync(join(resultDir, 'comparison.md'), 'utf8');
  assert.ok(markdown.includes('## Точные наблюдения инструментов (вне обязательного каталога)'));
  const main = markdown.split('## Точные наблюдения инструментов')[0];
  assert.equal(main.includes('| Агент реально вызвал'), false);
  assert.equal(main.includes('comparison-sheet-draft'), false);
  assert.ok(markdown.includes('### **Guide** comparison-sheet-draft (field-notes-editorial)'));
  const s2 = main.split('### 2. ')[1].split('### 3. ')[0];
  const s2rows = s2.split('\n').filter(line => line.startsWith('| ') && !line.startsWith('|---') && !line.includes('Проверяемая способность'));
  assert.equal(s2rows.length, 9);
  assert.ok(markdown.includes('- Арка 48: охват каталога — 32/32'));
  assert.ok(markdown.includes('- Арка 49: охват каталога — 32/32'));
  for (const [name, sha] of Object.entries(SUPERSEDED_RESULTS)) {
    const bytes = readFileSync(join(resultDir, 'superseded', name));
    assert.equal(sha256(bytes), sha, name);
  }
  const rows = Object.keys(V3_RESULTS);
  const result51 = stored.find(s => s.name === rows[0]).result;
  assert.equal(result51.abilities.find(a => a.id === 'capability-03').verdict, 'not-observed');
  assert.equal(result51.abilities.find(a => a.id === 'native-tool-availability').verdict, 'not-observed');
  const result54 = stored.find(s => s.name === rows[1]).result;
  assert.equal(result54.abilities.find(a => a.id === 'capability-13').verdict, 'observed');
  assert.equal(result54.abilities.find(a => a.id === 'capability-11').verdict, 'not-observed');
  assert.equal(result54.abilities.find(a => a.id === 'native-tool-availability').verdict, 'partial');
  const result56 = stored.find(s => s.name === rows[2]).result;
  assert.equal(result56.abilities.find(a => a.id === 'capability-13').verdict, 'negative');
  assert.equal(result56.abilities.find(a => a.id === 'capability-21').verdict, 'negative');
  assert.ok(result56.abilities.find(a => a.id === 'capability-21').reason.includes('установленный Arc Loop'));
  const result57 = stored.find(s => s.name === rows[3]).result;
  assert.equal(result57.abilities.find(a => a.id === 'capability-21').verdict, 'negative');
  assert.ok(result57.abilities.find(a => a.id === 'capability-21').reason.includes('новый честный запуск'));
  assert.equal(result57.abilities.find(a => a.id === 'capability-11').verdict, 'not-observed');
  assert.ok(result56.toolUsage.tools.some(t => t.id === 'arc-loop vision change' && t.invocation.evidence.some(e => e.locator === 'session:80702:92079')));
});
console.log(`real-evidence verification passed: ${checks.length} checks`);
