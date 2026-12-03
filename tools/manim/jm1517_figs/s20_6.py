"""Slide 20, question 35 parts (a), (b)."""

from jm1517_figs.s20_4 import words


def draw(f):
    words(f, [
        [r"\Ari\bfseries (a)"] + "Is it true that ∠*CED* + ∠*CBD* = 180°? Explain your answer.".split(" "),
        [r"\Ari\bfseries (b)"] + "If *CA* = *x* cm and *BD* = _y_ cm, find the value of 3_x_ – 2_y_.".split(" "),
    ])
