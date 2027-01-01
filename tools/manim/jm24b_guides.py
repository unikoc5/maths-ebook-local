"""Animated white-background Manim guides for S3 JM24 (B) Scientific Notation.

Calm classroom pace (PACE = 1.65), 100% genuine MathTex, zero overlaps:
- Q22: (4 × 10^4) × (5.5 × 10^8) — Split lanes + re-normalize 22 × 10^{12} -> 2.2 × 10^{13}.
- Q26: 4.23 × 10^{-13} + 1.62 × 10^{-12} — Align mismatched powers before adding!
- Q36: (2 × 10^3 - 1000)/(1.2 × 10^9 + 8.8 × 10^9) — Factor common powers of 10 cleanly.
- Q49: Challenge (a) (10^{10})^{10^4} & (b) 25^{1024} × 8^{683} — Zip 5s & 2s into 10^{2048} × 2!
"""

import numpy as np
from manim import (
    Create,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Line,
    ReplacementTransform,
    VGroup,
)

from anim_fx import AMBER, CORAL, VIOLET, make_badge
from guide import BLUE, GREEN, INK, RED
from jm24a_guides import Jm24Film


class Q22(Jm24Film):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q22: Multiply & Re-Norm")

        # ── ACT 1: Two parallel lanes (Numbers vs Powers of 10) ──
        self.step_line("1. Group numbers & powers:", INK, size=3.8, bold=True, dy=4.8)
        lane_n = make_badge(self, r"\text{Numbers: } 4 \times 5.5 = 22", 57, 24, 86, 14, "#eff6ff", BLUE, BLUE, size=4.2, sw=1.8)
        lane_p = make_badge(self, r"\text{Powers: } 10^4 \times 10^8 = 10^{4+8} = 10^{12}", 57, 44, 92, 14, "#fffbeb", AMBER, AMBER, size=3.9, sw=1.8)
        self.play(GrowFromCenter(lane_n), run_time=0.5)
        self.play(GrowFromCenter(lane_p), run_time=0.5)
        self.tex_line(r"= (4 \times 5.5) \times 10^{4+8}", BLUE, size=3.7, gap=2.6)
        self.tex_line(r"= 22 \times 10^{12}", INK, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Re-normalize alert! 22 >= 10 -> 2.2 × 10^1 ──
        self.step_line("2. Fix 22 ≥ 10 (must be < 10):", CORAL, size=3.7, bold=True, dy=4.8)
        alert = make_badge(self, r"22 = 2.2 \times 10^1 \;\;(\text{shift left 1})", 57, 65, 88, 13, "#fff1f2", CORAL, CORAL, size=3.8, sw=1.7)
        self.play(GrowFromCenter(alert), Flash(self.P(57, 65), color=CORAL, line_length=0.22), run_time=0.55)
        self.tex_line(r"= (2.2 \times 10^1) \times 10^{12}", AMBER, size=3.8, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"2.2 \times 10^{13}", 57, 86, 60, 14, "#dff3e6", GREEN, GREEN, size=5.2, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 86), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 2.2 \times 10^{13}", GREEN, size=4.9, gap=2.6)
        self.mark_stop(0.55)


class Q26(Jm24Film):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q26: Align Powers First")

        # ── ACT 1: Show mismatched powers 10^{-13} vs 10^{-12} ──
        self.step_line("1. Powers don't match yet:", INK, size=3.8, bold=True, dy=4.8)
        t1 = make_badge(self, r"4.23 \times 10^{-13}", 32, 26, 44, 15, "#fff1f2", CORAL, CORAL, size=4.0, sw=1.8)
        pl = self.tex_at(r"+", 57, 26, INK, 4.8, max_w=6)
        t2 = make_badge(self, r"1.62 \times 10^{-12}", 82, 26, 44, 15, "#eff6ff", BLUE, BLUE, size=4.0, sw=1.8)
        warn = make_badge(self, r"10^{-13} \neq 10^{-12}\;\;(\text{align to } 10^{-12}!)", 57, 45, 88, 11, "#fffbeb", AMBER, AMBER, size=3.5, sw=1.6)
        self.play(FadeIn(t1, pl, t2), GrowFromCenter(warn), run_time=0.55)
        self.mark_stop(0.35)

        # ── ACT 2: Convert 4.23 × 10^{-13} -> 0.423 × 10^{-12} ──
        self.step_line("2. Shift 4.23 → 0.423:", BLUE, size=3.8, bold=True, dy=4.8)
        t1_new = make_badge(self, r"0.423 \times 10^{-12}", 32, 26, 44, 15, "#dff3e6", GREEN, GREEN, size=3.9, sw=1.8)
        lock = make_badge(self, r"\text{Both share } 10^{-12}\;\checkmark", 57, 45, 68, 11, "#dff3e6", GREEN, GREEN, size=3.8, sw=1.6)
        self.play(
            ReplacementTransform(t1, t1_new),
            ReplacementTransform(warn, lock),
            Flash(self.P(32, 26), color=GREEN, line_length=0.22),
            run_time=0.65,
        )
        self.tex_line(r"= 0.423 \times 10^{-12} + 1.62 \times 10^{-12}", BLUE, size=3.3, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Factor out 10^{-12} and add! ──
        self.step_line("3. Add front numbers:", GREEN, size=3.8, bold=True, dy=4.8)
        fac = make_badge(self, r"(0.423 + 1.62) \times 10^{-12}", 57, 65, 82, 13, "#eff6ff", BLUE, BLUE, size=4.1, sw=1.8)
        self.play(GrowFromCenter(fac), run_time=0.5)
        self.tex_line(r"= (0.423 + 1.62) \times 10^{-12}", INK, size=3.6, gap=2.6)

        ans = make_badge(self, r"2.043 \times 10^{-12}", 57, 85, 68, 14, "#dff3e6", GREEN, GREEN, size=5.0, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 85), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 2.043 \times 10^{-12}", GREEN, size=4.6, gap=2.6)
        self.mark_stop(0.55)


class Q36(Jm24Film):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q36: Factor Powers of 10")

        # ── ACT 1: Factor top & bottom separately ──
        self.step_line("1. Rewrite 1000 = 1 × 10³:", INK, size=3.8, bold=True, dy=4.8)
        top_b = make_badge(self, r"2\times 10^3 - 1\times 10^3", 57, 24, 78, 14, "#eff6ff", BLUE, BLUE, size=4.2, sw=1.8)
        bar = Line(self.P(14, 38), self.P(100, 38), color=INK, stroke_width=2.8)
        bot_b = make_badge(self, r"(1.2 + 8.8) \times 10^9", 57, 52, 78, 14, "#fffbeb", AMBER, AMBER, size=4.2, sw=1.8)
        self.play(FadeIn(top_b, bar, bot_b), run_time=0.55)
        self.tex_line(r"= \dfrac{(2-1)\times 10^3}{(1.2+8.8)\times 10^9}", BLUE, size=3.7, gap=2.7)
        self.mark_stop(0.35)

        # ── ACT 2: Collapse top -> 10^3, bottom -> 10 × 10^9 = 10^{10} ──
        self.step_line("2. Simplify top & bottom:", BLUE, size=3.8, bold=True, dy=4.8)
        top_2 = make_badge(self, r"1 \times 10^3 = 10^3", 57, 24, 62, 14, "#eff6ff", BLUE, BLUE, size=4.4, sw=1.8)
        bot_2 = make_badge(self, r"10 \times 10^9 = 10^{10}", 57, 52, 68, 14, "#fffbeb", AMBER, AMBER, size=4.4, sw=1.8)
        self.play(
            ReplacementTransform(top_b, top_2),
            ReplacementTransform(bot_b, bot_2),
            Flash(self.P(57, 52), color=AMBER, line_length=0.22),
            run_time=0.65,
        )
        self.tex_line(r"= \dfrac{10^3}{10^{10}} = 10^{3-10}", INK, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Final scientific notation 1 × 10^{-7} ──
        self.step_line("3. Keep '1 ×' in sci. notation:", GREEN, size=3.7, bold=True, dy=4.8)
        ans = make_badge(self, r"10^{-7} = 1 \times 10^{-7}", 57, 80, 74, 15, "#dff3e6", GREEN, GREEN, size=4.8, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 80), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 1 \times 10^{-7}", GREEN, size=4.9, gap=2.6)
        self.mark_stop(0.55)


class Q49(Jm24Film):
    PAGE = 10

    def construct(self):
        super().construct()
        self.title_card("Q49: Counting Zeros")

        # ── ACT 1: Part (a) (10^{10})^{10^4} ──
        self.step_line("(a) Multiply outer powers:", INK, size=3.8, bold=True, dy=4.8)
        a1 = make_badge(self, r"(10^{10})^{10^4} = 10^{10 \times 10^4}", 57, 26, 86, 15, "#eff6ff", BLUE, BLUE, size=4.3, sw=1.8)
        a2 = make_badge(self, r"= 10^{10^5} = 10^{100\,000}", 57, 46, 78, 14, "#dff3e6", GREEN, GREEN, size=4.4, sw=1.8)
        a3 = make_badge(self, r"\text{100 000 trailing zeros!}", 57, 68, 76, 13, "#dff3e6", GREEN, GREEN, size=4.2, sw=2.0)
        self.play(GrowFromCenter(a1), run_time=0.5)
        self.play(GrowFromCenter(a2), run_time=0.5)
        self.play(GrowFromCenter(a3), Flash(self.P(57, 68), color=GREEN, line_length=0.24), run_time=0.5)
        self.tex_line(r"\text{(a) } 10^{10^5} = 10^{100\,000}", BLUE, size=3.8, gap=2.5)
        self.tex_line(r"\Rightarrow 100\,000\text{ zeros}", GREEN, size=4.0, gap=2.7)
        self.mark_stop(0.45)

        # ── ACT 2: Part (b) 25^{1024} × 8^{683} — Zip 5s & 2s into 10s! ──
        self.play(FadeOut(a1, a2, a3), run_time=0.35)
        self.step_line("(b) Make pairs of (5 × 2) = 10:", AMBER, size=3.7, bold=True, dy=4.8)

        b5 = make_badge(self, r"(5^2)^{1024} = 5^{2048}", 32, 26, 46, 14, "#fffbeb", AMBER, AMBER, size=3.8, sw=1.8)
        b2 = make_badge(self, r"(2^3)^{683} = 2^{2049}", 82, 26, 46, 14, "#eff6ff", BLUE, BLUE, size=3.8, sw=1.8)
        self.play(GrowFromCenter(b5), GrowFromCenter(b2), run_time=0.55)
        self.tex_line(r"\text{(b) } = 5^{2048} \times 2^{2049}", INK, size=3.8, gap=2.5)

        split_b = make_badge(self, r"5^{2048} \times 2^{2048} \times 2 = (5\times 2)^{2048} \times 2", 57, 50, 98, 14, "#f5f3ff", VIOLET, VIOLET, size=3.4, sw=1.8)
        self.play(GrowFromCenter(split_b), Flash(self.P(57, 50), color=VIOLET, line_length=0.22), run_time=0.6)
        self.tex_line(r"= (5\times 2)^{2048}\times 2 = 2\times 10^{2048}", BLUE, size=3.5, gap=2.6)
        self.mark_stop(0.35)

        ans_b = make_badge(self, r"2 \times 10^{2048} \;\Rightarrow\; 2048\text{ zeros}", 57, 78, 86, 15, "#dff3e6", GREEN, GREEN, size=4.2, sw=2.0)
        self.play(GrowFromCenter(ans_b), Flash(self.P(57, 78), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 2048\text{ zeros}", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.55)
