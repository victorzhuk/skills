---
name: z-go-idioms
description: "Review Go ports and mixed changes for idiomatic interfaces, error handling and ownership across goroutines. For a single issue, select the matching Go specialist."
---

# Go Idioms

## Related implementation skills

| Question | Skill |
|---|---|
| Identifier, package, constructor names | [[z-go-naming]] |
| Declarations, control flow, function shape | [[z-go-style]] |
| Error wrapping, sentinel vs typed errors | [[z-go-errors]] |
| Interface size and placement | [[z-go-interfaces]] |
| Goroutines, channels, sync | [[z-go-concurrency]] |
| Context propagation | [[z-go-context]] |
| Version-specific language and library changes | [[z-go-modernize]] |
| "Does std already have this?" | [[z-go-stdlib]] |
| Layering, dependency direction | [[z-go-clean-arch-di]] |
| Speculative abstraction | [[z-no-over-engineering]] |
| Doc comments | [[z-go-documentation]] |

## Review a mixed change

Start with the behavior callers rely on. Select only the rows relevant to the change.
Check zero values, shared mutable storage, error ownership and goroutine lifetime where they interact.
For example, sending a slice copies its header. Establish who can mutate its backing array after the send.
Use the specialist's verification steps for each affected contract.

## Common design choices

| Imported habit | Go idiom |
|---|---|
| Getter/setter pairs for every field | Export the field, or a getter named `Owner()` not `GetOwner()` |
| Interface declared next to each struct | Consumer contract by default. Use actual boundary needs and the exceptions in [[z-go-interfaces]] |
| Factory / builder hierarchies | Plain constructor first. Choose config structs or options from actual callers. See [[z-go-interfaces]] |
| `util`/`common`/`base` packages | Package per responsibility, named by what it provides |
| Exception-style flow (panic/recover as control) | Explicit `error` returns |
| Annotation/DI frameworks | Plain constructor wiring in `main` |
| Unbounded workers | Choose a worker limit from the resource budget. Use a semaphore or a bounded pool. |

## Sources

[Effective Go](https://go.dev/doc/effective_go), [Go Proverbs](https://go-proverbs.github.io/), [Go Code Review Comments](https://go.dev/wiki/CodeReviewComments), and the [Google Go Style Guide](https://google.github.io/styleguide/go/).

## Verify

```sh
gofmt -l .
go vet ./...
golangci-lint run
```
