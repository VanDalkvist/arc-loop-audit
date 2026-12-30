# Arc Loop Audit

A read-only consumer for Arc Loop and harness audits. Given an authorized offline session snapshot, an agent can explain what happened, what reached the recipient, what transferred or broke, and what the evidence does—and does not—support.

[**Roadmap**](ROADMAP.md) · [**Changelog**](CHANGELOG.md) · [**Consumer contract**](docs/contract.md)

Pi Durable reading, session analytics, and the portable [ATIF v2.0](https://atif.harborframework.com/spec/v2.0) schema/decoder belong to [pi-durable-audit](https://github.com/VanDalkvist/pi-durable-audit). This repository consumes metadata and renders audit evidence; it does not duplicate that reader or analytics engine. Its runtime package contains no embedded model, live collection, database access, or automatic local discovery.

## Use it

### Audit one Arc from an authorized frozen session

> Audit Arc N in the current project using the authorized frozen Pi Durable SQLite archive.

Use the Git-distributed [arc-loop-session-audit](skills/arc-loop-session-audit/SKILL.md) skill with its [native session reference](skills/arc-loop-session-audit/references/native-session.md). The agent resolves the project, Arc, revision and related conversations, applies native artifact/history and deterministic session tools, and reads only relevant addressed source events locally through the public SDK. The owner does not prepare a manifest, list thread IDs, or choose separate audit layers. Unresolved target/source or insufficient evidence is explicit.

The agent preserves negative observations separately from corrections, records actual use of Guide, Sensor, Gate, Tool and external commands (not just availability), and submits exact source-linked findings for independent review. Before semantic grading it reconciles every material change (promise, criteria, Vision changes, original diff, interfaces and actual result) to the catalog: an exact existing criterion, a versioned independently verifiable capability with primary evidence, or a justified exclusion. The [semantic-result contract](modules/semantic-result/README.md) persists admitted JSON (`schemaVersion: 3`, requiring all current catalog rows, mandatory reconciliation, primary evidence for every ability, and `missingFact`/`continuation` for `unknown`), stores discovered capabilities in the versioned registry with a version boundary and earlier-arc applicability, and generates one comparison without manually recoloring it; the report states catalog coverage, change reconciliation, new-capability applicability, historical deltas and hidden Pi transport accounting, separates source evidence scope (`evidenceScope`), selects the current complete v3 source among multiple results for one Arc, and keeps historical v1/v2 results read-only. Public-Git audits can be published without reopening closed sessions. The active audit path contains no synthetic control corpus, answer keys, mutation fixtures or synthetic test gate; `npm test` verifies real saved artifacts and static package/report invariants. The [evidence binding Sensor](modules/project-tool/evidence-binding.mjs) checks the selected call/result identities and their observed order; it cannot establish semantic completeness or causality.

Current v3 results require exact single-entry session locators (ranges are rejected) and a complete, honestly scoped tool inventory; the generated comparison keeps mandatory catalog questions in its stage sections and reports exact named-tool observations separately with explicit states. The skill is distributed through Git, not packed with the runtime package. Use its full directory at an authorized checkout or exact Git revision in the agent host’s supported skill discovery location.

## Development and installation

This is a private npm package built from the Git source/reviewed archives. Development on main is `0.12.0`; the last structurally verified compact-map and native-registration release is `0.6.3`, historical tags remain reproducibility references. The premature v0.6.2 checkpoint is never used. For new audits use the accepted Git release 0.6.3, with the latest stable producer release exposing `indexToolPairs` (0.4.0 at this release). Historical tags are reproducibility references. See [Changelog](CHANGELOG.md) for release history. New development requires the latest stable Arc Loop Git tag (not branch main), resolved and installed by the existing workspace helper.

From the project checkout:

```sh
npm ci --ignore-scripts
# Install the reviewed producer package for the optional peer and real-evidence verification.
npm install --no-save --save-peer --ignore-scripts /path/to/pi-durable-audit.tgz
npm run arc-loop -- update
npm run arc-loop -- check
# `npm test` runs scripts/verify-real-evidence.mjs directly on real saved artifacts
# plus static package/report checks; it contains no synthetic fixtures or mutations.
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
| `@arc-loop/audit/semantic-result` | Validate/persist admitted conclusions, mandatory reconciliation, versioned new capabilities, generate comparison Markdown and report deterministic integrity. The versioned JSON schemas are exposed under this subpath. |
| `@arc-loop/audit/reconciliation` | Pure change-reconciliation, capability-definition and inventory/canonical digest shapes; no IO, DB, network or LLM. |

The actual allowlist and dependencies are in [package.json](package.json). APIs, limits, compatibility and pure runtime boundaries are documented in the [consumer contract](docs/contract.md); source-linked research retains historical evidence, while active verification runs on real saved artifacts through `scripts/verify-real-evidence.mjs`.

Development-only audit route helpers (not in the runtime package): `npm run audit:discover -- --snapshot <frozen-store.sqlite> --sdk-modules <node_modules> --arc <N> --out <private-json>` (safe conversation candidates, no raw output), `npm run audit:atif -- --snapshot <frozen-store.sqlite> --producer <pi-durable-audit-checkout> --out-dir <private-dir> --thread <id:role> ...` (bounded ATIF pages and composed audit), and `npm run audit:inventory -- --repo <arc-loop-checkout> --repository VanDalkvist/arc-loop --arc <N> --revision <sha> [--base <sha>|--commits <sha,...>] --out <private-json>` (safe change inventory from native records, Vision diff, Git diff and new interfaces).

## Evidence and privacy boundaries

- Raw SQLite, transcripts, prompts, tool arguments/results, personal paths and secrets remain in the authorized source environment; only sanitized evidence and public metadata-only maps may leave it. Active audit code, instructions, tests and package carry no synthetic control fixtures, answer keys, constructed traps or mutations; only public sources and reviewed safe derived artifacts belong in Git, while authorized real session sources remain outside it.
- Unknown, unsupported, unavailable, not-applicable and not-observed are distinct. Missing evidence is not zero or success; an active declaration is not tool use.
- Read-only Sensor/report modules do not access a database, network or live capture. The agent-side offline SDK reading and independent semantic interpretation are separate from these deterministic modules.
- Exact source addresses, preserved original negatives and independent review matter more than output quantity. There are no composite progress scores, causal or ROI claims without evidence, or automated claims of recipient benefit from a passing technical check alone.
