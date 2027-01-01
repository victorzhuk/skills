import argparse
import subprocess
import sys
import time
from pathlib import Path

from screenshot_png import read_screenshot


def adb(serial, *args, timeout=15):
    return subprocess.run(
        ["adb", "-s", serial, *args],
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        timeout=timeout,
    ).stdout


def wait_ready(serial, seconds):
    deadline = time.monotonic() + seconds
    while (remaining := deadline - time.monotonic()) > 0:
        try:
            if adb(
                serial, "shell", "getprop", "sys.boot_completed",
                timeout=min(remaining, 5),
            ).strip() == b"1":
                return
        except FileNotFoundError as error:
            raise RuntimeError(f"adb not found while waiting for {serial}: {error}") from error
        except subprocess.CalledProcessError as error:
            stderr = (error.stderr or b"").decode("utf-8", errors="replace").strip()
            lower = stderr.lower()
            if any(marker in lower for marker in ("unauthorized", "permission denied", "insufficient permissions")):
                raise RuntimeError(f"{serial} blocked before boot check: {stderr}") from error
        except subprocess.TimeoutExpired:
            pass
        time.sleep(max(0, min(1, deadline - time.monotonic())))
    raise RuntimeError(f"{serial} did not complete Android boot within {seconds}s")


def main():
    parser = argparse.ArgumentParser(description="Control one Android test device.")
    parser.add_argument("--serial", required=True)
    commands = parser.add_subparsers(dest="command", required=True)
    wait = commands.add_parser("wait")
    wait.add_argument("--seconds", type=int, default=120)
    capture = commands.add_parser("capture")
    capture.add_argument("output", type=Path)
    tap = commands.add_parser("tap")
    tap.add_argument("x", type=int)
    tap.add_argument("y", type=int)
    args = parser.parse_args()

    if not args.serial.strip():
        parser.error("--serial must not be empty")
    if args.command == "wait" and args.seconds <= 0:
        parser.error("--seconds must be positive")
    if args.command == "tap" and min(args.x, args.y) < 0:
        parser.error("tap coordinates must be non-negative")

    try:
        if args.command == "wait":
            wait_ready(args.serial, args.seconds)
        elif args.command == "tap":
            adb(args.serial, "shell", "input", "tap", str(args.x), str(args.y))
        else:
            png = adb(args.serial, "exec-out", "screencap", "-p")
            read_screenshot(png).close()
            with args.output.open("xb") as output:
                output.write(png)
    except (OSError, RuntimeError, subprocess.SubprocessError) as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
