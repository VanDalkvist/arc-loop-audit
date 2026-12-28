import { ERROR_CODES } from "./constants.mjs";

/** Safe messages: codes only, never raw paths, values, SQL, rows or SDK errors. */
const SAFE_MESSAGES = Object.freeze({
  [ERROR_CODES.INVALID_OPTIONS]: "Invalid reader options",
  [ERROR_CODES.SNAPSHOT_PATH_INVALID]: "Invalid snapshot path",
  [ERROR_CODES.SERVER_STORE_REFUSED]: "Server store paths are refused",
  [ERROR_CODES.SNAPSHOT_NOT_FOUND]: "Snapshot file not found",
  [ERROR_CODES.SNAPSHOT_NOT_FILE]: "Snapshot path is not a regular file",
  [ERROR_CODES.SNAPSHOT_UNREADABLE]: "Snapshot file is not readable",
  [ERROR_CODES.INVALID_SNAPSHOT_FILE]: "Not a valid SQLite snapshot",
  [ERROR_CODES.SNAPSHOT_CORRUPT]: "Snapshot is corrupt",
  [ERROR_CODES.THREAD_LIMIT_EXCEEDED]: "Allowed threads exceed the thread limit",
  [ERROR_CODES.LIMIT_OUT_OF_RANGE]: "Limit is outside the allowed range",
  [ERROR_CODES.MODE_UNAVAILABLE]: "Requested reader mode is unavailable",
  [ERROR_CODES.READ_FAILED]: "Snapshot could not be read",
});

export class PiReaderError extends Error {
  constructor(code) {
    const safeCode = typeof code === "string" && Object.hasOwn(SAFE_MESSAGES, code) ? code : ERROR_CODES.READ_FAILED;
    super(SAFE_MESSAGES[safeCode]);
    this.name = "PiReaderError";
    this.code = safeCode;
  }
}

export function asSafeError(error) {
  if (error instanceof PiReaderError) return error;
  return new PiReaderError(ERROR_CODES.READ_FAILED);
}
