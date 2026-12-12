---
name: z-deep-modules
description: "Design or review module interfaces, seams, and adapters. Use the deletion test to evaluate depth. See [[z-domain-modeling]] for bounded contexts and [[z-go-interfaces]] for Go types."
---

# Deep modules

Hide useful behavior behind a small interface. Apply this as a design lens while preserving the project's vocabulary and established architecture.

## Terms

- **Module:** an interface and its implementation, from a function to a larger subsystem.
- **Interface:** what callers must know, including types, invariants, ordering, errors, configuration, and performance.
- **Depth:** how much useful behavior an interface hides compared with what callers need to know to use it.
- **Seam:** a point where behavior can be substituted without editing callers.
- **Adapter:** an implementation that translates or supplies behavior at a seam.
- **Locality:** how closely a change, its consequences, and its verification stay together.

Use the project's terms, such as service, component, API, or boundary, when they carry the intended meaning.

## Evaluate the interface

- Ask whether fewer methods or simpler parameters can express the contract.
- Move internal coordination behind the interface when callers should not own it.
- Include errors, side effects, and required sequencing when judging interface complexity.
- Use the deletion test: if removing the module duplicates its hidden logic across callers, it earns its place.
- Judge depth by comparing what callers need to know before and after the change. Implementation line count cannot measure that difference.

Apply [Parnas's change test](https://www.cs.lafayette.edu/~gexia/cs301/resources/parnas.html) to a decision likely to change.
For example, replace a storage format. List the callers that still parse the old representation or depend on its ordering.
Compare those dependencies before and after the proposed split. A smaller method count alone cannot show better isolation.

Information hiding does not require multiple implementations. A single implementation may justify a package or module through ownership, invariants, or reuse.

A polymorphic seam needs a concrete reason: runtime variation, an external dependency, a required test substitute, or an established architectural boundary. Identify the actual need before adding another adapter.

## Test the behavior

Use the lowest public interface that proves the contract without hiding integration risk. Use internal tests for otherwise unobservable invariants. Avoid assertions about incidental implementation details.

Check each implementation against the same caller obligations and promised results. Include errors, ordering and side effects.
Exercise the real module. Substitute a dependency only where the test needs control.

## Do not

- Declare every single-implementation module premature.
- Keep a pass-through layer without an ownership or contract reason.
- Force every test through one system-wide interface.
- Rewrite established project terminology to match this skill.

## Verify

Each new boundary has a current reason, callers need fewer implementation facts, and tests survive internal refactors while detecting behavioral regressions.

See [[z-domain-modeling]], [[z-no-over-engineering]], [[z-go-interfaces]], [[z-tdd]].
