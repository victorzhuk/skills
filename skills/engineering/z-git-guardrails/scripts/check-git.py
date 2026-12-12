#!/usr/bin/env python3
"""Filter literal Git invocations. This is not a shell permission boundary."""

import json
import os
import re
import subprocess
import sys


def options(operation, args):
    protected = {
        "reset": ("hard",),
        "clean": ("force",),
        "restore": ("staged", "worktree", "no-staged"),
        "checkout": ("force",),
        "branch": ("delete", "force", "remotes"),
    }.get(operation, ())
    values = {
        "checkout": {"b", "B", "--orphan", "--conflict", "--pathspec-from-file"},
        "restore": {"s", "--source", "--conflict", "--pathspec-from-file"},
        "clean": {"e", "--exclude"},
        "branch": {"u", "--set-upstream-to", "--contains", "--no-contains", "--merged", "--no-merged", "--points-at", "--format", "--sort"},
        "reset": {"--pathspec-from-file"},
    }.get(operation, set())
    flags, operands = set(), []
    remaining = iter(args)
    for arg in remaining:
        if arg == "--":
            operands.extend(remaining)
            break
        if arg.startswith("--"):
            name, separator, _ = arg.partition("=")
            if name in ("--no-staged", "--no-remotes"):
                return flags, operands, "unsupported negated Git option"
            if any(
                target.startswith(name[2:]) and name != "--" + target
                for target in protected
            ):
                return flags, operands, "spell guarded Git options in full"
            flags.add(name)
            if name in values and not separator:
                next(remaining, None)
        elif arg.startswith("-") and arg != "-":
            for i, letter in enumerate(arg[1:], 1):
                flags.add(letter)
                if letter in values:
                    if i == len(arg) - 1:
                        next(remaining, None)
                    break
                if letter == "t" and operation in ("checkout", "branch"):
                    break
        else:
            operands.append(arg)
    return flags, operands, None


def literal_segments(command):
    """Recognize separators before removing quotes. Never expand or run input."""
    separators = ";&|()\n"
    expansions = '$`'
    segments, words, word = [], [], []
    quote = ""
    dynamic = False
    i = 0
    while i < len(command):
        c = command[i]
        i += 1
        if c == "\\" and quote != "'":
            if i == len(command):
                raise ValueError("trailing escape")
            escaped = command[i]
            i += 1
            if escaped == "\n":
                continue
            if quote == '"' and escaped not in expansions + '"\\':
                word.append("\\")
            word.append(escaped)
        elif c == quote:
            quote = ""
        elif not quote and c in "'\"":
            quote = c
            word.append("")  # An empty quoted argument still starts a word.
        elif not quote and c == "#" and not word:
            newline = command.find("\n", i)
            i = len(command) if newline == -1 else newline
        elif not quote and c in " \t\r" + separators:
            if word:
                words.append("".join(word))
                word = []
            if c in separators and words:
                segments.append((words, dynamic))
                words, dynamic = [], False
        else:
            if (quote != "'" and c in expansions) or (not quote and c in "<>"):
                dynamic = True
            word.append(c)
    if quote:
        raise ValueError("unterminated quote")
    if word:
        words.append("".join(word))
    if words:
        segments.append((words, dynamic))
    return segments


def check(command, cwd):
    try:
        segments = literal_segments(command)
    except ValueError:
        return "cannot parse shell command"

    for original, dynamic in segments:
        words = original
        while words and re.match(r"^[A-Za-z_][A-Za-z0-9_]*=", words[0]):
            words = words[1:]
        if not words or os.path.basename(words[0]) != "git":
            continue
        if dynamic:
            return "expand or redirect Git commands only under host permission controls"

        args = words[1:]
        context = []
        configured = False
        while args and args[0].startswith("-"):
            option = args.pop(0)
            if option in ("-C", "--git-dir", "--work-tree", "-c", "--config-env"):
                if not args:
                    return "missing Git option value"
                value = args.pop(0)
                if option in ("-c", "--config-env"):
                    configured = True
                else:
                    context.extend((option, value))
            elif option.startswith(("--git-dir=", "--work-tree=", "-C")):
                context.append(option)
            elif option.startswith(("-c", "--config-env=")):
                configured = True
            elif option not in ("--no-pager", "--paginate", "--no-optional-locks", "--version", "--help"):
                return "unsupported Git global option"
        if not args:
            continue
        operation, *args = args
        flags, operands, reason = options(operation, args)
        if reason:
            return reason
        if operation == "push":
            return "Git push"
        if operation == "reset" and "--hard" in flags:
            return "Git hard reset"
        if operation == "clean" and ("--force" in flags or "f" in flags):
            return "Git forced clean"
        if operation == "restore" and "--staged" not in flags and "S" not in flags:
            return "Git worktree restore"
        if operation == "restore" and ("--worktree" in flags or "W" in flags):
            return "Git worktree restore"
        if operation == "checkout" and ("--" in args or "." in operands or "f" in flags or "--force" in flags):
            return "Git checkout discarding paths"
        if operation != "branch":
            continue
        force_delete = "D" in flags or (
            ("d" in flags or "--delete" in flags) and ("f" in flags or "--force" in flags)
        )
        if not force_delete:
            continue
        if len(segments) != 1 or configured or words != original:
            return "force-delete requires an isolated literal Git command"
        branches = operands
        if not branches:
            return "missing branch name"
        namespace = "remotes" if "r" in flags or "--remotes" in flags else "heads"
        for branch in branches:
            ref = f"refs/{namespace}/{branch}"
            try:
                exists = subprocess.run(
                    ["git", *context, "show-ref", "--verify", "--quiet", ref],
                    cwd=cwd, stdin=subprocess.DEVNULL,
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=5,
                )
                if exists.returncode != 0:
                    return "cannot verify branch reference"
                result = subprocess.run(
                    ["git", *context, "merge-base", "--is-ancestor", ref, "HEAD"],
                    cwd=cwd, stdin=subprocess.DEVNULL,
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=5,
                )
            except (OSError, subprocess.TimeoutExpired):
                return "cannot verify branch ancestry"
            if result.returncode != 0:
                return "force-delete of an unmerged or unknown branch"
    return None


def main():
    try:
        payload = json.load(sys.stdin)
        command = payload.get("tool_input", {}).get("command", "")
        cwd = payload.get("cwd") or os.getcwd()
        if not isinstance(command, str) or not isinstance(cwd, str):
            raise ValueError("invalid hook fields")
        reason = check(command, cwd)
    except (ValueError, TypeError, AttributeError):
        reason = "invalid hook input"
    if reason:
        print(f"BLOCKED: {reason}. Review the operation through the host permission controls.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
