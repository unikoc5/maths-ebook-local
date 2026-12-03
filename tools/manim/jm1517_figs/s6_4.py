"""Slide 6, question 10 text."""

V = r"{\TNR\itshape %s}"


def draw(f):
    f.text_lines([
        [r"\Geo 10.",
         r"\Geo In the figure, " + V % "ABCDE" + r" and " + V % "FCG" + r" are straight lines, "
         r"{\CMath ∠}" + V % "FBC" + r" = {\CMath ∠}" + V % "GDC" + r" = 90°, "
         + V % "BC" + r" = " + V % "DC" + r" and " + V % "AB" + r" = " + V % "ED" + "."],
        r"\Geo How many pairs of congruent triangles are there in the figure?",
    ])
