---
name: z-rust-gpui-linux
description: "Qualify GPUI on Linux. Diagnose input latency, invalid capture, Wayland and Xwayland smoke failures or release evidence. For shell behavior see [[z-rust-gpui]]."
---

# Measure GPUI input to visible response on Linux

## Isolate the desktop

Print the invocation and inspect mounts, environment and devices before execution.
Use a container with its own runtime directory, seat, input and display server.
Never inherit host display variables, sockets, session bus, seat or input devices.
Preflight the container runtime, compositor/Xvfb binaries, seat creation, and capture tools before starting.
On any sandbox/capability block or repeated setup or noise-control failure, clean up owned container/compositor processes and stop as `BLOCKED` or `UNMEASURED` ([[z-verify-before-done]]) rather than retrying blindly, weakening isolation, or diagnosing GPUI.
Stop if the harness requires the live desktop.
Bound the process duration and worker count. Use disposable application data.

Test X11 under Xvfb and Wayland under an isolated compositor when required.
For nested niri, start the outer headless sway compositor inside the container.
Check that the server advertises a usable seat.
Clear `DISPLAY` for a native Wayland test. Check the actual connection for Xwayland separately.
Record the renderer. Software rendering and hardware acceleration need separate results.
Wait for a rendered frame with the expected content before sending input.
A running process or mapped window proves less than a visible response.

## Check the measurement first

1. Freeze the actions, workload floors, run count, budgets, aggregation and stop conditions before scoring.
2. Record the candidate and baseline digests, full source revisions, compositor, refresh rate and capture cadence.
3. Choose one key and one visible transition per sample. Record injection and detection on a common clock.
4. Crop the region that changes for that action. Exclude animated logs and unrelated updates.
5. Run the workload without input to detect false positives.
6. Inject known transitions to test sensitivity. Check capture intervals and consumed workload rates for each build.
7. Mark invalid capture or insufficient workload as unmeasured under the declared rules. Preserve the reason.
8. Count missing actions during valid runs. Never discard them to improve a percentile.

## Locate the delay before changing GPUI

| Observation | Next check |
| --- | --- |
| A key reaches surface commit quickly but pixels arrive late | Measure injector cost, presentation and capture separately. A commit does not prove presentation. |
| Idle frames trigger the detector | Compare cropped pixels against the noise control. Damage events alone can include unrelated repaints. |
| Removing the feed lowers the median only | Compare p95 and losses under the original load before retaining a redraw change. |
| Only the baseline misses the feed floor | Compare idle and keyed drain, main-thread CPU and capture cost on both builds. |

Keep instrumented traces separate from scored runs when tracing changes capture speed.
Change one variable per paired experiment. Withdraw changes that do not improve the target metric.
For example, limiting notifications to one per frame left median run p95 at 76.0 ms versus 75.9 ms.
That result rejected the change for that workload. It does not establish a general redraw policy.

## Decide whether the evidence applies

Calculate the declared statistic. The median of run p95 values differs from a pooled p95.
Check absolute and relative budgets independently.
A faster candidate can still miss its absolute budget.
Use a baseline exception only when the approved rule predates scoring and its conditions hold.
Report whether the exception actually applied.

Bind the verdict to the tested artifact digest and revision. Check the required matrix for missing or filtered runs.
Keep diagnostics, smoke results and full qualification distinct.
A passing source build cannot certify another packaged binary.
