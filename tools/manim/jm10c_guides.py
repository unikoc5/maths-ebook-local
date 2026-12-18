"""White-background Manim solution guides for S1 JM10 (C) Simple Polynomials.

All math expressions use real LaTeX (MathTex) with stacked fractions and clear
student-friendly wording (e.g., "Money earned" and "Total cost" instead of "Rev").

Scenes:
  - Q10: Shaded strips inside a×b rectangle -> ab - (2a+b)x + 2x²
  - Q14: Word-to-algebra models for (a) m+5n h, (b) 45x+36y, (c) $(10n+12m+32z)
  - Q22: Sign-flip & common-denominator fraction chain -> -2/3 p - 1/6 pt
  - Q29: Hawker Money earned vs Total cost crossing at x=5 & profit at x=6 (29 mangoes)
  - Q30: Square MNPQ inside △ABC (BC=AD=24) -> △APN = △PBQ + △NMC -> x = 12 cm
  - Q31: Challenge paper fold ABCD -> ABCD - 2△DCE = 8x²+10x+3 -> x=1/2 Yes
"""

import numpy as np
from manim import Create, Dot, FadeIn, Line, MathTex, Polygon, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK, Z_TEXT
from jm01b_guides import DirFilm


class Jm10cFilm(DirFilm):
    """DirFilm extended with crisp MathTex (LaTeX) rendering helpers."""

    def _tex_cap(self):
        key = ("__mathtex__", "H")
        if key not in self._caps:
            self._caps[key] = MathTex(r"\mathrm{H}").height
        return self._caps[key]

    def tex(self, s, color=INK, size=4.9, max_w=None):
        """Create a MathTex mobject scaled to match `size` page points."""
        m = MathTex(s, color=color)
        m.scale(size * 0.72 * self.k / self._tex_cap())
        if max_w is not None and m.width > max_w * self.k:
            m.scale((max_w * self.k) / m.width)
        return m.set_z_index(Z_TEXT)

    def tex_at(self, s, x, y, color=INK, size=4.9, max_w=None):
        m = self.tex(s, color=color, size=size, max_w=max_w)
        m.move_to(self.P(x, y))
        return m

    def tex_line(self, s, color=INK, size=4.8, gap=2.6, max_w=68.0, animate=True):
        """Place a left-aligned MathTex line in the right card, auto-advancing _row_y."""
        m = self.tex(s, color=color, size=size, max_w=max_w)
        # Align left to x = 116 and top edge to _row_y so tall fractions never collide
        top_y = self._row_y - 2.2
        m.align_to(self.P(116, top_y), direction=np.array([-1, 0, 0]))
        m.align_to(self.P(116, top_y), direction=np.array([0, 1, 0]))
        h_pt = m.height / self.k
        self._row_y = top_y + h_pt + gap + 2.2
        if animate:
            self.play(FadeIn(m), run_time=0.4)
        else:
            self.add(m)
        return m


class Q10(Jm10cFilm):
    """JM10 (C) Q10: Shaded area = ab - 2x(a-x) - bx = ab - (2a+b)x + 2x²."""

    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q10: Shaded Strips")

        ox, oy, rw, rh, sw = 16.0, 22.0, 82.0, 58.0, 8.5
        outer = self.box(ox, oy, rw, rh, "#f4f6fa", INK, fop=1.0, sw=1.5)
        bw1, bw2 = 30.0, rw - 30.0 - sw
        bh = (rh - 2 * sw) / 3
        blocks = VGroup()
        for r in range(3):
            y = oy + r * (bh + sw)
            blocks.add(self.box(ox, y, bw1, bh, "#2d3b55", INK, fop=0.9, sw=0.8))
            blocks.add(self.box(ox + bw1 + sw, y, bw2, bh, "#2d3b55", INK, fop=0.9, sw=0.8))
        la = self.tex_at(r"a", ox + rw / 2, oy + rh + 6.0, INK, 5.4)
        lb = self.tex_at(r"b", ox + rw + 6.0, oy + rh / 2, INK, 5.4)

        self.add(outer, blocks, la, lb)
        self.step_line("Outer rectangle:", INK, size=4.8, bold=True, dy=5.4)
        self.tex_line(r"= ab", INK, size=5.2, gap=3.8)
        self.mark_stop(0.4)

        vStrip = self.box(ox + bw1, oy, sw, rh, "#fdebc8", AMBER, fop=0.85, sw=1.4, z=2)
        lxv = self.tex_at(r"x", ox + bw1 + sw / 2, oy - 4.5, AMBER, 4.6)
        self.play(FadeIn(vStrip, lxv), run_time=0.6)
        self.step_line("1 vertical strip:", AMBER, size=4.8, bold=True, dy=5.4)
        self.tex_line(r"= bx", AMBER, size=5.2, gap=3.8)
        self.mark_stop()

        h1 = self.box(ox, oy + bh, bw1, sw, "#fbe0ec", PINK, fop=0.85, sw=1.2, z=2)
        h2 = self.box(ox + bw1 + sw, oy + bh, bw2, sw, "#fbe0ec", PINK, fop=0.85, sw=1.2, z=2)
        h3 = self.box(ox, oy + 2 * bh + sw, bw1, sw, "#fbe0ec", PINK, fop=0.85, sw=1.2, z=2)
        h4 = self.box(ox + bw1 + sw, oy + 2 * bh + sw, bw2, sw, "#fbe0ec", PINK, fop=0.85, sw=1.2, z=2)
        self.play(FadeIn(h1, h2, h3, h4), run_time=0.65)
        self.step_line("2 horizontal strips:", PINK, size=4.8, bold=True, dy=5.4)
        self.tex_line(r"= 2x(a - x) = 2ax - 2x^2", PINK, size=4.7, gap=4.0)
        self.mark_stop()

        self.step_line("Shaded area:", GREEN, size=4.8, bold=True, dy=5.4)
        self.tex_line(r"= ab - 2ax + 2x^2 - bx", INK, size=4.6, gap=2.8)
        self.tex_line(r"= ab - (2a + b)x + 2x^2", GREEN, size=4.8, gap=2.8)
        self.mark_stop(0.6)


class Q14(Jm10cFilm):
    """JM10 (C) Q14: Word-to-algebra models for (a), (b), (c)."""

    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q14: Word to Algebra")

        # (a) 7 days bar
        bA = self.box(10.0, 18.0, 94.0, 22.0, "#dbe8fb", BLUE, fop=0.9, sw=1.3)
        tA = self.tex_at(r"\text{(a) Sun}(0) + \text{Sat}(m) + 5\text{ weekdays}(5n)", 57.0, 29.0, BLUE, 4.4, max_w=86.0)
        self.add(bA, tA)
        self.tex_line(r"\text{(a) } 7 - 2 = 5 \text{ weekdays}", BLUE, size=4.7, gap=2.4)
        self.tex_line(r"= (m + 5n)\text{ h}", BLUE, size=5.2, gap=5.2)
        self.mark_stop(0.4)

        # (b) 24 forms bar
        bB = self.box(10.0, 45.0, 94.0, 22.0, "#fff4d9", AMBER, fop=0.9, sw=1.3)
        tB = self.tex_at(r"\text{(b) } 15\text{ lower}(3x) + 9\text{ upper}(4y)", 57.0, 56.0, AMBER, 4.5, max_w=86.0)
        self.play(FadeIn(bB, tB), run_time=0.6)
        self.tex_line(r"\text{(b) } 24 - 15 = 9 \text{ upper}", AMBER, size=4.7, gap=2.4)
        self.tex_line(r"= 45x + 36y\text{ boys}", AMBER, size=5.0, gap=5.2)
        self.mark_stop()

        # (c) Books total
        bC = self.box(10.0, 72.0, 94.0, 22.0, "#dff3e6", GREEN, fop=0.9, sw=1.3)
        tC = self.tex_at(r"\text{(c) } 5(\$2n) + 4(\$3m) + 8(\$4z)", 57.0, 83.0, GREEN, 4.5, max_w=86.0)
        self.play(FadeIn(bC, tC), run_time=0.6)
        self.step_line("(c) Multiply each group:", GREEN, size=4.7, bold=True, dy=5.4)
        self.tex_line(r"= \$(10n + 12m + 32z)", GREEN, size=4.9, gap=3.0)
        self.mark_stop(0.6)


class Q22(Jm10cFilm):
    """JM10 (C) Q22: 1/2 p - (1/3 p + 1/2 pt) - (5/6 p - 1/3 pt) = -2/3 p - 1/6 pt."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q22: Fraction Terms")

        head = self.lbl("Remove Brackets & Group Like Terms", 57.0, 11.5, INK, 4.8)
        b1 = self.box(8.0, 18.0, 98.0, 24.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.3)
        t1 = self.tex_at(
            r"\frac{1}{2}p - \left(\frac{1}{3}p + \frac{1}{2}pt\right) - \left(\frac{5}{6}p - \frac{1}{3}pt\right)",
            57.0, 30.0, INK, 5.2, max_w=92.0,
        )
        self.add(head, b1, t1)
        self.step_line("1. Flip signs inside ( ):", RED, size=4.7, bold=True, dy=5.6)
        self.tex_line(
            r"\frac{1}{2}p - \frac{1}{3}p - \frac{1}{2}pt - \frac{5}{6}p + \frac{1}{3}pt",
            RED, size=4.5, gap=4.0, max_w=68.0,
        )
        self.mark_stop(0.4)

        bP = self.box(8.0, 47.0, 47.0, 30.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        tP1 = self.tex_at(r"p\text{ terms}", 31.5, 53.5, BLUE, 4.5)
        tP2 = self.tex_at(r"\frac{3}{6} - \frac{2}{6} - \frac{5}{6} = -\frac{4}{6}", 31.5, 66.5, INK, 4.3, max_w=42.0)

        bPT = self.box(59.0, 47.0, 47.0, 30.0, "#fbe0ec", PINK, fop=0.92, sw=1.5)
        tPT1 = self.tex_at(r"pt\text{ terms}", 82.5, 53.5, PINK, 4.5)
        tPT2 = self.tex_at(r"-\frac{3}{6} + \frac{2}{6} = -\frac{1}{6}", 82.5, 66.5, INK, 4.3, max_w=42.0)

        self.play(FadeIn(bP, tP1, tP2, bPT, tPT1, tPT2), run_time=0.7)
        self.step_line("2. Group p terms:", BLUE, size=4.7, bold=True, dy=5.4)
        self.tex_line(r"= -\frac{4}{6}p = -\frac{2}{3}p", BLUE, size=5.0, gap=3.8)
        self.step_line("3. Group pt terms:", PINK, size=4.7, bold=True, dy=5.4)
        self.tex_line(r"= -\frac{1}{6}pt", PINK, size=5.0, gap=4.2)
        self.mark_stop()

        bEnd = self.box(16.0, 82.0, 82.0, 17.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        tEnd = self.tex_at(r"= -\frac{2}{3}p - \frac{1}{6}pt", 57.0, 90.5, GREEN, 5.4, max_w=76.0)
        self.play(FadeIn(bEnd, tEnd), run_time=0.6)
        self.tex_line(r"\therefore -\frac{2}{3}p - \frac{1}{6}pt", GREEN, size=5.4, gap=2.0)
        self.mark_stop(0.6)


class Q29(Jm10cFilm):
    """JM10 (C) Q29: Money earned vs Total cost crossing at x=5, profit +$14 at x=6 (29 mangoes)."""

    PAGE = 10

    def construct(self):
        super().construct()
        self.title_card("Q29: Mango Profit")

        earned = lambda v: 15 * v * v - 14 * v - 65
        cost = lambda v: 15 * v * v - 28 * v + 5
        gx, gy, gw, gh = 16.0, 20.0, 86.0, 64.0
        X = lambda v: gx + ((v - 3.0) / 5.0) * gw
        Y = lambda m: gy + ((800.0 - m) / 800.0) * gh

        axes = VGroup(
            Line(self.P(gx, gy), self.P(gx, gy + gh), color=INK, stroke_width=self.w(1.2)),
            Line(self.P(gx, gy + gh), self.P(gx + gw, gy + gh), color=INK, stroke_width=self.w(1.2)),
        )
        tks = VGroup()
        for v in [3, 4, 5, 6, 7, 8]:
            tks.add(self.lbl(str(v), X(v), gy + gh + 5.5, "#5b6474", 4.1, bold=False))
        for mv in [0, 400, 800]:
            tks.add(self.lbl(f"${mv}", gx - 7.5, Y(mv), "#5b6474", 3.8, bold=False))
        head = self.lbl("Money earned (green) vs Total cost (red)", 58.0, 11.5, INK, 4.4)

        cSegs = VGroup(*[Line(self.P(X(3 + i * 0.25), Y(cost(3 + i * 0.25))), self.P(X(3 + (i + 1) * 0.25), Y(cost(3 + (i + 1) * 0.25))), color=RED, stroke_width=self.w(1.7)) for i in range(20)])
        rSegs = VGroup(*[Line(self.P(X(3 + i * 0.25), Y(earned(3 + i * 0.25))), self.P(X(3 + (i + 1) * 0.25), Y(earned(3 + (i + 1) * 0.25))), color=GREEN, stroke_width=self.w(1.7)) for i in range(20)])

        self.add(axes, tks, head)
        self.play(Create(cSegs), Create(rSegs), run_time=1.0)
        self.step_line("(a) Money earned:", GREEN, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"= 15x^2 - 14x - 65", GREEN, size=4.7, gap=2.6)
        self.step_line("Total cost:", RED, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"= 15x^2 - 28x + 5", RED, size=4.7, gap=3.8)
        self.mark_stop(0.4)

        d5 = Dot(self.P(X(5), Y(cost(5))), radius=0.095, color=AMBER).set_z_index(Z_MARK + 1)
        v5 = self.tex_at(r"x=5", X(5) - 7.5, Y(cost(5)) - 6.5, AMBER, 4.6)
        self.play(FadeIn(d5, v5), run_time=0.5)
        self.step_line("(b) Earned = Total cost:", AMBER, size=4.6, bold=True, dy=5.2)
        self.tex_line(r"14x = 70 \Rightarrow x = 5", AMBER, size=4.9, gap=4.0)
        self.mark_stop()

        d6 = Dot(self.P(X(6), Y(earned(6))), radius=0.095, color=GREEN).set_z_index(Z_MARK + 1)
        v6 = self.tex_at(r"x=6:\;+\$14", X(6) + 18.0, Y(earned(6)) + 7.0, GREEN, 4.3)
        self.play(FadeIn(d6, v6), run_time=0.5)
        self.tex_line(r"\text{(c) } 5x - 1 = 29 \Rightarrow x = 6", INK, size=4.6, gap=2.4)
        self.step_line("Earned $391 > Cost $377", GREEN, size=4.5, bold=True, dy=5.4)
        self.tex_line(r"\therefore \text{Yes (profit } \$14\text{)!}", GREEN, size=4.8, gap=2.2)
        self.mark_stop(0.6)


class Q30(Jm10cFilm):
    """JM10 (C) Q30: Square MNPQ inside △ABC (BC = AD = 24) -> x = 12 cm."""

    PAGE = 10

    def construct(self):
        super().construct()
        self.title_card("Q30: Inscribed Square")

        sc = 2.95
        bx, by = 56.0, 86.0
        B = self.P(bx - 12 * sc, by)
        C = self.P(bx + 12 * sc, by)
        A = self.P(bx, by - 24 * sc)
        tri = Polygon(B, C, A, fill_color="#ffffff", fill_opacity=1.0, stroke_color=INK, stroke_width=self.w(1.4))

        Q = self.P(bx - 6 * sc, by)
        M = self.P(bx + 6 * sc, by)
        P = self.P(bx - 6 * sc, by - 12 * sc)
        N = self.P(bx + 6 * sc, by - 12 * sc)

        sq = Polygon(Q, M, N, P, fill_color="#dbe8fb", fill_opacity=0.9, stroke_color=BLUE, stroke_width=self.w(1.6))
        topT = Polygon(P, N, A, fill_color="#fdebc8", fill_opacity=0.85, stroke_color=AMBER, stroke_width=self.w(1.4))
        lT = Polygon(B, Q, P, fill_color="#dff3e6", fill_opacity=0.9, stroke_color=GREEN, stroke_width=1.4)
        rT = Polygon(M, C, N, fill_color="#dff3e6", fill_opacity=0.9, stroke_color=GREEN, stroke_width=1.4)

        lA = self.tex_at(r"A", bx, by - 24 * sc - 4.5, INK, 4.8)
        lB = self.tex_at(r"B", bx - 12 * sc - 4.5, by + 2.0, INK, 4.8)
        lC = self.tex_at(r"C", bx + 12 * sc + 4.5, by + 2.0, INK, 4.8)
        lS = self.tex_at(r"x^2", bx, by - 6 * sc, BLUE, 5.8)

        self.add(tri, sq, lA, lB, lC, lS)
        self.tex_line(r"\text{Let side } MNPQ = x\text{ cm}", BLUE, size=4.6, gap=3.4)
        self.mark_stop(0.4)

        self.play(FadeIn(topT), run_time=0.6)
        self.tex_line(r"\text{(a) }\triangle APN = \frac{1}{2}x(24 - x)", AMBER, size=4.6, gap=2.4)
        self.tex_line(r"= 12x - \frac{1}{2}x^2", AMBER, size=4.7, gap=3.6)
        self.mark_stop()

        self.play(FadeIn(lT, rT), run_time=0.6)
        self.tex_line(r"\triangle PBQ + \triangle NMC", GREEN, size=4.6, gap=2.2)
        self.tex_line(r"= \frac{1}{2}(24 - x)x = 12x - \frac{1}{2}x^2", GREEN, size=4.3, gap=3.6)
        self.mark_stop()

        self.tex_line(r"\text{(b) Total }\triangle ABC = 288", INK, size=4.6, gap=2.2)
        self.tex_line(r"2\!\left(12x - \frac{1}{2}x^2\right) + x^2 = 288", INK, size=4.4, gap=2.4)
        self.tex_line(r"24x = 288 \Rightarrow x = 12\text{ cm}", RED, size=4.8, gap=2.0)
        self.mark_stop(0.6)


class Q31(Jm10cFilm):
    """JM10 (C) Q31 Challenge: Paper fold ABCD -> ABECD = 8x²+10x+3 -> x=1/2 Yes."""

    PAGE = 11

    def construct(self):
        super().construct()
        self.title_card("Q31: Paper Fold")

        ox, oy, rw, rh, ec = 18.0, 28.0, 82.0, 42.0, 36.0
        outer = self.box(ox, oy, rw, rh, "#d7dbe2", INK, fop=0.95, sw=1.5)
        D = self.P(ox + rw, oy)
        E = self.P(ox + rw - ec, oy + rh)
        C = self.P(ox + rw, oy + rh)
        cut = Polygon(D, E, C, fill_color="#ffffff", fill_opacity=1.0, stroke_color="#9aa3b2", stroke_width=1.2)

        lTop = self.tex_at(r"BC = 6x + 7", ox + rw / 2, oy - 5.8, INK, 4.7)
        lSide = self.tex_at(r"2x+1", ox - 8.5, oy + rh / 2, INK, 4.3, max_w=16.0)
        lEC = self.tex_at(r"EC = 2x+4", ox + rw - ec / 2, oy + rh + 6.2, RED, 4.4)

        self.add(outer, lTop, lSide)
        self.step_line("(a) Area of ABCD:", BLUE, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"(6x + 7)(2x + 1)", INK, size=4.6, gap=2.0)
        self.tex_line(r"= 12x^2 + 20x + 7", BLUE, size=4.7, gap=3.4)
        self.mark_stop(0.4)

        self.play(FadeIn(cut, lEC), run_time=0.65)
        self.tex_line(r"\text{(b) }\triangle DCE = \frac{1}{2}(2x+1)(2x+4)", RED, size=4.3, gap=2.0)
        self.tex_line(r"= 2x^2 + 5x + 2", RED, size=4.6, gap=2.2)
        self.tex_line(r"ABECD = ABCD - 2\triangle DCE", GREEN, size=4.3, gap=2.0)
        self.tex_line(r"= 8x^2 + 10x + 3", GREEN, size=4.7, gap=3.4)
        self.mark_stop()

        self.tex_line(r"\text{(c) At } x = \frac{1}{2}:", INK, size=4.6, gap=2.0)
        self.tex_line(r"ABCD = 20,\;\; ABECD = 10", GREEN, size=4.5, gap=2.2)
        self.tex_line(r"\therefore \text{Yes, exactly half!}", GREEN, size=4.8, gap=2.0)
        self.mark_stop(0.6)
