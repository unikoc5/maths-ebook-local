/**
 * Interactive 3D & net-unfolding tools for JM07 (C) Areas and Volumes I (Total Surface Areas).
 * Covers all 7 diamond-marked questions: Q5, Q6, Q8, Q11(a)(b)(c), Q12, Q14, Q17.
 * Features live 3D-to-net unrolling, paint-layer toggles, 3D cube extraction, perimeter tracing,
 * and an X-ray intersecting-tunnel explorer.
 */

import { C, S, T, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";
import { story, tabbed, tools, frame, poly, seg, label, tag, rightMark } from "../../engine/widgets/story.js";
import { camera, drawFaces, drawHollowSquarePrism, prism, box as box3, wire, unroll, netYaw, orbit, label3 } from "../../engine/widgets/solid.js";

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

/** Extrude a 2D front profile along y (y0..y0+depth). */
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

/* ================================================================ Q5 Unfold Plastic Box Net */

function q5(root) {
  const svg = scene(670, 315);
  const base = [[-0.75, -1.5], [0.75, -1.5], [0.75, 1.5], [-0.75, 1.5]]; // 1.5 m × 3 m
  const cam = camera({ yaw: -32, pitch: 24, scale: 34, cx: 235, cy: 195 });
  const r = roomyReadout();
  let unfold = 0;
  let nBox = 6;
  const sideLabels = ["1.5×2", "3×2", "1.5×2", "3×2"];

  const draw = () => {
    clear(svg);
    const t = Math.min(1, unfold * 1.15);
    const tb = unfold;
    // Gently swing camera to face the flat net as it unfolds
    const targetYaw = netYaw(base);
    const camNow = {
      ...cam,
      yaw: cam.yaw * (1 - unfold) + targetYaw * unfold,
      pitch: cam.pitch * (1 - unfold),
      scale: 34 - 7 * unfold,
      cx: 235 - 75 * unfold,
      cy: 195 - 35 * unfold,
    };
    const faces = unroll(base, 2, t, tb, {
      side: (i) => (i % 2 === 0 ? "#9ecaf7" : "#7cb6f2"),
      base: "#f29d9d",
      sideText: (i) => (unfold > 0.55 ? sideLabels[i] : ""),
      baseText: unfold > 0.55 ? "1.5×3 = 4.5" : "",
    });
    // Use temporary camera projector on camNow
    const proj = camera(camNow);
    drawFaces(svg, proj, faces);
    if (unfold < 0.15) {
      label3(svg, proj, [0, -1.8, -0.25], "1.5 m", { color: C.ink, size: 13 });
      label3(svg, proj, [1.1, 0, -0.25], "3 m", { color: C.ink, size: 13 });
      label3(svg, proj, [1.05, -1.5, 1.0], "2 m", { color: C.ink, size: 13 });
    }

    // Right calculation card
    S("rect", { x: 430, y: 24, width: 224, height: 264, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [542, 50], "(a) Total Surface Area", C.ink, 15);
    label(svg, [542, 80], "2 Bases (red): 2 × (1.5 × 3)", C.red, 13.5);
    label(svg, [542, 102], "= 9 m²", C.red, 14);
    label(svg, [542, 132], "4 Walls (blue): 2(1.5+3) × 2", C.blue, 13.5);
    label(svg, [542, 154], "= 18 m²", C.blue, 14);
    tag(svg, [542, 188], "TSA = 9 + 18 = 27 m²", "#7035bb", 15);
    seg(svg, [446, 212], [638, 212], { stroke: "#e4dccd", "stroke-width": 1.2 });
    label(svg, [542, 234], `(b) Cost of ${nBox} boxes (@ $150/m²):`, C.ink, 13);
    tag(svg, [542, 266], `$${(150 * 27 * nBox).toLocaleString("en-US")}`, nBox === 6 ? "#7035bb" : C.ink, 16);

    r.set(
      `\\text{(a) } 2(1.5\\times 3) + 2(1.5+3)\\times 2 = 27\\text{ m}^2,\\quad \\text{(b) } \\$150\\times 27\\times ${nBox} = \\$${(150 * 27 * nBox).toLocaleString("en-US")}`,
      nBox === 6 ? true : null,
      unfold > 0.7
        ? "Unfolded net: the 4 blue walls form ONE rectangle of length = perimeter (9 m) and height 2 m!"
        : "Drag 'Unfold to Net' to watch the 3D box flatten into its 2 red bases + 4 blue lateral walls (or drag the 3D box to rotate).",
      { yes: "book's answer" },
    );
  };
  orbit(svg, cam, draw);
  const sUnfold = slider({ label: "Unfold 3D Box → Flat Net", min: 0, max: 1, step: 0.05, value: 0, fmt: (v) => `${Math.round(v * 100)}%` });
  const sBoxes = slider({ label: "Number of boxes (book: 6)", min: 1, max: 10, step: 1, value: 6, play: false, fmt: (v) => `${v} boxes` });
  sUnfold.on((v) => { unfold = v; draw(); });
  sBoxes.on((v) => { nBox = v; draw(); });
  root.append(
    question("Q5. Plastic box ($1.5\\text{ m}\\times 3\\text{ m}\\times 2\\text{ m}$, with a lid). Unfold it into a flat net to see every face!"),
    svg, sUnfold.el, sBoxes.el,
    buttonRow([["Fold 3D", () => sUnfold.set(0)], ["Unfold Net", () => sUnfold.set(1)], ["Book: 6 boxes", () => sBoxes.set(6)]]),
    r.el,
  );
  draw();
  return () => { sUnfold.stop(); sBoxes.stop(); };
}

/* ================================================================ Q6 Paint Hollow Square Prism */

function q6(root) {
  const svg = scene(670, 305);
  const cam = camera({ yaw: -32, pitch: 28, scale: 18, cx: 215, cy: 190 });
  const r = roomyReadout();
  const painted = { bases: true, outer: true, inner: true };
  let xray = false;

  const draw = () => {
    clear(svg);
    const H = 3;
    const redBase = painted.bases ? "#e85c54" : "#d8dce6";
    const redOut = painted.outer ? "#d9453d" : "#cfd5e0";
    const redIn = painted.inner ? "#ff3b30" : "#eef1f6";
    const op = xray ? 0.35 : 1;

    drawHollowSquarePrism(svg, cam, 9, 3, H, {
      outer: redOut,
      inner: redIn,
      top: redBase,
      op,
      innerOp: xray && painted.inner ? 0.92 : op,
      innerStroke: xray && painted.inner ? "#8c0b05" : C.line,
    });
    label3(svg, cam, [0, -5.4, 0], "9 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [5.4, 0, 0], "9 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [-5.4, -4.5, 1.5], "x = 3 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [0, 0, 3.6], "3×3 hole", { color: painted.inner ? C.red : C.grey, size: 13 });

    const aBases = painted.bases ? 144 : 0;
    const aOuter = painted.outer ? 108 : 0;
    const aInner = painted.inner ? 36 : 0;
    const total = aBases + aOuter + aInner;
    const ml = total / 10;

    // Right paint-beaker & breakdown card
    S("rect", { x: 405, y: 24, width: 248, height: 256, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [529, 48], "(a) Base = 9² − 3² = 72 cm²", C.ink, 13.5);
    label(svg, [529, 70], "216 = 72x  ⇒  x = 3 cm", "#7035bb", 14);
    seg(svg, [420, 86], [638, 86], { stroke: "#e4dccd", "stroke-width": 1.2 });
    label(svg, [424, 108], `• 2 Bases: ${aBases} cm²`, painted.bases ? C.red : C.grey, 13.5, { "text-anchor": "start" });
    label(svg, [424, 132], `• 4 Outer walls: ${aOuter} cm²`, painted.outer ? C.red : C.grey, 13.5, { "text-anchor": "start" });
    label(svg, [424, 156], `• 4 Inner walls: ${aInner} cm²`, painted.inner ? C.red : C.grey, 13.5, { "text-anchor": "start" });
    tag(svg, [529, 192], `Painted = ${total} cm²`, total === 288 ? "#7035bb" : C.amber, 15);
    // Paint beaker bar
    const bx = 430, by = 224, bw = 198, bh = 24;
    S("rect", { x: bx, y: by, width: bw, height: bh, rx: 6, fill: "#f2ece2", stroke: "#d5cbb8" }, svg);
    S("rect", { x: bx, y: by, width: (total / 288) * bw, height: bh, rx: 6, fill: "#e0483e" }, svg);
    label(svg, [bx + bw / 2, by + bh / 2], `Paint = ${fmt(ml, 1)} mL`, total > 100 ? "#fff" : C.ink, 13.5);
    label(svg, [529, 265], "(1 mL covers 10 cm²)", C.grey, 12);

    r.set(
      `\\text{TSA} = ${aOuter} + ${aInner} + ${aBases} = ${total}\\text{ cm}^2 \\implies \\text{Paint} = ${fmt(ml, 1)}\\text{ mL}`,
      total === 288,
      total === 288
        ? "All 3 regions painted (including the 4 inner hole walls = 36 cm²!): 288 cm² ÷ 10 = 28.8 mL."
        : "Toggle each surface above — notice how forgetting the 4 inner hole walls loses 36 cm² (3.6 mL)!",
      { yes: "book: 28.8 mL", no: "missing faces!" },
    );
  };
  orbit(svg, cam, draw);

  const tRow = tools([
    ["2 Bases (144)", (on) => { painted.bases = on; draw(); }, true],
    ["4 Outer Walls (108)", (on) => { painted.outer = on; draw(); }, true],
    ["4 Inner Hole Walls (36)", (on) => { painted.inner = on; draw(); }, true],
    ["X-Ray Inner Walls", (on) => { xray = on; draw(); }, true],
  ]);
  [0, 1, 2].forEach((i) => tRow.children[i].classList.add("on"));

  root.append(
    question("Q6. Hollow square prism ($9\\times 9$ outer, $3\\times 3$ hole, $V = 216\\text{ cm}^3$). Toggle X-Ray to see the 4 inner hole walls that must also be painted!"),
    svg, tRow, r.el,
  );
  draw();
}

/* ================================================================ Q8 3D Cube Removal (32 Cubes!) */

function q8(root) {
  const svg = scene(670, 315);
  const cam = camera({ yaw: -32, pitch: 22, scale: 34, cx: 225, cy: 200 });
  const r = roomyReadout();
  let mode = 0; // 0: A, 1: B & C, 2: D, E, F, G
  let pull = 1; // 0 = intact, 1 = pulled out forward!

  // 4×4×2 grid: x in 0..3 (left->right), y in 0..1 (0=front, 1=back), z in 0..3 (bottom->top)
  const SETS = [
    { name: "(a) Remove A", keys: ["0,0,3"], rem: 3, exp: 3, inc: 0, note: "Corner cube A: 3 outer faces go, 3 inner faces show → 0 change!" },
    { name: "(b) Remove B & C", keys: ["1,0,3", "2,0,3"], rem: 4, exp: 6, inc: 32, note: "Edge cubes B & C: 4 outer faces go, 6 inner cavity faces show → +2 squares = +32 cm²!" },
    { name: "(c) Remove D, E, F, G", keys: ["1,0,2", "2,0,2", "1,0,1", "2,0,1"], rem: 4, exp: 12, inc: 128, note: "Face cubes D–G: 4 front faces go, 12 inner cavity faces show → +8 squares = +128 cm²!" },
  ];
  const LABELS = { "0,0,3": "A", "1,0,3": "B", "2,0,3": "C", "1,0,2": "D", "2,0,2": "E", "1,0,1": "F", "2,0,1": "G" };
  const dirs = [
    { dx: -1, dy: 0, dz: 0, face: (x, y, z) => [[x, y, z], [x, y + 1, z], [x, y + 1, z + 1], [x, y, z + 1]] },
    { dx: 1, dy: 0, dz: 0, face: (x, y, z) => [[x + 1, y, z], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z]] },
    { dx: 0, dy: -1, dz: 0, face: (x, y, z) => [[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]] },
    { dx: 0, dy: 1, dz: 0, face: (x, y, z) => [[x, y + 1, z], [x, y + 1, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z]] },
    { dx: 0, dy: 0, dz: -1, face: (x, y, z) => [[x, y, z], [x, y + 1, z], [x + 1, y + 1, z], [x + 1, y, z]] },
    { dx: 0, dy: 0, dz: 1, face: (x, y, z) => [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]] },
  ];

  const draw = () => {
    clear(svg);
    const cur = SETS[mode];
    const removed = new Set(cur.keys);
    const inGrid = (x, y, z) => x >= 0 && x < 4 && y >= 0 && y < 2 && z >= 0 && z < 4;
    const faces = [];

    for (let x = 0; x < 4; x++) {
      for (let y = 0; y < 2; y++) {
        for (let z = 0; z < 4; z++) {
          const k = `${x},${y},${z}`;
          const isRem = removed.has(k);
          const ox = x - 2;
          const oy = y - 1 - (isRem ? pull * 2.1 : 0);
          const oz = z - 2 + (isRem && mode < 2 ? pull * 0.45 : 0);
          for (const d of dirs) {
            const nx = x + d.dx, ny = y + d.dy, nz = z + d.dz;
            const nk = `${nx},${ny},${nz}`;
            const nbIn = inGrid(nx, ny, nz);
            const nbRem = nbIn && removed.has(nk);
            if (!isRem) {
              // Remaining cube: draw outer boundary faces (white/grey) + newly EXPOSED cavity faces (bright PURPLE!)
              if (!nbIn) {
                faces.push({
                  pts: d.face(ox, oy, oz),
                  fill: "#e8ecf2",
                  stroke: C.line,
                  sw: 1.2,
                  text: d.dy === -1 ? (LABELS[k] || "") : "",
                  textColor: C.grey,
                  textSize: 12,
                });
              } else if (nbRem && pull > 0.05) {
                faces.push({
                  pts: d.face(ox, oy, oz),
                  fill: "#9564dc",
                  stroke: "#4c247c",
                  sw: 1.5,
                });
              }
            } else {
              // Removed cube (pulled out): outer faces that WERE part of surface are RED, internal cut faces soft pink!
              if (!nbIn) {
                faces.push({
                  pts: d.face(ox, oy, oz),
                  fill: pull > 0.05 ? "#f0655c" : "#b8c3d4",
                  stroke: pull > 0.05 ? "#8f1d16" : C.line,
                  sw: 1.4,
                  text: d.dy === -1 ? (LABELS[k] || "") : "",
                  textColor: pull > 0.05 ? "#fff" : C.ink,
                  textSize: 13,
                });
              } else if (!nbRem && pull > 0.05) {
                faces.push({ pts: d.face(ox, oy, oz), fill: "#f7d4d0", stroke: "#b85b55", sw: 1.1 });
              }
            }
          }
        }
      }
    }
    drawFaces(svg, cam, faces);

    // Right face-counter card
    S("rect", { x: 422, y: 24, width: 232, height: 266, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [538, 52], cur.name, C.ink, 15.5);
    label(svg, [538, 78], "Each small square = 4 × 4 = 16 cm²", C.grey, 12.5);
    seg(svg, [438, 96], [638, 96], { stroke: "#e4dccd", "stroke-width": 1.2 });
    tag(svg, [538, 126], `Removed (red):  −${cur.rem} squares`, C.red, 13.5);
    tag(svg, [538, 164], `Exposed (purple): +${cur.exp} squares`, "#7035bb", 13.5);
    label(svg, [538, 202], `Net change = (${cur.exp} − ${cur.rem}) × 16`, C.ink, 14);
    tag(svg, [538, 240], cur.inc === 0 ? "Unchanged (0 cm²)" : `+${cur.inc} cm²`, "#7035bb", 16);
    label(svg, [538, 274], "(Drag cuboid to count purple faces!)", C.grey, 11.5);

    r.set(
      `(${cur.exp} - ${cur.rem}) \\times (4 \\times 4) = ${cur.inc === 0 ? "0\\text{ (unchanged)}" : `+${cur.inc}\\text{ cm}^2`}`,
      true,
      cur.note,
      { yes: cur.inc === 0 ? "unchanged" : `+${cur.inc} cm²` },
    );
  };
  orbit(svg, cam, draw);

  const sPull = slider({ label: "Pull removed cubes out (count RED lost vs PURPLE exposed!)", min: 0, max: 1, step: 0.05, value: 1, fmt: (v) => `${Math.round(v * 100)}%` });
  sPull.on((v) => { pull = v; draw(); });

  const tabBtns = tools(SETS.map((st, i) => [st.name, (_, b) => {
    mode = i;
    [...tabBtns.children].forEach((btn, j) => btn.classList.toggle("on", j === i));
    sPull.set(1);
  }]));
  tabBtns.children[0].classList.add("on");

  root.append(
    question("Q8. Cuboid of 32 small cubes ($4$ cm each). Pull the cubes out and rotate in 3D to count every RED lost face vs PURPLE newly exposed face!"),
    tabBtns, svg, sPull.el, r.el,
  );
  draw();
  return () => sPull.stop();
}

/* ================================================================ Q11 (a)-(c) Composite Prisms */

function q11(root) {
  return tabbed(root, ["(a)", "(b)", "(c)"], [
    // (a) Trapezium ABGF + square CDEG, height 8 cm
    (host) => {
      const svg = scene(670, 305);
      const cam = camera({ yaw: -32, pitch: 22, scale: 11, cx: 185, cy: 215 });
      // Base polygon in (x, z): B(0,0), C(12,0), D(12,4), E(8,4), F(8,8), A(0,14)
      // Check edges: AB=14, BC=12, CD=4, DE=4, EF=4, FA=sqrt(8^2+6^2)=10! Perimeter = 48 cm!
      // Area = trap(0..8: h 14 & 8) = 1/2*(14+8)*8 = 88 + square(4×4) = 16 -> 104 cm²!
      const base = [[0, 0], [12, 0], [12, 4], [8, 4], [8, 8], [0, 14]];
      let showLat = true;
      let showBase = true;
      const draw = () => {
        clear(svg);
        drawFaces(svg, cam, horizPrism(base, 8, {
          y0: -4,
          front: showBase ? "#f29d9d" : "#e6ebf2",
          back: showBase ? "#f29d9d" : "#e6ebf2",
          side: showLat ? "#8ec5fa" : "#dfe5ee",
        }));
        label3(svg, cam, [-1.5, -4, 7], "14", { color: C.blue, size: 13 });
        label3(svg, cam, [6, -4, -1.3], "12", { color: C.blue, size: 13 });
        label3(svg, cam, [4.5, -4, 12], "10", { color: C.blue, size: 13 });
        label3(svg, cam, [13.5, 0, -0.5], "h = 8 cm", { color: C.ink, size: 13 });

        // 2D Base breakdown on right
        const M = frame(10, 415, 225);
        poly(svg, [[0, 0], [8, 0], [8, 8], [0, 14]].map(M), { fill: "#fde1e1", stroke: C.red, "stroke-width": 1.8 });
        poly(svg, [[8, 0], [12, 0], [12, 4], [8, 4]].map(M), { fill: "#fad1d1", stroke: C.red, "stroke-width": 1.8 });
        poly(svg, base.map(M), { fill: "none", stroke: C.blue, "stroke-width": 2.6 });
        label(svg, M([4, 5]), "88", C.red, 14);
        label(svg, M([10, 2]), "16", C.red, 13);
        label(svg, [515, 42], "Base = 88 + 16 = 104 cm²", C.red, 14);
        label(svg, [515, 66], "Perimeter = 14+12+4+4+4+10 = 48 cm", C.blue, 13);
        tag(svg, [515, 265], "TSA = 48×8 + 104×2 = 592 cm²", "#7035bb", 14.5);
      };
      orbit(svg, cam, draw);
      const tRow = tools([
        ["Highlight 2 Bases (208)", (on) => { showBase = on; draw(); }, true],
        ["Highlight Lateral Walls (384)", (on) => { showLat = on; draw(); }, true],
      ]);
      [0, 1].forEach((i) => tRow.children[i].classList.add("on"));
      host.append(question("Q11 (a). Composite right prism (height $8$ cm). Drag to rotate 3D and inspect bases (red) vs lateral walls (blue)!"), svg, tRow);
      draw();
    },

    // (b) 27×18 base minus 5-12-13 triangle notch & 6×4 rect notch, height 7 cm
    (host) => {
      const svg = scene(670, 305);
      const cam = camera({ yaw: -32, pitch: 30, scale: 7.2, cx: 200, cy: 185 });
      const base = [
        [0, 0], [9, 0], [9, 5], [21, 0], [27, 0],
        [27, 8], [23, 8], [23, 14], [27, 14], [27, 18], [0, 18],
      ];
      const centered = base.map(([x, y]) => [x - 13.5, y - 9]);
      let showBase = true, showLat = true;
      const draw = () => {
        clear(svg);
        drawFaces(svg, cam, prism(centered, 7, {
          top: showBase ? "#f29d9d" : "#e6ebf2",
          bottom: showBase ? "#f29d9d" : "#e6ebf2",
          side: showLat ? "#8ec5fa" : "#dfe5ee",
          sw: 1.2,
        }));
        label3(svg, cam, [-15.5, -9, 3.5], "7 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [0, 10.6, 7], "27 cm", { color: C.blue, size: 13 });

        // 2D notched base map on right
        const M = frame(7.8, 415, 225);
        poly(svg, [[0, 0], [27, 0], [27, 18], [0, 18]].map(M), { fill: "#f7f3eb", stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 3" });
        poly(svg, base.map(M), { fill: "#fde1e1", stroke: C.blue, "stroke-width": 2.4 });
        label(svg, M([13.5, 11]), "Base = 486 − 30 − 24", C.red, 12.5);
        label(svg, M([13.5, 7.5]), "= 432 cm²", C.red, 14);
        label(svg, [520, 42], "Outer rect 27×18 = 486; notches −30, −24", C.red, 12.5);
        label(svg, [520, 64], "Perimeter (blue outline) = 104 cm", C.blue, 13.5);
        tag(svg, [520, 265], "TSA = 104×7 + 432×2 = 1592 cm²", "#7035bb", 14.5);
      };
      orbit(svg, cam, draw);
      const tRow = tools([
        ["Highlight 2 Bases (864)", (on) => { showBase = on; draw(); }, true],
        ["Highlight Lateral Walls (728)", (on) => { showLat = on; draw(); }, true],
      ]);
      [0, 1].forEach((i) => tRow.children[i].classList.add("on"));
      host.append(question("Q11 (b). Notched right prism (height $7$ cm). Notice BOTH notches add extra lateral walls along the blue perimeter ($104$ cm)!"), svg, tRow);
      draw();
    },

    // (c) 18×15×4 prism with 9-12-15 triangular through-hole
    (host) => {
      const svg = scene(670, 305);
      const cam = camera({ yaw: -28, pitch: 20, scale: 9.5, cx: 190, cy: 195 });
      let showInner = true;
      const draw = () => {
        clear(svg);
        // Outer cuboid 18×15, depth 4 (y: -2..2), front/back show the 9-12-15 triangle hole!
        const outer = horizPrism([[-9, -7.5], [9, -7.5], [9, 7.5], [-9, 7.5]], 4, {
          y0: -2, front: "#f2c6c6", back: "#f2c6c6", side: "#8ec5fa", op: 0.72,
        });
        const triHole = [[-4.5, -4.5], [7.5, -4.5], [-4.5, 4.5]]; // legs 12 and 9, hyp 15!
        const tunnel = horizPrism(triHole, 4.1, {
          y0: -2.05, front: "#ffffff", back: "#ffffff", side: showInner ? "#ff5247" : "#dbe2ec", op: 0.92, stroke: showInner ? "#8c0b05" : C.line,
        });
        drawFaces(svg, cam, [...outer, ...tunnel]);
        label3(svg, cam, [0, -2, -9.2], "18 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [-11, -2, 0], "15 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [11, 0, -7.5], "4 cm", { color: C.ink, size: 13 });

        // 2D Base plan on right
        const M = frame(8.5, 435, 222);
        poly(svg, [[0, 0], [18, 0], [18, 15], [0, 15]].map(M), { fill: "#fde4e1", stroke: C.blue, "stroke-width": 2.4 });
        poly(svg, [[4, 3], [16, 3], [4, 12]].map(M), { fill: "#fff", stroke: C.red, "stroke-width": 2.4 });
        rightMark(svg, M([4, 3]), M([16, 3]), M([4, 12]), 7);
        label(svg, M([8, 6]), "Hole: 54", C.red, 12.5);
        label(svg, [520, 38], "Base = 15×18 − ½(12)(9) = 216 cm²", C.ink, 13.5);
        label(svg, [520, 62], "Outer peri = 66  +  Inner peri = 36  →  102 cm", C.red, 12.5);
        tag(svg, [520, 265], "TSA = 102×4 + 216×2 = 840 cm²", "#7035bb", 14.5);
      };
      orbit(svg, cam, draw);
      const tRow = tools([["Highlight 3 Inner Tunnel Walls (36×4 = 144)", (on) => { showInner = on; draw(); }, true]]);
      tRow.children[0].classList.add("on");
      host.append(question("Q11 (c). Rectangular prism with a right-triangular through-hole ($9, 12, 15$ cm). Don't forget the 3 red inner walls!"), svg, tRow);
      draw();
    },
  ]);
}

/* ================================================================ Q12 Right Trapezium Prism */

function q12(root) {
  return tabbed(root, ["(a) Volume", "(b) Unfold net"], [
    // (a) Live 3D resizing trapezium prism
    (host) => {
      const svg = scene(670, 295);
      const cam = camera({ yaw: -30, pitch: 24, scale: 9.5, cx: 205, cy: 205 });
      const r = roomyReadout();
      let x = 10;

      const draw = () => {
        clear(svg);
        const base = [[-8, -4], [x - 8, -4], [8, 4], [-8, 4]]; // AD=16 at y=4, BC=x at y=-4, AB=8 perpendicular!
        const vol = 48 * (x + 16);
        const ok = x === 10;
        drawFaces(svg, cam, prism(base, 12, { fill: ok ? "#c5acef" : "#a8cdf7", top: ok ? "#ab85de" : "#7cb4f5", stroke: C.line }));
        label3(svg, cam, [0, 5.2, 12], "AD = 16 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [-10.2, 0, 12], "AB = 8", { color: C.ink, size: 13 });
        label3(svg, cam, [(x - 16) / 2, -5.8, -1.6], `BC = ${x} cm`, { color: ok ? "#7035bb" : C.red, size: 14 });
        label3(svg, cam, [10.5, 4, 6], "DE = 12", { color: C.ink, size: 13 });

        S("rect", { x: 405, y: 28, width: 248, height: 235, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [529, 56], "Volume = Base Area × 12", C.ink, 14.5);
        label(svg, [529, 88], `= ½(${x} + 16) × 8 × 12`, C.line, 14);
        label(svg, [529, 118], `= 48 × (${x} + 16)`, C.line, 14);
        tag(svg, [529, 160], `= ${vol} cm³`, ok ? "#7035bb" : C.red, 17);
        label(svg, [529, 204], "Target volume = 1248 cm³", C.ink, 13.5);
        label(svg, [529, 236], ok ? "✓ Exact match: BC = 10 cm!" : "Slide BC until volume = 1248", ok ? "#7035bb" : C.grey, 13);

        r.set(
          `\\tfrac{1}{2}(${x}+16)\\times 8\\times 12 = ${vol}\\text{ cm}^3`,
          ok,
          ok ? "Book's answer: 48(x + 16) = 1248 → x + 16 = 26 → BC = 10 cm!" : `At BC = ${x} cm the volume is ${vol} cm³ (need 1248 cm³).`,
          { yes: "= 1248 cm³ (BC = 10)", no: "≠ 1248 cm³" },
        );
      };
      orbit(svg, cam, draw);
      const s = slider({ label: "Length BC = x (book: 10 cm)", min: 4, max: 16, step: 1, value: 10, fmt: (v) => `${v} cm` });
      s.on((v) => { x = v; draw(); });
      host.append(question("Q12 (a). Resize $BC = x$ on the 3D trapezium prism until its volume hits $1248\\text{ cm}^3$!"), svg, s.el, r.el);
      draw();
      return () => s.stop();
    },

    // (b) Live 3D-to-Net Unroll for TSA = 736 cm²
    (host) => {
      const svg = scene(670, 305);
      // Right trapezium with AD=16, BC=10, AB=8, CD=sqrt(6^2+8^2)=10!
      const base = [[-8, -4], [2, -4], [8, 4], [-8, 4]];
      const cam = camera({ yaw: -30, pitch: 24, scale: 8.5, cx: 225, cy: 195 });
      const r = roomyReadout();
      let unfold = 0;
      const sideText = ["10×12", "10×12", "16×12", "8×12"];

      const draw = () => {
        clear(svg);
        const targetYaw = netYaw(base);
        const proj = camera({
          yaw: cam.yaw * (1 - unfold) + targetYaw * unfold,
          pitch: cam.pitch * (1 - unfold),
          scale: 8.5 - 2.3 * unfold,
          cx: 225 - 75 * unfold,
          cy: 195 - 12 * unfold,
        });
        const faces = unroll(base, 12, unfold, unfold, {
          side: (i) => (i % 2 === 0 ? "#8ec5fa" : "#aed7fc"),
          base: "#f29d9d",
          sideText: (i) => (unfold > 0.55 ? sideText[i] : ""),
          baseText: unfold > 0.55 ? "104" : "",
        });
        drawFaces(svg, proj, faces);

        S("rect", { x: 430, y: 28, width: 222, height: 242, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [541, 56], "(b) Total Surface Area", C.ink, 15);
        label(svg, [541, 88], "2 Trapezium Bases (red):", C.red, 13.5);
        label(svg, [541, 110], "2 × 104 = 208 cm²", C.red, 14.5);
        label(svg, [541, 144], "4 Lateral Faces (blue):", C.blue, 13.5);
        label(svg, [541, 166], "(8+10+10+16) × 12 = 528 cm²", C.blue, 13.5);
        tag(svg, [541, 214], "TSA = 528 + 208 = 736 cm²", "#7035bb", 14.5);
        label(svg, [541, 252], "(Unfold to see the 44 × 12 strip!)", C.grey, 11.5);

        r.set(
          `(8 + 10 + 10 + 16)\\times 12 + 104\\times 2 = 528 + 208 = 736\\text{ cm}^2`,
          true,
          "Perimeter of trapezium = 8 + 10 + 10 + 16 = 44 cm. Unfold to see all 4 lateral rectangles line up into one 44 × 12 cm strip!",
          { yes: "book: 736 cm²" },
        );
      };
      orbit(svg, cam, draw);
      const s = slider({ label: "Unfold Trapezium Prism → Net", min: 0, max: 1, step: 0.05, value: 0, fmt: (v) => `${Math.round(v * 100)}%` });
      s.on((v) => { unfold = v; draw(); });
      host.append(question("Q12 (b). Unfold the trapezium prism into its net to see the 4 lateral walls + 2 trapezium bases!"), svg, s.el, buttonRow([["Fold 3D", () => s.set(0)], ["Unfold Net", () => s.set(1)]]), r.el);
      draw();
      return () => s.stop();
    },
  ]);
}

/* ================================================================ Q14 Wetted Surface (NO Top!) */

function q14(root) {
  const svg = scene(670, 310);
  const cam = camera({ yaw: -28, pitch: 22, scale: 9.8, cx: 200, cy: 260 });
  const r = roomyReadout();
  // Exact right-angled trapezium base: (0,0)-(9,0)-(5,3)-(0,3) -> parallel 9 & 5, perp 3, slant sqrt(4^2+3^2)=5! Area=21, Peri=22!
  const base = [[-4.5, -1.5], [4.5, -1.5], [0.5, 1.5], [-4.5, 1.5]];
  let balls = 4;
  let wetMode = true;

  const draw = () => {
    clear(svg);
    const vol = 126 + 42 * balls;
    const h = vol / 21; // 6 cm at 0 balls -> 14 cm at 4 balls!
    const wetArea = 22 * h + 21;
    const agree = wetArea > 330;

    // Water volume inside tank (highlight wetted walls & bottom in vivid teal when wetMode is ON!)
    const waterFaces = prism(base, h, {
      fill: wetMode ? "#38b2ac" : "#78bdf7",
      top: wetMode ? "#e6f5ff" : "#a3d3fa", // open water surface NOT counted in wetted surface!
      bottom: wetMode ? "#238a84" : "#5ca2f2",
      op: wetMode ? 0.82 : 0.62,
      stroke: wetMode ? "#125c57" : "#2461ab",
      sw: 1.4,
    });
    drawFaces(svg, cam, waterFaces);
    // Draw the metal balls resting at the bottom
    for (let i = 0; i < balls; i++) {
      const bx = -2.4 + (i % 3) * 1.9 + (i === 3 ? 1.0 : 0);
      const bz = i === 3 ? 2.1 : 0.9;
      const p = cam.p([bx, 0, bz]);
      S("circle", { cx: p[0], cy: p[1], r: 10.5, fill: "#d4dce6", stroke: "#4a5568", "stroke-width": 1.6 }, svg);
      S("circle", { cx: p[0] - 3, cy: p[1] - 3, r: 3, fill: "#fff", "fill-opacity": 0.7 }, svg);
    }
    wire(svg, cam, prism(base, 19.5), { color: C.line, sw: 1.6 });
    label3(svg, cam, [0, -2.6, 0], "9 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [-5.8, 0, 19.5], "3 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [-1.4, 2.5, 20.2], "5 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [3.6, 0.8, 19.5], "5 cm", { color: C.ink, size: 13 });
    label3(svg, cam, [0, 0, Math.min(16.8, h + 1.0)], wetMode ? "Open top (NOT wet!)" : `Depth = ${fmt(h)} cm`, { color: wetMode ? C.red : C.blue, size: 12 });

    // Right breakdown card
    S("rect", { x: 400, y: 24, width: 254, height: 262, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
    label(svg, [527, 50], "Base = ½(5+9)×3 = 21 cm²", C.ink, 13.5);
    label(svg, [527, 74], `Total V = 126 + ${balls}×42 = ${vol} cm³`, C.blue, 13.5);
    tag(svg, [527, 106], `(a) Depth h = ${vol} ÷ 21 = ${fmt(h)} cm`, balls === 4 ? "#7035bb" : C.blue, 14);
    seg(svg, [416, 128], [638, 128], { stroke: "#e4dccd", "stroke-width": 1.2 });
    label(svg, [527, 150], "(b) Wetted Surface (NO top!):", C.ink, 13.5);
    label(svg, [527, 174], `4 Wet Walls = (5+3+9+5) × ${fmt(h)} = ${fmt(22 * h, 0)}`, "#126b65", 13);
    label(svg, [527, 196], "+ 1 Wet Bottom = 21 cm²", "#126b65", 13);
    tag(svg, [527, 230], `Wet Area = ${fmt(wetArea, 0)} cm²`, agree ? C.red : "#7035bb", 15.5);
    label(svg, [527, 266], agree ? "> 330 cm² (Candy right)" : "< 330 cm² → Disagree with Candy!", agree ? C.red : "#7035bb", 13);

    r.set(
      `\\text{(a) } h = \\tfrac{${vol}}{21} = ${fmt(h)}\\text{ cm},\\quad \\text{(b) Wet} = 22\\times ${fmt(h)} + 21 = ${fmt(wetArea, 0)}\\text{ cm}^2`,
      balls === 4 ? true : null,
      balls === 4
        ? "Key idea: wetted surface has ONLY 1 base (the bottom) + 4 wet walls = 329 cm² < 330 cm², so Candy's claim is disagreed!"
        : `With ${balls} balls, depth is ${fmt(h)} cm and wetted surface is ${fmt(wetArea, 0)} cm².`,
      { yes: "book: 329 < 330 (Disagree)" },
    );
  };
  orbit(svg, cam, draw);
  const s = slider({ label: "Number of metal balls submerged (book: 4)", min: 0, max: 5, step: 1, value: 4, fmt: (v) => `${v} balls` });
  s.on((v) => { balls = v; draw(); });
  const tRow = tools([
    ["Highlight Wetted Shell (4 walls + 1 bottom)", (on) => { wetMode = on; draw(); }, true],
    ["Book: 4 balls", () => s.set(4)],
  ]);
  tRow.children[0].classList.add("on");
  root.append(
    question("Q14. Trapezoidal tank ($126\\text{ cm}^3$ water + 4 metal balls of $42\\text{ cm}^3$). Notice the open water surface is NOT counted in wetted area!"),
    svg, tRow, s.el, r.el,
  );
  draw();
  return () => s.stop();
}

/* ================================================================ Q17 (Challenge) Intersecting Tunnels */

function q17(root) {
  return tabbed(root, ["(a) Volume", "(b) Surface area"], [
    // (a) Interactive 3D X-Ray Cuboid with tunnel toggles + hole size slider!
    (host) => {
      const svg = scene(670, 315);
      const cam = camera({ yaw: -30, pitch: 22, scale: 8.8, cx: 205, cy: 175 });
      const r = roomyReadout();
      let sHole = 4; // book: 4 cm
      const vis = { h: true, v: true, core: true };

      const draw = () => {
        clear(svg);
        const hs = sHole / 2;
        const vBox = 4000;
        const vH = vis.h ? sHole * sHole * 25 : 0;
        const vV = vis.v ? sHole * sHole * 20 : 0;
        const vC = vis.h && vis.v && vis.core ? sHole ** 3 : 0;
        const net = vBox - vH - vV + vC;

        const faces = [
          ...box3(-12.5, -4, -10, 25, 8, 20, { fill: "#d7e2f0", op: 0.2, stroke: C.line, sw: 1.2 }),
        ];
        if (vis.h) {
          faces.push(...box3(-12.5, -hs, -hs, 12.5 - hs, sHole, sHole, { fill: "#5aa0f0", op: 0.78, stroke: "#1c579e" }));
          faces.push(...box3(hs, -hs, -hs, 12.5 - hs, sHole, sHole, { fill: "#5aa0f0", op: 0.78, stroke: "#1c579e" }));
          if (!vis.core || !vis.v) faces.push(...box3(-hs, -hs, -hs, sHole, sHole, sHole, { fill: "#5aa0f0", op: 0.78, stroke: "#1c579e" }));
        }
        if (vis.v) {
          faces.push(...box3(-hs, -hs, -10, sHole, sHole, 10 - hs, { fill: "#f2a641", op: 0.78, stroke: "#9c5b06" }));
          faces.push(...box3(-hs, -hs, hs, sHole, sHole, 10 - hs, { fill: "#f2a641", op: 0.78, stroke: "#9c5b06" }));
        }
        if (vis.h && vis.v && vis.core) {
          faces.push(...box3(-hs, -hs, -hs, sHole, sHole, sHole, { fill: "#ff3b30", top: "#ff665c", op: 0.96, stroke: "#7a0903", sw: 2 }));
        }
        drawFaces(svg, cam, faces);
        wire(svg, cam, box3(-12.5, -4, -10, 25, 8, 20), { color: C.line, sw: 1.6 });
        label3(svg, cam, [0, -4.5, -11.6], "25 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [-14.2, -4, 0], "20 cm", { color: C.ink, size: 13 });
        label3(svg, cam, [14.2, 0, -10.5], "8 cm", { color: C.ink, size: 13 });

        S("rect", { x: 416, y: 20, width: 238, height: 274, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [535, 48], "Inclusion-Exclusion", C.ink, 15);
        label(svg, [535, 80], "Whole cuboid:  +4000 cm³", C.line, 13.5);
        label(svg, [535, 108], `Horiz hole:  −${sHole}²×25 = −${vH}`, vis.h ? C.blue : C.grey, 13.5);
        label(svg, [535, 136], `Vert hole:   −${sHole}²×20 = −${vV}`, vis.v ? "#b36b00" : C.grey, 13.5);
        label(svg, [535, 166], `Red overlap: +${sHole}³ = +${vC}`, vC > 0 ? C.red : C.grey, 13.5);
        tag(svg, [535, 214], `Volume = ${net} cm³`, sHole === 4 && vC > 0 ? "#7035bb" : C.ink, 16);
        label(svg, [535, 256], "(Rotate 3D to see glowing red cube!)", C.grey, 11.5);

        r.set(
          `4000 - ${vH} - ${vV} + ${vC} = ${net}\\text{ cm}^3`,
          sHole === 4 && vis.h && vis.v && vis.core,
          "Toggle the two holes and the glowing red overlap cube: subtracting both tunnels removes the centre cube TWICE, so add it back once!",
          { yes: "book: 3344 cm³", no: "check overlap!" },
        );
      };
      orbit(svg, cam, draw);

      const tRow = tools([
        ["Horiz Tunnel", (on) => { vis.h = on; draw(); }, true],
        ["Vert Tunnel", (on) => { vis.v = on; draw(); }, true],
        ["Add Back Red Overlap Cube", (on) => { vis.core = on; draw(); }, true],
      ]);
      [0, 1, 2].forEach((i) => tRow.children[i].classList.add("on"));

      const sSz = slider({ label: "Square hole side (book: 4 cm)", min: 2, max: 6, step: 1, value: 4, play: false, fmt: (v) => `${v} cm` });
      sSz.on((v) => { sHole = v; draw(); });

      host.append(
        question("Q17 (a). Toggle the two intersecting holes, rotate in 3D, and see why the centre $4\\times 4\\times 4$ red cube must be added back!"),
        tRow, svg, sSz.el, r.el,
      );
      draw();
      return () => sSz.stop();
    },

    // (b) Exploded Inner Cross-Tunnel ① ② ③ + Outer Faces
    (host) => {
      const svg = scene(670, 320);
      const cam = camera({ yaw: -28, pitch: 20, scale: 9.2, cx: 205, cy: 175 });
      const r = roomyReadout();
      let show = { arm1: true, arm2: true, mid3: true };

      const draw = () => {
        clear(svg);
        const faces = [];
        // Helper to push ONLY the open-ended tunnel walls (no end-caps!) for an axis-aligned arm
        const hArm = (x0, len, col, txt) => {
          const x1 = x0 + len;
          // 4 walls: front (y=-2), back (y=2), bottom (z=-2), top (z=2)
          faces.push(
            { pts: [[x0, -2, -2], [x1, -2, -2], [x1, -2, 2], [x0, -2, 2]], fill: col, stroke: "#1b4e8a", sw: 1.4, text: txt, textColor: "#fff" },
            { pts: [[x0, 2, -2], [x0, 2, 2], [x1, 2, 2], [x1, 2, -2]], fill: col, stroke: "#1b4e8a", sw: 1.4 },
            { pts: [[x0, -2, 2], [x1, -2, 2], [x1, 2, 2], [x0, 2, 2]], fill: col, stroke: "#1b4e8a", sw: 1.4 },
            { pts: [[x0, -2, -2], [x0, 2, -2], [x1, 2, -2], [x1, -2, -2]], fill: col, stroke: "#1b4e8a", sw: 1.4 },
          );
        };
        const vArm = (z0, len, col, txt) => {
          const z1 = z0 + len;
          // 4 walls: front (y=-2), back (y=2), left (x=-2), right (x=2)
          faces.push(
            { pts: [[-2, -2, z0], [2, -2, z0], [2, -2, z1], [-2, -2, z1]], fill: col, stroke: "#8f5106", sw: 1.4, text: txt, textColor: "#fff" },
            { pts: [[-2, 2, z0], [-2, 2, z1], [2, 2, z1], [2, 2, z0]], fill: col, stroke: "#8f5106", sw: 1.4 },
            { pts: [[-2, -2, z0], [-2, -2, z1], [-2, 2, z1], [-2, 2, z0]], fill: col, stroke: "#8f5106", sw: 1.4 },
            { pts: [[2, -2, z0], [2, 2, z0], [2, 2, z1], [2, -2, z1]], fill: col, stroke: "#8f5106", sw: 1.4 },
          );
        };

        if (show.arm1) {
          hArm(-12.5, 10.5, "#5aa0f0", "①");
          hArm(2, 10.5, "#5aa0f0", "①");
        }
        if (show.arm2) {
          vArm(-10, 8, "#f2a641", "②");
          vArm(2, 8, "#f2a641", "②");
        }
        if (show.mid3) {
          // ONLY front & back walls exist at junction ③! Left/right/top/bottom are open passages!
          faces.push(
            { pts: [[-2, -2, -2], [2, -2, -2], [2, -2, 2], [-2, -2, 2]], fill: "#ef5350", stroke: "#8c0b05", sw: 1.8, text: "③", textColor: "#fff" },
            { pts: [[-2, 2, -2], [-2, 2, 2], [2, 2, 2], [2, 2, -2]], fill: "#ef5350", stroke: "#8c0b05", sw: 1.8, text: "③", textColor: "#fff" },
          );
        }
        drawFaces(svg, cam, faces);
        wire(svg, cam, box3(-12.5, -4, -10, 25, 8, 20), { color: "#b5bcc8", sw: 1.1 });

        const a1 = show.arm1 ? 336 : 0;
        const a2 = show.arm2 ? 256 : 0;
        const a3 = show.mid3 ? 32 : 0;
        const inner = a1 + a2 + a3;
        const total = 1656 + inner;

        S("rect", { x: 405, y: 18, width: 250, height: 282, rx: 12, fill: "#fff", stroke: "#e4dccd" }, svg);
        label(svg, [530, 44], "Outer Faces (minus 4 holes):", C.ink, 13.5);
        label(svg, [530, 66], "2(25+20)×8 + 2(500) − 4(16) = 1656", C.line, 12.5);
        seg(svg, [420, 84], [640, 84], { stroke: "#e4dccd", "stroke-width": 1.2 });
        label(svg, [530, 104], "Inner Cross-Tunnel Walls:", C.ink, 13.5);
        label(svg, [422, 130], `① Horiz arms: 4×4×(25−4) = ${a1}`, show.arm1 ? C.blue : C.grey, 12.5, { "text-anchor": "start" });
        label(svg, [422, 154], `② Vert arms:  4×4×(20−4) = ${a2}`, show.arm2 ? "#b36b00" : C.grey, 12.5, { "text-anchor": "start" });
        label(svg, [422, 178], `③ Centre (2 faces ONLY!): = ${a3}`, show.mid3 ? C.red : C.grey, 12.5, { "text-anchor": "start" });
        label(svg, [530, 208], `Inner total = ${inner} cm²`, C.ink, 14);
        tag(svg, [530, 240], `All = ${total} cm²  →  $${fmt(total * 0.5, 0)}`, inner === 624 ? "#7035bb" : C.amber, 15);
        label(svg, [530, 278], "(Rotate 3D to see ③ has only 2 walls!)", C.grey, 11.5);

        r.set(
          `\\text{Inner} = ${a1} + ${a2} + ${a3} = ${inner},\\quad \\text{Cost} = \\$0.5\\times(1656 + ${inner}) = \\$${fmt(total * 0.5, 0)}`,
          inner === 624,
          inner === 624
            ? "Look inside junction ③: left, right, top, bottom are OPEN tunnels, so ONLY the front & back 4×4 squares (32 cm²) get painted! Total cost = $1140."
            : "Toggle ①, ②, ③ to isolate each part of the cross-shaped inner tunnel!",
          { yes: "book: $1140", no: "partial inner walls" },
        );
      };
      orbit(svg, cam, draw);

      const tRow = tools([
        ["① Horizontal Arms (336)", (on) => { show.arm1 = on; draw(); }, true],
        ["② Vertical Arms (256)", (on) => { show.arm2 = on; draw(); }, true],
        ["③ Centre Front & Back (32)", (on) => { show.mid3 = on; draw(); }, true],
      ]);
      [0, 1, 2].forEach((i) => tRow.children[i].classList.add("on"));

      host.append(
        question("Q17 (b). Isolated 3D view of the inner cross-tunnel (①, ②, ③). Rotate it to see why centre ③ has ONLY 2 painted walls!"),
        svg, tRow, r.el,
      );
      draw();
    },
  ]);
}

const REGISTRY = { q5, q6, q8, q11, q12, q14, q17 };

let stopGraphic = () => {};

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root, part) {
  stopGraphic();
  stopGraphic = REGISTRY[id]?.(root, part) || (() => {});
}
