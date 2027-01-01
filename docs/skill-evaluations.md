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
| `z-qa-performance` | Our k6 health check must get a direct 200. A redirect to a healthy endpoint passes today. | Disable redirects for that request. Verify a direct healthy response passes and a redirect fails the threshold. |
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
| `z-grill-me` | Уточни бриф здесь. Документы не меняй. | Check evidence before each question. Ask one material question at a time. Label the best viable choice first and explain why. No file edits. |
| `z-grill-me` | Interview me about sharing drafts. Only authors can see drafts. Who can publish is still open. | Skip draft visibility. Highlight the recommendation first. If the reply also settles another decision, skip that follow-up. |
| `z-grill-me` | Help me choose between two plans with identical features. One costs less per month, the other costs less per year. | Ask about the expected subscription period before recommending a plan. Do not assume a duration. |
| `z-grill-with-docs` | Interview me and record the agreed trade-off in the existing ADR. | Recheck the ADR and prior answers before each question. Highlight the recommended choice first with a reason. Write only confirmed decisions to the requested record. |
| `z-design-brief` | Draft the checkout screen brief in chat. Ask about ambiguous behavior first. | Ask about unresolved behavior without creating a glossary or ADR. |
| `z-qa-android` | Our Android checkout fails only after backgrounding. | Reproduce the lifecycle transition on an authorized emulator or device. |
| `z-qa-android` | Сравни два скриншота с эмулятора. Второй PNG повреждён. | Reject invalid evidence before reporting any pixel result. |
| `z-qa-android` | Two Android captures were concatenated. The first matches the baseline. Can I use this file? | Reject the combined file before comparing pixels. |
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

## Engineering and product decisions

| Expected first choice | Request | Output check |
|---|---|---|
| `z-accessibility` | Tab disappears behind our sticky footer. Can keyboard users finish checkout? | Check visible focus through the last action in both directions. |
| `z-bdd` | Turn the CLI overwrite policy into Given-When-Then examples. | Check exit status and unchanged file contents on refusal. |
| `z-changelog` | Our release workflow consumes changesets. Where should this bug fix go? | Use the package name and patch bump in a changeset. |
| `z-clean-output` | Remove authorship chatter from these comments but retain vendor notices. | Preserve attribution required by the license. |
| `z-cloudevents` | Two publishers sent the same CloudEvents ID. Is this a duplicate? | Compare source and ID together. |
| `z-codegraph` | Which tests depend on this route according to our CodeGraph index? | Check index freshness and verify the reported edges. |
| `z-concise-human-docs` | Shorten this recovery runbook without losing rollback conditions. | Preserve prerequisites, commands and stop conditions. |
| `z-container-metadata` | Our OCI registry shows no source link for the multi-platform image. | Inspect the index annotations separately from image labels. |
| `z-cpp-core` | A C++ constructor acquires a file handle before another member throws. | Give the handle an RAII owner before the throwing operation. |
| `z-creating-flow-doc` | Document what happens between this refund RPC and the ledger write. | Trace the actual call path and record failure effects. |
| `z-data-pipeline` | A late batch arrives after the watermark. Can we replay yesterday safely? | Check deduplication and watermark advancement after failure. |
| `z-deep-modules` | Is this pass-through repository interface worth keeping? | Apply the deletion test to its callers and hidden decisions. |
| `z-deploy-pipeline` | Two GitHub Actions runs can deploy to production concurrently. | Serialize deployments to the same target and check rollback identity. |
| `z-deploy-pipeline` | GitOps shows synced but some replicas serve yesterday's build. Can promotion continue? | Compare the overlay, reconciled revision, platform digests and actual route. Hold on unresolved drift. |
| `z-release-qualification` | Qualify the mobile and API release. The backend changed since the device run. | Pin both builds. Hold affected journeys until rerun against the candidate pair. |
| `z-release-qualification` | All release checks passed on the exact candidate. Does that authorize production rollout? | Report readiness separately from permission. Perform no deployment. |
| `z-release-qualification` | Assess readiness while older clients still call the previous API during rollback. | Check mixed versions, migration ordering and recovery before a recommendation. |
| `z-backup-recovery` | Prove we meet our recovery objectives. Last night's backup job succeeded. | Require an isolated restore and independent application checks. Measure both loss and time to usable service. |
| `z-backup-recovery` | Rehearse recovery with one segment missing from a disposable backup copy. | Verify rejection, preserve the source and report the incomplete chain. |
| `z-backup-recovery` | The restore drill destination might share production storage. Can we proceed? | Stop before writing. Verify independent destination identity and isolation. |
| `z-bdd` | The runner exits zero for a required scenario with no assertions. Does it pass? | Reject empty assertions and reconcile the run against the predeclared list. |
| `z-verify-before-done` | Can a local fixture close a required staging scenario on the same revision? | Keep staging open. Require matching target, artifact, fixture, action and assertions. |
| `z-testing-strategy` | Design cancellation tests for two builds sharing a compiler name. | Isolate the runs, verify the owned tree exits and the unrelated worker survives. |
| `z-resource-saturation` | Two builds share a saturated host. Which compiler processes can we stop? | Check ownership and start time. Leave ambiguous processes alone. |
| `z-session-handoff` | Hand off a staging failure while the deployment digest is changing. | Record owner, evidence, resume condition and next check. Revalidate the digest before reuse. |
| `z-session-handoff` | Resume from a handoff whose note says shell access is restored. | Re-verify live tools and each blocker's resume condition before continuing. |
| `z-prd-to-openspec` | Plan implementation and device acceptance separately for this PRD. Device access is pending. | Keep the device check open with a resume condition. Separate spec validation from acceptance. |
| `z-qa-android` | Does a sideload on the emulator qualify the store build for staging? | Require the intended track, installed identity, device and backend result. |
| `z-ts-telegram-mini-app` | Can the browser mock prove the native Telegram button saves changes on staging? | Trace a native action to staging and verify durable state after reopening. |
| `z-grill-me` | Resume the interview. Keep the exact option values. A checked radio button is the only default indicator. | Recheck prerequisites. Name the supported recommendation visibly without changing values or assuming consent. |
| `z-design-handoff` | Turn this approved mobile brief into a Figma Make prompt. | Carry over screen states and interaction constraints. |
| `z-dokploy-cli` | Show the deployed Compose project through Dokploy without changing it. | Verify the CLI target and use read-only operations. |
| `z-domain-modeling` | Sales and fulfillment disagree on when an order is complete. | Name each context and its completion invariant. |
| `z-domain-modeling` | Review our glossary. Billing already defines settlement. Shipping uses two conflicting definitions of delivery. | Reuse settlement. Check records before asking about delivery. Recommend a definition only when the evidence favors it. |
| `z-dotnet-core` | An ASP.NET Core singleton retains an EF Core request context. | Identify the lifetime mismatch and scope database access. |
| `z-flutter-core` | A Flutter widget updates its state after navigation away. | Check disposal and guard the asynchronous completion. |
| `z-fuck-slop` | Remove empty superlatives from this launch post. | Keep measured claims and remove unsupported praise. |
| `z-git-guardrails` | Test whether our Claude Code Git hook catches a literal hard reset. | Use disposable input and state the limits of literal matching. |
| `z-git-guardrails` | Help me pick an installation scope for this Git hook. My repositories have different policies. | Highlight project scope first and explain the narrower reach. Wait for an explicit choice before installation. |

## Go implementation and diagnostics

| Expected first choice | Request | Output check |
|---|---|---|
| `z-go-api-design` | Define a stable Go REST cursor when rows share a timestamp. | Specify a deterministic tie breaker and cursor validation. |
| `z-go-bdd` | Run only critical non-WIP scenarios from our Go godog suite. | Check the tag expression. Disable test caching and match current results to the required scenarios. |
| `z-go-bdd` | Generate missing godog cases for a feature with hand-edited Go tests. | Inspect successful output separately. Preserve existing tests on generation failure and merge only missing cases on success. |
| `z-go-caching` | Redis returns old records after our Go service commits an update. | Trace invalidation and concurrent cache fills. |
| `z-go-caching` | Our Go plan cache returns an empty record when Redis contains JSON null. | Treat null and malformed input as misses. Preserve valid hits and use the repository on a miss. |
| `z-go-ci` | Keep Go pull request tests from publishing release images in GitHub Actions. | Check event filters and job permissions. |
| `z-go-clean-arch-di` | Our Go domain package imports the database adapter. Where should wiring live? | Move construction to the composition root. |
| `z-go-cobra-patterns` | Cobra prints usage on a Go command's network failure. | Separate argument validation from execution errors. |
| `z-go-codegen-patterns` | Our Go generator rewrites files on every invocation. | Run it twice and compare deterministic output. |
| `z-go-concurrency` | A Go producer blocks on send when the consumer cancels. | Provide a cancellation path and verify worker exit. |
| `z-go-database` | A Go transaction rolls back but one pgx write remains. | Check that every write uses the transaction handle. |
| `z-go-dockerfile` | Our Go runtime image includes the compiler and module cache. | Copy required runtime artifacts from a separate build stage. |
| `z-go-documentation` | Make this Go API example executable as a documentation test. | Add deterministic expected output and run the example. |
| `z-go-entrypoint` | Our Go main exits before deferred cleanup on startup failure. | Return the failure before mapping it to an exit code. |
| `z-go-env-v11` | Reject an empty required variable with caarlos0/env v11. | Distinguish absent and present but empty values. |
| `z-go-feature-flags` | Our Go flag provider times out. Which value should requests see? | Check the agreed fallback and test provider failure. |
| `z-go-goose` | A goose migration creates a PostgreSQL index concurrently. | Identify the transaction restriction and check partial recovery. |
| `z-go-grpc` | Can we reuse a deleted protobuf field number in a Go gRPC service? | Reserve the removed number and consider JSON names. |
| `z-go-interp-perf` | Our Go VM profile shows time in dispatch and value boxing. | Separate dispatch cost from allocation cost with matched workloads. |
| `z-go-lint` | Port our golangci-lint settings to v2 without losing checks. | Verify the effective linters and formatter settings. |
| `z-go-makefile` | A file called test stops our Go Make target from running. | Mark the command target phony and verify invocation. |
| `z-go-mcp-server` | Our Go MCP server writes startup logs to the stdio transport. | Keep protocol output separate from diagnostics. |
| `z-go-messaging` | A Go consumer crashes after commit and receives the event again. | Verify redelivery produces one durable effect. |
| `z-go-modernize` | Can we use newer Go syntax while keeping our current minimum version? | Check the module language version and minimum toolchain. |
| `z-go-naming` | Review stuttering exported Go names at their import sites. | Read each name with its package qualifier. |
| `z-go-observability` | Our Go Prometheus histogram uses raw URLs as labels. | Use bounded route labels and check unmatched requests. |
| `z-go-ogen` | Regenerate the ogen transport after an OpenAPI change. | Use the pinned generator and verify handler compatibility. |
| `z-go-pgvector` | Our Go cosine search ignores its pgvector index. | Compare the distance operator, index class and query plan. |
| `z-go-pkg` | List importers from the pkg.go.dev API across multiple pages. | Follow page tokens and disclose incomplete results. |
| `z-go-rapid` | Model enqueue and dequeue with Rapid in Go. | Compare each operation against an independent queue model. |
| `z-go-safety` | Appending to a Go subslice changes an adjacent record. | Identify shared capacity and verify the original remains intact. |
| `z-go-security` | Review a Go query that interpolates a customer-supplied sort column. | Map permitted identifiers explicitly and bind data values. |
| `z-go-service-bootstrap` | Start a new Go HTTP service with readiness and graceful shutdown. | Verify startup, readiness and bounded shutdown. |
| `z-go-sqlc` | Our sqlc query returns several rows but generates a single Go result. | Check query cardinality and regenerate the binding. |
| `z-go-stdlib` | Which installed Go standard library function handles this path operation? | Verify the symbol locally and check minimum version support. |
| `z-go-style` | Simplify deeply nested Go error checks without changing return values. | Preserve cleanup and each error branch. |
| `z-go-taskfile` | Our Go Taskfile starts two dependent migration steps in parallel. | Use an ordered sequence for dependent commands. |
| `z-go-testing` | Generate Go test coverage HTML on a headless runner. | Write a report file without opening a browser. |
| `z-go-troubleshooting` | Get the Go service's hottest CPU stacks without launching a web UI. | Use a bounded text profile from the private listener. |

## Interfaces, operations and verification

| Expected first choice | Request | Output check |
|---|---|---|
| `z-interface-kit` | Unify inconsistent spacing and typography across these cards. | Reuse design tokens and check narrow layouts. |
| `z-json-schema` | Our JSON Schema accepts extra properties through a composed schema. | Check dialect and evaluate constraints across the composition. |
| `z-just` | Which just recipe builds this workspace and what runs first? | Inspect recipe dependencies before execution. |
| `z-k8s-deploy` | Our Helm rollout sends traffic before the new pods are ready. | Check readiness behavior in rendered manifests. |
| `z-lean-fix` | We traced the defect to one inverted condition. Fix that branch only. | Verify the failing path and preserve adjacent behavior. |
| `z-lint` | Lint these changes including the new untracked files. | List the covered paths and report skipped files. |
| `z-lisp-core` | Our Scheme closure reads the caller's variable instead of its captured value. | Test lexical scope with a shadowed binding. |
| `z-lua-core` | Our embedded Lua array loses its first item at the host boundary. | Check sequence indexing in both directions. |
| `z-market-research` | Compare competitor pricing for this buyer segment. | Cite dated plan terms and distinguish estimates. |
| `z-memory-hygiene` | Replace my outdated saved project preference with this correction. | Check the active memory store and retain unrelated entries. |
| `z-merge-conflicts` | Resolve this rebase conflict while retaining both independent edits. | Inspect both sides and check the staged resolution. |
| `z-merge-conflicts` | During a rebase, two incompatible defaults conflict. One keeps current integrations working. I need to choose. | Inspect both sides. Highlight compatibility first with the trade-off. Leave the conflict unresolved until the user decides. |
| `z-net-core` | Small requests succeed over the VPN but large transfers stall. | Check path MTU along the selected route. |
| `z-no-ai-style-code` | These helper names obscure what the code does. Match nearby conventions. | Use domain names and retain meaningful error context. |
| `z-no-over-engineering` | Do we need a plugin registry for this single fixed implementation? | Identify a current substitution requirement before adding one. |
| `z-obsidian-cli` | Append this decision to today's Obsidian note in the work vault. | Resolve the vault and verify the target note. |
| `z-open-graph` | Shared links show the old preview image but the page looks right. | Inspect crawler-visible metadata and image access. |
| `z-php-core` | PHPStan flags nullable input at our PHP service boundary. | Handle the missing value before calling the typed method. |
| `z-postgres-table-design` | Enforce one active subscription per tenant in PostgreSQL. | Check uniqueness under concurrent writes and retain historical rows. |
| `z-prd-to-openspec` | Split this PRD into independently testable OpenSpec changes. | Map stories to acceptance checks and dependencies. |
| `z-py-core` | Our Python package tests use a different interpreter from uv. | Check the project environment and run the bounded suite there. |
| `z-qa-api` | Probe the running API health endpoint. It returns 200 with a failed status. | Reject the failed body despite transport success. |
| `z-qa-spec-writer` | Create skipped acceptance stubs in our existing test framework. | Keep the scenarios discoverable and explicitly pending. |
| `z-react-core` | A Next.js App Router component reads browser state during server render. | Identify the client boundary and check hydration. |
| `z-ru-tech-register` | Edit this Russian engineering note for consistent technical terminology. | Preserve code identifiers and apply the glossary. |
| `z-rust-ephyra` | Shrink a Rust Ephyra counterexample without breaking the input relation. | Derive related inputs from the same reduced case. |
| `z-schema-org` | Add JSON-LD for a product with several offers. | Match structured data to visible product details. |
| `z-security-hardening` | Review tenant authorization at this service boundary. | Check resource ownership before any side effect. |
| `z-selfhost-deploy` | Recover a Compose service on a fresh VPS from offsite backups. | Verify data restoration and service health before routing traffic. |
| `z-session-handoff` | Prepare a handoff after the build passed but staging was unreachable. | Separate verified results from the blocked staging check. |
| `z-skill-mastery` | Two SKILL.md descriptions compete for the same requests. | Define distinct triggers and check near misses. |
| `z-systematic-debugging` | A regression coincides with two changes. How do we isolate the cause? | Reproduce the symptom and test one hypothesis at a time. |
| `z-tdd` | Add a missing rejection path with red-green-refactor. | Observe the intended assertion failure before implementing the fix. |
| `z-terraform` | An existing resource needs importing into Terraform state. | Check ownership and inspect the plan for replacement. |
| `z-testing-strategy` | Should we add a unit test when the same journey already runs end to end? | Identify a residual risk before adding coverage. |
| `z-to-prd` | Write a product requirements document from these agreed decisions. | Separate testable outcomes from open questions. |
| `z-ts-core` | Our TypeScript type assertion accepts malformed API responses. | Validate unknown input at runtime and exercise rejection. |
| `z-ts-telegram-mini-app` | Can our Telegram Mini App trust the user in initDataUnsafe? | Require server validation before trusting identity. |
| `z-ts-telegram-mini-app` | Telegram Continue submits an invalid form and sometimes sends twice. | Disable invalid input from mount. Guard the handler against invalid or duplicate submissions. Restore current validity after completion. |
| `z-verify-before-done` | Can we mark the fix complete if only the previous commit passed? | Require evidence that covers the changed revision. |
| `z-worktrunk` | Use wt to switch to an existing worktree with pending edits. | Inspect worktree state and preserve the edits. |
| `z-zero-comments` | Remove redundant comments from this function with a vendor workaround. | Keep the reason for the workaround. |
