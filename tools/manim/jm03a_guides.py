"""White-background Manim solution guides for S1 JM03 (A) Percentages I: Q15, Q22, Q29, Q33.

Reuses BoardFilm from jm09b_guides so every scene has a crisp white canvas on the left,
a clean step-by-step card on the right (zero overlap), and recorded slide `stops`.
"""

import numpy as np
from manim import (
    BOLD, Create, DashedLine, FadeIn, FadeOut, Line, MathTex, Rectangle,
    ReplacementTransform, VGroup,
)

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK, Z_TEXT, Z_TINT
from jm09b_guides import BoardFilm


class PctFilm(BoardFilm):
    """Helper primitives for clean percentage bar / rectangle diagrams in page points."""

    def box(self, x, y, w, h, fill, stroke=INK, fop=0.82, sw=1.35, z=-1):
        r = Rectangle(
            width=w * self.k,
            height=h * self.k,
            fill_color=fill,
            fill_opacity=fop,
            stroke_color=stroke,
            stroke_width=self.w(sw),
        ).move_to(self.P(x + w / 2, y + h / 2)).set_z_index(z)
        return r

    def dash_box(self, x, y, w, h, color=RED, sw=1.4):
        pts = [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
        return VGroup(*[
            DashedLine(self.P(*pts[i]), self.P(*pts[(i + 1) % 4]), color=color, stroke_width=self.w(sw), dash_length=0.11)
            for i in range(4)
        ]).set_z_index(Z_MARK)

    def lbl(self, s, x, y, color=INK, size=5.4, bold=True):
        font = "Segoe UI Symbol" if any(ch in s for ch in "∠∥△∴⇒−°⅓") else "Arial"
        return self._txt(s, (x, y), size, color, weight=BOLD if bold else "NORMAL", font=font)


class Q15(PctFilm):
    """JM03 (A) Q15: Why +10% (Cathy -> Ben 55 kg) and -10% (Ben -> Amanda 49.5 kg) are NOT equal!"""

    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q15: Different Bases")

        base_y = 84.0
        scale = 0.92  # 55 kg -> 50.6 pt tall
        bw = 22.0
        xA, xB, xC = 14.0, 44.0, 74.0

        axis = Line(self.P(8, base_y), self.P(102, base_y), color=INK, stroke_width=self.w(1.2))
        bBen = self.box(xB, base_y - 55 * scale, bw, 55 * scale, "#dbe8fb", BLUE)
        tBen = self.lbl("Ben", xB + bw / 2, base_y + 6.5, INK, 5.4)
        vBen = self.lbl("55 kg", xB + bw / 2, base_y - 55 * scale - 5.2, BLUE, 5.6)
        tAma = self.lbl("Amanda", xA + bw / 2, base_y + 6.5, PINK, 5.2)
        tCat = self.lbl("Cathy", xC + bw / 2, base_y + 6.5, GREEN, 5.2)

        # Slide 1: Ben = 55 kg
        self.add(axis, bBen, tBen, vBen, tAma, tCat)
        self.step_line("Given: Ben = 55 kg", BLUE, bold=True, dy=6.4)
        self.step_line("Ben is 10% more than Cathy", INK, size=4.9, dy=5.6)
        self.step_line("Amanda is 10% less than Ben", INK, size=4.9, dy=7.0)
        self.mark_stop(0.4)

        # Slide 2: Reverse Ben (110%) -> Cathy (100% = 50 kg)
        bCat = self.box(xC, base_y - 50 * scale, bw, 50 * scale, "#dff3e6", GREEN)
        extra = self.box(xC, base_y - 55 * scale, bw, 5 * scale, "#fdebc8", AMBER, fop=0.65)
        vCat = self.lbl("50 kg", xC + bw / 2, base_y - 50 * scale - 5.2, GREEN, 5.6)
        v100 = self.lbl("100%", xC + bw / 2, base_y - 25 * scale, GREEN, 4.9)
        self.play(FadeIn(bCat, v100, extra), run_time=0.75)
        self.play(FadeOut(extra), FadeIn(vCat), run_time=0.5)
        self.step_line("(a) Cathy × 110% = 55", GREEN, size=5.0, bold=True, dy=5.8)
        self.step_line("Cathy = 55 ÷ 1.1 = 50 kg", GREEN, size=5.2, bold=True, dy=7.2)
        self.mark_stop()

        # Slide 3: Forward Ben (55 kg) - 10% (-5.5 kg) -> Amanda (49.5 kg)
        bAma = self.box(xA, base_y - 49.5 * scale, bw, 49.5 * scale, "#fbe0ec", PINK)
        cut = self.dash_box(xA, base_y - 55 * scale, bw, 5.5 * scale, RED, 1.2)
        vCut = self.lbl("−5.5", xA + bw / 2, base_y - 52.2 * scale, RED, 4.3)
        vAma = self.lbl("49.5 kg", xA + bw / 2, base_y - 49.5 * scale - 5.5, PINK, 5.5)
        self.play(FadeIn(bAma, cut, vCut), run_time=0.75)
        self.play(FadeOut(cut, vCut), FadeIn(vAma), run_time=0.5)
        self.step_line("(b) Amanda = 55 × 90%", PINK, size=5.0, bold=True, dy=5.8)
        self.step_line("= 49.5 kg", PINK, size=5.4, bold=True, dy=7.2)
        self.mark_stop()

        # Slide 4: Horizontal comparison line across 50 kg exposing 49.5 < 50!
        y50 = base_y - 50 * scale
        ref = DashedLine(self.P(10, y50), self.P(100, y50), color=GREEN, stroke_width=self.w(1.3), dash_length=0.12)
        self.play(Create(ref), run_time=0.65)
        self.step_line("49.5 kg < 50 kg < 55 kg", INK, size=5.0, dy=5.8)
        self.step_line("∴ Amanda is the least!", RED, size=5.6, bold=True)
        self.mark_stop(0.6)


class Q22(PctFilm):
    """JM03 (A) Q22: Car drops 20%/yr. Forward ×0.8 -> $200,000; Backward ÷0.8 -> $312,500."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q22: Forward vs Back")

        base_y = 84.0
        scale = 58.0 / 320000.0
        bw = 23.0
        xL, xM, xR = 13.0, 44.0, 75.0

        axis = Line(self.P(8, base_y), self.P(103, base_y), color=INK, stroke_width=self.w(1.2))
        bNow = self.box(xM, base_y - 250000 * scale, bw, 250000 * scale, "#dbe8fb", BLUE)
        vNow = self.lbl("$250,000", xM + bw / 2, base_y - 250000 * scale - 5.5, BLUE, 5.1)
        tL = self.lbl("Last Yr", xL + bw / 2, base_y + 6.5, GREEN, 5.0)
        tM = self.lbl("This Yr", xM + bw / 2, base_y + 6.5, BLUE, 5.0)
        tR = self.lbl("Next Yr", xR + bw / 2, base_y + 6.5, AMBER, 5.0)

        # Slide 1: This year $250,000
        self.add(axis, bNow, vNow, tL, tM, tR)
        self.step_line("Drops 20% each year (×0.8)", INK, size=5.0, bold=True, dy=6.2)
        self.step_line("This year = $250,000", BLUE, size=5.2, bold=True, dy=7.2)
        self.mark_stop(0.4)

        # Slide 2: Forward to Next Year ($250,000 × 0.8 = $200,000)
        bNext = self.box(xR, base_y - 200000 * scale, bw, 200000 * scale, "#fdebc8", AMBER)
        ghost = self.dash_box(xR, base_y - 250000 * scale, bw, 50000 * scale, RED, 1.1)
        vNext = self.lbl("$200,000", xR + bw / 2, base_y - 200000 * scale - 5.5, AMBER, 5.1)
        aFwd = self.lbl("× 0.8 →", (xM + bw + xR) / 2, 13.5, AMBER, 5.0)
        self.play(FadeIn(aFwd, bNext, ghost), run_time=0.75)
        self.play(FadeOut(ghost), FadeIn(vNext), run_time=0.45)
        self.step_line("(a) Next year:", AMBER, size=5.1, bold=True, dy=5.6)
        self.step_line("$250,000 × (1 − 20%)", INK, size=4.9, dy=5.6)
        self.step_line("= $200,000", AMBER, size=5.5, bold=True, dy=7.4)
        self.mark_stop()

        # Slide 3: Reverse to Last Year ($250,000 ÷ 0.8 = $312,500)
        bLast = self.box(xL, base_y - 312500 * scale, bw, 312500 * scale, "#dff3e6", GREEN)
        vLast = self.lbl("$312,500", xL + bw / 2, base_y - 312500 * scale - 5.5, GREEN, 5.1)
        aBack = self.lbl("← ÷ 0.8", (xL + bw + xM) / 2, 13.5, GREEN, 5.0)
        self.play(FadeIn(aBack, bLast, vLast), run_time=0.85)
        self.step_line("(b) Last year (y × 0.8 = 250k):", GREEN, size=4.9, bold=True, dy=5.8)
        self.step_line("y = $250,000 ÷ 0.8", INK, size=5.0, dy=5.8)
        self.step_line("= $312,500", RED, size=5.6, bold=True, dy=7.2)
        self.mark_stop()

        # Slide 4: Verification check
        self.step_line("Check: 312,500×0.8 = 250,000", GREEN, size=4.7, bold=True)
        self.mark_stop(0.6)


class Q29(PctFilm):
    """JM03 (A) Q29: Deforming rectangle (4×2 -> 3×2.2): reverse sides, Perimeter -13⅓%, Area -17.5%."""

    PAGE = 9

    def construct(self):
        super().construct()
        self.title_card("Q29: Rectangle %")

        # Bottom-left anchor (18, 78); 1 cm = 18.5 pt
        x0, y0, k = 18.0, 78.0, 18.5
        ow, oh = 4.0 * k, 2.0 * k     # 74 x 37
        nw, nh = 3.0 * k, 2.2 * k     # 55.5 x 40.7

        new_rect = self.box(x0, y0 - nh, nw, nh, "#fdebc8", AMBER, fop=0.55, sw=1.6, z=0)
        lbl_nl = self.lbl("New: 3 cm", x0 + nw / 2, y0 + 6.2, AMBER, 5.2)
        lbl_nw = self.lbl("2.2", x0 - 6.5, y0 - nh / 2, AMBER, 5.0)

        # Slide 1: Given new rectangle 3 × 2.2
        self.add(new_rect, lbl_nl, lbl_nw)
        self.step_line("New: 3 cm × 2.2 cm", AMBER, size=5.1, bold=True, dy=6.4)
        self.mark_stop(0.4)

        # Slide 2: Reverse original 4 cm × 2 cm
        orig_dash = self.dash_box(x0, y0 - oh, ow, oh, BLUE, 1.5)
        lbl_ol = self.lbl("Orig: 4 cm", x0 + ow / 2, y0 + 13.5, BLUE, 5.2)
        lbl_ow = self.lbl("2 cm", x0 + ow + 7.5, y0 - oh / 2, BLUE, 4.9)
        self.play(FadeIn(orig_dash, lbl_ol, lbl_ow), run_time=0.8)
        self.step_line("(a) L = 3 ÷ 75% = 4 cm", BLUE, size=5.0, bold=True, dy=5.6)
        self.step_line("    W = 2.2 ÷ 110% = 2 cm", BLUE, size=5.0, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: Perimeter % change
        self.step_line("(b) Perimeter:", INK, size=5.0, bold=True, dy=5.6)
        self.step_line("12 cm → 10.4 cm", INK, size=5.0, dy=5.0)
        _pt = MathTex(r"\frac{10.4 - 12}{12} = -13\frac{1}{3}\%", color=RED)
        _pt.scale(4.6 * 0.72 * self.k / MathTex(r"\mathrm{H}").height)
        _pt.align_to(self.P(116, self._row_y - 2.0), direction=np.array([-1, 0, 0]))
        _pt.align_to(self.P(116, self._row_y - 2.0), direction=np.array([0, 1, 0]))
        self._row_y += _pt.height / self.k + 3.0
        self.play(FadeIn(_pt), run_time=0.45)
        self.mark_stop()

        # Slide 4: Area % change (show red lost strip & green gained strip!)
        lost = self.box(x0 + nw, y0 - oh, ow - nw, oh, "#fde4e1", RED, fop=0.8, sw=1.2, z=-1)
        gain = self.box(x0, y0 - nh, nw, nh - oh, "#dff3e6", GREEN, fop=0.85, sw=1.2, z=1)
        vLost = self.lbl("−25%", x0 + nw + (ow - nw) / 2, y0 - oh / 2, RED, 4.6)
        vGain = self.lbl("+10%", x0 + nw / 2, y0 - nh - 4.8, GREEN, 4.8)
        self.play(FadeIn(lost, gain, vLost, vGain), run_time=0.75)
        self.step_line("(c) Area: 8 → 6.6 cm²", INK, size=5.0, bold=True, dy=5.6)
        self.step_line("(6.6−8)/8 = −17.5%", RED, size=5.5, bold=True)
        self.mark_stop(0.6)


class Q33(PctFilm):
    """JM03 (A) Q33 (Challenge): 180 balls — 10% White = 50% Red -> White = 5×Red -> 6 blocks = 180 -> Red = 30!"""

    PAGE = 11

    def construct(self):
        super().construct()
        self.title_card("Q33: 180-Ball Ratio")

        # Slide 1: Show key balance 10% White = 50% Red
        bx = 14.0
        tHead = self.lbl("Replaced balls are EQUAL:", 58.0, 16.0, INK, 5.5)
        bW10 = self.box(16.0, 24.0, 34.0, 14.0, "#f4f1ea", INK, fop=1.0, sw=1.3)
        tW10 = self.lbl("10% of White", 33.0, 31.0, INK, 4.8)
        tEq = self.lbl("=", 56.0, 31.0, RED, 6.8)
        bR50 = self.box(62.0, 24.0, 34.0, 14.0, "#fde4e1", RED, fop=0.95, sw=1.4)
        tR50 = self.lbl("50% of Red", 79.0, 31.0, RED, 4.8)

        self.add(tHead, bW10, tW10, tEq, bR50, tR50)
        self.step_line("10% of White becomes Red", INK, size=4.9, dy=5.6)
        self.step_line("⇒ Red increases by 50%", RED, size=5.0, bold=True, dy=6.8)
        self.mark_stop(0.4)

        # Slide 2: Scale ×10 -> 100% White = 500% Red (5 blocks vs 1 block!)
        tScale = self.lbl("Multiply both sides by 10:", 58.0, 47.0, GREEN, 5.2)
        u = 15.0
        w_blocks = VGroup(*[
            self.box(bx + i * u, 54.0, u - 1.2, 13.0, "#f4f1ea", INK, fop=1.0, sw=1.2)
            for i in range(5)
        ])
        w_lbls = VGroup(*[
            self.lbl("R", bx + i * u + (u - 1.2) / 2, 60.5, INK, 4.8)
            for i in range(5)
        ])
        tW = self.lbl("White = 5 units", bx + 2.5 * u, 72.0, INK, 4.9)

        r_block = self.box(bx + 5 * u + 2.0, 54.0, u - 1.2, 13.0, "#fde4e1", RED, fop=1.0, sw=1.5)
        r_lbl = self.lbl("R", bx + 5 * u + 2.0 + (u - 1.2) / 2, 60.5, RED, 5.0)
        tR = self.lbl("Red", bx + 5 * u + 2.0 + (u - 1.2) / 2, 72.0, RED, 4.9)

        self.play(FadeIn(tScale, w_blocks, w_lbls, tW, r_block, r_lbl, tR), run_time=0.85)
        self.step_line("10% White = 50% Red", INK, size=5.0, dy=5.6)
        self.step_line("100% White = 500% Red", GREEN, size=5.0, bold=True, dy=5.6)
        self.step_line("⇒ White = 5 × Red", GREEN, size=5.2, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: 6 equal blocks = 180 balls -> 1 block = 30!
        tot_bar = Line(self.P(bx, 81.0), self.P(bx + 6 * u + 1.0, 81.0), color=BLUE, stroke_width=self.w(1.6))
        tTot = self.lbl("Total: 6 equal units = 180 balls", 58.0, 88.0, BLUE, 5.3)
        self.play(Create(tot_bar), FadeIn(tTot), run_time=0.65)
        self.step_line("White + Red = 6 units = 180", BLUE, size=5.0, bold=True, dy=5.8)
        self.step_line("1 unit = 180 ÷ 6 = 30", RED, size=5.6, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 4: Verify 10% of 150 = 15 (+50% of 30)
        tAns = self.lbl("Original Red = 30  (White = 150)", 58.0, 97.0, RED, 5.4)
        self.play(FadeIn(tAns), run_time=0.45)
        self.step_line("Check: 10%×150 = 15 (+50%!)", GREEN, size=4.6, bold=True)
        self.mark_stop(0.6)
