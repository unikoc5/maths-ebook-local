"""Slide 18, question 29 parts (a), (b)."""

V = r"{\TNR\itshape %s}"


def draw(f):
    f.text_lines([
        [r"\Ari\bfseries (a)", r"\Geo Write down all pairs of similar triangles."],
        [r"\Ari\bfseries (b)", r"\Geo Find " + V % "CD" + "."],
    ])
