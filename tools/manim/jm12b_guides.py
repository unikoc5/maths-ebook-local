"""White-background 4-act Manim guides for S2 JM12 (B) Identities and Factorization.

Scenes:
  - Q30: 3(x^2-1)+Ax+15 == (B-x)(Cx-2) -> expand, color-match x^2/x/const -> A=20, B=-6, C=-3
  - Q32: Fractional identity test LCM=18 -> collide_cancel denominators + -(4m+1) sign trap
  - Q34: (2u+3)^2-u(4u+3)==9u+9 -> collide_cancel 4u^2 & -4u^2, substitute u=150 -> 1359
  - Q38: P(5x+4y)^2+Q(3x-2y)^2==363x^2+Ry(3x-2y) -> drop smart (x,y) zero-outs -> P=3, Q=32, R=-88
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


class Q30(Jm10cFilm):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q30: Match Coeffs")

        # Act 1: Expand LHS and RHS
        l0 = make_badge(self, r"3x^2 + Ax + 12", 32, 28, 46, 14, "#eff6ff", BLUE, INK, size=4.4, sw=2.0)
        eq = self.tex_at(r"\equiv", 58, 28, INK, 5.2, max_w=6)
        r0 = make_badge(self, r"-Cx^2 + (BC+2)x - 2B", 84, 28, 48, 14, "#fffbeb", AMBER, INK, size=3.7, sw=2.0)
        self.play(FadeIn(l0, eq, r0), run_time=0.5)
        self.step_line("Expand both sides:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"3x^2+Ax+12", BLUE, size=3.8, gap=2.2)
        self.tex_line(r"-Cx^2+(BC+2)x-2B", AMBER, size=3.6, gap=2.8)
        self.mark_stop(0.35)

        # Act 2: Color-coded coefficient match rows
        c1 = make_badge(self, r"x^2:\; -C = 3 \implies C = -3", 56, 48, 78, 12, "#dbeafe", BLUE, BLUE, size=4.4, sw=1.8)
        c2 = make_badge(self, r"\text{const}:\; -2B = 12 \implies B = -6", 56, 63, 78, 12, "#f5f3ff", VIOLET, VIOLET, size=4.2, sw=1.8)
        c3 = make_badge(self, r"x:\; A = (-6)(-3)+2 = 20", 56, 78, 78, 12, "#fef3c7", AMBER, INK, size=4.3, sw=1.8)

        self.step_line("Match x^2 & const:", BLUE, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(c1), run_time=0.45)
        self.tex_line(r"C = -3,\; B = -6", VIOLET, size=4.2, gap=2.6)
        self.play(GrowFromCenter(c2), run_time=0.45)
        self.mark_stop(0.35)

        self.step_line("Solve A from x term:", AMBER, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(c3), Flash(self.P(56, 78), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; A=20,\; B=-6,\; C=-3", GREEN, size=3.9, gap=2.6)
        self.mark_stop(0.55)


class Q32(Jm10cFilm):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q32: Fraction Trap")

        # Act 1: Put L.H.S. over LCM 18
        top = make_badge(self, r"\frac{m+2}{6} - \frac{4m+1}{9}", 56, 26, 72, 16, "#eff6ff", BLUE, INK, size=4.6, sw=2.0)
        self.play(FadeIn(top), run_time=0.4)
        self.step_line("LCM(6, 9, 18) = 18:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"\frac{3(m+2) - 2(4m+1)}{18}", BLUE, size=4.0, gap=2.6)

        # Collide 18/6 -> 3 and 18/9 -> 2
        m1 = self.tex_at(r"18", 22, 48, BLUE, 4.6, max_w=10)
        d1 = self.tex_at(r"6", 34, 48, CORAL, 4.6, max_w=8)
        m2 = self.tex_at(r"18", 70, 48, BLUE, 4.6, max_w=10)
        d2 = self.tex_at(r"9", 82, 48, CORAL, 4.6, max_w=8)
        self.play(FadeIn(m1, d1, m2, d2), run_time=0.3)
        collide_cancel(self, m1, d1, result_tex=r"\times 3", result_color=GREEN, size=4.4, mid_pt=self.P(28, 48), result_pos=self.P(28, 56))
        collide_cancel(self, m2, d2, result_tex=r"\times 2", result_color=GREEN, size=4.4, mid_pt=self.P(76, 48), result_pos=self.P(76, 56))
        self.mark_stop(0.35)

        # Act 2: Highlight minus sign trap!
        self.step_line("Watch -2(4m+1) trap:", CORAL, size=4.0, bold=True, dy=4.8)
        trap = make_badge(self, r"3m + 6 - 8m - 2", 56, 70, 68, 12, "#fff1f2", CORAL, CORAL, size=4.6, sw=2.0)
        shatter_ring(self, Circle(radius=0.38, color=CORAL, stroke_width=3.0).move_to(self.P(74, 70)), flash_color=CORAL)
        self.play(FadeIn(trap), run_time=0.45)
        self.tex_line(r"= \frac{-5m+4}{18}", CORAL, size=4.3, gap=2.6)
        self.mark_stop(0.35)

        # Act 3: Compare LHS vs RHS
        cmp_b = make_badge(self, r"\frac{-5m+4}{18} \;\neq\; \frac{5m-4}{18}", 56, 86, 76, 13, "#ffe4e6", RED, RED, size=4.7, sw=2.2)
        self.play(GrowFromCenter(cmp_b), run_time=0.5)
        self.step_line("Not an identity!", RED, size=4.2, bold=True, dy=4.8)
        self.mark_stop(0.55)


class Q34(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q34: Mental Shortcut")

        # Act 1: Expand and collide 4u^2 <-> -4u^2!
        t1 = self.tex_at(r"4u^2", 22, 34, BLUE, 5.0, max_w=16)
        t2 = self.tex_at(r"+12u + 9", 46, 34, INK, 4.6, max_w=28)
        t3 = self.tex_at(r"-4u^2", 72, 34, CORAL, 5.0, max_w=16)
        t4 = self.tex_at(r"-3u", 90, 34, INK, 4.6, max_w=14)
        self.play(FadeIn(t1, t2, t3, t4), run_time=0.45)
        self.step_line("Expand L.H.S.:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"4u^2+12u+9-4u^2-3u", BLUE, size=3.7, gap=2.4)
        self.mark_stop(0.35)

        collide_cancel(self, t1, t3, result_tex=r"0", result_color=GREEN, size=4.6, mid_pt=self.P(47, 46), result_pos=self.P(47, 52))
        id_box = make_badge(self, r"(2u+3)^2 - u(4u+3) \equiv 9u + 9", 56, 62, 86, 13, "#dbeafe", BLUE, BLUE, size=4.2, sw=2.0)
        self.play(GrowFromCenter(id_box), run_time=0.5)
        self.tex_line(r"\equiv 9u + 9", GREEN, size=4.6, gap=2.8)
        self.mark_stop(0.35)

        # Act 2: Drop u = 150!
        self.step_line("Substitute u = 150:", AMBER, size=4.0, bold=True, dy=4.8)
        u_badge = make_badge(self, r"u = 150", 24, 78, 28, 11, "#fffbeb", AMBER, AMBER, size=4.5, sw=2.0)
        ans = make_badge(self, r"9(150) + 9 = 1359", 68, 78, 52, 13, "#dff3e6", GREEN, GREEN, size=4.7, sw=2.2)
        self.play(FadeIn(u_badge), run_time=0.3)
        self.play(MoveAlongPath(u_badge, ArcBetweenPoints(u_badge.get_center(), self.P(58, 78), angle=0.5)), run_time=0.45)
        self.play(FadeOut(u_badge), GrowFromCenter(ans), Flash(self.P(68, 78), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; 1359", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.55)


class Q38(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q38: Zero-Out Sniper")

        eq_card = make_badge(self, r"P(5x+4y)^2 + Q(3x-2y)^2 \equiv 363x^2 + Ry(3x-2y)", 56, 22, 92, 13, "#f1f5f9", INK, INK, size=3.3, sw=1.8)
        self.play(FadeIn(eq_card), run_time=0.45)

        # Shot 1: (2, 3) kills (3x - 2y)
        self.step_line("Shot 1: (x,y) = (2,3):", BLUE, size=3.9, bold=True, dy=4.6)
        b1 = make_badge(self, r"(2,3) \implies (3x-2y)=0 \implies 484P = 1452", 56, 40, 88, 12, "#eff6ff", BLUE, BLUE, size=3.6, sw=1.8)
        shatter_ring(self, Circle(radius=0.35, color=BLUE, stroke_width=3.0).move_to(self.P(40, 40)), flash_color=BLUE)
        self.play(GrowFromCenter(b1), run_time=0.45)
        self.tex_line(r"P = 3", BLUE, size=4.6, gap=2.2)
        self.mark_stop(0.35)

        # Shot 2: (1, 0) kills y
        self.step_line("Shot 2: (x,y) = (1,0):", TEAL, size=3.9, bold=True, dy=4.6)
        b2 = make_badge(self, r"(1,0) \implies 75 + 9Q = 363 \implies Q = 32", 56, 56, 88, 12, "#f0fdfa", TEAL, TEAL, size=3.7, sw=1.8)
        shatter_ring(self, Circle(radius=0.35, color=TEAL, stroke_width=3.0).move_to(self.P(40, 56)), flash_color=TEAL)
        self.play(GrowFromCenter(b2), run_time=0.45)
        self.tex_line(r"Q = 32", TEAL, size=4.6, gap=2.2)
        self.mark_stop(0.35)

        # Shot 3: (0, 1) kills 363x^2
        self.step_line("Shot 3: (x,y) = (0,1):", AMBER, size=3.9, bold=True, dy=4.6)
        b3 = make_badge(self, r"(0,1) \implies 48 + 128 = -2R \implies R = -88", 56, 72, 88, 12, "#fffbeb", AMBER, INK, size=3.6, sw=1.8)
        self.play(GrowFromCenter(b3), run_time=0.45)
        self.tex_line(r"R = -88", AMBER, size=4.6, gap=2.4)

        ans = make_badge(self, r"P = 3,\;\; Q = 32,\;\; R = -88", 56, 88, 78, 12, "#dff3e6", GREEN, GREEN, size=4.6, sw=2.2)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 88), color=GREEN, num_lines=10), run_time=0.5)
        self.mark_stop(0.55)
