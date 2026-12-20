---
name: z-rust-gpui-controls
description: "Fix GPUI clipping, offscreen keyboard focus, scrollable preferences, filtered lists or drag and drop in Rust. See [[z-rust-gpui]] for window restore."
---

# Make GPUI controls reachable and preserve list order

## Find the first overflowing parent

Test the smallest supported window with long translated labels and realistic values.
Compare the viewport, card, row and control bounds.
Apply `min_w_0()` to each flex child that must shrink.
A full-width label cannot fix an ancestor that refuses to shrink.
Stack the control below its label when both cannot fit.
Give summaries break opportunities between tokens. Inspect the actual label's wrapping behavior.
Keep full editable values even when the display uses a compact version.

## Reveal keyboard focus

1. Keep the scroll handle across renders. Attach it to the bounded viewport with `track_scroll`.
2. Route page keys to the active viewport. Preserve caret movement for arrows, Home and End inside editors.
3. Stop propagation only for handled keys. Prevent a modal action from reaching the shell.
4. After focus changes, read the focused bounds after layout, for example with `window.on_next_frame`.
5. Compare the top and bottom edges with the viewport in the same coordinate system.
6. Scroll by the smallest delta that reveals the focus ring. Clamp the offset to the scroll range.

Tab into the last card and reverse direction with Shift+Tab.
Check visible focus in rendered frames. A changed focus ID can still leave the control outside the viewport.

## Preserve semantics during a move

Use a separate drag grip so nested buttons cannot start a move.
Send pointer and keyboard moves through the same operation.
Capture the owner, stable IDs, active filter and collection revision at drag start.
Reject the drop without a write if the filter, revision or owner changed.
Reject missing IDs and self targets.
If visible positions cannot determine stored order, disable moves while filtered.
Apply the same filter restriction to keyboard moves.

For first-match rules, render contiguous runs in stored order.
For example, A1, B1, A2 needs three headers. Combining both A runs can change the winner.
Distinguish a missing group from a named group with the same display text.
Move a run as a block. Recompute adjacent runs after the move.
Keep focus on the moved ID.

## Check the saved order

Serialize writes per collection. Match each completion to its submitted snapshot and revision.
Advance committed order only on success.
On failure of the latest move, restore committed order and report the error.
An older failure must preserve newer pending edits.

Use the production callback with disposable data in an isolated desktop. See [[z-rust-gpui-linux]].
Compare keyboard and pointer results after reload.
Change the filter during a drag and check for zero writes.
Delay one failure until after a second move. Check the list, preview and persisted order after completion.
