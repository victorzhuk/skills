"""Check the Go catalog's reviewed examples in a temporary stdlib-only package."""

import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
import unittest


ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills/go"


def skill(name):
    return (SKILLS / f"z-go-{name}" / "SKILL.md").read_text()


def example(name, prefix):
    blocks = re.findall(r"^```go\n(.*?)^```$", skill(name), re.M | re.S)
    [block] = [body for body in blocks if body.startswith(prefix)]
    return block


class GoExamples(unittest.TestCase):
    def test_bdd_commands(self):
        root = SKILLS / "z-go-bdd"
        sources = [root / "SKILL.md", *root.glob("references/*.md")]
        commands = [line for path in sources for line in path.read_text().splitlines()]
        generators = [line for line in commands if line.startswith("gherkingen ")]
        self.assertTrue(generators)
        for line in generators:
            self.assertNotIn(">", line, line)
        runs = [line for line in commands if "go test -" in line]
        self.assertTrue(runs)
        for line in runs:
            self.assertIn("-count=1", line, line)

    def test_event_writes(self):
        source = skill("clickhouse")
        columns = ["event_id", "event_type", "tenant_id", "occurred_at", "payload"]
        fields = ["e.ID", "e.Type", "e.TenantID", "e.OccurredAt", "e.Payload"]
        inserts = re.findall(r"INSERT INTO events \(([^)]+)\)", source)
        self.assertEqual(len(inserts), 2)
        for insert in inserts:
            self.assertEqual(insert.split(", "), columns)
        [batch] = re.findall(r"batch\.Append\(([^)]+)\)", source)
        [(params, args)] = re.findall(r'VALUES \(([^)]+)\)",\s+([^\n]+),', source)
        self.assertEqual(params.count("?"), len(columns))
        self.assertEqual(batch.split(", "), fields)
        self.assertEqual(args.split(", "), fields)
        self.assertEqual(source.count("WHERE booking_id = ?"), 2)

    def test_go_contracts(self):
        # Only compile the named examples with the imports and adapters in the fixture.
        blocks = [
            example("caching", "func decodePlan("),
            example("llm-streaming", "type event struct"),
            example("telegram-bot", "type Bot struct"),
            example("telegram-bot", "type transportError struct"),
            example("telegram-bot", "func call["),
            example("context", "// bad — new root").split("// good\n")[1],
            example("goose", "func checkMigration("),
        ]
        fixture = (ROOT / "scripts/go-examples/contracts_test.go").read_text()
        with TemporaryDirectory() as tmp:
            path = Path(tmp)
            (path / "contracts_test.go").write_text(fixture + "\n".join(blocks))
            env = dict(os.environ, GO111MODULE="off", GOWORK="off", GOPROXY="off",
                       GOTOOLCHAIN="local", GOTMPDIR=tmp)
            result = subprocess.run(
                ["go", "test", "-p", "2", "-parallel", "1", "-count=1", "-timeout", "10s", "."],
                cwd=path, env=env, capture_output=True, text=True, timeout=55,
            )
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
