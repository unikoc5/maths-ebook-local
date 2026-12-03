"""Slide 17, question 6 statements and options."""

V = r"{\TNR\itshape %s}"


def draw(f):
    (a, b, *_), (c, d, *_) = f.line_bands()[:2]
    f.text_lines([
        None,
        None,
        [r"\Geo A.", r"\Geo I only"],
        [r"\Geo B.", r"\Geo II only"],
        [r"\Geo C.", r"\Geo I and II"],
        [r"\Geo D.", r"\Geo None of the above"],
    ])
    for body, xa, xb in ((r"\Geo I.", 20, 38), (V % "ABC", 114, 184),
                         (r"\TNR\textasciitilde", 191, 208), (V % "AED", 258, 329)):
        f.text_lines([body], bands=[(a, b, xa, xb)])
    for body, xa, xb in ((r"\Geo II.", 20, 52), (r"\CMath 𝑥", 82, 100),
                         (r"\Geo =", 110, 126), (r"\Geo 7.5", 138, 178)):
        f.text_lines([body], bands=[(c, d, xa, xb)])
    f.lw = 1.3
    for x0 in (85.5, 229.5):
        f.path([(x0, 45), (x0 + 14, 21), (x0 + 28, 45)], closed=True)
