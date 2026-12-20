"""Reusable cinematic white-background Manim animation primitives for JM00 & JM02 guides.

Provides true mathematical motion:
- collide_cancel: fly two matching factors together until they collide, shatter with Flash sparks, and pop the quotient.
- fly_transpose: arc a term across '=' while morphing/flipping its sign (+ <-> -) on impact.
- shatter_ring: pulse and burst a concentric shell outward with sparks.
- make_badge: clean rounded pill + centered MathTex.
- draw_slash: crisp red diagonal cancellation Line (no \\cancel package needed).
"""

import numpy as np
from manim import (
    ArcBetweenPoints,
    Circle,
    Create,
    DL,
    FadeIn,
    FadeOut,
    Flash,
    GrowFromCenter,
    Indicate,
    Line,
    MoveAlongPath,
    ReplacementTransform,
    RoundedRectangle,
    UR,
    VGroup,
)

from guide import BLUE, GREEN, INK, RED

AMBER = "#d97706"
VIOLET = "#7c3aed"
TEAL = "#0d9488"
CORAL = "#e11d48"


def draw_slash(mob, color=RED, width=3.8, pad=0.04):
    """Return a crisp diagonal cancellation Line spanning mob's exact bounding box."""
    p1 = mob.get_corner(DL) + np.array([-pad, -pad, 0.0])
    p2 = mob.get_corner(UR) + np.array([pad, pad, 0.0])
    return Line(p1, p2, color=color, stroke_width=width).set_z_index(25)


def make_badge(scene, tex_str, cx, cy, w=18, h=11, bg="#ffffff", stroke=BLUE, fg=INK, size=4.6, sw=1.5):
    """Rounded rectangle card at page coords (cx, cy) with centered MathTex."""
    rect = RoundedRectangle(
        width=w * scene.k,
        height=h * scene.k,
        corner_radius=2.2 * scene.k,
        fill_color=bg,
        fill_opacity=0.96,
        stroke_color=stroke,
        stroke_width=sw,
    ).move_to(scene.P(cx, cy)).set_z_index(4)
    lbl = scene.tex_at(tex_str, cx, cy, fg, size, max_w=w - 2.4).set_z_index(6)
    return VGroup(rect, lbl)


def collide_cancel(
    scene,
    mob_a,
    mob_b,
    result_tex=None,
    result_color=GREEN,
    flash_color=RED,
    size=4.6,
    mid_pt=None,
    result_pos=None,
    slash=True,
):
    """Slam copies of mob_a & mob_b together into a Flash shatter, slash originals, and pop quotient."""
    pa = mob_a.get_center()
    pb = mob_b.get_center()
    mid = np.array(mid_pt) if mid_pt is not None else (pa + pb) / 2.0

    ghost_a = mob_a.copy().set_z_index(30)
    ghost_b = mob_b.copy().set_z_index(30)
    link = Line(pa, pb, color=flash_color, stroke_width=2.0, stroke_opacity=0.45).set_z_index(18)

    scene.play(Create(link), run_time=0.2)
    scene.play(
        MoveAlongPath(ghost_a, ArcBetweenPoints(pa, mid, angle=0.45)),
        MoveAlongPath(ghost_b, ArcBetweenPoints(pb, mid, angle=-0.45)),
        run_time=0.45,
    )

    ring = Circle(radius=0.14, color=flash_color, stroke_width=3.2).move_to(mid).set_z_index(28)
    anims = [
        Flash(mid, color=flash_color, line_length=0.28, num_lines=10, flash_radius=0.22, run_time=0.38),
        FadeOut(ghost_a, scale=1.55, run_time=0.28),
        FadeOut(ghost_b, scale=1.55, run_time=0.28),
        FadeOut(link, run_time=0.22),
        ring.animate.scale(3.0).set_stroke(opacity=0),
    ]
    if slash:
        anims.extend([
            Create(draw_slash(mob_a, flash_color), run_time=0.25),
            Create(draw_slash(mob_b, flash_color), run_time=0.25),
            mob_a.animate.set_opacity(0.32),
            mob_b.animate.set_opacity(0.32),
        ])
    scene.play(*anims, run_time=0.42)
    scene.remove(ring)

    if result_tex is not None:
        r_pt = np.array(result_pos) if result_pos is not None else mob_a.get_center() + np.array([0.0, 0.42, 0.0])
        res = scene.tex_at(result_tex, 50, 50, result_color, size, max_w=20)
        res.move_to(r_pt).set_z_index(32)
        scene.play(GrowFromCenter(res), run_time=0.3)
        return res
    return None


def fly_transpose(scene, mob_src, dest_pt, new_tex, new_color=GREEN, arc_angle=-1.1, size=4.6):
    """Fly a copy of mob_src along a curved arc across '=', morph its sign, and flash on landing."""
    start = mob_src.get_center()
    dest = np.array(dest_pt)
    flyer = mob_src.copy().set_color(AMBER).set_z_index(30)
    target = scene.tex_at(new_tex, 50, 50, new_color, size, max_w=26)
    target.move_to(dest).set_z_index(30)

    scene.play(
        Indicate(mob_src, color=AMBER, scale_factor=1.18),
        run_time=0.25,
    )
    scene.play(
        FadeOut(mob_src),
        MoveAlongPath(flyer, ArcBetweenPoints(start, dest, angle=arc_angle)),
        run_time=0.62,
    )
    scene.play(
        ReplacementTransform(flyer, target),
        Flash(dest, color=new_color, line_length=0.22, num_lines=8, flash_radius=0.18),
        run_time=0.36,
    )
    return target


def shatter_ring(scene, ring_mob, flash_color=AMBER):
    """Pulse a concentric shell ring, then burst it outward with sparks."""
    c = ring_mob.get_center()
    r = getattr(ring_mob, "radius", 0.6)
    scene.play(Indicate(ring_mob, color=flash_color, scale_factor=1.05), run_time=0.22)
    scene.play(
        ring_mob.animate.scale(1.32).set_stroke(opacity=0).set_fill(opacity=0),
        Flash(c, color=flash_color, line_length=0.22, num_lines=12, flash_radius=r * 1.02),
        run_time=0.38,
    )
    scene.remove(ring_mob)
