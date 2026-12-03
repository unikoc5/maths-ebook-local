"""Slide 10, question 15 text (continued) and parts (a), (b).

Also holds the row helper shared by s10_4, s12_4, s13_4, s13_5: the exam's
outline triangle and angle signs are drawn as strokes fitted to their ink
(the fonts' glyphs differ in shape), the rest of each piece is typeset."""

import numpy as np

import jm1517_native as N

V = r"{\TNR\itshape %s}"
G = r"\Geo "
TRI, ANG = "TRI|", "ANG|"


def _ink_rows(f, a, b, pa, pb):
    ys = np.nonzero(f.ink[a:b, pa:pb].any(axis=1))[0] + a
    return ys.min(), ys.max() + 1


def _cols(f, a, b, pa, pb):
    return np.nonzero(f.ink[a:b, pa:pb].any(axis=0))[0] + pa


def put(f, body, pa, pb, a, b):
    """Typeset body scaled to the ink width pa..pb, centred on that ink."""
    cols = _cols(f, a, b, pa, pb)
    pa, pb = cols.min(), cols.max() + 1
    y0, y1 = _ink_rows(f, a, b, pa, pb)
    mob = f.tex(body)
    mob.scale((pb - pa) * f.sx * N.PT / mob.width)
    mob.move_to(f.xy(((pa + pb) / 2, (y0 + y1) / 2)))
    return f.add(mob)


def _thickness(f, x, y0, y1):
    return float((1 - f.gray[y0:y1, int(x)]).sum())


def glyph(f, kind, pa, a, b):
    """Draw an outline triangle / angle sign whose ink starts at column pa; return its right edge."""
    x0 = _cols(f, a, b, pa, pa + 60).min()
    y1 = _ink_rows(f, a, b, x0, x0 + 3)[1]
    win = f.ink[a:b, x0:x0 + int(1.15 * (y1 - a)) + 1]
    top = np.nonzero(win.any(axis=1))[0].min()
    tx = x0 + np.nonzero(win[top:top + 2].any(axis=0))[0].mean() + 0.5
    ty = a + top
    if kind == TRI:
        xr = 2 * tx - x0
        w = _thickness(f, tx, y1 - 6, y1 + 1)
        f.polygon([(tx, ty + w), (x0 + 0.9 * w, y1 - w / 2), (xr - 0.9 * w, y1 - w / 2)], width=w)
        return int(np.ceil(xr))
    w = _thickness(f, (x0 + tx) / 2 + 2, y1 - 6, y1 + 1)
    f.path([(tx, ty + w / 2), (x0 + 1.2 * w, y1 - w / 2), (tx, y1 - w / 2)], width=w, cap="butt")
    return int(np.ceil(tx + w / 2))


def row(f, band, pieces, col_gap=8, cuts=()):
    """One text row: pieces as for Fig.text_lines; a piece may start with TRI/ANG ("TRI|" + rest).
    cuts: extra x positions splitting a piece of ink in two."""
    a, b, xa, xb = band
    spans = []
    for pa, pb in f.clusters(a, b, xa, xb, col_gap):
        for c in sorted(c for c in cuts if pa < c < pb):
            spans.append((pa, c))
            pa = c
        spans.append((pa, pb))
    if len(spans) != len(pieces):
        raise ValueError(f"{f.name}: {len(spans)} pieces of ink {spans}, {len(pieces)} given")
    for piece, (pa, pb) in zip(pieces, spans):
        if piece[:4] in (TRI, ANG):
            pa = glyph(f, piece[:4], pa, a, b) + 1
            piece = piece[4:]
        if piece:
            put(f, piece, pa, pb, a, b)


def draw(f):
    b1, b2, b3 = f.line_bands()
    row(f, b1, [ANG + V % "QRS", r"\TNR =", ANG + V % "UTS", r"\TNR ."])
    row(f, b2, [r"\Geo\bfseries (a)", G + "Prove that", TRI + V % "PRU", r"{\CMath ≅}",
                TRI + V % "PTQ" + G + "."], col_gap=14, cuts=(358,))
    row(f, b3, [r"\Geo\bfseries (b)", G + "If", V % "PU", r"\TNR =", r"\TNR 6", r"\TNR cm", G + "and",
                V % "UT", r"\TNR =", r"\TNR 4", r"\TNR cm", r"\TNR ,", G + "find", G + "the",
                G + "area", G + "of", TRI + V % "PRU" + G + "."])
