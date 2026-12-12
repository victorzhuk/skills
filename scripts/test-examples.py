"""Check catalog registration and examples without running documented shell commands."""

import ast
from http.server import BaseHTTPRequestHandler, HTTPServer
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
import textwrap
from threading import Event, Thread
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
        listing = subprocess.run(["node", ROOT / "scripts/list-skills.mjs"], check=True,
                                 text=True, stdout=subprocess.PIPE, timeout=5)
        domains = {p: [] for p in SKILLS.iterdir() if p.is_dir()}
        for row in listing.stdout.splitlines():
            name, path, _ = row.split("\t", 2)
            path = ROOT / path
            domains[path.parent.parent].append((name, path))
        self.assertCountEqual(counts, [(p.name, str(len(rows))) for p, rows in domains.items()])
        links = re.compile(r"\[(z-[a-z0-9-]+)\]\(\./([^)]+/SKILL\.md)\)")
        expected = []
        for domain, rows in domains.items():
            index = (domain / "README.md").read_text()
            with self.subTest(domain=domain.name):
                self.assertCountEqual(links.findall(index),
                                      [(name, p.relative_to(domain).as_posix()) for name, p in rows])
            for name, path in rows:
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
        probe = SKILLS / "qa/z-qa-api/scripts/check-health.sh"
        ok = b'{"status":"ok"}'
        failed = b'{"status":"failed"}'
        cases = {
            "/ok": (200, ok), "/redirect": (302, ok), "/outage": (503, ok),
            "/failed": (200, failed), "/two": (200, failed + ok), "/double": (200, ok + ok),
            "/empty": (200, b""), "/null": (200, b"null"), "/array": (200, b"[]"),
            "/syntax": (200, b"{"), "/nul": (200, b'{"status":"o\x00k"}'),
            "/large": (200, ok + b" " * 65536), "/unknown-size": (200, ok + b" " * 65536),
        }
        release = Event()

        class Health(BaseHTTPRequestHandler):
            def do_GET(self):
                if self.path == "/stall":
                    release.wait(6)
                    return
                status, body = cases[self.path]
                self.send_response(status)
                if status == 302:
                    self.send_header("Location", "/ok")
                if self.path != "/unknown-size":
                    self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, *args):
                pass

        with HTTPServer(("127.0.0.1", 0), Health) as server, TemporaryDirectory() as tmp:
            worker = Thread(target=server.serve_forever, daemon=True)
            worker.start()
            try:
                for path in [*cases, "/stall"]:
                    with self.subTest(path=path):
                        url = f"http://127.0.0.1:{server.server_port}{path}"
                        result = subprocess.run(
                            [probe, url], capture_output=True, timeout=5,
                            env={"PATH": os.environ["PATH"], "TMPDIR": tmp, "NO_PROXY": "*"},
                        )
                        self.assertEqual(result.returncode, 0 if path == "/ok" else 1, result.stderr)
                        self.assertEqual(list(Path(tmp).iterdir()), [])
            finally:
                release.set()
                server.shutdown()
                worker.join()


if __name__ == "__main__":
    unittest.main()
