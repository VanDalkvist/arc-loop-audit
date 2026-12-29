# Provenance of the metadata-only decision

29 December 2026 · Read-only examination of the owner-provided frozen Pi Roam session archive. Addresses denote conversation ID and native entry ID. No private utterances, prompts, reasoning, credentials, raw payloads or local paths are reproduced.

## What was requested and what agents decided

| Entry | Actor and scope | Observed decision |
|---|---|---|
| `1:2894`, `1:14850` | Owner, main conversation | Asked to trace deviations from the intended development flow, understand why the agent made different choices, and audit the behavior using session evidence. |
| `1:31474`, `1:31501` | Owner | Requested extracting session telemetry and metrics to improve audit; favored deterministic work conditional on preserving semantic meaning. |
| `31489:31496` | Main coordinator, research assignment | The earliest explicit metadata-only restriction found in this research slice: the assigned telemetry researcher should use an explicit metadata projection, excluding private reasoning, system prompts, secrets and unrelated chats. This is a bounded research assignment, not a general owner prohibition on accessing relevant semantic evidence. |
| `1:37376` | Owner | Asked for a separate public audit plugin with clear separation between artifact and agent-session audits and no leakage across boundaries. |
| `37647:37654` | Main coordinator, implementation assignment | Prohibited publishing sensitive information, raw session data and call contents. Publication restrictions and useful authorized local analysis are distinct concerns. |
| `37770:37785` | Main coordinator, reader assignment | Specified an output allowlist of types/numbers and no texts or paths. This extends the privacy constraint into a metadata-only representation for the session reader. |
| `37778:39418`, `37778:39419`, `37770:39656`, `37416:40958` | Arc Loop Audit lead (37647), implementation/reviewer handoffs | Encoded metadata-only records and a strict allowlist excluding textual/argument/result fields. |
| `44497:44746`, `44497:45028` | Arc Loop Audit lead to Pi Durable Audit lead | Carried the pre-existing metadata-only choice into the portable producer/consumer contract. |
| `1:45935` | Owner | Selected ATIF 2.0 as interchange standard; did not specify omission of semantic contents. |
| `44497:46041`, `46203:46218` | Main coordinator, ATIF and reader assignments | Required compatibility with the chosen metadata-only policy and an edge providing facts without content/arguments. Lead 44497 further specified the internal no-text/args/results allowlist in `46211:47719`, `46203:47754`. |
| `1:47703`, `44497:47782` | Independent reuse researcher, reported verified standard behavior | ATIF permits content; metadata-only is a project-specific producer allowlist and canary policy, not a requirement of the standard. |
| `1:54242`, `1:54349` | Owner question and coordinator explanation | Owner asked whether private data would be leaked. Coordinator explained that the failure was a local inter-plugin filter on absolute system-context section paths, not external transmission. |
| `1:55376` | Owner | Explicitly asked for an uncleaned local archive of the original session databases to provide to another audit agent. |

## Conclusion

The owner wanted **meaningful behavioral analysis with no unauthorized disclosure**. The first explicit metadata-only constraint found in the relevant research was introduced by the main coordinator; it was subsequently made a reader/producer contract and carried forward by the leads into ATIF. No explicit owner instruction demanding omission of all semantic session evidence was found in the inspected scope.

Privacy restrictions on the public repository, transferable outputs and sensitive fields are legitimate and must remain distinct from authorized, bounded, local reading of relevant task instructions, actual tool actions and results. The owner selected ATIF as a format, not a blanket content-suppression policy. ATIF itself did not force the project-specific metadata-only decision.

**Limit:** targeted search covered the main conversation, early audit researchers and the named lead, reader and review conversations for the original Arc Loop Audit and the Pi Durable Audit split. It establishes the earliest explicit restriction found in that scope, not the earliest possible statement anywhere outside it. No raw session archive or contents are included here.
