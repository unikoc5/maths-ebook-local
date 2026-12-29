import { predict } from "../../engine/widgets/s1-predict.js";
/**
 * Interactive graphics for S1 JM01 (B) — Directed Numbers (×, ÷ & Mixed Operations).
 * Covers ALL 12 diamond-marked questions (11 green + 1 blue Challenge diamond):
 * Q9, Q11, Q17, Q23, Q25, Q28, Q29, Q30, Q38, Q44, Q46, Q49.
 */

import { S, T, C, fmt, scene, clear, slider, question } from "../../engine/widgets/kit.js";
import { seg, tabbed, tools } from "../../engine/widgets/story.js";
import { canvasBg, modeBar } from "../../engine/widgets/angles.js";

const W = 680;
const HH = 316;

function rect(svg, x, y, w, h, attrs = {}) {
  return S("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), ...attrs }, svg);
}

function txt(svg, x, y, s, attrs = {}) {
  return T(svg, x, y, s, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, fill: C.line, ...attrs });
}

function frac(svg, cx, cy, num, den, { color = C.ink, size = 14, slash = false, numCancel = "", denCancel = "" } = {}) {
  const g = S("g", {}, svg);
  txt(g, cx, cy - 12, String(num), { fill: color, "font-weight": 700, "font-size": size });
  const w = Math.max(String(num).length, String(den).length) * (size * 0.56) + 10;
  seg(g, [cx - w / 2, cy], [cx + w / 2, cy], { stroke: color, "stroke-width": 1.6 });
  txt(g, cx, cy + 12, String(den), { fill: color, "font-weight": 700, "font-size": size });
  if (slash && numCancel) {
    seg(g, [cx - 9, cy - 18], [cx + 9, cy - 6], { stroke: C.red, "stroke-width": 1.8 });
    txt(g, cx + 16, cy - 22, numCancel, { fill: C.red, "font-weight": 700, "font-size": 12 });
  }
  if (slash && denCancel) {
    seg(g, [cx - 9, cy + 6], [cx + 9, cy + 18], { stroke: C.red, "stroke-width": 1.8 });
    txt(g, cx + 16, cy + 22, denCancel, { fill: C.red, "font-weight": 700, "font-size": 12 });
  }
  return g;
}

/* ======================================================================== Q9 */
function q9(root) {
  const signs = [-1, -1, 1];
  const mags = [12, 4, 2];
  const svg = scene(W, HH);
  const bar = tools([
    ["Flip 1st sign (±12)", () => { signs[0] *= -1; draw(); }],
    ["Flip 2nd sign (±4)", () => { signs[1] *= -1; draw(); }],
    ["Flip 3rd sign (±2)", () => { signs[2] *= -1; draw(); }],
    ["Reset (−12)×(−4)×2", () => { signs[0] = -1; signs[1] = -1; signs[2] = 1; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const negs = signs.filter((s) => s < 0).length;
    const prodSign = negs % 2 === 0 ? 1 : -1;
    const ans = prodSign * 96;
    const exact = signs[0] === -1 && signs[1] === -1 && signs[2] === 1;

    txt(svg, 212, 26, "Sign-Flipping Machine: each (−) flips direction 180°!", {
      fill: C.ink, "font-weight": 700, "font-size": 12.5,
    });

    // 3 Factor cards
    const xs = [44, 174, 304];
    for (let i = 0; i < 3; i++) {
      const neg = signs[i] < 0;
      const x = xs[i];
      rect(svg, x, 50, 86, 62, {
        rx: 10, fill: neg ? C.redSoft : C.greenSoft,
        stroke: neg ? C.red : C.green, "stroke-width": 2.2,
      });
      txt(svg, x + 43, 73, `${neg ? "−" : "+"}${mags[i]}`, {
        fill: neg ? C.red : C.green, "font-weight": 700, "font-size": 20,
      });
      txt(svg, x + 43, 98, neg ? "FLIPS 180°" : "Keeps sign", {
        fill: neg ? "#9a1d14" : "#126836", "font-weight": 700, "font-size": 11,
      });
      if (i < 2) txt(svg, x + 108, 81, "×", { fill: C.ink, "font-weight": 700, "font-size": 20 });
    }

    // Running sign tracker pipeline
    const s1 = signs[0];
    const s2 = s1 * signs[1];
    const s3 = s2 * signs[2];
    const steps = [
      { x: 46, lbl: "Start", val: "+", col: C.green },
      { x: 136, lbl: `×(${signs[0] < 0 ? "−" : "+"})`, val: s1 < 0 ? "−" : "+", col: s1 < 0 ? C.red : C.green },
      { x: 226, lbl: `×(${signs[1] < 0 ? "−" : "+"})`, val: s2 < 0 ? "−" : "+", col: s2 < 0 ? C.red : C.green },
      { x: 316, lbl: `×(${signs[2] < 0 ? "−" : "+"})`, val: s3 < 0 ? "−" : "+", col: s3 < 0 ? C.red : C.green },
    ];
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      S("circle", { cx: st.x + 26, cy: 170, r: 24, fill: st.col === C.green ? C.greenSoft : C.redSoft, stroke: st.col, "stroke-width": 2.2 }, svg);
      txt(svg, st.x + 26, 170, st.val, { fill: st.col, "font-weight": 700, "font-size": 22 });
      txt(svg, st.x + 26, 206, st.lbl, { fill: "#5b6474", "font-weight": 700, "font-size": 11.5 });
      if (i < 3) seg(svg, [st.x + 54, 170], [st.x + 86, 170], { stroke: C.ink, "stroke-width": 2 });
    }

    // Result banner
    rect(svg, 44, 232, 346, 56, { rx: 10, fill: prodSign > 0 ? C.greenSoft : C.redSoft, stroke: prodSign > 0 ? C.green : C.red, "stroke-width": 2 });
    txt(svg, 217, 250, `${negs} negative sign${negs === 1 ? "" : "s"} (${negs % 2 === 0 ? "EVEN ⇒ +" : "ODD ⇒ −"})`, {
      fill: prodSign > 0 ? "#126836" : "#a11c12", "font-weight": 700, "font-size": 13,
    });
    txt(svg, 217, 272, `Final Value = (${prodSign > 0 ? "+" : "−"})(12 × 4 × 2) = ${ans > 0 ? "+" : ""}${ans}`, {
      fill: C.ink, "font-weight": 700, "font-size": 14,
    });

    predict(svg, "How many negative factors change the sign?", {
      title: "Q9 — Sign Count Rule",
      accent: exact ? C.green : C.ink,
      lines: [
        { text: "Rule for × and ÷ chains:", bold: true, color: C.ink },
        { text: "Even no. of (−)  ⇒  (+)", color: C.green, bold: true },
        { text: "Odd no. of (−)   ⇒  (−)", color: C.red, bold: true },
        { text: "Current expression:", bold: true, rule: true },
        { text: `Negative count = ${negs}`, color: prodSign > 0 ? C.green : C.red, bold: true },
        { text: `= (${prodSign > 0 ? "+" : "−"})(12 × 4 × 2)`, color: C.ink },
        { text: `= ${ans}`, color: prodSign > 0 ? C.green : C.red, bold: true, size: 15 },
      ],
      badge: exact ? { text: "✓ Textbook: (−12)×(−4)×2 = 96", tone: "ok" } : { text: `Live result = ${ans}`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("In Q9, evaluate $(-12) \\times (-4) \\times 2$. Flip any factor's sign to see why an EVEN count of minus signs gives $(+)$, while an ODD count gives $(-)$!"),
    svg, bar,
  );
}

/* ======================================================================== Q11 */
function q11(root) {
  let trap = false;
  const svg = scene(W, HH);
  const bar = tools([
    ["Correct: Left → Right", () => { trap = false; draw(); }],
    ["TRAP: Divide (−4) ÷ (−8) first?", () => { trap = true; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 24, trap ? "TRAP: Division is NOT associative!" : "Correct: Always divide strictly LEFT → RIGHT", {
      fill: trap ? C.red : C.green, "font-weight": 700, "font-size": 13,
    });

    if (!trap) {
      // Step 1 box: (-96) ÷ (-4) = +24
      rect(svg, 26, 48, 218, 66, { rx: 10, fill: C.greenSoft, stroke: C.green, "stroke-width": 2.2 });
      txt(svg, 135, 68, "Step 1:  (−96) ÷ (−4)", { fill: C.ink, "font-weight": 700, "font-size": 14 });
      txt(svg, 135, 94, "(−) ÷ (−) = (+)   ⇒   +24", { fill: C.green, "font-weight": 700, "font-size": 13.5 });

      txt(svg, 268, 81, "÷", { fill: C.ink, "font-weight": 700, "font-size": 20 });
      rect(svg, 290, 56, 98, 50, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 2 });
      txt(svg, 339, 81, "(−8)", { fill: C.red, "font-weight": 700, "font-size": 17 });

      // Arrow down
      seg(svg, [212, 120], [212, 152], { stroke: C.ink, "stroke-width": 2.2 });
      txt(svg, 212, 136, "↓", { fill: C.ink, "font-weight": 700, "font-size": 16 });

      // Step 2 box: (+24) ÷ (-8) = -3
      rect(svg, 56, 156, 312, 66, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 2.2 });
      txt(svg, 212, 177, "Step 2:  (+24) ÷ (−8)", { fill: C.ink, "font-weight": 700, "font-size": 15 });
      txt(svg, 212, 203, "(+) ÷ (−) = (−)   ⇒   −3", { fill: C.red, "font-weight": 700, "font-size": 15 });

      // Shortcut bar
      rect(svg, 26, 240, 368, 52, { rx: 8, fill: "#ffffff", stroke: "#dfd7c8" });
      txt(svg, 210, 257, "Sign-Count Check: 3 minus signs (ODD) ⇒ (−)", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
      txt(svg, 210, 276, "= (−)(96 ÷ 4 ÷ 8) = (−)(24 ÷ 8) = −3", { fill: C.green, "font-weight": 700, "font-size": 13 });
    } else {
      rect(svg, 26, 56, 100, 50, { rx: 10, fill: "#f4f0e8", stroke: C.line, "stroke-width": 1.6 });
      txt(svg, 76, 81, "(−96)", { fill: C.line, "font-weight": 700, "font-size": 16 });
      txt(svg, 148, 81, "÷", { fill: C.red, "font-weight": 700, "font-size": 20 });

      rect(svg, 170, 48, 224, 66, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "6 4" });
      txt(svg, 282, 68, "WRONG first: (−4) ÷ (−8)", { fill: C.red, "font-weight": 700, "font-size": 13 });
      txt(svg, 282, 94, "= +0.5  (changes meaning!)", { fill: C.red, "font-weight": 700, "font-size": 13 });

      rect(svg, 46, 152, 332, 76, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 2 });
      txt(svg, 212, 176, "(−96) ÷ 0.5 = −192  ≠  −3 !", { fill: C.red, "font-weight": 700, "font-size": 16 });
      txt(svg, 212, 204, "Without brackets, never group from the right!", { fill: "#8a1b12", "font-weight": 600, "font-size": 12.5 });
    }

    predict(svg, "Which division comes first? What happens if you change the grouping?", {
      title: "Q11 — Chained Division",
      accent: trap ? C.red : C.green,
      lines: [
        { text: "Expression:", bold: true },
        { text: "(−96) ÷ (−4) ÷ (−8)", color: C.ink, bold: true },
        { text: "1. Count signs: 3 (−) ⇒ (−)", color: C.red, rule: true, bold: true, size: 12.3 },
        { text: "2. Divide left to right:", bold: true, gap: 4 },
        { text: "96 ÷ 4 = 24", color: C.ink },
        { text: "24 ÷ 8 = 3", color: C.ink },
        { text: "Answer = −3", color: C.green, bold: true, rule: true, size: 15 },
      ],
      badge: trap
        ? { text: "✗ Grouping right gives −192!", tone: "bad" }
        : { text: "✓ Textbook: −3", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q11, evaluate $(-96) \\div (-4) \\div (-8)$. Compare strict left-to-right division against the common right-grouping trap!"),
    svg, bar,
  );
}

/* ======================================================================== Q17 */
function q17(root) {
  let step = 0; // 0: original, 1: pull sign, 2: flip reciprocal, 3: cross-cancel
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Original" },
    { id: 1, label: "2. Pull (−) out" },
    { id: 2, label: "3. Flip ÷½ → ×²⁄₁" },
    { id: 3, label: "4. Cross-cancel" },
  ], step, (m) => { step = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 26, "Step-by-Step Fraction × / ÷ Pipeline", { fill: C.ink, "font-weight": 700, "font-size": 13.5 });

    // Central expression card
    rect(svg, 26, 56, 372, 134, { rx: 12, fill: "#ffffff", stroke: "#dfd7c8", "stroke-width": 1.6 });
    if (step === 0) {
      frac(svg, 98, 122, 6, 7);
      txt(svg, 146, 122, "×", { "font-size": 18, "font-weight": 700 });
      txt(svg, 182, 122, "(−", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 216, 122, 1, 3, { color: C.red });
      txt(svg, 244, 122, ")", { fill: C.red, "font-size": 18, "font-weight": 700 });
      txt(svg, 280, 122, "÷", { fill: C.amber, "font-size": 18, "font-weight": 700 });
      frac(svg, 326, 122, 1, 2, { color: "#9a5d00" });
    } else if (step === 1) {
      txt(svg, 64, 122, "(−)", { fill: C.red, "font-size": 19, "font-weight": 700 });
      rect(svg, 96, 84, 278, 76, { rx: 10, fill: C.blueSoft, "fill-opacity": 0.35, stroke: C.blue, "stroke-width": 1.4 });
      frac(svg, 140, 122, 6, 7);
      txt(svg, 188, 122, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 234, 122, 1, 3);
      txt(svg, 282, 122, "÷", { fill: C.amber, "font-size": 18, "font-weight": 700 });
      frac(svg, 328, 122, 1, 2, { color: "#9a5d00" });
    } else if (step === 2) {
      txt(svg, 64, 122, "(−)", { fill: C.red, "font-size": 19, "font-weight": 700 });
      frac(svg, 140, 122, 6, 7);
      txt(svg, 188, 122, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 234, 122, 1, 3);
      txt(svg, 282, 122, "×", { fill: C.green, "font-size": 18, "font-weight": 700 });
      rect(svg, 304, 86, 52, 72, { rx: 8, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 });
      frac(svg, 330, 122, 2, 1, { color: C.green });
      txt(svg, 330, 174, "Flipped!", { fill: C.green, "font-weight": 700, "font-size": 11.5 });
    } else {
      txt(svg, 56, 122, "(−)", { fill: C.red, "font-size": 19, "font-weight": 700 });
      frac(svg, 118, 122, 6, 7, { slash: true, numCancel: "2" });
      txt(svg, 162, 122, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 204, 122, 1, 3, { slash: true, denCancel: "1" });
      txt(svg, 248, 122, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 286, 122, 2, 1, { color: C.green });
      txt(svg, 326, 122, "=", { "font-size": 18, "font-weight": 700 });
      txt(svg, 350, 122, "−", { fill: C.green, "font-size": 18, "font-weight": 700 });
      frac(svg, 372, 122, 4, 7, { color: C.green, size: 16 });
    }

    // Explanation banner under card
    const msgs = [
      "Count minus signs first: 1 negative ⇒ final sign is (−)!",
      "Pull (−) out in front so all numbers inside are positive.",
      "Dividing by 1/2 is multiplying by its reciprocal 2/1!",
      "Cross-cancel 6 ÷ 3 = 2, then multiply: −(2 × 1 × 2) / 7 = −4/7!",
    ];
    rect(svg, 26, 212, 372, 64, { rx: 10, fill: "#fff8e8", stroke: "#efc884", "stroke-width": 1.3 });
    txt(svg, 212, 244, msgs[step], { fill: "#6b4200", "font-weight": 700, "font-size": 12.2 });

    predict(svg, "Which fraction must you turn upside down?", {
      title: "Q17 — Fraction Chain",
      accent: step === 3 ? C.green : C.ink,
      lines: [
        { text: "1. Sign: 1 (−) ⇒ (−)", color: C.red, bold: step >= 1 },
        { text: "2. Reciprocal: ÷(1/2) → ×(2/1)", color: C.green, bold: step >= 2, size: 12 },
        { text: "3. Cancel 6 & 3 → 2 & 1", color: C.ink, bold: step >= 3, rule: true },
        { text: "= −(2/7 × 2/1)", color: C.ink },
        { text: "= −4/7", color: C.green, bold: true, size: 16, gap: 4 },
      ],
      badge: { text: "✓ Textbook: −4/7", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q17, evaluate $\\left(\\frac{6}{7}\\right) \\times \\left(-\\frac{1}{3}\\right) \\div \\frac{1}{2}$. Click each stage to pull out the sign, flip the divisor, and cross-cancel!"),
    svg, modes.el,
  );
}

/* ======================================================================== Q23 */
function q23(root) {
  let step = 0;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Original" },
    { id: 1, label: "2. 0.7 → 7/10" },
    { id: 2, label: "3. Flip ÷ 20/49" },
    { id: 3, label: "4. Cross-cancel" },
  ], step, (m) => { step = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 26, "Convert Decimals → Fractions Before Cancelling!", { fill: C.ink, "font-weight": 700, "font-size": 13 });
    rect(svg, 24, 56, 376, 134, { rx: 12, fill: "#ffffff", stroke: "#dfd7c8", "stroke-width": 1.6 });

    if (step === 0) {
      txt(svg, 86, 122, "0.7", { fill: C.amber, "font-size": 18, "font-weight": 700 });
      txt(svg, 130, 122, "×", { "font-size": 18, "font-weight": 700 });
      txt(svg, 166, 122, "(−", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 200, 122, 2, 7, { color: C.red });
      txt(svg, 228, 122, ")", { fill: C.red, "font-size": 18, "font-weight": 700 });
      txt(svg, 264, 122, "÷", { "font-size": 18, "font-weight": 700 });
      frac(svg, 314, 122, 20, 49);
    } else if (step === 1) {
      txt(svg, 60, 122, "(−)", { fill: C.red, "font-size": 18, "font-weight": 700 });
      rect(svg, 98, 86, 56, 72, { rx: 8, fill: C.amberSoft, stroke: C.amber, "stroke-width": 2 });
      frac(svg, 126, 122, 7, 10, { color: "#9a5d00" });
      txt(svg, 180, 122, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 222, 122, 2, 7);
      txt(svg, 266, 122, "÷", { "font-size": 18, "font-weight": 700 });
      frac(svg, 318, 122, 20, 49);
    } else if (step === 2) {
      txt(svg, 60, 122, "(−)", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 126, 122, 7, 10);
      txt(svg, 174, 122, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 214, 122, 2, 7);
      txt(svg, 258, 122, "×", { fill: C.green, "font-size": 18, "font-weight": 700 });
      rect(svg, 286, 86, 58, 72, { rx: 8, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 });
      frac(svg, 315, 122, 49, 20, { color: C.green });
    } else {
      txt(svg, 48, 122, "(−)", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 98, 122, 7, 10, { slash: true, numCancel: "1", denCancel: "5" });
      txt(svg, 144, 122, "×", { "font-size": 16, "font-weight": 700 });
      frac(svg, 182, 122, 2, 7, { slash: true, numCancel: "1", denCancel: "1" });
      txt(svg, 224, 122, "×", { "font-size": 16, "font-weight": 700 });
      frac(svg, 264, 122, 49, 20, { color: C.green });
      txt(svg, 306, 122, "=", { "font-size": 17, "font-weight": 700 });
      txt(svg, 326, 122, "−", { fill: C.green, "font-size": 17, "font-weight": 700 });
      frac(svg, 360, 122, 49, 100, { color: C.green, size: 15 });
    }

    const notes = [
      "Mix of decimal (0.7) and fractions: turn 0.7 into 7/10 first!",
      "7/10 matches the denominator 7 of 2/7 — ready to cancel!",
      "Flip ÷(20/49) into ×(49/20) so all operations are ×.",
      "7 cancels 7, and 2/10 = 1/5 ⇒ −(1/5 × 49/20) = −49/100 (−0.49)!",
    ];
    rect(svg, 24, 212, 376, 62, { rx: 10, fill: "#edf7f0", stroke: "#9cd9b3", "stroke-width": 1.3 });
    txt(svg, 212, 243, notes[step], { fill: "#126836", "font-weight": 700, "font-size": 12.2 });

    predict(svg, "Which factors cancel after you convert the decimal?", {
      title: "Q23 — Decimal + Fraction",
      accent: step === 3 ? C.green : C.ink,
      lines: [
        { text: "1. Sign: 1 (−) ⇒ (−)", color: C.red, bold: true },
        { text: "2. Convert 0.7 = 7/10", color: "#9a5d00", bold: step >= 1 },
        { text: "3. Flip: ÷(20/49) = ×(49/20)", color: C.green, bold: step >= 2, size: 12 },
        { text: "4. Cancel 7&7, 2&10 → 1/5:", bold: step >= 3, rule: true, size: 12 },
        { text: "= −(1/5 × 49/20)", color: C.ink },
        { text: "= −49/100  (= −0.49)", color: C.green, bold: true, size: 14.5 },
      ],
      badge: { text: "✓ Textbook: −49/100", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q23, evaluate $0.7 \\times \\left(-\\frac{2}{7}\\right) \\div \\frac{20}{49}$. Step through converting $0.7$, flipping the divisor, and cross-cancelling!"),
    svg, modes.el,
  );
}

/* ======================================================================== Q25 */
function q25(root) {
  let step = 0;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Improper fractions" },
    { id: 1, label: "2. Flip ÷ 11/8" },
    { id: 2, label: "3. Cross-cancel" },
  ], step, (m) => { step = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 24, "Unify Decimals & Mixed Numbers into Fractions", { fill: C.ink, "font-weight": 700, "font-size": 13 });

    // Top conversion cards
    const cards = [
      { x: 24, a: "3.3", b: "33 / 10", col: C.blue },
      { x: 152, a: "+1 3/8", b: "11 / 8", col: C.green },
      { x: 280, a: "−1.4", b: "−14/10 = −7/5", col: C.red },
    ];
    for (const c of cards) {
      rect(svg, c.x, 44, 118, 60, { rx: 9, fill: "#ffffff", stroke: c.col, "stroke-width": 1.6 });
      txt(svg, c.x + 59, 62, c.a, { fill: "#5b6474", "font-weight": 700, "font-size": 13 });
      txt(svg, c.x + 59, 86, c.b, { fill: c.col, "font-weight": 700, "font-size": 13 });
    }

    // Pipeline stage
    rect(svg, 24, 122, 376, 122, { rx: 12, fill: "#ffffff", stroke: "#dfd7c8", "stroke-width": 1.6 });
    if (step === 0) {
      txt(svg, 60, 182, "(−)", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 122, 182, 33, 10);
      txt(svg, 174, 182, "÷", { fill: C.amber, "font-size": 18, "font-weight": 700 });
      frac(svg, 224, 182, 11, 8, { color: "#9a5d00" });
      txt(svg, 274, 182, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 326, 182, 7, 5);
    } else if (step === 1) {
      txt(svg, 60, 182, "(−)", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 122, 182, 33, 10);
      txt(svg, 174, 182, "×", { fill: C.green, "font-size": 18, "font-weight": 700 });
      rect(svg, 198, 146, 52, 72, { rx: 8, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 });
      frac(svg, 224, 182, 8, 11, { color: C.green });
      txt(svg, 276, 182, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 326, 182, 7, 5);
    } else {
      txt(svg, 48, 182, "(−)", { fill: C.red, "font-size": 18, "font-weight": 700 });
      frac(svg, 96, 182, 33, 10, { slash: true, numCancel: "3", denCancel: "5" });
      txt(svg, 144, 182, "×", { "font-size": 16, "font-weight": 700 });
      frac(svg, 186, 182, 8, 11, { slash: true, numCancel: "4", denCancel: "1" });
      txt(svg, 232, 182, "×", { "font-size": 16, "font-weight": 700 });
      frac(svg, 268, 182, 7, 5);
      txt(svg, 304, 182, "=", { "font-size": 17, "font-weight": 700 });
      txt(svg, 324, 182, "−", { fill: C.green, "font-size": 17, "font-weight": 700 });
      frac(svg, 358, 182, 84, 25, { color: C.green, size: 15 });
    }

    txt(svg, 212, 274, step === 2
      ? "33÷11 = 3,  8÷2 = 4,  10÷2 = 5  ⇒  −(3×4×7)/(5×5) = −84/25 = −3 9/25!"
      : "Notice 33 and 11 will cancel cleanly once ÷(11/8) flips to ×(8/11)!", {
      fill: step === 2 ? C.green : "#5b6474", "font-weight": 700, "font-size": 11.8,
    });

    predict(svg, "Which signs remain after dividing by the mixed number?", {
      title: "Q25 — Mixed & Decimals",
      accent: step === 2 ? C.green : C.ink,
      lines: [
        { text: "1. Sign: 1 (−) ⇒ (−)", color: C.red, bold: true },
        { text: "2. Rewrite all as fractions:", bold: true, gap: 3, size: 12 },
        { text: "−(33/10 ÷ 11/8 × 7/5)", color: C.ink },
        { text: "3. Flip & cancel:", bold: true, rule: true },
        { text: "−(33/10 × 8/11 × 7/5)", color: C.green, size: 12.2 },
        { text: "= −(12/5 × 7/5)", color: C.ink },
        { text: "= −84/25 = −3 9/25", color: C.green, bold: true, size: 14.5 },
      ],
      badge: { text: "✓ Textbook: −84/25 (−3 9/25)", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q25, evaluate $3.3 \\div (+1\\frac{3}{8}) \\times (-1.4)$. Rewrite decimals and mixed numbers as improper fractions, flip, and cancel!"),
    svg, modes.el,
  );
}

/* ======================================================================== Q28 */
function q28(root) {
  let who = "alfred"; // "alfred" | "becky" | "custom"
  let blk = 6, wht = 2;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "alfred", label: "Alfred (6, 2, 2)" },
    { id: "becky", label: "Becky (4, 5, 1)" },
    { id: "custom", label: "Try your own 10 darts!" },
  ], who, (m) => {
    who = m;
    if (m === "alfred") { blk = 6; wht = 2; sldB.set(6); sldW.set(2); }
    else if (m === "becky") { blk = 4; wht = 5; sldB.set(4); sldW.set(5); }
    draw();
  });

  const sldB = slider({ label: "Black (+5)", min: 0, max: 10, step: 1, value: 6, fmt: (v) => String(v), play: false })
    .on((v) => { blk = v; if (blk + wht > 10) { wht = 10 - blk; sldW.set(wht); } draw(); });
  const sldW = slider({ label: "White (+2)", min: 0, max: 10, step: 1, value: 2, fmt: (v) => String(v), play: false })
    .on((v) => { wht = v; if (blk + wht > 10) { blk = 10 - wht; sldB.set(blk); } draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const out = 10 - blk - wht;
    const score = blk * 5 + wht * 2 - out;
    const alfScore = 32, becScore = 29;

    // Dartboard on left (center 126, 146)
    const cx = 128, cy = 148;
    rect(svg, 22, 42, 212, 212, { rx: 14, fill: "#f7ede9", stroke: "#e4c0ba", "stroke-width": 1.4, "stroke-dasharray": "5 4" });
    txt(svg, cx, 56, "Outside: −1 pt", { fill: C.red, "font-weight": 700, "font-size": 11.5 });
    S("circle", { cx, cy, r: 74, fill: "#ffffff", stroke: C.line, "stroke-width": 2.2 }, svg);
    S("circle", { cx, cy, r: 34, fill: "#2b303a", stroke: C.line, "stroke-width": 1.8 }, svg);
    txt(svg, cx, cy, "+5", { fill: "#ffffff", "font-weight": 700, "font-size": 14 });
    txt(svg, cx, cy - 52, "White: +2", { fill: C.ink, "font-weight": 700, "font-size": 11.5 });

    // Plot dart markers on regions!
    for (let i = 0; i < blk; i++) {
      const a = (i / Math.max(1, blk)) * Math.PI * 2 - 0.5;
      S("circle", { cx: cx + Math.cos(a) * 19, cy: cy + Math.sin(a) * 19, r: 4.5, fill: C.amber, stroke: "#fff", "stroke-width": 1.5 }, svg);
    }
    for (let i = 0; i < wht; i++) {
      const a = (i / Math.max(1, wht)) * Math.PI * 2 + 0.3;
      S("circle", { cx: cx + Math.cos(a) * 54, cy: cy + Math.sin(a) * 54, r: 4.8, fill: C.blue, stroke: "#fff", "stroke-width": 1.5 }, svg);
    }
    for (let i = 0; i < out; i++) {
      const a = (i / Math.max(1, out)) * Math.PI * 1.4 + 0.7;
      S("circle", { cx: cx + Math.cos(a) * 88, cy: cy + Math.sin(a) * 88, r: 4.8, fill: C.red, stroke: "#fff", "stroke-width": 1.5 }, svg);
    }

    // Score Comparison Bars beside dartboard (x = 256..406)
    const baseY = 236, maxH = 148, sc = maxH / 52;
    seg(svg, [252, baseY], [406, baseY], { stroke: "#b7afa0", "stroke-width": 1.5 });
    const bars = [
      { name: "Alfred", v: alfScore, x: 266, col: C.green, bg: C.greenSoft },
      { name: "Becky", v: becScore, x: 338, col: C.blue, bg: C.blueSoft },
    ];
    for (const b of bars) {
      const h = Math.max(6, b.v * sc);
      rect(svg, b.x, baseY - h, 50, h, { rx: 6, fill: b.bg, stroke: b.col, "stroke-width": 2 });
      txt(svg, b.x + 25, baseY - h - 12, `${b.v}`, { fill: b.col, "font-weight": 700, "font-size": 14 });
      txt(svg, b.x + 25, baseY + 15, b.name, { fill: C.line, "font-weight": 700, "font-size": 12 });
    }
    txt(svg, 128, 276, `Current: ${blk} Black, ${wht} White, ${out} Out ⇒ ${score} pts`, {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });

    predict(svg, "Whose extra hits offset the penalty for misses?", {
      title: "Q28 — Dartboard Score",
      accent: C.green,
      lines: [
        { text: `Darts: Black=${blk}, White=${wht}, Out=${out}`, bold: true, color: C.ink, size: 12 },
        { text: `(+5)×${blk} = +${blk * 5}`, color: "#9a5d00" },
        { text: `(+2)×${wht} = +${wht * 2}`, color: C.ink },
        { text: `(−1)×${out} = ${out ? "−" + out : "0"}`, color: C.red },
        { text: `Total = ${blk * 5} + ${wht * 2} − ${out} = ${score}`, color: C.green, bold: true, rule: true, size: 13.5 },
        { text: "Compare: Alfred 32 > Becky 29", color: C.ink, bold: true, gap: 4, size: 12 },
      ],
      badge: { text: "✓ (a) 32 pts   (b) Alfred wins", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q28, darts score $+5$ (black), $+2$ (white), and $-1$ (outside). Compare Alfred ($6,2,2$) and Becky ($4,5,1$) or test your own 10 throws!"),
    svg, modes.el, sldB.el, sldW.el,
  );
}

/* ======================================================================== Q29 */
function q29(root) {
  let cor = 18;
  const svg = scene(W, HH);
  const sld = slider({ label: "Correct answers (out of 25)", min: 10, max: 25, step: 1, value: 18, fmt: (v) => String(v), play: false })
    .on((v) => { cor = v; draw(); });
  const bar = tools([
    ["Joan actual (18 correct)", () => { cor = 18; sld.set(18); }],
    ["Change one answer (19 correct)", () => { cor = 19; sld.set(19); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const wrg = 25 - cor;
    const score = 3 * cor - 2 * wrg;
    const pass = score >= 45;

    // 5 x 5 Grid of 25 test questions (x = 28..236, y = 46..254)
    txt(svg, 132, 26, `25 Test Questions (+3 green / −2 red)`, { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    const gx = 28, gy = 46, cw = 40, ch = 38;
    for (let i = 0; i < 25; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const isCor = i < cor;
      const is19 = i === 18 && cor === 19;
      rect(svg, gx + c * cw, gy + r * ch, cw - 4, ch - 4, {
        rx: 6,
        fill: is19 ? C.amberSoft : isCor ? C.greenSoft : C.redSoft,
        stroke: is19 ? C.amber : isCor ? C.green : C.red,
        "stroke-width": is19 ? 2.4 : 1.4,
      });
      txt(svg, gx + c * cw + (cw - 4) / 2, gy + r * ch + (ch - 4) / 2, isCor ? "+3" : "−2", {
        fill: is19 ? "#9a5d00" : isCor ? C.green : C.red,
        "font-weight": 700, "font-size": 13,
      });
    }

    // Pass-mark thermometer meter beside grid (x = 264..394)
    const bx = 276, bw = 48, baseY = 236, maxH = 176;
    const clamped = Math.max(0, Math.min(75, score));
    const curH = (clamped / 75) * maxH;
    const passY = baseY - (45 / 75) * maxH;
    rect(svg, bx, baseY - maxH, bw, maxH, { rx: 8, fill: "#ece6da", stroke: "#d4cbb9" });
    rect(svg, bx, baseY - curH, bw, curH, { rx: 8, fill: pass ? C.greenSoft : C.redSoft, stroke: pass ? C.green : C.red, "stroke-width": 2.2 });
    seg(svg, [bx - 12, passY], [bx + bw + 56, passY], { stroke: C.ink, "stroke-width": 2, "stroke-dasharray": "5 4" });
    txt(svg, bx + bw + 34, passY - 11, "Pass: 45", { fill: C.ink, "font-weight": 700, "font-size": 12 });
    const scoreY = curH >= 32 ? baseY - curH / 2 : baseY - curH - 13;
    txt(svg, bx + bw / 2, scoreY, `${score}`, { fill: pass ? C.green : C.red, "font-weight": 700, "font-size": 15 });
    txt(svg, bx + bw / 2, baseY + 16, "Score", { fill: C.line, "font-weight": 700, "font-size": 12 });

    // Key insight callout at bottom
    txt(svg, 212, 286, cor===18?"Change one wrong answer to a correct answer.":("Change from 18 correct: "+(score>40?"+":"")+(score-40)+" marks"), {
      fill: "#9a5d00", "font-weight": 700, "font-size": 12.2,
    });

    predict(svg, "One wrong answer becomes correct. How much does the score change?", {
      title: "Q29 — A corrected answer",
      accent: pass ? C.green : C.red,
      lines: [
        { text: `Correct = ${cor},  Wrong/Blank = ${wrg}`, bold: true, color: C.ink, size: 12.2 },
        { text: `3×${cor} + (−2)×${wrg}`, color: C.line },
        { text: `= ${3 * cor} − ${2 * wrg} = ${score} marks`, color: pass ? C.green : C.red, bold: true, size: 14 },
        { text: "(a) At 18 correct: 54−14 = 40", color: C.ink, rule: true, size: 12 },
        { text: "(b) At 19 correct: 57−12 = 45", color: C.green, bold: true, size: 12 },
        { text: "45 ≥ 45 ⇒ Claim is AGREED!", color: C.green, bold: true, size: 12.2 },
      ],
      badge: pass
        ? { text: `✓ PASS (${score} ≥ 45)`, tone: "ok" }
        : { text: `✗ Below pass (${score} < 45)`, tone: "bad" },
    });
  }

  draw();
  root.append(
    question("A correct answer earns $+3$ and a wrong answer scores $-2$. Set the number correct to 19 instead of 18. Compare both scores."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q30 */
function q30(root) {
  let stage = 0;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Inner (2−3)" },
    { id: 1, label: "2. Double −" },
    { id: 2, label: "3. Multiply ×(−4)" },
    { id: 3, label: "4. Subtract 5" },
  ], stage, (m) => { stage = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const rows = [
      { y: 54, expr: "[ 1 − (2 − 3) ] × (−4) − 5", hi: "(2 − 3) = −1", col: C.amber },
      { y: 112, expr: "= [ 1 − (−1) ] × (−4) − 5", hi: "1 − (−1) = 1 + 1 = 2", col: C.green },
      { y: 170, expr: "= 2 × (−4) − 5", hi: "2 × (−4) = −8", col: C.blue },
      { y: 228, expr: "= −8 − 5  =  −13", hi: "Step 5 left from −8 → −13", col: C.red },
    ];
    txt(svg, 212, 22, "Peel Nested Brackets Inside-Out (BODMAS)", { fill: C.ink, "font-weight": 700, "font-size": 13 });

    for (let i = 0; i <= stage; i++) {
      const r = rows[i];
      const active = i === stage;
      rect(svg, 26, r.y - 18, 372, 44, {
        rx: 9,
        fill: active ? "#fff8e8" : "#ffffff",
        stroke: active ? r.col : "#dfd7c8",
        "stroke-width": active ? 2.2 : 1.2,
      });
      txt(svg, 152, r.y + 4, r.expr, { fill: C.ink, "font-weight": 700, "font-size": 14 });
      txt(svg, 326, r.y + 4, r.hi, { fill: r.col, "font-weight": 700, "font-size": 11.2 });
    }

    // Mini number line for final −8 − 5 = −13
    const yL = 286;
    seg(svg, [38, yL], [386, yL], { stroke: C.ink, "stroke-width": 1.6 });
    const X = (v) => 360 + (v / 16) * 300;
    for (const v of [-16, -13, -8, -4, 0]) {
      seg(svg, [X(v), yL - 5], [X(v), yL + 5], { stroke: C.ink, "stroke-width": 1.4 });
      txt(svg, X(v), yL + 16, String(v), { "font-size": 11, fill: v === -13 ? C.red : C.line, "font-weight": v === -13 ? 700 : 500 });
    }
    if (stage === 3) {
      seg(svg, [X(-8), yL - 10], [X(-13), yL - 10], { stroke: C.red, "stroke-width": 2.4 });
      txt(svg, (X(-8) + X(-13)) / 2, yL - 20, "−5", { fill: C.red, "font-weight": 700, "font-size": 12 });
    }

    predict(svg, "Which pair of brackets must you remove first?", {
      title: "Q30 — Bracket Peeler",
      accent: stage === 3 ? C.green : C.ink,
      lines: [
        { text: "[1 − (2 − 3)] × (−4) − 5", bold: true, color: C.ink, size: 12.2 },
        { text: "1. (2 − 3) = −1", color: "#9a5d00", bold: stage === 0, gap: 4 },
        { text: "2. 1 − (−1) = 1 + 1 = 2", color: C.green, bold: stage === 1 },
        { text: "3. 2 × (−4) = −8", color: C.ink, bold: stage === 2 },
        { text: "4. −8 − 5 = −13", color: C.red, bold: stage === 3, size: 14 },
        { text: "Watch: −(−1) becomes +1!", sub: true, rule: true },
      ],
      badge: { text: "✓ Textbook: −13", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q30, evaluate $[1 - (2 - 3)] \\times (-4) - 5$. Peel one layer at a time from the innermost parentheses outward!"),
    svg, modes.el,
  );
}

/* ======================================================================== Q38 */
function q38(root) {
  let stage = 0;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Common denom (12)" },
    { id: 1, label: "2. Subtract inside [ ]" },
    { id: 2, label: "3. Divide by −1/3" },
  ], stage, (m) => { stage = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 24, "Comparing 2 1/6 vs −2 1/4 in Twelfths (1/12)", { fill: C.ink, "font-weight": 700, "font-size": 12.8 });

    // Visual 12th bars comparing 2/12 vs 3/12 (since whole 2 cancels −2!)
    const bx = 42, u = 28;
    txt(svg, 212, 54, "Whole parts cancel:  +2 + (−2) = 0!  Compare fractional parts:", { fill: "#5b6474", "font-weight": 600, "font-size": 11.8 });

    // +2/12 bar (green)
    txt(svg, 68, 86, "+1/6 = +2/12", { fill: C.green, "font-weight": 700, "font-size": 12 });
    for (let i = 0; i < 2; i++) {
      rect(svg, 134 + i * u, 72, u - 3, 28, { rx: 4, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 });
      txt(svg, 134 + i * u + (u - 3) / 2, 86, "+1", { fill: C.green, "font-weight": 700, "font-size": 11.5 });
    }
    // -3/12 bar (red)
    txt(svg, 68, 126, "−1/4 = −3/12", { fill: C.red, "font-weight": 700, "font-size": 12 });
    for (let i = 0; i < 3; i++) {
      rect(svg, 134 + i * u, 112, u - 3, 28, { rx: 4, fill: C.redSoft, stroke: C.red, "stroke-width": 1.6 });
      txt(svg, 134 + i * u + (u - 3) / 2, 126, "−1", { fill: C.red, "font-weight": 700, "font-size": 11.5 });
    }
    if (stage >= 1) {
      rect(svg, 246, 86, 144, 48, { rx: 9, fill: C.redSoft, stroke: C.red, "stroke-width": 2 });
      txt(svg, 318, 102, "Net inside [ ]:", { fill: "#8a1b12", "font-weight": 700, "font-size": 11.5 });
      txt(svg, 318, 121, "2/12 − 3/12 = −1/12", { fill: C.red, "font-weight": 700, "font-size": 13.5 });
    }

    // Stage 2: (−1/12) ÷ (−1/3) = +(1/12 × 3/1) = 1/4!
    rect(svg, 28, 174, 368, 106, { rx: 12, fill: "#ffffff", stroke: stage === 2 ? C.green : "#dfd7c8", "stroke-width": stage === 2 ? 2.2 : 1.4 });
    if (stage < 2) {
      txt(svg, 212, 212, "Right bracket:  0 − 1/3 = −1/3", { fill: C.ink, "font-weight": 700, "font-size": 14 });
      txt(svg, 212, 242, "Click '3. Divide by −1/3' to flip and solve!", { fill: "#5b6474", "font-size": 12.2 });
    } else {
      txt(svg, 80, 226, "(+)", { fill: C.green, "font-weight": 700, "font-size": 18 });
      frac(svg, 132, 226, 1, 12, { slash: true, denCancel: "4" });
      txt(svg, 178, 226, "×", { "font-size": 18, "font-weight": 700 });
      frac(svg, 220, 226, 3, 1, { slash: true, numCancel: "1" });
      txt(svg, 268, 226, "=", { "font-size": 18, "font-weight": 700 });
      frac(svg, 314, 226, 1, 4, { color: C.green, size: 17 });
      txt(svg, 212, 268, "(−) ÷ (−) = (+)  ⇒  1/12 × 3 = 1/4!", { fill: C.green, "font-weight": 700, "font-size": 12.2 });
    }

    predict(svg, "Is the sum in the first bracket positive or negative?", {
      title: "Q38 — Fraction Brackets",
      accent: stage === 2 ? C.green : C.ink,
      lines: [
        { text: "[2 1/6 + (−2 1/4)] ÷ (0 − 1/3)", bold: true, color: C.ink, size: 11.6 },
        { text: "1. Convert to /12:", bold: true, gap: 4 },
        { text: "13/6 − 9/4 = (26−27)/12", color: C.ink, size: 12 },
        { text: "= −1/12", color: C.red, bold: true },
        { text: "2. Divide by −1/3:", bold: true, rule: true },
        { text: "(−1/12) ÷ (−1/3) = +(1/12×3)", color: C.green, size: 11.8 },
        { text: "= 1/4", color: C.green, bold: true, size: 16 },
      ],
      badge: { text: "✓ Textbook: 1/4", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q38, evaluate $\\left[2\\frac{1}{6} + \\left(-2\\frac{1}{4}\\right)\\right] \\div \\left(0 - \\frac{1}{3}\\right)$. Compare the fractional parts in twelfths, then divide by $-\\frac{1}{3}$!"),
    svg, modes.el,
  );
}

/* ======================================================================== Q44 */
function q44(root) {
  let trap = false;
  const svg = scene(W, HH);
  const bar = tools([
    ["Correct BODMAS (÷ first)", () => { trap = false; draw(); }],
    ["TRAP: Subtract before ÷?", () => { trap = true; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 24, trap ? "TRAP: Never subtract before dividing!" : "BODMAS: Split into Addition Block − Division Block", {
      fill: trap ? C.red : C.green, "font-weight": 700, "font-size": 12.5,
    });

    if (!trap) {
      // Left Addition block
      rect(svg, 22, 48, 178, 108, { rx: 10, fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 });
      txt(svg, 111, 68, "Addition Block", { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
      txt(svg, 111, 92, "8 1/3 + 6 1/4", { fill: C.ink, "font-weight": 700, "font-size": 14 });
      txt(svg, 111, 114, "= 8 4/12 + 6 3/12", { fill: "#4a5568", "font-size": 12.5 });
      txt(svg, 111, 138, "= 14 7/12", { fill: C.ink, "font-weight": 700, "font-size": 15 });

      txt(svg, 212, 102, "−", { fill: C.red, "font-weight": 700, "font-size": 24 });

      // Right Division block (MUST do first!)
      rect(svg, 224, 48, 178, 108, { rx: 10, fill: C.amberSoft, stroke: C.amber, "stroke-width": 2.2 });
      txt(svg, 313, 68, "Division Block (FIRST!)", { fill: "#9a5d00", "font-weight": 700, "font-size": 12 });
      txt(svg, 313, 92, "4 1/6 ÷ 2 1/12", { fill: "#9a5d00", "font-weight": 700, "font-size": 14 });
      txt(svg, 313, 114, "= 25/6 × 12/25", { fill: "#6b4200", "font-size": 12.5 });
      txt(svg, 313, 138, "= 2  (exact integer!)", { fill: C.green, "font-weight": 700, "font-size": 14.5 });

      // Combine cleanly at bottom
      rect(svg, 54, 184, 316, 86, { rx: 12, fill: C.greenSoft, stroke: C.green, "stroke-width": 2.2 });
      txt(svg, 212, 209, "14 7/12  −  2  =  12 7/12", { fill: C.green, "font-weight": 700, "font-size": 17 });
      txt(svg, 212, 242, "Notice 25 cancels 25 and 12 ÷ 6 = 2!", { fill: "#126836", "font-weight": 600, "font-size": 12.2 });
    } else {
      rect(svg, 34, 62, 356, 176, { rx: 12, fill: C.redSoft, stroke: C.red, "stroke-width": 2 });
      txt(svg, 212, 92, "WRONG: (8 1/3 + 6 1/4 − 4 1/6) ÷ 2 1/12", { fill: C.red, "font-weight": 700, "font-size": 13.5 });
      txt(svg, 212, 126, "= 10 5/12 ÷ 25/12 = 125/25 = 5  ≠  12 7/12 !", { fill: C.red, "font-weight": 700, "font-size": 14 });
      txt(svg, 212, 168, "Why is that wrong?", { fill: C.ink, "font-weight": 700, "font-size": 13 });
      txt(svg, 212, 198, "Division binds tightly: ONLY 4 1/6 is divided by 2 1/12!", { fill: "#7a1c15", "font-weight": 600, "font-size": 12.5 });
    }

    predict(svg, "Which operation must you finish before subtracting?", {
      title: "Q44 — Mixed Fractions",
      accent: trap ? C.red : C.green,
      lines: [
        { text: "8 1/3 + 6 1/4 − 4 1/6 ÷ 2 1/12", bold: true, color: C.ink, size: 11.4 },
        { text: "1. Divide first:", bold: true, color: "#9a5d00", gap: 4 },
        { text: "25/6 × 12/25 = 2", color: C.green, bold: true },
        { text: "2. Add first two terms:", bold: true, rule: true },
        { text: "8 4/12 + 6 3/12 = 14 7/12", color: C.ink, size: 12.2 },
        { text: "3. Subtract 2:", bold: true, rule: true },
        { text: "14 7/12 − 2 = 12 7/12", color: C.green, bold: true, size: 15 },
      ],
      badge: trap ? { text: "✗ Left-to-right gives wrong 5!", tone: "bad" } : { text: "✓ Textbook: 12 7/12", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q44, evaluate $8\\frac{1}{3} + 6\\frac{1}{4} - 4\\frac{1}{6} \\div 2\\frac{1}{12}$. Compare proper BODMAS grouping against the left-to-right trap!"),
    svg, bar,
  );
}

/* ======================================================================== Q46 */
function q46a(root) {
  // Noon=27, changes: +1,+3,+2,0,-1,-2,-3,-3,-5
  const DELTAS = [0, 1, 3, 2, 0, -1, -2, -3, -3, -5];
  const TIMES = ["12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p", "9p"];
  const TEMPS = [];
  let cur = 27;
  for (const d of DELTAS) { cur += d; TEMPS.push(cur); }
  // TEMPS: [27, 28, 31, 33, 33, 32, 30, 27, 24, 19]

  let hr = 5; // 5:00 p.m.
  const svg = scene(W, HH);
  const sld = slider({ label: "Hour (after noon)", min: 0, max: 9, step: 1, value: 5, fmt: (v) => v === 0 ? "12:00 noon" : `${v}:00 p.m.`, play: true })
    .on((v) => { hr = v; draw(); });
  const bar = tools([
    ["5:00 p.m. (32°C)", () => { hr = 5; sld.set(5); }],
    ["8:00 p.m. (24°C)", () => { hr = 8; sld.set(8); }],
    ["High 33°C (3 p.m.)", () => { hr = 3; sld.set(3); }],
    ["Low 19°C (9 p.m.)", () => { hr = 9; sld.set(9); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const gx = 48, gy = 40, gw = 344, gh = 204;
    const X = (i) => gx + (i / 9) * gw;
    const Y = (t) => gy + ((36 - t) / 20) * gh; // 16°C..36°C

    // Grid lines
    for (const tv of [20, 24, 28, 32, 36]) {
      seg(svg, [gx, Y(tv)], [gx + gw, Y(tv)], { stroke: "#e4ddd0", "stroke-width": 1 });
      txt(svg, gx - 18, Y(tv), `${tv}°`, { "font-size": 10.5, fill: "#667085" });
    }
    seg(svg, [gx, gy], [gx, gy + gh], { stroke: C.ink, "stroke-width": 1.6 });
    seg(svg, [gx, gy + gh], [gx + gw, gy + gh], { stroke: C.ink, "stroke-width": 1.6 });

    // Full faded curve + active solid curve up to hr
    let fullPath = "", curPath = "";
    for (let i = 0; i <= 9; i++) {
      const cmd = i === 0 ? "M" : "L";
      fullPath += `${cmd}${X(i).toFixed(1)},${Y(TEMPS[i]).toFixed(1)} `;
      if (i <= hr) curPath += `${cmd}${X(i).toFixed(1)},${Y(TEMPS[i]).toFixed(1)} `;
    }
    S("path", { d: fullPath, fill: "none", stroke: "#cbd5e1", "stroke-width": 2, "stroke-dasharray": "4 3" }, svg);
    S("path", { d: curPath, fill: "none", stroke: C.blue, "stroke-width": 3 }, svg);

    // Points & x-axis time labels
    for (let i = 0; i <= 9; i++) {
      const isHi = i === 3 || i === 4;
      const isLo = i === 9;
      const active = i === hr;
      S("circle", {
        cx: X(i), cy: Y(TEMPS[i]), r: active ? 6.5 : 4,
        fill: active ? C.amber : isHi ? C.red : isLo ? C.ink : C.blue,
        stroke: "#fff", "stroke-width": active ? 2.2 : 1.2,
      }, svg);
      txt(svg, X(i), gy + gh + 14, TIMES[i], { "font-size": 10.5, fill: active ? C.ink : "#5b6474", "font-weight": active ? 700 : 500 });
    }

    // Current temperature callout badge
    const ct = TEMPS[hr];
    const dStr = hr === 0 ? "Start" : `${DELTAS[hr] > 0 ? "+" : ""}${DELTAS[hr]}°C`;
    txt(svg, Math.min(358, Math.max(82, X(hr))), Y(ct) - 16, `${ct}°C (${dStr})`, {
      fill: C.ink, "font-weight": 700, "font-size": 12.5,
      "paint-order": "stroke", stroke: C.paper, "stroke-width": 4,
    });
    txt(svg, 220, 286, "High: 33°C (3–4 p.m.)   |   Low: 19°C (9 p.m.)", {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });

    predict(svg, "Which two temperature readings give the greatest change?", {
      title: "Q46 (a) — Wan Chai Temp",
      accent: C.green,
      lines: [
        { text: `Now: ${hr === 0 ? "12:00 noon" : hr + ":00 p.m."} = ${ct}°C`, bold: true, color: "#9a5d00", size: 13 },
        { text: "(i) Key clock readings:", bold: true, rule: true, size: 12.2 },
        { text: "5:00 p.m. = 27+1+3+2+0−1 = 32°C", color: C.ink, size: 11.4 },
        { text: "8:00 p.m. = 32−2−3−3 = 24°C", color: C.ink, size: 11.8 },
        { text: "(ii) Extremes (noon–9 p.m.):", bold: true, rule: true, size: 12.2 },
        { text: "Highest = 33°C (at 3–4 p.m.)", color: C.red, bold: true, size: 12 },
        { text: "Lowest = 19°C (at 9 p.m.)", color: C.ink, bold: true, size: 12 },
      ],
      badge: { text: "✓ 32°C, 24°C | High 33°, Low 19°", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q46(a), Wan Chai starts at $27^\\circ\\text{C}$ at noon and changes hourly. Scrub the clock (or press ▶) to track cumulative temperature!"),
    svg, bar, sld.el,
  );
  return () => sld.stop();
}

function q46b(root) {
  let step = 0, swapped = false;
  if (!document.getElementById("jm01b-katex-css")) {
    const st = document.createElement("style");
    st.id = "jm01b-katex-css";
    st.textContent = `
.jm01b-stage{display:flex;gap:10px;align-items:stretch;background:${C.paper};border:1px solid #ece4d6;border-radius:12px;padding:8px;margin:6px 0 8px}
.jm01b-stage .g-svg{flex:1 1 420px;min-width:0;border:none;border-radius:8px;margin:0;background:transparent}
.jm01b-card{flex:0 0 242px;display:flex;flex-direction:column;background:#fff;border:1.3px solid #dfd7c8;border-radius:11px;overflow:hidden;font-family:var(--font-ui,system-ui,sans-serif)}
.jm01b-card-hd{padding:8px 12px;font-size:13px;font-weight:700;border-bottom:1px solid #e4ddd0}
.jm01b-card-bd{flex:1;padding:10px 12px;display:flex;flex-direction:column;gap:6px;font-size:12.6px;line-height:1.38;color:#2b2b2b}
.jm01b-line.rule{border-top:1px solid #ebe5d8;padding-top:6px;margin-top:2px}
.jm01b-badge{margin:0 10px 10px;padding:6px 10px;border-radius:8px;border:1.2px solid #9cd9b3;background:${C.greenSoft};color:#126836;text-align:center;font-size:12.2px;font-weight:700}
.jm01b-note{margin:4px 0 2px;padding:6px 12px;background:#fff;border:1px solid #e6dfd1;border-radius:9px;text-align:center;font-size:13.4px;color:#2b2b2b}
@media (max-width:660px){.jm01b-stage{flex-direction:column}.jm01b-card{flex:none;width:100%}}`;
    document.head.append(st);
  }
  const renderTex = (latex) => {
    const sp = document.createElement("span");
    if (window.katex) window.katex.render(latex, sp, { throwOnError: false });
    else sp.textContent = latex;
    return sp;
  };
  const svg = scene(422, HH);
  const card = document.createElement("div"); card.className = "jm01b-card";
  const stage = document.createElement("div"); stage.className = "jm01b-stage";
  stage.append(svg, card);
  const note = document.createElement("div"); note.className = "jm01b-note";

  const modes = modeBar([
    { id: 0, label: "1. Difference" },
    { id: 1, label: "2. Sum" },
    { id: 2, label: "3. Product" },
  ], 0, (m) => { step = m; draw(); });
  const bar = tools([
    ["Swap Difference Order", () => { swapped = !swapped; step = 0; modes.set(0); draw(); }],
    ["Reset to Textbook Order", () => { swapped = false; step = 2; modes.set(2); draw(); }],
  ]);

  function numLine(y, minV, maxV, ticks, a, b, res, colorA, colorRes, labelJump) {
    const gx = 36, gw = 350;
    const X = (v) => gx + ((v - minV) / (maxV - minV)) * gw;
    seg(svg, [gx, y], [gx + gw, y], { stroke: C.ink, "stroke-width": 1.6 });
    for (const tv of ticks) {
      seg(svg, [X(tv.v), y - 5], [X(tv.v), y + 5], { stroke: C.ink, "stroke-width": 1.2 });
      txt(svg, X(tv.v), y + 18, tv.lbl, { fill: "#5b6474", "font-size": 10.6, "font-weight": 600 });
    }
    const midX = (X(a) + X(res)) / 2;
    const arcY = y - 42;
    S("path", { d: `M${X(a)},${y - 6} Q${midX},${arcY} ${X(res)},${y - 6}`, fill: "none", stroke: colorRes, "stroke-width": 2.4 }, svg);
    txt(svg, midX, arcY + 4, labelJump, { fill: colorRes, "font-weight": 700, "font-size": 12 });
    S("circle", { cx: X(a), cy: y, r: 5.5, fill: colorA, stroke: "#fff", "stroke-width": 1.5 }, svg);
    S("circle", { cx: X(res), cy: y, r: 6.5, fill: colorRes, stroke: "#fff", "stroke-width": 1.8 }, svg);
    txt(svg, X(a), y - 16, b, { fill: colorA, "font-weight": 700, "font-size": 11 });
  }

  function draw() {
    clear(svg);
    canvasBg(svg, 422, HH);
    const diffVal = swapped ? -0.75 : 0.75;
    const prodVal = swapped ? 3 / 16 : -3 / 16;

    if (step === 0) {
      txt(svg, 211, 24, swapped ? "Swapped Order: (−1/3) − 5/12 = −3/4" : "Textbook Order: 5/12 − (−1/3) = +3/4", {
        fill: swapped ? C.amber : C.green, "font-weight": 700, "font-size": 13,
      });
      numLine(
        142, -1, 1,
        [{ v: -1, lbl: "−1" }, { v: -0.75, lbl: "−3/4" }, { v: -1 / 3, lbl: "−1/3" }, { v: 0, lbl: "0" }, { v: 5 / 12, lbl: "5/12" }, { v: 0.75, lbl: "+3/4" }, { v: 1, lbl: "1" }],
        swapped ? -1 / 3 : 5 / 12,
        swapped ? "Start" : "Start",
        diffVal, C.blue, swapped ? C.amber : C.green,
        swapped ? "− 5/12" : "+ 4/12 (= +1/3)",
      );
      rect(svg, 36, 212, 350, 68, { rx: 10, fill: swapped ? C.amberSoft : C.greenSoft, stroke: swapped ? C.amber : C.green, "stroke-width": 1.8 });
      txt(svg, 211, 236, swapped ? "Order matters! Subtraction flips the sign." : "Subtracting (−1/3) adds +4/12 to 5/12!", { fill: C.ink, "font-weight": 700, "font-size": 12.6 });
      txt(svg, 211, 260, swapped ? "−4/12 − 5/12 = −9/12 = −3/4" : "5/12 + 4/12 = 9/12 = +3/4", { fill: swapped ? "#9a5d00" : C.green, "font-weight": 700, "font-size": 14.8 });
    } else if (step === 1) {
      txt(svg, 211, 24, "Step 2: Sum of −1/2 and +1/4 on the Number Line", { fill: C.red, "font-weight": 700, "font-size": 13 });
      numLine(
        142, -0.75, 0.25,
        [{ v: -0.75, lbl: "−3/4" }, { v: -0.5, lbl: "−1/2" }, { v: -0.25, lbl: "−1/4" }, { v: 0, lbl: "0" }, { v: 0.25, lbl: "+1/4" }],
        -0.5, "Start", -0.25, C.red, C.blue, "+ 1/4",
      );
      rect(svg, 36, 212, 350, 68, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 1.8 });
      txt(svg, 211, 236, "Convert to quarters: −1/2 = −2/4", { fill: C.ink, "font-weight": 700, "font-size": 12.6 });
      txt(svg, 211, 260, "−2/4 + 1/4 = −1/4", { fill: C.red, "font-weight": 700, "font-size": 15.5 });
    } else {
      txt(svg, 211, 24, "Step 3: Multiply Difference × Sum", { fill: C.green, "font-weight": 700, "font-size": 13 });
      rect(svg, 24, 62, 168, 108, { rx: 10, fill: swapped ? C.amberSoft : C.greenSoft, stroke: swapped ? C.amber : C.green, "stroke-width": 2 });
      txt(svg, 108, 86, "Difference", { fill: swapped ? "#9a5d00" : C.green, "font-weight": 700, "font-size": 12.5 });
      txt(svg, 108, 122, swapped ? "−3/4" : "+3/4", { fill: swapped ? "#9a5d00" : C.green, "font-weight": 700, "font-size": 24 });
      txt(svg, 108, 152, swapped ? "(swapped)" : "(textbook)", { fill: "#5b6474", "font-size": 11 });

      txt(svg, 211, 116, "×", { fill: C.ink, "font-weight": 700, "font-size": 24 });

      rect(svg, 230, 62, 168, 108, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 2 });
      txt(svg, 314, 86, "Sum", { fill: C.red, "font-weight": 700, "font-size": 12.5 });
      txt(svg, 314, 122, "−1/4", { fill: C.red, "font-weight": 700, "font-size": 24 });
      txt(svg, 314, 152, "(−1/2 + 1/4)", { fill: "#5b6474", "font-size": 11 });

      rect(svg, 46, 206, 330, 74, { rx: 12, fill: swapped ? C.amberSoft : C.greenSoft, stroke: swapped ? C.amber : C.green, "stroke-width": 2 });
      txt(svg, 211, 232, swapped ? "(−3/4) × (−1/4)  =  +3/16" : "(+3/4) × (−1/4)  =  −3/16", { fill: swapped ? "#9a5d00" : C.green, "font-weight": 700, "font-size": 17 });
      txt(svg, 211, 260, swapped ? "(−) × (−) = (+) because order was swapped!" : "(+) × (−) = (−) — matches textbook!", { fill: C.ink, "font-weight": 600, "font-size": 12.2 });
    }

    card.innerHTML = "";
    const hd = document.createElement("div");
    hd.className = "jm01b-card-hd";
    hd.style.background = "#e7f6ec"; hd.style.color = C.green;
    hd.textContent = "Q46 (b) — Word to Math";
    const bd = document.createElement("div");
    bd.className = "jm01b-card-bd";
    const addLine = (label, latex, col = C.ink, rule = false) => {
      const d = document.createElement("div");
      d.className = `jm01b-line${rule ? " rule" : ""}`;
      d.style.color = col;
      if (label) {
        const sp = document.createElement("span");
        sp.style.fontWeight = "700";
        sp.textContent = label;
        d.append(sp);
      }
      if (latex) d.append(renderTex(latex));
      bd.append(d);
    };
    addLine("1. Difference:", "", C.green);
    addLine("", swapped ? "-\\frac{1}{3} - \\frac{5}{12} = -\\frac{9}{12} = -\\frac{3}{4}" : "\\frac{5}{12} - \\left(-\\frac{1}{3}\\right) = \\frac{9}{12} = \\frac{3}{4}", swapped ? "#9a5d00" : C.ink);
    addLine("2. Sum:", "", C.red, true);
    addLine("", "-\\frac{1}{2} + \\frac{1}{4} = -\\frac{2}{4} + \\frac{1}{4} = -\\frac{1}{4}", C.ink);
    addLine("3. Product:", "", C.green, true);
    addLine("", swapped ? "\\left(-\\frac{3}{4}\\right)\\!\\left(-\\frac{1}{4}\\right) = +\\frac{3}{16}" : "\\left(\\frac{3}{4}\\right)\\!\\left(-\\frac{1}{4}\\right) = -\\frac{3}{16}", swapped ? "#9a5d00" : C.green);
    const badge = document.createElement("div");
    badge.className = "jm01b-badge";
    badge.append(document.createTextNode("✓ "), renderTex(swapped ? "\\text{Swapped: } +\\frac{3}{16}" : "\\text{Textbook: } -\\frac{3}{16}"));
    card.append(hd, bd, badge);

    note.innerHTML = "";
    note.append(renderTex(swapped
      ? "\\left(-\\frac{1}{3} - \\frac{5}{12}\\right) \\times \\left(-\\frac{1}{2} + \\frac{1}{4}\\right) = \\left(-\\frac{3}{4}\\right)\\left(-\\frac{1}{4}\\right) = \\frac{3}{16}"
      : "\\left[\\frac{5}{12} - \\left(-\\frac{1}{3}\\right)\\right] \\times \\left(-\\frac{1}{2} + \\frac{1}{4}\\right) = \\left(\\frac{3}{4}\\right)\\left(-\\frac{1}{4}\\right) = -\\frac{3}{16}"));
    void prodVal;
  }

  draw();
  root.append(
    question("In Q46(b), step through the Difference, Sum, and Product — and try swapping the subtraction order to see why order changes the sign!"),
    stage, note, modes.el, bar,
  );
}

function q46(root) {
  return tabbed(root, ["(a) Wan Chai Temp Graph", "(b) Difference × Sum"], [q46a, q46b]);
}

/* ======================================================================== Q49 (BLUE DIAMOND CHALLENGE) */
function q49a(root) {
  let stage = 0;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Cancel 10s" },
    { id: 1, label: "2. Left division" },
    { id: 2, label: "3. Right division" },
    { id: 3, label: "4. Double − ⇒ +" },
  ], stage, (m) => { stage = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 24, "Challenge Q49(a): Split into Left Term − Right Term", { fill: C.ink, "font-weight": 700, "font-size": 12.6 });

    // Left term card
    rect(svg, 20, 48, 184, 152, { rx: 10, fill: C.blueSoft, stroke: stage <= 1 ? C.blue : "#b8cbe8", "stroke-width": stage <= 1 ? 2.2 : 1.4 });
    txt(svg, 112, 68, "Left Term", { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, 112, 92, "[10 1/7 − 10 4/21] ÷ (−5/28)", { fill: C.line, "font-size": 11.2, "font-weight": 600 });
    txt(svg, 112, 118, "= [10 3/21 − 10 4/21] ÷ (−5/28)", { fill: C.ink, "font-size": 10.6, "font-weight": 600 });
    txt(svg, 112, 144, "= (−1/21) × (−28/5)", { fill: stage >= 1 ? C.green : "#7a869a", "font-weight": 700, "font-size": 12.5 });
    txt(svg, 112, 174, stage >= 1 ? "= +4/15" : "(cancel 28 & 21 by 7)", { fill: stage >= 1 ? C.green : "#5b6474", "font-weight": 700, "font-size": stage >= 1 ? 16 : 11 });

    txt(svg, 212, 124, "−", { fill: C.red, "font-weight": 700, "font-size": 24 });

    // Right term card
    rect(svg, 222, 48, 180, 152, { rx: 10, fill: C.pinkSoft, stroke: stage === 2 ? C.pink : "#e5b8cc", "stroke-width": stage === 2 ? 2.2 : 1.4 });
    txt(svg, 312, 68, "Right Term", { fill: C.pink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, 312, 96, "2 ÷ (−4 2/7)", { fill: C.line, "font-size": 13, "font-weight": 700 });
    txt(svg, 312, 124, "= 2 ÷ (−30/7)", { fill: C.ink, "font-size": 12.5 });
    txt(svg, 312, 150, "= 2 × (−7/30)", { fill: stage >= 2 ? C.pink : "#7a869a", "font-weight": 700, "font-size": 12.5 });
    txt(svg, 312, 176, stage >= 2 ? "= −7/15" : "(simplify 2/30)", { fill: stage >= 2 ? C.pink : "#5b6474", "font-weight": 700, "font-size": stage >= 2 ? 16 : 11 });

    // Final merge banner
    rect(svg, 34, 218, 356, 70, { rx: 12, fill: stage === 3 ? C.greenSoft : "#ffffff", stroke: stage === 3 ? C.green : "#dfd7c8", "stroke-width": stage === 3 ? 2.2 : 1.4 });
    txt(svg, 212, 242, stage === 3 ? "4/15 − (−7/15)  =  4/15 + 7/15  =  11/15" : "Click step 4 to combine Left − Right!", {
      fill: stage === 3 ? C.green : "#5b6474", "font-weight": 700, "font-size": stage === 3 ? 14.5 : 12.5,
    });
    if (stage === 3) {
      txt(svg, 212, 268, "Both terms share denominator 15 — clean addition!", { fill: "#126836", "font-size": 12, "font-weight": 600 });
    }

    predict(svg, "Which bracket gives a negative result?", {
      title: "Q49 (a) — Challenge",
      accent: stage === 3 ? C.green : C.ink,
      lines: [
        { text: "1. 10 3/21 − 10 4/21 = −1/21", color: C.ink, size: 11.8 },
        { text: "2. (−1/21) ÷ (−5/28) = +4/15", color: C.green, bold: stage >= 1, size: 11.8 },
        { text: "3. 2 ÷ (−30/7) = −7/15", color: C.pink, bold: stage >= 2, rule: true, size: 12 },
        { text: "4. Subtract:", bold: true, rule: true },
        { text: "4/15 − (−7/15) = 4/15 + 7/15", color: C.ink, size: 11.8 },
        { text: "= 11/15", color: C.green, bold: true, size: 16 },
      ],
      badge: { text: "✓ Textbook (a): 11/15", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q49(a) (Challenge), evaluate $\\left[10\\frac{1}{7} + \\left(-10\\frac{4}{21}\\right)\\right] \\div \\left(0 - \\frac{5}{28}\\right) - \\left[2 \\div \\left(-4\\frac{2}{7}\\right)\\right]$. Step through the two branches!"),
    svg, modes.el,
  );
}

function q49b(root) {
  let stage = 0;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: 0, label: "1. Left [ ] = −1" },
    { id: 1, label: "2. Divide in right [ ]" },
    { id: 2, label: "3. Subtract /35" },
    { id: 3, label: "4. Flip sign ×(−1)" },
  ], stage, (m) => { stage = m; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 212, 24, "Challenge Q49(b): Left Multiplier × Right Bracket", { fill: C.ink, "font-weight": 700, "font-size": 12.6 });

    // Left multiplier box
    rect(svg, 22, 56, 128, 134, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": stage === 0 ? 2.4 : 1.5 });
    txt(svg, 86, 78, "Left Bracket", { fill: C.red, "font-weight": 700, "font-size": 12.2 });
    txt(svg, 86, 108, "(−2) − (−1)", { fill: C.ink, "font-weight": 700, "font-size": 13.5 });
    txt(svg, 86, 134, "= −2 + 1", { fill: "#5b6474", "font-size": 13 });
    txt(svg, 86, 164, "= −1", { fill: C.red, "font-weight": 700, "font-size": 18 });

    txt(svg, 166, 123, "×", { fill: C.ink, "font-weight": 700, "font-size": 22 });

    // Right bracket box
    rect(svg, 182, 56, 220, 134, { rx: 10, fill: C.blueSoft, stroke: stage >= 1 && stage <= 2 ? C.blue : "#b8cbe8", "stroke-width": stage >= 1 && stage <= 2 ? 2.2 : 1.5 });
    txt(svg, 292, 76, "Right Bracket", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    txt(svg, 292, 102, "(−5/14) ÷ (−25/6) − 6/7", { fill: C.line, "font-size": 11.8, "font-weight": 600 });
    txt(svg, 292, 128, stage >= 1 ? "= +(5/14 × 6/25) − 6/7 = 3/35 − 6/7" : "(flip ÷(−25/6) → ×(−6/25))", {
      fill: stage >= 1 ? C.ink : "#667085", "font-size": 11.2, "font-weight": 700,
    });
    txt(svg, 292, 160, stage >= 2 ? "= 3/35 − 30/35 = −27/35" : "(common denom 35)", {
      fill: stage >= 2 ? C.red : "#667085", "font-weight": 700, "font-size": stage >= 2 ? 13.5 : 11.2,
    });

    // Final banner
    rect(svg, 34, 214, 356, 72, { rx: 12, fill: stage === 3 ? C.greenSoft : "#ffffff", stroke: stage === 3 ? C.green : "#dfd7c8", "stroke-width": stage === 3 ? 2.2 : 1.4 });
    txt(svg, 212, 238, stage === 3 ? "(−1) × (−27/35)  =  +27/35" : "Click step 4 to multiply (−1) × (−27/35)!", {
      fill: stage === 3 ? C.green : "#5b6474", "font-weight": 700, "font-size": stage === 3 ? 16 : 12.5,
    });
    if (stage === 3) {
      txt(svg, 212, 266, "Multiplying by −1 flips the negative fraction positive!", { fill: "#126836", "font-size": 12, "font-weight": 600 });
    }

    predict(svg, "What is the sign of the product inside the square brackets?", {
      title: "Q49 (b) — Challenge",
      accent: stage === 3 ? C.green : C.ink,
      lines: [
        { text: "1. (−2) − (−1) = −1", color: C.red, bold: true },
        { text: "2. (−5/14) ÷ (−25/6):", bold: stage >= 1, rule: true, size: 12 },
        { text: "= +(5/14 × 6/25) = 3/35", color: C.ink, size: 12 },
        { text: "3. 3/35 − 6/7 = 3/35 − 30/35", color: C.ink, size: 11.6, gap: 2 },
        { text: "= −27/35", color: C.red, bold: stage >= 2 },
        { text: "4. (−1) × (−27/35) = 27/35", color: C.green, bold: true, rule: true, size: 13.2 },
      ],
      badge: { text: "✓ Textbook (b): 27/35", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q49(b) (Challenge), evaluate $[(-2) - (-1)] \\times \\left[\\left(-\\frac{5}{14}\\right) \\div \\left(-4\\frac{1}{6}\\right) + \\left(-\\frac{6}{7}\\right)\\right]$. Follow each bracket step!"),
    svg, modes.el,
  );
}

function q49(root) {
  return tabbed(root, ["(a) 11/15", "(b) 27/35"], [q49a, q49b]);
}

/* ================================================================ registry */
// Only genuinely interactive manipulatives (sign flipper, dartboard, 5x5 grid slider, playable temp graph).
// Step-by-step algebraic pipelines (q11, q17, q23, q25, q30, q38, q44, q49) are rendered as white-background Manim guides.
const WIDGETS = {
  q9, q28, q29, q46,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root, part) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  if (part && id === "q46") {
    const idx = { a: 0, b: 1 }[part];
    if (idx != null) return tabbed(root, ["(a) Wan Chai Temp Graph", "(b) Difference × Sum"], [q46a, q46b], idx);
  }
  return fn(root);
}
