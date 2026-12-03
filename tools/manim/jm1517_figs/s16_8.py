"""Slide 16: triangles ABC and EFG, angle A = angle E."""


def draw(f):
    A, B, C = f.snap([(106, 28), (32, 133), (178, 130)])
    E, F, G = f.snap([(220, 75), (300, 20), (300, 130)])
    f.lw = f.stroke_px(A, C)
    f.polygon([A, B, C])
    f.polygon([E, F, G])
    f.angle_arc(A, B, C, r=8)
    f.angle_arc(E, F, G, r=9)
    for s, guess in (("A", (106, 18)), ("B", (35, 143)), ("C", (177, 142)),
                     ("E", (212, 75)), ("F", (312, 18)), ("G", (313, 132))):
        f.label(r"\Ari " + s, guess)
