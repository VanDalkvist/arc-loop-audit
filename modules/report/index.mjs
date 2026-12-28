// Arc Loop Audit · report module
//
// Pure deterministic comparison-map composer and Markdown renderer over the
// public pi-durable-audit ATIF v2.0 contract. ATIF validation/decoding and all
// session metrics/phases come from the single producer decoder; this module
// never recomputes session analytics and does not accept the retired
// snapshot/projection API. No filesystem, shell, SQLite, network, clock,
// randomness, Pi or Arc Loop core imports.

import { createHash } from "node:crypto";
import { Schema } from "effect";
import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  ATIF_SCHEMA_VERSION,
  canonicalJson,
  decodeAtifAuditDocument,
} from "pi-durable-audit/schema";
import { defaultFrozenInput, FROZEN_SOURCE, LEGACY_STATES } from "./frozen.mjs";
import { renderMarkdown } from "./render.mjs";
import { metricBoundary } from "./metrics.mjs";

export {
  canonicalJson,
  renderMarkdown,
  defaultFrozenInput,
  FROZEN_SOURCE,
};

export const STATE = Object.freeze([
  "observed",
  "partial",
  "not-observed",
  "unavailable",
  "unknown",
  "not-applicable",
  "unsupported",
]);

export const BASIS = Object.freeze(["exact", "derived", "heuristic", "judgment"]);

export const SCHEMA = Object.freeze({
  reportInput: "arc-loop-audit.report-input",
  reportInputVersion: 2,
  map: "arc-loop-audit.map",
  mapVersion: 1,
});

export class ReportInputError extends Error {
  constructor(code, detail, { cause, findings } = {}) {
    super(`${code}: ${detail}`, cause === undefined ? undefined : { cause });
    this.name = "ReportInputError";
    this.code = code;
    this.detail = detail;
    if (findings !== undefined) this.findings = findings;
  }
}

function fail(code, detail, options) {
  throw new ReportInputError(code, detail, options);
}

function sha256Hex(text) {
  return createHash("sha256").update(text).digest("hex");
}

function safeCanonicalJson(value, section = "report") {
  try {
    return canonicalJson(value);
  } catch (error) {
    fail("REPORT_SERIALIZATION_ERROR", `${section}: canonical serialization failed`, {
      cause: error,
    });
  }
}

export { sha256Hex };

const isObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const HEX64_RE = /^[0-9a-f]{64}$/u;
const SAFE_TOKEN_RE = /^[A-Za-z0-9][A-Za-z0-9._:#-]{0,127}$/u;
const SAFE_LABEL_TOKEN_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/u;
const SAFE_ROW_TOKEN_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,47}$/u;
const SAFE_ROLE_TOKEN_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/u;
const CONTROL_CHARS = /[\u0000-\u001f\u007f\u2028\u2029]/u;

const LOCAL_PATH_SEGMENTS =
  /\/+(?:Users|home|private|tmp|var|opt|root|etc|mnt|media|Volumes|usr|bin|srv|Library|System|Applications)\//iu;
const LOCAL_PATH_TRAVERSAL = /(?:^|[\\/])\.\.(?:[\\/]|$)/u;
const LOCAL_PATH_DRIVE = /(?:^|[\\/\s"'([=:,])[A-Za-z]:[\\/]/u;
const LOCAL_PATH_UNC = /\\\\[^\\\s]+\\/u;
const LOCAL_PATH_BACKSLASH_ROOT = /\\+(?:Users|home|private|tmp|var)\\+/iu;
const LOCAL_PATH_FILE = /file:\/\//iu;
const LOCAL_PATH_HOME = /(?:^|[\s"'([=:,])~[\\/]/u;
const MAX_PERCENT_DECODE_PASSES = 64;
const PERCENT_ESCAPE_RE = /%[0-9A-Fa-f]{2}/u;

function decodePercentCandidates(value) {
  const candidates = [value];
  let current = value;
  for (let pass = 0; pass < MAX_PERCENT_DECODE_PASSES; pass += 1) {
    const next = current.replace(/%([0-9A-Fa-f]{2})/gu, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16)),
    );
    if (next === current) return { candidates, unresolved: false };
    candidates.push(next);
    current = next;
  }
  return { candidates, unresolved: PERCENT_ESCAPE_RE.test(current) };
}

function hasUnsafeCharsInCandidates(value) {
  const { candidates } = decodePercentCandidates(value);
  return candidates.some((candidate) => hasUnsafeChars(candidate));
}

function hasLocalPath(value) {
  if (typeof value !== "string") return false;
  const { candidates, unresolved } = decodePercentCandidates(value);
  if (unresolved) return true;
  for (const text of candidates) {
    if (
      text.startsWith("//") ||
      text.startsWith("\\\\") ||
      LOCAL_PATH_SEGMENTS.test(text) ||
      LOCAL_PATH_TRAVERSAL.test(text) ||
      LOCAL_PATH_DRIVE.test(text) ||
      LOCAL_PATH_UNC.test(text) ||
      LOCAL_PATH_BACKSLASH_ROOT.test(text) ||
      LOCAL_PATH_FILE.test(text) ||
      LOCAL_PATH_HOME.test(text)
    ) {
      return true;
    }
  }
  return false;
}

const FROZEN_STATES = Object.freeze([...new Set([...STATE, ...LEGACY_STATES])]);
const ARTIFACT_KINDS = Object.freeze([
  "plan",
  "assessment",
  "review",
  "research",
  "record",
  "commit",
  "note",
]);
const RAW_FIELD_NAMES = new Set([
  "entries",
  "messages",
  "content",
  "prompt",
  "prompts",
  "thinking",
  "toolResult",
  "toolResults",
  "arguments",
  "args",
  "raw",
  "transcript",
  "sqlite",
  "database",
  "path",
  "paths",
  "cwd",
  "env",
  "secret",
  "secrets",
  "apiKey",
]);

// ---------------------------------------------------------------------------
// Privacy policy scanner (strings and forbidden keys only; no ATIF schema)

const PRIVACY_FORBIDDEN_KEYS = new Set([
  "content",
  "reasoning",
  "reasoning_content",
  "arguments",
  "args",
  "output",
  "citations",
  "citation",
  "summary",
  "command",
  "commands",
  "cwd",
  "parameters",
  "parameter",
  "approval",
  "notes",
  "note",
  "title",
  "titles",
  "tags",
  "tag",
  "principal",
  "system_instructions",
  "systeminstructions",
  "tools",
  "tool",
  "environments",
  "environment",
  "session",
  "sessions",
  "extension",
  "messages",
  "message",
  "prompt",
  "prompts",
  "thinking",
  "toolresult",
  "toolresults",
  "raw",
  "transcript",
  "transcripts",
  "sqlite",
  "database",
  "path",
  "paths",
  "secret",
  "secrets",
  "apikey",
  "api_key",
  "password",
  "passwd",
  "credential",
  "credentials",
  "working_directory",
  "workdir",
  "stdout",
  "stderr",
  "stdin",
  "url",
  "uri",
  "link",
  "links",
  "metadata",
]);

const SAFE_SLASH_TOKEN_RE =
  /^[A-Za-z0-9._:@+\-\[\]]+(?:\/[A-Za-z0-9._:@+\-\[\]]+)*$/u;
const WINDOWS_DRIVE_PREFIX_RE = /^[A-Za-z]:/u;
const URI_SCHEME_SLASH_RE = /^[A-Za-z][A-Za-z0-9+.-]*:\//u;
const DANGEROUS_SCHEME_PREFIX_RE =
  /^(?:file|https?|ftps?|sftp|ssh|scp|data|javascript|vbscript|mailto|tel|urn|ldap|smb|nfs|ws|wss|s3|gs|gcs|blob|about|chrome|chrome-extension|moz-extension|view-source|git|svn|docker|vscode|temp):/iu;
const PRIVACY_PATH_SEGMENTS = new Set([
  "users",
  "home",
  "private",
  "tmp",
  "var",
  "opt",
  "root",
  "etc",
  "mnt",
  "media",
  "volumes",
  "usr",
  "bin",
  "srv",
  "library",
  "system",
  "applications",
]);

const PEM_PREFIX = ["-", "-", "-", "-", "-"].join("");
const PRIVACY_CREDENTIAL_PATTERNS = Object.freeze([
  /\b(?:sk|pk|rk)[-_](?:live|test|prod|proj|ant)(?:[-_]\S*)?/iu,
  /\b(?:sk|pk|rk)[-_][A-Za-z0-9_-]{12,}/iu,
  /\bgh[pousr]_[A-Za-z0-9]{8,}/iu,
  /\bgithub_pat_[A-Za-z0-9_]{8,}/iu,
  /\bxox[baprs]-[A-Za-z0-9-]{8,}/iu,
  /\b(?:AKIA|ASIA)[0-9A-Z]{12,}/u,
  new RegExp(`${PEM_PREFIX}BEGIN[A-Z ]*PRIVATE${" "}KEY${PEM_PREFIX}`, "u"),
  new RegExp(`\\bBEGIN[A-Z ]*PRIVATE${" "}KEY\\b`, "u"),
  /\bBearer\s+[A-Za-z0-9._~+/=-]{6,}/iu,
  /\b(?:password|passwd|secret|client[_-]?secret|api[_-]?key|apikey|access[_-]?token|auth[_-]?token|refresh[_-]?token|private[_-]?key)\b\s*[:=]\s*\S{2,}/iu,
  /\b(?:password|passwd|secret|apikey|api_key|token)\s*=/iu,
  /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\./u,
  /CANARY/iu,
]);

function privacyViolation(text, path) {
  fail("PRIVACY_VIOLATION", `${path}: privacy policy violation`);
}

function hasUnsafeChars(value) {
  if (CONTROL_CHARS.test(value) || /[\u007f-\u009f]/u.test(value)) return true;
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(index + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) return true;
      index += 1;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      return true;
    }
  }
  return false;
}

function privacyStringViolation(value) {
  if (typeof value !== "string") return false;
  if (value === ATIF_AUDIT_EXTENSION_NAMESPACE) return false;
  const { candidates, unresolved } = decodePercentCandidates(value);
  if (unresolved) return true;
  for (const text of candidates) {
    if (hasUnsafeChars(text)) return true;
    if (
      WINDOWS_DRIVE_PREFIX_RE.test(text) ||
      URI_SCHEME_SLASH_RE.test(text) ||
      DANGEROUS_SCHEME_PREFIX_RE.test(text)
    ) {
      return true;
    }
    if (text.includes("\\")) return true;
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
            PRIVACY_PATH_SEGMENTS.has(segment.toLowerCase()),
        );
      if (!safeToken || unsafeSegment || /\s/u.test(text)) return true;
    }
    if (
      text === ".." ||
      /(?:^|[\\/])\.\.(?:[\\/]|$)/u.test(text) ||
      /^[A-Za-z]:$/u.test(text) ||
      /(?:^|[\s"'([=:,])~[\\/]/u.test(text) ||
      /file:\/\//iu.test(text)
    ) {
      return true;
    }
    for (const pattern of PRIVACY_CREDENTIAL_PATTERNS) {
      if (pattern.test(text)) return true;
    }
  }
  return false;
}

function privacyWalk(value, path, depth, skipKeyDeny = false, usageObject = false) {
  if (depth > 32) privacyViolation("depth", path);
  if (typeof value === "string") {
    if (privacyStringViolation(value)) privacyViolation("string", path);
    return;
  }
  if (value === null || typeof value === "number" || typeof value === "boolean") return;
  if (Array.isArray(value)) {
    if (value.length > 8192) privacyViolation("array", path);
    for (let index = 0; index < value.length; index += 1) {
      privacyWalk(value[index], `${path}[${index}]`, depth + 1, false, false);
    }
    return;
  }
  if (!isObject(value)) privacyViolation("value", path);
  const keys = Object.keys(value);
  if (keys.length > 256) privacyViolation("object", path);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    const child = value[key];
    if (key === "extensions" && isObject(child)) {
      for (const [nsIndex, namespace] of Object.keys(child).entries()) {
        if (namespace !== ATIF_AUDIT_EXTENSION_NAMESPACE) {
          privacyViolation("extension-namespace", `${path}[extensions][${nsIndex}]`);
        }
        privacyWalk(child[namespace], `${path}[extensions][${nsIndex}]`, depth + 1, false, false);
      }
      continue;
    }
    if (privacyStringViolation(key)) privacyViolation("key", `${path}[field ${index}]`);
    const lower = key.toLowerCase();
    if (!skipKeyDeny && PRIVACY_FORBIDDEN_KEYS.has(lower)) {
      const usageField = usageObject && (lower === "reasoning" || lower === "output");
      const allowed = usageField && (typeof child === "number" || child === null);
      if (!allowed) privacyViolation("key", `${path}[field ${index}]`);
    }
    if (key === "modified_fields" && isObject(child)) {
      const fieldKeys = Object.keys(child);
      for (let fieldIndex = 0; fieldIndex < fieldKeys.length; fieldIndex += 1) {
        const fieldName = fieldKeys[fieldIndex];
        if (privacyStringViolation(fieldName)) {
          privacyViolation("key", `${path}[modified_fields][${fieldIndex}]`);
        }
        privacyWalk(
          child[fieldName],
          `${path}[modified_fields][${fieldIndex}]`,
          depth + 1,
          false,
          false,
        );
      }
      continue;
    }
    if (key === "extensions" && !isObject(child)) {
      privacyViolation("extensions", `${path}[field ${index}]`);
    }
    if (key === "usage" && isObject(child)) {
      privacyWalk(child, `${path}[field ${index}]`, depth + 1, false, true);
      continue;
    }
    if ((key === "modelUsages" || key === "toolUsages") && Array.isArray(child)) {
      for (let usageIndex = 0; usageIndex < child.length; usageIndex += 1) {
        const item = child[usageIndex];
        privacyWalk(
          item,
          `${path}[field ${index}][${usageIndex}]`,
          depth + 1,
          false,
          isObject(item),
        );
      }
      continue;
    }
    privacyWalk(child, `${path}[field ${index}]`, depth + 1, false, false);
  }
}

function parseAtifRecords(atif) {
  if (Array.isArray(atif)) return atif;
  let text = atif;
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const lines = text.split("\n");
  if (lines.at(-1) === "") lines.pop();
  const records = [];
  for (const line of lines) {
    const raw = line.endsWith("\r") ? line.slice(0, -1) : line;
    if (raw.length === 0) continue;
    try {
      records.push(JSON.parse(raw));
    } catch {
      fail("INVALID_ATIF_DOCUMENT", "ATIF record parse failed");
    }
  }
  return records;
}

function privacyScanAtif(atif, document, path) {
  const records = parseAtifRecords(atif);
  for (let index = 0; index < records.length; index += 1) {
    const record = records[index];
    if (isObject(record) && (record.type === "session" || record.type === "extension")) {
      privacyViolation("record-type", `${path}[record ${index}]`);
    }
  }
  privacyWalk(records, `${path}[records]`, 0, false);
  privacyWalk(document, `${path}[decoded]`, 0, false);
}

// ---------------------------------------------------------------------------
// Safe pre-checks and Effect Schema envelope

function precheckString(value, path) {
  if (hasUnsafeCharsInCandidates(value)) fail("PRIVACY_VIOLATION", `${path}: unsupported characters are not allowed`);
  if (hasLocalPath(value)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local paths are not allowed`);
  if (value.length > 4000) fail("INPUT_TOO_LARGE", `${path}: string is too long`);
}

function precheckKeys(value, path, skipKeys) {
  const keys = Object.keys(value);
  if (keys.length > 256) fail("INPUT_TOO_LARGE", `${path}: object has too many fields`);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    if (hasLocalPath(key)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local path in key at key index ${index}`);
    if (hasUnsafeCharsInCandidates(key)) fail("PRIVACY_VIOLATION", `${path}: unsupported key characters at key index ${index}`);
    if (RAW_FIELD_NAMES.has(key)) {
      fail("RAW_FIELD_NOT_ALLOWED", `${path}: forbidden raw field at key index ${index}`);
    }
    if (skipKeys !== undefined && skipKeys.has(key)) continue;
    precheckValue(value[key], `${path}[field ${index}]`, 1);
  }
}

function precheckValue(value, path, depth, skipKeys) {
  if (depth > 24) fail("INPUT_TOO_LARGE", `${path}: nested value is too deep`);
  if (value === null || typeof value === "boolean") return;
  if (typeof value === "string") return precheckString(value, path);
  if (typeof value === "number") {
    if (!Number.isFinite(value)) fail("INVALID_INPUT", `${path}: non-finite number`);
    return;
  }
  if (Array.isArray(value)) {
    if (value.length > 512) fail("INPUT_TOO_LARGE", `${path}: array is too long`);
    for (let index = 0; index < value.length; index += 1) {
      precheckValue(value[index], `${path}[${index}]`, depth + 1);
    }
    return;
  }
  if (isObject(value)) return precheckKeys(value, path, depth === 0 ? skipKeys : undefined);
  fail("INVALID_INPUT", `${path}: unsupported JSON value`);
}

function precheckReportInput(raw) {
  if (!isObject(raw)) fail("INVALID_INPUT", "input: expected object");
  if (raw.schema !== SCHEMA.reportInput) fail("INVALID_SCHEMA", "input.schema");
  if (raw.schemaVersion !== SCHEMA.reportInputVersion) {
    fail("UNSUPPORTED_SCHEMA", "input.schemaVersion: unsupported schema version");
  }
  precheckKeys(raw, "input", new Set(["sessions"]));
  if (raw.sessions !== undefined) {
    if (!Array.isArray(raw.sessions)) fail("INVALID_INPUT", "input.sessions: expected array");
    for (let index = 0; index < raw.sessions.length; index += 1) {
      const session = raw.sessions[index];
      if (isObject(session)) {
        precheckKeys(session, `input.sessions[${index}]`, new Set(["atif"]));
      } else {
        precheckValue(session, `input.sessions[${index}]`, 1);
      }
    }
  }
}

function schemaFilter(check) {
  return Schema.makeFilter((value) => (check(value) ? undefined : "constraint failed"));
}

function textSchema(max, min = 1) {
  return Schema.String.pipe(
    Schema.check(Schema.isMinLength(min)),
    Schema.check(Schema.isMaxLength(max)),
    Schema.check(schemaFilter((value) => !CONTROL_CHARS.test(value))),
    Schema.check(schemaFilter((value) => !hasLocalPath(value))),
  );
}

function tokenSchema(regex, max = 128) {
  return Schema.String.pipe(
    Schema.check(Schema.isMaxLength(max)),
    Schema.check(Schema.isPattern(regex)),
    Schema.check(schemaFilter((value) => !CONTROL_CHARS.test(value))),
    Schema.check(schemaFilter((value) => !hasLocalPath(value))),
  );
}

function nullableText(max) {
  return Schema.NullOr(textSchema(max));
}

const NonNegativeInt = Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(0)));
const CoverageObjectSchema = Schema.Struct({
  observed: Schema.NullOr(NonNegativeInt),
  total: Schema.NullOr(NonNegativeInt),
});
const CoverageInputSchema = Schema.Union([CoverageObjectSchema, textSchema(240), Schema.Null]);
const AddressSchema = Schema.Struct({
  sourceKind: textSchema(64),
  sourceId: textSchema(160),
  field: Schema.optionalKey(nullableText(160)),
  rowId: Schema.optionalKey(nullableText(160)),
  threadId: Schema.optionalKey(nullableText(160)),
  entryId: Schema.optionalKey(nullableText(160)),
});
const StateSchema = Schema.Literals([...STATE]);
const BasisSchema = Schema.Literals([...BASIS]);
const LegacyStateSchema = Schema.Literals([...FROZEN_STATES]);

const FrozenColumnSchema = Schema.Struct({
  id: tokenSchema(SAFE_TOKEN_RE, 128),
  label: textSchema(60),
  order: NonNegativeInt,
  frozen: Schema.Literal(true),
  source: Schema.optionalKey(
    Schema.Struct({
      kind: textSchema(64),
      ref: textSchema(200),
      sha256: Schema.optionalKey(
        Schema.String.pipe(Schema.check(Schema.isPattern(HEX64_RE))),
      ),
    }),
  ),
});
const FrozenRowSchema = Schema.Struct({
  id: tokenSchema(SAFE_TOKEN_RE, 128),
  title: textSchema(160),
  group: Schema.optionalKey(textSchema(160)),
  groupId: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  order: Schema.optionalKey(NonNegativeInt),
});
const FrozenCellSchema = Schema.Struct({
  column: tokenSchema(SAFE_TOKEN_RE, 128),
  row: tokenSchema(SAFE_TOKEN_RE, 128),
  state: LegacyStateSchema,
  basis: BasisSchema,
  value: Schema.optionalKey(Schema.Json),
  role: Schema.optionalKey(textSchema(64)),
  coverage: Schema.optionalKey(Schema.Json),
  address: AddressSchema,
  method: Schema.optionalKey(textSchema(240)),
});
const FrozenNegativeSchema = Schema.Struct({
  id: tokenSchema(SAFE_TOKEN_RE, 128),
  column: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  row: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  kind: Schema.optionalKey(textSchema(64)),
  state: Schema.optionalKey(textSchema(64)),
  basis: Schema.optionalKey(BasisSchema),
  text: textSchema(400),
  value: Schema.optionalKey(Schema.Json),
  address: Schema.optionalKey(AddressSchema),
  method: Schema.optionalKey(textSchema(240)),
  coverage: Schema.optionalKey(Schema.Json),
});
const FrozenSchema = Schema.Struct({
  columns: Schema.Array(FrozenColumnSchema).pipe(Schema.check(Schema.isMaxLength(64))),
  rows: Schema.Array(FrozenRowSchema).pipe(Schema.check(Schema.isMaxLength(512))),
  cells: Schema.Array(FrozenCellSchema).pipe(Schema.check(Schema.isMaxLength(8192))),
  negatives: Schema.optionalKey(
    Schema.Array(FrozenNegativeSchema).pipe(Schema.check(Schema.isMaxLength(128))),
  ),
});

const ArtifactSchema = Schema.Struct({
  id: tokenSchema(SAFE_TOKEN_RE, 128),
  column: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  row: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  kind: Schema.Literals([...ARTIFACT_KINDS]),
  state: StateSchema,
  basis: BasisSchema,
  role: Schema.optionalKey(tokenSchema(SAFE_ROLE_TOKEN_RE, 32)),
  value: Schema.optionalKey(Schema.Json),
  coverage: Schema.optionalKey(CoverageInputSchema),
  boundary: Schema.optionalKey(nullableText(240)),
  address: AddressSchema,
  method: Schema.optionalKey(nullableText(240)),
});

const SessionInputSchema = Schema.Struct({
  rowId: tokenSchema(SAFE_ROW_TOKEN_RE, 48),
  label: Schema.optionalKey(textSchema(60)),
  role: Schema.optionalKey(tokenSchema(SAFE_ROLE_TOKEN_RE, 32)),
  atif: Schema.Unknown,
});
const ReportInputSchema = Schema.Struct({
  schema: Schema.Literal(SCHEMA.reportInput),
  schemaVersion: Schema.Literal(SCHEMA.reportInputVersion),
  frozen: Schema.optionalKey(FrozenSchema),
  artifacts: Schema.optionalKey(
    Schema.Array(ArtifactSchema).pipe(Schema.check(Schema.isMaxLength(128))),
  ),
  sessions: Schema.optionalKey(
    Schema.Array(SessionInputSchema).pipe(Schema.check(Schema.isMaxLength(32))),
  ),
});

function decodeWithSchema(schema, value, section) {
  try {
    return Schema.decodeUnknownSync(schema, { onExcessProperty: "error" })(value);
  } catch {
    fail("INVALID_INPUT", `${section}: report schema mismatch`);
  }
}

function cloneJson(value, path = "value", depth = 0) {
  if (depth > 24) fail("INPUT_TOO_LARGE", `${path}: nested value is too deep`);
  if (value === null || typeof value === "boolean") return value;
  if (typeof value === "string") {
    if (hasUnsafeCharsInCandidates(value)) fail("PRIVACY_VIOLATION", `${path}: unsupported characters are not allowed`);
    if (hasLocalPath(value)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local paths are not allowed`);
    if (value.length > 4000) fail("INPUT_TOO_LARGE", `${path}: string is too long`);
    return value;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) fail("INVALID_INPUT", `${path}: non-finite number`);
    return value;
  }
  if (Array.isArray(value)) {
    if (value.length > 512) fail("INPUT_TOO_LARGE", `${path}: array is too long`);
    return value.map((item, index) => cloneJson(item, `${path}[${index}]`, depth + 1));
  }
  if (isObject(value)) {
    const keys = Object.keys(value);
    if (keys.length > 256) fail("INPUT_TOO_LARGE", `${path}: object has too many fields`);
    const out = {};
    for (let index = 0; index < keys.length; index += 1) {
      const key = keys[index];
      if (hasLocalPath(key)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local path in key at key index ${index}`);
      if (hasUnsafeCharsInCandidates(key)) fail("PRIVACY_VIOLATION", `${path}: unsupported key characters at key index ${index}`);
      out[key] = cloneJson(value[key], `${path}[field ${index}]`, depth + 1);
    }
    return out;
  }
  fail("INVALID_INPUT", `${path}: unsupported JSON value`);
}



// ---------------------------------------------------------------------------
// Producer ATIF decoder integration

function sanitizeFindings(findings) {
  if (!Array.isArray(findings)) return [];
  const out = [];
  for (const finding of findings.slice(0, 64)) {
    if (!isObject(finding)) continue;
    const code =
      typeof finding.code === "string" && /^[A-Za-z0-9_.:-]{1,80}$/u.test(finding.code)
        ? finding.code
        : "invalid-atif";
    const clean = { code };
    if (Number.isInteger(finding.line) && finding.line >= 0) clean.line = finding.line;
    out.push(clean);
  }
  return out;
}

function failAtif(path, findings) {
  const clean = sanitizeFindings(findings);
  fail("INVALID_ATIF_DOCUMENT", `${path}: ATIF validation failed (${clean.length} findings)`, {
    findings: clean,
  });
}


function decodeSessionAtif(atif, path) {
  if (typeof atif !== "string" && !Array.isArray(atif)) {
    fail("INVALID_ATIF_DOCUMENT", `${path}: expected ATIF NDJSON string or record array`);
  }
  let result;
  try {
    result = decodeAtifAuditDocument(atif);
  } catch (error) {
    fail("INVALID_ATIF_DOCUMENT", `${path}: ATIF decoder failed`, { cause: error });
  }
  if (!isObject(result) || typeof result.ok !== "boolean") {
    fail("INVALID_ATIF_DOCUMENT", `${path}: ATIF decoder result is malformed`);
  }
  if (!result.ok) failAtif(path, result.findings);
  privacyScanAtif(atif, result.document, path);
  return result.document;
}

function cloneValue(value) {
  return value === undefined ? null : structuredClone(value);
}

function validateFrozenSemantics(frozen) {
  const columnIds = new Set();
  for (const column of frozen.columns) {
    if (columnIds.has(column.id)) fail("DUPLICATE_COLUMN", "frozen.columns: duplicate id");
    columnIds.add(column.id);
  }
  const rowIds = new Set();
  for (const row of frozen.rows) {
    if (rowIds.has(row.id)) fail("DUPLICATE_ROW", "frozen.rows: duplicate id");
    rowIds.add(row.id);
  }
  const cells = new Set();
  for (const cell of frozen.cells) {
    if (!columnIds.has(cell.column)) fail("INVALID_INPUT", "frozen.cells: unknown frozen column");
    if (!rowIds.has(cell.row)) fail("INVALID_INPUT", "frozen.cells: unknown frozen row");
    const key = `${cell.column}\u0000${cell.row}`;
    if (cells.has(key)) fail("DUPLICATE_CELL", "frozen.cells: duplicate column/row cell");
    cells.add(key);
  }
  if (frozen.negatives !== undefined) {
    const ids = new Set();
    for (const negative of frozen.negatives) {
      if (ids.has(negative.id)) fail("DUPLICATE_NEGATIVE", "frozen.negatives: duplicate id");
      ids.add(negative.id);
    }
  }
  return frozen;
}

function validateArtifactSemantics(artifacts) {
  const ids = new Set();
  for (const artifact of artifacts) {
    if (ids.has(artifact.id)) fail("DUPLICATE_ARTIFACT", "artifacts: duplicate id");
    ids.add(artifact.id);
    if (!["observed", "partial"].includes(artifact.state) && artifact.value !== undefined && artifact.value !== null) {
      fail("UNKNOWN_VALUE_NOT_ALLOWED", "artifacts: value must be null for a non-data state");
    }
    if (isObject(artifact.coverage)) {
      if (
        typeof artifact.coverage.observed === "number" &&
        typeof artifact.coverage.total === "number" &&
        artifact.coverage.observed > artifact.coverage.total
      ) {
        fail("INVALID_INPUT", "artifacts: coverage observed exceeds total");
      }
    }
  }
  return artifacts;
}

/** Empty frozen base used when the caller does not supply an explicit frozen map. */
export function emptyFrozenInput() {
  return { columns: [], rows: [], cells: [], negatives: [] };
}

function compareIds(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function completenessState(completeness) {
  if (completeness === "complete") return "observed";
  if (completeness === "partial") return "partial";
  return "unknown";
}

function metricRowId(scope, metric) {
  if (scope.type === "total") return `fact:${metric}`;
  if (scope.type === "thread") return `fact:thread:${scope.threadId}:${metric}`;
  return `fact:thread:${scope.threadId}:${scope.phaseId}:${metric}`;
}

function metricRowTitle(scope, metric) {
  if (scope.type === "total") return metric;
  if (scope.type === "thread") return `${metric} (thread: ${scope.threadId})`;
  return `${metric} (thread: ${scope.threadId}, phase: ${scope.phaseId})`;
}

function buildSessionRecords(session, document, path, columnId, frozenRows, rowState) {
  const audit = document.audit;
  const threadRole = new Map();
  for (const thread of audit.threads) threadRole.set(thread.id, thread.role);
  const sessionRole = session.role ?? null;
  const roleFor = (scope) => {
    if (scope.type === "total") return sessionRole ?? "all";
    const role = threadRole.get(scope.threadId);
    return role ?? sessionRole ?? "all";
  };
  const records = new Map();

  const addRecord = (record, label) => {
    if (records.has(record.row)) fail("DUPLICATE_CELL", `${label}: duplicate report row`);
    records.set(record.row, record);
  };

  const pushMetric = (fact, factPath) => {
    const scope =
      fact.scope.type === "total"
        ? { type: "total" }
        : fact.scope.type === "thread"
          ? { type: "thread", threadId: fact.scope.threadId }
          : { type: "phase", threadId: fact.scope.threadId, phaseId: fact.scope.phaseId };
    const row = metricRowId(scope, fact.metric);
    const value = ["observed", "partial"].includes(fact.state)
      ? cloneValue(fact.value)
      : null;
    addRecord(
      {
        row,
        title: metricRowTitle(scope, fact.metric),
        state: fact.state,
        basis: fact.basis,
        value,
        coverage: fact.coverage === null ? null : cloneValue(fact.coverage),
        boundary: metricBoundary(fact.metric),
        address: { ...cloneValue(fact.address), rowId: row },
        method: fact.method,
        role: roleFor(scope),
        metric: fact.metric,
        scope,
        producerFactKind: "metric",
        source: "session",
      },
      factPath,
    );
  };

  for (let index = 0; index < audit.metrics.length; index += 1) {
    pushMetric(audit.metrics[index], `${path}.metrics[${index}]`);
  }

  for (let threadIndex = 0; threadIndex < audit.threads.length; threadIndex += 1) {
    const thread = audit.threads[threadIndex];
    const threadPath = `${path}.threads[${threadIndex}]`;
    for (let index = 0; index < thread.metrics.length; index += 1) {
      pushMetric(thread.metrics[index], `${threadPath}.metrics[${index}]`);
    }
    const role = thread.role ?? sessionRole ?? "all";
    for (let index = 0; index < thread.phases.length; index += 1) {
      const phase = thread.phases[index];
      const row = `phase:${thread.id}:${phase.id}`;
      addRecord(
        {
          row,
          title: `phase ${phase.id} (thread: ${thread.id})`,
          state: completenessState(phase.completeness),
          basis: phase.basis,
          value: cloneValue(phase),
          coverage: null,
          boundary:
            "phase boundary: starts at the phase input entry and ends at the first final stop after it; " +
            "a later input starts a follow-up phase excluded from this phase",
          address: {
            sourceKind: "audit-document",
            sourceId: thread.id,
            threadId: thread.id,
            phaseId: phase.id,
            entryId: null,
            field: "phases",
            rowId: row,
          },
          method: phase.method,
          role,
          producerFactKind: "phase",
          scope: { type: "thread", threadId: thread.id },
          source: "session",
        },
        `${threadPath}.phases[${index}]`,
      );
    }
    const state = completenessState(thread.completeness);
    for (let index = 0; index < thread.tasks.length; index += 1) {
      const task = thread.tasks[index];
      const row = `task:${thread.id}:${task.id}`;
      addRecord(
        {
          row,
          title: `task ${task.id} (thread: ${thread.id})`,
          state,
          basis: "derived",
          value: cloneValue(task),
          coverage: null,
          boundary: "producer task metadata; task status and abort flags are facts, not proof of effect",
          address: {
            sourceKind: "audit-document",
            sourceId: thread.id,
            threadId: thread.id,
            phaseId: null,
            entryId: null,
            field: "tasks",
            rowId: row,
          },
          method: "producer-task-fact-v1",
          role,
          producerFactKind: "task",
          scope: { type: "thread", threadId: thread.id },
          source: "session",
        },
        `${threadPath}.tasks[${index}]`,
      );
    }
    const ledgerRow = `ledger:${thread.id}`;
    addRecord(
      {
        row: ledgerRow,
        title: `ledger (thread: ${thread.id})`,
        state: thread.ledger === null ? "not-observed" : state,
        basis: "derived",
        value: thread.ledger === null ? null : cloneValue(thread.ledger),
        coverage: null,
        boundary:
          "ledger is cumulative and separate from entries; timeKnown=false; comparableToEntries=false; " +
          "never add it to entry/step sums",
        address: {
          sourceKind: "audit-document",
          sourceId: thread.id,
          threadId: thread.id,
          phaseId: null,
          entryId: null,
          field: "ledger",
          rowId: ledgerRow,
        },
        method: "producer-ledger-fact-v1",
        role,
        producerFactKind: "ledger",
        scope: { type: "thread", threadId: thread.id },
        source: "session",
      },
      `${threadPath}.ledger`,
    );
  }

  const ordered = [...records.values()].sort((a, b) => compareIds(a.row, b.row));
  for (const record of ordered) {
    if (!rowState.rowById.has(record.row)) {
      rowState.rowOrder += 1;
      const row = {
        id: record.row,
        title: record.title,
        group: "session facts",
        order: rowState.rowOrder,
      };
      rowState.rows.push(row);
      rowState.dynamicRows.push(row);
      rowState.rowById.set(record.row, row);
    }
    record.column = columnId;
  }
  return ordered;
}

export function buildComparisonMap(input) {
  precheckReportInput(input);
  const decodedInput = decodeWithSchema(ReportInputSchema, input, "input");
  const frozen = decodedInput.frozen === undefined
    ? validateFrozenSemantics(emptyFrozenInput())
    : validateFrozenSemantics(decodedInput.frozen);
  const frozenColumns = frozen.columns;
  const frozenRows = frozen.rows;
  const frozenCells = frozen.cells;
  const negatives = frozen.negatives ?? [];
  const frozenRowIds = new Set(frozenRows.map((row) => row.id));
  const artifacts = validateArtifactSemantics(decodedInput.artifacts ?? []);

  const sessionsInput = decodedInput.sessions ?? [];
  const usedColumns = new Set(frozenColumns.map((column) => column.id));
  const preparedSessions = [];
  for (let index = 0; index < sessionsInput.length; index += 1) {
    const session = sessionsInput[index];
    const path = `input.sessions[${index}]`;
    if (!Object.hasOwn(session, "atif")) fail("INVALID_ATIF_DOCUMENT", `${path}.atif: required`);
    const document = decodeSessionAtif(session.atif, `${path}.atif`);
    const suffix =
      typeof session.label === "string" && SAFE_LABEL_TOKEN_RE.test(session.label)
        ? session.label
        : session.rowId;
    const columnId = `session:${suffix}`;
    if (usedColumns.has(columnId)) fail("DUPLICATE_COLUMN", `${path}: duplicate column`);
    usedColumns.add(columnId);
    preparedSessions.push({
      rowId: session.rowId,
      label: session.label ?? session.rowId,
      role: session.role ?? null,
      columnId,
      document,
    });
  }

  const frozenMaxColumnOrder = Math.max(-1, ...frozenColumns.map((column) => column.order));
  const frozenMaxRowOrder = Math.max(
    frozenRows.length,
    ...frozenRows.map((row) => (Number.isInteger(row.order) ? row.order : 0)),
  );
  const rowState = {
    rows: [...frozenRows],
    dynamicRows: [],
    rowById: new Map(frozenRows.map((row) => [row.id, row])),
    rowOrder: frozenMaxRowOrder,
  };

  const dynamicColumns = [];
  const dynamicCellsByColumn = new Map();
  const sessions = [];
  for (let index = 0; index < preparedSessions.length; index += 1) {
    const session = preparedSessions[index];
    const { document } = session;
    const audit = document.audit;
    const auditSha256 = sha256Hex(safeCanonicalJson(audit, "session audit"));
    const columnId = session.columnId;
    dynamicColumns.push({
      id: columnId,
      label: session.label,
      order: frozenMaxColumnOrder + 1 + index,
      frozen: false,
      kind: "session",
      role: session.role,
      status: audit.status,
      source: { kind: "atif", ref: session.rowId, sha256: auditSha256 },
    });

    const ordered = buildSessionRecords(
      session,
      document,
      `input.sessions[${index}]`,
      columnId,
      frozenRows,
      rowState,
    );
    const cellsForColumn = new Map();
    for (const record of ordered) {
      const { title, ...cell } = record;
      cellsForColumn.set(cell.row, { column: columnId, synthesized: false, ...cell });
    }
    dynamicCellsByColumn.set(columnId, cellsForColumn);
    sessions.push({
      rowId: session.rowId,
      label: session.label,
      role: session.role,
      column: columnId,
      status: audit.status,
      schemaVersion: ATIF_SCHEMA_VERSION,
      auditSha256,
      source: cloneValue(audit.source),
      bounds: cloneValue(audit.bounds),
      issues: cloneValue(audit.issues),
      threadCount: audit.threads.length,
      metricCount:
        audit.metrics.length +
        audit.threads.reduce((total, thread) => total + thread.metrics.length, 0),
      phaseCount: audit.threads.reduce((total, thread) => total + thread.phases.length, 0),
      taskCount: audit.threads.reduce((total, thread) => total + thread.tasks.length, 0),
      entryCount: audit.threads.reduce((total, thread) => total + thread.entries.length, 0),
      threads: audit.threads.map((thread) => ({
        id: thread.id,
        role: thread.role,
        parentId: thread.parentId,
        present: thread.present,
        completeness: thread.completeness,
        phases: thread.phases.length,
        metrics: thread.metrics.length,
        tasks: thread.tasks.length,
        entries: thread.entries.length,
      })),
    });
  }

  for (const artifact of artifacts) {
    if (
      artifact.column === undefined ||
      artifact.row === undefined ||
      !dynamicCellsByColumn.has(artifact.column) ||
      !frozenRowIds.has(artifact.row)
    ) {
      continue;
    }
    const cellsForColumn = dynamicCellsByColumn.get(artifact.column);
    if (cellsForColumn.has(artifact.row)) {
      fail("DUPLICATE_CELL", "artifact binding conflicts with an existing cell");
    }
    const state = artifact.state;
    cellsForColumn.set(artifact.row, {
      column: artifact.column,
      row: artifact.row,
      state,
      basis: artifact.basis,
      value: ["observed", "partial"].includes(state)
        ? (artifact.value === undefined ? null : cloneJson(artifact.value, "artifact.value"))
        : null,
      coverage:
        artifact.coverage === undefined
          ? null
          : cloneJson(artifact.coverage, "artifact.coverage"),
      boundary: artifact.boundary ?? "artifact evidence; not execution proof",
      address: { ...artifact.address, rowId: artifact.row },
      method: artifact.method ?? null,
      role: artifact.role ?? "all",
      source: "artifact",
      artifactId: artifact.id,
      synthesized: false,
    });
  }

  const dynamicCells = [];
  for (let index = 0; index < preparedSessions.length; index += 1) {
    const session = preparedSessions[index];
    const cellsForColumn = dynamicCellsByColumn.get(session.columnId);
    const defaultState = session.document.audit.status === "unsupported" ? "unsupported" : "unknown";
    for (const row of rowState.rows) {
      let cell = cellsForColumn.get(row.id);
      if (!cell) {
        cell = {
          column: session.columnId,
          row: row.id,
          state: defaultState,
          basis: "judgment",
          value: null,
          coverage: null,
          boundary: defaultState === "unsupported"
            ? "audit status unsupported; no measurements"
            : "no evidence supplied; unknown is not zero or success",
          address: {
            sourceKind: "report",
            sourceId: session.columnId,
            rowId: row.id,
            field: `row:${row.id}`,
          },
          method: defaultState === "unsupported"
            ? "synthesized: audit status unsupported"
            : "synthesized: no evidence supplied by report input",
          role: session.role ?? "all",
          source: "synthesized",
          synthesized: true,
        };
        cellsForColumn.set(row.id, cell);
      }
      dynamicCells.push(cell);
    }
  }

  const frozenSha256 = sha256Hex(safeCanonicalJson(frozen, "frozen"));
  const dynamicSha256 = sha256Hex(
    safeCanonicalJson(
      {
        columns: dynamicColumns,
        rows: rowState.dynamicRows,
        cells: dynamicCells,
        artifacts,
        sessions,
      },
      "dynamic report",
    ),
  );
  const base = {
    schema: SCHEMA.map,
    schemaVersion: SCHEMA.mapVersion,
    columns: [...frozenColumns, ...dynamicColumns],
    rows: [...frozenRows, ...rowState.dynamicRows],
    cells: [...frozenCells, ...dynamicCells],
    artifacts,
    sessions,
    negatives,
    frozenSha256,
    dynamicSha256,
  };
  const contentSha256 = sha256Hex(safeCanonicalJson(base, "report map"));
  return { ...base, contentSha256 };
}

export function renderReport(input) {
  const map = isObject(input) && input.schema === SCHEMA.map
    ? input
    : buildComparisonMap(input);
  return { markdown: renderMarkdown(map), data: map };
}
