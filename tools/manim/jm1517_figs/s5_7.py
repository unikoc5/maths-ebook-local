"""Slide 5, question 4 statements and options (placed word by word)."""

import re

TRI = r"{\CMath △}"
CONG = r"{\CMath ≅}"


def words(s, lead=r"\Geo"):
    """Space-separated pieces; |X| = italic variable, ^ = triangle, ~ = congruent sign."""
    out = []
    for w in s.split():
        w = re.sub(r"\|([^|]+)\|", r"{\\TNR\\itshape \1}", w)
        out.append(r"\Geo " + w.replace("^", TRI).replace("~", r"\," + CONG))
    out[0] = out[0].replace(r"\Geo", lead, 1)
    return out


def draw(f):
    B = r"\Geo\bfseries"
    f.text_lines([
        r"\Geo Which of the following are true?",
        words("I. ^|ABC|~ ^|EAB|"),
        words(r"II. |BE| {\TNR//} |CD|"),
        words(r"III. |BC| {\TNR=} |FC|"),
        words("A. I and II only", B),
        words("B. I and III only", B),
        words("C. II and III only", B),
        words("D. I, II and III", B),
    ], col_gap=7)
