"""Check catalog registration and examples without running documented shell commands."""

import ast
from pathlib import Path
import re
import subprocess
import textwrap
import unittest


ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
FENCE = re.compile(r"^ {0,3}```(bash|sh|python|yaml|yml)[ \t]*\n(.*?)^ {0,3}```[ \t]*$", re.M | re.S)


class CatalogExamples(unittest.TestCase):
    def test_registration(self):
        overview = (SKILLS / "README.md").read_text()
        inventory = (ROOT / "docs/inventory.md").read_text()
        catalog = (ROOT / "README.md").read_text()
        counts = re.findall(r"\(\./([^/]+)/README\.md\).*? (\d+) skills?\.", overview)
        domains = sorted(p for p in SKILLS.iterdir() if p.is_dir())
        self.assertCountEqual(counts, [(p.name, str(len(list(p.glob("*/SKILL.md"))))) for p in domains])
        links = re.compile(r"\[(z-[a-z0-9-]+)\]\(\./([^)]+/SKILL\.md)\)")
        expected = []
        for domain in domains:
            index = (domain / "README.md").read_text()
            paths = list(domain.glob("*/SKILL.md"))
            with self.subTest(domain=domain.name):
                self.assertCountEqual(links.findall(index),
                                      [(p.parent.name, p.relative_to(domain).as_posix()) for p in paths])
            for path in paths:
                name = path.parent.name
                expected.append((name, path.relative_to(ROOT).as_posix()))
                with self.subTest(skill=name):
                    self.assertRegex(inventory, rf"\b{name}(?![\w-])")
        self.assertCountEqual(links.findall(catalog), expected)

    def test_examples(self):
        workflows = set()
        for path in sorted(SKILLS.rglob("*.md")):
            source = path.read_text()
            for match in FENCE.finditer(source):
                lang, body = match.groups()
                line = source.count("\n", 0, match.start()) + 1
                with self.subTest(path=path.relative_to(ROOT), line=line):
                    if lang == "python":
                        ast.parse("\n" * line + textwrap.dedent(body), filename=str(path))
                        continue
                    if lang in ("yaml", "yml"):
                        if not re.search(r"^on:", body, re.M):
                            continue
                        workflows.add(path.parent.name)
                        command = ["actionlint", "-"]
                    else:
                        command = ["bash", "--noprofile", "--norc", "-n"]
                    result = subprocess.run(command, input=body, text=True, capture_output=True, timeout=5)
                    self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertTrue({"z-npm-publish", "z-go-ci"} <= workflows)

    def test_health_response(self):
        source = (SKILLS / "qa/z-qa-api/SKILL.md").read_text()
        [(flags, predicate)] = re.findall(r"\| jq (-[es]+) '([^']+)'", source)
        ok = '{"status":"ok"}'
        failed = '{"status":"failed"}'
        for body in [ok, failed, failed + ok, ok + ok, "", "null", "[]", "{"]:
            with self.subTest(body=body):
                result = subprocess.run(["jq", flags, predicate], input=body, text=True,
                                        capture_output=True, timeout=5)
                self.assertEqual(result.returncode == 0, body == ok, result.stderr)


if __name__ == "__main__":
    unittest.main()
