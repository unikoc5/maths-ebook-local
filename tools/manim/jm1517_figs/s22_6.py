"""Slide 22, question 41 text (continued) and parts (a)-(c)."""

from jm1517_figs.s20_4 import words


def draw(f):
    words(f, [
        "given that~*ABCD* ∼ *EFAD*.".split(" "),
        [r"\Geo\bfseries (a)"] + "Prove that △*CEF* ∼ △*CDA*.".split(" "),
        [r"\Geo\bfseries (b)"] + "Find *x* and _y_.".split(" "),
        [r"\Geo\bfseries (c)"] + "If~*DE* = 12 cm and *AD* = 18 cm, find *EF*.".split(" "),
    ])
