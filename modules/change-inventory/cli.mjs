// Developer-only CLI adapter: explicit repository, arc, exact revisions and output.
// It reads public Git history/native Arc records; it never opens Pi sessions or
// SQLite and never prints native prose to stdout.
import { execFileSync } from 'node:child_process';
import { chmodSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { canonicalJson } from '../reconciliation/index.mjs';
import { buildChangeInventory, extractExportInterfaces, gitLocator } from './index.mjs';

const clean = (value, max = 500) => String(value ?? '')
  .replace(/[\x00-\x1f\x7f<>\\]/gu, ' ')
  .replace(/https?:\/\/\S+/gu, 'ссылка')
  .replace(/\s+/gu, ' ')
  .trim()
  .slice(0, max);

function parseArgs(argv) {
  const out = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith('--')) throw new Error('UNKNOWN_ARGUMENT');
    const key = token.slice(2);
    const value = argv[index + 1];
    if (value === undefined || value.startsWith('--')) throw new Error('MISSING_VALUE');
    out[key] = value;
    index += 1;
  }
  return out;
}

function makeGit(repo) {
  return (args, { allowFailure = false } = {}) => {
    try {
      return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (error) {
      if (allowFailure) return null;
      throw new Error('GIT_READ_FAILED');
    }
  };
}

export function main(argv, { stdout = process.stdout } = {}) {
  try {
    const args = parseArgs(argv);
    for (const required of ['repo', 'repository', 'arc', 'revision', 'out']) if (!args[required]) throw new Error('MISSING_' + required.toUpperCase());
    const repo = resolve(args.repo);
    const repository = args.repository;
    const arc = /^\d+$/u.test(args.arc) ? 'arc-' + String(args.arc).padStart(6, '0') : args.arc;
    if (!/^arc-\d{6}$/u.test(arc)) throw new Error('INVALID_ARC');
    const git = makeGit(repo);
    const revision = git(['rev-parse', '--verify', args.revision + '^{commit}']).trim();
    if (!/^[a-f0-9]{40}$/u.test(revision)) throw new Error('INVALID_REVISION');
    const arcRelative = '.arc-loop/arcs/' + arc + '/arc.json';
    const commitList = args.commits ? args.commits.split(',').map(value => git(['rev-parse', '--verify', value + '^{commit}']).trim()) : null;
    let baseRevision = args.base ? git(['rev-parse', '--verify', args.base + '^{commit}']).trim() : null;
    if (!baseRevision && commitList?.length) baseRevision = git(['rev-parse', '--verify', commitList[0] + '^']).trim();
    if (!baseRevision) {
      const history = git(['log', '--reverse', '--format=%H', '--', arcRelative]).trim().split('\n').filter(Boolean);
      if (!history.length) throw new Error('ARC_HISTORY_NOT_FOUND');
      baseRevision = git(['rev-parse', '--verify', history[0] + '^']).trim();
    }
    const arcRecord = JSON.parse(git(['show', revision + ':' + arcRelative]));
    const criteria = (arcRecord.criteria ?? []).map((criterion, index) => ({ id: criterion.id, criterion: criterion.criterion, index }));
    const visionChanges = [];
    const visionAt = rev => {
      const names = git(['ls-tree', '-r', '--name-only', rev, '--', '.arc-loop/vision/versions'], { allowFailure: true });
      if (!names) return null;
      const path = names.trim().split('\n').filter(name => /^.arc-loop\/vision\/versions\/vision-\d{6}\/vision\.json$/u.test(name)).sort().at(-1);
      if (!path) return null;
      const data = JSON.parse(git(['show', rev + ':' + path]));
      return { path, data };
    };
    const beforeVision = visionAt(baseRevision);
    const afterVision = visionAt(revision);
    if (afterVision) {
      const beforeMap = new Map((beforeVision?.data.criteria ?? []).map((criterion, index) => [criterion.id, { criterion, index }]));
      const afterList = afterVision.data.criteria ?? [];
      for (const [index, criterion] of afterList.entries()) {
        const prior = beforeMap.get(criterion.id);
        const locator = gitLocator(repository, revision, afterVision.path, '/criteria/' + index);
        if (!prior) {
          visionChanges.push({ id: 'vision:' + criterion.id + ':added', summary: 'Vision добавил критерий ' + criterion.id + ': ' + clean(criterion.criterion, 360), evidence: [{ locator, summary: 'Новый критерий Vision' }] });
          continue;
        }
        const beforeCriterion = prior.criterion;
        if (JSON.stringify(beforeCriterion.criterion) !== JSON.stringify(criterion.criterion) || JSON.stringify(beforeCriterion.probe) !== JSON.stringify(criterion.probe)) {
          visionChanges.push({ id: 'vision:' + criterion.id + ':changed', summary: 'Vision изменил условие или пробу ' + criterion.id + ': ' + clean(criterion.criterion, 340), evidence: [{ locator, summary: 'Изменённое условие Vision' }] });
        }
        if (!beforeCriterion.archive && criterion.archive) {
          visionChanges.push({ id: 'vision:' + criterion.id + ':archived', summary: 'Vision архивировал критерий ' + criterion.id, evidence: [{ locator, summary: 'Архив критерия Vision' }] });
        }
        if (JSON.stringify(beforeCriterion.verification) !== JSON.stringify(criterion.verification) || JSON.stringify(beforeCriterion.verificationSource) !== JSON.stringify(criterion.verificationSource)) {
          visionChanges.push({ id: 'vision:' + criterion.id + ':verification', summary: 'Vision обновил подтверждение или основание ' + criterion.id, evidence: [{ locator, summary: 'Подтверждение критерия Vision' }] });
        }
      }
      const afterIds = new Set(afterList.map(criterion => criterion.id));
      for (const [criterionId, prior] of beforeMap) if (!afterIds.has(criterionId)) {
        visionChanges.push({ id: 'vision:' + criterionId + ':removed', summary: 'Vision удалил критерий ' + criterionId, evidence: [{ locator: gitLocator(repository, baseRevision, beforeVision.path, '/criteria/' + prior.index), summary: 'Прежний критерий Vision' }] });
      }
    }
    if (beforeVision && afterVision) {
      const ignored = new Set(['criteria', 'previous', 'version', 'schemaVersion']);
      const fields = new Set([...Object.keys(beforeVision.data), ...Object.keys(afterVision.data)]);
      for (const field of [...fields].sort()) {
        if (ignored.has(field)) continue;
        const beforeValue = beforeVision.data[field];
        const afterValue = afterVision.data[field];
        if (JSON.stringify(canonicalJson(beforeValue)) === JSON.stringify(canonicalJson(afterValue))) continue;
        let detail = '';
        if (Array.isArray(beforeValue) && Array.isArray(afterValue)) detail = ' (элементов ' + beforeValue.length + ' → ' + afterValue.length + ')';
        visionChanges.push({ id: 'vision:top:' + field, summary: 'Vision изменил поле ' + field + detail + '.', evidence: [{ locator: gitLocator(repository, revision, afterVision.path, '/' + field), summary: 'Изменённое поле Vision' }] });
      }
    }
    const files = [];
    let interfaces = [];
    if (commitList?.length) {
      const byPath = new Map();
      for (const commit of commitList) {
        const statusText = git(['diff-tree', '--no-commit-id', '--no-renames', '--name-status', '-r', commit]);
        const statText = git(['diff-tree', '--no-commit-id', '--no-renames', '--numstat', '-r', commit]);
        const stats = new Map();
        for (const line of statText.split('\n').filter(Boolean)) {
          const [add, del, ...rest] = line.split('\t');
          const path = rest.join('\t');
          stats.set(path, { additions: /^\d+$/u.test(add) ? Number(add) : 0, deletions: /^\d+$/u.test(del) ? Number(del) : 0 });
        }
        for (const line of statusText.split('\n').filter(Boolean)) {
          const [status, ...rest] = line.split('\t');
          const path = rest.join('\t');
          const prior = byPath.get(path);
          const stat = stats.get(path) ?? { additions: 0, deletions: 0 };
          let nextStatus = status;
          if (prior) {
            if (status === 'D') nextStatus = 'D';
            else if (prior.status === 'A') nextStatus = 'A';
            else if (prior.status === 'D') nextStatus = status === 'A' ? 'A' : 'M';
            else nextStatus = 'M';
          }
          byPath.set(path, { status: nextStatus, additions: (prior?.additions ?? 0) + stat.additions, deletions: (prior?.deletions ?? 0) + stat.deletions, lastExistingRevision: status === 'D' ? (prior?.lastExistingRevision ?? baseRevision) : commit });
        }
        const commitDiff = git(['diff', '--no-ext-diff', '--unified=0', '--no-color', commit + '^', commit]);
        interfaces.push(...extractExportInterfaces({ repository, revision: commit, diffText: commitDiff }));
      }
      for (const [path, stat] of byPath) {
        if (path.startsWith('.arc-loop/arcs/') || path.startsWith('.arc-loop/vision/')) continue;
        const existsAtTip = git(['cat-file', '-e', revision + ':' + path], { allowFailure: true }) !== null;
        files.push({ path, status: stat.status, additions: stat.additions, deletions: stat.deletions, evidenceRevision: stat.status === 'D' ? baseRevision : existsAtTip ? revision : stat.lastExistingRevision, recordPath: path.startsWith('docs/research/') });
      }
    } else {
      const statusText = git(['diff', '--no-renames', '--name-status', baseRevision, revision]);
      const statText = git(['diff', '--no-renames', '--numstat', baseRevision, revision]);
      const stats = new Map();
      for (const line of statText.split('\n').filter(Boolean)) {
        const [add, del, ...rest] = line.split('\t');
        const path = rest.join('\t');
        stats.set(path, { additions: /^\d+$/u.test(add) ? Number(add) : 0, deletions: /^\d+$/u.test(del) ? Number(del) : 0 });
      }
      for (const line of statusText.split('\n').filter(Boolean)) {
        const [status, ...rest] = line.split('\t');
        const path = rest.join('\t');
        if (path.startsWith('.arc-loop/arcs/') || path.startsWith('.arc-loop/vision/')) continue;
        const stat = stats.get(path) ?? { additions: 0, deletions: 0 };
        files.push({ path, status, ...stat, evidenceRevision: status === 'D' ? baseRevision : revision, recordPath: path.startsWith('docs/research/') });
      }
      const diffText = git(['diff', '--no-ext-diff', '--unified=0', '--no-color', baseRevision, revision]);
      interfaces = extractExportInterfaces({ repository, revision, diffText });
    }
    const interfaceMap = new Map();
    for (const item of interfaces) interfaceMap.set(item.path + ':' + item.symbol, item);
    interfaces = [...interfaceMap.values()];
    const packageAt = (rev, path) => {
      const raw = git(['show', rev + ':' + path], { allowFailure: true });
      if (!raw) return null;
      try { return JSON.parse(raw); } catch { return null; }
    };
    for (const path of ['package.json', 'modules/semantic-result/package.json']) {
      if (!files.some(file => file.path === path && file.status !== 'D')) continue;
      const before = packageAt(baseRevision, path) ?? {};
      const after = packageAt(revision, path) ?? {};
      for (const field of ['exports', 'bin']) {
        const beforeKeys = new Set(Object.keys(before[field] ?? {}));
        for (const key of Object.keys(after[field] ?? {})) if (!beforeKeys.has(key)) {
          interfaces.push({ path, symbol: field + '.' + key, line: 1, locator: gitLocator(repository, revision, path, 'L1'), summary: 'Новый публичный ключ ' + field + ': ' + key });
        }
        for (const key of Object.keys(before[field] ?? {})) if (!Object.hasOwn(after[field] ?? {}, key)) {
          interfaces.push({ path, symbol: field + '.' + key + ':removed', line: 1, locator: gitLocator(repository, baseRevision, path, 'L1'), summary: 'Удалённый публичный ключ ' + field + ': ' + key });
        }
      }
    }
    const assessmentNames = git(['ls-tree', '-r', '--name-only', revision, '--', '.arc-loop/arcs/' + arc + '/assessments'], { allowFailure: true });
    const results = [];
    for (const name of (assessmentNames ?? '').trim().split('\n').filter(Boolean)) {
      if (!/\/arcAssessment\.json$/u.test(name)) continue;
      const record = JSON.parse(git(['show', revision + ':' + name]));
      results.push({
        decisionId: record.decisionId ?? name.split('/').at(-2),
        summary: String(record.verdict ?? 'unknown') + ': ' + clean(record.summary ?? '', 380),
        locator: gitLocator(repository, revision, name)
      });
    }
    results.sort((a, b) => (a.decisionId < b.decisionId ? -1 : 1));
    const inventory = buildChangeInventory({
      repository,
      arc,
      revision,
      baseRevision,
      promise: arcRecord.idealState,
      criteria,
      visionChanges,
      files,
      interfaces,
      results
    });
    const outPath = resolve(args.out);
    mkdirSync(dirname(outPath), { recursive: true, mode: 0o700 });
    writeFileSync(outPath, JSON.stringify(inventory, null, 2) + '\n', { mode: 0o600 });
    chmodSync(outPath, 0o600);
    const counts = inventory.changes.reduce((map, change) => { map[change.kind] = (map[change.kind] ?? 0) + 1; return map; }, {});
    stdout.write(JSON.stringify({ arc, revision, baseRevision, inventorySha256: inventory.inventorySha256, changes: inventory.changes.length, counts }) + '\n');
    return 0;
  } catch (error) {
    stdout.write(JSON.stringify({ error: error?.message?.startsWith('MISSING_') || error?.message?.startsWith('GIT_') || error?.message?.startsWith('ARC_') || error?.message?.startsWith('INVALID_') || error?.message === 'UNKNOWN_ARGUMENT' ? error.message : 'INVENTORY_FAILED' }) + '\n');
    return 1;
  }
}
