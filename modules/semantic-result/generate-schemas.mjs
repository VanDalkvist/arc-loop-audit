// Developer-only generator; no network or dynamic source discovery.
import { writeFileSync } from 'node:fs';
import { semanticResultV1JsonSchema, domainMapV1JsonSchema } from './schema-v1.mjs';
for(const [name,generate] of [['result-v1.schema.json',semanticResultV1JsonSchema],['domain-map-v1.schema.json',domainMapV1JsonSchema]])writeFileSync(new URL(name,import.meta.url),JSON.stringify(generate(),null,2)+'\n');
