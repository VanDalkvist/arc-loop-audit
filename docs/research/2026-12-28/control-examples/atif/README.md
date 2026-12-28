# ATIF v2.0 positive and negative controls (research baseline)

Official standard: [ATIF v2.0 Specification](https://atif.harborframework.com/spec/v2.0) (schema version `ATIF-v2.0`, released 2026-12-18, Harbor RFC 0004). Official machine-readable schemas fetched from `harbor-framework/atif` at `8fae085020bd737a3fc712cfbcae032cb8433c49` on 2026-12-28 for validation research; not vendored here. SHA-256: `atif-record.schema.json` `6910641236e13b37c1b2cac9ad17d468c39d395cef778eaf7fb99533238c5262`; `canonical-actions.schema.json` `8a4fea5606868d569a97425ea63552ed29d901b37b1ca36759098bb69dedfd68`; `common-defs.schema.json` `d766d67d1b1c6647d29e2a7e8d83c54b6327520573a1b3e5696bdc24e996e8a2`.

- `positive.atif.jsonl`: synthetic metadata-only `trajectories` document with two agent steps and one action, no transcript text, prompts, tool arguments/results or private identifiers. Uses inclusive ATIF token accounting (`input_tokens` includes cache read/write; `output_tokens` includes reasoning), cost provenance `estimated`/`reported`, metadata-only `modified_fields` redactions (`METADATA_ONLY_ALLOWLIST`), and the agreed producer extension namespace URI `https://github.com/VanDalkvist/pi-durable-audit/schema/audit/v1` with a valid minimal audit-extension payload (document/thread/step shapes validated by the producer decoder).
- `negative.atif.jsonl`: deliberately invalid control with non-inclusive token counts, non-contiguous `step_id` (1 then 3), and an action missing required `name`.

Validated with the official `atif` CLI (`atif[pydantic]` 2.0.0, ephemeral `uv run --no-project --python 3.12 --with 'atif[pydantic]' atif validate --strict`):
- positive: exit 0, `OK`; also accepted by the producer `validateAtifAuditDocument`/`decodeAtifAuditDocument` (`pi-durable-audit/schema`).
- negative: exit 1 with `non-inclusive-tokens` (input/cache and output/reasoning), `non-contiguous-step-id`, and `schema-violation` (missing required `step.actions[0].name`).

These controls are for consumer/producer conformance and guarantee comparison. They are not a new standard and must not be represented as an ATIF extension schema without producer/owner agreement.
