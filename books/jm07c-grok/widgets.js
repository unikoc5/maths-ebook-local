/**
 * Interactive graphics for the JM07 (C) diamond questions.
 * The slider moves one quantity; the readout follows the teacher's working.
 */

import { C, S, T, H, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";

function txt(svg, x, y, s, attrs = {}) {
  T(svg, x, y, s, { "font-size": 15, "font-weight": 650, fill: C.line, ...attrs });
}

function say(r, latex, ok, caption) {
  r.set(latex, ok ? true : null, caption, { yes: "book's answer" });
}

function near(v, book, eps = 0.03) {
  return Math.abs(v - book) < eps;
}

function tabRow(names, start, onChange) {
  const row = H("div", { class: "g-tabs" });
  names.forEach((name, i) => {
    row.append(H("button", {
      type: "button",
      class: i === start ? "on" : "",
      onclick: (event) => {
        [...row.children].forEach((b) => b.classList.toggle("on", b === event.currentTarget));
        onChange(i);
      },
    }, [name]));
  });
  return row;
}

function pages(root, names, builders, startName) {
  const start = Math.max(0, names.indexOf(startName));
  const host = document.createElement("div");
  let stop = () => {};
  const show = (i) => {
    stop();
    host.replaceChildren();
    stop = builders[i](host) || (() => {});
  };
  root.append(tabRow(names, start, show), host);
  show(start);
  return () => stop();
}

function chrome(root, spec, draw) {
  const svg = scene(spec.w || 640, spec.h || 220);
  const s = slider({
    label: spec.slider,
    min: spec.min,
    max: spec.max,
    step: spec.step,
    value: spec.book,
    fmt: (v) => spec.show ? spec.show(v) : `${fmt(v)} ${spec.unit || ""}`.trim(),
  });
  const r = readout();
  r.el.querySelector(".g-expr").style.padding = "4px 0";
  root.append(
    question(spec.title, spec.notes || []),
    svg,
    s.el,
    r.el,
    buttonRow([[spec.bookLabel || "Book value", () => s.set(spec.book)]]),
  );
  const paint = (v) => draw(svg, r, v);
  s.on(paint);
  paint(s.get());
  return () => s.stop();
}

function q5(root) {
  return pages(root, ["(a) surface", "(b) cost"], [
    (host) => chrome(host, {
      title: "Q5 (a). A box $1.5$ m by $3$ m by $2$ m, with a lid.",
      notes: ["Two bases $1.5\\times 3$, and the four walls. The book's total is $27$ m²."],
      slider: "Height of the box", min: 1, max: 4, step: 0.5, book: 2, unit: "m",
    }, (svg, r, h) => {
      clear(svg);
      const bases = 2 * 1.5 * 3;
      const walls = 2 * (1.5 + 3) * h;
      const tsa = bases + walls;
      txt(svg, 40, 70, `2 × base = ${fmt(bases)} m²`, { "font-size": 16 });
      txt(svg, 40, 104, `Walls = 2(1.5+3) × ${fmt(h)} = ${fmt(walls)} m²`, { "font-size": 16 });
      txt(svg, 40, 146, `Total = ${fmt(tsa)} m²`, { "font-size": 20, fill: C.green });
      say(r, `2\\times 1.5\\times 3 + 2(1.5+3)\\times ${fmt(h)} = ${fmt(tsa)}\\text{ m}^2`, near(h, 2),
        near(h, 2) ? "The book: 9 + 18 = 27 m²." : "The base stays 1.5 m by 3 m.");
    }),
    (host) => chrome(host, {
      title: "Q5 (b). Each box needs $27$ m², and the sheet costs $\\$150$ per m².",
      notes: ["The book makes $6$ boxes: $\\$150\\times 27\\times 6 = \\$24300$."],
      slider: "Number of boxes", min: 1, max: 10, step: 1, book: 6, unit: "",
      show: (v) => `${fmt(v, 0)} boxes`,
    }, (svg, r, n) => {
      clear(svg);
      const cost = 150 * 27 * n;
      txt(svg, 40, 80, `Cost = $150 × 27 × ${fmt(n, 0)}`, { "font-size": 18 });
      txt(svg, 40, 120, `= $${fmt(cost, 0)}`, { "font-size": 22, fill: C.green });
      say(r, `150\\times 27\\times ${fmt(n, 0)} = ${fmt(cost, 0)}`, near(n, 6),
        near(n, 6) ? "The book: $24 300 for 6 boxes." : "Each box still uses 27 m².");
    }),
  ]);
}

function q6(root) {
  return pages(root, ["(a) find x", "(b) paint"], [
    (host) => chrome(host, {
      title: "Q6 (a). The solid is a $9$ cm square tube. The hole is a square of side $a$ cm.",
      notes: ["Volume $216 = (81 - a^2)\\,x$. The book has $a = 3$, so $x = 3$."],
      slider: "Side of the square hole", min: 1, max: 5, step: 1, book: 3, unit: "cm",
    }, (svg, r, a) => {
      clear(svg);
      const area = 81 - a * a;
      const x = 216 / area;
      S("rect", { x: 50, y: 40, width: 140, height: 140, fill: C.greenSoft, stroke: C.line, "stroke-width": 2 }, svg);
      const inset = 20 + a * 8;
      S("rect", { x: 50 + (140 - inset) / 2, y: 40 + (140 - inset) / 2, width: inset, height: inset, fill: "#fff", stroke: C.red, "stroke-width": 2 }, svg);
      txt(svg, 250, 80, `Base = 81 − ${fmt(a, 0)}² = ${fmt(area, 0)} cm²`, { "font-size": 16 });
      txt(svg, 250, 120, `x = 216 ÷ ${fmt(area, 0)} = ${fmt(x)} cm`, { "font-size": 18, fill: C.green });
      say(r, `216 = (81-${fmt(a, 0)}^2)\\,x,\\quad x = ${fmt(x)}`, near(a, 3),
        near(a, 3) ? "The book: 81 − 9 = 72, and 216 = 72x, so x = 3." : "The outer square stays 9 cm.");
    }),
    (host) => chrome(host, {
      title: "Q6 (b). Paint the outside and the inside. $10$ cm² needs $1$ mL.",
      notes: ["With $x = 3$ and a $3$ cm hole, the book needs $28.8$ mL."],
      slider: "Length x of the tube", min: 1, max: 6, step: 0.5, book: 3, unit: "cm",
    }, (svg, r, x) => {
      clear(svg);
      const ends = 72 * 2;
      const outer = 9 * 4 * x;
      const inner = 3 * 4 * x;
      const tsa = outer + inner + ends;
      const paint = tsa / 10;
      txt(svg, 40, 60, `Outer wall = 36 × ${fmt(x)} = ${fmt(outer, 0)}`, { "font-size": 16 });
      txt(svg, 40, 92, `Inner wall = 12 × ${fmt(x)} = ${fmt(inner, 0)}`, { "font-size": 16 });
      txt(svg, 40, 124, `Ends = 144, total = ${fmt(tsa, 0)} cm²`, { "font-size": 16 });
      txt(svg, 40, 164, `Paint = ${fmt(paint)} mL`, { "font-size": 20, fill: C.green });
      say(r, `(${fmt(outer, 0)}+${fmt(inner, 0)}+144)\\div 10 = ${fmt(paint)}\\text{ mL}`, near(x, 3),
        near(x, 3) ? "The book: 288 cm² needs 28.8 mL." : "The hole stays 3 cm and the ends stay 144 cm².");
    }),
  ]);
}

function q8(root) {
  return pages(root, ["(a) cube A", "(b) B and C", "(c) D to G"], [
    (host) => chrome(host, {
      title: "Q8 (a). Take cube $A$ off a corner. Three faces go, three new faces show.",
      notes: ["The change is $3 - 3 = 0$. The total surface area does not change."],
      slider: "Cubes removed from a corner (book: 1)", min: 1, max: 1, step: 1, book: 1, unit: "",
      show: () => "cube A",
    }, (svg, r) => {
      clear(svg);
      txt(svg, 40, 80, "Removed faces = exposed faces = 3", { "font-size": 18 });
      txt(svg, 40, 120, "Change = 0", { "font-size": 22, fill: C.green });
      say(r, "(3-3)\\times(4\\times 4) = 0", true, "The book: the total surface area is unchanged.");
    }),
    (host) => chrome(host, {
      title: "Q8 (b). Cubes $B$ and $C$ come off an edge. $4$ faces go, $6$ new faces show.",
      notes: ["Increase $= (6-4)\\times(4\\times 4) = 32$ cm²."],
      slider: "Keep the book's removal", min: 1, max: 1, step: 1, book: 1, unit: "",
      show: () => "B and C",
    }, (svg, r) => {
      clear(svg);
      txt(svg, 40, 80, "Increase = (6 − 4) × 16", { "font-size": 18 });
      txt(svg, 40, 120, "= 32 cm²", { "font-size": 22, fill: C.green });
      say(r, "(6-4)\\times 16 = 32\\text{ cm}^2", true, "The book: the surface grows by 32 cm².");
    }),
    (host) => chrome(host, {
      title: "Q8 (c). Cubes $D$, $E$, $F$ and $G$. $4$ faces go, $12$ new faces show.",
      notes: ["Increase $= (12-4)\\times(4\\times 4) = 128$ cm²."],
      slider: "Keep the book's removal", min: 1, max: 1, step: 1, book: 1, unit: "",
      show: () => "D, E, F, G",
    }, (svg, r) => {
      clear(svg);
      txt(svg, 40, 80, "Increase = (12 − 4) × 16", { "font-size": 18 });
      txt(svg, 40, 120, "= 128 cm²", { "font-size": 22, fill: C.green });
      say(r, "(12-4)\\times 16 = 128\\text{ cm}^2", true, "The book: the surface grows by 128 cm².");
    }),
  ]);
}

function q11(root) {
  const parts = [
    ["(a)", 48, 104, 8, "perimeter 48 cm, base 104 cm²"],
    ["(b)", 104, 432, 7, "the teacher's lateral length 104 cm, base 432 cm²"],
    ["(c)", 102, 216, 4, "perimeter 102 cm, base 216 cm²"],
  ];
  return pages(root, parts.map((p) => p[0]), parts.map(([name, peri, base, book, note]) => (host) => chrome(host, {
    title: `Q11 ${name}. Total surface area $=$ lateral area $+$ two bases.`,
    notes: [`This prism: ${note}.`, `The book's height is $${book}$ cm.`],
    slider: "Height of the prism", min: 2, max: 12, step: 1, book, unit: "cm",
  }, (svg, r, h) => {
    clear(svg);
    const lateral = peri * h;
    const tsa = lateral + base * 2;
    txt(svg, 40, 70, `Lateral = ${peri} × ${fmt(h, 0)} = ${fmt(lateral, 0)} cm²`, { "font-size": 16 });
    txt(svg, 40, 106, `Two bases = 2 × ${base} = ${base * 2} cm²`, { "font-size": 16 });
    txt(svg, 40, 150, `Total = ${fmt(tsa, 0)} cm²`, { "font-size": 20, fill: C.green });
    say(r, `${peri}\\times ${fmt(h, 0)} + ${base}\\times 2 = ${fmt(tsa, 0)}\\text{ cm}^2`, near(h, book),
      near(h, book) ? `The book: ${fmt(tsa, 0)} cm².` : "The base and the perimeter stay as printed.");
  })));
}

function q12(root) {
  return pages(root, ["(a) BC", "(b) surface"], [
    (host) => chrome(host, {
      title: "Q12 (a). Volume $1248$ cm³. The trapezium has height $8$ cm and the prism is $12$ cm long.",
      notes: ["$\\tfrac{1}{2}(x+16)\\times 8\\times 12 = 48(x+16)$. The book has $BC = 10$ cm."],
      slider: "Length of BC", min: 4, max: 16, step: 1, book: 10, unit: "cm",
    }, (svg, r, x) => {
      clear(svg);
      const vol = 48 * (x + 16);
      txt(svg, 40, 80, `Volume = 48 × (${fmt(x, 0)} + 16) = ${fmt(vol, 0)} cm³`, { "font-size": 18, fill: near(x, 10) ? C.green : C.ink });
      say(r, `48(${fmt(x, 0)}+16) = ${fmt(vol, 0)}`, near(x, 10),
        near(x, 10) ? "The book: 48(x+16) = 1248, so x = 10." : "Slide until the volume is 1248 cm³.");
    }),
    (host) => chrome(host, {
      title: "Q12 (b). With $BC = x$, the base area is $\\tfrac{1}{2}(x+16)\\times 8$.",
      notes: ["Lateral length $= 8+x+10+16$. The book has $x = 10$, total surface $736$ cm²."],
      slider: "Length of BC", min: 4, max: 16, step: 1, book: 10, unit: "cm",
    }, (svg, r, x) => {
      clear(svg);
      const base = 0.5 * (x + 16) * 8;
      const lateral = (8 + x + 10 + 16) * 12;
      const tsa = lateral + base * 2;
      txt(svg, 40, 70, `Base = 4 × (${fmt(x, 0)}+16) = ${fmt(base, 0)} cm²`, { "font-size": 16 });
      txt(svg, 40, 106, `Lateral = ${fmt(34 + x, 0)} × 12 = ${fmt(lateral, 0)} cm²`, { "font-size": 16 });
      txt(svg, 40, 148, `Total = ${fmt(tsa, 0)} cm²`, { "font-size": 20, fill: C.green });
      say(r, `(${fmt(34 + x, 0)})\\times 12 + ${fmt(base, 0)}\\times 2 = ${fmt(tsa, 0)}\\text{ cm}^2`, near(x, 10),
        near(x, 10) ? "The book: 528 + 208 = 736 cm²." : "DE stays 12 cm and AD stays 16 cm.");
    }),
  ]);
}

function q14(root) {
  return pages(root, ["(a) depth", "(b) Candy"], [
    (host) => chrome(host, {
      title: "Q14 (a). The tank starts with $126$ cm³. Each ball is $42$ cm³ and goes right under.",
      notes: ["Cross-section $= \\tfrac{1}{2}(5+9)\\times 3 = 21$ cm². The book puts in $4$ balls."],
      slider: "Number of balls", min: 0, max: 6, step: 1, book: 4, unit: "",
      show: (v) => `${fmt(v, 0)} balls`,
    }, (svg, r, n) => {
      clear(svg);
      const vol = 126 + 42 * n;
      const depth = vol / 21;
      txt(svg, 40, 70, `Volume = 126 + 42 × ${fmt(n, 0)} = ${fmt(vol, 0)} cm³`, { "font-size": 16 });
      txt(svg, 40, 115, `Depth = ${fmt(vol, 0)} ÷ 21 = ${fmt(depth)} cm`, { "font-size": 20, fill: C.green });
      say(r, `(126+42\\times ${fmt(n, 0)})\\div 21 = ${fmt(depth)}\\text{ cm}`, near(n, 4),
        near(n, 4) ? "The book: 294 ÷ 21 = 14 cm." : "The cross-section stays 21 cm².");
    }),
    (host) => chrome(host, {
      title: "Q14 (b). Candy says the wet area is more than $330$ cm².",
      notes: ["At the book's depth of $14$ cm the wet area is $329$ cm², so Candy is wrong."],
      slider: "Depth of the water", min: 10, max: 18, step: 1, book: 14, unit: "cm",
    }, (svg, r, h) => {
      clear(svg);
      const wet = (5 + 3 + 9 + 5) * h + 21;
      const agree = wet > 330;
      txt(svg, 40, 70, `Wet = 22 × ${fmt(h, 0)} + 21 = ${fmt(wet, 0)} cm²`, { "font-size": 18, fill: agree ? C.red : C.green });
      txt(svg, 40, 115, agree ? "More than 330: Candy is right." : "Not more than 330: Candy is wrong.", { "font-size": 16 });
      say(r, `(5+3+9+5)\\times ${fmt(h, 0)}+21 = ${fmt(wet, 0)}`, near(h, 14),
        near(h, 14) ? "The book: 329 < 330, so Candy is disagreed with." : "The rim of the trapezium is 22 cm.");
    }),
  ]);
}

function q17(root) {
  return pages(root, ["(a) volume", "(b) cost"], [
    (host) => chrome(host, {
      title: "Q17 (a). A $25\\times 8\\times 20$ cuboid with two square holes of side $s$ cm.",
      notes: ["Volume $= 25\\times 8\\times 20 - s^2\\times 25 - s^2\\times 20 + s^3$. The holes cross, so the overlap is added back.", "The book uses a $4$ cm hole."],
      slider: "Side of each square hole", min: 2, max: 6, step: 1, book: 4, unit: "cm",
      h: 240,
    }, (svg, r, s) => {
      clear(svg);
      const vol = 25 * 8 * 20 - s * s * 25 - s * s * 20 + s * s * s;
      txt(svg, 40, 70, "Cuboid = 25 × 8 × 20 = 4000 cm³", { "font-size": 16 });
      txt(svg, 40, 106, `Holes overlap, volume = ${fmt(vol, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `4000-${fmt(s * s * 25, 0)}-${fmt(s * s * 20, 0)}+${fmt(s ** 3, 0)} = ${fmt(vol, 0)}\\text{ cm}^3`, near(s, 4),
        near(s, 4) ? "The book: 4000 − 400 − 320 + 64 = 3344 cm³." : "The two holes cross, so the overlap is added back.");
    }),
    (host) => chrome(host, {
      title: "Q17 (b). Paint every face, including the holes, at $\$c$ per cm².",
      notes: ["Outer area $1656$ cm² and hole area $624$ cm² when the holes are $4$ cm.", "The book charges $\\$0.5$ per cm²."],
      slider: "Cost per cm²", min: 0.1, max: 1, step: 0.1, book: 0.5, unit: "",
      show: (v) => `$${fmt(v)}`,
    }, (svg, r, c) => {
      clear(svg);
      const cost = c * (1656 + 624);
      txt(svg, 40, 70, "Area = 1656 + 624 = 2280 cm²", { "font-size": 16 });
      txt(svg, 40, 115, `Cost = $${fmt(c)} × 2280 = $${fmt(cost, 0)}`, { "font-size": 20, fill: C.green });
      say(r, `${fmt(c)}\\times(1656+624) = ${fmt(cost, 0)}`, near(c, 0.5),
        near(c, 0.5) ? "The book: $0.5 × 2280 = $1140." : "The painted area stays 2280 cm².");
    }),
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
