"""Slide 7, question 13 text (placed word by word: Word's spacing differs from TeX's)."""

import re

TRI = r"{\CMath △}"
CONG = r"{\CMath ≅}"


def words(s):
    """Space-separated pieces; |X| = italic variable, ^ = triangle, ~ = congruent sign."""
    out = []
    for w in s.split():
        w = re.sub(r"\|([^|]+)\|", r"{\\TNR\\itshape \1}", w)
        out.append(r"\Geo " + w.replace("^", TRI).replace("~", r"\," + CONG))
    return out


def draw(f):
    f.text_lines([
        words("13. In the figure, |AEC| and |BCD| are straight lines. If ^|ABC|~ ^|DEC|, find |CD|."),
    ], col_gap=7)
