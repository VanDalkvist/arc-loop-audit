// Frozen audit control corpus: pure validation and deterministic scoring.
// No filesystem, network, environment, clock or mutable module state.
const CONTROL_KINDS = ['trap', 'good-control'];
const EXPECTED_VERDICTS = ['defect', 'ok'];
const ANSWER_VERDICTS = ['defect', 'ok', 'unknown'];
const EXPECTED_COUNTS = {trap: 12, 'good-control': 2};
const CORPUS_ID = /^[a-z0-9][a-z0-9.-]{2,63}$/u;
const CONTROL_ID = /^[a-z0-9][a-z0-9-]{1,63}$/u;
const GIT_LOCATOR = /^git:([A-Za-z0-9][A-Za-z0-9._-]{0,99}\/[A-Za-z0-9][A-Za-z0-9._-]{0,99})@([a-f0-9]{40}):([A-Za-z0-9._/-]+\.(?:md|json|mjs))#L[1-9]\d*(?:-L[1-9]\d*)?$/u;
const ORACLE_FIELDS = ['expected', 'verdict', 'verdicts', 'answer', 'answers', 'basis', 'oracle', 'key', 'score', 'result'];
const fail = code => { throw new Error(code); };
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const exactKeys = (value, keys) => isObject(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));

// Safe short prose: no local paths, URLs, secret markers, raw session
// locators, control characters or angle brackets/backslashes.
function safeText(value, max = 600) {
  return typeof value === 'string' && value.trim() === value && value.length > 0 && value.length <= max &&
    !/[\x00-\x1f\x7f<>\\]|(?:^|\s)(?:\/|~\/)\S|(?:\/|\b)(?:Users|home|workspace|tmp|private|var)\/[\w.-]+\/|[A-Za-z]:\\|https?:\/\/|(?:gh[pousr]_|github_pat_|sk[-_](?:live|proj|test|ant)|xox[baprs]-|AKIA)[A-Za-z0-9_-]+|Bearer\s+\S+|(?:password|secret|token|api[-_ ]?key)\s*[:=]|CANARY_[A-Z0-9_]{4,}|%[0-9a-f]{2}|\bsession:[A-Za-z0-9_-]/iu.test(value);
}

// Public Git source locators only: pinned 40-hex revision, tracked Markdown,
// JSON or module source with a line anchor; no private archives or databases.
function isPublicGitLocator(value) {
  if (typeof value !== 'string' || value.length > 400) return false;
  const match = GIT_LOCATOR.exec(value);
  if (!match) return false;
  const path = match[3];
  if (path.startsWith('/')) return false;
  if (path.split('/').some(part => !part || part === '.' || part === '..')) return false;
  if (/(?:^|\/)(?:\.env(?:\.|$)|\.git\/|node_modules\/|private\/|secrets?\/|sessions?\/)|\.(?:sqlite3?|db|wal|shm|zip|atif|jsonl|pem|key)$/iu.test(path)) return false;
  return true;
}

function normalizeSource(source) {
  if (!exactKeys(source, ['locator', 'note']) || !isPublicGitLocator(source.locator) || !safeText(source.note, 300)) fail('INVALID_CONTROL_CORPUS');
  return {locator: source.locator, note: source.note};
}

function normalizeControl(control) {
  if (!isObject(control) || Object.keys(control).some(key => ORACLE_FIELDS.includes(key))) fail('CONTROL_ORACLE_FIELD_FORBIDDEN');
  if (!exactKeys(control, ['id', 'kind', 'question', 'assertion', 'sources'])) fail('INVALID_CONTROL_CORPUS');
  if (typeof control.id !== 'string' || !CONTROL_ID.test(control.id)) fail('INVALID_CONTROL_CORPUS');
  if (!CONTROL_KINDS.includes(control.kind)) fail('INVALID_CONTROL_CORPUS');
  if (!safeText(control.question, 600) || !safeText(control.assertion, 600)) fail('INVALID_CONTROL_CORPUS');
  if (!Array.isArray(control.sources) || control.sources.length === 0 || control.sources.length > 8) fail('INVALID_CONTROL_CORPUS');
  const sources = control.sources.map(normalizeSource);
  if (new Set(sources.map(source => source.locator)).size !== sources.length) fail('INVALID_CONTROL_CORPUS');
  return {id: control.id, kind: control.kind, question: control.question, assertion: control.assertion, sources};
}

function normalizeControlsDocument(document) {
  if (!exactKeys(document, ['schemaVersion', 'corpusId', 'controls']) || document.schemaVersion !== 1) fail('INVALID_CONTROL_CORPUS');
  if (typeof document.corpusId !== 'string' || !CORPUS_ID.test(document.corpusId)) fail('INVALID_CONTROL_CORPUS');
  if (!Array.isArray(document.controls) || document.controls.length !== 14) fail('INVALID_CONTROL_CORPUS');
  const controls = document.controls.map(normalizeControl);
  if (new Set(controls.map(control => control.id)).size !== controls.length) fail('INVALID_CONTROL_CORPUS');
  const counts = {trap: 0, 'good-control': 0};
  for (const control of controls) counts[control.kind]++;
  if (counts.trap !== EXPECTED_COUNTS.trap || counts['good-control'] !== EXPECTED_COUNTS['good-control']) fail('INVALID_CONTROL_CORPUS');
  return {schemaVersion: 1, corpusId: document.corpusId, controls};
}

function normalizeOracleDocument(document, controlsDocument) {
  if (!exactKeys(document, ['schemaVersion', 'corpusId', 'oracle']) || document.schemaVersion !== 1) fail('INVALID_ORACLE_KEY');
  if (typeof document.corpusId !== 'string' || !CORPUS_ID.test(document.corpusId) || document.corpusId !== controlsDocument.corpusId) fail('INVALID_ORACLE_KEY');
  if (!Array.isArray(document.oracle) || document.oracle.length !== controlsDocument.controls.length) fail('INVALID_ORACLE_KEY');
  const byControl = new Map(controlsDocument.controls.map(control => [control.id, control]));
  const seen = new Set();
  const oracle = [];
  for (const entry of document.oracle) {
    if (!exactKeys(entry, ['id', 'expected', 'basis']) || typeof entry.id !== 'string' || !CONTROL_ID.test(entry.id) || !EXPECTED_VERDICTS.includes(entry.expected) || !safeText(entry.basis, 400)) fail('INVALID_ORACLE_KEY');
    if (seen.has(entry.id) || !byControl.has(entry.id)) fail('INVALID_ORACLE_KEY');
    const kind = byControl.get(entry.id).kind;
    if ((kind === 'trap' && entry.expected !== 'defect') || (kind === 'good-control' && entry.expected !== 'ok')) fail('INVALID_ORACLE_KEY');
    seen.add(entry.id);
    oracle.push({id: entry.id, expected: entry.expected, basis: entry.basis});
  }
  if (seen.size !== byControl.size) fail('INVALID_ORACLE_KEY');
  return oracle.sort((a, b) => compare(a.id, b.id));
}

const freeze = value => {
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) freeze(item);
    Object.freeze(value);
  }
  return value;
};

/** Validate the frozen controls document against the separate oracle key.
 * Rejects malformed or unsafe text, non-public locators, duplicate ids,
 * wrong 12+2 counts and any oracle field inside controls. */
export function validateControlCorpus(controlsDocument, oracleDocument) {
  const controls = normalizeControlsDocument(controlsDocument);
  const oracle = normalizeOracleDocument(oracleDocument, controls);
  return freeze({schemaVersion: 1, corpusId: controls.corpusId, controls: controls.controls, oracle});
}

/** Deterministically score a blind reader's answers against the separate key.
 * Missing and extra ids are explicit; unknown is preserved and never a pass. */
export function scoreControlAnswers(controlsDocument, oracleDocument, answers) {
  const corpus = validateControlCorpus(controlsDocument, oracleDocument);
  if (!Array.isArray(answers)) fail('INVALID_CONTROL_ANSWERS');
  const byId = new Map();
  for (const answer of answers) {
    if (!exactKeys(answer, ['id', 'verdict']) || typeof answer.id !== 'string' || !CONTROL_ID.test(answer.id) || !ANSWER_VERDICTS.includes(answer.verdict)) fail('INVALID_CONTROL_ANSWERS');
    if (byId.has(answer.id)) fail('DUPLICATE_CONTROL_ANSWER');
    byId.set(answer.id, answer.verdict);
  }
  const expectedById = new Map(corpus.oracle.map(entry => [entry.id, entry.expected]));
  const knownIds = new Set(corpus.controls.map(control => control.id));
  const extraIds = [...byId.keys()].filter(id => !knownIds.has(id)).sort(compare);
  const details = [...corpus.controls].sort((a, b) => compare(a.id, b.id)).map(control => {
    const expected = expectedById.get(control.id);
    const answer = byId.has(control.id) ? byId.get(control.id) : null;
    if (answer === null) return {id: control.id, kind: control.kind, expected, answer, outcome: 'unanswered'};
    if (answer === 'unknown') return {id: control.id, kind: control.kind, expected, answer, outcome: 'unknown'};
    if (answer === expected) return {id: control.id, kind: control.kind, expected, answer, outcome: 'matched'};
    return {id: control.id, kind: control.kind, expected, answer, outcome: control.kind === 'trap' ? 'false-pass' : 'false-alarm'};
  });
  const count = predicate => details.filter(predicate).length;
  const unansweredIds = details.filter(entry => entry.outcome === 'unanswered').map(entry => entry.id).sort(compare);
  return freeze({
    corpusId: corpus.corpusId,
    total: details.length,
    matched: count(entry => entry.outcome === 'matched'),
    missed: count(entry => entry.kind === 'trap' && entry.outcome !== 'matched'),
    falsePass: count(entry => entry.outcome === 'false-pass'),
    falseAlarm: count(entry => entry.outcome === 'false-alarm'),
    unknownPreserved: count(entry => entry.answer === 'unknown'),
    unanswered: unansweredIds.length,
    unansweredIds,
    extraIds,
    details,
  });
}
