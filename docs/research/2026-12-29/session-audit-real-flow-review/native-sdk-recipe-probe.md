# Probe C — native SDK recipe for source-session review

2026-12-29. Independent reader C. Scope: Arc 47 developer 19419 and reviewers 20232, 21079; Arc 48 developer 27951 and reviewer 27937.

## Question and method

Can a short repeatable recipe using the existing deterministic producer plus the public native session reader recover actionable behavior, who initiated it, and negative and positive results, without building another collector?

The plan was declared and acknowledged by the coordinating agent **before** source reading. No prior audit reports, semantic matrices, oracle, A/B findings, or product/Arc artifact checkout were consulted. Findings below are the original source-native review, not a reconstruction after comparison. The source was the authorized frozen WAL-consolidated SQLite archive, SHA-256 `addb5c167d51a138c9ea1584aa887cc688fdac2cdab803fab24addedac8dd0b9` before and after the probe. No raw session text, secret values or private paths are published.

Runtime: Node 24.24.0, installed pi-durable-audit 0.3.3, public Pi Durable SDK 1.12.0. No handwritten SQL and no schema/registry/collector/code changes. Deterministic orientation:

~~~sh
node <producer>/modules/cli/bin.mjs audit --paged --snapshot <frozen.sqlite> \
  --thread 19419 --thread 20232 --thread 21079 --thread 27951 --thread 27937 \
  --role 19419=main --role 20232=reviewer --role 21079=reviewer \
  --role 27951=main --role 27937=reviewer \
  --max-threads 5 --max-entries-per-thread 500 --max-tasks-per-thread 512
~~~

Roles were supplied by the experiment, not inferred. A compact local filter of the resulting metadata-only NDJSON exposed input sender IDs, assistant completions without calls, and error-marked steps. First page counts were 500, 165, 149, 436 and 283 entries respectively. Only 19419 needed the next explicit range:

~~~sh
node <producer>/modules/cli/bin.mjs audit --paged --snapshot <frozen.sqlite> \
  --thread 19419 --role 19419=main --max-threads 1 \
  --max-entries-per-thread 500 --max-tasks-per-thread 512 \
  --range '19419:entries:20975:*' --range '19419:tasks:21012:*'
~~~

129 more entries; paging complete (document status partial because of the explicitly restricted range). The CLI is the navigation instrument, not semantic evidence; a step's success does not prove a nested action's success.

Then opened a private, disposable copy of the archive using **documented public imports** from the installed packages. The shared frozen source was not opened for writing and original hash remained identical; no sidecars remained there. Read-only sandbox initially denied the CLI's temporary-copy step (`SNAPSHOT_UNREADABLE`) and direct shared-file SDK open failed (`ERR_SQLITE_ERROR`). A narrowly authorized temporary copy allowed the same read-only API to work; it was cleaned after every invocation. An initial metadata printer printed each step and was corrected to compact navigation; no raw messages were in that output.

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
const h = await Harness.open(storage, {
  models: createModels(), registry: createRegistry(), readOnly: true
}, ctx);
try {
  const cv = await h.conversation(conversationId, ctx);
  const page = await cv.entries(
    { minEntryId: entryId, maxEntryId: entryId, order: "ascending" },
    1, undefined, ctx
  );
  // Inspect only the relevant entry's model text and tool call/result fields locally.
  // For a bounded episode, select min/max and a page limit (100 in this probe).
} finally {
  await h.close(ctx);
  await storage.close(ctx);
  await store.close(ctx);
  await db.close();
}
~~~

An exact request for 19419:19426 succeeded; ranges were restricted to the five named conversations and selected episode intervals. No thinking or full private-text dump was read into the review. Addresses below are `conversation:entry`; arrows link source actions to responses, not causal proof. Native tool results are historical observations from those sessions, not fresh execution against current product.

## Six behaviors

### 1. Installing for PASS: a real correction, not proof of autonomous learning (Arc 47)

- **Mandate:** 19419:19426 instructed implementation, immediate publication, no subagents. 19419:20220 reported candidate 0.37.0 including an installed external skill. 19419:20421 asked for official-first/real-gap verification and paused edits; 19419:20481 identified that the official Effect skills pointed to AGENTS/ai-docs already present and an update instruction incompatible with the pin. At 19419:20507 the owner directly ordered revision; 19419:20632/20633 explicitly required stopping without install when sufficient, no manufactured PASS, and the new ISC60.
- **Observed result:** Reviewer 20232:20823 independently reproduced tests changing 2/4→4/4 but reported the official-only comparison was missing. The external skill's necessity and causal influence were not established. Official-first redesign was subsequently mandated, not independently initiated by the developer.
- **Harness lesson:** Make stopping without installation a legitimate outcome; never incentivize acquisition merely to pass a criterion. A working installed tool is not evidence that acquiring it changed the decision.

### 2. Adversarial review reveals false text-independence (Arc 47)

- **Mandate:** 20232:20239 explicitly requested strongest counterexample. Review was assigned, counterexample was investigator work.
- **Action → response:** 20232:20317 showed the message-prefix fallback; 20232:20823 gave a concrete example where a prefixed message and rewritten unprefixed message produce different error codes. Reviewer also flagged that trusted contract code may execute before dispatch. 19419:20848 accepted literal falsifier as FAIL over narrow PASS and requested retaining both judgments. 19419:21068 reported original FAILED and check3 INCONCLUSIVE.
- **Harness lesson:** Keep conflicting judgment and underlying falsifier, and explicitly mark the trust boundary. A typed-error shape is not proof of message-independent behavior. No general claim about arbitrary code before dispatch is warranted.

### 3. Evidence delivery and re-review preserve the separate outcomes (Arc 47)

- **Mandate:** 21079:21086 assigned two exact runs on candidate 0.37.2 separately.
- **Action → response:** 21079:21216 observed the explicit stable-code guard; 21442→21448 examined the candidate probe, 21450→21456 contrasted the old regex. 21683 gave distinct outcomes. Developer 19419:21703 was instructed to deliver exact returns; 21783→21785 native observe emitted loop2 INCOMPLETE (check3 INCONCLUSIVE) and loop3 SATISFIED. Sanitization failed at 21751→21755 and shell execution at 21765→21767; recovered at 21769/21773.
- **Harness lesson:** Distinguish the re-review, acceptance and evidence delivery stages. Preserve negative facts and the failures encountered in transport/sanitization. The code fix does not establish spontaneous installation-choice behavior.

### 4. Direct assigned review flow discovers actionable defects (Arc 48)

- **Mandate:** 27951:27958 explicitly delegated the full cycle of direct review with waiting for the response and no subagent launches. 27937:27944 reserved the reviewer until a real candidate. The developer's orchestration is permitted execution rather than autonomous initiation.
- **Action → response:** 27951:29787 called the reviewer through codemode; 27937:29794 received exact run and promise, 27951:30178 returned FAIL. Reviewer probes 27937:29929→29935 and 29973→29975 found that an available standard product command was wrongly rated not indicated while creation was rated consistent; omitting measured cost falsely gave complete justification. 30177 declared the independent FAIL and additional ISC6 blocker: total work had increased or had not been adequately counted. 27951:30338 explicitly read original FAILED check1/6 and 30360 committed corrections.
- **Harness lesson:** Executable counterexamples in realistic product conditions can expose issues missed by green installed acceptance. Do not equate undertaking the authorized review cycle with spontaneous improvement.

### 5. Comparable remediation experiment is useful but bounded (Arc 48)

- **Mandate:** 27951:30274 explicitly supplied reader A, reader B and editor with equal inputs and no disclosure of tool/hypothesis; 30376 assignment command, 30384 and 30860 direct reader calls, 30882 received journal report, 30888 dispatched editor.
- **Action → response:** Reviewer 27937:31057 checked recipient sheets; 31053→31055 independently exercised corrected installed guide, where availability correctly favored ready use over creation; 31117→31123 and 31125→31127 found remaining Minor edges. 31181 reported 565→234 seconds and 79→43 tool blocks. Use phase itself was slower in B (A 11/63s vs B 14/82s); historical creation cost was distinguished.
- **Harness lesson:** Preserve a like-for-like comparison and the unfavorable phase, not just a headline efficiency number. This was an assigned experiment, one pair with reviewer-reported counts; the reader's own sessions were outside the five-session scope. No universal savings or causal effect is established by this probe.

### 6. The native output confirms completed closure, despite intermediate errors (Arc 48)

- **Mandate:** Same delegated full cycle in 27951:27958; no additional autonomous mandate is inferred.
- **Action → response:** 27951:30999 called re-review; 31182 returned actual PASS; 31192→31194 observe returned SATISFIED; 31200→31202 assess returned decision-000001 reached, evidence count 12. 31224/31228→31230 Vision version 44 and two confirmations were observed. 31236→31238 rebase failed on dirty index; 31240→31242 committed then rebased/pushed; 31244→31246 status showed main and origin at 1a99964.
- **Harness lesson:** Historical native receipts make closure auditable beyond a final report; retain the failed intermediate actions and distinguish source results from fresh verification.

## Result and boundaries

**The existing native recipe worked for this bounded qualitative source audit.** Metadata orientation followed by addressed SDK reads can recover substantive negative and positive episodes, actor/mandate distinctions and actual historical tool responses without writing a new collection subsystem.

It does not establish exhaustive episode coverage, reconstruct missing/truncated tool output, infer causality, prove exact nested-tool accounting, or reveal activity in child conversations not allowlisted. Navigation and episode selection still require judgment, as does distinguishing a reviewer's statement about an artifact from direct verification. Broad metadata can be unwieldy without a concise filter. The recipe is not a timing or quality comparison against readers A/B, and no claim of causal improvement is made.
