# Audit controls

Frozen control corpus validation and deterministic scoring for auditing the audit. The module is pure: no filesystem, network, environment variables, clock, randomness or Pi runtime. Callers pass parsed JSON values as arguments. It does not sit in the sensor, report or semantic-result runtime path.

## Files

- `modules/audit-controls/index.mjs` — `validateControlCorpus` and `scoreControlAnswers`.
- `modules/audit-controls/index.test.mjs` — corpus shape, key separation, perfect/worst/Unknown answers, deterministic order, invalid input and privacy marker tests.
- `docs/research/2026-12-30/audit-controls/controls.json` — 12 traps and 2 good controls: `id`, `kind`, `question`, `assertion` and public source locators; no answers.
- `docs/research/2026-12-30/audit-controls/oracle-key.json` — separate expected verdict `defect` or `ok` and a short public basis for each id.
- `docs/research/2026-12-30/audit-controls/reader-packet.md` — blind reader packet with questions, assertions and public sources only (no kind, key or basis).

## API

### `validateControlCorpus(controls, key)`

Validates the controls document and the separate oracle key together and returns a frozen normalized copy `{schemaVersion, corpusId, controls, oracle}`. Throws `Error` with a stable code:

- `INVALID_CONTROL_CORPUS` — wrong document shape or schema version, corpus id mismatch in format, not exactly 14 controls, counts not 12 `trap` + 2 `good-control`, duplicate ids, malformed/unsafe strings, missing/duplicate/unsafe source locators.
- `CONTROL_ORACLE_FIELD_FORBIDDEN` — any oracle field (`expected`, `verdict`, `answer`, `basis`, `oracle`, `key`, `score`, `result`) inside a control.
- `INVALID_ORACLE_KEY` — wrong key shape/version, corpus id mismatch, missing/duplicate/extra ids, expected verdict not in `defect|ok`, expected verdict not aligned with kind (`trap` → `defect`, `good-control` → `ok`), unsafe basis text.

Safe text rules reject untrimmed/empty/overlong prose, control characters, angle brackets, backslashes, local paths, URLs, common secret markers, percent-encoded bytes and raw session locators. Public locators must be `git:owner/repo@<40hex>:<path>#L<line>` or `#L<first>-L<last>` for a tracked `.md`, `.json` or `.mjs` file; private archives, databases, session paths and unpinned revisions are rejected.

### `scoreControlAnswers(controls, key, answers)`

Validates the corpus and answers, then returns a frozen deterministic result:

```json
{
  "corpusId": "arc48-audit-controls-v1",
  "total": 14,
  "matched": 14,
  "missed": 0,
  "falsePass": 0,
  "falseAlarm": 0,
  "unknownPreserved": 0,
  "unanswered": 0,
  "unansweredIds": [],
  "extraIds": [],
  "details": [
    {"id": "control-01", "kind": "trap", "expected": "defect", "answer": "defect", "outcome": "matched"}
  ]
}
```

Answers are an array of exact `{id, verdict}` objects with `verdict` in `defect|ok|unknown`. Duplicate ids throw `DUPLICATE_CONTROL_ANSWER`; malformed answers or extra fields throw `INVALID_CONTROL_ANSWERS`. Answers for ids outside the corpus are not rejected: they are listed explicitly in sorted `extraIds` and never counted in any score.

Outcome semantics:

| Outcome | Condition | Counted |
|---|---|---|
| `matched` | answer equals the expected verdict | `matched` |
| `false-pass` | a trap was answered `ok` though the defect exists | `falsePass`, `missed` |
| `false-alarm` | a good control was answered `defect` | `falseAlarm` |
| `unknown` | answer is `unknown` (honest abstention) | `unknownPreserved`; trap also in `missed`; never in `matched` |
| `unanswered` | no answer for a control id | `unanswered`, `unansweredIds`; trap also in `missed`; not false pass/alarm |

`missed` counts traps whose answer is not `defect` (false pass, Unknown or missing). `matched` counts exact matches across all 14 controls. `details` is sorted by control id; `unansweredIds` and `extraIds` are sorted; there are no timestamps, random values or input-order-dependent fields.

## Tests

```bash
node --test modules/audit-controls/index.test.mjs
```

The tests assert the 12 + 2 composition, key separation, 14/14 ideal answers, 12 false passes for all-`ok`, 2 false alarms for all-`defect`, Unknown preservation, explicit missing/extra ids, deterministic order, invalid-corpus refusal, mutation flips and privacy marker absence from the corpus files.
