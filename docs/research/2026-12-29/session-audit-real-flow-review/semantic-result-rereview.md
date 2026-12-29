# Arc 14 / Loop 4 — independent correction rereview

29 December 2026. Exact corrected candidate `7909fba3c91112621b763e44ee489d1593bcd335`, plan `83e05ade3bbaed5cdf74b2a82a9bdaa0c8c88116`. Follow-up to [independent review](semantic-result-review.md); scope restricted to the three comparison findings, historical preservation, and package distribution. No product/native edits.

**PASS for the correction; real source-derived automatic append NOT_RUN.**

- Entity scope mismatch: independent synthetic result with capability-12 exact ID/criterion/executor but Vision rather than Turn now produces — in the historical Turn row. A separate exact matching Turn result produces 🟢; incompatible Vision has its own row and does not inherit historical green cells. No false merge in the targeted control.
- Duplicate visible row labels: three independent synthetic results with identical actor/entity/display respectively use two different IDs and one shared ID with different criteria. All three comparison row headers are distinct; reverse input order yields identical bytes. Renderer uses literal repository/ID/criterion/actor/entity, not label similarity.
- Duplicate short source digest headers: synthetic distinct source identities deliberately share the first eight revision and snapshot characters of the same arc/project. All headers are unique; reversed order produces exact same output. Full hashes are shown only for colliding short labels.
- Historical conversion: baseline.json identical Git blob `b83341c61301a11b1f801112345ceaf653a87b11`; original source blob unchanged. Re-rendered original 26 rows found byte-identical in the empty-fresh result view, preserving 156 cells and previously independently verified exact criterion/evidence line addresses and historical ambiguity.
- Distribution: public package export and npm test script now include semantic-result. Actual locally packed/unpacked 0.5.4 tarball contains exactly 12 files, including semantic-result index and baseline; excludes tests and research material. Import from separate consumer via `@arc-loop/audit/semantic-result` resolves all four exported functions/data; baseline renders. No npm publication, download, or access to private source archives.

## Reproduction and limits

GitHub compare enumerated 12 changed files from original candidate d94ca059 to 7909fba3. Applied all 12 fetched byte-exact Git blobs (all SHA-1 object hashes checked) over a local exact original Git archive in a disposable directory. Runtime Node 24.24.0, installed lock-pinned Effect 4.2.2, producer 0.3.3; no dependency download. Explicit module tests 7/7 PASS; full `npm test`: 88 PASS, 1 SKIP, 0 FAIL (89 tests, clean-consumer archive environment not supplied). Separate synthetic assertions reproduced the three original failing ideas independently of author tests and additionally ran matching control, same-ID different-criterion distinction, reversed order and original row preservation. Actual packed consumer import passed. Temporary directories removed.

Privacy and factual admission limits from original review still apply: the module validates syntax and blocks common exposed-source markers, not whether an evidence locator resolves or prose accurately and safely represents the source. Agent and independent reader must admit evidence. No raw session or database was opened by this rereview.

Native check 0002/0003 correction probes PASS. This does not close 0001 or the Arc: a genuinely source-checked fresh audit automatically persisted through the ordinary owner request and compared against the immutable matrix remains **NOT_RUN here**. Historical and synthetic success cannot stand in for that acceptance.
