"""Solution guides for JM05 (A) Intro. to Geometry.

One scene per marked question: the green diamonds Q5, Q6, Q11, Q12, Q20, Q22,
Q23, Q24, Q28 and the blue Q30, Q31, Q32. Figure questions redraw the printed
figure in page points (vertices read off the page, then snapped so equal sides
and regular polygons are exact). Questions with no figure (Q5, Q6, Q11, Q22,
Q32) draw the angle or clock the working talks about. Sizes of angles are shown
as wedges that turn or slide into place; values settle in bold red.
"""

import math

import numpy as np
from manim import (
    BOLD, NORMAL, Circle, Create, FadeIn, FadeOut, LaggedStart, ValueTracker, VGroup, always_redraw, linear, smooth,
)

from guide import AMBER, BLUE, GREEN, INK, PINK, PURPLE, RED, Z_MARK, GuideScene, mid


def _deg(v, p):
    """Direction from v to p in the degrees polar() uses (counter-clockwise from east)."""
    return math.degrees(math.atan2(-(p[1] - v[1]), p[0] - v[0]))


def regular(n, a, b, sign=1):
    """The n vertices of the regular polygon on side ab, turning left of a→b on screen (sign=-1: right)."""
    pts = [a, b]
    ang = math.atan2(b[1] - a[1], b[0] - a[0])
    s = math.dist(a, b)
    for _ in range(n - 2):
        ang -= sign * 2 * math.pi / n
        x, y = pts[-1]
        pts.append((x + s * math.cos(ang), y + s * math.sin(ang)))
    return pts


class Guide(GuideScene):
    LINE = 1.1

    def label(self, s, p, color=INK, size=7, bold=False, it=()):
        # Arial has no △ or ∠; Segoe UI Symbol has both, in both weights.
        font = "Segoe UI Symbol" if any(ch in s for ch in "△∠") else "Arial"
        return self._txt(s, p, size, color, BOLD if bold else NORMAL, font=font, it=it)

    def show(self, *mobs, t=0.6):
        self.play(*[FadeIn(m) for m in mobs], run_time=t)

    def angle_at(self, v, start_deg, sweep_deg, color, r=12, opacity=0.35):
        return self.sector(v, math.radians(start_deg), math.radians(sweep_deg), color, r, opacity)

    def rays(self, v, degs, r):
        return VGroup(*[self.seg(v, self.polar(v, d, r)) for d in degs])


# ---------------------------------------------------------------- angles

class Q5(Guide):
    """Types of angle: one arm turns from 0° to 360° and the name changes as it goes."""

    PAGE = 3
    REGION = (0, 0, 192, 108)

    def construct(self):
        O = (70, 66)
        base = self.seg(O, self.polar(O, 0, 52))
        a = ValueTracker(0.001)
        arm = always_redraw(lambda: self.seg(O, self.polar(O, a.get_value(), 52)))
        wedge = always_redraw(lambda: self.angle_at(O, 0, a.get_value(), BLUE, 14, 0.3))
        self.add(base, arm)
        self.hold(0.8)
        self.add(wedge)
        name = None
        for deg, text, color in [
            (40, "Acute angle: less than 90°", GREEN), (90, "Right angle: 90°", BLUE),
            (135, "Obtuse angle: between 90° and 180°", AMBER), (180, "Straight angle: 180°", PURPLE),
            (260, "Reflex angle: between 180° and 360°", PINK), (360, "Round angle: 360°", RED),
        ]:
            self.play(a.animate.set_value(deg - 0.001 if deg == 360 else deg), run_time=1.2, rate_func=smooth)
            new = self.label(text, (96, 14), color, 7.5, True)
            self.play(FadeIn(new), *([FadeOut(name)] if name else []), run_time=0.5)
            name = new
            self.hold(1.2)
        self.hold(1.0)


class Q6(Guide):
    """Change each angle to degrees, then line them up from smallest to largest."""

    PAGE = 3
    REGION = (0, 0, 192, 108)

    def construct(self):
        items = [
            ("1 1/5 right angles", "1 1/5 × 90° = 108°", 108, BLUE),
            ("4/15 round angle", "4/15 × 360° = 96°", 96, GREEN),
            ("2/3 straight angle", "2/3 × 180° = 120°", 120, AMBER),
        ]
        xs = [32, 96, 160]
        cards = []
        for x, (head, work, deg, color) in zip(xs, items):
            O = (x - 8, 62)
            fig = VGroup(self.rays(O, [0, deg], 26), self.angle_at(O, 0, deg, color, 10, 0.4))
            title = self.label(head, (x, 24), INK, 6.5)
            cards.append((fig, title, work, deg, color, x))
            self.add(fig, title)
        self.hold(1.0)
        values = []
        for fig, title, work, deg, color, x in cards:
            v = self.label(work, (x, 84), RED, 6.5, True)
            self.play(FadeIn(v), self.pulse_anim(fig[1]), run_time=0.9)
            values.append(v)
            self.hold(0.6)
        self.hold(0.8)
        # Ascending: 96°, 108°, 120°.
        order = [1, 0, 2]
        moves = []
        for slot, i in enumerate(order):
            fig, title, _, _, _, x = cards[i]
            dx = (xs[slot] - x) * self.k
            for m in (fig, title, values[i]):
                moves.append(m.animate.shift(np.array([dx, 0, 0])))
        self.play(*moves, run_time=1.4)
        less = VGroup(self.label("<", (64, 62), RED, 10, True), self.label("<", (128, 62), RED, 10, True))
        self.play(FadeIn(less), run_time=0.6)
        self.hold(2.5)

    def pulse_anim(self, wedge):
        return wedge[0].animate.set_fill(opacity=0.7)


class Q11(Guide):
    """Each angle in degrees, drawn, then named."""

    PAGE = 4
    REGION = (0, 0, 192, 108)

    def construct(self):
        items = [
            ("2 right angles", "180°", "Straight angle", 180, PURPLE),
            ("5/3 right angles", "150°", "Obtuse angle", 150, AMBER),
            ("1/4 round angle", "90°", "Right angle", 90, BLUE),
            ("1 1/2 straight angles", "270°", "Reflex angle", 270, PINK),
        ]
        for i, (head, size, kind, deg, color) in enumerate(items):
            x = 24 + 48 * i
            O = (x, 56)
            title = self.label(head, (x, 18), INK, 5.6)
            arms = self.rays(O, [0, deg], 18)
            self.add(title, arms)
        self.hold(1.0)
        for i, (head, size, kind, deg, color) in enumerate(items):
            x = 24 + 48 * i
            O = (x, 56)
            w = self.angle_at(O, 0, deg, color, 8, 0.45)
            if deg == 90:
                w = VGroup(w, self.right_mark(O, self.polar(O, 0, 5), self.polar(O, 90, 5), 4, color))
            v = self.label(size, (x, 84), RED, 7, True)
            n = self.label(kind, (x, 96), color, 5.6, True)
            self.play(FadeIn(w), run_time=0.7)
            self.play(FadeIn(v), run_time=0.5)
            self.play(FadeIn(n), run_time=0.5)
            self.hold(0.8)
        self.hold(2.0)


class Q12(Guide):
    """(a) 42° and 48° fill a right angle. (b) ∠AOE and 48° fill a straight angle."""

    PAGE = 4
    REGION = (0, 0, 192, 108)

    def construct(self):
        O = (96, 50)
        d = {"A": 138, "B": 180, "E": 6, "D": -46, "C": -94}
        R = 44
        P = {k: self.polar(O, v, R) for k, v in d.items()}
        fig = VGroup(*[self.seg(O, p) for p in P.values()])
        names = VGroup(*[self.name(k, self.polar(O, v, R + 6), 8) for k, v in d.items()],
                       self.name("O", (O[0] + 2, O[1] - 7), 8))
        aob = self.angle_at(O, 138, 42, BLUE, 13, 0.4)
        cod = self.angle_at(O, -94, 48, GREEN, 13, 0.4)
        v42 = self.label("42°", self.polar(O, 159, 20), BLUE, 6.5)
        v48 = self.label("48°", self.polar(O, -70, 20), GREEN, 6.5)
        v52 = self.label("52°", self.polar(O, -20, 20), INK, 6.5)
        self.add(fig, names, v42, v48, v52)
        self.hold(1.0)
        tag = self.tag("(a)", (14, 10))
        self.show(tag, aob, cod)
        self.hold(0.6)
        # Turn ∠COD about O until it sits beside ∠AOB: together they make a right angle.
        c2 = cod.copy()
        self.play(self.turn(c2, O, 138 + 42 - (-94)), run_time=1.6)
        # c2 now covers 180°..228°; it meets AOB along OB. Show 42° + 48° = 90°.
        sum_ = self.label("42° + 48° = 90°", (150, 12), RED, 7, True)
        self.play(FadeIn(sum_), run_time=0.6)
        word = self.label("complementary", (150, 22), RED, 6.5, True)
        self.play(FadeIn(word), run_time=0.5)
        self.hold(1.8)
        self.play(FadeOut(VGroup(c2, sum_, word, aob, tag)), run_time=0.6)

        tag = self.tag("(b)", (14, 10))
        aoe = self.angle_at(O, 6, 132, AMBER, 17, 0.35)
        q = self.label("?", self.polar(O, 72, 24), RED, 9, True)
        self.show(tag, aoe, q)
        self.blink(q)
        # ∠COD turns until it sits on the other side of OA: the two fill a straight angle.
        c3 = cod.copy()
        self.play(self.turn(c3, O, 138 - (-94)), run_time=1.6)
        line = self.seg(self.polar(O, 6, R), self.polar(O, 186, R), RED, 0.8).set_z_index(Z_MARK)
        self.play(Create(line), run_time=0.6)
        eq = self.label("∠AOE + 48° = 180°", (150, 12), RED, 7, True)
        self.play(FadeIn(eq), run_time=0.6)
        self.hold(1.0)
        self.settle(q, "132°", self.polar(O, 72, 24), 8)
        self.hold(2.0)



class Q22(Guide):
    """6:30: the minute hand points at 6; the hour hand is halfway from 6 to 7."""

    PAGE = 8
    REGION = (0, 0, 192, 108)

    def clock(self, c, r):
        face = Circle(radius=r * self.k, color=INK, stroke_width=self.w(1.2)).move_to(self.P(*c))
        nums = VGroup(*[self.label(str(n), self.polar(c, 90 - 30 * n, r - 7), INK, 6) for n in range(1, 13)])
        ticks = VGroup(*[self.seg(self.polar(c, 90 - 30 * n, r - 2.5), self.polar(c, 90 - 30 * n, r), INK, 0.8) for n in range(12)])
        return VGroup(face, ticks, nums)

    def construct(self):
        c, r = (70, 54), 42
        self.add(self.clock(c, r))
        minute = self.seg(c, self.polar(c, -90, r - 10), INK, 1.6)
        hour_deg = 90 - 30 * 6.5
        hour = self.seg(c, self.polar(c, hour_deg, r - 18), INK, 2.4)
        self.add(minute, hour)
        self.hold(1.0)
        # 6 to 7 is one twelfth of a turn: 30°.
        w30 = self.angle_at(c, 90 - 30 * 7, 30, BLUE, r - 12, 0.2)
        t30 = self.label("360° × 1/12 = 30°", (150, 34), BLUE, 7, True)
        self.play(FadeIn(w30), FadeIn(t30), run_time=0.8)
        self.hold(1.4)
        # In 30 minutes the hour hand goes half of that.
        w15 = self.angle_at(c, hour_deg, -90 - hour_deg, RED, r - 20, 0.45)
        t15 = self.label("30° × 30/60 = 15°", (150, 54), RED, 7, True)
        self.play(FadeIn(w15), FadeIn(t15), run_time=0.8)
        self.hold(1.0)
        self.badge("15°", (150, 76), 10)
        self.hold(2.0)


# ---------------------------------------------------------------- triangles and polygons

class Q20(Guide):
    """Diagonals from A cut pentagon ABCDE into three triangles; two quadrilaterals use two of them."""

    PAGE = 7
    REGION = (340, 652, 580, 787)

    def construct(self):
        A, B, C, D, E = (458, 669), (402, 704), (437, 770), (510, 770), (521, 702)
        fig = self.path(A, B, C, D, E, closed=True)
        names = VGroup(self.name("A", (458, 660)), self.name("B", (392, 706)), self.name("C", (434, 780)),
                       self.name("D", (515, 780)), self.name("E", (528, 698)))
        self.add(fig, names)
        self.hold(1.0)
        tag = self.tag("(a)", (372, 664))
        self.show(tag)
        ac, ad = self.mark(A, C, RED, 1.4), self.mark(A, D, RED, 1.4)
        self.play(Create(ac), run_time=0.8)
        self.play(Create(ad), run_time=0.8)
        self.hold(1.0)
        self.play(FadeOut(tag), run_time=0.3)
        tag = self.tag("(b)", (372, 664))
        self.show(tag)
        tris = [(A, B, C, BLUE, "△ABC"), (A, C, D, GREEN, "△ACD"), (A, D, E, AMBER, "△ADE")]
        tints = []
        for i, (p, q, r, col, s) in enumerate(tris):
            t = self.tint(p, q, r, color=col, opacity=0.3)
            lab = self.label(s, (380, 735 + 11 * i), col, 7, True)
            self.play(FadeIn(t), FadeIn(lab), run_time=0.7)
            tints.append(VGroup(t, lab))
            self.hold(0.6)
        self.hold(1.0)
        self.play(FadeOut(VGroup(*tints, tag)), run_time=0.5)
        tag = self.tag("(c)", (372, 664))
        self.show(tag)
        for i, (pts, col, s) in enumerate([((A, B, C, D), PURPLE, "ABCD"), ((A, C, D, E), PINK, "ACDE")]):
            t = self.tint(*pts, color=col, opacity=0.3)
            lab = self.label(s, (380, 740 + 12 * i), col, 7, True)
            self.play(FadeIn(t), FadeIn(lab), run_time=0.7)
            self.hold(1.0)
            self.play(FadeOut(t), run_time=0.4)
        self.hold(1.5)


class Q23(Guide):
    """Square ABCD: right angles at A and D, then the acute and obtuse triangles."""

    PAGE = 8
    REGION = (372, 338, 600, 466.25)

    def construct(self):
        A, D, B, C = (444, 361), (528, 361), (444, 445), (528, 445)
        E = (496, 361)
        F = (E[0] + (C[0] - E[0]) * 0.27, E[1] + (C[1] - E[1]) * 0.27)
        fig = VGroup(self.path(A, D, C, B, closed=True), self.seg(B, E), self.seg(B, F), self.seg(E, C))
        names = VGroup(self.name("A", (438, 354)), self.name("E", (496, 353)), self.name("D", (534, 354)),
                       self.name("B", (438, 451)), self.name("C", (534, 451)), self.name("F", (512, 381)))
        self.add(fig, names)
        self.hold(1.0)
        rows = [
            ("(a) right-angled", [(A, B, E, BLUE, (A, B, E)), (D, E, C, GREEN, (D, E, C))], "△ABE, △CDE"),
            ("(b) acute-angled", [(B, C, E, AMBER, None), (B, C, F, PINK, None)], "△BCE, △BCF"),
            ("(c) obtuse-angled", [(B, E, F, PURPLE, None)], "△BEF"),
        ]
        for title, tris, ans in rows:
            cap = self.label(f"{title}: {ans}", (486, 459), RED, 6.5, True)
            for p, q, r, col, right in tris:
                t = self.tint(p, q, r, color=col, opacity=0.3)
                parts = [t]
                if right:
                    parts.append(self.right_mark(right[0], right[1], right[2], 5, RED, 1.0))
                g = VGroup(*parts)
                self.play(FadeIn(g), run_time=0.7)
                self.hold(0.9)
                self.play(FadeOut(g), run_time=0.4)
            self.play(FadeIn(cap), run_time=0.5)
            self.hold(1.4)
            self.play(FadeOut(cap), run_time=0.4)
        self.hold(0.5)


class Q24(Guide):
    """Rhombus ABCD with AB = AC: two equilateral triangles; CE = CF; the rest are scalene."""

    PAGE = 8
    REGION = (379, 506, 599, 629.75)

    def construct(self):
        A, C = (489.0, 522.0), (489.0, 606.0)
        h = 84 * math.sqrt(3) / 2
        B, D = (489.0 - h, 564.0), (489.0 + h, 564.0)
        F = (C[0] + (D[0] - C[0]) * 0.75, C[1] + (D[1] - C[1]) * 0.75)
        cf = math.dist(C, F)
        ax, ay = F[0] - A[0], F[1] - A[1]
        qa, qb, qc = ax * ax + ay * ay, 2 * (ax * (A[0] - C[0]) + ay * (A[1] - C[1])), (A[0] - C[0]) ** 2 + (A[1] - C[1]) ** 2 - cf * cf
        t = (-qb - math.sqrt(qb * qb - 4 * qa * qc)) / (2 * qa)
        E = (A[0] + ax * t, A[1] + ay * t)
        fig = VGroup(self.path(A, B, C, D, closed=True), self.seg(A, C), self.seg(A, F), self.seg(C, E))
        names = VGroup(self.name("A", (489, 514)), self.name("B", (407, 564)), self.name("C", (489, 614)),
                       self.name("D", (571, 564)), self.name("E", (E[0] - 7, E[1] - 3)), self.name("F", (F[0] + 6, F[1] + 5)))
        self.add(fig, names)
        self.hold(1.0)
        # AB = AC, and a rhombus has all sides equal: AB = BC = CA = CD = DA.
        sides = VGroup(*[self.mark(p, q, BLUE, 2.0) for p, q in [(A, B), (B, C), (C, D), (D, A), (A, C)]])
        self.play(LaggedStart(*[Create(s) for s in sides], lag_ratio=0.3), run_time=1.6)
        self.hold(0.6)
        rows = [
            ("(a) equilateral: △ABC, △ACD", [(A, B, C, BLUE), (A, C, D, BLUE)]),
            ("(b) isosceles: △ABC, △ACD, △CEF", [(A, B, C, GREEN), (A, C, D, GREEN), (C, E, F, GREEN)]),
            ("(c) scalene: △ACF, △ADF, △ACE", [(A, C, F, AMBER), (A, D, F, PINK), (A, C, E, PURPLE)]),
        ]
        for i, (cap_text, tris) in enumerate(rows):
            if i == 1:
                self.play(FadeOut(sides), run_time=0.3)
                ce = VGroup(self.mark(C, E, GREEN, 2.0), self.mark(C, F, GREEN, 2.0))
                self.play(Create(ce), run_time=0.8)
            if i == 2:
                self.play(FadeOut(ce), run_time=0.3)
            cap = self.label(cap_text, (489, 624), RED, 6.0, True)
            for p, q, r, col in tris:
                g = self.tint(p, q, r, color=col, opacity=0.32)
                self.play(FadeIn(g), run_time=0.6)
                self.hold(0.7)
                self.play(FadeOut(g), run_time=0.3)
            self.play(FadeIn(cap), run_time=0.4)
            self.hold(1.4)
            self.play(FadeOut(cap), run_time=0.3)
        self.hold(0.5)


class Q28(Guide):
    """The square's side is the pentagon's side CD: 64 ÷ 4 = 16, so the pentagon is 16 × 5."""

    PAGE = 9
    REGION = (418, 500, 606, 605.75)

    def construct(self):
        C, D = (489.0, 589.0), (536.0, 589.0)
        _, _, E, A, B = regular(5, C, D, sign=1)
        s = math.dist(C, D)
        G, F = (C[0], C[1] - s), (D[0], D[1] - s)
        pent = self.path(A, B, C, D, E, closed=True)
        sq = VGroup(self.seg(C, G), self.seg(G, F), self.seg(F, D))
        names = VGroup(self.name("A", (A[0], A[1] - 7)), self.name("B", (B[0] - 7, B[1])), self.name("C", (C[0], C[1] + 8)),
                       self.name("D", (D[0], D[1] + 8)), self.name("E", (E[0] + 7, E[1])),
                       self.name("G", (G[0] + 6, G[1] + 6)), self.name("F", (F[0] - 6, F[1] + 6)))
        self.add(pent, sq, names)
        self.hold(1.0)
        sqs = VGroup(*[self.mark(p, q, BLUE, 2.2) for p, q in [(C, D), (D, F), (F, G), (G, C)]])
        self.play(LaggedStart(*[Create(m) for m in sqs], lag_ratio=0.4), run_time=1.4)
        t1 = self.label("64 ÷ 4 = 16 cm", (450, 512), BLUE, 7, True)
        self.play(FadeIn(t1), run_time=0.5)
        cd = self.label("16", (mid(C, D)[0], C[1] - 6), RED, 7, True)
        self.play(FadeIn(cd), run_time=0.5)
        self.hold(1.2)
        self.play(FadeOut(sqs), run_time=0.4)
        # CD is also a side of the regular pentagon, so every side is 16 cm.
        ps = VGroup(*[self.mark(p, q, RED, 2.2) for p, q in [(C, D), (D, E), (E, A), (A, B), (B, C)]])
        self.play(LaggedStart(*[Create(m) for m in ps], lag_ratio=0.4), run_time=1.6)
        t2 = self.label("16 × 5 = 80 cm", (450, 524), RED, 7, True)
        self.play(FadeIn(t2), run_time=0.5)
        self.hold(2.5)


class Q30(Guide):
    """(a) SW is a side of both polygons: 120 ÷ 5 = 24, 24 × 6 = 144. (b) 120° + 108° = 228°."""

    PAGE = 10
    REGION = (394, 126, 606, 245.25)

    def construct(self):
        W, S = (507.0, 171.1), (488.0, 204.0)
        hexa = regular(6, S, W, sign=1)       # S, W, X, P, Q, R
        _, _, X, P, Q, R = hexa
        pent = regular(5, W, S, sign=1)       # W, S, T, U, V
        _, _, T, U, V = pent
        fig = VGroup(self.path(S, W, X, P, Q, R, closed=True), self.path(S, T, U, V, W))
        pts = {"P": P, "Q": Q, "R": R, "S": S, "W": W, "X": X, "T": T, "U": U, "V": V}
        cx, cy = np.mean([p[0] for p in pts.values()]), np.mean([p[1] for p in pts.values()])
        names = VGroup()
        for k, p in pts.items():
            hc = np.mean([q[0] for q in hexa]), np.mean([q[1] for q in hexa])
            pc = np.mean([q[0] for q in pent]), np.mean([q[1] for q in pent])
            c = hc if k in "PQRX" else pc if k in "TUV" else (cx, cy)
            dx, dy = p[0] - c[0], p[1] - c[1]
            n = math.hypot(dx, dy)
            names.add(self.name(k, (p[0] + dx / n * 7, p[1] + dy / n * 7), 7.5))
        self.add(fig, names)
        self.hold(1.0)
        tag = self.tag("(a)", (412, 136))
        self.show(tag)
        ps = VGroup(*[self.mark(a, b, PINK, 2.0) for a, b in [(S, T), (T, U), (U, V), (V, W), (W, S)]])
        self.play(LaggedStart(*[Create(m) for m in ps], lag_ratio=0.3), run_time=1.4)
        t1 = self.label("120 ÷ 5 = 24 cm", (436, 222), PINK, 6.5, True)
        self.play(FadeIn(t1), run_time=0.5)
        self.hold(0.8)
        self.play(FadeOut(ps), run_time=0.3)
        sw = self.mark(S, W, RED, 2.4)
        self.play(Create(sw), run_time=0.6)
        hs = VGroup(*[self.mark(a, b, BLUE, 2.0) for a, b in [(W, X), (X, P), (P, Q), (Q, R), (R, S)]])
        self.play(LaggedStart(*[Create(m) for m in hs], lag_ratio=0.3), run_time=1.4)
        t2 = self.label("24 × 6 = 144 cm", (436, 232), BLUE, 6.5, True)
        self.play(FadeIn(t2), run_time=0.5)
        self.hold(1.8)
        self.play(FadeOut(VGroup(sw, hs, t1, t2, tag)), run_time=0.5)

        tag = self.tag("(b)", (412, 136))
        self.show(tag)
        rsw = self.wedge(S, R, W, BLUE, 9, opacity=0.4)
        wst = self.wedge(S, W, T, PINK, 9, opacity=0.4)
        a1 = self.label("720° ÷ 6 = 120°", (436, 222), BLUE, 6.5, True)
        self.play(FadeIn(rsw), FadeIn(a1), run_time=0.7)
        self.hold(1.0)
        a2 = self.label("540° ÷ 5 = 108°", (436, 232), PINK, 6.5, True)
        self.play(FadeIn(wst), FadeIn(a2), run_time=0.7)
        self.hold(1.0)
        ans = self.label("reflex ∠RST = 120° + 108° = 228°", (554, 136), RED, 5.8, True)
        self.play(FadeIn(ans), self.flash_anim(rsw, wst), run_time=1.0)
        self.hold(2.5)

    def flash_anim(self, *ws):
        return LaggedStart(*[w[0].animate.set_fill(opacity=0.7) for w in ws], lag_ratio=0.3)


class Q31(Guide):
    """OA = OB = OC are radii and AO = AC: △AOC equilateral, △OBC isosceles, △ABC scalene; OA = 12 ÷ 3."""

    PAGE = 10
    REGION = (396, 322, 616, 445.75)

    def construct(self):
        O, r = (506.0, 376.0), 44.0
        A, B, C = self.polar(O, 240, r), self.polar(O, 60, r), self.polar(O, 300, r)
        circ = Circle(radius=r * self.k, color=INK, stroke_width=self.w(1.0)).move_to(self.P(*O))
        fig = VGroup(circ, self.seg(A, B), self.seg(A, C), self.seg(B, C), self.seg(O, C))
        corner = self.right_mark(C, A, B, 5)
        names = VGroup(self.name("O", (O[0] - 7, O[1] - 3)), self.name("A", (A[0] - 7, A[1] + 5)),
                       self.name("B", (B[0] + 6, B[1] - 6)), self.name("C", (C[0] + 7, C[1] + 5)))
        self.add(fig, corner, names)
        self.hold(1.0)
        tag = self.tag("(a)", (410, 332))
        self.show(tag)
        radii = VGroup(*[self.mark(O, p, BLUE, 2.0) for p in (A, B, C)])
        rt = self.label("OA = OB = OC (radii)", (506, 431), BLUE, 6, True)
        self.play(LaggedStart(*[Create(m) for m in radii], lag_ratio=0.3), FadeIn(rt), run_time=1.2)
        self.hold(1.0)
        ac = self.mark(A, C, BLUE, 2.0)
        self.play(Create(ac), run_time=0.6)
        self.hold(0.6)
        caps = [
            ((A, O, C), GREEN, "△AOC: equilateral"),
            ((O, B, C), AMBER, "△OBC: isosceles"),
            ((A, B, C), PINK, "△ABC: scalene"),
        ]
        for i, (tri, col, s) in enumerate(caps):
            t = self.tint(*tri, color=col, opacity=0.3)
            lab = self.label(s, (584, 344 + 10 * i), col, 6, True)
            self.play(FadeIn(t), FadeIn(lab), run_time=0.7)
            self.hold(1.0)
            self.play(FadeOut(t), run_time=0.4)
        self.play(FadeOut(VGroup(radii, ac, rt, tag)), run_time=0.4)
        tag = self.tag("(b)", (410, 332))
        self.show(tag)
        t = self.tint(A, O, C, color=GREEN, opacity=0.3)
        eq = VGroup(*[self.mark(p, q, GREEN, 2.0) for p, q in [(A, O), (O, C), (C, A)]])
        self.play(FadeIn(t), Create(eq), run_time=0.8)
        a = self.label("OA = 12 ÷ 3 = 4 cm", (506, 431), GREEN, 6, True)
        self.play(FadeIn(a), run_time=0.5)
        self.hold(0.8)
        ab = self.mark(A, B, RED, 2.4)
        b = self.label("diameter = 2 × 4 = 8 cm", (506, 441), RED, 6, True)
        self.play(Create(ab), FadeIn(b), run_time=0.8)
        self.hold(2.5)


class Q32(Guide):
    """Minute hand 6° a minute, hour hand 0.5°: from 30° apart the gap grows 5.5° a minute."""

    PAGE = 10
    REGION = (0, 0, 192, 108)

    def construct(self):
        c, r = (58, 56), 40
        face = Circle(radius=r * self.k, color=INK, stroke_width=self.w(1.2)).move_to(self.P(*c))
        nums = VGroup(*[self.label(str(n), self.polar(c, 90 - 30 * n, r - 7), INK, 5.6) for n in range(1, 13)])
        self.add(face, nums)
        x = ValueTracker(0)
        mdeg = lambda: 90 - 6 * x.get_value()
        hdeg = lambda: 90 - (330 + 0.5 * x.get_value())
        minute = always_redraw(lambda: self.seg(c, self.polar(c, mdeg(), r - 9), INK, 1.5))
        hour = always_redraw(lambda: self.seg(c, self.polar(c, hdeg(), r - 17), INK, 2.4))
        gap = always_redraw(lambda: self.angle_at(c, mdeg(), (hdeg() - mdeg()) % 360, BLUE, 12, 0.3))
        self.add(gap, minute, hour)
        self.hold(1.0)
        lines = [
            ("(a)(i) 360° ÷ 60 = 6°/min", INK),
            ("(a)(ii) 30° ÷ 60 = 0.5°/min", INK),
            ("11:00: hands 30° apart", BLUE),
            ("gap grows 6° − 0.5° = 5.5°/min", BLUE),
        ]
        for i, (s, col) in enumerate(lines):
            self.play(FadeIn(self.label(s, (142, 14 + 10 * i), col, 5.4, True)), run_time=0.5)
            self.hold(0.7)
        # First right angle: 30 + 5.5x = 90.
        self.play(x.animate.set_value(120 / 11), run_time=2.4, rate_func=linear)
        e1 = self.label("30 + 5.5x = 90  →  x = 120/11", (142, 64), RED, 5.6, True)
        self.play(FadeIn(e1), run_time=0.5)
        self.hold(1.6)
        # Second: the gap reaches 270° (a right angle the other way round).
        self.play(x.animate.set_value(480 / 11), run_time=3.2, rate_func=linear)
        e2 = self.label("30 + 5.5x = 270  →  x = 480/11", (142, 76), RED, 5.6, True)
        self.play(FadeIn(e2), run_time=0.5)
        self.hold(2.5)
