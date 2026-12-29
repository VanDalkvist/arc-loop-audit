import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderComparison } from './index.mjs';

const dir = fileURLToPath(new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/', import.meta.url));
const oldResult = JSON.parse(readFileSync(join(dir, 'result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json'), 'utf8'));
const newResult = JSON.parse(readFileSync(join(dir, 'result-b5ed6f5f7dccdd6e99658e497b729a0a34c188a2ed7aba5afd1fbcedf7ed7378.json'), 'utf8'));
const allResults = readdirSync(dir).filter(name => /^result-[a-f0-9]{64}\.json$/u.test(name)).sort().map(name => JSON.parse(readFileSync(join(dir, name), 'utf8')));
const oldReport = renderComparison([oldResult], { currentSources: [oldResult.source] });
const newReport = renderComparison(allResults, { currentSources: [newResult.source] });

function reportControlIssues(markdown) {
  const issues = [];
  if (markdown.includes('Старый авторский Run006 не завершился из-за инструмента')) issues.push('false-run006-cause');
  if (markdown.includes('получила более сильное качество')) issues.push('overstated-ab-quality');
  if (!/Run006[^\n]*(?:INCOMPLETE|INCOMPLETE[^\n]*6 NOT_RUN|6 NOT_RUN)/su.test(markdown)) issues.push('missing-run006-incomplete');
  if (!/без ошибки инструмента/u.test(markdown)) issues.push('missing-run006-instrument-separation');
  if (!/внешнее ожидание|выжидание|606,112|606112/u.test(markdown) || !/565/u.test(markdown)) issues.push('missing-separate-ab-measures');
  if (!/774/u.test(markdown) || !/14 против 11/u.test(markdown)) issues.push('missing-full-cost-and-use');
  if (!/lint-content/u.test(markdown) || !/равноценн/u.test(markdown)) issues.push('missing-lint-or-editor-nuance');
  for (const sha of ['08ac75d3af791505da8b7e5c4129dafb8f9efa862d1ab72c3f3d701631febca4', '59f0dc6fd68bf6bf8306a3707ccaa47c2c71d7d20ac576bbc26438c7aba99d1b', '67e433e66d17bf935829b9365e78c0ce92895964c306b7950377591bc1b3dcbd', 'addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9']) if (!markdown.includes(sha)) issues.push('missing-separate-sha');
  if (!/manual-assisted/u.test(markdown) || !/первый независимый допуск FAIL/u.test(markdown) || !/assisted PASS/u.test(markdown)) issues.push('missing-admission-provenance');
  if (!/охват каталога — 26\/32/u.test(markdown) || !/не оценено \(6\)/u.test(markdown)) issues.push('missing-catalog-coverage');
  if (!/## Исключённые admitted-результаты/u.test(markdown) || !/Способностей: 28/u.test(markdown) || !/Способностей: 20/u.test(markdown) || !/неполный результат другого объёма/u.test(markdown)) issues.push('missing-excluded-results');
  if (!/область доказательств: public-git/u.test(markdown)) issues.push('missing-public-git-scope');
  if (!/изменено 4 ячеек/u.test(markdown)) issues.push('missing-recomputed-delta');
  return issues;
}

test('report control distinguishes erroneous session report from corrected public-Git report', () => {
  const oldIssues = reportControlIssues(oldReport);
  const newIssues = reportControlIssues(newReport);
  for (const expected of ['false-run006-cause', 'overstated-ab-quality', 'missing-full-cost-and-use', 'missing-admission-provenance', 'missing-excluded-results', 'missing-public-git-scope']) assert.ok(oldIssues.includes(expected), 'old report should be flagged: ' + expected);
  assert.deepEqual(newIssues, []);
  assert.ok(oldIssues.length >= 6);
  assert.equal(reportControlIssues(readFileSync(join(dir, 'comparison.md'), 'utf8')).length, 0);
});
