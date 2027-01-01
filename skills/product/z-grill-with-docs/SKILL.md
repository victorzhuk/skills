---
name: z-grill-with-docs
description: "Record agreed terms and decisions during an interview when the user requests glossary or decision record updates. Use [[z-grill-me]] for clarification alone."
---

# Record decisions during an interview

## Resolve open questions

Verify file-write capability before starting; if read-only or write tools are unavailable, stop as `BLOCKED` or confirm switching to chat-only [[z-grill-me]].
Follow the interview in [[z-grill-me]] before every question, including follow-ups about terms or conflicting records.
Recheck the evidence and prior answers. Ask one unresolved question at a time.
For supported choices, highlight the recommendation and explain the trade-off. Preserve fixed labels and values.
When evidence cannot rank the options, ask for the deciding constraint. Ask for missing facts directly.
For clarification alone, return the brief in chat. Update only the requested records after the user explicitly agrees to each decision.

## Write the decision

1. Locate the existing glossary, OpenSpec requirement, design record, or ADR convention.
2. For an ambiguous term, agree on its meaning and record rejected synonyms. Check an edge case with [[z-domain-modeling]].
3. If new input contradicts a settled term, identify the conflict before changing the entry.
4. Record a consequential trade-off with its rationale. Create a separate ADR only when the project convention warrants one.
5. Keep implementation details out of the glossary. For fallback formats, use the [glossary](references/context-format.md) or [ADR](references/adr-format.md) example.

## Close

List the terms and decisions recorded, their locations, and the unresolved items.
Check that each entry reflects an actual agreement. Keep one authoritative copy of each decision.
Use [[z-design-brief]] or [[z-to-prd]] for a requested follow-up.
