<p align="center">
  <img src="assets/banner.svg" alt="BeatAPI Official Hosted MCP Server" width="100%" />
</p>

# BeatAPI MCP — Official Hosted Remote MCP Server

> **Connect Claude Code, Codex CLI, Cursor, Cline, OpenCode, Hermes, OpenClaw, Gemini CLI, VS Code, or any MCP client to [`https://beatapi.io/mcp`](https://beatapi.io/mcp) in 30 seconds** — zero local install required. One API key unlocks **Multimodal Video/Image/Audio models** (**Muse Video 2**, **Seedance 2.6**, **Kling 4.5**, **Nano Banana 3**, **Midjourney V9**, **GPT Image 2**, Audio/TTS), **Frontier LLMs** (**Claude**, **GPT**, **Gemini**, **DeepSeek**), **Social & SEO Data** (Xiaohongshu, Douyin, TikTok, Bilibili, Weibo, X, Instagram, YouTube), and **Live Web Search, Reading, Site Mapping, and Deep Research**.

[![CI](https://github.com/BeatAPI/beatapi-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/beatapi-mcp/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@beatapi/mcp?style=flat-square&color=1258ff)](https://www.npmjs.com/package/@beatapi/mcp)
[![Release](https://img.shields.io/github/v/release/BeatAPI/beatapi-mcp?style=flat-square&color=22c55e)](https://github.com/BeatAPI/beatapi-mcp/releases)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-io.github.BeatAPI%2Fbeatapi--mcp-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fbeatapi-mcp)
[![Hosted MCP](https://img.shields.io/badge/Hosted%20MCP-beatapi.io%2Fmcp-1258ff?style=flat-square)](https://beatapi.io/mcp)
[![Docs](https://img.shields.io/badge/Setup%20Guide-beatapi.io%2Fdocs-0ea5e9?style=flat-square)](https://beatapi.io/docs/integrations/mcp)
[![Try AI Image Suite on RapidAPI](https://img.shields.io/badge/Try%20on%20RapidAPI-AI%20Image%20Suite-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/ai-image-generator-editor-api-nano-banana-3-flux-mj)
[![Try AI Video Suite on RapidAPI](https://img.shields.io/badge/Try%20on%20RapidAPI-AI%20Video%20Suite-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/ai-video-generator-api-seedance-2-5-veo-3-1-kling-4-5)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

- **Official Website:** [beatapi.io](https://beatapi.io)
- **Full MCP Setup Guide:** [beatapi.io/docs/integrations/mcp](https://beatapi.io/docs/integrations/mcp)
- **Model Catalogue & Live Pricing:** [beatapi.io/models](https://beatapi.io/models) · [beatapi.io/pricing](https://beatapi.io/pricing)
- **Create an API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

---

## Architecture

```mermaid
flowchart LR
  A["Claude Code / Codex / Cursor / VS Code / Gemini CLI"] -->|"Streamable HTTP + Bearer Key"| B["https://beatapi.io/mcp"]
  B -->|"capabilities_search / inspect ($0)"| C["BeatAPI Capability Catalogue"]
  B -->|"capabilities_run (Idempotency-Key)"| D["Multimodal Video/Image/Audio · Frontier LLMs · Social/SEO Data"]
  B -->|"web_search / read / map / research"| E["Live Web Search & Citation Pipeline"]
  D -->|"Failed / Moderated"| F["isError: true · $0 Charged · Automatic Refund"]
```

---

## The 7 Hosted Tools at `https://beatapi.io/mcp`

| Tool | Cost | What It Does |
| --- | --- | --- |
| `capabilities_search` | **Free (`$0`)** | Search BeatAPI in English or Chinese for multimodal video/image/audio models (Muse Video 2, Seedance 2.6, Kling 4.5, Nano Banana 3, Midjourney V9, GPT Image 2, Audio/TTS), frontier LLMs (Claude, GPT, Gemini, DeepSeek), social & SEO data (Xiaohongshu, Douyin, TikTok, Bilibili, Weibo, X, Instagram, YouTube), and media workflows. |
| `capabilities_inspect` | **Free (`$0`)** | Inspect exact model version, `input_schema`, `x-beatapi-rules` required fields, single-call price, and sync/async execution mode before spending balance. |
| `capabilities_run` | **Pay-as-you-go** | Run any inspected capability with top-level `idempotency_key` retry safety, async status polling (`data.poll_after_seconds`), `isError: true` on terminal failures, preview-first output, and **free full-result retrieval within 1 hour**. |
| `web_search` | **Pay per call** | Live web, news, images, videos, scholar, patents, shopping, and places search with region/language and domain filters. |
| `web_read` | **Pay per page read** | Fetch up to 10 public web pages as clean Markdown or plain text (`$0` charged if no page could be read). |
| `web_map` | **Pay per URL** | Discover internal URLs or read `sitemap.xml` on any site with path regex filters before reading. |
| `web_research` | **Pay per call** | Multi-source live web research (with optional X posts via `include_x: true`) returning cited sources (`$0` if failed). |

---

## Quick Start (Hosted HTTP or Local stdio `npx`)

### Option A — Hosted Streamable HTTP (Zero Local Install)

Every Streamable HTTP MCP client needs only two values:

- **Server URL:** `https://beatapi.io/mcp`
- **Authorization Header:** `Authorization: Bearer sk-YOUR-BEATAPI-KEY` (create one at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys))

### Option B — Local stdio / Docker (`@beatapi/mcp`)

For stdio-only clients (Claude Desktop, Glama, local sandboxes) or self-hosted Streamable HTTP (`--http`):

```json
{
  "mcpServers": {
    "beatapi": {
      "command": "npx",
      "args": ["-y", "@beatapi/mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-YOUR-BEATAPI-KEY"
      }
    }
  }
}
```

```bash
# Run over stdio (boots cleanly with no key for inspection)
npx -y @beatapi/mcp

# Or run a local Streamable HTTP server on :8000/mcp
npx -y @beatapi/mcp --http
```

### Claude Code

```bash
claude mcp add --transport http beatapi https://beatapi.io/mcp \
  --header "Authorization: Bearer sk-YOUR-BEATAPI-KEY"
```

### Codex CLI (`~/.codex/config.toml`)

```toml
[mcp_servers.beatapi]
url = "https://beatapi.io/mcp"
bearer_token_env_var = "BEATAPI_API_KEY"
```

### Cursor (`~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "beatapi": {
      "url": "https://beatapi.io/mcp",
      "headers": {
        "Authorization": "Bearer sk-YOUR-BEATAPI-KEY"
      }
    }
  }
}
```

### Cline (`cline_mcp_settings.json`)

```json
{
  "mcpServers": {
    "beatapi": {
      "type": "streamableHttp",
      "url": "https://beatapi.io/mcp",
      "headers": {
        "Authorization": "Bearer sk-YOUR-BEATAPI-KEY"
      }
    }
  }
}
```

### OpenCode (`opencode.json`)

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "beatapi": {
        "type": "remote",
        "url": "https://beatapi.io/mcp",
        "oauth": false,
        "headers": {
          "Authorization": "Bearer {env:BEATAPI_API_KEY}"
        }
      }
    }
  }
}
```

### Hermes (`~/.hermes/config.yaml`)

```yaml
mcp_servers:
  beatapi:
    url: "https://beatapi.io/mcp"
    headers:
      Authorization: "Bearer sk-YOUR-BEATAPI-KEY"
```

### OpenClaw (Streamable HTTP MCP or stdio)

Add BeatAPI in OpenClaw's MCP settings with `https://beatapi.io/mcp` and `Authorization: Bearer <BEATAPI_API_KEY>` (stored in Secrets / Environment Variables), or use local stdio:

```json
{
  "mcpServers": {
    "beatapi": {
      "command": "npx",
      "args": ["-y", "@beatapi/mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-YOUR-BEATAPI-KEY"
      }
    }
  }
}
```

### Gemini CLI (`~/.gemini/settings.json`)

```json
{
  "mcpServers": {
    "beatapi": {
      "httpUrl": "https://beatapi.io/mcp",
      "headers": {
        "Authorization": "Bearer sk-YOUR-BEATAPI-KEY"
      }
    }
  }
}
```

### VS Code / GitHub Copilot (`.vscode/mcp.json`)

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "beatapi_api_key",
      "description": "BeatAPI API Key",
      "password": true
    }
  ],
  "servers": {
    "beatapi": {
      "type": "http",
      "url": "https://beatapi.io/mcp",
      "headers": {
        "Authorization": "Bearer ${input:beatapi_api_key}"
      }
    }
  }
}
```

> Full client setup guides (including **Antigravity**, **OpenClaw**, **Cline**, and **Hermes**) are at [beatapi.io/docs/integrations/mcp](https://beatapi.io/docs/integrations/mcp).

---

## Verify Your Connection for `$0`

Paste this prompt into your AI client after connecting — discovery and price inspection are completely free:

> List the BeatAPI tools you can see. Then search BeatAPI for Xiaohongshu note search, check the required inputs and single-call price, and stop before running a paid call.

### Example Prompts

- **Social Research:** *"Use BeatAPI to search Xiaohongshu notes about 'portable espresso maker'. Tell me the price for 1 page first. After I confirm, fetch 1 page and summarize the top 5 user complaints with note links."*
- **SEO Audit:** *"Use BeatAPI to check the SEO domain overview and top pages for `redis.io`, and present the findings in a table."*
- **Verified Web Research:** *"Use `web_search` and `web_read` to compare current pricing tiers and list the official URLs you actually read."*
- **Media Generation:** *"Search BeatAPI for Muse Video 2, Seedance 2.6, Kling 4.5, Nano Banana 3, Midjourney V9, or GPT Image 2, inspect the required inputs (`input_schema` and `x-beatapi-rules`) and single-run price, and wait for my approval before generating."*

---

## Cost Control & Safety

- **Zero-cost discovery:** `capabilities_search` and `capabilities_inspect` always cost `$0`.
- **Automatic refunds & explicit error flags:** Failed or moderated calls cost `$0`, and terminal async task failures (`status=failed`) return `isError: true` (preserved end-to-end in both hosted HTTP and local stdio `@beatapi/mcp`).
- **Idempotency protection:** Pass `idempotency_key` on `capabilities_run` and `web_research` so retries never double-charge.
- **1-hour free full-result retrieval:** Large social/web payloads return a 10-item preview first to save context tokens; retrieve the full saved result within 1 hour for `$0`.
- **Per-client key revocation:** Create one API key per AI client in [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys) to isolate spend and revoke access anytime.

---

## BeatAPI Official Ecosystem

| Repository / Resource | Purpose |
| --- | --- |
| **[beatapi.io](https://beatapi.io)** | BeatAPI platform — unified API for AI Models, Social Data, SEO Data & Web Search |
| **[beatapi.io/docs/integrations/mcp](https://beatapi.io/docs/integrations/mcp)** | Complete MCP client setup, troubleshooting, and Capabilities API docs |
| **[BeatAPI/beatapi-agent-plugin](https://github.com/BeatAPI/beatapi-agent-plugin)** | Cross-host Agent plugin (Codex, Cursor, Claude, Grok) with local stdio MCP & skills |
| **[BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli)** | Official CLI & TypeScript SDK (`beatapi`) for terminal workflows and local file uploads |
| **[BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)** | Official Agent Skill (`https://beatapi.io/SKILL.md`) for cloud chat clients |
| **[BeatAPI/happywan-mcp](https://github.com/BeatAPI/happywan-mcp)** | Dedicated MCP server for HappyWan (Black Falcon) 4–45s 1080p video |
| **[BeatAPI/nano-banana-3-mcp](https://github.com/BeatAPI/nano-banana-3-mcp)** | Dedicated MCP server for Nano Banana 3 Beta 1K–8K image generation & layers |
| **[BeatAPI/seedance-3-mcp](https://github.com/BeatAPI/seedance-3-mcp)** | Dedicated MCP server for Seedance 3 / live Seedance 2.5 video |
| **[BeatAPI/kling-5-mcp](https://github.com/BeatAPI/kling-5-mcp)** | Dedicated MCP server for Kling 5 / live Kling v4 video |
| **[BeatAPI/minimax-h4-mcp](https://github.com/BeatAPI/minimax-h4-mcp)** | Dedicated MCP server for MiniMax H4 / live MiniMax H3 video |

---

## Also Available On

[![Try AI Image Suite on RapidAPI](https://img.shields.io/badge/Try%20on%20RapidAPI-AI%20Image%20Suite-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/ai-image-generator-editor-api-nano-banana-3-flux-mj) [![Try AI Video Suite on RapidAPI](https://img.shields.io/badge/Try%20on%20RapidAPI-AI%20Video%20Suite-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/ai-video-generator-api-seedance-2-5-veo-3-1-kling-4-5)

- **RapidAPI Hub (AI Image Suite):** [AI Image Generator & Editor API on RapidAPI](https://rapidapi.com/kh844257437/api/ai-image-generator-editor-api-nano-banana-3-flux-mj) — official BeatAPI access channel on RapidAPI Hub
- **RapidAPI Hub (AI Video Suite):** [AI Video Generator API on RapidAPI](https://rapidapi.com/kh844257437/api/ai-video-generator-api-seedance-2-5-veo-3-1-kling-4-5) — official BeatAPI access channel on RapidAPI Hub
- **RapidAPI Hub (Veo 3.1):** [Veo 3.1 API on RapidAPI](https://rapidapi.com/kh844257437/api/veo-3-1-api-ai-text-image-to-video-8s-native-audio) — official BeatAPI access channel on RapidAPI Hub

## License

MIT — see [LICENSE](LICENSE).
