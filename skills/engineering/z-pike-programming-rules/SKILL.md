---
name: z-pike-programming-rules
description: "Review an optimization proposal with Rob Pike's rules when the bottleneck, input size or data invariant is uncertain. Decide whether to rewrite a slow path, add workers or simplify an algorithm by changing its data representation. Use [[z-algo-core]] for concrete data structure choices."
---

# Apply Pike's programming rules

Use the rules that affect the decision. Keep unrelated code outside the review.

## Find the bottleneck

Start with the symptom under a representative workload. Trace where time goes before choosing what to change.
For a slow request, separate connection pool waits, query execution, and application CPU time.
If pool waits dominate, inspect queueing and connection hold times with [[z-resource-saturation]] before rewriting a loop.
If the query dominates, inspect its plan and row counts on a safe workload.

## Measure the effect

Record a baseline for the dominant cost and the outcome users experience.
Repeat the measurement with the same inputs, load, and percentiles.
For startup latency, compare release builds on the same representative device.
Without measurements, state the hypothesis and the cheapest check that could disprove it.
A proven workload bound can justify a change. Quantify speed only after measurement.

## Choose for actual input sizes

Check typical and maximum sizes and how often the operation runs.
A single scan of a short list may cost less than building a lookup table.
For repeated lookups, compare build time, memory use, and growth in total work as the list grows.

## Keep the implementation simple

Choose the simplest algorithm that meets the measured need and hard limits.
Before adding workers to a lagging consumer, check whether the downstream service is already saturated.
Preserve ordering, cancellation, failure handling, and visibility into stalled work.

## Represent valid states directly

Identify who owns each state, which transitions are valid, and what must remain true.
Choose types, keys, or constraints that enforce those properties.
For replayable events, define the identity of a delivery and the scope of ordering before choosing a queue.
For a resumable task, record completion against the task identity so a retry can recognize finished work.
See [[z-domain-modeling]] for ownership across domain boundaries.

## Verify

Cite the measurement, workload bound, or invariant that changes the recommendation.
Check the limiting case and the failure path. Claim a speedup only when comparable results support it.

These rules paraphrase Rob Pike's [Notes on Programming in C](https://www.lysator.liu.se/c/pikestyle.html#complexity).
See also [Pike Programming Rules](https://www.cs.unc.edu/~stotts/COMP346/Pike_Programming_Rules/). The examples are adaptations.
