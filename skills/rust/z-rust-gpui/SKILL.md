---
name: z-rust-gpui
description: "Build or migrate a Rust GPUI shell. Handle Cargo features, tray restore and window lifecycle. For controls see [[z-rust-gpui-controls]]. For measurements see [[z-rust-gpui-linux]]."
---

# Keep the GPUI application alive across window changes

## Choose the entry point

Read the workspace manifest, UI manifest, lockfile and packaging commands together.
Check which crate supplies GPUI types and which features select the platform backend.
Use the same type source as the component library.
Keep test support outside the production feature set.

For a migration, write the expected entry point beside each supported feature combination.
Check default, alternate only, combined and neither where applicable.
Disable default features when testing the alternate alone.
A combined build can still launch the default frontend.
Check which window opens from the packaged executable inside an isolated desktop ([[z-rust-gpui-linux]]).

Treat the default switch, removal of the alternate and release approval as separate decisions.
When GTK remains supported, preserve its source build and isolated-desktop launch check. See [[z-rust-gtk4]] and [[z-rust-gpui-linux]].

## Separate the controller from the window

1. Keep the session, persistence writer and activation listener at application scope.
2. Give the fixture and production shell the same actions.
3. Trace a production action through the service, completion and visible state change.
4. Keep blocking work outside render callbacks.
5. Retain task and subscription handles for their intended lifetime.
6. Apply completions to the current owner before requesting a redraw with `cx.notify()`.
7. Ignore stale view updates after recreation. Deliver durable results to the application owner.

## Route activation through one decision

| Window state | Tray open or second launch |
| --- | --- |
| Visible | Activate the existing window. |
| Opening | Coalesce requests until creation completes. |
| Hidden | Restore a valid handle or recreate the window from retained state. |
| Quitting | Prevent activation from reopening the window. |

On creation failure, clear the pending state so the next activation can retry.
Preserve unsaved edits and layout across recreation.
Mask secrets and reset preview visibility before showing either a retained or a recreated window.
Only hide the last window when the user has a working restore path.
If the tray host disappears while hidden, restore access.
Route explicit quit through the controller's cleanup path. Keep failed cleanup visible and retryable.

## Check

Use an isolated desktop as described in [[z-rust-gpui-linux]]. Preflight an isolated container session D-Bus and `StatusNotifierWatcher` before tray tests; report `BLOCKED` if absent rather than inheriting the host session bus or blaming tray code.
With a session active, edit a field, hide the window and issue two activation requests during restore.
Expect one window, the same session, an intact draft and a masked secret.
Repeat with tray loss and failed creation. Check that quit terminates the session once.
A fixture with successful callbacks cannot prove production wiring.
