"""Slide 15: similar triangles ABC and PQR with equal-angle arcs, caption."""


def draw(f):
    A, B, C, P, Q, R = f.snap(
        [(136.7, 39.2), (22.3, 237.3), (312.7, 237), (442, 85.5), (355.4, 237), (579.5, 237)],
        lines=[(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3)],
    )
    f.lw = f.stroke_px(B, C)
    f.polygon([A, B, C])
    f.polygon([P, Q, R])
    w = 2.5
    f.angle_arc(A, B, C, r=32.5, width=w)
    f.angle_arc(B, A, C, r=31, n=2, gap=11.7, width=w)
    f.angle_arc(C, A, B, r=32.1, n=3, gap=11.65, width=w)
    f.angle_arc(P, Q, R, r=27.6, width=w)
    f.angle_arc(Q, P, R, r=27.2, n=2, gap=11.7, width=w)
    f.angle_arc(R, P, Q, r=27.6, n=3, gap=11.45, width=w)
    for s, guess in (("A", (136.7, 27)), ("B", (26.5, 260)), ("C", (306.6, 258)),
                     ("P", (444, 70.5)), ("Q", (362.6, 260)), ("R", (573.5, 260))):
        f.label(r"\Ari " + s, guess)
    f.text_lines([[r"\Ari ΔABC", r"\Ari \char`\~", r"\Ari ΔPQR"]], bands=[f.line_bands()[-1]], col_gap=8)
