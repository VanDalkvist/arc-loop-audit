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
  agent: ["name", "role"],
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

const SAFE_SLASH_TOKEN_RE = /^[A-Za-z0-9._:@+\-\[\]]+(?:\/[A-Za-z0-9._:@+\-\[\]]+)*$/u;
const WINDOWS_DRIVE_PREFIX_RE = /^[A-Za-z]:/u;
const URI_SCHEME_SLASH_RE = /^[A-Za-z][A-Za-z0-9+.-]*:\//u;
const DANGEROUS_SCHEME_RE = /^(?:file|https?|ftps?|sftp|ssh|scp|data|javascript|vbscript|mailto|tel|urn|ldap|smb|nfs|ws|wss|s3|gs|gcs|blob|about|chrome|chrome-extension|moz-extension|view-source|git|svn|docker|vscode|temp):/iu;
const UNSAFE_CHARS = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/u;
const PATH_ROOT_SEGMENTS = new Set([
  "users", "home", "private", "tmp", "var", "opt", "root", "etc", "mnt", "media",
  "volumes", "usr", "bin", "srv", "library", "system", "applications",
]);
const CREDENTIAL_PATTERNS = [
  /\b(?:sk|pk|rk)[-_](?:live|test|prod|proj|ant)(?:[-_]\S*)?/iu,
  /\b(?:sk|pk|rk)[-_][A-Za-z0-9_-]{12,}/iu,
  /\bgh[pousr]_[A-Za-z0-9]{8,}/iu,
  /\bgithub_pat_[A-Za-z0-9_]{8,}/iu,
  /\bxox[baprs]-[A-Za-z0-9-]{8,}/iu,
  /\b(?:AKIA|ASIA)[0-9A-Z]{12,}/u,
  new RegExp("-".repeat(5) + "BEGIN [A-Z ]*PRIVATE KEY"),
  /\bBEGIN [A-Z ]*PRIVATE KEY\b/u,
  /\bBearer\s+[A-Za-z0-9._~+/=-]{6,}/iu,
  /\b(?:password|passwd|secret|client[_-]?secret|api[_-]?key|apikey|access[_-]?token|auth[_-]?token|refresh[_-]?token|private[_-]?key)\b\s*[:=]\s*\S{2,}/iu,
  /\b(?:password|passwd|secret|apikey|api_key|token)\s*=/iu,
  /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\./u,
  /CANARY/iu,
];

function decodePercentCandidates(value) {
  const candidates = [value];
  let current = value;
  for (let pass = 0; pass < 64; pass += 1) {
    const next = current.replace(/%([0-9A-Fa-f]{2})/gu, (_, hex) =>
      String.fromCharCode(Number.parseInt(hex, 16)),
    );
    if (next === current) break;
    current = next;
    candidates.push(current);
  }
  if (/%[0-9A-Fa-f]{2}/u.test(current)) return null;
  return candidates;
}

function hasUnpairedSurrogate(text) {
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = text.charCodeAt(index + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) return true;
      index += 1;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      return true;
    }
  }
  return false;
}

function safeMetadataString(value, { tokenOnly = false } = {}) {
  if (typeof value !== "string" || value.length === 0 || value.length > 256) return false;
  const candidates = decodePercentCandidates(value);
  if (candidates === null) return false;
  for (const text of candidates) {
    if (text.length === 0 || text.length > 256) return false;
    if (UNSAFE_CHARS.test(text) || hasUnpairedSurrogate(text)) return false;
    if (text.includes("\\")) return false;
    if (
      WINDOWS_DRIVE_PREFIX_RE.test(text) ||
      URI_SCHEME_SLASH_RE.test(text) ||
      DANGEROUS_SCHEME_RE.test(text)
    ) {
      return false;
    }
    if (text.includes("/")) {
      const safeToken = SAFE_SLASH_TOKEN_RE.test(text);
      const segments = text.split("/");
      const unsafeSegment =
        text.startsWith("/") ||
        text.endsWith("/") ||
        text.includes("//") ||
        segments.some(
          (segment) =>
            segment.length === 0 ||
            segment === "." ||
            segment === ".." ||
            segment.startsWith("~") ||
            PATH_ROOT_SEGMENTS.has(segment.toLowerCase()),
        );
      if (!safeToken || unsafeSegment || /\s/u.test(text)) return false;
    }
    if (
      text === ".." ||
      /(?:^|[\\/])\.\.(?:[\\/]|$)/u.test(text) ||
      /(?:^|[\s"'([=:,])~[\\/]/u.test(text) ||
      /file:\/\//iu.test(text)
    ) {
      return false;
    }
    if (tokenOnly && /\s/u.test(text)) return false;
    for (const pattern of CREDENTIAL_PATTERNS) {
      if (pattern.test(text)) return false;
    }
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
    if (key === "extensions") continue;
    if (key !== ATIF_AUDIT_EXTENSION_NAMESPACE && !safeMetadataString(key)) {
      add("PRIVACY_UNSAFE_METADATA_VALUE");
    }
    checkStringValues(nested, add);
  }
}

function requireRawTokens(add, ...values) {
  for (const value of values) {
    if (typeof value === "string" && !safeMetadataString(value, { tokenOnly: true })) {
      add("PRIVACY_UNSAFE_METADATA_VALUE");
    }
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

const PAGING_CONTINUATION_PATTERN = /^[A-Za-z0-9_-]{1,60000}$/u;
const PRIVACY_FORBIDDEN_KEYS = new Set([
  "content", "reasoning", "reasoning_content", "arguments", "args", "output",
  "citations", "citation", "summary", "command", "commands", "cwd", "parameters",
  "parameter", "approval", "notes", "note", "title", "titles", "tags", "tag",
  "principal", "system_instructions", "systeminstructions", "tools", "tool",
  "environments", "environment", "session", "sessions", "extension", "messages",
  "message", "prompt", "prompts", "thinking", "toolresult", "toolresults", "raw",
  "transcript", "transcripts", "sqlite", "database", "path", "paths", "secret",
  "secrets", "apikey", "api_key", "password", "passwd", "credential", "credentials",
  "working_directory", "workdir", "stdout", "stderr", "stdin", "url", "uri", "link",
  "links", "metadata", "continuation",
]);

function safePagingContinuation(value) {
  if (value === null) return true;
  if (typeof value !== "string" || !PAGING_CONTINUATION_PATTERN.test(value)) return false;
  let text;
  let parsed;
  try {
    const raw = Buffer.from(value, "base64url");
    if (raw.toString("base64url") !== value) return false;
    text = raw.toString("utf8");
    parsed = JSON.parse(text);
    if (canonicalJson(parsed) !== text) return false;
  } catch {
    return false;
  }
  const stack = [[parsed, 0]];
  let nodes = 0;
  while (stack.length > 0) {
    const [node, depth] = stack.pop();
    nodes += 1;
    if (nodes > 4096 || depth > 16) return false;
    if (typeof node === "string") {
      if (!safeMetadataString(node, { tokenOnly: true })) return false;
    } else if (Array.isArray(node)) {
      if (node.length > 512) return false;
      for (const item of node) stack.push([item, depth + 1]);
    } else if (isObject(node)) {
      const keys = Object.keys(node);
      if (keys.length > 64) return false;
      for (const key of keys) {
        if (!safeMetadataString(key, { tokenOnly: true })) return false;
        if (PRIVACY_FORBIDDEN_KEYS.has(key.toLowerCase())) return false;
        stack.push([node[key], depth + 1]);
      }
    } else if (typeof node === "number") {
      if (!Number.isFinite(node)) return false;
    } else if (node !== null && typeof node !== "boolean") {
      return false;
    }
  }
  return true;
}

function checkExtensionPayload(value, add, usageContext = false, pagingContext = false) {
  if (typeof value === "string") {
    if (!safeMetadataString(value)) add("PRIVACY_UNSAFE_METADATA_VALUE");
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) checkExtensionPayload(item, add, false, false);
    return;
  }
  if (!isObject(value)) return;
  for (const [key, nested] of Object.entries(value)) {
    if (key !== ATIF_AUDIT_EXTENSION_NAMESPACE && !safeMetadataString(key)) {
      add("PRIVACY_UNSAFE_METADATA_VALUE");
    }
    if (pagingContext && key === "continuation") {
      if (!safePagingContinuation(nested)) add("PRIVACY_UNSAFE_METADATA_VALUE");
      continue;
    }
    const lower = key.toLowerCase();
    const usageField = usageContext && (lower === "reasoning" || lower === "output");
    const allowedUsageField =
      usageField &&
      (nested === null || (typeof nested === "number" && Number.isFinite(nested)));
    if (PRIVACY_FORBIDDEN_KEYS.has(lower) && !allowedUsageField) {
      add("PRIVACY_FIELD_FORBIDDEN");
    }
    if (key === "usage" && isObject(nested)) {
      checkExtensionPayload(nested, add, true, false);
    } else if (key === "paging" && isObject(nested)) {
      checkExtensionPayload(nested, add, false, true);
    } else if ((key === "modelUsages" || key === "toolUsages") && Array.isArray(nested)) {
      for (const item of nested) checkExtensionPayload(item, add, isObject(item), false);
    } else {
      checkExtensionPayload(nested, add, false, false);
    }
  }
}

function checkExtensions(value, add) {
  if (!isObject(value)) {
    add("PRIVACY_EXTENSION_NAMESPACE");
    return;
  }
  for (const [namespace, payload] of Object.entries(value)) {
    if (namespace !== ATIF_AUDIT_EXTENSION_NAMESPACE) {
      add("PRIVACY_EXTENSION_NAMESPACE");
      checkExtensionPayload(payload, add);
      continue;
    }
    if (!isObject(payload)) {
      add("PRIVACY_EXTENSION_NAMESPACE");
      continue;
    }
    checkExtensionPayload(payload, add);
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
  requireRawTokens(add, value.cost_source);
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
      requireRawTokens(add, record.meta.schema_version, record.meta.document_type, record.meta.create_time);
      if (record.meta.extensions !== undefined) checkExtensions(record.meta.extensions, add);
    } else if (record.type === "trajectory") {
      if (!checkKeys(record.trajectory, ATIF_NESTED_KEYS.trajectory, add)) continue;
      requireRawTokens(
        add,
        record.trajectory.parent_reason,
        record.trajectory.status,
        record.trajectory.start_time,
        record.trajectory.end_time,
      );
      if (record.trajectory.agent !== undefined) {
        if (checkKeys(record.trajectory.agent, ATIF_NESTED_KEYS.agent, add)) {
          checkStringValues(record.trajectory.agent, add);
        }
      }
      if (record.trajectory.final_metrics !== undefined) {
        if (checkKeys(record.trajectory.final_metrics, ATIF_NESTED_KEYS.final_metrics, add)) {
          checkStringValues(record.trajectory.final_metrics, add);
          requireRawTokens(add, record.trajectory.final_metrics.cost_source);
        }
      }
      if (record.trajectory.modified_fields !== undefined) {
        checkModifiedFields(record.trajectory.modified_fields, add);
      }
      if (record.trajectory.extensions !== undefined) checkExtensions(record.trajectory.extensions, add);
    } else if (record.type === "step") {
      if (!checkKeys(record.step, ATIF_NESTED_KEYS.step, add)) continue;
      requireRawTokens(
        add,
        record.step.source,
        record.step.start_time,
        record.step.end_time,
        record.step.stop_reason,
      );
      if (record.step.compaction !== undefined) {
        if (checkKeys(record.step.compaction, ATIF_NESTED_KEYS.compaction, add)) {
          checkStringValues(record.step.compaction, add);
          requireRawTokens(add, record.step.compaction.trigger);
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
            requireRawTokens(add, action.type, action.start_time, action.end_time);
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
  const collectStrings = (value, pagingContext = false) => {
    if (typeof value === "string") {
      if (!safeMetadataString(value)) auditStrings.add("PRIVACY_UNSAFE_METADATA_VALUE");
    } else if (Array.isArray(value)) {
      for (const item of value) collectStrings(item, false);
    } else if (isObject(value)) {
      for (const [key, nested] of Object.entries(value)) {
        if (key !== ATIF_AUDIT_EXTENSION_NAMESPACE && !safeMetadataString(key)) {
          auditStrings.add("PRIVACY_UNSAFE_METADATA_VALUE");
        }
        if (pagingContext && key === "continuation") {
          if (!safePagingContinuation(nested)) auditStrings.add("PRIVACY_UNSAFE_METADATA_VALUE");
          continue;
        }
        collectStrings(nested, key === "paging" && isObject(nested));
      }
    }
  };
  collectStrings(decoded.document, false);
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
