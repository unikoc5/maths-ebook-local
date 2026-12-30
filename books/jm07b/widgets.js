/**
 * Interactive 3D & simulation tools for JM07 (B) Areas and Volumes I (Volumes).
 * Covers all 12 diamond-marked questions: Q1, Q3(b)(e), Q5, Q6, Q7, Q10, Q12, Q13, Q14, Q15, Q16, Q17.
 * Built on solid.js (rotatable 3D prisms & tanks) and story.js (step-by-step animated explanations).
 */

import { C, S, T, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";
import {
  story, tabbed, tools, frame, poly, seg, label, tag, rightMark, dim, mid, area as polyArea,
} from "../../engine/widgets/story.js";
import { camera, drawFaces, drawHollowSquarePrism, prism, box as box3, wire, orbit, label3, line3 } from "../../engine/widgets/solid.js";

function roomyReadout() {
  // Leave the readout to the geometry itself. Only the manipulation cue
  // belongs below it, never a second worked solution or an answer badge.
  const el = document.createElement("p");
  el.className = "g-cap";
  return {el, set(_value, _check, caption) {
    el.textContent = caption && /drag|pull|tap|turn|slide|rotate|click|move|toggle|lift|tilt|swap/i.test(caption)
      && !/[=✓]|book.s answer/i.test(caption) ? caption : "";
    el.hidden = !el.textContent;
  }};
}

const regPoly = (n, R, rot = 0) =>
  Array.from({ length: n }, (_, i) => [R * Math.cos(rot + (i * 2 * Math.PI) / n), R * Math.sin(rot + (i * 2 * Math.PI) / n)]);

/** Extrude a 2D front profile along depth y (from y0 to y0 + depth). */
function horizPrism(profile, depth, opts = {}) {
  const y0 = opts.y0 || 0;
  const fill = opts.fill || "#9fd3f5";
  const front = opts.front || fill;
  const side = opts.side || fill;
  const common = { op: opts.op, sw: opts.sw ?? 1.4, stroke: opts.stroke || C.line, flat: opts.flat };
  const faces = [
    { ...common, pts: profile.map(([x, z]) => [x, y0, z]), fill: front },
    { ...common, pts: [...profile].reverse().map(([x, z]) => [x, y0 + depth, z]), fill: opts.back || front },
  ];
  for (let i = 0; i < profile.length; i++) {
    const [x1, z1] = profile[i];
    const [x2, z2] = profile[(i + 1) % profile.length];
    faces.push({ ...common, pts: [[x1, y0, z1], [x2, y0, z2], [x2, y0 + depth, z2], [x1, y0 + depth, z1]], fill: side });
  }
  return faces;
}

/** Clip a 2D polygon against half-plane y <= yMax (Sutherland-Hodgman). */
function clipBelow(pts, yMax) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const A = pts[i], B = pts[(i + 1) % pts.length];
    const inA = A[1] <= yMax, inB = B[1] <= yMax;
    if (inA) out.push(A);
    if (inA !== inB) {
      const t = (yMax - A[1]) / (B[1] - A[1]);
      out.push([A[0] + (B[0] - A[0]) * t, yMax]);
    }
  }
  return out;
}

/** Find exact horizontal water level y such that clipped area of `pts` equals `targetArea`. */
function waterLevelForArea(pts, targetArea) {
  let lo = Math.min(...pts.map((p) => p[1]));
  let hi = Math.max(...pts.map((p) => p[1]));
  for (let i = 0; i < 36; i++) {
    const m = (lo + hi) / 2;
    if (polyArea(clipBelow(pts, m)) < targetArea) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/* ================================================================ Q1 (a)-(b) Layer Stacking */

function q1(root) {
  return tabbed(root, ["(a) Hexagonal prism", "(b) Tree prism"], [
    (host) => {
      const svg = scene(660, 290);
      const cam = camera({ yaw: -28, pitch: 24, scale: 11, cx: 215, cy: 205 });
      const hex = regPoly(6, 5.2, Math.PI / 6);
      const r = roomyReadout();
      let h = 12;

      const draw = () => {
        clear(svg);
        const faces = [];
        // Draw visible 1-cm stacked slices so students SEE Volume = Base × Height!
        const layers = Math.floor(h);
        for (let i = 0; i < layers; i++) {
          const isTop = i === layers - 1;
          faces.push(...prism(hex, 1, {
            z0: i,
            fill: i % 2 === 0 ? "#b8d6fa" : "#9dc5f8",
            top: isTop ? "#5b9bf2" : "#b8d6fa",
            sw: 1.0,
            stroke: "#2d5a9e",
          }));
        }
        drawFaces(svg, cam, faces);
        wire(svg, cam, prism(hex, h), { color: C.line, sw: 1.8, hidden: false });
        label3(svg, cam, [0, 0, h + 0.3], "Base = 30 cm²", { color: C.ink, size: 14 });
        label3(svg, cam, [-6.5, 0, h / 2], `${h} cm`, { color: h === 12 ? C.ink : C.red, size: 15 });

        // Right summary panel
        S("rect", { x: 390, y: 36, width: 246, height: 210, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [513, 66], "Stacking 1-cm Slices", C.ink, 16);
        label(svg, [513, 100], "1 slice = 30 cm² × 1 cm = 30 cm³", C.line, 13.5);
        label(svg, [513, 134], `Stack ${h} slices high:`, C.blue, 14);
        tag(svg, [513, 174], `30 × ${h} = ${30 * h} cm³`, h === 12 ? "#7035bb" : C.ink, 17);
        label(svg, [513, 218], "(Drag the prism to rotate 3D)", C.grey, 12);

        r.set(
          `\\text{Volume} = 30 \\times ${h} = ${30 * h}\\text{ cm}^3`,
          h === 12 ? true : null,
          h === 12 ? "Book's hexagonal prism: 12 layers of 30 cm³ = 360 cm³." : `At height ${h} cm, there are ${h} identical layers of 30 cm³.`,
          { yes: "book's answer" },
        );
      };
      orbit(svg, cam, draw);
      const s = slider({ label: "Prism height (number of 1-cm layers)", min: 1, max: 16, step: 1, value: 12, fmt: (v) => `${v} cm` });
      s.on((v) => { h = v; draw(); });
      host.append(
        question("Q1 (a). A right hexagonal prism with base area $30\\text{ cm}^2$. Stack layers to see why Volume = Base Area × Height."),
        svg, s.el, buttonRow([["Book value: 12 cm", () => s.set(12)]]), r.el,
      );
      draw();
      return () => s.stop();
    },

    (host) => {
      const svg = scene(660, 290);
      const cam = camera({ yaw: -32, pitch: 22, scale: 11, cx: 215, cy: 195 });
      // Fir-tree cross section (symmetric about x=0, height ~11)
      const tree = [
        [-1.3, 0], [1.3, 0], [1.3, 2.2], [5.2, 2.2], [2.6, 5.2], [4.5, 5.2],
        [2.0, 8.0], [3.6, 8.0], [0, 11.2], [-3.6, 8.0], [-2.0, 8.0],
        [-4.5, 5.2], [-2.6, 5.2], [-5.2, 2.2], [-1.3, 2.2],
      ];
      const r = roomyReadout();
      let L = 10;

      const draw = () => {
        clear(svg);
        const faces = [];
        for (let i = 0; i < L; i++) {
          faces.push(...horizPrism(tree, 1, {
            y0: i - L / 2,
            fill: i % 2 === 0 ? "#ddd0fa" : "#c9b0ee",
            front: i === 0 ? "#8350c1" : "#ddd0fa",
            sw: 0.9,
            stroke: "#7035bb",
          }));
        }
        drawFaces(svg, cam, faces);
        label3(svg, cam, [0, -L / 2, 5.2], "50 cm²", { color: "#422264", size: 14 });
        label3(svg, cam, [3.2, 0, 11.4], `${L} cm`, { color: L === 10 ? C.ink : C.red, size: 15 });

        S("rect", { x: 390, y: 36, width: 246, height: 210, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [513, 66], "Lying-Down Right Prism", C.ink, 16);
        label(svg, [513, 100], "Even if a prism lies sideways,", C.line, 13.5);
        label(svg, [513, 122], "the uniform face is the BASE!", "#7035bb", 13.5);
        tag(svg, [513, 168], `50 × ${L} = ${50 * L} cm³`, L === 10 ? "#7035bb" : C.ink, 17);
        label(svg, [513, 218], "(Drag the tree prism to rotate 3D)", C.grey, 12);

        r.set(
          `\\text{Volume} = 50 \\times ${L} = ${50 * L}\\text{ cm}^3`,
          L === 10 ? true : null,
          L === 10 ? "Book's tree prism: cross-section 50 cm² × length 10 cm = 500 cm³." : `Length ${L} cm gives ${50 * L} cm³.`,
          { yes: "book's answer" },
        );
      };
      orbit(svg, cam, draw);
      const s = slider({ label: "Length (height) of tree prism", min: 1, max: 14, step: 1, value: 10, fmt: (v) => `${v} cm` });
      s.on((v) => { L = v; draw(); });
      host.append(
        question("Q1 (b). A right prism lying on its side! The tree-shaped uniform cross-section ($50\\text{ cm}^2$) is the base."),
        svg, s.el, buttonRow([["Book value: 10 cm", () => s.set(10)]]), r.el,
      );
      draw();
      return () => s.stop();
    },
  ]);
}

/* ================================================================ Q3 (b) & (e) Composite Bases */

function q3(root, part) {
  return tabbed(root, ["(b) Two-triangle base", "(e) Hollow square prism"], [
    // (b) Interactive 3D prism + Cross-section splitter + Length slider
    (host) => {
      const svg = scene(660, 300);
      const cam = camera({ yaw: -32, pitch: 22, scale: 8.2, cx: 180, cy: 205 });
      const r = roomyReadout();
      const hyp = Math.hypot(14, 18);
      const nx = 18 / hyp, nz = 14 / hyp;
      const tip = [7 + nx * 6, 9 + nz * 6];
      const basePts = [[0, 0], [14, 0], tip, [0, 18]];
      const tri1 = [[0, 0], [14, 0], [0, 18]];
      const tri2 = [[14, 0], tip, [0, 18]];
      let L = 16;
      let sep = 0.65;

      const draw = () => {
        clear(svg);
        const vol = 192 * L;
        drawFaces(svg, cam, [
          ...horizPrism(basePts, L, { y0: 0, fill: "#d5e4f7", side: "#c4d8f2", front: "#b0cef5", op: 0.9 }),
          { pts: tri1.map(([x, z]) => [x, -0.2, z]), fill: C.blueSoft, flat: true, op: 0.85, stroke: C.blue, sw: 1.8 },
          { pts: tri2.map(([x, z]) => [x, -0.2, z]), fill: C.amberSoft, flat: true, op: 0.85, stroke: "#b36b00", sw: 1.8 },
        ]);
        label3(svg, cam, [-2.4, 0, 9], "18 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [7, 0, -2.0], "14 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [14, L / 2, -1.8], `${L} cm`, { color: L === 16 ? "#7035bb" : C.red, size: 13.5 });

        // Interactive 2D Cross-Section on right (slides the two triangles apart!)
        const M = frame(7.4, 430, 232);
        const sh1 = ([x, y]) => M([x - sep * 1.4, y - sep * 0.8]);
        const sh2 = ([x, y]) => M([x + sep * 1.8, y + sep * 1.2]);
        poly(svg, tri1.map(sh1), { fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 });
        poly(svg, tri2.map(sh2), { fill: C.amberSoft, stroke: "#b36b00", "stroke-width": 2 });
        rightMark(svg, sh1([0, 0]), sh1([14, 0]), sh1([0, 18]), 7);
        seg(svg, sh2([7, 9]), sh2(tip), { stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "4 3" });
        label(svg, [525, 34], "Front Cross-Section (192 cm²)", C.ink, 14.5);
        label(svg, sh1([-2.2, 9]), "18", C.blue, 12.5);
        label(svg, sh1([7, -2.2]), "14", C.blue, 12.5);
        label(svg, sh2([tip[0] + 2.6, tip[1] + 1.4]), "h=6, base=22", "#b36b00", 12);
        tag(svg, sh1([4.6, 5.2]), "126", C.blue, 13);
        tag(svg, sh2([9.6, 10.6]), "66", "#b36b00", 13);
        tag(svg, [525, 272], `V = 192 × ${L} = ${vol} cm³`, L === 16 ? "#7035bb" : C.ink, 14.5);

        r.set(
          `\\left(\\tfrac{1}{2}\\times 14\\times 18 + \\tfrac{1}{2}\\times 6\\times 22\\right)\\times ${L} = 192\\times ${L} = ${vol}\\text{ cm}^3`,
          L === 16 ? true : null,
          "Pull the two triangles apart on the cross-section (126 + 66 = 192 cm²), rotate the 3D prism, or vary its length!",
          { yes: "book: 3072 cm³" },
        );
      };
      orbit(svg, cam, draw);
      const sSep = slider({ label: "Split cross-section into 2 triangles", min: 0, max: 1, step: 0.05, value: 0.65, play: false, fmt: (v) => `${Math.round(v * 100)}%` });
      const sLen = slider({ label: "Prism length (book: 16 cm)", min: 8, max: 24, step: 1, value: 16, fmt: (v) => `${v} cm` });
      sSep.on((v) => { sep = v; draw(); });
      sLen.on((v) => { L = v; draw(); });
      host.append(
        question("Q3 (b). Split the front cross-section into two triangles ($126 + 66 = 192\\text{ cm}^2$), then multiply by length $16$ cm!"),
        svg, sSep.el, sLen.el,
        buttonRow([["Book values (16 cm)", () => { sSep.set(0.65); sLen.set(16); }]]),
        r.el,
      );
      draw();
      return () => { sSep.stop(); sLen.stop(); };
    },

    // (e) Interactive 3D Hollow Square Prism: lift out the 7×7 core + vary height!
    (host) => {
      const svg = scene(660, 300);
      const cam = camera({ yaw: -32, pitch: 26, scale: 10.2, cx: 215, cy: 238 });
      const r = roomyReadout();
      let lift = 1;
      let H = 6;

      const draw = () => {
        clear(svg);
        const zLift = lift * (H * 0.75 + 1.6);
        drawHollowSquarePrism(svg, cam, 10, 7, H, {
          outer: "#d8c8fa",
          inner: "#bfa1eb",
          top: "#a37dd9",
          stroke: C.line,
          core: { z0: zLift, h: H, fill: "#f7b4ad", top: "#ee867b", stroke: C.red, op: lift > 0.05 ? 0.92 : 0.45 },
        });
        label3(svg, cam, [0, -6.2, 0], "10 m", { color: C.ink, size: 13.5 });
        label3(svg, cam, [6.2, 0, H / 2], `${H} m`, { color: H === 6 ? "#7035bb" : C.red, size: 13.5 });
        label3(svg, cam, [0, 0, zLift + H + 0.8], "7 m × 7 m core", { color: C.red, size: 13 });

        S("rect", { x: 420, y: 34, width: 222, height: 222, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [531, 62], "Hollow Base (Filling)", C.ink, 15);
        label(svg, [531, 94], "Outer: 10 × 10 = 100 m²", "#7035bb", 13.5);
        label(svg, [531, 120], "− Hole: 7 × 7 = −49 m²", C.red, 13.5);
        tag(svg, [531, 158], "Base = 51 m²", C.ink, 14.5);
        tag(svg, [531, 206], `V = 51 × ${H} = ${51 * H} m³`, H === 6 ? "#7035bb" : C.ink, 15);
        label(svg, [531, 240], "(Drag 3D solid to rotate)", C.grey, 11.5);

        r.set(
          `(10\\times 10 - 7\\times 7)\\times ${H} = 51\\times ${H} = ${51 * H}\\text{ m}^3`,
          H === 6 ? true : null,
          "Lift the inner 7 × 7 m red core straight out of the 10 × 10 m block, and drag to rotate in 3D!",
          { yes: "book: 306 m³" },
        );
      };
      orbit(svg, cam, draw);
      const sLift = slider({ label: "Lift out inner 7×7 core", min: 0, max: 1, step: 0.05, value: 1, fmt: (v) => `${Math.round(v * 100)}%` });
      const sH = slider({ label: "Prism height (book: 6 m)", min: 2, max: 9, step: 1, value: 6, play: false, fmt: (v) => `${v} m` });
      sLift.on((v) => { lift = v; draw(); });
      sH.on((v) => { H = v; draw(); });
      host.append(
        question("Q3 (e). Lift out the $7\\text{ m}\\times 7\\text{ m}$ inner core from the $10\\text{ m}\\times 10\\text{ m}$ prism!"),
        svg, sLift.el, sH.el,
        buttonRow([["Drop Core In", () => sLift.set(0)], ["Lift Out (Book: h = 6 m)", () => { sLift.set(1); sH.set(6); }]]),
        r.el,
      );
      draw();
      return () => { sLift.stop(); sH.stop(); };
    },
  ], part === "e" ? 1 : 0);
}

/* ================================================================ Q5 Rectangular Tank Pouring */

function q5(root) {
  const svg = scene(660, 300);
  const cam = camera({ yaw: -30, pitch: 22, scale: 15, cx: 215, cy: 220 });
  const r = roomyReadout();
  let extra = 240; // m³ added on top of 360 m³
  const L = 10, W = 8, Htank = 9;

  const draw = () => {
    clear(svg);
    const h1 = 360 / (L * W); // 4.5 m
    const h2 = extra / (L * W);
    const water1 = box3(-L / 2, -W / 2, 0, L, W, h1, { fill: "#5aa0f0", top: "#7eb8f7", op: 0.78, stroke: "#2865b0" });
    const water2 = h2 > 0.01
      ? box3(-L / 2, -W / 2, h1, L, W, h2, { fill: "#7ee0dc", top: "#a9f2ef", op: 0.82, stroke: "#188a85" })
      : [];
    const tank = box3(-L / 2, -W / 2, 0, L, W, Htank, { fill: "#eef4fb", op: 0.12, stroke: C.line, sw: 1.5 });
    drawFaces(svg, cam, [...water1, ...water2]);
    wire(svg, cam, tank, { color: C.line, sw: 1.8 });

    label3(svg, cam, [0, -W / 2 - 1.1, 0], "10 m", { color: C.ink, size: 14 });
    label3(svg, cam, [L / 2 + 1.2, 0, 0], "8 m", { color: C.ink, size: 14 });
    label3(svg, cam, [-L / 2 - 1.5, -W / 2, h1 / 2], "h₁ = 4.5 m", { color: C.blue, size: 13 });
    if (h2 > 0.25) label3(svg, cam, [-L / 2 - 1.5, -W / 2, h1 + h2 / 2], `+${fmt(h2)} m`, { color: "#7035bb", size: 14 });

    // Side gauge
    S("rect", { x: 400, y: 28, width: 242, height: 242, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [521, 56], "Base Area = 10 × 8 = 80 m²", C.ink, 14.5);
    label(svg, [521, 92], "(a) Original water: 360 m³", C.blue, 14);
    tag(svg, [521, 124], "h₁ = 360 ÷ 80 = 4.5 m", C.blue, 14.5);
    label(svg, [521, 164], `(b) Added water: +${extra} m³`, "#7035bb", 14);
    tag(svg, [521, 196], `Rise h₂ = ${extra} ÷ 80 = ${fmt(h2)} m`, extra === 240 ? "#7035bb" : C.ink, 14.5);
    label(svg, [521, 240], `Total depth = ${fmt(h1 + h2)} m`, C.grey, 13);

    r.set(
      `(a)\\ h_1 = \\tfrac{360}{80} = 4.5\\text{ m},\\qquad (b)\\ h_2 = \\tfrac{${extra}}{80} = ${fmt(h2)}\\text{ m}`,
      extra === 240 ? true : null,
      extra === 240
        ? "Book's values: original depth 4.5 m, pouring +240 m³ raises the water by 3 m (drag tank to rotate 3D!)."
        : `Pouring +${extra} m³ adds a ${fmt(h2)} m layer on top of the 4.5 m water.`,
      { yes: "book's answer" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Extra water poured into tank (book: 240 m³)", min: 0, max: 320, step: 40, value: 240, fmt: (v) => `+${v} m³` });
  s.on((v) => { extra = v; draw(); });
  root.append(
    question("Q5. A $10\\text{ m} \\times 8\\text{ m}$ tank holds $360\\text{ m}^3$ of water. Pour extra water to see the added cyan layer!"),
    svg, s.el,
    buttonRow([["Part (a): 0 added", () => s.set(0)], ["Part (b) book: +240 m³", () => s.set(240)]]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q6 Submerging 6 Bricks */

function q6(root) {
  const svg = scene(660, 305);
  const cam = camera({ yaw: -28, pitch: 22, scale: 3.1, cx: 215, cy: 225 });
  const r = roomyReadout();
  let n = 6; // 0 to 6 bricks
  const L = 80, W = 30, Htank = 36, h0 = 15;

  const draw = () => {
    clear(svg);
    const rise = (n * 1000) / (L * W);
    // Bricks on the floor (2 rows of 3, each 20×10×5, spaced neatly)
    const bricks = [];
    for (let i = 0; i < n; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      bricks.push(...box3(-34 + col * 24, -12 + row * 14, 0, 20, 10, 5, {
        fill: "#d47c45", top: "#e69a67", stroke: "#6b3716", sw: 1.3,
      }));
    }
    const baseWater = box3(-L / 2, -W / 2, 0, L, W, h0, { fill: "#69aef5", top: "#8bc2fa", op: 0.48, stroke: "#2865b0", sw: 1.0 });
    const riseWater = rise > 0.05
      ? box3(-L / 2, -W / 2, h0, L, W, rise * 3.2, { fill: "#f7c268", top: "#fad596", op: 0.72, stroke: "#b36b00", sw: 1.2 })
      : []; // visually exaggerated 3.2× for classroom visibility, labeled with true cm!
    const tank = box3(-L / 2, -W / 2, 0, L, W, Htank, { fill: "#eef4fb", op: 0.08 });

    drawFaces(svg, cam, [...bricks, ...baseWater, ...riseWater]);
    wire(svg, cam, tank, { color: C.line, sw: 1.8 });
    // Original waterline dashed on front face
    line3(svg, cam, [-L / 2, -W / 2, h0], [L / 2, -W / 2, h0], { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "5 4" });
    label3(svg, cam, [0, -W / 2 - 5, 0], "80 cm", { color: C.ink, size: 14 });
    label3(svg, cam, [L / 2 + 7, 0, 0], "30 cm", { color: C.ink, size: 14 });
    if (n > 0) label3(svg, cam, [-L / 2 - 11, -W / 2, h0 + rise * 1.6], `+${fmt(rise)} cm`, { color: C.red, size: 14 });

    S("rect", { x: 400, y: 26, width: 242, height: 248, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [521, 52], "(a) 1 Brick = 20 × 10 × 5", "#8a4212", 14);
    tag(svg, [521, 82], "= 1000 cm³", "#8a4212", 15);
    label(svg, [521, 120], `(b) ${n} brick${n === 1 ? "" : "s"} submerged:`, C.ink, 14);
    label(svg, [521, 145], `Displaced = ${n * 1000} cm³`, "#b36b00", 14);
    label(svg, [521, 170], "Tank base = 80 × 30 = 2400 cm²", C.line, 13);
    tag(svg, [521, 208], `Rise = ${fmt(rise)} cm`, n === 6 ? "#7035bb" : C.ink, 16);
    label(svg, [521, 250], "(Amber layer = displaced volume)", C.grey, 12);

    r.set(
      `80\\times 30\\times x = ${n}\\times 1000 \\implies x = ${fmt(rise)}\\text{ cm}`,
      n === 6 ? true : null,
      n === 6 ? "Book's answer: 6 bricks displace 6000 cm³, raising the water by 6000 ÷ 2400 = 2.5 cm!" : `${n} submerged bricks push up an amber slab of volume ${n * 1000} cm³.`,
      { yes: "book's answer" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Number of bricks dropped into tank (book: 6)", min: 0, max: 6, step: 1, value: 6, fmt: (v) => `${v} bricks` });
  s.on((v) => { n = v; draw(); });
  root.append(
    question("Q6. Drop bricks ($20\\times 10\\times 5 = 1000\\text{ cm}^3$ each) into the $80\\times 30$ cm tank. The amber top slab equals the total brick volume!"),
    svg, s.el,
    buttonRow([["Empty (0 bricks)", () => s.set(0)], ["Book: 6 bricks", () => s.set(6)]]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q7 2/3 Full Tank */

function q7(root) {
  const svg = scene(660, 295);
  const cam = camera({ yaw: -28, pitch: 22, scale: 20, cx: 205, cy: 210 });
  const r = roomyReadout();
  const L = 8, W = 5, H = 6;
  let vol = 160; // 0 to 240 cm³ (book: 160 = 2/3 full!)
  let showDiv = true;

  const draw = () => {
    clear(svg);
    const hWater = vol / (L * W);
    const frac = vol / 240;
    const faces = [];
    if (hWater > 0.05) {
      const h1 = Math.min(hWater, 4);
      faces.push(...box3(-L / 2, -W / 2, 0, L, W, h1, { fill: "#6baef7", top: "#95c7fa", op: 0.78, stroke: "#2662ad" }));
      if (hWater > 4.02) faces.push(...box3(-L / 2, -W / 2, 4, L, W, hWater - 4, { fill: "#bfa8f0", top: "#ded2fc", op: 0.75, stroke: "#7035bb" }));
    }
    drawFaces(svg, cam, faces);
    wire(svg, cam, box3(-L / 2, -W / 2, 0, L, W, H), { color: C.line, sw: 1.8 });

    if (showDiv) {
      for (const z of [2, 4]) {
        line3(svg, cam, [-L / 2, -W / 2, z], [L / 2, -W / 2, z], { stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
        line3(svg, cam, [L / 2, -W / 2, z], [L / 2, W / 2, z], { stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
      }
    }
    label3(svg, cam, [0, -W / 2 - 0.9, 0], "8 cm", { color: C.ink, size: 14 });
    label3(svg, cam, [L / 2 + 1.0, 0, 0], "5 cm", { color: C.ink, size: 14 });
    label3(svg, cam, [-L / 2 - 1.3, -W / 2, 3], "h = 6 cm", { color: "#7035bb", size: 14.5 });

    // 3-bar fraction meter on right
    const bx = 425, bw = 185, bh = 52;
    for (let i = 0; i < 3; i++) {
      const y = 208 - i * (bh + 6);
      const fillRatio = Math.max(0, Math.min(1, (vol - i * 80) / 80));
      S("rect", { x: bx, y, width: bw, height: bh, rx: 8, fill: "#f4f1ea", stroke: "#ccc", "stroke-width": 1.6 }, svg);
      if (fillRatio > 0) {
        S("rect", { x: bx, y: y + bh * (1 - fillRatio), width: bw, height: bh * fillRatio, rx: 8, fill: i < 2 ? C.blueSoft : "#eee7ff", stroke: i < 2 ? C.blue : "#7035bb", "stroke-width": 1.8 }, svg);
      }
      label(svg, [bx + bw / 2, y + bh / 2], "⅓  =  80 cm³  (2 cm)", fillRatio > 0.5 ? (i < 2 ? C.blue : "#7035bb") : C.grey, 13.5);
    }
    label(svg, [bx + bw / 2, 56], `Filled: ${vol} / 240 cm³ (${Math.round(frac * 100)}%)`, C.ink, 14.5);

    const isBook = vol === 160;
    const isFull = vol === 240;
    r.set(
      `\\text{Capacity} = 160 \\div \\tfrac{2}{3} = 240\\text{ cm}^3 \\implies h = \\tfrac{240}{8\\times 5} = 6\\text{ cm}`,
      isBook || isFull ? true : null,
      isBook
        ? "At 160 cm³ (book): exactly 2 of the 3 equal layers are full → each ⅓ layer = 80 cm³ → full tank = 240 cm³ → h = 6 cm!"
        : `Currently ${vol} cm³ gives water depth ${fmt(hWater, 1)} cm (base = 8 × 5 = 40 cm²).`,
      { yes: isBook ? "⅔ full = 160 cm³" : "Full = 240 cm³ (h = 6)" },
    );
  };
  orbit(svg, cam, draw);
  const sVol = slider({ label: "Pour water into tank (0 – 240 cm³)", min: 0, max: 240, step: 20, value: 160, fmt: (v) => `${v} cm³` });
  sVol.on((v) => { vol = v; draw(); });
  const tRow = tools([["Show ⅓ Layer Lines", (on) => { showDiv = on; draw(); }, true]]);
  tRow.children[0].classList.add("on");

  root.append(
    question("The tank measures $8\\times 5$ cm at the base. Two thirds holds $160\\text{ cm}^3$. Fill the last third and find the capacity and height."),
    svg, tRow, sVol.el,
    buttonRow([
      ["⅓ full", () => sVol.set(80)],
      ["⅔ full", () => sVol.set(160)],
      ["Fill the tank", () => sVol.set(240)],
    ]),
    r.el,
  );
  draw();
  return () => sVol.stop();
}

/* ================================================================ Q10 Max Blocks Without Overflow */

function q10(root) {
  const svg = scene(670, 305);
  const cam = camera({ yaw: -32, pitch: 24, scale: 20, cx: 145, cy: 165 });
  const r = roomyReadout();
  let n = 51;
  // Trapezoidal metal block cross-section: bottom 5, top 2, left vertical 4, length 5
  const blockProfile = [[-2.5, 0], [2.5, 0], [-0.5, 4], [-2.5, 4]];

  const draw = () => {
    clear(svg);
    // Left: rotatable 3D trapezoidal block
    drawFaces(svg, cam, horizPrism(blockProfile, 5, { y0: -2.5, fill: "#b5becb", front: "#cfd7e3", side: "#9ba7b8" }));
    label3(svg, cam, [-1.5, -2.5, 4.6], "2 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [0, -2.5, -0.7], "5 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [-3.3, -2.5, 2], "4 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [2.8, 0.5, -0.6], "5 cm", { color: C.ink, size: 13 });
    tag(svg, [145, 250], "1 block = ½(2+5)×4×5 = 70 cm³", C.ink, 13.5);
    label(svg, [145, 282], "(Drag block to rotate 3D)", C.grey, 12);

    // Right: Tank headroom zoom (17 cm to 20 cm -> 3 cm = 3600 cm³!)
    const tx = 340, ty = 60, tw = 240, th = 195;
    const used = n * 70;
    const cap = 3600;
    const overflow = used > cap;
    const depth = 17 + used / 1200; // true depth (cm)
    // Visual mapping: 0..20 cm mapped linearly, with top 17..20 highlighted!
    const yOf = (cm) => ty + th - (Math.min(20, cm) / 20) * th;

    // Tank walls
    S("rect", { x: tx, y: ty, width: tw, height: th, fill: "#f7fafd", stroke: C.line, "stroke-width": 2.4 }, svg);
    // Original water 0..17 cm
    S("rect", { x: tx + 1, y: yOf(17), width: tw - 2, height: ty + th - yOf(17) - 1, fill: C.blueSoft }, svg);
    // Displaced rise 17..depth
    const yTop = yOf(depth);
    S("rect", { x: tx + 1, y: yTop, width: tw - 2, height: yOf(17) - yTop, fill: overflow ? C.redSoft : "#b096ed", stroke: overflow ? C.red : "#7035bb", "stroke-width": 1.5 }, svg);
    // Overflow spill animation on both sides when n >= 52!
    if (overflow) {
      S("path", { d: `M${tx - 2},${ty} Q${tx - 16},${ty + 18} ${tx - 14},${ty + 75}`, fill: "none", stroke: C.red, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      S("path", { d: `M${tx + tw + 2},${ty} Q${tx + tw + 16},${ty + 18} ${tx + tw + 14},${ty + 75}`, fill: "none", stroke: C.red, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      tag(svg, [tx + tw / 2, ty - 16], `OVERFLOW! (+${used - cap} cm³ spills)`, C.red, 14);
    } else {
      tag(svg, [tx + tw / 2, ty - 16], `SAFE (${cap - used} cm³ headroom left)`, "#7035bb", 14);
    }

    // Dashed original 17 cm line
    seg(svg, [tx, yOf(17)], [tx + tw, yOf(17)], { stroke: C.blue, "stroke-width": 1.6, "stroke-dasharray": "5 4" });
    label(svg, [tx - 8, yOf(17)], "17 cm", C.blue, 12.5, { "text-anchor": "end" });
    label(svg, [tx - 8, ty], "20 cm", C.ink, 12.5, { "text-anchor": "end" });
    label(svg, [tx + tw / 2, yOf(8.5)], "Tank: 40 × 30 × 20 cm", C.ink, 14);
    label(svg, [tx + tw / 2, yOf(5.2)], "(0.4 m = 40 cm, 0.3 m = 30 cm)", C.grey, 12);
    label(svg, [tx + tw / 2, ty + th + 20], `n = ${n}: ${used} cm³ / 3600 cm³  (depth ${fmt(depth, 2)} cm)`, overflow ? C.red : "#7035bb", 14);

    r.set(
      `n = ${n}:\\ ${n}\\times 70 = ${used}\\text{ cm}^3\\ ${overflow ? ">" : "\\le"}\\ 3600\\text{ cm}^3`,
      n === 51 ? true : overflow ? false : null,
      n === 51
        ? "3600 ÷ 70 = 51.4… → 51 blocks fit (3570 cm³, 30 cm³ spare), while 52 overflows (3640 cm³)!"
        : overflow ? `${n} blocks displace ${used} cm³ > 3600 cm³, so water spills over the 20 cm rim!`
        : `${n} blocks still fit without overflow. Try 51 vs 52 to see why we round DOWN.`,
      { yes: "max = 51 blocks", no: "overflows!" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Number of metal blocks", min: 0, max: 56, step: 1, value: 40, fmt: (v) => `${v} blocks` });
  s.on((v) => { n = v; draw(); });
  root.append(
    question("Convert the tank dimensions to centimetres. Increase the count until the next whole item would no longer fit."),
    svg, s.el,
    buttonRow([["50 blocks", () => s.set(50)], ["51 blocks", () => s.set(51)], ["52 blocks", () => s.set(52)]]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q12 Glass Cube (No Lid!) */

function q12(root) {
  const svg = scene(670, 305);
  const cam = camera({ yaw: -32, pitch: 24, scale: 5.2, cx: 185, cy: 205 });
  const r = roomyReadout();
  let t = 1;
  let cutaway = true;

  const draw = () => {
    clear(svg);
    const O = 32;
    const inner = O - 2 * t;
    const innerH = O - t;
    const cap = inner * inner * innerH;
    const glass = O ** 3 - cap;
    const wt = glass * 2.5;
    // Visual wall thickness slightly boosted at t=1 so walls are crisp in 3D
    const tv = Math.max(2.2, t * 2.4);
    const faces = [
      // Bottom glass slab
      ...box3(-16, -16, 0, 32, 32, tv, { fill: "#9cc5f2", top: "#b8d6fa", op: 0.9, stroke: "#2c5f9e", sw: 1.1 }),
      // Left, Right, Back walls
      ...box3(-16, -16, tv, tv, 32, 32 - tv, { fill: "#8ab9ee", top: "#c6dffb", op: 0.85, stroke: "#2c5f9e", sw: 1.1 }),
      ...box3(16 - tv, -16, tv, tv, 32, 32 - tv, { fill: "#8ab9ee", top: "#c6dffb", op: 0.85, stroke: "#2c5f9e", sw: 1.1 }),
      ...box3(-16 + tv, 16 - tv, tv, 32 - 2 * tv, tv, 32 - tv, { fill: "#a6ccf5", top: "#c6dffb", op: 0.85, stroke: "#2c5f9e", sw: 1.1 }),
    ];
    if (!cutaway) {
      faces.push(...box3(-16 + tv, -16, tv, 32 - 2 * tv, tv, 32 - tv, { fill: "#b8d6fa", top: "#d6e8fd", op: 0.45, stroke: "#2c5f9e", sw: 1.1 }));
    }
    drawFaces(svg, cam, faces);
    wire(svg, cam, box3(-16, -16, 0, 32, 32, 32), { color: C.line, sw: 1.4, hidden: false });
    label3(svg, cam, [0, -18, -1.5], "Outer: 32 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [0, 0, 34], "OPEN TOP (no lid!)", { color: C.red, size: 13 });

    // Right: Cross-Section diagram showing why width is 32-2t while height is 32-t!
    const x0 = 370, y0 = 52, sz = 186, wallPx = Math.min(34, 12 + t * 9);
    S("rect", { x: x0, y: y0, width: sz, height: sz, fill: C.blueSoft, stroke: C.ink, "stroke-width": 2 }, svg);
    // Open-top inner white cavity
    S("rect", { x: x0 + wallPx, y: y0 - 2, width: sz - 2 * wallPx, height: sz - wallPx + 2, fill: "#fff", stroke: C.red, "stroke-width": 1.8 }, svg);
    seg(svg, [x0 + wallPx, y0], [x0 + sz - wallPx, y0], { stroke: "#fff", "stroke-width": 3 });
    label(svg, [x0 + sz / 2, y0 - 16], "Cross-Section (No Lid!)", C.ink, 14.5);
    label(svg, [x0 + sz / 2, y0 + 26], `Width: 32 − ${fmt(t)} − ${fmt(t)}`, C.red, 12);
    tag(svg, [x0 + sz / 2, y0 + 54], `${fmt(inner)} cm`, C.red, 14);
    label(svg, [x0 + sz / 2, y0 + 96], `Height: 32 − ${fmt(t)}`, "#7035bb", 12);
    tag(svg, [x0 + sz / 2, y0 + 124], `${fmt(innerH)} cm`, "#7035bb", 14);
    label(svg, [x0 + wallPx / 2, y0 + sz / 2], `${fmt(t)}`, C.ink, 11.5);
    label(svg, [x0 + sz - wallPx / 2, y0 + sz / 2], `${fmt(t)}`, C.ink, 11.5);
    label(svg, [x0 + sz / 2, y0 + sz - wallPx / 2], `${fmt(t)} cm base`, C.ink, 11.5);
    label(svg, [x0 + sz / 2, y0 + sz + 22], `Capacity = ${fmt(cap)} cm³  |  Weight = ${fmt(wt)} g`, C.ink, 13.5);

    r.set(
      `\\text{(a) } ${fmt(inner)}^2\\times ${fmt(innerH)} = ${fmt(cap)}\\text{ cm}^3,\\quad \\text{(b) } (32^3 - ${fmt(cap)})\\times 2.5 = ${fmt(wt)}\\text{ g}`,
      Math.abs(t - 1) < 0.01 ? true : null,
      Math.abs(t - 1) < 0.01
        ? "Key trap: width subtracts 2 walls (32−1−1 = 30), but height only subtracts 1 base (32−1 = 31) because there is NO lid!"
        : `With ${fmt(t)} cm glass: inner space is ${fmt(inner)} × ${fmt(inner)} × ${fmt(innerH)} cm.`,
      { yes: "book's answer" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Glass thickness (book: 1 cm)", min: 0.5, max: 2.5, step: 0.5, value: 1, fmt: (v) => `${fmt(v)} cm` });
  s.on((v) => { t = v; draw(); });
  const tRow = tools([
    ["Cutaway Front Wall (See Inside)", (on) => { cutaway = on; draw(); }, true],
    ["Book thickness: 1 cm", () => s.set(1)],
  ]);
  tRow.children[0].classList.add("on");
  root.append(
    question("Rotate the cutaway of the 32 cm glass cube. Each wall is 1 cm thick. How many layers must you subtract in each direction?"),
    svg, tRow, s.el, r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q13 Sloped Reservoir */

function q13(root) {
  const svg = scene(670, 300);
  const cam = camera({ yaw: -32, pitch: 20, scale: 0.72, cx: 185, cy: 200 });
  const r = roomyReadout();
  let mult = 4; // 1x to 5x original volume

  const draw = () => {
    clear(svg);
    // Original water: shallow 0.5 m (left), deep 2.5 m (right), rim 8 m above water -> wall heights 8.5 & 10.5.
    // Visually scale z by 10× so water slope & rise are super clear!
    const sz = 10;
    const rise = 1.5 * (mult - 1); // since 30000*h = 45000*(mult-1) -> h = 1.5*(mult-1)
    const gap = 8 - rise;
    const baseSlope = [[-150, 20], [150, 0], [150, 25], [-150, 25]]; // bottom floor: left z=20 (=2m higher), right z=0; original water surface z=25!
    const origProf = [[-150, 20], [150, 0], [150, 25], [-150, 25]];
    const addProf = [[-150, 25], [150, 25], [150, 25 + rise * sz], [-150, 25 + rise * sz]];
    const tankProf = [[-150, 20], [150, 0], [150, 105], [-150, 105]];

    const faces = [
      ...horizPrism(origProf, 100, { y0: -50, fill: "#5ca2f2", front: "#4b95ec", op: 0.82, stroke: "#225da3" }),
      ...(rise > 0.05 ? horizPrism(addProf, 100, { y0: -50, fill: "#8ce0db", front: "#75d6d0", op: 0.78, stroke: "#157d77" }) : []),
    ];
    drawFaces(svg, cam, faces);
    wire(svg, cam, horizPrism(tankProf, 100, { y0: -50 }), { color: C.line, sw: 1.5 });
    label3(svg, cam, [0, -56, 114], "300 m", { color: C.ink, size: 13 });
    label3(svg, cam, [-168, 0, 110], "100 m", { color: C.ink, size: 13 });

    // Right: Crisp 2D side cross-section showing why added water is a simple RECTANGLE!
    const x0 = 380, yBot = 248, wPx = 235, kZ = 16;
    const pFL = [x0, yBot - 2 * kZ], pFR = [x0 + wPx, yBot];
    const pW0L = [x0, yBot - 2.5 * kZ], pW0R = [x0 + wPx, yBot - 2.5 * kZ];
    const pW1L = [x0, yBot - (2.5 + rise) * kZ], pW1R = [x0 + wPx, yBot - (2.5 + rise) * kZ];
    const pTopL = [x0, yBot - 10.5 * kZ], pTopR = [x0 + wPx, yBot - 10.5 * kZ];

    poly(svg, [pFL, pFR, pTopR, pTopL], { fill: "#f7fafd", stroke: C.line, "stroke-width": 2 });
    poly(svg, [pFL, pFR, pW0R, pW0L], { fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.6 });
    if (rise > 0.05) poly(svg, [pW0L, pW0R, pW1R, pW1L], { fill: "#ccf4f0", stroke: "#157d77", "stroke-width": 1.6 });
    label(svg, [x0 + wPx / 2, yBot - 1.5 * kZ], "Original: 45 000 m³", C.blue, 13);
    if (rise > 0.8) label(svg, [x0 + wPx / 2, yBot - (2.5 + rise / 2) * kZ], `Added: +${fmt(45000 * (mult - 1), 0)} m³  (h = ${fmt(rise)} m)`, "#0f6e68", 12.5);
    // Gap indicator inside the empty headroom (never clipped!)
    seg(svg, [x0 + wPx - 24, pW1R[1]], [x0 + wPx - 24, pTopR[1]], { stroke: mult === 4 ? "#7035bb" : C.red, "stroke-width": 2, "stroke-dasharray": "4 3" });
    tag(svg, [x0 + wPx / 2, (pW1R[1] + pTopR[1]) / 2], `Gap to edge = ${fmt(gap)} m`, mult === 4 ? "#7035bb" : C.red, 13);
    label(svg, [x0 - 16, yBot - 2.2 * kZ], "0.5 m", C.blue, 11.5);
    label(svg, [x0 + wPx / 2, yBot + 18], "Side Profile (300 m long × 100 m wide)", C.ink, 13);

    r.set(
      `\\text{Vol} = ${mult}\\times 45000 = ${45000 * mult}\\text{ m}^3,\\quad h = ${fmt(rise)}\\text{ m},\\quad \\text{Gap} = 8 - ${fmt(rise)} = ${fmt(gap)}\\text{ m}`,
      mult === 4 ? true : null,
      mult === 4
        ? "Book's answer (4× volume): the extra 135 000 m³ forms a flat rectangular slab of height 4.5 m, leaving 8 − 4.5 = 3.5 m to the edge!"
        : `At ${mult}× volume, the added flat layer rises ${fmt(rise)} m, shrinking the edge gap to ${fmt(gap)} m.`,
      { yes: "book's answer" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Total water volume (multiples of original 45 000 m³)", min: 1, max: 5, step: 0.5, value: 4, fmt: (v) => `${fmt(v)}×` });
  s.on((v) => { mult = v; draw(); });
  root.append(
    question("Q13. Sloped reservoir ($300\\text{ m}\\times 100\\text{ m}$). Notice that any added water sits as a flat rectangular block right on top!"),
    svg, s.el,
    buttonRow([["Part (a): 1× original", () => s.set(1)], ["Part (b) book: 4× volume", () => s.set(4)]]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q14 C-Shaped Container 180° Flip! */

function q14(root) {
  const svg = scene(670, 315);
  // C-shaped cross-section centered at (0, 0): width 12 (-6..6), height 18 (-9..9).
  // Upright (0 deg): bottom arm height 6 (-9..-3), middle left wall width 4 (-6..-2), top arm height 4 (5..9).
  const Cpts = [
    [-6, -9], [6, -9], [6, -3], [-2, -3], [-2, 5], [6, 5], [6, 9], [-6, 9],
  ];
  const LIQUID_AREA = 96; // cm² (volume 768 cm³ / depth 8 cm)
  const r = roomyReadout();
  let deg = 0;

  const draw = () => {
    clear(svg);
    const rad = (deg * Math.PI) / 180;
    const rot = ([x, y]) => [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)];
    const R = Cpts.map(rot);
    const yMin = Math.min(...R.map((p) => p[1]));
    const yMax = Math.max(...R.map((p) => p[1]));
    const yWater = waterLevelForArea(R, LIQUID_AREA);
    const depth = yWater - yMin;
    const wet = clipBelow(R, yWater);

    const M = frame(10.0, 200, 150);
    // Container interior & gravity-leveled blue liquid
    poly(svg, R.map(M), { fill: "#f7fafd", stroke: C.line, "stroke-width": 2.4 });
    poly(svg, wet.map(M), { fill: "#6baef7", "fill-opacity": 0.78, stroke: "#235ea8", "stroke-width": 1.6 });
    poly(svg, R.map(M), { fill: "none", stroke: C.line, "stroke-width": 2.4 });

    // Clean vertical depth indicator on left (never clips at 90°!)
    const xLeft = Math.min(...R.map((p) => p[0])) - 1.2;
    const pBot = M([xLeft, yMin]), pTop = M([xLeft, yWater]);
    seg(svg, pBot, pTop, { stroke: deg === 180 ? "#7035bb" : C.blue, "stroke-width": 2 });
    seg(svg, [pBot[0] - 5, pBot[1]], [pBot[0] + 5, pBot[1]], { stroke: deg === 180 ? "#7035bb" : C.blue, "stroke-width": 2 });
    seg(svg, [pTop[0] - 5, pTop[1]], [pTop[0] + 5, pTop[1]], { stroke: deg === 180 ? "#7035bb" : C.blue, "stroke-width": 2 });

    if (deg === 0) {
      seg(svg, M([-6, -3]), M([-2, -3]), { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "5 4" });
      tag(svg, M([0, -6]), "12 × 6 = 72", C.ink, 12);
      tag(svg, M([-4, 0]), "24", C.ink, 11.5);
      label(svg, [200, 286], "Fig. A (Upright — h = 12 cm)", C.ink, 13.5);
    } else if (deg === 180) {
      const notch = [[-6, -5], [2, -5], [2, 3], [-6, 3]];
      poly(svg, notch.map(M), { fill: C.redSoft, "fill-opacity": 0.75, stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
      tag(svg, M([-2, -1]), "Dry: 8×8 = 64", C.red, 12);
      label(svg, [200, 286], "Fig. B (Upside Down — h = 13⅓ cm)", "#7035bb", 13.5);
    } else {
      label(svg, [200, 286], `Rotating ${deg}° — Depth h = ${fmt(depth, 2)} cm`, C.blue, 13.5);
    }

    // Right explanation card
    S("rect", { x: 385, y: 30, width: 266, height: 245, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [518, 56], "Sealed Container (Depth 8 cm)", C.ink, 15);
    label(svg, [518, 86], "Liquid cross-section stays 96 cm²", C.blue, 13.5);
    label(svg, [518, 110], "(Volume = 96 × 8 = 768 cm³)", C.grey, 13);
    seg(svg, [402, 128], [634, 128], { stroke: "#e4dccd", "stroke-width": 1.2 });
    label(svg, [518, 152], deg < 90 ? "Fig. A (0°): thick 6 cm bottom" : "Fig. B (180°): thin 4 cm bottom", C.ink, 14);
    label(svg, [518, 180], deg === 180 ? "12h − 64 = 96  ⇒  12h = 160" : "Depth adapts by gravity!", deg === 180 ? C.red : C.line, 13.5);
    tag(svg, [518, 224], deg === 180 ? "New depth = 13⅓ cm" : `Depth = ${fmt(depth, 2)} cm`, deg === 180 || deg === 0 ? "#7035bb" : C.blue, 16);
    label(svg, [518, 258], `Angle: ${deg}°`, C.grey, 12.5);

    r.set(
      deg === 180
        ? `(12h - 64)\\times 8 = 768 \\implies 12h = 160 \\implies h = 13\\tfrac{1}{3}\\text{ cm}`
        : `\\text{Liquid Area} = 96\\text{ cm}^2,\\quad V = 96\\times 8 = 768\\text{ cm}^3,\\quad \\text{depth} = ${fmt(depth, 2)}\\text{ cm}`,
      deg === 180 || deg === 0 ? true : null,
      deg === 180
        ? "Fig. B: Because the new bottom arm is thinner (4 cm vs 6 cm), the same 768 cm³ of liquid rises higher to 13⅓ cm!"
        : deg === 0 ? "Fig. A: Depth is 12 cm → liquid area 96 cm² × length 8 cm = 768 cm³. Drag the slider to flip it upside down!"
        : "Watch gravity keep the liquid surface horizontal while its cross-sectional area stays fixed at 96 cm²!",
      { yes: deg === 180 ? "Fig. B: 13⅓ cm" : "Fig. A: 768 cm³" },
    );
  };

  const s = slider({ label: "Rotate sealed container (0° Fig. A → 180° Fig. B)", min: 0, max: 180, step: 5, value: 0, fmt: (v) => `${v}°` });
  s.on((v) => { deg = v; draw(); });
  root.append(
    question("Q14. Flip the sealed C-shaped container $180^\\circ$ upside down! The volume ($768\\text{ cm}^3$) never changes, so why does the liquid get deeper?"),
    svg, s.el,
    buttonRow([["Fig. A (0° upright)", () => s.set(0)], ["Fig. B (180° upside down)", () => s.set(180)]]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q15 Upright Rod in Tank */

function q15(root) {
  const svg = scene(670, 305);
  const cam = camera({ yaw: -30, pitch: 24, scale: 2.8, cx: 185, cy: 220 });
  const r = roomyReadout();
  let dip = 1; // 0 = rod above water, 1 = rod standing on bottom!

  const draw = () => {
    clear(svg);
    const L = 60, Htank = 48;
    // As rod dips into the water from zRod = 46 down to 0:
    // Exact water depth: if rod bottom zB >= 30, depth = 30. Otherwise water below zB has volume 3600*zB, remaining 3600*(30-zB) fills area 3000 -> depth = zB + 1.2*(30-zB)!
    const zB = (1 - dip) * 34;
    const depth = zB >= 30 ? 30 : zB + 1.2 * (30 - zB);
    const rise = depth - 30;
    const rodTri = [[-15, -20], [15, -20], [-15, 20]]; // legs 30 & 40, area 600 cm²!
    const rod = prism(rodTri, 56, { z0: zB, fill: "#b0b8c5", top: "#d2d9e4", stroke: "#444c59", sw: 1.4 });
    const water = box3(-30, -30, 0, L, L, depth, { fill: "#6baef7", top: "#8ec4fa", op: 0.56, stroke: "#2865b0", sw: 1.1 });
    const tank = box3(-30, -30, 0, L, L, Htank, { fill: "#fff", op: 0.05 });

    drawFaces(svg, cam, [...rod, ...water]);
    wire(svg, cam, tank, { color: C.line, sw: 1.7 });
    line3(svg, cam, [-30, -30, 30], [30, -30, 30], { stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
    label3(svg, cam, [0, -36, 0], "60 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [36, 0, 0], "60 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [-39, -30, depth], `${fmt(depth, 1)} cm`, { color: rise > 0.1 ? "#7035bb" : C.blue, size: 13.5 });

    // Right: Top-down base plan view (shows WHY free water area = 3600 - 600 = 3000 cm²!)
    const px = 415, py = 46, ps = 162;
    S("rect", { x: px, y: py, width: ps, height: ps, fill: C.blueSoft, stroke: C.ink, "stroke-width": 2 }, svg);
    if (dip > 0.12) {
      const s2 = ps / 60;
      const triPx = rodTri.map(([x, y]) => [px + (x + 30) * s2, py + (30 - y) * s2]);
      poly(svg, triPx, { fill: "#cfd6e0", stroke: "#444c59", "stroke-width": 2, opacity: Math.min(1, dip * 1.4) });
      rightMark(svg, triPx[0], triPx[1], triPx[2], 8);
      label(svg, [px + ps / 2 - 14, py + ps / 2 + 12], "Rod: 600", C.red, 12.5);
    }
    label(svg, [px + ps / 2, py - 16], "Top-Down Water Surface View", C.ink, 14);
    label(svg, [px + ps / 2, py + ps + 18], "Free base = 3600 − 600 = 3000 cm²", C.blue, 13.5);
    tag(svg, [px + ps / 2, py + ps + 48], `Depth = ${fmt(depth, 1)} cm  (Rise = +${fmt(rise, 1)} cm)`, dip === 1 ? "#7035bb" : C.ink, 14);

    r.set(
      dip === 1
        ? `(60\\times 60 - \\tfrac{1}{2}\\times 30\\times 40)(h + 30) = 108000 \\implies h = ${fmt(rise, 1)}\\text{ cm}`
        : `\\text{Submerged } ${Math.round(dip * 100)}\\%:\\quad \\text{depth} = ${fmt(depth, 1)}\\text{ cm}\\;(\\text{rise} = +${fmt(rise, 1)}\\text{ cm})`,
      dip === 1 ? true : null,
      dip === 1
        ? "Notice the rod sticks OUT of the water! The 108 000 cm³ of water squeezes into the 3000 cm² ring around the rod → depth 36 cm (rise = 6 cm)."
        : "Lower the rod into the tank! Watch the water squeeze into the remaining 3000 cm² space around the rod.",
      { yes: "book: rise = 6 cm" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Lower upright metal rod into tank", min: 0, max: 1, step: 0.05, value: 1, fmt: (v) => (v === 1 ? "Standing on bottom" : v === 0 ? "Above water" : `${Math.round(v * 100)}%`) });
  s.on((v) => { dip = v; draw(); });
  root.append(
    question("Q15. A tall triangular prism rod ($30\\times 40$ cm) stands upright in a $60\\times 60$ cm tank ($30$ cm water). See the top-down free water area!"),
    svg, s.el,
    buttonRow([["Lift rod out", () => s.set(0)], ["Put rod in (book)", () => s.set(1)]]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q16 (Challenge) Hexagonal Tank + Prism */

function q16(root) {
  const svg = scene(670, 310);
  const cam = camera({ yaw: -28, pitch: 22, scale: 6.2, cx: 175, cy: 235 });
  const r = roomyReadout();
  let d = 16; // original depth d cm

  // Regular hexagon of area 90 -> R = sqrt(90 / (3*sqrt(3)/2)) ≈ 5.886; triangle of area 26 -> R_tri ≈ 4.47
  const hex = regPoly(6, 5.9, Math.PI / 6);
  const tri = regPoly(3, 4.1, -Math.PI / 2);

  const draw = () => {
    clear(svg);
    const crit = 19.2; // 90*d + 26*27 = 90*27 -> d = 19.2
    const partial = d < crit - 0.01;
    const flush = Math.abs(d - crit) <= 0.05;
    const newH = partial ? (90 * d) / (90 - 26) : Math.min(30, d + (26 * 27) / 90);
    const rise = newH - d;

    const solidTri = prism(tri, 27, { fill: "#d99b66", top: "#ebb98a", stroke: "#7a4416", sw: 1.3 });
    const waterHex = prism(hex, newH, { fill: "#69aef5", top: "#8ec5fa", op: 0.52, stroke: "#2662ad", sw: 1.1 });
    const tankHex = prism(hex, 30);

    drawFaces(svg, cam, [...solidTri, ...waterHex]);
    wire(svg, cam, tankHex, { color: C.line, sw: 1.6 });
    label3(svg, cam, [7.2, 0, 27.6], "Prism 27 cm", { color: "#7a4416", size: 12.5 });
    label3(svg, cam, [-7.8, 0, 30.6], "Tank 30 cm", { color: C.ink, size: 12.5 });

    // Right: Side elevation gauge comparing d, newH, and 27 cm threshold!
    const gx = 352, gy = 48, gw = 104, gh = 210;
    const yOf = (cm) => gy + gh - (cm / 30) * gh;
    S("rect", { x: gx, y: gy, width: gw, height: gh, fill: "#f7fafd", stroke: C.line, "stroke-width": 2 }, svg);
    // Water fill
    S("rect", { x: gx + 1, y: yOf(newH), width: gw - 2, height: gy + gh - yOf(newH) - 1, fill: C.blueSoft }, svg);
    // Triangular prism bar in center
    S("rect", { x: gx + 34, y: yOf(27), width: 36, height: gy + gh - yOf(27) - 1, fill: "#e6b485", stroke: "#7a4416", "stroke-width": 1.6 }, svg);
    // Dashed lines for original depth d and prism top 27 cm
    seg(svg, [gx - 6, yOf(d)], [gx + gw + 6, yOf(d)], { stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
    seg(svg, [gx - 6, yOf(27)], [gx + gw + 6, yOf(27)], { stroke: "#7a4416", "stroke-width": 1.4, "stroke-dasharray": "3 3" });
    label(svg, [gx - 10, yOf(d)], `d=${fmt(d, 1)}`, C.red, 12, { "text-anchor": "end" });
    label(svg, [gx - 10, yOf(newH)], `${fmt(newH, 1)}`, C.blue, 12.5, { "text-anchor": "end" });
    label(svg, [gx + gw / 2, gy - 14], "Side Elevation", C.ink, 14);

    // Status card far right
    const cx = 566;
    label(svg, [cx, 66], flush ? "EXACTLY AT TOP!" : partial ? "PARTIAL Immersion" : "FULLY Submerged", flush ? "#7035bb" : partial ? C.ink : "#b36b00", 14.5);
    label(svg, [cx, 96], flush ? "d = 19.2 cm (Part a)" : partial ? `d = ${fmt(d, 1)} < 19.2` : `d = ${fmt(d, 1)} > 19.2`, C.grey, 13);
    label(svg, [cx, 130], partial ? "Free base = 90 − 26" : "Prism V = 26 × 27", C.line, 13);
    label(svg, [cx, 152], partial ? "= 64 cm²" : "= 702 cm³", C.line, 13);
    tag(svg, [cx, 194], `New depth = ${fmt(newH, 1)} cm`, C.blue, 14);
    tag(svg, [cx, 234], `Rise = +${fmt(rise, 1)} cm`, Math.abs(d - 16) < 0.1 || flush ? "#7035bb" : C.ink, 15);

    r.set(
      flush
        ? `90d + 26\\times 27 = 90\\times 27 \\implies d = 19.2\\text{ cm}`
        : partial
        ? `64h = 26\\times ${fmt(d, 1)} \\implies h = ${fmt(rise, 2)}\\text{ cm}`
        : `\\text{Fully covered: } h = \\tfrac{702}{90} = 7.8\\text{ cm}`,
      flush || Math.abs(d - 16) < 0.05 ? true : null,
      flush
        ? "Part (a): At d = 19.2 cm, the water rises to EXACTLY 27 cm (the top of the prism)!"
        : Math.abs(d - 16) < 0.05
        ? "Part (b): Since 16 < 19.2, the prism is only PARTLY submerged! Rise h = 416 ÷ 64 = 6.5 cm."
        : partial ? "Because d < 19.2, water stays below 27 cm (only part of the prism is immersed)."
        : "Because d > 19.2, the whole prism is underwater — rise is fixed at 702 ÷ 90 = 7.8 cm!",
      { yes: flush ? "Part (a): d = 19.2" : "Part (b): h = 6.5" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Original water depth d (cm)", min: 6, max: 22, step: 0.2, value: 16, fmt: (v) => `${fmt(v, 1)} cm` });
  s.on((v) => { d = v; draw(); });
  root.append(
    question("Q16 (Challenge). Hexagonal tank (base $90\\text{ cm}^2$, height $30$ cm) + triangular prism (base $26\\text{ cm}^2$, height $27$ cm). Compare partial vs full immersion!"),
    svg, s.el,
    buttonRow([
      ["Part (a) · Water at the rim", () => s.set(19.2)],
      ["Part (b) · Set d to 16 cm", () => s.set(16)],
      ["Full immersion: d = 21 cm", () => s.set(21)],
    ]),
    r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q17 (Challenge) Hopper Prism Container */

function q17(root) {
  const svg = scene(670, 315);
  const cam = camera({ yaw: -30, pitch: 20, scale: 6.5, cx: 180, cy: 245 });
  const r = roomyReadout();
  let V = 1344; // 0 to 5000 cm³

  // Front cross-section (x in -10..10, z in 0..28):
  // Bottom trapezium: (-5,0)-(5,0)-(10,12)-(-10,12) [area 180, vol 1800]
  // Top rectangle: (-10,12)-(10,12)-(10,28)-(-10,28) [area 320, vol 3200]
  const hopper = [[-5, 0], [5, 0], [10, 12], [10, 28], [-10, 28], [-10, 12]];

  const depthForVol = (vol) => {
    if (vol <= 1800) {
      // V = 10 * 1/2 * (10 + 10 + 5/6 h) * h = 100h + (25/6)h^2
      const h = (-100 + Math.sqrt(10000 + (50 / 3) * vol)) / (25 / 3);
      return { h, x: 10 + (5 / 6) * h, above: false };
    }
    return { h: 12 + (vol - 1800) / 200, x: 20, above: true };
  };

  const draw = () => {
    clear(svg);
    const { h, x, above } = depthForVol(V);
    const surfArea = x * 10;
    const waterProf = above
      ? [[-5, 0], [5, 0], [10, 12], [10, h], [-10, h], [-10, 12]]
      : [[-5, 0], [5, 0], [x / 2, h], [-x / 2, h]];

    if (V > 5) {
      drawFaces(svg, cam, horizPrism(waterProf, 10, { y0: -5, fill: above ? "#5ca2f2" : "#78bdf7", front: "#4b95ec", op: 0.78, stroke: "#235ea8" }));
    }
    wire(svg, cam, horizPrism(hopper, 10, { y0: -5 }), { color: C.line, sw: 1.7 });
    // Dividing plane EFGH at z = 12
    line3(svg, cam, [-10, -5, 12], [10, -5, 12], { stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "5 4" });
    label3(svg, cam, [0, -5, 29.6], "20 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [0, -5, -1.6], "10 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [12, 0, -1], "10 cm", { color: C.ink, size: 13 });

    // Right: Synced 2D Front Cross-Section
    const M = frame(7.0, 445, 250);
    poly(svg, hopper.map(M), { fill: "#f7fafd", stroke: C.line, "stroke-width": 2.2 });
    if (V > 5) poly(svg, waterProf.map(M), { fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.8 });
    seg(svg, M([-10, 12]), M([10, 12]), { stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "5 4" });
    label(svg, M([11.2, 12]), "EFGH (1800)", C.red, 12, { "text-anchor": "start" });
    label(svg, M([-13.5, 20]), "16 cm", C.ink, 12);
    label(svg, M([-13.5, 6]), "12 cm", C.ink, 12);
    if (V > 5) {
      label(svg, M([0, Math.max(2.5, h - 2.6)]), `width x = ${fmt(x, 1)} cm`, C.blue, 12.5);
      tag(svg, [475, 284], `Depth h = ${fmt(h, 2)} cm  |  Surface = ${fmt(surfArea, 0)} cm²`, "#7035bb", 13.5);
    }

    const isB1 = Math.abs(V - 1344) < 2;
    const isB2 = Math.abs(V - 2844) < 2;
    const isFull = V === 5000;
    r.set(
      isB1
        ? `\\text{(b)(i) } x = 18,\\ V = \\tfrac{1}{2}(18+10)(9.6)(10) = 1344\\text{ cm}^3`
        : isB2
        ? `\\text{(b)(ii) } V = 2844 > 1800 \\implies h = 12 + \\tfrac{1044}{200} = 17.22\\text{ cm}`
        : isFull
        ? `\\text{(a) Capacity} = (320 + 180)\\times 10 = 5000\\text{ cm}^3`
        : `V = ${V}\\text{ cm}^3,\\quad h = ${fmt(h, 2)}\\text{ cm},\\quad \\text{Surface} = ${fmt(surfArea, 0)}\\text{ cm}^2`,
      isB1 || isB2 || isFull ? true : null,
      isB1
        ? "Part (b)(i): Surface area 180 cm² ÷ 10 = width 18 cm; trapezium prism volume = 1344 cm³."
        : isB2
        ? "Part (b)(ii): Adding 1500 cm³ gives 2844 cm³ > 1800 cm³, so water crosses ABOVE plane EFGH to depth 17.22 cm!"
        : isFull ? "Part (a): Base area = 20×16 + ½(20+10)×12 = 500 cm² → Capacity = 5000 cm³."
        : "Pour water continuously to watch how the cross-section changes when water passes plane EFGH (1800 cm³)!",
      { yes: isB1 ? "(b)(i) 1344 cm³" : isB2 ? "(b)(ii) 17.22 cm" : "(a) 5000 cm³" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Volume of water in container (0 – 5000 cm³)", min: 0, max: 5000, step: 4, value: 1344, fmt: (v) => `${v} cm³` });
  s.on((v) => { V = v; draw(); });
  root.append(
    question("Q17 (Challenge). Pour water into the hopper container ($5000\\text{ cm}^3$). Notice the cross-section switches from trapezium to rectangle at plane $EFGH$ ($1800\\text{ cm}^3$)!"),
    svg, s.el,
    buttonRow([
      ["(b)(i): 1344 cm³", () => s.set(1344)],
      ["EFGH: 1800 cm³", () => s.set(1800)],
      ["(b)(ii): +1500 → 2844", () => s.set(2844)],
      ["(a) Full: 5000 cm³", () => s.set(5000)],
    ]),
    r.el,
  );
  draw();
  return () => s.stop();
}

const REGISTRY = { q1, q3, q5, q6, q7, q10, q12, q13, q14, q15, q16, q17 };

let stopGraphic = () => {};

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root, part) {
  stopGraphic();
  stopGraphic = REGISTRY[id]?.(root, part) || (() => {});
}
