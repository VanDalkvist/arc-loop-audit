// Developer-only generator; no network or dynamic source discovery.
import { writeFileSync } from 'node:fs';
import { semanticResultV1JsonSchema, domainMapV1JsonSchema } from './schema-v1.mjs';
import { semanticResultV2JsonSchema } from './schema-v2.mjs';
import { semanticResultV3JsonSchema, capabilityRegistryV1JsonSchema } from './schema-v3.mjs';
for(const [name,generate] of [
  ['result-v1.schema.json',semanticResultV1JsonSchema],
  ['result-v2.schema.json',semanticResultV2JsonSchema],
  ['result-v3.schema.json',semanticResultV3JsonSchema],
  ['capability-registry-v1.schema.json',capabilityRegistryV1JsonSchema],
  ['domain-map-v1.schema.json',domainMapV1JsonSchema]
])writeFileSync(new URL(name,import.meta.url),JSON.stringify(generate(),null,2)+'\n');
