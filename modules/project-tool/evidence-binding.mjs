// A local mechanical signal before candidate handover. The producer owns pair matching;
// this consumer checks which of those exact outer pairs a candidate actually cites.
import { createHash } from 'node:crypto';
import { Schema } from 'effect';
import * as composition from 'pi-durable-audit/compose';

const Id = Schema.String.check(Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/u));
const Digest = Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/u));
const array = (schema,max) => Schema.Array(schema).check(Schema.isMaxLength(max));
const Point = Schema.Struct({threadId:Id,entryId:Id});
// Hash private free-form tool identifiers/names before transport. Equality is retained;
// no command, output, path or source prose is part of the sensor input.
const Entry = Schema.Struct({id:Id,kind:Schema.Literals(['pi.assistant','pi.tool-result','other']),
  toolCalls:array(Schema.Struct({id:Digest,name:Digest}),32),toolCallId:Schema.NullOr(Digest),
  toolName:Schema.NullOr(Digest),isError:Schema.NullOr(Schema.Boolean)});
const Thread = Schema.Struct({id:Id,metadataSourceSha256:Schema.NullOr(Digest),entries:array(Entry,32000)});
const Claim = Schema.Struct({row:Schema.Int.check(Schema.isGreaterThanOrEqualTo(0),Schema.isLessThan(250)),
  invocation:array(Point,32),result:array(Point,32),effect:array(Point,32),resultKnown:Schema.Boolean,
  effectVerified:Schema.Boolean,invocationOutsideSession:Schema.Boolean,resultOutsideSession:Schema.Boolean,effectOutsideSession:Schema.Boolean});
const Input = Schema.Struct({sourceSha256:Digest,candidateSha256:Digest,threads:array(Thread,32),claims:array(Claim,250)});
const decode = Schema.decodeUnknownSync(Input,{onExcessProperty:'error'});
const doc = Schema.toJsonSchemaDocument(Input,{onExcessProperty:'error'});
export const EVIDENCE_BINDING_INPUT_SCHEMA={...doc.schema,...(Object.keys(doc.definitions).length?{$defs:doc.definitions}:{})};
const sha = value=>createHash('sha256').update(value).digest('hex');
const canonical = value=>JSON.stringify(value,(_key,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v,2)+'\n';
const hashIdentifier = value=>typeof value==='string'&&value.length ? sha(value):null;
const invalid = ()=>new Error('INVALID_EVIDENCE_BINDING_INPUT');
const checked = value=>{try{return decode(value);}catch{throw invalid();}};
const point = /^session:([A-Za-z0-9][A-Za-z0-9._-]{0,127}):([A-Za-z0-9][A-Za-z0-9._-]{0,127})$/u;
const evidence = stage=>{
  const refs=[];let outside=false;
  if(!Array.isArray(stage?.evidence))throw invalid();
  for(const entry of stage.evidence){
    const m=point.exec(entry.locator);
    if(m)refs.push({threadId:m[1],entryId:m[2]});else outside=true;
  }
  return {refs,outside};
};

/** Project existing decoded/composed audits + canonical validated semantic candidate.
 * No additional owner input or agent-authored pair index/claim sidecar. References are
 * pulled from the actual candidate, and the digest binds its exact canonical JSON. */
export function prepareEvidenceBindingInput(audits,candidate){
  if(!Array.isArray(audits)||!audits.length||!candidate?.source||!Array.isArray(candidate.toolUsage?.tools))throw invalid();
  const threads=audits.flatMap(a=>{
    if(a?.formatVersion!==1||!Array.isArray(a.threads))throw invalid();
    return a.threads.map(t=>({id:t.id,metadataSourceSha256:a.source?.inputSha256??null,entries:t.entries.map(e=>({
      id:e.id,kind:e.kind==='pi.assistant'||e.kind==='pi.tool-result'?e.kind:'other',
      toolCalls:e.kind==='pi.assistant'?e.toolCalls.map(c=>({id:hashIdentifier(c.id),name:hashIdentifier(c.name)})):[],
      toolCallId:e.kind==='pi.tool-result'?hashIdentifier(e.toolCallId):null,
      toolName:e.kind==='pi.tool-result'?hashIdentifier(e.toolName):null,
      isError:e.kind==='pi.tool-result'&&typeof e.isError==='boolean'?e.isError:null,
    }))}));
  });
  const claims=candidate.toolUsage.tools.flatMap((t,row)=>{
    if(t.invocation.state!=='invoked')return [];
    const invocation=evidence(t.invocation),result=evidence(t.result),effect=evidence(t.effect);
    return [{row,invocation:invocation.refs,result:result.refs,effect:effect.refs,resultKnown:t.result.state!=='unknown',
      effectVerified:t.effect.state==='verified',invocationOutsideSession:invocation.outside,resultOutsideSession:result.outside,effectOutsideSession:effect.outside}];
  });
  return checked({sourceSha256:candidate.source.snapshotSha256,candidateSha256:sha(canonical(candidate)),threads,claims});
}

const key = (thread,id)=>`${thread}:${id}`;
const numeric = /^\d{1,16}$/u;
function positionMaps(threads){
  const entries = new Map(),positions = new Map();
  for(const t of threads){
    // Native producer queries ascending entry IDs and compose preserves the exact order.
    // Opaque IDs or nonascending projections are not proof of comparable chronology.
    const ordered=t.entries.every((e,i)=>numeric.test(e.id)&&(!i||BigInt(e.id)>BigInt(t.entries[i-1].id)));
    for(let i=0;i<t.entries.length;i++){
      const e=t.entries[i],k=key(t.id,e.id);
      entries.set(k,e);if(ordered)positions.set(k,i);
    }
  }
  return {entries,positions};
}
function oneClaim(c,pairs,positions){
  const codes=[];
  const refs = points=>new Set(points.map(p=>key(p.threadId,p.entryId)));
  const inv=refs(c.invocation),res=refs(c.result);
  const fromInvocation=pairs.filter(p=>p.callEntryIds?.some(id=>inv.has(key(p.threadId,id))));
  const matched=fromInvocation.filter(p=>p.state==='matched');
  const direct=matched.filter(p=>res.has(key(p.threadId,p.resultEntryId)));
  let binding='unknown',pair;
  if(c.resultKnown&&direct.length===1){
    binding='matched';pair=direct[0];
    if(res.size>1||c.resultOutsideSession)codes.push('SUPPLEMENTAL_RESULT_UNBOUND');
  }else if(c.resultKnown&&direct.length===0&&matched.length===1&&fromInvocation.length===1&&res.size&&
    c.result.every(r=>r.threadId===matched[0].threadId&&pairs.some(p=>p.state==='matched'&&p.threadId===r.threadId&&p.resultEntryId===r.entryId&&p.toolCallId!==matched[0].toolCallId))&&!c.resultOutsideSession){
    binding='mismatch';codes.push('DIRECT_RESULT_MISMATCH');pair=matched[0];
  }else{
    codes.push('DIRECT_PAIR_UNKNOWN');
    // Temporal impossibility can still be established by the unique actual invocation.
    if(matched.length===1&&fromInvocation.length===1)pair=matched[0];
  }
  // Multiple actual positive pairs, or ambiguous duplicate ids under the same invocation,
  // cannot be collapsed into one occurrence by selecting a nearby result.
  if(direct.length>1||fromInvocation.some(p=>p.state!=='matched')){
    binding='unknown';pair=undefined;if(!codes.includes('DIRECT_PAIR_UNKNOWN'))codes.push('DIRECT_PAIR_UNKNOWN');
  }
  if(pair&&(c.invocationOutsideSession||c.invocation.some(p=>p.threadId!==pair.threadId||![pair.callEntryId,pair.resultEntryId].includes(p.entryId))))codes.push('SUPPLEMENTAL_INVOCATION_UNBOUND');
  let effectOrder=c.effectVerified?'unknown':'not-claimed';
  if(c.effectVerified&&pair){
    const start=positions.positions.get(key(pair.threadId,pair.callEntryId));
    const end=positions.positions.get(key(pair.threadId,pair.resultEntryId));
    const observed=c.effect.map(p=>p.threadId===pair.threadId?positions.positions.get(key(p.threadId,p.entryId)):undefined);
    if(start!==undefined&&observed.some(n=>n!==undefined&&n<start)){
      effectOrder='before-invocation';codes.push('EFFECT_BEFORE_INVOCATION');
    }else if(binding==='matched'&&start!==undefined&&end!==undefined&&end>start&&observed.length&&
      observed.every(n=>n!==undefined&&n>end)&&!c.effectOutsideSession){effectOrder='later-observed';}
  }
  if(effectOrder==='unknown')codes.push('EFFECT_ORDER_UNKNOWN');
  return {row:c.row,binding,effectOrder,codes};
}

export function auditEvidenceBinding(payload){
  const input=checked(payload);
  // Lazy feature check: older producer releases remain valid for the original ATIF
  // adapter/report, but cannot claim this new mechanical signal.
  if(typeof composition.indexToolPairs!=='function')throw new Error('PAIR_INDEX_UNAVAILABLE');
  if(new Set(input.claims.map(c=>c.row)).size!==input.claims.length)throw invalid();
  const sourceIds=new Set(input.threads.map(t=>t.metadataSourceSha256).filter(Boolean));
  if(sourceIds.size>1)throw new Error('EVIDENCE_SOURCE_MISMATCH');
  let pairs;try{pairs=composition.indexToolPairs({formatVersion:1,threads:input.threads});}catch{throw invalid();}
  const positions=positionMaps(input.threads);
  const rows=input.claims.map(c=>oneClaim(c,pairs,positions));
  const counts={matched:0,mismatch:0,unknown:0};
  for(const r of rows){
    if(r.binding==='mismatch'||r.effectOrder==='before-invocation')counts.mismatch++;
    else if(r.binding==='unknown'||r.effectOrder==='unknown'||r.codes.length)counts.unknown++;
    else counts.matched++;
  }
  const status=counts.mismatch?'mismatch':counts.unknown||!rows.length?'unknown':'ok';
  return {tool:'audit-evidence-binding',status,boundary:'outer-identity-and-observed-order-only',
    sourceSha256:input.sourceSha256,candidateSha256:input.candidateSha256,
    metadataSha256:sha(canonical(input.threads)),metadataSourceSha256:sourceIds.size===1?[...sourceIds][0]:null,
    checkedClaims:rows.length,counts,rows};
}
