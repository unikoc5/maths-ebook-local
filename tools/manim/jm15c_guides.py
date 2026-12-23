"""White-background Manim solution guides for S2 JM15 (C) Proofs Related to Congruent 2D-Figures.

Upgraded edition with exact Euclidean coordinates, explicit angle arcs,
parallel chevrons, tick marks, and real quadrilateral diagrams in Q21.

Scenes:
  - Q5:  Exact 30°-60°-90° exterior angle 60° + 30° = 90° -> RHS -> AE = CE
  - Q6:  Parallel-line Z-angle (AB // CD) with chevrons -> ∠ABC = 90° -> RHS
  - Q17: Two-stage kite proof with arcs/ticks: big △s (ASA) -> small △s (SAS) -> ⊥
  - Q21: Real quadrilaterals ABCD & EFGH highlighting 10 cm side neighbour mismatch
"""

import numpy as np
from manim import (
    Create,
    FadeIn,
    Flash,
    Indicate,
    Line,
    Polygon,
    RightAngle,
    VGroup,
)

from anim_fx import AMBER, CORAL, TEAL, VIOLET
from guide import BLUE, GREEN, INK
from jm10c_guides import Jm10cFilm
from jm15a_guides import _ang_arc, _poly, _tick_mark


def _arc_label(scene, v, mid_ang, r_pt, tex_s, color, size=3.0):
    vp = scene.P(*v)
    return scene.tex(tex_s, color, size=size).move_to(
        vp + r_pt * scene.k * np.array([np.cos(mid_ang), np.sin(mid_ang), 0])
    )


def _chevron(scene, cx, cy, color=CORAL, dir=1):
    s = 2.1
    return VGroup(
        Line(scene.P(cx - s * dir, cy - s), scene.P(cx, cy), color=color, stroke_width=2.3),
        Line(scene.P(cx - s * dir, cy + s), scene.P(cx, cy), color=color, stroke_width=2.3),
        Line(scene.P(cx + 0.6 * s * dir, cy - s), scene.P(cx + 1.6 * s * dir, cy), color=color, stroke_width=2.3),
        Line(scene.P(cx + 0.6 * s * dir, cy + s), scene.P(cx + 1.6 * s * dir, cy), color=color, stroke_width=2.3),
    ).set_z_index(5)


class Q5(Jm10cFilm):
    PAGE = 2

    def construct(self):
        super().construct()
        self.title_card("Q5: Ext. Angle to RHS")

        # Exact 30°-60°-90° Euclidean coordinates: A-D-C collinear, DE ⊥ AC, AB = AD, AE = EC
        s = 44.0
        s3 = np.sqrt(3)
        B = (16.0, 76.0)
        A = (16.0, 76.0 - s)
        C = (16.0 + s * s3, 76.0)
        E = (16.0 + s / s3, 76.0)
        D = (16.0 + (s / 2) * s3, 76.0 - s / 2)

        t1 = _poly(self, [A, B, E], BLUE, BLUE, 0.13, 2.2)
        t2 = _poly(self, [A, D, E], TEAL, TEAL, 0.13, 2.2)
        dc = Line(self.P(*D), self.P(*C), color=INK, stroke_width=2.2)
        ec = Line(self.P(*E), self.P(*C), color=INK, stroke_width=2.2)
        ra_b = RightAngle(Line(self.P(*B), self.P(*A)), Line(self.P(*B), self.P(*E)), length=0.25, color=INK)
        a60, m60 = _ang_arc(self, E, D, C, radius_pt=9.5, color=CORAL, sw=2.3, fill_op=0.22)
        a30, m30 = _ang_arc(self, C, E, D, radius_pt=12.5, color=CORAL, sw=2.3, fill_op=0.22)
        lbls = VGroup(
            _arc_label(self, E, m60, 15.5, r"60^\circ", CORAL, 2.9),
            _arc_label(self, C, m30, 19.0, r"30^\circ", CORAL, 2.9),
            self.tex_at(r"A", A[0] - 4.2, A[1] - 2.5, INK, 3.9),
            self.tex_at(r"B", B[0] - 4.2, B[1] + 2.5, INK, 3.9),
            self.tex_at(r"E", E[0], E[1] + 5.2, INK, 3.9),
            self.tex_at(r"D", D[0] + 4.2, D[1] - 3.8, INK, 3.9),
            self.tex_at(r"C", C[0] + 4.5, C[1] + 2.5, INK, 3.9),
            _tick_mark(self, A, B, 1, BLUE, 2.5),
            _tick_mark(self, A, D, 1, BLUE, 2.5),
        )
        self.play(FadeIn(t1, t2, dc, ec, ra_b, a60, a30, lbls), run_time=0.5)

        self.step_line("(a) 1. Right angle (R):", CORAL, size=3.4, bold=True, dy=4.2)
        self.tex_line(r"\angle ADE = 60^\circ + 30^\circ = 90^\circ", CORAL, size=3.2, gap=1.4)
        self.tex_line(r"\quad (\text{ext. }\angle\text{ of }\triangle)", CORAL, size=2.8, gap=1.6)
        ra_d = RightAngle(Line(self.P(*D), self.P(*A)), Line(self.P(*D), self.P(*E)), length=0.23, color=GREEN).set_z_index(4)
        self.play(FadeIn(ra_d), run_time=0.45)
        self.tex_line(r"\textbf{R:}\; \angle ABE = \angle ADE = 90^\circ", GREEN, size=3.2, gap=1.9)
        self.mark_stop(0.45)

        self.step_line("2. Hyp. (H) & Side (S):", AMBER, size=3.4, bold=True, dy=4.2)
        ae_h = Line(self.P(*A), self.P(*E), color=AMBER, stroke_width=4.6).set_z_index(4)
        ab_s = Line(self.P(*A), self.P(*B), color=BLUE, stroke_width=4.4).set_z_index(4)
        ad_s = Line(self.P(*A), self.P(*D), color=BLUE, stroke_width=4.4).set_z_index(4)
        self.play(Create(ae_h), run_time=0.45)
        self.tex_line(r"\textbf{H:}\; AE = AE \text{ (common side)}", AMBER, size=3.1, gap=1.8)
        self.play(Create(ab_s), Create(ad_s), run_time=0.45)
        self.tex_line(r"\textbf{S:}\; AB = AD \text{ (given)}", BLUE, size=3.2, gap=1.8)
        self.tex_line(r"\therefore\; \triangle ABE \cong \triangle ADE\;(\text{RHS})", GREEN, size=3.15, gap=2.0)
        self.mark_stop(0.45)

        self.step_line("(b) Isosceles check:", BLUE, size=3.4, bold=True, dy=4.2)
        a_dae, m_dae = _ang_arc(self, A, E, D, radius_pt=12.5, color=VIOLET, sw=2.3, fill_op=0.25)
        l_dae = _arc_label(self, A, m_dae, 18.8, r"30^\circ", VIOLET, 2.9)
        self.play(FadeIn(a_dae, l_dae), run_time=0.4)
        self.tex_line(r"\angle DAE = \angle ACE = 30^\circ", VIOLET, size=3.2, gap=1.9)
        self.mark_stop(0.45)

        ae_l = Line(self.P(*A), self.P(*E), color=GREEN, stroke_width=4.4).set_z_index(5)
        ce_l = Line(self.P(*C), self.P(*E), color=GREEN, stroke_width=4.4).set_z_index(5)
        t_ae = _tick_mark(self, A, E, 2, GREEN, 2.6)
        t_ce = _tick_mark(self, C, E, 2, GREEN, 2.6)
        self.play(Create(ae_l), Create(ce_l), FadeIn(t_ae, t_ce), Flash(self.P(*E), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; AE = CE \text{ (sides opp. equal }\angle\text{s)}", GREEN, size=2.75, gap=2.0)
        self.hold(0.65)


class Q6(Jm10cFilm):
    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q6: Parallel Z-Angle")

        A, B, C, D = (24, 78), (58, 78), (58, 26), (92, 26)
        t1 = _poly(self, [A, B, C], BLUE, BLUE, 0.13, 2.2)
        t2 = _poly(self, [D, C, B], TEAL, TEAL, 0.13, 2.2)
        ra_c = RightAngle(Line(self.P(*C), self.P(*D)), Line(self.P(*C), self.P(*B)), length=0.26, color=INK)
        ch1 = _chevron(self, 40, 78, INK, 1)
        ch2 = _chevron(self, 74, 26, INK, 1)
        tk1 = _tick_mark(self, A, C, 1, BLUE, 2.6)
        tk2 = _tick_mark(self, D, B, 1, TEAL, 2.6)
        lbls = VGroup(
            self.tex_at(r"A", 18, 79, INK, 4.0), self.tex_at(r"B", 58, 84.5, INK, 4.0),
            self.tex_at(r"C", 58, 19.5, INK, 4.0), self.tex_at(r"D", 97, 25, INK, 4.0),
        )
        self.play(FadeIn(t1, t2, ra_c, ch1, ch2, tk1, tk2, lbls), run_time=0.5)

        self.step_line("1. Right angle (R):", CORAL, size=3.6, bold=True, dy=4.5)
        z_line = VGroup(
            Line(self.P(*A), self.P(*B), color=CORAL, stroke_width=4.4),
            Line(self.P(*B), self.P(*C), color=CORAL, stroke_width=4.4),
            Line(self.P(*C), self.P(*D), color=CORAL, stroke_width=4.4),
        ).set_z_index(4)
        ra_b = RightAngle(Line(self.P(*B), self.P(*A)), Line(self.P(*B), self.P(*C)), length=0.26, color=CORAL).set_z_index(5)
        self.play(Create(z_line), FadeIn(ra_b), run_time=0.6)
        self.tex_line(r"\textbf{R:}\; \angle ABC = \angle DCB = 90^\circ", CORAL, size=3.2, gap=1.4)
        self.tex_line(r"\quad (\text{alt. }\angle\text{s, } AB // CD)", CORAL, size=2.9, gap=1.9)
        self.mark_stop(0.45)

        self.step_line("2. Hypotenuses (H):", BLUE, size=3.6, bold=True, dy=4.5)
        ac_h = Line(self.P(*A), self.P(*C), color=BLUE, stroke_width=4.6).set_z_index(5)
        db_h = Line(self.P(*D), self.P(*B), color=BLUE, stroke_width=4.6).set_z_index(5)
        self.play(Create(ac_h), Create(db_h), run_time=0.55)
        self.tex_line(r"\textbf{H:}\; AC = DB \text{ (given)}", BLUE, size=3.3, gap=2.0)
        self.mark_stop(0.45)

        self.step_line("3. Common side (S):", TEAL, size=3.6, bold=True, dy=4.5)
        bc_s = Line(self.P(*B), self.P(*C), color=TEAL, stroke_width=4.8).set_z_index(5)
        self.play(Create(bc_s), run_time=0.5)
        self.tex_line(r"\textbf{S:}\; BC = CB \text{ (common side)}", TEAL, size=3.3, gap=2.0)
        self.mark_stop(0.45)

        self.play(Flash(self.P(58, 52), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; \triangle ABC \cong \triangle DCB\;(\text{RHS})", GREEN, size=3.25, gap=2.2)
        self.hold(0.65)


class Q17(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q17: Kite Diagonals")

        A, B, C, D, K = (58, 18), (28, 52), (58, 86), (88, 52), (58, 52)
        t_l = _poly(self, [A, B, C], BLUE, BLUE, 0.13, 2.2)
        t_r = _poly(self, [A, D, C], TEAL, TEAL, 0.13, 2.2)
        bd = Line(self.P(*B), self.P(*D), color=INK, stroke_width=2.1)
        arcs_a = VGroup(
            _ang_arc(self, A, B, C, 11.0, BLUE, 0.22, 2.2)[0],
            _ang_arc(self, A, C, D, 11.0, BLUE, 0.22, 2.2)[0],
        )
        arcs_c = VGroup(
            _ang_arc(self, C, B, A, 11.0, TEAL, 0.22, 2.2)[0],
            _ang_arc(self, C, A, D, 11.0, TEAL, 0.22, 2.2)[0],
        )
        lbls = VGroup(
            self.tex_at(r"A", 58, 12, INK, 4.0), self.tex_at(r"C", 58, 92, INK, 4.0),
            self.tex_at(r"B", 22, 52, INK, 4.0), self.tex_at(r"D", 94, 52, INK, 4.0),
            self.tex_at(r"K", 63.5, 57.5, INK, 3.6),
        )
        self.play(FadeIn(t_l, t_r, bd, arcs_a, arcs_c, lbls), run_time=0.5)

        self.step_line("(a) Big triangles:", BLUE, size=3.7, bold=True, dy=4.8)
        tk_ab = _tick_mark(self, A, B, 2, CORAL, 2.5)
        tk_ad = _tick_mark(self, A, D, 2, CORAL, 2.5)
        self.play(Indicate(t_l, color=BLUE), Indicate(t_r, color=TEAL), FadeIn(tk_ab, tk_ad), run_time=0.55)
        self.tex_line(r"\triangle ABC \cong \triangle ADC\;(\text{ASA})", BLUE, size=3.4, gap=2.3)
        self.tex_line(r"\implies AB = AD", CORAL, size=3.7, gap=2.5)
        self.mark_stop(0.4)

        self.step_line("(b) Top small triangles:", VIOLET, size=3.7, bold=True, dy=4.8)
        s_l = _poly(self, [A, B, K], VIOLET, VIOLET, 0.24, 2.5, z=3)
        s_r = _poly(self, [A, D, K], AMBER, AMBER, 0.24, 2.5, z=3)
        self.play(FadeIn(s_l, s_r), run_time=0.5)
        self.tex_line(r"\triangle ABK \cong \triangle ADK\;(\text{SAS})", VIOLET, size=3.3, gap=2.3)
        self.mark_stop(0.4)
        self.tex_line(r"2\angle AKB = 180^\circ \implies 90^\circ", GREEN, size=3.3, gap=2.3)
        ra = RightAngle(Line(self.P(*K), self.P(*A)), Line(self.P(*K), self.P(*D)), length=0.28, color=GREEN).set_z_index(5)
        self.play(FadeIn(ra), Flash(self.P(*K), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; AC \perp BD", GREEN, size=4.0, gap=2.5)
        self.hold(0.65)


class Q21(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q21: Order Mismatch")

        # Real quadrilaterals ABCD & EFGH matching p08.jpg
        A, B, C, D = (20, 42), (48, 32), (46, 70), (16, 70)
        E, F, G, H = (70, 36), (100, 36), (92, 70), (66, 70)
        q1 = _poly(self, [A, B, C, D], "#f8fafc", INK, 1.0, 2.1)
        q2 = _poly(self, [E, F, G, H], "#f8fafc", INK, 1.0, 2.1)
        lbls = VGroup(
            self.tex_at(r"A", 16, 40, INK, 3.6), self.tex_at(r"B", 52, 29, INK, 3.6),
            self.tex_at(r"C", 50, 72, INK, 3.6), self.tex_at(r"D", 12, 72, INK, 3.6),
            self.tex_at(r"E", 66, 33, INK, 3.6), self.tex_at(r"F", 104, 34, INK, 3.6),
            self.tex_at(r"G", 96, 72, INK, 3.6), self.tex_at(r"H", 62, 72, INK, 3.6),
            self.tex_at(r"10", 33, 31, BLUE, 3.3), self.tex_at(r"14", 53, 51, TEAL, 3.3),
            self.tex_at(r"11", 31, 76, INK, 3.3), self.tex_at(r"9", 12, 56, GREEN, 3.3),
            self.tex_at(r"14", 85, 30, TEAL, 3.3), self.tex_at(r"10", 103, 54, BLUE, 3.3),
            self.tex_at(r"11", 79, 76, CORAL, 3.3), self.tex_at(r"9", 62, 53, INK, 3.3),
        )
        self.play(FadeIn(q1, q2, lbls), run_time=0.5)

        self.step_line("Unique 10 cm sides:", BLUE, size=3.7, bold=True, dy=4.8)
        ab_l = Line(self.P(*A), self.P(*B), color=BLUE, stroke_width=4.8).set_z_index(4)
        fg_l = Line(self.P(*F), self.P(*G), color=BLUE, stroke_width=4.8).set_z_index(4)
        self.play(Create(ab_l), Create(fg_l), run_time=0.5)
        self.tex_line(r"AB = FG = 10\text{ cm}", BLUE, size=3.5, gap=2.4)
        self.mark_stop(0.4)

        self.step_line("Compare neighbours:", CORAL, size=3.7, bold=True, dy=4.8)
        da_l = Line(self.P(*D), self.P(*A), color=GREEN, stroke_width=4.4).set_z_index(4)
        bc_l = Line(self.P(*B), self.P(*C), color=TEAL, stroke_width=4.4).set_z_index(4)
        ef_l = Line(self.P(*E), self.P(*F), color=TEAL, stroke_width=4.4).set_z_index(4)
        gh_l = Line(self.P(*G), self.P(*H), color=CORAL, stroke_width=4.4).set_z_index(4)
        self.play(Create(da_l), Create(bc_l), Create(ef_l), Create(gh_l), run_time=0.6)
        self.tex_line(r"AB:\; \{9,\; 14\}", GREEN, size=3.6, gap=2.1)
        self.tex_line(r"FG:\; \{14,\; 11\}", CORAL, size=3.6, gap=2.3)
        self.mark_stop(0.4)
        self.tex_line(r"\therefore\; \text{Impossible!}", CORAL, size=4.0, gap=2.5)
        self.hold(0.65)
