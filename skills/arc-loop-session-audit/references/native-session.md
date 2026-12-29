# Native session route — operator reference

This is a recipe for the reader agent, not an operator form for the owner. The application remains read-only. Work from the **explicitly authorized** frozen snapshot, not a live server store or automatic filesystem search. Determine versions from the available installed tools and their public help/types. The concrete tested interfaces below are Pi Durable 1.12.0, pi-durable-audit 0.3.3 and the consumer with 0.3.3 paged-chain composition. If a capability is unavailable, acquire the verified official/pinned tool in a disposable authorized environment under the project's existing install contract; do not silently substitute a provider, issue raw SQL or skip the known limitation. No new dependencies in the audited project are required for an offline read.

## 1. Identity and access

Find the file through the supplied reference/authorized file service. Confirm the snapshot is frozen (not an active store) and its authorized scope. Record a digest and byte size before reading; compare again after closing. For a supplied WAL-bearing archive preserve authorized source/sidecar identity together; use the producer's documented WAL-safe private copy approach. Do not copy only the main file and claim completeness if the WAL is necessary. Work on one private disposable copy, permissions restricted; remove only your own temporary files. No raw SQLite artifact, transcript, output of unrestricted inspection, or private paths in Git. If the read-only open needs permission to create a legitimate private copy, request only that permission, not access to the live database.

## 2. Resolve actual conversation IDs

The producer CLI requires explicit thread IDs. Do not invent IDs or ask the owner to prepare a manifest. Use native SDK catalog and entry pagination instead. Open from an environment in which the public packages are installed:

~~~js
import { openStore, sqliteBackend } from "@earendil-works/chord";
import { BACKGROUND_CONTEXT as ctx } from "@earendil-works/chord/context";
import { openNodeSqliteDatabase } from "@earendil-works/chord/sqlite/node";
import { Harness, createRegistry } from "@earendil-works/pi-durable";
import { StoreStorage } from "@earendil-works/pi-durable/storage/store";
import { createModels } from "@earendil-works/pi-ai";

const db = await openNodeSqliteDatabase(privateCopyPath, { mode: "read-only" });
const store = await openStore(sqliteBackend(db), ctx);
const storage = await StoreStorage.open(store, "pi.harness.durable", ctx);
const harness = await Harness.open(storage, {
  models: createModels(), registry: createRegistry(), readOnly: true
}, ctx);
try {
  let cursor;
  do {
    const page = await storage.scanConversations({ order: "ascending" }, 500, cursor, ctx);
    for (const record of page.items) {
      // Only safe metadata: record.id; record.parent?.conversationId/at;
      // record.owner?.conversationId/taskId. Parent may be a fork ancestor;
      // owner may be a coordinator and is not necessarily the actual sender.
      // Scope candidates with authorized metadata before inspecting source input.
    }
    cursor = page.next;
  } while (cursor !== undefined);
  // For a candidate, as an example read a bounded native page:
  const conversation = await harness.conversation(candidateId, ctx);
  if (!conversation) throw new Error("Candidate conversation not found");
  const entries = await conversation.entries({ order: "ascending" }, 100, undefined, ctx);
  // entries.items / entries.next (opaque continuation).
  // Inspect only authorized candidate input records and explicit target match.
} finally {
  await harness.close(ctx);
  await storage.close(ctx);
  await store.close(ctx);
  await db.close();
}
~~~

`privateCopyPath` and `candidateId` are chosen by the reader from the actual source, never hardcoded. When authorized archive metadata is not enough to narrow candidates, page only the needed entry type/content for discovery, filtering locally rather than printing/exporting all raw input text. In a bounded catalog, record whether continuation was exhausted. Use the same opaque `page.next` cursor through each chain; stop when exhausted.

For the discovery decision:

1. Candidate label and owner/parent pointers are hints. `conversation.entries({order:"ascending"},limit,cursor,ctx)` returns records with id, conversationId, kind, model, data, byTaskId. Filter out inherited/fork entries whose actual `conversationId` does not match the candidate. Start at its own first relevant mandate; later mandates may change a candidate's task.
2. Select actual `kind === "pi.harness.input"` where `data.author.kind` is conversation/person, with exact target and project evidence. The native sender marker in model text may name the sending conversation; match it to author data and actual input address, and find the corresponding dispatch in the sender when material. An `author.kind === "subagent"` completion notification is a returned result, not a dispatch or new assignment. Confirm a candidate's role from the operative assignment, not from its title or the raw text's incidental mention of the target.
3. Examine relevant later input pages and actual sends/returns for follow-up review, correction, receiver/control workers and scope changes. A mixed coordinator may contain multiple arcs; include the explicit intervals/addresses for this arc, not its whole conversation as one role or one elapsed-time result. Exclude mention-only candidates, same-number different projects, and task/role contradictions. Keep candidate/exclusion rationale locally as source addresses. If the snapshot authority restricts a subset, do not inspect beyond it; state unresolved discovery rather than bypassing scope.

## 3. Deterministic session orientation

Once IDs and roles have been established, run one logical-thread chain at a time with the existing producer CLI. Example placeholders:

~~~sh
pi-durable-audit audit --paged --snapshot "$AUTHORIZED_FROZEN" \
  --thread "$RESOLVED_ID" --role "$RESOLVED_ID=$VERIFIED_ROLE" \
  --max-threads 1 --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$PRIVATE_PAGE"
~~~

The supported role values are main/reviewer/worker/unknown. Omit a role or use unknown when evidence is insufficient. CLI discovery uses `pi-durable-audit --help` and `--version`; if the bin is not on PATH, use the actual package bin entry through Node. Inspect the emitted document `meta.extensions[namespace].paging`, coverage windows, truncation and status; the namespace is producer-owned. Continue with the exact returned opaque token from the same source, logical thread and bounds, not guessed offsets:

~~~sh
pi-durable-audit audit --continuation "$RETURNED_TOKEN" --snapshot "$AUTHORIZED_FROZEN" \
  --thread "$RESOLVED_ID" --role "$RESOLVED_ID=$VERIFIED_ROLE" \
  --max-threads 1 --max-entries-per-thread 500 --max-tasks-per-thread 512 > "$PRIVATE_NEXT_PAGE"
pi-durable-audit validate "$PRIVATE_PAGE"
~~~

If using explicit ranges for a mixed coordinator, declare the restricted window as partial and never treat it as a complete-thread result. The exact identity index is available in the tested producer development commit [648da2b2c91bf2b5de3e4e7f4ea0a408c2118393](https://github.com/VanDalkvist/pi-durable-audit/tree/648da2b2c91bf2b5de3e4e7f4ea0a408c2118393); the old released 0.3.3 tag is unchanged and does not have this export. The reader agent resolves and installs the exact reviewed candidate package from a verified checkout of that commit (or a subsequently accepted release containing it) in the disposable scope, recording source revision and archive SHA-256. Do not silently substitute an old package or write a parallel index. If installation is impossible, report the exact missing capability and do not admit an unverified direct pair.

Decode/compose the already obtained ordered pages and execute the existing producer helper once per logical thread. Keep this identity index local:

~~~js
import { decodeAtifAuditDocument } from "pi-durable-audit/schema";
import { composePagedAudit, indexToolPairs } from "pi-durable-audit/compose";
const composedAudits = confirmedScope.map(({ pages }) => {
  const decoded = pages.map(text => {
    const d = decodeAtifAuditDocument(text);
    if (!d.ok) throw new Error("ATIF_INVALID");
    return d.document.audit;
  });
  return composePagedAudit(decoded).audit;
});
const scopedPairs = composedAudits.flatMap(indexToolPairs);
const directPair = (threadId, callEntryId, toolCallId, resultEntryId) =>
  scopedPairs.find(p => p.state === "matched" &&
    p.threadId === String(threadId) && p.callEntryId === String(callEntryId) &&
    p.toolCallId === toolCallId && p.resultEntryId === String(resultEntryId));
~~~

Select both addresses from the actual matched records; do not reconstruct a result locator from the next entry or command name. For a non-paged validated single audit use `indexToolPairs(decodedAudit)` directly. Ambiguous/unmatched/orphan/unknown-ID records are not a pair. An absent pair under partial coverage remains unknown. The index contains outer identity and wrapper status only, not a nested child or semantic outcome. It is not a new output format and is not published.

Use the consumer's strict metadata-only map of logical sessions:

~~~js
import { buildComparisonMap, renderMarkdown, renderDetailsMarkdown } from "@arc-loop/audit/report";

const map = buildComparisonMap({
  schema: "arc-loop-audit.report-input",
  schemaVersion: 2,
  sessions: confirmedScope.map(({ rowId, label, role, pages }) => ({
    rowId, label, role, pages // array of ordered NDJSON strings for one logical thread
  }))
});
const overview = renderMarkdown(map);
const drillDown = renderDetailsMarkdown(map);
~~~

Read the installed consumer contract for version compatibility; do not manually merge/sum metrics or create a separate decoder. Verify actual map coverage and privacy, not only exit code. Use safe semantic labels, never local file paths or raw payloads. Only public metadata-only ATIF/approved map/provenance may be retained or delivered. The pure project tool package never opens the archive itself.

## 4. Read precise source entries

Reuse the SDK open chain above in the same disposable scope. Exact entry or bounded range:

~~~js
const cv = await harness.conversation(conversationId, ctx);
const p = await cv.entries(
  { minEntryId: entryId, maxEntryId: entryId, order: "ascending" },
  1, undefined, ctx
);
const entry = p.items.find(e => String(e.id) === String(entryId) && String(e.conversationId) === String(conversationId));
// If absent: address unresolved. Do not replace with a neighboring result.
// For a known episode use bounded min/max and a small limit with p.next.
~~~

For each indexed matched direct pair, reopen the exact native assistant entry and result entry using the verified native SDK ID type (Pi Durable 1.12.0 can return numeric entry/conversation IDs; compare the returned identities as above). On those records check the actual assistant `model[0].content` toolCall of the indexed ID and `pi.tool-result.model[0].toolCallId` for equality; if absent or inconsistent, the direct pair is unknown. A later captured-log reader is its own indexed call/result pair, not the previous invocation's direct output; establish the actual relationship before citing it as a follow-up. For nested codemode, inspect the matching wrapper result's native `nestedCalls.calls` or `details.calls` identities/statuses where present; the child ID convention in Pi 1.12.0 is `<outerCallId>/c<id>` for codemode detail rows. The metadata-only export carries child aggregates, and some sessions lack the native child records or full child output. A wrapper OK or a child status is not proof of semantic result. If the child output cannot be attributed to that exact child, use unknown. Read enough context to match the assignment and sender, exact candidate, actual output status, then inspect only the specific text/tool fields needed in the authorized local environment. A metadata entry or a current-availability field alone cannot show semantics. Before admission, reopen every cited call/result pair, inspect the actual condition and relevant parameter/result fields (including absence of fields), exact candidate and subcase; a neighboring valid entry ID is insufficient. Verify actual independently authored reviewer/recipient receipts directly, separate from the actor's account. For means-use inventory inspect the actual observed tool identity and release/descriptor if stated, listing/configuration, matched invocation/return (including native nested child evidence where available), actual signal and separately confirmed next action or unknown. Do not equate nested wrapper success, tool availability or a mention with execution or recipient effect. Select source IDs and original safe paraphrases before publication; exclude private payloads, original prompts, raw arguments/results, personal paths and secrets. Verify exact IDs and source digest after closing. If parts are lost/truncated/unavailable, retain explicit unknown. This is native source reuse; neither metadata navigation nor interpretation is a new schema or collector.

## 5. Native check before handover

In Arc Loop Audit's own checkout, not the audited product, the normally prepared toolchain discovers the tool with `npm run arc-loop -- prepare --moment handover --json` (the same tool is available for `assessment`). Confirm that `momentTools` actually includes `audit-evidence-binding` and that the active revision matches the locally verified build. Use the already composed `composedAudits` (for one page, the decoded audit) and the materialized result object, not a new reader or manually constructed pair map:

~~~js
import { validateResult } from "@arc-loop/audit/semantic-result";
import { prepareEvidenceBindingInput } from "@arc-loop/audit/evidence-binding";

const canonicalCandidate = validateResult(result);
const payload = prepareEvidenceBindingInput(composedAudits, canonicalCandidate);
~~~

Invoke the discovered native MCP `tools_call_audit-evidence-binding` with `{payload}`. If the agent is already connected to this checkout's MCP, use it directly. Otherwise run the same verified project-local CLI in MCP mode over stdin/stdout after successful ordinary `prepare` in this checkout. Use its installed executable directly: the common wrapper prints a version check line to stdout that breaks MCP framing. Below is a minimal agent-side recipe to avoid passing a large metadata-only payload as one shell argument. Do not reinstall the CLI or bypass the freshness check. Do not ask the owner to connect MCP, write a payload or run these commands; the agent performs them in its own authorized temporary environment.

~~~js
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { join } from "node:path";
import assert from "node:assert/strict";

const child = spawn(join(auditCheckout, ".agent-tools", "node_modules", ".bin", "arc-loop"), ["--mcp"], {
  cwd: auditCheckout, stdio: ["pipe", "pipe", "inherit"]
});
const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
let sequence = 0;
const send = message => child.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
const rpc = async (method, params) => {
  const id = ++sequence;
  send({ id, method, params });
  for (;;) {
    const next = await lines.next();
    assert.equal(next.done, false);
    const reply = JSON.parse(next.value);
    if (reply.id === id) { assert.ok(!reply.error); return reply.result; }
  }
};
let receipt;
try {
  const init = await rpc("initialize", {
    protocolVersion: "2025-11-25", capabilities: {},
    clientInfo: { name: "arc-loop-session-audit", version: "1" }
  });
  assert.equal(init.serverInfo.name, "arc-loop");
  send({ method: "notifications/initialized" });
  const list = await rpc("tools/list", {});
  assert.ok(list.tools.some(t => t.name === "tools_call_audit-evidence-binding"));
  const answer = await rpc("tools/call", {
    name: "tools_call_audit-evidence-binding", arguments: { payload }
  });
  assert.ok(!answer.isError);
  receipt = JSON.parse(answer.content[0].text);
  assert.equal(receipt.tool.id, "audit-evidence-binding");
  assert.equal(receipt.result.candidateSha256, payload.candidateSha256);
} finally { child.stdin.destroy(); child.kill(); }
~~~

Mismatch codes and row numbers refer to the canonically sorted map `canonicalCandidate.toolUsage.tools`. Correct each `mismatch` against the real source, rebuild the canonical object and run the tool again before handover. `unknown` remains an unknown mechanical fact; do not promote it to verified. When source identity or completeness is unknown, state the limitation and do not claim a binding. Before acceptance, verify that SHA-256 of the actual `resultPath` from `persistResult` equals `receipt.result.candidateSha256`. Give the reviewer the same candidate and access to authorized sources. In the existing acceptance evidence/receipt, retain only the safe revision, candidate/source/metadata digest, status, counts and codes with row numbers; do not publish `payload`, projections of individual records, original arguments or responses. `sourceSha256` identifies the owner's input; `metadataSourceSha256` identifies the actual processed copy (for example, WAL-consolidated); do not conflate distinct sources or assume their equality. If the native tool is missing or fails, the producer API is missing, or digest changes, the candidate is not accepted. A direct pure function does not replace the native receipt. A positive mechanical result is limited to external identity and observed ordering; the true nested child, payload meaning, causality, completeness and assessment of the actor's own decision are checked by an independent reader under §4 and reverse coverage.

## 6. Persist and compare

Once the reader has grounded the individual findings, use the published `@arc-loop/audit/semantic-result` contract and existing result files in the authorized destination. Follow the [renderer contract](../../../modules/semantic-result/README.md); the agent produces the result, does not ask the owner for a form. For any proposed historical match, verify both the same criterion and the same meaning/condition; keep new abilities distinct. Do not read historical answers as a substitute for new source evidence. Before final admission, execute the native prehandoff check above against the exact canonical candidate and use the same persist API in a clean local staging directory, have another independent reader verify the claim-to-payload relationship (not just the locator format/presence), then persist the admitted result in the authorized final destination. A rejected or superseded immutable result stays intact; regenerate corrected candidate in a clean directory, with source identity unchanged if the same source is used. Do not publish a candidate as final if independent review is missing. Report actual admission, persistence and deterministic Markdown regeneration separately.

### Sources for the API, not expected audit answers

- [Producer 0.3.3 README and CLI](https://github.com/VanDalkvist/pi-durable-audit/blob/v0.3.3/README.md) (explicit frozen offline reader; public API and package ownership).
- [Producer 0.3.3 reader implementation](https://github.com/VanDalkvist/pi-durable-audit/blob/v0.3.3/modules/reader/src/reading.mjs) (actual cursor, own-entry filter, read-only host use).
- Installed Pi Durable 1.12.0 public SDK type declarations for `StoreStorage.scanConversations`, `Harness.open`, `Harness.conversation` and `Conversation.entries`; verified with the native API in the development probe. Use current declarations/help if versions differ.
- Consumer repository root [README](../../../README.md) and actual installed exports. Research findings/expected answers are not required inputs to any fresh audit.
