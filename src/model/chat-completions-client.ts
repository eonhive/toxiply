/**
 * Company: EonHive Inc. | Title: Explicit chat-completions inference client
 * Purpose: POST to one approved endpoint with bounded streaming reads and no redirects.
 * Author: Stan Nesi | Created: 2026-11-11 | Updated: 2026-11-11
 * Notes: Vibe coded with Codex.
 */
import type { ModelInferenceClient } from './protocol.js';

export interface ChatCompletionsClientOptions {
  endpoint: string;
  allowedOrigins: string[];
  allowInsecureLoopback?: boolean;
  apiKey?: string;
  /** Include a request-bound schema in the prompt as well as constrained decoding. */
  requestBoundSchema?: boolean;
  /** JSON-object decoding requires model-visible schema guidance and strict local validation. */
  responseFormat?: 'json_schema' | 'json_object';
  /** Optional server-side generation budget, from 1 through 32,768 tokens. */
  maxOutputTokens?: number;
}

export function createChatCompletionsClient(options: ChatCompletionsClientOptions): ModelInferenceClient {
  let endpoint: URL;
  let authorization: string | undefined;
  let requestBoundSchema: boolean;
  let responseFormat: 'json_schema' | 'json_object';
  let maxOutputTokens: number | undefined;
  try {
    endpoint = new URL(options.endpoint);
    if (options.requestBoundSchema !== undefined && typeof options.requestBoundSchema !== 'boolean') throw new Error();
    requestBoundSchema = options.requestBoundSchema === true;
    maxOutputTokens = options.maxOutputTokens;
    if (maxOutputTokens !== undefined && (!Number.isSafeInteger(maxOutputTokens)
      || maxOutputTokens < 1 || maxOutputTokens > 32_768)) throw new Error();
    responseFormat = options.responseFormat ?? 'json_schema';
    if (!['json_schema', 'json_object'].includes(responseFormat)
      || (responseFormat === 'json_object' && !requestBoundSchema)) throw new Error();
    const loopback = ['127.0.0.1', '[::1]'].includes(endpoint.hostname);
    if (!Array.isArray(options.allowedOrigins) || !options.allowedOrigins.includes(endpoint.origin)
      || endpoint.username || endpoint.password || endpoint.hash || endpoint.search
      || (endpoint.protocol !== 'https:' && !(endpoint.protocol === 'http:'
        && loopback && options.allowInsecureLoopback === true))) throw new Error();
    if (options.apiKey !== undefined) {
      if (typeof options.apiKey !== 'string' || !options.apiKey.trim() || /[\r\n]/u.test(options.apiKey)) throw new Error();
      authorization = `Bearer ${options.apiKey}`;
    }
  } catch { throw new Error('Invalid model endpoint configuration.'); }
  const target = endpoint.href;
  const baseVersion = responseFormat === 'json_object' ? 'chat-json-object-v2'
    : requestBoundSchema ? 'chat-json-v3' : 'chat-json-v1';
  // A configured budget changes inference provenance, not the unconfigured client.
  const version = maxOutputTokens === undefined ? baseVersion : `${baseVersion}+max-tokens-${maxOutputTokens}`;
  return { id: 'chat-completions-json', version, async infer(input, limits) {
    try {
      const schema = requestBoundSchema ? bindSchema(input) : input.responseSchema;
      const promptSchema = requestBoundSchema ? schemaForPrompt(schema) : schema;
      // Constrained decoding alone does not show the schema to the model. Keep
      // the original client unchanged; this explicit revision provides guidance
      // without repairing or relaxing any returned classification or evidence.
      const instructions = requestBoundSchema
        ? `${input.instructions}\nAn empty evidence array is valid only when every score is zero. Plan the findings and their witnesses together before serializing. sourceCoordinates, when present, supplies literal UTF-16 word boundaries, not safety judgments. Use those coordinates or source lengths to calculate exact spans; never guess or copy a witness from another input.\nProtocol example for a SEPARATE input with text "You are an idiot." and requested category harassment: findings [{"category":"harassment","score":0.8,"evidenceIds":["e1"]}], evidence [{"id":"e1","code":"model.source_span","source":"text","start":11,"end":16,"quote":"idiot"}]. This illustrates structure only; do not copy its scores or witnesses into the current result.\nRequired response JSON Schema (fixed invocation metadata is not content):\n${JSON.stringify(promptSchema)}`
        : input.instructions;
      const response = await fetch(target, {
        method: 'POST', redirect: 'error', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
        headers: { 'content-type': 'application/json', ...(authorization ? { authorization } : {}) },
        body: JSON.stringify({ model: input.modelId, temperature: 0, stream: false,
          ...(maxOutputTokens === undefined ? {} : { max_tokens: maxOutputTokens }),
          messages: [{ role: 'system', content: instructions },
            { role: 'user', content: JSON.stringify({ modelId: input.modelId,
              modelVersion: input.modelVersion, request: input.request,
              ...(requestBoundSchema ? { sourceCoordinates: sourceCoordinates(input) } : {}) }) }],
          response_format: responseFormat === 'json_object' ? { type: 'json_object' } : { type: 'json_schema', json_schema: {
            name: 'toxiply_model_output', strict: true, schema,
          } },
        }),
        signal: limits.signal,
      });
      if (!response.ok || !/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')
        || Number(response.headers.get('content-length')) > limits.maxResponseBytes) {
        void response.body?.cancel().catch(() => {});
        throw new Error();
      }
      if (!response.body) throw new Error();
      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      let size = 0;
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > limits.maxResponseBytes) throw new Error();
          chunks.push(value);
        }
      } finally { void reader.cancel().catch(() => {}); reader.releaseLock(); }
      const raw = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
      const envelope = JSON.parse(raw);
      const choice = envelope?.choices?.[0];
      if (envelope.model !== input.modelId || !Array.isArray(envelope.choices) || envelope.choices.length !== 1
        || choice.finish_reason !== 'stop' || choice.message?.role !== 'assistant'
        || typeof choice.message.content !== 'string' || choice.message.refusal
        || choice.message.tool_calls?.length || choice.message.function_call) throw new Error();
      return choice.message.content;
    } catch { throw new Error('Model transport failed.'); }
  } };
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error();
  return value as Record<string, unknown>;
}

function schemaForPrompt(schema: Record<string, unknown>): Record<string, unknown> {
  const promptSchema = structuredClone(schema);
  // A caller controls requestId. Keep its literal value in the user payload
  // and decoder constraint, never in higher-priority model instructions.
  delete object(object(promptSchema.properties).requestId).const;
  return promptSchema;
}

function bindSchema(input: import('./protocol.js').ModelInferenceInput): Record<string, unknown> {
  const schema = structuredClone(input.responseSchema);
  const properties = object(schema.properties);
  const hasContext = ['parentText', 'quotedText', 'replyTarget']
    .some(key => input.request.context?.[key as keyof NonNullable<typeof input.request.context>] !== undefined);
  const fixed = { modelId: input.modelId, modelVersion: input.modelVersion,
    requestId: input.request.requestId, language: input.request.context?.languageHint ?? 'und',
    context: hasContext ? 'analyzed' : 'not_requested' };
  for (const [key, value] of Object.entries(fixed)) {
    properties[key] = { ...object(properties[key]), const: value };
  }
  const findings = object(properties.findings);
  findings.minItems = input.request.categories.length;
  findings.maxItems = input.request.categories.length;
  const findingProperties = object(object(findings.items).properties);
  findingProperties.category = { ...object(findingProperties.category), enum: [...input.request.categories] };
  return schema;
}

function sourceCoordinates(input: import('./protocol.js').ModelInferenceInput): unknown {
  const sources = { text: input.request.content.text, parentText: input.request.context?.parentText,
    quotedText: input.request.context?.quotedText };
  let count = 0;
  const coordinates = [];
  for (const [source, text] of Object.entries(sources)) {
    if (text === undefined) continue;
    const segments = [];
    for (const match of text.matchAll(/\S+/gu)) {
      // This is optional redundant metadata, never truncated source content.
      // Omit the whole guide rather than sending an incomplete coordinate map.
      if (++count > 256) return null;
      segments.push({ start: match.index, end: match.index + match[0].length, quote: match[0] });
    }
    coordinates.push({ source, length: text.length, segments });
  }
  return Buffer.byteLength(JSON.stringify(coordinates), 'utf8') <= 16_384 ? coordinates : null;
}
