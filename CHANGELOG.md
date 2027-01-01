# Changelog

## 0.19.1

### Patch Changes

- [`81cb684`](https://github.com/victorzhuk/skills/commit/81cb684a84543b95839e1c664f89d06d2a114851) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Stop action skills early with a named blocker when required tools, permissions, or targets are missing, and keep mutating commands out of read-only checks. Bound long-running diagnostics and fail fast on unauthorized Android devices and missing health-probe tools.

  Fix the Telegram Mini App initialization example, the benchmark tool preflight, the Kubernetes render-and-diff chain, and golangci-lint config detection.

## 0.19.0

### Minor Changes

- Add release qualification and isolated backup recovery skills. Tighten test cleanup, acceptance evidence, deployment checks, and handoffs after interrupted work.

### Patch Changes

- `z-grill-me` and `z-grill-with-docs` now recheck each question against evidence and prior answers, skip settled topics, and highlight the recommended option first.

- Clarify unresolved glossary, hook installation, and merge decisions before acting. Preserve edited Go tests during generation and request fresh BDD results.

  Reject extra PNG data, redirected health checks, and null cache entries. Prevent invalid and duplicate Telegram form submissions.

## 0.18.0

### Minor Changes

- Add Rust skills for GPUI window lifecycle, controls and Linux qualification.

### Patch Changes

- Keep Go coverage and profiling examples headless. Reject stale GPUI drops and mask secrets on window restore. Add selection cases for every catalog skill.

## 0.17.2

### Patch Changes

- [#6](https://github.com/victorzhuk/skills/pull/6) [`c8c1233`](https://github.com/victorzhuk/skills/commit/c8c123375559682c4631db36576cd5f8fe5585d6) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Protect token-bearing HTTP calls, preserve tenant IDs and streaming deadlines, and correct health probes, release checks, Git filtering and UI examples. Improve standalone installs, validate the same skills across checks, and require tests and scanning before tagging.
  The API health probe requires Bash, curl 8.4+ and jq. To accept a reviewed scan exception, use `npm run scan -- --accept z-name FINGERPRINT --reason "Review rationale"`. Each approval covers one finding or parser limit.

## 0.17.1

### Patch Changes

- [`803af00`](https://github.com/victorzhuk/skills/commit/803af0008410615fb18138fb1eded00b3b828d94) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Make accessibility example labels visible and clarify image descriptions, skip links and valid markup.

## 0.17.0

### Minor Changes

- [`6e7a8e5`](https://github.com/victorzhuk/skills/commit/6e7a8e53cf6ecdaa1d69b68e4af8d1938661ab9c) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add Pike's programming rules and resource saturation diagnostics. Correct deployment, API, migration and testing examples. Expand guidance on module boundaries, retries, event ordering and tail latency.

## 0.16.1

### Patch Changes

- [`4d1e90a`](https://github.com/victorzhuk/skills/commit/4d1e90a3116db9873efe80096ef32bd4d32fab7b) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Clarify verification steps across the skill catalog, including CloudEvents payload validation, Go lint suppressions, and reporting skipped test coverage.

## 0.16.0

### Minor Changes

- [`7e55f2a`](https://github.com/victorzhuk/skills/commit/7e55f2af153eaeb6a9bf5be685851b5ece69cb57) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add Rapid state-machine testing, Ephyra metamorphic testing, and a shell adapter for failure evidence.

## 0.15.0

### Minor Changes

- [`2d2ecfc`](https://github.com/victorzhuk/skills/commit/2d2ecfcff31c1a41ecf133a16a8f895f63afa180) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add Android device QA guidance and scripts for adb control, headless emulation, and exact screenshot comparison.

- [`ab04cb4`](https://github.com/victorzhuk/skills/commit/ab04cb46ab0f1a2c974eba1d99234f507c068af6) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add z-just for discovering, running, and writing justfile recipes.

### Patch Changes

- [`ab04cb4`](https://github.com/victorzhuk/skills/commit/ab04cb46ab0f1a2c974eba1d99234f507c068af6) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Shorten skill descriptions and procedures across the catalog. Correct version-specific commands, test evidence requirements, and accessibility examples.

## 0.14.4

### Patch Changes

- Preserve boundaries with a current purpose when simplifying code. Remove usage-count requirements and the one-line comment limit from lean fixes.

## 0.14.3

### Patch Changes

- [`b21d615`](https://github.com/victorzhuk/skills/commit/b21d615903bcc6fb05e7e3cdb3c5fec451b61482) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Check exact branch references before permitting cleanup, and reject malformed skill metadata and missing local resources. Add regression coverage for both validation paths.

  Require release prerequisites and complete payment-idempotency handling. Preserve HTTP shutdown errors and independent cancellation for shared work, and align Goose commands and lint suppression settings.

  Correct SSH authentication, double-NAT forwarding, JSONB queries, reactive banners, and async application-lifespan tests. Clarify npm setup requirements, version assertions, and Worktrunk's staging behavior.

## 0.14.2

### Patch Changes

- Reassess a shared premise when two fixes fail the same check, and identify state writers and ownership before another patch.
  Prefer independent worker state when sharing is unnecessary, while preserving required shared-state coordination.

- Correct cancellation and shutdown guidance: guard pipeline receives as well as sends, distinguish RabbitMQ abort-and-redeliver from graceful drain, and make HTTP drain-timeout recovery explicit.
  Mark SIGABRT diagnostics as process-terminating and bound the Git-filter test command.
  Preserve required documentation and tooling markers during comment cleanup, remove an invented outcome from a rewrite example, and present GTK shell and tray choices as examples.

## 0.14.1

### Patch Changes

- [`e5603f8`](https://github.com/victorzhuk/skills/commit/e5603f8540148c0ebc201f3362bfb3af059150bd) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Align clean-output descriptions with required provenance, generated-file markers, and relevant tool and model names.
  Match flow-document descriptions to local conventions and the Mermaid default.
  Clarify that visual review uses available capabilities and requires explicit authorization to introduce screenshot-regression tooling.
  Add criteria that evaluate skill improvements and retention using observed task outcomes.

## 0.14.0

### Minor Changes

- [`ba0688d`](https://github.com/victorzhuk/skills/commit/ba0688d3d1072aa650a424dcf823c6374130a422) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add `z-web-performance` for page-rendering performance - Core Web Vitals thresholds, the
  field/lab/RUM evidence split, and regression attribution by deploy boundary.

  Correct acceptance and data defects the audit found: the godog harness template now sets
  `Strict` so undefined and pending scenarios fail CI, `argMax` is documented with the
  invariants that make it equivalent to `FINAL`, the env mirror uses the library's field
  params instead of a `grep`/`comm` pair, the RabbitMQ consumer owns its cancellation, and
  the image build passes `VERSION`, `GIT_COMMIT`, and `BUILD_DATE`.

  Resolve contradictory cross-skill rules for lean fixes, verification, TDD, lint repair,
  and troubleshooting, and correct the Rust, Flutter, and frontend guidance.

  Harden the shipped tooling: the Git guard blocks backslash-escaped commands, the baseline
  matcher escapes regex metacharacters, the sanitization check catches prefixed paths, and
  every workflow action is pinned to a commit SHA.

- [`b45e4b4`](https://github.com/victorzhuk/skills/commit/b45e4b48c6c004e812d3043f159cdd254f3b9e17) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add a reuse ladder and explicit safety boundaries to `z-no-over-engineering`. The skill now
  prefers existing repository code, standard-library and native platform features, and installed
  dependencies before writing new code, and names the validation, data-loss handling, security,
  accessibility and test surface that a smaller diff may not shorten. Reuse guidance is adapted
  from Ponytail (MIT), whose notice ships as the skill-local `LICENSE.ponytail`.

- [`6fdaf0a`](https://github.com/victorzhuk/skills/commit/6fdaf0a19197d8949f09f24b6ef3655307f94afd) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add z-worktrunk: manage git worktrees with the worktrunk `wt` CLI, aimed at parallel agent workflows.

## 0.13.0

### Minor Changes

- [`c309298`](https://github.com/victorzhuk/skills/commit/c3092987ecacd01992080fa529cef9223a78b10d) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add `z-go-service-bootstrap`, a day-0 checklist for a new Go web service, and close the
  bootstrap gaps across the Go skills: a must-have `golangci.yml` baseline in `z-go-lint`,
  `.env.example` plus a `direnv` `.envrc` in `z-go-env-v11`, three-symbol version stamping
  (`Version`/`CommitHash`/`BuildDate`) in `z-go-makefile` and `z-go-dockerfile`, a local
  Compose stack and a Trivy image scan, an isolated `/metrics` management listener and a
  `/healthz`+`/readyz` producer contract in `z-go-observability`, a hand-written tech-endpoint
  rule in `z-go-ogen`, and inbound timeouts plus graceful drain in `z-go-safety` and
  `z-go-entrypoint`.

## 0.12.0

### Minor Changes

- [`d56c841`](https://github.com/victorzhuk/skills/commit/d56c8419e488ecb7b4ab88b776e793b1cb53b77a) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add `z-go-entrypoint` for Go entrypoints: a thin `main` driver over a testable
  `run` harness, with injected args and streams, `flag.ContinueOnError` bound to
  stderr, `signal.NotifyContext`, and explicit dependency construction. Update the
  Go domain index, the top-level catalog, and the provenance inventory.

## 0.11.0

### Minor Changes

- [`bf50d33`](https://github.com/victorzhuk/skills/commit/bf50d33cb69e32161ffb5275abb0c5e952a1d908) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Six skills join the catalog: `z-postgres-table-design`, `z-accessibility`, `z-interface-kit`, `z-dokploy-cli`, `z-lint` and `z-obsidian-cli`. `z-systematic-debugging` gains a deep-analysis protocol with five supporting references for bugs that survive the standard loop. Third-party-derived material carries its upstream MIT notice in `NOTICE.md`. The catalog description budget rises from 40,000 to 43,000 characters to fit them.

- [`740e357`](https://github.com/victorzhuk/skills/commit/740e3576b69fa0499c1787daf1ff633806d258bd) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add shared BDD acceptance contracts for UI, API, and CLI products.
  Make repeatable E2E scenarios with explicit assertions the primary acceptance gate.
  Limit new unit and integration tests to named residual risks while preserving existing tests.
  Align QA execution, Go harness guidance, and OpenSpec planning with the same policy.
  Correct source ownership and flat installation guidance.

- [`7d98a3a`](https://github.com/victorzhuk/skills/commit/7d98a3ab633c8a96cb37d7d606e15d41d4f3f5b4) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add five skills for metadata and schema standards: `z-container-metadata` for OCI
  annotations and legacy Label Schema migration, `z-schema-org` for structured web
  content and consumer validation, and `z-json-schema` for payload contracts,
  validator behavior, and compatibility checks. Add `z-cloudevents` for event
  envelopes and protocol mappings, and `z-open-graph` for shared-link metadata and
  preview verification. Update catalog entries, sibling links, and the provenance
  inventory. Shorten three existing descriptions to stay within the catalog budget.

### Patch Changes

- [`c8c6ec0`](https://github.com/victorzhuk/skills/commit/c8c6ec046fad26235ac4df70c8318c43b87184b8) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Bound every runnable test example in the public catalog and repair QA delegation guidance

- [`248a2e8`](https://github.com/victorzhuk/skills/commit/248a2e8aad79cfd29fc4a7c9dc9929f0cf975759) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Scope singleflight state to service instances and constrain panic recovery.
  Qualify interface design defaults and unify constructor configuration guidance.
  Check golden-file reads, clarify test goroutine restrictions, and retain Testify
  as the house convention. Add API cleanup, concurrency, and cancellation checks
  to documentation guidance.

- [`9bb14eb`](https://github.com/victorzhuk/skills/commit/9bb14eb9d39d6c9a3740b459fecf0cdc099545d8) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Strengthen security guidance for LLM tools, retrieval, memory, and dependencies. Correct Go request limits, MCP authorization, password storage, and streaming examples.

- [`7d98a3a`](https://github.com/victorzhuk/skills/commit/7d98a3ab633c8a96cb37d7d606e15d41d4f3f5b4) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Correct unsafe examples and conflicting guidance across the skill catalog.
  Repair message acknowledgement, feature targeting, transactions, secret handling,
  authorization, deployment, and QA verification. Preserve test limits through build
  wrappers and keep workflow decisions with the caller. Update protocol and CLI
  guidance, remove unsupported project assumptions, and shorten duplicated references.
  Add regression checks for the literal Git command filter.

- [`ae224f8`](https://github.com/victorzhuk/skills/commit/ae224f8406142285b3323195287c067df0ba5d2e) Thanks [@victorzhuk](https://github.com/victorzhuk)! - CI now scans every skill with NVIDIA SkillSpector (`npm run scan`) and fails on new HIGH or CRITICAL findings; reviewed false positives are baselined per skill in `.skillspector/`. `z-go-http-client` rewords one retry-pitfall sentence the scanner read as an exfiltration instruction.

## 0.10.1

### Patch Changes

- [`546c250`](https://github.com/victorzhuk/skills/commit/546c25042868afe06f87bcd301212f4ef7177616) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Catalog accuracy pass. `skills/README.md` now indexes all 17 domains with correct skill counts (it listed 6 and three stale counts); `docs/inventory.md` gains the 16 provenance rows missing since the July domain expansion, with the phase sections renumbered back into chronological order. Corrected the stale `z-go-modernize` version range (1.21–1.26 → 1.21–1.27) and the TypeScript, Writing, and Engineering domain blurbs. `z-go-bdd`, `z-go-clean-arch-di`, and `z-go-cobra-patterns` now link the `references/` and `assets/` files they shipped with but never referenced, which is what makes those files loadable at all. Catalog entries are also resynced with their skill descriptions: 21 had drifted into paraphrase or stale wording (`z-go-safety`, `z-go-messaging`, `z-go-stdlib`, `z-go-idioms`, `z-go-feature-flags` and others), and 12 more were truncated mid-connector.

## 0.10.0

### Minor Changes

- New `z-grill-me` skill: the request-grilling interview as a four-stage loop — sharpen the raw ask into a brief, grill the brief against the codebase, grill it against the project's own records (CONTEXT.md, ADRs, PRDs, specs), then grill the user one question per turn, and close with a decision list. `z-grill-with-docs` now delegates the loop to it and keeps only the recording discipline layered on top: CONTEXT.md updated the moment a term resolves, an ADR only for hard-to-reverse trade-offs.

## 0.9.1

### Patch Changes

- [`b9bbeb9`](https://github.com/victorzhuk/skills/commit/b9bbeb93bc27513d57316eda04cf38984a95d7c6) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Scope testing, debugging, and lint guidance under a delegated dispatch: seams
  and test mode arrive fixed, instrumentation stays inside the file budget,
  sealed contract tests are never edited directly, and repo-wide lint stays with
  the caller's merge gate. Trim four descriptions for catalog budget.

- [`b9bbeb9`](https://github.com/victorzhuk/skills/commit/b9bbeb93bc27513d57316eda04cf38984a95d7c6) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Correct Go guidance for channel ownership and shutdown, timer compatibility,
  shallow copies, method sets, generic comparability, loop-version migration,
  and test contexts. Replace unconditional allocation claims with measured
  compiler behavior, and add retained-memory and bounds-check guidance.

## 0.9.0

### Minor Changes

- [`7ea3538`](https://github.com/victorzhuk/skills/commit/7ea3538fec6858ce7cddd03bcd476e97bde5b423) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Two new Go skills: `z-go-stdlib` (stdlib-first discovery — `go doc` lookup workflow, task→package coverage map through Go 1.27, commonly-reinvented-wheels table, dependency gate) and `z-go-idioms` (official-canon design idioms — Effective Go, Go Proverbs, Code Review Comments, Google's style guide — as decision rules, with a router table delegating mechanics to sibling skills). `z-go-modernize` updated for Go 1.27: `encoding/json/v2` promoted to stdlib, `strings.CutLast`/`bytes.CutLast`, std `uuid` package, `url.URL.Clone`, `go doc package@version`. Nine catalog descriptions compressed to keep the aggregate under the 40k budget.

## 0.8.0

### Minor Changes

- [`376a87c`](https://github.com/victorzhuk/skills/commit/376a87c2681e320b45b5c4d96ea98d30686a24d5) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Three new Go performance skills distilled from an embedded-interpreter perf program: `z-go-bench-ab` (A/B microbenchmark validity — interleaving inside the parent, arm symmetry, control cells, contention-profile attribution), `z-go-perf-gate` (CI benchmark non-regression gate — tiered thresholds, paired runs, burden-of-proof reruns, baseline lifecycle), and `z-go-interp-perf` (interpreter/VM optimization playbook — poll batching, preboxing, site caches, fusion, startup templates, striped caches, lean call boundary). `z-go-performance` gains a "Verify the premise first" section (escape analysis, boxing facts, struct layout, exact-rate profiling) and cross-links the measurement skills.

- [`7d13aeb`](https://github.com/victorzhuk/skills/commit/7d13aeb1e542c9997986df945e14f840a5e5e46c) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Resource-limit floor for dev test runs across the catalog. `z-testing-strategy` gains a per-runner limits table (timeouts plus worker caps) and the ask-then-tune rule for projects whose runner has no limits configured. Stack and QA skills now carry the limits in every test invocation: `z-go-testing`, `z-go-makefile` (`GOTESTFLAGS ?= -timeout 2m`), `z-go-ci`, `z-go-troubleshooting`, `z-go-bdd`, `z-qa-orchestrator`, `z-qa-debugger`, `z-qa-api`, `z-qa-browser` (`--workers=2`), `z-ts-core` (vitest `maxWorkers`), `z-rust-core` (`timeout(1)` wrap + `--test-threads`), `z-py-core` (pytest-timeout).

### Patch Changes

- [`ce1b733`](https://github.com/victorzhuk/skills/commit/ce1b733fe53e6fae2bbe6ffe24176c6a09669f7f) Thanks [@victorzhuk](https://github.com/victorzhuk)! - `z-go-pgvector`: replace the ellipsis in the description's `ORDER BY / LIMIT k` phrase so the trigger text reads cleanly.

## 0.7.1

### Patch Changes

- [`4799fd4`](https://github.com/victorzhuk/skills/commit/4799fd4453168b08cc3f0b292f731cc42f893396) Thanks [@victorzhuk](https://github.com/victorzhuk)! - `z-session-handoff`: guard against stale replay — handoff documents now open with a historical-reference banner and quote commands as facts, so a resumed or compacted session does not re-execute directives from a previous session.

## 0.7.0

### Minor Changes

- Add three skills: `z-net-core` (networking — routers, routing protocols, tunnels references), `z-data-pipeline` (data pipelines), and `z-react-core` (React).

### Patch Changes

- [`e1c501e`](https://github.com/victorzhuk/skills/commit/e1c501e251119fb9612c6acaf7b7d323fd7ef4d1) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Upstream Go 1.21–1.26 modernization items (`weak.Pointer`, `unique.Handle`, `range-over-func`, `os.Root`, injected-`rand.Reader` removal, `cmd/doc` deletion) into `z-go-modernize`, CI action SHA-pinning and OIDC federation guidance into `z-go-ci`, and the golangci-lint v2 generated-code exclusion config into `z-go-lint`.

## 0.6.0

### Minor Changes

- [`41208b4`](https://github.com/victorzhuk/skills/commit/41208b49115e6a2837bfa8a9e0ffc5dad532d3e5) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Remove the `z-tg-post` writing skill. Its general RU tech register content lives on in `z-ru-tech-register`; cross-references to `z-tg-post` were dropped from the READMEs, the inventory doc, and `z-ru-tech-register`.

## 0.5.1

### Patch Changes

- Remove angle brackets from skill descriptions — the Claude app rejects them as XML tags on upload. Placeholder tokens (`<slug>`) become `{slug}`, the merge-conflicts trigger drops the literal `<<<<<<< HEAD` marker, and the pgvector description spells out its distance operators instead of using `<->`/`<=>`/`<#>`. `npm run check` now flags any `<`/`>` in a description so the regression can't return.

## 0.5.0

### Minor Changes

- Compress skill descriptions to fit harness context budgets. Harnesses load every skill description into context and skip skills once the total passes ~50 KB; the catalog sat at 49k chars. Rewrite the 45 largest descriptions to the house shape (what → when → at most 5–6 trigger phrases → at most 2 boundary clauses), sync the root and per-domain READMEs to the new wording, and add a `check-skills.mjs` gate that fails past 600 chars per description or 40,000 chars catalog-wide.

## 0.4.3

### Patch Changes

- Force actual `ask` tool invocation for option-case questions in interview skills. The previous patch told the model to "present" cases through the native `ask` tool, but the model kept emitting the options as prose. Replace "present" with imperative "call the native `ask` tool" and add an explicit "Do not emit the options as prose in the response" rule in `z-grill-with-docs` and `z-design-brief`.

## 0.4.2

### Patch Changes

- Mandate the native `ask` tool for option-case questions in interview skills: drop the "when it has one" / "if one exists" prose fallback from `z-grill-with-docs` and `z-design-brief`, so 2–4 option questions always render through the harness's structured question tool instead of falling back to free-form user input. `z-design-brief` keeps its multi-select caveat for screen inventory, since multi-select is not universally supported.

All notable changes to this skills repo are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project uses [Changesets](https://github.com/changesets/changesets) for release notes.

## 0.4.1

### Patch Changes

- [`931766c`](https://github.com/victorzhuk/skills/commit/931766ce36673ed886f1c45bfc852e02285af754) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Interview skills now ask option-case questions with a marked recommendation instead of prose-only questions: when an answer folds into 2–4 concrete options, present them as cases — recommended option first, marked "(Recommended)", one-line trade-off per option — through the harness's structured question tool when one exists (AskUserQuestion or equivalent), falling back to the same structure in prose. `z-grill-with-docs` carries the rule (plus a new "Do not" against bare yes/no option questions); `z-design-brief` inherits it and confirms the screen inventory as a multi-select; `z-to-prd` asks its two allowed questions (test seam, TDD vs tests-after) as option cases; `z-design-handoff` asks unpinned brand/token choices the same way.

- [`9da79dd`](https://github.com/victorzhuk/skills/commit/9da79dd8126e48a3523ac1366a54b36a9c66d361) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Branch-name examples now reference `master` as the default branch instead of `main`: `z-go-grpc` `buf breaking --against` commands, `z-go-ci` branch-protection guidance, `z-go-makefile` `lint-new` target, and the `z-git-guardrails` verify fixture. Repo docs also fix the CI trigger description — `check.yml` runs on pushes to `master`.

## 0.4.0

### Minor Changes

- [`13f06f4`](https://github.com/victorzhuk/skills/commit/13f06f4b161f3dcf6bffaa5e7eca57c22f033755) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add two writing skills: `z-ru-tech-register` — Russian tech prose in the native senior-engineer register, owning the Latin-vs-Cyrillic terminology glossary by theme cluster (Go/backend, DPI-bypass, self-hosted infra, AI coding agents, RF regulatory), serious-register structure, RU neuro-slop tells, and legal framing for circumvention/compliance content — and `z-tg-post` — the author's Telegram post format and voice (user-Markdown formatting, post structure, bilingual register), which defers glossary and register rules to `z-ru-tech-register`.

### Patch Changes

- [`5ad1cc8`](https://github.com/victorzhuk/skills/commit/5ad1cc815f11dcb778ba9b8f94637c1ec2abdec3) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Make the spec pipeline confirm the testing flow — TDD (test-first) or tests-after — before generating anything: `z-to-prd` now asks it as its second allowed interview question (alongside seam confirmation) and records the answer in the PRD's Testing decisions (the PRD template gained a `Flow:` line); `z-prd-to-openspec` reads the flow from the PRD, asks only when the PRD doesn't record one, and orders each slice's `tasks.md` accordingly (TDD puts the failing test before implementation tasks, tests-after puts test tasks last).

## 0.3.1

### Patch Changes

- [`30e0c33`](https://github.com/victorzhuk/skills/commit/30e0c331e2d699435a56941f9f48f8b7236980c6) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add final implementation guards to the five product-pipeline skills (`z-grill-with-docs`, `z-design-brief`, `z-design-handoff`, `z-to-prd`, `z-prd-to-openspec`): each now ends by storing its artifact (or printing it in the conversation on request), asking the user before any implementation starts, and routing implementation through the project's apply workflow — the `openspec` CLI's apply step or the project's own apply command — instead of editing source straight from a spec.

## 0.3.0

### Minor Changes

- [`cc7fc12`](https://github.com/victorzhuk/skills/commit/cc7fc12e3473cd3b260126f832685a7086298714) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add eight engineering-method skills adapted from mattpocock/skills, obra/superpowers, and addyosmani/agent-skills (all MIT): `z-deep-modules`, `z-tdd`, `z-systematic-debugging`, `z-verify-before-done`, `z-merge-conflicts`, `z-session-handoff`, `z-git-guardrails` (hook script allows worktree cleanup), and `z-security-hardening`.

- [`645b869`](https://github.com/victorzhuk/skills/commit/645b86913df5aea6c9201149151860995a1b30dc) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add the `product/` domain — an idea-to-OpenSpec pipeline of five chained skills: `z-grill-with-docs` (ported from Matt Pocock's skill, MIT), `z-design-brief`, `z-design-handoff`, `z-to-prd`, and `z-prd-to-openspec`.

## 0.2.0

### Minor Changes

- [`81bb339`](https://github.com/victorzhuk/skills/commit/81bb33936f38f0d1ed5a8b71f6bf37c2b45c4e43) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Align all 32 Go skills with what the real codebase actually does, based on an evidence audit against real repos. Notable fixes: `z-go-database` examples rewritten from sqlx to pgx/pgxpool idiom; `z-go-clean-arch-di` states manual constructor DI as the default regardless of scale; `z-go-lint` example updated to the golangci-lint v2 config shape; `z-go-llm-streaming` rewritten around decorating a provider SDK's own interface instead of a custom abstraction; `z-go-pgvector` now leads with the `pgvector-go` client library; `z-go-bdd` documents both ginkgo/gomega and Gherkin/godog as valid patterns; `z-go-testing` demotes testify's `mock.Mock`/`suite.Suite` in favor of hand-rolled fakes, the house default. Several smaller corrections across `z-go-ci`, `z-go-cobra-patterns`, `z-go-codegen-patterns`, `z-go-goose`, `z-go-makefile`, `z-go-modernize`, `z-go-naming`, `z-go-observability`, `z-go-ogen`, `z-go-safety`, `z-go-security`, `z-go-sqlc`, `z-go-style`, `z-go-taskfile`, and `z-go-telegram-bot`.

- [`81bb339`](https://github.com/victorzhuk/skills/commit/81bb33936f38f0d1ed5a8b71f6bf37c2b45c4e43) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Rewrite all 8 QA skills around what real projects actually do for testing, based on an evidence audit against 19 real repos. Most of the family's original tooling (hurl, tokei, `comm -23`, shot-scraper, axe-core CLI, ImageMagick, oha, vegeta, hey, hyperfine, Lighthouse, a fictional `playwright-cli` command surface, Playwright MCP/Agents, Gherkin `*.spec.md`) had zero real adoption; several skills are rebuilt around the one real, mature QA-cycle example found in the audit. Notable changes: `z-qa-analyst` and `z-qa-orchestrator` now document a source-to-test traceability matrix and sequential smoke/regression/full phases instead of an invented parallel multi-agent pipeline; `z-qa-api` leads with `net/http/httptest` + `testcontainers-go` instead of `.hurl` files; `z-qa-browser` documents the real ref-based `playwright-cli` command surface instead of a fictional CSS-selector/`assert-*` API; `z-qa-performance` keeps k6 and adds Locust for worker-queue load, dropping unused tools; `z-qa-spec-writer` corrects its JS/TS and Python framework-detection claims and points Gherkin/BDD work at `z-go-bdd`'s real ginkgo pattern instead; `z-qa-debugger` grounds dependency and flaky-test triage in `testcontainers-go` and Playwright's built-in retries; `z-qa-visual` is trimmed to a short pointer at Playwright's `toHaveScreenshot()`, since visual regression has no real adoption anywhere in the sample.

- [`81bb339`](https://github.com/victorzhuk/skills/commit/81bb33936f38f0d1ed5a8b71f6bf37c2b45c4e43) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Align the Rust family and 6 remaining engineering skills with real practice, based on an evidence audit against real repos, plus a correction to `z-memory-hygiene` against how this harness's memory system actually works. `z-rust-web` is trimmed to a short stub — no Rust web service exists anywhere in the sample (both real Rust projects are desktop GUI apps), so detailed Axum/SQLx/tower guidance had zero anchor. `z-rust-core` drops `anyhow`, `Cow`, `clippy::pedantic`, and a web-backend-shaped project layout that didn't fit either real project, and corrects the async-trait guidance (object-safety, not MSRV, is the real trigger). `z-rust-gtk4` fixes several details that had drifted from the real relm4/libadwaita app it's grounded in, including one pattern that wouldn't have compiled as documented. `z-memory-hygiene`'s entire entry schema is rewritten to match the real memory mechanics (type enum, `MEMORY.md` index, `[[cross-links]]`) instead of an invented one. `z-changelog` fixes a backwards "if cliff.toml exists, never hand-edit the file" heuristic and adds Changesets as a third real project style. `z-domain-modeling` adds an OpenSpec cross-reference and softens its glossary/ADR sections to match how lightly those patterns are actually followed. `z-creating-flow-doc` drops a "non-negotiable" diagram-pairing rule that one real project's own convention doc explicitly overrides, and fixes its gap-doc variant to match the real shape.

- [`81bb339`](https://github.com/victorzhuk/skills/commit/81bb33936f38f0d1ed5a8b71f6bf37c2b45c4e43) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add five engineering doctrine skills: `z-no-over-engineering`, `z-zero-comments`, `z-no-ai-style-code`, `z-clean-output`, and `z-testing-strategy`. These distill cross-cutting code-quality discipline (YAGNI, comment hygiene, natural naming, clean output, and test-depth judgment) that previously lived only in internal guidance, not in the public catalog.

- [`dee1bbb`](https://github.com/victorzhuk/skills/commit/dee1bbbac7ded7fcfb7473a1d263862d1b86f1ac) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Add ten skills, eight filling gaps in the Go family and two opening a new `typescript/` domain. `z-go-messaging` covers at-least-once delivery for Kafka/RabbitMQ/NATS: idempotent-consumer dedup, the transactional outbox, consumer-group rebalancing, and DLQ routing. `z-go-grpc` covers protobuf service design, deadline propagation, the status-code/errdetails error model, interceptor ordering, and buf as the schema toolchain. `z-go-http-client` covers outbound HTTP hardening: timeouts, transport tuning, retry with backoff and jitter, and circuit breakers. `z-go-dockerfile` covers multi-stage builds, BuildKit cache mounts, and the scratch vs distroless vs alpine call. `z-go-mcp-server` covers MCP server authoring in Go, including the SDK choice between the official `modelcontextprotocol/go-sdk` and `mark3labs/mcp-go`. `z-go-api-design` covers REST contract semantics — versioning, cursor pagination, Idempotency-Key, problem+json errors, PUT vs PATCH — frozen into the OpenAPI spec before codegen. `z-go-caching` covers Redis cache-aside, stampede protection, and rate limiting. `z-go-clickhouse` covers OLAP modeling, batch/async inserts, and MergeTree engine selection. `z-ts-core` and `z-ts-telegram-mini-app` open the `typescript/` domain: strict-mode TypeScript house conventions plus Telegram Mini App client development (SDK choice, lifecycle, viewport/theme, Stars payments).

### Patch Changes

- [`9515a76`](https://github.com/victorzhuk/skills/commit/9515a7697b5978b915e06849aeb058d7d72a470b) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Fix a batch of factual drift found across the Go, QA, and Rust skills during a correctness pass. `z-go-goose` corrects `goose.NewProvider`'s minimum version to v3.16+ (was v3.18+). `z-go-modernize` fixes two wrong "Since" versions: `crypto/elliptic`→`crypto/ecdh` and `httputil.ReverseProxy.Director`→`.Rewrite` both landed in Go 1.20, not 1.21/1.26. `z-go-performance` fixes a misspelled `GODEBUG` key (`gccheckmark=1`, not `gcchkmark=1`). `z-go-concurrency` drops a dead loop-variable-capture line that's unnecessary on Go 1.22+. `z-go-style` switches its iota examples back to the plain 0-based default, keeping `iota+1` only as the documented conditional case. `z-go-bdd` now notes plainly that BDD adoption in this corpus is opt-in/aspirational rather than the norm. `z-go-cobra-patterns` corrects its env-config boundary claim: `z-go-env-v11` covers `caarlos0/env`, not Viper. `z-go-safety` and `z-go-telegram-bot` trim duplicated example code down to focused snippets. Several skills gained missing `[[cross-links]]` to the skill that actually owns the adjacent topic (test-depth strategy, domain modeling, safety pitfalls, error hygiene).

- [`9515a76`](https://github.com/victorzhuk/skills/commit/9515a7697b5978b915e06849aeb058d7d72a470b) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Fix two skill descriptions (`z-clean-output`, `z-testing-strategy`) that broke strict YAML parsers: an unquoted apostrophe inside a plain scalar. Both are now quoted correctly. `npm run check` and `npm run list` gained matching hardening: quoted descriptions are unwrapped correctly (no more doubled `''` in printed output), and `npm run check` now rejects any unquoted description containing `": "` since that's invalid under strict YAML. `z-qa-visual` is folded into `z-qa-browser` as a "Visual regression (rare)" section — it had no standalone adoption anywhere in the corpus.

- [`9515a76`](https://github.com/victorzhuk/skills/commit/9515a7697b5978b915e06849aeb058d7d72a470b) Thanks [@victorzhuk](https://github.com/victorzhuk)! - Genericize the last employer-specific worked example in `z-creating-flow-doc` onto a neutral orders-service domain, and generalize a stray model-generation reference in `z-skill-mastery`'s reasoning-patterns reference into a model-agnostic note about stating reasoning depth explicitly. Resync the top-level `README.md`, `skills/README.md`, and the engineering/Go/QA README indexes against current skill frontmatter — several one-liners had drifted from their skills' real content, one skill (`z-zero-comments`) was missing from its catalog entries entirely, and all skill-count mentions now read 56 after folding `z-qa-visual` into `z-qa-browser`.

## 0.1.0

### Minor Changes

- Initial public `z-*` skill collection copied from the local agent skills directory.
