"""White-background Manim solution guides for S2 JM15 (D) Extra Exercises (Congruence).

Upgraded edition with complete vertex labels, exact angle arcs (including 198° reflex),
right-angle squares, tick marks, and smooth rigid rotations.

Scenes:
  - Q4: Rotate △ABC 60° around C onto △DEC -> SAS -> reflex 198° -> ∠ABE = 42°
  - Q8: Gougu / Pythagoras square dissection with labels, arcs & RightAngle squares
  - Q9: Regular pentagon ABCDE with arcs & ticks for Statements I, II, III -> Answer D
"""

import numpy as np
from manim import (
    Arc,
    Create,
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
from jm15a_guides import _ang_arc, _poly, _tick_mark


def _arc_label(scene, v, mid_ang, r_pt, tex_s, color, size=2.9):
    vp = scene.P(*v)
    return scene.tex(tex_s, color, size=size).move_to(
        vp + r_pt * scene.k * np.array([np.cos(mid_ang), np.sin(mid_ang), 0])
    )


def _reflex_arc(scene, v, p1, p2, radius_pt=9.5, color=CORAL, sw=2.4, fill_op=0.20, z=3):
    vp = scene.P(*v)
    a1 = np.arctan2(scene.P(*p1)[1] - vp[1], scene.P(*p1)[0] - vp[0])
    a2 = np.arctan2(scene.P(*p2)[1] - vp[1], scene.P(*p2)[0] - vp[0])
    diff = (a2 - a1 + np.pi) % (2 * np.pi) - np.pi
    diff = diff - 2 * np.pi if diff >= 0 else diff + 2 * np.pi
    r = radius_pt * scene.k
    angs = np.linspace(a1, a1 + diff, 48)
    arc_pts = [vp + r * np.array([np.cos(a), np.sin(a), 0]) for a in angs]
    sector = Polygon(vp, *arc_pts, fill_color=color, fill_opacity=fill_op, stroke_width=0).set_z_index(z)
    stroke_arc = Arc(radius=r, start_angle=a1, angle=diff, arc_center=vp, color=color, stroke_width=sw).set_z_index(z + 0.1)
    return VGroup(sector, stroke_arc), a1 + diff / 2


class Q4(Jm10cFilm):
    PAGE = 3

    def construct(self):
        super().construct()
        self.title_card("Q4: 60° Rotation")

        def rot_pt(p, c, deg):
            r = np.deg2rad(deg)
            dx, dy = p[0] - c[0], p[1] - c[1]
            return (c[0] + dx * np.cos(r) - dy * np.sin(r), c[1] + dx * np.sin(r) + dy * np.cos(r))

        C = (66.0, 74.0)
        A = (20.0, 49.0)
        D = rot_pt(A, C, 60)
        B = (41.0, 84.0)
        E = rot_pt(B, C, 60)

        t_base1 = _poly(self, [A, C, D], "#94a3b8", "#94a3b8", 0.08, 1.4)
        t_base2 = _poly(self, [B, C, E], "#94a3b8", "#94a3b8", 0.08, 1.4)
        t_dec = _poly(self, [D, E, C], TEAL, TEAL, 0.16, 2.3)
        t_abc = _poly(self, [A, B, C], BLUE, BLUE, 0.20, 2.5, z=3)
        lbls = VGroup(
            self.tex_at(r"A", A[0] - 4.5, A[1] - 1.5, INK, 3.8),
            self.tex_at(r"B", B[0] - 4.5, B[1] + 2.5, INK, 3.8),
            self.tex_at(r"C", C[0] + 4.8, C[1] + 2.0, INK, 3.8),
            self.tex_at(r"D", D[0] + 4.5, D[1] - 2.5, INK, 3.8),
            self.tex_at(r"E", E[0] - 4.8, E[1] - 2.0, INK, 3.8),
        )
        self.play(FadeIn(t_base1, t_base2, t_dec, t_abc, lbls), run_time=0.5)

        self.step_line("(a) Rotate △ABC by 60°:", BLUE, size=3.6, bold=True, dy=4.8)
        ghost = t_abc.copy().set_stroke(AMBER, 2.8).set_z_index(4)
        self.play(Rotate(ghost, angle=-np.deg2rad(60), about_point=self.P(*C)), run_time=0.85)
        self.play(ghost.animate.set_stroke(GREEN, 3.2), run_time=0.3)
        self.tex_line(r"\angle ACB = \angle DCE = 60^\circ - \angle ACE", BLUE, size=2.95, gap=2.3)
        self.tex_line(r"\therefore\; \triangle ABC \cong \triangle DEC\;(\text{SAS})", GREEN, size=3.3, gap=2.5)
        self.mark_stop(0.45)

        self.step_line("(b) Angles at point E:", CORAL, size=3.6, bold=True, dy=4.8)
        ref_e, m_ref = _reflex_arc(self, E, B, D, radius_pt=8.5, color=CORAL, sw=2.3, fill_op=0.22)
        l_ref = _arc_label(self, E, m_ref, 14.5, r"198^\circ", CORAL, 2.6)
        a_abe, m_abe = _ang_arc(self, B, E, A, radius_pt=10.5, color=GREEN, sw=2.5, fill_op=0.26)
        l_abe = _arc_label(self, B, m_abe, 16.5, r"42^\circ", GREEN, 2.8)
        self.play(FadeIn(ref_e, l_ref, a_abe, l_abe), run_time=0.5)
        self.tex_line(r"\angle CED = 360^\circ - 198^\circ - 60^\circ = 102^\circ", CORAL, size=2.85, gap=2.2)
        self.mark_stop(0.4)
        self.tex_line(r"\angle ABE = 102^\circ - 60^\circ = 42^\circ", GREEN, size=3.5, gap=2.4)
        self.play(Flash(self.P(*B), color=GREEN, num_lines=10), run_time=0.45)
        self.hold(0.65)


class Q8(Jm10cFilm):
    PAGE = 7

    def construct(self):
        super().construct()
        self.title_card("Q8: Pythagoras Proof")

        ox, oy, sz = 25, 19, 64
        cosT, sinT = 0.8, 0.6
        A, B, C, D = (ox, oy), (ox + sz, oy), (ox + sz, oy + sz), (ox, oy + sz)
        H = (D[0] + sz * cosT * sinT, D[1] - sz * sinT * sinT)
        E = (A[0] + sz * sinT * sinT, A[1] + sz * cosT * sinT)
        F = (B[0] - sz * cosT * sinT, B[1] + sz * sinT * sinT)
        G = (C[0] - sz * sinT * sinT, C[1] - sz * cosT * sinT)

        t1 = _poly(self, [A, H, D], BLUE, BLUE, 0.22, 2.2)
        t2 = _poly(self, [B, E, A], TEAL, TEAL, 0.18, 2.1)
        t3 = _poly(self, [C, F, B], CORAL, CORAL, 0.22, 2.2)
        t4 = _poly(self, [D, G, C], TEAL, TEAL, 0.18, 2.1)
        mid = _poly(self, [E, F, G, H], AMBER, AMBER, 0.28, 2.1)
        lbl_m = self.tex_at(r"(a-b)^2", (E[0] + G[0]) / 2, (E[1] + G[1]) / 2, AMBER, 3.2)
        lbls = VGroup(
            self.tex_at(r"A", A[0] - 4.2, A[1] - 3.2, INK, 3.6),
            self.tex_at(r"B", B[0] + 4.2, B[1] - 3.2, INK, 3.6),
            self.tex_at(r"C", C[0] + 4.2, C[1] + 3.2, INK, 3.6),
            self.tex_at(r"D", D[0] - 4.2, D[1] + 3.2, INK, 3.6),
            self.tex_at(r"E", E[0] - 1.5, E[1] + 4.5, INK, 3.1),
            self.tex_at(r"F", F[0] - 4.2, F[1] - 1.5, INK, 3.1),
            self.tex_at(r"G", G[0] + 1.5, G[1] - 4.5, INK, 3.1),
            self.tex_at(r"H", H[0] + 4.2, H[1] + 1.5, INK, 3.1),
            self.tex_at(r"c", A[0] - 4.5, (A[1] + D[1]) / 2, INK, 3.5),
            self.tex_at(r"a", (A[0] + H[0]) / 2 - 3.5, (A[1] + H[1]) / 2, BLUE, 3.3),
            self.tex_at(r"b", (D[0] + H[0]) / 2 + 1.0, (D[1] + H[1]) / 2 + 3.8, BLUE, 3.3),
        )
        ra_h = RightAngle(Line(self.P(*H), self.P(*A)), Line(self.P(*H), self.P(*D)), length=0.22, color=BLUE)
        ra_f = RightAngle(Line(self.P(*F), self.P(*C)), Line(self.P(*F), self.P(*B)), length=0.22, color=CORAL)
        self.play(FadeIn(t1, t2, t3, t4, mid, lbl_m, lbls, ra_h, ra_f), run_time=0.6)

        self.step_line("(a) AAS congruence:", BLUE, size=3.7, bold=True, dy=4.8)
        a_ha, _ = _ang_arc(self, A, H, D, 10.0, BLUE, 0.25, 2.2)
        a_fc, _ = _ang_arc(self, C, F, B, 10.0, CORAL, 0.25, 2.2)
        self.play(FadeIn(a_ha, a_fc), Indicate(t1, color=BLUE), Indicate(t3, color=CORAL), run_time=0.55)
        self.tex_line(r"\triangle AHD \cong \triangle CFB\;(\text{AAS})", BLUE, size=3.4, gap=2.4)
        self.mark_stop(0.4)

        self.step_line("(b) Total area = c²:", GREEN, size=3.7, bold=True, dy=4.8)
        self.tex_line(r"c^2 = 4(\tfrac{1}{2}ab) + (a - b)^2", INK, size=3.5, gap=2.2)
        self.tex_line(r"= 2ab + a^2 - 2ab + b^2", VIOLET, size=3.5, gap=2.2)
        self.mark_stop(0.4)
        self.tex_line(r"\therefore\; a^2 + b^2 = c^2", GREEN, size=4.0, gap=2.5)
        self.play(Flash(self.P(ox + sz / 2, oy + sz / 2), color=GREEN, num_lines=12), run_time=0.5)
        self.hold(0.65)


class Q9(Jm10cFilm):
    PAGE = 8

    def construct(self):
        super().construct()
        self.title_card("Q9: Regular Pentagon")

        cx, cy, R = 58, 52, 33
        def pt(deg):
            r = np.deg2rad(deg)
            return (cx + R * np.cos(r), cy + R * np.sin(r))

        D, C, B, A, E = pt(-90), pt(-18), pt(54), pt(126), pt(198)
        t = (cx - A[0]) / (C[0] - A[0])
        F = (cx, A[1] + t * (C[1] - A[1]))

        pent = _poly(self, [A, B, C, D, E], "#f8fafc", INK, 1.0, 2.3)
        d1 = Line(self.P(*A), self.P(*C), color=INK, stroke_width=2.0)
        d2 = Line(self.P(*B), self.P(*E), color=INK, stroke_width=2.0)
        lbls = VGroup(
            self.tex_at(r"D", D[0], D[1] - 4.8, INK, 3.8),
            self.tex_at(r"C", C[0] + 4.8, C[1], INK, 3.8),
            self.tex_at(r"B", B[0] + 4.5, B[1] + 3.2, INK, 3.8),
            self.tex_at(r"A", A[0] - 4.5, A[1] + 3.2, INK, 3.8),
            self.tex_at(r"E", E[0] - 4.8, E[1], INK, 3.8),
            self.tex_at(r"F", F[0] + 0.5, F[1] + 6.2, INK, 3.6),
        )
        self.play(FadeIn(pent, d1, d2, lbls), run_time=0.5)

        self.step_line("I: Show CD = CF:", BLUE, size=3.7, bold=True, dy=4.8)
        t_bcf = _poly(self, [B, C, F], BLUE, BLUE, 0.16, 2.3, z=2)
        a_f, m_f = _ang_arc(self, F, B, C, 9.0, BLUE, 0.25, 2.1)
        a_b, m_b = _ang_arc(self, B, F, C, 9.5, BLUE, 0.25, 2.1)
        l_72f = _arc_label(self, F, m_f, 14.5, r"72^\circ", BLUE, 2.6)
        l_72b = _arc_label(self, B, m_b, 15.0, r"72^\circ", BLUE, 2.6)
        self.play(FadeIn(t_bcf, a_f, a_b, l_72f, l_72b), run_time=0.5)
        self.tex_line(r"\angle CFB = \angle CBF = 72^\circ", BLUE, size=3.4, gap=2.2)
        self.tex_line(r"\implies CF = CB = CD\;\checkmark", GREEN, size=3.4, gap=2.4)
        self.mark_stop(0.35)

        self.step_line("II: Show △CDF ≅ △EFD:", VIOLET, size=3.5, bold=True, dy=4.8)
        t_cdf = _poly(self, [C, D, F], TEAL, TEAL, 0.22, 2.3, z=3)
        t_efd = _poly(self, [E, D, F], AMBER, AMBER, 0.22, 2.3, z=3)
        tks = VGroup(
            _tick_mark(self, C, D, 1, TEAL, 2.4), _tick_mark(self, E, D, 1, AMBER, 2.4),
            _tick_mark(self, C, F, 2, TEAL, 2.4), _tick_mark(self, E, F, 2, AMBER, 2.4),
        )
        self.play(FadeOut(l_72f, l_72b), FadeIn(t_cdf, t_efd, tks), run_time=0.5)
        self.tex_line(r"\triangle CDF \cong \triangle EFD\;(\text{SSS})\;\checkmark", GREEN, size=3.2, gap=2.4)
        self.mark_stop(0.35)

        self.step_line("III: Sum = 90°:", CORAL, size=3.7, bold=True, dy=4.8)
        a_f3, m_f3 = _ang_arc(self, F, D, C, 9.5, GREEN, 0.26, 2.2)
        a_c3, m_c3 = _ang_arc(self, C, F, B, 10.5, CORAL, 0.26, 2.2)
        self.play(
            FadeIn(a_f3, a_c3, _arc_label(self, F, m_f3, 15.0, r"54^\circ", GREEN, 2.6), _arc_label(self, C, m_c3, 16.5, r"36^\circ", CORAL, 2.6)),
            run_time=0.45,
        )
        self.tex_line(r"54^\circ + 36^\circ = 90^\circ\;\checkmark", GREEN, size=3.6, gap=2.3)
        self.play(Flash(self.P(*F), color=GREEN, num_lines=10), run_time=0.45)
        self.tex_line(r"\therefore\; \text{Answer: D}", GREEN, size=4.1, gap=2.5)
        self.hold(0.65)
