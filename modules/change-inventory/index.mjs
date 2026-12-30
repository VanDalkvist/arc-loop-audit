// Developer/operator-side safe change inventory builder for one Arc revision.
// Pure inputs/outputs: no git, fs, SDK, network or session access here.
import { canonicalJson, inventoryDigest, normalizeInventory } from '../reconciliation/index.mjs';

export const INVENTORY_VERSION = 1;
const clean = (value, max = 650) => String(value ?? '')
  .replace(/[\x00-\x1f\x7f<>\\]/gu, ' ')
  .replace(/https?:\/\/\S+/gu, 'ссылка')
  .replace(/\s+/gu, ' ')
  .trim()
  .slice(0, max);
const evidence = (locator, summary) => ({ locator, summary: clean(summary, 700) });
const sortEvidence = items => [...items].sort((a, b) => (JSON.stringify(canonicalJson(a)) < JSON.stringify(canonicalJson(b)) ? -1 : 1));
const arcPath = arc => '.arc-loop/arcs/' + arc + '/arc.json';
export const gitLocator = (repository, revision, path, field) => 'git:' + repository + '@' + revision + ':' + path + (field ? '#' + field : '#L1');

export function buildChangeInventory(raw) {
  const repository = raw.repository;
  const arc = raw.arc;
  const revision = raw.revision;
  const changes = [];
  const arcPathValue = arcPath(arc);
  changes.push({
    id: 'promise',
    kind: 'promise',
    summary: 'Обещание арки: ' + clean(raw.promise, 600),
    evidence: [evidence(gitLocator(repository, revision, arcPathValue, '/idealState'), 'Обещание арки в native arc.json')]
  });
  for (const criterion of raw.criteria ?? []) {
    changes.push({
      id: 'criterion:' + criterion.id,
      kind: 'criterion',
      summary: criterion.id + ': ' + clean(criterion.criterion, 620),
      evidence: [evidence(gitLocator(repository, revision, arcPathValue, '/criteria/' + criterion.index + '/criterion'), 'Критерий арки ' + criterion.id)]
    });
  }
  for (const visionChange of raw.visionChanges ?? []) {
    changes.push({
      id: visionChange.id,
      kind: 'vision',
      summary: clean(visionChange.summary, 650),
      evidence: sortEvidence(visionChange.evidence.map(item => evidence(item.locator, item.summary)))
    });
  }
  for (const file of raw.files ?? []) {
    const locator = file.evidenceRevision
      ? gitLocator(repository, file.evidenceRevision, file.path)
      : gitLocator(repository, revision, file.path);
    changes.push({
      id: 'diff:' + file.path,
      kind: 'diff',
      summary: file.status + ' ' + file.path + ' (+' + file.additions + '/-' + file.deletions + ')' + (file.recordPath ? ' [историческая или исследовательская запись]' : ''),
      evidence: [evidence(locator, 'Изменённый файл в исходном diff')]
    });
  }
  for (const iface of raw.interfaces ?? []) {
    changes.push({
      id: 'interface:' + iface.path + ':' + iface.symbol,
      kind: 'interface',
      summary: 'Интерфейс ' + iface.symbol + ' в ' + iface.path + ': ' + clean(iface.summary ?? 'новый или изменённый публичный интерфейс', 500),
      evidence: [evidence(iface.locator, 'Добавленный интерфейс в исходном diff')]
    });
  }
  if ((raw.results ?? []).length) {
    for (const result of raw.results) {
      changes.push({
        id: 'result:' + result.decisionId,
        kind: 'result',
        summary: 'Фактический результат ' + result.decisionId + ': ' + clean(result.summary, 620),
        evidence: [evidence(result.locator, 'Записанная оценка арки')]
      });
    }
  } else {
    changes.push({
      id: 'result:none',
      kind: 'result',
      summary: 'Записанная оценка арки на выбранной ревизии отсутствует',
      evidence: [evidence(gitLocator(repository, revision, arcPathValue), 'Native arc.json на выбранной ревизии')]
    });
  }
  const body = {
    schemaVersion: INVENTORY_VERSION,
    repository,
    arc,
    revision,
    ...(raw.baseRevision ? { baseRevision: raw.baseRevision } : {}),
    changes: changes.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)).map(change => ({ ...change, evidence: sortEvidence(change.evidence) }))
  };
  const inventory = { ...body, inventorySha256: inventoryDigest(body) };
  return normalizeInventory(inventory);
}

export function extractExportInterfaces({ repository, revision, diffText }) {
  const found = [];
  let file = null;
  let newLine = 0;
  for (const line of String(diffText ?? '').split('\n')) {
    if (line.startsWith('+++ b/')) {
      file = line.slice(6);
      continue;
    }
    if (line.startsWith('+++ /dev/null')) {
      file = null;
      continue;
    }
    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/u.exec(line);
    if (hunk) {
      newLine = Number(hunk[1]);
      continue;
    }
    if (!file || line.startsWith('--- ')) continue;
    if (line.startsWith('+') && !line.startsWith('+++')) {
      const added = line.slice(1);
      const match = /^\s*export\s+(?:declare\s+)?(?:async\s+)?(?:function|const|let|class|interface|type|enum)\s+([A-Za-z_$][\w$]*)/u.exec(added);
      if (match && /\.(?:[cm]?[jt]sx?)$/u.test(file)) {
        found.push({ path: file, symbol: match[1], line: newLine, locator: gitLocator(repository, revision, file, 'L' + newLine), summary: clean(added, 180) });
      }
      newLine += 1;
    } else if (!line.startsWith('-') && !line.startsWith('\\')) {
      newLine += 1;
    }
  }
  const unique = new Map();
  for (const item of found) unique.set(item.path + ':' + item.symbol, item);
  return [...unique.values()];
}
