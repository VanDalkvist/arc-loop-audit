// Final, admitted semantic audit conclusions only. No raw session or artifact reader.
import { Schema } from 'effect';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync, renameSync, linkSync, rmSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import baseline from './baseline.json' with { type: 'json' };
import dictionaryJson from './domain-map.json' with { type: 'json' };
import questionView from './question-view.json' with { type: 'json' };
import { semanticResultV1Schema, domainMapV1Schema } from './schema-v1.mjs';
export { semanticResultV1Schema, domainMapV1Schema, semanticResultV1JsonSchema, domainMapV1JsonSchema } from './schema-v1.mjs';
const dictionary=Schema.decodeUnknownSync(domainMapV1Schema,{onExcessProperty:'error'})(dictionaryJson);

const compare=(a,b)=>a<b?-1:a>b?1:0;
const sha256=s=>createHash('sha256').update(s).digest('hex');
const canonical=v=>Array.isArray(v)?v.map(canonical):v!==null&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort(compare).map(k=>[k,canonical(v[k])])):v;
const json=v=>JSON.stringify(canonical(v),null,2)+'\n';
const invalid=()=>new Error('INVALID_SEMANTIC_RESULT');
// Closed shape rejects raw fields. Original human-written conclusions are expected; the
// boundary screens common secret/local-path markers, not semantic transcript detection.
function safeProse(s){
  return s.trim()===s&&s.length>0&&!/[\x00-\x1f\x7f<>\\]|(?:^|\s)(?:\/|~\/)\S|(?:\/|\b)(?:Users|home|workspace|tmp)\/[\w.-]+\/|[A-Za-z]:\\|https?:\/\/|(?:gh[pousr]_|github_pat_|sk[-_](?:live|proj|test|ant)|xox[baprs]-|AKIA)[A-Za-z0-9_-]+|Bearer\s+\S+|(?:password|secret|token|api[-_ ]?key)\s*[:=]|CANARY_[A-Z0-9_]{4,}|%[0-9a-f]{2}/iu.test(s);
}
function locatorType(s){
  if(/(?:gh[pousr]_|github_pat_|sk[-_](?:live|proj|test|ant)|xox[baprs]-|AKIA)[A-Za-z0-9_-]+|CANARY_[A-Z0-9_]{4,}/iu.test(s))return null;
  if(/^session:[A-Za-z0-9][A-Za-z0-9._-]{0,127}:[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/u.test(s))return 'session';
  const m=/^git:([A-Za-z0-9][A-Za-z0-9._-]{0,99}\/[A-Za-z0-9][A-Za-z0-9._-]{0,99})@([a-f0-9]{40}):([A-Za-z0-9._/-]+)#(L[1-9]\d*(?:-L[1-9]\d*)?|\/[A-Za-z0-9._~/-]*)$/u.exec(s);
  if(!m||m[3].startsWith('/')||m[3].split('/').some(p=>!p||p==='.'||p==='..')||/(?:^|\/)(?:\.env(?:\.|$)|\.git\/|node_modules\/|private\/)|\.(?:sqlite3?|db|wal|shm|pem|key)$/iu.test(m[3]))return null;
  return 'artifact';
}
function sortEvidence(a){return [...a].sort((a,b)=>compare(json(a),json(b)));}
const usageFields=['mandate','availability','invocation','result','effect'];
const safeEvidence=entries=>entries.every(e=>safeProse(e.summary)&&locatorType(e.locator));
function validateUsage(usage){
  if(!safeProse(usage.scope)||!safeEvidence(usage.scopeEvidence??[])||(usage.completeness==='complete'&&!(usage.scopeEvidence?.length)))throw invalid();
  for(const t of usage.tools){
    if(![t.id,t.name,t.actor,...(t.release?[t.release]:[]),...(t.descriptor?[t.descriptor]:[])].every(safeProse)||!t.identityEvidence.length||!safeEvidence(t.identityEvidence))throw invalid();
    for(const key of usageFields){const stage=t[key];if(!safeEvidence(stage.evidence)||(stage.state!=='unknown'&&!stage.evidence.length))throw invalid();}
    if(t.invocation.state!=='invoked'&&(t.result.state!=='unknown'||['verified','unnecessary-duplicate'].includes(t.effect.state)))throw invalid();
  }
  const tools=usage.tools.map(t=>({...t,identityEvidence:sortEvidence(t.identityEvidence),...Object.fromEntries(usageFields.map(k=>[k,{...t[k],evidence:sortEvidence(t[k].evidence)}]))})).sort((a,b)=>compare(a.id,b.id)||compare(a.actor,b.actor)||compare(json(a),json(b)));
  if(new Set(tools.map(json)).size!==tools.length)throw invalid();
  return {...usage,...(usage.scopeEvidence?{scopeEvidence:sortEvidence(usage.scopeEvidence)}:{}),tools};
}

export function validateResult(value){
  let r;try{r=Schema.decodeUnknownSync(semanticResultV1Schema,{onExcessProperty:'error'})(value);}catch{throw invalid();}
  if(r.abilities.length===0||new Set(r.abilities.map(a=>a.id)).size!==r.abilities.length||!r.limitations.every(safeProse))throw invalid();
  for(const [kind,defs] of Object.entries(r.domainDefinitions??{})){
    if(new Set(defs.map(d=>d.id)).size!==defs.length||defs.some(d=>Object.hasOwn(dictionary[kind],d.id)||![d.label,d.definition,...(d.icon?[d.icon]:[])].every(safeProse)||!locatorType(d.source)||!r.abilities.some(a=>(kind==='actors'?a.actor:a.entity)===d.id)))throw invalid();
  }
  for(const a of r.abilities){
    if(![a.label,a.criterion,a.stage,a.actor,a.entity,a.reason].every(safeProse))throw invalid();
    for(const [entries,kind] of [[a.artifactEvidence,'artifact'],[a.sessionEvidence,'session'],[a.negative,null],[a.correction,null]]){
      if(entries.some(e=>!safeProse(e.summary)||!locatorType(e.locator)||(kind&&locatorType(e.locator)!==kind)))throw invalid();
    }
    if(['observed','partial','negative','not-observed'].includes(a.verdict)&&a.artifactEvidence.length+a.sessionEvidence.length===0)throw invalid();
    if(a.verdict==='negative'&&a.negative.length===0)throw invalid();
  }
  return canonical({...r,...(r.toolUsage?{toolUsage:validateUsage(r.toolUsage)}:{}),...(r.domainDefinitions?{domainDefinitions:Object.fromEntries(Object.entries(r.domainDefinitions).map(([k,v])=>[k,[...v].sort((a,b)=>compare(a.id,b.id))]))}:{}),abilities:[...r.abilities].sort((a,b)=>compare(a.id,b.id)).map(a=>({...a,artifactEvidence:sortEvidence(a.artifactEvidence),sessionEvidence:sortEvidence(a.sessionEvidence),negative:sortEvidence(a.negative),correction:sortEvidence(a.correction)})),limitations:[...r.limitations].sort(compare)});
}
const historicalUrl=(line)=>`https://github.com/${baseline.reportRepository}/blob/${baseline.reportRevision}/${baseline.reportPath}#L${line}`;
const legacyVerdict={'🟢':'observed','🟡':'partial','🔴':'negative','○':'historical-not-observed-or-not-applicable','?':'unknown'};
const arc=n=>'arc-'+String(n).padStart(6,'0');
const freeze=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o);}return o;};
// The bundled dictionary must follow source-locator and plain-language safety rules too.
for(const entry of [...Object.values(dictionary.actors),...Object.values(dictionary.entities)])if(!locatorType(entry.source)||![entry.label,entry.definition,...(entry.icon?[entry.icon]:[])].every(safeProse))throw invalid();
export const domainMap=freeze(dictionary);
const mapped=(kind,id)=>Object.hasOwn(domainMap[kind],id)?domainMap[kind][id]:null;
const comparable=a=>!!mapped('actors',a.actor)&&a.actor!=='unknown'&&!!mapped('entities',a.entity)&&a.entity!=='unknown';
// Old cells explicitly carry inherited evidence; no invented snapshot SHA or split into
// artifact/session observations when the reviewed report did not establish that split.
export const baselineResults=freeze(baseline.order.map((n,col)=>({schemaVersion:1,source:{repository:baseline.repository,arc:arc(n),revision:baseline.revision,snapshotSha256:null,kind:'historical-reviewed-report',reportRevision:baseline.reportRevision},abilities:baseline.rows.map(r=>({id:r.id,criterion:r.criterion,label:r.label,stage:r.stage.title,actor:r.actor,entity:r.entity,verdict:legacyVerdict[r.marks[col]],historicalMark:r.marks[col],reason:'Основания исходного критерия в проверенном отчёте; повторного измерения нет.',artifactEvidence:[],sessionEvidence:[],negative:[],correction:[],historicalEvidence:{matrix:historicalUrl(r.matrixLine),criterion:historicalUrl(r.criterionLine),basis:historicalUrl(r.evidenceLine)}})),limitations:['Исторические Git-отчёты, без новой сессии SQLite.','Знак ○ объединяет ненаблюдаемое и неприменимое; разделять задним числом нельзя.']})));
const identity=r=>sha256(json(r.source));
const same=(a,b)=>comparable(a)&&comparable(b)&&a.id===b.id&&a.criterion===b.criterion&&a.actor===b.actor&&a.entity===b.entity;
const marks={observed:'🟢',partial:'🟡',negative:'🔴','not-observed':'○',unknown:'?','not-applicable':'н/п',unsupported:'не подд.'};
const escape=s=>s.replace(/[\\|*_`\[\]<>]/gu,'\\$&');
const resolved=(kind,id,defs)=>mapped(kind,id)??defs?.[kind]?.find(d=>d.id===id);
// The reviewed labels correspond to the existing stable predicates only.
// Questions are presentation; the exact role/entity remain comparison identity.
const questionKey=(repository,a)=>JSON.stringify([repository,a.id,a.criterion,a.actor,a.entity]);
const isQuestion=s=>s.endsWith('?');
const questions=new Map(questionView.rows.map(a=>[questionKey(questionView.repository,a),a.question]));
const stages=new Map(baseline.rows.map(r=>[r.stage.order,r.stage]));
const historicalKeys=new Set(baseline.rows.map(r=>questionKey(baseline.repository,r)));
const addedRubric=questionView.rows.filter(r=>!historicalKeys.has(questionKey(baseline.repository,r))).map(r=>({...r,stage:stages.get(r.stageOrder)}));
if(questions.size!==questionView.rows.length||new Set(questionView.rows.map(r=>r.id)).size!==questionView.rows.length||
  baseline.rows.some(r=>!questions.has(questionKey(baseline.repository,r)))||
  addedRubric.some(r=>!r.stage||!comparable(r)||!safeProse(r.criterion))||
  ![...questions.values()].every(s=>safeProse(s)&&isQuestion(s)))throw invalid();
const catalogRows=[...baseline.rows,...addedRubric];
// Blind audit rubric: historic identities plus concrete new product predicates,
// never previous marks, reasons, source examples or expected answers.
export const criterionCatalog=freeze(catalogRows.map(({id,criterion,stage,actor,entity})=>({id,criterion,stage:stage.title,actor,entity})));
// Only simple bold domain terms survive; escape other Markdown syntax.
// Single-star emphasis is not a visible actor badge.
function questionMarkup(s){
  const parts=[];let end=0;
  for(const m of s.matchAll(/\*\*([^*|]+)\*\*|\*([^*|]+)\*/gu)){
    parts.push(escape(s.slice(end,m.index)),m[1]!==undefined?'**'+escape(m[1])+'**':escape(m[2]));
    end=m.index+m[0].length;
  }
  parts.push(escape(s.slice(end)));return parts.join('');
}
function display(a,repository){
  const q=questions.get(questionKey(repository,a))??(isQuestion(a.label)?a.label:isQuestion(a.criterion)?a.criterion:null);
  return q===null?'Критерий требует формулировки вопросом: '+escape(a.criterion):questionMarkup(q);
}
const usageLabels={mandate:'Мандат',availability:'Доступность',invocation:'Вызов',result:'Ответ/сигнал',effect:'Последующее действие / результат получателя'};
const usageStates={directed:'По поручению','self-selected':'Самостоятельный выбор',listed:'Перечислен',configured:'Настроен',available:'Доступен',discovered:'Обнаружен',unavailable:'Недоступен',invoked:'Вызван','not-invoked':'Не наблюдался вызов',signal:'Сигнал получен',ok:'Ответ получен',negative:'Отрицательный сигнал / отказ',verified:'Подтверждено','not-verified':'Не подтверждено',ignored:'Проигнорировано','unnecessary-duplicate':'Ненужный повтор доказан',unknown:'Неизвестно'};
const evidenceText=entries=>entries.map(e=>`${escape(e.summary)} (\`${e.locator}\`)`).join('; ');
// A named role can be promoted only if the admitted identity is exact, not
// an umbrella of several Sensors or a slash-joined CLI transcript. Normalize
// an arc check prefix only when the exact registered name is present.
// Infrastructure transport remains in canonical records and recipient/Run
// predicate evidence, but is not a displayed product tool. Narrow identity
// filter: do not hide arbitrary names or actual product Guide/Sensor/Gate.
const systemTool=t=>['Tool','external-command','unknown'].includes(t.kind)&&(t.id==='codemode'||/^codemode-(?:spawn|send|spawn-send)$/u.test(t.id)||t.name==='codemode'||t.name.split(' / ').every(name=>/^pi__subagents__tools__[a-z][a-z0-9_]*$/u.test(name)));
function namedTool(t){
  if(systemTool(t))return null;
  if(['Guide','Sensor','Gate'].includes(t.kind)){
    const exact=t.name===t.id||((t.name.startsWith('arc-loop arc check / ')||t.name.startsWith('arc check / '))&&t.name.split(' / ').at(-1)===t.id);
    if(exact)return {key:JSON.stringify([t.kind,t.id]),name:t.id,kind:t.kind,stage:2};
  }
  if(t.kind==='Tool'&&/^arc-loop [a-z][a-z-]*(?: [a-z][a-z-]*)?$/u.test(t.name)){
    const stage=t.name==='arc-loop prepare'||t.name==='arc-loop arc create'||t.name==='arc-loop arc plan'?1:t.name.startsWith('arc-loop tools ')?2:t.name.startsWith('arc-loop arc ')?4:t.name.startsWith('arc-loop memory ')?5:t.name.startsWith('arc-loop vision ')?6:null;
    if(stage)return {key:JSON.stringify(['Tool',t.name]),name:t.name,kind:'Tool',stage};
  }
  // A product-owned callable with its own source-backed descriptor can be
  // named; generic codemode/shell wrappers or composite labels remain detail.
  if(t.kind==='Tool'&&t.id===t.name&&t.descriptor)return {key:JSON.stringify(['Tool',t.id]),name:t.id,kind:'Tool',stage:2};
  return null;
}
const namedAnchor=(r,key)=>'tool-'+sha256(identity(r)+key).slice(0,20);
function renderToolUsage(lines,r,transport){
  lines.push('','**Использование инструментов**','');
  const u=r.toolUsage;if(!u){lines.push('Сведения об использовании инструментов не сохранены; отсутствие данных не означает отсутствия вызовов.');return;}
  const scope=escape(u.scope);lines.push(`Область: ${scope}${scope.endsWith('.')?'':'.'} Покрытие: ${{partial:'частичное',complete:'полное в указанной области',unknown:'неизвестно'}[u.completeness]}.`);
  if(u.scopeEvidence?.length)lines.push(`- Основания покрытия: ${evidenceText(u.scopeEvidence)}`);
  const shown=u.tools.filter(t=>!systemTool(t));
  if(transport.records>0)lines.push('Системные вызовы Pi скрыты из этого списка и сохранены в исходном JSON: записей — '+transport.records+', уникальных адресов — '+transport.locators+', из них вне видимых критериев и показанных записей — '+transport.notVisible+'.');
  if(!shown.length)lines.push('Предметных записей для показа нет; интерпретировать только в границах указанного покрытия.');
  else lines.push('Поля без установленного состояния и свидетельства опущены; они остаются неизвестными в JSON.');
  const groups=Map.groupBy(shown,t=>namedTool(t)?.key??null);
  for(const [k,records] of groups){
    if(k)lines.push('',`#### ${namedAnchor(r,k)}`,'');
    for(const t of records){
      const actor=escape(resolved('actors',t.actor,r.domainDefinitions)?.label??t.actor);
      lines.push('',`- **${escape(t.name)}** (\`${escape(t.id)}\`, ${escape(t.kind)}) · ${actor}${t.release?' · релиз '+escape(t.release):''}${t.descriptor?' · '+escape(t.descriptor):''}`);
      const stages=usageFields.filter(field=>t[field].state!=='unknown'||t[field].evidence.length);
      const stageRefs=new Set(stages.flatMap(field=>t[field].evidence.map(e=>json(e))));
      const identityOnly=t.identityEvidence.filter(e=>!stageRefs.has(json(e)));
      if(identityOnly.length)lines.push(`  - Идентичность: ${evidenceText(identityOnly)}`);
      for(const field of stages)lines.push(`  - ${usageLabels[field]}: ${usageStates[t[field].state]}${t[field].evidence.length?' — '+evidenceText(t[field].evidence):''}`);
    }
  }
}
// Existential, independently evidenced observations only. A negative tool
// response can still be a successful invocation. Do not infer use or impact
// from availability or wrapper status, nor universal benefit from one effect.
function namedToolMark(records,mode,completeness){
  if(!records?.length)return '?';
  if(mode==='invocation'){
    if(records.some(t=>t.invocation.state==='invoked'))return '🟢';
    if(completeness==='complete'&&records.every(t=>t.invocation.state==='not-invoked'))return '○';
    return '?';
  }
  if(records.some(t=>t.effect.state==='verified'))return '🟢';
  if(completeness==='complete'&&records.every(t=>t.effect.state==='ignored'))return '🔴';
  return '?';
}
function freshOrder(a,b){return compare(a.source.repository,b.source.repository)||compare(a.source.arc,b.source.arc)||compare(a.source.revision,b.source.revision)||compare(a.source.snapshotSha256,b.source.snapshotSha256)||compare(a.source.evidenceScope??'',b.source.evidenceScope??'');}
// One current result covering the 26 baseline predicates per Arc. The inherited
// matrix is only a fallback for Arcs without such a result; it is not fresh evidence.
const completeRubric=r=>baseline.rows.every(a=>r.abilities.some(x=>same(x,a)));
function selectCurrent(fresh,currentSources){
  if(!Array.isArray(currentSources))throw new Error('CURRENT_RESULT_SELECTION_INVALID');
  const own=fresh.filter(r=>r.source.repository===baseline.repository);
  const complete=own.filter(completeRubric),selected=new Map();
  for(const source of currentSources){
    const r=complete.find(r=>json(r.source)===json(source));
    if(!r||selected.has(r.source.arc))throw new Error('CURRENT_RESULT_SELECTION_INVALID');
    selected.set(r.source.arc,r);
  }
  const completeByArc=Map.groupBy(complete,r=>r.source.arc);
  for(const [id,pool] of completeByArc)if(pool.length===1&&!selected.has(id))selected.set(id,pool[0]);
  return {own,complete,completeByArc,selected};
}
const visibleEvidence=entries=>(entries??[]).flatMap(e=>[e.summary,e.locator]);
// Everything the standalone report may show outside the hidden Pi transport
// records; used only to count which hidden locators are not visible at all.
function visibleReportText(fresh){
  const parts=[];
  for(const r of fresh){
    parts.push(r.source.repository,r.source.arc,r.source.revision,r.source.snapshotSha256);
    for(const a of r.abilities){
      parts.push(a.id,a.criterion,a.label,a.stage,a.actor,a.entity,a.reason);
      for(const entries of [a.artifactEvidence,a.sessionEvidence,a.negative,a.correction])parts.push(...visibleEvidence(entries));
    }
    if(r.toolUsage){
      const u=r.toolUsage;parts.push(u.scope,...visibleEvidence(u.scopeEvidence));
      for(const t of u.tools){
        if(systemTool(t))continue;
        parts.push(t.id,t.name,t.kind,t.actor,t.release??'',t.descriptor??'',...visibleEvidence(t.identityEvidence));
        for(const field of usageFields){const stage=t[field];parts.push(stage.state,...visibleEvidence(stage.evidence));}
      }
    }
    if(r.domainDefinitions)for(const defs of Object.values(r.domainDefinitions))for(const d of defs)parts.push(d.id,d.label,d.definition,d.source);
    parts.push(...r.limitations);
  }
  for(const entry of [...Object.values(domainMap.actors),...Object.values(domainMap.entities)])parts.push(entry.label,entry.definition,entry.source);
  for(const row of questionView.rows)parts.push(row.question);
  return parts.filter(s=>typeof s==='string').join('\n');
}
function transportSummary(result,visibleText){
  const hidden=(result.toolUsage?.tools??[]).filter(systemTool),locators=new Set();
  for(const t of hidden)for(const e of [...t.identityEvidence,...usageFields.flatMap(field=>t[field].evidence)])locators.add(e.locator);
  const unique=[...locators].sort(compare);
  return {records:hidden.length,locators:unique.length,notVisible:unique.filter(l=>!visibleText.includes(l)).length};
}
const coverageSummary=result=>{
  const unassessed=catalogRows.filter(a=>!result.abilities.some(x=>same(x,a))).map(a=>a.id);
  return {assessedCount:catalogRows.length-unassessed.length,total:catalogRows.length,unassessed};
};
function changesSummary(result){
  const column=baseline.order.indexOf(Number(result.source.arc.slice(-6)));
  if(column<0)return [];
  const changed=[];
  for(const row of baseline.rows){
    const found=result.abilities.find(x=>same(x,row));
    if(!found)continue;
    const before=row.marks[column],after=marks[found.verdict];
    if(before!==after)changed.push({id:row.id,before,after});
  }
  return changed;
}
function buildIntegrity(fresh,selected,visibleText=visibleReportText(fresh)){
  const arcs=[...selected.values()].sort((a,b)=>compare(a.source.arc,b.source.arc)||compare(identity(a),identity(b))).map(r=>({arc:r.source.arc,...coverageSummary(r),changed:changesSummary(r),transport:transportSummary(r,visibleText)}));
  return {arcs};
}
// Deterministic trust summary for the selected current results: catalog coverage,
// changed historical cells and exact hidden transport accounting.
export function reportIntegrity(results,{currentSources=[]}={}){
  if(!Array.isArray(results))throw invalid();
  const fresh=results.map(validateResult).sort(freshOrder);
  if(new Set(fresh.map(identity)).size!==fresh.length)throw new Error('DUPLICATE_RESULT_IDENTITY');
  const {selected}=selectCurrent(fresh,currentSources);
  return freeze(buildIntegrity(fresh,selected));
}
export function renderComparison(results,{includeBaseline=true,currentSources=[]}={}){
  if(!Array.isArray(results))throw invalid();
  const fresh=results.map(validateResult).sort(freshOrder);
  if(new Set(fresh.map(identity)).size!==fresh.length)throw new Error('DUPLICATE_RESULT_IDENTITY');
  const {own,completeByArc,selected}=selectCurrent(fresh,currentSources);
  const integrity=reportIntegrity(fresh,{currentSources});
  const visibleText=visibleReportText(fresh);
  const integrityByArc=new Map(integrity.arcs.map(entry=>[entry.arc,entry]));
  const selectedIdentities=new Set([...selected.values()].map(identity));
  const detailed=fresh.filter(r=>selectedIdentities.has(identity(r))||r.source.repository!==baseline.repository);
  const excluded=fresh.filter(r=>r.source.repository===baseline.repository&&!selectedIdentities.has(identity(r)));
  const scopeSuffix=r=>r.source.evidenceScope?'; область доказательств: '+r.source.evidenceScope:'';
  const lines=[
    '# Сравнительная карта возможностей Arc Loop','',
    '🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.',
    '',
  ];
  const substantive=new Set(['observed','partial','negative']);
  const conflicts=[];
  const arcNumbers=items=>[...new Set(items.map(r=>Number(r.source.arc.slice(-6))))];
  const header=order=>lines.push('| Проверяемая способность'+order.map(n=>' | '+n).join('')+' |','|---'+order.map(()=> '|---').join('')+'|');
  const freshMatches=(pool,n,a,scope)=>pool.filter(r=>r.source.arc===arc(n)&&(!scope||identity(r)===scope)).flatMap(r=>r.abilities.filter(x=>scope?(x.id===a.id&&x.criterion===a.criterion&&x.actor===a.actor&&x.entity===a.entity):same(x,a)).map(x=>({a:x,r})));
  const note=(repository,n,a,observations)=>{
    const answers=observations.map(({a,r})=>marks[a.verdict]+' (ревизия '+r.source.revision+', снимок '+r.source.snapshotSha256+')');
    conflicts.push('- '+repository+', арка '+n+', '+escape(a.id)+': '+'Свежие ответы: '+answers.join('; ')+'. В таблице — ?; основания сохранены ниже.');
  };
  function cell(repository,n,a,pool,{scope}={}){
    const matches=freshMatches(pool,n,a,scope);
    const measured=matches.filter(({a})=>substantive.has(a.verdict));
    const actual=[...new Set(measured.map(({a})=>marks[a.verdict]))];
    if(actual.length>1){note(repository,n,a,measured);return '?';}
    if(actual.length===1)return actual[0];
    const other=[...new Set(matches.filter(({a})=>a.verdict!=='unknown').map(({a})=>marks[a.verdict]))];
    if(other.length===1)return other[0];
    if(other.length>1)return '?';
    if(pool.some(r=>r.source.arc===arc(n)&&r.abilities.some(x=>x.id===a.id)))return '—';
    return '?';
  }
  // One sectional product map combines stable predicates, newly admitted semantic
  // capabilities, and exact named tool observation stages (not composite scores).
  if(includeBaseline&&(!fresh.length||own.length)){
    const order=[...new Set([...baseline.order,...arcNumbers(own)])];
    // A selected complete audit can contribute additional semantic capabilities,
    // not just the old matrix. New exact predicates never inherit old marks.
    const primary=[...baseline.rows];
    if(selected.size)primary.push(...addedRubric);
    const known=new Set(catalogRows.map(r=>questionKey(baseline.repository,r)));
    const byId=new Set(catalogRows.map(r=>r.id));
    for(const r of selected.values())for(const a of r.abilities){
      const k=questionKey(baseline.repository,a);
      if(known.has(k)||byId.has(a.id)||!comparable(a)||!isQuestion(a.label))continue;
      const stage=[...stages.values()].find(s=>s.title===a.stage)??{order:7,title:'Другие проверенные продуктовые возможности'};
      primary.push({...a,stage});known.add(k);
    }
    const toolsByArc=new Map(),namedTools=new Map();
    for(const [id,r] of selected){
      const records=(r.toolUsage?.tools??[]).filter(t=>namedTool(t));
      const tools=Map.groupBy(records,t=>namedTool(t).key);toolsByArc.set(id,tools);
      for(const [k,items] of tools){
        const info=namedTool(items[0]);
        const effect=info.kind!=='Tool'&&items.some(t=>['verified','ignored'].includes(t.effect.state));
        namedTools.set(k,{...info,effect:effect||!!namedTools.get(k)?.effect});
      }
    }
    const namedRows=[...namedTools].sort((a,b)=>a[1].stage-b[1].stage||compare(a[1].kind,b[1].kind)||compare(a[1].name,b[1].name));
    for(const [stage,rows] of [...Map.groupBy(primary,a=>a.stage.order)].sort(([a],[b])=>a-b)){
      lines.push('',`### ${stage}. ${rows[0].stage.title}`,'');
      header(order);
      for(const a of rows){
        const q=display(a,baseline.repository);
        const values=order.map(n=>{
          const id=arc(n),current=selected.get(id),i=baseline.order.indexOf(n);
          if(current){const found=current.abilities.find(x=>same(x,a));return found?marks[found.verdict]:'?';}
          if(completeByArc.has(id))return '?'; // Multiple current candidates; no inferred chronology.
          if(!a.marks)return '?'; // New predicate never inherits historical values.
          if(i>=0)return a.marks[i]; // No complete same-scope audit; retain inherited column only.
          const provisional=own.filter(r=>r.source.arc===id);
          return provisional.length===1?cell(baseline.repository,n,a,provisional):'?'; // No coalescing independent partial results.
        });
        lines.push('| '+q+values.map(v=>' | '+v).join('')+' |');
      }
      for(const [k,t] of namedRows.filter(([,t])=>t.stage===stage)){
        const label='**'+escape(t.kind)+'** '+escape(t.name);
        for(const [mode,q] of [['invocation','Агент реально вызвал '+label+'?'],...(t.effect?[['effect','После ответа '+label+' подтверждено конкретное последующее действие?']]:[])]){
          const cells=order.map(n=>{
            const id=arc(n),current=selected.get(id),records=toolsByArc.get(id)?.get(k);
            if(!records?.length||!current)return '?';
            const mark=namedToolMark(records,mode,current.toolUsage?.completeness);
            return '['+mark+'](#'+namedAnchor(current,k)+')';
          });
          lines.push('| '+q+cells.map(v=>' | '+v).join('')+' |');
        }
      }
    }
    if(namedRows.length)lines.push('','Именованные вопросы проверяют фактический вызов или отдельно наблюдаемое последующее действие, не объявление, не успешность wrapper и не причинность. Цветные ссылки открывают точные основания: мандат, доступность, вызов, ответ и дальнейшее действие. Неоднозначные групповые названия сохранены в основаниях, не выданы за зарегистрированные средства.');
    for(const [id,r] of selected)if(!(r.toolUsage?.tools??[]).some(t=>t.kind==='Gate'&&t.invocation.state==='invoked'))lines.push('- Арка '+Number(id.slice(-6))+': фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.');
    lines.push('','Столбец арки берётся из выбранного актуального результата, а не из суммы неполных результатов. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют актуальный столбец.');
    for(const [id,pool] of completeByArc){
      const current=selected.get(id),n=Number(id.slice(-6));
      if(current){
        const entry=integrityByArc.get(id);
        lines.push('- Арка '+n+': актуальный результат — ревизия `'+current.source.revision+'`, снимок `'+current.source.snapshotSha256+'`'+scopeSuffix(current)+'.');
        lines.push('- Арка '+n+': охват каталога — '+entry.assessedCount+'/'+entry.total+(entry.unassessed.length?'; неполный охват, не оценено ('+entry.unassessed.length+'): '+entry.unassessed.map(x=>'`'+x+'`').join(', ')+'.':'; все критерии каталога оценены.'));
      }else lines.push('- Арка '+n+': '+pool.length+' результатов, покрывающих 26 базовых критериев, без явного выбора актуального; показано «?», хронология не угадана.');
    }
    if(order.length>baseline.order.length)lines.push('Дополнительные арки приведены по номеру; исходная последовательность шести арок сохранена.');
    for(const n of order)if(!baseline.order.includes(n)&&!completeByArc.has(arc(n))){const count=own.filter(r=>r.source.arc===arc(n)).length;lines.push(count===1?'Арка '+n+': неполный текущий материал; показаны только его установленные ответы.':'Арка '+n+': '+count+' неполных результатов без единого актуального источника; показано «?».');}
    if(selected.size){
      lines.push('','## Изменения относительно исторической колонки','');
      for(const entry of integrity.arcs){
        const n=Number(entry.arc.slice(-6));
        if(!baseline.order.includes(n)){lines.push('- Арка '+n+': исторической колонки в исходной проверенной матрице нет; сравнение невозможно.');continue;}
        if(!entry.changed.length){lines.push('- Арка '+n+': изменений относительно исторической колонки нет.');continue;}
        lines.push('- Арка '+n+': изменено '+entry.changed.length+' ячеек относительно исторической колонки исходной проверенной матрицы:');
        for(const change of entry.changed)lines.push('  - '+escape(change.id)+': '+change.before+' → '+change.after);
      }
    }
    const terms=new Set(['Arc','Turn','Run','Guide','Sensor','Skill','Vision']);
    for(const r of selected.values())for(const t of r.toolUsage?.tools??[])if(mapped('entities',t.kind))terms.add(t.kind);
    lines.push('','**Термины Arc Loop:** '+[...terms].map(id=>{const d=domainMap.entities[id];return (d.icon?d.icon+' ':'')+'**'+d.label+'** — '+d.definition;}).join(' · '));
    lines.push('','[Исходная проверенная матрица]('+historicalUrl(1)+') · [Границы наблюдений]('+historicalUrl(baseline.limitations.boundariesLine)+').');
  }else if(!includeBaseline){
    // Explicit no-baseline use remains a scoped comparison of supplied
    // predicates only. A local unknown actor/entity cannot be unified.
    for(const repo of [...new Set(fresh.map(r=>r.source.repository))]){
      const pool=fresh.filter(r=>r.source.repository===repo),order=arcNumbers(pool),rows=[];
      for(const r of pool)for(const a of r.abilities){
        const scope=comparable(a)?null:identity(r);
        if(!rows.some(x=>x.scope===scope&&(scope?(x.a.id===a.id&&x.a.criterion===a.criterion&&x.a.actor===a.actor&&x.a.entity===a.entity):same(x.a,a))))rows.push({a,scope});
      }
      rows.sort((a,b)=>compare(a.a.stage,b.a.stage)||compare(a.a.id,b.a.id)||compare(questionKey(repo,a.a),questionKey(repo,b.a))||compare(a.scope??'',b.scope??''));
      lines.push('','Проект: '+escape(repo),'');header(order);
      for(const x of rows){
        const q=display(x.a,repo),collisions=rows.filter(y=>display(y.a,repo)===q);
        const qualifier=collisions.length>1?' ('+escape(x.a.id)+' · '+(collisions.indexOf(x)+1)+'/'+collisions.length+')':'';
        lines.push('| '+q+qualifier+order.map(n=>' | '+cell(repo,n,x.a,pool,{scope:x.scope})).join('')+' |');
      }
    }
  }
  if(includeBaseline&&fresh.some(r=>r.source.repository!==baseline.repository))lines.push('','Другие проекты не сравниваются с Arc Loop; их основания сохранены отдельно ниже.');
  if(conflicts.length)lines.push('','## Разные сопоставимые ответы','',...conflicts);
  if(includeBaseline&&(!fresh.length||own.length)){
    lines.push('','## Основания исторических строк','');
    for(const r of baseline.rows)lines.push('- '+escape(r.id)+': '+escape(r.criterion)+' — [критерий]('+historicalUrl(r.criterionLine)+'), [точные основания и ограничения]('+historicalUrl(r.evidenceLine)+').');
  }
  let group=null;
  for(const r of detailed){
    const g=r.source.repository+' / '+r.source.arc;
    if(g!==group){group=g;lines.push('','## Арка '+Number(r.source.arc.slice(-6))+' — свежие основания','');}
    lines.push('','Проект: '+r.source.repository+'; ревизия: `'+r.source.revision+'`; SHA-256 снимка: `'+r.source.snapshotSha256+'`'+scopeSuffix(r)+'.','');
    for(const a of r.abilities){
      lines.push('### '+marks[a.verdict]+' '+escape(a.criterion),'','Критерий: '+escape(a.id)+'. Роль источника: '+escape(resolved('actors',a.actor,r.domainDefinitions)?.label??a.actor)+'; доменный объект: '+escape(resolved('entities',a.entity,r.domainDefinitions)?.label??a.entity)+'.',escape(a.reason),'');
      for(const [title,entries] of [['Артефакты',a.artifactEvidence],['Сессия',a.sessionEvidence],['Отрицательное наблюдение',a.negative],['Исправление',a.correction]])if(entries.length)for(const e of entries)lines.push('- '+title+': '+escape(e.summary)+' (`'+e.locator+'`)');
      lines.push('');
    }
    renderToolUsage(lines,r,transportSummary(r,visibleText));
    if(r.domainDefinitions){lines.push('**Локальные определения**','');for(const defs of Object.values(r.domainDefinitions))for(const d of defs)lines.push('- '+escape(d.id)+': '+escape(d.label)+' — '+escape(d.definition)+' (`'+d.source+'`).');}
    if(r.limitations.length){lines.push('**Границы наблюдения**','');for(const l of r.limitations)lines.push('- '+escape(l));}
  }
  if(excluded.length){
    lines.push('','## Исключённые admitted-результаты','');
    for(const r of excluded){
      const n=Number(r.source.arc.slice(-6));
      const covered=baseline.rows.filter(row=>r.abilities.some(x=>same(x,row))).length;
      const reason=covered<baseline.rows.length?'неполный результат другого объёма ('+covered+'/26 базовых критериев); не дополняет текущую колонку':selected.has(r.source.arc)?'другой результат той же арки; выбран явный актуальный источник currentSources':'полный результат без явного выбора актуального источника';
      lines.push('','### Арка '+n+' — исключённый результат (ревизия '+r.source.revision+', снимок '+r.source.snapshotSha256+')','');
      lines.push('- Проект: '+r.source.repository,'- Арка: '+r.source.arc,'- Ревизия: `'+r.source.revision+'`','- Снимок SHA-256: `'+r.source.snapshotSha256+'`');
      if(r.source.evidenceScope)lines.push('- Область доказательств: '+r.source.evidenceScope);
      lines.push('- Способностей: '+r.abilities.length,'- Покрытие базовых критериев: '+covered+'/26','- Записей инструментов: '+(r.toolUsage?.tools?.length??0),'- Причина исключения: '+reason,'');
      for(const a of r.abilities)lines.push('- `'+escape(a.id)+'` — '+marks[a.verdict]+' — '+escape(a.criterion));
    }
  }
  return lines.join('\n').trimEnd()+'\n';
}
// Caller supplies an authorized output directory. No source path discovery, no network.
// A small directory lock prevents concurrent renders from omitting a just-persisted result.
export function persistResult({directory,result,currentSources=[]}){
  const incoming=validateResult(result);if(typeof directory!=='string'||directory.length===0)throw new Error('INVALID_OUTPUT_DIRECTORY');
  mkdirSync(directory,{recursive:true,mode:0o700});if(!lstatSync(directory).isDirectory())throw new Error('INVALID_OUTPUT_DIRECTORY');
  const lock=join(directory,'.comparison.lock');try{mkdirSync(lock,{mode:0o700});}catch{throw new Error('RESULT_DIRECTORY_BUSY');}
  try{
    const filename=`result-${identity(incoming)}.json`,resultPath=join(directory,filename),comparisonPath=join(directory,'comparison.md');
    const prior=[];
    for(const name of readdirSync(directory).sort(compare))if(/^result-[a-f0-9]{64}\.json$/u.test(name)){
      const p=join(directory,name);if(!lstatSync(p).isFile())throw invalid();
      let raw,r;try{raw=readFileSync(p,'utf8');r=validateResult(JSON.parse(raw));}catch{throw invalid();}
      if(`result-${identity(r)}.json`!==name||raw!==json(r))throw invalid();prior.push(r);
    }
    const existing=prior.find(r=>identity(r)===identity(incoming));
    if(existing&&json(existing)!==json(incoming))throw new Error('RESULT_IDENTITY_CONFLICT');
    const md=renderComparison(existing?prior:[...prior,incoming],{currentSources});
    if(!existing){const pendingResult=join(lock,'result.json');writeFileSync(pendingResult,json(incoming),{flag:'wx',mode:0o600});linkSync(pendingResult,resultPath);}
    const pending=join(lock,'comparison.md');writeFileSync(pending,md,{flag:'wx',mode:0o600});renameSync(pending,comparisonPath);
    return {resultPath,comparisonPath};
  }finally{rmSync(lock,{recursive:true,force:true});}
}
