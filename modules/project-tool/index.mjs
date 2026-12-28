import { createHash } from "node:crypto";
import { Schema } from "effect";
import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  ATIF_SCHEMA_VERSION,
  canonicalJson,
  decodeAtifAuditDocument,
} from "pi-durable-audit/schema";

export const TOOL_ID = "audit-atif";
export const SENSOR_RESULT_SCHEMA = "arc-loop-audit.atif-sensor-result";
export const SENSOR_RESULT_SCHEMA_VERSION = 1;
export const MAX_ATIF_INPUT_LENGTH = 4_000_000;
export const MAX_ATIF_RECORDS = 12_000;

export class AtifSensorError extends Error {
  constructor(code, findings = []) {
    super(code);
    this.name = "AtifSensorError";
    this.code = code;
    this.findings = findings;
  }
}

const AtifInput = Schema.Struct({
  atif: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxLength(MAX_ATIF_INPUT_LENGTH),
  ),
});
const decodeInput = Schema.decodeUnknownSync(AtifInput, { onExcessProperty: "error" });
const inputDocument = Schema.toJsonSchemaDocument(AtifInput, { onExcessProperty: "error" });
export const TOOL_INPUT_SCHEMA = {
  ...inputDocument.schema,
  ...(Object.keys(inputDocument.definitions).length > 0 ? { $defs: inputDocument.definitions } : {}),
};

const sha256Hex = (text) => createHash("sha256").update(text).digest("hex");
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

// Strict metadata-only privacy policy on top of the official ATIF schema and the
// producer's Effect Schema decoder. The ATIF schema permits content/raw fields
// and the extension schema permits general strings; this adapter fails closed
// before decoding output can be returned.
const ATIF_RECORD_KEYS = Object.freeze({
  meta: ["type", "meta"],
  trajectory: ["type", "trajectory_id", "session_id", "trajectory"],
  step: ["type", "trajectory_id", "step"],
});
const ATIF_NESTED_KEYS = Object.freeze({
  meta: ["schema_version", "document_type", "create_time", "extensions"],
  trajectory: [
    "parent_trajectory_id",
    "parent_reason",
    "status",
    "start_time",
    "end_time",
    "step_count",
    "first_step_id",
    "agent",
    "final_metrics",
    "modified_fields",
    "extensions",
  ],
  agent: ["name"],
  final_metrics: [
    "total_input_tokens",
    "total_output_tokens",
    "total_cache_read_tokens",
    "total_cache_write_tokens",
    "total_reasoning_tokens",
    "total_cost_usd",
    "cost_source",
    "total_steps",
    "total_llm_calls",
    "total_duration_ms",
  ],
  step: [
    "step_id",
    "source",
    "start_time",
    "end_time",
    "stop_reason",
    "compaction",
    "actions",
    "metrics",
    "modified_fields",
    "extensions",
  ],
  compaction: ["trigger"],
  action: [
    "action_id",
    "type",
    "name",
    "errored",
    "start_time",
    "end_time",
    "modified_fields",
    "extensions",
    "metrics",
  ],
  metrics: [
    "input_tokens",
    "output_tokens",
    "cache_read_tokens",
    "cache_write_tokens",
    "reasoning_tokens",
    "cost_usd",
    "cost_source",
    "retry_count",
    "time_to_first_token_ms",
    "duration_ms",
  ],
});

const SAFE_TOKEN = /^[A-Za-z0-9._:@+\-\[\]]+$/u;
const CREDENTIAL_PATTERNS = [
  /(?:^|[._-])(?:sk|pk|rk)[-_](?:live|test|proj)/iu,
  /^(?:ghp|gho|ghu|ghs|ghr)_/u,
  /^github_pat_/iu,
  /^xox[baprs]-/iu,
  /AKIA[0-9A-Z]{16}/u,
  new RegExp("-".repeat(5) + "BEGIN "),
  /PRIVATE KEY/u,
  /Bearer\s/iu,
  /(?:password|passwd|api[_-]?key)\s*[:=]/iu,
  /CANARY/iu,
];

function safeMetadataString(value) {
  if (typeof value !== "string" || value.length === 0 || value.length > 256) return false;
  if (/[\s\\~]/u.test(value) || value.includes("..") || /^[A-Za-z]:/u.test(value)) return false;
  if (value.startsWith("/") || value.endsWith("/") || value.includes("//")) return false;
  for (const part of value.split("/")) {
    if (!SAFE_TOKEN.test(part)) return false;
  }
  for (const pattern of CREDENTIAL_PATTERNS) {
    if (pattern.test(value)) return false;
  }
  return true;
}

function checkStringValues(value, add) {
  if (typeof value === "string") {
    if (!safeMetadataString(value)) add("PRIVACY_UNSAFE_METADATA_VALUE");
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) checkStringValues(item, add);
    return;
  }
  if (!isObject(value)) return;
  for (const [key, nested] of Object.entries(value)) {
    if (key !== ATIF_AUDIT_EXTENSION_NAMESPACE && !safeMetadataString(key)) {
      add("PRIVACY_UNSAFE_METADATA_VALUE");
    }
    checkStringValues(nested, add);
  }
}

function checkKeys(value, allowed, add) {
  if (!isObject(value)) {
    add("PRIVACY_FIELD_FORBIDDEN");
    return false;
  }
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) add("PRIVACY_FIELD_FORBIDDEN");
  }
  return true;
}

function checkExtensions(value, add) {
  if (!isObject(value)) {
    add("PRIVACY_EXTENSION_NAMESPACE");
    return;
  }
  for (const [namespace, payload] of Object.entries(value)) {
    if (namespace !== ATIF_AUDIT_EXTENSION_NAMESPACE) {
      add("PRIVACY_EXTENSION_NAMESPACE");
      continue;
    }
    if (!isObject(payload)) {
      add("PRIVACY_EXTENSION_NAMESPACE");
      continue;
    }
    checkStringValues(payload, add);
  }
}

function checkModifiedFields(value, add) {
  if (!isObject(value)) {
    add("PRIVACY_MODIFIED_FIELDS");
    return;
  }
  for (const modification of Object.values(value)) {
    if (!isObject(modification)) {
      add("PRIVACY_MODIFIED_FIELDS");
      continue;
    }
    if (!Array.isArray(modification.redactions) || modification.redactions.length === 0) {
      add("PRIVACY_MODIFIED_FIELDS");
      continue;
    }
    for (const redaction of modification.redactions) {
      if (
        !isObject(redaction) ||
        redaction.strategy !== "omitted" ||
        redaction.reason !== "policy" ||
        redaction.code !== "METADATA_ONLY_ALLOWLIST"
      ) {
        add("PRIVACY_MODIFIED_FIELDS");
        continue;
      }
      for (const key of Object.keys(redaction)) {
        if (!["strategy", "reason", "code", "count"].includes(key)) add("PRIVACY_MODIFIED_FIELDS");
      }
      if (Object.hasOwn(redaction, "count") && (!Number.isInteger(redaction.count) || redaction.count < 1)) {
        add("PRIVACY_MODIFIED_FIELDS");
      }
    }
    for (const key of Object.keys(modification)) {
      if (key !== "redactions") add("PRIVACY_MODIFIED_FIELDS");
    }
  }
}

function checkMetrics(value, add) {
  if (value === undefined) return;
  if (!checkKeys(value, ATIF_NESTED_KEYS.metrics, add)) return;
  checkStringValues(value, add);
}

function parseRawRecords(text) {
  let body = text;
  if (body.charCodeAt(0) === 0xfeff) body = body.slice(1);
  const lines = body.split("\n");
  if (lines.at(-1) === "") lines.pop();
  return lines.map((line) => JSON.parse(line.replace(/\r$/u, "")));
}

function checkPrivacy(records) {
  const issues = new Set();
  const add = (code) => issues.add(code);
  if (records.length > MAX_ATIF_RECORDS) add("INPUT_RECORD_LIMIT_EXCEEDED");
  for (const record of records) {
    if (!isObject(record) || typeof record.type !== "string" || !(record.type in ATIF_RECORD_KEYS)) {
      add("UNALLOWED_RECORD_TYPE");
      continue;
    }
    if (!checkKeys(record, ATIF_RECORD_KEYS[record.type], add)) continue;
    checkStringValues(
      Object.fromEntries(Object.entries(record).filter(([key]) => key !== "extensions")),
      add,
    );
    if (record.type === "meta") {
      if (!checkKeys(record.meta, ATIF_NESTED_KEYS.meta, add)) continue;
      if (record.meta.extensions !== undefined) checkExtensions(record.meta.extensions, add);
    } else if (record.type === "trajectory") {
      if (!checkKeys(record.trajectory, ATIF_NESTED_KEYS.trajectory, add)) continue;
      if (record.trajectory.agent !== undefined) {
        if (checkKeys(record.trajectory.agent, ATIF_NESTED_KEYS.agent, add)) {
          checkStringValues(record.trajectory.agent, add);
        }
      }
      if (record.trajectory.final_metrics !== undefined) {
        if (checkKeys(record.trajectory.final_metrics, ATIF_NESTED_KEYS.final_metrics, add)) {
          checkStringValues(record.trajectory.final_metrics, add);
        }
      }
      if (record.trajectory.modified_fields !== undefined) {
        checkModifiedFields(record.trajectory.modified_fields, add);
      }
      if (record.trajectory.extensions !== undefined) checkExtensions(record.trajectory.extensions, add);
    } else if (record.type === "step") {
      if (!checkKeys(record.step, ATIF_NESTED_KEYS.step, add)) continue;
      if (record.step.compaction !== undefined) {
        if (checkKeys(record.step.compaction, ATIF_NESTED_KEYS.compaction, add)) {
          checkStringValues(record.step.compaction, add);
        }
      }
      if (record.step.actions !== undefined) {
        if (!Array.isArray(record.step.actions)) add("PRIVACY_FIELD_FORBIDDEN");
        else {
          for (const action of record.step.actions) {
            if (!checkKeys(action, ATIF_NESTED_KEYS.action, add)) continue;
            checkStringValues(
              Object.fromEntries(Object.entries(action).filter(([key]) => key !== "extensions")),
              add,
            );
            checkMetrics(action.metrics, add);
            if (action.modified_fields !== undefined) checkModifiedFields(action.modified_fields, add);
            if (action.extensions !== undefined) checkExtensions(action.extensions, add);
          }
        }
      }
      checkMetrics(record.step.metrics, add);
      if (record.step.modified_fields !== undefined) checkModifiedFields(record.step.modified_fields, add);
      if (record.step.extensions !== undefined) checkExtensions(record.step.extensions, add);
    }
  }
  return [...issues].sort();
}

/**
 * Strict read-only Arc Loop adapter sensor. Accepts only inline metadata-only
 * ATIF v2.0 trajectories data; all ATIF/extension parsing and analytics belong
 * to pi-durable-audit/schema. No application files, DB, network, environment or
 * context reads happen here.
 */
export function auditAtif(input, _context) {
  let parsedInput;
  try {
    parsedInput = decodeInput(input);
  } catch {
    throw new AtifSensorError("INVALID_ATIF_INPUT");
  }

  let decoded;
  try {
    decoded = decodeAtifAuditDocument(parsedInput.atif);
  } catch {
    throw new AtifSensorError("INVALID_ATIF_DOCUMENT");
  }
  if (!decoded.ok) {
    const codes = [...new Set(decoded.findings.map((finding) => finding.code))].sort();
    throw new AtifSensorError("INVALID_ATIF_DOCUMENT", codes.map((code) => ({ code })));
  }

  let rawRecords;
  try {
    rawRecords = parseRawRecords(parsedInput.atif);
  } catch {
    throw new AtifSensorError("INVALID_ATIF_DOCUMENT");
  }
  const privacyIssues = checkPrivacy(rawRecords);
  if (privacyIssues.length > 0) {
    throw new AtifSensorError("METADATA_ONLY_POLICY_VIOLATION", privacyIssues.map((code) => ({ code })));
  }
  const auditStrings = new Set();
  const collectStrings = (value) => {
    if (typeof value === "string") {
      if (!safeMetadataString(value)) auditStrings.add("PRIVACY_UNSAFE_METADATA_VALUE");
    } else if (Array.isArray(value)) {
      for (const item of value) collectStrings(item);
    } else if (isObject(value)) {
      for (const [key, nested] of Object.entries(value)) {
        if (key !== ATIF_AUDIT_EXTENSION_NAMESPACE && !safeMetadataString(key)) {
          auditStrings.add("PRIVACY_UNSAFE_METADATA_VALUE");
        }
        collectStrings(nested);
      }
    }
  };
  collectStrings(decoded.document);
  if (auditStrings.size > 0) {
    throw new AtifSensorError(
      "METADATA_ONLY_POLICY_VIOLATION",
      [...auditStrings].sort().map((code) => ({ code })),
    );
  }

  const document = decoded.document;
  let documentSha256;
  try {
    documentSha256 = sha256Hex(canonicalJson(document));
  } catch {
    throw new AtifSensorError("ATIF_PROCESSING_FAILED");
  }
  return {
    schema: SENSOR_RESULT_SCHEMA,
    schemaVersion: SENSOR_RESULT_SCHEMA_VERSION,
    tool: TOOL_ID,
    atifSchemaVersion: ATIF_SCHEMA_VERSION,
    extensionNamespace: ATIF_AUDIT_EXTENSION_NAMESPACE,
    documentSha256,
    status: document.audit.status,
    audit: document.audit,
  };
}
