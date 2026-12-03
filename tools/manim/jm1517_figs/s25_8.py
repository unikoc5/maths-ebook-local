"""Slide 25, question 8: triangle ABC, D on AB, E on BC, AE and DE joined."""


def draw(f):
    A, B, C, D, E = f.snap(
        [(213, 42), (42, 335), (383, 335), (64, 298), (278, 335)],
        lines=[(0, 3, 1), (0, 2), (1, 4, 2), (0, 4), (3, 4)],
    )
    f.lw = f.stroke_px(B, C)
    for a, b in ((A, B), (A, C), (B, C), (A, E), (D, E)):
        f.segment(a, b)
    for s, guess in (("A", (213, 28)), ("B", (25, 337)), ("C", (399, 340)),
                     ("D", (54, 289)), ("E", (279, 359))):
        f.label(r"\Ari\itshape " + s, guess)
