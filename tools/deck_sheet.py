"""Contact sheet of a manim-slides scene: the last frame of every click, three to a row.

    python -X utf8 tools/deck_sheet.py <slides-folder> <Scene> [<Scene> ...]

<slides-folder> is the `slides` folder manim-slides writes beside the render. Each sheet is saved
as <slides-folder>/../sheets/<Scene>.png.
"""

import json
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw

W = 480


def main():
    folder = Path(sys.argv[1])
    out = folder.parent / "sheets"
    out.mkdir(exist_ok=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    for scene in sys.argv[2:]:
        slides = json.loads((folder / f"{scene}.json").read_text(encoding="utf-8"))["slides"]
        frames = []
        for k, s in enumerate(slides):
            png = out / f"_{scene}_{k}.png"
            # -update keeps overwriting one image, so it ends on the last frame however short the clip.
            subprocess.run([ffmpeg, "-v", "error", "-y", "-i", str(folder.parent / s["file"]),
                            "-vf", f"scale={W}:-2", "-update", "1", str(png)], check=True)
            frames.append(Image.open(png).convert("RGB"))
            png.unlink()
        h = frames[0].height
        rows = (len(frames) + 2) // 3
        sheet = Image.new("RGB", (3 * W + 8, rows * (h + 4) + 4), "#444")
        for k, f in enumerate(frames):
            x, y = 4 + (k % 3) * (W + 2), 4 + (k // 3) * (h + 4)
            sheet.paste(f, (x, y))
            ImageDraw.Draw(sheet).text((x + 6, y + 4), str(k + 1), fill="#ff0")
        sheet.save(out / f"{scene}.png")
        print(out / f"{scene}.png", len(frames), "clicks")


if __name__ == "__main__":
    main()
