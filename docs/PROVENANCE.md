# Native extraction provenance and validation

## Optional output-token budgets — 2026-12-06

The transport budget, manifest binding and regressions were independently authored
for this repository using existing TypeScript, Zod and Node facilities. Runtime model
weights and private benchmark reports remain outside the package. The optional cap
does not modify frozen algorithms, labels, V1 schemas or the existing license status.

## T7B benchmark preparation and T7A review

The runner/configuration/tests were independently authored with repository modules,
Zod and Node built-ins. No model weights, external/provider corpus, Flaggr/customer
data or private source was accessed/transferred. The owner explicitly selected
runner-only work because no approved real configuration exists. Existing synthetic
T7A fixtures are reused unchanged; mock authorization records are fictional test-only
declarations for loopback fixtures, never actual approval or independent evaluation.
The monotonic deadline repair versions the adapter as model-json-v2 without changing
strict output validation, deterministic algorithms, schemas, labels or dependencies.
See [actual scope and NOT_RUN limits](MODEL_BENCHMARK.md). No license/publication change.

## T7A independent adapter and fixture provenance

The typed model adapter, fetch transport, tests, example and canned diagnostic are
independently authored here using Zod and Node/platform APIs. No provider SDK, model
weights, external corpus, private Flaggr implementation or customer data was copied.
The reference follows the documented chat-completions/JSON-schema protocol; see
[T7A sources and limits](MODEL_TEXT_ANALYZER.md). All labels/responses are explicitly
synthetic provisional development fixtures, not actual model or reviewer predictions.
No model is installed, validated, licensed for redistribution or published by T7A.
Model usage rights and endpoint retention remain caller responsibilities. Existing
native source provenance, deterministic algorithms, schemas and package license persist.

## T6B independently authored attribution experiment

The separate spam/scam attribution wrapper, tests, synthetic contrasts and paired
runner are independently authored here using existing Toxiply modules, Zod and Node
built-ins. No Flaggr/private implementation, customer corpus or operational material
was read or transferred. All new labels are provisional development annotations.
Existing datasets, scorers, dependencies, V1 contracts and licensing are unchanged.
See [T6B](T6B_SPAM_ATTRIBUTION.md); no independent reviewer or held-out result is asserted.

Updated: 2026-10-30. Scope: owner-directed migration of EonHive's deterministic content modules into the independent Toxiply library. Package publication remains disabled (`private: true`, `UNLICENSED`); this extraction does not grant an open-source license or settle future distribution rights.

## Source audit

The source repository is `eonhive/flaggr`, frozen at `8f176ff7fad978f7f8f81f8daef8416ded4d6d6e`. Its source history attributes these modules to Stan Nesi, and its product canon identifies EonHive. No third-party copyright/license banners, vendored libraries, or LICENSE/COPYING/NOTICE files were found in this source scope. The owner explicitly selected native-analyzer extraction for this task. Attribution is retained in module headers and this record; no broader licensing claim is made.

| Source path | Destination | Source SHA-256 |
| --- | --- | --- |
| `services/toxiply-text/src/analyze-native-text.ts` | `src/native/text.ts` | `54edd9f46e4209cf0ac174605552f97828fd6babf7d05c96594557221462eb24` |
| `services/toxiply-conversation/src/analyze-conversation-evidence.ts` | `src/native/conversation.ts` | `7c2c1e36722cad30d63f4e83584d9a7cf875418b8a63fed97630dd06f1c0d747` |
| `services/toxiply-multilingual/src/prepare-multilingual-input.ts` | `src/native/language.ts` | `1852734d93b21f005d8dbca11bea0a3f53dbe5f8fa0fedd1f7635093a4a6df0a` |
| `services/toxiply-aggregator/src/aggregate-toxiply-signals.ts` | `src/native/fusion.ts` | `cdd426c5b1dcd216b326cdfcb0cadff57bf61c4f49427e1281b7ec1d5865f1ee` |

Changes are limited to independent local content types/imports, ESM suffixes, strict optional-type annotations, headers, native composition, and removal of provider-only inputs/fusion branches. Native pattern lists, scores, subtype/severity/confidence calculations, targeting, summaries and model versions are retained. Planner metadata uses `native-content-heuristic-v2` instead of claiming execution by Flaggr's router.

No Flaggr events/tenant/user/policy/action types, context stores, connectors, provider clients, source journals, database schema, runtime secrets, deployments or diagnostic datasets were moved. Existing public Phase 1 fixtures remain public fixtures; the new regression examples were authored for this repository. Unfinished English-profanity work in another checkout was not imported or modified.

## Parity method and observed result

A private local harness read the existing `social-comments-en-v1` diagnostic report directly from the Flaggr verification worktree. It supplied each case's text and bounded conversation context to the extracted native composition, and separately called the public `createAnalyzer(nativeTextAnalyzer)` path. Private examples/expected outputs were not copied here; the local evidence is ignored under `.local/`.

- **40/40 match**, zero differences in all six raw scores, subtype, severity, heuristic confidence, targeting, rationale, lane model versions, aggregator version, source modalities and external-use flag.
- All five public category scores also match their corresponding native baseline scores, with completed coverage for every valid English request.
- A separate 96-combination synthetic text/parent/quote/target/language-hint grid also matches the original native text facade on the listed content fields. It is compatibility regression coverage, not an independently labeled corpus or language-quality measurement.
- The planner identifier is intentionally different. Media, external-provider behavior, Flaggr policy/rules/decisions, platform context, persistence and source actions were not compared or enabled.
- Dataset SHA-256: `46f5d453c899b0c6c8b104ab752bb37839ca1e246168e03bedd74a99febac652`.
- The unchanged provisional labels produce TP 12, TN 10, FP 10, FN 8. These deliberately difficult synthetic cases are not production accuracy, calibration, held-out validation or independent label review.

For another parity run, use the frozen source revision and dataset hash above, retain the raw content fields unchanged, compare the listed content fields, and exclude the intentionally changed planner identifier. Validate the public five-category scores separately. Do not retune examples, labels or keyword exceptions to make the comparison pass. Keep private inputs and reports outside public commits.

## Current limits and remaining gates

Only the extracted native content path is preserved. The public result contract exposes category scores, evidence, coverage and composite analyzer provenance. Internal compatibility details are not an additional public API; Phase 3 must define/test their mapping before replacing Flaggr's stored `ToxiplySignals`/decision behavior.

The original extraction used whole assessed fields as evidence. The rule-level evidence update below replaces that representation without changing scores. Context processing remains heuristic and may misattribute criticism/quotes. Language preparation is pass-through, not detection or translation. English and unknown-language execution are explicit opt-ins, not measured multilingual support. Profanity, spam/scam, pixels, OCR, speech recognition, acoustic analysis and video remain unimplemented by this adapter.

Independent label review and a separate realistic held-out corpus are **NOT_RUN**. There is no model-quality improvement, safety automation, Flaggr cutover, deployment, npm release, or live source acceptance claim. These gates remain prerequisites for later production use. Keep the legacy Flaggr runtime available during future shadow comparison and preserve its latest audit/journal data during rollback.

## Rule-level evidence and reproducible evaluation update

The 2026-10-30 text-validation task studies the authorized legacy diagnostic and modifies only the extraction already present in this public repository. It transfers no additional private source, fixture text, customer content, credential or operational report. The earlier source hashes describe the initial extraction; `src/native/text.ts` now additionally records actual rule matches. Matching rules, numeric scores and internal content semantics remain unchanged.

`src/native/evidence.ts` maps normalized match coordinates to original source fields across trimming and Unicode lowercase expansion. The adapter assigns witnesses to relevant positive categories and fails rather than manufacturing a missing span. Unrelated quote fields are no longer evidence for every finding. The new composite version is `native-content-heuristic-v2.evidence-v1`; frozen scoring-lane versions remain unchanged. This improves structural provenance, not semantic accuracy or author-intent attribution.

`eval/compare-legacy.mjs` compares the original internal content envelope separately from portable V1 categories. Actual local run: 40/40 content-field and public-score matches, zero category/severity differences, zero unsupported cases, four quoted-report false-positive attribution warnings. Planner identity and public rule-level evidence are intentional differences. Subtype/severity/targeting/escalation/confidence labels remain internal concepts that public V1 does not expose; no incomplete shape conversion is performed.

The frozen input/report and complete comparison are retained only under ignored `.local/phase2-text-validation/`. The saved legacy report records a dirty development checkout and runtime hashes; freezing that report does not prove a clean source-revision reproduction. This task compares its exact frozen outputs and records its file hash, without claiming a new live legacy runtime run. Public harness tests use independent synthetic probes and never claim those are private legacy fixtures.

The new public 32-case native diagnostic has explicit provisional category labels and records TP 13/TN 7/FP 5/FN 7; the original private 40-case labels retain TP 12/TN 10/FP 10/FN 8. These sets answer different comparisons and must not be used to claim percentage improvements. See [EVALUATION.md](EVALUATION.md) for definitions, reproducible commands and remaining human review.

## Attribution quality candidate

The new contextual attribution grammar, candidate wrapper, tests and 35-case challenge were authored independently for this public repository. They call the already-audited local native analyzer and introduce no private source, dataset transfer, model asset or new dependency. The frozen native extraction and both earlier diagnostic files remain unchanged.

`contextual_content` / `contextual-attribution-v1` intentionally changes classification on narrowly recognized reports and product criticism. It does not claim raw legacy parity, new severity metadata or a legacy-shape mapping. The existing native comparator still matches all 40 frozen legacy cases. A separate private paired run on those same provisional legacy labels records baseline TP 12/TN 10/FP 10/FN 8 and candidate TP 12/TN 13/FP 7/FN 8, with no new false positives or false negatives. Complete private comparison output remains ignored under `.local/contextual-quality/`; category ground truth was not invented from binary legacy labels.

The existing 32-case diagnostic and new 35-case challenge are development evidence only. Same-author challenge creation and prior exposure to development/legacy examples preclude a held-out or independent-evaluation claim. The user chose to keep labels provisional for this PR; human review, a separately labeled held-out corpus and production calibration remain NOT_RUN. Existing ownership/publication metadata stays private/UNLICENSED.

## Phase T3 quality infrastructure

The review-dataset validator/importer, coverage-aware evaluator, CLI, tests and
development format example are independently authored for this repository. They reuse
the current public analyzers, Zod and Node built-ins. No Flaggr package, private customer
data, fixture, source or operational report was accessed or transferred for this task.
The example's implied-threat text intentionally reuses an already exposed public
development case with the same positive labels. It is not a fresh or held-out corpus.
Human-review declarations in tests are fictional schema probes, not real evaluation.

Existing diagnostic/challenge bytes, source heuristics, analyzer versions and analysis
schemas remain unchanged. The new tooling maps old diagnostic metadata conservatively
in memory without modifying original labels or hashes; unrecorded legacy visibility
defaults to private. Nonpublic imports/raw reports remain ignored or outside Git.
No independently reviewed or held-out result is asserted. [Dataset workflow](TEXT_EVALUATION_DATASETS.md)
and [T3 public baseline](T3_BASELINE.md) distinguish declarations, structural evidence,
development findings and remaining quality gates. The package remains private and
UNLICENSED, with no publication, visibility or licensing change.

## Phase T4 annotation workflow

The prediction-free packet/template generator, hash-bound response reconciler, tests
and provisional guidance are independently authored here using current evaluation
contracts, Zod and Node built-ins. No private Flaggr source, fixtures, customer content
or report was accessed or transferred. No new corpus or real reviewer is supplied.
Tests use explicitly fictional declarations in temporary files, not actual human labels.
Original datasets, heuristics, contracts, dependencies and licensing are unchanged.
See [handoff rules](TEXT_ANNOTATION_REVIEW.md) for permission/independence obligations
and [verification](T4_REVIEW_WORKFLOW.md) for actual checks and remaining NOT_RUN gates.

## Phase T6A optional English spam/scam capability

The new finite English cue grammar, optional analyzer factory, example, tests and
48-case development diagnostic were independently authored here with Codex on
2026-11-11. No Flaggr implementation, customer text, private dataset, model asset or
external source was accessed/copied. The diagnostic's `1.0.0` bytes hash to
`94280d4d105f9ad240b3cfeb4fbb12a788da2ca1ef32044da28e600b937a87c7`;
its source kind is public synthetic development and every label is provisional.
Same-author examples and known errors do not establish independent quality evidence.

The new factory alone is added to public exports. Existing source modules, V1 schemas,
analyzer versions, data files, dependencies and distribution metadata are unchanged.
Evaluation reuses repository-only T3 tools and is excluded from npm package contents.
There is no network lookup, persistence, Flaggr integration, policy, action or promotion.
[The T6A specification/report](ENGLISH_SPAM_SCAM.md) separates structurally valid
source evidence from semantic attribution and records the known quote/negation/evasion
errors. Actual independent review and held-out validation remain unperformed; this
separate feature does not assert that T5's missing records have been supplied.
