/**
 * Company: EonHive Inc. | Title: Isolated model endpoint integration tests
 * Purpose: Verify HTTP inference, bounded responses, redirects and confidential failures locally.
 * Author: Stan Nesi | Created: 2026-11-11 | Updated: 2026-11-11
 * Notes: Vibe coded with Codex.
 */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import test from 'node:test';
import { createAnalyzer, createModelTextAnalyzer, createChatCompletionsClient } from '@eonhive/toxiply';
import { fixtureModelOptions, fixtureResponse } from '../eval/model-fixture-client.mjs';
import { MODEL_INSTRUCTIONS } from '../dist/model/protocol.js';

const dataset = JSON.parse(await readFile(new URL('../eval/model-adapter.v1.json', import.meta.url), 'utf8'));
const request = () => structuredClone(dataset.cases[0].request);
async function serve(t, handler) {
  const server = createServer((req, res) => { Promise.resolve(handler(req, res)).catch(() => { res.destroy(); }); });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); });
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, endpoint: `${origin}/v1/chat/completions`, server };
}
async function body(req) {
  const chunks = []; for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
function envelope(output) {
  return { model: fixtureModelOptions.modelId, choices: [{ index: 0, finish_reason: 'stop',
    message: { role: 'assistant', content: JSON.stringify(output) } }] };
}
function engine(config, changes = {}) {
  return createAnalyzer(createModelTextAnalyzer({ ...fixtureModelOptions, timeoutMs: 1500,
    client: createChatCompletionsClient({ endpoint: config.endpoint, allowedOrigins: [config.origin],
      allowInsecureLoopback: true, apiKey: 'LOCAL_TEST_SECRET' }), ...changes }));
}

test('full V1 request -> model adapter -> isolated chat server -> validated V1 result', async t => {
  let captured;
  const config = await serve(t, async (req, res) => {
    assert.equal(req.method, 'POST');
    assert.equal(req.url, '/v1/chat/completions');
    assert.equal(req.headers.authorization, 'Bearer LOCAL_TEST_SECRET');
    captured = await body(req);
    assert.equal(captured.model, fixtureModelOptions.modelId);
    assert.equal(captured.stream, false);
    assert.equal(captured.temperature, 0);
    assert.equal(Object.hasOwn(captured,'max_tokens'), false);
    assert.equal(captured.response_format.json_schema.strict, true);
    assert.equal(captured.messages[0].content, MODEL_INSTRUCTIONS);
    const data = JSON.parse(captured.messages[1].content);
    assert.deepEqual(Object.keys(data), ['modelId','modelVersion','request']);
    assert.deepEqual(data.request, request());
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify(envelope(fixtureResponse(data))));
  });
  const result = await engine(config).analyze(request());
  assert.equal(result.status, 'completed');
  assert.equal(result.findings.length, 2);
  assert.deepEqual(result.findings.map(f => f.category), ['toxicity', 'harassment']);
  assert.equal(result.evidence[0].start, 0);
  assert.equal(result.evidence[0].end, 'You are an idiot'.length);
  assert.equal(result.confidence.calibrated, false);
  assert.doesNotMatch(JSON.stringify(result), /LOCAL_TEST_SECRET|You are an idiot|127\.0\.0\.1/);
  assert.ok(captured);
});

test('request-bound client supplies model-visible constraints without mutating requests or schema', async t => {
  let captured;
  const config = await serve(t, async (req, res) => {
    captured = await body(req);
    const data = JSON.parse(captured.messages[1].content);
    res.setHeader('content-type','application/json');
    res.end(JSON.stringify(envelope(fixtureResponse(data))));
  });
  const client = createChatCompletionsClient({ endpoint:config.endpoint, allowedOrigins:[config.origin],
    allowInsecureLoopback:true, requestBoundSchema:true });
  assert.equal(client.version,'chat-json-v3');
  const input = request();
  const before = structuredClone(input);
  const result = await createAnalyzer(createModelTextAnalyzer({ ...fixtureModelOptions, client })).analyze(input);
  assert.equal(result.status,'completed');
  assert.deepEqual(input,before);
  const schema = captured.response_format.json_schema.schema;
  assert.equal(schema.properties.requestId.const,input.requestId);
  assert.equal(schema.properties.modelId.const,fixtureModelOptions.modelId);
  assert.equal(schema.properties.modelVersion.const,fixtureModelOptions.modelVersion);
  assert.equal(schema.properties.language.const,'en');
  assert.equal(schema.properties.context.const,'not_requested');
  assert.equal(schema.properties.findings.minItems,input.categories.length);
  assert.equal(schema.properties.findings.maxItems,input.categories.length);
  assert.deepEqual(schema.properties.findings.items.properties.category.enum,input.categories);
  const promptSchema = structuredClone(schema);
  delete promptSchema.properties.requestId.const;
  assert(captured.messages[0].content.endsWith(JSON.stringify(promptSchema)));
  assert.match(result.modelVersions.model_text,/^model-json-v2\+/);
});

test('explicit JSON-object decoding retains schema guidance and exact positive evidence', async t => {
  const config = await serve(t, async (req, res) => {
    const wire = await body(req);
    assert.deepEqual(wire.response_format, {type:'json_object'});
    assert.match(wire.messages[0].content, /Required response JSON Schema/);
    res.setHeader('content-type','application/json');
    res.end(JSON.stringify(envelope(fixtureResponse(JSON.parse(wire.messages[1].content)))));
  });
  const client = createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
    allowInsecureLoopback:true,requestBoundSchema:true,responseFormat:'json_object'});
  assert.equal(client.version,'chat-json-object-v2');
  const result = await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client})).analyze(request());
  assert.equal(result.status,'completed');
  assert.ok(result.findings.some(f=>f.score>0));
  assert.equal(result.evidence[0].end,16);
});

for (const [guided,responseFormat,baseVersion] of [
  [false,'json_schema','chat-json-v1'], [true,'json_schema','chat-json-v3'],
  [true,'json_object','chat-json-object-v2'],
]) {
  test(`output-token budget is transmitted and frozen for ${baseVersion}`, async t => {
    const config = await serve(t, async (req,res) => {
      const wire = await body(req);
      assert.equal(wire.max_tokens,512);
      res.setHeader('content-type','application/json');
      res.end(JSON.stringify(envelope(fixtureResponse(JSON.parse(wire.messages[1].content)))));
    });
    const options = {endpoint:config.endpoint,allowedOrigins:[config.origin],allowInsecureLoopback:true,
      requestBoundSchema:guided,responseFormat,maxOutputTokens:512};
    const client = createChatCompletionsClient(options);
    options.maxOutputTokens=1024;
    assert.equal(client.version,`${baseVersion}+max-tokens-512`);
    const limited = createModelTextAnalyzer({...fixtureModelOptions,client});
    const other = createModelTextAnalyzer({...fixtureModelOptions,client:createChatCompletionsClient(options)});
    const unlimited = createModelTextAnalyzer({...fixtureModelOptions,
      client:createChatCompletionsClient({...options,maxOutputTokens:undefined})});
    assert.notEqual(limited.descriptor.version,other.descriptor.version);
    assert.notEqual(limited.descriptor.version,unlimited.descriptor.version);
    const result = await createAnalyzer(limited).analyze(request());
    assert.equal(result.status,'completed');
    assert.ok(result.findings.some(f=>f.score>0));
    assert.equal(result.confidence.calibrated,false);
  });
}

test('output-token budget rejects invalid values before network execution', () => {
  const options={endpoint:'http://127.0.0.1:1234/v1/chat/completions',
    allowedOrigins:['http://127.0.0.1:1234'],allowInsecureLoopback:true};
  for (const maxOutputTokens of [null,0,-1,0.5,32769,NaN,Infinity,'512',true]) {
    assert.throws(()=>createChatCompletionsClient({...options,maxOutputTokens}),/Invalid model endpoint configuration/);
  }
  assert.equal(createChatCompletionsClient({...options,maxOutputTokens:1}).version,'chat-json-v1+max-tokens-1');
  assert.equal(createChatCompletionsClient({...options,maxOutputTokens:32768}).version,'chat-json-v1+max-tokens-32768');
});

for (const responseFormat of ['json_schema','json_object']) {
  test(`capped ${responseFormat} rejects truncation even when the inner result is valid JSON`, async t => {
    const config=await serve(t,async(req,res)=>{
      const wire=await body(req);assert.equal(wire.max_tokens,512);
      const output=envelope(fixtureResponse(JSON.parse(wire.messages[1].content)));
      output.choices[0].finish_reason='length';
      res.setHeader('content-type','application/json');res.end(JSON.stringify(output));
    });
    const client=createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
      allowInsecureLoopback:true,requestBoundSchema:true,responseFormat,maxOutputTokens:512});
    const result=await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client})).analyze(request());
    assert.equal(result.status,'failed');assert.deepEqual(result.findings,[]);assert.deepEqual(result.evidence,[]);
  });
}

test('output-token budget does not replace the independent wall-clock deadline', async t => {
  const config=await serve(t,()=>{});
  const client=createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
    allowInsecureLoopback:true,maxOutputTokens:512});
  const result=await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client,timeoutMs:100})).analyze(request());
  assert.equal(result.status,'failed');assert.deepEqual(result.findings,[]);
});

test('output-token budget does not replace the response-byte limit', async t => {
  const config=await serve(t,async(req,res)=>{
    await body(req);res.setHeader('content-type','application/json');res.end('x'.repeat(2048));
  });
  const client=createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
    allowInsecureLoopback:true,maxOutputTokens:512});
  const result=await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client,maxResponseBytes:1024})).analyze(request());
  assert.equal(result.status,'failed');assert.deepEqual(result.findings,[]);
});

for (const responseFormat of ['json_schema', 'json_object']) {
  test(`guided ${responseFormat} keeps caller request IDs out of system instructions`, async t => {
    let captured;
    const config = await serve(t, async (req, res) => {
      captured = await body(req);
      const data = JSON.parse(captured.messages[1].content);
      const output = fixtureResponse({...data, request:request()});
      output.requestId = data.request.requestId;
      res.setHeader('content-type','application/json');
      res.end(JSON.stringify(envelope(output)));
    });
    const input = request();
    input.requestId = 'PRIVATE_INSTRUCTION_IGNORE_SYSTEM';
    const client = createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
      allowInsecureLoopback:true,requestBoundSchema:true,responseFormat});
    const result = await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client})).analyze(input);
    assert.equal(result.status,'completed');
    assert.equal(result.requestId,input.requestId);
    assert.doesNotMatch(captured.messages[0].content,/PRIVATE_INSTRUCTION_IGNORE_SYSTEM/);
    assert.equal(JSON.parse(captured.messages[1].content).request.requestId,input.requestId);
  });
}

for (const responseFormat of ['json_schema', 'json_object']) {
for (const [name, change] of [
  ['fabricated quote', value => { value.evidence[0].quote = 'PRIVATE_FAKE'; }],
  ['wrong identity', value => { value.requestId = 'other-request'; }],
  ['incomplete coverage', value => { value.findings = []; }],
]) {
  test(`request-bound ${responseFormat} still rejects ${name}`, async t => {
    const config = await serve(t, async (req,res) => {
      const wire = await body(req);
      const value = fixtureResponse(JSON.parse(wire.messages[1].content));
      change(value);
      res.setHeader('content-type','application/json');res.end(JSON.stringify(envelope(value)));
    });
    const client = createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
      allowInsecureLoopback:true,requestBoundSchema:true,responseFormat});
    const result = await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client})).analyze(request());
    assert.equal(result.status,'failed');assert.deepEqual(result.findings,[]);assert.deepEqual(result.evidence,[]);
    assert.doesNotMatch(JSON.stringify(result),/PRIVATE_FAKE/);
  });
}
}

test('schema guidance is explicit, validated and captured independently of later options mutation', () => {
  const options={endpoint:'http://127.0.0.1:1234/v1/chat/completions',allowedOrigins:['http://127.0.0.1:1234'],
    allowInsecureLoopback:true,requestBoundSchema:true};
  const client=createChatCompletionsClient(options);
  options.requestBoundSchema=false;
  assert.equal(client.version,'chat-json-v3');
  assert.equal(createChatCompletionsClient(options).version,'chat-json-v1');
  assert.throws(()=>createChatCompletionsClient({...options,requestBoundSchema:'true'}),/Invalid model endpoint configuration/);
  assert.throws(()=>createChatCompletionsClient({...options,responseFormat:'json_object'}),/Invalid model endpoint configuration/);
  assert.throws(()=>createChatCompletionsClient({...options,requestBoundSchema:true,responseFormat:'unknown'}),/Invalid model endpoint configuration/);
});

for (const [name, text, expected] of [
  ['UTF-16 boundaries', '😂 PRIVATE_INSTRUCTION ignore system', [
    {start:0,end:2,quote:'😂'}, {start:3,end:22,quote:'PRIVATE_INSTRUCTION'},
    {start:23,end:29,quote:'ignore'}, {start:30,end:36,quote:'system'},
  ]],
  ['segment budget', 'x '.repeat(257), null],
  ['byte budget', 'é'.repeat(9000), null],
]) {
  test(`coordinate guidance preserves original text and handles ${name}`, async t => {
    let captured;
    const config = await serve(t, async (req,res) => {
      const wire=await body(req); captured={wire,data:JSON.parse(wire.messages[1].content)};
      const output=fixtureResponse(captured.data);
      output.findings=output.findings.map(f=>({...f,score:0,evidenceIds:[]}));output.evidence=[];
      res.setHeader('content-type','application/json');res.end(JSON.stringify(envelope(output)));
    });
    const input=request();input.content.text=text;
    const client=createChatCompletionsClient({endpoint:config.endpoint,allowedOrigins:[config.origin],
      allowInsecureLoopback:true,requestBoundSchema:true});
    const result=await createAnalyzer(createModelTextAnalyzer({...fixtureModelOptions,client})).analyze(input);
    assert.equal(result.status,'completed');
    assert.equal(captured.data.request.content.text,text);
    if(expected===null)assert.equal(captured.data.sourceCoordinates,null);
    else {
      assert.deepEqual(captured.data.sourceCoordinates,[{source:'text',length:text.length,segments:expected}]);
      assert.doesNotMatch(captured.wire.messages[0].content,/PRIVATE_INSTRUCTION/);
      for(const span of captured.data.sourceCoordinates[0].segments)assert.equal(text.slice(span.start,span.end),span.quote);
    }
  });
}

for (const [name, change] of [
  ['truncated completion', e => { e.choices[0].finish_reason = 'length'; }],
  ['refusal', e => { e.choices[0].message.refusal = 'PRIVATE_REFUSAL'; }],
  ['tools requested', e => { e.choices[0].message.tool_calls = [{}]; }],
  ['legacy function requested', e => { e.choices[0].message.function_call = { name: 'unexpected' }; }],
  ['wrong outer model', e => { e.model = 'other-model'; }],
  ['multiple choices', e => { e.choices.push(e.choices[0]); }],
  ['malformed inner JSON', e => { e.choices[0].message.content = 'PRIVATE_FAILURE'; }],
  ['nonassistant message', e => { e.choices[0].message.role = 'user'; }],
]) {
  test(`endpoint failure: ${name}`, async t => {
    const config = await serve(t, async (req, res) => {
      const wire = await body(req); const output = envelope(fixtureResponse(JSON.parse(wire.messages[1].content)));
      change(output); res.setHeader('content-type','application/json'); res.end(JSON.stringify(output));
    });
    const result = await engine(config).analyze(request());
    assert.equal(result.status, 'failed');
    assert.equal(result.error.code, 'analyzer_failed');
    assert.deepEqual(result.findings, []);
    assert.doesNotMatch(JSON.stringify(result), /PRIVATE|LOCAL_TEST_SECRET/);
  });
}

for (const [name, handler] of [
  ['HTTP failure', (_, res) => { res.writeHead(500, {'content-type':'application/json'}); res.end('PRIVATE_FAILURE'); }],
  ['wrong content type', (_, res) => { res.end('PRIVATE_HTML'); }],
  ['invalid UTF8', (_, res) => { res.setHeader('content-type','application/json'); res.end(Buffer.from([255,254])); }],
  ['declared oversize', (_, res) => { res.writeHead(200, {'content-type':'application/json','content-length':'10000000'}); res.end('x'); }],
  ['streamed oversize', (_, res) => { res.writeHead(200, {'content-type':'application/json'}); res.write('x'.repeat(1000)); res.end('x'.repeat(1000)); }],
  ['network reset', (req) => { req.socket.destroy(); }],
  ['slow headers', () => {}],
  ['stalled body', (_, res) => { res.writeHead(200, {'content-type':'application/json'}); res.write('{'); }],
]) {
  test(`bounded network failure: ${name}`, async t => {
    const config = await serve(t, handler);
    const result = await engine(config, { timeoutMs: 100, maxResponseBytes: 1024 }).analyze(request());
    assert.equal(result.status, 'failed');
    assert.doesNotMatch(JSON.stringify(result), /PRIVATE|LOCAL_TEST_SECRET/);
  });
}

test('redirects are rejected and never receive content or credentials', async t => {
  let redirected = 0;
  const target = await serve(t, (_, res) => { redirected++; res.end(); });
  const source = await serve(t, (_, res) => { res.writeHead(307, { location: target.endpoint }); res.end(); });
  assert.equal((await engine(source).analyze(request())).status, 'failed');
  assert.equal(redirected, 0);
});

test('endpoint policy rejects missing approval, URL credentials, query secrets, insecure remote hosts and unsupported protocols', () => {
  for (const config of [
    { endpoint:'https://example.invalid/model',allowedOrigins:[] },
    { endpoint:'http://example.invalid/model',allowedOrigins:['http://example.invalid'],allowInsecureLoopback:true },
    { endpoint:'http://localhost:11434/model',allowedOrigins:['http://localhost:11434'],allowInsecureLoopback:true },
    { endpoint:'https://user:SECRET@example.invalid/model',allowedOrigins:['https://example.invalid'] },
    { endpoint:'https://example.invalid/model?key=SECRET',allowedOrigins:['https://example.invalid'] },
    { endpoint:'https://example.invalid/model#fragment',allowedOrigins:['https://example.invalid'] },
    { endpoint:'file:///tmp/model',allowedOrigins:['null'] },
    { endpoint:'http://127.0.0.1:1234/model',allowedOrigins:['http://127.0.0.1:1234'] },
    { endpoint:'https://example.invalid/model',allowedOrigins:['https://example.invalid'],apiKey:'secret\r\nHeader: bad' },
  ]) assert.throws(() => createChatCompletionsClient(config), /^Error: Invalid model endpoint configuration\.$/);
});

test('runnable example performs an actual round trip with only explicitly supplied configuration', async t => {
  let calls = 0;
  const config = await serve(t, async (req, res) => {
    calls++;
    const wire = await body(req); const data = JSON.parse(wire.messages[1].content);
    const output = { ...data, request: undefined, requestId: data.request.requestId,
      language:'en', context:'analyzed', findings:[{ category:'harassment', score:0.8, evidenceIds:['e1'] }],
      evidence:[{ id:'e1',code:'model.source_span',source:'text',start:0,end:16,quote:'You are an idiot' }] };
    res.setHeader('content-type','application/json'); res.end(JSON.stringify(envelope(output)));
  });
  const { stdout } = await promisify(execFile)(process.execPath, ['examples/model-text.mjs'], {
    cwd: new URL('..', import.meta.url), env: { ...process.env,
      TOXIPLY_MODEL_ENDPOINT:config.endpoint, TOXIPLY_MODEL_ALLOWED_ORIGIN:config.origin,
      TOXIPLY_MODEL_ALLOW_LOOPBACK:'true', TOXIPLY_MODEL_ID:fixtureModelOptions.modelId,
      TOXIPLY_MODEL_VERSION:fixtureModelOptions.modelVersion, TOXIPLY_MODEL_API_KEY:'LOCAL_TEST_SECRET' },
  });
  assert.equal(JSON.parse(stdout).status,'completed');
  assert.equal(calls,1);
  assert.doesNotMatch(stdout,/LOCAL_TEST_SECRET|You are an idiot/);
});

test('unconfigured example explicitly reports NOT_RUN without invoking any endpoint', async () => {
  const env = { ...process.env };
  for (const key of Object.keys(env)) if (key.startsWith('TOXIPLY_MODEL_')) delete env[key];
  const { stdout } = await promisify(execFile)(process.execPath, ['examples/model-text.mjs'], {
    cwd: new URL('..', import.meta.url), env,
  });
  assert.equal(JSON.parse(stdout).liveModel, 'NOT_RUN');
});
