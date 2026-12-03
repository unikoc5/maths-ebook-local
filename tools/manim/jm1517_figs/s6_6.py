"""Slide 6, question 10 options."""


def draw(f):
    f.text_lines([[r"\Geo\bfseries %s." % k, r"\Geo " + t] for k, t in
                  (("A", "none"), ("B", "1 pair"), ("C", "2 pairs"), ("D", "3 pairs"))])
