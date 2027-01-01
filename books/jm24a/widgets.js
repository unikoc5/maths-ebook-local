/**
 * Teacher-first concrete visual interactive tools for S3 JM24 (A) Laws of Indices (A).
 * Designed to replace hand-drawn whiteboard diagrams by making abstract index laws concrete:
 * - Sign Shield vs Inside-Sign Unfolder (q1, q7, q11, q47)
 * - Power Distributor Beam & Factor Grid (q3, q5, q15, q31, q33, q37)
 * - Two-Floor Fraction Elevator & Cancel Arena (q9, q10, q25, q29, q39, q41, q43, q49)
 * - Zero-Index Pattern Ladder & Reciprocal Flipper (q19, q21, q23)
 * - Base-Disguise Unmasker (q53, q55, q57, q59, q64, q67, q69, q71, q77, q78)
 * - Addition vs Multiplication Apple-Trap Lab (q63)
 * - Common-Base Exponent Bar-Chart Race (q73)
 * - Factor-Out Mirror Matcher (q79)
 * - Zero-Exponent Balance Scale (q80)
 * 35 interactive tools, 100% English, 100% genuine LaTeX (tex()).
 */

import { S, T, H, tex, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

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

const mkSvg = (h = 235) => S("svg", { class: "x2-svg", viewBox: `0 0 ${SW} ${h}`, role: "img" });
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

/* ── 1. Sign Shield & Copy Unfolder (q1, q7, q11, q47) ── */
function mountSignCopyLab(root, cfg) {
  let copies = 1;
  let paired = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bUnfold = pillBtn(`Unfold Copies (1 → ${cfg.n})`, () => { copies = copies < cfg.n ? copies + 1 : 1; paired = false; render(); });
  const bAll = pillBtn(`Show All ${cfg.n} Copies`, () => { copies = cfg.n; render(); });
  const bPair = pillBtn("Pair Minus Signs (-)(-) = +", () => { copies = cfg.n; paired = !paired; render(); });
  bar.append(bUnfold, bAll, bPair);
  const foot = H("div");

  function render() {
    bUnfold.textContent = copies < cfg.n ? `Add Copy (${copies}/${cfg.n})` : `Reset Copies (${cfg.n}/${cfg.n})`;
    bPair.classList.toggle("on", paired);
    const svg = mkSvg(232);
    // Header banner inside SVG
    S("rect", { x: 14, y: 10, width: 632, height: 32, rx: 8, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.2 }, svg);
    stxt(svg, 330, 26, cfg.ruleNote, { size: 13, fill: "#1e3a8a" });

    // Outside shield (if outside minus exists)
    let startX = 28;
    if (cfg.outMinus) {
      S("rect", { x: 20, y: 66, width: 54, height: 74, rx: 10, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2.2 }, svg);
      stxt(svg, 47, 94, "−", { size: 30, fill: "#be123c" });
      stxt(svg, 47, 124, "OUTSIDE", { size: 9.5, fill: "#be123c" });
      startX = 88;
    }

    // Glass bracket container
    const boxW = SW - startX - 20;
    S("rect", { x: startX, y: 56, width: boxW, height: 96, rx: 12, fill: "#eff6ff", stroke: "#2563eb", "stroke-width": 2, "stroke-dasharray": "6 4" }, svg);
    stxt(svg, startX + boxW / 2, 70, `Power ${cfg.n}: ${copies} of ${cfg.n} identical copy crates inside bracket`, { size: 11.5, fill: "#1d4ed8" });

    const cw = Math.min(108, (boxW - 24 - (copies - 1) * 14) / copies);
    const rowW = copies * cw + (copies - 1) * 14;
    const x0 = startX + (boxW - rowW) / 2;

    for (let i = 0; i < copies; i++) {
      const cx = x0 + i * (cw + 14);
      const isPair = paired && cfg.inMinus && i < Math.floor(copies / 2) * 2;
      const isOddLeftover = paired && cfg.inMinus && i === copies - 1 && copies % 2 === 1;
      const fill = isPair ? "#d1fae5" : isOddLeftover ? "#ffe4e6" : "#ffffff";
      const stroke = isPair ? "#059669" : isOddLeftover ? "#e11d48" : "#3b82f6";
      S("rect", { x: cx, y: 84, width: cw, height: 56, rx: 9, fill, stroke, "stroke-width": 2 }, svg);
      stxt(svg, cx + cw / 2, 108, cfg.copyLabel, { size: cw < 85 ? 11.5 : 13.5, fill: "#0f172a" });
      if (cfg.inMinus) {
        stxt(svg, cx + cw / 2, 128, isPair ? "paired → +" : "carries (−)", { size: 10, fill: isPair ? "#047857" : "#be123c" });
      } else {
        stxt(svg, cx + cw / 2, 128, `copy #${i + 1}`, { size: 10, fill: "#475569" });
      }
      if (i < copies - 1) {
        stxt(svg, cx + cw + 7, 112, "×", { size: 15, fill: "#64748b" });
      }
    }

    // Extra factor attached (for q11 or q47)
    if (cfg.extraNote) {
      S("rect", { x: 24, y: 164, width: 612, height: 28, rx: 7, fill: "#fffbeb", stroke: "#f59e0b", "stroke-width": 1.4 }, svg);
      stxt(svg, 330, 178, cfg.extraNote, { size: 12, fill: "#92400e" });
    }

    // Final sign summary bar
    const yBar = cfg.extraNote ? 198 : 172;
    S("rect", { x: 24, y: yBar, width: 612, height: 28, rx: 7, fill: "#ecfdf5", stroke: "#10b981", "stroke-width": 1.5 }, svg);
    stxt(svg, 330, yBar + 14, copies === cfg.n ? cfg.signVerdict : `Click "Add Copy" to unfold all ${cfg.n} copies and inspect the sign!`, { size: 12, fill: "#065f46" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      copies === cfg.n
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", `Unfolded ${copies} / ${cfg.n} copies — click "Add Copy" or "Pair Minus Signs" to see why the sign works.`, [tex(cfg.exprTex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 2. Power Distributor Beam & Factor-Tile Grid (q3, q5, q15, q31, q33, q37) ── */
function mountPowerBeamLab(root, cfg) {
  let step = 0; // 0 = bundled, 1 = beam distributed, 2 = exponents multiplied / positive indices
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = [
    pillBtn("1. Inside Bracket", () => { step = 0; render(); }),
    pillBtn(`2. Beam Power (${cfg.outer}) to Every Factor`, () => { step = 1; render(); }),
    pillBtn("3. Simplify & Positive Indices", () => { step = 2; render(); }),
  ];
  bar.append(...btns);
  const foot = H("div");

  function render() {
    btns.forEach((b, i) => b.classList.toggle("on", i === step));
    const svg = mkSvg(238);
    // Outer power emitter badge at top center
    S("rect", { x: 255, y: 10, width: 150, height: 34, rx: 17, fill: step >= 1 ? "#fef3c7" : "#f1f5f9", stroke: step >= 1 ? "#d97706" : "#94a3b8", "stroke-width": 2 }, svg);
    stxt(svg, 330, 27, `Outer Power: ${cfg.outer}`, { size: 13.5, fill: step >= 1 ? "#92400e" : "#475569" });

    const items = cfg.factors;
    const n = items.length;
    const cw = Math.min(176, (SW - 48 - (n - 1) * 18) / n);
    const rowW = n * cw + (n - 1) * 18;
    const x0 = (SW - rowW) / 2;

    items.forEach((f, i) => {
      const cx = x0 + i * (cw + 18) + cw / 2;
      if (step >= 1) {
        S("line", { x1: 330, y1: 44, x2: cx, y2: 86, stroke: "#d97706", "stroke-width": 2.4, "stroke-dasharray": "5 3" }, svg);
        S("circle", { cx, cy: 86, r: 4.5, fill: "#d97706" }, svg);
      }
      const floorCol = f.floor === "den" ? "#fff1f2" : "#eff6ff";
      const strokeCol = f.floor === "den" ? "#e11d48" : "#2563eb";
      S("rect", { x: cx - cw / 2, y: 90, width: cw, height: 84, rx: 11, fill: step === 2 ? "#ecfdf5" : floorCol, stroke: step === 2 ? "#059669" : strokeCol, "stroke-width": 2 }, svg);
      stxt(svg, cx, 108, f.role, { size: 10.5, fill: "#64748b" });
      const shown = step === 0 ? f.raw : step === 1 ? f.beamed : f.final;
      stxt(svg, cx, 136, shown, { size: 15, fill: "#0f172a" });
      stxt(svg, cx, 160, step === 2 ? f.placeNote : (step === 1 ? "gets outer power!" : "waiting inside"), { size: 10.5, fill: step === 2 ? "#047857" : "#b45309" });
    });

    // Bottom visual takeaway bar
    S("rect", { x: 24, y: 192, width: 612, height: 34, rx: 8, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.3 }, svg);
    stxt(svg, 330, 209, step === 0 ? cfg.tip0 : step === 1 ? cfg.tip1 : cfg.tip2, { size: 12.2, fill: "#1e293b" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      step === 2
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", step === 0 ? "Click Step 2 to beam the outer exponent onto EVERY factor (don't forget numbers!)." : "Each factor received the outer power — click Step 3 to simplify!", [tex(step === 0 ? cfg.tex0 : cfg.tex1)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 3. Two-Floor Fraction Elevator & Cancel Arena (q9, q10, q25, q29, q39, q41, q43, q49) ── */
function mountFractionElevatorLab(root, cfg) {
  let flipped = false;
  let cancelled = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bFlip = pillBtn(cfg.flipLabel || "1. Send Negative Indices Across Bar", () => { flipped = !flipped; if (!flipped) cancelled = false; render(); });
  const bCancel = pillBtn(cfg.cancelLabel || "2. Cancel / Combine Same Bases", () => { flipped = true; cancelled = !cancelled; render(); });
  const bReset = pillBtn("Reset", () => { flipped = false; cancelled = false; render(); });
  bar.append(bFlip, bCancel, bReset);
  const foot = H("div");

  function render() {
    bFlip.classList.toggle("on", flipped && !cancelled);
    bCancel.classList.toggle("on", cancelled);
    const svg = mkSvg(244);

    // Building floors
    S("rect", { x: 24, y: 14, width: 612, height: 92, rx: 12, fill: "#eff6ff", stroke: "#93c5fd", "stroke-width": 1.6 }, svg);
    stxt(svg, 40, 30, "UPSTAIRS (NUMERATOR)", { anchor: "start", size: 10.5, fill: "#1d4ed8" });

    // Fraction bar
    S("line", { x1: 24, y1: 118, x2: 636, y2: 118, stroke: "#0f172a", "stroke-width": 3.5 }, svg);
    S("rect", { x: 252, y: 107, width: 156, height: 22, rx: 11, fill: "#0f172a" }, svg);
    stxt(svg, 330, 118, "FRACTION BAR (÷)", { size: 10.5, fill: "#ffffff" });

    S("rect", { x: 24, y: 130, width: 612, height: 92, rx: 12, fill: "#fff1f2", stroke: "#fda4af", "stroke-width": 1.6 }, svg);
    stxt(svg, 40, 146, "DOWNSTAIRS (DENOMINATOR)", { anchor: "start", size: 10.5, fill: "#be123c" });

    const items = cancelled ? cfg.afterCancel : (flipped ? cfg.afterFlip : cfg.initial);
    const ups = items.filter((t) => t.floor === "up");
    const dns = items.filter((t) => t.floor === "dn");

    const drawRow = (list, y) => {
      if (!list.length) {
        stxt(svg, 330, y, "1 (empty floor holds 1)", { size: 13, fill: "#64748b" });
        return;
      }
      const cw = Math.min(132, (560 - (list.length - 1) * 14) / list.length);
      const rw = list.length * cw + (list.length - 1) * 14;
      const x0 = 330 - rw / 2;
      list.forEach((it, idx) => {
        const cx = x0 + idx * (cw + 14) + cw / 2;
        const fill = it.neg ? "#ffe4e6" : it.moved ? "#fef3c7" : cancelled ? "#d1fae5" : "#ffffff";
        const stroke = it.neg ? "#e11d48" : it.moved ? "#d97706" : cancelled ? "#059669" : "#2563eb";
        S("rect", { x: cx - cw / 2, y: y - 24, width: cw, height: 48, rx: 9, fill, stroke, "stroke-width": 2 }, svg);
        stxt(svg, cx, y - 4, it.label, { size: 14.5, fill: "#0f172a" });
        stxt(svg, cx, y + 14, it.sub || "", { size: 9.8, fill: it.neg ? "#be123c" : it.moved ? "#b45309" : "#047857" });
      });
    };
    drawRow(ups, 68);
    drawRow(dns, 184);

    stage.replaceChildren(svg);
    foot.replaceChildren(
      cancelled
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", flipped ? cfg.midNote : cfg.startNote, [tex(flipped ? cfg.midTex : cfg.startTex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 4. Zero-Index Pattern Ladder & Reciprocal Flipper (q19, q21, q23) ── */
function mountZeroRecipLab(root, cfg) {
  let state = 0;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = cfg.steps.map((s, i) => pillBtn(`${i + 1}. ${s.btn}`, () => { state = i; render(); }));
  bar.append(...btns);
  const foot = H("div");

  function render() {
    btns.forEach((b, i) => b.classList.toggle("on", i === state));
    const svg = mkSvg(224);
    const cur = cfg.steps[state];
    // Render visual step cards across
    const cards = cur.cards;
    const cw = Math.min(182, (SW - 48 - (cards.length - 1) * 16) / cards.length);
    const rw = cards.length * cw + (cards.length - 1) * 16;
    const x0 = (SW - rw) / 2;
    cards.forEach((c, idx) => {
      const cx = x0 + idx * (cw + 16) + cw / 2;
      S("rect", { x: cx - cw / 2, y: 26, width: cw, height: 118, rx: 12, fill: c.bg || "#eff6ff", stroke: c.st || "#2563eb", "stroke-width": 2 }, svg);
      stxt(svg, cx, 50, c.top, { size: 11, fill: "#64748b" });
      stxt(svg, cx, 88, c.mid, { size: 17, fill: c.fg || "#0f172a" });
      stxt(svg, cx, 124, c.bot || "", { size: 11, fill: c.st || "#1d4ed8" });
      if (idx < cards.length - 1) {
        stxt(svg, cx + cw / 2 + 8, 86, cur.joiner || "→", { size: 18, fill: "#64748b" });
      }
    });
    S("rect", { x: 24, y: 168, width: 612, height: 38, rx: 9, fill: state === cfg.steps.length - 1 ? "#ecfdf5" : "#fffbeb", stroke: state === cfg.steps.length - 1 ? "#10b981" : "#f59e0b", "stroke-width": 1.6 }, svg);
    stxt(svg, 330, 187, cur.note, { size: 12.5, fill: state === cfg.steps.length - 1 ? "#065f46" : "#92400e" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      state === cfg.steps.length - 1
        ? doneBanner("done", cfg.doneTitle, [tex(cur.tex)], cfg.ansText)
        : banner("wait", cur.note, [tex(cur.tex)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 5. Base-Disguise Unmasker (q53, q55, q57, q59, q64, q67, q69, q71, q77, q78) ── */
function mountBaseUnmaskLab(root, cfg) {
  let stageIdx = 0; // 0 = disguised, 1 = unmasked to common base, 2 = exponents combined
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const b0 = pillBtn("1. Original Disguises", () => { stageIdx = 0; render(); });
  const b1 = pillBtn(`2. Unmask to Base ${cfg.base}`, () => { stageIdx = 1; render(); });
  const b2 = pillBtn("3. Combine Exponents", () => { stageIdx = 2; render(); });
  bar.append(b0, b1, b2);
  const foot = H("div");

  function render() {
    [b0, b1, b2].forEach((b, i) => b.classList.toggle("on", i === stageIdx));
    const svg = mkSvg(230);
    const items = cfg.terms;
    const cw = Math.min(188, (SW - 48 - (items.length - 1) * 18) / items.length);
    const rw = items.length * cw + (items.length - 1) * 18;
    const x0 = (SW - rw) / 2;

    items.forEach((it, idx) => {
      const cx = x0 + idx * (cw + 18) + cw / 2;
      const bg = stageIdx === 0 ? "#fffbeb" : stageIdx === 1 ? "#eff6ff" : "#ecfdf5";
      const st = stageIdx === 0 ? "#d97706" : stageIdx === 1 ? "#2563eb" : "#059669";
      S("rect", { x: cx - cw / 2, y: 20, width: cw, height: 112, rx: 12, fill: bg, stroke: st, "stroke-width": 2 }, svg);
      stxt(svg, cx, 42, it.pos || `Term ${idx + 1}`, { size: 10.5, fill: "#64748b" });
      stxt(svg, cx, 78, stageIdx === 0 ? it.raw : stageIdx === 1 ? it.unmasked : it.power, { size: 16, fill: "#0f172a" });
      stxt(svg, cx, 112, stageIdx === 0 ? it.hint : stageIdx === 1 ? `base ${cfg.base} revealed!` : it.expTag, { size: 10.5, fill: st });
    });

    S("rect", { x: 24, y: 152, width: 612, height: 58, rx: 10, fill: stageIdx === 2 ? "#ecfdf5" : "#f8fafc", stroke: stageIdx === 2 ? "#059669" : "#cbd5e1", "stroke-width": 1.6 }, svg);
    stxt(svg, 330, 173, stageIdx === 0 ? cfg.msg0 : stageIdx === 1 ? cfg.msg1 : cfg.msg2, { size: 13, fill: stageIdx === 2 ? "#065f46" : "#1e293b" });
    stxt(svg, 330, 195, stageIdx === 2 ? cfg.finalLine : `Goal: make every base speak "${cfg.base}" so exponents can combine directly!`, { size: 12, fill: "#475569" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      stageIdx === 2
        ? doneBanner("done", cfg.doneTitle, [tex(cfg.doneTex)], cfg.ansText)
        : banner("wait", stageIdx === 0 ? cfg.msg0 : cfg.msg1, [tex(stageIdx === 0 ? cfg.tex0 : cfg.tex1)], null)
    );
  }
  render();
  return studioShell({ title: cfg.title, lead: cfg.lead, controls: [bar], stage, footer: foot });
}

/* ── 6. Q63 Addition vs Multiplication Apple-Trap Lab ── */
function mountQ63AppleTrap(root) {
  let step = 0; // 0 = 8^n + 2^{3n}, 1 = unmask 2^{3n} + 2^{3n}, 2 = 2 blocks = 2^{1+3n}, 3 = divide by 2^{2n}
  let nVal = 2;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const btns = [
    pillBtn("1. Unmask 8ⁿ = 2³ⁿ", () => { step = 1; render(); }),
    pillBtn("2. Count Identical Blocks (×2!)", () => { step = 2; render(); }),
    pillBtn("3. Divide by 2²ⁿ", () => { step = 3; render(); }),
  ];
  const nSl = slider({ label: "Test concrete n", min: 1, max: 3, step: 1, value: 2 });
  bar.append(...btns);
  const foot = H("div");

  function render() {
    nVal = nSl.get();
    btns.forEach((b, i) => b.classList.toggle("on", i + 1 === step));
    const svg = mkSvg(238);
    const valBlock = Math.pow(2, 3 * nVal);
    const wrongVal = Math.pow(2, 6 * nVal);

    // Numerator blocks
    S("rect", { x: 24, y: 14, width: 390, height: 112, rx: 12, fill: "#eff6ff", stroke: "#2563eb", "stroke-width": 1.8 }, svg);
    stxt(svg, 219, 32, "NUMERATOR: ADDING TWO IDENTICAL BLOCKS", { size: 11, fill: "#1d4ed8" });
    if (step < 2) {
      S("rect", { x: 52, y: 48, width: 130, height: 60, rx: 10, fill: step === 0 ? "#fef3c7" : "#dbeafe", stroke: step === 0 ? "#d97706" : "#2563eb", "stroke-width": 2 }, svg);
      stxt(svg, 117, 72, step === 0 ? "8ⁿ" : "2³ⁿ", { size: 20, fill: "#0f172a" });
      stxt(svg, 117, 94, `(= ${valBlock} when n=${nVal})`, { size: 10, fill: "#475569" });
      stxt(svg, 219, 78, "+", { size: 24, fill: "#0f172a" });
      S("rect", { x: 256, y: 48, width: 130, height: 60, rx: 10, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2 }, svg);
      stxt(svg, 321, 72, "2³ⁿ", { size: 20, fill: "#0f172a" });
      stxt(svg, 321, 94, `(= ${valBlock} when n=${nVal})`, { size: 10, fill: "#475569" });
    } else {
      S("rect", { x: 64, y: 48, width: 310, height: 60, rx: 10, fill: "#d1fae5", stroke: "#059669", "stroke-width": 2.2 }, svg);
      stxt(svg, 219, 72, "2 × (2³ⁿ) = 2¹⁺³ⁿ", { size: 19, fill: "#065f46" });
      stxt(svg, 219, 95, `2 × ${valBlock} = ${2 * valBlock} ✓ (NOT 2⁶ⁿ = ${wrongVal}!)`, { size: 10.5, fill: "#047857" });
    }

    // Wrong-trap warning card on the right
    S("rect", { x: 432, y: 14, width: 204, height: 112, rx: 12, fill: "#fff1f2", stroke: "#e11d48", "stroke-width": 1.8 }, svg);
    stxt(svg, 534, 34, "CLASSIC TRAP!", { size: 11.5, fill: "#be123c" });
    stxt(svg, 534, 62, "2³ⁿ + 2³ⁿ ≠ 2⁶ⁿ", { size: 16, fill: "#9f1239" });
    stxt(svg, 534, 88, `When n = ${nVal}:`, { size: 11, fill: "#475569" });
    stxt(svg, 534, 108, `${valBlock} + ${valBlock} = ${2 * valBlock} ≠ ${wrongVal}`, { size: 11, fill: "#be123c" });

    // Denominator & division bar
    S("rect", { x: 24, y: 144, width: 612, height: 78, rx: 12, fill: step === 3 ? "#ecfdf5" : "#f8fafc", stroke: step === 3 ? "#059669" : "#cbd5e1", "stroke-width": 1.8 }, svg);
    stxt(svg, 330, 170, step === 3 ? "2¹⁺³ⁿ ÷ 2²ⁿ = 2¹⁺³ⁿ⁻²ⁿ = 2¹⁺ⁿ" : "Denominator waits below: ÷ 2²ⁿ", { size: 17, fill: step === 3 ? "#065f46" : "#334155" });
    stxt(svg, 330, 200, `Check at n = ${nVal}: (${2 * valBlock}) ÷ ${Math.pow(2, 2 * nVal)} = ${Math.pow(2, 1 + nVal)} = 2${sup(`1+${nVal}`)} ✓`, { size: 12, fill: "#047857" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      step === 3
        ? doneBanner("done", "Adding two identical powers multiplies by 2 (adds +1 to the index!):", [tex("\\dfrac{8^n + 2^{3n}}{2^{2n}} = \\dfrac{2\\times 2^{3n}}{2^{2n}} = \\dfrac{2^{1+3n}}{2^{2n}} = 2^{1+n}")], "2¹⁺ⁿ")
        : banner("wait", "Try sliding n to verify numerically why 1 block + 1 block = 2 blocks, never 2⁶ⁿ!", [tex("\\dfrac{2^{3n}+2^{3n}}{2^{2n}}")], null)
    );
  }
  nSl.on(render); render();
  return studioShell({ title: "Q63: Why 2³ⁿ + 2³ⁿ = 2 × 2³ⁿ (Not 2⁶ⁿ)", lead: "Concrete block counter + numeric test proving addition vs multiplication of indices.", controls: [bar, nSl.el], stage, footer: foot });
}

/* ── 7. Q73 Common-Base Exponent Bar-Chart Race ── */
function mountQ73BarRace(root) {
  let unmasked = false;
  let sorted = false;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const b1 = pillBtn("1. Convert All to Base 3", () => { unmasked = true; render(); });
  const b2 = pillBtn("2. Sort Descending by Exponent", () => { unmasked = true; sorted = !sorted; render(); });
  const b0 = pillBtn("Reset", () => { unmasked = false; sorted = false; render(); });
  bar.append(b1, b2, b0);
  const foot = H("div");

  function render() {
    b1.classList.toggle("on", unmasked && !sorted);
    b2.classList.toggle("on", sorted);
    const svg = mkSvg(232);
    const data = [
      { orig: "3³⁰", conv: "3³⁰", exp: 30, col: "#3b82f6", bg: "#dbeafe" },
      { orig: "9²⁰", conv: "(3²)²⁰ = 3⁴⁰", exp: 40, col: "#059669", bg: "#d1fae5" },
      { orig: "81⁸", conv: "(3⁴)⁸ = 3³²", exp: 32, col: "#d97706", bg: "#fef3c7" },
    ];
    const shown = sorted ? [...data].sort((a, b) => b.exp - a.exp) : data;
    stxt(svg, 330, 20, unmasked ? "Same base (3 > 1) → Bigger exponent = Bigger number!" : "Different bases (3, 9, 81) — cannot compare exponents yet!", { size: 13, fill: "#1e3a8a" });

    shown.forEach((d, i) => {
      const y = 46 + i * 58;
      S("rect", { x: 24, y, width: 112, height: 44, rx: 9, fill: d.bg, stroke: d.col, "stroke-width": 1.8 }, svg);
      stxt(svg, 80, y + 22, d.orig, { size: 16, fill: "#0f172a" });
      if (unmasked) {
        const bw = (d.exp / 45) * 440;
        S("rect", { x: 152, y: y + 6, width: bw, height: 32, rx: 8, fill: d.col, opacity: 0.9 }, svg);
        stxt(svg, 166, y + 22, `${d.conv}`, { anchor: "start", size: 13, fill: "#ffffff" });
        stxt(svg, 152 + bw + 10, y + 22, `exp = ${d.exp}`, { anchor: "start", size: 12.5, fill: d.col });
      } else {
        S("rect", { x: 152, y: y + 6, width: 470, height: 32, rx: 8, fill: "#f1f5f9", stroke: "#cbd5e1", "stroke-dasharray": "5 4" }, svg);
        stxt(svg, 387, y + 22, "Click 'Convert All to Base 3' to measure true exponent height!", { size: 12, fill: "#64748b" });
      }
    });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      sorted
        ? doneBanner("done", "Descending order (write ORIGINAL forms!):", [tex("3^{40} > 3^{32} > 3^{30} \\implies 9^{20} > 81^8 > 3^{30}")], "9²⁰ > 81⁸ > 3³⁰")
        : banner("wait", "Remember: always write the FINAL ranking using the original numbers from the question.", [tex("3^{30},\\; 9^{20},\\; 81^8")], null)
    );
  }
  render();
  return studioShell({ title: "Q73: Same-Base Exponent Bar Race", lead: "Compare giant powers without a calculator by unifying their base.", controls: [bar], stage, footer: foot });
}

/* ── 8. Q79 Challenge Factor-Out Mirror Matcher ── */
function mountQ79Challenge(root) {
  let part = "a";
  let step = 0;
  const stage = H("div", { class: "x2-stage" });
  const bar = H("div", { class: "x2-row" });
  const bA = pillBtn("Part (a): Hidden Bracket Cancel", () => { part = "a"; step = 0; render(); });
  const bB = pillBtn("Part (b): Base-3 Power Cleanup", () => { part = "b"; step = 0; render(); });
  const bNext = pillBtn("Next Visual Step →", () => { step = (step + 1) % 3; render(); });
  bar.append(bA, bB, bNext);
  const foot = H("div");

  function render() {
    bA.classList.toggle("on", part === "a");
    bB.classList.toggle("on", part === "b");
    const svg = mkSvg(232);
    if (part === "a") {
      const titles = ["Step 0: Original messy sums", "Step 1: Factor lowest power out of EVERY sum!", "Step 2: Identical brackets cancel → x⁶ × x² = x⁸"];
      stxt(svg, 330, 20, titles[step], { size: 13, fill: "#1e3a8a" });
      // Two fractions side by side
      const pairs = [
        { x: 170, top: step === 0 ? "x + x³ + x⁵" : "x (1 + x² + x⁴)", bot: step === 0 ? "x⁻¹ + x⁻³ + x⁻⁵" : "x⁻⁵ (x⁴ + x² + 1)", res: "x / x⁻⁵ = x⁶" },
        { x: 490, top: step === 0 ? "x + x⁻³ + x⁵" : "x⁻³ (x⁴ + 1 + x⁸)", bot: step === 0 ? "x⁻¹ + x³ + x⁻⁵" : "x⁻⁵ (x⁴ + x⁸ + 1)", res: "x⁻³ / x⁻⁵ = x²" },
      ];
      stxt(svg, 330, 108, "×", { size: 22, fill: "#0f172a" });
      pairs.forEach((p) => {
        S("rect", { x: p.x - 132, y: 44, width: 264, height: 48, rx: 9, fill: step >= 1 ? "#fef3c7" : "#eff6ff", stroke: step >= 1 ? "#d97706" : "#3b82f6", "stroke-width": 1.8 }, svg);
        stxt(svg, p.x, 68, p.top, { size: 14, fill: "#0f172a" });
        S("line", { x1: p.x - 136, y1: 104, x2: p.x + 136, y2: 104, stroke: "#0f172a", "stroke-width": 2.6 }, svg);
        S("rect", { x: p.x - 132, y: 116, width: 264, height: 48, rx: 9, fill: step >= 1 ? "#fef3c7" : "#fff1f2", stroke: step >= 1 ? "#d97706" : "#e11d48", "stroke-width": 1.8 }, svg);
        stxt(svg, p.x, 140, p.bot, { size: 14, fill: "#0f172a" });
        if (step === 2) {
          S("line", { x1: p.x - 60, y1: 86, x2: p.x + 110, y2: 50, stroke: "#e11d48", "stroke-width": 3 }, svg);
          S("line", { x1: p.x - 60, y1: 158, x2: p.x + 110, y2: 122, stroke: "#e11d48", "stroke-width": 3 }, svg);
          S("rect", { x: p.x - 86, y: 178, width: 172, height: 36, rx: 9, fill: "#d1fae5", stroke: "#059669", "stroke-width": 2 }, svg);
          stxt(svg, p.x, 196, p.res, { size: 14, fill: "#065f46" });
        }
      });
      foot.replaceChildren(
        step === 2
          ? doneBanner("done", "Pulling out the smallest power exposes identical brackets!", [tex("\\dfrac{x}{x^{-5}} \\times \\dfrac{x^{-3}}{x^{-5}} = x^6 \\times x^2 = x^8")], "x⁸")
          : banner("wait", "Click 'Next Visual Step' to see the hidden matching bracket appear.", [tex("\\dfrac{x(1+x^2+x^4)}{x^{-5}(x^4+x^2+1)}")], null)
      );
    } else {
      const stages = [
        { lbl: "81 = 3⁴, 27 = 3³ & flip ÷ to ×", b1: "3⁻³² y⁻⁴⁰ / z²⁴", b2: "3³⁰ y⁴⁰ z²⁰ / (5 z⁵)", note: "Watch y⁻⁴⁰ × y⁴⁰ = y⁰ = 1 vanish!" },
        { lbl: "Combine each base's exponents:", b1: "Base 3: −32 + 30 = −2", b2: "Base y: 0 | Base z: −9", note: "Both 3⁻² and z⁻⁹ drop downstairs!" },
        { lbl: "Final positive-index answer:", b1: "1 / (3² · 5 · z⁹)", b2: "1 / (45 z⁹)", note: "3² × 5 = 9 × 5 = 45" },
      ];
      const cur = stages[step];
      stxt(svg, 330, 24, cur.lbl, { size: 13.5, fill: "#1e3a8a" });
      S("rect", { x: 34, y: 54, width: 280, height: 84, rx: 12, fill: "#eff6ff", stroke: "#2563eb", "stroke-width": 2 }, svg);
      stxt(svg, 174, 96, cur.b1, { size: 16, fill: "#0f172a" });
      S("rect", { x: 346, y: 54, width: 280, height: 84, rx: 12, fill: step === 2 ? "#d1fae5" : "#fffbeb", stroke: step === 2 ? "#059669" : "#d97706", "stroke-width": 2 }, svg);
      stxt(svg, 486, 96, cur.b2, { size: 16, fill: step === 2 ? "#065f46" : "#0f172a" });
      S("rect", { x: 34, y: 162, width: 592, height: 42, rx: 9, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.4 }, svg);
      stxt(svg, 330, 183, cur.note, { size: 13, fill: "#334155" });
      foot.replaceChildren(
        step === 2
          ? doneBanner("done", "y vanishes cleanly (y⁰ = 1), leaving 1 / (45z⁹):", [tex("\\dfrac{3^{-2} y^0 z^{-9}}{5} = \\dfrac{1}{45z^9}")], "1 / (45z⁹)")
          : banner("wait", "Click 'Next Visual Step' to combine bases 3, y, z.", [tex("81 = 3^4,\\; 27 = 3^3")], null)
      );
    }
    stage.replaceChildren(svg);
  }
  render();
  return studioShell({ title: "Q79: Challenge Factor-Out & Base-3 Lab", lead: "Visualizing why factoring out the smallest index unlocks instant cancellation.", controls: [bar], stage, footer: foot });
}

/* ── 9. Q80 Live (p, q, k) Zero-Exponent Balance ── */
function mountQ80Balance(root) {
  const pSl = slider({ label: "p (power of 4/25)", min: -4, max: 5, step: 1, value: 1 });
  const qSl = slider({ label: "q (power of 2.5)", min: -4, max: 5, step: 1, value: -1 });
  const kSl = slider({ label: "k (power of 8/125)", min: -4, max: 5, step: 1, value: -1 });
  const stage = H("div", { class: "x2-stage" });
  const presets = H("div", { class: "x2-row" });
  presets.append(
    pillBtn("Preset 1: (1, -1, -1)", () => { pSl.set(1); qSl.set(-1); kSl.set(-1); }),
    pillBtn("Preset 2: (4, -1, -3)", () => { pSl.set(4); qSl.set(-1); kSl.set(-3); }),
    pillBtn("Preset 3: (2, 1, -1)", () => { pSl.set(2); qSl.set(1); kSl.set(-1); })
  );
  const foot = H("div");

  function render() {
    const p = pSl.get(), q = qSl.get(), k = kSl.get();
    const E = 2 * p - q + 3 * k;
    const hit = E === 0;
    const svg = mkSvg(215);

    // Unified base conversion strip
    S("rect", { x: 24, y: 12, width: 612, height: 42, rx: 9, fill: "#eff6ff", stroke: "#93c5fd", "stroke-width": 1.5 }, svg);
    stxt(svg, 330, 33, `(2/5)²ᵖ × (2/5)⁻ᵠ × (2/5)³ᵏ  =  (2/5)²ᵖ⁻ᵠ⁺³ᵏ`, { size: 13.5, fill: "#1e3a8a" });

    // Live gauge number line for exponent E in [-10, 10]
    const cx = 330, gy = 112;
    S("line", { x1: 60, y1: gy, x2: 600, y2: gy, stroke: "#cbd5e1", "stroke-width": 6, "stroke-linecap": "round" }, svg);
    // Target 0 zone
    S("rect", { x: cx - 24, y: gy - 26, width: 48, height: 52, rx: 10, fill: hit ? "#d1fae5" : "#fef3c7", stroke: hit ? "#059669" : "#d97706", "stroke-width": 2.2 }, svg);
    stxt(svg, cx, gy - 36, "TARGET = 0", { size: 10.5, fill: hit ? "#047857" : "#b45309" });
    stxt(svg, cx, gy + 38, "(2/5)⁰ = 1", { size: 11, fill: "#047857" });

    const clamped = Math.max(-10, Math.min(10, E));
    const px = cx + (clamped / 10) * 240;
    S("circle", { cx: px, cy: gy, r: 15, fill: hit ? "#059669" : "#2563eb", stroke: "#ffffff", "stroke-width": 2.5 }, svg);
    stxt(svg, px, gy, String(E), { size: 13, fill: "#ffffff" });

    S("rect", { x: 24, y: 168, width: 612, height: 34, rx: 8, fill: hit ? "#ecfdf5" : "#f8fafc", stroke: hit ? "#059669" : "#cbd5e1", "stroke-width": 1.6 }, svg);
    stxt(svg, 330, 185, `2(${p}) − (${q}) + 3(${k}) = ${E}   ⇒   (2/5)${sup(E)} ${hit ? "= 1  ✓ VALID SET!" : "≠ 1"}`, { size: 13, fill: hit ? "#065f46" : "#334155" });

    stage.replaceChildren(svg);
    foot.replaceChildren(
      hit
        ? doneBanner("done", `Valid solution found: p = ${p}, q = ${q}, k = ${k}!`, [tex(`2(${p}) - (${q}) + 3(${k}) = 0 \\implies \\left(\\dfrac{2}{5}\\right)^0 = 1`)], "= 1 ✓")
        : banner("wait", "Adjust p, q, k sliders until the total exponent hits 0!", [tex(`\\left(\\dfrac{2}{5}\\right)^{2p-q+3k} = \\left(\\dfrac{2}{5}\\right)^{${E}}`)], null)
    );
  }
  pSl.on(render); qSl.on(render); kSl.on(render); render();
  return studioShell({ title: "Q80: Zero-Exponent Balance Explorer", lead: "Explore infinitely many (p, q, k) sets that make (2/5)²ᵖ⁻ᵠ⁺³ᵏ = 1.", controls: [presets, pSl.el, qSl.el, kSl.el], stage, footer: foot });
}

/* ── Registry of all 35 JM24 (A) visual labs ── */
const LABS = {
  q1: (r) => mountSignCopyLab(r, {
    title: "Q1: Outside Minus Shield Trap",
    lead: "See why −(6w⁹)² stays NEGATIVE while (−6w⁹)² would turn positive.",
    n: 2, outMinus: true, inMinus: false, copyLabel: "6w⁹",
    ruleNote: "The minus sits OUTSIDE the bracket — ONLY (6w⁹) is squared!",
    signVerdict: "Result = −(36w¹⁸) = −36w¹⁸  (outside minus is NEVER squared!)",
    exprTex: "-(6w^9)^2", doneTitle: "Outside minus stays negative:", doneTex: "-(6w^9)^2 = -(6w^9)(6w^9) = -36w^{18}", ansText: "-36w¹⁸",
  }),
  q3: (r) => mountPowerBeamLab(r, {
    title: "Q3: Power Distributor Beam",
    lead: "Beam the outer square onto the coefficient 3 AND both variables.",
    outer: "2",
    factors: [
      { role: "Coefficient", raw: "3", beamed: "3²", final: "9", placeNote: "3×3 = 9 (don't write 6!)" },
      { role: "Variable u", raw: "u³", beamed: "(u³)²", final: "u⁶", placeNote: "3 × 2 = 6" },
      { role: "Variable v", raw: "v²", beamed: "(v²)²", final: "v⁴", placeNote: "2 × 2 = 4" },
    ],
    tip0: "Common mistake: forgetting to square the coefficient 3!",
    tip1: "Law 4 & Law 3: EVERY factor inside gets power 2.",
    tip2: "Final result: 9 u⁶ v⁴",
    tex0: "(3u^3 v^2)^2", tex1: "3^2 (u^3)^2 (v^2)^2", doneTitle: "All 3 factors squared:", doneTex: "(3u^3 v^2)^2 = 3^2 u^{3\\times 2} v^{2\\times 2} = 9u^6 v^4", ansText: "9u⁶v⁴",
  }),
  q5: (r) => mountPowerBeamLab(r, {
    title: "Q5: Fraction Power Beam",
    lead: "Outer power 7 beams onto BOTH numerator m and denominator n⁶.",
    outer: "7",
    factors: [
      { role: "Numerator (Up)", raw: "m", beamed: "m⁷", final: "m⁷", placeNote: "stays upstairs" },
      { role: "Denominator (Down)", raw: "n⁶", beamed: "(n⁶)⁷", final: "n⁴²", placeNote: "6 × 7 = 42 downstairs", floor: "den" },
    ],
    tip0: "Law 5: (a/b)ⁿ = aⁿ / bⁿ applies to both top and bottom.",
    tip1: "Numerator gets 7; denominator multiplies 6 × 7.",
    tip2: "Final result: m⁷ / n⁴²",
    tex0: "\\left(\\dfrac{m}{n^6}\\right)^7", tex1: "\\dfrac{m^7}{(n^6)^7}", doneTitle: "Top & bottom raised to power 7:", doneTex: "\\dfrac{m^7}{(n^6)^7} = \\dfrac{m^7}{n^{42}}", ansText: "m⁷ / n⁴²",
  }),
  q7: (r) => mountSignCopyLab(r, {
    title: "Q7: Odd Power Keeps Minus Sign",
    lead: "Unfold 3 copies of (−3)/(a⁵b²) and pair up (−)(−) = + to see the leftover minus.",
    n: 3, outMinus: false, inMinus: true, copyLabel: "−3 / (a⁵b²)",
    ruleNote: "Minus sits INSIDE the bracket with ODD power 3 → 1 pair (+) + 1 leftover (−)!",
    signVerdict: "(−3)³ = −27;  a⁵ˣ³ = a¹⁵;  b²ˣ³ = b⁶  →  −27 / (a¹⁵b⁶)",
    exprTex: "\\left(\\dfrac{-3}{a^5 b^2}\\right)^3", doneTitle: "Odd power 3 leaves one minus:", doneTex: "\\dfrac{(-3)^3}{(a^5)^3(b^2)^3} = -\\dfrac{27}{a^{15}b^6}", ansText: "-27 / (a¹⁵b⁶)",
  }),
  q9: (r) => mountFractionElevatorLab(r, {
    title: "Q9: Cancel Inside First, Then Raise",
    lead: "Cancel 2 matching m's across the bar BEFORE applying outer power 4.",
    flipLabel: "1. Cancel 2 Pairs of m", cancelLabel: "2. Apply Outer Power 4",
    initial: [{ floor: "up", label: "m⁷", sub: "7 copies upstairs" }, { floor: "dn", label: "m²", sub: "2 copies downstairs" }],
    afterFlip: [{ floor: "up", label: "(m⁵)⁴", sub: "7 − 2 = 5 survive!", moved: true }],
    afterCancel: [{ floor: "up", label: "m²⁰", sub: "5 × 4 = 20" }],
    startNote: "Simplify inside first: 7 upstairs vs 2 downstairs.", midNote: "5 copies of m survive upstairs! Now apply power 4.",
    startTex: "\\left(\\dfrac{m^7}{m^2}\\right)^4", midTex: "(m^{7-2})^4 = (m^5)^4",
    doneTitle: "Simplify inside, then multiply powers:", doneTex: "(m^5)^4 = m^{5\\times 4} = m^{20}", ansText: "m²⁰",
  }),
  q10: (r) => mountFractionElevatorLab(r, {
    title: "Q10: Bigger Index Downstairs Wins",
    lead: "4 copies upstairs cancel 4 copies downstairs, leaving 5 survivors downstairs.",
    flipLabel: "1. Cancel 4 Pairs (Big − Small)", cancelLabel: "2. Cube Top & Bottom",
    initial: [{ floor: "up", label: "b⁴", sub: "4 upstairs" }, { floor: "dn", label: "b⁹", sub: "9 downstairs (bigger!)" }],
    afterFlip: [{ floor: "up", label: "1", sub: "all 4 cancelled" }, { floor: "dn", label: "(b⁵)³", sub: "9 − 4 = 5 survive!", moved: true }],
    afterCancel: [{ floor: "up", label: "1", sub: "1³ = 1" }, { floor: "dn", label: "b¹⁵", sub: "5 × 3 = 15" }],
    startNote: "b⁴ ÷ b⁹ = b⁴ / b⁹: denominator has 5 more b's!", midNote: "1 / b⁵ stays inside; now cube both floors.",
    startTex: "(b^4 \\div b^9)^3", midTex: "\\left(\\dfrac{1}{b^5}\\right)^3",
    doneTitle: "5 survivors downstairs cubed → b¹⁵:", doneTex: "\\left(\\dfrac{1}{b^5}\\right)^3 = \\dfrac{1}{b^{15}}", ansText: "1 / b¹⁵",
  }),
  q11: (r) => mountSignCopyLab(r, {
    title: "Q11: Odd Power (−) Times Another (−)",
    lead: "First bracket has 5 minuses (odd → −), then multiplies (−q³) to flip POSITIVE!",
    n: 5, outMinus: false, inMinus: true, copyLabel: "−2q⁴",
    ruleNote: "5 copies of (−2q⁴) give −32q²⁰ (odd minuses), then × (−q³) makes it POSITIVE!",
    extraNote: "Final step: (−32q²⁰) × (−q³)  →  (−)(−) = +32, and q²⁰⁺³ = q²³!",
    signVerdict: "6 minuses total (5 + 1 = EVEN!) → +32q²³",
    exprTex: "(-2q^4)^5 \\times (-q^3)", doneTitle: "5 minuses + 1 minus = 6 (Positive!):", doneTex: "-32q^{20} \\times (-q^3) = 32q^{23}", ansText: "32q²³",
  }),
  q15: (r) => mountPowerBeamLab(r, {
    title: "Q15: Combine Inside Before Squaring",
    lead: "Merge x⁴ × x⁷ = x¹¹ first, then beam the outer square onto BOTH 7 and x¹¹.",
    outer: "2",
    factors: [
      { role: "Coefficient", raw: "7", beamed: "7²", final: "49", placeNote: "7² = 49" },
      { role: "Merged x (4+7)", raw: "x¹¹", beamed: "(x¹¹)²", final: "x²²", placeNote: "11 × 2 = 22" },
    ],
    tip0: "Step 1 inside bracket: x⁴ × x⁷ = x⁴⁺⁷ = x¹¹.",
    tip1: "Now beam outer square to BOTH 7 and x¹¹!",
    tip2: "Final result: 49x²²",
    tex0: "(7x^4 \\times x^7)^2 = (7x^{11})^2", tex1: "7^2 (x^{11})^2", doneTitle: "Merge inside, then square both:", doneTex: "(7x^{11})^2 = 49x^{22}", ansText: "49x²²",
  }),
  q19: (r) => mountZeroRecipLab(r, {
    title: "Q19: Why (−13)⁰ = 1 (Not 0, Not −1!)",
    lead: "Step down powers dividing by (−13) each time to prove (−13)⁰ = 1.",
    doneTitle: "Any non-zero base to power 0 equals 1:", ansText: "25",
    steps: [
      { btn: "Divide Down Pattern", cards: [{ top: "Power 2", mid: "(−13)² = 169", bot: "÷ (−13)" }, { top: "Power 1", mid: "(−13)¹ = −13", bot: "÷ (−13)" }, { top: "Power 0", mid: "(−13)⁰ = 1", bot: "−13 ÷ −13 = 1!", bg: "#d1fae5", st: "#059669" }], note: "Each step down divides by (−13), so (−13)⁰ = (−13) ÷ (−13) = +1!", tex: "(-13)^0 = 1" },
      { btn: "Evaluate 5² × 1", cards: [{ top: "First term", mid: "5² = 25", bot: "5 × 5" }, { top: "Second term", mid: "(−13)⁰ = 1", bot: "even negative base!", bg: "#d1fae5", st: "#059669" }, { top: "Product", mid: "25 × 1 = 25", bot: "final value", bg: "#dbeafe", st: "#2563eb" }], joiner: "×", note: "Watch out: (−13)⁰ = +1 (minus is INSIDE bracket!).", tex: "5^2 \\times (-13)^0 = 25 \\times 1 = 25" },
    ],
  }),
  q21: (r) => mountZeroRecipLab(r, {
    title: "Q21: Negative Index Flips the Fraction",
    lead: "The minus sign in the exponent flips 8/5 upside down to 5/8!",
    doneTitle: "Flip fraction for minus, then square:", ansText: "25/64",
    steps: [
      { btn: "Start: (8/5)⁻²", cards: [{ top: "Original Fraction", mid: "(8 / 5)⁻²", bot: "negative exponent!", bg: "#ffe4e6", st: "#e11d48" }], note: "Negative exponent means reciprocal: swap numerator & denominator!", tex: "\\left(\\dfrac{8}{5}\\right)^{-2}" },
      { btn: "Flip Fraction!", cards: [{ top: "Reciprocal!", mid: "(5 / 8)⁺²", bot: "8 & 5 swapped; −2 → +2", bg: "#fef3c7", st: "#d97706" }], note: "Swapping 8 and 5 uses up the negative sign on the exponent!", tex: "= \\left(\\dfrac{5}{8}\\right)^2" },
      { btn: "Square Both", cards: [{ top: "Numerator", mid: "5² = 25", bot: "top", bg: "#d1fae5", st: "#059669" }, { top: "Denominator", mid: "8² = 64", bot: "bottom", bg: "#d1fae5", st: "#059669" }], joiner: "÷", note: "Final value: 25/64.", tex: "= \\dfrac{5^2}{8^2} = \\dfrac{25}{64}" },
    ],
  }),
  q23: (r) => mountZeroRecipLab(r, {
    title: "Q23: Negative Indices & Divide-Flip",
    lead: "Turn both negative indices into fractions first, then flip the divisor.",
    doneTitle: "Convert negative indices, then multiply by reciprocal:", ansText: "-3",
    steps: [
      { btn: "Flip Negative Powers", cards: [{ top: "(−3)⁻³", mid: "1 / (−3)³", bot: "= −1/27", bg: "#ffe4e6", st: "#e11d48" }, { top: "9⁻²", mid: "1 / 9²", bot: "= 1/81", bg: "#eff6ff", st: "#2563eb" }], joiner: "÷", note: "Move both bases downstairs with positive exponents.", tex: "\\dfrac{1}{(-3)^3} \\div \\dfrac{1}{9^2} = -\\dfrac{1}{27} \\div \\dfrac{1}{81}" },
      { btn: "Change ÷ to × 81", cards: [{ top: "Keep", mid: "−1 / 27", bot: "first fraction", bg: "#eff6ff", st: "#2563eb" }, { top: "Flip Divisor", mid: "× 81", bot: "81 ÷ 27 = 3!", bg: "#d1fae5", st: "#059669" }], joiner: "→", note: "−(1/27) × 81 = −81/27 = −3.", tex: "-\\dfrac{1}{27} \\times 81 = -3" },
    ],
  }),
  q25: (r) => mountFractionElevatorLab(r, {
    title: "Q25: Double Flip Elevator",
    lead: "Negative outer power −4 sends t³ straight upstairs as t¹²!",
    flipLabel: "1. Multiply Power (t³)⁻⁴", cancelLabel: "2. Send t⁻¹² Upstairs!",
    initial: [{ floor: "up", label: "1", sub: "1⁻⁴ = 1" }, { floor: "dn", label: "(t³)⁻⁴", sub: "negative outer power", neg: true }],
    afterFlip: [{ floor: "up", label: "1", sub: "stays 1" }, { floor: "dn", label: "t⁻¹²", sub: "negative downstairs → send UP!", neg: true }],
    afterCancel: [{ floor: "up", label: "t¹²", sub: "sign flipped −12 → +12!" }],
    startNote: "Shortcut: (1/t³)⁻⁴ = (t³)⁺⁴ = t¹²!", midNote: "t⁻¹² downstairs rides the elevator upstairs and becomes +t¹²!",
    startTex: "\\left(\\dfrac{1}{t^3}\\right)^{-4}", midTex: "\\dfrac{1}{t^{-12}}",
    doneTitle: "Negative exponent downstairs flips upstairs:", doneTex: "\\dfrac{1}{t^{-12}} = t^{12}", ansText: "t¹²",
  }),
  q29: (r) => mountFractionElevatorLab(r, {
    title: "Q29: Negative-Index Elevator",
    lead: "Send y⁻² downstairs and y⁻⁷ upstairs so EVERY exponent is positive!",
    flipLabel: "1. Ride the Elevator!", cancelLabel: "2. Cancel Numbers & Merge y",
    initial: [{ floor: "up", label: "15 × 2 = 30", sub: "numbers" }, { floor: "up", label: "y⁴", sub: "stays up" }, { floor: "up", label: "y⁻²", sub: "send DOWN!", neg: true }, { floor: "dn", label: "3", sub: "divides 30" }, { floor: "dn", label: "y⁻⁷", sub: "send UP!", neg: true }],
    afterFlip: [{ floor: "up", label: "30", sub: "30 ÷ 3 = 10" }, { floor: "up", label: "y⁴ · y⁷", sub: "y⁻⁷ moved UP!", moved: true }, { floor: "dn", label: "3", sub: "" }, { floor: "dn", label: "y²", sub: "y⁻² moved DOWN!", moved: true }],
    afterCancel: [{ floor: "up", label: "10", sub: "30/3 = 10" }, { floor: "up", label: "y⁹", sub: "4 + 7 − 2 = 9" }],
    startNote: "Red tiles have negative indices — click 'Ride the Elevator' to cross the bar!", midNote: "Now all exponents are positive: y¹¹ / y² = y⁹ and 30 / 3 = 10!",
    startTex: "\\dfrac{15y^4 \\times 2y^{-2}}{3y^{-7}}", midTex: "\\dfrac{30 y^4 y^7}{3 y^2}",
    doneTitle: "Clean positive-index result:", doneTex: "10 y^{4 + 7 - 2} = 10 y^9", ansText: "10y⁹",
  }),
  q31: (r) => mountPowerBeamLab(r, {
    title: "Q31: Whole Bracket Drops Downstairs",
    lead: "Outer −2 sends the ENTIRE bracket (3p²) downstairs, then squares BOTH 3 and p².",
    outer: "−2",
    factors: [
      { role: "Coefficient 3", raw: "3", beamed: "1 / 3²", final: "1 / 9", placeNote: "downstairs!", floor: "den" },
      { role: "Variable p²", raw: "p²", beamed: "1 / (p²)²", final: "1 / p⁴", placeNote: "2×2 = 4 downstairs!", floor: "den" },
    ],
    tip0: "First rewrite (3p²)⁻² = 1 / (3p²)² so the whole bracket moves downstairs.",
    tip1: "Now square BOTH 3 (→ 9) and p² (→ p⁴) in the denominator!",
    tip2: "Final result: 1 / (9p⁴)",
    tex0: "(3p^2)^{-2} = \\dfrac{1}{(3p^2)^2}", tex1: "\\dfrac{1}{3^2 (p^2)^2}", doneTitle: "Both 3 and p² squared downstairs:", doneTex: "\\dfrac{1}{3^2 p^{2\\times 2}} = \\dfrac{1}{9p^4}", ansText: "1 / (9p⁴)",
  }),
  q33: (r) => mountPowerBeamLab(r, {
    title: "Q33: Multiply Powers, Then Flip Negative",
    lead: "Beam power 4 to top & bottom, then send u⁻¹⁶ downstairs!",
    outer: "4",
    factors: [
      { role: "Numerator u⁻⁴", raw: "u⁻⁴", beamed: "u⁻¹⁶", final: "1 / u¹⁶", placeNote: "negative → moves DOWN!", floor: "den" },
      { role: "Denominator v³", raw: "v³", beamed: "v¹²", final: "1 / v¹²", placeNote: "stays downstairs", floor: "den" },
    ],
    tip0: "Step 1: Distribute power 4 to u⁻⁴ and v³.",
    tip1: "u⁻¹⁶ is negative upstairs — it rides the elevator downstairs to join v¹²!",
    tip2: "Final result: 1 / (u¹⁶ v¹²)",
    tex0: "\\left(\\dfrac{u^{-4}}{v^3}\\right)^4", tex1: "\\dfrac{u^{-16}}{v^{12}}", doneTitle: "u⁻¹⁶ drops downstairs beside v¹²:", doneTex: "\\dfrac{u^{-16}}{v^{12}} = \\dfrac{1}{u^{16}v^{12}}", ansText: "1 / (u¹⁶v¹²)",
  }),
  q37: (r) => mountPowerBeamLab(r, {
    title: "Q37: Expand Bottom Bracket First",
    lead: "Expand (xy³)⁴ = x⁴y¹² downstairs before cancelling with x⁸y¹³ upstairs.",
    outer: "4",
    factors: [
      { role: "x pair (8 vs 4)", raw: "x⁸ / x⁴", beamed: "x⁸⁻⁴", final: "x⁴", placeNote: "4 survive upstairs" },
      { role: "y pair (13 vs 12)", raw: "y¹³ / (y³)⁴", beamed: "y¹³ / y¹²", final: "y¹ = y", placeNote: "1 survives upstairs" },
    ],
    tip0: "Don't forget x¹ inside (xy³)⁴ becomes x⁴!",
    tip1: "Now subtract bottom powers from top powers: x⁸⁻⁴ and y¹³⁻¹².",
    tip2: "Final result: x⁴y",
    tex0: "\\dfrac{x^8 y^{13}}{(xy^3)^4}", tex1: "\\dfrac{x^8 y^{13}}{x^4 y^{12}}", doneTitle: "Cancel matching x's and y's:", doneTex: "x^{8-4} y^{13-12} = x^4 y", ansText: "x⁴y",
  }),
  q39: (r) => mountFractionElevatorLab(r, {
    title: "Q39: Watch p⁻⁴ Cancel & Minus Survive!",
    lead: "Expand top power −2, cancel p⁻⁴ top & bottom, and flip negative q's.",
    flipLabel: "1. Expand Top & Flip Negatives", cancelLabel: "2. Cancel p⁴ & q's",
    initial: [{ floor: "up", label: "p⁻⁴", sub: "2×(−2)", neg: true }, { floor: "up", label: "q⁻¹⁰", sub: "5×(−2)", neg: true }, { floor: "dn", label: "−1", sub: "minus sign!" }, { floor: "dn", label: "p⁻⁴", sub: "matches top!", neg: true }, { floor: "dn", label: "q⁻¹", sub: "send UP!", neg: true }],
    afterFlip: [{ floor: "up", label: "p⁴ · q¹", sub: "flipped UP", moved: true }, { floor: "dn", label: "−1", sub: "minus stays" }, { floor: "dn", label: "p⁴ · q¹⁰", sub: "flipped DOWN", moved: true }],
    afterCancel: [{ floor: "up", label: "−1", sub: "p⁴ cancelled!" }, { floor: "dn", label: "q⁹", sub: "10 − 1 = 9 left" }],
    startNote: "Expand (p²q⁵)⁻² = p⁻⁴q⁻¹⁰ first, then cross the fraction bar!", midNote: "p⁴ cancels p⁴ completely! q¹⁰ downstairs beats q¹ upstairs by 9.",
    startTex: "\\dfrac{p^{-4}q^{-10}}{-p^{-4}q^{-1}}", midTex: "-\\dfrac{p^4 q^1}{p^4 q^{10}}",
    doneTitle: "p cancels completely; −1/q⁹ remains:", doneTex: "-q^{-10-(-1)} = -q^{-9} = -\\dfrac{1}{q^9}", ansText: "-1 / q⁹",
  }),
  q41: (r) => mountFractionElevatorLab(r, {
    title: "Q41: Clean Inside → Flip Fraction → Cube",
    lead: "Move x⁻³ down and y⁻⁵ up inside first; then outer −3 flips the fraction!",
    flipLabel: "1. Clean Inside (Flip x⁻³, y⁻⁵)", cancelLabel: "2. Flip for −3 & Cube!",
    initial: [{ floor: "up", label: "x⁻³", sub: "send DOWN", neg: true }, { floor: "up", label: "y⁴", sub: "stays UP" }, { floor: "dn", label: "7 · x²", sub: "stays DOWN" }, { floor: "dn", label: "y⁻⁵", sub: "send UP", neg: true }],
    afterFlip: [{ floor: "up", label: "y⁹", sub: "y⁴ · y⁵", moved: true }, { floor: "dn", label: "7x⁵", sub: "7 · x² · x³", moved: true }],
    afterCancel: [{ floor: "up", label: "343x¹⁵", sub: "(7x⁵)³ flipped UP!" }, { floor: "dn", label: "y²⁷", sub: "(y⁹)³ flipped DOWN!" }],
    startNote: "Step 1: Tidy inside the bracket before touching the outer −3!", midNote: "Now (y⁹ / 7x⁵)⁻³ flips upside-down to (7x⁵ / y⁹)⁺³!",
    startTex: "\\left(\\dfrac{x^{-3}y^4}{7x^2 y^{-5}}\\right)^{-3}", midTex: "\\left(\\dfrac{y^9}{7x^5}\\right)^{-3} = \\left(\\dfrac{7x^5}{y^9}\\right)^3",
    doneTitle: "7³ = 343, (x⁵)³ = x¹⁵, (y⁹)³ = y²⁷:", doneTex: "\\dfrac{7^3 x^{15}}{y^{27}} = \\dfrac{343x^{15}}{y^{27}}", ansText: "343x¹⁵ / y²⁷",
  }),
  q43: (r) => mountFractionElevatorLab(r, {
    title: "Q43: Negative × Negative = Positive!",
    lead: "Watch k⁻² raised to −4 turn POSITIVE (+8), while h³ to −4 becomes h⁻¹².",
    flipLabel: "1. Multiply Powers & Merge", cancelLabel: "2. Drop h⁻⁶ Downstairs",
    initial: [{ floor: "up", label: "h⁻¹²", sub: "3×(−4)", neg: true }, { floor: "up", label: "k⁺⁸", sub: "(−2)(−4) = +8!" }, { floor: "up", label: "h⁶ · k¹", sub: "second bracket" }],
    afterFlip: [{ floor: "up", label: "h⁻⁶", sub: "−12 + 6 = −6", neg: true }, { floor: "up", label: "k⁹", sub: "8 + 1 = 9", moved: true }],
    afterCancel: [{ floor: "up", label: "k⁹", sub: "stays upstairs" }, { floor: "dn", label: "h⁶", sub: "h⁻⁶ drops down!" }],
    startNote: "First expand (h³k⁻²)⁻⁴ = h⁻¹²k⁸.", midNote: "Combine h⁻¹²·h⁶ = h⁻⁶ and k⁸·k¹ = k⁹; now drop h⁻⁶ downstairs!",
    startTex: "h^{-12}k^8 \\times h^6 k", midTex: "h^{-6}k^9",
    doneTitle: "Final positive-index form:", doneTex: "h^{-6}k^9 = \\dfrac{k^9}{h^6}", ansText: "k⁹ / h⁶",
  }),
  q47: (r) => mountSignCopyLab(r, {
    title: "Q47: Track Sign (−1)⁵ & Cross-Cancel",
    lead: "Second bracket has (−b²)⁵ → odd power keeps one minus; then cancel a & b!",
    n: 5, outMinus: false, inMinus: true, copyLabel: "−b² / a³",
    ruleNote: "Second bracket (−b²/a³)⁵ carries 5 minuses → −b¹⁰ / a¹⁵!",
    extraNote: "Multiply with first bracket (8a¹⁸ / b⁶): −8 · a¹⁸⁻¹⁵ · b¹⁰⁻⁶ = −8a³b⁴!",
    signVerdict: "Result = −8a³b⁴  (18−15=3 upstairs for a; 10−6=4 upstairs for b!)",
    exprTex: "\\left(\\dfrac{2a^6}{b^2}\\right)^3 \\times \\left(\\dfrac{-b^2}{a^3}\\right)^5",
    doneTitle: "Odd power 5 gives minus; cross-cancel a & b:", doneTex: "\\dfrac{8a^{18}}{b^6} \\times \\left(-\\dfrac{b^{10}}{a^{15}}\\right) = -8a^3 b^4", ansText: "-8a³b⁴",
  }),
  q49: (r) => mountFractionElevatorLab(r, {
    title: "Q49: Double Negative-Power Fraction Flip",
    lead: "Flip BOTH fractions using their negative outer powers (−2 and −1) before multiplying!",
    flipLabel: "1. Flip Both Fractions!", cancelLabel: "2. Multiply & Reduce 8/100",
    initial: [{ floor: "up", label: "10⁻² u⁻⁴", sub: "from (10u²)⁻²", neg: true }, { floor: "up", label: "u⁻⁴", sub: "from (u⁴)⁻¹", neg: true }, { floor: "dn", label: "v⁶", sub: "(v⁻³)⁻² = +6" }, { floor: "dn", label: "8⁻¹ v⁵", sub: "8⁻¹ goes UP!", neg: true }],
    afterFlip: [{ floor: "up", label: "8", sub: "8⁻¹ moved UP!", moved: true }, { floor: "dn", label: "10² = 100", sub: "10⁻² moved DOWN", moved: true }, { floor: "dn", label: "u⁴ · u⁴ = u⁸", sub: "u⁻⁴ moved DOWN", moved: true }, { floor: "dn", label: "v⁶ · v⁵ = v¹¹", sub: "both downstairs" }],
    afterCancel: [{ floor: "up", label: "2", sub: "8 ÷ 4 = 2" }, { floor: "dn", label: "25 u⁸ v¹¹", sub: "100 ÷ 4 = 25" }],
    startNote: "Every negative power crosses the fraction bar and turns positive!", midNote: "8/100 reduces by ÷4 to 2/25!",
    startTex: "\\dfrac{10^{-2}u^{-4}}{v^6} \\times \\dfrac{u^{-4}}{8^{-1}v^5}", midTex: "\\dfrac{8}{100 u^8 v^{11}}",
    doneTitle: "Reduce 8/100 = 2/25:", doneTex: "\\dfrac{8}{100 u^8 v^{11}} = \\dfrac{2}{25 u^8 v^{11}}", ansText: "2 / (25u⁸v¹¹)",
  }),
  q53: (r) => mountBaseUnmaskLab(r, {
    title: "Q53: Same Exponent → Merge Bases!",
    lead: "Reverse Law 4: aⁿ × bⁿ = (a × b)ⁿ merges 3ⁿ × 4ⁿ into 12ⁿ.",
    base: "12",
    terms: [
      { pos: "Factor 1", raw: "3ⁿ", unmasked: "(3)ⁿ", power: "(3×4)ⁿ", hint: "exponent = n", expTag: "shared n!" },
      { pos: "Factor 2", raw: "4ⁿ", unmasked: "(4)ⁿ", power: "12ⁿ", hint: "same exponent = n!", expTag: "3 × 4 = 12" },
    ],
    msg0: "Different bases (3 and 4), SAME exponent n!", msg1: "Pull the shared exponent n outside: (3 × 4)ⁿ.", msg2: "Multiply inside: 12ⁿ!",
    finalLine: "3ⁿ × 4ⁿ = (3 × 4)ⁿ = 12ⁿ", tex0: "3^n \\times 4^n", tex1: "(3\\times 4)^n", doneTitle: "Shared exponent merges bases:", doneTex: "3^n \\times 4^n = (3\\times 4)^n = 12^n", ansText: "12ⁿ",
  }),
  q55: (r) => mountBaseUnmaskLab(r, {
    title: "Q55: Unmask 16 = 4²",
    lead: "Replace 16 with 4² so both terms share base 4 and exponents add.",
    base: "4",
    terms: [
      { pos: "Term 1", raw: "4³ⁿ", unmasked: "4³ⁿ", power: "exp: 3n", hint: "already base 4", expTag: "3n" },
      { pos: "Term 2", raw: "16ⁿ", unmasked: "(4²)ⁿ", power: "4²ⁿ", hint: "16 = 4²", expTag: "2n" },
    ],
    msg0: "16 is base 4 in disguise (16 = 4²).", msg1: "(4²)ⁿ = 4²ⁿ — now both are base 4!", msg2: "Add indices: 3n + 2n = 5n → 4⁵ⁿ (or 2¹⁰ⁿ)!",
    finalLine: "4³ⁿ × 4²ⁿ = 4⁵ⁿ  (= 2¹⁰ⁿ)", tex0: "4^{3n} \\times 16^n", tex1: "4^{3n} \\times 4^{2n}", doneTitle: "Unify to base 4:", doneTex: "4^{3n} \\times (4^2)^n = 4^{3n+2n} = 4^{5n}", ansText: "4⁵ⁿ",
  }),
  q57: (r) => mountBaseUnmaskLab(r, {
    title: "Q57: Unmask 8 = 2³ and 4 = 2²",
    lead: "Convert numerator and denominator to base 2, subtract inside, then square!",
    base: "2",
    terms: [
      { pos: "Numerator", raw: "8ⁿ⁺¹", unmasked: "(2³)ⁿ⁺¹", power: "2³ⁿ⁺³", hint: "8 = 2³ (multiply BOTH n & 1!)", expTag: "3n + 3" },
      { pos: "Denominator", raw: "4", unmasked: "2²", power: "2²", hint: "4 = 2²", expTag: "− 2" },
    ],
    msg0: "Watch out: 3(n + 1) = 3n + 3, NOT 3n + 1!", msg1: "Inside fraction: 2³ⁿ⁺³⁻² = 2³ⁿ⁺¹.", msg2: "Apply outer square: 2²⁽³ⁿ⁺¹⁾ = 2⁶ⁿ⁺²!",
    finalLine: "(2³ⁿ⁺¹)² = 2⁶ⁿ⁺²", tex0: "\\left(\\dfrac{8^{n+1}}{4}\\right)^2", tex1: "\\left(\\dfrac{2^{3n+3}}{2^2}\\right)^2 = (2^{3n+1})^2", doneTitle: "Clean base-2 simplification:", doneTex: "(2^{3n+1})^2 = 2^{6n+2}", ansText: "2⁶ⁿ⁺²",
  }),
  q59: (r) => mountBaseUnmaskLab(r, {
    title: "Q59: All Base-3 Family (3, 9, 27)",
    lead: "Unmask 9 = 3² and 27 = 3³ — watch ALL the n's cancel out completely!",
    base: "3",
    terms: [
      { pos: "Top Left", raw: "3ⁿ⁺⁴", unmasked: "3ⁿ⁺⁴", power: "n + 4", hint: "base 3", expTag: "+ (n + 4)" },
      { pos: "Top Right", raw: "9ⁿ⁻¹", unmasked: "(3²)ⁿ⁻¹", power: "3²ⁿ⁻²", hint: "9 = 3²", expTag: "+ (2n − 2)" },
      { pos: "Bottom", raw: "27ⁿ⁺¹", unmasked: "(3³)ⁿ⁺¹", power: "3³ⁿ⁺³", hint: "27 = 3³", expTag: "− (3n + 3)" },
    ],
    msg0: "9 = 3² and 27 = 3³ belong to the base-3 family!", msg1: "Top total: 3³ⁿ⁺²; Bottom: 3³ⁿ⁺³!", msg2: "3n cancels 3n! Bottom is 1 larger → 1/3!",
    finalLine: "3³ⁿ⁺² / 3³ⁿ⁺³ = 1 / 3¹ = 1/3", tex0: "\\dfrac{3^{n+4}\\times 9^{n-1}}{27^{n+1}}", tex1: "\\dfrac{3^{3n+2}}{3^{3n+3}}", doneTitle: "All n terms cancel out!", doneTex: "\\dfrac{3^{3n+2}}{3^{3n+3}} = \\dfrac{1}{3}", ansText: "1/3",
  }),
  q63: mountQ63AppleTrap,
  q64: (r) => mountBaseUnmaskLab(r, {
    title: "Q64: Base-5 Family + Sign Watch",
    lead: "125 = 5³ and 25 = 5²; watch the odd outer power 5 keep a minus sign!",
    base: "5",
    terms: [
      { pos: "First Term", raw: "(125³)⁻²", unmasked: "((5³)³)⁻²", power: "5⁻¹⁸", hint: "3×3×(−2) = −18", expTag: "exp −18" },
      { pos: "Divisor", raw: "(−25⁻²)⁵", unmasked: "(−5⁻⁴)⁵", power: "−5⁻²⁰", hint: "odd power 5 → MINUS!", expTag: "÷ (−5⁻²⁰)" },
    ],
    msg0: "Rewrite 125 = 5³ and 25 = 5² carefully keeping the minus inside!", msg1: "5⁻¹⁸ ÷ (−5⁻²⁰) = −5⁻¹⁸⁻⁽⁻²⁰⁾!", msg2: "−18 + 20 = +2 → −5² = −25!",
    finalLine: "−5² = −25 (NOT +25!)", tex0: "(125^3)^{-2} \\div (-25^{-2})^5", tex1: "5^{-18} \\div (-5^{-20})", doneTitle: "Watch double negative in exponent:", doneTex: "-5^{-18-(-20)} = -5^2 = -25", ansText: "-25",
  }),
  q67: (r) => mountBaseUnmaskLab(r, {
    title: "Q67: Unmask 36 = 6²",
    lead: "Convert 36²⁰⁰ = 6⁴⁰⁰ so giant exponents add cleanly without a calculator.",
    base: "6",
    terms: [
      { pos: "Term 1", raw: "36²⁰⁰", unmasked: "(6²)²⁰⁰", power: "6⁴⁰⁰", hint: "36 = 6²", expTag: "2 × 200 = 400" },
      { pos: "Term 2", raw: "(6¹⁰¹)²", unmasked: "6¹⁰¹ˣ²", power: "6²⁰²", hint: "multiply powers", expTag: "101 × 2 = 202" },
    ],
    msg0: "Convert 36 to 6² so both factors share base 6.", msg1: "6⁴⁰⁰ × 6²⁰²: add the exponents!", msg2: "400 + 202 = 602 → 6⁶⁰²!",
    finalLine: "6⁴⁰⁰ × 6²⁰² = 6⁶⁰²", tex0: "36^{200}\\times(6^{101})^2", tex1: "6^{400}\\times 6^{202}", doneTitle: "Leave answer in index notation:", doneTex: "6^{400+202} = 6^{602}", ansText: "6⁶⁰²",
  }),
  q69: (r) => mountBaseUnmaskLab(r, {
    title: "Q69: Match Exponent 300!",
    lead: "Turn 8¹⁰⁰ into (2³)¹⁰⁰ = 2³⁰⁰ so BOTH factors share exponent 300!",
    base: "exponent 300",
    terms: [
      { pos: "Factor 1", raw: "3³⁰⁰", unmasked: "3³⁰⁰", power: "(3×2)³⁰⁰", hint: "exponent is 300", expTag: "same 300!" },
      { pos: "Factor 2", raw: "8¹⁰⁰", unmasked: "(2³)¹⁰⁰", power: "2³⁰⁰", hint: "8 = 2³ → 3×100 = 300!", expTag: "3 × 2 = 6" },
    ],
    msg0: "Trick: 8 = 2³ lifts exponent 100 up to 300 to match 3³⁰⁰!", msg1: "3³⁰⁰ · 2³⁰⁰ = (3 × 2)³⁰⁰!", msg2: "Answer: 6³⁰⁰ (Option A)!",
    finalLine: "3³⁰⁰ · 2³⁰⁰ = 6³⁰⁰  (Option A)", tex0: "3^{300}\\cdot 8^{100}", tex1: "3^{300}\\cdot 2^{300}", doneTitle: "Option A:", doneTex: "(3\\times 2)^{300} = 6^{300}", ansText: "A (6³⁰⁰)",
  }),
  q71: (r) => mountBaseUnmaskLab(r, {
    title: "Q71: Giant Base-2 Cancellation",
    lead: "Convert 1/8 = 1/2³ and 4 = 2² — out of 4040 twos, 4035 cancel!",
    base: "2",
    terms: [
      { pos: "Denominator", raw: "(1/8)¹³⁴⁵", unmasked: "1 / (2³)¹³⁴⁵", power: "1 / 2⁴⁰³⁵", hint: "3 × 1345 = 4035", expTag: "4035 downstairs" },
      { pos: "Numerator", raw: "4²⁰²⁰", unmasked: "(2²)²⁰²⁰", power: "2⁴⁰⁴⁰", hint: "2 × 2020 = 4040", expTag: "4040 upstairs" },
    ],
    msg0: "Unmask 8 = 2³ and 4 = 2².", msg1: "2⁴⁰⁴⁰ / 2⁴⁰³⁵: only 4040 − 4035 = 5 twos survive!", msg2: "2⁵ = 32 (Option C)!",
    finalLine: "2⁴⁰⁴⁰⁻⁴⁰³⁵ = 2⁵ = 32  (Option C)", tex0: "\\left(\\dfrac{1}{8}\\right)^{1345}\\cdot 4^{2020}", tex1: "\\dfrac{2^{4040}}{2^{4035}}", doneTitle: "Option C:", doneTex: "2^{4040-4035} = 2^5 = 32", ansText: "C (32)",
  }),
  q73: mountQ73BarRace,
  q77: (r) => mountBaseUnmaskLab(r, {
    title: "Q77: Simplify Algebra First, Then Base-2 Eval",
    lead: "Part (a) gives a²²/(8b¹²); Part (b) turns 4=2² and 8=2³ so powers collapse to 2⁵=32!",
    base: "2",
    terms: [
      { pos: "Part (a) M²N³", raw: "(a⁵/−b³)²(a⁴/2b²)³", unmasked: "(a¹⁰/b⁶)(a¹²/8b⁶)", power: "a²² / (8b¹²)", hint: "(−1)² = +1!", expTag: "a²² / (8b¹²)" },
      { pos: "Part (b) a=4, b=8", raw: "4²² / (8 × 8¹²)", unmasked: "2⁴⁴ / (2³ × 2³⁶)", power: "2⁴⁴⁻³⁹ = 2⁵", hint: "4=2², 8=2³", expTag: "2⁵ = 32!" },
    ],
    msg0: "In M², (−b³)² turns POSITIVE (+b⁶); in N³, 2³ = 8.", msg1: "Substitute a = 2² and b = 2³ → 2⁴⁴ / 2³⁹.", msg2: "44 − 39 = 5 → 2⁵ = 32 without a calculator!",
    finalLine: "(a) a²² / (8b¹²)   |   (b) 2⁵ = 32", tex0: "M^2 N^3 = \\dfrac{a^{22}}{8b^{12}}", tex1: "\\dfrac{2^{44}}{2^3 \\times 2^{36}} = 2^5", doneTitle: "Both parts verified:", doneTex: "M^2 N^3 = \\dfrac{a^{22}}{8b^{12}} = 32", ansText: "32",
  }),
  q78: (r) => mountBaseUnmaskLab(r, {
    title: "Q78: Reciprocal Base Matching (4/9 vs 3/2)",
    lead: "Rewrite BOTH sides as base (2/3) so you can equate their exponents!",
    base: "2/3",
    terms: [
      { pos: "Left Side", raw: "(4/9)ⁿ⁺²", unmasked: "((2/3)²)ⁿ⁺²", power: "(2/3)²ⁿ⁺⁴", hint: "4/9 = (2/3)²", expTag: "2n + 4" },
      { pos: "Right Side", raw: "(3/2)ⁿ⁻¹", unmasked: "((2/3)⁻¹)ⁿ⁻¹", power: "(2/3)⁻⁽ⁿ⁻¹⁾", hint: "3/2 = (2/3)⁻¹ (FLIP!)", expTag: "−n + 1" },
    ],
    msg0: "Notice 4/9 = (2/3)² and 3/2 is the RECIPROCAL (2/3)⁻¹!", msg1: "Same base (2/3) → equate exponents: 2n + 4 = −(n − 1)!", msg2: "2n + 4 = −n + 1 → 3n = −3 → n = −1!",
    finalLine: "2n + 4 = −n + 1  ⇒  3n = −3  ⇒  n = −1", tex0: "\\left(\\dfrac{4}{9}\\right)^{n+2} = \\left(\\dfrac{3}{2}\\right)^{n-1}", tex1: "2n + 4 = -(n - 1)", doneTitle: "Equate exponents of base 2/3:", doneTex: "3n = -3 \\implies n = -1", ansText: "n = -1",
  }),
  q79: mountQ79Challenge,
  q80: mountQ80Balance,
};

export function hasGraphic(id) {
  return Boolean(LABS[id]);
}

export function mountGraphic(id, root, part) {
  root.replaceChildren();
  const fn = LABS[id];
  if (fn) root.append(fn(root, part));
}
