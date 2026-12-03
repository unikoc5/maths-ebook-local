"""Cut every slide of a PowerPoint deck into the layers its animations need.

    python -X utf8 tools/pptx_class/export_layers.py <deck.pptx> <timeline.json> <out_dir> [slide ...]

Each animated top-level shape becomes its own transparent PNG. Runs of static
shapes between them, in z-order, are merged into one PNG each, and the bottom
run is flattened into the opaque background. Transparency comes from exporting
the same shapes on black and on white: alpha = 1 - (white - black), colour =
black / alpha. Everything is exported at 2 px per point (1920 x 1080), and
<out_dir>/slideN/layers.json records where each crop sits.

Works on a private copy, so the original deck is never touched.
"""

import json
import shutil
import sys
import tempfile
from pathlib import Path

import numpy as np
import pythoncom
import win32com.client
from PIL import Image

W, H = 1920, 1080
SCALE = 2


def export(slide, path):
    slide.Export(str(path), "PNG", W, H)
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.float32)


def set_background(slide, rgb):
    slide.FollowMasterBackground = False
    slide.Background.Fill.Solid()
    slide.Background.Fill.ForeColor.RGB = rgb


def matte(black, white):
    alpha = 1.0 - (white - black).mean(axis=2) / 255.0
    alpha = np.clip(alpha, 0.0, 1.0)
    safe = np.where(alpha > 1e-3, alpha, 1.0)[..., None]
    colour = np.clip(black / safe, 0, 255)
    rgba = np.dstack([colour, alpha * 255.0]).round().astype(np.uint8)
    rgba[alpha * 255.0 < 1.0] = 0
    return rgba


def crop(rgba):
    ys, xs = np.nonzero(rgba[..., 3])
    if not len(xs):
        return None
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    return int(x0), int(y0), rgba[y0:y1, x0:x1]


def plan_layers(shapes, animated):
    """Group top-level shapes, in z-order, into background / static / animated layers."""
    layers, run = [], []
    for s in sorted(shapes, key=lambda s: s["z"]):
        if s["id"] in animated:
            if run:
                layers.append({"kind": "static", "ids": run})
                run = []
            layers.append({"kind": "anim", "ids": [s["id"]]})
        else:
            run.append(s["id"])
    if run:
        layers.append({"kind": "static", "ids": run})
    if layers and layers[0]["kind"] == "static":
        layers[0]["kind"] = "background"
    else:
        layers.insert(0, {"kind": "background", "ids": []})
    return layers


def export_slide(sl, info, out):
    out.mkdir(parents=True, exist_ok=True)
    shapes = {s.Id: s for s in sl.Shapes}
    was_visible = {i: bool(s.Visible) for i, s in shapes.items()}
    animated = {e["shape_id"] for e in info["effects"]}
    layers = plan_layers(info["shapes"], animated)
    tmp = out / "_tmp.png"

    def show(ids):
        keep = set(ids)
        for i, s in shapes.items():
            s.Visible = bool(was_visible[i] and i in keep)

    show(list(shapes))
    Image.fromarray(export(sl, tmp).astype(np.uint8)).save(out / "final.png")

    show(layers[0]["ids"])
    bg = export(sl, tmp).astype(np.uint8)
    Image.fromarray(bg).save(out / "layer00.png")
    manifest = [{"file": "layer00.png", "kind": "background", "ids": layers[0]["ids"], "x": 0, "y": 0, "w": W, "h": H}]

    sl.DisplayMasterShapes = False
    for k, layer in enumerate(layers[1:], 1):
        show(layer["ids"])
        set_background(sl, 0x000000)
        black = export(sl, tmp)
        set_background(sl, 0xFFFFFF)
        white = export(sl, tmp)
        cut = crop(matte(black, white))
        entry = {"kind": layer["kind"], "ids": layer["ids"]}
        if cut is None:
            entry.update(file=None, x=0, y=0, w=0, h=0)
        else:
            x, y, img = cut
            name = f"layer{k:02d}.png"
            Image.fromarray(img).save(out / name)
            entry.update(file=name, x=x, y=y, w=img.shape[1], h=img.shape[0])
        if layer["kind"] == "anim":
            s = next(s for s in info["shapes"] if s["id"] == layer["ids"][0])
            entry["name"] = s["name"]
            entry["box"] = [round(v * SCALE, 1) for v in s["box"]]
        manifest.append(entry)
    tmp.unlink(missing_ok=True)
    (out / "layers.json").write_text(json.dumps(manifest, indent=1, ensure_ascii=False), encoding="utf-8")
    return len(manifest)


def main(src, timeline, out_dir, only):
    deck = json.loads(Path(timeline).read_text(encoding="utf-8"))
    work = Path(tempfile.mkdtemp()) / "layers.pptx"
    shutil.copy(src, work)
    pythoncom.CoInitialize()
    app = win32com.client.Dispatch("PowerPoint.Application")
    pres = app.Presentations.Open(str(work), False, False, False)
    try:
        for info in deck["slides"]:
            n = info["n"]
            if only and n not in only:
                continue
            count = export_slide(pres.Slides(n), info, Path(out_dir).resolve() / f"slide{n}")
            print(f"slide {n}: {count} layers", flush=True)
    finally:
        pres.Close()


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3], {int(a) for a in sys.argv[4:]})
