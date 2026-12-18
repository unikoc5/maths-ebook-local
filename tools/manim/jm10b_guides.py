"""White-background Manim MathTex solution guides for S1 JM10 (B) Simple Polynomials.

All math expressions use real LaTeX (MathTex) with stacked fractions and clear
student-friendly explanations.

Scenes (coexisting alongside interactive widgets):
  - Q1:  Classifying polynomials & computing 4^-3 + 6^2 - 2^-1 = 2273/64
  - Q9:  Why -(-2)^2 = -4 (NOT +4) in -x^2 + 5 - 6x = 13
  - Q12: Fraction substitution 8xy^3 - 4/5 y^2 + 2/3 x^3y + 16 = -3094
  - Q19: 3-bracket sign flip & gh^2 cancellation -> 6g^2 - 3h^2
  - Q29: Animated 2x2 area box for (x + 1)(x + 5) = x^2 + 6x + 5
  - Q39: Animated 3x2 multiplication matrix for (a^2 - 3a - 1)(2a + 1) = 2a^3 - 5a^2 - 5a - 1
"""

from manim import Create, Dot, FadeIn, Line, Polygon, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK
from jm10c_guides import Jm10cFilm


class Q1(Jm10cFilm):
    """JM10 (B) Q1: Spotting polynomials vs constants & fraction coefficients."""

    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q1: Polynomial Check")

        b1 = self.box(10.0, 18.0, 94.0, 22.0, "#dff3e6", GREEN, fop=0.92, sw=1.5)
        t1 = self.tex_at(r"\frac{x^2}{2} + 3x - \frac{2y^2}{5} + \frac{6}{7}\;\; (\checkmark\text{ Yes})", 57.0, 29.0, GREEN, 4.4, max_w=86.0)
        self.add(b1, t1)
        self.step_line("Polynomial rules:", INK, size=4.6, bold=True, dy=5.0)
        self.step_line("1. Has variable(s)", GREEN, size=4.4, dy=4.8)
        self.step_line("2. Whole-number powers", GREEN, size=4.4, dy=4.8)
        self.step_line("3. Constant denominators", GREEN, size=4.4, dy=5.8)
        self.mark_stop(0.4)

        b2 = self.box(10.0, 45.0, 94.0, 24.0, "#fde4e1", RED, fop=0.92, sw=1.5)
        t2 = self.tex_at(r"4^{-3} + 6^2 - 2^{-1}\;\; (\times\text{ No!})", 57.0, 57.0, RED, 4.6, max_w=86.0)
        self.play(FadeIn(b2, t2), run_time=0.6)
        self.step_line("Watch Row 6 (no variable):", RED, size=4.4, bold=True, dy=5.0)
        self.tex_line(r"\frac{1}{64} + 36 - \frac{1}{2} = \frac{1 + 2304 - 32}{64}", RED, size=4.0, gap=2.4)
        self.tex_line(r"= \frac{2273}{64}\;\; (1\text{ term})", RED, size=4.5, gap=4.0)
        self.mark_stop()

        b3 = self.box(10.0, 74.0, 94.0, 22.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        t3 = self.tex_at(r"x^2:\;\frac{1}{2},\;\; x:\;3,\;\; y^2:\;-\frac{2}{5},\;\; c:\;\frac{6}{7}", 57.0, 85.0, BLUE, 4.3, max_w=86.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.step_line("Row 7 coefficients:", BLUE, size=4.5, bold=True, dy=5.0)
        self.tex_line(r"x^2:\;\frac{1}{2},\;\; y^2:\;-\frac{2}{5}", BLUE, size=4.6, gap=2.0)
        self.tex_line(r"\therefore \text{4 terms, const } \frac{6}{7}", GREEN, size=4.6, gap=2.0)
        self.mark_stop(0.6)


class Q9(Jm10cFilm):
    """JM10 (B) Q9: Why -(-2)^2 = -4 (NOT +4) in -x^2 + 5 - 6x = 13."""

    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q9: Sign Trap!")

        b1 = self.box(10.0, 18.0, 94.0, 20.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.4)
        t1 = self.tex_at(r"-x^2 + 5 - 6x \quad\text{at } x = -2", 57.0, 28.0, INK, 4.8, max_w=86.0)
        self.add(b1, t1)
        self.step_line("Always plug x inside ( ):", INK, size=4.5, bold=True, dy=5.4)
        self.tex_line(r"= -(-2)^2 + 5 - 6(-2)", INK, size=4.6, gap=3.4)
        self.mark_stop(0.4)

        b2 = self.box(10.0, 44.0, 94.0, 26.0, "#fde4e1", RED, fop=0.92, sw=1.5)
        t2a = self.lbl("Square FIRST, then keep the minus!", 57.0, 51.5, RED, 4.2)
        t2b = self.tex_at(r"-(-2)^2 = -(+4) = -4", 57.0, 62.5, RED, 5.0, max_w=86.0)
        self.play(FadeIn(b2, t2a, t2b), run_time=0.65)
        self.tex_line(r"-(-2)^2 = -(+4) = -4", RED, size=4.6, gap=2.6)
        self.tex_line(r"-6(-2) = +12", BLUE, size=4.8, gap=3.8)
        self.mark_stop()

        b3 = self.box(16.0, 76.0, 82.0, 18.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"-4 + 5 + 12 = 13", 57.0, 85.0, GREEN, 5.4, max_w=76.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.step_line("Combine all terms:", GREEN, size=4.6, bold=True, dy=5.2)
        self.tex_line(r"= -4 + 5 + 12", INK, size=4.8, gap=2.2)
        self.tex_line(r"\therefore = 13", GREEN, size=5.5, gap=2.0)
        self.mark_stop(0.6)


class Q12(Jm10cFilm):
    """JM10 (B) Q12: 8xy^3 - (4/5)y^2 + (2/3)x^3y + 16 at x=-3, y=5 -> -3094."""

    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q12: Term Breakdown")

        bTop = self.box(8.0, 16.0, 98.0, 20.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.3)
        tTop = self.tex_at(r"8xy^3 - \frac{4}{5}y^2 + \frac{2}{3}x^3y + 16", 57.0, 26.0, INK, 4.9, max_w=92.0)
        self.add(bTop, tTop)
        self.tex_line(r"\text{Substitute } x = -3,\; y = 5", INK, size=4.5, gap=3.0)
        self.mark_stop(0.4)

        b1 = self.box(10.0, 41.0, 94.0, 14.0, "#dbe8fb", BLUE, fop=0.92, sw=1.3)
        t1 = self.tex_at(r"8(-3)(5)^3 = 8(-3)(125) = -3000", 57.0, 48.0, BLUE, 4.1, max_w=88.0)
        b2 = self.box(10.0, 58.0, 94.0, 14.0, "#fbe0ec", PINK, fop=0.92, sw=1.3)
        t2 = self.tex_at(r"-\frac{4}{5}(5)^2 = -\frac{4}{5}(25) = -20", 57.0, 65.0, PINK, 4.2, max_w=88.0)
        b3 = self.box(10.0, 75.0, 94.0, 14.0, "#fff4d9", AMBER, fop=0.92, sw=1.3)
        t3 = self.tex_at(r"+\frac{2}{3}(-3)^3(5) = \frac{2}{3}(-27)(5) = -90", 57.0, 82.0, AMBER, 3.9, max_w=88.0)

        self.play(FadeIn(b1, t1), run_time=0.55)
        self.tex_line(r"= -3000", BLUE, size=4.9, gap=2.4)
        self.play(FadeIn(b2, t2), run_time=0.55)
        self.tex_line(r"- 20", PINK, size=4.9, gap=2.4)
        self.play(FadeIn(b3, t3), run_time=0.55)
        self.tex_line(r"- 90 + 16", AMBER, size=4.9, gap=3.8)
        self.mark_stop()

        self.step_line("Sum all 4 terms:", GREEN, size=4.6, bold=True, dy=5.4)
        self.tex_line(r"= -3110 + 16", INK, size=4.8, gap=2.4)
        self.tex_line(r"\therefore = -3094", GREEN, size=5.5, gap=2.0)
        self.mark_stop(0.6)


class Q19(Jm10cFilm):
    """JM10 (B) Q19: (3gh^2 + 5g^2) - (4h^2 - g^2) + (h^2 - 3gh^2) = 6g^2 - 3h^2."""

    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q19: Cancel Like Terms")

        b1 = self.box(8.0, 16.0, 98.0, 18.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.3)
        t1 = self.tex_at(r"(3gh^2 + 5g^2) - (4h^2 - g^2) + (h^2 - 3gh^2)", 57.0, 25.0, INK, 4.0, max_w=92.0)
        self.add(b1, t1)
        self.step_line("1. Flip middle bracket:", RED, size=4.5, bold=True, dy=5.0)
        self.tex_line(r"-(4h^2 - g^2) = -4h^2 + g^2", RED, size=4.4, gap=3.4)
        self.mark_stop(0.4)

        bA = self.box(8.0, 41.0, 30.0, 28.0, "#dbe8fb", BLUE, fop=0.92, sw=1.4)
        tA1 = self.tex_at(r"gh^2", 23.0, 48.0, BLUE, 4.4)
        tA2 = self.tex_at(r"3 - 3 = 0", 23.0, 60.0, INK, 4.0)

        bB = self.box(42.0, 41.0, 30.0, 28.0, "#dff3e6", GREEN, fop=0.92, sw=1.4)
        tB1 = self.tex_at(r"g^2", 57.0, 48.0, GREEN, 4.4)
        tB2 = self.tex_at(r"5 + 1 = 6", 57.0, 60.0, INK, 4.0)

        bC = self.box(76.0, 41.0, 30.0, 28.0, "#fbe0ec", PINK, fop=0.92, sw=1.4)
        tC1 = self.tex_at(r"h^2", 91.0, 48.0, PINK, 4.4)
        tC2 = self.tex_at(r"-4 + 1 = -3", 91.0, 60.0, INK, 3.7)

        self.play(FadeIn(bA, tA1, tA2, bB, tB1, tB2, bC, tC1, tC2), run_time=0.7)
        self.step_line("2. Combine columns:", INK, size=4.5, bold=True, dy=5.0)
        self.tex_line(r"gh^2:\;\; 3 - 3 = 0", BLUE, size=4.6, gap=2.2)
        self.tex_line(r"g^2:\;\; 5 + 1 = 6g^2", GREEN, size=4.6, gap=2.2)
        self.tex_line(r"h^2:\;\; -4 + 1 = -3h^2", PINK, size=4.6, gap=3.8)
        self.mark_stop()

        bEnd = self.box(16.0, 77.0, 82.0, 17.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        tEnd = self.tex_at(r"= 6g^2 - 3h^2", 57.0, 85.5, GREEN, 5.4)
        self.play(FadeIn(bEnd, tEnd), run_time=0.6)
        self.tex_line(r"\therefore = 6g^2 - 3h^2", GREEN, size=5.3, gap=2.0)
        self.mark_stop(0.6)


class Q29(Jm10cFilm):
    """JM10 (B) Q29: Animated 2x2 area box for (x + 1)(x + 5) = x^2 + 6x + 5."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q29: Area Box")

        ox, oy, w1, w2, h1, h2 = 22.0, 24.0, 42.0, 36.0, 42.0, 22.0
        lx1 = self.tex_at(r"x", ox + w1 / 2, oy - 6.0, BLUE, 5.2)
        lx2 = self.tex_at(r"+5", ox + w1 + w2 / 2, oy - 6.0, AMBER, 5.0)
        ly1 = self.tex_at(r"x", ox - 7.0, oy + h1 / 2, BLUE, 5.2)
        ly2 = self.tex_at(r"+1", ox - 7.5, oy + h1 + h2 / 2, PINK, 5.0)

        b1 = self.box(ox, oy, w1, h1, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        t1 = self.tex_at(r"x^2", ox + w1 / 2, oy + h1 / 2, BLUE, 5.8)
        b2 = self.box(ox + w1, oy, w2, h1, "#fff4d9", AMBER, fop=0.92, sw=1.5)
        t2 = self.tex_at(r"5x", ox + w1 + w2 / 2, oy + h1 / 2, AMBER, 5.4)
        b3 = self.box(ox, oy + h1, w1, h2, "#fbe0ec", PINK, fop=0.92, sw=1.5)
        t3 = self.tex_at(r"x", ox + w1 / 2, oy + h1 + h2 / 2, PINK, 5.2)
        b4 = self.box(ox + w1, oy + h1, w2, h2, "#dff3e6", GREEN, fop=0.92, sw=1.5)
        t4 = self.tex_at(r"5", ox + w1 + w2 / 2, oy + h1 + h2 / 2, GREEN, 5.4)

        self.add(lx1, lx2, ly1, ly2)
        self.tex_line(r"(x + 1)(x + 5)", INK, size=5.0, gap=3.4)
        self.play(FadeIn(b1, t1, b2, t2), run_time=0.65)
        self.tex_line(r"= x(x + 5) = x^2 + 5x", BLUE, size=4.5, gap=2.8)
        self.mark_stop(0.4)

        self.play(FadeIn(b3, t3, b4, t4), run_time=0.65)
        self.tex_line(r"+ 1(x + 5) = + x + 5", PINK, size=4.5, gap=3.6)
        self.mark_stop()

        self.step_line("Combine like terms:", GREEN, size=4.6, bold=True, dy=5.4)
        self.tex_line(r"5x + x = 6x", AMBER, size=4.8, gap=2.8)
        self.tex_line(r"\therefore x^2 + 6x + 5", GREEN, size=5.4, gap=2.0)
        self.mark_stop(0.6)


class Q39(Jm10cFilm):
    """JM10 (B) Q39: 3x2 matrix for (a^2 - 3a - 1)(2a + 1) = 2a^3 - 5a^2 - 5a - 1."""

    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q39: 3x2 Matrix")

        ox, oy, cw, ch = 20.0, 26.0, 28.0, 26.0
        col_lbls = [r"a^2", r"-3a", r"-1"]
        row_lbls = [r"2a", r"+1"]
        for c, lb in enumerate(col_lbls):
            self.add(self.tex_at(lb, ox + c * cw + cw / 2, oy - 6.5, INK, 4.8))
        for r, lb in enumerate(row_lbls):
            self.add(self.tex_at(lb, ox - 8.0, oy + r * ch + ch / 2, INK, 4.8))

        data = [
            [(r"2a^3", "#dbe8fb", BLUE), (r"-6a^2", "#fff4d9", AMBER), (r"-2a", "#fbe0ec", PINK)],
            [(r"+a^2", "#fff4d9", AMBER), (r"-3a", "#fbe0ec", PINK), (r"-1", "#dff3e6", GREEN)],
        ]
        row1, row2 = VGroup(), VGroup()
        for c in range(3):
            t, bg, col = data[0][c]
            row1.add(self.box(ox + c * cw, oy, cw, ch, bg, col, fop=0.92, sw=1.4), self.tex_at(t, ox + c * cw + cw / 2, oy + ch / 2, col, 4.6))
            t2, bg2, col2 = data[1][c]
            row2.add(self.box(ox + c * cw, oy + ch, cw, ch, bg2, col2, fop=0.92, sw=1.4), self.tex_at(t2, ox + c * cw + cw / 2, oy + ch + ch / 2, col2, 4.6))

        self.tex_line(r"(a^2 - 3a - 1)(2a + 1)", INK, size=4.6, gap=3.0)
        self.play(FadeIn(row1), run_time=0.65)
        self.tex_line(r"\text{Row 1: } 2a^3 - 6a^2 - 2a", BLUE, size=4.3, gap=2.4)
        self.mark_stop(0.4)

        self.play(FadeIn(row2), run_time=0.65)
        self.tex_line(r"\text{Row 2: } + a^2 - 3a - 1", PINK, size=4.3, gap=3.6)
        self.mark_stop()

        self.step_line("Combine diagonals:", GREEN, size=4.5, bold=True, dy=5.0)
        self.tex_line(r"a^2:\;\; -6 + 1 = -5a^2", AMBER, size=4.6, gap=2.0)
        self.tex_line(r"a:\;\; -2 - 3 = -5a", PINK, size=4.6, gap=2.4)
        self.tex_line(r"\therefore 2a^3 - 5a^2 - 5a - 1", GREEN, size=4.8, gap=2.0)
        self.mark_stop(0.6)
