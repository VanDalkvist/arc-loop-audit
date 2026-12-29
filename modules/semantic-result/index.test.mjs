import { test } from 'node:test';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import baseline from './baseline.json' with { type: 'json' };
import questionView from './question-view.json' with { type: 'json' };
import { baselineResults, criterionCatalog, validateResult, renderComparison, persistResult, reportIntegrity } from './index.mjs';

const report = readFileSync(new URL('./fixtures/historical-baseline.md', import.meta.url), 'utf8').split('\n');
const historicalRows = report.filter(line => /^\| \d+\. /.test(line));
const validMark=/^(🟢|🟡|🔴|○|\?|н\/п|не подд\.|—)$/u;
const renderedHistoricalRows=md=>md.split('\n').filter(line=>line.startsWith('| ')&&rowMarks(line).every(x=>validMark.test(x)));
const rowMarks=line=>line.split(' | ').slice(1).map(s=>s.replace(/ \|$/u,'')).map(s=>s.trim());
const legacyRows=md=>renderedHistoricalRows(md).filter(l=>baseline.rows.some(r=>l.startsWith('| '+questionView.rows.find(q=>q.id===r.id).question+' |')));
const namedRow=(md,id)=>renderedHistoricalRows(md).find(l=>l.startsWith('| '+questionView.rows.find(q=>q.id===id).question+' |'));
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
  assert.match(rendered,/не наблюдалось \(исторически также неприменимо\)/);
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
  assert.equal(renderedHistoricalRows(md).length,26);assert.deepEqual(rowMarks(renderedHistoricalRows(md)[0]).slice(6),['🟢','—']);assert.match(md,/Другой вопрос/);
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
  const md=renderComparison([r,n]);assert.equal(renderedHistoricalRows(md).length,26);assert.match(md,/Другие проекты не сравниваются/);assert.match(md,/Проект: Example\/Other/);assert.match(renderComparison([n],{includeBaseline:false}),/Сборщик проверяет \*\*Запчасть\*\*\?.*\| 🔴 \|/);assert.match(md,/Отрицательное наблюдение:/);assert.match(md,/Исправление:/);
  n.abilities[0].negative[0].locator='session:123:ghp_abcdabcdabcdabcdabcdabcd';assert.throws(()=>validateResult(n),/INVALID_SEMANTIC_RESULT/);
});

test('entity mismatch leaves stable row uncolored; explicit scoped predicates stay distinct',()=>{
  const r=result();r.abilities[0].entity='Vision';r.abilities[0].label='Агент проверяет условие в **Vision**?';
  const md=renderComparison([r]);assert.equal(renderedHistoricalRows(md).length,26);
  assert.deepEqual(rowMarks(renderedHistoricalRows(md)[0]),['🟢','🟢','🟢','🟢','🟢','🟢','—']);
  assert.match(md,/доменный объект: Vision/);
  const a=result();a.abilities[0].id='row-one';a.abilities.push({...a.abilities[0],id:'row-two'});
  const table=renderedHistoricalRows(renderComparison([a],{includeBaseline:false}));
  assert.equal(table.length,2);assert.notEqual(table[0],table[1]);assert.ok(table.some(l=>l.includes('row-one')));assert.ok(table.some(l=>l.includes('row-two')));
  assert.equal(renderedHistoricalRows(renderComparison([a])).length,26);
});
test('colliding short lineage hashes never yield identical column headers',()=>{
  const a=result(),b=result();b.source.revision='a'.repeat(39)+'c';b.source.snapshotSha256='b'.repeat(63)+'c';
  const md=renderComparison([b,a]);assert.equal(md,renderComparison([a,b]));
  const header=md.split('\n').find(l=>l.startsWith('| Проверяемая способность'));
  const labels=header.split('|').slice(1,-1).map(s=>s.trim());assert.equal(new Set(labels).size,labels.length);assert.deepEqual(labels,['Проверяемая способность','41','43','47','44','49','48','51']);assert.ok(!header.includes('aaaa'));
});

test('shared actor/entity dictionary maps stable source-backed keys, not arbitrary name matches',async()=>{
  const {domainMap}=await import('./index.mjs');assert.equal(domainMap.schemaVersion,1);
  for(const a of baselineResults.flatMap(r=>r.abilities)){assert.ok(domainMap.actors[a.actor]);assert.ok(domainMap.entities[a.entity]);}
  assert.equal(domainMap.actors.executor.label,'Исполнитель');assert.equal(domainMap.entities.Turn.label,'Turn');assert.match(domainMap.entities.Turn.source,/^git:/);
  const a=result(),b=result('arc-000052');a.abilities[0].actor='unknown';b.abilities[0].actor='unknown';for(const r of [a,b])r.abilities[0].label='Участник неизвестной роли отмечает проверяемое условие?';
  const md=renderComparison([a,b],{includeBaseline:false});const scoped=renderedHistoricalRows(md);
  assert.equal(scoped.length,2);assert.ok(scoped.every(l=>l.includes('| — |')&&!l.includes('| 🟢 | 🟢 |')));
  a.abilities[0].actor='new-role';b.abilities[0].actor='new-role';
  const md2=renderComparison([a,b],{includeBaseline:false});assert.equal(renderedHistoricalRows(md2).length,2);
});

test('scoped actual definition may provide presentation without matching another audit',()=>{
  const a=result(),b=result('arc-000052');for(const r of [a,b]){
    r.abilities[0].actor='local-coordinator';r.abilities[0].label='*Координатор работы* отмечает проверяемое условие?';r.domainDefinitions={actors:[{id:'local-coordinator',label:'Координатор работы',icon:'👥',definition:'Передаёт поручение.',source:'session:123:456'}],entities:[]};
  }
  assert.match(renderComparison([a,b]),/Координатор работы/);assert.equal(renderedHistoricalRows(renderComparison([a,b],{includeBaseline:false})).length,2);
  a.domainDefinitions.actors[0].id='executor';assert.throws(()=>validateResult(a),/INVALID_SEMANTIC_RESULT/);
});

function toolInventory(){const ev=[{locator:'session:123:456-457',summary:'Вызов и отрицательный сигнал.'}];return {scope:'Окно вызовов в выбранной арке.',completeness:'partial',tools:[{id:'repeated-work-guide',name:'repeated-work-guide',kind:'Guide',actor:'executor',identityEvidence:ev,mandate:{state:'directed',evidence:ev},availability:{state:'listed',evidence:ev},invocation:{state:'invoked',evidence:ev},result:{state:'negative',evidence:ev},effect:{state:'unknown',evidence:[]}}]};}
test('tool inventory persists exact separate stages with source and never infers effect from negative signal',()=>{
  const a=result();a.toolUsage=toolInventory();const clean=validateResult(a);assert.deepEqual(clean.toolUsage.tools[0].effect,{state:'unknown',evidence:[]});const md=renderComparison([a]);assert.match(md,/repeated-work-guide/);assert.match(md,/Перечислен/);assert.match(md,/Вызван/);assert.match(md,/Отрицательный сигнал/);assert.doesNotMatch(md,/Последующее действие: Неизвестно/);assert.match(md,/Поля без установленного состояния и свидетельства опущены/);assert.match(md,/session:123:456-457/);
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


test('blind criterion catalog preserves 26 exact predicates and six concrete new product predicates without old answers',()=>{
  assert.equal(criterionCatalog.length,32);
  assert.ok(Object.isFrozen(criterionCatalog)&&criterionCatalog.every(Object.isFrozen));
  assert.deepEqual(criterionCatalog.slice(0,26),baseline.rows.map(({id,criterion,stage,actor,entity})=>({id,criterion,stage:stage.title,actor,entity})));
  assert.deepEqual(criterionCatalog.slice(26).map(x=>x.id),['native-tool-availability','repeated-work-guide-fit','sensor-criterion-discrimination','sensor-native-run-measurement','disabled-tool-interface-denial','historical-run-reverification']);
  assert.ok(criterionCatalog.every(r=>Object.keys(r).every(k=>['id','criterion','stage','actor','entity'].includes(k))));
});
test('question mapping is exact: different role, entity, criterion or repository does not reuse stable question',()=>{
  for(const change of [r=>r.source.repository='Example/Other',r=>r.abilities[0].criterion='Другое условие',r=>r.abilities[0].actor='reviewer',r=>r.abilities[0].entity='Arc']){
    const r=result();r.abilities[0].label='Старое название события';change(r);
    const md=renderComparison([r],{includeBaseline:false});
    assert.match(md,/Критерий требует формулировки вопросом:/u);
    assert.ok(!md.includes('До изменения в **Turn** записан проверяемый критерий гипотезы?'));
  }
  const r=result();r.abilities[0].label='Старое название события';assert.match(renderComparison([r],{includeBaseline:false}),/До изменения в \*\*Turn\*\* записан проверяемый критерий гипотезы\?/u);
});
test('explicit scoped questions escape Markdown structure and omit single-star actor emphasis',()=>{
  const r=result();r.abilities[0].id='fresh-question';r.abilities[0].label='*Агент* проверяет **Turn** | [условие]?';
  const md=renderComparison([r],{includeBaseline:false});
  assert.ok(md.includes('Агент проверяет **Turn** \\| \\[условие\\]?'));
  assert.ok(!md.includes('*Агент* проверяет'));
  assert.ok(!md.includes('**Turn** | [условие]?'));
});
test('admitted Arc48+49: one 26-row primary table, original 156 cells and all source evidence unchanged',()=>{
  // Historical admitted data is a regression fixture only, never a current audit input.
  // Original reports and provenance are immutable in Git at 3f10180f230b89e7c4c009a0a4e71e5203c38b66.
  const input=(file,expectedJson)=>{
    const bytes=readFileSync(new URL('./fixtures/'+file,import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),expectedJson);
    return JSON.parse(bytes);
  };
  const a=input('historical-arc48.json','d387fc1a32f18dae2a255428071cd2373e4d9e6432d0209f296350f27d678465');
  const b=input('historical-arc49.json','ca8c84a6d2ddeafdd1e39e2d0c45a366cbfd66524987b8d9b46786ad139c250f');
  const md=renderComparison([a,b]);assert.equal(md,renderComparison([b,a]));
  assert.equal(md.split('\n').filter(l=>l.startsWith('| Проверяемая способность')).length,6);
  assert.match(md,/\| Проверяемая способность \| 41 \| 43 \| 47 \| 44 \| 49 \| 48 \|/u);
  const rows=renderedHistoricalRows(md);
  assert.equal(rows.length,26);
  assert.deepEqual(rows.map(rowMarks),baseline.rows.map(r=>r.marks));
  assert.ok(rows.every(l=>l.split(' | ')[0].endsWith('?')&&!/🛠|🔎|👥|👓|🔁|\*[^*]+\*(?!\*)/u.test(l.split(' | ')[0].replace(/\*\*[^*]+\*\*/gu,''))&&!/[✓†]/u.test(l)));
  assert.ok(rows.every(l=>!l.split(' | ')[0].includes(' или ')));
  assert.equal(md.split('\n').filter(l=>/^### (?:🟢|🟡|🔴|○|\?|н\/п|не подд\.) /u.test(l)).length,48);
  for(const r of [a,b])for(const x of r.abilities){
    assert.ok(md.includes('Критерий: '+x.id+'.'));
    for(const e of [...x.artifactEvidence,...x.sessionEvidence,...x.negative,...x.correction])assert.ok(md.includes(e.locator));
  }
  for(const r of [a,b])for(const t of r.toolUsage.tools){
    // Historical canonical fixtures still carry all infrastructure evidence;
    // only the human-readable standalone listing is filtered.
    if(t.name==='pi__subagents__tools__send'){assert.ok(!md.replaceAll('\\_','_').includes('**'+t.name+'** (`'+t.id+'`'));continue;}
    assert.ok(md.includes(t.id));
    for(const e of [...t.identityEvidence,...['mandate','availability','invocation','result','effect'].flatMap(k=>t[k].evidence)])assert.ok(md.includes(e.locator));
  }
});
test('same Arc has one column; same predicate and verdict retain the mark; unknown or unavailable does not recolor history',()=>{
  const exact=result('arc-000048');
  const historical=renderComparison([exact]);assert.equal(rowMarks(renderedHistoricalRows(historical)[0])[5],'🟢');
  for(const change of [r=>r.source.repository='Example/Other',r=>r.abilities[0].actor='reviewer',r=>r.abilities[0].entity='Arc',r=>r.abilities[0].criterion='Другое условие',r=>r.abilities[0].id='episode-label',r=>{r.abilities[0].verdict='unknown';r.abilities[0].artifactEvidence=[];r.abilities[0].sessionEvidence=[];},r=>{r.abilities[0].verdict='unsupported';r.abilities[0].artifactEvidence=[];r.abilities[0].sessionEvidence=[];},r=>{r.abilities[0].verdict='not-applicable';r.abilities[0].artifactEvidence=[];r.abilities[0].sessionEvidence=[];}]){
    const different=result('arc-000048');change(different);
    const md=renderComparison([exact,different.source.repository===exact.source.repository?{...different,source:{...different.source,snapshotSha256:'c'.repeat(64)}}:different]);
    assert.equal(rowMarks(renderedHistoricalRows(md)[0])[5],'🟢');
  }
  assert.throws(()=>renderComparison([exact,exact]),/DUPLICATE_RESULT_IDENTITY/);
});
test('incomplete scoped inputs cannot recolor historical column; new scoped arc conflicts stay unknown',()=>{
  const a=result('arc-000048'),b=result('arc-000048');b.source.snapshotSha256='c'.repeat(64);b.abilities[0].verdict='negative';b.abilities[0].negative=[{locator:'session:123:457',summary:'Условие проверено с обратным исходом.'}];
  const md=renderComparison([b,a]);
  assert.equal(rowMarks(renderedHistoricalRows(md)[0])[5],'🟢');
  assert.doesNotMatch(md,/исторически 🟢\. Свежие ответы:/u);
  assert.equal(renderComparison([a,b]),md);assert.equal(rowMarks(renderedHistoricalRows(md)[0]).length,6);
  a.source.arc=b.source.arc='arc-000051';
  const single=renderComparison([a]),conflict=renderComparison([a,b]);
  assert.match(single,/\| 49 \| 48 \| 51 \|/u);
  assert.equal(rowMarks(renderedHistoricalRows(single)[0])[6],'🟢');
  assert.equal(rowMarks(renderedHistoricalRows(conflict)[0])[6],'?');
  assert.match(conflict,/Арка 51: 2 неполных результатов без единого актуального источника/u);
  assert.match(conflict,/### 🔴/u);assert.match(conflict,/### 🟢/u);
  assert.ok(renderedHistoricalRows(conflict).every(l=>rowMarks(l).length===7));
});
test('persist operation writes immutable JSON and only one comparative report',async()=>{
  const module=await import('./index.mjs');assert.equal(Object.hasOwn(module,'renderProductOverview'),false);
  const dir=mkdtempSync(join(tmpdir(),'semantic-single-map-'));try{
    const r=result('arc-000048');
    const p=persistResult({directory:dir,result:r});assert.deepEqual(Object.keys(p).sort(),['comparisonPath','resultPath']);
    assert.equal(readFileSync(p.comparisonPath,'utf8'),renderComparison([r]));
    assert.deepEqual(readdirSync(dir).filter(x=>x.endsWith('.md')),['comparison.md']);
    const old=readFileSync(p.resultPath);persistResult({directory:dir,result:r});assert.deepEqual(old,readFileSync(p.resultPath));
    const next=result('arc-000051');persistResult({directory:dir,result:next});
    assert.equal(readFileSync(p.comparisonPath,'utf8'),renderComparison([r,next]));
    assert.deepEqual(old,readFileSync(p.resultPath));
  }finally{rmSync(dir,{recursive:true,force:true});}
});

test('current complete independently admitted Arc48 exclusively supplies all 26 cells including partial chronology and unknown, other five untouched',()=>{
  const p=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json',import.meta.url);
  const current=JSON.parse(readFileSync(p));const values={observed:'🟢',partial:'🟡',negative:'🔴',unknown:'?', 'not-observed':'○','not-applicable':'н/п',unsupported:'не подд.'};
  const old=baseline.rows.find(r=>r.id==='capability-12');assert.equal(old.marks[5],'🟢');assert.equal(current.abilities.find(a=>a.id===old.id).verdict,'partial');
  const md=renderComparison([current]);
  assert.deepEqual(legacyRows(md).map(rowMarks),baseline.rows.map(r=>[...r.marks.slice(0,5),values[current.abilities.find(a=>a.id===r.id).verdict]]));
  assert.equal(renderedHistoricalRows(md).length,32);
  for(const a of criterionCatalog.slice(26))assert.deepEqual(rowMarks(namedRow(md,a.id)),Array(6).fill('?'));
  assert.doesNotMatch(md,/исторически 🟢\. Свежие ответы:/u);
  const newer=structuredClone(current);newer.source.snapshotSha256='f'.repeat(64);const changed=newer.abilities.find(a=>a.id===old.id);changed.verdict='unknown';changed.artifactEvidence=[];changed.sessionEvidence=[];changed.reason='Недостаточно данных.';
  const selected=renderComparison([current,newer],{currentSources:[current.source]});assert.equal(rowMarks(namedRow(selected,old.id))[5],'🟡');
  const selectedNew=renderComparison([newer,current],{currentSources:[newer.source]});assert.equal(rowMarks(namedRow(selectedNew,old.id))[5],'?');
  assert.equal(renderComparison([newer,current]),renderComparison([current,newer]));assert.equal(rowMarks(namedRow(renderComparison([newer,current]),old.id))[5],'?');
  assert.throws(()=>renderComparison([current],{currentSources:[newer.source]}),/CURRENT_RESULT_SELECTION_INVALID/);
});

test('current map groups the exact 26 stable rows into six original DDD sections without actor badges',()=>{
  const p=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json',import.meta.url);
  const r=JSON.parse(readFileSync(p));const md=renderComparison([r]);
  const body=md.split('Столбец арки берётся из выбранного актуального результата')[0];const sections=body.split(/\n### [1-6]\. /u).slice(1);
  assert.deepEqual(sections.map(s=>renderedHistoricalRows(s).length),[4,9,4,8,3,4]);
  assert.deepEqual(sections.map(s=>s.split('\n')[0]),[...Map.groupBy(baseline.rows,x=>x.stage.order)].map(([,rows])=>rows[0].stage.title));
  assert.ok(sections.every(s=>s.includes('| Проверяемая способность | 41 | 43 | 47 | 44 | 49 | 48 |')));
  assert.match(sections[1],/\*\*Guide\*\* \/ \*\*Sensor\*\*/u);assert.match(sections[1],/\*\*Skill\*\*/u);assert.match(sections[3],/\*\*Run\*\*/u);assert.match(sections[5],/\*\*Arc\*\*[^\n]*\*\*Vision\*\*/u);
  assert.doesNotMatch(body,/\*Исполнитель\*|\*Проверяющий\*|🛠 \*/u);
});


test('new real semantic predicates and named tool facts are first-class rows, only current assessed sources provide values',()=>{
  const p=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json',import.meta.url);
  const current=JSON.parse(readFileSync(p));
  const newCriterion=criterionCatalog.find(r=>r.id==='sensor-native-run-measurement');
  const v={...newCriterion,label:'Выбранный Sensor даёт наблюдение Run?',verdict:'observed',reason:'Synthetic isolated measurement.',artifactEvidence:[],sessionEvidence:[{locator:'session:123:456',summary:'Synthetic exact source.'}],negative:[],correction:[]};
  current.abilities.push(v,{...v,id:'notice-draft-keeps-required-form',criterion:'Сохранить требуемую форму черновика notice-draft.',label:'**Guide** notice-draft сохраняет требуемую форму?',entity:'Guide',stage:criterionCatalog.find(x=>x.id==='repeated-work-guide-fit').stage});
  const md=renderComparison([current]);
  assert.deepEqual(rowMarks(namedRow(md,newCriterion.id)),['?','?','?','?','?','🟢']);
  assert.match(md,/\| \*\*Guide\*\* notice-draft сохраняет требуемую форму\? \| \? \| \? \| \? \| \? \| \? \| 🟢 \|/u);
  const named=md.split('\n').filter(l=>l.startsWith('| ')&&l.includes('](#tool-'));assert.ok(named.length>10&&named.length<current.toolUsage.tools.length);
  assert.ok(named.every(l=>l.includes('| ? | ? | ? | ? | ? |')&&l.endsWith(' |')&&l.includes('? |')));
  assert.ok(named.some(l=>l.includes('Агент реально вызвал **Guide** repeated-work-guide?')));
  assert.ok(named.some(l=>l.includes('После ответа **Guide** repeated-work-guide подтверждено конкретное последующее действие?')));
  assert.ok(named.some(l=>l.includes('**Sensor** comparison-sheet-check')));
  assert.ok(!named.some(l=>l.includes('**Gate**')||l.includes('comparison sensors')));
  assert.ok(named.every(l=>{const anchor=/#(tool-[a-f0-9]{20})/u.exec(l)?.[1];return anchor&&md.includes('#### '+anchor)&&!l.includes('мандат:');}));
  assert.equal(md.split('\n').filter(l=>l.startsWith('| Проверяемая способность')).length,6);
});


test('named next-action question survives across selected sources, unknown effect stays unknown',()=>{
 const p=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json',import.meta.url),a=JSON.parse(readFileSync(p)),b=structuredClone(a);
 b.source.arc='arc-000049';b.source.snapshotSha256='e'.repeat(64);
 for(const t of b.toolUsage.tools.filter(x=>x.id==='repeated-work-guide'))t.effect={state:'unknown',evidence:[]};
 const md=renderComparison([b,a]);assert.equal(md,renderComparison([a,b]));
 const row=md.split('\n').find(l=>l.startsWith('| После ответа **Guide** repeated-work-guide подтверждено'));assert.ok(row);
 assert.match(row,/\| \[\?\]\(#tool-[a-f0-9]{20}\) \| \[🟢\]\(#tool-[a-f0-9]{20}\) \|$/u);
});


test('infrastructure is preserved in canonical JSON and criterion evidence, not standalone report blocks or named rows',()=>{
 const a=result();a.toolUsage=toolInventory();const ev={locator:'session:123:789',summary:'Независимый получатель ответил после передачи Run.'};a.abilities[0].sessionEvidence.push(ev);
 const make=(id,name,kind='Tool')=>({...structuredClone(a.toolUsage.tools[0]),id,name,kind,descriptor:'Source linked identity.',identityEvidence:[ev],mandate:{state:'unknown',evidence:[]},availability:{state:'unknown',evidence:[]},invocation:{state:'invoked',evidence:[ev]},result:{state:'ok',evidence:[ev]}});
 a.toolUsage.tools.push(make('codemode','codemode'),make('codemode-send','pi__subagents__tools__send'),make('pi__subagents__tools__spawn','pi__subagents__tools__spawn'),make('codemode-spawn-send','pi__subagents__tools__spawn / pi__subagents__tools__send'),make('product-codemode-sensor','product-codemode-sensor','Sensor'));
 const before=validateResult(a),md=renderComparison([a]);assert.deepEqual(validateResult(a),before);assert.equal(before.toolUsage.tools.length,6);assert.doesNotMatch(md.replaceAll('\\_','_'),/^- \*\*(?:codemode|pi__subagents__tools__)/mu);assert.doesNotMatch(md.replaceAll('\\_','_'),/вызвал \*\*Tool\*\* pi__subagents__tools__/u);assert.match(md,/Независимый получатель ответил после передачи Run/);assert.match(md,/session:123:789/);assert.match(md,/product-codemode-sensor/);assert.match(md,/Отрицательный сигнал/);assert.doesNotMatch(md,/Последующее действие: Неизвестно/);
});


test('integrity counts honest catalog coverage, all changed historical cells and hidden Pi transport locators',()=>{
 const p=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json',import.meta.url);
 const r=JSON.parse(readFileSync(p));
 const summary=reportIntegrity([r],{currentSources:[r.source]});
 assert.equal(Object.isFrozen(summary),true);assert.equal(Object.isFrozen(summary.arcs[0].transport),true);
 assert.deepEqual(reportIntegrity([r]),summary);assert.equal(summary.arcs.length,1);
 const [arc]=summary.arcs;assert.equal(arc.arc,'arc-000048');assert.equal(arc.assessedCount,26);assert.equal(arc.total,32);
 assert.deepEqual(arc.unassessed,['native-tool-availability','repeated-work-guide-fit','sensor-criterion-discrimination','sensor-native-run-measurement','disabled-tool-interface-denial','historical-run-reverification']);
 assert.deepEqual([...arc.changed].sort((x,y)=>x.id.localeCompare(y.id)),[
  {id:'capability-11',before:'🟢',after:'🟡'},{id:'capability-12',before:'🟢',after:'🟡'},
  {id:'capability-18',before:'🟢',after:'🟡'},{id:'capability-19',before:'🟢',after:'🟡'},
  {id:'capability-20',before:'🔴',after:'?'},{id:'capability-21',before:'🔴',after:'?'},
  {id:'capability-23',before:'○',after:'?'},{id:'capability-24',before:'🟡',after:'○'}]);
 assert.equal(arc.changed.length,8);
 assert.deepEqual(arc.transport,{records:21,locators:81,notVisible:54});
 const md=renderComparison([r],{currentSources:[r.source]});
 assert.match(md,/охват каталога — 26\/32; неполный охват, не оценено \(6\): `native-tool-availability`, `repeated-work-guide-fit`, `sensor-criterion-discrimination`, `sensor-native-run-measurement`, `disabled-tool-interface-denial`, `historical-run-reverification`/u);
 assert.match(md,/## Изменения относительно исторической колонки/u);
 for(const c of arc.changed)assert.ok(md.includes(c.id+': '+c.before+' → '+c.after));
 assert.match(md,/записей — 21, уникальных адресов — 81, из них вне видимых критериев и показанных записей — 54/u);
 assert.doesNotMatch(md,/полным новым аудитом|относящиеся к передаче Run/u);
});

test('synthetic 32/32 control has no false coverage warning and incomplete 26/32 warns explicitly with no false deltas',()=>{
 const reverse={'🟢':'observed','🟡':'partial','🔴':'negative','○':'not-observed'};
 const make=(arc,includeNew)=>{
  const column=baseline.order.indexOf(48);
  return {schemaVersion:1,source:{repository:'VanDalkvist/arc-loop',arc,revision:'a'.repeat(40),snapshotSha256:'c'.repeat(64)},limitations:['Синтетический контрольный пример без сессий.'],abilities:criterionCatalog.filter(row=>includeNew||baseline.rows.some(b=>b.id===row.id)).map(row=>{
   const base=baseline.rows.find(b=>b.id===row.id&&b.criterion===row.criterion&&b.actor===row.actor&&b.entity===row.entity);
   const question=questionView.rows.find(q=>q.id===row.id&&q.criterion===row.criterion&&q.actor===row.actor&&q.entity===row.entity).question;
   const verdict=base?reverse[base.marks[column]]:'unknown';
   const locator='git:VanDalkvist/arc-loop@'+'a'.repeat(40)+':.arc-loop/arcs/'+arc+'/arc.json#/goal';
   const evidence=verdict==='unknown'?[]:[{locator,summary:'Синтетическое свидетельство контрольного примера.'}];
   return {id:row.id,criterion:row.criterion,label:question,stage:row.stage,actor:row.actor,entity:row.entity,verdict,reason:'Синтетический контрольный результат.',artifactEvidence:evidence,sessionEvidence:[],negative:verdict==='negative'?[{locator,summary:'Синтетическое отрицательное наблюдение.'}]:[],correction:[]};
  })};
 };
 const full=make('arc-000048',true);
 const fullSummary=reportIntegrity([full]);assert.deepEqual(fullSummary,{arcs:[{arc:'arc-000048',assessedCount:32,total:32,unassessed:[],changed:[],transport:{records:0,locators:0,notVisible:0}}]});
 const fullMd=renderComparison([full]);
 assert.match(fullMd,/охват каталога — 32\/32; все критерии каталога оценены/u);assert.doesNotMatch(fullMd,/не оценено|неполный охват/u);
 assert.match(fullMd,/изменений относительно исторической колонки нет/u);assert.doesNotMatch(fullMd,/Системные вызовы Pi/u);
 const partial=make('arc-000048',false);
 const partialSummary=reportIntegrity([partial]);assert.equal(partialSummary.arcs[0].assessedCount,26);assert.equal(partialSummary.arcs[0].unassessed.length,6);assert.deepEqual(partialSummary.arcs[0].changed,[]);
 const partialMd=renderComparison([partial]);
 assert.match(partialMd,/охват каталога — 26\/32; неполный охват, не оценено \(6\):/u);assert.match(partialMd,/изменений относительно исторической колонки нет/u);
 const one=structuredClone(partial);one.abilities.find(a=>a.id==='capability-11').verdict='partial';
 const oneMd=renderComparison([one]);assert.deepEqual(reportIntegrity([one]).arcs[0].changed,[{id:'capability-11',before:'🟢',after:'🟡'}]);assert.match(oneMd,/capability-11: 🟢 → 🟡/u);
});

test('current accepted Arc48 report is the deterministic presentation of byte-identical admitted JSON',()=>{
 const base=new URL('../../docs/research/2026-12-29/session-audit-real-flow-review/',import.meta.url),file=new URL('result-220b85b8e9ba7b68037f9e8b895aaaa741b4065cc3e6b4243e9a8ce6b4c5fd0e.json',base),bytes=readFileSync(file),r=JSON.parse(bytes);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'0b4d3b9c7f37f321a787e07f393ebd3dee94c78a3d68645f02e30fd045a8aaeb');
 const md=renderComparison([r],{currentSources:[r.source]});assert.equal(md,readFileSync(new URL('comparison.md',base),'utf8'));assert.equal(r.toolUsage.tools.length,94);
 assert.doesNotMatch(md.replaceAll('\\_','_'),/^- \*\*(?:codemode|pi__subagents__tools__)/mu);
 for(const a of r.abilities)for(const e of [...a.artifactEvidence,...a.sessionEvidence,...a.negative,...a.correction])assert.ok(md.includes(e.locator));
 assert.equal(md.split('\n').filter(l=>l.startsWith('| ')&&!l.includes('Проверяемая способность')).length,54);
});
