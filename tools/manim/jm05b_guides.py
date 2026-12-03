"""Solution guides for JM05 (B) Intro. to Geometry.

The figure-chasing diamonds get a guide: green Q27, Q34, Q36, Q38, Q39 and the
blue Q40, Q41 (Q27 and Q38 print the same figure). The other diamonds (Q7, Q8,
Q13, Q16, Q17, Q20, Q32) have a value to vary and are interactive graphics in
books/jm05b/widgets.js instead. Figures are redrawn in page points from the
print, then snapped so the given angles are exact (Q40 and Q41 are not drawn
to scale in the print, so their D and C move a little). Each triangle used in
an angle sum is tinted while its three angles are shown; values settle in
bold red where the unknown was printed.
"""

import math

import numpy as np
from manim import BOLD, NORMAL, Arrow, Create, FadeIn, FadeOut, VGroup

from guide import AMBER, BLUE, DIM, GREEN, INK, PINK, PURPLE, RED, GuideScene, meet


def foot(p, a, b):
    """The foot of the perpendicular from p to line ab."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)
    return (a[0] + t * dx, a[1] + t * dy)


class Guide(GuideScene):
    LINE = 1.1

    def label(self, s, p, color=INK, size=7, bold=False, it=()):
        # Arial has no △ or ∠; Segoe UI Symbol has both, in both weights.
        font = "Segoe UI Symbol" if any(ch in s for ch in "△∠") else "Arial"
        return self._txt(s, p, size, color, BOLD if bold else NORMAL, font=font, it=it)

    def show(self, *mobs, t=0.6):
        self.play(*[FadeIn(m) for m in mobs], run_time=t)

    def hide(self, *mobs, t=0.4):
        self.play(*[FadeOut(m) for m in mobs], run_time=t)

    def angle_at(self, v, start_deg, sweep_deg, color, r=12, opacity=0.35):
        return self.sector(v, math.radians(start_deg), math.radians(sweep_deg), color, r, opacity)

    def bis(self, v, p1, p2, r):
        """The page point r along the bisector of the (smaller) angle p1-v-p2."""
        u1 = np.subtract(p1, v) / math.dist(p1, v)
        u2 = np.subtract(p2, v) / math.dist(p2, v)
        b = u1 + u2
        b = b / np.linalg.norm(b)
        return (v[0] + r * b[0], v[1] + r * b[1])

    def pointer(self, a, b):
        """The small arrow the print draws from a value to its arc."""
        return Arrow(self.P(*a), self.P(*b), buff=0, color=INK, stroke_width=self.w(0.6),
                     tip_length=2.4 * self.k, max_tip_length_to_length_ratio=0.5)

    def rows(self, lines, x, y0, gap=10, size=7, it=()):
        """Lines of working beside the figure, shown one at a time."""
        out = []
        for i, (s, color) in enumerate(lines):
            t = self.label(s, (x, y0 + gap * i), color, size, color == RED, it=it)
            self.play(FadeIn(t), run_time=0.5)
            self.hold(0.7)
            out.append(t)
        return VGroup(*out)


# ---------------------------------------------------------------- Q27 / Q38

class _BCD(Guide):
    """BCD is a straight line: x from △ABD, then y from △ACD."""

    A0 = (437.0, 763.0)
    S = 1.0
    PARTS = False

    def at(self, dx, dy):
        return (self.A0[0] + dx * self.S, self.A0[1] + dy * self.S)

    def construct(self):
        s, A = self.S, self.A0
        ab = 72 * s
        B = (A[0] + ab, A[1])
        D = self.polar(B, 77, ab * math.sin(math.radians(47)) / math.sin(math.radians(30)))
        C = self.polar(A, 30, ab * math.sin(math.radians(103)) / math.sin(math.radians(47)))
        fig = VGroup(self.path(A, B, D, closed=True), self.seg(A, C))
        arcs = VGroup(self.arc(A, B, C, 19 * s), self.arc(A, C, D, 22 * s), self.arc(B, A, D, 10 * s),
                      self.arc(D, A, B, 11 * s), self.arc(C, A, D, 7 * s))
        xa = self.value("x", self.bis(A, B, C, 28 * s), size=9 * s, it="x")
        v17 = self.value("17°", self.bis(A, C, D, 45 * s), size=7.5 * s)
        v103 = self.value("103°", self.bis(B, A, D, 21 * s), size=9 * s)
        xd = self.value("x", self.bis(D, A, B, 21 * s), size=9 * s, it="x")
        y = self.value("y", self.bis(C, A, D, 14 * s), size=9 * s, it="y")
        names = VGroup(self.name("A", (A[0] - 7 * s, A[1] + 3 * s)), self.name("B", (B[0] + 4 * s, B[1] + 9 * s)),
                       self.name("C", (C[0] + 10 * s, C[1] + 2 * s)), self.name("D", (D[0] + 6 * s, D[1] - 6 * s)))
        self.add(fig, arcs, xa, v17, v103, xd, y, names)
        self.hold(1.0)

        tx, ty = self.at(-42, -95)
        tag = None
        if self.PARTS:
            tag = self.tag("(a)", self.at(-88, -110))
            self.show(tag)
        # △ABD: its angle at A is x + 17°.
        tri = self.tint(A, B, D, color=BLUE, opacity=0.16)
        wa = self.wedge(A, B, D, BLUE, 17 * s)
        wb = self.wedge(B, A, D, GREEN, 9 * s)
        wd = self.wedge(D, A, B, AMBER, 10 * s)
        self.play(FadeIn(tri), run_time=0.6)
        self.play(FadeIn(wb), run_time=0.5)
        self.play(FadeIn(wd), run_time=0.5)
        self.play(FadeIn(wa), run_time=0.5)
        self.ask(xa, xd)
        work = self.rows([("103° + x + (x + 17°) = 180°", INK), ("2x = 60°", INK)], tx, ty, it=("x",))
        xa = self.settle(xa, "30°", self.bis(A, B, C, 30 * s), 7 * s)
        xd = self.settle(xd, "30°", self.bis(D, A, B, 26 * s), 7 * s)
        self.hold(1.2)
        self.hide(tri, wa, wb, wd, work, *([tag] if tag else []))

        if self.PARTS:
            tag = self.tag("(b)", self.at(-88, -110))
            self.show(tag)
        # △ACD: 17° at A, 30° at D, y at C.
        tri = self.tint(A, C, D, color=GREEN, opacity=0.18)
        wa = self.wedge(A, C, D, BLUE, 21 * s)
        wd = self.wedge(D, A, B, AMBER, 10 * s)
        wc = self.wedge(C, A, D, PINK, 6 * s)
        self.play(FadeIn(tri), run_time=0.6)
        self.play(FadeIn(wa), FadeIn(wd), run_time=0.6)
        self.play(FadeIn(wc), run_time=0.5)
        self.ask(y)
        self.rows([("17° + 30° + y = 180°", INK)], tx, ty, it=("y",))
        self.settle(y, "133°", self.bis(C, A, D, 15 * s), 7 * s)
        self.hold(2.5)


class Q27(_BCD):
    PAGE = 6
    REGION = (340.0, 646.0, 571.1, 776.0)


class Q38(_BCD):
    PAGE = 9
    A0 = (451.7, 716.7)
    S = 1.074
    PARTS = True
    REGION = (347.5, 591.0, 595.6, 730.6)


# ---------------------------------------------------------------- Q34

class Q34(Guide):
    """b and f are reflex: each is 180° plus an angle of the small triangle."""

    PAGE = 8
    REGION = (365.0, 500.0, 615.0, 640.6)

    def construct(self):
        Pa, Pb, Pf = (496.0, 517.0), (479.0, 554.0), (526.0, 554.0)
        Pc, Pe, Pd = (440.0, 554.0), (563.0, 554.0), (527.0, 608.0)
        da = math.degrees(math.atan2(Pb[1] - Pa[1], Pa[0] - Pb[0]))          # Pa seen from Pb
        dfa = math.degrees(math.atan2(Pf[1] - Pa[1], Pa[0] - Pf[0]))         # Pa seen from Pf
        ib, if_ = da, 180 - dfa
        fig = VGroup(self.seg(Pc, Pb), self.dashed(Pb, Pf, INK, self.LINE, 2.6), self.seg(Pf, Pe),
                     self.seg(Pa, Pb), self.seg(Pa, Pf), self.seg(Pc, Pd), self.seg(Pd, Pe))
        arcs = VGroup(self.arc(Pa, Pb, Pf, 7), self.arc_at(Pb, math.pi, math.radians(180 + ib), 6),
                      self.arc_at(Pf, math.radians(dfa), math.radians(180 + if_), 6),
                      self.arc(Pc, Pe, Pd, 9), self.arc(Pe, Pc, Pd, 7), self.arc(Pd, Pc, Pe, 7))
        let = {k: self.value(k, p, size=7, it=k) for k, p in
               [("a", (497, 529)), ("b", (486.5, 561.5)), ("f", (528.5, 566.5)), ("c", (459, 558.5)), ("e", (551, 559)), ("d", (521.5, 596.5))]}
        self.add(fig, arcs, *let.values())
        self.hold(1.0)

        # b = 180° + the small triangle's angle at that corner.
        wb = self.angle_at(Pb, 180, 180 + ib, BLUE, 6, 0.4)
        self.play(FadeIn(wb), run_time=0.6)
        self.pulse(let["b"])
        sb = self.angle_at(Pb, 180, 180, DIM, 6, 0.6)
        t180b = self.value("180°", (474, 564), INK, 5.5)
        ib_w = self.angle_at(Pb, 0, ib, BLUE, 10, 0.45)
        tb = self.label("b − 180°", (462, 543), BLUE, 5.5, True, it=("b",))
        self.play(FadeOut(wb), FadeIn(sb), FadeIn(t180b), run_time=0.7)
        self.play(FadeIn(ib_w), FadeIn(tb), run_time=0.7)
        self.hold(1.0)
        wf = self.angle_at(Pf, dfa, 180 + if_, PINK, 6, 0.4)
        self.play(FadeIn(wf), run_time=0.6)
        self.pulse(let["f"])
        sf = self.angle_at(Pf, 180, 180, DIM, 6, 0.6)
        t180f = self.value("180°", (513, 565), INK, 5.5)
        if_w = self.angle_at(Pf, dfa, if_, PINK, 10, 0.45)
        tf = self.label("f − 180°", (549, 543), PINK, 5.5, True, it=("f",))
        self.play(FadeOut(wf), FadeIn(sf), FadeIn(t180f), run_time=0.7)
        self.play(FadeIn(if_w), FadeIn(tf), run_time=0.7)
        self.hold(1.0)

        small = self.tint(Pa, Pb, Pf, color=AMBER, opacity=0.18)
        wa = self.wedge(Pa, Pb, Pf, AMBER, 7)
        self.play(FadeIn(small), FadeIn(wa), run_time=0.7)
        lines = [("a + (b − 180°) + (f − 180°) = 180°", INK), ("a + b + f = 540°", BLUE)]
        work = VGroup()
        for i, (s, col) in enumerate(lines):
            t = self.label(s, (445, 614 + 10 * i), col, 6.5, i == 1, it=("a", "b", "f"))
            self.play(FadeIn(t), run_time=0.6)
            self.hold(0.9)
            work.add(t)
        self.hide(small, wa, sb, sf, t180b, t180f, ib_w, if_w, tb, tf, work[0])
        self.play(work[1].animate.move_to(self.P(445, 614)), run_time=0.6)

        big = self.tint(Pc, Pd, Pe, color=GREEN, opacity=0.16)
        wc, wd, we = self.wedge(Pc, Pe, Pd, GREEN, 9), self.wedge(Pd, Pc, Pe, GREEN, 7), self.wedge(Pe, Pc, Pd, GREEN, 7)
        self.play(FadeIn(big), FadeIn(wc), FadeIn(wd), FadeIn(we), run_time=0.8)
        t2 = self.label("c + d + e = 180°", (445, 624), GREEN, 6.5, True, it=("c", "d", "e"))
        self.play(FadeIn(t2), run_time=0.6)
        self.hold(1.2)
        t3 = self.label("sum = 540° + 180° = 720°   (D)", (445, 634), RED, 6.5, True)
        self.play(FadeIn(t3), run_time=0.7)
        self.hold(2.5)


# ---------------------------------------------------------------- Q36

class Q36(Guide):
    """(a) The three x's fill △ABD. (b) Then △BCD with its right angle at C."""

    PAGE = 9
    REGION = (360.0, 66.0, 584.0, 192.0)

    def construct(self):
        A, D = (412.7, 92.3), (506.7, 84.3)
        ad = math.dist(A, D)
        m = ((A[0] + D[0]) / 2, (A[1] + D[1]) / 2)
        ux, uy = (D[1] - A[1]) / ad, (A[0] - D[0]) / ad          # unit normal pointing down the page
        if uy < 0:
            ux, uy = -ux, -uy
        B = (m[0] + ux * ad * math.sqrt(3) / 2, m[1] + uy * ad * math.sqrt(3) / 2)
        db = math.degrees(math.atan2(-(B[1] - D[1]), B[0] - D[0]))
        C = self.polar(D, db + 50, ad * math.cos(math.radians(50)))
        fig = self.path(A, D, C, B, closed=True)
        bd = self.seg(B, D)
        arcs = VGroup(self.arc(A, D, B, 9), self.arc(D, A, B, 9), self.arc(B, A, D, 9), self.arc(D, B, C, 11),
                      self.right_mark(C, D, B, 6))
        xa = self.value("x", self.bis(A, D, B, 17), size=8, it="x")
        xd = self.value("x", self.bis(D, A, B, 17), size=8, it="x")
        xb = self.value("x", self.bis(B, A, D, 18), size=8, it="x")
        x10 = self.value("x − 10°", (506, 128), size=7.5, it="x")
        arrow = self.pointer((503, 122), self.bis(D, B, C, 11.5))
        names = VGroup(self.name("A", (A[0] - 8, A[1])), self.name("D", (D[0] + 5, D[1] - 7)),
                       self.name("B", (B[0], B[1] + 9)), self.name("C", (C[0] + 8, C[1] + 3)))
        self.add(fig, bd, arcs, xa, xd, xb, x10, arrow, names)
        self.hold(1.0)

        tag = self.tag("(a)", (372, 76))
        self.show(tag)
        tri = self.tint(A, B, D, color=BLUE, opacity=0.16)
        ws = VGroup(self.wedge(A, D, B, BLUE, 8), self.wedge(D, A, B, BLUE, 8), self.wedge(B, A, D, BLUE, 8))
        self.play(FadeIn(tri), FadeIn(ws), run_time=0.8)
        self.ask(xa, xd, xb)
        work = self.rows([("x + x + x = 180°", INK), ("3x = 180°", INK)], 412, 160, it=("x",))
        xa = self.settle(xa, "60°", self.bis(A, D, B, 18), 7)
        xd = self.settle(xd, "60°", self.bis(D, A, B, 18), 7)
        xb = self.settle(xb, "60°", self.bis(B, A, D, 19), 7)
        self.hold(1.0)
        self.hide(tri, ws, work, tag)

        tag = self.tag("(b)", (372, 76))
        self.show(tag)
        self.pulse(x10)
        self.rows([("∠BDC = 60° − 10° = 50°", INK)], 412, 166)
        x10 = self.settle(x10, "50°", (506, 128), 7)
        tri = self.tint(B, C, D, color=GREEN, opacity=0.18)
        wd = self.wedge(D, B, C, AMBER, 10)
        wc = self.right_mark(C, D, B, 6, RED, 1.2)
        wb = self.wedge(B, D, C, PINK, 11)
        q = self.label("?", self.bis(B, D, C, 17), RED, 8, True)
        self.play(FadeIn(tri), FadeIn(wd), FadeIn(wc), run_time=0.8)
        self.play(FadeIn(wb), FadeIn(q), run_time=0.6)
        self.blink(q)
        self.rows([("∠CBD + 90° + 50° = 180°", INK)], 412, 177)
        self.settle(q, "40°", self.bis(B, D, C, 19), 7)
        self.hold(2.5)


# ---------------------------------------------------------------- Q39

class Q39(Guide):
    """(a) Three angle sums: △ABD, △CEF, then △CDG. (b) Name each triangle by its angles."""

    PAGE = 10
    REGION = (384.0, 70.0, 584.0, 182.5)

    def construct(self):
        B, C, D, E = (409.0, 144.0), (504.3, 144.0), (550.7, 144.0), (560.7, 144.0)
        A = self.polar(B, 70, (D[0] - B[0]) * math.cos(math.radians(70)))
        F = self.polar(C, 60, E[0] - C[0])
        G = meet(A, D, C, F)
        fig = VGroup(self.path(A, B, E, F, C), self.seg(A, D))
        arcs = VGroup(self.arc(B, A, E, 9), self.right_mark(A, B, D, 5), self.arc(F, C, E, 7), self.arc(E, C, F, 7))
        v70 = self.value("70°", (426, 135.5), size=8)
        v60f = self.value("60°", (533, 113), size=8)
        v60e = self.value("60°", (544.5, 134.5), size=7.5)
        names = VGroup(self.name("A", (A[0] - 2, A[1] - 8)), self.name("B", (B[0] - 7, B[1] + 2)),
                       self.name("C", (C[0], C[1] + 10)), self.name("D", (D[0] + 2, D[1] + 10)),
                       self.name("E", (E[0] + 7, E[1] + 2)), self.name("F", (F[0] + 1, F[1] - 8)),
                       self.name("G", (G[0] - 5, G[1] - 9)))
        self.add(fig, arcs, v70, v60f, v60e, names)
        self.hold(1.0)
        cx, cy = 470, 165

        # (a)(i) △ABD: 90° + 70° + ∠ADB = 180°.
        tag = self.tag("(a)", (398, 80))
        self.show(tag)
        t1 = self.tint(A, B, D, color=BLUE, opacity=0.16)
        w = VGroup(self.wedge(B, A, D, BLUE, 8), self.right_mark(A, B, D, 5, RED, 1.2), self.wedge(D, A, B, BLUE, 12))
        self.play(FadeIn(t1), FadeIn(w), run_time=0.8)
        r1 = self.label("(i) ∠ADB = 180° − 90° − 70° = 20°", (cx, cy), INK, 6)
        self.play(FadeIn(r1), run_time=0.6)
        d20 = self.value("20°", self.polar(D, 172, 29), RED, 6, BOLD)
        self.play(FadeIn(d20), run_time=0.6)
        self.hold(1.2)
        self.hide(t1, w, r1)

        # (a)(ii) △CEF: 60° + 60° + ∠FCE = 180°.
        t2 = self.tint(C, E, F, color=GREEN, opacity=0.18)
        w2 = VGroup(self.wedge(F, C, E, GREEN, 7), self.wedge(E, C, F, GREEN, 7), self.wedge(C, E, F, GREEN, 8))
        self.play(FadeIn(t2), FadeIn(w2), run_time=0.8)
        r2 = self.label("(ii) ∠FCE = 180° − 60° − 60° = 60°", (cx, cy), INK, 6)
        self.play(FadeIn(r2), run_time=0.6)
        self.flash(w2[2])
        self.hold(1.2)
        self.hide(t2, w2, r2)

        # (a)(iii) △CDG: 60° at C, 20° at D.
        t3 = self.tint(C, D, G, color=AMBER, opacity=0.2)
        w3 = VGroup(self.wedge(C, D, G, AMBER, 8), self.wedge(D, C, G, AMBER, 12), self.wedge(G, C, D, PINK, 4))
        self.play(FadeIn(t3), FadeIn(w3), run_time=0.8)
        r3 = self.label("(iii) ∠CGD = 180° − 60° − 20° = 100°", (cx, cy), INK, 6)
        self.play(FadeIn(r3), run_time=0.6)
        self.flash(w3[2])
        self.hold(1.4)
        self.hide(t3, w3, r3, tag)

        # (b) Sort the three triangles by their angles.
        tag = self.tag("(b)", (398, 80))
        self.show(tag)
        for i, (pts, col, s) in enumerate([((A, B, D), BLUE, "(i) right-angled: △ABD"),
                                           ((C, E, F), GREEN, "(ii) equilateral: △CEF"),
                                           ((C, D, G), PURPLE, "(iii) obtuse-angled: △CDG")]):
            t = self.tint(*pts, color=col, opacity=0.3)
            cap = self.label(s, (cx, cy), col, 6, True)
            self.play(FadeIn(t), FadeIn(cap), run_time=0.6)
            self.hold(1.4)
            self.hide(t, cap)
        self.hold(1.0)


# ---------------------------------------------------------------- Q40

class Q40(Guide):
    """(a) △ABC has base angles 75°, so ∠CBE = 15° in right △BCE. (b) △BCD gives ∠BDC = 15°; 75° + 15° = 90°."""

    PAGE = 10
    REGION = (355.0, 320.0, 600.0, 457.8)

    def construct(self):
        B, C = (375.0, 399.0), (486.0, 399.0)
        A = self.polar(B, 30, C[0] - B[0])
        E = foot(B, A, C)
        D = meet(B, E, C, self.polar(C, 30, 10))
        fig = VGroup(self.path(B, A, C, closed=True), self.seg(B, D), self.seg(C, D))
        arcs = VGroup(self.arc(A, B, C, 7), self.arc(A, B, C, 8.6), self.arc(C, B, A, 7), self.arc(C, B, A, 8.6),
                      self.arc(C, A, D, 9.5), self.arc(C, A, D, 11.1), self.arc(B, C, A, 10), self.right_mark(E, B, C, 5))
        v30 = self.value("30°", (396.5, 369), size=8)
        arrow = self.pointer((398, 375), self.bis(B, C, A, 10.5))
        names = VGroup(self.name("A", (A[0] + 2, A[1] - 8)), self.name("B", (B[0] - 7, B[1] + 2)),
                       self.name("C", (C[0] + 2, C[1] + 9)), self.name("D", (D[0] + 8, D[1] - 2)),
                       self.name("E", (E[0] + 6, E[1] - 9)))
        self.add(fig, arcs, v30, arrow, names)
        self.hold(1.0)
        cx, y0 = 470, 420

        tag = self.tag("(a)", (368, 330))
        self.show(tag)
        t1 = self.tint(A, B, C, color=BLUE, opacity=0.16)
        wa, wc = self.wedge(A, B, C, BLUE, 8.6), self.wedge(C, B, A, BLUE, 8.6)
        self.play(FadeIn(t1), FadeIn(wa), FadeIn(wc), run_time=0.8)
        work = self.rows([("∠BCA + ∠BCA + 30° = 180°", INK), ("∠BAC = ∠BCA = 75°", BLUE)], cx, y0)
        a75 = self.value("75°", self.bis(A, B, C, 17), RED, 6, BOLD)
        c75 = self.value("75°", self.bis(C, B, A, 17), RED, 6, BOLD)
        self.play(FadeIn(a75), FadeIn(c75), run_time=0.6)
        self.hold(0.8)
        self.hide(t1, wa, wc, work)

        t2 = self.tint(B, C, E, color=GREEN, opacity=0.2)
        we = self.right_mark(E, B, C, 5, RED, 1.2)
        wc = self.wedge(C, B, A, GREEN, 8.6)
        wb = self.wedge(B, C, E, PINK, 30)
        self.play(FadeIn(t2), FadeIn(we), FadeIn(wc), run_time=0.8)
        self.play(FadeIn(wb), run_time=0.5)
        work = self.rows([("75° + 90° + ∠CBE = 180°", INK), ("∠CBD = 15°", RED)], cx, y0)
        b15 = self.value("15°", self.bis(B, C, E, 45), RED, 5.5, BOLD)
        self.play(FadeIn(b15), run_time=0.6)
        self.hold(1.0)
        self.hide(t2, we, wc, wb, work, tag)

        tag = self.tag("(b)", (368, 330))
        self.show(tag)
        # ∠ECD = ∠BCA = 75°, so ∠BCD = 150°.
        wcd = self.wedge(C, A, D, AMBER, 11.1)
        c2 = self.value("75°", self.bis(C, A, D, 19), RED, 6, BOLD)
        self.play(FadeIn(wcd), FadeIn(c2), run_time=0.7)
        self.hold(0.8)
        t3 = self.tint(B, C, D, color=PURPLE, opacity=0.16)
        wd = self.wedge(D, B, C, PINK, 30)
        self.play(FadeIn(t3), FadeIn(wd), run_time=0.8)
        work = self.rows([("∠BDC + (75° + 75°) + 15° = 180°", INK), ("∠EDC = 15°", RED)], cx, y0)
        d15 = self.value("15°", self.bis(D, B, C, 44), RED, 5.5, BOLD)
        self.play(FadeIn(d15), run_time=0.6)
        self.hold(0.8)
        self.hide(t3, wcd, wd, work)
        # ∠BAC + ∠EDC = 75° + 15°.
        wa = self.wedge(A, B, C, BLUE, 8.6)
        self.play(FadeIn(wa), FadeIn(wd), run_time=0.7)
        self.rows([("∠BAC + ∠EDC = 75° + 15° = 90°", INK), ("complementary: yes", RED)], cx, y0)
        self.hold(2.5)


# ---------------------------------------------------------------- Q41

class Q41(Guide):
    """The two 58° angles overlap in ∠CAD: 32° + 26° = 58°. Then △ABD gives 74° and △ACD gives 80°."""

    PAGE = 10
    REGION = (370.0, 570.0, 590.0, 693.75)

    def construct(self):
        B, E = (421.0, 652.0), (532.0, 652.0)
        A = self.polar(B, 48, (E[0] - B[0]) * math.cos(math.radians(48)))
        C = meet(A, self.polar(A, 260, 10), B, E)
        D = meet(A, self.polar(A, 286, 10), B, E)
        fig = VGroup(self.path(A, B, E, closed=True), self.seg(A, C), self.seg(A, D))
        arc = self.arc(B, A, E, 10)
        v48 = self.value("48°", (441, 646.5), size=8)
        names = VGroup(self.name("A", (A[0], A[1] - 8)), self.name("B", (B[0] - 6, B[1] + 6)),
                       self.name("C", (C[0], C[1] + 8)), self.name("D", (D[0], D[1] + 8)), self.name("E", (E[0] + 2, E[1] + 8)))
        self.add(fig, arc, v48, names)
        self.hold(1.0)
        cx, y0 = 480, 672

        right = self.right_mark(A, B, E, 5, RED, 1.2)
        self.play(Create(right), run_time=0.6)
        self.hold(0.6)
        wbad = self.wedge(A, B, D, BLUE, 14, opacity=0.3)
        wcae = self.wedge(A, C, E, PINK, 19, opacity=0.3)
        l1 = self.label("∠BAD = 58°", (410, 600), BLUE, 6, True)
        l2 = self.label("∠CAE = 58°", (550, 600), PINK, 6, True)
        self.play(FadeIn(wbad), FadeIn(l1), run_time=0.7)
        self.play(FadeIn(wcae), FadeIn(l2), run_time=0.7)
        self.hold(1.0)
        self.hide(wbad, wcae)
        # ∠BAC is what ∠CAE leaves of the right angle.
        wbac = self.wedge(A, B, C, GREEN, 22)
        self.play(FadeIn(wbac), run_time=0.6)
        work = self.rows([("∠BAC = 90° − 58° = 32°", GREEN)], cx, y0)
        v32 = self.value("32°", self.bis(A, B, C, 34), RED, 5.5, BOLD)
        self.play(FadeIn(v32), run_time=0.5)
        self.hold(0.6)
        wcad = self.wedge(A, C, D, AMBER, 22)
        self.play(FadeIn(wcad), run_time=0.6)
        self.hide(work)
        work = self.rows([("∠CAD = 58° − 32° = 26°", RED)], cx, y0)
        v26 = self.value("26°", self.bis(A, C, D, 36), RED, 5.5, BOLD)
        self.play(FadeIn(v26), run_time=0.5)
        self.hold(1.0)
        self.hide(wbac, wcad, work, l1, l2)

        t1 = self.tint(A, B, D, color=BLUE, opacity=0.16)
        w1 = VGroup(self.wedge(B, A, D, BLUE, 9), self.wedge(A, B, D, BLUE, 14), self.wedge(D, A, B, PINK, 8))
        self.play(FadeIn(t1), FadeIn(w1), run_time=0.8)
        work = self.rows([("∠ADB + 48° + 58° = 180°", INK), ("∠ADC = ∠ADB = 74°", BLUE)], cx, y0)
        v74 = self.value("74°", self.bis(D, A, C, 14), RED, 5.5, BOLD)
        self.play(FadeIn(v74), run_time=0.5)
        self.hold(0.8)
        self.hide(t1, w1, work)

        t2 = self.tint(A, C, D, color=GREEN, opacity=0.2)
        w2 = VGroup(self.wedge(D, A, C, GREEN, 8), self.wedge(A, C, D, GREEN, 22), self.wedge(C, A, D, PINK, 8))
        q = self.label("?", self.bis(C, A, D, 14), RED, 7, True)
        self.play(FadeOut(v74), FadeIn(t2), FadeIn(w2), FadeIn(q), run_time=0.8)
        self.blink(q)
        self.rows([("∠ACD + 74° + 26° = 180°", INK)], cx, y0)
        self.settle(q, "80°", self.bis(C, A, D, 14), 5.5)
        self.hold(2.5)
