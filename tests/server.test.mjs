import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const EXPECTED_TOOLS = [
  'capabilities_search',
  'capabilities_inspect',
  'capabilities_run',
  'web_search',
  'web_read',
  'web_map',
  'web_research',
];

const manifest = JSON.parse(fs.readFileSync('src/tools-manifest.json', 'utf8'));

test('stdio MCP server boots cleanly with zero API key and exposes v3.2.0 manifest & instructions', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['dist/index.js'],
    env: { ...process.env, BEATAPI_API_KEY: '' },
  });
  const client = new Client({ name: 'beatapi-mcp-smoke', version: '1.0.0' });
  await client.connect(transport);
  try {
    assert.equal(client.getServerVersion()?.version, '3.2.0');

    const instructions = client.getInstructions() ?? '';
    assert.doesNotMatch(instructions, /70\+/);
    for (const model of ['Muse Video 2', 'Seedance 2.6', 'Kling 4.5', 'Nano Banana 3', 'Midjourney V9', 'GPT Image 2']) {
      assert.ok(instructions.includes(model), `instructions missing ${model}`);
    }
    assert.ok(instructions.includes('x-beatapi-rules'));

    const { tools } = await client.listTools();
    assert.deepEqual(
      tools.map((t) => t.name),
      EXPECTED_TOOLS,
    );
    assert.deepEqual(tools, manifest.tools);

    const searchTool = tools.find((t) => t.name === 'capabilities_search');
    const inspectTool = tools.find((t) => t.name === 'capabilities_inspect');
    const runTool = tools.find((t) => t.name === 'capabilities_run');
    assert.doesNotMatch(JSON.stringify(tools), /70\+/);
    assert.ok(searchTool.description.includes('Muse Video 2'));
    assert.ok(inspectTool.description.includes('x-beatapi-rules'));
    assert.ok(runTool.description.includes('isError: true'));
    assert.ok(runTool.description.includes('data.output.media[].url'));

    const missingKey = await client.callTool({
      name: 'capabilities_search',
      arguments: { query: 'midjourney' },
    });
    assert.equal(missingKey.isError, true);
    assert.match(missingKey.content[0].text, /BEATAPI_API_KEY/);
  } finally {
    await client.close();
  }
});

test('forwards tools/call to https://beatapi.io/mcp with Bearer auth and preserves structuredContent', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['--import', './tests/mock-fetch.mjs', 'dist/index.js'],
    env: { ...process.env, BEATAPI_API_KEY: 'sk-test-fixture' },
  });
  const client = new Client({ name: 'beatapi-mcp-forward', version: '1.0.0' });
  await client.connect(transport);
  try {
    const res = await client.callTool({
      name: 'web_search',
      arguments: { query: 'BeatAPI MCP', max_results: 3 },
    });
    assert.ok(!res.isError, res.content[0].text);
    const body = JSON.parse(res.content[0].text);
    assert.equal(body.forwarded_url, 'https://beatapi.io/mcp');
    assert.equal(body.tool, 'web_search');
    assert.equal(body.has_bearer, true);
    assert.deepEqual(body.arguments, { query: 'BeatAPI MCP', max_results: 3 });
    assert.equal(res.structuredContent?.tool, 'web_search');
  } finally {
    await client.close();
  }
});

test('preserves upstream isError: true and structuredContent for terminal failed capabilities_run tasks without flagging processing tasks', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['--import', './tests/mock-fetch.mjs', 'dist/index.js'],
    env: { ...process.env, BEATAPI_API_KEY: 'sk-test-fixture' },
  });
  const client = new Client({ name: 'beatapi-mcp-error-passthrough', version: '1.0.0' });
  await client.connect(transport);
  try {
    const failed = await client.callTool({
      name: 'capabilities_run',
      arguments: {
        reference: 'model:muse-video-2',
        operation: 'status',
        task_id: 'task_failed_1',
      },
    });
    assert.equal(failed.isError, true);
    assert.equal(failed.structuredContent?.data?.status, 'failed');
    const failedBody = JSON.parse(failed.content[0].text);
    assert.equal(failedBody.data.id, 'task_failed_1');
    assert.equal(failedBody.data.status, 'failed');

    const processing = await client.callTool({
      name: 'capabilities_run',
      arguments: {
        reference: 'model:muse-video-2',
        operation: 'status',
        task_id: 'task_processing_1',
      },
    });
    assert.ok(!processing.isError, 'processing task must not be flagged as isError');
    assert.equal(processing.structuredContent?.data?.status, 'processing');
  } finally {
    await client.close();
  }
});
