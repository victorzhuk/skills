"""Exercise the Android screenshot tools without a device or an adb server."""

import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

from PIL import Image


SCRIPTS = Path(__file__).resolve().parents[1] / "skills/qa/z-qa-android/scripts"


class Screenshots(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.baseline = self.root / "expected.png"
        self.actual = self.root / "actual.png"
        self.diff = self.root / "diff.png"
        Image.new("RGBA", (2, 2), "white").save(self.baseline)
        adb = self.root / "adb"
        adb.write_text(
            '#!/bin/sh\n'
            '[ "$*" = "-s fixture exec-out screencap -p" ] || exit 1\n'
            'cat expected.png\n'
        )
        adb.chmod(0o700)

    def invoke(self, script, *args):
        return subprocess.run(
            [sys.executable, "-B", SCRIPTS / script, *args],
            env={"PATH": str(self.root) + os.pathsep + os.environ["PATH"]},
            cwd=self.root, capture_output=True, timeout=5,
        )

    def capture(self):
        return self.invoke("android_device.py", "--serial", "fixture", "capture", self.actual)

    def compare(self):
        return self.invoke("compare_pixels.py", self.baseline, self.actual, "--diff", self.diff)

    def test_equal_and_no_overwrite(self):
        self.assertEqual(self.capture().returncode, 0)
        self.assertEqual(self.compare().returncode, 0)
        self.assertFalse(self.diff.exists())
        original = self.actual.read_bytes()
        Image.new("RGBA", (2, 2), "red").save(self.baseline)
        self.assertEqual(self.capture().returncode, 1)
        self.assertEqual(self.actual.read_bytes(), original)

    def test_one_pixel_and_preserve_diff(self):
        image = Image.new("RGBA", (2, 2), "white")
        image.putpixel((1, 0), (255, 255, 255, 254))
        image.save(self.actual)
        result = self.compare()
        self.assertEqual(result.returncode, 1)
        self.assertIn(b"1/4 pixels differ", result.stdout)
        with Image.open(self.diff) as mask:
            self.assertEqual(mask.getpixel((1, 0)), 255)
        self.diff.write_bytes(b"existing")
        self.assertEqual(self.compare().returncode, 2)
        self.assertEqual(self.diff.read_bytes(), b"existing")

    def test_missing_and_size_mismatch(self):
        self.assertEqual(self.compare().returncode, 2)
        Image.new("RGBA", (1, 2)).save(self.actual)
        self.assertEqual(self.compare().returncode, 1)
        self.assertFalse(self.diff.exists())

    def test_extra_data_after_first_png(self):
        original = self.baseline.read_bytes()
        for suffix in (original, b"trailing bytes" + original[-12:]):
            with self.subTest(size=len(suffix)):
                self.baseline.write_bytes(original + suffix)
                self.assertEqual(self.capture().returncode, 1)
                self.assertFalse(self.actual.exists())
                self.baseline.write_bytes(original)
                self.actual.write_bytes(original + suffix)
                self.assertEqual(self.compare().returncode, 2)
                self.assertFalse(self.diff.exists())
                self.actual.unlink()

    def test_corrupt_png_checksum(self):
        original = self.baseline.read_bytes()
        data = bytearray(original)
        start = data.index(b"IDAT")
        length = int.from_bytes(data[start - 4:start], "big")
        data[start + 4 + length] ^= 1
        self.baseline.write_bytes(data)
        self.assertEqual(self.capture().returncode, 1)
        self.assertFalse(self.actual.exists())
        self.actual.write_bytes(original)
        self.assertEqual(self.compare().returncode, 2)
        self.baseline.write_bytes(original)
        self.actual.write_bytes(data)
        self.assertEqual(self.compare().returncode, 2)
        self.assertFalse(self.diff.exists())

    def test_wait_fails_fast_on_unauthorized(self):
        adb = self.root / "adb"
        adb.write_text(
            '#!/bin/sh\n'
            'echo "error: device unauthorized." >&2\n'
            'exit 1\n'
        )
        adb.chmod(0o700)
        result = self.invoke("android_device.py", "--serial", "fixture", "wait", "--seconds", "30")
        self.assertEqual(result.returncode, 1)
        self.assertIn(b"unauthorized", result.stderr)


if __name__ == "__main__":
    unittest.main()
