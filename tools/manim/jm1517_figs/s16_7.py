"""Slide 16: triangles ABC and FEG, angle A = angle E, angle B = angle F."""


def draw(f):
    A, B, C = f.snap([(100, 28), (29, 132), (170, 130)])
    F, E, G = f.snap([(236, 17), (317, 75), (236, 130)])
    f.lw = f.stroke_px(A, C)
    f.polygon([A, B, C])
    f.polygon([F, E, G])
    f.angle_arc(A, B, C, r=7)
    f.angle_arc(B, A, C, r=13, n=2, gap=4)
    f.angle_arc(F, E, G, r=8, n=2, gap=4)
    f.angle_arc(E, F, G, r=6)
    for s, guess in (("A", (100, 15)), ("B", (30, 145)), ("C", (172, 143)),
                     ("F", (229, 20)), ("E", (328, 75)), ("G", (222, 129))):
        f.label(r"\Ari " + s, guess)
