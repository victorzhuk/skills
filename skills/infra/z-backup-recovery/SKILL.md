---
name: z-backup-recovery
description: "Plan or verify a backup restore drill. Use for recovery point and time objectives, isolated restores, integrity checks, and recovery evidence. See [[z-release-qualification]] for release readiness and [[z-selfhost-deploy]] for VPS deployment."
---

# Verify backup recovery

## Define success

Identify the protected dataset, backup ID, restore point, dependencies, compatible versions, and approved handling location.
Agree on the maximum data loss (RPO), time to usable service (RTO), clock boundaries, and application assertions before starting.
Record an independent reference such as a committed transaction marker or a consistency report from the recovery point.

## Isolate the drill

1. Use read-only access to the backup. Check the manifest, integrity, complete incremental chain, and access to the required key versions without exposing secrets.
2. Provision a disposable destination. Confirm its account, endpoint, storage, and permissions independently of the source. Stop on overlap or ambiguity.
3. Block production writes, outbound notifications, scheduled jobs, and replication back to the source. Respect data access and retention limits.
4. Exercise a negative control with a disposable incomplete copy. Verify rejection before declaring recovery. Preserve the original backup.

## Restore and measure

Run the approved restore procedure in isolation. Record elapsed time through service startup and the required functional checks.
Verify schema, relationships, representative records, and application reads against the independent reference. Test writes only on disposable state.
Measure data loss from the simulated incident time back to the latest verified consistent point. Compare both measurements with the agreed objectives.
If the commit history or clock boundaries are missing, report the affected objective as unverified.

## Verify

Record the backup identity, target, versions, timestamps, checks, results, and redacted evidence locations.
Separate synthetic rehearsal results from recovery of the intended dataset. A completed backup job or a successful restore exit code alone cannot prove recovery.
Report missed objectives, failed controls, and blocked checks. Verify cleanup of owned resources and preserved source state, including after failure.
Keep production failover and replacement of existing data outside the drill unless separately authorized.
