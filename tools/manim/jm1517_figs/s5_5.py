"""Slide 5, question 4 text (placed word by word: Word's spacing differs from TeX's)."""

import re


def words(s):
    """Space-separated pieces; |X| = italic variable."""
    return [r"\Geo " + re.sub(r"\|([^|]+)\|", r"{\\TNR\\itshape \1}", w) for w in s.split()]


def draw(f):
    f.text_lines([
        words("4. In the figure, |ABCDE| is a regular pentagon. |AC| and |BE| intersect at the point |F|."),
    ], col_gap=7)
