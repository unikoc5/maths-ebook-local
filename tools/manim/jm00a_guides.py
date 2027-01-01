"""Animated 4-act white-background Manim guides for S1 JM00 (A) Basic Computation.

Upgraded to Q20 Gold Standard (real derivation + animated visual + zero skipped steps):
- Q11: Act 1 short-division ladder (÷2, ÷2, ÷3, ÷3 -> HCF = 36 m); Act 2 garden trees widen 12->18->36 m counting 4+3+4+3=14!
- Q12: Act 1 bars 50 & 57 shatter remainders 8 & 1 -> 42 & 56; Act 2 short-division ladder (÷2, ÷7 -> 14); Act 3 slice into 3 & 4 green packs!
- Q21: Act 1 short-division ladder (12,30,36 -> LCM = 180 min = 3 h); Act 2 live 3-platform clock sweeping 0->180 with sync flashes -> 11:00 a.m.!
- Q25: Visual bottom-up continued fraction tower with 180° Rotate reciprocal flips (3/2->2/3, 5/3->3/5, 8/5->5/8)!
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
    PI,
    Rectangle,
    ReplacementTransform,
    Rotate,
    SurroundingRectangle,
    Transform,
    VGroup,
    ValueTracker,
    always_redraw,
)

from anim_fx import AMBER, CORAL, VIOLET, make_badge
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Jm00Film(Jm10cFilm):
    """Calm classroom teaching pace (1.85x slower than original fast transitions)."""

    PACE = 1.85

    def play(self, *args, **kwargs):
        rt = kwargs.get("run_time", 1.0)
        kwargs["run_time"] = round(rt * self.PACE, 2)
        return super().play(*args, **kwargs)

    def wait(self, duration=1.0, *args, **kwargs):
        return super().wait(round(duration * self.PACE, 2), *args, **kwargs)


def draw_ladder(scene, cx, top_y, rows, title_tex=None):
    """Build animated short-division ladder rows: [(divisor, vals_tuple), ...]. Returns list of VGroups."""
    groups = []
    if title_tex:
        hdr = scene.tex_at(title_tex, cx, top_y - 10.5, INK, 3.8, max_w=78)
        groups.append(VGroup(hdr))
    row_h = 13.5
    n_cols = len(rows[0][1])
    w = 24 + n_cols * 17
    x_l = cx - w / 2
    x_div = x_l + 15
    for i, (div, vals) in enumerate(rows):
        ry = top_y + i * row_h
        g = VGroup()
        if div is not None:
            d_mob = scene.tex_at(str(div), x_l + 7, ry, CORAL, 4.2, max_w=10)
            vl = Line(scene.P(x_div, ry - 6.0), scene.P(x_div, ry + 6.5), color=INK, stroke_width=2.2)
            hl = Line(scene.P(x_div, ry + 6.5), scene.P(x_l + w, ry + 6.5), color=INK, stroke_width=2.2)
            g.add(d_mob, vl, hl)
        for j, v in enumerate(vals):
            vx = x_div + 11 + j * ((w - 22) / max(1, n_cols - 1) if n_cols > 1 else 0)
            if n_cols == 2:
                vx = x_div + 18 + j * 22
            elif n_cols == 3:
                vx = x_div + 12 + j * 18
            col = GREEN if div is None else BLUE
            g.add(scene.tex_at(str(v), vx, ry, col, 4.2, max_w=14))
        groups.append(g)
    return groups


class Q11(Jm00Film):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q11: Garden Trees")

        # ── ACT 1: Short-division ladder to find HCF(108, 144) = 36 m ──
        self.step_line("1. Find HCF(108, 144):", INK, size=4.0, bold=True, dy=4.8)
        rows = [
            (2, (108, 144)),
            (2, (54, 72)),
            (3, (27, 36)),
            (3, (9, 12)),
            (None, (3, 4)),
        ]
        ladder = draw_ladder(self, 57, 25, rows, r"\text{Short Division (stop when coprime)}")
        for i, g in enumerate(ladder):
            self.play(FadeIn(g), run_time=0.45 if i > 0 else 0.35)
        hcf_b = make_badge(self, r"\text{H.C.F.} = 2\times 2\times 3\times 3 = 36\text{ m}", 57, 89, 86, 11, "#eff6ff", BLUE, BLUE, size=3.9, sw=1.8)
        self.play(GrowFromCenter(hcf_b), Flash(self.P(57, 89), color=BLUE, line_length=0.22, num_lines=10), run_time=0.5)
        self.tex_line(r"108 = 2^2\times 3^3,\; 144 = 2^4\times 3^2", INK, size=3.5, gap=2.5)
        self.tex_line(r"\text{H.C.F.} = 2^2\times 3^2 = 36\text{ m}", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.45)

        # ── ACT 2: Clear ladder, animate garden spacing widening 12 -> 18 -> 36 m ──
        self.play(FadeOut(*ladder, hcf_b), run_time=0.4)
        self.step_line("2. Widen spacing on garden:", GREEN, size=4.0, bold=True, dy=4.8)

        rx, ry, rw, rh = 24.0, 26.0, 66.0, 44.0
        garden = Rectangle(
            width=rw * self.k, height=rh * self.k,
            fill_color="#ecfdf5", fill_opacity=0.88, stroke_color=GREEN, stroke_width=2.8,
        ).move_to(self.P(rx + rw / 2, ry + rh / 2))
        l_top = self.tex_at(r"144\text{ m}", rx + rw / 2, ry - 5.5, INK, 4.0, max_w=26)
        l_left = self.tex_at(r"108\text{ m}", rx - 10.5, ry + rh / 2, INK, 3.8, max_w=20)
        self.play(FadeIn(garden, l_top, l_left), run_time=0.4)

        def make_trees(step):
            nx, ny = 144 // step, 108 // step
            pts = set()
            for i in range(nx + 1):
                pts.add((rx + (i / nx) * rw, ry))
                pts.add((rx + (i / nx) * rw, ry + rh))
            for j in range(ny + 1):
                pts.add((rx, ry + (j / ny) * rh))
                pts.add((rx + rw, ry + (j / ny) * rh))
            col = GREEN if step == 36 else (AMBER if step == 18 else BLUE)
            rad = 0.12 if step == 36 else 0.085
            return VGroup(*[Dot(self.P(px, py), radius=rad, color=col) for px, py in pts])

        t12 = make_trees(12)
        tag = make_badge(self, r"\text{step} = 12\text{ m}\;(42\text{ trees})", 57, 84, 72, 11, "#eff6ff", BLUE, BLUE, size=3.9, sw=1.6)
        self.play(FadeIn(t12, tag), run_time=0.5)
        self.mark_stop(0.25)

        t18 = make_trees(18)
        tag2 = make_badge(self, r"\text{step} = 18\text{ m}\;(28\text{ trees})", 57, 84, 72, 11, "#fffbeb", AMBER, AMBER, size=3.9, sw=1.6)
        self.play(FadeOut(t12, tag), FadeIn(t18, tag2), run_time=0.6)

        t36 = make_trees(36)
        tag3 = make_badge(self, r"\text{step} = 36\text{ m}\;(14\text{ trees}\;\checkmark)", 57, 84, 76, 11, "#dff3e6", GREEN, GREEN, size=3.9, sw=1.8)
        self.play(FadeOut(t18, tag2), FadeIn(t36, tag3), Flash(self.P(rx + rw / 2, ry + rh / 2), color=GREEN, line_length=0.3, num_lines=12), run_time=0.65)
        self.mark_stop(0.35)

        # ── ACT 3: Perimeter count without double-counting corners ──
        seg_l = self.tex_at(r"4", rx + rw / 2, ry + 5.5, GREEN, 4.0, max_w=10)
        seg_b = self.tex_at(r"4", rx + rw / 2, ry + rh - 5.5, GREEN, 4.0, max_w=10)
        seg_r = self.tex_at(r"3", rx + rw - 6, ry + rh / 2, GREEN, 4.0, max_w=10)
        seg_w = self.tex_at(r"3", rx + 6, ry + rh / 2, GREEN, 4.0, max_w=10)
        self.play(FadeIn(seg_l, seg_b, seg_r, seg_w), run_time=0.5)
        self.tex_line(r"\text{Gaps} = 2(4+3) = 14\text{ trees}", INK, size=4.1, gap=2.6)
        self.tex_line(r"\therefore\; 36\text{ m},\; 14\text{ trees}", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.6)


class Q12(Jm00Film):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q12: Book Sharing")

        # ── ACT 1: Slice & shatter remainders 8 and 1 ──
        ox, sc = 16.0, 1.35
        b50 = Rectangle(width=42 * sc * self.k, height=12 * self.k, fill_color="#dbeafe", fill_opacity=0.95, stroke_color=BLUE, stroke_width=2.0).move_to(self.P(ox + 21 * sc, 30))
        r8 = Rectangle(width=8 * sc * self.k, height=12 * self.k, fill_color="#ffe4e6", fill_opacity=0.95, stroke_color=CORAL, stroke_width=2.0).move_to(self.P(ox + 46 * sc, 30))
        t50 = self.tex_at(r"42", ox + 21 * sc, 30, BLUE, 4.4, max_w=20)
        t8 = self.tex_at(r"+8", ox + 46 * sc, 30, CORAL, 3.8, max_w=12)

        b57 = Rectangle(width=56 * sc * self.k, height=12 * self.k, fill_color="#dbeafe", fill_opacity=0.95, stroke_color=BLUE, stroke_width=2.0).move_to(self.P(ox + 28 * sc, 52))
        r1 = Rectangle(width=2.8 * sc * self.k, height=12 * self.k, fill_color="#ffe4e6", fill_opacity=0.95, stroke_color=CORAL, stroke_width=2.0).move_to(self.P(ox + 57.4 * sc, 52))
        t57 = self.tex_at(r"56", ox + 28 * sc, 52, BLUE, 4.4, max_w=20)
        t1 = self.tex_at(r"+1", ox + 63.5 * sc, 52, CORAL, 3.6, max_w=10)
        bars_g = VGroup(b50, t50, b57, t57)

        self.add(b50, r8, t50, t8, b57, r1, t57, t1)
        self.step_line("1. Remove remainders 8 & 1:", INK, size=4.0, bold=True, dy=4.8)
        self.mark_stop(0.35)

        self.play(
            r8.animate.shift(np.array([0.7, 0.25, 0])).set_opacity(0),
            t8.animate.shift(np.array([0.7, 0.25, 0])).set_opacity(0),
            r1.animate.shift(np.array([0.7, -0.25, 0])).set_opacity(0),
            t1.animate.shift(np.array([0.7, -0.25, 0])).set_opacity(0),
            Flash(r8.get_center(), color=RED, line_length=0.22),
            Flash(r1.get_center(), color=RED, line_length=0.22),
            run_time=0.7,
        )
        self.tex_line(r"50-8=42,\quad 57-1=56", BLUE, size=4.1, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Short division ladder for HCF(42, 56) = 14 ──
        self.play(FadeOut(bars_g), run_time=0.35)
        self.step_line("2. Find HCF(42, 56):", BLUE, size=4.0, bold=True, dy=4.8)
        ladder = draw_ladder(self, 57, 30, [
            (2, (42, 56)),
            (7, (21, 28)),
            (None, (3, 4)),
        ], r"\text{Short Division}")
        for g in ladder:
            self.play(FadeIn(g), run_time=0.5)
        hcf_b = make_badge(self, r"\text{H.C.F.} = 2 \times 7 = 14", 57, 78, 72, 12, "#eff6ff", BLUE, BLUE, size=4.6, sw=1.8)
        self.play(GrowFromCenter(hcf_b), Flash(self.P(57, 78), color=BLUE, line_length=0.22), run_time=0.5)
        self.tex_line(r"\text{H.C.F.}(42,56) = 2\times 7 = 14", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.4)

        # ── ACT 3: Slice bars into equal green groups of 14! ──
        self.play(FadeOut(*ladder, hcf_b), run_time=0.35)
        b50n = Rectangle(width=42 * sc * self.k, height=12 * self.k, fill_color="#dff3e6", fill_opacity=0.95, stroke_color=GREEN, stroke_width=2.2).move_to(self.P(ox + 21 * sc, 30))
        b57n = Rectangle(width=56 * sc * self.k, height=12 * self.k, fill_color="#dff3e6", fill_opacity=0.95, stroke_color=GREEN, stroke_width=2.2).move_to(self.P(ox + 28 * sc, 52))
        cuts = []
        for k in (14, 28):
            cuts.append(Line(self.P(ox + k * sc, 24), self.P(ox + k * sc, 36), color=GREEN, stroke_width=3.0))
        for k in (14, 28, 42):
            cuts.append(Line(self.P(ox + k * sc, 46), self.P(ox + k * sc, 58), color=GREEN, stroke_width=3.0))
        lbls = [
            self.tex_at(r"14", ox + (7 + i * 14) * sc, 30, GREEN, 3.8, max_w=10) for i in range(3)
        ] + [
            self.tex_at(r"14", ox + (7 + i * 14) * sc, 52, GREEN, 3.8, max_w=10) for i in range(4)
        ]
        self.step_line("3. Equal packs of 14:", GREEN, size=4.0, bold=True, dy=4.8)
        self.play(FadeIn(b50n, b57n), *[Create(c) for c in cuts], FadeIn(*lbls), run_time=0.75)
        ans = make_badge(self, r"14\text{ children}", 57, 78, 62, 13, "#dff3e6", GREEN, GREEN, size=5.0, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 78), color=GREEN, line_length=0.26, num_lines=10), run_time=0.55)
        self.tex_line(r"3\text{ \& }4\text{ books each}", INK, size=3.9, gap=2.5)
        self.tex_line(r"\therefore\; 14\text{ children}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q21(Jm00Film):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q21: 3-Train LCM")

        # ── ACT 1: Short-division ladder for LCM(12, 30, 36) = 180 min ──
        self.step_line("1. Find LCM(12, 30, 36):", INK, size=4.0, bold=True, dy=4.8)
        ladder = draw_ladder(self, 57, 26, [
            (2, (12, 30, 36)),
            (2, (6, 15, 18)),
            (3, (3, 15, 9)),
            (None, (1, 5, 3)),
        ], r"\text{Short Division (L.C.M.)}")
        for g in ladder:
            self.play(FadeIn(g), run_time=0.45)
        lcm_b = make_badge(self, r"2\times 2\times 3\times 1\times 5\times 3 = 180\text{ min}", 57, 86, 94, 12, "#eff6ff", BLUE, BLUE, size=3.6, sw=1.8)
        self.play(GrowFromCenter(lcm_b), Flash(self.P(57, 86), color=BLUE, line_length=0.22, num_lines=10), run_time=0.55)
        self.tex_line(r"\text{L.C.M.} = 180\text{ min} = 3\text{ h}", BLUE, size=4.0, gap=2.6)
        self.mark_stop(0.45)

        # ── ACT 2: Live 3-platform sweeping clock timeline ──
        self.play(FadeOut(*ladder, lcm_b), run_time=0.35)
        self.step_line("2. Sweep clock 0 → 180 min:", BLUE, size=4.0, bold=True, dy=4.8)

        x0, x1 = 22.0, 98.0
        plats = [("A (12m)", 12, 28.0, BLUE), ("B (30m)", 30, 44.0, AMBER), ("C (36m)", 36, 60.0, GREEN)]
        base = VGroup()
        for lbl, step, yy, col in plats:
            base.add(self.tex_at(lbl, 11, yy, col, 3.1, max_w=18))
            base.add(Line(self.P(x0, yy), self.P(x1, yy), color="#cbd5e1", stroke_width=4.0))
            for m in range(0, 181, step):
                px = x0 + (m / 180.0) * (x1 - x0)
                base.add(Dot(self.P(px, yy), radius=0.06 if m < 180 else 0.12, color=col))
        self.add(base)

        t_tr = ValueTracker(0.0)
        needle = always_redraw(lambda: Line(
            self.P(x0 + (t_tr.get_value() / 180.0) * (x1 - x0), 20),
            self.P(x0 + (t_tr.get_value() / 180.0) * (x1 - x0), 68),
            color=RED if t_tr.get_value() < 180 else GREEN, stroke_width=3.2,
        ))
        clk = always_redraw(lambda: self.tex_at(
            rf"+{int(t_tr.get_value())}\text{{ min}}", 59, 73, INK, 4.3, max_w=36,
        ))
        self.add(needle, clk)

        # Sweep to 60 (A+B sync!), 120 (A+B sync!), then 180 (ALL 3 SYNC!)
        self.play(t_tr.animate.set_value(60.0), run_time=0.85)
        self.play(Flash(self.P(x0 + (60 / 180) * (x1 - x0), 36), color=AMBER, line_length=0.18, num_lines=6), run_time=0.3)
        self.play(t_tr.animate.set_value(180.0), run_time=1.35)
        self.play(Flash(self.P(x1, 44.0), color=GREEN, line_length=0.35, num_lines=12), run_time=0.5)
        self.mark_stop(0.35)

        self.step_line("3. Add 3 hours to 8:00 a.m.:", GREEN, size=4.0, bold=True, dy=4.8)
        ans = make_badge(self, r"8{:}00 + 3\text{ h} = 11{:}00\text{ a.m.}", 57, 88, 84, 12, "#dff3e6", GREEN, GREEN, size=4.4, sw=1.8)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 88), color=GREEN, line_length=0.25, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; 11{:}00\text{ a.m.}", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q25(Jm00Film):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q25: Fraction Tower")

        # 3 bottom-up steps: highlight bottom rung -> add -> upright reciprocal swap (num <-> den) -> collapse!
        rungs = [
            (
                r"\dfrac{1}{1+\dfrac{1}{1+\dfrac{1}{1+\tfrac{1}{2}}}}",
                r"1+\dfrac{1}{2} = \dfrac{3}{2}",
                "3", "2",
                r"\dfrac{1}{1+\dfrac{1}{1+\tfrac{2}{3}}}",
                r"1+\tfrac{1}{2}=\tfrac{3}{2}\;\Rightarrow\;1\div\tfrac{3}{2}=\tfrac{2}{3}",
            ),
            (
                r"\dfrac{1}{1+\dfrac{1}{1+\tfrac{2}{3}}}",
                r"1+\dfrac{2}{3} = \dfrac{5}{3}",
                "5", "3",
                r"\dfrac{1}{1+\tfrac{3}{5}}",
                r"1+\tfrac{2}{3}=\tfrac{5}{3}\;\Rightarrow\;1\div\tfrac{5}{3}=\tfrac{3}{5}",
            ),
            (
                r"\dfrac{1}{1+\tfrac{3}{5}}",
                r"1+\dfrac{3}{5} = \dfrac{8}{5}",
                "8", "5",
                r"\dfrac{5}{8}",
                r"1+\tfrac{3}{5}=\tfrac{8}{5}\;\Rightarrow\;1\div\tfrac{8}{5}=\tfrac{5}{8}",
            ),
        ]

        cur = self.tex_at(rungs[0][0], 31, 48, INK, 4.9, max_w=50)
        self.add(cur)
        self.step_line("Collapse from the bottom UP:", INK, size=3.9, bold=True, dy=4.8)
        self.mark_stop(0.35)

        for i, (_, sum_tex, num_s, den_s, next_tex, note_tex) in enumerate(rungs):
            # Step A: Highlight exact bottom sum submobjects (last 5 glyphs: 1 + a/b) via SurroundingRectangle — zero cut-through!
            sub_add = VGroup(*cur[0][-5:])
            hl_box = SurroundingRectangle(
                sub_add,
                color=AMBER,
                fill_color="#fffbeb",
                fill_opacity=0.28,
                stroke_width=2.0,
                corner_radius=0.06,
                buff=0.048,
            ).set_z_index(-1)
            add_lbl = self.tex_at(r"\text{1. Add bottom rung:}", 82, 18, AMBER, 3.4, max_w=46)
            card = make_badge(self, sum_tex, 82, 31, 46, 15, "#fffbeb", AMBER, AMBER, size=4.1, sw=1.8)
            self.play(Create(hl_box), sub_add.animate.set_color(AMBER), FadeIn(add_lbl), GrowFromCenter(card), run_time=0.45)

            # Step B: Expand highlight box cleanly to exact reciprocal sub-fraction (last 7 glyphs: 1 / (1 + a/b))
            accent = BLUE if i < 2 else GREEN
            bg_col = "#eff6ff" if i < 2 else "#dff3e6"
            sub_rec = VGroup(*cur[0][-7:])
            hl_box_rec = SurroundingRectangle(
                sub_rec,
                color=accent,
                fill_color=bg_col,
                fill_opacity=0.22,
                stroke_width=2.2,
                corner_radius=0.08,
                buff=0.10,
            ).set_z_index(-1)
            rec_lbl = self.tex_at(r"\text{2. Reciprocal (swap top \& bottom):}", 82, 48, accent, 3.1, max_w=52)
            rec_box = Rectangle(
                width=46 * self.k, height=22 * self.k,
                fill_color=bg_col, fill_opacity=0.95, stroke_color=accent, stroke_width=1.8,
            ).round_corners(0.14).move_to(self.P(82, 65))
            lhs_div = self.tex_at(rf"\dfrac{{1}}{{\;\tfrac{{{num_s}}}{{{den_s}}}\;}}", 69.5, 65, INK, 3.9, max_w=16)
            arrow_m = self.tex_at(r"\to", 80.5, 65, accent, 3.8, max_w=8)
            eq_m = self.tex_at(r"=", 80.5, 65, accent, 3.8, max_w=8)

            # Separate upright numerator, fraction bar, and denominator that swap smoothly around the outside!
            fx = 92.5
            fy = 65.0
            bar = Line(self.P(fx - 4.2, fy), self.P(fx + 4.2, fy), color=accent, stroke_width=2.6)
            top_m = self.tex_at(num_s, fx, fy - 4.6, AMBER, 4.4, max_w=10)
            bot_m = self.tex_at(den_s, fx, fy + 4.6, accent, 4.4, max_w=10)

            self.play(
                Transform(hl_box, hl_box_rec),
                sub_rec.animate.set_color(accent),
                FadeIn(rec_lbl, rec_box, lhs_div, arrow_m, bar, top_m, bot_m),
                run_time=0.45,
            )
            p_top = top_m.get_center().copy()
            p_bot = bot_m.get_center().copy()
            # Same-sign path_arc=-PI sends top_m clockwise (right arc) and bot_m clockwise (left arc) — zero collision!
            self.play(
                top_m.animate(path_arc=-PI).move_to(p_bot).set_color(accent),
                bot_m.animate(path_arc=-PI).move_to(p_top).set_color(accent),
                ReplacementTransform(arrow_m, eq_m),
                Flash(self.P(fx, fy), color=accent, line_length=0.22, num_lines=8),
                run_time=0.8,
            )

            # Step C: Collapse tower on the left
            if i < 2:
                nxt = self.tex_at(next_tex, 31, 48, BLUE, 4.9, max_w=50)
                self.play(
                    FadeOut(cur, hl_box, add_lbl, card, rec_lbl, rec_box, lhs_div, eq_m, bar, top_m, bot_m),
                    FadeIn(nxt),
                    Flash(self.P(31, 48), color=AMBER, line_length=0.25, num_lines=8),
                    run_time=0.55,
                )
                cur = nxt
                self.tex_line(note_tex, BLUE, size=3.55, gap=2.7)
                self.mark_stop(0.35)
            else:
                ans = make_badge(self, r"\dfrac{5}{8}", 57, 50, 44, 22, "#dff3e6", GREEN, GREEN, size=6.6, sw=2.2)
                self.play(
                    FadeOut(cur, hl_box, add_lbl, card, rec_lbl, rec_box, lhs_div, eq_m, bar, top_m, bot_m),
                    GrowFromCenter(ans),
                    Flash(self.P(57, 50), color=GREEN, line_length=0.32, num_lines=12),
                    run_time=0.65,
                )
                self.tex_line(note_tex, GREEN, size=3.55, gap=2.7)
                self.tex_line(r"\therefore\; \dfrac{5}{8}", GREEN, size=5.2, gap=2.6)
                self.mark_stop(0.6)
