import {
  COMPACTION_REASONS,
  ERROR_CODES,
  RECOGNIZED_ENTRY_KINDS,
  STOP_REASONS,
  TASK_STATUSES,
} from "./constants.mjs";
import { PiReaderError } from "./errors.mjs";

const RECOGNIZED_KIND_SET = new Set(RECOGNIZED_ENTRY_KINDS);
const STOP_REASON_SET = new Set(STOP_REASONS);
const COMPACTION_REASON_SET = new Set(COMPACTION_REASONS);
const TASK_STATUS_SET = new Set(TASK_STATUSES);

export function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function finiteNumberOrNull(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function booleanOrNull(value) {
  return typeof value === "boolean" ? value : null;
}

function corrupt() {
  throw new PiReaderError(ERROR_CODES.SNAPSHOT_CORRUPT);
}

function identifierString(value) {
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) return String(value);
  if (typeof value === "string" && /^[0-9]+$/.test(value)) return value;
  return null;
}

/** Usage allowlist: exactly eight fields, preserving zero and unknown (null) without inventing values. */
export function projectUsage(raw) {
  if (!isPlainObject(raw)) return null;
  const cost = isPlainObject(raw.cost) ? raw.cost : {};
  return {
    input: finiteNumberOrNull(raw.input),
    output: finiteNumberOrNull(raw.output),
    cacheRead: finiteNumberOrNull(raw.cacheRead),
    cacheWrite: finiteNumberOrNull(raw.cacheWrite),
    reasoning: finiteNumberOrNull(raw.reasoning),
    totalTokens: finiteNumberOrNull(raw.totalTokens),
    costTotal: finiteNumberOrNull(cost.total),
    totalFromProvider: booleanOrNull(cost.totalFromProvider),
  };
}

function canonicalValue(value) {
  if (Array.isArray(value)) return value.map(canonicalValue);
  if (isPlainObject(value)) {
    const sorted = {};
    for (const key of Object.keys(value).sort()) {
      sorted[key] = canonicalValue(value[key]);
    }
    return sorted;
  }
  return value;
}

export function canonicalStringify(value) {
  return JSON.stringify(canonicalValue(value));
}

function safeString(value, maxLength) {
  return typeof value === "string" && value.length > 0 && value.length <= maxLength ? value : null;
}

function projectAssistantFields(entry, first) {
  const content = first && Array.isArray(first.content) ? first.content : [];
  const toolCalls = [];
  let truncated = false;
  for (const item of content) {
    if (!isPlainObject(item) || item.type !== "toolCall") continue;
    const id = safeString(item.id, 128);
    const name = safeString(item.name, 128);
    if (id === null || name === null) {
      truncated = true;
      continue;
    }
    if (toolCalls.length >= 32) {
      truncated = true;
      continue;
    }
    toolCalls.push({ id, name });
  }
  const error = Boolean(
    first &&
      ((first.errorMessage !== undefined && first.errorMessage !== null) ||
        (first.error !== undefined && first.error !== null && first.error !== false)),
  );
  entry.usage = projectUsage(first ? first.usage : undefined);
  entry.toolCalls = toolCalls;
  entry.error = error;
  return truncated;
}

function projectToolResultFields(entry, first) {
  entry.toolCallId = first ? safeString(first.toolCallId, 128) : null;
  entry.toolName = first ? safeString(first.toolName, 128) : null;
  entry.isError = first ? booleanOrNull(first.isError) : null;
  let truncated = false;
  if (first && isPlainObject(first.nestedCalls)) {
    const nestedCalls = first.nestedCalls;
    const rawCount = Array.isArray(nestedCalls.calls) ? nestedCalls.calls.length : 0;
    const count = Math.min(rawCount, 10000);
    if (rawCount > 10000) truncated = true;
    entry.nested = {
      present: true,
      complete: booleanOrNull(nestedCalls.complete),
      count,
    };
  } else {
    entry.nested = null;
  }
  return truncated;
}

function projectSystemFields(entry, first) {
  let truncated = false;
  const rawKeys =
    first && isPlainObject(first.sections) ? Object.keys(first.sections).filter((key) => typeof key === "string") : [];
  const sectionKeys = [];
  for (const key of rawKeys.sort()) {
    if (sectionKeys.length >= 64 || safeString(key, 128) === null) {
      truncated = true;
      continue;
    }
    sectionKeys.push(key);
  }
  const added = [];
  if (first && Array.isArray(first.toolsAdded)) {
    for (const tool of first.toolsAdded) {
      if (!isPlainObject(tool)) continue;
      const name = safeString(tool.name, 128);
      if (name === null) {
        truncated = true;
        continue;
      }
      if (added.length >= 64) {
        truncated = true;
        continue;
      }
      added.push(name);
    }
  }
  const removed = [];
  if (first && Array.isArray(first.toolsRemoved)) {
    for (const tool of first.toolsRemoved) {
      const raw = typeof tool === "string" ? tool : isPlainObject(tool) ? tool.name : undefined;
      const name = safeString(raw, 128);
      if (name === null) {
        truncated = true;
        continue;
      }
      if (removed.length >= 64) {
        truncated = true;
        continue;
      }
      removed.push(name);
    }
  }
  entry.sectionKeys = sectionKeys;
  entry.toolsAdded = added;
  entry.toolsRemoved = removed;
  return truncated;
}

function projectCompactionFields(entry, record) {
  const data = isPlainObject(record.data) ? record.data : undefined;
  const reason =
    data && typeof data.reason === "string" && COMPACTION_REASON_SET.has(data.reason) ? data.reason : null;
  entry.reason = reason;
  entry.head = identifierString(record.head);
}

function projectResetFields(entry, record) {
  const messages = Array.isArray(record.model) ? record.model : [];
  entry.hadHandoff = messages.some((message) => isPlainObject(message) && message.role === "user");
}

/**
 * Projects one Durable EntryRecord to the strict portable allowlist. Never reads message text,
 * thinking, arguments, tool result content, summaries, handoffs or any arbitrary string field.
 */
export function projectEntry(record) {
  if (!isPlainObject(record)) corrupt();
  const id = identifierString(record.id);
  if (id === null) corrupt();
  const rawKind = typeof record.kind === "string" ? record.kind : "";
  const messages = Array.isArray(record.model) ? record.model : [];
  const first = isPlainObject(messages[0]) ? messages[0] : undefined;
  const kind = RECOGNIZED_KIND_SET.has(rawKind) ? rawKind : "unknown";
  const unknownKind = kind === "unknown";

  const entry = {
    id,
    kind,
    timestamp: first ? finiteNumberOrNull(first.timestamp) : null,
    durationMs: first ? finiteNumberOrNull(first.durationMs) : null,
  };
  if (
    first &&
    typeof first.stopReason === "string" &&
    first.stopReason.length > 0 &&
    STOP_REASON_SET.has(first.stopReason)
  ) {
    entry.stopReason = first.stopReason;
  }

  let truncated = false;
  switch (kind) {
    case "pi.assistant":
      truncated = projectAssistantFields(entry, first);
      break;
    case "pi.tool-result":
      truncated = projectToolResultFields(entry, first);
      break;
    case "pi.system":
      truncated = projectSystemFields(entry, first);
      break;
    case "pi.compaction":
      projectCompactionFields(entry, record);
      break;
    case "pi.reset":
      projectResetFields(entry, record);
      break;
    case "pi.user":
    default:
      break;
  }
  return { entry, unknownKind, truncated };
}

export function projectTask(record) {
  if (!isPlainObject(record)) corrupt();
  const id = identifierString(record.id);
  if (id === null) corrupt();
  const status = isPlainObject(record.state) ? record.state.status : undefined;
  return {
    id,
    status: typeof status === "string" && TASK_STATUS_SET.has(status) ? status : "unknown",
    startedAt: finiteNumberOrNull(record.startedAt),
    endedAt: finiteNumberOrNull(record.endedAt),
    abortRequested: booleanOrNull(record.abortRequested),
    background: booleanOrNull(record.background),
  };
}

/** Ledger projection: anonymous Usage arrays (no provider/model or tool names), deterministically sorted. */
export function projectLedger(state) {
  if (state === null || state === undefined) return { ledger: null, invalid: false, truncated: false };
  if (!isPlainObject(state) || !isPlainObject(state.models) || !isPlainObject(state.tools)) {
    return { ledger: null, invalid: true, truncated: false };
  }
  let truncated = false;
  const collect = (bucket) => {
    const projected = [];
    for (const raw of Object.values(bucket)) {
      const usage = projectUsage(raw);
      if (usage === null) return null;
      projected.push(usage);
    }
    projected.sort((a, b) => {
      const left = canonicalStringify(a);
      const right = canonicalStringify(b);
      return left < right ? -1 : left > right ? 1 : 0;
    });
    if (projected.length > 64) {
      truncated = true;
      return projected.slice(0, 64);
    }
    return projected;
  };
  const modelUsages = collect(state.models);
  const toolUsages = collect(state.tools);
  if (modelUsages === null || toolUsages === null) {
    return { ledger: null, invalid: true, truncated: false };
  }
  return {
    ledger: {
      present: true,
      timeKnown: false,
      comparableToEntries: false,
      modelUsages,
      toolUsages,
    },
    invalid: false,
    truncated,
  };
}

export function projectParentId(conversationRecord) {
  if (!isPlainObject(conversationRecord)) return null;
  if (!isPlainObject(conversationRecord.parent)) return null;
  const parentId = conversationRecord.parent.conversationId;
  if (typeof parentId === "number" && Number.isSafeInteger(parentId) && parentId >= 0) return String(parentId);
  if (typeof parentId === "string" && /^[0-9]+$/.test(parentId)) return parentId;
  return null;
}
