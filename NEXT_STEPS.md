# Next steps

## Explicit output-token experiment — 2026-12-06

The optional client/benchmark budget is implemented and mock-tested. Omitting it
preserves all current defaults. Live manifests must pair `execution.maxOutputTokens`
with the selected client version plus `+max-tokens-N`. Compare private approved runs
against the frozen uncapped baselines, including failures, truncation risks, exact
evidence, matched-label errors and latency. Do not select a default cap or model from
successful-only scores. Runtime bounds do not resolve independent-review or quality
gates. No merge, publication, deployment or Flaggr change is authorized.

## PR #17 review handoff — 2026-12-05

Guided clients now keep caller request ID literals outside system instructions.
Use `chat-json-v3` / `chat-json-object-v2` for a newly frozen benchmark manifest;
the default remains `chat-json-v1`. Preserve historical guided reports and source
snapshots; their retired revisions are rejected by the current live runner. New
revision live execution is NOT_RUN in this review. Complete independent review and
remeasure quality/reliability before any promotion. Do not merge or activate automatically.

## Sprint 2 development path — 2026-12-05

Actual local Qwen inference now returns validated V1 evidence through the existing
adapter/runner. Optional schema guidance and JSON-object generation are separately
versioned; original defaults remain unchanged. [Readiness and reproduction](docs/SPRINT2_REAL_INFERENCE.md)
document quality/reliability failures and the separate Flaggr SHADOW preparation.
Exact comparisons and provenance stay private. No reviewed/held-out corpus is claimed.

Next bounded work: complete/adjudicate the existing independent review packet and
qualify evidence, context, categories, reliability and performance before activation.
Use measured failure cases for one separately approved experiment; do not promote a
model based on successful-call-only scores. No automatic router, retraining, provider
download/call, production switch, npm publication, merge or deployment follows.
Historical preparation-only entries below retain their original dates and limitations.

T7B PR #14 and its review repair PR #15 are merged; actual main `815c5a6` passes fresh
verification (392/392 tests and all evaluations). The repair preserves benchmark audit
bounds/deadline counts when a client mutates passed limits, with three synthetic
regression tests. No live model configuration has been approved; all earlier NOT_RUN
limits still apply. The runner is ready without another implementation framework.

T7B is preparation-only: the owner confirmed no approved model configuration and asked
for the runner. [Benchmark instructions](docs/MODEL_BENCHMARK.md) define all missing
model/checkpoint/quantization/license/use/privacy/endpoint/profile/client/prompt/runtime
and dataset/reference records. Local mock execution works; real-model reliability,
quality, latency, tokens/costs and independent validation remain NOT_RUN.

Next bounded phase: provide and freeze one actually approved English model/client
profile and rights-approved development inputs, execute the existing runner, then
triage measured schema/identity/UTF-16/attribution failures before proposing changes.
Do not download weights, call a provider, retrain, promote defaults or modify Flaggr
without that explicit scope/authorization. Any next implementation must remain a
focused reviewable PR; do not merge, publish or deploy automatically.
The T7A review's late-result deadline repair is included with model-json-v2 provenance;
strict model output validation, V1 and all deterministic baselines remain unchanged.

T7A adds an explicitly configured [model text adapter](docs/MODEL_TEXT_ANALYZER.md),
bounded reference transport, runnable example and deterministic fixture diagnostic.
It preserves merged PR #12's T6B v2 and every existing V1/deterministic capability.
No live model or independent model accuracy result is claimed. T7A PR #13 is now merged.

Next bounded phase: approve and freeze one real endpoint/model/weight/client profile,
evaluate declared categories/languages/context and source evidence on eligible reviewed
inputs against unchanged heuristics, and record actual errors/latency/cost. Do not assume
model superiority, promote defaults or treat canned fixture metrics as model quality.
Rights, privacy, independent review and held-out freeze records remain separate gates.
No mandatory provider, new infrastructure, Flaggr integration or production action.
Historical T6A/T6B plans below are retained as earlier records; PR #12 is now merged.

Review follow-up: merged PR #12's T6B v2 repairs conditional disclosure and denied-report
exemptions found after PR #11 merged. Its eight synthetic regressions and unchanged
diagnostic labels/metrics remain the baseline. Independent validation and broader
grammar remain separate work; T7A does not modify this analyzer.

T6B now implements a separate opt-in [spam/scam attribution candidate](docs/T6B_SPAM_ATTRIBUTION.md)
under explicit user scope. It fixes four T6A development quote/warning false alarms;
satire, unrecognized reporting and existing misses remain. T6A is unchanged. Review
the paired gains and regressions before any promotion; stop at the focused PR.
Independent review/held-out validation continues separately and remains unperformed.
The next bounded proposal is independently reviewed endorsement/reporting contrasts,
followed by one versioned reporting-grammar experiment. No other quality change is
authorized by this proposal. Historical T6A planning below describes its earlier state.

Updated: 2026-11-11

Phase T6A adds the optional [English spam/scam surface analyzer](docs/ENGLISH_SPAM_SCAM.md)
and a separately versioned synthetic diagnostic. It is ready for focused review after
required verification; no production validation or automatic enforcement is claimed.
The frozen native/contextual/lexical analyzers, V1 contracts and default unconfigured
behavior remain unchanged. Independent human validation continues separately and did
not block this bounded local feature. Stop at one reviewable PR; no merge or release.

1. Review T6A's finite cue combinations, source evidence, English-only language declaration
   and explicit lack of semantic context. Inspect the 48-case public provisional report:
   15 TP / 23 TN / 5 FP / 5 FN. Quotes, warnings and satire cause false positives; unlisted
   wording, obfuscation and missing companion cues cause false negatives. A zero signal
   does not establish safety. Keep the factory optional.
2. Proposed T6B: obtain approved independent contrast annotations for solicitations versus
   legitimate support/payments, quoted warnings, negated advice and satire. Scope one
   separately versioned attribution experiment; preserve T6A as a baseline and report
   gains/regressions with evidence. Do not broaden into URL safety, reputation or history.
   This is a proposal, not implemented or authorized production behavior.
3. Continue [T5 onboarding](docs/T5_VALIDATION_READINESS.md) using existing T3/T4 tools.
   Actual corpus permission, reviewer identity/independence, annotation, freeze and
   separately collected held-out records remain missing; independent/held-out validation
   and calibration are NOT_RUN. Include all exposed development references, including
   this new spam/scam dataset, in leakage audits and explicit review CLI references.
   Keep nonpublic inputs/reports ignored or outside Git; do not manufacture review records
   or relabel synthetic data as held-out. No additional workflow tooling is required.
4. The earlier proposed unquoted victim-report attribution experiment remains separate
   and unimplemented. Keep native frozen and contextual opt-in; do not silently combine
   that experiment with T6A or retune old labels/rules.
5. Any future Flaggr adapter/shadow comparison needs separate explicit scope, tested
   legacy mappings and platform safeguards. SpamMemory, SwarmSense, SignalRank,
   PrimeRoute, OpportunityIQ, tenant policy, review, actions and persistence remain
   Flaggr-owned. No Flaggr source, production integration or automatic action changes here.

[T3 baseline](docs/T3_BASELINE.md), [T4 annotation workflow](docs/TEXT_ANNOTATION_REVIEW.md)
and [T5 readiness](docs/T5_VALIDATION_READINESS.md) remain historical records. No analyzer
promotion, model/network provider, additional infrastructure, deployment, npm publication,
license/visibility change or automatic merge is part of this work.
