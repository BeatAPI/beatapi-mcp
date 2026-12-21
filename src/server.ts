import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { CallToolRequestSchema, ListToolsRequestSchema, type Tool } from '@modelcontextprotocol/sdk/types.js';

export const SERVER_NAME = 'beatapi-mcp';
export const SERVER_VERSION = '3.2.0';
export const DEFAULT_MCP_URL = 'https://beatapi.io/mcp';

export const SERVER_INSTRUCTIONS =
  'BeatAPI provides seven tools under one API key. Use capabilities_search, capabilities_inspect, and capabilities_run to discover, inspect, and run flagship multi-modal video, image, audio/TTS, and text models (Muse Video 2, Seedance 2.6, Kling 4.5, Nano Banana 3, Midjourney V9, GPT Image 2, Audio/TTS models, Claude, GPT, Gemini, DeepSeek), plus social and SEO data APIs and workflows. Always inspect before running to verify exact model version, price, and x-beatapi-rules. Use web_search, web_read, web_map, and web_research for direct web access. All live tool calls require BEATAPI_API_KEY (create one at https://beatapi.io/dashboard/apikeys).';

interface ToolsManifest {
  version: string;
  server: string;
  tools: Tool[];
}

const manifestPath = new URL('./tools-manifest.json', import.meta.url);
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as ToolsManifest;
export const BEATAPI_TOOLS: readonly Tool[] = manifest.tools;
const TOOL_NAMES = new Set(BEATAPI_TOOLS.map((t) => t.name));

export interface CreateServerOptions {
  apiKey?: string;
  mcpUrl?: string;
  fetch?: typeof globalThis.fetch;
}

function resolveApiKey(explicit?: string): string {
  return (explicit ?? process.env.BEATAPI_API_KEY ?? '').trim();
}

function resolveMcpUrl(explicit?: string): string {
  return (explicit ?? process.env.BEATAPI_MCP_URL ?? DEFAULT_MCP_URL).trim();
}

export function createBeatApiMcpServer(options: CreateServerOptions = {}): Server {
  const fetchImpl = options.fetch ?? globalThis.fetch;
  const server = new Server(
    { name: SERVER_NAME, version: SERVER_VERSION },
    { capabilities: { tools: {} }, instructions: SERVER_INSTRUCTIONS },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [...BEATAPI_TOOLS],
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const name = request.params.name;
    const args = (request.params.arguments ?? {}) as Record<string, unknown>;

    if (!TOOL_NAMES.has(name)) {
      return {
        isError: true,
        content: [{ type: 'text', text: JSON.stringify({ error: `Unknown tool "${name}". Call tools/list first.` }) }],
      };
    }

    const apiKey = resolveApiKey(options.apiKey);
    if (!apiKey) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              error: 'Missing BEATAPI_API_KEY. Set BEATAPI_API_KEY or pass Authorization: Bearer <key>.',
              get_key_url: 'https://beatapi.io/dashboard/apikeys',
            }),
          },
        ],
      };
    }

    const requestId = `mcp_${randomUUID()}`;
    const headers: Record<string, string> = {
      Authorization: apiKey.toLowerCase().startsWith('bearer ') ? apiKey : `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-Request-Id': requestId,
      'User-Agent': `${SERVER_NAME}/${SERVER_VERSION}`,
    };
    if (typeof args.idempotency_key === 'string' && args.idempotency_key.trim()) {
      headers['Idempotency-Key'] = args.idempotency_key.trim();
    }

    try {
      const response = await fetchImpl(resolveMcpUrl(options.mcpUrl), {
        method: 'POST',
        headers,
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: requestId,
          method: 'tools/call',
          params: { name, arguments: args },
        }),
      });

      const text = await response.text();
      let parsed: Record<string, unknown>;
      try {
        parsed = text ? (JSON.parse(text) as Record<string, unknown>) : {};
      } catch {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                error: `BeatAPI MCP upstream returned non-JSON reply (HTTP ${response.status}).`,
                retryable: true,
                request_id: requestId,
              }),
            },
          ],
        };
      }

      if (parsed.error && typeof parsed.error === 'object') {
        return {
          isError: true,
          content: [{ type: 'text', text: JSON.stringify(parsed.error) }],
        };
      }

      const result = parsed.result as
        | {
            content?: Array<{ type: 'text'; text: string }>;
            structuredContent?: Record<string, unknown>;
            isError?: boolean;
          }
        | undefined;

      if (result && Array.isArray(result.content)) {
        const structuredContent =
          result.structuredContent && typeof result.structuredContent === 'object' && !Array.isArray(result.structuredContent)
            ? result.structuredContent
            : undefined;
        return {
          content: result.content,
          ...(structuredContent ? { structuredContent } : {}),
          ...(result.isError || !response.ok ? { isError: true } : {}),
        };
      }

      return {
        isError: !response.ok,
        content: [{ type: 'text', text: JSON.stringify(parsed) }],
      };
    } catch (err) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              error: err instanceof Error ? err.message : String(err),
              retryable: true,
              request_id: requestId,
            }),
          },
        ],
      };
    }
  });

  return server;
}
