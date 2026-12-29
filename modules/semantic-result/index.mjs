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
// Blind audit rubric: omit all historical verdicts, reasons and evidence.
export const criterionCatalog=freeze(baseline.rows.map(({id,criterion,stage,actor,entity})=>({id,criterion,stage:stage.title,actor,entity})));
const identity=r=>sha256(json(r.source));
const same=(a,b)=>comparable(a)&&comparable(b)&&a.id===b.id&&a.criterion===b.criterion&&a.actor===b.actor&&a.entity===b.entity;
const marks={observed:'🟢',partial:'🟡',negative:'🔴','not-observed':'○',unknown:'?','not-applicable':'н/п',unsupported:'не подд.'};
const escape=s=>s.replace(/[\\|*_`\[\]<>]/gu,'\\$&');
const badge=(entry, fallback, emphasis)=>`${entry?.icon?entry.icon+' ':''}${emphasis}${escape(entry?.label??fallback)}${emphasis}`;
const resolved=(kind,id,defs)=>mapped(kind,id)??defs?.[kind]?.find(d=>d.id===id);
// The reviewed presentation map applies only to the same repository and exact
// semantic identity. Existing result/baseline labels and verdicts stay immutable.
const questionKey=(repository,a)=>JSON.stringify([repository,a.id,a.criterion,a.actor,a.entity]);
const isQuestion=s=>s.endsWith('?');
const questions=new Map(questionView.rows.map(a=>[questionKey(questionView.repository,a),a.question]));
if(questions.size!==questionView.rows.length||![...questions.values()].every(s=>safeProse(s)&&isQuestion(s)))throw invalid();
// Allow only simple inline emphasis for grammatical actor/DDD words. Escape
// all Markdown structure (including pipes and links) rather than rendering it.
function questionMarkup(s){
  const parts=[];let end=0;
  for(const m of s.matchAll(/\*\*([^*|]+)\*\*|\*([^*|]+)\*/gu)){
    parts.push(escape(s.slice(end,m.index)),m[1]!==undefined?'**'+escape(m[1])+'**':'*'+escape(m[2])+'*');
    end=m.index+m[0].length;
  }
  parts.push(escape(s.slice(end)));return parts.join('');
}
// The compact selection is a reviewed presentation choice, not a row quota.
// Reuse the exact baseline identity; never infer overlap from similar labels.
const overviewRows=questionView.overview.map(q=>{
  const row=baseline.rows.find(r=>questionKey(baseline.repository,r)===questionKey(questionView.repository,q));
  if(!row||!safeProse(q.question)||!isQuestion(q.question))throw invalid();
  return {row,question:q.question};
});
if(new Set(overviewRows.map(x=>x.row.id)).size!==overviewRows.length)throw invalid();
function display(a,repository){
  const q=questions.get(questionKey(repository,a))??(isQuestion(a.label)?a.label:isQuestion(a.criterion)?a.criterion:null);
  return q===null?'⚠ Формулировка требует уточнения: '+escape(a.criterion):questionMarkup(q);
}
const usageLabels={mandate:'Мандат',availability:'Доступность',invocation:'Вызов',result:'Ответ/сигнал',effect:'Последующее действие / результат получателя'};
const usageStates={directed:'По поручению','self-selected':'Самостоятельный выбор',listed:'Перечислен',configured:'Настроен',available:'Доступен',discovered:'Обнаружен',unavailable:'Недоступен',invoked:'Вызван','not-invoked':'Не наблюдался вызов',signal:'Сигнал получен',ok:'Ответ получен',negative:'Отрицательный сигнал / отказ',verified:'Подтверждено','not-verified':'Не подтверждено',ignored:'Проигнорировано','unnecessary-duplicate':'Ненужный повтор доказан',unknown:'Неизвестно'};
const evidenceText=entries=>entries.map(e=>`${escape(e.summary)} (\`${e.locator}\`)`).join('; ');
function renderToolUsage(lines,r){
  lines.push('','**Использование инструментов**','');
  const u=r.toolUsage;if(!u){lines.push('Сведения об использовании инструментов не сохранены; отсутствие данных не означает отсутствия вызовов.');return;}
  lines.push(`Область: ${escape(u.scope)}. Покрытие: ${{partial:'частичное',complete:'полное в указанной области',unknown:'неизвестно'}[u.completeness]}.`);
  if(u.scopeEvidence?.length)lines.push(`- Основания покрытия: ${evidenceText(u.scopeEvidence)}`);
  if(!u.tools.length)lines.push('Записей об инструментах нет; интерпретировать только в границах указанного покрытия.');
  for(const t of u.tools){const actor=badge(resolved('actors',t.actor,r.domainDefinitions),t.actor,'*');lines.push('',`- **${escape(t.name)}** (\`${escape(t.id)}\`, ${escape(t.kind)}) · ${actor}${t.release?' · релиз '+escape(t.release):''}${t.descriptor?' · '+escape(t.descriptor):''}`,`  - Идентичность: ${evidenceText(t.identityEvidence)}`);for(const k of usageFields)lines.push(`  - ${usageLabels[k]}: ${usageStates[t[k].state]}${t[k].evidence.length?' — '+evidenceText(t[k].evidence):''}`);}
}
function freshOrder(a,b){return compare(a.source.repository,b.source.repository)||compare(a.source.arc,b.source.arc)||compare(a.source.revision,b.source.revision)||compare(a.source.snapshotSha256,b.source.snapshotSha256);}
export function renderComparison(results,{includeBaseline=true}={}){
  if(!Array.isArray(results))throw invalid();
  const fresh=results.map(validateResult).sort(freshOrder);
  if(new Set(fresh.map(identity)).size!==fresh.length)throw new Error('DUPLICATE_RESULT_IDENTITY');
  const columns=[...(includeBaseline?baselineResults:[]),...fresh];
  const numbers=new Map();for(const c of columns){const n=Number(c.source.arc.slice(-6));numbers.set(n,(numbers.get(n)??0)+1);}
  const columnLabel=(c,length)=>{const n=Number(c.source.arc.slice(-6));return numbers.get(n)===1?String(n):`${n} (${c.source.repository}, ${c.source.snapshotSha256?.slice(0,length)??'ист.'}, ${c.source.revision.slice(0,length)})`;};
  const shortLabels=columns.map(c=>columnLabel(c,8));
  const labels=columns.map((c,i)=>shortLabels.indexOf(shortLabels[i])===shortLabels.lastIndexOf(shortLabels[i])?shortLabels[i]:columnLabel(c,64));
  const lines=['# Что стало возможно: сравнительная карта аудитов','','🟢 да · 🟡 частично (названа недостающая часть) · 🔴 нет (наблюдалось обратное) · ? не знаю (недостаточно сведений) · ○ не наблюдалось (исторически: не наблюдалось или неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.','','Каждая строка задаёт один проверяемый вопрос о способности. Цвет отвечает на этот вопрос в пределах фактических источников; отсутствие наблюдения не означает «нет». ⚠ Неоднозначная старая формулировка требует уточнения и не превращается автоматически в вопрос.',''];
  if(includeBaseline)lines.push(`Историческая основа: [проверенные 26 критериев и их исходные основания](${historicalUrl(1)}). [Ограничения](${historicalUrl(baseline.limitations.boundariesLine)}), [первоначальная легенда](${historicalUrl(baseline.limitations.legendLine)}), [проверка сохранения](${historicalUrl(baseline.limitations.preservationLines[0])}). Сведения прежних колонок не измерены заново.`,'');
  const header=()=>lines.push(`| Проверяемая способность: вопрос${labels.map(l=>` | ${l}`).join('')} |`,`|---${labels.map(()=> '|---').join('')}|`);
  const cell=(c,a,repository,scope)=>{if(scope)return identity(c)===scope?marks[a.verdict]:'—';if(c.source.repository!==repository)return '—';const match=c.abilities.find(x=>same(x,a));return match?(match.historicalMark??marks[match.verdict]):c.abilities.some(x=>x.id===a.id)?'—':'?';};
  let stage=null;
  if(includeBaseline)for(const r of baseline.rows){if(stage!==r.stage.order){stage=r.stage.order;lines.push(`### ${stage}. ${r.stage.title}`,'');header();}lines.push(`| ${r.number}. ${display(r,baseline.repository)}${columns.map(c=>` | ${cell(c,r,baseline.repository)}`).join('')} |`);if(baseline.rows[baseline.rows.indexOf(r)+1]?.stage.order!==stage)lines.push('');}
  const extra=[];
  for(const r of fresh)for(const a of r.abilities){if(includeBaseline&&r.source.repository===baseline.repository&&baseline.rows.some(b=>same(b,a)))continue;if(!extra.some(x=>x.repository===r.source.repository&&same(x.ability,a)))extra.push({repository:r.source.repository,ability:a,scope:comparable(a)?null:identity(r)});}
  extra.sort((a,b)=>compare(a.repository,b.repository)||compare(a.ability.stage,b.ability.stage)||compare(a.ability.id,b.ability.id)||compare(a.ability.criterion,b.ability.criterion)||compare(a.ability.actor,b.ability.actor)||compare(a.ability.entity,b.ability.entity)||compare(a.scope??'',b.scope??''));
  let group=null;
  for(const x of extra){const a=x.ability;const g=x.repository+' / '+a.stage;if(g!==group){group=g;lines.push('',`### ${escape(g)}`,'');header();}
    const collisions=extra.filter(y=>y.repository===x.repository&&y.ability.stage===a.stage&&display(y.ability,y.repository)===display(a,x.repository));
    const sameId=collisions.filter(y=>y.ability.id===a.id);
    const qualifier=collisions.length>1?` (${escape(a.id)}${sameId.length>1?`: ${escape(a.criterion)} / ${escape(a.actor)} / ${escape(a.entity)}${x.scope?' / '+labels[columns.findIndex(c=>identity(c)===x.scope)]:''}`:''})`:'';
    lines.push(`| ${display(a,x.repository)}${qualifier}${columns.map(c=>` | ${cell(c,a,x.repository,x.scope)}`).join('')} |`);}
  if(includeBaseline){lines.push('','## Основания исторических строк','');for(const r of baseline.rows)lines.push(`- ${r.number}. ${escape(r.criterion)} — [критерий](${historicalUrl(r.criterionLine)}), [точные основания и ограничения](${historicalUrl(r.evidenceLine)}).`);}
  for(const [i,r] of fresh.entries()){
    const offset=includeBaseline?baselineResults.length:0;
    lines.push('','## '+labels[offset+i]+': основания свежего аудита','',`Проект: ${r.source.repository}; арка: ${r.source.arc}; ревизия: \`${r.source.revision}\`; SHA-256 снимка: \`${r.source.snapshotSha256}\`.`, '');
    for(const a of r.abilities){lines.push(`### ${marks[a.verdict]} ${display(a,r.source.repository)}`,'',`Критерий (${a.id}): ${escape(a.criterion)}.`,escape(a.reason),'');for(const [title,entries] of [['Артефакты',a.artifactEvidence],['Сессия',a.sessionEvidence],['Отрицательное наблюдение',a.negative],['Исправление',a.correction]]){if(entries.length)for(const e of entries)lines.push(`- ${title}: ${escape(e.summary)} (\`${e.locator}\`)`);}lines.push('');}
    renderToolUsage(lines,r);
    if(r.domainDefinitions){lines.push('**Локальные определения**','');for(const defs of Object.values(r.domainDefinitions))for(const d of defs)lines.push(`- ${escape(d.id)}: ${escape(d.label)} — ${escape(d.definition)} (\`${d.source}\`)`);}
    if(r.limitations.length){lines.push('**Границы наблюдения**','');for(const l of r.limitations)lines.push('- '+escape(l));}
  }
  return lines.join('\n').trimEnd()+'\n';
}
// The main view has one actual Arc per column. Historical marks remain the
// source; exact new evidence is an annotation, not an extra product iteration.
export function renderProductOverview(results,{detailFile='comparison.md'}={}){
  if(!Array.isArray(results)||typeof detailFile!=='string'||!/^([a-z0-9][a-z0-9.-]*)\.md$/u.test(detailFile))throw invalid();
  const fresh=results.map(validateResult).sort(freshOrder);
  if(new Set(fresh.map(identity)).size!==fresh.length)throw new Error('DUPLICATE_RESULT_IDENTITY');
  const own=fresh.filter(r=>r.source.repository===baseline.repository);
  const order=[...new Set([...baseline.order,...own.map(r=>Number(r.source.arc.slice(-6)))])];
  const lines=[
    '# Прогресс возможностей Arc Loop','',
    '🟢 да · 🟡 частично · 🔴 нет · ○ не наблюдалось (исторически также неприменимо) · ? не знаю · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.',
    '✓ — новый аудит подтвердил тот же ответ по точному критерию. † — отдельные результаты ниже. Исторический ответ не перезаписывается.','',
    '| Проверяемая способность'+order.map(n=>' | '+n).join('')+' |','|---'+order.map(()=> '|---').join('')+'|'
  ];
  const notes=[];
  const observedVerdicts=new Set(['observed','partial','negative']);
  for(const {row,question} of overviewRows){
    const cells=order.map(n=>{
      const matches=own.filter(r=>r.source.arc===arc(n)).flatMap(r=>r.abilities.filter(a=>same(a,row)).map(a=>({a,r})));
      const historicalCol=baseline.order.indexOf(n);
      const note=(previous,entries)=>{
        const answers=entries.map(({a,r})=>marks[a.verdict]+' (ревизия '+r.source.revision.slice(0,8)+', снимок '+r.source.snapshotSha256.slice(0,8)+')');
        notes.push('- Арка '+n+', '+questionMarkup(question)+(previous?' Исторически: '+previous+'.':'')+' Свежие ответы: '+answers.join('; ')+'.');
      };
      if(historicalCol>=0){
        const previous=row.marks[historicalCol];
        const substantive=matches.filter(({a})=>observedVerdicts.has(a.verdict));
        if(substantive.some(({a})=>marks[a.verdict]!==previous)){note(previous,substantive);return previous+'†';}
        return substantive.some(({a})=>marks[a.verdict]===previous)?previous+'✓':previous;
      }
      const known=matches.filter(({a})=>a.verdict!=='unknown');
      const values=[...new Set(known.map(({a})=>marks[a.verdict]))];
      if(values.length>1){note(null,known);return '?†';}
      return values[0]??'?';
    });
    lines.push('| '+questionMarkup(question)+cells.map(c=>' | '+c).join('')+' |');
  }
  if(notes.length)lines.push('','**Разные ответы по одному критерию**','',...notes);
  if(fresh.length!==own.length)lines.push('','Другие проекты не сопоставляются с Arc Loop и не входят в этот обзор.');
  lines.push('','[Подробная карта и основания]('+detailFile+') · [Историческая матрица]('+historicalUrl(1)+') · [Критерии и проверенные соответствия](https://github.com/'+baseline.reportRepository+'/blob/'+questionView.sources.overviewProposal+'/docs/research/2026-12-29/session-audit-real-flow-review/compact-product-capability-map-proposal.md).');
  return lines.join('\n')+'\n';
}
// Caller supplies an authorized output directory. No source path discovery, no network.
// A small directory lock prevents concurrent renders from omitting a just-persisted result.
export function persistResult({directory,result}){
  const incoming=validateResult(result);if(typeof directory!=='string'||directory.length===0)throw new Error('INVALID_OUTPUT_DIRECTORY');
  mkdirSync(directory,{recursive:true,mode:0o700});if(!lstatSync(directory).isDirectory())throw new Error('INVALID_OUTPUT_DIRECTORY');
  const lock=join(directory,'.comparison.lock');try{mkdirSync(lock,{mode:0o700});}catch{throw new Error('RESULT_DIRECTORY_BUSY');}
  try{
    const filename=`result-${identity(incoming)}.json`,resultPath=join(directory,filename),comparisonPath=join(directory,'comparison.md'),overviewPath=join(directory,'overview.md');
    const prior=[];
    for(const name of readdirSync(directory).sort(compare))if(/^result-[a-f0-9]{64}\.json$/u.test(name)){
      const p=join(directory,name);if(!lstatSync(p).isFile())throw invalid();
      let raw,r;try{raw=readFileSync(p,'utf8');r=validateResult(JSON.parse(raw));}catch{throw invalid();}
      if(`result-${identity(r)}.json`!==name||raw!==json(r))throw invalid();prior.push(r);
    }
    const existing=prior.find(r=>identity(r)===identity(incoming));
    if(existing&&json(existing)!==json(incoming))throw new Error('RESULT_IDENTITY_CONFLICT');
    const results=existing?prior:[...prior,incoming];
    const md=renderComparison(results),overview=renderProductOverview(results);
    if(!existing){const pendingResult=join(lock,'result.json');writeFileSync(pendingResult,json(incoming),{flag:'wx',mode:0o600});linkSync(pendingResult,resultPath);}
    const pending=join(lock,'comparison.md');writeFileSync(pending,md,{flag:'wx',mode:0o600});renameSync(pending,comparisonPath);
    const pendingOverview=join(lock,'overview.md');writeFileSync(pendingOverview,overview,{flag:'wx',mode:0o600});renameSync(pendingOverview,overviewPath);
    return {resultPath,comparisonPath,overviewPath};
  }finally{rmSync(lock,{recursive:true,force:true});}
}
