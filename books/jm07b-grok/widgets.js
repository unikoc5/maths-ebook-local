/**
 * Interactive graphics for the JM07 (B) diamond questions.
 * Each picture follows the teacher's working. The slider moves one length;
 * the readout uses the same method as the answer, and the book value is marked.
 */

import { C, S, T, H, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";

const pts = (list) => list.map((p) => p.join(",")).join(" ");

function poly(svg, list, attrs) {
  return S("polygon", { points: pts(list), "stroke-linejoin": "round", stroke: C.line, "stroke-width": 2, ...attrs }, svg);
}

function line(svg, a, b, attrs = {}) {
  return S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.line, "stroke-width": 1.6, ...attrs }, svg);
}

function txt(svg, x, y, s, attrs = {}) {
  T(svg, x, y, s, { "font-size": 14, "font-weight": 650, fill: C.line, ...attrs });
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

/** Slider, figure and the teacher's formula. `draw` paints svg and calls say(). */
function chrome(root, spec, draw) {
  const svg = scene(spec.w || 640, spec.h || 230);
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

function box(svg, x, y, w, h, fill) {
  S("rect", { x, y, width: w, height: h, rx: 4, fill, stroke: C.line, "stroke-width": 2 }, svg);
}

/* ---------------------------------------------------------------- Q1 */

function q1(root) {
  return pages(root, ["(a) 30 cm²", "(b) 50 cm²"], [
    (host) => chrome(host, {
      title: "Q1 (a). Volume of a right prism $=$ base area $\\times$ height.",
      notes: ["The printed base area is $30$ cm². The height in the book is $12$ cm."],
      slider: "Height of the prism", min: 4, max: 20, step: 1, book: 12, unit: "cm",
    }, (svg, r, h) => {
      clear(svg);
      box(svg, 70, 50, 150, 110, C.blueSoft);
      txt(svg, 145, 100, "base 30 cm²", { "text-anchor": "middle", fill: C.ink });
      line(svg, [250, 160], [250, 160 - h * 5]);
      txt(svg, 262, 120, `${fmt(h, 0)} cm`, { fill: near(h, 12) ? C.line : C.red });
      txt(svg, 400, 90, "Volume", { "font-size": 16, fill: C.ink });
      txt(svg, 400, 116, `= 30 × ${fmt(h, 0)}`, { "font-size": 16 });
      txt(svg, 400, 142, `= ${fmt(30 * h, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `30\\times ${fmt(h, 0)} = ${fmt(30 * h, 0)}\\text{ cm}^3`, near(h, 12),
        near(h, 12) ? "The book's prism: 30 × 12 = 360 cm³." : "Only the height changed. Press Book value for 360 cm³.");
    }),
    (host) => chrome(host, {
      title: "Q1 (b). Same method: base area $\\times$ height.",
      notes: ["The printed base area is $50$ cm². The height in the book is $10$ cm."],
      slider: "Height of the prism", min: 4, max: 20, step: 1, book: 10, unit: "cm",
    }, (svg, r, h) => {
      clear(svg);
      poly(svg, [[80, 150], [200, 150], [230, 70], [110, 70]], { fill: C.amberSoft });
      txt(svg, 155, 120, "base 50 cm²", { "text-anchor": "middle", fill: "#b36b00" });
      txt(svg, 400, 90, "Volume", { "font-size": 16, fill: C.ink });
      txt(svg, 400, 116, `= 50 × ${fmt(h, 0)}`, { "font-size": 16 });
      txt(svg, 400, 142, `= ${fmt(50 * h, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `50\\times ${fmt(h, 0)} = ${fmt(50 * h, 0)}\\text{ cm}^3`, near(h, 10),
        near(h, 10) ? "The book's prism: 50 × 10 = 500 cm³." : "Only the height changed. Press Book value for 500 cm³.");
    }),
  ]);
}

/* ---------------------------------------------------------------- Q3 (b) and (e) */

function q3(root, part) {
  return pages(root, ["(b)", "(e)"], [
    (host) => chrome(host, {
      title: "Q3 (b). Split the cross-section into two triangles, then $\\times$ the length.",
      notes: ["$\\tfrac{1}{2}\\times 14\\times 18 + \\tfrac{1}{2}\\times 6\\times 22 = 192$ cm².", "The prism in the book is $16$ cm long."],
      slider: "Length of the prism", min: 8, max: 24, step: 1, book: 16, unit: "cm",
      h: 250,
    }, (svg, r, L) => {
      clear(svg);
      poly(svg, [[40, 190], [180, 190], [40, 50]], { fill: C.blueSoft });
      txt(svg, 100, 175, "14 cm", { "text-anchor": "middle" });
      txt(svg, 28, 120, "18", { "text-anchor": "end", fill: C.ink });
      poly(svg, [[200, 190], [310, 190], [310, 150]], { fill: C.amberSoft });
      txt(svg, 255, 208, "22 cm", { "text-anchor": "middle" });
      txt(svg, 322, 175, "6 cm", { fill: "#b36b00" });
      txt(svg, 400, 70, "Base area", { fill: C.ink });
      txt(svg, 400, 94, "= 126 + 66 = 192 cm²");
      txt(svg, 400, 128, "Volume", { fill: C.ink });
      txt(svg, 400, 152, `= 192 × ${fmt(L, 0)}`);
      txt(svg, 400, 178, `= ${fmt(192 * L, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `\\left(\\tfrac12\\times 14\\times 18+\\tfrac12\\times 6\\times 22\\right)\\times ${fmt(L, 0)} = 192\\times ${fmt(L, 0)} = ${fmt(192 * L, 0)}\\text{ cm}^3`,
        near(L, 16), near(L, 16) ? "The book's prism: 192 × 16 = 3072 cm³." : "The cross-section stays 192 cm². Press Book value for 3072 cm³.");
    }),
    (host) => chrome(host, {
      title: "Q3 (e). Base area $=$ square $ABCD$ $-$ square $EFGH$, then $\\times$ the height.",
      notes: ["$ABCD = 10\\times 10 = 100$ m², $EFGH = 7\\times 7 = 49$ m², so the base is $51$ m².", "The height in the book is $6$ m."],
      slider: "Height of the prism", min: 2, max: 12, step: 1, book: 6, unit: "m",
      h: 250,
    }, (svg, r, h) => {
      clear(svg);
      S("rect", { x: 50, y: 40, width: 160, height: 160, fill: C.greenSoft, stroke: C.line, "stroke-width": 2 }, svg);
      S("rect", { x: 86, y: 76, width: 88, height: 88, fill: "#fff", stroke: C.red, "stroke-width": 2 }, svg);
      txt(svg, 130, 28, "ABCD 10 m", { "text-anchor": "middle" });
      txt(svg, 130, 128, "EFGH 7 m", { "text-anchor": "middle", fill: C.red });
      const base = 100 - 49;
      txt(svg, 280, 70, "Base = 100 − 49 = 51 m²", { fill: C.ink });
      txt(svg, 280, 110, `Volume = 51 × ${fmt(h, 0)}`);
      txt(svg, 280, 140, `= ${fmt(base * h, 0)} m³`, { "font-size": 18, fill: C.green });
      say(r, `(10\\times 10-7\\times 7)\\times ${fmt(h, 0)} = 51\\times ${fmt(h, 0)} = ${fmt(51 * h, 0)}\\text{ m}^3`,
        near(h, 6), near(h, 6) ? "The book's prism: 51 × 6 = 306 m³." : "The frame stays 51 m². Press Book value for 306 m³.");
    }),
  ], part === "e" ? "(e)" : "(b)");
}

/* ---------------------------------------------------------------- Q5 Q6 Q7 */

function q5(root) {
  return pages(root, ["(a) depth", "(b) rise"], [
    (host) => chrome(host, {
      title: "Q5 (a). A $10$ m by $8$ m tank. Depth $=$ volume $\\div$ base area.",
      notes: ["Base area $= 10\\times 8 = 80$ m². The tank holds $360$ m³ in the book."],
      slider: "Volume of water", min: 80, max: 640, step: 40, book: 360, unit: "m³",
    }, (svg, r, V) => {
      clear(svg);
      const h = V / 80;
      box(svg, 60, 40, 220, 140, "#eef3f8");
      S("rect", { x: 60, y: 180 - Math.min(140, h * 16), width: 220, height: Math.min(140, h * 16), fill: C.blueSoft }, svg);
      txt(svg, 170, 210, "10 m × 8 m", { "text-anchor": "middle" });
      txt(svg, 340, 90, `Depth = ${fmt(V, 0)} ÷ 80`, { fill: C.ink });
      txt(svg, 340, 120, `= ${fmt(h)} m`, { "font-size": 18, fill: C.green });
      say(r, `h = ${fmt(V, 0)}\\div(10\\times 8) = ${fmt(h)}\\text{ m}`, near(V, 360),
        near(V, 360) ? "The book: 360 ÷ 80 = 4.5 m." : "Base area stays 80 m².");
    }),
    (host) => chrome(host, {
      title: "Q5 (b). Extra water in the same tank. Rise $=$ extra volume $\\div 80$.",
      notes: ["An extra $240$ m³ is poured in, and nothing overflows."],
      slider: "Extra water", min: 80, max: 480, step: 40, book: 240, unit: "m³",
    }, (svg, r, V) => {
      clear(svg);
      const rise = V / 80;
      txt(svg, 60, 90, "Same base 10 × 8 = 80 m²", { "font-size": 16 });
      txt(svg, 60, 130, `Rise = ${fmt(V, 0)} ÷ 80 = ${fmt(rise)} m`, { "font-size": 18, fill: C.green });
      say(r, `${fmt(V, 0)}\\div 80 = ${fmt(rise)}\\text{ m}`, near(V, 240),
        near(V, 240) ? "The book: 240 ÷ 80 = 3 m." : "The tank's base does not change.");
    }),
  ]);
}

function q6(root) {
  return pages(root, ["(a) one brick", "(b) six bricks"], [
    (host) => chrome(host, {
      title: "Q6 (a). Brick $20$ cm by $10$ cm. Volume $=$ length $\\times$ width $\\times$ height.",
      notes: ["The book's brick is $5$ cm high."],
      slider: "Height of the brick", min: 2, max: 10, step: 1, book: 5, unit: "cm",
    }, (svg, r, h) => {
      clear(svg);
      const vol = 20 * 10 * h;
      box(svg, 70, 70, 180, 80, C.amberSoft);
      txt(svg, 160, 115, "20 × 10", { "text-anchor": "middle" });
      txt(svg, 320, 100, `Volume = 200 × ${fmt(h, 0)}`, { fill: C.ink });
      txt(svg, 320, 130, `= ${fmt(vol, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `20\\times 10\\times ${fmt(h, 0)} = ${fmt(vol, 0)}\\text{ cm}^3`, near(h, 5),
        near(h, 5) ? "The book: 20 × 10 × 5 = 1000 cm³." : "Length and width stay 20 cm and 10 cm.");
    }),
    (host) => chrome(host, {
      title: "Q6 (b). Bricks go into an $80$ cm by $30$ cm tank, fully under the water.",
      notes: ["One brick is $1000$ cm³. The book puts in $6$ bricks."],
      slider: "Number of bricks", min: 1, max: 10, step: 1, book: 6, unit: "",
      show: (v) => `${fmt(v, 0)}`,
    }, (svg, r, n) => {
      clear(svg);
      const rise = (n * 1000) / (80 * 30);
      txt(svg, 50, 80, `Water displaced = ${fmt(n, 0)} × 1000 cm³`, { "font-size": 16 });
      txt(svg, 50, 115, "Tank base = 80 × 30 = 2400 cm²", { "font-size": 16 });
      txt(svg, 50, 155, `Rise = ${fmt(n * 1000, 0)} ÷ 2400 = ${fmt(rise)} cm`, { "font-size": 18, fill: C.green });
      say(r, `${fmt(n, 0)}\\times 1000\\div(80\\times 30) = ${fmt(rise)}\\text{ cm}`, near(n, 6),
        near(n, 6) ? "The book: 6000 ÷ 2400 = 2.5 cm." : "Each brick still takes 1000 cm³.");
    }),
  ]);
}

function q7(root) {
  return chrome(root, {
    title: "Q7. $160$ cm³ fills $\\tfrac{2}{3}$ of a tank that is $8$ cm by $5$ cm.",
    notes: ["Capacity $= 160\\div\\tfrac{2}{3} = 240$ cm³, so the height is $240\\div 40$."],
    slider: "Water poured in (this is 2/3 of the tank)", min: 80, max: 240, step: 40, book: 160, unit: "cm³",
  }, (svg, r, poured) => {
    clear(svg);
    const capacity = poured * 3 / 2;
    const height = capacity / 40;
    box(svg, 70, 40, 140, 140, "#fff");
    S("rect", { x: 70, y: 180 - 140 * (2 / 3), width: 140, height: 140 * (2 / 3), fill: C.blueSoft }, svg);
    txt(svg, 140, 30, "2/3 full", { "text-anchor": "middle", fill: C.ink });
    txt(svg, 260, 80, `Capacity = ${fmt(poured, 0)} × 3/2 = ${fmt(capacity, 0)}`, { fill: C.ink });
    txt(svg, 260, 115, `Height = ${fmt(capacity, 0)} ÷ 40`);
    txt(svg, 260, 148, `= ${fmt(height)} cm`, { "font-size": 18, fill: C.green });
    say(r, `${fmt(poured, 0)}\\div\\tfrac{2}{3} = ${fmt(capacity, 0)},\\quad ${fmt(capacity, 0)}\\div(8\\times 5) = ${fmt(height)}\\text{ cm}`,
      near(poured, 160), near(poured, 160) ? "The book: capacity 240 cm³, height 6 cm." : "The tank is still 2/3 full of whatever you pour.");
  });
}

/* ---------------------------------------------------------------- Level 2 */

function q10(root) {
  return chrome(root, {
    title: "Q10. Each block is $70$ cm³. The tank can still take $3600$ cm³ before it overflows.",
    notes: ["Block: $\\tfrac{1}{2}\\times(2+5)\\times 4\\times 5 = 70$ cm³.", "Free space: $40\\times 30\\times(20-17) = 3600$ cm³. The most that fits is $51$."],
    slider: "Number of blocks", min: 40, max: 60, step: 1, book: 51, unit: "",
    show: (v) => `${fmt(v, 0)}`,
    h: 240,
  }, (svg, r, n) => {
    clear(svg);
    const used = n * 70;
    const ok = used <= 3600;
    txt(svg, 40, 70, "One block = 70 cm³", { "font-size": 16 });
    txt(svg, 40, 104, `n blocks = ${fmt(n, 0)} × 70 = ${fmt(used, 0)} cm³`, { "font-size": 16 });
    txt(svg, 40, 138, "Room in the tank = 3600 cm³", { "font-size": 16 });
    txt(svg, 40, 180, ok ? "No overflow" : "Overflows", { "font-size": 20, fill: ok ? C.green : C.red });
    say(r, `n\\times 70 = ${fmt(used, 0)}\\ ${ok ? "\\le" : ">"}\\ 3600`,
      near(n, 51), near(n, 51) ? "51 × 70 = 3570 ≤ 3600, and 52 does not fit. The maximum is 51."
        : ok ? "These still fit. 51 is the largest whole number that fits." : "Too many blocks: the water spills.");
  });
}

function q12(root) {
  return chrome(root, {
    title: "Q12. A glass cube of outer side $32$ cm. The glass is $t$ cm thick, with a base and four walls.",
    notes: ["Inside: side $32-2t$, height $32-t$. The book has $t = 1$ cm.", "Glass weighs $2.5$ g per cm³."],
    slider: "Thickness of the glass", min: 0.5, max: 2, step: 0.5, book: 1, unit: "cm",
    h: 250,
  }, (svg, r, t) => {
    clear(svg);
    const side = 32 - 2 * t;
    const innerH = 32 - t;
    const capacity = side * side * innerH;
    const glass = 32 ** 3 - capacity;
    const weight = glass * 2.5;
    box(svg, 40, 40, 150, 150, C.blueSoft);
    const m = 8 + t * 10;
    S("rect", { x: 40 + m, y: 40, width: 150 - 2 * m, height: 150 - m, fill: "#fff", stroke: C.ink, "stroke-width": 1.4 }, svg);
    txt(svg, 250, 70, `Inside = ${fmt(side)} × ${fmt(side)} × ${fmt(innerH)}`, { fill: C.ink });
    txt(svg, 250, 98, `= ${fmt(capacity, 0)} cm³`);
    txt(svg, 250, 132, `Glass = 32³ − ${fmt(capacity, 0)}`);
    txt(svg, 250, 158, `= ${fmt(glass, 0)} cm³`);
    txt(svg, 250, 192, `Weight = ${fmt(weight, 0)} g`, { "font-size": 18, fill: C.green });
    say(r, `(${fmt(side)})^2\\times ${fmt(innerH)} = ${fmt(capacity, 0)},\\quad (32768-${fmt(capacity, 0)})\\times 2.5 = ${fmt(weight, 0)}\\text{ g}`,
      near(t, 1), near(t, 1) ? "The book: capacity 27900 cm³, weight 12170 g." : "Outer cube stays 32 cm. Press Book value for 1 cm glass.");
  });
}

function q13(root) {
  return chrome(root, {
    title: "Q13. The reservoir holds $45000$ m³. Add water until the volume is $k$ times that.",
    notes: ["(a) $\\tfrac{1}{2}(0.5+2.5)\\times 300\\times 100 = 45000$ m³.", "(b) The book takes $k = 4$, so the water rises $4.5$ m and the gap is $3.5$ m."],
    slider: "How many times the original volume", min: 1, max: 6, step: 1, book: 4, unit: "",
    show: (v) => `${fmt(v, 0)} times`,
    h: 240,
  }, (svg, r, k) => {
    clear(svg);
    const rise = 1.5 * (k - 1);
    const gap = 8 - rise;
    poly(svg, [[40, 180], [280, 180], [280, 80], [40, 150]], { fill: C.blueSoft });
    txt(svg, 160, 200, "300 m × 100 m", { "text-anchor": "middle" });
    txt(svg, 330, 80, `New volume = ${fmt(45000 * k, 0)} m³`, { fill: C.ink });
    txt(svg, 330, 112, `Rise h = ${fmt(rise)} m`);
    txt(svg, 330, 144, `Gap = 8 − ${fmt(rise)} = ${fmt(gap)} m`, { "font-size": 18, fill: C.green });
    say(r, `h = 1.5\\times(${fmt(k, 0)}-1) = ${fmt(rise)}\\text{ m},\\quad 8-h = ${fmt(gap)}\\text{ m}`,
      near(k, 4), near(k, 4) ? "The book: four times the water, rise 4.5 m, gap 3.5 m." : "At 1 times, nothing is added and the gap stays 8 m.");
  });
}

function q14(root) {
  return pages(root, ["(a) upright", "(b) upside down"], [
    (host) => chrome(host, {
      title: "Q14 (a). The C-shaped cross-section has area $96$ cm². The container is $8$ cm long.",
      notes: ["$(12-6)\\times(12-8) + 12\\times 6 = 96$ cm². The book's length is $8$ cm."],
      slider: "Length of the prism", min: 4, max: 12, step: 1, book: 8, unit: "cm",
    }, (svg, r, L) => {
      clear(svg);
      const vol = 96 * L;
      txt(svg, 40, 80, "Cross-section = 24 + 72 = 96 cm²", { "font-size": 16 });
      txt(svg, 40, 120, `Volume = 96 × ${fmt(L, 0)} = ${fmt(vol, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `96\\times ${fmt(L, 0)} = ${fmt(vol, 0)}\\text{ cm}^3`, near(L, 8),
        near(L, 8) ? "The book: 96 × 8 = 768 cm³." : "The C-shape stays 96 cm².");
    }),
    (host) => chrome(host, {
      title: "Q14 (b). Upside down, the same $768$ cm³ of liquid has a new depth $h$.",
      notes: ["The new base area is $12h - 64$ cm², and $(12h-64)\\times 8 = 768$."],
      slider: "New depth h", min: 10, max: 16, step: 0.1, book: 40 / 3, unit: "cm",
      h: 240,
    }, (svg, r, h) => {
      clear(svg);
      const base = 12 * h - 64;
      const vol = base * 8;
      const book = near(h, 40 / 3, 0.05);
      txt(svg, 40, 70, `Base area = 12 × ${fmt(h)} − 64 = ${fmt(base)} cm²`, { "font-size": 16 });
      txt(svg, 40, 110, `Volume = ${fmt(base)} × 8 = ${fmt(vol, 0)} cm³`, { "font-size": 18, fill: book ? C.green : C.ink });
      txt(svg, 40, 155, book ? "This is the 768 cm³ of liquid." : "Slide until the volume is 768 cm³.", { fill: book ? C.green : C.red });
      say(r, `(12\\times ${fmt(h)}-64)\\times 8 = ${fmt(vol, 0)}\\text{ cm}^3`, book,
        book ? "The book: h = 13⅓ cm." : "The liquid is still 768 cm³, so the product has to be 768.");
    }),
  ]);
}

function q15(root) {
  return chrome(root, {
    title: "Q15. A rod stands in a tank. The water was $30$ cm deep and nothing spills.",
    notes: ["Free base $= 60\\times 60 - \\tfrac{1}{2}\\times 30\\times 40 = 3000$ cm².", "The book's rise is $6$ cm."],
    slider: "Rise in water level", min: 0, max: 12, step: 0.5, book: 6, unit: "cm",
  }, (svg, r, h) => {
    clear(svg);
    const left = 3000 * (h + 30);
    const book = near(h, 6);
    txt(svg, 40, 70, "Free surface = 3600 − 600 = 3000 cm²", { "font-size": 16 });
    txt(svg, 40, 110, `3000 × (${fmt(h)} + 30) = ${fmt(left, 0)} cm³`, { "font-size": 16, fill: book ? C.green : C.ink });
    txt(svg, 40, 155, book ? "Equals the original 108000 cm³." : "The original water is 108000 cm³.", { fill: book ? C.green : C.red });
    say(r, `3000(${fmt(h)}+30) = ${fmt(left, 0)}`, book,
      book ? "The book: 3000 × 36 = 108000, so the rise is 6 cm." : "Slide until the left side is 108000.");
  });
}

function q16(root) {
  return pages(root, ["(a) find d", "(b) d = 16"], [
    (host) => chrome(host, {
      title: "Q16 (a). The water rises until it just covers the $27$ cm prism.",
      notes: ["Tank base $90$ cm². Prism $26\\times 27 = 702$ cm³.", "The book gives $d = 19.2$ cm."],
      slider: "Original depth d", min: 10, max: 27, step: 0.2, book: 19.2, unit: "cm",
      h: 240,
    }, (svg, r, d) => {
      clear(svg);
      const total = 90 * d + 702;
      const book = near(d, 19.2, 0.05);
      txt(svg, 40, 70, `Water = 90 × ${fmt(d)} = ${fmt(90 * d, 0)} cm³`, { "font-size": 16 });
      txt(svg, 40, 104, "Prism = 702 cm³", { "font-size": 16 });
      txt(svg, 40, 140, `Together = ${fmt(total, 0)} cm³`, { "font-size": 18, fill: book ? C.green : C.ink });
      txt(svg, 40, 180, "The full tank to 27 cm holds 2430 cm³.", { fill: C.ink });
      say(r, `90d+702 = ${fmt(total, 0)}`, book,
        book ? "The book: 90d + 702 = 2430, so d = 19.2 cm." : "Slide until the total is 2430 cm³.");
    }),
    (host) => chrome(host, {
      title: "Q16 (b). Now $d = 16$, so the prism is not covered. Let the rise be $h$ cm.",
      notes: ["$1440 + (416 + 26h) = 1440 + 90h$, so $64h = 416$."],
      slider: "Rise h", min: 2, max: 10, step: 0.5, book: 6.5, unit: "cm",
    }, (svg, r, h) => {
      clear(svg);
      const book = near(h, 6.5);
      txt(svg, 40, 80, `64h = ${fmt(64 * h, 0)}`, { "font-size": 18, fill: book ? C.green : C.ink });
      txt(svg, 40, 120, "The equation needs 64h = 416.", { fill: C.ink });
      say(r, `64\\times ${fmt(h)} = ${fmt(64 * h, 0)}`, book,
        book ? "The book: h = 6.5 cm." : "Slide until 64h is 416.");
    }),
  ]);
}

function q17(root) {
  return pages(root, ["(a)", "(b)(i)", "(b)(ii)"], [
    (host) => chrome(host, {
      title: "Q17 (a). Capacity $=$ base area $\\times$ height.",
      notes: ["Base $= 20\\times 16 + \\tfrac{1}{2}(20+10)\\times 12 = 500$ cm². The book height is $10$ cm."],
      slider: "Height of the container", min: 6, max: 16, step: 1, book: 10, unit: "cm",
    }, (svg, r, h) => {
      clear(svg);
      txt(svg, 40, 80, "Base = 320 + 180 = 500 cm²", { "font-size": 16 });
      txt(svg, 40, 120, `Capacity = 500 × ${fmt(h, 0)} = ${fmt(500 * h, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `500\\times ${fmt(h, 0)} = ${fmt(500 * h, 0)}\\text{ cm}^3`, near(h, 10),
        near(h, 10) ? "The book: 500 × 10 = 5000 cm³." : "The base stays 500 cm².");
    }),
    (host) => chrome(host, {
      title: "Q17 (b)(i). The water surface has area $A$ cm² and the depth is $9.6$ cm.",
      notes: ["The surface is $x$ cm by $10$ cm, so $x = A/10$. The book has $A = 180$."],
      slider: "Area of the water surface", min: 120, max: 240, step: 10, book: 180, unit: "cm²",
    }, (svg, r, A) => {
      clear(svg);
      const x = A / 10;
      const vol = 0.5 * (x + 10) * 9.6 * 10;
      txt(svg, 40, 70, `x × 10 = ${fmt(A, 0)}, so x = ${fmt(x)} cm`, { "font-size": 16 });
      txt(svg, 40, 110, `Volume = ½(${fmt(x)}+10)×9.6×10`, { "font-size": 16 });
      txt(svg, 40, 148, `= ${fmt(vol, 0)} cm³`, { "font-size": 18, fill: C.green });
      say(r, `\\tfrac12(${fmt(x)}+10)\\times 9.6\\times 10 = ${fmt(vol, 0)}\\text{ cm}^3`, near(A, 180),
        near(A, 180) ? "The book: x = 18, volume = 1344 cm³." : "Depth stays 9.6 cm.");
    }),
    (host) => chrome(host, {
      title: "Q17 (b)(ii). $1344$ cm³ is already in. More water is added.",
      notes: ["Past $1800$ cm³ the surface is above $EFGH$. The book adds $1500$ cm³."],
      slider: "Water added", min: 500, max: 2000, step: 100, book: 1500, unit: "cm³",
      h: 250,
    }, (svg, r, add) => {
      clear(svg);
      const total = 1344 + add;
      const above = total > 1800;
      const h = above ? 12 + (total - 1800) / 200 : null;
      txt(svg, 40, 60, `Total = 1344 + ${fmt(add, 0)} = ${fmt(total, 0)} cm³`, { "font-size": 16 });
      txt(svg, 40, 98, above ? "Above EFGH (1800 cm³)." : "Still inside EFGHLJKL.", { fill: above ? C.ink : C.red, "font-size": 16 });
      if (above) txt(svg, 40, 140, `Depth = 12 + ${fmt(total - 1800, 0)}/200 = ${fmt(h)} cm`, { "font-size": 18, fill: C.green });
      say(r, above ? `h = 12 + ${fmt((total - 1800) / 200)} = ${fmt(h)}\\text{ cm}` : `${fmt(total, 0)} \\le 1800`,
        near(add, 1500), near(add, 1500) ? "The book: total 2844 cm³, new depth 17.22 cm." : "Capacity up to EFGH is 1800 cm³.");
    }),
  ]);
}

const REGISTRY = { q1, q3, q5, q6, q7, q10, q12, q13, q14, q15, q16, q17 };

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

let stopGraphic = () => {};

export function mountGraphic(id, root, part) {
  stopGraphic();
  stopGraphic = REGISTRY[id]?.(root, part) || (() => {});
}
