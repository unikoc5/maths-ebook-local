# JM14 Angle Studio

The reader uses one widget module per book. The single classroom file opens on A3 and includes every lesson and film from books A, B and C. Append a fragment such as #C19 to open a particular lesson. Space or Right Arrow plays or pauses. R repeats the current move. P toggles the pen. Select a named step to prepare it for a manual demonstration.

Run commands from the repository root. Use Python with Manim Community, pycairo, Matplotlib, Pillow and NumPy. Rendering also needs Node.js, FFmpeg, ffprobe and the Segoe UI fonts on Windows. The web editions use the local copy of KaTeX under vendor.

## Rebuild the interaction layer

Edit model.js, a.js, b.js, c.js, scene.js, studio.js and studio.css here. Each construction starts with the printed values. Its optional variations share the same point and angle definitions.

```powershell
python tools/jm14/publish.py ui
foreach ($k in 'a','b','c') { python tools/build_jm14.py "jm14$k" }
python tools/jm14/standalone.py
node tools/jm14/check-scenes.cjs
node tools/jm14/check-actions.cjs
python tools/jm14/package.py
```

The scene check renders SVG and typesets the equations at the beginning, middle and end of each move. The actions check simulates pointer and control events and compares every embedded movie with the published MP4. Neither test checks browser layout.

## Rebuild all films when changing geometry or proofs

```powershell
foreach ($k in 'A','B','C') {
    node tools/jm14/compile.cjs $k movie
    python tools/jm14/typeset.py $k
    python tools/jm14/render.py $k
}
python tools/jm14/publish.py
```

Then run the interaction build above. Generated frames, slide timings and temporary movies go to _scan/show14. The Manim scenes are defined in tools/manim/jm14_guides.py. The publishing script only updates widget code, film paths, posters, timings and the lesson picker. The offline books preserve the reader, solutions and page positions.
