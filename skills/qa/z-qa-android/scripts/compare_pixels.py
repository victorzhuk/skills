import argparse
import sys
from pathlib import Path

from screenshot_png import read_screenshot


def main():
    parser = argparse.ArgumentParser(description="Compare decoded PNG pixels exactly.")
    parser.add_argument("expected", type=Path)
    parser.add_argument("actual", type=Path)
    parser.add_argument("--diff", type=Path, required=True)
    args = parser.parse_args()

    try:
        from PIL import ImageChops

        with (
            read_screenshot(args.expected.read_bytes()) as expected,
            read_screenshot(args.actual.read_bytes()) as actual,
        ):
            if expected.size != actual.size:
                print(f"Size mismatch: expected {expected.size}, actual {actual.size}")
                return 1
            delta = ImageChops.difference(expected, actual)

        red, green, blue, alpha = delta.split()
        changed = ImageChops.lighter(
            ImageChops.lighter(red, green), ImageChops.lighter(blue, alpha)
        ).point([0] + [255] * 255)
        count = changed.histogram()[255]
        if count:
            with args.diff.open("xb") as output:
                changed.save(output, format="PNG")
        print(f"{count}/{changed.width * changed.height} pixels differ")
        return int(count != 0)
    except ImportError:
        print("Run with a Python environment that provides Pillow", file=sys.stderr)
    except (OSError, RuntimeError, ValueError) as error:
        print(error, file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main())
