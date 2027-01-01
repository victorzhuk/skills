---
name: z-grill-me
description: "Clarify a brief or sharpen a prompt before implementation. Start or resume a requirements interview, check prior answers, and ask one unresolved question at a time. Highlight the best supported option and preserve fixed answer values. Use [[z-grill-with-docs]] to record decisions."
---

# Clarify a request

## Prepare the brief

Summarize the goal, reason, verified context, testable requirements, constraints, exclusions, and unknowns.
Label assumptions explicitly.

## Resolve what the evidence settles

1. Check named files, symbols, commands, and flags. Mark planned additions as new. Identify existing items you could not locate.
2. Read the relevant implementation. Cite the path and line when it settles a question or contradicts the brief.
3. Read existing glossary entries, decisions, PRDs, and specs. Use the established vocabulary and decisions.
4. Identify stale or conflicting records. Cite the evidence for each conflict.
5. Check version-sensitive capabilities in current primary documentation before presenting them as options. For operational or unblock questions, verify the live blocking layer (session mode, active tools, guard/sandbox, actual config) first.

For a prompt-only request, return the verified brief here.

## Interview

Before every question, including follow-ups, repeat these steps.

1. Check the premise against the brief, relevant evidence, and previous answers. On resume, recheck live session/capability prerequisites alongside changed targets. Surface any conflict.
2. Drop settled or immaterial questions. Preserve required approvals. Stop when no decisions or approvals remain.
3. Pick one unresolved decision, starting with prerequisites. State what depends on it. Rebuild dependent choices after the answer.
4. Discard options that violate known constraints or cannot clear the verified blocker under current host mode and capabilities. Compare the remaining options against the user's goal.

Ask one question per turn. If the evidence cannot distinguish the options, ask for the deciding constraint first.
Otherwise, put the best option first and explain why it fits. Give each option's main trade-off.
Use a structured choice when available. Mark the first option `(Recommended)` unless the interface already labels it.
A checked control alone is insufficient. Preserve fixed option values and order. If labels are fixed, name the recommendation in the question.
In prose, bold the option and its label together, for example **Keep drafts private (Recommended)**.
If only the user knows a missing fact, ask for it directly. Never invent an answer to recommend.
Wait for the user's decision. A recommendation or preselection never grants approval, and a user reply records intent or approval only — it never grants missing runtime tools or switches host mode; re-verify live state before executing or dispatching. Never preselect a destructive action.

## Close

List decisions, assumptions, and unresolved items separately. Trace each fact to source or user input.
Identify the next useful artifact when appropriate. Start further work only when requested.
Keep clarification in chat unless the user requests a document. Use [[z-grill-with-docs]] for requested glossary or decision updates.
Use [[z-design-brief]] for UI behavior and [[z-to-prd]] for product requirements.
