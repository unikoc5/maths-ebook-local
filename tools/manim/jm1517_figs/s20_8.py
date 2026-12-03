"""Slide 20, question 8: triangle ABC with E on AC, D on AB, ED = 4 cm."""

GREY = "#6e6e6e"
INK = "#1c1c1c"


def draw(f):
    A, B, C, D, E = f.snap(
        [(49, 283), (514, 283), (380, 52), (253, 283), (240, 152)],
        lines=[(0, 3, 1), (1, 2), (2, 4, 0), (4, 3)],
    )
    f.lw = 3.2
    for a, b in ((A, B), (B, C), (C, A), (E, D)):
        f.segment(a, b, color=GREY)
    for s, guess in (("A", (34, 287)), ("B", (535, 287)), ("C", (382, 36)), ("D", (250, 303)),
                     ("E", (232, 135))):
        f.label(r"\Geo\bfseries\itshape " + s, guess, color=INK)
    for s, guess in (("5", (288, 83)), ("8", (478, 168)), ("4", (282, 213))):
        f.label(r"\Geo\bfseries\addfontfeatures{Numbers=Lining}%s cm" % s, guess, radius=34, fit="width", color=INK)
