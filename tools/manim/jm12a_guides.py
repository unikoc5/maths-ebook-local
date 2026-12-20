"""White-background 4-act Manim guides for S2 JM12 (A) Identities and Factorization.

Scenes:
  - Q28: (a+3)^2 + (a+7)(a+3) -> split square, merge bracket, reveal hidden factor 2 -> 2(a+3)(a+5)
  - Q32: uv^3 - u^2v^2 + 2mv - 2mu -> 2+2 grouping, pull uv^2 & 2m, merge (v-u)
  - Q49: 2a^2 - 2ac - 3a + 3c -> group pairs, pull 2a & -3 with sign-flip animation -> (a-c)(2a-3)
  - Q50: 3mx - 4my + 5mz - 3nx + 4ny - 5nz -> 3+3 grouping & -n sign-flip -> (3x-4y+5z)(m-n)
"""

import numpy as np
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

from anim_fx import AMBER, CORAL, TEAL, VIOLET, make_badge, shatter_ring
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q28(Jm10cFilm):
    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q28: Hidden Factor 2")

        # Act 1: Split (a+3)^2 into two visible bracket cards
        b1 = make_badge(self, r"(a+3)", 24, 34, 24, 13, "#eff6ff", BLUE, BLUE, size=4.6, sw=2.0)
        b2 = make_badge(self, r"(a+3)", 24, 52, 24, 13, "#eff6ff", BLUE, BLUE, size=4.6, sw=2.0)
        plus = self.tex_at(r"+", 52, 43, INK, 5.8, max_w=8)
        b3 = make_badge(self, r"(a+7)", 76, 34, 24, 13, "#fffbeb", AMBER, AMBER, size=4.6, sw=2.0)
        b4 = make_badge(self, r"(a+3)", 76, 52, 24, 13, "#eff6ff", BLUE, BLUE, size=4.6, sw=2.0)

        sq = make_badge(self, r"(a+3)^2", 24, 43, 28, 15, "#dbeafe", BLUE, BLUE, size=4.8, sw=2.2)
        self.play(FadeIn(sq, plus, b3, b4), run_time=0.45)
        self.step_line("Expand the square:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"(a+3)(a+3) + (a+7)(a+3)", BLUE, size=3.9, gap=2.4)
        self.play(ReplacementTransform(sq, b1), GrowFromCenter(b2), run_time=0.55)
        self.mark_stop(0.35)

        # Act 2: Merge the matching (a+3) brackets physically!
        self.step_line("Pull out (a+3):", BLUE, size=4.0, bold=True, dy=4.8)
        self.play(Indicate(b2, color=BLUE), Indicate(b4, color=BLUE), run_time=0.45)
        merged_left = make_badge(self, r"(a+3)", 26, 76, 26, 14, "#dbeafe", BLUE, BLUE, size=4.8, sw=2.2)
        big_rhs = make_badge(self, r"[(a+3) + (a+7)]", 72, 76, 52, 14, "#fffbeb", AMBER, INK, size=4.2, sw=2.0)
        self.play(
            ReplacementTransform(b2, merged_left),
            FadeOut(b4, plus),
            ReplacementTransform(b1, big_rhs),
            FadeOut(b3),
            run_time=0.65,
        )
        self.tex_line(r"= (a+3)(2a+10)", INK, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        # Act 3: Reveal hidden factor 2 inside (2a+10)!
        stage = [m for m in self.mobjects if m.width < 11.0 and m.get_center()[0] < self.P(112, 0)[0]]
        self.play(*[FadeOut(m) for m in stage], run_time=0.35)
        c_mid = make_badge(self, r"(a+3)\,(2a+10)", 56, 36, 56, 16, "#fffbeb", AMBER, INK, size=5.0, sw=2.2)
        self.play(FadeIn(c_mid), run_time=0.4)
        self.step_line("Pull out hidden 2:", CORAL, size=4.0, bold=True, dy=4.8)
        shatter_ring(self, Circle(radius=0.45, color=AMBER, stroke_width=3.0).move_to(self.P(70, 36)), flash_color=AMBER)
        c_split = make_badge(self, r"2 \cdot (a+3) \cdot (a+5)", 56, 62, 66, 16, "#dff3e6", GREEN, GREEN, size=4.9, sw=2.2)
        self.play(ReplacementTransform(c_mid, c_split), Flash(self.P(56, 62), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"= 2(a+3)(a+5)", GREEN, size=4.6, gap=2.6)
        self.mark_stop(0.55)


class Q32(Jm10cFilm):
    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q32: 2+2 Grouping")

        g1 = make_badge(self, r"uv^3 - u^2v^2", 32, 34, 42, 16, "#eff6ff", BLUE, BLUE, size=4.8, sw=2.0)
        g2 = make_badge(self, r"+2mv - 2mu", 80, 34, 42, 16, "#fffbeb", AMBER, AMBER, size=4.8, sw=2.0)
        self.play(FadeIn(g1, g2), run_time=0.45)
        self.step_line("Group into two pairs:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"(uv^3 - u^2v^2) + (2mv - 2mu)", INK, size=3.7, gap=2.6)
        self.mark_stop(0.35)

        f1 = make_badge(self, r"uv^2\,(v - u)", 32, 58, 42, 15, "#dbeafe", BLUE, INK, size=4.7, sw=2.0)
        f2 = make_badge(self, r"+2m\,(v - u)", 80, 58, 42, 15, "#fef3c7", AMBER, INK, size=4.7, sw=2.0)
        self.step_line("Extract each HCF:", BLUE, size=4.0, bold=True, dy=4.8)
        self.play(FadeIn(f1), FadeIn(f2), run_time=0.55)
        self.tex_line(r"= uv^2(v-u) + 2m(v-u)", BLUE, size=3.8, gap=2.6)
        self.mark_stop(0.35)

        self.play(Indicate(f1, color=TEAL), Indicate(f2, color=TEAL), run_time=0.45)
        ans = make_badge(self, r"(v - u)\,(uv^2 + 2m)", 56, 82, 68, 16, "#dff3e6", GREEN, GREEN, size=5.0, sw=2.2)
        self.step_line("Merge (v - u):", GREEN, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 82), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"= (v-u)(uv^2+2m)", GREEN, size=4.5, gap=2.6)
        self.mark_stop(0.55)


class Q49(Jm10cFilm):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q49: Sign-Flip Trap")

        g1 = make_badge(self, r"2a^2 - 2ac", 32, 30, 42, 15, "#eff6ff", BLUE, BLUE, size=4.8, sw=2.0)
        g2 = make_badge(self, r"-3a + 3c", 80, 30, 40, 15, "#fff1f2", CORAL, CORAL, size=4.8, sw=2.0)
        self.play(FadeIn(g1, g2), run_time=0.45)
        self.step_line("Factor first pair:", BLUE, size=4.0, bold=True, dy=4.8)
        f1 = make_badge(self, r"2a\,(a - c)", 32, 54, 42, 15, "#dbeafe", BLUE, INK, size=4.8, sw=2.0)
        self.play(FadeIn(f1), run_time=0.45)
        self.tex_line(r"2a(a - c) + (-3a + 3c)", INK, size=3.8, gap=2.6)
        self.mark_stop(0.35)

        # Show sign-flip drama on -3a + 3c -> -3(a - c)
        self.step_line("Pull -3 (flip + to -):", CORAL, size=4.0, bold=True, dy=4.8)
        warn = make_badge(self, r"+3c = (-3)(-c)", 80, 44, 42, 11, "#fffbeb", AMBER, CORAL, size=3.9, sw=1.6)
        f2 = make_badge(self, r"-3\,(a - c)", 80, 58, 40, 15, "#ffe4e6", CORAL, INK, size=4.8, sw=2.2)
        self.play(FadeIn(warn), run_time=0.35)
        shatter_ring(self, Circle(radius=0.45, color=CORAL, stroke_width=3.0).move_to(self.P(80, 58)), flash_color=CORAL)
        self.play(GrowFromCenter(f2), run_time=0.5)
        self.tex_line(r"= 2a(a-c) - 3(a-c)", CORAL, size=4.0, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"(a - c)\,(2a - 3)", 56, 82, 64, 16, "#dff3e6", GREEN, GREEN, size=5.2, sw=2.2)
        self.step_line("Merge (a - c):", GREEN, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 82), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"= (a-c)(2a-3)", GREEN, size=4.6, gap=2.6)
        self.mark_stop(0.55)


class Q50(Jm10cFilm):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q50: 3+3 Grouping")

        g1 = make_badge(self, r"3mx - 4my + 5mz", 56, 26, 82, 13, "#eff6ff", BLUE, BLUE, size=4.6, sw=2.0)
        g2 = make_badge(self, r"-3nx + 4ny - 5nz", 56, 42, 82, 13, "#fff1f2", CORAL, CORAL, size=4.6, sw=2.0)
        self.play(FadeIn(g1, g2), run_time=0.45)
        self.step_line("Split into two triples:", INK, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"m(3x-4y+5z)", BLUE, size=3.9, gap=2.2)
        self.mark_stop(0.35)

        f1 = make_badge(self, r"+m\,(3x - 4y + 5z)", 56, 56, 82, 13, "#dbeafe", BLUE, INK, size=4.5, sw=2.0)
        f2 = make_badge(self, r"-n\,(3x - 4y + 5z)", 56, 70, 82, 13, "#ffe4e6", CORAL, INK, size=4.5, sw=2.0)
        self.play(ReplacementTransform(g1, f1), run_time=0.5)
        self.step_line("Pull -n (flip 3 signs):", CORAL, size=4.0, bold=True, dy=4.8)
        shatter_ring(self, Circle(radius=0.4, color=CORAL, stroke_width=3.0).move_to(self.P(56, 70)), flash_color=CORAL)
        self.play(ReplacementTransform(g2, f2), run_time=0.5)
        self.tex_line(r"-n(3x-4y+5z)", CORAL, size=3.9, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"(3x - 4y + 5z)\,(m - n)", 56, 86, 86, 14, "#dff3e6", GREEN, GREEN, size=4.7, sw=2.2)
        self.step_line("Merge bracket:", GREEN, size=4.0, bold=True, dy=4.8)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 86), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"= (3x-4y+5z)(m-n)", GREEN, size=3.8, gap=2.6)
        self.mark_stop(0.55)
