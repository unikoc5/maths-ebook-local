"""Slide 8, question 14 text (placed word by word: Word's spacing differs from TeX's)."""

import re

TRI = r"{\CMath △}"
CONG = r"{\CMath ≅}"


def words(s):
    """Space-separated pieces; |X| = italic variable, ^ = triangle, ~ = congruent sign."""
    out = []
    for w in s.split():
        w = re.sub(r"\|([^|]+)\|", r"{\\TNR\\itshape \1}", w)
        out.append(r"\Geo " + w.replace("^", TRI).replace("~", CONG))
    return out


def draw(f):
    a, b = words("(a) (b)")
    f.text_lines([
        words("14. In the figure, |ABCD| ~ |BAEF|."),
        [a.replace(r"\Geo", r"\Geo\bfseries")] + words("Prove that ^|ADE| ~ ^|BFC|."),
        [b.replace(r"\Geo", r"\Geo\bfseries")]
        + words("Someone claims that |CD| is parallel to |FE|. Do you agree? Explain your answer."),
    ], col_gap=7)
