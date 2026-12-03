"""Ask PowerPoint to film one slide, as ground truth for wipe direction and motion timing.

    python -X utf8 tools/pptx_class/probe_video.py <deck.pptx> <slide number> <out.mp4>
"""

import shutil
import sys
import tempfile
import time
from pathlib import Path

import pythoncom
import win32com.client


def main(src, keep, dest):
    work = Path(tempfile.mkdtemp()) / "probe.pptx"
    shutil.copy(src, work)
    pythoncom.CoInitialize()
    app = win32com.client.Dispatch("PowerPoint.Application")
    pres = app.Presentations.Open(str(work), False, False, False)
    try:
        for i in range(pres.Slides.Count, 0, -1):
            if i != keep:
                pres.Slides(i).Delete()
        seq = pres.Slides(1).TimeLine.MainSequence
        for i in range(1, seq.Count + 1):
            t = seq(i).Timing
            if i <= 3 or seq(i).EffectType == 127:
                print(i, seq(i).Shape.Name, "accel", t.Accelerate, "decel", t.Decelerate,
                      "smooth", t.SmoothStart, t.SmoothEnd)
        pres.CreateVideo(str(Path(dest).resolve()), False, 1, 540, 30, 85)
        while pres.CreateVideoStatus in (1, 2):
            time.sleep(1)
        print("video status", pres.CreateVideoStatus)
    finally:
        pres.Close()


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]), sys.argv[3])
