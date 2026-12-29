import { predict } from "../../engine/widgets/s1-predict.js";
/**
 * Interactive graphics for S1 JM09 (C) — Proving Parallel Lines.
 * Covers ALL 11 diamond-marked questions (9 green + 2 blue Challenge diamonds):
 * Q2, Q4, Q5, Q7, Q12, Q16, Q17, Q20, Q22, Q24 (Snooker), Q25 (Carmen's claim).
 */

import { S, C, scene, clear, slider, question } from "../../engine/widgets/kit.js";
import { seg, tabbed, tools, dragPoint, knob, rightMark } from "../../engine/widgets/story.js";
import {
  polar, ang, meet, along, canvasBg, parArrow, angleBetween, angleWedge,
  highlightPattern, vLetter, auxLine, modeBar, dragHint, snapTo,
} from "../../engine/widgets/angles.js";

const W = 680;
const HH = 316;
const round = (v) => Math.round(v);

/* ======================================================================== Q2 */
function q2a(root) {
  let crh = 47;
  let extend = false;
  const svg = scene(W, HH);

  const sld = slider({ label: "∠CRH", min: 38, max: 56, step: 1, value: 47, fmt: (v) => `${v}°`, play: false })
    .on((v) => { crh = v; draw(); });

  const bar = tools([
    ["Toggle line extensions", () => { extend = !extend; draw(); }],
    ["Textbook (47°)", () => { crh = 47; sld.set(47); }],
    ["Make parallel (44°)", () => { crh = 44; sld.set(44); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const apr = 119;
    const hrf = 75;
    const crf = crh + hrf;
    const isPar = crf === apr;

    // Transversal EPRF going down-right at angle (180 + 119) = 299°
    const P = [184, 96];
    const dirPF = 299;
    const E = polar(P, dirPF - 180, 62);
    const R = polar(P, dirPF, 114);
    const F = polar(R, dirPF, 80);
    // Line AB horizontal through P (A left 180°, B right 0°) => ∠APR = 299° - 180° = 119°
    const A = [68, P[1]];
    const B = [342, P[1]];
    // Line CD through R: direction RC = dirPF - crf (so ∠CRF = crf!). Parallel when crf = 119 => RC = 180°!
    // Exaggerate small angular mismatch visually (x2.5) so students clearly see non-parallel tilt!
    const diff = crf - apr;
    const dirRC = 180 - diff * 2.4;
    const Cpt = polar(R, dirRC, 134);
    const D = polar(R, dirRC + 180, 126);
    const Hpt = polar(R, dirPF - hrf, 74);

    if (extend && !isPar) {
      auxLine(svg, A, [16, P[1]], C.red, 1.5);
      auxLine(svg, Cpt, polar(R, dirRC, 200), C.red, 1.5);
      auxLine(svg, B, [408, P[1]], C.red, 1.5);
      auxLine(svg, D, polar(R, dirRC + 180, 175), C.red, 1.5);
    }
    if (isPar) {
      highlightPattern(svg, [[A, P], [P, F], [Cpt, R]], "#7035bb", { width: 10, opacity: 0.28 });
    }

    angleBetween(svg, P, A, R, {
      r: 23, fill: C.amberSoft, stroke: C.amber,
      text: "119°", textR: 46, textColor: "#9a5d00",
    });
    angleBetween(svg, R, Cpt, Hpt, {
      r: 24, fill: C.blueSoft, stroke: C.blue,
      text: `${crh}°`, textR: 45, textColor: C.ink,
    });
    angleBetween(svg, R, Hpt, F, {
      r: 30, fill: C.pinkSoft, stroke: C.pink,
      text: "75°", textR: 51, textColor: C.pink,
    });

    seg(svg, E, F, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    seg(svg, R, Hpt, { "stroke-width": 1.9 });
    if (isPar) {
      parArrow(svg, A, P, { t: 0.45, color: "#7035bb" });
      parArrow(svg, Cpt, R, { t: 0.45, color: "#7035bb" });
    }

    vLetter(svg, E, "E", -10, -10);
    vLetter(svg, F, "F", 10, 10);
    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 14, 0);
    vLetter(svg, P, "P", 14, -12);
    vLetter(svg, Cpt, "C", -14, 0);
    vLetter(svg, D, "D", 14, 0);
    vLetter(svg, R, "R", 14, -12);
    vLetter(svg, Hpt, "H", -12, 12);

    dragHint(svg, isPar ? "✓ Corr. ∠s equal ⇒ AB ∥ CD!" : "Match the corresponding angles at the two crossings.", 14, 302);

    predict(svg, "Which pair of corresponding angles would prove the lines parallel?", {
      title: "Q2 (a) — Test Corr. ∠s",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "Find total ∠CRF:", bold: true },
        { text: `∠CRF = ${crh}° + 75° = ${crf}°`, color: C.ink, bold: true },
        { text: "Compare with ∠APR:", bold: true, rule: true },
        { text: `∠APR = 119°`, color: "#9a5d00" },
        { text: isPar ? "∠APR = ∠CRF = 119°" : `119° ≠ ${crf}°  (off by ${Math.abs(diff)}°)`, color: isPar ? "#7035bb" : C.red, bold: true },
        { text: isPar ? "(corr. ∠s equal)" : "Lines tilt & will intersect!", sub: true },
      ],
      badge: isPar
        ? { text: "✓ AB ∥ CD (corr. ∠s equal)", tone: "ok" }
        : { text: crh === 47 ? "✗ Textbook: AB is NOT ∥ CD" : "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("In Q2(a), $EPRF$ is a straight line. Test whether $AB \\parallel CD$ by comparing $\\angle APR = 119^\\circ$ with $\\angle CRF = \\angle CRH + 75^\\circ$."),
    svg, bar, sld.el,
  );
}

function q2b(root) {
  let drf = 60;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "st", label: "1. Straight line EF" },
    { id: "f", label: "2. F-pattern (corr. ∠s)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠DRF", min: 45, max: 75, step: 1, value: 60, fmt: (v) => `${v}°`, play: false })
    .on((v) => { drf = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const dre = 180 - drf;
    const isPar = dre === 120;
    const diff = dre - 120;

    // Transversal EPRF sloping down-right at 300° (so PE is 120° -> ∠EPB = 120°)
    const P = [184, 108];
    const dirPF = 300;
    const E = polar(P, 120, 74);
    const R = polar(P, dirPF, 102);
    const F = polar(R, dirPF, 76);
    const A = [68, P[1]];
    const B = [348, P[1]];
    // Parallel RD is at 0°; tilt RD gently when dre != 120°
    const dirRD = -diff * 1.4;
    const D = polar(R, dirRD, 126);
    const Cpt = polar(R, dirRD + 180, 152);

    if (mode === "st") {
      highlightPattern(svg, [[E, F]], C.blue, { width: 10, opacity: 0.3 });
    } else if (mode === "f" || isPar) {
      highlightPattern(svg, [[E, R], [P, B], [R, D]], isPar ? "#7035bb" : C.red, { width: 10, opacity: 0.25 });
    }

    angleBetween(svg, P, B, E, {
      r: 23, fill: C.amberSoft, stroke: C.amber,
      text: "120°", textR: 45, textColor: "#9a5d00",
    });
    angleBetween(svg, R, D, F, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: `${drf}°`, textR: 42, textColor: C.ink,
    });
    angleBetween(svg, R, D, E, {
      r: 24, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${dre}°`, textR: 47, textColor: isPar ? "#7035bb" : C.red,
    });

    seg(svg, E, F, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    if (isPar) {
      parArrow(svg, A, P, { t: 0.45, color: "#7035bb" });
      parArrow(svg, Cpt, R, { t: 0.45, color: "#7035bb" });
    }

    vLetter(svg, E, "E", -10, -10);
    vLetter(svg, F, "F", 10, 10);
    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 14, 0);
    vLetter(svg, P, "P", -14, 14);
    vLetter(svg, Cpt, "C", -14, 0);
    vLetter(svg, D, "D", 14, 0);
    vLetter(svg, R, "R", -16, 12);

    predict(svg, "Which angle beside DRF completes a straight angle?", {
      title: "Q2 (b) — Straight Line + F",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "1. Adj. ∠s on st. line EF:", bold: true },
        { text: `∠DRE = 180° − ${drf}° = ${dre}°`, color: isPar ? "#7035bb" : C.red, bold: true },
        { text: "2. Compare corr. ∠s:", bold: true, rule: true },
        { text: "∠BPE = 120°", color: "#9a5d00" },
        { text: isPar ? "∠DRE = ∠BPE = 120°" : `${dre}° ≠ 120°`, color: isPar ? "#7035bb" : C.red, bold: true },
        { text: isPar ? "(corr. ∠s equal)" : "Adjust ∠DRF to 60°!", sub: true },
      ],
      badge: isPar
        ? { text: "✓ Textbook: AB ∥ CD", tone: "ok" }
        : { text: "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("In Q2(b), $EPRF$ is a straight line. Find $\\angle DRE$ first, then test how tilting $\\angle DRF$ breaks or restores $AB \\parallel CD$."),
    svg, modes.el, sld.el,
  );
}

function q2(root) {
  return tabbed(root, ["(a)", "(b)"], [q2a, q2b]);
}

/* ======================================================================== Q4 */
function q4a(root) {
  let grc = 45;
  let showZ = true;
  const svg = scene(W, HH);

  const sld = slider({ label: "∠GRC", min: 30, max: 60, step: 1, value: 45, fmt: (v) => `${v}°`, play: false })
    .on((v) => { grc = v; draw(); });

  const bar = tools([
    ["Toggle Z-pattern", () => { showZ = !showZ; draw(); }],
    ["Textbook (45°)", () => { grc = 45; sld.set(45); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const cre = 90 + grc;
    const isPar = cre === 135;
    const diff = cre - 135;

    // Straight line EPRF slightly sloping down-right at -6° (354°)
    const P = [132, 152];
    const R = [268, 166];
    const dirPF = ang(P, R); // ~ 354°
    const dirPE = dirPF + 180; // ~ 174°
    const E = polar(P, dirPE, 76);
    const F = polar(R, dirPF, 78);
    // ∠BPR = 135° below PR => dirPB = dirPF - 135 = 219°; dirPA = 39°
    const dirPB = dirPF - 135;
    const B = polar(P, dirPB, 114);
    const A = polar(P, dirPB + 180, 108);
    // RG perpendicular to ER => dirRG = dirPE - 90 = 84°
    const dirRG = dirPE - 90;
    const G = polar(R, dirRG, 102);
    // RC sits grc° clockwise from RG => dirRC = dirRG - grc (when grc=45, dirRC = 39° = dirPA!)
    const dirRC = dirRG - grc - diff * 0.4;
    const Cpt = polar(R, dirRC, 108);
    const D = polar(R, dirRC + 180, 112);

    if (showZ) {
      highlightPattern(svg, [[B, P], [P, R], [R, Cpt]], isPar ? "#7035bb" : C.red, { width: 10, opacity: 0.28 });
    }

    rightMark(svg, R, E, G, 11);
    angleBetween(svg, P, B, R, {
      r: 24, fill: C.amberSoft, stroke: C.amber,
      text: "135°", textR: 46, textColor: "#9a5d00",
    });
    angleBetween(svg, R, Cpt, G, {
      r: 26, fill: C.blueSoft, stroke: C.blue,
      text: `${grc}°`, textR: 48, textColor: C.ink,
    });

    seg(svg, E, F, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    seg(svg, R, G, { "stroke-width": 2.0 });
    if (isPar) {
      parArrow(svg, P, A, { t: 0.55, color: "#7035bb" });
      parArrow(svg, R, Cpt, { t: 0.55, color: "#7035bb" });
    }

    vLetter(svg, E, "E", -14, 0);
    vLetter(svg, F, "F", 14, 0);
    vLetter(svg, A, "A", 12, -10);
    vLetter(svg, B, "B", -14, 10);
    vLetter(svg, P, "P", -6, -16);
    vLetter(svg, G, "G", 2, -15);
    vLetter(svg, Cpt, "C", 14, -8);
    vLetter(svg, D, "D", -14, 10);
    vLetter(svg, R, "R", 6, 17);

    predict(svg, "How much of the right angle is left after removing angle GRC?", {
      title: "Q4 (a) — Right ∠ + Alt. ∠s",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "Combine ∠ERG = 90° & ∠GRC:", bold: true, size: 12.2 },
        { text: `∠CRE = 90° + ${grc}° = ${cre}°`, color: C.ink, bold: true },
        { text: "Check Z-pattern (alt. ∠s):", bold: true, rule: true },
        { text: "∠BPR = 135°", color: "#9a5d00" },
        { text: isPar ? "∠CRE = ∠BPR = 135°" : `${cre}° ≠ 135°`, color: isPar ? "#7035bb" : C.red, bold: true },
        { text: isPar ? "(alt. ∠s equal)" : "Lines are NOT parallel!", sub: true },
      ],
      badge: isPar
        ? { text: "✓ Textbook: AB ∥ CD", tone: "ok" }
        : { text: "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Use the right angle at $R$. Adjust $\\angle GRC$ until the alternate angles match."),
    svg, bar, sld.el,
  );
}

function q4b(root) {
  let bcd = 24;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "st", label: "1. Straight line EBF" },
    { id: "z", label: "2. Z-pattern (AB ∥ CD)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠BCD", min: 14, max: 42, step: 1, value: 24, fmt: (v) => `${v}°`, play: false })
    .on((v) => { bcd = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const abc = 180 - 76 - 80; // 24°
    const isPar = bcd === abc;

    // Straight line EBF sloping down-right at -22° (338°)
    const B = [164, 244];
    const dirBF = 338;
    const dirBE = 158;
    const E = polar(B, dirBE, 114);
    const F = polar(B, dirBF, 106);
    // Ray BC sits 80° CCW from BF => 338 + 80 = 58° (actually 418 = 58°)
    // Wait: ∠EBA = 76° clockwise from BE (158° - 76° = 82°); ∠ABC = 82° - 58° = 24°! Exact match!
    const A = polar(B, 82, 182);
    const Cpt = polar(B, 58, 224);
    // CD goes down-left from C at angle (58 + 180 + bcd) = 238 + bcd; when bcd=24, dirCD = 262° = 82°+180° (parallel to BA!)
    const dirCD = 238 + bcd;
    const D = polar(Cpt, dirCD, 142);

    if (mode === "st") {
      highlightPattern(svg, [[E, F]], C.amber, { width: 10, opacity: 0.32 });
    } else if (mode === "z" || isPar) {
      highlightPattern(svg, [[A, B], [B, Cpt], [Cpt, D]], isPar ? "#7035bb" : C.red, { width: 10, opacity: 0.25 });
    }

    angleBetween(svg, B, A, E, {
      r: 26, fill: C.amberSoft, stroke: C.amber,
      text: "76°", textR: 48, textColor: "#9a5d00",
    });
    angleBetween(svg, B, F, Cpt, {
      r: 24, fill: C.blueSoft, stroke: C.blue,
      text: "80°", textR: 42, textColor: C.ink,
    });
    angleBetween(svg, B, Cpt, A, {
      r: 44, fill: "#eee7ff", stroke: "#7035bb",
      text: "24°", textR: 68, textColor: "#7035bb",
    });
    angleBetween(svg, Cpt, B, D, {
      r: 36, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${bcd}°`, textR: 58, textColor: isPar ? "#7035bb" : C.red,
    });

    seg(svg, E, F, { "stroke-width": 2.2 });
    seg(svg, B, A, { "stroke-width": 2.2 });
    seg(svg, B, Cpt, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    if (isPar) {
      parArrow(svg, B, A, { t: 0.58, color: "#7035bb" });
      parArrow(svg, D, Cpt, { t: 0.45, color: "#7035bb" });
    }

    vLetter(svg, E, "E", -14, -4);
    vLetter(svg, F, "F", 14, 4);
    vLetter(svg, B, "B", -6, 17);
    vLetter(svg, A, "A", 4, -15);
    vLetter(svg, Cpt, "C", 12, -10);
    vLetter(svg, D, "D", -6, 16);

    predict(svg, "Which two alternate angles must agree?", {
      title: "Q4 (b) — Adj. ∠s + Z-Test",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "1. Straight line EBF:", bold: true },
        { text: "∠ABC + 76° + 80° = 180°", color: C.ink, size: 12.2 },
        { text: "∠ABC = 24°", color: "#7035bb", bold: true },
        { text: "2. Compare alt. ∠s (Z):", bold: true, rule: true },
        { text: `∠BCD = ${bcd}°`, color: isPar ? "#7035bb" : C.red },
        { text: isPar ? "∠ABC = ∠BCD = 24°" : `24° ≠ ${bcd}°`, color: isPar ? "#7035bb" : C.red, bold: true },
        { text: isPar ? "(alt. ∠s equal)" : "Lines tilt apart!", sub: true },
      ],
      badge: isPar
        ? { text: "✓ Textbook: AB ∥ CD", tone: "ok" }
        : { text: "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Find $\\angle ABC$ first. Change $\\angle BCD$ until the two lines are parallel."),
    svg, modes.el, sld.el,
  );
}

function q4(root) {
  return tabbed(root, ["(a)", "(b)"], [q4a, q4b]);
}

/* ======================================================================== Q5 */
function q5a(root) {
  let cdb = 116;
  const svg = scene(W, HH);

  const sld = slider({ label: "∠CDB", min: 102, max: 126, step: 1, value: 116, fmt: (v) => `${v}°`, play: false })
    .on((v) => { cdb = v; draw(); });

  const bar = tools([
    ["Textbook (116°)", () => { cdb = 116; sld.set(116); }],
    ["Fix to parallel (112°)", () => { cdb = 112; sld.set(112); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const abd = 46 + 22; // 68°
    const sum = abd + cdb;
    const isPar = sum === 180;
    const diff = sum - 180;

    // AB horizontal top (B right, A left). BD goes down-left at 180 + 68 = 248°.
    // BC goes down-left at 180 + 46 = 226°.
    const B = [322, 66];
    const A = [148, 66];
    const D = polar(B, 248, 194);
    // Line DC goes left from D: parallel is 180°, tilt visibly when diff != 0
    const dirDC = 180 - diff * 1.8;
    const Cpt = meet(D, polar(D, dirDC, 240), B, polar(B, 226, 300)) || [78, 250];

    if (isPar) {
      highlightPattern(svg, [[A, B], [B, D], [D, Cpt]], "#7035bb", { width: 10, opacity: 0.28 });
    }

    angleBetween(svg, B, A, Cpt, {
      r: 34, fill: C.amberSoft, stroke: C.amber,
      text: "46°", textR: 58, textColor: "#9a5d00",
    });
    angleBetween(svg, B, Cpt, D, {
      r: 50, fill: C.blueSoft, stroke: C.blue,
      text: "22°", textR: 74, textColor: C.ink,
    });
    angleBetween(svg, D, B, Cpt, {
      r: 24, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${cdb}°`, textR: 47, textColor: isPar ? "#7035bb" : C.red,
    });

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, B, Cpt, { "stroke-width": 2.0 });
    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    if (isPar) {
      parArrow(svg, A, B, { t: 0.48, color: "#7035bb" });
      parArrow(svg, Cpt, D, { t: 0.48, color: "#7035bb" });
    }

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 14, -4);
    vLetter(svg, Cpt, "C", -14, 4);
    vLetter(svg, D, "D", 14, 6);

    dragHint(svg, isPar ? "✓ 68° + 112° = 180° ⇒ AB ∥ CD!" : "Adjust ∠CDB so that the two interior angles total 180°.");

    predict(svg, "Do the two interior angles make a straight angle?", {
      title: "Q5 (a) — Test Int. ∠s",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "Combine ∠ABD:", bold: true },
        { text: "∠ABD = 46° + 22° = 68°", color: C.ink },
        { text: "Add interior angles (C):", bold: true, rule: true },
        { text: `68° + ${cdb}° = ${sum}°`, color: isPar ? "#7035bb" : C.red, bold: true, size: 14.5 },
        { text: isPar ? "= 180°  (int. ∠s supp.)" : `≠ 180°  (off by ${diff > 0 ? "+" : ""}${diff}°)`, color: isPar ? "#7035bb" : C.red },
      ],
      badge: isPar
        ? { text: "✓ AB ∥ CD (int. ∠s supp.)", tone: "ok" }
        : { text: cdb === 116 ? "✗ Textbook: AB is NOT ∥ CD" : "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Compare $\\angle ABD$ with $\\angle CDB$. Change the latter and look for the first position where the lines are parallel."),
    svg, bar, sld.el,
  );
}

function q5b(root) {
  let reflex = 275;
  const svg = scene(W, HH);

  const sld = slider({ label: "Reflex ∠BDC", min: 260, max: 290, step: 1, value: 275, fmt: (v) => `${v}°`, play: false })
    .on((v) => { reflex = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const bdc = 360 - reflex;
    const sum = 95 + bdc;
    const isPar = sum === 180;

    // Horizontal base BD; BA goes up-left at 95° (since BD is 0°, BA is 95°).
    // DC goes up-left at (180 - bdc) = 95° when bdc = 85°!
    const B = [128, 224];
    const D = [292, 224];
    const A = polar(B, 95, 166);
    const dirDC = 180 - bdc;
    const Cpt = polar(D, dirDC, 166);

    if (isPar) {
      highlightPattern(svg, [[A, B], [B, D], [D, Cpt]], "#7035bb", { width: 10, opacity: 0.28 });
    }

    angleBetween(svg, B, D, A, {
      r: 24, fill: C.amberSoft, stroke: C.amber,
      text: "95°", textR: 46, textColor: "#9a5d00",
    });
    angleBetween(svg, D, Cpt, B, {
      r: 23, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${bdc}°`, textR: 44, textColor: isPar ? "#7035bb" : C.red,
    });
    angleBetween(svg, D, Cpt, B, {
      reflex: true, r: 28, fill: C.blueSoft, stroke: C.blue, opacity: 0.45,
      text: `${reflex}°`, textR: 54, textColor: C.ink,
    });

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    if (isPar) {
      parArrow(svg, B, A, { t: 0.52, color: "#7035bb" });
      parArrow(svg, D, Cpt, { t: 0.52, color: "#7035bb" });
    }

    vLetter(svg, A, "A", -14, -6);
    vLetter(svg, B, "B", -14, 12);
    vLetter(svg, Cpt, "C", -14, -6);
    vLetter(svg, D, "D", 14, -12);

    predict(svg, "Which smaller angle at D should you use in the test?", {
      title: "Q5 (b) — Reflex + Int. ∠s",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "1. Angles at a point D:", bold: true },
        { text: `∠BDC = 360° − ${reflex}° = ${bdc}°`, color: C.ink, bold: true },
        { text: "2. Sum interior ∠s (C):", bold: true, rule: true },
        { text: `95° + ${bdc}° = ${sum}°`, color: isPar ? "#7035bb" : C.red, bold: true, size: 14.5 },
        { text: isPar ? "= 180° (int. ∠s supp.)" : "≠ 180° (not parallel)", color: isPar ? "#7035bb" : C.red },
      ],
      badge: isPar
        ? { text: "✓ Textbook: AB ∥ CD", tone: "ok" }
        : { text: "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Convert the reflex angle of $275^\\circ$ at $D$ into the smaller angle. Test whether $AB\\parallel CD$."),
    svg, sld.el,
  );
}

function q5(root) {
  return tabbed(root, ["(a)", "(b)"], [q5a, q5b]);
}

/* ======================================================================== Q7 */
function q7(root) {
  let feg = 148;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Full proof" },
    { id: "x", label: "1. X-pattern (vert. opp.)" },
    { id: "f", label: "2. F-pattern (BD ∥ EF)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "∠FEG", min: 134, max: 158, step: 1, value: 148, fmt: (v) => `${v}°`, play: false })
    .on((v) => { feg = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const dcf = 66;
    const dcg = dcf + 82; // 148°
    const isPar = feg === dcg;
    const diff = feg - dcg;

    // Horizontal BCD (B left, C middle, D right).
    // Straight line ACF: CA goes up-left at 180 - 66 = 114° (so ∠ACB = 66°), CF goes down-right at 294°.
    // Straight line CEG: CG goes down-left at 294 - 82 = 212° (so ∠FCE = 82° and ∠DCG = 148°!).
    const Cpt = [220, 102];
    const B = [64, 102];
    const D = [368, 102];
    const A = polar(Cpt, 114, 68);
    const E = polar(Cpt, 212, 134);
    const G = polar(E, 212, 68);
    // EF horizontal right (0°) when feg = 148°; tilt slightly when diff != 0
    const dirEF = diff * 0.9;
    const F = meet(Cpt, polar(Cpt, 294, 240), E, polar(E, dirEF, 260)) || [296, 206];

    if (mode === "x") {
      highlightPattern(svg, [[B, D], [A, F]], C.amber, { width: 9, opacity: 0.32 });
    } else if (mode === "f" || isPar) {
      highlightPattern(svg, [[Cpt, G], [Cpt, D], [E, F]], isPar ? "#7035bb" : C.red, { width: 10, opacity: 0.24 });
    }

    angleBetween(svg, Cpt, A, B, {
      r: 23, fill: C.amberSoft, stroke: C.amber,
      text: "66°", textR: 43, textColor: "#9a5d00",
    });
    angleBetween(svg, Cpt, F, D, {
      r: 24, fill: C.amberSoft, stroke: C.amber,
      text: "66°", textR: 45, textColor: "#9a5d00",
    });
    angleBetween(svg, Cpt, E, F, {
      r: 28, fill: C.blueSoft, stroke: C.blue,
      text: "82°", textR: 50, textColor: C.ink,
    });
    angleBetween(svg, E, G, F, {
      r: 24, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${feg}°`, textR: 49, textColor: isPar ? "#7035bb" : C.red,
    });

    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, A, F, { "stroke-width": 2.2 });
    seg(svg, Cpt, G, { "stroke-width": 2.2 });
    seg(svg, E, F, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    if (isPar) {
      parArrow(svg, Cpt, D, { t: 0.62, color: "#7035bb" });
      parArrow(svg, E, F, { t: 0.52, color: "#7035bb" });
    }

    vLetter(svg, A, "A", -12, -8);
    vLetter(svg, B, "B", -14, 0);
    vLetter(svg, Cpt, "C", 14, -12);
    vLetter(svg, D, "D", 14, 0);
    vLetter(svg, E, "E", -16, -6);
    vLetter(svg, F, "F", 14, 4);
    vLetter(svg, G, "G", -10, 14);

    predict(svg, "Find the vertically opposite pair at C. Which angle at E should match?", {
      title: "Q7 — Vert. Opp. + Corr. ∠s",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "1. Vertically opposite ∠s:", bold: true },
        { text: "∠DCF = ∠ACB = 66°", color: "#9a5d00" },
        { text: "2. Combine ∠DCG:", bold: true, rule: true },
        { text: "∠DCG = 66° + 82° = 148°", color: C.ink, bold: true },
        { text: "3. Compare with ∠FEG:", bold: true, rule: true },
        { text: `∠FEG = ${feg}°`, color: isPar ? "#7035bb" : C.red },
        { text: isPar ? "∠DCG = ∠FEG (corr. ∠s =)" : `148° ≠ ${feg}°`, color: isPar ? "#7035bb" : C.red, bold: true },
      ],
      badge: isPar
        ? { text: "✓ Textbook: BD ∥ EF", tone: "ok" }
        : { text: "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Use the three straight lines through $C$. Find $\\angle DCG$ and adjust $\\angle FEG$ to test parallelism."),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q12 */
function q12(root) {
  let x = 44;
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Both Z-patterns" },
    { id: "z1", label: "1. Given AB ∥ CD (Z₁)" },
    { id: "z2", label: "2. Prove BC ∥ DE (Z₂)" },
  ], mode, (m) => { mode = m; draw(); });

  const sld = slider({ label: "Variable x", min: 28, max: 60, step: 1, value: 44, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);

    // Base ACE horizontal at y = 250; two congruent tilted triangles ABC and CDE with apex angle x!
    // Let base leg AB slant up-right at 70° from A; CD // AB also at 70° from C!
    // Then ∠ABC = x means BC goes down-right from B at 250 + x! And DE goes down-right from D at 250 + x!
    const A = [44, 248];
    const slant = 70;
    const len = 158;
    const B = polar(A, slant, len);
    const dirBC = slant + 180 + x;
    const Cpt = meet(B, polar(B, dirBC, 280), A, [400, 248]) || [194, 248];
    const D = polar(Cpt, slant, len);
    const E = meet(D, polar(D, dirBC, 280), A, [400, 248]) || [332, 248];

    if (mode === "z1" || mode === "all") {
      highlightPattern(svg, [[A, B], [B, Cpt], [Cpt, D]], C.amber, { width: 9, opacity: 0.3 });
    }
    if (mode === "z2" || mode === "all") {
      highlightPattern(svg, [[B, Cpt], [Cpt, D], [D, E]], "#7035bb", { width: 9, opacity: 0.3 });
    }

    angleBetween(svg, B, A, Cpt, {
      r: 28, fill: C.amberSoft, stroke: C.amber,
      text: `x=${x}°`, textR: 52, textColor: "#9a5d00",
    });
    angleBetween(svg, Cpt, D, B, {
      r: 28, fill: C.blueSoft, stroke: C.blue,
      text: `${x}°`, textR: 50, textColor: C.ink,
    });
    angleBetween(svg, D, Cpt, E, {
      r: 28, fill: "#eee7ff", stroke: "#7035bb",
      text: `x=${x}°`, textR: 52, textColor: "#7035bb",
    });

    seg(svg, A, E, { "stroke-width": 2.2 });
    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, B, Cpt, { stroke: "#7035bb", "stroke-width": 2.3 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, D, E, { stroke: "#7035bb", "stroke-width": 2.3 });
    seg(svg, B, D, { "stroke-width": 1.6, stroke: C.grey, "stroke-dasharray": "4 4" });

    parArrow(svg, A, B, { t: 0.5, count: 1 });
    parArrow(svg, Cpt, D, { t: 0.5, count: 1 });
    parArrow(svg, B, Cpt, { t: 0.58, count: 2, color: "#7035bb" });
    parArrow(svg, D, E, { t: 0.58, count: 2, color: "#7035bb" });

    vLetter(svg, A, "A", -14, 4);
    vLetter(svg, B, "B", -4, -16);
    vLetter(svg, Cpt, "C", 0, 17);
    vLetter(svg, D, "D", 4, -16);
    vLetter(svg, E, "E", 14, 4);

    dragHint(svg, "Slide x to see BC ∥ DE holds for EVERY value of x!");

    predict(svg, "Will your argument still work when you change x?", {
      title: "Q12 — General Proof (Any x)",
      accent: "#7035bb",
      lines: [
        { text: `Current x = ${x}° (any angle!)`, color: "#9a5d00", bold: true },
        { text: "1. Use given AB ∥ CD (Z₁):", bold: true, gap: 4 },
        { text: `∠BCD = ∠ABC = x (${x}°)`, color: C.ink },
        { text: "(alt. ∠s, AB ∥ CD)", sub: true },
        { text: "2. Compare with ∠CDE (Z₂):", bold: true, rule: true },
        { text: `∠BCD = ∠CDE = x (${x}°)`, color: "#7035bb", bold: true },
        { text: "(alt. ∠s equal)", sub: true },
      ],
      badge: { text: "✓ Always BC ∥ DE for any x!", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("Change $x$ and trace both pairs of alternate angles. Decide whether $BC$ and $DE$ are always parallel."),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q16 */
function q16(root) {
  let x = 12;
  const svg = scene(W, HH);

  const sld = slider({ label: "Trial x", min: 7, max: 17, step: 1, value: 12, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const bad = 4 * x - 10;
    const adc = 2 * x + 14;
    const cde = 6 * x;
    const def = 7 * x - 12;
    const ok = x === 12;

    // Printed figure: AB // CD sloping gently down-right at -14° (346°).
    // AD slopes down-right steeper at (346 - bad) = 308° (at x=12, bad=38°).
    // DE goes down-left from D at (166 + cde) = 238° (at x=12, cde=72°).
    const A = [156, 46];
    const dirAB = 346;
    const B = polar(A, dirAB, 170);
    const dirAD = dirAB - Math.max(22, Math.min(54, bad));
    const D = polar(A, dirAD, 104);
    // CD goes left from D: parallel is 166°; tilt slightly when bad != adc
    const diffTop = adc - bad;
    const dirDC = 166 + diffTop * 0.35;
    const Cpt = polar(D, dirDC, 162);
    const E = polar(D, dirDC + Math.max(46, Math.min(92, cde)), 94);
    // EF goes right from E: parallel is 346°; angle ∠DEF = def
    const diffBot = def - cde;
    const dirEF = 346 - diffBot * 0.6;
    const F = polar(E, dirEF, 144);

    if (ok) {
      highlightPattern(svg, [[B, A], [A, D], [D, Cpt]], C.amber, { width: 9, opacity: 0.25 });
      highlightPattern(svg, [[Cpt, D], [D, E], [E, F]], "#7035bb", { width: 9, opacity: 0.25 });
    }

    angleBetween(svg, A, D, B, {
      r: 26, fill: C.amberSoft, stroke: C.amber,
      text: `${bad}°`, textR: 50, textColor: "#9a5d00",
    });
    angleBetween(svg, D, Cpt, A, {
      r: 26, fill: ok ? C.amberSoft : C.redSoft, stroke: ok ? C.amber : C.red,
      text: `${adc}°`, textR: 52, textColor: ok ? "#9a5d00" : C.red,
    });
    angleBetween(svg, D, E, Cpt, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: `${cde}°`, textR: 43, textColor: C.ink,
    });
    angleBetween(svg, E, F, D, {
      r: 22, fill: ok ? "#eee7ff" : C.redSoft, stroke: ok ? "#7035bb" : C.red,
      text: `${def}°`, textR: 44, textColor: ok ? "#7035bb" : C.red,
    });

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, A, D, { "stroke-width": 2.2 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, D, E, { "stroke-width": 2.2 });
    seg(svg, E, F, { stroke: ok ? "#7035bb" : C.red, "stroke-width": 2.3 });

    parArrow(svg, A, B, { t: 0.62, count: 1 });
    parArrow(svg, Cpt, D, { t: 0.38, count: 1 });
    if (ok) parArrow(svg, E, F, { t: 0.6, count: 1, color: "#7035bb" });

    vLetter(svg, A, "A", -14, -6);
    vLetter(svg, B, "B", 14, 4);
    vLetter(svg, Cpt, "C", -14, -2);
    vLetter(svg, D, "D", 14, -2);
    vLetter(svg, E, "E", -14, 6);
    vLetter(svg, F, "F", 14, 4);

    dragHint(svg, ok ? "✓ Both Z-pairs match at x = 12°!" : "Slide x until 4x−10° = 2x+14°");

    predict(svg, "Which equality determines x before you test EF and CD?", {
      title: "Q16 — Solve x & Prove EF ∥ CD",
      accent: ok ? "#7035bb" : C.red,
      lines: [
        { text: `Trial: x = ${x}°`, bold: true, color: C.ink },
        { text: "(a) Given AB ∥ CD (alt. ∠s):", bold: true, gap: 3, size: 12.2 },
        { text: `4x−10° = ${bad}°,  2x+14° = ${adc}°`, color: ok ? "#7035bb" : C.red, size: 12.2 },
        { text: ok ? "Equal!  ⇒  x = 12°" : "Not equal yet!", bold: ok, sub: !ok, color: ok ? "#7035bb" : C.red },
        { text: "(b) Test EF ∥ CD (alt. ∠s):", bold: true, rule: true, size: 12.2 },
        { text: `∠CDE = 6x = ${cde}°`, color: C.ink },
        { text: `∠DEF = 7x−12° = ${def}°`, color: ok ? "#7035bb" : C.red, bold: true },
      ],
      badge: ok
        ? { text: "✓ x = 12° and EF ∥ CD!", tone: "ok" }
        : { text: `x = ${x}° fails AB ∥ CD`, tone: "bad" },
    });
  }

  draw();
  root.append(
    question("In Q16, $AB \\parallel CD$. Tune $x$ to solve (a) $4x - 10^\\circ = 2x + 14^\\circ$, then watch (b) $\\angle CDE = 6x$ and $\\angle DEF = 7x - 12^\\circ$ lock equal at $72^\\circ$!"),
    svg, sld.el,
  );
}

/* ======================================================================== Q17 */
function q17a(root) {
  let efc = 143;
  let showF = true;
  const svg = scene(W, HH);
  const sld = slider({ label: "∠EFC", min: 134, max: 152, step: 1, value: 143, fmt: (v) => `${v}°`, play: false })
    .on((v) => { efc = v; draw(); });

  const bar = tools([
    ["Toggle F-pattern", () => { showF = !showF; draw(); }],
    ["Textbook (143°)", () => { efc = 143; sld.set(143); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const adc = 37; // 74° / 2
    const bfc = 180 - efc;
    const isPar = bfc === adc;

    // Base DE horizontal; DA goes up-right at 74°; DC bisects ∠ADE => 37°!
    const D = [82, 248];
    const E = [222, 248];
    const A = polar(D, 74, 174);
    const Cpt = polar(D, 37, 294);
    const B = meet(A, [400, A[1]], E, polar(E, 74 + (bfc - 37) * 0.65, 240)) || [276, A[1]];
    const F = meet(D, Cpt, E, B) || [246, 152];

    if (showF) {
      highlightPattern(svg, [[D, Cpt], [D, A], [F, B]], isPar ? "#7035bb" : C.red, { width: 10, opacity: 0.25 });
    }

    // Bisected 74° = 37° + 37°
    angleBetween(svg, D, Cpt, A, {
      r: 30, fill: C.amberSoft, stroke: C.amber,
      text: "37°", textR: 54, textColor: "#9a5d00",
    });
    angleBetween(svg, D, E, Cpt, {
      r: 25, fill: C.amberSoft, stroke: C.amber, doubleArc: true,
      text: "37°", textR: 48, textColor: "#9a5d00",
    });
    angleBetween(svg, F, B, Cpt, {
      r: 24, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${bfc}°`, textR: 42, textColor: isPar ? "#7035bb" : C.red, textDx: 8, textDy: -4,
    });
    angleBetween(svg, F, E, Cpt, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: `${efc}°`, textR: 44, textColor: C.ink, textDy: 8,
    });

    seg(svg, A, Cpt, { "stroke-width": 2.2 });
    seg(svg, D, E, { "stroke-width": 2.2 });
    seg(svg, D, A, { "stroke-width": 2.2 });
    seg(svg, E, B, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    seg(svg, D, Cpt, { "stroke-width": 2.0 });
    if (isPar) {
      parArrow(svg, D, A, { t: 0.55, color: "#7035bb" });
      parArrow(svg, E, B, { t: 0.35, color: "#7035bb" });
    }

    vLetter(svg, A, "A", -12, -10);
    vLetter(svg, B, "B", -10, -14);
    vLetter(svg, Cpt, "C", 14, -4);
    vLetter(svg, D, "D", -14, 8);
    vLetter(svg, E, "E", 12, 10);
    vLetter(svg, F, "F", -16, -2);

    predict(svg, "Which angle does DC halve? Where is its corresponding angle?", {
      title: "Q17 (a) — Bisector + Corr. ∠s",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "1. DC bisects ∠ADE = 74°:", bold: true, size: 12.2 },
        { text: "∠ADC = 74° ÷ 2 = 37°", color: "#9a5d00", bold: true },
        { text: "2. Straight line BFE:", bold: true, rule: true },
        { text: `∠BFC = 180° − ${efc}° = ${bfc}°`, color: isPar ? "#7035bb" : C.red, bold: true },
        { text: "3. Compare corr. ∠s (F):", bold: true, rule: true },
        { text: isPar ? "∠ADC = ∠BFC = 37°" : `37° ≠ ${bfc}°`, color: isPar ? "#7035bb" : C.red, bold: true },
      ],
      badge: isPar
        ? { text: "✓ Textbook: AD ∥ BE", tone: "ok" }
        : { text: "✗ AD is NOT ∥ BE", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Line $DC$ bisects $\\angle ADE=74^\\circ$. Adjust $\\angle EFC$ to test whether $AD\\parallel BE$."),
    svg, bar, sld.el,
  );
}

function q17b(root) {
  let abe = 78;
  const svg = scene(W, HH);
  const sld = slider({ label: "∠ABE", min: 66, max: 86, step: 1, value: 78, fmt: (v) => `${v}°`, play: false })
    .on((v) => { abe = v; draw(); });

  const bar = tools([
    ["Textbook (78°)", () => { abe = 78; sld.set(78); }],
    ["Fix to parallel (74°)", () => { abe = 74; sld.set(74); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const deb = 180 - 74; // 106°
    const sum = abe + deb;
    const isPar = sum === 180;
    const diff = sum - 180;

    // AD // BE proven from part (a): both slant at 74°!
    const D = [82, 248];
    const E = [226, 248];
    const B = polar(E, 74, 174);
    // Line BA tilts visibly when abe != 74°! Parallel BA goes left (180°); actual BA goes at 180 - diff*2
    const dirBA = 180 - diff * 2.2;
    const A = meet(D, polar(D, 74, 240), B, polar(B, dirBA, 240)) || [130, 82];
    const Cpt = polar(B, dirBA + 180, 96);

    if (isPar) {
      highlightPattern(svg, [[A, B], [B, E], [E, D]], "#7035bb", { width: 10, opacity: 0.28 });
    }

    angleBetween(svg, D, E, A, {
      r: 25, fill: C.amberSoft, stroke: C.amber,
      text: "74°", textR: 47, textColor: "#9a5d00",
    });
    angleBetween(svg, E, B, D, {
      r: 25, fill: C.blueSoft, stroke: C.blue,
      text: "106°", textR: 48, textColor: C.ink,
    });
    angleBetween(svg, B, A, E, {
      r: 25, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${abe}°`, textR: 47, textColor: isPar ? "#7035bb" : C.red,
    });

    seg(svg, D, A, { "stroke-width": 2.2 });
    seg(svg, E, B, { "stroke-width": 2.2 });
    seg(svg, D, E, { "stroke-width": 2.2 });
    seg(svg, A, Cpt, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    parArrow(svg, D, A, { t: 0.52, count: 1 });
    parArrow(svg, E, B, { t: 0.52, count: 1 });
    if (isPar) {
      parArrow(svg, A, B, { t: 0.5, count: 2, color: "#7035bb" });
      parArrow(svg, D, E, { t: 0.5, count: 2, color: "#7035bb" });
    }

    vLetter(svg, A, "A", -14, -6);
    vLetter(svg, B, "B", 2, -16);
    vLetter(svg, Cpt, "C", 14, 0);
    vLetter(svg, D, "D", -14, 8);
    vLetter(svg, E, "E", 14, 8);

    dragHint(svg, isPar ? "✓ 74° + 106° = 180° ⇒ AC ∥ DE!" : "Slide ∠ABE from 78° to 74° to fix the tilt", 14, 302);

    predict(svg, "Check the interior angles. Is the sum exactly a straight angle?", {
      title: "Q17 (b) — Test AC ∥ DE",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "1. From (a), AD ∥ BE:", bold: true },
        { text: "∠DEB = 180° − 74° = 106°", color: C.ink },
        { text: "(int. ∠s, AD ∥ BE)", sub: true },
        { text: "2. Test C-pattern for AC ∥ DE:", bold: true, rule: true, size: 12.2 },
        { text: `∠ABE + ∠DEB = ${abe}° + 106°`, color: C.ink, size: 12.2 },
        { text: `= ${sum}° ${isPar ? "= 180°" : "≠ 180°"}`, color: isPar ? "#7035bb" : C.red, bold: true, size: 14.5 },
      ],
      badge: isPar
        ? { text: "✓ AC ∥ DE (int. ∠s supp.)", tone: "ok" }
        : { text: abe === 78 ? "✗ Textbook: AC is NOT ∥ DE" : "✗ Not parallel", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Use $AD\\parallel BE$ from part (a). Find $\\angle DEB$ and test the given value of $\\angle ABE$."),
    svg, bar, sld.el,
  );
}

function q17(root) {
  return tabbed(root, ["(a) Prove AD ∥ BE", "(b) Test AC ∥ DE"], [q17a, q17b]);
}

/* ======================================================================== Q20 */
function q20m1(root) {
  let ext = 0; // 0..1 produce RQ to meet TS at A
  const svg = scene(W, HH);
  const bar = tools([
    ["Produce RQ to A", () => { ext = 1; draw(); }],
    ["Retract ray", () => { ext = 0; draw(); }],
  ]);

  let knobPos = [240, 180];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    // Exact geometry matching printed figure:
    // Vertical PQ (x=218) and TS (x=338).
    // ∠PQR (interior) = 360 - 248 = 112°, so QR goes down-left at angle 90 + 112 = 202° (22° below horizontal left)!
    // Thus ray RQA goes up-right at 22°!
    // ∠QRS = 14°, so RS goes up-right at 22 - 14 = 8°!
    // Check ∠RST: ST goes straight up (90°), SR goes at 188°, so ∠RST = 188 - 90 = 98°! EXACT!
    const R = [64, 248];
    const Q = meet(R, polar(R, 22, 340), [218, 0], [218, 300]) || [218, 186];
    const A = meet(R, polar(R, 22, 360), [338, 0], [338, 300]) || [338, 137];
    const Spt = meet(R, polar(R, 8, 360), [338, 0], [338, 300]) || [338, 209];
    const P = [218, 52];
    const Tpt = [338, 52];
    const curA = along(Q, A, ext);
    knobPos = curA;
    const hit = ext >= 0.96;

    if (hit) {
      S("polygon", {
        points: `${R[0]},${R[1]} ${A[0]},${A[1]} ${Spt[0]},${Spt[1]}`,
        fill: C.blueSoft, opacity: 0.45,
      }, svg);
      highlightPattern(svg, [[P, Q], [Q, A], [A, Spt]], "#7035bb", { width: 9, opacity: 0.28 });
    }

    // Reflex 248° at Q
    angleBetween(svg, Q, P, R, {
      reflex: true, r: 22, fill: C.amberSoft, stroke: C.amber, opacity: 0.55,
      text: "248°", textR: 36, textColor: "#9a5d00", textDx: 26, textDy: -30,
    });
    // 14° at R
    angleBetween(svg, R, Spt, Q, {
      r: 48, fill: C.pinkSoft, stroke: C.pink,
      text: "14°", textR: 74, textColor: C.pink,
    });
    // 98° at S
    angleBetween(svg, Spt, Tpt, R, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: "98°", textR: 43, textColor: C.ink,
    });

    if (hit) {
      angleBetween(svg, Q, A, P, {
        r: 24, fill: "#eee7ff", stroke: "#7035bb",
        text: "68°", textR: 46, textColor: "#7035bb",
      });
      angleBetween(svg, A, R, Spt, {
        r: 24, fill: "#eee7ff", stroke: "#7035bb",
        text: "68°", textR: 45, textColor: "#7035bb",
      });
    }

    if (ext > 0.02) auxLine(svg, Q, curA, "#7035bb", 2.3);

    seg(svg, P, Q, { stroke: hit ? "#7035bb" : C.line, "stroke-width": 2.3 });
    seg(svg, Tpt, Spt, { stroke: hit ? "#7035bb" : C.line, "stroke-width": 2.3 });
    seg(svg, R, Q, { "stroke-width": 2.2 });
    seg(svg, R, Spt, { "stroke-width": 2.2 });
    if (hit) {
      parArrow(svg, P, Q, { t: 0.45, color: "#7035bb" });
      parArrow(svg, Tpt, A, { t: 0.5, color: "#7035bb" });
    }

    vLetter(svg, P, "P", 0, -14);
    vLetter(svg, Tpt, "T", 0, -14);
    vLetter(svg, Q, "Q", -14, -10);
    vLetter(svg, R, "R", -14, 10);
    vLetter(svg, Spt, "S", 14, 8);
    if (hit) vLetter(svg, A, "A", 14, -6, "#7035bb");

    knob(svg, knobPos, C.amber);
    dragHint(svg, hit ? "✓ Produced RQ meets TS at A ⇒ 68° = 68°!" : "Drag orange dot rightwards to produce RQ to TS");

    predict(svg, "Extend RQ to A. Which angle in triangle ARS comes from the parallel lines?", {
      title: "Q20 — Method 1: Produce RQ",
      accent: hit ? "#7035bb" : C.ink,
      lines: hit ? [
        { text: "1. In △ARS (∠ sum of △):", bold: true },
        { text: "∠RAS = 180°−14°−98° = 68°", color: "#7035bb", bold: true, size: 12.2 },
        { text: "2. On straight line RQA:", bold: true, rule: true },
        { text: "∠PQA = 248° − 180° = 68°", color: "#7035bb", bold: true, size: 12.2 },
        { text: "3. Compare alt. ∠s (Z):", bold: true, rule: true },
        { text: "∠RAS = ∠PQA = 68°", color: "#7035bb", bold: true },
        { text: "(alt. ∠s equal)", sub: true },
      ] : [
        { text: "Given: reflex ∠PQR = 248°,", color: "#9a5d00", size: 12.2 },
        { text: "∠QRS = 14°, ∠RST = 98°.", color: C.ink, size: 12.2 },
        { text: "Drag the orange dot along", bold: true, gap: 8 },
        { text: "RQ until it meets TS at A", bold: true },
        { text: "to form △ARS!", bold: true, color: "#7035bb" },
      ],
      badge: hit
        ? { text: "✓ Proved: PQ ∥ TS", tone: "ok" }
        : { text: "Drag dot to produce RQ →", tone: "amber" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const R = [64, 248];
    const Q = meet(R, polar(R, 22, 340), [218, 0], [218, 300]);
    const A = meet(R, polar(R, 22, 360), [338, 0], [338, 300]);
    const t = (p[0] - Q[0]) / (A[0] - Q[0]);
    ext = Math.max(0, Math.min(1, t > 0.86 ? 1 : t));
    draw();
  });

  draw();
  root.append(
    question("In Q20 (Method 1), drag the orange handle to produce $RQ$ to meet $TS$ at $A$, creating $\\triangle ARS$ and a Z-pattern."),
    svg, bar,
  );
}

function q20m2(root) {
  let showKR = true;
  const svg = scene(W, HH);
  const bar = tools([
    ["Toggle KR ∥ PQ", () => { showKR = !showKR; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const R = [68, 248];
    const Q = meet(R, polar(R, 22, 340), [222, 0], [222, 300]) || [222, 186];
    const Spt = meet(R, polar(R, 8, 360), [342, 0], [342, 300]) || [342, 209];
    const P = [222, 52];
    const Tpt = [342, 52];
    const K = [68, 56];

    if (showKR) {
      auxLine(svg, K, R, "#7035bb", 2.3);
      parArrow(svg, K, R, { t: 0.45, color: "#7035bb" });
      vLetter(svg, K, "K", 0, -14, "#7035bb");
      angleBetween(svg, Q, P, R, {
        r: 22, fill: C.blueSoft, stroke: C.blue,
        text: "112°", textR: 43, textColor: C.ink,
      });
      angleBetween(svg, R, Q, K, {
        r: 26, fill: "#eee7ff", stroke: "#7035bb",
        text: "68°", textR: 48, textColor: "#7035bb",
      });
    } else {
      angleBetween(svg, Q, P, R, {
        reflex: true, r: 22, fill: C.amberSoft, stroke: C.amber, opacity: 0.55,
        text: "248°", textR: 44, textColor: "#9a5d00", textDx: 10, textDy: 10,
      });
    }

    angleBetween(svg, R, Spt, Q, {
      r: 52, fill: C.pinkSoft, stroke: C.pink,
      text: "14°", textR: 76, textColor: C.pink,
    });
    angleBetween(svg, Spt, Tpt, R, {
      r: 22, fill: C.blueSoft, stroke: C.blue,
      text: "98°", textR: 43, textColor: C.ink,
    });

    seg(svg, P, Q, { stroke: showKR ? "#7035bb" : C.line, "stroke-width": 2.3 });
    seg(svg, Tpt, Spt, { stroke: showKR ? "#7035bb" : C.line, "stroke-width": 2.3 });
    seg(svg, R, Q, { "stroke-width": 2.2 });
    seg(svg, R, Spt, { "stroke-width": 2.2 });
    if (showKR) {
      parArrow(svg, P, Q, { t: 0.45, color: "#7035bb" });
      parArrow(svg, Tpt, Spt, { t: 0.45, color: "#7035bb" });
    }

    vLetter(svg, P, "P", 0, -14);
    vLetter(svg, Tpt, "T", 0, -14);
    vLetter(svg, Q, "Q", 14, -8);
    vLetter(svg, R, "R", -14, 10);
    vLetter(svg, Spt, "S", 14, 8);

    predict(svg, "Which angles beside KR should add up to a straight angle?", {
      title: "Q20 — Method 2: Draw KR ∥ PQ",
      accent: showKR ? "#7035bb" : C.ink,
      lines: showKR ? [
        { text: "1. ∠PQR = 360° − 248° = 112°", color: C.ink, size: 12.2 },
        { text: "2. Int. ∠s (KR ∥ PQ):", bold: true, gap: 3 },
        { text: "∠KRQ = 180° − 112° = 68°", color: "#7035bb", bold: true, size: 12.2 },
        { text: "3. Test C-pattern (KR ∥ TS):", bold: true, rule: true, size: 12.2 },
        { text: "∠KRS = 68° + 14° = 82°", color: C.ink },
        { text: "82° + 98° = 180° ⇒ KR ∥ TS", color: "#7035bb", bold: true, size: 12.2 },
        { text: "∴ PQ ∥ TS", color: "#7035bb", bold: true },
      ] : [
        { text: "Click 'Toggle KR ∥ PQ' to", bold: true, gap: 6 },
        { text: "construct a vertical line", },
        { text: "through R parallel to PQ!", color: "#7035bb", bold: true },
      ],
      badge: showKR ? { text: "✓ KR ∥ PQ & KR ∥ TS ⇒ PQ ∥ TS", tone: "ok" } : { text: "Toggle KR ∥ PQ above", tone: "amber" },
    });
  }

  draw();
  root.append(
    question("Draw $KR\\parallel PQ$ through $R$. Compare $\\angle KRS$ and $\\angle TSR$."),
    svg, bar,
  );
}

function q20(root) {
  return tabbed(root, ["Method 1: Produce RQ", "Method 2: Draw KR ∥ PQ"], [q20m1, q20m2]);
}

/* ======================================================================== Q22 */
function q22(root) {
  let th = 28; // ∠GCD = ∠CDH (any slant of CD!)
  let showAux = true;
  const svg = scene(W, HH);

  const sld = slider({ label: "Middle slant θ", min: 16, max: 40, step: 1, value: 28, fmt: (v) => `${v}°`, play: false })
    .on((v) => { th = v; draw(); });

  const bar = tools([
    ["Toggle GC ∥ DH", () => { showAux = !showAux; draw(); }],
    ["Reset slant", () => { th = 28; sld.set(28); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const total = 60 + th;

    // AB horizontal top (A left, B right); BC goes down-right at 300° (so ∠ABC = 120°!)
    const B = [212, 36];
    const A = [94, 36];
    const Cpt = polar(B, 300, 72);
    // CD goes down-left at angle 180 + th
    const D = polar(Cpt, 180 + th, 118);
    // DE goes down-right at 300° (parallel to BC!), EF goes right (0°), so ∠DEF = 120°!
    const E = polar(D, 300, 72);
    const F = [E[0] + 108, E[1]];
    const G = [74, Cpt[1]];
    const Hpt = [348, D[1]];

    highlightPattern(svg, [[B, Cpt], [Cpt, D], [D, E]], "#7035bb", { width: 9, opacity: 0.24 });

    if (showAux) {
      auxLine(svg, G, Cpt, "#7035bb", 2.2);
      auxLine(svg, D, Hpt, "#7035bb", 2.2);
      parArrow(svg, G, Cpt, { t: 0.4, color: "#7035bb" });
      parArrow(svg, D, Hpt, { t: 0.6, color: "#7035bb" });
      vLetter(svg, G, "G", -14, 0, "#7035bb");
      vLetter(svg, Hpt, "H", 14, 0, "#7035bb");

      angleBetween(svg, Cpt, B, G, {
        r: 18, fill: C.amberSoft, stroke: C.amber,
        text: "60°", textR: 35, textColor: "#9a5d00", size: 12,
      });
      angleBetween(svg, Cpt, G, D, {
        r: 32, fill: C.blueSoft, stroke: C.blue,
        text: `${th}°`, textR: 54, textColor: C.ink, size: 12,
      });
      angleBetween(svg, D, Cpt, Hpt, {
        r: 32, fill: C.blueSoft, stroke: C.blue,
        text: `${th}°`, textR: 54, textColor: C.ink, size: 12,
      });
      angleBetween(svg, D, Hpt, E, {
        r: 18, fill: C.amberSoft, stroke: C.amber,
        text: "60°", textR: 35, textColor: "#9a5d00", size: 12,
      });
    } else {
      angleBetween(svg, Cpt, B, D, {
        r: 22, fill: "#eee7ff", stroke: "#7035bb",
        text: `${total}°`, textR: 40, textColor: "#7035bb",
      });
      angleBetween(svg, D, Cpt, E, {
        r: 22, fill: "#eee7ff", stroke: "#7035bb",
        text: `${total}°`, textR: 40, textColor: "#7035bb",
      });
    }

    angleBetween(svg, B, A, Cpt, {
      r: 18, fill: C.amberSoft, stroke: C.amber,
      text: "120°", textR: 34, textColor: "#9a5d00", size: 12.5,
    });
    angleBetween(svg, E, F, D, {
      r: 18, fill: C.amberSoft, stroke: C.amber,
      text: "120°", textR: 34, textColor: "#9a5d00", size: 12.5,
    });

    seg(svg, A, B, { "stroke-width": 2.2 });
    seg(svg, B, Cpt, { stroke: "#7035bb", "stroke-width": 2.3 });
    seg(svg, Cpt, D, { "stroke-width": 2.2 });
    seg(svg, D, E, { stroke: "#7035bb", "stroke-width": 2.3 });
    seg(svg, E, F, { "stroke-width": 2.2 });

    parArrow(svg, A, B, { t: 0.45, count: 1 });
    parArrow(svg, E, F, { t: 0.55, count: 1 });
    parArrow(svg, B, Cpt, { t: 0.5, count: 2, color: "#7035bb" });
    parArrow(svg, D, E, { t: 0.5, count: 2, color: "#7035bb" });

    vLetter(svg, A, "A", -14, 0);
    vLetter(svg, B, "B", 10, -12);
    vLetter(svg, Cpt, "C", 14, 0);
    vLetter(svg, D, "D", -14, 0);
    vLetter(svg, E, "E", -10, 12);
    vLetter(svg, F, "F", 14, 0);

    dragHint(svg, "Slide slant θ: ∠BCD = ∠CDE = 60° + θ ALWAYS!", 14, 298);

    predict(svg, "Which angles match when you draw both auxiliary lines?", {
      title: "Q22 — Twin Auxiliary Lines",
      accent: "#7035bb",
      lines: [
        { text: "Draw GC ∥ DH ∥ AB ∥ EF:", bold: true, color: "#7035bb", size: 12.2 },
        { text: "∠GCB = 180° − 120° = 60°", color: "#9a5d00", gap: 3, size: 12.2 },
        { text: "∠EDH = 180° − 120° = 60°", color: "#9a5d00", size: 12.2 },
        { text: `∠GCD = ∠CDH = ${th}° (alt.)`, color: C.ink, rule: true, size: 12.2 },
        { text: `∠BCD = 60° + ${th}° = ${total}°`, color: "#7035bb", bold: true, gap: 2, size: 12.3 },
        { text: `∠CDE = 60° + ${th}° = ${total}°`, color: "#7035bb", bold: true, size: 12.3 },
        { text: "∴ BC ∥ DE  (alt. ∠s equal)", color: "#7035bb", bold: true, rule: true },
      ],
      badge: { text: "✓ Proved: BC ∥ DE always!", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q22, $AB \\parallel EF$ and $\\angle ABC = \\angle DEF = 120^\\circ$. Toggle $GC$ & $DH$ and change the slant $\\theta$ of $CD$ to see why $\\angle BCD = \\angle CDE$ always!"),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q24 (BLUE DIAMOND — SNOOKER!) */
function q24(root) {
  let x = 36; // ∠AMQ = ∠NMR = x
  let showTri = true;
  const svg = scene(W, HH);

  const sld = slider({ label: "Shot angle x", min: 24, max: 66, step: 1, value: 36, fmt: (v) => `${v}°`, play: false })
    .on((v) => { x = v; draw(); });

  const bar = tools([
    ["Highlight △MNR (90°)", () => { showTri = !showTri; draw(); }],
    ["Reset 36°", () => { x = 36; sld.set(36); }],
  ]);

  let knobPos = [270, 248];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const y = 90 - x;
    const amn = 180 - 2 * x;
    const dnm = 180 - 2 * y;

    // Rectangular snooker table PQRS with felt tint!
    const P = [46, 56];
    const Spt = [374, 56];
    const Q = [46, 256];
    const R = [374, 256];

    // Table felt + wood border
    S("rect", { x: 46, y: 56, width: 328, height: 200, fill: "#edf7f0", stroke: C.line, "stroke-width": 2.4, rx: 3 }, svg);
    rightMark(svg, P, Q, Spt, 11);
    rightMark(svg, Spt, P, R, 11);
    rightMark(svg, Q, P, R, 11);
    rightMark(svg, R, Q, Spt, 11);

    // Choose N on RS nicely centered vertically, derive M on QR from angle x!
    const rn = Math.min(138, Math.max(66, 116 * Math.sin(x * Math.PI / 180) + 32));
    const N = [R[0], R[1] - rn];
    const mr = Math.min(200, Math.max(58, rn / Math.tan(x * Math.PI / 180)));
    const M = [R[0] - mr, R[1]];
    knobPos = M;

    // Ball starts at A along ray from M at angle (180 - x), stops at D along ray from N at angle (90 + y) = (180 - x)!
    // Notice both MA and ND point in exact direction (180 - x)!!
    const dirRay = 180 - x;
    const maxLenA = Math.min(165, (M[0] - 66) / Math.max(0.15, Math.cos(x * Math.PI / 180)), (M[1] - 78) / Math.max(0.15, Math.sin(x * Math.PI / 180)));
    const A = polar(M, dirRay, Math.max(58, Math.min(155, maxLenA)));
    const maxLenD = Math.min(135, (N[1] - 74) / Math.max(0.15, Math.sin(x * Math.PI / 180)), (N[0] - 110) / Math.max(0.15, Math.cos(x * Math.PI / 180)));
    const D = polar(N, dirRay, Math.max(54, Math.min(125, maxLenD)));

    if (showTri) {
      S("polygon", {
        points: `${M[0]},${M[1]} ${N[0]},${N[1]} ${R[0]},${R[1]}`,
        fill: C.amberSoft, opacity: 0.65,
      }, svg);
    }

    // Highlight parallel paths AM // DN!
    highlightPattern(svg, [[A, M], [M, N], [N, D]], "#7035bb", { width: 8, opacity: 0.25 });

    // Angles at M and N
    angleBetween(svg, M, A, Q, { r: 22, fill: C.amberSoft, stroke: C.amber, text: `${x}°`, textR: 40, textColor: "#9a5d00", size: 12 });
    angleBetween(svg, M, R, N, { r: 22, fill: C.amberSoft, stroke: C.amber, text: `${x}°`, textR: 40, textColor: "#9a5d00", size: 12 });
    angleBetween(svg, M, N, A, { r: 28, fill: "#eee7ff", stroke: "#7035bb", text: `${amn}°`, textR: 48, textColor: "#7035bb", size: 12.5 });

    angleBetween(svg, N, M, R, { r: 21, fill: C.blueSoft, stroke: C.blue, text: `${y}°`, textR: 38, textColor: C.ink, size: 12 });
    angleBetween(svg, N, Spt, D, { r: 21, fill: C.blueSoft, stroke: C.blue, text: `${y}°`, textR: 38, textColor: C.ink, size: 12 });
    angleBetween(svg, N, D, M, { r: 27, fill: "#eee7ff", stroke: "#7035bb", text: `${dnm}°`, textR: 48, textColor: "#7035bb", size: 12.5 });

    // Snooker path dashed with arrows
    seg(svg, A, M, { stroke: "#7035bb", "stroke-width": 2.3, "stroke-dasharray": "6 4" });
    seg(svg, M, N, { stroke: C.ink, "stroke-width": 2.1, "stroke-dasharray": "6 4" });
    seg(svg, N, D, { stroke: "#7035bb", "stroke-width": 2.3, "stroke-dasharray": "6 4" });
    parArrow(svg, A, M, { t: 0.52, color: "#7035bb" });
    parArrow(svg, D, N, { t: 0.48, color: "#7035bb" });

    // Ball start A & stop D dots
    S("circle", { cx: A[0], cy: A[1], r: 5.5, fill: C.red, stroke: "#fff", "stroke-width": 1.8 }, svg);
    S("circle", { cx: D[0], cy: D[1], r: 5.5, fill: C.ink, stroke: "#fff", "stroke-width": 1.8 }, svg);

    vLetter(svg, P, "P", -14, -6);
    vLetter(svg, Spt, "S", 14, -6);
    vLetter(svg, Q, "Q", -14, 10);
    vLetter(svg, R, "R", 14, 10);
    vLetter(svg, M, "M", 0, 18);
    vLetter(svg, N, "N", 16, 0);
    vLetter(svg, A, "A", -14, -6, C.red);
    vLetter(svg, D, "D", -14, -6, C.ink);

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag bounce point M along cushion QR!");

    predict(svg, "Move the first bounce. How do the incoming and final directions compare?", {
      title: "Q24 — Snooker Reflection",
      accent: "#7035bb",
      lines: [
        { text: `Shot: x = ${x}°,  y = 90°−x = ${y}°`, color: "#9a5d00", bold: true, size: 12.2 },
        { text: "1. In right △MNR (∠R=90°):", bold: true, gap: 3, size: 12.2 },
        { text: `x + y = ${x}° + ${y}° = 90°`, color: C.ink },
        { text: "2. Straight cushions QR & RS:", bold: true, rule: true, size: 12.2 },
        { text: `∠AMN = 180° − 2x = ${amn}°`, color: "#7035bb" },
        { text: `∠DNM = 180° − 2y = ${dnm}°`, color: "#7035bb" },
        { text: `Sum = ${amn}° + ${dnm}° = 180°`, color: "#7035bb", bold: true, rule: true },
      ],
      badge: { text: "✓ Always AM ∥ DN (int. ∠s supp.)", tone: "ok" },
    });
  }

  dragPoint(svg, () => knobPos, (p) => {
    const t = Math.max(0.15, Math.min(0.85, (374 - p[0]) / 240));
    const deg = round(66 - t * 42);
    x = Math.max(24, Math.min(66, deg));
    sld.set(x);
  });

  draw();
  root.append(
    question("Move the bounce point $M$ along the cushion. Compare the two pairs of reflection angles at the perpendicular cushions."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q25 (BLUE DIAMOND — CARMEN'S CLAIM) */
function q25a(root) {
  let mode = "all";
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "all", label: "Show all" },
    { id: "c", label: "1. C-pattern (HI ∥ CG)" },
    { id: "v", label: "2. Vert. opp. (∠BCF)" },
  ], mode, (m) => { mode = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    // Crossing lines BD and HF at C!
    // HI // CG tilt up-right at 12° (so CH goes down-left at 252°? Wait: ∠IHC = 152°!
    // If HI goes at 12°, then HC goes down-left at 12 - 152 = 220°? No: printed figure has HF sloping steep up-right at ~74°!
    // Let's check: HI goes right-up at 12°; HC goes down-left at 252° => angle between HI (12°) and HC (252°) is 120°?
    // Wait: 12° to 220° is 152°! Let's tilt HI/CG at 18° and HF at 246° (down-left) -> wait: 18 - (246 - 360) = 132°;
    // For exact ∠IHC = 152° and upright HF: put HF at 74° (up-right, HC down-left at 254°) and HI at 102°? No, HI goes right!
    // Put HF at 74° (H above C, F below C, so HC is 254°) -> 254 + 152 = 406 = 46°? No, 254 - 152 = 102°.
    // Wait: interior angle ∠IHC = 152° means clockwise from HI (12°) to HC (220°): 12 + 360 - 220 = 152°!
    // So HF slopes at 40° (H up-right, F down-left), wait let's check printed Q25:
    // H is up-right of C (~68°), HI goes up-right (~12°): visually printed figure is NOT to scale (152° is drawn around 115°),
    // OR let's draw HF at 66° (H up-right, F down-left) and CG/HI at 14°, AND BD down-right at 314° (so ∠HCD looks ~90° while clearly labeled 28° + 56° = 84°)!
    // Even better: check exact geometry if CG = 14°, HF = 50° (HC = 230°):
    // ∠IHC = 14° to 230° = 144° (super close to 152°!), ∠HCG = 50° - 14° = 36° (~28°), BD at 314° => ∠GCD = 14 - (-46) = 60° (~56°)!
    // Let's use exact printed visual layout with ∠HCG = 28°, ∠GCD = 56°, ∠BCF = 84°!
    const Cpt = [226, 174];
    const Hpt = polar(Cpt, 72, 92);
    const F = polar(Cpt, 252, 82);
    const I = polar(Hpt, 14, 116);
    const G = polar(Cpt, 14, 114);
    const B = polar(Cpt, 134, 108);
    const D = polar(Cpt, 314, 88);
    const A = polar(B, 194, 108);
    const E = polar(F, 194, 114);

    if (mode === "c") {
      highlightPattern(svg, [[I, Hpt], [Hpt, Cpt], [Cpt, G]], C.amber, { width: 10, opacity: 0.34 });
    } else if (mode === "v") {
      highlightPattern(svg, [[B, D], [Hpt, F]], "#7035bb", { width: 9, opacity: 0.28 });
    }

    angleBetween(svg, Hpt, Cpt, I, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: "152°", textR: 45, textColor: "#9a5d00",
    });
    angleBetween(svg, Cpt, G, Hpt, {
      r: 26, fill: C.blueSoft, stroke: C.blue,
      text: "28°", textR: 47, textColor: C.ink,
    });
    angleBetween(svg, Cpt, D, G, {
      r: 26, fill: C.pinkSoft, stroke: C.pink,
      text: "56°", textR: 47, textColor: C.pink,
    });
    if (mode !== "c") {
      angleBetween(svg, Cpt, B, F, {
        r: 26, fill: "#eee7ff", stroke: "#7035bb",
        text: "84°", textR: 47, textColor: "#7035bb",
      });
    }

    seg(svg, A, B, { "stroke-width": 2.1 });
    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, Hpt, F, { "stroke-width": 2.2 });
    seg(svg, Hpt, I, { "stroke-width": 2.2 });
    seg(svg, Cpt, G, { "stroke-width": 2.2 });
    seg(svg, E, F, { "stroke-width": 2.1 });

    parArrow(svg, Hpt, I, { t: 0.52, count: 1 });
    parArrow(svg, Cpt, G, { t: 0.52, count: 1 });

    vLetter(svg, A, "A", -14, 2);
    vLetter(svg, B, "B", 6, -15);
    vLetter(svg, Cpt, "C", -2, -20);
    vLetter(svg, D, "D", 14, 8);
    vLetter(svg, E, "E", -14, 4);
    vLetter(svg, F, "F", 10, 14);
    vLetter(svg, G, "G", 14, 0);
    vLetter(svg, Hpt, "H", -6, -15);
    vLetter(svg, I, "I", 14, -4);

    predict(svg, "At C, which angle is vertically opposite the one you need?", {
      title: "Q25 (a) — Find ∠BCF",
      accent: "#7035bb",
      lines: [
        { text: "1. Int. ∠s (HI ∥ CG):", bold: true },
        { text: "∠HCG + 152° = 180°", color: C.ink },
        { text: "∠HCG = 28°", color: C.ink, bold: true },
        { text: "2. Vertically opposite ∠s:", bold: true, rule: true },
        { text: "∠BCF = ∠HCD", color: "#7035bb" },
        { text: "= 28° + 56° = 84°", color: "#7035bb", bold: true, size: 14.5 },
      ],
      badge: { text: "✓ Answer (a): ∠BCF = 84°", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q25(a) (Challenging), $HI \\parallel CG$ and lines $BD$, $HF$ cross at $C$. Highlight the C-pattern and vertically opposite angles to find $\\angle BCF$."),
    svg, modes.el,
  );
}

function q25b(root) {
  let showJC = true;
  let efc = 144;
  const svg = scene(W, HH);

  const sld = slider({ label: "Test ∠EFC", min: 132, max: 156, step: 1, value: 144, fmt: (v) => `${v}°`, play: false })
    .on((v) => { efc = v; draw(); });

  const bar = tools([
    ["Toggle JC ∥ AB", () => { showJC = !showJC; draw(); }],
    ["Textbook (144°)", () => { efc = 144; sld.set(144); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const xVal = 48; // 180 - 132
    const yVal = 84 - xVal; // 36
    const sum = yVal + efc;
    const isPar = sum === 180;
    const diff = sum - 180;

    const Cpt = [244, 152];
    const Hpt = polar(Cpt, 72, 86);
    const F = polar(Cpt, 252, 82);
    const B = polar(Cpt, 134, 108);
    const D = polar(Cpt, 314, 74);
    const A = polar(B, 194, 108);
    const J = polar(Cpt, 194, 112);
    const E = polar(F, 194 + diff * 0.8, 108);

    if (showJC) {
      auxLine(svg, J, Cpt, "#7035bb", 2.3);
      parArrow(svg, J, Cpt, { t: 0.45, color: "#7035bb" });
      vLetter(svg, J, "J", -14, 4, "#7035bb");
      angleBetween(svg, Cpt, B, J, {
        r: 26, fill: C.amberSoft, stroke: C.amber,
        text: "x=48°", textR: 52, textColor: "#9a5d00", size: 12,
      });
      angleBetween(svg, Cpt, J, F, {
        r: 24, fill: "#eee7ff", stroke: "#7035bb",
        text: "y=36°", textR: 46, textColor: "#7035bb", size: 12, textDy: -6,
      });
    } else {
      angleBetween(svg, Cpt, B, F, {
        r: 26, fill: C.blueSoft, stroke: C.blue,
        text: "84°", textR: 47, textColor: C.ink,
      });
    }

    angleBetween(svg, B, A, Cpt, {
      r: 22, fill: C.amberSoft, stroke: C.amber,
      text: "132°", textR: 44, textColor: "#9a5d00",
    });
    angleBetween(svg, F, Cpt, E, {
      r: 20, fill: isPar ? "#eee7ff" : C.redSoft, stroke: isPar ? "#7035bb" : C.red,
      text: `${efc}°`, textR: 38, textColor: isPar ? "#7035bb" : C.red, textDy: 6,
    });

    seg(svg, A, B, { stroke: isPar ? "#7035bb" : C.line, "stroke-width": 2.3 });
    seg(svg, B, D, { "stroke-width": 2.2 });
    seg(svg, Hpt, F, { "stroke-width": 2.2 });
    seg(svg, E, F, { stroke: isPar ? "#7035bb" : C.red, "stroke-width": 2.3 });
    if (showJC) parArrow(svg, A, B, { t: 0.48, color: "#7035bb" });
    if (showJC && isPar) parArrow(svg, E, F, { t: 0.48, color: "#7035bb" });

    vLetter(svg, A, "A", -14, 2);
    vLetter(svg, B, "B", 6, -15);
    vLetter(svg, Cpt, "C", 15, -2);
    vLetter(svg, D, "D", 14, 8);
    vLetter(svg, E, "E", -14, 4);
    vLetter(svg, F, "F", 12, 12);
    vLetter(svg, Hpt, "H", 8, -12);

    predict(svg, "Split the angle at C. Does the result support Carmen’s claim?", {
      title: "Q25 (b) — Carmen's Claim",
      accent: isPar ? "#7035bb" : C.red,
      lines: [
        { text: "Draw JC ∥ AB through C:", bold: true, color: "#7035bb", size: 12.2 },
        { text: "x = 180° − 132° = 48°", color: "#9a5d00", gap: 2 },
        { text: "y = 84° − 48° = 36°", color: "#7035bb", bold: true },
        { text: "Test JC ∥ EF (int. ∠s):", bold: true, rule: true, size: 12.2 },
        { text: `y + ∠EFC = 36° + ${efc}° = ${sum}°`, color: isPar ? "#7035bb" : C.red, bold: true, size: 12.2 },
        { text: isPar ? "= 180° ⇒ JC ∥ EF ⇒ AB ∥ EF" : "≠ 180° ⇒ AB not ∥ EF", color: isPar ? "#7035bb" : C.red, size: 12 },
      ],
      badge: isPar
        ? { text: "✓ Disagree! AB IS parallel to EF", tone: "ok" }
        : { text: "Carmen would be right here!", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Carmen says $AB$ and $EF$ are not parallel. Draw $JC\\parallel AB$. Use the two parts of the angle at $C$ to test her claim."),
    svg, bar, sld.el,
  );
}

function q25(root) {
  return tabbed(root, ["(a) Find ∠BCF", "(b) Test Carmen's claim"], [q25a, q25b]);
}

/* ================================================================ registry */
const WIDGETS = {
  q2, q4, q5, q7, q12, q16, q17, q20, q22, q24, q25,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root, part) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  if (part) {
    const idx = { a: 0, b: 1 }[part];
    if (idx != null) {
      if (id === "q2") return tabbed(root, ["(a)", "(b)"], [q2a, q2b], idx);
      if (id === "q4") return tabbed(root, ["(a)", "(b)"], [q4a, q4b], idx);
      if (id === "q5") return tabbed(root, ["(a)", "(b)"], [q5a, q5b], idx);
      if (id === "q17") return tabbed(root, ["(a) Prove AD ∥ BE", "(b) Test AC ∥ DE"], [q17a, q17b], idx);
      if (id === "q25") return tabbed(root, ["(a) Find ∠BCF", "(b) Test Carmen's claim"], [q25a, q25b], idx);
    }
  }
  return fn(root);
}
