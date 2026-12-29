import { test } from 'node:test';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import baseline from './baseline.json' with { type: 'json' };
import { baselineResults, criterionCatalog, validateResult, renderComparison, renderProductOverview, persistResult } from './index.mjs';

const report = readFileSync(new URL('../../'+baseline.reportPath, import.meta.url), 'utf8').split('\n');
const historicalRows = report.filter(line => /^\| \d+\. /.test(line));
const renderedHistoricalRows=md=>md.split('\n').filter(line=>/^\| \d+\. /.test(line));
const rowMarks=line=>line.split(' | ').slice(1).map(s=>s.replace(/ \|$/u,'')).map(s=>s.trim());
function result(arc = 'arc-000051') {
  const old = baselineResults[0].abilities[0];
  return { schemaVersion: 1, source: {repository: 'VanDalkvist/arc-loop', arc, revision: 'a'.repeat(40), snapshotSha256: 'b'.repeat(64)}, abilities:[{
    id:old.id, criterion:old.criterion, label:'*Исполнитель* отмечает проверяемое условие в **Turn**?', stage:old.stage, actor:'executor', entity:'Turn', verdict:'observed', reason:'Условие проверено в назначении и вызове.',
    artifactEvidence:[{locator:'git:VanDalkvist/arc-loop@'+'a'.repeat(40)+':.arc-loop/arcs/arc-000051/arc.json#/goal',summary:'Условие до действия.'}],sessionEvidence:[{locator:'session:123:456-457',summary:'Вызов и его ответ.'}],negative:[],correction:[]
  }],limitations:['Проверено только указанное окно.']};
}

test('all 26 historical labels, criteria, evidence line addresses and 156 cells are identical',()=>{
  assert.deepEqual(baselineResults.map(x=>Number(x.source.arc.slice(-6))),[41,43,47,44,49,48]);
  assert.equal(historicalRows.length,26);
  assert.equal(baseline.rows.length,26);
  for(const [index,row] of baseline.rows.entries()){
    assert.equal(report[row.matrixLine-1],historicalRows[index]);
    assert.equal(report[row.matrixLine-1],`| ${row.number}. ${row.label} | ${row.marks.join(' | ')} |`);
    assert.equal(report[row.criterionLine-1],`${row.number}. ${row.criterion}`);
    assert.match(report[row.evidenceLine-1],/^\d+(?:–\d+)?\. /);
    for (const [col,historical] of baselineResults.entries()){
      assert.equal(historical.abilities[index].historicalMark,row.marks[col]);
      assert.equal(historical.source.snapshotSha256,null);
    }
  }
  assert.equal(baseline.rows.reduce((n,r)=>n+r.marks.length,0),156);
  const rendered=renderComparison([]);
  assert.deepEqual(renderedHistoricalRows(rendered).map(rowMarks),baseline.rows.map(r=>r.marks));
  assert.ok(renderedHistoricalRows(rendered).every(line=>line.split(' | ')[0].endsWith('?')));
  assert.match(rendered,/не наблюдалось или неприменимо/);
  assert.match(rendered,/9bd41c4c4ec1c70fab9cde3001e9b7f1ceba318a/);
});
test('append same criterion, preserve old cells; new and changed criterion separate; unknown distinct',()=>{
  const first=result(); const other=result('arc-000052');
  other.abilities[0].criterion='Другое условие'; other.abilities[0].verdict='not-applicable';
  const unknown={...first.abilities[0],id:'additional-capability',criterion:'Другой вопрос',label:'Новый вопрос?',verdict:'unknown',artifactEvidence:[],sessionEvidence:[]};first.abilities.push(unknown);
  const md=renderComparison([other,first]);
  assert.equal(md,renderComparison([first,other]));
  assert.match(md,/\| 41 \| 43 \| 47 \| 44 \| 49 \| 48 \| 51 \| 52 \|/);
  assert.deepEqual(renderedHistoricalRows(md).map(l=>rowMarks(l).slice(0,6)),baseline.rows.map(r=>r.marks));
  assert.match(md,/Новый вопрос.*\| \? \| \? \| \? \| \? \| \? \| \? \| \? \| \? \|/);
  assert.match(md,/Другое условие/); assert.match(md,/неприменимо/);assert.match(md,/session:123:456-457/);
});
test('reject invalid, unproven positive, unknown shape and unsafe raw field values',()=>{
  assert.doesNotThrow(()=>validateResult(result()));
  for(const modify of [r=>r.schemaVersion=2,r=>r.source.snapshotSha256=null,r=>r.abilities[0].id='../../unsafe',r=>r.abilities[0].reason='/Users/owner/private/data',r=>r.abilities[0].reason='token=ghp_abcdabcdabcdabcdabcdabcd',r=>r.abilities[0].raw='transcript',r=>r.abilities[0].artifactEvidence=[],r=>r.abilities[0].artifactEvidence[0].locator='git:owner/repo@'+'a'.repeat(40)+':../private.json#/x']){
    const r=result();modify(r); if(r.abilities[0].artifactEvidence.length===0)r.abilities[0].sessionEvidence=[];
    assert.throws(()=>validateResult(r),/INVALID_SEMANTIC_RESULT/);
  }
});
test('persist immutable distinct result files and regenerate identical bytes',()=>{
  const dir=mkdtempSync(join(tmpdir(),'semantic-result-'));
  try {const r=result(); const a=persistResult({directory:dir,result:r});const old=readFileSync(a.resultPath); const md=readFileSync(a.comparisonPath); const b=persistResult({directory:dir,result:r});assert.equal(a.resultPath,b.resultPath);assert.deepEqual(md,readFileSync(a.comparisonPath));assert.deepEqual(old,readFileSync(a.resultPath));
    const changed=result();changed.abilities[0].reason='Иной итог';assert.throws(()=>persistResult({directory:dir,result:changed}),/RESULT_IDENTITY_CONFLICT/);
    const next=persistResult({directory:dir,result:result('arc-000052')});assert.notEqual(next.resultPath,a.resultPath);assert.deepEqual(old,readFileSync(a.resultPath));assert.equal(readdirSync(dir).filter(x=>x.endsWith('.json')).length,2);
    assert.equal(JSON.parse(old).schemaVersion,1);
  }finally{rmSync(dir,{recursive:true,force:true});}
});

test('unsupported/negative/correction are not positives; role or project change is not comparable',()=>{
  const r=result();r.abilities[0].verdict='unsupported';r.abilities[0].artifactEvidence=[];r.abilities[0].sessionEvidence=[];
  assert.match(renderComparison([r]),/не подд\./);
  const n=result();n.source.repository='Example/Other';n.abilities[0].actor='Сборщик';n.abilities[0].entity='Запчасть';n.abilities[0].label='*Сборщик* проверяет **Запчасть**?';n.abilities[0].verdict='negative';
  assert.throws(()=>validateResult(n),/INVALID_SEMANTIC_RESULT/);
  n.abilities[0].negative=[{locator:'session:123:457',summary:'Проверка отклонила действие.'}];
  n.abilities[0].correction=[{locator:'session:123:458',summary:'Действие повторено.'}];
  const md=renderComparison([r,n]);assert.match(md,/\*Сборщик\*.*\*\*Запчасть\*\*.*\| — \| — \| — \| — \| — \| — \| 🔴 \| — \|/);assert.match(md,/Отрицательное наблюдение:/);assert.match(md,/Исправление:/);
  n.abilities[0].negative[0].locator='session:123:ghp_abcdabcdabcdabcdabcdabcd';assert.throws(()=>validateResult(n),/INVALID_SEMANTIC_RESULT/);
});

test('entity mismatch must not color the historical row; distinct identities stay legible',()=>{
  const r=result();r.abilities[0].entity='Vision';r.abilities[0].label='*Исполнитель* отмечает проверяемое условие в **Vision**?';
  const md=renderComparison([r]);
  assert.match(md,/12\. 🛠 .*\| 🟢 \| 🟢 \| 🟢 \| 🟢 \| 🟢 \| 🟢 \| — \|/);
  assert.match(md,/отмечает проверяемое условие.*\*\*Vision\*\*.*\| — \| — \| — \| — \| — \| — \| 🟢 \|/);
  const a=result();a.abilities[0].id='row-one';a.abilities.push({...a.abilities[0],id:'row-two'});
  const table=renderComparison([a]).split('\n').filter(l=>l.startsWith('|')&&l.includes('отмечает проверяемое условие'));
  assert.equal(table.length,2);assert.notEqual(table[0],table[1]);assert.ok(table.some(l=>l.includes('row-one')));assert.ok(table.some(l=>l.includes('row-two')));
});
test('colliding short lineage hashes never yield identical column headers',()=>{
  const a=result(),b=result();b.source.revision='a'.repeat(39)+'c';b.source.snapshotSha256='b'.repeat(63)+'c';
  const md=renderComparison([b,a]);assert.equal(md,renderComparison([a,b]));
  const header=md.split('\n').find(l=>l.startsWith('| Проверяемая способность: вопрос'));
  const labels=header.split('|').slice(1,-1).map(s=>s.trim());assert.equal(new Set(labels).size,labels.length);
});

test('shared actor/entity dictionary maps stable source-backed keys, not arbitrary name matches',async()=>{
  const {domainMap}=await import('./index.mjs');assert.equal(domainMap.schemaVersion,1);
  for(const a of baselineResults.flatMap(r=>r.abilities)){assert.ok(domainMap.actors[a.actor]);assert.ok(domainMap.entities[a.entity]);}
  assert.equal(domainMap.actors.executor.label,'Исполнитель');assert.equal(domainMap.entities.Turn.label,'Turn');assert.match(domainMap.entities.Turn.source,/^git:/);
  const a=result(),b=result('arc-000052');a.abilities[0].actor='unknown';b.abilities[0].actor='unknown';for(const r of [a,b])r.abilities[0].label='Участник неизвестной роли отмечает проверяемое условие?';
  const md=renderComparison([a,b]);const scoped=md.split('\n').filter(l=>l.startsWith('|')&&l.includes('отмечает проверяемое условие'));
  assert.equal(scoped.length,2);assert.ok(scoped.every(l=>l.includes('| — |')&&!l.includes('| 🟢 | 🟢 |')));
  a.abilities[0].actor='new-role';b.abilities[0].actor='new-role';
  const md2=renderComparison([a,b]);assert.equal(md2.split('\n').filter(l=>l.startsWith('|')&&l.includes('отмечает проверяемое условие')).length,2);
});

test('scoped actual definition may provide presentation without matching another audit',()=>{
  const a=result(),b=result('arc-000052');for(const r of [a,b]){
    r.abilities[0].actor='local-coordinator';r.abilities[0].label='*Координатор работы* отмечает проверяемое условие?';r.domainDefinitions={actors:[{id:'local-coordinator',label:'Координатор работы',icon:'👥',definition:'Передаёт поручение.',source:'session:123:456'}],entities:[]};
  }
  assert.match(renderComparison([a,b]),/Координатор работы/);assert.equal(renderComparison([a,b]).split('\n').filter(l=>l.startsWith('|')&&l.includes('Координатор работы')).length,2);
  a.domainDefinitions.actors[0].id='executor';assert.throws(()=>validateResult(a),/INVALID_SEMANTIC_RESULT/);
});

function toolInventory(){const ev=[{locator:'session:123:456-457',summary:'Вызов и отрицательный сигнал.'}];return {scope:'Окно вызовов в выбранной арке.',completeness:'partial',tools:[{id:'repeated-work-guide',name:'repeated-work-guide',kind:'Guide',actor:'executor',identityEvidence:ev,mandate:{state:'directed',evidence:ev},availability:{state:'listed',evidence:ev},invocation:{state:'invoked',evidence:ev},result:{state:'negative',evidence:ev},effect:{state:'unknown',evidence:[]}}]};}
test('tool inventory persists exact separate stages with source and never infers effect from negative signal',()=>{
  const a=result();a.toolUsage=toolInventory();const clean=validateResult(a);assert.deepEqual(clean.toolUsage.tools[0].effect,{state:'unknown',evidence:[]});const md=renderComparison([a]);assert.match(md,/repeated-work-guide/);assert.match(md,/Перечислен/);assert.match(md,/Вызван/);assert.match(md,/Отрицательный сигнал/);assert.match(md,/Последующее действие.*Неизвестно/);assert.match(md,/session:123:456-457/);
  assert.match(renderComparison([result()]),/Сведения об использовании инструментов не сохранены/);
  const b=result('arc-000052');b.toolUsage=toolInventory();b.toolUsage.tools[0].effect.state='ignored';assert.throws(()=>validateResult(b),/INVALID_SEMANTIC_RESULT/);b.toolUsage.tools[0].effect.evidence=[{locator:'session:123:458',summary:'Исполнитель отказался от этой подсказки.'}];assert.match(renderComparison([b]),/Проигнорировано/);
  b.toolUsage.tools[0].raw='response';assert.throws(()=>validateResult(b),/INVALID_SEMANTIC_RESULT/);
});
test('inventory order deterministic, unsupported scope not silently complete, prohibited source values rejected',()=>{
  const a=result();a.toolUsage=toolInventory();const b=structuredClone(a.toolUsage.tools[0]);b.id='git-log';b.name='git log';b.kind='external-command';b.actor='reviewer';a.toolUsage.tools.push(b);
  const reversed=structuredClone(a);reversed.toolUsage.tools.reverse();assert.equal(renderComparison([a]),renderComparison([reversed]));
  b.identityEvidence[0].summary='/Users/owner/private/data';assert.throws(()=>validateResult(a),/INVALID_SEMANTIC_RESULT/);
});

test('tool result cannot be inferred from listing and coverage needs its own proof',()=>{
  const a=result();a.toolUsage=toolInventory();a.toolUsage.tools[0].invocation={state:'unknown',evidence:[]};assert.throws(()=>validateResult(a),/INVALID_SEMANTIC_RESULT/);
  a.toolUsage=toolInventory();a.toolUsage.completeness='complete';assert.throws(()=>validateResult(a),/INVALID_SEMANTIC_RESULT/);a.toolUsage.scopeEvidence=[{locator:'session:123:456-459',summary:'Проверено полное заданное окно.'}];assert.doesNotThrow(()=>validateResult(a));
  const corrected=structuredClone(a.toolUsage.tools[0]);corrected.result={state:'ok',evidence:[{locator:'session:123:458-459',summary:'Исправленный вызов вернул ответ.'}]};corrected.effect={state:'verified',evidence:[{locator:'session:123:460',summary:'Получатель подтвердил результат.'}]};a.toolUsage.tools.push(corrected);
  const md=renderComparison([a]);assert.match(md,/Отрицательный сигнал/);assert.match(md,/Исправленный вызов вернул ответ/);assert.match(md,/Получатель подтвердил результат/);
  const dir=mkdtempSync(join(tmpdir(),'semantic-tool-'));try{const paths=persistResult({directory:dir,result:a});assert.equal(JSON.parse(readFileSync(paths.resultPath)).toolUsage.tools.length,2);assert.equal(readFileSync(paths.comparisonPath,'utf8'),md);}finally{rmSync(dir,{recursive:true,force:true});}
});

test('listed or non-invoked tool cannot have a verified use effect or unnecessary duplicate',()=>{
  const a=result();a.toolUsage=toolInventory();const t=a.toolUsage.tools[0],ev=t.identityEvidence;
  for(const invocation of ['not-invoked','unknown'])for(const state of ['verified','unnecessary-duplicate']){
    t.invocation={state:invocation,evidence:invocation==='unknown'?[]:ev};t.result={state:'unknown',evidence:[]};t.effect={state,evidence:ev};assert.throws(()=>validateResult(a),/INVALID_SEMANTIC_RESULT/);
  }
  t.invocation={state:'not-invoked',evidence:ev};t.effect={state:'ignored',evidence:ev};assert.doesNotThrow(()=>validateResult(a));
  t.invocation={state:'invoked',evidence:ev};t.effect={state:'unnecessary-duplicate',evidence:ev};assert.doesNotThrow(()=>validateResult(a));
});

test('versioned schema artifacts are generated exactly from runtime Effect schemas',async()=>{
  const {Schema}=await import('effect'); const {semanticResultV1Schema,domainMapV1Schema,semanticResultV1JsonSchema,domainMapV1JsonSchema,domainMap}=await import('./index.mjs');
  for(const [name,id,generate] of [['result-v1.schema.json','urn:arc-loop-audit:semantic-result:v1',semanticResultV1JsonSchema],['domain-map-v1.schema.json','urn:arc-loop-audit:domain-map:v1',domainMapV1JsonSchema]]){
    const source=readFileSync(new URL(name,import.meta.url),'utf8'),generated=JSON.stringify(generate(),null,2)+'\n';assert.equal(source,generated);assert.equal(generated,JSON.stringify(generate(),null,2)+'\n');const schema=JSON.parse(source);assert.equal(schema.$id,id);assert.equal(schema.$schema,'https://json-schema.org/draft/2020-12/schema');assert.equal(schema.additionalProperties,false);
    if(name.startsWith('result-'))assert.equal(schema.$defs.EvidenceV1.additionalProperties,false);else assert.equal(schema.properties.actors.additionalProperties,false);
  }
  const decode=(schema,value)=>Schema.decodeUnknownSync(schema,{onExcessProperty:'error'})(value);
  assert.doesNotThrow(()=>decode(semanticResultV1Schema,result()));assert.doesNotThrow(()=>decode(domainMapV1Schema,domainMap));
  assert.throws(()=>decode(semanticResultV1Schema,{...result(),schemaVersion:2}));assert.throws(()=>decode(domainMapV1Schema,{...domainMap,schemaVersion:2}));
  const bad=result();bad.abilities[0].raw='raw';assert.throws(()=>decode(semanticResultV1Schema,bad));
  const wrong=structuredClone(domainMap);wrong.actors['bad_key']=wrong.actors.executor;assert.throws(()=>decode(domainMapV1Schema,wrong));
  const extras=structuredClone(domainMap);extras.entities.Arc.raw='not allowed';assert.throws(()=>decode(domainMapV1Schema,extras));
});

test('admitted Arc48: question view preserves every exact historical and fresh verdict and immutable bytes',()=>{
  const dir=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/arc48-admitted-semantic-audit/',import.meta.url);
  const bytes=readFileSync(new URL('result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json',dir));
  const old=readFileSync(new URL('comparison.md',dir));
  const hash=v=>createHash('sha256').update(v).digest('hex');
  assert.equal(hash(bytes),'d387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465');
  assert.equal(hash(old),'ef03be5ba6b16d38c546f4ab955198a8cd368e8d2827354f67ead546797ba32c');
  const r=JSON.parse(bytes);const md=renderComparison([r]);assert.equal(md,renderComparison([r]));
  const marks=/^(🟢|🟡|🔴|○|\?|н\/п|не подд\.|—)$/u;
  const rows=s=>s.split('\n').filter(line=>line.startsWith('| ')&&rowMarks(line).length===7&&rowMarks(line).every(x=>marks.test(x)));
  assert.equal(rows(md).length,45);
  assert.deepEqual(rows(md).map(rowMarks),rows(old.toString('utf8')).map(rowMarks));
  assert.ok(rows(md).every(l=>l.split(' | ')[0].endsWith('?')));
  assert.equal(md.split('\n').filter(l=>/^### (?:🟢|🟡|🔴|○|\?|н\/п|не подд\.) /u.test(l)&&l.endsWith('?')).length,28);
  assert.match(md,/когда|Когда/u);assert.match(md,/\*проверяющий\*[^\n]*\*\*Guide\*\*/u);
  assert.match(md,/🟢 да · 🟡 частично[^\n]*🔴 нет[^\n]*\? не знаю/u);
  assert.ok(!md.includes('⚠ Формулировка требует уточнения: Исправление'));
});
test('question mapping is exact: different role, entity, criterion or repository does not reuse legacy question',()=>{
  for(const change of [r=>r.source.repository='Example/Other',r=>r.abilities[0].criterion='Другое условие',r=>r.abilities[0].actor='reviewer',r=>r.abilities[0].entity='Arc']){
    const r=result();r.abilities[0].label='Старое название события';change(r);
    const md=renderComparison([r],{includeBaseline:false});
    assert.match(md,/⚠ Формулировка требует уточнения:/u);
    assert.ok(!md.includes('какой результат подтвердит или опровергнет гипотезу?'));
  }
  const r=result();r.abilities[0].label='Старое название события';assert.match(renderComparison([r],{includeBaseline:false}),/какой результат подтвердит или опровергнет гипотезу\?/u);
});
test('new authored question preserves only safe inline actor/domain emphasis',()=>{
  const r=result();r.abilities[0].id='fresh-question';r.abilities[0].label='*Исполнитель* проверяет **Turn** | [условие]?';
  const md=renderComparison([r],{includeBaseline:false});
  assert.ok(md.includes('*Исполнитель* проверяет **Turn** \\| \\[условие\\]?'));
  assert.ok(!md.includes('**Turn** | [условие]?'));
});

test('combined admitted Arc48+49 questions preserve both immutable sources, exact cells and evidence',()=>{
  const base=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/',import.meta.url);
  const input=(arc,file,expectedJson,expectedMd)=>{
    const dir=new URL('arc'+arc+'-admitted-semantic-audit/',base);
    const bytes=readFileSync(new URL(file,dir)),md=readFileSync(new URL('comparison.md',dir));
    const hash=v=>createHash('sha256').update(v).digest('hex');
    assert.equal(hash(bytes),expectedJson);assert.equal(hash(md),expectedMd);
    return {result:JSON.parse(bytes),old:md.toString('utf8')};
  };
  const a=input(48,'result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json','d387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465','ef03be5ba6b16d38c546f4ab955198a8cd368e8d2827354f67ead546797ba32c');
  const b=input(49,'result-2377574a9419621015002e959caea9e6a42b0fae2feb00a701fd525f27fe8121.json','ca8c84a6d2ddeafdd1e39e2d0c45a366cbfd66524987b8d9b46786ad139c250f','81bbb62af91ef95f4def24e4f7dee33f51dda4cc6f177ff1ce835bbe6d68d86f');
  const marks=/^(🟢|🟡|🔴|○|\?|н\/п|не подд\.|—)$/u;
  const rows=(s,n)=>s.split('\n').filter(line=>line.startsWith('| ')&&rowMarks(line).length===n&&rowMarks(line).every(x=>marks.test(x)));
  const soloA=rows(renderComparison([a.result]),7),soloB=rows(renderComparison([b.result]),7);
  assert.equal(soloA.length,45);assert.equal(soloB.length,46);
  assert.deepEqual(soloA.map(rowMarks),rows(a.old,7).map(rowMarks));
  assert.deepEqual(soloB.map(rowMarks),rows(b.old,7).map(rowMarks));
  const md=renderComparison([a.result,b.result]);assert.equal(md,renderComparison([b.result,a.result]));
  const both=rows(md,8);
  assert.equal(both.length,65);
  assert.ok(both.every(line=>line.split(' | ')[0].endsWith('?')));
  const byQuestion=new Map(both.map(l=>[l.split(' | ')[0],rowMarks(l)]));
  assert.equal(byQuestion.size,65);
  // 48/49 each have their own fresh column; the old six columns never change.
  for(const l of soloA){const m=byQuestion.get(l.split(' | ')[0]);assert.deepEqual(m.slice(0,7),rowMarks(l));}
  for(const l of soloB){const m=byQuestion.get(l.split(' | ')[0]);assert.deepEqual([...m.slice(0,6),m[7]],rowMarks(l));}
  const keysA=new Set(soloA.map(l=>l.split(' | ')[0])),keysB=new Set(soloB.map(l=>l.split(' | ')[0]));
  for(const [q,m] of byQuestion){if(!keysA.has(q))assert.equal(m[6],'?');if(!keysB.has(q))assert.equal(m[7],'?');}
  assert.deepEqual(renderedHistoricalRows(md).map(l=>rowMarks(l).slice(0,6)),baseline.rows.map(r=>r.marks));
  assert.equal(md.split('\n').filter(l=>/^### (?:🟢|🟡|🔴|○|\?|н\/п|не подд\.) /u.test(l)&&l.endsWith('?')).length,48);
  for(const r of [a.result,b.result])for(const x of r.abilities)for(const e of [...x.artifactEvidence,...x.sessionEvidence,...x.negative,...x.correction])assert.ok(md.includes(e.locator));
  assert.match(md,/Когда \*исполнитель\* выбирает несовпадающий инструмент, запись фактов \*\*Run\*\*/u);
  assert.ok(!md.includes('⚠ Формулировка требует уточнения:'));
});


const compactIds=['capability-12','capability-02','capability-03','capability-05','capability-13','capability-15','capability-16','capability-17','capability-18','capability-21','capability-09','capability-10','capability-22','capability-24'];
const overviewTable=md=>md.split('\n').filter(l=>l.startsWith('| ')).slice(1);
const compactRow=(md,id)=>overviewTable(md)[compactIds.indexOf(id)];
test('blind criterion catalog contains all 26 exact stable predicates without historical verdicts or evidence',()=>{
  assert.equal(criterionCatalog.length,26);
  assert.ok(Object.isFrozen(criterionCatalog)&&criterionCatalog.every(Object.isFrozen));
  assert.deepEqual(criterionCatalog,baseline.rows.map(({id,criterion,stage,actor,entity})=>({id,criterion,stage:stage.title,actor,entity})));
  assert.ok(criterionCatalog.every(r=>Object.keys(r).every(k=>['id','criterion','stage','actor','entity'].includes(k))));
});
test('compact product overview: exact admitted data, one Arc column, 84 historical marks, exact corroboration only, unchanged detail',()=>{
  const base=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/',import.meta.url);
  const a=JSON.parse(readFileSync(new URL('arc48-admitted-semantic-audit/result-b46d4a133001a73532eb6ca2651b6ab597c2a496408511ff21dfbc53385fd519.json',base)));
  const b=JSON.parse(readFileSync(new URL('arc49-admitted-semantic-audit/result-2377574a9419621015002e959caea9e6a42b0fae2feb00a701fd525f27fe8121.json',base)));
  const md=renderProductOverview([b,a],{detailFile:'combined-comparison-questions.md'});
  assert.equal(md,renderProductOverview([a,b],{detailFile:'combined-comparison-questions.md'}));
  assert.match(md,/\| Проверяемая способность \| 41 \| 43 \| 47 \| 44 \| 49 \| 48 \|/u);
  const rows=overviewTable(md);assert.equal(rows.length,14);
  assert.ok(rows.every(l=>l.split(' | ')[0].endsWith('?')&&!l.split(' | ')[0].includes(' или ')));
  assert.deepEqual(rows.map(l=>rowMarks(l).map(m=>m.replace(/[✓†]/gu,''))),compactIds.map(id=>baseline.rows.find(r=>r.id===id).marks));
  // Exact fresh Arc48 has 6 selected stable predicates; Arc49's episode IDs are not aliases.
  assert.equal(rows.filter(l=>rowMarks(l)[5]==='🟢✓').length,6);
  assert.ok(rows.every(l=>!/[✓†]/u.test(rowMarks(l)[4])));
  assert.ok(!md.includes('† — отредактированная отметка'));
  assert.ok(md.includes('[Подробная карта и основания](combined-comparison-questions.md)'));
  assert.equal(createHash('sha256').update(renderComparison([a,b])).digest('hex'),'cd51cb5f111ff03fb3a7067039349d8b3d1452a49a9de693bf46fa398e34fecd');
});
test('overview never merges same label, mismatched actor/entity/criterion/repository, or missing evidence',()=>{
  const exact=result('arc-000048');
  assert.equal(rowMarks(compactRow(renderProductOverview([exact]),'capability-12'))[5],'🟢✓');
  for(const change of [r=>r.source.repository='Example/Other',r=>r.abilities[0].actor='reviewer',r=>r.abilities[0].entity='Arc',r=>r.abilities[0].criterion='Другое условие',r=>r.abilities[0].id='episode-label',r=>{r.abilities[0].verdict='unknown';r.abilities[0].artifactEvidence=[];r.abilities[0].sessionEvidence=[];}]){
    const different=result('arc-000048');change(different);
    assert.equal(rowMarks(compactRow(renderProductOverview([different]),'capability-12'))[5],'🟢');
  }
  assert.throws(()=>renderProductOverview([exact,exact]),/DUPLICATE_RESULT_IDENTITY/);
});
test('different exact outcomes remain visible separately; new Arcs get one column, no averaging or retroactive recolor',()=>{
  const a=result('arc-000048'),b=result('arc-000048');b.source.snapshotSha256='c'.repeat(64);b.abilities[0].verdict='negative';b.abilities[0].negative=[{locator:'session:123:457',summary:'Условие проверено с обратным исходом.'}];
  const md=renderProductOverview([b,a]);
  assert.equal(rowMarks(compactRow(md,'capability-12'))[5],'🟢†');
  assert.match(md,/Исторически: 🟢\. Свежие ответы: 🟢[^\n]*🔴/u);
  assert.equal(renderProductOverview([a,b]),md);
  a.source.arc=b.source.arc='arc-000051';
  const single=renderProductOverview([a]),conflict=renderProductOverview([a,b]);
  assert.match(single,/\| 49 \| 48 \| 51 \|/u);
  assert.equal(rowMarks(compactRow(single,'capability-12'))[6],'🟢');
  assert.equal(rowMarks(compactRow(conflict,'capability-12'))[6],'?†');
  assert.match(conflict,/Арка 51[^\n]*Свежие ответы: 🟢[^\n]*🔴/u);
  assert.ok(overviewTable(conflict).every(l=>rowMarks(l).length===7));
});
test('one persist operation creates immutable JSON, compact overview and complete detail together',()=>{
  const dir=mkdtempSync(join(tmpdir(),'semantic-overview-'));try{
    const r=result('arc-000048');
    const p=persistResult({directory:dir,result:r});assert.equal(p.overviewPath,join(dir,'overview.md'));
    assert.equal(readFileSync(p.overviewPath,'utf8'),renderProductOverview([r]));
    assert.equal(readFileSync(p.comparisonPath,'utf8'),renderComparison([r]));
    const old=readFileSync(p.resultPath);persistResult({directory:dir,result:r});assert.deepEqual(old,readFileSync(p.resultPath));
    const next=result('arc-000051');persistResult({directory:dir,result:next});
    assert.equal(readFileSync(p.overviewPath,'utf8'),renderProductOverview([r,next]));
    assert.deepEqual(old,readFileSync(p.resultPath));
  }finally{rmSync(dir,{recursive:true,force:true});}
});
