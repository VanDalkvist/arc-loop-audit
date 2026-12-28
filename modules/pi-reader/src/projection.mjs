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

function projectAssistantFields(entry, first) {
  const content = first && Array.isArray(first.content) ? first.content : [];
  const toolCalls = [];
  for (const item of content) {
    if (!isPlainObject(item) || item.type !== "toolCall") continue;
    if (typeof item.id !== "string" || item.id.length === 0) continue;
    if (typeof item.name !== "string" || item.name.length === 0) continue;
    toolCalls.push({ id: item.id, name: item.name });
  }
  const error = Boolean(
    first &&
      ((first.errorMessage !== undefined && first.errorMessage !== null) ||
        (first.error !== undefined && first.error !== null && first.error !== false)),
  );
  entry.usage = projectUsage(first ? first.usage : undefined);
  entry.toolCalls = toolCalls;
  entry.error = error;
}

function projectToolResultFields(entry, first) {
  entry.toolCallId =
    first && typeof first.toolCallId === "string" && first.toolCallId.length > 0 ? first.toolCallId : null;
  entry.toolName =
    first && typeof first.toolName === "string" && first.toolName.length > 0 ? first.toolName : null;
  entry.isError = first ? booleanOrNull(first.isError) : null;
  if (first && isPlainObject(first.nestedCalls)) {
    const nestedCalls = first.nestedCalls;
    entry.nested = {
      present: true,
      complete: booleanOrNull(nestedCalls.complete),
      count: Array.isArray(nestedCalls.calls) ? nestedCalls.calls.length : 0,
    };
  } else {
    entry.nested = null;
  }
}

function projectSystemFields(entry, first) {
  const sectionKeys =
    first && isPlainObject(first.sections)
      ? Object.keys(first.sections)
          .filter((key) => typeof key === "string")
          .sort()
      : [];
  const added = [];
  if (first && Array.isArray(first.toolsAdded)) {
    for (const tool of first.toolsAdded) {
      if (isPlainObject(tool) && typeof tool.name === "string" && tool.name.length > 0) {
        added.push(tool.name);
      }
    }
  }
  const removed = [];
  if (first && Array.isArray(first.toolsRemoved)) {
    for (const tool of first.toolsRemoved) {
      if (typeof tool === "string" && tool.length > 0) {
        removed.push(tool);
      } else if (isPlainObject(tool) && typeof tool.name === "string" && tool.name.length > 0) {
        removed.push(tool.name);
      }
    }
  }
  entry.sectionKeys = sectionKeys;
  entry.toolsAdded = added;
  entry.toolsRemoved = removed;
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

  switch (kind) {
    case "pi.assistant":
      projectAssistantFields(entry, first);
      break;
    case "pi.tool-result":
      projectToolResultFields(entry, first);
      break;
    case "pi.system":
      projectSystemFields(entry, first);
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
  return { entry, unknownKind };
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
  if (state === null || state === undefined) return { ledger: null, invalid: false };
  if (!isPlainObject(state) || !isPlainObject(state.models) || !isPlainObject(state.tools)) {
    return { ledger: null, invalid: true };
  }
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
    return projected;
  };
  const modelUsages = collect(state.models);
  const toolUsages = collect(state.tools);
  if (modelUsages === null || toolUsages === null) return { ledger: null, invalid: true };
  return {
    ledger: {
      present: true,
      timeKnown: false,
      comparableToEntries: false,
      modelUsages,
      toolUsages,
    },
    invalid: false,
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
