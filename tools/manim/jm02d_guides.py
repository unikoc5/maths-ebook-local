"""Animated white-background Manim guides for S1 JM02 (D) Algebraic Equations.

Real mathematical motion:
- Q11: Equilateral triangle physically unfolds into straight 18 cm wire, then re-bends into 4x5 rectangle!
- Q16: LIVE two-car highway meet-up (Peter 12:00, Carol 12:30 -> collide with Flash at 2:00 p.m.)!
- Q17: LIVE 3-lane speed race (50, 60, 80 km/h over 240 km) with 48 min saved bracket!
- Q24: Stacking copper/silver/gold coin bars to 280 g + fly-and-flip transpose (-35 -> +35)!
"""

import numpy as np
from manim import (
    Create,
    Dot,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    Line,
    Polygon,
    Rectangle,
    ReplacementTransform,
    VGroup,
    ValueTracker,
    always_redraw,
)

from anim_fx import AMBER, CORAL, collide_cancel, fly_transpose, make_badge
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q11(Jm10cFilm):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q11: Wire Re-Bender")

        # Stage 1: Real equilateral triangle (side x+2)
        tri = Polygon(
            self.P(57, 22), self.P(39, 54), self.P(75, 54),
            fill_color="#dbeafe", fill_opacity=0.85, stroke_color=BLUE, stroke_width=3.6,
        )
        t_lbl = self.tex_at(r"P_{\triangle} = 3(x+2)", 57, 62, BLUE, 4.4, max_w=60)
        self.add(tri, t_lbl)
        self.step_line("Unfold triangle wire:", INK, size=4.1, bold=True, dy=5.0)
        self.mark_stop(0.35)

        # Physically unfold triangle into a straight horizontal wire rod!
        wire = Line(self.P(19, 40), self.P(95, 40), color=AMBER, stroke_width=6.0)
        w_lbl = self.tex_at(r"\text{Same wire length} = 18\text{ cm}", 57, 50, AMBER, 4.2, max_w=72)
        self.play(ReplacementTransform(tri, wire), ReplacementTransform(t_lbl, w_lbl), run_time=0.85)
        self.tex_line(r"3(x+2) = 2[x+(x+1)]", BLUE, size=4.1, gap=2.8)
        self.mark_stop(0.35)

        # Re-bend straight wire into 4x5 rectangle!
        rec = Rectangle(
            width=40 * self.k, height=32 * self.k,
            fill_color="#fef3c7", fill_opacity=0.9, stroke_color=AMBER, stroke_width=3.6,
        ).move_to(self.P(57, 40))
        r_lbl = self.tex_at(r"4\text{ cm} \times 5\text{ cm} \;(x=4)", 57, 62, AMBER, 4.2, max_w=64)
        self.step_line("Re-bend into rectangle DEFG:", BLUE, size=4.0, bold=True, dy=4.8)
        self.play(ReplacementTransform(wire, rec), ReplacementTransform(w_lbl, r_lbl), run_time=0.85)
        self.tex_line(r"3x+6 = 4x+2 \implies x = 4", INK, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"A = 4 \times 5 = 20\text{ cm}^2", 57, 84, 68, 13, "#dff3e6", GREEN, GREEN, size=4.8, sw=1.8)
        self.play(rec.animate.set_fill("#dff3e6", opacity=0.95).set_stroke(GREEN, width=4.0), GrowFromCenter(ans), Flash(self.P(57, 84), color=GREEN, line_length=0.25, num_lines=10), run_time=0.6)
        self.tex_line(r"\therefore\; 20\text{ cm}^2", GREEN, size=5.2, gap=2.6)
        self.mark_stop(0.6)


class Q16(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q16: Two-Car Meet-Up")

        # ── ACT 1: Live highway meet-up (Peter 12:00, Carol 12:30 -> meet 2:00 p.m.) ──
        x0, x1, ry = 14.0, 100.0, 42.0
        road = Line(self.P(x0, ry), self.P(x1, ry), color="#cbd5e1", stroke_width=10.0)
        ta = self.tex_at(r"A\;(12{:}00)", x0, 52, BLUE, 3.5, max_w=24)
        tb = self.tex_at(r"B\;(12{:}30)", x1, 52, CORAL, 3.5, max_w=24)
        base = VGroup(road, ta, tb)
        self.add(base)

        t_tr = ValueTracker(0.0)  # 0..2.0 h
        peter = always_redraw(lambda: Dot(
            self.P(x0 + (min(160.0, 80.0 * t_tr.get_value()) / 268.0) * (x1 - x0), ry),
            radius=0.15, color=BLUE, stroke_color="#fff", stroke_width=2.2,
        ).set_z_index(20))
        carol = always_redraw(lambda: Dot(
            self.P(x1 - (min(108.0, 72.0 * max(0.0, t_tr.get_value() - 0.5)) / 268.0) * (x1 - x0), ry),
            radius=0.15, color=CORAL, stroke_color="#fff", stroke_width=2.2,
        ).set_z_index(20))
        clk = always_redraw(lambda: self.tex_at(
            rf"t = {t_tr.get_value():.2f}\text{{ h}}", 57, 23, INK, 4.4, max_w=36,
        ))
        self.add(peter, carol, clk)

        self.step_line("1. Peter drives 30 min early:", INK, size=3.9, bold=True, dy=4.8)
        self.tex_line(r"2(x+8) + 1.5x = 268", BLUE, size=4.0, gap=2.6)
        self.play(t_tr.animate.set_value(0.5), run_time=0.75)
        solo_b = make_badge(self, r"\text{Carol starts (12:30)}", 82, 31, 36, 9, "#fff1f2", CORAL, CORAL, size=2.6, sw=1.4)
        self.play(FadeIn(solo_b), run_time=0.3)
        self.play(t_tr.animate.set_value(2.0), FadeOut(solo_b), run_time=1.45)
        meet_pt = self.P(x0 + (160.0 / 268.0) * (x1 - x0), ry)
        self.play(Flash(meet_pt, color=GREEN, line_length=0.32, num_lines=12), run_time=0.45)
        dist_lbl = make_badge(self, r"2(x+8) + 1.5x = 268\text{ km}", 57, 65, 82, 11, "#dff3e6", GREEN, GREEN, size=3.9, sw=1.7)
        self.play(GrowFromCenter(dist_lbl), run_time=0.45)
        self.mark_stop(0.4)

        # ── ACT 2: Expand & fly-and-flip transpose (+16 -> -16) ──
        self.play(FadeOut(base, peter, carol, clk, dist_lbl), run_time=0.35)
        self.step_line("2. Expand & group x:", BLUE, size=4.0, bold=True, dy=4.8)
        eb = make_badge(self, r"2x + 16 + 1.5x = 268", 57, 26, 78, 13, "#fffbeb", AMBER, INK, size=4.5, sw=1.7)
        self.play(GrowFromCenter(eb), run_time=0.45)
        self.tex_line(r"3.5x + 16 = 268", BLUE, size=4.2, gap=2.6)

        lx = self.tex_at(r"3.5x", 26, 52, BLUE, 4.8, max_w=18)
        l16 = self.tex_at(r"+16", 44, 52, RED, 4.8, max_w=14)
        eq = self.tex_at(r"=", 60, 52, INK, 5.2, max_w=6)
        r268 = self.tex_at(r"268", 76, 52, INK, 4.8, max_w=16)
        self.play(FadeIn(lx, l16, eq, r268), run_time=0.45)
        fly_transpose(self, l16, self.P(92, 52), r"-16", CORAL, arc_angle=-0.9, size=4.4)
        self.tex_line(r"3.5x = 252", INK, size=4.3, gap=2.6)
        self.mark_stop(0.35)

        self.step_line("3. Divide by 3.5:", GREEN, size=4.0, bold=True, dy=4.8)
        ans = make_badge(self, r"x = \dfrac{252}{3.5} = 72\text{ km/h}", 57, 80, 74, 15, "#dff3e6", GREEN, GREEN, size=4.7, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 80), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 72\text{ km/h}", GREEN, size=5.2, gap=2.6)
        self.mark_stop(0.6)


class Q17(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q17: 3-Lane Race")

        # ── ACT 1: Live 3-lane speed race with 48-min gap highlight ──
        x0, x1 = 22.0, 96.0
        ys = [28.0, 44.0, 60.0]
        speeds = [(50, BLUE), (60, AMBER), (80, CORAL)]

        race_g = VGroup(Line(self.P(x1, 20), self.P(x1, 68), color=INK, stroke_width=2.6))
        for (spd, col), yy in zip(speeds, ys):
            race_g.add(Line(self.P(x0, yy), self.P(x1, yy), color="#e2e8f0", stroke_width=7.5))
            race_g.add(self.tex_at(rf"{spd}", 12, yy, col, 4.1, max_w=14))
        self.add(race_g)

        t_tr = ValueTracker(0.0)
        dots = [
            always_redraw(lambda s=spd, c=col, y=yy: Dot(
                self.P(x0 + min(1.0, (s * t_tr.get_value()) / 240.0) * (x1 - x0), y),
                radius=0.145, color=c, stroke_color="#fff", stroke_width=2.0,
            ).set_z_index(20))
            for (spd, col), yy in zip(speeds, ys)
        ]
        self.add(*dots)

        self.step_line("1. Race shows 48-min gap:", INK, size=3.9, bold=True, dy=4.8)
        self.tex_line(r"\dfrac{x}{50} - \dfrac{x}{60} = \dfrac{48}{60}", BLUE, size=3.9, gap=2.6)

        self.play(t_tr.animate.set_value(3.0), run_time=0.95)
        f80 = self.tex_at(r"3.0\text{ h}", 84, ys[2] - 6, GREEN, 3.3, max_w=20)
        self.play(FadeIn(f80), Flash(self.P(x1, ys[2]), color=GREEN, line_length=0.22, num_lines=8), run_time=0.35)

        self.play(t_tr.animate.set_value(4.0), run_time=0.7)
        f60 = self.tex_at(r"4.0\text{ h}", 84, ys[1] - 6, AMBER, 3.3, max_w=20)
        self.play(FadeIn(f60), run_time=0.25)

        gap_x = x0 + (200 / 240) * (x1 - x0)
        gap_b = make_badge(self, r"48\text{ min} = \tfrac{48}{60}\text{ h}", 62, 18, 44, 9, "#fff1f2", RED, RED, size=2.9, sw=1.5)
        gap_l = Line(self.P(gap_x, ys[0] - 6), self.P(x1, ys[0] - 6), color=RED, stroke_width=3.2).set_z_index(22)
        self.play(Create(gap_l), FadeIn(gap_b), run_time=0.4)
        self.play(t_tr.animate.set_value(4.8), run_time=0.55)
        self.mark_stop(0.4)

        # ── ACT 2: Clear ALL fractions with LCM = 300 (collide_cancel!) ──
        self.play(FadeOut(race_g, *dots, f80, f60, gap_l, gap_b), run_time=0.35)
        self.step_line("2. Clear fractions (× 300):", BLUE, size=4.0, bold=True, dy=4.8)

        eq_box = self.box(5, 17, 104, 33, "#ffffff", "#cbd5e1", fop=1.0, sw=1.5)
        m1 = self.tex_at(r"300", 14, 31, BLUE, 3.4, max_w=10)
        n1 = self.tex_at(r"x", 26, 31, INK, 4.0, max_w=8)
        b1 = self.seg((21, 37), (31, 37), INK, 0.7)
        d1 = self.tex_at(r"50", 26, 43, RED, 3.5, max_w=10)

        mn = self.tex_at(r"-", 36, 37, CORAL, 4.6, max_w=5)
        m2 = self.tex_at(r"300", 45, 31, BLUE, 3.4, max_w=10)
        n2 = self.tex_at(r"x", 57, 31, INK, 4.0, max_w=8)
        b2 = self.seg((52, 37), (62, 37), INK, 0.7)
        d2 = self.tex_at(r"60", 57, 43, RED, 3.5, max_w=10)

        eq_s = self.tex_at(r"=", 67, 37, INK, 4.4, max_w=5)
        m3 = self.tex_at(r"300", 77, 31, BLUE, 3.4, max_w=10)
        n3 = self.tex_at(r"48", 91, 31, INK, 3.8, max_w=10)
        b3 = self.seg((85, 37), (97, 37), INK, 0.7)
        d3 = self.tex_at(r"60", 91, 43, RED, 3.5, max_w=10)

        self.play(FadeIn(eq_box, n1, b1, d1, mn, n2, b2, d2, eq_s, n3, b3, d3), run_time=0.4)
        self.play(FadeIn(m1, shift=np.array([0, -0.35, 0])), FadeIn(m2, shift=np.array([0, -0.35, 0])), FadeIn(m3, shift=np.array([0, -0.35, 0])), run_time=0.45)

        collide_cancel(self, m1, d1, r"6", GREEN, RED, size=4.0, result_pos=self.P(14, 23.5))
        collide_cancel(self, m2, d2, r"5", GREEN, RED, size=4.0, result_pos=self.P(45, 23.5))
        collide_cancel(self, m3, d3, r"5", GREEN, RED, size=4.0, result_pos=self.P(77, 23.5))

        res_eq = make_badge(self, r"6x - 5x = 240 \implies x = 240\text{ km}", 57, 64, 86, 12, "#eff6ff", BLUE, BLUE, size=4.1, sw=1.8)
        self.play(GrowFromCenter(res_eq), run_time=0.5)
        self.tex_line(r"6x - 5x = 240 \implies x = 240", INK, size=3.9, gap=2.6)
        self.mark_stop(0.35)

        self.step_line("3. Time at 80 km/h:", GREEN, size=4.0, bold=True, dy=4.8)
        ans = make_badge(self, r"\dfrac{240}{80} = 3\text{ hours}", 57, 84, 62, 14, "#dff3e6", GREEN, GREEN, size=4.8, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 84), color=GREEN, line_length=0.26, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 3\text{ hours}", GREEN, size=5.2, gap=2.6)
        self.mark_stop(0.6)


class Q24(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q24: Coin Weights")

        # ── ACT 1: Stacked coin weight bar (5a + 2a + (14a-35) = 280 g) ──
        ox, by = 14.0, 24.0
        w_cu = Rectangle(width=22 * self.k, height=11 * self.k, fill_color="#ea580c", fill_opacity=0.92, stroke_color="#9a3412", stroke_width=1.6).move_to(self.P(ox + 11, by))
        w_ag = Rectangle(width=10 * self.k, height=11 * self.k, fill_color="#94a3b8", fill_opacity=0.92, stroke_color="#475569", stroke_width=1.6).move_to(self.P(ox + 27, by))
        w_au = Rectangle(width=54 * self.k, height=11 * self.k, fill_color="#facc15", fill_opacity=0.95, stroke_color="#a16207", stroke_width=1.6).move_to(self.P(ox + 59, by))
        lbl_cu = self.tex_at(r"5a", ox + 11, by, "#ffffff", 4.0, max_w=16)
        lbl_ag = self.tex_at(r"2a", ox + 27, by, "#ffffff", 3.6, max_w=9)
        lbl_au = self.tex_at(r"14a-35", ox + 59, by, INK, 4.0, max_w=46)
        tot_lbl = self.tex_at(r"\text{Total} = 280\text{ g}", 57, 36, INK, 4.0, max_w=56)

        self.step_line("1. Combine coin weights:", INK, size=4.0, bold=True, dy=4.8)
        self.play(FadeIn(w_cu, lbl_cu), run_time=0.35)
        self.play(FadeIn(w_ag, lbl_ag), run_time=0.35)
        self.play(FadeIn(w_au, lbl_au, tot_lbl), run_time=0.45)
        self.tex_line(r"21a - 35 = 280", BLUE, size=4.3, gap=2.6)

        # ── ACT 2: Fly-and-flip transpose (-35 -> +35) & divide by 21 ──
        la = self.tex_at(r"21a", 28, 52, BLUE, 4.8, max_w=16)
        l35 = self.tex_at(r"-35", 45, 52, RED, 4.8, max_w=14)
        eq = self.tex_at(r"=", 60, 52, INK, 5.2, max_w=6)
        r280 = self.tex_at(r"280", 76, 52, INK, 4.8, max_w=16)
        self.play(FadeIn(la, l35, eq, r280), run_time=0.4)
        fly_transpose(self, l35, self.P(92, 52), r"+35", GREEN, arc_angle=-0.9, size=4.4)
        self.tex_line(r"21a = 315 \implies a = 15", INK, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Live bar comparing Gold (175 g) vs 170 g limit! ──
        self.step_line("2. Gold = 2(15)−5 = 25 coins:", GREEN, size=4.0, bold=True, dy=4.8)
        bx, bw = 18.0, 78.0
        track = Rectangle(width=bw * self.k, height=9 * self.k, fill_color="#f1f5f9", fill_opacity=1.0, stroke_color="#64748b", stroke_width=1.6).move_to(self.P(bx + bw / 2, 70))
        gold_bar = Rectangle(width=(175 / 200) * bw * self.k, height=9 * self.k, fill_color=GREEN, fill_opacity=0.88, stroke_width=0).move_to(self.P(bx + (175 / 200) * bw / 2, 70))
        lim_x = bx + (170 / 200) * bw
        lim_line = Line(self.P(lim_x, 62), self.P(lim_x, 78), color=RED, stroke_width=3.2).set_z_index(20)
        gl1 = self.tex_at(r"175\text{ g}", bx + 30, 70, "#ffffff", 3.6, max_w=24).set_z_index(22)
        gl2 = self.tex_at(r"170\text{ g}", lim_x, 59, RED, 3.0, max_w=18)
        self.play(FadeIn(track, gold_bar, gl1), Create(lim_line), FadeIn(gl2), run_time=0.65)
        self.tex_line(r"25 \times 7\text{ g} = 175\text{ g} > 170\text{ g}", GREEN, size=3.9, gap=2.5)
        ans = make_badge(self, r"\text{Yes, } 175\text{ g} > 170\text{ g}", 57, 88, 72, 11, "#dff3e6", GREEN, GREEN, size=4.4, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 88), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; \text{Yes, exceeds 170 g.}", GREEN, size=4.5, gap=2.6)
        self.mark_stop(0.6)
