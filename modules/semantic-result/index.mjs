// Final, admitted semantic audit conclusions only. No raw session or artifact reader.
import { Schema } from 'effect';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync, renameSync, linkSync, rmSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import baseline from './baseline.json' with { type: 'json' };
import dictionaryJson from './domain-map.json' with { type: 'json' };
import questionView from './question-view.json' with { type: 'json' };
import capabilitiesJson from './capabilities.json' with { type: 'json' };
import { semanticResultV1Schema, domainMapV1Schema } from './schema-v1.mjs';
import { semanticResultV2Schema } from './schema-v2.mjs';
import { semanticResultV3Schema, semanticResultV3JsonSchema, capabilityRegistryV1Schema, capabilityRegistryV1JsonSchema } from './schema-v3.mjs';
import { canonicalJson, inventoryDigest, normalizeInventory, normalizeCapabilityRegistry, capabilityKey } from '../reconciliation/index.mjs';
export { semanticResultV1Schema, domainMapV1Schema, semanticResultV1JsonSchema, domainMapV1JsonSchema } from './schema-v1.mjs';
export { semanticResultV2Schema, semanticResultV2JsonSchema } from './schema-v2.mjs';
export { semanticResultV3Schema, semanticResultV3JsonSchema, capabilityRegistryV1Schema, capabilityRegistryV1JsonSchema } from './schema-v3.mjs';
export { capabilityKey, inventoryDigest } from '../reconciliation/index.mjs';
const dictionary=Schema.decodeUnknownSync(domainMapV1Schema,{onExcessProperty:'error'})(dictionaryJson);

const compare=(a,b)=>a<b?-1:a>b?1:0;
const sha256=s=>createHash('sha256').update(s).digest('hex');
const canonical=canonicalJson;
const json=v=>JSON.stringify(canonical(v),null,2)+'\n';
const invalid=()=>new Error('INVALID_SEMANTIC_RESULT');
// Closed shape rejects raw fields. Original human-written conclusions are expected; the
// boundary screens common secret/local-path markers, not semantic transcript detection.
function safeProse(s){
  return s.trim()===s&&s.length>0&&!/[\x00-\x1f\x7f<>\\]|(?:^|\s)(?:\/|~\/)\S|(?:\/|\b)(?:Users|home|workspace|tmp)\/[\w.-]+\/|[A-Za-z]:\\|https?:\/\/|(?:gh[pousr]_|github_pat_|sk[-_](?:live|proj|test|ant)|xox[baprs]-|AKIA)[A-Za-z0-9_-]+|Bearer\s+\S+|(?:password|secret|token|api[-_ ]?key)\s*[:=]|CANARY_[A-Z0-9_]{4,}|%[0-9a-f]{2}/iu.test(s);
}
function locatorType(s,exactSession=false){
  if(/(?:gh[pousr]_|github_pat_|sk[-_](?:live|proj|test|ant)|xox[baprs]-|AKIA)[A-Za-z0-9_-]+|CANARY_[A-Z0-9_]{4,}/iu.test(s))return null;
  // Current v3 evidence must name one actual entry. Ranges/windows and opaque
  // interval-like ids remain readable only in immutable v1/v2 history.
  if(exactSession){if(/^session:\d{1,16}:\d{1,16}$/u.test(s))return 'session';}
  else if(/^session:[A-Za-z0-9][A-Za-z0-9._-]{0,127}:[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/u.test(s))return 'session';
  const m=/^git:([A-Za-z0-9][A-Za-z0-9._-]{0,99}\/[A-Za-z0-9][A-Za-z0-9._-]{0,99})@([a-f0-9]{40}):([A-Za-z0-9._/-]+)#(L[1-9]\d*(?:-L[1-9]\d*)?|\/[A-Za-z0-9._~/-]*)$/u.exec(s);
  if(!m||m[3].startsWith('/')||m[3].split('/').some(p=>!p||p==='.'||p==='..')||/(?:^|\/)(?:\.env(?:\.|$)|\.git\/|node_modules\/|private\/)|\.(?:sqlite3?|db|wal|shm|pem|key)$/iu.test(m[3]))return null;
  return 'artifact';
}
function sortEvidence(a){return [...a].sort((a,b)=>compare(json(a),json(b)));}
const usageFields=['mandate','availability','invocation','result','effect'];
const safeEvidence=(entries,exactSession=false)=>entries.every(e=>safeProse(e.summary)&&locatorType(e.locator,exactSession));
function validateUsage(usage,version=1){
  const exact=version>=3;
  if(!safeProse(usage.scope)||!safeEvidence(usage.scopeEvidence??[],exact)||(usage.completeness==='complete'&&!(usage.scopeEvidence?.length)))throw invalid();
  for(const t of usage.tools){
    if(![t.id,t.name,t.actor,...(t.release?[t.release]:[]),...(t.descriptor?[t.descriptor]:[])].every(safeProse)||!t.identityEvidence.length||!safeEvidence(t.identityEvidence,exact))throw invalid();
    if(version>=2){
      if(['Guide','Sensor','Gate','Tool'].includes(t.kind)&&!safeProse(t.package??''))throw invalid();
      if(t.package!==undefined&&!safeProse(t.package))throw invalid();
    }
    for(const key of usageFields){const stage=t[key];if(!safeEvidence(stage.evidence,exact)||(stage.state!=='unknown'&&!stage.evidence.length))throw invalid();}
    if(t.invocation.state!=='invoked'&&(t.result.state!=='unknown'||['verified','unnecessary-duplicate'].includes(t.effect.state)))throw invalid();
    if(version>=2&&['verified','unnecessary-duplicate'].includes(t.effect.state)){
      const invLocators=new Set(t.invocation.evidence.map(e=>e.locator));
      if(!t.effect.evidence.some(e=>!invLocators.has(e.locator)))throw invalid();
    }
  }
  const tools=usage.tools.map(t=>({...t,identityEvidence:sortEvidence(t.identityEvidence),...Object.fromEntries(usageFields.map(k=>[k,{...t[k],evidence:sortEvidence(t[k].evidence)}]))})).sort((a,b)=>compare(a.id,b.id)||compare(a.actor,b.actor)||compare(json(a),json(b)));
  if(new Set(tools.map(json)).size!==tools.length)throw invalid();
  return {...usage,...(usage.scopeEvidence?{scopeEvidence:sortEvidence(usage.scopeEvidence)}:{}),tools};
}

function validateBody(r,{version,requiredRows}){
  const exactSession=version>=3;
  if(r.abilities.length===0||new Set(r.abilities.map(a=>a.id)).size!==r.abilities.length||!r.limitations.every(safeProse))throw invalid();
  for(const [kind,defs] of Object.entries(r.domainDefinitions??{})){
    if(new Set(defs.map(d=>d.id)).size!==defs.length||defs.some(d=>Object.hasOwn(dictionary[kind],d.id)||![d.label,d.definition,...(d.icon?[d.icon]:[])].every(safeProse)||!locatorType(d.source,exactSession)||!r.abilities.some(a=>(kind==='actors'?a.actor:a.entity)===d.id)))throw invalid();
  }
  for(const a of r.abilities){
    if(![a.label,a.criterion,a.stage,a.actor,a.entity,a.reason].every(safeProse))throw invalid();
    if(version>=2){
      if(a.verdict==='unknown'){
        if(!safeProse(a.missingFact??'')||!safeProse(a.continuation??''))throw invalid();
      }else if(a.missingFact!==undefined||a.continuation!==undefined)throw invalid();
    }
    for(const [entries,kind] of [[a.artifactEvidence,'artifact'],[a.sessionEvidence,'session'],[a.negative,null],[a.correction,null]]){
      if(entries.some(e=>!safeProse(e.summary)||!locatorType(e.locator,exactSession)||(kind&&locatorType(e.locator,exactSession)!==kind)))throw invalid();
    }
    if(version>=2&&a.artifactEvidence.length+a.sessionEvidence.length===0)throw invalid();
    if(['observed','partial','negative','not-observed'].includes(a.verdict)&&a.artifactEvidence.length+a.sessionEvidence.length===0)throw invalid();
    if(a.verdict==='negative'&&a.negative.length===0)throw invalid();
  }
  if(requiredRows){
    for(const row of requiredRows){
      const found=r.abilities.find(a=>same(a,row));
      if(!found||found.stage!==row.stage)throw invalid();
      if(row.registeredCapability&&found.label!==row.label)throw invalid();
    }
  }
  return canonical({...r,...(r.toolUsage?{toolUsage:validateUsage(r.toolUsage,version)}:{}),...(r.domainDefinitions?{domainDefinitions:Object.fromEntries(Object.entries(r.domainDefinitions).map(([k,v])=>[k,[...v].sort((a,b)=>compare(a.id,b.id))]))}:{}),abilities:[...r.abilities].sort((a,b)=>compare(a.id,b.id)).map(a=>({...a,artifactEvidence:sortEvidence(a.artifactEvidence),sessionEvidence:sortEvidence(a.sessionEvidence),negative:sortEvidence(a.negative),correction:sortEvidence(a.correction)})),limitations:[...r.limitations].sort(compare)});
}

export function validateHistoricalResult(value){
  let r;try{r=Schema.decodeUnknownSync(semanticResultV1Schema,{onExcessProperty:'error'})(value);}catch{throw invalid();}
  return validateBody(r,{version:1,requiredRows:null});
}

const v2RequiredRows=()=>catalogRows.map(row=>({...row,stage:row.stage.title}));
export function validateSchemaV2Result(value){
  let r;try{r=Schema.decodeUnknownSync(semanticResultV2Schema,{onExcessProperty:'error'})(value);}catch{throw invalid();}
  return validateBody(r,{version:2,requiredRows:v2RequiredRows()});
}

function validateV3Reconciliation(r){
  const rec=r.reconciliation;if(!rec||typeof rec!=='object')throw invalid();
  let inventory,capabilities;
  try{
    inventory=normalizeInventory(rec.inventory);
    capabilities=normalizeCapabilityRegistry({schemaVersion:1,capabilities:rec.capabilities}).capabilities;
  }catch{throw invalid();}
  if(inventory.repository!==r.source.repository||inventory.arc!==r.source.arc||inventory.revision!==r.source.revision)throw invalid();
  if(inventory.changes.some(change=>!safeProse(change.summary)||change.evidence.length===0||!safeEvidence(change.evidence)))throw invalid();
  const registeredById=new Map(capabilityRegistry.map(capability=>[capability.id,capability]));
  for(const capability of capabilities){
    if(!validCapabilityFields(capability)||!registeredById.has(capability.id))throw invalid();
    if(capabilityKey(capability)!==capabilityKey(registeredById.get(capability.id)))throw invalid();
  }
  const changeIds=new Set(inventory.changes.map(change=>change.id));
  if(rec.changes.length!==changeIds.size)throw invalid();
  const seen=new Set();const referencedNew=new Set();
  for(const disposition of rec.changes){
    if(!changeIds.has(disposition.changeId)||seen.has(disposition.changeId))throw invalid();seen.add(disposition.changeId);
    if(!safeProse(disposition.reason)||disposition.evidence.length===0||!safeEvidence(disposition.evidence))throw invalid();
    if(disposition.basis==='existing-criterion'){
      if(!disposition.criterionId||disposition.capabilityId!==undefined)throw invalid();
      if(!currentCatalogRows.some(row=>row.id===disposition.criterionId))throw invalid();
    }else if(disposition.basis==='new-capability'){
      if(!disposition.capabilityId||disposition.criterionId!==undefined)throw invalid();
      const declared=capabilities.find(capability=>capability.id===disposition.capabilityId);
      if(!declared)throw invalid();
      const ability=r.abilities.find(row=>row.id===declared.id&&row.criterion===declared.criterion&&row.actor===declared.actor&&row.entity===declared.entity);
      if(!ability||!['observed','partial','negative'].includes(ability.verdict))throw invalid();
      if(ability.artifactEvidence.length+ability.sessionEvidence.length===0)throw invalid();
      referencedNew.add(declared.id);
    }else if(disposition.basis==='excluded'){
      if(disposition.criterionId!==undefined||disposition.capabilityId!==undefined)throw invalid();
    }else throw invalid();
  }
  for(const declared of capabilities)if(!referencedNew.has(declared.id))throw invalid();
  return canonical({inventory,changes:[...rec.changes].sort((a,b)=>compare(a.changeId,b.changeId)).map(item=>({...item,evidence:sortEvidence(item.evidence)})),capabilities});
}

export function validateResult(value){
  let r;try{r=Schema.decodeUnknownSync(semanticResultV3Schema,{onExcessProperty:'error'})(value);}catch{throw invalid();}
  const clean=validateBody(r,{version:3,requiredRows:currentCatalogRows.map(row=>({...row,stage:row.stage}))});
  return canonical({...clean,reconciliation:validateV3Reconciliation(r)});
}

export function parseStoredResult(value){
  if(value&&typeof value==='object'&&value.schemaVersion===1)return validateHistoricalResult(value);
  if(value&&typeof value==='object'&&value.schemaVersion===2)return validateSchemaV2Result(value);
  return validateResult(value);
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
const allowedStageTitles=new Set([...stages.values()].map(stage=>stage.title));
let normalizedRegistry;try{normalizedRegistry=normalizeCapabilityRegistry(capabilitiesJson);}catch{throw invalid();}
export const capabilityRegistry=freeze(normalizedRegistry.capabilities);
function validCapabilityFields(cap){
  return [cap.criterion,cap.label,cap.meaning,cap.stage,cap.actor,cap.entity].every(safeProse)&&isQuestion(cap.label)&&allowedStageTitles.has(cap.stage)&&comparable(cap)&&
    cap.primaryEvidence.length>0&&safeEvidence(cap.primaryEvidence)&&cap.versionBoundary.basis.length>0&&safeEvidence(cap.versionBoundary.basis)&&
    cap.applicability.every(entry=>safeProse(entry.reason)&&entry.evidence.length>0&&safeEvidence(entry.evidence));
}
const catalogIds=new Set(catalogRows.map(row=>row.id));
for(const cap of capabilityRegistry){
  if(!validCapabilityFields(cap)||catalogIds.has(cap.id))throw invalid();
  if(catalogRows.some(row=>row.criterion===cap.criterion&&row.actor===cap.actor&&row.entity===cap.entity))throw invalid();
}
const registryCapabilityRows=capabilityRegistry.map(cap=>({id:cap.id,criterion:cap.criterion,label:cap.label,stage:cap.stage,actor:cap.actor,entity:cap.entity,meaning:cap.meaning,registeredCapability:cap}));
const currentCatalogRows=[...catalogRows.map(row=>({...row,stage:row.stage.title})),...registryCapabilityRows];
// Blind audit rubric: historic identities plus concrete new product predicates,
// never previous marks, reasons, source examples or expected answers.
export const schemaV2CriterionCatalog=freeze(catalogRows.map(({id,criterion,stage,actor,entity})=>({id,criterion,stage:stage.title,actor,entity})));
export const criterionCatalog=freeze(currentCatalogRows.map(({id,criterion,stage,actor,entity})=>({id,criterion,stage,actor,entity})));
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
function renderReconciliation(lines,r){
  const rec=r.reconciliation;if(!rec)return;
  const summary=reconciliationSummary(r);
  lines.push('','**Сверка существенных изменений с каталогом**','');
  lines.push('Инвентарь \`'+rec.inventory.inventorySha256+'\` (ревизия \`'+rec.inventory.revision+'\`'+(rec.inventory.baseRevision?', база \`'+rec.inventory.baseRevision+'\`':'')+'); изменений — '+summary.changeCount+'; основания: существующий критерий — '+summary.existingCriterion+', новая способность — '+summary.newCapability+', исключение — '+summary.excluded+'.');
  for(const change of rec.inventory.changes){
    const disposition=rec.changes.find(item=>item.changeId===change.id);
    let basis='исключено';
    if(disposition.basis==='existing-criterion'){
      const row=currentCatalogRows.find(item=>item.id===disposition.criterionId);
      basis='существующий критерий \`'+disposition.criterionId+'\`'+(row?' — '+display({...row},baseline.repository):'');
    }else if(disposition.basis==='new-capability'){
      const capability=rec.capabilities.find(item=>item.id===disposition.capabilityId);
      basis='новая способность \`'+disposition.capabilityId+'\`'+(capability?' — '+display(capability,baseline.repository):'');
    }
    lines.push('- \`'+change.id+'\` ('+change.kind+'): '+escape(change.summary)+' → '+basis+'; причина: '+escape(disposition.reason)+'. Основания: '+evidenceText([...change.evidence,...disposition.evidence]));
  }
}
function renderCapabilityRegistry(lines){
  if(!capabilityRegistry.length)return;
  lines.push('','## Новые способности и границы применимости','');
  for(const capability of capabilityRegistry){
    lines.push('','### \`'+escape(capability.id)+'\`','');
    lines.push(display({...capability},baseline.repository),'');
    lines.push('- Смысл: '+escape(capability.meaning));
    lines.push('- Граница версии: \`'+capability.versionBoundary.repository+'@'+capability.versionBoundary.introducedRevision+'\`'+(capability.versionBoundary.introducedTag?' (тег '+escape(capability.versionBoundary.introducedTag)+')':'')+'; основания: '+evidenceText(capability.versionBoundary.basis));
    lines.push('- Первичные доказательства: '+evidenceText(capability.primaryEvidence));
    for(const entry of capability.applicability)lines.push('- Применимость к арке '+Number(entry.arc.slice(-6))+': '+marks[entry.verdict]+' — '+escape(entry.reason)+'; основания: '+evidenceText(entry.evidence));
  }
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
const toolIdentityKey=(kind,id,pkg)=>JSON.stringify([kind,id,pkg??'']);
function namedTool(t){
  if(systemTool(t))return null;
  const pkg=t.package??'';
  if(['Guide','Sensor','Gate'].includes(t.kind)){
    const exact=t.name===t.id||((t.name.startsWith('arc-loop arc check / ')||t.name.startsWith('arc check / '))&&t.name.split(' / ').at(-1)===t.id);
    if(exact)return {key:toolIdentityKey(t.kind,t.id,pkg),name:t.id,package:t.package??null,kind:t.kind,stage:2};
  }
  if(t.kind==='Tool'&&/^arc-loop [a-z][a-z-]*(?: [a-z][a-z-]*)?$/u.test(t.name)){
    const stage=t.name==='arc-loop prepare'||t.name==='arc-loop arc create'||t.name==='arc-loop arc plan'?1:t.name.startsWith('arc-loop tools ')?2:t.name.startsWith('arc-loop arc ')?4:t.name.startsWith('arc-loop memory ')?5:t.name.startsWith('arc-loop vision ')?6:t.name.startsWith('arc-loop history ')?4:null;
    if(stage)return {key:toolIdentityKey('Tool',t.name,pkg),name:t.name,package:t.package??null,kind:'Tool',stage};
  }
  // A product-owned callable with its own source-backed descriptor can be
  // named; generic codemode/shell wrappers or composite labels remain detail.
  if(t.kind==='Tool'&&t.id===t.name&&t.descriptor)return {key:toolIdentityKey('Tool',t.id,pkg),name:t.id,package:t.package??null,kind:'Tool',stage:2};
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
      lines.push('',`- **${escape(t.name)}** (\`${escape(t.id)}\`, ${escape(t.kind)}${t.package?', пакет '+escape(t.package):''}) · ${actor}${t.release?' · релиз '+escape(t.release):''}${t.descriptor?' · '+escape(t.descriptor):''}`);
      const stages=usageFields.filter(field=>t[field].state!=='unknown'||t[field].evidence.length);
      const stageRefs=new Set(stages.flatMap(field=>t[field].evidence.map(e=>json(e))));
      const identityOnly=t.identityEvidence.filter(e=>!stageRefs.has(json(e)));
      if(identityOnly.length)lines.push(`  - Идентичность: ${evidenceText(identityOnly)}`);
      for(const field of stages)lines.push(`  - ${usageLabels[field]}: ${usageStates[t[field].state]}${t[field].evidence.length?' — '+evidenceText(t[field].evidence):''}`);
    }
  }
}
function freshOrder(a,b){return compare(a.source.repository,b.source.repository)||compare(a.source.arc,b.source.arc)||compare(a.source.revision,b.source.revision)||compare(a.source.snapshotSha256,b.source.snapshotSha256)||compare(a.source.evidenceScope??'',b.source.evidenceScope??'');}
// One current result covering the 26 baseline predicates per Arc. The inherited
// matrix is only a fallback for Arcs without such a result; it is not fresh evidence.
const completeRubric=r=>r.schemaVersion===3?currentCatalogRows.every(a=>r.abilities.some(x=>same(x,a)&&x.stage===a.stage)):r.schemaVersion===2&&catalogRows.every(a=>r.abilities.some(x=>same(x,a)&&x.stage===a.stage.title));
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
const columnScopes=['public-git','authorized-session','mixed'];
const columnKeyPattern=/^[A-Za-z0-9][A-Za-z0-9._:@/-]{0,127}$/u;
// Explicit multi-column sources for the same Arc. Every descriptor names one
// validated result by exact source identity; no Arc/scope/result is guessed.
function parseColumns(columns,fresh,currentSources){
  if(!Array.isArray(columns))throw new Error('COLUMN_SELECTION_INVALID');
  if(!columns.length)return null;
  const out=[],keys=new Set(),labels=new Set(),sources=new Set(),arcs=new Set();
  for(const raw of columns){
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('COLUMN_SELECTION_INVALID');
    const {key,arc:arcId,role,label,evidenceScope,source,provenance}=raw;
    if(typeof key!=='string'||!columnKeyPattern.test(key)||key.includes('..')||keys.has(key))throw new Error('COLUMN_SELECTION_INVALID');
    if(typeof arcId!=='string'||!/^arc-\d{6}$/u.test(arcId)||!source||typeof source!=='object'||Array.isArray(source)||source.arc!==arcId)throw new Error('COLUMN_SELECTION_INVALID');
    if(typeof role!=='string'||!safeProse(role)||typeof label!=='string'||!safeProse(label)||label.includes('|')||labels.has(label))throw new Error('COLUMN_SELECTION_INVALID');
    if(!columnScopes.includes(evidenceScope))throw new Error('COLUMN_SELECTION_INVALID');
    if(typeof provenance!=='string'||!safeProse(provenance))throw new Error('COLUMN_SELECTION_INVALID');
    const sourceKey=json(source);
    if(sources.has(sourceKey))throw new Error('COLUMN_SELECTION_INVALID');
    const result=fresh.find(r=>json(r.source)===sourceKey);
    if(!result||result.source.repository!==baseline.repository||result.source.arc!==arcId)throw new Error('COLUMN_SELECTION_INVALID');
    if(result.source.evidenceScope&&result.source.evidenceScope!==evidenceScope)throw new Error('COLUMN_SELECTION_INVALID');
    if(!completeRubric(result))throw new Error('COLUMN_RESULT_INCOMPLETE');
    keys.add(key);labels.add(label);sources.add(sourceKey);arcs.add(arcId);
    out.push({key,label,number:Number(arcId.slice(-6)),arc:arcId,role,evidenceScope,provenance,source:result.source,result});
  }
  if(!Array.isArray(currentSources))throw new Error('CURRENT_RESULT_SELECTION_INVALID');
  for(const source of currentSources)if(source&&arcs.has(source.arc))throw new Error('COLUMN_SELECTION_INVALID');
  return out;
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
    if(r.reconciliation){
      parts.push(r.reconciliation.inventory.inventorySha256);
      for(const change of r.reconciliation.inventory.changes){parts.push(change.id,change.kind,change.summary,...visibleEvidence(change.evidence));}
      for(const item of r.reconciliation.changes){parts.push(item.changeId,item.basis,item.reason,...visibleEvidence(item.evidence));}
      for(const cap of r.reconciliation.capabilities){parts.push(cap.id,cap.criterion,cap.label,cap.meaning,cap.stage,cap.actor,cap.entity,...visibleEvidence(cap.primaryEvidence),...visibleEvidence(cap.versionBoundary.basis));}
    }
    parts.push(...r.limitations);
  }
  for(const entry of [...Object.values(domainMap.actors),...Object.values(domainMap.entities)])parts.push(entry.label,entry.definition,entry.source);
  for(const row of questionView.rows)parts.push(row.question);
  for(const cap of capabilityRegistry){parts.push(cap.id,cap.criterion,cap.label,cap.meaning,cap.stage,cap.actor,cap.entity,...visibleEvidence(cap.primaryEvidence),...visibleEvidence(cap.versionBoundary.basis));for(const entry of cap.applicability)parts.push(entry.arc,entry.verdict,entry.reason,...visibleEvidence(entry.evidence));}
  return parts.filter(s=>typeof s==='string').join('\n');
}
function transportSummary(result,visibleText){
  const hidden=(result.toolUsage?.tools??[]).filter(systemTool),locators=new Set();
  for(const t of hidden)for(const e of [...t.identityEvidence,...usageFields.flatMap(field=>t[field].evidence)])locators.add(e.locator);
  const unique=[...locators].sort(compare);
  return {records:hidden.length,locators:unique.length,notVisible:unique.filter(l=>!visibleText.includes(l)).length};
}
const requiredRowsFor=result=>result.schemaVersion===3?currentCatalogRows:catalogRows;
const coverageSummary=result=>{
  const rows=requiredRowsFor(result);
  const unassessed=rows.filter(a=>!result.abilities.some(x=>same(x,a))).map(a=>a.id);
  return {assessedCount:rows.length-unassessed.length,total:rows.length,unassessed};
};
function reconciliationSummary(result){
  if(result.schemaVersion!==3)return null;
  const {inventory,changes,capabilities}=result.reconciliation;
  return {inventorySha256:inventory.inventorySha256,repository:inventory.repository,arc:inventory.arc,revision:inventory.revision,baseRevision:inventory.baseRevision??null,changeCount:inventory.changes.length,dispositions:changes.length,existingCriterion:changes.filter(item=>item.basis==='existing-criterion').length,newCapability:changes.filter(item=>item.basis==='new-capability').length,excluded:changes.filter(item=>item.basis==='excluded').length,newCapabilities:capabilities.map(capability=>capability.id).sort(compare),complete:inventory.changes.length===changes.length};
}
const capabilityApplicabilitySummary=arcId=>capabilityRegistry.map(capability=>({id:capability.id,applicability:capability.applicability.find(entry=>entry.arc===arcId)??null}));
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
  const arcs=[...selected.values()].sort((a,b)=>compare(a.source.arc,b.source.arc)||compare(identity(a),identity(b))).map(r=>({arc:r.source.arc,schemaVersion:r.schemaVersion,...coverageSummary(r),changed:changesSummary(r),transport:transportSummary(r,visibleText),reconciliation:reconciliationSummary(r),capabilities:capabilityApplicabilitySummary(r.source.arc)}));
  return {arcs};
}
const capabilityRegistrySummary=()=>capabilityRegistry.map(capability=>({id:capability.id,meaning:capability.meaning,versionBoundary:capability.versionBoundary,primaryEvidence:capability.primaryEvidence,applicability:capability.applicability}));
const columnVisibleText=column=>visibleReportText([column.result])+'\n'+[column.label,column.role,column.evidenceScope,column.provenance].join('\n');
// Deterministic trust summary for the selected current results: catalog coverage,
// changed historical cells and exact hidden transport accounting. Explicit columns
// add a per-column summary; legacy currentSources behavior stays unchanged.
const historicalSummary=stored=>stored.filter(r=>r.schemaVersion===1).map(r=>{const cov=coverageSummary(r);return {arc:r.source.arc,repository:r.source.repository,revision:r.source.revision,snapshotSha256:r.source.snapshotSha256,auditId:r.source.auditId??null,identity:identity(r),schemaVersion:1,assessedCount:cov.assessedCount,total:cov.total,unassessed:cov.unassessed,tools:r.toolUsage?.tools?.length??0,reason:'historical-schema-v1-slice'};}).sort((a,b)=>compare(a.repository,b.repository)||compare(a.arc,b.arc)||compare(a.identity,b.identity));
export function reportIntegrity(results,{currentSources=[],columns=[]}={}){
  if(!Array.isArray(results))throw invalid();
  const fresh=results.map(parseStoredResult).sort(freshOrder);
  if(new Set(fresh.map(identity)).size!==fresh.length)throw new Error('DUPLICATE_RESULT_IDENTITY');
  const explicitColumns=parseColumns(columns,fresh,currentSources);
  const {selected}=selectCurrent(fresh,currentSources);
  const historical=historicalSummary(fresh);
  if(!explicitColumns)return freeze({...buildIntegrity(fresh,selected),historical,capabilityRegistry:capabilityRegistrySummary()});
  const explicitArcs=new Set(explicitColumns.map(c=>c.arc));
  const legacySelected=new Map([...selected].filter(([arcId])=>!explicitArcs.has(arcId)));
  const summary=buildIntegrity(fresh,legacySelected);
  const columnEntries=explicitColumns.map(c=>({key:c.key,arc:c.arc,role:c.role,label:c.label,evidenceScope:c.evidenceScope,provenance:c.provenance,auditId:c.result.source.auditId??null,identity:identity(c.result),source:c.source,schemaVersion:c.result.schemaVersion,...coverageSummary(c.result),changed:changesSummary(c.result),transport:transportSummary(c.result,columnVisibleText(c)),reconciliation:reconciliationSummary(c.result),capabilities:capabilityApplicabilitySummary(c.arc)}));
  return freeze({arcs:summary.arcs,columns:columnEntries,historical,capabilityRegistry:capabilityRegistrySummary()});
}
export function renderComparison(results,{includeBaseline=true,currentSources=[],columns=[]}={}){
  if(!Array.isArray(results))throw invalid();
  const fresh=results.map(parseStoredResult).sort(freshOrder);
  if(new Set(fresh.map(identity)).size!==fresh.length)throw new Error('DUPLICATE_RESULT_IDENTITY');
  const explicitColumns=parseColumns(columns,fresh,currentSources);
  if(explicitColumns&&!includeBaseline)throw new Error('COLUMN_SELECTION_INVALID');
  const {own,completeByArc,selected}=selectCurrent(fresh,currentSources);
  const explicitByArc=new Map();
  for(const column of explicitColumns??[]){if(!explicitByArc.has(column.arc))explicitByArc.set(column.arc,[]);explicitByArc.get(column.arc).push(column);}
  const legacySelected=explicitColumns?new Map([...selected].filter(([arcId])=>!explicitByArc.has(arcId))):selected;
  const explicitIdentities=new Set((explicitColumns??[]).map(c=>identity(c.result)));
  const activeIdentities=new Set([...explicitIdentities,...[...legacySelected.values()].map(identity)]);
  const activeResults=explicitColumns?[...explicitColumns.map(c=>c.result),...[...legacySelected.values()].filter(r=>!explicitIdentities.has(identity(r)))]:[...selected.values()];
  const gateTargets=explicitColumns?[...explicitColumns.map(c=>({id:c.arc,label:c.label,r:c.result})),...[...legacySelected].map(([id,r])=>({id,r,label:null}))]:[...selected].map(([id,r])=>({id,r,label:null}));
  const explicitColumnByResult=new Map((explicitColumns??[]).map(c=>[identity(c.result),c]));
  const integrity=reportIntegrity(fresh,{currentSources,columns});
  const visibleText=visibleReportText(fresh);
  const integrityByArc=new Map(integrity.arcs.map(entry=>[entry.arc,entry]));
  const detailed=fresh.filter(r=>[2,3].includes(r.schemaVersion)&&(activeIdentities.has(identity(r))||r.source.repository!==baseline.repository));
  const excluded=fresh.filter(r=>r.source.repository===baseline.repository&&!activeIdentities.has(identity(r)));
  const scopeSuffix=r=>(r.source.evidenceScope?'; область доказательств: '+r.source.evidenceScope:'')+(r.source.auditId?'; идентификатор аудита: '+escape(r.source.auditId):'');
  const lines=[
    '# Сравнительная карта возможностей Arc Loop','',
    '🟢 да · 🟡 частично · 🔴 нет · ? не знаю (недостаточно данных или разные сопоставимые ответы) · ○ не наблюдалось (исторически также неприменимо) · н/п неприменимо · не подд. источник не поддерживается · — не сопоставимо.',
    '',
  ];
  const substantive=new Set(['observed','partial','negative']);
  const conflicts=[];
  const arcNumbers=items=>[...new Set(items.map(r=>Number(r.source.arc.slice(-6))))];
  const header=cols=>lines.push('| Проверяемая способность'+cols.map(c=>' | '+(typeof c==='object'?escape(c.label):c)).join('')+' |','|---'+cols.map(()=> '|---').join('')+'|');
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
    const order=[...new Set([...baseline.order,...arcNumbers(own.filter(r=>[2,3].includes(r.schemaVersion)))])];
    const tableEntries=[];
    for(const n of order){
      const arcId=arc(n),explicitForArc=explicitByArc.get(arcId)??[];
      if(explicitForArc.length)for(const c of explicitForArc)tableEntries.push({key:c.key,label:c.label,number:n,arc:arcId,result:c.result,mode:'explicit'});
      else {const current=legacySelected.get(arcId);tableEntries.push({key:String(n),label:String(n),number:n,arc:arcId,result:current??null,mode:current?'legacy-current':'legacy-fallback'});}
    }
    // A selected complete audit can contribute additional semantic capabilities,
    // not just the old matrix. New exact predicates never inherit old marks.
    const primary=[...baseline.rows];
    if(tableEntries.some(entry=>entry.result))primary.push(...addedRubric);
    for(const row of registryCapabilityRows){const stage=[...stages.values()].find(s=>s.title===row.stage)??{order:7,title:row.stage};primary.push({...row,stage});}
    const known=new Set(currentCatalogRows.map(r=>questionKey(baseline.repository,r)));
    const byId=new Set(currentCatalogRows.map(r=>r.id));
    for(const r of activeResults)for(const a of r.abilities){
      const k=questionKey(baseline.repository,a);
      if(known.has(k)||byId.has(a.id)||!comparable(a)||!isQuestion(a.label))continue;
      const stage=[...stages.values()].find(s=>s.title===a.stage)??{order:7,title:'Другие проверенные продуктовые возможности'};
      primary.push({...a,stage});known.add(k);
    }
    const toolsByEntry=new Map(),namedTools=new Map();
    for(const entry of tableEntries){
      if(!entry.result)continue;
      const records=(entry.result.toolUsage?.tools??[]).filter(t=>namedTool(t));
      const tools=Map.groupBy(records,t=>namedTool(t).key);toolsByEntry.set(entry.key,tools);
      for(const [k,items] of tools){
        const info=namedTool(items[0]);
        const effect=info.kind!=='Tool'&&items.some(t=>['verified','ignored'].includes(t.effect.state));
        namedTools.set(k,{...info,effect:effect||!!namedTools.get(k)?.effect});
      }
    }
    const namedRows=[...namedTools].sort((a,b)=>a[1].stage-b[1].stage||compare(a[1].kind,b[1].kind)||compare(a[1].package??'',b[1].package??'')||compare(a[1].name,b[1].name));
    for(const [stage,rows] of [...Map.groupBy(primary,a=>a.stage.order)].sort(([a],[b])=>a-b)){
      lines.push('',`### ${stage}. ${rows[0].stage.title}`,'');
      header(tableEntries);
      for(const a of rows){
        const q=display(a,baseline.repository);
        const values=tableEntries.map(entry=>{
          const registered=a.registeredCapability?.applicability.find(item=>item.arc===entry.arc);
          if(entry.result){const found=entry.result.abilities.find(x=>same(x,a));if(found)return marks[found.verdict];if(registered)return marks[registered.verdict];return '?';}
          const n=entry.number,id=arc(n),i=baseline.order.indexOf(n);
          if(registered)return marks[registered.verdict];
          if(completeByArc.has(id))return '?'; // Multiple current candidates; no inferred chronology.
          if(!a.marks)return '?'; // New predicate never inherits historical values.
          if(i>=0)return a.marks[i]; // No complete same-scope audit; retain inherited column only.
          const provisional=own.filter(r=>r.source.arc===id&&[2,3].includes(r.schemaVersion));
          return provisional.length===1?cell(baseline.repository,n,a,provisional):'?'; // Historical v1 slices never vote.
        });
        lines.push('| '+q+values.map(v=>' | '+v).join('')+' |');
      }
    }
    if(namedRows.length){
      lines.push('','## Точные наблюдения инструментов (вне обязательного каталога)','');
      lines.push('Строки этого раздела сгенерированы из записей `toolUsage` текущих результатов: это не обязательные вопросы каталога и не сопоставимые поперёк арок вопросы. Показаны только колонки, где инструмент реально записан; отсутствие записи в другом столбце не означает невызов — инструмент мог быть неприменим, не исследован или не входить в покрытую область. Состояния различают вызов, полученный ответ, вызов без установленного результата, подтверждённое последующее действие и явную границу полного покрытия. Якоря ведут к точным основаниям (мандат, доступность, вызов, ответ, эффект).');
      const resultStateLabel={ok:'ответ получен',signal:'сигнал получен',negative:'отрицательный сигнал',unknown:'результат после вызова не установлен'};
      for(const [k,t] of namedRows){
        const label='**'+escape(t.kind)+'** '+escape(t.name)+(t.package?' ('+escape(t.package)+')':'');
        const groups=[];
        for(const entry of tableEntries){
          const current=entry.result,records=toolsByEntry.get(entry.key)?.get(k);
          if(!records?.length||!current)continue;
          const parts=[];
          const invoked=records.filter(r=>r.invocation?.state==='invoked');
          if(invoked.length)parts.push('вызван');
          else if(current.toolUsage?.completeness==='complete'&&records.every(r=>r.invocation?.state==='not-invoked'))parts.push('не наблюдался вызов (полная покрытая область)');
          else if(records.every(r=>['listed','configured','available','discovered'].includes(r.invocation?.state)))parts.push('доступен/обнаружен, вызов не установлен');
          else parts.push('вызов не установлен (недостаточно данных)');
          if(invoked.length){
            const resultStates=[...new Set(invoked.map(r=>r.result?.state??'unknown'))];
            parts.push(...resultStates.map(s=>resultStateLabel[s]??('результат: '+s)));
            const effStates=[...new Set(records.map(r=>r.effect?.state).filter(s=>s&&s!=='unknown'))];
            if(effStates.includes('verified'))parts.push('последующее действие подтверждено');
            else if(effStates.includes('ignored'))parts.push('эффект проигнорирован');
            else parts.push('эффект не подтверждён');
          }
          const colLabel=explicitColumnByResult.get(identity(current))?.label??String(entry.number);
          groups.push('- Колонка «'+escape(colLabel)+'» (арка '+entry.number+'): '+parts.join('; ')+' — [точные основания](#'+namedAnchor(current,k)+').');
        }
        lines.push('','### '+label,'',...groups);
      }
    }
    if(namedRows.length)lines.push('','Именованные вопросы проверяют фактический вызов или отдельно наблюдаемое последующее действие, не объявление, не успешность wrapper и не причинность. Цветные ссылки открывают точные основания: мандат, доступность, вызов, ответ и дальнейшее действие. Неоднозначные групповые названия сохранены в основаниях, не выданы за зарегистрированные средства.');
    for(const {id,r,label} of gateTargets)if(!(r.toolUsage?.tools??[]).some(t=>t.kind==='Gate'&&t.invocation.state==='invoked'))lines.push('- Арка '+Number(id.slice(-6))+(label?', колонка «'+escape(label)+'»':'')+': фактический вызов **Gate** — ?; в принятом покрытии нет подтверждённой идентичности вызова, отсутствие Gate не доказано.');
    lines.push('',explicitColumns?'Колонки одной арки берутся из явно выбранных результатов своих областей доказательств; они не заменяют друг друга. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют колонки.':'Столбец арки берётся из выбранного актуального результата, а не из суммы неполных результатов. Остальные столбцы остаются историческими до нового аудита. Результаты другого объёма не дополняют актуальный столбец.');
    if(explicitColumns){
      for(const c of explicitColumns){
        const entry=integrity.columns.find(x=>x.key===c.key);
        lines.push('- Арка '+c.number+', колонка «'+escape(c.label)+'» (ключ `'+escape(c.key)+'`, роль: '+escape(c.role)+', область доказательств: '+escape(c.evidenceScope)+'): результат — ревизия `'+c.result.source.revision+'`, снимок `'+c.result.source.snapshotSha256+'`, source identity `'+identity(c.result)+'`'+(c.result.source.auditId?', идентификатор аудита: `'+escape(c.result.source.auditId)+'`':'')+', происхождение: '+escape(c.provenance)+'.');
        lines.push('- Арка '+c.number+', колонка «'+escape(c.label)+'»: охват каталога — '+entry.assessedCount+'/'+entry.total+(entry.unassessed.length?'; неполный охват, не оценено ('+entry.unassessed.length+'): '+entry.unassessed.map(x=>'`'+x+'`').join(', ')+'.':'; все критерии каталога оценены.'));
      }
      for(const [id,pool] of completeByArc){
        if(explicitByArc.has(id))continue;
        const current=legacySelected.get(id),n=Number(id.slice(-6));
        if(current){
          const entry=integrityByArc.get(id);
          lines.push('- Арка '+n+': актуальный результат — ревизия `'+current.source.revision+'`, снимок `'+current.source.snapshotSha256+'`'+scopeSuffix(current)+'.');
          lines.push('- Арка '+n+': охват каталога — '+entry.assessedCount+'/'+entry.total+(entry.unassessed.length?'; неполный охват, не оценено ('+entry.unassessed.length+'): '+entry.unassessed.map(x=>'`'+x+'`').join(', ')+'.':'; все критерии каталога оценены.')+(current.schemaVersion===2&&capabilityRegistry.length?'; это результат schema v2: новые способности показаны для его колонки по границе применимости и не оценивались им.':''));
        }else lines.push('- Арка '+n+': '+pool.length+' результатов, покрывающих 26 базовых критериев, без явного выбора актуального; показано «?», хронология не угадана.');
      }
    }else for(const [id,pool] of completeByArc){
      const current=selected.get(id),n=Number(id.slice(-6));
      if(current){
        const entry=integrityByArc.get(id);
        lines.push('- Арка '+n+': актуальный результат — ревизия `'+current.source.revision+'`, снимок `'+current.source.snapshotSha256+'`'+scopeSuffix(current)+'.');
        lines.push('- Арка '+n+': охват каталога — '+entry.assessedCount+'/'+entry.total+(entry.unassessed.length?'; неполный охват, не оценено ('+entry.unassessed.length+'): '+entry.unassessed.map(x=>'`'+x+'`').join(', ')+'.':'; все критерии каталога оценены.')+(current.schemaVersion===2&&capabilityRegistry.length?'; это результат schema v2: новые способности показаны для его колонки по границе применимости и не оценивались им.':''));
      }else lines.push('- Арка '+n+': '+pool.length+' результатов, покрывающих 26 базовых критериев, без явного выбора актуального; показано «?», хронология не угадана.');
    }
    if(order.length>baseline.order.length)lines.push('Дополнительные арки приведены по номеру; исходная последовательность шести арок сохранена.');
    for(const n of order)if(!baseline.order.includes(n)&&!completeByArc.has(arc(n))){const count=own.filter(r=>r.source.arc===arc(n)).length;lines.push(count===1?'Арка '+n+': неполный текущий материал; показаны только его установленные ответы.':'Арка '+n+': '+count+' неполных результатов без единого актуального источника; показано «?».');}
    if(selected.size||explicitColumns?.length){
      lines.push('','## Изменения относительно исторической колонки','');
      for(const entry of integrity.columns??[]){
        const n=Number(entry.arc.slice(-6)),prefix='- Арка '+n+', колонка «'+escape(entry.label)+'»';
        if(!baseline.order.includes(n)){lines.push(prefix+': исторической колонки в исходной проверенной матрице нет; сравнение невозможно.');continue;}
        if(!entry.changed.length){lines.push(prefix+': изменений относительно исторической колонки нет.');continue;}
        lines.push(prefix+': изменено '+entry.changed.length+' ячеек относительно исторической колонки исходной проверенной матрицы:');
        for(const change of entry.changed)lines.push('  - '+escape(change.id)+': '+change.before+' → '+change.after);
      }
      for(const entry of integrity.arcs){
        const n=Number(entry.arc.slice(-6));
        if(!baseline.order.includes(n)){lines.push('- Арка '+n+': исторической колонки в исходной проверенной матрице нет; сравнение невозможно.');continue;}
        if(!entry.changed.length){lines.push('- Арка '+n+': изменений относительно исторической колонки нет.');continue;}
        lines.push('- Арка '+n+': изменено '+entry.changed.length+' ячеек относительно исторической колонки исходной проверенной матрицы:');
        for(const change of entry.changed)lines.push('  - '+escape(change.id)+': '+change.before+' → '+change.after);
      }
    }
    const terms=new Set(['Arc','Turn','Run','Guide','Sensor','Skill','Vision']);
    for(const r of activeResults)for(const t of r.toolUsage?.tools??[])if(mapped('entities',t.kind))terms.add(t.kind);
    lines.push('','**Термины Arc Loop:** '+[...terms].map(id=>{const d=domainMap.entities[id];return (d.icon?d.icon+' ':'')+'**'+d.label+'** — '+d.definition;}).join(' · '));
    lines.push('','[Исходная проверенная матрица]('+historicalUrl(1)+') · [Границы наблюдений]('+historicalUrl(baseline.limitations.boundariesLine)+').');
  }else if(!includeBaseline){
    // Explicit no-baseline use remains a scoped comparison of current v2 results.
    // A local unknown actor/entity cannot be unified.
    const current=fresh.filter(r=>[2,3].includes(r.schemaVersion));
    for(const repo of [...new Set(current.map(r=>r.source.repository))]){
      const pool=current.filter(r=>r.source.repository===repo),order=arcNumbers(pool),rows=[];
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
    renderCapabilityRegistry(lines);
  }
  let group=null;
  for(const r of detailed){
    const column=explicitColumnByResult.get(identity(r));
    const g=column?r.source.repository+' / '+r.source.arc+' / '+column.key:r.source.repository+' / '+r.source.arc;
    if(g!==group){group=g;lines.push('',column?'## Арка '+Number(r.source.arc.slice(-6))+' — свежие основания (колонка «'+escape(column.label)+'», '+escape(column.evidenceScope)+')':'## Арка '+Number(r.source.arc.slice(-6))+' — свежие основания','');}
    if(column)lines.push('','Колонка: «'+escape(column.label)+'» (ключ `'+escape(column.key)+'`, роль: '+escape(column.role)+', область доказательств: '+escape(column.evidenceScope)+'); происхождение: '+escape(column.provenance)+'.','');
    lines.push('','Проект: '+r.source.repository+'; ревизия: `'+r.source.revision+'`; SHA-256 снимка: `'+r.source.snapshotSha256+'`'+scopeSuffix(r)+'.','');
    for(const a of r.abilities){
      lines.push('### '+marks[a.verdict]+' '+escape(a.criterion),'','Критерий: '+escape(a.id)+'. Роль источника: '+escape(resolved('actors',a.actor,r.domainDefinitions)?.label??a.actor)+'; доменный объект: '+escape(resolved('entities',a.entity,r.domainDefinitions)?.label??a.entity)+'.',escape(a.reason),'');
      if(a.missingFact)lines.push('Недостающий факт: '+escape(a.missingFact));
      if(a.continuation)lines.push('Условие продолжения: '+escape(a.continuation));
      for(const [title,entries] of [['Артефакты',a.artifactEvidence],['Сессия',a.sessionEvidence],['Отрицательное наблюдение',a.negative],['Исправление',a.correction]])if(entries.length)for(const e of entries)lines.push('- '+title+': '+escape(e.summary)+' (`'+e.locator+'`)');
      lines.push('');
    }
    renderReconciliation(lines,r);
    renderToolUsage(lines,r,column?transportSummary(r,columnVisibleText(column)):transportSummary(r,visibleText));
    if(r.domainDefinitions){lines.push('**Локальные определения**','');for(const defs of Object.values(r.domainDefinitions))for(const d of defs)lines.push('- '+escape(d.id)+': '+escape(d.label)+' — '+escape(d.definition)+' (`'+d.source+'`).');}
    if(r.limitations.length){lines.push('**Границы наблюдения**','');for(const l of r.limitations)lines.push('- '+escape(l));}
  }
  if(excluded.length){
    lines.push('','## Исключённые admitted-результаты и исторические неполные срезы','');
    const historicalCount=excluded.filter(r=>r.schemaVersion===1).length;
    if(historicalCount)lines.push('Исторические результаты schema v1 ('+historicalCount+') не выбираются актуальной колонкой и не дополняют её; их срезы сохранены ниже как история.','');
    for(const r of excluded){
      const n=Number(r.source.arc.slice(-6));
      const cov=coverageSummary(r);
      const reason=r.schemaVersion===1?(cov.assessedCount===cov.total?'исторический срез schema v1 (32/32 критериев каталога; не текущая колонка)':'исторический неполный срез schema v1 ('+cov.assessedCount+'/'+cov.total+' критериев каталога); только история, не актуальная колонка'):!completeRubric(r)?'неполный результат ('+cov.assessedCount+'/'+cov.total+' критериев каталога); не дополняет текущую колонку':explicitByArc.has(r.source.arc)?'другой результат той же арки; выбраны явные колонки-источники columns':legacySelected.has(r.source.arc)?'другой результат той же арки; выбран явный актуальный источник currentSources':'полный результат без явного выбора актуального источника';
      lines.push('','### Арка '+n+' — исключённый результат (ревизия '+r.source.revision+', снимок '+r.source.snapshotSha256+')','');
      lines.push('- Проект: '+r.source.repository,'- Арка: '+r.source.arc,'- Ревизия: `'+r.source.revision+'`','- Снимок SHA-256: `'+r.source.snapshotSha256+'`');
      if(r.source.evidenceScope)lines.push('- Область доказательств: '+r.source.evidenceScope);
      if(r.source.auditId)lines.push('- Идентификатор аудита: `'+escape(r.source.auditId)+'`');
      if(explicitColumns)lines.push('- Source identity: `'+identity(r)+'`');
      lines.push('- Схема результата: '+r.schemaVersion,'- Способностей: '+r.abilities.length,'- Покрытие каталога: '+cov.assessedCount+'/'+cov.total,'- Записей инструментов: '+(r.toolUsage?.tools?.length??0),'- Причина исключения: '+reason,'');
      for(const a of r.abilities)lines.push('- `'+escape(a.id)+'` — '+marks[a.verdict]+' — '+escape(a.criterion));
    }
  }
  return lines.join('\n').trimEnd()+'\n';
}
// Caller supplies an authorized output directory. No source path discovery, no network.
// A small directory lock prevents concurrent renders from omitting a just-persisted result.
export function persistResult({directory,result,currentSources=[],columns=[]}){
  const incoming=validateResult(result);if(typeof directory!=='string'||directory.length===0)throw new Error('INVALID_OUTPUT_DIRECTORY');
  mkdirSync(directory,{recursive:true,mode:0o700});if(!lstatSync(directory).isDirectory())throw new Error('INVALID_OUTPUT_DIRECTORY');
  const lock=join(directory,'.comparison.lock');try{mkdirSync(lock,{mode:0o700});}catch{throw new Error('RESULT_DIRECTORY_BUSY');}
  try{
    const filename=`result-${identity(incoming)}.json`,resultPath=join(directory,filename),comparisonPath=join(directory,'comparison.md');
    const prior=[];
    for(const name of readdirSync(directory).sort(compare))if(/^result-[a-f0-9]{64}\.json$/u.test(name)){
      const p=join(directory,name);if(!lstatSync(p).isFile())throw invalid();
      let raw,r;try{raw=readFileSync(p,'utf8');r=parseStoredResult(JSON.parse(raw));}catch{throw invalid();}
      if(`result-${identity(r)}.json`!==name||raw!==json(r))throw invalid();prior.push(r);
    }
    const existing=prior.find(r=>identity(r)===identity(incoming));
    if(existing&&json(existing)!==json(incoming))throw new Error('RESULT_IDENTITY_CONFLICT');
    const md=renderComparison(existing?prior:[...prior,incoming],{currentSources,columns});
    if(!existing){const pendingResult=join(lock,'result.json');writeFileSync(pendingResult,json(incoming),{flag:'wx',mode:0o600});linkSync(pendingResult,resultPath);}
    const pending=join(lock,'comparison.md');writeFileSync(pending,md,{flag:'wx',mode:0o600});renameSync(pending,comparisonPath);
    return {resultPath,comparisonPath};
  }finally{rmSync(lock,{recursive:true,force:true});}
}
