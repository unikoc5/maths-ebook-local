"""Animated 4-act white-background Manim guides for S1 JM02 (A) Algebraic Expressions.

Upgraded to Q20 Gold Standard (real derivation + animated visual + zero skipped steps):
- Q11: Explicit b = b/1, ÷->× transform, 180° Rotate reciprocal flip, combine numerator/denominator -> ac/b!
- Q20: Live car P->Q->R with live clock (0 -> 3-y -> 3 h), Speed×Time badges, distance bars merge -> [x(3-y)+64y] km!
- Q33: Act 1 semicircle unrolls flat into (π+2)r -> r = P/(π+2); Act 2 fly r into A = (1/2)πr², square & simplify -> πP²/2(π+2)²!
- Q40: Act 1 labelled ceiling+4 walls net -> 12a²+42a; Act 2 shatter window+door (-4a); Act 3 plug a=2 -> 124 m² × $50 = $6200 vs $6500 budget bar!
"""

import numpy as np
from manim import (
    Arc,
    Create,
    Dot,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    Line,
    PI,
    Rectangle,
    ReplacementTransform,
    Rotate,
    VGroup,
    ValueTracker,
    always_redraw,
)

from anim_fx import AMBER, CORAL, TEAL, collide_cancel, make_badge
from guide import BLUE, GREEN, INK, RED
from jm00a_guides import Jm00Film
from jm10c_guides import Jm10cFilm


class Q11(Jm00Film):
    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q11: Flip Reciprocals")

        # ── ACT 1: Write b as b/1 so students see EVERY upright swap ──
        self.step_line("1. Rewrite ÷ as fractions:", INK, size=4.0, bold=True, dy=4.8)
        ta = self.tex_at(r"\dfrac{a}{1}", 20, 34, INK, 5.0, max_w=12)
        d1 = self.tex_at(r"\div", 35, 34, RED, 5.4, max_w=10)
        # Separate upright numerator, fraction bar, and denominator for b/1 and 1/c
        bx, by = 50.0, 34.0
        b_bar = Line(self.P(bx - 4.5, by), self.P(bx + 4.5, by), color=BLUE, stroke_width=2.6)
        b_top = self.tex_at(r"b", bx, by - 5.2, BLUE, 4.8, max_w=10)
        b_bot = self.tex_at(r"1", bx, by + 5.2, BLUE, 4.8, max_w=10)

        d2 = self.tex_at(r"\div", 65, 34, RED, 5.4, max_w=10)
        cx, cy = 82.0, 34.0
        c_bar = Line(self.P(cx - 4.5, cy), self.P(cx + 4.5, cy), color=AMBER, stroke_width=2.6)
        c_top = self.tex_at(r"1", cx, cy - 5.2, AMBER, 4.8, max_w=10)
        c_bot = self.tex_at(r"c", cx, cy + 5.2, AMBER, 4.8, max_w=10)

        self.play(FadeIn(ta, d1, b_bar, b_top, b_bot, d2, c_bar, c_top, c_bot), run_time=0.55)
        self.mark_stop(0.35)

        # ── ACT 2: Change ÷ -> × AND swap top/bottom upright along curved arcs (NEVER upside-down!) ──
        self.step_line("2. Change ÷ to × and swap:", BLUE, size=4.0, bold=True, dy=4.8)
        x1 = self.tex_at(r"\times", 35, 34, GREEN, 5.4, max_w=10)
        x2 = self.tex_at(r"\times", 65, 34, GREEN, 5.4, max_w=10)
        pb_top, pb_bot = b_top.get_center().copy(), b_bot.get_center().copy()
        pc_top, pc_bot = c_top.get_center().copy(), c_bot.get_center().copy()
        self.play(
            ReplacementTransform(d1, x1),
            ReplacementTransform(d2, x2),
            b_top.animate(path_arc=-PI).move_to(pb_bot),
            b_bot.animate(path_arc=-PI).move_to(pb_top),
            c_top.animate(path_arc=-PI).move_to(pc_bot),
            c_bot.animate(path_arc=-PI).move_to(pc_top),
            Flash(self.P(bx, by), color=BLUE, line_length=0.22, num_lines=8),
            Flash(self.P(cx, cy), color=AMBER, line_length=0.22, num_lines=8),
            run_time=0.85,
        )
        self.tex_line(r"= a \times \dfrac{1}{b} \times c", BLUE, size=4.4, gap=2.7)
        self.mark_stop(0.35)

        # ── ACT 3: Multiply tops (a·1·c) & bottoms (1·b·1) ──
        self.step_line("3. Multiply tops & bottoms:", GREEN, size=4.0, bold=True, dy=4.8)
        merge_b = make_badge(self, r"\dfrac{a \cdot 1 \cdot c}{1 \cdot b \cdot 1} = \dfrac{ac}{b}", 57, 68, 76, 18, "#dff3e6", GREEN, GREEN, size=5.0, sw=2.0)
        self.play(GrowFromCenter(merge_b), Flash(self.P(57, 68), color=GREEN, line_length=0.28, num_lines=12), run_time=0.6)
        self.tex_line(r"\therefore\; \dfrac{ac}{b}", GREEN, size=5.4, gap=2.6)
        self.mark_stop(0.6)


class Q20(Jm10cFilm):
    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q20: Two-Leg Trip")

        # ── ACT 1: Track P -> Q -> R with live car & speed/time callouts ──
        xp, xq, xr, ry = 14.0, 56.0, 100.0, 44.0
        leg1 = Line(self.P(xp, ry), self.P(xq, ry), color=BLUE, stroke_width=6.5)
        leg2 = Line(self.P(xq, ry), self.P(xr, ry), color=AMBER, stroke_width=6.5)
        pts = [Dot(self.P(x, ry), radius=0.11, color=INK) for x in (xp, xq, xr)]
        lbls = [
            self.tex_at(r"P", xp, 53, INK, 4.4, max_w=8),
            self.tex_at(r"Q", xq, 53, INK, 4.4, max_w=8),
            self.tex_at(r"R", xr, 53, INK, 4.4, max_w=8),
        ]
        tot_t = make_badge(self, r"\text{Total time} = 3\text{ h}", 57, 18, 60, 10, "#f1f5f9", "#64748b", INK, size=3.8, sw=1.5)
        self.add(leg1, leg2, *pts, *lbls, tot_t)

        t_tr = ValueTracker(0.0)
        car = always_redraw(lambda: Dot(
            self.P(xp + (t_tr.get_value() / 2.0) * (xr - xp), ry),
            radius=0.16, color=CORAL, stroke_color="#fff", stroke_width=2.2,
        ).set_z_index(20))
        self.add(car)

        self.step_line("1. Leg 1 (P → Q):", BLUE, size=4.0, bold=True, dy=4.8)
        s1 = self.tex_at(r"x\text{ km/h},\;(3-y)\text{ h}", 35, 34, BLUE, 3.0, max_w=34)
        self.play(FadeIn(s1), t_tr.animate.set_value(1.0), run_time=1.05)
        d1 = make_badge(self, r"x(3-y)", 35, 65, 30, 11, "#eff6ff", BLUE, BLUE, size=3.9, sw=1.7)
        self.play(GrowFromCenter(d1), Flash(self.P(xq, ry), color=BLUE, line_length=0.22), run_time=0.4)
        self.tex_line(r"t_{PQ} = (3-y)\text{ h}", INK, size=3.8, gap=2.5)
        self.tex_line(r"d_{PQ} = x(3-y)\text{ km}", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Leg 2 (Q -> R) ──
        self.step_line("2. Leg 2 (Q → R):", AMBER, size=4.0, bold=True, dy=4.8)
        s2 = self.tex_at(r"64\text{ km/h},\;y\text{ h}", 78, 34, AMBER, 3.0, max_w=32)
        self.play(FadeIn(s2), t_tr.animate.set_value(2.0), run_time=1.05)
        d2 = make_badge(self, r"64y", 78, 65, 24, 11, "#fffbeb", AMBER, AMBER, size=4.1, sw=1.7)
        self.play(GrowFromCenter(d2), Flash(self.P(xr, ry), color=GREEN, line_length=0.24), run_time=0.45)
        self.tex_line(r"d_{QR} = 64y\text{ km}", AMBER, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Physically slide both distance cards together -> Total ──
        self.step_line("3. Add both distances:", GREEN, size=4.0, bold=True, dy=4.8)
        plus = self.tex_at(r"+", 57, 65, GREEN, 5.2, max_w=8)
        ans = make_badge(self, r"[x(3-y)+64y]\text{ km}", 57, 84, 80, 13, "#dff3e6", GREEN, GREEN, size=4.7, sw=2.0)
        self.play(
            d1.animate.move_to(self.P(38, 65)),
            d2.animate.move_to(self.P(74, 65)),
            FadeIn(plus),
            run_time=0.6,
        )
        self.play(GrowFromCenter(ans), Flash(self.P(57, 84), color=GREEN, line_length=0.26, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; [x(3-y)+64y]\text{ km}", GREEN, size=4.5, gap=2.6)
        self.mark_stop(0.6)


class Q33(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q33: Semi-Circle Unroll")

        # ── ACT 1: Physically unroll curved arc + diameter into P = (π+2)r ──
        c = self.P(57, 42)
        rad = 17 * self.k
        arc = Arc(radius=rad, start_angle=0, angle=PI, color=CORAL, stroke_width=4.8, arc_center=c)
        diam = Line(c + np.array([-rad, 0, 0]), c + np.array([rad, 0, 0]), color=BLUE, stroke_width=4.8)
        self.play(Create(arc), Create(diam), run_time=0.7)
        self.step_line("1. Unroll arc + diameter:", INK, size=4.0, bold=True, dy=4.8)
        self.mark_stop(0.35)

        flat_d = Line(self.P(14, 52), self.P(46, 52), color=BLUE, stroke_width=5.6)
        flat_a = Line(self.P(46, 52), self.P(96, 52), color=CORAL, stroke_width=5.6)
        dl = self.tex_at(r"2r", 30, 59, BLUE, 4.2, max_w=14)
        al = self.tex_at(r"\pi r", 71, 59, CORAL, 4.2, max_w=14)
        self.play(ReplacementTransform(diam, flat_d), ReplacementTransform(arc, flat_a), FadeIn(dl, al), run_time=0.95)
        r_badge = make_badge(self, r"P = (\pi+2)r \implies r = \dfrac{P}{\pi+2}", 57, 76, 90, 14, "#eff6ff", BLUE, BLUE, size=4.0, sw=1.8)
        self.play(GrowFromCenter(r_badge), run_time=0.5)
        self.tex_line(r"r = \dfrac{P}{\pi+2}", BLUE, size=4.2, gap=2.7)
        self.mark_stop(0.4)

        # ── ACT 2: Substitute r into Area = (1/2)πr² & square cleanly! ──
        self.play(FadeOut(flat_d, flat_a, dl, al, r_badge), run_time=0.35)
        self.step_line("2. Plug r into Area formula:", BLUE, size=4.0, bold=True, dy=4.8)
        f1 = make_badge(self, r"A = \dfrac{1}{2}\pi\, r^2", 57, 26, 62, 14, "#fffbeb", AMBER, INK, size=4.8, sw=1.7)
        f2 = make_badge(self, r"= \dfrac{1}{2}\pi \left(\dfrac{P}{\pi+2}\right)^2", 57, 48, 76, 17, "#eff6ff", BLUE, BLUE, size=4.5, sw=1.8)
        f3 = make_badge(self, r"= \dfrac{1}{2}\pi \cdot \dfrac{P^2}{(\pi+2)^2}", 57, 70, 76, 15, "#f1f5f9", BLUE, INK, size=4.4, sw=1.6)
        self.play(GrowFromCenter(f1), run_time=0.45)
        self.play(ReplacementTransform(f1.copy(), f2), run_time=0.65)
        self.tex_line(r"\text{Square top \& bottom}", INK, size=3.6, gap=2.5)
        self.play(ReplacementTransform(f2.copy(), f3), run_time=0.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"A = \dfrac{\pi P^2}{2(\pi+2)^2}\text{ cm}^2", 57, 89, 86, 13, "#dff3e6", GREEN, GREEN, size=4.4, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 89), color=GREEN, line_length=0.26, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; \dfrac{\pi P^2}{2(\pi+2)^2}", GREEN, size=4.5, gap=2.6)
        self.mark_stop(0.6)


class Q40(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q40: Bedroom Paint")

        # ── ACT 1: Assemble ceiling + 4 labelled walls net -> 12a² + 42a ──
        ceil = Rectangle(width=28 * self.k, height=20 * self.k, fill_color="#dbeafe", fill_opacity=0.92, stroke_color=BLUE, stroke_width=2.0).move_to(self.P(57, 42))
        w_n = Rectangle(width=28 * self.k, height=13 * self.k, fill_color="#fef3c7", fill_opacity=0.92, stroke_color=AMBER, stroke_width=1.8).move_to(self.P(57, 25.5))
        w_s = Rectangle(width=28 * self.k, height=13 * self.k, fill_color="#fef3c7", fill_opacity=0.92, stroke_color=AMBER, stroke_width=1.8).move_to(self.P(57, 58.5))
        w_w = Rectangle(width=13 * self.k, height=20 * self.k, fill_color="#e0f2fe", fill_opacity=0.92, stroke_color=TEAL, stroke_width=1.8).move_to(self.P(36.5, 42))
        w_e = Rectangle(width=13 * self.k, height=20 * self.k, fill_color="#e0f2fe", fill_opacity=0.92, stroke_color=TEAL, stroke_width=1.8).move_to(self.P(77.5, 42))
        lc = self.tex_at(r"12a^2", 57, 42, BLUE, 3.8, max_w=24)
        ln = self.tex_at(r"12a", 57, 25.5, AMBER, 3.3, max_w=18)
        ls = self.tex_at(r"12a", 57, 58.5, AMBER, 3.3, max_w=18)
        lw = self.tex_at(r"9a", 36.5, 42, TEAL, 3.2, max_w=11)
        le = self.tex_at(r"9a", 77.5, 42, TEAL, 3.2, max_w=11)
        net = VGroup(ceil, w_n, w_s, w_w, w_e, lc, ln, ls, lw, le)

        self.step_line("1. Ceiling + 4 walls net:", INK, size=4.0, bold=True, dy=4.8)
        self.play(FadeIn(ceil, lc), run_time=0.45)
        self.play(FadeIn(w_n, ln, w_s, ls), run_time=0.5)
        self.play(FadeIn(w_w, lw, w_e, le), run_time=0.5)
        self.tex_line(r"12a^2 + 24a + 18a", BLUE, size=3.9, gap=2.5)
        self.tex_line(r"= 12a^2 + 42a", BLUE, size=4.1, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Cut out & shatter window (a/2) + door (7a/2) = 4a ──
        win = Rectangle(width=7 * self.k, height=5.5 * self.k, fill_color=CORAL, fill_opacity=0.92, stroke_color=RED, stroke_width=1.6).move_to(self.P(49, 25.5))
        door = Rectangle(width=7 * self.k, height=9 * self.k, fill_color=CORAL, fill_opacity=0.92, stroke_color=RED, stroke_width=1.6).move_to(self.P(65, 58.5))
        self.step_line("2. Subtract window & door:", RED, size=4.0, bold=True, dy=4.8)
        self.play(FadeIn(win, door), run_time=0.35)
        collide_cancel(self, win, door, r"-4a", CORAL, RED, size=4.2, result_pos=self.P(57, 74))
        self.tex_line(r"\tfrac{a}{2}+\tfrac{7a}{2} = 4a", RED, size=3.9, gap=2.5)
        self.tex_line(r"A = 12a^2 + 38a", INK, size=4.2, gap=2.6)
        self.mark_stop(0.4)

        # ── ACT 3: Clear ALL Act 1 & 2 stage items (including slashes & -4a!), plug a = 2 ──
        stage_x_max = self.P(112, 0)[0]
        left_items = [m for m in self.mobjects if m.width < 11.0 and m.get_center()[0] < stage_x_max]
        self.play(FadeOut(*left_items), run_time=0.35)
        self.step_line("3. Plug a = 2 & check cost:", GREEN, size=4.0, bold=True, dy=4.8)
        sub_b = make_badge(self, r"a=2:\; 12(4)+38(2) = 48+76 = 124\text{ m}^2", 57, 26, 94, 12, "#eff6ff", BLUE, BLUE, size=3.5, sw=1.8)
        cost_b = make_badge(self, r"124 \times \$50 = \$6200", 57, 44, 72, 12, "#dff3e6", GREEN, GREEN, size=4.4, sw=1.8)
        self.play(GrowFromCenter(sub_b), run_time=0.5)
        self.play(GrowFromCenter(cost_b), run_time=0.5)

        # Budget comparison bars: $6200 vs $6500
        ox, bw = 18.0, 78.0
        bg_bar = Rectangle(width=bw * self.k, height=9 * self.k, fill_color="#f1f5f9", fill_opacity=1.0, stroke_color="#64748b", stroke_width=1.6).move_to(self.P(ox + bw / 2, 65))
        fill_bar = Rectangle(width=(6200 / 6500) * bw * self.k, height=9 * self.k, fill_color=GREEN, fill_opacity=0.88, stroke_width=0).move_to(self.P(ox + (6200 / 6500) * bw / 2, 65))
        bl1 = self.tex_at(r"\$6200", ox + 28, 74, GREEN, 3.6, max_w=24)
        bl2 = self.tex_at(r"\text{Limit } \$6500", ox + bw - 14, 74, INK, 3.3, max_w=32)
        self.play(FadeIn(bg_bar), FadeIn(fill_bar), FadeIn(bl1, bl2), run_time=0.65)
        ans = make_badge(self, r"\text{Yes! }(\$300\text{ under budget})", 57, 88, 80, 11, "#dff3e6", GREEN, GREEN, size=4.1, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 88), color=GREEN, line_length=0.25, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; \$6200 \le \$6500\;(\text{Yes})", GREEN, size=4.1, gap=2.6)
        self.mark_stop(0.6)
