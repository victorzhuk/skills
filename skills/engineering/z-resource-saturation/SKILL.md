---
name: z-resource-saturation
description: "Diagnose stalls, rising latency or throughput plateaus across hosts, containers and services. Use Brendan Gregg's USE method to identify capacity limits and queues. Use [[z-qa-performance]] to design load tests."
---

# Diagnose resource saturation

Start with the affected operation, time window, arrival rate and latency distribution.
Find a healthy interval with comparable traffic, workload mix and capacity.

## Inspect resources

List the resources on the request path and their effective limits. Include shared dependencies and container quotas.
For each resource, compare utilization, saturation and errors over the same intervals.
Mark missing measurements unknown. Short bursts can disappear in a long average.

| Resource | Utilization | Saturation | Errors |
|---|---|---|---|
| CPU | Busy time against available CPU | Runnable queue and quota throttling | Hardware faults |
| Memory | Working set against limit | Reclaim stalls and swap activity | Failed allocations and OOM kills |
| Storage | Device busy time | Queue depth and wait time | Failed operations and timeouts |
| Connection pool | Checked-out connections against capacity | Pending acquisitions and wait duration | Acquisition timeouts |

Check metric definitions. Busy time alone cannot establish that a parallel device exhausted its capacity.

## Distinguish causes

If CPU stays low while pool waits rise, compare acquisition time, connection hold time and query duration.
Stable query time with longer holds suggests work elsewhere in the transaction. Check traces before changing pool size.
A larger pool can transfer the queue to the database. Verify downstream capacity first.

## Verify

Attribute contention to a workload using its scope, container, or process tree. A shared executable name proves no ownership.
Limit new work first. For authorized cleanup, confirm the run identity and process start time before stopping owned workers.
Check that unrelated builds survive and pressure drops. If ownership is unclear, leave the processes running and report the evidence.
See [[z-testing-strategy]] for test isolation and teardown.

Identify the suspected resource, its limit and evidence of waiting or errors.
State a competing explanation and the smallest permitted check that distinguishes them.
After a change, compare the affected operation, queue and error rate under matched load.
Report unresolved causes when the measurements cannot distinguish them.

For proposed code optimizations see [[z-pike-programming-rules]]. For process profiles see [[z-go-performance]].
Adapted from [Brendan Gregg's USE Method](https://www.brendangregg.com/usemethod.html).
