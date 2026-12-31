"""Animated 4-act white-background Manim guides for S1 JM00 (B) Divisibility Tests.

Upgraded to Q20 Gold Standard (real derivation + animated visual + zero skipped steps):
- Q11: Act 1 animate 9999 ÷ 6 = 1666 R 3 & shrinking remainder bar; Act 2 step down 9999->9996; Act 3 verify ÷2 AND ÷3!
- Q16: Act 1 slide digits of 5860x into sum = 19+x; Act 2 cycle x=2,5 (✓ ÷3) & x=8 (27 ÷ 9 SHATTERS!); Act 3 pop 2 or 5!
- Q22: Act 1 evaluate stained-card possibilities ({2,3,5,6} fails, {2,3,5,★} gives ★=8 -> 8532, compare 7632/6552/6543); Act 2 slide-sort 8532!
- Q25: Act 1 ÷4 test on ■6 eliminating evens -> ■ ∈ {1,3,5,7,9}; Act 2 sum 15+■+★ ÷ 9 pairing each odd ■ -> 6 valid pairs!
"""

import numpy as np
from manim import (
    Create,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    Line,
    Rectangle,
    VGroup,
)

from anim_fx import AMBER, CORAL, VIOLET, make_badge
from guide import BLUE, GREEN, INK, RED
from jm00a_guides import Jm00Film


class Q11(Jm00Film):
    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q11: Largest ÷6")

        # ── ACT 1: Divide 9999 ÷ 6 = 1666...3 with remainder bar ──
        self.step_line("1. Test 9999 ÷ 6:", INK, size=4.0, bold=True, dy=4.8)
        div_card = make_badge(self, r"9999 \div 6 = 1666\cdots 3", 57, 26, 78, 13, "#fff1f2", CORAL, CORAL, size=4.5, sw=1.8)
        self.play(GrowFromCenter(div_card), run_time=0.5)
        self.tex_line(r"9999 \div 6 = 1666\cdots 3", RED, size=4.1, gap=2.6)

        ox, bw = 22.0, 70.0
        track = Rectangle(width=bw * self.k, height=10 * self.k, fill_color="#f1f5f9", fill_opacity=1.0, stroke_color="#cbd5e1", stroke_width=1.8).move_to(self.P(ox + bw / 2, 54))
        rem_bar = Rectangle(width=(3 / 6) * bw * self.k, height=10 * self.k, fill_color=CORAL, fill_opacity=0.92, stroke_width=0).move_to(self.P(ox + (1.5 / 6) * bw, 54))
        self.play(FadeIn(track, rem_bar), run_time=0.4)
        self.mark_stop(0.35)

        # ── ACT 2: Step down 9999 -> 9998 -> 9997 -> 9996 ──
        self.step_line("2. Subtract remainder 3:", BLUE, size=4.0, bold=True, dy=4.8)
        num_badge = make_badge(self, r"9999 \div 6 = 1666\cdots 3", 57, 39, 78, 12, "#fff1f2", CORAL, CORAL, size=4.2, sw=1.6)
        self.play(FadeOut(div_card), FadeIn(num_badge), run_time=0.35)
        for n, r in [(9998, 2), (9997, 1), (9996, 0)]:
            ok = r == 0
            lbl = rf"{n} \div 6 = 1666" if ok else rf"{n} \div 6 = 1666\cdots {r}"
            new_b = make_badge(self, lbl, 57, 39, 78, 12, "#dff3e6" if ok else "#fff1f2", GREEN if ok else CORAL, GREEN if ok else CORAL, size=4.2, sw=1.8)
            new_w = max(0.01, (r / 6) * bw * self.k)
            new_bar = Rectangle(width=new_w, height=10 * self.k, fill_color=GREEN if ok else CORAL, fill_opacity=0.0 if ok else 0.92, stroke_width=0).move_to(self.P(ox + (r / 12) * bw, 54))
            self.play(FadeOut(num_badge), FadeIn(new_b), rem_bar.animate.become(new_bar), run_time=0.48)
            num_badge = new_b
        self.play(Flash(self.P(57, 39), color=GREEN, line_length=0.28, num_lines=12), run_time=0.45)
        self.tex_line(r"9999 - 3 = 9996", BLUE, size=4.3, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 3: Double-check ÷2 AND ÷3 rules! ──
        self.step_line("3. Verify ÷2 AND ÷3:", GREEN, size=4.0, bold=True, dy=4.8)
        c2 = make_badge(self, r"\text{even (ends in }6\text{)}\;\checkmark", 32, 68, 48, 11, "#dff3e6", GREEN, GREEN, size=3.3, sw=1.6)
        c3 = make_badge(self, r"9+9+9+6=33\;(\div 3)\;\checkmark", 82, 68, 50, 11, "#dff3e6", GREEN, GREEN, size=3.2, sw=1.6)
        self.play(GrowFromCenter(c2), run_time=0.4)
        self.play(GrowFromCenter(c3), run_time=0.4)
        ans = make_badge(self, r"9996", 57, 86, 48, 13, "#dff3e6", GREEN, GREEN, size=5.8, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 86), color=GREEN, line_length=0.26, num_lines=12), run_time=0.5)
        self.tex_line(r"\therefore\; 9996", GREEN, size=5.4, gap=2.6)
        self.mark_stop(0.6)


class Q16(Jm00Film):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q16: ÷3 Not ÷9")

        # ── ACT 1: Digits of 5860x slide into digit-sum bar 19 + x ──
        self.step_line("1. Sum digits of 5860x:", INK, size=4.0, bold=True, dy=4.8)
        digs = ["5", "8", "6", "0", "x"]
        xs = [25, 41, 57, 73, 89]
        cards = [
            make_badge(self, d, px, 28, 13, 15, "#fffbeb" if d == "x" else "#eff6ff", AMBER if d == "x" else BLUE, AMBER if d == "x" else BLUE, size=5.2, sw=1.8)
            for d, px in zip(digs, xs)
        ]
        self.play(FadeIn(*cards), run_time=0.45)
        sum_b = make_badge(self, r"5+8+6+0+x = 19+x", 57, 46, 76, 12, "#eff6ff", BLUE, BLUE, size=4.3, sw=1.8)
        self.play(GrowFromCenter(sum_b), Flash(self.P(57, 46), color=BLUE, line_length=0.22), run_time=0.5)
        self.tex_line(r"\text{Sum} = 19 + x", BLUE, size=4.2, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Live test x = 2, 5, 8 (multiple of 3 vs multiple of 9!) ──
        self.step_line("2. Test multiples of 3:", AMBER, size=4.0, bold=True, dy=4.8)
        r1 = make_badge(self, r"x=2 \to 21 \;(\div 3\,\checkmark,\; \not\div 9)", 57, 62, 82, 10, "#dff3e6", GREEN, GREEN, size=3.7, sw=1.7)
        r2 = make_badge(self, r"x=5 \to 24 \;(\div 3\,\checkmark,\; \not\div 9)", 57, 74, 82, 10, "#dff3e6", GREEN, GREEN, size=3.7, sw=1.7)
        r3 = make_badge(self, r"x=8 \to 27 \;(\div 9\;\text{REJECT!})", 57, 86, 82, 10, "#ffe4e6", CORAL, CORAL, size=3.7, sw=2.0)

        self.play(GrowFromCenter(r1), Flash(self.P(57, 62), color=GREEN, line_length=0.2, num_lines=8), run_time=0.48)
        self.tex_line(r"x=2:\; 21\;(\checkmark)", GREEN, size=3.9, gap=2.5)
        self.play(GrowFromCenter(r2), Flash(self.P(57, 74), color=GREEN, line_length=0.2, num_lines=8), run_time=0.48)
        self.tex_line(r"x=5:\; 24\;(\checkmark)", GREEN, size=3.9, gap=2.5)
        self.mark_stop(0.35)

        self.play(GrowFromCenter(r3), run_time=0.45)
        slash = Line(self.P(20, 90), self.P(94, 82), color=RED, stroke_width=4.0).set_z_index(25)
        self.play(Indicate(r3, color=RED), Create(slash), Flash(self.P(57, 86), color=RED, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"x=8:\; 27\div 9\;(\times)", RED, size=3.9, gap=2.5)
        self.mark_stop(0.35)

        # ── ACT 3: Final answer ──
        self.step_line("3. Keep only ÷3, not ÷9:", GREEN, size=4.0, bold=True, dy=4.8)
        self.tex_line(r"\therefore\; x = 2\text{ or }5", GREEN, size=5.0, gap=2.6)
        self.mark_stop(0.6)


class Q22(Jm00Film):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q22: Stained Card (÷9)")

        # ── ACT 1: Show the 5 cards {2, 3, 5, 6, ★} ──
        xs = [21, 39, 57, 75, 93]
        vals = ["2", "3", "5", "6", r"\star"]
        cards = [
            make_badge(self, v, px, 28, 14, 16, "#fffbeb" if i == 4 else "#eff6ff", AMBER if i == 4 else BLUE, AMBER if i == 4 else BLUE, size=5.2, sw=2.0)
            for i, (v, px) in enumerate(zip(vals, xs))
        ]
        self.add(*cards)
        self.step_line("1. Try dropping each card:", INK, size=4.0, bold=True, dy=4.8)
        self.mark_stop(0.35)

        # Compare all 4 valid choices + 1 invalid {2,3,5,6}
        cases = [
            (r"\{2,3,5,6\}:\; \text{sum }16\;(\not\div 9)", "#ffe4e6", CORAL, 46),
            (r"\text{Drop }6:\; 10+\star=18\Rightarrow\star=8\to 8532", "#dff3e6", GREEN, 57),
            (r"\text{Drop }5:\; 11+\star=18\Rightarrow\star=7\to 7632", "#f1f5f9", BLUE, 68),
            (r"\text{Drop }3:\; 13+\star=18\Rightarrow\star=5\to 6552", "#f1f5f9", BLUE, 79),
        ]
        c_mobs = []
        for tex_s, bg, col, cy in cases:
            b = make_badge(self, tex_s, 57, cy, 94, 9.5, bg, col, col, size=3.3, sw=1.6)
            c_mobs.append(b)
            self.play(FadeIn(b), run_time=0.42)
        self.tex_line(r"\text{Max from }\{2,3,5,8\}", BLUE, size=3.8, gap=2.5)
        self.tex_line(r"\text{Beats }7632,\;6552,\;6543", INK, size=3.6, gap=2.5)
        self.mark_stop(0.45)

        # ── ACT 2: Drop 6, morph ★ -> 8, physically slide-sort descending -> 8532! ──
        self.play(FadeOut(*c_mobs), run_time=0.3)
        self.step_line("2. Sort {2,3,5,8} largest:", GREEN, size=4.0, bold=True, dy=4.8)
        card8 = make_badge(self, "8", 93, 28, 14, 16, "#dff3e6", GREEN, GREEN, size=5.2, sw=2.0)
        self.play(
            cards[3].animate.shift(np.array([0, 0.85, 0])).set_opacity(0),
            Flash(cards[3].get_center(), color=RED, line_length=0.24),
            FadeOut(cards[4]), FadeIn(card8),
            run_time=0.65,
        )
        txs = [30, 48, 66, 84]  # [8, 5, 3, 2]
        self.play(
            card8.animate.move_to(self.P(txs[0], 50)),
            cards[2].animate.move_to(self.P(txs[1], 50)),
            cards[1].animate.move_to(self.P(txs[2], 50)),
            cards[0].animate.move_to(self.P(txs[3], 50)),
            run_time=0.85,
        )
        ans = make_badge(self, r"8532", 57, 78, 52, 15, "#dff3e6", GREEN, GREEN, size=6.2, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 78), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 8532", GREEN, size=5.4, gap=2.6)
        self.mark_stop(0.6)


class Q25(Jm00Film):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q25: 18*■6 (÷4 & ÷9)")

        # ── ACT 1: Spotlight last 2 digits ■6 for ÷4 rule! ──
        self.step_line("1. Rule ÷4 on last 2 digits:", INK, size=3.9, bold=True, dy=4.8)
        digs = ["1", "8", r"\star", r"\blacksquare", "6"]
        xs = [23, 40, 57, 74, 91]
        cards = [
            make_badge(self, d, px, 28, 13, 15, "#fffbeb" if i >= 3 else "#eff6ff", AMBER if i >= 3 else BLUE, AMBER if i >= 3 else BLUE, size=4.9, sw=1.8)
            for i, (d, px) in enumerate(zip(digs, xs))
        ]
        self.play(FadeIn(*cards), run_time=0.45)

        spot = Rectangle(width=33 * self.k, height=20 * self.k, fill_opacity=0, stroke_color=CORAL, stroke_width=3.0).move_to(self.P(82.5, 28))
        self.play(Create(spot), run_time=0.4)
        ev_b = make_badge(self, r"\text{even }\blacksquare\text{: }06,26,46,66,86\;(\not\div 4)", 57, 50, 90, 10, "#ffe4e6", CORAL, CORAL, size=3.3, sw=1.5)
        od_b = make_badge(self, r"\text{odd }\blacksquare\text{: }16,36,56,76,96\;(\div 4\,\checkmark)", 57, 63, 90, 10, "#dff3e6", GREEN, GREEN, size=3.3, sw=1.7)
        self.play(GrowFromCenter(ev_b), run_time=0.45)
        self.play(GrowFromCenter(od_b), Flash(self.P(57, 63), color=GREEN, line_length=0.22), run_time=0.5)
        self.tex_line(r"\blacksquare \in \{1,3,5,7,9\}", BLUE, size=4.1, gap=2.6)
        self.mark_stop(0.4)

        # ── ACT 2: Sum digits 15 + ★ + ■ ≡ 0 (mod 9) -> reveal ALL 6 pairs! ──
        self.play(FadeOut(spot, ev_b, od_b, *cards), run_time=0.35)
        self.step_line("2. Match * so sum ÷ 9:", BLUE, size=4.0, bold=True, dy=4.8)
        rule = make_badge(self, r"1+8+6+\blacksquare+\star = 15+\blacksquare+\star \equiv 0 \pmod 9", 57, 22, 98, 10, "#eff6ff", BLUE, BLUE, size=3.1, sw=1.6)
        self.play(FadeIn(rule), run_time=0.4)

        pairs = [(1, 2), (3, 0), (3, 9), (5, 7), (7, 5), (9, 3)]
        for i, (sq, st) in enumerate(pairs):
            col, row = i % 2, i // 2
            cx, cy = 35 + col * 44, 39 + row * 15
            b = make_badge(self, rf"(\blacksquare={sq},\;\star={st})", cx, cy, 39, 11.5, "#dff3e6", GREEN, GREEN, size=3.6, sw=1.7)
            self.play(GrowFromCenter(b), Flash(self.P(cx, cy), color=GREEN, line_length=0.16, num_lines=6), run_time=0.34)
        self.tex_line(r"15+\blacksquare+\star \in \{18,27\}", INK, size=3.8, gap=2.5)
        ans = make_badge(self, r"6\text{ valid pairs}", 57, 86, 58, 12, "#dff3e6", GREEN, GREEN, size=5.0, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 86), color=GREEN, line_length=0.25, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; 6\text{ pairs}", GREEN, size=5.2, gap=2.6)
        self.mark_stop(0.6)
