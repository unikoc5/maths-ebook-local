"""Animated white-background Manim guides for S1 JM02 (C) Algebraic Equations.

Real mathematical motion:
- Q20: x21 drop -> collide-and-shatter 21/7=3 & 21/3=7 -> fly-and-flip transpose 35Q -> -35Q, -33 -> +33.
- Q30: x24 drop -> collide-and-shatter 24/8=3, 24/6=4, 24/2=12 -> sign-flip -12(-9)=+108 -> fly-and-flip transpose.
- Q34: inner 6 collide-and-shatter -> simplify -> outer x6 collide-and-shatter -> fly-and-flip transpose -> x=6.
- Q40: 7 concentric vault rings shattering outside-in around golden x = 172!
"""

import numpy as np
from manim import (
    Circle,
    Create,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    VGroup,
)

from anim_fx import AMBER, CORAL, VIOLET, collide_cancel, fly_transpose, make_badge, shatter_ring
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q20(Jm10cFilm):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q20: LCM = 21")

        # Stage 1: Full equation with x21 dropped onto each fraction term
        eq_box = self.box(6, 16, 102, 24, "#ffffff", "#cbd5e1", fop=1.0, sw=1.4)
        l21_a = self.tex_at(r"21", 31, 24, BLUE, 4.0, max_w=8)
        m1 = self.tex_at(r"3Q -", 18, 28, INK, 4.2, max_w=16)
        num1 = self.tex_at(r"11-4Q", 43, 23, INK, 3.6, max_w=18)
        bar1 = self.seg((35, 28), (51, 28), INK, 0.7)
        den1 = self.tex_at(r"7", 43, 33, RED, 4.0, max_w=8)
        eq_s = self.tex_at(r"= 4 +", 59, 28, INK, 4.2, max_w=14)
        l21_b = self.tex_at(r"21", 72, 24, BLUE, 4.0, max_w=8)
        num2 = self.tex_at(r"5Q+4", 86, 23, INK, 3.6, max_w=18)
        bar2 = self.seg((77, 28), (95, 28), INK, 0.7)
        den2 = self.tex_at(r"3", 86, 33, RED, 4.0, max_w=8)

        self.add(eq_box, m1, num1, bar1, den1, eq_s, num2, bar2, den2)
        self.step_line("Multiply EVERY term by LCM = 21:", INK, size=4.1, bold=True, dy=5.0)
        self.play(FadeIn(l21_a, shift=np.array([0, -0.35, 0])), FadeIn(l21_b, shift=np.array([0, -0.35, 0])), run_time=0.5)
        self.mark_stop(0.35)

        # Collide & shatter 21 with 7 -> 3, and 21 with 3 -> 7
        collide_cancel(self, l21_a, den1, r"3", GREEN, RED, size=4.4, result_pos=self.P(31, 18.5))
        collide_cancel(self, l21_b, den2, r"7", GREEN, RED, size=4.4, result_pos=self.P(72, 18.5))
        self.tex_line(r"63Q - 3(11-4Q) = 84 + 7(5Q+4)", BLUE, size=3.7, gap=3.2)
        self.mark_stop(0.4)

        # Stage 2: Expand & highlight double-negative sign flip
        b2 = self.box(6, 46, 102, 18, "#fffbeb", AMBER, fop=0.95, sw=1.5)
        exp_t = self.tex_at(r"63Q - 33 + 12Q = 84 + 35Q + 28", 57, 55, INK, 4.0, max_w=96)
        self.step_line("Watch −3(−4Q) = +12Q:", RED, size=4.1, bold=True, dy=4.8)
        self.play(FadeIn(b2), FadeIn(exp_t), run_time=0.55)
        self.play(Indicate(exp_t, color=AMBER, scale_factor=1.04), run_time=0.4)
        self.tex_line(r"75Q - 33 = 35Q + 112", BLUE, size=4.4, gap=2.8)
        self.mark_stop(0.4)

        # Stage 3: Flying parabolic sign-flip transpose!
        lhs_q = self.tex_at(r"75Q", 22, 74, BLUE, 4.8, max_w=16)
        lhs_c = self.tex_at(r"-33", 38, 74, RED, 4.8, max_w=14)
        mid_eq = self.tex_at(r"=", 57, 74, INK, 5.2, max_w=6)
        rhs_q = self.tex_at(r"35Q", 73, 74, BLUE, 4.8, max_w=16)
        rhs_c = self.tex_at(r"+112", 89, 74, INK, 4.8, max_w=18)
        self.play(FadeIn(lhs_q, lhs_c, mid_eq, rhs_q, rhs_c), run_time=0.45)

        self.step_line("Fly across '=' & flip signs:", BLUE, size=4.0, bold=True, dy=4.8)
        fly_transpose(self, rhs_q, self.P(37, 74), r"-35Q", CORAL, arc_angle=0.85, size=4.4)
        fly_transpose(self, lhs_c, self.P(74, 74), r"+33", GREEN, arc_angle=-0.85, size=4.4)
        self.tex_line(r"40Q = 145 \implies Q = \dfrac{29}{8}", INK, size=4.4, gap=2.6)
        self.mark_stop(0.4)

        ans = make_badge(self, r"Q = \dfrac{29}{8}", 57, 89, 54, 13, "#dff3e6", GREEN, GREEN, size=5.2, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 89), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; Q = \dfrac{29}{8}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q30(Jm10cFilm):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q30: LCM = 24")

        # Stage 1: Drop 24 onto all 3 fractions and collide-and-shatter!
        eq_box = self.box(5, 16, 104, 24, "#ffffff", "#cbd5e1", fop=1.0, sw=1.4)
        m24_1 = self.tex_at(r"24", 12, 24, BLUE, 3.8, max_w=8)
        n1 = self.tex_at(r"45m-18", 27, 23, INK, 3.2, max_w=20)
        b1 = self.seg((17, 28), (37, 28), INK, 0.7)
        d1 = self.tex_at(r"8", 27, 33, RED, 3.9, max_w=8)

        eq1 = self.tex_at(r"=", 41, 28, INK, 4.4, max_w=6)
        m24_2 = self.tex_at(r"24", 47, 24, BLUE, 3.8, max_w=8)
        n2 = self.tex_at(r"m-3", 59, 23, INK, 3.4, max_w=16)
        b2 = self.seg((52, 28), (66, 28), INK, 0.7)
        d2 = self.tex_at(r"6", 59, 33, RED, 3.9, max_w=8)

        mn1 = self.tex_at(r"-", 70, 28, INK, 4.6, max_w=5)
        m24_3 = self.tex_at(r"24", 76, 24, BLUE, 3.8, max_w=8)
        n3 = self.tex_at(r"2m-9", 92, 23, INK, 3.2, max_w=18)
        b3 = self.seg((82, 28), (102, 28), INK, 0.7)
        d3 = self.tex_at(r"2", 92, 33, RED, 3.9, max_w=8)

        self.add(eq_box, n1, b1, d1, eq1, n2, b2, d2, mn1, n3, b3, d3)
        self.step_line("Multiply all 3 fractions by 24:", INK, size=4.1, bold=True, dy=5.0)
        self.play(
            FadeIn(m24_1, shift=np.array([0, -0.35, 0])),
            FadeIn(m24_2, shift=np.array([0, -0.35, 0])),
            FadeIn(m24_3, shift=np.array([0, -0.35, 0])),
            run_time=0.5,
        )
        collide_cancel(self, m24_1, d1, r"3", GREEN, RED, size=4.2, result_pos=self.P(12, 18.5))
        collide_cancel(self, m24_2, d2, r"4", GREEN, RED, size=4.2, result_pos=self.P(47, 18.5))
        collide_cancel(self, m24_3, d3, r"12", GREEN, RED, size=4.2, result_pos=self.P(76, 18.5))
        self.tex_line(r"3(45m-18) = 4(m-3) - 12(2m-9)", BLUE, size=3.4, gap=3.0)
        self.mark_stop(0.4)

        # Stage 2: Expand with sign-flip highlight
        eb = self.box(6, 46, 102, 17, "#fffbeb", AMBER, fop=0.95, sw=1.5)
        et = self.tex_at(r"135m - 54 = 4m - 12 - 24m + 108", 57, 54.5, INK, 3.8, max_w=96)
        self.step_line("Watch −12(−9) = +108:", RED, size=4.1, bold=True, dy=4.8)
        self.play(FadeIn(eb, et), run_time=0.55)
        self.play(Indicate(et, color=AMBER, scale_factor=1.04), run_time=0.4)
        self.tex_line(r"135m - 54 = -20m + 96", BLUE, size=4.3, gap=2.8)
        self.mark_stop(0.4)

        # Stage 3: Flying parabolic sign-flip transpose!
        lm = self.tex_at(r"135m", 20, 73, BLUE, 4.6, max_w=18)
        lc = self.tex_at(r"-54", 37, 73, RED, 4.6, max_w=14)
        eq_m = self.tex_at(r"=", 57, 73, INK, 5.0, max_w=6)
        rm = self.tex_at(r"-20m", 73, 73, CORAL, 4.6, max_w=18)
        rc = self.tex_at(r"+96", 90, 73, INK, 4.6, max_w=14)
        self.play(FadeIn(lm, lc, eq_m, rm, rc), run_time=0.45)

        self.step_line("Fly across '=' & flip signs:", BLUE, size=4.0, bold=True, dy=4.8)
        fly_transpose(self, rm, self.P(37, 73), r"+20m", GREEN, arc_angle=0.88, size=4.2)
        fly_transpose(self, lc, self.P(74, 73), r"+54", GREEN, arc_angle=-0.88, size=4.2)
        self.tex_line(r"155m = 150 \implies m = \dfrac{150}{155}", INK, size=4.1, gap=2.6)
        self.mark_stop(0.4)

        ans = make_badge(self, r"m = \dfrac{30}{31}", 57, 89, 54, 13, "#dff3e6", GREEN, GREEN, size=5.2, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 89), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; m = \dfrac{30}{31}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q34(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q34: Nested Brackets")

        # Zone 1: Innermost 6 collide-and-shatter with 2 and 3
        z1 = self.box(6, 16, 102, 24, "#fffbeb", AMBER, fop=0.95, sw=1.5)
        s6a = self.tex_at(r"6", 20, 28, AMBER, 4.4, max_w=8)
        n1 = self.tex_at(r"1-x", 34, 23, INK, 3.8, max_w=16)
        b1 = self.seg((26, 28), (42, 28), INK, 0.7)
        d1 = self.tex_at(r"2", 34, 33, RED, 4.0, max_w=8)
        pl = self.tex_at(r"+", 49, 28, INK, 4.6, max_w=6)
        s6b = self.tex_at(r"6", 57, 28, AMBER, 4.4, max_w=8)
        n2 = self.tex_at(r"2x", 70, 23, INK, 3.8, max_w=12)
        b2 = self.seg((63, 28), (77, 28), INK, 0.7)
        d2 = self.tex_at(r"3", 70, 33, RED, 4.0, max_w=8)
        eq_z1 = self.tex_at(r"\to 3+x", 92, 28, GREEN, 4.0, max_w=20)

        self.add(z1, s6a, n1, b1, d1, pl, s6b, n2, b2, d2)
        self.step_line("Zone 1: Collide 6 with 2 & 3:", AMBER, size=4.1, bold=True, dy=5.0)
        collide_cancel(self, s6a, d1, r"3", GREEN, RED, size=4.2, result_pos=self.P(20, 19.5))
        collide_cancel(self, s6b, d2, r"2", GREEN, RED, size=4.2, result_pos=self.P(57, 19.5))
        self.play(FadeIn(eq_z1), run_time=0.4)
        self.tex_line(r"\dfrac{2}{3}\!\left[-\dfrac{x}{2}-3\right]=\dfrac{x}{6}-5", BLUE, size=4.1, gap=3.0)
        self.mark_stop(0.4)

        # Zone 2: Outer x6 collide-and-shatter
        z2 = self.box(6, 46, 102, 22, "#f5f3ff", VIOLET, fop=0.95, sw=1.5)
        o6a = self.tex_at(r"6", 16, 57, VIOLET, 4.4, max_w=8)
        f2 = self.tex_at(r"2", 28, 52, INK, 3.8, max_w=8)
        ob1 = self.seg((23, 57), (33, 57), INK, 0.7)
        od1 = self.tex_at(r"3", 28, 62, RED, 3.8, max_w=8)
        br = self.tex_at(r"[-\tfrac{x}{2}-3]", 47, 57, INK, 3.8, max_w=22)
        oeq = self.tex_at(r"=", 63, 57, INK, 4.4, max_w=6)
        o6b = self.tex_at(r"6", 71, 57, VIOLET, 4.4, max_w=8)
        ox = self.tex_at(r"x", 81, 52, INK, 3.8, max_w=8)
        ob2 = self.seg((76, 57), (86, 57), INK, 0.7)
        od2 = self.tex_at(r"6", 81, 62, RED, 3.8, max_w=8)
        otail = self.tex_at(r"-30", 96, 57, INK, 4.0, max_w=12)

        self.step_line("Zone 2: Multiply BOTH sides by 6:", VIOLET, size=4.0, bold=True, dy=4.8)
        self.play(FadeIn(z2, o6a, f2, ob1, od1, br, oeq, o6b, ox, ob2, od2, otail), run_time=0.55)
        collide_cancel(self, o6a, od1, r"2", GREEN, VIOLET, size=4.0, result_pos=self.P(16, 49.5))
        collide_cancel(self, o6b, od2, r"1", GREEN, VIOLET, size=4.0, result_pos=self.P(71, 49.5))
        self.tex_line(r"-2x - 12 = x - 30", BLUE, size=4.5, gap=2.8)
        self.mark_stop(0.4)

        # Zone 3: Fly-and-flip transpose -> x = 6
        tx_l = self.tex_at(r"-2x", 24, 74, BLUE, 4.6, max_w=14)
        tc_l = self.tex_at(r"-12", 40, 74, RED, 4.6, max_w=14)
        teq = self.tex_at(r"=", 57, 74, INK, 5.0, max_w=6)
        tx_r = self.tex_at(r"x", 72, 74, BLUE, 4.6, max_w=10)
        tc_r = self.tex_at(r"-30", 88, 74, INK, 4.6, max_w=14)
        self.play(FadeIn(tx_l, tc_l, teq, tx_r, tc_r), run_time=0.45)

        fly_transpose(self, tx_r, self.P(40, 74), r"-x", CORAL, arc_angle=0.88, size=4.3)
        fly_transpose(self, tc_l, self.P(72, 74), r"+12", GREEN, arc_angle=-0.88, size=4.3)
        self.tex_line(r"-3x = -18 \implies x = 6", INK, size=4.6, gap=2.6)
        self.mark_stop(0.4)

        ans = make_badge(self, r"x = 6", 57, 89, 48, 13, "#dff3e6", GREEN, GREEN, size=5.6, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 89), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; x = 6", GREEN, size=5.2, gap=2.6)
        self.mark_stop(0.6)


class Q40(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q40: 7-Shell Vault")

        center = self.P(57, 54)
        colors = [BLUE, AMBER, BLUE, AMBER, BLUE, AMBER, VIOLET]
        ops = [
            (r"\times 2", r"18"),
            (r"+2", r"20"),
            (r"\times 2", r"40"),
            (r"+2", r"42"),
            (r"\times 2", r"84"),
            (r"+2", r"86"),
            (r"\times 2", r"172"),
        ]

        rings = []
        for i in range(7):
            rad = (32 - i * 3.4) * self.k
            c = Circle(
                radius=rad,
                color=colors[i],
                fill_color=colors[i],
                fill_opacity=0.09,
                stroke_width=3.2,
            ).move_to(center).set_z_index(10 - i)
            rings.append(c)

        core = Circle(radius=8.5 * self.k, color=GREEN, fill_color="#fef3c7", fill_opacity=1.0, stroke_width=3.0).move_to(center).set_z_index(15)
        core_lbl = self.tex_at(r"x", 57, 54, INK, 6.0, max_w=10).set_z_index(16)
        rhs_badge = make_badge(self, r"\text{RHS} = 9", 57, 90, 56, 11, "#fffbeb", AMBER, INK, size=4.6, sw=1.6)

        self.add(*rings, core, core_lbl, rhs_badge)
        self.step_line("Crack 7 shells outside-in:", INK, size=4.1, bold=True, dy=5.0)
        self.mark_stop(0.35)

        for i, (op, val) in enumerate(ops):
            shatter_ring(self, rings[i], colors[i])
            new_badge = make_badge(self, rf"{op} \;\to\; \text{{RHS}} = {val}", 57, 90, 62, 11, "#eff6ff" if i < 6 else "#dff3e6", colors[i] if i < 6 else GREEN, BLUE if i < 6 else GREEN, size=4.4, sw=1.6)
            self.play(FadeOut(rhs_badge), FadeIn(new_badge), run_time=0.28)
            rhs_badge = new_badge
            if i == 2:
                self.tex_line(r"9 \to 18 \to 20 \to 40", BLUE, size=4.1, gap=2.6)
                self.mark_stop(0.25)
            elif i == 5:
                self.tex_line(r"\to 42 \to 84 \to 86", BLUE, size=4.1, gap=2.6)
                self.mark_stop(0.25)

        # Unlock golden core x -> 172!
        final_lbl = self.tex_at(r"172", 57, 54, GREEN, 5.2, max_w=15).set_z_index(16)
        self.play(
            core.animate.set_fill("#dff3e6", opacity=1.0).set_stroke(GREEN, width=4.0),
            FadeOut(core_lbl),
            GrowFromCenter(final_lbl),
            Flash(center, color=GREEN, line_length=0.35, num_lines=14),
            run_time=0.65,
        )
        self.tex_line(r"\therefore\; x = 172", GREEN, size=5.4, gap=2.8)
        self.mark_stop(0.6)
