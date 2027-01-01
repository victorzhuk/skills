---
name: z-qa-debugger
description: "Triage failed or flaky tests and summarize existing QA reports. Use for a failure census or retry analysis. See [[z-qa-orchestrator]] for a new QA run."
---

# Triage test failures

## Collect the run

For a report-only request, summarize the supplied evidence without rerunning tests. Mark unconfirmed causes as hypotheses and identify missing results.
Use the following steps for active investigation within the requested scope. Verify shell execution before active runs; if absent, stop as `BLOCKED` or stay explicitly report-only.

Read the runner configuration, task scope, and existing results. Start with the failing test or requested phase.
Reuse a matching run. Expand scope only when the task or evidence requires it.
For a complete failure census, disable early exit within the requested phase.

| Runner | Check |
|---|---|
| Go | Omit `-failfast`. The `-x` flag prints build commands. |
| Cargo | Use `--no-fail-fast` to continue other test binaries. |
| pytest | Check for `-x`, `--exitfirst`, or a restrictive `--maxfail`. |
| Vitest or Playwright | Inspect the installed runner's bail or maximum-failure settings. |

Apply [[z-testing-strategy]] for run limits. Capture the runner's exit status before filtering its output.

## Classify each failure

| Class | Observation | Next check |
|---|---|---|
| ASSERTION | Expected and actual values differ. | Compare the assertion with the product contract. |
| PANIC | A crash, panic, or invalid memory access occurred. | Inspect the stack and triggering state. |
| TIMEOUT | The run reached a deadline or stopped making progress. | Inspect locks, cancellation, and dependency health. |
| DEPENDENCY | Connection, startup, or protocol failure. | Inspect fixture setup, client configuration, and protocol error codes. |
| ENVIRONMENT / BLOCKED | Host/session mode, guard/sandbox denial, missing CLI/auth, or permission block. | Record the blocking layer and stop immediately; do not retry or blame app/fixture config. |
| FLAKY | Outcomes differ under equivalent conditions. | Compare ordering, timing, isolation, and environment. |
| UNKNOWN | Evidence supports multiple causes. | Name the probe that distinguishes them. |

A symptom can have more than one label. Establish the cause with a targeted probe.
Inspect resources that belong to the run. If the project disables Testcontainers cleanup, identify how it removes stale resources.
Interpret SQLSTATE and protocol codes against the dependency's version.

## Handle retries and report

Preserve the retry policy and every attempt. Playwright reports a first-attempt pass, a retry pass, or failure after all retries.
Classify a retry pass as flaky. Use bounded targeted repeats when the runner lacks retries. Halt repeats immediately on non-transient capability or guard errors.
Require the project's owner, issue, expiry, and release-risk decision before quarantine.

Report the revision, command, scope, limits, duration, exit status, and counts by outcome.
For each failure, include its signature, relevant path, evidence for the cause or remaining uncertainty, and next probe.
Identify incomplete checks and approved quarantine. Reproduce each repaired failure before claiming success.

[Playwright retry outcomes](https://playwright.dev/docs/test-retries). See [[z-systematic-debugging]] for diagnosis.

## Capture a property failure

Invoke [property-failure.sh](scripts/property-failure.sh) from the target project. Supply the script's installed path and a bounded command after `--`.

```sh
"$adapter" -- timeout 60s go test -count=1 -timeout=45s -p=1 -parallel=1 -run '^TestQueueModel$' .
"$adapter" -- timeout 60s cargo test --locked -j 1 --test properties -- --test-threads=1
```

The script returns the runner status and combines stdout and stderr. Success prints one line.
For large failures it prints replay hints and excerpts totaling up to 16 KiB.
Treat logs, replay commands and printed excerpts as private. Redact sensitive values before sharing any output.
Read the retained log for omitted details, then delete it when finished.
