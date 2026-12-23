/**
 * Interactive geometry labs for S2 JM15 (A) Properties of Congruence.
 * 6 printed diamond questions: q2, q9, q11, q15, q18, q22.
 * Bold Studio v2, 100% English, 100% genuine LaTeX (tex()), directly clickable SVG geometry.
 */

import { S, T, H, tex, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px";
const tag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

const COLORS = ["#2563eb", "#e11d48", "#059669"];
const FILLS = ["#dbeafe", "#ffe4e6", "#d1fae5"];

function mkSvg(h = 230) {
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
    "font-size": opts.size || 14,
    "font-weight": opts.weight || 800,
    fill: opts.fill || "#0f172a",
    style: opts.style || "",
  });
  el.textContent = txt;
  return el;
}
function triPts(pts) {
  return pts.map((p) => `${p[0]},${p[1]}`).join(" ");
}
function rightAngleMark(v, p1, p2, size = 12, col = "#0f172a") {
  const u1 = [p1[0] - v[0], p1[1] - v[1]];
  const l1 = Math.hypot(u1[0], u1[1]) || 1;
  const u2 = [p2[0] - v[0], p2[1] - v[1]];
  const l2 = Math.hypot(u2[0], u2[1]) || 1;
  const a = [v[0] + (u1[0] / l1) * size, v[1] + (u1[1] / l1) * size];
  const c = [v[0] + (u2[0] / l2) * size, v[1] + (u2[1] / l2) * size];
  const b = [a[0] + (u2[0] / l2) * size, a[1] + (u2[1] / l2) * size];
  return S("polyline", { points: triPts([a, b, c]), fill: "none", stroke: col, "stroke-width": 2 });
}
function segHit(p1, p2, col, active, onClick, w = 16) {
  const g = S("g", { style: "cursor:pointer" });
  g.append(
    S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "transparent", "stroke-width": w }),
    S("line", {
      x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1],
      stroke: active ? col : "#334155",
      "stroke-width": active ? 5 : 2.5,
      "stroke-linecap": "round",
    }),
  );
  g.addEventListener("click", onClick);
  return g;
}
function nodeHit(p, label, col, state, onClick, dx = 0, dy = -16) {
  const g = S("g", { style: "cursor:pointer" });
  const r = state === "sel" ? 13 : 10;
  g.append(
    S("circle", {
      cx: p[0], cy: p[1], r: r + 8, fill: "transparent",
    }),
    S("circle", {
      cx: p[0], cy: p[1], r,
      fill: state === "ok" ? col : state === "sel" ? "#fef3c7" : "#fff",
      stroke: state === "ok" ? col : state === "sel" ? "#d97706" : "#475569",
      "stroke-width": state === "sel" ? 3 : 2.2,
    }),
    svgText(label, p[0] + dx, p[1] + dy, { size: 15, fill: state === "ok" ? col : "#0f172a" }),
  );
  g.addEventListener("click", onClick);
  return g;
}

/* ── Q2: Clickable Vertex-Order Correspondence Matcher ── */
function makeQ2() {
  const cases = [
    { key: "a", label: "(a)", lName: "ABC", rName: "XYZ", lPts: [[175, 48], [80, 178], [265, 178]], rPts: [[470, 48], [385, 178], [575, 178]] },
    { key: "b", label: "(b)", lName: "DEF", rName: "BAC", lPts: [[170, 46], [85, 180], [260, 175]], rPts: [[480, 48], [390, 178], [575, 172]] },
    { key: "c", label: "(c)", lName: "PQR", rName: "YZX", lPts: [[165, 50], [82, 176], [262, 178]], rPts: [[475, 52], [388, 176], [572, 178]] },
  ];
  const { root, stage } = shell("Q2 — Correspondence Matcher", "match", [
    "Click a vertex on the left triangle, then click its matching vertex on the right triangle!",
  ]);
  const segs = H("div", { class: "x2-segs" });
  const cv = H("div", { class: "x2-canvas" });
  const logBox = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(segs, cv, logBox, bSlot);

  let cur = 0;
  let pickedL = null;
  let matched = [false, false, false];
  let errMsg = "";

  function draw() {
    const c = cases[cur];
    segs.replaceChildren(...cases.map((cs, i) => {
      const b = H("button", { class: `x2-seg${i === cur ? " on" : ""}` }, [tex(`\\text{${cs.label} } \\triangle ${cs.lName} \\cong \\triangle ${cs.rName}`)]);
      b.addEventListener("click", () => { cur = i; pickedL = null; matched = [false, false, false]; errMsg = ""; draw(); });
      return b;
    }));

    const svg = mkSvg(232);
    svg.append(
      S("polygon", { points: triPts(c.lPts), fill: "#eff6ff", stroke: "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts(c.rPts), fill: "#f0fdfa", stroke: "#0d9488", "stroke-width": 2.4 }),
      svgText(`△${c.lName}`, 172, 206, { size: 14, fill: "#1d4ed8" }),
      svgText(`△${c.rName}`, 480, 206, { size: 14, fill: "#0f766e" }),
    );
    // Color matched sides automatically!
    const pairs = [[0, 1], [1, 2], [0, 2]];
    pairs.forEach(([i, j], k) => {
      if (matched[i] && matched[j]) {
        svg.append(
          S("line", { x1: c.lPts[i][0], y1: c.lPts[i][1], x2: c.lPts[j][0], y2: c.lPts[j][1], stroke: COLORS[k], "stroke-width": 4.5 }),
          S("line", { x1: c.rPts[i][0], y1: c.rPts[i][1], x2: c.rPts[j][0], y2: c.rPts[j][1], stroke: COLORS[k], "stroke-width": 4.5 }),
        );
      }
    });
    // Rubber-band / matched wires
    matched.forEach((ok, i) => {
      if (ok) {
        svg.append(S("line", {
          x1: c.lPts[i][0], y1: c.lPts[i][1], x2: c.rPts[i][0], y2: c.rPts[i][1],
          stroke: COLORS[i], "stroke-width": 2.2, "stroke-dasharray": "6 4", opacity: 0.75,
        }));
      }
    });
    const offsets = [[0, -22], [-22, 16], [22, 16]];
    for (let i = 0; i < 3; i++) {
      const stL = matched[i] ? "ok" : pickedL === i ? "sel" : "idle";
      svg.append(nodeHit(c.lPts[i], c.lName[i], COLORS[i], stL, () => {
        if (matched[i]) return;
        pickedL = i; errMsg = ""; draw();
      }, offsets[i][0], offsets[i][1]));

      const stR = matched[i] ? "ok" : "idle";
      svg.append(nodeHit(c.rPts[i], c.rName[i], COLORS[i], stR, () => {
        if (pickedL === null) { errMsg = "First click a vertex on the left triangle!"; draw(); return; }
        if (pickedL === i) {
          matched[i] = true; pickedL = null; errMsg = "";
        } else {
          errMsg = `Vertex ${c.lName[pickedL]} is in position ${pickedL + 1}, so it matches position ${pickedL + 1} (${c.rName[pickedL]}), not ${c.rName[i]}!`;
          pickedL = null;
        }
        draw();
      }, offsets[i][0], offsets[i][1]));
    }
    cv.replaceChildren(svg);

    // Continuous downward table of unlocked pairs
    logBox.replaceChildren(tag("Unlocked Corresponding Pairs", "#0f766e", "#f0fdfa"));
    const grid = H("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:6px;text-align:center;font-size:13.5px" });
    for (let i = 0; i < 3; i++) {
      grid.append(H("div", {
        style: `padding:4px 8px;border-radius:7px;background:${matched[i] ? FILLS[i] : "#f8fafc"};border:1px solid ${matched[i] ? COLORS[i] : "#e2e8f0"}`,
      }, [matched[i] ? tex(`\\angle ${c.lName[i]} = \\angle ${c.rName[i]}`) : tex(`\\angle ${c.lName[i]} = \\angle \\,?`)]));
    }
    pairs.forEach(([i, j], k) => {
      const ok = matched[i] && matched[j];
      const lS = `${c.lName[i]}${c.lName[j]}`;
      const rS = `${c.rName[i]}${c.rName[j]}`;
      grid.append(H("div", {
        style: `padding:4px 8px;border-radius:7px;background:${ok ? FILLS[k] : "#f8fafc"};border:1px solid ${ok ? COLORS[k] : "#e2e8f0"}`,
      }, [ok ? tex(`${lS} = ${rS}`) : tex(`${lS} = \\,?`)]));
    });
    logBox.append(grid);

    const n = matched.filter(Boolean).length;
    if (errMsg) {
      bSlot.replaceChildren(banner("err", errMsg, null, null));
    } else if (n < 3) {
      bSlot.replaceChildren(banner("wait", pickedL !== null
        ? `Now click the vertex matching ${c.lName[pickedL]} on △${c.rName}!`
        : `Matched ${n} / 3 vertices — match all 3 to unlock all 6 corresponding pairs!`, null, null));
    } else {
      bSlot.replaceChildren(banner("done", `All 3 vertices & 3 sides matched for △${c.lName} ≅ △${c.rName}!`, [
        tex(`\\text{corr. }\\angle\\text{s and corr. sides, }\\cong\\triangle\\text{s}`),
      ], tex(`\\triangle ${c.lName} \\cong \\triangle ${c.rName}`)));
    }
  }
  draw();
  return root;
}

function angArcSvg(v, p1, p2, r, color, fillOp = 0.22, sw = 2.4, pulse = false) {
  const a1 = Math.atan2(p1[1] - v[1], p1[0] - v[0]);
  const a2 = Math.atan2(p2[1] - v[1], p2[0] - v[0]);
  let diff = a2 - a1;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  const s = [v[0] + r * Math.cos(a1), v[1] + r * Math.sin(a1)];
  const e = [v[0] + r * Math.cos(a1 + diff), v[1] + r * Math.sin(a1 + diff)];
  const sweep = diff >= 0 ? 1 : 0;
  const g = S("g", {});
  const dSec = `M ${v[0].toFixed(1)} ${v[1].toFixed(1)} L ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${e[0].toFixed(1)} ${e[1].toFixed(1)} Z`;
  const dArc = `M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  g.append(
    S("path", { d: dSec, fill: color, "fill-opacity": fillOp, stroke: "none" }),
    S("path", { d: dArc, fill: "none", stroke: color, "stroke-width": sw, class: pulse ? "x2-pulse" : "" }),
  );
  const mid = a1 + diff / 2;
  return { g, mid, labelAt: (dist) => [v[0] + dist * Math.cos(mid), v[1] + dist * Math.sin(mid)] };
}

function tickMarkSvg(p1, p2, n = 2, color = "#059669", sw = 2.6) {
  const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
  const tx = dx / L, ty = dy / L, nx = -ty, ny = tx;
  const g = S("g", {});
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    g.append(S("line", {
      x1: mx + tx * off - nx * 6, y1: my + ty * off - ny * 6,
      x2: mx + tx * off + nx * 6, y2: my + ty * off + ny * 6,
      stroke: color, "stroke-width": sw, "stroke-linecap": "round",
    }));
  }
  return g;
}

function rotPt(p, c, deg) {
  const r = (deg * Math.PI) / 180;
  const dx = p[0] - c[0], dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)];
}

function lerpPt(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/* ── Q9: Mirror-Fold Equilateral Explorer (with crisp Angle Arcs) ── */
function makeQ9() {
  const { root, stage } = shell("Q9 — Mirror-Fold Equilateral Lab", "lab", [
    "Fold △PQN onto △PRN, then tap the pulsing angle badges to prove △PQR is equilateral!",
  ]);
  let fold = 0;
  const known = { npr: false, qpr: false, pqn: false };

  const sRow = H("div", { class: "x2-row" });
  const sl = slider({ label: "Fold △PQN → △PRN", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { fold = v; draw(); });
  sRow.append(sl.el);
  const cv = H("div", { class: "x2-canvas" });
  const stepsBox = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(sRow, cv, stepsBox, bSlot);

  function draw() {
    const svg = mkSvg(242);
    const P = [330, 32], N = [330, 198], Q = [234, 198], R = [426, 198];
    const fx = Q[0] + (R[0] - Q[0]) * (fold / 100);

    const aNpq = angArcSvg(P, Q, N, 44, "#2563eb", 0.24, 2.6, false);
    const p30l = aNpq.labelAt(62);
    const aNpr = angArcSvg(P, N, R, 44, known.npr ? "#0d9488" : "#d97706", known.npr ? 0.24 : 0.16, 2.6, !known.npr);
    const p30r = aNpr.labelAt(62);
    const aQ = angArcSvg(Q, P, N, 32, known.pqn ? "#059669" : "#d97706", known.pqn ? 0.22 : 0.14, 2.4, !known.pqn);
    const aR = angArcSvg(R, N, P, 32, known.pqn ? "#059669" : "#d97706", known.pqn ? 0.22 : 0.14, 2.4, !known.pqn);

    svg.append(
      S("line", { x1: P[0], y1: P[1] - 12, x2: N[0], y2: N[1] + 18, stroke: "#94a3b8", "stroke-width": 1.6, "stroke-dasharray": "5 4" }),
      S("polygon", { points: triPts([P, N, R]), fill: "#f0fdfa", stroke: "#0d9488", "stroke-width": 2.4 }),
      S("polygon", { points: triPts([P, N, [fx, 198]]), fill: "rgba(37,99,235,0.16)", stroke: "#2563eb", "stroke-width": 2.4 }),
      rightAngleMark(N, P, R, 13, "#0f172a"),
      aNpq.g, aNpr.g, aQ.g, aR.g,
      svgText("P", P[0], P[1] - 14, { size: 15 }),
      svgText("Q", Q[0] - 16, Q[1] + 4, { size: 15, fill: "#1d4ed8" }),
      svgText("N", N[0], N[1] + 18, { size: 15 }),
      svgText("R", R[0] + 16, R[1] + 4, { size: 15, fill: "#0f766e" }),
      svgText("30°", p30l[0], p30l[1], { size: 12.5, fill: "#1d4ed8" }),
    );
    if (known.npr) {
      svg.append(svgText("30°", p30r[0], p30r[1], { size: 12.5, fill: "#0f766e" }));
    }
    if (known.qpr) {
      const aQpr = angArcSvg(P, Q, R, 28, "#7c3aed", 0.14, 3.0, false);
      svg.append(aQpr.g);
    }

    const mkChip = (txt, x, y, ok, col, onClick, w = 78) => {
      const g = S("g", { class: "x2-hit" });
      g.append(
        S("rect", {
          x: x - w / 2, y: y - 13, width: w, height: 26, rx: 13,
          fill: ok ? col : "#fef3c7", stroke: ok ? col : "#d97706", "stroke-width": 2,
          class: ok ? "" : "x2-pulse",
        }),
        svgText(txt, x, y + 1, { size: 12, fill: ok ? "#fff" : "#92400e" }),
      );
      g.addEventListener("click", onClick);
      return g;
    };
    svg.append(
      mkChip(known.npr ? "∠NPR = 30°" : "Tap ∠NPR", 418, 86, known.npr, "#0d9488", () => { known.npr = true; draw(); }, 86),
      mkChip(known.pqn ? "∠PQN = 60°" : "Tap ∠PQN", 174, 174, known.pqn, "#059669", () => { known.pqn = true; draw(); }, 86),
      mkChip(known.pqn ? "∠PRN = 60°" : "Tap ∠PRN", 486, 174, known.pqn, "#059669", () => { known.pqn = true; draw(); }, 86),
    );
    if (known.npr) {
      svg.append(mkChip(known.qpr ? "∠QPR = 60°" : "Sum ∠QPR", 330, 134, known.qpr, "#7c3aed", () => { known.qpr = true; draw(); }, 88));
    }
    cv.replaceChildren(svg);

    stepsBox.replaceChildren(tag("Proof Chain (Continuous)", "#1d4ed8", "#eff6ff"));
    const rows = [
      [known.npr, `\\triangle PQN \\cong \\triangle PRN \\implies \\angle NPR = \\angle NPQ = 30^\\circ`],
      [known.qpr, `\\angle QPR = 30^\\circ + 30^\\circ = 60^\\circ`],
      [known.pqn, `\\text{ext. }\\angle\\text{ of }\\triangle PQN: 90^\\circ = 30^\\circ + \\angle PQN \\implies \\angle PQN = \\angle PRN = 60^\\circ`],
    ];
    rows.forEach(([ok, tx]) => {
      stepsBox.append(H("div", {
        style: `padding:4px 8px;border-radius:7px;font-size:13px;background:${ok ? "#ecfdf5" : "#f8fafc"};border:1px solid ${ok ? "#6ee7b7" : "#e2e8f0"};opacity:${ok ? 1 : 0.6}`,
      }, [ok ? tex(tx) : H("span", { style: "color:#64748b;font-weight:700" }, ["Tap the pulsing amber badge on the triangle to unlock this step…"])]));
    });

    if (known.npr && known.qpr && known.pqn) {
      bSlot.replaceChildren(banner("done", "All three angles of △PQR are 60° — equilateral!", [
        tex(`\\angle QPR = \\angle PQN = \\angle PRN = 60^\\circ`),
      ], tex(`\\text{Yes!}`)));
    } else {
      bSlot.replaceChildren(banner("wait", "Tap the pulsing amber angle badges on the triangle!", null, null));
    }
  }
  draw();
  return root;
}

/* ── Q11: Perimeter Builder (Pulsing Clickable Edges + Label Pills + Matched Highlights) ── */
function makeQ11() {
  const { root, stage } = shell("Q11 — Perimeter Builder", "match", [
    "Click any glowing orange edge, arc, or pill label on ABCDE to copy its length from PQRST!",
  ]);
  const parts = { ae: false, ed: false, dc: false, arc: false };
  const notes = [];
  const cv = H("div", { class: "x2-canvas" });
  const sumBox = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(cv, sumBox, bSlot);

  function addPart(key, label) {
    if (!parts[key]) {
      parts[key] = true;
      notes.push(label);
      draw();
    }
  }

  function makeEdgeTarget(p1, p2, pillX, pillY, key, color, doneText, todoText, noteTex) {
    const ok = parts[key];
    const g = S("g", { class: "x2-hit" });
    g.append(
      S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "transparent", "stroke-width": 22 }),
      S("line", {
        x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1],
        stroke: ok ? color : "#f59e0b", "stroke-width": ok ? 5.2 : 8.0, "stroke-linecap": "round",
        "stroke-opacity": ok ? 1 : 0.35, class: ok ? "" : "x2-pulse",
      }),
      S("line", {
        x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1],
        stroke: ok ? color : "#d97706", "stroke-width": ok ? 4.2 : 3.2, "stroke-linecap": "round",
        "stroke-dasharray": ok ? "" : "7 4", class: ok ? "" : "x2-pulse",
      }),
      S("rect", {
        x: pillX - 36, y: pillY - 12, width: 72, height: 24, rx: 12,
        fill: ok ? color : "#fffbeb", stroke: ok ? color : "#d97706", "stroke-width": 1.8,
        class: ok ? "" : "x2-pulse",
      }),
      svgText(ok ? doneText : todoText, pillX, pillY + 1, { size: 11.5, fill: ok ? "#fff" : "#92400e" }),
    );
    g.addEventListener("click", () => addPart(key, noteTex));
    return g;
  }

  function draw() {
    const svg = mkSvg(242);
    // Left figure ABCDE (interior dashed AC stays grey)
    svg.append(
      S("line", { x1: 105, y1: 118, x2: 245, y2: 118, stroke: "#94a3b8", "stroke-width": 1.8, "stroke-dasharray": "5 4" }),
      svgText("A", 86, 118, { size: 14 }), svgText("C", 264, 118, { size: 14 }),
      svgText("E", 86, 192, { size: 14 }), svgText("D", 264, 192, { size: 14 }),
      svgText("B", 175, 32, { size: 14 }),
      svgText("ABCDE", 175, 224, { size: 13.5, fill: "#1d4ed8" }),
      makeEdgeTarget([105, 118], [105, 190], 50, 154, "ae", "#2563eb", "5 cm", "Tap edge", "AE = CD = RS = 5\\text{ cm}"),
      makeEdgeTarget([105, 190], [245, 190], 175, 166, "ed", "#0d9488", "12 cm", "Tap edge", "DE = ST = 12\\text{ cm}"),
      makeEdgeTarget([245, 118], [245, 190], 300, 154, "dc", "#2563eb", "5 cm", "Tap edge", "CD = RS = 5\\text{ cm}"),
    );

    // Clickable flashing semi-circle arc ABC (arc + pill in one clickable group!)
    const arcOk = parts.arc;
    const arcG = S("g", { class: "x2-hit" });
    arcG.append(
      S("path", { d: "M 105 118 A 70 70 0 0 1 245 118", fill: "none", stroke: "transparent", "stroke-width": 22 }),
      S("path", {
        d: "M 105 118 A 70 70 0 0 1 245 118", fill: "none",
        stroke: arcOk ? "#e11d48" : "#f59e0b", "stroke-width": arcOk ? 5.2 : 8.5,
        "stroke-opacity": arcOk ? 1 : 0.35, class: arcOk ? "" : "x2-pulse",
      }),
      S("path", {
        d: "M 105 118 A 70 70 0 0 1 245 118", fill: "none",
        stroke: arcOk ? "#e11d48" : "#d97706", "stroke-width": arcOk ? 4.2 : 3.2,
        "stroke-dasharray": arcOk ? "" : "7 4", class: arcOk ? "" : "x2-pulse",
      }),
      S("rect", {
        x: 139, y: 66, width: 72, height: 24, rx: 12,
        fill: arcOk ? "#e11d48" : "#fffbeb", stroke: arcOk ? "#e11d48" : "#d97706", "stroke-width": 1.8,
        class: arcOk ? "" : "x2-pulse",
      }),
      svgText(arcOk ? "6π cm" : "Tap arc", 175, 79, { size: 11.5, fill: arcOk ? "#fff" : "#92400e" }),
    );
    arcG.addEventListener("click", () => addPart("arc", "\\text{arc } ABC = \\tfrac{1}{2}\\pi(12) = 6\\pi\\text{ cm}"));
    svg.append(arcG);

    // Right figure PQRST (corresponding sides light up simultaneously!)
    svg.append(
      S("path", {
        d: "M 480 48 A 70 70 0 0 0 480 188", fill: parts.arc ? "#ffe4e6" : "#fff1f2",
        stroke: "#e11d48", "stroke-width": parts.arc ? 5.0 : 2.3,
      }),
      S("rect", { x: 480, y: 48, width: 64, height: 140, fill: "#eff6ff", stroke: "#94a3b8", "stroke-width": 1.8 }),
      S("line", { x1: 480, y1: 48, x2: 544, y2: 48, stroke: "#2563eb", "stroke-width": (parts.ae || parts.dc) ? 5.0 : 2.4 }),
      S("line", { x1: 480, y1: 188, x2: 544, y2: 188, stroke: "#2563eb", "stroke-width": (parts.ae || parts.dc) ? 5.0 : 2.4 }),
      S("line", { x1: 544, y1: 48, x2: 544, y2: 188, stroke: "#0d9488", "stroke-width": parts.ed ? 5.0 : 2.4 }),
      S("line", { x1: 480, y1: 48, x2: 480, y2: 188, stroke: "#94a3b8", "stroke-width": 1.6, "stroke-dasharray": "5 4" }),
      svgText("R", 476, 32, { size: 14 }), svgText("S", 554, 40, { size: 14 }),
      svgText("T", 554, 198, { size: 14 }), svgText("P", 476, 206, { size: 14 }),
      svgText("Q", 396, 118, { size: 14 }),
      svgText("5 cm", 512, 32, { size: 12.5, fill: "#1d4ed8" }),
      // 12 cm strictly OUTSIDE right of ST!
      svgText("12 cm", 582, 118, { size: 12.5, fill: "#0f766e" }),
      svgText("PQRST", 512, 224, { size: 13.5, fill: "#0f766e" }),
    );
    cv.replaceChildren(svg);

    const lin = (parts.ae ? 5 : 0) + (parts.ed ? 12 : 0) + (parts.dc ? 5 : 0);
    sumBox.replaceChildren(
      tag("Running Perimeter Sum (ignore dashed AC inside)", "#047857", "#ecfdf5"),
      H("div", { style: "text-align:center;font-size:15px" }, [
        tex(`P = ${parts.ae ? "5" : "\\square"} + ${parts.ed ? "12" : "\\square"} + ${parts.dc ? "5" : "\\square"} + ${arcOk ? "6\\pi" : "\\square"} = ${lin}${arcOk ? " + 6\\pi" : ""}\\text{ cm}`),
      ]),
    );
    if (notes.length) {
      sumBox.append(H("div", { style: "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:12px" },
        notes.map((nt) => H("span", { style: "padding:2px 8px;border-radius:6px;background:#f8fafc;border:1px solid #cbd5e1" }, [tex(nt)])),
      ));
    }
    const cnt = Object.values(parts).filter(Boolean).length;
    bSlot.replaceChildren(cnt < 4
      ? banner("wait", `Collected ${cnt} / 4 — tap any pulsing orange edge, arc, or pill label on ABCDE!`, null, null)
      : banner("done", "All 4 boundary pieces copied from PQRST & summed!", [tex(`5 + 12 + 5 + 6\\pi`)], tex(`(22 + 6\\pi)\\text{ cm}`)));
  }
  draw();
  return root;
}

/* ── Q15: Angle Correspondence & Sum Tracker ── */
function makeQ15() {
  const { root, stage } = shell("Q15 — Angle Sum Transfer", "lab", [
    "Click ∠B on △ABC to copy ∠E = 15°, then click ∠C and ∠F to finish!",
  ]);
  const st = { b: false, c: false, f: false };
  const cv = H("div", { class: "x2-canvas" });
  const stats = H("div", { class: "x2-stats" });
  const bSlot = H("div");
  stage.append(cv, stats, bSlot);

  function draw() {
    const svg = mkSvg(210);
    const A = [165, 42], B = [72, 165], C = [275, 165];
    const D = [470, 42], E = [377, 165], F = [580, 165];
    svg.append(
      S("polygon", { points: triPts([A, B, C]), fill: "#eff6ff", stroke: "#2563eb", "stroke-width": 2.4 }),
      S("polygon", { points: triPts([D, E, F]), fill: "#f0fdfa", stroke: "#0d9488", "stroke-width": 2.4 }),
      svgText("A (39°)", A[0], A[1] - 16, { size: 13.5, fill: "#1d4ed8" }),
      svgText("D", D[0], D[1] - 16, { size: 14, fill: "#0f766e" }),
      svgText("E (15°)", E[0] - 4, E[1] + 20, { size: 13.5, fill: "#be123c" }),
      svgText("△ABC", 172, 130, { size: 13.5, fill: "#1d4ed8" }),
      svgText("△DEF", 477, 130, { size: 13.5, fill: "#0f766e" }),
    );
    const chip = (txt, x, y, ok, col, fn) => {
      const g = S("g", { style: "cursor:pointer" });
      g.append(
        S("rect", { x: x - 34, y: y - 13, width: 68, height: 26, rx: 13, fill: ok ? col : "#fef3c7", stroke: ok ? col : "#d97706", "stroke-width": 2 }),
        svgText(txt, x, y + 1, { size: 12.5, fill: ok ? "#fff" : "#92400e" }),
      );
      g.addEventListener("click", fn);
      return g;
    };
    svg.append(
      chip(st.b ? "B = 15°" : "Tap ∠B", B[0] + 6, B[1] + 22, st.b, "#e11d48", () => { st.b = true; draw(); }),
      chip(st.c ? "C = 126°" : "Tap ∠C", C[0] - 6, C[1] + 22, st.c, "#2563eb", () => { if (st.b) { st.c = true; draw(); } }),
      chip(st.f ? "F = 126°" : "Tap ∠F", F[0] - 6, F[1] + 22, st.f, "#059669", () => { if (st.c) { st.f = true; draw(); } }),
    );
    cv.replaceChildren(svg);

    stats.replaceChildren(
      stat("∠B = ∠E", st.b ? tex("15^\\circ") : tex("\\text{?}"), st.b ? "coral" : ""),
      stat("∠C = 180° − 39° − 15°", st.c ? tex("126^\\circ") : tex("\\text{?}"), st.c ? "blue" : ""),
      stat("∠F = ∠C", st.f ? tex("126^\\circ") : tex("\\text{?}"), st.f ? "em" : ""),
    );
    fixStatCase(stats);

    if (st.b && st.c && st.f) {
      bSlot.replaceChildren(banner("done", "Solved using corr. ∠s, ≅ △s and ∠ sum of △!", [
        tex(`\\angle B = 15^\\circ,\\quad \\angle F = 126^\\circ`),
      ], tex(`15^\\circ,\\; 126^\\circ`)));
    } else {
      const next = !st.b ? "Tap ∠B first to copy ∠E = 15°!" : !st.c ? "Now tap ∠C to apply angle sum of △ABC!" : "Now tap ∠F to copy ∠C = 126°!";
      bSlot.replaceChildren(banner("wait", next, null, null));
    }
  }
  draw();
  return root;
}

/* ── Q18: Exact Euclidean 36°-72°-72° Golden Triangle Lab ── */
function makeQ18() {
  const { root, stage } = shell("Q18 — Golden Triangle Lab (△ABC ≅ △EDA)", "lab", [
    "Slide to morph △EDA onto △ABC, then tap the pulsing edges/angles to prove (a) and (b)!",
  ]);
  let part = "a", morph = 0, activeA = null, activeB = null;
  const doneA = { ad: false, ab: false };
  const doneB = { bac: false, bis: false, dae: false };

  const segs = H("div", { class: "x2-segs" });
  const slRow = H("div", { class: "x2-row" });
  const sl = slider({ label: "Morph △EDA → △ABC", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { morph = v; draw(); });
  slRow.append(sl.el);
  const cv = H("div", { class: "x2-canvas" });
  const stepsBox = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(segs, slRow, cv, stepsBox, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Is △ABC isosceles?"], ["b", "(b) Is AN ⊥ AE?"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      b.addEventListener("click", () => { part = k; draw(); });
      return b;
    }));

    // Exact Euclidean coordinates: AN strictly vertical, AE strictly horizontal!
    const s = 23.0;
    const s18 = Math.sin((18 * Math.PI) / 180), c18 = Math.cos((18 * Math.PI) / 180);
    const A = [245, 36];
    const B = [A[0] - 8 * s * s18, A[1] + 8 * s * c18];
    const C = [A[0] + 8 * s * s18, A[1] + 8 * s * c18];
    const N = [A[0], B[1]];
    const D = [A[0] + 5 * s * s18, A[1] + 5 * s * c18];
    const E = [A[0] + 8 * s, A[1]];

    const svg = mkSvg(262);
    // Base triangles
    svg.append(
      S("polygon", { points: triPts([A, B, C]), fill: "rgba(37,99,235,0.11)", stroke: "#2563eb", "stroke-width": 2.3 }),
      S("polygon", { points: triPts([A, D, E]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 2.3 }),
    );

    // Rigid morph ghost △EDA (E->A, D->B, A->C)
    if (morph > 0) {
      const t = morph / 100;
      const gPts = [lerpPt(E, A, t), lerpPt(D, B, t), lerpPt(A, C, t)];
      svg.append(S("polygon", {
        points: triPts(gPts), fill: "rgba(245,158,11,0.22)",
        stroke: t === 1 ? "#059669" : "#d97706", "stroke-width": 3.0, "stroke-dasharray": t === 1 ? "" : "6 3",
      }));
    }

    // Crisp given angle arcs: ∠DEA = 36° and ∠BCA = 72°
    const aE = angArcSvg(E, A, D, 42, "#0d9488", 0.22, 2.3);
    const p36 = aE.labelAt(60);
    const aC = angArcSvg(C, B, A, 30, "#2563eb", 0.22, 2.3);
    const p72 = aC.labelAt(46);
    svg.append(
      aE.g, svgText("36°", p36[0], p36[1], { size: 12, fill: "#0f766e" }),
      aC.g, svgText("72°", p72[0], p72[1], { size: 12, fill: "#1d4ed8" }),
      // Dimension bracket for BC = 5 far below BC (zero clash with N!)
      S("line", { x1: B[0], y1: B[1] + 20, x2: C[0], y2: B[1] + 20, stroke: "#64748b", "stroke-width": 1.4 }),
      S("line", { x1: B[0], y1: B[1] + 15, x2: B[0], y2: B[1] + 25, stroke: "#64748b", "stroke-width": 1.4 }),
      S("line", { x1: C[0], y1: B[1] + 15, x2: C[0], y2: B[1] + 25, stroke: "#64748b", "stroke-width": 1.4 }),
      svgText("BC = 5", N[0], B[1] + 35, { size: 12.5, fill: "#1d4ed8" }),
      // Clean outer vertex and edge labels
      svgText("A", A[0] - 8, A[1] - 15, { size: 14.5 }),
      svgText("B", B[0] - 15, B[1] + 4, { size: 14.5 }),
      svgText("C", C[0] + 15, C[1] + 4, { size: 14.5 }),
      svgText("D", D[0] - 14, D[1] + 8, { size: 13.5, fill: "#0f766e" }),
      svgText("E", E[0] + 16, E[1], { size: 14.5, fill: "#0f766e" }),
      svgText("3", (D[0] + C[0]) / 2 + 14, (D[1] + C[1]) / 2, { size: 13 }),
      svgText("8", (D[0] + E[0]) / 2 + 12, (D[1] + E[1]) / 2 + 14, { size: 13, fill: "#0f766e" }),
    );

    if (part === "a") {
      // Pulsing clickable edge + pill for AD and AB
      const addSideHit = (p1, p2, pillX, pillY, ok, txtDone, txtTodo, col, fn) => {
        const g = S("g", { class: "x2-hit" });
        g.append(
          S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "transparent", "stroke-width": 20 }),
          S("line", {
            x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1],
            stroke: ok ? col : "#f59e0b", "stroke-width": ok ? 4.8 : 7.0,
            "stroke-opacity": ok ? 1 : 0.35, class: ok ? "" : "x2-pulse",
          }),
          S("rect", {
            x: pillX - 39, y: pillY - 12, width: 78, height: 24, rx: 12,
            fill: ok ? col : "#fffbeb", stroke: ok ? col : "#d97706", "stroke-width": 1.8,
            class: ok ? "" : "x2-pulse",
          }),
          svgText(ok ? txtDone : txtTodo, pillX, pillY + 1, { size: 11.5, fill: ok ? "#fff" : "#92400e" }),
        );
        g.addEventListener("click", fn);
        svg.append(g);
      };
      addSideHit(A, D, 344, 152, doneA.ad, "AD = 5", "Tap AD", "#2563eb", () => {
        if (!doneA.ad) { doneA.ad = true; activeA = "ad"; } else { activeA = activeA === "ad" ? null : "ad"; }
        draw();
      });
      addSideHit(A, B, 146, 118, doneA.ab, "AB = 8", "Tap AB", "#059669", () => {
        if (!doneA.ab) { doneA.ab = true; activeA = "ab"; } else { activeA = activeA === "ab" ? null : "ab"; }
        draw();
      });
      if (doneA.ad && activeA !== "ab") {
        svg.append(
          S("line", { x1: A[0], y1: A[1], x2: D[0], y2: D[1], stroke: "#2563eb", "stroke-width": activeA === "ad" ? 5.6 : 3.8, class: activeA === "ad" ? "x2-pulse" : "" }),
          S("line", { x1: B[0], y1: B[1], x2: C[0], y2: C[1], stroke: "#2563eb", "stroke-width": activeA === "ad" ? 5.6 : 3.8, class: activeA === "ad" ? "x2-pulse" : "" }),
          tickMarkSvg(A, D, 1, "#2563eb"), tickMarkSvg(B, C, 1, "#2563eb"),
        );
      }
      if (doneA.ab && activeA !== "ad") {
        svg.append(
          S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: "#059669", "stroke-width": activeA === "ab" ? 5.6 : 3.8, class: activeA === "ab" ? "x2-pulse" : "" }),
          S("line", { x1: D[0], y1: D[1], x2: E[0], y2: E[1], stroke: "#059669", "stroke-width": activeA === "ab" ? 5.6 : 3.8, class: activeA === "ab" ? "x2-pulse" : "" }),
          tickMarkSvg(A, B, 2, "#059669"), tickMarkSvg(D, E, 2, "#059669"),
        );
      }
      if (doneA.ad && doneA.ab && !activeA) {
        svg.append(tickMarkSvg(A, B, 2, "#059669"), tickMarkSvg(A, C, 2, "#059669"));
      }
      stepsBox.replaceChildren(
        tag("Step-by-Step Proof (a)", "#1d4ed8", "#eff6ff"),
        H("div", { style: "font-size:13px;display:flex;flex-direction:column;gap:4px" }, [
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${doneA.ad ? "#ecfdf5" : "#f8fafc"}` }, [
            doneA.ad ? tex(`AD = CB = 5 \\implies AC = AD + DC = 5 + 3 = 8`) : "1. Tap the pulsing edge AD to copy CB = 5.",
          ]),
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${doneA.ab ? "#ecfdf5" : "#f8fafc"}` }, [
            doneA.ab ? tex(`AB = ED = 8`) : "2. Tap the pulsing edge AB to copy ED = 8.",
          ]),
        ]),
      );
      bSlot.replaceChildren(doneA.ad && doneA.ab
        ? banner("done", "AC = AB = 8 — △ABC is isosceles!", [tex(`AC = 5 + 3 = 8 = AB`)], tex(`\\text{Yes!}`))
        : banner("wait", "Tap BOTH pulsing amber edges (AD and AB) on the triangle!", null, null));
    } else {
      // Tab (b): exact angle wedges at A fusing into 90° square!
      const mkBtn = (txt, x, y, ok, col, fn, w = 92) => {
        const g = S("g", { class: "x2-hit" });
        g.append(
          S("rect", {
            x: x - w / 2, y: y - 12, width: w, height: 24, rx: 12,
            fill: ok ? col : "#fffbeb", stroke: ok ? col : "#d97706", "stroke-width": 1.8,
            class: ok ? "" : "x2-pulse",
          }),
          svgText(txt, x, y + 1, { size: 11.5, fill: ok ? "#fff" : "#92400e" }),
        );
        g.addEventListener("click", fn);
        return g;
      };
      const ray = (p1, p2, col, w = 4.2, p = true) => S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, "stroke-width": w, "stroke-linecap": "round", class: p ? "x2-pulse" : "" });
      if (doneB.bac && (activeB === "bac" || !doneB.bis)) {
        const hi = activeB === "bac";
        const aBac = angArcSvg(A, B, C, hi ? 48 : 44, "#2563eb", hi ? 0.38 : 0.24, hi ? 3.2 : 2.5);
        const p = aBac.labelAt(hi ? 65 : 60);
        svg.append(aBac.g, svgText("36°", p[0], p[1], { size: 11.5, fill: "#1d4ed8" }));
        if (hi) svg.append(angArcSvg(E, A, D, 46, "#2563eb", 0.38, 3.2).g, ray(A, B, "#2563eb"), ray(A, C, "#2563eb"), ray(E, A, "#2563eb"), ray(E, D, "#2563eb"));
      }
      if (doneB.bis && (!activeB || activeB === "bis")) {
        const hi = activeB === "bis";
        const aNab = angArcSvg(A, B, N, 52, "#e11d48", hi ? 0.34 : 0.16, hi ? 3 : 2.2);
        const aNac = angArcSvg(A, N, C, 62, "#e11d48", hi ? 0.42 : 0.26, hi ? 3.2 : 2.6);
        const p18 = aNac.labelAt(80);
        svg.append(
          S("line", { x1: A[0], y1: A[1], x2: N[0], y2: N[1], stroke: "#e11d48", "stroke-width": hi ? 3.6 : 2.4, "stroke-dasharray": "5 3" }),
          S("circle", { cx: N[0], cy: N[1], r: 4.5, fill: "#e11d48" }),
          svgText("N", N[0] - 12, N[1] - 10, { size: 13.5, fill: "#be123c" }),
          aNab.g, aNac.g,
          svgText("18°", p18[0], p18[1], { size: 11.5, fill: "#be123c" }),
        );
      }
      if (doneB.dae && (!activeB || activeB === "dae")) {
        const hi = activeB === "dae";
        const aDae = angArcSvg(A, D, E, hi ? 46 : 42, "#0d9488", hi ? 0.4 : 0.24, hi ? 3.2 : 2.6);
        const p72a = aDae.labelAt(60);
        svg.append(aDae.g, svgText("72°", p72a[0], p72a[1], { size: 11.5, fill: "#0f766e" }));
        if (hi) svg.append(angArcSvg(C, B, A, 34, "#0d9488", 0.42, 3.2).g, ray(A, D, "#0d9488"), ray(A, E, "#0d9488"), ray(C, B, "#0d9488"), ray(C, A, "#0d9488"));
      }
      if (doneB.bis && doneB.dae && !activeB) {
        svg.append(
          rightAngleMark(A, N, E, 16, "#059669"),
          svgText("90°", A[0] + 29, A[1] + 15, { size: 12, fill: "#059669" }),
        );
      }
      svg.append(
        mkBtn(doneB.bac ? "∠BAC = 36°" : "1. Tap ∠BAC", 118, 92, doneB.bac, "#2563eb", () => { if (!doneB.bac) { doneB.bac = true; activeB = "bac"; } else { activeB = activeB === "bac" ? null : "bac"; } draw(); }, 94),
        mkBtn(doneB.bis ? "∠NAC = 18°" : "2. Bisect AN", 118, 128, doneB.bis, "#e11d48", () => { if (!doneB.bac) return; if (!doneB.bis) { doneB.bis = true; activeB = "bis"; } else { activeB = activeB === "bis" ? null : "bis"; } draw(); }, 94),
        mkBtn(doneB.dae ? "∠DAE = 72°" : "3. Tap ∠DAE", 498, 92, doneB.dae, "#0d9488", () => { if (!doneB.dae) { doneB.dae = true; activeB = "dae"; } else { activeB = activeB === "dae" ? null : "dae"; } draw(); }, 94),
      );

      stepsBox.replaceChildren(
        tag("Step-by-Step Proof (b)", "#be123c", "#fff1f2"),
        H("div", { style: "font-size:13px;display:flex;flex-direction:column;gap:4px" }, [
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${doneB.bac ? "#eff6ff" : "#f8fafc"}` }, [
            doneB.bac ? tex(`\\angle BAC = \\angle DEA = 36^\\circ`) : "1. Copy ∠BAC = ∠DEA = 36°.",
          ]),
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${doneB.bis ? "#fff1f2" : "#f8fafc"}` }, [
            doneB.bis ? tex(`\\angle NAC = \\tfrac{1}{2}(36^\\circ) = 18^\\circ`) : "2. Draw bisector AN to split 36° into two 18° angles.",
          ]),
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${doneB.dae ? "#f0fdfa" : "#f8fafc"}` }, [
            doneB.dae ? tex(`\\angle DAE = \\angle BCA = 72^\\circ`) : "3. Copy ∠DAE = ∠BCA = 72°.",
          ]),
        ]),
      );
      bSlot.replaceChildren(doneB.bac && doneB.bis && doneB.dae
        ? banner("done", "∠NAE = 18° + 72° = 90° — exact right angle!", [tex(`18^\\circ + 72^\\circ = 90^\\circ`)], tex(`AN \\perp AE`))
        : banner("wait", "Tap the 3 pulsing amber pills in order (1 → 2 → 3)!", null, null));
    }
    cv.replaceChildren(svg);
  }
  draw();
  return root;
}

/* ── Q22: Exact 180°-Symmetric Congruent Pentagons Lab ── */
function makeQ22() {
  const { root, stage } = shell("Q22 — Congruent Pentagons & Parallel Lines", "match", [
    "Rotate DEHBC 180° onto ABGEF to match angles, then prove AF // BH!",
  ]);
  let part = "a", deg = 0, active = null;
  const st = { abg: false, abh: false, baf: false, par: false };
  const segs = H("div", { class: "x2-segs" });
  const slRow = H("div", { class: "x2-row" });
  const sl = slider({ label: "Rotate DEHBC 180°", min: 0, max: 180, step: 5, value: 0, fmt: (v) => `${v}°`, play: false }).on((v) => { deg = v; draw(); });
  slRow.append(sl.el);
  const cv = H("div", { class: "x2-canvas" });
  const stepsBox = H("div", { style: cardStyle });
  const bSlot = H("div");
  stage.append(segs, slRow, cv, stepsBox, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Find ∠ABH"], ["b", "(b) Is AF // BH?"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      b.addEventListener("click", () => { part = k; draw(); });
      return b;
    }));

    // Exact 180°-symmetric pentagons centered at M = (330, 128)
    const B = [274, 94], Hv = [354, 94], G = [306, 162], E = [386, 162];
    const A = [315, 45], F = [402, 45];
    const D = [345, 211], C = [258, 211];
    const M = [330, 128];

    const svg = mkSvg(248);
    svg.append(
      S("polygon", { points: triPts([A, B, G, E, F]), fill: "rgba(37,99,235,0.10)", stroke: "#2563eb", "stroke-width": 2.2 }),
      S("polygon", { points: triPts([B, C, D, E, Hv]), fill: "rgba(13,148,136,0.10)", stroke: "#0d9488", "stroke-width": 2.2 }),
    );
    if (deg > 0) {
      const rPts = [D, E, Hv, B, C].map((p) => rotPt(p, M, deg));
      svg.append(S("polygon", {
        points: triPts(rPts), fill: "rgba(245,158,11,0.22)",
        stroke: deg === 180 ? "#059669" : "#d97706", "stroke-width": 2.6, "stroke-dasharray": deg === 180 ? "" : "6 3",
      }));
    }

    // Crisp given angle arcs
    const aHbg = angArcSvg(B, G, Hv, 22, "#0d9488", 0.22, 2.2);
    const p65 = aHbg.labelAt(35);
    const aDeh = angArcSvg(E, Hv, D, 24, "#0d9488", 0.22, 2.2);
    const p115 = aDeh.labelAt(40);
    const aCde = angArcSvg(D, E, C, 24, "#0d9488", 0.22, 2.2);
    const p130 = aCde.labelAt(38);

    svg.append(
      aHbg.g, svgText("65°", p65[0] + 6, p65[1] + 2, { size: 11, fill: "#0f766e" }),
      aDeh.g, svgText("115°", p115[0] - 2, p115[1], { size: 11, fill: "#0f766e" }),
      aCde.g, svgText("130°", p130[0], p130[1] - 2, { size: 11, fill: "#0f766e" }),
      svgText("A", A[0] - 8, A[1] - 13, { size: 14 }), svgText("F", F[0] + 13, F[1] - 2, { size: 14 }),
      svgText("B", B[0] - 14, B[1] - 2, { size: 14 }), svgText("H", Hv[0] + 13, Hv[1] - 7, { size: 13.5 }),
      svgText("G", G[0] - 12, G[1] + 10, { size: 13 }), svgText("E", E[0] + 14, E[1] + 6, { size: 14 }),
      svgText("D", D[0] + 4, D[1] + 14, { size: 14 }), svgText("C", C[0] - 14, C[1] + 3, { size: 14 }),
    );

    if (st.abg) {
      const aAbg = angArcSvg(B, G, A, 30, "#2563eb", 0.14, 2.2);
      svg.append(aAbg.g);
    }
    if (st.abh) {
      const aAbh = angArcSvg(B, Hv, A, 22, "#2563eb", 0.28, 2.6);
      const p50 = aAbh.labelAt(37);
      svg.append(aAbh.g, svgText("50°", p50[0] + 2, p50[1] + 3, { size: 11, fill: "#1d4ed8" }));
    }
    if (st.baf) {
      const aBaf = angArcSvg(A, B, F, 20, "#e11d48", 0.26, 2.6);
      const p130a = aBaf.labelAt(33);
      svg.append(aBaf.g, svgText("130°", p130a[0] + 6, p130a[1] - 1, { size: 11, fill: "#be123c" }));
    }
    if (st.par) {
      const chevron = (cx, cy) => S("path", {
        d: `M ${cx - 6} ${cy - 4.5} L ${cx - 1.5} ${cy} L ${cx - 6} ${cy + 4.5} M ${cx + 0.5} ${cy - 4.5} L ${cx + 5} ${cy} L ${cx + 0.5} ${cy + 4.5}`,
        fill: "none", stroke: "#059669", "stroke-width": 2.4, "stroke-linecap": "round", "stroke-linejoin": "round",
      });
      svg.append(
        S("line", { x1: A[0], y1: A[1], x2: F[0], y2: F[1], stroke: "#059669", "stroke-width": 4.2 }),
        S("line", { x1: B[0], y1: B[1], x2: Hv[0], y2: Hv[1], stroke: "#059669", "stroke-width": 4.2 }),
        chevron((A[0] + F[0]) / 2 + 8, A[1]),
        chevron((B[0] + Hv[0]) / 2 + 16, Hv[1]),
      );
    }

    const mkPill = (txt, x, y, ok, col, fn, w = 114) => {
      const g = S("g", { class: "x2-hit" });
      g.append(
        S("rect", {
          x: x - w / 2, y: y - 13, width: w, height: 26, rx: 13,
          fill: ok ? col : "#fffbeb", stroke: ok ? col : "#d97706", "stroke-width": 1.8,
          class: ok ? "" : "x2-pulse",
        }),
        svgText(txt, x, y + 1, { size: 11.5, fill: ok ? "#fff" : "#92400e" }),
      );
      g.addEventListener("click", fn);
      return g;
    };

    if (active === "abg") {
      const r2 = (p1, p2) => S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "#2563eb", "stroke-width": 4.4, "stroke-linecap": "round", class: "x2-pulse" });
      svg.append(angArcSvg(E, Hv, D, 28, "#2563eb", 0.4, 3.2).g, r2(B, A), r2(B, G), r2(E, Hv), r2(E, D));
    }
    if (active === "baf") {
      const r2 = (p1, p2) => S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "#e11d48", "stroke-width": 4.4, "stroke-linecap": "round", class: "x2-pulse" });
      svg.append(angArcSvg(D, E, C, 28, "#e11d48", 0.4, 3.2).g, r2(A, B), r2(A, F), r2(D, E), r2(D, C));
    }
    if (part === "a") {
      svg.append(
        mkPill(st.abg ? "∠ABG = 115° ✓" : "1. Copy ∠ABG", 135, 86, st.abg, "#2563eb", () => { if (!st.abg) { st.abg = true; active = "abg"; } else { active = active === "abg" ? null : "abg"; } draw(); }, 118),
        mkPill(st.abh ? "∠ABH = 50° ✓" : "2. ∠ABG − 65°", 135, 126, st.abh, "#059669", () => { if (!st.abg) return; if (!st.abh) { st.abh = true; active = "abh"; } else { active = active === "abh" ? null : "abh"; } draw(); }, 118),
      );
      stepsBox.replaceChildren(
        tag("Step-by-Step Proof (a)", "#1d4ed8", "#eff6ff"),
        H("div", { style: "font-size:13px;display:flex;flex-direction:column;gap:4px" }, [
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.abg ? "#eff6ff" : "#f8fafc"}` }, [
            st.abg ? tex(`ABGEF \\cong DEHBC \\implies \\angle ABG = \\angle DEH = 115^\\circ`) : "1. Tap pill 1 (or rotate to 180° first) to copy ∠ABG = ∠DEH = 115°.",
          ]),
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.abh ? "#ecfdf5" : "#f8fafc"}` }, [
            st.abh ? tex(`\\angle ABH = 115^\\circ - 65^\\circ = 50^\\circ`) : "2. Subtract ∠HBG = 65° to get ∠ABH.",
          ]),
        ]),
      );
      bSlot.replaceChildren(st.abh
        ? banner("done", "∠ABH = 115° − 65° = 50°! Open tab (b) to prove AF // BH.", [tex(`115^\\circ - 65^\\circ = 50^\\circ`)], tex(`50^\\circ`))
        : banner("wait", "Tap the pulsing amber pills (1 → 2) on the left!", null, null));
    } else {
      svg.append(
        mkPill(st.baf ? "∠BAF = 130° ✓" : "1. Copy ∠BAF", 522, 68, st.baf, "#e11d48", () => { if (!st.baf) { st.baf = true; active = "baf"; } else { active = active === "baf" ? null : "baf"; } draw(); }, 118),
        mkPill(st.par ? "50° + 130° = 180° ✓" : "2. Sum int. ∠s", 522, 108, st.par, "#059669", () => { if (!(st.baf && st.abh)) return; if (!st.par) { st.par = true; active = "par"; } else { active = active === "par" ? null : "par"; } draw(); }, 132),
      );
      stepsBox.replaceChildren(
        tag("Step-by-Step Proof (b)", "#047857", "#ecfdf5"),
        H("div", { style: "font-size:13px;display:flex;flex-direction:column;gap:4px" }, [
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.baf ? "#fff1f2" : "#f8fafc"}` }, [
            st.baf ? tex(`\\angle BAF = \\angle EDC = 130^\\circ`) : "1. Copy ∠BAF = ∠EDC = 130°.",
          ]),
          H("div", { style: `padding:4px 8px;border-radius:7px;background:${st.par ? "#ecfdf5" : "#f8fafc"}` }, [
            st.par ? tex(`\\angle ABH + \\angle BAF = 50^\\circ + 130^\\circ = 180^\\circ \\implies AF // BH`) : "2. Add ∠ABH + ∠BAF to check int. ∠s supp.",
          ]),
        ]),
      );
      bSlot.replaceChildren(st.par
        ? banner("done", "Interior angles sum to 180° — AF // BH!", [tex(`50^\\circ + 130^\\circ = 180^\\circ`)], tex(`AF // BH`))
        : banner("wait", st.abh ? "Tap both pulsing pills on the right!" : "Finish part (a) first to unlock ∠ABH = 50°!", null, null));
    }
    cv.replaceChildren(svg);
  }
  draw();
  return root;
}

export const WIDGETS = { q2: makeQ2, q9: makeQ9, q11: makeQ11, q15: makeQ15, q18: makeQ18, q22: makeQ22 };
export const hasGraphic = (id) => Boolean(WIDGETS[id]);
export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  const el = fn();
  root.replaceChildren(el);
  return el;
}
