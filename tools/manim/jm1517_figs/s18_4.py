"""Slide 18, question 29 text."""

V = r"{\Geo\itshape %s}"
PAR = r"\Geo /\kern0.12em/"


def draw(f):
    words = ["29.", "In", "the", "figure,", V % "BDF" + " is", "a", "straight", "line.",
             V % "AF", "and", V % "EB", "meet", "at", V % "C", "such", "that " + V % "AB",
             None, V % "CD", None, V % "EF" + "."]
    f.text_lines([[PAR if w is None else r"\Geo " + w for w in words]], col_gap=7)
