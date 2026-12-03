"""Solution guides for JM07 (A) Areas and Volumes I.

The Level 2 diamond Q19 and the challenge diamonds Q23 and Q24 get a guide; the
same three also have interactive graphics in books/jm07a/widgets.js. Figures are
redrawn in page points from the print at the printed scale (Q19 8 pt/cm, Q23
0.71 pt/cm, Q24 the big triangle as printed). Each region in the teacher's
working is tinted while its area is written; the unknown settles in bold red.
"""

import math

from manim import BOLD, NORMAL, Arrow, FadeIn, FadeOut, Polygon, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, GuideScene

GREY = "#d9d9d9"


class Guide(GuideScene):
    LINE = 1.1

    def label(self, s, p, color=INK, size=7, bold=False, it=()):
        # Arial has no △; Segoe UI Symbol has it, in both weights.
        font = "Segoe UI Symbol" if "△" in s else "Arial"
        return self._txt(s, p, size, color, BOLD if bold else NORMAL, font=font, it=it)

    def show(self, *mobs, t=0.6):
        self.play(*[FadeIn(m) for m in mobs], run_time=t)

    def hide(self, *mobs, t=0.4):
        self.play(*[FadeOut(m) for m in mobs], run_time=t)

    def shade(self, *pts, color=GREY):
        """The printed grey fill, under everything."""
        return Polygon(*[self.P(*p) for p in pts], stroke_width=0, fill_color=color, fill_opacity=1).set_z_index(-3)

    def dim_v(self, x, y1, y2, tick=2.5):
        """A vertical dimension line with end ticks."""
        return VGroup(self.seg((x, y1), (x, y2), INK, 0.6), self.seg((x - tick, y1), (x + tick, y1), INK, 0.6),
                      self.seg((x - tick, y2), (x + tick, y2), INK, 0.6))

    def dim_h(self, y, x1, x2, tick=2.5):
        return VGroup(self.seg((x1, y), (x2, y), INK, 0.6), self.seg((x1, y - tick), (x1, y + tick), INK, 0.6),
                      self.seg((x2, y - tick), (x2, y + tick), INK, 0.6))

    def rows(self, lines, x, y0, gap=10, size=6, it=()):
        """Lines of working beside the figure, shown one at a time."""
        out = []
        for i, (s, color) in enumerate(lines):
            t = self.label(s, (x, y0 + gap * i), color, size, color == RED, it=it)
            self.play(FadeIn(t), run_time=0.5)
            self.hold(0.7)
            out.append(t)
        return VGroup(*out)


# ---------------------------------------------------------------- Q19

class Q19(Guide):
    """Trapezium + parallelogram − the overlap △BCF = 99, so y = 7."""

    PAGE = 7
    REGION = (280.0, 100.0, 606.0, 283.375)

    def construct(self):
        def at(x, y):
            return (480 + 8 * x, 240 - 8 * y)

        y = 7
        C, B, A, G = at(0, 0), at(y, 0), at(y, 8), at(y - 2, 8)
        # F is 6 cm up (the height of △BCF), which fixes where D and E sit.
        D, E = at(-0.5 * y - 3, 12), at(0.5 * y - 3, 12)
        F, F0 = at(0.75 * (y - 2), 6), at(0.75 * (y - 2), 0)
        fill = self.shade(A, B, C, D, E, F, G)
        outline = self.path(A, B, C, D, E, F, G, closed=True)
        inner = VGroup(self.dashed(C, F, INK, 0.7, 2.4), self.dashed(F, B, INK, 0.7, 2.4), self.dashed(F, F0, INK, 0.7, 2.4),
                       self.right_mark(F0, B, F, 4))
        names = VGroup(self.name("A", (A[0] + 7, A[1])), self.name("G", (G[0] - 6, G[1] - 6)), self.name("B", (B[0] + 6, B[1] + 6)),
                       self.name("C", (C[0] - 5, C[1] + 8)), self.name("D", (D[0] - 2, D[1] - 7)), self.name("E", (E[0] + 3, E[1] - 7)),
                       self.name("F", (F[0] - 8, F[1] - 1)))
        dims = VGroup(self.dim_v(419, D[1], C[1]), self.value("12 cm", (404, 193), size=7),
                      self.dim_v(549, B[1], F[1]), self.value("6 cm", (561, 216), size=7),
                      self.dim_v(574, B[1], A[1]), self.value("8 cm", (586, 208), size=7),
                      self.dim_h(170, G[0], A[0], 2), self.value("2 cm", (528, 163), size=6.5))
        ylen = self.value("y cm", (508, 260), size=7, it="y")
        self.add(fill, outline, inner, names, dims, self.dim_h(251, C[0], B[0]), ylen)
        self.hold(1.0)

        x0, y0 = 340, 150
        trap = self.tint(A, B, C, G, color=BLUE, opacity=0.3)
        self.show(trap)
        self.rows([("ABCG = ½(2 + y) × 8 = 8 + 4y", BLUE)], x0, y0, it=("y",))
        self.hide(trap)
        para = self.tint(B, C, D, E, color=AMBER, opacity=0.3)
        self.show(para)
        self.rows([("BCDE = y × 12 = 12y", AMBER)], x0, y0 + 11, it=("y",))
        self.hide(para)
        both = VGroup(self.tint(A, B, C, G, color=BLUE, opacity=0.25), self.tint(B, C, D, E, color=AMBER, opacity=0.25))
        tri = self.tint(B, C, F, color=PINK, opacity=0.45)
        self.show(both)
        self.show(tri)
        self.flash(tri)
        self.rows([("△BCF = ½ × y × 6 = 3y   (in both)", PINK)], x0, y0 + 22, it=("y",))
        self.hide(both, tri)
        self.rows([("(8 + 4y) + 12y − 3y = 99", INK), ("13y = 91", INK)], x0, y0 + 40, gap=11, it=("y",))
        self.settle(ylen, "7 cm", (508, 260), 7.5)
        self.hold(2.5)


# ---------------------------------------------------------------- Q23

class Q23(Guide):
    """The fold keeps △PUT (3750); PQRU + URST + △PUT = PQST, so x = 28."""

    PAGE = 8
    REGION = (275.0, 110.0, 595.0, 290.0)

    def construct(self):
        k = 0.71

        def fa(x, y):
            return (362 + k * x, 222 - k * y)

        def fb(x, y):
            return (477 + k * x, 222 - k * y)

        Pa, Ua, Qa, Sa, Ta = fa(0, 108), fa(100, 108), fa(0, 0), fa(100, 0), fa(100, 33)
        P, Q, S, T, U, R = fb(0, 108), fb(0, 0), fb(100, 0), fb(100, 33), fb(28, 12), fb(28, 0)
        figa = VGroup(self.path(Pa, Ua, Sa, Qa, closed=True), self.dashed(Pa, Ta, INK, 0.7, 2.4))
        namesa = VGroup(self.name("P", (Pa[0], Pa[1] - 6)), self.name("U", (Ua[0], Ua[1] - 6)),
                        self.name("Q", (Qa[0], Qa[1] + 8)), self.name("S", (Sa[0], Sa[1] + 8)))
        laba = VGroup(self.value("100 cm", ((Pa[0] + Ua[0]) / 2, Pa[1] - 6), size=7),
                      self.value("108 cm", (Pa[0] - 15, 184), size=7), self.label("Fig. A", (397.5, 247), INK, 8, True))
        figb = VGroup(self.path(P, Q, S, T, closed=True), self.seg(P, U), self.seg(U, T), self.seg(U, R),
                      self.right_mark(R, Q, U, 3))
        namesb = VGroup(self.name("P", (P[0], P[1] - 6)), self.name("Q", (Q[0], Q[1] + 8)), self.name("R", (R[0], R[1] + 8)),
                        self.name("S", (S[0], S[1] + 8)), self.name("T", (T[0] + 5, T[1] - 3)), self.name("U", (U[0] - 6, U[1] - 2)))
        labb = VGroup(self.value("12 cm", (513, 202), size=6.5), self.value("33 cm", (561, 211), size=7),
                      Arrow(self.P(505, 205), self.P(498.5, 216), buff=0, color=INK, stroke_width=self.w(0.6),
                            tip_length=2.2 * self.k, max_tip_length_to_length_ratio=0.5),
                      self.label("Fig. B", (512.5, 247), INK, 8, True))
        self.add(figa, namesa, laba, figb, namesb, labb)
        self.hold(1.0)

        # The fold carries △PUT of Fig. A onto △PUT of Fig. B: its area stays ½ × 75 × 100.
        flap = self.tint(Pa, Ua, Ta, color=BLUE, opacity=0.35)
        self.show(flap)
        self.play(self.flip(flap, Pa, Ta), run_time=1.6)
        x0, y0 = 435, 259
        put = self.tint(P, U, T, color=BLUE, opacity=0.3)
        self.show(put)
        w = self.rows([("△PUT = ½ × (108 − 33) × 100 = 3750", BLUE)], x0, y0)
        self.hide(flap)

        vx = self.value("x", (487, 218.5), RED, 5.5, it="x")
        vr = self.value("100 − x", (524, 218), RED, 5, it="x")
        self.show(vx, vr)
        self.pulse(vx, vr)
        left = self.tint(P, Q, R, U, color=GREEN, opacity=0.3)
        self.show(left)
        w2 = self.rows([("PQRU = ½(12 + 108) × x = 60x", GREEN)], x0, y0 + 10, it=("x",))
        right = self.tint(U, R, S, T, color=AMBER, opacity=0.35)
        self.show(right)
        w3 = self.rows([("URST = ½(12 + 33)(100 − x) = 2250 − 22.5x", AMBER)], x0, y0 + 20, it=("x",))
        self.hold(0.8)
        self.hide(put, left, right, w, w2, w3)

        whole = self.tint(P, Q, S, T, color=PINK, opacity=0.2)
        self.show(whole)
        w4 = self.rows([("PQST = ½(108 + 33) × 100 = 7050", PINK)], x0, y0)
        self.rows([("3750 + 60x + (2250 − 22.5x) = 7050", INK), ("37.5x = 1050", INK)], x0, y0 + 10, it=("x",))
        self.hide(whole, w4)
        self.settle(vx, "28", (487, 218.5), 5.5)
        self.settle(vr, "72", (524, 218), 5.5)
        self.hold(2.5)


# ---------------------------------------------------------------- Q24

class Q24(Guide):
    """3x + 3y + 8 = 50 and x + 2y + 8 = 32 give 3x = 12; or 2(50) − 3(32) + 8 = 12."""

    PAGE = 8
    REGION = (276.0, 455.0, 596.0, 635.0)

    def construct(self):
        M, W = (388.0, 621.0), (554.0, 621.0)
        P = (471.0, 621.0 - 166 * math.sqrt(3) / 2)

        def at(p, m, w):
            return (p * P[0] + m * M[0] + w * W[0], p * P[1] + m * M[1] + w * W[1])

        def mid(*pts):
            return (sum(q[0] for q in pts) / len(pts), sum(q[1] for q in pts) / len(pts))

        L, Q, U, R = at(0.8, 0.2, 0), at(0.2, 0.8, 0), at(0.8, 0, 0.2), at(0.2, 0, 0.8)
        V, N = at(0, 0.8, 0.2), at(0, 0.2, 0.8)
        A, B, C = at(0.6, 0.2, 0.2), at(0.2, 0.6, 0.2), at(0.2, 0.2, 0.6)
        xs = [(P, L, A, U), (M, Q, B, V), (W, R, C, N)]
        ys = [(L, A, B, Q), (U, A, C, R), (V, B, C, N)]
        greys = VGroup(*[self.shade(*q) for q in xs])
        fig = VGroup(self.path(P, M, W, closed=True), self.seg(Q, R), self.seg(L, N), self.seg(U, V))
        names = VGroup(self.name("P", (P[0], P[1] - 8)), self.name("M", (M[0] - 8, M[1] - 3)), self.name("W", (W[0] + 8, W[1] - 3)),
                       self.name("L", (L[0] - 8, L[1] - 5)), self.name("Q", (Q[0] - 8, Q[1] - 5)),
                       self.name("U", (U[0] + 8, U[1] - 5)), self.name("R", (R[0] + 8, R[1] - 5)),
                       self.name("V", (V[0], V[1] + 8)), self.name("N", (N[0], N[1] + 8)),
                       self.name("A", (A[0], A[1] + 10)), self.name("B", (B[0] + 16, B[1] - 10)), self.name("C", (C[0] - 16, C[1] - 10)))
        self.add(greys, fig, names)
        self.hold(1.0)

        lx = VGroup(*[self.value("x", mid(*q), PINK, 9, BOLD, it="x") for q in xs])
        ly = VGroup(*[self.value("y", mid(*q), GREEN, 9, BOLD, it="y") for q in ys])
        l8 = self.value("8", mid(A, B, C), BLUE, 9, BOLD)
        self.show(lx)
        self.show(ly)
        self.show(l8)
        self.hold(0.8)

        x0, y0 = 330, 520
        big = self.tint(P, M, W, color=BLUE, opacity=0.18)
        self.show(big)
        self.rows([("△PMW:  3x + 3y + 8 = 50", INK)], x0, y0, it=("x", "y"))
        self.hide(big)
        top = self.tint(P, Q, R, color=GREEN, opacity=0.22)
        self.show(top)
        self.rows([("△PQR:  x + 2y + 8 = 32", INK)], x0, y0 + 12, it=("x", "y"))
        self.hide(top)
        self.rows([("first × 2 − second × 3", INK), ("3x = 12", INK)], x0, y0 + 28, gap=11, it=("x",))
        lit = VGroup(*[self.tint(*q, color=RED, opacity=0.3) for q in xs])
        self.show(lit)
        self.flash(*lit)
        self.rows([("shaded = 3x = 12 cm²", RED)], x0, y0 + 54, it=("x",))
        self.hold(0.8)
        self.rows([("short way: 2(50) − 3(32) + 8 = 12", INK)], x0, y0 + 68, size=5.5)
        self.hold(2.5)
