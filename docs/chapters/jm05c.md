# JM05 (C) Intro. to Geometry (`jm05c`)

| | |
| --- | --- |
| Form | S1 |
| Book id / storage | `jm05c` (never rename) |
| Source | `books/jm05c/source/` QUE (8 pages), ANS (8 pages, offset 0) |
| Status | draft |
| Live (public) | pending |

## Source facts

- Page 1–2: Key Concepts 8 (isometric / oblique grid), Q1–Q2 draw solids.
- Page 3: Level 2 starts (Q3–Q5).
- Pages 4–6: Level 2 Q6–Q15 (angles, polygons, polyhedra, grids).
- Pages 7–8: Multiple Choice Q16–Q23.
- QUE and ANS both have 8 pages and line up, so `ansPageOffset` is 0.

## Question map

| Section | Questions | Pages | Notes |
| --- | --- | --- | --- |
| Drawing Solids | Q1–Q2 | 1–2 | isometric / oblique grids |
| Level 2 | Q3–Q15 | 3–6 | triangles, circle+square, polygons, solids |
| Multiple Choice | Q16–Q23 | 7–8 | MC letters from ANS |

## Layout standard (from polished jm05b)

- No unexplained empty bands; no overlap of answers / buttons / printed ink / page edge.
- Buttons under the question number when space allows; same size within a page group when one must shrink.
- Slight type shrink only when a line would otherwise spill.

## Graphics

No diamonds. All 8 QUE pages and all 8 ANS pages were checked by eye, and both PDFs were scanned for green or yellow fills, annotations and diamond glyphs: nothing. The same scan finds every jm05b diamond, and the `_incoming` copies are the same files. So there are no Manim guides, no `guides` in `book.json` and an empty `widgets.js` (the template's example `q1` widget was removed so Q1 shows no graphic button).

| Q | Graphic | Why |
| --- | --- | --- |
| Q1–Q23 | none | No diamond in QUE or ANS. |

If a later source adds diamonds, the best fits would be a widget for Q4 (slide ∠C until ∠A + ∠B = ∠C forces 90°) and Q9 (vary ∠A; ∠BPC = 90° + ∠A/2), and Manim for Q7, Q8, Q10 and Q11 (two-triangle angle chases).

## Build log

| Date | Change |
| --- | --- |
| 2026-11-29 | Create book from `_incoming` QUE/ANS; draft sections |
| 2026-11-29 | Diamond check: none in QUE or ANS; no guides; template widget removed |
