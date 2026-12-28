// Calculation boundaries for producer audit metric ids.
// These are explanatory limits, not measurements; row titles/metric ids stay
// verbatim as emitted by the producer audit metrics.

export const METRIC_BOUNDARIES = Object.freeze({
  "entries.total": "entry counts by kind in the bounded snapshot",
  "entries.user": "entry counts by kind in the bounded snapshot",
  "entries.assistant": "entry counts by kind in the bounded snapshot",
  "entries.toolResult": "entry counts by kind in the bounded snapshot",
  "entries.system": "entry counts by kind in the bounded snapshot",
  "entries.compaction": "entry counts by kind in the bounded snapshot",
  "entries.reset": "entry counts by kind in the bounded snapshot",
  "entries.harnessInput": "entry counts by kind in the bounded snapshot",
  "entries.unknown": "entry counts by kind in the bounded snapshot",
  "toolCalls.total": "top-level tool calls only; a call is not a completed command",
  "toolResults.total": "top-level tool results only",
  "toolResults.errorCount": "isError counts; not a CONTRACT_UNAVAILABLE classifier",
  "toolResults.errorUnknownCount": "isError unknown counts; not measured success",
  "toolPairs.matched": "joined by toolCallId; matched is not proof of successful execution",
  "toolPairs.unmatchedCalls": "joined by toolCallId; unmatched is not zero success",
  "toolPairs.orphanResults": "joined by toolCallId; orphan result is not an execution fact",
  "nested.callCount": "details.calls metadata; in the budget snapshot, nested args may be truncated or incomplete",
  "nested.incompleteCount": "details.calls completeness; incomplete nested data stays explicit",
  "usage.presentCount": "stored usage field presence",
  "usage.missingCount": "missing usage fields; missing is not zero",
  "usage.placeholderCount": "error placeholders with zero fields are not measured zero",
  "tokens.input": "stored usage fields; error placeholders are not measured zero",
  "tokens.output": "stored usage fields; includes reasoning, do not add reasoning again",
  "tokens.cacheRead": "part of prompt, not output; not new work volume",
  "tokens.cacheWrite": "stored field value 0 is not proof that no cache write occurred",
  "tokens.reasoning": "subset of output; do not add to output",
  "tokens.totalTokens": "input+output+cacheRead+cacheWrite; do not add subsets again",
  "tokens.totalFormulaMismatchCount": "count of responses where totalTokens differs from input+output+cacheRead+cacheWrite",
  "cost.total": "catalog estimate, not payment; totalFromProvider=false is not payment",
  "cost.providerReportedCount": "provider-reported cost count; provider cost is not payment here",
  "cost.catalogEstimateCount": "catalog estimate count, not payment",
  "cost.missingCount": "missing cost fields; missing is not zero",
  "cost.provenance": "provider/catalog-estimate/mixed label; not payment evidence",
  "cost.payment": "unknown by design; payment is not derived from catalog cost",
  "tasks.total": "task counts; task presence is not proof of effect",
  "tasks.byStatus": "task status counts; task status is not proof of effect",
  "ledger.present": "cumulative ledger presence; ledger has no time or attribution",
  "ledger.modelUsages.count": "cumulative ledger count, separate from entries",
  "ledger.toolUsages.count": "cumulative ledger count, separate from entries",
  "ledger.models.totalTokens": "cumulative ledger total, separate from entries; do not add to entry usage",
  "ledger.tools.totalTokens": "cumulative ledger total, separate from entries; may include compaction/cache-warming/failed attempts",
});

const FALLBACK_BOUNDARY = "see producer audit method; missing data stays unknown, never zero";

export function metricBoundary(metric) {
  return typeof metric === "string" && Object.hasOwn(METRIC_BOUNDARIES, metric)
    ? METRIC_BOUNDARIES[metric]
    : FALLBACK_BOUNDARY;
}
