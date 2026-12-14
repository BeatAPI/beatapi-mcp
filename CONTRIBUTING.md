# Contributing to BeatAPI MCP

Thank you for contributing to `BeatAPI/beatapi-mcp`!

## Local Development

```bash
npm ci
npm test
npm pack --dry-run
```

## Guidelines

1. Keep the 7 tool definitions in `src/tools-manifest.json` aligned with the live `https://beatapi.io/mcp` contract.
2. Ensure the server boots cleanly with no `BEATAPI_API_KEY` set so automated inspectors (including Glama) can list all tools via `tools/list`.
3. Never commit real API keys or tokens.
4. Add or update unit tests in `tests/` for any behavioral change.
