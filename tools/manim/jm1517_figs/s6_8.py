"""Slide 6, question 8: A-B-C-D-E straight, F-C-G straight, right angles at B and D."""


def draw(f):
    A, B, C, D, E, F, G = f.snap(
        [(39, 104), (95, 125), (230, 171), (366, 213), (424, 231), (36, 290), (417, 43)],
        lines=[(0, 1, 2, 3, 4), (0, 5), (5, 1), (5, 2, 6), (6, 3), (6, 4)],
    )
    f.lw = f.stroke_px(A, E)
    for a, b in ((A, E), (A, F), (F, B), (F, G), (G, D), (G, E)):
        f.segment(a, b)
    f.right_angle(B, C, F, size=21)
    f.right_angle(D, C, G, size=21)
    f.ticks(A, B, n=2, at=0.48, length=14, gap=5)
    f.ticks(B, C, n=1, at=0.44, length=14)
    f.ticks(C, D, n=1, at=0.51, length=14)
    f.ticks(D, E, n=2, at=0.47, length=14, gap=5)
    for s, guess in (("A", (25, 102)), ("B", (115, 110)), ("C", (227, 152)), ("D", (352, 229)),
                     ("E", (431, 241)), ("F", (32, 307)), ("G", (415, 27))):
        f.label(r"\Ari\itshape " + s, guess)
