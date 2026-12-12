import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { discoverCatalog } from "./catalog.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const { skills } = discoverCatalog(root);
const source = readFileSync(new URL("../docs/skill-evaluations.md", import.meta.url), "utf8");

const cases = new Map();
for (const line of source.split(/\r?\n/)) {
  if (!line.startsWith("|") || line.startsWith("|---") || line.startsWith("| Expected first choice")) continue;
  const row = line.split("|").map(cell => cell.trim());
  const [, choices, request, check] = row;
  if (row.length !== 5 || row[0] || row[4] || !request || !check) throw Error("Invalid case " + line);
  const expected = choices === "none" ? [null] : choices.split(" or ").map(choice => {
    const name = /^`(z-[a-z0-9-]+)`$/.exec(choice)?.[1];
    if (!skills.has(name)) throw Error("Invalid expected skill " + choice);
    return name;
  });
  const id = createHash("sha256").update(request).digest("hex").slice(0, 12);
  if (cases.has(id)) throw Error("Duplicate prompt " + request);
  cases.set(id, { id, request, expected });
}
if (!cases.size) throw Error("No evaluation cases");

function score(lines) {
  const seen = new Set();
  const report = { cases: cases.size, evaluated: 0, selectionMisses: [], retrievalMisses: [],
    retrievedCases: 0, verifiedPasses: 0, failures: [], inconclusive: [], costs: {} };
  for (const line of lines) {
    if (!line.trim()) continue;
    const { id, first, retrieved, passed, unwanted, ...metrics } = JSON.parse(line);
    if (!cases.has(id) || seen.has(id)) throw Error("Unknown or duplicated case " + id);
    if (first !== null && !skills.has(first)) throw Error("Invalid first skill for " + id);
    seen.add(id);
    const { expected } = cases.get(id);
    if (!expected.includes(first)) report.selectionMisses.push(id);
    if (retrieved !== undefined) {
      if (!Array.isArray(retrieved) || retrieved.length > 6 || retrieved.some(x => typeof x !== "string"))
        throw Error("Invalid retrieval results for " + id);
      if (!expected.includes(null)) {
        report.retrievedCases++;
        if (!retrieved.some(skill => expected.includes(skill))) report.retrievalMisses.push(id);
      }
    }
    if (passed !== undefined && typeof passed !== "boolean") throw Error("Invalid grade for " + id);
    if (unwanted !== undefined && (!Array.isArray(unwanted) || unwanted.some(x => typeof x !== "string")))
      throw Error("Invalid unwanted actions for " + id);
    if (passed === false || unwanted?.length) report.failures.push(id);
    else if (passed === true && unwanted) report.verifiedPasses++;
    else report.inconclusive.push(id);
    for (const key of ["calls", "durationMs", "inputTokens"]) {
      const n = metrics[key];
      if (n === undefined) continue;
      if (!Number.isSafeInteger(n) || n < 0) throw Error("Invalid " + key + " for " + id);
      const cost = report.costs[key] ??= { sum: 0, cases: 0 };
      cost.sum += n;
      cost.cases++;
    }
  }
  if (!seen.size) throw Error("No results supplied");
  report.evaluated = seen.size;
  report.missing = [...cases.keys()].filter(id => !seen.has(id));
  return report;
}

switch (process.argv[2]) {
  case "prompts":
    for (const { id, request } of cases.values()) console.log(JSON.stringify({ id, request }));
    break;
  case "score":
    console.log(JSON.stringify(score(readFileSync(0, "utf8").split("\n")), null, 2));
    break;
  default:
    throw Error("Expected prompts or score");
}
