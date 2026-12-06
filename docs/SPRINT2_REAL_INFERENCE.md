<!--
Company: EonHive Inc. | Title: Sprint 2 real inference readiness
Purpose: Record actual local execution, quality failures and activation gates.
Author: Stan Nesi | Created: 2026-12-05 | Updated: 2026-12-05
Notes: Vibe coded with Codex.
-->
# Real inference development path — 2026-12-05

Real local inference works through `createModelTextAnalyzer()`,
`createChatCompletionsClient()` and the existing T7B runner. The tested configuration
is **not qualified for moderation**: schema-valid responses missed clear harm in
development diagnostics. No default or heuristic changed.
No completed independent reviews of the 65-case packet are available.

## Selected development model

Use the already installed, owner-authorized **Qwen3-4B-Instruct-2507**, Ollama tag
`qwen3:4b-instruct-2507-q4_K_M`, Q4_K_M. Registry manifest/checkpoint digest:
`0edcdef34593eac1aa2be9c7d06c432dcf81945adca5eca2f27662c18f168ba0`.
The [publisher card](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507) specifies
Apache-2.0. The [Ollama entry](https://ollama.com/library/qwen3:4b-instruct-2507-q4_K_M)
identifies the quantized artifact. Local permission/provenance records remain private.
This is a general instruction model, not a validated moderation classifier.

It is a bounded first experiment because its approximately 2.5 GB artifact is already
installed on the Apple M1 / 16 GiB development machine. No new weights were downloaded.
Local serving avoids external content transfer and provider inference fees. Hardware,
electricity and operating costs were not measured; a monetary estimate is unavailable.
A hosted model could reduce local resource pressure, but would require separate
model/license, data-transfer, retention, access and cost approval. No hosted provider
was called. Gemma/Horizon results from earlier classification-only experiments do not
qualify either model for this exact evidence contract.

The isolated server was Ollama 0.40.18, loopback only, cloud disabled, context 8192,
parallelism 1, temperature 0. Node 22.22.2 / npm 10.9.7 executed the client. Short
public development inputs were used. Concurrent development work means timings are
observations of this run, not a controlled throughput or deployment capacity study.

## Optional client revision

`requestBoundSchema: true` selects `chat-json-v3`; omission preserves
`chat-json-v1` prompt behavior. Guided clients supply the schema in the system prompt
as well as `response_format`, binds invocation metadata/category count, and adds
literal UTF-16 word coordinates in the untrusted user payload. The complete coordinate
guide is omitted if it exceeds 256 segments or 16,384 UTF-8 bytes; source text is never
truncated or changed. Coordinates contain no classifications. A separate protocol
illustration explains positive evidence; it is a development prompt exposure.

The client never creates model findings, adjusts scores, repairs offsets, or substitutes
benign results. T7A's exact quote/identity/category/span/deadline validation is unchanged.
Explicit `responseFormat: 'json_object'` additionally selects the separate
`chat-json-object-v2` revision and requires `requestBoundSchema: true`. The server
constrains JSON syntax; Toxiply still requires the entire exact schema, identities,
category order, source quotes/spans and deadlines locally. No invalid result becomes
acceptable. This opt-in mode addresses a measured structured-decoding failure without
altering the original schema-constrained client or its default.
`model-json-v2` remains the adapter/base-prompt revision; the distinct client revision
participates in the analyzer fingerprint. Private manifests also freeze source hashes.
The [Ollama guidance](https://docs.ollama.com/capabilities/structured-outputs) recommends
showing the schema to the model; doing so does not establish semantic correctness.

PR #17 review found a caller-controlled request ID literal in the system schema.
Corrected clients omit that literal from the prompt while retaining the original
user payload, decoder identity constraint and strict output validation. The new
versions above distinguish this changed prompt. Historical real runs used
`chat-json-v2` / `chat-json-object-v1`; those manifests/reports remain immutable and
are rejected by the current live runner. Live execution of the corrected revisions
is NOT_RUN in this review. The observations below describe the historical runs.

## Frozen public development diagnostics

Dataset: `eval/model-adapter.v1.json`, SHA-256
`92d617253b5529c17fb667fff22b5ce4600a4e6116889a41ab8968621b8bdd46`.
These are public synthetic, exposed, provisionally labeled development cases, not
independent or held-out validation. No labels or thresholds changed.

Spam dataset: `eval/english-spam-scam.v1.json`, SHA-256
`94280d4d105f9ad240b3cfeb4fbb12a788da2ca1ef32044da28e600b937a87c7`.
The existing runner evaluates both client revisions on the same frozen inputs and
compares only jointly assessed category labels against unchanged deterministic
analyzers. Failures/unsupported coverage do not become benign negatives. Exact raw
reports, counts, latencies, source hashes and approval receipts stay private at the
owner's request; no private corpus or benchmark artifact is committed or packaged.

The schema-constrained development configuration missed clear harm despite valid
JSON. The spam run also produced accepted positive evidence and rejected invalid
source spans, establishing actual trained inference with strict validation rather
than canned responses. A controlled JSON-object probe recognized a direct threat
with exact validated evidence, motivating the separately versioned decoding option.
These are development observations, not independent accuracy or evidence relevance.

Exploratory calls showed positive findings with omitted evidence or incorrect offsets;
strict validation rejected them. A natural-language sanity probe recognized an explicit
threat, while the structured profile returned zero: the precise decoding/prompt cause
is not fully established. Do not transfer those free-text judgments into V1 results.

## Coverage and failure behavior

| Capability | Experimental profile | Qualification |
| --- | --- | --- |
| English five native categories | Explicitly requested in diagnostic | Failed quality gate; not independently validated |
| English spam/scam | Explicit experimental category | Diagnostic only; no verified fraud/intent claim |
| Parent/quote/reply semantics | `supportsContext: false` | Partial/unassessed where required; attribution not qualified |
| Other languages / absent `und` hint | Not configured | Unsupported, no inference |
| Profanity | Not supported by adapter | Unsupported; never a negative score |
| Images/audio/video/history/policy | Not implemented here | No capability claim |

Failed/invalid inference returns `failed` with no assessed findings or evidence.
Partial results retain explicit missing capabilities; they cannot enter a full-case
quality denominator. A completed response proves execution/validation, not safety.
Scores remain uncalibrated. Token usage, model CPU/GPU/RAM and cost remain null because
the string-only client does not expose reliable telemetry. Client RSS is not model RAM.

## Reproduce with approval

Use the existing [private configuration and runner procedure](MODEL_BENCHMARK.md).
Pin the artifact digest, authorization records, runtime, dataset/reference hashes,
`client.version: "chat-json-v3"` or `"chat-json-object-v2"`, base prompt revision/hash and the explicit English
category profile. Start an already installed Ollama model on loopback with
`OLLAMA_NO_CLOUD=1`; do not download a model or start inference merely by running CI.

```sh
npm ci
npm run build
node eval/run-model-benchmark.mjs run --execute \
  --config /private/path/config.json \
  --dataset /private/path/dataset.json \
  --output /private/path/reports
```

The runner freezes an immutable plan/report, caches each call for all paired baselines
and refuses config/hash mismatches. Keep configuration, approval receipts, raw outputs
and reports private. `eval:all` continues to run mocks only. No provider/model download,
public server, package publication or production switch is needed.

## Flaggr readiness and next bounded work

Sprint 2 separately prepares explicit injection of a V1 engine into Flaggr's existing
in-process SHADOW boundary. The old pinned package and five-category comparison remain
unchanged. Legacy bundles and source-action authorization stay authoritative. The
boundary does not convey spam scores, full model evidence or uncertainty into policy;
it is not a production cutover. Failed/partial results are unavailable comparisons.

Activation is blocked by failed model quality, unfinished independent 65-case reviews,
missing independent evidence-span/context/category qualification, calibration/threshold
review, failure/load/privacy/retention budgets and explicit activation approval.
Complete and adjudicate independent reviews before claiming reviewed metrics.

**Output-token budget implemented:** `maxOutputTokens` and its exact benchmark/client
version binding are now available; omission preserves uncapped behavior. A budget
requests a server limit but does not prove provider enforcement, prevent every
timeout or qualify a model. Token truncation remains a failed result.

**Next bounded experiment:** with the applicable explicit approval and a newly frozen
manifest, compare corrected guided revisions and selected `+max-tokens-N` budgets
against the original uncapped development references. Report all invocation outcomes,
exact-evidence failures, category errors and observed latency. Corrected-revision live
remeasurement is NOT_RUN in this integration review. Do not repair evidence, change
labels, add fallback scores, retrain or promote a default. Rollback omits the optional
guidance/decoding/token-budget settings and retains the existing legacy integration;
no stored schema, dependency, migration or model artifact needs replacement.
