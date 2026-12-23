/**
 * Interactive geometry labs for S2 JM15 (C) Proofs Related to Congruent 2D-Figures.
 * 8 printed diamond questions: q1, q3, q5, q6, q11, q15, q17, q21.
 * Bold Studio v2, 100% English, 100% genuine LaTeX (tex()), exact Euclidean geometry,
 * crisp SVG angle arcs, pulsing click targets, and smooth morph/pull-apart sliders.
 */

import { S, H, tex, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px";
const tag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

function mkSvg(h = 225) { return S("svg", { class: "x2-svg", viewBox: `0 0 ${SW} ${h}`, role: "img" }); }
function fixStatCase(el) { el.querySelectorAll(".k").forEach((k) => { k.style.textTransform = "none"; }); return el; }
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
function shiftPts(pts, dx, dy) { return pts.map(([x, y]) => [x + dx, y + dy]); }
function rightMark(v, p1, p2, s = 12, col = "#0f172a") {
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
  if (dbl) g.append(S("path", { d: arcD(Math.max(8, r - 4.8)), fill: "none", stroke: color, "stroke-width": Math.max(1.5, sw - 0.3) }));
  const mid = a1 + diff / 2;
  return { g, mid, labelAt: (dist = r + 14) => [v[0] + dist * Math.cos(mid), v[1] + dist * Math.sin(mid)] };
}
function raySeg(p1, p2, col, w = 4.4, pulse = false) {
  return S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, "stroke-width": w, "stroke-linecap": "round", class: pulse ? "x2-pulse" : "" });
}
function wrapOp(op, nodes) {
  const g = S("g", op < 1 ? { opacity: op } : {});
  nodes.forEach((n) => g.append(n));
  return g;
}
function chevron(cx, cy, col = "#059669", dir = 1) {
  return S("path", {
    d: `M ${cx - 5 * dir} ${cy - 4.5} L ${cx + 0.5 * dir} ${cy} L ${cx - 5 * dir} ${cy + 4.5} M ${cx + 1 * dir} ${cy - 4.5} L ${cx + 6.5 * dir} ${cy} L ${cx + 1 * dir} ${cy + 4.5}`,
    fill: "none", stroke: col, "stroke-width": 2.3, "stroke-linecap": "round", "stroke-linejoin": "round",
  });
}

/* ── Q1: Bow-Tie Vertical Angles Lab (ASA) ── */
function makeQ1() {
  const { root, stage } = shell("Q1 — Bow-Tie Vertical Angles (ASA)", "match", [
    "Tap the pulsing crossing at E (or the buttons below) to reveal the vertically opposite angles and prove ASA!",
  ]);
  const st = { ang: false, side: false, vert: false };
  let active = null;
  const cv = H("div", { class: "x2-canvas" });
  const row = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(cv, row, bSlot);

  function draw() {
    const svg = mkSvg(215);
    const A = [235, 50], B = [160, 172], C = [425, 50], D = [500, 172];
    const E = [330, A[1] + ((330 - A[0]) / (D[0] - A[0])) * (D[1] - A[1])];
    svg.append(
      S("polygon", { points: triPts([A, B, E]), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts([C, D, E]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.4 }),
      tickMark(A, E, 1, st.side ? "#e11d48" : "#64748b"), tickMark(C, E, 1, st.side ? "#e11d48" : "#64748b"),
    );
    const opAng = !active || active === "ang" ? 1 : 0.22;
    const opSide = !active || active === "side" ? 1 : 0.22;
    const opVert = !active || active === "vert" ? 1 : 0.22;
    if (st.side) {
      const hi = active === "side";
      svg.append(wrapOp(opSide, [
        raySeg(A, E, "#e11d48", hi ? 5.6 : 4, hi), raySeg(C, E, "#e11d48", hi ? 5.6 : 4, hi),
      ]));
    }
    if (st.ang) {
      const hi = active === "ang";
      svg.append(wrapOp(opAng, [
        angArcSvg(A, B, E, hi ? 29 : 24, "#2563eb", hi ? 0.42 : 0.24, hi ? 3.2 : 2.4, hi).g,
        angArcSvg(C, D, E, hi ? 29 : 24, "#2563eb", hi ? 0.42 : 0.24, hi ? 3.2 : 2.4, hi).g,
        ...(hi ? [raySeg(A, B, "#2563eb", 4.2, true), raySeg(A, E, "#2563eb", 4.2, true), raySeg(C, D, "#2563eb", 4.2, true), raySeg(C, E, "#2563eb", 4.2, true)] : []),
      ]));
    }
    const hiV = active === "vert";
    const vArcL = angArcSvg(E, A, B, hiV ? 31 : 26, st.vert ? "#059669" : "#d97706", hiV ? 0.42 : (st.vert ? 0.28 : 0.14), hiV ? 3.2 : 2.4, hiV || !st.vert);
    const vArcR = angArcSvg(E, C, D, hiV ? 31 : 26, st.vert ? "#059669" : "#d97706", hiV ? 0.42 : (st.vert ? 0.28 : 0.14), hiV ? 3.2 : 2.4, hiV || !st.vert);
    const vBtn = S("g", { class: "x2-hit", opacity: st.vert ? opVert : 1 });
    vBtn.append(
      vArcL.g, vArcR.g,
      ...(hiV ? [raySeg(E, A, "#059669", 4, true), raySeg(E, B, "#059669", 4, true), raySeg(E, C, "#059669", 4, true), raySeg(E, D, "#059669", 4, true)] : []),
      S("circle", { cx: E[0], cy: E[1], r: 15, fill: st.vert ? "#d1fae5" : "#fffbeb", stroke: st.vert ? "#059669" : "#d97706", "stroke-width": 2.2, class: st.vert ? "" : "x2-pulse" }),
      svgText(st.vert ? "=" : "Tap", E[0], E[1] + 1, { size: 11, fill: st.vert ? "#065f46" : "#92400e" }),
    );
    vBtn.addEventListener("click", () => { if (!st.vert) { st.vert = true; active = "vert"; } else { active = active === "vert" ? null : "vert"; } draw(); });
    svg.append(
      vBtn,
      svgText("A", A[0] - 12, A[1] - 10), svgText("B", B[0] - 14, B[1] + 6),
      svgText("C", C[0] + 12, C[1] - 10), svgText("D", D[0] + 14, D[1] + 6),
      svgText("E", E[0], E[1] + 28),
    );
    if (st.ang) svg.append(wrapOp(opAng, [svgText("∠A = ∠C", 330, 28, { fill: "#1d4ed8", size: 12.5 })]));
    if (st.side) svg.append(wrapOp(opSide, [svgText("AE = CE", 330, 52, { fill: "#be123c", size: 12.5 })]));
    cv.replaceChildren(svg);

    row.replaceChildren(...[["ang", "1. ∠BAE = ∠DCE (given)"], ["side", "2. AE = CE (given)"], ["vert", "3. ∠AEB = ∠CED (vert. opp. ∠s)"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
      b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
      return b;
    }));
    const cnt = Object.values(st).filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "Vertically opposite angles lock ASA!", [tex(`\\triangle ABE \\cong \\triangle CDE\\;(\\text{ASA})`)], tex(`\\text{ASA}`))
      : banner("wait", `Tap the pulsing crossing E or buttons (${cnt} / 3)!`, null, null));
  }
  draw();
  return root;
}

/* ── Q3: Straight-Line Adjacent-Angle Lab (ASA) ── */
function makeQ3() {
  const { root, stage } = shell("Q3 — Straight-Line Adjacent Angles (ASA)", "lab", [
    "Tap the pulsing common side AE & unlock ∠AEB = ∠AEC using adj. ∠s on st. line AEF!",
  ]);
  const st = { bis: false, com: false, adj: false };
  let active = null;
  const cv = H("div", { class: "x2-canvas" });
  const row = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(cv, row, bSlot);

  function draw() {
    const svg = mkSvg(228);
    const A = [330, 30], E = [330, 128], F = [330, 206], B = [212, 188], C = [448, 188];
    svg.append(
      S("polygon", { points: triPts([A, B, E]), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts([A, C, E]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.4 }),
      S("line", { x1: E[0], y1: E[1], x2: F[0], y2: F[1], stroke: "#475569", "stroke-width": 2, "stroke-dasharray": "5 3" }),
    );
    const opB = !active || active === "bis" ? 1 : 0.22;
    const opC = !active || active === "com" ? 1 : 0.22;
    const opA = !active || active === "adj" ? 1 : 0.22;
    const aeG = S("g", { class: "x2-hit", opacity: st.com ? opC : 1 });
    aeG.append(
      S("line", { x1: A[0], y1: A[1], x2: E[0], y2: E[1], stroke: "transparent", "stroke-width": 18 }),
      S("line", { x1: A[0], y1: A[1], x2: E[0], y2: E[1], stroke: st.com ? "#059669" : "#f59e0b", "stroke-width": active === "com" ? 6.2 : (st.com ? 4.4 : 6.2), "stroke-opacity": st.com ? 1 : 0.45, class: (!st.com || active === "com") ? "x2-pulse" : "" }),
    );
    aeG.addEventListener("click", () => { if (!st.com) { st.com = true; active = "com"; } else { active = active === "com" ? null : "com"; } draw(); });
    svg.append(aeG);

    if (st.bis) {
      const hi = active === "bis";
      svg.append(wrapOp(opB, [
        angArcSvg(A, B, E, hi ? 33 : 28, "#2563eb", hi ? 0.42 : 0.24, hi ? 3.2 : 2.3, hi).g,
        angArcSvg(A, E, C, hi ? 33 : 28, "#2563eb", hi ? 0.42 : 0.24, hi ? 3.2 : 2.3, hi).g,
        ...(hi ? [raySeg(A, B, "#2563eb", 4.2, true), raySeg(A, E, "#2563eb", 4.2, true), raySeg(A, C, "#2563eb", 4.2, true)] : []),
      ]));
    }
    const aBL = angArcSvg(E, B, F, 24, "#0d9488", 0.22, 2.2);
    const aBR = angArcSvg(E, F, C, 24, "#0d9488", 0.22, 2.2);
    const hiA = active === "adj";
    const aUL = angArcSvg(E, A, B, hiA ? 31 : 26, st.adj ? "#e11d48" : "#d97706", hiA ? 0.42 : (st.adj ? 0.24 : 0.14), hiA ? 3.2 : 2.2, hiA || !st.adj, true);
    const aUR = angArcSvg(E, A, C, hiA ? 31 : 26, st.adj ? "#e11d48" : "#d97706", hiA ? 0.42 : (st.adj ? 0.24 : 0.14), hiA ? 3.2 : 2.2, hiA || !st.adj, true);
    svg.append(
      wrapOp(opA, [aBL.g, aBR.g, aUL.g, aUR.g, ...(hiA ? [raySeg(E, A, "#e11d48", 4, true), raySeg(E, B, "#e11d48", 4, true), raySeg(E, C, "#e11d48", 4, true)] : []), svgText("θ", aBL.labelAt(37)[0], aBL.labelAt(37)[1], { size: 12, fill: "#0f766e" }), svgText("θ", aBR.labelAt(37)[0], aBR.labelAt(37)[1], { size: 12, fill: "#0f766e" }), svgText(st.adj ? "180°−θ" : "?", 286, 110, { size: 11.5, fill: st.adj ? "#be123c" : "#b45309" }), svgText(st.adj ? "180°−θ" : "?", 376, 110, { size: 11.5, fill: st.adj ? "#be123c" : "#b45309" })]),
      svgText("A", A[0], A[1] - 14), svgText("E", E[0] - 28, E[1] + 22),
      svgText("F", F[0], F[1] + 13), svgText("B", B[0] - 14, B[1]), svgText("C", C[0] + 14, C[1]),
    );
    cv.replaceChildren(svg);
    row.replaceChildren(...[["bis", "1. ∠BAE = ∠CAE (given)"], ["com", "2. AE = AE (common side)"], ["adj", "3. ∠AEB = ∠AEC (adj. ∠s on st. line)"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
      b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
      return b;
    }));
    const cnt = Object.values(st).filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "Adj. ∠s on st. line proved ∠AEB = ∠AEC — ASA!", [tex(`\\triangle ABE \\cong \\triangle ACE\\;(\\text{ASA})`)], tex(`\\text{ASA}`))
      : banner("wait", `Unlock all 3 proof items (${cnt} / 3)!`, null, null));
  }
  draw();
  return root;
}

/* ── Q5: Exact 30°-60°-90° Exterior-Angle & Isosceles Chain ── */
function makeQ5() {
  const { root, stage } = shell("Q5 — Exterior Angle → RHS → Isosceles", "lab", [
    "Step (a) proves △ABE ≅ △ADE via ext. ∠; step (b) proves AE = CE!",
  ]);
  let part = "a", active = null;
  const st = { ade: false, hyp: false, side: false, dae: false, iso: false };
  const segs = H("div", { class: "x2-segs" });
  const cv = H("div", { class: "x2-canvas" });
  const row = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(segs, cv, row, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Prove △ABE ≅ △ADE"], ["b", "(b) Prove AE = CE"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      b.addEventListener("click", () => { part = k; draw(); });
      return b;
    }));
    // Exact 30°-60°-90° Euclidean coordinates: A-D-C collinear, DE ⊥ AC, AB=AD, AE=EC!
    const s = 132, s3 = Math.sqrt(3);
    const B = [185, 184], A = [185, 184 - s];
    const C = [185 + s * s3, 184];
    const E = [185 + s / s3, 184];
    const D = [185 + (s / 2) * s3, 184 - s / 2];

    const svg = mkSvg(224);
    const a60 = angArcSvg(E, D, C, 24, "#e11d48", 0.22, 2.2);
    const a30 = angArcSvg(C, E, D, 34, "#e11d48", 0.22, 2.2);
    const p60 = a60.labelAt(38), p30 = a30.labelAt(49);
    svg.append(
      S("polygon", { points: triPts([A, B, E]), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.3 }),
      S("polygon", { points: triPts([A, D, E]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.3 }),
      S("line", { x1: D[0], y1: D[1], x2: C[0], y2: C[1], stroke: "#475569", "stroke-width": 2.2 }),
      S("line", { x1: E[0], y1: E[1], x2: C[0], y2: C[1], stroke: st.iso ? "#059669" : "#475569", "stroke-width": st.iso ? 4.5 : 2.2 }),
      S("line", { x1: A[0], y1: A[1], x2: E[0], y2: E[1], stroke: st.iso ? "#059669" : "#2563eb", "stroke-width": st.iso ? 4.5 : 2.2 }),
      rightMark(B, A, E, 12),
      a60.g, svgText("60°", p60[0], p60[1], { size: 11.5, fill: "#be123c" }),
      a30.g, svgText("30°", p30[0], p30[1], { size: 11.5, fill: "#be123c" }),
      tickMark(A, B, 1, "#2563eb"), tickMark(A, D, 1, "#2563eb"),
      svgText("A", A[0] - 12, A[1] - 6), svgText("B", B[0] - 14, B[1] + 6),
      svgText("C", C[0] + 14, C[1] + 6), svgText("E", E[0], E[1] + 16), svgText("D", D[0] + 12, D[1] - 12),
    );
    const opR = !active || active === "ade" ? 1 : 0.22;
    const opH = !active || active === "hyp" ? 1 : 0.22;
    const opS = !active || active === "side" ? 1 : 0.22;
    if (st.hyp) {
      svg.append(wrapOp(opH, [raySeg(A, E, "#d97706", active === "hyp" ? 6.0 : 4.4, active === "hyp")]));
    }
    if (st.side) {
      svg.append(wrapOp(opS, [
        raySeg(A, B, "#2563eb", active === "side" ? 5.6 : 4.2, active === "side"),
        raySeg(A, D, "#2563eb", active === "side" ? 5.6 : 4.2, active === "side"),
      ]));
    }
    if (st.ade) {
      svg.append(wrapOp(opR, [
        rightMark(D, A, E, active === "ade" ? 14 : 11, "#059669"),
        rightMark(B, A, E, active === "ade" ? 15 : 12, "#059669"),
        ...(active === "ade" ? [raySeg(D, A, "#059669", 4, true), raySeg(D, E, "#059669", 4, true), raySeg(B, A, "#059669", 4, true), raySeg(B, E, "#059669", 4, true)] : []),
        svgText("90°", D[0] - 26, D[1] + 7, { fill: "#059669", size: 11.5 }),
      ]));
    }
    if (st.dae) {
      const hi = active === "dae";
      const aDae = angArcSvg(A, E, D, hi ? 39 : 34, "#7c3aed", hi ? 0.44 : 0.25, hi ? 3.2 : 2.4, hi);
      const pDae = aDae.labelAt(hi ? 54 : 49);
      svg.append(aDae.g, svgText("30°", pDae[0], pDae[1], { fill: "#6d28d9", size: 11.5 }));
      if (hi) svg.append(angArcSvg(C, E, D, 38, "#7c3aed", 0.42, 3.2, true).g, raySeg(A, E, "#7c3aed", 4, true), raySeg(A, D, "#7c3aed", 4, true), raySeg(C, E, "#7c3aed", 4, true), raySeg(C, D, "#7c3aed", 4, true));
    }
    if (st.iso) {
      const hi = active === "iso";
      svg.append(raySeg(A, E, "#059669", hi ? 5.6 : 4.2, hi), raySeg(C, E, "#059669", hi ? 5.6 : 4.2, hi), tickMark(A, E, 2, "#059669"), tickMark(C, E, 2, "#059669"));
    }
    cv.replaceChildren(svg);

    if (part === "a") {
      const rhsOk = st.ade && st.hyp && st.side;
      row.replaceChildren(
        ...[
          ["ade", "1. R: ∠ADE = 90° (ext. ∠ of △)"],
          ["hyp", "2. H: AE = AE (common side)"],
          ["side", "3. S: AB = AD (given)"],
        ].map(([k, lbl]) => {
          const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
          b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
          return b;
        }),
      );
      bSlot.replaceChildren(rhsOk
        ? banner("done", "All 3 RHS pillars checked: Right ∠ + Hypotenuse AE + Side AB = AD. Now open (b).", [tex(`\\triangle ABE \\cong \\triangle ADE\\;(\\text{RHS})`)], tex(`\\text{RHS}`))
        : banner("wait", `Check all 3 RHS conditions (${[st.ade, st.hyp, st.side].filter(Boolean).length} / 3): R, H, and S.`, null, null));
    } else {
      row.replaceChildren(
        ...[["dae", "1. Find ∠DAE = 30°"], ["iso", "2. ∠DAE = ∠ACE → AE = CE"]].map(([k, lbl]) => {
          const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
          b.addEventListener("click", () => { if (k === "iso" && !st.dae) return; if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
          return b;
        }),
      );
      bSlot.replaceChildren(st.iso
        ? banner("done", "Equal angles 30° — AE = CE (sides opp. equal ∠s)!", [tex(`\\angle CAE = \\angle ACE = 30^\\circ \\implies AE = CE`)], tex(`\\text{Yes!}`))
        : banner("wait", "Solve 2∠DAE + 90° + 30° = 180° to get ∠DAE = 30°.", null, null));
    }
  }
  draw();
  return root;
}

/* ── Q6: Parallel-Line Z-Angle Unlocker (RHS) ── */
function makeQ6() {
  const { root, stage } = shell("Q6 — Parallel-Line Z-Angle Unlocker", "lab", [
    "Check all 3 RHS pillars (R, H, S) and smoothly slide the triangles apart!",
  ]);
  const st = { r: false, h: false, s: false };
  let sep = 0, active = null;
  const slRow = H("div", { class: "x2-row" });
  const sl6 = slider({ label: "Slide triangles apart", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { sep = v; draw(); });
  slRow.append(sl6.el);
  const cv = H("div", { class: "x2-canvas" });
  const row = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(slRow, cv, row, bSlot);

  function draw() {
    const svg = mkSvg(228);
    const sx = sep * 0.72;
    const A = [235 - sx, 178], B = [330 - sx, 178], C1 = [330 - sx, 48];
    const C2 = [330 + sx, 48], D = [425 + sx, 48], B2 = [330 + sx, 178];
    svg.append(
      S("polygon", { points: triPts([A, B, C1]), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts([C2, D, B2]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.4 }),
      rightMark(C2, D, B2, 12, st.r ? "#e11d48" : "#0f172a"),
      tickMark(A, C1, 1, st.h ? "#2563eb" : "#64748b"), tickMark(D, B2, 1, st.h ? "#2563eb" : "#64748b"),
      chevron((A[0] + B[0]) / 2, B[1], st.r ? "#e11d48" : "#475569", 1),
      chevron((C2[0] + D[0]) / 2, C2[1], st.r ? "#e11d48" : "#475569", 1),
      svgText("A", A[0] - 14, A[1] + 6), svgText("B", B[0] - 2, B[1] + 15),
      svgText("C", C1[0] - 2, C1[1] - 14), svgText("D", D[0] + 14, D[1] - 6),
      ...(sx > 8 ? [svgText("C", C2[0] - 2, C2[1] - 14), svgText("B", B2[0] + 2, B2[1] + 15)] : []),
    );
    const opR = !active || active === "r" ? 1 : 0.22;
    const opH = !active || active === "h" ? 1 : 0.22;
    const opS = !active || active === "s" ? 1 : 0.22;
    if (st.r) {
      const hi = active === "r";
      svg.append(wrapOp(opR, [
        S("polyline", { points: triPts([A, B, C1]), fill: "none", stroke: "#e11d48", "stroke-width": hi ? 5.2 : 4, class: hi ? "x2-pulse" : "" }),
        raySeg(C2, D, "#e11d48", hi ? 5.2 : 4, hi),
        rightMark(B, A, C1, hi ? 16 : 13, "#e11d48"),
        rightMark(C2, D, B2, hi ? 16 : 12, "#e11d48"),
        svgText("90°", B[0] - 28, B[1] - 20, { size: 11.5, fill: "#be123c" }),
      ]));
    }
    if (st.h) {
      const hi = active === "h";
      svg.append(wrapOp(opH, [
        raySeg(A, C1, "#2563eb", hi ? 5.8 : 4.4, hi), raySeg(D, B2, "#2563eb", hi ? 5.8 : 4.4, hi),
      ]));
    }
    if (st.s) {
      const hi = active === "s";
      svg.append(wrapOp(opS, [
        raySeg(B, C1, "#059669", hi ? 5.8 : 4.4, hi), raySeg(C2, B2, "#059669", hi ? 5.8 : 4.4, hi),
      ]));
    }
    cv.replaceChildren(svg);
    row.replaceChildren(
      ...[
        ["r", "1. R: ∠ABC = ∠DCB = 90° (alt. ∠s, AB // CD)"],
        ["h", "2. H: AC = DB (given)"],
        ["s", "3. S: BC = CB (common side)"],
      ].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
        return b;
      }),
    );
    const cnt = [st.r, st.h, st.s].filter(Boolean).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "All 3 RHS pillars checked: Right ∠ + Hypotenuse AC = DB + Common side BC = RHS.", [tex(`\\triangle ABC \\cong \\triangle DCB\\;(\\text{RHS})`)], tex(`\\text{RHS}`))
      : banner("wait", `Check all 3 RHS conditions (${cnt} / 3): R, H, and S.`, null, null));
  }
  draw();
  return root;
}

/* ── Q11: Mirror-Fold Equilateral Proof Lab (exact 30°-60°-90°) ── */
function makeQ11() {
  const { root, stage } = shell("Q11 — Mirror-Fold Equilateral Lab", "lab", [
    "Fold △PQN onto △PRN, then tap the pulsing angle badges to prove △PQR is equilateral!",
  ]);
  let fold = 0;
  const st = { npr: false, pqn: false, prn: false };
  const slRow = H("div", { class: "x2-row" });
  const sl = slider({ label: "Fold △PQN → △PRN", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { fold = v; draw(); });
  slRow.append(sl.el);
  const cv = H("div", { class: "x2-canvas" });
  const proof = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(slRow, cv, proof, bSlot);

  function draw() {
    const svg = mkSvg(228);
    const P = [330, 32], N = [330, 188], Q = [240, 188], R = [420, 188]; // exact 30°-60°-90°
    const Qm = lerpPt(Q, R, fold / 100);
    svg.append(
      S("polygon", { points: triPts([P, Q, N]), fill: "rgba(37,99,235,0.12)", stroke: "#2563eb", "stroke-width": 2.3 }),
      S("polygon", { points: triPts([P, N, R]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.3 }),
      ...(fold > 0 ? [S("polygon", { points: triPts([P, Qm, N]), fill: "rgba(37,99,235,0.25)", stroke: "#1d4ed8", "stroke-width": 2.5 })] : []),
      rightMark(N, P, R, 11),
      svgText("P", P[0], P[1] - 13, { size: 14 }), svgText("Q", Q[0] - 15, Q[1] + 2, { size: 14, fill: "#1d4ed8" }),
      svgText("N", N[0], N[1] + 15, { size: 14 }), svgText("R", R[0] + 15, R[1] + 2, { size: 14, fill: "#0f766e" }),
    );
    const aL = angArcSvg(P, Q, N, 34, "#2563eb", 0.24, 2.3);
    svg.append(aL.g, svgText("30°", aL.labelAt(49)[0] - 3, aL.labelAt(49)[1] + 4, { size: 11, fill: "#1d4ed8" }));
    if (st.npr) {
      const aR = angArcSvg(P, N, R, 34, "#0d9488", 0.24, 2.3);
      const aTot = angArcSvg(P, Q, R, 24, "#7c3aed", 0.18, 2.2);
      svg.append(aR.g, aTot.g, svgText("30°", aR.labelAt(49)[0] + 3, aR.labelAt(49)[1] + 4, { size: 11, fill: "#0f766e" }));
      svg.append(S("rect", { x: 288, y: 100, width: 84, height: 22, rx: 11, fill: "#7c3aed" }), svgText("∠QPR = 60°", 330, 111, { size: 11, fill: "#fff" }));
    }
    const aQ = angArcSvg(Q, P, N, 24, st.pqn ? "#059669" : "#d97706", st.pqn ? 0.24 : 0.16, 2.2, !st.pqn);
    const aRv = angArcSvg(R, P, N, 24, st.prn ? "#059669" : "#d97706", st.prn ? 0.24 : 0.16, 2.2, !st.prn);
    svg.append(aQ.g, aRv.g);

    const pill = (txt, x, y, ok, fn, w = 96) => {
      const g = S("g", { class: "x2-hit" });
      g.append(
        S("rect", { x: x - w / 2, y: y - 12, width: w, height: 24, rx: 12, fill: ok ? "#059669" : "#fffbeb", stroke: ok ? "#059669" : "#d97706", "stroke-width": 1.8, class: ok ? "" : "x2-pulse" }),
        svgText(txt, x, y + 1, { size: 11, fill: ok ? "#fff" : "#92400e" }),
      );
      g.addEventListener("click", fn);
      return g;
    };
    svg.append(
      pill(st.npr ? "∠NPR = 30°" : "Tap ∠NPR", 442, 78, st.npr, () => { st.npr = true; draw(); }, 94),
      pill(st.pqn ? "∠PQN = 60°" : "Tap ∠PQN", 174, 152, st.pqn, () => { st.pqn = true; draw(); }, 94),
      pill(st.prn ? "∠PRN = 60°" : "Tap ∠PRN", 486, 152, st.prn, () => { st.prn = true; draw(); }, 94),
    );
    cv.replaceChildren(svg);

    proof.replaceChildren(
      tag("Proof Chain (Continuous)", "#1d4ed8", "#eff6ff"),
      H("div", { style: "font-size:12.5px;display:flex;flex-direction:column;gap:4px" }, [
        H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.npr ? "#f0fdfa" : "#f8fafc"}` }, [st.npr ? tex(`\\triangle PQN \\cong \\triangle PRN \\implies \\angle NPR = 30^\\circ`) : "Tap the pulsing amber badge to unlock ∠NPR…"]),
        H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.npr ? "#f5f3ff" : "#f8fafc"}` }, [st.npr ? tex(`\\angle QPR = 30^\\circ + 30^\\circ = 60^\\circ`) : "Tap ∠NPR to compute ∠QPR…"]),
        H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.pqn && st.prn ? "#ecfdf5" : "#f8fafc"}` }, [st.pqn && st.prn ? tex(`90^\\circ = 30^\\circ + \\angle PQN \\implies \\angle PQN = \\angle PRN = 60^\\circ`) : "Tap ∠PQN & ∠PRN to find both base angles…"]),
      ]),
    );
    bSlot.replaceChildren(st.npr && st.pqn && st.prn
      ? banner("done", "All three angles equal 60° — equilateral!", [tex(`\\angle QPR = \\angle PQN = \\angle PRN = 60^\\circ`)], tex(`\\text{Yes!}`))
      : banner("wait", "Tap the pulsing amber angle badges on the triangle!", null, null));
  }
  draw();
  return root;
}

/* ── Q15: Perimeter Detective WITH Live Quadrilateral Diagrams ── */
function makeQ15() {
  const { root, stage } = shell("Q15 — Perimeter Detective", "cut", [
    "Slide PQ until perimeter = 36 (PQ = 11), then click every side of PQRS to test against WX = 12!",
  ]);
  let pq = 8;
  const tested = [false, false, false, false];
  const slRow = H("div", { class: "x2-row" });
  const sl15 = slider({ label: "Test length of PQ", min: 5, max: 16, step: 1, value: 8, fmt: (v) => `${v} cm`, play: false }).on((v) => { pq = v; draw(); });
  slRow.append(sl15.el);
  const cv = H("div", { class: "x2-canvas" });
  const stats = H("div", { class: "x2-stats" });
  const bSlot = H("div");
  stage.append(slRow, cv, stats, bSlot);

  function draw() {
    const per = pq + 13 + 5 + 7;
    const found = pq === 11;
    const svg = mkSvg(205);
    // Left quadrilateral PQRS (dynamic top width reflecting pq)
    const topW = 86 + (pq - 5) * 6;
    const P = [96, 62], Q = [96 + topW, 62], R = [235, 162], Sp = [84, 152];
    const sides = [
      { nm: "PQ", val: pq, p1: P, p2: Q, lx: (P[0] + Q[0]) / 2, ly: 42 },
      { nm: "QR", val: 13, p1: Q, p2: R, lx: (Q[0] + R[0]) / 2 + 24, ly: 112 },
      { nm: "RS", val: 5, p1: R, p2: Sp, lx: (R[0] + Sp[0]) / 2, ly: 178 },
      { nm: "SP", val: 7, p1: Sp, p2: P, lx: 56, ly: 108 },
    ];
    svg.append(S("polygon", { points: triPts([P, Q, R, Sp]), fill: found ? "rgba(5,150,105,0.08)" : "rgba(37,99,235,0.08)", stroke: "#94a3b8", "stroke-width": 1.6 }));
    sides.forEach((sd, i) => {
      const g = S("g", { class: found ? "x2-hit" : "" });
      const col = tested[i] ? "#e11d48" : (found ? "#f59e0b" : "#2563eb");
      g.append(
        S("line", { x1: sd.p1[0], y1: sd.p1[1], x2: sd.p2[0], y2: sd.p2[1], stroke: "transparent", "stroke-width": 18 }),
        S("line", { x1: sd.p1[0], y1: sd.p1[1], x2: sd.p2[0], y2: sd.p2[1], stroke: col, "stroke-width": found && !tested[i] ? 5.2 : 3.2, class: found && !tested[i] ? "x2-pulse" : "" }),
        svgText(tested[i] ? `${sd.val} ≠ 12` : `${sd.nm}=${sd.val}`, sd.lx, sd.ly, { size: 12, fill: tested[i] ? "#be123c" : (found ? "#b45309" : "#1d4ed8") }),
      );
      if (found) g.addEventListener("click", () => { tested[i] = true; draw(); });
      svg.append(g);
    });
    svg.append(svgText("PQRS (P = 36)", 164, 194, { size: 12.5, fill: "#334155" }));

    // Right quadrilateral WXYZ highlighting WX = 12
    const W = [420, 62], X = [552, 62], Y = [542, 162], Z = [408, 162];
    svg.append(
      S("polygon", { points: triPts([W, X, Y, Z]), fill: "rgba(225,29,72,0.08)", stroke: "#94a3b8", "stroke-width": 2 }),
      S("line", { x1: W[0], y1: W[1], x2: X[0], y2: X[1], stroke: "#e11d48", "stroke-width": 4.8 }),
      svgText("WX = 12", (W[0] + X[0]) / 2, 42, { size: 13, fill: "#be123c" }),
      svgText("WXYZ", 478, 194, { size: 12.5, fill: "#be123c" }),
      svgText("W", W[0] - 12, W[1] - 4, { size: 13 }), svgText("X", X[0] + 12, X[1] - 4, { size: 13 }),
      svgText("Y", Y[0] + 12, Y[1] + 6, { size: 13 }), svgText("Z", Z[0] - 12, Z[1] + 6, { size: 13 }),
    );
    cv.replaceChildren(svg);

    stats.replaceChildren(
      stat("Sides of PQRS", tex(`${pq},\\; 13,\\; 5,\\; 7`), found ? "em" : "blue"),
      stat("Perimeter", tex(`${per} \\text{ (target } 36\\text{)}`), found ? "em" : "coral"),
      stat("WX in WXYZ", tex("12"), "coral"),
    );
    fixStatCase(stats);

    if (!found) {
      bSlot.replaceChildren(banner("wait", `Slide PQ until the perimeter equals 36 (currently ${per})!`, null, null));
    } else if (!tested.every(Boolean)) {
      bSlot.replaceChildren(banner("wait", `PQ = 11 found! Tap all 4 pulsing edges of PQRS to compare with WX = 12 (${tested.filter(Boolean).length}/4).`, null, null));
    } else {
      bSlot.replaceChildren(banner("done", "Every side fails (12 ∉ {5, 7, 11, 13}) — impossible!", [tex(`PQ = 11,\\quad WX = 12 \\neq 5, 7, 11, 13`)], tex(`\\text{Impossible}`)));
    }
  }
  draw();
  return root;
}

/* ── Q17: Two-Stage Kite Diagonal Proof (ASA → SAS → ⊥) ── */
function makeQ17() {
  const { root, stage } = shell("Q17 — Two-Stage Kite Diagonal Proof", "lab", [
    "Stage (a) proves △ABC ≅ △ADC (ASA); stage (b) proves AC ⊥ BD via SAS!",
  ]);
  let part = "a", active = null;
  const st = { a1: false, ac: false, a2: false, sas: false, perp: false };
  const segs = H("div", { class: "x2-segs" });
  const cv = H("div", { class: "x2-canvas" });
  const row = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(segs, cv, row, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Big △s: ASA"], ["b", "(b) Small △s: SAS → ⊥"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      b.addEventListener("click", () => { part = k; draw(); });
      return b;
    }));
    const svg = mkSvg(228);
    const A = [330, 28], C = [330, 200], B = [225, 114], D = [435, 114], K = [330, 114];
    const asaOk = st.a1 && st.ac && st.a2;
    const opA1 = !active || active === "a1" ? 1 : 0.22;
    const opAC = !active || active === "ac" ? 1 : 0.22;
    const opA2 = !active || active === "a2" ? 1 : 0.22;
    svg.append(
      S("polygon", { points: triPts([A, B, C]), fill: part === "a" ? "rgba(37,99,235,0.10)" : "rgba(148,163,184,0.06)", stroke: "#2563eb", "stroke-width": 2.1 }),
      S("polygon", { points: triPts([A, D, C]), fill: part === "a" ? "rgba(13,148,136,0.10)" : "rgba(148,163,184,0.06)", stroke: "#0d9488", "stroke-width": 2.1 }),
      S("line", { x1: B[0], y1: B[1], x2: D[0], y2: D[1], stroke: "#475569", "stroke-width": 2.1 }),
      wrapOp(part === "a" ? opA1 : 0.45, [
        angArcSvg(A, B, C, active === "a1" ? 33 : 28, "#2563eb", active === "a1" ? 0.42 : 0.22, active === "a1" ? 3.2 : 2.2, active === "a1").g,
        angArcSvg(A, C, D, active === "a1" ? 33 : 28, "#2563eb", active === "a1" ? 0.42 : 0.22, active === "a1" ? 3.2 : 2.2, active === "a1").g,
        ...(active === "a1" ? [raySeg(A, B, "#2563eb", 4, true), raySeg(A, C, "#2563eb", 4, true), raySeg(A, D, "#2563eb", 4, true)] : []),
      ]),
      wrapOp(part === "a" ? opA2 : 0.45, [
        angArcSvg(C, B, A, active === "a2" ? 33 : 28, "#0d9488", active === "a2" ? 0.42 : 0.22, active === "a2" ? 3.2 : 2.2, active === "a2", true).g,
        angArcSvg(C, A, D, active === "a2" ? 33 : 28, "#0d9488", active === "a2" ? 0.42 : 0.22, active === "a2" ? 3.2 : 2.2, active === "a2", true).g,
        ...(active === "a2" ? [raySeg(C, B, "#0d9488", 4, true), raySeg(C, A, "#0d9488", 4, true), raySeg(C, D, "#0d9488", 4, true)] : []),
      ]),
    );
    if (st.ac && part === "a") svg.append(wrapOp(opAC, [raySeg(A, C, "#7c3aed", active === "ac" ? 5.6 : 4, active === "ac")]));
    if (asaOk) svg.append(tickMark(A, B, 2, "#e11d48"), tickMark(A, D, 2, "#e11d48"));
    if (part === "b" && st.sas) {
      svg.append(
        S("polygon", { points: triPts([A, B, K]), fill: "rgba(124,58,237,0.18)", stroke: "#7c3aed", "stroke-width": active === "sas" ? 3.4 : 2.4, class: active === "sas" ? "x2-pulse" : "" }),
        S("polygon", { points: triPts([A, D, K]), fill: "rgba(217,119,6,0.18)", stroke: "#d97706", "stroke-width": active === "sas" ? 3.4 : 2.4, class: active === "sas" ? "x2-pulse" : "" }),
      );
    }
    if (st.perp) svg.append(
      rightMark(K, A, D, active === "perp" ? 16 : 13, "#059669"),
      rightMark(K, A, B, active === "perp" ? 16 : 13, "#059669"),
      ...(active === "perp" ? [raySeg(K, A, "#059669", 4.4, true), raySeg(K, B, "#059669", 4.4, true), raySeg(K, D, "#059669", 4.4, true)] : []),
      svgText("90°", K[0] - 28, K[1] - 18, { fill: "#059669", size: 12.5 }),
    );
    svg.append(
      svgText("A", A[0], A[1] - 14), svgText("C", C[0], C[1] + 14),
      svgText("B", B[0] - 14, B[1]), svgText("D", D[0] + 14, D[1]), svgText("K", K[0] + 14, K[1] + 16),
    );
    cv.replaceChildren(svg);

    if (part === "a") {
      row.replaceChildren(...[["a1", "1. ∠BAC = ∠DAC (given)"], ["ac", "2. AC = AC (common side)"], ["a2", "3. ∠BCA = ∠DCA (given)"]].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => { if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; } draw(); });
        return b;
      }));
      bSlot.replaceChildren(asaOk
        ? banner("done", "Stage (a) done! AB = AD is now unlocked for (b). Tap 1/2/3 to re-spotlight any pair!", [tex(`\\triangle ABC \\cong \\triangle ADC\\;(\\text{ASA})`)], tex(`\\text{ASA}`))
        : banner("wait", `Tap each ASA condition (${[st.a1, st.ac, st.a2].filter(Boolean).length} / 3) to spotlight its pair!`, null, null));
    } else {
      row.replaceChildren(
        ...[["sas", "1. △ABK ≅ △ADK (SAS)"], ["perp", "2. 2∠AKB = 180° → AC ⊥ BD"]].map(([k, lbl]) => {
          const b = H("button", { class: `x2-btn${st[k] ? " em" : " amb"}${active === k ? " spot" : ""}` }, [lbl]);
          b.addEventListener("click", () => {
            if (k === "sas" && !asaOk) return;
            if (k === "perp" && !st.sas) return;
            if (!st[k]) { st[k] = true; active = k; } else { active = active === k ? null : k; }
            draw();
          });
          return b;
        }),
      );
      bSlot.replaceChildren(st.perp
        ? banner("done", "Equal adjacent angles on straight line BD → both 90°.", [tex(`AC \\perp BD`)], tex(`\\perp`))
        : banner("wait", asaOk ? "Prove △ABK ≅ △ADK (SAS), then conclude AC ⊥ BD!" : "Complete part (a) first!", null, null));
    }
  }
  draw();
  return root;
}

/* ── Q21: Adjacent-Side Order Inspector (Impossible Congruence) ── */
function makeQ21() {
  const { root, stage } = shell("Q21 — Adjacent-Side Order Inspector", "cut", [
    "Tap the pulsing amber 10 cm edge (or its pill label) on BOTH quadrilaterals to compare their neighbours!",
  ]);
  const st = { ab: false, fg: false };
  const cv = H("div", { class: "x2-canvas" });
  const bSlot = H("div");
  stage.append(cv, bSlot);

  function draw() {
    const svg = mkSvg(232);
    const A = [100, 92], B = [235, 62], C = [225, 184], D = [80, 184];
    const E = [415, 76], F = [565, 76], G = [530, 184], Hv = [395, 184];

    const seg = (p1, p2, col, w) => S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, "stroke-width": w, "stroke-linecap": "round" });
    const hitSide = (p1, p2, lx, ly, ok, fn) => {
      const g = S("g", { class: "x2-hit" });
      g.append(
        S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "transparent", "stroke-width": 22 }),
        S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: ok ? "#2563eb" : "#f59e0b", "stroke-width": ok ? 5.2 : 6.4, "stroke-opacity": ok ? 1 : 0.5, "stroke-linecap": "round", class: ok ? "" : "x2-pulse" }),
        S("rect", { x: lx - 36, y: ly - 12, width: 72, height: 24, rx: 12, fill: ok ? "#2563eb" : "#fffbeb", stroke: ok ? "#2563eb" : "#d97706", "stroke-width": 1.8, class: ok ? "" : "x2-pulse" }),
        svgText(ok ? "10 cm ✓" : "Tap 10 cm", lx, ly + 1, { size: 11, fill: ok ? "#fff" : "#92400e" }),
      );
      g.addEventListener("click", fn);
      return g;
    };
    svg.append(
      seg(B, C, st.ab ? "#0d9488" : "#475569", st.ab ? 4.5 : 2.3),
      seg(C, D, "#475569", 2.3),
      seg(D, A, st.ab ? "#e11d48" : "#475569", st.ab ? 4.8 : 2.3),
      hitSide(A, B, 160, 50, st.ab, () => { st.ab = true; draw(); }),
      svgText("A", A[0] - 14, A[1] - 4), svgText("B", B[0] + 12, B[1] - 6), svgText("C", C[0] + 12, C[1] + 8), svgText("D", D[0] - 14, D[1] + 8),
      svgText("9 cm", 60, 138, { fill: st.ab ? "#be123c" : "#334155", size: 12.5 }),
      svgText("14 cm", 258, 126, { fill: st.ab ? "#0f766e" : "#334155", size: 12.5 }),
      svgText("11 cm", 152, 202, { size: 12.5 }),

      seg(E, F, st.fg ? "#0d9488" : "#475569", st.fg ? 4.5 : 2.3),
      seg(G, Hv, st.fg ? "#7c3aed" : "#475569", st.fg ? 4.5 : 2.3),
      seg(Hv, E, "#475569", 2.3),
      hitSide(F, G, 594, 132, st.fg, () => { st.fg = true; draw(); }),
      svgText("E", E[0] - 12, E[1] - 8), svgText("F", F[0] + 12, F[1] - 8), svgText("G", G[0] + 14, G[1] + 8), svgText("H", Hv[0] - 14, Hv[1] + 8),
      svgText("14 cm", 490, 56, { fill: st.fg ? "#0f766e" : "#334155", size: 12.5 }),
      svgText("11 cm", 462, 202, { fill: st.fg ? "#6d28d9" : "#334155", size: 12.5 }),
      svgText("9 cm", 376, 130, { size: 12.5 }),
    );
    cv.replaceChildren(svg);

    if (st.ab && st.fg) {
      bSlot.replaceChildren(banner("done", "Order mismatch! Neighbours of 10 cm differ: {9, 14} ≠ {14, 11}.", [
        tex(`AB\\to(9,\\,14)\\quad\\text{vs}\\quad FG\\to(14,\\,11)`),
      ], tex(`\\text{Impossible}`)));
    } else {
      bSlot.replaceChildren(banner("wait", "Tap the pulsing amber 10 cm edge (or pill) on BOTH quadrilaterals!", null, null));
    }
  }
  draw();
  return root;
}

export const WIDGETS = { q1: makeQ1, q3: makeQ3, q5: makeQ5, q6: makeQ6, q11: makeQ11, q15: makeQ15, q17: makeQ17, q21: makeQ21 };
export const hasGraphic = (id) => Boolean(WIDGETS[id]);
export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  const el = fn();
  root.replaceChildren(el);
  return el;
}
