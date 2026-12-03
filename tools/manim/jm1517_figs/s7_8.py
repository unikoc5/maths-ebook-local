"""Slide 7, question 8 figure: A-E-C vertical, B-C-D straight, AE = 4 cm, EC = x cm, BD = 28 cm."""

import numpy as np

L = r"\Geo\bfseries\itshape "
T = r"\Geo\bfseries "


def _place(f, body, box):
    """Text scaled to the ink width of box (x0, y0, x1, y1) and centred on it."""
    from manim import ORIGIN
    x0, y0, x1, y1 = box
    mob = f.tex(body)
    w_px = mob.width / (f.xy((1, 0))[0] - f.xy((0, 0))[0])
    mob.scale((x1 - x0) / w_px, about_point=ORIGIN)
    mob.move_to(f.xy(((x0 + x1) / 2, (y0 + y1) / 2)))
    f.add(mob)


def _arrowhead(f, tip, toward, length=15.6, half=5.3):
    tip, toward = np.array(tip, float), np.array(toward, float)
    u = (toward - tip) / np.linalg.norm(toward - tip)
    n = np.array([-u[1], u[0]])
    back = tip + u * length
    f.polygon([tip, back + n * half, back - n * half], width=0.6, fill="#000000")


def draw(f):
    A, B, C, D, E = f.snap(
        [(262, 46), (57, 319), (262, 319), (533, 319), (262, 116)],
        lines=[(0, 1), (0, 4, 2), (1, 2, 3), (4, 3)], band=2.5,
    )
    # the "4" and "x" touching A-C bias its fitted line; it is vertical at x = 261.2
    xv = 261.2
    on = lambda P, Q: (xv, P[1] + (Q[1] - P[1]) * (xv - P[0]) / (Q[0] - P[0]))
    A, E, C = on(B, A), on(D, E), on(B, D)
    f.lw = f.stroke_px(B, D)
    for a, b in ((A, B), (A, C), (B, D), (E, D)):
        f.segment(a, b)

    y, xl, xr = 358.6, 56.8, 532.8
    for a, b, w in (((xl, 346.8), (xl, 371.8), 2.6), ((xr, 346.8), (xr, 371.8), 2.6),
                    ((xl + 2, y), (254, y), 2.0), ((337, y), (xr - 2, y), 2.0)):
        f.path([a, b], width=w, cap="butt")
    _arrowhead(f, (xl + 2, y), (xr, y))
    _arrowhead(f, (xr - 2, y), (xl, y))

    for s, guess in (("A", (261.5, 32.5)), ("B", (43.5, 318.5)), ("C", (262.5, 333.5)),
                     ("D", (544.5, 320)), ("E", (248, 115))):
        f.label(L + s, guess)

    _place(f, T + "4 cm", (264, 82, 328, 101))
    _place(f, r"{" + L + "x} " + T + "cm", (265, 217, 329, 231))
    _place(f, T + "28 cm", (256, 352, 338, 372))
