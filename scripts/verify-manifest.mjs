import assert from "node:assert/strict";
import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
const server = JSON.parse(fs.readFileSync("server.json", "utf8"));
const glama = JSON.parse(fs.readFileSync("glama.json", "utf8"));
const manifest = JSON.parse(fs.readFileSync("src/tools-manifest.json", "utf8"));
const readme = fs.readFileSync("README.md", "utf8");

assert.equal(server.name, "io.github.BeatAPI/beatapi-mcp");
assert.equal(server.websiteUrl, "https://beatapi.io");
assert.equal(server.version, pkg.version, "server.json version must match package.json");
assert.equal(server.packages?.[0]?.version, pkg.version, "server.json npm package version must match package.json");
assert.ok(server.description.length <= 100, `description must be <= 100 chars (got ${server.description.length})`);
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
assert.deepEqual(
  manifest.tools.map((t) => t.name),
  expectedTools,
  "tools-manifest.json must declare the 7 official BeatAPI tools in order",
);
for (const tool of expectedTools) {
  assert.ok(readme.includes(`\`${tool}\``), `README missing tool ${tool}`);
}
for (const [label, text] of [
  ["package.json", pkg.description],
  ["server.json", server.description],
  ["README.md", readme],
  ["src/tools-manifest.json", JSON.stringify(manifest)],
]) {
  assert.ok(!/70\+/.test(text), `${label} must not contain stale 70+ copy`);
}
assert.ok(readme.includes("https://beatapi.io/mcp"));
assert.ok(readme.includes("https://beatapi.io/dashboard/apikeys"));
assert.ok(!/sk-[A-Za-z0-9]{20,}/.test(readme), "README must not contain real API keys");

console.log("✅ beatapi-mcp manifest and README verification passed");
