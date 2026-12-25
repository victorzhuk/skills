"""Verify and decode a single, complete Android screenshot."""

from io import BytesIO


def read_screenshot(data):
    try:
        from PIL import Image
    except ImportError as error:
        raise RuntimeError("Screenshot verification requires Pillow") from error

    offset = 8
    while offset + 12 <= len(data):
        if data[offset + 4:offset + 8] == b"IEND":
            break
        offset += 12 + int.from_bytes(data[offset:offset + 4], "big")
    if data[offset:] != b"\x00\x00\x00\x00IEND\xaeB\x60\x82":
        raise RuntimeError("Missing or invalid PNG end marker")
    try:
        with Image.open(BytesIO(data), formats=["PNG"]) as image:
            image.verify()
        # verify() consumes its stream. Decode the same bytes after checking CRCs.
        with Image.open(BytesIO(data), formats=["PNG"]) as image:
            if image.n_frames != 1:
                raise ValueError("Expected a single-frame PNG")
            return image.convert("RGBA")
    except (OSError, SyntaxError, ValueError, Image.DecompressionBombError) as error:
        raise RuntimeError(f"Invalid screenshot: {error}") from error
