"""Read a PowerPoint deck's XML into drawable pieces, for rebuilding it in Manim.

    python -X utf8 tools/pptx_class/pptx_scene.py <deck.pptx> <out.json>

Every leaf shape becomes one entry, in z-order, with a 2x3 matrix that maps its
own box (0..w, 0..h, in points) onto the 960 x 540 pt slide, and what it draws:
text runs (equations included), preset geometry, freeform paths, ink strokes
or a picture. Theme colours, line styles and placeholder text styles are
resolved, so the builder only needs plain colours and sizes.
"""

import colorsys
import json
import math
import re
import sys
import zipfile
from pathlib import PurePosixPath

from lxml import etree

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
    "p14": "http://schemas.microsoft.com/office/powerpoint/2010/main",
    "a14": "http://schemas.microsoft.com/office/drawing/2010/main",
    "m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
    "inkml": "http://www.w3.org/2003/InkML",
    "rel": "http://schemas.openxmlformats.org/package/2006/relationships",
}
EMU = 12700.0
ANG = 60000.0


def q(tag):
    pre, name = tag.split(":")
    return "{%s}%s" % (NS[pre], name)


def local(el):
    return etree.QName(el).localname


# ---------------------------------------------------------------- matrices

def mat_mul(m, n):
    a, b, c, d, e, f = m
    a2, b2, c2, d2, e2, f2 = n
    return (a * a2 + c * b2, b * a2 + d * b2, a * c2 + c * d2, b * c2 + d * d2, a * e2 + c * f2 + e, b * e2 + d * f2 + f)


def translate(x, y):
    return (1, 0, 0, 1, x, y)


def scale(sx, sy):
    return (sx, 0, 0, sy, 0, 0)


def rotate(deg):
    r = math.radians(deg)
    return (math.cos(r), math.sin(r), -math.sin(r), math.cos(r), 0, 0)


IDENTITY = (1, 0, 0, 1, 0, 0)


def xfrm_parts(x):
    off, ext = x.find("a:off", NS), x.find("a:ext", NS)
    box = [int(off.get("x")) / EMU, int(off.get("y")) / EMU, int(ext.get("cx")) / EMU, int(ext.get("cy")) / EMU]
    return box, int(x.get("rot", 0)) / ANG, x.get("flipH") == "1", x.get("flipV") == "1"


def frame_matrix(box, rot, fh, fv):
    """Local box coordinates (0..w, 0..h) to parent coordinates."""
    x, y, w, h = box
    m = translate(x + w / 2, y + h / 2)
    m = mat_mul(m, rotate(rot))
    m = mat_mul(m, scale(-1 if fh else 1, -1 if fv else 1))
    return mat_mul(m, translate(-w / 2, -h / 2))


# ---------------------------------------------------------------- package

class Package:
    def __init__(self, path):
        self.z = zipfile.ZipFile(path)

    def xml(self, name):
        return etree.fromstring(self.z.read(name))

    def rels(self, name):
        p = PurePosixPath(name)
        rel = p.parent / "_rels" / (p.name + ".rels")
        try:
            root = self.xml(str(rel))
        except KeyError:
            return {}
        out = {}
        for r in root:
            target = r.get("Target")
            if r.get("TargetMode") == "External":
                continue
            out[r.get("Id")] = str(PurePosixPath(*_norm((p.parent / target).parts)))
        return out


def _norm(parts):
    out = []
    for s in parts:
        if s == "..":
            out.pop()
        else:
            out.append(s)
    return out


# ---------------------------------------------------------------- theme / colour

class Theme:
    def __init__(self, pkg, master_name):
        mrels = pkg.rels(master_name)
        theme_name = next(v for v in mrels.values() if "theme/" in v)
        t = pkg.xml(theme_name)
        self.scheme = {}
        for el in t.find(".//a:clrScheme", NS):
            c = el[0]
            self.scheme[local(el)] = c.get("lastClr") if local(c) == "sysClr" else c.get("val")
        self.major = t.find(".//a:majorFont/a:latin", NS).get("typeface")
        self.minor = t.find(".//a:minorFont/a:latin", NS).get("typeface")
        self.ln_widths = [int(ln.get("w", 9525)) / EMU for ln in t.find(".//a:lnStyleLst", NS)]
        master = pkg.xml(master_name)
        cm = master.find("p:clrMap", NS)
        self.clr_map = dict(cm.attrib)
        self.master = master


def _hex(rgb):
    return "#%02X%02X%02X" % tuple(max(0, min(255, round(v * 255))) for v in rgb)


def _srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def _lin_to_srgb(c):
    return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def resolve_color(el, theme, ph=None):
    """el is srgbClr / schemeClr / sysClr / prstClr. Returns (hex, alpha)."""
    tag = local(el)
    if tag == "srgbClr":
        base = el.get("val")
    elif tag == "sysClr":
        base = el.get("lastClr")
    elif tag == "prstClr":
        base = {"black": "000000", "white": "FFFFFF", "red": "FF0000"}.get(el.get("val"), "000000")
    elif tag == "schemeClr":
        val = el.get("val")
        if val == "phClr":
            if ph is None:
                return None
            base, alpha0 = ph
            base = base.lstrip("#")
        else:
            val = theme.clr_map.get(val, val)
            base = theme.scheme[val]
    else:
        return None
    rgb = [int(base[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    alpha = 1.0
    for mod in el:
        if not isinstance(mod.tag, str):
            continue
        name, v = local(mod), int(mod.get("val", 0)) / 100000
        if name in ("lumMod", "lumOff"):
            h, l, s = colorsys.rgb_to_hls(*rgb)
            l = l * v if name == "lumMod" else l + v
            rgb = list(colorsys.hls_to_rgb(h, max(0, min(1, l)), s))
        elif name == "shade":
            rgb = [_lin_to_srgb(_srgb_to_lin(c) * v) for c in rgb]
        elif name == "tint":
            rgb = [_lin_to_srgb(_srgb_to_lin(c) * v + (1 - v)) for c in rgb]
        elif name == "satMod":
            h, l, s = colorsys.rgb_to_hls(*rgb)
            rgb = list(colorsys.hls_to_rgb(h, l, max(0, min(1, s * v))))
        elif name == "alpha":
            alpha = v
    return _hex(rgb), alpha


def color_child(container, theme, ph=None):
    for c in container:
        if isinstance(c.tag, str) and local(c) in ("srgbClr", "schemeClr", "sysClr", "prstClr"):
            return resolve_color(c, theme, ph)
    return None


def fill_of(parent, theme, ph=None):
    """'none', a colour tuple, or None when the element says nothing."""
    if parent is None:
        return None
    for c in parent:
        if not isinstance(c.tag, str):
            continue
        n = local(c)
        if n == "noFill":
            return "none"
        if n == "solidFill":
            return color_child(c, theme, ph)
        if n == "gradFill":
            stop = c.find(".//a:gs", NS)
            return color_child(stop, theme, ph) if stop is not None else None
    return None


# ---------------------------------------------------------------- styles

def style_refs(sp, theme):
    st = sp.find("p:style", NS)
    out = {"fill": None, "line": None, "font": None}
    if st is None:
        return out
    lr, fr, fo = st.find("a:lnRef", NS), st.find("a:fillRef", NS), st.find("a:fontRef", NS)
    if lr is not None and int(lr.get("idx")) > 0:
        col = color_child(lr, theme)
        out["line"] = {"color": col, "w": theme.ln_widths[int(lr.get("idx")) - 1]}
    if fr is not None and int(fr.get("idx")) > 0:
        out["fill"] = color_child(fr, theme)
    if fo is not None:
        out["font"] = color_child(fo, theme)
    return out


def line_of(sppr, refs, theme):
    ln = sppr.find("a:ln", NS) if sppr is not None else None
    base = refs["line"]
    if ln is None:
        return base and {"color": base["color"], "w": base["w"], "dash": None}
    f = fill_of(ln, theme)
    if f == "none":
        return None
    color = f or (base and base["color"])
    if color is None:
        return None
    w = int(ln.get("w")) / EMU if ln.get("w") else (base["w"] if base else 0.75)
    dash = ln.find("a:prstDash", NS)
    return {"color": color, "w": w, "dash": None if dash is None or dash.get("val") == "solid" else dash.get("val"),
            "cap": ln.get("cap")}


def glow_of(sppr, theme):
    if sppr is None:
        return None
    g = sppr.find("a:effectLst/a:glow", NS)
    if g is None or not g.get("rad"):
        return None
    return {"rad": int(g.get("rad")) / EMU, "color": color_child(g, theme)}


# ---------------------------------------------------------------- geometry

def prst_geometry(geom, w, h):
    """Return a list of subpaths; each is dict(points, closed, fill, stroke)."""
    prst = geom.get("prst")
    adj = {gd.get("name"): int(gd.get("fmla").split()[1]) for gd in geom.findall("a:avLst/a:gd", NS)}
    if prst == "rect":
        return [{"pts": [[0, 0], [w, 0], [w, h], [0, h]], "closed": True, "fill": True, "stroke": True}]
    if prst in ("line", "straightConnector1"):
        return [{"pts": [[0, 0], [w, h]], "closed": False, "fill": False, "stroke": True}]
    if prst == "bentConnector3":
        x1 = w * adj.get("adj1", 50000) / 100000
        return [{"pts": [[0, 0], [x1, 0], [x1, h], [w, h]], "closed": False, "fill": False, "stroke": True}]
    if prst == "ellipse":
        pts = [[w / 2 + w / 2 * math.cos(t), h / 2 + h / 2 * math.sin(t)] for t in [2 * math.pi * k / 96 for k in range(96)]]
        return [{"pts": pts, "closed": True, "fill": True, "stroke": True}]
    if prst == "arc":
        st = adj.get("adj1", 16200000) / ANG
        en = adj.get("adj2", 0) / ANG
        sw = (en - st) % 360 or 360
        pts = arc_points(w / 2, h / 2, w / 2, h / 2, st, sw)
        pie = [[w / 2, h / 2]] + pts
        return [{"pts": pie, "closed": True, "fill": True, "stroke": False},
                {"pts": pts, "closed": False, "fill": False, "stroke": True}]
    raise ValueError(f"unsupported preset {prst}")


def arc_points(cx, cy, rx, ry, st, sw, n=None):
    """OOXML arcs use visual angles (clockwise, y down)."""
    n = n or max(8, int(abs(sw) / 3))
    out = []
    for k in range(n + 1):
        phi = math.radians(st + sw * k / n)
        t = math.atan2(rx * math.sin(phi), ry * math.cos(phi))
        out.append([cx + rx * math.cos(t), cy + ry * math.sin(t)])
    return out


def cust_geometry(geom, w, h):
    guides = {"w": w * EMU, "h": h * EMU}

    def val(s):
        try:
            return float(s)
        except ValueError:
            return guides[s]

    for gd in geom.findall("a:gdLst/a:gd", NS):
        f = gd.get("fmla").split()
        args = [val(a) for a in f[1:]]
        op = f[0]
        if op == "val":
            guides[gd.get("name")] = args[0]
        elif op == "*/":
            guides[gd.get("name")] = args[0] * args[1] / args[2]
        elif op == "+-":
            guides[gd.get("name")] = args[0] + args[1] - args[2]
        elif op == "+/":
            guides[gd.get("name")] = (args[0] + args[1]) / args[2]
    out = []
    for path in geom.findall("a:pathLst/a:path", NS):
        pw = float(path.get("w", w * EMU)) or 1
        ph = float(path.get("h", h * EMU)) or 1
        sx, sy = w / pw, h / ph
        fill = path.get("fill") != "none"
        stroke = path.get("stroke") != "0"
        cur, sub = None, []

        def pt(e):
            return [val(e.get("x")) * sx, val(e.get("y")) * sy]

        def flush(closed):
            nonlocal cur
            if cur and len(cur) > 1:
                sub.append({"pts": cur, "closed": closed, "fill": fill, "stroke": stroke})
            cur = None

        for cmd in path:
            n = local(cmd)
            if n == "moveTo":
                flush(False)
                cur = [pt(cmd[0])]
            elif n == "lnTo":
                cur.append(pt(cmd[0]))
            elif n == "cubicBezTo":
                p0 = cur[-1]
                p1, p2, p3 = (pt(c) for c in cmd)
                for k in range(1, 13):
                    t = k / 12
                    cur.append([(1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i] for i in (0, 1)])
            elif n == "quadBezTo":
                p0 = cur[-1]
                p1, p2 = (pt(c) for c in cmd)
                for k in range(1, 9):
                    t = k / 8
                    cur.append([(1 - t) ** 2 * p0[i] + 2 * (1 - t) * t * p1[i] + t * t * p2[i] for i in (0, 1)])
            elif n == "arcTo":
                wr, hr = val(cmd.get("wR")) * sx, val(cmd.get("hR")) * sy
                st, sw = val(cmd.get("stAng")) / ANG, val(cmd.get("swAng")) / ANG
                p0 = cur[-1]
                t0 = math.atan2(wr * math.sin(math.radians(st)), hr * math.cos(math.radians(st)))
                cx, cy = p0[0] - wr * math.cos(t0), p0[1] - hr * math.sin(t0)
                cur.extend(arc_points(cx, cy, wr, hr, st, sw)[1:])
            elif n == "close":
                flush(True)
        flush(False)
        out.extend(sub)
    return out


# ---------------------------------------------------------------- text

def rpr_dict(rpr, theme):
    """Only the properties this run sets."""
    if rpr is None:
        return {}
    d = {}
    if rpr.get("sz"):
        d["sz"] = int(rpr.get("sz")) / 100
    for k in ("b", "i"):
        if rpr.get(k) is not None:
            d[k] = rpr.get(k) == "1"
    if rpr.get("u") and rpr.get("u") != "none":
        d["u"] = True
    if rpr.get("baseline"):
        d["baseline"] = int(rpr.get("baseline")) / 100000
    if rpr.get("spc"):
        d["spc"] = int(rpr.get("spc")) / 100
    f = fill_of(rpr, theme)
    if f is not None:
        d["color"] = f
    ln = rpr.find("a:ln", NS)
    if ln is not None:
        lf = fill_of(ln, theme)
        d["outline"] = None if lf in (None, "none") else {"color": lf, "w": int(ln.get("w", 9525)) / EMU}
    glow = rpr.find("a:effectLst/a:glow", NS)
    if glow is not None and glow.get("rad"):
        d["glow"] = {"rad": int(glow.get("rad")) / EMU, "color": color_child(glow, theme)}
    hl = rpr.find("a:highlight", NS)
    if hl is not None:
        d["highlight"] = color_child(hl, theme)
    latin = rpr.find("a:latin", NS)
    if latin is not None:
        tf = latin.get("typeface")
        d["font"] = theme.major if tf.startswith("+mj") else theme.minor if tf.startswith("+mn") else tf
    return d


def level_defaults(lst, theme, lvl=1):
    """pPr / defRPr from a lstStyle-like element (lvl1pPr)."""
    if lst is None:
        return {}, {}
    p = lst.find(f"a:lvl{lvl}pPr", NS)
    if p is None:
        return {}, {}
    return para_props(p), rpr_dict(p.find("a:defRPr", NS), theme)


def para_props(p):
    """Alignment, indents, spacing and bullet of an a:pPr or a:lvlNpPr."""
    ppr = {k: v for k, v in p.attrib.items() if k in ("algn", "marL", "indent")}
    ls = p.find("a:lnSpc/a:spcPct", NS)
    if ls is not None:
        ppr["lnSpc"] = int(ls.get("val")) / 100000
    sb = p.find("a:spcBef/a:spcPts", NS)
    if sb is not None:
        ppr["spcBef"] = int(sb.get("val")) / 100
    if p.find("a:buNone", NS) is not None:
        ppr["bu"] = ""
    bc = p.find("a:buChar", NS)
    if bc is not None:
        ppr["bu"] = bc.get("char")
    bf = p.find("a:buFont", NS)
    if bf is not None:
        ppr["buFont"] = bf.get("typeface")
    return ppr


class TextStyles:
    """Placeholder inheritance: master txStyles, then layout and master placeholders."""

    def __init__(self, pkg, theme):
        self.pkg, self.theme = pkg, theme
        pres = pkg.xml("ppt/presentation.xml")
        levels = lambda lst: {lvl: level_defaults(lst, theme, lvl) for lvl in range(1, 10)}
        self.default = levels(pres.find("p:defaultTextStyle", NS))
        tx = theme.master.find("p:txStyles", NS)
        self.title = levels(tx.find("p:titleStyle", NS))
        self.body = levels(tx.find("p:bodyStyle", NS))
        self.other = levels(tx.find("p:otherStyle", NS))

    def placeholder_chain(self, ph, layout):
        """Matching placeholder sp elements in the layout and master."""
        out = []
        typ, idx = ph.get("type", "body"), ph.get("idx")
        for doc in (layout, self.theme.master):
            for sp in doc.iter(q("p:sp")):
                p2 = sp.find("p:nvSpPr/p:nvPr/p:ph", NS)
                if p2 is None:
                    continue
                t2 = p2.get("type", "body")
                same = (t2 == typ) or (typ in ("ctrTitle", "title") and t2 in ("ctrTitle", "title")) or (typ == "subTitle" and t2 == "body")
                if same and (doc is not layout or idx is None or p2.get("idx") == idx or t2 == typ):
                    out.append(sp)
                    break
        return out


def merge(*ds):
    out = {}
    for d in ds:
        out.update({k: v for k, v in d.items() if v is not None})
    return out


def text_body(sp, theme, styles, chain, font_ref):
    tb = sp.find("p:txBody", NS)
    if tb is None:
        return None
    ph = sp.find("p:nvSpPr/p:nvPr/p:ph", NS)
    if ph is not None:
        base = styles.title if ph.get("type", "body") in ("title", "ctrTitle") else styles.body
    elif sp.find("p:nvSpPr/p:cNvSpPr", NS) is not None and sp.find("p:nvSpPr/p:cNvSpPr", NS).get("txBox") == "1":
        base = styles.default
    else:
        base = styles.other
    body = {}
    for anc in reversed(chain):
        bp = anc.find("p:txBody/a:bodyPr", NS)
        if bp is not None:
            body.update(bp.attrib)
    bp = tb.find("a:bodyPr", NS)
    body.update(bp.attrib)

    def level(lvl):
        ppr0, rpr0 = dict(base[lvl][0]), dict(base[lvl][1])
        if font_ref is not None:
            rpr0["color"] = font_ref
        for lst in [anc.find("p:txBody/a:lstStyle", NS) for anc in reversed(chain)] + [tb.find("a:lstStyle", NS)]:
            p_, r_ = level_defaults(lst, theme, lvl)
            ppr0.update(p_)
            rpr0.update(r_)
        return ppr0, rpr0

    autofit = "sp" if bp.find("a:spAutoFit", NS) is not None else "norm" if bp.find("a:normAutofit", NS) is not None else None
    norm = bp.find("a:normAutofit", NS)
    font_scale = int(norm.get("fontScale", 100000)) / 100000 if norm is not None else 1.0
    out = {
        "ins": [int(body.get(k, d)) / EMU for k, d in (("lIns", 91440), ("tIns", 45720), ("rIns", 91440), ("bIns", 45720))],
        "anchor": body.get("anchor", "t"),
        "wrap": body.get("wrap", "square"),
        "autofit": autofit,
        "font_scale": font_scale,
        "paras": [],
    }
    for p in tb.findall("a:p", NS):
        pp = p.find("a:pPr", NS)
        ppr0, rpr0 = level(int(pp.get("lvl", 0)) + 1 if pp is not None else 1)
        ppr = dict(ppr0)
        if pp is not None:
            ppr.update(para_props(pp))
        runs = []
        for el in p:
            n = local(el)
            if n in ("r", "fld"):
                t = el.find("a:t", NS)
                runs.append(dict(merge(rpr0, rpr_dict(el.find("a:rPr", NS), theme)), text=t.text or "" if t is not None else "", math=False))
            elif n == "br":
                runs.append({"br": True})
            elif n == "m" and el.tag == q("a14:m"):
                for mr in el.iter(q("m:r")):
                    t = mr.find("m:t", NS)
                    runs.append(dict(merge(rpr0, rpr_dict(mr.find("a:rPr", NS), theme)), text=t.text or "", math=True))
        end = rpr_dict(p.find("a:endParaRPr", NS), theme)
        out["paras"].append({"algn": ppr.get("algn", "l"), "lnSpc": ppr.get("lnSpc", 1.0), "spcBef": ppr.get("spcBef", 0),
                             "marL": int(ppr.get("marL", 0)) / EMU, "indent": int(ppr.get("indent", 0)) / EMU,
                             "bu": ppr.get("bu") or None, "buFont": ppr.get("buFont"),
                             "runs": runs, "end": merge(rpr0, end)})
    if not any(r.get("text", "").strip() for para in out["paras"] for r in para["runs"]):
        return None
    return out


# ---------------------------------------------------------------- ink

def parse_trace(text, channels=2):
    """InkML trace: points split by ',', values may carry ! ' " (explicit, 1st and 2nd difference)."""
    pts, prev, vel = [], [0.0] * channels, [0.0] * channels
    mode = ["!"] * channels
    for chunk in text.strip().split(","):
        toks = re.findall(r"[!'\"]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?|\?|\*", chunk)
        vals, k, cur_mode = [], 0, None
        for tok in toks:
            if tok in "!'\"":
                cur_mode = tok
                continue
            if k < channels:
                mode[k] = cur_mode or mode[k] if pts else "!"
                vals.append((float(tok), mode[k]))
                cur_mode = None
                k += 1
        point = []
        for i, (v, m) in enumerate(vals):
            if m == "!" or not pts:
                x = v
                vel[i] = 0.0 if not pts else x - prev[i]
            elif m == "'":
                vel[i] = v
                x = prev[i] + v
            else:
                vel[i] = vel[i] + v
                x = prev[i] + vel[i]
            point.append(x)
        if len(point) < channels:
            continue
        pts.append(point)
        prev = point
    return pts


def ink_strokes(pkg, part):
    root = pkg.xml(part)
    brushes = {}
    for b in root.iter(q("inkml:brush")):
        props = {bp.get("name"): bp.get("value") for bp in b.findall("inkml:brushProperty", NS)}
        units = {bp.get("name"): bp.get("units") for bp in b.findall("inkml:brushProperty", NS)}
        brushes["#" + b.get("{http://www.w3.org/XML/1998/namespace}id")] = {
            "w": float(props.get("width", 0.05)) * (1 if units.get("width") == "cm" else 1),
            "h": float(props.get("height", props.get("width", 0.05))),
            "color": props.get("color", "#000000"),
            "transparency": float(props.get("transparency", 0)) / 255,
            "tip": props.get("tip", "ellipse"),
            "highlighter": props.get("rasterOp") == "maskPen",
        }
    strokes = []
    for t in root.iter(q("inkml:trace")):
        pts = parse_trace(t.text or "")
        strokes.append({"brush": t.get("brushRef"), "pts": pts})
    return strokes, brushes


# ---------------------------------------------------------------- walker

class SlideReader:
    def __init__(self, pkg, theme, styles, n):
        self.pkg, self.theme, self.styles, self.n = pkg, theme, styles, n
        self.name = f"ppt/slides/slide{n}.xml"
        self.root = pkg.xml(self.name)
        self.rels = pkg.rels(self.name)
        layout_name = next(v for v in self.rels.values() if "slideLayouts/" in v)
        self.layout = pkg.xml(layout_name)
        self.items = []

    def run(self):
        tree = self.root.find("p:cSld/p:spTree", NS)
        self.walk(tree, IDENTITY, None)
        return self.items

    def walk(self, container, m, top):
        for el in container:
            if not isinstance(el.tag, str):
                continue
            if el.tag == q("mc:AlternateContent"):
                choice = el.find("mc:Choice", NS)
                for c in choice:
                    if isinstance(c.tag, str):
                        self.one(c, m, top)
                continue
            self.one(el, m, top)

    def one(self, el, m, top):
        n = local(el)
        if n in ("nvGrpSpPr", "grpSpPr", "extLst"):
            return
        if n == "grpSp":
            nv = el.find("p:nvGrpSpPr/p:cNvPr", NS)
            gid = int(nv.get("id"))
            x = el.find("p:grpSpPr/a:xfrm", NS)
            box, rot, fh, fv = xfrm_parts(x)
            cho, che = x.find("a:chOff", NS), x.find("a:chExt", NS)
            cx, cy = int(cho.get("x")) / EMU, int(cho.get("y")) / EMU
            cw, ch = int(che.get("cx")) / EMU or 1, int(che.get("cy")) / EMU or 1
            gm = mat_mul(m, frame_matrix(box, rot, fh, fv))
            gm = mat_mul(gm, scale(box[2] / cw if cw else 1, box[3] / ch if ch else 1))
            gm = mat_mul(gm, translate(-cx, -cy))
            self.walk(el, gm, top if top is not None else gid)
            return
        if n == "sp":
            self.shape(el, m, top)
        elif n == "cxnSp":
            self.shape(el, m, top, connector=True)
        elif n == "pic":
            self.picture(el, m, top)
        elif n == "contentPart":
            self.ink(el, m, top)
        else:
            print(f"slide {self.n}: skipped {n}", file=sys.stderr)

    def base(self, el, nv, m, top, box, rot, fh, fv, kind):
        sid = int(nv.get("id"))
        return {"id": sid, "top": top if top is not None else sid, "name": nv.get("name"), "kind": kind,
                "hidden": nv.get("hidden") == "1",
                "w": box[2], "h": box[3], "m": list(mat_mul(m, frame_matrix(box, rot, fh, fv))),
                "rot": rot, "flipH": fh, "flipV": fv}

    def shape(self, el, m, top, connector=False):
        nv = el.find("p:nvCxnSpPr/p:cNvPr" if connector else "p:nvSpPr/p:cNvPr", NS)
        sppr = el.find("p:spPr", NS)
        x = sppr.find("a:xfrm", NS)
        chain = []
        ph = el.find("p:nvSpPr/p:nvPr/p:ph", NS)
        if ph is not None:
            chain = self.styles.placeholder_chain(ph, self.layout)
        if x is None:
            for anc in chain:
                x = anc.find("p:spPr/a:xfrm", NS)
                if x is not None:
                    break
        if x is None:
            print(f"slide {self.n}: {nv.get('name')} has no position", file=sys.stderr)
            return
        box, rot, fh, fv = xfrm_parts(x)
        item = self.base(el, nv, m, top, box, rot, fh, fv, "shape")
        refs = style_refs(el, self.theme)
        fill = fill_of(sppr, self.theme)
        if fill is None:
            fill = refs["fill"]
        item["fill"] = None if fill in (None, "none") else fill
        item["line"] = line_of(sppr, refs, self.theme)
        item["glow"] = glow_of(sppr, self.theme)
        geom = sppr.find("a:prstGeom", NS)
        cust = sppr.find("a:custGeom", NS)
        if cust is not None:
            item["paths"] = cust_geometry(cust, box[2], box[3])
            item["geom"] = "custom"
        elif geom is not None:
            item["paths"] = prst_geometry(geom, box[2], box[3])
            item["geom"] = geom.get("prst")
        else:
            item["paths"] = prst_geometry(etree.fromstring('<a:prstGeom xmlns:a="%s" prst="rect"/>' % NS["a"]), box[2], box[3])
            item["geom"] = "rect"
        if not connector:
            item["text"] = text_body(el, self.theme, self.styles, chain, refs["font"])
        if item.get("text"):
            item["kind"] = "text" if item["fill"] is None and item["line"] is None else "shape+text"
        elif item["fill"] is None and item["line"] is None:
            return
        self.items.append(item)

    def picture(self, el, m, top):
        nv = el.find("p:nvPicPr/p:cNvPr", NS)
        x = el.find("p:spPr/a:xfrm", NS)
        box, rot, fh, fv = xfrm_parts(x)
        item = self.base(el, nv, m, top, box, rot, fh, fv, "picture")
        blip = el.find("p:blipFill/a:blip", NS)
        item["image"] = self.rels[blip.get(q("r:embed"))].split("/")[-1]
        src = el.find("p:blipFill/a:srcRect", NS)
        item["crop"] = [int(src.get(k, 0)) / 100000 for k in ("l", "t", "r", "b")] if src is not None else [0, 0, 0, 0]
        self.items.append(item)

    def ink(self, el, m, top):
        nv = el.find("p14:nvContentPartPr/p14:cNvPr", NS)
        x = el.find("p14:xfrm", NS)
        box, rot, fh, fv = xfrm_parts(x)
        item = self.base(el, nv, m, top, box, rot, fh, fv, "ink")
        part = self.rels[el.get(q("r:id"))]
        strokes, brushes = ink_strokes(self.pkg, part)
        item["strokes"], item["brushes"], item["part"] = strokes, brushes, part.split("/")[-1]
        self.items.append(item)


def main(src, dest):
    pkg = Package(src)
    pres = pkg.xml("ppt/presentation.xml")
    sz = pres.find("p:sldSz", NS)
    master_name = next(v for v in pkg.rels("ppt/presentation.xml").values() if "slideMasters/" in v)
    theme = Theme(pkg, master_name)
    styles = TextStyles(pkg, theme)
    deck = {"size": [int(sz.get("cx")) / EMU, int(sz.get("cy")) / EMU], "slides": []}
    n_slides = len(pres.findall("p:sldIdLst/p:sldId", NS))
    for n in range(1, n_slides + 1):
        items = SlideReader(pkg, theme, styles, n).run()
        deck["slides"].append({"n": n, "items": items})
        kinds = {}
        for it in items:
            kinds[it["kind"]] = kinds.get(it["kind"], 0) + 1
        print(f"slide {n}: {kinds}")
    with open(dest, "w", encoding="utf-8") as fh:
        json.dump(deck, fh, ensure_ascii=False)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
