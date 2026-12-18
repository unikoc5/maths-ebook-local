"""White-background Manim solution guides for S1 JM01 (C) Directed Numbers: Q6, Q11, Q17."""

from manim import Create, DashedLine, Dot, FadeIn, Line, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK
from jm03a_guides import PctFilm


class Q6(PctFilm):
    """JM01 (C) Q6: North-South Food Shop Walk — Jason (-30m, 2x speed) arrives while Jenny (+50m) hits +35m."""

    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q6: Food Shop Walk")

        ax = 48.0
        Y = lambda m: 18.0 + ((55.0 - m) / 90.0) * 74.0
        road = Line(self.P(ax, 15.0), self.P(ax, 95.0), color=INK, stroke_width=self.w(1.6))
        tN = self.lbl("NORTH (+)", ax, 10.0, GREEN, 5.0)
        tS = self.lbl("SOUTH (−)", ax, 99.5, RED, 5.0)
        ticks = VGroup()
        for m in [50, 35, 0, -30]:
            ticks.add(Line(self.P(ax - 2.5, Y(m)), self.P(ax + 2.5, Y(m)), color=INK, stroke_width=self.w(1.1)))
            ticks.add(self.lbl(f"{'+' if m > 0 else ''}{m} m", ax - 13.5, Y(m), "#5b6474", 4.4, bold=(m in (0, 35))))
        shop = self.box(ax + 6.0, Y(0) - 5.5, 34.0, 11.0, "#fdebc8", AMBER, fop=0.95, sw=1.3)
        tShop = self.lbl("Shop (0)", ax + 23.0, Y(0), AMBER, 4.7)

        dJe = Dot(self.P(ax, Y(50)), radius=0.11, color=PINK).set_z_index(Z_MARK + 1)
        dJa = Dot(self.P(ax, Y(-30)), radius=0.11, color=BLUE).set_z_index(Z_MARK + 1)
        lJe = self.lbl("Jenny (+50)", ax + 23.0, Y(50), PINK, 4.8)
        lJa = self.lbl("Jason (−30)", ax + 23.0, Y(-30), BLUE, 4.8)

        # Slide 1: Starting positions
        self.add(road, tN, tS, ticks, shop, tShop, dJe, dJa, lJe, lJa)
        self.step_line("(a) North = (+):", INK, size=5.0, bold=True, dy=5.8)
        self.step_line("Jenny = +50 m", PINK, size=5.0, bold=True, dy=5.6)
        self.step_line("Jason = −30 m", BLUE, size=5.0, bold=True, dy=7.0)
        self.mark_stop(0.4)

        # Slide 2: Animate Jason walking 30 m North to 0 while Jenny walks 15 m South to +35 m!
        trJa = Line(self.P(ax, Y(-30)), self.P(ax, Y(0)), color=BLUE, stroke_width=self.w(3.0)).set_stroke(opacity=0.35)
        trJe = Line(self.P(ax, Y(50)), self.P(ax, Y(35)), color=PINK, stroke_width=self.w(3.0)).set_stroke(opacity=0.35)
        self.play(
            Create(trJa), Create(trJe),
            dJa.animate.move_to(self.P(ax, Y(0))),
            dJe.animate.move_to(self.P(ax, Y(35))),
            run_time=1.35,
        )
        lNow = self.lbl("Jenny: +35 m", ax + 24.0, Y(35), PINK, 4.8)
        self.play(FadeIn(lNow), run_time=0.4)
        self.step_line("(b)(i) Jason arrives first!", BLUE, size=5.1, bold=True, dy=6.2)
        self.step_line("(closer AND 2× faster)", INK, size=4.6, dy=6.8)
        self.mark_stop()

        # Slide 3: Jenny's location +50 - 15 = +35 m
        self.step_line("(b)(ii) Jason walks 30 m", INK, size=5.0, dy=5.6)
        self.step_line("⇒ Jenny walks 30÷2 = 15 m", PINK, size=4.9, dy=5.8)
        self.step_line("Jenny = +50 − 15 = +35 m", RED, size=5.2, bold=True)
        self.mark_stop(0.6)


class Q11(PctFilm):
    """JM01 (C) Q11: Patient fever zones (10:00 a.m. -> 2:00 p.m.) showing medicine was NOT effective."""

    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q11: Fever Zones")

        temps = [39.7, 39.4, 38.9, 38.2, 37.9, 37.7, 38.2, 38.9, 39.8]
        gx, gy, gw, gh = 18.0, 16.0, 86.0, 72.0
        X = lambda i: gx + (i / 8.0) * gw
        Y = lambda t: gy + ((40.2 - t) / 4.2) * gh

        zRed = self.box(gx, Y(40.2), gw, Y(38.35) - Y(40.2), "#fdeae8", "#fdeae8", fop=1.0, sw=0.1, z=-2)
        zAmb = self.box(gx, Y(38.35), gw, Y(37.25) - Y(38.35), "#fff4d9", "#fff4d9", fop=1.0, sw=0.1, z=-2)
        zGrn = self.box(gx, Y(37.25), gw, Y(36.0) - Y(37.25), "#e6f6ec", "#e6f6ec", fop=1.0, sw=0.1, z=-2)
        tz1 = self.lbl("Common fever", gx + 20.0, Y(39.95), RED, 3.8)
        tz2 = self.lbl("Low-grade", gx + 17.0, Y(37.55), AMBER, 3.8)
        tz3 = self.lbl("Normal (36–37.2)", gx + 24.0, Y(36.55), GREEN, 3.8)

        axes = VGroup(
            Line(self.P(gx, gy), self.P(gx, gy + gh), color=INK, stroke_width=self.w(1.2)),
            Line(self.P(gx, gy + gh), self.P(gx + gw, gy + gh), color=INK, stroke_width=self.w(1.2)),
        )
        ticks = VGroup()
        for tv in [36, 37, 38, 39, 40]:
            ticks.add(self.lbl(f"{tv}°", gx - 6.0, Y(tv), "#5b6474", 4.1, bold=False))
        for i, lb in [(0, "10:00"), (3, "11:30"), (5, "12:30"), (8, "2:00")]:
            ticks.add(self.lbl(lb, X(i), gy + gh + 5.2, "#5b6474", 4.0, bold=False))

        # Slide 1: Start 10:00 = 39.7°C
        d0 = Dot(self.P(X(0), Y(39.7)), radius=0.085, color=RED).set_z_index(Z_MARK)
        self.add(zRed, zAmb, zGrn, tz1, tz2, tz3, axes, ticks, d0)
        self.step_line("10:00 a.m. = 39.7°C", RED, size=5.0, bold=True, dy=6.8)
        self.mark_stop(0.4)

        # Slide 2: Drop to 11:30 (38.2°C — Low-grade fever zone!)
        s1 = VGroup(*[Line(self.P(X(i), Y(temps[i])), self.P(X(i + 1), Y(temps[i + 1])), color=INK, stroke_width=self.w(1.7)) for i in range(3)])
        d3 = Dot(self.P(X(3), Y(38.2)), radius=0.095, color=AMBER).set_z_index(Z_MARK + 1)
        v3 = self.lbl("11:30: 38.2°", X(3) - 10.0, Y(38.2) + 5.0, AMBER, 4.3)
        self.play(Create(s1), run_time=0.85)
        self.play(FadeIn(d3, v3), run_time=0.45)
        self.step_line("(a) Enters low-grade zone:", AMBER, size=4.9, bold=True, dy=5.6)
        self.step_line("11:30 a.m. (38.2°C)", AMBER, size=5.1, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: Lowest at 12:30 (37.7°C) then rebound to 2:00 (39.8°C)
        s2 = VGroup(*[Line(self.P(X(i), Y(temps[i])), self.P(X(i + 1), Y(temps[i + 1])), color=INK, stroke_width=self.w(1.7)) for i in range(3, 8)])
        d5 = Dot(self.P(X(5), Y(37.7)), radius=0.095, color=BLUE).set_z_index(Z_MARK + 1)
        v5 = self.lbl("Low 37.7°", X(5) + 4.0, Y(37.7) + 5.2, BLUE, 4.4)
        d8 = Dot(self.P(X(8), Y(39.8)), radius=0.095, color=RED).set_z_index(Z_MARK + 1)
        v8 = self.lbl("High 39.8°", X(8) - 18.5, Y(39.8) + 2.0, RED, 4.5)
        self.play(Create(s2), run_time=1.0)
        self.play(FadeIn(d5, v5, d8, v8), run_time=0.45)
        self.step_line("(b) Low = 37.7°C, High = 39.8°C", BLUE, size=4.7, bold=True, dy=6.8)
        self.mark_stop()

        # Slide 4: Not effective!
        self.step_line("(c) Never reached Normal", RED, size=4.8, dy=5.4)
        self.step_line("and rose to 39.8°C > 39.7°C", RED, size=4.8, dy=5.8)
        self.step_line("∴ Medicine NOT effective!", RED, size=5.2, bold=True)
        self.mark_stop(0.6)


class Q17(PctFilm):
    """JM01 (C) Q17: Jack (+300 -> -200 -> +700, 1.4 m/s) vs Tommy (-500 -> +700, 0.8 m/s)."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q17: Cinema Race")

        X = lambda m: 12.0 + ((m + 500.0) / 1200.0) * 90.0
        yA = 56.0
        road = Line(self.P(8, yA), self.P(106, yA), color=INK, stroke_width=self.w(1.5))
        head = self.lbl("WEST (−)  ←  School (0)  →  EAST (+)", 57.0, 12.0, INK, 4.9)
        marks = VGroup()
        for m, nm, dy in [(-500, "T −500", 8.0), (-200, "Lib −200", 8.0), (0, "0", -7.5), (300, "J +300", 8.0), (700, "Cin +700", -7.5)]:
            marks.add(Line(self.P(X(m), yA - 2.5), self.P(X(m), yA + 2.5), color=INK, stroke_width=self.w(1.1)))
            marks.add(self.lbl(nm, X(m), yA + dy, "#5b6474", 4.0, bold=(m in (-200, 700))))

        yJ, yT = 32.0, 80.0
        dJ = Dot(self.P(X(300), yJ), radius=0.11, color=BLUE).set_z_index(Z_MARK + 1)
        dT = Dot(self.P(X(-500), yT), radius=0.11, color=PINK).set_z_index(Z_MARK + 1)
        lJ = self.lbl("Jack (1.4 m/s)", 34.0, 22.0, BLUE, 4.6)
        lT = self.lbl("Tommy (0.8 m/s)", 34.0, 91.5, PINK, 4.6)

        # Slide 1: Map setup
        self.add(head, road, marks, dJ, dT, lJ, lT)
        self.step_line("(a) Total distances:", INK, size=5.0, bold=True, dy=5.8)
        self.step_line("Jack: 500 + 900 = 1400 m", BLUE, size=4.9, bold=True, dy=5.6)
        self.step_line("Tommy: 700−(−500) = 1200 m", PINK, size=4.8, bold=True, dy=7.0)
        self.mark_stop(0.4)

        # Slide 2: Animate 0 -> 1000 s (Jack: +300 -> -200 -> +700; Tommy: -500 -> +300!)
        pJ1 = Line(self.P(X(300), yJ - 2), self.P(X(-200), yJ - 2), color=BLUE, stroke_width=self.w(1.6))
        pJ2 = Line(self.P(X(-200), yJ + 2), self.P(X(700), yJ + 2), color=BLUE, stroke_width=self.w(1.6))
        pT1 = Line(self.P(X(-500), yT), self.P(X(300), yT), color=PINK, stroke_width=self.w(2.0))
        # First 357 s: Jack hits Library (-200), Tommy reaches -214
        self.play(
            Create(pJ1), dJ.animate.move_to(self.P(X(-200), yJ)),
            dT.animate.move_to(self.P(X(-214), yT)),
            run_time=0.75,
        )
        # Next 643 s: Jack reaches Cinema (+700 at 1000 s!), Tommy reaches +300!
        self.play(
            Create(pJ2), dJ.animate.move_to(self.P(X(700), yJ)),
            Create(pT1), dT.animate.move_to(self.P(X(300), yT)),
            run_time=1.05,
        )
        self.step_line("(b)(i) Arrival times:", INK, size=5.0, bold=True, dy=5.6)
        self.step_line("Jack = 1400÷1.4 = 1000 s", BLUE, size=4.9, bold=True, dy=5.6)
        self.step_line("Tommy = 1200÷0.8 = 1500 s", PINK, size=4.8, dy=5.8)
        self.step_line("∴ Jack arrives first!", GREEN, size=5.1, bold=True, dy=6.8)
        self.mark_stop()

        # Slide 3: Highlight Tommy's remaining 400 m gap!
        gap = DashedLine(self.P(X(300), yT), self.P(X(700), yT), color=RED, stroke_width=self.w(1.9), dash_length=0.11)
        vGap = self.lbl("400 m left!", (X(300) + X(700)) / 2, yT - 5.5, RED, 4.9)
        self.play(Create(gap), FadeIn(vGap), run_time=0.6)
        self.step_line("(b)(ii) Gap at t = 1000 s:", INK, size=4.9, bold=True, dy=5.6)
        self.step_line("0.8 × (1500−1000) = 400 m", RED, size=5.1, bold=True)
        self.mark_stop(0.6)
