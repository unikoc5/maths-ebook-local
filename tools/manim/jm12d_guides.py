"""White-background 4-act Manim guides for S2 JM12 (D) Challenge Problems.

Scenes:
  - Q17: (1)(3)-(3)(5)+...-(99)(101) -> (2k)^2-1^2, collide_cancel -1^2/+1^2, pull -2, Gauss sum -> -5100
  - Q18: (a) collide p^2 & q^2 -> 4pq; (b) identity; (c) (u-3)(u-1)(u+1)(u+3)+16 -> collide -16/+16 -> (u^2-5)^2
"""

from manim import (
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    ReplacementTransform,
)

from anim_fx import AMBER, CORAL, TEAL, collide_cancel, make_badge, shatter_ring
from guide import BLUE, GREEN, INK, RED
from jm10c_guides import Jm10cFilm


class Q17(Jm10cFilm):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q17: Telescope Sum")

        # Act 1: Rewrite using (2k-1)(2k+1) = (2k)^2 - 1^2
        r1 = make_badge(self, r"(2^2-1^2) - (4^2-1^2) + (6^2-1^2) - (8^2-1^2) + \cdots", 56, 26, 94, 13, "#eff6ff", BLUE, BLUE, size=3.2, sw=2.0)
        self.play(FadeIn(r1), run_time=0.45)
        self.step_line("Rewrite as (2k)^2 - 1^2:", INK, size=3.9, bold=True, dy=4.8)
        self.tex_line(r"2^2 - 1^2 - 4^2 + 1^2 + \cdots", BLUE, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        # Act 2: Collide -1^2 and +1^2!
        m1 = self.tex_at(r"-1^2", 28, 46, CORAL, 5.0, max_w=16)
        p1 = self.tex_at(r"+1^2", 52, 46, CORAL, 5.0, max_w=16)
        m2 = self.tex_at(r"-1^2", 72, 46, CORAL, 5.0, max_w=16)
        p2 = self.tex_at(r"+1^2", 92, 46, CORAL, 5.0, max_w=16)
        self.play(FadeIn(m1, p1, m2, p2), run_time=0.35)
        self.step_line("Collide all -1^2 & +1^2:", CORAL, size=3.9, bold=True, dy=4.8)
        collide_cancel(self, m1, p1, result_tex=r"0", result_color=GREEN, size=4.2, mid_pt=self.P(40, 46), result_pos=self.P(40, 56))
        collide_cancel(self, m2, p2, result_tex=r"0", result_color=GREEN, size=4.2, mid_pt=self.P(82, 46), result_pos=self.P(82, 56))
        self.tex_line(r"(2^2-4^2)+(6^2-8^2)+\cdots", INK, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        # Act 3: Pull out -2 from every pair & apply Gauss sum!
        pair_b = make_badge(self, r"-2(2 + 4 + 6 + \cdots + 100)", 56, 70, 82, 12, "#fffbeb", AMBER, INK, size=4.3, sw=2.0)
        self.step_line("Pull out -2 per pair:", AMBER, size=3.9, bold=True, dy=4.8)
        self.play(GrowFromCenter(pair_b), run_time=0.5)
        self.tex_line(r"= -2(50 \times 51)", AMBER, size=4.3, gap=2.6)
        self.mark_stop(0.35)

        ans = make_badge(self, r"-2 \times 2550 = -5100", 56, 86, 70, 14, "#dff3e6", GREEN, GREEN, size=4.9, sw=2.2)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 86), color=GREEN, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; -5100", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.55)


class Q18(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q18: Perfect Square")

        # Act 1: Part (a) collide p^2 and q^2 -> 4pq
        pa = self.tex_at(r"p^2", 18, 28, BLUE, 4.6, max_w=12)
        qa = self.tex_at(r"+q^2", 36, 28, TEAL, 4.6, max_w=14)
        mp = self.tex_at(r"-p^2", 58, 28, BLUE, 4.6, max_w=14)
        mq = self.tex_at(r"-q^2", 78, 28, TEAL, 4.6, max_w=14)
        pq = self.tex_at(r"+4pq", 96, 28, GREEN, 4.6, max_w=16)
        self.play(FadeIn(pa, qa, mp, mq, pq), run_time=0.4)
        self.step_line("(a) Cancel p^2 and q^2:", BLUE, size=3.9, bold=True, dy=4.6)
        collide_cancel(self, pa, mp, result_tex=r"0", result_color=GREEN, size=4.0, mid_pt=self.P(38, 39), result_pos=self.P(38, 44))
        collide_cancel(self, qa, mq, result_tex=r"0", result_color=GREEN, size=4.0, mid_pt=self.P(60, 39), result_pos=self.P(60, 44))
        self.tex_line(r"(a)\; 4pq", GREEN, size=4.5, gap=2.4)
        self.mark_stop(0.35)

        # Act 2: Clear left stage -> Part (b) & Part (c) pairing
        stage = [m for m in self.mobjects if m.width < 11.0 and m.get_center()[0] < self.P(112, 0)[0]]
        self.play(*[FadeOut(m) for m in stage], run_time=0.35)

        b_card = make_badge(self, r"(x^2+b)(x^2+c) \equiv \left(x^2+\frac{b+c}{2}\right)^2 - \left(\frac{b-c}{2}\right)^2", 56, 24, 94, 14, "#f0fdfa", TEAL, INK, size=3.2, sw=1.8)
        self.play(FadeIn(b_card), run_time=0.45)
        self.step_line("(b) Identity holds:", TEAL, size=3.9, bold=True, dy=4.6)
        self.tex_line(r"b=-9,\; c=-1", TEAL, size=4.1, gap=2.4)
        self.mark_stop(0.35)

        # Act 3: Part (c) pair 4 odds & shatter -16 + 16!
        c1 = make_badge(self, r"(u^2-9)(u^2-1) + 16", 56, 46, 78, 12, "#eff6ff", BLUE, BLUE, size=4.4, sw=2.0)
        self.step_line("(c) Apply identity:", AMBER, size=3.9, bold=True, dy=4.6)
        self.play(GrowFromCenter(c1), run_time=0.45)

        c2_l = self.tex_at(r"(u^2 - 5)^2", 32, 66, INK, 4.7, max_w=34)
        c2_m = self.tex_at(r"-16", 62, 66, CORAL, 5.0, max_w=14)
        c2_p = self.tex_at(r"+16", 82, 66, CORAL, 5.0, max_w=14)
        self.play(FadeIn(c2_l, c2_m, c2_p), run_time=0.35)
        collide_cancel(self, c2_m, c2_p, result_tex=r"0", result_color=GREEN, size=4.4, mid_pt=self.P(72, 66), result_pos=self.P(72, 74))
        self.tex_line(r"(u^2-5)^2-16+16", CORAL, size=3.9, gap=2.4)
        self.mark_stop(0.35)

        ans = make_badge(self, r"(u^2 - 5)^2 \;\text{ (perfect square!)}", 56, 86, 84, 14, "#dff3e6", GREEN, GREEN, size=4.3, sw=2.2)
        self.play(GrowFromCenter(ans), Flash(self.P(56, 86), color=GREEN, num_lines=12), run_time=0.55)
        self.tex_line(r"= (u^2 - 5)^2", GREEN, size=4.6, gap=2.4)
        self.mark_stop(0.55)
