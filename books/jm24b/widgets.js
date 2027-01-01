/**
 * Teacher-first concrete visual interactive tools for S3 JM24 (B) Scientific Notation.
 * Designed to replace hand-drawn whiteboard hops, exponent alignments & scale comparisons:
 * - Live Decimal-Point Hopper (q1, q3, q5, q9, q11, q14, q17, q19)
 * - Mantissa & Power Split-Lane Machine (q20, q22, q34, q42)
 * - Same-Power Alignment Dock (q24, q26, q36)
 * - Casio EXP Keypress Simulator (q30, q31, q40, q41)
 * - Unit Bridge, Multi-Card Sorter, Reservoir/Atom Comparators & Make-a-Ten Zipper (q32, q44, q46, q47, q49, q50, q51)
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

/* ── 1. Live Decimal-Point Hopper (q1, q3, q5, q9, q11, q14, q17, q19) ── */
function mountDecimalHopper(root, cfg) {
  // digits array, dotPos = index AFTER which decimal sits (1..digits.length)
  let pos = cfg.startPos;
  let rounded = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bL = pillBtn("← Hop Left (+1 to power)", () => { if (pos > 1) { pos--; render(); } });
  const bR = pillBtn("Hop Right (−1 to power) →", () => { if (pos < cfg.digits.length) { pos++; render(); } });
  const bSnap = pillBtn(cfg.snapLabel || "Snap to Standard Form", () => { pos = cfg.targetPos; render(); });
  bar.append(bL, bR, bSnap);
  let bRound = null;
  if (cfg.round3) {
    bRound = pillBtn("Round to 3 sig. fig.", () => { pos = cfg.targetPos; rounded = !rounded; render(); });
    bar.append(bRound);
  }
  const foot = H("div");

  function render() {
    if (bRound) bRound.classList.toggle("on", rounded);
    const svg = mkSvg(232);
    const digs = cfg.digits;
    const n = digs.length;
    const signOff = cfg.neg ? 34 : 0;
    const cw = Math.min(44, (SW - 64 - signOff) / n);
    const gap = 5;
    const totalW = signOff + n * cw + (n - 1) * gap;
    const x0 = (SW - totalW) / 2;
    const ty = 104;

    const shift = cfg.startPos - pos; // positive = hopped left (+power), negative = hopped right (-power)
    const exp = cfg.baseExp + shift;
    const atTarget = pos === cfg.targetPos;

    // Header rule
    S("rect", { x: 18, y: 10, width: 624, height: 32, rx: 8, fill: atTarget ? "#ecfdf5" : "#f8fafc", stroke: atTarget ? "#10b981" : "#cbd5e1", "stroke-width": 1.4 }, svg);
    stxt(svg, 330, 26, atTarget ? cfg.hitBanner : "Hop the red decimal point until 1 ≤ |a| < 10 (or target form)!", { size: 12.5, fill: atTarget ? "#065f46" : "#334155" });

    // Minus badge parked safely outside
    if (cfg.neg) {
      S("rect", { x: x0, y: ty - 24, width: 28, height: 48, rx: 7, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 1.8 }, svg);
      stxt(svg, x0 + 14, ty, "−", { size: 22, fill: "#be123c" });
    }

    const dx0 = x0 + signOff;
    const slotX = (k) => dx0 + k * (cw + gap) - gap / 2; // decimal boundary k (0..n)

    // Draw digit tiles
    digs.forEach((d, i) => {
      const cx = dx0 + i * (cw + gap) + cw / 2;
      const isFirstNonZero = i === cfg.firstNonZeroIdx;
      const isRoundCut = cfg.round3 && rounded && i === cfg.firstNonZeroIdx + 3;
      const fill = isRoundCut ? "#ffe4e6" : isFirstNonZero && atTarget ? "#fef3c7" : "#ffffff";
      const stroke = isRoundCut ? "#e11d48" : isFirstNonZero ? "#d97706" : "#cbd5e1";
      S("rect", { x: cx - cw / 2, y: ty - 24, width: cw, height: 48, rx: 8, fill, stroke, "stroke-width": isFirstNonZero || isRoundCut ? 2.2 : 1.4 }, svg);
      stxt(svg, cx, ty, d, { size: cw < 36 ? 15 : 19, fill: "#0f172a" });
    });

    // Draw curved hop arcs from startPos to current pos!
    const stepsCount = Math.abs(pos - cfg.startPos);
    const dir = pos > cfg.startPos ? 1 : -1;
    for (let s = 0; s < stepsCount; s++) {
      const a = slotX(cfg.startPos + s * dir);
      const b = slotX(cfg.startPos + (s + 1) * dir);
      const mx = (a + b) / 2;
      S("path", { d: `M ${a} ${ty + 28} Q ${mx} ${ty + 52} ${b} ${ty + 28}`, fill: "none", stroke: dir < 0 ? "#2563eb" : "#e11d48", "stroke-width": 2.2 }, svg);
    }

    // Glowing current decimal dot
    const dotX = slotX(pos);
    S("circle", { cx: dotX, cy: ty + 20, r: 7, fill: "#e11d48", stroke: "#ffffff", "stroke-width": 2 }, svg);
    // Ghost start dot
    if (pos !== cfg.startPos) {
      S("circle", { cx: slotX(cfg.startPos), cy: ty + 20, r: 4.5, fill: "#94a3b8" }, svg);
    }

    // Live readout bar at bottom
    const leftStr = digs.slice(0, pos).join("").replace(/^0+(?=\d)/, "") || "0";
    const rightStr = digs.slice(pos).join("").replace(/0+$/, "");
    const mantissa = (cfg.neg ? "-" : "") + leftStr + (rightStr ? "." + rightStr : "");
    S("rect", { x: 24, y: 168, width: 612, height: 48, rx: 10, fill: atTarget ? "#ecfdf5" : "#eff6ff", stroke: atTarget ? "#059669" : "#3b82f6", "stroke-width": 1.8 }, svg);
    const hopTxt = shift === 0 ? "0 hops" : (shift > 0 ? `Hopped LEFT ${shift} → exponent +${shift}` : `Hopped RIGHT ${-shift} → exponent ${shift}`);
    stxt(svg, 330, 184, hopTxt, { size: 11.5, fill: "#475569" });
    const readout = (cfg.round3 && rounded && atTarget) ? cfg.roundedDisplay : (cfg.toPlain && atTarget ? `${mantissa}  (plain decimal/integer!)` : `${mantissa} × 10${sup(exp)}`);
    stxt(svg, 330, 203, readout, { size: 15.5, fill: atTarget ? "#065f46" : "#1d4ed8" });

    stage.replaceChildren(svg);
    const doneNow = atTarget && (!cfg.round3 || rounded);
    foot.replaceChildren(
      doneNow
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", cfg.round3 && atTarget ? "Now click 'Round to 3 sig. fig.' to inspect the 4th digit!" : `Current: ${mantissa} × 10${sup(exp)} — hop to place the decimal point cleanly!`, [tex(cfg.startTex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 2. Split-Lane Machine (q20, q22, q34, q42) ── */
function mountSplitLaneLab(root, cfg) {
  let st = 0;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = [
    pillBtn("1. Split Front & Power Lanes", () => { st = 0; render(); }),
    pillBtn("2. Compute Each Lane", () => { st = 1; render(); }),
    pillBtn(cfg.step3Label || "3. Re-normalize Standard Form", () => { st = 2; render(); }),
  ];
  bar.append(...btns);
  const foot = H("div");

  function render() {
    btns.forEach((b, i) => b.classList.toggle("on", i === st));
    const svg = mkSvg(226);
    // Top lane (Mantissa)
    S("rect", { x: 24, y: 16, width: 612, height: 64, rx: 11, fill: "#eff6ff", stroke: "#2563eb", "stroke-width": 1.8 }, svg);
    stxt(svg, 40, 34, "FRONT-NUMBER LANE", { anchor: "start", size: 10.5, fill: "#1d4ed8" });
    stxt(svg, 330, 56, st === 0 ? cfg.m0 : st === 1 ? cfg.m1 : cfg.m2, { size: 16, fill: "#0f172a" });

    // Middle lane (Powers of 10)
    S("rect", { x: 24, y: 92, width: 612, height: 64, rx: 11, fill: "#fffbeb", stroke: "#d97706", "stroke-width": 1.8 }, svg);
    stxt(svg, 40, 110, "POWER-OF-10 LANE", { anchor: "start", size: 10.5, fill: "#b45309" });
    stxt(svg, 330, 132, st === 0 ? cfg.p0 : st === 1 ? cfg.p1 : cfg.p2, { size: 16, fill: "#0f172a" });

    // Result / alert bar
    S("rect", { x: 24, y: 170, width: 612, height: 42, rx: 10, fill: st === 2 ? "#ecfdf5" : st === 1 && cfg.needsNorm ? "#ffe4e6" : "#f8fafc", stroke: st === 2 ? "#059669" : st === 1 && cfg.needsNorm ? "#e11d48" : "#cbd5e1", "stroke-width": 1.8 }, svg);
    stxt(svg, 330, 191, st === 0 ? cfg.note0 : st === 1 ? cfg.note1 : cfg.note2, { size: 13.5, fill: st === 2 ? "#065f46" : st === 1 && cfg.needsNorm ? "#be123c" : "#334155" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      st === 2
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", st === 0 ? cfg.note0 : cfg.note1, [tex(st === 0 ? cfg.tex0 : cfg.tex1)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 3. Same-Power Alignment Dock (q24, q26, q36) ── */
function mountAlignDock(root, cfg) {
  let st = 0;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = cfg.stages.map((s, i) => pillBtn(`${i + 1}. ${s.btn}`, () => { st = i; render(); }));
  bar.append(...btns);
  const foot = H("div");

  function render() {
    btns.forEach((b, i) => b.classList.toggle("on", i === st));
    const cur = cfg.stages[st];
    const svg = mkSvg(226);
    S("rect", { x: 24, y: 14, width: 612, height: 34, rx: 8, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.3 }, svg);
    stxt(svg, 330, 31, cur.hdr, { size: 12.5, fill: "#1e3a8a" });

    S("rect", { x: 34, y: 62, width: 274, height: 76, rx: 11, fill: cur.c1bg || "#eff6ff", stroke: cur.c1st || "#2563eb", "stroke-width": 2 }, svg);
    stxt(svg, 171, 90, cur.t1, { size: 16, fill: "#0f172a" });
    stxt(svg, 171, 118, cur.s1, { size: 11, fill: cur.c1st || "#1d4ed8" });

    stxt(svg, 330, 100, cur.op || "+", { size: 24, fill: "#0f172a" });

    S("rect", { x: 352, y: 62, width: 274, height: 76, rx: 11, fill: cur.c2bg || "#eff6ff", stroke: cur.c2st || "#2563eb", "stroke-width": 2 }, svg);
    stxt(svg, 489, 90, cur.t2, { size: 16, fill: "#0f172a" });
    stxt(svg, 489, 118, cur.s2, { size: 11, fill: cur.c2st || "#1d4ed8" });

    S("rect", { x: 24, y: 158, width: 612, height: 50, rx: 10, fill: st === cfg.stages.length - 1 ? "#ecfdf5" : "#fffbeb", stroke: st === cfg.stages.length - 1 ? "#059669" : "#d97706", "stroke-width": 1.8 }, svg);
    stxt(svg, 330, 183, cur.bottom, { size: 14.5, fill: st === cfg.stages.length - 1 ? "#065f46" : "#92400e" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      st === cfg.stages.length - 1
        ? doneBanner("done", cfg.doneTitle, [tex(cur.tex)], cfg.ansText)
        : banner("wait", cur.hdr, [tex(cur.tex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 4. Calculator EXP Key Sequence Lab (q30, q31, q40, q41) ── */
function mountCalcExpLab(root, cfg) {
  let idx = cfg.keys.length;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bStep = pillBtn("Step Next Key →", () => { idx = idx < cfg.keys.length ? idx + 1 : 1; render(); });
  const bAll = pillBtn("Show Full Sequence", () => { idx = cfg.keys.length; render(); });
  bar.append(bStep, bAll);
  const foot = H("div");

  function render() {
    const svg = mkSvg(215);
    // Calculator LCD screen
    S("rect", { x: 28, y: 14, width: 604, height: 56, rx: 10, fill: "#ecfdf5", stroke: "#0f766e", "stroke-width": 2.2 }, svg);
    stxt(svg, 44, 30, "CASIO SCIENTIFIC DISPLAY", { anchor: "start", size: 10, fill: "#0f766e" });
    stxt(svg, 614, 48, idx === cfg.keys.length ? cfg.lcdFinal : cfg.keys.slice(0, idx).join(" "), { anchor: "end", size: 15.5, fill: "#0f172a" });

    // Key chips (wrap across 2 rows if needed)
    const keys = cfg.keys;
    const perRow = Math.min(keys.length, 9);
    keys.forEach((k, i) => {
      const row = Math.floor(i / perRow), col = i % perRow;
      const kw = Math.min(64, (604 - (perRow - 1) * 6) / perRow);
      const kx = 28 + col * (kw + 6);
      const ky = 84 + row * 44;
      const active = i < idx;
      const isSpecial = k === "EXP" || k === "(" || k === ")";
      S("rect", { x: kx, y: ky, width: kw, height: 34, rx: 7, fill: !active ? "#f1f5f9" : isSpecial ? "#1e3a8a" : "#334155", stroke: active ? "#0f172a" : "#cbd5e1", "stroke-width": 1.4 }, svg);
      stxt(svg, kx + kw / 2, ky + 17, k, { size: k.length > 4 ? 10 : 12, fill: active ? "#ffffff" : "#94a3b8" });
    });

    S("rect", { x: 28, y: 174, width: 604, height: 30, rx: 7, fill: "#fffbeb", stroke: "#f59e0b", "stroke-width": 1.4 }, svg);
    stxt(svg, 330, 189, cfg.tip, { size: 12, fill: "#92400e" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      idx === keys.length
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", `Pressed ${idx}/${keys.length} keys — notice how EXP replaces "× 10^"!`, [tex(cfg.exprTex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 5. Scale / Comparison / Application Visualizers (q32, q44, q46, q47, q49, q50, q51) ── */
function mountCompareLab(root, cfg) {
  let st = 0;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = cfg.stages.map((s, i) => pillBtn(`${i + 1}. ${s.btn}`, () => { st = i; render(); }));
  bar.append(...btns);
  const foot = H("div");

  function render() {
    btns.forEach((b, i) => b.classList.toggle("on", i === st));
    const cur = cfg.stages[st];
    const svg = mkSvg(234);
    stxt(svg, 330, 20, cur.hdr, { size: 13, fill: "#1e3a8a" });

    cur.bars.forEach((b, i) => {
      const y = 42 + i * 44;
      S("rect", { x: 24, y, width: 170, height: 34, rx: 8, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.4 }, svg);
      stxt(svg, 109, y + 17, b.name, { size: 11.5, fill: "#0f172a" });
      const bw = Math.max(40, Math.min(410, b.pct * 410));
      S("rect", { x: 206, y: y + 2, width: bw, height: 30, rx: 7, fill: b.col || "#2563eb" }, svg);
      stxt(svg, 218, y + 17, b.val, { anchor: "start", size: 11.5, fill: "#ffffff" });
    });

    S("rect", { x: 24, y: 184, width: 612, height: 38, rx: 9, fill: st === cfg.stages.length - 1 ? "#ecfdf5" : "#fffbeb", stroke: st === cfg.stages.length - 1 ? "#059669" : "#d97706", "stroke-width": 1.6 }, svg);
    stxt(svg, 330, 203, cur.note, { size: 12.5, fill: st === cfg.stages.length - 1 ? "#065f46" : "#92400e" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      st === cfg.stages.length - 1
        ? doneBanner("done", cfg.doneTitle, [tex(cur.tex)], cfg.ansText)
        : banner("wait", cur.note, [tex(cur.tex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── Registry of all 26 JM24 (B) visual labs ── */
const LABS = {
  q1: (r) => mountDecimalHopper(r, {
    title: "Q1: Decimal-Point Hopper (Big Number)", lead: "Count hops LEFT from the end to land right after 6.",
    digits: ["6","7","8","0","0","0","0","0","0","0"], startPos: 10, targetPos: 1, firstNonZeroIdx: 0, baseExp: 0,
    hitBanner: "6.78 is inside 1 ≤ a < 10! Hopped 9 places left → × 10⁹!",
    startTex: "6\\,780\\,000\\,000", doneTitle: "9 hops left → 10⁹:", doneTex: "6\\,780\\,000\\,000 = 6.78 \\times 10^9", ansText: "6.78 × 10⁹",
  }),
  q3: (r) => mountDecimalHopper(r, {
    title: "Q3: Decimal-Point Hopper (Negative Tiny Decimal)", lead: "Park the minus sign outside and hop RIGHT 7 places to land after 1!",
    digits: ["0","0","0","0","0","0","0","1","2","3"], startPos: 1, targetPos: 8, firstNonZeroIdx: 7, baseExp: 0, neg: true,
    hitBanner: "Landed after 1! Hopped 7 right → −1.23 × 10⁻⁷ (keep the minus!).",
    startTex: "-0.000\\,000\\,123", doneTitle: "Keep the minus sign! 7 hops right → 10⁻⁷:", doneTex: "-0.000\\,000\\,123 = -1.23 \\times 10^{-7}", ansText: "-1.23 × 10⁻⁷",
  }),
  q5: (r) => mountDecimalHopper(r, {
    title: "Q5: Re-Normalize 325 × 10⁸", lead: "325 is too big (≥ 10). Hop left 2 places and add +2 to the exponent 8!",
    digits: ["3","2","5"], startPos: 3, targetPos: 1, firstNonZeroIdx: 0, baseExp: 8,
    hitBanner: "3.25 × 10⁸⁺² = 3.25 × 10¹⁰ ✓",
    startTex: "325 \\times 10^8", doneTitle: "Hopped left 2 → exponent 8 + 2 = 10:", doneTex: "(3.25 \\times 10^2) \\times 10^8 = 3.25 \\times 10^{10}", ansText: "3.25 × 10¹⁰",
  }),
  q9: (r) => mountDecimalHopper(r, {
    title: "Q9: Re-Normalize 0.0246 × 10⁻⁵", lead: "0.0246 is too small (< 1). Hop right 2 places and subtract 2 from −5!",
    digits: ["0","0","2","4","6"], startPos: 1, targetPos: 3, firstNonZeroIdx: 2, baseExp: -5,
    hitBanner: "2.46 × 10⁻⁵⁻² = 2.46 × 10⁻⁷ ✓",
    startTex: "0.0246 \\times 10^{-5}", doneTitle: "Hopped right 2 → exponent −5 − 2 = −7:", doneTex: "(2.46 \\times 10^{-2}) \\times 10^{-5} = 2.46 \\times 10^{-7}", ansText: "2.46 × 10⁻⁷",
  }),
  q11: (r) => mountDecimalHopper(r, {
    title: "Q11: Expand 9.8 × 10³ to Integer", lead: "Positive power +3 slides the decimal point 3 places RIGHT!",
    digits: ["9","8","0","0"], startPos: 1, targetPos: 4, firstNonZeroIdx: 0, baseExp: 3, toPlain: true, snapLabel: "Expand (Hop Right 3)",
    hitBanner: "Exponent reached 0! Value = 9800 ✓",
    startTex: "9.8 \\times 10^3", doneTitle: "3 hops right → 9800:", doneTex: "9.8 \\times 1000 = 9800", ansText: "9800",
  }),
  q14: (r) => mountDecimalHopper(r, {
    title: "Q14: Expand 2.3 × 10⁻³ to Decimal", lead: "Negative power −3 slides the decimal point 3 places LEFT!",
    digits: ["0","0","0","2","3"], startPos: 4, targetPos: 1, firstNonZeroIdx: 3, baseExp: -3, toPlain: true, snapLabel: "Expand (Hop Left 3)",
    hitBanner: "Exponent reached 0! Value = 0.0023 ✓",
    startTex: "2.3 \\times 10^{-3}", doneTitle: "3 hops left → 0.0023:", doneTex: "2.3 \\times 0.001 = 0.0023", ansText: "0.0023",
  }),
  q17: (r) => mountDecimalHopper(r, {
    title: "Q17: Hop + 3 Sig. Fig. Rounding Loupe", lead: "Hop left 8 places to 9.27483015 × 10⁸, then inspect the 4th digit (4 < 5).",
    digits: ["9","2","7","4","8","3","0","1","5"], startPos: 9, targetPos: 1, firstNonZeroIdx: 0, baseExp: 0, round3: true,
    roundedDisplay: "4th digit is 4 (< 5) → DROP → 9.27 × 10⁸",
    hitBanner: "9.27483015 × 10⁸ — 4th digit is 4 (< 5), so 9.27 × 10⁸!",
    startTex: "927\\,483\\,015", doneTitle: "Rounded to 3 significant figures:", doneTex: "9.274\\,830\\,15 \\times 10^8 \\approx 9.27 \\times 10^8", ansText: "9.27 × 10⁸",
  }),
  q19: (r) => mountDecimalHopper(r, {
    title: "Q19: Negative Hop + 3 Sig. Fig. Loupe", lead: "Hop right 5 places (−5 + −7 = −12), then check the 4th digit (2 < 5).",
    digits: ["0","0","0","0","0","1","3","8","2","9"], startPos: 1, targetPos: 6, firstNonZeroIdx: 5, baseExp: -7, neg: true, round3: true,
    roundedDisplay: "4th digit is 2 (< 5) → DROP → −1.38 × 10⁻¹²",
    hitBanner: "−1.3829 × 10⁻¹² — 4th digit is 2 (< 5), so −1.38 × 10⁻¹²!",
    startTex: "-0.000\\,013\\,829 \\times 10^{-7}", doneTitle: "3 sig. fig. scientific notation:", doneTex: "-1.3829 \\times 10^{-12} \\approx -1.38 \\times 10^{-12}", ansText: "-1.38 × 10⁻¹²",
  }),
  q20: (r) => mountSplitLaneLab(r, {
    title: "Q20: Multiply in Two Parallel Lanes", lead: "Multiply front numbers separately from powers of 10.",
    m0: "3 × 2.5", m1: "7.5  (already 1 ≤ 7.5 < 10 ✓)", m2: "7.5",
    p0: "10⁻³ × 10⁷", p1: "10⁻³⁺⁷ = 10⁴", p2: "10⁴",
    note0: "Separate ordinary numbers from powers of 10.", note1: "7.5 is already valid (1 ≤ 7.5 < 10)!", note2: "Combine both lanes: 7.5 × 10⁴!",
    tex0: "(3\\times 10^{-3})(2.5\\times 10^7)", tex1: "7.5 \\times 10^{-3+7}", doneTitle: "Clean product:", doneTex: "7.5 \\times 10^4", ansText: "7.5 × 10⁴",
  }),
  q22: (r) => mountSplitLaneLab(r, {
    title: "Q22: Multiply + Re-Normalize Alert!", lead: "4 × 5.5 = 22 breaks the 1 ≤ a < 10 rule — shift left 1 to bump 10¹² → 10¹³!",
    needsNorm: true,
    m0: "4 × 5.5", m1: "22  (TOO BIG! ≥ 10)", m2: "2.2 × 10¹",
    p0: "10⁴ × 10⁸", p1: "10⁴⁺⁸ = 10¹²", p2: "10¹ × 10¹² = 10¹³",
    note0: "Split into numbers lane and power-of-10 lane.", note1: "ALERT: 22 × 10¹² is NOT valid scientific notation yet!", note2: "Re-normalized: 2.2 × 10¹³ ✓",
    tex0: "(4\\times 10^4)(5.5\\times 10^8)", tex1: "22 \\times 10^{12}", doneTitle: "Always re-normalize if front ≥ 10:", doneTex: "22\\times 10^{12} = (2.2\\times 10)\\times 10^{12} = 2.2\\times 10^{13}", ansText: "2.2 × 10¹³",
  }),
  q24: (r) => mountAlignDock(r, {
    title: "Q24: Same-Power Addition + Carry!", lead: "Powers already match (10⁻⁴) — add mantissas, then re-normalize 12.1 → 1.21 × 10¹.",
    doneTitle: "Factor out 10⁻⁴, add, then re-normalize:", ansText: "1.21 × 10⁻³",
    stages: [
      { btn: "Check Match", hdr: "Both terms share 10⁻⁴ — ready to factor!", t1: "8.7 × 10⁻⁴", s1: "10⁻⁴ ✓", t2: "3.4 × 10⁻⁴", s2: "10⁻⁴ ✓", bottom: "Factor out 10⁻⁴ → (8.7 + 3.4) × 10⁻⁴", tex: "(8.7 + 3.4)\\times 10^{-4}" },
      { btn: "Add Mantissas", hdr: "8.7 + 3.4 = 12.1 (Too big! ≥ 10)", t1: "12.1", s1: "must be < 10!", c1bg: "#ffe4e6", c1st: "#e11d48", op: "×", t2: "10⁻⁴", s2: "power", bottom: "12.1 × 10⁻⁴ needs 1 left hop (+1 to −4)!", tex: "12.1 \\times 10^{-4}" },
      { btn: "Re-normalize", hdr: "12.1 = 1.21 × 10¹ → −4 + 1 = −3!", t1: "1.21", s1: "valid! ✓", c1bg: "#d1fae5", c1st: "#059669", op: "×", t2: "10⁻³", s2: "1 + (−4) = −3", c2bg: "#d1fae5", c2st: "#059669", bottom: "Final Answer: 1.21 × 10⁻³", tex: "(1.21\\times 10)\\times 10^{-4} = 1.21\\times 10^{-3}" },
    ],
  }),
  q26: (r) => mountAlignDock(r, {
    title: "Q26: Align Mismatched Powers First", lead: "Why you CANNOT add 4.23 + 1.62 directly when powers differ (10⁻¹³ vs 10⁻¹²).",
    doneTitle: "Align to larger power 10⁻¹², then add:", ansText: "2.043 × 10⁻¹²",
    stages: [
      { btn: "Spot Mismatch", hdr: "DANGER: 10⁻¹³ ≠ 10⁻¹² (different place values!)", t1: "4.23 × 10⁻¹³", s1: "smaller power!", c1bg: "#ffe4e6", c1st: "#e11d48", t2: "1.62 × 10⁻¹²", s2: "larger power", bottom: "Shift 4.23 × 10⁻¹³ one place left to match 10⁻¹²!", tex: "4.23\\times 10^{-13} + 1.62\\times 10^{-12}" },
      { btn: "Align to 10⁻¹²", hdr: "4.23 × 10⁻¹³ = 0.423 × 10⁻¹² — now powers match!", t1: "0.423 × 10⁻¹²", s1: "aligned ✓", c1bg: "#d1fae5", c1st: "#059669", t2: "1.62 × 10⁻¹²", s2: "aligned ✓", c2bg: "#d1fae5", c2st: "#059669", bottom: "Now factor out 10⁻¹²: (0.423 + 1.62) × 10⁻¹²", tex: "(0.423 + 1.62)\\times 10^{-12}" },
      { btn: "Add Vertically", hdr: "0.423 + 1.620 = 2.043 (already 1 ≤ a < 10 ✓)", t1: "2.043", s1: "valid mantissa", c1bg: "#d1fae5", c1st: "#059669", op: "×", t2: "10⁻¹²", s2: "shared power", c2bg: "#d1fae5", c2st: "#059669", bottom: "Final Answer: 2.043 × 10⁻¹²", tex: "2.043 \\times 10^{-12}" },
    ],
  }),
  q30: (r) => mountCalcExpLab(r, {
    title: "Q30: Calculator EXP Key Sequence", lead: "Enter tiny decimals cleanly without miscounting zeros!",
    keys: ["8.46", "EXP", "(−)", "7", "÷", "5.24", "EXP", "(−)", "4", "="],
    lcdFinal: "1.6145038 × 10⁻³",
    tip: "Convert mentally to EXP form or count carefully, then round to 3 sig. fig.!",
    exprTex: "0.000\\,000\\,846 \\div 0.000\\,524", doneTitle: "Rounded to 3 sig. fig.:", doneTex: "\\approx 1.61 \\times 10^{-3}", ansText: "1.61 × 10⁻³",
  }),
  q31: (r) => mountCalcExpLab(r, {
    title: "Q31: Calculator EXP Division (Negative Exponents)", lead: "One EXP key binds 4 × 10⁻²⁰ as a single number in the denominator.",
    keys: ["3.8", "EXP", "(−)", "6", "÷", "4", "EXP", "(−)", "20", "="],
    lcdFinal: "9.5 × 10¹³",
    tip: "Check mentally: 3.8/4 = 0.95 and 10⁻⁶⁻⁽⁻²⁰⁾ = 10¹⁴ → 0.95 × 10¹⁴ = 9.5 × 10¹³!",
    exprTex: "\\dfrac{3.8\\times 10^{-6}}{4\\times 10^{-20}}", doneTitle: "Exact value:", doneTex: "0.95 \\times 10^{14} = 9.5 \\times 10^{13}", ansText: "9.5 × 10¹³",
  }),
  q32: (r) => mountCompareLab(r, {
    title: "Q32: Earth–Sun Distance Unit Bridge (m → km)", lead: "1 km = 10³ m, so converting m to km divides by 10³ (subtracts 3 from the power!).",
    doneTitle: "1.49 × 10¹¹ m ÷ 10³ = 1.49 × 10⁸ km:", ansText: "1.49 × 10⁸ km",
    stages: [
      { btn: "Write in Metres", hdr: "149 000 000 000 m in scientific notation:", bars: [{ name: "In metres (m)", val: "1.49 × 10¹¹ m", pct: 0.95, col: "#2563eb" }], note: "11 hops left from the end → 1.49 × 10¹¹ m.", tex: "149\\,000\\,000\\,000\\text{ m} = 1.49\\times 10^{11}\\text{ m}" },
      { btn: "Bridge ÷ 10³ to km", hdr: "1 km = 1000 m = 10³ m → subtract 3 from exponent!", bars: [{ name: "In metres (m)", val: "1.49 × 10¹¹ m", pct: 0.95, col: "#94a3b8" }, { name: "In km (÷ 10³)", val: "1.49 × 10⁸ km", pct: 0.72, col: "#059669" }], note: "10¹¹ ÷ 10³ = 10¹¹⁻³ = 10⁸ km!", tex: "1.49\\times 10^{11} \\div 10^3 = 1.49\\times 10^8\\text{ km}" },
    ],
  }),
  q34: (r) => mountSplitLaneLab(r, {
    title: "Q34: Convert to Sci. Notation, Then Split Lanes", lead: "Convert 64 000 and 2 000 000 first so giant zeros disappear!",
    m0: "(6.4 × 2) ÷ 3.2", m1: "12.8 ÷ 3.2 = 4", m2: "4  (valid! 1 ≤ 4 < 10)",
    p0: "(10⁴ × 10⁶) ÷ 10⁸", p1: "10⁴⁺⁶⁻⁸ = 10²", p2: "10²",
    note0: "64 000 = 6.4 × 10⁴ and 2 000 000 = 2 × 10⁶.", note1: "6.4 ÷ 3.2 = 2, then 2 × 2 = 4!", note2: "Result: 4 × 10²!",
    tex0: "\\dfrac{6.4\\times 10^4 \\times 2\\times 10^6}{3.2\\times 10^8}", tex1: "\\dfrac{6.4\\times 2}{3.2} \\times 10^{4+6-8}", doneTitle: "Clean cancellation without calculator:", doneTex: "4 \\times 10^2", ansText: "4 × 10²",
  }),
  q36: (r) => mountAlignDock(r, {
    title: "Q36: Factor Top & Bottom Powers of 10", lead: "Spot 1000 = 1 × 10³ upstairs and 1.2 + 8.8 = 10 downstairs!",
    doneTitle: "10³ / 10¹⁰ = 10⁻⁷ = 1 × 10⁻⁷:", ansText: "1 × 10⁻⁷",
    stages: [
      { btn: "Rewrite 1000", hdr: "Write 1000 as 1 × 10³ so numerator shares 10³!", t1: "(2 − 1) × 10³", s1: "numerator = 10³", op: "÷", t2: "(1.2 + 8.8) × 10⁹", s2: "denominator = 10 × 10⁹", bottom: "1.2 + 8.8 = 10 makes denominator 10 × 10⁹ = 10¹⁰!", tex: "\\dfrac{(2-1)\\times 10^3}{(1.2+8.8)\\times 10^9}" },
      { btn: "Divide Powers", hdr: "10³ ÷ 10¹⁰ = 10³⁻¹⁰ = 10⁻⁷", t1: "10³", s1: "top", c1bg: "#d1fae5", c1st: "#059669", op: "÷", t2: "10¹⁰", s2: "bottom", c2bg: "#d1fae5", c2st: "#059669", bottom: "In scientific notation, write 1 × 10⁻⁷ (don't omit 1 ×)!", tex: "10^{3-10} = 1 \\times 10^{-7}" },
    ],
  }),
  q40: (r) => mountCalcExpLab(r, {
    title: "Q40: Brackets Around Numerator Sum!", lead: "Without ( ... ) around the top sum, calculator only divides the second term!",
    keys: ["(", "5.7", "EXP", "13", "+", "3.29", "EXP", "11", ")", "÷", "2.6", "EXP", "(−)", "15", "="],
    lcdFinal: "2.20496 × 10²⁸",
    tip: "MUST wrap numerator sum in ( ... ) before pressing ÷ !",
    exprTex: "\\dfrac{5.7\\times 10^{13} + 3.29\\times 10^{11}}{2.6\\times 10^{-15}}", doneTitle: "Correct to 3 sig. fig.:", doneTex: "\\approx 2.20 \\times 10^{28}", ansText: "2.20 × 10²⁸",
  }),
  q41: (r) => mountCalcExpLab(r, {
    title: "Q41: Brackets Around Denominator Difference!", lead: "Press ( ... ) around the subtraction so ÷ divides by the WHOLE bracket.",
    keys: ["6.4", "EXP", "(−)", "24", "÷", "(", "3.75", "EXP", "15", "−", "8.5", "EXP", "14", ")", "="],
    lcdFinal: "2.20689 × 10⁻³⁹",
    tip: "Check mentally: 3.75×10¹⁵ − 0.85×10¹⁵ = 2.9×10¹⁵; 6.4/2.9 ≈ 2.21!",
    exprTex: "6.4\\times 10^{-24} \\div (3.75\\times 10^{15} - 8.5\\times 10^{14})", doneTitle: "Correct to 3 sig. fig.:", doneTex: "\\approx 2.21 \\times 10^{-39}", ansText: "2.21 × 10⁻³⁹",
  }),
  q42: (r) => mountSplitLaneLab(r, {
    title: "Q42: Simplify Inside Fraction, Then Cube", lead: "8.1 ÷ 2.7 = 3 and 10⁻³ ÷ 10² = 10⁻⁵ — then cube both!",
    needsNorm: true,
    m0: "(8.1 ÷ 2.7)³", m1: "3³ = 27  (≥ 10!)", m2: "2.7 × 10¹",
    p0: "(10⁻³⁻²)³ = (10⁻⁵)³", p1: "10⁻¹⁵", p2: "10¹ × 10⁻¹⁵ = 10⁻¹⁴",
    note0: "Simplify inside first: 8.1/2.7 = 3 exactly!", note1: "27 × 10⁻¹⁵ → hop left 1 (+1 to −15 = −14)!", note2: "Exact answer: 2.7 × 10⁻¹⁴ ✓",
    tex0: "\\left(\\dfrac{8.1\\times 10^{-3}}{2.7\\times 10^2}\\right)^3", tex1: "(3\\times 10^{-5})^3 = 27\\times 10^{-15}", doneTitle: "Clean mental check matches calculator:", doneTex: "27\\times 10^{-15} = 2.7\\times 10^{-14}", ansText: "2.7 × 10⁻¹⁴",
  }),
  q44: (r) => mountCompareLab(r, {
    title: "Q44: Normalize 4 Numbers → Compare Exponents First!", lead: "Convert all 4 to standard form, then rank by power of 10 (tie-break by front number).",
    doneTitle: "Ascending order (original expressions):", ansText: "0.00675×10⁵ < ... < 0.367×10⁷",
    stages: [
      { btn: "Normalize All 4", hdr: "Standard scientific notation reveals true sizes:", bars: [
        { name: "243 000 × 10⁻²", val: "2.43 × 10³", pct: 0.45, col: "#3b82f6" },
        { name: "0.367 × 10⁷", val: "3.67 × 10⁶", pct: 0.95, col: "#059669" },
        { name: "0.006 75 × 10⁵", val: "6.75 × 10²", pct: 0.28, col: "#f59e0b" },
        { name: "1853 × 10³", val: "1.853 × 10⁶", pct: 0.72, col: "#7c3aed" },
      ], note: "Compare exponents first: 10² < 10³ < 10⁶ (tie: 1.853 < 3.67)!", tex: "2.43\\times 10^3,\\; 3.67\\times 10^6,\\; 6.75\\times 10^2,\\; 1.853\\times 10^6" },
      { btn: "Sort Ascending", hdr: "Ranked smallest → largest:", bars: [
        { name: "1st (10²)", val: "0.006 75 × 10⁵  (= 6.75 × 10²)", pct: 0.28, col: "#f59e0b" },
        { name: "2nd (10³)", val: "243 000 × 10⁻²  (= 2.43 × 10³)", pct: 0.45, col: "#3b82f6" },
        { name: "3rd (10⁶)", val: "1853 × 10³  (= 1.853 × 10⁶)", pct: 0.72, col: "#7c3aed" },
        { name: "4th (10⁶)", val: "0.367 × 10⁷  (= 3.67 × 10⁶)", pct: 0.95, col: "#059669" },
      ], note: "Always write the final order using the ORIGINAL expressions!", tex: "0.006\\,75\\times 10^5 < 243\\,000\\times 10^{-2} < 1853\\times 10^3 < 0.367\\times 10^7" },
    ],
  }),
  q46: (r) => mountCompareLab(r, {
    title: "Q46: HK Fresh Water vs 2700 Reservoirs", lead: "Convert 'million' = 10⁶ so both volumes share 10⁹ m³ for instant comparison!",
    doneTitle: "1.03381 × 10⁹ > 1.0098 × 10⁹ → Amy's claim is AGREED!", ansText: "Agreed ✓",
    stages: [
      { btn: "Convert Both to 10⁹ m³", hdr: "Match units and power 10⁹ m³:", bars: [
        { name: "HK Annual Water", val: "1.033 81 × 10⁹ m³", pct: 0.94, col: "#2563eb" },
        { name: "2700 × Shek Lei Pui", val: "1.0098 × 10⁹ m³", pct: 0.86, col: "#f59e0b" },
      ], note: "1033.81 million = 1033.81 × 10⁶ = 1.03381 × 10⁹ m³.", tex: "2700 \\times 3.74\\times 10^5 = 1.0098\\times 10^9 < 1.033\\,81\\times 10^9" },
      { btn: "Compare & Verdict", hdr: "1.03381 > 1.0098 (same 10⁹ m³)!", bars: [
        { name: "HK Annual Water", val: "1.033 81 × 10⁹ m³  (MORE!)", pct: 0.96, col: "#059669" },
        { name: "2700 Reservoirs", val: "1.0098 × 10⁹ m³", pct: 0.86, col: "#94a3b8" },
      ], note: "Annual consumption IS more than 2700 reservoirs → Amy's claim is agreed!", tex: "\\therefore\\; \\text{Amy's claim is agreed.}" },
    ],
  }),
  q47: (r) => mountCompareLab(r, {
    title: "Q47: Sodium Atom Mass (kg → g) & Sally's Claim", lead: "Watch the unit switch (kg → g multiplies by 10³) before dividing!",
    doneTitle: "4.60 × 10⁻³ g < 2.3 × 10⁻² g → Sally's claim is DISAGREED!", ansText: "Disagreed ✗",
    stages: [
      { btn: "(a) 1 Atom in g", hdr: "Convert 2.3 × 10⁻² kg = 23 g, then divide by 6.023 × 10²³:", bars: [
        { name: "Total mass in g", val: "2.3 × 10⁻² × 10³ = 23 g", pct: 0.82, col: "#2563eb" },
        { name: "1 sodium atom", val: "3.82 × 10⁻²³ g (3 sig. fig.)", pct: 0.35, col: "#059669" },
      ], note: "Always convert kg → g (×10³) early so you never drop a factor of 1000!", tex: "\\dfrac{23}{6.023\\times 10^{23}} \\approx 3.82\\times 10^{-23}\\text{ g}" },
      { btn: "(b) Test Sally's Claim", hdr: "Compare 1.204 × 10²⁰ atoms vs 2.3 × 10⁻² g (compare 10⁻³ vs 10⁻²!):", bars: [
        { name: "1.204×10²⁰ atoms", val: "4.60 × 10⁻³ g  (= 0.00460 g)", pct: 0.25, col: "#e11d48" },
        { name: "Sally's threshold", val: "2.3 × 10⁻² g   (= 0.0230 g)", pct: 0.90, col: "#2563eb" },
      ], note: "4.60 × 10⁻³ g is 5× SMALLER than 2.3 × 10⁻² g → Disagreed!", tex: "4.60\\times 10^{-3}\\text{ g} < 2.3\\times 10^{-2}\\text{ g} \\implies \\text{Disagreed}" },
    ],
  }),
  q49: (r) => mountCompareLab(r, {
    title: "Q49: Challenge — Trailing Zeros Zipper", lead: "Every (5 × 2) pair forges ONE trailing zero (× 10)!",
    doneTitle: "(a) 100 000 zeros   |   (b) 2048 zeros:", ansText: "100 000 & 2048",
    stages: [
      { btn: "Part (a): Power Tower", hdr: "(10¹⁰)¹⁰⁴ = 10¹⁰ˣ¹⁰⁴ = 10¹⁰⁵ = 10¹⁰⁰⁰⁰⁰", bars: [
        { name: "Exponent = Zeros", val: "10 × 10⁴ = 10⁵ = 100 000 zeros!", pct: 0.95, col: "#2563eb" },
      ], note: "10ⁿ has exactly n trailing zeros → 100 000 zeros!", tex: "(10^{10})^{10^4} = 10^{10^5} = 10^{100\\,000}" },
      { btn: "Part (b): Make-a-Ten Zipper", hdr: "25¹⁰²⁴ × 8⁶⁸³ = 5²⁰⁴⁸ × 2²⁰⁴⁹ → pair 2048 fives & 2048 twos!", bars: [
        { name: "Fives: (5²)¹⁰²⁴", val: "5²⁰⁴⁸  (2048 copies of 5)", pct: 0.85, col: "#d97706" },
        { name: "Twos: (2³)⁶⁸³", val: "2²⁰⁴⁹ = 2²⁰⁴⁸ × 2  (1 extra two!)", pct: 0.88, col: "#2563eb" },
        { name: "Zipped Tens!", val: "(5×2)²⁰⁴⁸ × 2 = 2 × 10²⁰⁴⁸ → 2048 zeros!", pct: 0.95, col: "#059669" },
      ], note: "2 followed by 2048 zeros → exactly 2048 digits are zero!", tex: "(5\\times 2)^{2048}\\times 2 = 2\\times 10^{2048} \\implies 2048\\text{ zeros}" },
    ],
  }),
  q50: (r) => mountCompareLab(r, {
    title: "Q50: City A Water Supply vs 11-Year Demand", lead: "Watch the unit traps: 1 km³ = (10³)³ = 10⁹ m³, and 1 m³ = 10³ L!",
    doneTitle: "Supply 3.99 × 10¹² L > Demand 3.762 × 10¹² L → Claim AGREED!", ansText: "Agreed ✓",
    stages: [
      { btn: "Convert km³ → m³ → L", hdr: "1 km³ = 10⁹ m³ (cube 1000!); then ×10³ for Litres!", bars: [
        { name: "City X supply", val: "1.52 km³ = 1.52 × 10⁹ m³", pct: 0.42, col: "#3b82f6" },
        { name: "City Y (+9.5×10⁸)", val: "1.52 + 0.95 = 2.47 × 10⁹ m³", pct: 0.68, col: "#7c3aed" },
        { name: "X + Y in Litres", val: "3.99 × 10⁹ m³ = 3.99 × 10¹² L", pct: 0.95, col: "#059669" },
      ], note: "Careful! 1 km³ = 1000³ m³ = 10⁹ m³, NOT 10³ m³!", tex: "3.99\\times 10^9\\text{ m}^3 = 3.99\\times 10^{12}\\text{ L}" },
      { btn: "Compare vs 11 Years", hdr: "Compare Supply vs 11-year Demand in Litres (both 10¹² L):", bars: [
        { name: "Total Supply (X+Y)", val: "3.99 × 10¹² L  (ENOUGH!)", pct: 0.95, col: "#059669" },
        { name: "11-Yr Demand", val: "3.762 × 10¹² L", pct: 0.87, col: "#f59e0b" },
      ], note: "3.99 × 10¹² L > 3.762 × 10¹² L → Enough for 11 years (Agreed)!", tex: "3.99\\times 10^{12} > 3.762\\times 10^{12} \\implies \\text{Agreed}" },
    ],
  }),
  q51: (r) => mountCompareLab(r, {
    title: "Q51: Lunar Year & Earth–Moon–Mars Mission", lead: "Track all unit chains: days → min → s, and m → km!",
    doneTitle: "(a) 5.0976×10⁵ min | (b) 3.83616×10⁶ km, 0.497 yr | (c) Yes (>2×10⁵ s)", ansText: "Yes ✓",
    stages: [
      { btn: "(a) & (b)(i) Moon Trip", hdr: "Lunar year minutes & 3-day rocket distance to Moon:", bars: [
        { name: "(a) 1 Lunar Year", val: "354 × 24 × 60 = 5.0976 × 10⁵ min", pct: 0.65, col: "#3b82f6" },
        { name: "(b)(i) Earth–Moon", val: "3.836 16 × 10⁹ m = 3.836 16 × 10⁶ km", pct: 0.88, col: "#059669" },
      ], note: "3 days = 3 × 24 × 60 × 60 s; divide m by 10³ to get km.", tex: "3.836\\,16\\times 10^9\\text{ m} = 3.836\\,16\\times 10^6\\text{ km}" },
      { btn: "(b)(ii) & (c) Mars & Shuttle", hdr: "Mars travel time (lunar years) & space shuttle check:", bars: [
        { name: "(b)(ii) Earth–Mars", val: "1.5203×10⁷ s = 0.497 lunar years", pct: 0.72, col: "#7c3aed" },
        { name: "(c) Shuttle time", val: "3.1968 × 10⁵ s  >  2 × 10⁵ s!", pct: 0.94, col: "#e11d48" },
      ], note: "Shuttle takes 3.1968 × 10⁵ s > 2 × 10⁵ s → YES, takes more!", tex: "\\dfrac{3.836\\,16\\times 10^9}{1.2\\times 10^4} = 3.1968\\times 10^5 > 2\\times 10^5" },
    ],
  }),
};

export function hasGraphic(id) {
  return Boolean(LABS[id]);
}

export function mountGraphic(id, root, part) {
  root.replaceChildren();
  const fn = LABS[id];
  if (fn) root.append(fn(root, part));
}
