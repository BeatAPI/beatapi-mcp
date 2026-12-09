import assert from "node:assert/strict";
import fs from "node:fs";

const server = JSON.parse(fs.readFileSync("server.json", "utf8"));
const glama = JSON.parse(fs.readFileSync("glama.json", "utf8"));
const readme = fs.readFileSync("README.md", "utf8");

assert.equal(server.name, "io.github.BeatAPI/beatapi-mcp");
assert.equal(server.websiteUrl, "https://beatapi.io");
assert.ok(server.description.length <= 100, "description must be <= 100 chars");
assert.equal(server.remotes?.[0]?.type, "streamable-http");
assert.equal(server.remotes?.[0]?.url, "https://beatapi.io/mcp");
assert.ok(Array.isArray(server.icons) && server.icons.length === 2);
assert.ok(Array.isArray(glama.maintainers) && glama.maintainers.length >= 1);

const expectedTools = [
  "capabilities_search",
  "capabilities_inspect",
  "capabilities_run",
  "web_search",
  "web_read",
  "web_map",
  "web_research",
];
for (const tool of expectedTools) {
  assert.ok(readme.includes(`\`${tool}\``), `README missing tool ${tool}`);
}
assert.ok(readme.includes("https://beatapi.io/mcp"));
assert.ok(readme.includes("https://beatapi.io/dashboard/apikeys"));
assert.ok(!/sk-[A-Za-z0-9]{20,}/.test(readme), "README must not contain real API keys");

console.log("✅ beatapi-mcp manifest and README verification passed");
