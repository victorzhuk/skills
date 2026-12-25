---
name: z-release-qualification
description: "Assess release readiness for a pinned candidate across repositories, services, clients, or environments. Use for promotion decisions, compatibility checks, and release holds. See [[z-deploy-pipeline]] for deployment automation and [[z-backup-recovery]] for restore drills."
---

# Qualify a release candidate

## Identify the candidate

Record the release scope and target. For each component, map the source revision to its immutable build identity, configuration revision, and observed deployment.
Include client channel, backend route, feature flags, and schema version where they affect behavior. Record references to secrets only.
Resolve moving tags and branch names before reusing evidence. Hold the decision if the running combination is unknown.

## Check compatibility and recovery

1. List required journeys, expected assertions, target environments, and evidence owners before testing. Use [[z-bdd]] for scenarios.
2. Trace each cross-component journey from the actual entry point through the service to a durable outcome. Check failure handling too.
3. Cover supported old and new combinations during rollout. Verify ordering constraints for migrations, clients that cannot update immediately, and rollback.
4. Identify the last known working combination, rollback trigger, authorized operator, and recovery check. Flag irreversible steps and require the agreed recovery evidence.

## Verify

Report one row per required check with candidate identities, actual target, expected and observed results, verdict, and evidence location.
Use [[z-verify-before-done]] for missing, flaky, and mismatched results. When a component changes, repeat checks that depend on it.
Local fixtures can prove local behavior only. A successful pipeline or reconciled manifest alone cannot prove the user journey.

Recommend **hold** for any unmet requirement. Give each blocker an owner if known, observable resume condition, and next check.
Recommend **ready** only when the exact candidate meets every agreed gate. Record promotion authorization separately.
Never deploy, publish, or roll back on the strength of a readiness assessment alone.
