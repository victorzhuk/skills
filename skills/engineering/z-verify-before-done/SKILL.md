---
name: z-verify-before-done
description: "Verify whether a fix, build, test, or requirement is complete. Check if a previous commit, local fixture, or staging result proves the required outcome on the current revision and target. See [[z-testing-strategy]] for test selection."
---

# Verify a completion claim

## Select evidence

| Claim | Evidence |
|---|---|
| Tests pass | The required tests ran and passed. Identify skips and missing scenarios. |
| Lint passes | Checks covered the requested files and succeeded. Inspect findings even when the tool exits zero, as with `gofmt -l`. |
| Build succeeds | The build produced the intended artifact and returned success. |
| Bug fixed | The original failure now produces the expected result. |
| Regression test works | The test fails against the defect and passes with the fix. |
| Delegated work is complete | The reviewed diff and verification evidence satisfy the assigned scope. |
| Requirements are complete | Each requirement maps to an observed result. |
| Blocker claimed | Observed evidence identifies the actual blocking layer (missing tool, active host/plan mode, sandbox/guard denial, or checked config), not a guess. |

## Verify the result

Before running, list the required scenarios and at least one observable assertion for each. Empty selection or zero assertions cannot pass.
Match each result to its scenario, fixture, action, revision, artifact digest where applicable, and actual environment or device.
Keep local, staging, and production evidence separate. Substituting a mock, another target, or a different build requires explicit agreement to change acceptance.

1. Identify the revision, inputs, environment, and scope of the claim.
2. Run the command that proves the claim. Use the exact command when the caller supplies one.
3. Read the exit status, failures, skips, and warnings. A partial run supports only its observed scope.
4. Report the evidence beside the claim. If a prerequisite is missing, identify the unverified outcome.

Report PASS only for a complete match. Use FAIL for a violated assertion, BLOCKED for an unmet prerequisite, and NOT RUN for unexecuted checks.
User replies or prose never prove a tool, mode, or prerequisite is active; re-verify live state before resuming. Missing command execution reports `BLOCKED` or `NOT RUN`, never static-reading `PASS`.
Keep skip reasons, missing results, and flaky attempts visible. None establish acceptance.
Reuse evidence when it covers the same revision, artifact, inputs, environment, and scope.
After a relevant change, repeat the affected command. A compatible cache hit can supply evidence under the project's cache policy.
See [[z-testing-strategy]] for test depth and [[z-systematic-debugging]] for failure investigation.
