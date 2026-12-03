# JM05 (A) Intro. to Geometry (`jm05a`)

| | |
| --- | --- |
| Form | S1 |
| Book id / storage | `jm05a` (never rename) |
| Source | `books/jm05a/source/` QUE (10 pages), ANS (10 pages, offset 0) |
| Status | draft |
| Live (local) | `jm05a.html` or `reader.html?book=jm05a` |
| Live (public) | [unikoc5.github.io/jm05a-geometry](https://unikoc5.github.io/jm05a-geometry/) — repo `unikoc5/jm05a-geometry` |

## Source facts

- Page 1 opens with Key Concepts 1 (point, line, angle, parallel, perpendicular), then Q1.
- Key Concepts 2 (types of angles) sits under Q2–Q3 on page 2.
- Key Concepts 3 (triangles) on page 5; Key Concepts 4 (polygons) on page 6.
- Level 2 starts page 8 (Q21–Q29). Challenging Questions on page 10 (Q30–Q32).
- QUE and ANS both have 10 pages and line up, so `ansPageOffset` is 0.
- Q1 answer boxes on the ANS are image-like red frames; `extract_ans_refs` found 0 vector boxes on page 1. Solutions were transcribed from the ANS page preview.

## Question map

| Section | Questions | Pages | Notes |
| --- | --- | --- | --- |
| Angles | Q1–Q12 | 1–4 | naming, parallel/perp, angle types |
| Triangles | Q13–Q15 | 5–6 | classify angles and triangles |
| Polygons | Q16–Q20 | 6–7 | convex/concave, regular, diagonals |
| Level 2 | Q21–Q29 | 8–9 | clocks, naming triangles, perimeters |
| Challenge | Q30–Q32 | 10 | hexagon+pentagon, circle, clock equation |

## Answers on the page

Fill-in questions (Q4, Q5, Q7, Q8, Q11, Q13–Q18, Q23, Q24) write each answer on its printed blank line, or in the gap under a part label (Q14), as a red-framed `pin`, one per tap; the question is never repeated. Q11 fills one table column per tap. Q15 has no gap between its rows, so its six answers sit in the blank band under part (b). Every answer's buttons use `ctlAt: "auto"` (set for all at the end of `solutions.js`).

## Solution guides

Green diamonds **Q5, Q6, Q11, Q12, Q20, Q22, Q23, Q24, Q28** and blue **Q30, Q31, Q32** each have a guide (`tools/manim/jm05a_guides.py`). Figure questions redraw the print in page points, snapped where the maths needs it: Q24's AB = AC makes two equilateral triangles and E is placed so CE = CF; Q28 and Q30 are true regular polygons on the shared side. Q5, Q6, Q11, Q22 and Q32 have no figure and draw the angles or the clock (Q32's hands turn to x = 120/11 and 480/11). Labels with △ or ∠ use Segoe UI Symbol: Arial and bold Cambria have neither glyph. Render with the `manimations` venv (`C:\Users\tracy\.venvs\manimations`, pycairo and fonttools added 2026-11-27): `python -X utf8 tools/render_media.py jm05a`.

## Special cases

- **Q26:** The printed stem matches Q25 (reflex $\angle AOC = 204^\circ$, …), but the figure labels $24^\circ$, $86^\circ$, $20^\circ$ and the teacher's red boxes find $\angle COD = 66^\circ$ then call $\angle AOB$ and $\angle COD$ complementary. Solutions follow the ANS boxes.
- **Answer regions** seeded from ANS red boxes (blank areas on the QUE), then adjusted. Q1 / Q2 / Q3 avoid `h("(a)")` where side-by-side part labels sit on figures (`partColumns` would park boxes on the drawings).
- Q2 / Q3 / Q19 / Q20 use `space` so long answers open blank page instead of covering the figure.
- No interactive widgets in the first pass (`widgets.js` registry empty).

## Review links

Not added yet (naming / classification questions; revisit if the teacher asks).

## Feedback log

| Date | Request | What changed |
| --- | --- | --- |
| 2026-11-26 | Start JM05 (A) locally from QUE/ANS | Created `jm05a`, extracted pages, wrote `solutions.js` for Q1–Q32 |
| 2026-11-26 | Answers overlapped figures | Seeded regions from ANS boxes; fixed Q1–Q3 / Q19 layout; shortened Q1 wording |
| 2026-11-27 | Menus on blank paper only; red answer boxes on the lines, one per tap; Q14 answers only; Manim for the marked questions | `pin` answers on 12 questions, automatic blank-spot menus, 12 guide films. Cache v70. |
