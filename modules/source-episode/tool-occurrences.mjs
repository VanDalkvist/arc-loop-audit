// Same private native pair/lead view: never turn a shell literal into an executed tool.
// Direct registered interface names come from an actual native registration/listing;
// source-derived historical role identities are only candidate names for unresolved wrappers.
const kinds={guide:'Guide',sensor:'Sensor',gate:'Gate',tool:'Tool'};
const refs=xs=>new Set((xs??[]).map(x=>x.locator));
const pairKey=(a,name)=>JSON.stringify([a.threadId,a.callEntryId,a.resultEntryId,name]);
const safe=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/u.test(x);
const stage=(state,evidence=[])=>({state,evidence});
const loc=(a,id)=>`session:${a.threadId}:${id}`;
const named=(name)=>name.startsWith('arc-loop ')?name.slice(9):name;
function rowMatches(t,a,name){const inv=refs(t.invocation?.evidence),res=refs(t.result?.evidence);return named(t.name)===named(name)&&inv.has(loc(a,a.callEntryId))&&res.has(loc(a,a.resultEntryId));}
const commandFamily=/^(?:arc (?:create|plan|assign|observe|verify|assess|check)|tools (?:add|list|disable|enable|archive|remove)|memory (?:show|archive|list)|vision (?:review|compare)|prepare)$/u;
/** Source-local inventory seed + narrow missing-tool closure. No file IO, new
 * format, semantic verdict, guessed actor, child result attribution or universal
 * mandate/effect. Every seed is an existing semantic result tool record. */
export function toolOccurrenceSeeds({anchors,registeredCalls={},roleCandidates={},actors={},result}){
  const seeds=[],unresolved=[],missing=[],seen=new Set();
  const abilities=result?.abilities??[],tools=result?.toolUsage?.tools??[];
  for(const a of anchors){if(!a.callEntryId||!a.resultEntryId)continue;
    const pair=[loc(a,a.callEntryId),loc(a,a.resultEntryId)];
    const candidates=new Map();
    const add=(name,kind,proof)=>{const prev=candidates.get(name);if(!prev||proof!=='literal-lead')candidates.set(name,{name,kind,proof});};
    const direct=registeredCalls[a.outerToolName];if(direct&&safe(direct.id)&&kinds[direct.role])add(direct.id,kinds[direct.role],'direct-native');
    for(const child of a.children??[]){if(!['ok','error'].includes(child.status))continue;const d=registeredCalls[child.name];if(d&&safe(d.id)&&kinds[d.role])add(d.id,kinds[d.role],'typed-child');
      if(/^pi__subagents__tools__(?:send|spawn)$/u.test(child.name))add(child.name,'Tool','typed-child');}
    for(const family of a.families??[]){if(commandFamily.test(family))add('arc-loop '+family,'Tool','literal-lead');
      if(kinds[roleCandidates[family]]&&safe(family)&&(a.families??[]).some(f=>f==='arc check'||f==='tools call'||f.startsWith('tools call ')))add(family,kinds[roleCandidates[family]],'literal-lead');}
    const relevant=abilities.filter(x=>['sessionEvidence','negative','correction'].some(k=>{const s=refs(x[k]);return pair.some(p=>s.has(p));})).map(x=>x.id);
    for(const c of candidates.values()){const key=pairKey(a,c.name);if(seen.has(key))continue;seen.add(key);const matching=tools.find(t=>rowMatches(t,a,c.name));
      if(c.proof==='literal-lead'){if(matching)continue;const lead={key,name:c.name,kind:c.kind,pair,proof:c.proof,abilityIds:relevant};unresolved.push(lead);if(relevant.length)missing.push(lead);continue;}
      if(matching)continue;
      const invocation={locator:pair[0],summary:c.proof==='direct-native'?'Exact registered native invocation.':'Exact typed nested invocation; child result is not independently attributed.'};
      const response={locator:pair[1],summary:'Matched outer native response; semantic result not inferred.'};
      // Even native wrapper success does not prove a semantic result/effect.
      seeds.push({id:c.name,name:c.name,kind:c.kind,actor:actors[a.threadId]??'unknown',identityEvidence:[invocation],mandate:stage('unknown'),availability:stage('unknown'),invocation:stage('invoked',[invocation]),result:stage('unknown',[response]),effect:stage('unknown')});
      if(relevant.length)missing.push({key,name:c.name,kind:c.kind,pair,proof:c.proof,abilityIds:relevant});
    }
  }
  return {seeds,unresolved,missing};
}
