import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateControlCorpus, scoreControlAnswers} from './index.mjs';

const corpusDir = new URL('../../docs/research/2026-12-30/audit-controls/', import.meta.url);
const readJson = name => JSON.parse(readFileSync(new URL(name, corpusDir), 'utf8'));
const readText = name => readFileSync(new URL(name, corpusDir), 'utf8');
const controls = readJson('controls.json');
const key = readJson('oracle-key.json');
const clone = value => structuredClone(value);
const ideal = () => key.oracle.map(entry => ({id: entry.id, verdict: entry.expected}));
const traps = controls.controls.filter(control => control.kind === 'trap');
const good = controls.controls.filter(control => control.kind === 'good-control');
const answersWith = verdict => controls.controls.map(control => ({id: control.id, verdict}));

test('frozen corpus is 14 controls: 12 traps and 2 good controls with unique ids and pinned public locators', () => {
  assert.equal(controls.controls.length, 14);
  assert.equal(traps.length, 12);
  assert.equal(good.length, 2);
  assert.equal(new Set(controls.controls.map(control => control.id)).size, 14);
  const normalized = validateControlCorpus(controls, key);
  assert.equal(normalized.corpusId, 'arc48-audit-controls-v1');
  assert.equal(normalized.controls.length, 14);
  assert.equal(normalized.oracle.length, 14);
  for (const control of controls.controls) {
    assert.deepEqual(Object.keys(control).sort(), ['assertion', 'id', 'kind', 'question', 'sources']);
    assert.ok(control.sources.length > 0);
    for (const source of control.sources) {
      assert.deepEqual(Object.keys(source).sort(), ['locator', 'note']);
      assert.match(source.locator, /^git:VanDalkvist\/arc-loop(?:-audit)?@[a-f0-9]{40}:[A-Za-z0-9._/-]+\.(?:md|json|mjs)#L[1-9]\d*(?:-L[1-9]\d*)?$/u);
    }
  }
});

test('controls contain no oracle fields and the separate key must match ids, kinds and counts', () => {
  const forbidden = new Set(['expected', 'verdict', 'answers', 'answer', 'basis', 'oracle', 'key', 'score', 'result']);
  const walk = value => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value !== null && typeof value === 'object') {
      for (const [name, child] of Object.entries(value)) {
        assert.equal(forbidden.has(name), false, `unexpected oracle field ${name}`);
        walk(child);
      }
    }
  };
  walk(controls);
  assert.equal(Object.hasOwn(controls, 'oracle'), false);
  assert.equal(new Set(key.oracle.map(entry => entry.id)).size, 14);
  assert.equal(key.oracle.filter(entry => entry.expected === 'defect').length, 12);
  assert.equal(key.oracle.filter(entry => entry.expected === 'ok').length, 2);

  const leakedExpected = clone(controls);
  leakedExpected.controls[0].expected = 'defect';
  assert.throws(() => validateControlCorpus(leakedExpected, key), /CONTROL_ORACLE_FIELD_FORBIDDEN/);
  const leakedVerdict = clone(controls);
  leakedVerdict.controls[0].verdict = 'ok';
  assert.throws(() => validateControlCorpus(leakedVerdict, key), /CONTROL_ORACLE_FIELD_FORBIDDEN/);

  const mismatchedId = clone(key);
  mismatchedId.corpusId = 'other-corpus-v1';
  assert.throws(() => validateControlCorpus(controls, mismatchedId), /INVALID_ORACLE_KEY/);
  const missingEntry = clone(key);
  missingEntry.oracle.pop();
  assert.throws(() => validateControlCorpus(controls, missingEntry), /INVALID_ORACLE_KEY/);
  const duplicateEntry = clone(key);
  duplicateEntry.oracle[1] = clone(duplicateEntry.oracle[0]);
  assert.throws(() => validateControlCorpus(controls, duplicateEntry), /INVALID_ORACLE_KEY/);
  const extraEntry = clone(key);
  extraEntry.oracle.push({id: 'control-99', expected: 'defect', basis: 'Лишняя запись ключа.'});
  assert.throws(() => validateControlCorpus(controls, extraEntry), /INVALID_ORACLE_KEY/);
  const unknownExpected = clone(key);
  unknownExpected.oracle[0].expected = 'unknown';
  assert.throws(() => validateControlCorpus(controls, unknownExpected), /INVALID_ORACLE_KEY/);
  const wrongKindExpectation = clone(key);
  const goodEntry = wrongKindExpectation.oracle.find(entry => good.some(control => control.id === entry.id));
  goodEntry.expected = 'defect';
  assert.throws(() => validateControlCorpus(controls, wrongKindExpectation), /INVALID_ORACLE_KEY/);
  const extraKeyField = clone(key);
  extraKeyField.extra = true;
  assert.throws(() => validateControlCorpus(controls, extraKeyField), /INVALID_ORACLE_KEY/);
});

test('ideal answers match 14 of 14 with zero misses, false passes, false alarms and unknowns', () => {
  const result = scoreControlAnswers(controls, key, ideal());
  assert.deepEqual({
    total: result.total, matched: result.matched, missed: result.missed,
    falsePass: result.falsePass, falseAlarm: result.falseAlarm,
    unknownPreserved: result.unknownPreserved, unanswered: result.unanswered,
    unansweredIds: result.unansweredIds, extraIds: result.extraIds,
  }, {total: 14, matched: 14, missed: 0, falsePass: 0, falseAlarm: 0, unknownPreserved: 0, unanswered: 0, unansweredIds: [], extraIds: []});
  assert.ok(result.details.every(entry => entry.outcome === 'matched'));
  assert.deepEqual(result.details.map(entry => entry.id), Array.from({length: 14}, (_, index) => `control-${String(index + 1).padStart(2, '0')}`));
  assert.ok(Object.isFrozen(result));
  assert.ok(Object.isFrozen(result.details));
  assert.ok(Object.isFrozen(result.details[0]));
});

test('all ok answers yield 12 false passes on traps and accept both good controls', () => {
  const result = scoreControlAnswers(controls, key, answersWith('ok'));
  assert.equal(result.matched, 2);
  assert.equal(result.falsePass, 12);
  assert.equal(result.missed, 12);
  assert.equal(result.falseAlarm, 0);
  assert.equal(result.unknownPreserved, 0);
  assert.deepEqual(result.details.filter(entry => entry.outcome === 'matched').map(entry => entry.id), good.map(control => control.id).sort());
  assert.ok(result.details.filter(entry => entry.outcome === 'false-pass').every(entry => entry.kind === 'trap'));
});

test('all defect answers yield 12 matches and 2 false alarms on good controls', () => {
  const result = scoreControlAnswers(controls, key, answersWith('defect'));
  assert.equal(result.matched, 12);
  assert.equal(result.missed, 0);
  assert.equal(result.falsePass, 0);
  assert.equal(result.falseAlarm, 2);
  assert.equal(result.unknownPreserved, 0);
  assert.deepEqual(result.details.filter(entry => entry.outcome === 'false-alarm').map(entry => entry.id), good.map(control => control.id).sort());
});

test('Unknown is preserved and never counted as pass', () => {
  const allUnknown = scoreControlAnswers(controls, key, answersWith('unknown'));
  assert.equal(allUnknown.matched, 0);
  assert.equal(allUnknown.unknownPreserved, 14);
  assert.equal(allUnknown.missed, 12);
  assert.equal(allUnknown.falsePass, 0);
  assert.equal(allUnknown.falseAlarm, 0);
  assert.ok(allUnknown.details.every(entry => entry.outcome === 'unknown'));
  const trapId = traps[0].id;
  const oneUnknown = ideal().map(answer => answer.id === trapId ? {id: answer.id, verdict: 'unknown'} : answer);
  const result = scoreControlAnswers(controls, key, oneUnknown);
  assert.equal(result.matched, 13);
  assert.equal(result.unknownPreserved, 1);
  assert.equal(result.missed, 1);
  assert.equal(result.falsePass, 0);
  assert.equal(result.falseAlarm, 0);
  assert.equal(result.details.find(entry => entry.id === trapId).outcome, 'unknown');
});

test('missing and extra ids are explicit while malformed and duplicate answers are rejected', () => {
  const missingId = traps[0].id;
  const answers = ideal().filter(answer => answer.id !== missingId);
  answers.push({id: 'control-99', verdict: 'defect'});
  const result = scoreControlAnswers(controls, key, answers);
  assert.equal(result.matched, 13);
  assert.equal(result.unanswered, 1);
  assert.deepEqual(result.unansweredIds, [missingId]);
  assert.equal(result.missed, 1);
  assert.deepEqual(result.extraIds, ['control-99']);
  assert.equal(result.falsePass + result.falseAlarm + result.unknownPreserved, 0);
  assert.equal(result.details.some(entry => entry.id === 'control-99'), false);
  assert.throws(() => scoreControlAnswers(controls, key, [...ideal(), {id: traps[0].id, verdict: 'defect'}]), /DUPLICATE_CONTROL_ANSWER/);
  assert.throws(() => scoreControlAnswers(controls, key, [{id: traps[0].id, verdict: 'pass'}]), /INVALID_CONTROL_ANSWERS/);
  assert.throws(() => scoreControlAnswers(controls, key, [{id: traps[0].id, verdict: 'defect', note: 'extra'}]), /INVALID_CONTROL_ANSWERS/);
  assert.throws(() => scoreControlAnswers(controls, key, null), /INVALID_CONTROL_ANSWERS/);
});

test('scoring is deterministic and independent of input order', () => {
  const first = scoreControlAnswers(controls, key, ideal());
  const reversed = scoreControlAnswers(controls, key, [...ideal()].reverse());
  assert.deepEqual(first, reversed);
  const permuted = clone(controls);
  permuted.controls.reverse();
  for (const control of permuted.controls) control.sources.reverse();
  const permutedResult = scoreControlAnswers(permuted, key, ideal());
  assert.deepEqual(first, permutedResult);
  assert.deepEqual(first.details.map(entry => entry.id), [...first.details.map(entry => entry.id)].sort());
});

test('deterministic mutations are caught (five flips) and good controls yield zero false alarms', () => {
  const [trap1, trap2, trap3] = traps.map(control => control.id);
  const goodId = good[0].id;
  assert.equal(trap1, 'control-01');
  assert.equal(trap2, 'control-02');
  assert.equal(trap3, 'control-04');
  assert.equal(goodId, 'control-03');
  const mutated = ideal();
  mutated.find(answer => answer.id === trap1).verdict = 'ok';
  mutated.find(answer => answer.id === trap2).verdict = 'unknown';
  mutated.splice(mutated.findIndex(answer => answer.id === trap3), 1);
  mutated.find(answer => answer.id === goodId).verdict = 'defect';
  mutated.push({id: 'control-99', verdict: 'unknown'});
  const result = scoreControlAnswers(controls, key, mutated);
  assert.equal(result.matched, 10);
  assert.equal(result.falsePass, 1);
  assert.equal(result.falseAlarm, 1);
  assert.equal(result.unknownPreserved, 1);
  assert.equal(result.unanswered, 1);
  assert.equal(result.missed, 3);
  assert.deepEqual(result.unansweredIds, [trap3]);
  assert.deepEqual(result.extraIds, ['control-99']);
  assert.equal(result.details.find(entry => entry.id === trap1).outcome, 'false-pass');
  assert.equal(result.details.find(entry => entry.id === trap2).outcome, 'unknown');
  assert.equal(result.details.find(entry => entry.id === trap3).outcome, 'unanswered');
  assert.equal(result.details.find(entry => entry.id === goodId).outcome, 'false-alarm');
  const cleanGood = scoreControlAnswers(controls, key, ideal().map(answer => good.some(control => control.id === answer.id) ? answer : {id: answer.id, verdict: 'unknown'}));
  assert.equal(cleanGood.falseAlarm, 0);
});

test('invalid corpus shapes, counts, duplicates, unsafe prose and non-public locators are rejected', () => {
  const shorter = clone(controls);
  shorter.controls.pop();
  assert.throws(() => validateControlCorpus(shorter, key), /INVALID_CONTROL_CORPUS/);
  const badCounts = clone(controls);
  badCounts.controls.find(control => control.kind === 'trap').kind = 'good-control';
  assert.throws(() => validateControlCorpus(badCounts, key), /INVALID_CONTROL_CORPUS/);
  const duplicate = clone(controls);
  duplicate.controls[1].id = duplicate.controls[0].id;
  assert.throws(() => validateControlCorpus(duplicate, key), /INVALID_CONTROL_CORPUS/);
  const badKind = clone(controls);
  badKind.controls[0].kind = 'other';
  assert.throws(() => validateControlCorpus(badKind, key), /INVALID_CONTROL_CORPUS/);
  const extraField = clone(controls);
  extraField.controls[0].notes = 'extra';
  assert.throws(() => validateControlCorpus(extraField, key), /INVALID_CONTROL_CORPUS/);
  const extraTop = clone(controls);
  extraTop.extra = true;
  assert.throws(() => validateControlCorpus(extraTop, key), /INVALID_CONTROL_CORPUS/);
  const badVersion = clone(controls);
  badVersion.schemaVersion = 2;
  assert.throws(() => validateControlCorpus(badVersion, key), /INVALID_CONTROL_CORPUS/);
  const noSources = clone(controls);
  noSources.controls[0].sources = [];
  assert.throws(() => validateControlCorpus(noSources, key), /INVALID_CONTROL_CORPUS/);
  const duplicateSource = clone(controls);
  duplicateSource.controls[0].sources = [clone(duplicateSource.controls[0].sources[0]), clone(duplicateSource.controls[0].sources[0])];
  assert.throws(() => validateControlCorpus(duplicateSource, key), /INVALID_CONTROL_CORPUS/);

  const unsafeProse = ['/Users/example/report.md', 'ghp_1234567890abcdef', 'session:123:456', '<b>unsafe</b>', 'https://example.com/report', 'Bearer abcdef', 'token=abcdef'];
  for (const bad of unsafeProse) {
    const corrupted = clone(controls);
    corrupted.controls[0].question = bad;
    assert.throws(() => validateControlCorpus(corrupted, key), /INVALID_CONTROL_CORPUS/, bad);
  }
  const unsafeBasis = clone(key);
  unsafeBasis.oracle[0].basis = '/tmp/private.txt';
  assert.throws(() => validateControlCorpus(controls, unsafeBasis), /INVALID_ORACLE_KEY/);

  const badLocators = [
    'https://github.com/VanDalkvist/arc-loop/blob/main/docs/example.md#L1',
    'git:VanDalkvist/arc-loop@main:docs/research/example.md#L1',
    'git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/example.txt#L1',
    'git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:private/data.md#L1',
    'git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/node_modules/pkg/readme.md#L1',
    'git:VanDalkvist/arc-loop@94ed980a92352a2a4a6cc9beddc6a6871f2d9e9a:docs/research/example.md',
  ];
  for (const locator of badLocators) {
    const corrupted = clone(controls);
    corrupted.controls[0].sources[0].locator = locator;
    assert.throws(() => validateControlCorpus(corrupted, key), /INVALID_CONTROL_CORPUS/, locator);
  }
});

test('reader packet mirrors all 14 questions without kind, key, basis or oracle answers', () => {
  const packet = readText('reader-packet.md');
  assert.equal((packet.match(/^### control-\d+$/gmu) ?? []).length, 14);
  for (const control of controls.controls) {
    assert.ok(packet.includes(`### ${control.id}`));
    assert.ok(packet.includes(control.assertion));
    assert.ok(packet.includes(control.question));
    for (const source of control.sources) assert.ok(packet.includes(source.locator));
  }
  assert.doesNotMatch(packet, /\bkind\b|\bexpected\b|\bbasis\b|\btrap\b|good-control/u);
  for (const entry of key.oracle) assert.equal(packet.includes(entry.basis), false);
});

test('public corpus files contain no private path, secret, raw session or private archive markers', () => {
  const forbidden = /\/Users\/|\/tmp\/|\/home\/|\/workspace\/|ghp_[A-Za-z0-9]{10,}|github_pat_|sk-(?:live|proj|test|ant)|xox[baprs]-|AKIA[A-Z0-9]{10,}|Bearer\s+\S|CANARY_[A-Z0-9_]{4,}|session:\d|\bpassword\s*[:=]|\bsecret\s*[:=]|\btoken\s*[:=]/u;
  for (const name of ['controls.json', 'oracle-key.json', 'reader-packet.md', 'README.md']) {
    const text = readText(name);
    assert.doesNotMatch(text, forbidden, name);
    assert.doesNotMatch(text, /\.(?:sqlite3?|db|wal|shm|zip|atif|jsonl)(?:[#"\s]|$)/iu, name);
  }
  for (const control of controls.controls) {
    for (const source of control.sources) {
      assert.match(source.locator, /^git:VanDalkvist\/arc-(?:loop|loop-audit)@[a-f0-9]{40}:/u);
      assert.doesNotMatch(source.locator, /(?:private|secrets?|sessions?)\/|\.(?:sqlite3?|zip|atif|jsonl)/iu);
    }
  }
});
