import {workingPanel} from "../../engine/widgets/s1-predict.js";
/**
 * Interactive tools for S1 JM10 (A) Simple Polynomials — Laws of Indices.
 *
 * Tactile click-to-cancel & click-to-interact tools for ALL 17 diamond (◆)
 * questions, styled with crisp KaTeX cards and direct manipulation on every tile:
 *   q6  — Click-to-Count Factor Strip (y⁵ × 3y³ = 3y⁸)
 *   q12 — Click-to-Count 3-Factor Rail (3x × 2x³ × 4x⁷ = 24x¹¹)
 *   q21 — Click-to-Cancel Fraction Lab (−24y¹² / −4y⁹ = 6y³)
 *   q22 — Click-to-Cancel Division Bar (9a⁸ ÷ 3a² = 3a⁶)
 *   q24 — Click-to-Cancel Negative Divisor (20x³ ÷ (−4x²) = −5x)
 *   q26 — Click-to-Cancel 2-Variable Matrix ((22y⁴z⁴) ÷ (−11yz³) = −2y³z)
 *   q34 — Click-to-Apply Power Cloner ((2x⁴y)³ = 8x¹²y³)
 *   q35 — Click-to-Distribute Power Lab ((2x²y³)³ = 8x⁶y⁹)
 *   q36 — Click-to-Apply Big Coefficient ((12x⁴y²)² = 144x⁸y⁴)
 *   q39 — Click-to-Pair Signs & Variables ((−xy³)(−7x⁴y) = 7x⁵y⁴)
 *   q42 — Click-to-Pair Triple-Bracket Signs ((5c⁶d⁹)(−4c²d⁷)(−2cd³) = 40c⁹d¹⁹)
 *   q45 — Click-to-Cancel Pipeline (4m⁸ × (−3m²) ÷ 6m⁷ = −2m³)
 *   q48 — Click-to-Cancel Top-vs-Bottom Lab (5m⁴n³(−9n⁷m²) / −3m⁸n = 15n⁹/m²)
 *   q52 — Click-to-Pair Negative Base ((−2a²b³)² = 4a⁴b⁶)
 *   q57 — Click-to-Pair & Combine ((−3m²)⁴(4m³) = 324m¹¹)
 *   q60 — Click-to-Cancel Nested Power Grid ([(m⁵)⁴] ÷ (m³) = m¹⁷)
 *   q63 — Click-to-Cancel Fraction Tower ((2x⁴)⁸ ÷ (2y³)² ÷ (−y)⁵ = −64x³²/y¹¹)
 *
 * Coexisting white-background LaTeX Manim guides (Q6, Q21, Q26, Q35, Q48, Q63)
 * live in tools/manim/jm10a_guides.py.
 */

import { C, S, T, H, tex, scene, clear, slider, question, fmt } from "../../engine/widgets/kit.js";
import { seg, tools } from "../../engine/widgets/story.js";
import { canvasBg, modeBar } from "../../engine/widgets/angles.js";

const W = 422, HH = 316;

const SUP_MAP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "−": "⁻", "x": "ˣ", "×": "ˣ", "(": "⁽", ")": "⁾" };
function sup(s) {
  return String(s).split("").map((ch) => SUP_MAP[ch] ?? ch).join("");
}

function ensureCss() {
  if (document.getElementById("jm10a-katex-css")) return;
  const st = document.createElement("style");
  st.id = "jm10a-katex-css";
  st.textContent = `
.jm10a-stage{display:flex;gap:10px;align-items:stretch;background:${C.paper};border:1px solid #ece4d6;border-radius:12px;padding:8px;margin:6px 0 8px}
.jm10a-stage .g-svg{flex:1 1 ${W}px;min-width:0;border:none;border-radius:8px;margin:0;background:transparent;user-select:none;-webkit-user-select:none}
.jm10a-board{flex:1 1 ${W}px;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;background:#fcfaf4;border:1px solid #e9e1d2;border-radius:10px;padding:12px 12px 10px;font-family:var(--font-ui,system-ui,sans-serif);user-select:none;-webkit-user-select:none}
.jm10a-bhd{text-align:center;font-size:13px;font-weight:700;color:${C.ink};letter-spacing:.01em}
.jm10a-sub{text-align:center;font-size:11.5px;font-weight:600;color:#6c665a;margin-top:-4px}
.jm10a-frac-row{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:nowrap;min-height:142px}
.jm10a-col{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.jm10a-col-lbl{font-size:11.5px;font-weight:700;white-space:nowrap}
.jm10a-fbar{width:100%;height:2.5px;background:${C.ink};border-radius:2px;min-width:34px}
.jm10a-tiles{display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap;min-height:34px}
.jm10a-tile{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:32px;padding:0 5px;border-radius:8px;border:1.8px solid ${C.ink};background:${C.blueSoft};color:${C.ink};font-family:"Cambria Math","Times New Roman",serif;font-size:16px;font-weight:700;font-style:italic;cursor:pointer;transition:transform .12s ease,box-shadow .12s ease,opacity .16s ease,background .16s ease,border-color .16s ease;outline:none}
.jm10a-tile.sm{min-width:23px;height:26px;padding:0 3px;font-size:13.5px;border-radius:6px;border-width:1.5px}
.jm10a-tile.num{font-style:normal;font-family:var(--font-ui,system-ui,sans-serif);font-size:14.5px;padding:0 10px;min-width:52px;height:36px}
.jm10a-tile.green{border-color:${C.green};background:${C.greenSoft};color:#126836}
.jm10a-tile.amber{border-color:#c97d10;background:${C.amberSoft};color:#8a5200}
.jm10a-tile.red{border-color:${C.red};background:${C.redSoft};color:#b42318}
.jm10a-tile:hover:not(.dead){transform:translateY(-2px);box-shadow:0 3px 8px rgba(22,58,134,.14)}
.jm10a-tile.sel{transform:scale(1.1);border-color:#d97706!important;background:#fef3c7!important;color:#92400e!important;box-shadow:0 0 0 3px rgba(245,158,11,.35)!important;z-index:2}
.jm10a-tile.done{border-color:${C.green}!important;background:${C.greenSoft}!important;color:#126836!important}
.jm10a-tile.dead{background:#f0ece3!important;border-color:#cec7b8!important;color:#a39d90!important;opacity:.72;cursor:default;transform:none;box-shadow:none}
.jm10a-tile.dead::after{content:"";position:absolute;left:3px;right:3px;top:50%;height:2.4px;background:${C.red};border-radius:2px;transform:rotate(-38deg)}
.jm10a-chip-frac{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 10px;border-radius:10px;border:1.8px solid ${C.red};background:${C.redSoft};color:#b42318;cursor:pointer;transition:transform .12s ease,box-shadow .12s ease,background .16s ease,border-color .16s ease;font-weight:700;font-size:15px}
.jm10a-chip-frac:hover{transform:translateY(-2px);box-shadow:0 3px 8px rgba(180,35,24,.14)}
.jm10a-chip-frac.done{border-color:${C.green};background:${C.greenSoft};color:#126836;font-size:20px;padding:10px 16px}
.jm10a-chip-frac .bar{width:100%;height:2px;background:currentColor;border-radius:2px}
.jm10a-chip-frac .katex{font-size:1.05em}
.jm10a-result{background:#fff;border:1.6px solid #d5cec0;border-radius:10px;padding:9px 12px;text-align:center;display:flex;flex-direction:column;gap:3px;transition:border-color .16s ease,background .16s ease}
.jm10a-result.ok{border-color:${C.green};background:#eef8f1}
.jm10a-result.bad{border-color:${C.red};background:#fef2f1}
.jm10a-result .big{font-size:14.5px;font-weight:700;color:${C.ink}}
.jm10a-result.ok .big{color:#126836}
.jm10a-result.bad .big{color:#b42318}
.jm10a-result .hint{font-size:11.8px;color:#5e584d;font-weight:600}
.jm10a-result .katex{font-size:1.08em}
.jm10a-status{min-height:17px;text-align:center;font-size:11.8px;font-weight:700;color:${C.red}}
.jm10a-status.ok{color:#126836}
.jm10a-status.info{color:${C.ink}}
@keyframes jm10aShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.jm10a-shake{animation:jm10aShake .22s ease 2}
.jm10a-card{flex:0 0 246px;display:flex;flex-direction:column;background:#fff;border:1.3px solid #dfd7c8;border-radius:11px;overflow:hidden;font-family:var(--font-ui,system-ui,sans-serif)}
.jm10a-card-hd{padding:8px 12px;font-size:13px;font-weight:700;border-bottom:1px solid #e4ddd0}
.jm10a-card-bd{flex:1;padding:10px 12px;display:flex;flex-direction:column;gap:5px;justify-content:flex-start;font-size:12.5px;line-height:1.38;color:#2b2b2b}
.jm10a-line.rule{border-top:1px solid #ebe5d8;padding-top:6px;margin-top:2px}
.jm10a-line .katex{font-size:0.97em}
.jm10a-line.big .katex{font-size:1.06em}
.jm10a-badge{margin:0 10px 10px;padding:6px 10px;border-radius:8px;border:1.2px solid;text-align:center;font-size:12px;font-weight:700}
.jm10a-badge .katex{font-size:0.97em}
.jm10a-bar-math{margin:4px 0 2px;padding:6px 12px;background:#fff;border:1px solid #e6dfd1;border-radius:9px;text-align:center;font-size:13.2px;color:#2b2b2b}
.jm10a-bar-math .katex{font-size:1.02em}
.jm10a-grid{display:grid;gap:5px;justify-content:center}
@media (max-width:660px){.jm10a-stage{flex-direction:column}.jm10a-card{flex:none;width:100%}.jm10a-frac-row{flex-wrap:wrap}}`;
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

function makeStage(leftEl, cue) {
  ensureCss();
  const card = H("div", { class: "jm10a-card" });
  const stage = H("div", { class: "jm10a-stage" }, [leftEl, cue ? workingPanel(card, cue) : card]);
  return { stage, card };
}

function makeBoard() {
  ensureCss();
  return H("div", { class: "jm10a-board" });
}

function renderCard(card, { title = "", accent = C.ink, lines = [], badge = null }) {
  card.innerHTML = "";
  const hdBg = accent === C.green ? "#e7f6ec" : accent === C.red ? "#fdeae8" : accent === "#c97d10" ? "#fef3dc" : "#edf3fc";
  const hd = H("div", { class: "jm10a-card-hd", style: `background:${hdBg};color:${accent}` }, [title]);
  const bd = H("div", { class: "jm10a-card-bd" });
  for (const item of lines) {
    const it = typeof item === "string" ? { text: item } : item;
    const div = H("div", { class: `jm10a-line${it.rule ? " rule" : ""}${it.big ? " big" : ""}` });
    const styles = [];
    if (it.color) styles.push(`color:${it.color}`);
    if (it.bold) styles.push("font-weight:700");
    if (it.size) styles.push(`font-size:${it.size}px`);
    if (it.gap) styles.push(`margin-top:${it.gap}px`);
    if (styles.length) div.setAttribute("style", styles.join(";"));
    if (it.tex) div.append(tex(it.tex));
    else div.append(rich(it.text || ""));
    bd.append(div);
  }
  card.append(hd, bd);
  if (badge) {
    const tones = {
      ok: { bg: C.greenSoft, fg: "#126836", bd: "#9cd9b3" },
      bad: { bg: C.redSoft, fg: "#b42318", bd: "#f3b1aa" },
      amber: { bg: C.amberSoft, fg: "#8a5200", bd: "#f0c882" },
      info: { bg: C.blueSoft, fg: C.ink, bd: "#b4cef5" },
    };
    const st = tones[badge.tone || "info"] || tones.info;
    const bEl = H("div", { class: "jm10a-badge", style: `background:${st.bg};color:${st.fg};border-color:${st.bd}` });
    if (badge.tex) bEl.append(document.createTextNode("✓ "), tex(badge.tex));
    else bEl.append(rich(badge.text || ""));
    card.append(bEl);
  }
}

function fmtNum(n) {
  if (Math.abs(n) >= 1e6 || (n !== 0 && Math.abs(n) < 0.01)) return n.toExponential(2);
  return Number.isInteger(n) ? n.toLocaleString("en-US") : fmt(n, 2);
}

function flashShake(el) {
  if (!el) return;
  el.classList.remove("jm10a-shake");
  void el.offsetWidth;
  el.classList.add("jm10a-shake");
}

function makeTile(label, cls, onClick, attrs = {}) {
  const b = H("button", { type: "button", class: `jm10a-tile ${cls || ""}`.trim(), ...attrs }, [label]);
  if (onClick) b.addEventListener("click", onClick);
  return b;
}

function makeFractionChip({ num, den, simplified, done, label, onClick }) {
  const b = H("button", {
    type: "button",
    class: `jm10a-chip-frac${done ? " done" : ""}`,
    title: done ? "Simplified!" : "Click to simplify numbers & signs",
  });
  if (done) {
    b.append(tex(simplified));
  } else {
    b.append(
      H("span", {}, [num]),
      H("span", { class: "bar" }),
      H("span", {}, [den]),
    );
  }
  b.addEventListener("click", onClick);
  return H("div", { class: "jm10a-col" }, [
    H("div", { class: "jm10a-col-lbl", style: `color:${done ? "#126836" : "#b42318"}` }, [label]),
    b,
  ]);
}

function resBox(ok, bigTex, hintText, bad = false) {
  const cls = ok ? "jm10a-result ok" : bad ? "jm10a-result bad" : "jm10a-result";
  const el = H("div", { class: cls });
  const big = H("div", { class: "big" });
  big.append(tex(bigTex));
  el.append(big);
  if (hintText) el.append(H("div", { class: "hint" }, [rich(hintText)]));
  return el;
}

/**
 * Reusable direct click-to-cancel fraction builder.
 * Students tap one TOP tile + one matching BOTTOM tile to cross them out!
 */
function buildCancelLab(root, cfg) {
  // cfg: { prompt, cardTitle, origTex, ansTex, coeff, vars, checkFn, checkLabel, note }
  // coeff: { num, den, simplified, label, stepTex }
  // vars: [{ name, top, bot, color, cls, small }]
  const state = {
    coeffDone: false,
    sel: null, // { vIdx, side: "top"|"bot", idx }
    deadTop: cfg.vars.map((v) => new Set()),
    deadBot: cfg.vars.map((v) => new Set()),
    msg: "Tap a TOP tile and a matching BOTTOM tile to cancel!",
    msgTone: "info",
    shakeEl: null,
  };

  const board = makeBoard();
  const { stage, card } = makeStage(board);
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Cancel all pairs", () => {
      state.coeffDone = true;
      state.sel = null;
      cfg.vars.forEach((v, vi) => {
        const pairs = Math.min(v.top, v.bot);
        state.deadTop[vi] = new Set(Array.from({ length: pairs }, (_, i) => i));
        state.deadBot[vi] = new Set(Array.from({ length: pairs }, (_, i) => i));
      });
      state.msg = "All matching pairs cancelled!";
      state.msgTone = "ok";
      draw();
    }],
    ["Reset", () => {
      state.coeffDone = false;
      state.sel = null;
      cfg.vars.forEach((_, vi) => { state.deadTop[vi].clear(); state.deadBot[vi].clear(); });
      state.msg = "Tap a TOP tile and a matching BOTTOM tile to cancel!";
      state.msgTone = "info";
      draw();
    }],
  ]);

  let testControls = [];
  if (cfg.sliders) {
    testControls = cfg.sliders.map((s) => s.el);
  }

  function handleTile(vi, side, idx, btn) {
    const deadSet = side === "top" ? state.deadTop[vi] : state.deadBot[vi];
    if (deadSet.has(idx)) return;
    if (!state.sel) {
      state.sel = { vi, side, idx };
      const nm = cfg.vars[vi].name;
      state.msg = `Selected ${side === "top" ? "TOP" : "BOTTOM"} "${nm}" — now tap a ${side === "top" ? "BOTTOM" : "TOP"} "${nm}"!`;
      state.msgTone = "info";
      draw();
      return;
    }
    const prev = state.sel;
    if (prev.vi === vi && prev.side === side && prev.idx === idx) {
      state.sel = null;
      state.msg = "Selection cleared.";
      state.msgTone = "info";
      draw();
      return;
    }
    if (prev.vi !== vi) {
      state.msg = `Can't cancel "${cfg.vars[prev.vi].name}" with "${cfg.vars[vi].name}" — letters must match!`;
      state.msgTone = "bad";
      state.sel = null;
      draw();
      flashShake(board.querySelector(".jm10a-frac-row"));
      return;
    }
    if (prev.side === side) {
      state.sel = { vi, side, idx };
      const nm = cfg.vars[vi].name;
      state.msg = `Switched to ${side.toUpperCase()} "${nm}" — tap one on the opposite side!`;
      state.msgTone = "info";
      draw();
      return;
    }
    // Valid cancellation pair!
    const topIdx = prev.side === "top" ? prev.idx : idx;
    const botIdx = prev.side === "bot" ? prev.idx : idx;
    state.deadTop[vi].add(topIdx);
    state.deadBot[vi].add(botIdx);
    state.sel = null;
    state.msg = `Cancelled 1 pair of ${cfg.vars[vi].name} ÷ ${cfg.vars[vi].name} = 1!`;
    state.msgTone = "ok";
    draw();
  }

  function currentFracTex() {
    const numParts = [];
    const denParts = [];
    if (state.coeffDone) {
      const c = cfg.coeff.simplified;
      if (c.startsWith("-")) {
        // handle negative later cleanly
      }
    }
    cfg.vars.forEach((v, vi) => {
      const tl = v.top - state.deadTop[vi].size;
      const bl = v.bot - state.deadBot[vi].size;
      if (tl > 0) numParts.push(tl === 1 ? v.name : `${v.name}^{${tl}}`);
      if (bl > 0) denParts.push(bl === 1 ? v.name : `${v.name}^{${bl}}`);
    });
    const signPrefix = state.coeffDone && cfg.coeff.neg ? "-" : "";
    const numCoef = state.coeffDone ? cfg.coeff.absNum : cfg.coeff.num;
    const denCoef = state.coeffDone ? (cfg.coeff.absDen || "") : cfg.coeff.den;
    const numStr = `${numCoef}${numParts.join("")}` || "1";
    const denStr = `${denCoef}${denParts.join("")}`;
    if (!denStr) return `${signPrefix}${numStr}`;
    return `${signPrefix}\\dfrac{${numStr}}{${denStr}}`;
  }

  function allDone() {
    if (!state.coeffDone) return false;
    return cfg.vars.every((v, vi) => state.deadTop[vi].size === Math.min(v.top, v.bot));
  }

  function draw() {
    board.innerHTML = "";
    const done = allDone();

    board.append(
      H("div", { class: "jm10a-bhd" }, [cfg.head || "Click a TOP & matching BOTTOM tile to cancel"]),
      H("div", { class: `jm10a-status ${state.msgTone === "ok" ? "ok" : state.msgTone === "info" ? "info" : ""}` }, [state.msg]),
    );

    const row = H("div", { class: "jm10a-frac-row" });
    row.append(makeFractionChip({
      num: cfg.coeff.num,
      den: cfg.coeff.den,
      simplified: cfg.coeff.simplified,
      done: state.coeffDone,
      label: state.coeffDone ? cfg.coeff.doneLabel : cfg.coeff.label,
      onClick: () => {
        if (!state.coeffDone) {
          state.coeffDone = true;
          state.msg = cfg.coeff.msg || `Simplified numbers to ${cfg.coeff.plain}`;
          state.msgTone = "ok";
        } else {
          state.coeffDone = false;
          state.msg = "Reset number chip — click to simplify again.";
          state.msgTone = "info";
        }
        draw();
      },
    }));

    cfg.vars.forEach((v, vi) => {
      const topLeft = v.top - state.deadTop[vi].size;
      const botLeft = v.bot - state.deadBot[vi].size;
      const col = H("div", { class: "jm10a-col", style: v.flex ? `flex:${v.flex}` : "" });
      const lbl = H("div", { class: "jm10a-col-lbl", style: `color:${v.color}` });
      lbl.append(tex(`${v.name}^{${topLeft}}`), document.createTextNode(" / "), tex(`${v.name}^{${botLeft}}`));

      const topRow = H("div", { class: "jm10a-tiles" });
      for (let i = 0; i < v.top; i++) {
        const isDead = state.deadTop[vi].has(i);
        const isSel = state.sel && state.sel.vi === vi && state.sel.side === "top" && state.sel.idx === i;
        const b = makeTile(v.name, `${v.cls || ""}${v.small ? " sm" : ""}${isDead ? " dead" : ""}${isSel ? " sel" : ""}`, () => handleTile(vi, "top", i));
        topRow.append(b);
      }

      const fbar = H("div", { class: "jm10a-fbar" });

      const botRow = H("div", { class: "jm10a-tiles" });
      for (let i = 0; i < v.bot; i++) {
        const isDead = state.deadBot[vi].has(i);
        const isSel = state.sel && state.sel.vi === vi && state.sel.side === "bot" && state.sel.idx === i;
        const b = makeTile(v.name, `${v.cls || ""}${v.small ? " sm" : ""}${isDead ? " dead" : ""}${isSel ? " sel" : ""}`, () => handleTile(vi, "bot", i));
        botRow.append(b);
      }
      col.append(lbl, topRow, fbar, botRow);
      row.append(col);
    });

    board.append(row);

    const cur = currentFracTex();
    const checkHint = cfg.checkHint ? cfg.checkHint() : "";
    board.append(resBox(
      done,
      done ? `= ${cfg.ansTex}` : `\\text{Now: } ${cur}`,
      done ? `${checkHint ? `${checkHint} · ` : ""}All pairs cancelled!` : `${cfg.vars.map((v, vi) => `${v.name}: ${state.deadTop[vi].size}/${Math.min(v.top, v.bot)}`).join("  ·  ")}${state.coeffDone ? "  ·  numbers ✓" : "  ·  tap number chip"}`,
    ));

    eq.innerHTML = "";
    eq.append(tex(`${cfg.origTex} = ${cur}${done ? "" : ` \\;\\longrightarrow\\; ${cfg.ansTex}`}`));

    const progressLines = cfg.vars.map((v, vi) => {
      const p = state.deadTop[vi].size;
      const tot = Math.min(v.top, v.bot);
      return { text: `${v.name} pairs cancelled: ${p} / ${tot}  (${v.top} − ${v.bot} → ${v.top >= v.bot ? `${v.name}${sup(v.top - v.bot)} top` : `${v.name}${sup(v.bot - v.top)} bottom`})` };
    });

    renderCard(card, {
      title: cfg.cardTitle,
      accent: done ? C.green : C.ink,
      lines: [
        { tex: cfg.origTex, bold: true },
        { tex: cfg.stepTex },
        { tex: `= ${cfg.ansTex}`, bold: true, color: C.green, big: true, rule: true },
        ...progressLines,
        ...(cfg.note ? [{ text: cfg.note, color: C.line, size: 11.8 }] : []),
      ],
      badge: done ? { tex: cfg.ansTex, tone: "ok" } : { text: "Click matching top/bottom tiles!", tone: "info" },
    });
  }

  draw();
  if (cfg.sliders) cfg.sliders.forEach((s) => s.on(draw));
  root.append(question(cfg.prompt), stage, eq, bar, ...testControls);
}

/* ================================================================ Q6 — Exponent Length Ruler */
function q6(root) {
  let y = 2, joined = false, trap = false;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Join the powers. What does one unit on the combined bar represent?");
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Snap bars together", () => { joined = !joined; trap = false; draw(); }],
    ["Trap: 5×3 = 15", () => { trap = !trap; if (trap) joined = true; draw(); }],
    ["Reset", () => { joined = false; trap = false; draw(); }],
  ]);
  const sld = slider({ label: "Test base y", min: 1, max: 3, step: 1, value: 2, play: false }).on((v) => { y = v; draw(); });

  svg.style.cursor = "pointer";
  svg.addEventListener("click", () => { joined = !joined; trap = false; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 24, "Exponent Ruler — click bars to snap together!", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });

    // Ruler track 0..10 (right margin shows overflow when trap=true)
    const rx = 38, unit = 32, ry = 178;
    seg(svg, [rx, ry], [rx + 10 * unit, ry], { stroke: "#948e82", "stroke-width": 2.2 });
    for (let i = 0; i <= 10; i++) {
      const tx = rx + i * unit;
      seg(svg, [tx, ry - 6], [tx, ry + 6], { stroke: i === 8 ? C.green : "#948e82", "stroke-width": i === 8 ? 2.4 : 1.4 });
      T(svg, tx, ry + 20, String(i), { "text-anchor": "middle", "font-size": 11.5, "font-weight": i === 8 ? 700 : 600, fill: i === 8 ? C.green : "#6c665a" });
    }
    T(svg, rx + 5 * unit, ry + 38, "exponent count (length = index)", { "text-anchor": "middle", "font-size": 11, fill: "#7a7366" });

    // Coefficient tag
    S("rect", { x: 38, y: 46, width: 78, height: 34, rx: 8, fill: C.amberSoft, stroke: "#c97d10", "stroke-width": 1.6 }, svg);
    T(svg, 77, 63, "coeff = 3", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 12.5, "font-weight": 700, fill: "#8a5200" });

    if (!trap) {
      // Blue bar y^5
      const y1 = 104;
      S("rect", { x: rx, y: y1, width: 5 * unit, height: 42, rx: 7, fill: C.blueSoft, stroke: C.ink, "stroke-width": 1.8 }, svg);
      for (let i = 1; i < 5; i++) seg(svg, [rx + i * unit, y1 + 4], [rx + i * unit, y1 + 38], { stroke: "#99b7e8", "stroke-width": 1, "stroke-dasharray": "3 3" });
      T(svg, rx + 2.5 * unit, y1 + 21, "y⁵  (len 5)", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, "font-weight": 700, fill: C.ink });

      // Green bar y^3 — either separated above or snapped onto 5..8
      const x2 = joined ? rx + 5 * unit : rx + 5 * unit + 28;
      const y2 = joined ? y1 : 60;
      S("rect", { x: x2, y: y2, width: 3 * unit, height: 42, rx: 7, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 }, svg);
      for (let i = 1; i < 3; i++) seg(svg, [x2 + i * unit, y2 + 4], [x2 + i * unit, y2 + 38], { stroke: "#7fd19e", "stroke-width": 1, "stroke-dasharray": "3 3" });
      T(svg, x2 + 1.5 * unit, y2 + 21, "y³ (3)", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, "font-weight": 700, fill: "#126836" });

      if (joined) {
        seg(svg, [rx + 8 * unit, y1 + 42], [rx + 8 * unit, ry - 6], { stroke: C.green, "stroke-width": 2, "stroke-dasharray": "4 3" });
      }
    } else {
      // Trap overflow bar (length 15 clipped past ruler!)
      const y1 = 104;
      S("rect", { x: rx, y: y1, width: W - rx - 8, height: 42, rx: 7, fill: C.redSoft, stroke: C.red, "stroke-width": 2 }, svg);
      T(svg, rx + 185, y1 + 21, "TRAP: y⁵ˣ³ = y¹⁵  (overflows ruler! ➔)", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 12.5, "font-weight": 700, fill: C.red });
    }

    // Bottom readout pill
    const lhs = Math.pow(y, 5) * 3 * Math.pow(y, 3);
    const rhs = 3 * Math.pow(y, trap ? 15 : 8);
    S("rect", { x: 34, y: 238, width: W - 68, height: 58, rx: 10, fill: trap ? C.redSoft : joined ? C.greenSoft : "#fff", stroke: trap ? C.red : joined ? C.green : "#d5cec0", "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 259, trap ? `WRONG: 3y¹⁵ = ${fmtNum(rhs)}  (at y=${y})` : joined ? `5 + 3 = 8  ⇒  3y⁸ = ${fmtNum(lhs)}` : "Tap the ruler or 'Snap bars together'!", {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13.5, "font-weight": 700, fill: trap ? C.red : joined ? "#126836" : C.ink,
    });
    T(svg, W / 2, 281, `True value at y = ${y}:  LHS = ${fmtNum(lhs)}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 11.8, fill: "#5e584d" });

    eq.innerHTML = "";
    eq.append(tex(trap ? `y^5 \\times 3y^3 = ${fmtNum(lhs)} \\neq 3y^{15} = ${fmtNum(rhs)}` : `y^5 \\times 3y^3 = 3\\,y^{5+3} = 3y^8`));

    renderCard(card, {
      title: "Q6 — Exponent Ruler",
      accent: trap ? C.red : joined ? C.green : C.ink,
      lines: [
        { tex: "y^5 \\times 3y^3", bold: true },
        { text: "Bars join end-to-end: lengths ADD." },
        { tex: "= 3 \\times y^{5+3}" },
        { tex: "= 3y^8", bold: true, color: C.green, big: true, rule: true },
        { text: "Rule: $x^a \\times x^b = x^{a+b}$." },
      ],
      badge: trap ? { text: "✗ Don't multiply 5×3!", tone: "bad" } : joined ? { tex: "3y^8", tone: "ok" } : { text: "Click ruler to snap bars!", tone: "info" },
    });
  }

  draw();
  root.append(question("Q6: Simplify $y^5 \\times 3y^3$. Click the ruler to snap the $y^5$ and $y^3$ bars end-to-end and see why indices add."), stage, eq, bar, sld.el);
}

/* ================================================================ Q12 — 3-Segment Ruler */
function q12(root) {
  let x = 2, snapped = 0, trap = false; // snapped: 0..3 bars placed on ruler
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Which exponent matches the end of the ruler? What happens to the coefficients?");
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Snap next bar", () => { trap = false; snapped = snapped >= 3 ? 0 : snapped + 1; draw(); }],
    ["Snap all 3", () => { trap = false; snapped = 3; draw(); }],
    ["Trap: miss x¹", () => { trap = !trap; if (trap) snapped = 3; draw(); }],
  ]);
  const sld = slider({ label: "Test base x", min: 1, max: 3, step: 1, value: 2, play: false }).on((v) => { x = v; draw(); });

  svg.style.cursor = "pointer";
  svg.addEventListener("click", () => { trap = false; snapped = Math.min(3, snapped + 1); draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 24, "3-Segment Ruler — click to snap x¹, x³, x⁷", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });

    // Coeff merge strip
    S("rect", { x: 28, y: 44, width: W - 56, height: 34, rx: 8, fill: C.amberSoft, stroke: "#c97d10", "stroke-width": 1.5 }, svg);
    T(svg, W / 2, 61, "Coefficients multiply:  3 × 2 × 4 = 24", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, "font-weight": 700, fill: "#8a5200" });

    // Ruler 0..12
    const rx = 28, unit = 30.5, ry = 180;
    seg(svg, [rx, ry], [rx + 12 * unit, ry], { stroke: "#948e82", "stroke-width": 2.2 });
    for (let i = 0; i <= 12; i++) {
      const tx = rx + i * unit;
      seg(svg, [tx, ry - 5], [tx, ry + 5], { stroke: i === 11 ? C.green : "#948e82", "stroke-width": i === 11 ? 2.4 : 1.2 });
      T(svg, tx, ry + 18, String(i), { "text-anchor": "middle", "font-size": 11, "font-weight": i === 11 ? 700 : 600, fill: i === 11 ? C.green : "#6c665a" });
    }

    const segs = [
      { lbl: "x¹", len: 1, fill: trap ? C.redSoft : C.blueSoft, stroke: trap ? C.red : C.ink, fg: trap ? C.red : C.ink, x0: 0, skip: trap },
      { lbl: "x³", len: 3, fill: C.greenSoft, stroke: C.green, fg: "#126836", x0: trap ? 0 : 1 },
      { lbl: "x⁷", len: 7, fill: C.amberSoft, stroke: "#c97d10", fg: "#8a5200", x0: trap ? 3 : 4 },
    ];
    segs.forEach((sg, idx) => {
      const on = idx < snapped;
      const sx = on ? rx + sg.x0 * unit : rx + idx * 116 + 10;
      const sy = on ? 116 : 86;
      const sw = sg.len * unit;
      if (sg.skip) {
        S("rect", { x: rx + 2, y: 86, width: unit + 4, height: 24, rx: 5, fill: C.redSoft, stroke: C.red, "stroke-dasharray": "3 2" }, svg);
        T(svg, rx + unit / 2 + 4, 98, "x¹?", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 10.5, "font-weight": 700, fill: C.red });
        return;
      }
      S("rect", { x: sx, y: sy, width: on ? sw - 1.5 : Math.max(54, sw * 0.55), height: 42, rx: 6, fill: sg.fill, stroke: sg.stroke, "stroke-width": 1.8 }, svg);
      T(svg, sx + (on ? sw / 2 : Math.max(27, sw * 0.275)), sy + 21, sg.lbl, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, "font-weight": 700, fill: sg.fg });
    });

    const curLen = trap ? 10 : snapped === 0 ? 0 : snapped === 1 ? 1 : snapped === 2 ? 4 : 11;
    if (snapped === 3 && !trap) seg(svg, [rx + 11 * unit, 158], [rx + 11 * unit, ry - 5], { stroke: C.green, "stroke-width": 2, "stroke-dasharray": "4 3" });

    const lhs = 3 * x * 2 * Math.pow(x, 3) * 4 * Math.pow(x, 7);
    const rhs = 24 * Math.pow(x, curLen);
    S("rect", { x: 28, y: 228, width: W - 56, height: 64, rx: 10, fill: trap ? C.redSoft : curLen === 11 ? C.greenSoft : "#fff", stroke: trap ? C.red : curLen === 11 ? C.green : "#d5cec0", "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 251, trap ? "TRAP: forgot x¹ → 24x¹⁰ (stops at 10!)" : curLen === 11 ? "1 + 3 + 7 = 11  ⇒  24x¹¹  ✓" : `Snapped ${snapped}/3 bars  (length = ${curLen})`, {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13.5, "font-weight": 700, fill: trap ? C.red : curLen === 11 ? "#126836" : C.ink,
    });
    T(svg, W / 2, 274, `At x = ${x}:  LHS = ${fmtNum(lhs)}   |   24x${sup(curLen)} = ${fmtNum(rhs)}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 11.8, fill: "#5e584d" });

    eq.innerHTML = "";
    eq.append(tex(`3x \\times 2x^3 \\times 4x^7 = (3\\times 2\\times 4)\\,x^{${trap ? "0" : "1"}+3+7} = 24x^{${trap ? 10 : 11}}`));

    renderCard(card, {
      title: "Q12 — 3-Segment Ruler",
      accent: trap ? C.red : curLen === 11 ? C.green : C.ink,
      lines: [
        { tex: "3x^1 \\times 2x^3 \\times 4x^7", bold: true },
        { text: "Even single $x$ has length $1$ ($x^1$)!" },
        { tex: "= 24\\,x^{1+3+7}" },
        { tex: "= 24x^{11}", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: trap ? { text: "✗ Missing x¹ stops at 10!", tone: "bad" } : curLen === 11 ? { tex: "24x^{11}", tone: "ok" } : { text: "Click ruler to snap bars!", tone: "info" },
    });
  }

  draw();
  root.append(question("Simplify $3x\\times 2x^3\\times 4x^7$. Join the three lengths on the ruler. Which part of the product does their total represent?"), stage, eq, bar, sld.el);
}

/* ================================================================ Q21 */
function q21(root) {
  const sldY = slider({ label: "Test base y", min: 1, max: 3, step: 1, value: 2, play: false });
  buildCancelLab(root, {
    prompt: "Q21: Simplify $\\dfrac{-24y^{12}}{-4y^9}$. Tap matching top & bottom $y$ tiles to cancel them, and tap the number chip to simplify $\\dfrac{-24}{-4}$!",
    cardTitle: "Q21 — Click-to-Cancel",
    origTex: "\\dfrac{-24y^{12}}{-4y^9}",
    stepTex: "= \\dfrac{24}{4}\\,y^{12-9}",
    ansTex: "6y^3",
    coeff: { num: "−24", den: "−4", simplified: "+6", absNum: "6", neg: false, label: "−24 ÷ −4", doneLabel: "−÷− = +", msg: "Negative ÷ Negative = +6!" },
    vars: [{ name: "y", top: 12, bot: 9, color: C.ink, cls: "", small: true, flex: 1 }],
    sliders: [sldY],
    checkHint: () => {
      const y = sldY.get();
      return `At $y=${y}$: both $= ${fmtNum(6 * Math.pow(y, 3))}$ ✓`;
    },
  });
}

/* ================================================================ Q22 */
function q22(root) {
  const sldA = slider({ label: "Test base a", min: 1, max: 3, step: 1, value: 2, play: false });
  buildCancelLab(root, {
    prompt: "Q22: Simplify $9a^8 \\div 3a^2$. Click top & bottom $a$ tiles to cancel $2$ pairs, and click $\\dfrac{9}{3}$ to divide the numbers!",
    cardTitle: "Q22 — Click-to-Cancel",
    origTex: "9a^8 \\div 3a^2",
    stepTex: "= \\dfrac{9}{3}\\,a^{8-2}",
    ansTex: "3a^6",
    coeff: { num: "9", den: "3", simplified: "3", absNum: "3", neg: false, label: "9 ÷ 3", doneLabel: "divided ✓", msg: "Numbers divide: 9 ÷ 3 = 3!" },
    vars: [{ name: "a", top: 8, bot: 2, color: C.ink, cls: "", small: true, flex: 1 }],
    note: "Numbers DIVIDE (9÷3=3); exponents SUBTRACT (8−2=6).",
    sliders: [sldA],
    checkHint: () => {
      const a = sldA.get();
      return `At $a=${a}$: both $= ${fmtNum(3 * Math.pow(a, 6))}$ ✓`;
    },
  });
}

/* ================================================================ Q24 */
function q24(root) {
  const sldX = slider({ label: "Test x (≠ 0)", min: -4, max: 4, step: 1, value: 2, play: false });
  buildCancelLab(root, {
    prompt: "Q24: Simplify $20x^3 \\div (-4x^2)$. Click top & bottom $x$ tiles to cancel, and tap the number chip for $20 \\div (-4)$!",
    cardTitle: "Q24 — Click-to-Cancel",
    origTex: "20x^3 \\div (-4x^2)",
    stepTex: "= -\\dfrac{20}{4}\\,x^{3-2}",
    ansTex: "-5x",
    coeff: { num: "20", den: "−4", simplified: "-5", absNum: "5", neg: true, label: "20 ÷ −4", doneLabel: "+÷− = −", msg: "Positive ÷ Negative = −5!" },
    vars: [{ name: "x", top: 3, bot: 2, color: C.ink, cls: "", small: false, flex: 1 }],
    note: "One remaining x¹ is written simply as x.",
    sliders: [sldX],
    checkHint: () => {
      const raw = sldX.get();
      const x = raw === 0 ? 1 : raw;
      return `At $x=${x}$: both $= ${fmtNum(-5 * x)}$ ✓`;
    },
  });
}

/* ================================================================ Q26 */
function q26(root) {
  const sldY = slider({ label: "Test y", min: 1, max: 3, step: 1, value: 2, play: false });
  const sldZ = slider({ label: "Test z", min: 1, max: 3, step: 1, value: 2, play: false });
  buildCancelLab(root, {
    prompt: "Q26: Simplify $(22y^4z^4) \\div (-11yz^3)$. Tap a top letter and its matching bottom letter to cross out pairs — try mixing $y$ and $z$ to see why only identical bases cancel!",
    cardTitle: "Q26 — Click-to-Cancel",
    origTex: "\\dfrac{22y^4z^4}{-11yz^3}",
    stepTex: "= -\\dfrac{22}{11}\\,y^{4-1}\\,z^{4-3}",
    ansTex: "-2y^3z",
    coeff: { num: "22", den: "−11", simplified: "-2", absNum: "2", neg: true, label: "22 ÷ −11", doneLabel: "+÷− = −", msg: "22 ÷ (−11) = −2!" },
    vars: [
      { name: "y", top: 4, bot: 1, color: C.ink, cls: "", small: false },
      { name: "z", top: 4, bot: 3, color: C.green, cls: "green", small: false },
    ],
    note: "Remember: y = y¹ and z¹ = z.",
    sliders: [sldY, sldZ],
    checkHint: () => {
      const y = sldY.get(), z = sldZ.get();
      return `At $(y,z)=(${y},${z})$: both $= ${fmtNum(-2 * Math.pow(y, 3) * z)}$ ✓`;
    },
  });
}

/* ================================================================ Q48 — Water-Level / Balance Tank */
function q48(root) {
  let drainM = 0, drainN = 0, signDone = false, mVal = 2, nVal = 2;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Can the same power of a variable survive on both sides after cancellation?");
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Cancel m (−1 pair)", () => { drainM = Math.min(6, drainM + 1); draw(); }],
    ["Cancel n (−1 pair)", () => { drainN = Math.min(1, drainN + 1); draw(); }],
    ["Drain all & sign", () => { drainM = 6; drainN = 1; signDone = true; draw(); }],
    ["Reset", () => { drainM = 0; drainN = 0; signDone = false; draw(); }],
  ]);
  const sldM = slider({ label: "Drain m pairs (0–6)", min: 0, max: 6, step: 1, value: 0, play: false }).on((v) => { drainM = v; draw(); });
  const sldN = slider({ label: "Test m, n (m=n)", min: 1, max: 3, step: 1, value: 2, play: false }).on((v) => { mVal = v; nVal = v; draw(); });

  function tank(cx, label, topCount, botCount, maxCap, color, soft) {
    const tw = 64, th = 84;
    // Top tank
    S("rect", { x: cx - tw / 2, y: 54, width: tw, height: th, rx: 8, fill: "#fff", stroke: "#cfc8ba", "stroke-width": 1.6 }, svg);
    const thFill = (topCount / maxCap) * (th - 8);
    if (thFill > 0) S("rect", { x: cx - tw / 2 + 4, y: 54 + th - 4 - thFill, width: tw - 8, height: thFill, rx: 5, fill: soft, stroke: color, "stroke-width": 1.4 }, svg);
    T(svg, cx, 54 + th / 2, `${label}${sup(topCount)}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 16, "font-weight": 700, fill: topCount > 0 ? color : "#aaa" });
    // Fraction bar
    seg(svg, [cx - tw / 2 - 12, 152], [cx + tw / 2 + 12, 152], { stroke: C.ink, "stroke-width": 2.6 });
    // Bottom tank
    S("rect", { x: cx - tw / 2, y: 166, width: tw, height: th, rx: 8, fill: "#fff", stroke: "#cfc8ba", "stroke-width": 1.6 }, svg);
    const bhFill = (botCount / maxCap) * (th - 8);
    if (bhFill > 0) S("rect", { x: cx - tw / 2 + 4, y: 166 + th - 4 - bhFill, width: tw - 8, height: bhFill, rx: 5, fill: soft, stroke: color, "stroke-width": 1.4 }, svg);
    T(svg, cx, 166 + th / 2, `${label}${sup(botCount)}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 16, "font-weight": 700, fill: botCount > 0 ? color : "#aaa" });

    const done = topCount === 0 || botCount === 0;
    const verdict = !done ? "draining…" : topCount > 0 ? `TOP wins: ${label}${sup(topCount)}` : `BOTTOM wins: ${label}${sup(botCount)}`;
    T(svg, cx, 268, verdict, { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: done ? color : "#7a7366" });
  }

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 24, "Top-vs-Bottom Water Tanks — heavier side wins!", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });

    // Coeff sign pill (left)
    S("rect", { x: 24, y: 112, width: 78, height: 80, rx: 10, fill: signDone ? C.greenSoft : C.redSoft, stroke: signDone ? C.green : C.red, "stroke-width": 1.8 }, svg);
    T(svg, 63, 138, signDone ? "+15" : "−45", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": signDone ? 22 : 16, "font-weight": 700, fill: signDone ? "#126836" : "#b42318" });
    if (!signDone) {
      seg(svg, [38, 152], [88, 152], { stroke: "#b42318", "stroke-width": 2 });
      T(svg, 63, 168, "−3", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 16, "font-weight": 700, fill: "#b42318" });
    } else {
      T(svg, 63, 168, "−÷− = +", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 11.5, "font-weight": 700, fill: "#126836" });
    }

    tank(188, "m", 6 - drainM, 8 - drainM, 8, C.red, C.redSoft);
    tank(322, "n", 10 - drainN, 1 - drainN, 10, C.green, C.greenSoft);

    const ok = drainM === 6 && drainN === 1 && signDone;
    const val = (15 * Math.pow(nVal, 9)) / (mVal * mVal);
    T(svg, W / 2, 294, `At m = n = ${mVal}:  ${ok ? `15n⁹/m² = ${fmtNum(val)} ✓` : "Drain both tanks until one side hits 0!"}`, {
      "text-anchor": "middle", "font-size": 11.8, "font-weight": 700, fill: ok ? "#126836" : C.ink,
    });

    eq.innerHTML = "";
    eq.append(tex(`\\dfrac{5m^4n^3 \\times (-9n^7m^2)}{-3m^8n} = \\dfrac{-45m^{${6 - drainM}}n^{${10 - drainN}}}{-3m^{${8 - drainM}}n^{${1 - drainN}}} ${ok ? "= \\dfrac{15n^9}{m^2}" : ""}`));

    renderCard(card, {
      title: "Q48 — Balance Tanks",
      accent: ok ? C.green : C.ink,
      lines: [
        { tex: "\\dfrac{-45m^6n^{10}}{-3m^8n}", bold: true },
        { text: "1. Signs: $(-45)\\div(-3) = +15$" },
        { text: "2. Tank $m$: bottom ($8$) > top ($6$) → $m^2$ bottom." },
        { text: "3. Tank $n$: top ($10$) > bottom ($1$) → $n^9$ top." },
        { tex: "= \\dfrac{15n^9}{m^2}", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: ok ? { tex: "\\dfrac{15n^9}{m^2}", tone: "ok" } : { text: "Drain tanks with slider or buttons!", tone: "info" },
    });
  }

  draw();
  root.append(question("Simplify $\\dfrac{5m^4n^3\\times(-9n^7m^2)}{-3m^8n}$. Cancel matching powers of each variable. What remains above and below the fraction bar?"), stage, eq, bar, sldM.el, sldN.el);
}

/* ================================================================ Q60 */
function q60(root) {
  let cancel = new Set(), botCancel = new Set(), sel = null, trap = false, msg = "Click 1 top m + 1 bottom m to cancel!";
  const board = makeBoard();
  const { stage, card } = makeStage(board);
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Cancel 3 pairs", () => { cancel = new Set([0, 1, 2]); botCancel = new Set([0, 1, 2]); sel = null; msg = "Cancelled 3 pairs — 17 left!"; draw(); }],
    ["Trap: 5+4=9", () => { trap = !trap; sel = null; draw(); }],
    ["Reset", () => { cancel.clear(); botCancel.clear(); sel = null; trap = false; msg = "Click 1 top m + 1 bottom m to cancel!"; draw(); }],
  ]);

  function clickTile(side, idx) {
    if (side === "top" && cancel.has(idx)) return;
    if (side === "bot" && botCancel.has(idx)) return;
    if (!sel) { sel = { side, idx }; msg = `Now tap a ${side === "top" ? "BOTTOM" : "TOP"} m tile!`; draw(); return; }
    if (sel.side === side) { sel = { side, idx }; draw(); return; }
    cancel.add(sel.side === "top" ? sel.idx : idx);
    botCancel.add(sel.side === "bot" ? sel.idx : idx);
    sel = null;
    msg = `Cancelled ${cancel.size} / 3 pairs!`;
    draw();
  }

  function draw() {
    board.innerHTML = "";
    const total = trap ? 9 : 20;
    const ok = !trap && cancel.size === 3;
    board.append(
      H("div", { class: "jm10a-bhd" }, [trap ? "TRAP: 5 + 4 = 9 copies (WRONG!)" : "(m⁵)⁴ = 4 rows × 5 copies = 20 copies of m"]),
      H("div", { class: `jm10a-status ${ok ? "ok" : trap ? "" : "info"}` }, [trap ? "Power of a power multiplies (5×4=20), never adds!" : msg]),
    );

    const grid = H("div", { class: "jm10a-grid", style: "grid-template-columns:repeat(5,32px)" });
    for (let i = 0; i < total; i++) {
      const dead = cancel.has(i);
      const isSel = sel && sel.side === "top" && sel.idx === i;
      grid.append(makeTile("m", `sm ${trap ? "red" : ""}${dead ? " dead" : ""}${isSel ? " sel" : ""}`, () => clickTile("top", i)));
    }
    const bot = H("div", { class: "jm10a-tiles" });
    for (let i = 0; i < 3; i++) {
      const dead = botCancel.has(i);
      const isSel = sel && sel.side === "bot" && sel.idx === i;
      bot.append(makeTile("m", `sm green${dead ? " dead" : ""}${isSel ? " sel" : ""}`, () => clickTile("bot", i)));
    }

    board.append(
      H("div", { class: "jm10a-col", style: "gap:5px" }, [
        grid,
        H("div", { class: "jm10a-fbar", style: "max-width:210px" }),
        bot,
      ]),
      resBox(ok, `m^{${total - cancel.size}} ${botCancel.size < 3 ? `/\\, m^{${3 - botCancel.size}}` : ""}`, trap ? "Wrong: m⁹ ÷ m³ = m⁶" : `${cancel.size}/3 pairs cancelled`, trap),
    );

    eq.innerHTML = "";
    eq.append(tex(`\\dfrac{(m^5)^4}{m^3} = \\dfrac{m^{${total}}}{m^3} = m^{${total - 3}}`));

    renderCard(card, {
      title: "Q60 — Nested Power Grid",
      accent: trap ? C.red : ok ? C.green : C.ink,
      lines: [
        { tex: "[(m^5)^4] \\div (m^3)", bold: true },
        { tex: "= \\dfrac{m^{5\\times 4}}{m^3} = \\dfrac{m^{20}}{m^3}" },
        { tex: "= m^{20-3} = m^{17}", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: trap ? { text: "✗ Multiply 5×4, don't add 5+4!", tone: "bad" } : ok ? { tex: "m^{17}", tone: "ok" } : { text: "Click m pairs to cancel 3!", tone: "info" },
    });
  }

  draw();
  root.append(question("Q60: Simplify $[(m^5)^4] \\div (m^3)$. See the $4\\times 5$ grid of $20$ copies of $m$, then click top & bottom $m$ tiles to cancel $3$ pairs."), stage, eq, bar);
}

/* ================================================================ power-distribute helper (Q34, Q35, Q36) */
function buildPowerLab(root, { prompt, cardTitle, origTex, factors, outTex, n = 3, trapLabel, trapTex, trapNote }) {
  // factors: [{ base, res, cls, col }]
  let done = new Set(), trap = false;
  const board = makeBoard();
  const { stage, card } = makeStage(board);
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Apply to all", () => { done = new Set(factors.map((_, i) => i)); trap = false; draw(); }],
    [trapLabel, () => { trap = !trap; draw(); }],
    ["Reset", () => { done.clear(); trap = false; draw(); }],
  ]);

  function draw() {
    board.innerHTML = "";
    const ok = done.size === factors.length && !trap;
    board.append(
      H("div", { class: "jm10a-bhd" }, [`Click each factor inside ( ) to apply outer power ${sup(n)}`]),
      H("div", { class: `jm10a-status ${ok ? "ok" : trap ? "" : "info"}` }, [trap ? trapNote : ok ? "Outer power applied to EVERY factor!" : `Applied: ${done.size} / ${factors.length}`]),
    );

    const row = H("div", { class: "jm10a-frac-row", style: "min-height:132px;gap:14px;flex-wrap:wrap" });
    factors.forEach((f, i) => {
      const on = done.has(i);
      const isTrap = trap && i === 0;
      const col = H("div", { class: "jm10a-col", style: "gap:8px" });
      const topBtn = makeTile(f.base, `num ${isTrap ? "red" : on ? "done" : f.cls}`, () => {
        trap = false;
        if (done.has(i)) done.delete(i); else done.add(i);
        draw();
      });
      const arrow = H("div", { style: `font-weight:700;font-size:15px;color:${on ? C.green : "#bbb"}` }, [on ? `↓ ( )${sup(n)}` : "↓"]);
      const out = H("div", {
        class: `jm10a-tile num ${isTrap ? "red" : on ? "done" : ""}`,
        style: `cursor:default;${on || isTrap ? "" : "opacity:.35;border-style:dashed"}`,
      });
      out.append(tex(isTrap ? f.trapRes : f.res));
      col.append(topBtn, arrow, out);
      row.append(col);
    });
    board.append(row);

    board.append(resBox(ok, trap ? trapTex : ok ? `= ${outTex}` : `\\text{Tap each factor above}`, trap ? trapNote : ok ? "Exact match!" : "", trap));

    eq.innerHTML = "";
    eq.append(tex(trap ? `${origTex} \\neq ${trapTex}` : `${origTex} = ${outTex}`));

    renderCard(card, {
      title: cardTitle,
      accent: trap ? C.red : ok ? C.green : C.ink,
      lines: [
        { tex: origTex, bold: true },
        { tex: `= ${factors.map((f) => f.step).join(" \\times ")}` },
        { tex: `= ${outTex}`, bold: true, color: C.green, big: true, rule: true },
        { text: "Rule: $(ab)^n = a^n b^n$ and $(x^a)^b = x^{ab}$." },
      ],
      badge: trap ? { text: `✗ ${trapNote}`, tone: "bad" } : ok ? { tex: outTex, tone: "ok" } : { text: "Click every factor box!", tone: "info" },
    });
  }

  draw();
  root.append(question(prompt), stage, eq, bar);
}

/* ================================================================ Q34 — 3D Stacked Layers */
function q34(root) {
  let copies = 3, trap = false;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Which factors inside the brackets receive the outer power?");
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Trap: forget 2³", () => { trap = !trap; draw(); }],
    ["Full 3 layers", () => { copies = 3; sld.set(3); trap = false; draw(); }],
  ]);
  const sld = slider({ label: "Stack layers (1–3)", min: 1, max: 3, step: 1, value: 3, play: false }).on((v) => { copies = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 24, `Stacking ${copies} layer(s) of (2 · x⁴ · y)`, { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });

    for (let i = copies - 1; i >= 0; i--) {
      const ox = 56 + i * 16, oy = 148 - i * 38;
      // 3D depth side
      S("polygon", { points: `${ox + 268},${oy} ${ox + 286},${oy - 14} ${ox + 286},${oy + 24} ${ox + 268},${oy + 38}`, fill: "#e6dfd1", stroke: "#b7ae9c", "stroke-width": 1.3 }, svg);
      S("polygon", { points: `${ox},${oy} ${ox + 18},${oy - 14} ${ox + 286},${oy - 14} ${ox + 268},${oy}`, fill: "#f7f3ea", stroke: "#b7ae9c", "stroke-width": 1.3 }, svg);
      // Front face
      S("rect", { x: ox, y: oy, width: 268, height: 38, rx: 4, fill: "#fff", stroke: C.ink, "stroke-width": 1.5 }, svg);
      S("rect", { x: ox + 8, y: oy + 5, width: 64, height: 28, rx: 6, fill: trap ? C.redSoft : C.amberSoft, stroke: trap ? C.red : "#c97d10", "stroke-width": 1.4 }, svg);
      T(svg, ox + 40, oy + 19, "2", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14, "font-weight": 700, fill: trap ? C.red : "#8a5200" });
      S("rect", { x: ox + 84, y: oy + 5, width: 84, height: 28, rx: 6, fill: C.blueSoft, stroke: C.ink, "stroke-width": 1.4 }, svg);
      T(svg, ox + 126, oy + 19, "x⁴", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14, "font-weight": 700, fill: C.ink });
      S("rect", { x: ox + 180, y: oy + 5, width: 78, height: 28, rx: 6, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.4 }, svg);
      T(svg, ox + 219, oy + 19, "y¹", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14, "font-weight": 700, fill: "#126836" });
    }

    const coef = trap ? 2 : Math.pow(2, copies);
    S("rect", { x: 34, y: 214, width: W - 68, height: 78, rx: 10, fill: trap ? C.redSoft : C.greenSoft, stroke: trap ? C.red : C.green, "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 240, trap ? `TRAP: 2x${sup(4 * copies)}y${sup(copies)}  (forgot to cube 2!)` : `Volume of ${copies} layer(s) = ${coef} x${sup(4 * copies)} y${sup(copies)}`, {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14.5, "font-weight": 700, fill: trap ? C.red : "#126836",
    });
    T(svg, W / 2, 268, `2${sup(copies)} = ${Math.pow(2, copies)}   ·   x⁴ˣ${sup(copies)} = x${sup(4 * copies)}   ·   y¹ˣ${sup(copies)} = y${sup(copies)}`, {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 12.2, fill: trap ? C.red : "#5e584d",
    });

    eq.innerHTML = "";
    eq.append(tex(`(2x^4y)^{${copies}} = 2^{${copies}} x^{4\\times ${copies}} y^{1\\times ${copies}} = ${Math.pow(2, copies)}x^{${4 * copies}}y^{${copies}}`));

    renderCard(card, {
      title: "Q34 — Stacked Layers",
      accent: trap ? C.red : C.green,
      lines: [
        { tex: "(2x^4y)^3", bold: true },
        { text: "3 stacked layers multiply EVERY column!" },
        { tex: "= 2^3 \\times x^{4\\times 3} \\times y^3" },
        { tex: "= 8x^{12}y^3", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: trap ? { text: "✗ Don't forget 2³ = 8!", tone: "bad" } : { tex: "8x^{12}y^3", tone: "ok" },
    });
  }

  draw();
  root.append(question("Q34: Simplify $(2x^4y)^3$. Stack up to $3$ physical layers of $(2x^4y)$ to see why the $2$, $x^4$, and $y$ ALL get cubed!"), stage, eq, bar, sld.el);
}

function q35(root) {
  buildPowerLab(root, {
    prompt: "Q35: Simplify $(2x^2y^3)^3$. Click each factor inside the bracket to apply power $3$ — notice exponents multiply!",
    cardTitle: "Q35 — Power Distributor",
    origTex: "(2x^2y^3)^3",
    n: 3,
    factors: [
      { base: "2", res: "8", trapRes: "6", step: "2^3", cls: "amber" },
      { base: "x²", res: "x^6", trapRes: "x^6", step: "x^{2\\times 3}", cls: "" },
      { base: "y³", res: "y^9", trapRes: "y^9", step: "y^{3\\times 3}", cls: "green" },
    ],
    outTex: "8x^6y^9",
    trapLabel: "Trap: 2×3=6",
    trapTex: "6x^6y^9",
    trapNote: "2³ = 8, not 2 × 3 = 6!",
  });
}

/* ================================================================ Q36 — Real 12×12 = 144 Area Square */
function q36(root) {
  let showTrap = false;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Toggle 12² (144) vs 12×2 (24)", () => { showTrap = !showTrap; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 22, "Why 12² = 144 (NOT 12 × 2 = 24!)", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });

    // Real 12×12 square grid
    const gx = 32, gy = 48, cell = 14;
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 12; c++) {
        const isStrip = r < 2;
        S("rect", {
          x: gx + c * cell, y: gy + r * cell, width: cell - 1.5, height: cell - 1.5, rx: 1.5,
          fill: showTrap ? (isStrip ? C.red : "#ece6da") : C.greenSoft,
          stroke: showTrap ? (isStrip ? "#a61f14" : "#d8d1c4") : C.green,
          "stroke-width": 0.7,
        }, svg);
      }
    }
    T(svg, gx + 6 * cell, gy + 12 * cell + 14, showTrap ? "Only 2 rows = 24 tiles (WRONG!)" : "12 × 12 = 144 tiles (CORRECT!)", {
      "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: showTrap ? C.red : "#126836",
    });

    // Right column: variable powers & formula box
    S("rect", { x: 222, y: 58, width: 174, height: 64, rx: 9, fill: showTrap ? C.redSoft : C.greenSoft, stroke: showTrap ? C.red : C.green, "stroke-width": 1.6 }, svg);
    T(svg, 309, 78, "Coefficient", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 700, fill: showTrap ? C.red : "#126836" });
    T(svg, 309, 102, showTrap ? "12 × 2 = 24 ✗" : "12² = 144 ✓", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: showTrap ? C.red : "#126836" });

    S("rect", { x: 222, y: 138, width: 174, height: 42, rx: 8, fill: C.blueSoft, stroke: C.ink, "stroke-width": 1.4 }, svg);
    T(svg, 309, 159, "(x⁴)² = x⁴ˣ² = x⁸", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13.5, "font-weight": 700, fill: C.ink });

    S("rect", { x: 222, y: 192, width: 174, height: 42, rx: 8, fill: C.amberSoft, stroke: "#c97d10", "stroke-width": 1.4 }, svg);
    T(svg, 309, 213, "(y²)² = y²ˣ² = y⁴", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13.5, "font-weight": 700, fill: "#8a5200" });

    S("rect", { x: 32, y: 256, width: W - 64, height: 42, rx: 9, fill: showTrap ? C.redSoft : C.greenSoft, stroke: showTrap ? C.red : C.green, "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 277, showTrap ? "WRONG: 24x⁸y⁴" : "CORRECT: 144x⁸y⁴  ✓", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 15.5, "font-weight": 700, fill: showTrap ? C.red : "#126836" });

    eq.innerHTML = "";
    eq.append(tex(showTrap ? `(12x^4y^2)^2 \\neq 24x^8y^4` : `(12x^4y^2)^2 = 12^2 x^{4\\times 2} y^{2\\times 2} = 144x^8y^4`));

    renderCard(card, {
      title: "Q36 — 12×12 Area Grid",
      accent: showTrap ? C.red : C.green,
      lines: [
        { tex: "(12x^4y^2)^2", bold: true },
        { text: "Squaring makes a FULL 12×12 square (144 tiles), not a 12×2 strip!" },
        { tex: "= 12^2 \\times x^{4\\times 2} \\times y^{2\\times 2}" },
        { tex: "= 144x^8y^4", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: showTrap ? { text: "✗ 12×2 is only 2 rows!", tone: "bad" } : { tex: "144x^8y^4", tone: "ok" },
    });
  }

  draw();
  root.append(question("Q36: Simplify $(12x^4y^2)^2$. Compare the full $12\\times 12 = 144$ tile square against the common $12\\times 2 = 24$ strip mistake!"), stage, eq, bar);
}

/* ================================================================ sign-pair helper (Q39, Q42, Q52, Q57) */
function buildSignPairLab(root, { prompt, cardTitle, origTex, stepTex, outTex, signs, extras, note, initCancel = false }) {
  // signs: array of "-" strings (clickable in pairs to turn into "+")
  let cancelled = new Set(initCancel ? signs.map((_, i) => i) : []);
  let sel = null;
  let merged = new Set();
  let msg = "Tap TWO (−) signs to cancel them into (+)!";
  let msgTone = "info";
  const board = makeBoard();
  const { stage, card } = makeStage(board);
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Cancel sign pairs", () => {
      const pairs = Math.floor(signs.length / 2);
      cancelled = new Set(Array.from({ length: pairs * 2 }, (_, i) => i));
      merged = new Set(extras.map((_, i) => i));
      sel = null;
      msg = "All sign pairs cancelled & powers merged!";
      msgTone = "ok";
      draw();
    }],
    ["Reset", () => {
      cancelled.clear();
      merged.clear();
      sel = null;
      msg = "Tap TWO (−) signs to cancel them into (+)!";
      msgTone = "info";
      draw();
    }],
  ]);

  function clickSign(i) {
    if (cancelled.has(i)) return;
    if (sel === null) { sel = i; msg = "Tap a SECOND (−) sign to cancel the pair!"; msgTone = "info"; draw(); return; }
    if (sel === i) { sel = null; msg = "Selection cleared."; draw(); return; }
    cancelled.add(sel);
    cancelled.add(i);
    sel = null;
    msg = "(−) × (−) = (+) pair cancelled!";
    msgTone = "ok";
    draw();
  }

  function draw() {
    board.innerHTML = "";
    const leftNeg = signs.length - cancelled.size;
    const allSignPairs = leftNeg <= 1;
    const ok = allSignPairs && merged.size === extras.length;

    board.append(
      H("div", { class: "jm10a-bhd" }, ["1. Pair & cancel (−) signs  ·  2. Click power groups"]),
      H("div", { class: `jm10a-status ${msgTone === "ok" ? "ok" : "info"}` }, [msg]),
    );

    const sRow = H("div", { class: "jm10a-tiles", style: "gap:8px" });
    signs.forEach((lbl, i) => {
      const isDead = cancelled.has(i);
      const isSel = sel === i;
      sRow.append(makeTile(lbl, `num red${isDead ? " dead" : ""}${isSel ? " sel" : ""}`, () => clickSign(i)));
    });
    const signBadge = H("span", { style: `font-weight:700;font-size:13.5px;margin-left:8px;color:${leftNeg % 2 === 0 ? "#126836" : C.red}` }, [`→ ${leftNeg % 2 === 0 ? "+" : "−"}`]);
    sRow.append(signBadge);

    const eRow = H("div", { class: "jm10a-frac-row", style: "min-height:84px;gap:10px;flex-wrap:wrap" });
    extras.forEach((ex, i) => {
      const on = merged.has(i);
      const btn = H("button", {
        type: "button",
        class: `jm10a-tile num ${on ? "done" : ex.cls}`,
        style: "height:44px;min-width:104px",
      });
      btn.append(tex(on ? ex.doneTex : ex.tex));
      btn.addEventListener("click", () => {
        if (merged.has(i)) merged.delete(i); else merged.add(i);
        draw();
      });
      eRow.append(btn);
    });

    board.append(
      sRow,
      eRow,
      resBox(ok, ok ? `= ${outTex}` : `\\text{Sign result: } ${leftNeg % 2 === 0 ? "+" : "-"}`, ok ? "All paired & combined!" : `${Math.floor(cancelled.size / 2)}/${Math.floor(signs.length / 2)} sign pair(s) cancelled · ${merged.size}/${extras.length} groups merged`),
    );

    eq.innerHTML = "";
    eq.append(tex(`${origTex} = ${outTex}`));

    renderCard(card, {
      title: cardTitle,
      accent: ok ? C.green : C.ink,
      lines: [
        { tex: origTex, bold: true },
        { tex: stepTex },
        { tex: `= ${outTex}`, bold: true, color: C.green, big: true, rule: true },
        ...(note ? [{ text: note, color: C.line, size: 11.8 }] : []),
      ],
      badge: ok ? { tex: outTex, tone: "ok" } : { text: "Cancel (−) pairs & tap boxes!", tone: "info" },
    });
  }

  draw();
  root.append(question(prompt), stage, eq, bar);
}

function q39(root) {
  buildSignPairLab(root, {
    prompt: "Q39: Simplify $(-xy^3)(-7x^4y)$. Tap both $(−)$ chips to cancel them into $+$, then tap each variable group to add exponents!",
    cardTitle: "Q39 — Sign & Variable Pairs",
    origTex: "(-xy^3)(-7x^4y)",
    stepTex: "= (-1)(-7)\\,x^{1+4}\\,y^{3+1}",
    outTex: "7x^5y^4",
    signs: ["−1", "−7"],
    extras: [
      { tex: "x^1 \\cdot x^4", doneTex: "x^5", cls: "" },
      { tex: "y^3 \\cdot y^1", doneTex: "y^4", cls: "green" },
    ],
    note: "2 negatives cancel to positive (+7).",
  });
}

function q42(root) {
  buildSignPairLab(root, {
    prompt: "Q42: Simplify $(5c^6d^9)(-4c^2d^7)(-2cd^3)$. Cancel the two $(−)$ signs into $+$, then tap each group to merge!",
    cardTitle: "Q42 — Triple-Bracket Signs",
    origTex: "(5c^6d^9)(-4c^2d^7)(-2cd^3)",
    stepTex: "= 40\\,c^{6+2+1}\\,d^{9+7+3}",
    outTex: "40c^9d^{19}",
    signs: ["−4", "−2"],
    extras: [
      { tex: "5\\cdot 4\\cdot 2", doneTex: "40", cls: "amber" },
      { tex: "c^6 c^2 c^1", doneTex: "c^9", cls: "" },
      { tex: "d^9 d^7 d^3", doneTex: "d^{19}", cls: "green" },
    ],
    note: "Don't miss the hidden index 1 on c!",
  });
}

/* ================================================================ Rotary Sign-Flip Dial helper (Q52, Q57, Q63) */
function drawSignDial(svg, cx, cy, r, spins) {
  const isPos = spins % 2 === 0;
  // Dial face
  S("circle", { cx, cy, r, fill: "#fff", stroke: isPos ? C.green : C.red, "stroke-width": 3 }, svg);
  S("path", { d: `M${cx},${cy - r + 4} A${r - 4},${r - 4} 0 0 1 ${cx},${cy + r - 4} Z`, fill: "#e6f6ec" }, svg);
  S("path", { d: `M${cx},${cy - r + 4} A${r - 4},${r - 4} 0 0 0 ${cx},${cy + r - 4} Z`, fill: "#fdeae8" }, svg);
  T(svg, cx + r * 0.50, cy - 28, "+", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 24, "font-weight": 800, fill: "#126836" });
  T(svg, cx - r * 0.50, cy - 28, "−", { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 26, "font-weight": 800, fill: "#b42318" });
  // Rotating needle
  const dx = isPos ? r - 18 : -(r - 18);
  seg(svg, [cx, cy], [cx + dx, cy], { stroke: C.ink, "stroke-width": 4.2, "stroke-linecap": "round" });
  S("circle", { cx: cx + dx, cy, r: 6.5, fill: isPos ? C.green : C.red, stroke: "#fff", "stroke-width": 1.6 }, svg);
  S("circle", { cx, cy, r: 6, fill: C.ink }, svg);
  T(svg, cx, cy + r + 18, `${spins} flip(s) → ${isPos ? "EVEN = +" : "ODD = −"}`, { "text-anchor": "middle", "font-size": 12.2, "font-weight": 700, fill: isPos ? "#126836" : "#b42318" });
}

function q52(root) {
  let spins = 2;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "After pairing the negative factors, is one left over?");
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Spin 180° (add −2)", () => { spins = spins >= 4 ? 1 : spins + 1; sld.set(spins); draw(); }],
    ["Set n = 2 (Q52)", () => { spins = 2; sld.set(2); draw(); }],
  ]);
  const sld = slider({ label: "Exponent n (spins)", min: 1, max: 4, step: 1, value: 2, play: false }).on((v) => { spins = v; draw(); });

  svg.style.cursor = "pointer";
  svg.addEventListener("click", () => { spins = spins >= 4 ? 1 : spins + 1; sld.set(spins); draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 22, "Sign-Flip Dial — click to spin 180°!", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });
    drawSignDial(svg, 118, 146, 70, spins);

    const isPos = spins % 2 === 0;
    const coef = Math.pow(-2, spins);
    S("rect", { x: 214, y: 66, width: 184, height: 48, rx: 9, fill: isPos ? C.greenSoft : C.redSoft, stroke: isPos ? C.green : C.red, "stroke-width": 1.6 }, svg);
    T(svg, 306, 90, `(−2)${sup(spins)} = ${coef > 0 ? "+" : ""}${coef}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 16, "font-weight": 700, fill: isPos ? "#126836" : "#b42318" });

    S("rect", { x: 214, y: 128, width: 184, height: 42, rx: 8, fill: C.blueSoft, stroke: C.ink, "stroke-width": 1.4 }, svg);
    T(svg, 306, 149, `(a²)${sup(spins)} = a${sup(2 * spins)}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14, "font-weight": 700, fill: C.ink });

    S("rect", { x: 214, y: 182, width: 184, height: 42, rx: 8, fill: C.amberSoft, stroke: "#c97d10", "stroke-width": 1.4 }, svg);
    T(svg, 306, 203, `(b³)${sup(spins)} = b${sup(3 * spins)}`, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14, "font-weight": 700, fill: "#8a5200" });

    S("rect", { x: 28, y: 256, width: W - 56, height: 42, rx: 9, fill: spins === 2 ? C.greenSoft : "#fff", stroke: spins === 2 ? C.green : "#d5cec0", "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 277, `${coef} a${sup(2 * spins)} b${sup(3 * spins)}  ${spins === 2 ? "✓ (Q52 exact)" : "(parity demo)"}`, {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 15.5, "font-weight": 700, fill: spins === 2 ? "#126836" : C.ink,
    });

    eq.innerHTML = "";
    eq.append(tex(`(-2a^2b^3)^{${spins}} = ${coef}a^{${2 * spins}}b^{${3 * spins}}`));

    renderCard(card, {
      title: "Q52 — Sign-Flip Dial",
      accent: isPos ? C.green : C.red,
      lines: [
        { tex: "(-2a^2b^3)^2", bold: true },
        { text: "Each negative spins the dial 180°. Even spins return to (+)!" },
        { tex: "= (-2)^2 a^{2\\times 2} b^{3\\times 2}" },
        { tex: "= 4a^4b^6", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: spins === 2 ? { tex: "4a^4b^6", tone: "ok" } : { text: "Set n = 2 for Q52!", tone: "amber" },
    });
  }

  draw();
  root.append(question("Q52: Simplify $(-2a^2b^3)^2$. Click the dial to spin $180^\\circ$ per negative factor and see why even powers land on $+$!"), stage, eq, bar, sld.el);
}

function q57(root) {
  let spins = 0, trap = false;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Spin next (−3)", () => { trap = false; spins = spins >= 4 ? 0 : spins + 1; draw(); }],
    ["Full 4 spins", () => { trap = false; spins = 4; draw(); }],
    ["Trap: −3⁴", () => { trap = !trap; spins = 4; draw(); }],
  ]);

  svg.style.cursor = "pointer";
  svg.addEventListener("click", () => { trap = false; spins = Math.min(4, spins + 1); draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 22, "Click the dial to multiply 4 copies of (−3)!", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });
    drawSignDial(svg, 114, 146, 68, trap ? 1 : spins);

    const cur = Math.pow(-3, spins);
    S("rect", { x: 208, y: 58, width: 188, height: 64, rx: 9, fill: trap ? C.redSoft : spins === 4 ? C.greenSoft : C.amberSoft, stroke: trap ? C.red : spins === 4 ? C.green : "#c97d10", "stroke-width": 1.6 }, svg);
    T(svg, 302, 78, trap ? "TRAP: −(3⁴)" : `(−3)${sup(spins)}`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: trap ? C.red : spins === 4 ? "#126836" : "#8a5200" });
    T(svg, 302, 102, trap ? "= −81 ✗" : `= ${cur > 0 ? "+" : ""}${cur}`, { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: trap ? C.red : spins === 4 ? "#126836" : "#8a5200" });

    S("rect", { x: 208, y: 138, width: 188, height: 84, rx: 9, fill: "#fff", stroke: "#d5cec0", "stroke-width": 1.4 }, svg);
    T(svg, 302, 162, "Multiply by 4m³:", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: C.ink });
    T(svg, 302, 186, `(${trap ? -81 : cur}) × 4 = ${trap ? -324 : cur * 4}`, { "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: trap ? C.red : C.ink });
    T(svg, 302, 206, "m⁸ · m³ = m¹¹", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });

    const ok = spins === 4 && !trap;
    S("rect", { x: 28, y: 256, width: W - 56, height: 42, rx: 9, fill: trap ? C.redSoft : ok ? C.greenSoft : "#fff", stroke: trap ? C.red : ok ? C.green : "#d5cec0", "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 277, trap ? "WRONG: −324m¹¹" : ok ? "FINAL: 324m¹¹  ✓" : `Spin ${4 - spins} more time(s) to finish (−3)⁴`, {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14.5, "font-weight": 700, fill: trap ? C.red : ok ? "#126836" : C.ink,
    });

    eq.innerHTML = "";
    eq.append(tex(`(-3m^2)^4(4m^3) = (${trap ? "-81" : "81"}m^8)(4m^3) = ${trap ? "-324" : "324"}m^{11}`));

    renderCard(card, {
      title: "Q57 — Power Dial + ×",
      accent: trap ? C.red : ok ? C.green : C.ink,
      lines: [
        { tex: "(-3m^2)^4(4m^3)", bold: true },
        { text: "Spin 4 times: 4 × 180° = 2 full circles back to (+)!" },
        { tex: "= (81m^8)(4m^3)" },
        { tex: "= 324m^{11}", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: trap ? { text: "✗ (−3)⁴ = +81, not −81!", tone: "bad" } : ok ? { tex: "324m^{11}", tone: "ok" } : { text: "Click dial 4 times!", tone: "info" },
    });
  }

  draw();
  root.append(question("Q57: Simplify $(-3m^2)^4(4m^3)$. Click the sign dial $4$ times to watch $(−3)^4$ land back on $+81$, then compare with $-3^4$!"), stage, eq, bar);
}

/* ================================================================ Q45 */
function q45(root) {
  const sldM = slider({ label: "Test m", min: 1, max: 3, step: 1, value: 2, play: false });
  buildCancelLab(root, {
    head: "First ×: 4m⁸ × (−3m²) = −12m¹⁰  →  Now cancel ÷ 6m⁷",
    prompt: "Q45: Simplify $4m^8 \\times (-3m^2) \\div 6m^7$. After multiplying the top ($−12m^{10}$), click top & bottom $m$ tiles to cancel $7$ pairs and simplify $\\dfrac{-12}{6}$!",
    cardTitle: "Q45 — × then Cancel",
    origTex: "4m^8 \\times (-3m^2) \\div 6m^7",
    stepTex: "= \\dfrac{-12m^{10}}{6m^7}",
    ansTex: "-2m^3",
    coeff: { num: "−12", den: "6", simplified: "-2", absNum: "2", neg: true, label: "−12 ÷ 6", doneLabel: "−÷+ = −", msg: "(−12) ÷ 6 = −2!" },
    vars: [{ name: "m", top: 10, bot: 7, color: C.ink, cls: "", small: true, flex: 1 }],
    note: "Only 6m⁷ goes into the denominator; −3m² stays on top.",
    sliders: [sldM],
    checkHint: () => {
      const m = sldM.get();
      return `At $m=${m}$: both $= ${fmtNum(-2 * Math.pow(m, 3))}$ ✓`;
    },
  });
}

/* ================================================================ Q63 — Odd-Power Dial + Chips */
function q63(root) {
  let spins = 0, twoDone = false, yMerged = false;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Check the sign of the final power before cancelling factors.");
  const eq = H("div", { class: "jm10a-bar-math" });
  const bar = tools([
    ["Spin dial (−y)", () => { spins = spins >= 5 ? 0 : spins + 1; draw(); }],
    ["Toggle 2⁸/2² = 64", () => { twoDone = !twoDone; draw(); }],
    ["Toggle y⁶·y⁵ = y¹¹", () => { yMerged = !yMerged; draw(); }],
    ["Finish all", () => { spins = 5; twoDone = true; yMerged = true; draw(); }],
  ]);

  svg.style.cursor = "pointer";
  svg.addEventListener("click", () => { spins = Math.min(5, spins + 1); draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    T(svg, W / 2, 22, "(−y)⁵ Dial + Fraction Simplifier", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });
    drawSignDial(svg, 114, 146, 68, spins);

    S("rect", { x: 208, y: 62, width: 188, height: 64, rx: 9, fill: twoDone ? C.greenSoft : C.amberSoft, stroke: twoDone ? C.green : "#c97d10", "stroke-width": 1.6 }, svg);
    T(svg, 302, 82, "Powers of 2", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 700, fill: twoDone ? "#126836" : "#8a5200" });
    T(svg, 302, 106, twoDone ? "2⁸⁻² = 2⁶ = 64 ✓" : "2⁸ ÷ 2² = ?", { "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: twoDone ? "#126836" : "#8a5200" });

    S("rect", { x: 208, y: 144, width: 188, height: 64, rx: 9, fill: yMerged ? C.greenSoft : C.blueSoft, stroke: yMerged ? C.green : C.ink, "stroke-width": 1.6 }, svg);
    T(svg, 302, 164, "Denominator y's", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 700, fill: yMerged ? "#126836" : C.ink });
    T(svg, 302, 188, yMerged ? "y⁶ · y⁵ = y¹¹ ✓" : "y⁶ · y⁵ = ?", { "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: yMerged ? "#126836" : C.ink });

    const ok = spins === 5 && twoDone && yMerged;
    S("rect", { x: 28, y: 256, width: W - 56, height: 42, rx: 9, fill: ok ? C.greenSoft : "#fff", stroke: ok ? C.green : "#d5cec0", "stroke-width": 1.6 }, svg);
    T(svg, W / 2, 277, ok ? "FINAL: −64x³² / y¹¹  ✓" : `Spins: ${spins}/5 (${spins % 2 ? "−" : "+"})  ·  tap buttons below!`, {
      "text-anchor": "middle", "dominant-baseline": "central", "font-size": 14.5, "font-weight": 700, fill: ok ? "#126836" : C.ink,
    });

    eq.innerHTML = "";
    eq.append(tex(`(2x^4)^8 \\div (2y^3)^2 \\div (-y)^5 = -\\dfrac{64x^{32}}{y^{11}}`));

    renderCard(card, {
      title: "Q63 — Odd-Power Dial",
      accent: ok ? C.green : C.ink,
      lines: [
        { tex: "(2x^4)^8 \\div (2y^3)^2 \\div (-y)^5", bold: true },
        { tex: "= \\dfrac{2^8 x^{32}}{2^2 y^6} \\times \\left(-\\dfrac{1}{y^5}\\right)" },
        { text: "5 spins = 2 full turns + half turn → lands on −!" },
        { tex: "= -\\dfrac{64x^{32}}{y^{11}}", bold: true, color: C.green, big: true, rule: true },
      ],
      badge: ok ? { tex: "-\\dfrac{64x^{32}}{y^{11}}", tone: "ok" } : { text: "Spin 5 times & simplify chips!", tone: "info" },
    });
  }

  draw();
  root.append(question("Q63: Simplify $(2x^4)^8 \\div (2y^3)^2 \\div (-y)^5$. Spin the dial $5$ times for $(-y)^5$, then simplify the $2$'s and $y$'s!"), stage, eq, bar);
}

/* ================================================================ registry */
const WIDGETS = {
  q6, q12, q21, q22, q24, q26, q34, q35, q36, q39, q42, q45, q48, q52, q57, q60, q63,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  return fn ? fn(root) : null;
}
