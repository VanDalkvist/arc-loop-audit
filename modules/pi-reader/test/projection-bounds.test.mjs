import assert from "node:assert/strict";
import test from "node:test";
import { projectEntry, projectLedger } from "../src/projection.mjs";

test("projection enforces v1 field caps and flags truncation", () => {
  const calls = Array.from({ length: 40 }, (_, index) => ({
    type: "toolCall",
    id: `call-${index}`,
    name: "bash",
    arguments: { secret: "dropped" },
  }));
  const assistant = projectEntry({
    id: 1,
    kind: "pi.assistant",
    model: [{ role: "assistant", content: calls, timestamp: 10, durationMs: 5, usage: null }],
  });
  assert.equal(assistant.entry.toolCalls.length, 32);
  assert.equal(assistant.truncated, true);
  assert.equal(JSON.stringify(assistant).includes("dropped"), false);

  const sections = Object.fromEntries(Array.from({ length: 70 }, (_, index) => [`section${index}`, "text"]));
  const tools = Array.from({ length: 70 }, (_, index) => ({ name: `tool${index}`, description: "x", parameters: {} }));
  const system = projectEntry({
    id: 2,
    kind: "pi.system",
    model: [
      {
        role: "system",
        content: "hidden",
        sections,
        toolsAdded: tools,
        toolsRemoved: tools,
        timestamp: 11,
      },
    ],
  });
  assert.equal(system.entry.sectionKeys.length, 64);
  assert.equal(system.entry.toolsAdded.length, 64);
  assert.equal(system.entry.toolsRemoved.length, 64);
  assert.equal(system.truncated, true);

  const nested = projectEntry({
    id: 3,
    kind: "pi.tool-result",
    model: [
      {
        role: "toolResult",
        toolCallId: "c1",
        toolName: "bash",
        content: [],
        nestedCalls: { calls: Array.from({ length: 10005 }, () => ({})), complete: true },
        isError: false,
        timestamp: 12,
      },
    ],
  });
  assert.equal(nested.entry.nested.count, 10000);
  assert.equal(nested.truncated, true);

  const models = Object.fromEntries(
    Array.from({ length: 70 }, (_, index) => [
      `provider/model-${index}`,
      {
        input: index,
        output: 0,
        cacheRead: 0,
        cacheWrite: 0,
        reasoning: 0,
        totalTokens: index,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
      },
    ]),
  );
  const ledger = projectLedger({ models, tools: {} });
  assert.equal(ledger.ledger.modelUsages.length, 64);
  assert.equal(ledger.truncated, true);
  assert.equal(ledger.invalid, false);
});
