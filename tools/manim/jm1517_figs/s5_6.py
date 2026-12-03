"""Slide 5, figure: pentagon ABCDE with A-F-C, B-F-E straight and FD joined."""


def draw(f):
    A, B, C, D, E, F = f.snap(
        [(106, 46), (49, 211), (186, 316), (331, 217), (281, 50), (138, 149)],
        lines=[(0, 4), (0, 1), (1, 2), (2, 3), (3, 4), (0, 5, 2), (1, 5, 4), (5, 3)],
    )
    f.lw = f.stroke_px(A, E)
    for a, b in ((A, E), (A, B), (B, C), (C, D), (D, E), (A, C), (B, E), (F, D)):
        f.segment(a, b)
    for s, guess in (("A", (102, 28)), ("B", (35, 213)), ("C", (182, 335)), ("D", (346, 218)),
                     ("E", (298, 42)), ("F", (113, 147))):
        f.label(r"\Ari\itshape " + s, guess)
