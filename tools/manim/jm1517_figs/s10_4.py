"""Slide 10, question 15 text (first line)."""

from jm1517_figs.s10_6 import ANG, row

V = r"{\TNR\itshape %s}"
G = r"\Geo "
S = r"\ \Geo "


def draw(f):
    row(f, f.line_bands()[0], [
        G + "15.", G + "In", G + "the", G + "figure,", V % "PQR" + G + ",", V % "PUT" + G + ",",
        V % "QST" + S + "and", V % "RSU" + S + "are", G + "straight", G + "lines.",
        V % "QS", r"\TNR =", V % "US" + r"\TNR ,", V % "RS", r"\TNR =", V % "TS" + r"\TNR ,",
        ANG + V % "RPT", r"\TNR =", r"\TNR 90°", G + "and"])
