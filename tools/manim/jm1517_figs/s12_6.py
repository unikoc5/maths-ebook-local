"""Slide 12, question 17 figure: E on AB, AE = AC, DB = DC, angle DAE = angle DAC."""


def draw(f):
    A, E, B, D, C = f.snap(
        [(229.5, 61.5), (72.5, 250), (37.5, 292.5), (175, 371.5), (314, 292.5)],
        lines=[(0, 1, 2), (2, 3), (1, 3), (0, 3), (0, 4), (4, 3)],
    )
    f.lw = f.stroke_px(A, B)
    for a, b in ((A, B), (B, D), (E, D), (A, D), (A, C), (C, D)):
        f.segment(a, b)
    f.angle_arc(A, B, D, r=46.5, n=2, gap=6)
    f.angle_arc(A, D, C, r=34, n=2, gap=6.4)
    f.ticks(A, E, n=1, at=0.5, length=12)
    f.ticks(A, C, n=1, at=0.5, length=12)
    f.ticks(B, D, n=2, at=0.5, length=12, gap=5)
    f.ticks(D, C, n=2, at=0.5, length=12, gap=5)
    for s, guess in (("A", (229.5, 43.5)), ("E", (62.5, 232.5)), ("B", (22.5, 293.5)),
                     ("C", (330, 293.5)), ("D", (176.5, 390))):
        f.label(r"\Ari\itshape " + s, guess)
