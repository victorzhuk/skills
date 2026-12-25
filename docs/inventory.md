# z-* Skill Inventory

## GPUI desktop experience

These skills generalize Linux desktop migration and measurement findings from a Rust application.

- [z-rust-gpui](../skills/rust/z-rust-gpui/SKILL.md) — Build a GPUI shell and restore windows from tray or second launch.
- [z-rust-gpui-controls](../skills/rust/z-rust-gpui-controls/SKILL.md) — Fix GPUI layout, keyboard focus and persisted list moves.
- [z-rust-gpui-linux](../skills/rust/z-rust-gpui-linux/SKILL.md) — Measure GPUI input latency and verify Linux release evidence.

## Resource saturation

[`z-resource-saturation`](../skills/engineering/z-resource-saturation/SKILL.md) applies [Brendan Gregg's USE method](https://www.brendangregg.com/usemethod.html) to host and service limits.
The connection pool example illustrates queueing under low CPU usage.

## Pike's programming rules

[`z-pike-programming-rules`](../skills/engineering/z-pike-programming-rules/SKILL.md) adapts an existing skill based on Rob Pike's *Notes on Programming in C*.
The public version keeps the source links and replaces personal context with portable examples.

## Acceptance contracts

`z-bdd` was authored directly in this repository under `skills/qa/z-bdd/`.
It owns readable acceptance contracts and execution evidence across UI, API, and CLI products.
`z-go-bdd` retains Go harness details. Test selection belongs to `z-testing-strategy`.
The catalog is the source for these reusable skills. Installed copies are deployment outputs.

## Property testing

The catalog adds [Go state-machine testing](../skills/go/z-go-rapid/SKILL.md) and [Rust metamorphic testing](../skills/rust/z-rust-ephyra/SKILL.md). Both use the optional failure adapter in the QA debugger.

## Android device QA

[`z-qa-android`](../skills/qa/z-qa-android/SKILL.md) was authored in this catalog.
It owns Android device control, headless emulation, and device screenshot comparisons.

## Just command runner

[`z-just`](../skills/engineering/z-just/SKILL.md) was authored in this catalog using the [upstream just documentation](https://github.com/casey/just).

## Original imports

Copied 51 `z-*` skills from `~/.agents/skills` into this repo. A further 5
cross-cutting doctrine skills were authored directly (not copied from a
pre-existing skill) to close the gap between what the technical skills teach
and the taste/restraint that governed writing them — see "Doctrine skills"
below. A later batch of 10 skills was authored straight into this repo with
no private-skills staging step at all — see "Phase 2 — authored directly"
below.

## Copied skills

| Skill | Category | Source | Destination |
|---|---|---|---|
| `z-changelog` | `engineering` | `~/.agents/skills/z-changelog` | [`skills/engineering/z-changelog/SKILL.md`](../skills/engineering/z-changelog/SKILL.md) |
| `z-codegraph` | `engineering` | `~/.agents/skills/z-codegraph` | [`skills/engineering/z-codegraph/SKILL.md`](../skills/engineering/z-codegraph/SKILL.md) |
| `z-creating-flow-doc` | `engineering` | `~/.agents/skills/z-creating-flow-doc` | [`skills/engineering/z-creating-flow-doc/SKILL.md`](../skills/engineering/z-creating-flow-doc/SKILL.md) |
| `z-domain-modeling` | `engineering` | `~/.agents/skills/z-domain-modeling` | [`skills/engineering/z-domain-modeling/SKILL.md`](../skills/engineering/z-domain-modeling/SKILL.md) |
| `z-memory-hygiene` | `engineering` | `~/.agents/skills/z-memory-hygiene` | [`skills/engineering/z-memory-hygiene/SKILL.md`](../skills/engineering/z-memory-hygiene/SKILL.md) |
| `z-npm-publish` | `engineering` | `~/.agents/skills/z-npm-publish` | [`skills/engineering/z-npm-publish/SKILL.md`](../skills/engineering/z-npm-publish/SKILL.md) |
| `z-skill-mastery` | `engineering` | `~/.agents/skills/z-skill-mastery` | [`skills/engineering/z-skill-mastery/SKILL.md`](../skills/engineering/z-skill-mastery/SKILL.md) |
| `z-go-bdd` | `go` | `~/.agents/skills/z-go-bdd` | [`skills/go/z-go-bdd/SKILL.md`](../skills/go/z-go-bdd/SKILL.md) |
| `z-go-ci` | `go` | `~/.agents/skills/z-go-ci` | [`skills/go/z-go-ci/SKILL.md`](../skills/go/z-go-ci/SKILL.md) |
| `z-go-clean-arch-di` | `go` | `~/.agents/skills/z-go-clean-arch-di` | [`skills/go/z-go-clean-arch-di/SKILL.md`](../skills/go/z-go-clean-arch-di/SKILL.md) |
| `z-go-cobra-patterns` | `go` | `~/.agents/skills/z-go-cobra-patterns` | [`skills/go/z-go-cobra-patterns/SKILL.md`](../skills/go/z-go-cobra-patterns/SKILL.md) |
| `z-go-codegen-patterns` | `go` | `~/.agents/skills/z-go-codegen-patterns` | [`skills/go/z-go-codegen-patterns/SKILL.md`](../skills/go/z-go-codegen-patterns/SKILL.md) |
| `z-go-concurrency` | `go` | `~/.agents/skills/z-go-concurrency` | [`skills/go/z-go-concurrency/SKILL.md`](../skills/go/z-go-concurrency/SKILL.md) |
| `z-go-context` | `go` | `~/.agents/skills/z-go-context` | [`skills/go/z-go-context/SKILL.md`](../skills/go/z-go-context/SKILL.md) |
| `z-go-database` | `go` | `~/.agents/skills/z-go-database` | [`skills/go/z-go-database/SKILL.md`](../skills/go/z-go-database/SKILL.md) |
| `z-go-documentation` | `go` | `~/.agents/skills/z-go-documentation` | [`skills/go/z-go-documentation/SKILL.md`](../skills/go/z-go-documentation/SKILL.md) |
| `z-go-env-v11` | `go` | `~/.agents/skills/z-go-env-v11` | [`skills/go/z-go-env-v11/SKILL.md`](../skills/go/z-go-env-v11/SKILL.md) |
| `z-go-errors` | `go` | `~/.agents/skills/z-go-errors` | [`skills/go/z-go-errors/SKILL.md`](../skills/go/z-go-errors/SKILL.md) |
| `z-go-feature-flags` | `go` | `~/.agents/skills/z-go-feature-flags` | [`skills/go/z-go-feature-flags/SKILL.md`](../skills/go/z-go-feature-flags/SKILL.md) |
| `z-go-goose` | `go` | `~/.agents/skills/z-go-goose` | [`skills/go/z-go-goose/SKILL.md`](../skills/go/z-go-goose/SKILL.md) |
| `z-go-interfaces` | `go` | `~/.agents/skills/z-go-interfaces` | [`skills/go/z-go-interfaces/SKILL.md`](../skills/go/z-go-interfaces/SKILL.md) |
| `z-go-lint` | `go` | `~/.agents/skills/z-go-lint` | [`skills/go/z-go-lint/SKILL.md`](../skills/go/z-go-lint/SKILL.md) |
| `z-go-llm-streaming` | `go` | `~/.agents/skills/z-go-llm-streaming` | [`skills/go/z-go-llm-streaming/SKILL.md`](../skills/go/z-go-llm-streaming/SKILL.md) |
| `z-go-makefile` | `go` | `~/.agents/skills/z-go-makefile` | [`skills/go/z-go-makefile/SKILL.md`](../skills/go/z-go-makefile/SKILL.md) |
| `z-go-modernize` | `go` | `~/.agents/skills/z-go-modernize` | [`skills/go/z-go-modernize/SKILL.md`](../skills/go/z-go-modernize/SKILL.md) |
| `z-go-naming` | `go` | `~/.agents/skills/z-go-naming` | [`skills/go/z-go-naming/SKILL.md`](../skills/go/z-go-naming/SKILL.md) |
| `z-go-observability` | `go` | `~/.agents/skills/z-go-observability` | [`skills/go/z-go-observability/SKILL.md`](../skills/go/z-go-observability/SKILL.md) |
| `z-go-ogen` | `go` | `~/.agents/skills/z-go-ogen` | [`skills/go/z-go-ogen/SKILL.md`](../skills/go/z-go-ogen/SKILL.md) |
| `z-go-performance` | `go` | `~/.agents/skills/z-go-performance` | [`skills/go/z-go-performance/SKILL.md`](../skills/go/z-go-performance/SKILL.md) |
| `z-go-pgvector` | `go` | `~/.agents/skills/z-go-pgvector` | [`skills/go/z-go-pgvector/SKILL.md`](../skills/go/z-go-pgvector/SKILL.md) |
| `z-go-pkg` | `go` | `~/.agents/skills/z-go-pkg` | [`skills/go/z-go-pkg/SKILL.md`](../skills/go/z-go-pkg/SKILL.md) |
| `z-go-safety` | `go` | `~/.agents/skills/z-go-safety` | [`skills/go/z-go-safety/SKILL.md`](../skills/go/z-go-safety/SKILL.md) |
| `z-go-security` | `go` | `~/.agents/skills/z-go-security` | [`skills/go/z-go-security/SKILL.md`](../skills/go/z-go-security/SKILL.md) |
| `z-go-sqlc` | `go` | `~/.agents/skills/z-go-sqlc` | [`skills/go/z-go-sqlc/SKILL.md`](../skills/go/z-go-sqlc/SKILL.md) |
| `z-go-style` | `go` | `~/.agents/skills/z-go-style` | [`skills/go/z-go-style/SKILL.md`](../skills/go/z-go-style/SKILL.md) |
| `z-go-taskfile` | `go` | `~/.agents/skills/z-go-taskfile` | [`skills/go/z-go-taskfile/SKILL.md`](../skills/go/z-go-taskfile/SKILL.md) |
| `z-go-telegram-bot` | `go` | `~/.agents/skills/z-go-telegram-bot` | [`skills/go/z-go-telegram-bot/SKILL.md`](../skills/go/z-go-telegram-bot/SKILL.md) |
| `z-go-testing` | `go` | `~/.agents/skills/z-go-testing` | [`skills/go/z-go-testing/SKILL.md`](../skills/go/z-go-testing/SKILL.md) |
| `z-go-troubleshooting` | `go` | `~/.agents/skills/z-go-troubleshooting` | [`skills/go/z-go-troubleshooting/SKILL.md`](../skills/go/z-go-troubleshooting/SKILL.md) |
| `z-qa-analyst` | `qa` | `~/.agents/skills/z-qa-analyst` | [`skills/qa/z-qa-analyst/SKILL.md`](../skills/qa/z-qa-analyst/SKILL.md) |
| `z-qa-api` | `qa` | `~/.agents/skills/z-qa-api` | [`skills/qa/z-qa-api/SKILL.md`](../skills/qa/z-qa-api/SKILL.md) |
| `z-qa-browser` | `qa` | `~/.agents/skills/z-qa-browser` | [`skills/qa/z-qa-browser/SKILL.md`](../skills/qa/z-qa-browser/SKILL.md) |
| `z-qa-debugger` | `qa` | `~/.agents/skills/z-qa-debugger` | [`skills/qa/z-qa-debugger/SKILL.md`](../skills/qa/z-qa-debugger/SKILL.md) |
| `z-qa-orchestrator` | `qa` | `~/.agents/skills/z-qa-orchestrator` | [`skills/qa/z-qa-orchestrator/SKILL.md`](../skills/qa/z-qa-orchestrator/SKILL.md) |
| `z-qa-performance` | `qa` | `~/.agents/skills/z-qa-performance` | [`skills/qa/z-qa-performance/SKILL.md`](../skills/qa/z-qa-performance/SKILL.md) |
| `z-qa-spec-writer` | `qa` | `~/.agents/skills/z-qa-spec-writer` | [`skills/qa/z-qa-spec-writer/SKILL.md`](../skills/qa/z-qa-spec-writer/SKILL.md) |
| `z-rust-core` | `rust` | `~/.agents/skills/z-rust-core` | [`skills/rust/z-rust-core/SKILL.md`](../skills/rust/z-rust-core/SKILL.md) |
| `z-rust-gtk4` | `rust` | `~/.agents/skills/z-rust-gtk4` | [`skills/rust/z-rust-gtk4/SKILL.md`](../skills/rust/z-rust-gtk4/SKILL.md) |
| `z-rust-web` | `rust` | `~/.agents/skills/z-rust-web` | [`skills/rust/z-rust-web/SKILL.md`](../skills/rust/z-rust-web/SKILL.md) |
| `z-concise-human-docs` | `writing` | `~/.agents/skills/z-concise-human-docs` | [`skills/writing/z-concise-human-docs/SKILL.md`](../skills/writing/z-concise-human-docs/SKILL.md) |
| `z-fuck-slop` | `writing` | `~/.agents/skills/z-fuck-slop` | [`skills/writing/z-fuck-slop/SKILL.md`](../skills/writing/z-fuck-slop/SKILL.md) |

## Doctrine skills

Five skills distill the cross-cutting engineering discipline that previously
lived only as private rules/references (no-over-engineering, zero-comments,
no-AI-style-code, clean-output, testing-depth judgment). Authored fresh in
`~/.agents/skills/`, then copied here — same flow as the rest of the catalog,
generalized so they read as house doctrine rather than personal rules.

| Skill | Category | Source | Destination |
|---|---|---|---|
| `z-no-over-engineering` | `engineering` | `~/.agents/skills/z-no-over-engineering` | [`skills/engineering/z-no-over-engineering/SKILL.md`](../skills/engineering/z-no-over-engineering/SKILL.md) |
| `z-zero-comments` | `engineering` | `~/.agents/skills/z-zero-comments` | [`skills/engineering/z-zero-comments/SKILL.md`](../skills/engineering/z-zero-comments/SKILL.md) |
| `z-no-ai-style-code` | `engineering` | `~/.agents/skills/z-no-ai-style-code` | [`skills/engineering/z-no-ai-style-code/SKILL.md`](../skills/engineering/z-no-ai-style-code/SKILL.md) |
| `z-clean-output` | `engineering` | `~/.agents/skills/z-clean-output` | [`skills/engineering/z-clean-output/SKILL.md`](../skills/engineering/z-clean-output/SKILL.md) |
| `z-testing-strategy` | `engineering` | `~/.agents/skills/z-testing-strategy` | [`skills/engineering/z-testing-strategy/SKILL.md`](../skills/engineering/z-testing-strategy/SKILL.md) |

## Phase 2 — authored directly

Ten skills written straight into this repo, not staged first in a private
skills directory — eight fill Go gaps (messaging, gRPC, outbound HTTP,
Dockerfiles, MCP servers, API contract design, caching, ClickHouse); two open
the `typescript/` domain for TypeScript house conventions and Telegram Mini
App client work.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-go-api-design` | `go` | authored directly in this repo | [`skills/go/z-go-api-design/SKILL.md`](../skills/go/z-go-api-design/SKILL.md) |
| `z-go-caching` | `go` | authored directly in this repo | [`skills/go/z-go-caching/SKILL.md`](../skills/go/z-go-caching/SKILL.md) |
| `z-go-clickhouse` | `go` | authored directly in this repo | [`skills/go/z-go-clickhouse/SKILL.md`](../skills/go/z-go-clickhouse/SKILL.md) |
| `z-go-dockerfile` | `go` | authored directly in this repo | [`skills/go/z-go-dockerfile/SKILL.md`](../skills/go/z-go-dockerfile/SKILL.md) |
| `z-go-grpc` | `go` | authored directly in this repo | [`skills/go/z-go-grpc/SKILL.md`](../skills/go/z-go-grpc/SKILL.md) |
| `z-go-http-client` | `go` | authored directly in this repo | [`skills/go/z-go-http-client/SKILL.md`](../skills/go/z-go-http-client/SKILL.md) |
| `z-go-mcp-server` | `go` | authored directly in this repo | [`skills/go/z-go-mcp-server/SKILL.md`](../skills/go/z-go-mcp-server/SKILL.md) |
| `z-go-messaging` | `go` | authored directly in this repo | [`skills/go/z-go-messaging/SKILL.md`](../skills/go/z-go-messaging/SKILL.md) |
| `z-ts-core` | `typescript` | authored directly in this repo | [`skills/typescript/z-ts-core/SKILL.md`](../skills/typescript/z-ts-core/SKILL.md) |
| `z-ts-telegram-mini-app` | `typescript` | authored directly in this repo | [`skills/typescript/z-ts-telegram-mini-app/SKILL.md`](../skills/typescript/z-ts-telegram-mini-app/SKILL.md) |

## Phase 3 — product pipeline

Five skills opening the `product/` domain: an idea-to-implementation chain
(grill → design brief → cloud-design handoff → PRD → OpenSpec changes).
`z-grill-with-docs` is ported from Matt Pocock's skill of the same name (MIT);
the interview loop of the others and the PRD/slicing workflows are adapted
from his `grilling`, `to-prd`, and `to-issues` skills (MIT), retargeted from
an issue tracker to OpenSpec change directories.

Each adapted skill in phases 3 and 4 and the extracted `z-grill-me` bundles its upstream license in `NOTICE.md`.
This preserves attribution when the installer copies one directory. The notices link to the following source snapshots from July 2, 2026.
These snapshots verify the licenses near the original import date. The exact import commits were not recorded.

- [mattpocock/skills](https://github.com/mattpocock/skills/blob/1445797da5ee4e4054233878c0029e9276f9986a/LICENSE)
- [obra/superpowers](https://github.com/obra/superpowers/blob/d884ae04edebef577e82ff7c4e143debd0bbec99/LICENSE)
- [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills/blob/8c6530305396f341b5da7201cf1f7e390fdb863f/LICENSE)

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-grill-with-docs` | `product` | ported from [mattpocock/skills grill-with-docs](https://github.com/mattpocock/skills/tree/main/skills/engineering/grill-with-docs) (MIT) | [`skills/product/z-grill-with-docs/SKILL.md`](../skills/product/z-grill-with-docs/SKILL.md) |
| `z-design-brief` | `product` | authored here with interview guidance adapted from mattpocock/skills grilling (MIT) | [`skills/product/z-design-brief/SKILL.md`](../skills/product/z-design-brief/SKILL.md) |
| `z-design-handoff` | `product` | authored here with interview guidance adapted from mattpocock/skills grilling (MIT) | [`skills/product/z-design-handoff/SKILL.md`](../skills/product/z-design-handoff/SKILL.md) |
| `z-to-prd` | `product` | authored directly in this repo (workflow adapted from mattpocock/skills to-prd, MIT) | [`skills/product/z-to-prd/SKILL.md`](../skills/product/z-to-prd/SKILL.md) |
| `z-prd-to-openspec` | `product` | authored directly in this repo (slicing adapted from mattpocock/skills to-issues, MIT) | [`skills/product/z-prd-to-openspec/SKILL.md`](../skills/product/z-prd-to-openspec/SKILL.md) |

## Phase 4 — imported methods

Eight language-agnostic engineering-method skills adapted from high-star MIT
skill repos into the house style (frontmatter contract, Do not/Verify
sections, `[[wiki-links]]`), rather than copied verbatim. Sources:
[mattpocock/skills](https://github.com/mattpocock/skills),
[obra/superpowers](https://github.com/obra/superpowers), and
[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) — all MIT.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-deep-modules` | `engineering` | adapted from mattpocock/skills `codebase-design` (MIT) | [`skills/engineering/z-deep-modules/SKILL.md`](../skills/engineering/z-deep-modules/SKILL.md) |
| `z-tdd` | `engineering` | adapted from mattpocock/skills `tdd` (MIT) | [`skills/engineering/z-tdd/SKILL.md`](../skills/engineering/z-tdd/SKILL.md) |
| `z-systematic-debugging` | `engineering` | merged from obra/superpowers `systematic-debugging` + mattpocock/skills `diagnosing-bugs` (both MIT) | [`skills/engineering/z-systematic-debugging/SKILL.md`](../skills/engineering/z-systematic-debugging/SKILL.md) |
| `z-verify-before-done` | `engineering` | adapted from obra/superpowers `verification-before-completion` (MIT) | [`skills/engineering/z-verify-before-done/SKILL.md`](../skills/engineering/z-verify-before-done/SKILL.md) |
| `z-merge-conflicts` | `engineering` | adapted from mattpocock/skills `resolving-merge-conflicts` (MIT) | [`skills/engineering/z-merge-conflicts/SKILL.md`](../skills/engineering/z-merge-conflicts/SKILL.md) |
| `z-session-handoff` | `engineering` | adapted from mattpocock/skills `handoff` (MIT) | [`skills/engineering/z-session-handoff/SKILL.md`](../skills/engineering/z-session-handoff/SKILL.md) |
| `z-git-guardrails` | `engineering` | adapted from mattpocock/skills `git-guardrails-claude-code` (MIT); hook script extended to allow worktree cleanup and merged-branch deletion | [`skills/engineering/z-git-guardrails/SKILL.md`](../skills/engineering/z-git-guardrails/SKILL.md) |
| `z-security-hardening` | `engineering` | adapted from addyosmani/agent-skills `security-and-hardening` (MIT) | [`skills/engineering/z-security-hardening/SKILL.md`](../skills/engineering/z-security-hardening/SKILL.md) |

Reviewed and skipped from the same sources: `writing-great-skills` (near-1:1
with `z-skill-mastery`), `brainstorming` (covered by the grill flow),
`implement`/`triage`/`improve-codebase-architecture` (coupled to the author's
tracker and skill chain), `teach`/`obsidian-vault`/`edit-article` (personal
workflow), `research` (thin), `setup-pre-commit` (Husky+Prettier conflicts
with the catalog's Biome default), everything in `anthropics/skills`
(unlicensed at review time).

## Phase 5 — RU writing register

One writing skill authored directly in this repo: `z-ru-tech-register` — the
general RU tech register (the Latin/Cyrillic terminology glossary, community
register conventions, and legal caveats), factored out of a Telegram-post
skill draft (since removed) so any RU tech text can use it.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-ru-tech-register` | `writing` | authored directly in this repo | [`skills/writing/z-ru-tech-register/SKILL.md`](../skills/writing/z-ru-tech-register/SKILL.md) |

## Phase 6 — domain expansion

Sixteen skills opening nine new domains — `cpp/`, `data/`, `dotnet/`, `flutter/`,
`infra/`, `lisp/`, `lua/`, `network/`, `php/`, `python/` — plus a market-research
entry point for the product pipeline, an algorithms core under `engineering/`,
and React/Next.js coverage under `typescript/`. Each language core states the
baseline version, routes framework depth to `references/`, and stops at the
boundary where a dedicated skill already owns the topic.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-algo-core` | `engineering` | authored directly in this repo | [`skills/engineering/z-algo-core/SKILL.md`](../skills/engineering/z-algo-core/SKILL.md) |
| `z-cpp-core` | `cpp` | authored directly in this repo | [`skills/cpp/z-cpp-core/SKILL.md`](../skills/cpp/z-cpp-core/SKILL.md) |
| `z-data-pipeline` | `data` | authored directly in this repo | [`skills/data/z-data-pipeline/SKILL.md`](../skills/data/z-data-pipeline/SKILL.md) |
| `z-dotnet-core` | `dotnet` | authored directly in this repo | [`skills/dotnet/z-dotnet-core/SKILL.md`](../skills/dotnet/z-dotnet-core/SKILL.md) |
| `z-flutter-core` | `flutter` | authored directly in this repo | [`skills/flutter/z-flutter-core/SKILL.md`](../skills/flutter/z-flutter-core/SKILL.md) |
| `z-deploy-pipeline` | `infra` | authored directly in this repo | [`skills/infra/z-deploy-pipeline/SKILL.md`](../skills/infra/z-deploy-pipeline/SKILL.md) |
| `z-k8s-deploy` | `infra` | authored directly in this repo | [`skills/infra/z-k8s-deploy/SKILL.md`](../skills/infra/z-k8s-deploy/SKILL.md) |
| `z-selfhost-deploy` | `infra` | authored directly in this repo | [`skills/infra/z-selfhost-deploy/SKILL.md`](../skills/infra/z-selfhost-deploy/SKILL.md) |
| `z-terraform` | `infra` | authored directly in this repo | [`skills/infra/z-terraform/SKILL.md`](../skills/infra/z-terraform/SKILL.md) |
| `z-lisp-core` | `lisp` | authored directly in this repo | [`skills/lisp/z-lisp-core/SKILL.md`](../skills/lisp/z-lisp-core/SKILL.md) |
| `z-lua-core` | `lua` | authored directly in this repo | [`skills/lua/z-lua-core/SKILL.md`](../skills/lua/z-lua-core/SKILL.md) |
| `z-net-core` | `network` | authored directly in this repo | [`skills/network/z-net-core/SKILL.md`](../skills/network/z-net-core/SKILL.md) |
| `z-php-core` | `php` | authored directly in this repo | [`skills/php/z-php-core/SKILL.md`](../skills/php/z-php-core/SKILL.md) |
| `z-market-research` | `product` | authored directly in this repo | [`skills/product/z-market-research/SKILL.md`](../skills/product/z-market-research/SKILL.md) |
| `z-py-core` | `python` | authored directly in this repo | [`skills/python/z-py-core/SKILL.md`](../skills/python/z-py-core/SKILL.md) |
| `z-react-core` | `typescript` | authored directly in this repo | [`skills/typescript/z-react-core/SKILL.md`](../skills/typescript/z-react-core/SKILL.md) |

## Phase 7 — performance measurement and interpreter perf

Three Go skills authored directly in this repo, distilled from a months-long
performance program on an embedded Lisp interpreter (bytecode VM vs
tree-walker, a release-blocking benchmark gate, and repeated cases of
confident-but-wrong measurements): A/B benchmark validity, CI perf-gate
design, and the interpreter/VM optimization playbook itself. A fourth topic —
compiler-verified perf premises (escape analysis, boxing facts, struct
layout) — was folded into `z-go-performance` as a "Verify the premise first"
section instead of a new skill, to stay inside the catalog description
budget. Descriptions in this phase are deliberately short for the same
reason.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-go-bench-ab` | `go` | authored directly in this repo | [`skills/go/z-go-bench-ab/SKILL.md`](../skills/go/z-go-bench-ab/SKILL.md) |
| `z-go-perf-gate` | `go` | authored directly in this repo | [`skills/go/z-go-perf-gate/SKILL.md`](../skills/go/z-go-perf-gate/SKILL.md) |
| `z-go-interp-perf` | `go` | authored directly in this repo | [`skills/go/z-go-interp-perf/SKILL.md`](../skills/go/z-go-interp-perf/SKILL.md) |

## Phase 8 — stdlib discovery and canon idioms

Two Go skills authored directly in this repo. `z-go-stdlib` closes the
reinvented-wheel gap: a stdlib-first lookup workflow and task→package map so
helpers and dependencies are only written after `go doc` proves the standard
library lacks them. `z-go-idioms` projects the official canon (Effective Go,
Go Proverbs, Code Review Comments, Google's Go Style Guide) into design-level
decision rules; it deliberately owns only the *why* and routes all mechanics
to the existing sibling skills to avoid overlap.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-go-stdlib` | `go` | authored directly in this repo | [`skills/go/z-go-stdlib/SKILL.md`](../skills/go/z-go-stdlib/SKILL.md) |
| `z-go-idioms` | `go` | authored directly in this repo | [`skills/go/z-go-idioms/SKILL.md`](../skills/go/z-go-idioms/SKILL.md) |

## Phase 9 — grill split

The interview loop was extracted from `z-grill-with-docs` into a standalone
`z-grill-me`: prompt sharpening, grilling the brief against the codebase, then
against the project's own records, then against the user. `z-grill-with-docs`
includes enough of the interview to work alone. It records confirmed decisions
when requested and points to `[[z-grill-me]]` for the full interview.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-grill-me` | `product` | extracted from `z-grill-with-docs` in this repo (interview loop originally ported from [mattpocock/skills grill-with-docs](https://github.com/mattpocock/skills/tree/main/skills/engineering/grill-with-docs), MIT) | [`skills/product/z-grill-me/SKILL.md`](../skills/product/z-grill-me/SKILL.md) |

## Phase 9 — lean fixes

`z-lean-fix` covers applying accepted fixes with a minimal diff: the decision
order (delete, reuse, inline edit, local extract), keeping the diff reviewable,
and naming picked numbers as decisions. Its scope sits next to
`z-no-over-engineering`, which covers new design.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-lean-fix` | `engineering` | authored in the private skills directory, copied here | [`skills/engineering/z-lean-fix/SKILL.md`](../skills/engineering/z-lean-fix/SKILL.md) |

## Phase 10 — adopted private and forked skills

Skills that lived in the private skills directory — locally authored tool
wrappers, and third-party skills reworked after adoption — moved here as-is
under `z-` names. Third-party material keeps its upstream copyright and MIT
permission notice in a `NOTICE.md` next to the skill. `debug-like-expert` was
folded into `z-systematic-debugging` as its `references/` rather than kept as a
second debugging skill.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-postgres-table-design` | `data` | reworked from `postgresql-table-design` in [wshobson/agents](https://github.com/wshobson/agents), MIT | [`skills/data/z-postgres-table-design/SKILL.md`](../skills/data/z-postgres-table-design/SKILL.md) |
| `z-accessibility` | `typescript` | reworked from `accessibility` in [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills), MIT | [`skills/typescript/z-accessibility/SKILL.md`](../skills/typescript/z-accessibility/SKILL.md) |
| `z-interface-kit` | `typescript` | reworked from `interface-kit` in [JuliusBrussee/skills](https://github.com/JuliusBrussee/skills), MIT | [`skills/typescript/z-interface-kit/SKILL.md`](../skills/typescript/z-interface-kit/SKILL.md) |
| `z-dokploy-cli` | `infra` | authored in the private skills directory, copied here | [`skills/infra/z-dokploy-cli/SKILL.md`](../skills/infra/z-dokploy-cli/SKILL.md) |
| `z-lint` | `engineering` | authored in the private skills directory, copied here | [`skills/engineering/z-lint/SKILL.md`](../skills/engineering/z-lint/SKILL.md) |
| `z-obsidian-cli` | `engineering` | authored in the private skills directory, copied here | [`skills/engineering/z-obsidian-cli/SKILL.md`](../skills/engineering/z-obsidian-cli/SKILL.md) |
| `z-systematic-debugging` (`references/`) | `engineering` | reworked from `debug-like-expert` in [cfircoo/claude-code-toolkit](https://github.com/cfircoo/claude-code-toolkit), MIT | [`skills/engineering/z-systematic-debugging/references/`](../skills/engineering/z-systematic-debugging/references/) |

## Phase 11 — metadata and schema standards

Five skills authored directly in this repository from the official specifications.
Each skill links its sources and separates vocabulary, storage, and validation concerns.
Label Schema coverage includes compatibility with its OCI successor.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-container-metadata` | `infra` | OCI Image Specification, Label Schema convention, and Docker documentation | [`skills/infra/z-container-metadata/SKILL.md`](../skills/infra/z-container-metadata/SKILL.md) |
| `z-schema-org` | `engineering` | Schema.org, W3C JSON-LD, Google Search, and Next.js documentation | [`skills/engineering/z-schema-org/SKILL.md`](../skills/engineering/z-schema-org/SKILL.md) |
| `z-json-schema` | `engineering` | JSON Schema Draft 2020-12 and OpenAPI specifications | [`skills/engineering/z-json-schema/SKILL.md`](../skills/engineering/z-json-schema/SKILL.md) |
| `z-cloudevents` | `engineering` | CloudEvents 1.0.2 core, JSON format, HTTP binding, and primer | [`skills/engineering/z-cloudevents/SKILL.md`](../skills/engineering/z-cloudevents/SKILL.md) |
| `z-open-graph` | `engineering` | Open Graph protocol, Next.js, LinkedIn, and Slack documentation | [`skills/engineering/z-open-graph/SKILL.md`](../skills/engineering/z-open-graph/SKILL.md) |

## Phase 12 — entrypoint shape

One skill authored directly in this repository, closing the Go entrypoint gap:
how `main` hands off to a testable `run`, and why injected arguments, streams,
and context replace process globals.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-go-entrypoint` | `go` | authored directly in this repo | [`skills/go/z-go-entrypoint/SKILL.md`](../skills/go/z-go-entrypoint/SKILL.md) |

## Phase 13 — Go service bootstrap checklist

One skill authored directly in this repo: `z-go-service-bootstrap`, the
day-0 checklist entry point for standing up a new Go web service. It owns
only the artifact ordering and routing; every artifact's content stays with
its owner skill.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-go-service-bootstrap` | `go` | authored directly in this repo | [`skills/go/z-go-service-bootstrap/SKILL.md`](../skills/go/z-go-service-bootstrap/SKILL.md) |

## Phase 14 — web performance measurement

One skill authored directly in this repo: `z-web-performance`, closing the
Core Web Vitals gap — the catalog routed page-rendering performance away from
`z-qa-performance` (which owns load and throughput only) with no owner for
LCP/INP/CLS, the field/lab evidence split, or regression attribution.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-web-performance` | `typescript` | authored directly in this repo | [`skills/typescript/z-web-performance/SKILL.md`](../skills/typescript/z-web-performance/SKILL.md) |

## Phase 15 — Git worktree management

One skill authored directly in this repo: `z-worktrunk`, covering Git
worktree management with the Worktrunk CLI.

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-worktrunk` | `engineering` | authored directly in this repo | [`skills/engineering/z-worktrunk/SKILL.md`](../skills/engineering/z-worktrunk/SKILL.md) |

## Phase 16 — Release qualification and backup recovery

| Skill | Category | Origin | Destination |
|---|---|---|---|
| `z-backup-recovery` | `infra` | authored directly in this repo | [`skills/infra/z-backup-recovery/SKILL.md`](../skills/infra/z-backup-recovery/SKILL.md) |
| `z-release-qualification` | `infra` | authored directly in this repo | [`skills/infra/z-release-qualification/SKILL.md`](../skills/infra/z-release-qualification/SKILL.md) |

## Public cleanup applied

- Updated security guidance from OWASP and MCP primary sources reviewed on 2026-10-13. Added a shared agent-security reference and aligned Go, memory, and skill-authoring boundaries. Sources remain linked beside the guidance.
- Corrected executable examples and version-dependent claims during the October 2026 catalog review. Removed unsupported private-project assertions and consolidated duplicated workflow guidance. Kept upstream notices beside adapted material.
- Replaced the personal npm scope example in `z-npm-publish` with `@scope/*`.
- Replaced absolute local QA delegation paths with local skill references.
- Replaced a local layer-rules reference in `z-go-sqlc` with generic repository-layer guidance.
- Removed missing commit-rules references from changelog/npm publishing descriptions.
- Folded `z-qa-visual` into `z-qa-browser` as a "Visual regression (rare)" section; it had no real project adoption on its own.
- Replaced employer-specific worked-example terms in `z-creating-flow-doc` with a neutral orders-service domain.
- Removed project codenames from `z-qa-browser`.
- Genericized repo names in `z-rust-web`.
- Removed `license` and `metadata` from the `z-grill-with-docs` frontmatter. Kept the format credits and added the [full MIT notice](../skills/product/z-grill-with-docs/NOTICE.md).

## Not copied

This import focused on `z-*` skills only. Non-`z-*` skills from the global skill directory were left out.
