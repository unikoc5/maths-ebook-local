"""Crop the same region from PowerPoint's render and the Manim still, stacked.

    python -X utf8 tools/pptx_class/zoom_compare.py <slide> <x0> <y0> <x1> <y1>   (slide points)
"""

import sys
import time
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2] / "books" / "jm1517" / "reference" / "class"


def main(n, x0, y0, x1, y1):
    box = tuple(int(v * 2) for v in (x0, y0, x1, y1))
    ref = Image.open(ROOT / "layers" / f"slide{n}" / "final.png").convert("RGB").crop(box)
    new = Image.open(ROOT / "native" / "check" / f"s{n}.png").convert("RGB").crop(box)
    w, h = ref.size
    sheet = Image.new("RGB", (w, h * 2 + 6), (255, 0, 0))
    sheet.paste(ref, (0, 0))
    sheet.paste(new, (0, h + 6))
    k = min(2.0, 1400 / w)
    sheet = sheet.resize((int(w * k), int((h * 2 + 6) * k)))
    dest = ROOT / "native" / "check" / f"s{n}_zoom_{int(x0)}_{int(y0)}_{int(time.time()) % 100000}.png"
    sheet.save(dest)
    print(dest)


if __name__ == "__main__":
    main(int(sys.argv[1]), *map(float, sys.argv[2:6]))
