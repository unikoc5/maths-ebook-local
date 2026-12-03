"""The JM15 + JM17 intensive class, as Manim slides.

One scene per slide of "JM15+JM17 intensive class.pptx", in the same order.
Draws on a 960 x 540 frame (the 13.333 x 7.5 inch deck). Render with:

    python -X utf8 tools/render_class.py
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import textsvg

textsvg.install()

import numpy as np
from manim import (
    BLACK, BOLD, ITALIC, LEFT, LaggedStart, Line, NORMAL, Polygon, RIGHT, UP,
    Create, FadeIn, MathTex, RoundedRectangle, TexTemplate, Text, VGroup,
)

TPL = TexTemplate()
TPL.add_to_preamble(r"""
\usepackage{xcolor}
\definecolor{cred}{HTML}{D6273A}
\definecolor{cblue}{HTML}{2F6FD6}
\definecolor{cgold}{HTML}{E0A020}
\definecolor{cleaf}{HTML}{2E9E45}
\definecolor{csky}{HTML}{3AA0D8}
\definecolor{cpurp}{HTML}{8E44AD}
\definecolor{cans}{HTML}{0E7A32}
\definecolor{cgray}{HTML}{4B5563}
\newcommand{\Rd}[1]{\textcolor{cred}{#1}}
\newcommand{\Bl}[1]{\textcolor{cblue}{#1}}
\newcommand{\Gd}[1]{\textcolor{cgold}{#1}}
\newcommand{\Lf}[1]{\textcolor{cleaf}{#1}}
\newcommand{\Sk}[1]{\textcolor{csky}{#1}}
\newcommand{\Pu}[1]{\textcolor{cpurp}{#1}}
\newcommand{\An}[1]{\textcolor{cans}{#1}}
\newcommand{\Gy}[1]{\textcolor{cgray}{#1}}
\newcommand{\para}{\mathrel{/\!\!/}}
""")

from jm29 import CALIBRI, INK, MATH, SERIF, PageScene

SKY = "#3aa0d8"
GOLD = "#e0a020"
LEAF = "#2e9e45"
RED = "#d6273a"
BLUE = "#2f6fd6"
PURPLE = "#8e44ad"
PEACH = "#f6d3b8"
CHIP = "#d6eaf8"
PINK = "#f0c6e4"
MINT = "#d5ecc8"
ANS = "#0e7a32"
MUTED = "#3d4450"
WHITE = "#ffffff"

SIGNS = "∠△≅∼∥"


def along(p, q, t):
    return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)


def meet(p1, p2, p3, p4):
    (x1, y1), (x2, y2), (x3, y3), (x4, y4) = p1, p2, p3, p4
    den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
    return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))


def outward(p, c, d):
    vx, vy = p[0] - c[0], p[1] - c[1]
    n = (vx * vx + vy * vy) ** 0.5 or 1
    return (p[0] + d * vx / n, p[1] + d * vy / n)


class Slide(PageScene):
    """A 16:9 class slide. Coordinates are slide points, origin top-left."""

    REGION = (0, 0, 960, 540)

    def _styled(self, s, size, color, font, weight=NORMAL, slant=NORMAL):
        key = (font, weight, slant)
        if key not in self._caps:
            self._caps[key] = Text("H", font=font, weight=weight, slant=slant, font_size=48).height
        signs = [ch for ch in SIGNS if ch in s]
        t = Text(
            s, font=font, weight=weight, slant=slant, font_size=48, color=color,
            t2f={ch: MATH for ch in signs}, t2w={ch: NORMAL for ch in signs},
        )
        t.scale(size * 0.7 * self.k / self._caps[key])
        t.set_z_index(3)
        return t

    def text(self, s, x, base, size=16, color=INK, font=CALIBRI, weight=NORMAL, t2c=None, center=False, bold_colored=False):
        t = self._styled(s, size, color, font, weight)
        target = self.P(x, base)
        dx = target[0] - (t.get_center()[0] if center else t.get_left()[0])
        t.shift(np.array([dx, target[1] - self._baseline(t), 0]))
        return t

    def tx(self, s, x, y, size=17, color=INK, weight=NORMAL, font=CALIBRI):
        return self.text(s, x, y, size=size, color=color, font=font, weight=weight)

    def say(self, s, p, size=16, color=INK, font=CALIBRI, weight=NORMAL, slant=NORMAL):
        t = self._styled(s, size, color, font, weight, slant)
        t.move_to(self.P(*p))
        return t

    def vtx(self, s, p, size=15):
        return self.say(s, p, size, INK, SERIF, slant=ITALIC)

    def chip(self, s, cx, cy, w, h, fill, size=16, color=INK, font=CALIBRI, slant=NORMAL, weight=NORMAL):
        box = RoundedRectangle(
            width=w * self.k, height=h * self.k,
            corner_radius=min(8, h * 0.28) * self.k,
            stroke_width=0, fill_color=fill, fill_opacity=1,
        )
        box.move_to(self.P(cx, cy))
        return VGroup(box, self.say(s, (cx, cy), size, color, font, weight, slant))

    def heading(self, s):
        return self.tx(s, 40, 34, 26, INK, BOLD)

    def edge(self, a, b, color=INK, width=2.3, n=0):
        g = VGroup(self.line(a, b, color, width))
        if n:
            g.add(self.ticks(a, b, n, color, size=5))
        return g

    def blob(self, *pts, color, opacity=0.28):
        m = self.poly(*pts, color=color, width=0)
        m.set_fill(color, opacity=opacity)
        m.set_stroke(width=0)
        m.set_z_index(-1)
        return m

    def math(self, tex, x, y, size=18):
        """LaTeX, left edge at x, vertical centre at y. size is in slide points."""
        m = MathTex(tex, tex_template=TPL, font_size=size * 2)
        # Uncoloured glyphs (equals, fraction bars, triangles) come out white
        # beside a \\textcolor group. Put them back in black.
        for part in m.family_members_with_points():
            if part.get_color().to_hex().lower() == "#ffffff":
                part.set_color(BLACK, family=False)
        m.set_z_index(4)
        m.move_to(self.P(x, y), aligned_edge=LEFT)
        return m

    def note(self, tex, cx, cy, w, h=34):
        """Peach chip whose label is LaTeX, so the symbols match the deck."""
        box = RoundedRectangle(
            width=w * self.k, height=h * self.k,
            corner_radius=4 * self.k, stroke_width=0, fill_color=PEACH, fill_opacity=1,
        )
        box.move_to(self.P(cx, cy))
        label = MathTex(tex, tex_template=TPL, font_size=26)
        label.move_to(box)
        return VGroup(box, label)

    def wipe(self, mob, rt=0.5):
        """The deck's entrance: each piece uncovers downward into place."""
        self.play(FadeIn(mob, shift=UP * 0.22), run_time=rt)

    def arrive(self, mob, dy=170, rt=0.8):
        """A copied diagram travels down into its place, as on the lesson video."""
        mob.shift(np.array([0, dy * self.k, 0]))
        self.play(FadeIn(mob), run_time=0.2)
        self.play(mob.animate.shift(np.array([0, -dy * self.k, 0])), run_time=rt)

    def _pin_top(self, mob, y):
        mob.shift(np.array([0, self.P(0, y)[1] - mob.get_top()[1], 0]))

    def _step(self, item, x, y, size):
        if item[0] == "draw":
            self.draw_in(item[1])
            return y
        if item[0] == "drop":
            self.arrive(item[1], item[2] if len(item) > 2 else 150)
            return y
        if item[0] == "t":
            mob = self.tx(item[1], x, y, size, item[2] if len(item) > 2 else INK)
        else:
            mob = self.math(item[1], x, y, size)
            if len(item) > 2 and item[2]:
                reason = self.math(r"\Gy{\textit{(" + item[2] + r")}}", 0, 0, max(12, size - 2))
                reason.next_to(mob, RIGHT, buff=0.1)
                mob = VGroup(mob, reason)
        self._pin_top(mob, y)
        self.wipe(mob, 0.36)
        return y + mob.height / self.k + 8

    def draw_in(self, fig):
        """Draw a figure the way the lesson does: each edge, then each label, downward."""
        parts = list(fig) if isinstance(fig, VGroup) and len(fig) else [fig]
        anims = []
        for part in parts:
            if isinstance(part, (Line, Polygon)):
                anims.append(Create(part))
            else:
                anims.append(FadeIn(part, shift=UP * 0.16))
        self.play(LaggedStart(*anims, lag_ratio=0.14), run_time=min(2.8, 0.16 * len(anims) + 0.55))

    def lecture(self, title, questions, steps, figure=None, extras=None, x=44, size=15, side=None):
        """Title, the question, the figure drawn piece by piece, then each line of working."""
        self.wipe(self.heading(title), 0.35)
        y = 68
        for s in questions:
            mob = self.math(s[1], 40, y, 13) if isinstance(s, tuple) else self.tx(s, 40, y, 13, MUTED)
            self.wipe(mob, 0.28)
            y += mob.height / self.k + 3
        if figure is not None:
            self.draw_in(figure)
        y = max(y + 8, 128)
        if side:
            sy = y
            for item in side:
                sy = self._step(item, 36, sy, 14)
            x = max(x, 210)
        for item in steps:
            y = self._step(item, x, y, size)
        for mob in extras or []:
            self.arrive(mob)
        self.wait(0.6)

    def contents(self, title):
        head = self._styled(title, 40, INK, SERIF, slant=ITALIC)
        target = self.P(72, 78)
        head.shift(np.array([target[0] - head.get_left()[0], target[1] - self._baseline(head), 0]))
        self.play(FadeIn(head), run_time=0.4)
        rows = [
            (100, 150, "Congruence", 26, BOLD),
            (132, 196, "Properties of congruent figures", 20, NORMAL),
            (132, 230, "Prove of congruent triangles", 20, NORMAL),
            (100, 290, "Similarity", 26, BOLD),
            (132, 336, "Properties of similar figures", 20, NORMAL),
            (132, 370, "Prove of similar triangles", 20, NORMAL),
        ]
        for x, y, s, size, weight in rows:
            bullet = "•  " if x < 120 else "•   "
            line = self._styled(bullet + s, size, INK, SERIF, weight, ITALIC)
            target = self.P(x, y)
            line.shift(np.array([target[0] - line.get_left()[0], target[1] - self._baseline(line), 0]))
            self.play(FadeIn(line), run_time=0.28)
        self.wait(1.0)

    def practice(self, mc, short):
        a = self.chip(mc, 480, 210, 820, 56, PINK, 22, INK, SERIF, ITALIC)
        b = self.chip(short, 480, 330, 860, 56, MINT, 22, INK, SERIF, ITALIC)
        self.play(FadeIn(a), run_time=0.5)
        self.play(FadeIn(b), run_time=0.5)
        self.wait(1.2)

    def _pair(self, pts, names, *marks):
        """A small extracted triangle: vertices, (letter, offset) names, and (point, text, color) marks."""
        g = VGroup(self.poly(*pts, color=INK, width=2.0))
        for p, (letter, d) in zip(pts, names):
            g.add(self.vtx(letter, (p[0] + d[0], p[1] + d[1])))
        for (x, y), text, color in marks:
            g.add(self.say(str(text), (x, y), 12, color))
        return g

    def fig14(self):
        A, B = (800, 175), (760, 270)
        D, C = (700, 145), (660, 355)
        E, F = (910, 140), (900, 350)
        g = VGroup(
            self.blob(D, A, B, C, color=GOLD, opacity=0.3),
            self.blob(B, A, E, F, color=SKY, opacity=0.28),
            self.edge(D, A, RED, 2.4), self.edge(A, B, INK, 2.2),
            self.edge(B, C, GOLD, 2.4), self.edge(C, D, LEAF, 2.2),
            self.edge(A, E, PURPLE, 2.4), self.edge(E, F, LEAF, 2.2), self.edge(F, B, RED, 2.4),
            self.corner(A, D, B, 11, LEAF, fill=LEAF, inside=(790, 210)),
            self.corner(B, A, F, 11, RED, fill=RED, inside=(790, 240)),
        )
        for p, s, d in ((A, "A", (6, -12)), (B, "B", (-16, 4)), (C, "C", (-14, 8)),
                        (D, "D", (-12, -10)), (E, "E", (12, -10)), (F, "F", (12, 8))):
            g.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        return g

    def fig17(self):
        A, B, C = (860, 140), (740, 330), (960, 300)
        D = (850, 360)
        E = along(A, B, 0.48)
        g = VGroup(
            self.blob(A, E, D, color=GOLD, opacity=0.28),
            self.blob(A, C, D, color=SKY, opacity=0.22),
            self.line(A, B, INK, 2.2), self.line(A, C, INK, 2.2),
            self.edge(A, D, PURPLE, 2.4), self.edge(E, D, SKY, 2.2), self.edge(C, D, LEAF, 2.2),
            self.line(B, D, GOLD, 2.0),
            self.corner(A, E, D, 10, RED, fill=RED, inside=(840, 200)),
            self.corner(A, D, C, 10, RED, fill=RED, inside=(880, 200)),
        )
        for p, s, d in ((A, "A", (0, -14)), (B, "B", (-14, 8)), (C, "C", (12, 6)),
                        (D, "D", (0, 14)), (E, "E", (-16, -4))):
            g.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        return g

    def fig21(self):
        A, B, C, D = (720, 150), (920, 175), (880, 330), (680, 305)
        E, F = along(B, C, 0.5), along(C, D, 0.5)
        g = VGroup(
            self.poly(A, B, C, D, color=INK, width=2.2),
            self.line(A, E, SKY, 2.2), self.line(A, F, PURPLE, 2.2),
            self.right(E, B, A, 7, BLUE, BLUE), self.right(F, C, A, 7, BLUE, BLUE),
        )
        for p, s, d in ((A, "A", (0, -14)), (B, "B", (12, -8)), (C, "C", (12, 8)),
                        (D, "D", (-14, 8)), (E, "E", (14, 0)), (F, "F", (0, 14))):
            g.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        return g

    def fig41(self):
        A, B, C, D = (700, 155), (910, 155), (960, 310), (660, 310)
        E = along(D, C, 0.42)
        F = along(A, C, 0.48)
        g = VGroup(
            self.blob(A, B, C, F, color=SKY, opacity=0.25),
            self.blob(A, F, E, D, color=GOLD, opacity=0.22),
            self.edge(A, B, RED, 2.6), self.edge(D, C, RED, 2.6),
            self.line(B, C, INK, 2.0), self.line(D, A, INK, 2.0),
            self.line(A, C, INK, 1.8), self.line(E, F, PURPLE, 2.2),
        )
        for p, s, d in ((A, "A", (0, -14)), (B, "B", (8, -14)), (C, "C", (12, 6)),
                        (D, "D", (-14, 6)), (E, "E", (0, 14)), (F, "F", (10, -12))):
            g.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        return g

    def marked(self, A, B, C, sides, angles=()):
        """sides: 3 of (color, ticks) for AB, BC, CA. angles: (at A, at B, at C), color or 'R'."""
        g = VGroup()
        pairs = ((A, B), (B, C), (C, A))
        for (p, q), spec in zip(pairs, sides):
            color, n = spec
            g.add(self.edge(p, q, color or INK, 2.4, n))
        verts = (A, B, C)
        arms = ((B, C), (A, C), (A, B))
        for v, (p, q), col in zip(verts, arms, angles or (None, None, None)):
            if col == "R":
                g.add(self.right(v, p, q, size=8, color=BLUE, fill=BLUE))
            elif col:
                g.add(self.corner(v, p, q, r=12, color=col, fill=col, inside=along(along(A, B, 0.5), C, 0.4)))
        return g


def _shift(scene, mob, dx, dy=0):
    mob.shift(np.array([dx * scene.k, -dy * scene.k, 0]))
    return mob


# ---------------------------------------------------------------- slides


class Title(Slide):
    def construct(self):
        a = self.say("JM15 Congruence", (480, 210), 42, font=SERIF, slant=ITALIC)
        b = self.say("JM17 Similarity", (480, 268), 42, font=SERIF, slant=ITALIC)
        c = self.say("Intensive Class", (480, 360), 26, font=SERIF, slant=ITALIC)
        self.play(FadeIn(a), run_time=0.6)
        self.play(FadeIn(b), run_time=0.6)
        self.play(FadeIn(c), run_time=0.5)
        self.wait(1.2)


class Outline(Slide):
    def construct(self):
        self.contents("Course Outline")


class CongruentProperties(Slide):
    def construct(self):
        self.wipe(self.heading("Properties of congruent figures"), 0.35)
        A, B, C = (230, 130), (450, 275), (190, 325)
        D, E, F = (600, 130), (820, 275), (560, 325)
        sides = ((GOLD, 2), (LEAF, 3), (SKY, 1))
        angles = (RED, BLUE, PURPLE)
        left = self.marked(A, B, C, sides, angles)
        right = self.marked(D, E, F, sides, angles)
        names = VGroup(self.vtx("A", (214, 112)), self.vtx("B", (468, 278)), self.vtx("C", (168, 340)))
        rn = VGroup(self.vtx("D", (584, 112)), self.vtx("E", (838, 278)), self.vtx("F", (538, 340)))
        self.wipe(left, 0.55)
        self.wipe(names, 0.3)
        self.wipe(right, 0.55)
        self.wipe(rn, 0.3)
        stmt = self.math(
            r"\triangle \Rd{A}\Bl{B}\Pu{C}\cong\triangle \Rd{D}\Bl{E}\Pu{F}", 340, 390, 22,
        )
        row1 = VGroup(
            self.math(r"\Gd{AB}=\Gd{DE}", 120, 452, 18),
            self.math(r"\Lf{BC}=\Lf{EF}", 300, 452, 18),
            self.math(r"\Sk{CA}=\Sk{FD}", 470, 452, 18),
            self.note(r"\textit{(corr. sides }\cong\triangle\textit{s)}", 760, 452, 230, 32),
        )
        row2 = VGroup(
            self.math(r"\Rd{\angle A}=\Rd{\angle D}", 120, 500, 18),
            self.math(r"\Bl{\angle B}=\Bl{\angle E}", 300, 500, 18),
            self.math(r"\Pu{\angle C}=\Pu{\angle F}", 470, 500, 18),
            self.note(r"\textit{(corr. }\angle\textit{s, }\cong\triangle\textit{s)}", 760, 500, 230, 32),
        )
        self.wipe(stmt, 0.4)
        self.wipe(row1, 0.45)
        self.wipe(row2, 0.45)
        self.wait(0.9)


class CongruentTests(Slide):
    def construct(self):
        self.wipe(self._styled_heading("Prove of congruent triangles"), 0.35)
        self.wipe(self.chip("5 important rules", 480, 78, 250, 34, PEACH, 16, font=SERIF, slant=ITALIC), 0.35)
        specs = [
            (40, 118, "Side, side, side (SSS)", ((GOLD, 2), (LEAF, 3), (SKY, 1)), (None, None, None)),
            (360, 118, "Side, angle, side (SAS)", ((GOLD, 2), (None, 0), (SKY, 1)), (RED, None, None)),
            (680, 118, "Angle, side, angle (ASA)", ((None, 0), (LEAF, 2), (None, 0)), (None, RED, PURPLE)),
            (150, 318, "Angle, angle, side (AAS)", ((None, 0), (LEAF, 2), (None, 0)), (RED, None, PURPLE)),
            (520, 318, "Right angle, hypotenuse, side (RHS)", ((SKY, 1), (None, 0), (GOLD, 2)), (None, "R", None)),
        ]
        for x, y, caption, sides, angles in specs:
            A, B, C = (x + 16, y + 4), (x + 4, y + 78), (x + 112, y + 78)
            one = self.marked(A, B, C, sides, angles)
            two = one.copy()
            _shift(self, two, 128)
            cap = self.chip(caption, x + 128, y + 112, min(300, 16 + 9 * len(caption)), 32, CHIP, 14, font=SERIF, slant=ITALIC)
            self.wipe(VGroup(one, two, cap), 0.5)
        self.wait(1.0)

    def _styled_heading(self, s):
        t = self._styled(s, 32, INK, SERIF, slant=ITALIC)
        target = self.P(48, 36)
        t.shift(np.array([target[0] - t.get_left()[0], target[1] - self._baseline(t), 0]))
        return t


class MC4(Slide):
    def construct(self):
        cx, cy, R = 760, 210, 88
        names = "ABCDE"
        V = []
        for i in range(5):
            a = -np.pi / 2 + i * 2 * np.pi / 5
            V.append((cx + R * np.cos(a), cy + R * np.sin(a)))
        A, B, C, D, E = V
        F = meet(A, C, B, E)
        fig = VGroup()
        for i in range(5):
            fig.add(self.edge(V[i], V[(i + 1) % 5], INK, 2.2, 1))
        fig.add(self.line(A, C, BLUE, 1.8), self.line(B, E, PURPLE, 1.8))
        fig.add(self.corner(B, A, C, r=16, color=RED, fill=RED, inside=(cx, cy)))
        for p, ch in zip(V, names):
            fig.add(self.vtx(ch, outward(p, (cx, cy), 16)))
        fig.add(self.vtx("F", (F[0] + 10, F[1] - 12)))
        fig.add(self.say("108°", outward(B, (cx, cy), 36), 13, RED))
        self.lecture(
            "MC Question 4",
            [
                ("m", r"\text{ABCDE is a regular pentagon. }AC\text{ and }BE\text{ meet at }F."),
                ("m", r"\text{Which of I, II and III are true?}"),
            ],
            [
                ("m", r"\text{Interior angle}=180^{\circ}\times(5-2)\div 5"),
                ("m", r"=108^{\circ}"),
                ("m", r"\Gd{AB}=\Sk{AE}=\Lf{BC}", "given"),
                ("m", r"\therefore\triangle ABC\cong\triangle EAB", "SAS"),
                ("m", r"\An{\text{I is true}}"),
                ("m", r"\angle ABE=(180^{\circ}-108^{\circ})\div 2=36^{\circ}"),
                ("m", r"\angle CBE=108^{\circ}-36^{\circ}=72^{\circ}"),
                ("m", r"\angle CBE+\angle BCD=72^{\circ}+108^{\circ}=180^{\circ}"),
                ("m", r"\therefore BE\para CD", "int. angles supp."),
                ("m", r"\An{\text{II is true}}"),
                ("m", r"\angle BFC=180^{\circ}-36^{\circ}-72^{\circ}=72^{\circ}"),
                ("m", r"\therefore BC=FC"),
                ("m", r"\An{\text{III is true. Answer: D}}"),
            ],
            fig,
        )


class MC10(Slide):
    def construct(self):
        A, B, C, D, E = (620, 250), (690, 250), (760, 250), (830, 250), (900, 250)
        F, G = (690, 340), (830, 160)
        fig = VGroup(
            self.line(A, E, INK, 2.2), self.line(F, G, INK, 2.2),
            self.line(B, F, SKY, 2.4), self.line(D, G, SKY, 2.4),
            self.right(B, A, F, 8, BLUE, BLUE), self.right(D, E, G, 8, BLUE, BLUE),
            self.ticks(B, C, 1, RED, size=5), self.ticks(C, D, 1, RED, size=5),
            self.ticks(A, B, 2, GOLD, size=5), self.ticks(D, E, 2, GOLD, size=5),
            self.blob(A, B, F, color=LEAF), self.blob(E, D, G, color=GOLD),
            self.blob(B, C, F, color=RED, opacity=0.18), self.blob(D, C, G, color=RED, opacity=0.18),
        )
        for p, s, d in ((A, "A", (-12, 14)), (B, "B", (0, -16)), (C, "C", (0, 16)),
                        (D, "D", (0, -16)), (E, "E", (12, 14)), (F, "F", (-14, 8)), (G, "G", (14, -8))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        self.lecture(
            "MC Question 10",
            [
                ("m", r"\text{ABCDE and FCG are straight, }\angle FBC=\angle GDC=90^{\circ},"),
                ("m", r"BC=DC\text{ and }AB=ED.\ \text{How many congruent pairs?}"),
            ],
            [
                ("m", r"\triangle BCF\cong\triangle DCG", "ASA"),
                ("m", r"\therefore CF=CG"),
                ("m", r"\triangle ACF\cong\triangle GCE", "SAS"),
                ("m", r"\therefore AF=EG"),
                ("m", r"\triangle ABF\cong\triangle EDG", "RHS"),
                ("m", r"\An{\text{3 pairs. Answer: D}}"),
            ],
            fig,
        )


class MC13(Slide):
    def construct(self):
        A, B, C, D = (760, 160), (660, 330), (760, 330), (910, 330)
        E = along(A, C, 0.42)
        fig = VGroup(
            self.blob(A, B, C, color=SKY), self.blob(D, E, C, color=LEAF),
            self.line(A, B, INK, 2.2), self.line(B, D, RED, 2.6), self.line(A, D, INK, 2.2),
            self.line(A, C, SKY, 2.0),
            self.say("4 cm", (776, along(A, E, 0.5)[1]), 13, LEAF),
            self.say("x", (710, 318), 14, PURPLE),
            self.say("28 - x", (835, 318), 14, RED),
            self.say("28 cm", (785, 352), 13, MUTED),
        )
        for p, s, d in ((A, "A", (0, -14)), (B, "B", (-14, 8)), (C, "C", (0, 16)),
                        (D, "D", (14, 8)), (E, "E", (14, 0))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        self.lecture(
            "MC Question 13",
            [
                ("m", r"\text{AEC and BCD are straight. }\triangle ABC\cong\triangle DEC."),
                ("m", r"AE=4\text{ cm},\ BD=28\text{ cm. Find }CD."),
            ],
            [
                ("m", r"\triangle ABC\cong\triangle DEC", "given"),
                ("m", r"\therefore BC=EC=x", "corr. sides"),
                ("m", r"\Pu{x}+\Rd{CD}=\Gd{BD}"),
                ("m", r"x+CD=28"),
                ("m", r"CD=28-x"),
                ("m", r"CD=AC=AE+EC", "corr. sides"),
                ("m", r"28-x=4+x"),
                ("m", r"x=12"),
                ("m", r"\An{CD=16\text{ cm. Answer: B}}"),
            ],
            fig,
        )


class SQ14a(Slide):
    def construct(self):
        rays = VGroup(
            self.line((680, 430), (800, 400), RED, 2.2),
            self.line((740, 400), (740, 510), LEAF, 2.2),
            self.line((860, 390), (980, 450), PURPLE, 2.2),
            self.line((900, 390), (900, 510), RED, 2.2),
            self.vtx("D", (668, 418)), self.vtx("A", (748, 388)), self.vtx("E", (808, 392)),
            self.vtx("C", (850, 508)), self.vtx("B", (888, 378)), self.vtx("F", (990, 448)),
        )
        self.lecture(
            "Short Question 14",
            [
                ("m", r"ABCD\cong BAEF.", "given"),
                ("m", r"\text{(a) Prove }\triangle ADE\cong\triangle BFC."),
            ],
            [
                ("m", r"\Rd{AD}=\Bl{BF}", "corr. sides"),
                ("m", r"\Pu{AE}=\Gd{BC}", "corr. sides"),
                ("m", r"\Lf{\angle BAD}=\Rd{\angle ABF}=90^{\circ}", "corr. angles"),
                ("drop", rays),
                ("m", r"\Rd{\angle BAE}=\Bl{\angle ABC}", "corr. angles"),
                ("m", r"\angle DAE+\Lf{\angle BAD}+\Rd{\angle BAE}=360^{\circ}", "angles at a point"),
                ("m", r"\angle CBF+\Rd{\angle ABF}+\Bl{\angle ABC}=360^{\circ}", "angles at a point"),
                ("m", r"\therefore\Sk{\angle DAE}=\Pu{\angle CBF}"),
                ("m", r"\therefore\triangle \Rd{A}\Bl{D}\Pu{E}\cong\triangle \Rd{B}\Bl{F}\Pu{C}", "SAS"),
            ],
            self.fig14(),
        )


class SQ14b(Slide):
    def construct(self):
        pair = VGroup(
            self.edge((660, 430), (760, 500), LEAF, 2.4),
            self.edge((700, 430), (820, 510), RED, 2.4),
            self.line((660, 430), (700, 430), SKY, 2),
            self.line((760, 500), (820, 510), SKY, 2),
            self.vtx("C", (648, 442)), self.vtx("D", (748, 512)),
            self.vtx("E", (832, 500)), self.vtx("F", (688, 418)),
        )
        self.lecture(
            "Short Question 14",
            [
                ("m", r"\text{(b) Someone claims }CD\para FE."),
                ("m", r"\text{Do you agree?}"),
            ],
            [
                ("m", r"ABCD\cong BAEF", "given"),
                ("m", r"\therefore CD=EF", "corr. sides"),
                ("m", r"\triangle ADE\cong\triangle BFC", "proved"),
                ("m", r"\therefore DE=CF", "corr. sides"),
                ("m", r"CE=CE", "common side"),
                ("drop", pair),
                ("m", r"\therefore\triangle CDE\cong\triangle EFC", "SSS"),
                ("m", r"\therefore\angle DCE=\angle FEC", "corr. angles"),
                ("m", r"\An{CD\para FE}", "alt. angles equal"),
            ],
            self.fig14(),
        )


class SQ15a(Slide):
    def construct(self):
        P, R, T = (800, 155), (680, 320), (920, 320)
        Q, U = along(P, R, 0.45), along(P, T, 0.45)
        S = meet(Q, T, R, U)
        fig = VGroup(
            self.blob(P, R, U, color=SKY, opacity=0.2),
            self.blob(P, T, Q, color=GOLD, opacity=0.2),
            self.line(P, R, INK, 2.2), self.line(P, T, INK, 2.2),
            self.line(R, T, INK, 2.0), self.line(Q, T, SKY, 2.0), self.line(R, U, LEAF, 2.0),
            self.right(P, R, T, 8, PURPLE, PURPLE),
            self.ticks(Q, S, 1, BLUE, size=5), self.ticks(U, S, 1, BLUE, size=5),
            self.ticks(R, S, 1, LEAF, size=5), self.ticks(T, S, 1, LEAF, size=5),
        )
        for p, s, d in ((P, "P", (0, -14)), (R, "R", (-14, 10)), (T, "T", (14, 10)),
                        (Q, "Q", (-16, -4)), (U, "U", (16, -4)), (S, "S", (0, 14))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        self.lecture(
            "Short Question 15",
            [
                ("m", r"\text{PQR, PUT, QST and RSU are straight.}"),
                ("m", r"QS=US,\ RS=TS,\ \angle RPT=90^{\circ},\ \angle QRS=\angle UTS."),
                ("m", r"\text{(a) Prove }\triangle PRU\cong\triangle PTQ."),
            ],
            [
                ("m", r"\angle RPT=\angle RPU=\angle TPQ=90^{\circ}", "common angle"),
                ("m", r"\Rd{\angle QRS}=\Bl{\angle UTS}", "given"),
                ("m", r"\Sk{QS}=\Pu{US}", "given"),
                ("m", r"\Lf{RS}=\Gd{TS}", "given"),
                ("m", r"RU=RS+QS,\quad TQ=TS+US"),
                ("m", r"\therefore RU=TQ"),
                ("m", r"\An{\triangle PRU\cong\triangle PTQ}", "AAS"),
            ],
            fig,
        )


class SQ15b(Slide):
    def construct(self):
        P, R, T = (820, 150), (700, 330), (940, 330)
        U = along(P, T, 0.42)
        S = along(R, T, 0.55)
        fig = VGroup(
            self.blob(P, R, U, color=SKY, opacity=0.25),
            self.blob(P, T, R, color=GOLD, opacity=0.12),
            self.line(P, R, INK, 2.2), self.line(P, T, INK, 2.2), self.line(R, T, INK, 2.0),
            self.line(R, U, LEAF, 2.0),
            self.right(P, R, T, 8, PURPLE, PURPLE),
            self.say("6", (along(P, U, 0.5)[0] + 12, along(P, U, 0.5)[1]), 13, RED),
            self.say("4", (along(R, S, 0.5)[0], along(R, S, 0.5)[1] + 14), 13, LEAF),
        )
        for p, s, d in ((P, "P", (0, -14)), (R, "R", (-14, 8)), (T, "T", (12, 8)),
                        (U, "U", (14, -6)), (S, "S", (0, 14))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        small = VGroup(
            self._pair(((660, 430), (620, 520), (760, 500)),
                       (("P", (0, -12)), ("R", (-12, 6)), ("U", (8, 6))),
                       ((700, 500), "6", RED), ((680, 470), "4", LEAF)),
            self._pair(((820, 420), (800, 520), (940, 490)),
                       (("P", (0, -12)), ("Q", (-14, 6)), ("T", (10, 4))),
                       ((860, 460), "6", RED), ((880, 500), "4", LEAF)),
        )
        self.lecture(
            "Short Question 15",
            [
                ("m", r"\text{(b) }PU=6\text{ cm and }UT=4\text{ cm.}"),
                ("m", r"\text{Find the area of }\triangle PRU."),
            ],
            [
                ("m", r"PU=6,\quad UT=4", "given"),
                ("m", r"PR=PT", "corr. sides"),
                ("m", r"PR=PU+UT=6+4=10"),
                ("drop", small),
                ("m", r"\text{Area of }\triangle PRU=\dfrac{1}{2}\times PR\times PU"),
                ("m", r"=\dfrac{1}{2}\times(6+4)\times 6"),
                ("m", r"\An{=30\text{ cm}^{2}}"),
            ],
            fig,
        )


class SQ17(Slide):
    def construct(self):
        bits = VGroup(
            self._pair(((660, 420), (620, 520), (740, 510)),
                       (("A", (0, -12)), ("E", (-12, 6)), ("D", (8, 6)))),
            self._pair(((800, 420), (770, 520), (900, 500)),
                       (("A", (0, -12)), ("C", (10, 4)), ("D", (-8, 8)))),
        )
        self.lecture(
            "Short Question 17",
            [
                ("m", r"\text{(a) }AE=AC,\ \angle DAE=\angle DAC,\ DB=DC."),
                ("m", r"\text{(b) Show }\angle ABD\text{ and }\angle ACD\text{ are supplementary.}"),
            ],
            [
                ("m", r"AE=AC", "given"),
                ("m", r"\angle DAE=\angle DAC", "given"),
                ("m", r"DA=DA", "common side"),
                ("drop", bits),
                ("m", r"\An{\triangle AED\cong\triangle ACD}", "SAS"),
                ("m", r"\therefore DE=DC", "corr. sides"),
                ("m", r"DB=DC", "given"),
                ("m", r"\therefore\triangle BED\text{ is isosceles}"),
                ("m", r"\angle EBD=\angle BED", "base angles"),
                ("m", r"\angle BED+\angle AED=180^{\circ}", "adj. angles on st. line"),
                ("m", r"\An{\angle ABD+\angle ACD=180^{\circ}}"),
            ],
            self.fig17(),
        )


class MC21(Slide):
    def construct(self):
        self.lecture(
            "MC Question 21",
            [
                ("m", r"\text{ABCD is a parallelogram. }E\text{ mid-point of }BC,\ BC\perp AE."),
                ("m", r"F\text{ mid-point of }CD,\ AF\perp CD."),
                ("m", r"\angle BAE=\angle FAD\text{ and }AE=AF."),
            ],
            [
                ("m", r"\text{I. }\triangle ABE\cong\triangle ADF"),
                ("m", r"\text{II. }\triangle AEC\cong\triangle AFC"),
                ("m", r"\text{III. }BC=CD"),
                ("t", "A. I and II only          B. I and III only", MUTED),
            ],
            self.fig21(),
        )


class PracticeCongruence(Slide):
    def construct(self):
        self.practice(
            "Please finish MC question 5, 9, 14, 16, 18, 20",
            "Please finish short question 4, 5, 10, 13, 16, 21",
        )


class SimilarProperties(Slide):
    def construct(self):
        self.wipe(self.heading("Properties of similar figures"), 0.35)
        A, B, C = (180, 70), (70, 210), (290, 210)
        P, Q, R = (480, 100), (400, 210), (560, 210)
        top = VGroup(
            self.poly(A, B, C, color=INK, width=2.2),
            self.poly(P, Q, R, color=INK, width=2.2),
            self.corner(A, B, C, 14, BLUE, n=1, inside=(180, 160)),
            self.corner(P, Q, R, 12, BLUE, n=1, inside=(480, 170)),
            self.corner(B, C, A, 12, RED, n=2, inside=(180, 160)),
            self.corner(Q, R, P, 10, RED, n=2, inside=(480, 170)),
            self.corner(C, A, B, 16, PURPLE, n=3, inside=(180, 160)),
            self.corner(R, P, Q, 14, PURPLE, n=3, inside=(480, 170)),
            self.vtx("A", (180, 52)), self.vtx("B", (52, 226)), self.vtx("C", (308, 226)),
            self.vtx("P", (480, 82)), self.vtx("Q", (382, 226)), self.vtx("R", (578, 226)),
        )
        eqs = VGroup(
            self.math(r"\angle A\Gd{B}C=\angle P\Gd{Q}R", 640, 96, 16),
            self.math(r"\angle A\Pu{C}B=\angle P\Pu{R}Q", 640, 132, 16),
            self.math(r"\angle \Bl{B}\Rd{A}\Lf{C}=\angle \Bl{Q}\Rd{P}\Lf{R}", 640, 168, 16),
            self.note(r"\textit{(corr. }\angle\textit{s, }\sim\triangle\textit{s)}", 780, 210, 230, 32),
        )
        C2, B2, A2 = (70, 470), (210, 470), (115, 370)
        F, E, D = (300, 500), (620, 500), (400, 300)
        low = VGroup(
            self.blob(A2, B2, C2, color=GOLD, opacity=0.45),
            self.blob(D, E, F, color=BLUE, opacity=0.28),
            self.poly(A2, B2, C2, color=INK, width=2.2),
            self.poly(D, E, F, color=INK, width=2.2),
            self.say("b", (78, 410), 14, LEAF), self.say("a", (175, 410), 14, RED),
            self.say("c", (140, 488), 14, PURPLE),
            self.say("2b", (330, 390), 14, LEAF), self.say("2a", (530, 390), 14, RED),
            self.say("2c", (460, 518), 14, PURPLE),
            self.vtx("A", (115, 354)), self.vtx("B", (224, 470)), self.vtx("C", (52, 470)),
            self.vtx("D", (400, 282)), self.vtx("E", (638, 500)), self.vtx("F", (282, 500)),
        )
        ratio = VGroup(
            self.math(r"\dfrac{\Rd{AB}}{\Gd{DE}}=\dfrac{\Bl{BC}}{\Pu{EF}}=\dfrac{\Lf{CA}}{\Gd{FD}}", 640, 392, 14),
            self.math(r"\dfrac{\Rd{a}}{\Rd{2a}}=\dfrac{\Pu{c}}{\Pu{2c}}=\dfrac{\Lf{b}}{\Lf{2b}}=\dfrac{1}{2}", 640, 458, 14),
            self.note(r"\textit{(corr. sides, }\sim\triangle\textit{s)}", 820, 516, 240, 32),
        )
        self.wipe(top, 0.55)
        self.wipe(eqs, 0.45)
        self.wipe(self.math(r"\triangle \Rd{A}\Bl{B}\Pu{C}\sim\triangle \Rd{P}\Bl{Q}\Pu{R}", 200, 248, 16), 0.35)
        self.wipe(low, 0.55)
        self.wipe(self.math(r"\triangle \Rd{A}\Bl{B}\Pu{C}\sim\triangle \Rd{D}\Bl{E}\Pu{F}", 160, 528, 16), 0.35)
        self.wipe(ratio, 0.5)
        self.wait(1.0)


class SimilarTests(Slide):
    def construct(self):
        self.wipe(self.heading("Prove of similar triangles"), 0.35)
        columns = [
            (40, [r"\Rd{\angle A}=\Rd{\angle E}", r"\Bl{\angle B}=\Bl{\angle F}", r"\Lf{\angle C}=\Lf{\angle G}"],
             r"\textit{(AAA)}", False),
            (340, [r"\dfrac{\Rd{AB}}{\Gd{EF}}=\dfrac{\Bl{BC}}{\Pu{FG}}=\dfrac{\Lf{CA}}{\Gd{GE}}"],
             r"\textit{(3 sides prop.)}", False),
            (640, [r"\dfrac{\Rd{AB}}{\Gd{EF}}=\dfrac{\Lf{CA}}{\Gd{GE}}", r"\Rd{\angle A}=\Rd{\angle E}"],
             r"\textit{(ratio of 2 sides, inc. }\angle\textit{s)}", True),
        ]
        colors = (RED, BLUE, LEAF)
        for x, lines, tag, flipped in columns:
            A, B, C = (x + 70, 110), (x + 16, 210), (x + 140, 210)
            if flipped:
                E, F, G = (x + 200, 200), (x + 250, 120), (x + 280, 210)
            else:
                E, F, G = (x + 230, 150), (x + 175, 115), (x + 270, 115)
            fig = VGroup(
                self.edge(A, B, colors[0], 2.4), self.edge(B, C, colors[1], 2.4), self.edge(C, A, colors[2], 2.4),
                self.edge(E, F, colors[0], 2.4), self.edge(F, G, colors[1], 2.4), self.edge(G, E, colors[2], 2.4),
                self.vtx("A", (A[0], A[1] - 14)), self.vtx("B", (B[0] - 12, B[1] + 12)), self.vtx("C", (C[0] + 12, C[1] + 12)),
                self.vtx("E", (E[0], E[1] - 14)), self.vtx("F", (F[0] - 12, F[1] + 12)), self.vtx("G", (G[0] + 12, G[1] + 8)),
            )
            if "AAA" in tag:
                fig.add(self.corner(A, B, C, 11, RED, fill=RED, inside=(x + 80, 170)))
                fig.add(self.corner(E, F, G, 9, RED, fill=RED, inside=(x + 220, 140)))
            block = [fig]
            y = 300
            for line in lines:
                block.append(self.math(line, x, y, 14))
                y += 52
            block.append(self.note(tag, x + 130, 470, 230, 32))
            self.wipe(VGroup(*block), 0.55)
        self.wait(1.0)


class MC25(Slide):
    def construct(self):
        A, D, E = (800, 150), (680, 360), (940, 360)
        B, C = along(A, D, 16 / 24), along(A, E, 0.42)
        fig = VGroup(
            self.blob(A, B, C, color=PURPLE, opacity=0.25),
            self.blob(B, C, E, D, color=SKY, opacity=0.25),
            self.line(A, D, INK, 2.2), self.line(A, E, INK, 2.2), self.line(B, C, INK, 2.2), self.line(D, E, INK, 2.0),
            self.say("16", (735, 200), 13, GOLD), self.say("15", (850, 195), 13, RED),
            self.say("8", (680, 330), 13, BLUE), self.say("x", (890, 330), 13, LEAF),
        )
        for p, s in ((A, "A"), (B, "B"), (C, "C"), (D, "D"), (E, "E")):
            fig.add(self.vtx(s, (p[0] + (0 if s == "A" else (-12 if s in "BD" else 12)), p[1] + (-14 if s == "A" else 12))))
        one = self._pair(
            ((700, 450), (650, 530), (770, 520)),
            (("A", (0, -12)), ("B", (-12, 6)), ("C", (10, 6))),
            ((665, 478), "16", GOLD), ((740, 472), "15", RED),
        )
        two = self._pair(
            ((860, 440), (820, 530), (940, 500)),
            (("A", (0, -12)), ("D", (-14, 6)), ("E", (10, 4))),
            ((830, 475), "16+8", PURPLE), ((905, 460), "15+x", LEAF),
        )
        self.lecture(
            "MC Question 25",
            [
                ("m", r"\text{ABD and ACE are straight. I. }\triangle ABC\sim\triangle AED\quad\text{II. }x=7.5"),
            ],
            [
                ("m", r"\Rd{\angle ABC}=\Bl{\angle AED}", "given"),
                ("m", r"\Gd{\angle BAC}=\Pu{\angle EAD}", "common angle"),
                ("m", r"\therefore\triangle ABC\sim\triangle AED", "AA"),
                ("drop", one),
                ("drop", two),
                ("m", r"\dfrac{\Gd{AB}}{\Lf{AE}}=\dfrac{\Rd{AC}}{\Pu{AD}}", "corr. sides"),
                ("m", r"\dfrac{\Gd{16}}{\Lf{15+x}}=\dfrac{\Rd{15}}{\Pu{16+8}}"),
                ("m", r"16\times 24=15(15+x)"),
                ("m", r"384=225+15x"),
                ("m", r"15x=159"),
                ("m", r"\An{x=10.6}"),
            ],
            fig,
            side=[
                ("t", "A. I only", ANS),
                ("t", "B. II only", MUTED),
                ("t", "C. I and II", MUTED),
                ("t", "D. None", MUTED),
            ],
            x=200,
            size=14,
        )


class SQ29a(Slide):
    def construct(self):
        # AB ∥ CD ∥ EF, with B, D, F on one line and A, C, F and E, C, B straight.
        A, B, C = (660, 160), (600, 340), (801, 276)
        D, E, F = (780, 340), (913, 240), (880, 340)
        fig = VGroup(
            self.edge(A, B, GOLD, 2.6), self.edge(C, D, SKY, 2.6), self.edge(E, F, PURPLE, 2.6),
            self.line(A, F, INK, 1.8), self.line(E, B, INK, 1.8), self.line(B, F, INK, 1.5),
            self.say("3 cm", (600, 240), 12, GOLD),
            self.say("2 cm", (940, 270), 12, PURPLE),
        )
        for p, s, d in ((A, "A", (0, -14)), (B, "B", (-14, 8)), (C, "C", (8, -12)),
                        (D, "D", (0, 14)), (E, "E", (12, -10)), (F, "F", (12, 8))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        self.lecture(
            "Short Question 29",
            [
                ("m", r"\text{BDF is straight. }AF\text{ and }EB\text{ meet at }C."),
                ("m", r"AB\para CD\para EF.\quad\text{(a) All similar triangles.}"),
            ],
            [
                ("m", r"\An{\triangle ABF\sim\triangle CDF}", "AA"),
                ("m", r"\An{\triangle ABC\sim\triangle FEC}", "AA"),
                ("m", r"\An{\triangle BCD\sim\triangle BEF}", "AA"),
            ],
            fig,
        )


class SQ29b(Slide):
    def construct(self):
        A, B, C = (820, 145), (760, 300), (910, 240)
        D, E, F = (890, 300), (980, 200), (960, 300)
        fig = VGroup(
            self.edge(A, B, GOLD, 2.4), self.edge(C, D, SKY, 2.4), self.edge(E, F, PURPLE, 2.4),
            self.line(A, F, INK, 1.6), self.line(E, B, INK, 1.6), self.line(B, F, INK, 1.4),
            self.say("3", (770, 210), 12, GOLD), self.say("2", (990, 230), 12, PURPLE),
        )
        for p, s, d in ((A, "A", (0, -12)), (B, "B", (-14, 6)), (C, "C", (8, -10)),
                        (D, "D", (0, 12)), (E, "E", (12, -8)), (F, "F", (12, 6))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        strips = VGroup(
            self.line((660, 450), (700, 520), RED, 2.2),
            self.line((700, 520), (860, 520), GOLD, 2.2),
            self.line((780, 470), (860, 470), PURPLE, 2.2),
            self.say("3", (680, 480), 12, GOLD), self.say("x", (820, 455), 12, RED),
            self.say("2", (900, 490), 12, PURPLE),
        )
        self.lecture(
            "Short Question 29",
            [
                ("m", r"AB=3\text{ cm},\ EF=2\text{ cm.}\quad\text{(b) Find }CD."),
            ],
            [
                ("m", r"\dfrac{\Pu{DF}}{\Gd{BF}}=\dfrac{\Rd{CD}}{\Gd{AB}}=\dfrac{x}{3}", "corr. sides"),
                ("m", r"\dfrac{\Lf{BD}}{\Gd{BF}}=\dfrac{\Rd{CD}}{\Pu{EF}}=\dfrac{x}{2}", "corr. sides"),
                ("drop", strips),
                ("m", r"\Gd{BF}=\Lf{BD}+\Pu{DF}"),
                ("m", r"\dfrac{BF}{BF}=\dfrac{BD}{BF}+\dfrac{DF}{BF}"),
                ("m", r"1=\dfrac{x}{2}+\dfrac{x}{3}"),
                ("m", r"6=3x+2x"),
                ("m", r"6=5x"),
                ("m", r"\An{x=1.2\text{ cm}}"),
            ],
            fig,
        )


class SQ35a(Slide):
    def construct(self):
        A, B, C = (650, 330), (910, 330), (840, 160)
        D, E = along(A, B, 0.38), along(A, C, 0.42)
        fig = VGroup(
            self.blob(A, D, E, color=PURPLE, opacity=0.3),
            self.blob(A, B, C, color=SKY, opacity=0.15),
            self.line(A, B, INK, 2.2), self.line(A, C, INK, 2.2), self.line(B, C, INK, 2.2),
            self.line(D, E, RED, 2.2),
            self.say("5", along(A, E, 0.5), 13),  # replaced below if AE is not 5; label the given 4 and 8
        )
        fig.remove(fig[-1])
        fig.add(self.say("4", (along(D, E, 0.5)[0], along(D, E, 0.5)[1] - 14), 13, PURPLE))
        fig.add(self.say("8", (along(B, C, 0.5)[0] + 12, along(B, C, 0.5)[1]), 13, LEAF))
        for p, s, d in ((A, "A", (-14, 6)), (B, "B", (12, 8)), (C, "C", (10, -12)),
                        (D, "D", (0, 14)), (E, "E", (-16, -4))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        self.lecture(
            "Short Question 35",
            [
                ("m", r"D,E\text{ on }AB,AC\text{ and }\triangle EAD\sim\triangle BAC."),
                ("m", r"\text{(a) Is }\angle CED+\angle CBD=180^{\circ}?"),
            ],
            [
                ("m", r"\triangle EAD\sim\triangle BAC", "given"),
                ("m", r"\Lf{\angle AED}=\Bl{\angle ABC}", "corr. angles"),
                ("m", r"\angle AED+\Pu{\angle CED}=180^{\circ}", "adj. angles on st. line"),
                ("m", r"\Bl{\angle CBD}+\Pu{\angle CED}=180^{\circ}"),
                ("m", r"\An{\text{Yes.}}"),
            ],
            fig,
        )


class SQ35b(Slide):
    def construct(self):
        A, B, C = (700, 320), (940, 320), (880, 155)
        D, E = along(A, B, 0.4), along(A, C, 0.45)
        fig = VGroup(
            self.blob(A, D, E, color=PURPLE, opacity=0.3),
            self.blob(A, B, C, color=SKY, opacity=0.15),
            self.line(A, B, INK, 2.2), self.line(A, C, INK, 2.2), self.line(B, C, INK, 2.2),
            self.line(D, E, RED, 2.2),
            self.say("x", (along(A, C, 0.25)[0] - 16, along(A, C, 0.25)[1]), 13, RED),
            self.say("5", (along(E, C, 0.5)[0] + 12, along(E, C, 0.5)[1]), 12, MUTED),
            self.say("4", (along(D, E, 0.5)[0], along(D, E, 0.5)[1] - 14), 13, PURPLE),
            self.say("8", (along(B, C, 0.5)[0] + 12, along(B, C, 0.5)[1]), 13, LEAF),
            self.say("y", (along(D, B, 0.5)[0], along(D, B, 0.5)[1] + 14), 13, GOLD),
        )
        for p, s, d in ((A, "A", (-14, 4)), (B, "B", (12, 6)), (C, "C", (8, -12)),
                        (D, "D", (0, 14)), (E, "E", (-16, -4))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        bits = VGroup(
            self._pair(((660, 450), (640, 530), (760, 510)),
                       (("A", (0, -12)), ("D", (0, 8)), ("E", (8, -8))),
                       ((700, 500), "x/2", PURPLE), ((710, 470), "4", RED)),
        )
        self.lecture(
            "Short Question 35",
            [
                ("m", r"\text{(b) }CA=x\text{ cm},\ BD=y\text{ cm. Find }3x-2y."),
            ],
            [
                ("m", r"\dfrac{\Rd{AC}}{\Pu{AD}}=\dfrac{\Lf{BC}}{\Pu{DE}}", "corr. sides"),
                ("m", r"\dfrac{x}{AD}=\dfrac{8}{4}"),
                ("m", r"AD=\dfrac{x}{2}"),
                ("drop", bits),
                ("m", r"\dfrac{x-5}{AB}=\dfrac{4}{8}", "corr. sides"),
                ("m", r"AB=2(x-5)=2x-10"),
                ("m", r"\dfrac{x}{2}+y=2x-10"),
                ("m", r"y=\dfrac{3x}{2}-10"),
                ("m", r"3x-2y=3x-2\left(\dfrac{3x}{2}-10\right)"),
                ("m", r"\An{=20}"),
            ],
            fig,
        )


class SQ41a(Slide):
    def construct(self):
        self.lecture(
            "Short Question 41",
            [
                ("m", r"\text{Trapezium }ABCD,\ AB\para DC."),
                ("m", r"ABCD\sim EFAD.\quad\text{(a) Prove }\triangle CEF\sim\triangle CDA."),
            ],
            [
                ("m", r"ABCD\sim EFAD", "given"),
                ("m", r"AB\para DC", "given"),
                ("drop", VGroup(
                    self.edge((660, 430), (760, 430), RED, 2.2),
                    self.edge((640, 510), (780, 510), RED, 2.2),
                    self.line((660, 430), (640, 510), INK, 1.6),
                    self.line((760, 430), (780, 510), INK, 1.6),
                    self.vtx("A", (660, 416)), self.vtx("B", (770, 416)),
                    self.vtx("D", (628, 522)), self.vtx("C", (790, 522)),
                )),
                ("m", r"\therefore AD\para EF"),
                ("m", r"\angle ECF=\angle DCA", "common angle"),
                ("m", r"\angle ADC=\angle FEC,\ \angle DAC=\angle EFC", "corr. angles"),
                ("m", r"\An{\triangle CEF\sim\triangle CDA}", "AAA"),
            ],
            self.fig41(),
        )


class SQ41b(Slide):
    def construct(self):
        self.lecture(
            "Short Question 41",
            [
                ("m", r"\angle AFE=2x-10^{\circ},\ \angle ABC=x+55^{\circ}."),
                ("m", r"\text{(b) Find }x\text{ and }y."),
            ],
            [
                ("m", r"ABCD\sim EFAD", "given"),
                ("m", r"\therefore\Gd{\angle AFE}=\Gd{\angle CBA}", "corr. angles"),
                ("m", r"2x-10^{\circ}=x+55^{\circ}"),
                ("m", r"\An{x=65^{\circ}}"),
                ("m", r"\Rd{\angle CEF}+\Bl{\angle DEF}=180^{\circ}", "adj. angles"),
                ("m", r"\angle CEF+110^{\circ}=180^{\circ}"),
                ("m", r"\Rd{\angle CEF}=70^{\circ}"),
                ("m", r"\Rd{\angle CEF}+\Lf{\angle ECF}=\Gd{\angle AFE}", "ext. angle"),
                ("m", r"70^{\circ}+y=2(65^{\circ})-10^{\circ}"),
                ("m", r"\An{y=50^{\circ}}"),
            ],
            self.fig41(),
        )


class SQ41c(Slide):
    def construct(self):
        self.lecture(
            "Short Question 41",
            [
                ("m", r"\text{(c) }DE=12\text{ cm},\ AD=18\text{ cm. Find }EF."),
            ],
            [
                ("m", r"ABCD\sim EFAD", "given"),
                ("m", r"\dfrac{\Lf{DE}}{\Rd{AD}}=\dfrac{\Rd{AD}}{\Gd{DC}}"),
                ("m", r"\dfrac{12}{18}=\dfrac{18}{DC}"),
                ("m", r"\An{DC=27\text{ cm}}"),
                ("m", r"CE=DC-DE=27-12=15"),
                ("m", r"\dfrac{\Sk{EF}}{\Rd{AD}}=\dfrac{\Pu{CE}}{\Gd{CD}}", "corr. sides"),
                ("m", r"\dfrac{EF}{18}=\dfrac{15}{27}"),
                ("m", r"\An{EF=10\text{ cm}}"),
            ],
            self.fig41(),
        )


class MC45(Slide):
    def construct(self):
        side = 170
        A = (800, 145)
        B = (A[0] - side / 2, A[1] + side * np.sin(np.pi / 3))
        C = (A[0] + side / 2, B[1])
        E = along(B, C, 12 / 18)
        D = along(B, A, 4 / 18)
        fig = VGroup(
            self.poly(A, B, C, color=INK, width=2.3),
            self.line(A, E, LEAF, 2.2), self.line(D, E, SKY, 2.0),
            self.say("18", (along(A, C, 0.5)[0] + 14, along(A, C, 0.5)[1]), 13, GOLD),
            self.say("12", (along(B, E, 0.5)[0], B[1] + 16), 13, BLUE),
            self.say("6", (along(E, C, 0.5)[0], B[1] + 16), 13, RED),
            self.say("60°", (E[0] + 18, E[1] - 16), 12, BLUE),
        )
        for p, s, d in ((A, "A", (0, -14)), (B, "B", (-14, 8)), (C, "C", (14, 8)),
                        (D, "D", (-16, 0)), (E, "E", (0, 16))):
            fig.add(self.vtx(s, (p[0] + d[0], p[1] + d[1])))
        self.lecture(
            "MC Question 45",
            [
                ("m", r"\text{ABC is equilateral, side 18 cm. }EC=6,\ \angle AED=60^{\circ}."),
                ("m", r"\text{Find }AD."),
            ],
            [
                ("m", r"\Bl{\angle ECA}+\Rd{\angle CAE}=\Gd{\angle AEB}", "ext. angle"),
                ("m", r"60^{\circ}+\Rd{\angle CAE}=\Gd{\angle AEB}"),
                ("m", r"\Pu{\angle AED}+\Gd{\angle BED}=\Gd{\angle AEB}"),
                ("m", r"60^{\circ}+\Gd{\angle BED}=\Gd{\angle AEB}"),
                ("m", r"\therefore\Rd{\angle CAE}=\Gd{\angle BED}"),
                ("m", r"\Bl{BE}+\Rd{CE}=\Gd{BC}"),
                ("m", r"BE+6=18,\quad BE=12"),
                ("m", r"\triangle BED\sim\triangle CAE", "AA"),
                ("m", r"\dfrac{\Bl{BD}}{\Rd{CE}}=\dfrac{\Gd{BE}}{\Gd{AC}}", "corr. sides"),
                ("m", r"\dfrac{BD}{6}=\dfrac{12}{18}"),
                ("m", r"BD=4"),
                ("m", r"\An{AD=14\text{ cm}}"),
            ],
            fig,
            side=[
                ("t", "A. 10 cm", MUTED),
                ("t", "B. 12 cm", MUTED),
                ("t", "C. 14 cm", ANS),
                ("t", "D. 16 cm", MUTED),
            ],
            x=200,
            size=14,
        )


class PracticeSimilarity(Slide):
    def construct(self):
        self.practice(
            "Please finish MC question 26, 29, 36, 46",
            "Please finish short question 24, 30, 32, 40, 42",
        )


class Summary(Slide):
    def construct(self):
        self.contents("Summary")


ORDER = [
    Title, Outline, CongruentProperties, CongruentTests,
    MC4, MC10, MC13, SQ14a, SQ14b, SQ15a, SQ15b, SQ17, MC21, PracticeCongruence,
    SimilarProperties, SimilarTests,
    MC25, SQ29a, SQ29b, SQ35a, SQ35b, SQ41a, SQ41b, SQ41c, MC45, PracticeSimilarity,
    Summary,
]
