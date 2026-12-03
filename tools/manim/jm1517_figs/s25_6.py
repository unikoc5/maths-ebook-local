"""Slide 25, question 45 options."""


def draw(f):
    f.text_lines([[r"\Geo\bfseries %s." % k, r"\Geo %s cm" % t] for k, t in
                  (("A", "10"), ("B", "12"), ("C", "14"), ("D", "16"))])
