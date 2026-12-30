# Native session route — operator reference

This is a recipe for the reader agent, not an operator form for the owner. The application remains read-only. Work from the **explicitly authorized** frozen snapshot, not a live server store or automatic filesystem search. Determine versions from the available installed tools and their public help/types. The concrete tested interfaces below are Pi Durable 1.12.0, pi-durable-audit 0.5.0 and Arc Loop Audit 0.11.0 development checkout (last structurally verified release 0.6.3; never use premature v0.6.2 tag). The owning project now provides development-only route helpers `npm run audit:discover` (safe conversation candidates from one explicit frozen snapshot through public SDK, binds and never prints raw text), `npm run audit:atif` (collects producer-paged ATIF and composes one logical thread, no page metric sums) and `npm run audit:inventory` (safe change inventory from native Arc records, Vision delta, Git diff/new interfaces and result; `--commits` handles interleaved main history). They are tools in the reader's route, not a second collector or source format; the semantic reader still opens exact primary entries. If a capability is unavailable, acquire the verified official/pinned tool in a disposable authorized environment under the project's existing install contract; do not silently substitute a provider, issue raw SQL or skip the known limitation. No new dependencies in the audited project are required for an offline read.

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

Once IDs and roles have been established, run one logical-thread chain at a time with the existing producer CLI (or the owning project's `npm run audit:atif` wrapper, which invokes the same producer CLI for each bounded continuation page and then composes them via producer `composePagedAudit`). Example placeholders:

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

If using explicit ranges for a mixed coordinator, declare the restricted window as partial and never treat it as a complete-thread result. The exact identity index is available in the public producer stable release [v0.4.0](https://github.com/VanDalkvist/pi-durable-audit/tree/v0.4.0) and subsequent verified stable releases containing the export. Resolve and install the latest stable producer package exposing `indexToolPairs` in the disposable scope, recording source revision and archive SHA-256. Do not silently substitute an old package or write a parallel index. If installation is impossible, report the exact missing capability and do not admit an unverified direct pair.

Decode/compose the already obtained ordered pages and execute the existing producer helper once per logical thread. Keep this identity index local:

~~~js
import { decodeAtifAuditDocument } from "pi-durable-audit/schema";
import { composePagedAudit } from "pi-durable-audit/compose";
const composedAudits = confirmedScope.map(({ pages }) => {
  const decoded = pages.map(text => {
    const d = decodeAtifAuditDocument(text);
    if (!d.ok) throw new Error("ATIF_INVALID");
    return d.document.audit;
  });
  return decoded.length === 1 && !decoded[0].paging ? decoded[0] : composePagedAudit(decoded).audit;
});
~~~

Use these already composed objects in the local source view below; it selects both addresses from the producer index, never a neighboring record. Nonmatching pairs remain unknown, and outer identity/status is not the semantic outcome. For timing/action-count claims distinguish Durable entry timestamps, caller-side timers and self-reports; for plan-before-mutation claims compare exact local entries in the same thread and keep contradictory counterexamples.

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

Reuse the SDK open chain above and the already established authorized scope. Import the local independent operator aid from the **same checked-out audit skill revision** (not the packed metadata runtime). It does not open DBs, discover new source, store anything or emit raw data. `composedAudits` is from §3; `scope` uses actual metadata entry IDs and the reader's verified intervals from §2. For a wholly relevant bounded thread, use the first/last ID in its validated metadata; for a mixed coordinator, supply only its actual relevant ranges. No invented IDs, no owner-prepared manifest.

~~~js
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const { createSourceReview } = await import(pathToFileURL(join(auditCheckout,'modules/source-episode/index.mjs')).href);
const source = createSourceReview({
  audits: composedAudits,
  scope: confirmedScope.map(({threadId,entryRanges})=>({threadId:String(threadId),ranges:entryRanges})),
  readEntry: async ({threadId,entryId})=>{
    // Pi Durable 1.12.0 exact native numeric ID type; check the current SDK.
    const thread = Number(threadId), entry = Number(entryId);
    if (!Number.isSafeInteger(thread)||!Number.isSafeInteger(entry)||String(thread)!==threadId||String(entry)!==entryId) throw new Error('SDK_ID_UNRESOLVED');
    const conversation = await harness.conversation(thread,ctx);
    const page = await conversation.entries({minEntryId:entry,maxEntryId:entry,order:'ascending'},1,undefined,ctx);
    return page.items.find(e=>String(e.id)===entryId&&String(e.conversationId)===threadId);
  }
});
// Metadata leads: direct wrapper errors are not all semantic negatives.
const wrapperErrors = source.pairs({wrapperErrorsOnly:true});
// Literal source navigation, choose a thread/actual tool, field and bound from your question.
const leads = await source.findPairs({threadId:targetThread,toolName:actualTool,field:'response',contains:actualSearchTerm,maxPairs:boundedCount});
// remaining/unresolved explicitly bound search. A match is a lead, not a verdict.
const episode = await source.readPair(leads.matches[0]); // local only; handle empty results
// episode.invocation: { locator, call }; episode.response: { locator, result }
const mandate = await source.readInput({threadId:targetThread,entryId:verifiedInputId}); // author and user messages
// For plan vs local write: compare the exact source addresses selected from actual episodes.
const chronology = source.order({threadId:targetThread,entryId:planEntryId},{threadId:targetThread,entryId:writeEntryId});
// Same-thread ordered source only: before/after/same/unknown. It does NOT identify implementation.
const readCounts = source.stats(); // safe local count of actual and reused exact reads
~~~

Use the native invocation arguments and native result separately; read the actual relevant field before writing the corresponding summary/locator. Reopen original same-thread chronology for the exact local plan/mutation, not its later publication time. For cross-thread mandate/effect, inspect the actual recipient's input/result separately; `order` returns unknown, not a guessed sequence. A later log reader is its own pair. For nested codemode, inspect the selected response's native `details.calls` (or actual native nested records) and verify child identity/output; `<outerCallId>/c<id>` is a Pi 1.12.0 child convention, not a claim that child content exists. Green wrapper is not child or semantic success. Each material negative has its own occurrence plus distinct correction/verification or explicit unresolved status; search beyond wrapper errors. Keep the two-sided claim and counterexample review independent: the reviewer opens their own source view rather than receiving raw or trusting the author's cache. Never export native source output, private paths, prompts, payloads, or raw input. Once done, close SDK and verify original snapshot identity. No new report format or collector is involved.

### Arc Loop product coverage leads

For Arc Loop itself, use the actual native CLI `--llms` and `tools --help` from the checked product/toolchain revision as command vocabulary; if the available runtime differs from a historical target, declare the vocabulary a navigation aid, not historical availability. Dynamic product tool names from exact typed result descriptors are additional candidate identities, not proof of invocation. Add only exact product-owned script/operation names obtained from actual primary records. The private source-view aid already has one producer pair index and exact read cache.

~~~js
const { arcLoopSurface, collectArcLoopLeads, checkArcLoopCoverage, checkToolUsageCompleteness, groupArcLoopLeads } =
  await import(pathToFileURL(join(auditCheckout,'modules/source-episode/arc-loop-coverage.mjs')).href);
const surface = arcLoopSurface({llms:nativeCliManifestText,toolsHelp:nativeToolsHelpText});
const inventory = await collectArcLoopLeads({source,surface,extraCommands:observedProductScriptNames});
// Before any assessment: material review groups from actual source only.
const groups = groupArcLoopLeads({anchors:inventory.anchors,coverage:[]});
// After provisional result: check exact relevant predicate references and same-row
// invocation/result source links. These are navigation gaps, not semantic verdicts.
const gaps = checkArcLoopCoverage({anchors:inventory.anchors,result:canonicalCandidate,dispositions:reviewedExclusions});
const reviewedGroups = groupArcLoopLeads({anchors:inventory.anchors,coverage:gaps});
// Before claiming toolUsage.completeness 'complete': missing named product
// commands are leads to verify in exact pairs; list every invoked tool or
// declare partial with the boundary.
const toolGaps = checkToolUsageCompleteness({anchors:inventory.anchors,result:canonicalCandidate});
if(toolGaps.completeButMissing) throw new Error('TOOL_USAGE_INCOMPLETE');
~~~

Literal shell/JS tokens, returned codes and typed descriptor fields are candidate leads, never automatic proof a command ran or a criterion passed. Actual native nested child name/status only establishes that recorded child, not output or recipient attribution. Read original mandate and recipient's own input/reply via existing exact native IDs; `messageLeads`, `readInput`, `readAssistantReply` offer bounded navigation. `unresolvedPairs`/`inventory.unresolved` explicitly retain missing sources and parsing limits. A `covered` reducer result means exact locators occur in the appropriate predicate or single tool row, not that the claim is true. Keep all exact members in groups; unknown subject does not make events duplicates. `dispositions` can group multiple exact remaining keys with one nonempty explicit reason (`excluded` or `unknown`) only after checking those actual members. Do not ask the owner to prepare keys, and do not save another report. One temporary private navigation handoff between internal specialists may carry these safe source addresses/categories (no raw source, no prior verdict or answer-key omissions); discard after the audit.

For a meaningful source-to-result audit, ensure each material source event has a corresponding exact grounded claim, or a principled exclusion/unknown boundary. Use the existing result evidence/limitations and independent source review, not a global lead-count threshold. Pay particular attention to positive and negative material Sensor/recipient comparisons on the same target, native plan versus first actual mutation, assigned Run/revision/publication versus dispatch/receiver, apparent attachment versus actual availability, disabled invocation refusal and old-contract reverify, Guide input choices and later actions. Older results never supply verdicts for these questions.

## 5. Native check before handover

In Arc Loop Audit's own checkout, not the audited product, the normally prepared toolchain discovers the tool with `npm run arc-loop -- prepare --moment handover --json` (the same tool is available for `assessment`). Confirm that `momentTools` actually includes `audit-evidence-binding` and that the active revision matches the locally verified build. Use the already composed `composedAudits` (for one page, the decoded audit) and the materialized result object, not a new reader or manually constructed pair map:

~~~js
import { validateResult } from "@arc-loop/audit/semantic-result";
import { prepareEvidenceBindingInput } from "@arc-loop/audit/evidence-binding";

const canonicalCandidate = validateResult(result);
const payload = prepareEvidenceBindingInput(composedAudits, canonicalCandidate);
~~~

Invoke the discovered native MCP `tools_call_audit-evidence-binding` with `{payload}`. If the agent is already connected to this checkout's MCP, use it directly. Otherwise run the ordinary verified project wrapper (`npm --silent run arc-loop -- --mcp`) over stdin/stdout after successful `prepare` in this checkout. The current shared Projects Home helper emits freshness diagnostics to stderr and keeps stdout for native JSON-RPC. Below is a minimal agent-side recipe to avoid passing a large metadata-only payload as one shell argument. Do not reinstall the CLI or bypass the freshness check. Do not ask the owner to connect MCP, write a payload or run these commands; the agent performs them in its own authorized temporary environment.

~~~js
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import assert from "node:assert/strict";

const child = spawn("npm", ["--silent", "run", "arc-loop", "--", "--mcp"], {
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

Before semantic grading, build the change inventory (native promise/ISCs, Vision delta, original diff, interfaces, actual result) with `npm run audit:inventory` or equivalent primary extraction, and prepare the mandatory reconciliation: every change gets an exact existing criterion, a newly defined registered capability with stable identity/meaning/version boundary/primary evidence, or a justified exclusion; no hardcoded Arc numbers or row-per-method, and earlier arcs need applicability by facts. Once the reader has grounded the individual findings, use the published `@arc-loop/audit/semantic-result` contract (current `schemaVersion: 3`, with `validateSchemaV2Result`/`parseStoredResult` keeping immutable old results readable) and existing result files in the authorized destination. Follow the [renderer contract](../../../modules/semantic-result/README.md); the agent produces the result, does not ask the owner for a form. Assess every exact current catalog predicate (inherited plus registered capabilities) from target sources without consulting historical judgments; `validateResult` rejects any v3 result missing a current catalog row, reconciliation completeness, primary evidence for a new capability, or applicable/evidenced dispositions. Every ability needs primary evidence; `unknown` requires `missingFact` and `continuation`, while `not-observed` is only for a sufficiently covered scope with evidence. Tool records for Guide/Sensor/Gate/Tool must carry the actual `package`; `effect: verified` needs evidence outside the invocation's own evidence. Historical v1 result files are read-only incomplete slices, accepted for rendering only under the excluded/historical section and never selected as current. If multiple current complete admitted results for this Arc exist in the authorized directory, provide explicit current source identities through `currentSources` in the same persist API; otherwise the sole current complete result supplies the entire current column. Before final admission, execute the native prehandoff check above against the exact canonical candidate and use the same persist API in a clean local staging directory, have another independent reader verify the claim-to-payload relationship (not just the locator format/presence), then persist the admitted result in the authorized final destination. A rejected or superseded immutable result stays intact; regenerate corrected candidate in a clean directory, with source identity unchanged if the same source is used. Do not publish a candidate as final if independent review is missing. Report actual admission, persistence and deterministic Markdown regeneration separately.

### Sources for the API, not expected audit answers

- [Producer 0.4.0 README and CLI](https://github.com/VanDalkvist/pi-durable-audit/blob/v0.4.0/README.md) (explicit frozen offline reader; public API and package ownership).
- [Producer 0.4.0 reader implementation](https://github.com/VanDalkvist/pi-durable-audit/blob/v0.4.0/modules/reader/src/reading.mjs) (actual cursor, own-entry filter, read-only host use).
- Installed Pi Durable 1.12.0 public SDK type declarations for `StoreStorage.scanConversations`, `Harness.open`, `Harness.conversation` and `Conversation.entries`; verified with the native API in the development probe. Use current declarations/help if versions differ.
- Consumer repository root [README](../../../README.md) and actual installed exports. Research findings/expected answers are not required inputs to any fresh audit.
