# Build status

## PR #17 integration review — 2026-12-06

Integrated main through PR #18 while retaining both status histories below. The
reviewed implementation keeps all optional decoding/token-budget behavior explicit
and provenance-bound; no runtime validation, default, frozen label or V1 schema is
changed by this integration. The token-budget implementation is complete; its live
remeasurement and independent qualification remain separate approval gates. No
model/provider invocation, private report access or Flaggr change occurs here.

Fresh review: focused model/benchmark tests PASS 100/100; isolated endpoint/CLI
rerun PASS 48/48; frozen analyzer/schema/dataset/lockfile diff is empty. Documentation
checks PASS for 10 Markdown files / 85 relative targets, fences, both status histories
and whitespace. `npm ci` and package preview/inspection PASS (85 allowed files).
The first local `npm run check` passes 413/416: two existing benchmark CLI assertions
and one guided budget completion exceed their short deadlines under host load above
300. All affected cases pass isolated without changes. No deadline or assertion is
relaxed, and no runtime/test code changes during this review. Final standard CI and
explicit evaluation results are recorded on PR #17; successful Node 22/24 CI on
the integrated tree is required before the authorized merge. Logs remain ignored
under `.local/pr17-merge-review/`. Live qualification remains NOT_RUN.

## Opt-in output-token limit — 2026-12-06

Added explicit `maxOutputTokens` (1–32,768) to the existing chat client and private
benchmark manifest. The wire sends `max_tokens` only when configured; uncapped
requests/versions/defaults remain unchanged. Explicit budgets participate in client
provenance and mismatched manifests fail preflight. Truncation remains failed;
independent deadlines, byte bounds, V1 and exact source validation are unchanged.

PASS on Node 22.22.2 / npm 10.9.7: 100 focused model/benchmark tests; `npm ci`;
`npm run check` (416/416 tests, no skips; typechecks/build/examples/diagnostics);
explicit `npm run eval:all`; package dry run. Provider cap enforcement and actual
performance are separate live measurements, retained privately rather than inferred
from mocks. No fresh coverage percentage, independent accuracy or promotion claim.
Flaggr, package dependencies, frozen labels and all deterministic analyzers are unchanged.

## PR #17 review — 2026-12-05

Reproduced caller request IDs entering guided system instructions in both decoding
modes. Keep the literal ID only in user data and the decoder constraint; strict
identity, source and category validation remains unchanged. Guided client revisions
are `chat-json-v3` / `chat-json-object-v2`; old guided live manifests are rejected
instead of silently acquiring a changed prompt. Preserve all historical reports.

PASS: two regressions fail before the fix and pass afterward; focused model/benchmark
tests 91/91; `npm ci`; `npm run check` (407/407 tests, no skips, all examples and
diagnostics); explicit `npm run eval:all`; `npm pack --dry-run --json` (85 files, no
private/eval/test/model artifacts). Node 22.22.2 / npm 10.9.7. No fresh coverage
percentage or live model run was measured in this review. Corrected-revision live
quality, independent/held-out comparisons and production activation remain NOT_RUN.
V1, default v1 transport, deterministic analyzers, labels and dependencies are unchanged.

## Sprint 2 real inference development — 2026-12-05

Base: verified main `6226ffd`. Reused T7A/T7B with the installed, previously approved
local Qwen model. Added explicit schema-guided client revisions, including JSON-object
generation with unchanged strict local validation. All original defaults, V1 schemas,
deterministic analyzers, frozen labels, dependencies and package contents remain intact.
Actual source-grounded positive findings now execute through the trained model; schema,
span and timeout failures are rejected. This is not model qualification or a cutover.

PASS: focused model/benchmark tests 89/89; `npm ci`; `npm run check` (405/405 tests,
no skips, typechecks/build/examples/diagnostics); explicit `npm run eval:all`;
`npm pack --dry-run --json` (85 files, no private/evaluation/test/model artifacts).
Node 22.22.2 / npm 10.9.7. Mock diagnostics remain separate and unchanged.
Focused coverage for `dist/model/chat-completions-client.js`: 100% lines, 95.51%
branches, 87.50% functions; this is not whole-library coverage or model accuracy.

Actual quality/reliability diagnostics include misses, invalid source evidence and
timeouts. Exact results/configuration/source hashes remain private; no model is
promoted. Reviewed/held-out comparison, production load/cost, calibration, live-source
actions and deployment are NOT_RUN. [Procedure, model choice, coverage and gates](docs/SPRINT2_REAL_INFERENCE.md).
Older NOT_RUN statements below describe their dated preparation-only phases.

## PR #18 documentation review — 2026-12-06

The status refresh below describes the merged baseline through PR #16 and its
2026-11-18 verification. Pending [PR #17](https://github.com/eonhive/toxiply/pull/17)
separately records owner-approved local Qwen development experiments, with real
findings as well as classification errors, invalid evidence and timeouts. Those
private reports remain tied to their original revisions; execution of the corrected
guided revisions is NOT_RUN in that review. Baseline NOT_RUN statements below do
not erase those experiments or qualify any model for production. Independent
human/held-out validation and calibration remain unperformed.

Only these status documents change. Runtime, frozen labels, schemas, model/client
behavior and pending PR #17 remain untouched; no new inference is executed here.

Fresh review checks on Node 22.22.2 / npm 10.9.7 PASS: 18 local documentation
targets/anchors, balanced fences and stale-status checks; `npm ci`; `npm run check`
(392/392 tests, no skips, typechecks/build/examples/diagnostics); explicit
`npm run eval:all`; and whitespace inspection. No live-model execution, new
independent validation or coverage measurement was performed. Logs remain ignored
under `.local/pr18-review/`.

## Status documentation refresh — 2026-11-18

[PR #12](https://github.com/eonhive/toxiply/pull/12) merged on 2026-11-11 as
`9c76279`, completing the T6B v2 conditional-advice/denied-report repair. T7A PR #13,
T7B PR #14, accounting repair PR #15 and documentation verification PR #16 also
subsequently merged. The phase records below retain their original verification
dates and counts; those historical results are not fresh runs for this update.

This documentation-only change removes PR #12's stale pending-review instruction
and consolidates [the current next steps](NEXT_STEPS.md). The next bounded phase
supplies one approved English model/client profile and rights-approved
development dataset, validates the frozen configuration, then explicitly executes
the existing benchmark and reviews measured failures. Independent annotation and
held-out onboarding proceed separately using existing tools. No approved live
configuration was supplied; live inference, actual model quality/performance,
independent/held-out validation and calibration remain NOT_RUN.

Only `NEXT_STEPS.md` and `BUILD_STATUS.md` change. No analyzer, schema, dataset,
label, dependency, execution workflow or package-content behavior changes.

Fresh validation on Node 22.22.2 / npm 10.9.7: local documentation checks PASS
(18 link targets/anchors and stale-status assertions); `npm ci`, `npm run check`
(392/392 tests, no skips, typechecks/build/examples/diagnostics), explicit
`npm run eval:all` and `git diff --check` PASS. No new tests or coverage measurement
were needed for these prose edits. Live-model/provider execution and independent
validation remain NOT_RUN. Logs stay ignored in `.local/status-docs-2026-11-18/`.

## T7B merged-main verification — 2026-11-11

Verified actual main `815c5a6`, including merged T7B PR #14 and review repair PR #15.
The optional benchmark runner, private configuration and comparison workflow already
exist; this follow-up only refreshes status documentation. No runtime, schema, scorer,
label, dependency or package-content change is needed.

Fresh verification on Node 22.22.2 / npm 10.9.7: focused benchmark/CLI tests PASS 18/18;
`npm ci`, `npm run check` (392/392 tests, no failures or skips, including typechecks,
build, examples and diagnostics), explicit `npm run eval:all`, and
`npm pack --dry-run --json` all PASS, exit 0. Package inspection PASS: 85 files, no
evaluation/test/private inputs or model weight artifacts. No fresh coverage measurement
was taken; the prior scoped coverage result below is unchanged historical evidence.

The canned benchmark still records 14 requested / 12 invoked, 11 completed, 1 partial,
2 unsupported, no failed/timeout calls, and 9 valid / 0 invalid observed spans.
These synthetic results verify integration, not real-model accuracy or performance.
Live-model execution, real-provider failure tests, independent/held-out validation and
actual model latency/resource/token/cost studies remain NOT_RUN: no approved model
configuration was supplied. [Required inputs and runnable procedure](docs/MODEL_BENCHMARK.md)
are already documented. Fresh logs remain ignored in `.local/t7b-main-verification/`.

## PR #14 review: preserve benchmark limit snapshots — 2026-11-11

Base: merged PR #14, `248a0de`. Review reproduced two reporting issues: a custom client
could change audit bounds by mutating its byte limit, and replace its signal to hide
timeout counts/listener cleanup. T7A inference rejection itself remained correct.
Snapshot the original values before invoking the client. Three regressions FAIL on
merged code and PASS with the repair. No model/runtime/schema/scorer/label change.

Focused benchmark/CLI tests PASS 18/18. Coverage over config/runner/CLI is 99.72% lines,
92.59% branches, 97.73% functions; not full-library coverage or accuracy.
Final `npm ci`, `npm run check` (392/392 tests, no skips; typechecks/build/examples),
explicit `npm run eval:all`, and `npm pack --dry-run --json` PASS, exit 0, on
Node 22.22.2 / npm 10.9.7. Package inspection PASS: 85 files, no evaluation/test/private
or model artifacts. Normal mock summary and model-adapter report are byte-identical
to saved baseline. Runtime/schema/scorer/label/lockfile diffs are empty; documentation
links and whitespace PASS. Real model/provider execution, independent/held-out validation
and actual model performance studies remain NOT_RUN. Logs stay in `.local/t7b-review/`.

## Phase T7B: benchmark preparation and T7A review — 2026-11-11

Base: actual main `b2a60c8`, merged PR #13. Baseline `npm ci`, `npm run check`
(373/373 tests) and explicit `npm run eval:all` PASS, exit 0, Node 22.22.2 / npm 10.9.7.
The owner confirmed no approved model configuration; runner-only scope applies.

Review reproduced late results accepted after a custom client blocked the event loop.
The new regression FAILS on T7A as expected, then PASS after monotonic deadline checks.
The adapter now reports model-json-v2 provenance and a safe timeout abort reason; no
category/evidence/identity validation is relaxed. Existing deterministic algorithms,
V1, labels and dependencies remain unchanged. No provider call or weight download.

Added a strict private configuration, optional runner/CLI and existing-evaluator paired
comparisons. Frozen dataset/reference hashes, call budgets, approval/privacy/runtime
records and explicit execution are required. Model calls are cached across all five
baselines. Canned mock replay: 14 requested, 12 invoked, 11 completed, 1 partial,
2 unsupported, no failed/timeout calls, 9 valid/0 invalid observed spans. Common-category
cases: native/contextual 10 each, spam analyzers 2 each, profanity 0. These are not real
model-quality or performance results. Model-server CPU/GPU/RAM, token/cost telemetry and
unannotated evidence relevance remain null. [Exact report and limits](docs/MODEL_BENCHMARK.md).

Focused benchmark tests PASS 15/15; T7A adapter/endpoint tests PASS 58/58. Benchmark-only
coverage: 99.72% lines / 92.59% branches / 97.73% functions across config/runner/CLI;
not full-library coverage, real-model reliability or accuracy.

Final verification on Node 22.22.2 / npm 10.9.7: `npm ci`, `npm run check` (389/389
tests, no skips; typechecks/build, existing examples and all evaluations), explicit
`npm run eval:all`, and `npm pack --dry-run --json` PASS. Package inspection PASS:
85 files; benchmark/evaluation/test/private inputs and model artifacts excluded.
The T7A canned diagnostic is unchanged except model-json-v2 provenance; the T6B paired
report is byte-identical. The compact mock benchmark summary repeats identically;
private timing/resource fields are deliberately not expected to be deterministic.
Frozen analyzer/schema/label/lockfile diffs are empty. Documentation targets and
whitespace checks PASS. This phase adds no actual model accuracy/performance result.
Live-model execution/comparison, actual provider output failures, independent review,
held-out validation, calibration, real-model resource/cost/latency studies and Flaggr
integration are NOT_RUN. Logs/private mock reports stay ignored in `.local/t7b/`.

## Phase T7A: optional model text adapter — 2026-11-11

Verified main: `9c76279`, merged PR #12, T6B candidate `spam-scam-attribution-en-v2`.
Baseline `npm ci`, `npm run check` (316/316 tests, no skips) and explicit
`npm run eval:all` PASS, exit 0, Node 22.22.2 / npm 10.9.7. No baseline failures.
Existing analyzer, V1 schema, confidence, package metadata, dependency and frozen label
behavior is retained. Added one optional typed model analyzer and built-in-fetch
chat-completions transport, explicit endpoint example and canned synthetic diagnostic.
No model/provider/endpoint is mandatory; no network or model invocation by default.

Focused adapter/local mock endpoint tests PASS 57/57, no skips. Across the three new
runtime modules: 100% lines, 95.24% branches, 93.33% functions (not full-library coverage
or model accuracy). An initial integration assertion expected 15 instead of the actual
16 UTF-16 units in its witness; fixed the assertion without changing response fixtures.
The initial build also caught a TypeScript category-union mismatch; corrected the
membership check. No existing labels or scorers changed to make tests pass.

The 14-case provisional adapter diagnostic records 11 completed, 1 partial and 2
unsupported, 9 structurally valid witnesses, no execution failures. Canned replay
reproduces 8 fixture TP/3 TN/0 FP/0 FN; these are not real provider quality measurements.
Live model inference/comparison, calibration, independent review and held-out model
evaluation are NOT_RUN: no approved live configuration supplied. Exact protocol,
provenance hash limitations, privacy and [diagnostic hashes](docs/MODEL_TEXT_ANALYZER.md)
are documented.

Final `npm ci`, `npm run check` (373/373 tests, no skips, build/typechecks, six
deterministic examples plus the model example's explicit NOT_RUN path), explicit
`npm run eval:all`, and `npm pack --dry-run --json`: PASS, exit 0. Package inspection
PASS: 85 files; evaluation datasets, tests, dependencies and private artifacts excluded.
Existing native/contextual and T6B paired reports remain byte-identical to baseline;
the canned adapter report repeats identically. Frozen analyzer/schema/dataset/lockfile
diffs are empty. Documentation target and whitespace checks PASS. Raw logs and fixture
reports remain ignored under `.local/t7a/`. Isolated mock endpoint integration (including
the runnable example) PASS; real model inference/quality remains NOT_RUN. No Flaggr,
publication, deployment or automatic merge was performed. CI outcome is recorded on PR.

## PR #11 review repairs — merged as PR #12 on 2026-11-11

PR #11 was already merged at `260fb37` before its review. PR #12 subsequently merged
the repairs at `9c76279` for two false-negative families: conditional credential advice
under an impersonation claim, and denied scam-reporting frames. The candidate now reports
`spam-scam-attribution-en-v2`. Added eight synthetic regression probes, including
conservative denied-training behavior; existing labels, datasets and T6A are unchanged.

The five initial reproduction tests FAIL on v1 as expected. An intermediate overly
broad conditional guard failed two old regressions; narrowing it to `unless`/`except`
preserved benign `even if` warnings. The corrected 38-test focused run PASS; the final
run includes the additional denied-training probe. Both frozen paired reports remain
identical except candidate provenance. Independent review/held-out validation,
calibration and Flaggr integration remain NOT_RUN.

Final verification on Node 22.22.2 / npm 10.9.7: `npm ci`, `npm run check` (316/316
tests, no skips, build/typechecks, six examples), explicit `npm run eval:all`, and
`npm pack --dry-run --json` PASS, exit 0. Focused tests PASS 39/39; candidate-only
coverage 98.17% lines / 89.58% branches / 77.78% functions. This is not full-library
coverage or accuracy. Package inspection PASS: 73 files, no eval/tests/private inputs.
Repeated paired output is deterministic, T6A output is byte-identical, frozen source/
schema/dataset/lockfile diffs are empty, and documentation links/whitespace PASS.
Evidence/logs are ignored in `.local/t6b-review/`. The follow-up is merged; no review
or merge remains pending for PR #12. Its verification above is historical evidence.

## Phase T6B: optional spam/scam attribution — 2026-11-11

Base: merged T6A/docs `02438a7`. Baseline `npm ci`, `npm run check` (277/277 tests)
and explicit `npm run eval:all` PASS on Node 22.22.2 / npm 10.9.7.
Added a separately versioned opt-in candidate, source-grounded attribution, example,
24 provisional synthetic contrasts and paired reporting through the existing evaluator.
Original T6A module, diagnostic hash/labels, all prior analyzers and V1 contracts remain
unchanged. No Flaggr access, provider, network dependency, state or default promotion.

Development comparison: frozen 48 cases change 15/23/5/5 TP/TN/FP/FN to 15/27/1/5;
new 24 cases change 14/0/10/0 to 14/8/2/0. Zero observed new FP/FN on either set.
Structural witnesses: candidate 42 and 33 checked, none invalid. Semantic evidence
accuracy remains unmeasured. [Report/limits](docs/T6B_SPAM_ATTRIBUTION.md).
Focused regressions PASS 31/31; candidate-only coverage 97.96% lines, 88.10% branches,
77.78% functions. This is test coverage, not accuracy or full-library coverage.
Final `npm ci`, `npm run check` and explicit `npm run eval:all`: PASS, exit 0.
Check includes 308/308 tests (no skips), typechecks/build, six examples and all public
diagnostics. `npm pack --dry-run --json`: PASS, 73 files, no eval/tests/private artifacts.
Existing T6A and native/contextual paired JSON reports are byte-identical to baseline;
new paired JSON repeats identically. Frozen scorer/schema/dataset/lockfile diff, new
dataset hash, documentation targets and whitespace checks PASS. Logs are ignored in
`.local/t6b/`. A local package-inspection attempt ran before package output existed;
the final inspection above was rerun after successful completion. No product test failed.
Independent human review, held-out validation, calibration, private legacy parity and
integration remain NOT_RUN. No merge, publication or deployment is performed.

## Phase T6A: optional content-level spam/scam — 2026-11-11

Base: T5 `a7fef7f`. Before edits, `npm ci`, `npm run check` and explicit
`npm run eval:all` PASS (exit 0) on Node 22.22.2 / npm 10.9.7, with 249/249 tests,
four examples and existing public diagnostics. No baseline failure was observed.

Added only the opt-in `createEnglishSpamScamAnalyzer()` / `spam-scam-en-v1`, finite
multi-cue current-text rules, original UTF-16 witnesses, usage example, regressions and
a separately versioned 48-case synthetic development diagnostic. Exact `en` is required;
semantic context is unsupported. V1 contracts, existing native/contextual/lexical
analyzers, default unsupported behavior, dependencies and private/UNLICENSED metadata
remain unchanged. No Flaggr access/modification, network lookup, service or persistence.

Provisional diagnostic: 15 TP / 23 TN / 5 FP / 5 FN; 48 completed; 51 source witnesses,
0 invalid. Native is unsupported on all 48: no assessed baseline or paired accuracy
improvement. Warnings, quotes and satire remain known FPs; lexical/evasion/companion-cue
gaps remain FNs. No labels were tuned. [Exact semantics, hash, group report and T6B
proposal](docs/ENGLISH_SPAM_SCAM.md) distinguish development findings from independent
review. T5's missing independent corpus/reviewer/rights/freeze records remain missing.

Focused new tests PASS 28/28 (exit 0). The first 23-test run passed 22: its maximum-input
test expected trailing punctuation inside the secret-request span. Corrected only the
test fixture to end at the matched phrase; implementation and diagnostic labels unchanged.
Final `npm ci`, `npm run check`, explicit `npm run eval:all` and
`npm pack --dry-run --json` PASS (exit 0). Check passes 277/277 tests, typecheck/build,
five examples and all public diagnostics. Focused new tests with Node coverage PASS
28/28: the new analyzer has 100% lines/functions and 97.62% branches; this is test
coverage, not accuracy. Package inspection PASS: 69 files (four generated files for
the new module), no evaluation datasets/tests/private artifacts. All four existing
lexical/native/paired/review JSON reports are byte-identical to their saved baselines.
Frozen modules/schemas/datasets/lockfile have no diff; whitespace and updated local
documentation targets PASS. Local verification uses Node 22.22.2 / npm 10.9.7;
CI's Node 22/24 outcome is recorded on the PR separately.

The concurrent 44-case draft caused three hash/count assertions to fail during an
intermediate coverage run. Reconciliation retained the original 48-case diagnostic,
with its original hash and labels, and final focused/full checks above pass.
The other draft and raw logs remain ignored under `.local/t6a/`.
Independent human review, held-out evaluation, calibration,
private legacy rerun, Flaggr integration, deployment and publication remain NOT_RUN.

## Phase T5: independent validation readiness — 2026-11-01

Based on merged T4 `ba8d08b`. `npm ci`, `npm run check` and explicit `npm run eval:all`
PASS (exit 0) on Node 22.22.2 / npm 10.9.7: 249/249 tests, typecheck/build, four examples
and all public evaluations. Existing review regressions PASS 70/70; focused evaluator/
dataset/packet/CLI coverage is 100% lines, 95.79% branches, 98.91% functions combined,
not full-library coverage or accuracy. Public paired output is byte-identical to T4;
package preview remains 65 files. No code, labels, schemas, dependencies or tests change.

[T5 report](docs/T5_VALIDATION_READINESS.md) audits existing tools, defines private
corpus/reviewer/rights/freeze/reference onboarding and records exact missing inputs.
No approved data or independent reviewer records were supplied; reviewed import,
independent/held-out comparison and calibration are NOT_RUN. Existing synthetic results
remain provisional and separate. One unquoted victim-report attribution experiment is
proposed from measured development errors, not implemented. Native and opt-in contextual
behavior, V1 contracts and Flaggr remain unchanged. Local evidence is ignored in `.local/t5/`.
Stop at the focused preparation PR; no automatic merge, release or production changes.

## Phase T4: offline annotation handoff — 2026-11-01

Based on merged Phase T3 `49ada64`. Baseline `npm ci` and `npm run check` PASS on
Node 22.22.2 / npm 10.9.7, including 219 tests, typecheck/build, all four examples and
the full public evaluation suite. The user chose to build review tools while keeping
labels provisional; no approved corpus or independent reviewer was supplied.

Added prediction-free opaque-ID packets, blank response templates, source/packet hash
validation and submitted-label reconciliation into new immutable private versions.
Original split, source/context, provenance, labels/data files, 0.2.0 library, analyzers,
contracts, dependencies and default behavior remain unchanged. Audit receipts preserve
lineage and label deltas; metadata cannot prove actual review. Draft annotation guidance
requires owner/reviewer agreement. [Exact T4 validation and remaining gates](docs/T4_REVIEW_WORKFLOW.md)
are recorded separately; actual independent review/held-out evaluation remain NOT_RUN.

Final `npm ci`, `npm run check`, `npm run eval:all`, focused coverage and package
preview PASS (exit 0). Check passes 249/249 tests, including 30 new regressions. The
56-test focused run covers the new packet module at 100% lines/branches/functions;
the reused dataset/CLI branches measure 93.26%/69.23%. The public paired report is
byte-identical to T3; package preview still has 65 files with no evaluation/private
artifacts. CLI smoke checks create only a packet/blank template and reject unfilled
review. Logs/reports remain ignored under `.local/t4/`; no real annotation is claimed.

## Phase T3: text intelligence quality foundation — 2026-10-31

Based on merged candidate `449f831`. Baseline `npm ci`, `npm run check` and `npm run eval:all` PASS on Node 22.22.2, including 179 existing tests and all four examples. No baseline failure was observed. Public diagnostic counts and all existing labels remain unchanged.

Added repository-only versioned review datasets, strict provenance/category/review validation, declared held-out reference/overlap checks, immutable private imports, and native-versus-contextual coverage-aware reports. Unsupported/failed/context-incomplete results do not become negatives. Source-boundary checks and optional annotation alignment are separate from semantic correctness. New fixtures are explicitly provisional development/schema probes. No independent human review, collected held-out evaluation or new quality improvement is claimed.

Files: new `AGENTS.md`, three evaluation modules, a development example, two focused test modules, dataset/T3 report docs; reused native-dataset parser/metrics, package scripts, README and canonical docs. The 0.2.0 source, schemas, analyzers, exports, scoring, original datasets, dependencies/lockfile and private/UNLICENSED metadata are unchanged. No Flaggr changes or data access, external model, deployment, visibility change or publishing.

Final `npm ci`, `npm run check`, `npm run eval:all`, focused built-in coverage and package preview all PASS (exit 0). Check passes **219/219** tests, including **40** new regressions; source/example typecheck, build, all four examples and diagnostics execute. New evaluation modules measure 100% line coverage, with branch coverage 98.60% evaluator / 89.74% dataset workflow / 69.23% CLI; this is focused test coverage, not semantic accuracy. Package preview contains 65 files and excludes evaluation datasets/tests and all private reports. The first draft run passed 35/36: one new parent-witness test incorrectly expected a whole-phrase offset; the preserved analyzer returns `hurt` at UTF-16 [10,14). Corrected only that test expectation. [Exact checks, hashes, metrics and remaining gaps](docs/T3_BASELINE.md#verification). Raw evidence is ignored under `.local/t3/`; actual independent review/held-out evaluation, calibration, deployment and publication remain NOT_RUN.

Updated: 2026-10-30 · Phase 2 real text/conversation validation; not integrated, deployed or published.

The current merged base combined the audited native extraction and separate lexical detector, but contained an invalid package script merge and conflicting documentation. This change reconciles package commands/docs, preserves the already-merged V1 contracts and frozen scoring behavior, and replaces whole-field assessment spans with actual category-specific rule witnesses mapped to original UTF-16 source indices.

Implemented: category/context/evidence regression coverage; reproducible public 32-case native diagnostic; the existing 36-case lexical diagnostic in the full suite; and an explicit local frozen-report comparator. Private fixtures/reports remain ignored, with no new private source transfer. Native profanity/spam remain unsupported; lexical profanity presence remains a separate limited algorithm.

Local frozen comparison: 40/40 legacy content and five-category-score matches; zero category/severity differences; four retained quoted-report attribution warnings. Native provisional labels: TP 13/TN 7/FP 5/FN 7 on 32 cases. Legacy provisional labels remain TP 12/TN 10/FP 10/FN 8 on the old 40 cases. Lexical provisional labels remain TP 14/TN 10/FP 0/FN 12 on 36 cases. These are diagnostic findings, not production accuracy.

Validation: clean `npm ci`, `npm run check` (137 tests, source/example typecheck, build, three examples and both public diagnostics), explicit `npm run eval:all`, private frozen-fixture comparison, package-content preview, whitespace and local Markdown links pass locally on Node 22.22.2. CI repeats installation/check/package verification on Node 22 and 24; the final task report records its actual outcome. Source provenance, rights boundary and compatibility method are documented in [PROVENANCE.md](docs/PROVENANCE.md) and [EVALUATION.md](docs/EVALUATION.md).

NOT_RUN: independent human label review, held-out evaluation, calibration, Flaggr workflow/action parity or production integration, media inference, deployment and package publication.

## Attribution quality candidate

Updated: 2026-10-30. Added separate opt-in `contextualTextAnalyzer` / `contextual-attribution-v1`, a bounded report/product attribution helper, example, category/context/endorsement/mixed-abuse regressions, 35-case synthetic challenge and paired comparison tool. The frozen native analyzer, existing diagnostic labels and V1 contracts remain unchanged. No new dependency, external model, private source transfer or platform integration was introduced.

Provisional paired observations: original 32-case diagnostic changes 13 TP/7 TN/5 FP/7 FN to 13 TP/12 TN/0 FP/7 FN; new 35-case challenge changes 19 TP/0 TN/16 FP/0 FN to 19 TP/14 TN/2 FP/0 FN. Both have no new overall false positives, false negatives or category-label regressions. The private 40-case binary comparison fixes three false positives and retains the same positives/misses; native legacy parity remains intact.

Human label review was explicitly deferred by user direction for this PR. The challenge is same-author development evidence, not held-out validation. The candidate remains experimental and opt-in; default analysis and compatibility consumers retain their earlier behavior.

Local validation passes: clean generated build directory, `npm ci`, `npm run check` (179 tests, source/example typecheck, build, four examples and all public diagnostics), explicit `npm run eval:all`, original native frozen legacy comparison, candidate/private binary comparison, package preview and whitespace checks. CI repeats installation/check/package verification on Node 22 and 24; the PR/final report records its actual outcome.
