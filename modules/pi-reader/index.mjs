import { ERROR_CODES } from "./src/constants.mjs";
import { PiReaderError, asSafeError } from "./src/errors.mjs";
import { validateOptions } from "./src/options.mjs";
import { prepareWorkingSnapshot } from "./src/source.mjs";
import { gateSnapshot } from "./src/sqlite-gate.mjs";
import { readDurableSnapshot, SdkUnavailableError } from "./src/read-durable.mjs";
import { readMetadataSql } from "./src/read-metadata-sql.mjs";
import { buildSupportedSnapshot, buildUnsupportedSnapshot } from "./src/snapshot.mjs";

export { PiReaderError } from "./src/errors.mjs";
export { READER_ID, READER_VERSION, PORTABLE_SNAPSHOT_SCHEMA, PORTABLE_SNAPSHOT_VERSION } from "./src/constants.mjs";

async function readWithMode(mode, workingPath, normalized, gate) {
  if (mode === "metadata-sql") {
    return readMetadataSql(workingPath, normalized, gate);
  }
  if (mode === "durable-readonly") {
    try {
      return await readDurableSnapshot(workingPath, normalized, gate);
    } catch (error) {
      if (error instanceof SdkUnavailableError) throw new PiReaderError(ERROR_CODES.MODE_UNAVAILABLE);
      throw error;
    }
  }
  try {
    return await readDurableSnapshot(workingPath, normalized, gate);
  } catch (primaryError) {
    // Designed, version-gated fallback: gateSnapshot already accepted chord_store_schema 4,
    // Durable table versions, physical columns and record$v/$v = 1 on the private working copy.
    try {
      return readMetadataSql(workingPath, normalized, gate);
    } catch (fallbackError) {
      if (fallbackError instanceof PiReaderError) throw fallbackError;
      if (primaryError instanceof PiReaderError) throw primaryError;
      throw new PiReaderError(ERROR_CODES.READ_FAILED);
    }
  }
}

/**
 * Reads one explicitly supplied frozen Pi Roam 1.12.0 worker snapshot (single regular file path,
 * never a directory or live server store) and returns the strict metadata-only portable snapshot.
 */
export async function readOfflinePiSnapshot(options) {
  let normalized;
  try {
    normalized = validateOptions(options);
  } catch (error) {
    throw asSafeError(error);
  }

  let prepared;
  try {
    prepared = await prepareWorkingSnapshot(normalized.snapshotPath);
  } catch (error) {
    throw asSafeError(error);
  }

  try {
    let gate;
    try {
      gate = gateSnapshot(prepared.workingPath);
    } catch (error) {
      throw asSafeError(error);
    }
    if (gate.kind === "unsupported") {
      return buildUnsupportedSnapshot(normalized, gate.codes);
    }
    let data;
    try {
      data = await readWithMode(normalized.mode, prepared.workingPath, normalized, gate);
    } catch (error) {
      throw asSafeError(error);
    }
    return buildSupportedSnapshot(normalized, gate, data);
  } finally {
    await prepared.cleanup();
  }
}
