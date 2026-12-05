/**
 * Direct-manipulation interactive labs for JM07 (A) Areas and Volumes I (Splitting & Filling).
 * Covers all 10 diamond-marked questions: Q2, Q4, Q6, Q11, Q14, Q17, Q18, Q19, Q23, Q24.
 * Every tool uses direct canvas interaction (draggable pieces, orange handles, clickable cuts/regions,
 * live sliders) paired with a clean side calculation panel so labels never overlap.
 */

import { C, S, T, H, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";
import {
  tabbed, tools, frame, poly, seg, letter, label, tag,
  rightMark, dim, mid, dragPoint, knob, hatch, svgPoint,
} from "../../engine/widgets/story.js";

function roomyReadout() {
  const r = readout();
  r.el.querySelector(".g-expr").style.padding = "4px 0";
  return r;
}

/** Point-in-polygon test (2D screen pixels). */
function inPoly(p, vs) {
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const [xi, yi] = vs[i], [xj, yj] = vs[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Distance from point P to segment AB (pixels). */
function distSeg(P, A, B) {
  const dx = B[0] - A[0], dy = B[1] - A[1];
  const l2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / l2));
  return Math.hypot(P[0] - (A[0] + t * dx), P[1] - (A[1] + t * dy));
}

/** Clean right-hand calculation card inside an SVG (x0..x0+w). */
function calcCard(svg, x0, y0, w, h, title, rows, totalText, totalColor = C.green) {
  S("rect", { x: x0, y: y0, width: w, height: h, rx: 12, fill: "#fff", stroke: "#e4dccd", "stroke-width": 1.4 }, svg);
  label(svg, [x0 + w / 2, y0 + 24], title, C.ink, 14.5);
  seg(svg, [x0 + 14, y0 + 40], [x0 + w - 14, y0 + 40], { stroke: "#ece4d6", "stroke-width": 1.2 });
  let cy = y0 + 62;
  for (const row of rows) {
    if (row.active) {
      S("rect", { x: x0 + 8, y: cy - 15, width: w - 16, height: row.sub ? 42 : 26, rx: 7, fill: row.bg || "#f3f7ff", stroke: row.color, "stroke-width": 1.2 }, svg);
    }
    label(svg, [x0 + w / 2, cy], row.head, row.color || C.line, 13.5);
    if (row.sub) {
      cy += 20;
      label(svg, [x0 + w / 2, cy], row.sub, C.line, 13);
    }
    cy += 28;
  }
  if (totalText) {
    tag(svg, [x0 + w / 2, y0 + h - 24], totalText, totalColor, 15);
  }
}

/** Interactive drag-any-piece handler on an SVG. `pieces()` returns [{ id, ptsPx, onDrag(dx,dy), onClick() }]. */
function interactPieces(svg, getPieces, onCutLine) {
  svg.classList.add("g-drag");
  svg.addEventListener("pointerdown", (e) => {
    const p0 = svgPoint(svg, e);
    if (onCutLine && onCutLine(p0)) return;
    const list = getPieces();
    const hit = [...list].reverse().find((it) => inPoly(p0, it.ptsPx));
    if (!hit) return;
    e.preventDefault();
    svg.setPointerCapture(e.pointerId);
    let last = p0;
    let moved = false;
    const move = (ev) => {
      const p = svgPoint(svg, ev);
      const dx = p[0] - last[0], dy = p[1] - last[1];
      if (Math.hypot(p[0] - p0[0], p[1] - p0[1]) > 4) moved = true;
      last = p;
      hit.onDrag?.(dx, dy);
    };
    const up = () => {
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerup", up);
      svg.removeEventListener("pointercancel", up);
      if (!moved) hit.onClick?.();
    };
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", up);
  });
}

/* ================================================================ Q2 (a)-(d) Interactive Cut & Drag Lab */

function makeSplitLab(host, cfg) {
  const svg = scene(670, 305);
  const r = roomyReadout();
  let sep = 0.7; // start slightly separated so students immediately see the split & can drag!
  let sel = -1;
  const userOff = cfg.pieces.map(() => [0, 0]);
  let param = cfg.param ? cfg.param.book : null;

  const sSep = slider({
    label: "Cut & separate pieces (or drag pieces on canvas!)",
    min: 0, max: 1, step: 0.05, value: sep, play: false,
    fmt: (v) => (v === 0 ? "Joined" : `${Math.round(v * 100)}%`),
  });

  const curPieces = () => cfg.pieces.map((pc, i) => {
    const g = cfg.geom(param);
    const basePts = pc.pts(g);
    const dir = pc.dir;
    const ox = dir[0] * sep * 26 + userOff[i][0];
    const oy = dir[1] * sep * 26 + userOff[i][1];
    const ptsPx = basePts.map((pt) => {
      const q = cfg.M(pt);
      return [q[0] + ox, q[1] + oy];
    });
    return { pc, i, g, ptsPx, ox, oy };
  });

  const draw = () => {
    clear(svg);
    const items = curPieces();
    const g = items[0].g;
    const isSplit = sep > 0.04 || userOff.some((o) => Math.hypot(o[0], o[1]) > 3);

    // Optional background reference lines when joined
    cfg.under?.(svg, cfg.M, g, isSplit);

    for (const { pc, i, ptsPx, ox, oy } of items) {
      const active = sel === i;
      poly(svg, ptsPx, {
        fill: pc.fill,
        "fill-opacity": isSplit ? (active ? 0.95 : 0.8) : 0.45,
        stroke: active ? pc.color : C.line,
        "stroke-width": active ? 3.2 : 2.2,
      });
      const sh = (pt) => { const q = cfg.M(pt); return [q[0] + ox, q[1] + oy]; };
      pc.decor?.(svg, sh, g, isSplit, active);
      if (isSplit) {
        const c = sh(pc.center(g));
        tag(svg, c, `${fmt(pc.area(g))} cm²`, pc.color, 13.5);
      }
    }

    // Pulsing scissors cut line when joined
    if (!isSplit) {
      for (const [p, q] of g.cuts) {
        seg(svg, cfg.M(p), cfg.M(q), { stroke: C.red, "stroke-width": 3, "stroke-dasharray": "7 5" });
      }
      label(svg, cfg.cutHintPos, "✂ Click line or drag pieces to split!", C.red, 12.5);
    }

    const total = items.reduce((a, { pc }) => a + pc.area(g), 0);
    calcCard(
      svg, 424, 18, 232, 268,
      "Click / Drag Any Piece",
      items.map(({ pc, i }) => ({
        head: pc.title(g),
        sub: `${pc.formula(g)} = ${fmt(pc.area(g))} cm²`,
        color: pc.color,
        active: sel === i,
      })),
      `Total = ${fmt(total)} cm²`,
      param == null || param === cfg.param.book ? C.green : C.ink,
    );

    const ok = param == null || param === cfg.param.book;
    r.set(
      cfg.tex(g, total),
      ok ? true : null,
      sel >= 0 ? items[sel].pc.explain(g) : "Click any colored piece to highlight its base & height, or drag the pieces around the canvas!",
      { yes: "book's answer" },
    );
  };

  interactPieces(
    svg,
    () => curPieces().map(({ i, ptsPx }) => ({
      id: i,
      ptsPx,
      onDrag(dx, dy) {
        if (sep === 0) { sep = 0.25; sSep.set(0.25); }
        userOff[i][0] += dx;
        userOff[i][1] += dy;
        sel = i;
        draw();
      },
      onClick() {
        if (sep === 0 && userOff.every((o) => Math.hypot(o[0], o[1]) < 3)) {
          sSep.set(0.75);
        }
        sel = sel === i ? -1 : i;
        draw();
      },
    })),
    (p0) => {
      const g = cfg.geom(param);
      if (sep === 0 && g.cuts.some(([a, b]) => distSeg(p0, cfg.M(a), cfg.M(b)) < 14)) {
        sSep.set(0.8);
        return true;
      }
      return false;
    },
  );

  sSep.on((v) => {
    sep = v;
    if (v === 0) userOff.forEach((o) => { o[0] = 0; o[1] = 0; });
    draw();
  });

  const els = [question(cfg.q), svg, sSep.el];
  let sParam = null;
  if (cfg.param) {
    sParam = slider({ label: cfg.param.label, min: cfg.param.min, max: cfg.param.max, step: cfg.param.step, value: cfg.param.book, play: false, fmt: cfg.param.fmt });
    sParam.on((v) => { param = v; draw(); });
    els.push(sParam.el);
  }
  els.push(
    buttonRow([
      ["✂ Split Apart", () => { userOff.forEach((o) => { o[0] = 0; o[1] = 0; }); sSep.set(0.85); }],
      ["Snap Together", () => { userOff.forEach((o) => { o[0] = 0; o[1] = 0; }); sel = -1; sSep.set(0); if (sParam) sParam.set(cfg.param.book); }],
    ]),
    r.el,
  );
  host.append(...els);
  draw();
  return () => { sSep.stop(); sParam?.stop(); };
}

function q2(root) {
  return tabbed(root, ["(a) 166 cm²", "(b) 144 cm²", "(c) 29 cm²", "(d) 76 cm²"], [
    // (a) Parallelogram ABEF + Trapezium BCDE (with live ED width slider too!)
    (host) => makeSplitLab(host, {
      q: "Q2 (a). Drag the pieces apart (or click a piece) to split polygon $ABCDEF$ along $BE$ into a parallelogram and a trapezium.",
      M: frame(13.2, 68, 238),
      cutHintPos: [200, 286],
      param: { label: "Width ED of trapezium (book: 11 cm)", min: 8, max: 14, step: 1, book: 11, fmt: (v) => `${v} cm` },
      geom: (w) => ({
        w,
        F: [0, 3.5], A: [0, 11.5], B: [7, 8], E: [7, 0], D: [7 + w, 2.5], C: [7 + w, 14.5],
        F0: [0, 0], D0: [7 + w, 0],
        cuts: [[[7, 8], [7, 0]]],
      }),
      under(svg, M, g, split) {
        if (split) return;
        seg(svg, M(g.F0), M(g.D0), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        seg(svg, M(g.F), M(g.F0), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        seg(svg, M(g.D), M(g.D0), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
      },
      pieces: [
        {
          dir: [-0.8, 0], fill: C.blueSoft, color: C.blue,
          pts: (g) => [g.A, g.B, g.E, g.F],
          center: () => [3.5, 6.2],
          area: () => 56,
          title: () => "Parallelogram ABEF",
          formula: () => "8 × 7",
          explain: () => "Parallelogram ABEF: base AF = BE = 8 cm, perpendicular width = 7 cm → 8 × 7 = 56 cm².",
          decor(svg, sh, g, split) {
            letter(svg, sh(g.A), "A", -12, -4);
            letter(svg, sh(g.F), "F", -12, 4);
            if (!split) { letter(svg, sh(g.B), "B", 0, -13); letter(svg, sh(g.E), "E", 0, 14); }
            label(svg, sh([0, 7.5]), "8 cm", C.blue, 13, { "text-anchor": "end", dx: -8 });
            dim(svg, sh(g.F0), sh(g.E), "7 cm", { off: 18, color: C.blue, size: 13 });
          },
        },
        {
          dir: [0.8, 0], fill: C.amberSoft, color: "#b36b00",
          pts: (g) => [g.B, g.C, g.D, g.E],
          center: (g) => [7 + g.w * 0.52, 7.2],
          area: (g) => 0.5 * (8 + 12) * g.w,
          title: () => "Trapezium BCDE",
          formula: (g) => `½(8 + 12) × ${g.w}`,
          explain: (g) => `Trapezium BCDE: parallel vertical sides 8 cm & 12 cm, perpendicular width ${g.w} cm → ${10 * g.w} cm².`,
          decor(svg, sh, g) {
            seg(svg, sh(g.B), sh(g.E), { stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "5 4" });
            rightMark(svg, sh(g.E), sh(g.D0), sh(g.B), 8);
            letter(svg, sh(g.C), "C", 12, -4);
            letter(svg, sh(g.D), "D", 12, 4);
            label(svg, sh([7 + g.w, 8.5]), "12 cm", "#b36b00", 13, { "text-anchor": "start", dx: 8 });
            dim(svg, sh(g.E), sh(g.D0), `${g.w} cm`, { off: 18, color: "#b36b00", size: 13 });
          },
        },
      ],
      tex: (g, tot) => `8\\times 7 + \\tfrac{1}{2}(8+12)\\times ${g.w} = 56 + ${10 * g.w} = ${fmt(tot)}\\text{ cm}^2`,
    }),

    // (b) Two trapeziums FABE + CDEB
    (host) => makeSplitLab(host, {
      q: "Q2 (b). Drag the two trapeziums apart! Central height $BE = 3 + 12 = 15$ cm is shared by both.",
      M: frame(13.5, 130, 250),
      cutHintPos: [220, 286],
      geom: () => ({
        A: [0, 6], F: [0, 12], E: [8, 15], D: [13, 12], C: [13, 3], B: [8, 0], G: [8, 12],
        cuts: [[[8, 15], [8, 0]]],
      }),
      pieces: [
        {
          dir: [-0.95, 0], fill: C.blueSoft, color: C.blue,
          pts: (g) => [g.F, g.A, g.B, g.E],
          center: () => [3.8, 7.2],
          area: () => 84,
          title: () => "Trapezium FABE",
          formula: () => "½(6 + 15) × 8",
          explain: () => "Left trapezium FABE: parallel sides AF = 6 cm and BE = 15 cm, perpendicular width = 8 cm → 84 cm².",
          decor(svg, sh, g, split) {
            seg(svg, sh(g.F), sh(g.G), { stroke: C.blue, "stroke-width": 1.4, "stroke-dasharray": "4 3" });
            rightMark(svg, sh(g.G), sh(g.F), sh(g.B), 7);
            letter(svg, sh(g.F), "F", -12, -2);
            letter(svg, sh(g.A), "A", -12, 4);
            if (!split) { letter(svg, sh(g.E), "E", 0, -13); letter(svg, sh(g.B), "B", 0, 14); }
            dim(svg, sh(g.A), sh(g.F), "6 cm", { off: -16, color: C.blue, size: 12.5 });
            label(svg, sh([4, 12.9]), "8 cm", C.blue, 12.5);
          },
        },
        {
          dir: [0.95, 0], fill: C.amberSoft, color: "#b36b00",
          pts: (g) => [g.E, g.B, g.C, g.D],
          center: () => [10.6, 7.2],
          area: () => 60,
          title: () => "Trapezium CDEB",
          formula: () => "½(15 + 9) × 5",
          explain: () => "Right trapezium CDEB: parallel sides BE = 15 cm and CD = 9 cm, perpendicular width = 5 cm → 60 cm².",
          decor(svg, sh, g) {
            seg(svg, sh(g.B), sh(g.E), { stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "5 4" });
            seg(svg, sh(g.G), sh(g.D), { stroke: "#b36b00", "stroke-width": 1.4, "stroke-dasharray": "4 3" });
            rightMark(svg, sh(g.G), sh(g.D), sh(g.E), 7);
            letter(svg, sh(g.D), "D", 12, -2);
            letter(svg, sh(g.C), "C", 12, 4);
            dim(svg, sh(g.D), sh(g.C), "9 cm", { off: -16, color: "#b36b00", size: 12.5 });
            label(svg, sh([10.5, 12.9]), "5 cm", "#b36b00", 12.5);
          },
        },
      ],
      tex: (_, tot) => `\\tfrac{1}{2}(6+15)\\times 8 + \\tfrac{1}{2}(15+9)\\times 5 = 84 + 60 = ${fmt(tot)}\\text{ cm}^2`,
    }),

    // (c) Rectangle ABCD + Trapezium DEFG
    (host) => makeSplitLab(host, {
      q: "Q2 (c). Extend $AG$ across to $D$ ($GD = 7 - 5 = 2$ cm). Drag the rectangle and trapezium apart!",
      M: frame(25, 115, 245),
      cutHintPos: [210, 286],
      geom: () => ({
        B: [0, 7], C: [7, 7], D: [7, 5], A: [0, 5], G: [5, 5], F: [1, 0], E: [5, 0],
        cuts: [[[5, 5], [7, 5]]],
      }),
      pieces: [
        {
          dir: [0, -0.85], fill: C.blueSoft, color: C.blue,
          pts: (g) => [g.A, g.B, g.C, g.D],
          center: () => [3.5, 6.0],
          area: () => 14,
          title: () => "Rectangle ABCD",
          formula: () => "2 × 7",
          explain: () => "Top rectangle ABCD has height 2 cm and length 7 cm → 2 × 7 = 14 cm².",
          decor(svg, sh, g) {
            rightMark(svg, sh(g.B), sh(g.A), sh(g.C), 8);
            rightMark(svg, sh(g.C), sh(g.B), sh(g.D), 8);
            letter(svg, sh(g.B), "B", -12, -4);
            letter(svg, sh(g.C), "C", 12, -4);
            letter(svg, sh(g.A), "A", -12, 6);
            dim(svg, sh(g.B), sh(g.C), "7 cm", { off: -14, color: C.blue, size: 12.5 });
            dim(svg, sh(g.A), sh(g.B), "2 cm", { off: -14, color: C.blue, size: 12.5 });
          },
        },
        {
          dir: [0, 0.75], fill: C.amberSoft, color: "#b36b00",
          pts: (g) => [g.G, g.D, g.E, g.F],
          center: () => [4.3, 2.2],
          area: () => 15,
          title: () => "Trapezium DEFG",
          formula: () => "½(2 + 4) × 5",
          explain: () => "Since BC = 7 cm and AG = 5 cm, top base GD = 7 − 5 = 2 cm. With FE = 4 cm and height 5 cm → 15 cm².",
          decor(svg, sh, g, split) {
            seg(svg, sh(g.G), sh(g.D), { stroke: C.red, "stroke-width": 2.4, "stroke-dasharray": "5 4" });
            letter(svg, sh(g.F), "F", -12, 6);
            letter(svg, sh(g.E), "E", 12, 6);
            if (split) label(svg, sh([6, 5.55]), "2 cm", C.red, 12.5);
            dim(svg, sh(g.F), sh(g.E), "4 cm", { off: 16, color: "#b36b00", size: 12.5 });
            dim(svg, sh([7.5, 5]), sh([7.5, 0]), "5 cm", { off: -14, color: "#b36b00", size: 12.5 });
          },
        },
      ],
      tex: (_, tot) => `2\\times 7 + \\tfrac{1}{2}(2+4)\\times 5 = 14 + 15 = ${fmt(tot)}\\text{ cm}^2`,
    }),

    // (d) Triangle ABC + Trapezium ACDF + Triangle DEF
    (host) => makeSplitLab(host, {
      q: "Q2 (d). Drag the three vertical slices ($\\triangle ABC$, trapezium $ACDF$, $\\triangle DEF$) apart!",
      M: frame(18.5, 65, 240),
      cutHintPos: [210, 286],
      geom: () => ({
        B: [0, 0], C: [4, 0], D: [8, 0], E: [16, 0], A: [4, 10], F: [8, 6],
        cuts: [[[4, 10], [4, 0]], [[8, 6], [8, 0]]],
      }),
      pieces: [
        {
          dir: [-1.0, 0], fill: C.blueSoft, color: C.blue,
          pts: (g) => [g.B, g.C, g.A],
          center: () => [2.5, 3.0],
          area: () => 20,
          title: () => "Triangle ABC",
          formula: () => "½ × 4 × 10",
          explain: () => "Right triangle ABC has base BC = 4 cm and height AC = 10 cm → 20 cm².",
          decor(svg, sh, g) {
            rightMark(svg, sh(g.C), sh(g.B), sh(g.A), 7);
            letter(svg, sh(g.B), "B", -11, 6);
            letter(svg, sh(g.A), "A", 0, -13);
            dim(svg, sh(g.B), sh(g.C), "4 cm", { off: 16, color: C.blue, size: 12 });
          },
        },
        {
          dir: [0, -0.4], fill: C.amberSoft, color: "#b36b00",
          pts: (g) => [g.C, g.D, g.F, g.A],
          center: () => [6.0, 4.0],
          area: () => 32,
          title: () => "Trapezium ACDF",
          formula: () => "½(6 + 10) × 4",
          explain: () => "Trapezium ACDF has parallel vertical heights 10 cm and 6 cm, width CD = 4 cm → 32 cm².",
          decor(svg, sh, g) {
            rightMark(svg, sh(g.C), sh(g.D), sh(g.A), 7);
            dim(svg, sh(g.C), sh(g.D), "4 cm", { off: 16, color: "#b36b00", size: 12 });
            label(svg, sh([4, 7.6]), "10", C.red, 12, { "text-anchor": "end", dx: -5 });
          },
        },
        {
          dir: [1.0, 0], fill: C.greenSoft, color: C.green,
          pts: (g) => [g.D, g.E, g.F],
          center: () => [10.6, 2.0],
          area: () => 24,
          title: () => "Triangle DEF",
          formula: () => "½ × 8 × 6",
          explain: () => "Right triangle DEF has base DE = 8 cm and height FD = 6 cm → 24 cm².",
          decor(svg, sh, g) {
            rightMark(svg, sh(g.D), sh(g.E), sh(g.F), 7);
            letter(svg, sh(g.E), "E", 11, 6);
            letter(svg, sh(g.F), "F", 10, -8);
            dim(svg, sh(g.D), sh(g.E), "8 cm", { off: 16, color: C.green, size: 12 });
            label(svg, sh([8, 4.3]), "6", C.red, 12, { "text-anchor": "start", dx: 6 });
          },
        },
      ],
      tex: (_, tot) => `20 + 32 + 24 = ${fmt(tot)}\\text{ cm}^2`,
    }),
  ]);
}

/* ================================================================ Q4 (a)-(d) Interactive Drag-Out Cutaway Lab */

function makeFillLab(host, cfg) {
  const svg = scene(670, 305);
  const r = roomyReadout();
  // `out[i]` in [0..1]: 0 = inside (completed big shape!), 1 = pulled out (subtracted!)
  const out = cfg.cuts.map(() => 1);
  let extra = cfg.extra ? cfg.extra.init : null;

  const sPeel = slider({
    label: "Fill in (0%) ↔ Pull out cut-out pieces (100%)",
    min: 0, max: 1, step: 0.05, value: 1, play: false,
    fmt: (v) => (v === 0 ? "Filled whole shape" : v === 1 ? "Cut-out removed" : `${Math.round(v * 100)}%`),
  });

  const draw = () => {
    clear(svg);
    const g = cfg.geom(extra);
    // Shaded region always stays in place
    cfg.drawShaded(svg, cfg.M, g, out);

    // Draggable cut-out pieces
    cfg.cuts.forEach((c, i) => {
      const t = out[i];
      const d = [c.pull[0] * t, c.pull[1] * t];
      const sh = (pt) => cfg.M([pt[0] + d[0], pt[1] + d[1]]);
      const ptsPx = c.pts(g).map(sh);
      poly(svg, ptsPx, {
        fill: hatch(svg, c.color),
        stroke: c.color,
        "stroke-width": 2,
        "stroke-dasharray": t < 0.1 ? "5 4" : null,
      });
      c.decor?.(svg, sh, g, t);
      const cen = sh(c.center(g));
      knob(svg, cen, c.color);
    });

    const wholeArea = cfg.wholeArea(g);
    const subArea = cfg.cuts.reduce((a, c, i) => a + (out[i] > 0.25 ? c.area(g) : 0), 0);
    const shown = wholeArea - subArea;
    const allOut = out.every((v) => v > 0.85);

    calcCard(
      svg, 424, 18, 232, 268,
      "Filling Method",
      [
        { head: cfg.wholeTitle, sub: `${cfg.wholeFormula(g)} = ${fmt(wholeArea)} cm²`, color: C.ink, active: out.every((v) => v < 0.2) },
        ...cfg.cuts.map((c, i) => ({
          head: `− ${c.title}`,
          sub: `${c.formula(g)} = −${fmt(c.area(g))} cm²`,
          color: c.color,
          bg: "#fff5f5",
          active: out[i] > 0.25,
        })),
      ],
      allOut ? `Shaded = ${fmt(wholeArea - cfg.cuts.reduce((a, c) => a + c.area(g), 0))} cm²` : `Current = ${fmt(shown)} cm²`,
      allOut ? C.green : C.ink,
    );

    r.set(
      cfg.tex(g),
      allOut ? true : null,
      allOut
        ? "Drag the orange handle back into the figure to see the completed whole shape, or pull it out to subtract!"
        : "Whole shape completed! Now drag the orange dot OUT (or click it) to subtract the unshaded part.",
      { yes: "book's answer" },
    );
  };

  // Drag or click any cut-out piece's orange handle (or polygon) directly!
  svg.classList.add("g-drag");
  svg.addEventListener("pointerdown", (e) => {
    const p0 = svgPoint(svg, e);
    const g = cfg.geom(extra);
    // Optional extra draggable point (e.g. point E in Q4d!)
    if (cfg.extra) {
      const ep = cfg.M(cfg.extra.pos(g));
      if (Math.hypot(p0[0] - ep[0], p0[1] - ep[1]) < 22) {
        e.preventDefault();
        svg.setPointerCapture(e.pointerId);
        const move = (ev) => { extra = cfg.extra.fromPx(svgPoint(svg, ev)); draw(); };
        const up = () => { svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerup", up); };
        svg.addEventListener("pointermove", move);
        svg.addEventListener("pointerup", up);
        return;
      }
    }
    const idx = cfg.cuts.findIndex((c, i) => {
      const d = [c.pull[0] * out[i], c.pull[1] * out[i]];
      const ptsPx = c.pts(g).map((pt) => cfg.M([pt[0] + d[0], pt[1] + d[1]]));
      const cen = cfg.M([c.center(g)[0] + d[0], c.center(g)[1] + d[1]]);
      return Math.hypot(p0[0] - cen[0], p0[1] - cen[1]) < 24 || inPoly(p0, ptsPx);
    });
    if (idx < 0) return;
    e.preventDefault();
    svg.setPointerCapture(e.pointerId);
    const c = cfg.cuts[idx];
    const startC = cfg.M(c.center(g));
    const endC = cfg.M([c.center(g)[0] + c.pull[0], c.center(g)[1] + c.pull[1]]);
    const vx = endC[0] - startC[0], vy = endC[1] - startC[1], v2 = vx * vx + vy * vy || 1;
    let moved = false;
    const move = (ev) => {
      const p = svgPoint(svg, ev);
      if (Math.hypot(p[0] - p0[0], p[1] - p0[1]) > 4) moved = true;
      out[idx] = Math.max(0, Math.min(1, ((p[0] - startC[0]) * vx + (p[1] - startC[1]) * vy) / v2));
      draw();
    };
    const up = () => {
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerup", up);
      if (!moved) { out[idx] = out[idx] > 0.5 ? 0 : 1; draw(); }
    };
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerup", up);
  });

  sPeel.on((v) => { out.fill(v); draw(); });

  host.append(
    question(cfg.q),
    svg,
    sPeel.el,
    buttonRow([
      ["Fill In Whole Shape", () => sPeel.set(0)],
      ["Pull Out Cut-Out (Subtract)", () => { if (cfg.extra) extra = cfg.extra.init; sPeel.set(1); }],
    ]),
    r.el,
  );
  draw();
  return () => sPeel.stop();
}

function q4(root) {
  return tabbed(root, ["(a) 50 cm²", "(b) 39 cm²", "(c) 69 cm²", "(d) 216 cm²"], [
    // (a) Big triangle ABD - corner CDE
    (host) => makeFillLab(host, {
      q: "Q4 (a). Drag the red corner $\\triangle CDE$ IN to complete big $\\triangle ABD$, then drag it OUT to subtract!",
      M: frame(17.2, 74, 246),
      geom: () => ({ A: [0, 8], C: [11, 8], D: [14, 8], B: [5.5, 0], E: [9.75, 4] }),
      drawShaded(svg, M, g) {
        poly(svg, [g.A, g.C, g.E, g.B].map(M), { fill: C.greenSoft, stroke: C.line, "stroke-width": 2.2 });
        seg(svg, M(g.C), M(g.D), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        seg(svg, M(g.D), M(g.E), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        letter(svg, M(g.A), "A", -12, -2);
        letter(svg, M(g.C), "C", 0, -14);
        letter(svg, M(g.B), "B", 0, 14);
        letter(svg, M(g.E), "E", 12, 8);
        label(svg, M([5.5, 8]), "11 cm", C.line, 13, { dy: -12 });
        dim(svg, M([0, 0]), M([0, 8]), "8 cm", { off: -16 });
      },
      wholeTitle: "Big △ABD",
      wholeFormula: () => "½(11 + 3) × 8",
      wholeArea: () => 56,
      cuts: [{
        title: "Corner △CDE",
        formula: () => "½ × 3 × 4",
        area: () => 6,
        color: C.red,
        pull: [1.35, 0.55],
        pts: (g) => [g.C, g.D, g.E],
        center: () => [11.6, 6.6],
        decor(svg, sh, g) {
          letter(svg, sh(g.D), "D", 0, -13);
          label(svg, sh([12.4, 8]), "3 cm", C.red, 12.5, { dy: -12 });
          dim(svg, sh([14, 4]), sh([14, 8]), "4 cm", { off: 12, color: C.red, size: 12.5 });
        },
      }],
      tex: () => `\\tfrac{1}{2}(11+3)\\times 8 - \\tfrac{1}{2}\\times 3\\times 4 = 56 - 6 = 50\\text{ cm}^2`,
    }),

    // (b) Trapezium ABCD - inner hole EFGH
    (host) => makeFillLab(host, {
      q: "Q4 (b). Drag the inner trapezium hole $EFGH$ out of outer trapezium $ABCD$! (Top & bottom rims are $1$ cm thick.)",
      M: frame(14.2, 42, 242),
      geom: () => ({
        B: [0, 0], C: [13, 0], D: [13, 10], A: [7, 10],
        F: [3, 1], G: [12, 1], H: [12, 9], E: [7, 9],
      }),
      drawShaded(svg, M, g) {
        const d = `M${[g.A, g.B, g.C, g.D].map(M).map((p) => p.join(",")).join("L")}Z M${[g.E, g.H, g.G, g.F].map(M).map((p) => p.join(",")).join("L")}Z`;
        S("path", { d, "fill-rule": "evenodd", fill: C.greenSoft, stroke: C.line, "stroke-width": 2.2 }, svg);
        rightMark(svg, M(g.D), M(g.A), M(g.C), 7);
        rightMark(svg, M(g.C), M(g.B), M(g.D), 7);
        letter(svg, M(g.A), "A", -10, -8);
        letter(svg, M(g.D), "D", 10, -8);
        letter(svg, M(g.B), "B", -11, 5);
        letter(svg, M(g.C), "C", 10, 10);
        label(svg, M([10, 10]), "6 cm", C.line, 12.5, { dy: -12 });
        label(svg, M([6.5, 0]), "13 cm", C.line, 12.5, { dy: 15 });
        dim(svg, M(g.C), M(g.D), "10", { off: 12, size: 12 });
      },
      wholeTitle: "Outer ABCD",
      wholeFormula: () => "½(6 + 13) × 10",
      wholeArea: () => 95,
      cuts: [{
        title: "Hole EFGH",
        formula: () => "½(5 + 9) × 8",
        area: () => 56,
        color: C.red,
        pull: [11.2, 0],
        pts: (g) => [g.E, g.F, g.G, g.H],
        center: () => [8.4, 4.8],
        decor(svg, sh, g) {
          rightMark(svg, sh(g.H), sh(g.E), sh(g.G), 6);
          rightMark(svg, sh(g.G), sh(g.F), sh(g.H), 6);
          label(svg, sh([9.5, 9]), "5 cm", C.red, 12, { dy: -11 });
          label(svg, sh([7.5, 1]), "9 cm", C.red, 12, { dy: -10 });
          label(svg, sh([12, 5]), "8 cm", C.red, 12, { "text-anchor": "start", dx: 6 });
        },
      }],
      tex: () => `\\tfrac{1}{2}(6+13)\\times 10 - \\tfrac{1}{2}(5+9)\\times(10-1-1) = 95 - 56 = 39\\text{ cm}^2`,
    }),

    // (c) Trapezium ABDE - Triangle CDE
    (host) => makeFillLab(host, {
      q: "Q4 (c). Complete right-angled trapezium $ABDE$, then drag white triangle $\\triangle CDE$ out!",
      M: frame(14.0, 62, 246),
      geom: () => ({ B: [0, 0], C: [6, 0], D: [12, 0], A: [0, 5], E: [12, 13] }),
      drawShaded(svg, M, g) {
        poly(svg, [g.A, g.B, g.C, g.E].map(M), { fill: C.greenSoft, stroke: C.line, "stroke-width": 2.2 });
        seg(svg, M(g.C), M(g.D), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        seg(svg, M(g.D), M(g.E), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        rightMark(svg, M(g.B), M(g.C), M(g.A), 8);
        letter(svg, M(g.A), "A", -12, -4);
        letter(svg, M(g.B), "B", -11, 8);
        letter(svg, M(g.C), "C", 0, 15);
        letter(svg, M(g.E), "E", 0, -13);
        dim(svg, M(g.B), M(g.A), "5 cm", { off: -14, size: 12.5 });
        dim(svg, M(g.B), M(g.C), "6 cm", { off: 16, size: 12.5 });
      },
      wholeTitle: "Trapezium ABDE",
      wholeFormula: () => "½(5 + 13) × 12",
      wholeArea: () => 108,
      cuts: [{
        title: "Triangle CDE",
        formula: () => "½ × 6 × 13",
        area: () => 39,
        color: C.red,
        pull: [4.2, 0],
        pts: (g) => [g.C, g.D, g.E],
        center: () => [9.8, 4.2],
        decor(svg, sh, g) {
          rightMark(svg, sh(g.D), sh(g.C), sh(g.E), 8);
          letter(svg, sh(g.D), "D", 10, 10);
          dim(svg, sh(g.C), sh(g.D), "6 cm", { off: 16, color: C.red, size: 12.5 });
          dim(svg, sh(g.D), sh(g.E), "13 cm", { off: 14, color: C.red, size: 12.5 });
        },
      }],
      tex: () => `\\tfrac{1}{2}(5+13)\\times(6+6) - \\tfrac{1}{2}\\times 6\\times 13 = 108 - 39 = 69\\text{ cm}^2`,
    }),

    // (d) Rectangle ABCD - two side triangles (PLUS draggable interior vertex E!)
    (host) => makeFillLab(host, {
      q: "Q4 (d). Drag the two side triangles out — AND drag blue point $E$ around inside the rectangle to test!",
      M: frame(8.4, 150, 250),
      extra: {
        init: [8, 17], // EF = 18 - 8 = 10 cm (book!)
        pos: (g) => g.E,
        fromPx: (p) => [Math.round(Math.max(3, Math.min(15, (p[0] - 150) / 8.4))), Math.round(Math.max(4, Math.min(20, (250 - p[1]) / 8.4)))],
      },
      geom: (E) => ({ B: [0, 0], C: [18, 0], D: [18, 24], A: [0, 24], E, F: [18, E[1]] }),
      drawShaded(svg, M, g) {
        poly(svg, [g.A, g.B, g.C, g.D].map(M), { fill: "#faf7f0", stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 4" });
        poly(svg, [g.A, g.E, g.D].map(M), { fill: C.greenSoft, stroke: C.line, "stroke-width": 2 });
        poly(svg, [g.B, g.C, g.E].map(M), { fill: C.greenSoft, stroke: C.line, "stroke-width": 2 });
        knob(svg, M(g.E), C.blue);
        letter(svg, M(g.A), "A", -11, -6);
        letter(svg, M(g.D), "D", 11, -6);
        letter(svg, M(g.B), "B", -11, 8);
        letter(svg, M(g.C), "C", 11, 8);
        letter(svg, M(g.E), "E", 0, -18);
        dim(svg, M(g.A), M(g.D), "18 cm", { off: -14, size: 12.5 });
      },
      wholeTitle: "Rectangle ABCD",
      wholeFormula: () => "18 × 24",
      wholeArea: () => 432,
      cuts: [
        {
          title: "Right △CDE",
          formula: (g) => `½ × 24 × ${18 - g.E[0]}`,
          area: (g) => 12 * (18 - g.E[0]),
          color: C.red,
          pull: [6.8, 0],
          pts: (g) => [g.C, g.D, g.E],
          center: (g) => [(36 + g.E[0]) / 3, (24 + g.E[1]) / 3],
          decor(svg, sh, g) {
            seg(svg, sh(g.E), sh(g.F), { stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "4 3" });
            label(svg, sh([(g.E[0] + 18) / 2, g.E[1]]), `${18 - g.E[0]}`, C.red, 12, { dy: -10 });
          },
        },
        {
          title: "Left △ABE",
          formula: (g) => `½ × 24 × ${g.E[0]}`,
          area: (g) => 12 * g.E[0],
          color: C.pink,
          pull: [-6.8, 0],
          pts: (g) => [g.A, g.B, g.E],
          center: (g) => [g.E[0] / 3, (24 + g.E[1]) / 3],
          decor(svg, sh, g) {
            dim(svg, sh(g.B), sh(g.A), "24 cm", { off: -12, color: C.pink, size: 12 });
          },
        },
      ],
      tex: (g) => `432 - \\tfrac{1}{2}(24)(${18 - g.E[0]}) - \\tfrac{1}{2}(24)(${g.E[0]}) = 432 - ${12 * (18 - g.E[0])} - ${12 * g.E[0]} = 216\\text{ cm}^2`,
    }),
  ]);
}

/* ================================================================ Q6 Unified Drag-B + Turn-Base Lab */

function q6(root) {
  const svg = scene(670, 305);
  const r = roomyReadout();
  const BOOK_T = 3.6; // AD = 3.6 gives 6-8-10 right triangle at B!
  let t = BOOK_T;
  let turn = 0; // 0 = printed orientation (BC horizontal when book), 1 = AC horizontal at bottom!

  const thetaMax = Math.PI - Math.atan2(6, 8);
  const Acm = [0, 6], Ccm = [8, 0];
  const uVec = [0.8, -0.6], nVec = [-0.6, -0.8]; // AC unit & upward normal (Wait: from A(0,6) to C(8,0), B(0,0) is at t=3.6 -> (2.88, 3.84) + n*4.8 = (0,0)!)
  const ptD = (val) => [Acm[0] + uVec[0] * val, Acm[1] + uVec[1] * val];
  const ptB = (val) => [Acm[0] + uVec[0] * val + nVec[0] * 4.8, Acm[1] + uVec[1] * val + nVec[1] * 4.8];
  const cen = [3.2, 2.2];

  const toPx = ([x, y]) => {
    const a = -turn * thetaMax;
    const dx = x - cen[0], dy = y - cen[1];
    return [212 + (dx * Math.cos(a) - dy * Math.sin(a)) * 21.5, 148 - (dx * Math.sin(a) + dy * Math.cos(a)) * 21.5];
  };
  const fromPx = ([px, py]) => {
    const a = turn * thetaMax;
    const rx = (px - 212) / 21.5, ry = (148 - py) / 21.5;
    return [cen[0] + rx * Math.cos(a) - ry * Math.sin(a), cen[1] + rx * Math.sin(a) + ry * Math.cos(a)];
  };

  const draw = () => {
    clear(svg);
    const book = Math.abs(t - BOOK_T) < 0.14;
    const val = book ? BOOK_T : t;
    const bcm = ptB(val), dcm = ptD(val);
    const ab = Math.hypot(bcm[0] - Acm[0], bcm[1] - Acm[1]);
    const bc = Math.hypot(bcm[0] - Ccm[0], bcm[1] - Ccm[1]);
    const ang = (Math.acos(Math.max(-1, Math.min(1, ((Acm[0] - bcm[0]) * (Ccm[0] - bcm[0]) + (Acm[1] - bcm[1]) * (Ccm[1] - bcm[1])) / (ab * bc)))) * 180) / Math.PI;

    const A = toPx(Acm), Cc = toPx(Ccm), B = toPx(bcm), D = toPx(dcm);
    // Parallel locus of B
    seg(svg, toPx(ptB(0.6)), toPx(ptB(9.4)), { stroke: C.grey, "stroke-width": 1.4, "stroke-dasharray": "5 5" });
    poly(svg, [A, B, Cc], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2.3 });

    // Highlight active base pair
    if (turn > 0.5) {
      seg(svg, A, Cc, { stroke: C.ink, "stroke-width": 4 });
      seg(svg, B, D, { stroke: C.red, "stroke-width": 2.8, "stroke-dasharray": "6 4" });
    } else {
      seg(svg, B, Cc, { stroke: book ? C.green : C.line, "stroke-width": book ? 3.8 : 2.3 });
      seg(svg, A, B, { stroke: book ? C.red : C.line, "stroke-width": book ? 3.0 : 2.3 });
      seg(svg, B, D, { stroke: C.red, "stroke-width": 2.0, "stroke-dasharray": "5 4" });
    }
    rightMark(svg, D, A, B, 9);
    if (book) rightMark(svg, B, A, Cc, 10, { stroke: C.green, "stroke-width": 2 });
    knob(svg, B, book ? C.green : C.amber);

    const outOf = (P, Q, R, dist) => {
      const m = mid(Q, R);
      const dx = P[0] - m[0], dy = P[1] - m[1], n = Math.hypot(dx, dy) || 1;
      return [P[0] + (dx / n) * dist, P[1] + (dy / n) * dist];
    };
    letter(svg, outOf(A, B, Cc, 17), "A");
    letter(svg, outOf(B, A, Cc, 20), "B");
    letter(svg, outOf(Cc, A, B, 17), "C");
    letter(svg, [D[0] + (D[0] - B[0]) * 0.17, D[1] + (D[1] - B[1]) * 0.17], "D");

    const sideOut = (P, Q, opp, txt, col) => {
      const m = mid(P, Q);
      const dx = m[0] - opp[0], dy = m[1] - opp[1], n = Math.hypot(dx, dy) || 1;
      label(svg, [m[0] + (dx / n) * 20, m[1] + (dy / n) * 20], txt, col, 13.5, { "paint-order": "stroke", stroke: "#fbf8f2", "stroke-width": 4 });
    };
    sideOut(A, Cc, B, "10 cm", C.ink);
    sideOut(B, Cc, A, book ? "8 cm" : `${fmt(bc, 1)} cm`, book ? C.green : C.line);
    sideOut(A, B, Cc, book ? "x = 6 cm" : `${fmt(ab, 1)} cm`, book ? C.red : C.line);
    label(svg, mid(B, D), "4.8", C.red, 13, { "paint-order": "stroke", stroke: "#fbf8f2", "stroke-width": 4 });

    calcCard(svg, 424, 18, 232, 268, "Two Base-Height Pairs", [
      { head: "(a) Base AC & Height BD", sub: "½ × 10 × 4.8 = 24 cm²", color: C.ink, active: turn > 0.5 },
      { head: `∠ABC = ${fmt(ang, 1)}°`, sub: book ? "Right angle! AB ⊥ BC" : "Drag B until ∠ABC = 90°", color: book ? C.green : C.amber, active: false },
      { head: "(b) Base BC & Height AB", sub: book ? "½ × 8 × x = 24 ⇒ x = 6" : "Needs ∠ABC = 90°", color: book ? C.green : C.grey, active: turn <= 0.5 && book },
    ], "Area = 24 cm² (Always!)", C.green);

    r.set(
      book
        ? `\\text{(a) } \\tfrac{1}{2}(10)(4.8) = 24\\text{ cm}^2,\\qquad \\text{(b) } \\tfrac{1}{2}(8)x = 24 \\implies x = 6`
        : `\\text{Area} = \\tfrac{1}{2}\\times 10\\times 4.8 = 24\\text{ cm}^2\\quad (\\angle ABC = ${fmt(ang, 1)}^\\circ)`,
      book,
      "Drag orange vertex B along the parallel line (area stays 24 cm²!), OR turn the triangle below to put AC = 10 cm flat at the bottom!",
      { yes: "∠ABC = 90°, x = 6", no: "drag B to 90°" },
    );
  };

  dragPoint(svg, () => toPx(ptB(Math.abs(t - BOOK_T) < 0.14 ? BOOK_T : t)), (p) => {
    const w = fromPx(p);
    t = Math.max(1.0, Math.min(8.8, (w[0] - Acm[0]) * uVec[0] + (w[1] - Acm[1]) * uVec[1]));
    draw();
  });

  const sTurn = slider({ label: "Turn triangle: Base BC = 8 cm ↔ Base AC = 10 cm", min: 0, max: 1, step: 0.04, value: 0, fmt: (v) => (v === 0 ? "Base BC" : v === 1 ? "Base AC" : `${Math.round(v * 100)}%`) });
  sTurn.on((v) => { turn = v; draw(); });

  root.append(
    question("Q6. $ADC$ is a straight line. Drag vertex $B$ directly, or turn $\\triangle ABC$ onto base $AC = 10$ cm vs base $BC = 8$ cm!"),
    svg, sTurn.el,
    buttonRow([
      ["Sit on Base BC (Printed)", () => { t = BOOK_T; sTurn.set(0); }],
      ["Turn onto Base AC = 10 cm", () => sTurn.set(1)],
    ]),
    r.el,
  );
  draw();
  return () => sTurn.stop();
}

/* ================================================================ Q11 Common Height + Ratio Lab */

function q11(root) {
  const svg = scene(670, 300);
  const r = roomyReadout();
  let ax = 2.6; // in units of x along BD
  let h = 5;
  let ratio = 3; // BC = ratio * x (book: 3)
  let tile = true;

  const posA = () => {
    const totUnits = ratio + 1;
    const unitPx = 330 / totUnits;
    return [58 + ax * unitPx, Math.max(38, Math.min(185, 232 - h * 23))];
  };

  const draw = () => {
    clear(svg);
    const x = 10 / h;
    const totUnits = ratio + 1;
    const bx = 58, by = 232, unitPx = 330 / totUnits;
    const B = [bx, by], Cc = [bx + ratio * unitPx, by], D = [bx + totUnits * unitPx, by];
    const A = posA();
    const foot = [A[0], by];

    if (tile) {
      for (let i = 0; i < ratio; i++) {
        const p1 = [bx + i * unitPx, by], p2 = [bx + (i + 1) * unitPx, by];
        poly(svg, [A, p1, p2], { fill: i % 2 === 0 ? C.blueSoft : "#c6defc", stroke: C.blue, "stroke-width": 1.6, "stroke-dasharray": "5 3" });
        label(svg, [(A[0] + p1[0] + p2[0]) / 3, by - (by - A[1]) * 0.28], "5", C.blue, 13, { "paint-order": "stroke", stroke: "#fbf8f2", "stroke-width": 3 });
      }
    } else {
      poly(svg, [A, B, Cc], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2.2 });
      tag(svg, [(A[0] + B[0] + Cc[0]) / 3, by - (by - A[1]) * 0.3], `${5 * ratio} cm²`, C.blue, 14);
    }
    poly(svg, [A, Cc, D], { fill: C.greenSoft, stroke: C.line, "stroke-width": 2.2 });
    label(svg, [(A[0] + Cc[0] + D[0]) / 3, by - (by - A[1]) * 0.28], "5", C.green, 13.5, { "paint-order": "stroke", stroke: "#fbf8f2", "stroke-width": 3 });
    poly(svg, [A, B, D], { fill: "none", stroke: C.line, "stroke-width": 2.2 });

    seg(svg, A, foot, { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "5 4" });
    rightMark(svg, foot, foot[0] < D[0] - 12 ? D : B, A, 8, { stroke: C.red });
    knob(svg, A, C.amber);

    letter(svg, A, "A", 0, -20);
    letter(svg, B, "B", -13, 6);
    letter(svg, Cc, "C", 0, 15);
    letter(svg, D, "D", 13, 6);
    dim(svg, B, Cc, `BC = ${ratio}x`, { off: 26, color: C.blue, size: 13 });
    dim(svg, Cc, D, "CD = x", { off: 26, color: C.green, size: 13 });

    calcCard(svg, 424, 18, 232, 264, "Common Height h", [
      { head: `h = ${fmt(h, 1)} cm  ⇒  x = ${fmt(x, 2)} cm`, sub: "½ · x · h = 5  ⇒  xh = 10", color: C.red, active: false },
      { head: `(a) △ABC = ${ratio} × △ACD`, sub: `½(${ratio}x)h = ${ratio} × 5 = ${5 * ratio} cm²`, color: C.blue, active: true },
      { head: "(b) Whole △ABD", sub: `${5 * ratio} + 5 = ${5 * (ratio + 1)} cm²`, color: C.green, active: false },
    ], `△ABC = ${5 * ratio},  △ABD = ${5 * (ratio + 1)}`, ratio === 3 ? C.green : C.ink);

    r.set(
      `\\triangle ABC = \\tfrac{1}{2}(${ratio}x)h = ${ratio}\\left(\\tfrac{1}{2}xh\\right) = ${ratio}\\times 5 = ${5 * ratio}\\text{ cm}^2,\\quad \\triangle ABD = ${5 * (ratio + 1)}\\text{ cm}^2`,
      ratio === 3 ? true : null,
      "Drag vertex A anywhere! Even as h and x change, xh stays 10, so every base of length x has area 5 cm².",
      { yes: "book: 15 & 20 cm²" },
    );
  };

  dragPoint(svg, posA, (p) => {
    const unitPx = 330 / (ratio + 1);
    ax = Math.max(0.15, Math.min(ratio + 0.85, (p[0] - 58) / unitPx));
    h = Math.max(2.5, Math.min(8, (232 - p[1]) / 23));
    draw();
  });

  const sRatio = slider({ label: "Base ratio BC : CD (book: 3x : x)", min: 1, max: 5, step: 1, value: 3, play: false, fmt: (v) => `${v}x : x` });
  sRatio.on((v) => { ratio = v; ax = Math.min(ax, v + 0.5); draw(); });
  const tRow = tools([
    ["Tile △ABC into x-slices (5 cm² each)", (on) => { tile = on; draw(); }, true],
    ["Book figure (BC = 3x)", () => { ax = 2.6; h = 5; sRatio.set(3); }],
  ]);
  tRow.children[0].classList.add("on");

  root.append(
    question("Q11. $BCD$ is a straight line with $\\triangle ACD = 5\\text{ cm}^2$. Drag vertex $A$ freely and see why $\\triangle ABC$ is $3$ copies of $5\\text{ cm}^2$!"),
    svg, tRow, sRatio.el, r.el,
  );
  draw();
  return () => sRatio.stop();
}

/* ================================================================ Q14 Multi-Way Floor Plan Cutter + Budget */

function q14(root) {
  const svg = scene(670, 315);
  const r = roomyReadout();
  let mode = 0; // Courtyard method: 0 = Horizontal Split (book), 1 = Vertical Split, 2 = Filling (10×8 - corner)
  let sep = 0.65;
  let rate = 320;

  const draw = () => {
    clear(svg);
    const Mc = frame(15.5, 48, 184);
    const Mg = frame(18.5, 256, 174);
    const sh = (M, [x, y], dx, dy) => { const p = M([x, y]); return [p[0] + dx * sep * 18, p[1] + dy * sep * 18]; };

    // 1. COURTYARD (3 interactive methods!)
    if (mode === 0) {
      // Book's Horizontal Split: top trapezium (25) + bottom rectangle (30)
      poly(svg, [[0, 0], [10, 0], [10, 3], [0, 3]].map((p) => sh(Mc, p, 0, 0.5)), { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
      poly(svg, [[0, 3], [6, 3], [4, 8], [0, 8]].map((p) => sh(Mc, p, 0, -0.7)), { fill: "#b7d3fa", stroke: C.line, "stroke-width": 2 });
      seg(svg, sh(Mc, [0, 3], 0, 0.5), sh(Mc, [6, 3], 0, 0.5), { stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "5 4" });
      tag(svg, sh(Mc, [2.4, 5.4], 0, -0.7), "25 m²", C.ink, 12.5);
      tag(svg, sh(Mc, [5.0, 1.5], 0, 0.5), "30 m²", C.blue, 12.5);
      label(svg, sh(Mc, [2, 8], 0, -0.7), "4 m", C.line, 12, { dy: -11 });
      label(svg, sh(Mc, [0, 5.5], 0, -0.7), "5 m", C.red, 12, { "text-anchor": "end", dx: -7 });
      label(svg, sh(Mc, [5, 0], 0, 0.5), "10 m", C.line, 12, { dy: 14 });
      label(svg, sh(Mc, [10, 1.5], 0, 0.5), "3 m", C.line, 12, { "text-anchor": "start", dx: 7 });
      label(svg, sh(Mc, [8, 3], 0, 0.5), "4 m", C.line, 12, { dy: -10 });
    } else if (mode === 1) {
      // Vertical Split: left 4×8=32, middle 2×(8+3)/2=11, right 4×3=12 -> 55!
      poly(svg, [[0, 0], [4, 0], [4, 8], [0, 8]].map((p) => sh(Mc, p, -0.6, 0)), { fill: "#b7d3fa", stroke: C.line, "stroke-width": 2 });
      poly(svg, [[4, 0], [6, 0], [6, 3], [4, 8]].map((p) => sh(Mc, p, 0, 0)), { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
      poly(svg, [[6, 0], [10, 0], [10, 3], [6, 3]].map((p) => sh(Mc, p, 0.6, 0)), { fill: "#d4e6fc", stroke: C.line, "stroke-width": 2 });
      tag(svg, sh(Mc, [2.0, 4.0], -0.6, 0), "32", C.ink, 12.5);
      tag(svg, sh(Mc, [5.0, 2.2], 0, 0), "11", C.blue, 12);
      tag(svg, sh(Mc, [8.0, 1.5], 0.6, 0), "12", C.blue, 12);
      label(svg, sh(Mc, [0, 4], -0.6, 0), "8 m", C.line, 12, { "text-anchor": "end", dx: -7 });
      label(svg, sh(Mc, [2, 8], -0.6, 0), "4 m", C.line, 12, { dy: -11 });
      label(svg, sh(Mc, [8, 0], 0.6, 0), "4 m", C.line, 12, { dy: 14 });
    } else {
      // Filling Method: 10×8 = 80 minus top-right trapezium ½(6+4)×5 = 25 -> 55!
      poly(svg, [[0, 0], [10, 0], [10, 3], [6, 3], [4, 8], [0, 8]].map(Mc), { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
      poly(svg, [[4, 8], [10, 8], [10, 3], [6, 3]].map((p) => sh(Mc, p, 0.7, -0.6)), { fill: hatch(svg, C.red), stroke: C.red, "stroke-width": 1.8 });
      tag(svg, Mc([3.2, 2.5]), "80 − 25 = 55", C.ink, 12.5);
      tag(svg, sh(Mc, [7.6, 5.8], 0.7, -0.6), "−25", C.red, 12.5);
    }
    label(svg, [120, 226], "Courtyard = 55 m²", C.ink, 13.5);

    // 2. GARAGE: parallelogram (24) + bottom trapezium (5) = 29 m²
    poly(svg, [[3, 2], [6, 2], [5, 0], [3, 0]].map((p) => sh(Mg, p, 0, 0.5)), { fill: "#fbd58e", stroke: C.line, "stroke-width": 2 });
    poly(svg, [[0, 2], [6, 2], [8, 6], [2, 6]].map((p) => sh(Mg, p, 0, -0.65)), { fill: C.amberSoft, stroke: C.line, "stroke-width": 2 });
    seg(svg, sh(Mg, [3, 2], 0, 0.5), sh(Mg, [6, 2], 0, 0.5), { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "5 4" });
    tag(svg, sh(Mg, [4.0, 4.0], 0, -0.65), "24 m²", "#b36b00", 12.5);
    tag(svg, sh(Mg, [4.3, 1.0], 0, 0.5), "5", C.red, 12);
    label(svg, sh(Mg, [5, 6], 0, -0.65), "6 m", C.line, 12, { dy: -11 });
    dim(svg, sh(Mg, [0, 2], 0, -0.65), sh(Mg, [0, 6], 0, -0.65), "4 m", { off: -12, size: 12 });
    label(svg, sh(Mg, [4, 0], 0, 0.5), "2 m", C.line, 12, { dy: 14 });
    label(svg, [322, 226], "Garage = 29 m²", "#b36b00", 13.5);

    // 3. Budget Bar at bottom
    const cost = 84 * rate;
    const ok = cost <= 28000;
    const bx = 38, by = 268, maxW = 360, maxVal = 32000;
    const wCost = Math.min(maxW, (cost / maxVal) * maxW);
    const wBud = (28000 / maxVal) * maxW;
    S("rect", { x: bx, y: by, width: maxW, height: 24, rx: 6, fill: "#efe9dd", stroke: "#d5cbb8" }, svg);
    S("rect", { x: bx, y: by, width: wCost, height: 24, rx: 6, fill: ok ? C.green : C.red, "fill-opacity": 0.85 }, svg);
    seg(svg, [bx + wBud, by - 6], [bx + wBud, by + 30], { stroke: C.ink, "stroke-width": 2.4, "stroke-dasharray": "4 3" });
    label(svg, [bx + wBud, by - 14], "Budget $28 000", C.ink, 12);
    label(svg, [bx + wCost / 2, by + 12], `$${cost.toLocaleString("en-US")}`, "#fff", 12.5);

    // 4. Right Calculation Card
    const cDesc = mode === 0 ? "½(4+6)×5 + 10×3 = 55" : mode === 1 ? "32 + 11 + 12 = 55" : "10×8 − ½(6+4)×5 = 55";
    calcCard(svg, 430, 18, 226, 276, "Floor Plans & Cost", [
      { head: "Courtyard (55 m²)", sub: cDesc, color: C.blue, active: true },
      { head: "Garage (29 m²)", sub: "6×4 + ½(3+2)×2 = 24 + 5", color: "#b36b00", active: false },
      { head: "Total = 55 + 29 = 84 m²", sub: `$${rate} × 84 = $${cost.toLocaleString("en-US")}`, color: ok ? C.green : C.red, active: false },
    ], ok ? `✓ Enough ($${(28000 - cost).toLocaleString("en-US")} left)` : `✗ Short by $${(cost - 28000).toLocaleString("en-US")}`, ok ? C.green : C.red);

    r.set(
      `\\text{Total} = 55 + 29 = 84\\text{ m}^2,\\quad \\text{Cost} = \\$${rate}\\times 84 = \\$${cost.toLocaleString("en-US")}\\ ${ok ? "<" : "\\ge"}\\ \\$28\\,000`,
      ok,
      "Try switching between 3 different ways to calculate the Courtyard (all give 55 m²!), or slide the cement price!",
      { yes: "enough money", no: "over budget" },
    );
  };

  const mRow = tools([
    ["Horizontal Cut (Book)", (_, b) => { mode = 0; [...mRow.children].forEach((x, j) => x.classList.toggle("on", j === 0)); draw(); }],
    ["Vertical Cut", (_, b) => { mode = 1; [...mRow.children].forEach((x, j) => x.classList.toggle("on", j === 1)); draw(); }],
    ["Filling Method", (_, b) => { mode = 2; [...mRow.children].forEach((x, j) => x.classList.toggle("on", j === 2)); draw(); }],
  ]);
  mRow.children[0].classList.add("on");

  const sSep = slider({ label: "Pull split pieces apart", min: 0, max: 1, step: 0.05, value: 0.65, play: false, fmt: (v) => `${Math.round(v * 100)}%` });
  const sRate = slider({ label: "Cement price per m² (book: $320)", min: 280, max: 360, step: 10, value: 320, play: false, fmt: (v) => `$${v}` });
  sSep.on((v) => { sep = v; draw(); });
  sRate.on((v) => { rate = v; draw(); });

  root.append(
    question("Q14. Brian's courtyard & garage. Compare 3 ways to split/fill the courtyard, pull pieces apart, and test his \\$28 000 budget!"),
    mRow, svg, sSep.el, sRate.el,
    buttonRow([["Reset to Book ($320/m²)", () => { mode = 0; [...mRow.children].forEach((x, j) => x.classList.toggle("on", j === 0)); sSep.set(0.65); sRate.set(320); }]]),
    r.el,
  );
  draw();
  return () => { sSep.stop(); sRate.stop(); };
}

/* ================================================================ Q17 Peel-Off Triangles + Drag Height F */

function q17(root) {
  const svg = scene(670, 310);
  const r = roomyReadout();
  let hRect = 20; // book: 20 cm (draggable via orange handle at F!)
  const out = [1, 1]; // out[0] = △ABD peeled, out[1] = △DEF peeled

  const M = frame(9.8, 72, 252);

  const draw = () => {
    clear(svg);
    const B = [0, 0], Cc = [9, 0], D = [23, 0], E = [23, hRect], F = [9, hRect], G = [9, 9], A = [0, 9];
    const Hpt = [9, (9 * 14) / 23];
    const sqA = 81;
    const rcA = 14 * hRect;
    const t1A = 103.5;
    const t2A = 7 * hRect;
    const shA = sqA + rcA - t1A - t2A;

    // Backdrop square + rectangle outline
    poly(svg, [A, B, Cc, G].map(M), { fill: C.blueSoft, "fill-opacity": 0.32, stroke: C.line, "stroke-width": 1.6 });
    poly(svg, [Cc, D, E, F].map(M), { fill: C.amberSoft, "fill-opacity": 0.32, stroke: C.line, "stroke-width": 1.6 });
    // Shaded region AGFDH
    poly(svg, [A, G, F, D, Hpt].map(M), { fill: C.greenSoft, stroke: C.green, "stroke-width": 2.4 });

    // Draggable/clickable cutaway triangles
    const sh1 = (p) => M([p[0] - 3.6 * out[0], p[1] - 2.0 * out[0]]);
    const sh2 = (p) => M([p[0] + 4.8 * out[1], p[1] + 0.8 * out[1]]);
    poly(svg, [A, B, D].map(sh1), { fill: hatch(svg, C.red), stroke: C.red, "stroke-width": 1.8 });
    poly(svg, [D, E, F].map(sh2), { fill: hatch(svg, C.pink), stroke: C.pink, "stroke-width": 1.8 });
    knob(svg, sh1([6.5, 2.4]), C.red);
    knob(svg, sh2([18.5, hRect * 0.62]), C.pink);
    knob(svg, M(F), C.amber);

    letter(svg, M(A), "A", -12, -4);
    letter(svg, M(B), "B", -12, 8);
    letter(svg, M(Cc), "C", 0, 14);
    letter(svg, M(D), "D", 10, 10);
    letter(svg, M(F), "F", -14, -8);
    letter(svg, M(G), "G", -10, -8);
    dim(svg, M(B), M(A), "9 cm", { off: -14, size: 12 });
    label(svg, M([4.5, 9]), "9 cm", C.line, 12, { dy: -11 });
    label(svg, M([16, hRect]), "14 cm", C.line, 12, { dy: -11 });

    const bothOut = out[0] > 0.7 && out[1] > 0.7;
    calcCard(svg, 424, 16, 232, 276, "Click Triangles or Drag F", [
      { head: "Square ABCG + Rect CDEF", sub: `81 + 14×${hRect} = ${81 + rcA} cm²`, color: C.ink, active: !bothOut },
      { head: "− Triangle ABD (click red)", sub: "− ½(9+14)×9 = −103.5 cm²", color: C.red, bg: "#fff5f5", active: out[0] > 0.5 },
      { head: "− Triangle DEF (click pink)", sub: `− ½×14×${hRect} = −${t2A} cm²`, color: C.pink, bg: "#fff5fa", active: out[1] > 0.5 },
    ], `Shaded = ${fmt(shA)} cm²`, hRect === 20 && bothOut ? C.green : C.ink);

    r.set(
      `81 + ${rcA} - 103.5 - ${t2A} = ${fmt(shA)}\\text{ cm}^2`,
      hRect === 20 && bothOut ? true : null,
      "Click the red/pink dots on △ABD and △DEF to toggle peeling them off, or drag orange vertex F up/down to resize the rectangle!",
      { yes: "book: 117.5 cm²" },
    );
  };

  svg.classList.add("g-drag");
  svg.addEventListener("pointerdown", (e) => {
    const p0 = svgPoint(svg, e);
    const Fpx = M([9, hRect]);
    if (Math.hypot(p0[0] - Fpx[0], p0[1] - Fpx[1]) < 22) {
      e.preventDefault();
      svg.setPointerCapture(e.pointerId);
      const move = (ev) => {
        hRect = Math.round(Math.max(12, Math.min(22, (252 - svgPoint(svg, ev)[1]) / 9.8)));
        draw();
      };
      const up = () => { svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerup", up); };
      svg.addEventListener("pointermove", move);
      svg.addEventListener("pointerup", up);
      return;
    }
    const c1 = M([6.5 - 3.6 * out[0], 2.4 - 2.0 * out[0]]);
    const c2 = M([18.5 + 4.8 * out[1], hRect * 0.62 + 0.8 * out[1]]);
    if (Math.hypot(p0[0] - c1[0], p0[1] - c1[1]) < 28) { out[0] = out[0] > 0.5 ? 0 : 1; draw(); }
    else if (Math.hypot(p0[0] - c2[0], p0[1] - c2[1]) < 28) { out[1] = out[1] > 0.5 ? 0 : 1; draw(); }
  });

  const sPeel = slider({ label: "Peel off both unshaded triangles", min: 0, max: 1, step: 0.05, value: 1, play: false, fmt: (v) => `${Math.round(v * 100)}%` });
  sPeel.on((v) => { out[0] = v; out[1] = v; draw(); });

  root.append(
    question("Q17. $AHD$, $BCD$ and $CHGF$ are straight lines. Click $\\triangle ABD$ / $\\triangle DEF$ to peel them off, or drag orange corner $F$!"),
    svg, sPeel.el,
    buttonRow([
      ["Put Triangles Back", () => sPeel.set(0)],
      ["Peel Off (Book: EF = 20 cm)", () => { hRect = 20; sPeel.set(1); }],
    ]),
    r.el,
  );
  draw();
  return () => sPeel.stop();
}

/* ================================================================ Q18 Equal-Tick Inspector + Peel Lab */

function q18(root) {
  const svg = scene(670, 310);
  const r = roomyReadout();
  let ce = 16; // book: 16 m -> half = 8 m!
  const out = [1, 1];
  const M = frame(12.5, 92, 248);

  const draw = () => {
    clear(svg);
    const w = ce / 2; // BC = CD = DE = EF = w!
    const ac = 6 + w;
    const Cc = [0, 0], D = [w, 0], E = [ce, 0], F = [ce, w], B = [0, w], G = [6, w], Hpt = [6, ac], A = [0, ac];
    const sqA = 36, rcA = ce * w, t1A = 0.5 * w * ac, t2A = 0.5 * w * w;
    const polyA = sqA + rcA - t1A - t2A;

    poly(svg, [A, B, G, Hpt].map(M), { fill: C.blueSoft, "fill-opacity": 0.35, stroke: C.line, "stroke-width": 1.6 });
    poly(svg, [B, Cc, E, F].map(M), { fill: C.amberSoft, "fill-opacity": 0.35, stroke: C.line, "stroke-width": 1.6 });
    poly(svg, [A, D, F, G, Hpt].map(M), { fill: C.greenSoft, stroke: C.green, "stroke-width": 2.4 });
    seg(svg, M(B), M(G), { stroke: C.grey, "stroke-width": 1.4, "stroke-dasharray": "4 4" });

    // Equal double-ticks on CD, DE, EF
    const ticks = (p, q) => {
      const P = M(p), Q = M(q), m = mid(P, Q);
      const dx = Q[0] - P[0], dy = Q[1] - P[1], n = Math.hypot(dx, dy) || 1;
      const ux = dx / n, uy = dy / n, nx = -uy, ny = ux;
      for (const k of [-2.8, 2.8]) seg(svg, [m[0] + ux * k - nx * 5, m[1] + uy * k - ny * 5], [m[0] + ux * k + nx * 5, m[1] + uy * k + ny * 5], { stroke: C.red, "stroke-width": 2.2 });
    };
    ticks(Cc, D); ticks(D, E); ticks(E, F);

    const sh1 = (p) => M([p[0] - 3.2 * out[0], p[1] - 1.2 * out[0]]);
    const sh2 = (p) => M([p[0] + 3.2 * out[1], p[1] - 1.2 * out[1]]);
    poly(svg, [A, Cc, D].map(sh1), { fill: hatch(svg, C.red), stroke: C.red, "stroke-width": 1.8 });
    poly(svg, [D, E, F].map(sh2), { fill: hatch(svg, C.pink), stroke: C.pink, "stroke-width": 1.8 });
    knob(svg, sh1([w * 0.35, ac * 0.28]), C.red);
    knob(svg, sh2([ce - w * 0.32, w * 0.28]), C.pink);

    letter(svg, M(A), "A", -12, -4);
    letter(svg, M(Hpt), "H", 12, -4);
    letter(svg, M(B), "B", -12, 0);
    letter(svg, M(F), "F", 12, -4);
    letter(svg, M(Cc), "C", -11, 10);
    letter(svg, M(D), "D", 0, 14);
    letter(svg, M(E), "E", 11, 10);
    label(svg, M([3, ac]), "6 m", C.line, 12, { dy: -11 });
    label(svg, M([6, w + 3]), "6 m", C.line, 12, { "text-anchor": "start", dx: 7 });
    dim(svg, M(Cc), M(E), `CE = ${ce} m (each tick = ${fmt(w)} m)`, { off: 26, color: C.red, size: 12 });

    const bothOut = out[0] > 0.7 && out[1] > 0.7;
    calcCard(svg, 424, 14, 232, 280, "Equal Ticks & Subtraction", [
      { head: `(a) BC = FE = DE = ½(${ce}) = ${fmt(w)} m`, sub: `AC = 6 + ${fmt(w)} = ${fmt(ac)} m`, color: C.ink, active: true },
      { head: `Square (36) + Rect (${fmt(rcA)})`, sub: `− △ACD (${fmt(t1A)}) − △DEF (${fmt(t2A)})`, color: C.red, active: bothOut },
      { head: "(b) Shaded Polygon ADFGH", sub: `${36 + rcA} − ${fmt(t1A + t2A)} = ${fmt(polyA)} m²`, color: C.green, active: false },
    ], `AC = ${fmt(ac)} m,  Area = ${fmt(polyA)} m²`, ce === 16 && bothOut ? C.green : C.ink);

    r.set(
      `\\text{(a) } AC = 6 + ${fmt(w)} = ${fmt(ac)}\\text{ m},\\qquad \\text{(b) } 36 + ${fmt(rcA)} - ${fmt(t1A)} - ${fmt(t2A)} = ${fmt(polyA)}\\text{ m}^2`,
      ce === 16 && bothOut ? true : null,
      "Click the red/pink dots on △ACD and △DEF to peel them off/back, or test changing CE below to see all three equal-tick segments update!",
      { yes: "book: 14 m & 76 m²" },
    );
  };

  svg.classList.add("g-drag");
  svg.addEventListener("pointerdown", (e) => {
    const p0 = svgPoint(svg, e);
    const w = ce / 2, ac = 6 + w;
    const c1 = M([w * 0.35 - 3.2 * out[0], ac * 0.28 - 1.2 * out[0]]);
    const c2 = M([ce - w * 0.32 + 3.2 * out[1], w * 0.28 - 1.2 * out[1]]);
    if (Math.hypot(p0[0] - c1[0], p0[1] - c1[1]) < 28) { out[0] = out[0] > 0.5 ? 0 : 1; draw(); }
    else if (Math.hypot(p0[0] - c2[0], p0[1] - c2[1]) < 28) { out[1] = out[1] > 0.5 ? 0 : 1; draw(); }
  });

  const sCe = slider({ label: "Base length CE (book: 16 m → each tick = 8 m)", min: 12, max: 18, step: 2, value: 16, play: false, fmt: (v) => `${v} m` });
  sCe.on((v) => { ce = v; draw(); });

  root.append(
    question("Q18. $ABC$ and $CDE$ are straight lines. Click the red/pink dots to peel away $\\triangle ACD$ and $\\triangle DEF$, or vary $CE$!"),
    svg, sCe.el,
    buttonRow([
      ["Put Triangles Back", () => { out[0] = 0; out[1] = 0; draw(); }],
      ["Peel Off (Book: CE = 16 m)", () => { out[0] = 1; out[1] = 1; sCe.set(16); }],
    ]),
    r.el,
  );
  draw();
  return () => sCe.stop();
}

/* ================================================================ Q19 Drag B (y) + Pull Overlap Apart */

function q19(root) {
  const svg = scene(670, 310);
  const r = roomyReadout();
  let y = 7;
  let sep = 0;
  const M = frame(11.2, 212, 242);

  const getBpx = () => M([y + sep * 2.1, 0]);

  const draw = () => {
    clear(svg);
    const book = Math.abs(y - 7) < 0.01;
    const d = -0.5 * y - 3;
    const fx = 0.75 * (y - 2);
    const offL = [-sep * 2.1, 0], offR = [sep * 2.1, 0];
    const sh = (p, o) => M([p[0] + o[0], p[1] + o[1]]);

    const Cc = [0, 0], B = [y, 0], A = [y, 8], G = [y - 2, 8], D = [d, 12], E = [d + y, 12], F = [fx, 6], F0 = [fx, 0];
    const trap = 0.5 * (2 + y) * 8;
    const para = 12 * y;
    const tri = 0.5 * y * 6;
    const total = trap + para - tri;

    poly(svg, [B, Cc, D, E].map((p) => sh(p, offL)), { fill: C.amberSoft, "fill-opacity": 0.78, stroke: "#b36b00", "stroke-width": 2.2 });
    poly(svg, [A, B, Cc, G].map((p) => sh(p, offR)), { fill: C.blueSoft, "fill-opacity": 0.78, stroke: C.blue, "stroke-width": 2.2 });
    poly(svg, [B, Cc, F].map((p) => sh(p, offL)), { fill: hatch(svg, C.red), stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
    if (sep > 0.05) poly(svg, [B, Cc, F].map((p) => sh(p, offR)), { fill: hatch(svg, C.red), stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });

    seg(svg, sh(F, offR), sh(F0, offR), { stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "4 3" });
    rightMark(svg, sh(F0, offR), sh(B, offR), sh(F, offR), 7);
    rightMark(svg, sh(B, offR), sh(Cc, offR), sh(A, offR), 7);
    knob(svg, sh(B, offR), book ? C.green : C.amber);

    letter(svg, sh(D, offL), "D", 0, -12);
    letter(svg, sh(E, offL), "E", 0, -12);
    letter(svg, sh(Cc, offL), "C", -11, 12);
    letter(svg, sh(B, offR), "B", 14, 14);
    letter(svg, sh(A, offR), "A", 12, -2);
    letter(svg, sh(G, offR), "G", -14, -4);
    letter(svg, sh(F, offR), "F", -11, -2);

    dim(svg, sh([d - 0.8, 0], offL), sh([d - 0.8, 12], offL), "12 cm", { off: -14, size: 12 });
    dim(svg, sh([y + 0.8, 8], offR), sh([y + 0.8, 0], offR), "8 cm", { off: -14, size: 12 });
    label(svg, sh([y - 1, 8], offR), "2 cm", C.line, 12, { dy: -11 });
    label(svg, sh([fx + 0.9, 3.0], offR), "6", C.red, 12, { "text-anchor": "start" });
    dim(svg, sh(Cc, offR), sh(B, offR), `y = ${fmt(y)} cm`, { off: 20, color: book ? C.green : C.red, size: 13 });

    calcCard(svg, 424, 16, 232, 276, "Overlap Inclusion-Exclusion", [
      { head: "Trapezium ABCG = 8 + 4y", sub: `½(2 + ${fmt(y)}) × 8 = ${fmt(trap)} cm²`, color: C.blue, active: false },
      { head: "Parallelogram BCDE = 12y", sub: `${fmt(y)} × 12 = ${fmt(para)} cm²`, color: "#b36b00", active: false },
      { head: "− Overlap △BCF = −3y", sub: `− ½ × ${fmt(y)} × 6 = −${fmt(tri)} cm²`, color: C.red, bg: "#fff5f5", active: sep > 0.2 },
    ], `8 + 13y = ${fmt(total)} cm²`, book ? C.green : C.red);

    r.set(
      `(8 + 4y) + 12y - 3y = 8 + 13(${fmt(y)}) = ${fmt(total)}\\text{ cm}^2`,
      book,
      book
        ? "Target 99 cm² reached! 8 + 13y = 99 ⇒ 13y = 91 ⇒ y = 7 cm. Pull them apart below to see why △BCF is subtracted once!"
        : `Drag orange vertex B directly on the base until 8 + 13y equals 99 cm² (currently ${fmt(total)} cm²).`,
      { yes: "= 99 cm² (y = 7)", no: "need 99 cm²" },
    );
  };

  const sSep = slider({ label: "Pull trapezium & parallelogram apart (see double-counted △BCF!)", min: 0, max: 1, step: 0.05, value: 0, play: false, fmt: (v) => (v === 0 ? "Overlapped" : `${Math.round(v * 100)}% apart`) });
  const sY = slider({ label: "Base length CB = y (or drag dot B!)", min: 3, max: 11, step: 0.5, value: 7, fmt: (v) => `${fmt(v)} cm` });
  sSep.on((v) => { sep = v; draw(); });
  sY.on((v) => { y = v; draw(); });

  dragPoint(svg, getBpx, (p) => {
    const raw = (p[0] - 212) / 11.2 - sep * 2.1;
    y = Math.round(Math.max(3, Math.min(11, raw)) * 2) / 2;
    sY.set(y);
  });

  root.append(
    question("Q19. Drag orange vertex $B$ to adjust $y$, and pull the two shapes apart to see why overlap $\\triangle BCF$ is subtracted!"),
    svg, sSep.el, sY.el,
    buttonRow([
      ["Pull Apart (Show Double-Count)", () => sSep.set(1)],
      ["Book Answer (y = 7, Overlapped)", () => { sSep.set(0); sY.set(7); }],
    ]),
    r.el,
  );
  draw();
  return () => { sSep.stop(); sY.stop(); };
}

/* ================================================================ Q23 Drag Corner U to Fold + Drag R (x) */

function q23(root) {
  return tabbed(root, ["Fold Paper (Drag Corner U)", "Solve QR = x (Drag Point R)"], [
    // Tab 1: Grab corner U directly on the sheet to fold Fig. A -> Fig. B, and click pieces!
    (host) => {
      const svg = scene(670, 315);
      const r = roomyReadout();
      const M = frame(2.05, 88, 258);
      const P = [0, 108], U0 = [100, 108], Q = [0, 0], S0 = [100, 0], Tt = [100, 33], U1 = [28, 12], R = [28, 0];
      const foot = [64, 60];
      let fold = 1;
      let sel = -1;

      const curU = () => {
        const c = Math.cos(Math.PI * fold);
        const lift = Math.sin(Math.PI * fold);
        return [foot[0] + (U0[0] - foot[0]) * c + lift * 6, foot[1] + (U0[1] - foot[1]) * c + lift * 10];
      };

      const draw = () => {
        clear(svg);
        const U = curU();
        const folded = fold > 0.88;
        seg(svg, M(P), M(U0), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
        seg(svg, M(U0), M(Tt), { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
        poly(svg, [P, Q, S0, Tt].map(M), { fill: "#f7f4ec", stroke: C.line, "stroke-width": 2.2 });

        if (folded) {
          poly(svg, [P, Q, R, U1].map(M), { fill: C.greenSoft, "fill-opacity": sel === 1 ? 0.95 : 0.72, stroke: sel === 1 ? C.green : C.line, "stroke-width": sel === 1 ? 3 : 1.6 });
          poly(svg, [U1, R, S0, Tt].map(M), { fill: C.amberSoft, "fill-opacity": sel === 2 ? 0.95 : 0.72, stroke: sel === 2 ? "#b36b00" : C.line, "stroke-width": sel === 2 ? 3 : 1.6 });
          seg(svg, M(U1), M(R), { stroke: C.red, "stroke-width": 1.8 });
          rightMark(svg, M(R), M(Q), M(U1), 7);
          letter(svg, M(R), "R", 0, 14);
          label(svg, M([34, 6]), "12", C.red, 11.5);
        }
        poly(svg, [P, U, Tt].map(M), { fill: C.blueSoft, "fill-opacity": 0.88, stroke: sel === 0 ? C.blue : C.ink, "stroke-width": sel === 0 ? 3 : 2.2 });
        seg(svg, M(P), M(Tt), { stroke: C.ink, "stroke-width": 1.8, "stroke-dasharray": fold < 0.1 ? "6 4" : null });
        rightMark(svg, M(Q), M(S0), M(P), 8);
        rightMark(svg, M(S0), M(Q), M(Tt), 8);
        knob(svg, M(U), C.amber);

        letter(svg, M(P), "P", -12, -4);
        letter(svg, M(Q), "Q", -12, 8);
        letter(svg, M(S0), "S", 12, 8);
        letter(svg, M(Tt), "T", 13, 0);
        letter(svg, M(U), "U", fold > 0.5 ? -15 : 13, fold > 0.5 ? -8 : -10);
        dim(svg, M(Q), M(P), "108 cm", { off: -14, size: 12 });
        label(svg, M([50, 108]), "100 cm", fold > 0.4 ? C.grey : C.line, 12, { dy: -11 });
        dim(svg, M(S0), M(Tt), "33 cm", { off: 12, size: 12 });

        calcCard(svg, 416, 14, 240, 282, "Click Any Piece in Fig. B", [
          { head: "① Folded △PUT = 3750 cm²", sub: "½ × (108 − 33) × 100", color: C.blue, active: sel === 0 },
          { head: "② Trapezium PQRU = 60x", sub: "½(12 + 108) × x", color: C.green, active: sel === 1 },
          { head: "③ Trapezium URST = 2250−22.5x", sub: "½(12 + 33)(100 − x)", color: "#b36b00", active: sel === 2 },
        ], "PQST = 7050 ⇒ x = 28 cm", C.green);

        r.set(
          `3750 + 60x + (2250 - 22.5x) = 7050 \\implies 37.5x = 1050 \\implies QR = 28,\\ RS = 72`,
          folded ? true : null,
          "Drag orange corner U across crease PT to fold/unfold the paper! Folding preserves legs PU = 100 cm and UT = 75 cm.",
          { yes: "QR = 28, RS = 72" },
        );
      };

      const sFold = slider({ label: "Fold sheet along PT (or drag corner U!)", min: 0, max: 1, step: 0.02, value: 1, fmt: (v) => (v === 0 ? "Fig. A (Flat)" : v === 1 ? "Fig. B (Folded)" : `${Math.round(v * 100)}%`) });
      sFold.on((v) => { fold = v; draw(); });

      svg.classList.add("g-drag");
      svg.addEventListener("pointerdown", (e) => {
        const p0 = svgPoint(svg, e);
        const upx = M(curU());
        if (Math.hypot(p0[0] - upx[0], p0[1] - upx[1]) < 26) {
          e.preventDefault();
          svg.setPointerCapture(e.pointerId);
          const a0 = M(U0), a1 = M(U1), vx = a1[0] - a0[0], vy = a1[1] - a0[1], v2 = vx * vx + vy * vy;
          const move = (ev) => {
            const p = svgPoint(svg, ev);
            sFold.set(Math.round(Math.max(0, Math.min(1, ((p[0] - a0[0]) * vx + (p[1] - a0[1]) * vy) / v2)) * 50) / 50);
          };
          const up = () => { svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerup", up); };
          svg.addEventListener("pointermove", move);
          svg.addEventListener("pointerup", up);
          return;
        }
        if (fold > 0.88) {
          if (inPoly(p0, [P, U1, Tt].map(M))) sel = sel === 0 ? -1 : 0;
          else if (inPoly(p0, [P, Q, R, U1].map(M))) sel = sel === 1 ? -1 : 1;
          else if (inPoly(p0, [U1, R, S0, Tt].map(M))) sel = sel === 2 ? -1 : 2;
          draw();
        }
      });

      host.append(
        question("Q23 (Challenge). Grab orange corner $U$ to fold Fig. A into Fig. B, and tap any of the 3 pieces!"),
        svg, sFold.el,
        buttonRow([["Unfold (Fig. A)", () => sFold.set(0)], ["Fold (Fig. B)", () => sFold.set(1)]]),
        r.el,
      );
      draw();
      return () => sFold.stop();
    },

    // Tab 2: Drag point R along QS to test candidate x!
    (host) => {
      const svg = scene(670, 315);
      const r = roomyReadout();
      const M = frame(2.05, 88, 252);
      let x = 28;
      const P = [0, 108], Q = [0, 0], S0 = [100, 0], Tt = [100, 33];

      const draw = () => {
        clear(svg);
        const book = x === 28;
        const U = [x, 12], R = [x, 0];
        const pqru = 60 * x, urst = 2250 - 22.5 * x, sum = 3750 + pqru + urst;
        const pu = Math.hypot(x, 96);

        poly(svg, [P, Q, R, U].map(M), { fill: C.greenSoft, stroke: C.line, "stroke-width": 1.8 });
        poly(svg, [U, R, S0, Tt].map(M), { fill: C.amberSoft, stroke: C.line, "stroke-width": 1.8 });
        poly(svg, [P, U, Tt].map(M), { fill: C.blueSoft, stroke: C.line, "stroke-width": 2 });
        seg(svg, M(U), M(R), { stroke: C.red, "stroke-width": 2 });
        rightMark(svg, M(R), M(Q), M(U), 7);
        if (book) rightMark(svg, M(U), M(P), M(Tt), 8, { stroke: C.green, "stroke-width": 2 });
        knob(svg, M(R), book ? C.green : C.amber);

        letter(svg, M(P), "P", -12, -4);
        letter(svg, M(Q), "Q", -12, 8);
        letter(svg, M(S0), "S", 12, 8);
        letter(svg, M(Tt), "T", 13, 0);
        letter(svg, M(U), "U", -11, -8);
        dim(svg, M(Q), M(R), `${x}`, { off: 20, color: book ? C.green : C.red, size: 12.5 });
        dim(svg, M(R), M(S0), `${100 - x}`, { off: 20, color: book ? C.green : "#b36b00", size: 12.5 });

        calcCard(svg, 416, 14, 240, 282, `Test QR = x = ${x} cm`, [
          { head: `PQRU = 60(${x}) = ${fmt(pqru)} cm²`, sub: `URST = ${fmt(urst)} cm²`, color: C.green, active: false },
          { head: `Sum = 3750 + ${fmt(pqru + urst)}`, sub: `= ${fmt(sum)} cm²  (need 7050)`, color: book ? C.green : C.red, active: true },
          { head: `Check PU = ${fmt(pu, 1)} cm`, sub: book ? "✓ Matches unfolded 100 cm!" : "✗ Unfolded PU must be 100 cm", color: book ? C.green : C.grey, active: false },
        ], book ? "✓ QR = 28, RS = 72 cm" : "Drag R until sum = 7050", book ? C.green : C.red);

        r.set(
          `x = ${x}:\\ 6000 + 37.5(${x}) = ${fmt(sum)}\\ ${book ? "=" : "\\ne"}\\ 7050`,
          book,
          book ? "Exact match! Only at x = 28 cm does the area sum equal 7050 cm² (and PU = 100 cm)." : "Drag orange point R along QS until the three pieces add up to trapezium PQST (7050 cm²)!",
          { yes: "QR = 28, RS = 72", no: "≠ 7050 cm²" },
        );
      };

      const sX = slider({ label: "Position QR = x (or drag R on QS!)", min: 10, max: 60, step: 1, value: 28, fmt: (v) => `${v} cm` });
      sX.on((v) => { x = v; draw(); });
      dragPoint(svg, () => M([x, 0]), (p) => sX.set(Math.round(Math.max(10, Math.min(60, (p[0] - 88) / 2.05)))));

      host.append(question("Drag point $R$ along $QS$ to solve $3750 + 60x + (2250 - 22.5x) = 7050$!"), svg, sX.el, buttonRow([["Book answer: x = 28 cm", () => sX.set(28)]]), r.el);
      draw();
      return () => sX.stop();
    },
  ]);
}

/* ================================================================ Q24 Layer Switchboard + Click Inspector */

function q24(root) {
  const svg = scene(670, 320);
  const r = roomyReadout();
  const side = 278;
  const Mv = [48, 286], Wv = [Mv[0] + side, Mv[1]];
  const Pv = [Mv[0] + side / 2, Mv[1] - (side * Math.sqrt(3)) / 2];
  const at = (p, m, w) => [p * Pv[0] + m * Mv[0] + w * Wv[0], p * Pv[1] + m * Mv[1] + w * Wv[1]];

  const on = [true, true, true];
  let eachArea = 32; // book: 32 cm²
  let method = 0;
  let picked = -1;

  const getRegions = () => {
    const t = Math.sqrt(eachArea / 50), e = 1 - t;
    const L = at(t, e, 0), Q = at(e, t, 0), U = at(t, 0, e), R = at(e, 0, t), V = at(0, t, e), N = at(0, e, t);
    const A = at(1 - 2 * e, e, e), B = at(e, 1 - 2 * e, e), Cc = at(e, e, 1 - 2 * e);
    return {
      L, Q, U, R, V, N, A, B, Cc,
      tris: [
        { pts: [Pv, Q, R], fill: "#4f86f7", name: "△PQR" },
        { pts: [L, Mv, N], fill: "#2db36b", name: "△LMN" },
        { pts: [U, V, Wv], fill: "#f29d35", name: "△UVW" },
      ],
      regs: [
        { pts: [Pv, L, A, U], mask: [0], sym: "x", col: C.pink, desc: "Top shaded corner (x): inside △PQR ONLY → 1 layer!" },
        { pts: [Mv, Q, B, V], mask: [1], sym: "x", col: C.pink, desc: "Left shaded corner (x): inside △LMN ONLY → 1 layer!" },
        { pts: [Wv, R, Cc, N], mask: [2], sym: "x", col: C.pink, desc: "Right shaded corner (x): inside △UVW ONLY → 1 layer!" },
        { pts: [L, A, B, Q], mask: [0, 1], sym: "y", col: C.green, desc: "White piece (y): shared by △PQR & △LMN → 2 layers!" },
        { pts: [U, A, Cc, R], mask: [0, 2], sym: "y", col: C.green, desc: "White piece (y): shared by △PQR & △UVW → 2 layers!" },
        { pts: [V, B, Cc, N], mask: [1, 2], sym: "y", col: C.green, desc: "White piece (y): shared by △LMN & △UVW → 2 layers!" },
        { pts: [A, B, Cc], mask: [0, 1, 2], sym: "ABC", col: C.blue, desc: "Centre △ABC: covered by ALL THREE triangles → 3 layers!" },
      ],
    };
  };

  const draw = () => {
    clear(svg);
    const { L, Q, U, R, V, N, A, B, Cc, tris, regs } = getRegions();
    const t = Math.sqrt(eachArea / 50);
    const abc = 50 * (3 * t - 2) ** 2;
    const xVal = 100 * (1 - t) ** 2;
    const yVal = (eachArea - xVal - abc) / 2;
    const shaded = 2 * 50 - 3 * eachArea + abc;

    poly(svg, [Pv, Mv, Wv], { fill: "#fff", stroke: C.line, "stroke-width": 2.2 });
    if (method === 0) {
      tris.forEach((tr, i) => {
        if (on[i]) poly(svg, tr.pts, { fill: tr.fill, "fill-opacity": 0.28, stroke: tr.fill, "stroke-width": 2.2 });
      });
    } else {
      for (const piece of [[Pv, L, A, U], [Mv, Q, B, V], [Wv, R, Cc, N]]) poly(svg, piece, { fill: C.pinkSoft, stroke: C.pink, "stroke-width": 1.6 });
      poly(svg, [A, B, Cc], { fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.6 });
    }
    if (picked >= 0) {
      poly(svg, regs[picked].pts, { fill: "none", stroke: C.red, "stroke-width": 3.4 });
    }
    seg(svg, Q, R, { "stroke-width": 1.6 });
    seg(svg, L, N, { "stroke-width": 1.6 });
    seg(svg, U, V, { "stroke-width": 1.6 });

    regs.forEach((rg) => {
      const c = mid(...rg.pts);
      const cnt = rg.mask.filter((i) => on[i]).length;
      if (method === 0) {
        if (cnt > 0) tag(svg, c, `${cnt}×`, cnt === 1 ? C.pink : cnt === 2 ? C.green : C.blue, 13);
      } else {
        label(svg, c, rg.sym === "ABC" ? fmt(abc, 1) : rg.sym, rg.col, rg.sym === "ABC" ? 15 : 18, { "font-style": rg.sym === "ABC" ? "normal" : "italic", "font-family": "Times New Roman, serif" });
      }
    });

    letter(svg, Pv, "P", 0, -13);
    letter(svg, Mv, "M", -13, 6);
    letter(svg, Wv, "W", 13, 6);
    letter(svg, L, "L", -13, 0);
    letter(svg, Q, "Q", -13, 0);
    letter(svg, U, "U", 13, 0);
    letter(svg, R, "R", 13, 0);
    letter(svg, V, "V", 0, 15);
    letter(svg, N, "N", 0, 15);

    if (method === 0) {
      calcCard(svg, 392, 16, 262, 286, "Inclusion-Exclusion (Click Regions!)", [
        { head: "Corners (x): 1×   Sides (y): 2×", sub: `Centre △ABC (${fmt(abc, 1)} cm²): 3×`, color: C.ink, active: false },
        { head: "2(△PMW) − 3(small △) + △ABC", sub: `= 2(50) − 3(${eachArea}) + ${fmt(abc, 1)}`, color: C.blue, active: true },
        { head: "Why?  x: 2−1=1,  y: 2−2=0", sub: "ABC: 2 − 3 + 1 = 0 (cancels!)", color: C.grey, active: false },
      ], `Shaded = ${fmt(shaded, 1)} cm²`, eachArea === 32 ? C.pink : C.ink);
    } else {
      calcCard(svg, 392, 16, 262, 286, "Simultaneous Equations (x, y)", [
        { head: `① △PMW:  3x + 3y + ${fmt(abc, 1)} = 50`, sub: `② △PQR:   x + 2y + ${fmt(abc, 1)} = ${eachArea}`, color: C.ink, active: false },
        { head: "Eliminate y:  ① × 2 − ② × 3", sub: `3x − ${fmt(abc, 1)} = 100 − ${3 * eachArea}`, color: C.blue, active: true },
        { head: `x = ${fmt(xVal, 1)},  y = ${fmt(yVal, 1)}`, sub: `Shaded = 3x = ${fmt(3 * xVal, 1)} cm²`, color: C.pink, active: false },
      ], `Shaded (3x) = ${fmt(3 * xVal, 1)} cm²`, eachArea === 32 ? C.pink : C.ink);
    }

    r.set(
      `2(50) - 3(${eachArea}) + ${fmt(abc, 1)} = ${fmt(shaded, 1)}\\text{ cm}^2`,
      eachArea === 32 ? true : null,
      picked >= 0 ? regs[picked].desc : "Click any of the 7 regions inside △PMW to inspect its layers, or toggle △PQR / △LMN / △UVW above!",
      { yes: "book: 12 cm²" },
    );
  };

  svg.addEventListener("click", (e) => {
    const p = svgPoint(svg, e);
    const { regs } = getRegions();
    const hit = regs.findIndex((rg) => inPoly(p, rg.pts));
    picked = hit === picked ? -1 : hit;
    draw();
  });

  const tRow = tools([
    ["△PQR", (_, b) => { on[0] = !on[0]; b.classList.toggle("on", on[0]); draw(); }],
    ["△LMN", (_, b) => { on[1] = !on[1]; b.classList.toggle("on", on[1]); draw(); }],
    ["△UVW", (_, b) => { on[2] = !on[2]; b.classList.toggle("on", on[2]); draw(); }],
    ["Switch: Layer Count ↔ x, y Equations", (v) => { method = v ? 1 : 0; draw(); }, true],
  ]);
  [0, 1, 2].forEach((i) => tRow.children[i].classList.add("on"));

  const sArea = slider({ label: "Each small equilateral △ area (book: 32 cm²)", min: 28, max: 38, step: 1, value: 32, play: false, fmt: (v) => `${v} cm²` });
  sArea.on((v) => { eachArea = v; draw(); });

  root.append(
    question("Q24 (Challenge). Toggle $\\triangle PQR$, $\\triangle LMN$, $\\triangle UVW$, click any region to see its layer count, or vary the small triangle area!"),
    tRow, svg, sArea.el,
    buttonRow([["Book figure: 32 cm² each", () => { on[0] = on[1] = on[2] = true; [0, 1, 2].forEach((i) => tRow.children[i].classList.add("on")); sArea.set(32); }]]),
    r.el,
  );
  draw();
  return () => sArea.stop();
}

const REGISTRY = { q2, q4, q6, q11, q14, q17, q18, q19, q23, q24 };

let stopGraphic = () => {};

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root, part) {
  stopGraphic();
  stopGraphic = REGISTRY[id]?.(root, part) || (() => {});
}
