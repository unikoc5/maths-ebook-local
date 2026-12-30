/**
 * Interactive tools for S1 JM02 (B) Algebraic Expressions — v2 Bold Studio Edition.
 * True SVG Line Match (Q2), growing 5-arm star (Q10), Gauss staircase fold (Q18),
 * telescoping domino canceller (Q23), real amber matchstick architect (Q24).
 * Diamonds (10): q2, q7, q9, q10, q13, q14, q18, q19, q23, q24.
 */

import { S, T, H, tex, scene, clear, slider, fmt } from "../../engine/widgets/kit.js";
import { shell, banner, progressDots, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const mkSlider = (label, min, max, value, step = 1, unit = "") =>
  slider({ label, min, max, step, value, fmt: (v) => `${v}${unit}`, play: false });

/* ── Q2: TRUE Line Match 4-Sequence Rule Matcher ── */
function q2(){
 const root=H('div'),row=H('div',{class:'s1-series'}),tabs=H('div',{class:'s1-series-tabs'});
 const defs=[
  ['-4',n=>String(20-4*n),'Remove four each time.'],
  ['\\times3',n=>String(2*3**n),'Make three copies of each group.'],
  ['+\\frac{3}{11}',n=>'\\frac{'+(2+3*n)+'}{11}','Keep the pieces in elevenths. Eleven pieces fill one whole.'],
  ['\\div3',n=>n===5?'\\frac13':String(81/3**n),'Divide each group into three equal parts.']
 ];
 let active=0,position=0;
 const css=H('style');css.textContent='.s1-series-tabs,.s1-series{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;margin:10px auto}.s1-series-tabs button{font:600 16px system-ui;color:#1a386d;min-width:58px;padding:9px;border:1px solid #acbad6;background:white;cursor:pointer;border-radius:8px}.s1-series-tabs button[aria-pressed=true]{color:white;background:#234bb6}.s1-series{background:white;min-height:185px;font-size:22px;border:1px solid #d5e1f4;border-radius:11px}';
 const cue=H('p',{style:'text-align:center;font-size:17px'});
 const buttons=H('div',{class:'s1-series-tabs'});
 const button=(txt,fn)=>{const el=H('button',{type:'button'},[txt]);el.onclick=fn;return el};
 for(let i=0;i<4;i++)tabs.append(button('('+String.fromCharCode(97+i)+')',()=>{position=0;active=i;draw()}));
 const back=button('Previous pair',()=>{position--;draw()}),forward=button('Next pair',()=>{position++;draw()});
 buttons.append(back,forward);
 function draw(){
  Array.from(tabs.children).forEach((e,j)=>e.setAttribute('aria-pressed',String(active===j)));
  const [operation,term,why]=defs[active];
  cue.textContent=why;
  row.replaceChildren();
  for(let k=0;k<2;k++){
   const j=position+k;
   if(k)row.append(H('span',{style:'color:#b5490e;font-size:25px'},[tex('\\xrightarrow{'+operation+'}')]));
   const cell=H('div',{style:'display:grid;gap:15px;text-align:center;color:#20449e'},[tex(term(j)),H('small',{style:'font-size:14px;color:#475f82'},['Term '+(j+1)])]);
   if(active===2){
    const band=H('div',{style:'display:grid;grid-template-columns:repeat(11,7px);gap:2px'});
    for(let z=0;z<22;z++)band.append(H('span',{style:'height:14px;background:'+(z>=2+3*j?'#dce4f1':k&&z>=2+3*position?'#c5500a':'#244ab4')}));
    cell.append(band);
   }
   row.append(cell);
  }
  back.disabled=position===0;forward.disabled=position===4;
 }
 root.append(css,tabs,cue,row,buttons);draw();return root;
}

/* ── Q7: Diamond Dot Staircase (5, 11, 18, 26, 35, 45) ── */
function q7() {
  const root = H("div"), svg = scene(680, 267);
  const row = H("div", {style:"display:flex;justify-content:center;flex-wrap:wrap;gap:7px"});
  let n=2, isolate=false;
  // A triangular corner and three runs on the diamond. Do not count either
  // end of the last run twice. Keep old dots aligned as the figure grows.
  function dots(m) {
    const a=[];
    for(let x=0;x<=m;x++)for(let y=0;y<=x;y++) a.push([x,y,x===m]);
    for(let j=1;j<=m;j++)a.push([-j,j,j===m],[-m+j,m+j,j===m]);
    for(let j=1;j<m;j++)a.push([m-j,m+j,j===m-1]);
    return a;
  }
  function draw(){
    clear(svg);
    const pitch=Math.min(34,91/n);
    const label=(x,y,t,c="#16365b",size=17)=>T(svg,x,y,t,{"text-anchor":"middle",fill:c,"font-weight":650,"font-size":size});
    function pattern(m,cx,compare) {
      label(cx,24,"Figure "+m);
      let added=0;
      const a=dots(m);
      for(const [x,y,newDot] of a){
        const bright=compare && newDot && n>1;
        const px=cx+x*pitch,py=133+(y-m)*pitch;
        const dot=S("circle",{cx:px,cy:py,r:Math.min(8,pitch*.35),fill:bright?"#c54b0c":"#254bb5",opacity:isolate&&compare&&!bright&&n>1?.14:1},svg);
        if(bright&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
          dot.animate([{opacity:0},{opacity:1}],{duration:210,delay:55*added++,fill:"backwards"});
        }
      }
      label(cx,254,compare&&n>1?(n+4)+" new dots":a.length+" dots",compare&&n>1?"#ae3d08":"#254bb5");
    }
    if(n>1){
      pattern(n-1,161,false);
      S("path",{d:"M305 133 H369 M356 121 L369 133 L356 145",stroke:"#8294ad","stroke-width":4,fill:"none"},svg);
      pattern(n,519,true);
    }else pattern(1,340,false);
    row.replaceChildren();
    function button(txt,action,on,disabled=false){
      const el=H("button",{type:"button",style:"font:600 16px system-ui;border:1px solid #bccde2;border-radius:9px;min-height:40px;padding:6px 14px;cursor:pointer;color:"+(on?"white;background:#254bb5":"#16365b;background:white")},[txt]);
      el.disabled=disabled;el.setAttribute('aria-pressed',String(on));el.onclick=action;row.append(el);
    }
    for(let k=1;k<=6;k++)button("Fig. "+k,()=>{n=k;draw()},k===n);
    button(isolate?"Show all dots":"Isolate new dots",()=>{isolate=!isolate;draw()},isolate,n===1);
  }
  root.append(H("p",{style:"text-align:center;font-size:17px;margin:4px 0 9px"},["Change the figure. Orange shows the new column and the extra dots on the outline."]),svg,row);
  draw();return root;
}

/* ── Q9: 40-Cell Fraction Strip Comparator (vs 4/5 = 32/40) ── */
function q9() {
  const { root, stage } = shell("🍫 Fraction Bar", "lab", [
    "Slide ", tex("n"), " to watch ", tex("T_n = \\tfrac{2n}{2n+3}"), " fill the ", H("b", {}, ["40-cell strip"]),
    " against Peter's target ", tex("\\tfrac{4}{5} = \\tfrac{32}{40}"), "!",
  ]);
  const nSl = mkSlider("Term n", 1, 12, 1, 1, "");
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, nSl.el, statsSlot, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const n = nSl.get(), num = 2 * n, den = 2 * n + 3, frac = num / den;
    const fillPct = frac * 100;
    const hit = n === 6;
    canvas.append(
      H("div", { class: "x2-between", style: "font-size:13px;font-weight:800;margin-bottom:6px" }, [
        H("span", {}, [tex(`T_{${n}} = \\dfrac{${num}}{${den}} \\approx ${fmt(frac, 3)}`)]),
        H("span", { style: "color:#e11d48" }, ["Target line: ", tex("\\tfrac{4}{5}"), " = 0.800"]),
      ]),
      H("div", { style: "position:relative;height:36px;border-radius:10px;background:#e2e8f0;overflow:hidden;border:2px solid #cbd5e1" }, [
        H("div", { style: `height:100%;width:${fillPct}%;background:${frac > 0.8 ? "#059669" : "#2563eb"};transition:width .18s ease,background .18s` }),
        H("div", { style: "position:absolute;left:80%;top:0;bottom:0;width:3.5px;background:#e11d48" }),
      ]),
      H("div", { class: "x2-row", style: "margin-top:8px;font-size:12px;font-weight:700;color:#475569" }, [
        hit ? H("span", {}, ["🎉 Reached target right at ", tex("T_6 = \\tfrac{12}{15} = \\tfrac{32}{40}"), "!"])
          : H("span", {}, ["Gap to ", tex("\\tfrac{4}{5}"), `: ${frac > 0.8 ? "+" : ""}${fmt((frac - 0.8) * 100, 1)}%`]),
      ]),
    );
    statsSlot.replaceChildren(
      stat("Fraction", tex(`\\dfrac{${num}}{${den}}`), frac > 0.8 ? "em" : "blue"),
      stat("vs target", frac >= 0.8 ? tex("\\ge \\tfrac{4}{5}\\;\\checkmark") : tex("< \\tfrac{4}{5}"), frac >= 0.8 ? "em" : "coral"),
    );
    bannerSlot.replaceChildren(frac >= 0.8
      ? banner("done", `🎉 First term reaching target is at n = 6!`, [tex("T_6 = \\dfrac{12}{15} = \\dfrac{4}{5} = \\dfrac{32}{40}")], "n = 6")
      : banner("wait", "Slide n up until the blue bar hits the red target line!", null, null));
  }
  nSl.on(render); render();
  return root;
}

/* ── Q10: 5-Arm Star Dot Grower (5n + 1) ── */
function q10() {
  const { root, stage } = shell("⭐ Star Growth", "vio", [
    "Slide ", tex("n"), " from 1 to 12 to watch all ", H("b", {}, ["5 star arms"]),
    " grow around the 1 center dot! Check Amy's claim at ", tex("n = 12"), "!",
  ]);
  const svg = scene(SW, 240); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const nSl = mkSlider("Figure n", 1, 12, 3, 1, "");
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, nSl.el, statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const n = nSl.get(), tot = 5 * n + 1, cx = SW / 2, cy = 124, step = Math.min(18, 92 / n);
    // Center dot (always +1!)
    S("circle", { cx, cy, r: 9, fill: "#e11d48", stroke: "#fff", "stroke-width": 2 }, svg);
    for (let a = 0; a < 5; a++) {
      const ang = (-90 + a * 72) * (Math.PI / 180);
      S("line", { x1: cx, y1: cy, x2: cx + Math.cos(ang) * n * step, y2: cy + Math.sin(ang) * n * step, stroke: "#cbd5e1", "stroke-width": 2 }, svg);
      for (let k = n; k >= 1; k--) {
        S("circle", { cx: cx + Math.cos(ang) * k * step, cy: cy + Math.sin(ang) * k * step, r: Math.max(4, 7.5 - n * 0.25), fill: n === 12 ? "#059669" : "#2563eb", stroke: "#fff", "stroke-width": 1.2 }, svg);
      }
    }
    T(svg, 110, 124, `5 × ${n}`, { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, 110, 148, "blue arm dots", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#64748b" });
    T(svg, 550, 124, `+ 1`, { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: "#e11d48" });
    T(svg, 550, 148, "red center dot", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#64748b" });
    statsSlot.replaceChildren(stat("5 Arms", `${5 * n} dots`, "blue"), stat("Center", "+1 dot", "coral"), stat("Total 5n + 1", `${tot} dots`, n === 12 ? "em" : ""));
    bannerSlot.replaceChildren(n === 12
      ? banner("done", "🎉 Amy is WRONG! 61 dots ≠ 60 dots!", [tex("5(12) + 1 = 61 \\neq 60")], "61\\text{ dots}")
      : banner("wait", "Slide n all the way to 12 to test Amy's 60-dot claim!", null, null));
  }
  nSl.on(render); render();
  return root;
}

/* ── Q13: John's Fruit Basket ($100 Budget Bar) ── */
function q13() {
  const { root, stage } = shell("🍎 Basket Builder", "cut", [
    "Slide ", H("b", {}, ["apples ($5.5)"]), " & ", H("b", {}, ["oranges ($5)"]),
    ". Test 1 dozen apples (12) + 7 oranges against John's ", tex("\\$100"), "!",
  ]);
  const aSl = mkSlider("Apples ($5.5)", 0, 16, 6, 1, "");
  const oSl = mkSlider("Oranges ($5)", 0, 14, 4, 1, "");
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [aSl.el, oSl.el]), bannerSlot);

  function render() {
    canvas.replaceChildren();
    const a = aSl.get(), o = oSl.get(), tot = 5.5 * a + 5 * o, pct = Math.min(100, (tot / 100) * 100), over = tot > 100, hit = a === 12 && o === 7;
    canvas.append(
      H("div", { class: "x2-between", style: "font-size:14px;font-weight:800;margin-bottom:6px" }, [
        H("span", {}, [`🍎 ${a} × $5.5 = $${fmt(5.5 * a, 1)}   +   🍊 ${o} × $5 = $${5 * o}`]),
        H("span", { style: `color:${over ? "#e11d48" : "#059669"}` }, [`$${fmt(tot, 1)} / $100`]),
      ]),
      H("div", { class: "x2-bar-track", style: "height:24px" }, [
        H("div", { class: "x2-bar-fill", style: `width:${pct}%;background:${over ? "#e11d48" : "#059669"}` }),
      ]),
      H("div", { class: "x2-row", style: "margin-top:8px" }, [
        (() => { const b = H("button", { class: "x2-btn amb sm" }, ["Test John: 12 apples + 7 oranges"]); b.onclick = () => { aSl.set(12); oSl.set(7); }; return b; })(),
      ]),
    );
    bannerSlot.replaceChildren(hit
      ? banner("done", "🎉 Over budget by $1 — John does NOT have enough!", [tex("12(5.5)+7(5) = 66+35 = \\$101 > \\$100")], "\\text{No } (\\$101)")
      : banner(over ? "err" : "wait", over ? `Over $100 by $${fmt(tot - 100, 1)}!` : `$${fmt(100 - tot, 1)} remaining in budget.`, null, null));
  }
  aSl.on(render); oSl.on(render); render();
  return root;
}

/* ── Q14: Trivia Scoreboard Duel (100 + 20c − 10w) ── */
function q14() {
  const { root, stage } = shell("🏆 Quiz Duel", "match", [
    "Adjust ", H("b", {}, ["correct (+20)"]), " and ", H("b", {}, ["wrong (−10)"]),
    " from the 100-point start to compare Amy & Fred!",
  ]);
  const cSl = mkSlider("Correct c (+20)", 0, 10, 5, 1, "");
  const wSl = mkSlider("Wrong w (−10)", 0, 10, 2, 1, "");
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [cSl.el, wSl.el]), bannerSlot);

  function render() {
    canvas.replaceChildren();
    const c = cSl.get(), w = wSl.get(), s = 100 + 20 * c - 10 * w;
    const pct = Math.max(0, Math.min(100, (s / 300) * 100));
    canvas.append(
      H("div", { class: "x2-between", style: "font-size:15px;font-weight:800;margin-bottom:6px" }, [
        H("span", {}, [tex(`100 + 20(${c}) - 10(${w})`)]),
        H("span", { style: "color:#1d4ed8" }, [`Score = ${s}`]),
      ]),
      H("div", { class: "x2-bar-track", style: "height:22px" }, [H("div", { class: "x2-bar-fill", style: `width:${pct}%;background:#2563eb` })]),
      H("div", { class: "x2-row", style: "margin-top:8px" }, [
        (() => { const b = H("button", { class: "x2-btn sm primary" }, ["Load Amy (c=8, w=2)"]); b.onclick = () => { cSl.set(8); wSl.set(2); }; return b; })(),
        (() => { const b = H("button", { class: "x2-btn sm amb" }, ["Load Fred (c=6, w=4)"]); b.onclick = () => { cSl.set(6); wSl.set(4); }; return b; })(),
      ]),
    );
    bannerSlot.replaceChildren(banner(c === 8 && w === 2 || c === 6 && w === 4 ? "done" : "wait",
      c === 8 && w === 2 ? "Amy scores 240 points!" : c === 6 && w === 4 ? "Fred scores 180 points!" : "Try both Amy & Fred presets!",
      [tex(`S = 100 + 20c - 10w = ${s}`)], String(s)));
  }
  cSl.on(render); wSl.on(render); render();
  return root;
}

/* ── Q18: Gauss AP Staircase Folder ── */
function q18() {
  const { root, stage } = shell("🔁 Gauss Fold", "vio", [
    "Adjust ", tex("n"), " and tap ", H("b", {}, ["Fold Copy 180°"]),
    " to see why pairing first + last terms builds the rectangle!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const nSl = mkSlider("Terms n", 3, 8, 5, 1, "");
  let folded = false;
  const fBtn = H("button", { class: "x2-btn amb" }, ["🔁 Fold Copy 180°"]);
  fBtn.onclick = () => { folded = !folded; fBtn.classList.toggle("on", folded); render(); };
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [nSl.el, fBtn]), bannerSlot);

  function render() {
    clear(svg);
    const n = nSl.get(), maxH = n, bw = Math.min(54, 420 / n), sc = Math.min(18, 128 / (maxH + 1));
    const ox = (SW - n * bw) / 2, by = 186;
    for (let i = 0; i < n; i++) {
      const h1 = (i + 1) * sc;
      S("rect", { x: ox + i * bw + 2, y: by - h1, width: bw - 4, height: h1, rx: 4, fill: "#3b82f6", stroke: "#1d4ed8", "stroke-width": 1.4 }, svg);
      T(svg, ox + i * bw + bw / 2, by - h1 / 2 + 4, String(i + 1), { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#fff" });
      if (folded) {
        const h2 = (n - i) * sc;
        S("rect", { x: ox + i * bw + 2, y: by - (n + 1) * sc, width: bw - 4, height: h2, rx: 4, fill: "#f59e0b", stroke: "#b45309", "stroke-width": 1.4 }, svg);
        T(svg, ox + i * bw + bw / 2, by - (n + 1) * sc + h2 / 2 + 4, String(n - i), { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#fff" });
      }
    }
    T(svg, SW / 2, 24, folded ? `Rectangle = ${n} cols × ${n + 1} height = ${n * (n + 1)}  →  half = ${n * (n + 1) / 2}` : `1 + 2 + … + ${n} = ${(n * (n + 1)) / 2}`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: folded ? "#047857" : "#0f172a" });
    bannerSlot.replaceChildren(folded
      ? banner("done", "Every column sums to (first + last)!", [tex(`S_n = \\dfrac{n}{2}[2a + (n-1)d]`)], `S = ${n * (n + 1) / 2}`)
      : banner("wait", "Tap \"Fold Copy 180°\" to lock both staircases into a rectangle!", null, null));
  }
  nSl.on(render); render();
  return root;
}

/* ── Q19: Product Sequence Machine cₙ = n(6n − 5) ── */
function q19() {
  const { root, stage } = shell("⚙️ Product Machine", "lab", [
    "Slide ", tex("n"), " to watch gears ", tex("a_n = n"), " and ", tex("b_n = 6n - 5"),
    " multiply into ", tex("c_n = n(6n - 5)"), "!",
  ]);
  const nSl = mkSlider("Term n", 1, 10, 4, 1, "");
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(canvas, nSl.el, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const n = nSl.get(), a = n, b = 6 * n - 5, c = a * b;
    canvas.append(H("div", { class: "x2-row", style: "gap:12px;padding:12px 0" }, [
      H("div", { class: "x2-tile", style: "background:#eff6ff;border-color:#2563eb;color:#1d4ed8;padding:12px 18px;font-size:18px;cursor:default" }, [tex(`a_{${n}} = ${a}`)]),
      H("span", { style: "font-size:22px;font-weight:800" }, ["×"]),
      H("div", { class: "x2-tile", style: "background:#fffbeb;border-color:#d97706;color:#92400e;padding:12px 18px;font-size:18px;cursor:default" }, [tex(`b_{${n}} = ${b}`)]),
      H("span", { style: "font-size:22px;font-weight:800" }, ["="]),
      H("div", { class: "x2-tile ok", style: "padding:12px 18px;font-size:20px;cursor:default" }, [tex(`c_{${n}} = ${c}`)]),
    ]));
    bannerSlot.replaceChildren(banner("done", `General term verified at n = ${n}!`, [tex(`c_n = n(6n - 5) \\implies c_{${n}} = ${a}(${b}) = ${c}`)], `c_{${n}} = ${c}`));
  }
  nSl.on(render); render();
  return root;
}

/* ── Q23 (◇ Challenge): Telescoping Diagonal Cancellation (−2000) ── */
function q23() {
  const { root, stage } = shell("✂️ Cancel Chain ◇", "cut", [
    "Click each pair (", H("b", {}, ["2, 3, 4, 1999"]), ") to draw diagonal slashes and see what survives in ",
    tex("T_1 \\times T_2 \\times \\cdots \\times T_{1999}"), "!",
  ]);
  const svg = scene(SW, 200); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const controls = H("div", { class: "x2-row", style: "gap:8px;flex-wrap:wrap;justify-content:center" });
  const bannerSlot = H("div");
  stage.append(canvas, controls, bannerSlot);

  // Pair indices: 0 = "2", 1 = "3", 2 = "middle ⋯ (4..1998)", 3 = "1999"
  const pairs = [
    { key: "2", label: "2 ↔ 2", color: "#dc2626" },
    { key: "3", label: "3 ↔ 3", color: "#ea580c" },
    { key: "mid", label: "4…1998", color: "#d97706" },
    { key: "1999", label: "1999 ↔ 1999", color: "#7c3aed" },
  ];
  const cancelled = new Set();

  // Fraction slots: x centers in SVG (width 640)
  // (-2/1) * (-3/2) * (-4/3) * ... * (-1999/1998) * (-2000/1999)
  const slots = [
    { x: 102, num: "2", den: "1", isDot: false },
    { x: 168, num: "3", den: "2", isDot: false },
    { x: 234, num: "4", den: "3", isDot: false },
    { x: 304, num: "⋯", den: "⋯", isDot: true },
    { x: 386, num: "1999", den: "1998", isDot: false },
    { x: 478, num: "2000", den: "1999", isDot: false },
  ];
  // Exact diagonal pairing:
  //   num[0]=2 <-> den[1]=2  (pair 0)
  //   num[1]=3 <-> den[2]=3  (pair 1)
  //   num[2]=4..1998 <-> den[4]=1998 (pair 2)
  //   num[4]=1999 <-> den[5]=1999 (pair 3)
  //   SURVIVORS: den[0]=1 (bottom) and num[5]=2000 (top)
  const numPair = { 0: 0, 1: 1, 2: 2, 4: 3, 5: -1 };
  const denPair = { 0: -1, 1: 0, 2: 1, 4: 2, 5: 3 };
  const yNum = 76, yBar = 104, yDen = 136;

  function render() {
    clear(svg);
    controls.replaceChildren();

    // Top rule strip
    S("rect", { x: 28, y: 12, width: SW - 56, height: 30, rx: 10, fill: "#fef2f2", stroke: "#fca5a5", "stroke-width": 1.3 }, svg);
    T(svg, SW / 2, 31, "1999 negative factors (ODD)  →  overall sign is ( − )", {
      "font-size": 13.5, fill: "#b91c1c", "font-weight": "800", "text-anchor": "middle",
    });

    // Leading overall minus sign
    T(svg, 56, yBar + 6, "−", { "font-size": 32, fill: "#b91c1c", "font-weight": "800", "text-anchor": "middle" });

    // Draw fraction bar connecting all terms nicely
    S("line", { x1: 76, y1: yBar, x2: 536, y2: yBar, stroke: "#1e3a8a", "stroke-width": 3, "stroke-linecap": "round" }, svg);

    // Draw each numerator & denominator + dot multipliers
    slots.forEach((s, i) => {
      if (i > 0 && !s.isDot && !slots[i - 1].isDot) {
        const mx = (slots[i - 1].x + s.x) / 2;
        T(svg, mx, yNum, "·", { "font-size": 22, fill: "#94a3b8", "font-weight": "800", "text-anchor": "middle" });
        T(svg, mx, yDen, "·", { "font-size": 22, fill: "#94a3b8", "font-weight": "800", "text-anchor": "middle" });
      }
      if (s.isDot) {
        T(svg, s.x, yNum, "⋯", { "font-size": 24, fill: "#64748b", "font-weight": "800", "text-anchor": "middle" });
        T(svg, s.x, yDen, "⋯", { "font-size": 24, fill: "#64748b", "font-weight": "800", "text-anchor": "middle" });
        return;
      }

      const nP = numPair[i], dP = denPair[i];
      const nOff = nP >= 0 && cancelled.has(nP);
      const dOff = dP >= 0 && cancelled.has(dP);
      const nKeep = i === 5; // 2000 survives
      const dKeep = i === 0; // 1 survives
      const allDone = cancelled.size === pairs.length;

      // Highlight survivor boxes once all cancelled
      if (nKeep && allDone) {
        S("rect", { x: s.x - 36, y: yNum - 24, width: 72, height: 34, rx: 10, fill: "#dcfce7", stroke: "#16a34a", "stroke-width": 2.4 }, svg);
      }
      if (dKeep && allDone) {
        S("rect", { x: s.x - 22, y: yDen - 24, width: 44, height: 34, rx: 10, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.2 }, svg);
      }

      T(svg, s.x, yNum, s.num, {
        "font-size": nKeep ? 23 : 21,
        fill: nOff ? "#94a3b8" : nKeep && allDone ? "#15803d" : "#0f172a",
        "font-weight": "800",
        "text-anchor": "middle",
      });
      T(svg, s.x, yDen, s.den, {
        "font-size": 21,
        fill: dOff ? "#94a3b8" : dKeep && allDone ? "#1d4ed8" : "#0f172a",
        "font-weight": "800",
        "text-anchor": "middle",
      });

      // Diagonal slash lines directly over cancelled digits!
      if (nOff) {
        const half = s.num.length >= 4 ? 26 : 12;
        S("line", {
          x1: s.x - half, y1: yNum + 8, x2: s.x + half, y2: yNum - 22,
          stroke: pairs[nP].color, "stroke-width": 3.4, "stroke-linecap": "round",
        }, svg);
      }
      if (dOff) {
        const half = s.den.length >= 4 ? 26 : 12;
        S("line", {
          x1: s.x - half, y1: yDen + 8, x2: s.x + half, y2: yDen - 22,
          stroke: pairs[dP].color, "stroke-width": 3.4, "stroke-linecap": "round",
        }, svg);
      }
    });

    // Subtle diagonal dashed connector lines for cancelled pairs
    const pairCoords = [
      { x1: slots[0].x, y1: yNum, x2: slots[1].x, y2: yDen },
      { x1: slots[1].x, y1: yNum, x2: slots[2].x, y2: yDen },
      { x1: slots[2].x, y1: yNum, x2: slots[4].x, y2: yDen },
      { x1: slots[4].x, y1: yNum, x2: slots[5].x, y2: yDen },
    ];
    pairs.forEach((p, idx) => {
      if (!cancelled.has(idx)) return;
      const c = pairCoords[idx];
      S("line", {
        x1: c.x1, y1: c.y1 + 6, x2: c.x2, y2: c.y2 - 14,
        stroke: p.color, "stroke-width": 1.6, "stroke-dasharray": "4,3", opacity: 0.45,
      }, svg);
    });

    // Right side "= −2000" preview
    const allDone = cancelled.size === pairs.length;
    T(svg, 556, yBar + 6, "=", { "font-size": 24, fill: "#1e3a8a", "font-weight": "800", "text-anchor": "middle" });
    T(svg, 600, yBar + 6, allDone ? "−2000" : "?", {
      "font-size": allDone ? 21 : 24, fill: allDone ? "#15803d" : "#94a3b8", "font-weight": "800", "text-anchor": "middle",
    });

    // Legend / explanation bar at bottom of SVG
    T(svg, SW / 2, 180, allDone
      ? "Survivors:  top = 2000, bottom = 1   ⇒   −2000   (middle terms 2, 3, 4, …, 1999 cancelled!)"
      : `Cancelled pairs: ${cancelled.size} / ${pairs.length}  —  watch 2000 (top) & 1 (bottom) survive!`, {
      "font-size": 13, fill: allDone ? "#15803d" : "#475569", "font-weight": "700", "text-anchor": "middle",
    });

    // Individual pair toggle buttons + Cancel All + Reset
    pairs.forEach((p, idx) => {
      const active = cancelled.has(idx);
      const b = H("button", {
        class: "x2-btn" + (active ? " grn" : ""),
        style: active ? `background:${p.color};border-color:${p.color};color:#fff` : "",
      }, [active ? `✓ ${p.label}` : `✂ Cancel ${p.label}`]);
      b.onclick = () => {
        if (cancelled.has(idx)) cancelled.delete(idx); else cancelled.add(idx);
        render();
      };
      controls.append(b);
    });
    const allBtn = H("button", { class: "x2-btn amb" }, [allDone ? "↺ Reset All" : "⚡ Cancel All"]);
    allBtn.onclick = () => {
      if (allDone) cancelled.clear();
      else pairs.forEach((_, idx) => cancelled.add(idx));
      render();
    };
    controls.append(allBtn);

    bannerSlot.replaceChildren(allDone
      ? banner("done", "All middle pairs (2, 3, 4, …, 1999) cancelled! Only 2000/1 survives with odd minus sign:", [
          tex("T_1\\times T_2\\times\\cdots\\times T_{1999} = -\\dfrac{2000}{1} = -2000"),
        ], "-2000")
      : banner("wait", `Tap each "Cancel" button (or "Cancel All") to slash matching diagonals. Notice the top has 2000 and the bottom has 1!`, null, null));
  }
  render();
  return root;
}

/* ── Q24 (◇ Challenge): Growing Square-Stick Architect ── */
function q24() {
  const { root, stage } = shell("🪵 Matchstick Builder ◇", "match", [
    "Slide ", tex("n"), " from 1 to 6 to watch each new square add ", H("b", {}, ["3n + 1 sticks"]), " (next adds 3n + 4)!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const nSl = mkSlider("Figure n", 1, 6, 3, 1, "");
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, nSl.el, statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const n = nSl.get(), sticks = 4;
    const total = (n * (3 * n + 5)) / 2;
    const sc = Math.min(26, 150 / n), ox = 160, oy = 186;
    for (let k = n; k >= 1; k--) {
      const sz = k * sc;
      S("rect", { x: ox, y: oy - sz, width: sz, height: sz, fill: k === n ? "#fef3c7" : "#eff6ff", stroke: k === n ? "#d97706" : "#2563eb", "stroke-width": k === n ? 3.2 : 1.8 }, svg);
      if (sz >= 28) T(svg, ox + sz - 14, oy - sz + 16, `${k}×${k}`, { "text-anchor": "end", "font-size": 10.5, "font-weight": 800, fill: k === n ? "#b45309" : "#1e40af" });
    }
    T(svg, 480, 76, `Fig ${n}`, { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#475569" });
    T(svg, 480, 134, `${total}`, { "text-anchor": "middle", "font-size": 42, "font-weight": 800, fill: n >= 5 ? "#059669" : "#0f172a" });
    T(svg, 480, 166, "total sticks", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#64748b" });
    void sticks;
    statsSlot.replaceChildren(stat("Added Step", `+${3 * n + 1}`, "blue"), stat("Total Sticks", String(total), n >= 5 ? "em" : ""));
    bannerSlot.replaceChildren(n >= 5
      ? banner("done", `Check at n = ${n}!`, [tex(`\\text{Fig }5 = 50,\\quad \\text{Fig }6 = 69`)], `${total}\\text{ sticks}`)
      : banner("wait", "Slide n up to 5 and 6 to inspect the stick growth!", null, null));
  }
  nSl.on(render); render();
  return root;
}

export const WIDGETS = { q2, q7, q9, q10, q13, q14, q18, q19, q23, q24 };
export const hasGraphic = (id) => id in WIDGETS;
export function mountGraphic(id, root) {
  const fn = WIDGETS[id]; if (!fn) return null;
  const el = fn(); if (el && root) root.append(el); return el;
}
