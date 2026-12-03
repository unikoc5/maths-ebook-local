"""Ask PowerPoint where each text box and ink stroke actually lands on the slide.

    python -X utf8 tools/pptx_class/measure_leaves.py <deck.pptx> <scene.json> <out.json> [slide ...]

Each leaf (inside groups too) is exported alone, on black and on white, and the
box of its visible pixels is recorded in 1920 x 1080 pixels. The Manim builder
uses these boxes to place XeLaTeX text and ink exactly where PowerPoint draws
them. Works on a private copy of the deck.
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
KINDS = {"text", "shape+text", "ink"}


def export(slide, path):
    slide.Export(str(path), "PNG", W, H)
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.float32)


def background(slide, rgb):
    slide.FollowMasterBackground = False
    slide.Background.Fill.Solid()
    slide.Background.Fill.ForeColor.RGB = rgb


def leaves(shape, top, out):
    if shape.Type == 6:
        for k in range(1, shape.GroupItems.Count + 1):
            child = shape.GroupItems(k)
            out[child.Id] = (top, child)
    else:
        out[shape.Id] = (top, shape)


def main(src, scene_path, dest, only):
    scene = json.loads(Path(scene_path).read_text(encoding="utf-8"))
    result = json.loads(Path(dest).read_text(encoding="utf-8")) if Path(dest).exists() else {}
    work = Path(tempfile.mkdtemp()) / "measure.pptx"
    shutil.copy(src, work)
    tmp = work.with_suffix(".png")
    pythoncom.CoInitialize()
    app = win32com.client.Dispatch("PowerPoint.Application")
    pres = app.Presentations.Open(str(work), False, False, False)
    try:
        for info in scene["slides"]:
            n = info["n"]
            if only and n not in only:
                continue
            sl = pres.Slides(n)
            sl.DisplayMasterShapes = False
            tops = [sl.Shapes(k) for k in range(1, sl.Shapes.Count + 1)]
            index = {}
            for t in tops:
                leaves(t, t, index)
            for t in tops:
                t.Visible = False
            boxes = {}
            for item in info["items"]:
                if item["kind"] not in KINDS or item["id"] not in index:
                    continue
                top, leaf = index[item["id"]]
                top.Visible = True
                siblings = []
                if top.Type == 6:
                    for k in range(1, top.GroupItems.Count + 1):
                        g = top.GroupItems(k)
                        if g.Id != leaf.Id and g.Visible:
                            g.Visible = False
                            siblings.append(g)
                background(sl, 0x000000)
                black = export(sl, tmp)
                background(sl, 0xFFFFFF)
                white = export(sl, tmp)
                for g in siblings:
                    g.Visible = True
                top.Visible = False
                alpha = 1.0 - (white - black).mean(axis=2) / 255.0
                ys, xs = np.nonzero(alpha > 0.25)
                if len(xs):
                    boxes[str(item["id"])] = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
            result[str(n)] = boxes
            Path(dest).write_text(json.dumps(result, indent=0), encoding="utf-8")
            print(f"slide {n}: {len(boxes)} boxes", flush=True)
    finally:
        pres.Close()


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3], {int(a) for a in sys.argv[4:]})
