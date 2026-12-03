"""Slide 8, question 8 figure: right angles at A (DAB) and B (ABF)."""


def draw(f):
    A, B, C, D, E, F = f.snap(
        [(246, 117), (246, 302), (36, 395), (111, 117), (454, 26), (381, 302)],
        lines=[(3, 0), (0, 1), (3, 2), (3, 4), (0, 4), (2, 4), (1, 5), (5, 4), (2, 1), (2, 5)],
    )
    f.lw = f.stroke_px(C, E)
    A, B, C, D, E, F = ((x + 0.5, y + 0.5) for x, y in (A, B, C, D, E, F))
    for a, b in ((D, A), (A, B), (D, C), (D, E), (A, E), (C, E), (B, F), (F, E), (C, B), (C, F)):
        f.segment(a, b)
    f.right_angle(A, D, B, size=22)
    f.right_angle(B, A, F, size=22)
    for s, guess in (("A", (243, 103)), ("B", (231, 289)), ("C", (25, 418)), ("D", (97, 113)),
                     ("E", (473, 28)), ("F", (396, 310))):
        f.label(r"\Ari\itshape " + s, guess)
