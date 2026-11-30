"""Renders this site's own tab icon from public/favicon.svg.

Writes public/favicon.ico (16, 32, 48), public/favicon-32.png,
public/apple-touch-icon.png (180, full bleed square: iOS rounds the corners
itself) and public/icon-512.png.

Run:  python3 scripts/build-site-icon.py   (needs resvg-py and pillow)
"""
import io, re
from pathlib import Path

import resvg_py
from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"
svg = (PUBLIC / "favicon.svg").read_text()
square = re.sub(r'rx="[\d.]+"', 'rx="0"', svg, count=1)


def png(src, size):
    return bytes(resvg_py.svg_to_bytes(svg_string=src, width=size, height=size))


def save(name, data):
    (PUBLIC / name).write_bytes(data)
    print("wrote", name, len(data))


save("favicon-32.png", png(svg, 32))
save("icon-512.png", png(svg, 512))
apple = Image.open(io.BytesIO(png(square, 180))).convert("RGB")
buf = io.BytesIO(); apple.save(buf, format="PNG", optimize=True)
save("apple-touch-icon.png", buf.getvalue())
big = Image.open(io.BytesIO(png(svg, 256))).convert("RGBA")
ico = io.BytesIO(); big.save(ico, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
save("favicon.ico", ico.getvalue())
