/**
 * Interactive tools for S1 JM10 (B) Simple Polynomials.
 *
 * Covers ALL 16 diamond (◆) questions with genuinely interactive tools and
 * real KaTeX LaTeX summary cards (stacked fractions, proper math typography):
 *   q1  — Polynomial Inspector & Classifier (all 7 rows + criteria checklist)
 *   q3  — Polynomial Anatomy Explorer (clickable terms + missing 0x² detector)
 *   q6  — Ascending / Descending Power Sorter ((a) & (b) power bar-chart)
 *   q9  — Parabola Substitution Tracer (−x²+5−6x + trap −(−2)² vs (−2)² toggle)
 *   q12 — 2-Variable Term Contribution Bars (live x, y sliders + fractions)
 *   q13 — Like-Term Sorting Machine ((a)–(d) tabs + xy = yx highlight)
 *   q16 — Sign-Flip Subtraction Lab ((1−7x+x²)−(x²+5x+4) + live x verifier)
 *   q17 — Cancel-Pairs Subtraction Lab ((2x²+x−4)−(2x²−x+4) + live x verifier)
 *   q19 — 3-Bracket Multi-Variable Lab (gh²/g²/h² columns + live (g,h) check)
 *   q23 — Area Model Distributor (9x(x+8) live rectangle tiles)
 *   q25 — Monomial Distribution Sign Lab ((4d−d²+4)(−cd²) + sign rule + order)
 *   q27 — Dual-Bracket Balance Bars (3(4d+1)+5(3−2d) vs 2d+18 live d slider)
 *   q29 — 2×2 Tile Area Grid ((x+1)(x+5) live scaled rectangles)
 *   q31 — Signed 2×2 Grid Explorer ((a−2)(a−7) showing over-subtracted +14 corner)
 *   q37 — Scale + 2×2 Expansion Lab (3(2x+y)(3y−4x) multiply order + live check)
 *   q39 — 3×2 Diagonal Matrix Multiplier ((a²−3a−1)(2a+1) like-term bands)
 *
 * Coexisting white-background LaTeX Manim guides (Q1, Q9, Q12, Q19, Q29, Q39)
 * live in tools/manim/jm10b_guides.py.
 */

import { C, S, T, H, tex, scene, clear, slider, question, fmt } from "../../engine/widgets/kit.js";
import { seg, tabbed, tools } from "../../engine/widgets/story.js";
import { canvasBg, modeBar } from "../../engine/widgets/angles.js";

const W = 422, HH = 316;

function ensureCss() {
  if (document.getElementById("jm10b-katex-css")) return;
  const st = document.createElement("style");
  st.id = "jm10b-katex-css";
  st.textContent = `
.jm10b-stage{display:flex;gap:10px;align-items:stretch;background:${C.paper};border:1px solid #ece4d6;border-radius:12px;padding:8px;margin:6px 0 8px}
.jm10b-stage .g-svg{flex:1 1 ${W}px;min-width:0;border:none;border-radius:8px;margin:0;background:transparent}
.jm10b-line.rule{border-top:1px solid #ebe5d8;padding-top:6px;margin-top:2px}
.jm10b-line .katex{font-size:0.97em}
.jm10b-line.big .katex{font-size:1.06em}
.jm10b-badge{margin:0 10px 10px;padding:6px 10px;border-radius:8px;border:1.2px solid;text-align:center;font-size:12px;font-weight:700}
.jm10b-badge .katex{font-size:0.97em}
.jm10b-bar-math{margin:4px 0 2px;padding:6px 12px;background:#fff;border:1px solid #e6dfd1;border-radius:9px;text-align:center;font-size:13.2px;color:#2b2b2b}
.jm10b-bar-math .katex{font-size:1.02em}
.jm10b-board{flex:1 1 ${W}px;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;background:#fcfaf4;border:1px solid #e9e1d2;border-radius:10px;padding:12px;font-family:var(--font-ui,system-ui,sans-serif);user-select:none}
.jm10b-bhd{text-align:center;font-size:12.6px;font-weight:700;color:${C.ink}}
.jm10b-status{min-height:17px;text-align:center;font-size:11.6px;font-weight:700;color:${C.red}}
.jm10b-status.ok{color:#126836}.jm10b-status.info{color:${C.ink}}
.jm10b-row{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
.jm10b-chip{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:64px;padding:8px 10px;border-radius:10px;border:1.8px solid ${C.ink};background:${C.blueSoft};color:${C.ink};font-weight:700;font-size:14.5px;cursor:pointer;transition:transform .14s ease,box-shadow .14s ease,background .16s ease,border-color .16s ease}
.jm10b-chip:hover:not(.dead){transform:translateY(-2px);box-shadow:0 3px 8px rgba(22,58,134,.14)}
.jm10b-chip.sel{transform:scale(1.08);border-color:#d97706!important;background:#fef3c7!important;color:#92400e!important;box-shadow:0 0 0 3px rgba(245,158,11,.35)!important;z-index:2}
.jm10b-chip.pink{border-color:${C.pink};background:${C.pinkSoft};color:${C.pink}}
.jm10b-chip.amber{border-color:#c97d10;background:${C.amberSoft};color:#8a5200}
.jm10b-chip.red{border-color:${C.red};background:${C.redSoft};color:#b42318}
.jm10b-chip.green,.jm10b-chip.done{border-color:${C.green};background:${C.greenSoft};color:#126836}
.jm10b-chip.dead{background:#f0ece3!important;border-color:#cec7b8!important;color:#a39d90!important;opacity:.68;cursor:default;transform:none;box-shadow:none}
.jm10b-chip.dead::after{content:"";position:absolute;left:5px;right:5px;top:50%;height:2.4px;background:${C.red};border-radius:2px;transform:rotate(-20deg)}
@keyframes jm10bShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.jm10b-shake{animation:jm10bShake .22s ease 2}
.jm10b-res{background:#fff;border:1.6px solid #d5cec0;border-radius:10px;padding:8px 12px;text-align:center;font-weight:700;font-size:14px;color:${C.ink}}
.jm10b-res.ok{border-color:${C.green};background:#eef8f1;color:#126836}
@media (max-width:660px){.jm10b-stage{flex-direction:column}.jm10b-card{flex:none;width:100%}}`;
  document.head.append(st);
}

/** Mix plain text and `$...$` LaTeX fragments cleanly, preserving escaped `\$`. */
function rich(s) {
  const frag = document.createDocumentFragment();
  let i = 0, buf = "", inMath = false;
  while (i < s.length) {
    if (s[i] === "\\" && s[i + 1] === "$") {
      buf += inMath ? "\\$" : "$";
      i += 2;
      continue;
    }
    if (s[i] === "$") {
      if (inMath) { frag.append(tex(buf)); buf = ""; inMath = false; }
      else { if (buf) frag.append(document.createTextNode(buf)); buf = ""; inMath = true; }
      i++;
      continue;
    }
    buf += s[i++];
  }
  if (buf) frag.append(inMath ? tex(buf) : document.createTextNode(buf));
  return frag;
}

function makeStage(visual) {
  ensureCss();
  return H("div", { class: "jm10b-stage" }, [visual]);
}


function rect(svg, x, y, w, h, attrs = {}) {
  return S("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), ...attrs }, svg);
}

function txt(svg, x, y, s, attrs = {}) {
  return T(svg, x, y, s, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, fill: C.line, ...attrs });
}

/* ======================================================================== Q1 — Polynomial Detective */
function q1(root) {
  const rows = [
    {
      label: "Row 1", tex: "3x^2 - x - 1", poly: true, terms: 3,
      reason: "Has variable x, positive whole-number powers.",
      coeffs: { x3: "—", x2: "3", x: "-1", y2: "—", c: "-1" },
    },
    {
      label: "Row 2", tex: "1 - x^3", poly: true, terms: 2,
      reason: "2 terms with variable x and positive power 3.",
      coeffs: { x3: "-1", x2: "—", x: "—", y2: "—", c: "1" },
    },
    {
      label: "Row 3", tex: "3^2 - 3 - 1", simpTex: "3^2 - 3 - 1 = 5", poly: false, terms: 1,
      reason: "No variable at all! Just a single number (5).",
      coeffs: { x3: "—", x2: "—", x: "—", y2: "—", c: "5" },
    },
    {
      label: "Row 4", tex: "2x^2 + y^2 + 1", poly: true, terms: 3,
      reason: "3 terms with variables x, y and positive whole powers.",
      coeffs: { x3: "—", x2: "2", x: "—", y2: "1", c: "1" },
    },
    {
      label: "Row 5", tex: "x^2 - 3x - y^2", poly: true, terms: 3,
      reason: "3 terms with positive whole powers; no constant term.",
      coeffs: { x3: "—", x2: "1", x: "-3", y2: "-1", c: "0" },
    },
    {
      label: "Row 6", tex: "4^{-3} + 6^2 - 2^{-1}", simpTex: "4^{-3} + 6^2 - 2^{-1} = \\frac{2273}{64}", poly: false, terms: 1,
      reason: "Only numbers (no variable)! Combines to 2273/64.",
      coeffs: { x3: "—", x2: "—", x: "—", y2: "—", c: "\\frac{2273}{64}" },
    },
    {
      label: "Row 7", tex: "\\frac{x^2}{2} + 3x - \\frac{2y^2}{5} + \\frac{6}{7}", poly: true, terms: 4,
      reason: "Fractions are allowed as constant denominators (2, 5, 7)!",
      coeffs: { x3: "—", x2: "\\frac{1}{2}", x: "3", y2: "-\\frac{2}{5}", c: "\\frac{6}{7}" },
    },
  ];

  const groups = [
    [['3','x^2'],['-1','x'],['-1','']],
    [['1',''],['-1','x^3']],
    [['3^2',''],['-3',''],['-1','']],
    [['2','x^2'],['1','y^2'],['1','']],
    [['1','x^2'],['-3','x'],['-1','y^2']],
    [['4^{-3}',''],['6^2',''],['-2^{-1}','']],
    [['\\frac12','x^2'],['3','x'],['-\\frac25','y^2'],['\\frac67','']]
  ];
  let row=0;
  const mount=H('div');
  const tabs=modeBar(rows.map((r,j)=>({id:j,label:r.label})),row,j=>{row=j;draw()});
  function draw(){termBoard(mount,rows[row].tex,groups[row])}
  root.append(question("Choose a row. Tap a term to separate its signed number from its variable part."),tabs.el,mount);
  draw();
}

// Leave the sign attached to its coefficient. A missing power has an empty
// place on the degree scale, even when the neighbouring terms are negative.
function termBoard(mount,expression,groups) {
  const board=H('div',{class:'jm10b-board'});
  const row=H('div',{style:'display:flex;flex-wrap:wrap;justify-content:center;gap:9px;padding:10px'});
  const caption=H('div',{style:'text-align:center;min-height:58px;font-size:17px;line-height:1.45'});
  const expanded=new Set();
  function draw(){
    row.replaceChildren();
    groups.forEach(([coefficient,power],k)=>{
      const open=expanded.has(k), empty=coefficient==='0',variable=!!power;
      const sign=coefficient.startsWith('-')?'':k?'+':'';
      const raw=variable&&coefficient.endsWith('1')&&coefficient.length<3?coefficient.replace('1',''):coefficient;
      const colour=empty?'#7241ac':coefficient.startsWith('-')?'#b32f4e':'#244bb9';
      const token=H('button',{type:'button',style:'min-width:102px;min-height:89px;display:grid;align-content:center;justify-items:center;gap:9px;border-radius:10px;padding:11px;border:2px '+(empty?'dashed':'solid')+' '+colour+';color:'+colour+';background:'+(open?'#eff3ff':'white')+';font-size:20px;cursor:pointer'});
      token.setAttribute('aria-pressed',String(open));
      token.append(tex(open?sign+coefficient+(power?'\\,\\cdot\\,\\color{#152f51}{'+power+'}':''):empty?'\\square\\,x^2':sign+raw+power));
      const tag=H('span',{style:'font:600 14px system-ui;color:#243c61'});
      tag.textContent=empty?'Missing power':open?(variable?'Number × power':'Constant'):groups.length===5?['Fourth power','Third power','','First power','Constant'][k]:'Term '+(k+1);
      token.append(tag);
      token.onclick=()=>{
        if(open)expanded.delete(k);else expanded.add(k);
        draw();caption.replaceChildren();
        caption.append(rich(empty?'There is no printed $x^2$ term. Adding $0x^2$ leaves the value unchanged.':
          !variable?'This term contains no variable. Its value stays fixed when the variable changes.':
          coefficient==='-1'?'The minus sign belongs to the term. Its hidden multiplier is $-1$.':
          coefficient==='1'?'A variable without a printed multiplier has coefficient $1$.':
          'The coloured number multiplies the dark variable part. Keep its sign with it.'));
      };
      row.append(token);
    });
  }
  const main=H('div',{style:'font-size:23px;text-align:center;padding-top:12px'});
  main.append(tex(expression));
  board.append(main,row,caption);
  mount.replaceChildren(makeStage(board));
  draw();
}
function q3(root) {
  const mount=H('div');
  root.append(question('Follow the powers from four down to zero. Tap the dashed space to fill the gap.'),mount);
  termBoard(mount,'3x^4-2x^3+5x-6',[['3','x^4'],['-2','x^3'],['0','x^2'],['5','x'],['-6','']]);
}

function q6(root) {
  let part = 0, target = "desc", sel = null, msg = "Click two bars to SWAP them into order!";
  const data = [
    {
      orig: [{ t: "−7x⁴", tex: "-7x^4", d: 4 }, { t: "−10x⁶", tex: "-10x^6", d: 6 }, { t: "−2x", tex: "-2x", d: 1 }, { t: "+3x³", tex: "+3x^3", d: 3 }],
      maxD: 6, v: "x",
      descTex: "-10x^6 - 7x^4 + 3x^3 - 2x",
      ascTex: "-2x + 3x^3 - 7x^4 - 10x^6",
    },
    {
      orig: [{ t: "−1", tex: "-1", d: 0 }, { t: "−5y²", tex: "-5y^2", d: 2 }, { t: "+4y³", tex: "+4y^3", d: 3 }, { t: "−7y⁴", tex: "-7y^4", d: 4 }, { t: "+3y/2", tex: "+\\frac{3}{2}y", d: 1 }],
      maxD: 4, v: "y",
      descTex: "-7y^4 + 4y^3 - 5y^2 + \\frac{3}{2}y - 1",
      ascTex: "-1 + \\frac{3}{2}y - 5y^2 + 4y^3 - 7y^4",
    },
  ];
  let items = [...data[0].orig];

  const board = H("div", { class: "jm10b-board" });
  const stage = makeStage(board);
  const outBar = H("div", { class: "jm10b-bar-math" });
  const modes = modeBar([
    { id: 0, label: "(a) Powers of x" },
    { id: 1, label: "(b) Powers of y" },
  ], 0, (m) => { part = m; sel = null; items = [...data[part].orig]; msg = "Click two bars to SWAP them into order!"; draw(); });
  const bar = tools([
    ["Target: Descending ↓", () => { target = "desc"; sel = null; draw(); }],
    ["Target: Ascending ↑", () => { target = "asc"; sel = null; draw(); }],
    ["Auto-sort", () => { items = [...data[part].orig].sort((a, b) => target === "desc" ? b.d - a.d : a.d - b.d); sel = null; msg = "Sorted cleanly!"; draw(); }],
    ["Shuffle", () => { items = [...data[part].orig]; sel = null; msg = "Click two bars to SWAP them!"; draw(); }],
  ]);

  function isSorted() {
    for (let i = 0; i < items.length - 1; i++) {
      if (target === "desc" && items[i].d < items[i + 1].d) return false;
      if (target === "asc" && items[i].d > items[i + 1].d) return false;
    }
    return true;
  }

  function clickBar(i) {
    if (sel === null) { sel = i; msg = `Selected ${items[i].t} — tap another bar to swap!`; draw(); return; }
    if (sel === i) { sel = null; msg = "Selection cleared."; draw(); return; }
    const tmp = items[sel];
    items[sel] = items[i];
    items[i] = tmp;
    sel = null;
    msg = isSorted() ? "Perfect! Powers sorted with signs attached!" : "Swapped — keep sorting!";
    draw();
  }

  function draw() {
    ensureCss();
    const d = data[part];
    const ok = isSorted();
    board.innerHTML = "";
    board.append(
      H("div", { class: "jm10b-bhd" }, [`Q6(${part === 0 ? "a" : "b"}): Sort ${target === "desc" ? "Descending (high → low)" : "Ascending (low → high)"}`]),
      H("div", { class: `jm10b-status ${ok ? "ok" : "info"}` }, [ok ? "✓ Perfectly sorted!" : msg]),
    );

    const chart = H("div", { style: "display:flex;align-items:flex-end;justify-content:center;gap:10px;height:170px;padding:10px 8px 6px;border-bottom:2.2px solid #2b2b2b" });
    items.forEach((it, i) => {
      const h = 34 + (it.d / d.maxD) * 110;
      const isSel = sel === i;
      const btn = H("button", {
        type: "button",
        class: `jm10b-chip ${isSel ? "sel" : ok ? "green" : target === "desc" ? "" : "pink"}`,
        style: `height:${h}px;min-width:62px;justify-content:space-between;padding:6px 4px`,
      });
      btn.append(
        H("span", { style: "font-size:11px;opacity:.9" }, [`${d.v}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[it.d]}`]),
        H("span", { style: "font-size:13px" }, [it.t]),
      );
      btn.addEventListener("click", () => clickBar(i));
      chart.append(btn);
    });
    board.append(chart);

    const curTex = items.map((o) => o.tex).join(" ").replace(/^\+/, "");
    const resEl = H("div", { class: `jm10b-res${ok ? " ok" : ""}` });
    resEl.append(tex(curTex));
    board.append(resEl);

    outBar.innerHTML = "";
    outBar.append(rich(`${target === "desc" ? "Target (Descending)" : "Target (Ascending)"}:  $${target === "desc" ? d.descTex : d.ascTex}$`));

  }

  draw();
  root.append(question("In Q6, click any two bars to swap them until the staircase matches Descending or Ascending order!"), stage, outBar, modes.el, bar);
}

/* ======================================================================== Q9 */
function q9(root) {
  let x = -2, showTrap = true;
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const sld = slider({ label: "Substitute x", min: -6, max: 2, step: 1, value: -2, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });
  const bar = tools([
    ["Use x = −2", () => { x = -2; sld.set(-2); }],
    ["Toggle (−2)² sign trap", () => { showTrap = !showTrap; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const f = (v) => -v * v + 5 - 6 * v;
    const gx = 48, gy = 34, gw = 342, gh = 224;
    const X = (v) => gx + ((v + 6.5) / 9) * gw;
    const Y = (m) => gy + ((16 - m) / 30) * gh;

    for (const mv of [-10, -5, 0, 5, 10, 15]) {
      seg(svg, [gx, Y(mv)], [gx + gw, Y(mv)], { stroke: mv === 0 ? "#8e96a6" : "#e3dbcb", "stroke-width": mv === 0 ? 1.4 : 1 });
      txt(svg, gx - 20, Y(mv), String(mv), { "font-size": 10, fill: "#5b6474" });
    }
    seg(svg, [X(0), gy], [X(0), gy + gh], { stroke: "#8e96a6", "stroke-width": 1.4 });
    let path = "";
    for (let v = -6.5; v <= 2.3; v += 0.15) {
      path += `${v === -6.5 ? "M" : "L"}${X(v).toFixed(1)},${Y(f(v)).toFixed(1)} `;
    }
    S("path", { d: path, fill: "none", stroke: C.blue, "stroke-width": 2.4 }, svg);

    const val = f(x);
    S("circle", { cx: X(x), cy: Y(val), r: 6, fill: C.green, stroke: "#fff", "stroke-width": 1.8 }, svg);
    txt(svg, Math.min(352, Math.max(82, X(x) + (x <= -3 ? 34 : 0))), Math.max(38, Y(val) - 18), `(${x}, ${val})`, { fill: C.green, "font-weight": 700, "font-size": 12 });

    if (showTrap) {
      rect(svg, 46, 266, 332, 34, { rx: 8, fill: C.redSoft, stroke: C.red, "stroke-width": 1.4 });
      txt(svg, 212, 283, `TRAP: −(${x})² = −(${x * x}) = −${x * x}  (NOT +${x * x}!)`, { fill: C.red, "font-weight": 700, "font-size": 11.8 });
    }
    txt(svg, 218, 18, "Graph of  y = −x² + 5 − 6x", { fill: C.ink, "font-weight": 700, "font-size": 12.6 });

    note.innerHTML = "";
    note.append(rich(`At $x = ${x}$:  $-(${x})^2 + 5 - 6(${x}) = ${-(x * x)} + 5 ${-6 * x >= 0 ? "+" : "-"} ${Math.abs(6 * x)} = ${val}$`));

  }

  draw();
  root.append(question("In Q9, slide $x$ along $y = -x^2 + 5 - 6x$ and watch the crucial sign rule: $-(x)^2$ means square first, then negate!"), stage, note, bar, sld.el);
}

/* ======================================================================= Q12 */
function q12(root) {
  let x = -3, y = 5;
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const sX = slider({ label: "x", min: -3, max: 3, step: 1, value: -3, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });
  const sY = slider({ label: "y", min: 0, max: 5, step: 1, value: 5, fmt: (v) => `y = ${v}`, play: false }).on((v) => { y = v; draw(); });
  const bar = tools([
    ["Use x = −3, y = 5", () => { x = -3; y = 5; sX.set(-3); sY.set(5); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const t1 = 8 * x * y ** 3;
    const t2 = -(4 / 5) * y ** 2;
    const t3 = (2 / 3) * x ** 3 * y;
    const t4 = 16;
    const tot = t1 + t2 + t3 + t4;
    const parts = [
      { lbl: "8xy³", v: t1, col: C.blue, bg: C.blueSoft },
      { lbl: "−4/5 y²", v: t2, col: C.pink, bg: C.pinkSoft },
      { lbl: "+2/3 x³y", v: t3, col: C.amber, bg: C.amberSoft },
      { lbl: "+16", v: t4, col: C.green, bg: C.greenSoft },
    ];
    const maxAbs = Math.max(100, ...parts.map((p) => Math.abs(p.v)));
    const midX = 250, maxBar = 104;

    txt(svg, 211, 22, `4 Term Contributions  (x = ${x}, y = ${y})`, { fill: C.ink, "font-weight": 700, "font-size": 12.6 });
    seg(svg, [midX, 46], [midX, 232], { stroke: "#8e96a6", "stroke-width": 1.4 });

    parts.forEach((p, i) => {
      const cy = 62 + i * 44;
      T(svg, 14, cy + 12, p.lbl, { fill: p.col, "font-weight": 700, "font-size": 11.5, "dominant-baseline": "central" });
      const bw = Math.max(3, (Math.abs(p.v) / maxAbs) * maxBar);
      const bx = p.v >= 0 ? midX : midX - bw;
      rect(svg, bx, cy, bw, 24, { rx: 5, fill: p.bg, stroke: p.col, "stroke-width": 1.6 });
      const valStr = fmt(p.v, 2);
      if (p.v >= 0) {
        T(svg, Math.min(392, bx + bw + 7), cy + 12, valStr, { fill: C.green, "font-weight": 700, "font-size": 11.4, "dominant-baseline": "central" });
      } else {
        T(svg, bx - 7, cy + 12, valStr, { fill: C.red, "font-weight": 700, "font-size": 11.4, "text-anchor": "end", "dominant-baseline": "central" });
      }
    });

    rect(svg, 46, 250, 330, 46, { rx: 10, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 });
    txt(svg, 211, 273, `Total = ${fmt(tot, 2)}`, { fill: C.green, "font-weight": 700, "font-size": 17 });

    note.innerHTML = "";
    note.append(rich(`$${fmt(t1, 2)} + (${fmt(t2, 2)}) + (${fmt(t3, 2)}) + 16 = ${fmt(tot, 2)}$`));

  }

  draw();
  root.append(question("In Q12, adjust $x$ and $y$ to see how $8xy^3$ dominates the total! Tap the target button for $x=-3, y=5$."), stage, note, bar, sX.el, sY.el);
}

/* ======================================================================= Q13 — Click-to-Match Like Terms */
function q13Part(root, cfg) {
  let sel = null, mergedGroups = new Set(), msg = "Tap two LIKE terms to fuse them together!", msgTone = "info";
  const board = H("div", { class: "jm10b-board" });
  const stage = makeStage(board);
  const bar = tools([
    ["Combine all", () => { cfg.sums.forEach((s) => mergedGroups.add(s.g)); sel = null; msg = "All like terms combined!"; msgTone = "ok"; draw(); }],
    ["Reset", () => { mergedGroups.clear(); sel = null; msg = "Tap two LIKE terms to fuse them together!"; msgTone = "info"; draw(); }],
  ]);

  function clickTerm(i) {
    const tk = cfg.orig[i];
    if (mergedGroups.has(tk.g)) return;
    if (sel === null) { sel = i; msg = `Selected ${tk.t} (${tk.tag}) — tap its matching like term!`; msgTone = "info"; draw(); return; }
    if (sel === i) { sel = null; msg = "Selection cleared."; draw(); return; }
    const other = cfg.orig[sel];
    if (other.g !== tk.g) {
      msg = `Can't combine ${other.t} (${other.tag}) with ${tk.t} (${tk.tag}) — unlike terms!`;
      msgTone = "bad";
      sel = null;
      draw();
      const rEl = board.querySelector(".jm10b-row");
      if (rEl) { rEl.classList.remove("jm10b-shake"); void rEl.offsetWidth; rEl.classList.add("jm10b-shake"); }
      return;
    }
    mergedGroups.add(tk.g);
    sel = null;
    msg = `Merged ${other.t} and ${tk.t}!`;
    msgTone = "ok";
    draw();
  }

  function draw() {
    ensureCss();
    const pairable = cfg.sums.filter((s) => cfg.orig.filter((o) => o.g === s.g).length >= 2).map((s) => s.g);
    const ok = pairable.every((g) => mergedGroups.has(g));
    board.innerHTML = "";
    board.append(
      H("div", { class: "jm10b-bhd" }, [cfg.title]),
      H("div", { class: `jm10b-status ${msgTone === "ok" ? "ok" : msgTone === "info" ? "info" : ""}` }, [msg]),
    );

    const row = H("div", { class: "jm10b-row", style: "margin:10px 0" });
    cfg.orig.forEach((tk, i) => {
      const done = mergedGroups.has(tk.g);
      const isSel = sel === i;
      const cls = done ? "dead" : isSel ? "sel" : tk.g === 0 ? "" : tk.g === 1 ? "pink" : "amber";
      const btn = H("button", { type: "button", class: `jm10b-chip ${cls}` });
      btn.append(H("span", {}, [tk.t]), H("span", { style: "font-size:10.5px;opacity:.78;margin-top:2px" }, [tk.tag]));
      btn.addEventListener("click", () => clickTerm(i));
      row.append(btn);
    });
    board.append(row);

    const outRow = H("div", { class: "jm10b-row" });
    cfg.sums.forEach((sm) => {
      const show = mergedGroups.has(sm.g) || cfg.orig.filter((o) => o.g === sm.g).length === 1;
      const cls = show ? (sm.g === 0 ? "" : sm.g === 1 ? "pink" : "amber") : "";
      const box = H("div", { class: `jm10b-chip ${cls}`, style: `cursor:default;min-width:104px;${show ? "" : "opacity:.4;border-style:dashed"}` });
      box.append(H("span", { style: "font-size:10.5px;color:#5b6474" }, [sm.coeff]), H("span", { style: "font-size:15px" }, [show ? sm.res : "?"]));
      outRow.append(box);
    });
    board.append(outRow);

    const resEl = H("div", { class: `jm10b-res${ok ? " ok" : ""}` });
    resEl.append(ok ? tex(`= ${cfg.ansTex}`) : document.createTextNode("Match all like-term pairs above!"));
    board.append(resEl);

  }

  draw();
  root.append(question(cfg.q), stage, bar);
}

function q13(root) {
  return tabbed(root, ["(a)", "(b)", "(c)", "(d)"], [
    (r) => q13Part(r, {
      part: "a", title: "Group 'm' terms (blue) and constants (pink)",
      q: "In Q13(a), simplify $4m - 3 - 8m + 6$.",
      orig: [{ t: "+4m", g: 0, tag: "m" }, { t: "−3", g: 1, tag: "const" }, { t: "−8m", g: 0, tag: "m" }, { t: "+6", g: 1, tag: "const" }],
      grouped: [{ t: "+4m", g: 0, tag: "m" }, { t: "−8m", g: 0, tag: "m" }, { t: "−3", g: 1, tag: "const" }, { t: "+6", g: 1, tag: "const" }],
      sums: [{ g: 0, coeff: "4 − 8 = −4", res: "−4m" }, { g: 1, coeff: "−3 + 6 = +3", res: "+3" }],
      ansPlain: "−4m + 3", ansTex: "-4m + 3",
      lines: [
        { tex: "4m - 3 - 8m + 6", bold: true },
        { tex: "= (4 - 8)m + (6 - 3)", color: C.blue },
        { tex: "= -4m + 3", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
    (r) => q13Part(r, {
      part: "b", title: "Group 'x' terms (blue) and 'y' terms (pink)",
      q: "In Q13(b), simplify $2x - 3y + 3x - 2y$.",
      orig: [{ t: "+2x", g: 0, tag: "x" }, { t: "−3y", g: 1, tag: "y" }, { t: "+3x", g: 0, tag: "x" }, { t: "−2y", g: 1, tag: "y" }],
      grouped: [{ t: "+2x", g: 0, tag: "x" }, { t: "+3x", g: 0, tag: "x" }, { t: "−3y", g: 1, tag: "y" }, { t: "−2y", g: 1, tag: "y" }],
      sums: [{ g: 0, coeff: "2 + 3 = 5", res: "5x" }, { g: 1, coeff: "−3 − 2 = −5", res: "−5y" }],
      ansPlain: "5x − 5y", ansTex: "5x - 5y",
      lines: [
        { tex: "2x - 3y + 3x - 2y", bold: true },
        { tex: "= (2 + 3)x - (3 + 2)y", color: C.blue },
        { tex: "= 5x - 5y", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
    (r) => q13Part(r, {
      part: "c", title: "Group 'uv' terms (blue) and constants (pink)",
      q: "In Q13(c), simplify $3uv - 11 + 7 + 2uv$.",
      orig: [{ t: "+3uv", g: 0, tag: "uv" }, { t: "−11", g: 1, tag: "const" }, { t: "+7", g: 1, tag: "const" }, { t: "+2uv", g: 0, tag: "uv" }],
      grouped: [{ t: "+3uv", g: 0, tag: "uv" }, { t: "+2uv", g: 0, tag: "uv" }, { t: "−11", g: 1, tag: "const" }, { t: "+7", g: 1, tag: "const" }],
      sums: [{ g: 0, coeff: "3 + 2 = 5", res: "5uv" }, { g: 1, coeff: "−11 + 7 = −4", res: "−4" }],
      ansPlain: "5uv − 4", ansTex: "5uv - 4",
      lines: [
        { tex: "3uv - 11 + 7 + 2uv", bold: true },
        { tex: "= (3 + 2)uv + (-11 + 7)", color: C.blue },
        { tex: "= 5uv - 4", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
    (r) => q13Part(r, {
      part: "d", title: "Remember: xy and yx are LIKE terms (xy = yx)!",
      q: "In Q13(d), simplify $7xy + 2x + 5y - 3yx$.",
      orig: [{ t: "+7xy", g: 0, tag: "xy" }, { t: "+2x", g: 1, tag: "x" }, { t: "+5y", g: 2, tag: "y" }, { t: "−3yx", g: 0, tag: "= −3xy" }],
      grouped: [{ t: "+7xy", g: 0, tag: "xy" }, { t: "−3xy", g: 0, tag: "from −3yx" }, { t: "+2x", g: 1, tag: "x" }, { t: "+5y", g: 2, tag: "y" }],
      sums: [{ g: 0, coeff: "7 − 3 = 4", res: "4xy" }, { g: 1, coeff: "only x", res: "+2x" }, { g: 2, coeff: "only y", res: "+5y" }],
      ansPlain: "4xy + 2x + 5y", ansTex: "4xy + 2x + 5y",
      lines: [
        { tex: "7xy + 2x + 5y - 3yx", bold: true },
        { tex: "= (7 - 3)xy + 2x + 5y", color: C.blue },
        { tex: "= 4xy + 2x + 5y", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
  ]);
}

/* ================================================================== Q16 & Q17 — Click-to-Flip Sign + Zero-Pair Cancel */
function subLab(root, cfg) {
  let flipped = cfg.cols.map(() => false);
  let combined = cfg.cols.map(() => false);
  let x = 2;
  const board = H("div", { class: "jm10b-board" });
  const stage = makeStage(board);
  const note = H("div", { class: "jm10b-bar-math" });
  const bar = tools([
    ["Flip ALL signs −( )", () => { flipped = cfg.cols.map(() => true); draw(); }],
    ["Combine all columns", () => { flipped = cfg.cols.map(() => true); combined = cfg.cols.map(() => true); draw(); }],
    ["Reset", () => { flipped = cfg.cols.map(() => false); combined = cfg.cols.map(() => false); draw(); }],
  ]);
  const sld = slider({ label: "Verify with x", min: -2, max: 4, step: 1, value: 2, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });

  function draw() {
    ensureCss();
    const allFlipped = flipped.every(Boolean);
    const allDone = combined.every(Boolean);
    const fmtT = (v, u) => (v >= 0 ? `+${v}` : `−${Math.abs(v)}`) + u;

    board.innerHTML = "";
    board.append(
      H("div", { class: "jm10b-bhd" }, [allDone ? "All columns combined!" : allFlipped ? "Now click each column result to combine / cancel zero pairs!" : "1. Tap each −( ) card to FLIP its sign!"]),
      H("div", { class: `jm10b-status ${allDone ? "ok" : "info"}` }, [allDone ? `Simplified = ${cfg.ansPlain}` : `${flipped.filter(Boolean).length}/3 flipped · ${combined.filter(Boolean).length}/3 combined`]),
    );

    const grid = H("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:10px" });
    cfg.cols.forEach((cl, i) => {
      const col = H("div", { style: `display:flex;flex-direction:column;align-items:center;gap:7px;padding:10px 6px;border-radius:10px;border:1.6px solid ${cl.c};background:#fff` });
      col.append(H("div", { style: `font-size:11.5px;font-weight:700;color:${cl.c}` }, [cl.name]));
      col.append(H("div", { style: `font-size:15px;font-weight:700;color:${C.ink}` }, [fmtT(cl.a, cl.u)]));
      const flipBtn = H("button", { type: "button", class: `jm10b-chip ${flipped[i] ? "red" : "amber"}`, style: "min-width:86px;padding:6px 8px;font-size:13px" });
      flipBtn.textContent = flipped[i] ? fmtT(-cl.b, cl.u) : `−(${fmtT(cl.b, cl.u)})`;
      flipBtn.addEventListener("click", () => { flipped[i] = true; draw(); });
      col.append(flipBtn);

      const sum = cl.a - cl.b;
      const resBtn = H("button", {
        type: "button",
        class: `jm10b-chip ${combined[i] ? (sum === 0 ? "dead" : "green") : ""}`,
        style: `min-width:86px;padding:6px 8px;font-size:14px;${flipped[i] ? "" : "opacity:.35;border-style:dashed"}`,
      });
      resBtn.textContent = combined[i] ? (sum === 0 ? "0 (cancel!)" : fmtT(sum, cl.u)) : (flipped[i] ? "Combine!" : "?");
      resBtn.addEventListener("click", () => {
        if (!flipped[i]) flipped[i] = true;
        else combined[i] = true;
        draw();
      });
      col.append(resBtn);
      grid.append(col);
    });
    board.append(grid);

    const resEl = H("div", { class: `jm10b-res${allDone ? " ok" : ""}` });
    resEl.append(tex(allDone ? `= ${cfg.ansTex}` : `\\text{Tap each card above to flip \\& combine!}`));
    board.append(resEl);

    const lhs = cfg.evalLhs(x), rhs = cfg.evalRhs(x);
    note.innerHTML = "";
    note.append(rich(`Check at $x = ${x}$:  Original $= ${lhs}$   |   Simplified $= ${rhs}$  ✓ Match!`));

  }

  draw();
  root.append(question(cfg.q), stage, note, bar, sld.el);
}

function q16(root) {
  subLab(root, {
    title: "Q16 — Sign-Flip Lab",
    q: "In Q16, toggle removing the brackets in $(1 - 7x + x^2) - (x^2 + 5x + 4)$ and watch the $x^2$ terms cancel!",
    cols: [
      { name: "x²-column", a: 1, b: 1, u: "x²", c: C.blue, bg: C.blueSoft },
      { name: "x-column", a: -7, b: 5, u: "x", c: C.pink, bg: C.pinkSoft },
      { name: "Constant", a: 1, b: 4, u: "", c: C.amber, bg: C.amberSoft },
    ],
    ansPlain: "−12x − 3", ansTex: "-12x - 3",
    evalLhs: (x) => (1 - 7 * x + x * x) - (x * x + 5 * x + 4),
    evalRhs: (x) => -12 * x - 3,
    lines: [
      { tex: "(1 - 7x + x^2) - (x^2 + 5x + 4)", size: 11.4, bold: true },
      { tex: "= 1 - 7x + x^2 - x^2 - 5x - 4", color: C.red, size: 11.4, rule: true },
      { tex: "= (1-1)x^2 + (-7-5)x + (1-4)", color: C.blue, size: 11.2 },
      { tex: "= -12x - 3", color: C.green, bold: true, big: true, rule: true },
    ],
  });
}

function q17(root) {
  subLab(root, {
    title: "Q17 — Cancel Pairs",
    q: "In Q17, simplify $(2x^2 + x - 4) - (2x^2 - x + 4)$. Watch $-(-x)$ flip to $+x$!",
    cols: [
      { name: "x²-column", a: 2, b: 2, u: "x²", c: C.blue, bg: C.blueSoft },
      { name: "x-column", a: 1, b: -1, u: "x", c: C.pink, bg: C.pinkSoft },
      { name: "Constant", a: -4, b: 4, u: "", c: C.amber, bg: C.amberSoft },
    ],
    ansPlain: "2x − 8", ansTex: "2x - 8",
    evalLhs: (x) => (2 * x * x + x - 4) - (2 * x * x - x + 4),
    evalRhs: (x) => 2 * x - 8,
    lines: [
      { tex: "(2x^2 + x - 4) - (2x^2 - x + 4)", size: 11.4, bold: true },
      { tex: "= 2x^2 + x - 4 - 2x^2 + x - 4", color: C.red, size: 11.4, rule: true },
      { tex: "= 0 + 2x - 8", color: C.blue },
      { tex: "= 2x - 8", color: C.green, bold: true, big: true, rule: true },
    ],
  });
}

/* ======================================================================= Q19 */
function q19(root) {
  let flipped = true, g = 2, h = 1;
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const bar = tools([["Toggle Remove Brackets", () => { flipped = !flipped; draw(); }]]);
  const sG = slider({ label: "g", min: 1, max: 4, step: 1, value: 2, fmt: (v) => `g = ${v}`, play: false }).on((v) => { g = v; draw(); });
  const sH = slider({ label: "h", min: 1, max: 4, step: 1, value: 1, fmt: (v) => `h = ${v}`, play: false }).on((v) => { h = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 211, 22, "Only the middle −(4h² − g²) flips its signs!", { fill: flipped ? C.red : C.ink, "font-weight": 700, "font-size": 12.2 });

    const cols = [
      { name: "gh²", r1: "+3gh²", r2: "0", r3: "−3gh²", sum: "0 ✓", c: C.blue, bg: C.blueSoft },
      { name: "g²", r1: "+5g²", r2: flipped ? "+g²" : "−(−g²)", r3: "0", sum: "+6g²", c: C.green, bg: C.greenSoft },
      { name: "h²", r1: "0", r2: flipped ? "−4h²" : "−(+4h²)", r3: "+h²", sum: "−3h²", c: C.pink, bg: C.pinkSoft },
    ];
    const sx = 31, cw = 112, gap = 12;
    cols.forEach((cl, i) => {
      const cx = sx + i * (cw + gap);
      rect(svg, cx, 46, cw, 178, { rx: 10, fill: "#ffffff", stroke: cl.c, "stroke-width": 1.6 });
      rect(svg, cx, 46, cw, 28, { rx: 10, fill: cl.bg, stroke: "none" });
      txt(svg, cx + cw / 2, 60, `${cl.name} column`, { fill: cl.c, "font-weight": 700, "font-size": 12 });
      txt(svg, cx + cw / 2, 92, cl.r1, { fill: C.ink, "font-weight": 700, "font-size": 14 });
      txt(svg, cx + cw / 2, 122, cl.r2, { fill: flipped && cl.r2 !== "0" ? C.red : "#7c8594", "font-weight": 700, "font-size": 14 });
      txt(svg, cx + cw / 2, 152, cl.r3, { fill: cl.r3 !== "0" ? C.ink : "#9aa3b2", "font-weight": 700, "font-size": 14 });
      seg(svg, [cx + 16, 172], [cx + cw - 16, 172], { stroke: "#dfd7c8", "stroke-width": 1.6 });
      txt(svg, cx + cw / 2, 198, flipped ? cl.sum : "?", { fill: flipped ? cl.c : "#9aa3b2", "font-weight": 700, "font-size": 16 });
    });

    rect(svg, 45, 244, 332, 42, { rx: 10, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 });
    txt(svg, 211, 265, "Simplified = 6g² − 3h²", { fill: C.green, "font-weight": 700, "font-size": 15 });

    const lhs = (3 * g * h * h + 5 * g * g) - (4 * h * h - g * g) + (h * h - 3 * g * h * h);
    const rhs = 6 * g * g - 3 * h * h;
    note.innerHTML = "";
    note.append(rich(`Check $(g, h) = (${g}, ${h})$:  Original $= ${lhs}$   |   Collected $= ${rhs}$`));

  }

  draw();
  root.append(question("In Q19, watch the middle minus bracket flip signs and the $+3gh^2$ / $-3gh^2$ terms cancel completely!"), stage, note, bar, sG.el, sH.el);
}

/* ======================================================================= Q23 */
function q23(root) {
  let x = 4;
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const sld = slider({ label: "Variable x", min: 2, max: 7, step: 1, value: 4, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const totalW = 300, totalH = 148;
    const w1 = (x / (x + 8)) * totalW, w2 = totalW - w1;
    const ox = 72, oy = 84;

    rect(svg, ox, oy, w1, totalH, { fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 });
    rect(svg, ox + w1, oy, w2, totalH, { fill: C.amberSoft, stroke: C.amber, "stroke-width": 2 });
    txt(svg, ox - 28, oy + totalH / 2, "9x", { fill: C.ink, "font-weight": 700, "font-size": 15 });
    txt(svg, ox + w1 / 2, oy - 16, `x (= ${x})`, { fill: C.blue, "font-weight": 700, "font-size": 13 });
    txt(svg, ox + w1 + w2 / 2, oy - 16, "+8", { fill: "#9a5d00", "font-weight": 700, "font-size": 13 });

    txt(svg, ox + w1 / 2, oy + totalH / 2 - 12, "9x²", { fill: C.blue, "font-weight": 700, "font-size": 16 });
    txt(svg, ox + w1 / 2, oy + totalH / 2 + 12, `= ${9 * x * x}`, { fill: "#4a5363", "font-weight": 700, "font-size": 12 });
    txt(svg, ox + w1 + w2 / 2, oy + totalH / 2 - 12, "72x", { fill: "#9a5d00", "font-weight": 700, "font-size": 16 });
    txt(svg, ox + w1 + w2 / 2, oy + totalH / 2 + 12, `= ${72 * x}`, { fill: "#4a5363", "font-weight": 700, "font-size": 12 });

    txt(svg, 211, 26, "Multiply 9x into BOTH terms inside (x + 8)", { fill: C.ink, "font-weight": 700, "font-size": 12.6 });
    txt(svg, 211, 266, `Total area = ${9 * x * x} + ${72 * x} = ${9 * x * (x + 8)}`, { fill: C.green, "font-weight": 700, "font-size": 14 });

    note.innerHTML = "";
    note.append(rich(`Check $x = ${x}$:  $9(${x})(${x} + 8) = ${9 * x * (x + 8)}$   |   $9(${x})^2 + 72(${x}) = ${9 * x * x + 72 * x}$  ✓`));

  }

  draw();
  root.append(question("Resize the rectangle. Compare the two widths and multiply each by the shared height $9x$."), stage, note, sld.el);
}

/* ======================================================================= Q25 — Sign-Guess & Reveal */
function q25(root) {
  const board=H('div',{class:'jm10b-board'});
  const terms=[['+4d','-4cd^3','1+2'],['-d^2','+cd^4','2+2'],['+4','-4cd^2','0+2']];
  let focus=0;
  function draw(){
    board.innerHTML='';
    const row=H('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0'});
    terms.forEach(([term,result,power],j)=>{
      const on=focus===j,button=H('button',{type:'button',style:'min-height:145px;display:grid;gap:14px;place-content:center;cursor:pointer;border-radius:10px;padding:6px;font-size:clamp(14px,1.5vw,22px);border:2px solid '+(on?'#244bb9;background:#eff4ff;color:#244bb9':'#cad5e5;background:white;color:#263b56')});
      button.setAttribute('aria-pressed',String(on));
      button.append(tex(term),tex('\\downarrow\\,{\\color{#b73248}\\times(-cd^2)}'));
      if(on)button.append(tex(result));
      button.onclick=()=>{focus=j;draw()};
      row.append(button);
    });
    const reason=H('div',{style:'text-align:center;padding:8px;font-size:17px'});
    reason.append(rich((focus===1?'The two negative signs cancel.':'A positive term takes the minus sign.')+' Count the factors of $d$ in this column. $d^{'+terms[focus][2]+'}$'));
    board.append(row,reason);
  }
  root.append(question("Tap any term in the bracket. Follow the sign of the multiplier and count its two extra factors of $d$."),makeStage(board));
  draw();
}

/* ======================================================================= Q27 */
function q27(root) {
  let d = 2;
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const sld = slider({ label: "Variable d", min: -3, max: 6, step: 1, value: 2, fmt: (v) => `d = ${v}`, play: false }).on((v) => { d = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const v1 = 3 * (4 * d + 1), v2 = 5 * (3 - 2 * d), tot = v1 + v2;
    const simp = 2 * d + 18;
    const maxV = 90;
    const midX = 148, sc = 2.4;

    txt(svg, 211, 22, `Compare Both Brackets vs Simplified (d = ${d})`, { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    seg(svg, [midX, 46], [midX, 240], { stroke: "#8e96a6", "stroke-width": 1.4 });

    const bars = [
      { y: 66, lbl: "3(4d+1)", v: v1, col: C.blue, bg: C.blueSoft },
      { y: 122, lbl: "5(3−2d)", v: v2, col: C.amber, bg: C.amberSoft },
      { y: 184, lbl: "2d+18", v: simp, col: C.green, bg: C.greenSoft },
    ];
    bars.forEach((b) => {
      T(svg, 16, b.y + 18, b.lbl, { fill: b.col, "font-weight": 700, "font-size": 12.2, "dominant-baseline": "central" });
      const bw = Math.min(220, Math.abs(b.v) * sc);
      const bx = b.v >= 0 ? midX : Math.max(76, midX - bw);
      rect(svg, bx, b.y, b.v >= 0 ? bw : midX - bx, 36, { rx: 6, fill: b.bg, stroke: b.col, "stroke-width": 1.8 });
      const tx = b.v >= 0 ? Math.min(392, bx + bw + 20) : Math.max(92, bx - 18);
      txt(svg, tx, b.y + 18, String(b.v), { fill: b.col, "font-weight": 700, "font-size": 13.5 });
    });

    txt(svg, 211, 268, `${v1} + (${v2}) = ${tot}   ≡   2(${d}) + 18 = ${simp}  ✓`, { fill: C.green, "font-weight": 700, "font-size": 13.6 });
    note.innerHTML = "";
    note.textContent = 'Compare the two variable parts as the value of d changes.';

  }

  draw();
  root.append(question("In Q27, slide $d$ to watch the two brackets $3(4d+1)$ and $5(3-2d)$ always sum to the exact same value as $2d + 18$!"), stage, note, sld.el);
}

/* ======================================================================= Q29 — with Quiz Mask */
function q29(root) {
  let x = 4, mask = false, shown = new Set();
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const bar = tools([
    ["Cover labels (tap cells)", () => { mask = !mask; shown.clear(); draw(); }],
    ["Show labels", () => { mask = false; shown.clear(); draw(); }],
  ]);
  const sld = slider({ label: "Variable x", min: 2, max: 8, step: 1, value: 4, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });

  let boxes = [];
  svg.addEventListener("click", (e) => {
    if (!mask) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    boxes.forEach((b, i) => {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        shown.add(i); draw();
      }
    });
  });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const sc = 200 / (x + 5);
    const ox = 211 - ((x + 5) * sc) / 2, oy = 148 - ((x + 1) * sc) / 2;
    const w1 = x * sc, w2 = 5 * sc, h1 = x * sc, h2 = 1 * sc;
    boxes = [
      { x: ox, y: oy, w: w1, h: h1, bg: C.blueSoft, st: C.blue, lbl: `x² (${x * x})`, sz: w1 > 58 ? 13 : 10.6 },
      { x: ox + w1, y: oy, w: w2, h: h1, bg: C.amberSoft, st: C.amber, lbl: `5x (${5 * x})`, sz: 12.5 },
      { x: ox, y: oy + h1, w: w1, h: h2, bg: C.pinkSoft, st: C.pink, lbl: `x`, sz: 11 },
      { x: ox + w1, y: oy + h1, w: w2, h: h2, bg: C.greenSoft, st: C.green, lbl: `5`, sz: 11 },
    ];
    svg.style.cursor = mask ? "pointer" : "default";
    boxes.forEach((b, i) => {
      const hidden = mask && !shown.has(i);
      rect(svg, b.x, b.y, b.w, b.h, { fill: hidden ? "#e9e3d7" : b.bg, stroke: b.st, "stroke-width": 1.8 });
      txt(svg, b.x + b.w / 2, b.y + b.h / 2, hidden ? "?" : b.lbl, { fill: hidden ? "#6c665a" : (b.st === C.amber ? "#9a5d00" : b.st), "font-weight": 700, "font-size": hidden ? 14 : b.sz });
    });

    txt(svg, ox + w1 / 2, oy - 14, `x = ${x}`, { fill: C.blue, "font-weight": 700, "font-size": 12.2 });
    txt(svg, ox + w1 + w2 / 2, oy - 14, "+5", { fill: "#9a5d00", "font-weight": 700, "font-size": 12.2 });
    txt(svg, ox - 18, oy + h1 / 2, `x`, { fill: C.blue, "font-weight": 700, "font-size": 13 });
    txt(svg, ox - 18, oy + h1 + h2 / 2, "+1", { fill: C.pink, "font-weight": 700, "font-size": 11.4 });

    txt(svg, 211, 22, mask ? "Tap each '?' box to reveal!" : "2×2 Area Box:  (x + 1)(x + 5)", { fill: C.ink, "font-weight": 700, "font-size": 12.8 });
    txt(svg, 211, 280, mask && shown.size < 4 ? `Revealed ${shown.size}/4 cells` : `Sum = ${x * x} + ${5 * x} + ${x} + 5 = ${(x + 1) * (x + 5)}`, { fill: C.green, "font-weight": 700, "font-size": 13.5 });
    note.innerHTML = "";
    note.append(rich(`Width $${x+1}$ · Height $${x+5}$`));

  }

  draw();
  root.append(question("In Q29, resize $x$ to see all 4 tiles inside $(x + 1)(x + 5)$, or cover the labels to tap and reveal each cell in class!"), stage, note, bar, sld.el);
}

/* ======================================================================= Q31 — with Quiz Mask */
function q31(root) {
  let a = 10, mask = false, shown = new Set();
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const bar = tools([
    ["Cover labels (tap cells)", () => { mask = !mask; shown.clear(); draw(); }],
    ["Show labels", () => { mask = false; shown.clear(); draw(); }],
  ]);
  const sld = slider({ label: "Side a", min: 9, max: 14, step: 1, value: 10, fmt: (v) => `a = ${v}`, play: false }).on((v) => { a = v; draw(); });

  let boxes = [];
  svg.addEventListener("click", (e) => {
    if (!mask) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    boxes.forEach((b, i) => {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
        shown.add(i); draw();
      }
    });
  });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const sc = 176 / a;
    const ox = 211 - (a * sc) / 2, oy = 148 - (a * sc) / 2;
    const iw = (a - 7) * sc, ih = (a - 2) * sc;
    const w7 = 7 * sc, h2 = 2 * sc;

    boxes = [
      { x: ox, y: oy, w: iw, h: ih, lbl: `${a - 7}×${a - 2}`, col: C.blue },
      { x: ox + iw, y: oy, w: w7, h: ih, lbl: `−7a`, col: C.red },
      { x: ox, y: oy + ih, w: iw, h: h2, lbl: `−2a`, col: C.red },
      { x: ox + iw, y: oy + ih, w: w7, h: h2, lbl: `+14`, col: C.green },
    ];
    svg.style.cursor = mask ? "pointer" : "default";

    rect(svg, ox, oy, a * sc, a * sc, { fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.8 });
    rect(svg, ox + iw, oy, w7, a * sc, { fill: mask && !shown.has(1) ? "#e9e3d7" : C.redSoft, stroke: C.red, "stroke-width": 1.4, opacity: 0.85 });
    rect(svg, ox, oy + ih, a * sc, h2, { fill: mask && !shown.has(2) ? "#e9e3d7" : C.redSoft, stroke: C.red, "stroke-width": 1.4, opacity: 0.85 });
    rect(svg, ox + iw, oy + ih, w7, h2, { fill: mask && !shown.has(3) ? "#e9e3d7" : C.greenSoft, stroke: C.green, "stroke-width": 2.2 });

    boxes.forEach((b, i) => {
      const hidden = mask && !shown.has(i);
      txt(svg, b.x + b.w / 2, b.y + b.h / 2, hidden ? "?" : b.lbl, { fill: hidden ? "#6c665a" : b.col, "font-weight": 700, "font-size": i === 2 ? 10.6 : 12.2 });
    });

    txt(svg, ox + (a * sc) / 2, oy - 14, `a = ${a}`, { fill: C.ink, "font-weight": 700, "font-size": 12.6 });
    txt(svg, 211, 22, mask ? "Tap each '?' region to reveal!" : "Why (−2)(−7) = +14? Corner was subtracted TWICE!", { fill: C.ink, "font-weight": 700, "font-size": 11.8 });
    txt(svg, 211, 274, mask && shown.size < 4 ? `Revealed ${shown.size}/4 regions` : `${a * a} − ${7 * a} − ${2 * a} + 14 = ${(a - 2) * (a - 7)}`, { fill: C.green, "font-weight": 700, "font-size": 13.6 });

    note.innerHTML = "";
    note.append(rich(`The strips cross in a $2\\times7$ corner. Count it only once.`));

  }

  draw();
  root.append(question("In Q31, adjust $a$ to see why subtracting both strips removes the $2\\times 7$ corner twice — try Cover labels to tap each region!"), stage, note, bar, sld.el);
}

/* ======================================================================= Q37 */
function q37(root) {
  let order = 0, x = 1, y = 2;
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const modes = modeBar([
    { id: 0, label: "Multiply brackets first (×3 last)" },
    { id: 1, label: "Distribute 3 into (2x+y) first" },
  ], 0, (m) => { order = m; draw(); });
  const sX = slider({ label: "x", min: -1, max: 3, step: 1, value: 1, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });
  const sY = slider({ label: "y", min: 1, max: 4, step: 1, value: 2, fmt: (v) => `y = ${v}`, play: false }).on((v) => { y = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    txt(svg, 211, 22, order === 0 ? "Step 1: Expand (2x+y)(3y−4x), then ×3" : "Step 1: (6x+3y)(3y−4x) gives exact same grid!", {
      fill: C.ink, "font-weight": 700, "font-size": 12.1,
    });
    const rLabels = order === 0 ? ["2x", "+y"] : ["6x", "+3y"];
    const cLabels = ["3y", "−4x"];
    const cells = order === 0
      ? [["+6xy", "−8x²"], ["+3y²", "−4xy"]]
      : [["+18xy", "−24x²"], ["+9y²", "−12xy"]];
    const gx = 92, gy = 68, cw = 132, ch = 72;

    cLabels.forEach((lb, c) => txt(svg, gx + c * cw + cw / 2, gy - 16, lb, { fill: C.blue, "font-weight": 700, "font-size": 14 }));
    rLabels.forEach((lb, r) => txt(svg, gx - 28, gy + r * ch + ch / 2, lb, { fill: C.pink, "font-weight": 700, "font-size": 14 }));
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const isXY = (r === 0 && c === 0) || (r === 1 && c === 1);
        rect(svg, gx + c * cw, gy + r * ch, cw, ch, { rx: 4, fill: isXY ? C.amberSoft : r === 0 ? C.blueSoft : C.greenSoft, stroke: C.ink, "stroke-width": 1.6 });
        txt(svg, gx + c * cw + cw / 2, gy + r * ch + ch / 2, cells[r][c], { fill: C.ink, "font-weight": 700, "font-size": 15.5 });
      }
    }
    rect(svg, 45, 232, 332, 54, { rx: 10, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 });
    txt(svg, 211, 250, order === 0 ? "3 × (2xy + 3y² − 8x²)" : "(18xy − 12xy) + 9y² − 24x²", { fill: C.ink, "font-weight": 700, "font-size": 12.8 });
    txt(svg, 211, 272, "= 6xy + 9y² − 24x²", { fill: C.green, "font-weight": 700, "font-size": 15.5 });

    const orig = 3 * (2 * x + y) * (3 * y - 4 * x);
    const simp = 6 * x * y + 9 * y * y - 24 * x * x;
    note.innerHTML = "";
    note.append(rich(`Check $(x, y) = (${x}, ${y})$:  Original $= ${orig}$   |   Collected $= ${simp}$`));

  }

  draw();
  root.append(question("Switch the order of multiplication. Which products move and which like terms can you collect?"), stage, note, modes.el, sX.el, sY.el);
}

/* ======================================================================= Q39 — with Quiz Mask */
function q39(root) {
  let a = 2, band = 1, mask = false, shown = new Set();
  const svg = scene(W, HH);
  const stage = makeStage(svg);
  const note = H("div", { class: "jm10b-bar-math" });
  const bar = tools([
    ["a³", () => { band = 0; draw(); }],
    ["a²", () => { band = 1; draw(); }],
    ["a", () => { band = 2; draw(); }],
    ["const", () => { band = 3; draw(); }],
    ["Cover labels", () => { mask = !mask; shown.clear(); draw(); }],
  ]);
  const sld = slider({ label: "Verify with a", min: -2, max: 4, step: 1, value: 2, fmt: (v) => `a = ${v}`, play: false }).on((v) => { a = v; draw(); });

  const gx = 68, gy = 68, cw = 104, ch = 66;
  svg.addEventListener("click", (e) => {
    if (!mask) return;
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const c = Math.floor((p.x - gx) / cw);
    const r = Math.floor((p.y - gy) / ch);
    if (r >= 0 && r < 2 && c >= 0 && c < 3) { shown.add(`${r},${c}`); draw(); }
  });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    svg.style.cursor = mask ? "pointer" : "default";
    txt(svg, 211, 22, mask ? "Tap each '?' cell to reveal!" : "3×2 Matrix: Diagonal bands combine like terms!", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });

    const cols = ["a²", "−3a", "−1"];
    const rows = ["2a", "+1"];
    const grid = [
      [{ t: "2a³", b: 0 }, { t: "−6a²", b: 1 }, { t: "−2a", b: 2 }],
      [{ t: "+a²", b: 1 }, { t: "−3a", b: 2 }, { t: "−1", b: 3 }],
    ];
    const bCols = [C.blue, C.amber, C.pink, C.green];
    const bBgs = [C.blueSoft, C.amberSoft, C.pinkSoft, C.greenSoft];

    cols.forEach((lb, c) => txt(svg, gx + c * cw + cw / 2, gy - 16, lb, { fill: C.ink, "font-weight": 700, "font-size": 13.5 }));
    rows.forEach((lb, r) => txt(svg, gx - 26, gy + r * ch + ch / 2, lb, { fill: C.ink, "font-weight": 700, "font-size": 13.5 }));

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const cell = grid[r][c];
        const sel = cell.b === band;
        const hidden = mask && !shown.has(`${r},${c}`);
        rect(svg, gx + c * cw + 2, gy + r * ch + 2, cw - 4, ch - 4, {
          rx: 7, fill: hidden ? "#e9e3d7" : bBgs[cell.b], stroke: sel ? bCols[cell.b] : "#dfd7c8", "stroke-width": sel ? 2.6 : 1.3,
        });
        txt(svg, gx + c * cw + cw / 2, gy + r * ch + ch / 2, hidden ? "?" : cell.t, { fill: hidden ? "#6c665a" : (sel ? bCols[cell.b] : C.ink), "font-weight": 700, "font-size": 15 });
      }
    }

    const msgs = [
      "a³ band:  2a³",
      "a² band:  −6a² + a² = −5a²",
      "a band:  −2a − 3a = −5a",
      "Constant band:  −1",
    ];
    rect(svg, 45, 224, 332, 34, { rx: 8, fill: bBgs[band], stroke: bCols[band], "stroke-width": 1.6 });
    txt(svg, 211, 241, msgs[band], { fill: bCols[band], "font-weight": 700, "font-size": 13.2 });

    txt(svg, 211, 278, "Result = 2a³ − 5a² − 5a − 1", { fill: C.green, "font-weight": 700, "font-size": 15 });

    const lhs = (a * a - 3 * a - 1) * (2 * a + 1);
    const rhs = 2 * a ** 3 - 5 * a * a - 5 * a - 1;
    note.innerHTML = "";
    note.append(rich(`Check $a = ${a}$:  Original $= ${lhs}$   |   Collected $= ${rhs}$`));

  }

  draw();
  root.append(question("In Q39, tap each power band ($a^3, a^2, a$, const) or cover labels to tap and reveal each product cell!"), stage, note, bar, sld.el);
}

/* ================================================================ registry */
const WIDGETS = {
  q1, q3, q6, q9, q12, q13, q16, q17, q19, q23, q25, q27, q29, q31, q37, q39,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  return fn(root);
}
