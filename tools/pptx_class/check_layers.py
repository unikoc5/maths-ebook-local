"""Stack a slide's exported layers and compare them with PowerPoint's own render.

    python -X utf8 tools/pptx_class/check_layers.py <layers_dir> [slide ...]
"""

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image


def composite(folder):
    manifest = json.loads((folder / "layers.json").read_text(encoding="utf-8"))
    canvas = Image.open(folder / manifest[0]["file"]).convert("RGBA")
    for layer in manifest[1:]:
        if layer["file"]:
            canvas.alpha_composite(Image.open(folder / layer["file"]), (layer["x"], layer["y"]))
    return canvas.convert("RGB")


def main(root, only):
    root = Path(root)
    folders = sorted(root.glob("slide*"), key=lambda p: int(p.name[5:]))
    for folder in folders:
        n = int(folder.name[5:])
        if only and n not in only:
            continue
        stacked = composite(folder)
        stacked.save(folder / "stacked.png")
        diff = np.abs(np.asarray(stacked, dtype=np.int16) - np.asarray(Image.open(folder / "final.png").convert("RGB"), dtype=np.int16))
        print(f"slide {n}: mean {diff.mean():.3f}, max {diff.max()}, pixels off by >24: {(diff.max(axis=2) > 24).sum()}")


if __name__ == "__main__":
    main(sys.argv[1], {int(a) for a in sys.argv[2:]})
