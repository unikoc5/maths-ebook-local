"""Enlarge a picture with a labelled pixel grid, for reading coordinates.

    python -X utf8 tools/pptx_class/fig_grid.py s6_8 [scale] [step] [x0 y0 x1 y1]

Writes books/jm1517/reference/class/native/figgrid/<name>_<time>.png. Grid
labels are the picture's own pixel coordinates.
"""

import sys
import time
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

CLASS = Path(__file__).resolve().parents[2] / "books" / "jm1517" / "reference" / "class"


def grid(name, scale=2.0, step=25, crop=None):
    im = Image.open(CLASS / "pictures" / f"{name}.png").convert("RGBA")
    bg = Image.new("RGBA", im.size, "white")
    bg.alpha_composite(im)
    im = bg.convert("RGB")
    x0, y0, x1, y1 = crop or (0, 0, im.width, im.height)
    im = im.crop((x0, y0, x1, y1))
    big = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    pad = 34
    out = Image.new("RGB", (big.width + pad, big.height + pad), "white")
    out.paste(big, (pad, pad))
    d = ImageDraw.Draw(out)
    font = ImageFont.truetype("arial.ttf", 11)
    for gx in range((x0 // step) * step, x1 + 1, step):
        if gx < x0:
            continue
        X = pad + (gx - x0) * scale
        major = gx % (step * 4) == 0
        d.line([(X, pad), (X, out.height)], fill=(255, 80, 80) if major else (255, 190, 190), width=1)
        d.text((X - 8, 2 if major else 16), str(gx), fill=(200, 0, 0), font=font)
    for gy in range((y0 // step) * step, y1 + 1, step):
        if gy < y0:
            continue
        Y = pad + (gy - y0) * scale
        major = gy % (step * 4) == 0
        d.line([(pad, Y), (out.width, Y)], fill=(80, 80, 255) if major else (190, 190, 255), width=1)
        d.text((1, Y - 6), str(gy), fill=(0, 0, 200), font=font)
    dest = CLASS / "native" / "figgrid"
    dest.mkdir(parents=True, exist_ok=True)
    path = dest / f"{name}_{int(time.time())}.png"
    out.save(path)
    print(path)


if __name__ == "__main__":
    a = sys.argv[1:]
    grid(a[0], float(a[1]) if len(a) > 1 else 2.0, int(a[2]) if len(a) > 2 else 25,
         tuple(int(v) for v in a[3:7]) if len(a) >= 7 else None)
