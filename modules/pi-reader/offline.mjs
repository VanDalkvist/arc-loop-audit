#!/usr/bin/env node
import { readOfflinePiSnapshot, PiReaderError } from "./index.mjs";

function parseInteger(value) {
  if (typeof value !== "string" || !/^[0-9]+$/.test(value)) {
    throw new PiReaderError("INVALID_OPTIONS");
  }
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed)) throw new PiReaderError("INVALID_OPTIONS");
  return parsed;
}

function parseArguments(argv) {
  let snapshot;
  let mode;
  let maxThreads;
  let maxEntriesPerThread;
  let maxTasksPerThread;
  const threads = [];
  const roles = {};
  const seenSingle = new Set();

  for (let index = 0; index < argv.length; index += 1) {
    const raw = argv[index];
    if (typeof raw !== "string" || !raw.startsWith("--")) {
      throw new PiReaderError("INVALID_OPTIONS");
    }
    let flag = raw;
    let inlineValue;
    const equals = raw.indexOf("=");
    if (equals !== -1) {
      flag = raw.slice(0, equals);
      inlineValue = raw.slice(equals + 1);
    }
    const known = new Set([
      "--snapshot",
      "--thread",
      "--role",
      "--max-threads",
      "--max-entries-per-thread",
      "--max-tasks-per-thread",
      "--mode",
    ]);
    if (!known.has(flag)) throw new PiReaderError("INVALID_OPTIONS");
    let value = inlineValue;
    if (value === undefined) {
      index += 1;
      if (index >= argv.length || typeof argv[index] !== "string") {
        throw new PiReaderError("INVALID_OPTIONS");
      }
      value = argv[index];
    }
    if (flag === "--thread") {
      threads.push(value);
      continue;
    }
    if (flag === "--role") {
      const separator = value.indexOf("=");
      if (separator <= 0 || separator === value.length - 1) {
        throw new PiReaderError("INVALID_OPTIONS");
      }
      const id = value.slice(0, separator);
      const role = value.slice(separator + 1);
      if (Object.hasOwn(roles, id)) throw new PiReaderError("INVALID_OPTIONS");
      roles[id] = role;
      continue;
    }
    if (seenSingle.has(flag)) throw new PiReaderError("INVALID_OPTIONS");
    seenSingle.add(flag);
    if (flag === "--snapshot") {
      snapshot = value;
    } else if (flag === "--mode") {
      mode = value;
    } else if (flag === "--max-threads") {
      maxThreads = parseInteger(value);
    } else if (flag === "--max-entries-per-thread") {
      maxEntriesPerThread = parseInteger(value);
    } else if (flag === "--max-tasks-per-thread") {
      maxTasksPerThread = parseInteger(value);
    }
  }

  if (snapshot === undefined || threads.length === 0) {
    throw new PiReaderError("INVALID_OPTIONS");
  }
  const allow = { threadIds: threads };
  if (Object.keys(roles).length > 0) allow.roles = roles;
  return {
    snapshotPath: snapshot,
    allow,
    limits: {
      maxThreads: maxThreads ?? Number.NaN,
      maxEntriesPerThread: maxEntriesPerThread ?? Number.NaN,
      maxTasksPerThread: maxTasksPerThread ?? Number.NaN,
    },
    ...(mode === undefined ? {} : { mode }),
  };
}

async function main() {
  let snapshot;
  try {
    const options = parseArguments(process.argv.slice(2));
    snapshot = await readOfflinePiSnapshot(options);
  } catch (error) {
    const code = error instanceof PiReaderError ? error.code : "READ_FAILED";
    process.stderr.write(JSON.stringify({ error: { code } }) + "\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write(JSON.stringify(snapshot) + "\n");
}

main();
