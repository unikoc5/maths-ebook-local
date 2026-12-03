"""Build and publish the JM30 JM31 Intensive probability class deck.

    python -X utf8 tools/build_jm3031_deck.py [--workers 4] [-r 1920,1080] [--no-publish] [scene ...]

Renders tools/manim/jm3031_deck.py (manim-slides scenes) in books/jm3031/reference/class/deck,
which is gitignored, converts them with `manim-slides convert` into one offline HTML deck, then
copies index.html and index_assets/ to books/jm3031/class/deck/ and cuts one thumbnail per slide
(the last frame of its last click) into books/jm3031/class/thumbs/. Naming scenes re-renders only
those; the deck is always converted from every scene. Bump CACHE in sw.js after publishing.
"""

import argparse
import os
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "manim"))
from jm3031_deck import DECK  # noqa: E402

BUILD = ROOT / "books" / "jm3031" / "reference" / "class" / "deck"
OUT = ROOT / "books" / "jm3031" / "class"
SCRIPT = ROOT / "tools" / "manim" / "jm3031_deck.py"
SECTION = re.compile(r'<section[^>]*data-background-video="([^"]+)"[\s\S]*?<aside class="notes"[^>]*>Slide (\d+)/(\d+):')


def run(cmd, log):
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    with open(log, "w", encoding="utf-8") as fh:
        return subprocess.run(cmd, cwd=BUILD, env=env, stdout=fh, stderr=subprocess.STDOUT).returncode


def publish():
    import imageio_ffmpeg

    shutil.rmtree(OUT / "deck", ignore_errors=True)
    (OUT / "deck").mkdir(parents=True)
    shutil.copy2(BUILD / "index.html", OUT / "deck" / "index.html")
    shutil.copytree(BUILD / "index_assets", OUT / "deck" / "index_assets")
    last = {}
    for video, slide, total in SECTION.findall((OUT / "deck" / "index.html").read_text(encoding="utf-8")):
        last[int(slide)] = video
    if sorted(last) != list(range(1, len(DECK) + 1)):
        raise SystemExit(f"deck notes name slides {sorted(last)}, expected 1..{len(DECK)}")
    shutil.rmtree(OUT / "thumbs", ignore_errors=True)
    (OUT / "thumbs").mkdir()
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    for slide, video in last.items():
        thumb = OUT / "thumbs" / f"S{slide:02d}.jpg"
        subprocess.run([ffmpeg, "-v", "error", "-y", "-sseof", "-0.1", "-i", str(OUT / "deck" / video),
                        "-frames:v", "1", "-vf", "scale=384:-2", "-q:v", "4", str(thumb)], check=True)
    files = [f for f in (OUT / "deck").rglob("*") if f.is_file()]
    print(f"{len(last)} thumbnails, deck {len(files)} files, {sum(f.stat().st_size for f in files) / 2**20:.1f} MB -> {OUT}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("-r", "--resolution", default="1920,1080")
    ap.add_argument("--no-publish", action="store_true")
    ap.add_argument("scenes", nargs="*")
    args = ap.parse_args()
    BUILD.mkdir(parents=True, exist_ok=True)
    todo = args.scenes or DECK
    batches = [todo[k::args.workers] for k in range(args.workers) if todo[k::args.workers]]

    # One media folder per worker: workers sharing a text cache race on the same files.
    def render(scenes, k):
        cmd = [sys.executable, "-X", "utf8", "-m", "manim", "render", "-r", args.resolution, "--fps", "30",
               "--media_dir", f"media{k}", "--progress_bar", "none", "-v", "WARNING", str(SCRIPT), *scenes]
        code = run(cmd, BUILD / f"render{k}.log")
        print(f"worker {k}: {' '.join(scenes)} -> exit {code}", flush=True)
        return code

    with ThreadPoolExecutor(len(batches)) as pool:
        if any(pool.map(render, batches, range(len(batches)))):
            sys.exit(f"render failed; see {BUILD}/render*.log")
    # manim-slides names assets by content hash and keeps old files, so start the HTML afresh.
    shutil.rmtree(BUILD / "index_assets", ignore_errors=True)
    (BUILD / "index.html").unlink(missing_ok=True)
    cmd = [sys.executable, "-X", "utf8", "-m", "manim_slides", "convert", "--to", "html", "--offline",
           "-ctitle=JM30 + JM31 Intensive: Probability", "-cprogress=true", "-chash=true", "-ccontrols=true",
           "-cbackground_color=#0f172a", *DECK, "index.html"]
    code = run(cmd, BUILD / "convert.log")
    print("convert -> exit", code)
    if code:
        sys.exit(f"convert failed; see {BUILD / 'convert.log'}")
    if not args.no_publish:
        publish()


if __name__ == "__main__":
    main()
