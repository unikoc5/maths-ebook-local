"""Slide 17, question 8: BC // DE, A-B-D and A-C-E straight, equal angles at B and E."""

L = r"{\Geo\bfseries\itshape %s}"
N = r"{\Geo\bfseries %s}"


def draw(f):
    A, B, C, D, E = f.snap(
        [(215, 52), (113, 230), (318, 230), (45, 348), (386, 348)],
        lines=[(0, 1, 3), (0, 2, 4), (1, 2), (3, 4)],
    )
    f.lw = 3.2
    for a, b in ((A, D), (A, E), (B, C), (D, E)):
        f.segment(a, b)
    f.angle_arc(B, A, C, r=30, n=2, gap=7.7, width=2.6)
    f.angle_arc(E, D, A, r=34.2, n=2, gap=7.4, width=2.6)
    for s, guess in (("A", (215, 37)), ("B", (99, 229)), ("C", (329, 229)),
                     ("D", (29, 350)), ("E", (398, 352))):
        f.label(L % s, guess)
    # these labels touch the sides, so their ink boxes are given (side pixels excluded)
    for body, (x0, y0, x1, y1) in ((N % "16 cm", (83, 125, 160, 145)),
                                   (N % "15 cm", (272, 138, 349, 157)),
                                   (N % "8 cm", (9, 274, 73, 294)),
                                   (L % "x" + " " + N % "cm", (355, 277, 419, 291))):
        f.text_lines([body], bands=[(y0, y1, x0, x1)])
