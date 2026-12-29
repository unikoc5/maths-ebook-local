import { predict } from "../../engine/widgets/s1-predict.js";
/**
 * Interactive graphics for S1 JM09 (B) — Angles related to Lines.
 * Every diamond-marked question (Q6, Q7, Q10, Q12, Q15, Q17, Q19, Q21, Q22, Q25, Q28, Q29)
 * features genuine canvas manipulation, accurate printed geometry, and zero text overlaps.
 */

import { S, H, C, scene, clear, slider, question } from "../../engine/widgets/kit.js";
import { seg, tabbed, tools, dragPoint, knob, mid } from "../../engine/widgets/story.js";
import {
  polar, ang, meet, along, canvasBg, parArrow, angleBetween, angleWedge,
  highlightPattern, vLetter, auxLine, modeBar, dragHint, snapTo,
} from "../../engine/widgets/angles.js";

const W = 680;
const HH = 316;

function round(v) {
  return Math.round(v);
}

/* ======================================================================== Q6 */
function q6a(root) {
  let th = 65;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "st", label: "Straight line (a)" },
    { id: "f", label: "F-pattern: corr. ∠s (b)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠EFB", min: 42, max: 85, step: 1, value: 65, fmt: (v) => `${v}°`, play: false })
    .on((v) => { th = v; draw(); });

  let knobPos = [310, 72];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const a = 180 - th;
    const b = a;
    const F = [175, 114];
    const G = [175, 210];
    const E = [175, 50];
    const Hpt = [175, 278];
    // Direction of FB: vertical up is 90°, clockwise by th => 90 - th
    const dirFB = 90 - th;
    const B = polar(F, dirFB, 96);
    const A = polar(F, dirFB + 180, 96);
    const D = polar(G, dirFB, 96);
    const Cpt = polar(G, dirFB + 180, 96);
    knobPos = polar(F, dirFB, 80);

    if (mode === "st") {
      highlightPattern(svg, [[E, Hpt]], C.amber, { width: 10, opacity: 0.35 });
    } else if (mode === "f") {
      highlightPattern(svg, [[F, Hpt], [F, B], [G, D]], "#7035bb", { width: 10, opacity: 0.32 });
    }

    // Angle wedges
    angleBetween(svg, F, E, B, { r: 24, fill: C.amberSoft, stroke: C.amber, text: `${th}°`, textR: 43, textColor: "#9a5d00" });
    angleBetween(svg, F, B, G, { r: 26, fill: C.blueSoft, stroke: C.blue, text: `a=${a}°`, textR: 52, textColor: C.ink });
    if (mode !== "st") {
      angleBetween(svg, G, D, Hpt, { r: 26, fill: "#eee7ff", stroke: "#7035bb", text: `b=${b}°`, textR: 52, textColor: "#7035bb" });
    }

    // Lines
    seg(svg, E, Hpt, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    parArrow(svg, A, F, { t: 0.45 });
    parArrow(svg, Cpt, G, { t: 0.45 });

    vLetter(svg, E, "E", -14, 0);
    vLetter(svg, Hpt, "H", 0, 14);
    vLetter(svg, A, "A", -14, 6);
    vLetter(svg, B, "B", 14, -4);
    vLetter(svg, Cpt, "C", -14, 6);
    vLetter(svg, D, "D", 14, -4);
    vLetter(svg, F, "F", -14, -12);
    vLetter(svg, G, "G", -14, -12);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag orange dot to tilt parallel lines", 14, 18);

    predict(svg, "Which angle at G is in the same position as the marked angle at F?", {
      title: "Q6 (a) — Adj. & Corr. ∠s",
      accent: th === 65 ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠EFB = ${th}°`, color: "#9a5d00", bold: true },
        { text: "1. Straight line EFGH:", bold: true, gap: 4 },
        { text: `a + ${th}° = 180°`, color: C.ink },
        { text: "(adj. ∠s on st. line)", sub: true },
        { text: `a = ${a}°`, color: C.ink, bold: true },
        { text: "2. F-pattern (AB ∥ CD):", bold: true, rule: true },
        { text: `b = a = ${b}°`, color: "#7035bb", bold: true },
        { text: "(corr. ∠s, AB ∥ CD)", sub: true },
      ],
      badge: th === 65
        ? { text: "✓ Textbook: a = 115°, b = 115°", tone: "ok" }
        : { text: `Live: a = b = ${a}°`, tone: "info" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const F = [175, 114];
    let deg = 90 - ang(F, p);
    if (deg < -90) deg += 360;
    deg = Math.max(42, Math.min(85, round(snapTo(deg, 65, 2.5))));
    th = deg;
    sld.set(th);
  });

  draw();
  root.append(
    question("In Q6(a), $AFB$, $CGD$ and $EFGH$ are straight lines with $AB \\parallel CD$. Drag the tilted lines or highlight the F-pattern to find $a$ and $b$."),
    svg, modes.el, sld.el,
  );
}

function q6b(root) {
  let th = 110;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "z", label: "Z-pattern: alt. ∠s (y)" },
    { id: "st", label: "Straight line (z)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠PBC", min: 95, max: 140, step: 1, value: 110, fmt: (v) => `${v}°`, play: false })
    .on((v) => { th = v; draw(); });

  let knobPos = [150, 50];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const yVal = th;
    const zVal = 180 - th;
    const B = [180, 118];
    const P = [52, 118];
    const Q = [355, 118];
    // Angle PBC = th (between BP at 180° and BC going down-right)
    // CCW from 180° by th => 180 + th
    const dirBC = 180 + th;
    const Cpt = polar(B, dirBC, 104);
    const R = [52, Cpt[1]];
    const Spt = [355, Cpt[1]];
    const A = polar(B, dirBC - 180, 64);
    const D = polar(Cpt, dirBC, 52);
    knobPos = polar(B, dirBC - 180, 50);

    if (mode === "z") {
      highlightPattern(svg, [[P, B], [B, Cpt], [Cpt, Spt]], "#7035bb", { width: 10, opacity: 0.34 });
    } else if (mode === "st") {
      highlightPattern(svg, [[A, D]], C.blue, { width: 10, opacity: 0.3 });
    }

    angleBetween(svg, B, P, Cpt, { r: 25, fill: C.amberSoft, stroke: C.amber, text: `${th}°`, textR: 46, textColor: "#9a5d00" });
    angleBetween(svg, Cpt, B, Spt, { r: 26, fill: "#eee7ff", stroke: "#7035bb", text: `y=${yVal}°`, textR: 54, textColor: "#7035bb" });
    if (mode !== "z") {
      angleBetween(svg, Cpt, Spt, D, { r: 24, fill: C.blueSoft, stroke: C.blue, text: `z=${zVal}°`, textR: 50, textColor: C.ink });
    }

    seg(svg, P, Q, { "stroke-width": 2.2 });
    seg(svg, R, Spt, { "stroke-width": 2.2 });
    seg(svg, A, D, { "stroke-width": 2.2 });
    parArrow(svg, P, B, { t: 0.4 });
    parArrow(svg, R, Cpt, { t: 0.35 });

    vLetter(svg, P, "P", -14, 0);
    vLetter(svg, Q, "Q", 14, 0);
    vLetter(svg, R, "R", -14, 0);
    vLetter(svg, Spt, "S", 14, 0);
    vLetter(svg, A, "A", -10, -14);
    vLetter(svg, D, "D", 10, 14);
    vLetter(svg, B, "B", 16, -14);
    vLetter(svg, Cpt, "C", -16, 14);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag orange dot to swing transversal ABCD", 14, 302);

    predict(svg, "Which two angles are on opposite sides of the transversal?", {
      title: "Q6 (b) — Alt. & Adj. ∠s",
      accent: th === 110 ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠PBC = ${th}°`, color: "#9a5d00", bold: true },
        { text: "1. Z-pattern (PQ ∥ RS):", bold: true, gap: 4 },
        { text: `y = ${yVal}°`, color: "#7035bb", bold: true },
        { text: "(alt. ∠s, PQ ∥ RS)", sub: true },
        { text: "2. Straight line ABCD:", bold: true, rule: true },
        { text: `y + z = 180°`, color: C.ink },
        { text: `z = 180° − ${yVal}° = ${zVal}°`, color: C.ink, bold: true },
        { text: "(adj. ∠s on st. line)", sub: true },
      ],
      badge: th === 110
        ? { text: "✓ Textbook: y = 110°, z = 70°", tone: "ok" }
        : { text: `Live: y = ${yVal}°, z = ${zVal}°`, tone: "info" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const B = [180, 114];
    const d = ang(B, p); // A is upper-left, angle ~ 110°
    const clamped = Math.max(95, Math.min(140, round(snapTo(d, 110, 2.5))));
    th = clamped;
    sld.set(th);
  });

  draw();
  root.append(
    question("In Q6(b), $PBQ \\parallel RCS$ and $ABCD$ is a straight line. Swing transversal $ABCD$ and highlight the Z-pattern to find $y$ and $z$."),
    svg, modes.el, sld.el,
  );
}

function q6c(root) {
  let th = 80;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "c", label: "C-pattern: int. ∠s" },
    { id: "pt", label: "Full turn: 360° (p)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠BNC", min: 55, max: 120, step: 1, value: 80, fmt: (v) => `${v}°`, play: false })
    .on((v) => { th = v; draw(); });

  let knobPos = [165, 224];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const ncd = 180 - th;
    const pVal = 360 - ncd;
    const N = [174, 76];
    const A = [124, 76];
    const B = [362, 76];
    // Ray NC goes down at angle -th from east (since NB is 0°, NC is 360 - th)
    const dirNC = 360 - th;
    const Cpt = polar(N, dirNC, 148);
    const D = [362, Cpt[1]];
    knobPos = Cpt;

    if (mode === "c") {
      highlightPattern(svg, [[B, N], [N, Cpt], [Cpt, D]], C.blue, { width: 10, opacity: 0.34 });
    } else if (mode === "pt") {
      S("circle", { cx: Cpt[0], cy: Cpt[1], r: 30, fill: "none", stroke: "#7035bb", "stroke-width": 7, opacity: 0.25 }, svg);
    }

    angleBetween(svg, N, B, Cpt, { r: 24, fill: C.amberSoft, stroke: C.amber, text: `${th}°`, textR: 45, textColor: "#9a5d00" });
    angleBetween(svg, Cpt, N, D, { r: 24, fill: C.blueSoft, stroke: C.blue, text: `${ncd}°`, textR: 47, textColor: C.ink });
    if (mode !== "c") {
      angleBetween(svg, Cpt, N, D, {
        reflex: true, r: 30, fill: "#eee7ff", stroke: "#7035bb", opacity: 0.55,
        text: `p=${pVal}°`, textR: 56, textColor: "#7035bb",
      });
    }

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, N, Cpt, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    parArrow(svg, N, B, { t: 0.52 });
    parArrow(svg, Cpt, D, { t: 0.52 });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, N, "N", 0, -16);
    vLetter(svg, B, "B", 14, 0);
    vLetter(svg, Cpt, "C", -12, -16);
    vLetter(svg, D, "D", 14, 0);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag orange dot C to adjust ∠BNC");

    predict(svg, "Which smaller angle at C completes the full turn with p?", {
      title: "Q6 (c) — Int. ∠s & Reflex p",
      accent: th === 80 ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠BNC = ${th}°`, color: "#9a5d00", bold: true },
        { text: "1. C-pattern (AB ∥ CD):", bold: true, gap: 4 },
        { text: `∠NCD + ${th}° = 180°`, color: C.ink },
        { text: "(int. ∠s, AB ∥ CD)", sub: true },
        { text: `∠NCD = ${ncd}°`, color: C.ink, bold: true },
        { text: "2. Angles at a point C:", bold: true, rule: true },
        { text: `p = 360° − ${ncd}° = ${pVal}°`, color: "#7035bb", bold: true },
        { text: "(∠s at a pt.)", sub: true },
      ],
      badge: th === 80
        ? { text: "✓ Textbook: p = 260°", tone: "ok" }
        : { text: `Live: p = ${pVal}°`, tone: "info" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const N = [174, 76];
    const a = ang(N, p);
    const val = 360 - a;
    if (val > 40 && val < 140) {
      th = Math.max(55, Math.min(120, round(snapTo(val, 80, 2.5))));
      sld.set(th);
    }
  });

  draw();
  root.append(
    question("Keep $ANB$ straight and $AB\\parallel CD$. Drag $C$ and compare the smaller angle at $C$ with the reflex angle at $C$."),
    svg, modes.el, sld.el,
  );
}

function q6(root) {
  return tabbed(root, ["(a) Corr. ∠s", "(b) Alt. ∠s", "(c) Int. ∠s + Reflex"], [q6a, q6b, q6c]);
}

/* ======================================================================== Q7 */
function q7(root) {
  let x = 36;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "c", label: "C-pattern: 2x + 3x = 180°" },
    { id: "f", label: "F-pattern: y = 3x" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "Trial x", min: 22, max: 48, step: 1, value: 36, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const a2 = 2 * x;
    const a3 = 3 * x;
    const sum = a2 + a3;
    const ok = sum === 180;

    // Parallel lines AB // CD // EF; transversal BDF goes down-left at angle 180 + 2x from B
    // At x = 36°, 2x = 72°, 3x = 108° (supplementary!). When x != 36°, keep AB // CD horizontal,
    // and tilt EF slightly by (180 - sum) so the student literally sees EF snap parallel ONLY at x = 36°!
    const B = [342, 62];
    const A = [92, 62];
    const dirBF = 180 + Math.min(80, Math.max(48, a2));
    const D = polar(B, dirBF, 102);
    const F = polar(B, dirBF, 198);
    const Cpt = [76, D[1]];
    // Line FE points left from F: parallel would be 180°, actual angle from F toward E tilts gently when sum != 180
    const tilt = sum - 180;
    const E = polar(F, 180 + tilt * 0.25, 162);

    if (mode === "c") {
      highlightPattern(svg, [[A, B], [B, F], [F, E]], C.amber, { width: 10, opacity: 0.34 });
    } else if (mode === "f") {
      highlightPattern(svg, [[Cpt, D], [D, F], [F, E]], "#7035bb", { width: 10, opacity: 0.34 });
    }

    angleBetween(svg, B, A, F, {
      r: 24, fill: C.amberSoft, stroke: C.amber,
      text: `2x=${a2}°`, textR: 48, textColor: "#9a5d00", textDy: -3,
    });
    if (mode !== "c") {
      angleBetween(svg, D, Cpt, B, {
        r: 22, fill: "#eee7ff", stroke: "#7035bb",
        text: `y=${a3}°`, textR: 46, textColor: "#7035bb", textDy: 4,
      });
    }
    angleBetween(svg, F, E, B, {
      r: 25, fill: C.blueSoft, stroke: C.blue,
      text: `3x=${a3}°`, textR: 54, textColor: C.ink,
    });

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, E, F, { stroke: ok ? "#7035bb" : C.red, "stroke-width": 2.4 });
    seg(svg, B, F, { "stroke-width": 2.2 });
    parArrow(svg, A, B, { t: 0.45 });
    parArrow(svg, Cpt, D, { t: 0.45 });
    if (ok) parArrow(svg, E, F, { t: 0.45, color: "#7035bb" });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 14, -2);
    vLetter(svg, Cpt, "C", -14, 0);
    vLetter(svg, D, "D", 14, 2);
    vLetter(svg, E, "E", -14, 0);
    vLetter(svg, F, "F", 14, 4);

    dragHint(svg, ok ? "✓ AB ∥ CD ∥ EF locked parallel!" : "Slide x until 2x + 3x = 180° snaps EF parallel");

    predict(svg, "Which two angles must add to a straight angle?", {
      title: "Q7 — Algebraic Angle Tuner",
      accent: ok ? "#7035bb" : C.red,
      lines: [
        { text: `Trial: x = ${x}°`, bold: true, color: C.ink },
        { text: `2x = ${a2}°,   3x = ${a3}°`, color: "#9a5d00" },
        { text: "1. Int. ∠s (AB ∥ EF):", bold: true, rule: true },
        { text: `2x + 3x = ${sum}°`, color: ok ? "#7035bb" : C.red, bold: true },
        { text: ok ? "5x = 180°  ⇒  x = 36°" : `Need 180° (off by ${sum > 180 ? "+" : ""}${sum - 180}°)`, sub: !ok, color: ok ? "#7035bb" : C.red },
        { text: "2. Corr. ∠s (CD ∥ EF):", bold: true, rule: true },
        { text: `y = 3x = ${a3}°`, color: ok ? "#7035bb" : C.grey, bold: true },
      ],
      badge: ok
        ? { text: "✓ Solved: x = 36°, y = 108°", tone: "ok" }
        : { text: `2x + 3x = ${sum}° ≠ 180°`, tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Tune $x$ until the three lines are parallel. Compare the two angles on the same side of the transversal."),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q10 */
function q10(root) {
  let th = 112;
  let step = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Full chain" },
    { id: "s1", label: "1. Z-pattern (x)" },
    { id: "s2", label: "2. C-pattern (∠ABD)" },
    { id: "s3", label: "3. C-pattern (y)" },
  ], step, (m) => { step = m; draw(); });

  const sld = slider({ label: "∠DCF", min: 96, max: 124, step: 1, value: 112, fmt: (v) => `${v}°`, play: false })
    .on((v) => { th = v; draw(); });

  let knobPos = [310, 62];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const xVal = th;
    const abd = 180 - th;
    const yVal = 180 - abd;

    // Horizontal rails AE // BD // CF; slanted parallel bars BA // DC at angle `abd` (68° at th=112°)
    const B = [54, 248];
    const D = [212, 248];
    const A = polar(B, abd, 126);
    const Cpt = polar(D, abd, 154);
    const E = [A[0] + 92, A[1]];
    const F = [Cpt[0] + 66, Cpt[1]];
    knobPos = Cpt;

    if (step === "s1") {
      highlightPattern(svg, [[B, D], [D, Cpt], [Cpt, F]], "#7035bb", { width: 10, opacity: 0.34 });
    } else if (step === "s2") {
      highlightPattern(svg, [[A, B], [B, D], [D, Cpt]], C.blue, { width: 10, opacity: 0.34 });
    } else if (step === "s3") {
      highlightPattern(svg, [[E, A], [A, B], [B, D]], C.pink, { width: 10, opacity: 0.34 });
    }

    // Given 112° at C (between CD and CF)
    angleBetween(svg, Cpt, D, F, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: `${th}°`, textR: 42, textColor: "#9a5d00",
    });
    // x at D (between DB and DC)
    angleBetween(svg, D, B, Cpt, {
      r: 23, fill: "#eee7ff", stroke: "#7035bb",
      text: `x=${xVal}°`, textR: 50, textColor: "#7035bb",
    });
    // ∠ABD at B (between BA and BD)
    if (step !== "s1") {
      angleBetween(svg, B, A, D, {
        r: 23, fill: C.blueSoft, stroke: C.blue,
        text: `${abd}°`, textR: 44, textColor: C.ink,
      });
    }
    // y at A (between AB and AE)
    if (step === "all" || step === "s3") {
      angleBetween(svg, A, B, E, {
        r: 22, fill: C.pinkSoft, stroke: C.pink,
        text: `y=${yVal}°`, textR: 48, textColor: C.pink,
      });
    }

    seg(svg, B, A, { "stroke-width": 2.2 });
    seg(svg, D, Cpt, { "stroke-width": 2.2 });
    seg(svg, A, E, { "stroke-width": 2.2 });
    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, Cpt, F, { "stroke-width": 2.2 });

    parArrow(svg, B, A, { t: 0.5, count: 1 });
    parArrow(svg, D, Cpt, { t: 0.5, count: 1 });
    parArrow(svg, A, E, { t: 0.58, count: 2 });
    parArrow(svg, B, D, { t: 0.5, count: 2 });
    parArrow(svg, Cpt, F, { t: 0.58, count: 2 });

    vLetter(svg, B, "B", -14, 10);
    vLetter(svg, D, "D", 14, 10);
    vLetter(svg, A, "A", -14, -8);
    vLetter(svg, E, "E", 14, 0);
    vLetter(svg, Cpt, "C", -14, -10);
    vLetter(svg, F, "F", 14, 0);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag C to shear parallelogram ABDC");

    predict(svg, "Which angles can you carry along the two sets of parallel lines?", {
      title: "Q10 — 3-Step Angle Chain",
      accent: th === 112 ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠DCF = ${th}°`, color: "#9a5d00", bold: true },
        { text: `1. x = ${xVal}°  (alt. ∠s, BD∥CF)`, color: "#7035bb", bold: step === "s1" || step === "all", gap: 4 },
        { text: "2. ∠ABD + x = 180°", color: C.ink, rule: true },
        { text: `∠ABD = ${abd}°  (int. ∠s)`, color: C.ink, bold: step === "s2" },
        { text: "3. y + ∠ABD = 180°", color: C.pink, rule: true },
        { text: `y = ${yVal}°  (int. ∠s, AE∥BD)`, color: C.pink, bold: true },
        { text: "Notice: x = y = ∠DCF always!", sub: true, gap: 2 },
      ],
      badge: th === 112
        ? { text: "✓ Textbook: x = 112°, y = 112°", tone: "ok" }
        : { text: `Live: x = ${xVal}°, y = ${yVal}°`, tone: "info" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const D = [212, 248];
    const a = ang(D, p);
    const val = 180 - a;
    if (val > 80 && val < 150) {
      th = Math.max(96, Math.min(124, round(snapTo(val, 112, 2.5))));
      sld.set(th);
    }
  });

  draw();
  root.append(
    question("Follow the three steps, then move $C$. Compare $x$ and $y$ with $\\angle DCF$ after the move."),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q12 */
function q12(root) {
  let bad = 59;
  let ced = 92;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "z", label: "1. Z-pattern (x)" },
    { id: "tri", label: "2. △CDE sum = 180° (y)" },
  ], mode, (m) => { mode = m; draw(); });

  const sldA = slider({ label: "∠BAD", min: 45, max: 66, step: 1, value: 59, fmt: (v) => `${v}°`, play: false })
    .on((v) => { bad = v; draw(); });
  const sldE = slider({ label: "∠CED", min: 76, max: 98, step: 1, value: 92, fmt: (v) => `${v}°`, play: false })
    .on((v) => { ced = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const xVal = bad;
    const yVal = 180 - xVal - ced;

    // Straight line AED slightly sloped down-right like printed figure
    const A = [62, 126];
    const D = [322, 140];
    const dirAD = ang(A, D);
    // AB rises up-right at angle dirAD + bad
    const B = polar(A, dirAD + bad, 108);
    // E sits along AD so ED ≈ 108px, keeping △CDE compact inside canvas!
    const E = along(A, D, 0.58);
    // CD goes down-left from D parallel to BA => direction dirAD + bad + 180
    const dirDC = dirAD + bad + 180;
    // Ray EC goes down-left from E so that ∠CED = ced => direction dirAD - ced
    const dirEC = dirAD - ced;
    const rawC = meet(D, polar(D, dirDC, 240), E, polar(E, dirEC, 240)) || [140, 265];
    // Keep C safely inside canvas even at extreme angle combinations
    const scaleC = rawC[1] > 282 ? (282 - D[1]) / (rawC[1] - D[1]) : 1;
    const Cpt = scaleC < 1 ? [D[0] + (rawC[0] - D[0]) * scaleC, 282] : rawC;

    if (mode === "tri" || mode === "all") {
      S("polygon", {
        points: `${Cpt[0]},${Cpt[1]} ${D[0]},${D[1]} ${E[0]},${E[1]}`,
        fill: C.blueSoft, opacity: mode === "tri" ? 0.55 : 0.25,
      }, svg);
    }
    if (mode === "z") {
      highlightPattern(svg, [[B, A], [A, D], [D, Cpt]], "#7035bb", { width: 10, opacity: 0.35 });
    }

    angleBetween(svg, A, B, D, {
      r: 26, fill: C.amberSoft, stroke: C.amber,
      text: `${bad}°`, textR: 48, textColor: "#9a5d00",
    });
    angleBetween(svg, D, E, Cpt, {
      r: 24, fill: "#eee7ff", stroke: "#7035bb",
      text: `x=${xVal}°`, textR: 48, textColor: "#7035bb", textDy: -4,
    });
    if (mode !== "z") {
      angleBetween(svg, E, Cpt, D, {
        r: 20, fill: C.blueSoft, stroke: C.blue,
        text: `${ced}°`, textR: 36, textColor: C.ink, textDx: -4, textDy: 6,
      });
      angleBetween(svg, Cpt, E, D, {
        r: 24, fill: C.pinkSoft, stroke: C.pink,
        text: `y=${yVal}°`, textR: 48, textColor: C.pink, textDx: 14, textDy: -2,
      });
    }

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, A, D, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, E, Cpt, { "stroke-width": 2.2 });
    parArrow(svg, A, B, { t: 0.55 });
    parArrow(svg, Cpt, D, { t: 0.45 });

    vLetter(svg, A, "A", -15, 2);
    vLetter(svg, B, "B", 12, -10);
    vLetter(svg, D, "D", 15, 2);
    vLetter(svg, E, "E", -6, -15);
    vLetter(svg, Cpt, "C", -12, 14);

    const exact = bad === 59 && ced === 92;
    predict(svg, "Which angle in triangle CDE can you find using a Z shape?", {
      title: "Q12 — Z-Angle + △CDE",
      accent: exact ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠BAD=${bad}°, ∠CED=${ced}°`, color: "#9a5d00", bold: true, size: 12.2 },
        { text: "1. Z-pattern (AB ∥ CD):", bold: true, gap: 4 },
        { text: `x = ${xVal}°`, color: "#7035bb", bold: true },
        { text: "(alt. ∠s, AB ∥ CD)", sub: true },
        { text: "2. In △CDE (∠ sum of △):", bold: true, rule: true },
        { text: `y + ${xVal}° + ${ced}° = 180°`, color: C.ink },
        { text: `y = ${yVal}°`, color: C.pink, bold: true },
      ],
      badge: exact
        ? { text: "✓ Textbook: x = 59°, y = 29°", tone: "ok" }
        : { text: `Live: x = ${xVal}°, y = ${yVal}°`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("In Q12, $AB \\parallel CD$ and $AED$ is a straight line. Switch between the Z-pattern and $\\triangle CDE$, or adjust the angles to see how $x$ and $y$ respond."),
    svg, modes.el, sldA.el, sldE.el,
  );
}

/* ======================================================================== Q15 */
function q15(root) {
  let baf = 84;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "z", label: "1. Z-pattern (115°)" },
    { id: "x", label: "2. X-pattern: vert. opp." },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠BAF", min: 52, max: 102, step: 1, value: 84, fmt: (v) => `${v}°`, play: false })
    .on((v) => { baf = v; draw(); });

  let knobPos = [258, 62];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const cdg = 115;
    const daf = cdg - baf;
    const eag = daf;

    // Straight line DAG rising right at 42°
    const D = [174, 240];
    const A = polar(D, 42, 126);
    const G = polar(A, 42, 82);
    // CD // AB: from D toward C is 42 + 115 = 157°; from A toward B is 157 + 180 = 337°
    const Cpt = polar(D, 157, 132);
    const B = polar(A, 337, 126);
    // Ray AF is baf degrees clockwise from AB? Wait: B is at 337°, D is at 222° (42+180).
    // ∠DAB = 337 - 222 = 115°! Inside ∠DAB, ray AF sits baf° clockwise from AB => angle 337 - baf!
    const dirAF = 337 - baf;
    const F = polar(A, dirAF, 114);
    const E = polar(A, dirAF + 180, 90);
    knobPos = polar(A, dirAF + 180, 74);

    if (mode === "z") {
      highlightPattern(svg, [[Cpt, D], [D, A], [A, B]], C.amber, { width: 10, opacity: 0.34 });
    } else if (mode === "x") {
      highlightPattern(svg, [[D, G], [E, F]], "#7035bb", { width: 9, opacity: 0.32 });
    }

    // 115° at D
    angleBetween(svg, D, A, Cpt, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: "115°", textR: 43, textColor: "#9a5d00",
    });
    // ∠BAF at A
    angleBetween(svg, A, F, B, {
      r: 26, fill: C.blueSoft, stroke: C.blue,
      text: `${baf}°`, textR: 49, textColor: C.ink,
    });
    // ∠DAF at A
    angleBetween(svg, A, D, F, {
      r: 34, fill: "#eee7ff", stroke: "#7035bb",
      text: `${daf}°`, textR: 58, textColor: "#7035bb",
    });
    // ∠EAG at A (vertically opposite!)
    angleBetween(svg, A, G, E, {
      r: 34, fill: C.pinkSoft, stroke: C.pink,
      text: `${eag}°`, textR: 56, textColor: C.pink,
    });

    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, D, G, { "stroke-width": 2.2 });
    seg(svg, E, F, { "stroke-width": 2.2 });
    parArrow(svg, Cpt, D, { t: 0.5 });
    parArrow(svg, A, B, { t: 0.55 });

    vLetter(svg, Cpt, "C", -14, -4);
    vLetter(svg, D, "D", 4, 16);
    vLetter(svg, A, "A", -18, -6);
    vLetter(svg, B, "B", 14, 4);
    vLetter(svg, G, "G", 12, -10);
    vLetter(svg, E, "E", -6, -15);
    vLetter(svg, F, "F", -6, 15);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag orange dot E to rotate line EAF");

    predict(svg, "At A, which two angles are vertically opposite?", {
      title: "Q15 — Z-Angle & Vert. Opp.",
      accent: baf === 84 ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠CDG = 115°, ∠BAF = ${baf}°`, color: "#9a5d00", bold: true, size: 12 },
        { text: "1. Z-pattern (AB ∥ CD):", bold: true, gap: 4 },
        { text: `∠DAF + ${baf}° = 115°`, color: C.ink },
        { text: "(alt. ∠s, AB ∥ CD)", sub: true },
        { text: `∠DAF = ${daf}°`, color: "#7035bb", bold: true },
        { text: "2. Crossing lines DAG & EAF:", bold: true, rule: true },
        { text: `∠EAG = ∠DAF = ${eag}°`, color: C.pink, bold: true },
        { text: "(vert. opp. ∠s)", sub: true },
      ],
      badge: baf === 84
        ? { text: "✓ Textbook: ∠EAG = 31°", tone: "ok" }
        : { text: `Live: ∠EAG = ${eag}°`, tone: "info" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const D = [174, 240];
    const A = polar(D, 42, 126);
    const aE = ang(A, p);
    const aF = (aE + 180) % 360;
    let val = 337 - aF;
    if (val < 0) val += 360;
    if (val > 180) val -= 360;
    if (val > 35 && val < 112) {
      baf = Math.max(52, Math.min(102, round(snapTo(val, 84, 2.5))));
      sld.set(baf);
    }
  });

  draw();
  root.append(
    question("In Q15, $AB \\parallel CD$, while $DAG$ and $EAF$ are straight lines. Rotate line $EAF$ to see $\\angle DAF$ and $\\angle EAG$ stay equal as vertically opposite angles."),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q17 */
function q17(root) {
  let th = 65;
  let hop = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Full 3-hop relay" },
    { id: "h1", label: "Hop 1: C-int (∠BDE)" },
    { id: "h2", label: "Hop 2: Z-alt (∠DEG)" },
    { id: "h3", label: "Hop 3: Z-alt (m)" },
  ], hop, (m) => { hop = m; draw(); });

  const sld = slider({ label: "∠CBD", min: 45, max: 85, step: 1, value: 65, fmt: (v) => `${v}°`, play: false })
    .on((v) => { th = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const mVal = 180 - th;

    // Three parallel lines HF // ED // CA sloping down-right at -32° (so direction toward C/H is 148°, toward A/F is 328°)
    const dirLeft = 148;
    const dirRight = 328;
    const dirUp = dirLeft - th; // ∠CBD = th between BC (148°) and BD (148° - th)
    const B = [254, 260];
    const Cpt = polar(B, dirLeft, 138);
    const A = polar(B, dirRight, 54);
    const D = polar(B, dirUp, 74);
    const E = polar(D, dirLeft, 86);
    const G = polar(E, dirUp, 74);
    const Hpt = polar(G, dirLeft, 40);
    const F = polar(G, dirRight, 136);

    if (hop === "h1") {
      highlightPattern(svg, [[Cpt, B], [B, D], [D, E]], C.blue, { width: 10, opacity: 0.34 });
    } else if (hop === "h2") {
      highlightPattern(svg, [[B, D], [D, E], [E, G]], C.amber, { width: 10, opacity: 0.34 });
    } else if (hop === "h3") {
      highlightPattern(svg, [[D, E], [E, G], [G, Hpt]], "#7035bb", { width: 10, opacity: 0.34 });
    }

    // Given 65° at B
    angleBetween(svg, B, D, Cpt, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: `${th}°`, textR: 41, textColor: "#9a5d00",
    });
    // Hop 1: ∠BDE
    if (hop === "h1" || hop === "h2" || hop === "all") {
      angleBetween(svg, D, E, B, {
        r: 21, fill: C.blueSoft, stroke: C.blue,
        text: `${mVal}°`, textR: 42, textColor: C.ink,
      });
    }
    // Hop 2: ∠DEG
    if (hop === "h2" || hop === "h3" || hop === "all") {
      angleBetween(svg, E, D, G, {
        r: 21, fill: C.pinkSoft, stroke: C.pink,
        text: `${mVal}°`, textR: 41, textColor: C.pink,
      });
    }
    // Hop 3: m = ∠HGE
    if (hop === "h3" || hop === "all") {
      angleBetween(svg, G, Hpt, E, {
        r: 22, fill: "#eee7ff", stroke: "#7035bb",
        text: `m=${mVal}°`, textR: 50, textColor: "#7035bb",
      });
    }

    seg(svg, Cpt, A, { "stroke-width": 2.2 });
    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, D, E, { "stroke-width": 2.2 });
    seg(svg, E, G, { "stroke-width": 2.2 });
    seg(svg, Hpt, F, { "stroke-width": 2.2 });

    parArrow(svg, Cpt, B, { t: 0.52, count: 1 });
    parArrow(svg, E, D, { t: 0.5, count: 1 });
    parArrow(svg, G, F, { t: 0.55, count: 1 });
    parArrow(svg, B, D, { t: 0.5, count: 2 });
    parArrow(svg, E, G, { t: 0.5, count: 2 });

    vLetter(svg, Cpt, "C", -14, -4);
    vLetter(svg, B, "B", -4, 16);
    vLetter(svg, A, "A", 14, 6);
    vLetter(svg, D, "D", 14, -4);
    vLetter(svg, E, "E", -15, 6);
    vLetter(svg, G, "G", 6, -15);
    vLetter(svg, Hpt, "H", -14, -6);
    vLetter(svg, F, "F", 14, 6);

    predict(svg, "Which parallel pair justifies each step from B to G?", {
      title: "Q17 — 3-Hop Angle Relay",
      accent: th === 65 ? "#7035bb" : C.ink,
      lines: [
        { text: `Given: ∠CBD = ${th}°`, color: "#9a5d00", bold: true },
        { text: `Hop 1: ∠BDE = 180°−${th}° = ${mVal}°`, color: C.ink, bold: hop === "h1", gap: 4, size: 12.3 },
        { text: "(int. ∠s, ED ∥ CA)", sub: true },
        { text: `Hop 2: ∠DEG = ∠BDE = ${mVal}°`, color: C.pink, bold: hop === "h2", rule: true, size: 12.3 },
        { text: "(alt. ∠s, EG ∥ BD)", sub: true },
        { text: `Hop 3: m = ∠DEG = ${mVal}°`, color: "#7035bb", bold: true, rule: true, size: 12.5 },
        { text: "(alt. ∠s, HF ∥ ED)", sub: true },
      ],
      badge: th === 65
        ? { text: "✓ Textbook: m = 115°", tone: "ok" }
        : { text: `Live: m = ${mVal}°`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("In Q17, $HF \\parallel ED \\parallel CA$ and $EG \\parallel BD$. Click each hop to trace how $115^\\circ$ travels up the parallel staircase from $B$ to $G$."),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q19 */
function q19(root) {
  let ced = 36;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "c", label: "1. C-pattern (∠BDC)" },
    { id: "z", label: "2. Z-pattern (a)" },
    { id: "tri", label: "3. △CED (b)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠CED", min: 30, max: 54, step: 1, value: 36, fmt: (v) => `${v}°`, play: false })
    .on((v) => { ced = v; draw(); });

  let knobPos = [140, 270];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const abd = 96;
    const bdc = 180 - abd; // 84°
    const aVal = bdc;      // 84°
    const bVal = 180 - aVal - ced;

    const B = [278, 36];
    const A = [152, 36];
    // BDF goes down-right so ∠ABD = 96° => direction from B to D is 180 + 96 = 276°
    const dirBF = 276;
    const D = polar(B, dirBF, 88);
    const F = polar(D, dirBF, 142);
    const Cpt = [152, D[1]];
    // CE // BF: goes along dirBF from C; intersect with ray DE (at ∠CDE = bVal below DC)
    // Direction DC is 180°; ray DE is at 180 + bVal
    const dirDE = 180 + bVal;
    const rawE = meet(Cpt, polar(Cpt, dirBF, 260), D, polar(D, dirDE, 300)) || [164, 272];
    const E = rawE[1] > 278 ? meet(Cpt, polar(Cpt, dirBF, 260), [0, 278], [400, 278]) : rawE;
    knobPos = E;

    if (mode === "tri" || mode === "all") {
      S("polygon", {
        points: `${Cpt[0]},${Cpt[1]} ${D[0]},${D[1]} ${E[0]},${E[1]}`,
        fill: C.pinkSoft, opacity: mode === "tri" ? 0.55 : 0.22,
      }, svg);
    }
    if (mode === "c") {
      highlightPattern(svg, [[A, B], [B, D], [D, Cpt]], C.blue, { width: 10, opacity: 0.34 });
    } else if (mode === "z") {
      highlightPattern(svg, [[B, D], [D, Cpt], [Cpt, E]], "#7035bb", { width: 10, opacity: 0.34 });
    }

    // 96° at B
    angleBetween(svg, B, A, D, {
      r: 20, fill: C.amberSoft, stroke: C.amber,
      text: "96°", textR: 36, textColor: "#9a5d00",
    });
    // ∠BDC = 84°
    if (mode === "c" || mode === "z" || mode === "all") {
      angleBetween(svg, D, B, Cpt, {
        r: 20, fill: C.blueSoft, stroke: C.blue,
        text: "84°", textR: 36, textColor: C.ink,
      });
    }
    // a at C
    if (mode !== "c") {
      angleBetween(svg, Cpt, E, D, {
        r: 21, fill: "#eee7ff", stroke: "#7035bb",
        text: `a=${aVal}°`, textR: 42, textColor: "#7035bb",
      });
    }
    // b at D and ced at E
    if (mode === "tri" || mode === "all") {
      angleBetween(svg, D, Cpt, E, {
        r: 22, fill: C.pinkSoft, stroke: C.pink,
        text: `b=${bVal}°`, textR: 46, textColor: C.pink,
      });
      angleBetween(svg, E, D, Cpt, {
        r: 22, fill: C.amberSoft, stroke: C.amber,
        text: `${ced}°`, textR: 40, textColor: "#9a5d00",
      });
    }

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, B, F, { "stroke-width": 2.2 });
    seg(svg, Cpt, E, { "stroke-width": 2.2 });
    seg(svg, E, D, { "stroke-width": 2.2 });

    parArrow(svg, A, B, { t: 0.45, count: 1 });
    parArrow(svg, Cpt, D, { t: 0.45, count: 1 });
    parArrow(svg, Cpt, E, { t: 0.5, count: 2 });
    parArrow(svg, D, F, { t: 0.5, count: 2 });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 14, -4);
    vLetter(svg, Cpt, "C", -15, 0);
    vLetter(svg, D, "D", 16, 0);
    vLetter(svg, F, "F", 12, 12);
    vLetter(svg, E, "E", -14, 14);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag E along CE", 14, 18);

    predict(svg, "Move E. Which angle stays fixed, and which changes?", {
      title: "Q19 — Parallel + △CED",
      accent: ced === 36 ? "#7035bb" : C.ink,
      lines: [
        { text: "1. Int. ∠s (AB ∥ CD):", bold: true },
        { text: "∠BDC = 180° − 96° = 84°", color: C.ink },
        { text: "2. Alt. ∠s (CE ∥ BF):", bold: true, rule: true },
        { text: `a = ∠BDC = ${aVal}°`, color: "#7035bb", bold: true },
        { text: "3. In △CED (∠ sum of △):", bold: true, rule: true },
        { text: `${ced}° + 84° + b = 180°`, color: C.pink },
        { text: `b = ${bVal}°`, color: C.pink, bold: true },
      ],
      badge: ced === 36
        ? { text: "✓ Textbook: a = 84°, b = 60°", tone: "ok" }
        : { text: `Live: a = 84°, b = ${bVal}°`, tone: "info" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    // Project E along line through C in direction 276°
    const B = [278, 36];
    const D = polar(B, 276, 88);
    const Cpt = [152, D[1]];
    const u = [Math.cos(276 * RAD_LOCAL), -Math.sin(276 * RAD_LOCAL)];
    const len = Math.max(60, Math.min(165, (p[0] - Cpt[0]) * u[0] + (p[1] - Cpt[1]) * u[1]));
    const E = [Cpt[0] + u[0] * len, Cpt[1] + u[1] * len];
    const angED = ang(E, D);
    const angEC = ang(E, Cpt);
    let diff = angEC - angED;
    if (diff < 0) diff += 360;
    if (diff > 180) diff = 360 - diff;
    const val = Math.max(30, Math.min(54, round(snapTo(diff, 36, 2.5))));
    ced = val;
    sld.set(ced);
  });

  draw();
  root.append(
    question("Drag $E$ along $CE$. Use the parallel lines and the angle sum of $\\triangle CED$ to explain what changes."),
    svg, modes.el, sld.el,
  );
}
const RAD_LOCAL = Math.PI / 180;

/* ======================================================================== Q21 */
function q21(root) {
  let x = 57;
  const svg = scene(W, HH);
  const sld = slider({ label: "Trial x", min: 42, max: 72, step: 1, value: 57, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const abg = 2 * x + 10;
    const cgb = 180 - abg; // 170 - 2x
    const dge = 67;        // 180 - 113
    const sumG = cgb + x + dge; // 237 - x
    const ok = sumG === 180;

    // Three parallel lines AB // CD // EF tilted up-right at 18°
    const tilt = 18;
    const G = [248, 220];
    const Cpt = polar(G, tilt + 180, 146);
    const D = polar(G, tilt, 138);
    // Ray GE sits at angle (tilt + dge) = 85° from G
    const E = polar(G, tilt + dge, 136);
    const F = polar(E, tilt, 112);
    // Ray GB sits at angle (tilt + 180 - cgb) from G
    const dirGB = tilt + 180 - Math.max(12, Math.min(110, cgb));
    const B = polar(G, dirGB, 88);
    const A = polar(B, tilt + 180, 96);

    // Highlight straight line CGD
    highlightPattern(svg, [[Cpt, D]], ok ? "#7035bb" : C.red, { width: 9, opacity: 0.25 });

    // Angles at B and E
    angleBetween(svg, B, A, G, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: `${abg}°`, textR: 42, textColor: "#9a5d00", textDx: -8,
    });
    angleBetween(svg, E, G, F, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: "113°", textR: 43, textColor: C.ink,
    });

    // Three angles at G packing onto CGD!
    angleBetween(svg, G, B, Cpt, {
      r: 26, fill: C.amberSoft, stroke: C.amber,
      text: `${cgb}°`, textR: 46, textColor: "#9a5d00", textDx: 4, textDy: 4,
    });
    // Middle wedge shown at exact algebraic size `x` starting CCW from GE!
    angleWedge(svg, G, tilt + dge, x, {
      r: 34, fill: ok ? "#eee7ff" : C.redSoft, stroke: ok ? "#7035bb" : C.red,
      text: `x=${x}°`, textR: 58, textColor: ok ? "#7035bb" : C.red,
    });
    angleBetween(svg, G, D, E, {
      r: 28, fill: C.blueSoft, stroke: C.blue,
      text: "67°", textR: 50, textColor: C.ink,
    });

    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, E, F, { "stroke-width": 2.2 });
    seg(svg, B, G, { "stroke-width": 2.2 });
    seg(svg, G, E, { "stroke-width": 2.2 });

    parArrow(svg, A, B, { t: 0.45 });
    parArrow(svg, Cpt, G, { t: 0.4 });
    parArrow(svg, E, F, { t: 0.5 });

    vLetter(svg, A, "A", -14, 4);
    vLetter(svg, B, "B", 6, -15);
    vLetter(svg, Cpt, "C", -14, 4);
    vLetter(svg, G, "G", 4, 17);
    vLetter(svg, D, "D", 14, -4);
    vLetter(svg, E, "E", -14, -6);
    vLetter(svg, F, "F", 14, -4);

    dragHint(svg, ok ? "✓ Three angles at G pack to 180°!" : "Slide x until the 3 wedges at G fit 180° flush");

    predict(svg, "Which three angles together make a straight angle at G?", {
      title: "Q21 — Angles at G",
      accent: ok ? "#7035bb" : C.red,
      lines: [
        { text: `Trial: x = ${x}°`, bold: true, color: C.ink },
        { text: `∠CGB = 170°−2x = ${cgb}°`, color: "#9a5d00", gap: 3 },
        { text: "(int. ∠s, AB ∥ CD)", sub: true },
        { text: "∠DGE = 180°−113° = 67°", color: C.ink },
        { text: "(int. ∠s, EF ∥ CD)", sub: true },
        { text: "On straight line CGD:", bold: true, rule: true },
        { text: `${cgb}° + ${x}° + 67° = ${sumG}°`, color: ok ? "#7035bb" : C.red, bold: true },
      ],
      badge: ok
        ? { text: "✓ Exact fit! x = 57°", tone: "ok" }
        : { text: `Sum = ${sumG}° ≠ 180°`, tone: "bad" },
    });
  }

  draw();
  root.append(
    question("In Q21, $CGD$ is a straight line and $AB \\parallel CD \\parallel EF$. Slide $x$ to watch the three angles at $G$ pack together until their sum hits $180^\\circ$."),
    svg, sld.el,
  );
}

/* ======================================================================== Q22 */
function q22(root) {
  let auxY = 92; // starts above E (yE = 158) so student drags it DOWN into place!
  let a1 = 42;
  let a2 = 28;
  const svg = scene(W, HH);
  const yE = 158;

  const sld1 = slider({ label: "∠ABE", min: 25, max: 60, step: 1, value: 42, fmt: (v) => `${v}°`, play: false })
    .on((v) => { a1 = v; draw(); });
  const sld2 = slider({ label: "∠CDE", min: 20, max: 52, step: 1, value: 28, fmt: (v) => `${v}°`, play: false })
    .on((v) => { a2 = v; draw(); });

  const bar = tools([
    ["Snap EF to vertex E", () => { auxY = yE; draw(); }],
    ["Lift EF away", () => { auxY = 92; draw(); }],
    ["Reset 42° & 28°", () => { a1 = 42; a2 = 28; auxY = yE; sld1.set(42); sld2.set(28); }],
  ]);

  let knobPos = [348, auxY];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const E = [118, yE];
    const B = polar(E, a1, 134);
    const D = polar(E, 360 - a2, 168);
    const A = [56, B[1]];
    const Cpt = [56, D[1]];
    const snapped = Math.abs(auxY - yE) <= 8;
    const drawY = snapped ? yE : auxY;
    const F = [348, drawY];
    knobPos = F;

    if (snapped) {
      highlightPattern(svg, [[A, B], [B, E], [E, F]], C.amber, { width: 9, opacity: 0.28 });
      highlightPattern(svg, [[Cpt, D], [D, E], [E, F]], C.blue, { width: 9, opacity: 0.28 });
    }

    // Given angles
    angleBetween(svg, B, A, E, {
      r: 26, fill: C.amberSoft, stroke: C.amber,
      text: `${a1}°`, textR: 49, textColor: "#9a5d00",
    });
    angleBetween(svg, D, E, Cpt, {
      r: 28, fill: C.blueSoft, stroke: C.blue,
      text: `${a2}°`, textR: 53, textColor: C.ink,
    });

    if (snapped) {
      angleBetween(svg, E, B, F, {
        r: 32, fill: C.amberSoft, stroke: C.amber,
        text: `${a1}°`, textR: 56, textColor: "#9a5d00",
      });
      angleBetween(svg, E, F, D, {
        r: 38, fill: C.blueSoft, stroke: C.blue,
        text: `${a2}°`, textR: 64, textColor: C.ink,
      });
    } else {
      angleBetween(svg, E, B, D, {
        r: 30, fill: C.redSoft, stroke: C.red,
        text: "x = ?", textR: 54, textColor: C.red,
      });
    }

    // Auxiliary dashed line
    const Lstart = snapped ? E : [76, drawY];
    auxLine(svg, Lstart, F, "#7035bb", 2.4);
    parArrow(svg, Lstart, F, { t: 0.56, color: "#7035bb" });
    vLetter(svg, F, "F", 16, 0, "#7035bb");

    // Main figure
    seg(svg, A, B, { "stroke-width": 2.3 });
    seg(svg, B, E, { "stroke-width": 2.3 });
    seg(svg, E, D, { "stroke-width": 2.3 });
    seg(svg, Cpt, D, { "stroke-width": 2.3 });
    parArrow(svg, A, B, { t: 0.42 });
    parArrow(svg, Cpt, D, { t: 0.42 });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 14, -4);
    vLetter(svg, E, "E", -16, 0);
    vLetter(svg, Cpt, "C", -14, 0);
    vLetter(svg, D, "D", 15, 2);

    knob(svg, knobPos, C.amber);
    dragHint(svg, snapped ? "✓ EF splits x into two Z-angles!" : "Drag purple line EF down onto vertex E!");

    const xVal = a1 + a2;
    const exact = a1 === 42 && a2 === 28;
    predict(svg, "How does the line through E divide the unknown angle?", {
      title: "Q22 — Auxiliary Line Splitter",
      accent: snapped ? "#7035bb" : C.ink,
      lines: snapped ? [
        { text: "Draw EF ∥ AB ∥ CD through E:", bold: true, color: "#7035bb", size: 12.2 },
        { text: `∠BEF = ${a1}°`, color: "#9a5d00", bold: true, gap: 4 },
        { text: "(alt. ∠s, AB ∥ EF)", sub: true },
        { text: `∠DEF = ${a2}°`, color: C.ink, bold: true, gap: 2 },
        { text: "(alt. ∠s, EF ∥ CD)", sub: true },
        { text: `x = ${a1}° + ${a2}° = ${xVal}°`, color: "#7035bb", bold: true, rule: true, size: 14.5 },
      ] : [
        { text: `Given: ∠ABE = ${a1}°, ∠CDE = ${a2}°`, color: "#9a5d00", bold: true, size: 12 },
        { text: "No direct Z or C pattern yet!", color: C.red, bold: true, gap: 6 },
        { text: "Drag the purple dashed line", gap: 4 },
        { text: "down to touch bend vertex E", },
        { text: "to split x into 2 Z-angles.", },
      ],
      badge: snapped
        ? (exact ? { text: "✓ Textbook: x = 70°", tone: "ok" } : { text: `Live: x = ${a1}° + ${a2}° = ${xVal}°`, tone: "info" })
        : { text: "Drag EF down to E →", tone: "amber" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    auxY = Math.max(70, Math.min(250, p[1]));
    if (Math.abs(auxY - yE) < 14) auxY = yE;
    draw();
  });

  draw();
  root.append(
    question("In Q22, $AB \\parallel CD$. Drag the purple parallel line $EF$ onto bend $E$ to split $x$ into two alternate angles, then test other values of $\\angle ABE$ and $\\angle CDE$."),
    svg, bar, sld1.el, sld2.el,
  );
}

/* ======================================================================== Q25 */
function q25(root) {
  let ext = 0; // 0..1 extension of BG toward P on DF
  let showA = true;
  const svg = scene(W, HH);
  const bar = tools([
    ["Produce BG to P", () => { ext = 1; draw(); }],
    ["Retract BG", () => { ext = 0; draw(); }],
    ["Toggle ∠a = 50° (at G)", (on) => { showA = !showA; draw(); }],
  ]);

  let knobPos = [235, 118];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    // Two parallel lines ABC // DEF rising right at 68°!
    // So angle from B to A is 68°, B to C is 248°, BG is horizontal right (0°): ∠ABG = 68°!
    const B = [126, 118];
    const A = polar(B, 68, 76);
    const Cpt = polar(B, 248, 166);
    const P = [332, 118];
    const D = polar(P, 68, 76);
    const E = polar(P, 248, 108);
    const F = polar(E, 248, 60);
    // G sits on BP; H sits on horizontal through E so ∠BGH = 50° (reflex 310°)!
    // Wait: BG goes right (0°), so GB is 180°, GH goes down-left at 180 + 50 = 230°!
    const G = [212, 118];
    const Hpt = meet(G, polar(G, 230, 180), E, polar(E, 180, 240)) || [130, 218];
    const curP = along(G, P, ext);
    knobPos = curP;
    const hit = ext >= 0.96;

    if (hit) {
      highlightPattern(svg, [[A, B], [B, P], [P, E]], C.blue, { width: 9, opacity: 0.25 });
      highlightPattern(svg, [[B, P], [P, F], [Hpt, E]], "#7035bb", { width: 9, opacity: 0.25 });
    }

    // Reflex 310° at G (and interior 50° when showA)
    angleBetween(svg, G, B, Hpt, {
      reflex: true, r: 21, fill: C.amberSoft, stroke: C.amber, opacity: 0.55,
      text: "310°", textR: 40, textColor: "#9a5d00",
    });
    if (showA) {
      angleBetween(svg, G, B, Hpt, {
        r: 22, fill: C.pinkSoft, stroke: C.pink,
        text: "50°", textR: 39, textColor: C.pink, size: 12.5,
      });
      angleBetween(svg, Hpt, G, E, {
        r: 24, fill: C.pinkSoft, stroke: C.pink,
        text: "a=50°", textR: 50, textColor: C.pink,
      });
    }

    // 68° at B
    angleBetween(svg, B, G, A, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: "68°", textR: 41, textColor: C.ink,
    });

    if (hit) {
      angleBetween(svg, P, B, E, {
        r: 23, fill: C.blueSoft, stroke: C.blue,
        text: "68°", textR: 43, textColor: C.ink,
      });
      angleBetween(svg, E, Hpt, F, {
        r: 24, fill: "#eee7ff", stroke: "#7035bb",
        text: "b=68°", textR: 50, textColor: "#7035bb",
      });
    }

    // Produced dashed ray G -> curP
    if (ext > 0.02) {
      auxLine(svg, G, curP, "#7035bb", 2.4);
    }

    // Main lines
    seg(svg, A, Cpt, { "stroke-width": 2.2 });
    seg(svg, D, F, { "stroke-width": 2.2 });
    seg(svg, B, G, { "stroke-width": 2.2 });
    seg(svg, G, Hpt, { "stroke-width": 2.2 });
    seg(svg, Hpt, E, { "stroke-width": 2.2 });

    parArrow(svg, B, Cpt, { t: 0.55, count: 1 });
    parArrow(svg, P, E, { t: 0.55, count: 1 });
    parArrow(svg, B, G, { t: 0.45, count: 2 });
    parArrow(svg, Hpt, E, { t: 0.52, count: 2 });

    vLetter(svg, A, "A", 12, -8);
    vLetter(svg, B, "B", -15, -2);
    vLetter(svg, Cpt, "C", -14, 6);
    vLetter(svg, D, "D", 14, -6);
    vLetter(svg, E, "E", 15, 2);
    vLetter(svg, F, "F", 12, 10);
    vLetter(svg, G, "G", 0, -16);
    vLetter(svg, Hpt, "H", -14, 12);
    if (hit) vLetter(svg, P, "P", 16, -2, "#7035bb");

    knob(svg, knobPos, C.amber);
    dragHint(svg, hit ? "✓ Produced BG meets DF at P!" : "Drag orange dot rightwards to produce BG to DF");

    predict(svg, "Extend BG. Which angle can you now read at P?", {
      title: "Q25 — Produce BG to P",
      accent: hit ? "#7035bb" : C.ink,
      lines: [
        { text: "1. Find a (∠s at a pt. G):", bold: true },
        { text: "∠BGH = 360° − 310° = 50°", color: C.pink },
        { text: "a = ∠BGH = 50°  (alt. ∠s)", color: C.pink, bold: true },
        { text: "2. Produce BG to meet DF at P:", bold: true, rule: true, color: hit ? "#7035bb" : C.amber, size: 12.2 },
        ...(hit ? [
          { text: "∠BPE = ∠ABG = 68° (alt.)", color: C.ink },
          { text: "b = ∠BPE = 68° (corr.)", color: "#7035bb", bold: true },
        ] : [
          { text: "Drag the orange dot right", sub: true },
          { text: "until ray BG hits DF at P.", sub: true },
        ]),
      ],
      badge: hit
        ? { text: "✓ Solved: a = 50°, b = 68°", tone: "ok" }
        : { text: "Drag dot to produce BG →", tone: "amber" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const t = (p[0] - 212) / (332 - 212);
    ext = Math.max(0, Math.min(1, t > 0.88 ? 1 : t));
    draw();
  });

  draw();
  root.append(
    question("In Q25, $AC \\parallel DF$ and $BG \\parallel HE$. Drag the orange handle rightwards to produce $BG$ until it meets $DF$ at $P$, unlocking $b$."),
    svg, bar,
  );
}

/* ======================================================================== Q28 */
function q28(root) {
  let x = 60;
  let showCJ = true;
  let showDH = true;
  const svg = scene(W, HH);

  const sld = slider({ label: "Trial x = ∠BCD", min: 45, max: 72, step: 1, value: 60, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });

  const bar = tools([
    ["Toggle CJ ∥ DE", () => { showCJ = !showCJ; draw(); }],
    ["Toggle DH ∥ BC", () => { showDH = !showDH; draw(); }],
    ["Snap x = 60°", () => { x = 60; sld.set(60); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const lhs = 2 * x;
    const dcj = 180 - 2 * x;
    const rhs = x + dcj; // 180 - x
    const ok = x === 60;

    // Geometry: AB horizontal left, BC rises at (180 - 2x) = 60° at x=60°!
    const B = [126, 174];
    const A = [54, 174];
    const dirBC = 180 - Math.min(138, Math.max(92, 2 * x));
    const Cpt = polar(B, dirBC, 118);
    // CD goes down-right so ∠BCD = x => direction from C to B is dirBC+180, CCW by x => dirBC+180+x
    const dirCD = dirBC + 180 + x;
    const D = polar(Cpt, dirCD, 98);
    const E = [D[0] + 104, D[1]];
    // EF // CB goes down-left from E at dirBC + 180
    const F = polar(E, dirBC + 180, 106);
    const G = [F[0] + 92, F[1]];

    const J = [Cpt[0] + 60, Cpt[1]];
    const Hpt = polar(D, dirBC, 72);

    // Highlight C-shape or Z-chain at x=60
    if (showCJ) {
      auxLine(svg, Cpt, J, "#7035bb", 2.2);
      parArrow(svg, Cpt, J, { t: 0.56, color: "#7035bb" });
      vLetter(svg, J, "J", 12, -10, "#7035bb");
      angleBetween(svg, Cpt, D, J, {
        r: 22, fill: C.blueSoft, stroke: C.blue,
        text: `${dcj}°`, textR: 46, textColor: C.ink, size: 12,
      });
    }
    if (showDH) {
      auxLine(svg, D, Hpt, C.pink, 2.2);
      parArrow(svg, D, Hpt, { t: 0.58, count: 2, color: C.pink });
      vLetter(svg, Hpt, "H", 16, -2, C.pink);
      angleBetween(svg, D, Hpt, E, {
        r: 22, fill: C.pinkSoft, stroke: C.pink,
        text: `${2 * x - x}°`, textR: 45, textColor: C.pink, size: 12.5,
      });
    }

    // Main angle wedges
    angleBetween(svg, B, A, Cpt, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: `${2 * x}°`, textR: 42, textColor: "#9a5d00", size: 12.5,
    });
    angleBetween(svg, Cpt, B, D, {
      r: 24, fill: ok ? "#eee7ff" : C.redSoft, stroke: ok ? "#7035bb" : C.red,
      text: `${x}°`, textR: 45, textColor: ok ? "#7035bb" : C.red, size: 12.5,
    });
    angleBetween(svg, F, E, G, {
      r: 23, fill: "#eee7ff", stroke: "#7035bb",
      text: `${ok ? "60°" : `${x}°`}`, textR: 44, textColor: "#7035bb", size: 13,
    });

    // Main segments
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, B, Cpt, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, D, E, { "stroke-width": 2.2 });
    seg(svg, E, F, { "stroke-width": 2.2 });
    seg(svg, F, G, { "stroke-width": 2.2 });

    parArrow(svg, A, B, { t: 0.45, count: 1 });
    parArrow(svg, D, E, { t: 0.55, count: 1 });
    parArrow(svg, F, G, { t: 0.55, count: 1 });
    parArrow(svg, B, Cpt, { t: 0.5, count: 2 });
    parArrow(svg, F, E, { t: 0.5, count: 2 });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 6, 16);
    vLetter(svg, Cpt, "C", 0, -16);
    vLetter(svg, D, "D", -12, 14);
    vLetter(svg, E, "E", 14, -6);
    vLetter(svg, F, "F", -14, 6);
    vLetter(svg, G, "G", 14, 0);

    predict(svg, "How do the lines through C and D help compare the angles?", {
      title: "Q28 — Two Auxiliary Lines",
      accent: ok ? "#7035bb" : C.red,
      lines: [
        { text: `Let ∠BCD = x = ${x}°`, bold: true, color: C.ink },
        { text: `∠ABC = ∠CDE = 2x = ${lhs}°`, color: "#9a5d00", size: 12.2 },
        { text: "1. Draw CJ ∥ DE:", bold: true, rule: true, color: "#7035bb" },
        { text: `∠DCJ = 180° − 2x = ${dcj}°`, color: C.ink, size: 12.3 },
        { text: `∠BCJ = x + ∠DCJ = ${rhs}°`, color: ok ? "#7035bb" : C.red, bold: true, size: 12.3 },
        { text: `Need ∠BCJ = ∠ABC (${lhs}°)!`, sub: true },
        { text: "2. Draw DH ∥ BC:", bold: true, rule: true, color: C.pink },
        { text: `∠EFG = ∠EDH = x = ${x}°`, color: C.pink, bold: true, size: 12.5 },
      ],
      badge: ok
        ? { text: "✓ 2x = 180°−x ⇒ ∠EFG = 60°", tone: "ok" }
        : { text: `∠ABC=${lhs}° ≠ ∠BCJ=${rhs}°`, tone: "bad" },
    });
  }

  draw();
  root.append(
    question("In Q28, $AB \\parallel DE \\parallel FG$, $BC \\parallel FE$ and $\\angle ABC = \\angle CDE = 2\\angle BCD$. Toggle the two auxiliary lines $CJ$ and $DH$ and tune $x$ until $\\angle BCJ = \\angle ABC$."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q29 */
function q29(root) {
  let x = 120;
  let z = 95;
  let showAux = true;
  const svg = scene(W, HH);

  const sldX = slider({ label: "Obtuse x", min: 94, max: 154, step: 1, value: 120, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });
  const sldZ = slider({ label: "Obtuse z", min: 94, max: 154, step: 1, value: 95, fmt: (v) => `${v}°`, play: false })
    .on((v) => { z = v; draw(); });

  const bar = tools([
    ["Toggle FE ∥ AB ∥ CD", () => { showAux = !showAux; draw(); }],
    ["Preset: 100°, 110°, 150°", () => { x = 100; z = 150; sldX.set(100); sldZ.set(150); }],
    ["Preset: 120°, 145°, 95°", () => { x = 120; z = 95; sldX.set(120); sldZ.set(95); }],
    ["Preset: 120°, 120°, 120°", () => { x = 120; z = 120; sldX.set(120); sldZ.set(120); }],
  ]);

  let knobPos = [225, 250];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const y = 360 - x - z;
    const allObtuse = x > 90 && x < 180 && y > 90 && y < 180 && z > 90 && z < 180;
    const bef = 180 - x;
    const def = 180 - z;

    // Vertical parallel lines AB // CD (A top-left, B mid-left; C top-right, D mid-right)
    const xL = 88;
    const xR = 344;
    const A = [xL, 42];
    const Cpt = [xR, 42];
    // Anchor E at bottom-center-ish, derive B and D cleanly from x and z!
    // Vertical up from B is 90°; ray BE goes down-right at angle 90 - x!
    // Vertical up from D is 90°; ray DE goes down-left at angle 90 + z!
    const yE = 268;
    // Choose xE proportionally so both B and D stay nicely inside y = 105..220
    const tanL = Math.tan((x - 90) * RAD_LOCAL); // slope down-right from B to E
    const tanR = Math.tan((z - 90) * RAD_LOCAL); // slope down-left from D to E
    const xE = xL + (xR - xL) * (tanR / Math.max(0.05, tanL + tanR));
    const E = [Math.max(xL + 60, Math.min(xR - 60, xE)), yE];
    const yB = Math.max(102, Math.min(232, E[1] - (E[0] - xL) * tanL));
    const yD = Math.max(102, Math.min(232, E[1] - (xR - E[0]) * tanR));
    const B = [xL, yB];
    const D = [xR, yD];
    const F = [E[0], 54];
    knobPos = E;

    if (showAux) {
      auxLine(svg, F, E, "#7035bb", 2.3);
      parArrow(svg, F, E, { t: 0.45, color: "#7035bb" });
      vLetter(svg, F, "F", 0, -15, "#7035bb");
      angleBetween(svg, E, B, F, {
        r: 30, fill: C.amberSoft, stroke: C.amber,
        text: `${bef}°`, textR: 52, textColor: "#9a5d00", size: 12,
      });
      angleBetween(svg, E, F, D, {
        r: 36, fill: C.blueSoft, stroke: C.blue,
        text: `${def}°`, textR: 58, textColor: C.ink, size: 12,
      });
    } else {
      angleBetween(svg, E, B, D, {
        r: 22, fill: allObtuse ? "#eee7ff" : C.redSoft, stroke: allObtuse ? "#7035bb" : C.red,
        text: `y=${y}°`, textR: 38, textColor: allObtuse ? "#7035bb" : C.red,
      });
    }

    // x at B, z at D
    angleBetween(svg, B, E, A, {
      r: 20, fill: C.amberSoft, stroke: C.amber,
      text: `x=${x}°`, textR: 35, textColor: "#9a5d00", textDx: -2, textDy: -14,
    });
    angleBetween(svg, D, Cpt, E, {
      r: 20, fill: C.blueSoft, stroke: C.blue,
      text: `z=${z}°`, textR: 35, textColor: C.ink, textDx: 2, textDy: -14,
    });

    seg(svg, A, B, { "stroke-width": 2.3 });
    seg(svg, Cpt, D, { "stroke-width": 2.3 });
    seg(svg, B, E, { "stroke-width": 2.3 });
    seg(svg, E, D, { "stroke-width": 2.3 });
    parArrow(svg, A, B, { t: 0.42 });
    parArrow(svg, Cpt, D, { t: 0.42 });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", -15, 6);
    vLetter(svg, Cpt, "C", 14, 0);
    vLetter(svg, D, "D", 15, 6);
    vLetter(svg, E, "E", 0, 18);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Slide x & z (or pick a preset) to explore x + y + z = 360°");

    predict(svg, "Change the two outer angles. What happens to the sum of all three?", {
      title: "Q29 — Obtuse Sandbox",
      accent: allObtuse ? "#7035bb" : C.red,
      lines: [
        { text: "Draw vertical FE ∥ AB ∥ CD:", bold: true, color: "#7035bb", size: 12.2 },
        { text: `∠BEF = 180° − x = ${bef}°`, color: "#9a5d00", gap: 3 },
        { text: `∠DEF = 180° − z = ${def}°`, color: C.ink },
        { text: `y = ${bef}° + ${def}° = ${y}°`, color: allObtuse ? "#7035bb" : C.red, bold: true, rule: true },
        { text: `Always: x + y + z = 360°`, bold: true, color: C.ink, gap: 4 },
        { text: `Check obtuse (90° < ∠ < 180°):`, sub: true },
        { text: `x=${x}°, y=${y}°, z=${z}°`, color: allObtuse ? "#7035bb" : C.red, bold: true },
      ],
      badge: allObtuse
        ? { text: "✓ Valid! All 3 angles obtuse", tone: "ok" }
        : { text: `✗ y = ${y}° is NOT obtuse!`, tone: "bad" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    // Dragging E horizontally trades x and z while keeping y fixed!
    const xL = 88, xR = 344;
    const t = Math.max(0.18, Math.min(0.82, (p[0] - xL) / (xR - xL)));
    const newX = round(95 + t * 55);
    const newZ = round(95 + (1 - t) * 55);
    x = newX;
    z = newZ;
    sldX.set(x);
    sldZ.set(z);
  });

  draw();
  root.append(
    question("Keep $AB\\parallel CD$. Vary the obtuse angles $x$ and $z$ and use the auxiliary line $FE$ to investigate $x+y+z$."),
    svg, bar, sldX.el, sldZ.el,
  );
}

/* ================================================================ registry */
const WIDGETS = {
  q6, q7, q10, q12, q15, q17, q19, q21, q22, q25, q28, q29,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root, part) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  if (part && id === "q6") {
    const idx = { a: 0, b: 1, c: 2 }[part];
    if (idx != null) {
      const stop = tabbed(root, ["(a) Corr. ∠s", "(b) Alt. ∠s", "(c) Int. ∠s + Reflex"], [q6a, q6b, q6c], idx);
      return stop;
    }
  }
  return fn(root);
}
