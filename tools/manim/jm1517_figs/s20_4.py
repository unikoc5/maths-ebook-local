"""Slide 20, question 35 text."""

import re

import numpy as np
from scipy import ndimage

import jm1517_native as N


def piece(s):
    """*AB* = Times italic, _x_ = Georgia italic, ∠ △ ∼ in Cambria Math, the rest Georgia; raw TeX if it starts with \\."""
    if s.startswith("\\"):
        return s
    s = re.sub(r"\*([^*]+)\*", r"{\\TNR\\itshape \1}", s)
    s = re.sub(r"_([^_]+)_", r"{\\itshape \1}", s)
    s = re.sub("([∠△∼])", r"{\\CMath \1}", s)
    return r"\Geo " + s


def symbol(f, sym, a, b, pa, pb):
    """Draw a leading thin △ or ∠ as strokes on its own ink; returns its right edge."""
    lab, _ = ndimage.label(f.ink[a:b, pa:pb], structure=np.ones((3, 3)))
    ys, xs = np.nonzero(lab == lab[:, np.nonzero(lab.any(axis=0))[0][0]].max())
    x0, x1, y0, y1 = pa + xs.min(), pa + xs.max() + 1, a + ys.min(), a + ys.max() + 1
    x1 = min(x1, x0 + 1.15 * (y1 - y0))
    w = f.gray[y0:y1, x0:int(x1)]
    if sym == "△":
        perim = (x1 - x0) + 2 * np.hypot((x1 - x0) / 2, y1 - y0)
        lw = (1 - w).sum() / perim
        h = lw / 2
        f.path([(x0 + h, y1 - h), ((x0 + x1) / 2, y0 + h), (x1 - h, y1 - h)], closed=True, width=lw)
    else:
        perim = (x1 - x0) + np.hypot(x1 - x0, y1 - y0)
        lw = (1 - w).sum() / perim
        h = lw / 2
        f.path([(x1 - h, y0 + h), (x0 + h, y1 - h), (x1 - h, y1 - h)], width=lw, cap="butt")
    return x1


def words(f, rows, col_gap=6, draw_syms=True):
    """Each row: words split on spaces (~ keeps a space inside one piece), each placed on its own ink cluster.
    A word starting with △ or ∠ gets the symbol drawn as strokes and its letters right-aligned."""
    bands = f.line_bands()
    if len(bands) != len(rows):
        raise ValueError(f"{f.name}: {len(bands)} rows of ink {bands}, {len(rows)} given")
    for row, (a, b, xa, xb) in zip(rows, bands):
        if row is None:
            continue
        parts = row if isinstance(row, list) else row.split(" ")
        spans = f.clusters(a, b, xa, xb, col_gap)
        if len(spans) != len(parts):
            raise ValueError(f"{f.name} row {a}: {len(spans)} clusters {spans}, {len(parts)} pieces {parts}")
        syms = [draw_syms and p[:1] in "△∠" and len(p) > 1 for p in parts]
        mobs = [f.tex(piece(p[1:] if s else p)) for p, s in zip(parts, syms)]
        ks = [(pb - pa) * f.sx * N.PT / m.width for m, (pa, pb) in zip(mobs, spans)]
        med = float(np.median([k for k, s in zip(ks, syms) if not s]))
        for m, k, s, p, (pa, pb) in zip(mobs, ks, syms, parts, spans):
            if s:
                symbol(f, p[0], a, b, pa, pb)
                m.scale(med)
                ys = np.nonzero(f.ink[a:b, pa:pb].any(axis=1))[0] + a
                m.move_to(f.xy((pb, (ys.min() + ys.max() + 1) / 2)), aligned_edge=np.array([1, 0, 0]))
            else:
                m.scale(min(max(k, med * 0.94), med * 1.06))
                ys = np.nonzero(f.ink[a:b, pa:pb].any(axis=1))[0] + a
                m.move_to(f.xy(((pa + pb) / 2, (ys.min() + ys.max() + 1) / 2)))
            f.add(m)


def draw(f):
    words(f, ["35. In the figure, *D* and *E* are points on *AB* and *AC* respectively such that △*EAD* ∼ △*BAC*."])
