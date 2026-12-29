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
- Actual path: `.agent-tools/node_modules/.bin/arc-loop` (this checkout) → `--version` `0.41.1`. `command -v arc-loop` is empty and `npm ls -g --depth=0` has no arc-loop (nothing global). No previous project CLI existed; shared cache keeps `cli-backups/` (restore command printed on replacement) and `preserved/` copies, and `restore` lists/restores them.
- `scripts/arc-loop.mjs` is a thin entrypoint importing `main` from `modules/toolchain/index.mjs` (no product logic in `scripts/`). `modules/toolchain` is a thin project adapter over the shared helper; it contains no tag resolution, archive build, installer or identity algorithm of its own:
  - verifies the current directory's Git top-level equals this project root and always passes this project's absolute root to the shared helper; `run` changes to that root before executing the CLI, so checked project and CLI cwd are the same;
  - `check` / `latest` / `update` / `restore` delegate to the shared helper;
  - new work (`npm run arc-loop -- <args>`): shared `check`; on any non-zero status (3 stale / 4 absent / 5 identity mismatch / 6 install running / 1 error) it fails closed with no CLI output and, for 3/4/5, instructs `npm run arc-loop -- update` between works; it never replaces the CLI silently inside a call. `update` is the explicit between-works action calling shared `install`; when current, new work calls shared `run <root> --require-latest -- <args>`;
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
| Final clean checkout (temp clone `da6cc70`, temp cache copy, final shared helper projects-home `9feaccf` sha256 `96e894b5...` via `ARC_LOOP_CLI_SCRIPT/HOME`): absent flow | `check` exit 4 absent; default `--version` also exits 4 with no CLI output and prints the `npm run arc-loop -- update` instruction (no silent install); explicit `update` installs `0.41.1` with `sourceSha256 c5dfd3d3...` and `treeSha256 52969b29...`; `.bin/arc-loop -> ../arc-loop/dist/composition/arc-loop.js`, nested `arc-loop/node_modules/.bin/semver -> ../semver/bin/semver.js`, zero absolute symlinks in `.agent-tools`; `check` exit 0; `--version` stdout `0.41.1` |
| Same final clean checkout tools via wrapper | 9 active tools; 4 real calls returned results (below); `arc show arc-000015` worked |
| Same final clean checkout: assigned run and wrong instrument | real arc-000015 assignment → `0.41.1` exit 0; wrong sha `aaa...` → exit 5, no CLI output, `identity-mismatch` |
| Same final clean checkout stale probe (preserved 0.32.0 placed in clone `.agent-tools`) | `check` exit 3; default run fails closed exit 3 with no CLI output and update instruction; explicit `update` installs 0.41.1 (backup+restore command printed); `check` 0 |
| Same final clean checkout tampered build (append comment to dist, same version string) | `check` exit 5 (`installed build ac41d1cf... != archive v0.41.1 c5dfd3d3...`); default run fails closed exit 5 with no CLI output; explicit `update` backs up the build, reinstalls verified archive build (`c5dfd3d3...`/`52969b29...`); `check` 0 |
| Same final clean checkout cwd probes | from subdirectory `docs/` → exit 0 (same project root); from non-project cwd → exit 1 `OUTSIDE_PROJECT` |
| Same final clean checkout tests/setup | `npm ci --ignore-scripts`; plain `npm install --no-save <producer tgz>` is a no-op for this optional peer under npm 12.2.3 (found defect); `npm install --no-save --save-peer --ignore-scripts <producer tgz>` installs 0.3.3 without changing `package.json`; `npm test` → 105 tests, 104 pass / 0 fail / 1 skip; `npm pack --dry-run` 16 entries; README and AGENTS updated with this command |
| Defects found and fixed during verification and review | Shared helper was found to (a) leave `.bin` symlinks pointing to the removed staging directory after merge-install (breaking fresh installs/repairs), (b) leak `run --require-latest` diagnostics to stdout, (c) compute installed identity by importing the checked tree, (d) leave absolute nested bundled `node_modules/.bin` links on fresh install, and (e) not verify package tree/bin target in the committed helper. Reported to `arc-harness-high`; fixed and pushed through projects-home `a849727`, `b980e5f`, `d7436be`, `9feaccf` (own-manifest `sourceSha256` + package `treeSha256` + `.bin` target, relative top-level and nested bin links, verified restore, stderr diagnostics, lock/owned manifest). The wrapper was also changed after independent review to fail closed on stale/absent/mismatch instead of auto-installing mid-call (commit `4dabbf3`). The final clean-checkout pass above ran on `9feaccf`. The earlier project-local identity helper was removed from this repo in favour of the shared one. |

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

- "Always latest stable" is a development-harness rule: agents must start new work through `npm run arc-loop -- check` / `npm run arc-loop -- <args>`. Calling `.agent-tools/node_modules/.bin/arc-loop` directly bypasses the remote freshness check. The check needs network for the latest tag (`ls-remote`); offline it fails closed (or `check --no-network` checks only the local installation and does not prove freshness). The default run refuses a stale/absent/mismatched CLI and never silently replaces it; the between-works `update` action is explicit.
- Between-work updates replace the project-local CLI (shared helper backs up the old build). An already assigned run must use `assigned <assignment.json>` with the exact `instrument.sourceSha256`; if the installed build differs, the command fails closed and the recorded build must be restored via the shared `restore` command (or the preserved copy) before continuing. It cannot automatically know that a work is mid-run.
- The project wrapper deliberately delegates all tag/archive/identity/install logic to the lead-owned shared helper; it anchors cwd and refuses a missing helper instead of carrying a fallback installer.
- Shared-helper identity covers the installed `arc-loop` package tree (`package.json`, `dist/**`, nested bundled `node_modules`) against the tag archive, but sibling dependencies installed beside it in `.agent-tools/node_modules` (`incur`, `effect`, `zod`, `@scalar`, ...) are not covered by that digest; this is a helper-level limit confirmed by the reviewer and not a claim of this project's check.
- `assigned`/`run --assigned` compare the installed build `sourceSha256` with the assignment instrument and use tree/bin verification when a cached release record for that version exists; without such a record the tree reference is unavailable.
- Verification is bounded to this checkout, the synthetic/control inputs listed above and the recorded calls; it does not claim general product transfer, human benefit, npm publication or deployment.

## 8. Independent review and disposition

Independent read-only reviewer `arc-current-review-high` reviewed candidate `VanDalkvist/arc-loop-audit@fd0b07747e83a7dca45850d8893ba0262ac599d6`; report archived in [`independent-review.md`](independent-review.md) (sanitized summary; original reply in the authorized session).

- PASS: latest stable tag vs main HEAD and project-local install via shared helper; AGENTS/README rule and thin wrapper (cwd anchoring, assigned identity check, no `--pinned`, no runtime network/dependency); project harness tools/styles and real calls; verified audit-path evidence (`npm test` 104/0/1, `npm pack` 16 allowlisted files, historical pins untouched); process order and preservation of concurrent commits. The reviewer did not re-run the full clean-consumer smoke itself (bounded unknown for that sub-check, evidence recorded here from the author's run) and did not check npm registry publication (unknown; nothing in the repo indicates publication).
- Negatives found and disposition:
  1. The shared helper was uncommitted during review and its intermediate state caused a transient `check` exit 5 on the reference install; the committed helper then `d7436be` lacked tree/bin-target checks. Resolved: helper finalized and pushed as projects-home `9feaccf` (sha256 `96e894b5...`: `sourceSha256` + `treeSha256` + `.bin` target + verified restore); final clean-checkout pass above ran on it.
  2. Wrapper default auto-installed the CLI on stale/absent/mismatch, so a mid-assigned-run call without `assigned` could switch tools. Resolved: default now fails closed with the explicit between-works `update` instruction (`4dabbf3`, 9 wrapper tests, clean-checkout probe).
  3. Fresh install under an intermediate helper left an absolute dangling nested `arc-loop/node_modules/.bin/semver` link. Resolved in `9feaccf` (relative nested links; final clean checkout has zero absolute links in `.agent-tools`).
  4. Helper `assigned` earlier checked only `sourceSha256`; `9feaccf` adds tree identity and verified launch, while the wrapper still delegates to `shared run --assigned` which checks assignment `instrument.sourceSha256` (and tree when a release record exists).
- Residual limit accepted and documented in §7: the guarantee depends on using the wrapper/check rule; a direct binary call or a mid-run non-`assigned` call that ignores the fail-closed message cannot be prevented by this project alone.

Bounded re-review of the fixes on candidate `VanDalkvist/arc-loop-audit@9fd63a56fb5fe8f74b77ea5dde87e197bc57642a` (read-only, temp clone/cache): all four negatives closed — **PASS** for the committed/final helper `9feaccf` (no uncommitted state, check 0 with sourceSha256/treeSha256, tree/bin tamper gives exit 5), **PASS** for fail-closed default with empty stdout and explicit between-works `update` (tamper 5, stale 3, no silent replacement), **PASS** for relative nested `arc-loop/node_modules/.bin/semver` and zero absolute links, **PASS** for package tree/bin coverage and verified launch/restore; **no regressions** (tests 105/104/0/1, tools 9 active, `--version` 0.41.1, remote readback `9fd63a5`). Reviewer residual limits: sibling dependencies outside the helper digest (recorded in §7), discipline/direct-binary and offline-check limits, `assigned` tree reference only when a cached release record exists, reviewer did not re-run the full clean-consumer smoke (bounded unknown). The helper's `restore --list` empty-backups exit was fixed upstream in projects-home `4e8eeb9` (not part of this project's candidate).
