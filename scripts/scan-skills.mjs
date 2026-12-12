#!/usr/bin/env node
// Run the pinned SkillSpector static scan. Review one specific finding at a time.
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { discoverCatalog } from "./catalog.mjs";

const run = promisify(execFile);
const root = fileURLToPath(new URL("..", import.meta.url));
const { skills, files } = discoverCatalog(root);
const baselines = join(root, ".skillspector");

const args = process.argv.slice(2);
const accept = args[0] === "--accept";
const [, , fingerprint, option, reason] = args;
const names = accept ? [args[1]] : args.length ? args : [...skills.keys()];
if (accept && (args.length !== 5 || option !== "--reason" || !reason.trim())) {
  console.error('usage: npm run scan -- --accept z-name <fingerprint> --reason "review rationale"');
  process.exit(2);
}
for (const name of names) {
  if (!skills.has(name)) {
    console.error(`unknown skill: ${name}`);
    process.exit(2);
  }
}

const tmp = mkdtempSync(join(tmpdir(), "skillspector-"));

async function scan(name) {
  const out = join(tmp, `${name}.json`);
  const flags = ["scan", skills.get(name), "--no-llm", "-f", "json", "-o", out];
  try {
    await run("skillspector", flags, { timeout: 300_000, maxBuffer: 64 << 20 });
  } catch (err) {
    // Exit 1 can include a report. Validate its coverage before judging findings.
    if (err.code !== 1) throw new Error(err.stderr?.trim() || err.message);
  }
  return JSON.parse(readFileSync(out, "utf8"));
}

function checkCoverage(report, paths) {
  const c = report.analysis_completeness;
  if (c?.execution_successful !== true || c.entirely_uninspected_files !== 0 ||
      c.total_components !== paths.size || c.scope_exclusions.length) {
    throw new Error("failed analysis, incomplete inventory or uninspected files");
  }
  const limits = [];
  let references = 0;
  for (const entry of c.ledger_exceptions) {
    if (!entry.fatal && entry.outcome === "partial") {
      if (entry.phase === "reference_resolution" && entry.reason_code === "reference_missing") {
        references++;
        continue;
      }
      if (entry.phase === "static" && entry.reason_code === "static_parse_limit") {
        limits.push(entry);
        continue;
      }
    }
    throw new Error(`${entry.path}: ${entry.reason_code}`);
  }
  const partial = new Set(limits.map((entry) => entry.path)).size;
  if (partial !== c.partially_inspected_files || c.fully_inspected_files !== paths.size - partial ||
      c.is_complete !== (c.ledger_exceptions.length === 0) || c.status !== (c.is_complete ? "complete" : "partial")) {
    throw new Error("inconsistent inspection coverage");
  }
  for (const analyzer of c.analyzer_statuses) {
    if (analyzer.status === "degraded" && limits.some((entry) => entry.analyzers.includes(analyzer.analyzer_id))) continue;
    if (analyzer.status === "disabled" && analyzer.reason_code === "disabled_by_configuration") continue;
    if (!["completed", "not_applicable"].includes(analyzer.status)) {
      throw new Error(`${analyzer.analyzer_id}: ${analyzer.status}`);
    }
  }
  return { limits, references };
}

// Bind an exception to the reported occurrences and the actual source nearby.
// A deduplicated report can reuse the first match's snippet at another location.
// Parser limits have no reliable source range, so bind them to the entire file.
function reviewItem(paths, id, severity, locations, evidence) {
  const contexts = locations.map(({ file, start_line: line, end_line: end }) => {
    if (!paths.has(file)) throw new Error(`unrecognized file: ${file}`);
    const text = readFileSync(paths.get(file), "utf8");
    if (severity === "LIMIT") return text;
    const lines = text.split(/\r?\n/);
    if (!Number.isInteger(line) || line < 1 || line > lines.length) throw new Error(`invalid location: ${file}`);
    return lines.slice(Math.max(0, line - 2), (end ?? line) + 1);
  });
  const digest = createHash("sha256")
    .update(JSON.stringify([id, severity, locations, evidence, contexts])).digest("hex");
  return { id, severity, path: locations[0].file, fingerprint: digest };
}

let failed = false;
let complete = 0;
let reviewed = 0;
let references = 0;
let limits = 0;

async function inspect(name) {
  const dir = skills.get(name);
  const paths = new Map(files.filter((file) => file.startsWith(dir + sep))
    .map((file) => [relative(dir, file).split(sep).join("/"), file]));
  const report = await scan(name);
  const coverage = checkCoverage(report, paths);
  if (report.analysis_completeness.is_complete) complete++;
  references += coverage.references;
  limits += coverage.limits.length;

  const file = join(baselines, `${name}.json`);
  const baseline = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { version: 3, rules: [] };
  if (baseline.version !== 3 || !Array.isArray(baseline.rules) ||
      baseline.rules.some((rule) => !rule.reason?.trim() || !rule.fingerprint)) {
    throw new Error("invalid baseline, require specific fingerprints and reasons");
  }
  const pending = [];
  const unused = new Set(baseline.rules);
  function check(item, label) {
    const rule = [...unused].find((r) => r.fingerprint === item.fingerprint &&
      r.id === item.id && r.path === item.path && r.severity === item.severity);
    if (rule) {
      unused.delete(rule);
      reviewed++;
      if (item.severity === "LIMIT") console.log(`REVIEWED ${label}`);
    } else {
      console.log(`${label}\t${item.fingerprint}`);
      pending.push(item);
    }
  }

  for (const entry of coverage.limits) {
    const item = reviewItem(paths, entry.reason_code, "LIMIT", [{ file: entry.path }], entry.analyzers);
    check(item, `LIMIT\t${name}\t${item.id} ${entry.analyzers.join(",")}\t${item.path}`);
  }
  for (const issue of report.issues) {
    const { severity, id, location } = issue;
    const label = `${severity}\t${name}\t${id} ${issue.pattern ?? ""}\t${location.file}:${location.start_line}`;
    if (severity === "LOW" || severity === "MEDIUM") console.log(label);
    else if (severity === "HIGH" || severity === "CRITICAL") {
      const locations = issue.occurrences?.length ? issue.occurrences : [location];
      check(reviewItem(paths, id, severity, locations, issue.match_fingerprint ?? issue.finding), label);
    } else throw new Error(`unknown severity: ${severity}`);
  }
  for (const rule of unused) console.warn(`UNUSED\t${name}\t${rule.id}\t${rule.fingerprint}`);
  if (accept) {
    const matching = pending.filter((item) => item.fingerprint === fingerprint);
    if (matching.length !== 1) throw new Error("expected one outstanding fingerprint");
    baseline.rules.push({ ...matching[0], reason: reason.trim() });
    mkdirSync(baselines, { recursive: true });
    writeFileSync(file, JSON.stringify(baseline, null, 2) + "\n");
    console.log(`accepted ${name} ${fingerprint}`);
  }
  if (pending.length > (accept ? 1 : 0)) failed = true;
}

try {
  let next = 0;
  async function worker() {
    while (next < names.length) {
      const name = names[next++];
      try {
        await inspect(name);
      } catch (err) {
        console.error(`ERROR ${name}: ${err.message}`);
        failed = true;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() >> 1) }, worker));
  console.log(`scanned ${names.length} skills, ${complete} complete, ${references} reference warnings, ${limits} parser limits, ${reviewed} reviewed exceptions`);
  if (failed) {
    console.error("review new HIGH/CRITICAL findings, parser limits or scan errors");
    process.exitCode = 1;
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
