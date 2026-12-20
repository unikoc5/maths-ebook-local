/**
 * Interactive graphics for the green-diamond questions in JM09 (A).
 * Each one lets the unknown move, and checks the same relation as the ANS.
 */

import { C, S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner } from "../../engine/widgets/studio.js";

const DEG = Math.PI / 180;

function xy(cx, cy, deg, r) {
  const a = -deg * DEG;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function ray(svg, cx, cy, deg, r, color, width = 2.4) {
  const [x, y] = xy(cx, cy, deg, r);
  S("line", {
    x1: cx, y1: cy, x2: x, y2: y,
    stroke: color, "stroke-width": width, "stroke-linecap": "round",
  }, svg);
  return [x, y];
}

function arc(svg, cx, cy, r, a0, a1, fill) {
  const span = ((a1 - a0) % 360 + 360) % 360;
  const large = span > 180 ? 1 : 0;
  const [x0, y0] = xy(cx, cy, a0, r);
  const [x1, y1] = xy(cx, cy, a1, r);
  S("path", {
    d: `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${large} 0 ${x1},${y1} Z`,
    fill, stroke: "none", opacity: 0.9,
  }, svg);
}

function tag(svg, cx, cy, deg, r, text, color = C.ink) {
  const [x, y] = xy(cx, cy, deg, r);
  T(svg, x, y, text, { fill: color, "font-size": 20, "font-weight": 700, "text-anchor": "middle" });
}

function rightAngle(svg, cx, cy, deg, size = 12) {
  const [x1, y1] = xy(cx, cy, deg, size);
  const [x2, y2] = xy(cx, cy, deg + 90, size);
  const [x3, y3] = xy(cx, cy, deg + 45, size * Math.SQRT2);
  S("polyline", {
    points: `${x1},${y1} ${x3},${y3} ${x2},${y2}`,
    fill: "none", stroke: C.ink, "stroke-width": 1.4,
  }, svg);
}

function mount(root, spec) {
  const { root: wrap, stage } = shell("Angle Explorer", "lab", [
    "Slide ", H("b", {}, [spec.slider]), " until the geometric condition balances — then check your exact answer!",
  ]);
  const promptEl = H("div", { style: "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;font-size:13.5px;font-weight:700;color:#0f172a;text-align:center" }, [spec.title.replace(/\$([^$]+)\$/g, "$1")]);
  const svg = scene(640, 300); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const s = slider({ label: spec.slider, min: spec.min, max: spec.max, step: spec.step ?? 1, value: spec.value, play: false });
  const bannerSlot = H("div");
  const tabSlot = H("div");
  const actRow = H("div", { style: "display:flex;gap:8px;justify-content:center;flex-wrap:wrap" });
  const checkBtn = H("button", { class: "x2-btn amb" }, ["Hint: Snap to Solution"]);
  checkBtn.addEventListener("click", () => { s.set(spec.book); redraw(spec.book); });
  actRow.append(checkBtn);

  const redraw = (v) => {
    clear(svg);
    spec.draw(svg, v);
    const res = spec.check(v);
    bannerSlot.replaceChildren(
      res.ok
        ? banner("done", res.caption, [tex(res.tex)], tex(`${spec.slider.split(" ")[0]} = ${v}`))
        : banner("wait", res.caption, [tex(res.tex)], null),
    );
  };

  if (spec.parts) {
    let active = 0;
    const bar = H("div", { class: "x2-segs" });
    const drawTabs = () => {
      bar.replaceChildren(...spec.parts.map((p, i) => {
        const b = H("button", { class: `x2-seg${i === active ? " on" : ""}` }, [`Part ${p.name}`]);
        b.addEventListener("click", () => {
          active = i;
          Object.assign(spec, spec.parts[i]);
          promptEl.textContent = spec.title.replace(/\$([^$]+)\$/g, "$1");
          const inp = s.el.querySelector("input[type='range']");
          if (inp) { inp.min = String(spec.min); inp.max = String(spec.max); inp.step = String(spec.step ?? 1); }
          s.set(spec.value);
          drawTabs();
          redraw(s.get());
        });
        return b;
      }));
    };
    drawTabs();
    tabSlot.append(bar);
  }

  stage.append(tabSlot, promptEl, canvas, s.el, actRow, bannerSlot);
  root.append(wrap);
  s.on(redraw);
  redraw(s.get());
  return { setSpec(next) { Object.assign(spec, next); } };
}

function near(v, book) {
  return Math.abs(v - book) < 0.051;
}

/* ---------- Q2: adjacent angles on a straight line ---------- */
function q2(root) {
  const parts = [
    {
      name: "(a)",
      title: "AOD is a straight line. The two marked angles are equal, and one angle is a right angle. Find $x$.",
      lets: ["$x + x + 90^\\circ = 180^\\circ$", "adj. ∠s on st. line"],
      slider: "x (°)", min: 15, max: 75, value: 30, book: 45,
      draw(svg, x) {
        const cx = 230, cy = 168;
        // Straight line AOD. From OD: x, then x, then 90°. The 90° ray lands on OA only when x = 45.
        ray(svg, cx, cy, 180, 150, C.line);
        ray(svg, cx, cy, 0, 150, C.line);
        ray(svg, cx, cy, x, 130, C.blue);
        ray(svg, cx, cy, 2 * x, 125, C.green);
        ray(svg, cx, cy, 2 * x + 90, 115, C.amber);
        arc(svg, cx, cy, 42, 0, x, C.blueSoft);
        arc(svg, cx, cy, 58, x, 2 * x, C.greenSoft);
        arc(svg, cx, cy, 74, 2 * x, 2 * x + 90, C.amberSoft);
        rightAngle(svg, cx, cy, 2 * x);
        tag(svg, cx, cy, x / 2, 80, `${x}°`, C.blue);
        tag(svg, cx, cy, x + x / 2, 96, `${x}°`, C.green);
        tag(svg, cx, cy, 2 * x + 45, 112, "90°", C.amber);
      },
      check(x) {
        const ok = near(x, 45);
        return { tex: `${x} + ${x} + 90 = ${2 * x + 90}`, ok, caption: ok ? "The straight line is filled: x = 45°." : "These three angles must add to 180°." };
      },
    },
    {
      name: "(b)",
      title: "AOD is a straight line. Find $x$.",
      lets: ["$55^\\circ + 30^\\circ + (x + 15^\\circ) = 180^\\circ$"],
      slider: "x (°)", min: 40, max: 110, value: 60, book: 80,
      draw(svg, x) {
        const cx = 250, cy = 185;
        const c = x + 15;
        ray(svg, cx, cy, 180, 160, C.line);
        ray(svg, cx, cy, 0, 160, C.line);
        ray(svg, cx, cy, 55, 130, C.blue);
        ray(svg, cx, cy, 85, 125, C.green);
        ray(svg, cx, cy, 85 + c, 120, C.amber);
        arc(svg, cx, cy, 44, 0, 55, C.blueSoft);
        arc(svg, cx, cy, 60, 55, 85, C.greenSoft);
        arc(svg, cx, cy, 76, 85, 85 + c, C.amberSoft);
        tag(svg, cx, cy, 27, 82, "55°", C.blue);
        tag(svg, cx, cy, 70, 96, "30°", C.green);
        tag(svg, cx, cy, 85 + c / 2, 112, `${c}°`, C.amber);
      },
      check(x) {
        const sum = 55 + 30 + x + 15;
        const ok = near(sum, 180);
        return { tex: `55 + 30 + (${x} + 15) = ${sum}`, ok, caption: ok ? "x = 80°." : "Move x until the three angles make a straight line." };
      },
    },
  ];
  const spec = { ...parts[0], parts };
  mount(root, spec);
}

/* ---------- Q5: angles at a point ---------- */
function q5(root) {
  mount(root, {
    title: "The angles meet at a point. Find $x$ in figure (a).",
    lets: ["$60^\\circ + x + 90^\\circ + (x - 14^\\circ) = 360^\\circ$", "∠s at a pt."],
    slider: "x (°)", min: 70, max: 150, value: 90, book: 112,
    draw(svg, x) {
      const cx = 250, cy = 155;
      const bits = [
        [60, "60°", C.blue, C.blueSoft],
        [x, `${x}°`, C.green, C.greenSoft],
        [90, "90°", C.amber, C.amberSoft],
        [Math.max(0, x - 14), `${x - 14}°`, C.pink, C.pinkSoft],
      ];
      let a = 0;
      for (const [size, label, stroke, fill] of bits) {
        ray(svg, cx, cy, a, 125, stroke);
        arc(svg, cx, cy, 72, a, a + size, fill);
        tag(svg, cx, cy, a + size / 2, 100, label, stroke);
        a += size;
      }
      ray(svg, cx, cy, a, 125, C.line);
      rightAngle(svg, cx, cy, 60 + x);
    },
    check(x) {
      const sum = 60 + x + 90 + (x - 14);
      const ok = near(sum, 360);
      return { tex: `60 + ${x} + 90 + (${x} - 14) = ${sum}`, ok, caption: ok ? "A full turn: x = 112°." : "Angles at a point add to 360°." };
    },
  });
}

/* ---------- Q7: vertically opposite ---------- */
function q7(root) {
  mount(root, {
    title: "AB and CD intersect at O. The vertically opposite angles are $y$ and $3y - 80^\\circ$.",
    lets: ["$y = 3y - 80^\\circ$", "vert. opp. ∠s"],
    slider: "y (°)", min: 20, max: 70, value: 30, book: 40,
    draw(svg, y) {
      const other = 3 * y - 80;
      const cx = 230, cy = 155;
      // Both lines stay straight, so the opposite angle is really y. The algebra is the caption.
      ray(svg, cx, cy, 0, 150, C.line);
      ray(svg, cx, cy, 180, 150, C.line);
      ray(svg, cx, cy, y, 140, C.blue);
      ray(svg, cx, cy, 180 + y, 140, C.blue);
      arc(svg, cx, cy, 46, 0, y, C.blueSoft);
      arc(svg, cx, cy, 46, 180, 180 + y, C.greenSoft);
      tag(svg, cx, cy, y / 2, 78, `${y}°`, C.blue);
      tag(svg, cx, cy, 180 + y / 2, 86, `${y}°`, C.green);
      const ok = near(y, other);
      T(svg, 390, 56, `3y − 80 = ${other}°`, {
        fill: ok ? C.green : C.red, "font-size": 22, "font-weight": 700,
      });
    },
    check(y) {
      const other = 3 * y - 80;
      const ok = near(y, other);
      return { tex: `y = ${y},\\quad 3y - 80 = ${other}`, ok, caption: ok ? "Vertically opposite angles match: y = 40°." : "These two angles have to be equal." };
    },
  });
}

/* ---------- Q10: a ratio across vertically opposite angles ---------- */
function q10(root) {
  mount(root, {
    title: "AB and CD intersect at O, and $\\angle BOC = 5\\angle AOE$. The given angle on the straight line is $55^\\circ$.",
    lets: ["$\\angle BOC + 55^\\circ = 180^\\circ$", "$\\angle AOE = \\angle BOC / 5$"],
    slider: "∠BOC (°)", min: 80, max: 160, value: 100, book: 125,
    draw(svg, boc) {
      const aoe = boc / 5;
      const adj = 180 - boc;
      const cx = 250, cy = 155;
      ray(svg, cx, cy, 0, 145, C.line);
      ray(svg, cx, cy, 180, 145, C.line);
      ray(svg, cx, cy, boc, 130, C.blue);
      ray(svg, cx, cy, 180 + aoe, 120, C.green);
      arc(svg, cx, cy, 50, 0, boc, C.blueSoft);
      arc(svg, cx, cy, 68, boc, 180, C.amberSoft);
      arc(svg, cx, cy, 64, 180, 180 + aoe, C.greenSoft);
      tag(svg, cx, cy, boc / 2, 86, `${Math.round(boc)}°`, C.blue);
      tag(svg, cx, cy, boc + adj / 2, 104, `${Math.round(adj)}°`, C.amber);
      tag(svg, cx, cy, 180 + aoe / 2, 96, `${+(aoe).toFixed(1)}°`, C.green);
    },
    check(boc) {
      const rest = 180 - boc;
      const ok = near(boc, 125);
      return { tex: `\\angle BOC + 55 = ${boc} + 55 = ${boc + 55}`, ok, caption: ok ? "∠BOC = 125°, so ∠AOE = 25° and ∠DOE = 100°." : "∠BOC and 55° are adjacent on a straight line." };
    },
  });
}

/* ---------- Q12: angles subtracted along a straight line ---------- */
function q12(root) {
  mount(root, {
    title: "$\\angle AOD = 161^\\circ$, $\\angle AOC = 138^\\circ$ and $\\angle AOB = 2\\angle COD$.",
    lets: ["(a) $\\angle COD = 161^\\circ - 138^\\circ$", "(b) $\\angle BOC = 138^\\circ - 2\\angle COD$"],
    slider: "∠COD (°)", min: 8, max: 40, value: 15, book: 23,
    draw(svg, cod) {
      const cx = 250, cy = 175;
      const aod = 138 + cod;
      ray(svg, cx, cy, 180, 150, C.line);
      ray(svg, cx, cy, 0, 150, C.line);
      ray(svg, cx, cy, aod, 130, C.ink);
      ray(svg, cx, cy, 138, 125, C.blue);
      ray(svg, cx, cy, 138 - 2 * cod, 115, C.green);
      arc(svg, cx, cy, 72, 0, aod, C.amberSoft);
      arc(svg, cx, cy, 48, 138, aod, C.blueSoft);
      tag(svg, cx, cy, 138 + cod / 2, 84, `${cod}°`, C.blue);
      tag(svg, cx, cy, aod / 2, 112, `${aod}°`, C.amber);
    },
    check(cod) {
      const ok = near(cod, 23);
      const boc = 138 - 2 * cod;
      return { tex: `161 - 138 = ${161 - 138},\\quad \\angle BOC = 138 - 2(${cod}) = ${boc}`, ok, caption: ok ? "∠COD = 23° and ∠BOC = 92°." : "∠COD is the gap between 161° and 138°." };
    },
  });
}

/* ---------- Q14: two straight lines overlapping ---------- */
function q14(root) {
  mount(root, {
    title: "AOD is a straight line. $\\angle AOC = 123^\\circ$ and $\\angle BOD = 135^\\circ$. Find $\\angle BOC$.",
    lets: ["$\\angle COD = 180^\\circ - 123^\\circ$", "$\\angle BOC + \\angle COD = 135^\\circ$"],
    slider: "∠BOC (°)", min: 40, max: 110, value: 60, book: 78,
    draw(svg, boc) {
      const cx = 250, cy = 175;
      ray(svg, cx, cy, 180, 155, C.line);
      ray(svg, cx, cy, 0, 155, C.line);
      ray(svg, cx, cy, 123, 130, C.blue);
      ray(svg, cx, cy, 123 - boc, 120, C.green);
      arc(svg, cx, cy, 74, 0, 123, C.blueSoft);
      arc(svg, cx, cy, 50, 123 - boc, 123, C.greenSoft);
      arc(svg, cx, cy, 36, 123, 180, C.amberSoft);
      tag(svg, cx, cy, 60, 114, "123°", C.blue);
      tag(svg, cx, cy, 123 - boc / 2, 74, `${boc}°`, C.green);
      tag(svg, cx, cy, 151, 70, "57°", C.ink);
    },
    check(boc) {
      const ok = near(boc, 78);
      return { tex: `\\angle COD = 57,\\quad ${boc} + 57 = ${boc + 57}`, ok, caption: ok ? "∠BOC = 78°. The 135° angle is ∠BOC + ∠COD." : "∠BOD is 135°, so ∠BOC + 57° should be 135°." };
    },
  });
}

/* ---------- Q18: equal angles on a straight line ---------- */
function q18(root) {
  mount(root, {
    title: "AOB, COD and EOF are straight lines, and $\\angle AOC = \\angle BOE$. The vertically opposite angle is $104^\\circ$.",
    lets: ["$\\angle COE = 104^\\circ$", "$2\\angle AOC + 104^\\circ = 180^\\circ$"],
    slider: "∠AOC (°)", min: 15, max: 60, value: 25, book: 38,
    draw(svg, aoc) {
      const cx = 250, cy = 155;
      ray(svg, cx, cy, 0, 145, C.line);
      ray(svg, cx, cy, 180, 145, C.line);
      ray(svg, cx, cy, aoc, 125, C.blue);
      ray(svg, cx, cy, 180 - aoc, 125, C.blue);
      ray(svg, cx, cy, 180 + 104, 120, C.amber);
      arc(svg, cx, cy, 46, 0, aoc, C.blueSoft);
      arc(svg, cx, cy, 46, 180 - aoc, 180, C.blueSoft);
      arc(svg, cx, cy, 64, 180, 180 + 104, C.amberSoft);
      tag(svg, cx, cy, aoc / 2, 78, `${aoc}°`, C.blue);
      tag(svg, cx, cy, 180 - aoc / 2, 78, `${aoc}°`, C.blue);
      tag(svg, cx, cy, 180 + 52, 100, "104°", C.amber);
    },
    check(aoc) {
      const sum = 2 * aoc + 104;
      const ok = near(sum, 180);
      return { tex: `2(${aoc}) + 104 = ${sum}`, ok, caption: ok ? "∠AOC = 38°." : "The two equal angles and 104° make a straight line." };
    },
  });
}

/* ---------- Q23: bisector of a reflex angle ---------- */
function q23(root) {
  mount(root, {
    title: "In $\\triangle AOB$, the angles at A and B are $50^\\circ$ and $60^\\circ$. OC bisects reflex $\\angle AOB$.",
    lets: ["$\\angle AOB = 70^\\circ$", "$70^\\circ + 2\\angle AOC = 360^\\circ$"],
    slider: "∠AOC (°)", min: 100, max: 180, value: 120, book: 145,
    draw(svg, aoc) {
      const cx = 280, cy = 170;
      ray(svg, cx, cy, 110, 150, C.line);
      ray(svg, cx, cy, 180, 150, C.line);
      ray(svg, cx, cy, 180 + aoc, 140, C.green);
      ray(svg, cx, cy, 180 + 2 * aoc, 130, C.blue);
      arc(svg, cx, cy, 40, 110, 180, C.amberSoft);
      arc(svg, cx, cy, 78, 180, 180 + aoc, C.greenSoft);
      arc(svg, cx, cy, 78, 180 + aoc, 180 + 2 * aoc, C.blueSoft);
      tag(svg, cx, cy, 145, 62, "70°", C.amber);
      tag(svg, cx, cy, 180 + aoc / 2, 112, `${aoc}°`, C.green);
      tag(svg, cx, cy, 180 + aoc + aoc / 2, 112, `${aoc}°`, C.blue);
    },
    check(aoc) {
      const ok = near(aoc, 145);
      return { tex: `70 + 2(${aoc}) = ${70 + 2 * aoc}`, ok, caption: ok ? "Each half of the reflex angle is 145°." : "The 70° angle and the two equal halves make 360°." };
    },
  });
}

/* ---------- Q27: a ratio of angles at a point ---------- */
function q27(root) {
  mount(root, {
    title: "$\\angle AOC = \\angle BOC$ and $\\angle AOB = \\dfrac{8}{11}\\angle AOC$. One angle at the point is a right angle.",
    lets: ["$\\dfrac{8}{11}\\angle AOC + \\angle AOC + \\angle AOC = 360^\\circ$"],
    slider: "∠AOC (°)", min: 90, max: 170, value: 110, book: 132,
    draw(svg, aoc) {
      const aob = (8 / 11) * aoc;
      const cx = 250, cy = 155;
      ray(svg, cx, cy, 0, 140, C.line);
      ray(svg, cx, cy, 90, 120, C.ink);
      ray(svg, cx, cy, 90 + aob, 130, C.blue);
      ray(svg, cx, cy, 90 + aob + aoc, 130, C.green);
      rightAngle(svg, cx, cy, 0);
      arc(svg, cx, cy, 48, 90, 90 + aob, C.blueSoft);
      arc(svg, cx, cy, 64, 90 + aob, 90 + aob + aoc, C.greenSoft);
      tag(svg, cx, cy, 90 + aob / 2, 86, `${Math.round(aob)}°`, C.blue);
      tag(svg, cx, cy, 90 + aob + aoc / 2, 104, `${Math.round(aoc)}°`, C.green);
    },
    check(aoc) {
      const sum = (8 / 11) * aoc + aoc + aoc;
      const ok = near(aoc, 132);
      return { tex: `\\dfrac{30}{11} \\times ${aoc} = ${sum.toFixed(1)}`, ok, caption: ok ? "∠AOC = 132°, so ∠AOB = 96° and ∠COD = 42°." : "The three angles at the point must add to 360°." };
    },
  });
}

/* ---------- Q28: does the ray bisect the reflex angle? ---------- */
function q28(root) {
  mount(root, {
    title: "AB and CD intersect at O. $\\angle DOF = 90^\\circ$ is split into two equal angles $y$. Does $OE$ bisect reflex $\\angle BOF$?",
    lets: ["$y + y = 90^\\circ$", "Reflex $\\angle BOF = 360^\\circ - y$"],
    slider: "y (°)", min: 20, max: 70, value: 30, book: 45,
    draw(svg, y) {
      const cx = 250, cy = 155;
      ray(svg, cx, cy, 0, 145, C.line);
      ray(svg, cx, cy, 180, 145, C.line);
      ray(svg, cx, cy, 270, 120, C.ink);
      ray(svg, cx, cy, 270 - y, 125, C.blue);
      ray(svg, cx, cy, 180 + y, 120, C.green);
      rightAngle(svg, cx, cy, 180);
      arc(svg, cx, cy, 44, 270 - y, 270, C.blueSoft);
      arc(svg, cx, cy, 44, 180, 180 + y, C.greenSoft);
      tag(svg, cx, cy, 270 - y / 2, 70, `${y}°`, C.blue);
      tag(svg, cx, cy, 180 + y / 2, 98, `${y}°`, C.green);
      const reflex = 360 - y;
      const half = (7 * y) / 2;
      T(svg, 430, 70, `reflex ∠BOF = ${reflex}°`, { fill: C.ink, "font-size": 14 });
      T(svg, 430, 94, `∠BOE = ${half}°`, { fill: C.green, "font-size": 14 });
    },
    check(y) {
      const reflex = 360 - y;
      const boe = (7 * y) / 2;
      const ok = near(y, 45);
      return { tex: `\\dfrac{7}{2} \\times ${y} = ${boe},\\quad \\dfrac{1}{2}(${reflex}) = ${reflex / 2}`, ok, caption: ok ? "Yes. ∠BOE is half of reflex ∠BOF." : "First make the two y angles fill the right angle." };
    },
  });
}

const REGISTRY = { q2, q5, q7, q10, q12, q14, q18, q23, q27, q28 };

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root) {
  REGISTRY[id]?.(root);
}
