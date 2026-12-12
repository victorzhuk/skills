import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { load } from "js-yaml";

const directory = new URL("../.github/workflows/", import.meta.url);
const workflows = readdirSync(directory).filter(name => /\.ya?ml$/.test(name))
  .map(name => load(readFileSync(new URL(name, directory), "utf8")));

test("only a validated master push can version or tag the catalog", () => {
  const changesets = workflows.flatMap(workflow =>
    Object.values(workflow.jobs).filter(job =>
      job.steps?.some(step => step.uses?.startsWith("changesets/action@")))
      .map(job => ({ workflow, job })));
  assert.equal(changesets.length, 1);
  const [{ workflow, job }] = changesets;
  assert.deepEqual(workflow.on.push.branches, ["master"]);
  assert.equal(job.if, "github.event_name == 'push' && github.ref == 'refs/heads/master'");
  assert.deepEqual(job.needs?.slice().sort(), ["scan", "skills"]);
  for (const id of job.needs) {
    const gate = workflow.jobs[id];
    assert.ok(!gate.if && !gate["continue-on-error"]);
    assert.ok(gate.steps.every(step => !step["continue-on-error"]));
  }
  assert.deepEqual(workflow.permissions, { contents: "read" });
  assert.equal(job.permissions.contents, "write");
  const action = job.steps.find(step => step.uses?.startsWith("changesets/action@"));
  assert.equal(action.with.version, "npm run version");
  assert.ok(job.steps.some(step => step.run?.includes('git rev-parse HEAD') && step.run.includes('$GITHUB_SHA')));
});

test("the lockfile and its root package match the catalog version", () => {
  const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"));
  assert.equal(lock.version, manifest.version);
  assert.equal(lock.packages[""].version, manifest.version);
});

test("actions are immutable and test jobs inherit read-only access", () => {
  for (const workflow of workflows) {
    for (const [id, job] of Object.entries(workflow.jobs)) {
      if (id !== "release") assert.ok(!job.permissions);
      for (const step of job.steps ?? []) {
        if (step.uses) assert.match(step.uses, /@[a-f0-9]{40}$/, step.uses);
      }
    }
  }
});

test("reviewing a release does not preapprove tools", () => {
  for (const skill of ["go/z-go-ci", "engineering/z-npm-publish"]) {
    const source = readFileSync(new URL("../skills/" + skill + "/SKILL.md", import.meta.url), "utf8");
    const metadata = load(source.split(/^---\s*$/m)[1]);
    assert.ok(!Object.hasOwn(metadata, "allowed-tools"), skill);
  }
});
