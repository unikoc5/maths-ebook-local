"""Slide 3, picture 4: two unlabelled triangles side by side."""


def draw(f):
    P = f.snap(
        [(27, 10), (160, 90), (7, 131), (213, 10), (346, 90), (194, 131)],
        lines=[(0, 1), (1, 2), (2, 0), (3, 4), (4, 5), (5, 3)],
    )
    f.lw = f.stroke_px(P[0], P[1])
    for t in (P[:3], P[3:]):
        for i in range(3):
            f.segment(t[i], t[(i + 1) % 3])
