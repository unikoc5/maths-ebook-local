/**
 * Interactive tools for S1 JM00 (B) Divisibility Tests — v2 Bold Studio Edition.
 * Uses shared engine/widgets/studio.js with true SVG Line Match, live mod-9 wheel, visual blocks,
 * 2D constraint matrix, counterexample bars & Emerald Answer Reveal Banners.
 * Diamonds (11): q3, q4, q10, q11, q12, q16, q19, q22, q25, q32, q34.
 */

import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner, progressDots, stat, segBar, lineMatcher } from "../../engine/widgets/studio.js";

const SW = 660;
const mkSlider = (label, min, max, value, step = 1, unit = "") =>
  slider({ label, min, max, step, value, fmt: (v) => `${v}${unit}`, play: false });

/* ── Q3: Dual-Gate Divisibility Tester (÷6 & ÷9) ── */
function q3() {
  const { root, stage } = shell("🔗 2-Stage Match", "match", [
    "Connect each number to ", H("b", {}, ["every rule it passes"]), " (hint: ", tex("270"), " passes BOTH ÷6 and ÷9!).",
  ]);
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  const rules = [
    { id: "186", tex: "186\\;(\\text{even, sum }15)", ans: ["6"] },
    { id: "270", tex: "270\\;(\\text{even, sum }9)", ans: ["6", "9"] },
    { id: "4555", tex: "4555\\;(\\text{odd, sum }19)", ans: [] },
  ];
  const stamps = {};
  function render() {
    canvas.replaceChildren();
    let right = 0;
    const grid = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
    for (const r of rules) {
      const row = H("div", { class: "x2-between", style: "padding:10px 12px;border:1.8px solid #e2e8f0;border-radius:11px;background:#f8fafc" }, [
        H("div", { style: "font-size:15px;font-weight:800" }, [tex(r.tex)]),
      ]);
      const btns = H("div", { class: "x2-row" });
      for (const d of ["6", "9"]) {
        const truth = r.ans.includes(d), cur = stamps[`${r.id}-${d}`];
        const grp = H("div", { style: "display:flex;gap:3px;align-items:center;padding:4px 8px;border-radius:9px;background:#fff;border:1.4px solid #cbd5e1" }, [
          H("b", { style: "font-size:12px;margin-right:2px" }, [`÷${d}:`]),
        ]);
        for (const [val, sym] of [[true, "✓"], [false, "✗"]]) {
          const b = H("button", { class: "x2-tile" + (cur === val ? (val === truth ? " ok" : " bad") : ""), style: "padding:4px 9px;min-width:30px;font-size:13px", type: "button" }, [sym]);
          b.onclick = () => { stamps[`${r.id}-${d}`] = val; render(); };
          grp.append(b);
        }
        if (cur === truth) right++;
        btns.append(grp);
      }
      row.append(btns); grid.append(row);
    }
    canvas.append(grid);
    statsSlot.replaceChildren(stat("Div. by 6 rule", "Even & sum ÷ 3", "blue"), stat("Div. by 9 rule", "Sum ÷ 9", "teal"), stat("Score", `${right} / 6`, right === 6 ? "em" : ""));
    bannerSlot.replaceChildren(right === 6
      ? banner("done", "🎉 All 6 verdicts nailed!", [tex("(a)\\; 186,\\; 270 \\qquad (b)\\; 270")], "6/6 ✓")
      : banner("wait", "Tap ✓ or ✗ for every ÷6 and ÷9 test!", null, null, progressDots(right, 6)));
  }
  stage.append(canvas, statsSlot, bannerSlot);
  render();
  return root;
}

/* ── Q4: Tail-Digit Slicer (÷4 vs ÷8) with animated highlight lens! ── */
function q4() {
  const { root, stage } = shell("🔍 Digit Slicer", "lab", [
    "Switch between ", H("b", {}, ["Last 2 digits (÷4)"]), " and ", H("b", {}, ["Last 3 digits (÷8)"]),
    " to see why ", tex("4564"), " passes ÷4 yet fails ÷8!",
  ]);
  const nums = [4564, 8048, 15208];
  let sel = 4564, k = 2;
  const bar = segBar([["2", "Last 2 digits (÷4)"], ["3", "Last 3 digits (÷8)"]], "2", (v) => { k = +v; render(); });
  const canvas = H("div", { class: "x2-canvas", style: "text-align:center" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, statsSlot, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const pick = H("div", { class: "x2-row", style: "margin-bottom:10px" });
    for (const n of nums) {
      const b = H("button", { class: "x2-btn sm" + (sel === n ? " primary" : ""), type: "button" }, [String(n)]);
      b.onclick = () => { sel = n; render(); };
      pick.append(b);
    }
    const str = String(sel), tail = str.slice(-k), div = k === 2 ? 4 : 8, tNum = +tail, ok = tNum % div === 0;
    const row = H("div", { class: "x2-row", style: "margin:8px 0" });
    for (let i = 0; i < str.length; i++) {
      const inT = i >= str.length - k;
      row.append(H("div", { style: `width:50px;height:62px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;transition:.15s;border:2.5px solid ${inT ? (ok ? "#059669" : "#e11d48") : "#cbd5e1"};background:${inT ? (ok ? "#d1fae5" : "#ffe4e6") : "#f8fafc"};color:${inT ? (ok ? "#065f46" : "#be123c") : "#94a3b8"};transform:${inT ? "scale(1.06)" : "scale(0.95)"}` }, [str[i]]));
    }
    canvas.append(pick, row, H("div", { style: "font-size:15px;font-weight:800;margin-top:8px" }, [tex(`${tail} \\div ${div} = ${Math.floor(tNum / div)}\\text{ R }${tNum % div}`)]));
    statsSlot.replaceChildren(stat("Tail Slice", tail, ok ? "em" : "coral"), stat("Remainder", String(tNum % div), ok ? "em" : "coral"));
    bannerSlot.replaceChildren(ok
      ? banner("done", `${sel} IS divisible by ${div}!`, [tex(`${tail} \\text{ divides cleanly by } ${div}`)], `${div} \\mid ${sel}`)
      : banner("err", `${sel} is NOT divisible by ${div}! (Remainder ${tNum % div})`, null, null));
  }
  render();
  return root;
}

/* ── Q10: Live Mod-9 Clock Wheel (61◇83) ── */
function q10() {
  const { root, stage } = shell("🕒 Mod-9 Wheel", "vio", [
    "Spin ", tex("\\lozenge"), " in ", tex("61\\lozenge 83"),
    " and watch the needle sweep the ", H("b", {}, ["mod-9 clock"]), ". Collect both digits hitting ", tex("0"), "!",
  ]);
  const svg = scene(SW, 224);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const dSl = mkSlider("Digit ◇", 0, 9, 4, 1, "");
  const found = new Set();
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, dSl.el, statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const d = dSl.get(), sum = 18 + d, rem = sum % 9, ok = rem === 0;
    if (ok) found.add(d);
    const cx = SW / 2, cy = 114, r = 82;
    T(svg, 150, 118, `61${d}83`, { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: ok ? "#059669" : "#0f172a" });
    T(svg, 150, 144, `sum = 18 + ${d} = ${sum}`, { "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: "#475569" });
    S("circle", { cx, cy, r, fill: ok ? "#d1fae5" : "#f8fafc", stroke: ok ? "#059669" : "#cbd5e1", "stroke-width": ok ? 4 : 2.5 }, svg);
    for (let i = 0; i < 9; i++) {
      const ang = (-90 + i * 40) * (Math.PI / 180);
      const px = cx + Math.cos(ang) * (r - 18), py = cy + Math.sin(ang) * (r - 18);
      const act = i === rem;
      S("circle", { cx: px, cy: py, r: act ? 14 : 10, fill: act ? (i === 0 ? "#059669" : "#d97706") : i === 0 ? "#d1fae5" : "#fff", stroke: i === 0 ? "#059669" : "#cbd5e1", "stroke-width": 1.6 }, svg);
      T(svg, px, py + 4, String(i), { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: act ? "#fff" : "#0f172a" });
    }
    const a2 = (-90 + rem * 40) * (Math.PI / 180);
    S("line", { x1: cx, y1: cy, x2: cx + Math.cos(a2) * (r - 30), y2: cy + Math.sin(a2) * (r - 30), stroke: ok ? "#059669" : "#e11d48", "stroke-width": 4, "stroke-linecap": "round" }, svg);
    S("circle", { cx, cy, r: 6, fill: "#0f172a" }, svg);
    T(svg, 520, 118, ok ? "HITS 0 ✓" : `REM ${rem}`, { "text-anchor": "middle", "font-size": 24, "font-weight": 800, fill: ok ? "#059669" : "#e11d48" });
    statsSlot.replaceChildren(stat("Digit Sum", `${sum}`, ok ? "em" : "blue"), stat("Found", [...found].sort().join(", ") || "—", found.size === 2 ? "em" : ""));
    bannerSlot.replaceChildren(found.size === 2
      ? banner("done", "🎉 Both digits land on 0 (mod 9)!", [tex("18+0=18,\\; 18+9=27")], "\\lozenge = 0,\\; 9")
      : banner("wait", "Spin ◇ until the needle hits green 0 twice!", null, null, progressDots(found.size, 2)));
  }
  dSl.on(render); render();
  return root;
}

/* ── Q11 & Q12: Animated Remainder Bar Steppers ── */
function boundStepper(cfg) {
  const { root, stage } = shell(cfg.badge, cfg.cls, cfg.prompt);
  let n = cfg.start;
  const canvas = H("div", { class: "x2-canvas", style: "text-align:center" });
  const bannerSlot = H("div");
  stage.append(canvas, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const r = n % cfg.div, q = Math.floor(n / cfg.div), ok = n === cfg.target;
    const tiles = H("div", { class: "x2-row", style: "margin:8px 0" });
    for (const ch of String(n)) {
      tiles.append(H("div", { style: `width:48px;height:60px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;border:2.4px solid ${ok ? "#059669" : "#cbd5e1"};background:${ok ? "#d1fae5" : "#fff"};color:${ok ? "#065f46" : "#0f172a"}` }, [ch]));
    }
    const remPct = (r / cfg.div) * 100;
    canvas.append(
      tiles,
      H("div", { style: "font-size:15px;font-weight:800;margin:8px 0" }, [tex(`${n} \\div ${cfg.div} = ${q}\\text{ R }${r}`)]),
      H("div", { class: "x2-bar-track", style: "max-width:340px;margin:0 auto 10px" }, [
        H("div", { class: "x2-bar-fill", style: `width:${remPct}%;background:${r === 0 ? "#059669" : "#e11d48"}` }),
      ]),
      H("div", { class: "x2-row" }, [
        (() => { const b = H("button", { class: "x2-btn primary" }, [cfg.dir < 0 ? "−1 Step" : "+1 Step"]); b.onclick = () => { n = Math.max(cfg.min, Math.min(cfg.max, n + cfg.dir)); render(); }; return b; })(),
        (() => { const b = H("button", { class: "x2-btn amb" }, [cfg.snap]); b.onclick = () => { n = cfg.target; render(); }; return b; })(),
        (() => { const b = H("button", { class: "x2-btn sm" }, ["↺ Reset"]); b.onclick = () => { n = cfg.start; render(); }; return b; })(),
      ]),
    );
    bannerSlot.replaceChildren(ok
      ? banner("done", `🎉 Remainder hits 0!`, [tex(`${cfg.start} ${n - cfg.start >= 0 ? "+" : ""}${n - cfg.start} = ${cfg.target}`)], String(cfg.target))
      : banner("wait", cfg.hint, null, null));
  }
  render();
  return root;
}
const q11 = () => boundStepper({ badge: "⬇ Step Down", cls: "lab", start: 9999, target: 9996, div: 6, dir: -1, min: 9990, max: 9999, snap: "Subtract R (=3)", hint: "Step down until the red remainder bar drops to 0!", prompt: ["Step down from ", tex("9999"), " until divisible by ", tex("6"), "!"] });
const q12 = () => boundStepper({ badge: "⬆ Step Up", cls: "match", start: 100000, target: 100002, div: 3, dir: 1, min: 100000, max: 100008, snap: "Add (3−R = 2)", hint: "Step up until the red remainder bar drops to 0!", prompt: ["Step up from ", tex("100000"), " until divisible by ", tex("3"), "!"] });

/* ── Q16: 3-Way Sorter (÷3 ONLY vs ÷9 reject) ── */
function q16() {
  const { root, stage } = shell("🗂️ 3-Way Sorter", "cut", [
    "Tap every digit ", tex("0\\text{–}9"), " in ", tex("5860\\square"), " to sort them: keep ", H("b", {}, ["÷3 ONLY"]), " and reject ", H("b", {}, ["÷9"]), "!",
  ]);
  const tested = new Map();
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(canvas, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const btns = H("div", { class: "x2-row", style: "gap:5px;flex-wrap:nowrap;margin-bottom:10px" });
    for (let d = 0; d <= 9; d++) {
      const cat = tested.get(d);
      const b = H("button", { class: "x2-tile" + (cat === "only3" ? " ok" : cat === "div9" ? " bad" : cat === "no" ? " dim" : ""), style: "padding:8px 0;flex:1", type: "button" }, [String(d)]);
      b.onclick = () => { const s = 19 + d; tested.set(d, s % 9 === 0 ? "div9" : s % 3 === 0 ? "only3" : "no"); render(); };
      btns.append(b);
    }
    const cols = { only3: [], div9: [], no: [] };
    for (const [d, c] of tested) cols[c].push(d);
    const box = (lbl, arr, bg, bd) => H("div", { style: `flex:1;min-height:84px;border:2px solid ${bd};background:${bg};border-radius:11px;padding:8px;text-align:center` }, [
      H("div", { style: "font-size:11.5px;font-weight:800;margin-bottom:6px" }, [lbl]),
      H("div", { class: "x2-row", style: "gap:4px" }, arr.sort().map((d) => H("span", { style: "font-weight:800;font-size:12.5px;background:#fff;padding:3px 8px;border-radius:7px;border:1.5px solid #cbd5e1" }, [`${d} (${19 + d})`]))),
    ]);
    canvas.append(btns, H("div", { style: "display:flex;gap:8px" }, [
      box("÷3 ONLY ✓", cols.only3, "#ecfdf5", "#059669"),
      box("÷9 (Reject!)", cols.div9, "#fff1f2", "#e11d48"),
      box("Neither", cols.no, "#f8fafc", "#cbd5e1"),
    ]));
    bannerSlot.replaceChildren(cols.only3.length === 2
      ? banner("done", "🎉 Both winners found! 8 rejected because 27 ÷ 9.", [tex("19+2=21,\\; 19+5=24")], "2 \\text{ or } 5")
      : banner("wait", "Tap digits 0–9 to test sum = 19 + □!", null, null, progressDots(cols.only3.length, 2)));
  }
  render();
  return root;
}

/* ── Q19: Tail Blocks (3552▲ ÷ 4) ── */
function q19() {
  const { root, stage } = shell("🧱 Tail Blocks", "lab", [
    "Slide ", tex("\\blacktriangle"), " in ", tex("3552\\blacktriangle"), " and pack ", tex("2\\blacktriangle"), " into blocks of ", tex("4"), "!",
  ]);
  const aSl = mkSlider("Digit ▲", 0, 9, 2, 1, "");
  const found = new Set();
  const canvas = H("div", { class: "x2-canvas", style: "text-align:center" });
  const bannerSlot = H("div");
  stage.append(canvas, aSl.el, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const d = aSl.get(), tail = 20 + d, q = Math.floor(tail / 4), r = tail % 4, ok = r === 0;
    if (ok) found.add(d);
    const digits = H("div", { class: "x2-row", style: "margin-bottom:10px" }, [
      ...["3","5","5"].map((c) => H("div", { class: "x2-tile dim", style: "font-size:24px;width:44px;cursor:default" }, [c])),
      H("div", { class: "x2-tile " + (ok ? "ok" : "sel"), style: "font-size:24px;width:44px;cursor:default" }, ["2"]),
      H("div", { class: "x2-tile " + (ok ? "ok" : "sel"), style: "font-size:24px;width:44px;cursor:default" }, [String(d)]),
    ]);
    const blocks = H("div", { class: "x2-row", style: "gap:6px;margin:8px 0" });
    for (let i = 0; i < q; i++) blocks.append(H("div", { style: "width:42px;height:36px;border-radius:8px;background:#2563eb;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center" }, ["4"]));
    if (r > 0) blocks.append(H("div", { style: "padding:0 12px;height:36px;border-radius:8px;background:#e11d48;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center" }, [`+${r}`]));
    canvas.append(digits, blocks, H("div", { style: "font-weight:800" }, [tex(`${tail} = ${q}\\times 4 + ${r}`)]));
    bannerSlot.replaceChildren(found.size === 3
      ? banner("done", "🎉 All 3 values collected!", [tex("20,\\; 24,\\; 28 \\text{ divide cleanly by } 4")], "0,\\; 4,\\; 8")
      : banner("wait", `Found: ${[...found].sort().join(", ") || "none"} — slide ▲ to collect all 3!`, null, null, progressDots(found.size, 3)));
  }
  aSl.on(render); render();
  return root;
}

/* ── Q22: Stained Card Mystery Explorer ── */
function q22() {
  const { root, stage } = shell("🃏 Mystery Card", "vio", [
    "Slide stained digit ", tex("\\star"), " and tap ", H("b", {}, ["1 card to drop"]),
    ". Hunt for the largest 4-digit multiple of ", tex("9"), "!",
  ]);
  const sSl = mkSlider("Stained ★", 0, 9, 5, 1, "");
  let dropIdx = 3, best = 0;
  const canvas = H("div", { class: "x2-canvas", style: "text-align:center" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, sSl.el, statsSlot, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const star = sSl.get(), deck = [2, 3, 5, 6, star];
    const row = H("div", { class: "x2-row", style: "margin-bottom:12px" });
    deck.forEach((v, i) => {
      const b = H("button", { class: "x2-tile" + (i === dropIdx ? " drop" : i === 4 ? " sel" : ""), style: "font-size:22px;width:62px;height:68px", type: "button" }, [i === 4 ? `★${v}` : String(v)]);
      b.onclick = () => { dropIdx = i; render(); };
      row.append(b);
    });
    const kept = deck.filter((_, i) => i !== dropIdx).sort((a, b) => b - a);
    const num = +kept.join(""), sum = kept.reduce((a, b) => a + b, 0), ok = sum % 9 === 0;
    if (ok && num > best) best = num;
    canvas.append(
      H("div", { style: "font-size:11.5px;font-weight:700;color:#64748b;margin-bottom:6px" }, ["Tap any card below to leave it out (dashed):"]),
      row,
      H("div", { style: `display:inline-block;padding:10px 26px;border-radius:12px;border:2.4px solid ${ok ? "#059669" : "#cbd5e1"};background:${ok ? "#d1fae5" : "#f8fafc"}` }, [
        H("div", { style: `font-size:30px;font-weight:800;letter-spacing:4px;color:${ok ? "#065f46" : "#0f172a"}` }, [String(num)]),
        H("div", { style: "font-size:12.5px;font-weight:700" }, [`Sum: ${kept.join("+")} = ${sum} → ${ok ? "÷9 ✓" : `rem ${sum % 9} ✗`}`]),
      ]),
    );
    statsSlot.replaceChildren(stat("Best Valid Found", best ? String(best) : "?", best === 8532 ? "em" : "blue"));
    bannerSlot.replaceChildren(best === 8532
      ? banner("done", "🎉 Record broken! Largest possible 4-digit multiple of 9:", [tex("\\{2,3,5,8\\} \\implies 8532")], "8532")
      : banner("wait", "Slide ★ and drop 1 card to beat 8000!", null, null));
  }
  sSl.on(render); render();
  return root;
}

/* ── Q25: 2D Constraint Matrix (18★■6 div by 4 AND 9) ── */
function q25() {
  const { root, stage } = shell("🧩 2D Digit Grid", "match", [
    "Tap every cell showing ", H("b", {}, ["0 (mod 9)"]), " in the odd ", tex("\\blacksquare"),
    " rows to collect all 6 pairs for ", tex("18\\star\\blacksquare 6"), "!",
  ]);
  const oddRows = [1, 3, 5, 7, 9];
  const valid = (sq, st) => (sq * 10 + 6) % 4 === 0 && (15 + sq + st) % 9 === 0;
  const hit = new Set();
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(canvas, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const tbl = H("table", { style: "width:100%;border-collapse:collapse;table-layout:fixed" });
    tbl.append(H("tr", {}, [H("th", { style: "width:48px;font-size:11px;color:#475569" }, ["■\\★"]), ...Array.from({ length: 10 }, (_, st) => H("th", { style: "font-size:12px;color:#475569;padding:4px 0" }, [String(st)]))]));
    for (const sq of oddRows) {
      const tr = H("tr", {}, [H("td", { style: "font-weight:800;font-size:13px;text-align:center;color:#0f172a" }, [`${sq}`])]);
      for (let st = 0; st <= 9; st++) {
        const key = `${sq},${st}`, ok = valid(sq, st), picked = hit.has(key);
        const b = H("button", { class: "x2-tile" + (picked ? (ok ? " ok" : " bad") : ""), style: "width:92%;height:30px;padding:0;min-width:0;font-size:12px", type: "button" }, [picked && ok ? "✓" : String((15 + sq + st) % 9)]);
        b.onclick = () => { hit.add(key); render(); };
        tr.append(H("td", { style: "padding:2px;text-align:center" }, [b]));
      }
      tbl.append(tr);
    }
    canvas.append(tbl);
    const cnt = [...hit].filter((k) => { const [a,b] = k.split(",").map(Number); return valid(a,b); }).length;
    bannerSlot.replaceChildren(cnt === 6
      ? banner("done", "🎉 All 6 valid (■, ★) pairs collected!", [tex("(1,2),(3,0),(3,9),(5,7),(7,5),(9,3)")], "6\\text{ pairs}")
      : banner("wait", "Tap every 0 cell on the grid!", null, null, progressDots(cnt, 6)));
  }
  render();
  return root;
}

/* ── Q32 (MC): Counterexample Lab with animated ratio bars ── */
function q32() {
  const { root, stage } = shell("⚗️ Counterexample Lab", "cut", [
    "Let ", tex("A = 3k,\\; B = 5m"), ". Slide ", tex("k, m"), " to ", H("b", {}, ["break Statement I"]),
    " and see which expressions ALWAYS divide by ", tex("45"), "!",
  ]);
  const kSl = mkSlider("k (A = 3k)", 1, 6, 3, 1, "");
  const mSl = mkSlider("m (B = 5m)", 1, 6, 1, 1, "");
  let broke = false;
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [kSl.el, mSl.el]), bannerSlot);

  function render() {
    canvas.replaceChildren();
    const k = kSl.get(), m = mSl.get(), A = 3 * k, B = 5 * m;
    if ((5 * A * B) % 45 !== 0) broke = true;
    for (const [lbl, val] of [["I.  5 × A × B", 5 * A * B], ["II.  15 × A", 15 * A], ["III.  18 × B", 18 * B]]) {
      const ok = val % 45 === 0, r = val % 45;
      canvas.append(H("div", { style: "margin-bottom:10px" }, [
        H("div", { class: "x2-between", style: "font-size:13.5px;font-weight:800;margin-bottom:4px" }, [
          H("span", {}, [lbl]),
          H("span", { style: `color:${ok ? "#059669" : "#e11d48"}` }, [`${val} ÷ 45 = ${Math.floor(val / 45)} R ${r} ${ok ? "✓" : "✗ BROKEN!"}`]),
        ]),
        H("div", { class: "x2-bar-track" }, [H("div", { class: "x2-bar-fill", style: `width:${ok ? 100 : (r / 45) * 100}%;background:${ok ? "#059669" : "#e11d48"}` })]),
      ]));
    }
    bannerSlot.replaceChildren(broke
      ? banner("done", "🎉 Counterexample caught! Only II & III always hold:", [tex("15(3k)=45k,\\; 18(5m)=90m")], "\\mathbf{C}")
      : banner("wait", "Try sliding k away from 3 (e.g. k = 1) to break Statement I!", null, null));
  }
  kSl.on(render); mSl.on(render); render();
  return root;
}

/* ── Q34 (MC): 180 & 270 Prime-Factor Lab ── */
function q34() {
  const { root, stage } = shell("🔬 Prime Factors", "lab", [
    "Visit all 3 tabs to verify Statements ", H("b", {}, ["I, II, and III"]), " for ", tex("180"), " and ", tex("270"), "!",
  ]);
  let mode = "pf"; const seen = new Set(["pf"]);
  const bar = segBar([["pf", "I. Prime Factors"], ["hcf", "II. H.C.F."], ["lcm", "III. L.C.M."]], "pf", (v) => { mode = v; seen.add(v); render(); });
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const grid = H("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px" });
    for (const [p, a, b] of [["Prime 2", "2^2", "2"], ["Prime 3", "3^2", "3^3"], ["Prime 5", "5", "5"]]) {
      const hiMin = mode === "hcf", hiMax = mode === "lcm";
      grid.append(H("div", { style: "border:1.6px solid #e2e8f0;border-radius:11px;padding:8px;text-align:center;background:#f8fafc" }, [
        H("div", { style: "font-size:11px;font-weight:800;color:#475569;margin-bottom:6px" }, [p]),
        H("div", { style: `padding:4px;border-radius:7px;background:${hiMax && p === "Prime 2" || hiMin && p === "Prime 3" || (hiMin||hiMax)&&p==="Prime 5" ? "#d1fae5" : "#fff"}` }, ["180: ", tex(a)]),
        H("div", { style: `padding:4px;border-radius:7px;margin-top:4px;background:${hiMin && p === "Prime 2" || hiMax && p === "Prime 3" || (hiMin||hiMax)&&p==="Prime 5" ? "#d1fae5" : "#fff"}` }, ["270: ", tex(b)]),
      ]));
    }
    canvas.append(grid, H("div", { style: "text-align:center;font-weight:800;color:#047857;font-size:14.5px" }, [
      mode === "pf" ? tex("I:\\; 180 = 2^2 \\times 3^2 \\times 5\\;\\checkmark")
        : mode === "hcf" ? tex("II:\\; \\text{H.C.F.} = 2 \\times 3^2 \\times 5 = 90\\;(\\div 9\\;\\checkmark)")
        : tex("III:\\; \\text{L.C.M.} = 2^2 \\times 3^3 \\times 5 = 540\\;\\checkmark"),
    ]));
    bannerSlot.replaceChildren(seen.size === 3
      ? banner("done", "🎉 All 3 statements verified TRUE!", [tex("\\text{I, II and III}")], "\\mathbf{D}")
      : banner("wait", "Tap all 3 tabs to verify every statement!", null, null, progressDots(seen.size, 3)));
  }
  render();
  return root;
}

export const WIDGETS = { q3, q4, q10, q11, q12, q16, q19, q22, q25, q32, q34 };
export const hasGraphic = (id) => id in WIDGETS;
export function mountGraphic(id, root) {
  const fn = WIDGETS[id]; if (!fn) return null;
  const el = fn(); if (el && root) root.append(el); return el;
}
