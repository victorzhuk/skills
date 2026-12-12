import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { loadAll } from "js-yaml";
import { discoverCatalog } from "./catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));

function checkYaml(source, path) {
  const fences = /^ {0,3}(`{3,}|~{3,})ya?ml[ \t]*\r?\n([\s\S]*?)^ {0,3}\1[ \t]*\r?$/gm;
  let count = 0;
  for (const match of source.matchAll(fences)) {
    const line = source.slice(0, match.index).split("\n").length;
    loadAll("\n".repeat(line) + match[2], { filename: path });
    count++;
  }
  return count;
}

test("YAML examples reject duplicate keys within a document", () => {
  assert.throws(() => checkYaml("```yaml\nid: a\nid: b\n```", "example.md"), /duplicated mapping key/);
  assert.equal(checkYaml("~~~yml\nid: a\n---\nid: b\n~~~", "example.md"), 1);
});

test("parse all YAML examples, including non-workflow documents", (t) => {
  let count = 0;
  for (const file of discoverCatalog(root).files) {
    if (file.endsWith(".md")) count += checkYaml(readFileSync(file, "utf8"), relative(root, file));
  }
  assert.ok(count > 0, "no YAML examples found");
  t.diagnostic(`Parsed ${count} YAML examples`);
});
