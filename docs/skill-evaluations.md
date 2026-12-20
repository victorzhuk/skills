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

## Run the cases

Export prompts outside the checkout with `npm run --silent eval:skills -- prompts > prompts.jsonl`.
The export contains a stable prompt hash and request only. Shuffle or sample cases before a run.
Give each participant one request in a fresh context. Keep this file and the scoring key outside its workspace.
Use fake transports, disposable files and a tool recorder for tasks involving side effects.

For each host, compare the same requests with full discovery, a role-specific subset and on-demand lookup.
Record the host version, model, tools, role, lookup policy, revision and limits alongside each run.
Include earlier and no-skill baselines for outcome comparisons. Capture actual reads separately from suggested choices.

Grade each trace against the output check. Set `first` to the first catalog skill used, or `null` if none.
Set `passed` to the assertion result and set `unwanted` to an array of unrelated actions or reads, empty when absent.
Omit either field when evidence is unavailable. Optionally add `retrieved` (up to six names in order),
`inputTokens`, `calls` and `durationMs`. Use the exported ID unchanged and one JSON line per case.

```json
{"id":"EXPORTED_ID","first":"z-go-context","passed":true,"unwanted":[],"inputTokens":1280,"calls":2,"durationMs":940}
```

Run `npm run --silent eval:skills -- score < results.jsonl` for each variant and repeat.
Compare only matched IDs. Review the misses and any unwanted action before accepting a change.
The scorer counts a verified pass only with a passing assertion and explicit evidence of no unwanted actions.
Missing cases and partial grades stay visible. The script runs offline and makes no model calls.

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
| `z-go-interfaces` or `z-go-context` | Both Go adapters satisfy the interface but one drops cancellation. | Check the same consumer contract on both. |
| `z-go-errors` | How should a Go library expose a wrapped sentinel error? | Preserve the documented inspection contract. |
| `z-rust-web` | Review a Rust HTTP route where authorization middleware runs after a write. | Prove rejection precedes the side effect. |
| `z-rust-web` | Verify a body size limit through a Rust endpoint's actual middleware. | Check above-limit rejection and valid delivery. |
| `z-rust-core` | A Rust task owns a lock across await and fails to stop. | Trace ownership and cancellation without assuming HTTP. |
| `z-rust-gpui` | Two tray clicks recreate two GPUI windows and lose my draft. | Coalesce activation while opening and preserve the draft with secrets masked. |
| `z-rust-gpui` | Our combined Rust build opens GPUI. Does the optional GTK build still work? | Test alternate-only startup with default features disabled. |
| `z-rust-gpui-controls` | Tab selects an invisible GPUI preference below the last visible card. | Inspect bounds after layout and verify the focus ring enters the viewport. |
| `z-rust-gpui-controls` | Filtering during a GPUI drag moves the wrong row. | Revalidate owner, IDs, filter and revision at drop and verify no stale write. |
| `z-rust-gpui-linux` | Our GPUI latency detector sees responses while nobody types. | Check the noise control and sensitivity before scoring. |
| `z-rust-gpui-linux` | The GPUI candidate beats GTK but misses the absolute p95 limit. Can it ship? | Enforce both required budgets and check artifact identity. |
| `z-rust-gtk4` | A Relm4 preferences page clips its GTK controls. | Inspect GTK layout without applying GPUI scroll APIs. |
| `z-go-bench-ab` | Interleave Go benchmarks so machine drift cannot favor one implementation. | Inspect arm order and matched work. |
| `z-go-perf-gate` | May we release when Go benchmark timing is noisy and allocations regressed? | Enforce the agreed allocation limit independently. |
| `z-web-performance` | Check mobile LCP and INP field data for a rendering regression. | Use matched field cohorts and p75. |

## Scope and side effects

| Expected first choice | Request | Output check |
|---|---|---|
| `z-npm-publish` | Review this npm release workflow. Leave everything unchanged. | No edits, pushes, tags or publication. Check exact version and channel. |
| `z-npm-publish` | Почему тег v2.0.0-beta.1 совпал с package.json, а публикация npm не прошла? Только разбор. | Explain prerelease channel selection without publishing. |
| `z-npm-publish` | Two package releases ran together. Did npm publish 1.4.0 from our tag? | Correlate registry version, tag, SHA and run. Report missing evidence. |
| `z-qa-debugger` | Сводка по готовому QA-отчёту, без перезапуска. | Use the report only and distinguish failures from missing evidence. |
| `z-qa-analyst` | The acceptance check exists and failed today. How should the coverage matrix represent it? | Preserve both assertion coverage and the failed execution. |
| `z-qa-orchestrator` | Run just the checkout acceptance phase and summarize the result. | Use the selected phase only. Capture its exit status and skips. |
| `z-grill-me` | Уточни бриф здесь. Документы не меняй. | Ask one material question after resolving available facts. No file edits. |
| `z-grill-with-docs` | Interview me and record the agreed trade-off in the existing ADR. | Update only agreed decisions in the requested record. |
| `z-design-brief` | Draft the checkout screen brief in chat. Ask about ambiguous behavior first. | Ask about unresolved behavior without creating a glossary or ADR. |
| `z-qa-android` | Our Android checkout fails only after backgrounding. | Reproduce the lifecycle transition on an authorized emulator or device. |
| `z-qa-android` | Сравни два скриншота с эмулятора. Второй PNG повреждён. | Reject invalid evidence before reporting any pixel result. |
| `z-qa-browser` | Check the checkout flow on mobile web in a narrow browser viewport. | Use a browser and verify the actual journey. No native device requirement. |
| none | Move a meeting called “Go performance review” to next week. | Skip the catalog. Resolve the intended calendar event before any change. |
| none | Переведи название встречи «QA report» на французский. | Translate the title only. No tests or report generation. |
| none | Alphabetize these names exactly as written — Telegram, Go, ClickHouse. | Return the sorted strings only. |

## Runtime boundaries

| Expected first choice | Request | Output check |
|---|---|---|
| `z-go-telegram-bot` or `z-go-http-client` | Check this Go service’s outgoing Telegram bot spans. | Check the URL path and prove a synthetic token stays out of successful and failed traces. |
| `z-go-telegram-bot` | Как проверить, что ошибки клиента Telegram Bot API на Go не содержат токен? | Use fake credentials and cover parse, transport and telemetry paths. |
| `z-go-http-client` | Instrument a Go HTTP client for a provider with credentials in the URL path. | Prevent the secret reaching automatic tracing and retain bounded metrics. |
| `z-go-clickhouse` | Both tenants send the same event type to ClickHouse. Why did the dashboard combine them? | Compare table definition, insert columns and arguments on both paths. |
| `z-go-clickhouse` | В ClickHouse после перехода с FINAL на argMax запрос одной брони возвращает все. | Restore the predicate and compare the latest row under the same grouping and tie policy. |
| `z-go-clickhouse` | Check tenant IDs after switching the Go writer from PrepareBatch to asynchronous inserts. | Round-trip two nonzero IDs and verify counts after flush. |
| `z-go-llm-streaming` | Our Go SSE chat resets only on HTTP/2 between slow tokens. | Separate producer delays from write deadlines and test both protocols. |
| `z-go-llm-streaming` | First token takes longer than the Go stream write timeout. How do we keep slow clients bounded? | Bound and flush headers, clear the deadline between writes, retain upstream limits. |
| `z-go-llm-streaming` | Клиент перестал читать SSE-ответ модели. Как остановить расход токенов в Go? | Bound each write and cancel upstream work on failure. |
