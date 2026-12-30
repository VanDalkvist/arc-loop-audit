// Pure change-reconciliation and capability-definition shapes. No IO, database,
// session reader, LLM or network. Evidence, checks and admission stay with the
// caller; this module binds the versioned inventory, dispositions and capabilities.
import { Schema } from 'effect';
import { createHash } from 'node:crypto';

export const RECONCILIATION_SCHEMA_VERSION = 1;
export const CHANGE_KINDS = Object.freeze(['promise', 'criterion', 'vision', 'diff', 'interface', 'result']);
export const BASIS_KINDS = Object.freeze(['existing-criterion', 'new-capability', 'excluded']);
export const APPLICABILITY_VERDICTS = Object.freeze(['not-applicable', 'observed', 'partial', 'negative', 'unknown']);

const text = max => Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(max));
const list = (schema, max) => Schema.Array(schema).check(Schema.isMaxLength(max));
const repoPattern = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/u;
const revision = Schema.String.check(Schema.isPattern(/^[a-f0-9]{40}$/u));
const digest = Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/u));
const arc = Schema.String.check(Schema.isPattern(/^arc-\d{6}$/u));
const safeId = Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]{0,79}$/u));
const changeId = Schema.String.check(Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._:/#@-]{0,239}$/u));

export const evidenceSchema = Schema.Struct({ locator: text(500), summary: text(750) }).annotate({ identifier: 'ReconciliationEvidence' });
export const changeSchema = Schema.Struct({ id: changeId, kind: Schema.Literals(CHANGE_KINDS), summary: text(700), evidence: list(evidenceSchema, 8) }).annotate({ identifier: 'ReconciliationChange' });
export const inventorySchema = Schema.Struct({
  schemaVersion: Schema.Literal(RECONCILIATION_SCHEMA_VERSION),
  repository: Schema.String.check(Schema.isPattern(repoPattern)),
  arc,
  revision,
  baseRevision: Schema.optionalKey(revision),
  inventorySha256: digest,
  changes: list(changeSchema, 500)
}).annotate({ identifier: 'ReconciliationInventory' });
export const versionBoundarySchema = Schema.Struct({
  repository: Schema.String.check(Schema.isPattern(repoPattern)),
  introducedRevision: revision,
  introducedTag: Schema.optionalKey(text(100)),
  basis: list(evidenceSchema, 8)
}).annotate({ identifier: 'CapabilityVersionBoundary' });
export const applicabilitySchema = Schema.Struct({
  arc,
  verdict: Schema.Literals(APPLICABILITY_VERDICTS),
  reason: text(600),
  evidence: list(evidenceSchema, 8)
}).annotate({ identifier: 'CapabilityApplicability' });
export const capabilitySchema = Schema.Struct({
  id: safeId,
  criterion: text(600),
  label: text(400),
  meaning: text(700),
  stage: text(150),
  actor: text(100),
  entity: text(100),
  versionBoundary: versionBoundarySchema,
  primaryEvidence: list(evidenceSchema, 8),
  applicability: list(applicabilitySchema, 50)
}).annotate({ identifier: 'AuditCapability' });
export const capabilityRegistrySchema = Schema.Struct({
  schemaVersion: Schema.Literal(1),
  capabilities: list(capabilitySchema, 50)
}).annotate({ identifier: 'CapabilityRegistryV1' });
export const dispositionSchema = Schema.Struct({
  changeId,
  basis: Schema.Literals(BASIS_KINDS),
  criterionId: Schema.optionalKey(text(100)),
  capabilityId: Schema.optionalKey(safeId),
  reason: text(600),
  evidence: list(evidenceSchema, 8)
}).annotate({ identifier: 'ReconciliationDisposition' });
export const reconciliationSchema = Schema.Struct({
  inventory: inventorySchema,
  changes: list(dispositionSchema, 500),
  capabilities: list(capabilitySchema, 30)
}).annotate({ identifier: 'ReconciliationV1' });

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
export function canonicalJson(value) {
  return Array.isArray(value)
    ? value.map(canonicalJson)
    : value !== null && typeof value === 'object'
      ? Object.fromEntries(Object.keys(value).sort(compare).map(key => [key, canonicalJson(value[key])]))
      : value;
}
export function sha256Text(value) {
  return createHash('sha256').update(value).digest('hex');
}
export function inventoryDigest(inventory) {
  const { inventorySha256: _ignored, ...body } = inventory;
  return sha256Text(JSON.stringify(canonicalJson(body), null, 2) + '\n');
}
export function normalizeInventory(raw) {
  let inventory;
  try {
    inventory = Schema.decodeUnknownSync(inventorySchema, { onExcessProperty: 'error' })(raw);
  } catch {
    throw new Error('INVALID_RECONCILIATION_INVENTORY');
  }
  const changes = [...inventory.changes]
    .map(change => ({ ...change, evidence: [...change.evidence].sort((a, b) => compare(JSON.stringify(canonicalJson(a)), JSON.stringify(canonicalJson(b)))) }))
    .sort((a, b) => compare(a.id, b.id));
  const body = { ...inventory, changes };
  const expected = inventoryDigest(body);
  if (body.inventorySha256 !== expected) throw new Error('INVENTORY_DIGEST_MISMATCH');
  if (new Set(changes.map(change => change.id)).size !== changes.length) throw new Error('DUPLICATE_CHANGE_ID');
  return canonicalJson(body);
}
export function normalizeCapabilityRegistry(raw) {
  let registry;
  try {
    registry = Schema.decodeUnknownSync(capabilityRegistrySchema, { onExcessProperty: 'error' })(raw);
  } catch {
    throw new Error('INVALID_CAPABILITY_REGISTRY');
  }
  const capabilities = [...registry.capabilities].map(capability => ({
    ...capability,
    primaryEvidence: [...capability.primaryEvidence].sort((a, b) => compare(JSON.stringify(canonicalJson(a)), JSON.stringify(canonicalJson(b)))),
    versionBoundary: {
      ...capability.versionBoundary,
      basis: [...capability.versionBoundary.basis].sort((a, b) => compare(JSON.stringify(canonicalJson(a)), JSON.stringify(canonicalJson(b))))
    },
    applicability: [...capability.applicability]
      .map(entry => ({ ...entry, evidence: [...entry.evidence].sort((a, b) => compare(JSON.stringify(canonicalJson(a)), JSON.stringify(canonicalJson(b)))) }))
      .sort((a, b) => compare(a.arc, b.arc))
  })).sort((a, b) => compare(a.id, b.id));
  if (new Set(capabilities.map(capability => capability.id)).size !== capabilities.length) throw new Error('DUPLICATE_CAPABILITY_ID');
  for (const capability of capabilities) if (new Set(capability.applicability.map(entry => entry.arc)).size !== capability.applicability.length) throw new Error('DUPLICATE_APPLICABILITY_ARC');
  return canonicalJson({ ...registry, capabilities });
}
export function capabilityKey(capability) {
  return JSON.stringify(canonicalJson({
    id: capability.id,
    criterion: capability.criterion,
    label: capability.label,
    meaning: capability.meaning,
    stage: capability.stage,
    actor: capability.actor,
    entity: capability.entity,
    versionBoundary: capability.versionBoundary,
    primaryEvidence: capability.primaryEvidence,
    applicability: capability.applicability
  }));
}
