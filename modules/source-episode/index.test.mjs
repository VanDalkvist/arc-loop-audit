import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSourceReview} from './index.mjs';
const sha='a'.repeat(64), threadId='10';
const metadata=(id,kind,extra={})=>({id:String(id),kind,...extra});
const entries=[metadata(1,'pi.harness.input'),metadata(2,'pi.assistant',{toolCalls:[{id:'one',name:'tool'},{id:'two',name:'tool'}]}),metadata(3,'pi.tool-result',{toolCallId:'one',toolName:'tool',isError:false}),metadata(4,'pi.tool-result',{toolCallId:'two',toolName:'tool',isError:true}),metadata(5,'pi.harness.input')];
const audit={formatVersion:1,source:{inputSha256:sha},threads:[{id:threadId,entries}]};
const input=(id)=>({id,conversationId:10,kind:'pi.harness.input',data:{author:{kind:'conversation',conversationId:9}},model:[{role:'user',content:[{type:'text',text:'synthetic directed action'}]}]});
const call=(id,args)=>({type:'toolCall',id,name:'tool',arguments:args});
const result=(id,toolCallId,isError)=>({id,conversationId:10,kind:'pi.tool-result',model:[{role:'toolResult',toolCallId,toolName:'tool',isError,content:[{type:'text',text:'synthetic response'}]}]});
const records=new Map([[1,input(1)],[2,{id:2,conversationId:10,kind:'pi.assistant',model:[{role:'assistant',content:[{type:'thinking',thinking:'not selected'},call('one',{subcase:'first'}),call('two',{subcase:'second'})]}]}],[3,result(3,'one',false)],[4,result(4,'two',true)],[5,input(5)]]);
function fixture({scope=[{threadId,ranges:[['1','5']]}],source=records,audits=[audit]}={}){
  const reads=[];
  const review=createSourceReview({audits,scope,readEntry:async p=>{reads.push(p);return source.get(Number(p.entryId));}});
  return {review,reads};
}
const select=toolCallId=>({threadId,toolCallId});
test('native model exact selected invocation and response separated, cache reused by shared assistant entry',async()=>{
  const {review,reads}=fixture();
  const a=await review.readPair(select('one')),b=await review.readPair(select('two'));
  assert.equal(a.invocation.locator,'session:10:2');assert.equal(a.invocation.call.arguments.subcase,'first');assert.equal(a.response.locator,'session:10:3');assert.equal(a.response.result.toolCallId,'one');assert.equal(b.invocation.call.arguments.subcase,'second');assert.equal(b.response.result.toolCallId,'two');
  assert.doesNotMatch(JSON.stringify(a),/not selected|second/);assert.equal(reads.length,3);await review.readPair(select('one'));assert.equal(reads.length,3);assert.equal(review.stats().sourceReads,3);assert.equal(review.stats().reusedReads,3);
  assert.equal(review.pairs({wrapperErrorsOnly:true}).length,1);assert.equal(review.pairs({wrapperErrorsOnly:true})[0].toolCallId,'two');assert.equal(review.pairs({toolName:'absent'}).length,0);
});
test('never admit neighboring result, wrong native toolCallId, wrong kind, wrong thread, duplicate tool call',async()=>{
  const variants=[result(4,'one',false),result(3,'other',false),{...result(3,'one',false),conversationId:99},{...result(3,'one',false),kind:'pi.assistant'},{...result(3,'one',false),model:[...result(3,'one',false).model,...result(3,'one',false).model]}];
  for(const wrong of variants){const {review}=fixture({source:new Map(records).set(3,wrong)});await assert.rejects(review.readPair(select('one')),/SOURCE_PAIR/);}
});
test('explicit bounded scope cannot read another thread, excluded result, input outside scope or arbitrary locator',async()=>{
  const {review,reads}=fixture({scope:[{threadId,ranges:[['1','3']]}]});
  assert.deepEqual(review.pairs().map(p=>p.toolCallId),['one']);
  await assert.rejects(review.readPair(select('two')),/SOURCE_SCOPE/);await assert.rejects(review.readPair({threadId:'99',toolCallId:'one'}),/SOURCE_SCOPE/);await assert.rejects(review.readInput({threadId,entryId:'5'}),/SOURCE_SCOPE/);await assert.rejects(review.readInput({threadId,entryId:'2'}),/SOURCE_SCOPE/);assert.equal(reads.length,0);
  const mandate=await review.readInput({threadId,entryId:'1'});assert.equal(mandate.locator,'session:10:1');assert.equal(mandate.author.kind,'conversation');assert.match(mandate.messages[0].content[0].text,/directed/);
});
test('invalid source, reversed range or reversed native call/result metadata are not passed as facts',async()=>{
  assert.throws(()=>fixture({audits:[{...audit,source:{inputSha256:null}}]}),/SOURCE_SCOPE/);assert.throws(()=>fixture({scope:[{threadId,ranges:[['4','1']]}]}),/SOURCE_SCOPE/);
  const bad={...audit,threads:[{id:threadId,entries:[entries[0],entries[2],entries[1],entries[3],entries[4]]}]};const {review}=fixture({audits:[bad]});await assert.rejects(review.readPair(select('one')),/SOURCE_SCOPE/);
});

test('bounded literal lookup searches selected source fields only, never converts match or wrapper success into semantic verdict',async()=>{
  const {review,reads}=fixture();
  const found=await review.findPairs({threadId,toolName:'tool',field:'invocation',contains:'second',maxPairs:2});
  assert.deepEqual(found.matches.map(p=>p.toolCallId),['two']);assert.equal(found.examined,2);assert.equal(found.remaining,0);assert.equal(found.unresolved,0);assert.equal(reads.length,3);
  const response=await review.findPairs({threadId,field:'response',contains:'synthetic response',maxPairs:1});assert.equal(response.matches.length,1);assert.equal(response.remaining,1);assert.equal(reads.length,3);
  await assert.rejects(review.findPairs({threadId,field:'reasoning',contains:'anything',maxPairs:1}),/SOURCE_QUERY_INVALID/);
});
test('same-thread native order uses exact scoped metadata addresses; cross-thread and excluded locations unknown',()=>{
  const {review}=fixture({scope:[{threadId,ranges:[['1','4']]}]});const at=entryId=>({threadId,entryId});
  assert.equal(review.order(at('2'),at('4')),'before');assert.equal(review.order(at('4'),at('2')),'after');assert.equal(review.order(at('4'),at('4')),'same');assert.equal(review.order(at('4'),at('5')),'unknown');assert.equal(review.order(at('4'),{threadId:'99',entryId:'3'}),'unknown');
});

test('native numeric metadata contradiction is not admitted from array position alone',async()=>{
  const reversed={...audit,threads:[{id:threadId,entries:[entries[0],{...entries[1],id:'3'},{...entries[2],id:'2'},entries[3],entries[4]]}]};
  const {review}=fixture({audits:[reversed]});assert.equal(review.order({threadId,entryId:'3'},{threadId,entryId:'2'}),'unknown');assert.deepEqual(review.pairs(),[]);await assert.rejects(review.readPair(select('one')),/SOURCE_SCOPE/);
});
