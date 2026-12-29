# Arc Loop Audit

A read-only consumer for Arc Loop and harness audits. Given an authorized offline session snapshot or a completed deterministic audit, an agent can explain what happened, what reached the recipient, what transferred or broke, and what the evidence does—and does not—support.

[**Roadmap**](ROADMAP.md) · [**Changelog**](CHANGELOG.md) · [**Consumer contract**](docs/contract.md)

Pi Durable reading, session analytics, and the portable [ATIF v2.0](https://atif.harborframework.com/spec/v2.0) schema/decoder belong to [pi-durable-audit](https://github.com/VanDalkvist/pi-durable-audit). This repository consumes metadata and renders audit evidence; it does not duplicate that reader or analytics engine. Its runtime package contains no embedded model, live collection, database access, or automatic local discovery.

## Use it

### Audit one Arc from an authorized frozen session

> Audit Arc N in the current project using the authorized frozen Pi Durable SQLite archive.

Use the Git-distributed [arc-loop-session-audit](skills/arc-loop-session-audit/SKILL.md) skill with its [native session reference](skills/arc-loop-session-audit/references/native-session.md). The agent resolves the project, Arc, revision and related conversations, applies native artifact/history and deterministic session tools, and reads only relevant addressed source events locally through the public SDK. The owner does not prepare a manifest, list thread IDs, or choose separate audit layers. Unresolved target/source or insufficient evidence is explicit.

The agent preserves negative observations separately from corrections, records actual use of Guide, Sensor, Gate, Tool and external commands (not just availability), and submits exact source-linked findings for independent review. The [semantic-result contract](modules/semantic-result/README.md) persists admitted JSON and generates a comparison without manually recoloring it. The [evidence binding Sensor](modules/project-tool/evidence-binding.mjs) checks the selected call/result identities and their observed order; it cannot establish semantic completeness or causality. Refer to the roadmap for work still open on main.

### Interpret an already completed deterministic audit

Use the portable [arc-loop-semantic-progress](skills/arc-loop-semantic-progress/) skill, with its [input contract](skills/arc-loop-semantic-progress/references/input-contract.md) and [synthetic example](skills/arc-loop-semantic-progress/examples/orbit-notes/). It reads the permitted artifacts and comparable-arc boundaries, yielding a product progress matrix, recipient outcomes, transfer/loss, manual compensation and one evidence-backed next decision. The [prepared historical six-arc input](docs/research/2026-12-29/semantic-progress-skill/real-audit-input/) preserves exact source pins; it is not a ready-made answer.

Both skills are distributed through Git, not packed with the runtime package. Use the full skill directory at an authorized checkout or exact Git revision in the agent host's supported skill discovery location.

## Development and installation

This is a private npm package built from the Git source/reviewed archives. Use the current accepted release for new installs, not historical rejected tags; see [Changelog](CHANGELOG.md) for precise release history. New development requires the latest stable Arc Loop Git tag (not branch main), resolved and installed by the existing workspace helper.

From the project checkout:

```sh
npm ci --ignore-scripts
# Install the reviewed producer package for the optional peer and tests.
npm install --no-save --save-peer --ignore-scripts /path/to/pi-durable-audit.tgz
npm run arc-loop -- update
npm run arc-loop -- check
npm test
```

The same helper runs native CLI commands with `npm run arc-loop -- <args>`; for an assigned historical Run keep its exact instrument via `npm run arc-loop -- assigned <assignment.json> -- <args>`. See [project instructions](AGENTS.md) for freshness, restoration and assigned-run boundaries.

For a separate clean consumer, install the reviewed current stable Arc Loop archive, producer archive and audit archive in that order. Build the latter from the chosen audit checkout with `npm pack --ignore-scripts`. Use the installed local CLI:

```sh
npm install --ignore-scripts /path/to/arc-loop-stable.tgz
npm install --ignore-scripts /path/to/pi-durable-audit.tgz
npm install --ignore-scripts /path/to/arc-loop-audit.tgz
./node_modules/.bin/arc-loop tools add @arc-loop/audit --tool audit-atif
./node_modules/.bin/arc-loop tools list --json
./node_modules/.bin/arc-loop tools call audit-atif --payload "$(jq -Rs '{atif: .}' path/to/session.atif.jsonl)" --json
```

The host also exposes MCP calls. For exact historical acceptance, the [recorded archive pins and reproduction sequence](CHANGELOG.md#reproduction-references) intentionally remain unchanged. The producer's pure schema/decoder route requires no Pi runtime peer.

## Public package surface

| Export | Purpose |
|---|---|
| `@arc-loop/audit/arc-loop-tools` | Project tool descriptor (`tools.json`). |
| `@arc-loop/audit/sensor` | Strict read-only `audit-atif` adapter over inline metadata-only ATIF. |
| `@arc-loop/audit/evidence-binding` | Evidence identity/order check for the prehandoff Sensor on main. |
| `@arc-loop/audit/report` | Compact comparison axes, detailed evidence and explicit overlays; paged composition is producer-owned. |
| `@arc-loop/audit/semantics` | Limited deterministic projection over explicitly supplied safe metadata. |
| `@arc-loop/audit/semantic-result` | Validate/persist admitted conclusions and generate comparison Markdown. The versioned JSON schemas are exposed under this subpath. |

The actual allowlist and dependencies are in [package.json](package.json). APIs, limits, compatibility and pure runtime boundaries are documented in the [consumer contract](docs/contract.md); source-linked research and [control examples](docs/research/2026-12-28/control-examples/) retain the verification details.

## Evidence and privacy boundaries

- Raw SQLite, transcripts, prompts, tool arguments/results, personal paths and secrets remain in the authorized source environment; only sanitized evidence and public metadata-only maps may leave it. Only synthetic inputs and public sources belong in this repository.
- Unknown, unsupported, unavailable, not-applicable and not-observed are distinct. Missing evidence is not zero or success; an active declaration is not tool use.
- Read-only Sensor/report modules do not access a database, network or live capture. The agent-side offline SDK reading and independent semantic interpretation are separate from these deterministic modules.
- Exact source addresses, preserved original negatives and independent review matter more than output quantity. There are no composite progress scores, causal or ROI claims without evidence, or automated claims of recipient benefit from a passing technical check alone.
