# Arc 15 · Independent review · 2026-12-29

Reviewer: `arc-current-review-high` (fresh read-only independent agent, did not modify files).
Candidate reviewed: `VanDalkvist/arc-loop-audit@fd0b07747e83a7dca45850d8893ba0262ac599d6` (descendant of the arc-000015 changes; the reviewer also rechecked the live checkout at `8138ba0` during review). This is a sanitized summary of the reviewer's report; the original reply remains in the authorized session.

## Verdicts

1. **Latest stable tag and project-local install — PASS (helper caveat).** `git ls-remote --tags` arc-loop: `v0.41.1 = 946bac9f505ee7c0d9f06c649d82a656cc9e19dd` (= `v0.41.1^{commit}`); arc-loop `origin/main` also carries `0.41.1` in `package.json` but is not a release and was not selected. Installed binary reports `0.41.1`; shared helper check exits 0 with `sourceSha256 c5dfd3d3...` and `treeSha256 52969b29...`; local archive sha256 `97f7a30d...` equals the release record; no global install; other projects' defaults untouched.
2. **AGENTS/README rule and thin adapter — PASS.** Rule documented; `scripts/arc-loop.mjs` (4 lines) delegates to `modules/toolchain/index.mjs`; no own installer/identity/tag resolution/network; `assertSameProject` enforces cwd belongs to this checkout; `assignmentInsideProject` confines assignment paths; `assigned` calls shared `run --assigned` (real arc-000015 assignment → `0.41.1`, exit 0; wrong sha → `identity-mismatch`, exit 5); no `--pinned` flag; wrapper toolchain module absent from package exports/files; import-boundary tests pass.
3. **Project harness tools and skills — PASS.** `arc-loop.tools.json`: 9 active = 4 requested ready tools (`experience-guide` 0.1.1 rev `363eabbad00a...`; `repeated-work-guide`, `harness-change-guide`, `harness-repetition-sensor` 0.2.1 rev `ad9d7c472058...`) + 5 inherited defaults; no third-party packages. Fresh `tools call experience-guide` returned candidate-lesson scope with matching revision; `tool-calls/*.json` are substantive full outputs. `.agents/skills/arc-loop/SKILL.md` sha256 `43989c53...` equals the installed CLI skill; `arc-loop-session-audit` and `arc-loop-semantic-progress` are Git symlinks that resolve to `skills/...` with `SKILL.md`.
4. **Audit path/artifacts — PASS for checked items; clean-consumer re-run unknown (bounded).** `npm test`: 105 tests, 104 pass, 0 fail, 1 skipped (historical clean-consumer pinned to v0.40.1); `npm pack --dry-run`: 16 allowlisted files, no tests/fixtures/private paths; historical pins unchanged (`modules/integration/consumer.test.mjs` still pins `0.40.1`; arc-000015 commits did not touch `docs/research/2026-12-28`, fixtures or `modules/integration`). The reviewer did not itself re-run the full clean-consumer smoke with host v0.41.1 + producer 0.3.3 or verify the producer tarball sha (recorded in `verification.md §6`); it also did not check an npm registry (nothing indicates publication).
5. **Process — PASS with factual corrections.** Plan/assignment committed before edits (`7380dd8`, 21:09:31) and first harness edit after (`073815e`, 21:16:29); merge commits preserved concurrent upstream work; no global install, deploy or publication evidence; foreign repositories untouched. The reviewer noted that remote `main` had advanced past the candidate (one concurrent provenance file) — still an ancestor, not a rewrite — and that arc-000015 observation was still in progress at review time.

## Strongest counterexample and negatives reported

- **Reliance on unpublished helper state:** during review `tools/setup/arc-loop-cli.sh` in projects-home was modified and uncommitted; an intermediate working state produced `check` exit 5 on the reference install (`tree sha256 9e27b68a... != archive 52969b29...`), then exited 0 again after a further edit. The committed `d7436be` also lacked treeSha/bin-target checks, so `assigned` then checked only `sourceSha256`; a fresh install under that intermediate helper left a dangling absolute nested `arc-loop/node_modules/.bin/semver` symlink.
- **In-project counterexample:** the wrapper default auto-updated the CLI on any of 3/4/5, so a mid-assigned-run call that did not use `assigned` could silently switch the instrument; the "only between works" rule relied on agent discipline.

## Disposition after review (candidate follow-up)

- Shared helper finalized/committed/pushed in projects-home `9feaccf` (sha256 `96e894b5979efced67df1781b92ec000e0e8eb3ec3d2ad92e4cf3e6bcec6d804`): tree identity + `.bin` target checks, relative top-level and nested `.bin` links, verified restore, launch via verified dist entry; `assigned` adds tree verification. Final clean-checkout probe ran on this helper: absent/stale/tamper all fail closed with no CLI output; explicit `update` installs/repairs; zero absolute symlinks; all 4 tools and tests pass (see `verification.md §4`).
- Project wrapper changed in `4dabbf3`: default fails closed on 3/4/5 with the explicit between-works `npm run arc-loop -- update` instruction and never silently replaces the CLI; tests updated (9 pass).
- Residual accepted limit: a direct binary call or ignoring the fail-closed message cannot be prevented by the project alone; documented in `verification.md §7`.

## Bounded re-review of fixes (candidate `9fd63a56fb5fe8f74b77ea5dde87e197bc57642a`)

The same independent reviewer rechecked the fixes read-only with a temp clone and separate cache:

| Negative | Status | Verification |
|---|---|---|
| Uncommitted helper / transient tree mismatch | **PASS closed** | projects-home `9feaccf` committed and pushed, clean; `check` for arc-loop-audit, arc-loop, pi-durable-audit exits 0 with sourceSha256/treeSha256; helper sha256 `96e894b5...` matches origin. |
| Auto-switch of CLI mid-call | **PASS closed** | Tampered install → default `--version` exits 5 with empty stdout and no file change; stale preserved 0.32.0 → exit 3, empty stdout, same instruction; explicit `update` installs/repairs 0.41.1, `check` 0. |
| Dangling absolute nested `.bin/semver` | **PASS closed** | Fresh install under `9feaccf`: `arc-loop/node_modules/.bin/semver -> ../semver/bin/semver.js`; no absolute links to stage. |
| Package tree/bin coverage | **PASS for package** | Editing packaged dist or semver inside the package, or retargeting `.bin/arc-loop`, gives check/run exit 5; `run` launches verified `dist/composition/arc-loop.js` via node; restore validates snapshots before copying. |
| Regressions | **none** | `4dabbf3` touches only AGENTS/README/toolchain; `npm test` 105/104/0/1; tools list 9 active; `--version` 0.41.1; remote `ls-remote` = `9fd63a5`. |

Residual limits acknowledged by the reviewer: sibling dependencies (`incur`, `effect`, `zod`, `@scalar`, ...) beside `arc-loop` in `.agent-tools/node_modules` are outside the helper's package digest; the "always" rule depends on wrapper/check discipline and network for freshness; `assigned` tree reference requires a cached release record for that version; the reviewer did not re-run the full clean-consumer smoke (bounded unknown). The helper's `restore --list` empty-backups exit was fixed upstream in projects-home `4e8eeb9`.
