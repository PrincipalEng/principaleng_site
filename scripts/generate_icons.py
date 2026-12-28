from pathlib import Path
import binascii
import struct
import zlib

ROOT = Path(__file__).resolve().parents[1]
SIZES = {
    "favicon-32.png": 32,
    "apple-touch-icon.png": 180,
    "icon-192.png": 192,
    "icon-512.png": 512,
}
GLYPHS = {
    "P": ("11110", "10001", "10001", "11110", "10000", "10000", "10000"),
    "E": ("11111", "10000", "10000", "11110", "10000", "10000", "11111"),
}


def chunk(kind, payload):
    return struct.pack(">I", len(payload)) + kind + payload + struct.pack(">I", binascii.crc32(kind + payload) & 0xFFFFFFFF)


def make_png(size):
    scale = max(1, size // 12)
    width = 11 * scale
    height = 7 * scale
    left = (size - width) // 2
    top = (size - height) // 2
    rows = []
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            color = (47, 98, 255, 255)
            gx = x - left
            gy = y - top
            if 0 <= gx < width and 0 <= gy < height:
                glyph_index = 0 if gx < 5 * scale else 1
                local_x = gx if glyph_index == 0 else gx - 6 * scale
                glyph = GLYPHS["P" if glyph_index == 0 else "E"]
                if 0 <= local_x < 5 * scale and 0 <= gy < height:
                    if glyph[gy // scale][local_x // scale] == "1":
                        color = (255, 255, 255, 255)
            row.extend(color)
        rows.append(bytes(row))
    raw = b"".join(rows)
    header = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")


for filename, size in SIZES.items():
    (ROOT / filename).write_bytes(make_png(size))
