# Changelog

All notable changes to `BeatAPI/beatapi-mcp` (`@beatapi/mcp`) are documented in this file.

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
