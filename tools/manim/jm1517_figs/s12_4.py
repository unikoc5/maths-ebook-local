"""Slide 12, question 17 text and parts (a), (b)."""

from jm1517_figs.s10_6 import ANG, TRI, row

V = r"{\TNR\itshape %s}"
G = r"\Geo "
S = r"\ \Geo "
EQ = r"\TNR ="


def draw(f):
    b1, b2, b3 = f.line_bands()
    row(f, b1, [G + "17.", G + "In", G + "the", G + "figure,", V % "E", G + "is", G + "a", G + "point",
                G + "on " + V % "AB", G + "such", G + "that " + V % "AE", EQ + r"\ " + V % "AC" + G + ".",
                ANG + V % "DAE", EQ, ANG + V % "DAC" + S + "and", V % "DB", EQ, V % "DC" + G + "."])
    row(f, b2, [r"\Geo\bfseries (a)", G + "Prove", G + "that", TRI + V % "AED", r"{\CMath ≅}",
                TRI + V % "ACD" + G + "."])
    row(f, b3, [r"\Geo\bfseries (b)", G + "Prove", G + "that", ANG + V % "ABD", G + "and", ANG + V % "ACD",
                G + "are", G + "supplementary."])
