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

// Metadata-only privacy policy enforced on top of the official ATIF schema and
// the producer's Effect Schema extension decoder. The ATIF schema permits raw
// content; this strict adapter rejects it rather than echoing or returning it.
const FORBIDDEN_FIELDS = new Set([
  "content",
  "reasoning",
  "arguments",
  "output",
  "citations",
  "system_instructions",
  "description",
  "input_schema",
  "output_schema",
  "skills",
  "mcp_servers",
  "subagents",
  "tools",
  "environments",
  "notes",
  "title",
  "tags",
  "principal",
  "error",
  "message",
  "text",
  "data",
]);
const ALLOWED_RECORD_TYPES = new Set(["meta", "trajectory", "step"]);

function parseRawRecords(text) {
  let body = text;
  if (body.charCodeAt(0) === 0xfeff) body = body.slice(1);
  const lines = body.split("\n");
  if (lines.at(-1) === "") lines.pop();
  return lines.map((line) => JSON.parse(line.replace(/\r$/u, "")));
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
      if (
        Object.hasOwn(redaction, "count") &&
        (!Number.isInteger(redaction.count) || redaction.count < 1)
      ) {
        add("PRIVACY_MODIFIED_FIELDS");
      }
    }
    for (const key of Object.keys(modification)) {
      if (key !== "redactions") add("PRIVACY_MODIFIED_FIELDS");
    }
  }
}

function checkPrivacy(records) {
  const issues = new Set();
  const add = (code) => issues.add(code);
  if (records.length > MAX_ATIF_RECORDS) add("INPUT_RECORD_LIMIT_EXCEEDED");
  for (const record of records) {
    if (!isObject(record) || !ALLOWED_RECORD_TYPES.has(record.type)) {
      add("UNALLOWED_RECORD_TYPE");
      continue;
    }
    const visit = (node) => {
      if (Array.isArray(node)) {
        for (const item of node) visit(item);
        return;
      }
      if (!isObject(node)) return;
      for (const [key, value] of Object.entries(node)) {
        if (key === "extensions") {
          if (!isObject(value)) {
            add("PRIVACY_EXTENSION_NAMESPACE");
            continue;
          }
          for (const namespace of Object.keys(value)) {
            if (namespace !== ATIF_AUDIT_EXTENSION_NAMESPACE) add("PRIVACY_EXTENSION_NAMESPACE");
          }
          // Extension payload fields are validated strictly by the producer's
          // Effect Schema decoder; they are metadata-only by construction.
          continue;
        }
        if (key === "modified_fields") {
          checkModifiedFields(value, add);
          continue;
        }
        if (FORBIDDEN_FIELDS.has(key)) {
          add("PRIVACY_FIELD_FORBIDDEN");
          continue;
        }
        visit(value);
      }
    };
    visit(record);
  }
  return [...issues].sort();
}

/**
 * Strict read-only Arc Loop adapter sensor. Accepts only inline metadata-only
 * ATIF v2.0 trajectories data; all ATIF/extension parsing and analytics belong
 * to pi-durable-audit/schema. No filesystem, DB, network, environment or
 * context reads happen here.
 */
export function auditAtif(input, _context) {
  let parsedInput;
  try {
    parsedInput = decodeInput(input);
  } catch {
    throw new AtifSensorError("INVALID_ATIF_INPUT");
  }

  const decoded = decodeAtifAuditDocument(parsedInput.atif);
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

  const document = decoded.document;
  const documentSha256 = sha256Hex(canonicalJson(document));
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
