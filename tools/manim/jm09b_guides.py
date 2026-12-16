"""White-background Manim solution guides for S1 JM09 (B): Q22, Q25, Q28.

Each scene opens on the exact printed figure (becoming the poster), constructs
auxiliary parallel lines / produced rays step by step, animates real geometric
angle transfers (half-turns for alternate angles, slides for corresponding angles),
and records slide pause `stops` for click-by-click classroom presentation.
"""

import numpy as np
from manim import (
    BOLD, Create, DashedLine, FadeIn, FadeOut, Line, Polygon, RoundedRectangle,
    VGroup, VMobject,
)

from guide import (
    AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK, Z_TEXT, Z_TINT,
    GuideScene, along, meet, mid,
)

CARD_BG = "#f8f6f0"
CARD_BD = "#dfd7c8"
SUB_INK = "#5b6474"


class BoardFilm(GuideScene):
    HOLD = 0.35
    LINE = 1.25
    REGION = (0, 0, 192, 108)

    def construct(self):
        self.stops = []
        # Clean right-hand card shell so working lines never touch the figure
        x0, y0, x1, y1 = 112, 6, 188, 102
        card = RoundedRectangle(
            corner_radius=0.18,
            width=(x1 - x0) * self.k,
            height=(y1 - y0) * self.k,
            fill_color=CARD_BG,
            fill_opacity=1.0,
            stroke_color=CARD_BD,
            stroke_width=1.4,
        ).move_to(self.P((x0 + x1) / 2, (y0 + y1) / 2)).set_z_index(-3)
        self.add(card)
        self._row_y = 21.0

    def title_card(self, text, color=INK):
        t = self._txt(text, (150, 12.5), 6.2, color, weight=BOLD, font="Arial")
        div = Line(self.P(115, 17), self.P(185, 17), color=CARD_BD, stroke_width=1.0)
        self.add(t, div)

    def mark_stop(self, wait_s=0.35):
        self.hold(wait_s)
        self.stops.append(round(float(self.renderer.time), 2))

    def step_line(self, s, color=INK, size=5.5, bold=False, dy=7.6, sub=False):
        font = "Segoe UI Symbol" if any(ch in s for ch in "∠∥△∴⇒−°") else "Arial"
        w = BOLD if bold else "NORMAL"
        c = SUB_INK if sub else color
        sz = 4.5 if sub else size
        t = self._txt(s, (150, self._row_y), sz, c, weight=w, font=font)
        # Left-align inside card x = 116
        t.align_to(self.P(116, self._row_y), direction=np.array([-1, 0, 0]))
        self._row_y += 5.8 if sub else dy
        self.play(FadeIn(t), run_time=0.4)
        return t

    def par_arrow(self, a, b, count=1, t=0.5, color=INK, size=3.1):
        p = np.array(a, dtype=float)
        q = np.array(b, dtype=float)
        v = q - p
        nrm = float(np.hypot(v[0], v[1])) or 1.0
        u = v / nrm
        perp = np.array([-u[1], u[0]])
        c = p + v * t
        offs = [0.0] if count == 1 else [-2.2, 2.2]
        grp = VGroup()
        for off in offs:
            tip = c + u * (off + size * 0.45)
            back = tip - u * (size * 1.15)
            p1 = back + perp * (size * 0.72)
            p2 = back - perp * (size * 0.72)
            m = VMobject(color=color, stroke_width=self.w(1.25))
            m.set_points_as_corners([self.P(*p1), self.P(*tip), self.P(*p2)])
            grp.add(m)
        return grp.set_z_index(Z_MARK)

    def dash(self, a, b, color=GREEN):
        m = DashedLine(
            self.P(*a), self.P(*b), color=color,
            stroke_width=self.w(1.55), dash_length=0.13,
        ).set_z_index(Z_MARK)
        self.play(Create(m), run_time=0.75)
        return m

    def glow(self, segs, color=AMBER, width=4.6, opacity=0.30):
        grp = VGroup(*[
            self.seg(a, b, color=color, width=width).set_stroke(opacity=opacity)
            for a, b in segs
        ]).set_z_index(Z_TINT)
        self.play(FadeIn(grp), run_time=0.35)
        return grp


class Q22(BoardFilm):
    """JM09 (B) Q22: Draw EF // AB // CD through bend E; two half-turn Z-angles give x = 42° + 28° = 70°."""

    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q22: Auxiliary Line EF")

        E = (26.0, 56.0)
        B = self.polar(E, 42, 46)
        D = self.polar(E, 360 - 28, 58)
        A = (10.0, B[1])
        C = (10.0, D[1])
        F = (98.0, E[1])

        fig = VGroup(
            self.seg(A, B), self.seg(B, E), self.seg(E, D), self.seg(C, D),
            self.par_arrow(A, B, t=0.45),
            self.par_arrow(C, D, t=0.42),
            self.name("A", (6.5, B[1]), 7.5),
            self.name("B", (B[0] + 4.5, B[1] - 1.5), 7.5),
            self.name("E", (E[0] - 5.5, E[1]), 7.5),
            self.name("C", (6.5, D[1]), 7.5),
            self.name("D", (D[0] + 5.0, D[1] + 1.5), 7.5),
        )
        wB = self.wedge(B, A, E, AMBER, r=9.5)
        wD = self.wedge(D, C, E, BLUE, r=10.5)
        v42 = self.value("42°", self.polar(B, 201, 15.5), AMBER, 5.8, BOLD)
        v28 = self.value("28°", self.polar(D, 166, 17.5), BLUE, 5.8, BOLD)
        vx = self.value("x", (E[0] + 14.5, E[1] + 1.0), RED, 6.8, BOLD, it=("x",))
        arcX = self.arc(E, B, D, r=9.5, color=RED, width=1.2)

        # Slide 1: printed figure
        self.add(fig, wB, wD, v42, v28, vx, arcX)
        self.mark_stop(0.4)

        # Slide 2: draw EF // AB // CD
        self.dash(E, F, GREEN)
        arrF = self.par_arrow(E, F, t=0.58, color=GREEN)
        lblF = self.name("F", (F[0] + 4.5, F[1]), 7.5, GREEN)
        self.play(FadeIn(arrF, lblF), FadeOut(vx, arcX), run_time=0.45)
        self.step_line("Draw EF ∥ AB ∥ CD", GREEN, bold=True)
        self.mark_stop()

        # Slide 3: half-turn Z-transfer of 42°
        g1 = self.glow([(A, B), (B, E), (E, F)], AMBER)
        copyB = wB.copy()
        self.play(self.half_turn(copyB, mid(B, E)), run_time=1.05)
        v42e = self.value("42°", self.polar(E, 21, 16.5), AMBER, 5.5, BOLD)
        self.play(FadeIn(v42e), run_time=0.35)
        self.step_line("∠BEF = 42°", AMBER, bold=True, dy=5.4)
        self.step_line("(alt. ∠s, AB ∥ EF)", sub=True)
        self.mark_stop()

        # Slide 4: half-turn Z-transfer of 28°
        self.play(FadeOut(g1), run_time=0.25)
        g2 = self.glow([(C, D), (D, E), (E, F)], BLUE)
        copyD = wD.copy()
        self.play(self.half_turn(copyD, mid(D, E)), run_time=1.05)
        v28e = self.value("28°", self.polar(E, 346, 18.5), BLUE, 5.5, BOLD)
        self.play(FadeIn(v28e), run_time=0.35)
        self.step_line("∠DEF = 28°", BLUE, bold=True, dy=5.4)
        self.step_line("(alt. ∠s, EF ∥ CD)", sub=True)
        self.mark_stop()

        # Slide 5: sum to x = 70°
        self.play(FadeOut(g2), run_time=0.25)
        self.step_line("x = ∠BEF + ∠DEF", INK, dy=6.2)
        self.step_line("x = 42° + 28° = 70°", RED, size=6.2, bold=True)
        self.mark_stop(0.6)


class Q25(BoardFilm):
    """JM09 (B) Q25: Reflex 310° -> 50° -> a = 50°; produce BG to meet DF at P -> 68° -> b = 68°."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q25: Produce BG to P")

        B = (32.0, 38.0)
        A = self.polar(B, 68, 25)
        C = self.polar(B, 248, 56)
        P = (94.0, 38.0)
        D = self.polar(P, 68, 25)
        E = self.polar(P, 248, 38)
        F = self.polar(E, 248, 21)
        G = (58.0, 38.0)
        H = meet(G, self.polar(G, 230, 80), E, self.polar(E, 180, 90))

        fig = VGroup(
            self.seg(A, C), self.seg(D, F), self.seg(B, G), self.seg(G, H), self.seg(H, E),
            self.par_arrow(B, C, t=0.55, count=1),
            self.par_arrow(P, E, t=0.55, count=1),
            self.par_arrow(B, G, t=0.45, count=2),
            self.par_arrow(H, E, t=0.52, count=2),
            self.name("A", (A[0] + 4.5, A[1] - 1.5), 7.2),
            self.name("B", (B[0] - 5.2, B[1] - 1.0), 7.2),
            self.name("C", (C[0] - 4.5, C[1] + 2.0), 7.2),
            self.name("D", (D[0] + 4.5, D[1] - 1.5), 7.2),
            self.name("E", (E[0] + 5.0, E[1] + 1.0), 7.2),
            self.name("F", (F[0] + 4.5, F[1] + 2.5), 7.2),
            self.name("G", (G[0], G[1] - 5.2), 7.2),
            self.name("H", (H[0] - 5.0, H[1] + 3.0), 7.2),
        )
        w68 = self.wedge(B, G, A, BLUE, r=8.0)
        v68 = self.value("68°", self.polar(B, 34, 14.2), BLUE, 5.3, BOLD)
        w310 = self.wedge(G, B, H, AMBER, r=7.5, inside=self.polar(G, 45, 5), opacity=0.35)
        v310 = self.value("310°", self.polar(G, 35, 14.5), AMBER, 5.2, BOLD)
        va = self.value("a", self.polar(H, 25, 11.5), PINK, 6.2, BOLD, it=("a",))
        vb = self.value("b", self.polar(E, 214, 11.5), GREEN, 6.2, BOLD, it=("b",))

        # Slide 1: printed figure
        self.add(fig, w68, v68, w310, v310, va, vb)
        self.mark_stop(0.4)

        # Slide 2: ∠BGH = 50° -> half-turn to a = 50°
        w50 = self.wedge(G, B, H, PINK, r=8.0)
        v50 = self.value("50°", self.polar(G, 205, 13.5), PINK, 5.2, BOLD)
        self.play(FadeIn(w50, v50), run_time=0.5)
        self.step_line("∠BGH = 360° − 310° = 50°", PINK, size=5.2, dy=5.4)
        self.step_line("(∠s at a pt.)", sub=True)
        gZ1 = self.glow([(B, G), (G, H), (H, E)], PINK)
        copy50 = w50.copy()
        self.play(self.half_turn(copy50, mid(G, H)), run_time=1.0)
        va = self.settle(va, "50°", self.polar(H, 25, 13.5), size=5.6)
        self.step_line("a = 50°  (alt. ∠s, BG ∥ HE)", RED, size=5.2, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: produce BG to P
        self.play(FadeOut(gZ1), run_time=0.25)
        self.dash(G, P, GREEN)
        lblP = self.name("P", (P[0] + 5.2, P[1]), 7.2, GREEN)
        self.play(FadeIn(lblP), run_time=0.35)
        self.step_line("Produce BG to meet DF at P", GREEN, size=5.1, bold=True, dy=6.8)
        self.mark_stop()

        # Slide 4: half-turn 68° to P, then slide down DF to b = 68°
        gZ2 = self.glow([(A, B), (B, P), (P, E)], BLUE)
        copy68 = w68.copy()
        self.play(self.half_turn(copy68, mid(B, P)), run_time=1.0)
        v68p = self.value("68°", self.polar(P, 214, 14.5), BLUE, 5.2, BOLD)
        self.play(FadeIn(v68p), run_time=0.35)
        self.step_line("∠BPE = 68° (alt. ∠s)", BLUE, size=5.2, dy=6.2)
        self.play(FadeOut(gZ2), run_time=0.2)
        gF = self.glow([(B, P), (P, F), (H, E)], GREEN)
        copy68b = copy68.copy()
        self.play(self.slide(copy68b, P, E), run_time=0.95)
        vb = self.settle(vb, "68°", self.polar(E, 214, 13.8), size=5.6)
        self.step_line("b = 68° (corr. ∠s, BP ∥ HE)", RED, size=5.2, bold=True)
        self.play(FadeOut(gF), run_time=0.25)
        self.mark_stop(0.6)


class Q28(BoardFilm):
    """JM09 (B) Q28: Draw CJ // DE and DH // BC; solve 3x = 180° -> x = 60° -> ∠EFG = 60°."""

    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q28: Two Aux. Lines")

        # Exact 60° geometry matching printed figure!
        B = (34.0, 56.0)
        A = (12.0, 56.0)
        C = self.polar(B, 60, 36)
        D = self.polar(C, 300, 30)
        E = (D[0] + 32.0, D[1])
        F = self.polar(E, 240, 34)
        G = (F[0] + 28.0, F[1])
        J = (C[0] + 22.0, C[1])
        H = self.polar(D, 60, 24)

        fig = VGroup(
            self.seg(A, B), self.seg(B, C), self.seg(C, D),
            self.seg(D, E), self.seg(E, F), self.seg(F, G),
            self.par_arrow(A, B, t=0.45, count=1),
            self.par_arrow(D, E, t=0.55, count=1),
            self.par_arrow(F, G, t=0.55, count=1),
            self.par_arrow(B, C, t=0.50, count=2),
            self.par_arrow(F, E, t=0.50, count=2),
            self.name("A", (8.0, A[1]), 7.2),
            self.name("B", (B[0] + 2.0, B[1] + 5.2), 7.2),
            self.name("C", (C[0], C[1] - 5.2), 7.2),
            self.name("D", (D[0] - 4.0, D[1] + 4.8), 7.2),
            self.name("E", (E[0] + 4.2, E[1] - 2.0), 7.2),
            self.name("F", (F[0] - 4.5, F[1] + 2.0), 7.2),
            self.name("G", (G[0] + 4.5, G[1]), 7.2),
        )
        wB = self.wedge(B, C, A, AMBER, r=7.5)
        vB = self.value("2x", self.polar(B, 120, 12.5), AMBER, 5.3, BOLD, it=("x",))
        wC = self.wedge(C, B, D, BLUE, r=8.0)
        vC = self.value("x", self.polar(C, 270, 12.8), BLUE, 5.5, BOLD, it=("x",))
        wD = self.wedge(D, E, C, AMBER, r=7.5)
        vD = self.value("2x", self.polar(D, 60, 12.8), AMBER, 5.3, BOLD, it=("x",))
        vQ = self.value("?", self.polar(F, 30, 12.5), RED, 6.2, BOLD)

        # Slide 1: printed figure
        self.add(fig, wB, vB, wC, vC, wD, vD, vQ)
        self.step_line("Let ∠BCD = x", INK, size=5.2, dy=5.8)
        self.step_line("⇒ ∠ABC = ∠CDE = 2x", AMBER, size=5.1, dy=6.6)
        self.mark_stop(0.4)

        # Slide 2: draw CJ // DE -> solve 3x = 180° -> x = 60°
        self.dash(C, J, GREEN)
        arrJ = self.par_arrow(C, J, t=0.60, color=GREEN)
        lblJ = self.name("J", (J[0] + 4.0, J[1] - 2.0), 7.0, GREEN)
        wCJ = self.wedge(C, D, J, GREEN, r=7.8)
        self.play(FadeIn(arrJ, lblJ, wCJ), run_time=0.5)
        self.step_line("Draw CJ ∥ DE:", GREEN, size=5.2, bold=True, dy=5.8)
        self.step_line("∠DCJ = 180° − 2x (int.)", INK, size=4.9, dy=5.8)
        self.step_line("2x = x + (180°−2x) (alt.)", INK, size=4.9, dy=5.8)
        self.step_line("3x = 180°  ⇒  x = 60°", RED, size=5.4, bold=True, dy=7.0)
        vC = self.settle(vC, "60°", self.polar(C, 270, 13.5), size=5.3)
        self.mark_stop()

        # Slide 3: draw DH // BC -> ∠CDH = 60°, ∠EDH = 60°
        self.play(FadeOut(wD, vD), run_time=0.25)
        self.dash(D, H, PINK)
        arrH = self.par_arrow(D, H, t=0.60, count=2, color=PINK)
        lblH = self.name("H", (H[0] + 4.2, H[1] - 2.0), 7.0, PINK)
        self.play(FadeIn(arrH, lblH), run_time=0.4)
        wDH1 = self.wedge(D, H, C, BLUE, r=8.0)
        wDH2 = self.wedge(D, E, H, PINK, r=8.5)
        vH2 = self.value("60°", self.polar(D, 30, 14.0), PINK, 5.2, BOLD)
        self.play(FadeIn(wDH1, wDH2, vH2), run_time=0.55)
        self.step_line("Draw DH ∥ BC:", PINK, size=5.2, bold=True, dy=5.8)
        self.step_line("∠EDH = 2x − x = 60°", PINK, size=5.1, dy=6.6)
        self.mark_stop()

        # Slide 4: Z-relay ∠EDH -> ∠DEF -> ∠EFG = 60°
        gZ = self.glow([(H, D), (D, E), (E, F), (F, G)], PINK)
        copy1 = wDH2.copy()
        self.play(self.half_turn(copy1, mid(D, E)), run_time=0.85)
        copy2 = copy1.copy()
        self.play(self.half_turn(copy2, mid(E, F)), run_time=0.85)
        vQ = self.settle(vQ, "60°", self.polar(F, 30, 13.5), size=5.8)
        self.step_line("∠EFG = ∠DEF = 60°", RED, size=5.6, bold=True)
        self.play(FadeOut(gZ), run_time=0.25)
        self.mark_stop(0.6)
