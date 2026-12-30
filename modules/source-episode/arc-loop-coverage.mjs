// Arc Loop-specific private source navigation, deliberately not packaged.
// This enumerates candidate leads from the same authorized native view.
// A literal shell/JS token, diagnostic string or wrapper outcome is NOT proof
// of execution, payload meaning, command effect or a capability verdict.
const words=s=>String(s??'').trim().split(/\s+/u);
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/gu,'\\$&');
const literal=(s,phrase)=>new RegExp(`(?:^|[^A-Za-z0-9._-])${words(phrase).map(esc).join('(?:\\s+|[\"\u0027]\\s*,\\s*[\"\u0027])')}(?=$|[^A-Za-z0-9._-])`,'u').test(s);
const uniq=a=>[...new Set(a)].sort();
const diagnostics=['INSTRUMENT_MISMATCH','CONTRACT_UNAVAILABLE','AMBIGUOUS_ASSIGNMENT','TOOL_NOT_ACTIVE','COMMAND_NOT_FOUND','TOOL_ID_ALREADY_CONNECTED','READ_FAILED','ERR_PACKAGE_PATH_NOT_EXPORTED','ENOENT','VALIDATION_FAILED','VALIDATION_ERROR','PAYLOAD_INVALID','INVALID_PAYLOAD','INVALID_ARGUMENT'];
// Public native CLI surface, not a guessed catalogue of product tools. Roles
// are taken from the actual --llms manifest; owners may have other tools.
export function arcLoopSurface({llms,toolsHelp}){
  const commands=[],roles={};let current=null;
  for(const line of String(llms??'').split('\n')){
    const m=/^\| `arc-loop ([^`]+)` \|/u.exec(line);
    if(m){current=m[1].split(/\s+(?=[<\[\-])/u)[0];commands.push(current);}
    const role=/^Role: (guide|sensor|gate|tool);/u.exec(line);
    if(role&&current?.startsWith('tools call '))roles[current.slice(11)]=role[1];
  }
  let section=false;
  for(const line of String(toolsHelp??'').split('\n')){
    if(line==='Commands:'){section=true;continue;}if(line.startsWith('Global Options:'))section=false;
    if(section){const m=/^\s{2}([a-z][a-z-]+)\s{2,}/u.exec(line);if(m)commands.push('tools '+m[1]);}
  }
  if(!commands.length)throw Error('NATIVE_SURFACE_UNRESOLVED');
  return {commands:uniq(commands),toolRoles:roles};
}
const safeId=x=>typeof x==='number'&&Number.isSafeInteger(x)?String(x):typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/u.test(x)?x:null;
const session=(t,e)=>`session:${t}:${e}`;
const pairRefs=p=>[session(p.threadId,p.callEntryId),session(p.threadId,p.resultEntryId)];
// Only exact native JSON fields are typed leads. Mixed textual stdout keeps
// diagnostic literals as leads; no search token becomes an outcome verdict.
function resultFacts(result){
  const text=(Array.isArray(result.content)?result.content:[]).filter(c=>c.type==='text'&&typeof c.text==='string').map(c=>c.text);
  const codes=[],toolIds=[],listedTools=[],states=[],runIds=[],parseBoundary=[];let parsed=0;
  const roles=['guide','sensor','gate','tool'];
  const descriptor=v=>v&&safeId(v.id)&&roles.includes(String(v.role).toLowerCase());
  const typedTool=v=>({id:v.id,role:String(v.role).toLowerCase(),version:safeId(v.version),revision:safeId(v.revision),state:safeId(v.state)});
  const walk=(v,depth=0)=>{if(!v||typeof v!=='object')return;if(depth>8){parseBoundary.push('depth-limit');return;}
    if(Array.isArray(v)){if(v.length>512)parseBoundary.push('array-limit');for(const a of v.slice(0,512))walk(a,depth+1);return;}
    if(descriptor(v.tool))toolIds.push(typedTool(v.tool));
    if(descriptor(v)&&[v.package,v.version,v.revision,v.state].some(x=>typeof x==='string'))listedTools.push(typedTool(v));
    for(const field of ['code','status','outcome','state'])if(typeof v[field]==='string'&&/^[A-Z_]{2,80}$/u.test(v[field]))states.push(v[field]);
    if(typeof v.code==='string'&&diagnostics.includes(v.code))codes.push(v.code);
    if(v.assignment&&safeId(v.assignment.runId))runIds.push(v.assignment.runId);
    for(const [k,item] of Object.entries(v))if(!['arguments','input','content','payload','args','body','text'].includes(k))walk(item,depth+1);
  };
  for(const fragment of text){
    if(fragment.length>1_000_000){parseBoundary.push('fragment-limit');continue;}
    try{const value=JSON.parse(fragment);parsed++;walk(value);continue;}catch{}
    // Native scripts may emit multiple independent JSON values, one per line.
    // Never reconstruct broken/multiline/embedded arbitrary prose as JSON.
    const lines=fragment.split('\n');if(lines.length>1000)parseBoundary.push('line-limit');
    for(const line of lines.slice(0,1000)){
      const x=line.trim();if(!(/^(?:\{.*\}|\[.*\])$/u.test(x)))continue;
      try{const value=JSON.parse(x);parsed++;walk(value);}catch{}
    }
  }
  for(const d of diagnostics)if(text.some(s=>literal(s,d)))codes.push(d);
  return {text,diagnostics:uniq(codes),typed:{parsed,toolIds,listedTools,states:uniq(states),runIds:uniq(runIds),parseBoundary:uniq(parseBoundary)}};
}
function children(result){
  const raw=Array.isArray(result.details?.calls)?result.details.calls:Array.isArray(result.nestedCalls?.calls)?result.nestedCalls.calls:[];
  return raw.flatMap(c=>{const name=safeId(c?.name),id=safeId(c?.id);if(!name||!id)return [];
    let args=c.args;try{if(typeof args==='string')args=JSON.parse(args);}catch{args=null;}
    const target=safeId(args?.conversationId??args?.targetConversationId??args?.conversation_id??args?.threadId??args?.target);
    return [{id,name,status:safeId(c.status)??'unknown',target,wait:typeof args?.wait==='boolean'?args.wait:null,resultAttribution:'unknown'}];
  });
}
// Questions already in the current mark-free product catalog. This maps
// potential relevance only, not whether the observed tool did a good job.
function predicates(families,codes,roles,nested){
  const p=new Set(['toolUsage']);const add=(...ids)=>ids.forEach(x=>p.add(x));
  for(const f of families){
    if(f==='prepare'||f.startsWith('tools add')||f.startsWith('tools list'))add('native-tool-availability','capability-01','capability-02');
    if(/^tools (disable|archive|enable|remove)/u.test(f))add('disabled-tool-interface-denial','capability-11');
    if(f==='arc plan'||f==='local-preflight'||f==='local-write'||f==='arc create')add('capability-12');
    if(f==='arc assign')add('capability-16','capability-17');
    if(f==='git status')add('capability-17');
    if(f==='handoff')add('capability-09','capability-16','capability-17','capability-20');
    if(f==='arc observe')add('capability-20','sensor-native-run-measurement');
    if(f==='arc verify')add('historical-run-reverification','capability-20');
    if(f==='arc check'||f==='arc assess'||roles.includes('sensor'))add('sensor-native-run-measurement','sensor-criterion-discrimination');
    if(f==='memory archive'||f==='memory show')add('capability-11');
    if(f.startsWith('tools call repeated-work-guide')||f==='repeated-work-guide')add('repeated-work-guide-fit','capability-05','capability-07');
    if(f.startsWith('tools call harness-change-guide')||f==='harness-change-guide')add('capability-04','capability-08');
  }
  if(codes.includes('INSTRUMENT_MISMATCH')||codes.includes('AMBIGUOUS_ASSIGNMENT'))add('capability-18','capability-20','capability-21');
  if(codes.includes('CONTRACT_UNAVAILABLE')||codes.includes('ENOENT'))add('historical-run-reverification','capability-11');
  if(codes.includes('TOOL_NOT_ACTIVE')||codes.includes('COMMAND_NOT_FOUND'))add('disabled-tool-interface-denial','native-tool-availability');
  if(codes.includes('ERR_PACKAGE_PATH_NOT_EXPORTED')||codes.includes('TOOL_ID_ALREADY_CONNECTED')||codes.includes('READ_FAILED'))add('native-tool-availability');
  if(roles.includes('guide'))add('capability-01','capability-03');
  if(nested.some(c=>/^pi__subagents__tools__(?:send|spawn)$/u.test(c.name)))add('capability-09','capability-16','capability-17','capability-20');
  return p;
}
/** Local source view enumerates actual matched pairs once. Extra commands are
 * explicit source-owned names/operation literals chosen by a reader for this
 * product scope (not supplied by the owner); optional predicate IDs must be
 * established independently. Results are transient candidate leads only. */
export async function collectArcLoopLeads({source,surface,extraCommands=[]}){
  const anchors=[],unresolved=[...source.unresolvedPairs()];const pairs=source.pairs();
  // Discover candidate exact native descriptor names from the authorized
  // source itself (typed JSON only); this is not proof of activation/use.
  // Cache is owned by source view; second pass reuses exact native reads.
  const observedRoleSets=new Map(Object.entries(surface.toolRoles).map(([id,role])=>[id,new Set([role])]));
  const failed=new Set();
  for(const pair of pairs){try{
    const e=await source.readPair(pair),typed=resultFacts(e.response.result).typed;
    for(const tool of [...typed.toolIds,...typed.listedTools]){const r=observedRoleSets.get(tool.id)??new Set();r.add(tool.role);observedRoleSets.set(tool.id,r);}
  }catch{failed.add(JSON.stringify([pair.threadId,pair.toolCallId]));}}
  const observedRoles=Object.fromEntries([...observedRoleSets].filter(([,r])=>r.size===1).map(([id,r])=>[id,[...r][0]]));
  for(const pair of pairs){
    if(failed.has(JSON.stringify([pair.threadId,pair.toolCallId]))){unresolved.push({threadId:pair.threadId,callEntryId:pair.callEntryId,resultEntryId:pair.resultEntryId,state:'native-pair-unresolved'});continue;}
    let episode;try{episode=await source.readPair(pair);}catch{unresolved.push({threadId:pair.threadId,callEntryId:pair.callEntryId,resultEntryId:pair.resultEntryId,state:'native-pair-unresolved'});continue;}
    const call=episode.invocation.call,result=episode.response.result,args=call.arguments??{};
    const argText=Object.values(args).filter(v=>typeof v==='string').join('\n');
    const facts=resultFacts(result),nested=children(result),families=surface.commands.filter(c=>literal(argText,c)),roles=[];
    const directName=call.name;
    const direct=surface.commands.filter(c=>c.replace(/ /gu,'_')===directName);
    families.push(...direct);
    for(const child of nested)for(const command of surface.commands)if(child.name===command.replace(/ /gu,'_'))families.push(command);
    for(const [id,role] of Object.entries(observedRoles))if(literal(argText,id)||facts.typed.toolIds.some(t=>t.id===id)){
      families.push(id);roles.push(role);
    }
    for(const t of facts.typed.toolIds)roles.push(t.role);
    for(const child of nested)if(/^pi__subagents__tools__(?:send|spawn)$/u.test(child.name))families.push('handoff');
    const extra=extraCommands.filter(c=>literal(argText,c.name));for(const c of extra)families.push(c.family??c.name);
    if(literal(argText,'git')&&literal(argText,'status')){families.push('git status');if(facts.text.some(x=>/^\s*\?\?/mu.test(x)))facts.diagnostics.push('GIT_UNTRACKED_LEAD');}
    if(literal(argText,'preflight'))families.push('local-preflight');
    if(literal(argText,'writeFile')&&(literal(argText,'arc-loop')||extra.length))families.push('local-write');
    if(facts.typed.parseBoundary.length)unresolved.push({threadId:pair.threadId,toolCallId:pair.toolCallId,callEntryId:pair.callEntryId,resultEntryId:pair.resultEntryId,state:'result-parse-boundary',reasons:facts.typed.parseBoundary});
    if(!families.length&&!facts.diagnostics.length&&!nested.length&&!facts.typed.parseBoundary.length&&pair.isError!==true)continue;
    const ps=predicates(families,facts.diagnostics,roles,nested);
    for(const c of extra)for(const id of c.predicates??[])ps.add(id);
    const nestedMaterial=nested.some(c=>/^pi__subagents__tools__(?:send|spawn)$/u.test(c.name)||!['ok','unknown'].includes(c.status)||surface.commands.some(cmd=>cmd.replace(/ /gu,'_')===c.name));
    const material=facts.diagnostics.length||facts.typed.parseBoundary.length||pair.isError===true||nestedMaterial||roles.length||extra.length||families.some(f=>/^(?:prepare|local-preflight|local-write|arc (?:create|plan|assign|observe|check|assess|verify)|tools (?:add|disable|enable|archive|remove|call)|memory (?:archive|show)|vision review|handoff)(?:$| )/u.test(f))||facts.typed.toolIds.length;
    anchors.push({outerToolName:safeId(directName),priority:material?'material':'navigation',roles:uniq(roles),threadId:pair.threadId,toolCallId:pair.toolCallId,callEntryId:pair.callEntryId,resultEntryId:pair.resultEntryId,families:uniq(families),diagnostics:facts.diagnostics,typedFacts:facts.typed,children:nested,wrapperError:pair.isError,invocationProof:direct.length?'native-name':families.length?'literal-lead':'outer-only',predicates:[...ps].sort(),refs:pairRefs(pair)});
  }
  for(const m of source.messageLeads())anchors.push({...m,priority:'material',family:m.kind==='pi.harness.input'?'input':'assistant-reply',predicates:['toolUsage:mandate-effect'],refs:[session(m.threadId,m.entryId)]});
  return {anchors,unresolved,scanned:pairs.length,readCounts:source.stats(),observedRoleCandidates:Object.entries(observedRoles).map(([id,role])=>({id,role})),ambiguousRoleNames:[...observedRoleSets].filter(([,r])=>r.size!==1).map(([id])=>id)};
}
const evidence=(a)=>['artifactEvidence','sessionEvidence','negative','correction'].flatMap(k=>a?.[k]??[]).map(e=>e.locator);
const stageRefs=(t,fields)=>fields.flatMap(k=>t?.[k]?.evidence??[]).map(e=>e.locator);
const allRefs=t=>[...(t.identityEvidence??[]).map(e=>e.locator),...stageRefs(t,['mandate','availability','invocation','result','effect'])];
/** Compare exact addresses under the relevant existing predicate, not a global
 * string search. An excluded/unresolved disposition must be explicit and is
 * not semantic approval. No additional saved result contract. */
export function checkArcLoopCoverage({anchors,result,dispositions=[]}){
  const ability=new Map((result.abilities??[]).map(a=>[a.id,new Set(evidence(a))]));
  const tools=result.toolUsage?.tools??[],global=new Set([...ability.values()].flatMap(s=>[...s]).concat(tools.flatMap(allRefs)));
  const actorRefs=new Set(tools.flatMap(t=>stageRefs(t,['mandate','effect'])));
  const rows=[];for(const anchor of anchors.filter(a=>a.priority!=='navigation')){
    const id=JSON.stringify([anchor.threadId,anchor.toolCallId?'pair':'message',anchor.toolCallId??anchor.entryId]);
    for(const predicate of anchor.predicates){
      const refs=predicate==='toolUsage:mandate-effect'?actorRefs:ability.get(predicate);
      const handoffs=anchor.children?.filter(c=>/^pi__subagents__tools__(?:send|spawn)$/u.test(c.name))??[];
      // Both addresses must belong to the same actual invocation/return row;
      // identity/mandate/effect evidence in unrelated rows is not this pair.
      const sameRow=t=>t.invocation?.state==='invoked'&&t.result?.state!=='unknown'&&stageRefs(t,['invocation']).includes(anchor.refs[0])&&stageRefs(t,['result']).includes(anchor.refs[1]);
      const covered=predicate==='toolUsage'?(handoffs.length?handoffs.every(c=>tools.some(t=>(t.name===c.name||t.id===c.name)&&sameRow(t))):tools.some(sameRow)):anchor.refs.every(r=>refs?.has(r));
      rows.push({key:JSON.stringify([id,predicate]),predicate,threadId:anchor.threadId,toolCallId:anchor.toolCallId??null,entryId:anchor.entryId??null,refs:anchor.refs,state:covered?'covered':'needs-disposition',inOtherEvidence:anchor.refs.every(r=>global.has(r))});
    }
  }
  const keys=new Map(rows.map(r=>[r.key,r])),seen=new Set();
  for(const d of dispositions){const chosen=Array.isArray(d?.keys)?d.keys:[d?.key];if(!chosen.length||!['excluded','unknown'].includes(d?.state)||typeof d.reason!=='string'||!d.reason.trim())throw Error('DISPOSITION_INVALID');for(const key of chosen){const row=keys.get(key);if(!row||row.state==='covered'||seen.has(key))throw Error('DISPOSITION_INVALID');seen.add(key);row.state=d.state;row.reason=d.reason;}}
  return rows;
}

// Group navigational leads into reviewable subject chains; do not conclude that
// different occurrences in one group are duplicates or same targets. An unknown
// subject remains labelled unknown. Each exact member and predicate gap stays
// available to its section reviewer; no new persistent result/score.
export function groupArcLoopLeads({anchors,coverage}){
  const groups=new Map(),route=new Map();for(const a of anchors){
    const tags=a.families??[],diag=a.diagnostics??[],roles=a.roles??[],typed=a.typedFacts??{};
    const has=(...x)=>x.some(k=>tags.includes(k)||tags.some(t=>t.startsWith(k+' ')));
    let family='orientation';
    if(a.family||has('handoff'))family='handoff-and-receipt';
    else if(diag.some(x=>['INSTRUMENT_MISMATCH','AMBIGUOUS_ASSIGNMENT','CONTRACT_UNAVAILABLE'].includes(x)))family='native-run-and-history';
    else if(roles.includes('guide'))family='guide-decision';
    else if(roles.includes('sensor')||has('arc check','verify-sheet.mjs'))family='sensor-and-recipient';
    else if(has('tools add','tools disable','tools archive','tools enable','tools remove','tools list','prepare')||diag.some(x=>['ERR_PACKAGE_PATH_NOT_EXPORTED','TOOL_NOT_ACTIVE','COMMAND_NOT_FOUND','READ_FAILED'].includes(x)))family='tool-lifecycle';
    else if(has('local-preflight','local-write','arc plan','arc create'))family='plan-and-mutation';
    else if(has('arc assign','git status')||diag.includes('GIT_UNTRACKED_LEAD'))family='assignment-and-publication';
    else if(has('arc observe','arc verify','arc assess','memory archive','memory show','vision review'))family='native-run-and-history';
    const subject=uniq([...(typed.toolIds??[]).map(t=>t.id),...(typed.runIds??[]),...(a.children??[]).map(c=>c.target).filter(Boolean)]).join('/')||'unknown';
    const key=JSON.stringify([a.threadId,family,subject,a.priority]);
    const g=groups.get(key)??{key,threadId:a.threadId,family,subject,priority:a.priority,members:[],questions:[],diagnostics:[],missing:0,uncovered:[]};
    g.members.push(a);g.questions=uniq([...g.questions,...a.predicates]);g.diagnostics=uniq([...g.diagnostics,...diag]);groups.set(key,g);
    route.set(JSON.stringify([a.threadId,a.toolCallId?'pair':'message',a.toolCallId??a.entryId]),g);
  }
  for(const d of coverage){const g=route.get(JSON.stringify([d.threadId,d.toolCallId?'pair':'message',d.toolCallId??d.entryId]));if(g&&d.state==='needs-disposition'){g.missing++;g.uncovered.push(d);}}
  return [...groups.values()].sort((a,b)=>a.threadId.localeCompare(b.threadId)||a.family.localeCompare(b.family)||a.subject.localeCompare(b.subject));
}

const productFamily=/^(?:arc(?: (?:create|plan|assign|observe|assess|verify|show|list))?|vision (?:show|compare|review|change|record|list)|tools (?:add|disable|enable|archive|remove|list|call(?: .+)?)|memory (?:list|show|archive)|history (?:case|runs|vision|compare)|prepare|assigned|check)$/u;
/** Compare declared toolUsage records with product-command leads already present
 * in collected source anchors. Missing entries are navigation leads with exact
 * addresses to verify in the native pairs, not automatic proof of omission or a
 * semantic verdict. A claimed complete coverage with missing observed names is
 * explicitly flagged so it cannot pass unnoticed. No new collector or storage. */
export function checkToolUsageCompleteness({anchors,result}){
  const tools=result?.toolUsage?.tools??[];
  const declared=[...new Set(tools.flatMap(t=>[t.id,t.name]).filter(Boolean))].sort();
  const known=new Set(declared.map(value=>String(value).toLowerCase()));
  const observed=new Map();
  for(const anchor of anchors??[]){
    if(anchor.priority==='navigation')continue;
    const children=anchor.children??[];
    if(children.length&&children.every(c=>/^pi__subagents__tools__(?:send|spawn)$/u.test(c.name)))continue;
    for(const family of anchor.families??[]){
      if(!productFamily.test(family))continue;
      const refs=observed.get(family)??[];
      refs.push({threadId:anchor.threadId,callEntryId:anchor.callEntryId??null,resultEntryId:anchor.resultEntryId??null,entryId:anchor.entryId??null,outerToolName:anchor.outerToolName??null,children:children.map(c=>c.name)});
      observed.set(family,refs);
    }
  }
  const missing=[];
  for(const [family,refs] of observed){
    const candidates=[family,'arc-loop '+family].map(value=>value.toLowerCase());
    if(candidates.some(value=>known.has(value))||[...known].some(value=>value.endsWith(' '+family.toLowerCase())))continue;
    missing.push({family,candidate:'arc-loop '+family,count:refs.length,refs:refs.slice(0,12)});
  }
  return {completeness:result?.toolUsage?.completeness??null,declared,observed:[...observed.keys()].sort(),missing,completeButMissing:result?.toolUsage?.completeness==='complete'&&missing.length>0};
}
