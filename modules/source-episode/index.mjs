// Local operator aid; deliberately not packed or exposed as a project tool.
// Producer owns matching; injected authorized Pi SDK reader owns source access.
import {indexToolPairs} from 'pi-durable-audit/compose';

const fail=code=>{throw new Error(code);};
const key=(threadId,entryId)=>JSON.stringify([String(threadId),String(entryId)]);
const digest=/^[a-f0-9]{64}$/u;
const locator=(threadId,entryId)=>`session:${threadId}:${entryId}`;
const validId=value=>typeof value==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/u.test(value);
const models=entry=>Array.isArray(entry.model)?entry.model:[];
const contents=model=>Array.isArray(model.content)?model.content:[];
const copy=value=>structuredClone(value);

/** A bounded native source view for one authorized frozen input.
 * `audits`: existing decoded/composed metadata; `scope`: checked thread ranges,
 * inclusive [firstEntryId,lastEntryId] of the *same* metadata sequence;
 * `readEntry`: injected SDK conversation.entries exact-address adapter, local only.
 * No filesystem, new capture/pair index, classification, serialization or network.
 * Keep this view in the reader process; do not emit source payload as a receipt. */
export function createSourceReview({audits,scope,readEntry}){
  if(typeof readEntry!=='function'||!Array.isArray(audits)||!audits.length||!Array.isArray(scope)||!scope.length)fail('SOURCE_SCOPE_INVALID');
  const hashes=new Set(audits.map(a=>a?.source?.inputSha256));
  if(hashes.size!==1||!digest.test([...hashes][0]??''))fail('SOURCE_SCOPE_INVALID');
  const threads=new Map(),index=[];
  for(const audit of audits){
    if(audit?.formatVersion!==1||!Array.isArray(audit.threads))fail('SOURCE_SCOPE_INVALID');
    for(const thread of audit.threads){
      if(!validId(thread.id)||threads.has(thread.id))fail('SOURCE_SCOPE_INVALID');
      threads.set(thread.id,thread);
    }
    index.push(...indexToolPairs(audit));
  }
  const allowed=new Map(),positions=new Map(),selectedThreads=new Set(),orderedThreads=new Set();
  for(const select of scope){
    const {threadId,ranges}=select??{},thread=threads.get(threadId);
    if(!thread||selectedThreads.has(threadId)||!Array.isArray(ranges)||!ranges.length)fail('SOURCE_SCOPE_INVALID');
    selectedThreads.add(threadId);
    const entries=thread.entries,where=new Map(entries.map((e,i)=>[e.id,i]));
    if(where.size!==entries.length)fail('SOURCE_SCOPE_INVALID');
    if(entries.every((e,i)=>/^\d{1,16}$/u.test(e.id)&&(!i||BigInt(e.id)>BigInt(entries[i-1].id))))orderedThreads.add(threadId);
    for(const range of ranges){
      if(!Array.isArray(range)||range.length!==2)fail('SOURCE_SCOPE_INVALID');
      const first=where.get(range[0]),last=where.get(range[1]);
      if(first===undefined||last===undefined||first>last)fail('SOURCE_SCOPE_INVALID');
      for(let pos=first;pos<=last;pos++){
        const e=entries[pos];if(!validId(e.id))fail('SOURCE_SCOPE_INVALID');
        const address=key(threadId,e.id);allowed.set(address,e);positions.set(address,pos);
      }
    }
  }
  const pairs=index.filter(p=>p.state==='matched'&&orderedThreads.has(p.threadId)&&allowed.has(key(p.threadId,p.callEntryId))&&allowed.has(key(p.threadId,p.resultEntryId))&&positions.get(key(p.threadId,p.callEntryId))<positions.get(key(p.threadId,p.resultEntryId)));
  const byPair=new Map(pairs.map(p=>[key(p.threadId,p.toolCallId),p]));
  const cache=new Map();let sourceReads=0,reusedReads=0;
  async function exact(threadId,entryId,kind){
    const address=key(threadId,entryId);
    if(allowed.get(address)?.kind!==kind)fail('SOURCE_SCOPE_NOT_ALLOWED');
    if(cache.has(address))reusedReads++;
    else{
      sourceReads++;
      cache.set(address,Promise.resolve().then(()=>readEntry({threadId:String(threadId),entryId:String(entryId)})).then(entry=>{
        if(!entry||String(entry.id)!==String(entryId)||String(entry.conversationId)!==String(threadId)||entry.kind!==kind)fail('SOURCE_PAIR_MISMATCH');
        return entry;
      }).catch(()=>{cache.delete(address);fail('SOURCE_PAIR_UNAVAILABLE');}));
    }
    return cache.get(address);
  }
  // Safe metadata leads, not a census of semantic failures or all tool usage.
  function listPairs({threadId,toolName,wrapperErrorsOnly=false}={}){
    return pairs.filter(p=>(threadId===undefined||p.threadId===String(threadId))&&(toolName===undefined||p.toolName===toolName)&&(!wrapperErrorsOnly||p.isError===true)).sort((a,b)=>a.threadId.localeCompare(b.threadId)||positions.get(key(a.threadId,a.callEntryId))-positions.get(key(b.threadId,b.callEntryId))).map(copy);
  }
  async function readPair({threadId,toolCallId}){
    const p=byPair.get(key(threadId,toolCallId));if(!p)fail('SOURCE_SCOPE_NOT_ALLOWED');
    const [input,output]=await Promise.all([exact(p.threadId,p.callEntryId,'pi.assistant'),exact(p.threadId,p.resultEntryId,'pi.tool-result')]);
    const calls=models(input).flatMap(contents).filter(c=>c.type==='toolCall'&&c.id===p.toolCallId);
    const results=models(output).filter(m=>m.role==='toolResult'&&m.toolCallId===p.toolCallId);
    if(calls.length!==1||results.length!==1||calls[0].name!==p.toolName||results[0].toolName!==p.toolName)fail('SOURCE_PAIR_MISMATCH');
    return {invocation:{locator:locator(p.threadId,p.callEntryId),call:copy(calls[0])},response:{locator:locator(p.threadId,p.resultEntryId),result:copy(results[0])}};
  }
  return Object.freeze({
    pairs:listPairs,readPair,
    // Literal native source navigation only. A matching substring is a lead,
    // not a semantic classification. No raw payload leaves this operation.
    async findPairs({threadId,toolName,field,contains,maxPairs}){
      if(!['invocation','response'].includes(field)||typeof contains!=='string'||!contains.length||contains.length>500||!Number.isInteger(maxPairs)||maxPairs<1||maxPairs>1000)fail('SOURCE_QUERY_INVALID');
      const candidates=listPairs({threadId,toolName}),matches=[];let unresolved=0,examined=0;
      for(const p of candidates.slice(0,maxPairs)){
        examined++;
        try{const episode=await readPair(p);const value=field==='invocation'?episode.invocation.call.arguments:episode.response.result.content;
          if((JSON.stringify(value)??'').includes(contains))matches.push(p);
        }catch{unresolved++;}
      }
      return {matches,examined,remaining:candidates.length-examined,unresolved};
    },
    // The native producer sequence is the fact; Git publication timestamps and
    // cross-thread entry IDs cannot establish exact local implementation order.
    order(a,b){
      if(a?.threadId!==b?.threadId||!orderedThreads.has(a?.threadId))return 'unknown';
      const x=positions.get(key(a.threadId,a.entryId)),y=positions.get(key(b.threadId,b.entryId));
      return x===undefined||y===undefined?'unknown':x===y?'same':x<y?'before':'after';
    },
    async readInput({threadId,entryId}){
      const entry=await exact(threadId,entryId,'pi.harness.input');
      return {locator:locator(threadId,entryId),author:copy(entry.data?.author),messages:copy(models(entry).filter(m=>m.role==='user'))};
    },
    // Existing producer metadata already describes input authors and own
    // terminal assistant entries. Return addresses only, no source content.
    messageLeads(){
      const out=[];
      for(const select of scope){const thread=threads.get(select.threadId);for(const e of thread.entries){
        if(!allowed.has(key(thread.id,e.id)))continue;
        if(e.kind==='pi.harness.input')out.push({threadId:thread.id,entryId:e.id,kind:e.kind,authorKind:e.authorKind??null,authorConversationId:e.authorConversationId??null});
        else if(e.kind==='pi.assistant'&&e.toolCalls?.length===0)out.push({threadId:thread.id,entryId:e.id,kind:e.kind,stopReason:e.stopReason??null});
      }}return out;
    },
    async readAssistantReply({threadId,entryId}){
      const e=allowed.get(key(threadId,entryId));if(e?.kind!=='pi.assistant'||e.toolCalls?.length!==0)fail('SOURCE_SCOPE_NOT_ALLOWED');
      const entry=await exact(threadId,entryId,'pi.assistant');
      return {locator:locator(threadId,entryId),messages:models(entry).filter(m=>m.role==='assistant').map(m=>({content:copy(contents(m).filter(c=>c.type==='text'))}))};
    },
    unresolvedPairs(){
      return index.filter(p=>[...p.callEntryIds,...p.resultEntryIds].some(id=>allowed.has(key(p.threadId,id)))&&!byPair.has(key(p.threadId,p.toolCallId))).map(copy);
    },
    stats(){return {sourceReads,reusedReads};},
  });
}
