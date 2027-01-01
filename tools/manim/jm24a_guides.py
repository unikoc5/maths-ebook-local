"""Animated white-background Manim guides for S3 JM24 (A) Laws of Indices.

Calm classroom pace (PACE = 1.65), 100% genuine MathTex, zero overlaps:
- Q10: (b^4 ÷ b^9)^3 — Upstairs vs Downstairs tile cancellation + outer cube power.
- Q41: (x^{-3} y^4 / (7 x^2 y^{-5}))^{-3} — Negative-index floor elevator + upright reciprocal flip.
- Q63: (8^n + 2^{3n}) / 2^{2n} — Unmask 8^n = 2^{3n}, beat the '+' trap (2 identical blocks, NOT 2^{6n}).
- Q71: (1/8)^{1345} · 4^{2020} — Unify base 2 -> 2^{4040}/2^{4035} = 2^5 = 32 (Option C).
- Q79: Challenge (a) factor-out x^{-5} mirror cancellation + (b) base-3 power cleanup.
"""

import numpy as np
from manim import (
    ArcBetweenPoints,
    Create,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Line,
    MoveAlongPath,
    PI,
    Rectangle,
    ReplacementTransform,
    RoundedRectangle,
    SurroundingRectangle,
    VGroup,
)

from anim_fx import AMBER, CORAL, TEAL, VIOLET, collide_cancel, draw_slash, make_badge
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Jm24Film(Jm10cFilm):
    """Calm S3 classroom teaching pace."""

    PACE = 1.65

    def play(self, *args, **kwargs):
        rt = kwargs.get("run_time", 1.0)
        kwargs["run_time"] = round(rt * self.PACE, 2)
        return super().play(*args, **kwargs)

    def wait(self, duration=1.0, *args, **kwargs):
        return super().wait(round(duration * self.PACE, 2), *args, **kwargs)


class Q10(Jm24Film):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q10: Bigger Index Wins")

        # ── ACT 1: Visual 4 upstairs vs 9 downstairs b-tiles cancellation ──
        self.step_line("1. Simplify inside (b⁴ ÷ b⁹):", INK, size=3.8, bold=True, dy=4.8)
        bar = Line(self.P(10, 42), self.P(104, 42), color=INK, stroke_width=3.0)
        lbl_up = self.tex_at(r"b^4", 16, 26, BLUE, 4.4, max_w=14)
        lbl_dn = self.tex_at(r"b^9", 16, 58, CORAL, 4.4, max_w=14)
        up_tiles = [make_badge(self, r"b", 30 + i * 8.5, 26, 7.2, 10, "#eff6ff", BLUE, BLUE, size=3.8, sw=1.6) for i in range(4)]
        dn_tiles = [make_badge(self, r"b", 30 + i * 8.5, 58, 7.2, 10, "#fff1f2", CORAL, CORAL, size=3.8, sw=1.6) for i in range(9)]

        self.play(FadeIn(bar, lbl_up, lbl_dn, *up_tiles, *dn_tiles), run_time=0.55)
        self.mark_stop(0.35)

        # Cancel first 4 pairs across the fraction bar!
        slashes = []
        for i in range(4):
            slashes.append(draw_slash(up_tiles[i], RED, width=3.0))
            slashes.append(draw_slash(dn_tiles[i], RED, width=3.0))
        self.play(
            *[Create(s) for s in slashes],
            *[t.animate.set_opacity(0.28) for t in up_tiles + dn_tiles[:4]],
            Flash(self.P(43, 42), color=RED, line_length=0.25, num_lines=10),
            run_time=0.75,
        )
        surv_box = SurroundingRectangle(
            VGroup(*dn_tiles[4:]), color=GREEN, fill_color="#dff3e6", fill_opacity=0.25, stroke_width=2.2, corner_radius=0.08, buff=0.08
        ).set_z_index(-1)
        surv_lbl = self.tex_at(r"5\text{ left downstairs!}", 81, 72, GREEN, 3.3, max_w=46)
        self.play(Create(surv_box), FadeIn(surv_lbl), run_time=0.5)
        self.tex_line(r"b^4 \div b^9 = \dfrac{1}{b^{9-4}} = \dfrac{1}{b^5}", BLUE, size=3.8, gap=2.7)
        self.mark_stop(0.4)

        # ── ACT 2: Apply outer cube power (1 / b^5)^3 -> 1 / b^15 ──
        self.play(FadeOut(bar, lbl_up, lbl_dn, *up_tiles, *dn_tiles, *slashes, surv_box, surv_lbl), run_time=0.35)
        self.step_line("2. Apply outer power 3:", BLUE, size=3.8, bold=True, dy=4.8)

        c1 = make_badge(self, r"\left(\dfrac{1}{b^5}\right)^3", 28, 42, 34, 24, "#eff6ff", BLUE, BLUE, size=4.6, sw=1.8)
        arr1 = self.tex_at(r"\longrightarrow", 53, 42, INK, 4.2, max_w=12)
        c2 = make_badge(self, r"\dfrac{1^3}{(b^5)^3} = \dfrac{1}{b^{5\times 3}}", 82, 42, 44, 24, "#fffbeb", AMBER, AMBER, size=4.1, sw=1.8)
        self.play(GrowFromCenter(c1), run_time=0.45)
        self.play(FadeIn(arr1), GrowFromCenter(c2), run_time=0.55)
        self.tex_line(r"\left(\dfrac{1}{b^5}\right)^3 = \dfrac{1}{(b^5)^3} = \dfrac{1}{b^{5\times 3}}", INK, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"\dfrac{1}{b^{15}}", 57, 78, 44, 20, "#dff3e6", GREEN, GREEN, size=5.6, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 78), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; \dfrac{1}{b^{15}}", GREEN, size=4.9, gap=2.6)
        self.mark_stop(0.55)


class Q41(Jm24Film):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q41: Floor Flip & Reciprocal")

        # ── ACT 1: Inside bracket — negative indices cross the fraction bar! ──
        self.step_line("1. Flip negative indices inside:", INK, size=3.7, bold=True, dy=4.8)
        bar = Line(self.P(14, 46), self.P(100, 46), color=INK, stroke_width=3.0)
        bx_u = make_badge(self, r"x^{-3}", 36, 30, 22, 13, "#fff1f2", CORAL, CORAL, size=4.3, sw=1.8)
        by_u = make_badge(self, r"y^4", 74, 30, 22, 13, "#eff6ff", BLUE, BLUE, size=4.3, sw=1.8)
        b7_d = make_badge(self, r"7", 22, 62, 14, 13, "#f8fafc", INK, INK, size=4.3, sw=1.6)
        bx_d = make_badge(self, r"x^2", 44, 62, 20, 13, "#eff6ff", BLUE, BLUE, size=4.3, sw=1.8)
        by_d = make_badge(self, r"y^{-5}", 74, 62, 22, 13, "#fff1f2", CORAL, CORAL, size=4.3, sw=1.8)
        self.play(FadeIn(bar, bx_u, by_u, b7_d, bx_d, by_d), run_time=0.5)
        self.mark_stop(0.35)

        # Ride the fraction elevator: x^-3 goes down -> x^3, y^-5 goes up -> y^5!
        bx_dn_new = make_badge(self, r"x^3", 64, 62, 18, 13, "#dff3e6", GREEN, GREEN, size=4.3, sw=1.8)
        by_up_new = make_badge(self, r"y^5", 46, 30, 18, 13, "#dff3e6", GREEN, GREEN, size=4.3, sw=1.8)
        self.play(
            MoveAlongPath(bx_u, ArcBetweenPoints(self.P(36, 30), self.P(64, 62), angle=-0.5)),
            MoveAlongPath(by_d, ArcBetweenPoints(self.P(74, 62), self.P(46, 30), angle=-0.5)),
            run_time=0.85,
        )
        self.play(
            ReplacementTransform(bx_u, bx_dn_new),
            ReplacementTransform(by_d, by_up_new),
            Flash(self.P(64, 62), color=GREEN, line_length=0.2),
            Flash(self.P(46, 30), color=GREEN, line_length=0.2),
            run_time=0.4,
        )
        simp = make_badge(self, r"\left(\dfrac{y^9}{7x^5}\right)^{-3}", 57, 84, 52, 19, "#eff6ff", BLUE, BLUE, size=4.4, sw=1.8)
        self.play(GrowFromCenter(simp), run_time=0.5)
        self.tex_line(r"\text{Inside} = \dfrac{y^{4+5}}{7x^{2+3}} = \dfrac{y^9}{7x^5}", BLUE, size=3.7, gap=2.6)
        self.mark_stop(0.4)

        # ── ACT 2: Outer -3 swaps numerator <-> denominator upright -> distribute ^3! ──
        self.play(FadeOut(bar, by_u, b7_d, bx_d, bx_dn_new, by_up_new, simp), run_time=0.35)
        self.step_line("2. Negative power flips fraction:", AMBER, size=3.7, bold=True, dy=4.8)

        bar2 = Line(self.P(30, 42), self.P(74, 42), color=INK, stroke_width=3.0)
        num_c = make_badge(self, r"y^9", 52, 28, 28, 13, "#eff6ff", BLUE, BLUE, size=4.6, sw=1.8)
        den_c = make_badge(self, r"7x^5", 52, 56, 28, 13, "#fffbeb", AMBER, AMBER, size=4.6, sw=1.8)
        exp_m = self.tex_at(r"^{-3}", 83, 24, CORAL, 5.0, max_w=16)
        exp_p = self.tex_at(r"^{+3}", 83, 24, GREEN, 5.0, max_w=16)
        self.play(FadeIn(bar2, num_c, den_c, exp_m), run_time=0.45)

        # Same-sign path_arc=-PI swaps upright cards cleanly without colliding!
        p_t, p_b = num_c.get_center().copy(), den_c.get_center().copy()
        self.play(
            num_c.animate(path_arc=-PI).move_to(p_b),
            den_c.animate(path_arc=-PI).move_to(p_t),
            ReplacementTransform(exp_m, exp_p),
            Flash(self.P(52, 42), color=GREEN, line_length=0.25, num_lines=10),
            run_time=0.85,
        )
        self.tex_line(r"= \left(\dfrac{7x^5}{y^9}\right)^3 = \dfrac{7^3 (x^5)^3}{(y^9)^3}", INK, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"\dfrac{343x^{15}}{y^{27}}", 57, 82, 56, 20, "#dff3e6", GREEN, GREEN, size=5.4, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 82), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; \dfrac{343x^{15}}{y^{27}}", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.55)


class Q63(Jm24Film):
    PAGE = 10

    def construct(self):
        super().construct()
        self.title_card("Q63: Beat the '+' Trap!")

        # ── ACT 1: Unmask 8^n = (2^3)^n = 2^{3n} ──
        self.step_line("1. Unmask 8ⁿ into base 2:", INK, size=3.8, bold=True, dy=4.8)
        b_8n = make_badge(self, r"8^n", 30, 30, 26, 15, "#fffbeb", AMBER, AMBER, size=5.0, sw=1.8)
        plus_s = self.tex_at(r"+", 52, 30, INK, 5.2, max_w=8)
        b_23n = make_badge(self, r"2^{3n}", 74, 30, 26, 15, "#eff6ff", BLUE, BLUE, size=5.0, sw=1.8)
        bar = Line(self.P(14, 44), self.P(92, 44), color=INK, stroke_width=2.8)
        den = self.tex_at(r"2^{2n}", 53, 56, INK, 5.0, max_w=24)
        self.play(FadeIn(b_8n, plus_s, b_23n, bar, den), run_time=0.5)

        b_unmask = make_badge(self, r"2^{3n}", 30, 30, 26, 15, "#eff6ff", BLUE, BLUE, size=5.0, sw=1.8)
        self.play(
            ReplacementTransform(b_8n, b_unmask),
            Flash(self.P(30, 30), color=BLUE, line_length=0.22, num_lines=8),
            run_time=0.6,
        )
        self.tex_line(r"8^n = (2^3)^n = 2^{3n}", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Two identical blocks = 2 × 2^{3n} (NOT 2^{6n}!) ──
        self.step_line("2. Two equal terms → × 2:", CORAL, size=3.8, bold=True, dy=4.8)
        trap = make_badge(self, r"\text{TRAP: } 2^{3n}+2^{3n} \neq 2^{6n}", 57, 78, 84, 12, "#fff1f2", CORAL, CORAL, size=3.7, sw=1.6)
        self.play(GrowFromCenter(trap), run_time=0.45)

        merged = make_badge(self, r"2 \times 2^{3n} = 2^{1+3n}", 53, 30, 62, 15, "#dff3e6", GREEN, GREEN, size=4.6, sw=1.8)
        self.play(
            ReplacementTransform(VGroup(b_unmask, plus_s, b_23n), merged),
            Flash(self.P(53, 30), color=GREEN, line_length=0.24, num_lines=10),
            run_time=0.65,
        )
        self.tex_line(r"2^{3n} + 2^{3n} = 2 \times 2^{3n} = 2^{1+3n}", GREEN, size=3.7, gap=2.6)
        self.mark_stop(0.4)

        # ── ACT 3: Divide by 2^{2n} -> 2^{1+n} ──
        self.play(FadeOut(trap), run_time=0.25)
        self.step_line("3. Subtract bottom index 2n:", BLUE, size=3.8, bold=True, dy=4.8)
        ans = make_badge(self, r"2^{1+3n-2n} = 2^{1+n}", 57, 78, 72, 15, "#dff3e6", GREEN, GREEN, size=4.8, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 78), color=GREEN, line_length=0.26, num_lines=12), run_time=0.55)
        self.tex_line(r"= 2^{1+3n-2n} = 2^{1+n}", INK, size=4.0, gap=2.5)
        self.tex_line(r"\therefore\; 2^{1+n}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.55)


class Q71(Jm24Film):
    PAGE = 11

    def construct(self):
        super().construct()
        self.title_card("Q71: Unify Base 2")

        # ── ACT 1: Convert 1/8 -> 1/2^3 and 4 -> 2^2 ──
        self.step_line("1. Rewrite 8 and 4 in base 2:", INK, size=3.8, bold=True, dy=4.8)
        c_l = make_badge(self, r"\left(\dfrac{1}{8}\right)^{1345}", 32, 30, 42, 20, "#fffbeb", AMBER, AMBER, size=4.3, sw=1.8)
        dot_m = self.tex_at(r"\cdot", 57, 30, INK, 5.2, max_w=6)
        c_r = make_badge(self, r"4^{2020}", 80, 30, 34, 20, "#eff6ff", BLUE, BLUE, size=4.6, sw=1.8)
        self.play(FadeIn(c_l, dot_m, c_r), run_time=0.5)

        c_l2 = make_badge(self, r"\left(\dfrac{1}{2^3}\right)^{1345}", 32, 30, 42, 20, "#fffbeb", AMBER, AMBER, size=4.3, sw=1.8)
        c_r2 = make_badge(self, r"(2^2)^{2020}", 80, 30, 34, 20, "#eff6ff", BLUE, BLUE, size=4.5, sw=1.8)
        self.play(ReplacementTransform(c_l, c_l2), ReplacementTransform(c_r, c_r2), run_time=0.65)
        self.tex_line(r"= \left(\dfrac{1}{2^3}\right)^{1345} \cdot (2^2)^{2020}", BLUE, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Multiply exponents -> 2^{4040} / 2^{4035} ──
        self.step_line("2. Multiply the exponents:", BLUE, size=3.8, bold=True, dy=4.8)
        frac_b = make_badge(self, r"\dfrac{2^{4040}}{2^{4035}}", 57, 57, 46, 20, "#eff6ff", BLUE, BLUE, size=5.0, sw=1.8)
        self.play(GrowFromCenter(frac_b), Flash(self.P(57, 57), color=BLUE, line_length=0.22), run_time=0.55)
        self.tex_line(r"= \dfrac{1}{2^{4035}} \cdot 2^{4040} = 2^{4040-4035}", INK, size=3.5, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: 4040 - 4035 = 5 -> 2^5 = 32 (Option C) ──
        self.step_line("3. Only 5 twos survive!", GREEN, size=3.8, bold=True, dy=4.8)
        ans = make_badge(self, r"2^5 = 32 \;\;(\text{Option C})", 57, 84, 70, 14, "#dff3e6", GREEN, GREEN, size=4.8, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 84), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"= 2^5 = 32\;\;(\text{C})", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.55)


class Q79(Jm24Film):
    PAGE = 14

    def construct(self):
        super().construct()
        self.title_card("Q79: Challenge Factoring")

        # ── ACT 1: Part (a) Factor out smallest power x^{-5} -> matching brackets cancel! ──
        self.step_line("(a) Factor out lowest power:", INK, size=3.7, bold=True, dy=4.8)
        f1_n = self.tex_at(r"x", 22, 26, BLUE, 4.4, max_w=10)
        f1_bn = make_badge(self, r"1+x^2+x^4", 44, 26, 34, 11, "#fffbeb", AMBER, AMBER, size=3.5, sw=1.6)
        bar1 = Line(self.P(14, 34), self.P(63, 34), color=INK, stroke_width=2.4)
        f1_d = self.tex_at(r"x^{-5}", 22, 43, CORAL, 4.2, max_w=14)
        f1_bd = make_badge(self, r"x^4+x^2+1", 44, 43, 34, 11, "#fffbeb", AMBER, AMBER, size=3.5, sw=1.6)

        mul = self.tex_at(r"\times", 68, 34, INK, 4.4, max_w=6)

        f2_n = self.tex_at(r"x^{-3}", 78, 26, BLUE, 3.8, max_w=12)
        f2_bn = make_badge(self, r"x^4+1+x^8", 97, 26, 26, 11, "#f5f3ff", VIOLET, VIOLET, size=2.9, sw=1.6)
        bar2 = Line(self.P(72, 34), self.P(111, 34), color=INK, stroke_width=2.4)
        f2_d = self.tex_at(r"x^{-5}", 78, 43, CORAL, 3.8, max_w=12)
        f2_bd = make_badge(self, r"x^4+x^8+1", 97, 43, 26, 11, "#f5f3ff", VIOLET, VIOLET, size=2.9, sw=1.6)

        g_a = VGroup(f1_n, f1_bn, bar1, f1_d, f1_bd, mul, f2_n, f2_bn, bar2, f2_d, f2_bd)
        self.play(FadeIn(g_a), run_time=0.55)

        # Collide & shatter BOTH matching bracket pairs!
        collide_cancel(self, f1_bn, f1_bd, None, GREEN, AMBER)
        collide_cancel(self, f2_bn, f2_bd, None, GREEN, VIOLET)
        res_a = make_badge(self, r"\dfrac{x}{x^{-5}} \times \dfrac{x^{-3}}{x^{-5}} = x^6 \times x^2 = x^8", 57, 68, 92, 16, "#dff3e6", GREEN, GREEN, size=4.1, sw=1.8)
        self.play(GrowFromCenter(res_a), Flash(self.P(57, 68), color=GREEN, line_length=0.25), run_time=0.55)
        self.tex_line(r"\text{(a) } = \dfrac{x}{x^{-5}}\times\dfrac{x^{-3}}{x^{-5}} = x^8", GREEN, size=3.7, gap=2.6)
        self.mark_stop(0.45)

        # ── ACT 2: Part (b) Convert 81 = 3^4 & 27 = 3^3, flip ÷ -> × ──
        self.play(FadeOut(*self.mobjects), run_time=0.35)
        self.clear()
        super().construct()
        self.title_card("Q79(b): Base-3 Cleanup")
        self.step_line("(b) Rewrite 81 = 3⁴, 27 = 3³:", BLUE, size=3.7, bold=True, dy=4.8)

        b_step1 = make_badge(self, r"\dfrac{3^{-32} y^{-40}}{z^{24}} \times \dfrac{3^{30} y^{40} z^{20}}{5z^5}", 57, 30, 94, 20, "#eff6ff", BLUE, INK, size=4.1, sw=1.8)
        self.play(GrowFromCenter(b_step1), run_time=0.55)
        self.tex_line(r"= \dfrac{3^{-32} y^{-40}}{z^{24}} \times \dfrac{3^{30} y^{40} z^{20}}{5z^5}", BLUE, size=3.3, gap=2.6)

        b_step2 = make_badge(self, r"\dfrac{3^{-32+30}\, y^{-40+40}\, z^{20-24-5}}{5} = \dfrac{3^{-2}\cdot 1 \cdot z^{-9}}{5}", 57, 56, 98, 16, "#fffbeb", AMBER, AMBER, size=3.3, sw=1.7)
        self.play(GrowFromCenter(b_step2), run_time=0.55)
        self.tex_line(r"= \dfrac{3^{-2} y^0 z^{-9}}{5} = \dfrac{1}{3^2 \cdot 5 \cdot z^9}", INK, size=3.5, gap=2.6)
        self.mark_stop(0.35)

        ans_b = make_badge(self, r"\dfrac{1}{45z^9}", 57, 82, 46, 18, "#dff3e6", GREEN, GREEN, size=5.4, sw=2.0)
        self.play(GrowFromCenter(ans_b), Flash(self.P(57, 82), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; \dfrac{1}{45z^9}", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.55)
