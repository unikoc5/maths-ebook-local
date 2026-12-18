"""White-background Manim MathTex solution guides for S1 JM10 (A) Simple Polynomials.

All math expressions use real LaTeX (MathTex) with stacked fractions and clear
student-friendly explanations.

Scenes (coexisting alongside interactive widgets):
  - Q6:  y^5 * 3y^3 = 3y^8 (add indices for same base)
  - Q21: (-24y^12) / (-4y^9) = 6y^3 (cancel signs & subtract indices)
  - Q26: (22y^4z^4) / (-11yz^3) = -2y^3z (2-variable fraction cancel)
  - Q35: (2x^2y^3)^3 = 8x^6y^9 (distribute outer power to every factor)
  - Q48: (5m^4n^3 * (-9n^7m^2)) / (-3m^8n) = 15n^9 / m^2 (top vs bottom winners)
  - Q63: (2x^4)^8 / (2y^3)^2 / (-y)^5 = -64x^32 / y^11 (fraction tower & sign)
"""

from manim import FadeIn

from guide import AMBER, BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q6(Jm10cFilm):
    """JM10 (A) Q6: y^5 * 3y^3 = 3y^8."""

    PAGE = 1

    def construct(self):
        super().construct()
        self.title_card("Q6: Same-Base Product")

        b1 = self.box(10.0, 20.0, 94.0, 20.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.4)
        t1 = self.tex_at(r"y^5 \times 3y^3", 57.0, 30.0, INK, 6.0, max_w=86.0)
        self.add(b1, t1)
        self.step_line("Separate coefficient & base:", INK, size=4.5, bold=True, dy=5.4)
        self.tex_line(r"= 3 \times (y^5 \times y^3)", BLUE, size=4.8, gap=3.4)
        self.mark_stop(0.4)

        b2 = self.box(10.0, 46.0, 94.0, 22.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        t2 = self.tex_at(r"\underbrace{y\cdot y\cdot y\cdot y\cdot y}_{5} \;\times\; \underbrace{y\cdot y\cdot y}_{3} = y^{5+3}", 57.0, 57.0, BLUE, 4.2, max_w=86.0)
        self.play(FadeIn(b2, t2), run_time=0.65)
        self.step_line("Add indices (same base):", BLUE, size=4.5, bold=True, dy=5.2)
        self.tex_line(r"= 3 \times y^{5+3}", INK, size=5.0, gap=2.6)
        self.mark_stop()

        b3 = self.box(22.0, 74.0, 70.0, 18.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"= 3y^8", 57.0, 83.0, GREEN, 6.2, max_w=64.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.tex_line(r"\therefore\; 3y^8", GREEN, size=5.8, gap=2.6)
        self.mark_stop(0.6)


class Q21(Jm10cFilm):
    """JM10 (A) Q21: (-24y^12) / (-4y^9) = 6y^3."""

    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q21: Divide & Cancel")

        b1 = self.box(10.0, 18.0, 94.0, 22.0, "#fde4e1", RED, fop=0.92, sw=1.4)
        t1 = self.tex_at(r"\frac{-24y^{12}}{-4y^9}", 57.0, 29.0, RED, 6.0, max_w=86.0)
        self.add(b1, t1)
        self.step_line("1. Signs cancel (− ÷ − = +):", RED, size=4.4, bold=True, dy=5.2)
        self.tex_line(r"= \frac{24}{4}\, y^{12-9}", INK, size=5.0, gap=3.2)
        self.mark_stop(0.4)

        b2 = self.box(10.0, 46.0, 94.0, 22.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        t2 = self.tex_at(r"\frac{24}{4} = 6 \qquad y^{12-9} = y^3", 57.0, 57.0, BLUE, 4.9, max_w=86.0)
        self.play(FadeIn(b2, t2), run_time=0.65)
        self.step_line("2. Divide numbers, subtract indices:", BLUE, size=4.2, bold=True, dy=5.2)
        self.tex_line(r"= 6 \times y^{12-9}", BLUE, size=4.8, gap=2.8)
        self.mark_stop()

        b3 = self.box(22.0, 74.0, 70.0, 18.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"= 6y^3", 57.0, 83.0, GREEN, 6.2, max_w=64.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.tex_line(r"\therefore\; 6y^3", GREEN, size=5.8, gap=2.6)
        self.mark_stop(0.6)


class Q26(Jm10cFilm):
    """JM10 (A) Q26: (22y^4z^4) / (-11yz^3) = -2y^3z."""

    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q26: Two-Variable Division")

        b1 = self.box(10.0, 18.0, 94.0, 21.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.4)
        t1 = self.tex_at(r"(22y^4z^4) \div (-11yz^3)", 57.0, 28.5, INK, 4.8, max_w=86.0)
        self.add(b1, t1)
        self.step_line("Write as a single fraction:", INK, size=4.4, bold=True, dy=5.2)
        self.tex_line(r"= -\frac{22y^4z^4}{11y^1z^3}", BLUE, size=4.9, gap=3.4)
        self.mark_stop(0.4)

        b2 = self.box(10.0, 45.0, 94.0, 23.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        t2 = self.tex_at(r"-\frac{22}{11} = -2,\quad y^{4-1} = y^3,\quad z^{4-3} = z", 57.0, 56.5, BLUE, 4.0, max_w=86.0)
        self.play(FadeIn(b2, t2), run_time=0.65)
        self.step_line("Subtract each variable's index:", BLUE, size=4.3, bold=True, dy=5.2)
        self.tex_line(r"= -2\,y^{4-1}\,z^{4-3}", INK, size=4.8, gap=2.6)
        self.mark_stop()

        b3 = self.box(20.0, 74.0, 74.0, 18.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"= -2y^3z", 57.0, 83.0, GREEN, 6.0, max_w=68.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.tex_line(r"\therefore\; -2y^3z", GREEN, size=5.6, gap=2.6)
        self.mark_stop(0.6)


class Q35(Jm10cFilm):
    """JM10 (A) Q35: (2x^2y^3)^3 = 8x^6y^9."""

    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q35: Power of a Product")

        b1 = self.box(10.0, 18.0, 94.0, 20.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.4)
        t1 = self.tex_at(r"(2x^2y^3)^3", 57.0, 28.0, INK, 6.2, max_w=86.0)
        self.add(b1, t1)
        self.step_line("Apply outer power 3 to ALL factors:", INK, size=4.3, bold=True, dy=5.2)
        self.tex_line(r"= 2^3 \times (x^2)^3 \times (y^3)^3", BLUE, size=4.6, gap=3.2)
        self.mark_stop(0.4)

        b2 = self.box(10.0, 44.0, 94.0, 24.0, "#fef2dc", AMBER, fop=0.95, sw=1.5)
        t2 = self.tex_at(r"2^3 = 8,\quad x^{2\times 3} = x^6,\quad y^{3\times 3} = y^9", 57.0, 56.0, AMBER, 4.2, max_w=86.0)
        self.play(FadeIn(b2, t2), run_time=0.65)
        self.step_line("Multiply indices: (x^a)^b = x^(ab)", AMBER, size=4.1, bold=True, dy=5.2)
        self.tex_line(r"= 8 \times x^{2\times 3} \times y^{3\times 3}", INK, size=4.5, gap=2.8)
        self.mark_stop()

        b3 = self.box(20.0, 74.0, 74.0, 18.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"= 8x^6y^9", 57.0, 83.0, GREEN, 6.0, max_w=68.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.tex_line(r"\therefore\; 8x^6y^9", GREEN, size=5.6, gap=2.6)
        self.mark_stop(0.6)


class Q48(Jm10cFilm):
    """JM10 (A) Q48: (5m^4n^3 * (-9n^7m^2)) / (-3m^8n) = 15n^9 / m^2."""

    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q48: Top vs Bottom")

        b1 = self.box(8.0, 17.0, 98.0, 22.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.4)
        t1 = self.tex_at(r"\frac{5m^4n^3 \times (-9n^7m^2)}{-3m^8n}", 57.0, 28.0, INK, 4.7, max_w=90.0)
        self.add(b1, t1)
        self.step_line("1. Combine numerator first:", INK, size=4.4, bold=True, dy=5.0)
        self.tex_line(r"= \frac{-45m^6n^{10}}{-3m^8n}", BLUE, size=5.0, gap=3.4)
        self.mark_stop(0.4)

        b2 = self.box(8.0, 44.0, 98.0, 24.0, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        t2a = self.tex_at(r"\frac{-45}{-3} = +15 \qquad n^{10-1} = n^9\;\text{(top)}", 57.0, 51.5, BLUE, 4.1, max_w=90.0)
        t2b = self.tex_at(r"\frac{m^6}{m^8} = \frac{1}{m^{8-6}} = \frac{1}{m^2}\;\text{(bottom!)}", 57.0, 61.5, RED, 4.1, max_w=90.0)
        self.play(FadeIn(b2, t2a, t2b), run_time=0.7)
        self.step_line("2. Larger index keeps the base:", BLUE, size=4.2, bold=True, dy=5.0)
        self.tex_line(r"= 15 \cdot \frac{n^{10-1}}{m^{8-6}}", INK, size=4.9, gap=3.0)
        self.mark_stop()

        b3 = self.box(20.0, 74.0, 74.0, 19.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"= \frac{15n^9}{m^2}", 57.0, 83.5, GREEN, 5.8, max_w=68.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.tex_line(r"\therefore\; \frac{15n^9}{m^2}", GREEN, size=5.6, gap=2.6)
        self.mark_stop(0.6)


class Q63(Jm10cFilm):
    """JM10 (A) Q63: (2x^4)^8 / (2y^3)^2 / (-y)^5 = -64x^32 / y^11."""

    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q63: Fraction Tower")

        b1 = self.box(8.0, 17.0, 98.0, 21.0, "#ffffff", "#dfd7c8", fop=1.0, sw=1.4)
        t1 = self.tex_at(r"(2x^4)^8 \div (2y^3)^2 \div (-y)^5", 57.0, 27.5, INK, 4.5, max_w=90.0)
        self.add(b1, t1)
        self.step_line("1. Expand every bracket:", INK, size=4.4, bold=True, dy=5.0)
        self.tex_line(r"= \frac{2^8 x^{32}}{2^2 y^6} \times \left(-\frac{1}{y^5}\right)", BLUE, size=4.5, gap=3.4)
        self.mark_stop(0.4)

        b2 = self.box(8.0, 44.0, 98.0, 24.0, "#fde4e1", RED, fop=0.92, sw=1.5)
        t2a = self.tex_at(r"(-y)^5 = -y^5\;\text{(odd power} \Rightarrow -\text{)}", 57.0, 51.5, RED, 4.0, max_w=90.0)
        t2b = self.tex_at(r"2^{8-2} = 2^6 = 64,\qquad y^6 \cdot y^5 = y^{11}", 57.0, 61.5, INK, 4.1, max_w=90.0)
        self.play(FadeIn(b2, t2a, t2b), run_time=0.7)
        self.step_line("2. Combine sign, 2's & y's:", RED, size=4.2, bold=True, dy=5.0)
        self.tex_line(r"= -2^{8-2} \cdot \frac{x^{32}}{y^{6+5}}", INK, size=4.8, gap=3.0)
        self.mark_stop()

        b3 = self.box(18.0, 74.0, 78.0, 19.0, "#dff3e6", GREEN, fop=0.95, sw=1.6)
        t3 = self.tex_at(r"= -\frac{64x^{32}}{y^{11}}", 57.0, 83.5, GREEN, 5.6, max_w=72.0)
        self.play(FadeIn(b3, t3), run_time=0.6)
        self.tex_line(r"\therefore\; -\frac{64x^{32}}{y^{11}}", GREEN, size=5.4, gap=2.6)
        self.mark_stop(0.6)
