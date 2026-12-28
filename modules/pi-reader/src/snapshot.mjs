import {
  ISSUE_CODES,
  PORTABLE_SNAPSHOT_SCHEMA,
  PORTABLE_SNAPSHOT_VERSION,
  READER_ID,
} from "./constants.mjs";

function boundsOf(normalized) {
  return {
    maxThreads: normalized.limits.maxThreads,
    maxEntriesPerThread: normalized.limits.maxEntriesPerThread,
    maxTasksPerThread: normalized.limits.maxTasksPerThread,
  };
}

function issueList(codes) {
  return [...new Set(codes)].sort().map((code) => ({ code }));
}

export function buildUnsupportedSnapshot(normalized, codes) {
  return {
    schema: PORTABLE_SNAPSHOT_SCHEMA,
    schemaVersion: PORTABLE_SNAPSHOT_VERSION,
    status: "unsupported",
    issues: issueList(codes),
    source: {
      kind: "pi-roam-worker-snapshot",
      reader: READER_ID,
      inputFormatVersion: "unknown",
      storeSchemaVersion: "unknown",
      redaction: "metadata-only-allowlist",
      completeness: "unknown",
      bounds: boundsOf(normalized),
    },
    threads: [],
  };
}

export function buildSupportedSnapshot(normalized, gate, data) {
  const issues = [];
  const threads = [];
  for (const thread of data.threads) {
    let completeness = "complete";
    if (!thread.found) {
      completeness = "unknown";
      issues.push(ISSUE_CODES.ALLOWED_THREAD_NOT_FOUND);
    } else {
      if (thread.entriesTruncated) {
        completeness = "partial";
        issues.push(ISSUE_CODES.ENTRIES_TRUNCATED);
      }
      if (thread.tasksTruncated) {
        completeness = "partial";
        issues.push(ISSUE_CODES.TASKS_TRUNCATED);
      }
      if (thread.unknownKind) {
        completeness = "partial";
        issues.push(ISSUE_CODES.UNKNOWN_ENTRY_KIND);
      }
      if (thread.fieldsTruncated) {
        completeness = "partial";
        issues.push(ISSUE_CODES.ENTRY_FIELDS_TRUNCATED);
      }
      if (thread.ledgerInvalid) {
        completeness = "partial";
        issues.push(ISSUE_CODES.LEDGER_INVALID);
      }
      if (thread.ledgerTruncated) {
        completeness = "partial";
        issues.push(ISSUE_CODES.LEDGER_TRUNCATED);
      }
    }
    const role = normalized.allow.roles[thread.id] ?? "unknown";
    threads.push({
      id: thread.id,
      role,
      parentId: thread.found ? thread.parentId : null,
      completeness,
      entries: thread.found ? thread.entries : [],
      tasks: thread.found ? thread.tasks : [],
      ledger: thread.ledger ?? null,
    });
  }
  const complete = threads.every((thread) => thread.completeness === "complete");
  const status = complete && issues.length === 0 ? "ok" : "partial";
  return {
    schema: PORTABLE_SNAPSHOT_SCHEMA,
    schemaVersion: PORTABLE_SNAPSHOT_VERSION,
    status,
    issues: issueList(issues),
    source: {
      kind: "pi-roam-worker-snapshot",
      reader: READER_ID,
      inputFormatVersion: gate.inputFormatVersion,
      storeSchemaVersion: gate.storeSchemaVersion,
      redaction: "metadata-only-allowlist",
      completeness: complete ? "complete" : "partial",
      bounds: boundsOf(normalized),
    },
    threads,
  };
}
