"""Slide 7, question 13 options."""


def draw(f):
    f.text_lines([[r"\Geo %s." % k, r"\Geo " + t, r"\Geo cm"] for k, t in
                  (("A", "12"), ("B", "16"), ("C", "24"), ("D", "32"))], col_gap=7)
