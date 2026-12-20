"""White-background 4-act Manim guides for S2 JM12 (C) Identities and Factorization.

Scenes:
  - Q22: 4(5n - 1/6)^2 -> expand inner square, distribute 4 & collide_cancel 4/6 and 4/36
  - Q59: (x-1)(x+1)(x^2+1) -> cascading difference-of-squares chain x^2-1 -> x^4-1
  - Q76: 25(p+2q)^2 - 16(q-p)^2 -> bracket split, sign-flip -4(q-p), pull hidden 3
  - Q81: 100y^2 - 60y + 9 - 4z^2 -> 3+1 grouping -> (10y-3)^2 - (2z)^2 -> split
"""

from manim import (
    ArcBetweenPoints,
    Circle,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    MoveAlongPath,
    ReplacementTransform,
)

from anim_fx import AMBER, CORAL, TEAL, VIOLET, collide_cancel, make_badge, shatter_ring
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q22(Jm10cFilm):
    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q22: Fraction Cancel")

        b0 = make_badge(self, r"4\left(5n - \frac{1}{6}\right)^2", 56, 25, 58, 16, "#eff6ff", BLUE, INK, size=4.8, sw=2.0)
        self.play(FadeIn(b0), run_time=0.4)
        self.step_line("Expand inside first:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"4\left(25n^2 - \frac{5}{3}n + \frac{1}{36}\right)", BLUE, size=3.9, gap=2.6)
        self.mark_stop(0.35)

        # Distribute 4 and cancel 4 with 36!
        b1 = make_badge(self, r"4(25n^2) = 100n^2", 56, 46, 68, 11, "#dbeafe", BLUE, BLUE, size=4.4, sw=1.8)
        b2 = make_badge(self, r"4\left(-\frac{5}{3}n\right) = -\frac{20}{3}n", 56, 60, 68, 12, "#fffbeb", AMBER, INK, size=4.3, sw=1.8)
        self.play(GrowFromCenter(b1), GrowFromCenter(b2), run_time=0.55)
        self.step_line("Reduce 4 and 36:", CORAL, size=4.0, bold=True, dy=4.8)

        n4 = self.tex_at(r"4", 36, 75, CORAL, 5.0, max_w=10)
        mul = self.tex_at(r"\times \frac{1}{36}", 58, 75, INK, 4.8, max_w=24)
        self.play(FadeIn(n4, mul), run_time=0.3)
        collide_cancel(self, n4, mul, result_tex=r"\frac{1}{9}", result_color=GREEN, size=4.6, mid_pt=self.P(48, 75), result_pos=self.P(80, 75))
        self.tex_line(r"100n^2 - \frac{20}{3}n + \frac{1}{9}", GREEN, size=4.0, gap=2.6)
        self.mark_stop(0.55)


class Q59(Jm10cFilm):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q59: Cascade Chain")

        c1 = make_badge(self, r"(x-1)", 22, 34, 24, 14, "#eff6ff", BLUE, BLUE, size=4.8, sw=2.0)
        c2 = make_badge(self, r"(x+1)", 50, 34, 24, 14, "#eff6ff", BLUE, BLUE, size=4.8, sw=2.0)
        c3 = make_badge(self, r"(x^2+1)", 82, 34, 28, 14, "#fffbeb", AMBER, AMBER, size=4.8, sw=2.0)
        self.play(FadeIn(c1, c2, c3), run_time=0.45)
        self.step_line("Step 1: Pair first two:", BLUE, size=4.0, bold=True, dy=4.8)
        self.mark_stop(0.35)

        # Collide (x-1) and (x+1) into (x^2-1)
        self.play(Indicate(c1, color=BLUE), Indicate(c2, color=BLUE), run_time=0.35)
        p_mid = self.P(36, 56)
        self.play(
            MoveAlongPath(c1, ArcBetweenPoints(c1.get_center(), p_mid, angle=0.5)),
            MoveAlongPath(c2, ArcBetweenPoints(c2.get_center(), p_mid, angle=-0.5)),
            run_time=0.55,
        )
        m1 = make_badge(self, r"(x^2-1)", 36, 56, 30, 14, "#dbeafe", BLUE, BLUE, size=5.0, sw=2.2)
        shatter_ring(self, Circle(radius=0.42, color=BLUE, stroke_width=3.0).move_to(p_mid), flash_color=BLUE)
        self.play(FadeOut(c1, c2), GrowFromCenter(m1), run_time=0.4)
        self.tex_line(r"= (x^2 - 1)(x^2 + 1)", BLUE, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        # Step 2: Slam (x^2-1) and (x^2+1) into x^4 - 1
        self.step_line("Step 2: Apply again:", GREEN, size=4.0, bold=True, dy=4.8)
        p_end = self.P(56, 78)
        self.play(
            MoveAlongPath(m1, ArcBetweenPoints(m1.get_center(), p_end, angle=0.4)),
            MoveAlongPath(c3, ArcBetweenPoints(c3.get_center(), p_end, angle=-0.4)),
            run_time=0.55,
        )
        ans = make_badge(self, r"x^4 - 1", 56, 78, 42, 16, "#dff3e6", GREEN, GREEN, size=5.8, sw=2.4)
        shatter_ring(self, Circle(radius=0.55, color=GREEN, stroke_width=3.0).move_to(p_end), flash_color=GREEN)
        self.play(FadeOut(m1, c3), GrowFromCenter(ans), Flash(p_end, color=GREEN, num_lines=12), run_time=0.5)
        self.tex_line(r"= x^4 - 1", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.55)


class Q76(Jm10cFilm):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q76: Brackets & Trap")

        a_box = make_badge(self, r"A = 5(p+2q) = 5p+10q", 56, 24, 86, 12, "#eff6ff", BLUE, BLUE, size=4.1, sw=2.0)
        b_box = make_badge(self, r"B = 4(q-p) = 4q-4p", 56, 39, 86, 12, "#fff1f2", CORAL, CORAL, size=4.1, sw=2.0)
        self.play(FadeIn(a_box, b_box), run_time=0.45)
        self.step_line("Rewrite as A^2 - B^2:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"[A + B][A - B]", INK, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        sum_b = make_badge(self, r"A + B = p + 14q", 56, 55, 76, 12, "#dbeafe", BLUE, INK, size=4.4, sw=1.8)
        dif_b = make_badge(self, r"A - B = (5p+10q)-(4q-4p) = 9p+6q", 56, 70, 92, 12, "#ffe4e6", CORAL, CORAL, size=3.6, sw=2.0)
        self.step_line("Flip -4(q-p) signs:", CORAL, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(sum_b), run_time=0.4)
        shatter_ring(self, Circle(radius=0.35, color=CORAL, stroke_width=3.0).move_to(self.P(82, 70)), flash_color=CORAL)
        self.play(GrowFromCenter(dif_b), run_time=0.5)
        self.tex_line(r"(p+14q)(9p+6q)", AMBER, size=3.9, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"3(p + 14q)(3p + 2q)", 56, 86, 80, 14, "#dff3e6", GREEN, GREEN, size=4.7, sw=2.2)
        self.step_line("Pull out hidden 3:", GREEN, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 86), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"= 3(p+14q)(3p+2q)", GREEN, size=3.8, gap=2.6)
        self.mark_stop(0.55)


class Q81(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q81: 3+1 Grouping")

        # Highlight 3+1 grouping
        g3 = make_badge(self, r"100y^2 - 60y + 9", 40, 30, 56, 15, "#eff6ff", BLUE, BLUE, size=4.6, sw=2.2)
        g1 = make_badge(self, r"-4z^2", 84, 30, 26, 15, "#fff1f2", CORAL, CORAL, size=4.6, sw=2.2)
        self.play(FadeIn(g3, g1), run_time=0.45)
        self.step_line("Group first 3 terms:", BLUE, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"(10y)^2 - 2(10y)(3) + 3^2", BLUE, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        # Collapse both into A^2 - B^2
        s3 = make_badge(self, r"(10y - 3)^2", 40, 56, 44, 15, "#dbeafe", BLUE, BLUE, size=4.8, sw=2.2)
        s1 = make_badge(self, r"-(2z)^2", 84, 56, 26, 15, "#ffe4e6", CORAL, CORAL, size=4.8, sw=2.2)
        self.step_line("Perfect square - square:", AMBER, size=3.9, bold=True, dy=4.8)
        self.play(GrowFromCenter(s3), GrowFromCenter(s1), run_time=0.55)
        self.tex_line(r"= (10y - 3)^2 - (2z)^2", AMBER, size=3.9, gap=2.6)
        self.mark_stop(0.35)

        # Split via A^2 - B^2
        ans = make_badge(self, r"(10y + 2z - 3)(10y - 2z - 3)", 56, 82, 90, 15, "#dff3e6", GREEN, GREEN, size=4.2, sw=2.2)
        self.step_line("Split A^2 - B^2:", GREEN, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 82), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"= (10y+2z-3)(10y-2z-3)", GREEN, size=3.4, gap=2.6)
        self.mark_stop(0.55)
