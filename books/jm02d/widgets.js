/**
 * Interactive tools for S1 JM02 (D) Algebraic Equations — Applications — v3 Visual Studio Edition.
 * Every single question uses a bespoke SVG diagram (number-line mean shift, leveling tape blocks,
 * unrolled perimeter wire, 6-square chocolate bar model, animated highway & 3-lane race track,
 * 6-block age ratio diagram, wooden matchsticks, semicircular spring coin scale).
 * Diamonds (10): q6, q7, q9, q11, q12, q16, q17, q19, q23, q24.
 */

import { S, T, H, tex, scene, clear, slider, fmt } from "../../engine/widgets/kit.js";
import { shell, banner, stat, segBar } from "../../engine/widgets/studio.js";

const SW = 660;
const mkSlider = (label, min, max, value, step = 1, unit = "") =>
  slider({ label, min, max, step, value, fmt: (v) => `${v}${unit}`, play: false });

function addArrowDef(svg, id, color) {
  let defs = svg.querySelector("defs");
  if (!defs) defs = S("defs", {}, svg);
  const m = S("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" }, defs);
  S("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: color }, m);
}

/* ── Q6: SVG Number-Line + Mean-Center Shift (x + (x+1) + (x+2) = −99 → x = −34) ── */
function q6() {
  const { root, stage } = shell("📍 Mean-Shift Line", "lab", [
    "Slide smallest integer ", tex("x"), " until sum = ", tex("-99"),
    ". Toggle ", H("b", {}, ["Shift +1 to Center"]), " to prove all 3 balance at ", tex("-33"), "!",
  ]);
  const svg = scene(SW, 212); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Smallest x", -38, -28, -31, 1, "");
  let shifted = false;
  const shBtn = H("button", { class: "x2-btn amb sm", type: "button" }, ["⇄ Shift +1 to Center"]);
  shBtn.onclick = () => { shifted = !shifted; shBtn.classList.toggle("on", shifted); render(); };
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, shBtn]), bannerSlot);

  function render() {
    clear(svg);
    addArrowDef(svg, "q6-arr", "#d97706");
    const x = xSl.get(), vals = [x, x + 1, x + 2], sum = 3 * x + 3, ok = sum === -99;
    const minN = -40, maxN = -25;
    const X = (v) => 56 + ((v - minN) / (maxN - minN)) * (SW - 112);

    // Top sum status
    T(svg, SW / 2, 26, ok
      ? `SUM = −34 + (−33) + (−32) = −99  (3 × middle −33 = −99!)`
      : `Sum = ${x} + (${x + 1}) + (${x + 2}) = ${sum}   (target: −99, off by ${sum + 99})`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Bar heights representing shifted vs unshifted magnitudes relative to x-1
    const baseLine = 148;
    const disp = shifted ? [x + 1, x + 1, x + 1] : vals;
    const lbls = shifted ? ["mean (x+1)", "mean (x+1)", "mean (x+1)"] : ["x", "x + 1", "x + 2"];
    vals.forEach((v, i) => {
      const bx = 136 + i * 144;
      const units = disp[i] - (x - 1); // 1, 2, 3 or 2, 2, 2
      const bh = 32 + units * 20;
      S("rect", {
        x: bx, y: baseLine - bh, width: 100, height: bh, rx: 10,
        fill: ok ? "#d1fae5" : shifted ? "#fef3c7" : "#dbeafe",
        stroke: ok ? "#059669" : shifted ? "#d97706" : "#2563eb", "stroke-width": 2.4,
      }, svg);
      T(svg, bx + 50, baseLine - bh + 22, String(disp[i]), {
        "text-anchor": "middle", "font-size": 21, "font-weight": 800,
        fill: ok ? "#065f46" : shifted ? "#92400e" : "#1d4ed8",
      });
      T(svg, bx + 50, baseLine - 10, lbls[i], {
        "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#475569",
      });
    });

    // Curved shift arrow from right bar to left bar
    if (shifted) {
      S("path", { d: "M 474 58 Q 330 30 186 64", fill: "none", stroke: "#d97706", "stroke-width": 2.8, "stroke-dasharray": "5,3", "marker-end": "url(#q6-arr)" }, svg);
      S("rect", { x: 282, y: 36, width: 96, height: 20, rx: 10, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 1.4 }, svg);
      T(svg, 330, 50, "Move 1 unit ←", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#92400e" });
    }

    // Real horizontal number line below
    const ny = 182;
    S("line", { x1: 42, y1: ny, x2: SW - 42, y2: ny, stroke: "#475569", "stroke-width": 2.6 }, svg);
    for (let t = minN; t <= maxN; t += 1) {
      const tx = X(t);
      const major = t % 5 === 0 || t === -33;
      S("line", { x1: tx, y1: ny - (major ? 7 : 4), x2: tx, y2: ny + (major ? 7 : 4), stroke: t === -33 ? "#059669" : "#64748b", "stroke-width": t === -33 ? 2.4 : 1.4 }, svg);
      if (major) T(svg, tx, ny + 21, String(t), { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: t === -33 ? "#047857" : "#64748b" });
    }
    // Plot dots on number line
    vals.forEach((v, i) => {
      S("circle", { cx: X(v), cy: ny, r: 7, fill: ok ? "#059669" : "#2563eb", stroke: "#fff", "stroke-width": 2 }, svg);
      if (i === 1) T(svg, X(v), ny - 12, `mid=${v}`, { "text-anchor": "middle", "font-size": 10, "font-weight": 800, fill: ok ? "#047857" : "#1d4ed8" });
    });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Exact match! Middle integer = −99 ÷ 3 = −33, so smallest = −34!", [
          tex("x + (x+1) + (x+2) = -99 \\implies 3x = -102 \\implies x = -34"),
        ], "x = -34")
      : banner("wait", "Slide x left/right until the 3 dots sum to −99 (try 'Shift +1 to Center'!).", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q7: SVG 3-Bar Tape Diagram + "+6 Leveling Blocks" (sum = 84 → largest x = 30) ── */
function q7() {
  const { root, stage } = shell("🧱 Tape Leveling", "lab", [
    "Slide largest even ", tex("x"), " until sum = ", tex("84"),
    ". Toggle ", H("b", {}, ["Fill +6 Gaps"]), " to turn all 3 bars into equal ", tex("x"), " bars!",
  ]);
  const svg = scene(SW, 212); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Largest x", 22, 36, 26, 2, "");
  let fill = false;
  const fBtn = H("button", { class: "x2-btn amb sm", type: "button" }, ["+ Fill Gaps (+4 & +2 = +6)"]);
  fBtn.onclick = () => { fill = !fill; fBtn.classList.toggle("on", fill); render(); };
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, fBtn]), bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), arr = [x - 4, x - 2, x], sum = 3 * x - 6, ok = sum === 84;
    const ox = 110, maxW = 460, sc = maxW / 38;

    T(svg, SW / 2, 26, fill
      ? `Leveled total = ${sum} + 6 = ${sum + 6}  (= 3 equal bars of ${x})`
      : `Current sum = (${x - 4}) + (${x - 2}) + ${x} = ${sum}   (target: 84)`, {
      "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    const rows = [
      { lbl: "x − 4", v: x - 4, gap: 4, y: 50 },
      { lbl: "x − 2", v: x - 2, gap: 2, y: 102 },
      { lbl: "x (max)", v: x, gap: 0, y: 154 },
    ];
    rows.forEach((r) => {
      T(svg, ox - 14, r.y + 24, r.lbl, { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#334155" });
      const bw = Math.max(40, r.v * sc);
      S("rect", { x: ox, y: r.y, width: bw, height: 36, rx: 8, fill: ok ? "#d1fae5" : "#dbeafe", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 2.2 }, svg);
      T(svg, ox + bw / 2, r.y + 24, String(r.v), { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: ok ? "#065f46" : "#1d4ed8" });

      if (r.gap > 0) {
        const gw = r.gap * sc;
        S("rect", {
          x: ox + bw + 2, y: r.y, width: gw, height: 36, rx: 7,
          fill: fill ? "#fef3c7" : "#fff", stroke: "#d97706", "stroke-width": 2,
          "stroke-dasharray": fill ? "" : "5,3",
        }, svg);
        T(svg, ox + bw + 2 + gw / 2, r.y + 23, `+${r.gap}`, {
          "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: fill ? "#92400e" : "#d97706",
        });
      }
    });

    // Vertical guide line at largest x
    const gx = ox + x * sc + 2;
    S("line", { x1: gx, y1: 42, x2: gx, y2: 196, stroke: ok ? "#059669" : "#94a3b8", "stroke-width": 2, "stroke-dasharray": "4,3" }, svg);
    T(svg, gx + 8, 124, `x=${x}`, { "font-size": 12, "font-weight": 800, fill: ok ? "#047857" : "#64748b" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "3x = 84 + 6 = 90 → Largest even integer is 30!", [
          tex("(x-4)+(x-2)+x = 84 \\implies 3x = 90 \\implies x = 30"),
        ], "\\text{Largest} = 30")
      : banner("wait", "Slide x until the 3 blue bars add to 84 (26 + 28 + 30 = 84)!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q9: Scaled Rectangle + Unrolled Perimeter Wire Track (P = 32 → x = 5, A = 15) ── */
function q9() {
  const { root, stage } = shell("📐 Unroll Perimeter", "cut", [
    "Slide ", tex("x"), " to resize the rectangle and watch its ", H("b", {}, ["unrolled 4-side wire"]),
    " hit the ", tex("32\\text{ cm}"), " red target!",
  ]);
  const svg = scene(SW, 236); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Parameter x", 4.5, 8, 6.5, 0.5, "");
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), w = x - 4, l = 3 * x, P = 2 * (w + l), A = w * l, ok = Math.abs(P - 32) < 0.01;

    // Top: scaled rectangle with unit ticks along bottom edge
    const sc = Math.min(360 / l, 74 / Math.max(w, 1));
    const rw = l * sc, rh = Math.max(24, w * sc), ox = (SW - rw) / 2, oy = 72 - rh / 2;
    S("rect", { x: ox, y: oy, width: rw, height: rh, rx: 5, fill: ok ? "#d1fae5" : "#dbeafe", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 2.8 }, svg);
    T(svg, ox - 10, oy + rh / 2 + 5, `x−4 = ${fmt(w, 1)}`, { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: "#be123c" });
    T(svg, ox + rw / 2, oy - 8, `3x = ${fmt(l, 1)} cm`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox + rw / 2, oy + rh / 2 + 6, `Area = ${fmt(A, 1)} cm²`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#065f46" : "#1e40af" });

    // Bottom: UNROLLED 4-segment perimeter wire track vs 32 cm red marker!
    const wx0 = 56, maxCm = 60, wpx = SW - 112;
    const cmToX = (c) => wx0 + (c / maxCm) * wpx;
    T(svg, wx0, 152, "UNROLLED PERIMETER WIRE:  (x−4) + 3x + (x−4) + 3x = 8x − 8", { "font-size": 11.5, "font-weight": 800, fill: "#475569" });
    S("rect", { x: wx0, y: 162, width: wpx, height: 32, rx: 8, fill: "#f1f5f9", stroke: "#cbd5e1", "stroke-width": 1.4 }, svg);

    const segs = [
      { v: w, col: "#e11d48", lbl: fmt(w, 1) },
      { v: l, col: "#2563eb", lbl: fmt(l, 1) },
      { v: w, col: "#e11d48", lbl: fmt(w, 1) },
      { v: l, col: "#2563eb", lbl: fmt(l, 1) },
    ];
    let cur = 0;
    segs.forEach((sg) => {
      const sx = cmToX(cur), sw2 = Math.max(4, (sg.v / maxCm) * wpx);
      S("rect", { x: sx, y: 162, width: sw2, height: 32, rx: 4, fill: ok ? "#10b981" : sg.col, stroke: "#fff", "stroke-width": 1.5 }, svg);
      if (sw2 > 22) T(svg, sx + sw2 / 2, 183, sg.lbl, { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#fff" });
      cur += sg.v;
    });

    // Red 32 cm target line
    const tx = cmToX(32);
    S("line", { x1: tx, y1: 152, x2: tx, y2: 206, stroke: ok ? "#059669" : "#e11d48", "stroke-width": 3, "stroke-dasharray": "4,3" }, svg);
    T(svg, tx, 222, "Target: 32 cm", { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: ok ? "#047857" : "#be123c" });
    T(svg, wx0 + wpx, 152, `Now: ${fmt(P, 1)} cm`, { "text-anchor": "end", "font-size": 12, "font-weight": 800, fill: ok ? "#047857" : "#334155" });

    statsSlot.replaceChildren(
      stat("Width (x−4)", `${fmt(w, 1)} cm`, ok ? "em" : "coral"),
      stat("Length (3x)", `${fmt(l, 1)} cm`, ok ? "em" : "blue"),
      stat("Area", `${fmt(A, 1)} cm²`, ok ? "em" : ""),
    );
    bannerSlot.replaceChildren(ok
      ? banner("done", "Wire hits exactly 32 cm at x = 5! Area = 1 × 15:", [
          tex("2[(x-4)+3x] = 32 \\implies x = 5 \\implies A = 1\\times 15 = 15"),
        ], "15\\text{ cm}^2")
      : banner("wait", "Slide x until the unrolled wire lands right on the 32 cm target line!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q11: Wire Re-Bender + Unfolded Comparison Bar (△ABC ↔ ▭DEFG, x = 4, A = 20) ── */
function q11() {
  const { root, stage } = shell("➰ Wire Reshape", "match", [
    "Slide width ", tex("x"), " until triangle ", tex("\\triangle ABC"), " & rectangle ", tex("DEFG"),
    " unfold to the ", H("b", {}, ["exact same wire length"]), "!",
  ]);
  const svg = scene(SW, 248); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Width x (cm)", 1, 8, 2, 1, " cm");
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), pTri = 3 * (x + 2), pRec = 2 * (x + x + 1), ok = pTri === pRec;

    // Top side-by-side shapes
    const ts = 38 + (x + 2) * 8;
    S("polygon", { points: `190,${134 - ts * 0.78} ${190 - ts / 2},134 ${190 + ts / 2},134`, fill: ok ? "#d1fae5" : "#dbeafe", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 2.8 }, svg);
    T(svg, 190, 152, `△ABC: 3 × (${x + 2}) = ${pTri} cm`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: ok ? "#047857" : "#1d4ed8" });
    T(svg, SW / 2, 102, ok ? "=" : "≠", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: ok ? "#059669" : "#e11d48" });
    const rw = 42 + (x + 1) * 10, rh = 28 + x * 9;
    S("rect", { x: 470 - rw / 2, y: 134 - rh, width: rw, height: rh, rx: 4, fill: ok ? "#d1fae5" : "#fef3c7", stroke: ok ? "#059669" : "#d97706", "stroke-width": 2.8 }, svg);
    T(svg, 470, 152, `DEFG: 2(${x} + ${x + 1}) = ${pRec} cm`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });
    T(svg, SW / 2, 22, ok ? "EXACT SAME WIRE LENGTH = 18 cm!  (x = 4 cm)" : `Wire difference: ${Math.abs(pTri - pRec)} cm`, { "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: ok ? "#047857" : "#be123c" });

    // Bottom unfolded segmented wire bars!
    const wx0 = 110, maxLen = 36, sc = (SW - 160) / maxLen;
    T(svg, wx0 - 10, 192, "△ Wire", { "text-anchor": "end", "font-size": 11.5, "font-weight": 800, fill: "#1d4ed8" });
    for (let i = 0; i < 3; i++) {
      const segW = (x + 2) * sc;
      S("rect", { x: wx0 + i * segW, y: 174, width: segW - 2, height: 24, rx: 5, fill: ok ? "#10b981" : "#3b82f6" }, svg);
      T(svg, wx0 + i * segW + segW / 2 - 1, 190, String(x + 2), { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    }
    T(svg, wx0 - 10, 228, "▭ Wire", { "text-anchor": "end", "font-size": 11.5, "font-weight": 800, fill: "#b45309" });
    let cx = wx0;
    [x, x + 1, x, x + 1].forEach((len) => {
      const segW = len * sc;
      S("rect", { x: cx, y: 210, width: segW - 2, height: 24, rx: 5, fill: ok ? "#059669" : "#f59e0b" }, svg);
      if (segW > 18) T(svg, cx + segW / 2 - 1, 226, String(len), { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#fff" });
      cx += segW;
    });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Both unfolded wires lock at 18 cm! Area of DEFG = 4 × 5:", [
          tex("3(x+2) = 2(2x+1) \\implies x = 4 \\implies A = 20\\text{ cm}^2"),
        ], "20\\text{ cm}^2")
      : banner("wait", "Slide x until the unfolded blue and amber wire bars match end-to-end!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q12: SVG 6-Square Chocolate Bar Model (A = 5n/6, B = n, C = n−4, C − A = 12 → n = 96) ── */
function q12() {
  const { root, stage } = shell("🍫 Chocolate Model", "lab", [
    "Box B has ", H("b", {}, ["6 equal squares"]),
    ". Slide ", tex("n"), " until ", tex("C - A = (1\\text{ square}) - 4 = 12"), "!",
  ]);
  const svg = scene(SW, 228); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const nSl = mkSlider("Box B (n)", 24, 120, 60, 6, "");
  const bannerSlot = H("div");
  stage.append(canvas, nSl.el, bannerSlot);

  function render() {
    clear(svg);
    const n = nSl.get(), sq = n / 6, a = 5 * sq, c = n - 4, diff = c - a, ok = diff === 12;
    const ox = 118, bw = 64, bh = 38;

    T(svg, SW / 2, 24, ok
      ? "1 square = 16 chocolates  ⇒  C − A = 16 − 4 = 12  ✓"
      : `1 square = n ÷ 6 = ${sq}   |   C − A = ${sq} − 4 = ${diff}  (target: 12)`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Box B (6 full squares)
    T(svg, ox - 12, 68, "Box B (n)", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: "#334155" });
    for (let i = 0; i < 6; i++) {
      S("rect", { x: ox + i * bw, y: 44, width: bw - 4, height: bh, rx: 6, fill: "#78350f", stroke: "#451a03", "stroke-width": 1.6 }, svg);
      T(svg, ox + i * bw + (bw - 4) / 2, 68, String(sq), { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#fef3c7" });
    }
    T(svg, ox + 6 * bw + 8, 68, `= ${n}`, { "font-size": 13.5, "font-weight": 800, fill: "#334155" });

    // Box A (5 of 6 squares)
    T(svg, ox - 12, 122, "Box A (5 of 6)", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
    for (let i = 0; i < 5; i++) {
      S("rect", { x: ox + i * bw, y: 98, width: bw - 4, height: bh, rx: 6, fill: "#2563eb", stroke: "#1e3a8a", "stroke-width": 1.6 }, svg);
      T(svg, ox + i * bw + (bw - 4) / 2, 122, String(sq), { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#fff" });
    }
    T(svg, ox + 5 * bw + 8, 122, `= ${a}`, { "font-size": 13.5, "font-weight": 800, fill: "#1d4ed8" });

    // Box C (6 squares with −4 red bite off the 6th square!)
    T(svg, ox - 12, 176, "Box C (n−4)", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });
    for (let i = 0; i < 5; i++) {
      S("rect", { x: ox + i * bw, y: 152, width: bw - 4, height: bh, rx: 6, fill: ok ? "#10b981" : "#f59e0b", stroke: ok ? "#047857" : "#b45309", "stroke-width": 1.6 }, svg);
      T(svg, ox + i * bw + (bw - 4) / 2, 176, String(sq), { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#fff" });
    }
    // 6th square split into surviving (sq−4) and bitten (−4)
    const biteW = Math.min(bw - 14, Math.max(18, (4 / Math.max(sq, 4)) * (bw - 4)));
    const keepW = (bw - 4) - biteW;
    S("rect", { x: ox + 5 * bw, y: 152, width: keepW, height: bh, rx: 5, fill: ok ? "#059669" : "#d97706", stroke: ok ? "#047857" : "#92400e", "stroke-width": 1.8 }, svg);
    T(svg, ox + 5 * bw + keepW / 2, 176, String(sq - 4), { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#fff" });
    S("rect", { x: ox + 5 * bw + keepW + 1, y: 152, width: biteW, height: bh, rx: 4, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 1.8, "stroke-dasharray": "3,2" }, svg);
    T(svg, ox + 5 * bw + keepW + 1 + biteW / 2, 175, "−4", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#be123c" });
    T(svg, ox + 6 * bw + 8, 176, `= ${c}`, { "font-size": 13.5, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });

    // Bracket highlighting C - A = 6th partial square!
    const brX = ox + 5 * bw;
    S("path", { d: `M ${brX} 196 L ${brX} 204 L ${brX + keepW} 204 L ${brX + keepW} 196`, fill: "none", stroke: ok ? "#059669" : "#be123c", "stroke-width": 2.2 }, svg);
    T(svg, brX + keepW / 2, 219, `C − A = ${diff}`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: ok ? "#047857" : "#be123c" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "1 square = 16 chocolates → 6 squares = 96 chocolates!", [
          tex("(n - 4) - \\dfrac{5}{6}n = 12 \\implies \\dfrac{1}{6}n = 16 \\implies n = 96"),
        ], "n = 96")
      : banner("wait", "Notice C − A is literally the leftover part of the 6th square! Slide until C − A = 12.", null, null));
  }
  nSl.on(render); render();
  return root;
}

/* ── Q16: Animated Two-Car Highway Meet-Up (Peter & Carol, 268 km → x = 72 km/h) ── */
function q16() {
  const { root, stage } = shell("🚗 Car Meet-Up", "match", [
    "Find Carol's speed ", tex("x"), " (leaves 30 min late!) so both meet at ",
    H("b", {}, ["2:00 p.m."]), " (268 km apart)!",
  ]);
  const svg = scene(SW, 232); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Carol speed x", 50, 90, 64, 2, " km/h");
  const tSl = slider({ label: "Clock", min: 0, max: 2, step: 0.25, value: 2, fmt: (v) => `${12 + Math.floor(v)}:${String(Math.round((v % 1) * 60)).padStart(2, "0")}`, play: true });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, tSl.el]), bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), t = tSl.get(), dP = (x + 8) * t, dC = x * Math.max(0, t - 0.5), gap = 268 - (dP + dC);
    const ok = Math.abs(x - 72) < 0.01 && Math.abs(t - 2) < 0.01;
    const ox = 56, bw = SW - 112, ry = 108;

    T(svg, SW / 2, 24, ok ? "EXACT MEET AT 2:00 P.M.!  160 + 108 = 268 km ✓" : `Total covered: ${fmt(dP + dC, 1)} / 268 km   (gap: ${fmt(gap, 1)} km)`, {
      "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Road & lane markings
    S("rect", { x: ox, y: ry - 14, width: bw, height: 28, rx: 14, fill: "#e2e8f0" }, svg);
    S("line", { x1: ox + 10, y1: ry, x2: ox + bw - 10, y2: ry, stroke: "#fff", "stroke-width": 2, "stroke-dasharray": "8,8" }, svg);
    S("rect", { x: ox, y: ry - 14, width: Math.min(bw, (dP / 268) * bw), height: 28, rx: 14, fill: "#3b82f6", opacity: 0.55 }, svg);
    S("rect", { x: ox + bw - Math.min(bw, (dC / 268) * bw), y: ry - 14, width: Math.min(bw, (dC / 268) * bw), height: 28, rx: 14, fill: "#f43f5e", opacity: 0.55 }, svg);

    const px = ox + Math.min(bw, (dP / 268) * bw), cx = ox + bw - Math.min(bw, (dC / 268) * bw);
    S("circle", { cx: px, cy: ry, r: 9, fill: "#1d4ed8", stroke: "#fff", "stroke-width": 2.4 }, svg);
    S("circle", { cx: cx, cy: ry, r: 9, fill: "#e11d48", stroke: "#fff", "stroke-width": 2.4 }, svg);
    T(svg, Math.max(126, Math.min(SW - 126, px)), ry - 22, `Peter (${x + 8} km/h): ${fmt(dP, 0)} km`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, Math.max(110, Math.min(SW - 110, cx)), ry + 34, t < 0.5 ? "Carol waits until 12:30!" : `Carol (${x} km/h): ${fmt(dC, 0)} km`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#be123c" });
    T(svg, ox, ry + 54, "Town A (12:00)", { "text-anchor": "start", "font-size": 11, "font-weight": 800, fill: "#475569" });
    T(svg, ox + bw, ry + 54, "Town B (12:30)", { "text-anchor": "end", "font-size": 11, "font-weight": 800, fill: "#475569" });

    // Live distance equation strip inside SVG
    S("rect", { x: 40, y: 178, width: SW - 80, height: 34, rx: 10, fill: ok ? "#d1fae5" : "#f8fafc", stroke: ok ? "#059669" : "#cbd5e1", "stroke-width": 1.6 }, svg);
    T(svg, SW / 2, 200, `Peter: ${fmt(t, 2)}(${x + 8})  +  Carol: ${fmt(Math.max(0, t - 0.5), 2)}(${x})  =  ${fmt(dP + dC, 1)} km`, {
      "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: ok ? "#065f46" : "#334155",
    });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Both cars meet at 2:00 p.m.! Peter 160 km + Carol 108 km = 268 km:", [
          tex("2(x+8) + 1.5x = 268 \\implies 3.5x = 252 \\implies x = 72"),
        ], "72\\text{ km/h}")
      : banner("wait", "Adjust Carol's speed or press ▶ Play to watch them meet at 2:00 p.m.!", null, null));
  }
  xSl.on(render); tSl.on(render); render();
  return root;
}

/* ── Q17: Animated 3-Lane SVG Race Track (50 vs 60 saves 48 min → x = 240 km, 80 km/h = 3 h) ── */
function q17() {
  const { root, stage } = shell("🏁 3-Lane Race", "lab", [
    "Slide distance ", tex("x"), " until ", H("b", {}, ["60 vs 50 km/h saves 48 min"]),
    ", and scrub ", H("b", {}, ["▶ Clock"]), " to watch the 80 km/h lane finish!",
  ]);
  const svg = scene(SW, 232); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Distance x", 120, 320, 180, 10, " km");
  const cSl = slider({ label: "Race clock", min: 0, max: 6, step: 0.2, value: 4.8, fmt: (v) => `${fmt(v, 1)} h`, play: true });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, cSl.el]), bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), clk = cSl.get();
    const t50 = x / 50, t60 = x / 60, t80 = x / 80, savedMin = (t50 - t60) * 60;
    const ok = Math.abs(savedMin - 48) < 0.1;

    T(svg, SW / 2, 24, ok
      ? `x = 240 km!  Saves 48 min (4.8 h − 4.0 h)  →  80 km/h takes 3.0 h ✓`
      : `Distance = ${x} km   |   Time saved (50 vs 60): ${fmt(savedMin, 0)} min  (target: 48 min)`, {
      "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    const ox = 104, tw = 490;
    const lanes = [
      { lbl: "50 km/h", v: 50, tot: t50, y: 66, col: "#2563eb" },
      { lbl: "60 km/h", v: 60, tot: t60, y: 120, col: ok ? "#059669" : "#d97706" },
      { lbl: "80 km/h", v: 80, tot: t80, y: 174, col: "#e11d48" },
    ];
    lanes.forEach((ln) => {
      T(svg, ox - 12, ln.y + 5, ln.lbl, { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: ln.col });
      S("rect", { x: ox, y: ln.y - 11, width: tw, height: 22, rx: 11, fill: "#f1f5f9", stroke: "#cbd5e1", "stroke-width": 1.3 }, svg);
      const frac = Math.min(1, (ln.v * clk) / x);
      S("rect", { x: ox, y: ln.y - 11, width: Math.max(8, frac * tw), height: 22, rx: 11, fill: ln.col, opacity: 0.72 }, svg);
      const dotX = ox + frac * tw;
      S("circle", { cx: dotX, cy: ln.y, r: 9, fill: ln.col, stroke: "#fff", "stroke-width": 2.4 }, svg);
      T(svg, ox + tw + 10, ln.y + 5, `${fmt(ln.tot, 2)} h`, { "text-anchor": "start", "font-size": 11.5, "font-weight": 800, fill: ln.col });
    });

    // Finish flag line
    S("line", { x1: ox + tw, y1: 44, x2: ox + tw, y2: 196, stroke: "#0f172a", "stroke-width": 3, "stroke-dasharray": "5,4" }, svg);
    T(svg, ox + tw, 210, "FINISH", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#0f172a" });
    T(svg, ox, 210, "START (0 km)", { "text-anchor": "start", "font-size": 10.5, "font-weight": 800, fill: "#64748b" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Distance = 240 km! At 80 km/h the journey takes 3 hours:", [
          tex("\\dfrac{x}{50} - \\dfrac{x}{60} = \\dfrac{48}{60} \\implies x = 240 \\implies \\dfrac{240}{80} = 3"),
        ], "3\\text{ hours}")
      : banner("wait", "Slide distance x until the gap between 50 km/h and 60 km/h equals 48 min!", null, null));
  }
  xSl.on(render); cSl.on(render); render();
  return root;
}

/* ── Q19: SVG 6-Block Age Ratio Diagram (Father 46, Tina x; 4 yrs ago F = 6T → x = 11) ── */
function q19() {
  const { root, stage } = shell("🕰 Age 6-Blocks", "vio", [
    "Flip to ", H("b", {}, ["4 years ago"]), " and slide Tina's age ", tex("x"),
    " until her bar fits into ", H("b", {}, ["exactly 1 of Father's 6 blocks"]), "!",
  ]);
  let past = true;
  const bar = segBar([["now", "Now (2026)"], ["past", "4 years ago"]], "past", (v) => { past = v === "past"; render(); });
  const svg = scene(SW, 200); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Tina NOW (x)", 6, 18, 9, 1, " yrs");
  const bannerSlot = H("div");
  stage.append(bar, canvas, xSl.el, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), t = past ? x - 4 : x, f = past ? 42 : 46, ratio = f / t, ok = x === 11 && past;
    const ox = 116, maxAge = 50, sc = 470 / maxAge;

    T(svg, SW / 2, 24, ok
      ? "EXACT 6×!  42 = 6 equal blocks of 7  ⇒  x − 4 = 7  ⇒  x = 11!"
      : `${past ? "4 years ago" : "Now"}:  Father (${f}) ÷ Tina (${t}) = ${fmt(ratio, 2)}×   |   Age gap always = ${f - t} yrs`, {
      "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Father bar — divided into 6 equal amber blocks when in "past" mode!
    T(svg, ox - 12, 74, "Father", { "text-anchor": "end", "font-size": 13.5, "font-weight": 800, fill: "#b45309" });
    if (past) {
      const blkW = 7 * sc;
      for (let i = 0; i < 6; i++) {
        S("rect", { x: ox + i * blkW, y: 48, width: blkW - 2, height: 42, rx: 7, fill: ok && i === 0 ? "#10b981" : "#f59e0b", stroke: "#b45309", "stroke-width": 1.6 }, svg);
        T(svg, ox + i * blkW + blkW / 2 - 1, 74, "7", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#fff" });
      }
      // Vertical dotted alignment guide at 1/6 of Father (7 yrs)
      S("line", { x1: ox + blkW, y1: 42, x2: ox + blkW, y2: 162, stroke: ok ? "#059669" : "#94a3b8", "stroke-width": 2.2, "stroke-dasharray": "4,3" }, svg);
      T(svg, ox + blkW, 178, "1 block = 7", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: ok ? "#047857" : "#64748b" });
    } else {
      const fw = f * sc;
      S("rect", { x: ox, y: 48, width: fw, height: 42, rx: 8, fill: "#f59e0b", stroke: "#b45309", "stroke-width": 1.8 }, svg);
      T(svg, ox + fw / 2, 74, "46 yrs", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#fff" });
    }
    T(svg, ox + f * sc + 8, 74, `${f}`, { "font-size": 14, "font-weight": 800, fill: "#b45309" });

    // Tina bar
    T(svg, ox - 12, 134, past ? "Tina (x−4)" : "Tina (x)", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: ok ? "#047857" : "#1d4ed8" });
    const tw = t * sc;
    S("rect", { x: ox, y: 108, width: tw, height: 42, rx: 8, fill: ok ? "#059669" : "#2563eb", stroke: ok ? "#047857" : "#1d4ed8", "stroke-width": 2 }, svg);
    T(svg, ox + tw / 2, 134, `${t}`, { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#fff" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "4 years ago: Tina was 7 (1 block) & Father was 42 (6 blocks) → Now 11!", [
          tex("6(x - 4) + 4 = 46 \\implies x - 4 = 7 \\implies x = 11"),
        ], "11\\text{ yrs}")
      : banner("wait", past ? "Slide Tina NOW until her blue bar aligns right onto the dotted 1-block line (7 yrs)!" : "Switch to '4 years ago' to see Father split into 6 equal blocks!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q23: Real SVG Wooden Matchsticks with Red Heads (3n − 2, Fig 30 = 88, 70 sticks = Fig 24) ── */
function q23() {
  const { root, stage } = shell("🪵 Matchstick Chain", "cut", [
    "Watch each new figure add ", H("b", {}, ["3 wooden sticks"]),
    " (", tex("1 + 3(n-1) = 3n - 2"), "). Test Alvin's ", tex("70"), "-stick claim & ", tex("n=30"), "!",
  ]);
  const svg = scene(SW, 188); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const nSl = mkSlider("Figure n", 1, 30, 4, 1, "");
  const btnRow = H("div", { class: "x2-row" }, [
    (() => { const b = H("button", { class: "x2-btn amb sm", type: "button" }, ["Test 70 sticks (n = 24)"]); b.onclick = () => nSl.set(24); return b; })(),
    (() => { const b = H("button", { class: "x2-btn primary sm", type: "button" }, ["Jump n = 30"]); b.onclick = () => nSl.set(30); return b; })(),
  ]);
  const bannerSlot = H("div");
  stage.append(canvas, nSl.el, btnRow, bannerSlot);

  function stick(x1, y1, x2, y2, col) {
    S("line", { x1, y1, x2, y2, stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    S("circle", { cx: x2, cy: y2, r: 4.8, fill: "#e11d48" }, svg);
  }

  function render() {
    clear(svg);
    const n = nSl.get(), st = 3 * n - 2, show = Math.min(n, 8);
    const unit = 56, ox = show === n ? (SW - show * unit) / 2 : 76, topY = 58, botY = 114;

    T(svg, SW / 2, 26, `Figure ${n}:   1 (blue start stick)  +  3 × ${n - 1} (amber/teal groups)  =  ${st} sticks`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: n === 24 || n === 30 ? "#047857" : "#0f172a",
    });

    // First vertical stick (1)
    stick(ox, botY, ox, topY, "#2563eb");
    for (let i = 0; i < show; i++) {
      const lx = ox + i * unit, rx = lx + unit;
      const col = i === 0 ? "#2563eb" : i % 2 === 1 ? "#d97706" : "#0d9488";
      if (i === 0) {
        // Wait: for n=1, 3(1)-2 = 1 stick (just the single vertical stick!). Only draw U-frame for i >= 1!
        continue;
      }
      stick(lx + 4, topY, rx - 4, topY, col);
      stick(lx + 4, botY, rx - 4, botY, col);
      stick(rx, botY, rx, topY, col);
      T(svg, lx + unit / 2, botY + 22, "+3", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: col });
    }
    T(svg, ox, botY + 22, "1", { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#2563eb" });
    if (n > 8) {
      T(svg, ox + show * unit + 32, 92, `… +${n - 8} more`, { "text-anchor": "start", "font-size": 14, "font-weight": 800, fill: "#475569" });
    }

    S("rect", { x: 160, y: 146, width: SW - 320, height: 32, rx: 10, fill: n === 24 || n === 30 ? "#d1fae5" : "#f8fafc", stroke: n === 24 || n === 30 ? "#059669" : "#cbd5e1", "stroke-width": 1.8 }, svg);
    T(svg, SW / 2, 168, `3(${n}) − 2  =  ${st} sticks`, { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: n === 24 || n === 30 ? "#065f46" : "#0f172a" });

    bannerSlot.replaceChildren(
      n === 24 ? banner("done", "Agree with Alvin! Figure 24 uses exactly 70 sticks!", [tex("3k - 2 = 70 \\implies 3k = 72 \\implies k = 24")], "70\\text{ sticks}")
        : n === 30 ? banner("done", "Figure 30 uses exactly 88 sticks!", [tex("3(30) - 2 = 88")], "88\\text{ sticks}")
        : banner("wait", "Try jumping to n = 24 (Alvin's claim) or n = 30!", null, null),
    );
  }
  nSl.on(render); render();
  return root;
}

/* ── Q24: SVG Semicircular Spring Dial Scale + Stacked Coin Piles (280 g → a = 15, Gold = 175 g) ── */
function q24() {
  const { root, stage } = shell("⚖️ Spring Coin Scale", "match", [
    "Slide copper coins ", tex("a"), " until the dial needle lands on ",
    H("b", {}, ["280 g"]), ", then check if Gold beats ", tex("170\\text{ g}"), "!",
  ]);
  const svg = scene(SW, 232); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const aSl = mkSlider("Copper coins a", 6, 21, 12, 3, " coins");
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, aSl.el, statsSlot, bannerSlot);

  function coinPile(cx, baseY, cnt, col, stroke, l1, l2) {
    const draw = Math.min(cnt, 10);
    for (let i = 0; i < draw; i++) {
      S("ellipse", { cx, cy: baseY - i * 8, rx: 22, ry: 7, fill: col, stroke, "stroke-width": 1.4 }, svg);
    }
    T(svg, cx, baseY + 35, l1, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#334155" });
    T(svg, cx, baseY + 50, l2, { "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#64748b" });
  }

  function render() {
    clear(svg);
    const a = aSl.get(), sv = a / 3, gd = 2 * a - 5;
    const wC = 5 * a, wS = 6 * sv, wG = 7 * gd, tot = wC + wS + wG, ok = tot === 280;

    // Left: Stacked coin piles on weighing tray
    S("rect", { x: 40, y: 162, width: 280, height: 12, rx: 5, fill: "#475569" }, svg);
    coinPile(88, 154, Math.ceil(a / 2.5), "#ea580c", "#9a3412", `Copper: ${a}`, `${wC} g`);
    coinPile(180, 154, sv, "#94a3b8", "#475569", `Silver: ${sv}`, `${wS} g`);
    coinPile(272, 154, Math.ceil(gd / 3), "#facc15", "#a16207", `Gold: ${gd}`, `${wG} g`);
    T(svg, 180, 26, "WEIGHING TRAY (5g, 6g, 7g coins)", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#475569" });

    // Right: Semicircular Spring Dial Gauge (0g .. 420g)
    const gx = 486, gy = 166, gr = 104, maxW = 420;
    const angFor = (w) => (-180 + Math.min(1, Math.max(0, w / maxW)) * 180) * (Math.PI / 180);

    S("path", {
      d: `M ${gx - gr} ${gy} A ${gr} ${gr} 0 0 1 ${gx + gr} ${gy}`,
      fill: ok ? "#ecfdf5" : "#f8fafc", stroke: ok ? "#059669" : "#94a3b8", "stroke-width": 4,
    }, svg);
    // Tick marks every 70g
    for (let w = 0; w <= 420; w += 70) {
      const ang = angFor(w);
      S("line", {
        x1: gx + Math.cos(ang) * (gr - 12), y1: gy + Math.sin(ang) * (gr - 12),
        x2: gx + Math.cos(ang) * gr, y2: gy + Math.sin(ang) * gr,
        stroke: w === 280 ? "#e11d48" : "#64748b", "stroke-width": w === 280 ? 3.6 : 2,
      }, svg);
      T(svg, gx + Math.cos(ang) * (gr + 16), gy + Math.sin(ang) * (gr + 16) + 4, String(w), {
        "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: w === 280 ? "#be123c" : "#64748b",
      });
    }
    // Red target badge at 280g
    const tAng = angFor(280);
    T(svg, gx + Math.cos(tAng) * (gr - 26), gy + Math.sin(tAng) * (gr - 26), "280g", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#e11d48" });

    // Dial needle
    const nAng = angFor(tot);
    S("line", { x1: gx, y1: gy, x2: gx + Math.cos(nAng) * (gr - 16), y2: gy + Math.sin(nAng) * (gr - 16), stroke: ok ? "#059669" : "#e11d48", "stroke-width": 4.2, "stroke-linecap": "round" }, svg);
    S("circle", { cx: gx, cy: gy, r: 9, fill: "#0f172a" }, svg);
    T(svg, gx, gy + 28, `TOTAL: ${tot} g`, { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: ok ? "#047857" : "#0f172a" });

    statsSlot.replaceChildren(
      stat("Silver", `${sv} coins (${wS}g)`, ""),
      stat("Gold (2a−5)", `${gd} coins (${wG}g)`, ok ? "em" : "blue"),
      stat("Gold > 170g?", wG > 170 ? "YES ✓" : "NO ✗", wG > 170 ? "em" : "coral"),
    );
    bannerSlot.replaceChildren(ok
      ? banner("done", "Exact 280 g! Gold = 25 × 7 g = 175 g > 170 g → Yes!", [
          tex("21a - 35 = 280 \\implies a = 15 \\implies 25 \\times 7 = 175\\text{ g}"),
        ], "175\\text{ g} > 170\\text{ g}")
      : banner("wait", "Slide copper coins until the spring dial needle hits the red 280 g tick!", null, null));
  }
  aSl.on(render); render();
  return root;
}

export const WIDGETS = { q6, q7, q9, q11, q12, q16, q17, q19, q23, q24 };
export const hasGraphic = (id) => id in WIDGETS;
export function mountGraphic(id, root) {
  const fn = WIDGETS[id]; if (!fn) return null;
  const el = fn(); if (el && root) root.append(el); return el;
}
