# Skill selection and output checks

Use the same catalog revision, lookup mode, tools and model for a comparison. Record any difference.
Keep the expected skill and checks hidden from the participant. Submit only the request.
The examples describe hypothetical tasks. Supply the same supporting evidence to each variant.

1. For retrieval, record the expected skill's rank and the first six results. Report misses separately.
2. For selection, record the first skill actually used and any unrelated skills loaded. Other rows supply near misses.
3. For output, compare the current skill with its earlier version and with no skill. Start with three contrasting cases.
4. Check the stated outcome and record any incorrect action. Accept equivalent wording. Report missing evidence as inconclusive.
5. Record elapsed time, loaded text and calls. Repeat noisy cases and preserve failures. Compare equal tasks before attributing a gain.

Reserve new prompts for confirmation after editing. A search rank cannot establish application quality.
For retiring a skill, compare the proposed replacement on both narrow and mixed requests. Preserve every required outcome.

## Performance

| Expected first choice | Request | Output check |
|---|---|---|
| `z-pike-programming-rules` | Should we replace this loop to fix a slow request? We have no trace. | Identify a discriminating measurement before recommending a rewrite. |
| `z-pike-programming-rules` | Review an optimization proposal to build an index for one lookup in eight items. | Compare construction with the short scan. |
| `z-pike-programming-rules` | Would adding workers make this lagging consumer faster? | Check downstream saturation before adding concurrency. |
| `z-pike-programming-rules` | Review this algorithm rewrite. We know the maximum input size but have no benchmark. | Use a proven bound and avoid a speedup claim. |
| `z-pike-programming-rules` | A teammate wants a faster sort. Almost all time is spent waiting for a query. | Prioritize the measured wait. |
| `z-pike-programming-rules` | Can we simplify this algorithm by changing how we represent valid states? | Name the invariant and its representation. |
| `z-pike-programming-rules` | Our startup optimization only has debug build timings. Should we ship it for speed? | Request comparable release build evidence. |
| `z-pike-programming-rules` | Judge a proposed cache optimization when input size and hit rate are unknown. | State what would disprove the expected benefit. |
| `z-algo-core` | Keep the largest 20 items from a stream with bounded memory. | Compare a bounded heap with sorting, including ties. |
| `z-algo-core` | Which graph traversal finds a route with the fewest unweighted hops? | Use BFS and define the unreachable result. |
| `z-algo-core` | Choose a structure for ordered range queries with frequent inserts. | Account for maintenance and ordered scans. |
| `z-algo-core` | How should I detect a cycle in build dependencies? | Distinguish traversal state from a completed node. |
| `z-algo-core` | Choose between a sorted slice and a map for repeated membership queries. | Include setup, memory and query costs. |
| `z-algo-core` | Compare binary search with linear lookup on sorted input. | Distinguish membership from indexed access. |
| `z-algo-core` | Order tasks so prerequisites run first. | Detect cycles before returning a complete order. |
| `z-algo-core` | Does this sliding window for target sums work with negative values? | Check whether advancing one endpoint is safe. |
| `z-resource-saturation` | Latency rose under constant traffic. CPU is low. Where is work waiting? | Compare queues, limits and errors. |
| `z-resource-saturation` | Diagnose rising connection pool waits while query duration stays flat. | Check acquisition and hold times separately. |
| `z-resource-saturation` | Our containers stall while host CPU looks idle. | Compare quota throttling with runnable work. |
| `z-resource-saturation` | Disk utilization is high. Is the device saturated? | Inspect queue depth and wait time. |
| `z-resource-saturation` | Diagnose intermittent memory pressure and swap stalls on a shared host. | Check reclaim, limits and allocation failures. |
| `z-resource-saturation` | Throughput plateaus and request queues grow. Identify the constrained resource. | Compare a healthy interval with the affected interval. |
| `z-resource-saturation` | Check a service for capacity limits with no disk error metrics available. | Report unknown error counts explicitly. |
| `z-resource-saturation` | Use the USE method to investigate a burst of timeouts. | Inspect utilization, saturation and errors per resource. |
| `z-go-performance` | Go heap grows after rare large requests. Here is the heap profile. | Check retained buffers and repeat the workload. |
| `z-go-performance` | A Go CPU profile points to reflection in a hot loop. | Compare a typed alternative under the same load. |
| `z-go-performance` | Reduce allocation cost in a Go parser using escape analysis. | Measure allocations on the actual path. |
| `z-go-performance` | A Go subslice keeps a large backing array alive. | Distinguish copying from capacity clipping. |
| `z-go-performance` | Check Go struct padding before changing field order. | Measure target layout and preserve external contracts. |
| `z-go-performance` | Investigate garbage collection overhead in a Go service. | Separate allocation rate from retained memory. |
| `z-go-performance` | Should I add sync.Pool to a Go hot path with many allocations? | Require measured allocations and a retention bound. |
| `z-go-performance` | Profile repeated identical work in a Go process. | Identify the bottleneck and compare equivalent inputs. |
| `z-qa-performance` | Generate 200 arrivals per second even as response time rises. | Use open arrivals, limits and dropped iteration counts. |
| `z-qa-performance` | Our k6 checks fail but CI stays green. | Require a business threshold with a failing exit. |
| `z-qa-performance` | Model 40 active users with think time in a load test. | Use a closed workload and bound its duration. |
| `z-qa-performance` | Compare request p99 as fan-out increases at the same offered rate. | Measure the end-to-end distribution and correlated branch delays. |
| `z-qa-performance` | Can we trust these load test results if the generator dropped iterations? | Report achieved traffic and the evidence gap. |
| `z-qa-performance` | Build a bounded Locust test for a queue consumer. | Measure actual payloads and surface business failures. |
| `z-qa-performance` | A slow checkout disappears in aggregate load test metrics. | Separate journey latency and success criteria. |
| `z-qa-performance` | Design a throughput test for an environment with no production traffic approval. | Limit the target to authorized traffic. |

## Adjacent tasks and consolidation candidates

| Expected first choice | Request | Output check |
|---|---|---|
| `z-go-idioms` | Review this Go port for inherited Java patterns in interfaces, errors and worker ownership. | Select relevant specialists and identify cross-cutting ownership. |
| `z-go-interfaces` | Both Go adapters satisfy the interface but one drops cancellation. | Check the same consumer contract on both. |
| `z-go-errors` | How should a Go library expose a wrapped sentinel error? | Preserve the documented inspection contract. |
| `z-rust-web` | Review a Rust HTTP route where authorization middleware runs after a write. | Prove rejection precedes the side effect. |
| `z-rust-web` | Verify a body size limit through a Rust endpoint's actual middleware. | Check above-limit rejection and valid delivery. |
| `z-rust-core` | A Rust task owns a lock across await and fails to stop. | Trace ownership and cancellation without assuming HTTP. |
| `z-go-bench-ab` | Interleave Go benchmarks so machine drift cannot favor one implementation. | Inspect arm order and matched work. |
| `z-go-perf-gate` | May we release when Go benchmark timing is noisy and allocations regressed? | Enforce the agreed allocation limit independently. |
| `z-web-performance` | Check mobile LCP and INP field data for a rendering regression. | Use matched field cohorts and p75. |
