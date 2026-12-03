"""Slide 10, question 15 figure: PQR, PUT, QST, RSU straight, right angle at P."""


def draw(f):
    P, Q, R, S, T, U = f.snap(
        [(277, 42), (142, 177), (44, 275), (277, 213), (512, 276), (413, 177)],
        lines=[(2, 1, 0), (0, 5, 4), (1, 3, 4), (2, 3, 5)],
    )
    f.lw = f.stroke_px(R, P)
    for a, b in ((R, P), (P, T), (Q, T), (R, U)):
        f.segment(a, b)
    f.right_angle(P, R, T, size=19)
    f.ticks(Q, S, n=1, at=0.5, length=12)
    f.ticks(S, U, n=1, at=0.5, length=12)
    f.ticks(R, S, n=2, at=0.5, length=12, gap=5)
    f.ticks(S, T, n=2, at=0.5, length=12, gap=5)
    f.angle_arc(R, P, S, r=50)
    f.angle_arc(T, P, S, r=50)
    for s, guess in (("P", (276, 28)), ("Q", (127, 170)), ("R", (31, 278)), ("S", (276, 231)),
                     ("T", (522, 278)), ("U", (422, 170))):
        f.label(r"\Ari\itshape " + s, guess)
