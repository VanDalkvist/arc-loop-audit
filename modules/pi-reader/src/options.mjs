import { ALLOWED_MODES, ALLOWED_ROLES, ERROR_CODES, HARD_LIMITS } from "./constants.mjs";
import { PiReaderError } from "./errors.mjs";

const OPTION_KEYS = new Set(["snapshotPath", "allow", "limits", "mode"]);
const ALLOW_KEYS = new Set(["threadIds", "roles"]);
const LIMIT_KEYS = ["maxThreads", "maxEntriesPerThread", "maxTasksPerThread"];
const THREAD_ID_PATTERN = /^[1-9][0-9]{0,15}$/;

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function invalid() {
  throw new PiReaderError(ERROR_CODES.INVALID_OPTIONS);
}

export function isValidThreadIdString(value) {
  if (typeof value !== "string" || !THREAD_ID_PATTERN.test(value)) return false;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0;
}

export function validateOptions(options) {
  if (!isPlainObject(options)) invalid();
  for (const key of Object.keys(options)) {
    if (!OPTION_KEYS.has(key)) invalid();
  }
  const { snapshotPath, allow, limits, mode } = options;
  if (typeof snapshotPath !== "string" || snapshotPath.length === 0 || snapshotPath.length > 4096 || snapshotPath.includes("\u0000")) {
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_PATH_INVALID);
  }
  if (!isPlainObject(allow)) invalid();
  for (const key of Object.keys(allow)) {
    if (!ALLOW_KEYS.has(key)) invalid();
  }
  if (!Array.isArray(allow.threadIds) || allow.threadIds.length === 0) invalid();
  const threadIds = [];
  const seen = new Set();
  for (const value of allow.threadIds) {
    if (!isValidThreadIdString(value)) invalid();
    if (seen.has(value)) invalid();
    seen.add(value);
    threadIds.push(value);
  }
  if (threadIds.length > HARD_LIMITS.maxThreads) {
    throw new PiReaderError(ERROR_CODES.THREAD_LIMIT_EXCEEDED);
  }
  const roles = {};
  if (allow.roles !== undefined) {
    if (!isPlainObject(allow.roles)) invalid();
    for (const [id, role] of Object.entries(allow.roles)) {
      if (!seen.has(id)) invalid();
      if (typeof role !== "string" || !ALLOWED_ROLES.includes(role)) invalid();
      roles[id] = role;
    }
  }
  if (!isPlainObject(limits)) invalid();
  for (const key of Object.keys(limits)) {
    if (!LIMIT_KEYS.includes(key)) invalid();
  }
  const normalizedLimits = {};
  for (const key of LIMIT_KEYS) {
    const value = limits[key];
    if (typeof value !== "number" || !Number.isInteger(value)) invalid();
    if (value < 1 || value > HARD_LIMITS[key]) {
      throw new PiReaderError(ERROR_CODES.LIMIT_OUT_OF_RANGE);
    }
    normalizedLimits[key] = value;
  }
  if (threadIds.length > normalizedLimits.maxThreads) {
    throw new PiReaderError(ERROR_CODES.THREAD_LIMIT_EXCEEDED);
  }
  let normalizedMode = "auto";
  if (mode !== undefined) {
    if (typeof mode !== "string" || !ALLOWED_MODES.includes(mode)) invalid();
    normalizedMode = mode;
  }
  return {
    snapshotPath,
    allow: { threadIds, roles },
    limits: normalizedLimits,
    mode: normalizedMode,
  };
}
