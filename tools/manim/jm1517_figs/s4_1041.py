"""Slide 4, picture 1041: right triangles ABC (right angle at A) and XYZ (right angle at X)."""


def draw(f):
    A, B, C, Z, Y, X = f.snap(
        [(282, 56), (419, 222), (35, 260), (398, 6), (765, 126), (594, 258)],
        lines=[(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3)],
    )
    f.lw = f.stroke_px(C, B)
    for a, b in ((A, B), (B, C), (C, A), (Z, Y), (Y, X), (X, Z)):
        f.segment(a, b)
    f.right_angle(A, B, C, size=24, width=3)
    f.right_angle(X, Y, Z, size=24, width=3)
    for a, b in (((338.3, 153.3), (359.7, 130.0)),
                 ((232.1, 221.8), (236.4, 255.6)), ((244.7, 220.0), (248.7, 253.8)),
                 ((569.1, 46.4), (554.9, 77.8)), ((581.5, 51.5), (567.3, 82.7)),
                 ((658.2, 184.0), (683.3, 205.5))):
        f.path([a, b], width=4, cap="butt")
    for s, guess in (("A", (264, 38)), ("B", (422, 254)), ("C", (10, 282)),
                     ("Z", (382, 12)), ("Y", (786, 124)), ("X", (624, 280))):
        f.label(r"\Ari " + s, guess)
