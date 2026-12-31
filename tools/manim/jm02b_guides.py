"""Animated white-background Manim guides for S1 JM02 (B) Algebraic Expressions.

Real mathematical motion:
- Q7: Growing bar staircase (5, 11, 18, 26, 35, 45) with hopping +6, +7, +8, +9, +10 arrows!
- Q18: Blue staircase clones amber copy, rotates 180 deg & locks into n x (n+1) rectangle!
- Q23: TRUE collision-and-shatter cancellation (2<->2, 3<->3, 4<->1998, 1999<->1999) -> -2000!
- Q24: Real growing square-stick frames with +7, +10, +13, +16, +19 layers -> F5=50, F6=69!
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
    PI,
    Rectangle,
    Rotate,
    VGroup,
)

from anim_fx import AMBER, CORAL, VIOLET, collide_cancel, make_badge
from guide import BLUE, GREEN, INK, RED
from jm00a_guides import Jm00Film
from jm10c_guides import Jm10cFilm


class Q7(Jm10cFilm):
    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q7: Dot Pattern")

        # ── ACT 1: Growing bars + 1st differences (+6,+7,+8,+9,+10) ──
        vals = [5, 11, 18, 26, 35, 45]
        jumps = [6, 7, 8, 9, 10]
        base_y = 66.0
        sc = 0.86

        self.step_line("1. Watch 1st differences:", INK, size=4.0, bold=True, dy=4.8)
        jlbls = []
        for i, v in enumerate(vals):
            cx = 16.0 + i * 16.0
            bh = v * sc
            col = GREEN if i == 5 else BLUE
            rect = Rectangle(
                width=11 * self.k, height=bh * self.k,
                fill_color="#dff3e6" if i == 5 else "#dbeafe",
                fill_opacity=0.95, stroke_color=col, stroke_width=2.0,
            ).move_to(self.P(cx, base_y - bh / 2))
            num = self.tex_at(str(v), cx, base_y - bh - 4.2, col, 3.8, max_w=12)
            fl = self.tex_at(rf"T_{i+1}", cx, base_y + 4.8, INK, 3.5, max_w=10)

            if i == 0:
                self.play(FadeIn(rect, num, fl), run_time=0.35)
            else:
                prev_x = 16.0 + (i - 1) * 16.0
                hop_y = base_y - vals[i - 1] * sc - 7.5
                arc = ArcBetweenPoints(self.P(prev_x, hop_y), self.P(cx, hop_y - 2.5), angle=-0.8).set_color(AMBER).set_stroke(width=2.3)
                jlbl = self.tex_at(rf"+{jumps[i-1]}", (prev_x + cx) / 2, hop_y - 9.0, AMBER, 3.3, max_w=10)
                jlbls.append(jlbl)
                self.play(Create(arc), FadeIn(jlbl), FadeIn(rect, num, fl), run_time=0.45)
            if i == 2:
                self.tex_line(r"5,\;11,\;18\;\text{(+6, +7)}", BLUE, size=3.8, gap=2.5)
                self.mark_stop(0.35)

        # ── ACT 2: Highlight 2nd differences = +1 every step! ──
        self.step_line("2. 2nd difference = +1:", AMBER, size=4.0, bold=True, dy=4.8)
        d2_b = make_badge(self, r"6 \xrightarrow{+1} 7 \xrightarrow{+1} 8 \xrightarrow{+1} 9 \xrightarrow{+1} 10", 57, 81, 90, 11, "#fffbeb", AMBER, AMBER, size=3.5, sw=1.7)
        self.play(GrowFromCenter(d2_b), Flash(self.P(96, base_y - 45 * sc - 4.2), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"T_4=26,\; T_5=35", INK, size=3.9, gap=2.5)
        self.tex_line(r"T_6 = 35 + 10 = 45", GREEN, size=4.5, gap=2.6)
        self.mark_stop(0.4)

        self.step_line("3. Final answer:", GREEN, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"\therefore\; 45\text{ dots}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q18(Jm00Film):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q18: Gauss 180° Fold")

        n = 5
        bw, sc = 11.0, 6.2
        ox, by = 30.0, 64.0
        blue_bars = VGroup()
        blue_lbls = VGroup()
        amber_bars = VGroup()
        amber_lbls = VGroup()

        for i in range(n):
            h1 = (i + 1) * sc
            bx = ox + i * bw
            r1 = Rectangle(width=(bw - 1.0) * self.k, height=h1 * self.k, fill_color=BLUE, fill_opacity=0.88, stroke_color="#1d4ed8", stroke_width=1.4).move_to(self.P(bx, by - h1 / 2))
            t1 = self.tex_at(str(i + 1), bx, by - h1 / 2, "#ffffff", 3.6, max_w=8)
            blue_bars.add(r1)
            blue_lbls.add(t1)

            h2 = (n - i) * sc
            r2 = Rectangle(width=(bw - 1.0) * self.k, height=h2 * self.k, fill_color=AMBER, fill_opacity=0.88, stroke_color="#b45309", stroke_width=1.4).move_to(self.P(bx, by - (n + 1) * sc + h2 / 2))
            t2 = self.tex_at(str(n - i), bx, by - (n + 1) * sc + h2 / 2, "#ffffff", 3.6, max_w=8)
            amber_bars.add(r2)
            amber_lbls.add(t2)

        self.play(FadeIn(blue_bars, blue_lbls), run_time=0.6)
        self.step_line("Clone, rotate 180°, lock together:", INK, size=3.9, bold=True, dy=5.0)
        self.mark_stop(0.35)

        # Clone ONLY the geometry bars (so numbers NEVER turn upside-down!), rotate 180°, lock, then fade in upright numbers!
        clone = blue_bars.copy().set_fill(AMBER, opacity=0.88).set_stroke("#b45309", width=1.4)
        self.play(FadeIn(clone), run_time=0.25)
        self.play(clone.animate.shift(np.array([0, 0.9, 0])), run_time=0.35)
        self.play(Rotate(clone, angle=PI), run_time=0.75)
        self.play(clone.animate.move_to(amber_bars.get_center()), run_time=0.55)
        self.play(FadeOut(clone), FadeIn(amber_bars, amber_lbls), run_time=0.3)

        rec_lbl = self.tex_at(r"n \times (n+1) \;\implies\; E = n(n+1)", 57, 78, GREEN, 4.3, max_w=88)
        self.play(FadeIn(rec_lbl), Flash(self.P(57, 78), color=GREEN, line_length=0.22, num_lines=8), run_time=0.5)
        self.tex_line(r"E = \dfrac{n}{2}[4+2(n-1)]", BLUE, size=4.0, gap=2.8)
        self.tex_line(r"\therefore\; E = n(n+1)", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q23(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q23: Collision Cancel")

        b1 = self.box(6, 16, 102, 18, "#fde4e1", RED, fop=0.92, sw=1.4)
        self.add(b1, self.tex_at(r"(-2)\left(-\dfrac{3}{2}\right)\left(-\dfrac{4}{3}\right)\cdots\left(-\dfrac{2000}{1999}\right)", 57, 25, RED, 3.6, max_w=94))
        self.step_line("1999 is odd → sign is (−):", RED, size=4.1, bold=True, dy=5.0)
        self.tex_line(r"T_n = -\dfrac{n+1}{n}", BLUE, size=4.5, gap=3.0)
        self.mark_stop(0.35)

        b2 = self.box(6, 40, 102, 28, "#dbe8fb", BLUE, fop=0.92, sw=1.5)
        minus = self.tex_at(r"-", 12, 54, RED, 5.8, max_w=6)
        bar = self.seg((16, 54), (101, 54), color=BLUE, width=1.1)

        nums = [r"2", r"3", r"4", r"\cdots", r"1999", r"2000"]
        dens = [r"1", r"2", r"3", r"\cdots", r"1998", r"1999"]
        xs = [22, 33, 44, 57, 73, 91]
        nm = [self.tex_at(t, x, 47.5, GREEN if i == 5 else INK, 4.4 if i < 4 else 4.0, max_w=14) for i, (t, x) in enumerate(zip(nums, xs))]
        dm = [self.tex_at(t, x, 60.5, BLUE if i == 0 else INK, 4.4 if i < 4 else 4.0, max_w=14) for i, (t, x) in enumerate(zip(dens, xs))]
        dots = [self.tex_at(r"\cdot", (xs[i] + xs[i + 1]) / 2, y, BLUE, 3.8, max_w=3.5) for i in (0, 1, 4) for y in (47.5, 60.5)]
        self.play(FadeIn(b2, minus, bar, *nm, *dm, *dots), run_time=0.55)

        self.step_line("Slam & shatter matching pairs:", BLUE, size=4.0, bold=True, dy=4.8)
        collide_cancel(self, nm[0], dm[1], None, GREEN, RED)
        collide_cancel(self, nm[1], dm[2], None, GREEN, AMBER)
        collide_cancel(self, nm[2], dm[4], None, GREEN, "#ea580c")
        self.play(nm[3].animate.set_opacity(0.25), dm[3].animate.set_opacity(0.25), run_time=0.25)
        collide_cancel(self, nm[4], dm[5], None, GREEN, VIOLET)
        self.mark_stop(0.35)

        # Highlight survivors 2000 & 1!
        ans = make_badge(self, r"-\dfrac{2000}{1} = -2000", 57, 83, 70, 15, "#dff3e6", GREEN, GREEN, size=5.2, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 83), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; -2000", GREEN, size=5.4, gap=2.6)
        self.mark_stop(0.6)


class Q24(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q24: Stick Squares")

        # ── ACT 1: Growing nested square frames F1 -> F4 highlighting NEW sticks! ──
        ox, oy, sc = 22.0, 56.0, 7.6
        self.step_line("1. Watch each new layer:", INK, size=4.0, bold=True, dy=4.8)
        prev_sq = None
        for n, added in [(1, 4), (2, 7), (3, 10), (4, 13)]:
            sz = n * sc
            sq = Rectangle(
                width=sz * self.k, height=sz * self.k,
                fill_color="#fef3c7" if n > 1 else "#dbeafe",
                fill_opacity=0.22,
                stroke_color=AMBER if n > 1 else BLUE,
                stroke_width=3.6,
            ).move_to(self.P(ox + sz / 2, oy - sz / 2)).set_z_index(10 - n)
            tag = make_badge(
                self,
                rf"F_{n}:\; \text{{+{added} sticks}}" if n > 1 else r"F_1:\; 4\text{ sticks}",
                80, 38, 44, 12,
                "#fffbeb" if n > 1 else "#eff6ff",
                AMBER if n > 1 else BLUE,
                AMBER if n > 1 else BLUE,
                size=3.6, sw=1.7,
            )
            if prev_sq is None:
                self.play(Create(sq), FadeIn(tag), run_time=0.5)
            else:
                self.play(Create(sq), FadeOut(prev_sq), FadeIn(tag), run_time=0.5)
            prev_sq = tag
        self.tex_line(r"F_n \to F_{n+1}:\; +(3n+4)", BLUE, size=3.8, gap=2.5)
        self.mark_stop(0.4)

        # ── ACT 2: Compute F5 = 34 + [3(4)+4] = 50 ──
        self.step_line("2. Compute 5th figure:", BLUE, size=4.0, bold=True, dy=4.8)
        f5_b = make_badge(self, r"F_5 = 34 + [3(4)+4] = 34 + 16 = 50", 57, 72, 92, 11, "#eff6ff", BLUE, BLUE, size=3.7, sw=1.8)
        self.play(GrowFromCenter(f5_b), Flash(self.P(57, 72), color=BLUE, line_length=0.22), run_time=0.55)
        self.tex_line(r"F_5 = 34 + 16 = 50", INK, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Compute F6 = 50 + [3(5)+4] = 69 (odd!) ──
        self.step_line("3. Check 6th figure (odd?):", GREEN, size=4.0, bold=True, dy=4.8)
        f6_b = make_badge(self, r"F_6 = 50 + [3(5)+4] = 69\;\text{(odd }\checkmark\text{)}", 57, 87, 92, 12, "#dff3e6", GREEN, GREEN, size=3.7, sw=2.0)
        self.play(GrowFromCenter(f6_b), Flash(self.P(57, 87), color=GREEN, line_length=0.26, num_lines=12), run_time=0.55)
        self.tex_line(r"F_6 = 50 + 19 = 69\text{ (odd)}", GREEN, size=4.0, gap=2.5)
        self.tex_line(r"\therefore\; \text{Agree (odd).}", GREEN, size=4.6, gap=2.6)
        self.mark_stop(0.6)
