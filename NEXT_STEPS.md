# Next steps

Updated: 2026-12-06

The reviewed [guided-inference implementation in PR #17](https://github.com/eonhive/toxiply/pull/17)
adds explicit schema guidance, JSON-object decoding and an optional output-token
budget to the existing client/benchmark path. Guided revisions are `chat-json-v3`
and `chat-json-object-v2`; configured budgets add `+max-tokens-N`. Defaults and
strict local identity/category/source-span/deadline/byte validation stay unchanged.

Separately approved original local Qwen experiments produced source-grounded findings,
classification errors, invalid evidence and timeouts. Preserve their immutable private
reports and original client/prompt revisions. They do not qualify the corrected
revisions or establish independent accuracy. Corrected-revision live remeasurement
and the independent 65-case review remain NOT_RUN in this integration review.

T6A, T6B and its v2 repair are merged. [PR #12](https://github.com/eonhive/toxiply/pull/12)
merged on 2026-11-11 as `9c76279`; it is not awaiting review. The optional candidate
remains `spam-scam-attribution-en-v2`, with eight synthetic repair regressions.
T6A and all other deterministic baselines remain unchanged.

Subsequent work is also merged: [T7A adapter #13](https://github.com/eonhive/toxiply/pull/13),
[T7B benchmark #14](https://github.com/eonhive/toxiply/pull/14),
[benchmark accounting repair #15](https://github.com/eonhive/toxiply/pull/15) and
[status verification #16](https://github.com/eonhive/toxiply/pull/16).
The typed model adapter and benchmark runner already exist. Their canned fixtures and
loopback mock tests verify integration, not real-model accuracy or performance.

Next bounded work is an approved, newly frozen comparison of the corrected guided
revisions and explicit token budgets using the existing runner. Preserve uncapped
references and include failures, truncation and jointly assessed label errors; do not
select a default from successful calls alone. The token-budget implementation already
exists and needs no duplicate framework. Independent human/held-out validation and
calibration remain **NOT_RUN**. This merge authorizes no model call or weight download.

1. **Approve and freeze inputs for the selected run.** Use the actual approval records
   and supply one model/client profile:
   model ID/version, checkpoint digest, quantization, license/use permission, endpoint
   and privacy/access/retention approval, declared capabilities, client/prompt/runtime
   revisions, execution limits and private output location. Bind a rights-approved
   English development dataset and all reference hashes. Follow the existing
   [benchmark requirements](docs/MODEL_BENCHMARK.md#commands-and-required-inputs);
   do not invent approval records or silently use environment credentials. Existing
   approvals remain bound to their actual model, client/prompt revision and data scope.
2. **Validate, then explicitly execute.** Use the existing benchmark validation command
   before an approved `run --execute`. Cache model calls across deterministic baselines
   and retain immutable private plans/reports. No additional runner or inference
   framework is needed.
3. **Review measured failures before changing behavior.** Inspect schema, identity,
   UTF-16/source evidence, attribution, deadlines and coverage. Compare only jointly
   assessed labels; retain FP/FN IDs and leave unavailable telemetry null. Propose one
   separately versioned improvement from the observed errors, without changing frozen
   labels or promoting a default.
4. **Continue independent annotation separately.** Use [T5 onboarding](docs/T5_VALIDATION_READINESS.md)
   and the [existing annotation workflow](docs/TEXT_ANNOTATION_REVIEW.md) with real
   permission/reviewer records and separately collected/frozen held-out inputs. Audit
   all exposed development references, including T6A/T6B/model fixtures. Development
   data remain development even after review; synthetic/mock success is not independent
   validation. This work can proceed alongside approved development benchmarking.

See [build history](BUILD_STATUS.md), [T6B grammar and limits](docs/T6B_SPAM_ATTRIBUTION.md),
[model adapter](docs/MODEL_TEXT_ANALYZER.md) and [benchmark procedure](docs/MODEL_BENCHMARK.md)
for the implemented behavior and prior verification. Historical proposals and counts
remain in those phase records rather than serving as a second current roadmap.

Keep all analyzers optional and default analysis unconfigured. Any future heuristic
change, model training, default promotion or Flaggr integration requires separate
explicit scope. Flaggr continues to own history, tenant policy, review, routing, actions
and persistence. Future implementation stops at a reviewable PR; do not automatically
merge, publish, deploy or change package license/visibility.
