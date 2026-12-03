"""Slide 17, question 25 text."""

from manim import VGroup

V = r"{\itshape %s}"


def _fit_words(f, row, band, gap_px=5):
    """Shift each rendered word horizontally onto its own word of ink (keeps the common baseline)."""
    a, b, xa, xb = band
    ink = f.clusters(a, b, xa, xb, gap_px)
    unit = f.xy((1, 0))[0] - f.xy((0, 0))[0]
    glyphs = sorted(row.family_members_with_points(), key=lambda m: m.get_left()[0])
    words, right = [], None
    for g in glyphs:
        if right is None or g.get_left()[0] - right > 4.8 * unit:
            words.append([])
        words[-1].append(g)
        right = g.get_right()[0] if right is None else max(right, g.get_right()[0])
    if len(words) != len(ink):
        raise ValueError(f"{f.name}: {len(words)} rendered words, {len(ink)} words of ink")
    groups = [VGroup(*w) for w in words]
    ratio = sum(pb - pa for pa, pb in ink) * unit / sum(g.width for g in groups)
    row.scale(ratio)
    for grp, (pa, pb) in zip(groups, ink):
        grp.shift([f.xy(((pa + pb) / 2, 0))[0] - grp.get_center()[0], 0, 0])


def draw(f):
    rows = f.text_lines([
        [r"\Geo 25.",
         r"\Geo In the figure, " + V % "ABD" + r" and " + V % "ACE"
         + r" are straight lines. Which of the following is/are true?"],
    ])
    _fit_words(f, rows[0], f.line_bands()[0])
