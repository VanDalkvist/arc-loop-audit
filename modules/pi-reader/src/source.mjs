import { constants as fsConstants } from "node:fs";
import { chmod, copyFile, mkdtemp, open, realpath, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { ERROR_CODES } from "./constants.mjs";
import { PiReaderError } from "./errors.mjs";

const SQLITE_MAGIC = "SQLite format 3\u0000";
const TEMP_PREFIX = "arc-loop-pi-reader-";

function isServerStorePath(candidate) {
  const base = basename(candidate);
  const parent = basename(dirname(candidate));
  return parent === "server" && (base === "store.sqlite" || base.startsWith("store.sqlite-"));
}

function isServerDirectoryName(candidate) {
  return basename(candidate) === "server";
}

async function readHeader(filePath) {
  let handle;
  try {
    handle = await open(filePath, "r");
    const buffer = Buffer.alloc(100);
    const { bytesRead } = await handle.read(buffer, 0, 100, 0);
    if (bytesRead < 100) throw new PiReaderError(ERROR_CODES.INVALID_SNAPSHOT_FILE);
    return buffer;
  } catch (error) {
    if (error instanceof PiReaderError) throw error;
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_UNREADABLE);
  } finally {
    if (handle) {
      try {
        await handle.close();
      } catch {
        // nothing to do
      }
    }
  }
}

function parseHeader(buffer) {
  if (buffer.subarray(0, 16).toString("latin1") !== SQLITE_MAGIC) {
    throw new PiReaderError(ERROR_CODES.INVALID_SNAPSHOT_FILE);
  }
  const writeVersion = buffer[18];
  const readVersion = buffer[19];
  if ((writeVersion !== 1 && writeVersion !== 2) || (readVersion !== 1 && readVersion !== 2)) {
    throw new PiReaderError(ERROR_CODES.INVALID_SNAPSHOT_FILE);
  }
  return { walMode: writeVersion === 2 || readVersion === 2 };
}

async function fileExistsRegular(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch (error) {
    if (error && error.code === "ENOENT") return false;
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_UNREADABLE);
  }
}

/**
 * Copies the explicitly supplied source snapshot (never opening it with SQLite) into a private temporary
 * working directory; WAL sidecar bytes, when the file declares WAL mode, are copied as content without
 * touching the source directory or its sidecars. Returns the working path and a cleanup callback.
 */
export async function prepareWorkingSnapshot(snapshotPath) {
  const resolved = resolve(snapshotPath);
  if (isServerStorePath(resolved)) {
    throw new PiReaderError(ERROR_CODES.SERVER_STORE_REFUSED);
  }

  let info;
  try {
    info = await stat(resolved);
  } catch (error) {
    if (error && (error.code === "ENOENT" || error.code === "ENOTDIR")) {
      throw new PiReaderError(ERROR_CODES.SNAPSHOT_NOT_FOUND);
    }
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_UNREADABLE);
  }

  if (!info.isFile()) {
    if (info.isDirectory() && isServerDirectoryName(resolved)) {
      throw new PiReaderError(ERROR_CODES.SERVER_STORE_REFUSED);
    }
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_NOT_FILE);
  }

  let real;
  try {
    real = await realpath(resolved);
  } catch (error) {
    if (error && (error.code === "ENOENT" || error.code === "ENOTDIR")) {
      throw new PiReaderError(ERROR_CODES.SNAPSHOT_NOT_FOUND);
    }
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_UNREADABLE);
  }
  if (isServerStorePath(real)) {
    throw new PiReaderError(ERROR_CODES.SERVER_STORE_REFUSED);
  }

  if (info.size < 100) {
    throw new PiReaderError(ERROR_CODES.INVALID_SNAPSHOT_FILE);
  }

  const header = parseHeader(await readHeader(real));
  let hasWalSidecar = false;
  if (header.walMode) {
    const walPath = `${real}-wal`;
    if (isServerStorePath(walPath)) {
      throw new PiReaderError(ERROR_CODES.SERVER_STORE_REFUSED);
    }
    hasWalSidecar = await fileExistsRegular(walPath);
  }

  let tempDir;
  try {
    tempDir = await mkdtemp(join(tmpdir(), TEMP_PREFIX));
    await chmod(tempDir, 0o700);
  } catch {
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_UNREADABLE);
  }
  const workingPath = join(tempDir, "snapshot.sqlite");
  let cleaned = false;
  const cleanup = async () => {
    if (cleaned) return;
    cleaned = true;
    try {
      await rm(tempDir, { recursive: true, force: true });
    } catch {
      // best effort cleanup only
    }
  };

  try {
    await copyFile(real, workingPath, fsConstants.COPYFILE_EXCL);
    await chmod(workingPath, 0o600);
    if (header.walMode && hasWalSidecar) {
      const sourceWal = `${real}-wal`;
      const workingWal = `${workingPath}-wal`;
      await copyFile(sourceWal, workingWal, fsConstants.COPYFILE_EXCL);
      await chmod(workingWal, 0o600);
    }
  } catch (error) {
    await cleanup();
    if (error instanceof PiReaderError) throw error;
    throw new PiReaderError(ERROR_CODES.SNAPSHOT_UNREADABLE);
  }

  return { workingPath, walMode: header.walMode, hasWalSidecar, cleanup };
}
