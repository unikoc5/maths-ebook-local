"""Slide 16: triangles ABC and FGE."""


def draw(f):
    A, B, C = f.snap([(92, 30), (19, 135), (164, 133)])
    F, G, E = f.snap([(192, 42), (304, 41), (248, 122)])
    f.lw = f.stroke_px(A, C)
    f.polygon([A, B, C])
    f.polygon([F, G, E])
    for s, guess in (("A", (92, 22)), ("B", (20, 147)), ("C", (163, 145)),
                     ("F", (184, 43)), ("G", (313, 41)), ("E", (249, 133))):
        f.label(r"\Ari " + s, guess)
