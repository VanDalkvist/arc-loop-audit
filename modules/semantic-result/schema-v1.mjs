// Version 1 shape contract. This is the single source for Effect runtime decoding
// and the generated JSON Schema artifacts. Semantic admission is separate.
import { Schema } from 'effect';
const token=Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]{0,79}$/u));
const text=(max)=>Schema.String.check(Schema.isMinLength(1),Schema.isMaxLength(max));
const repoPattern=/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/u;
const revision=Schema.String.check(Schema.isPattern(/^[a-f0-9]{40}$/u));
const digest=Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/u));
const list=(schema,max)=>Schema.Array(schema).check(Schema.isMaxLength(max));
const evidence=Schema.Struct({locator:text(500),summary:text(750)}).annotate({identifier:'EvidenceV1'});
const verdicts=['observed','partial','negative','not-observed','unknown','not-applicable','unsupported'];
const ability=Schema.Struct({id:token,criterion:text(600),label:text(400),stage:text(150),actor:text(100),entity:text(100),verdict:Schema.Literals(verdicts),reason:text(900),artifactEvidence:list(evidence,32),sessionEvidence:list(evidence,32),negative:list(evidence,32),correction:list(evidence,32)});
const definition=Schema.Struct({id:token,label:text(100),icon:Schema.optionalKey(text(20)),definition:text(400),source:text(500)}).annotate({identifier:'ScopedDefinitionV1'});
const usageStage=states=>Schema.Struct({state:Schema.Literals(states),evidence:list(evidence,32)});
const toolRecord=Schema.Struct({id:text(150),name:text(150),kind:Schema.Literals(['Guide','Sensor','Gate','Tool','external-command','unknown']),actor:text(100),release:Schema.optionalKey(text(100)),descriptor:Schema.optionalKey(text(400)),identityEvidence:list(evidence,32),mandate:usageStage(['directed','self-selected','unknown']),availability:usageStage(['listed','configured','available','discovered','unavailable','unknown']),invocation:usageStage(['invoked','not-invoked','unknown']),result:usageStage(['signal','ok','negative','unknown']),effect:usageStage(['verified','not-verified','ignored','unnecessary-duplicate','unknown'])});
const toolUsageSchema=Schema.Struct({scope:text(600),completeness:Schema.Literals(['complete','partial','unknown']),scopeEvidence:Schema.optionalKey(list(evidence,32)),tools:list(toolRecord,250)});
export const semanticResultV1Schema=Schema.Struct({toolUsage:Schema.optionalKey(toolUsageSchema),domainDefinitions:Schema.optionalKey(Schema.Struct({actors:list(definition,30),entities:list(definition,30)})),schemaVersion:Schema.Literal(1),source:Schema.Struct({repository:Schema.String.check(Schema.isPattern(repoPattern)),arc:Schema.String.check(Schema.isPattern(/^arc-\d{6}$/u)),revision,snapshotSha256:digest,evidenceScope:Schema.optionalKey(Schema.Literals(['public-git','authorized-session','mixed'])),auditId:Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,79}$/u)))}),abilities:list(ability,250),limitations:list(text(600),40)});

const labelEntry=kind=>Schema.Struct({label:text(100),icon:Schema.String.check(Schema.isMaxLength(20)),definition:text(400),source:text(500),kind:Schema.Literals(kind)});
const entityKey=Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9-]{0,79}$/u));
export const domainMapV1Schema=Schema.Struct({schemaVersion:Schema.Literal(1),actors:Schema.Record(token,labelEntry(['actor','unknown'])),entities:Schema.Record(entityKey,labelEntry(['domain','harness-role','agent-skill','harness-tool','none','unknown']))});
function jsonSchema(schema,id){
  const doc=Schema.toJsonSchemaDocument(schema,{onExcessProperty:'error'});
  return {$schema:'https://json-schema.org/draft/2020-12/schema',$id:id,...doc.schema,...(Object.keys(doc.definitions).length?{$defs:doc.definitions}:{})};
}
export function semanticResultV1JsonSchema(){return jsonSchema(semanticResultV1Schema,'urn:arc-loop-audit:semantic-result:v1');}
export function domainMapV1JsonSchema(){return jsonSchema(domainMapV1Schema,'urn:arc-loop-audit:domain-map:v1');}
