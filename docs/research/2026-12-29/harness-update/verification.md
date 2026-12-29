# Arc 15 · Latest stable Arc Loop CLI, freshness/identity checks, project tools and audit artifacts · 2026-12-29

Scope: project-local development harness of `VanDalkvist/arc-loop-audit` (this checkout only). Not a product-behaviour change to the audit runtime, sensor, report, semantics or semantic-result modules, and no change to historical acceptance archives, fixtures, producer packages or other repositories.

## 1. Starting state and sync

- Local checkout before work: `b0ac4ce` on `main`, 83 commits behind `origin/main`, clean worktree, no `.agent-tools/` and no previously installed project Arc Loop CLI. No WIP or local settings were lost (worktree clean; `node_modules/pi-durable-audit` 0.3.3 already present for tests).
- `git fetch --tags origin` then `git merge --ff-only origin/main` moved to `722177bb6ed2e52cad0902e4093e6c2950a5958d` before any decision or edit. Fresh upstream materials included the unified `skills/arc-loop-session-audit`, updated `skills/arc-loop-semantic-progress`, `modules/semantic-result`, package allowlist updates and new `docs/research/2026-12-29` records.
- Other agent work arrived concurrently on `origin/main` during this task (semantic result schemas/domain map, independent reviews, Arc48 candidate review). It was preserved with merge commits (`8b9a10b`, `c9d3b78`), never rebased, overwritten or reverted; upstream commits are unchanged.

## 2. Latest stable tag versus main HEAD

- Shared resolver (lead-owned `~/Projects/tools/setup/arc-loop-cli.sh latest`, projects-home commit `a849727`, cache `~/Projects/.arc-loop-cli`):
  - latest stable tag `v0.41.1`, tag object = peeled commit = `946bac9f505ee7c0d9f06c649d82a656cc9e19dd`;
  - release record `releases/v0.41.1.json`: version `0.41.1`, archive `archives/arc-loop-v0.41.1.tgz`, sha256 `97f7a30da82456d0ffe7d2abb05954ac3038c3bfc7c590eb15a0304727f164d7`, build `sourceSha256` `c5dfd3d301f9e716e4c7db33b4af8bc98da15eb39fa959930ac4913ffd5f68b3`.
- `VanDalkvist/arc-loop` `origin/main` was `41e035d` (later `96645d5`/`f73ec0c` from its own harness work); `package.json` on main still says `0.41.1`. main HEAD is not a release and is never selected as the version.
- The installed build is compared to the tag archive by `identifyInstrument()`'s `sourceSha256` manifest (`package.json` + `dist/**` production files + `dist/dependency-input.json`), so a same-version main-HEAD or tampered build fails with exit 5.

## 3. Project-local install and thin wrapper

- Install is owned by the shared helper only: `bash ~/Projects/tools/setup/arc-loop-cli.sh install <project>` (no second installer, no global install, no changes to other projects/defaults). The project keeps its own gitignored `.agent-tools/` and a local copy of the verified archive in `.agent-tools/vendor/`.
- Actual path: `/Users/vanya/Projects/arc-loop-audit/.agent-tools/node_modules/.bin/arc-loop` → `--version` `0.41.1`. `command -v arc-loop` is empty and `npm ls -g --depth=0` has no arc-loop (nothing global). No previous project CLI existed; shared cache keeps `cli-backups/` (restore command printed on replacement) and `preserved/` copies, and `restore` lists/restores them.
- `scripts/arc-loop.mjs` is a thin entrypoint importing `main` from `modules/toolchain/index.mjs` (no product logic in `scripts/`). `modules/toolchain` is a thin project adapter over the shared helper; it contains no tag resolution, archive build, installer or identity algorithm of its own:
  - verifies the current directory's Git top-level equals this project root and always passes this project's absolute root to the shared helper; `run` changes to that root before executing the CLI, so checked project and CLI cwd are the same;
  - `check` / `latest` / `update` / `restore` delegate to the shared helper;
  - new work (`npm run arc-loop -- <args>`): shared `check`; on 3 (stale) / 4 (absent) / 5 (identity mismatch) calls shared `install` between works, then shared `run <root> --require-latest -- <args>`; any other failure fails closed without running the CLI;
  - `npm run arc-loop -- assigned <assignment.json> -- <args>` requires the assignment path inside the project and calls shared `run <root> --assigned <file> -- <args>`, which compares installed build `sourceSha256` with `assignment.instrument.sourceSha256` without network and refuses any other build. There is no `--pinned` bypass flag.
- `package.json` gained only dev scripts `arc-loop` and the toolchain test glob; version stays `0.5.4`, runtime exports/files/dependencies unchanged.
- Tests: `node --test modules/toolchain/*.test.mjs` → 9 pass / 0 fail; full `npm test` → 105 tests, 104 pass, 0 fail, 1 skipped (the historical clean-consumer test needs reviewed v0.40.1 and producer tarballs).

## 4. Real behavior checks (after plan `arc-000015`, revision `722177bb`)

| Probe | Result |
|---|---|
| `npm run arc-loop -- check` | exit 0: `current: 0.41.1 == latest stable v0.41.1 (946bac9f...), build sourceSha256=c5dfd3d3...` |
| `npm run arc-loop -- check --no-network` | exit 0 local only: `installed: 0.41.1 (offline, latest not checked)` (not a freshness check) |
| `npm run arc-loop -- --version` | exit 0, `0.41.1` |
| `npm run arc-loop -- update` | exit 0: `already at latest stable v0.41.1 (946bac9f...) with build sourceSha256=c5dfd3d3...` |
| `npm run arc-loop -- assigned .arc-loop/arcs/arc-000015/.../assignment.json -- --version` | exit 0, `0.41.1`; assignment instrument `c5dfd3d3...` matches installed build |
| Wrong instrument in assignment (temp file, sha `aaa...`) | exit 5, printed expected/actual sourceSha256 and restore hint, no CLI output (refused substitution) |
| Assignment path outside project (`../...`) | exit 1, `OUTSIDE_PROJECT` |
| cwd in another checkout (`~/Projects/pi-durable-audit`) | exit 1, `OUTSIDE_PROJECT` naming the actual Git top-level; no shared call |
| Missing shared helper (`ARC_LOOP_CLI_SCRIPT=/nonexistent`) | exit 1, explicit message, no fallback |
| Unreachable remote (`ARC_LOOP_REMOTE=https://invalid.invalid/...`) | exit 1 (`ls-remote failed`), no stale/source fallback |
| Final clean checkout (temp clone `48689ec`, temp cache copy, shared helper at projects-home `d7436be` via `ARC_LOOP_CLI_SCRIPT/HOME`): `check` | exit 4 absent; then default `--version` auto-installed `0.41.1` via shared helper into clone `.agent-tools` (relative `.bin/arc-loop -> ../arc-loop/dist/composition/arc-loop.js`) and printed `0.41.1`; next `check` exit 0 |
| Same final clean checkout tools via wrapper | 9 active tools; 4 real calls returned results (below); `arc show arc-000015` worked |
| Same final clean checkout: assigned run and wrong instrument | real arc-000015 assignment → `0.41.1` exit 0; wrong sha `aaa...` → exit 5, no CLI output, explicit expected/actual and restore hint |
| Same final clean checkout stale probe (preserved 0.32.0 placed in clone `.agent-tools`) | `check` exit 3; default run installed 0.41.1 via shared helper (backup+restore command printed), then ran `0.41.1`; `check` 0 |
| Same final clean checkout tampered build (append comment to dist, same version string) | `check` exit 5 (`installed build ac41d1cf... != archive v0.41.1 c5dfd3d3...`); default run called shared install, backed up the build, reinstalled verified archive build `c5dfd3d3...`, ran `0.41.1`; `check` 0 |
| Same final clean checkout cwd probes | from subdirectory `docs/` → exit 0 (same project root); from `/private/tmp` → exit 1 `OUTSIDE_PROJECT` |
| Same final clean checkout tests/setup | `npm ci --ignore-scripts`; plain `npm install --no-save <producer tgz>` is a no-op for this optional peer under npm 12.2.3 (found defect); `npm install --no-save --save-peer --ignore-scripts <producer tgz>` installs 0.3.3 without changing `package.json`; `npm test` → 104 pass / 0 fail / 1 skip; `npm pack --dry-run` 16 entries; README and AGENTS updated with this command |
| Defects found and fixed during verification | Shared helper was found to (a) leave `.bin` symlinks pointing to the removed staging directory after merge-install (breaking fresh installs/repairs), (b) leak `run --require-latest` diagnostics to stdout, (c) compute installed identity by importing the checked tree. Reported to `arc-harness-high`; fixed and pushed in projects-home `b980e5f`/`d7436be` (relative `.bin` links, own-manifest identity, stderr diagnostics, lock/owned manifest, restore). The final clean-checkout pass above ran on that fixed helper. The earlier project-local identity helper was removed from this repo in favour of the shared one. |

## 5. Project harness tools

`arc-loop.tools.json` was written by the native `arc-loop tools add` from the installed 0.41.1 distribution (9 active connections: 5 inherited distribution defaults + the 4 requested tools; no third-party packages).

| Tool | Package | Version | Revision (prefix) |
|---|---|---|---|
| `experience-guide` | `@arc-loop/experience-guide` | 0.1.1 | `363eabbad00a...` |
| `repeated-work-guide` | `@arc-loop/harness-improvement` | 0.2.1 | `ad9d7c472058...` |
| `harness-change-guide` | `@arc-loop/harness-improvement` | 0.2.1 | `ad9d7c472058...` |
| `harness-repetition-sensor` | `@arc-loop/harness-improvement` | 0.2.1 | `ad9d7c472058...` |

Inherited defaults: `isa-draft-guide`, `isa-draft-review` (0.1.0), `git-release-claim`, `git-release-observation`, `semver-change-guide` (0.2.2).

Real calls with safe synthetic payloads through `npm run arc-loop -- tools call <id> --payload '<json>' --json` (full outputs archived in `tool-calls/`):

- `experience-guide` (`moment: planning`): `scope=candidate-lessons-not-transfer-decision`, `total=1`, `matched=1`, candidate `lesson-000001`, matched by literal terms, 3 applicability questions.
- `harness-change-guide` (`protection.present=no`): `scope=guide-questions-not-decision`, mechanism `absence=consistent`, `late-delivery/unclear/false-warning=contradicted`, questions returned.
- `repeated-work-guide` (repeated CLI resolution, ready analog `tools/setup/arc-loop-cli.sh`): `use-ready=consistent`, `create-local/change-local/leave-alone=not-indicated`, `boundaryComplete=false` (product decision/exclusion not supplied), questions returned.
- `harness-repetition-sensor` (case with one supplied past case and `arc-000015`): `scope=comparison-input-not-judgement`, `compared={suppliedPast:1, arcRuns:1, total:2}`, relation `similar_symptom` with explicit unknown fields, no verdict.

Agent skill discovery: `.agents/skills/arc-loop/SKILL.md` was generated by `arc-loop skills add --no-global` and is byte-identical (sha256 `43989c53...`) to the installed CLI's `src/skills/arc-loop/SKILL.md`; `.agents/skills/arc-loop-session-audit` and `.agents/skills/arc-loop-semantic-progress` are Git symlinks to `skills/...` (Pi reads project `.pi/skills` and `.agents/skills` up to the Git root). Extra `.crush/` and `.goose/` copies generated by the CLI were removed.

## 6. Audit launch path and artifact build

- No network, Pi runtime or new dependency is added to `modules/project-tool`, `modules/report`, `modules/semantics`, `modules/semantic-result`, their tests or the offline pipeline; existing import-boundary tests pass (`report product modules have no Pi, SQLite, shell, fs, network or Arc Loop core imports`, `semantics ...`). The toolchain module is development-only and not in package `files`/`exports`.
- `npm pack --dry-run --json --ignore-scripts` → 16 files: `tools.json`, `modules/project-tool/index.mjs`, `modules/report/{frozen,index,metrics,render}.mjs`, `modules/semantics/{index,schema}.mjs`, `modules/semantic-result/{baseline.json,domain-map-v1.schema.json,domain-map.json,index.mjs,result-v1.schema.json,schema-v1.mjs}`, `package.json`, `README.md`; `modules/release` allowlist/privacy tests pass.
- Clean-consumer smoke with latest stable Arc Loop archive `v0.41.1` (sha256 `97f7a30d...`) and producer `0.3.3` (sha256 `2cf8eea45bc046f62d0bf1d6d6e7534d6504d86a8b3b30a4c210d1d78692a7ba`), package tarball built by `npm pack`: host `--version` `0.41.1`; `tools add @arc-loop/audit --tool audit-atif`; `tools list` active includes `audit-atif@0.5.4`; `prepare --all-tools` lists 6 tools incl. `audit-atif`; `tools call audit-atif` on synthetic `docs/research/2026-12-28/control-examples/atif/producer-narrow.atif.jsonl` returned `schema: arc-loop-audit.atif-sensor-result`, `status: ok`, `audit.status: ok`, 1 thread, metrics (e.g. `total:entries.assistant:2`, cost/pair metrics); `tools disable` set `audit-atif:disabled` and calling it exited 2. Historical reviewed host acceptance `v0.40.1` in `modules/integration/consumer.test.mjs` was not rewritten or substituted; the fresh host check is recorded here separately.
- Historical fixtures, frozen controls, producer tarball hashes and old `.arc-loop` records were not modified; upstream commits from other agents were merged unchanged and only this arc's new files were added.

## 7. Limits

- "Always latest stable" is a development-harness rule: agents must start new work through `npm run arc-loop -- ...` / `check`. Calling `.agent-tools/node_modules/.bin/arc-loop` directly bypasses the remote freshness check. The check needs network for the latest tag (`ls-remote`); offline it fails closed (or `check --no-network` checks only the local installation and does not prove freshness).
- Between-work updates replace the project-local CLI (shared helper backs up the old build). An already assigned run must use `assigned <assignment.json>` with the exact `instrument.sourceSha256`; if the installed build differs, the command fails closed and the recorded build must be restored via the shared `restore` command (or the preserved copy) before continuing. It cannot automatically know that a work is mid-run.
- The project wrapper deliberately delegates all tag/archive/identity/install logic to the lead-owned shared helper; it anchors cwd and refuses a missing helper instead of carrying a fallback installer.
- Verification is bounded to this checkout, the synthetic/control inputs listed above and the recorded calls; it does not claim general product transfer, human benefit, npm publication or deployment, and the independent review result is recorded separately in the arc records.
