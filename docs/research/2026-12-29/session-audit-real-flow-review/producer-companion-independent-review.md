# Arc14 producer companion: independent review

**Verdict: PASS, bounded producer companion scope.** Native assignment: consumer Arc14 / loop 3 / turn 1 / run 3. No integrated audit claim, product/skill edits, native record edits or release/activation. No private source opened.

## Exact source

Producer base `13df9f48eb31a0fbb26410f3d43959eb5e69e752`; candidate `64931473ac733d4f66245da252113c8db22b8807`; companion intermediate `dfcdd69b1e9b08d6b02cd0a0fab3996e4d5c5464`. Author's evidence [pinned note](https://github.com/VanDalkvist/pi-durable-audit/blob/409e559c9fb75fec6227b11b196f015965a6fe8b/docs/research/2026-12-29/arc14-producer-companion.md). Reviewed canonical workspace and project instructions already loaded for this research, then refreshed candidate diff and changed files. Local clean author-equivalent checkout commit `6e284a956b795555185e2b057792541f33f7ef5d` has shared exact base; all eight changed file blob SHAs plus package and lock SHA individually matched remote candidate via GitHub contents API and local Git tree. The local commit identity differs; the changed source bytes are identical.

## Changed scope

- `modules/reader/src/projection.mjs`: `projectSystemFields` no longer validates discarded section-key spellings. Plain-object shape guard, 64 cap, malformed tool metadata guards remain. Only numeric sectionCount is emitted, so malformed spelling cannot make a precise count partial. Unit regression and actual synthetic snapshot test cover empty/control/surrogate/overlong keys and hidden values, numeric count 4, explicit complete status, no leaked values; cap and invalid shape cases remain.
- `modules/contract/encode.mjs`: remove recursive `sortKeysDeep` copies; final `canonicalJson` still sorts keys and rejects nonfinite numbers, lone surrogates, nonplain objects. Public valid projected record bytes remain stable on checked inputs.
- `modules/extension/index.mjs`: public decoder already parses and calls same `validateRecordsInternal` as validator; redundant preliminary validation removed. Safe invalid generated ATIF code and findings retained. No raw fields or permissions introduced. Existing extension semantic scope unchanged.
- README examples include required explicit three bounds; continuation repeats them and stops at null. SDK source read instructions explicitly local/authorized and separate from metadata-only publication, no source reader wrapper added. `reader` / public Durable substrate unchanged except projection field-count logic. README documentation does not itself prove a private read.
- Local Git diff confirms package and lock unchanged. Independent production count: 19 non-generated non-test .mjs files, 6014 → 5992 LOC (−22); no release/tag movement inspected or performed by reviewer. No new dependency, command, collector or raw publication mode in scoped diff.

## Independent execution

Node v24.24.0, installed repo dependencies, same safe synthetic suite. Ran existing `npm test` on clean checked checkout. Exit 0:

```
ℹ tests 105
ℹ suites 0
ℹ pass 105
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 7681.922726
```

Includes reader field-cap/privacy regression, native frozen copy mismatch/error tests, extension and contract controls, composition, clean packaged consumer, CLI and paging tests.

Separate independent parity probe: materialized exact base via Git archive in disposable directory, shared unchanged dependency tree, generated a new synthetic frozen `buildPagingSnapshot({entries:520,tasks:530})`, replayed same file through each revision's own reader → metrics → encoder → decoder → compose; explicit limits 1/500/512, same allowlist, continuation until null; required entire page-byte array and composed audit deep equal, two pages, 520 entries, 530 tasks, complete=true and status ok. Temporary fixture and base copy removed. Actual command exit 0 and output:

```
PASS 2/2 byte-identical validated pages; composed audit identical, 520 entries/530 tasks; complete=true status=ok
```

Author's pinned evidence records separately owner-authorized real frozen parity (3 pages each before/after, all 6 validated, 3 paired page outputs identical; unchanged source identity). Read that note; not independently rerun private replay, not all private sources coverage. Synthetic fixture here is fresh and independent, not claimed proxy for all actual conversations.

## Remaining limits

Read-only review establishes behavior of candidate changed scope and tests, not live installed/deployed version or user-visible semantic progress. Public ATIF remains metadata-only, not anonymized; source locality and owner authorization unchanged. The integrated consumer arc remains a separate acceptance responsibility. No blocking counterexample identified in this bounded scope.
