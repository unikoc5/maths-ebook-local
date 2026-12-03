"""Slide 15: triangle a, b, c (orange) and its enlargement 2a, 2b, 2c (blue)."""

import numpy as np
from PIL import Image

from jm1517_draw import PICS

ORANGE_EDGE, ORANGE_FILL = "#D79922", "#E9C173"
BLUE_EDGE, BLUE_FILL = "#4056A1", "#7386C7"


def use_mask(f, mask):
    f.ink = mask
    for k in ("_cc", "_cc_boxes"):
        f.__dict__.pop(k, None)


def mask_width(mask, a, b, band=8.0):
    a, b = np.array(a, float), np.array(b, float)
    L = np.linalg.norm(b - a)
    u = (b - a) / L
    nrm = np.array([-u[1], u[0]])
    ys, xs = np.nonzero(mask)
    rel = np.stack([xs, ys], axis=1) - a
    t, s = rel @ u, rel @ nrm
    keep = (t > 0.3 * L) & (t < 0.7 * L) & (np.abs(s) < band)
    return keep.sum() / (0.4 * L)


def draw(f):
    im = Image.open(PICS / f.name).convert("RGBA")
    bg = Image.new("RGBA", im.size, "white")
    bg.alpha_composite(im)
    rgb = np.asarray(bg.convert("RGB"), dtype=int)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    orange = (abs(r - 215) < 30) & (abs(g - 153) < 35) & (b < 80)
    blue = (r < 95) & (g < 115) & (b > 130)

    use_mask(f, orange)
    T, L, R = f.snap([(207, 94), (57, 242), (284, 242)])
    f.lw = mask_width(orange, L, R)
    f.polygon([T, L, R], color=ORANGE_EDGE, fill=ORANGE_FILL)
    for s, guess in (("b", (128, 160)), ("a", (262, 160)), ("c", (165, 263))):
        f.label(r"\Ari " + s, guess, color=ORANGE_EDGE)

    use_mask(f, blue)
    T, L, R = f.snap([(694, 18), (395, 319), (846, 319)])
    f.lw = mask_width(blue, L, R)
    f.polygon([T, L, R], color=BLUE_EDGE, fill=BLUE_FILL)
    for s, guess in (("2b", (518, 155)), ("2a", (797, 158)), ("2c", (615, 340))):
        f.label(r"\Ari " + s, guess, color=BLUE_EDGE, radius=24)
