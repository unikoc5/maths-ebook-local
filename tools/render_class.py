"""Render the JM15 + JM17 class slides.

    python -X utf8 tools/render_class.py [Scene ...]

Writes books/jm1517/class/<Scene>.mp4 and, when every scene is rendered,
books/jm1517/class/intensive-class.mp4.
"""

import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "manim"))
import textsvg  # noqa: E402

textsvg.install()
from manim import tempconfig  # noqa: E402

import jm1517_class as deck  # noqa: E402

OUT = ROOT / "books" / "jm1517" / "class"
WORK = ROOT / "tools" / "_manim"
W, H = 1280, 720


def ffmpeg():
    found = shutil.which("ffmpeg")
    if found:
        return found
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def render(cls):
    options = {
        "pixel_width": W, "pixel_height": H,
        "frame_height": 8.0, "frame_width": 8.0 * W / H,
        "frame_rate": 30, "media_dir": str(WORK), "disable_caching": True,
        "verbosity": "WARNING", "progress_bar": "none", "background_color": "#ffffff",
    }
    with tempconfig(options):
        scene = cls()
        scene.render()
        src = Path(scene.renderer.file_writer.movie_file_path)
        length = scene.renderer.time
    dest = OUT / f"{cls.__name__}.mp4"
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [ffmpeg(), "-v", "error", "-y", "-i", str(src), "-an", "-c:v", "libx264",
         "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(dest)],
        check=True,
    )
    poster = dest.with_suffix(".jpg")
    subprocess.run(
        [ffmpeg(), "-v", "error", "-y", "-sseof", "-0.2", "-i", str(dest), "-frames:v", "1", "-q:v", "3", str(poster)],
        check=True,
    )
    print(f"{cls.__name__}: {dest.stat().st_size // 1024} KB, {length:.0f} s")
    return dest


def concat(videos):
    listing = OUT / "_list.txt"
    listing.write_text("".join(f"file '{v.as_posix()}'\n" for v in videos), encoding="utf-8")
    whole = OUT / "intensive-class.mp4"
    subprocess.run(
        [ffmpeg(), "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", str(whole)],
        check=True,
    )
    listing.unlink()
    print(f"joined {whole.relative_to(ROOT)} ({whole.stat().st_size // 1024} KB)")


def main():
    wanted = set(sys.argv[1:])
    classes = [c for c in deck.ORDER if not wanted or c.__name__ in wanted]
    if not classes:
        sys.exit("no matching scenes")
    made = [render(c) for c in classes]
    if not wanted:
        concat(made)


if __name__ == "__main__":
    main()
