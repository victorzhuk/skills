import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { test } from "node:test";

// Exercise the CLI and its file boundary without downloading a scanner or running skill code.
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "scan skills "));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const skill = join(dir, "skills", "qa", "z-example");
  mkdirSync(skill, { recursive: true });
  const doc = join(skill, "SKILL.md");
  writeFileSync(doc, "---\nname: z-example\ndescription: Check input\n---\n# Fixture\nFirst\nSecond\n");
  mkdirSync(join(dir, "scripts"));
  for (const script of ["scan-skills.mjs", "catalog.mjs", "frontmatter.mjs"]) {
    copyFileSync(new URL(script, import.meta.url), join(dir, "scripts", script));
  }
  writeFileSync(join(dir, "skillspector"), `#!/usr/bin/env node
const fs = require("node:fs");
if (fs.existsSync("report.json")) fs.copyFileSync("report.json", process.argv.at(-1));
process.exit(1);\n`, { mode: 0o755 });
  const baseline = join(dir, ".skillspector", "z-example.json");
  const coverage = {
    total_components: 1, fully_inspected_files: 1, partially_inspected_files: 0,
    entirely_uninspected_files: 0, is_complete: true, execution_successful: true,
    status: "complete", analyzer_statuses: [], ledger_exceptions: [], scope_exclusions: [],
  };
  const report = { issues: [], analysis_completeness: coverage };

  function run(status, ...args) {
    if (report.analysis_completeness) writeFileSync(join(dir, "report.json"), JSON.stringify(report));
    const result = spawnSync(process.execPath, ["scripts/scan-skills.mjs", ...args], {
      cwd: dir, env: { ...process.env, PATH: dir + delimiter + process.env.PATH },
      encoding: "utf8", timeout: 5000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, status, result.stderr + result.stdout);
    return result.stdout + result.stderr;
  }
  return { run, doc, baseline, report, coverage };
}

const issue = {
  id: "PE3", severity: "HIGH", match_fingerprint: "same-match",
  location: { file: "SKILL.md", start_line: 6 },
};

function accept(output, reason) {
  const fingerprint = output.match(/\t([a-f0-9]{64})\n/)[1];
  return ["--accept", "z-example", fingerprint, "--reason", reason];
}

test("missing output, execution errors and uninspected files fail even with zero findings", (t) => {
  const { run, report, coverage } = fixture(t);
  delete report.analysis_completeness;
  assert.match(run(1), /ENOENT/);
  report.analysis_completeness = coverage;
  assert.match(run(0), /1 complete/);
  coverage.execution_successful = false;
  assert.match(run(1), /failed analysis/);
  coverage.execution_successful = true;
  coverage.entirely_uninspected_files = 1;
  assert.match(run(1), /uninspected/);
  coverage.entirely_uninspected_files = 0;
  coverage.total_components = 2;
  assert.match(run(1), /inventory/);
  coverage.total_components = 1;
  coverage.analyzer_statuses = [{ analyzer_id: "static", status: "failed" }];
  assert.match(run(1), /static: failed/);
});

test("accept only a reviewed finding and preserve prior reasons", (t) => {
  const { run, report, baseline } = fixture(t);
  report.issues = [issue, { ...issue, location: { file: "SKILL.md", start_line: 7 } }];
  const first = accept(run(1), "First reviewed example");
  run(2, "--accept", "z-example");
  run(2, ...first.slice(0, -1), "  ");
  run(1, ...first);
  const second = accept(run(1), "Second reviewed example");
  assert.match(run(1, ...first), /outstanding fingerprint/);
  run(0, ...second);
  assert.match(run(0), /2 reviewed exceptions/);
  const { rules } = JSON.parse(readFileSync(baseline, "utf8"));
  assert.deepEqual(rules.map((r) => r.reason), [first.at(-1), second.at(-1)]);
});

test("new occurrences, context changes and severity changes require review", (t) => {
  const { run, report, doc } = fixture(t);
  report.issues = [issue];
  run(0, ...accept(run(1), "Documented counterexample"));
  report.issues = [{ ...issue, occurrences: [issue.location, { ...issue.location, start_line: 7 }] }];
  assert.match(run(1), /HIGH/);
  report.issues = [{ ...issue, severity: "CRITICAL" }];
  assert.match(run(1), /CRITICAL/);
  report.issues = [issue];
  writeFileSync(doc, readFileSync(doc, "utf8").replace("First", "Changed"));
  assert.match(run(1), /UNUSED/);
});

test("separate advisory references from parser limits and fatal exceptions", (t) => {
  const { run, coverage, doc } = fixture(t);
  coverage.is_complete = false;
  coverage.status = "partial";
  const ref = { outcome: "partial", phase: "reference_resolution", reason_code: "reference_missing" };
  coverage.ledger_exceptions = [ref];
  assert.match(run(0), /1 reference warnings/);
  coverage.ledger_exceptions.push({
    outcome: "partial", phase: "static", reason_code: "static_parse_limit",
    path: "SKILL.md", analyzers: ["static_patterns_tool_misuse"],
  });
  coverage.fully_inspected_files = 0;
  coverage.partially_inspected_files = 1;
  coverage.analyzer_statuses = [{ analyzer_id: "static_patterns_tool_misuse", status: "degraded" }];
  const out = run(1);
  assert.match(out, /LIMIT.*static_patterns_tool_misuse/);
  run(0, ...accept(out, "Manually inspected this partial file"));
  assert.match(run(0), /REVIEWED LIMIT/);
  writeFileSync(doc, readFileSync(doc, "utf8") + "New example\n");
  assert.match(run(1), /LIMIT/);
  ref.fatal = true;
  assert.match(run(1), /ERROR.*reference_missing/);
});
