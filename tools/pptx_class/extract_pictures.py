"""Save every picture on the slides, cropped as PowerPoint shows it.

    python -X utf8 tools/pptx_class/extract_pictures.py <deck.pptx> <scene.json> <out_dir>

Writes <out_dir>/sN_<id>.png plus pictures.json (slide box in points and the
pixel size), so the exam screenshots can be retyped and their figures redrawn.
"""

import io
import json
import sys
import zipfile
from pathlib import Path

from PIL import Image


def main(src, scene_path, out_dir):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    z = zipfile.ZipFile(src)
    scene = json.loads(Path(scene_path).read_text(encoding="utf-8"))
    index = {}
    for s in scene["slides"]:
        for it in s["items"]:
            if it["kind"] != "picture":
                continue
            im = Image.open(io.BytesIO(z.read("ppt/media/" + it["image"]))).convert("RGBA")
            l, t, r, b = it["crop"]
            W, H = im.size
            box = (round(l * W), round(t * H), round(W - r * W), round(H - b * H))
            im = im.crop(box)
            name = f"s{s['n']}_{it['id']}.png"
            im.save(out / name)
            a, _, _, d, e, f = it["m"]
            index[name] = {"slide": s["n"], "id": it["id"], "image": it["image"], "box": [round(e, 2), round(f, 2), round(it["w"], 2), round(it["h"], 2)],
                           "px": list(im.size)}
    (out / "pictures.json").write_text(json.dumps(index, indent=1), encoding="utf-8")
    print(len(index), "pictures")


if __name__ == "__main__":
    main(*sys.argv[1:4])
