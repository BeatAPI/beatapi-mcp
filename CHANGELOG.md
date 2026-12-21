# Changelog

All notable changes to `BeatAPI/beatapi-mcp` (`@beatapi/mcp`) are documented in this file.

## [3.2.0] - 2026-12-21

### Changed
- Synced embedded `src/tools-manifest.json` verbatim with BeatAPI's hosted MCP v3 specification: removed stale `70+` model copy, led with flagship multimodal video/image/audio models (Muse Video 2, Seedance 2.6, Kling 4.5, Nano Banana 3, Midjourney V9, GPT Image 2, Audio/TTS) and frontier LLMs (Claude, GPT, Gemini, DeepSeek), added the 4 agent guardrails to `capabilities_inspect` / `capabilities_run` (verify model version & price, read `x-beatapi-rules` for required fields like `prompt`, reuse identical `idempotency_key` + body on retries, poll async status via `data.poll_after_seconds` and read `data.output.media[].url`), and expanded `web_search.language` to accept region tags (e.g. `zh-cn`).
- Updated `SERVER_VERSION` to `3.2.0` and synced `SERVER_INSTRUCTIONS` with the hosted `initialize` instructions.
- Hardened upstream tool-result passthrough in `src/server.ts` so remote `isError: true` (including HTTP 200 terminal async failures such as `status=failed`), `structuredContent`, and non-2xx error states are preserved losslessly over stdio and Streamable HTTP.
- Updated `README.md`, `server.json`, `package.json`, and `assets/banner.svg` with multimodal + frontier LLM positioning and minimal setup snippets for Claude Code, Codex CLI, Cursor, Cline, OpenCode, Hermes, OpenClaw, Gemini CLI, and VS Code.

## [3.1.0] - 2026-12-14

### Added
- Dual-mode TypeScript MCP server (`@beatapi/mcp`) supporting **stdio** (default, for Claude Desktop, Cursor, Codex, and Glama sandbox inspection) and **Streamable HTTP** (`--http` / `MCP_TRANSPORT=http`) alongside the zero-install hosted endpoint at `https://beatapi.io/mcp`.
- Embedded official 7-tool manifest (`capabilities_search`, `capabilities_inspect`, `capabilities_run`, `web_search`, `web_read`, `web_map`, `web_research`) with full MCP tool annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`) and zero-key startup support.
- Multi-stage non-root `Dockerfile` (`node:22-alpine`) for containerized deployment and automated Glama inspection.
- Automated MCP stdio handshake & upstream forwarding tests (`tests/server.test.mjs`).
- Repository governance & release automation: `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `smithery.yaml`, `mcp.json`, `.github/dependabot.yml`, and `publish-npm.yml` (with npm provenance).

## [3.0.0] - 2026-12-09

### Added
- Initial release of the official BeatAPI Hosted MCP repository and Official MCP Registry manifest (`io.github.BeatAPI/beatapi-mcp`) pointing to `https://beatapi.io/mcp`.
