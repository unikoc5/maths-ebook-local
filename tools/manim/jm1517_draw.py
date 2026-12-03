"""Drawing kit for redrawing the deck's exam-paper pictures as Manim vectors.

A figure module works in the picture's own pixel coordinates (x right, y down,
as in books/jm1517/reference/class/pictures/<name>.png) and draws onto a Fig,
which maps those pixels onto the picture's box on the slide. The original
picture is only read to measure from (snapping vertices to its lines and
labels to its letters); it is never shown.

    def draw(f):
        A, B, C = f.snap([(120, 40), (20, 250), (300, 240)])
        f.lw = f.stroke_px(A, B)
        f.polygon([A, B, C])
        f.label(r"\Ari\itshape A", (112, 28))

Widths and mark sizes are in picture pixels; text sizes are in slide points.
"""

import json
import math
from pathlib import Path

import numpy as np
from manim import ORIGIN, Tex, VGroup, VMobject
from manim.constants import CapStyleType
from PIL import Image
from scipy import ndimage

import jm1517_native as N

PICS = Path(N.ROOT) / "pictures"
INDEX = json.loads((PICS / "pictures.json").read_text(encoding="utf-8"))
BLACK = "#000000"


class Fig:
    def __init__(self, name, box=None):
        info = INDEX[name]
        self.name = name
        self.x, self.y, self.w, self.h = box or info["box"]
        self.W, self.H = info["px"]
        self.sx, self.sy = self.w / self.W, self.h / self.H
        im = Image.open(PICS / name).convert("RGBA")
        bg = Image.new("RGBA", im.size, "white")
        bg.alpha_composite(im)
        self.gray = np.asarray(bg.convert("L"), dtype=np.float32) / 255
        self.ink = self.gray < 0.55
        self.lw = 2.0
        self.group = VGroup()

    # ---------------------------------------------------------- coordinates

    def pt(self, p):
        """Picture pixel -> slide point."""
        return self.x + p[0] * self.sx, self.y + p[1] * self.sy

    def xy(self, p):
        return N.to_xy(*self.pt(p))

    def px_to_pt(self, v):
        return v * self.sx

    # ---------------------------------------------------------- measuring

    def fit_line(self, a, b, band=5.0, trim=0.15):
        """Least-squares line through the dark pixels near segment a-b (ends trimmed)."""
        a, b = np.array(a, float), np.array(b, float)
        d = b - a
        L = np.linalg.norm(d)
        u = d / L
        nrm = np.array([-u[1], u[0]])
        ys, xs = np.nonzero(self.ink)
        P = np.stack([xs, ys], axis=1).astype(float)
        rel = P - a
        t = rel @ u
        s = rel @ nrm
        keep = (t > trim * L) & (t < (1 - trim) * L) & (np.abs(s) < band)
        Q = P[keep]
        if len(Q) < 8:
            return a, u
        c = Q.mean(axis=0)
        _, _, vt = np.linalg.svd(Q - c)
        dirn = vt[0] if vt[0] @ u > 0 else -vt[0]
        return c, dirn

    def snap(self, pts, lines=None, band=5.0, closed=True):
        """Refine approximate vertices to intersections of the fitted straight lines.

        pts: approximate vertices (picture px). lines: tuples of indices of
        points lying on one straight drawn line, e.g. (0, 1, 2, 3) for A-B-C-D;
        by default consecutive vertices (a closed loop unless closed=False).
        A vertex on one line only is projected onto it.
        """
        pts = [np.array(p, float) for p in pts]
        if lines is None:
            n = len(pts)
            lines = [(i, (i + 1) % n) for i in range(n if closed else n - 1)]
        lines = [tuple(e) for e in lines]
        fitted = {e: self.fit_line(pts[e[0]], pts[e[-1]], band) for e in lines}
        out = []
        for k, p in enumerate(pts):
            inc = [fitted[e] for e in lines if k in e]
            if len(inc) < 2:
                out.append(p if not inc else project(p, *inc[0]))
                continue
            A, rhs = [], []
            for c, dvec in inc:
                nrm = np.array([-dvec[1], dvec[0]])
                A.append(nrm)
                rhs.append(nrm @ c)
            sol, *_ = np.linalg.lstsq(np.array(A), np.array(rhs), rcond=None)
            out.append(sol if np.linalg.norm(sol - p) < 25 else p)
        return [tuple(v) for v in out]

    def stroke_px(self, a, b, band=5.0):
        """Measured thickness (px) of the drawn line near segment a-b."""
        a, b = np.array(a, float), np.array(b, float)
        L = np.linalg.norm(b - a)
        u = (b - a) / L
        nrm = np.array([-u[1], u[0]])
        ys, xs = np.nonzero(self.gray < 0.95)
        rel = np.stack([xs, ys], axis=1) - a
        t, s = rel @ u, rel @ nrm
        keep = (t > 0.3 * L) & (t < 0.7 * L) & (np.abs(s) < band)
        dark = (1 - self.gray[ys[keep], xs[keep]]).sum()
        return dark / (0.4 * L) if keep.any() else 2.0

    def blob(self, guess, radius=18):
        """Box (x0, y0, x1, y1) of the glyph near guess: the connected ink pieces
        smaller than the search window (so lines through it are ignored), merged."""
        if not hasattr(self, "_cc"):
            self._cc, _ = ndimage.label(self.ink, structure=np.ones((3, 3)))
            self._cc_boxes = ndimage.find_objects(self._cc)
        gx, gy = guess
        hits = []
        for k, sl in enumerate(self._cc_boxes):
            ys, xs = sl
            h, w = ys.stop - ys.start, xs.stop - xs.start
            if h > 2 * radius or w > 2 * radius:
                continue
            cx, cy = (xs.start + xs.stop) / 2, (ys.start + ys.stop) / 2
            if abs(cx - gx) <= radius and abs(cy - gy) <= radius:
                hits.append((xs.start, ys.start, xs.stop, ys.stop))
        if not hits:
            return None
        return min(h[0] for h in hits), min(h[1] for h in hits), max(h[2] for h in hits), max(h[3] for h in hits)

    def line_bands(self, x0=0, x1=None, min_gap=3, min_h=4):
        """Rows of text in the picture: list of (y0, y1, xmin, xmax) in pixels."""
        x1 = x1 or self.W
        rows = self.ink[:, x0:x1].any(axis=1)
        bands, start = [], None
        for y, on in enumerate(list(rows) + [False]):
            if on and start is None:
                start = y
            elif not on and start is not None:
                if bands and start - bands[-1][1] < min_gap:
                    bands[-1][1] = y
                else:
                    bands.append([start, y])
                start = None
        out = []
        for a, b in bands:
            if b - a < min_h:
                continue
            cols = np.nonzero(self.ink[a:b, x0:x1].any(axis=0))[0]
            out.append((a, b, x0 + cols.min(), x0 + cols.max() + 1))
        return out

    # ---------------------------------------------------------- drawing

    def add(self, mob):
        self.group.add(mob)
        return mob

    def path(self, pts, closed=False, width=None, color=BLACK, fill=None, opacity=1.0, cap="round"):
        v = VMobject()
        corners = [self.xy(p) for p in pts]
        if closed:
            corners.append(corners[0])
        v.set_points_as_corners(corners)
        width = self.lw if width is None else width
        v.set_stroke(color, width=width * self.sx * N.STROKE_PER_PT)
        v.set_fill(fill or BLACK, opacity=opacity if fill else 0)
        v.cap_style = CapStyleType.ROUND if cap == "round" else CapStyleType.BUTT
        return self.add(v)

    def segment(self, a, b, width=None, color=BLACK):
        return self.path([a, b], width=width, color=color)

    def polygon(self, pts, width=None, color=BLACK, fill=None, opacity=1.0):
        return self.path(pts, closed=True, width=width, color=color, fill=fill, opacity=opacity)

    def ticks(self, a, b, n=1, at=0.5, length=8, gap=4, width=None, color=BLACK):
        """n equal-length marks across segment a-b, centred at fraction `at`."""
        a, b = np.array(a, float), np.array(b, float)
        u = (b - a) / np.linalg.norm(b - a)
        nrm = np.array([-u[1], u[0]])
        mid = a + (b - a) * at
        for k in range(n):
            c = mid + u * gap * (k - (n - 1) / 2)
            self.segment(c - nrm * length / 2, c + nrm * length / 2, width, color)

    def right_angle(self, v, a, b, size=9, width=None, color=BLACK):
        v, a, b = (np.array(p, float) for p in (v, a, b))
        ua = (a - v) / np.linalg.norm(a - v)
        ub = (b - v) / np.linalg.norm(b - v)
        self.path([v + ua * size, v + ua * size + ub * size, v + ub * size], width=width, color=color, cap="butt")

    def angle_arc(self, v, a, b, r=12, n=1, gap=3, width=None, color=BLACK):
        """n concentric arcs at vertex v, from the ray towards a to the ray towards b (shorter way)."""
        v = np.array(v, float)
        t1 = math.atan2(a[1] - v[1], a[0] - v[0])
        t2 = math.atan2(b[1] - v[1], b[0] - v[0])
        sw = (t2 - t1 + math.pi) % (2 * math.pi) - math.pi
        for k in range(n):
            rr = r + k * gap
            pts = [v + rr * np.array([math.cos(t1 + sw * j / 24), math.sin(t1 + sw * j / 24)]) for j in range(25)]
            self.path(pts, width=width, color=color, cap="butt")

    def arrow_mark(self, a, b, at=0.5, size=7, width=None, color=BLACK, filled=True, count=1, gap=6):
        """Parallel-line arrowhead(s) pointing from a to b."""
        a, b = np.array(a, float), np.array(b, float)
        u = (b - a) / np.linalg.norm(b - a)
        nrm = np.array([-u[1], u[0]])
        for k in range(count):
            tip = a + (b - a) * at + u * (size / 2 + gap * (k - (count - 1) / 2))
            back = tip - u * size
            pts = [back + nrm * size * 0.45, tip, back - nrm * size * 0.45]
            if filled:
                self.path(pts, closed=True, width=(width or self.lw) * 0.5, color=color, fill=color)
            else:
                self.path(pts, width=width, color=color)

    def dim_arrow(self, a, b, size=7, width=None, color=BLACK):
        """Dimension line with an arrowhead at each end."""
        self.segment(a, b, width, color)
        self.arrow_mark(b, a, at=1 - size / 2 / np.linalg.norm(np.subtract(b, a)), size=size, width=width, color=color)
        self.arrow_mark(a, b, at=1 - size / 2 / np.linalg.norm(np.subtract(b, a)), size=size, width=width, color=color)

    # ---------------------------------------------------------- text

    def tex(self, body, size_pt=12.0, color=BLACK):
        """One line of raw XeLaTeX (fonts: \\Geo \\TNR \\Ari \\CMath ...), at size_pt."""
        mob = Tex(r"\mbox{\fontsize{%sbp}{%sbp}\selectfont %s}" % (size_pt, size_pt * 1.2, body), tex_template=N.TEX, tex_environment=None)
        mob.scale(N.PT / N.tex_pt(), about_point=ORIGIN)
        mob.set_fill(color, opacity=1).set_stroke(width=0)
        return mob

    def label(self, body, guess, size_pt=None, color=BLACK, radius=16, fit="height"):
        """A label placed on (and sized to) the glyph blob found near guess."""
        box = self.blob(guess, radius)
        mob = self.tex(body, size_pt or 12.0, color)
        if box:
            x0, y0, x1, y1 = box
            if size_pt is None:
                target = (y1 - y0) * self.sy if fit == "height" else (x1 - x0) * self.sx
                cur = (mob.height if fit == "height" else mob.width) / N.PT
                if cur > 0:
                    mob.scale(target / cur)
            mob.move_to(self.xy(((x0 + x1) / 2, (y0 + y1) / 2)))
        else:
            mob.move_to(self.xy(guess))
        return self.add(mob)

    def clusters(self, a, b, xa, xb, col_gap=14):
        """Horizontal pieces of ink in rows a..b separated by at least col_gap px."""
        cols = np.nonzero(self.ink[a:b, xa:xb].any(axis=0))[0] + xa
        out = [[cols[0], cols[0] + 1]]
        for c in cols[1:]:
            if c - out[-1][1] >= col_gap:
                out.append([c, c + 1])
            else:
                out[-1][1] = c + 1
        return [tuple(c) for c in out]

    def text_lines(self, lines, size_pt=12.0, x0=0, x1=None, bands=None, col_gap=14):
        """Retype the picture's text rows, in order; each row is sized and placed on its ink.

        A row is a XeLaTeX string, None (skip that row of ink), or a list of
        strings for pieces separated by tab-sized gaps (>= col_gap px), each
        placed on its own piece of ink. Returns {row index: VGroup}.
        """
        bands = bands or self.line_bands(x0, x1)
        if len(bands) != len(lines):
            raise ValueError(f"{self.name}: {len(bands)} rows of ink, {len(lines)} lines given: {bands}")
        rows = {}
        for k, (body, (a, b, xa, xb)) in enumerate(zip(lines, bands)):
            if body is None:
                continue
            pieces = [body] if isinstance(body, str) else list(body)
            spans = [(xa, xb)] if len(pieces) == 1 else self.clusters(a, b, xa, xb, col_gap)
            if len(spans) != len(pieces):
                raise ValueError(f"{self.name} row {k}: {len(spans)} pieces of ink {spans}, {len(pieces)} given")
            row = VGroup()
            for piece, (pa, pb) in zip(pieces, spans):
                mob = self.tex(piece, size_pt)
                mob.scale((pb - pa) * self.sx * N.PT / mob.width)
                ys = np.nonzero(self.ink[a:b, pa:pb].any(axis=1))[0] + a
                mob.move_to(self.xy(((pa + pb) / 2, (ys.min() + ys.max() + 1) / 2)))
                row.add(mob)
            rows[k] = self.add(row)
        return rows


def project(p, c, d):
    return c + ((np.array(p) - c) @ d) * d
