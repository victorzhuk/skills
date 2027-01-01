---
name: z-qa-spec-writer
description: "Create requested test scaffolding in the project's framework. Use for skipped stubs, framework discovery, or test collection. See [[z-bdd]] for acceptance scenarios and [[z-tdd]] for executable regression tests."
---

# Test scaffolding

Generate skipped scaffolding only when requested. Executable regression tests and test-first implementation use [[z-tdd]].

## Discover the dialect

Verify file-write tools (and shell access when compile or collection checks are in scope) before inspecting the repository. If unavailable or guard-denied, stop immediately as `BLOCKED` naming the missing capability.
Inspect the runner, manifest, configuration, and relevant tests. Match their imports, assertions, fixtures, naming, and module conventions.

Identify the declared framework before choosing a skip or todo mechanism.

Map each requested scenario to an existing test interface. One integration test can cover several source files.

## Write the stubs

- Reuse the project's skip/todo mechanism.
- Name each test for the behavior from the approved plan.
- Keep skipped bodies compilable. Remove unused imports.
- Use only existing fixtures or clearly identified scaffolding placeholders.
- Preserve acceptance IDs only when they already exist.
- Record an owner/reason for deferred coverage according to project convention.

For a stdlib Go scaffold:

```go
func TestRejectExpiredToken(t *testing.T) {
    t.Skip("pending implementation")
}
```

For a Vitest scaffold:

```ts
import { it } from 'vitest';

it.todo('rejects an expired token');
```

Apply these patterns to the framework already declared in the project.

## Check the artifact

Use the repository's test-compilation or collection target.

- **Go.** Compile each target package with bounded `go test -c`, explicit build parallelism, and an output directory. Compilation cannot observe `t.Skip`. When execution is in scope, select the stub by name with `go test -v -count=1 -run '^TestRejectExpiredToken$'`. Use the actual test name and package. Even an empty selection can execute package initialization and `TestMain`.
- **TypeScript.** Run the project typecheck with the new test files in scope. Collect or run the selected stubs as the task permits.
- **Python.** Use bounded pytest collection to check imports and test discovery. Collection can execute module code. Run selected tests only when execution is in scope.

Report skip or todo only when the runner reports that status for the named stub. Otherwise report what was verified, such as “compiled; skip not observed.” List every stub as a coverage gap, not a completed behavior test.

Honor [[z-testing-strategy]] and literal dispatched command contracts.

See [[z-qa-analyst]], [[z-qa-debugger]], [[z-go-testing]], [[z-go-bdd]].
