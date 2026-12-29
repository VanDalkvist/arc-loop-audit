# Arc target discovery from a frozen Pi Roam session

2026-12-29 · Bounded source-discovery experiment, not a product implementation.

## Question and setup

Can a request of the form “audit Arc 47” or “audit Arc 48” in `VanDalkvist/arc-loop`, plus the supplied session snapshot, recover relevant developer/reviewer/coordination conversations without requiring the operator to provide conversation IDs or a hand-prepared manifest?

Input: authorised WAL-consolidated frozen SQLite, SHA-256 `addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9` (verified unchanged after the experiment). Pi Durable SDK 1.12.0. Producer CLI 0.3.3, source `13df9f48`, was checked for supported commands. No custom SQL source query, transcript collector or external upload was used. Source snippets were inspected locally, and only source addresses, role/decision summaries and aggregate metrics are published here.

Prospective procedure: enumerate conversations, examine their initial source mandates, follow explicit author/dispatch/return relationships, exclude other arcs and mixed coordinator context, then compare the frozen mapping to the supplied core role scope. The first SDK scan had no hand-entered conversation-ID list; the agent had historical project context, so this is not a blinded trial. Candidate IDs were used only after discovery for targeted reads.

## Existing API

The installed producer CLI's help exposes `audit`, `validate` and `schema`; `audit` requires allowlisted `--thread` arguments. It does not expose a target resolver or catalog command. The SDK itself supplies discovery primitives:

- open the authorised frozen copy via `openNodeSqliteDatabase(path,{mode:"read-only"})`, `openStore(sqliteBackend(db),ctx)`, `StoreStorage.open(store,"pi.harness.durable",ctx)`, then `Harness.open(storage,{models:createModels(),registry:createRegistry(),readOnly:true},ctx)`;
- `storage.scanConversations({order:"ascending"}, 500, cursor, ctx)` returns `items` and opaque `next` cursor; conversation records expose `id`, optional `parent:{conversationId,at}`, optional `owner:{conversationId,taskId}`;
- `harness.conversation(id,ctx)`, then `conversation.entries({order:"ascending"},500,cursor,ctx)` page transcript source;
- exact source witness: `conversation.entries({minEntryId:eid,maxEntryId:eid,order:"ascending"},1,undefined,ctx)`;
- inspect `pi.harness.input`, `data.author.kind` and native sender marker in model-visible input text. `conversation` means incoming dispatch/message; `subagent` means a completion notification, not another dispatch. Role needs the actual mandate, not sender name. The owner of a conversation and sender of an assignment can differ (observed below). Close the harness/store/database after use.

Source discovery is an interpretation step over the existing public SDK. This experiment used temporary inline SDK reads, not a new installed tool or a deterministic target classifier. The first screening considered the first 8 entries of each conversation, using Arc-number candidates including Russian inflections; it found useful leads but also unrelated references. Explicit mandate reading and a follow-up scan were necessary.

## Frozen discovery

| Arc | Discovered source conversation | Source witness (entry) | Meaning |
|---|---:|---:|---|
| 47 | 19419 | 19426, 21703 | Developer's implementation and follow-up mandate |
| 47 | 20232 | 20239 | Independent non-author review of initial candidate |
| 47 | 21079 | 21086 | Fresh independent candidate review |
| 48 | 27951 | 27958 | Developer, mandated to coordinate review/fixes directly |
| 48 | 27937 | 27944, 29794, 31006 | Standby independent reviewer, actual developer dispatch, subsequent review request |
| 48 | 28302 | 28466 | Fixture product operator, dispatched by 27951 |
| 48 | 28336 | 28832 | Fixture successor product operator, dispatched by 27951 |
| 48 | 30203 | 30394 | Comparative fixture operator, dispatched by 27951 |
| 48 | 30217 | 30397 | Comparative fixture operator, dispatched by 27951 |
| 48 | 30231 | 30895 | Independent fixture editor, dispatched by 27951 |

The scope contains three dedicated Arc 47 and seven dedicated Arc 48 conversations. The five Arc 48 fixture participants beyond the core developer and reviewer are discovered from actual source assignments and their direct sender witness (27951), not from name suffixes, catalog ownership or the core role oracle.

Conversation **1** is mixed coordinator context. Relevant Arc 47 source return witnesses: 20222 (developer), 20825 and 21685 (reviewers), 21819 (developer), and coordinator's summarized decision at 21826 (one unmet behavior). Relevant Arc 48 witnesses: 28286 (plan update), 30190 (developer reports independent FAIL), 31250 (developer reports reached and both linked conditions confirmed). These are selected source anchors, **not** a complete coordinator timeline or proof that all intervening entries belong to each arc. In particular, a reached report is a source statement, not independent product-state verification.

## Completeness check and negative controls

The follow-up source scan enumerated all **68** SDK conversations, **84** entry pages, **17,714** entries in those pages and **376** conversation-authored inputs. The measured in-process scan was 412 ms after SDK opening on this snapshot and environment; environment attachment, private restoration and human/agent interpretation took minutes. Do not equate this with automatic audit wall-time or general runtime savings.

The follow-up filter combined targeted references plus mandate markers and direct senders discovered above. It produced no new dedicated participants, but one additional false-positive mandate candidate:

- 9290: entry 9297 implements Arc 41; entry 19052 explicitly reviews Arc 43, despite an Arc 48 mention. Exclude.
- 16829: entry 16836 explicitly implements Arc 43, even though its early context refers to Arc 47/48. Exclude.
- 21913: entry 21928 explicitly implements Arc 44, even though its early context refers to other arcs. Exclude.
- Root conversation 1 spans all projects/arcs. Its full 3,426 entries must not be attributed to an Arc simply because root owns the child conversations.

The parent compared the frozen core-role mapping after discovery: all five dedicated core roles agree with the previously supplied role scope (Arc 47: one developer, two independent reviewers; Arc 48: one developer, one independent reviewer). The parent also confirmed root 1 is mixed. The remaining five fixture participants are source-attested, not separately checked against a predeclared oracle. Scan coverage does not prove perfect semantic recall: indirect references, mandates phrased without target identifiers, missing/truncated payloads, future target names and role transitions may require more work. This is a bounded recovery on two arcs and one snapshot, not evidence that every arbitrary arc can be fully resolved.

## Consequence for one audit request

An audit can begin from the supplied snapshot and target identifier alone. A first step can enumerate candidates with existing SDK APIs, resolve authentic mandates and relevant handoffs locally, explicitly label ambiguous/mixed context, then feed the discovered conversation allowlist into the existing producer. Keep that discovered scope inspectable as output, not something the user must prepare. Do not silently substitute keyword matches or catalog ownership for source role evidence; do not treat all coordinator data as target-specific. The current CLI alone cannot execute this discovery step. A stable first-class resolver remains unimplemented; no new product code was changed by this experiment.
