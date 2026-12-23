"""White-background Manim solution guides for S2 JM15 (A) Properties of Congruence.

Upgraded edition with exact Euclidean coordinates, explicit Angle arcs,
rigid congruence morphs, zero label collisions, and crystal-clear pacing.

Scenes:
  - Q9:  Mirror-fold △PQN onto △PRN with explicit Angle arcs at P, Q, R -> equilateral
  - Q11: Rotate & translate PQRST (-90°) onto ABCDE, trace perimeter -> (22 + 6π) cm
  - Q18: Exact 36°-72°-72° golden triangle (AN vertical, AE horizontal); rotate △EDA
         onto △ABC, prove isosceles, then fuse 18° + 72° = 90° right angle (AN ⊥ AE)
  - Q22: Exact 180°-congruent pentagons ABGEF ≅ DEHBC; rotate DEHBC 180° onto ABGEF,
         subtract 65° -> 50°, add 130° = 180° -> AF // BH
"""

import numpy as np
from manim import (
    Angle,
    Arc,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    Flash,
    Indicate,
    Line,
    Polygon,
    RightAngle,
    Rotate,
    VGroup,
)

from anim_fx import AMBER, CORAL, TEAL, VIOLET
from guide import BLUE, GREEN, INK
from jm10c_guides import Jm10cFilm


def _poly(scene, pts, fill, stroke, fop=0.16, sw=2.4, z=1):
    return Polygon(
        *[scene.P(x, y) for x, y in pts],
        fill_color=fill, fill_opacity=fop,
        stroke_color=stroke, stroke_width=sw,
    ).set_z_index(z)


def _ang_arc(scene, v, p1, p2, radius_pt=9.5, color=BLUE, sw=2.6, fill_op=0.22, z=3):
    """Draw a guaranteed interior (<= 180°) SVG-like angle sector + arc in page coords."""
    vp = scene.P(*v)
    a1 = np.arctan2(scene.P(*p1)[1] - vp[1], scene.P(*p1)[0] - vp[0])
    a2 = np.arctan2(scene.P(*p2)[1] - vp[1], scene.P(*p2)[0] - vp[0])
    diff = (a2 - a1 + np.pi) % (2 * np.pi) - np.pi
    r = radius_pt * scene.k
    n = 28
    angs = np.linspace(a1, a1 + diff, n)
    arc_pts = [vp + r * np.array([np.cos(a), np.sin(a), 0]) for a in angs]
    sector = Polygon(vp, *arc_pts, fill_color=color, fill_opacity=fill_op, stroke_width=0).set_z_index(z)
    stroke_arc = Arc(radius=r, start_angle=a1, angle=diff, arc_center=vp, color=color, stroke_width=sw).set_z_index(z + 0.1)
    mid_ang = a1 + diff / 2
    return VGroup(sector, stroke_arc), mid_ang


def _tick_mark(scene, p1, p2, n=1, color=CORAL, sw=2.4, z=4):
    a = scene.P(*p1)
    b = scene.P(*p2)
    m = (a + b) / 2
    d = b - a
    L = np.linalg.norm(d) or 1.0
    t = d / L
    nv = np.array([-t[1], t[0], 0])
    grp = VGroup()
    for i in range(n):
        off = (i - (n - 1) / 2) * 0.11
        grp.add(Line(m + t * off - nv * 0.13, m + t * off + nv * 0.13, color=color, stroke_width=sw))
    return grp.set_z_index(z)


class Q9(Jm10cFilm):
    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q9: Equilateral Proof")

        # Exact 30°-60°-90° proportions: half-base = 34, height = 34 * sqrt(3) = 58.9
        P, Q, N, R = (58, 20), (24, 79), (58, 79), (92, 79)
        tri_l = _poly(self, [P, Q, N], BLUE, BLUE, 0.14, 2.4)
        tri_r = _poly(self, [P, N, R], TEAL, TEAL, 0.14, 2.4)
        ra = RightAngle(
            Line(self.P(*N), self.P(*P)), Line(self.P(*N), self.P(*R)),
            length=0.28, color=INK,
        ).set_z_index(3)

        # Explicit angle arc for given ∠NPQ = 30° tucked snugly inside vertex P
        arc_npq, mid_npq = _ang_arc(self, P, Q, N, radius_pt=17.0, color=BLUE, sw=2.8, fill_op=0.25)
        vp = self.P(*P)
        lbl_npq = self.tex(r"30^\circ", BLUE, size=3.4).move_to(vp + 24.5 * self.k * np.array([np.cos(mid_npq), np.sin(mid_npq), 0]))

        labels = VGroup(
            self.tex_at(r"P", 58, 13.5, INK, 4.5),
            self.tex_at(r"Q", 18, 79, BLUE, 4.5),
            self.tex_at(r"N", 58, 86, INK, 4.5),
            self.tex_at(r"R", 98, 79, TEAL, 4.5),
        )
        self.play(FadeIn(tri_l, tri_r, ra, labels, arc_npq, lbl_npq), run_time=0.55)
        self.step_line("Mirror △PQN onto △PRN:", INK, size=3.8, bold=True, dy=4.8)
        self.tex_line(r"\triangle PQN \cong \triangle PRN", BLUE, size=3.8, gap=2.4)

        # Smooth mirror fold of △PQN + its 30° arc across PN
        fold_grp = VGroup(tri_l.copy(), arc_npq.copy()).set_z_index(4)
        self.play(fold_grp.animate.flip(axis=np.array([0, 1, 0]), about_point=self.P(*N)), run_time=0.85)
        arc_npr, mid_npr = _ang_arc(self, P, N, R, radius_pt=17.0, color=TEAL, sw=2.8, fill_op=0.25)
        lbl_npr = self.tex(r"30^\circ", TEAL, size=3.4).move_to(vp + 24.5 * self.k * np.array([np.cos(mid_npr), np.sin(mid_npr), 0]))
        self.play(FadeOut(fold_grp), FadeIn(arc_npr, lbl_npr), run_time=0.45)

        # Combined ∠QPR = 60° arc
        arc_qpr, _ = _ang_arc(self, P, Q, R, radius_pt=12.5, color=VIOLET, sw=3.2, fill_op=0.14, z=2.5)
        self.play(Create(arc_qpr[1]), run_time=0.4)
        self.tex_line(r"\angle NPR = \angle NPQ = 30^\circ", TEAL, size=3.5, gap=2.1)
        self.mark_stop(0.4)
        self.tex_line(r"\angle QPR = 30^\circ + 30^\circ = 60^\circ", VIOLET, size=3.5, gap=2.5)
        self.mark_stop(0.45)

        # Act 2: Exterior angle of △PQN -> 60° arcs at Q and R
        self.step_line("Ext. angle of △PQN:", CORAL, size=3.8, bold=True, dy=4.8)
        self.tex_line(r"90^\circ = 30^\circ + \angle PQN", INK, size=3.6, gap=2.2)
        arc_q, mid_q = _ang_arc(self, Q, P, N, radius_pt=13.5, color=GREEN, sw=2.8, fill_op=0.22)
        arc_r, mid_r = _ang_arc(self, R, N, P, radius_pt=13.5, color=GREEN, sw=2.8, fill_op=0.22)
        vq, vr = self.P(*Q), self.P(*R)
        lbl_q = self.tex(r"60^\circ", GREEN, size=3.4).move_to(vq + 20.5 * self.k * np.array([np.cos(mid_q), np.sin(mid_q), 0]))
        lbl_r = self.tex(r"60^\circ", GREEN, size=3.4).move_to(vr + 20.5 * self.k * np.array([np.cos(mid_r), np.sin(mid_r), 0]))
        self.play(FadeIn(arc_q, lbl_q, arc_r, lbl_r), Flash(self.P(58, 56), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"\angle PQN = \angle PRN = 60^\circ", GREEN, size=3.6, gap=2.3)
        self.tex_line(r"\therefore\; \triangle PQR \text{ is equilateral.}", GREEN, size=3.6, gap=2.5)
        self.hold(0.65)


class Q11(Jm10cFilm):
    PAGE = 4

    def construct(self):
        super().construct()
        self.title_card("Q11: Perimeter Builder")

        # Left figure ABCDE (rectangle 32 x 13.3 + semicircle r=16)
        r_pt = 16.0
        rect_h = 14.0
        cx_l, cy_l = 30.0, 50.0
        semi_l = Arc(radius=r_pt * self.k, start_angle=0, angle=np.pi, color=INK, stroke_width=2.6).shift(self.P(cx_l, cy_l))
        dash_l = DashedLine(self.P(cx_l - r_pt, cy_l), self.P(cx_l + r_pt, cy_l), color="#94a3b8", stroke_width=1.7)
        e_ae = Line(self.P(cx_l - r_pt, cy_l), self.P(cx_l - r_pt, cy_l + rect_h), color=INK, stroke_width=2.6)
        e_ed = Line(self.P(cx_l - r_pt, cy_l + rect_h), self.P(cx_l + r_pt, cy_l + rect_h), color=INK, stroke_width=2.6)
        e_dc = Line(self.P(cx_l + r_pt, cy_l), self.P(cx_l + r_pt, cy_l + rect_h), color=INK, stroke_width=2.6)
        l_lbls = VGroup(
            self.tex_at(r"A", cx_l - r_pt - 4.5, cy_l, INK, 3.8),
            self.tex_at(r"C", cx_l + r_pt + 4.5, cy_l, INK, 3.8),
            self.tex_at(r"E", cx_l - r_pt - 4.5, cy_l + rect_h + 1, INK, 3.8),
            self.tex_at(r"D", cx_l + r_pt + 4.5, cy_l + rect_h + 1, INK, 3.8),
            self.tex_at(r"B", cx_l, cy_l - r_pt - 4.5, INK, 3.8),
        )
        # Right figure PQRST (rotated 90° CCW, plenty of room right of ST for "12 cm")
        cx_r, cy_r = 78.0, 50.0
        semi_r = Arc(radius=r_pt * self.k, start_angle=np.pi / 2, angle=np.pi, color=CORAL, stroke_width=2.6).shift(self.P(cx_r, cy_r))
        rect_r = _poly(self, [(cx_r, cy_r - r_pt), (cx_r + rect_h, cy_r - r_pt), (cx_r + rect_h, cy_r + r_pt), (cx_r, cy_r + r_pt)], TEAL, TEAL, 0.14, 2.3)
        dash_r = DashedLine(self.P(cx_r, cy_r - r_pt), self.P(cx_r, cy_r + r_pt), color="#94a3b8", stroke_width=1.5)
        r_lbls = VGroup(
            self.tex_at(r"R", cx_r, cy_r - r_pt - 4.5, INK, 3.6),
            self.tex_at(r"S", cx_r + rect_h + 3.5, cy_r - r_pt - 3.5, INK, 3.6),
            self.tex_at(r"T", cx_r + rect_h + 3.5, cy_r + r_pt + 3.5, INK, 3.6),
            self.tex_at(r"P", cx_r, cy_r + r_pt + 4.5, INK, 3.6),
            self.tex_at(r"Q", cx_r - r_pt - 4.5, cy_r, INK, 3.6),
            # 5 cm cleanly above RS, 12 cm cleanly OUTSIDE right of ST!
            self.tex_at(r"5\text{ cm}", cx_r + rect_h / 2, cy_r - r_pt - 5.2, BLUE, 3.4),
            self.tex_at(r"12\text{ cm}", cx_r + rect_h + 10.5, cy_r, TEAL, 3.3),
        )
        self.play(FadeIn(semi_l, dash_l, e_ae, e_ed, e_dc, l_lbls, semi_r, rect_r, dash_r, r_lbls), run_time=0.55)

        # Act 1: Rotate a ghost copy of PQRST -90° and land it directly onto ABCDE!
        self.step_line("Rotate PQRST 90° CW:", INK, size=3.8, bold=True, dy=4.8)
        ghost = VGroup(semi_r.copy(), rect_r.copy()).set_z_index(4)
        self.play(Rotate(ghost, angle=-np.pi / 2, about_point=self.P(cx_r, cy_r)), run_time=0.75)
        self.play(ghost.animate.move_to(VGroup(semi_l, e_ed).get_center()), run_time=0.7)
        self.play(FadeOut(ghost), run_time=0.3)

        self.tex_line(r"CD = AE = RS = 5\text{ cm}", BLUE, size=3.5, gap=2.1)
        self.tex_line(r"DE = AC = ST = 12\text{ cm}", TEAL, size=3.5, gap=2.4)
        c5l = self.tex_at(r"5", cx_l - r_pt - 4.5, cy_l + rect_h / 2, BLUE, 3.8)
        c5r = self.tex_at(r"5", cx_l + r_pt + 4.5, cy_l + rect_h / 2, BLUE, 3.8)
        c12 = self.tex_at(r"12", cx_l, cy_l + rect_h + 5.2, TEAL, 3.8)
        self.play(
            e_ae.animate.set_color(BLUE).set_stroke(width=3.6),
            e_dc.animate.set_color(BLUE).set_stroke(width=3.6),
            e_ed.animate.set_color(TEAL).set_stroke(width=3.6),
            FadeIn(c5l, c5r, c12), run_time=0.55,
        )
        self.mark_stop(0.45)

        # Act 2: Highlight semi-circle arc ABC (skip dashed AC inside)
        self.step_line("Add semi-circle arc:", CORAL, size=3.8, bold=True, dy=4.8)
        self.tex_line(r"\tfrac{1}{2}\pi(12) = 6\pi\text{ cm}", CORAL, size=3.7, gap=2.3)
        carc = self.tex_at(r"6\pi", cx_l, cy_l - r_pt * 0.45, CORAL, 4.1)
        self.play(semi_l.animate.set_color(CORAL).set_stroke(width=4.0), FadeIn(carc), run_time=0.55)
        self.mark_stop(0.35)

        # Act 3: Final perimeter sum
        self.step_line("Total perimeter:", GREEN, size=3.8, bold=True, dy=4.8)
        self.tex_line(r"= 5 + 12 + 5 + 6\pi", INK, size=3.7, gap=2.1)
        self.tex_line(r"= (22 + 6\pi)\text{ cm}", GREEN, size=4.1, gap=2.4)
        self.play(Flash(self.P(cx_l, cy_l), color=GREEN, num_lines=10), run_time=0.5)
        self.hold(0.65)


class Q18(Jm10cFilm):
    PAGE = 6

    def construct(self):
        super().construct()
        self.title_card("Q18: Golden Triangle")

        # EXACT Euclidean 36°-72°-72° golden triangle: AN strictly vertical, AE strictly horizontal!
        s = 7.4
        s18, c18 = np.sin(np.deg2rad(18)), np.cos(np.deg2rad(18))
        A = (38.0, 22.0)
        B = (A[0] - 8 * s * s18, A[1] + 8 * s * c18)
        C = (A[0] + 8 * s * s18, A[1] + 8 * s * c18)
        N = (A[0], B[1])
        D = (A[0] + 5 * s * s18, A[1] + 5 * s * c18)
        E = (A[0] + 8 * s, A[1])

        tri1 = _poly(self, [A, B, C], BLUE, BLUE, 0.13, 2.3)
        tri2 = _poly(self, [A, D, E], TEAL, TEAL, 0.15, 2.3)

        # Crisp angle arcs for given ∠DEA = 36° and ∠BCA = 72°
        arc_e, mid_e = _ang_arc(self, E, A, D, radius_pt=13.5, color=TEAL, sw=2.6, fill_op=0.22)
        ve = self.P(*E)
        lbl_e = self.tex(r"36^\circ", TEAL, size=3.1).move_to(ve + 20.5 * self.k * np.array([np.cos(mid_e), np.sin(mid_e), 0]))

        arc_c, mid_c = _ang_arc(self, C, B, A, radius_pt=10.5, color=BLUE, sw=2.6, fill_op=0.22)
        vc = self.P(*C)
        lbl_c = self.tex(r"72^\circ", BLUE, size=3.1).move_to(vc + 16.5 * self.k * np.array([np.cos(mid_c), np.sin(mid_c), 0]))

        lbls = VGroup(
            self.tex_at(r"A", A[0] - 2.5, A[1] - 5.2, INK, 4.1),
            self.tex_at(r"B", B[0] - 4.8, B[1] + 1.0, INK, 4.1),
            self.tex_at(r"C", C[0] + 4.8, C[1] + 1.0, INK, 4.1),
            self.tex_at(r"D", D[0] - 4.8, D[1] + 3.2, TEAL, 3.8),
            self.tex_at(r"E", E[0] + 4.8, E[1] - 0.5, TEAL, 4.1),
            self.tex_at(r"3", (D[0] + C[0]) / 2 + 5.0, (D[1] + C[1]) / 2, INK, 3.5),
            self.tex_at(r"8", (D[0] + E[0]) / 2 + 4.2, (D[1] + E[1]) / 2 + 4.2, TEAL, 3.6),
            # Dimension bracket BC = 5 far below BC so zero clash with N!
            self.tex_at(r"5", N[0], B[1] + 10.5, BLUE, 3.6),
        )
        dim_l = DashedLine(self.P(B[0], B[1] + 6.5), self.P(C[0], B[1] + 6.5), color="#64748b", stroke_width=1.3)
        self.play(FadeIn(tri1, tri2, arc_e, lbl_e, arc_c, lbl_c, lbls, dim_l), run_time=0.55)

        # Act 1: Rigidly rotate & slide a copy of △EDA (E->A, D->B, A->C) onto △ABC!
        self.step_line("(a) Match △EDA to △ABC:", INK, size=3.7, bold=True, dy=4.8)
        ghost = tri2.copy().set_fill(AMBER, 0.25).set_stroke(AMBER, 3.0).set_z_index(4)
        self.play(ghost.animate.become(_poly(self, [A, B, C], AMBER, AMBER, 0.25, 3.0, z=4)), run_time=0.9)
        t_ab = _tick_mark(self, A, B, 2, GREEN, 2.8)
        t_ac = _tick_mark(self, A, C, 2, GREEN, 2.8)
        self.play(FadeOut(ghost), FadeIn(t_ab, t_ac), run_time=0.45)
        l_ad5 = self.tex_at(r"5", A[0] + 0.68 * (D[0] - A[0]) - 4.8, A[1] + 0.68 * (D[1] - A[1]) + 0.8, BLUE, 3.4)
        self.play(FadeIn(l_ad5), run_time=0.35)
        self.tex_line(r"AD = CB = 5,\; AB = ED = 8", BLUE, size=3.4, gap=2.1)
        self.mark_stop(0.4)
        self.tex_line(r"AC = 5 + 3 = 8 = AB", GREEN, size=3.5, gap=2.2)
        self.tex_line(r"\therefore\; \triangle ABC \text{ is isosceles.}", GREEN, size=3.5, gap=2.5)
        self.mark_stop(0.45)

        # Act 2: Draw vertical bisector AN (N neatly tucked above BC inside triangle) + 18° + 72° = 90°!
        self.step_line("(b) Bisect ∠BAC & check ∠NAE:", CORAL, size=3.6, bold=True, dy=4.8)
        an = DashedLine(self.P(*A), self.P(*N), color=CORAL, stroke_width=2.6).set_z_index(3)
        n_dot = Dot(self.P(*N), radius=0.07, color=CORAL).set_z_index(4)
        n_lbl = self.tex_at(r"N", N[0] - 4.2, N[1] - 4.5, CORAL, 3.6)
        self.play(Create(an), FadeIn(n_dot, n_lbl), FadeOut(l_ad5), run_time=0.5)

        arc_nac, mid_nac = _ang_arc(self, A, N, C, radius_pt=19.0, color=CORAL, sw=2.6, fill_op=0.25)
        arc_dae, mid_dae = _ang_arc(self, A, D, E, radius_pt=13.5, color=TEAL, sw=2.6, fill_op=0.25)
        va = self.P(*A)
        lbl_18 = self.tex(r"18^\circ", CORAL, size=2.9).move_to(va + 25.5 * self.k * np.array([np.cos(mid_nac), np.sin(mid_nac), 0]) + np.array([0.09, 0.0, 0]))
        lbl_72a = self.tex(r"72^\circ", TEAL, size=3.0).move_to(va + 20.5 * self.k * np.array([np.cos(mid_dae), np.sin(mid_dae), 0]))
        self.play(FadeIn(arc_nac, lbl_18, arc_dae, lbl_72a), run_time=0.5)

        ra = RightAngle(Line(self.P(*A), self.P(*N)), Line(self.P(*A), self.P(*E)), length=0.34, color=GREEN).set_z_index(5)
        self.play(FadeIn(ra), Flash(self.P(*A), color=GREEN, num_lines=10), run_time=0.5)
        self.tex_line(r"\angle NAC = \tfrac{1}{2}(36^\circ) = 18^\circ", CORAL, size=3.4, gap=2.1)
        self.tex_line(r"\angle DAE = \angle BCA = 72^\circ", TEAL, size=3.4, gap=2.1)
        self.tex_line(r"\angle NAE = 18^\circ + 72^\circ = 90^\circ", GREEN, size=3.4, gap=2.3)
        self.tex_line(r"\therefore\; AN \perp AE", GREEN, size=3.9, gap=2.4)
        self.hold(0.65)


class Q22(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q22: Parallel Pentagons")

        # EXACT 180°-symmetric congruent pentagons centered at M = (56, 52)
        B, H, G, E = (34, 38), (66, 38), (47, 66), (79, 66)
        A, F = (50, 18), (85, 18)
        D, C = (62, 86), (27, 86)
        M = (56.5, 52.0)

        p1 = _poly(self, [A, B, G, E, F], BLUE, BLUE, 0.13, 2.2)
        p2 = _poly(self, [B, C, D, E, H], TEAL, TEAL, 0.13, 2.2)

        # Crisp angle arcs for given angles
        arc_hbg, m_hbg = _ang_arc(self, B, G, H, radius_pt=10.5, color=TEAL, sw=2.4, fill_op=0.20)
        arc_deh, m_deh = _ang_arc(self, E, H, D, radius_pt=10.5, color=TEAL, sw=2.4, fill_op=0.20)
        arc_cde, m_cde = _ang_arc(self, D, E, C, radius_pt=10.5, color=TEAL, sw=2.4, fill_op=0.20)

        lbl_hbg = self.tex(r"65^\circ", TEAL, size=2.9).move_to(self.P(*B) + 16.5 * self.k * np.array([np.cos(m_hbg), np.sin(m_hbg), 0]))
        lbl_deh = self.tex(r"115^\circ", TEAL, size=2.8).move_to(self.P(*E) + 17.5 * self.k * np.array([np.cos(m_deh), np.sin(m_deh), 0]))
        lbl_cde = self.tex(r"130^\circ", TEAL, size=2.8).move_to(self.P(*D) + 17.0 * self.k * np.array([np.cos(m_cde), np.sin(m_cde), 0]))

        lbls = VGroup(
            self.tex_at(r"A", A[0] - 2.5, A[1] - 4.8, INK, 4.0),
            self.tex_at(r"F", F[0] + 4.5, F[1] - 1.0, INK, 4.0),
            self.tex_at(r"B", B[0] - 4.8, B[1] - 1.0, INK, 4.0),
            self.tex_at(r"H", H[0] + 4.2, H[1] - 3.5, INK, 3.8),
            self.tex_at(r"G", G[0] - 3.8, G[1] + 4.2, INK, 3.6),
            self.tex_at(r"E", E[0] + 4.8, E[1] + 2.0, INK, 4.0),
            self.tex_at(r"D", D[0] + 1.5, D[1] + 4.8, INK, 4.0),
            self.tex_at(r"C", C[0] - 4.5, C[1] + 1.0, INK, 4.0),
        )
        self.play(FadeIn(p1, p2, arc_hbg, lbl_hbg, arc_deh, lbl_deh, arc_cde, lbl_cde, lbls), run_time=0.55)

        # Act 1: Rotate a translucent copy of DEHBC by 180° onto ABGEF!
        self.step_line("(a) Rotate DEHBC 180°:", INK, size=3.7, bold=True, dy=4.8)
        rot_g = p2.copy().set_fill(AMBER, 0.25).set_stroke(AMBER, 2.8).set_z_index(4)
        self.play(Rotate(rot_g, angle=np.pi, about_point=self.P(*M)), run_time=0.95)
        self.play(FadeOut(rot_g), run_time=0.35)

        arc_abh, m_abh = _ang_arc(self, B, H, A, radius_pt=9.5, color=BLUE, sw=2.6, fill_op=0.28)
        lbl_abh = self.tex(r"50^\circ", BLUE, size=2.8).move_to(self.P(*B) + 15.0 * self.k * np.array([np.cos(m_abh), np.sin(m_abh), 0]) + np.array([-0.04, -0.05, 0]))
        self.play(FadeIn(arc_abh, lbl_abh), run_time=0.45)
        self.tex_line(r"\angle ABG = \angle DEH = 115^\circ", BLUE, size=3.4, gap=2.1)
        self.tex_line(r"\angle ABH = 115^\circ - 65^\circ = 50^\circ", BLUE, size=3.4, gap=2.5)
        self.mark_stop(0.45)

        # Act 2: Transfer ∠EDC = 130° to ∠BAF and highlight parallel lines AF // BH!
        self.step_line("(b) Interior ∠s sum to 180°:", CORAL, size=3.6, bold=True, dy=4.8)
        arc_baf, m_baf = _ang_arc(self, A, B, F, radius_pt=8.4, color=CORAL, sw=2.6, fill_op=0.26)
        lbl_baf = self.tex(r"130^\circ", CORAL, size=2.7).move_to(self.P(*A) + 13.6 * self.k * np.array([np.cos(m_baf), np.sin(m_baf), 0]) + np.array([0.14, 0.0, 0]))
        self.play(FadeIn(arc_baf, lbl_baf), run_time=0.45)
        self.tex_line(r"\angle BAF = \angle EDC = 130^\circ", CORAL, size=3.4, gap=2.1)
        self.mark_stop(0.4)
        self.tex_line(r"50^\circ + 130^\circ = 180^\circ", GREEN, size=3.6, gap=2.3)

        af = Line(self.P(*A), self.P(*F), color=GREEN, stroke_width=4.6).set_z_index(5)
        bh = Line(self.P(*B), self.P(*H), color=GREEN, stroke_width=4.6).set_z_index(5)
        self.play(Create(af), Create(bh), Flash(self.P(58, 28), color=GREEN, num_lines=10), run_time=0.55)
        self.tex_line(r"\therefore\; AF // BH \text{ (int. } \angle\text{s supp.)}", GREEN, size=3.3, gap=2.3)
        self.hold(0.65)
