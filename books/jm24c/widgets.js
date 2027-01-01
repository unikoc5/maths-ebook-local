/**
 * Teacher-first concrete visual interactive tools for S3 JM24 (C) Number Systems (Denary & Binary).
 * Designed to replace hand-drawn place-value tables, binary bit lamps & division ladders:
 * - Interactive Place-Value & Binary Bit-Lamp Board (q1, q3, q4, q6, q7, q9, q13, q15, q19, q26, q28, q30, q32, q34, q37, q50)
 * - Animated Short-Division ÷2 Stepper with HK ellipsis (⋯) (q22, q24)
 * - Binary Power-Forge & Carry Splitter (q39, q43, q45, q51, q53)
 * - Base-2 vs Base-10 Value Gauge (q47)
 * - Challenge Q54 4-Bit Shift Conveyor (×16 = shift 4 bits!) (q54)
 * - Challenge Q55 All-1s Binary Marble Tower (q55)
 * 26 interactive tools, 100% English, 100% genuine LaTeX (tex()).
 */

import { S, H, tex } from "../../engine/widgets/kit.js";
import { shell, banner } from "../../engine/widgets/studio.js";

const SW = 660;

const SUP_MAP = {
  "-": "⁻", "−": "⁻", "+": "⁺", "(": "⁽", ")": "⁾", " ": " ",
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ", g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ",
  m: "ᵐ", n: "ⁿ", o: "ᵒ", p: "ᵖ", r: "ʳ", s: "ˢ", t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ", z: "ᶻ",
};
const sup = (s) => String(s).split("").map((c) => SUP_MAP[c] || c).join("");

const studioShell = ({ title, lead, controls = [], stage, footer }) => {
  const { root, stage: s } = shell(title, "lab", [lead]);
  for (const c of controls) if (c) s.append(c);
  if (stage) s.append(stage);
  if (footer) s.append(footer);
  return root;
};

const REV_SUP = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
  "⁻": "-", "⁺": "+", "ⁿ": "n", "ᵐ": "m", "ᵖ": "p", "ᵏ": "k", "ᵃ": "a", "ᵇ": "b", "ˣ": "x", "ʸ": "y",
};
const REV_SUB = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
};
const toAnsNode = (ans) => {
  if (ans == null) return null;
  if (typeof ans !== "string") return ans;
  const s = ans.trim();
  if (!s) return null;
  if (/[✓✗]|Agreed|Disagreed|Yes|No|zeros|&|Both|Valid/i.test(s)) {
    return H("span", { style: "font-weight:800" }, [s]);
  }
  const ltx = s
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵐᵖᵏᵃᵇˣʸ]+/g, (m) => "^{" + [...m].map((c) => REV_SUP[c] || c).join("") + "}")
    .replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, (m) => "_{" + [...m].map((c) => REV_SUB[c] || c).join("") + "}")
    .replace(/×/g, "\\times ")
    .replace(/−/g, "-")
    .replace(/÷/g, "\\div ")
    .replace(/⋯/g, "\\cdots ");
  return tex(ltx);
};
const doneBanner = (state, title, chain, ans) => banner(state, title, chain, toAnsNode(ans));

const mkSvg = (h = 232) => S("svg", { class: "x2-svg", viewBox: `0 0 ${SW} ${h}`, role: "img" });
const stxt = (svg, x, y, txt, opts = {}) => {
  const el = S("text", {
    x, y,
    "text-anchor": opts.anchor || "middle",
    "dominant-baseline": opts.base || "middle",
    "font-size": opts.size || 14,
    "font-weight": opts.weight || 800,
    fill: opts.fill || "#0f172a",
  });
  el.textContent = txt;
  svg.append(el);
  return el;
};
const pillBtn = (label, onClick, active = false) => {
  const b = H("button", { type: "button", class: `x2-btn${active ? " on" : ""}` }, [label]);
  b.onclick = onClick;
  return b;
};

/* ── 1. Interactive Place-Value & Binary Bit-Lamp Board ── */
function mountBitBoard(root, cfg) {
  // cfg: { base (10 or 2), maxPow, minPow, digits: {pow: digit}, highlightPow?, interactive? }
  const pows = [];
  for (let p = cfg.maxPow; p >= (cfg.minPow ?? 0); p--) pows.push(p);
  let state = {};
  pows.forEach((p) => { state[p] = cfg.digits[p] ?? 0; });
  let revealZeros = true;

  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bReset = pillBtn("Reset Question Digits", () => {
    pows.forEach((p) => { state[p] = cfg.digits[p] ?? 0; });
    render();
  });
  const bZero = pillBtn("Highlight 0 Placeholders", () => { revealZeros = !revealZeros; render(); });
  bar.append(bReset, bZero);
  if (cfg.base === 2) {
    bar.append(pillBtn("Toggle Bits (Click Any Card!)", () => {
      // Demo toggle lowest bit then explain clickability
      const p0 = pows[pows.length - 1];
      state[p0] = state[p0] ? 0 : 1;
      render();
    }));
  }
  const foot = H("div");

  function render() {
    bZero.classList.toggle("on", revealZeros);
    const svg = mkSvg(232);
    const n = pows.length;
    const hasDot = (cfg.minPow ?? 0) < 0;
    const dotW = hasDot ? 18 : 0;
    const gap = n >= 11 ? 3 : (n >= 8 ? 5 : 9);
    const cw = Math.min(72, (SW - 24 - dotW - (n - 1) * gap) / n);
    const totalW = n * cw + (n - 1) * gap + dotW;
    const x0 = (SW - totalW) / 2;

    S("rect", { x: 18, y: 8, width: 624, height: 30, rx: 8, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.2 }, svg);
    stxt(svg, 330, 23, cfg.topNote || `Base-${cfg.base} Place-Value Board — click any card to explore how digits weight each power!`, { size: 12, fill: "#1e3a8a" });

    let curX = x0;
    let totalVal = 0;
    const terms = [];

    pows.forEach((pw) => {
      if (pw === -1 && hasDot) {
        S("circle", { cx: curX + 6, cy: 112, r: 5, fill: "#e11d48" }, svg);
        stxt(svg, curX + 6, 62, "•", { size: 14, fill: "#e11d48" });
        curX += dotW;
      }
      const d = state[pw];
      const cx = curX + cw / 2;
      const isHl = cfg.highlightPow === pw;
      const isZero = d === 0;
      const fill = isHl ? "#ffe4e6" : isZero ? (revealZeros ? "#f1f5f9" : "#ffffff") : (cfg.base === 2 ? "#fef3c7" : "#eff6ff");
      const stroke = isHl ? "#e11d48" : isZero ? "#94a3b8" : (cfg.base === 2 ? "#d97706" : "#2563eb");

      // Power header pill
      stxt(svg, cx, 58, `${cfg.base}${sup(pw)}`, { size: n >= 11 ? 8.5 : (n >= 9 ? 9.5 : 11.5), fill: isHl ? "#be123c" : "#1d4ed8" });
      // Tactile clickable digit card
      const g = S("g", { style: "cursor:pointer" }, svg);
      S("rect", { x: curX, y: 74, width: cw, height: 68, rx: 10, fill, stroke, "stroke-width": isHl || !isZero ? 2.2 : 1.3 }, g);
      stxt(g, cx, 102, String(d), { size: n >= 11 ? 15 : (n >= 9 ? 17 : 22), fill: isZero ? "#94a3b8" : "#0f172a" });
      const valEach = Math.pow(cfg.base, pw);
      const valStr = pw >= 0 ? String(valEach) : `1/${Math.pow(cfg.base, -pw)}`;
      stxt(g, cx, 128, valStr, { size: n >= 11 ? 7.2 : (n >= 8 ? 8.5 : 10), fill: isZero ? "#94a3b8" : "#475569" });
      g.onclick = () => {
        state[pw] = cfg.base === 2 ? (state[pw] ? 0 : 1) : ((state[pw] + 1) % 10);
        render();
      };

      totalVal += d * valEach;
      terms.push(`${d}\\times ${cfg.base}^{${pw}}`);
      curX += cw + gap;
    });

    // Bottom readout
    const numStr = pows.map((pw) => (pw === -1 && hasDot ? "." : "") + state[pw]).join("");
    const cleanTotal = Number.isInteger(totalVal) ? String(totalVal) : String(+totalVal.toFixed(6));
    S("rect", { x: 20, y: 162, width: 620, height: 54, rx: 10, fill: "#ecfdf5", stroke: "#059669", "stroke-width": 1.6 }, svg);
    stxt(svg, 330, 180, `Number: ${numStr} (base ${cfg.base})   =   Denary Value: ${cleanTotal}`, { size: 14, fill: "#065f46" });
    stxt(svg, 330, 202, cfg.bottomNote || "Notice: NEVER drop 0 × baseᵏ terms when writing expanded form!", { size: 11.5, fill: "#047857" });

    stage.replaceChildren(svg);
    const matchesOrig = pows.every((p) => state[p] === (cfg.digits[p] ?? 0));
    foot.replaceChildren(
      matchesOrig
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex || terms.join(" + "))], cfg.ansText)
        : banner("wait", `Live sandbox mode (${numStr} base ${cfg.base} = ${cleanTotal} base 10) — click Reset to return to the question.`, [tex(terms.join(" + "))], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 2. Animated Short-Division ÷2 Stepper (q22, q24) ── */
function mountDiv2Stepper(root, cfg) {
  // Compute full division ladder for cfg.n
  const steps = [];
  let cur = cfg.n;
  while (cur >= 2) {
    steps.push({ q: Math.floor(cur / 2), r: cur % 2, prev: cur });
    cur = Math.floor(cur / 2);
  }
  let shown = 0; // 0..steps.length
  let swept = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bNext = pillBtn("÷ 2 Next Step", () => { if (shown < steps.length) shown++; else { shown = steps.length; swept = true; } render(); });
  const bSweep = pillBtn("Read Bottom → Top (↑)", () => { shown = steps.length; swept = !swept; render(); });
  const bReset = pillBtn("Reset", () => { shown = 0; swept = false; render(); });
  bar.append(bNext, bSweep, bReset);
  const foot = H("div");

  function render() {
    bSweep.classList.toggle("on", swept);
    const rowH = Math.min(26, 178 / (steps.length + 1));
    const svg = mkSvg(238);

    // Left panel: short-division ladder
    S("rect", { x: 18, y: 10, width: 320, height: 218, rx: 11, fill: "#ffffff", stroke: "#cbd5e1", "stroke-width": 1.5 }, svg);
    stxt(svg, 250, 26, "remainder", { size: 11.5, fill: "#e11d48" });

    // Top row: initial n
    const xDiv = 94, xQ = 148, xRem = 250;
    const y0 = 46;
    if (shown >= 1) {
      stxt(svg, xDiv - 22, y0, "2", { size: 14, fill: "#2563eb" });
      S("line", { x1: xDiv, y1: y0 - 11, x2: xDiv, y2: y0 + 11, stroke: "#0f172a", "stroke-width": 2 }, svg);
      S("line", { x1: xDiv, y1: y0 + 11, x2: xQ + 38, y2: y0 + 11, stroke: "#0f172a", "stroke-width": 2 }, svg);
    }
    stxt(svg, xQ, y0, String(cfg.n), { size: 15, fill: "#0f172a" });

    for (let i = 0; i < shown; i++) {
      const s = steps[i];
      const ry = y0 + (i + 1) * rowH;
      const isLast = i === steps.length - 1;
      if (!isLast && i + 1 < shown) {
        stxt(svg, xDiv - 22, ry, "2", { size: 14, fill: "#2563eb" });
        S("line", { x1: xDiv, y1: ry - 11, x2: xDiv, y2: ry + 11, stroke: "#0f172a", "stroke-width": 2 }, svg);
        S("line", { x1: xDiv, y1: ry + 11, x2: xQ + 38, y2: ry + 11, stroke: "#0f172a", "stroke-width": 2 }, svg);
      }
      stxt(svg, xQ, ry, String(s.q), { size: 15, fill: isLast && swept ? "#059669" : "#0f172a" });
      stxt(svg, 208, ry, "⋯", { size: 14, fill: "#64748b" });
      stxt(svg, xRem, ry, String(s.r), { size: 15, fill: swept ? "#059669" : "#e11d48" });
    }

    if (swept) {
      const yBot = y0 + steps.length * rowH;
      S("line", { x1: 296, y1: yBot, x2: 296, y2: y0 + rowH, stroke: "#059669", "stroke-width": 3.5 }, svg);
      S("polygon", { points: `296,${y0 + rowH - 8} 290,${y0 + rowH + 4} 302,${y0 + rowH + 4}`, fill: "#059669" }, svg);
    }

    // Right panel: collected bits readout
    S("rect", { x: 356, y: 10, width: 286, height: 218, rx: 11, fill: swept ? "#ecfdf5" : "#eff6ff", stroke: swept ? "#059669" : "#3b82f6", "stroke-width": 1.6 }, svg);
    stxt(svg, 499, 36, "HOW SHORT DIVISION WORKS", { size: 11.5, fill: "#1e3a8a" });
    if (shown === 0) {
      stxt(svg, 499, 108, `Click "÷ 2 Next Step" to divide ${cfg.n}`, { size: 13, fill: "#475569" });
    } else {
      const last = steps[shown - 1];
      stxt(svg, 499, 82, `Step ${shown}:  ${last.prev} ÷ 2 = ${last.q} ⋯ ${last.r}`, { size: 15, fill: "#0f172a" });
      stxt(svg, 499, 114, shown === steps.length ? "Quotient < 2 → STOP!" : "Quotient ≥ 2 → divide by 2 again!", { size: 12, fill: shown === steps.length ? "#059669" : "#2563eb" });
    }
    if (swept) {
      const bin = cfg.n.toString(2);
      S("rect", { x: 382, y: 146, width: 234, height: 52, rx: 10, fill: "#ffffff", stroke: "#059669", "stroke-width": 2 }, svg);
      stxt(svg, 499, 172, `${cfg.n}₁₀ = ${bin}₂`, { size: 18, fill: "#065f46" });
    }

    stage.replaceChildren(svg);
    const bin = cfg.n.toString(2);
    foot.replaceChildren(
      swept
        ? doneBanner("done", `Read last quotient (1) + remainders bottom-to-top:`, [tex(`${cfg.n}_{10} = ${bin}_2`)], `${bin}₂`)
        : banner("wait", `Completed ${shown}/${steps.length} divisions — keep dividing by 2 until quotient is 1, then read bottom-to-top!`, [tex(`${cfg.n}_{10}`)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 3. Binary Power-Forge & Carry Splitter (q39, q43, q45, q51, q53) ── */
function mountPowerForge(root, cfg) {
  let step = 0; // 0 = original terms, 1 = pure powers of 2, 2 = snapped onto bit board
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = [
    pillBtn("1. Original Expression", () => { step = 0; render(); }),
    pillBtn("2. Split into Pure Powers of 2", () => { step = 1; render(); }),
    pillBtn("3. Snap onto Binary Bit Board", () => { step = 2; render(); }),
  ];
  bar.append(...btns);
  const foot = H("div");

  function render() {
    btns.forEach((b, i) => b.classList.toggle("on", i === step));
    const svg = mkSvg(234);

    if (step < 2) {
      const items = cfg.splits;
      const cw = Math.min(194, (SW - 44 - (items.length - 1) * 14) / items.length);
      const rw = items.length * cw + (items.length - 1) * 14;
      const x0 = (SW - rw) / 2;
      stxt(svg, 330, 20, step === 0 ? "Convert every term into pure powers of 2 first!" : "Every term is now a pure power of 2!", { size: 13, fill: "#1e3a8a" });
      items.forEach((it, idx) => {
        const cx = x0 + idx * (cw + 14) + cw / 2;
        S("rect", { x: cx - cw / 2, y: 44, width: cw, height: 112, rx: 11, fill: step === 0 ? "#fffbeb" : "#eff6ff", stroke: step === 0 ? "#d97706" : "#2563eb", "stroke-width": 2 }, svg);
        stxt(svg, cx, 70, it.raw, { size: 15, fill: "#0f172a" });
        stxt(svg, cx, 102, step === 0 ? "↓" : it.mid, { size: 12.5, fill: "#64748b" });
        stxt(svg, cx, 134, step === 0 ? "click Step 2" : it.pure, { size: 14.5, fill: step === 0 ? "#94a3b8" : "#1d4ed8" });
      });
      S("rect", { x: 24, y: 174, width: 612, height: 40, rx: 9, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.3 }, svg);
      stxt(svg, 330, 194, step === 0 ? cfg.tip0 : cfg.tip1, { size: 12.5, fill: "#334155" });
    } else {
      // Draw binary bit board!
      const pows = [];
      for (let p = cfg.maxPow; p >= (cfg.minPow ?? 0); p--) pows.push(p);
      const hasDot = (cfg.minPow ?? 0) < 0;
      const dotW = hasDot ? 16 : 0;
      const n = pows.length;
      const gap = n >= 10 ? 4 : 6;
      const cw = Math.min(54, (SW - 36 - dotW - (n - 1) * gap) / n);
      const totalW = n * cw + (n - 1) * gap + dotW;
      let curX = (SW - totalW) / 2;
      const active = new Set(cfg.activePows);

      stxt(svg, 330, 22, "Gold cards = 1 (active powers of 2); Grey cards = 0 (missing powers!)", { size: 12.5, fill: "#065f46" });
      pows.forEach((pw) => {
        if (pw === -1 && hasDot) {
          S("circle", { cx: curX + 6, cy: 108, r: 4.5, fill: "#e11d48" }, svg);
          curX += dotW;
        }
        const cx = curX + cw / 2;
        const on = active.has(pw);
        stxt(svg, cx, 58, `2${sup(pw)}`, { size: n >= 10 ? 8.5 : 10.5, fill: on ? "#b45309" : "#94a3b8" });
        S("rect", { x: curX, y: 74, width: cw, height: 64, rx: 8, fill: on ? "#fef3c7" : "#f1f5f9", stroke: on ? "#d97706" : "#cbd5e1", "stroke-width": on ? 2.2 : 1.2 }, svg);
        stxt(svg, cx, 106, on ? "1" : "0", { size: n >= 10 ? 15 : 19, fill: on ? "#92400e" : "#94a3b8" });
        curX += cw + gap;
      });
      S("rect", { x: 24, y: 162, width: 612, height: 52, rx: 10, fill: "#ecfdf5", stroke: "#059669", "stroke-width": 1.8 }, svg);
      stxt(svg, 330, 188, `Binary Result:  ${cfg.ansText}`, { size: 18, fill: "#065f46" });
    }

    stage.replaceChildren(svg);
    foot.replaceChildren(
      step === 2
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", step === 0 ? cfg.tip0 : cfg.tip1, [tex(step === 0 ? cfg.tex0 : cfg.tex1)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 4. Q47 Base-2 vs Base-10 Comparison Number Line ── */
function mountQ47Compare(root) {
  let converted = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const b1 = pillBtn("Convert Binary → Denary & Plot!", () => { converted = !converted; render(); });
  bar.append(b1);
  const foot = H("div");

  function render() {
    b1.classList.toggle("on", converted);
    const svg = mkSvg(224);
    const items = [
      { raw: "11110₂", dec: 30, exp: "16 + 8 + 4 + 2 = 30", col: "#f59e0b" },
      { raw: "32₁₀", dec: 32, exp: "already denary = 32", col: "#2563eb" },
      { raw: "100010₂", dec: 34, exp: "32 + 2 = 34", col: "#059669" },
    ];
    items.forEach((it, i) => {
      const x = 32 + i * 204;
      S("rect", { x, y: 16, width: 188, height: 74, rx: 10, fill: "#f8fafc", stroke: it.col, "stroke-width": 2 }, svg);
      stxt(svg, x + 94, 40, it.raw, { size: 17, fill: "#0f172a" });
      stxt(svg, x + 94, 68, converted ? it.exp : "Click Convert above!", { size: 11.5, fill: converted ? it.col : "#94a3b8" });
    });

    // Number line 28..36
    const yL = 160;
    S("line", { x1: 60, y1: yL, x2: 600, y2: yL, stroke: "#334155", "stroke-width": 2.6 }, svg);
    for (let v = 28; v <= 36; v += 2) {
      const px = 60 + ((v - 28) / 8) * 540;
      S("line", { x1: px, y1: yL - 7, x2: px, y2: yL + 7, stroke: "#64748b", "stroke-width": 1.6 }, svg);
      stxt(svg, px, yL + 22, String(v), { size: 12, fill: "#64748b" });
    }
    if (converted) {
      items.forEach((it) => {
        const px = 60 + ((it.dec - 28) / 8) * 540;
        S("circle", { cx: px, cy: yL, r: 9, fill: it.col, stroke: "#fff", "stroke-width": 2 }, svg);
        stxt(svg, px, yL - 22, `${it.raw} (${it.dec})`, { size: 12, fill: it.col });
      });
    }

    stage.replaceChildren(svg);
    foot.replaceChildren(
      converted
        ? doneBanner("done", "Ascending order (smallest → largest):", [tex("30_{10} < 32_{10} < 34_{10} \\implies 11110_2 < 32_{10} < 100010_2")], "11110₂ < 32₁₀ < 100010₂")
        : banner("wait", "Never compare binary & denary by eye — convert all into base 10 first!", [tex("32_{10},\\; 100010_2,\\; 11110_2")], null)
    );
  }
  render();
  return studioShell({ title: "Q47: Binary vs Denary Number-Line Comparator", lead: "Convert binary values to base 10 and plot them on one ruler.", controls: [bar], stage, footer: foot });
}

/* ── 5. Q54 Challenge: 4-Bit Shift Conveyor (×16 = ×2^4) ── */
function mountQ54ShiftConveyor(root) {
  let shifted = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const b1 = pillBtn("Shift ×16² (← 8 bits) & ×16¹ (← 4 bits)!", () => { shifted = !shifted; render(); });
  bar.append(b1);
  const foot = H("div");

  function render() {
    b1.classList.toggle("on", shifted);
    const svg = mkSvg(238);
    const cw = 34, gap = 3, x0 = (SW - (16 * cw + 15 * gap)) / 2;

    stxt(svg, 330, 18, shifted ? "×16² = ×2⁸ shifts 8 bits LEFT; ×16¹ = ×2⁴ shifts 4 bits LEFT — ZERO carries!" : "16 = 2⁴! Watch how multiplying by 16 just slides bits 4 slots left!", { size: 12, fill: "#1e3a8a" });

    // Row 1: 245 * 2^8
    const b245 = "11110101";
    const b42 = "101010";
    const r1Bits = shifted ? (b245 + "00000000") : ("00000000" + b245);
    const r2Bits = shifted ? ("000000" + b42 + "0000") : ("0000000000" + b42);
    const sumBits = "1111011110100000";

    const drawTape = (y, bits, label, col, bg) => {
      stxt(svg, 20, y - 14, label, { anchor: "start", size: 10.5, fill: col });
      for (let i = 0; i < 16; i++) {
        const bx = x0 + i * (cw + gap);
        const on = bits[i] === "1";
        S("rect", { x: bx, y, width: cw, height: 28, rx: 5, fill: on ? bg : "#f8fafc", stroke: on ? col : "#e2e8f0", "stroke-width": on ? 1.8 : 1 }, svg);
        stxt(svg, bx + cw / 2, y + 14, bits[i], { size: 13, fill: on ? col : "#94a3b8" });
      }
    };

    drawTape(52, r1Bits, shifted ? "245 × 16² = 11110101₂ × 2⁸ (shifted left 8!)" : "245₁₀ = 11110101₂ (unshifted)", "#2563eb", "#dbeafe");
    drawTape(112, r2Bits, shifted ? "+ 42 × 16¹ = 101010₂ × 2⁴ (shifted left 4!)" : "42₁₀ = 101010₂ (unshifted)", "#d97706", "#fef3c7");
    if (shifted) {
      drawTape(174, sumBits, "TOTAL = 1111011110100000₂ (1s sit in completely separate columns!)", "#059669", "#d1fae5");
    }

    stage.replaceChildren(svg);
    foot.replaceChildren(
      shifted
        ? doneBanner("done", "Instant 16-bit binary sum without converting to denary!", [tex("245\\times 16^2 + 42\\times 16^1 = 1111011110100000_2")], "1111011110100000₂")
        : banner("wait", "Click the Shift button to see WHY 245×16² + 42×16¹ aligns so cleanly in binary!", [tex("16^2 = 2^8,\\; 16^1 = 2^4")], null)
    );
  }
  render();
  return studioShell({ title: "Q54: ×16 = 4-Bit Binary Shift Conveyor", lead: "See why multiplying by 16ᵏ just slides binary blocks by 4k positions.", controls: [bar], stage, footer: foot });
}

/* ── 6. Q55 Challenge: All-1s Binary Marble Tower ── */
function mountQ55MarbleTower(root) {
  let k = 1; // number of 1-bits (1..6)
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bAdd = pillBtn("Append Another 1-Bit (+1 bit)", () => { k = k < 6 ? k + 1 : 1; render(); });
  const bHit = pillBtn("Jump to First Multiple of 9", () => { k = 6; render(); });
  bar.append(bAdd, bHit);
  const foot = H("div");

  function render() {
    const svg = mkSvg(236);
    stxt(svg, 330, 18, "David = 8n, Alice = n → Total = 9n (MUST be divisible by 9 AND all 1s in binary!)", { size: 12, fill: "#1e3a8a" });

    for (let i = 1; i <= k; i++) {
      const bin = "1".repeat(i);
      const val = (1 << i) - 1;
      const ok = val % 9 === 0;
      const y = 36 + (i - 1) * 31;
      S("rect", { x: 28, y, width: 132, height: 26, rx: 6, fill: ok ? "#d1fae5" : "#eff6ff", stroke: ok ? "#059669" : "#3b82f6", "stroke-width": ok ? 2.2 : 1.4 }, svg);
      stxt(svg, 94, y + 13, `${bin}₂`, { size: 13, fill: ok ? "#065f46" : "#1e3a8a" });
      S("rect", { x: 174, y, width: 170, height: 26, rx: 6, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.2 }, svg);
      stxt(svg, 259, y + 13, `= 2${sup(i)} − 1 = ${val}`, { size: 12.5, fill: "#0f172a" });
      S("rect", { x: 358, y, width: 274, height: 26, rx: 6, fill: ok ? "#d1fae5" : "#fff1f2", stroke: ok ? "#059669" : "#fda4af", "stroke-width": ok ? 2 : 1.2 }, svg);
      stxt(svg, 495, y + 13, ok ? `${val} ÷ 9 = 7 ✓  (Alice = 7, David = 56!)` : `${val} ÷ 9 = ${Math.floor(val / 9)} ⋯ ${val % 9}  (not ÷ 9)`, { size: 12, fill: ok ? "#065f46" : "#be123c" });
    }

    stage.replaceChildren(svg);
    const val = (1 << k) - 1;
    foot.replaceChildren(
      val % 9 === 0
        ? doneBanner("done", "63 = 111111₂ is the smallest all-1s binary multiple of 9!", [tex("9n = 63 \\implies n = 7 \\implies \\text{David} = 8\\times 7 = 56")], "56 marbles")
        : banner("wait", `Tested ${k} ones (${"1".repeat(k)}₂ = ${val}, remainder ${val % 9}) — keep adding 1-bits until divisible by 9!`, [tex(`\\text{Total} = 9n`)], null)
    );
  }
  render();
  return studioShell({ title: "Q55: All-1s Binary Multiple-of-9 Hunter", lead: "Test 1₂, 11₂, 111₂... until the total splits cleanly into Alice (n) + David (8n).", controls: [bar], stage, footer: foot });
}

/* ── Registry of all 26 JM24 (C) visual labs ── */
const LABS = {
  q1: (r) => mountBitBoard(r, {
    title: "Q1: Denary Place-Value Board (3187₁₀)", lead: "Click any digit card to explore denary place values 10³ down to 10⁰.",
    base: 10, maxPow: 3, minPow: 0, digits: { 3: 3, 2: 1, 1: 8, 0: 7 },
    doneTitle: "Expanded form of 3187₁₀:", ansText: "3×10³+1×10²+8×10¹+7×10⁰",
  }),
  q3: (r) => mountBitBoard(r, {
    title: "Q3: Keep the 0 Placeholder! (20 694₁₀)", lead: "Notice the 0 in the 10³ slot MUST stay in expanded form!",
    base: 10, maxPow: 4, minPow: 0, digits: { 4: 2, 3: 0, 2: 6, 1: 9, 0: 4 }, highlightPow: 3,
    doneTitle: "(b) 20 694₁₀ keeps 0 × 10³:", ansText: "2×10⁴+0×10³+6×10²+9×10¹+4×10⁰",
  }),
  q4: (r) => mountBitBoard(r, {
    title: "Q4: Binary Place-Value Lamp Board (1110₂)", lead: "Click any lamp card to toggle 0 ↔ 1 and see powers of 2!",
    base: 2, maxPow: 3, minPow: 0, digits: { 3: 1, 2: 1, 1: 1, 0: 0 }, highlightPow: 0,
    doneTitle: "Expanded form of 1110₂ (= 14₁₀):", ansText: "1×2³+1×2²+1×2¹+0×2⁰",
  }),
  q6: (r) => mountBitBoard(r, {
    title: "Q6: Binary Expanded Form with 0s (100010₂)", lead: "Toggle lamps to see why every missing power keeps 0 × 2ᵏ.",
    base: 2, maxPow: 5, minPow: 0, digits: { 5: 1, 4: 0, 3: 0, 2: 0, 1: 1, 0: 0 },
    doneTitle: "(b) 100010₂ (= 34₁₀):", ansText: "1×2⁵+0×2⁴+0×2³+0×2²+1×2¹+0×2⁰",
  }),
  q7: (r) => mountBitBoard(r, {
    title: "Q7: Expanded Form → Denary (3912₁₀)", lead: "Match each power of 10 to its column to read the denary number.",
    base: 10, maxPow: 3, minPow: 0, digits: { 3: 3, 2: 9, 1: 1, 0: 2 },
    doneTitle: "Read straight off the columns:", doneTex: "3\\times 10^3 + 9\\times 10^2 + 1\\times 10^1 + 2\\times 10^0 = 3912_{10}", ansText: "3912₁₀",
  }),
  q9: (r) => mountBitBoard(r, {
    title: "Q9: Spot the Missing Powers! (800 760₁₀)", lead: "10⁴, 10³ and 10⁰ are missing → fill them with 0s so digits don't collapse!",
    base: 10, maxPow: 5, minPow: 0, digits: { 5: 8, 4: 0, 3: 0, 2: 7, 1: 6, 0: 0 },
    doneTitle: "Fill missing powers with 0 → 800 760₁₀:", doneTex: "8\\times 10^5+0\\times 10^4+0\\times 10^3+7\\times 10^2+6\\times 10^1+0\\times 10^0 = 800\\,760_{10}", ansText: "800 760₁₀",
  }),
  q13: (r) => mountBitBoard(r, {
    title: "Q13: All Lamps ON! (1111₂)", lead: "2³ + 2² + 2¹ + 2⁰ lights all 4 binary lamps → 1111₂.",
    base: 2, maxPow: 3, minPow: 0, digits: { 3: 1, 2: 1, 1: 1, 0: 1 },
    doneTitle: "All 4 bit slots ON:", doneTex: "1\\times 2^3+1\\times 2^2+1\\times 2^1+1\\times 2^0 = 1111_2", ansText: "1111₂",
  }),
  q15: (r) => mountBitBoard(r, {
    title: "Q15: Missing Binary Powers = 0! (100110₂)", lead: "Only 2⁵, 2² and 2¹ are ON; 2⁴, 2³, 2⁰ stay OFF (0)!",
    base: 2, maxPow: 5, minPow: 0, digits: { 5: 1, 4: 0, 3: 0, 2: 1, 1: 1, 0: 0 },
    doneTitle: "Read ON/OFF lamps left to right:", doneTex: "1\\times 2^5+0\\times 2^4+0\\times 2^3+1\\times 2^2+1\\times 2^1+0\\times 2^0 = 100110_2", ansText: "100110₂",
  }),
  q19: (r) => mountBitBoard(r, {
    title: "Q19: Binary Lamps → Denary Sum (110₂ = 6₁₀)", lead: "Add the weights of ONLY the lit lamps (4 + 2 = 6)!",
    base: 2, maxPow: 2, minPow: 0, digits: { 2: 1, 1: 1, 0: 0 },
    doneTitle: "Sum of lit bit weights:", doneTex: "1\\times 2^2 + 1\\times 2^1 + 0\\times 2^0 = 4 + 2 + 0 = 6_{10}", ansText: "6₁₀",
  }),
  q22: (r) => mountDiv2Stepper(r, { title: "Q22: Short Division ÷2 Stepper (19₁₀ → 10011₂)", lead: "Step through every ÷2 division and sweep remainders bottom-to-top!", n: 19 }),
  q24: (r) => mountDiv2Stepper(r, { title: "Q24: Short Division ÷2 Stepper (192₁₀ → 11000000₂)", lead: "Notice six trailing 0 remainders because 192 = 3 × 64 = 11₂ × 2⁶!", n: 192 }),
  q26: (r) => mountBitBoard(r, {
    title: "Q26: Decimal Place Value Spotlight (648.32₁₀)", lead: "Digits right of the decimal point have NEGATIVE powers: 10⁻¹, 10⁻²!",
    base: 10, maxPow: 2, minPow: -2, digits: { 2: 6, 1: 4, 0: 8, "-1": 3, "-2": 2 }, highlightPow: -1,
    topNote: "Red card = underlined digit '3' → first slot after decimal point = 10⁻¹!",
    doneTitle: "Place value of underlined 3:", doneTex: "10^{-1}", ansText: "10⁻¹",
  }),
  q28: (r) => mountBitBoard(r, {
    title: "Q28: Binary Point Spotlight (11000.01₂)", lead: "Right of the binary point: 2⁻¹ (= 1/2), 2⁻² (= 1/4)!",
    base: 2, maxPow: 4, minPow: -2, digits: { 4: 1, 3: 1, 2: 0, 1: 0, 0: 0, "-1": 0, "-2": 1 }, highlightPow: -2,
    topNote: "Red card = underlined '1' → second slot after binary point = 2⁻²!",
    doneTitle: "Place value of underlined 1:", doneTex: "2^{-2}", ansText: "2⁻²",
  }),
  q30: (r) => mountBitBoard(r, {
    title: "Q30: Decimal Expanded Form (17.061₁₀)", lead: "Watch powers step smoothly across the decimal point: 10¹, 10⁰ • 10⁻¹, 10⁻², 10⁻³.",
    base: 10, maxPow: 1, minPow: -3, digits: { 1: 1, 0: 7, "-1": 0, "-2": 6, "-3": 1 }, highlightPow: -1,
    doneTitle: "Include 0 × 10⁻¹ right after the dot:", ansText: "1×10¹+7×10⁰+0×10⁻¹+6×10⁻²+1×10⁻³",
  }),
  q32: (r) => mountBitBoard(r, {
    title: "Q32: Binary Decimal Expanded Form (11011.01₂)", lead: "Powers step from 2⁴ down to 2⁰, then 2⁻¹, 2⁻² after the point!",
    base: 2, maxPow: 4, minPow: -2, digits: { 4: 1, 3: 1, 2: 0, 1: 1, 0: 1, "-1": 0, "-2": 1 },
    doneTitle: "Expanded form of 11011.01₂:", ansText: "1×2⁴+1×2³+0×2²+1×2¹+1×2⁰+0×2⁻¹+1×2⁻²",
  }),
  q34: (r) => mountBitBoard(r, {
    title: "Q34: Negative Powers → Decimal Denary (796.32₁₀)", lead: "Place each coefficient in its exact column across the decimal point.",
    base: 10, maxPow: 2, minPow: -2, digits: { 2: 7, 1: 9, 0: 6, "-1": 3, "-2": 2 },
    doneTitle: "Read straight off the board:", doneTex: "7\\times 10^2+9\\times 10^1+6\\times 10^0+3\\times 10^{-1}+2\\times 10^{-2} = 796.32_{10}", ansText: "796.32₁₀",
  }),
  q37: (r) => mountBitBoard(r, {
    title: "Q37: Binary Point + Missing 2⁰ Slot (10.11₂)", lead: "2¹ is ON, 2⁰ is MISSING (0!), and 2⁻¹, 2⁻² are ON → 10.11₂!",
    base: 2, maxPow: 1, minPow: -2, digits: { 1: 1, 0: 0, "-1": 1, "-2": 1 }, highlightPow: 0,
    doneTitle: "Don't miss the 0 in the 2⁰ slot!", doneTex: "1\\times 2^1+0\\times 2^0+1\\times 2^{-1}+1\\times 2^{-2} = 10.11_2", ansText: "10.11₂",
  }),
  q39: (r) => mountPowerForge(r, {
    title: "Q39: Split 3 = 2 + 1 Into Powers of 2", lead: "Rewrite 3 = 2¹ + 2⁰, then snap all active powers onto the 8-bit board!",
    maxPow: 7, minPow: 0, activePows: [7, 4, 1, 0],
    splits: [{ raw: "2⁷", mid: "already pure", pure: "2⁷" }, { raw: "2⁴", mid: "already pure", pure: "2⁴" }, { raw: "3", mid: "2 + 1", pure: "2¹ + 2⁰" }],
    tip0: "3 is not a single power of 2 — split it as 2 + 1 = 2¹ + 2⁰!", tip1: "Active slots: 2⁷, 2⁴, 2¹, 2⁰ — all other slots get 0!",
    tex0: "2^7 + 2^4 + 3", tex1: "2^7 + 2^4 + 2^1 + 2^0", doneTitle: "8-bit binary result:", doneTex: "10010011_2", ansText: "10010011₂",
  }),
  q43: (r) => mountPowerForge(r, {
    title: "Q43: Convert Base 4 → Base 2 (4 = 2²)", lead: "Turn 4², 4³, 4⁴ into 2⁴, 2⁶, 2⁸ and snap onto the 9-bit board!",
    maxPow: 8, minPow: 0, activePows: [8, 6, 4],
    splits: [{ raw: "4²", mid: "(2²)²", pure: "2⁴" }, { raw: "4³", mid: "(2²)³", pure: "2⁶" }, { raw: "4⁴", mid: "(2²)⁴", pure: "2⁸" }],
    tip0: "Base 4 is 2² — double every exponent to switch to base 2!", tip1: "Active slots: 2⁸, 2⁶, 2⁴ (don't forget the 4 trailing zeros!).",
    tex0: "4^2 + 4^3 + 4^4", tex1: "2^8 + 2^6 + 2^4", doneTitle: "9-bit binary result:", doneTex: "101010000_2", ansText: "101010000₂",
  }),
  q45: (r) => mountPowerForge(r, {
    title: "Q45: Convert 16 & 4 to Base 2 with Negative Powers", lead: "16×2⁻¹ = 2⁴×2⁻¹ = 2³; 4×2⁻² = 2²×2⁻² = 2⁰; plus 2⁻³!",
    maxPow: 3, minPow: -3, activePows: [3, 0, -3],
    splits: [{ raw: "16 × 2⁻¹", mid: "2⁴ × 2⁻¹", pure: "2³" }, { raw: "4 × 2⁻²", mid: "2² × 2⁻²", pure: "2⁰" }, { raw: "2⁻³", mid: "already pure", pure: "2⁻³" }],
    tip0: "Unmask 16 = 2⁴ and 4 = 2², then add exponents!", tip1: "Active slots: 2³, 2⁰, 2⁻³ → 1001.001₂!",
    tex0: "16\\times 2^{-1} + 4\\times 2^{-2} + 2^{-3}", tex1: "2^3 + 2^0 + 2^{-3}", doneTitle: "Binary decimal result:", doneTex: "1001.001_2", ansText: "1001.001₂",
  }),
  q47: mountQ47Compare,
  q50: (r) => mountBitBoard(r, {
    title: "Q50: Count Bit Positions Carefully (1000000010101₂)", lead: "Leading '1' sits at 2¹² (count 12 digits after it — NOT 13!), tail 10101₂ = 21!",
    base: 2, maxPow: 12, minPow: 0, digits: { 12: 1, 11: 0, 10: 0, 9: 0, 8: 0, 7: 0, 6: 0, 5: 0, 4: 1, 3: 0, 2: 1, 1: 0, 0: 1 }, highlightPow: 12,
    topNote: "13 digits total → highest power is 2¹³⁻¹ = 2¹² (NOT 2¹¹ or 2¹³)!",
    doneTitle: "Option C: 2¹² + 16 + 4 + 1 = 2¹² + 21:", doneTex: "1\\times 2^{12} + 1\\times 2^4 + 1\\times 2^2 + 1\\times 2^0 = 2^{12} + 21", ansText: "C (2¹² + 21)",
  }),
  q51: (r) => mountPowerForge(r, {
    title: "Q51: Split 13 & Snap (MC Option C)", lead: "Split 13 = 8 + 4 + 1 = 2³ + 2² + 2⁰, then light 6 lamps on the 10-bit board!",
    maxPow: 9, minPow: 0, activePows: [9, 6, 5, 3, 2, 0],
    splits: [{ raw: "13", mid: "8 + 4 + 1", pure: "2³ + 2² + 2⁰" }, { raw: "2⁵ + 2⁶", mid: "pure powers", pure: "2⁶ + 2⁵" }, { raw: "2⁹", mid: "highest bit!", pure: "2⁹" }],
    tip0: "Highest power is 2⁹ → binary number has 9 + 1 = 10 digits!", tip1: "Active bits: 9, 6, 5, 3, 2, 0 → 1001101101₂ (Option C)!",
    tex0: "13 + 2^5 + 2^6 + 2^9", tex1: "2^9 + 2^6 + 2^5 + 2^3 + 2^2 + 2^0", doneTitle: "Option C:", doneTex: "1001101101_2", ansText: "C (1001101101₂)",
  }),
  q53: (r) => mountPowerForge(r, {
    title: "Q53: Split Non-Binary Coefficients (MC Option A)", lead: "Split 5 = 4 + 1, rewrite 8 = 2³, combine 5 − 1 = 4 = 2²!",
    maxPow: 11, minPow: 0, activePows: [11, 10, 9, 7],
    splits: [{ raw: "5 × 2⁹", mid: "(4+1)×2⁹", pure: "2¹¹ + 2⁹" }, { raw: "8 × 2⁷", mid: "2³ × 2⁷", pure: "2¹⁰" }, { raw: "5×2⁵ − 2⁵", mid: "4 × 2⁵ = 2²×2⁵", pure: "2⁷" }],
    tip0: "Binary digits can ONLY be 0 or 1 — break 5, 8, and (5−1) into powers of 2!", tip1: "Active bits: 11, 10, 9, 7 → 111010000000₂ (Option A)!",
    tex0: "5\\times 2^9 + 8\\times 2^7 + 5\\times 2^5 - 2^5", tex1: "2^{11} + 2^{10} + 2^9 + 2^7", doneTitle: "Option A:", doneTex: "111010000000_2", ansText: "A (111010000000₂)",
  }),
  q54: mountQ54ShiftConveyor,
  q55: mountQ55MarbleTower,
};

export function hasGraphic(id) {
  return Boolean(LABS[id]);
}

export function mountGraphic(id, root, part) {
  root.replaceChildren();
  const fn = LABS[id];
  if (fn) root.append(fn(root, part));
}
