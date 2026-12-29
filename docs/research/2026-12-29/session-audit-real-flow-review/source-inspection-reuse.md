# Native source inspection reuse

Follow-up to [real session tool experiment](./real-session-tool-experiment.md). Question: is a separate collector or SQL decoder necessary to inspect one precise original event/pair after the deterministic report identifies it?

**No. The existing public Pi Durable SDK already supports the bounded read.** This is an actual repeat on the same authorized frozen snapshot, not merely an API suggestion.

Exact installed producer 0.3.3 (`13df9f48eb31a0fbb26410f3d43959eb5e69e752`); public `@earendil-works/pi-durable`, `@earendil-works/chord`, and `pi-ai` all 1.12.0. No new dependency, no SQL fallback, no package or product changes. Existing producer's `modules/reader/src/frozen.mjs` uses the public SDK read-only open chain and `reading.mjs` already uses `Conversation.entries`; the SDK's public `Conversation.entries(query,limit,cursor,context)` is fork-aware and returns `EntryRecord` with optional original model/data fields. Restrict results to the exact requested conversation and entry identity.

External owner-authorized local execution only. Created private temporary copy of consolidated snapshot, opened via `openNodeSqliteDatabase(copy,{mode:"read-only"})`, `openStore(sqliteBackend(db),ctx)`, `StoreStorage.open(store,"pi.harness.durable",ctx)`, `Harness.open(storage,{models:createModels(),registry:createRegistry(),readOnly:true},ctx)`. Then:

```js
const conversation = await harness.conversation(conversationId, ctx);
const exact = async (id) => {
  const page = await conversation.entries(
    { minEntryId: id, maxEntryId: id, order: "ascending" },
    1, undefined, ctx,
  );
  return page.items.filter(
    x => x.id === id && x.conversationId === conversationId
  );
};
const call = await exact(callEntryId);
const result = await exact(resultEntryId);
// Check both singleton identities and expected kinds, match call ID
// with result.toolCallId. Inspect only the matched payload locally.
// Emit safe class/booleans, not original content.
```

Actual bounded case: the previously scoped Arc48 reviewer pair 27937 / 30023 → 30025. Two SDK reads, each exactly one returned entry; expected entry kinds and exact matching tool-call linkage confirmed. Both original argument and result content fields present. Outer wrapper error=false; narrow local inspection recovered `contract-unavailable` semantic class, matching the prior source spot-check. No input arguments, output strings, raw payload, call IDs, paths, or secrets emitted. One local probe completed successfully in ~1 second including private copy and cleanup (not a benchmark); original SHA-256 remained `addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9`.

**Boundary:** this is a public SDK operation, not a feature of the deterministic producer CLI. The latter intentionally projects metadata and omits original content; even its exact `--range` output cannot recover signal meaning. SDK records contain retained original material and are not intrinsically sanitized; use only for authorized narrow reading, with precise identity checks and safe local projection. This proves one retained pair is retrievable, not that every historic payload is complete or that content classification is generally deterministic.

Recommendation: reuse the existing SDK when a reader actually needs a source-addressed primary fact. No reason to build a separate reader/collector or expose raw contents through the existing metadata-only audit package. A separate generic wrapper is not justified by this single probe.
