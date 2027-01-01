"""Animated white-background Manim guides for S3 JM24 (C) Number Systems (Denary & Binary).

Calm classroom pace (PACE = 1.65), 100% genuine MathTex, HK ellipsis (⋯) remainders, zero overlaps:
- Q22: 19_{10} -> 10011_2 — Animated ÷2 short-division ladder + bottom-to-top bit sweep.
- Q43: 4^2 + 4^3 + 4^4 -> 101010000_2 — Convert base 4 -> 2^2 and snap into 9-bit binary board.
- Q51: 13 + 2^5 + 2^6 + 2^9 -> 1001101101_2 — Split 13 = 8+4+1 and snap into 10-bit binary board.
- Q53: 5×2^9 + 8×2^7 + 5×2^5 - 2^5 -> 111010000000_2 — Split/carry coefficients into 12-bit board.
- Q54: Challenge 245×16^2 + 42×16^1 -> 1111011110100000_2 — Visual 4-bit left shift per ×16!
"""

import numpy as np
from manim import (
    Arrow,
    Create,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Line,
    ReplacementTransform,
    RoundedRectangle,
    VGroup,
)

from anim_fx import AMBER, CORAL, TEAL, VIOLET, make_badge
from guide import BLUE, GREEN, INK, RED
from jm24a_guides import Jm24Film


def draw_bit_board(scene, n_bits, active_set, cy=56, cell_w=None):
    """Build a crisp n-bit binary place-value board (2^{n-1} down to 2^0). Returns (group, cells_dict)."""
    total_w = 100.0
    cw = cell_w if cell_w else min(11.0, (total_w - (n_bits - 1) * 0.9) / n_bits)
    gap = 0.85
    row_w = n_bits * cw + (n_bits - 1) * gap
    x0 = 57.0 - row_w / 2.0 + cw / 2.0
    cells = {}
    grp = VGroup()
    for idx in range(n_bits):
        pw = n_bits - 1 - idx
        cx = x0 + idx * (cw + gap)
        on = pw in active_set
        bg = "#fef3c7" if on else "#f8fafc"
        st = AMBER if on else "#cbd5e1"
        fg = AMBER if on else "#94a3b8"
        bit_txt = "1" if on else "0"
        box = RoundedRectangle(
            width=cw * scene.k, height=13 * scene.k, corner_radius=1.5 * scene.k,
            fill_color=bg, fill_opacity=0.98, stroke_color=st, stroke_width=1.8 if on else 1.1,
        ).move_to(scene.P(cx, cy))
        pw_lbl = scene.tex_at(rf"2^{{{pw}}}", cx, cy - 10.5, BLUE if on else "#64748b", 2.6 if n_bits >= 10 else 3.0, max_w=cw + 0.5)
        b_lbl = scene.tex_at(bit_txt, cx, cy, fg, 4.0 if n_bits <= 10 else 3.5, max_w=cw - 0.8)
        cell = VGroup(box, pw_lbl, b_lbl)
        cells[pw] = cell
        grp.add(cell)
    return grp, cells


class Q22(Jm24Film):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q22: Denary → Binary")

        # ── ACT 1: Animated ÷2 short division ladder for 19 ──
        self.step_line("1. Divide by 2 repeatedly:", INK, size=3.8, bold=True, dy=4.8)
        hdr = self.tex_at(r"\text{remainder}", 84, 15, CORAL, 3.6, max_w=32)
        self.play(FadeIn(hdr), run_time=0.35)

        rows = [
            (2, 19, None),
            (2, 9, 1),
            (2, 4, 1),
            (2, 2, 0),
            (None, 1, 0),
        ]
        top_y, dy = 24.0, 12.5
        x_div, x_q, x_dots, x_rem = 34.0, 48.0, 66.0, 82.0
        ladder_g = VGroup()
        rem_mobs = []

        for i, (div, q, rem) in enumerate(rows):
            ry = top_y + i * dy
            g = VGroup()
            if div is not None:
                g.add(self.tex_at(str(div), x_div - 8, ry, BLUE, 4.4, max_w=10))
                g.add(Line(self.P(x_div, ry - 5.2), self.P(x_div, ry + 5.8), color=INK, stroke_width=2.2))
                g.add(Line(self.P(x_div, ry + 5.8), self.P(x_q + 12, ry + 5.8), color=INK, stroke_width=2.2))
            q_col = GREEN if div is None else INK
            q_m = self.tex_at(str(q), x_q, ry, q_col, 4.5, max_w=14)
            g.add(q_m)
            if rem is not None:
                dots = self.tex_at(r"\cdots", x_dots, ry, "#64748b", 3.8, max_w=14)
                rm = self.tex_at(str(rem), x_rem, ry, CORAL, 4.5, max_w=10)
                g.add(dots, rm)
                rem_mobs.append(rm)
            else:
                if i == 0:
                    pass
            if div is None:
                rem_mobs.insert(0, q_m)
            ladder_g.add(g)
            self.play(FadeIn(g), run_time=0.45)

        self.tex_line(r"19 \div 2 = 9 \cdots 1", INK, size=3.7, gap=2.3)
        self.tex_line(r"9 \div 2 = 4 \cdots 1", INK, size=3.7, gap=2.3)
        self.tex_line(r"4 \div 2 = 2 \cdots 0", INK, size=3.7, gap=2.3)
        self.tex_line(r"2 \div 2 = 1 \cdots 0", INK, size=3.7, gap=2.5)
        self.mark_stop(0.35)

        # ── ACT 2: Upward arrow bottom-to-top -> 10011_2! ──
        self.step_line("2. Read bottom → top (↑):", GREEN, size=3.8, bold=True, dy=4.8)
        up_arr = Arrow(self.P(94, 76), self.P(94, 34), color=GREEN, stroke_width=4.0, buff=0)
        self.play(Create(up_arr), Flash(self.P(94, 34), color=GREEN, line_length=0.22), run_time=0.6)

        ans = make_badge(self, r"19_{10} = 10011_2", 57, 88, 66, 12, "#dff3e6", GREEN, GREEN, size=4.8, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 88), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 19_{10} = 10011_2", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.55)


class Q43(Jm24Film):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q43: Base 4 → Binary")

        # ── ACT 1: Convert 4^2 + 4^3 + 4^4 into base 2 ──
        self.step_line("1. Rewrite each 4 as 2²:", INK, size=3.8, bold=True, dy=4.8)
        c1 = make_badge(self, r"4^2 + 4^3 + 4^4", 57, 22, 64, 13, "#fffbeb", AMBER, AMBER, size=4.6, sw=1.8)
        self.play(GrowFromCenter(c1), run_time=0.45)

        c2 = make_badge(self, r"(2^2)^2 + (2^2)^3 + (2^2)^4 = 2^4 + 2^6 + 2^8", 57, 22, 96, 13, "#eff6ff", BLUE, BLUE, size=3.8, sw=1.8)
        self.play(ReplacementTransform(c1, c2), Flash(self.P(57, 22), color=BLUE, line_length=0.22), run_time=0.65)
        self.tex_line(r"= (2^2)^2 + (2^2)^3 + (2^2)^4", BLUE, size=3.5, gap=2.5)
        self.tex_line(r"= 2^8 + 2^6 + 2^4", INK, size=4.1, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Snap active powers {8, 6, 4} into 9-bit board! ──
        self.step_line("2. Fill 1s at 2⁸, 2⁶, 2⁴ (0s else):", GREEN, size=3.6, bold=True, dy=4.8)
        board, cells = draw_bit_board(self, 9, {8, 6, 4}, cy=56)
        self.play(FadeIn(board), run_time=0.65)
        for pw in (8, 6, 4):
            self.play(Flash(cells[pw].get_center(), color=AMBER, line_length=0.18, num_lines=8), run_time=0.28)
        self.mark_stop(0.35)

        ans = make_badge(self, r"101010000_2", 57, 84, 62, 14, "#dff3e6", GREEN, GREEN, size=5.0, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 84), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 101010000_2", GREEN, size=4.8, gap=2.6)
        self.mark_stop(0.55)


class Q51(Jm24Film):
    PAGE = 10

    def construct(self):
        super().construct()
        self.title_card("Q51: Split 13 & Snap")

        # ── ACT 1: Split 13 = 8 + 4 + 1 = 2^3 + 2^2 + 2^0 ──
        self.step_line("1. Split 13 into powers of 2:", INK, size=3.8, bold=True, dy=4.8)
        s1 = make_badge(self, r"13 = 8 + 4 + 1 = 2^3 + 2^2 + 2^0", 57, 22, 92, 13, "#fffbeb", AMBER, AMBER, size=4.0, sw=1.8)
        self.play(GrowFromCenter(s1), Flash(self.P(57, 22), color=AMBER, line_length=0.22), run_time=0.55)
        self.tex_line(r"13 = 2^3 + 2^2 + 2^0", AMBER, size=3.9, gap=2.5)
        self.tex_line(r"\text{Sum} = 2^9 + 2^6 + 2^5 + 2^3 + 2^2 + 2^0", BLUE, size=3.3, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Snap {9, 6, 5, 3, 2, 0} onto 10-bit binary board! ──
        self.step_line("2. Light up 6 bit positions:", GREEN, size=3.7, bold=True, dy=4.8)
        board, cells = draw_bit_board(self, 10, {9, 6, 5, 3, 2, 0}, cy=56)
        self.play(FadeIn(board), run_time=0.65)
        self.play(*[Flash(cells[pw].get_center(), color=AMBER, line_length=0.16, num_lines=6) for pw in (9, 6, 5, 3, 2, 0)], run_time=0.5)
        self.mark_stop(0.35)

        ans = make_badge(self, r"1001101101_2 \;\;(\text{Option C})", 57, 84, 82, 14, "#dff3e6", GREEN, GREEN, size=4.4, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 84), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 1001101101_2\;\;(\text{C})", GREEN, size=4.3, gap=2.6)
        self.mark_stop(0.55)


class Q53(Jm24Film):
    PAGE = 11

    def construct(self):
        super().construct()
        self.title_card("Q53: Split & Carry Bits")

        # ── ACT 1: Convert coefficients 5, 8, (5-1) into pure powers of 2 ──
        self.step_line("1. Turn 5, 8, 4 into powers of 2:", INK, size=3.7, bold=True, dy=4.8)
        r1 = make_badge(self, r"5\times 2^9 = (4+1)\times 2^9 = 2^{11} + 2^9", 57, 17, 94, 11, "#eff6ff", BLUE, BLUE, size=3.6, sw=1.7)
        r2 = make_badge(self, r"8\times 2^7 = 2^3 \times 2^7 = 2^{10}", 57, 31, 82, 11, "#fffbeb", AMBER, AMBER, size=3.8, sw=1.7)
        r3 = make_badge(self, r"5\times 2^5 - 2^5 = 4\times 2^5 = 2^7", 57, 45, 86, 11, "#f5f3ff", VIOLET, VIOLET, size=3.8, sw=1.7)
        self.play(GrowFromCenter(r1), run_time=0.45)
        self.play(GrowFromCenter(r2), run_time=0.45)
        self.play(GrowFromCenter(r3), run_time=0.45)
        self.tex_line(r"= 2^{11} + 2^{10} + 2^9 + 2^7", BLUE, size=3.9, gap=2.6)
        self.mark_stop(0.4)

        # ── ACT 2: Snap {11, 10, 9, 7} onto 12-bit board! ──
        self.step_line("2. Snap onto 12-bit board:", GREEN, size=3.7, bold=True, dy=4.8)
        board, cells = draw_bit_board(self, 12, {11, 10, 9, 7}, cy=67)
        self.play(FadeIn(board), run_time=0.6)
        self.play(*[Flash(cells[pw].get_center(), color=AMBER, line_length=0.14, num_lines=6) for pw in (11, 10, 9, 7)], run_time=0.45)
        self.mark_stop(0.35)

        ans = make_badge(self, r"111010000000_2 \;\;(\text{Option A})", 57, 88, 86, 12, "#dff3e6", GREEN, GREEN, size=4.1, sw=2.0)
        self.play(GrowFromCenter(ans), Flash(self.P(57, 88), color=GREEN, line_length=0.28, num_lines=12), run_time=0.55)
        self.tex_line(r"\therefore\; 111010000000_2\;\;(\text{A})", GREEN, size=4.0, gap=2.6)
        self.mark_stop(0.55)


class Q54(Jm24Film):
    PAGE = 11

    def construct(self):
        super().construct()
        self.title_card("Q54: ×16 = Shift 4 Bits!")

        # ── ACT 1: Recall part (a) conversions ──
        self.step_line("1. From (a), rewrite in base 2:", INK, size=3.7, bold=True, dy=4.8)
        b_245 = make_badge(self, r"245_{10} = 11110101_2", 34, 22, 46, 13, "#eff6ff", BLUE, BLUE, size=3.6, sw=1.8)
        b_42 = make_badge(self, r"42_{10} = 101010_2", 82, 22, 44, 13, "#fffbeb", AMBER, AMBER, size=3.6, sw=1.8)
        self.play(GrowFromCenter(b_245), GrowFromCenter(b_42), run_time=0.5)
        self.tex_line(r"16^2 = 2^8\text{ (shift left 8)}", BLUE, size=3.6, gap=2.4)
        self.tex_line(r"16^1 = 2^4\text{ (shift left 4)}", AMBER, size=3.6, gap=2.6)
        self.mark_stop(0.35)

        # ── ACT 2: Visual 16-bit shift alignment! ──
        self.step_line("2. Shift bit-blocks & add:", BLUE, size=3.7, bold=True, dy=4.8)
        row1 = make_badge(self, r"245\times 2^8:\; \mathbf{11110101}\,00000000_2", 57, 44, 96, 12, "#eff6ff", BLUE, BLUE, size=3.5, sw=1.7)
        row2 = make_badge(self, r"+42\times 2^4:\; \phantom{000000}\mathbf{101010}\,0000_2", 57, 60, 96, 12, "#fffbeb", AMBER, AMBER, size=3.5, sw=1.7)
        self.play(FadeIn(row1, shift=np.array([-0.5, 0, 0])), run_time=0.6)
        self.play(FadeIn(row2, shift=np.array([-0.3, 0, 0])), run_time=0.6)
        self.tex_line(r"11110101\,00000000_2", BLUE, size=3.4, gap=2.3)
        self.tex_line(r"+\;\;101010\,0000_2", AMBER, size=3.4, gap=2.5)
        self.mark_stop(0.35)

        # ── ACT 3: Combine cleanly (notice 2^9+2^9? Check: 245*2^8 has bits 15,14,13,12,10,8; 42*2^4 has bits 9,7,5 — ZERO carries!!) ──
        note = self.tex_at(r"\text{Bit positions } \{15,14,13,12,10,8\} \text{ \& } \{9,7,5\}\text{ never collide!}", 57, 73, TEAL, 2.8, max_w=98)
        ans = make_badge(self, r"1111011110100000_2", 57, 87, 82, 13, "#dff3e6", GREEN, GREEN, size=4.4, sw=2.0)
        self.play(FadeIn(note), GrowFromCenter(ans), Flash(self.P(57, 87), color=GREEN, line_length=0.28, num_lines=12), run_time=0.6)
        self.tex_line(r"\therefore\; 1111011110100000_2", GREEN, size=3.8, gap=2.6)
        self.mark_stop(0.55)
