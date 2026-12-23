/**
 * Interactive geometry labs for S2 JM15 (D) Extra Exercises (Congruence).
 * 3 flagship labs: q4 (60° Rotation), q8 (Gougu/Pythagoras Dissection), q9 (Regular Pentagon I/II/III).
 * Bold Studio v2, 100% English, 100% genuine LaTeX (tex()), exact Euclidean geometry,
 * crisp SVG angle arcs (including true 198° reflex arc!), and Active-Pair Spotlight highlighting.
 */

import { S, H, tex, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
function mkSvg(h = 250) { return S("svg", { class: "x2-svg", viewBox: `0 0 ${SW} ${h}`, role: "img" }); }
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
function rot(p, c, deg) {
  const r = (deg * Math.PI) / 180;
  const dx = p[0] - c[0], dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)];
}
function raySeg(p1, p2, col, w = 4.2, pulse = false) {
  return S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, "stroke-width": w, "stroke-linecap": "round", class: pulse ? "x2-pulse" : "" });
}
function wrapOp(op, nodes) {
  const g = S("g", op < 1 ? { opacity: op } : {});
  nodes.forEach((n) => g.append(n));
  return g;
}
function rightMark(v, p1, p2, s = 10, col = "#0f172a", sw = 2, pulse = false) {
  const u1 = [p1[0] - v[0], p1[1] - v[1]], l1 = Math.hypot(u1[0], u1[1]) || 1;
  const u2 = [p2[0] - v[0], p2[1] - v[1]], l2 = Math.hypot(u2[0], u2[1]) || 1;
  const a = [v[0] + (u1[0] / l1) * s, v[1] + (u1[1] / l1) * s];
  const c = [v[0] + (u2[0] / l2) * s, v[1] + (u2[1] / l2) * s];
  const b = [a[0] + (u2[0] / l2) * s, a[1] + (u2[1] / l2) * s];
  return S("polyline", { points: triPts([a, b, c]), fill: "none", stroke: col, "stroke-width": sw, class: pulse ? "x2-pulse" : "" });
}
function tickMark(p1, p2, n = 1, col = "#e11d48") {
  const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, tx = dx / L, ty = dy / L;
  const g = S("g", {});
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    g.append(S("line", {
      x1: mx + tx * off - nx * 5.5, y1: my + ty * off - ny * 5.5,
      x2: mx + tx * off + nx * 5.5, y2: my + ty * off + ny * 5.5,
      stroke: col, "stroke-width": 2.3, "stroke-linecap": "round",
    }));
  }
  return g;
}
function angArcSvg(v, p1, p2, r = 24, color = "#2563eb", fillOp = 0.2, sw = 2.2, reflex = false, pulse = false) {
  let a1 = Math.atan2(p1[1] - v[1], p1[0] - v[0]);
  let a2 = Math.atan2(p2[1] - v[1], p2[0] - v[0]);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  if (reflex) diff = diff >= 0 ? diff - 2 * Math.PI : diff + 2 * Math.PI;
  const sweep = diff >= 0 ? 1 : 0;
  const large = Math.abs(diff) > Math.PI ? 1 : 0;
  const s = [v[0] + r * Math.cos(a1), v[1] + r * Math.sin(a1)];
  const e = [v[0] + r * Math.cos(a1 + diff), v[1] + r * Math.sin(a1 + diff)];
  const g = S("g", {});
  g.append(
    S("path", { d: `M ${v[0].toFixed(1)} ${v[1].toFixed(1)} L ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 ${large} ${sweep} ${e[0].toFixed(1)} ${e[1].toFixed(1)} Z`, fill: color, "fill-opacity": fillOp }),
    S("path", { d: `M ${s[0].toFixed(1)} ${s[1].toFixed(1)} A ${r} ${r} 0 ${large} ${sweep} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`, fill: "none", stroke: color, "stroke-width": sw, class: pulse ? "x2-pulse" : "" }),
  );
  const mid = a1 + diff / 2;
  return { g, mid, labelAt: (dist = r + 14) => [v[0] + dist * Math.cos(mid), v[1] + dist * Math.sin(mid)] };
}

/* ── Q4: 60° Equilateral Rotation Lab (with true 198° reflex arc & pair spotlight!) ── */
function makeQ4() {
  const { root, stage } = shell("Q4 — 60° Rotation Congruence Lab", "lab", [
    "Rotate △ABC by 60° around pivot C to land on △DEC, then tap steps 1 & 2 to spotlight each angle pair!",
  ]);
  let part = "a", deg = 0, activeB = null;
  const bSt = { ced: false, abe: false };
  const segs = H("div", { class: "x2-segs" });
  const slRow = H("div", { class: "x2-row" });
  const sl4 = slider({ label: "Rotate △ABC around C", min: 0, max: 60, step: 1, value: 0, fmt: (v) => `${v}°`, play: false }).on((v) => { deg = v; draw(); });
  slRow.append(sl4.el);
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const stats = H("div", { class: "x2-stats" });
  const bSlot = H("div");
  stage.append(segs, slRow, cv, btnRow, stats, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Prove △ABC ≅ △DEC"], ["b", "(b) Find ∠ABE"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      b.addEventListener("click", () => { part = k; draw(); });
      return b;
    }));
    const C = [395, 198], A = [245, 128];
    const D = rot(A, C, 60);
    const B = [312, 222];
    const E = rot(B, C, 60);
    const Ar = rot(A, C, deg), Br = rot(B, C, deg);
    const landed = deg === 60;

    const svg = mkSvg(254);
    svg.append(
      S("polygon", { points: triPts([A, C, D]), fill: "rgba(148,163,184,0.08)", stroke: "#94a3b8", "stroke-width": 1.6, "stroke-dasharray": "4 3" }),
      S("polygon", { points: triPts([B, C, E]), fill: "rgba(148,163,184,0.08)", stroke: "#94a3b8", "stroke-width": 1.6, "stroke-dasharray": "4 3" }),
      S("polygon", { points: triPts([D, E, C]), fill: "rgba(13,148,136,0.14)", stroke: "#0d9488", "stroke-width": 2.2 }),
      S("polygon", { points: triPts([Ar, Br, C]), fill: landed ? "rgba(5,150,105,0.24)" : "rgba(37,99,235,0.18)", stroke: landed ? "#059669" : "#2563eb", "stroke-width": 2.4 }),
    );
    if (part === "a") {
      const a60a = angArcSvg(C, A, D, 28, "#2563eb", 0.2, 2.2);
      const a60b = angArcSvg(C, B, E, 40, "#0d9488", 0.18, 2.2);
      svg.append(a60a.g, a60b.g, tickMark(A, C, 2, "#2563eb"), tickMark(D, C, 2, "#2563eb"), tickMark(B, C, 1, "#0d9488"), tickMark(E, C, 1, "#0d9488"));
    } else {
      const opRef = activeB ? 0.24 : 1;
      const opCed = !activeB || activeB === "ced" ? 1 : 0.22;
      const opAbe = !activeB || activeB === "abe" ? 1 : 0.22;

      // Actual 198° reflex arc around E
      const refArc = angArcSvg(E, B, D, 24, "#e11d48", 0.22, 2.4, true);
      svg.append(wrapOp(opRef, [refArc.g, svgText("198°", refArc.labelAt(39)[0], refArc.labelAt(39)[1], { size: 11, fill: "#be123c" })]));

      // 60° angle ∠EBC (shown full in step 2 to clarify 102° - 60° = 42°)
      if (activeB !== "abe") {
        const a60e = angArcSvg(E, B, C, 20, "#0d9488", 0.2, 2.2);
        svg.append(wrapOp(opRef, [a60e.g]));
      }

      if (bSt.ced) {
        const hi = activeB === "ced";
        const aCed = angArcSvg(E, C, D, hi ? 25 : 22, "#2563eb", hi ? 0.42 : 0.22, hi ? 3.2 : 2.2, false, hi);
        const aCba = angArcSvg(B, C, A, hi ? 25 : 22, "#2563eb", hi ? 0.42 : 0.22, hi ? 3.2 : 2.2, false, hi);
        const cedNodes = [aCed.g, aCba.g];
        if (hi) {
          cedNodes.push(
            raySeg(E, C, "#2563eb", 4.4, true), raySeg(E, D, "#2563eb", 4.4, true),
            raySeg(B, C, "#2563eb", 4.4, true), raySeg(B, A, "#2563eb", 4.4, true),
          );
        }
        cedNodes.push(svgText("102°", aCed.labelAt(hi ? 40 : 37)[0], aCed.labelAt(hi ? 40 : 37)[1], { size: hi ? 12 : 11, fill: "#1d4ed8" }));
        cedNodes.push(svgText("102°", B[0] + 24, B[1] + 15, { size: hi ? 12 : 10.5, fill: "#1d4ed8" }));
        svg.append(wrapOp(opCed, cedNodes));
      }

      if (bSt.abe) {
        const hi = activeB === "abe";
        const aEbc = angArcSvg(B, E, C, hi ? 23 : 20, "#0d9488", hi ? 0.36 : 0.18, hi ? 2.8 : 1.8, false, hi);
        const aAbe = angArcSvg(B, E, A, hi ? 34 : 30, "#059669", hi ? 0.44 : 0.24, hi ? 3.2 : 2.2, false, hi);
        const abeNodes = [aEbc.g, aAbe.g];
        if (hi) {
          abeNodes.push(
            raySeg(B, C, "#0d9488", 4.2, true), raySeg(B, E, "#0d9488", 4.2, true),
            raySeg(B, A, "#059669", 4.4, true),
            svgText("60°", aEbc.labelAt(37)[0] + 6, aEbc.labelAt(37)[1] + 1, { size: 11.5, fill: "#0f766e" }),
          );
        }
        abeNodes.push(svgText("42°", aAbe.labelAt(hi ? 50 : 45)[0], aAbe.labelAt(hi ? 50 : 45)[1], { size: hi ? 12 : 11, fill: "#047857" }));
        svg.append(wrapOp(opAbe, abeNodes));
      }
    }
    svg.append(
      S("circle", { cx: C[0], cy: C[1], r: 5.5, fill: "#e11d48" }),
      svgText("C", C[0] + 16, C[1] + 6, { fill: "#be123c" }),
      svgText("A", A[0] - 14, A[1] - 4), svgText("D", D[0] + 13, D[1] - 10),
      svgText("B", B[0] - 14, B[1] + 10), svgText("E", E[0] - 15, E[1] - 6),
      svgText(`Rotation: ${deg}°`, 104, 34, { size: 13.5, fill: landed ? "#059669" : "#1d4ed8" }),
    );
    cv.replaceChildren(svg);

    if (part === "a") {
      btnRow.replaceChildren();
      stats.replaceChildren(
        stat("AC = DC", tex("\\text{equil. }\\triangle ACD"), "blue"),
        stat("BC = EC", tex("\\text{equil. }\\triangle BCE"), "teal"),
        stat("∠ACB = ∠DCE", tex("60^\\circ - \\angle ACE"), landed ? "em" : "coral"),
      );
      bSlot.replaceChildren(landed
        ? banner("done", "Exact 60° rotation match — △ABC ≅ △DEC (SAS)!", [tex(`\\triangle ABC \\cong \\triangle DEC\\;(\\text{SAS})`)], tex(`\\text{SAS}`))
        : banner("wait", "Drag the slider to 60° to watch △ABC land on △DEC!", null, null));
    } else {
      btnRow.replaceChildren(...[["ced", "1. Find ∠CED = ∠CBA = 102°"], ["abe", "2. ∠ABE = 102° − 60° = 42°"]].map(([k, lbl]) => {
        const isSpot = activeB === k;
        const b = H("button", { class: `x2-btn${bSt[k] ? " em" : " amb"}${isSpot ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => {
          if (k === "abe" && !bSt.ced) return;
          if (!bSt[k]) { bSt[k] = true; activeB = k; }
          else { activeB = activeB === k ? null : k; }
          draw();
        });
        return b;
      }));
      stats.replaceChildren(
        stat("∠CED", bSt.ced ? tex("102^\\circ") : tex("?"), bSt.ced ? "blue" : ""),
        stat("∠CBA = ∠CED", bSt.ced ? tex("102^\\circ") : tex("?"), bSt.ced ? "teal" : ""),
        stat("∠ABE", bSt.abe ? tex("42^\\circ") : tex("?"), bSt.abe ? "em" : ""),
      );
      bSlot.replaceChildren(bSt.abe
        ? banner("done", activeB === "ced"
            ? "Spotlight: ∠CED = ∠CBA = 102° (corr. ∠s, ≅ △s). Tap 2 to compare 60° & 42°."
            : activeB === "abe"
              ? "Spotlight: at vertex B, ∠CBA (102°) − ∠EBC (60°) = ∠ABE (42°)!"
              : "Angles at point E give ∠CED = 102°, so ∠ABE = 102° − 60° = 42°! Tap 1 or 2 to re-spotlight either pair.",
          [tex(`102^\\circ - 60^\\circ = 42^\\circ`)], tex(`42^\\circ`))
        : banner("wait", "Tap steps 1 → 2 to spotlight each angle pair!", null, null));
    }
    fixStatCase(stats);
  }
  draw();
  return root;
}

/* ── Q8: Gougu / Pythagoras Square Dissection Lab (with pair spotlight in (a)!) ── */
function makeQ8() {
  const { root, stage } = shell("Q8 — Pythagoras Square Dissection (a² + b² = c²)", "lab", [
    "Adjust legs a and b; in (a) tap each button to spotlight the matching pair on △AHD & △CFB!",
  ]);
  let part = "b", a = 4, b = 3, activeA = null;
  const aSt = { rt: false, ang: false, side: false };
  const segs = H("div", { class: "x2-segs" });
  const slRow = H("div", { class: "x2-row" });
  const slA = slider({ label: "Long leg a", min: 3, max: 8, step: 1, value: 4, fmt: (v) => `${v}`, play: false }).on((v) => { a = Math.max(v, b + 1); draw(); });
  const slB = slider({ label: "Short leg b", min: 1, max: 5, step: 1, value: 3, fmt: (v) => `${v}`, play: false }).on((v) => { b = Math.min(v, a - 1); draw(); });
  slRow.append(slA.el, slB.el);
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const stats = H("div", { class: "x2-stats" });
  const bSlot = H("div");
  stage.append(segs, slRow, cv, btnRow, stats, bSlot);

  function draw() {
    segs.replaceChildren(...[["a", "(a) Prove △AHD ≅ △CFB"], ["b", "(b) Prove a² + b² = c²"]].map(([k, lbl]) => {
      const btn = H("button", { class: `x2-seg${part === k ? " on" : ""}` }, [lbl]);
      btn.addEventListener("click", () => { part = k; draw(); });
      return btn;
    }));
    const c2 = a * a + b * b, cLen = Math.sqrt(c2);
    const sz = 178, ox = 232, oy = 36;
    const sq = { A: [ox, oy], B: [ox + sz, oy], C: [ox + sz, oy + sz], D: [ox, oy + sz] };
    const cosT = a / cLen, sinT = b / cLen;
    const Hpt = [sq.D[0] + sz * cosT * sinT, sq.D[1] - sz * sinT * sinT];
    const Ept = [sq.A[0] + sz * sinT * sinT, sq.A[1] + sz * cosT * sinT];
    const Fpt = [sq.B[0] - sz * cosT * sinT, sq.B[1] + sz * sinT * sinT];
    const Gpt = [sq.C[0] - sz * sinT * sinT, sq.C[1] - sz * cosT * sinT];

    const svg = mkSvg(250);
    svg.append(
      S("polygon", { points: triPts([sq.A, sq.B, sq.C, sq.D]), fill: "#f8fafc", stroke: "#0f172a", "stroke-width": 2.4 }),
      S("polygon", { points: triPts([sq.A, Hpt, sq.D]), fill: "rgba(37,99,235,0.20)", stroke: "#2563eb", "stroke-width": 2 }),
      S("polygon", { points: triPts([sq.B, Ept, sq.A]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 1.8 }),
      S("polygon", { points: triPts([sq.C, Fpt, sq.B]), fill: part === "a" ? "rgba(225,29,72,0.22)" : "rgba(37,99,235,0.20)", stroke: part === "a" ? "#e11d48" : "#2563eb", "stroke-width": 2 }),
      S("polygon", { points: triPts([sq.D, Gpt, sq.C]), fill: "rgba(13,148,136,0.12)", stroke: "#0d9488", "stroke-width": 1.8 }),
      S("polygon", { points: triPts([Ept, Fpt, Gpt, Hpt]), fill: "rgba(251,191,36,0.26)", stroke: "#d97706", "stroke-width": 2 }),
    );
    if (part === "a") {
      const opRt = !activeA || activeA === "rt" ? 1 : 0.22;
      const opAng = !activeA || activeA === "ang" ? 1 : 0.22;
      const opSide = !activeA || activeA === "side" ? 1 : 0.22;
      if (aSt.rt || !activeA) {
        const hi = activeA === "rt";
        svg.append(wrapOp(opRt, [
          rightMark(Hpt, sq.A, sq.D, hi ? 13 : 9, "#2563eb", hi ? 3.2 : 2, hi),
          rightMark(Fpt, sq.C, sq.B, hi ? 13 : 9, "#e11d48", hi ? 3.2 : 2, hi),
          ...(hi ? [raySeg(Hpt, sq.A, "#2563eb", 4, true), raySeg(Hpt, sq.D, "#2563eb", 4, true), raySeg(Fpt, sq.C, "#e11d48", 4, true), raySeg(Fpt, sq.B, "#e11d48", 4, true)] : []),
        ]));
      }
      if (aSt.ang) {
        const hi = activeA === "ang";
        svg.append(wrapOp(opAng, [
          angArcSvg(sq.A, Hpt, sq.D, hi ? 32 : 25, "#2563eb", hi ? 0.44 : 0.24, hi ? 3.2 : 2.2, false, hi).g,
          angArcSvg(sq.C, Fpt, sq.B, hi ? 32 : 25, "#e11d48", hi ? 0.44 : 0.24, hi ? 3.2 : 2.2, false, hi).g,
          ...(hi ? [raySeg(sq.A, Hpt, "#2563eb", 4, true), raySeg(sq.A, sq.D, "#2563eb", 4, true), raySeg(sq.C, Fpt, "#e11d48", 4, true), raySeg(sq.C, sq.B, "#e11d48", 4, true)] : []),
        ]));
      }
      if (aSt.side) {
        const hi = activeA === "side";
        svg.append(wrapOp(opSide, [
          raySeg(sq.A, sq.D, "#059669", hi ? 5.4 : 4, hi),
          raySeg(sq.C, sq.B, "#059669", hi ? 5.4 : 4, hi),
          tickMark(sq.A, sq.D, 2, "#059669"), tickMark(sq.C, sq.B, 2, "#059669"),
        ]));
      }
    } else {
      svg.append(rightMark(Hpt, sq.A, sq.D, 9, "#2563eb"), rightMark(Fpt, sq.C, sq.B, 9, "#2563eb"));
    }

    const midInner = [(Ept[0] + Gpt[0]) / 2, (Ept[1] + Gpt[1]) / 2];
    const lblOut = (p, d = 14) => {
      const dx = p[0] - midInner[0], dy = p[1] - midInner[1], L = Math.hypot(dx, dy) || 1;
      return [p[0] + (dx / L) * d, p[1] + (dy / L) * d];
    };
    const [eLx, eLy] = lblOut(Ept, -13), [fLx, fLy] = lblOut(Fpt, -13), [gLx, gLy] = lblOut(Gpt, -13), [hLx, hLy] = lblOut(Hpt, -13);
    svg.append(
      svgText("A", sq.A[0] - 13, sq.A[1] - 8), svgText("B", sq.B[0] + 13, sq.B[1] - 8),
      svgText("C", sq.C[0] + 13, sq.C[1] + 8), svgText("D", sq.D[0] - 13, sq.D[1] + 8),
      svgText("E", eLx, eLy, { size: 11.5 }), svgText("F", fLx, fLy, { size: 11.5 }),
      svgText("G", gLx, gLy, { size: 11.5 }), svgText("H", hLx, hLy, { size: 11.5 }),
      svgText("c", sq.A[0] - 14, (sq.A[1] + sq.D[1]) / 2, { size: 13.5, fill: "#0f172a" }),
      S("rect", { x: 454, y: 102, width: 170, height: 34, rx: 9, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 1.8 }),
      svgText(`Inner (a−b)² = ${(a - b) * (a - b)}`, 539, 119, { size: 12.5, fill: "#92400e" }),
    );
    cv.replaceChildren(svg);

    const triArea4 = 2 * a * b, inner = (a - b) * (a - b);
    stats.replaceChildren(
      stat("4 Right Triangles (2ab)", tex(`${triArea4}`), "blue"),
      stat("Inner Square: (a − b)²", tex(`${inner}`), "coral"),
      stat("Outer Square: c² = a² + b²", tex(`${c2}`), "em"),
    );
    fixStatCase(stats);

    if (part === "a") {
      btnRow.replaceChildren(...[["rt", "1. ∠AHD = ∠CFB = 90° (adj. ∠s on st. line)"], ["ang", "2. ∠HAD = ∠FCB"], ["side", "3. AD = CB (prop. of square)"]].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${aSt[k] ? " em" : " amb"}${activeA === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => {
          if (!aSt[k]) { aSt[k] = true; activeA = k; }
          else { activeA = activeA === k ? null : k; }
          draw();
        });
        return b;
      }));
      const cnt = [aSt.rt, aSt.ang, aSt.side].filter(Boolean).length;
      bSlot.replaceChildren(cnt === 3
        ? banner("done", "Vertex order note: A↔C, H↔F, D↔B (printed question swaps B, C). Tap 1/2/3 to re-spotlight each pair!", [
            tex(`\\triangle AHD \\cong \\triangle CFB\\;(\\text{AAS})`),
          ], tex(`\\text{AAS}`))
        : banner("wait", `Tap each button (${cnt} / 3) to spotlight the matching pair on △AHD & △CFB!`, null, null));
    } else {
      btnRow.replaceChildren();
      bSlot.replaceChildren(banner("done", `Live check: ${triArea4} + ${inner} = ${triArea4 + inner} = ${a}² + ${b}²!`, [
        tex(`4\\bigl(\\tfrac{1}{2}ab\\bigr) + (a-b)^2 = 2ab + a^2 - 2ab + b^2 = a^2 + b^2 = c^2`),
      ], tex(`a^2 + b^2 = c^2`)));
    }
  }
  draw();
  return root;
}

/* ── Q9: Regular Pentagon I / II / III Verifier (with pair spotlighting!) ── */
function makeQ9() {
  const { root, stage } = shell("Q9 — Regular Pentagon Proof Verifier", "match", [
    "Verify Statements I, II, and III inside ABCDE — tap any button to spotlight the exact pair!",
  ]);
  let tab = "I", activeII = null;
  const done = { I: false, III: false };
  const stII = { cd: false, cf: false, df: false };
  const segs = H("div", { class: "x2-segs" });
  const cv = H("div", { class: "x2-canvas" });
  const btnRow = H("div", { class: "x2-row" });
  const bSlot = H("div");
  stage.append(segs, cv, btnRow, bSlot);

  function draw() {
    const okII = stII.cd && stII.cf && stII.df;
    const isDone = (k) => k === "II" ? okII : done[k];
    segs.replaceChildren(...[["I", "I. CD = CF"], ["II", "II. △CDF ≅ △EFD"], ["III", "III. ∠CFD + ∠BCF = 90°"]].map(([k, lbl]) => {
      const b = H("button", { class: `x2-seg${tab === k ? " on" : ""}` }, [`${lbl}${isDone(k) ? " ✓" : ""}`]);
      b.addEventListener("click", () => { tab = k; draw(); });
      return b;
    }));
    const cx = 330, cy = 128, R = 92;
    const pt = (deg) => [cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)];
    const D = pt(-90), C = pt(-18), B = pt(54), A = pt(126), E = pt(198);
    const t = (cx - A[0]) / (C[0] - A[0]);
    const F = [cx, A[1] + t * (C[1] - A[1])];

    const svg = mkSvg(248);
    svg.append(
      S("polygon", { points: triPts([A, B, C, D, E]), fill: "#f8fafc", stroke: "#0f172a", "stroke-width": 2.4 }),
      S("line", { x1: A[0], y1: A[1], x2: C[0], y2: C[1], stroke: "#475569", "stroke-width": 2 }),
      S("line", { x1: B[0], y1: B[1], x2: E[0], y2: E[1], stroke: "#475569", "stroke-width": 2 }),
      S("line", { x1: D[0], y1: D[1], x2: F[0], y2: F[1], stroke: tab === "II" ? "#7c3aed" : "#cbd5e1", "stroke-width": tab === "II" ? 2.6 : 1.6, "stroke-dasharray": "4 3" }),
    );
    if (tab === "I" && done.I) {
      const aF = angArcSvg(F, B, C, 17, "#2563eb", 0.4, 3.0, false, true);
      const aB = angArcSvg(B, F, C, 17, "#2563eb", 0.4, 3.0, false, true);
      const pF72 = aF.labelAt(29), pB72 = aB.labelAt(29);
      svg.append(
        S("polygon", { points: triPts([B, C, F]), fill: "rgba(37,99,235,0.14)", stroke: "#2563eb", "stroke-width": 2 }),
        aF.g, svgText("72°", pF72[0] - 1, pF72[1] - 5, { size: 10.5, fill: "#1d4ed8" }),
        aB.g, svgText("72°", pB72[0] + 5, pB72[1] + 6, { size: 10.5, fill: "#1d4ed8" }),
        raySeg(C, B, "#059669", 4.4, true), raySeg(C, F, "#059669", 4.4, true), raySeg(C, D, "#059669", 4.4, true),
        tickMark(C, B, 2, "#059669"), tickMark(C, F, 2, "#059669"), tickMark(C, D, 2, "#059669"),
      );
    }
    if (tab === "II") {
      if (okII) {
        svg.append(
          S("polygon", { points: triPts([C, D, F]), fill: "rgba(13,148,136,0.18)", stroke: "#0d9488", "stroke-width": 2 }),
          S("polygon", { points: triPts([E, D, F]), fill: "rgba(217,119,6,0.18)", stroke: "#d97706", "stroke-width": 2 }),
        );
      }
      const opCd = !activeII || activeII === "cd" ? 1 : 0.22;
      const opCf = !activeII || activeII === "cf" ? 1 : 0.22;
      const opDf = !activeII || activeII === "df" ? 1 : 0.22;
      if (stII.cd) svg.append(wrapOp(opCd, [raySeg(C, D, "#0d9488", activeII === "cd" ? 5.2 : 3.6, activeII === "cd"), raySeg(E, D, "#0d9488", activeII === "cd" ? 5.2 : 3.6, activeII === "cd"), tickMark(C, D, 1, "#0d9488"), tickMark(E, D, 1, "#0d9488")]));
      if (stII.cf) svg.append(wrapOp(opCf, [raySeg(C, F, "#d97706", activeII === "cf" ? 5.2 : 3.6, activeII === "cf"), raySeg(E, F, "#d97706", activeII === "cf" ? 5.2 : 3.6, activeII === "cf"), tickMark(C, F, 2, "#d97706"), tickMark(E, F, 2, "#d97706")]));
      if (stII.df) svg.append(wrapOp(opDf, [raySeg(D, F, "#7c3aed", activeII === "df" ? 5.4 : 3.8, activeII === "df"), tickMark(D, F, 3, "#7c3aed")]));
    }
    if (tab === "III" && done.III) {
      const aF3 = angArcSvg(F, D, C, 26, "#059669", 0.4, 3.0, false, true);
      const aC3 = angArcSvg(C, F, B, 28, "#e11d48", 0.4, 3.0, false, true);
      svg.append(
        raySeg(F, D, "#059669", 4.0, true), raySeg(F, C, "#059669", 4.0, true),
        raySeg(C, F, "#e11d48", 3.8, true), raySeg(C, B, "#e11d48", 3.8, true),
        aF3.g, svgText("54°", aF3.labelAt(40)[0], aF3.labelAt(40)[1], { size: 11.5, fill: "#047857" }),
        aC3.g, svgText("36°", aC3.labelAt(43)[0], aC3.labelAt(43)[1], { size: 11.5, fill: "#be123c" }),
      );
    }
    svg.append(
      svgText("D", D[0], D[1] - 14), svgText("C", C[0] + 14, C[1]), svgText("B", B[0] + 14, B[1] + 10),
      svgText("A", A[0] - 14, A[1] + 10), svgText("E", E[0] - 14, E[1]), svgText("F", F[0] + 2, F[1] + 18),
    );
    cv.replaceChildren(svg);

    if (tab === "II") {
      btnRow.replaceChildren(...[["cd", "1. CD = ED (given)"], ["cf", "2. CF = EF (proved)"], ["df", "3. DF = DF (common side)"]].map(([k, lbl]) => {
        const b = H("button", { class: `x2-btn${stII[k] ? " em" : " amb"}${activeII === k ? " spot" : ""}` }, [lbl]);
        b.addEventListener("click", () => {
          if (!stII[k]) { stII[k] = true; activeII = k; }
          else { activeII = activeII === k ? null : k; }
          draw();
        });
        return b;
      }));
    } else {
      const labels = {
        I: "Verify I: ∠CFB = 72° = ∠CBF → CF = CB = CD",
        III: "Verify III: ∠CFD = 54°, ∠BCF = 36° → sum = 90°",
      };
      const btn = H("button", { class: `x2-btn${done[tab] ? " em" : " amb"}` }, [labels[tab]]);
      btn.addEventListener("click", () => { done[tab] = true; draw(); });
      btnRow.replaceChildren(btn);
    }

    const cnt = ["I", "II", "III"].filter(isDone).length;
    bSlot.replaceChildren(cnt === 3
      ? banner("done", "All three statements I, II, and III are TRUE!", [tex(`\\text{Answer: }\\mathbf{D}`)], tex(`\\text{D}`))
      : banner("wait", `Verified ${cnt} / 3 statements — tap each tab & button to spotlight!`, null, null));
  }
  draw();
  return root;
}

export const WIDGETS = { q4: makeQ4, q8: makeQ8, q9: makeQ9 };
export const hasGraphic = (id) => Boolean(WIDGETS[id]);
export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  const el = fn();
  root.replaceChildren(el);
  return el;
}
