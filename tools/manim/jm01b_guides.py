"""White-background Manim solution guides for S1 JM01 (B) Directed Numbers.

Covers:
  - Computation / algebraic-pipeline diamond questions (Manim-only):
      Q11, Q17, Q23, Q25, Q30, Q38, Q44, Q49 (both (a) & (b))
  - Coexisting conceptual Manim guides (alongside interactive widgets):
      Q29, Q46
"""

import numpy as np
from manim import BOLD, Create, DashedLine, Dot, FadeIn, FadeOut, Line, MathTex, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK, Z_TEXT
from jm03a_guides import PctFilm


class DirFilm(PctFilm):
    """Shared visual helpers for directed-number fraction & cancellation animations."""

    def tex(self, s, color=INK, size=4.9, max_w=None):
        key = ("__mathtex__", "H")
        if key not in self._caps:
            self._caps[key] = MathTex(r"\mathrm{H}").height
        m = MathTex(s, color=color)
        m.scale(size * 0.72 * self.k / self._caps[key])
        if max_w is not None and m.width > max_w * self.k:
            m.scale((max_w * self.k) / m.width)
        return m.set_z_index(Z_TEXT)

    def tex_at(self, s, x, y, color=INK, size=4.9, max_w=None):
        m = self.tex(s, color=color, size=size, max_w=max_w)
        m.move_to(self.P(x, y))
        return m

    def tex_line(self, s, color=INK, size=4.8, gap=2.6, max_w=68.0):
        m = self.tex(s, color=color, size=size, max_w=max_w)
        top_y = self._row_y - 2.2
        m.align_to(self.P(116, top_y), direction=np.array([-1, 0, 0]))
        m.align_to(self.P(116, top_y), direction=np.array([0, 1, 0]))
        self._row_y = top_y + m.height / self.k + gap + 2.2
        self.play(FadeIn(m), run_time=0.4)
        return m

    def frac(self, x, y, num, den, color=INK, size=5.4, w=11.0):
        t_num = self.lbl(str(num), x, y - 5.2, color, size)
        bar = Line(self.P(x - w / 2, y), self.P(x + w / 2, y), color=color, stroke_width=self.w(1.25))
        t_den = self.lbl(str(den), x, y + 5.6, color, size)
        return VGroup(t_num, bar, t_den), (x, y - 5.2), (x, y + 5.6)

    def slash(self, x, y, repl, color=RED, dx=0.0, dy=-6.2, r=3.8, size=4.6):
        ln = Line(self.P(x - r, y + r * 0.75), self.P(x + r, y - r * 0.75), color=color, stroke_width=self.w(1.5)).set_z_index(Z_MARK + 1)
        lb = self.lbl(str(repl), x + dx, y + dy, color, size).set_z_index(Z_TEXT + 1)
        return VGroup(ln, lb)


class Q11(DirFilm):
    """JM01 (B) Q11: (-96) ÷ (-4) ÷ (-8) = -3 — Strict Left-to-Right division vs Right-first trap."""

    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q11: Chained Division")

        head = self.lbl("Always divide strictly LEFT → RIGHT", 57.0, 13.0, GREEN, 5.2)

        # Top row: Step 1 box + ÷ (-8)
        b1 = self.box(10.0, 22.0, 52.0, 20.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t1a = self.lbl("Step 1: (−96) ÷ (−4)", 36.0, 28.5, GREEN, 4.9)
        t1b = self.lbl("(−) ÷ (−) = (+) ⇒ +24", 36.0, 36.5, INK, 4.5, bold=False)
        tDiv = self.lbl("÷", 68.0, 32.0, INK, 6.2)
        bR = self.box(74.0, 24.5, 24.0, 15.0, "#fde4e1", RED, fop=0.95, sw=1.4)
        tR = self.lbl("(−8)", 86.0, 32.0, RED, 5.2)

        # Slide 1: Sign count & Step 1
        self.add(head, b1, t1a, t1b, tDiv, bR, tR)
        self.step_line("Expression:", INK, size=4.8, bold=True, dy=5.4)
        self.step_line("(−96) ÷ (−4) ÷ (−8)", INK, size=5.0, dy=6.8)
        self.step_line("1. Count minus signs:", RED, size=4.9, bold=True, dy=5.4)
        self.step_line("3 minus (ODD) ⇒ (−)", RED, size=5.0, bold=True, dy=7.0)
        self.mark_stop(0.4)

        # Slide 2: Step 2 (+24) ÷ (-8) = -3
        arr = Line(self.P(54.0, 42.5), self.P(54.0, 50.5), color=INK, stroke_width=self.w(1.4))
        b2 = self.box(16.0, 51.0, 76.0, 20.0, "#fde4e1", RED, fop=0.95, sw=1.6)
        t2a = self.lbl("Step 2: (+24) ÷ (−8)", 54.0, 57.5, RED, 5.2)
        t2b = self.lbl("(+) ÷ (−) = (−) ⇒ −3", 54.0, 65.5, RED, 5.0)
        self.play(Create(arr), FadeIn(b2, t2a, t2b), run_time=0.75)
        self.step_line("2. Divide left → right:", GREEN, size=4.9, bold=True, dy=5.4)
        self.step_line("96 ÷ 4 = 24", INK, size=5.0, dy=5.4)
        self.step_line("24 ÷ 8 = 3", INK, size=5.0, dy=6.6)
        self.step_line("∴ Answer = −3", RED, size=5.8, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: Watch out! Right-first trap
        bTrap = self.box(12.0, 77.5, 84.0, 18.0, "#fff4d9", AMBER, fop=0.95, sw=1.4)
        tTrap1 = self.lbl("TRAP: Never do (−4) ÷ (−8) first!", 54.0, 83.5, AMBER, 4.6)
        tTrap2 = self.lbl("(−96) ÷ 0.5 = −192  (WRONG!)", 54.0, 90.5, RED, 4.4, bold=False)
        self.play(FadeIn(bTrap, tTrap1, tTrap2), run_time=0.65)
        self.mark_stop(0.6)


class Q17(DirFilm):
    """JM01 (B) Q17: (6/7) × (-1/3) ÷ (1/2) = -4/7 — Sign pull-out, reciprocal flip & cross-cancel."""

    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q17: Fraction Chain")

        head = self.lbl("Pull Sign → Flip Divisor → Cross-Cancel", 57.0, 13.0, INK, 5.0)

        # Row 1: Original expression
        b1 = self.box(10.0, 21.0, 92.0, 26.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.3)
        f1, _, _ = self.frac(24.0, 34.0, 6, 7, BLUE)
        op1 = self.lbl("×", 38.0, 34.0, INK, 5.6)
        pL = self.lbl("(−", 47.5, 34.0, RED, 5.6)
        f2, _, _ = self.frac(58.0, 34.0, 1, 3, RED)
        pR = self.lbl(")", 66.5, 34.0, RED, 5.6)
        op2 = self.lbl("÷", 75.5, 34.0, AMBER, 5.8)
        f3, _, _ = self.frac(88.0, 34.0, 1, 2, AMBER)

        self.add(head, b1, f1, op1, pL, f2, pR, op2, f3)
        self.step_line("1. Count minus signs:", RED, size=4.9, bold=True, dy=5.4)
        self.step_line("1 minus (ODD) ⇒ (−)", RED, size=5.0, bold=True, dy=7.0)
        self.mark_stop(0.4)

        # Row 2: Pull (-) out & flip ÷ (1/2) -> × (2/1)
        b2 = self.box(10.0, 53.0, 92.0, 30.0, "#ffffff", BLUE, fop=1.0, sw=1.4)
        sgn = self.lbl("−", 18.0, 68.0, RED, 6.6)
        g1, p6, _ = self.frac(31.0, 68.0, 6, 7, BLUE)
        m1 = self.lbl("×", 44.0, 68.0, INK, 5.6)
        g2, _, p3 = self.frac(57.0, 68.0, 1, 3, INK)
        m2 = self.lbl("×", 70.0, 68.0, GREEN, 5.8)
        flipBox = self.box(76.5, 57.5, 19.0, 21.0, "#dff3e6", GREEN, fop=0.95, sw=1.5, z=0)
        g3, _, _ = self.frac(86.0, 68.0, 2, 1, GREEN)
        g3.set_z_index(Z_TEXT)

        self.play(FadeIn(b2, sgn, g1, m1, g2, m2, flipBox, g3), run_time=0.75)
        self.step_line("2. Reciprocal flip:", GREEN, size=4.9, bold=True, dy=5.2)
        self.tex_line(r"\div \frac{1}{2} \;\rightarrow\; \times \frac{2}{1}", GREEN, size=4.9, gap=3.4)
        self.mark_stop()

        # Slide 3: Cross-cancel 6 and 3 -> 2 and 1
        s6 = self.slash(p6[0], p6[1], "2", RED, dx=6.5, dy=-4.5)
        s3 = self.slash(p3[0], p3[1], "1", RED, dx=6.5, dy=4.5)
        ans = self.tex_at(r"= -\left(\frac{2}{7} \times \frac{2}{1}\right) = -\frac{4}{7}", 56.0, 93.0, GREEN, 5.2, max_w=88.0)
        self.play(Create(s6[0]), FadeIn(s6[1]), Create(s3[0]), FadeIn(s3[1]), run_time=0.7)
        self.play(FadeIn(ans), run_time=0.5)
        self.step_line("3. Cross-cancel 6 & 3:", RED, size=4.9, bold=True, dy=5.2)
        self.tex_line(r"6 \div 3 = 2,\;\; 3 \div 3 = 1", INK, size=4.7, gap=2.8)
        self.tex_line(r"\therefore \text{Answer} = -\frac{4}{7}", GREEN, size=5.4, gap=2.0)
        self.mark_stop(0.6)


class Q23(DirFilm):
    """JM01 (B) Q23: 0.7 × (-2/7) ÷ (20/49) = -49/100 — Decimal to fraction, flip & double cancel."""

    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q23: Decimal + Fraction")

        head = self.tex_at(r"\text{Convert } 0.7 = \frac{7}{10},\text{ Flip \& Cross-Cancel}", 57.0, 12.5, INK, 4.7, max_w=94.0)

        # Row 1: Original
        b1 = self.box(10.0, 21.0, 92.0, 24.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.3)
        tDec = self.lbl("0.7", 23.0, 33.0, AMBER, 5.6)
        op1 = self.lbl("×", 36.0, 33.0, INK, 5.4)
        pL = self.lbl("(−", 45.0, 33.0, RED, 5.4)
        f2, _, _ = self.frac(55.0, 33.0, 2, 7, RED, size=5.0, w=9.5)
        pR = self.lbl(")", 63.0, 33.0, RED, 5.4)
        op2 = self.lbl("÷", 72.0, 33.0, BLUE, 5.6)
        f3, _, _ = self.frac(86.0, 33.0, 20, 49, BLUE, size=5.0, w=12.0)

        self.add(head, b1, tDec, op1, pL, f2, pR, op2, f3)
        self.step_line("1. Sign: 1 (−) ⇒ (−)", RED, size=4.8, bold=True, dy=5.6)
        self.tex_line(r"\text{2. Convert } 0.7 = \frac{7}{10}", AMBER, size=4.9, gap=3.4)
        self.mark_stop(0.4)

        # Row 2: Converted & flipped
        b2 = self.box(10.0, 51.0, 92.0, 32.0, "#ffffff", BLUE, fop=1.0, sw=1.4)
        sgn = self.lbl("−", 17.0, 67.0, RED, 6.4)
        g1, p7a, p10 = self.frac(29.0, 67.0, 7, 10, AMBER, size=5.0, w=11.0)
        m1 = self.lbl("×", 42.0, 67.0, INK, 5.4)
        g2, p2, p7b = self.frac(54.0, 67.0, 2, 7, INK, size=5.0, w=9.5)
        m2 = self.lbl("×", 67.0, 67.0, GREEN, 5.6)
        flipBox = self.box(74.0, 56.0, 22.0, 22.0, "#dff3e6", GREEN, fop=0.95, sw=1.5, z=0)
        g3, _, _ = self.frac(85.0, 67.0, 49, 20, GREEN, size=5.0, w=12.0)
        g3.set_z_index(Z_TEXT)

        self.play(FadeIn(b2, sgn, g1, m1, g2, m2, flipBox, g3), run_time=0.75)
        self.tex_line(r"\text{3. Flip } \div \frac{20}{49} \rightarrow \times \frac{49}{20}", GREEN, size=4.7, gap=3.4)
        self.mark_stop()

        # Slide 3: Double cross-cancel (7 & 7 -> 1, 2 & 10 -> 1 & 5)
        s7a = self.slash(p7a[0], p7a[1], "1", RED, dx=6.5, dy=-4.5)
        s7b = self.slash(p7b[0], p7b[1], "1", RED, dx=6.5, dy=4.5)
        s2 = self.slash(p2[0], p2[1], "1", BLUE, dx=6.5, dy=-4.5)
        s10 = self.slash(p10[0], p10[1], "5", BLUE, dx=7.5, dy=4.5)
        ans = self.tex_at(r"= -\left(\frac{1}{5} \times \frac{49}{20}\right) = -\frac{49}{100}", 56.0, 93.0, GREEN, 5.0, max_w=88.0)
        self.play(Create(s7a[0]), FadeIn(s7a[1]), Create(s7b[0]), FadeIn(s7b[1]), run_time=0.55)
        self.play(Create(s2[0]), FadeIn(s2[1]), Create(s10[0]), FadeIn(s10[1]), run_time=0.55)
        self.play(FadeIn(ans), run_time=0.5)
        self.step_line("4. Cross-cancel:", BLUE, size=4.8, bold=True, dy=5.2)
        self.step_line("7 & 7 → 1;  2 & 10 → 1, 5", INK, size=4.5, dy=5.6)
        self.tex_line(r"\therefore \text{Answer} = -\frac{49}{100}", GREEN, size=5.3, gap=2.0)
        self.mark_stop(0.6)


class Q25(DirFilm):
    """JM01 (B) Q25: 3.3 ÷ (+1 3/8) × (-1.4) = -84/25 = -3 9/25."""

    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q25: Mixed & Decimals")

        head = self.lbl("Unify into Improper Fractions First", 57.0, 12.5, INK, 5.0)

        # Top 3 conversion cards
        cards = [
            (10.0, r"3.3", r"\frac{33}{10}", BLUE),
            (42.0, r"+1\frac{3}{8}", r"\frac{11}{8}", GREEN),
            (74.0, r"-1.4", r"-\frac{7}{5}", RED),
        ]
        c_grp = VGroup()
        for cx, a, b, col in cards:
            c_grp.add(self.box(cx, 19.0, 28.0, 23.0, "#ffffff", col, fop=1.0, sw=1.4))
            c_grp.add(self.tex_at(a, cx + 14.0, 25.0, "#5b6474", 4.1, max_w=24.0))
            c_grp.add(self.tex_at(b, cx + 14.0, 36.0, col, 4.3, max_w=24.0))

        self.add(head, c_grp)
        self.step_line("1. Sign: 1 (−) ⇒ (−)", RED, size=4.8, bold=True, dy=5.4)
        self.step_line("2. Improper fractions:", BLUE, size=4.7, bold=True, dy=5.0)
        self.tex_line(r"\frac{33}{10} \div \frac{11}{8} \times \frac{7}{5}", INK, size=4.8, gap=3.2)
        self.mark_stop(0.4)

        # Middle pipeline with flipped 8/11
        b2 = self.box(10.0, 47.0, 92.0, 34.0, "#ffffff", GREEN, fop=1.0, sw=1.4)
        sgn = self.lbl("−", 17.5, 64.0, RED, 6.4)
        g1, p33, p10 = self.frac(31.0, 64.0, 33, 10, BLUE, size=5.0, w=12.0)
        m1 = self.lbl("×", 45.0, 64.0, GREEN, 5.8)
        flipBox = self.box(49.5, 49.5, 23.0, 29.0, "#dff3e6", GREEN, fop=0.95, sw=1.5, z=0)
        g2, p8, p11 = self.frac(61.0, 64.0, 8, 11, GREEN, size=5.0, w=11.0)
        g2.set_z_index(Z_TEXT)
        m2 = self.lbl("×", 75.5, 64.0, INK, 5.4)
        g3, _, _ = self.frac(88.0, 64.0, 7, 5, INK, size=5.0, w=10.0)

        self.play(FadeIn(b2, sgn, g1, m1, flipBox, g2, m2, g3), run_time=0.75)
        self.tex_line(r"\text{3. Flip } \div \frac{11}{8} \rightarrow \times \frac{8}{11}", GREEN, size=4.7, gap=3.4)
        self.mark_stop()

        # Cross-cancel 33&11 -> 3&1, 8&10 -> 4&5
        s33 = self.slash(p33[0], p33[1], "3", RED, dx=7.5, dy=-4.5)
        s11 = self.slash(p11[0], p11[1], "1", RED, dx=7.5, dy=4.5)
        s8 = self.slash(p8[0], p8[1], "4", AMBER, dx=6.5, dy=-4.5)
        s10 = self.slash(p10[0], p10[1], "5", AMBER, dx=7.5, dy=4.5)
        ans = self.tex_at(r"= -\left(\frac{12}{5} \times \frac{7}{5}\right) = -\frac{84}{25} = -3\frac{9}{25}", 56.0, 92.5, GREEN, 4.7, max_w=92.0)
        self.play(Create(s33[0]), FadeIn(s33[1]), Create(s11[0]), FadeIn(s11[1]), run_time=0.55)
        self.play(Create(s8[0]), FadeIn(s8[1]), Create(s10[0]), FadeIn(s10[1]), run_time=0.55)
        self.play(FadeIn(ans), run_time=0.5)
        self.step_line("4. Cross-cancel:", RED, size=4.7, bold=True, dy=5.0)
        self.step_line("33÷11=3;  8&10 → 4, 5", INK, size=4.5, dy=5.2)
        self.tex_line(r"= -\frac{84}{25} = -3\frac{9}{25}", GREEN, size=5.0, gap=2.0)
        self.mark_stop(0.6)


class Q29(DirFilm):
    """JM01 (B) Q29: 25-question test (+3 / -2): 18 correct = 40; flipping 1 more flips (-2) -> (+3) = +5 -> 45!"""

    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q29: The +5 Swing")

        gx, gy, cw, ch = 15.0, 22.0, 16.0, 13.0
        tiles = []
        lbls = []
        for i in range(25):
            r, c = divmod(i, 5)
            is_c = i < 18
            bx = self.box(gx + c * cw, gy + r * ch, cw - 1.6, ch - 1.6, "#dff3e6" if is_c else "#fde4e1", GREEN if is_c else RED, fop=0.95, sw=1.1)
            lb = self.lbl("+3" if is_c else "−2", gx + c * cw + (cw - 1.6) / 2, gy + r * ch + (ch - 1.6) / 2, GREEN if is_c else RED, 4.6)
            tiles.append(bx)
            lbls.append(lb)
        head = self.lbl("25 Questions (+3 / −2)", 54.0, 13.5, INK, 5.5)

        self.add(head, *tiles, *lbls)
        self.step_line("(a) 18 correct, 7 wrong:", INK, size=5.1, bold=True, dy=6.0)
        self.step_line("3 × 18 + (−2) × 7", INK, size=5.0, dy=5.8)
        self.step_line("= 54 − 14 = 40 marks", BLUE, size=5.4, bold=True, dy=7.4)
        self.mark_stop(0.4)

        r, c = divmod(18, 5)
        new_tile = self.box(gx + c * cw, gy + r * ch, cw - 1.6, ch - 1.6, "#fdebc8", AMBER, fop=1.0, sw=2.0, z=2)
        new_lbl = self.lbl("+3", gx + c * cw + (cw - 1.6) / 2, gy + r * ch + (ch - 1.6) / 2, AMBER, 4.8).set_z_index(Z_TEXT + 1)
        note = self.lbl("Flip 1 tile: (−2) → (+3) = +5!", 54.0, 95.0, AMBER, 5.2)
        self.play(FadeOut(tiles[18], lbls[18]), FadeIn(new_tile, new_lbl, note), run_time=0.75)
        self.step_line("(b) 1 more correct (19, 6):", AMBER, size=5.0, bold=True, dy=6.0)
        self.step_line("3 × 19 + (−2) × 6", INK, size=5.0, dy=5.8)
        self.step_line("= 57 − 12 = 45 marks", GREEN, size=5.4, bold=True, dy=7.2)
        self.mark_stop()

        self.step_line("45 >= 45 (Passing mark)", GREEN, size=5.0, dy=5.8)
        self.step_line("∴ Joan's claim is agreed!", RED, size=5.4, bold=True)
        self.mark_stop(0.6)


class Q30(DirFilm):
    """JM01 (B) Q30: [1 - (2 - 3)] × (-4) - 5 = -13 — Layered bracket peeler + number line."""

    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q30: Bracket Peeler")

        head = self.lbl("Peel Nested Brackets Inside-Out (BODMAS)", 57.0, 12.0, INK, 4.7)
        layers = [
            (20.0, "[ 1 − (2 − 3) ] × (−4) − 5", "#fff4d9", AMBER),
            (35.0, "[ 1 − (−1) ] × (−4) − 5", "#dff3e6", GREEN),
            (50.0, "2 × (−4) − 5  =  −8 − 5", "#dbe8fb", BLUE),
            (65.0, "= −13", "#fde4e1", RED),
        ]

        # Number line at bottom (x = 14..98, y = 89)
        yL = 89.0
        X = lambda v: 94.0 + (v / 16.0) * 78.0  # -16 -> 16, 0 -> 94
        nline = Line(self.P(12.0, yL), self.P(98.0, yL), color=INK, stroke_width=self.w(1.2))
        nticks = VGroup()
        for v in [-16, -13, -8, -4, 0]:
            nticks.add(Line(self.P(X(v), yL - 2.2), self.P(X(v), yL + 2.2), color=INK, stroke_width=self.w(1.1)))
            nticks.add(self.lbl(str(v), X(v), yL + 5.8, RED if v == -13 else "#5b6474", 4.1, bold=(v == -13)))

        # Layer 1
        y0, txt0, f0, c0 = layers[0]
        b0 = self.box(12.0, y0, 88.0, 11.5, f0, c0, fop=0.95, sw=1.5)
        l0 = self.lbl(txt0, 56.0, y0 + 5.8, INK, 4.8)
        self.add(head, b0, l0, nline, nticks)
        self.step_line("1. Inner (2 − 3) = −1", AMBER, size=5.0, bold=True, dy=6.8)
        self.mark_stop(0.4)

        # Layer 2: Double minus
        y1, txt1, f1, c1 = layers[1]
        b1 = self.box(16.0, y1, 80.0, 11.5, f1, c1, fop=0.95, sw=1.5)
        l1 = self.lbl(txt1, 56.0, y1 + 5.8, GREEN, 4.9)
        self.play(FadeIn(b1, l1), run_time=0.6)
        self.step_line("2. Double minus:", GREEN, size=5.0, bold=True, dy=5.4)
        self.step_line("1 − (−1) = 1 + 1 = 2", GREEN, size=5.0, bold=True, dy=6.8)
        self.mark_stop()

        # Layer 3: Multiply 2 × (-4) = -8 + dot on number line
        y2, txt2, f2, c2 = layers[2]
        b2 = self.box(20.0, y2, 72.0, 11.5, f2, c2, fop=0.95, sw=1.5)
        l2 = self.lbl(txt2, 56.0, y2 + 5.8, BLUE, 5.0)
        d8 = Dot(self.P(X(-8), yL), radius=0.09, color=BLUE).set_z_index(Z_MARK + 1)
        self.play(FadeIn(b2, l2, d8), run_time=0.6)
        self.step_line("3. Multiply first:", BLUE, size=5.0, bold=True, dy=5.4)
        self.step_line("2 × (−4) = −8", BLUE, size=5.1, bold=True, dy=6.8)
        self.mark_stop()

        # Layer 4: Subtract 5 -> -13 + jump on number line
        y3, txt3, f3, c3 = layers[3]
        b3 = self.box(32.0, y3, 48.0, 11.5, f3, c3, fop=0.95, sw=1.7)
        l3 = self.lbl(txt3, 56.0, y3 + 5.8, RED, 5.6)
        jSeg = Line(self.P(X(-8), yL), self.P(X(-13), yL), color=RED, stroke_width=self.w(2.2)).set_z_index(Z_MARK)
        d13 = Dot(self.P(X(-13), yL), radius=0.105, color=RED).set_z_index(Z_MARK + 2)
        jLbl = self.lbl("−5", (X(-8) + X(-13)) / 2, yL - 4.8, RED, 4.5)
        self.play(FadeIn(b3, l3), Create(jSeg), FadeIn(d13, jLbl), run_time=0.7)
        self.step_line("4. Subtract 5:", RED, size=5.0, bold=True, dy=5.4)
        self.step_line("−8 − 5 = −13", RED, size=5.8, bold=True)
        self.mark_stop(0.6)


class Q38(DirFilm):
    """JM01 (B) Q38: [2 1/6 + (-2 1/4)] ÷ (0 - 1/3) = 1/4 — Whole cancel + twelfth blocks + flip."""

    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q38: Fraction Brackets")

        head = self.tex_at(r"\text{Compare } 2\frac{1}{6} \text{ vs } -2\frac{1}{4} \text{ in Twelfths}", 57.0, 12.0, INK, 4.5, max_w=94.0)

        # Slide 1: Whole parts cancel, show +2/12 vs -3/12 tiles
        bTop = self.box(10.0, 20.0, 92.0, 38.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.3)
        sub1 = self.lbl("Whole parts cancel: +2 + (−2) = 0!", 56.0, 26.0, BLUE, 4.6)
        tPos = self.tex_at(r"+\frac{1}{6} = +\frac{2}{12}", 26.0, 37.0, GREEN, 3.8, max_w=30.0)
        tNeg = self.tex_at(r"-\frac{1}{4} = -\frac{3}{12}", 26.0, 49.0, RED, 3.8, max_w=30.0)
        posTiles = VGroup(*[
            VGroup(
                self.box(46.0 + i * 14.0, 32.0, 11.5, 9.5, "#dff3e6", GREEN, fop=0.95, sw=1.2),
                self.lbl("+1", 51.75 + i * 14.0, 36.8, GREEN, 4.3),
            ) for i in range(2)
        ])
        negTiles = VGroup(*[
            VGroup(
                self.box(46.0 + i * 14.0, 44.0, 11.5, 9.5, "#fde4e1", RED, fop=0.95, sw=1.2),
                self.lbl("−1", 51.75 + i * 14.0, 48.8, RED, 4.3),
            ) for i in range(3)
        ])
        self.add(head, bTop, sub1, tPos, tNeg, posTiles, negTiles)
        self.step_line("1. Convert to twelfths:", BLUE, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"2\frac{2}{12} - 2\frac{3}{12} = -\frac{1}{12}", RED, size=4.6, gap=3.2)
        self.mark_stop(0.4)

        # Slide 2: Cancel first 2 pairs -> leftover -1/12!
        c1 = Line(self.P(46.0, 32.0), self.P(71.5, 53.5), color="#9aa3b2", stroke_width=self.w(1.6)).set_z_index(Z_MARK + 1)
        leftover = self.box(74.0, 44.0, 11.5, 9.5, "#fdebc8", RED, fop=0.5, sw=2.1, z=2)
        self.play(Create(c1), FadeIn(leftover), run_time=0.65)
        self.step_line("2. Right bracket:", INK, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"0 - \frac{1}{3} = -\frac{1}{3}", INK, size=4.7, gap=3.2)
        self.mark_stop()

        # Slide 3: Divide (-1/12) ÷ (-1/3) = +(1/12 × 3) = 1/4
        bBot = self.box(10.0, 64.0, 92.0, 30.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        fA, _, p12 = self.frac(28.0, 79.0, 1, 12, GREEN, size=5.0, w=11.0)
        tX = self.lbl("×", 42.0, 79.0, GREEN, 5.6)
        fB, p3, _ = self.frac(54.0, 79.0, 3, 1, GREEN, size=5.0, w=9.5)
        tEq = self.tex_at(r"= \frac{1}{4}", 78.0, 79.0, GREEN, 5.8)
        s3 = self.slash(p3[0], p3[1], "1", RED, dx=6.0, dy=-4.2)
        s12 = self.slash(p12[0], p12[1], "4", RED, dx=7.5, dy=4.2)
        self.play(FadeIn(bBot, fA, tX, fB), run_time=0.6)
        self.play(Create(s3[0]), FadeIn(s3[1]), Create(s12[0]), FadeIn(s12[1]), FadeIn(tEq), run_time=0.65)
        self.step_line("3. Flip & cancel:", GREEN, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"\left(-\frac{1}{12}\right)\!\times\!(-3) = \frac{3}{12}", GREEN, size=4.4, gap=2.6)
        self.tex_line(r"\therefore \text{Answer} = \frac{1}{4}", GREEN, size=5.2, gap=2.0)
        self.mark_stop(0.6)


class Q44(DirFilm):
    """JM01 (B) Q44: 8 1/3 + 6 1/4 - 4 1/6 ÷ 2 1/12 = 12 7/12 — BODMAS split + cross-cancel = 2."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q44: Mixed Fractions")

        head = self.lbl("BODMAS: Division Block FIRST!", 57.0, 12.5, AMBER, 5.1)

        # Left Addition block & Right Division block
        bAdd = self.box(10.0, 20.0, 42.0, 46.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        tA1 = self.lbl("Addition Block", 31.0, 26.0, BLUE, 4.6)
        tA2 = self.tex_at(r"8\frac{1}{3} + 6\frac{1}{4}", 31.0, 36.0, INK, 4.2, max_w=38.0)

        tMin = self.lbl("−", 56.5, 43.0, RED, 7.2)

        bDiv = self.box(61.0, 20.0, 42.0, 46.0, "#fff4d9", AMBER, fop=0.95, sw=1.7)
        tD1 = self.lbl("Division (FIRST!)", 82.0, 26.0, AMBER, 4.5)
        tD2 = self.tex_at(r"4\frac{1}{6} \div 2\frac{1}{12}", 82.0, 36.0, INK, 4.1, max_w=38.0)

        # Slide 1: Split & evaluate Division block first!
        self.add(head, bAdd, tA1, tA2, tMin, bDiv, tD1, tD2)
        tD3 = self.tex_at(r"= \frac{25}{6} \times \frac{12}{25}", 82.0, 47.5, AMBER, 3.9, max_w=38.0)
        tD4 = self.lbl("= 2 (exact!)", 82.0, 58.5, GREEN, 5.0)
        self.play(FadeIn(tD3, tD4), run_time=0.7)
        self.step_line("1. Divide FIRST:", AMBER, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"\frac{25}{6} \times \frac{12}{25} = 2", GREEN, size=4.8, gap=3.2)
        self.mark_stop(0.4)

        # Slide 2: Add first two terms
        tA3 = self.tex_at(r"= 8\frac{4}{12} + 6\frac{3}{12}", 31.0, 47.5, INK, 3.9, max_w=38.0)
        tA4 = self.tex_at(r"= 14\frac{7}{12}", 31.0, 58.5, BLUE, 4.7, max_w=38.0)
        self.play(FadeIn(tA3, tA4), run_time=0.65)
        self.step_line("2. Add left terms:", BLUE, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"8\frac{4}{12} + 6\frac{3}{12} = 14\frac{7}{12}", BLUE, size=4.5, gap=3.4)
        self.mark_stop()

        # Slide 3: Subtract 2 -> 12 7/12!
        bEnd = self.box(14.0, 72.0, 84.0, 23.0, "#dff3e6", GREEN, fop=0.95, sw=1.7)
        tEnd1 = self.tex_at(r"14\frac{7}{12} - 2 = 12\frac{7}{12}", 56.0, 80.5, GREEN, 5.2, max_w=78.0)
        tEnd2 = self.lbl("(25 cancels 25 and 12 ÷ 6 = 2!)", 56.0, 90.0, "#126836", 4.1, bold=False)
        self.play(FadeIn(bEnd, tEnd1, tEnd2), run_time=0.65)
        self.step_line("3. Subtract 2:", GREEN, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"14\frac{7}{12} - 2 = 12\frac{7}{12}", RED, size=5.0, gap=2.0)
        self.mark_stop(0.6)


class Q46(DirFilm):
    """JM01 (B) Q46(a): Wan Chai hourly temperature from 27°C noon -> 9 p.m."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q46: Hourly Temp")

        deltas = [0, 1, 3, 2, 0, -1, -2, -3, -3, -5]
        temps = []
        cur = 27
        for d in deltas:
            cur += d
            temps.append(cur)

        gx, gy, gw, gh = 16.0, 20.0, 88.0, 64.0
        X = lambda i: gx + (i / 9.0) * gw
        Y = lambda t: gy + ((35.0 - t) / 18.0) * gh

        axes = VGroup(
            Line(self.P(gx, gy), self.P(gx, gy + gh), color=INK, stroke_width=self.w(1.2)),
            Line(self.P(gx, gy + gh), self.P(gx + gw, gy + gh), color=INK, stroke_width=self.w(1.2)),
        )
        grid = VGroup()
        for tv in [20, 24, 28, 32]:
            grid.add(Line(self.P(gx, Y(tv)), self.P(gx + gw, Y(tv)), color="#e4ddd0", stroke_width=0.9))
            grid.add(self.lbl(f"{tv}°", gx - 6.0, Y(tv), "#5b6474", 4.3, bold=False))
        for i, lb in [(0, "12p"), (3, "3p"), (5, "5p"), (8, "8p"), (9, "9p")]:
            grid.add(self.lbl(lb, X(i), gy + gh + 5.5, "#5b6474", 4.3, bold=False))
        head = self.lbl("Wan Chai Temperature (°C)", 60.0, 12.0, INK, 5.4)

        d0 = Dot(self.P(X(0), Y(27)), radius=0.085, color=BLUE).set_z_index(Z_MARK)
        v0 = self.lbl("27°", X(0) + 5.5, Y(27) + 4.5, BLUE, 4.6)
        self.add(grid, axes, head, d0, v0)
        self.step_line("Noon start = 27°C", BLUE, size=5.1, bold=True, dy=6.8)
        self.mark_stop(0.4)

        segs1 = VGroup(*[
            Line(self.P(X(i), Y(temps[i])), self.P(X(i + 1), Y(temps[i + 1])), color=BLUE, stroke_width=self.w(1.8))
            for i in range(5)
        ])
        dHi = Dot(self.P(X(3), Y(33)), radius=0.095, color=RED).set_z_index(Z_MARK + 1)
        vHi = self.lbl("High 33°", X(3) + 2.0, Y(33) - 5.2, RED, 4.7)
        d5 = Dot(self.P(X(5), Y(32)), radius=0.095, color=GREEN).set_z_index(Z_MARK + 1)
        v5 = self.lbl("5p: 32°", X(5) + 8.0, Y(32) - 4.5, GREEN, 4.6)
        self.play(Create(segs1), run_time=1.0)
        self.play(FadeIn(dHi, vHi, d5, v5), run_time=0.5)
        self.step_line("5 p.m.: 27+1+3+2+0−1", INK, size=4.8, dy=5.4)
        self.step_line("= 32°C", GREEN, size=5.4, bold=True, dy=7.0)
        self.mark_stop()

        segs2 = VGroup(*[
            Line(self.P(X(i), Y(temps[i])), self.P(X(i + 1), Y(temps[i + 1])), color=BLUE, stroke_width=self.w(1.8))
            for i in range(5, 9)
        ])
        d8 = Dot(self.P(X(8), Y(24)), radius=0.095, color=AMBER).set_z_index(Z_MARK + 1)
        v8 = self.lbl("8p: 24°", X(8) - 10.5, Y(24) + 3.5, AMBER, 4.6)
        d9 = Dot(self.P(X(9), Y(19)), radius=0.095, color=INK).set_z_index(Z_MARK + 1)
        v9 = self.lbl("Low 19°", X(9) - 15.0, Y(19) - 1.5, INK, 4.7)
        self.play(Create(segs2), run_time=0.95)
        self.play(FadeIn(d8, v8, d9, v9), run_time=0.5)
        self.step_line("8 p.m.: 32−2−3−3 = 24°C", AMBER, size=5.0, bold=True, dy=6.4)
        self.step_line("High = 33°C (3–4 p.m.)", RED, size=5.0, bold=True, dy=5.8)
        self.step_line("Low = 19°C (at 9 p.m.)", INK, size=5.0, bold=True)
        self.mark_stop(0.6)


class Q49(DirFilm):
    """JM01 (B) Q49 Challenge: Covers BOTH (a) = 11/15 AND (b) = 27/35 cleanly across slides."""

    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q49: Challenge (a) & (b)")

        # ---------------- PART (a) ----------------
        tTop = self.lbl("(a) Split into Left Term − Right Term", 58.0, 14.0, INK, 5.0)
        bL = self.box(10.0, 22.0, 44.0, 46.0, "#dbe8fb", BLUE, fop=0.9, sw=1.4)
        tL1 = self.lbl("Left Term", 32.0, 27.5, BLUE, 4.7)
        tL2 = self.tex_at(r"10\frac{1}{7} - 10\frac{4}{21}", 32.0, 38.0, INK, 4.0, max_w=40.0)
        tL3 = self.tex_at(r"\div \left(-\frac{5}{28}\right)", 32.0, 48.0, INK, 3.8, max_w=40.0)
        tMin = self.lbl("−", 58.0, 44.0, RED, 7.5)
        bR = self.box(62.0, 22.0, 42.0, 46.0, "#fbe0ec", PINK, fop=0.9, sw=1.4)
        tR1 = self.lbl("Right Term", 83.0, 27.5, PINK, 4.7)
        tR2 = self.tex_at(r"2 \div \left(-4\frac{2}{7}\right)", 83.0, 41.5, INK, 4.0, max_w=38.0)

        self.add(tTop, bL, tL1, tL2, tL3, tMin, bR, tR1, tR2)
        cA = []
        cA.append(self.step_line("(a) 1. Cancel 10s:", BLUE, size=4.6, bold=True, dy=5.0))
        cA.append(self.tex_line(r"10\frac{3}{21} - 10\frac{4}{21} = -\frac{1}{21}", INK, size=4.3, gap=3.0))
        self.mark_stop(0.4)

        vL = self.tex_at(r"= +\frac{4}{15}", 32.0, 59.5, GREEN, 4.8)
        vR = self.tex_at(r"= -\frac{7}{15}", 83.0, 57.5, PINK, 4.8)
        self.play(FadeIn(vL, vR), run_time=0.65)
        cA.append(self.tex_line(r"\text{2. Left: } \left(-\frac{1}{21}\right)\!\left(-\frac{28}{5}\right) = \frac{4}{15}", GREEN, size=4.0, gap=2.6))
        cA.append(self.tex_line(r"\text{3. Right: } 2\!\left(-\frac{7}{30}\right) = -\frac{7}{15}", PINK, size=4.1, gap=3.2))
        self.mark_stop()

        bEnd = self.box(14.0, 74.0, 86.0, 22.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        tEnd = self.tex_at(r"\frac{4}{15} - \left(-\frac{7}{15}\right) = \frac{4}{15} + \frac{7}{15} = \frac{11}{15}", 57.0, 85.0, GREEN, 4.5, max_w=80.0)
        self.play(FadeIn(bEnd, tEnd), run_time=0.65)
        cA.append(self.tex_line(r"\text{4. } \frac{4}{15} + \frac{7}{15} = \frac{11}{15}", RED, size=4.9, gap=2.0))
        self.mark_stop()

        # ---------------- TRANSITION TO PART (b) ----------------
        partA = VGroup(tTop, bL, tL1, tL2, tL3, tMin, bR, tR1, tR2, vL, vR, bEnd, tEnd, *cA)
        self.play(FadeOut(partA), run_time=0.45)
        self._row_y = 21.0

        tTopB = self.lbl("(b) Left Bracket × Right Bracket", 58.0, 14.0, INK, 5.0)
        bLB = self.box(10.0, 22.0, 34.0, 44.0, "#fde4e1", RED, fop=0.92, sw=1.5)
        tLB1 = self.lbl("Left Bracket", 27.0, 28.5, RED, 4.7)
        tLB2 = self.lbl("(−2) − (−1)", 27.0, 38.5, INK, 4.6, bold=False)
        tLB3 = self.lbl("= −2 + 1 = −1", 27.0, 51.5, RED, 4.4)

        tMul = self.lbl("×", 49.0, 44.0, INK, 7.0)

        bRB = self.box(54.0, 22.0, 50.0, 46.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        tRB1 = self.lbl("Right Bracket", 79.0, 27.5, BLUE, 4.6)
        tRB2 = self.tex_at(r"\left(-\frac{5}{14}\right) \div \left(-\frac{25}{6}\right) - \frac{6}{7}", 79.0, 38.0, INK, 3.6, max_w=46.0)
        tRB3 = self.tex_at(r"= \frac{3}{35} - \frac{30}{35}", 79.0, 48.5, BLUE, 4.1, max_w=46.0)
        tRB4 = self.tex_at(r"= -\frac{27}{35}", 79.0, 59.5, RED, 4.6)

        self.play(FadeIn(tTopB, bLB, tLB1, tLB2, tLB3, tMul, bRB, tRB1, tRB2), run_time=0.65)
        self.step_line("(b) 1. Left bracket:", RED, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"(-2) - (-1) = -1", RED, size=4.7, gap=3.2)
        self.mark_stop()

        self.play(FadeIn(tRB3, tRB4), run_time=0.65)
        self.step_line("2. Divide in right [ ]:", BLUE, size=4.6, bold=True, dy=5.0)
        self.tex_line(r"\left(-\frac{5}{14}\right)\!\left(-\frac{6}{25}\right) = \frac{3}{35}", BLUE, size=4.1, gap=2.6)
        self.tex_line(r"\text{3. } \frac{3}{35} - \frac{30}{35} = -\frac{27}{35}", RED, size=4.3, gap=3.2)
        self.mark_stop()

        bEndB = self.box(16.0, 74.0, 82.0, 22.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        tEndB = self.tex_at(r"(-1) \times \left(-\frac{27}{35}\right) = +\frac{27}{35}", 57.0, 85.0, GREEN, 5.0, max_w=76.0)
        self.play(FadeIn(bEndB, tEndB), run_time=0.65)
        self.tex_line(r"\text{4. } (-1) \times \left(-\frac{27}{35}\right)", GREEN, size=4.3, gap=2.0)
        self.tex_line(r"\therefore \text{Answer} = \frac{27}{35}", GREEN, size=5.2, gap=2.0)
        self.mark_stop(0.6)
