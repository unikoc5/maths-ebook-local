# JM05 (B) Intro. to Geometry (`jm05b`)

| | |
| --- | --- |
| Form | S1 |
| Book id / storage | `jm05b` (never rename) |
| Source | `books/jm05b/source/` QUE (10 pages), ANS (10 pages, offset 0) |
| Status | draft |
| Live (public) | [unikoc5.github.io/jm05b-geometry](https://unikoc5.github.io/jm05b-geometry/) — repo `unikoc5/jm05b-geometry` |

## Source facts

- Page 1: Key Concepts 5 (∠ sum of △ = 180°), then Q1–Q4 in two columns.
- Pages 2–3: Q5–Q17 (find unknowns / interior angles of a triangle).
- Page 4: Key Concepts 6 (polyhedra vs curved solids), Q18–Q20.
- Page 5: Key Concepts 7 (cross-sections), Q21–Q23.
- Page 6: Q24–Q25, then Level 2 from Q26.
- Pages 7–9: Level 2 Q27–Q38 (MC on p.8).
- Page 10: Challenging Questions Q39–Q41.
- QUE and ANS both have 10 pages and line up, so `ansPageOffset` is 0.

## Question map

| Section | Questions | Pages | Notes |
| --- | --- | --- | --- |
| Triangles | Q1–Q17 | 1–3 | ∠ sum; two-column figures Q1–Q14 |
| Solids | Q18–Q25 | 4–6 | polyhedra, prisms, cross-sections, V+F−E |
| Level 2 | Q26–Q38 | 6–9 | angle chase; MC Q34–Q35 |
| Challenge | Q39–Q41 | 10 | compound figures |

## Graphics

Diamonds checked on the QUE pages: green Q7, Q8, Q13, Q16, Q17, Q20, Q27, Q32, Q34, Q36, Q38, Q39; blue Q40, Q41. No others.
Rule used: an interactive graphic where there is a value to vary, a Manim guide where the solution is a chase round the printed figure.

| Q | Graphic | Why |
| --- | --- | --- |
| Q7 | widget (`angleSum`) | Slide x: the triangle is built from x and 2x, and 3x only fits the room left when 6x = 180°. |
| Q8 | widget (`isosceles`) | Slide the equal base angles x; they share 180° − 58° equally (x = 61°). |
| Q13 | widget (`angleSum`, flipped) | Slide x: −x and +x cancel, so only 10x moves the sum (x = 5°). |
| Q16 | widget (`isosceles`) | Same as Q8 with the question's letters. |
| Q17 | widget | Tabs (a)–(d) preset three angle sliders; on a straight line the angles fill 180° exactly or not. |
| Q20 | widget | Tabs (a)–(f) and a lean slider: the axis is perpendicular to the base or not. The frustum (f) follows the ANS: "No". |
| Q27 | Manim `Q27` | △ABD gives x, then △ACD gives y. |
| Q32 | widget | Cone cutter: horizontal cut gives a circle at any height; a vertical cut is an isosceles triangle only through the vertex. |
| Q34 | Manim `Q34` | Split reflex b and f into 180° + the small triangle's angle: a + b + f = 540°, then c + d + e = 180°. |
| Q36 | Manim `Q36` | Three x's fill △ABD (60°), then right △BCD. |
| Q38 | Manim `Q38` | Same figure as Q27, with (a)/(b) tags. |
| Q39 | Manim `Q39` | △ABD, △CEF, △CDG in turn, then name each triangle. |
| Q40 | Manim `Q40` | Base angles 75°, ∠CBD = 15° in right △BCE, ∠BDC = 15°, 75° + 15° = 90°. Print not to scale: D snapped (CB = CD). |
| Q41 | Manim `Q41` | The two 58° angles overlap in ∠CAD; then △ABD and △ACD. Print not to scale: C and D snapped. |

Guides: `tools/manim/jm05b_guides.py`, listed under `guides` in `book.json`; `audit_guides.py jm05b` is clean.

## Build log

| Date | Change |
| --- | --- |
| 2026-11-29 | Create book from Temp QUE/ANS; draft sections and question list |
| 2026-11-29 | Diamond graphics: 7 widgets (Q7, Q8, Q13, Q16, Q17, Q20, Q32) and 7 Manim guides (Q27, Q34, Q36, Q38–Q41), videos rendered |
