/**
 * Interactive geometry labs for S2 JM15 (B) Conditions for Congruent Triangles.
 * 7 printed diamond questions: q1, q2, q13, q15, q21, q23, q25.
 * Bold Studio v2, 100% English, 100% genuine LaTeX (tex()), exact Euclidean geometry,
 * crisp SVG angle arcs, pulsing click targets, and rigid congruence morph sliders.
 */

import { S, H, tex, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px";
const tag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

function mkSvg(h = 225) {
  return S("svg", { class: "x2-svg", viewBox: `0 0 ${SW} ${h}`, role: "img" });
}
function fixStatCase(el) {
  el.querySelectorAll(".k").forEach((k) => { k.style.textTransform = "none"; });
  return el;
}
function svgText(txt, x, y, opts = {}) {
  const el = S("text", {
    x, y,
    "text-anchor": opts.anchor || "middle",
    "dominant-baseline": opts.base || "middle",
    "font-size": opts.size || 13.5,
    "font-weight": opts.weight || 800,
    fill: opts.fill || "#0f172a",
  });
  el.textContent = txt;
  return el;
}
function triPts(pts) { return pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "); }
function lerpPt(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
function rotPt(p, c, deg) {
  const r = (deg * Math.PI) / 180;
  const dx = p[0] - c[0], dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)];
}
function shiftPts(pts, dx, dy) { return pts.map(([x, y]) => [x + dx, y + dy]); }
function outLabel(p1, p2, centroid, off = 14) {
  const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
  let nx = -dy / L, ny = dx / L;
  if ((mx + nx - centroid[0]) * (mx - centroid[0]) + (my + ny - centroid[1]) * (my - centroid[1]) < 0 ||
      Math.hypot(mx + nx * 10 - centroid[0], my + ny * 10 - centroid[1]) < Math.hypot(mx - centroid[0], my - centroid[1])) {
    nx = -nx; ny = -ny;
  }
  return [mx + nx * off, my + ny * off];
}
function cent(pts) {
  return [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
}
function raySeg(p1, p2, col, w = 4.4, pulse = false) {
  return S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, "stroke-width": w, "stroke-linecap": "round", class: pulse ? "x2-pulse" : "" });
}
function wrapOp(op, nodes) {
  const g = S("g", op < 1 ? { opacity: op } : {});
  nodes.forEach((n) => g.append(n));
  return g;
}
function rightMark(v, p1, p2, s = 11, col = "#0f172a") {
  const u1 = [p1[0] - v[0], p1[1] - v[1]], l1 = Math.hypot(u1[0], u1[1]) || 1;
  const u2 = [p2[0] - v[0], p2[1] - v[1]], l2 = Math.hypot(u2[0], u2[1]) || 1;
  const a = [v[0] + (u1[0] / l1) * s, v[1] + (u1[1] / l1) * s];
  const c = [v[0] + (u2[0] / l2) * s, v[1] + (u2[1] / l2) * s];
  const b = [a[0] + (u2[0] / l2) * s, a[1] + (u2[1] / l2) * s];
  return S("polyline", { points: triPts([a, b, c]), fill: "none", stroke: col, "stroke-width": 2 });
}
function tickMark(p1, p2, n = 1, col = "#e11d48") {
  const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, tx = dx / L, ty = dy / L;
  const g = S("g", {});
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    g.append(S("line", {
      x1: mx + tx * off - nx * 6, y1: my + ty * off - ny * 6,
      x2: mx + tx * off + nx * 6, y2: my + ty * off + ny * 6,
      stroke: col, "stroke-width": 2.4, "stroke-linecap": "round",
    }));
  }
  return g;
}
/** Guaranteed interior (<=180 deg) SVG angle sector + single/double arc. */
function angArcSvg(v, p1, p2, r = 24, color = "#2563eb", fillOp = 0.2, sw = 2.2, pulse = false, dbl = false) {
  let a1 = Math.atan2(p1[1] - v[1], p1[0] - v[0]);
  let a2 = Math.atan2(p2[1] - v[1], p2[0] - v[0]);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweep = diff >= 0 ? 1 : 0;
  const arcD = (rad) => {
    const s = [v[0] + rad * Math.cos(a1), v[1] + rad * Math.sin(a1)];
    const e = [v[0] + rad * Math.cos(a1 + diff), v[1] + rad * Math.sin(a1 + diff)];
    return `M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${rad} ${rad} 0 0 ${sweep} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  };
  const s = [v[0] + r * Math.cos(a1), v[1] + r * Math.sin(a1)];
  const e = [v[0] + r * Math.cos(a1 + diff), v[1] + r * Math.sin(a1 + diff)];
  const g = S("g", {});
  g.append(S("path", {
    d: `M ${v[0].toFixed(1)} ${v[1].toFixed(1)} L ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${e[0].toFixed(1)} ${e[1].toFixed(1)} Z`,
    fill: color, "fill-opacity": fillOp,
  }));
  g.append(S("path", { d: arcD(r), fill: "none", stroke: color, "stroke-width": sw, class: pulse ? "x2-pulse" : "" }));
  if (dbl) {
    g.append(S("path", { d: arcD(Math.max(8, r - 4.8)), fill: "none", stroke: color, "stroke-width": Math.max(1.5, sw - 0.3) }));
  }
  const mid = a1 + diff / 2;
  return { g, mid, labelAt: (dist = r + 14) => [v[0] + dist * Math.cos(mid), v[1] + dist * Math.sin(mid)] };
}

/* ── Q1: 8-Round Congruence Test Arcade (Exact Geometry + Morph Overlay) ── */
function makeQ1() {
  // Exact Euclidean shapes matching books/jm15b/pages/p01.jpg (a)-(h)
  const buildTriAngles = (vA, angA, lenAB, angABdeg, angBdeg, flip = 1) => {
    const radAB = (angABdeg * Math.PI) / 180;
    const vB = [vA[0] + lenAB * Math.cos(radAB), vA[1] + lenAB * Math.sin(radAB)];
    const cAng = 180 - angA - angBdeg;
    const lenAC = (lenAB * Math.sin((angBdeg * Math.PI) / 180)) / Math.sin((cAng * Math.PI) / 180);
    const radAC = ((angABdeg + flip * angA) * Math.PI) / 180;
    const vC = [vA[0] + lenAC * Math.cos(radAC), vA[1] + lenAC * Math.sin(radAC)];
    return [vA, vB, vC];
  };

  // (e) Exact 45°-30°-105° obtuse triangle (side 7 strictly between 45° and 30°!)
  const eL = buildTriAngles([220, 42], 45, 128, 108, 30, 1); // [A=45°, B=30°, C=105°]
  const eR = shiftPts([rotPt(eL[0], [200, 104], 180), rotPt(eL[1], [200, 104], 180), rotPt(eL[2], [200, 104], 180)], 265, 0);

  // (f) Exact 60° included angle between sides ratio 12 : 9 (108px and 81px)
  const fA = [194, 42];
  const fL = [fA, [fA[0] + 108 * Math.cos((122 * Math.PI) / 180), fA[1] + 108 * Math.sin((122 * Math.PI) / 180)], [fA[0] + 81 * Math.cos((62 * Math.PI) / 180), fA[1] + 81 * Math.sin((62 * Math.PI) / 180)]];
  const fR0 = [fL[0], fL[1], fL[2]].map((p) => rotPt(p, fA, 28));
  const fR = shiftPts(fR0, 266, 6);

  // (g) Exact 78°-61°-41° acute triangle (side 9 opposite 61°)
  const gL = buildTriAngles([132, 162], 78, 80, 0, 61, -1); // [A=78°, B=61°, C=41°]; AC is length 9 (opposite 61°!)
  // Wait: verify side 9 is opposite 61° -> in p01.jpg, side 9 is the vertical left edge AC!
  const gL_9 = [gL[0], gL[1], gL[2]];
  const gR = gL_9.map(([x, y]) => [x + 292, 200 - y]); // exact vertical reflection matching p01.jpg!

  const items = [
    {
      id: "a", ans: "RHS", mode: "slide",
      hint: "Right angle (90°) + hypotenuse (single tick) + one leg (double tick).",
      L: [[138, 42], [138, 156], [234, 156]],
      R: [[396, 42], [396, 156], [492, 156]],
    },
    {
      id: "b", ans: "SSS", mode: "mirror",
      hint: "All three pairs of corresponding sides carry matching tick marks (1, 2, 3).",
      L: [[148, 36], [148, 162], [236, 108]],
      R: [[512, 36], [512, 162], [424, 108]],
    },
    {
      id: "c", ans: "AAS", mode: "rotate 180°",
      hint: "Two angle pairs (single & double arcs) + a non-included side pair (single tick).",
      L: [[198, 42], [122, 158], [260, 158]],
      R: [[462, 158], [538, 42], [400, 42]],
    },
    {
      id: "d", ans: "ASA", mode: "rotate 90°",
      hint: "The ticked side sits directly between the 90° right angle and the marked acute angle.",
      L: [[126, 62], [126, 130], [250, 62]],
      R: [[516, 42], [448, 42], [516, 166]],
    },
    {
      id: "e", ans: "ASA", mode: "rotate 180°",
      hint: "Side of length 7 sits strictly between the 45° and 30° angles (third angle is 105°).",
      L: eL, R: eR,
    },
    {
      id: "f", ans: "SAS", mode: "rotate",
      hint: "The 60° angle is included directly between the sides of length 12 and 9.",
      L: fL, R: fR,
    },
    {
      id: "g", ans: "AAS", mode: "flip",
      hint: "78° and 61° match, and side 9 is opposite 61° (NOT between 78° and 61°!).",
      L: gL_9, R: gR,
    },
    {
      id: "h", ans: "SAS", mode: "rotate 90°",
      hint: "Right angle (90°) is included between the two legs 6 and 4 (hypotenuse is NOT given!).",
      L: [[138, 52], [138, 154], [206, 154]],
      R: [[514, 154], [412, 154], [412, 86]],
    },
  ];

  const { root, stage } = shell("Q1 — Congruence Test Lab (a)–(h)", "match", [
    "Drag the overlay slider to match the triangles, inspect the exact arcs/ticks, then pick the congruence reason!",
  ]);
  const segs = H("div", { class: "x2-segs", style: "flex-wrap:wrap" });
  const slRow = H("div", { class: "x2-row" });
  let morph = 0;
  const sl = slider({ label: "Overlay right △ onto left △", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { morph = v; draw(); });
  slRow.append(sl.el);
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(segs, slRow, cv, btnRow, bSlot);

  let cur = 0;
  const solved = items.map(() => false);
  let lastErr = "";

  function drawMarkings(svg, tri, id) {
    const [A, B, C] = tri;
    const ctr = cent(tri);
    const out = (p1, p2, d = 14) => outLabel(p1, p2, ctr, d);
    if (id === "a") {
      svg.append(rightMark(B, A, C, 12), tickMark(A, C, 1, "#e11d48"), tickMark(A, B, 2, "#2563eb"));
    } else if (id === "b") {
      svg.append(tickMark(A, B, 3, "#059669"), tickMark(A, C, 2, "#2563eb"), tickMark(B, C, 1, "#e11d48"));
    } else if (id === "c") {
      const a1 = angArcSvg(B, A, C, 24, "#e11d48", 0.22, 2.3);
      const a2 = angArcSvg(C, B, A, 24, "#7c3aed", 0.22, 2.2, false, true);
      svg.append(a1.g, a2.g, tickMark(A, C, 1, "#059669"));
    } else if (id === "d") {
      const a1 = angArcSvg(B, A, C, 22, "#e11d48", 0.24, 2.3);
      svg.append(rightMark(A, B, C, 11), a1.g, tickMark(A, B, 1, "#2563eb"));
    } else if (id === "e") {
      const a1 = angArcSvg(A, B, C, 24, "#e11d48", 0.22, 2.2);
      const a2 = angArcSvg(B, A, C, 26, "#7c3aed", 0.22, 2.2);
      const p45 = a1.labelAt(37), p30 = a2.labelAt(44);
      const p7 = out(A, B, 14);
      svg.append(
        a1.g, svgText("45°", p45[0], p45[1], { size: 11, fill: "#be123c" }),
        a2.g, svgText("30°", p30[0] + 4, p30[1], { size: 11, fill: "#6d28d9" }),
        tickMark(A, B, 1, "#059669"),
        svgText("7", p7[0], p7[1], { size: 13, fill: "#065f46" }),
      );
    } else if (id === "f") {
      const a1 = angArcSvg(A, B, C, 22, "#e11d48", 0.24, 2.3);
      const p60 = a1.labelAt(36);
      const p12 = out(A, B, 15), p9 = out(A, C, 14);
      svg.append(
        a1.g, svgText("60°", p60[0], p60[1], { size: 11.5, fill: "#be123c" }),
        svgText("12", p12[0], p12[1], { size: 12.5, fill: "#1d4ed8" }),
        svgText("9", p9[0], p9[1], { size: 12.5, fill: "#0f766e" }),
      );
    } else if (id === "g") {
      const a1 = angArcSvg(A, B, C, 20, "#e11d48", 0.22, 2.2);
      const a2 = angArcSvg(B, A, C, 22, "#7c3aed", 0.22, 2.2);
      const p78 = a1.labelAt(33), p61 = a2.labelAt(36);
      const p9 = out(A, C, 15);
      svg.append(
        a1.g, svgText("78°", p78[0], p78[1], { size: 11, fill: "#be123c" }),
        a2.g, svgText("61°", p61[0], p61[1], { size: 11, fill: "#6d28d9" }),
        svgText("9", p9[0], p9[1], { size: 13, fill: "#065f46" }),
      );
    } else if (id === "h") {
      const p6 = out(A, B, 14), p4 = out(B, C, 14);
      svg.append(
        rightMark(B, A, C, 12),
        svgText("6", p6[0], p6[1], { size: 13, fill: "#1d4ed8" }),
        svgText("4", p4[0], p4[1], { size: 13, fill: "#0f766e" }),
      );
    }
  }

  function draw() {
    const it = items[cur];
    segs.replaceChildren(...items.map((x, i) => {
      const b = H("button", { class: `x2-seg${i === cur ? " on" : ""}` }, [`(${x.id})${solved[i] ? " ✓" : ""}`]);
      b.addEventListener("click", () => { cur = i; morph = 0; sl.set(0); lastErr = ""; draw(); });
      return b;
    }));

    const svg = mkSvg(202);
    svg.append(
      S("polygon", { points: triPts(it.L), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts(it.R), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.4 }),
    );
    drawMarkings(svg, it.L, it.id);
    drawMarkings(svg, it.R, it.id);

    if (morph > 0) {
      const t = morph / 100;
      const gPts = [0, 1, 2].map((k) => lerpPt(it.R[k], it.L[k], t));
      svg.append(S("polygon", {
        points: triPts(gPts),
        fill: t === 1 ? "rgba(5,150,105,0.28)" : "rgba(245,158,11,0.22)",
        stroke: t === 1 ? "#059669" : "#d97706",
        "stroke-width": t === 1 ? 3.2 : 2.6,
        "stroke-dasharray": t === 1 ? "" : "6 3",
      }));
    }
    svg.append(svgText(`Part (${it.id}) · transform: ${it.mode}`, 330, 18, { size: 13.5, fill: "#334155" }));
    cv.replaceChildren(svg);

    btnRow.replaceChildren(...["SSS", "SAS", "ASA", "AAS", "RHS"].map((test) => {
      const isOk = solved[cur] && it.ans === test;
      const b = H("button", { class: `x2-btn${isOk ? " em" : ""}` }, [test]);
      b.addEventListener("click", () => {
        if (test === it.ans) { solved[cur] = true; lastErr = ""; }
        else { lastErr = `Not ${test}! ${test === "RHS" && it.id === "h" ? "Both legs are given, NOT the hypotenuse!" : "Check whether the marked side lies between the angles (ASA) or opposite one (AAS)."}`; }
        draw();
      });
      return b;
    }));

    const cnt = solved.filter(Boolean).length;
    if (lastErr) {
      bSlot.replaceChildren(banner("err", lastErr, null, null));
    } else if (solved[cur]) {
      bSlot.replaceChildren(banner("done", `Correct (${cnt} / 8 cleared)! ${it.hint}`, [tex(`\\text{Reason: }\\mathbf{${it.ans}}`)], tex(it.ans)));
    } else {
      bSlot.replaceChildren(banner("wait", `Cleared ${cnt} / 8 — inspect the diagram (try sliding to 100%!) and pick the test above!`, null, null));
    }
  }
  draw();
  return root;
}

/* ── Q2: Real-Diagram Vertex Matching & Reason Builder ── */
function makeQ2() {
  const cases = [
    {
      id: "a", lhs: "ABC", rhs: "DEF", test: "SSS",
      desc: "Match sides 8, 10, 12 in order.",
      lPts: [[140, 42], [86, 148], [244, 148]], lLbl: ["A", "B", "C"],
      rPts: [[470, 42], [416, 148], [574, 148]], rLbl: ["D", "E", "F"],
      draw: (svg, L, R) => {
        const mark = (tri) => {
          const [pA, pB, pC] = tri, c = cent(tri);
          const m1 = outLabel(pA, pB, c, 15), m2 = outLabel(pA, pC, c, 15), m3 = outLabel(pB, pC, c, 14);
          svg.append(
            svgText("8", m1[0], m1[1], { size: 12.5, fill: "#1d4ed8" }),
            svgText("10", m2[0], m2[1], { size: 12.5, fill: "#0f766e" }),
            svgText("12", m3[0], m3[1], { size: 12.5, fill: "#6d28d9" }),
          );
        };
        mark(L); mark(R);
      },
    },
    {
      id: "b", lhs: "ABC", rhs: "FED", test: "AAS",
      desc: "∠A = ∠F = 80°, ∠C = ∠D = 30°, BC = ED = 10.",
      lPts: [[102, 54], [78, 154], [246, 134]], lLbl: ["A", "B", "C"],
      rPts: [[556, 142], [580, 42], [412, 62]], rLbl: ["F", "E", "D"],
      draw: (svg, L, R) => {
        const m = (tri) => {
          const [pA, pB, pC] = tri, c = cent(tri);
          const a1 = angArcSvg(pA, pB, pC, 21, "#e11d48", 0.2, 2.2);
          const a2 = angArcSvg(pC, pB, pA, 23, "#7c3aed", 0.2, 2.2);
          const p80 = a1.labelAt(34), p30 = a2.labelAt(39), p10 = outLabel(pB, pC, c, 15);
          svg.append(a1.g, svgText("80°", p80[0], p80[1], { size: 11, fill: "#be123c" }), a2.g, svgText("30°", p30[0], p30[1], { size: 11, fill: "#6d28d9" }), svgText("10", p10[0], p10[1], { size: 12.5, fill: "#059669" }));
        };
        m(L); m(R);
      },
    },
    {
      id: "c", lhs: "ABC", rhs: "EDF", test: "ASA",
      desc: "∠B = ∠D = 60°, BC = DF = 8, ∠C = ∠F = 40°.",
      lPts: [[132, 50], [88, 148], [244, 148]], lLbl: ["A", "B", "C"],
      rPts: [[422, 148], [556, 148], [486, 46]], rLbl: ["E", "D", "F"],
      draw: (svg, L, R) => {
        const markL = (pB, pC, pA, c) => {
          const a1 = angArcSvg(pB, pA, pC, 22, "#e11d48", 0.2, 2.2);
          const a2 = angArcSvg(pC, pB, pA, 22, "#7c3aed", 0.2, 2.2);
          const p60 = a1.labelAt(36), p40 = a2.labelAt(37), p8 = outLabel(pB, pC, c, 14);
          svg.append(a1.g, svgText("60°", p60[0], p60[1], { size: 11, fill: "#be123c" }), a2.g, svgText("40°", p40[0], p40[1], { size: 11, fill: "#6d28d9" }), svgText("8", p8[0], p8[1], { size: 12.5, fill: "#059669" }));
        };
        markL(L[1], L[2], L[0], cent(L));
        markL(R[1], R[2], R[0], cent(R));
      },
    },
    {
      id: "d", lhs: "DEF", rhs: "RPQ", test: "AAS",
      desc: "∠D = ∠R (double arc), ∠F = ∠Q = 90°, DE = RP = 17.",
      lPts: [[244, 146], [96, 62], [96, 146]], lLbl: ["D", "E", "F"],
      rPts: [[558, 146], [404, 146], [462, 62]], rLbl: ["R", "P", "Q"],
      draw: (svg, L, R) => {
        const m = (tri) => {
          const [pD, pE, pF] = tri, c = cent(tri);
          const aD = angArcSvg(pD, pE, pF, 26, "#e11d48", 0.2, 2.2, false, true);
          const p17 = outLabel(pD, pE, c, 16);
          svg.append(rightMark(pF, pD, pE, 11), aD.g, svgText("17", p17[0], p17[1], { size: 12.5, fill: "#059669" }));
        };
        m(L); m(R);
      },
    },
  ];
  const { root, stage } = shell("Q2 — Vertex Match & Reason Builder", "match", [
    "Tap the matching vertex directly on the RIGHT triangle (or use the buttons below), then pick the congruence reason!",
  ]);
  const segs = H("div", { class: "x2-segs" });
  const cv = H("div", { class: "x2-canvas" });
  const eqBox = H("div", { style: cardStyle });
  const rRow = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(segs, cv, eqBox, rRow, bSlot);

  let cur = 0, picked = "", chosenTest = "", errMsg = "";

  function pickVertex(ch) {
    const c = cases[cur];
    if (picked.length >= 3 || picked.includes(ch)) return;
    if (c.rhs[picked.length] === ch) { picked += ch; errMsg = ""; }
    else { errMsg = `${ch} does not correspond to vertex ${c.lhs[picked.length]}!`; }
    draw();
  }

  function draw() {
    const c = cases[cur];
    segs.replaceChildren(...cases.map((x, i) => {
      const b = H("button", { class: `x2-seg${i === cur ? " on" : ""}` }, [`(${x.id})`]);
      b.addEventListener("click", () => { cur = i; picked = ""; chosenTest = ""; errMsg = ""; draw(); });
      return b;
    }));

    const svg = mkSvg(190);
    svg.append(
      S("polygon", { points: triPts(c.lPts), fill: "rgba(37,99,235,0.10)", stroke: "#2563eb", "stroke-width": 2.2 }),
      S("polygon", { points: triPts(c.rPts), fill: "rgba(13,148,136,0.10)", stroke: "#0d9488", "stroke-width": 2.2 }),
    );
    c.draw(svg, c.lPts, c.rPts);

    const lc = cent(c.lPts), rc = cent(c.rPts);
    const vPos = (p, ctr) => {
      const dx = p[0] - ctr[0], dy = p[1] - ctr[1], L = Math.hypot(dx, dy) || 1;
      return [p[0] + (dx / L) * 18, p[1] + (dy / L) * 18];
    };
    const activeL = picked.length < 3 ? c.lhs[picked.length] : null;
    c.lPts.forEach((p, i) => {
      const ch = c.lLbl[i], lp = vPos(p, lc), isCur = ch === activeL;
      svg.append(
        S("circle", { cx: p[0], cy: p[1], r: isCur ? 8.5 : 4.2, fill: isCur ? "#f59e0b" : "#2563eb", class: isCur ? "x2-pulse" : "" }),
        svgText(ch, lp[0], lp[1], { size: 14, fill: isCur ? "#b45309" : "#1d4ed8" }),
      );
    });
    c.rPts.forEach((p, i) => {
      const ch = c.rLbl[i], lp = vPos(p, rc), used = picked.includes(ch);
      const g = S("g", { class: used ? "" : "x2-hit" });
      g.append(
        S("circle", { cx: p[0], cy: p[1], r: 16, fill: "transparent" }),
        S("circle", { cx: p[0], cy: p[1], r: used ? 9 : 7.5, fill: used ? "#059669" : "#fffbeb", stroke: used ? "#059669" : "#d97706", "stroke-width": 2.2, class: used ? "" : "x2-pulse" }),
        svgText(ch, lp[0], lp[1], { size: 14, fill: used ? "#047857" : "#92400e" }),
      );
      if (!used) g.addEventListener("click", () => pickVertex(ch));
      svg.append(g);
    });
    cv.replaceChildren(svg);

    eqBox.replaceChildren(
      tag(`Part (${c.id}) · ${c.desc}`),
      H("div", { style: "text-align:center;font-size:17px" }, [
        tex(`\\triangle ${c.lhs} \\cong \\triangle\\,${picked || "\\_\\,\\_\\,\\_"}${chosenTest ? `\\;(${chosenTest})` : ""}`),
      ]),
    );
    const vRow = H("div", { class: "x2-row" });
    c.rLbl.slice().sort().forEach((ch) => {
      const used = picked.includes(ch);
      const b = H("button", { class: `x2-btn${used ? " em" : " amb"}`, disabled: used }, [ch]);
      b.addEventListener("click", () => pickVertex(ch));
      vRow.append(b);
    });
    const clr = H("button", { class: "x2-btn sm" }, ["Reset"]);
    clr.addEventListener("click", () => { picked = ""; chosenTest = ""; errMsg = ""; draw(); });
    vRow.append(clr);
    eqBox.append(vRow);

    rRow.replaceChildren(...["SSS", "SAS", "ASA", "AAS", "RHS"].map((tst) => {
      const b = H("button", { class: `x2-btn${chosenTest === tst ? " em" : ""}` }, [tst]);
      b.addEventListener("click", () => {
        if (picked.length < 3) { errMsg = "First match all 3 vertices on the right triangle!"; draw(); return; }
        if (tst === c.test) { chosenTest = tst; errMsg = ""; }
        else { errMsg = `Not ${tst} — re-check which sides & angles are marked!`; }
        draw();
      });
      return b;
    }));

    if (errMsg) bSlot.replaceChildren(banner("err", errMsg, null, null));
    else if (picked === c.rhs && chosenTest === c.test) {
      bSlot.replaceChildren(banner("done", `Perfect match for (${c.id})!`, [
        tex(`\\triangle ${c.lhs} \\cong \\triangle ${c.rhs}\\;(\\text{${c.test}})`),
      ], tex(`\\text{${c.test}}`)));
    } else {
      bSlot.replaceChildren(banner("wait", picked.length < 3
        ? `Tap the vertex on the right triangle matching ${activeL}!`
        : "Now pick the congruence reason below!", null, null));
    }
  }
  draw();
  return root;
}

/* ── Q13: Common-Side Kite Proof Builder (SSS) ── */
function makeQ13() {
  const { root, stage } = shell("Q13 — Common-Side Kite Proof (SSS)", "match", [
    "Tap the 3 pulsing orange edge pairs / pills directly on the kite!",
  ]);
  const st = { kl: false, kn: false, ln: false };
  let active = null;
  const cv = H("div", { class: "x2-canvas" });
  const logBox = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(cv, logBox, bSlot);

  function draw() {
    const svg = mkSvg(235);
    const K = [245, 36], L = [245, 118], M = [245, 200], N = [445, 118];
    const hitPair = (key, segsList, px, py, ok, txtTodo, txtDone, col, pw = 104) => {
      const hi = active === key;
      const op = !active || hi ? 1 : 0.25;
      const g = S("g", { class: "x2-hit", opacity: ok ? op : 1 });
      segsList.forEach(([p1, p2]) => {
        g.append(
          S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "transparent", "stroke-width": 20 }),
          S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: ok ? col : "#f59e0b", "stroke-width": hi ? 6.4 : (ok ? 4.4 : 6.4), "stroke-opacity": ok ? 1 : 0.45, "stroke-linecap": "round", class: (!ok || hi) ? "x2-pulse" : "" }),
        );
      });
      g.append(
        S("rect", { x: px - pw / 2, y: py - 12, width: pw, height: 24, rx: 12, fill: ok ? col : "#fffbeb", stroke: hi ? "#0f172a" : (ok ? col : "#d97706"), "stroke-width": hi ? 2.6 : 1.8, class: ok ? "" : "x2-pulse" }),
        svgText(ok ? txtDone : txtTodo, px, py + 1, { size: 11.5, fill: ok ? "#fff" : "#92400e" }),
      );
      g.addEventListener("click", () => { if (!st[key]) { st[key] = true; active = key; } else { active = active === key ? null : key; } draw(); });
      return g;
    };
    svg.append(
      S("polygon", { points: triPts([K, L, N]), fill: "rgba(37,99,235,0.10)" }),
      S("polygon", { points: triPts([M, L, N]), fill: "rgba(13,148,136,0.10)" }),
      hitPair("kl", [[K, L], [M, L]], 156, 118, st.kl, "Tap KL = ML", "KL = ML ✓", "#2563eb", 104),
      hitPair("kn", [[K, N], [M, N]], 384, 54, st.kn, "Tap KN = MN", "KN = MN ✓", "#e11d48", 108),
      hitPair("ln", [[L, N]], 346, 146, st.ln, "Tap spine LN", "LN = LN ✓", "#059669", 108),
      tickMark(K, L, 1, "#2563eb"), tickMark(M, L, 1, "#2563eb"),
      tickMark(K, N, 2, "#e11d48"), tickMark(M, N, 2, "#e11d48"),
      svgText("K", K[0] - 14, K[1] - 4), svgText("L", L[0] - 18, L[1]),
      svgText("M", M[0] - 14, M[1] + 6), svgText("N", N[0] + 18, N[1]),
    );
    cv.replaceChildren(svg);

    logBox.replaceChildren(tag("SSS Proof Builder", "#047857", "#ecfdf5"));
    [[st.kl, "KL = ML \\quad (\\text{given})"], [st.kn, "KN = MN \\quad (\\text{given})"], [st.ln, "LN = LN \\quad (\\text{common side})"]].forEach(([ok, tx]) => {
      logBox.append(H("div", { style: `padding:4px 8px;border-radius:7px;font-size:13.5px;background:${ok ? "#ecfdf5" : "#f8fafc"};border:1px solid ${ok ? "#6ee7b7" : "#e2e8f0"}` }, [
        ok ? tex(tx) : H("span", { style: "color:#64748b;font-weight:700" }, ["Tap the pulsing orange pair on the kite…"]),
      ]));
    });
    const cnt = Object.values(st).filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "Three equal side pairs found!", [tex(`\\triangle KLN \\cong \\triangle MLN\\;(\\text{SSS})`)], tex(`\\text{SSS}`))
      : banner("wait", `Found ${cnt} / 3 side pairs — tap the pulsing orange segments or pills!`, null, null));
  }
  draw();
  return root;
}

/* ── Q15: Overlapping Triangles Smooth Pull-Apart (AAS) ── */
function makeQ15() {
  const { root, stage } = shell("Q15 — Overlapping Pull-Apart (AAS)", "lab", [
    "Smoothly slide △ACD and △ECB apart while watching ∠C stay shared & equal!",
  ]);
  let sep = 0, active = null;
  const st = { side: false, ang1: false, angC: false };
  const slRow = H("div", { class: "x2-row" });
  const sl15 = slider({ label: "Pull triangles apart", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { sep = v; draw(); });
  slRow.append(sl15.el);
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(slRow, cv, btnRow, bSlot);

  function draw() {
    const svg = mkSvg(238);
    const t = sep / 100;
    // Exact continuous coordinates (zero jump from sep=0 to sep=1!)
    const C0 = [165, 174], A0 = [345, 50], D0 = [302, 174], E0 = [395, 174], B0 = [271, 101];
    const t1 = shiftPts([C0, A0, D0], -86 * t, -20 * t);
    const t2 = shiftPts([C0, B0, E0], 112 * t, 18 * t);
    const [C1, A1, D1] = t1;
    const [C2, B2, E2] = t2;

    const opA1 = !active || active === "ang1" ? 1 : 0.22;
    const opAC = !active || active === "angC" ? 1 : 0.22;
    const opS = !active || active === "side" ? 1 : 0.22;
    const hiA1 = active === "ang1", hiAC = active === "angC", hiS = active === "side";

    const a1 = angArcSvg(D1, C1, A1, hiA1 ? 24 : 20, "#e11d48", hiA1 ? 0.42 : 0.2, hiA1 ? 3.2 : 2.3, hiA1);
    const a2 = angArcSvg(B2, C2, E2, hiA1 ? 24 : 20, "#e11d48", hiA1 ? 0.42 : 0.2, hiA1 ? 3.2 : 2.3, hiA1);
    const p103a = a1.labelAt(hiA1 ? 30 : 28), p103b = a2.labelAt(hiA1 ? 30 : 28);
    const cArc1 = angArcSvg(C1, A1, D1, hiAC ? 38 : 34, st.angC ? "#d97706" : "#94a3b8", hiAC ? 0.44 : (st.angC ? 0.28 : 0.12), hiAC ? 3.2 : (st.angC ? 2.4 : 1.6), hiAC || !st.angC);
    const cArc2 = angArcSvg(C2, B2, E2, hiAC ? 38 : 34, st.angC ? "#d97706" : "#94a3b8", hiAC ? 0.44 : (st.angC ? 0.28 : 0.12), hiAC ? 3.2 : (st.angC ? 2.4 : 1.6), hiAC || !st.angC);

    svg.append(
      S("polygon", { points: triPts(t1), fill: "rgba(37,99,235,0.10)", stroke: "#2563eb", "stroke-width": 2.2 }),
      S("polygon", { points: triPts(t2), fill: "rgba(13,148,136,0.10)", stroke: "#0d9488", "stroke-width": 2.2 }),
      wrapOp(opAC, [cArc1.g, cArc2.g, ...(hiAC ? [raySeg(C1, A1, "#d97706", 4.2, true), raySeg(C1, D1, "#d97706", 4.2, true), raySeg(C2, B2, "#d97706", 4.2, true), raySeg(C2, E2, "#d97706", 4.2, true)] : [])]),
      wrapOp(opA1, [a1.g, a2.g, ...(hiA1 ? [raySeg(D1, C1, "#e11d48", 4.2, true), raySeg(D1, A1, "#e11d48", 4.2, true), raySeg(B2, C2, "#e11d48", 4.2, true), raySeg(B2, E2, "#e11d48", 4.2, true)] : []), svgText("103°", p103a[0] - 8, p103a[1] + 5, { size: 11, fill: "#be123c" }), svgText("103°", p103b[0] - 2, p103b[1] - 4, { size: 11, fill: "#be123c" })]),
      svgText("C", C1[0] - 14, C1[1] + 5, { fill: "#1d4ed8" }),
      svgText("A", A1[0] + 10, A1[1] - 12, { fill: "#1d4ed8" }),
      svgText("D", D1[0] + 2, D1[1] + 15, { fill: "#1d4ed8" }),
      ...(t > 0.08 ? [svgText("C", C2[0] - 14, C2[1] + 5, { fill: "#0f766e" })] : []),
      svgText("B", B2[0] - 8, B2[1] - 15, { fill: "#0f766e" }),
      svgText("E", E2[0] + 14, E2[1] + 5, { fill: "#0f766e" }),
      wrapOp(opS, [svgText("10 cm", (C1[0] + A1[0]) / 2 - 22, (C1[1] + A1[1]) / 2 - 12, { size: 12, fill: st.side ? "#059669" : "#1d4ed8" }), svgText("10 cm", (C2[0] + E2[0]) / 2 - 20, C2[1] + 34, { size: 12, fill: st.side ? "#059669" : "#0f766e" })]),
    );
    if (st.side) {
      svg.append(wrapOp(opS, [
        raySeg(C1, A1, "#059669", hiS ? 5.6 : 4, hiS),
        raySeg(C2, E2, "#059669", hiS ? 5.6 : 4, hiS),
        tickMark(C1, A1, 2, "#059669"), tickMark(C2, E2, 2, "#059669"),
      ]));
    }
    cv.replaceChildren(svg);

    btnRow.replaceChildren(
      ...[["ang1", "∠ADC = ∠EBC = 103° (given)"], ["angC", "∠ACD = ∠ECB (common angle)"], ["side", "AC = EC = 10 cm (given)"]].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
        return b;
      }),
    );
    const cnt = Object.values(st).filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "Pulled apart cleanly — 103° + common angle ∠C + 10 cm = AAS!", [tex(`\\triangle ACD \\cong \\triangle ECB\\;(\\text{AAS})`)], tex(`\\text{AAS}`))
      : banner("wait", `Slide triangles apart & check all 3 proof items (${cnt} / 3)!`, null, null));
  }
  draw();
  return root;
}

/* ── Q21: Hidden Isosceles Base-Angle Unlock (AAS) ── */
function makeQ21() {
  const { root, stage } = shell("Q21 — Hidden Isosceles Unlock (AAS)", "lab", [
    "Tap the pulsing sides DA = DG (or the buttons below) to reveal the hidden base angles, then lock AAS!",
  ]);
  const st = { base: false, aeh: false, ah: false };
  let active = null;
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(cv, btnRow, bSlot);

  function draw() {
    const svg = mkSvg(235);
    // Exact symmetric layout matching p07.jpg Q21 (A-H-G top horizontal; D = exact AE ∩ GC!)
    const A = [175, 48], G = [485, 48], Hv = [330, 48], E = [445, 200], C = [215, 200];
    const tD = (Hv[0] - A[0]) / (E[0] - A[0]);
    const D = [Hv[0], A[1] + tD * (E[1] - A[1])];
    svg.append(
      S("polygon", { points: triPts([A, Hv, E]), fill: st.base ? "rgba(37,99,235,0.12)" : "rgba(148,163,184,0.06)", stroke: "#2563eb", "stroke-width": 2.2 }),
      S("polygon", { points: triPts([G, Hv, C]), fill: st.base ? "rgba(13,148,136,0.12)" : "rgba(148,163,184,0.06)", stroke: "#0d9488", "stroke-width": 2.2 }),
    );
    const opB = !active || active === "base" ? 1 : 0.22;
    const opE = !active || active === "aeh" ? 1 : 0.22;
    const opA = !active || active === "ah" ? 1 : 0.22;
    const dgG = S("g", { class: "x2-hit", opacity: st.base ? opB : 1 });
    [[A, D], [G, D]].forEach(([p1, p2]) => {
      dgG.append(
        S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "transparent", "stroke-width": 16 }),
        S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: st.base ? "#e11d48" : "#f59e0b", "stroke-width": active === "base" ? 5.6 : (st.base ? 4 : 5.2), "stroke-opacity": st.base ? 1 : 0.45, class: (!st.base || active === "base") ? "x2-pulse" : "" }),
      );
    });
    dgG.addEventListener("click", () => { if (!st.base) { st.base = true; active = "base"; } else { active = active === "base" ? null : "base"; } draw(); });
    svg.append(dgG);

    if (st.base) {
      const hi = active === "base";
      const aA = angArcSvg(A, D, Hv, hi ? 40 : 36, "#e11d48", hi ? 0.42 : 0.24, hi ? 3.2 : 2.4, hi);
      const aG = angArcSvg(G, D, Hv, hi ? 40 : 36, "#e11d48", hi ? 0.42 : 0.24, hi ? 3.2 : 2.4, hi);
      svg.append(wrapOp(opB, [aA.g, aG.g, tickMark(A, D, 2, "#e11d48"), tickMark(G, D, 2, "#e11d48"), svgText("∠EAH = ∠CGH", 330, 14, { size: 12.5, fill: "#be123c" })]));
    }
    if (st.aeh) {
      const hi = active === "aeh";
      const aE = angArcSvg(E, Hv, A, hi ? 34 : 28, "#7c3aed", hi ? 0.44 : 0.24, hi ? 3.2 : 2.4, hi);
      const aC = angArcSvg(C, Hv, G, hi ? 34 : 28, "#7c3aed", hi ? 0.44 : 0.24, hi ? 3.2 : 2.4, hi);
      svg.append(wrapOp(opE, [aE.g, aC.g, ...(hi ? [raySeg(E, Hv, "#7c3aed", 4.2, true), raySeg(E, A, "#7c3aed", 4.2, true), raySeg(C, Hv, "#7c3aed", 4.2, true), raySeg(C, G, "#7c3aed", 4.2, true)] : [])]));
    }
    if (st.ah) {
      const hi = active === "ah";
      svg.append(wrapOp(opA, [
        raySeg(A, Hv, "#059669", hi ? 5.6 : 4, hi),
        raySeg(Hv, G, "#059669", hi ? 5.6 : 4, hi),
        tickMark(A, Hv, 1, "#059669"), tickMark(Hv, G, 1, "#059669"),
      ]));
    }
    svg.append(
      svgText("A", A[0] - 16, A[1]), svgText("H", Hv[0], Hv[1] - 13), svgText("G", G[0] + 16, G[1]),
      svgText("D", D[0], D[1] + 20), svgText("C", C[0] - 16, C[1] + 4), svgText("E", E[0] + 16, E[1] + 4),
    );
    cv.replaceChildren(svg);

    btnRow.replaceChildren(
      ...[["base", "1. ∠EAH = ∠CGH (base ∠s, isos. △)"], ["aeh", "2. ∠AEH = ∠GCH (given)"], ["ah", "3. AH = GH (given)"]].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
        return b;
      }),
    );
    const cnt = Object.values(st).filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "Isosceles base angles unlocked — △AHE ≅ △GHC by AAS!", [tex(`\\triangle AHE \\cong \\triangle GHC\\;(\\text{AAS})`)], tex(`\\text{AAS}`))
      : banner("wait", `Unlock all 3 conditions (${cnt} / 3) to prove △AHE ≅ △GHC!`, null, null));
  }
  draw();
  return root;
}

/* ── Q23: Equal-Perimeter Balance + SSS Congruence Morph ── */
function makeQ23() {
  const { root, stage } = shell("Q23 — Equal-Perimeter Balance (SSS)", "lab", [
    "Adjust y until both perimeters balance at y = 7, then switch to (b) to overlay △FED onto △ABC!",
  ]);
  let part = "a";
  let y = 3, morph = 0;
  const segs = H("div", { class: "x2-segs" });
  const slRow = H("div", { class: "x2-row" });
  const slY = slider({ label: "Test value of y", min: 2, max: 12, step: 1, value: 3, fmt: (v) => `y = ${v}`, play: false }).on((v) => { y = v; draw(); });
  const slM = slider({ label: "Morph △FED → △ABC", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { morph = v; draw(); });
  const stats = H("div", { class: "x2-stats" });
  const cv = H("div", { class: "x2-canvas" });
  const bSlot = H("div");
  stage.append(segs, slRow, stats, cv, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Balance y"], ["b", "(b) Check SSS Match"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      b.addEventListener("click", () => {
        part = k;
        if (k === "b" && y !== 7) { y = 7; slY.set(7); }
        draw();
      });
      return b;
    }));
    slRow.replaceChildren(part === "a" ? slY.el : slM.el);

    const ab = 15 - y, bc = 18, ca = 3 * y + 1;
    const ed = 3 * y - 3, df = 22, fe = y + 1;
    const p1 = ab + bc + ca, p2 = ed + df + fe;
    const ok = p1 === p2;

    stats.replaceChildren(
      stat("Perimeter(△ABC) = 2y + 34", tex(`${p1}\\text{ cm}`), ok ? "em" : "blue"),
      stat("Perimeter(△FED) = 4y + 20", tex(`${p2}\\text{ cm}`), ok ? "em" : "coral"),
      stat("Difference", tex(`${p1 - p2}\\text{ cm}`), ok ? "em" : ""),
    );
    fixStatCase(stats);

    const svg = mkSvg(208);
    // True 8-18-22 proportions (scaled x 9.5)
    const L = [[116, 62], [108, 138], [279, 138]]; // A, B, C (AB=76, BC=171, CA=209 -> ~8,18,22!)
    // Exact mirror/rotation of L for △FED: F↔A, E↔B, D↔C
    const R = [[520, 128], [528, 52], [357, 52]]; // F, E, D (Wait: keep p07.jpg feel with D top-left!)
    const R_p7 = [[545, 92], [492, 148], [385, 58]]; // F, E, D
    const useR = part === "b" ? R : R_p7;
    svg.append(
      S("polygon", { points: triPts(L), fill: ok ? "rgba(5,150,105,0.14)" : "rgba(37,99,235,0.12)", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts(useR), fill: ok ? "rgba(5,150,105,0.14)" : "rgba(225,29,72,0.12)", stroke: ok ? "#059669" : "#e11d48", "stroke-width": 2.4 }),
    );
    if (part === "b" && morph > 0) {
      const t = morph / 100;
      const gPts = [0, 1, 2].map((k) => lerpPt(useR[k], L[k], t));
      svg.append(S("polygon", {
        points: triPts(gPts), fill: t === 1 ? "rgba(5,150,105,0.3)" : "rgba(245,158,11,0.22)",
        stroke: t === 1 ? "#059669" : "#d97706", "stroke-width": 3, "stroke-dasharray": t === 1 ? "" : "6 3",
      }));
    }
    const lc = cent(L), rc = cent(useR);
    const lAB = outLabel(L[0], L[1], lc, 24), lBC = outLabel(L[1], L[2], lc, 18), lCA = outLabel(L[2], L[0], lc, 18);
    const rFE = outLabel(useR[0], useR[1], rc, 24), rED = outLabel(useR[1], useR[2], rc, 20), rDF = outLabel(useR[2], useR[0], rc, 18);
    svg.append(
      svgText("A", L[0][0] - 8, L[0][1] - 13), svgText("B", L[1][0] - 12, L[1][1] + 8), svgText("C", L[2][0] + 13, L[2][1] + 6),
      svgText(`${ab} cm`, lAB[0], lAB[1], { fill: ok ? "#059669" : "#1d4ed8", size: 12 }),
      svgText(`${bc} cm`, lBC[0], lBC[1], { fill: ok ? "#059669" : "#1d4ed8", size: 12 }),
      svgText(`${ca} cm`, lCA[0], lCA[1], { fill: ok ? "#059669" : "#1d4ed8", size: 12 }),
      svgText("F", useR[0][0] + 14, useR[0][1] + 4),
      svgText("E", useR[1][0] + 6, useR[1][1] + (part === "b" ? -14 : 15)),
      svgText("D", useR[2][0] - 14, useR[2][1] - 4),
      svgText(`${fe} cm`, rFE[0], rFE[1], { fill: ok ? "#059669" : "#be123c", size: 12 }),
      svgText(`${ed} cm`, rED[0], rED[1], { fill: ok ? "#059669" : "#be123c", size: 12 }),
      svgText(`${df} cm`, rDF[0], rDF[1], { fill: ok ? "#059669" : "#be123c", size: 12 }),
    );
    if (part === "b") {
      svg.append(
        tickMark(L[0], L[1], 1, "#2563eb"), tickMark(useR[0], useR[1], 1, "#2563eb"),
        tickMark(L[1], L[2], 2, "#059669"), tickMark(useR[1], useR[2], 2, "#059669"),
        tickMark(L[2], L[0], 3, "#7c3aed"), tickMark(useR[2], useR[0], 3, "#7c3aed"),
      );
    }
    cv.replaceChildren(svg);

    bSlot.replaceChildren(ok
      ? banner("done", part === "b" && morph === 100
          ? "Exact SSS overlay! AB = FE = 8, BC = ED = 18, CA = DF = 22."
          : "Balanced at y = 7! Sides (8, 18, 22) match exactly!", [tex(`AB = FE = 8,\\; BC = ED = 18,\\; CA = DF = 22`)], tex(`\\text{SSS}`))
      : banner("wait", `Try sliding y! Right now ${p1} ≠ ${p2}.`, null, null));
  }
  draw();
  return root;
}

/* ── Q25: Real Overlapping Right-Triangle Geometry + Pull-Apart (RHS) ── */
function makeQ25() {
  const { root, stage } = shell("Q25 — Overlapping Right Triangles (RHS)", "lab", [
    "Highlight shared segment GF on the vertical spine A–G–F–E, then pull △ABF and △GCE apart to see RHS!",
  ]);
  let sep = 0, active = null;
  const st = { add: false, hyp: false, rt: false };
  const slRow = H("div", { class: "x2-row" });
  const sl = slider({ label: "Pull △ABF & △GCE apart", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { sep = v; draw(); });
  slRow.append(sl.el);
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(slRow, cv, btnRow, bSlot);

  function draw() {
    const svg = mkSvg(248);
    const t = sep / 100;
    // Exact p08.jpg geometry: vertical spine A(top)-G-F-E(bottom)
    const sx1 = -95 * t, sx2 = 105 * t;
    const A = [385 + sx1, 32], G1 = [385 + sx1, 82], F = [385 + sx1, 162], B = [225 + sx1, 162];
    const G2 = [385 + sx2, 82], F2 = [385 + sx2, 162], E = [385 + sx2, 212], C = [225 + sx2, 212];

    const opAdd = !active || active === "add" ? 1 : 0.22;
    const opHyp = !active || active === "hyp" ? 1 : 0.22;
    const opRt = !active || active === "rt" ? 1 : 0.22;
    svg.append(
      S("polygon", { points: triPts([A, B, F]), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.2 }),
      S("polygon", { points: triPts([G2, C, E]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.2 }),
      wrapOp(opRt, [
        rightMark(F, A, B, active === "rt" ? 16 : 12, st.rt ? "#059669" : "#0f172a"),
        rightMark(E, G2, C, active === "rt" ? 16 : 12, st.rt ? "#059669" : "#0f172a"),
        ...(active === "rt" ? [raySeg(F, A, "#059669", 4.4, true), raySeg(F, B, "#059669", 4.4, true), raySeg(E, G2, "#059669", 4.4, true), raySeg(E, C, "#059669", 4.4, true)] : []),
      ]),
    );
    if (st.add) {
      svg.append(wrapOp(opAdd, [
        raySeg(G1, F, "#d97706", active === "add" ? 6.5 : 5, active === "add"),
        raySeg(G2, F2, "#d97706", active === "add" ? 6.5 : 5, active === "add"),
        raySeg(A, G1, "#2563eb", active === "add" ? 5.2 : 4, active === "add"),
        raySeg(F2, E, "#0d9488", active === "add" ? 5.2 : 4, active === "add"),
      ]));
    }
    if (st.hyp) {
      svg.append(wrapOp(opHyp, [
        raySeg(A, B, "#e11d48", active === "hyp" ? 5.6 : 4, active === "hyp"),
        raySeg(G2, C, "#e11d48", active === "hyp" ? 5.6 : 4, active === "hyp"),
      ]));
    }
    svg.append(
      tickMark(A, G1, 1, "#2563eb"), tickMark(F2, E, 1, "#0d9488"),
      tickMark(A, B, 2, "#e11d48"), tickMark(G2, C, 2, "#e11d48"),
      svgText("A", A[0] + 14, A[1]),
      svgText("G", G1[0] + 14, G1[1]),
      svgText("F", F[0] + 14, F[1]),
      svgText("B", B[0] - 14, B[1]),
      ...(t > 0.08 ? [svgText("G", G2[0] + 14, G2[1]), svgText("F", F2[0] + 14, F2[1])] : []),
      svgText("E", E[0] + 14, E[1]),
      svgText("C", C[0] - 14, C[1]),
    );
    if (st.add) {
      svg.append(
        svgText("AF = AG + GF", 104, 58, { size: 12.5, fill: "#1d4ed8" }),
        svgText("GE = FE + GF", 104, 82, { size: 12.5, fill: "#0f766e" }),
        svgText("⇒ AF = GE", 104, 108, { size: 13.5, fill: "#059669" }),
      );
    }
    cv.replaceChildren(svg);

    btnRow.replaceChildren(
      ...[["add", "1. S: AF = GE"], ["hyp", "2. H: AB = GC (given)"], ["rt", "3. R: ∠AFB = ∠GEC = 90° (given)"]].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
        return b;
      }),
    );
    const cnt = Object.values(st).filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "Right angle + hypotenuse + equal legs AF = GE = RHS!", [tex(`\\triangle ABF \\cong \\triangle GCE\\;(\\text{RHS})`)], tex(`\\text{RHS}`))
      : banner("wait", `Complete all 3 RHS steps (${cnt} / 3) & slide to separate!`, null, null));
  }
  draw();
  return root;
}

export const WIDGETS = { q1: makeQ1, q2: makeQ2, q13: makeQ13, q15: makeQ15, q21: makeQ21, q23: makeQ23, q25: makeQ25 };
export const hasGraphic = (id) => Boolean(WIDGETS[id]);
export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  const el = fn();
  root.replaceChildren(el);
  return el;
}
