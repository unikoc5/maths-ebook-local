"""Solution guides for JM15 + JM17 Intensive.

Only the questions whose figure is a few exact lines, so a fold or a slide
lands cleanly and every label keeps its margin. Each one follows a motion
already used in the quadrilateral guides and in the lesson slides: a fold for
a shared side, and a slide for an angle copied onto its corresponding angle.

A1 and A2 are drawn symmetric, because that is what the given marks force, so
the fold finishes exactly on the other triangle. B24 uses the 5-12-13 lengths
in the question, so the right angles and the ratios are exact.
"""

import numpy as np
from manim import BOLD, NORMAL, FadeIn, FadeOut, Create, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, GuideScene, along


def _bis(v, a, b):
    """Short-sweep bisector from v, in the degrees polar() uses."""
    def deg(p):
        return float(np.degrees(np.arctan2(-(p[1] - v[1]), p[0] - v[0])))
    d1, d2 = deg(a), deg(b)
    return d1 + ((d2 - d1 + 180) % 360 - 180) / 2


class A1(GuideScene):
    """PR is common, with a pair of equal angles at each end: ASA."""

    PAGE = 2
    REGION = (24, 36, 384, 238)

    def construct(self):
        P, R = (78, 130), (318, 130)
        Q, S = (198, 62), (198, 198)
        pq, qr, rp = self.seg(P, Q), self.seg(Q, R), self.seg(R, P)
        ps, sr = self.seg(P, S), self.seg(S, R)
        names = VGroup(
            self.name("P", (50, 130)), self.name("R", (342, 130)),
            self.name("Q", (198, 44)), self.name("S", (198, 216)),
        )
        arc_p = VGroup(self.corner(P, Q, R, 12, INK, n=2), self.corner(P, S, R, 12, INK, n=2))
        arc_r = VGroup(self.corner(R, P, Q, 11, INK, n=3), self.corner(R, P, S, 11, INK, n=3))
        self.add(pq, qr, rp, ps, sr, arc_p, arc_r, names)
        self.hold(0.8)

        top_p, bot_p = self.wedge(P, Q, R, BLUE, 16), self.wedge(P, S, R, BLUE, 16)
        self.play(FadeIn(top_p), run_time=0.5)
        self.play(self.flip(top_p.copy(), P, R), run_time=1.1)
        self.play(FadeIn(bot_p), run_time=0.3)
        self.flash(top_p, bot_p)
        self.hold(0.6)

        top_r, bot_r = self.wedge(R, P, Q, PINK, 16), self.wedge(R, P, S, PINK, 16)
        self.play(FadeIn(top_r), run_time=0.5)
        self.play(self.flip(top_r.copy(), P, R), run_time=1.1)
        self.play(FadeIn(bot_r), run_time=0.3)
        self.flash(top_r, bot_r)
        self.hold(0.6)

        common = self.mark(P, R, GREEN, 3.2)
        self.play(Create(common), run_time=0.7)
        self.hold(0.5)

        upper = VGroup(pq.copy(), qr.copy(), top_p.copy(), top_r.copy())
        self.play(self.flip(upper, P, R), run_time=1.5)
        self.play(FadeOut(upper), run_time=0.4)
        self.hold(1.0)


class A2(GuideScene):
    """AB = AC, AD perpendicular to the base: the fold is RHS."""

    PAGE = 2
    REGION = (30, 28, 390, 230)

    def construct(self):
        A, B, C = (200, 52), (78, 186), (322, 186)
        D = (200, 186)
        ab, ac, bc, ad = self.seg(A, B), self.seg(A, C), self.seg(B, C), self.seg(A, D)
        names = VGroup(
            self.name("A", (200, 32)), self.name("B", (52, 198)),
            self.name("C", (348, 198)), self.name("D", (200, 210)),
        )
        right = self.right_mark(D, A, C, 8)
        ticks = VGroup(self.ticks(A, B, 2), self.ticks(A, C, 2))
        self.add(ab, ac, bc, ad, right, ticks, names)
        self.hold(0.8)

        hyp = VGroup(self.mark(A, B, BLUE), self.mark(A, C, BLUE))
        self.play(Create(hyp), run_time=0.8)
        self.flash(ticks)
        self.hold(0.5)

        leg = self.mark(A, D, GREEN, 3.2)
        self.play(Create(leg), run_time=0.6)
        self.play(right.animate.set_color(PINK), run_time=0.4)
        self.hold(0.4)

        left = VGroup(ab.copy(), self.seg(B, D), hyp[0].copy(), ticks[0].copy())
        self.play(self.flip(left, A, D), run_time=1.5)
        self.play(FadeOut(left), run_time=0.4)
        self.hold(1.0)


class A12(GuideScene):
    """△ABC ≅ △PQR, ∠A = 41°, ∠R = 27°. The third angle is 112°."""

    PAGE = 5
    REGION = (36, 300, 556, 530)

    def construct(self):
        B, C = (150, 470), (300, 470)
        side = 150
        ba = side * np.sin(np.radians(27)) / np.sin(np.radians(41))
        A = (B[0] + ba * np.cos(np.radians(112)), B[1] - ba * np.sin(np.radians(112)))
        Q = (430, 470)
        scale = 0.62
        R = (Q[0] + side * scale, Q[1])
        P = (Q[0] + ba * scale * np.cos(np.radians(112)), Q[1] - ba * scale * np.sin(np.radians(112)))

        left = VGroup(self.seg(A, B), self.seg(B, C), self.seg(C, A))
        right = VGroup(self.seg(P, Q), self.seg(Q, R), self.seg(R, P))
        names = VGroup(
            self.name("A", (A[0] - 14, A[1] - 12)), self.name("B", (B[0] - 4, B[1] + 16)),
            self.name("C", (C[0] + 8, C[1] + 16)),
            self.name("P", (P[0] - 14, P[1] - 12)), self.name("Q", (Q[0] - 4, Q[1] + 16)),
            self.name("R", (R[0] + 8, R[1] + 16)),
        )
        # Just outside the arc: the word is centred about 8 pt past a radius-16 wedge,
        # so its inner edge sits about 4 pt from the arc.
        n41 = self.value("41°", self.polar(A, _bis(A, B, C), 24), size=7.5)
        n27 = self.value("27°", self.polar(C, _bis(C, A, B), 26), size=7)
        ask_b = self.value("?", self.polar(B, _bis(B, C, A), 22), RED, 9, BOLD)
        ask_q = self.value("?", self.polar(Q, _bis(Q, R, P), 20), RED, 9, BOLD)
        self.add(left, right, names, n41, n27, ask_b, ask_q)
        self.hold(0.8)
        self.blink(ask_b, ask_q)
        self.hold(0.4)

        w_a = self.wedge(A, B, C, BLUE, 16)
        w_p = self.wedge(P, Q, R, BLUE, 13)
        self.play(FadeIn(w_a), n41.animate.set_color(BLUE), run_time=0.5)
        copy = w_a.copy()
        self.play(self.slide(copy, A, P), run_time=1.2)
        self.play(FadeIn(w_p), FadeOut(copy), run_time=0.3)
        self.flash(w_a, w_p)
        self.hold(0.5)

        w_c = self.wedge(C, A, B, PINK, 16)
        w_r = self.wedge(R, P, Q, PINK, 13)
        self.play(FadeIn(w_c), n27.animate.set_color(PINK), run_time=0.5)
        copy = w_c.copy()
        self.play(self.slide(copy, C, R), run_time=1.2)
        self.play(FadeIn(w_r), FadeOut(copy), run_time=0.3)
        self.flash(w_c, w_r)
        self.hold(0.5)

        w_b = self.wedge(B, C, A, AMBER, 14)
        self.play(FadeOut(ask_b), FadeIn(w_b), run_time=0.4)
        gathered = self.gather(A, B, C, w_a, w_b, w_c, (250, 390), reach=28)
        # The gathered arcs stand on the line at y = 390. 112° sits just above them.
        ans = self.value("112°", (250, 366), RED, 8, BOLD)
        self.play(FadeIn(ans), run_time=0.4)
        self.hold(0.7)
        on_b = self.value("112°", self.polar(B, _bis(B, C, A), 22), RED, 7.5, BOLD)
        self.play(FadeOut(gathered), FadeOut(ans), FadeIn(on_b), run_time=0.5)
        on_q = self.value("112°", self.polar(Q, _bis(Q, R, P), 20), RED, 7.5, BOLD)
        moving = on_b.copy()
        self.add(moving)
        self.play(FadeOut(ask_q), self.slide(moving, B, Q), run_time=1.1)
        self.play(FadeOut(moving), FadeIn(on_q), run_time=0.35)
        self.hold(1.0)


class B24(GuideScene):
    """Right angles at A and C, sides 13, 12 and 5. DA = 31.2 cm, CD = 28.8 cm."""

    PAGE = 26
    REGION = (150, 188, 470, 368)

    def construct(self):
        s = 4.6
        C = (230, 330)
        B = (C[0] - 5 * s, C[1])
        A = (C[0], C[1] - 12 * s)
        D = (C[0] + 28.8 * s, C[1])
        ab, bc, ca = self.seg(A, B), self.seg(B, C), self.seg(C, A)
        ad, cd = self.seg(A, D), self.seg(C, D)
        names = VGroup(
            self.name("A", (A[0], A[1] - 26)), self.name("B", (B[0] - 14, B[1] + 14)),
            self.name("C", (C[0] - 4, C[1] + 14)), self.name("D", (D[0] + 10, D[1] + 12)),
        )
        right_a = self.right_mark(A, B, D, 7)
        right_c = self.right_mark(C, A, D, 7)

        def put(text, p, color=INK, size=7, weight=NORMAL):
            return self.value(text, p, color, size, weight)

        m_ab = along(A, B, 0.42)
        m_ac = along(A, C, 0.55)
        m_bc = along(B, C, 0.5)
        m_ad = along(A, D, 0.55)
        m_cd = along(C, D, 0.55)
        n13 = put("13", (m_ab[0] - 16, m_ab[1] - 8))
        n12 = put("12", (m_ac[0] + 14, m_ac[1]))
        n5 = put("5", (m_bc[0] - 6, m_bc[1] + 16))
        ask_da = put("?", (m_ad[0], m_ad[1] - 14), RED, 9, BOLD)
        ask_cd = put("?", (m_cd[0], m_cd[1] + 14), RED, 9, BOLD)
        self.add(ab, bc, ca, ad, cd, names, right_a, right_c, n13, n12, n5, ask_da, ask_cd)
        self.hold(0.8)
        self.blink(ask_da, ask_cd)

        w_c = self.wedge(C, A, B, BLUE, 12)
        w_a = self.wedge(A, B, D, BLUE, 12)
        self.play(FadeIn(w_c), run_time=0.4)
        self.play(self.slide(w_c.copy(), C, A), FadeIn(w_a), run_time=1.1)
        self.flash(w_c, w_a)
        self.hold(0.4)

        w_b = self.wedge(B, C, A, AMBER, 14)
        self.play(FadeIn(w_b), run_time=0.4)
        self.flash(w_b)
        self.hold(0.5)

        tri_abc = self.tint(A, B, C, color=BLUE, opacity=0.18)
        tri_dba = self.tint(D, B, A, color=GREEN, opacity=0.16)
        self.play(FadeIn(tri_abc), run_time=0.5)
        self.play(FadeIn(tri_dba), run_time=0.7)
        self.hold(0.5)

        w_d = self.wedge(D, C, A, PINK, 12)
        self.play(FadeIn(w_d), run_time=0.4)
        self.flash(w_d)
        tri_dac = self.tint(D, A, C, color=PINK, opacity=0.18)
        self.play(FadeIn(tri_dac), run_time=0.6)
        self.hold(0.6)

        self.settle(ask_da, "31.2", (m_ad[0] + 2, m_ad[1] - 14), size=8)
        self.settle(ask_cd, "28.8", (m_cd[0], m_cd[1] + 14), size=8)
        self.hold(1.0)
