"""Slide 18, question 8: AB // CD // EF, ACF and BCE straight, BDF straight."""


def draw(f):
    A, B, C, D, E, F = f.snap(
        [(123, 57), (55, 315), (351, 211), (325, 315), (551, 144), (506, 315)],
        lines=[(0, 1), (0, 2, 5), (1, 2, 4), (1, 3, 5), (4, 5), (2, 3)],
    )
    f.lw = f.stroke_px(B, F)
    for a, b in ((A, B), (A, F), (B, E), (B, F), (E, F), (C, D)):
        f.segment(a, b)
    f.arrow_mark(A, B, at=0.5, size=14)
    f.arrow_mark(C, D, at=0.49, size=14)
    f.arrow_mark(E, F, at=0.51, size=14)
    for s, guess in (("A", (127, 42)), ("B", (40, 322)), ("C", (354, 197)), ("D", (325, 334)),
                     ("E", (555, 131)), ("F", (507, 335))):
        f.label(r"\Geo\itshape " + s, guess)
    f.label(r"\Geo 3 cm", (48, 184), radius=34, fit="width")
    f.label(r"\Geo 2 cm", (569, 235), radius=34, fit="width")
