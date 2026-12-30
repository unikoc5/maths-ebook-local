/**
 * Interactive graphics for S1 JM03 (A) — Percentages I.
 * Covers ALL 11 diamond-marked questions (9 green + 2 blue Challenge diamonds):
 * Q4, Q8, Q10, Q15, Q16, Q22, Q28, Q29, Q31, Q33 (Balls), Q34 (Lap Race).
 */

import { S, T, H, C, tex, fmt, scene, clear, slider, question } from "../../engine/widgets/kit.js";
import { seg, tabbed, tools, dragPoint, knob } from "../../engine/widgets/story.js";
import { canvasBg, modeBar, dragHint } from "../../engine/widgets/angles.js";
import { shell, banner } from "../../engine/widgets/studio.js";

const W = 428;
const HH = 316;

function rect(svg, x, y, w, h, attrs = {}) {
  return S("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), ...attrs }, svg);
}

function txt(svg, x, y, s, attrs = {}) {
  return T(svg, x, y, s, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, fill: C.line, ...attrs });
}

function brace(svg, x1, x2, y, label, { up = false, color = C.ink, size = 12.5 } = {}) {
  const d = up ? -7 : 7;
  const ym = y + d;
  S("path", {
    d: `M${x1},${y} L${x1},${ym} L${x2},${ym} L${x2},${y}`,
    fill: "none", stroke: color, "stroke-width": 1.6, "stroke-linejoin": "round",
  }, svg);
  txt(svg, (x1 + x2) / 2, ym + (up ? -11 : 12), label, { fill: color, "font-weight": 700, "font-size": size });
}

function fmtMoney(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

/* ======================================================================== Q4 */
function q4a(root) {
  let x = 4.0;
  let showUnit = false;
  const svg = scene(W, HH);
  const sld = slider({ label: "Trial x (100%)", min: 2.0, max: 8.0, step: 0.2, value: 4.0, fmt: (v) => fmt(v, 1), play: false })
    .on((v) => { x = v; draw(); });
  const bar = tools([
    ["Highlight 1% tile", () => { showUnit = !showUnit; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const val = Math.round(x * 88) / 100;
    const ok = Math.abs(val - 4.4) < 1e-6;
    const onePct = x / 100;

    // 10 x 10 percentage grid on left (x = 26..216, y = 44..234)
    const gx = 28, gy = 48, cell = 18.5;
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10);
      const c = i % 10;
      const shaded = i < 88;
      const isFirst = showUnit && i === 0;
      rect(svg, gx + c * cell, gy + r * cell, cell - 2, cell - 2, {
        rx: 2.5,
        fill: isFirst ? C.red : shaded ? (ok ? "#48b06e" : C.amber) : "#e9e3d7",
        stroke: isFirst ? C.red : shaded ? (ok ? C.green : "#c97d10") : "#d5cec0",
        "stroke-width": isFirst ? 1.5 : 0.7,
      });
    }
    txt(svg, gx + 5 * cell, 28, "100% grid = x (88 shaded tiles = 88%)", {
      "font-size": 12.5, "font-weight": 700, fill: C.ink,
    });
    txt(svg, gx + 5 * cell, gy + 10 * cell + 16, showUnit
      ? `1 tile (1%) = ${fmt(onePct, 3)}  ⇒  100 tiles = ${fmt(x, 1)}`
      : `88 tiles = ${fmt(val, 2)}   (target: 4.4)`, {
      "font-size": 12.5, "font-weight": 700, fill: ok ? C.green : C.red,
    });

    // Vertical comparison gauge beside grid (x = 250..396)
    const bx = 264, bw = 46, maxH = 180, baseY = 232;
    const targetH = (4.4 / 7.2) * maxH;
    const curH = Math.min(maxH, (val / 7.2) * maxH);
    rect(svg, bx, baseY - maxH, bw, maxH, { rx: 6, fill: "#efe9dd", stroke: "#d6cebe" });
    rect(svg, bx, baseY - curH, bw, curH, { rx: 6, fill: ok ? C.greenSoft : C.amberSoft, stroke: ok ? C.green : C.amber, "stroke-width": 2 });
    // Target 4.4 line
    const ty = baseY - targetH;
    seg(svg, [bx - 12, ty], [bx + bw + 56, ty], { stroke: C.red, "stroke-width": 1.8, "stroke-dasharray": "5 4" });
    txt(svg, bx + bw + 34, ty - 11, "Target 4.4", { fill: C.red, "font-weight": 700, "font-size": 12 });
    txt(svg, bx + bw / 2, baseY - curH - 12, fmt(val, 2), { fill: ok ? C.green : "#9a5d00", "font-weight": 700, "font-size": 13.5 });
    txt(svg, bx + bw / 2, baseY + 16, "88% of x", { fill: C.line, "font-weight": 600, "font-size": 12 });

  }

  draw();
  root.append(
    question("In Q4(a), $88\\%$ of $x$ is $4.4$. Tune $x$ so that the $88$ shaded tiles on the $10\\times 10$ grid match the $4.4$ target line."),
    svg, bar, sld.el,
  );
}

function q4b(root) {
  let converted = true;
  let vK = 20; // in thousands of cm² (30 => 30,000)
  const svg = scene(W, HH);
  const sld = slider({ label: "Trial V (cm²)", min: 10000, max: 50000, step: 2000, value: 20000, fmt: (v) => v.toLocaleString("en-US"), play: false })
    .on((v) => { vK = v / 1000; draw(); });
  const bar = tools([
    ["Toggle m² → cm² unit grid", () => { converted = !converted; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const V = vK * 1000;
    const part = Math.round(V * 0.15);
    const ok = part === 4500;

    // Top-left: 1 m x 1 m = 100 cm x 100 cm area-unit converter box!
    const sx = 32, sy = 38, sw = 104;
    rect(svg, sx, sy, sw, sw, { rx: 4, fill: converted ? C.blueSoft : "#f3eee4", stroke: C.ink, "stroke-width": 2 });
    if (converted) {
      for (let i = 1; i < 10; i++) {
        const p = (i / 10) * sw;
        seg(svg, [sx + p, sy], [sx + p, sy + sw], { stroke: "#8db3ea", "stroke-width": 0.8 });
        seg(svg, [sx, sy + p], [sx + sw, sy + p], { stroke: "#8db3ea", "stroke-width": 0.8 });
      }
    }
    txt(svg, sx + sw / 2, sy - 13, converted ? "100 cm (= 1 m)" : "1 m", { "font-size": 12, "font-weight": 700, fill: C.ink });
    txt(svg, sx + sw / 2, sy + sw / 2, converted ? "10,000 cm²" : "1 m²", {
      "font-size": 13.5, "font-weight": 700, fill: C.ink,
      "paint-order": "stroke", stroke: "#ffffff", "stroke-width": 4,
    });
    txt(svg, sx + sw / 2, sy + sw + 15, "1 m² = 100 × 100 cm²", { "font-size": 11.5, "font-weight": 600, fill: "#5b6474" });

    // Right of unit square: 0.45 m² conversion callout
    rect(svg, 158, 52, 246, 76, { rx: 10, fill: "#ffffff", stroke: "#d9d1c2", "stroke-width": 1.3 });
    txt(svg, 281, 74, "Watch the area unit trap!", { fill: C.red, "font-weight": 700, "font-size": 12.5 });
    txt(svg, 281, 96, "0.45 m² = 0.45 × 10,000 cm²", { fill: C.ink, "font-weight": 600, "font-size": 12.5 });
    txt(svg, 281, 115, "= 4,500 cm²", { fill: C.green, "font-weight": 700, "font-size": 14 });

    // Bottom proportional bar: 15% vs 100% of V cm²
    const bx = 28, by = 202, maxW = 368, bh = 36;
    const totalW = (V / 50000) * maxW;
    const partW = totalW * 0.15;
    rect(svg, bx, by, totalW, bh, { rx: 6, fill: "#ece6da", stroke: C.ink, "stroke-width": 1.6 });
    rect(svg, bx, by, partW, bh, { rx: 6, fill: ok ? C.greenSoft : C.amberSoft, stroke: ok ? C.green : C.amber, "stroke-width": 2 });
    if (partW >= 30) {
      txt(svg, bx + partW / 2, by + bh / 2, "15%", { fill: ok ? C.green : "#9a5d00", "font-weight": 700, "font-size": 12 });
    }
    if (totalW - partW >= 115) {
      txt(svg, bx + partW + (totalW - partW) / 2, by + bh / 2, `V = ${V.toLocaleString("en-US")} cm²`, {
        fill: C.ink, "font-weight": 700, "font-size": 12.2,
      });
    } else {
      txt(svg, bx + totalW + 64, by + bh / 2, `V = ${V.toLocaleString("en-US")}`, {
        fill: C.ink, "font-weight": 700, "font-size": 12.2,
      });
    }
    brace(svg, bx, bx + totalW, by + bh + 6, "", { color: ok ? C.green : C.ink, size: 12 });
    txt(svg, 212, by + bh + 28, `15% of V = ${part.toLocaleString("en-US")} cm²   (target: 4,500 cm²)`, {
      fill: ok ? C.green : C.red, "font-weight": 700, "font-size": 12.2,
    });

  }

  draw();
  root.append(
    question("In Q4(b), $15\\%$ of $V\\text{ cm}^2$ is $0.45\\text{ m}^2$. Inspect why $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, then tune $V$ to match $4\\,500\\text{ cm}^2$."),
    svg, bar, sld.el,
  );
}

function q4(root) {
  return tabbed(root, ["(a) 88% of x = 4.4", "(b) 15% of V cm² = 0.45 m²"], [q4a, q4b]);
}

/* ======================================================================== Q8 */
function q8(root) {
  const ROWS = ["Boys", "Girls", "Total"];
  const COLS = ["Chicken", "Sausages", "Fries", "Total"];
  const GRID = [
    [86, 42, 88, 216],
    [48, 24, 72, 144],
    [134, 66, 160, 360],
  ];
  const CFG = {
    a: {
      prompt: "Among students who chose Fries, what percentage are Boys?",
      baseCell: [2, 2], baseVal: 160, baseLabel: "Fries Total",
      partCell: [0, 2], partVal: 88, partLabel: "Boys (Fries)",

      ratio: 88 / 160,
    },
    b: {
      prompt: "Among all Girls, what percentage chose Chicken?",
      baseCell: [1, 3], baseVal: 144, baseLabel: "Girls Total",
      partCell: [1, 0], partVal: 48, partLabel: "Girls (Chicken)",

      ratio: 48 / 144,
    },
    c: {
      prompt: "Among ALL students, what percentage chose Sausages?",
      baseCell: [2, 3], baseVal: 360, baseLabel: "Grand Total",
      partCell: [2, 1], partVal: 66, partLabel: "Sausages Total",

      ratio: 66 / 360,
    },
  };

  let key='a', phase=0;
  const part=modeBar([{id:'a',label:'(a) Fries'},{id:'b',label:'(b) Girls'},{id:'c',label:'(c) All students'}],key,v=>{key=v;phase=0;draw()});
  const svg=scene(560,313),cue=H('p',{style:'font-weight:600;font-size:17px;margin:8px 0'});
  const bar=tools([['Outline the whole',()=>{phase=1;draw()}],['Shade the part',()=>{phase=2;draw()}],['Clear',()=>{phase=0;draw()}]]);
  function draw(){
   clear(svg);
   const cfg=CFG[key],blue='#214bbc',orange='#b94308';
   cue.textContent=cfg.prompt;
   const label=(x,y,value,fill='#142e50',size=17)=>T(svg,x,y,value,{'text-anchor':'middle','font-weight':650,'font-size':size,fill});
   COLS.forEach((v,j)=>label(166+107*j,28,v));
   ROWS.forEach((v,j)=>label(56,74+50*j,v));
   GRID.forEach((row,j)=>row.forEach((value,k)=>{
    const group=key==='a'?k===2:key==='b'?j===1:true;
    const base=cfg.baseCell.join()===[j,k].join(),part=cfg.partCell.join()===[j,k].join();
    const x=166+107*k,y=68+50*j;
    const g=S("g",{style:"cursor:pointer"},svg);
    S("rect",{x:x-51,y:y-22,width:102,height:44,rx:5,fill:part&&phase===2?orange:base&&phase?blue:group&&phase?'#dce7ff':'#f0f4fa'},g);
    T(g,x,y+6,''+value,{'text-anchor':'middle','font-size':18,'font-weight':650,fill:phase&&(base||part&&phase===2)?'white':'#183457'});
    g.onclick=()=>{phase=part?2:1;draw()};
   }));
   if(!phase){label(280,251,'First, find the group that represents 100%.',blue);return}
   label(280,228,cfg.baseLabel+'  ·  '+cfg.baseVal+' students',blue);
   S("rect",{x:30,y:242,width:500,height:27,fill:'#dbe6ff',rx:6,stroke:blue,'stroke-width':1.7},svg);
   if(phase===2){
    const width=500*cfg.ratio;
    const fill=S("rect",{x:30,y:242,width,height:27,rx:5,fill:orange},svg);
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)fill.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:420,easing:'ease-out'});
    label(280,296,cfg.partLabel+'  ·  '+cfg.partVal+' of '+cfg.baseVal,orange);
   }
  }
  root.append(part.el,cue,svg,bar);draw();
}

/* ======================================================================== Q10 */
function q10(root) {
  let total = 600;
  let showOne = false;
  const svg = scene(W, HH);
  const sld = slider({ label: "Trial original apples (n)", min: 450, max: 900, step: 10, value: 600, fmt: (v) => String(v), play: false })
    .on((v) => { total = v; draw(); });
  const bar = tools([
    ["Inspect one percent", () => { showOne = !showOne; draw(); }],
  ]);

  let knobPos = [310, 134];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const rotten = Math.round(total * 0.13);
    const fresh = total - rotten;
    const ok = fresh === 609;

    const x0 = 28, y0 = 104, maxW = 368, h = 58;
    const curW = (total / 900) * maxW;
    const rotW = curW * 0.13;
    const freshW = curW - rotW;
    knobPos = [x0 + curW, y0 + h / 2];

    // Target marker for 609 fresh apples (measured right from x0 + rotW? Better: fixed scale on fresh!)
    // Actually: draw fresh on LEFT (0..87%) and rotten on RIGHT (87%..100%) so fresh aligns directly with a fixed 609 target line!
    const targetX = x0 + (609 / 900) * maxW;
    rect(svg, x0, y0, freshW, h, { rx: 6, fill: ok ? C.greenSoft : C.blueSoft, stroke: ok ? C.green : C.blue, "stroke-width": 2 });
    rect(svg, x0 + freshW, y0, rotW, h, { rx: 4, fill: C.redSoft, stroke: C.red, "stroke-width": 1.8 });

    // Target vertical line at 609 fresh
    seg(svg, [targetX, y0 - 24], [targetX, y0 + h + 24], { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "5 4" });
    txt(svg, targetX, y0 - 34, "Target: 609 fresh", { fill: C.red, "font-weight": 700, "font-size": 12.5 });

    txt(svg, x0 + freshW / 2, y0 + 21, `Fresh = 87%`, { fill: ok ? C.green : C.ink, "font-weight": 700, "font-size": 13.5 });
    txt(svg, x0 + freshW / 2, y0 + 41, `${fresh} apples`, { fill: ok ? C.green : C.ink, "font-weight": 700, "font-size": 12.5 });
    if (rotW > 28) {
      txt(svg, x0 + freshW + rotW / 2, y0 + 22, "13%", { fill: C.red, "font-weight": 700, "font-size": 11.5 });
      txt(svg, x0 + freshW + rotW / 2, y0 + 40, String(rotten), { fill: C.red, "font-weight": 700, "font-size": 11.5 });
    }

    brace(svg, x0, x0 + curW, y0 + h + 10, `Original total n = ${total} (100%)`, { color: C.ink, size: 12.5 });

    if (showOne) {
      rect(svg, 28, 224, 368, 46, { rx: 8, fill: "#fff8e8", stroke: "#efc884", "stroke-width": 1.3 });
      txt(svg, 212, 240, "Unit-percentage shortcut:", { fill: "#9a5d00", "font-weight": 700, "font-size": 12 });
      txt(svg, 212, 257, "87% = 609  ⇒  1% = 609 ÷ 87 = 7  ⇒  100% = 700", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    }

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag orange handle to scale original crate n", 14, 24);

  }

  dragPoint(svg, () => knobPos, (p) => {
    const raw = ((p[0] - 28) / 368) * 900;
    const v = Math.max(450, Math.min(900, Math.round(raw / 10) * 10));
    total = v;
    sld.set(v);
  });

  draw();
  root.append(
    question("Rotten apples make up $13\\%$ of the crate. Match the fresh part to 609 apples and find the whole."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q15 */
function q15(root) {
  let pct = 10;
  let showTrap = false;
  const svg = scene(W, HH);
  const sld = slider({ label: "Percentage p%", min: 5, max: 30, step: 5, value: 10, fmt: (v) => `${v}%`, play: false })
    .on((v) => { pct = v; draw(); });
  const bar = tools([
    ["Toggle '+p% & −p% cancel?' trap", () => { showTrap = !showTrap; draw(); }],
    ["Reset 10%", () => { pct = 10; sld.set(10); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const ben = 55;
    const cathy = ben / (1 + pct / 100);
    const amanda = ben * (1 - pct / 100);

    // 3-person vertical bar podium (x = 38..396, baseline y = 248)
    const baseY = 248, maxH = 166, scale = maxH / 62;
    const cols = [
      { name: "Amanda", sub: `Ben − ${pct}%`, val: amanda, x: 56, fill: C.pinkSoft, stroke: C.pink, fg: C.pink },
      { name: "Ben", sub: "Given: 55 kg", val: ben, x: 178, fill: C.blueSoft, stroke: C.blue, fg: C.ink },
      { name: "Cathy", sub: `Ben ÷ (1+${pct}%)`, val: cathy, x: 300, fill: C.greenSoft, stroke: C.green, fg: C.green },
    ];
    const bw = 74;
    seg(svg, [28, baseY], [402, baseY], { stroke: "#b7afa0", "stroke-width": 1.6 });

    for (const c of cols) {
      const h = c.val * scale;
      rect(svg, c.x, baseY - h, bw, h, { rx: 7, fill: c.fill, stroke: c.stroke, "stroke-width": 2.2 });
      txt(svg, c.x + bw / 2, baseY - h - 14, `${fmt(c.val, 1)} kg`, { fill: c.fg, "font-weight": 700, "font-size": 13.5 });
      txt(svg, c.x + bw / 2, baseY + 16, c.name, { fill: C.line, "font-weight": 700, "font-size": 13 });
      txt(svg, c.x + bw / 2, baseY + 32, c.sub, { fill: "#5b6474", "font-size": 11 });
    }

    // Horizontal dotted line from Cathy's top across to Amanda to expose the gap!
    const yCathy = baseY - cathy * scale;
    seg(svg, [52, yCathy], [376, yCathy], { stroke: C.green, "stroke-width": 1.5, "stroke-dasharray": "5 4" });

    // Top directional arrows: Cathy -> +pct% -> Ben -> -pct% -> Amanda
    txt(svg, 276, 30, `← +${pct}% of Cathy`, { fill: C.green, "font-weight": 700, "font-size": 12 });
    txt(svg, 152, 30, `← −${pct}% of Ben`, { fill: C.pink, "font-weight": 700, "font-size": 12 });

    if (showTrap) {
      rect(svg, 26, 290, 384, 22, { rx: 6, fill: C.redSoft, stroke: C.red, "stroke-width": 1.1 });
      txt(svg, 218, 301, `Gap: Cathy (${fmt(cathy, 1)}) − Amanda (${fmt(amanda, 1)}) = ${fmt(cathy - amanda, 1)} kg ≠ 0!`, {
        fill: C.red, "font-weight": 700, "font-size": 11.8,
      });
    }

  }

  draw();
  root.append(
    question("Amanda is $10\\%$ lighter than Ben. Ben weighs 55 kg and is $10\\%$ heavier than Cathy. Change the percentage and compare the starting masses."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q16 */
function q16(root) {
  let redChinaPct = 87;
  const svg = scene(W, HH);
  const sld = slider({ label: "Red apples from China", min: 55, max: 100, step: 1, value: 87, fmt: (v) => `${v}%`, play: false })
    .on((v) => { redChinaPct = v; draw(); });
  const bar = tools([
    ["Textbook (87%)", () => { redChinaPct = 87; sld.set(87); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const red = 800;
    const green = 680; // 800 * 0.85
    const total = 1480;
    const chinaTotal = 1036; // 70% of 1480
    const redChina = Math.round((red * redChinaPct) / 100);
    const greenChina = chinaTotal - redChina;
    const greenChinaPct = (greenChina / green) * 100;

    // Proportional 2-column stacked matrix (Red width = 800/1480, Green width = 680/1480)
    const mx = 34, my = 52, mw = 356, mh = 186;
    const wRed = (red / total) * mw;
    const wGreen = mw - wRed;
    const hRedCh = (redChina / red) * mh;
    const hGreenCh = Math.max(0, Math.min(mh, (greenChina / green) * mh));

    // Red column: bottom = China, top = Other
    rect(svg, mx, my, wRed - 4, mh, { rx: 6, fill: "#f7ecea", stroke: C.red, "stroke-width": 1.6 });
    rect(svg, mx, my + mh - hRedCh, wRed - 4, hRedCh, { rx: 5, fill: C.redSoft, stroke: C.red, "stroke-width": 2 });
    txt(svg, mx + (wRed - 4) / 2, my - 16, "Red: 800 (100%)", { fill: C.red, "font-weight": 700, "font-size": 12.5 });
    txt(svg, mx + (wRed - 4) / 2, my + mh - hRedCh / 2 - 8, `China: ${redChina}`, { fill: "#a11c12", "font-weight": 700, "font-size": 13 });
    txt(svg, mx + (wRed - 4) / 2, my + mh - hRedCh / 2 + 10, `(${redChinaPct}%)`, { fill: "#a11c12", "font-weight": 700, "font-size": 12 });

    // Green column: bottom = China, top = Other
    const gx = mx + wRed + 4;
    rect(svg, gx, my, wGreen - 4, mh, { rx: 6, fill: "#edf6ef", stroke: C.green, "stroke-width": 1.6 });
    rect(svg, gx, my + mh - hGreenCh, wGreen - 4, hGreenCh, { rx: 5, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 });
    txt(svg, gx + (wGreen - 4) / 2, my - 16, "Green: 680 (−15%)", { fill: C.green, "font-weight": 700, "font-size": 12.5 });
    txt(svg, gx + (wGreen - 4) / 2, my + mh - hGreenCh / 2 - 8, `China: ${greenChina}`, { fill: "#126836", "font-weight": 700, "font-size": 13 });
    txt(svg, gx + (wGreen - 4) / 2, my + mh - hGreenCh / 2 + 10, `(${fmt(greenChinaPct, 1)}%)`, { fill: "#126836", "font-weight": 700, "font-size": 12 });

    // Overall 70% horizontal reference line across both columns!
    const y70 = my + mh * 0.30;
    seg(svg, [mx - 10, y70], [mx + mw + 10, y70], { stroke: C.ink, "stroke-width": 1.8, "stroke-dasharray": "6 4" });
    txt(svg, mx + mw / 2, y70 - 11, "Overall China share = 1036 / 1480 = 70%", {
      fill: C.ink, "font-weight": 700, "font-size": 11.5,
      "paint-order": "stroke", stroke: C.paper, "stroke-width": 4,
    });

    brace(svg, mx, mx + mw, my + mh + 8, `Total China = ${redChina} + ${greenChina} = 1,036 (fixed!)`, { color: C.ink, size: 12 });

    const exact = redChinaPct === 87;
  }

  draw();
  root.append(
    question("Of the 800 red and 680 green apples, 1036 are imported from China. Change the imported red share and track what happens to the green share."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q22 */
function q22(root) {
  let rate = 20;
  let showTrap = false;
  const svg = scene(W, HH);
  const sld = slider({ label: "Annual drop rate", min: 10, max: 40, step: 5, value: 20, fmt: (v) => `−${v}%`, play: false })
    .on((v) => { rate = v; draw(); });
  const bar = tools([
    ["Expose Trap: +20% backward?", () => { showTrap = !showTrap; draw(); }],
    ["Reset 20%", () => { rate = 20; sld.set(20); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const now = 250000;
    const f = 1 - rate / 100;
    const nextYr = now * f;
    const lastYr = now / f;
    const trapLast = now * (1 + rate / 100);
    const trapCheck = trapLast * f;

    // 3-Year Timeline Bars (Last Year -> This Year -> Next Year)
    const baseY = 236, maxH = 152, maxVal = Math.max(430000, lastYr * 1.06);
    const scale = maxH / maxVal;
    const bw = 86;
    const cols = [
      { label: "Last Year", val: lastYr, x: 36, fill: C.greenSoft, stroke: C.green, fg: C.green },
      { label: "This Year", val: now, x: 164, fill: C.blueSoft, stroke: C.blue, fg: C.ink },
      { label: "Next Year", val: nextYr, x: 292, fill: C.amberSoft, stroke: C.amber, fg: "#9a5d00" },
    ];
    seg(svg, [24, baseY], [398, baseY], { stroke: "#b7afa0", "stroke-width": 1.6 });

    for (const c of cols) {
      const h = c.val * scale;
      rect(svg, c.x, baseY - h, bw, h, { rx: 8, fill: c.fill, stroke: c.stroke, "stroke-width": 2.2 });
      txt(svg, c.x + bw / 2, baseY - h - 14, fmtMoney(c.val), { fill: c.fg, "font-weight": 700, "font-size": 12.8 });
      txt(svg, c.x + bw / 2, baseY + 16, c.label, { fill: C.line, "font-weight": 700, "font-size": 12.5 });
    }

    // Arrows along top showing ÷(1-r) vs ×(1-r)
    txt(svg, 143, 30, `← ÷ ${fmt(f, 2)} (reverse!)`, { fill: C.green, "font-weight": 700, "font-size": 12 });
    txt(svg, 286, 30, `× ${fmt(f, 2)} (−${rate}%) →`, { fill: "#9a5d00", "font-weight": 700, "font-size": 12 });

    // Trap overlay bar on Last Year if enabled!
    if (showTrap) {
      const th = trapLast * scale;
      rect(svg, 36, baseY - th, bw, th, {
        rx: 6, fill: "none", stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "5 4",
      });
      rect(svg, 22, 266, 386, 40, { rx: 8, fill: C.redSoft, stroke: C.red, "stroke-width": 1.2 });
      txt(svg, 215, 279, `TRAP: $250,000 × (1+${rate}%) = ${fmtMoney(trapLast)}`, { fill: C.red, "font-weight": 700, "font-size": 11.8 });
      txt(svg, 215, 295, `Drop that by ${rate}% → ${fmtMoney(trapCheck)} ≠ $250,000!`, { fill: C.red, "font-weight": 700, "font-size": 11.8 });
    } else {
      txt(svg, 212, 282, `Check: ${fmtMoney(lastYr)} × ${fmt(f, 2)} = $250,000  ✓`, { fill: C.green, "font-weight": 700, "font-size": 12.5 });
    }

  }

  draw();
  root.append(
    question("The car loses $20\\%$ of its value each year. Compare a year forward with a year back. Which operation restores the original price?"),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q28 */
function q28(root) {
  let base = "harry"; // "harry" for (a), "amy" for (b)
  let diff = 490;
  const svg = scene(W, HH);
  const modes = modeBar([
    { id: "harry", label: "(a) Base = Harry ($1470)" },
    { id: "amy", label: "(b) Base = Amy ($980)" },
  ], base, (m) => { base = m; draw(); });

  const sld = slider({ label: "Difference ($)", min: 140, max: 700, step: 70, value: 490, fmt: (v) => `$${v}`, play: false })
    .on((v) => { diff = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const amy = 980;
    const harry = amy + diff;
    const pctLess = (diff / harry) * 100;
    const pctMore = (diff / amy) * 100;
    const isA = base === "harry";

    // Dual horizontal bars (x = 74..394)
    const bx = 78, maxW = 314, maxV = 1750;
    const wAmy = (amy / maxV) * maxW;
    const wHarry = (harry / maxV) * maxW;

    // 100% reference ruler sliding between Harry and Amy!
    const refW = isA ? wHarry : wAmy;
    const refY = isA ? 148 : 66;
    rect(svg, bx - 4, refY - 6, refW + 8, 54, {
      rx: 10, fill: "none", stroke: C.green, "stroke-width": 2.4, "stroke-dasharray": "6 4",
    });

    // Amy bar (y = 68)
    txt(svg, 42, 88, "Amy", { "font-weight": 700, "font-size": 13.5, fill: C.ink });
    rect(svg, bx, 68, wAmy, 40, { rx: 7, fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 });
    txt(svg, bx + wAmy / 2, 88, `$${amy}`, { "font-weight": 700, "font-size": 13.5, fill: C.ink });
    // Difference dashed extension beside Amy
    rect(svg, bx + wAmy, 68, wHarry - wAmy, 40, { rx: 5, fill: C.amberSoft, stroke: C.amber, "stroke-width": 1.8, "stroke-dasharray": "5 3" });
    txt(svg, bx + wAmy + (wHarry - wAmy) / 2, 88, `+$${diff}`, { "font-weight": 700, "font-size": 12.5, fill: "#9a5d00" });

    // Harry bar (y = 150)
    txt(svg, 42, 170, "Harry", { "font-weight": 700, "font-size": 13.5, fill: C.ink });
    rect(svg, bx, 150, wHarry, 40, { rx: 7, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 });
    txt(svg, bx + wHarry / 2, 170, `$${harry}`, { "font-weight": 700, "font-size": 13.5, fill: C.green });

    // Same difference callout
    brace(svg, bx + wAmy, bx + wHarry, 58, `Same $${diff} gap!`, { up: true, color: "#9a5d00", size: 12.5 });
    brace(svg, bx, bx + refW, 206, isA ? `100% Base = Harry ($${harry})` : `100% Base = Amy ($${amy})`, {
      color: C.green, size: 12.5,
    });

    // Bottom contrast box
    rect(svg, 26, 250, 378, 48, { rx: 8, fill: "#ffffff", stroke: "#dfd7c8" });
    txt(svg, 215, 266, "Same $ difference, DIFFERENT percentage!", { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, 215, 284, `Less than Harry: ${diff === 490 ? "33⅓%" : fmt(pctLess, 1) + "%"}   vs   More than Amy: ${fmt(pctMore, 1)}%`, {
      fill: C.red, "font-weight": 700, "font-size": 12.2,
    });

    const exact = diff === 490;
    const ansA = exact ? "33⅓%" : `${fmt(pctLess, 1)}%`;
    const ansB = `${fmt(pctMore, 1)}%`;
  }

  draw();
  root.append(
    question("Amy has 980 dollars and Harry has 490 dollars more. Switch the base between Harry and Amy. Does the percentage gap stay the same?"),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q29 */
function q29(root) {
  let dL = -25; // length % change
  let dW = 10;  // width % change
  const svg = scene(W, HH);
  const sldL = slider({ label: "Length change", min: -40, max: 30, step: 5, value: -25, fmt: (v) => `${v > 0 ? "+" : ""}${v}%`, play: false })
    .on((v) => { dL = v; draw(); });
  const sldW = slider({ label: "Width change", min: -30, max: 40, step: 5, value: 10, fmt: (v) => `${v > 0 ? "+" : ""}${v}%`, play: false })
    .on((v) => { dW = v; draw(); });
  const bar = tools([
    ["Textbook (−25%, +10%)", () => { dL = -25; dW = 10; sldL.set(-25); sldW.set(10); }],
    ["Test equal (−20%, +20%)", () => { dL = -20; dW = 20; sldL.set(-20); sldW.set(20); }],
  ]);

  let knobPos = [250, 90];
  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const L0 = 4, W0 = 2;
    const L1 = L0 * (1 + dL / 100);
    const W1 = W0 * (1 + dW / 100);
    const P0 = 2 * (L0 + W0);
    const P1 = 2 * (L1 + W1);
    const pChg = ((P1 - P0) / P0) * 100;
    const A0 = L0 * W0;
    const A1 = L1 * W1;
    const aChg = ((A1 - A0) / A0) * 100;

    // Blueprint coordinate frame (origin at bottom-left x0=64, y0=248; 1 cm = 62 px)
    const x0 = 64, y0 = 248, k = 62;
    const ow = L0 * k, oh = W0 * k;
    const nw = L1 * k, nh = W1 * k;
    knobPos = [x0 + nw, y0 - nh];

    // Original rectangle (soft blue dashed)
    rect(svg, x0, y0 - oh, ow, oh, {
      fill: C.blueSoft, "fill-opacity": 0.45, stroke: C.ink, "stroke-width": 2, "stroke-dasharray": "6 4",
    });

    // Lost horizontal strip (red) if L1 < L0
    if (nw < ow) {
      rect(svg, x0 + nw, y0 - oh, ow - nw, oh, { fill: C.redSoft, "fill-opacity": 0.72, stroke: C.red, "stroke-width": 1.2 });
    }
    // Gained vertical strip (green) if W1 > W0
    if (nh > oh) {
      rect(svg, x0, y0 - nh, Math.min(nw, ow), nh - oh, { fill: C.greenSoft, "fill-opacity": 0.8, stroke: C.green, "stroke-width": 1.4 });
    }
    // New rectangle bold outline
    rect(svg, x0, y0 - nh, nw, nh, { fill: C.amberSoft, "fill-opacity": 0.25, stroke: C.amber, "stroke-width": 2.6 });

    // Labels cleanly outside edges
    txt(svg, x0 + ow / 2, y0 + 18, `Original L = 4 cm  →  New L = ${fmt(L1, 2)} cm`, {
      fill: C.ink, "font-weight": 700, "font-size": 12.2,
    });
    txt(svg, x0 - 28, y0 - oh / 2, "2 cm", { fill: C.ink, "font-weight": 700, "font-size": 12 });
    txt(svg, x0 + nw / 2, y0 - nh - 14, `New: ${fmt(L1, 2)} × ${fmt(W1, 2)} = ${fmt(A1, 2)} cm²`, {
      fill: "#9a5d00", "font-weight": 700, "font-size": 12.5,
      "paint-order": "stroke", stroke: C.paper, "stroke-width": 4,
    });
    txt(svg, x0 + Math.min(nw, ow) / 2, y0 - Math.min(nh, oh) / 2, `Orig Area = 8 cm²`, {
      fill: C.ink, "font-weight": 700, "font-size": 12.2,
    });

    knob(svg, knobPos, C.amber);
    dragHint(svg, "Drag orange corner to reshape the rectangle!", 14, 22);

    const exact = dL === -25 && dW === 10;
    const pTxt = exact ? "−13⅓%" : `${pChg > 0 ? "+" : ""}${fmt(pChg, 1)}%`;
    const aTxt = `${aChg > 0 ? "+" : ""}${fmt(aChg, 1)}%`;
  }

  dragPoint(svg, () => knobPos, (p) => {
    const L1 = (p[0] - 64) / 62;
    const W1 = (248 - p[1]) / 62;
    const nL = Math.max(-40, Math.min(30, Math.round((((L1 / 4) - 1) * 100) / 5) * 5));
    const nW = Math.max(-30, Math.min(40, Math.round((((W1 / 2) - 1) * 100) / 5) * 5));
    dL = nL;
    dW = nW;
    sldL.set(dL);
    sldW.set(dW);
  });

  draw();
  root.append(
    question("In Q29, a rectangle's length decreases by $25\\%$ to $3\\text{ cm}$ and width increases by $10\\%$ to $2.2\\text{ cm}$. Drag the orange corner to compare perimeter and area changes!"),
    svg, bar, sldL.el, sldW.el,
  );
}

/* ======================================================================== Q31 */
function q31(root) {
  let n = 180; // VIP members last year
  const svg = scene(W, HH);
  const sld = slider({ label: "Trial VIP last year (n)", min: 120, max: 340, step: 10, value: 180, fmt: (v) => String(v), play: false })
    .on((v) => { n = v; draw(); });
  const bar = tools([
    ["Restart comparison", () => { n = 180; sld.set(n); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const ord0 = 4 * n, vip0 = n, tot0 = 5 * n;
    const ord1 = Math.round(3.2 * n), vip1 = Math.round(1.2 * n), tot1 = ord1 + vip1;
    const diff = ord1 - vip1; // 2n
    const ok = diff === 480;

    // Unit-block diagram! 1 unit (n) = 78 px
    const bx = 76, u = 76, bh = 36;
    // Last year: Ordinary 4n, VIP 1n
    txt(svg, 212, 24, "Last Year: Ordinary = 4n,  VIP = 1n  (Total = 5n)", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    txt(svg, 42, 64, "Ord.", { "font-weight": 700, "font-size": 12.5, fill: C.ink });
    for (let i = 0; i < 4; i++) {
      rect(svg, bx + i * u, 46, u - 3, bh, { rx: 5, fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.6 });
      txt(svg, bx + i * u + (u - 3) / 2, 64, `${n}`, { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    }
    txt(svg, 42, 108, "VIP", { "font-weight": 700, "font-size": 12.5, fill: C.green });
    rect(svg, bx, 90, u - 3, bh, { rx: 5, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 });
    txt(svg, bx + (u - 3) / 2, 108, `${n}`, { fill: C.green, "font-weight": 700, "font-size": 12.5 });

    // Divider
    seg(svg, [24, 142], [404, 142], { stroke: "#dfd7c8", "stroke-width": 1.2 });

    // This year: Ordinary 3.2n (-20%), VIP 1.2n (+20%)
    txt(svg, 212, 160, "This Year: Ord. drops 20% (3.2n),  VIP rises 20% (1.2n)", { fill: "#9a5d00", "font-weight": 700, "font-size": 12.2 });
    txt(svg, 42, 198, "Ord.", { "font-weight": 700, "font-size": 12.5, fill: C.ink });
    rect(svg, bx, 180, 3.2 * u, bh, { rx: 6, fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 });
    // Ghost cut 0.8n
    rect(svg, bx + 3.2 * u, 180, 0.8 * u, bh, { rx: 4, fill: C.redSoft, "fill-opacity": 0.5, stroke: C.red, "stroke-width": 1.4, "stroke-dasharray": "4 3" });
    txt(svg, bx + 1.6 * u, 198, `3.2n = ${ord1}`, { fill: C.ink, "font-weight": 700, "font-size": 13 });
    txt(svg, bx + 3.6 * u, 198, "−20%", { fill: C.red, "font-weight": 700, "font-size": 11.5 });

    txt(svg, 42, 242, "VIP", { "font-weight": 700, "font-size": 12.5, fill: C.green });
    rect(svg, bx, 224, 1.2 * u, bh, { rx: 6, fill: C.greenSoft, stroke: C.green, "stroke-width": 2 });
    txt(svg, bx + 0.6 * u, 242, `1.2n = ${vip1}`, { fill: C.green, "font-weight": 700, "font-size": 12 });

    // Difference bracket between 1.2n and 3.2n => 2.0n = diff!
    brace(svg, bx + 1.2 * u, bx + 3.2 * u, 266, `Difference = 2n = ${diff}  (target 480)`, {
      color: ok ? C.green : C.red, size: 12.5,
    });

  }

  draw();
  root.append(
    question("Change the group size until the difference this year is 480. Compare the combined totals for the two years."),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q33 (BLUE DIAMOND) */
function q33(root) {
  let red = 60; // original red balls
  let showMC = false;
  const svg = scene(W, HH);
  const sld = slider({ label: "Original red balls (a)", min: 10, max: 90, step: 5, value: 60, fmt: (v) => String(v), play: false })
    .on((v) => { red = v; draw(); });
  const bar = tools([
    ["Compare the replaced groups", () => { showMC = !showMC; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const total = 180;
    const white = total - red;
    const replaced = white * 0.10; // 10% of white turned into red!
    const incPct = (replaced / red) * 100;
    const ok = Math.abs(incPct - 50) < 1e-6;

    // 18 x 10 grid of 180 balls (x = 30..390, y = 46..246)
    const gx = 34, gy = 48, dx = 19.5, dy = 19.5;
    const repCount = Math.round(replaced);
    txt(svg, 212, 24, `Bag of 180 balls: ${red} Red + ${repCount} Replaced (10% of ${white} White)`, {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });
    rect(svg, gx - 12, gy - 12, 18 * dx + 4, 10 * dy + 4, { rx: 12, fill: "#ffffff", stroke: "#d4cbb9", "stroke-width": 1.6 });

    for (let i = 0; i < 180; i++) {
      const r = Math.floor(i / 18);
      const c = i % 18;
      const cx = gx + c * dx;
      const cy = gy + r * dy;
      const isOrigRed = i < red;
      const isReplaced = i >= red && i < red + repCount;
      S("circle", {
        cx, cy, r: 6.4,
        fill: isOrigRed ? C.red : isReplaced ? "#ff8b8b" : "#f4f1ea",
        stroke: isOrigRed ? "#9e1c14" : isReplaced ? C.green : "#b8b0a0",
        "stroke-width": isReplaced ? 2.1 : 1.1,
      }, svg);
    }

    // Legend + live comparison bar at bottom
    if (showMC) {
      rect(svg, 22, 250, 386, 52, { rx: 8, fill: "#edf7f0", stroke: C.green, "stroke-width": 1.5 });
      txt(svg, 215, 267, "MC Shortcut:  10% of White = 50% of Red", { fill: C.green, "font-weight": 700, "font-size": 12.5 });
      txt(svg, 215, 287, "×10 both sides ⇒ White = 5 × Red ⇒ 6 × Red = 180 ⇒ Red = 30!", { fill: C.ink, "font-weight": 700, "font-size": 11.8 });
    } else {
      txt(svg, 212, 264, `Added red = ${fmt(replaced, 1)}   ⇒   Red % increase = ${fmt(incPct, 1)}%  (target +50%)`, {
        fill: ok ? C.green : C.red, "font-weight": 700, "font-size": 12.5,
      });
      // Mini legend dots
      S("circle", { cx: 64, cy: 290, r: 5.5, fill: C.red, stroke: "#9e1c14" }, svg);
      txt(svg, 114, 290, "Original Red", { "font-size": 11.5, fill: C.line });
      S("circle", { cx: 184, cy: 290, r: 5.5, fill: "#ff8b8b", stroke: C.green, "stroke-width": 1.8 }, svg);
      txt(svg, 240, 290, "White → Red", { "font-size": 11.5, fill: C.green, "font-weight": 700 });
      S("circle", { cx: 314, cy: 290, r: 5.5, fill: "#f4f1ea", stroke: "#b8b0a0" }, svg);
      txt(svg, 354, 290, "White left", { "font-size": 11.5, fill: C.line });
    }

  }

  draw();
  root.append(
    question("In Q33 (Challenge), $10\\%$ of the white balls in a bag of $180$ are replaced by red balls, increasing red balls by $50\\%$. Slide $a$ to see which split makes the added balls equal $+50\\%$ of Red!"),
    svg, bar, sld.el,
  );
}

/* ======================================================================== Q34 (BLUE DIAMOND — LAP RACE!) */
function q34(root) {
  let lap = "fast"; // "warmup" or "fast"
  let t = 80;       // current race clock in seconds
  let showTrap = false;
  const svg = scene(W, HH);

  const modes = modeBar([
    { id: "fast", label: "Next Lap (+25% / +30% speed)" },
    { id: "warmup", label: "Warm-up Lap (100 s / 105.3 s)" },
  ], lap, (m) => { lap = m; draw(); });

  const sld = slider({ label: "Race clock t", min: 0, max: 106, step: 1, value: 80, fmt: (v) => `${v} s`, play: true })
    .on((v) => { t = v; draw(); });

  const bar = tools([
    ["Jump to finish (t = 80 s)", () => { lap = "fast"; modes.set("fast"); t = 80; sld.set(80); }],
    ["Expose Trap: ×0.75 vs ÷1.25", () => { showTrap = !showTrap; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const tMary = lap === "warmup" ? 100 : 80;
    const tZoe = lap === "warmup" ? 105.3 : 81;
    const pMary = Math.min(1, t / tMary);
    const pZoe = Math.min(1, t / tZoe);

    const x0 = 56, x1 = 376, len = x1 - x0;

    // Running track background
    rect(svg, x0 - 10, 56, len + 20, 148, { rx: 14, fill: "#f4efe4", stroke: "#d5cbb9", "stroke-width": 1.6 });
    // Lane divider
    seg(svg, [x0 - 8, 130], [x1 + 8, 130], { stroke: "#cfc5b2", "stroke-width": 1.4, "stroke-dasharray": "6 5" });
    // Start & Finish lines
    seg(svg, [x0, 58], [x0, 202], { stroke: C.ink, "stroke-width": 2 });
    seg(svg, [x1, 58], [x1, 202], { stroke: C.green, "stroke-width": 3, "stroke-dasharray": "6 4" });
    txt(svg, x0, 42, "START", { fill: C.ink, "font-weight": 700, "font-size": 11.5 });
    txt(svg, x1, 42, "FINISH (1 Lap)", { fill: C.green, "font-weight": 700, "font-size": 11.5 });

    // Mary lane (y = 92)
    const xm = x0 + pMary * len;
    rect(svg, x0, 82, pMary * len, 20, { rx: 5, fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.5 });
    S("circle", { cx: xm, cy: 92, r: 10, fill: C.blue, stroke: "#fff", "stroke-width": 2.2 }, svg);
    txt(svg, xm, 92, "M", { fill: "#fff", "font-weight": 700, "font-size": 11 });
    txt(svg, 28, 92, "Mary", { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, x0 + len / 2, 68, `Mary: ${Math.round(pMary * 100)}%  (finishes at ${tMary} s)`, {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });

    // Zoe lane (y = 166)
    const xz = x0 + pZoe * len;
    rect(svg, x0, 156, pZoe * len, 20, { rx: 5, fill: C.pinkSoft, stroke: C.pink, "stroke-width": 1.5 });
    S("circle", { cx: xz, cy: 166, r: 10, fill: C.pink, stroke: "#fff", "stroke-width": 2.2 }, svg);
    txt(svg, xz, 166, "Z", { fill: "#fff", "font-weight": 700, "font-size": 11 });
    txt(svg, 28, 166, "Zoe", { fill: C.pink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, x0 + len / 2, 144, `Zoe: ${Math.round(pZoe * 100)}%  (finishes at ${tZoe} s)`, {
      fill: C.pink, "font-weight": 700, "font-size": 12,
    });

    // Bottom info / trap callout
    if (showTrap) {
      rect(svg, 22, 220, 386, 76, { rx: 10, fill: C.redSoft, stroke: C.red, "stroke-width": 1.3 });
      txt(svg, 215, 238, "TRAP: 'Speed up 25%' does NOT mean 'Time × 0.75'!", { fill: C.red, "font-weight": 700, "font-size": 12 });
      txt(svg, 215, 258, "Wrong: Mary 100×0.75 = 75s vs Zoe 105.3×0.70 = 73.7s (Zoe?!)", { fill: "#7a1c15", "font-size": 11.4 });
      txt(svg, 215, 278, "Correct: Speed ×1.25 ⇒ Time ÷1.25 = 80s vs 105.3÷1.30 = 81s!", { fill: C.green, "font-weight": 700, "font-size": 11.5 });
    } else {
      rect(svg, 22, 226, 386, 56, { rx: 10, fill: "#ffffff", stroke: "#dfd7c8" });
      txt(svg, 215, 244, `Clock: t = ${t} s   (Press ▶ on slider to race!)`, { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
      const msg = t === 0
        ? `At the start line (t = 0 s) — press ▶ to race!`
        : t < tMary
          ? `Mary leads by ${fmt((pMary - pZoe) * 100, 1)}% of a lap!`
          : t < tZoe
            ? `Mary FINISHED at ${tMary} s! Zoe is still running!`
            : `Both finished — Mary won (${tMary} s < ${tZoe} s)!`;
      txt(svg, 215, 265, msg, { fill: C.green, "font-weight": 700, "font-size": 12.5 });
    }

  }

  draw();
  root.append(
    question("In Q34 (Challenge), Mary ($100\\text{ s}$) speeds up by $25\\%$ and Zoe ($105.3\\text{ s}$) speeds up by $30\\%$. Press ▶ to watch the race and see why higher speed divides time!"),
    svg, modes.el, bar, sld.el,
  );
  return () => sld.stop();
}

/* ================================================================ registry */
const WIDGETS = {
  q4, q8, q10, q15, q16, q22, q28, q29, q31, q33, q34,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root, part) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  if (part && id === "q4") {
    const idx = { a: 0, b: 1 }[part];
    if (idx != null) return tabbed(root, ["(a) 88% of x = 4.4", "(b) 15% of V cm² = 0.45 m²"], [q4a, q4b], idx);
  }
  return fn(root);
}
