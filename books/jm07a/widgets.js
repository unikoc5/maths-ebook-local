/**
 * Interactive graphics for JM07 (A) Areas and Volumes I: the diamond questions
 * Q2, Q4, Q6, Q11, Q14, Q17, Q18, Q19, Q23 and Q24. Each picture follows
 * the printed lengths; a slider changes one length and the readout keeps
 * the answer's method.
 */

import { C, S, T, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";

const pts = (list) => list.map((p) => p.join(",")).join(" ");

function poly(svg, list, attrs) {
  return S("polygon", { points: pts(list), "stroke-linejoin": "round", ...attrs }, svg);
}

function line(svg, p, q, attrs = {}) {
  return S("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: C.line, "stroke-width": 2, ...attrs }, svg);
}

function letter(svg, x, y, s, anchor = "middle") {
  T(svg, x, y, s, { "text-anchor": anchor, "font-size": 17, "font-style": "italic", "font-family": "serif", fill: C.ink });
}

function len(svg, x, y, s, anchor = "middle", color = C.line) {
  T(svg, x, y, s, { "text-anchor": anchor, "font-size": 14, "font-weight": 600, fill: color });
}

/** Right-angle mark at P between pixel unit directions a and b. */
function square(svg, P, a, b, s = 10) {
  const p1 = [P[0] + a[0] * s, P[1] + a[1] * s];
  const p2 = [p1[0] + b[0] * s, p1[1] + b[1] * s];
  const p3 = [P[0] + b[0] * s, P[1] + b[1] * s];
  S("polyline", { points: pts([p1, p2, p3]), fill: "none", stroke: C.line, "stroke-width": 1.4 }, svg);
}

function unit(p, q) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const n = Math.hypot(dx, dy) || 1;
  return [dx / n, dy / n];
}

/** Length label beside segment PQ, on the side away from point `away`. */
function sideLabel(svg, P, Q, away, text, color = C.line) {
  const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const u = unit(P, Q);
  let n = [-u[1], u[0]];
  if ((away[0] - m[0]) * n[0] + (away[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
  const x = m[0] + n[0] * 12;
  const y = m[1] + n[1] * 12 + 5 + (Math.abs(n[0]) < 0.4 ? n[1] * 6 : 0);
  const anchor = n[0] > 0.4 ? "start" : n[0] < -0.4 ? "end" : "middle";
  len(svg, x, y, text, anchor, color);
}

/** Readout with room under the ½ fractions, so the maths box never shows a scrollbar. */
function roomyReadout() {
  const r = readout();
  r.el.querySelector(".g-expr").style.padding = "4px 0";
  return r;
}

/** Lines of panel text: [text, color, size?, bold?]. */
function panel(svg, x, y, rows) {
  let cy = y;
  for (const [text, color, size = 15, bold = false, gap = 22] of rows) {
    if (text) T(svg, x, cy, text, { "font-size": size, "font-weight": bold ? 700 : 500, fill: color });
    cy += gap;
  }
}

/* ---------------------------------------------------------------- Q2(a) splitting */

function q2(root) {
  const svg = scene(640, 320);
  const s = slider({ label: "Horizontal width from E to D (book: 11 cm)", min: 8, max: 14, step: 1, value: 11, fmt: (v) => `${v} cm` });
  const r = roomyReadout();
  root.append(
    question("Find the area of polygon $ABCDEF$ in (a) using the splitting method.", [
      "Cut along $BE$: parallelogram $ABEF$ (the printed letters) and trapezium $BCDE$.",
      "$AF = BE = 8$ cm, $CD = 12$ cm; $F$ to $E$ is 7 cm across, $E$ to $D$ is 11 cm across.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book value: 11 cm", () => s.set(11)]]),
  );
  const k = 16;
  const ox = 70;
  const oy = 262;
  const M = ([x, y]) => [ox + x * k, oy - y * k];

  const draw = (w) => {
    clear(svg);
    const F = M([0, 3.5]);
    const A = M([0, 11.5]);
    const B = M([7, 8]);
    const E = M([7, 0]);
    const D = M([7 + w, 2.5]);
    const Cc = M([7 + w, 14.5]);
    const F0 = M([0, 0]);
    const D0 = M([7 + w, 0]);
    const left = 8 * 7;
    const right = 0.5 * (8 + 12) * w;
    const total = left + right;

    poly(svg, [A, B, E, F], { fill: C.blueSoft, stroke: "none" });
    poly(svg, [B, Cc, D, E], { fill: C.amberSoft, stroke: "none" });
    poly(svg, [A, B, Cc, D, E, F], { fill: "none", stroke: C.line, "stroke-width": 2.2 });

    // Base line and the drops from F and D, as on the paper.
    line(svg, F0, D0, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
    line(svg, F, F0, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
    line(svg, D, D0, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
    line(svg, B, E, { stroke: C.red, "stroke-width": 2.4, "stroke-dasharray": "7 5" });
    square(svg, F0, [1, 0], [0, -1]);
    square(svg, E, [1, 0], [0, -1]);
    square(svg, D0, [-1, 0], [0, -1]);

    letter(svg, A[0] - 10, A[1] + 6, "A", "end");
    letter(svg, F[0] - 10, F[1] + 6, "F", "end");
    letter(svg, B[0], B[1] - 12, "B");
    letter(svg, Cc[0] + 6, Cc[1] - 6, "C", "start");
    letter(svg, D[0] + 10, D[1] + 6, "D", "start");
    letter(svg, E[0], E[1] + 19, "E");

    len(svg, A[0] - 10, M([0, 7.5])[1] + 5, "8 cm", "end");
    len(svg, B[0] + 6, M([7, 3])[1] + 5, "8 cm", "start", C.red);
    len(svg, D[0] + 10, M([0, 8.5])[1] + 5, "12 cm", "start");

    // Widths under the base line.
    const dy = oy + 32;
    const dim = (x1, x2, text, color) => {
      line(svg, [x1, dy], [x2, dy], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x1, dy - 5], [x1, dy + 5], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x2, dy - 5], [x2, dy + 5], { stroke: color, "stroke-width": 1.4 });
      len(svg, (x1 + x2) / 2, dy + 18, text, "middle", color);
    };
    dim(F0[0], E[0], "7 cm", C.line);
    dim(E[0], D0[0], `${fmt(w)} cm`, w === 11 ? C.line : C.red);

    const pc = M([3.5, 6.6]);
    T(svg, pc[0], pc[1], "ABEF", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: C.blue });
    T(svg, pc[0], pc[1] + 17, "parallelogram", { "text-anchor": "middle", "font-size": 12, fill: C.blue });
    const tc = M([7 + w / 2, 8.4]);
    T(svg, tc[0], tc[1], "BCDE", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#b36b00" });
    T(svg, tc[0], tc[1] + 17, "trapezium", { "text-anchor": "middle", "font-size": 12, fill: "#b36b00" });

    panel(svg, 476, 50, [
      ["ABEF", C.blue, 16, true],
      ["8 × 7", C.line],
      [`= ${fmt(left)} cm²`, C.line, 15, false, 36],
      ["BCDE", "#b36b00", 16, true],
      [`½ × (8 + 12) × ${fmt(w)}`, C.line],
      [`= ${fmt(right)} cm²`, C.line, 15, false, 36],
      ["Total", C.green, 16, true],
      [`${fmt(left)} + ${fmt(right)} = ${fmt(total)} cm²`, C.green, 16, true],
    ]);

    r.set(
      `\\text{Area} = 8\\times 7 + \\tfrac12\\times(8+12)\\times ${fmt(w)} = ${fmt(left)} + ${fmt(right)} = ${fmt(total)}\\text{ cm}^2`,
      w === 11 ? true : null,
      w === 11
        ? "The book's figure: 56 + 110 = 166 cm²."
        : `ED is ${fmt(w)} cm, not 11 cm: only the trapezium changes. Press "Book value" for the answer 166 cm².`,
      { yes: "book's answer" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q4(a) filling */

function q4(root) {
  const svg = scene(640, 280);
  const s = slider({ label: "Side DE drop (book: 4 cm)", min: 2, max: 6, step: 0.5, value: 4, fmt: (v) => `${fmt(v)} cm` });
  const r = roomyReadout();
  root.append(
    question("Find the area of the shaded region in (a) using the filling method.", [
      "Part (a) prints no letters. $ABD$ and $CDE$ are names for the whole triangle and the unshaded corner.",
      "Whole triangle: top $11 + 3 = 14$ cm, height 8 cm. Unshaded corner: top 3 cm, height 4 cm.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book value: 4 cm", () => s.set(4)]]),
  );
  const k = 22;
  const ox = 90;
  const oy = 62;
  const M = ([x, y]) => [ox + x * k, oy + y * k];
  const A = M([0, 0]);
  const Cc = M([11, 0]);
  const D = M([14, 0]);
  const B = M([3.5, 8]);

  const draw = (h) => {
    clear(svg);
    const E = M([14 - (10.5 * h) / 8, h]);
    const big = 0.5 * 14 * 8;
    const small = 0.5 * 3 * h;
    const shaded = big - small;

    poly(svg, [A, Cc, E, B], { fill: C.greenSoft, stroke: C.green, "stroke-width": 2.2 });
    poly(svg, [Cc, D, E], { fill: C.redSoft, stroke: "none" });
    line(svg, Cc, D, { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "6 4" });
    line(svg, D, E, { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "6 4" });
    T(svg, (Cc[0] + D[0] + E[0]) / 3, (Cc[1] + D[1] + E[1]) / 3 + 5, "−", { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: C.red });

    letter(svg, A[0] - 10, A[1] + 6, "A", "end");
    letter(svg, Cc[0], Cc[1] - 9, "C");
    letter(svg, D[0] + 8, D[1] + 6, "D", "start");
    letter(svg, E[0] + 10, E[1] + 14, "E", "start");
    letter(svg, B[0], B[1] + 22, "B");

    len(svg, (A[0] + Cc[0]) / 2, oy - 28, "11 cm");
    len(svg, (Cc[0] + D[0]) / 2, oy - 28, "3 cm");

    // Heights at the sides, as on the paper.
    const vdim = (x, y1, y2, text, color, anchor) => {
      line(svg, [x, y1], [x, y2], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x - 5, y1], [x + 5, y1], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x - 5, y2], [x + 5, y2], { stroke: color, "stroke-width": 1.4 });
      len(svg, anchor === "end" ? x - 8 : x + 8, (y1 + y2) / 2 + 5, text, anchor, color);
    };
    vdim(A[0] - 34, oy, B[1], "8 cm", C.line, "end");
    vdim(D[0] + 30, oy, E[1], `${fmt(h)} cm`, h === 4 ? C.line : C.red, "start");
    line(svg, E, [D[0] + 30, E[1]], { stroke: C.grey, "stroke-width": 1, "stroke-dasharray": "3 4" });

    panel(svg, 500, 52, [
      ["Big △ABD", C.ink, 15, true],
      ["½ × (11 + 3) × 8", C.line, 14],
      [`= ${fmt(big)} cm²`, C.line, 14, false, 34],
      ["Corner △CDE", C.red, 15, true],
      [`½ × 3 × ${fmt(h)}`, C.red, 14],
      [`= ${fmt(small)} cm²`, C.red, 14, false, 34],
      ["Shaded", C.green, 15, true],
      [`${fmt(big)} − ${fmt(small)} = ${fmt(shaded)} cm²`, C.green, 14, true],
    ]);

    r.set(
      `\\tfrac12\\times(11+3)\\times 8 - \\tfrac12\\times 3\\times ${fmt(h)} = ${fmt(big)} - ${fmt(small)} = ${fmt(shaded)}\\text{ cm}^2`,
      h === 4 ? true : null,
      h === 4
        ? "The book's figure: 56 − 6 = 50 cm²."
        : `With a ${fmt(h)} cm drop the corner is ${fmt(small)} cm², so the shaded part is ${fmt(shaded)} cm². The big triangle stays 56 cm².`,
      { yes: "book's answer" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q6 base and height */

function q6(root) {
  const svg = scene(640, 300);
  const BOOK = 3.6;
  const s = slider({ label: "Foot D: AD", min: 1, max: 9, step: 0.2, value: BOOK, fmt: (v) => `${fmt(v, 1)} cm` });
  const r = roomyReadout();
  root.append(
    question("In the figure, $ADC$ is a straight line. (a) Find the area of $\\triangle ABC$. (b) Find the value of $x$.", [
      "(a) Base $AC = 10$ cm, height $BD = 4.8$ cm.",
      "(b) The same triangle on base $BC = 8$ cm has height $AB = x$ cm.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book figure: ∠ABC = 90°", () => s.set(BOOK)]]),
  );
  const k = 25;
  const ox = 110;
  const oy = 180;
  const M = ([x, y]) => [ox + x * k, oy - y * k];
  const Acm = [0, 6];
  const Ccm = [8, 0];
  const u = [0.8, -0.6];
  const n = [-0.6, -0.8];
  const at = (t, h = 4.8) => [Acm[0] + u[0] * t + n[0] * h, Acm[1] + u[1] * t + n[1] * h];
  const pu = [u[0], -u[1]];
  const pn = [n[0], -n[1]];

  const draw = (t) => {
    clear(svg);
    const book = Math.abs(t - BOOK) < 1e-6;
    const A = M(Acm);
    const Cc = M(Ccm);
    const D = M(at(t, 0));
    const B = M(at(t));
    const Bcm = at(t);
    const ab = Math.hypot(Bcm[0] - Acm[0], Bcm[1] - Acm[1]);
    const bc = Math.hypot(Bcm[0] - Ccm[0], Bcm[1] - Ccm[1]);
    const cosB = ((Acm[0] - Bcm[0]) * (Ccm[0] - Bcm[0]) + (Acm[1] - Bcm[1]) * (Ccm[1] - Bcm[1])) / (ab * bc);
    const angB = (Math.acos(Math.max(-1, Math.min(1, cosB))) * 180) / Math.PI;

    // The line B slides along: parallel to AC, always 4.8 cm away.
    const g0 = M(at(0.4));
    const g1 = M(at(9.6));
    line(svg, g0, g1, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 5" });
    T(svg, g1[0] + 6, g1[1] + 4, "path of B", { "font-size": 12, fill: C.grey });

    poly(svg, [A, B, Cc], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2.2 });
    line(svg, A, Cc, { stroke: C.ink, "stroke-width": 3.2 });
    line(svg, B, D, { stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "6 4" });
    square(svg, D, pu, pn);
    if (book) square(svg, B, unit(B, A), unit(B, Cc), 11);

    const off = (P, d, dist) => [P[0] + d[0] * dist, P[1] + d[1] * dist];
    const la = off(A, [-pu[0], -pu[1]], 14);
    letter(svg, la[0], la[1] + 4, "A", "end");
    const lc = off(Cc, pu, 14);
    letter(svg, lc[0], lc[1] + 8, "C", "start");
    const lb = off(B, pn, 14);
    letter(svg, lb[0], lb[1] + 8, "B", pn[0] < 0 ? "end" : "start");
    const ld = off(D, [-pn[0], -pn[1]], 12);
    letter(svg, ld[0], ld[1] + 2, "D", "start");

    const mid = t < 5.4 ? 7.4 : 2.6;
    sideLabel(svg, M(at(mid - 1, 0)), M(at(mid + 1, 0)), B, "10 cm", C.ink);
    sideLabel(svg, B, D, t < 7 ? A : Cc, "4.8 cm", C.red);
    sideLabel(svg, A, B, Cc, book ? "x cm" : `${fmt(ab, 1)} cm`);
    sideLabel(svg, B, Cc, A, book ? "8 cm" : `${fmt(bc, 1)} cm`);

    panel(svg, 400, 46, [
      ["Base AC = 10 cm", C.ink, 15, true],
      ["Height BD = 4.8 cm", C.red, 15, true, 30],
      ["Area of △ABC", C.line, 15],
      ["= ½ × 10 × 4.8", C.line, 15, false, 27],
      ["= 24 cm²", C.green, 18, true, 36],
      [`AB = ${fmt(ab, 2)} cm, BC = ${fmt(bc, 2)} cm`, C.line, 13],
      [`∠ABC = ${fmt(angB, 1)}°`, book ? C.green : C.line, 13, book, 26],
      [book ? "(b) ½ × 8 × x = 24" : "(b) needs ∠ABC = 90°", book ? C.green : C.grey, 14, true],
      [book ? "x = 6" : "press the book button", book ? C.green : C.grey, 14, true],
    ]);

    r.set(
      "\\text{Area of }\\triangle ABC = \\tfrac12\\times AC\\times BD = \\tfrac12\\times 10\\times 4.8 = 24\\text{ cm}^2",
      true,
      book
        ? "The book's figure: ∠ABC = 90°, so BC = 8 cm is also a base with height AB = x. Then ½ × 8 × x = 24, so x = 6."
        : "B slides parallel to AC, so the height to AC is still 4.8 cm and the area stays 24 cm². Only at the book's position is AB the height on base BC.",
      { yes: "area stays 24 cm²" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q19 trapezium + parallelogram − overlap */

function q19(root) {
  const svg = scene(680, 316);
  const s = slider({ label: "Length CB = y", min: 3, max: 12, step: 0.5, value: 7, fmt: (v) => `${fmt(v)} cm` });
  const r = roomyReadout();
  root.append(
    question("$ABCG$ is a trapezium and $BCDE$ a parallelogram; $BE$ and $CG$ meet at $F$. Polygon $ABCDEFG$ is 99 cm². (a) Express the three areas in terms of $y$. (b) Find $y$.", [
      "Trapezium $ABCG$: parallel sides $GA = 2$ cm and $CB = y$ cm, height 8 cm.",
      "Parallelogram $BCDE$: base $CB = y$ cm, height 12 cm.",
      "$\\triangle BCF$ (height 6 cm) is inside both, so it is counted twice and taken away once.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book value: y = 7", () => s.set(7)]]),
  );
  const k = 14;
  const ox = 200;
  const oy = 256;
  const M = ([x, y]) => [ox + x * k, oy - y * k];

  const draw = (y) => {
    clear(svg);
    const book = y === 7;
    // F stays 6 cm up (the printed height of △BCF), so D and E slide with y.
    const d = -0.5 * y - 3;
    const fx = 0.75 * (y - 2);
    const Cc = M([0, 0]);
    const B = M([y, 0]);
    const A = M([y, 8]);
    const G = M([y - 2, 8]);
    const D = M([d, 12]);
    const E = M([d + y, 12]);
    const F = M([fx, 6]);
    const F0 = M([fx, 0]);
    const trap = 0.5 * (2 + y) * 8;
    const para = 12 * y;
    const tri = 0.5 * y * 6;
    const sum = trap + para - tri;

    poly(svg, [A, B, Cc, G], { fill: C.blueSoft, stroke: "none" });
    poly(svg, [B, Cc, D, E], { fill: C.amberSoft, stroke: "none" });
    poly(svg, [B, Cc, F], { fill: C.redSoft, stroke: "none" });
    poly(svg, [A, B, Cc, D, E, F, G], { fill: "none", stroke: C.line, "stroke-width": 2.2 });
    line(svg, Cc, F, { stroke: C.grey, "stroke-width": 1.4, "stroke-dasharray": "5 4" });
    line(svg, F, B, { stroke: C.grey, "stroke-width": 1.4, "stroke-dasharray": "5 4" });
    line(svg, F, F0, { stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "5 4" });
    square(svg, F0, [1, 0], [0, -1], 8);
    square(svg, B, [-1, 0], [0, -1], 8);

    letter(svg, A[0] + 7, A[1] + 5, "A", "start");
    letter(svg, G[0] - 8, G[1] - 4, "G");
    letter(svg, B[0] + 6, B[1] + 16, "B", "start");
    letter(svg, Cc[0] - 6, Cc[1] + 16, "C", "end");
    letter(svg, D[0], D[1] - 8, "D");
    letter(svg, E[0], E[1] - 8, "E");
    letter(svg, F[0] - 9, F[1] + 5, "F", "end");

    const vdim = (x, y1, y2, text, color, anchor) => {
      line(svg, [x, y1], [x, y2], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x - 5, y1], [x + 5, y1], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x - 5, y2], [x + 5, y2], { stroke: color, "stroke-width": 1.4 });
      len(svg, anchor === "end" ? x - 7 : x + 7, (y1 + y2) / 2 + 5, text, anchor, color);
    };
    vdim(D[0] - 18, D[1], oy, "12 cm", C.line, "end");
    vdim(B[0] + 18, oy, F[1], "6 cm", C.red, "start");
    vdim(B[0] + 72, oy, A[1], "8 cm", C.line, "start");

    const gy = G[1] - 9;
    line(svg, [G[0], gy], [A[0], gy], { stroke: C.line, "stroke-width": 1.2 });
    line(svg, [G[0], gy - 4], [G[0], gy + 4], { stroke: C.line, "stroke-width": 1.2 });
    line(svg, [A[0], gy - 4], [A[0], gy + 4], { stroke: C.line, "stroke-width": 1.2 });
    len(svg, (G[0] + A[0]) / 2, gy - 6, "2 cm");

    const by = oy + 28;
    line(svg, [Cc[0], by], [B[0], by], { stroke: book ? C.line : C.red, "stroke-width": 1.4 });
    line(svg, [Cc[0], by - 5], [Cc[0], by + 5], { stroke: book ? C.line : C.red, "stroke-width": 1.4 });
    line(svg, [B[0], by - 5], [B[0], by + 5], { stroke: book ? C.line : C.red, "stroke-width": 1.4 });
    len(svg, (Cc[0] + B[0]) / 2, by + 19, `y = ${fmt(y)} cm`, "middle", book ? C.line : C.red);

    panel(svg, 492, 46, [
      ["Trapezium ABCG", C.blue, 15, true],
      [`½(2 + ${fmt(y)}) × 8 = ${fmt(trap)} cm²`, C.line, 14, false, 32],
      ["Parallelogram BCDE", "#b36b00", 15, true],
      [`${fmt(y)} × 12 = ${fmt(para)} cm²`, C.line, 14, false, 32],
      ["△BCF (inside both)", C.red, 15, true],
      [`½ × ${fmt(y)} × 6 = ${fmt(tri)} cm²`, C.line, 14, false, 32],
      ["Polygon ABCDEFG", C.green, 15, true],
      [`${fmt(trap)} + ${fmt(para)} − ${fmt(tri)} = ${fmt(sum)} cm²`, book ? C.green : C.red, 14, true],
    ]);

    r.set(
      `(8+4y)+12y-3y = ${fmt(trap)} + ${fmt(para)} - ${fmt(tri)} = ${fmt(sum)}\\text{ cm}^2`,
      book,
      book
        ? "The book's answer: 8 + 13y = 99, so 13y = 91 and y = 7."
        : `At y = ${fmt(y)} the polygon is 8 + 13y = ${fmt(sum)} cm², not 99 cm². Only y = 7 gives 99 cm².`,
      { yes: "= 99 cm²", no: "≠ 99 cm²" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q23 folded rectangle */

function q23(root) {
  const svg = scene(720, 350);
  const s = slider({ label: "QR = x", min: 10, max: 50, step: 1, value: 28, fmt: (v) => `${v} cm` });
  const r = roomyReadout();
  root.append(
    question("The rectangular sheet $PQSU$ (Fig. A) is folded along the dotted line to give trapezium $PQST$ (Fig. B), with $UR \\perp QS$. Find $QR$ and $RS$.", [
      "Let $QR = x$ cm, so $RS = (100 - x)$ cm.",
      "The fold does not change $\\triangle PUT$: legs $PU = 100$ cm and $UT = 108 - 33 = 75$ cm.",
      "$PQRU$ + $URST$ + $\\triangle PUT$ make up trapezium $PQST$.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book value: x = 28", () => s.set(28)]]),
  );

  // Fig. A, small, as printed.
  const ka = 1.0;
  const qa = [78, 234];
  const A = ([x, y]) => [qa[0] + x * ka, qa[1] - y * ka];

  const k = 2.2;
  const ox = 255;
  const oy = 290;
  const M = ([x, y]) => [ox + x * k, oy - y * k];

  const draw = (x) => {
    clear(svg);
    const book = x === 28;

    const Pa = A([0, 108]);
    const Ua = A([100, 108]);
    const Qa = A([0, 0]);
    const Sa = A([100, 0]);
    const Ta = A([100, 33]);
    poly(svg, [Pa, Ua, Ta], { fill: C.blueSoft, stroke: "none" });
    poly(svg, [Pa, Ua, Sa, Qa], { fill: "none", stroke: C.line, "stroke-width": 2 });
    line(svg, Pa, Ta, { stroke: C.line, "stroke-width": 1.4, "stroke-dasharray": "4 4" });
    letter(svg, Pa[0] - 6, Pa[1] - 4, "P", "end");
    letter(svg, Ua[0] + 6, Ua[1] - 4, "U", "start");
    letter(svg, Qa[0] - 6, Qa[1] + 14, "Q", "end");
    letter(svg, Sa[0] + 6, Sa[1] + 14, "S", "start");
    len(svg, (Pa[0] + Ua[0]) / 2, Pa[1] - 8, "100 cm");
    len(svg, Qa[0] - 8, (Pa[1] + Qa[1]) / 2 + 5, "108 cm", "end");
    T(svg, (Qa[0] + Sa[0]) / 2, Qa[1] + 40, "Fig. A", { "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: C.line });

    // Fig. B, to scale.
    const P = M([0, 108]);
    const Q = M([0, 0]);
    const S = M([100, 0]);
    const Tt = M([100, 33]);
    const U = M([x, 12]);
    const R = M([x, 0]);
    const U0 = M([100, 108]);
    const pu = Math.hypot(x, 96);
    const ut = Math.hypot(100 - x, 21);
    const pqru = 60 * x;
    const urst = 2250 - 22.5 * x;
    const sum = 3750 + pqru + urst;

    line(svg, P, U0, { stroke: C.grey, "stroke-width": 1.2, "stroke-dasharray": "4 5" });
    line(svg, U0, Tt, { stroke: C.grey, "stroke-width": 1.2, "stroke-dasharray": "4 5" });
    T(svg, U0[0] - 4, U0[1] - 8, "U before the fold", { "text-anchor": "end", "font-size": 12, fill: C.grey });
    T(svg, U0[0] - 4, U0[1] + 34, "Fig. B", { "text-anchor": "end", "font-size": 15, "font-weight": 700, fill: C.line });

    poly(svg, [P, Q, R, U], { fill: C.greenSoft, stroke: "none" });
    poly(svg, [U, R, S, Tt], { fill: C.amberSoft, stroke: "none" });
    poly(svg, [P, U, Tt], { fill: C.blueSoft, stroke: "none" });
    poly(svg, [P, Q, S, Tt], { fill: "none", stroke: C.line, "stroke-width": 2.2 });
    line(svg, P, U, { stroke: C.line, "stroke-width": 2 });
    line(svg, U, Tt, { stroke: C.line, "stroke-width": 2 });
    line(svg, U, R, { stroke: C.line, "stroke-width": 1.6 });
    square(svg, Q, [1, 0], [0, -1], 9);
    square(svg, S, [-1, 0], [0, -1], 9);
    square(svg, R, [-1, 0], [0, -1], 8);
    if (book) square(svg, U, unit(U, P), unit(U, Tt), 9);

    letter(svg, P[0] - 6, P[1] + 4, "P", "end");
    letter(svg, Q[0] - 6, Q[1] + 16, "Q", "end");
    letter(svg, R[0], R[1] + 18, "R");
    letter(svg, S[0] + 6, S[1] + 16, "S", "start");
    letter(svg, Tt[0] + 7, Tt[1] - 2, "T", "start");
    letter(svg, U[0] - 6, U[1] + 12, "U", "end");
    len(svg, U[0] + 5, (U[1] + oy) / 2 + 5, "12 cm", "start");
    len(svg, S[0] + 8, (Tt[1] + oy) / 2 + 5, "33 cm", "start");
    len(svg, Q[0] - 8, (P[1] + Q[1]) / 2 + 5, "108 cm", "end");

    const dy = oy + 30;
    const dim = (x1, x2, text, color) => {
      line(svg, [x1, dy], [x2, dy], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x1, dy - 5], [x1, dy + 5], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x2, dy - 5], [x2, dy + 5], { stroke: color, "stroke-width": 1.4 });
      len(svg, (x1 + x2) / 2, dy + 18, text, "middle", color);
    };
    dim(Q[0], R[0], `${x} cm`, book ? C.green : C.red);
    dim(R[0], S[0], `${100 - x} cm`, book ? C.green : C.red);

    panel(svg, 548, 36, [
      ["△PUT (folded)", C.blue, 15, true],
      ["½ × 75 × 100 = 3750", C.line, 14, false, 27],
      ["Trapezium PQRU", C.green, 15, true],
      [`60x = ${fmt(pqru)}`, C.line, 14, false, 27],
      ["Trapezium URST", "#b36b00", 15, true],
      [`2250 − 22.5x = ${fmt(urst)}`, C.line, 14, false, 27],
      ["Sum of the three", C.ink, 15, true],
      [`${fmt(sum)} cm²`, book ? C.green : C.red, 15, true, 27],
      ["PQST", C.ink, 15, true],
      ["½(108 + 33) × 100 = 7050", C.line, 13, false, 27],
      [`PU = ${fmt(pu, 1)} cm`, book ? C.green : C.red, 13, true, 20],
      [`UT = ${fmt(ut, 1)} cm`, book ? C.green : C.red, 13, true],
    ]);

    r.set(
      `x = ${x}:\\ 3750 + 60x + (2250 - 22.5x) = ${fmt(sum)}`,
      book,
      book
        ? "The book's answer: 6000 + 37.5x = 7050, so x = 28. QR = 28 cm and RS = 100 − 28 = 72 cm. Only here is PU = 100 cm and UT = 75 cm, as the fold needs."
        : `QR = ${x} cm, RS = ${100 - x} cm: the pieces add to ${fmt(sum)} cm², not 7050 cm², and PU would be ${fmt(pu, 1)} cm instead of 100 cm.`,
      { yes: "= 7050 cm²", no: "≠ 7050 cm²" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q24 three overlapping triangles */

function q24(root) {
  const svg = scene(680, 340);
  const BOOK = 32;
  const s = slider({ label: "Each small △ (book: 32 cm²)", min: 28, max: 40, step: 1, value: BOOK, fmt: (v) => `${v} cm²` });
  const r = roomyReadout();
  root.append(
    question("$\\triangle PQR$, $\\triangle LMN$ and $\\triangle UVW$ are identical equilateral triangles of 32 cm² each. $\\triangle PMW$ is 50 cm² and $\\triangle ABC$ is 8 cm². Find the total area of the shaded regions.", [
      "Each shaded piece $x$ is in one small triangle; each white piece $y$ is in two; $\\triangle ABC$ is in all three.",
      "$\\triangle PMW$: $3x + 3y + 8 = 50$. $\\triangle PQR$: $x + 2y + 8 = 32$.",
      "Short way: $2(\\triangle PMW) - 3(32) + \\triangle ABC$ counts the shaded pieces once and everything else zero times.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book figure: 32 cm² each", () => s.set(BOOK)]]),
  );
  const side = 320;
  const Mv = [48, 306];
  const Wv = [Mv[0] + side, Mv[1]];
  const Pv = [Mv[0] + side / 2, Mv[1] - (side * Math.sqrt(3)) / 2];
  /** Point with weights p, m, w on P, M, W (p + m + w = 1). */
  const at = (p, m, w) => [p * Pv[0] + m * Mv[0] + w * Wv[0], p * Pv[1] + m * Mv[1] + w * Wv[1]];
  const mid = (list) => [list.reduce((a, q) => a + q[0], 0) / list.length, list.reduce((a, q) => a + q[1], 0) / list.length];

  const draw = (area) => {
    clear(svg);
    const book = area === BOOK;
    const t = Math.sqrt(area / 50);
    const e = 1 - t;
    const abc = 50 * (3 * t - 2) ** 2;
    const x = 100 * e * e;
    const y = (area - x - abc) / 2;
    const shaded = 2 * 50 - 3 * area + abc;

    const L = at(t, e, 0);
    const Q = at(e, t, 0);
    const U = at(t, 0, e);
    const R = at(e, 0, t);
    const V = at(0, t, e);
    const N = at(0, e, t);
    const A = at(1 - 2 * e, e, e);
    const B = at(e, 1 - 2 * e, e);
    const Cc = at(e, e, 1 - 2 * e);

    for (const piece of [[Pv, L, A, U], [Mv, Q, B, V], [Wv, R, Cc, N]]) {
      poly(svg, piece, { fill: C.pinkSoft, stroke: "none" });
    }
    poly(svg, [Pv, Mv, Wv], { fill: "none", stroke: C.line, "stroke-width": 2.2 });
    line(svg, Q, R, { "stroke-width": 1.8 });
    line(svg, L, N, { "stroke-width": 1.8 });
    line(svg, U, V, { "stroke-width": 1.8 });

    const tag = (p, s2, color, size = 18) =>
      T(svg, p[0], p[1] + size * 0.35, s2, { "text-anchor": "middle", "font-size": size, "font-weight": 700, "font-style": "italic", "font-family": "serif", fill: color });
    for (const piece of [[Pv, L, A, U], [Mv, Q, B, V], [Wv, R, Cc, N]]) tag(mid(piece), "x", C.pink);
    for (const piece of [[L, A, B, Q], [U, A, Cc, R], [V, B, Cc, N]]) tag(mid(piece), "y", C.green);
    T(svg, mid([A, B, Cc])[0], mid([A, B, Cc])[1] + 9, fmt(abc, 1), { "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: C.blue });

    letter(svg, Pv[0], Pv[1] - 9, "P");
    letter(svg, Mv[0] - 9, Mv[1] + 6, "M", "end");
    letter(svg, Wv[0] + 9, Wv[1] + 6, "W", "start");
    letter(svg, L[0] - 11, L[1] + 2, "L", "end");
    letter(svg, Q[0] - 11, Q[1] + 2, "Q", "end");
    letter(svg, U[0] + 11, U[1] + 2, "U", "start");
    letter(svg, R[0] + 11, R[1] + 2, "R", "start");
    letter(svg, V[0], V[1] + 20, "V");
    letter(svg, N[0], N[1] + 20, "N");
    letter(svg, A[0], A[1] + 22, "A");
    letter(svg, B[0] + 16, B[1] - 4, "B");
    letter(svg, Cc[0] - 16, Cc[1] - 4, "C");

    panel(svg, 410, 40, [
      ["△PMW = 50 cm²", C.ink, 15, true],
      [`each small △ = ${area} cm²`, C.ink, 15, true],
      [`△ABC = ${fmt(abc, 1)} cm²`, C.blue, 15, true, 34],
      ["Short way", C.green, 15, true],
      [`2(50) − 3(${area}) + ${fmt(abc, 1)}`, C.line, 14],
      [`= ${fmt(shaded, 1)} cm²`, C.green, 16, true, 34],
      ["Teacher's letters", C.ink, 15, true],
      [`3x + 3y + ${fmt(abc, 1)} = 50`, C.line, 14],
      [`x + 2y + ${fmt(abc, 1)} = ${area}`, C.line, 14],
      [`x = ${fmt(x, 1)}, y = ${fmt(y, 1)}`, C.line, 14],
      [`shaded = 3x = ${fmt(3 * x, 1)} cm²`, C.pink, 14, true],
    ]);

    r.set(
      `\\text{Shaded} = 2(50) - 3(${area}) + ${fmt(abc, 1)} = ${fmt(shaded, 1)}\\text{ cm}^2`,
      book ? true : null,
      book
        ? "The book's figure: 3x + 3y + 8 = 50 and x + 2y + 8 = 32 give 3x = 12, so the shaded area is 12 cm²."
        : `With ${area} cm² triangles △ABC becomes ${fmt(abc, 1)} cm², and the same short way gives ${fmt(shaded, 1)} cm². Press the book button for 12 cm².`,
      { yes: "book's answer" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q11 common height */

function q11(root) {
  const svg = scene(640, 280);
  const s = slider({ label: "Common height h", min: 2, max: 8, step: 0.5, value: 5, fmt: (v) => `${fmt(v)} cm` });
  const r = roomyReadout();
  root.append(
    question("BCD is a straight line. CD = x cm, BC = 3x cm and the area of triangle ACD is 5 cm². Find the areas of triangles ABC and ABD.", [
      "The three triangles share the height from A to BD.",
      "Half of x times h is 5, so xh = 10. Triangle ABC is half of 3x times h, which is 15 cm² either way.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Example height: 5 cm", () => s.set(5)]]),
  );
  const draw = (h) => {
    clear(svg);
    const x = 10 / h;
    const k = Math.min(14, 300 / (4 * x));
    const ox = 70;
    const oy = 36;
    const B = [ox, oy + h * k];
    const Cc = [ox + x * k, oy + h * k];
    const D = [ox + 4 * x * k, oy + h * k];
    const A = [ox + 2 * x * k, oy];
    poly(svg, [A, B, Cc], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
    poly(svg, [A, Cc, D], { fill: C.greenSoft, stroke: C.line, "stroke-width": 2 });
    line(svg, A, [A[0], B[1]], { stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "5 4" });
    letter(svg, A[0], A[1] - 8, "A");
    letter(svg, B[0] - 12, B[1] + 16, "B", "end");
    letter(svg, Cc[0], Cc[1] + 18, "C");
    letter(svg, D[0] + 12, D[1] + 16, "D", "start");
    len(svg, (B[0] + Cc[0]) / 2, B[1] + 34, "3x", "middle", C.blue);
    len(svg, (Cc[0] + D[0]) / 2, D[1] + 34, "x", "middle", C.green);
    len(svg, A[0] + 14, (A[1] + B[1]) / 2, `${fmt(h)} cm`, "start", C.red);
    panel(svg, 400, 48, [
      ["xh = 10", C.ink, 16, true],
      [`x = ${fmt(x)} cm`, C.green, 15],
      [`BC = 3x = ${fmt(3 * x)} cm`, C.blue, 15, false, 32],
      ["Triangle ABC", C.blue, 15, true],
      ["½ × 3 × 10 = 15 cm²", C.blue, 14, false, 30],
      ["Triangle ABD", C.ink, 15, true],
      ["5 + 15 = 20 cm²", C.green, 16, true],
    ]);
    r.set(
      `\\tfrac12\\times 3x\\times ${fmt(h)} = \\tfrac12\\times 3\\times 10 = 15\\text{ cm}^2`,
      true,
      `At h = ${fmt(h)} cm the areas do not change: triangle ABC is 15 cm² and triangle ABD is 20 cm².`,
      { yes: "areas stay 15 and 20" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q14 courtyard and garage */

function q14(root) {
  const svg = scene(680, 260);
  const s = slider({ label: "Cement price per m² (book: $320)", min: 280, max: 360, step: 10, value: 320, fmt: (v) => `$${v}` });
  const r = roomyReadout();
  root.append(
    question("Brian's courtyard and garage. Cement is \\$320 per m² and he has \\$28 000. Does he have enough?", [
      "Courtyard: the lower rectangle is 10 m by 3 m, and the part above it is a trapezium of height 8 − 3 = 5 m with parallel sides 4 m and 10 − 4 = 6 m.",
      "Garage: the main piece is 6 m by 4 m, and the lower step is a trapezium of height 2 m with parallel sides 3 m and 2 m.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book price: $320", () => s.set(320)]]),
  );
  const draw = (price) => {
    clear(svg);
    const book = price === 320;
    const court = 55;
    const garage = 29;
    const total = court + garage;
    const cost = price * total;
    const enough = cost < 28000;
    poly(svg, [[40, 40], [120, 40], [180, 110], [220, 110], [220, 160], [40, 160]], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
    T(svg, 110, 130, "courtyard 55 m²", { "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: C.blue });
    poly(svg, [[280, 70], [420, 40], [460, 150], [360, 170], [340, 150], [300, 170]], { fill: C.amberSoft, stroke: C.line, "stroke-width": 2 });
    T(svg, 370, 120, "garage 29 m²", { "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: "#b36b00" });
    panel(svg, 40, 200, [
      [`55 + 29 = ${total} m²`, C.ink, 16, true],
      [`$${price} × ${total} = $${cost.toLocaleString("en-US")}`, enough ? C.green : C.red, 16, true],
      [enough ? "less than $28 000: enough" : "not less than $28 000", enough ? C.green : C.red, 15, true],
    ]);
    r.set(
      `\\$ ${price}\\times 84 = \\$ ${cost}`,
      enough,
      book
        ? "The book's price: $26 880 is less than $28 000, so he has enough."
        : `At $${price} per m² the bill is $${cost.toLocaleString("en-US")}.`,
      { yes: "enough", no: "not enough" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q17 square plus rectangle, minus two triangles */

function q17(root) {
  const svg = scene(680, 280);
  const r = roomyReadout();
  root.append(
    question("AHD, BCD and CHGF are straight lines. Find the area of the shaded region.", [
      "Square ABCG is 9 cm by 9 cm. Rectangle CDEF is 14 cm by 20 cm.",
      "Take away triangle ABD and triangle DEF. Both are drawn on the straight lines in the figure.",
    ]),
    svg, r.el,
  );
  clear(svg);
  poly(svg, [[40, 40], [160, 40], [160, 160], [40, 160]], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
  poly(svg, [[160, 40], [360, 40], [360, 200], [160, 200]], { fill: C.amberSoft, stroke: C.line, "stroke-width": 2 });
  poly(svg, [[40, 40], [360, 200], [40, 160]], { fill: C.redSoft, stroke: C.red, "stroke-width": 1.5, opacity: 0.85 });
  T(svg, 90, 110, "81", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: C.blue });
  T(svg, 260, 80, "280", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#b36b00" });
  panel(svg, 400, 48, [
    ["Square ABCG = 81 cm²", C.blue, 15, true],
    ["Rectangle CDEF = 280 cm²", "#b36b00", 15, true, 30],
    ["Triangle ABD = 103.5 cm²", C.red, 15],
    ["Triangle DEF = 140 cm²", C.red, 15, false, 30],
    ["Shaded", C.green, 16, true],
    ["81 + 280 − 103.5 − 140", C.line, 14],
    ["= 117.5 cm²", C.green, 18, true],
  ]);
  r.set(
    "81 + 280 - 103.5 - 140 = 117.5\\text{ cm}^2",
    true,
    "The book's figure: the shaded area is 117.5 cm².",
    { yes: "book's answer" },
  );
}

/* ---------------------------------------------------------------- Q18 length of AC and polygon ADFGH */

function q18(root) {
  const svg = scene(680, 280);
  const r = roomyReadout();
  root.append(
    question("ABC and CDE are straight lines. (a) Find AC. (b) Find the area of polygon ADFGH.", [
      "AB = HG = 6 m, and BC = FE = DE = half of 16 m = 8 m, so AC = 14 m.",
      "Square 36 m² plus rectangle 128 m², then take away the two triangles 56 m² and 32 m².",
    ]),
    svg, r.el,
  );
  clear(svg);
  poly(svg, [[60, 30], [180, 30], [180, 150], [60, 150]], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
  poly(svg, [[180, 70], [400, 70], [400, 230], [180, 230]], { fill: C.amberSoft, stroke: C.line, "stroke-width": 2 });
  line(svg, [60, 30], [400, 230], { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "6 4" });
  letter(svg, 52, 28, "A", "end");
  letter(svg, 52, 158, "B", "end");
  letter(svg, 172, 238, "C");
  letter(svg, 408, 238, "E", "start");
  letter(svg, 408, 68, "F", "start");
  letter(svg, 172, 22, "H");
  len(svg, 36, 95, "6 m", "end");
  len(svg, 120, 20, "AC = 14 m", "middle", C.red);
  panel(svg, 430, 40, [
    ["(a) AC = 6 + 8 = 14 m", C.red, 15, true, 36],
    ["Square = 36 m²", C.blue, 15],
    ["Rectangle = 128 m²", "#b36b00", 15],
    ["Triangles = 56 + 32", C.red, 15, false, 30],
    ["(b) Polygon", C.green, 16, true],
    ["36 + 128 − 56 − 32 = 76 m²", C.green, 15, true],
  ]);
  r.set(
    "AC = 14\\text{ m},\\quad \\text{polygon} = 76\\text{ m}^2",
    true,
    "The book's figure: AC is 14 m and polygon ADFGH is 76 m².",
    { yes: "book's answer" },
  );
}

const REGISTRY = { q2, q4, q6, q11, q14, q17, q18, q19, q23, q24 };

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root) {
  REGISTRY[id]?.(root);
}
