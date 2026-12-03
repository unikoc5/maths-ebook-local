"""Slide 13, question 21 text."""

from jm1517_figs.s10_6 import ANG, row

V = r"{\Geo\itshape %s}"
P = r"\ {\CMath ⊥}\ "
G = r"\Geo "
S = r"\ \Geo "
EQ = r"\Geo ="


def draw(f):
    b1, b2 = f.line_bands()
    row(f, b1, [r"\Geo\itshape 21.", V % "ABCD", G + "is", G + "a", G + "parallelogram.", G + "Let",
                V % "E" + S + "be", G + "the", G + "mid-point", G + "of " + V % "BC" + S + "such", G + "that",
                V % "BC" + P + V % "AE", G + "and", V % "F" + S + "be", G + "the", G + "mid-point", G + "of"])
    row(f, b2, [V % "CD", G + "such", G + "that " + V % "AF" + P, V % "CD" + G + ".", G + "If",
                ANG + V % "BAE", EQ, ANG + V % "FAD", G + "and " + V % "AE", EQ, V % "AF" + G + ",", G + "which",
                G + "of the", G + "following", G + "are", G + "true?"], cuts=(389,))
