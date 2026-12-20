/**
 * Interactive tools for S1 JM02 (C) Algebraic Equations — v4 Continuous-Flow Studio Edition.
 * Every visual step extends continuously downward (with ↓ connectors) so previous
 * cancellation slashes, distribution arcs, FOIL grids, and equations NEVER jump away.
 * Zero SVG text/badge overlaps in any state.
 * Diamonds (14): q5, q11, q13, q17, q20, q26, q27, q28, q30, q31, q34, q39, q40, q41.
 */

import { S, T, H, tex, scene, clear, slider, fmt } from "../../engine/widgets/kit.js";
import { shell, banner, progressDots, segBar } from "../../engine/widgets/studio.js";

const SW = 660;
const mkSlider = (label, min, max, value, step = 1, unit = "") =>
  slider({ label, min, max, step, value, fmt: (v) => `${v}${unit}`, play: false });

function addArrowDef(svg, id, color) {
  let defs = svg.querySelector("defs");
  if (!defs) defs = S("defs", {}, svg);
  const m = S("marker", {
    id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse",
  }, defs);
  S("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: color }, m);
}

function drawSlash(svg, x, y, halfW, color = "#e11d48", sw = 3.0) {
  S("line", {
    x1: x - halfW, y1: y + 7, x2: x + halfW, y2: y - 13,
    stroke: color, "stroke-width": sw, "stroke-linecap": "round",
  }, svg);
}

/** Vertical downward step card so previous visual stages stay visible above! */
function stepFlowCard(badgeText, label, color, bodyNodes, bg = "#ffffff") {
  const wrap = H("div", { style: "display:flex;flex-direction:column;align-items:stretch;gap:3px" });
  wrap.append(H("div", { style: `text-align:center;font-size:13px;font-weight:800;color:${color};line-height:1` }, ["↓"]));
  const card = H("div", {
    style: `background:${bg};border:1.8px solid ${color}55;border-left:5px solid ${color};border-radius:11px;padding:8px 13px;display:flex;flex-direction:column;gap:4px;box-shadow:0 2px 6px rgba(15,23,42,.04)`,
  }, [
    H("div", { style: "display:flex;align-items:center;gap:8px;flex-wrap:wrap" }, [
      H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.03em;padding:2px 8px;border-radius:999px;background:${color};color:#fff;text-transform:uppercase` }, [badgeText]),
      H("span", { style: "font-size:12px;font-weight:700;color:#334155;display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap" }, Array.isArray(label) ? label : [label]),
    ]),
    H("div", { style: "display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;font-size:15px;padding:2px 0" }, bodyNodes),
  ]);
  wrap.append(card);
  return wrap;
}

/* ── Q5: 3-Stage Tilting Balance Scale + Continuous Downward Steps ── */
function q5() {
  const { root, stage } = shell("⚖️ Balance Scale", "match", [
    "Simplify left pan, hop ", tex("+16"), " across ", tex("="),
    ", then slide ", tex("m"), " to level the beam (or ", tex("\\div 3"), " both pans)!",
  ]);
  const svg = scene(SW, 232); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const mSl = mkSlider("Test m", -5, 3, 0, 1, "");
  let combined = false, moved = false, divided = false;
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnRow = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, flowSlot, btnRow, mSl.el, bannerSlot);

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    btnRow.replaceChildren();
    addArrowDef(svg, "q5-arr", "#d97706");

    const m = divided ? -2 : mSl.get();
    const lhs = divided ? m : moved ? 3 * m : 3 * m + 16;
    const rhs = divided ? -2 : moved ? -6 : 10;
    const diff = lhs - rhs;
    const tilt = Math.max(-15, Math.min(15, diff * 1.5));
    const ok = diff === 0;
    const cx = SW / 2, cy = 148;

    T(svg, cx, 26, ok
      ? (divided ? "DIVIDED BOTH PANS BY 3 → m = −2!" : "BALANCED! LEFT PAN = RIGHT PAN!")
      : `Beam tilt: LHS − RHS = ${diff > 0 ? "+" : ""}${diff}`, {
      "text-anchor": "middle", "font-size": 15, "font-weight": 800,
      fill: ok ? "#047857" : "#be123c",
    });

    if (moved && !divided) {
      S("path", {
        d: `M 235 84 Q ${cx} 26 435 84`, fill: "none", stroke: "#d97706",
        "stroke-width": 2.8, "stroke-dasharray": "6,4", "marker-end": "url(#q5-arr)",
      }, svg);
      S("rect", { x: cx - 54, y: 38, width: 108, height: 22, rx: 11, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 1.6 }, svg);
      T(svg, cx, 53, "+16  →  −16", { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#92400e" });
    }

    S("rect", { x: cx - 72, y: cy + 58, width: 144, height: 10, rx: 5, fill: "#cbd5e1" }, svg);
    S("polygon", { points: `${cx - 24},${cy + 58} ${cx + 24},${cy + 58} ${cx},${cy}`, fill: ok ? "#10b981" : "#64748b" }, svg);
    S("circle", { cx, cy, r: 7, fill: "#0f172a" }, svg);

    const g = S("g", { transform: `rotate(${tilt}, ${cx}, ${cy})`, style: "transition:transform .22s ease" }, svg);
    S("line", { x1: 86, y1: cy, x2: SW - 86, y2: cy, stroke: "#0f172a", "stroke-width": 7, "stroke-linecap": "round" }, g);
    S("rect", { x: 64, y: cy - 16, width: 204, height: 10, rx: 4, fill: ok ? "#059669" : "#2563eb" }, g);
    S("rect", { x: SW - 268, y: cy - 16, width: 204, height: 10, rx: 4, fill: ok ? "#059669" : "#d97706" }, g);

    if (divided) {
      S("rect", { x: 112, y: cy - 64, width: 108, height: 44, rx: 10, fill: "#d1fae5", stroke: "#059669", "stroke-width": 2.4 }, g);
      T(g, 166, cy - 36, "m", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#065f46" });
    } else if (!combined) {
      S("rect", { x: 74, y: cy - 64, width: 58, height: 44, rx: 9, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.2 }, g);
      T(g, 103, cy - 37, "5m", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#1d4ed8" });
      S("rect", { x: 138, y: cy - 64, width: 60, height: 44, rx: 9, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2.2 }, g);
      T(g, 168, cy - 37, "−2m", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#be123c" });
      S("rect", { x: 204, y: cy - 64, width: 56, height: 44, rx: 9, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.2 }, g);
      T(g, 232, cy - 37, "+16", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#92400e" });
    } else if (!moved) {
      S("rect", { x: 86, y: cy - 64, width: 96, height: 44, rx: 10, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.4 }, g);
      T(g, 134, cy - 37, "3m", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#1d4ed8" });
      S("rect", { x: 192, y: cy - 64, width: 64, height: 44, rx: 10, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.4 }, g);
      T(g, 224, cy - 37, "+16", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#92400e" });
    } else {
      S("rect", { x: 106, y: cy - 64, width: 120, height: 44, rx: 10, fill: ok ? "#d1fae5" : "#dbeafe", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 2.4 }, g);
      T(g, 166, cy - 37, `3m = ${3 * m}`, { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: ok ? "#065f46" : "#1d4ed8" });
    }

    if (divided) {
      S("rect", { x: SW - 220, y: cy - 64, width: 108, height: 44, rx: 10, fill: "#d1fae5", stroke: "#059669", "stroke-width": 2.4 }, g);
      T(g, SW - 166, cy - 36, "−2", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: "#065f46" });
    } else if (!moved) {
      S("rect", { x: SW - 218, y: cy - 64, width: 104, height: 44, rx: 10, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.4 }, g);
      T(g, SW - 166, cy - 37, "10", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#92400e" });
    } else {
      S("rect", { x: SW - 256, y: cy - 64, width: 76, height: 44, rx: 10, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.2 }, g);
      T(g, SW - 218, cy - 37, "10", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#92400e" });
      S("rect", { x: SW - 172, y: cy - 64, width: 96, height: 44, rx: 10, fill: ok ? "#d1fae5" : "#ffe4e6", stroke: ok ? "#059669" : "#e11d48", "stroke-width": 2.2 }, g);
      T(g, SW - 124, cy - 37, "−16 → −6", { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: ok ? "#065f46" : "#be123c" });
    }

    T(g, 166, cy + 20, `LHS = ${lhs}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: ok ? "#047857" : "#1e40af" });
    T(g, SW - 166, cy + 20, `RHS = ${rhs}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });

    // Continuous downward step log
    if (combined) {
      flowSlot.append(stepFlowCard("Step 1", "Combine like terms on LHS:", "#2563eb", [
        tex("5m - 2m + 16 = 10 \\implies 3m + 16 = 10"),
      ]));
    }
    if (moved) {
      flowSlot.append(stepFlowCard("Step 2", "Transpose +16 across '=' (becomes −16):", "#d97706", [
        tex("3m = 10 - 16 \\implies 3m = -6"),
      ]));
    }
    if (divided || (ok && moved)) {
      flowSlot.append(stepFlowCard("Step 3", "Divide both pans by 3:", "#059669", [
        tex("m = \\dfrac{-6}{3} = -2"),
      ], "#ecfdf5"));
    }

    const b1 = H("button", { class: "x2-btn sm " + (combined ? "em" : "primary"), type: "button" }, [combined ? "✓ 5m − 2m = 3m" : "1. Combine 5m − 2m"]);
    b1.onclick = () => { combined = true; render(); };
    const b2 = H("button", { class: "x2-btn sm " + (moved ? "em" : "amb"), type: "button" }, [moved ? "✓ Moved +16 → −16" : "2. Move +16 → −16"]);
    b2.onclick = () => { if (combined) { moved = true; render(); } };
    const b3 = H("button", { class: "x2-btn sm " + (divided ? "em" : "coral"), type: "button" }, [divided ? "✓ Divided by 3" : "3. ÷3 Both Pans"]);
    b3.onclick = () => { if (moved) { divided = true; mSl.set(-2); render(); } };
    const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset"]);
    rst.onclick = () => { combined = false; moved = false; divided = false; mSl.set(0); render(); };
    btnRow.append(b1, b2, b3, rst);

    bannerSlot.replaceChildren(
      (ok && moved) || divided
        ? banner("done", "Balance solved! Check: 5(−2) − 2(−2) + 16 = −10 + 4 + 16 = 10 ✓", [
            tex("5m - 2m + 16 = 10 \\implies 3m = -6 \\implies m = -2"),
          ], "m = -2")
        : banner("wait", !combined ? "Step 1: Combine the like terms 5m − 2m on the left pan!"
          : !moved ? "Step 2: Hop +16 across the fulcrum (=) to become −16!"
          : "Step 3: Slide m until LHS = RHS (or click ÷3 Both Pans)!", null, null,
          progressDots((combined ? 1 : 0) + (moved ? 1 : 0) + ((ok && moved) || divided ? 1 : 0), 3)),
    );
  }
  mSl.on(() => { divided = false; render(); });
  render();
  return root;
}

/* ── Q11: ZERO-OVERLAP Split Above/Below Rainbow Arcs + Continuous Downward Flow ── */
function q11() {
  const { root, stage } = shell("🌈 Expand Arcs", "cut", [
    "Click all ", H("b", {}, ["4 non-overlapping arcs"]), " (2 above, 2 below) to expand ",
    tex("3(x - 0.5) - 2(x - 4.5) = 7"), ", pass the ", H("b", {}, ["sign-flip gate"]), ", then solve step-by-step!",
  ]);
  const svg = scene(SW, 200); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const gateSlot = H("div");
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, flowSlot, gateSlot, btnSlot, bannerSlot);

  const open = [false, false, false, false];
  let showGate = false, wrongPick = false, grouped = false, moved = false;

  // Inner arcs curve ABOVE equation (y = 26..76), outer arcs curve BELOW (y = 128..184).
  // ZERO possibility of pills or arcs ever touching or overlapping!
  const arcMeta = [
    { x1: 112, x2: 170, side: "top", col: "#2563eb", lbl: "3x", mult: "3·x" },
    { x1: 112, x2: 248, side: "bot", col: "#0d9488", lbl: "−1.5", mult: "3·(−0.5)" },
    { x1: 364, x2: 424, side: "top", col: "#7c3aed", lbl: "−2x", mult: "−2·x" },
    { x1: 364, x2: 506, side: "bot", col: "#e11d48", lbl: "+9", mult: "−2·(−4.5)" },
  ];

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    gateSlot.replaceChildren();
    btnSlot.replaceChildren();

    const baseY = 106;
    const drawTerm = (x, text, fill = "#0f172a", size = 21, boxCol = null) => {
      if (boxCol) S("rect", { x: x - 34, y: baseY - 26, width: 68, height: 36, rx: 9, fill: boxCol + "18", stroke: boxCol, "stroke-width": 2 }, svg);
      T(svg, x, baseY, text, { "text-anchor": "middle", "font-size": size, "font-weight": 800, fill });
    };

    drawTerm(112, "3", "#2563eb", 22, "#2563eb");
    T(svg, 140, baseY, "(", { "text-anchor": "middle", "font-size": 24, "font-weight": 600, fill: "#64748b" });
    drawTerm(170, "x", "#0f172a", 22);
    drawTerm(248, "− 0.5", "#0f172a", 20);
    T(svg, 294, baseY, ")", { "text-anchor": "middle", "font-size": 24, "font-weight": 600, fill: "#64748b" });

    drawTerm(364, "−2", "#e11d48", 21, "#e11d48");
    T(svg, 398, baseY, "(", { "text-anchor": "middle", "font-size": 24, "font-weight": 600, fill: "#64748b" });
    drawTerm(424, "x", "#0f172a", 22);
    drawTerm(506, "− 4.5", "#0f172a", 20);
    T(svg, 554, baseY, ")", { "text-anchor": "middle", "font-size": 24, "font-weight": 600, fill: "#64748b" });
    drawTerm(598, "= 7", "#0f172a", 21);

    arcMeta.forEach((a, i) => {
      const done = open[i];
      const mx = (a.x1 + a.x2) / 2;
      const isTop = a.side === "top";
      const sy = isTop ? baseY - 28 : baseY + 12;
      const ey = isTop ? baseY - 24 : baseY + 12;
      const cy = isTop ? 36 : 172;
      const pillY = isTop ? 28 : 174;
      const g = S("g", { style: "cursor:pointer" }, svg);
      S("path", {
        d: `M ${a.x1} ${sy} Q ${mx} ${cy} ${a.x2} ${ey}`,
        fill: "none", stroke: done ? a.col : "#94a3b8",
        "stroke-width": done ? 3.2 : 2.6, "stroke-dasharray": done ? "" : "6,4",
      }, g);
      S("circle", { cx: a.x2, cy: ey, r: done ? 5 : 4, fill: done ? a.col : "#94a3b8" }, g);
      // Pill cleanly centered outside the curve apex/nadir — zero stroke crossing text!
      S("rect", {
        x: mx - 35, y: pillY - 12, width: 70, height: 24, rx: 12,
        fill: done ? a.col : "#fff", stroke: a.col, "stroke-width": 2,
      }, g);
      T(g, mx, pillY + 4, done ? a.lbl : `? (${i + 1})`, {
        "text-anchor": "middle", "font-size": 12, "font-weight": 800,
        fill: done ? "#fff" : a.col,
      });
      g.addEventListener("click", () => {
        if (i === 3 && !open[3]) { showGate = true; render(); return; }
        open[i] = true; render();
      });
    });

    // Step 1 card: live expanded equation slots (ALWAYS visible below SVG)
    const expRow = H("div", { style: "display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;font-size:16px;font-weight:800" });
    arcMeta.forEach((a, i) => {
      expRow.append(H("span", { style: `color:${open[i] ? a.col : "#cbd5e1"};min-width:44px;text-align:center` }, [open[i] ? a.lbl : "___"]));
    });
    expRow.append(H("span", { style: "color:#0f172a" }, ["= 7"]));
    flowSlot.append(stepFlowCard("Step 1", "Expanded terms (fills as you click each arc):", "#2563eb", [expRow]));

    // Inline Sign-Flip Gate for arc 4
    if (showGate && !open[3]) {
      const box = H("div", { style: "padding:10px 14px;border-radius:12px;border:2px dashed #d97706;background:#fffbeb;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap" }, [
        H("span", { style: "font-weight:800;font-size:13px;color:#92400e" }, ["Sign-Flip Trap:  −2 × (−4.5) = ?"]),
      ]);
      ["−9", "+9"].forEach((g) => {
        const b = H("button", { class: "x2-btn sm " + (wrongPick && g === "−9" ? "coral" : "primary"), type: "button" }, [g]);
        b.onclick = () => {
          if (g === "+9") { open[3] = true; showGate = false; wrongPick = false; }
          else wrongPick = true;
          render();
        };
        box.append(b);
      });
      gateSlot.append(box);
    }

    if (grouped) {
      flowSlot.append(stepFlowCard("Step 2", "Group x-terms & constants:", "#0d9488", [
        tex("(3x - 2x) + (-1.5 + 9) = 7 \\implies x + 7.5 = 7"),
      ]));
    }
    if (moved) {
      flowSlot.append(stepFlowCard("Step 3", "Transpose +7.5 across '=' (becomes −7.5):", "#059669", [
        tex("x = 7 - 7.5 = -0.5"),
      ], "#ecfdf5"));
    }

    const allOpen = open.every(Boolean);
    if (!allOpen) {
      arcMeta.forEach((a, i) => {
        const b = H("button", { class: "x2-btn sm " + (open[i] ? "em" : i === 3 ? "amb" : ""), type: "button" }, [
          open[i] ? `✓ ${a.mult} = ${a.lbl}` : `Arc ${i + 1}: ${a.mult}`,
        ]);
        b.onclick = () => {
          if (i === 3 && !open[3]) { showGate = true; render(); return; }
          open[i] = true; render();
        };
        btnSlot.append(b);
      });
    } else {
      const gBtn = H("button", { class: "x2-btn sm " + (grouped ? "em" : "primary"), type: "button" }, [grouped ? "✓ Grouped: x + 7.5 = 7" : "2. Group x & Constants"]);
      gBtn.onclick = () => { grouped = true; render(); };
      const mBtn = H("button", { class: "x2-btn sm " + (moved ? "em" : "amb"), type: "button" }, [moved ? "✓ Moved +7.5 → −7.5" : "3. Move +7.5 → RHS (−7.5)"]);
      mBtn.onclick = () => { if (grouped) { moved = true; render(); } };
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset"]);
      rst.onclick = () => { open.fill(false); showGate = false; wrongPick = false; grouped = false; moved = false; render(); };
      btnSlot.append(gBtn, mBtn, rst);
    }

    bannerSlot.replaceChildren(
      moved
        ? banner("done", "Solved cleanly! (−2) × (−4.5) = +9 was the key trap:", [
            tex("3x - 1.5 - 2x + 9 = 7 \\implies x + 7.5 = 7 \\implies x = -0.5"),
          ], "x = -0.5")
        : banner(wrongPick ? "err" : "wait",
          wrongPick ? "Remember: negative × negative = POSITIVE (+9)!"
            : !allOpen ? "Click each arc (2 above, 2 below) to expand — watch Arc 4!"
            : !grouped ? "Now combine 3x − 2x and −1.5 + 9!"
            : "Move +7.5 across '=' as −7.5 to isolate x!",
          null, null, progressDots(open.filter(Boolean).length + (grouped ? 1 : 0) + (moved ? 1 : 0), 6)),
    );
  }
  render();
  return root;
}

/* ── Q13: Persistent Nested Colored-Box SVG + Continuous Downward Step Stack ── */
function q13() {
  const { root, stage } = shell("📦 Nested Boxes", "vio", [
    "Click each glowing layer ", H("b", {}, ["from inside out"]),
    " — the colored box diagram stays above while every step extends downward!",
  ]);
  const svg = scene(SW, 174); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, flowSlot, btnSlot, bannerSlot);

  let st = 0, warnMsg = "";
  function tryStep(want, msg) {
    if (st === want - 1) { st = want; warnMsg = ""; }
    else if (want > st + 1) { warnMsg = msg; }
    render();
  }

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();

    const cy = 88;
    // Persistent nested box diagram — borders turn green as each layer is peeled!
    S("rect", { x: 24, y: cy - 34, width: 158, height: 68, rx: 12, fill: st >= 2 ? "#ecfdf5" : "#f1f5f9", stroke: st >= 2 ? "#059669" : "#64748b", "stroke-width": 2.2 }, svg);
    T(svg, 103, cy - 15, st >= 2 ? "LHS ✓" : "LHS", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: st >= 2 ? "#059669" : "#64748b" });
    T(svg, 103, cy + 12, "9 + (2a − 1)", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: st >= 2 ? "#047857" : "#0f172a" });
    T(svg, 200, cy + 8, "=", { "text-anchor": "middle", "font-size": 26, "font-weight": 800, fill: "#0f172a" });

    // Outer BLUE box: 3[ ... ]
    S("rect", { x: 222, y: 18, width: 326, height: 140, rx: 16, fill: st >= 3 ? "#ecfdf5" : "#eff6ff", stroke: st >= 3 ? "#059669" : st === 2 ? "#2563eb" : "#93c5fd", "stroke-width": st === 2 ? 3.4 : 2.2 }, svg);
    T(svg, 246, cy + 8, "3 [", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: st >= 3 ? "#059669" : "#1d4ed8" });
    T(svg, 534, cy + 8, "]", { "text-anchor": "middle", "font-size": 22, "font-weight": 800, fill: st >= 3 ? "#059669" : "#1d4ed8" });

    // Middle AMBER box: [ ... - 5 ]
    S("rect", { x: 268, y: 38, width: 252, height: 100, rx: 13, fill: st >= 2 ? "#ecfdf5" : "#fffbeb", stroke: st >= 2 ? "#059669" : st === 1 ? "#d97706" : "#fcd34d", "stroke-width": st === 1 ? 3.2 : 2 }, svg);

    // Inner GREEN box: 4(1 + 2a)
    S("rect", { x: 280, y: 54, width: 170, height: 68, rx: 11, fill: st >= 1 ? "#dcfce7" : "#f0fdf4", stroke: st >= 1 ? "#059669" : "#16a34a", "stroke-width": st === 0 ? 3.4 : 2 }, svg);
    T(svg, 365, 72, st >= 1 ? "LAYER 1 ✓" : "INNERMOST", { "text-anchor": "middle", "font-size": 9.5, "font-weight": 800, fill: "#15803d" });
    T(svg, 365, cy + 10, "4(1 + 2a)", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#15803d" });
    T(svg, 482, cy + 8, "− 5", { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: st >= 2 ? "#047857" : "#b45309" });

    // Trailing −11a
    S("rect", { x: 560, y: cy - 28, width: 78, height: 56, rx: 11, fill: st >= 4 ? "#ecfdf5" : "#ffe4e6", stroke: st >= 4 ? "#059669" : "#e11d48", "stroke-width": 2 }, svg);
    T(svg, 599, cy + 7, "− 11a", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: st >= 4 ? "#047857" : "#be123c" });

    // Continuous downward step stack!
    if (st >= 1) {
      flowSlot.append(stepFlowCard("Step 1 · Green", "Expand innermost 4(1 + 2a) = 4 + 8a:", "#16a34a", [
        tex("9 + (2a - 1) = 3[\\color{#16a34a}{4 + 8a} - 5] - 11a"),
      ]));
    }
    if (st >= 2) {
      flowSlot.append(stepFlowCard("Step 2 · Amber", "Simplify inside [ ] and LHS ( ):", "#d97706", [
        tex("2a + 8 = 3[\\color{#d97706}{8a - 1}] - 11a"),
      ]));
    }
    if (st >= 3) {
      flowSlot.append(stepFlowCard("Step 3 · Blue", "Distribute outer 3[8a − 1] = 24a − 3:", "#2563eb", [
        tex("2a + 8 = \\color{#2563eb}{24a - 3} - 11a"),
      ]));
    }
    if (st >= 4) {
      flowSlot.append(stepFlowCard("Step 4 · Coral", "Combine RHS a-terms (24a − 11a = 13a):", "#e11d48", [
        tex("2a + 8 = 13a - 3"),
      ]));
    }
    if (st >= 5) {
      flowSlot.append(stepFlowCard("Step 5 · Solved", "Transpose & divide (Check: LHS = 10 = RHS ✓):", "#059669", [
        tex("8 + 3 = 13a - 2a \\implies 11 = 11a \\implies a = 1"),
      ], "#ecfdf5"));
    }

    const defs = [
      { n: 1, lbl: "Green: Expand 4(1+2a)", col: "em", warn: "" },
      { n: 2, lbl: "Amber: Simplify [ ] & LHS", col: "amb", warn: "Peel the innermost GREEN box 4(1+2a) first!" },
      { n: 3, lbl: "Blue: Expand 3[8a−1]", col: "primary", warn: "Simplify inside the AMBER box [ ] first!" },
      { n: 4, lbl: "Coral: 24a − 11a", col: "coral", warn: "Expand the BLUE bracket 3[8a−1] first!" },
      { n: 5, lbl: "Transpose & Solve", col: "em", warn: "Combine 24a − 11a on RHS first!" },
    ];
    defs.forEach((d) => {
      const done = st >= d.n;
      const b = H("button", { class: "x2-btn sm " + (done ? "em" : st === d.n - 1 ? d.col : ""), type: "button" }, [done ? `✓ ${d.lbl}` : d.lbl]);
      b.onclick = () => tryStep(d.n, d.warn);
      btnSlot.append(b);
    });
    if (st === 5) {
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset"]);
      rst.onclick = () => { st = 0; warnMsg = ""; render(); };
      btnSlot.append(rst);
    }

    bannerSlot.replaceChildren(
      st === 5
        ? banner("done", "All layers dissected! Check at a = 1: LHS = 10, RHS = 10 ✓", [
            tex("2a + 8 = 13a - 3 \\implies 11a = 11 \\implies a = 1"),
          ], "a = 1")
        : banner(warnMsg ? "err" : "wait", warnMsg || "Tap the glowing colored layer to peel from inside out!", null, null, progressDots(st, 5)),
    );
  }
  render();
  return root;
}

/* ── Shared 4-Stage Visual Fraction-Canceller + CONTINUOUS DOWNWARD FLOW (Q17, Q20, Q27, Q30) ── */
function fractionEquationLab(cfg) {
  const { root, stage } = shell(cfg.badge, cfg.cls, cfg.prompt);
  const svg = scene(SW, 198); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const trapSlot = H("div");
  const ctrlSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, flowSlot, trapSlot, ctrlSlot, bannerSlot);

  let lcmPick = null;
  const slashed = new Set();
  let trapDone = false, trapWrong = false, transposed = false, divided = false;

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    trapSlot.replaceChildren();
    ctrlSlot.replaceChildren();

    const lcmOk = lcmPick === cfg.lcmAns;
    const allSlashed = slashed.size === cfg.terms.length;

    // Header strip inside SVG (y = 6..28)
    S("rect", { x: 18, y: 6, width: SW - 36, height: 22, rx: 7, fill: allSlashed ? "#d1fae5" : "#f1f5f9", stroke: allSlashed ? "#059669" : "#cbd5e1", "stroke-width": 1.2 }, svg);
    T(svg, SW / 2, 21, !lcmOk
      ? `STAGE 1: Pick the L.C.M. of all denominators (${cfg.denomsLabel})`
      : allSlashed
        ? `STAGE 2 ✓ — Every term multiplied by ${cfg.lcmAns} & all denominators cancelled!`
        : `STAGE 2: Multiply EVERY term by ${cfg.lcmAns} — tap each dashed box to cancel!`, {
      "text-anchor": "middle", "font-size": 11.4, "font-weight": 800,
      fill: allSlashed ? "#065f46" : "#334155",
    });

    // FIXED GEOMETRY — ZERO overlaps between quotient badge, LCM, numerator, bar, denom, and operators!
    const n = cfg.terms.length;
    const cardW = n === 4 ? 124 : 156;
    const centers = n === 4 ? [82, 242, 402, 562] : [118, 330, 542];
    const opXs = n === 4 ? [null, 162, 322, 482] : [null, 224, 436];

    cfg.terms.forEach((tm, i) => {
      const cx = centers[i];
      const isSl = slashed.has(i);
      const g = S("g", { style: lcmOk && !isSl ? "cursor:pointer" : "cursor:default" }, svg);

      // Operator cleanly centered in its wide gutter between cards
      if (tm.op && opXs[i] !== null) {
        T(svg, opXs[i], 103, tm.op, {
          "text-anchor": "middle", "font-size": 21, "font-weight": 800,
          fill: tm.op === "=" ? "#0f172a" : "#475569",
        });
      }

      if (lcmOk) {
        S("rect", {
          x: cx - cardW / 2, y: 38, width: cardW, height: 126, rx: 11,
          fill: isSl ? "#ecfdf5" : "#fffbeb",
          stroke: isSl ? "#059669" : "#d97706",
          "stroke-width": isSl ? 2.2 : 2, "stroke-dasharray": isSl ? "" : "5,3",
        }, g);
      }

      if (tm.den) {
        const lcmX = cx - (n === 4 ? 38 : 42);
        const dotX = cx - (n === 4 ? 20 : 22);
        const fx = lcmOk ? cx + (n === 4 ? 16 : 18) : cx;
        const barHalf = n === 4 ? 33 : 42;

        // Green quotient badge sits cleanly at y = 43..61 — 27px ABOVE slashed LCM at y = 88!
        if (isSl) {
          S("rect", { x: lcmX - 16, y: 44, width: 32, height: 18, rx: 6, fill: "#059669" }, g);
          T(g, lcmX, 57, String(tm.quot), { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
        }

        if (lcmOk) {
          T(g, lcmX, 88, String(cfg.lcmAns), { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: isSl ? "#94a3b8" : "#2563eb" });
          T(g, dotX, 88, "·", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#64748b" });
        }
        T(g, fx, 86, tm.num, { "text-anchor": "middle", "font-size": n === 4 ? 13.5 : 15, "font-weight": 800, fill: "#0f172a" });
        S("line", { x1: fx - barHalf, y1: 96, x2: fx + barHalf, y2: 96, stroke: "#0f172a", "stroke-width": 2.4 }, g);
        T(g, fx, 118, tm.den, { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: isSl ? "#94a3b8" : "#e11d48" });

        if (isSl) {
          drawSlash(g, lcmX, 84, 12, "#e11d48", 2.9);
          drawSlash(g, fx, 114, 12, "#e11d48", 2.9);
        }
        T(g, cx, 150, isSl ? tm.resultLbl : lcmOk ? "Tap to cancel" : "", {
          "text-anchor": "middle", "font-size": n === 4 ? 10.6 : 11.5, "font-weight": 800,
          fill: isSl ? "#047857" : "#b45309",
        });
      } else {
        // Integer term — clear reminder to multiply by LCM!
        if (lcmOk) {
          T(g, cx - 20, 99, `${cfg.lcmAns} ×`, { "text-anchor": "middle", "font-size": 15.5, "font-weight": 800, fill: isSl ? "#059669" : "#2563eb" });
        }
        T(g, lcmOk ? cx + 24 : cx, 99, tm.num, { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: "#0f172a" });
        T(g, cx, 150, isSl ? tm.resultLbl : lcmOk ? `Tap to ×${cfg.lcmAns}` : "(no denom)", {
          "text-anchor": "middle", "font-size": n === 4 ? 10.6 : 11.5, "font-weight": 800,
          fill: isSl ? "#047857" : "#b45309",
        });
      }

      if (lcmOk) g.addEventListener("click", () => { slashed.add(i); render(); });
    });

    // Bottom status bar inside SVG (y = 172..194)
    S("rect", { x: 18, y: 172, width: SW - 36, height: 22, rx: 7, fill: allSlashed ? "#ecfdf5" : "#f8fafc", stroke: allSlashed ? "#059669" : "#cbd5e1", "stroke-width": 1.2 }, svg);
    T(svg, SW / 2, 187, allSlashed
      ? `All ${cfg.terms.length} terms cleared! Continue reading straight down below ↓`
      : lcmOk ? `Cancelled: ${slashed.size} / ${cfg.terms.length} terms — tap each dashed box or "Cancel All"`
      : `Denominators to clear: ${cfg.denomsLabel}`, {
      "text-anchor": "middle", "font-size": 11.2, "font-weight": 800,
      fill: allSlashed ? "#065f46" : "#475569",
    });

    // CONTINUOUS DOWNWARD EXTENSION — Stage 2 SVG above NEVER disappears!
    if (allSlashed) {
      flowSlot.append(stepFlowCard("Step 1 · Cleared", "Equation with ALL denominators removed:", "#2563eb", [
        tex(cfg.clearedTex),
      ]));

      if (!trapDone) {
        const box = H("div", { style: "padding:10px 14px;border-radius:12px;border:2px dashed #d97706;background:#fffbeb;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap" }, [
          H("span", { style: "font-size:12.8px;font-weight:800;color:#92400e" }, [cfg.trapPrompt]),
        ]);
        cfg.trapOpts.forEach((o) => {
          const b = H("button", { class: "x2-btn sm " + (trapWrong && o.id !== cfg.trapAns ? "coral" : "primary"), type: "button" }, [tex(o.tex)]);
          b.onclick = () => {
            if (o.id === cfg.trapAns) { trapDone = true; trapWrong = false; }
            else trapWrong = true;
            render();
          };
          box.append(b);
        });
        trapSlot.append(box);
      } else {
        flowSlot.append(stepFlowCard("Step 2 · Expand", cfg.expandLbl, "#7c3aed", [
          tex(cfg.expandedTex),
        ]));
      }

      if (transposed) {
        flowSlot.append(stepFlowCard("Step 3 · Transpose", `Move variables left & constants right (${cfg.transposeTag}):`, "#d97706", [
          tex(cfg.transposedTex),
        ]));
      }
      if (divided) {
        flowSlot.append(stepFlowCard("Step 4 · Solve", cfg.doneNote, "#059669", [
          tex(cfg.finalTex),
        ], "#ecfdf5"));
      }
    }

    // Controls
    if (!lcmOk) {
      ctrlSlot.append(H("b", { style: "font-size:12.5px" }, ["1. Pick L.C.M.:"]));
      cfg.lcmOpts.forEach((o) => {
        const b = H("button", { class: "x2-tile" + (lcmPick === o ? " bad" : ""), type: "button" }, [String(o)]);
        b.onclick = () => { lcmPick = o; render(); };
        ctrlSlot.append(b);
      });
    } else if (!allSlashed) {
      const bAll = H("button", { class: "x2-btn amb sm", type: "button" }, [`✂ Cancel All (×${cfg.lcmAns})`]);
      bAll.onclick = () => { cfg.terms.forEach((_, i) => slashed.add(i)); render(); };
      ctrlSlot.append(bAll);
    } else if (trapDone) {
      const tBtn = H("button", { class: "x2-btn sm " + (transposed ? "em" : "primary"), type: "button" }, [transposed ? `✓ Transposed` : `3. Transpose (${cfg.transposeTag})`]);
      tBtn.onclick = () => { transposed = true; render(); };
      const dBtn = H("button", { class: "x2-btn sm " + (divided ? "em" : "amb"), type: "button" }, [divided ? "✓ Simplified" : "4. Divide & Simplify"]);
      dBtn.onclick = () => { if (transposed) { divided = true; render(); } };
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Restart"]);
      rst.onclick = () => { lcmPick = null; slashed.clear(); trapDone = false; trapWrong = false; transposed = false; divided = false; render(); };
      ctrlSlot.append(tBtn, dBtn, rst);
    }

    const prog = (lcmOk ? 1 : 0) + (allSlashed ? 1 : 0) + (trapDone ? 1 : 0) + (transposed ? 1 : 0) + (divided ? 1 : 0);
    bannerSlot.replaceChildren(
      divided
        ? banner("done", `Complete step-by-step solution verified! ${cfg.doneNote}`, [tex(cfg.fullTex)], cfg.solvedTex)
        : banner((lcmPick && !lcmOk) || trapWrong ? "err" : "wait",
          lcmPick && !lcmOk ? `${lcmPick} is not divisible by all denominators (${cfg.denomsLabel})!`
            : trapWrong ? "Double-check the sign when expanding the minus bracket!"
            : !lcmOk ? `Choose the smallest common multiple of ${cfg.denomsLabel}!`
            : !allSlashed ? `Tap every dashed box above to cancel denominators with ×${cfg.lcmAns}!`
            : !trapDone ? "Pass the expansion check below to continue extending downward!"
            : !transposed ? "Click Transpose to move variable terms left & constants right!"
            : "Now divide both sides and reduce to lowest terms!",
          null, null, progressDots(prog, 5)),
    );
  }
  render();
  return root;
}

const q17 = () => fractionEquationLab({
  badge: "✂️ Cancel LCM", cls: "lab",
  prompt: ["Cancel denominators with ", tex("\\text{LCM}(2,5)=10"), " — watch every step extend straight down!"],
  denomsLabel: "2, 5", lcmOpts: [5, 7, 10, 20], lcmAns: 10,
  terms: [
    { op: "", num: "g", den: "2", quot: 5, resultLbl: "→ 5g" },
    { op: "=", num: "−2g", den: "5", quot: 2, resultLbl: "→ 2(−2g) = −4g" },
    { op: "+", num: "9", den: null, quot: 10, resultLbl: "→ 10 × 9 = 90" },
  ],
  clearedTex: "5g = -4g + 90",
  trapPrompt: "After ×10, what is the RHS (remember 10 × 9)?",
  trapOpts: [{ id: "a", tex: "-4g + 9" }, { id: "b", tex: "-4g + 90" }], trapAns: "b",
  expandLbl: "Every term multiplied by 10:",
  expandedTex: "5g = -4g + 90",
  transposeTag: "−4g → +4g",
  transposedTex: "5g + 4g = 90 \\implies 9g = 90",
  doneNote: "Check: 10/2 = 5, −20/5 + 9 = 5 ✓",
  finalTex: "g = \\dfrac{90}{9} = 10",
  fullTex: "5g = -4g + 90 \\implies 9g = 90 \\implies g = 10", solvedTex: "g = 10",
});

const q20 = () => fractionEquationLab({
  badge: "✂️ Cancel LCM", cls: "lab",
  prompt: ["Clear ", tex("7"), " and ", tex("3"), " with ", tex("\\text{LCM}=21"), " — dodge ", tex("-3(-4Q)"), " and keep every step visible!"],
  denomsLabel: "7, 3", lcmOpts: [7, 10, 21, 42], lcmAns: 21,
  terms: [
    { op: "", num: "3Q", den: null, quot: 21, resultLbl: "→ 63Q" },
    { op: "−", num: "11 − 4Q", den: "7", quot: 3, resultLbl: "→ −3(11 − 4Q)" },
    { op: "=", num: "4", den: null, quot: 21, resultLbl: "→ 84" },
    { op: "+", num: "5Q + 4", den: "3", quot: 7, resultLbl: "→ +7(5Q + 4)" },
  ],
  clearedTex: "63Q - 3(11 - 4Q) = 84 + 7(5Q + 4)",
  trapPrompt: "How does −3(11 − 4Q) expand?",
  trapOpts: [{ id: "a", tex: "-33 - 12Q" }, { id: "b", tex: "-33 + 12Q" }], trapAns: "b",
  expandLbl: "Expand (−3 × −4Q = +12Q) & group like terms:",
  expandedTex: "63Q - 33 + 12Q = 84 + 35Q + 28 \\implies 75Q - 33 = 35Q + 112",
  transposeTag: "35Q←, −33→",
  transposedTex: "75Q - 35Q = 112 + 33 \\implies 40Q = 145",
  doneNote: "Divide top and bottom by 5 to reduce!",
  finalTex: "Q = \\dfrac{145}{40} = \\dfrac{29}{8}",
  fullTex: "75Q - 33 = 35Q + 112 \\implies 40Q = 145 \\implies Q = \\dfrac{29}{8}", solvedTex: "Q = \\dfrac{29}{8}",
});

const q27 = () => fractionEquationLab({
  badge: "✂️ Cancel LCM", cls: "vio",
  prompt: ["Cancel ", tex("4, 3"), " using ", tex("\\text{LCM}=12"), " — watch ", tex("12\\cdot 2k = 24k"), " and every line below!"],
  denomsLabel: "4, 3", lcmOpts: [4, 7, 12, 24], lcmAns: 12,
  terms: [
    { op: "", num: "2k", den: null, quot: 12, resultLbl: "→ 12×2k = 24k" },
    { op: "+", num: "3(k−7)", den: "4", quot: 3, resultLbl: "→ 9(k − 7)" },
    { op: "=", num: "−5(k+4)", den: "3", quot: 4, resultLbl: "→ −20(k + 4)" },
  ],
  clearedTex: "24k + 9(k - 7) = -20(k + 4)",
  trapPrompt: "Remember 12 × 2k! Which cleared equation is right?",
  trapOpts: [{ id: "a", tex: "2k + 9(k-7) = -20(k+4)" }, { id: "b", tex: "24k + 9(k-7) = -20(k+4)" }], trapAns: "b",
  expandLbl: "Expand both sides & combine 24k + 9k:",
  expandedTex: "24k + 9k - 63 = -20k - 80 \\implies 33k - 63 = -20k - 80",
  transposeTag: "−20k←, −63→",
  transposedTex: "33k + 20k = -80 + 63 \\implies 53k = -17",
  doneNote: "53 is prime, so this fraction is fully reduced!",
  finalTex: "k = -\\dfrac{17}{53}",
  fullTex: "33k - 63 = -20k - 80 \\implies 53k = -17 \\implies k = -\\dfrac{17}{53}", solvedTex: "k = -\\dfrac{17}{53}",
});

const q30 = () => fractionEquationLab({
  badge: "✂️ Cancel LCM", cls: "cut",
  prompt: ["Cancel ", tex("8, 6, 2"), " with ", tex("\\text{LCM}=24"), ", keep the slashes visible above, and follow every step down to ", tex("m"), "!"],
  denomsLabel: "8, 6, 2", lcmOpts: [8, 12, 24, 48], lcmAns: 24,
  terms: [
    { op: "", num: "45m − 18", den: "8", quot: 3, resultLbl: "→ 3(45m − 18)" },
    { op: "=", num: "m − 3", den: "6", quot: 4, resultLbl: "→ 4(m − 3)" },
    { op: "−", num: "2m − 9", den: "2", quot: 12, resultLbl: "→ −12(2m − 9)" },
  ],
  clearedTex: "3(45m - 18) = 4(m - 3) - 12(2m - 9)",
  trapPrompt: "How does −12(2m − 9) expand?",
  trapOpts: [{ id: "a", tex: "-24m - 108" }, { id: "b", tex: "-24m + 108" }], trapAns: "b",
  expandLbl: "Expand (−12 × −9 = +108) & group like terms:",
  expandedTex: "135m - 54 = 4m - 12 - 24m + 108 \\implies 135m - 54 = -20m + 96",
  transposeTag: "−20m←, −54→",
  transposedTex: "135m + 20m = 96 + 54 \\implies 155m = 150",
  doneNote: "Divide top and bottom by 5 to reduce!",
  finalTex: "m = \\dfrac{150}{155} = \\dfrac{30}{31}",
  fullTex: "135m - 54 = -20m + 96 \\implies 155m = 150 \\implies m = \\dfrac{30}{31}", solvedTex: "m = \\dfrac{30}{31}",
});

/* ── Q26: Persistent Cross-Multiply SVG + Continuous Downward Step Stack ── */
function q26() {
  const { root, stage } = shell("✕ Cross Multiply", "match", [
    "Simplify both denominators, draw BOTH ", H("b", {}, ["cross arrows (✕)"]),
    ", and follow the full solution straight down below!",
  ]);
  const svg = scene(SW, 232); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const ctrlSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, flowSlot, ctrlSlot, bannerSlot);

  let dL = false, dR = false, c1 = false, c2 = false, exp = false, solved = false;

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    ctrlSlot.replaceChildren();
    addArrowDef(svg, "q26-blue", "#2563eb");
    addArrowDef(svg, "q26-coral", "#e11d48");

    const lx = 186, rx = 474, numY = 58, barY = 92, denY = 128;

    if (c1) {
      S("ellipse", { cx: lx, cy: numY - 5, rx: 30, ry: 22, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.4 }, svg);
      S("ellipse", { cx: rx, cy: denY - 5, rx: 64, ry: 22, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.4 }, svg);
      S("line", { x1: lx + 30, y1: numY + 6, x2: rx - 62, y2: denY - 12, stroke: "#2563eb", "stroke-width": 4.2, "marker-end": "url(#q26-blue)" }, svg);
    }
    if (c2) {
      S("ellipse", { cx: rx, cy: numY - 5, rx: 30, ry: 22, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2.4 }, svg);
      S("ellipse", { cx: lx, cy: denY - 5, rx: 64, ry: 22, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2.4 }, svg);
      S("line", { x1: rx - 30, y1: numY + 6, x2: lx + 62, y2: denY - 12, stroke: "#e11d48", "stroke-width": 4.2, "marker-end": "url(#q26-coral)" }, svg);
    }

    if (c1 && c2) {
      S("circle", { cx: SW / 2, cy: 90, r: 16, fill: "#0f172a" }, svg);
      T(svg, SW / 2, 96, "✕", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#fbbf24" });
    } else {
      T(svg, SW / 2, barY + 8, "=", { "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: "#0f172a" });
    }

    T(svg, lx, numY + 4, "3", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: c1 ? "#1d4ed8" : "#0f172a" });
    S("line", { x1: lx - 96, y1: barY, x2: lx + 96, y2: barY, stroke: "#0f172a", "stroke-width": 3 }, svg);
    if (!dL) {
      S("rect", { x: lx - 92, y: denY - 24, width: 184, height: 34, rx: 9, fill: "#fffbeb", stroke: "#d97706", "stroke-width": 1.8, "stroke-dasharray": "4,3", style: "cursor:pointer" }, svg)
        .addEventListener("click", () => { dL = true; render(); });
    }
    T(svg, lx, denY + 1, dL ? "9t − 12" : "t − 4(3 − 2t)", {
      "text-anchor": "middle", "font-size": dL ? 21 : 17.5, "font-weight": 800,
      fill: c2 ? "#be123c" : dL ? "#047857" : "#92400e",
    });

    T(svg, rx, numY + 4, "4", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: c2 ? "#be123c" : "#0f172a" });
    S("line", { x1: rx - 96, y1: barY, x2: rx + 96, y2: barY, stroke: "#0f172a", "stroke-width": 3 }, svg);
    if (!dR) {
      S("rect", { x: rx - 92, y: denY - 24, width: 184, height: 34, rx: 9, fill: "#fffbeb", stroke: "#d97706", "stroke-width": 1.8, "stroke-dasharray": "4,3", style: "cursor:pointer" }, svg)
        .addEventListener("click", () => { dR = true; render(); });
    }
    T(svg, rx, denY + 1, dR ? "7t + 35" : "7(t + 5)", {
      "text-anchor": "middle", "font-size": dR ? 21 : 19, "font-weight": 800,
      fill: c1 ? "#1d4ed8" : dR ? "#047857" : "#92400e",
    });

    // Permanent cross-product cards (NEVER overwritten!)
    S("rect", { x: 46, y: 168, width: 250, height: 52, rx: 12, fill: c1 ? "#eff6ff" : "#f8fafc", stroke: c1 ? "#2563eb" : "#cbd5e1", "stroke-width": 2.2 }, svg);
    T(svg, 171, 187, "BLUE CROSS (LHS)", { "text-anchor": "middle", "font-size": 10, "font-weight": 800, fill: c1 ? "#2563eb" : "#94a3b8" });
    T(svg, 171, 209, c1 ? "3(7t + 35)" : "—", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: c1 ? "#1d4ed8" : "#cbd5e1" });
    T(svg, SW / 2, 201, "=", { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#0f172a" });
    S("rect", { x: SW - 296, y: 168, width: 250, height: 52, rx: 12, fill: c2 ? "#fff1f2" : "#f8fafc", stroke: c2 ? "#e11d48" : "#cbd5e1", "stroke-width": 2.2 }, svg);
    T(svg, SW - 171, 187, "CORAL CROSS (RHS)", { "text-anchor": "middle", "font-size": 10, "font-weight": 800, fill: c2 ? "#e11d48" : "#94a3b8" });
    T(svg, SW - 171, 209, c2 ? "4(9t − 12)" : "—", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: c2 ? "#be123c" : "#cbd5e1" });

    // Continuous downward steps below SVG
    if (dL && dR) {
      flowSlot.append(stepFlowCard("Step 1 · Denoms", "Expanded both denominators:", "#d97706", [
        tex("t - 12 + 8t = 9t - 12,\\qquad 7(t+5) = 7t + 35"),
      ]));
    }
    if (c1 && c2) {
      flowSlot.append(stepFlowCard("Step 2 · Cross", "Cross-multiply diagonally:", "#2563eb", [
        tex("\\color{#2563eb}{3(7t + 35)} = \\color{#e11d48}{4(9t - 12)}"),
      ]));
    }
    if (exp) {
      flowSlot.append(stepFlowCard("Step 3 · Expand", "Expand both brackets:", "#7c3aed", [
        tex("21t + 105 = 36t - 48"),
      ]));
    }
    if (solved) {
      flowSlot.append(stepFlowCard("Step 4 · Transpose", "Move 21t right & −48 left:", "#d97706", [
        tex("105 + 48 = 36t - 21t \\implies 153 = 15t"),
      ]));
      flowSlot.append(stepFlowCard("Step 5 · Reduce", "Divide by 15, then simplify by ÷3:", "#059669", [
        tex("t = \\dfrac{153}{15} = \\dfrac{51}{5}"),
      ], "#ecfdf5"));
    }

    if (!(dL && dR)) {
      const bL = H("button", { class: "x2-btn sm " + (dL ? "em" : "amb"), type: "button" }, [dL ? "✓ t−12+8t = 9t−12" : "1a. Expand Left Denom"]);
      bL.onclick = () => { dL = true; render(); };
      const bR = H("button", { class: "x2-btn sm " + (dR ? "em" : "amb"), type: "button" }, [dR ? "✓ 7t + 35" : "1b. Expand Right Denom"]);
      bR.onclick = () => { dR = true; render(); };
      ctrlSlot.append(bL, bR);
    } else if (!(c1 && c2)) {
      const bc1 = H("button", { class: "x2-btn sm " + (c1 ? "em" : "primary"), type: "button" }, [c1 ? "✓ 3(7t + 35)" : "↘ Cross 1: 3 × (7t + 35)"]);
      bc1.onclick = () => { c1 = true; render(); };
      const bc2 = H("button", { class: "x2-btn sm " + (c2 ? "em" : "coral"), type: "button" }, [c2 ? "✓ 4(9t − 12)" : "↙ Cross 2: 4 × (9t − 12)"]);
      bc2.onclick = () => { c2 = true; render(); };
      ctrlSlot.append(bc1, bc2);
    } else {
      const bExp = H("button", { class: "x2-btn sm " + (exp ? "em" : "primary"), type: "button" }, [exp ? "✓ Expanded" : "3. Expand Both Sides"]);
      bExp.onclick = () => { exp = true; render(); };
      const bSol = H("button", { class: "x2-btn sm " + (solved ? "em" : "amb"), type: "button" }, [solved ? "✓ Solved" : "4. Transpose & ÷15 (then ÷3)"]);
      bSol.onclick = () => { if (exp) { solved = true; render(); } };
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset"]);
      rst.onclick = () => { dL = dR = c1 = c2 = exp = solved = false; render(); };
      ctrlSlot.append(bExp, bSol, rst);
    }

    const done = (dL ? 1 : 0) + (dR ? 1 : 0) + (c1 ? 1 : 0) + (c2 ? 1 : 0) + (exp ? 1 : 0) + (solved ? 1 : 0);
    bannerSlot.replaceChildren(
      solved
        ? banner("done", "Cross-multiplied & fully reduced! 153 ÷ 3 = 51, 15 ÷ 3 = 5:", [
            tex("3(7t+35)=4(9t-12) \\implies 153=15t \\implies t=\\dfrac{51}{5}"),
          ], "t = \\dfrac{51}{5}")
        : banner("wait", !(dL && dR) ? "First expand BOTH denominators (watch −4 × −2t = +8t on the left)!"
          : !(c1 && c2) ? "Tap BOTH cross buttons to draw the blue & coral ✕ diagonal arrows!"
          : !exp ? "Now expand 3(7t+35) and 4(9t−12)!"
          : "Move 21t right & −48 left to get 153 = 15t, then reduce by ÷3!",
          null, null, progressDots(done, 6)),
    );
  }
  render();
  return root;
}

/* ── Q28: Denominator Target Radar + Continuous Algebraic Swap Flow ── */
function q28() {
  const { root, stage } = shell("🎯 Denom Radar", "lab", [
    "Slide ", tex("x"), " to align ", tex("\\tfrac{21}{x} + 5"), " with target ", tex("3"),
    ", then extend the algebra steps straight down below!",
  ]);
  const svg = scene(SW, 138); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Value x", -14, -2, -7, 0.5, "");
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, flowSlot, btnSlot, bannerSlot);

  let sub5 = false, swapped = false;

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();

    const x = xSl.get(), lhs = 21 / x + 5, hit = Math.abs(lhs - 3) < 0.001;
    const X = (v) => 60 + Math.max(0, Math.min(1, (v + 6) / 10)) * (SW - 120);

    S("line", { x1: 60, y1: 52, x2: SW - 60, y2: 52, stroke: "#e2e8f0", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    S("line", { x1: 60, y1: 98, x2: SW - 60, y2: 98, stroke: "#e2e8f0", "stroke-width": 10, "stroke-linecap": "round" }, svg);
    S("line", { x1: X(3), y1: 28, x2: X(3), y2: 118, stroke: hit ? "#059669" : "#e11d48", "stroke-width": 2.6, "stroke-dasharray": "5,4" }, svg);
    S("circle", { cx: X(lhs), cy: 52, r: 11, fill: hit ? "#059669" : "#2563eb", stroke: "#fff", "stroke-width": 2.8 }, svg);
    S("circle", { cx: X(3), cy: 98, r: 11, fill: "#e11d48", stroke: "#fff", "stroke-width": 2.8 }, svg);
    T(svg, X(lhs), 28, `LHS = ${fmt(lhs, 2)}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: hit ? "#047857" : "#1d4ed8" });
    T(svg, X(3), 124, "Target = 3", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#be123c" });

    if (sub5) {
      flowSlot.append(stepFlowCard("Step 1", "Subtract 5 from both sides:", "#2563eb", [
        tex("\\dfrac{21}{x} + 5 = 3 \\implies \\dfrac{21}{x} = 3 - 5 = -2"),
      ]));
    }
    if (swapped) {
      flowSlot.append(stepFlowCard("Step 2 · Swap", "Swap x and −2 diagonally:", "#059669", [
        tex("x \\leftrightarrow -2 \\implies x = \\dfrac{21}{-2} = -\\dfrac{21}{2} = -10.5"),
      ], "#ecfdf5"));
    }

    const b1 = H("button", { class: "x2-btn sm " + (sub5 ? "em" : "primary"), type: "button" }, sub5 ? ["✓ ", tex("\\tfrac{21}{x} = -2")] : ["1. Subtract 5 (", tex("\\tfrac{21}{x} = -2"), ")"]);
    b1.onclick = () => { sub5 = true; render(); };
    const b2 = H("button", { class: "x2-btn sm " + (swapped ? "em" : "amb"), type: "button" }, swapped ? ["✓ ", tex("x = -\\tfrac{21}{2}")] : ["2. Swap ", tex("x \\leftrightarrow -2")]);
    b2.onclick = () => { if (sub5) { swapped = true; xSl.set(-10.5); render(); } };
    btnSlot.append(b1, b2);

    bannerSlot.replaceChildren(
      hit || swapped
        ? banner("done", "Bullseye! Both radar and algebra give −10.5:", [tex("\\dfrac{21}{x} = -2 \\implies x = -\\dfrac{21}{2}")], "x = -\\dfrac{21}{2}")
        : banner("wait", "Slide x until the blue dot lines up straight over Target = 3, or solve step-by-step!", null, null),
    );
  }
  xSl.on(render); render();
  return root;
}

/* ── Q31: Persistent 2×2 FOIL Grid + Downward Slash 7x² SVG + Linear Solve ── */
function q31() {
  const { root, stage } = shell("⚡ FOIL & Zap x²", "cut", [
    "Fill the ", H("b", {}, ["2×2 FOIL grid"]), " — it stays above while the ",
    tex("7x^2"), " slash diagram & solve steps extend downward!",
  ]);
  const svg1 = scene(SW, 198); svg1.classList.add("x2-svg");
  const canvas1 = H("div", { class: "x2-canvas" }, [svg1]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas1, flowSlot, btnSlot, bannerSlot);

  const cells = [false, false, false, false];
  let rhsExp = false, zapped = false, solved = false;

  function render() {
    clear(svg1);
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();

    // Permanent 2x2 FOIL Grid + RHS Distribution SVG
    T(svg1, 186, 22, "LHS: (x − 8)(7x + 4) — tap each box!", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
    T(svg1, 138, 44, "7x", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    T(svg1, 246, 44, "+4", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    T(svg1, 68, 86, "x", { "text-anchor": "end", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    T(svg1, 68, 152, "−8", { "text-anchor": "end", "font-size": 15, "font-weight": 800, fill: "#0f172a" });

    const cMeta = [
      { x: 84, y: 54, lbl: "7x²", fill: "#ede9fe", st: "#7c3aed" },
      { x: 192, y: 54, lbl: "+4x", fill: "#dbeafe", st: "#2563eb" },
      { x: 84, y: 120, lbl: "−56x", fill: "#dbeafe", st: "#2563eb" },
      { x: 192, y: 120, lbl: "−32", fill: "#fef3c7", st: "#d97706" },
    ];
    cMeta.forEach((cm, i) => {
      const g = S("g", { style: "cursor:pointer" }, svg1);
      S("rect", { x: cm.x, y: cm.y, width: 102, height: 58, rx: 10, fill: cells[i] ? cm.fill : "#f8fafc", stroke: cells[i] ? cm.st : "#94a3b8", "stroke-width": 2.4, "stroke-dasharray": cells[i] ? "" : "4,3" }, g);
      T(g, cm.x + 51, cm.y + 35, cells[i] ? cm.lbl : "?", { "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: cells[i] ? cm.st : "#94a3b8" });
      g.addEventListener("click", () => { cells[i] = true; render(); });
    });

    T(svg1, 490, 22, "RHS: 7(x² − 5x − 1) + 9", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#b45309" });
    const rG = S("g", { style: "cursor:pointer" }, svg1);
    S("rect", { x: 344, y: 54, width: 292, height: 124, rx: 12, fill: rhsExp ? "#fffbeb" : "#f8fafc", stroke: rhsExp ? "#d97706" : "#94a3b8", "stroke-width": 2.4, "stroke-dasharray": rhsExp ? "" : "5,3" }, rG);
    if (rhsExp) {
      T(rG, 490, 96, "7x² − 35x − 7 + 9", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#92400e" });
      T(rG, 490, 124, "↓", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#d97706" });
      T(rG, 490, 152, "7x² − 35x + 2", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#047857" });
    } else {
      T(rG, 490, 118, "Tap to distribute 7 & combine −7 + 9", { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#64748b" });
    }
    rG.addEventListener("click", () => { rhsExp = true; render(); });

    const allCells = cells.every(Boolean);
    if (allCells && rhsExp) {
      // Append Step 2: clickable 7x² diagonal slash SVG right below FOIL grid!
      const svg2 = scene(SW, 96); svg2.classList.add("x2-svg");
      T(svg2, SW / 2, 20, zapped ? "BOTH 7x² blocks cancelled (−7x² each side)!" : "Tap either glowing 7x² block to slash it off BOTH sides!", {
        "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: zapped ? "#047857" : "#6d28d9",
      });
      const zap = () => { zapped = true; render(); };
      [96, 388].forEach((x) => {
        const g = S("g", { style: "cursor:pointer" }, svg2);
        S("rect", { x: x - 44, y: 34, width: 88, height: 48, rx: 11, fill: zapped ? "#f1f5f9" : "#ede9fe", stroke: zapped ? "#cbd5e1" : "#7c3aed", "stroke-width": 2.6 }, g);
        T(g, x, 65, "7x²", { "text-anchor": "middle", "font-size": 23, "font-weight": 800, fill: zapped ? "#94a3b8" : "#6d28d9" });
        if (zapped) drawSlash(g, x, 61, 28, "#e11d48", 3.8);
        g.addEventListener("click", zap);
      });
      T(svg2, 214, 65, "− 52x − 32", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#0f172a" });
      T(svg2, 314, 65, "=", { "text-anchor": "middle", "font-size": 25, "font-weight": 800, fill: "#0f172a" });
      T(svg2, 514, 65, "− 35x + 2", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#0f172a" });

      flowSlot.append(stepFlowCard("Step 2 · Cancel 7x²", "Combined both sides (4x − 56x = −52x):", "#7c3aed", [svg2]));
    }
    if (zapped) {
      flowSlot.append(stepFlowCard("Step 3 · Linear", "Equation after −7x² on both sides:", "#2563eb", [
        tex("-52x - 32 = -35x + 2"),
      ]));
    }
    if (solved) {
      flowSlot.append(stepFlowCard("Step 4 · Solve", "Transpose & divide by −17:", "#059669", [
        tex("-52x + 35x = 2 + 32 \\implies -17x = 34 \\implies x = -2"),
      ], "#ecfdf5"));
    }

    if (!(allCells && rhsExp)) {
      const bAll = H("button", { class: "x2-btn sm amb", type: "button" }, ["Expand Both Sides"]);
      bAll.onclick = () => { cells.fill(true); rhsExp = true; render(); };
      btnSlot.append(bAll);
    } else {
      const bz = H("button", { class: "x2-btn sm " + (zapped ? "em" : "coral"), type: "button" }, [zapped ? "✓ 7x² Cancelled" : "✂ Slash Both 7x²"]);
      bz.onclick = () => { zapped = true; render(); };
      const bs = H("button", { class: "x2-btn sm " + (solved ? "em" : "primary"), type: "button" }, [solved ? "✓ Solved x = −2" : "Transpose & ÷(−17)"]);
      bs.onclick = () => { if (zapped) { solved = true; render(); } };
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset"]);
      rst.onclick = () => { cells.fill(false); rhsExp = false; zapped = false; solved = false; render(); };
      btnSlot.append(bz, bs, rst);
    }

    bannerSlot.replaceChildren(
      solved
        ? banner("done", "Quadratic term vanished! Linear equation solved:", [
            tex("-52x - 32 = -35x + 2 \\implies -17x = 34 \\implies x = -2"),
          ], "x = -2")
        : banner("wait", !(allCells && rhsExp) ? "Fill all 4 FOIL boxes and expand RHS (or click Expand Both Sides)!"
          : !zapped ? "Now slash the matching 7x² blocks from both sides!"
          : "Transpose −35x left and −32 right, then divide by −17!",
          null, null, progressDots(cells.filter(Boolean).length + (rhsExp ? 1 : 0) + (zapped ? 1 : 0) + (solved ? 1 : 0), 7)),
    );
  }
  render();
  return root;
}

/* ── Q34: ALL 4 SURGICAL ZONES STACKED VERTICALLY (NEVER wipes Zone 1 or Zone 2!) ── */
function q34() {
  const { root, stage } = shell("🔬 Zone Dissector", "vio", [
    "Every cleared zone stays visible above while the next zone ",
    H("b", {}, ["extends straight downward"]), " — zero jump-cuts, zero skipped slashes!",
  ]);
  const topBar = H("div", { style: "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:7px 12px;text-align:center;font-size:14.5px" }, [
    H("span", { style: "font-weight:800;font-size:11px;color:#64748b;margin-right:8px;text-transform:uppercase" }, ["Original"]),
    tex("\\dfrac{2}{3}\\left[\\dfrac{x}{2} - 6\\left(\\dfrac{1-x}{2} + \\dfrac{2x}{3}\\right)\\right] = \\dfrac{x}{6} - 5"),
  ]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(topBar, flowSlot, btnSlot, bannerSlot);

  let z = 0, warn = "";
  function go(step, w) {
    if (z === step - 1) { z = step; warn = ""; }
    else if (step > z + 1) warn = w;
    render();
  }

  function buildZone1Svg(slashed) {
    const svg = scene(SW, 100); svg.classList.add("x2-svg");
    T(svg, SW / 2, 18, slashed ? "Cancelled: 6 ÷ 2 = 3  and  6 ÷ 3 = 2  (watch minus outside!)" : "Distribute 6 across both fractions inside ( ):", {
      "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: slashed ? "#065f46" : "#92400e",
    });

    // 6 * (1-x)/2
    if (slashed) {
      S("rect", { x: 86, y: 26, width: 28, height: 18, rx: 5, fill: "#059669" }, svg);
      T(svg, 100, 39, "3", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    }
    T(svg, 100, 68, "6", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: slashed ? "#94a3b8" : "#d97706" });
    T(svg, 118, 68, "·", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#64748b" });
    T(svg, 154, 58, "1 − x", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    S("line", { x1: 126, y1: 66, x2: 182, y2: 66, stroke: "#0f172a", "stroke-width": 2.2 }, svg);
    T(svg, 154, 88, "2", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: slashed ? "#94a3b8" : "#e11d48" });
    if (slashed) { drawSlash(svg, 100, 64, 11, "#e11d48", 2.8); drawSlash(svg, 154, 84, 10, "#e11d48", 2.8); }

    T(svg, 204, 68, "+", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#475569" });

    // 6 * (2x)/3
    if (slashed) {
      S("rect", { x: 222, y: 26, width: 28, height: 18, rx: 5, fill: "#059669" }, svg);
      T(svg, 236, 39, "2", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    }
    T(svg, 236, 68, "6", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: slashed ? "#94a3b8" : "#d97706" });
    T(svg, 254, 68, "·", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#64748b" });
    T(svg, 282, 58, "2x", { "text-anchor": "middle", "font-size": 15.5, "font-weight": 800, fill: "#0f172a" });
    S("line", { x1: 262, y1: 66, x2: 302, y2: 66, stroke: "#0f172a", "stroke-width": 2.2 }, svg);
    T(svg, 282, 88, "3", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: slashed ? "#94a3b8" : "#e11d48" });
    if (slashed) { drawSlash(svg, 236, 64, 11, "#e11d48", 2.8); drawSlash(svg, 282, 84, 10, "#e11d48", 2.8); }

    if (slashed) {
      T(svg, 330, 68, "=", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#0f172a" });
      T(svg, 492, 60, "3(1 − x) + 4x  =  3 + x", { "text-anchor": "middle", "font-size": 15.5, "font-weight": 800, fill: "#047857" });
      T(svg, 492, 84, "With minus outside:  −(3 + x) = −3 − x", { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#be123c" });
    } else {
      T(svg, 480, 68, "← Click 'Zone 1: Slash 6' below!", { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#b45309" });
    }
    return svg;
  }

  function buildZone3Svg() {
    const svg = scene(SW, 96); svg.classList.add("x2-svg");
    T(svg, SW / 2, 18, "Multiply BOTH sides by 6 — slash 6 ÷ 3 = 2 (×2 = 4)  and  6 ÷ 6 = 1:", {
      "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#6d28d9",
    });

    // LHS: 6 * 2/3
    S("rect", { x: 82, y: 26, width: 28, height: 18, rx: 5, fill: "#059669" }, svg);
    T(svg, 96, 39, "2", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    T(svg, 96, 68, "6", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#94a3b8" });
    drawSlash(svg, 96, 64, 10, "#e11d48", 2.8);
    T(svg, 114, 68, "·", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#64748b" });
    T(svg, 134, 58, "2", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    S("line", { x1: 120, y1: 66, x2: 148, y2: 66, stroke: "#0f172a", "stroke-width": 2.2 }, svg);
    T(svg, 134, 86, "3", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#94a3b8" });
    drawSlash(svg, 134, 82, 9, "#e11d48", 2.8);
    // Stacked [ -x/2 - 3 ]
    T(svg, 166, 68, "[ −", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: "#0f172a" });
    T(svg, 190, 58, "x", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    S("line", { x1: 180, y1: 65, x2: 200, y2: 65, stroke: "#0f172a", "stroke-width": 2 }, svg);
    T(svg, 190, 82, "2", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
    T(svg, 224, 68, "− 3 ]", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: "#0f172a" });

    T(svg, 294, 68, "=", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#0f172a" });

    // RHS: 6 * x/6 - 6*5
    S("rect", { x: 320, y: 26, width: 28, height: 18, rx: 5, fill: "#059669" }, svg);
    T(svg, 334, 39, "1", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    T(svg, 334, 68, "6", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#94a3b8" });
    drawSlash(svg, 334, 64, 10, "#e11d48", 2.8);
    T(svg, 352, 68, "·", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#64748b" });
    T(svg, 372, 58, "x", { "text-anchor": "middle", "font-size": 15.5, "font-weight": 800, fill: "#0f172a" });
    S("line", { x1: 358, y1: 66, x2: 386, y2: 66, stroke: "#0f172a", "stroke-width": 2.2 }, svg);
    T(svg, 372, 86, "6", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#94a3b8" });
    drawSlash(svg, 372, 82, 9, "#e11d48", 2.8);
    T(svg, 468, 68, "− 6 × 5", { "text-anchor": "middle", "font-size": 17.5, "font-weight": 800, fill: "#0f172a" });
    return svg;
  }

  function render() {
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();

    // ALWAYS keep Zone 1 SVG visible at top!
    flowSlot.append(stepFlowCard("Zone 1 · Inner ( )", z >= 1 ? "Slashed & simplified ✓" : "Start inside the innermost bracket:", z >= 1 ? "#059669" : "#d97706", [
      buildZone1Svg(z >= 1),
      ...(z >= 1 ? [H("div", { style: "width:100%;text-align:center;font-size:14px;padding-top:4px;border-top:1px dashed #cbd5e1" }, [tex("\\dfrac{2}{3}\\left[\\dfrac{x}{2} - 3 - x\\right] = \\dfrac{x}{6} - 5")])] : []),
    ], z >= 1 ? "#f0fdf4" : "#fffbeb"));

    if (z >= 2) {
      flowSlot.append(stepFlowCard("Zone 2 · Middle [ ]", ["Combine like terms ", tex("\\tfrac{x}{2} - x = -\\tfrac{x}{2}"), ":"], "#2563eb", [
        tex("\\dfrac{x}{2} - x = -\\dfrac{x}{2} \\implies \\dfrac{2}{3}\\left[-\\dfrac{x}{2} - 3\\right] = \\dfrac{x}{6} - 5"),
      ]));
    }
    if (z >= 3) {
      flowSlot.append(stepFlowCard("Zone 3 · Outer ×6", "Cancel denominators 3 and 6 with ×6:", "#7c3aed", [
        buildZone3Svg(),
        H("div", { style: "width:100%;text-align:center;font-size:14.5px;padding-top:4px;border-top:1px dashed #cbd5e1" }, [tex("4\\left(-\\dfrac{x}{2} - 3\\right) = x - 30 \\implies -2x - 12 = x - 30")]),
      ]));
    }
    if (z >= 4) {
      flowSlot.append(stepFlowCard("Zone 4 · Solve", "Transpose & divide (Check: LHS = −4 = RHS ✓):", "#059669", [
        tex("-2x - x = -30 + 12 \\implies -3x = -18 \\implies x = 6"),
      ], "#ecfdf5"));
    }

    const buttons = [
      { n: 1, lbl: ["Zone 1: Slash 6"], col: "amb", w: "" },
      { n: 2, lbl: ["Zone 2: ", tex("\\tfrac{x}{2}-x")], col: "primary", w: "Clear Zone 1 (innermost 6) first!" },
      { n: 3, lbl: ["Zone 3: ×6 Slash"], col: "coral", w: "Simplify Zone 2 [ ] first!" },
      { n: 4, lbl: ["Zone 4: Solve for ", tex("x")], col: "em", w: "Multiply both sides by 6 first!" },
    ];
    buttons.forEach((bt) => {
      const done = z >= bt.n;
      const el = H("button", { class: "x2-btn sm " + (done ? "em" : z === bt.n - 1 ? bt.col : ""), type: "button", style: "display:inline-flex;align-items:center;gap:4px" }, done ? ["✓ ", ...bt.lbl] : bt.lbl);
      el.onclick = () => go(bt.n, bt.w);
      btnSlot.append(el);
    });
    if (z === 4) {
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset"]);
      rst.onclick = () => { z = 0; warn = ""; render(); };
      btnSlot.append(rst);
    }

    bannerSlot.replaceChildren(
      z === 4
        ? banner("done", "All 4 zones chained continuously! Check at x = 6: LHS = −4, RHS = −4 ✓", [
            tex("-2x - 12 = x - 30 \\implies -3x = -18 \\implies x = 6"),
          ], "x = 6")
        : banner(warn ? "err" : "wait", warn || "Tap each zone in order — every previous step stays visible above!", null, null, progressDots(z, 4)),
    );
  }
  render();
  return root;
}

/* ── Q39: Persistent Crates SVG + Continuous Downward Step Stack ── */
function q39() {
  const { root, stage } = shell("📦 Sub Magic Box", "match", [
    "Pack the repeated chunk ", tex("(x - 9)"), " inside box ", tex("u"),
    ", keeping every substitution line stacked below!",
  ]);
  let mode = "a", stA = 0, stB = 0;
  const bar = segBar([["a", "(a) Pack (x−9) into u"], ["b", "(b) Reuse u = 11"]], "a", (v) => { mode = v; render(); });
  const svg = scene(SW, 96); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, flowSlot, btnSlot, bannerSlot);

  function crate(parent, x, y, w, lbl, packed) {
    S("rect", { x: x - w / 2, y: y - 20, width: w, height: 40, rx: 9, fill: packed ? "#dbeafe" : "#fffbeb", stroke: packed ? "#2563eb" : "#d97706", "stroke-width": 2.2 }, parent);
    T(parent, x, y + 6, lbl, { "text-anchor": "middle", "font-size": packed ? 17 : 13, "font-weight": 800, fill: packed ? "#1d4ed8" : "#92400e" });
  }

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();

    if (mode === "a") {
      canvas.replaceChildren(svg);
      // Permanent top crates SVG
      crate(svg, 78, 48, 86, "4(x−9)", false); T(svg, 130, 54, "+", { "text-anchor": "middle", "font-size": 19, "font-weight": 800 });
      crate(svg, 184, 48, 86, "3(x−9)", false); T(svg, 236, 54, "+", { "text-anchor": "middle", "font-size": 19, "font-weight": 800 });
      crate(svg, 290, 48, 86, "2(x−9)", false); T(svg, 342, 54, "+", { "text-anchor": "middle", "font-size": 19, "font-weight": 800 });
      crate(svg, 392, 48, 76, "(x−9)", false); T(svg, 444, 54, "=", { "text-anchor": "middle", "font-size": 21, "font-weight": 800 });
      T(svg, 482, 54, "55 +", { "text-anchor": "middle", "font-size": 18, "font-weight": 800 });
      crate(svg, 568, 48, 86, "5(x−9)", false);

      if (stA >= 1) {
        flowSlot.append(stepFlowCard("Step 1 · Pack", "Let u = (x − 9):", "#2563eb", [
          tex("4u + 3u + 2u + u = 55 + 5u \\implies 10u = 55 + 5u"),
        ]));
      }
      if (stA >= 2) {
        const s2 = scene(SW, 56); s2.classList.add("x2-svg");
        T(s2, 220, 34, "10u − 5u  =  55  +  5u", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#0f172a" });
        drawSlash(s2, 314, 30, 16, "#e11d48", 3.2);
        T(s2, 468, 34, "⇒  5u = 55  ⇒  u = 11", { "text-anchor": "middle", "font-size": 19, "font-weight": 800, fill: "#047857" });
        flowSlot.append(stepFlowCard("Step 2 · Cancel 5u", "Subtract 5u from both sides:", "#d97706", [s2]));
      }
      if (stA >= 3) {
        flowSlot.append(stepFlowCard("Step 3 · Unpack", "Replace u back with (x − 9):", "#059669", [
          tex("x - 9 = 11 \\implies x = 20"),
        ], "#ecfdf5"));
      }

      const b1 = H("button", { class: "x2-btn sm " + (stA >= 1 ? "em" : "amb"), type: "button" }, [stA >= 1 ? "✓ Packed as u" : "1. Pack (x−9) into u"]);
      b1.onclick = () => { stA = Math.max(stA, 1); render(); };
      const b2 = H("button", { class: "x2-btn sm " + (stA >= 2 ? "em" : "primary"), type: "button" }, [stA >= 2 ? "✓ 5u Cancelled" : "2. Combine & −5u"]);
      b2.onclick = () => { if (stA >= 1) { stA = Math.max(stA, 2); render(); } };
      const b3 = H("button", { class: "x2-btn sm " + (stA >= 3 ? "em" : "coral"), type: "button" }, [stA >= 3 ? "✓ x = 20" : "3. Unpack u = 11"]);
      b3.onclick = () => { if (stA >= 2) { stA = 3; render(); } };
      btnSlot.append(b1, b2, b3);
      bannerSlot.replaceChildren(
        stA === 3
          ? banner("done", "Part (a) solved by substitution!", [tex("5u = 55 \\implies u = 11 \\implies x - 9 = 11 \\implies x = 20")], "x = 20")
          : banner("wait", "Follow steps 1 → 2 → 3 — all steps stay stacked above!", null, null, progressDots(stA, 3)),
      );
    } else {
      canvas.replaceChildren(H("div", { style: "display:flex;align-items:center;justify-content:center;gap:14px;padding:10px 0;flex-wrap:wrap" }, [
        H("div", { style: "padding:10px 20px;border-radius:10px;background:#dbeafe;border:2.2px solid #2563eb;font-size:16px;font-weight:800;color:#1d4ed8" }, [tex("u = 11\\;(\\text{from a})")]),
        H("span", { style: "font-size:24px;font-weight:800;color:#059669" }, ["←"]),
        H("div", { style: "padding:10px 20px;border-radius:10px;background:#fffbeb;border:2.2px solid #d97706;font-size:17px;font-weight:800;color:#92400e" }, [tex("1 - \\dfrac{y}{2}")]),
      ]));

      if (stB >= 1) {
        flowSlot.append(stepFlowCard("Step 1 · Drop in", ["Replace ", tex("u"), " with ", tex("1 - \\tfrac{y}{2}"), ":"], "#d97706", [
          tex("1 - \\dfrac{y}{2} = 11"),
        ]));
      }
      if (stB >= 2) {
        flowSlot.append(stepFlowCard("Step 2 · Solve", "Subtract 1, then multiply by −2:", "#059669", [
          tex("-\\dfrac{y}{2} = 10 \\implies y = -20"),
        ], "#ecfdf5"));
      }
      const b1 = H("button", { class: "x2-btn sm " + (stB >= 1 ? "em" : "amb"), type: "button", style: "display:inline-flex;align-items:center;gap:4px" }, stB >= 1 ? ["✓ Dropped ", tex("1-\\tfrac{y}{2}")] : ["1. Drop ", tex("1-\\tfrac{y}{2}"), " into ", tex("u")]);
      b1.onclick = () => { stB = Math.max(stB, 1); render(); };
      const b2 = H("button", { class: "x2-btn sm " + (stB >= 2 ? "em" : "primary"), type: "button" }, [stB >= 2 ? "✓ y = −20" : "2. −1 then ×(−2)"]);
      b2.onclick = () => { if (stB >= 1) { stB = 2; render(); } };
      btnSlot.append(b1, b2);
      bannerSlot.replaceChildren(
        stB === 2
          ? banner("done", "Instant reuse from part (a)!", [tex("1 - \\dfrac{y}{2} = 11 \\implies -\\dfrac{y}{2} = 10 \\implies y = -20")], "y = -20")
          : banner("wait", "Reuse u = 11 from part (a) to solve for y!", null, null, progressDots(stB, 2)),
      );
    }
  }
  render();
  return root;
}

/* ── Q40 (◇ Challenge): Persistent 7-Ring Vault + Continuous Crack Trail ── */
function q40() {
  const { root, stage } = shell("🔓 Equation Vault ◇", "vio", [
    "Crack all ", H("b", {}, ["7 concentric shells"]), " outside-in — every peeled equation stays listed below!",
  ]);
  const locks = [
    ["×2", 18, "\\tfrac{1}{2}[\\tfrac{1}{2}(\\tfrac{1}{2}x-2)-2]-2 = 18"],
    ["+2", 20, "\\tfrac{1}{2}[\\tfrac{1}{2}(\\tfrac{1}{2}x-2)-2] = 20"],
    ["×2", 40, "\\tfrac{1}{2}(\\tfrac{1}{2}x-2)-2 = 40"],
    ["+2", 42, "\\tfrac{1}{2}(\\tfrac{1}{2}x-2) = 42"],
    ["×2", 84, "\\tfrac{1}{2}x - 2 = 84"],
    ["+2", 86, "\\tfrac{1}{2}x = 86"],
    ["×2", 172, "x = 172"],
  ];
  let u = 0, err = false;
  const svg = scene(SW, 214); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, flowSlot, btnSlot, bannerSlot);

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();
    const cur = u === 0 ? 9 : locks[u - 1][1];

    const cx = 184, cy = 107;
    for (let i = 0; i < 7; i++) {
      const r = 95 - i * 11;
      const cracked = i < u, active = i === u, isMul = i % 2 === 0;
      S("circle", {
        cx, cy, r,
        fill: cracked ? "none" : active ? (isMul ? "#dbeafe" : "#fef3c7") : (isMul ? "#f1f5f9" : "#f8fafc"),
        stroke: cracked ? "#cbd5e1" : active ? (isMul ? "#2563eb" : "#d97706") : (isMul ? "#93c5fd" : "#fcd34d"),
        "stroke-width": cracked ? 1.4 : active ? 3.2 : 1.8,
        "stroke-dasharray": cracked ? "4,5" : "",
        opacity: cracked ? 0.4 : 1,
      }, svg);
    }
    S("circle", { cx, cy, r: 21, fill: u === 7 ? "#10b981" : "#fbbf24", stroke: u === 7 ? "#047857" : "#b45309", "stroke-width": 2.6 }, svg);
    T(svg, cx, cy + 6, u === 7 ? "172" : "x", { "text-anchor": "middle", "font-size": 15.5, "font-weight": 800, fill: u === 7 ? "#fff" : "#0f172a" });

    S("rect", { x: 318, y: 36, width: 316, height: 140, rx: 14, fill: u === 7 ? "#d1fae5" : "#f8fafc", stroke: u === 7 ? "#059669" : "#cbd5e1", "stroke-width": 2.2 }, svg);
    T(svg, 476, 66, u === 7 ? "VAULT UNLOCKED!" : `SHELL ${u + 1} OF 7`, { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: u === 7 ? "#047857" : "#64748b" });
    T(svg, 476, 114, `RHS = ${cur}`, { "text-anchor": "middle", "font-size": 36, "font-weight": 800, fill: u === 7 ? "#047857" : "#0f172a" });
    T(svg, 476, 148, u === 7 ? "9 → 18 → 20 → 40 → 42 → 84 → 86 → 172" : "Alternate ×2 and +2 outside-in!", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#475569" });

    // Continuous downward trail of EVERY peeled shell!
    locks.slice(0, u).forEach((lk, i) => {
      flowSlot.append(stepFlowCard(`Shell ${i + 1}`, `Apply ${lk[0]} to both sides:`, i === 6 ? "#059669" : i % 2 === 0 ? "#2563eb" : "#d97706", [
        tex(lk[2]),
      ], i === 6 ? "#ecfdf5" : "#ffffff"));
    });

    if (u < 7) {
      ["×2", "+2"].forEach((op) => {
        const b = H("button", { class: "x2-btn " + (op === "×2" ? "primary" : "amb"), type: "button" }, [`Apply ${op}`]);
        b.onclick = () => { if (op === locks[u][0]) { err = false; u++; } else err = true; render(); };
        btnSlot.append(b);
      });
    } else {
      const r = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Lock Again"]);
      r.onclick = () => { u = 0; err = false; render(); };
      btnSlot.append(r);
    }

    bannerSlot.replaceChildren(
      u === 7
        ? banner("done", "Vault cracked! Exact QUE equation gives x = 172 (ANS PDF had extra −2 typo).", [tex("x = 172")], "x = 172")
        : banner(err ? "err" : "wait", err ? `Oops — peel the highlighted shell using ${locks[u][0]}!` : "Alternate ×2 and +2 to crack all 7 shells!", null, null, progressDots(u, 7)),
    );
  }
  render();
  return root;
}

/* ── Q41 (◇ Challenge): Fixed Badge Spacing + Continuous Downward Steps ── */
function q41() {
  const { root, stage } = shell("🪞 Mirror Sub ◇", "cut", [
    "Solve ", H("b", {}, ["(a)"]), " with ", tex("\\text{LCM}=12"),
    " slash cancellation, then flip ", H("b", {}, ["(b)"]), " by ", tex("-1"), " to mirror every column!",
  ]);
  let mode = "a", slashA = false, solveA = false, flipped = false, solveB = false;
  const bar = segBar([["a", "(a) Solve for y"], ["b", "(b) Mirror Match for x"]], "a", (v) => { mode = v; render(); });
  const svg = scene(SW, 128); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:4px" });
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, flowSlot, btnSlot, bannerSlot);

  function render() {
    clear(svg);
    flowSlot.replaceChildren();
    btnSlot.replaceChildren();

    if (mode === "a") {
      canvas.replaceChildren(svg);
      const parts = [
        { x: 96, num: "1", den: "2", q: "6", tail: "(y−1)", op: "" },
        { x: 244, num: "2", den: "3", q: "8", tail: "(y+2)", op: "+" },
        { x: 392, num: "3", den: "4", q: "9", tail: "(y−3)", op: "+" },
        { x: 548, num: "5", den: "6", q: "10", tail: "", op: "=" },
      ];
      parts.forEach((p) => {
        if (p.op) T(svg, p.x - 68, 76, p.op, { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: "#475569" });
        // Green quotient badge at y = 16..34 — 30px clear above slashed 12 at y = 76!
        if (slashA) {
          S("rect", { x: p.x - 52, y: 18, width: 32, height: 18, rx: 6, fill: "#059669" }, svg);
          T(svg, p.x - 36, 31, p.q, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
        }
        T(svg, p.x - 36, 76, "12", { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: slashA ? "#94a3b8" : "#2563eb" });
        T(svg, p.x - 16, 66, p.num, { "text-anchor": "middle", "font-size": 14, "font-weight": 800 });
        S("line", { x1: p.x - 28, y1: 74, x2: p.x - 4, y2: 74, stroke: "#0f172a", "stroke-width": 2 }, svg);
        T(svg, p.x - 16, 94, p.den, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: slashA ? "#94a3b8" : "#e11d48" });
        T(svg, p.x + 26, 76, p.tail, { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#0f172a" });
        if (slashA) {
          drawSlash(svg, p.x - 36, 72, 11, "#e11d48", 2.8);
          drawSlash(svg, p.x - 16, 90, 9, "#e11d48", 2.8);
        }
      });
      T(svg, SW / 2, 116, slashA ? "All 4 denominators cancelled by LCM = 12 ✓" : "Multiply every term by LCM(2, 3, 4, 6) = 12!", {
        "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: slashA ? "#065f46" : "#475569",
      });

      if (slashA) {
        flowSlot.append(stepFlowCard("Step 1 · Cleared", "Equation after ×12 cancellation:", "#2563eb", [
          tex("6(y - 1) + 8(y + 2) + 9(y - 3) = 10"),
        ]));
      }
      if (solveA) {
        flowSlot.append(stepFlowCard("Step 2 · Expand", "Expand every bracket:", "#7c3aed", [
          tex("6y - 6 + 8y + 16 + 9y - 27 = 10"),
        ]));
        flowSlot.append(stepFlowCard("Step 3 · Solve", "Combine like terms & divide by 23:", "#059669", [
          tex("23y - 17 = 10 \\implies 23y = 27 \\implies y = \\dfrac{27}{23}"),
        ], "#ecfdf5"));
      }

      const b1 = H("button", { class: "x2-btn sm " + (slashA ? "em" : "amb"), type: "button" }, [slashA ? "✓ LCM 12 Cancelled" : "1. Slash ×12"]);
      b1.onclick = () => { slashA = true; render(); };
      const b2 = H("button", { class: "x2-btn sm " + (solveA ? "em" : "primary"), type: "button", style: "display:inline-flex;align-items:center;gap:4px" }, solveA ? ["✓ ", tex("y = \\tfrac{27}{23}")] : ["2. Expand & Solve"]);
      b2.onclick = () => { if (slashA) { solveA = true; render(); } };
      btnSlot.append(b1, b2);
      bannerSlot.replaceChildren(
        solveA
          ? banner("done", "Part (a) solved! Switch to tab (b) to mirror-match!", [tex("23y = 27 \\implies y = \\dfrac{27}{23}")], "y = \\dfrac{27}{23}")
          : banner("wait", "Cancel denominators with ×12, then collect y terms!", null, null, progressDots((slashA ? 1 : 0) + (solveA ? 1 : 0), 2)),
      );
    } else {
      // Genuine 100% KaTeX 4-column mirror-alignment table (ZERO Unicode fractions!)
      const cols = [
        { a: "\\tfrac{1}{2}(y - 1)", b0: "\\tfrac{1}{2}(w + 1)", b1: "\\tfrac{1}{2}(-w - 1)" },
        { a: "+\\,\\tfrac{2}{3}(y + 2)", b0: "+\\,\\tfrac{2}{3}(w - 2)", b1: "+\\,\\tfrac{2}{3}(-w + 2)" },
        { a: "+\\,\\tfrac{3}{4}(y - 3)", b0: "+\\,\\tfrac{3}{4}(w + 3)", b1: "+\\,\\tfrac{3}{4}(-w - 3)" },
        { a: "= \\tfrac{5}{6}", b0: "= -\\tfrac{5}{6}", b1: "= \\tfrac{5}{6}" },
      ];
      const grid = H("div", { style: "display:grid;grid-template-columns:36px repeat(4,1fr);gap:8px;align-items:center;padding:6px 4px" });
      grid.append(H("div", { style: "font-weight:800;font-size:13.5px;color:#1d4ed8;text-align:center" }, ["(a)"]));
      cols.forEach((c) => grid.append(H("div", { style: "padding:10px 6px;border-radius:10px;background:#eff6ff;border:2px solid #2563eb;text-align:center;font-size:14.5px" }, [tex(c.a)])));
      grid.append(H("div"));
      cols.forEach(() => grid.append(H("div", { style: `text-align:center;font-size:11px;font-weight:800;color:${flipped ? "#059669" : "#e11d48"}` }, [flipped ? "✓ MATCH" : "≠ flip!"])));
      grid.append(H("div", { style: `font-weight:800;font-size:13.5px;color:${flipped ? "#047857" : "#d97706"};text-align:center` }, ["(b)"]));
      cols.forEach((c) => grid.append(H("div", { style: `padding:10px 6px;border-radius:10px;background:${flipped ? "#d1fae5" : "#fffbeb"};border:2px solid ${flipped ? "#059669" : "#d97706"};text-align:center;font-size:14.5px` }, [tex(flipped ? c.b1 : c.b0)])));
      canvas.replaceChildren(grid);

      if (flipped) {
        flowSlot.append(stepFlowCard("Step 1 · Match", ["With ", tex("w = \\tfrac{x+1}{2}"), ", all 4 columns match part (a):"], "#d97706", [
          tex("-w = y = \\dfrac{27}{23} \\implies -\\dfrac{x+1}{2} = \\dfrac{27}{23}"),
        ]));
      }
      if (solveB) {
        flowSlot.append(stepFlowCard("Step 2 · Solve", "Multiply by −2, then subtract 1:", "#059669", [
          tex("x + 1 = -\\dfrac{54}{23} \\implies x = -\\dfrac{54}{23} - 1 = -\\dfrac{77}{23}"),
        ], "#ecfdf5"));
      }

      const bf = H("button", { class: "x2-btn sm " + (flipped ? "em" : "amb"), type: "button" }, [flipped ? "✓ Multiplied by −1" : "1. Multiply Both Sides by −1"]);
      bf.onclick = () => { flipped = true; render(); };
      const bs = H("button", { class: "x2-btn sm " + (solveB ? "em" : "primary"), type: "button", style: "display:inline-flex;align-items:center;gap:4px" }, solveB ? ["✓ ", tex("x = -\\tfrac{77}{23}")] : ["2. Solve ", tex("-\\tfrac{x+1}{2} = \\tfrac{27}{23}")]);
      bs.onclick = () => { if (flipped) { solveB = true; render(); } };
      btnSlot.append(bf, bs);
      bannerSlot.replaceChildren(
        solveB
          ? banner("done", "Mirror substitution nailed! Zero messy LCM redo needed:", [
              tex("-\\dfrac{x+1}{2}=\\dfrac{27}{23}\\implies x=-\\dfrac{77}{23}"),
            ], "x = -\\dfrac{77}{23}")
          : banner("wait", "Tap Multiply by −1 to align all 4 columns with part (a)!", null, null, progressDots((flipped ? 1 : 0) + (solveB ? 1 : 0), 2)),
      );
    }
  }
  render();
  return root;
}

export const WIDGETS = { q5, q11, q13, q17, q20, q26, q27, q28, q30, q31, q34, q39, q40, q41 };
export const hasGraphic = (id) => id in WIDGETS;
export function mountGraphic(id, root) {
  const fn = WIDGETS[id]; if (!fn) return null;
  const el = fn(); if (el && root) root.append(el); return el;
}
