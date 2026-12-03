"""Slide 13, question 21 statements I-III and options A-D."""

from jm1517_figs.s10_6 import TRI, row

V = r"{\Geo\itshape %s}"
C = r"{\CMath ≅}"


def draw(f):
    bands = f.line_bands()
    row(f, bands[0], [r"\Geo I.", TRI + V % "ABE", C, TRI + V % "ADF"], col_gap=14, cuts=(196,))
    row(f, bands[1], [r"\Geo II.", TRI + V % "AEC", C, TRI + V % "AFC"], col_gap=14, cuts=(196,))
    row(f, bands[2], [r"\Geo III.", V % "BC" + r"\TNR\ =\ " + V % "CD"], col_gap=14)
    for band, (k, t) in zip(bands[3:], (("A", "I and II only"), ("B", "I and III only"),
                                        ("C", "II and III only"), ("D", "I, II and III"))):
        row(f, band, [r"\Geo\bfseries %s." % k, r"\Geo " + t], col_gap=14)
