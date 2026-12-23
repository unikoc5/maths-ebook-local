"""White-background Manim solution guides for S2 JM15 (B) Conditions for Congruent Triangles.

Upgraded edition with exact Euclidean coordinates, explicit angle arcs,
tick marks, real geometry diagrams (Q23 triangles & Q25 overlapping right triangles),
and zero label collisions.

Scenes:
  - Q15: Pull overlapping △ACD & △ECB apart with vertices/arcs grouped -> AAS
  - Q21: Reveal isosceles base angles from DA = DG with arcs & ticks -> AAS
  - Q23: Real △ABC & △FED triangles solving y = 7 -> sides (8, 18, 22) -> SSS
  - Q25: Real overlapping right △ABF & △GCE on spine A-G-F-E -> highlight GF -> RHS
"""

import numpy as np
from manim import (
    Arc,
    Create,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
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


class Q15(Jm10cFilm):
    PAGE = 5

    def construct(self):
        super().construct()
        self.title_card("Q15: Overlapping AAS")

        C, A, D, E = (18, 68), (66, 22), (55, 68), (92, 68)
        B = (48.0, 68.0 + (48.0 - 18.0) / (66.0 - 18.0) * (22.0 - 68.0))
        t1 = _poly(self, [C, A, D], BLUE, BLUE, 0.13, 2.3)
        a_d, m_d = _ang_arc(self, D, C, A, radius_pt=8.5, color=CORAL, sw=2.3, fill_op=0.22)
        l_d = _arc_label(self, D, m_d, 14.5, r"103^\circ", CORAL, 2.8)
        a_c1, _ = _ang_arc(self, C, A, D, radius_pt=12.0, color=AMBER, sw=2.4, fill_op=0.28)
        g1 = VGroup(
            t1, a_d, l_d, a_c1,
            self.tex_at(r"C", C[0] - 4.2, C[1] + 2.0, BLUE, 3.8),
            self.tex_at(r"A", A[0] + 3.2, A[1] - 3.6, BLUE, 3.8),
            self.tex_at(r"D", D[0] + 0.5, D[1] + 4.8, BLUE, 3.8),
            self.tex_at(r"10\text{ cm}", (C[0] + A[0]) / 2 - 7.5, (C[1] + A[1]) / 2 - 4.5, BLUE, 3.1),
        )

        t2 = _poly(self, [C, B, E], TEAL, TEAL, 0.13, 2.3)
        a_b, m_b = _ang_arc(self, B, C, E, radius_pt=8.5, color=CORAL, sw=2.3, fill_op=0.22)
        l_b = _arc_label(self, B, m_b, 14.5, r"103^\circ", CORAL, 2.8)
        a_c2, _ = _ang_arc(self, C, B, E, radius_pt=12.0, color=AMBER, sw=2.4, fill_op=0.28)
        g2 = VGroup(
            t2, a_b, l_b, a_c2,
            self.tex_at(r"C", C[0] - 4.2, C[1] + 2.0, TEAL, 3.8),
            self.tex_at(r"B", B[0] - 2.5, B[1] - 4.6, TEAL, 3.8),
            self.tex_at(r"E", E[0] + 4.2, E[1] + 1.5, TEAL, 3.8),
            self.tex_at(r"10\text{ cm}", (C[0] + E[0]) / 2, E[1] + 5.6, TEAL, 3.1),
        )

        self.play(FadeIn(g1, g2), run_time=0.5)
        self.step_line("Separate both triangles:", INK, size=3.7, bold=True, dy=4.8)
        self.play(
            g1.animate.shift(np.array([-0.55, 0.85, 0])),
            g2.animate.shift(np.array([0.55, -0.95, 0])),
            run_time=0.85,
        )
        self.tex_line(r"\angle ADC = \angle EBC = 103^\circ \text{ (given)}", CORAL, size=3.05, gap=2.2)
        self.mark_stop(0.4)
        self.tex_line(r"\angle ACD = \angle ECB \text{ (common angle)}", AMBER, size=2.95, gap=2.2)
        self.tex_line(r"AC = EC = 10\text{ cm (given)}", BLUE, size=3.1, gap=2.4)
        self.mark_stop(0.45)

        self.play(Flash(self.P(58, 52), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; \triangle ACD \cong \triangle ECB\;(\text{AAS})", GREEN, size=3.4, gap=2.6)
        self.hold(0.65)


class Q21(Jm10cFilm):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q21: Hidden Isosceles")

        A, H, G, E, C = (18, 28), (58, 28), (98, 28), (84, 78), (32, 78)
        t_d = (H[0] - A[0]) / (E[0] - A[0])
        D = (H[0], A[1] + t_d * (E[1] - A[1]))
        t1 = _poly(self, [A, H, E], BLUE, BLUE, 0.13, 2.2)
        t2 = _poly(self, [G, H, C], TEAL, TEAL, 0.13, 2.2)
        lbls = VGroup(
            self.tex_at(r"A", 12.5, 28, INK, 4.0), self.tex_at(r"H", 58, 21, INK, 4.0),
            self.tex_at(r"G", 103.5, 28, INK, 4.0), self.tex_at(r"D", 58, D[1] + 7.2, CORAL, 3.8),
            self.tex_at(r"C", 27, 81.5, TEAL, 4.0), self.tex_at(r"E", 89, 81.5, BLUE, 4.0),
        )
        self.play(FadeIn(t1, t2, lbls), run_time=0.45)

        self.step_line("Use DA = DG:", CORAL, size=3.7, bold=True, dy=4.8)
        da = Line(self.P(*A), self.P(*D), color=CORAL, stroke_width=3.8).set_z_index(3)
        dg = Line(self.P(*G), self.P(*D), color=CORAL, stroke_width=3.8).set_z_index(3)
        t_da = _tick_mark(self, A, D, 2, CORAL, 2.6)
        t_dg = _tick_mark(self, G, D, 2, CORAL, 2.6)
        a_a, _ = _ang_arc(self, A, D, H, radius_pt=12.0, color=CORAL, sw=2.4, fill_op=0.25)
        a_g, _ = _ang_arc(self, G, D, H, radius_pt=12.0, color=CORAL, sw=2.4, fill_op=0.25)
        self.play(Create(da), Create(dg), FadeIn(t_da, t_dg, a_a, a_g), run_time=0.65)
        self.tex_line(r"\angle EAH = \angle CGH \text{ (base }\angle\text{s, isos. }\triangle\text{)}", CORAL, size=2.75, gap=2.3)
        self.mark_stop(0.4)

        self.step_line("Add given pairs:", BLUE, size=3.7, bold=True, dy=4.8)
        a_e, _ = _ang_arc(self, E, H, A, radius_pt=10.5, color=VIOLET, sw=2.4, fill_op=0.25)
        a_c, _ = _ang_arc(self, C, H, G, radius_pt=10.5, color=VIOLET, sw=2.4, fill_op=0.25)
        t_ah = _tick_mark(self, A, H, 1, GREEN, 2.6)
        t_hg = _tick_mark(self, H, G, 1, GREEN, 2.6)
        self.play(FadeIn(a_e, a_c, t_ah, t_hg), Indicate(t1, color=BLUE), Indicate(t2, color=TEAL), run_time=0.6)
        self.tex_line(r"\angle AEH = \angle GCH \text{ (given)}", VIOLET, size=3.4, gap=2.2)
        self.mark_stop(0.4)
        self.tex_line(r"AH = GH \text{ (given)}", GREEN, size=3.5, gap=2.4)
        self.tex_line(r"\therefore\; \triangle AHE \cong \triangle GHC\;(\text{AAS})", GREEN, size=3.4, gap=2.6)
        self.hold(0.65)


class Q23(Jm10cFilm):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q23: Equal Perimeters")

        # Real triangles △ABC & △FED matching p07.jpg
        L = [(28, 22), (24, 48), (82, 48)]  # A, B, C
        R = [(26, 62), (62, 86), (84, 72)]  # D, E, F
        t1 = _poly(self, L, BLUE, BLUE, 0.13, 2.2)
        t2 = _poly(self, R, CORAL, CORAL, 0.13, 2.2)
        l_verts = VGroup(
            self.tex_at(r"A", 23, 18, INK, 3.6), self.tex_at(r"B", 19, 50, INK, 3.6), self.tex_at(r"C", 87, 50, INK, 3.6),
            self.tex_at(r"D", 21, 60, INK, 3.6), self.tex_at(r"E", 62, 91, INK, 3.6), self.tex_at(r"F", 89, 72, INK, 3.6),
        )
        l_ab = self.tex_at(r"15-y", 17, 35, BLUE, 3.1)
        l_bc = self.tex_at(r"18", 53, 53, BLUE, 3.2)
        l_ca = self.tex_at(r"3y+1", 60, 31, BLUE, 3.1)
        l_ed = self.tex_at(r"3y-3", 36, 79, CORAL, 3.1)
        l_df = self.tex_at(r"22", 58, 63, CORAL, 3.2)
        l_fe = self.tex_at(r"y+1", 78, 83, CORAL, 3.1)
        alg = VGroup(l_ab, l_bc, l_ca, l_ed, l_df, l_fe)
        self.play(FadeIn(t1, t2, l_verts, alg), run_time=0.55)

        self.step_line("(a) Equal perimeters:", INK, size=3.7, bold=True, dy=4.8)
        self.tex_line(r"2y + 34 = 4y + 20", INK, size=3.6, gap=2.2)
        self.tex_line(r"2y = 14 \implies y = 7", GREEN, size=3.8, gap=2.5)
        self.mark_stop(0.45)

        self.step_line("(b) Substitute y = 7:", BLUE, size=3.7, bold=True, dy=4.8)
        nums = VGroup(
            self.tex_at(r"8", 19, 35, BLUE, 3.5),
            self.tex_at(r"18", 53, 53, TEAL, 3.5),
            self.tex_at(r"22", 58, 31, VIOLET, 3.5),
            self.tex_at(r"18", 38, 79, TEAL, 3.5),
            self.tex_at(r"22", 58, 63, VIOLET, 3.5),
            self.tex_at(r"8", 76, 83, BLUE, 3.5),
        )
        ticks = VGroup(
            _tick_mark(self, L[0], L[1], 1, BLUE, 2.5), _tick_mark(self, R[2], R[1], 1, BLUE, 2.5),
            _tick_mark(self, L[1], L[2], 2, TEAL, 2.5), _tick_mark(self, R[1], R[0], 2, TEAL, 2.5),
            _tick_mark(self, L[2], L[0], 3, VIOLET, 2.5), _tick_mark(self, R[0], R[2], 3, VIOLET, 2.5),
        )
        self.play(FadeOut(alg), FadeIn(nums, ticks), Flash(self.P(54, 56), color=GREEN, num_lines=10), run_time=0.6)
        self.tex_line(r"AB = FE = 8\text{ cm}", BLUE, size=3.4, gap=2.0)
        self.tex_line(r"BC = ED = 18\text{ cm}", TEAL, size=3.4, gap=2.0)
        self.tex_line(r"CA = DF = 22\text{ cm}", VIOLET, size=3.4, gap=2.2)
        self.mark_stop(0.4)
        self.tex_line(r"\therefore\; \triangle ABC \cong \triangle FED\;(\text{SSS})", GREEN, size=3.4, gap=2.4)
        self.hold(0.65)


class Q25(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q25: Shared Spine GF")

        # Real overlapping right triangles △ABF & △GCE on vertical spine A-G-F-E!
        A, G, F, E = (74, 16), (74, 34), (74, 62), (74, 80)
        B, C = (26, 62), (26, 80)
        t1 = _poly(self, [A, B, F], BLUE, BLUE, 0.13, 2.3)
        t2 = _poly(self, [G, C, E], TEAL, TEAL, 0.13, 2.3)
        ra_f = RightAngle(Line(self.P(*F), self.P(*A)), Line(self.P(*F), self.P(*B)), length=0.25, color=INK)
        ra_e = RightAngle(Line(self.P(*E), self.P(*G)), Line(self.P(*E), self.P(*C)), length=0.25, color=INK)
        t_ag = _tick_mark(self, A, G, 1, BLUE, 2.6)
        t_fe = _tick_mark(self, F, E, 1, TEAL, 2.6)
        t_ab = _tick_mark(self, A, B, 2, CORAL, 2.6)
        t_gc = _tick_mark(self, G, C, 2, CORAL, 2.6)
        g1 = VGroup(
            t1, ra_f, t_ag, t_ab,
            self.tex_at(r"A", 80, 16, BLUE, 3.8),
            self.tex_at(r"B", 20, 62, BLUE, 3.8),
            self.tex_at(r"G", 80, 34, BLUE, 3.6),
            self.tex_at(r"F", 80, 62, BLUE, 3.6),
        )
        g2 = VGroup(
            t2, ra_e, t_fe, t_gc,
            self.tex_at(r"G", 80, 34, TEAL, 3.6),
            self.tex_at(r"F", 80, 62, TEAL, 3.6),
            self.tex_at(r"E", 80, 80, TEAL, 3.8),
            self.tex_at(r"C", 20, 80, TEAL, 3.8),
        )
        self.play(FadeIn(g1, g2), run_time=0.5)

        self.step_line("1. Find equal leg (S):", AMBER, size=3.6, bold=True, dy=4.5)
        gf_seg = Line(self.P(*G), self.P(*F), color=AMBER, stroke_width=5.6).set_z_index(4)
        self.play(Create(gf_seg), run_time=0.55)
        self.tex_line(r"AF = AG + GF,\; GE = FE + GF", BLUE, size=3.2, gap=1.8)
        self.tex_line(r"\textbf{S:}\; AF = GE", GREEN, size=3.4, gap=2.0)
        self.mark_stop(0.45)

        self.step_line("2. Right angles (R):", GREEN, size=3.6, bold=True, dy=4.5)
        self.play(
            g1.animate.shift(np.array([-0.38, 0.25, 0])),
            g2.animate.shift(np.array([0.42, -0.25, 0])),
            FadeOut(gf_seg),
            run_time=0.7,
        )
        self.play(Indicate(ra_f, color=GREEN, scale_factor=1.5), Indicate(ra_e, color=GREEN, scale_factor=1.5), run_time=0.5)
        self.tex_line(r"\textbf{R:}\; \angle AFB = \angle GEC = 90^\circ \text{ (given)}", GREEN, size=2.9, gap=2.0)
        self.mark_stop(0.45)

        self.step_line("3. Hypotenuses (H):", CORAL, size=3.6, bold=True, dy=4.5)
        self.play(Indicate(t_ab, color=CORAL, scale_factor=1.4), Indicate(t_gc, color=CORAL, scale_factor=1.4), run_time=0.5)
        self.tex_line(r"\textbf{H:}\; AB = GC \text{ (given)}", CORAL, size=3.3, gap=2.0)
        self.mark_stop(0.45)

        self.play(Flash(self.P(55, 50), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\therefore\; \triangle ABF \cong \triangle GCE\;(\text{RHS})", GREEN, size=3.2, gap=2.2)
        self.hold(0.65)
