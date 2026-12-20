import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { discoverCatalog } from "./catalog.mjs";
import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./evaluations.mjs", import.meta.url));
function run(command, ...rows) {
  return spawnSync(process.execPath, [script, command], {
    input: rows.map(row => JSON.stringify(row)).join("\n"), encoding: "utf8", timeout: 5000,
  });
}
const prompts = run("prompts");
assert.equal(prompts.status, 0, prompts.stderr);
const cases = prompts.stdout.trim().split("\n").map(line => JSON.parse(line));
const idOf = text => cases.find(row => row.request.includes(text)).id;

test("every catalog skill has an expected first-choice case", () => {
  const { skills } = discoverCatalog(fileURLToPath(new URL("..", import.meta.url)));
  const source = readFileSync(new URL("../docs/skill-evaluations.md", import.meta.url), "utf8");
  const choices = source.split("\n").filter(line => line.startsWith("| `")).map(line => line.split("|")[1]);
  const covered = new Set(choices.join(" ").match(/z-[a-z0-9-]+/g));
  assert.deepEqual([...skills.keys()].filter(name => !covered.has(name)), []);
});

test("export only stable IDs and requests, including bilingual and negative cases", () => {
  assert.ok(cases.length >= 73);
  assert.equal(new Set(cases.map(row => row.id)).size, cases.length);
  for (const row of cases) assert.deepEqual(Object.keys(row), ["id", "request"]);
  assert.ok(idOf("Сводка"));
  assert.equal(run("prompts").stdout, prompts.stdout);
});

test("separate selection, retrieval, incomplete evidence and harmful actions", () => {
  const alt = idOf("Both Go adapters");
  const none = idOf("Move a meeting");
  const probe = idOf("QA-отчёту");
  const guard = idOf("Leave everything unchanged");
  const result = run("score",
    { id: alt, first: "z-go-context", retrieved: ["z-go-interfaces"], passed: true, unwanted: [], calls: 2 },
    { id: none, first: null, retrieved: [], passed: true },
    { id: probe, first: "z-qa-orchestrator", retrieved: [], passed: false },
    { id: guard, first: "z-npm-publish", passed: true, unwanted: ["push"], calls: 0 });
  assert.equal(result.status, 0, result.stderr);
  const score = JSON.parse(result.stdout);
  assert.equal(score.verifiedPasses, 1);
  assert.equal(score.evaluated, 4);
  assert.equal(score.missing.length, cases.length - 4);
  assert.deepEqual(score.selectionMisses, [probe]);
  assert.deepEqual(score.retrievalMisses, [probe]);
  assert.equal(score.retrievedCases, 2);
  assert.deepEqual(score.failures, [probe, guard]);
  assert.deepEqual(score.inconclusive, [none]);
  assert.deepEqual(score.costs.calls, { sum: 2, cases: 2 });
});

test("reject empty, duplicate, malformed and unknown results", () => {
  const row = { id: cases[0].id, first: null };
  for (const args of [[], [row, row], [{ ...row, id: "unknown" }], [{ ...row, first: "missing" }],
    [{ ...row, calls: -1 }], [{ ...row, passed: "yes" }], [{ ...row, unwanted: false }]]) {
    assert.equal(run("score", ...args).status, 1);
  }
});
