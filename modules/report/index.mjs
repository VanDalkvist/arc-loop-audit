// Arc Loop Audit · report module
//
// Pure deterministic comparison-map composer and Markdown renderer over the
// public pi-durable-audit ATIF v2.0 contract. ATIF validation/decoding and all
// session metrics/phases come from the single producer decoder; this module
// never recomputes session analytics and does not accept the retired
// snapshot/projection API. No filesystem, shell, SQLite, network, clock,
// randomness, Pi or Arc Loop core imports.

import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { Schema } from "effect";
import {
  ATIF_AUDIT_EXTENSION_NAMESPACE,
  ATIF_SCHEMA_VERSION,
  canonicalJson,
  decodeAtifAuditDocument,
} from "pi-durable-audit/schema";
import { defaultFrozenInput, FROZEN_SOURCE, LEGACY_STATES } from "./frozen.mjs";
import { renderMarkdown, renderDetailsMarkdown } from "./render.mjs";
import { metricBoundary } from "./metrics.mjs";

export {
  canonicalJson,
  renderMarkdown,
  renderDetailsMarkdown,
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
  mapVersion: 2,
  overlay: "arc-loop-audit.overlay",
  overlayVersion: 1,
});

export const OVERLAY_SCHEMA = Object.freeze({
  schema: SCHEMA.overlay,
  schemaVersion: SCHEMA.overlayVersion,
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

const MAX_PAGED_PAGES = 64;
const PRODUCER_COMPOSE_ERROR_CODES = new Set([
  "INVALID_PAGED_INPUT",
  "PAGE_CHAIN_MISMATCH",
  "SOURCE_MISMATCH",
  "DUPLICATE_ID",
  "LEDGER_DUPLICATE",
  "LEDGER_MISSING",
  "PAGE_LIMIT_EXCEEDED",
  "THREAD_MISMATCH",
]);
const requireFromReport = createRequire(import.meta.url);
let composePagedAuditLoaderDone = false;
let composePagedAuditFunction = null;

function getComposePagedAudit() {
  if (!composePagedAuditLoaderDone) {
    composePagedAuditLoaderDone = true;
    try {
      const loaded = requireFromReport("pi-durable-audit/compose");
      if (typeof loaded?.composePagedAudit === "function") {
        composePagedAuditFunction = loaded.composePagedAudit;
      } else if (typeof loaded?.default?.composePagedAudit === "function") {
        composePagedAuditFunction = loaded.default.composePagedAudit;
      }
    } catch {
      composePagedAuditFunction = null;
    }
  }
  return composePagedAuditFunction;
}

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
  "continuation",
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

const BASE64URL_TOKEN_RE = /^[A-Za-z0-9_-]{1,60000}$/u;
const CONTINUATION_MAX_NODES = 4096;
const CONTINUATION_MAX_DEPTH = 16;
const CONTINUATION_MAX_ARRAY = 512;
const CONTINUATION_MAX_KEYS = 64;

function privacyTokenViolation(value) {
  if (typeof value !== "string") return true;
  if (value.length === 0 || value.length > 256) return true;
  const { candidates, unresolved } = decodePercentCandidates(value);
  if (unresolved) return true;
  for (const text of candidates) {
    if (/\s/u.test(text)) return true;
    if (privacyStringViolation(text)) return true;
  }
  return false;
}

function validateContinuationPayload(value, path, state, depth) {
  state.nodes += 1;
  if (state.nodes > CONTINUATION_MAX_NODES) privacyViolation("continuation-nodes", path);
  if (depth > CONTINUATION_MAX_DEPTH) privacyViolation("continuation-depth", path);
  if (typeof value === "string") {
    if (privacyTokenViolation(value)) privacyViolation("continuation-string", path);
    return;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) privacyViolation("continuation-number", path);
    return;
  }
  if (value === null || typeof value === "boolean") return;
  if (Array.isArray(value)) {
    if (value.length > CONTINUATION_MAX_ARRAY) privacyViolation("continuation-array", path);
    for (let index = 0; index < value.length; index += 1) {
      validateContinuationPayload(value[index], `${path}[${index}]`, state, depth + 1);
    }
    return;
  }
  if (!isObject(value)) privacyViolation("continuation-value", path);
  const keys = Object.keys(value);
  if (keys.length > CONTINUATION_MAX_KEYS) privacyViolation("continuation-keys", path);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    if (privacyTokenViolation(key)) privacyViolation("continuation-key", `${path}[field ${index}]`);
    if (PRIVACY_FORBIDDEN_KEYS.has(key.toLowerCase())) {
      privacyViolation("continuation-key", `${path}[field ${index}]`);
    }
    validateContinuationPayload(value[key], `${path}[field ${index}]`, state, depth + 1);
  }
}

function validatePagingContinuation(value, path) {
  if (value === null) return;
  if (typeof value !== "string" || !BASE64URL_TOKEN_RE.test(value)) {
    privacyViolation("continuation-token", path);
  }
  let buffer;
  let decoded;
  try {
    buffer = Buffer.from(value, "base64url");
    decoded = buffer.toString("utf8");
  } catch {
    privacyViolation("continuation-token", path);
  }
  try {
    if (Buffer.from(decoded, "utf8").toString("base64url") !== value) {
      privacyViolation("continuation-token", path);
    }
  } catch {
    privacyViolation("continuation-token", path);
  }
  let parsed;
  try {
    parsed = JSON.parse(decoded);
  } catch {
    privacyViolation("continuation-json", path);
  }
  let canonicalDecoded;
  try {
    canonicalDecoded = canonicalJson(parsed);
  } catch {
    privacyViolation("continuation-json", path);
  }
  if (decoded !== canonicalDecoded) {
    privacyViolation("continuation-json", path);
  }
  validateContinuationPayload(parsed, path, { nodes: 0 }, 0);
}

function privacyWalk(
  value,
  path,
  depth,
  skipKeyDeny = false,
  usageObject = false,
  pagingObject = false,
  allowPagingKey = false,
) {
  if (depth > 32) privacyViolation("depth", path);
  if (typeof value === "string") {
    if (privacyStringViolation(value)) privacyViolation("string", path);
    return;
  }
  if (value === null || typeof value === "number" || typeof value === "boolean") return;
  if (Array.isArray(value)) {
    if (value.length > 8192) privacyViolation("array", path);
    for (let index = 0; index < value.length; index += 1) {
      privacyWalk(value[index], `${path}[${index}]`, depth + 1, false, false, false, false);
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
        privacyWalk(
          child[namespace],
          `${path}[extensions][${nsIndex}]`,
          depth + 1,
          false,
          false,
          false,
          true,
        );
      }
      continue;
    }
    if (privacyStringViolation(key)) privacyViolation("key", `${path}[field ${index}]`);
    if (pagingObject && key === "continuation") {
      validatePagingContinuation(child, `${path}[field ${index}]`);
      continue;
    }
    if (allowPagingKey && key === "paging" && isObject(child)) {
      privacyWalk(child, `${path}[field ${index}]`, depth + 1, false, false, true, false);
      continue;
    }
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
      privacyWalk(child, `${path}[field ${index}]`, depth + 1, false, true, false, false);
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
          false,
          false,
        );
      }
      continue;
    }
    privacyWalk(
      child,
      `${path}[field ${index}]`,
      depth + 1,
      false,
      false,
      false,
      depth === 0 && key === "audit",
    );
  }
}

function privacyOriginalViolation(value) {
  if (typeof value !== "string") return false;
  const { candidates, unresolved } = decodePercentCandidates(value);
  if (unresolved) return true;
  for (const text of candidates) {
    if (hasUnsafeChars(text)) return true;
    if (hasLocalPath(text)) return true;
    for (const pattern of PRIVACY_CREDENTIAL_PATTERNS) {
      if (pattern.test(text)) return true;
    }
  }
  return false;
}

function overlayPrivacyWalk(value, path, depth, skipOriginalValue = false) {
  if (depth > 24) privacyViolation("overlay-depth", path);
  if (typeof value === "string") {
    if (skipOriginalValue) return;
    if (privacyStringViolation(value)) privacyViolation("overlay-string", path);
    return;
  }
  if (value === null || typeof value === "number" || typeof value === "boolean") return;
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      overlayPrivacyWalk(value[index], `${path}[${index}]`, depth + 1, false);
    }
    return;
  }
  if (!isObject(value)) privacyViolation("overlay-value", path);
  const keys = Object.keys(value);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    if (privacyStringViolation(key)) privacyViolation("overlay-key", `${path}[field ${index}]`);
    if (key === "original") {
      if (privacyOriginalViolation(value[key])) {
        privacyViolation("overlay-original", `${path}[field ${index}]`);
      }
      continue;
    }
    overlayPrivacyWalk(value[key], `${path}[field ${index}]`, depth + 1, false);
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

function precheckOverlayTree(value, path, depth = 0) {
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
      precheckOverlayTree(value[index], `${path}[${index}]`, depth + 1);
    }
    return;
  }
  if (!isObject(value)) fail("INVALID_INPUT", `${path}: unsupported JSON value`);
  const keys = Object.keys(value);
  if (keys.length > 256) fail("INPUT_TOO_LARGE", `${path}: object has too many fields`);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    if (hasLocalPath(key)) fail("LOCAL_PATH_NOT_ALLOWED", `${path}: local path in key at key index ${index}`);
    if (hasUnsafeCharsInCandidates(key)) {
      fail("PRIVACY_VIOLATION", `${path}: unsupported key characters at key index ${index}`);
    }
    precheckOverlayTree(value[key], `${path}[field ${index}]`, depth + 1);
  }
}

function precheckReportInput(raw) {
  if (!isObject(raw)) fail("INVALID_INPUT", "input: expected object");
  if (raw.schema !== SCHEMA.reportInput) fail("INVALID_SCHEMA", "input.schema");
  if (raw.schemaVersion !== SCHEMA.reportInputVersion) {
    fail("UNSUPPORTED_SCHEMA", "input.schemaVersion: unsupported schema version");
  }
  precheckKeys(raw, "input", new Set(["sessions", "overlays"]));
  if (raw.overlays !== undefined) precheckOverlayTree(raw.overlays, "input.overlays", 0);
  if (raw.sessions !== undefined) {
    if (!Array.isArray(raw.sessions)) fail("INVALID_INPUT", "input.sessions: expected array");
    for (let index = 0; index < raw.sessions.length; index += 1) {
      const session = raw.sessions[index];
      const sessionPath = `input.sessions[${index}]`;
      if (isObject(session)) {
        const hasAtif = Object.hasOwn(session, "atif");
        const hasPages = Object.hasOwn(session, "pages");
        if (hasAtif === hasPages) {
          fail("INVALID_INPUT", `${sessionPath}: exactly one of atif or pages is required`);
        }
        if (hasPages) {
          const pages = session.pages;
          if (!Array.isArray(pages) || pages.length < 1 || pages.length > MAX_PAGED_PAGES) {
            fail(
              "INVALID_PAGED_CHAIN",
              `${sessionPath}.pages: expected 1..${MAX_PAGED_PAGES} ordered ATIF page documents`,
            );
          }
          for (let pageIndex = 0; pageIndex < pages.length; pageIndex += 1) {
            const page = pages[pageIndex];
            if (typeof page !== "string" && !Array.isArray(page)) {
              fail(
                "INVALID_ATIF_DOCUMENT",
                `${sessionPath}.pages[${pageIndex}]: expected ATIF NDJSON string or record array`,
              );
            }
          }
        }
        precheckKeys(session, sessionPath, new Set(["atif", "pages"]));
      } else {
        precheckValue(session, sessionPath, 1);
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
  atif: Schema.optionalKey(Schema.Unknown),
  pages: Schema.optionalKey(Schema.Unknown),
});
const SourceRefSchema = Schema.Struct({
  repo: textSchema(120),
  ref: textSchema(120),
  path: textSchema(240),
  section: Schema.optionalKey(textSchema(120)),
  lines: Schema.optionalKey(textSchema(64)),
  sha256: Schema.optionalKey(Schema.String.pipe(Schema.check(Schema.isPattern(HEX64_RE)))),
});
const OverlayTargetSchema = Schema.Struct({
  kind: Schema.Literals(["column-coverage", "negative", "frozen-cell"]),
  column: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  field: Schema.optionalKey(textSchema(64)),
  id: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
  row: Schema.optionalKey(tokenSchema(SAFE_TOKEN_RE, 128)),
});
const OverlayEntrySchema = Schema.Struct({
  id: tokenSchema(SAFE_TOKEN_RE, 128),
  target: OverlayTargetSchema,
  original: textSchema(600),
  correction: textSchema(900),
  limits: Schema.optionalKey(textSchema(600)),
  basis: BasisSchema,
  sourceRefs: Schema.Array(SourceRefSchema).pipe(
    Schema.check(Schema.isMinLength(1)),
    Schema.check(Schema.isMaxLength(8)),
  ),
});
const OverlayBaseSchema = Schema.Struct({
  mapSourceRef: Schema.optionalKey(textSchema(240)),
  mapSha256: Schema.optionalKey(Schema.String.pipe(Schema.check(Schema.isPattern(HEX64_RE)))),
  frozenSha256: Schema.optionalKey(Schema.String.pipe(Schema.check(Schema.isPattern(HEX64_RE)))),
});
const OverlaySchema = Schema.Struct({
  schema: Schema.Literal(SCHEMA.overlay),
  schemaVersion: Schema.Literal(SCHEMA.overlayVersion),
  id: tokenSchema(SAFE_TOKEN_RE, 128),
  base: Schema.optionalKey(OverlayBaseSchema),
  entries: Schema.Array(OverlayEntrySchema).pipe(
    Schema.check(Schema.isMinLength(1)),
    Schema.check(Schema.isMaxLength(32)),
  ),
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
  overlays: Schema.optionalKey(
    Schema.Array(OverlaySchema).pipe(Schema.check(Schema.isMaxLength(8))),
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

function sanitizeComposedPaging(paging) {
  if (!isObject(paging)) return null;
  return {
    version: typeof paging.version === "number" ? paging.version : null,
    sourceId: typeof paging.sourceId === "string" ? paging.sourceId : null,
    complete: paging.complete === true,
    ledgerPolicy: typeof paging.ledgerPolicy === "string" ? paging.ledgerPolicy : null,
  };
}

function composeSessionPages(pages, path) {
  if (!Array.isArray(pages) || pages.length < 1 || pages.length > MAX_PAGED_PAGES) {
    fail("INVALID_PAGED_CHAIN", `${path}: expected 1..${MAX_PAGED_PAGES} ordered page documents`);
  }
  const pageAudits = [];
  for (let index = 0; index < pages.length; index += 1) {
    const pagePath = `${path}[${index}]`;
    const document = decodeSessionAtif(pages[index], pagePath);
    if (!isObject(document.audit?.paging)) {
      fail("INVALID_PAGED_CHAIN", `${pagePath}: producer paging metadata is required`);
    }
    if (!Array.isArray(document.audit.threads) || document.audit.threads.length !== 1) {
      fail("INVALID_PAGED_CHAIN", `${pagePath}: exactly one logical thread is required per page`);
    }
    pageAudits.push(document.audit);
  }
  const composePagedAudit = getComposePagedAudit();
  if (composePagedAudit === null) {
    fail("PRODUCER_COMPOSE_UNAVAILABLE", `${path}: producer composePagedAudit API is unavailable`);
  }
  let result;
  try {
    result = composePagedAudit(pageAudits);
  } catch (error) {
    const rawCode = isObject(error) && typeof error.code === "string"
      ? error.code
      : "PAGED_CHAIN_REJECTED";
    const findingCode = PRODUCER_COMPOSE_ERROR_CODES.has(rawCode)
      ? rawCode
      : "PAGED_CHAIN_REJECTED";
    fail("INVALID_PAGED_CHAIN", `${path}: producer rejected paged chain`, {
      findings: [{ code: findingCode }],
    });
  }
  if (!isObject(result) || result.ok !== true || !isObject(result.audit)) {
    fail("INVALID_PAGED_CHAIN", `${path}: producer compose result is malformed`);
  }
  const audit = result.audit;
  const thread = Array.isArray(audit.threads) && audit.threads.length === 1
    ? audit.threads[0]
    : null;
  if (
    thread === null ||
    !isObject(audit.source) ||
    !Array.isArray(audit.issues) ||
    !Array.isArray(audit.metrics) ||
    !Array.isArray(thread.phases) ||
    !Array.isArray(thread.metrics) ||
    !Array.isArray(thread.entries) ||
    !Array.isArray(thread.tasks)
  ) {
    fail("INVALID_PAGED_CHAIN", `${path}: composed producer audit is malformed`);
  }
  return {
    audit,
    pageCount: pages.length,
    paging: sanitizeComposedPaging(audit.paging),
  };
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

function validateOverlays(overlays, frozen, frozenSha256) {
  if (overlays.length === 0) return [];
  const columnIds = new Set(frozen.columns.map((column) => column.id));
  const negativeById = new Map((frozen.negatives ?? []).map((negative) => [negative.id, negative]));
  const frozenCellByKey = new Map(
    frozen.cells.map((cell) => [`${cell.column}\u0000${cell.row}`, cell]),
  );
  const seenOverlayIds = new Set();
  const seenEntryIds = new Set();
  const seenTargets = new Set();
  const normalizedOverlays = [];

  const originalForCell = (cell) => {
    if (cell.value !== undefined) {
      return typeof cell.value === "string" ? cell.value : safeCanonicalJson(cell.value, "frozen cell");
    }
    return String(cell.state);
  };

  for (let overlayIndex = 0; overlayIndex < overlays.length; overlayIndex += 1) {
    const overlay = overlays[overlayIndex];
    const overlayPath = `input.overlays[${overlayIndex}]`;
    if (seenOverlayIds.has(overlay.id)) fail("DUPLICATE_OVERLAY", `${overlayPath}: duplicate id`);
    seenOverlayIds.add(overlay.id);
    if (overlay.base !== undefined) {
      if (
        overlay.base.frozenSha256 !== undefined &&
        overlay.base.frozenSha256 !== frozenSha256
      ) {
        fail("INVALID_OVERLAY_BASE", `${overlayPath}.base: frozenSha256 mismatch`);
      }
      if (
        overlay.base.mapSha256 !== undefined &&
        overlay.base.mapSha256 !== FROZEN_SOURCE.sha256
      ) {
        fail("INVALID_OVERLAY_BASE", `${overlayPath}.base: mapSha256 mismatch`);
      }
    }
    overlayPrivacyWalk(overlay, overlayPath, 0, false);
    const entries = [...overlay.entries]
      .sort((a, b) => compareIds(a.id, b.id))
      .map((entry, entryIndex) => {
        const entryPath = `${overlayPath}.entries[${entry.id}]`;
        if (seenEntryIds.has(entry.id)) {
          fail("DUPLICATE_OVERLAY_ENTRY", `${overlayPath}: duplicate entry id at entry ${entryIndex}`);
        }
        seenEntryIds.add(entry.id);
        const target = entry.target;
        let targetKey;
        let allowedOriginals;
        if (target.kind === "column-coverage") {
          if (
            target.column === undefined ||
            target.field !== "coverage" ||
            target.id !== undefined ||
            target.row !== undefined
          ) {
            fail("INVALID_OVERLAY_TARGET", `${entryPath}.target: malformed column-coverage target`);
          }
          if (!columnIds.has(target.column)) {
            fail("INVALID_OVERLAY_TARGET", `${entryPath}.target: unknown frozen column`);
          }
          targetKey = `column-coverage\u0000${target.column}`;
          allowedOriginals = [
            ...new Set(
              frozen.cells
                .filter((cell) => cell.column === target.column && typeof cell.coverage === "string")
                .map((cell) => cell.coverage),
            ),
          ];
        } else if (target.kind === "negative") {
          if (
            target.id === undefined ||
            target.column !== undefined ||
            target.field !== undefined ||
            target.row !== undefined
          ) {
            fail("INVALID_OVERLAY_TARGET", `${entryPath}.target: malformed negative target`);
          }
          const negative = negativeById.get(target.id);
          if (negative === undefined) {
            fail("INVALID_OVERLAY_TARGET", `${entryPath}.target: unknown frozen negative`);
          }
          targetKey = `negative\u0000${target.id}`;
          allowedOriginals = [negative.text];
        } else {
          if (
            target.column === undefined ||
            target.row === undefined ||
            target.id !== undefined ||
            target.field !== undefined
          ) {
            fail("INVALID_OVERLAY_TARGET", `${entryPath}.target: malformed frozen-cell target`);
          }
          const cell = frozenCellByKey.get(`${target.column}\u0000${target.row}`);
          if (cell === undefined) {
            fail("INVALID_OVERLAY_TARGET", `${entryPath}.target: unknown frozen cell`);
          }
          targetKey = `frozen-cell\u0000${target.column}\u0000${target.row}`;
          allowedOriginals = [originalForCell(cell)];
        }
        if (seenTargets.has(targetKey)) {
          fail("DUPLICATE_OVERLAY_TARGET", `${entryPath}.target: duplicate overlay target`);
        }
        seenTargets.add(targetKey);
        if (!allowedOriginals.includes(entry.original)) {
          fail("INVALID_OVERLAY_TARGET", `${entryPath}.original: does not match frozen target`);
        }
        const sourceRefs = [...entry.sourceRefs]
          .map((ref) => ({
            ...ref,
            sha256: ref.sha256,
          }))
          .sort((a, b) => compareIds(safeCanonicalJson(a, "source ref"), safeCanonicalJson(b, "source ref")));
        return {
          ...entry,
          target: { ...target },
          sourceRefs,
        };
      });
    normalizedOverlays.push({ ...overlay, entries });
  }
  return normalizedOverlays.sort((a, b) => compareIds(a.id, b.id));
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

function buildSessionRecords(session, document, path, columnId) {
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

  return [...records.values()].sort((a, b) => compareIds(a.row, b.row));
}

function metricUnit(metric) {
  if (typeof metric !== "string") return "unknown";
  if (metric === "cost.total") return "usd-estimate";
  if (metric === "cost.provenance" || metric === "cost.payment") return "label";
  if (metric === "tasks.byStatus") return "count-by-status";
  if (metric === "ledger.present") return "boolean";
  if (metric.endsWith("Count")) return "count";
  if (metric.startsWith("tokens.") || /^ledger\.(?:models|tools)\.totalTokens$/u.test(metric)) {
    return "tokens";
  }
  if (metric.startsWith("time.")) return "ms";
  if (
    metric.startsWith("entries.") ||
    metric.startsWith("toolCalls.") ||
    metric.startsWith("toolResults.") ||
    metric.startsWith("toolPairs.") ||
    metric.startsWith("nested.") ||
    metric.startsWith("tasks.") ||
    metric.startsWith("usage.") ||
    metric.startsWith("ledger.")
  ) {
    return "count";
  }
  return metric;
}

function taskToken(value) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "boolean" || typeof value === "number") return String(value);
  if (typeof value === "string") return value;
  return safeCanonicalJson(value, "task type");
}

function dynamicAxisForRecord(record) {
  const role = record.role ?? "all";
  if (record.producerFactKind === "metric") {
    const scopeType = record.scope?.type ?? "unknown";
    const metric = record.metric;
    const unit = metricUnit(metric);
    const baseId = `axis:metric:${scopeType}:${metric}:${unit}:${role}`;
    return {
      baseId,
      title: `${metric} · scope=${scopeType} · role=${role} · unit=${unit}`,
      group: "metric axes",
      sortKey: `0:${scopeType === "total" ? "0" : scopeType === "thread" ? "1" : "2"}:${metric}:${role}:${unit}`,
      axis: { kind: "metric", metric, unit, scope: scopeType, role },
    };
  }
  if (record.producerFactKind === "phase") {
    const method = typeof record.method === "string" ? record.method : "unknown";
    const baseId = `axis:phase:${role}:${method}`;
    return {
      baseId,
      title: `phase boundary · role=${role} · method=${method}`,
      group: "phase axes",
      sortKey: `1:${role}:${method}`,
      axis: { kind: "phase", role, method },
    };
  }
  if (record.producerFactKind === "task") {
    const task = isObject(record.value) ? record.value : {};
    const status = task.status === undefined ? null : task.status;
    const background = task.background === undefined ? null : task.background;
    const abortRequested = task.abortRequested === undefined ? null : task.abortRequested;
    const statusToken = taskToken(status);
    const backgroundToken = taskToken(background);
    const abortToken = taskToken(abortRequested);
    const baseId =
      `axis:task:${role}:status=${statusToken}:background=${backgroundToken}` +
      `:abortRequested=${abortToken}`;
    return {
      baseId,
      title:
        `task · role=${role} · status=${statusToken} · background=${backgroundToken} · ` +
        `abortRequested=${abortToken}`,
      group: "task types",
      sortKey: `2:${role}:${statusToken}:${backgroundToken}:${abortToken}`,
      axis: { kind: "task", role, taskType: { status, background, abortRequested } },
    };
  }
  const baseId = `axis:ledger:${role}`;
  return {
    baseId,
    title: `ledger · role=${role}`,
    group: "ledger axes",
    sortKey: `3:${role}`,
    axis: { kind: "ledger", role },
  };
}

function countValues(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}

function detailIdFor(column, row) {
  return `d:${column.length}:${column}:${row.length}:${row}`;
}

function detailsFromFrozenCell(cell) {
  const fact = {
    detailId: detailIdFor(cell.column, cell.row),
    column: cell.column,
    axisId: cell.row,
    sourceRowId: cell.row,
    producerFactKind: "frozen",
    state: cell.state,
    basis: cell.basis,
    value: cell.value === undefined ? null : cloneValue(cell.value),
    coverage: cell.coverage === undefined ? null : cloneValue(cell.coverage),
    boundary: null,
    address: cloneValue(cell.address),
    method: cell.method === undefined ? null : cell.method,
    role: cell.role ?? "all",
    source: cell.address?.sourceKind ?? "frozen",
  };
  return fact;
}

function detailsFromRecord(record, columnId, axisId) {
  const fact = {
    detailId: detailIdFor(columnId, record.row),
    column: columnId,
    axisId,
    sourceRowId: record.row,
    producerFactKind:
      record.producerFactKind ?? (record.source === "artifact" ? "artifact" : "fact"),
    state: record.state,
    basis: record.basis,
    value: record.value === undefined ? null : cloneValue(record.value),
    coverage: record.coverage === undefined ? null : cloneValue(record.coverage),
    boundary: record.boundary === undefined ? null : record.boundary,
    address: cloneValue(record.address),
    method: record.method === undefined ? null : record.method,
    role: record.role ?? "all",
    source: record.source ?? "unknown",
  };
  if (record.metric !== undefined) fact.metric = record.metric;
  if (record.scope !== undefined) fact.scope = cloneValue(record.scope);
  if (record.artifactId !== undefined) fact.artifactId = record.artifactId;
  return fact;
}

function buildSummary({
  view,
  columns,
  rows,
  cells,
  details,
  artifacts,
  sessions,
  negatives,
  overlays,
  frozenRowIds,
}) {
  const stateOrder = [...new Set([...STATE, ...LEGACY_STATES])];
  const factStateCounts = new Map(stateOrder.map((state) => [state, 0]));
  for (const fact of details.facts) {
    factStateCounts.set(fact.state, (factStateCounts.get(fact.state) ?? 0) + 1);
  }
  const factKinds = new Map();
  for (const fact of details.facts) {
    factKinds.set(fact.producerFactKind, (factKinds.get(fact.producerFactKind) ?? 0) + 1);
  }
  const rowKinds = new Map([
    ["frozen", 0],
    ["metric", 0],
    ["phase", 0],
    ["task", 0],
    ["ledger", 0],
  ]);
  for (const row of rows) {
    let kind = row.axis?.kind;
    if (kind === undefined) {
      if (frozenRowIds.has(row.id)) kind = "frozen";
      else if (row.id.startsWith("fact:")) kind = "metric";
      else if (row.id.startsWith("phase:")) kind = "phase";
      else if (row.id.startsWith("task:")) kind = "task";
      else if (row.id.startsWith("ledger:")) kind = "ledger";
      else kind = "frozen";
    }
    rowKinds.set(kind, (rowKinds.get(kind) ?? 0) + 1);
  }
  const frozenColumnCount = columns.filter((column) => column.frozen === true).length;
  const synthesizedCells = cells.filter((cell) => cell.synthesized === true).length;
  const groupedCells = cells.filter((cell) => cell.kind === "group").length;
  return {
    view,
    columns: {
      total: columns.length,
      frozen: frozenColumnCount,
      dynamic: columns.length - frozenColumnCount,
    },
    rows: {
      total: rows.length,
      frozen: rowKinds.get("frozen") ?? 0,
      metric: rowKinds.get("metric") ?? 0,
      phase: rowKinds.get("phase") ?? 0,
      task: rowKinds.get("task") ?? 0,
      ledger: rowKinds.get("ledger") ?? 0,
    },
    cells: {
      total: rows.length * columns.length,
      present: cells.length,
      primary: cells.length - synthesizedCells - groupedCells,
      grouped: groupedCells,
      synthesized: synthesizedCells,
      missing: rows.length * columns.length - cells.length,
    },
    facts: {
      total: details.facts.length,
      byKind: Object.fromEntries([...factKinds.entries()].sort(([a], [b]) => compareIds(a, b))),
      states: Object.fromEntries(
        stateOrder.map((state) => [state, factStateCounts.get(state) ?? 0]),
      ),
    },
    negatives: negatives.length,
    artifacts: artifacts.length,
    sessions: sessions.length,
    overlays: overlays.length,
  };
}

export function buildComparisonMap(input, options = {}) {
  if (!isObject(options)) fail("INVALID_INPUT", "options: expected object");
  for (const key of Object.keys(options)) {
    if (key !== "view") fail("INVALID_INPUT", "options: unexpected field");
  }
  const view = options.view === undefined ? "compact" : options.view;
  if (view !== "compact" && view !== "full") {
    fail("INVALID_INPUT", "options.view: expected compact or full");
  }

  precheckReportInput(input);
  const decodedInput = decodeWithSchema(ReportInputSchema, input, "input");
  const frozen = decodedInput.frozen === undefined
    ? validateFrozenSemantics(emptyFrozenInput())
    : validateFrozenSemantics(decodedInput.frozen);
  const frozenSha256 = sha256Hex(safeCanonicalJson(frozen, "frozen"));
  const frozenColumns = frozen.columns;
  const frozenRows = frozen.rows;
  const frozenCells = frozen.cells;
  const negatives = frozen.negatives ?? [];
  const frozenRowById = new Map(frozenRows.map((row) => [row.id, row]));
  const frozenRowIds = new Set(frozenRows.map((row) => row.id));
  const artifacts = validateArtifactSemantics(decodedInput.artifacts ?? []);
  const overlays = validateOverlays(decodedInput.overlays ?? [], frozen, frozenSha256);

  const sessionsInput = decodedInput.sessions ?? [];
  const usedColumns = new Set(frozenColumns.map((column) => column.id));
  const preparedSessions = [];
  for (let index = 0; index < sessionsInput.length; index += 1) {
    const session = sessionsInput[index];
    const path = `input.sessions[${index}]`;
    let document;
    let chainInfo = null;
    if (Object.hasOwn(session, "pages")) {
      const composed = composeSessionPages(session.pages, `${path}.pages`);
      document = { audit: composed.audit };
      chainInfo = { pageCount: composed.pageCount, paging: composed.paging };
    } else {
      if (!Object.hasOwn(session, "atif")) fail("INVALID_ATIF_DOCUMENT", `${path}.atif: required`);
      document = decodeSessionAtif(session.atif, `${path}.atif`);
    }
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
      chainInfo,
    });
  }

  const frozenMaxColumnOrder = Math.max(-1, ...frozenColumns.map((column) => column.order));
  const frozenMaxRowOrder = Math.max(
    frozenRows.length,
    ...frozenRows.map((row) => (Number.isInteger(row.order) ? row.order : 0)),
  );

  const dynamicColumns = [];
  const sessions = [];
  const primaryByColumn = new Map();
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
      ...(session.chainInfo === null ? {} : { pageCount: session.chainInfo.pageCount }),
      source: {
        kind: session.chainInfo === null ? "atif" : "atif-paged-chain",
        ref: session.rowId,
        sha256: auditSha256,
      },
    });
    const ordered = buildSessionRecords(
      session,
      document,
      `input.sessions[${index}]`,
      columnId,
    );
    primaryByColumn.set(columnId, ordered);
    sessions.push({
      rowId: session.rowId,
      label: session.label,
      role: session.role,
      column: columnId,
      ...(session.chainInfo === null
        ? {}
        : {
            mode: "paged-chain",
            pageCount: session.chainInfo.pageCount,
            paging: cloneValue(session.chainInfo.paging),
          }),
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
        ...(session.chainInfo === null
          ? {}
          : {
              truncation: cloneValue(thread.truncation),
              window: cloneValue(thread.window),
              ...(Array.isArray(thread.inputPhases)
                ? { inputPhases: thread.inputPhases.length }
                : {}),
            }),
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
      !primaryByColumn.has(artifact.column) ||
      !frozenRowIds.has(artifact.row)
    ) {
      continue;
    }
    const records = primaryByColumn.get(artifact.column);
    if (records.some((record) => record.row === artifact.row)) {
      fail("DUPLICATE_CELL", "artifact binding conflicts with an existing cell");
    }
    const state = artifact.state;
    records.push({
      row: artifact.row,
      title: frozenRowById.get(artifact.row)?.title ?? artifact.row,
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
      producerFactKind: "artifact",
    });
  }

  const allColumns = [...frozenColumns, ...dynamicColumns];
  const detailsFacts = frozenCells.map((cell) => detailsFromFrozenCell(cell));
  const recordAxisId = new Map();
  const axisBuckets = new Map();
  const usedAxisIds = new Set(frozenRowIds);
  const axisIdByBase = new Map();
  const allocateAxisId = (baseId) => {
    if (axisIdByBase.has(baseId)) return axisIdByBase.get(baseId);
    let candidate = baseId;
    let suffix = 2;
    while (usedAxisIds.has(candidate)) {
      candidate = `${baseId}:${suffix}`;
      suffix += 1;
    }
    usedAxisIds.add(candidate);
    axisIdByBase.set(baseId, candidate);
    return candidate;
  };

  for (const session of preparedSessions) {
    const columnId = session.columnId;
    for (const record of primaryByColumn.get(columnId)) {
      if (record.source === "artifact") {
        const axisId = record.row;
        recordAxisId.set(record, axisId);
        detailsFacts.push(detailsFromRecord(record, columnId, axisId));
        continue;
      }
      const descriptor = dynamicAxisForRecord(record);
      const axisId = allocateAxisId(descriptor.baseId);
      recordAxisId.set(record, axisId);
      let bucket = axisBuckets.get(axisId);
      if (bucket === undefined) {
        bucket = {
          axisId,
          title: descriptor.title,
          group: descriptor.group,
          axis: descriptor.axis,
          sortKey: descriptor.sortKey,
          byColumn: new Map(),
        };
        axisBuckets.set(axisId, bucket);
      }
      const list = bucket.byColumn.get(columnId) ?? [];
      list.push(record);
      bucket.byColumn.set(columnId, list);
      detailsFacts.push(detailsFromRecord(record, columnId, axisId));
    }
  }
  detailsFacts.sort((a, b) => compareIds(a.detailId, b.detailId));
  const details = {
    facts: detailsFacts,
    negatives: cloneValue(negatives),
    artifacts: cloneValue(artifacts),
    sessions: cloneValue(sessions),
  };

  let rows;
  let cells;
  if (view === "full") {
    const rowState = {
      rows: [...frozenRows],
      dynamicRows: [],
      rowById: new Map(frozenRows.map((row) => [row.id, row])),
      rowOrder: frozenMaxRowOrder,
    };
    const cellsByColumnMap = new Map();
    for (const session of preparedSessions) {
      const columnId = session.columnId;
      const cellsForColumn = new Map();
      for (const record of primaryByColumn.get(columnId)) {
        if (record.source !== "artifact") {
          const { title, ...cell } = record;
          cellsForColumn.set(cell.row, { column: columnId, synthesized: false, ...cell });
        } else {
          const { title, producerFactKind, ...cell } = record;
          cellsForColumn.set(cell.row, { column: columnId, synthesized: false, ...cell });
        }
      }
      cellsByColumnMap.set(columnId, cellsForColumn);
      for (const record of primaryByColumn.get(columnId)) {
        if (record.source === "artifact") continue;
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
      }
    }
    const dynamicCells = [];
    for (const session of preparedSessions) {
      const cellsForColumn = cellsByColumnMap.get(session.columnId);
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
    rows = [...frozenRows, ...rowState.dynamicRows];
    cells = [...frozenCells, ...dynamicCells];
  } else {
    const frozenCompactRows = frozenRows.map((row) => ({
      ...cloneValue(row),
      axis: { kind: "frozen", frozenRowId: row.id },
    }));
    const dynamicAxisRows = [...axisBuckets.values()]
      .sort((a, b) => compareIds(a.sortKey, b.sortKey))
      .map((bucket, index) => ({
        id: bucket.axisId,
        title: bucket.title,
        group: bucket.group,
        order: frozenMaxRowOrder + index + 1,
        axis: bucket.axis,
      }));
    const compactRows = [...frozenCompactRows, ...dynamicAxisRows];
    const dynamicCells = [];
    for (const bucket of [...axisBuckets.values()].sort((a, b) => compareIds(a.sortKey, b.sortKey))) {
      for (const column of dynamicColumns) {
        const records = bucket.byColumn.get(column.id);
        if (records === undefined) continue;
        if (records.length === 1) {
          const record = records[0];
          const detailId = detailIdFor(column.id, record.row);
          const cell = {
            column: column.id,
            row: bucket.axisId,
            kind: "fact",
            synthesized: false,
            state: record.state,
            basis: record.basis,
            value: record.value === undefined ? null : cloneValue(record.value),
            coverage: record.coverage === undefined ? null : cloneValue(record.coverage),
            boundary: record.boundary ?? null,
            address: cloneValue(record.address),
            method: record.method ?? null,
            role: record.role ?? "all",
            source: record.source,
            producerFactKind: record.producerFactKind ?? "fact",
            detailId,
            sourceRowId: record.row,
          };
          if (record.metric !== undefined) cell.metric = record.metric;
          if (record.scope !== undefined) cell.scope = cloneValue(record.scope);
          if (record.artifactId !== undefined) cell.artifactId = record.artifactId;
          dynamicCells.push(cell);
        } else {
          const stateCounts = [...countValues(records.map((record) => record.state)).entries()].sort(
            ([a], [b]) => compareIds(a, b),
          );
          const basisCounts = [...countValues(records.map((record) => record.basis)).entries()].sort(
            ([a], [b]) => compareIds(a, b),
          );
          const detailIds = records
            .map((record) => detailIdFor(column.id, record.row))
            .sort(compareIds);
          dynamicCells.push({
            column: column.id,
            row: bucket.axisId,
            kind: "group",
            factCount: records.length,
            states: Object.fromEntries(stateCounts),
            basisCounts: Object.fromEntries(basisCounts),
            detailIds,
          });
        }
      }
    }
    for (const session of preparedSessions) {
      for (const record of primaryByColumn.get(session.columnId)) {
        if (record.source !== "artifact") continue;
        const detailId = detailIdFor(record.column ?? session.columnId, record.row);
        const columnId = record.column ?? session.columnId;
        dynamicCells.push({
          column: columnId,
          row: record.row,
          kind: "fact",
          synthesized: false,
          state: record.state,
          basis: record.basis,
          value: record.value === undefined ? null : cloneValue(record.value),
          coverage: record.coverage === undefined ? null : cloneValue(record.coverage),
          boundary: record.boundary ?? null,
          address: cloneValue(record.address),
          method: record.method ?? null,
          role: record.role ?? "all",
          source: record.source,
          producerFactKind: record.producerFactKind ?? "artifact",
          detailId,
          sourceRowId: record.row,
          ...(record.artifactId === undefined ? {} : { artifactId: record.artifactId }),
        });
      }
    }
    const columnIndex = new Map(allColumns.map((column, index) => [column.id, index]));
    const rowIndex = new Map(compactRows.map((row, index) => [row.id, index]));
    dynamicCells.sort(
      (a, b) =>
        (columnIndex.get(a.column) ?? 0) - (columnIndex.get(b.column) ?? 0) ||
        (rowIndex.get(a.row) ?? 0) - (rowIndex.get(b.row) ?? 0),
    );
    cells = [...frozenCells, ...dynamicCells];
    const coverageByRow = new Map(
      compactRows.map((row) => [row.id, { columns: new Set(), factCount: 0 }]),
    );
    for (const cell of cells) {
      const coverage = coverageByRow.get(cell.row);
      if (coverage === undefined) continue;
      coverage.columns.add(cell.column);
      coverage.factCount += cell.kind === "group" ? cell.factCount : 1;
    }
    rows = compactRows.map((row) => {
      const coverage = coverageByRow.get(row.id);
      return {
        ...row,
        coverage: {
          columnsWithFacts: coverage?.columns.size ?? 0,
          totalColumns: allColumns.length,
          factCount: coverage?.factCount ?? 0,
        },
      };
    });
  }

  const summary = buildSummary({
    view,
    columns: allColumns,
    rows,
    cells,
    details,
    artifacts,
    sessions,
    negatives,
    overlays,
    frozenRowIds,
  });
  const detailsSha256 = sha256Hex(safeCanonicalJson(details, "details"));
  const overlaySha256 = sha256Hex(safeCanonicalJson(overlays, "overlays"));
  const dynamicSha256 = sha256Hex(
    safeCanonicalJson(
      {
        view,
        columns: dynamicColumns,
        rows,
        cells,
        artifacts,
        sessions,
        overlays,
      },
      "dynamic report",
    ),
  );
  const base = {
    schema: SCHEMA.map,
    schemaVersion: SCHEMA.mapVersion,
    view,
    columns: allColumns,
    rows,
    cells,
    details,
    artifacts,
    sessions,
    negatives,
    overlays,
    summary,
    frozenSha256,
    dynamicSha256,
    detailsSha256,
    overlaySha256,
  };
  const contentSha256 = sha256Hex(safeCanonicalJson(base, "report map"));
  return { ...base, contentSha256 };
}

const HISTORICAL_OVERLAY_DATA = Object.freeze({
  schema: SCHEMA.overlay,
  schemaVersion: SCHEMA.overlayVersion,
  id: "historical-overlay-2026-12-28-v1",
  base: {
    mapSourceRef:
      "VanDalkvist/arc-loop@3aad3a506d0940a78e2b352a28cde28dcf39c715:" +
      "docs/research/2026-12-28/arc-loop-harness-map.md",
    mapSha256: "554fa866aaae5bf1cb2dc267424eb62bb1aad31ee263c5f09bd437b5e8eec636",
    frozenSha256: "d76d3122e2f83a40ec768a0787e4734b36ffd4665fe4a934275004b91dd1142c",
  },
  entries: [
    {
      id: "correction-48-ab-same-task-coverage",
      target: { kind: "column-coverage", column: "48", field: "coverage" },
      original:
        "published cross-role assessment; memory use without confirmed experience-guide call; " +
        "0/2 assignments published before handoff; A/B is one pair on different inputs, not ROI",
      correction:
        "Corrected by source-addressed overlay: the arc-48 A and B comparison is the same task and prompt " +
        "(only the path was substituted) with equal base inputs, connections and harness; only tool availability " +
        "differed: A had no ready package and created its own 490-line field-notes-comparison-sheet during the run, " +
        "while B had the pre-existing 599-line field-notes-editorial. The 606.112 to 264.260 s and 85 to 46 pair " +
        "numbers remain; the alternate task-phase boundary is 606.022 and 264.164 s with 85 and 46 pairs. " +
        "This is one pair and not ROI or causal proof; both used generic tools, there was no manual no-tool " +
        "control, creation and maintenance were not isolated, and the early self-report 565 and 234 s and 79 and " +
        "43 pairs is not the timer.",
      limits:
        "One pair on one task; not ROI or causal proof; no manual no-tool control; creation and maintenance " +
        "not isolated; alternate phase boundary 606.022 and 264.164 s; early self-report is not the timer.",
      basis: "judgment",
      sourceRefs: [
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/first-plugin-audit/issues.md",
          section: "P1",
          lines: "L41",
          sha256: "eab5bb6989085aea7ec05bedffcb73112e09d5150a013f90fa466257709d527d",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/arc-48-session-comparative-audit.md",
          section: "sections 3 and 6.3",
          lines: "L34, L183",
          sha256: "521cf6f6d8c77b5232a2d84a40901c2a2170f478f4854870415fc24a1891954b",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/first-plugin-audit/arc-loop-sessions.md",
          section: "sessions summary",
          lines: "L48, L54",
          sha256: "c8ddc5e87fd02006132048e20819176f38a7cd89343b609e960cce53147f27b2",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/arc-48-harness-usage.json",
          section: "comparisons.primaryAB",
          sha256: "479baddc9a5014c1ee16ad2782f72ca6ae04ab3399256d3994362498ae9c0e1c",
        },
      ],
    },
    {
      id: "correction-neg-48-ab-one-pair",
      target: { kind: "negative", id: "neg-48-ab-one-pair-not-roi" },
      original: "Время до ответа 606.112→264.260 с, 85→46 пар: один опыт, не окупаемость.",
      correction:
        "Уточнение: это одна и та же задача с равными базовыми входами и подключениями; различалась только " +
        "доступность готового средства: A без готового пакета создал свой field-notes-comparison-sheet " +
        "(490 строк) в ходе работы, B имел заранее field-notes-editorial (599 строк). Числа 606.112→264.260 с " +
        "и 85→46 пар остаются; альтернативная граница фазы задачи 606.022→264.164 с, 85 и 46 пар. Это одна " +
        "пара, не ROI и не причинное доказательство; оба использовали общие средства, ручного контроля без " +
        "средств не было, создание и обслуживание отдельно не измерены; ранний самоотчёт 565 и 234 с и 79 и " +
        "43 пары не является таймером.",
      limits:
        "Одна пара на одной задаче; не ROI и не причинность; ранний самоотчёт не таймер; создание и " +
        "обслуживание не изолированы.",
      basis: "judgment",
      sourceRefs: [
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/arc-48-session-comparative-audit.md",
          section: "sections 3 and 6.3",
          lines: "L34, L183",
          sha256: "521cf6f6d8c77b5232a2d84a40901c2a2170f478f4854870415fc24a1891954b",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/arc48-review-0.40.1.md",
          section: "review",
          lines: "L15",
          sha256: "7a094ab8337220dd80c9a972200ff843301f519394973be3f62cdc3de6c4044f",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/arc48-session-check.md",
          section: "primary correction",
          lines: "L17",
          sha256: "02862c0f8a7cca9bcbf60742010bc62932e8db6f52b36a34aedc0bfbbf502a02",
        },
      ],
    },
    {
      id: "correction-first-candidate-vs-reader",
      target: { kind: "negative", id: "neg-audit-first-candidate-missed-two" },
      original:
        "Первый кандидат дал 6/6, но пропустил две команды 48 (e398/e399); 11 ложных кандидатов исключены " +
        "вручную.",
      correction:
        "Уточнение: независимый свежий неавторский читатель ответил на 6 из 6 фиксированных вопросов по " +
        "замороженному B с адресами и границами (A дал 4 из 6 полных; один последовательный читатель, не " +
        "причинная оценка скорости). Первый нативный замороженный кандидат 947c0ef получил 2 PASS и 4 FAIL " +
        "по ISC (PASS ISC-5 и ISC-6, FAIL ISC-1..4) и пропустил два реальных места команд 48: e398=30023→30025 " +
        "(tools list --json; активные строки, но CONTRACT_UNAVAILABLE) и e399=31220→31222 (vision show --json). " +
        "Одиннадцать ложных литеральных regex-кандидатов исключены. Исправленный финальный кандидат 3f4addd " +
        "получил 6 PASS из 6 в отдельном финальном Run (не второй слепой читатель). 24 из 24 адресных пар " +
        "совпали с raw, несмотря на два пропуска.",
      limits:
        "Две разные шкалы: ясность чтения (6 из 6 у независимого читателя) и полнота нативного кандидата " +
        "(2 PASS и 4 FAIL); не смешивать; финальный Run не является вторым слепым читателем.",
      basis: "judgment",
      sourceRefs: [
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/audit-method-arc/first-candidate-check.md",
          section: "first frozen candidate result",
          lines: "L20",
          sha256: "e453634f9b8eb09960296bc2bcd542a56ee0a9445eaf1b0f743d6eaacc0a2584",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/audit-method-arc/final-candidate-check.md",
          section: "final candidate result",
          lines: "L5, L13",
          sha256: "026c004089878db9b0c208c6ab31f778c43cd92a764c431c2dba0374c680965e",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/first-plugin-audit/issues.md",
          section: "P1",
          lines: "L41",
          sha256: "eab5bb6989085aea7ec05bedffcb73112e09d5150a013f90fa466257709d527d",
        },
        {
          repo: "VanDalkvist/arc-loop",
          ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
          path: "docs/research/2026-12-28/audit-method-arc/questions.md",
          section: "reader questions",
          sha256: "7a6348a23b4b7bc6cbe6de3989b0204f41abe099974a5912959698113924c22e",
        },
      ],
    },
  ],
});

export const HISTORICAL_OVERLAY_SOURCE = Object.freeze({
  overlayId: HISTORICAL_OVERLAY_DATA.id,
  primarySource: Object.freeze({
    repo: "VanDalkvist/arc-loop",
    ref: "9e0c954b5a1b9feedcbdd862b8be1ee860add869",
  }),
  mapSourceRef: HISTORICAL_OVERLAY_DATA.base.mapSourceRef,
  mapSha256: HISTORICAL_OVERLAY_DATA.base.mapSha256,
  frozenSha256: HISTORICAL_OVERLAY_DATA.base.frozenSha256,
  verification: "arc-000008/loop-000002/turn-000001/run-000001",
});

export function defaultHistoricalOverlay() {
  return cloneValue(HISTORICAL_OVERLAY_DATA);
}

export function renderReport(input, options = {}) {
  if (!isObject(options)) fail("INVALID_INPUT", "options: expected object");
  for (const key of Object.keys(options)) {
    if (key !== "view") fail("INVALID_INPUT", "options: unexpected field");
  }
  if (
    options.view !== undefined &&
    options.view !== "compact" &&
    options.view !== "full"
  ) {
    fail("INVALID_INPUT", "options.view: expected compact or full");
  }
  if (isObject(input) && input.schema === SCHEMA.map) {
    if (options.view !== undefined && options.view !== input.view) {
      fail("INVALID_INPUT", "options.view: does not match map view");
    }
    return { markdown: renderMarkdown(input), data: input };
  }
  const map = buildComparisonMap(input, options);
  return { markdown: renderMarkdown(map), data: map };
}
