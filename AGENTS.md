# AGENTS.md

This file provides guidance to coding agents working in this repository.

## What this repo is

A public catalog of reusable `z-*` agent skills, not an application. There is no application runtime — only skills as content plus Node scripts that list and validate them. Edit reusable skills in this tracked repository, then install through the target host's installation mechanism. Installed copies are not the source. Keep host-specific settings outside this catalog. Historical provenance is recorded in `docs/inventory.md`.

## Commands

```bash
npm ci             # install YAML parser for tests and Changesets for release
npm run check      # validate skill metadata, paths and resources
timeout 60s npm run test:skills    # validator and listing
timeout 60s npm run test:catalog   # workflow, scanner, YAML, UI and evaluation tests
timeout 60s npm run test:examples  # indexes, syntax checks and HTTP probe
timeout 60s npm run test:go        # selected Go examples in an isolated package
timeout 60s npm run test:guard     # Git filter
timeout 60s npm run test:property  # property failure adapter
timeout 60s npm run test:android   # Android helpers with simulated adb and Pillow
npm run scan       # pinned SkillSpector on PATH
npm run scan -- --accept z-name FINGERPRINT --reason "Specific review rationale"
npm run list       # name, path and description as TSV
npm run changeset  # record a version note
npm run version    # apply pending changesets
```

[Check](.github/workflows/check.yml) runs validation and scanning for each PR and push to master.
The master release job waits for both jobs on the same revision. See [Maintenance](README.md#maintenance) for test dependencies.
Run `npm run check` before pushing skill changes. Run the relevant suites for changes to scripts, examples or indexes.
Review changed scripts and executable snippets before running tests.
A new HIGH or CRITICAL result, unreviewed parser limit or missing inspection blocks the scan.
Review each exception against the source before accepting its fingerprint. Remove stale exceptions.
For trigger changes, use [the selection and output cases](docs/skill-evaluations.md).

## Layout

See [the domain index](skills/README.md) for the current domains and skill counts. Run `timeout 60s npm run test:examples` after changing examples or indexes.

```
skills/<domain>/z-<name>/SKILL.md
  ├── references/   # bulk/rare detail, loaded only when the body links to it
  ├── scripts/      # executable helpers reviewed before use
  └── assets/       # templates copied into output
skills/<domain>/README.md           # per-domain index of that domain's skills
README.md                           # top-level catalog: every skill, grouped by domain
docs/inventory.md                   # provenance + public-sanitization log
```

`skills/README.md`, each domain `README.md`, and `docs/inventory.md` list skills by hand — update them when adding, renaming, or removing a skill. They are not generated.

## The validation contract (`scripts/catalog.mjs` and `scripts/check-skills.mjs`)

`npm run check` walks `skills/` and fails on any of these. Know them before editing a skill — a violation blocks CI:

- Check, list, scan and index tests use one discovery routine. Keep `skills/<domain>/z-<name>/SKILL.md` at this depth. Avoid symlinks and special files.
- Every `SKILL.md` needs YAML frontmatter (`---` block) with `name` and `description`. Only those fields and optional `allowed-tools` are accepted; values must be strings and keys must be unique.
- The dependency-free reader supports unindented fields with inline plain, single-quoted, or double-quoted strings, and consistently space-indented `>`/`|` blocks with optional `-`/`+` chomping. Single quotes escape by doubling; double quotes use JSON-compatible escapes. Quote values that YAML treats as numbers, booleans, or null. Collections, aliases, anchors, tags, and nested fields are unsupported.
- `name` must match `^z-[a-z0-9]+(?:-[a-z0-9]+)*$` (lowercase, hyphen-separated, `z-` prefix), ≤ 64 chars, and be unique across the repo.
- **The skill's directory name must equal its frontmatter `name`** — renaming one means renaming both.
- `description` is required, ≤ 600 chars (house cap under the 1024 spec max), and the catalog-wide description total must stay ≤ 43,000 chars. This is a local guardrail. Measure the actual discovery cost for each host. Keep descriptions concise. Preserve distinctions that affect selection.
- `[[z-other-skill]]` wiki-links in a body must resolve to an existing skill `name`.
- Local Markdown/wiki links into `references/`, `assets/`, and `scripts/` must exist. Linked Markdown resources are checked recursively. Fenced and inline code examples and ordinary application-output paths are excluded.
- **No personal markers** anywhere under `skills/`: absolute home paths (`/home/...`, `/Users/...`), `~/.agents/references`, or `rules/commits.md`. This is the public-sanitization gate — when copying a private skill in, strip local paths and replace private references with generic or in-repo ones (`docs/inventory.md` records past substitutions).

## Authoring skills

`z-skill-mastery` (`skills/engineering/z-skill-mastery/SKILL.md`) is the canonical house-style guide — follow it when writing or refactoring any skill. Load-bearing rules:

- Frontmatter carries only `name`, `description`, and optional `allowed-tools`. No `version`, `license`, or `triggers` field — fold trigger phrases into `description`.
- `description` is the trigger the model sees before loading the skill: write it as **what it does → when to fire (one trigger phrase per branch) → boundary** (`Does not cover X; see [[other-skill]]`). Front-load a familiar "Leading Word".
- Body: plain Markdown, imperative, persona-free, under 500 lines. Prefer `## Do not` (named anti-patterns) and `## Verify` (checks) sections. Push bulk detail to `references/` only once it earns the extra hop.
- Cross-link overlapping siblings with `[[skill-name]]` rather than leaving scope implicit — this is how the `z-go-*` family disambiguates.
