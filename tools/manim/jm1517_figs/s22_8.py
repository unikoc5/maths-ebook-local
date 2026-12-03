"""Slide 22, question 8: trapezium ABCD (AB // DC), DEC and AFC straight, EF joined."""

import jm1517_native as N


def phrase(f, body, rect):
    """Place a multi-glyph label on the ink pieces lying wholly inside rect (x0, y0, x1, y1)."""
    f.blob((0, 0))
    rx0, ry0, rx1, ry1 = rect
    hits = [(xs.start, ys.start, xs.stop, ys.stop) for ys, xs in f._cc_boxes
            if xs.start >= rx0 and xs.stop <= rx1 and ys.start >= ry0 and ys.stop <= ry1]
    x0, y0 = min(h[0] for h in hits), min(h[1] for h in hits)
    x1, y1 = max(h[2] for h in hits), max(h[3] for h in hits)
    mob = f.tex(body)
    mob.scale((x1 - x0) * f.sx * N.PT / mob.width)
    return f.add(mob.move_to(f.xy(((x0 + x1) / 2, (y0 + y1) / 2))))


def draw(f):
    A, B, C, D, E, F = f.snap(
        [(92, 47), (340, 47), (476, 282), (40, 282), (182, 282), (215, 122)],
        lines=[(0, 1), (0, 5, 2), (1, 2), (0, 3), (3, 4, 2), (4, 5)],
    )
    f.lw = f.stroke_px(D, C)
    for a, b in ((A, B), (A, C), (B, C), (A, D), (D, C), (E, F)):
        f.segment(a, b)
    f.arrow_mark(A, B, at=0.5, size=14)
    f.arrow_mark(D, C, at=0.45, size=14)
    f.angle_arc(B, A, C, r=21)
    f.angle_arc(F, A, E, r=21)
    f.angle_arc(E, D, F, r=21)
    f.angle_arc(C, D, A, r=42)
    for s, guess in (("A", (77, 44)), ("B", (361, 44)), ("C", (495, 291)), ("D", (23, 286)),
                     ("E", (183, 300)), ("F", (226, 108)), ("y", (414, 270))):
        f.label(r"\Ari\itshape " + s, guess)
    A_ = r"\Ari "
    phrase(f, A_ + r"{\itshape x} + 55°", (245, 75, 340, 105))
    phrase(f, A_ + r"2{\itshape x} – 10°", (85, 122, 197, 162))
    phrase(f, A_ + r"110°", (105, 232, 182, 268))
