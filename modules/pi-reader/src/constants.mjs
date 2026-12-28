export const READER_VERSION = "0.2.0";
export const READER_ID = `arc-loop-audit/pi-reader@${READER_VERSION}`;

export const PORTABLE_SNAPSHOT_SCHEMA = "arc-loop-audit.snapshot";
export const PORTABLE_SNAPSHOT_VERSION = 1;

export const HARD_LIMITS = Object.freeze({
  maxThreads: 16,
  maxEntriesPerThread: 500,
  maxTasksPerThread: 64,
});

export const ALLOWED_ROLES = Object.freeze(["main", "reviewer", "worker", "unknown"]);
export const ALLOWED_MODES = Object.freeze(["auto", "durable-readonly", "metadata-sql"]);

export const RECOGNIZED_ENTRY_KINDS = Object.freeze([
  "pi.user",
  "pi.assistant",
  "pi.tool-result",
  "pi.system",
  "pi.compaction",
  "pi.reset",
  "pi.harness.input",
]);

export const STOP_REASONS = Object.freeze([
  "pending",
  "stop",
  "length",
  "toolUse",
  "error",
  "aborted",
  "deferred",
  "unknown",
]);

export const COMPACTION_REASONS = Object.freeze(["manual", "threshold", "overflow", "unknown"]);

export const TASK_STATUSES = Object.freeze([
  "pending",
  "running",
  "waiting",
  "sleeping",
  "completing",
  "terminal",
  "completed",
  "failed",
  "aborted",
  "cancelled",
  "unknown",
]);
export const THREAD_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;

export const SUPPORTED_STORE_SCHEMA_VERSION = 4;
export const SUPPORTED_INPUT_FORMAT_VERSION = "pi-roam-1.12.0";
export const SUPPORTED_RECORD_VERSION = 1;

export const SUPPORTED_DURABLE_TABLES = Object.freeze({
  "pi.harness.durable:conversations": Object.freeze({
    version: 1,
    columns: Object.freeze(["id", "owner_conversation_id", "owner_task_id", "record", "record$v", "$v"]),
    recordColumn: true,
  }),
  "pi.harness.durable:entries": Object.freeze({
    version: 1,
    columns: Object.freeze(["id", "conversation_id", "commit_seq", "record", "record$v", "$v"]),
    recordColumn: true,
  }),
  "pi.harness.durable:entry_heads": Object.freeze({
    version: 1,
    columns: Object.freeze(["id", "conversation_id", "$v"]),
    recordColumn: false,
  }),
  "pi.harness.durable:record_ids": Object.freeze({
    version: 1,
    columns: Object.freeze(["id", "record_type", "$v"]),
    recordColumn: false,
  }),
  "pi.harness.durable:tasks": Object.freeze({
    version: 2,
    columns: Object.freeze([
      "id",
      "conversation_id",
      "kind",
      "status",
      "abort_requested",
      "background",
      "record",
      "record$v",
      "$v",
    ]),
    recordColumn: true,
  }),
  "pi.harness.durable:submissions": Object.freeze({
    version: 2,
    columns: Object.freeze([
      "id",
      "conversation_id",
      "request_id",
      "status",
      "record",
      "record$v",
      "$v",
    ]),
    recordColumn: true,
  }),
});

export const ISSUE_CODES = Object.freeze({
  UNSUPPORTED_STORE_SCHEMA: "UNSUPPORTED_STORE_SCHEMA",
  UNSUPPORTED_DURABLE_TABLES: "UNSUPPORTED_DURABLE_TABLES",
  UNSUPPORTED_TABLE_VERSION: "UNSUPPORTED_TABLE_VERSION",
  UNSUPPORTED_RECORD_VERSION: "UNSUPPORTED_RECORD_VERSION",
  ALLOWED_THREAD_NOT_FOUND: "ALLOWED_THREAD_NOT_FOUND",
  ENTRIES_TRUNCATED: "ENTRIES_TRUNCATED",
  TASKS_TRUNCATED: "TASKS_TRUNCATED",
  UNKNOWN_ENTRY_KIND: "UNKNOWN_ENTRY_KIND",
  LEDGER_INVALID: "LEDGER_INVALID",
  ENTRY_FIELDS_TRUNCATED: "ENTRY_FIELDS_TRUNCATED",
  LEDGER_TRUNCATED: "LEDGER_TRUNCATED",
});

export const ERROR_CODES = Object.freeze({
  INVALID_OPTIONS: "INVALID_OPTIONS",
  SNAPSHOT_PATH_INVALID: "SNAPSHOT_PATH_INVALID",
  SERVER_STORE_REFUSED: "SERVER_STORE_REFUSED",
  SNAPSHOT_NOT_FOUND: "SNAPSHOT_NOT_FOUND",
  SNAPSHOT_NOT_FILE: "SNAPSHOT_NOT_FILE",
  SNAPSHOT_UNREADABLE: "SNAPSHOT_UNREADABLE",
  INVALID_SNAPSHOT_FILE: "INVALID_SNAPSHOT_FILE",
  SNAPSHOT_CORRUPT: "SNAPSHOT_CORRUPT",
  THREAD_LIMIT_EXCEEDED: "THREAD_LIMIT_EXCEEDED",
  LIMIT_OUT_OF_RANGE: "LIMIT_OUT_OF_RANGE",
  MODE_UNAVAILABLE: "MODE_UNAVAILABLE",
  READ_FAILED: "READ_FAILED",
});
