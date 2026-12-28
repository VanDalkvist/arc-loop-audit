import { DatabaseSync } from "node:sqlite";
import { openNodeSqliteDatabase } from "@earendil-works/chord/sqlite/node";
import { openStore, sqliteBackend } from "@earendil-works/chord";
import { BACKGROUND_CONTEXT } from "@earendil-works/chord/context";
import { Harness, createRegistry, recordUsage } from "@earendil-works/pi-durable";
import { StoreStorage } from "@earendil-works/pi-durable/storage/store";
import { createModels } from "@earendil-works/pi-ai";
import { copyFile, mkdtemp, readdir, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";

export const CANARIES = Object.freeze({
  systemPrompt: "ARCLOOP_CANARY_SYSTEM_PROMPT_9f2a",
  sectionValue: "ARCLOOP_CANARY_SECTION_VALUE_31bc",
  toolDescription: "ARCLOOP_CANARY_TOOL_DESCRIPTION_7d1e",
  userText: "ARCLOOP_CANARY_USER_TEXT_52aa",
  imageData: "ARCLOOP_CANARY_IMAGE_BASE64_47c0",
  inputText: "ARCLOOP_CANARY_INPUT_TEXT_feb1",
  pluginName: "ARCLOOP_CANARY_PLUGIN_NAME_2b6c",
  subagentName: "ARCLOOP_CANARY_SUBAGENT_NAME_81df",
  assistantText: "ARCLOOP_CANARY_ASSISTANT_TEXT_0a4d",
  thinking: "ARCLOOP_CANARY_THINKING_5710",
  toolArgs: "ARCLOOP_CANARY_TOOL_ARGS_e7b3",
  toolResult: "ARCLOOP_CANARY_TOOL_RESULT_6c9e",
  toolDetails: "ARCLOOP_CANARY_TOOL_DETAILS_d2a5",
  nestedArgs: "ARCLOOP_CANARY_NESTED_ARGS_90f4",
  nestedError: "ARCLOOP_CANARY_NESTED_ERROR_a188",
  diagnostics: "ARCLOOP_CANARY_DIAGNOSTICS_4b2f",
  errorMessage: "ARCLOOP_CANARY_ERROR_MESSAGE_cc03",
  summary: "ARCLOOP_CANARY_SUMMARY_1e78",
  handoff: "ARCLOOP_CANARY_HANDOFF_6a90",
  taskInput: "ARCLOOP_CANARY_TASK_INPUT_3f55",
  taskOutcome: "ARCLOOP_CANARY_TASK_OUTCOME_8d71",
  disallowedThread: "ARCLOOP_CANARY_DISALLOWED_THREAD_b624",
  foreignSecret: "ARCLOOP_CANARY_FOREIGN_SECRET_1029",
  pathText: "/Users/synthetic-private/ARCLOOP_CANARY_PATH/secret.txt",
  secretText: "sk-ARCLOOP_CANARY_SECRET_7f4d9a2c",
});

export const CANARY_LIST = Object.freeze(Object.values(CANARIES));

export async function createTempDir(prefix = "arc-loop-pi-reader-test-") {
  return mkdtemp(join(tmpdir(), prefix));
}

export async function removeDir(path) {
  await rm(path, { recursive: true, force: true });
}

async function cleanStoreFiles(dbPath) {
  for (const suffix of ["", "-wal", "-shm", "-journal"]) {
    await rm(dbPath + suffix, { force: true });
  }
}

async function openWriter(dbPath) {
  const db = await openNodeSqliteDatabase(dbPath);
  const store = await openStore(sqliteBackend(db), BACKGROUND_CONTEXT, { outbox: false });
  const storage = await StoreStorage.open(store, "pi.harness.durable", BACKGROUND_CONTEXT);
  const harness = await Harness.open(
    storage,
    { models: createModels(), registry: createRegistry() },
    BACKGROUND_CONTEXT,
  );
  return {
    db,
    store,
    harness,
    async close() {
      try {
        await harness.close(BACKGROUND_CONTEXT);
      } catch {
        // ignore
      }
      try {
        await store.close(BACKGROUND_CONTEXT);
      } catch {
        // ignore
      }
      try {
        await db.close();
      } catch {
        // ignore
      }
    },
  };
}

export async function buildSyntheticSnapshot(dir, { name = "snapshot.sqlite" } = {}) {
  const dbPath = join(dir, name);
  await cleanStoreFiles(dbPath);
  const writer = await openWriter(dbPath);
  const { harness } = writer;

  const now = 1766900000000;
  const ids = {};
  const main = await harness.root(BACKGROUND_CONTEXT);
  const other = await harness.createConversation({ ownership: { kind: "ownerless" } }, BACKGROUND_CONTEXT);

  await harness.commit(async (tx) => {
    await tx.appendEntry(other.id, {
      kind: "pi.user",
      model: [{ role: "user", content: CANARIES.disallowedThread, timestamp: now - 5000 }],
    });

    const sys = await tx.appendEntry(main.id, {
      kind: "pi.system",
      model: [
        {
          role: "system",
          content: CANARIES.systemPrompt,
          sections: { alpha: CANARIES.sectionValue, beta: null },
          toolsAdded: [
            { name: "bash", description: CANARIES.toolDescription, parameters: {} },
            { name: "codemode", description: "synthetic", parameters: {} },
          ],
          toolsRemoved: [{ name: "oldTool" }],
          timestamp: now,
        },
      ],
    });
    ids.system = sys.id;

    const user = await tx.appendEntry(main.id, {
      kind: "pi.user",
      model: [
        {
          role: "user",
          content: [
            { type: "text", text: `${CANARIES.userText} ${CANARIES.pathText} ${CANARIES.secretText}` },
            { type: "image", data: CANARIES.imageData, mimeType: "image/png" },
          ],
          timestamp: now + 10,
        },
      ],
    });
    ids.user = user.id;

    const inputPlugin = await tx.appendEntry(main.id, {
      kind: "pi.harness.input",
      model: [{ role: "user", content: CANARIES.inputText, timestamp: now + 20 }],
      data: { author: { kind: "plugin", plugin: CANARIES.pluginName, name: CANARIES.pluginName } },
    });
    ids.inputPlugin = inputPlugin.id;

    const inputSubagent = await tx.appendEntry(main.id, {
      kind: "pi.harness.input",
      model: [{ role: "user", content: CANARIES.inputText, timestamp: now + 30 }],
      data: {
        author: {
          kind: "subagent",
          conversation: "conv-synthetic",
          name: CANARIES.subagentName,
          outcome: "answered",
        },
      },
    });
    ids.inputSubagent = inputSubagent.id;

    const assistant = await tx.appendEntry(main.id, {
      kind: "pi.assistant",
      model: [
        {
          role: "assistant",
          content: [
            { type: "text", text: CANARIES.assistantText },
            { type: "thinking", thinking: CANARIES.thinking },
            { type: "toolCall", id: "call-1", name: "codemode", arguments: { script: CANARIES.toolArgs } },
            { type: "toolCall", id: "call-2", name: "bash", arguments: { command: CANARIES.toolArgs } },
          ],
          api: "openai-completions",
          provider: "synthetic-provider",
          model: "synthetic-model",
          thinkingLevel: "high",
          stopReason: "toolUse",
          usage: {
            input: 100,
            output: 50,
            cacheRead: 10,
            cacheWrite: 5,
            cacheWrite1h: 1,
            reasoning: 7,
            imageOutput: 2,
            totalTokens: 165,
            cost: {
              input: 0.001,
              output: 0.002,
              cacheRead: 0.0001,
              cacheWrite: 0.0002,
              total: 0.0033,
              totalFromProvider: false,
            },
          },
          timestamp: now + 1000,
          durationMs: 800,
        },
      ],
    });
    ids.assistant = assistant.id;
    return null;
  }, BACKGROUND_CONTEXT);

  const forkRecord = await harness.commit(
    (tx) => tx.forkConversation(main.id, ids.assistant, { ownership: { kind: "ownerless" } }),
    BACKGROUND_CONTEXT,
  );
  const forkId = forkRecord.id;

  await harness.commit(async (tx) => {
    const toolResult = await tx.appendEntry(main.id, {
      kind: "pi.tool-result",
      model: [
        {
          role: "toolResult",
          toolCallId: "call-1",
          toolName: "codemode",
          content: [
            { type: "text", text: CANARIES.toolResult },
            { type: "image", data: CANARIES.imageData, mimeType: "image/png" },
          ],
          details: { calls: [{ name: "bash", args: CANARIES.toolDetails }] },
          nestedCalls: {
            calls: [
              {
                id: "call-1/1",
                name: "bash",
                arguments: { command: CANARIES.nestedArgs },
                status: "ok",
                durationMs: 12,
              },
              {
                id: "call-1/2",
                name: "read",
                argumentsBytes: 42,
                status: "error",
                durationMs: 5,
                error: CANARIES.nestedError,
              },
            ],
            complete: false,
          },
          isError: false,
          timestamp: now + 2000,
          durationMs: 950,
        },
      ],
      data: { diagnostics: [{ code: CANARIES.diagnostics }] },
    });
    ids.toolResult = toolResult.id;

    const toolResultError = await tx.appendEntry(main.id, {
      kind: "pi.tool-result",
      model: [
        {
          role: "toolResult",
          toolCallId: "call-2",
          toolName: "bash",
          content: [{ type: "text", text: CANARIES.toolResult }],
          isError: true,
          timestamp: now + 2100,
          durationMs: 50,
        },
      ],
    });
    ids.toolResultError = toolResultError.id;

    const assistantError = await tx.appendEntry(main.id, {
      kind: "pi.assistant",
      model: [
        {
          role: "assistant",
          content: [{ type: "text", text: CANARIES.assistantText }],
          api: "openai-completions",
          provider: "synthetic-provider",
          model: "synthetic-model",
          stopReason: "error",
          errorMessage: CANARIES.errorMessage,
          usage: {
            input: 0,
            output: 0,
            cacheRead: 0,
            cacheWrite: 0,
            totalTokens: 0,
            cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
          },
          timestamp: now + 3000,
          durationMs: 120,
        },
      ],
    });
    ids.assistantError = assistantError.id;

    const compaction = await tx.appendEntry(main.id, {
      kind: "pi.compaction",
      head: ids.system,
      model: [{ role: "user", content: CANARIES.summary, timestamp: now + 4000 }],
      data: { reason: "threshold" },
    });
    ids.compaction = compaction.id;

    const resetHandoff = await tx.appendEntry(main.id, {
      kind: "pi.reset",
      model: [{ role: "user", content: CANARIES.handoff, timestamp: now + 5000 }],
    });
    ids.resetHandoff = resetHandoff.id;

    const resetPlain = await tx.appendEntry(main.id, { kind: "pi.reset" });
    ids.resetPlain = resetPlain.id;

    await recordUsage(tx, main.id, "models", "synthetic-provider/synthetic-model", {
      input: 100,
      output: 50,
      cacheRead: 10,
      cacheWrite: 5,
      reasoning: 7,
      totalTokens: 165,
      cost: {
        input: 0.001,
        output: 0.002,
        cacheRead: 0.0001,
        cacheWrite: 0.0002,
        total: 0.0033,
        totalFromProvider: false,
      },
    });
    await recordUsage(tx, main.id, "tools", "bash", {
      input: 1,
      output: 2,
      cacheRead: 0,
      cacheWrite: 0,
      totalTokens: 3,
      cost: { input: 0.0001, output: 0.0002, cacheRead: 0, cacheWrite: 0, total: 0.0003 },
    });
    return null;
  }, BACKGROUND_CONTEXT);

  const forkEntry = await harness.commit(
    (tx) =>
      tx.appendEntry(forkId, {
        kind: "pi.user",
        model: [{ role: "user", content: `${CANARIES.userText}_fork_own`, timestamp: now + 6000 }],
      }),
    BACKGROUND_CONTEXT,
  );
  ids.forkEntry = forkEntry.id;

  // Standard Durable write creates a submissions table v2 row through official Chord APIs
  // (so its "$v" is stamped 2 by the library, not by the fixture).
  await harness.commit(
    (tx) =>
      tx.createSubmission({
        conversationId: main.id,
        type: "write",
        status: "done",
        entry: ids.user,
      }),
    BACKGROUND_CONTEXT,
  );

  await harness.commit(async (tx) => {
    await recordUsage(tx, main.id, "models", "synthetic-provider/synthetic-model", {
      input: 5,
      output: 6,
      cacheRead: 0,
      cacheWrite: 0,
      totalTokens: 11,
      cost: { input: 0.0001, output: 0.0002, cacheRead: 0, cacheWrite: 0, total: 0.0004, totalFromProvider: false },
    });
  }, BACKGROUND_CONTEXT);

  await writer.close();

  const sqlite = new DatabaseSync(dbPath);
  // Official Chord 1.12.0 semantics: $v is stamped with the table definition version
  // (tasks/submissions v2 -> "$v"=2; conversations/entries/entry_heads/record_ids v1 -> 1),
  // while record$v is the json(record) column version (1).
  const taskStatement = sqlite.prepare(
    'INSERT INTO "pi.harness.durable:tasks" (id, conversation_id, kind, status, abort_requested, background, record, "record$v", "$v") VALUES (?, ?, ?, ?, ?, ?, ?, 1, 2)',
  );
  taskStatement.run(
    9001,
    main.id,
    "pi.subagents.reporter",
    "terminal",
    0,
    1,
    JSON.stringify({
      id: 9001,
      conversationId: main.id,
      kind: "pi.subagents.reporter",
      version: 1,
      input: { secret: CANARIES.taskInput },
      background: true,
      abortRequested: false,
      startedAt: now + 100,
      endedAt: now + 200,
      state: { status: "terminal", outcome: CANARIES.taskOutcome },
    }),
  );
  taskStatement.run(
    9002,
    main.id,
    "pi.tool",
    "running",
    1,
    0,
    JSON.stringify({
      id: 9002,
      conversationId: main.id,
      kind: "pi.tool",
      version: 1,
      background: false,
      abortRequested: true,
      startedAt: now + 300,
      state: { status: "running" },
    }),
  );
  taskStatement.run(
    9003,
    forkId,
    "pi.run",
    "terminal",
    0,
    0,
    JSON.stringify({
      id: 9003,
      conversationId: forkId,
      kind: "pi.run",
      version: 1,
      background: false,
      abortRequested: false,
      startedAt: now + 400,
      endedAt: now + 500,
      state: { status: "terminal" },
    }),
  );
  taskStatement.run(
    9004,
    other.id,
    "pi.tool",
    "terminal",
    0,
    0,
    JSON.stringify({
      id: 9004,
      conversationId: other.id,
      kind: "pi.tool",
      version: 1,
      background: false,
      abortRequested: false,
      startedAt: now + 600,
      endedAt: now + 700,
      state: { status: "terminal", outcome: CANARIES.disallowedThread },
    }),
  );
  sqlite.close();

  return {
    dbPath,
    mainId: String(main.id),
    forkId: String(forkId),
    disallowedId: String(other.id),
    entryIds: Object.fromEntries(Object.entries(ids).map(([key, value]) => [key, String(value)])),
    tasks: { main: ["9001", "9002"], fork: ["9003"], disallowed: "9004" },
  };
}

/** Builds a WAL-mode store with an open writer and copies main + -wal bytes into a frozen snapshot dir. */
export async function buildWalSnapshotFixture(sourceDir, snapshotDir) {
  const sourcePath = join(sourceDir, "live.sqlite");
  await cleanStoreFiles(sourcePath);
  const writer = await openWriter(sourcePath);
  const { harness } = writer;
  const now = 1766900100000;
  const root = await harness.root(BACKGROUND_CONTEXT);
  const count = 24;
  await harness.commit(async (tx) => {
    for (let i = 0; i < count; i += 1) {
      await tx.appendEntry(root.id, {
        kind: "pi.user",
        model: [
          {
            role: "user",
            content: [{ type: "text", text: `${CANARIES.userText}_wal_${i}` }],
            timestamp: now + i,
          },
        ],
      });
    }
  }, BACKGROUND_CONTEXT);

  const walPath = sourcePath + "-wal";
  const walInfo = await stat(walPath).catch(() => null);
  if (!walInfo || walInfo.size === 0) {
    await writer.close();
    throw new Error("synthetic WAL fixture did not create a non-empty WAL");
  }
  // Wait for the writer's committed bytes to be in the WAL without closing (and checkpointing) it.
  const snapshotPath = join(snapshotDir, "snapshot.sqlite");
  await cleanStoreFiles(snapshotPath);
  await copyFile(sourcePath, snapshotPath);
  await copyFile(walPath, snapshotPath + "-wal");

  return {
    snapshotPath,
    sourcePath,
    walPath,
    count,
    threadId: String(root.id),
    close: () => writer.close(),
  };
}

export async function fileSha256(path) {
  const bytes = await readFile(path);
  return createHash("sha256").update(bytes).digest("hex");
}

export async function snapshotDirState(dir) {
  const names = (await readdir(dir)).sort();
  const entries = [];
  for (const name of names) {
    const bytes = await readFile(join(dir, name));
    entries.push({
      name,
      size: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    });
  }
  return entries;
}
