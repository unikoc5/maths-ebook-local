"""The deck's exam-paper pictures, retyped and redrawn as vectors.

Each unique picture has a module tools/manim/jm1517_figs/<name>.py (named after
its first appearance, e.g. s6_8) with draw(f) working in that picture's pixels;
see jm1517_draw.Fig. Repeated copies of a picture on later slides reuse it.
"""

import hashlib
import importlib
from functools import lru_cache

from PIL import Image

from jm1517_draw import INDEX, PICS, Fig


@lru_cache(maxsize=None)
def canonical():
    """Picture file -> module name of the first identical picture."""
    first, out = {}, {}
    for name in sorted(INDEX, key=lambda k: (INDEX[k]["slide"], INDEX[k]["id"])):
        h = hashlib.md5(Image.open(PICS / name).tobytes()).hexdigest()
        out[name] = first.setdefault(h, name[:-4])
    return out


def figure(name):
    mod = importlib.import_module(f"jm1517_figs.{canonical()[name]}")
    f = Fig(name)
    mod.draw(f)
    f.group.steps = getattr(f, "steps", None)
    return f.group


def build_picture(item, n):
    name = f"s{n}_{item['id']}.png"
    if name not in INDEX:
        return None
    try:
        return figure(name)
    except ModuleNotFoundError:
        return None
