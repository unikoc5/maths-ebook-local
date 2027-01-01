"""Animated white-background Manim guides for S1 JM02 (E) Algebraic Equations.

Real mathematical motion:
- Q5: Physical arc-swap of digit cards [x][10-x] <-> [10-x][x] + fly-and-flip transpose -> 46!
- Q13: Actual 8x16 rectangle sliced & separated into B, C, D, E -> x = 16, y = 4!
- Q17: Real triangle with 3 edge badges flying into sum box 342 -> halve 171 -> pop vertices 50, 33, 88!
- Q20: LIVE ValueTracker dual-cyclist out-and-back race (Town X <-> Y, 45 km, finishes 15 min early)!
"""

import numpy as np
from manim import (
    ArcBetweenPoints,
    Circle,
    Create,
    Dot,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    Line,
    MoveAlongPath,
    Polygon,
    ReplacementTransform,
    VGroup,
    ValueTracker,
    always_redraw,
)

from anim_fx import AMBER, CORAL, TEAL, VIOLET, collide_cancel, fly_transpose, make_badge
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q5(Jm10cFilm):
    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q5: Reversed Digits")

        c_tens = make_badge(self, r"x", 36, 30, 20, 20, "#eff6ff", BLUE, BLUE, size=6.0, sw=2.2)
        c_units = make_badge(self, r"10-x", 78, 30, 24, 20, "#fffbeb", AMBER, AMBER, size=4.6, sw=2.2)
        lbl_orig = self.tex_at(r"\text{Original: } 10x+(10-x) = 9x+10", 57, 46, BLUE, 3.9, max_w=92)
        self.add(c_tens, c_units, lbl_orig)
        self.step_line("Swap tens & units digits:", INK, size=4.1, bold=True, dy=5.0)
        self.mark_stop(0.35)

        # Physically swap the two digit cards along opposite arcs!
        p_l, p_r = self.P(36, 30), self.P(78, 30)
        self.play(
            MoveAlongPath(c_tens, ArcBetweenPoints(p_l, p_r, angle=-1.0)),
            MoveAlongPath(c_units, ArcBetweenPoints(p_r, p_l, angle=-1.0)),
            run_time=0.85,
        )
        lbl_rev = self.tex_at(r"\text{Reversed: } 10(10-x)+x = 100-9x", 57, 52, AMBER, 3.9, max_w=92)
        self.play(FadeIn(lbl_rev), run_time=0.4)
        self.tex_line(r"9x + 28 = 100 - 9x", BLUE, size=4.4, gap=2.8)
        self.mark_stop(0.35)

        # Fly-and-flip transpose!
        lx = self.tex_at(r"9x", 22, 68, BLUE, 4.8, max_w=12)
        lc = self.tex_at(r"+28", 38, 68, RED, 4.8, max_w=14)
        eq = self.tex_at(r"=", 57, 68, INK, 5.2, max_w=6)
        rc = self.tex_at(r"100", 72, 68, INK, 4.8, max_w=14)
        rx = self.tex_at(r"-9x", 88, 68, CORAL, 4.8, max_w=14)
        self.play(FadeIn(lx, lc, eq, rc, rx), run_time=0.4)

        self.step_line("Flip signs across '=':", BLUE, size=4.0, bold=True, dy=4.8)
        fly_transpose(self, rx, self.P(38, 68), r"+9x", GREEN, arc_angle=0.85, size=4.4)
        fly_transpose(self, lc, self.P(86, 68), r"-28", CORAL, arc_angle=-0.85, size=4.4)
        self.tex_line(r"18x = 72 \implies x = 4", INK, size=4.5, gap=2.6)
        self.mark_stop(0.35)

        # Morph cards to 46 -> 64 (+18 check!)
        ans = make_badge(self, r"46 \;\xrightarrow{\;\text{reverse}\;}\; 64 \;(+18\,\checkmark)", 57, 86, 82, 13, "#dff3e6", GREEN, GREEN, size=4.4, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 86), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; 46", GREEN, size=5.4, gap=2.6)
        self.mark_stop(0.6)


class Q13(Jm10cFilm):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q13: Dissection")

        # ── ACT 1: Proportional 8×16 rectangle exploded into B, C, D, E ──
        ox, oy, sc = 22, 24, 4.4
        def pt(u, v):
            return self.P(ox + u * sc, oy + v * sc)

        poly_b = Polygon(pt(0, 0), pt(6, 0), pt(12, 8), pt(0, 8), fill_color="#e2e8f0", fill_opacity=0.92, stroke_color=INK, stroke_width=2.0)
        poly_c = Polygon(pt(6, 0), pt(16, 5), pt(12, 8), fill_color="#fef3c7", fill_opacity=0.95, stroke_color=AMBER, stroke_width=2.2)
        poly_d = Polygon(pt(6, 0), pt(16, 0), pt(16, 5), fill_color="#dbeafe", fill_opacity=0.95, stroke_color=BLUE, stroke_width=2.2)
        poly_e = Polygon(pt(16, 5), pt(16, 8), pt(12, 8), fill_color="#ffe4e6", fill_opacity=0.95, stroke_color=CORAL, stroke_width=2.2)

        lb = self.tex_at(r"B", ox + 4.2 * sc, oy + 4.5 * sc, INK, 4.8, max_w=8)
        lc = self.tex_at(r"C", ox + 11.2 * sc, oy + 4.6 * sc, AMBER, 4.8, max_w=8)
        ld = self.tex_at(r"D", ox + 13.0 * sc, oy + 1.9 * sc, BLUE, 4.8, max_w=8)
        le = self.tex_at(r"E", ox + 14.8 * sc, oy + 7.0 * sc, CORAL, 4.2, max_w=8)
        g_b, g_c, g_d, g_e = VGroup(poly_b, lb), VGroup(poly_c, lc), VGroup(poly_d, ld), VGroup(poly_e, le)

        self.play(FadeIn(g_b, g_c, g_d, g_e), run_time=0.6)
        self.step_line("1. Explode 4 pieces:", INK, size=4.0, bold=True, dy=4.8)
        self.play(
            g_b.animate.shift(np.array([-0.18, 0.0, 0])),
            g_c.animate.shift(np.array([0.0, -0.05, 0])),
            g_d.animate.shift(np.array([0.16, 0.16, 0])),
            g_e.animate.shift(np.array([0.18, -0.16, 0])),
            run_time=0.65,
        )
        self.play(Indicate(g_c, color=AMBER), Indicate(g_d, color=BLUE), run_time=0.45)
        self.tex_line(r"C = D = \dfrac{5(x-6)}{2}", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Solve for x with real fly_transpose! ──
        self.play(FadeOut(g_b, g_c, g_d, g_e), run_time=0.35)
        self.step_line("2. Solve 5C + 3 = 8x:", BLUE, size=4.0, bold=True, dy=4.8)
        eq_a = make_badge(self, r"\dfrac{25(x-6)}{2} + 3 = 8x \xrightarrow{\times 2} 25x - 144 = 16x", 57, 26, 98, 13, "#eff6ff", BLUE, INK, size=3.1, sw=1.7)
        self.play(GrowFromCenter(eq_a), run_time=0.55)

        lx = self.tex_at(r"25x", 22, 48, BLUE, 4.6, max_w=16)
        lc2 = self.tex_at(r"-144", 40, 48, RED, 4.6, max_w=16)
        eq1 = self.tex_at(r"=", 57, 48, INK, 5.0, max_w=6)
        rx = self.tex_at(r"16x", 76, 48, BLUE, 4.6, max_w=16)
        self.play(FadeIn(lx, lc2, eq1, rx), run_time=0.4)
        fly_transpose(self, rx, self.P(40, 48), r"-16x", CORAL, arc_angle=0.85, size=4.2)
        fly_transpose(self, lc2, self.P(78, 48), r"+144", GREEN, arc_angle=-0.85, size=4.2)
        res_x = make_badge(self, r"9x = 144 \implies x = 16", 57, 62, 66, 11, "#dff3e6", GREEN, GREEN, size=4.2, sw=1.8)
        self.play(GrowFromCenter(res_x), Flash(self.P(57, 62), color=GREEN, line_length=0.22), run_time=0.5)
        self.tex_line(r"9x = 144 \implies x = 16", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Solve for y with ×2 clear -> y = 4 ──
        self.step_line("3. Plug x = 16 to find y:", GREEN, size=4.0, bold=True, dy=4.8)
        eq_b = make_badge(self, r"256 = 176 - 8y + 100 + 3y \implies 5y = 20", 57, 76, 94, 11, "#fffbeb", AMBER, INK, size=3.3, sw=1.7)
        self.play(GrowFromCenter(eq_b), run_time=0.55)
        self.tex_line(r"5y = 20 \implies y = 4", INK, size=4.0, gap=2.5)
        ans = make_badge(self, r"x = 16,\quad y = 4", 57, 90, 62, 11, "#dff3e6", GREEN, GREEN, size=4.9, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 90), color=GREEN, line_length=0.26, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; x=16,\; y=4", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.6)


class Q17(Jm10cFilm):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q17: Triangle Puzzle")

        p_x, p_y, p_z = self.P(42, 24), self.P(20, 62), self.P(64, 62)
        e_xy = Line(p_x, p_y, color=BLUE, stroke_width=3.2)
        e_yz = Line(p_y, p_z, color=BLUE, stroke_width=3.2)
        e_xz = Line(p_x, p_z, color=BLUE, stroke_width=3.2)

        mx, my, mz = (p_x + p_y) / 2, (p_y + p_z) / 2, (p_x + p_z) / 2
        b_xy = make_badge(self, r"83", 31, 43, 15, 9, "#ffffff", BLUE, INK, size=4.2, sw=1.8)
        b_yz = make_badge(self, r"121", 42, 62, 16, 9, "#ffffff", BLUE, INK, size=4.2, sw=1.8)
        b_xz = make_badge(self, r"138", 53, 43, 16, 9, "#ffffff", BLUE, INK, size=4.2, sw=1.8)

        vx = make_badge(self, r"x", 42, 24, 15, 13, "#eff6ff", BLUE, BLUE, size=5.2, sw=2.0)
        vy = make_badge(self, r"y", 20, 62, 15, 13, "#eff6ff", BLUE, BLUE, size=5.2, sw=2.0)
        vz = make_badge(self, r"z", 64, 62, 15, 13, "#eff6ff", BLUE, BLUE, size=5.2, sw=2.0)

        self.add(e_xy, e_yz, e_xz, b_xy, b_yz, b_xz, vx, vy, vz)
        self.step_line("Fly all 3 edges to sum box:", INK, size=4.0, bold=True, dy=4.8)

        sum_box = self.box(74, 24, 34, 42, "#fffbeb", AMBER, fop=0.95, sw=1.6)
        sum_lbl = self.tex_at(r"2(x+y+z)", 91, 32, AMBER, 3.2, max_w=30)
        self.play(FadeIn(sum_box, sum_lbl), run_time=0.4)

        # Fly copies of 83, 121, 138 into sum box!
        c1, c2, c3 = b_xy.copy(), b_yz.copy(), b_xz.copy()
        self.play(
            MoveAlongPath(c1, ArcBetweenPoints(mx, self.P(91, 44), angle=0.5)),
            MoveAlongPath(c2, ArcBetweenPoints(my, self.P(91, 44), angle=-0.3)),
            MoveAlongPath(c3, ArcBetweenPoints(mz, self.P(91, 44), angle=0.4)),
            run_time=0.75,
        )
        t342 = self.tex_at(r"= 342", 91, 46, INK, 4.4, max_w=28)
        t171 = self.tex_at(r"x+y+z = 171", 91, 58, GREEN, 3.4, max_w=30)
        self.play(FadeOut(c1, c2, c3), GrowFromCenter(t342), run_time=0.3)
        self.play(GrowFromCenter(t171), run_time=0.35)
        self.tex_line(r"x+y+z = \dfrac{342}{2} = 171", BLUE, size=4.1, gap=2.8)
        self.mark_stop(0.35)

        # Subtract each edge & pop vertices green!
        self.step_line("Subtract each edge from 171:", BLUE, size=4.0, bold=True, dy=4.8)
        nz = make_badge(self, r"z=88", 64, 62, 18, 13, "#dff3e6", GREEN, GREEN, size=3.8, sw=2.0)
        nx = make_badge(self, r"x=50", 42, 24, 18, 13, "#dff3e6", GREEN, GREEN, size=3.8, sw=2.0)
        ny = make_badge(self, r"y=33", 20, 62, 18, 13, "#dff3e6", GREEN, GREEN, size=3.8, sw=2.0)
        self.play(ReplacementTransform(vz, nz), Flash(p_z, color=GREEN, line_length=0.2), run_time=0.42)
        self.play(ReplacementTransform(vx, nx), Flash(p_x, color=GREEN, line_length=0.2), run_time=0.42)
        self.play(ReplacementTransform(vy, ny), Flash(p_y, color=GREEN, line_length=0.2), run_time=0.42)
        self.tex_line(r"z=171-83=88", INK, size=3.8, gap=2.4)
        self.tex_line(r"x=138-88=50", INK, size=3.8, gap=2.4)
        self.tex_line(r"y=121-88=33", INK, size=3.8, gap=2.4)
        self.mark_stop(0.35)

        ans = make_badge(self, r"x=50,\; y=33,\; z=88", 57, 86, 72, 13, "#dff3e6", GREEN, GREEN, size=4.8, sw=1.8)
        self.play(GrowFromCenter(ans), run_time=0.45)
        self.tex_line(r"\therefore\; x=50,\; y=33,\; z=88", GREEN, size=4.6, gap=2.6)
        self.mark_stop(0.6)


class Q20(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q20: Out & Back Race")

        # ── ACT 1 & 2: Live ValueTracker out-and-back race (d = 45 km) ──
        x0, x1 = 22.0, 96.0
        y1, y2 = 36.0, 58.0
        d = 45.0

        lane1 = Line(self.P(x0, y1), self.P(x1, y1), color="#bfdbfe", stroke_width=8.5)
        lane2 = Line(self.P(x0, y2), self.P(x1, y2), color="#fde68a", stroke_width=8.5)
        post_x = Line(self.P(x0, 25), self.P(x0, 68), color=INK, stroke_width=2.4)
        post_y = Line(self.P(x1, 25), self.P(x1, 68), color=AMBER, stroke_width=2.4)
        lbl_x = self.tex_at(r"\text{Town } X", x0, 74, INK, 3.6, max_w=24)
        lbl_y = self.tex_at(r"\text{Town } Y", x1, 74, AMBER, 3.6, max_w=24)
        lbl_d = self.tex_at(r"d = ?", (x0 + x1) / 2, 74, VIOLET, 3.7, max_w=22)
        lbl_l1 = self.tex_at(r"\text{A: } 10\text{ km/h}", 10, y1, BLUE, 2.8, max_w=17)
        lbl_l2 = self.tex_at(r"\text{B: } 9\!\to\!12", 10, y2, AMBER, 2.8, max_w=17)

        race_base = VGroup(lane1, lane2, post_x, post_y, lbl_x, lbl_y, lbl_d, lbl_l1, lbl_l2)
        self.add(race_base)

        t_tr = ValueTracker(0.0)

        def pos_a(t):
            dist = min(2 * d, t * 10.0)
            return dist / d if dist <= d else max(0.0, 1.0 - (dist - d) / d)

        def pos_b(t):
            dist = min(2 * d, (t * 9.0) if t <= d / 9.0 else (d + (t - d / 9.0) * 12.0))
            return dist / d if dist <= d else max(0.0, 1.0 - (dist - d) / d)

        rider1 = always_redraw(lambda: Dot(
            self.P(x0 + pos_a(t_tr.get_value()) * (x1 - x0), y1),
            radius=0.145, color=BLUE, stroke_color="#ffffff", stroke_width=2.2,
        ).set_z_index(20))

        rider2 = always_redraw(lambda: Dot(
            self.P(x0 + pos_b(t_tr.get_value()) * (x1 - x0), y2),
            radius=0.145, color=AMBER, stroke_color="#ffffff", stroke_width=2.2,
        ).set_z_index(20))

        clock = always_redraw(lambda: self.tex_at(
            rf"t = {t_tr.get_value():.2f}\text{{ h}}", 59, 20, INK, 4.4, max_w=34,
        ))

        self.add(rider1, rider2, clock)
        self.step_line("1. Out to Town Y:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"\text{A: } \dfrac{2d}{10},\quad \text{B: } \dfrac{d}{9} + \dfrac{d}{12}", BLUE, size=3.8, gap=2.6)

        # A reaches Town Y at t = 4.50 h!
        self.play(t_tr.animate.set_value(4.5), run_time=1.35)
        turn_a = make_badge(self, r"\text{A turns! } 10\leftarrow", 81, 28, 30, 8, "#eff6ff", BLUE, BLUE, size=2.6, sw=1.4)
        self.play(FadeIn(turn_a), Flash(self.P(x1, y1), color=BLUE, line_length=0.22, num_lines=8), run_time=0.45)

        # B reaches Town Y at t = 5.00 h!
        self.play(t_tr.animate.set_value(5.0), run_time=0.55)
        turn_b = make_badge(self, r"\text{B boosts: } 12\leftarrow", 81, 66, 30, 8, "#fffbeb", AMBER, AMBER, size=2.6, sw=1.4)
        self.play(FadeIn(turn_b), Flash(self.P(x1, y2), color=AMBER, line_length=0.22, num_lines=8), run_time=0.45)
        self.mark_stop(0.35)

        # Overtake back at t = 7.50 h (15 km from Town X)!
        self.play(FadeOut(turn_a, turn_b), run_time=0.2)
        self.play(t_tr.animate.set_value(7.5), run_time=1.2)
        ov_x = x0 + pos_a(7.5) * (x1 - x0)
        ov_line = Line(self.P(ov_x, y1 - 3), self.P(ov_x, y2 + 3), color=CORAL, stroke_width=2.2).set_z_index(10)
        ov_badge = make_badge(self, r"\text{B overtakes!}", ov_x, 47, 27, 8, "#fff1f2", CORAL, CORAL, size=2.6, sw=1.4)
        ov_badge[0].set_z_index(24)
        ov_badge[1].set_z_index(26)
        self.play(Create(ov_line), FadeIn(ov_badge), Flash(self.P(ov_x, y2), color=CORAL, line_length=0.22, num_lines=8), run_time=0.5)

        # B finishes at t = 8.75 h while A is still 2.5 km behind (15 min = 1/4 h)!
        self.play(FadeOut(ov_line, ov_badge), run_time=0.2)
        self.play(t_tr.animate.set_value(8.75), run_time=0.95)
        gap_x = x0 + pos_a(8.75) * (x1 - x0)
        gap_bar = Line(self.P(x0, y1 - 6.5), self.P(gap_x, y1 - 6.5), color=RED, stroke_width=3.2).set_z_index(22)
        gap_tick_l = Line(self.P(x0, y1 - 9), self.P(x0, y1 - 4), color=RED, stroke_width=2.2).set_z_index(22)
        gap_tick_r = Line(self.P(gap_x, y1 - 9), self.P(gap_x, y1 - 4), color=RED, stroke_width=2.2).set_z_index(22)
        gap_lbl = make_badge(self, r"15\text{ min} = \dfrac{1}{4}\text{ h}", gap_x + 16, y1 - 7.5, 29, 10, "#fff1f2", RED, RED, size=2.6, sw=1.5)
        self.step_line("2. B finishes 15 min early:", RED, size=4.0, bold=True, dy=4.8)
        self.play(
            Create(gap_bar), Create(gap_tick_l), Create(gap_tick_r),
            FadeIn(gap_lbl),
            Flash(self.P(x0, y2), color=GREEN, line_length=0.26, num_lines=10),
            run_time=0.55,
        )
        self.play(t_tr.animate.set_value(9.0), run_time=0.45)
        self.tex_line(r"\dfrac{2d}{10} - \left(\dfrac{d}{9} + \dfrac{d}{12}\right) = \dfrac{1}{4}", INK, size=3.5, gap=2.6)
        self.mark_stop(0.45)

        # ── ACT 3: Animate clearing ALL fractions with LCM = 180 (collide & shatter!) ──
        self.play(
            FadeOut(race_base, rider1, rider2, clock, gap_bar, gap_tick_l, gap_tick_r, gap_lbl),
            run_time=0.45,
        )
        self.step_line("3. Clear fractions (× 180):", BLUE, size=4.0, bold=True, dy=4.8)

        eq_box = self.box(4, 13, 106, 33, "#ffffff", "#cbd5e1", fop=1.0, sw=1.5)
        # Distribute minus sign cleanly: 2d/10 - d/9 - d/12 = 1/4
        m1 = self.tex_at(r"180", 12, 27, BLUE, 3.2, max_w=9)
        n1 = self.tex_at(r"2d", 22, 27, INK, 3.4, max_w=10)
        b1 = self.seg((17, 33), (27, 33), INK, 0.7)
        d1 = self.tex_at(r"10", 22, 38, RED, 3.3, max_w=9)

        s1 = self.tex_at(r"-", 31, 33, CORAL, 4.2, max_w=5)
        m2 = self.tex_at(r"180", 39, 27, BLUE, 3.2, max_w=9)
        n2 = self.tex_at(r"d", 48, 27, INK, 3.6, max_w=7)
        b2 = self.seg((45, 33), (51, 33), INK, 0.7)
        d2 = self.tex_at(r"9", 48, 38, RED, 3.3, max_w=7)

        s2 = self.tex_at(r"-", 55, 33, CORAL, 4.2, max_w=5)
        m3 = self.tex_at(r"180", 63, 27, BLUE, 3.2, max_w=9)
        n3 = self.tex_at(r"d", 72, 27, INK, 3.6, max_w=7)
        b3 = self.seg((69, 33), (75, 33), INK, 0.7)
        d3 = self.tex_at(r"12", 72, 38, RED, 3.3, max_w=9)

        eq_s = self.tex_at(r"=", 80, 33, INK, 4.2, max_w=5)
        m4 = self.tex_at(r"180", 88, 27, BLUE, 3.2, max_w=9)
        n4 = self.tex_at(r"1", 98, 27, INK, 3.6, max_w=7)
        b4 = self.seg((94, 33), (102, 33), INK, 0.7)
        d4 = self.tex_at(r"4", 98, 38, RED, 3.3, max_w=7)

        self.play(FadeIn(eq_box, n1, b1, d1, s1, n2, b2, d2, s2, n3, b3, d3, eq_s, n4, b4, d4), run_time=0.4)
        self.play(
            FadeIn(m1, shift=np.array([0, -0.35, 0])),
            FadeIn(m2, shift=np.array([0, -0.35, 0])),
            FadeIn(m3, shift=np.array([0, -0.35, 0])),
            FadeIn(m4, shift=np.array([0, -0.35, 0])),
            run_time=0.5,
        )

        # Collide & shatter each 180 with its denominator!
        q1 = collide_cancel(self, m1, d1, r"18", GREEN, RED, size=3.6, result_pos=self.P(12, 19.5))
        q2 = collide_cancel(self, m2, d2, r"20", GREEN, RED, size=3.6, result_pos=self.P(39, 19.5))
        q3 = collide_cancel(self, m3, d3, r"15", GREEN, RED, size=3.6, result_pos=self.P(63, 19.5))
        q4 = collide_cancel(self, m4, d4, r"45", GREEN, RED, size=3.6, result_pos=self.P(88, 19.5))
        self.mark_stop(0.35)

        # ── ACT 4: Combine like terms -> d = 45 km ──
        eq_line = make_badge(self, r"36d - 20d - 15d = 45", 57, 60, 86, 14, "#fffbeb", AMBER, INK, size=4.6, sw=1.8)
        self.play(GrowFromCenter(eq_line), run_time=0.5)
        self.tex_line(r"36d - 20d - 15d = 45", INK, size=4.0, gap=2.6)
        self.mark_stop(0.3)

        self.step_line("4. Simplify:", GREEN, size=4.0, bold=True, dy=4.8)
        ans = make_badge(self, r"d = 45\text{ km}", 57, 82, 58, 14, "#dff3e6", GREEN, GREEN, size=5.4, sw=2.0)
        self.play(
            ReplacementTransform(eq_line.copy(), ans),
            Flash(self.P(57, 82), color=GREEN, line_length=0.28, num_lines=12),
            run_time=0.65,
        )
        self.tex_line(r"\therefore\; d = 45\text{ km}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)
