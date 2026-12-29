import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as sensor from './evidence-binding.mjs';
const digest = 'a'.repeat(64);
const source = { inputSha256:digest };
const call = (id, ids) => ({ id, kind:'pi.assistant', toolCalls:ids.map(x=>({id:x,name:'codemode'})) });
const ret = (id, toolCallId) => ({ id, kind:'pi.tool-result', toolCallId, toolName:'codemode', isError:false });
const other = id => ({ id, kind:'pi.user' });
const thread = (id, entries) => ({ id, entries });
const audit = (...threads) => ({formatVersion:1,source,threads});
const ref=(entry,thread='1')=>({locator:`session:${thread}:${entry}`,summary:'Private selected summary not for computational tool'});
const row=(invocation,result,effect=[],effectState='verified',resultState='ok')=>({invocation:{state:'invoked',evidence:invocation},result:{state:resultState,evidence:result},effect:{state:effectState,evidence:effect}});
const candidate = (...tools) => ({source:{snapshotSha256:digest},toolUsage:{tools}});
const check=(a,r)=>sensor.auditEvidenceBinding(sensor.prepareEvidenceBindingInput([a],r));
const sourceA = audit(thread('1',[other('10'),call('11',['x']),ret('12','x'),call('13',['y']),ret('14','y'),other('15')]));
test('native evidence sensor is exposed for handover and assessment with exact generated input schema',()=>{
  const m=JSON.parse(readFileSync(new URL('../../tools.json',import.meta.url)));
  const s=m.tools.find(t=>t.id==='audit-evidence-binding');
  assert.deepEqual(s,{id:'audit-evidence-binding',role:'sensor',execution:'computational',purpose:s.purpose,inputSchema:sensor.EVIDENCE_BINDING_INPUT_SCHEMA,entry:'./evidence-binding',export:'auditEvidenceBinding',moments:['handover','assessment']});
});
test('real outer pair and intrinsic later same-thread effect order pass without claiming semantic success',()=>{
  const actual=check(sourceA,candidate(row([ref('11'),ref('12')],[ref('12')],[ref('15')])));
  assert.equal(actual.status,'ok'); assert.deepEqual(actual.rows,[{row:0,binding:'matched',effectOrder:'later-observed',codes:[]}]);
  assert.equal(actual.boundary,'outer-identity-and-observed-order-only');
});
test('tool record with another occurrence result is caught by actual identity, not same command name',()=>{
  const actual=check(sourceA,candidate(row([ref('11')],[ref('14')],[],'unknown')));
  assert.equal(actual.status,'mismatch');assert.ok(actual.rows[0].codes.includes('DIRECT_RESULT_MISMATCH'));
});
test('verified effect preceding invocation fails; equal and cross-thread order remain unknown',()=>{
  const a=audit(sourceA.threads[0],thread('2',[other('90')]));
  for(const [refs,status,order] of [[[ref('10')],'mismatch','before-invocation'],[[ref('12')],'unknown','unknown'],[[ref('90','2')],'unknown','unknown']]){
    const r=check(a,candidate(row([ref('11')],[ref('12')],refs)));
    assert.equal(r.status,status);assert.equal(r.rows[0].effectOrder,order);
  }
});
test('duplicates, missing result, missing locator, multiple possible pairs, and no invocations cannot appear green',()=>{
  for(const [entries,record] of [
    [[call('11',['x']),ret('12','x'),ret('13','x')],row([ref('11')],[ref('12')],[],'unknown')],
    [[call('11',['x'])],row([ref('11')],[ref('12')],[],'unknown')],
    [[call('11',['x','y']),ret('12','x'),ret('13','y')],row([ref('11')],[ref('12'),ref('13')],[],'unknown')],
    [[call('11',['x']),ret('12','x')],row([ref('11')],[ref('99')],[],'unknown')],
  ]) assert.equal(check(audit(thread('1',entries)),candidate(record)).status,'unknown');
  assert.equal(check(sourceA,candidate()).status,'unknown');
});
test('non-direct log followup does not become a direct result and supplemental readings are unknown, not semantic child proof',()=>{
  const r=check(sourceA,candidate(row([ref('11')],[ref('12'),ref('14')],[ref('15')])));
  assert.equal(r.status,'unknown');assert.equal(r.rows[0].binding,'matched');assert.ok(r.rows[0].codes.includes('SUPPLEMENTAL_RESULT_UNBOUND'));
});
test('projection transports only metadata and addresses, excludes candidate summaries and returns safe receipts without source IDs',()=>{
  const input=sensor.prepareEvidenceBindingInput([sourceA],candidate(row([ref('11')],[ref('12')],[ref('15')])));
  assert.doesNotMatch(JSON.stringify(input),/Private selected summary/);
  assert.equal(input.sourceSha256,digest);
  const output=sensor.auditEvidenceBinding(input);assert.match(output.candidateSha256,/^[a-f0-9]{64}$/);
  assert.doesNotMatch(JSON.stringify(output),/codemode|Private selected summary|"toolCallId"/);
  input.threads[0].entries[0].payload='sensitive-value';
  assert.throws(()=>sensor.auditEvidenceBinding(input),/^Error: INVALID_EVIDENCE_BINDING_INPUT$/);
});
test('cross-thread or non-tool result evidence cannot be pronounced a mismatched direct pair without comparable identity',()=>{
  const a=audit(sourceA.threads[0],thread('2',[call('21',['z']),ret('22','z')]));
  for(const refs of [[ref('22','2')],[ref('15')]]) assert.equal(check(a,candidate(row([ref('11')],refs,[],'unknown'))).status,'unknown');
});
test('partial opaque or inverted entry chronology cannot be inferred from array positions',()=>{
  const a=audit(thread('1',[other('20'),call('11',['x']),ret('12','x')]));
  assert.equal(check(a,candidate(row([ref('11')],[ref('12')],[ref('20')]))).rows[0].effectOrder,'unknown');
});
test('all stated invocation locators are accounted for; missing and unrelated supplemental invocations remain unknown',()=>{
  for(const refs of [[ref('11'),ref('99')],[ref('11'),ref('13')],[ref('11'),ref('14')],[ref('11'),{locator:'git:org/repo@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa:path.md#L1',summary:'unavailable to mechanic'}]]){
    const result=check(sourceA,candidate(row(refs,[ref('12')],[],'unknown')));
    assert.equal(result.status,'unknown');assert.ok(result.rows[0].codes.includes('SUPPLEMENTAL_INVOCATION_UNBOUND'));
  }
});
test('known distinct matched result is mismatch, unknown-ID orphan and ambiguous native results are unknown',()=>{
  for(const entries of [
    [call('11',['x']),ret('12','x'),ret('14',null)],
    [call('11',['x']),ret('12','x'),ret('14','orphan')],
    [call('11',['x']),ret('12','x'),call('13',['y']),ret('14','y'),ret('15','y')],
  ]) assert.equal(check(audit(thread('1',entries)),candidate(row([ref('11')],[ref('14')],[],'unknown'))).status,'unknown');
});
