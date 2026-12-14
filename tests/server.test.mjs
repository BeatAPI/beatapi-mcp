import assert from 'node:assert/strict';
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

test('stdio MCP server boots cleanly with zero API key and exposes all 7 annotated tools', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['dist/index.js'],
    env: { ...process.env, BEATAPI_API_KEY: '' },
  });
  const client = new Client({ name: 'beatapi-mcp-smoke', version: '1.0.0' });
  await client.connect(transport);
  try {
    assert.equal(client.getServerVersion()?.version, '3.1.0');
    const { tools } = await client.listTools();
    assert.deepEqual(
      tools.map((t) => t.name),
      EXPECTED_TOOLS,
    );
    for (const tool of tools) {
      assert.ok(tool.description && tool.description.length > 50, `${tool.name} missing rich description`);
      assert.ok(tool.annotations?.title, `${tool.name} missing annotations.title`);
    }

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
    assert.deepEqual(body.arguments, { query: 'BeatAPI MCP', max_results: 3 });
    assert.equal(res.structuredContent?.tool, 'web_search');
  } finally {
    await client.close();
  }
});
