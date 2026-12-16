"""White-background Manim solution guides for S1 JM09 (C): Q20, Q22, Q24 (Snooker).

Each scene uses the exact printed orientation, crisp white background, real
geometric motions (half-turn Z-transfers, moving snooker ball), clean right-hand
working card with zero overlap, and recorded slide `stops`.
"""

from manim import Create, DashedLine, Dot, FadeIn, FadeOut, MoveAlongPath, Polygon, VGroup

from guide import AMBER, BLUE, GREEN, INK, PINK, RED, Z_MARK, Z_TINT, meet, mid
from jm09b_guides import BoardFilm


class Q20(BoardFilm):
    """JM09 (C) Q20: Produce RQ to meet TS at A -> △ARS gives 68° -> alt. ∠s 68° = 68° -> PQ ∥ TS."""

    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q20: Produce RQ to A")

        # Exact vertical PQ (x=56) and TS (x=98) with sharp wedge R at (10, 86) for spacious △ARS!
        R = (10.0, 86.0)
        Q = meet(R, self.polar(R, 22, 120), (56.0, 0.0), (56.0, 108.0))
        A = meet(R, self.polar(R, 22, 140), (98.0, 0.0), (98.0, 108.0))
        S = meet(R, self.polar(R, 8, 140), (98.0, 0.0), (98.0, 108.0))
        P = (56.0, 16.0)
        T = (98.0, 16.0)

        fig = VGroup(
            self.seg(P, Q), self.seg(T, S), self.seg(R, Q), self.seg(R, S),
            self.name("P", (P[0], P[1] - 5.0), 7.2),
            self.name("T", (T[0], T[1] - 5.0), 7.2),
            self.name("Q", (Q[0] - 4.8, Q[1] - 3.6), 7.2),
            self.name("R", (R[0] - 4.5, R[1] + 2.5), 7.2),
            self.name("S", (S[0] + 4.8, S[1] + 2.5), 7.2),
        )
        w248 = self.wedge(Q, P, R, AMBER, r=7.0, inside=self.polar(Q, 320, 5), opacity=0.35)
        v248 = self.value("248°", (Q[0] + 15.5, Q[1] - 12.0), AMBER, 5.2, "BOLD")
        w14 = self.wedge(R, S, Q, PINK, r=16.0)
        v14 = self.value("14°", self.polar(R, 15, 24.5), PINK, 5.2, "BOLD")
        w98 = self.wedge(S, T, R, BLUE, r=6.8)
        v98 = self.value("98°", (S[0] - 12.5, S[1] - 4.2), BLUE, 5.0, "BOLD")

        # Slide 1: printed figure
        self.add(fig, w248, v248, w14, v14, w98, v98)
        self.mark_stop(0.4)

        # Slide 2: produce RQ to meet TS at A
        self.dash(Q, A, GREEN)
        lblA = self.name("A", (A[0] + 4.8, A[1] - 2.0), 7.2, GREEN)
        tri = self.tint(R, A, S, color=BLUE, opacity=0.14)
        self.play(FadeIn(lblA, tri), run_time=0.5)
        self.step_line("Produce RQ to meet TS at A", GREEN, size=5.0, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: ∠RAS in △ARS
        wA = self.wedge(A, R, S, GREEN, r=6.8)
        vA = self.value("68°", (A[0] - 9.2, A[1] + 9.2), GREEN, 5.0, "BOLD")
        self.play(FadeIn(wA, vA), run_time=0.55)
        self.step_line("In △ARS (∠ sum of △):", INK, size=5.0, bold=True, dy=5.8)
        self.step_line("∠RAS = 180°−14°−98° = 68°", GREEN, size=5.0, bold=True, dy=7.2)
        self.mark_stop()

        # Slide 4: ∠PQA on straight line RQA
        wQ = self.wedge(Q, A, P, GREEN, r=7.0)
        vQ = self.value("68°", (Q[0] + 6.5, Q[1] - 11.5), GREEN, 5.0, "BOLD")
        self.play(FadeOut(v248), FadeIn(wQ, vQ), run_time=0.55)
        self.step_line("On straight line RQA:", INK, size=5.0, bold=True, dy=5.8)
        self.step_line("∠PQA = 248° − 180° = 68°", GREEN, size=5.0, bold=True, dy=7.2)
        self.mark_stop()

        # Slide 5: half-turn Z proof -> PQ // TS!
        gZ = self.glow([(P, Q), (Q, A), (A, S)], GREEN)
        copyA = wA.copy()
        self.play(self.half_turn(copyA, mid(Q, A)), run_time=0.95)
        arrP = self.par_arrow(P, Q, t=0.45, color=GREEN)
        arrT = self.par_arrow(T, A, t=0.50, color=GREEN)
        self.play(FadeIn(arrP, arrT), run_time=0.45)
        self.step_line("∠RAS = ∠PQA = 68°", INK, size=5.1, dy=5.6)
        self.step_line("∴ PQ ∥ TS (alt. ∠s equal)", RED, size=5.3, bold=True)
        self.play(FadeOut(gZ), run_time=0.25)
        self.mark_stop(0.6)


class Q22(BoardFilm):
    """JM09 (C) Q22: Draw GC // DH // AB // EF; show ∠BCD = 60° + θ = ∠CDE -> BC // DE."""

    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q22: Twin Aux. Lines")

        B = (58.0, 16.0)
        A = (22.0, 16.0)
        C = self.polar(B, 300, 26)
        D = self.polar(C, 206, 40)
        E = self.polar(D, 300, 26)
        F = (E[0] + 34.0, E[1])
        G = (18.0, C[1])
        H = (100.0, D[1])

        fig = VGroup(
            self.seg(A, B), self.seg(B, C), self.seg(C, D), self.seg(D, E), self.seg(E, F),
            self.par_arrow(A, B, t=0.45, count=1),
            self.par_arrow(E, F, t=0.55, count=1),
            self.name("A", (A[0] - 4.5, A[1]), 7.2),
            self.name("B", (B[0] + 3.5, B[1] - 4.0), 7.2),
            self.name("C", (C[0] + 4.8, C[1]), 7.2),
            self.name("D", (D[0] - 4.8, D[1]), 7.2),
            self.name("E", (E[0] - 3.5, E[1] + 4.2), 7.2),
            self.name("F", (F[0] + 4.5, F[1]), 7.2),
        )
        wB = self.wedge(B, A, C, AMBER, r=7.0)
        vB = self.value("120°", self.polar(B, 240, 12.5), AMBER, 5.1, "BOLD")
        wE = self.wedge(E, F, D, AMBER, r=7.0)
        vE = self.value("120°", self.polar(E, 60, 12.5), AMBER, 5.1, "BOLD")

        # Slide 1: printed figure
        self.add(fig, wB, vB, wE, vE)
        self.mark_stop(0.4)

        # Slide 2: draw GC // DH // AB // EF
        self.dash(G, C, GREEN)
        self.dash(D, H, GREEN)
        arrG = self.par_arrow(G, C, t=0.42, color=GREEN)
        arrH = self.par_arrow(D, H, t=0.58, color=GREEN)
        lblG = self.name("G", (G[0] - 4.5, G[1]), 7.0, GREEN)
        lblH = self.name("H", (H[0] + 4.5, H[1]), 7.0, GREEN)
        self.play(FadeIn(arrG, arrH, lblG, lblH), run_time=0.45)
        self.step_line("Draw GC ∥ DH ∥ AB ∥ EF", GREEN, size=5.0, bold=True, dy=7.0)
        self.mark_stop()

        # Slide 3: C-angles give 60° at both C and D
        wC60 = self.wedge(C, B, G, AMBER, r=6.8)
        vC60 = self.value("60°", self.polar(C, 150, 12.2), AMBER, 4.9, "BOLD")
        wD60 = self.wedge(D, H, E, AMBER, r=6.8)
        vD60 = self.value("60°", self.polar(D, 330, 12.2), AMBER, 4.9, "BOLD")
        self.play(FadeIn(wC60, vC60, wD60, vD60), run_time=0.6)
        self.step_line("∠GCB = 180°−120° = 60°", AMBER, size=5.0, dy=5.8)
        self.step_line("∠EDH = 180°−120° = 60°", AMBER, size=5.0, dy=5.4)
        self.step_line("(int. ∠s, AB ∥ GC & DH ∥ EF)", sub=True)
        self.mark_stop()

        # Slide 4: half-turn alt. angles ∠GCD = ∠CDH -> BC // DE!
        wCth = self.wedge(C, G, D, BLUE, r=11.0)
        self.play(FadeIn(wCth), run_time=0.4)
        copyTh = wCth.copy()
        self.play(self.half_turn(copyTh, mid(C, D)), run_time=0.95)
        self.step_line("∠GCD = ∠CDH (alt. ∠s)", BLUE, size=5.0, bold=True, dy=6.2)
        self.step_line("⇒ ∠BCD = 60° + ∠CDH", INK, size=5.0, dy=5.8)
        self.step_line("        = ∠CDE", INK, size=5.0, dy=6.2)
        gZ = self.glow([(B, C), (C, D), (D, E)], GREEN)
        arrBC = self.par_arrow(B, C, t=0.5, count=2, color=GREEN)
        arrDE = self.par_arrow(D, E, t=0.5, count=2, color=GREEN)
        self.play(FadeIn(arrBC, arrDE), run_time=0.45)
        self.step_line("∴ BC ∥ DE (alt. ∠s equal)", RED, size=5.3, bold=True)
        self.play(FadeOut(gZ), run_time=0.25)
        self.mark_stop(0.6)


class Q24(BoardFilm):
    """JM09 (C) Q24 (Challenge): Snooker table PQRS — animate ball A -> M -> N -> D and prove AM // DN!"""

    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q24: Snooker Table")

        P, S = (12.0, 18.0), (102.0, 18.0)
        Q, R = (12.0, 86.0), (102.0, 86.0)
        felt = Polygon(
            self.P(*P), self.P(*S), self.P(*R), self.P(*Q),
            fill_color="#edf7f0", fill_opacity=1.0,
            stroke_color=INK, stroke_width=self.w(1.4),
        ).set_z_index(-2)
        corners = VGroup(
            self.right_mark(P, Q, S, 4.0),
            self.right_mark(S, P, R, 4.0),
            self.right_mark(Q, P, R, 4.0),
            self.right_mark(R, Q, S, 4.0),
        )
        # x = 36°, y = 54° exact reflection
        M = (58.0, 86.0)
        N = (102.0, 54.0)
        A = self.polar(M, 144, 46)
        D = self.polar(N, 144, 38)

        names = VGroup(
            self.name("P", (P[0] - 4.5, P[1] - 2.0), 7.0),
            self.name("S", (S[0] + 4.5, S[1] - 2.0), 7.0),
            self.name("Q", (Q[0] - 4.5, Q[1] + 2.5), 7.0),
            self.name("R", (R[0] + 4.5, R[1] + 2.5), 7.0),
            self.name("M", (M[0], M[1] + 5.5), 7.0),
            self.name("N", (N[0] + 5.2, N[1]), 7.0),
            self.name("A", (A[0] - 4.8, A[1] - 1.5), 7.0, RED),
            self.name("D", (D[0] - 4.8, D[1] - 1.5), 7.0, BLUE),
        )
        pAM = DashedLine(self.P(*A), self.P(*M), color=INK, stroke_width=self.w(1.2), dash_length=0.11)
        pMN = DashedLine(self.P(*M), self.P(*N), color=INK, stroke_width=self.w(1.2), dash_length=0.11)
        pND = DashedLine(self.P(*N), self.P(*D), color=INK, stroke_width=self.w(1.2), dash_length=0.11)
        ball = Dot(self.P(*A), radius=0.095, color=RED).set_z_index(Z_MARK + 1)

        # Slide 1: table + live bouncing snooker ball!
        self.add(felt, corners, names, ball)
        self.play(Create(pAM), ball.animate.move_to(self.P(*M)), run_time=0.65)
        self.play(Create(pMN), ball.animate.move_to(self.P(*N)), run_time=0.55)
        self.play(Create(pND), ball.animate.move_to(self.P(*D)), run_time=0.60)
        wM1 = self.wedge(M, A, Q, AMBER, r=7.5)
        wM2 = self.wedge(M, R, N, AMBER, r=7.5)
        wN1 = self.wedge(N, M, R, BLUE, r=7.2)
        wN2 = self.wedge(N, S, D, BLUE, r=7.2)
        vx1 = self.value("x", self.polar(M, 162, 12.2), AMBER, 5.2, "BOLD", it=("x",))
        vx2 = self.value("x", self.polar(M, 18, 12.2), AMBER, 5.2, "BOLD", it=("x",))
        vy1 = self.value("y", self.polar(N, 243, 12.0), BLUE, 5.2, "BOLD", it=("y",))
        vy2 = self.value("y", self.polar(N, 117, 12.0), BLUE, 5.2, "BOLD", it=("y",))
        self.play(FadeIn(wM1, wM2, wN1, wN2, vx1, vx2, vy1, vy2), run_time=0.5)
        self.mark_stop(0.4)

        # Slide 2: right triangle △MNR -> x + y = 90°
        tri = self.tint(M, N, R, color=AMBER, opacity=0.25)
        self.play(FadeIn(tri), run_time=0.45)
        self.step_line("In right △MNR (∠R = 90°):", INK, size=5.0, bold=True, dy=5.8)
        self.step_line("x + y + 90° = 180°", INK, size=5.0, dy=5.8)
        self.step_line("x + y = 90°", AMBER, size=5.4, bold=True, dy=7.2)
        self.mark_stop()

        # Slide 3: straight lines QR and RS
        wAMN = self.wedge(M, N, A, GREEN, r=9.5)
        wDNM = self.wedge(N, D, M, GREEN, r=9.5)
        self.play(FadeIn(wAMN, wDNM), run_time=0.55)
        self.step_line("On cushions QR & RS:", INK, size=5.0, bold=True, dy=5.8)
        self.step_line("∠AMN = 180° − 2x", GREEN, size=5.0, dy=5.8)
        self.step_line("∠DNM = 180° − 2y", GREEN, size=5.0, dy=7.2)
        self.mark_stop()

        # Slide 4: sum = 360° - 2(90°) = 180° -> AM // DN!
        gC = self.glow([(A, M), (M, N), (N, D)], GREEN)
        arr1 = self.par_arrow(A, M, t=0.52, color=GREEN)
        arr2 = self.par_arrow(D, N, t=0.48, color=GREEN)
        self.play(FadeIn(arr1, arr2), run_time=0.45)
        self.step_line("∠AMN + ∠DNM", INK, size=5.0, bold=True, dy=5.6)
        self.step_line("= 360° − 2(x + y)", INK, size=5.0, dy=5.6)
        self.step_line("= 360° − 2(90°) = 180°", GREEN, size=5.1, bold=True, dy=6.2)
        self.step_line("∴ AM ∥ DN (int. ∠s supp.)", RED, size=5.2, bold=True)
        self.play(FadeOut(gC), run_time=0.25)
        self.mark_stop(0.6)
