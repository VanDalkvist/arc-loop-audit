# Input contract for `arc-loop-semantic-progress`

The skill reads an **already completed** deterministic Arc Loop audit plus allowed primary artifacts. It collects and recalculates nothing. Input consists of the manifest and its listed sources. By default paths are relative to the manifest directory. If the manifest includes optional `sourceRoot`, `sources[].path` is relative to the specified pinned checkout (another repository) and is quoted as written in the report.

## Manifest

`schema`: `"arc-loop-semantic-progress.input"`  
`schemaVersion`: `1`  
Optional `sourceRoot` (for input from another checkout, without copying):

```json
"sourceRoot": {
  "kind": "git-checkout",
  "repository": "VanDalkvist/arc-loop",
  "revision": "68211443aa8c162be7143e63bdedf9f4c06ed3e9",
  "path": "local checkout path is supplied by the caller at read time; never stored in Git"
}
```

Then `sources[].path` paths are relative to that checkout root (e.g. `.arc-loop/arcs/arc-000041/arc.json`); the reader opens only them and the manifest. Without `sourceRoot`, paths are relative to the manifest directory (as in `examples/` and `probes/`).

```json
{
  "schema": "arc-loop-semantic-progress.input",
  "schemaVersion": 1,
  "bundleId": "synthetic-orbit-notes",
  "promise": {
    "ownerJob": "After an approved edit, the next editor finds and applies the agreed checklist and the reviewer records a decision.",
    "statement": "The owner's promise in their own words: what should become possible for the recipient.",
    "recipient": "next editor; reviewer; owner",
    "criteria": [
      { "id": "G-1", "text": "The exact address of the approved edit is published before handover.", "revision": "v2" }
    ],
    "source": "artifacts/promise.md#promise"
  },
  "comparableArcs": {
    "boundary": "Only tracks T1→T2→T3 of the same product are comparable in execution order; unrelated tracks and other products are excluded.",
    "order": [
      { "label": "T1", "title": "First pass", "goal": "brief description of what this track did", "included": true, "boundaryNote": "same task/product" }
    ],
    "excluded": [
      { "label": "X0", "reason": "environment setup, not a product transition" }
    ]
  },
  "deterministicAudit": {
    "status": "completed",
    "tool": "Fixture Audit",
    "version": "1.2.0",
    "revision": "fixture-1",
    "completedAt": "2026-01-01",
    "scope": "which tracks/threads are included and excluded",
    "coverage": "what is covered and missing (e.g. first-window only)",
    "results": [
      {
        "id": "M-1",
        "definition": "what exactly was measured and how",
        "unit": "count | ratio | ms | ...",
        "scope": "granularity and denominator",
        "value": 12,
        "valuesByArc": { "T1": "0/2", "T2": "2/2" },
        "origin": "fresh-measured",
        "address": "artifacts/audit-summary.json#/results/0",
        "limits": "what the number does not say"
      }
    ],
    "negativeCases": [
      { "id": "N-1", "what": "observed negative case", "address": "artifacts/notes.md#negative" }
    ],
    "knownLimits": ["..."]
  },
  "sources": [
    {
      "path": "artifacts/promise.md",
      "kind": "promise",
      "origin": "authoritative-text",
      "role": "promise and criteria"
    },
    {
      "path": "artifacts/audit-summary.json",
      "kind": "deterministic-audit",
      "origin": "fresh-measured",
      "role": "completed deterministic audit"
    }
  ]
}
```

### Required fields

| Field | Meaning |
|---|---|
| `promise` | Owner's promise, Job, recipient, criteria with revisions. Basis for deriving independent capabilities; the reader refines their detail from arc goals and allowed evidence. Not ready-made rows or a quota. |
| `comparableArcs.boundary` | Textual boundary: why these trajectories are comparable and what is outside the comparison. |
| `comparableArcs.order[]` | Matrix columns in execution order; `label` names the column in the input, `goal` specifies what is promised to the recipient on this trajectory. |
| `deterministicAudit.status` | Must be `completed`. Otherwise the input does not count as a completed audit. |
| `deterministicAudit.results[]` | Facts with definition, unit, scope, value (`value` and/or `valuesByArc`), origin (`fresh-measured`/`inherited`/`derived`/`unknown`), address and limits. |
| `sources[]` | The only file allowlist; every path is relative (to the manifest directory or `sourceRoot`), with no `..`, absolute paths or URLs. |

### Fact origin

- `fresh-measured` — measured in this completed audit or directly recorded in a primary artifact at the address.
- `inherited` (text synonyms: `carried-forward`, `prior audit`, `historical`) — taken from a past audit/assessment/decision and not recalculated.
- `derived` — calculated from other facts (identify them if supplied by the source).
- `unknown` — not established.

If origin is unspecified, the reader may not treat a fact as fresh.

### What belongs in primary artifacts

The preparer passes the existing artifacts and boundaries, and the reader independently determines granularity, semantic groups and concrete names of actors/domain objects according to the skill. Do not substitute an adjacent fact or a tool name for a capability's exact condition; account for negatives before corrections. Additional fields, predefined capabilities, owner-supplied event-by-event annotations, and expected answers are not required.

Artifacts are ordinary text/JSON files (summary of the completed audit, track records, reviews, receipt/acknowledgment records, cost notes, independent reader report). Prefer explicit `origin` for facts inside them. Report addresses are paths from `sources` (or `manifest.json` for the manifest itself, e.g. `manifest.json#/deterministicAudit/results/0`) plus a locator: JSON pointer (`#/results/2`), section heading (`#negative`), record ID or line.

### Forbidden input

- raw sessions/transcripts, private reasoning/system messages, personal paths, secrets, database dumps;
- SQLite or any databases, network links, live projects;
- mandatory IDs of particular Arcs, hardcoded expected answers.

Input for examples and probes is synthetic. The skill needs no Pi, specific provider, chat or tools — only reading the allowed files.

## Access

The reader opens only the manifest and files listed in `sources`. If the directory contains other files (expected answers, scoring, other examples), the reader does not open them. If a listed file is missing or unreadable, that is `[U]`, not a reason to search elsewhere.

## Example

Worked input and analysis: `examples/orbit-notes/` (manifest, artifacts, `analysis.md`). It illustrates format and method; its rows and answers must not be transferred to another input.
