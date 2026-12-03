"""Read every slide's shapes and animation sequence out of a PowerPoint deck.

    python -X utf8 tools/pptx_class/dump_timeline.py <deck.pptx> <out.json>

Opens a private copy read-only through PowerPoint, so the original file is
never touched. Positions are in slide points (the deck is 960 x 540).
"""

import json
import shutil
import sys
import tempfile
from pathlib import Path

import pythoncom
import win32com.client


def shape_info(s):
    info = {
        "name": s.Name, "id": s.Id, "type": s.Type, "z": s.ZOrderPosition,
        "box": [round(s.Left, 2), round(s.Top, 2), round(s.Width, 2), round(s.Height, 2)],
        "rot": round(s.Rotation, 2),
    }
    try:
        if s.HasTextFrame and s.TextFrame.HasText:
            info["text"] = s.TextFrame.TextRange.Text
            info["paragraphs"] = s.TextFrame.TextRange.Paragraphs().Count
    except Exception:
        pass
    if s.Type == 6:
        info["children"] = [shape_info(c) for c in s.GroupItems]
    return info


def behavior_info(b):
    out = {"type": b.Type}
    try:
        t = b.Timing
        out["timing"] = [round(t.TriggerDelayTime, 3), round(t.Duration, 3)]
    except Exception:
        pass
    if b.Type == 1:
        m = b.MotionEffect
        out["path"] = m.Path
        for k in ("FromX", "FromY", "ToX", "ToY", "ByX", "ByY"):
            try:
                out[k] = getattr(m, k)
            except Exception:
                pass
    elif b.Type == 13:
        f = b.FilterEffect
        out["filter"] = [f.Type, f.Subtype, f.Reveal]
    elif b.Type == 5:
        p = b.PropertyEffect
        out["property"] = p.Property
    elif b.Type == 3:
        sc = b.ScaleEffect
        out["scale"] = [sc.ByX, sc.ByY, sc.FromX, sc.FromY, sc.ToX, sc.ToY]
    elif b.Type == 4:
        out["rotate"] = b.RotationEffect.By
    return out


def effect_info(e):
    t = e.Timing
    out = {
        "index": e.Index, "shape": e.Shape.Name, "shape_id": e.Shape.Id,
        "type": e.EffectType, "exit": bool(e.Exit),
        "trigger": t.TriggerType, "delay": round(t.TriggerDelayTime, 3), "dur": round(t.Duration, 3),
        "speed": round(t.Speed, 3),
    }
    try:
        out["dir"] = e.EffectParameters.Direction
    except Exception:
        pass
    try:
        out["paragraph"] = e.Paragraph
        out["by_level"] = e.EffectInformation.BuildByLevelEffect
        out["text_unit"] = e.EffectInformation.TextUnitEffect
    except Exception:
        pass
    try:
        out["after"] = e.EffectInformation.AfterEffect
    except Exception:
        pass
    out["behaviors"] = [behavior_info(e.Behaviors(i)) for i in range(1, e.Behaviors.Count + 1)]
    return out


def main(src, dest):
    work = Path(tempfile.mkdtemp()) / "deck.pptx"
    shutil.copy(src, work)
    pythoncom.CoInitialize()
    app = win32com.client.Dispatch("PowerPoint.Application")
    pres = app.Presentations.Open(str(work), True, False, False)
    try:
        deck = {"size": [pres.PageSetup.SlideWidth, pres.PageSetup.SlideHeight], "slides": []}
        for sl in pres.Slides:
            seq = sl.TimeLine.MainSequence
            slide = {
                "n": sl.SlideIndex,
                "shapes": [shape_info(s) for s in sl.Shapes],
                "effects": [effect_info(seq(i)) for i in range(1, seq.Count + 1)],
                "interactive": sl.TimeLine.InteractiveSequences.Count,
            }
            deck["slides"].append(slide)
            print(f"slide {slide['n']}: {len(slide['shapes'])} shapes, {len(slide['effects'])} effects")
        Path(dest).write_text(json.dumps(deck, indent=1, ensure_ascii=False), encoding="utf-8")
    finally:
        pres.Close()


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
