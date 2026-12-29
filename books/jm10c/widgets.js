import {weekly, sixths} from "../../engine/widgets/s1-groups.js";
/**
 * Interactive tools for S1 JM10 (C) Simple Polynomials.
 *
 * Covers 12 diamond questions with interactive manipulatives, live graphs,
 * and real KaTeX LaTeX summary cards (stacked fractions, proper math typography):
 *   q5  — Like-Term Sorting Machine ((a)–(d), color-coded chips + group toggle)
 *   q8  — Sign-Flip Addition & Subtraction Lab ((a) Add, (b) Subtract)
 *   q10 — Shaded Strips Rectangle Slicer (live a, b, x sliders + slide-together mode)
 *   q13 — Carpet on Floor Explorer (live x, y room + L-shape uncovered split)
 *   q16 — 50-Coin Wallet Simulator (live p slider: 50¢, $1, $5 stacks + value bar)
 *   q18 — Picture Frame 15×10 Border Slider (live x: inner area vs frame area)
 *   q25 — Polynomial Degree & Substitution Machine (reorder + live x slider)
 *   q28 — Algebraic Frame (8x−3)×(5x+8) Explorer (live x slider)
 *   q29 — Hawker Mango Profit/Loss Graph (Money earned vs Total cost, crossing at x = 5)
 *   q30 — Square-in-Triangle Area Balance (live x slider proving △APN = △PBQ + △NMC)
 *   q31 — Challenge: Folded Paper ABCD Animation (live fold progress + x slider)
 *   q32 — Challenge: 3-Section Exam Scoreboard (live a, b sliders + Miss Lee adjustment toggle)
 *
 * White-background LaTeX Manim guides live in tools/manim/jm10c_guides.py.
 */

import { C, S, T, H, tex, scene, clear, slider, question, fmt } from "../../engine/widgets/kit.js";
import { seg, tabbed, tools } from "../../engine/widgets/story.js";
import { canvasBg, modeBar } from "../../engine/widgets/angles.js";

const W = 422, HH = 316;

function ensureCss() {
  if (document.getElementById("jm10c-katex-css")) return;
  const st = document.createElement("style");
  st.id = "jm10c-katex-css";
  st.textContent = `
.jm10c-stage{display:flex;gap:10px;align-items:stretch;background:${C.paper};border:1px solid #ece4d6;border-radius:12px;padding:8px;margin:6px 0 8px}
.jm10c-stage .g-svg{flex:1 1 ${W}px;min-width:0;border:none;border-radius:8px;margin:0;background:transparent}
.jm10c-card{flex:0 0 246px;display:flex;flex-direction:column;background:#fff;border:1.3px solid #dfd7c8;border-radius:11px;overflow:hidden;font-family:var(--font-ui,system-ui,sans-serif)}
.jm10c-card-hd{padding:8px 12px;font-size:13px;font-weight:700;border-bottom:1px solid #e4ddd0}
.jm10c-card-bd{flex:1;padding:10px 12px;display:flex;flex-direction:column;gap:5px;justify-content:flex-start;font-size:12.6px;line-height:1.38;color:#2b2b2b}
.jm10c-line.rule{border-top:1px solid #ebe5d8;padding-top:6px;margin-top:2px}
.jm10c-line .katex{font-size:0.98em}
.jm10c-line.big .katex{font-size:1.08em}
.jm10c-badge{margin:0 10px 10px;padding:6px 10px;border-radius:8px;border:1.2px solid;text-align:center;font-size:12px;font-weight:700}
.jm10c-badge .katex{font-size:0.98em}
.jm10c-bar-math{margin:4px 0 2px;padding:6px 12px;background:#fff;border:1px solid #e6dfd1;border-radius:9px;text-align:center;font-size:13.4px;color:#2b2b2b}
.jm10c-bar-math .katex{font-size:1.02em}
.jm10c-board{flex:1 1 ${W}px;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;background:#fcfaf4;border:1px solid #e9e1d2;border-radius:10px;padding:12px;font-family:var(--font-ui,system-ui,sans-serif);user-select:none}
.jm10c-bhd{text-align:center;font-size:12.6px;font-weight:700;color:${C.ink}}
.jm10c-status{min-height:17px;text-align:center;font-size:11.6px;font-weight:700;color:${C.red}}
.jm10c-status.ok{color:#126836}.jm10c-status.info{color:${C.ink}}
.jm10c-row{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
.jm10c-chip{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:68px;padding:8px 10px;border-radius:10px;border:1.8px solid ${C.ink};background:${C.blueSoft};color:${C.ink};font-weight:700;font-size:14.5px;cursor:pointer;transition:transform .14s ease,box-shadow .14s ease,background .16s ease,border-color .16s ease}
.jm10c-chip:hover:not(.dead){transform:translateY(-2px);box-shadow:0 3px 8px rgba(22,58,134,.14)}
.jm10c-chip.sel{transform:scale(1.08);border-color:#d97706!important;background:#fef3c7!important;color:#92400e!important;box-shadow:0 0 0 3px rgba(245,158,11,.35)!important;z-index:2}
.jm10c-chip.pink{border-color:${C.pink};background:${C.pinkSoft};color:${C.pink}}
.jm10c-chip.amber{border-color:#c97d10;background:${C.amberSoft};color:#8a5200}
.jm10c-chip.red{border-color:${C.red};background:${C.redSoft};color:#b42318}
.jm10c-chip.green{border-color:${C.green};background:${C.greenSoft};color:#126836}
.jm10c-chip.dead{background:#f0ece3!important;border-color:#cec7b8!important;color:#a39d90!important;opacity:.68;cursor:default;transform:none;box-shadow:none}
.jm10c-chip.dead::after{content:"";position:absolute;left:5px;right:5px;top:50%;height:2.4px;background:${C.red};border-radius:2px;transform:rotate(-20deg)}
@keyframes jm10cShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.jm10c-shake{animation:jm10cShake .22s ease 2}
.jm10c-res{background:#fff;border:1.6px solid #d5cec0;border-radius:10px;padding:8px 12px;text-align:center;font-weight:700;font-size:14px;color:${C.ink}}
.jm10c-res.ok{border-color:${C.green};background:#eef8f1;color:#126836}
@media (max-width:660px){.jm10c-stage{flex-direction:column}.jm10c-card{flex:none;width:100%}}`;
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

function makeStage(svg) {
  ensureCss();
  const card = H("div", { class: "jm10c-card" });
  const stage = H("div", { class: "jm10c-stage" }, [svg, card]);
  return { stage, card };
}

function renderCard(card, { title = "", accent = C.ink, lines = [], badge = null }) {
  card.innerHTML = "";
  const hdBg = accent === C.green ? "#e7f6ec" : accent === C.red ? "#fdeae8" : "#edf3fc";
  const hd = H("div", { class: "jm10c-card-hd", style: `background:${hdBg};color:${accent}` }, [title]);
  const bd = H("div", { class: "jm10c-card-bd" });
  for (const item of lines) {
    const it = typeof item === "string" ? { text: item } : item;
    const div = H("div", { class: `jm10c-line${it.rule ? " rule" : ""}${it.big ? " big" : ""}` });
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
    const bEl = H("div", { class: "jm10c-badge", style: `background:${st.bg};color:${st.fg};border-color:${st.bd}` });
    if (badge.tex) bEl.append(document.createTextNode("✓ "), tex(badge.tex));
    else bEl.append(rich(badge.text || ""));
    card.append(bEl);
  }
}

function rect(svg, x, y, w, h, attrs = {}) {
  return S("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), ...attrs }, svg);
}

function txt(svg, x, y, s, attrs = {}) {
  return T(svg, x, y, s, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, fill: C.line, ...attrs });
}

function pill(svg, cx, cy, label, color = C.blue, size = 11.4) {
  const g = S("g", {}, svg);
  const pw = Math.max(58, label.length * (size * 0.58) + 14);
  rect(g, cx - pw / 2, cy - 11, pw, 22, { rx: 6, fill: "#ffffff", stroke: color, "stroke-width": 1.4 });
  txt(g, cx, cy, label, { fill: color, "font-weight": 700, "font-size": size });
  return g;
}

/* ======================================================================== Q5 — Click-to-Match Like Terms */
function q5Part(root, cfg) {
  let sel = null, mergedGroups = new Set(), msg = "Tap two LIKE terms to fuse them together!", msgTone = "info";
  const board = H("div", { class: "jm10c-board" });
  const { stage, card } = makeStage(board);
  const bar = tools([
    ["Combine all", () => { cfg.sums.forEach((s) => mergedGroups.add(s.g)); sel = null; msg = "All like terms combined!"; msgTone = "ok"; draw(); }],
    ["Reset", () => { mergedGroups.clear(); sel = null; msg = "Tap two LIKE terms to fuse them together!"; msgTone = "info"; draw(); }],
  ]);

  function clickTerm(i) {
    const tk = cfg.grouped[i];
    if (mergedGroups.has(tk.g)) return;
    if (sel === null) { sel = i; msg = `Selected ${tk.t} (${tk.tag}) — tap another like term!`; msgTone = "info"; draw(); return; }
    if (sel === i) { sel = null; msg = "Selection cleared."; draw(); return; }
    const other = cfg.grouped[sel];
    if (other.g !== tk.g) {
      msg = `Can't combine ${other.t} (${other.tag}) with ${tk.t} (${tk.tag}) — unlike terms!`;
      msgTone = "bad";
      sel = null;
      draw();
      const rEl = board.querySelector(".jm10c-row");
      if (rEl) { rEl.classList.remove("jm10c-shake"); void rEl.offsetWidth; rEl.classList.add("jm10c-shake"); }
      return;
    }
    mergedGroups.add(tk.g);
    sel = null;
    msg = `Matched & combined ${tk.tag} terms!`;
    msgTone = "ok";
    draw();
  }

  function draw() {
    ensureCss();
    const pairable = cfg.sums.filter((s) => cfg.grouped.filter((o) => o.g === s.g).length >= 2).map((s) => s.g);
    const ok = pairable.every((g) => mergedGroups.has(g));
    board.innerHTML = "";
    board.append(
      H("div", { class: "jm10c-bhd" }, [cfg.title]),
      H("div", { class: `jm10c-status ${msgTone === "ok" ? "ok" : msgTone === "info" ? "info" : ""}` }, [msg]),
    );

    const row = H("div", { class: "jm10c-row", style: "margin:8px 0" });
    cfg.grouped.forEach((tk, i) => {
      const done = mergedGroups.has(tk.g);
      const isSel = sel === i;
      const cls = done ? "dead" : isSel ? "sel" : tk.g === 0 ? "" : tk.g === 1 ? "pink" : "amber";
      const btn = H("button", { type: "button", class: `jm10c-chip ${cls}` });
      btn.append(H("span", {}, [tk.t]), H("span", { style: "font-size:10.5px;opacity:.78;margin-top:2px" }, [tk.tag]));
      btn.addEventListener("click", () => clickTerm(i));
      row.append(btn);
    });
    board.append(row);

    const outRow = H("div", { class: "jm10c-row" });
    cfg.sums.forEach((sm) => {
      const show = mergedGroups.has(sm.g) || cfg.grouped.filter((o) => o.g === sm.g).length === 1;
      const cls = show ? (sm.g === 0 ? "" : sm.g === 1 ? "pink" : "amber") : "";
      const box = H("div", { class: `jm10c-chip ${cls}`, style: `cursor:default;min-width:110px;${show ? "" : "opacity:.4;border-style:dashed"}` });
      box.append(H("span", { style: "font-size:10.5px;color:#5b6474" }, [sm.coeff]), H("span", { style: "font-size:15px" }, [show ? sm.res : "?"]));
      outRow.append(box);
    });
    board.append(outRow);

    const resEl = H("div", { class: `jm10c-res${ok ? " ok" : ""}` });
    resEl.append(ok ? tex(`= ${cfg.ansTex}`) : document.createTextNode("Match all like-term pairs above!"));
    board.append(resEl);

    renderCard(card, {
      title: `Q5 (${cfg.part}) — Like Terms`,
      accent: ok ? C.green : C.ink,
      lines: cfg.lines,
      badge: ok ? { tex: cfg.ansTex, tone: "ok" } : { text: "Tap two matching terms!", tone: "info" },
    });
  }

  draw();
  root.append(question(cfg.q), stage, bar);
}

function q5(root) {
  return tabbed(root, ["(a)", "(b)", "(c)", "(d)"], [
    (r) => q5Part(r, {
      part: "a", title: "All three terms share the same variable 'a'",
      q: "In Q5(a), simplify $3a + 5a - 6a$.",
      orig: [{ t: "+3a", g: 0, tag: "a" }, { t: "+5a", g: 0, tag: "a" }, { t: "−6a", g: 0, tag: "a" }],
      grouped: [{ t: "+3a", g: 0, tag: "a" }, { t: "+5a", g: 0, tag: "a" }, { t: "−6a", g: 0, tag: "a" }],
      sums: [{ g: 0, coeff: "3 + 5 − 6 = 2", res: "2a" }],
      ansPlain: "2a", ansTex: "2a",
      lines: [
        { tex: "3a + 5a - 6a", bold: true },
        { tex: "= (3 + 5 - 6)a", color: C.blue },
        { tex: "= 2a", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
    (r) => q5Part(r, {
      part: "b", title: "Sort 'x' terms (blue) and 'y' terms (pink)",
      q: "In Q5(b), simplify $4x + 3y - 2x + 7y$.",
      orig: [{ t: "+4x", g: 0, tag: "x" }, { t: "+3y", g: 1, tag: "y" }, { t: "−2x", g: 0, tag: "x" }, { t: "+7y", g: 1, tag: "y" }],
      grouped: [{ t: "+4x", g: 0, tag: "x" }, { t: "−2x", g: 0, tag: "x" }, { t: "+3y", g: 1, tag: "y" }, { t: "+7y", g: 1, tag: "y" }],
      sums: [{ g: 0, coeff: "4 − 2 = 2", res: "2x" }, { g: 1, coeff: "3 + 7 = 10", res: "+10y" }],
      ansPlain: "2x + 10y", ansTex: "2x + 10y",
      lines: [
        { tex: "4x + 3y - 2x + 7y", bold: true },
        { tex: "= (4 - 2)x + (3 + 7)y", color: C.blue },
        { tex: "= 2x + 10y", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
    (r) => q5Part(r, {
      part: "c", title: "p² (blue) and p (pink) are UNLIKE terms!",
      q: "In Q5(c), simplify $-7p^2 + 5p + 2p^2 - 4p$.",
      orig: [{ t: "−7p²", g: 0, tag: "p²" }, { t: "+5p", g: 1, tag: "p" }, { t: "+2p²", g: 0, tag: "p²" }, { t: "−4p", g: 1, tag: "p" }],
      grouped: [{ t: "−7p²", g: 0, tag: "p²" }, { t: "+2p²", g: 0, tag: "p²" }, { t: "+5p", g: 1, tag: "p" }, { t: "−4p", g: 1, tag: "p" }],
      sums: [{ g: 0, coeff: "−7 + 2 = −5", res: "−5p²" }, { g: 1, coeff: "5 − 4 = +1", res: "+p" }],
      ansPlain: "−5p² + p", ansTex: "-5p^2 + p",
      lines: [
        { tex: "-7p^2 + 5p + 2p^2 - 4p", bold: true },
        { tex: "= (-7 + 2)p^2 + (5 - 4)p", color: C.blue },
        { tex: "= -5p^2 + p", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
    (r) => q5Part(r, {
      part: "d", title: "Minus bracket flips ALL signs inside!",
      q: "In Q5(d), simplify $9k - (4k + 11)$.",
      orig: [{ t: "+9k", g: 0, tag: "k" }, { t: "−(+4k)", g: 0, tag: "flip→−" }, { t: "−(+11)", g: 2, tag: "flip→−" }],
      grouped: [{ t: "+9k", g: 0, tag: "k" }, { t: "−4k", g: 0, tag: "k" }, { t: "−11", g: 2, tag: "const" }],
      sums: [{ g: 0, coeff: "9 − 4 = 5", res: "5k" }, { g: 2, coeff: "Constant", res: "−11" }],
      ansPlain: "5k − 11", ansTex: "5k - 11",
      lines: [
        { tex: "9k - (4k + 11)", bold: true },
        { tex: "= 9k - 4k - 11", color: C.red },
        { tex: "= 5k - 11", color: C.green, bold: true, big: true, rule: true },
      ],
    }),
  ]);
}

/* ======================================================================== Q8 — Click-to-Flip Sign & Combine */
function q8(root) {
  let part = 0, flipped = [false, false, false], combined = [false, false, false];
  const board = H("div", { class: "jm10c-board" });
  const { stage, card } = makeStage(board);
  const modes = modeBar([
    { id: 0, label: "(a) Add to (5p−2q−2r)" },
    { id: 1, label: "(b) Subtract from (−5a+6b−9)" },
  ], 0, (m) => { part = m; flipped = [false, false, false]; combined = [false, false, false]; draw(); });
  const bar = tools([
    ["Remove ALL brackets", () => { flipped = [true, true, true]; draw(); }],
    ["Combine all", () => { flipped = [true, true, true]; combined = [true, true, true]; draw(); }],
    ["Reset", () => { flipped = [false, false, false]; combined = [false, false, false]; draw(); }],
  ]);

  function draw() {
    ensureCss();
    const cols = part === 0
      ? [{ n: "p", a: -3, b: 5, c: C.blue }, { n: "q", a: 8, b: -2, c: C.pink }, { n: "r", a: -4, b: -2, c: C.amber }]
      : [{ n: "a", a: -5, b: 2, c: C.blue }, { n: "b", a: 6, b: 7, c: C.pink }, { n: "1", a: -9, b: -3, c: C.amber }];
    const allDone = combined.every(Boolean);
    const fmtT = (v, n) => (v >= 0 ? `+${v}` : `−${Math.abs(v)}`) + (n === "1" ? "" : n);

    board.innerHTML = "";
    board.append(
      H("div", { class: "jm10c-bhd" }, [part === 0 ? "Tap each +( ) card (signs STAY) then Combine!" : "Tap each −( ) card to FLIP its sign, then Combine!"]),
      H("div", { class: `jm10c-status ${allDone ? "ok" : "info"}` }, [allDone ? "All columns combined!" : `${flipped.filter(Boolean).length}/3 brackets opened · ${combined.filter(Boolean).length}/3 combined`]),
    );

    const grid = H("div", { style: "display:grid;grid-template-columns:repeat(3,1fr);gap:10px" });
    cols.forEach((cl, i) => {
      const col = H("div", { style: `display:flex;flex-direction:column;align-items:center;gap:7px;padding:10px 6px;border-radius:10px;border:1.6px solid ${cl.c};background:#fff` });
      col.append(H("div", { style: `font-size:11.5px;font-weight:700;color:${cl.c}` }, [cl.n === "1" ? "Constant" : `${cl.n}-column`]));
      col.append(H("div", { style: `font-size:15px;font-weight:700;color:${C.ink}` }, [fmtT(cl.a, cl.n)]));

      const rawB = part === 0 ? cl.b : -cl.b;
      const flipBtn = H("button", { type: "button", class: `jm10c-chip ${flipped[i] ? (part === 1 ? "red" : "") : "amber"}`, style: "min-width:86px;padding:6px 8px;font-size:13px" });
      flipBtn.textContent = flipped[i] ? fmtT(cl.b, cl.n) : (part === 0 ? `+(${fmtT(rawB, cl.n)})` : `−(${fmtT(rawB, cl.n)})`);
      flipBtn.addEventListener("click", () => { flipped[i] = true; draw(); });
      col.append(flipBtn);

      const sum = cl.a + cl.b;
      const resBtn = H("button", { type: "button", class: `jm10c-chip ${combined[i] ? "green" : ""}`, style: `min-width:86px;padding:6px 8px;font-size:14px;${flipped[i] ? "" : "opacity:.35;border-style:dashed"}` });
      resBtn.textContent = combined[i] ? fmtT(sum, cl.n) : (flipped[i] ? "Combine!" : "?");
      resBtn.addEventListener("click", () => {
        if (!flipped[i]) flipped[i] = true;
        else combined[i] = true;
        draw();
      });
      col.append(resBtn);
      grid.append(col);
    });
    board.append(grid);

    const ansTex = part === 0 ? "2p + 6q - 6r" : "-3a + 13b - 12";
    const resEl = H("div", { class: `jm10c-res${allDone ? " ok" : ""}` });
    resEl.append(allDone ? tex(`= ${ansTex}`) : document.createTextNode("Open & combine every column above!"));
    board.append(resEl);

    renderCard(card, {
      title: part === 0 ? "Q8 (a) — Add Polynomials" : "Q8 (b) — Subtract Polynomials",
      accent: allDone ? C.green : C.ink,
      lines: part === 0
        ? [
            { tex: "(-3p+8q-4r)", bold: true },
            { tex: "+ (5p-2q-2r)", bold: true },
            { tex: "= (-3+5)p+(8-2)q+(-4-2)r", color: C.blue, size: 11.2, rule: true },
            { tex: "= 2p + 6q - 6r", color: C.green, bold: true, big: true, rule: true },
          ]
        : [
            { tex: "(-5a+6b-9)", bold: true },
            { tex: "- (-2a-7b+3)", bold: true },
            { tex: "= -5a+6b-9+2a+7b-3", color: C.red, size: 11.4, rule: true },
            { tex: "= (-5+2)a+(6+7)b+(-9-3)", color: C.blue, size: 11.2 },
            { tex: "= -3a + 13b - 12", color: C.green, bold: true, big: true, rule: true },
          ],
      badge: allDone ? { tex: ansTex, tone: "ok" } : { text: part === 0 ? "Tap +( ) & combine!" : "Flip −( ) signs & combine!", tone: "info" },
    });
  }

  draw();
  root.append(question("In Q8, tap each bracket card to remove it (signs flip in part (b)!) then click Combine in each column!"), stage, modes.el, bar);
}

/* ======================================================================= Q10 */
function q10(root) {
  let a = 12, b = 10, x = 1.5, slide = 0;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sA = slider({ label: "Width a", min: 8, max: 16, step: 1, value: 12, fmt: (v) => String(v), play: false }).on((v) => { a = v; draw(); });
  const sB = slider({ label: "Height b", min: 7, max: 14, step: 1, value: 10, fmt: (v) => String(v), play: false }).on((v) => { b = v; draw(); });
  const sX = slider({ label: "Strip width x", min: 0.5, max: 2.5, step: 0.5, value: 1.5, fmt: (v) => String(v), play: false }).on((v) => { x = v; draw(); });
  const sS = slider({ label: "Slide white strips to edge", min: 0, max: 100, step: 5, value: 0, fmt: (v) => `${v}%`, play: true }).on((v) => { slide = v / 100; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const sc = Math.min(280 / a, 190 / b);
    const ox = 211 - (a * sc) / 2, oy = 152 - (b * sc) / 2;
    const rw = a * sc, rh = b * sc, sw = x * sc;
    rect(svg, ox, oy, rw, rh, { rx: 3, fill: "#ffffff", stroke: C.ink, "stroke-width": 1.8 });

    const bw1 = (rw - sw) * 0.42, bw2 = (rw - sw) * 0.58;
    const bh = (rh - 2 * sw) / 3;
    const x1 = ox, x2 = ox + bw1 + sw * (1 - slide);
    const y1 = oy, y2 = oy + bh + sw * (1 - slide), y3 = oy + 2 * bh + 2 * sw * (1 - slide);
    for (const ry of [y1, y2, y3]) {
      rect(svg, x1, ry, bw1, bh, { fill: "#2d3b55", opacity: 0.88 });
      rect(svg, x2, ry, bw2, bh, { fill: "#2d3b55", opacity: 0.88 });
    }
    if (slide > 0.1) {
      rect(svg, ox + rw - sw * slide, oy, sw * slide, rh, { fill: C.amberSoft, stroke: C.amber, "stroke-width": 1, opacity: 0.7 });
      rect(svg, ox, oy + rh - 2 * sw * slide, rw, 2 * sw * slide, { fill: C.pinkSoft, stroke: C.pink, "stroke-width": 1, opacity: 0.65 });
    }

    txt(svg, ox + rw / 2, oy + rh + 16, `a = ${a}`, { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, ox + rw + 24, oy + rh / 2, `b = ${b}`, { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, 211, 26, slide > 0.85 ? "Merged! Shaded = (a − x)(b − 2x)" : "Slide strips to see the exact shaded rectangle!", {
      fill: slide > 0.85 ? C.green : C.ink, "font-weight": 700, "font-size": 12.4,
    });
    const area = (a - x) * (b - 2 * x);
    const poly = a * b - (2 * a + b) * x + 2 * x * x;
    note.innerHTML = "";
    note.append(rich(`$(${a} - ${x})(${b} - ${2 * x}) = ${fmt(area, 2)}$  |  $ab - (2a+b)x + 2x^2 = ${fmt(poly, 2)}$`));

    renderCard(card, {
      title: "Q10 — Shaded Strips",
      accent: C.green,
      lines: [
        { text: "Outer rectangle $= ab$", bold: true },
        { text: "Vertical strip $= bx$", color: C.amber },
        { text: "2 horizontal strips:", color: C.pink, gap: 2 },
        { tex: "= 2x(a - x) = 2ax - 2x^2", color: C.pink },
        { text: "Shaded area:", bold: true, rule: true },
        { tex: "ab - (2a + b)x + 2x^2", color: C.green, bold: true, big: true },
      ],
      badge: { tex: "ab - (2a+b)x + 2x^2", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q10, press ▶ on the strip slider to slide the white strips to the edges and verify $(a-x)(b-2x) = ab - (2a+b)x + 2x^2$!"), stage, note, sS.el, sA.el, sB.el, sX.el);
  return () => sS.stop();
}

/* ======================================================================= Q13 */
function q13(root) {
  let x = 9, y = 6;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sX = slider({ label: "Room length x (m)", min: 6, max: 14, step: 1, value: 9, fmt: (v) => `${v} m`, play: false }).on((v) => { x = v; draw(); });
  const sY = slider({ label: "Room width y (m)", min: 4, max: 10, step: 1, value: 6, fmt: (v) => `${v} m`, play: false }).on((v) => { y = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const sc = Math.min(260 / x, 175 / y);
    const ox = 208 - (x * sc) / 2, oy = 152 - (y * sc) / 2;
    const rw = x * sc, rh = y * sc;
    const cw = (x - 5) * sc, ch = (y - 2) * sc;

    rect(svg, ox, oy, cw, ch, { fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.8 });
    rect(svg, ox + cw, oy, 5 * sc, ch, { fill: C.amberSoft, stroke: C.amber, "stroke-width": 1.4 });
    rect(svg, ox, oy + ch, rw, 2 * sc, { fill: C.pinkSoft, stroke: C.pink, "stroke-width": 1.4 });

    const carpLbl = `Carpet (${x - 5}×${y - 2})`;
    const narrow = cw <= 82 || ch <= 32;
    if (!narrow) {
      txt(svg, ox + cw / 2, oy + ch / 2, carpLbl, { fill: C.blue, "font-weight": 700, "font-size": 11.2 });
      txt(svg, ox + cw + 2.5 * sc, oy + ch / 2, "5(y−2)", { fill: "#9a5d00", "font-weight": 700, "font-size": 11 });
    } else {
      const cyC = Math.max(oy + 14, oy + ch / 2 - 18);
      const cyR = Math.min(oy + ch - 10, oy + ch / 2 + 18);
      pill(svg, Math.max(ox + 48, ox + cw / 2), cyC, carpLbl, C.blue, 10.4);
      txt(svg, ox + cw + 2.5 * sc, cyR, "5(y−2)", { fill: "#9a5d00", "font-weight": 700, "font-size": 11 });
    }
    txt(svg, ox + rw / 2, oy + ch + sc, "2x", { fill: C.pink, "font-weight": 700, "font-size": 11.5 });

    txt(svg, ox + rw / 2, oy - 16, `Room: x = ${x} m × y = ${y} m`, { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    const unc = 2 * x + 5 * y - 10;
    note.innerHTML = "";
    note.append(rich(`Uncovered $= ${x * y} - ${(x - 5) * (y - 2)} = ${unc}\\text{ m}^2 = 2(${x}) + 5(${y}) - 10$`));

    renderCard(card, {
      title: "Q13 — Uncovered Floor",
      accent: C.green,
      lines: [
        { text: "Room $= xy$", bold: true },
        { text: "Carpet $= (x - 5)(y - 2)$", color: C.blue },
        { tex: "= xy - 2x - 5y + 10", color: C.blue },
        { text: "Room − Carpet:", bold: true, rule: true },
        { tex: "= (2x + 5y - 10)\\text{ m}^2", color: C.green, bold: true, big: true },
        { text: `Live $(${x}, ${y})$: $${unc}\\text{ m}^2$`, color: "#525866" },
      ],
      badge: { tex: "(2x + 5y - 10)\\text{ m}^2", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q13, resize the room $(x, y)$ to see how the uncovered L-shape always simplifies to $2x + 5y - 10\\text{ m}^2$!"), stage, note, sX.el, sY.el);
}

/* ======================================================================= Q16 */
function q16(root) {
  let p = 20;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const headerBar = H("div", { class: "jm10c-bar-math" });
  headerBar.append(rich("50 coins total:  $p$ ($50\\text{¢}$)  |  $\\dfrac{p}{2}$ ($\\$1$)  |  $50 - \\dfrac{3p}{2}$ ($\\$5$)"));
  const sld = slider({ label: "50-cent coins (p, even)", min: 0, max: 32, step: 2, value: 20, fmt: (v) => String(v), play: false }).on((v) => { p = v; draw(); });
  const bar = tools([
    ["p = 0 (all $5)", () => { p = 0; sld.set(0); }],
    ["p = 20", () => { p = 20; sld.set(20); }],
    ["p = 32 (max even)", () => { p = 32; sld.set(32); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const n1 = p / 2;
    const n5 = 50 - p - n1;
    const v50 = 0.5 * p, v1 = n1, v5 = 5 * n5;
    const tot = v50 + v1 + v5;

    txt(svg, 211, 24, `p = ${p}:  ${p} (50¢)  +  ${n1} ($1)  +  ${n5} ($5)  =  50 coins`, {
      fill: C.ink, "font-weight": 700, "font-size": 12.2,
    });

    const cols = [
      { x: 63, lb: "50¢", cnt: p, val: v50, col: C.blue, bg: C.blueSoft },
      { x: 175, lb: "$1", cnt: n1, val: v1, col: C.amber, bg: C.amberSoft },
      { x: 287, lb: "$5", cnt: n5, val: v5, col: C.green, bg: C.greenSoft },
    ];
    for (const cl of cols) {
      const h = Math.max(4, (cl.cnt / 50) * 150);
      rect(svg, cl.x, 206 - h, 72, h, { rx: 6, fill: cl.bg, stroke: cl.col, "stroke-width": 1.8 });
      txt(svg, cl.x + 36, 206 - h - 12, `${cl.cnt} coins`, { fill: cl.col, "font-weight": 700, "font-size": 12 });
      txt(svg, cl.x + 36, 224, cl.lb, { fill: C.ink, "font-weight": 700, "font-size": 13 });
      txt(svg, cl.x + 36, 244, `$${fmt(cl.val, 1)}`, { fill: "#525866", "font-weight": 700, "font-size": 12 });
    }
    seg(svg, [35, 206], [387, 206], { stroke: C.ink, "stroke-width": 1.6 });

    rect(svg, 45, 262, 332, 34, { rx: 9, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.7 });
    txt(svg, 211, 279, `Total Value = $${fmt(tot, 1)}  (drops $6.50 per +1 of p)`, { fill: C.green, "font-weight": 700, "font-size": 12.6 });

    renderCard(card, {
      title: "Q16 — 50-Coin Wallet",
      accent: C.green,
      lines: [
        { text: "(a) Coin counts:", bold: true },
        { tex: "50\\text{¢}:\\; p, \\quad \\$1:\\; \\frac{p}{2}", color: C.blue },
        { tex: "\\$5:\\; 50 - p - \\frac{p}{2} = 50 - \\frac{3p}{2}", color: C.blue },
        { text: "(b) Total value:", bold: true, rule: true },
        { tex: "0.5p + \\frac{p}{2} + 5\\!\\left(50 - \\frac{3p}{2}\\right)" },
        { tex: "= \\$\\!\\left(250 - \\frac{13p}{2}\\right)", color: C.green, bold: true, big: true },
      ],
      badge: { tex: "\\$\\!\\left(250 - \\frac{13p}{2}\\right)", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q16, adjust the number of 50-cent coins $p$ (total stays 50 coins) to see why total value drops linearly as $\\$(250 - \\frac{13}{2}p)$!"), headerBar, stage, bar, sld.el);
}

/* ======================================================================= Q18 */
function q18(root) {
  let x = 1.5;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sld = slider({ label: "Frame thickness x", min: 0, max: 4.5, step: 0.5, value: 1.5, fmt: (v) => String(v), play: false }).on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const sc = 18;
    const rw = 15 * sc, rh = 10 * sc;
    const ox = 211 - rw / 2, oy = 154 - rh / 2;
    const bw = x * sc;

    rect(svg, ox, oy, rw, rh, { fill: "#6b7688", stroke: C.ink, "stroke-width": 1.8 });
    rect(svg, ox + bw, oy + bw, rw - 2 * bw, rh - 2 * bw, { fill: "#ffffff", stroke: C.blue, "stroke-width": 2 });
    txt(svg, ox + rw / 2, oy - 13, "AB = 15", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    txt(svg, ox + rw + 20, oy + rh / 2, "10", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });
    const iw = 15 - 2 * x, ih = 10 - 2 * x;
    const iwPx = rw - 2 * bw, ihPx = rh - 2 * bw;
    if (iwPx > 96 && ihPx > 34) {
      txt(svg, ox + rw / 2, oy + rh / 2, `EFGH  ${iw} × ${ih}`, { fill: C.blue, "font-weight": 700, "font-size": 12.6 });
    } else {
      pill(svg, ox + rw / 2, oy + rh / 2, `EFGH  ${iw} × ${ih}`, C.blue, 11.4);
    }

    const efgh = (15 - 2 * x) * (10 - 2 * x);
    const shad = 150 - efgh;
    note.innerHTML = "";
    note.append(rich(`$EFGH = ${efgh}$  |  Shaded border $= 150 - ${efgh} = ${shad}$`));

    renderCard(card, {
      title: "Q18 — 15×10 Frame",
      accent: C.green,
      lines: [
        { text: "(a) Area of $EFGH$:", bold: true },
        { tex: "(15 - 2x)(10 - 2x)", color: C.blue },
        { tex: "= 150 - 50x + 4x^2", color: C.blue, bold: true },
        { text: "(b) Shaded border:", bold: true, rule: true },
        { tex: "150 - (150 - 50x + 4x^2)" },
        { tex: "= 50x - 4x^2", color: C.green, bold: true, big: true },
      ],
      badge: { tex: "\\text{(b) } 50x - 4x^2", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q18, slide the border thickness $x$ inside the $15 \\times 10$ rectangle to see $EFGH$ shrink and the shaded border grow!"), stage, note, sld.el);
}

/* ======================================================================= Q25 */
function q25(root) {
  let x = -1, ordered = true;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const sld = slider({ label: "Substitute x", min: -2, max: 2, step: 1, value: -1, fmt: (v) => String(v), play: false }).on((v) => { x = v; draw(); });
  const bar = tools([
    ["x = −1 (10)", () => { x = -1; sld.set(-1); }],
    ["x = 0 (6)", () => { x = 0; sld.set(0); }],
    ["x = 2 (−116)", () => { x = 2; sld.set(2); }],
    ["Toggle Descending Order", () => { ordered = !ordered; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const terms = ordered
      ? [{ t: "−4x⁵", d: 5, v: -4 * x ** 5 }, { t: "+x³", d: 3, v: x ** 3 }, { t: "−x", d: 1, v: -x }, { t: "+6", d: 0, v: 6 }]
      : [{ t: "+x³", d: 3, v: x ** 3 }, { t: "−4x⁵", d: 5, v: -4 * x ** 5 }, { t: "−x", d: 1, v: -x }, { t: "+6", d: 0, v: 6 }];
    const tot = -4 * x ** 5 + x ** 3 - x + 6;

    txt(svg, 211, 24, ordered ? "Descending Powers of x  (Degree = 5 highlighted!)" : "Original Unordered Polynomial", {
      fill: C.ink, "font-weight": 700, "font-size": 12.4,
    });

    terms.forEach((tk, i) => {
      const tx = 29 + i * 94;
      const isDeg = tk.d === 5;
      rect(svg, tx, 56, 84, 108, { rx: 10, fill: isDeg ? C.amberSoft : "#ffffff", stroke: isDeg ? C.amber : "#dfd7c8", "stroke-width": isDeg ? 2.2 : 1.5 });
      txt(svg, tx + 42, 76, `deg ${tk.d}`, { fill: isDeg ? "#9a5d00" : "#5b6474", "font-weight": 700, "font-size": 11 });
      txt(svg, tx + 42, 106, tk.t, { fill: isDeg ? "#9a5d00" : C.blue, "font-weight": 700, "font-size": 16 });
      seg(svg, [tx + 12, 126], [tx + 72, 126], { stroke: "#dfd7c8" });
      txt(svg, tx + 42, 146, `${tk.v >= 0 ? "+" : "−"}${Math.abs(tk.v)}`, { fill: tk.v >= 0 ? C.green : C.red, "font-weight": 700, "font-size": 14 });
    });

    rect(svg, 39, 198, 344, 62, { rx: 11, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 });
    txt(svg, 211, 219, `When x = ${x}:`, { fill: C.ink, "font-weight": 700, "font-size": 13 });
    txt(svg, 211, 243, `P(${x}) = ${tot}`, { fill: C.green, "font-weight": 700, "font-size": 20 });

    renderCard(card, {
      title: "Q25 — Degree & Value",
      accent: C.green,
      lines: [
        { tex: "\\text{(a) } -4x^5 + x^3 - x + 6", bold: true, color: C.blue },
        { text: "(b) Degree $= 5$", bold: true, color: "#9a5d00", rule: true },
        { text: "(c) Substitutions:", bold: true, rule: true },
        { tex: "x = -1 \\Rightarrow 10", color: x === -1 ? C.green : C.ink, bold: x === -1 },
        { tex: "x = 0 \\Rightarrow 6", color: x === 0 ? C.green : C.ink, bold: x === 0 },
        { tex: "x = 2 \\Rightarrow -116", color: x === 2 ? C.green : C.ink, bold: x === 2 },
      ],
      badge: { tex: `P(${x}) = ${tot}`, tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q25, toggle descending order and slide $x$ through $-1, 0, 2$ to watch each term evaluate live!"), stage, bar, sld.el);
}

/* ======================================================================= Q28 */
function q28(root) {
  let x = 2;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sld = slider({ label: "Variable x", min: 1, max: 5, step: 1, value: 2, fmt: (v) => String(v), play: false }).on((v) => { x = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const ow = 8 * x - 3, oh = 5 * x + 8;
    const iw = 6 * x - 3, ih = 3 * x + 8;
    const sc = Math.min(265 / ow, 180 / oh);
    const ox = 211 - (ow * sc) / 2, oy = 152 - (oh * sc) / 2;
    const bw = x * sc;

    rect(svg, ox, oy, ow * sc, oh * sc, { fill: "#6b7688", stroke: C.ink, "stroke-width": 1.8 });
    rect(svg, ox + bw, oy + bw, iw * sc, ih * sc, { fill: "#ffffff", stroke: C.blue, "stroke-width": 2 });
    txt(svg, ox + (ow * sc) / 2, oy - 13, `8x−3 = ${ow}`, { fill: C.ink, "font-weight": 700, "font-size": 11.8 });
    txt(svg, ox + ow * sc + 28, oy + (oh * sc) / 2, `${oh}`, { fill: C.ink, "font-weight": 700, "font-size": 11.8 });
    const iwPx = iw * sc, ihPx = ih * sc;
    if (iwPx > 96 && ihPx > 34) {
      txt(svg, ox + (ow * sc) / 2, oy + (oh * sc) / 2, `EFGH  ${iw}×${ih}`, { fill: C.blue, "font-weight": 700, "font-size": 12.2 });
    } else {
      pill(svg, ox + (ow * sc) / 2, oy + (oh * sc) / 2, `EFGH  ${iw}×${ih}`, C.blue, 11.4);
    }

    const shad = ow * oh - iw * ih;
    note.innerHTML = "";
    note.append(rich(`Outer $${ow * oh}$ − Inner $${iw * ih} = ${shad}\\text{ cm}^2 = 22(${x})^2 + 10(${x})$`));

    renderCard(card, {
      title: "Q28 — Algebraic Frame",
      accent: C.green,
      lines: [
        { tex: "ABCD = (8x-3)(5x+8)", bold: true },
        { tex: "= 40x^2 + 49x - 24" },
        { tex: "EFGH = (6x-3)(3x+8)", bold: true, color: C.blue, rule: true },
        { tex: "= 18x^2 + 39x - 24", color: C.blue },
        { text: "Shaded $= ABCD - EFGH$", bold: true, rule: true },
        { tex: "= (22x^2 + 10x)\\text{ cm}^2", color: C.green, bold: true, big: true },
      ],
      badge: { tex: "(22x^2 + 10x)\\text{ cm}^2", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q28, change $x$ to scale the $(8x-3)\\times(5x+8)$ rectangular frame and verify the shaded area is always $22x^2 + 10x\\text{ cm}^2$!"), stage, note, sld.el);
}

/* ======================================================================= Q29 */
function q29(root) {
  let x = 6;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sld = slider({ label: "Parameter x", min: 3, max: 9, step: 1, value: 6, fmt: (v) => `x = ${v}`, play: false }).on((v) => { x = v; draw(); });
  const bar = tools([
    ["No gain or loss (x = 5)", () => { x = 5; sld.set(5); }],
    ["29 mangoes (x = 6)", () => { x = 6; sld.set(6); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const earned = (v) => 15 * v * v - 14 * v - 65;
    const cost = (v) => 15 * v * v - 28 * v + 5;
    const gx = 54, gy = 38, gw = 338, gh = 216;
    const X = (v) => gx + ((v - 3) / 6) * gw;
    const Y = (m) => gy + ((1050 - m) / 1050) * gh;

    for (const mv of [0, 250, 500, 750, 1000]) {
      seg(svg, [gx, Y(mv)], [gx + gw, Y(mv)], { stroke: "#e3dbcb", "stroke-width": 1 });
      txt(svg, gx - 24, Y(mv), `$${mv}`, { "font-size": 10, fill: "#5b6474" });
    }
    seg(svg, [gx, gy], [gx, gy + gh], { stroke: C.ink, "stroke-width": 1.5 });
    seg(svg, [gx, gy + gh], [gx + gw, gy + gh], { stroke: C.ink, "stroke-width": 1.5 });

    let pR = "", pC = "";
    for (let v = 3; v <= 9; v += 0.25) {
      const cmd = v === 3 ? "M" : "L";
      pR += `${cmd}${X(v).toFixed(1)},${Y(earned(v)).toFixed(1)} `;
      pC += `${cmd}${X(v).toFixed(1)},${Y(cost(v)).toFixed(1)} `;
    }
    S("path", { d: pC, fill: "none", stroke: C.red, "stroke-width": 2.4 }, svg);
    S("path", { d: pR, fill: "none", stroke: C.green, "stroke-width": 2.4 }, svg);
    for (let v = 3; v <= 9; v++) txt(svg, X(v), gy + gh + 15, String(v), { "font-size": 10.5, fill: v === x ? C.ink : "#5b6474", "font-weight": v === x ? 700 : 500 });

    S("circle", { cx: X(x), cy: Y(cost(x)), r: 5.5, fill: C.red, stroke: "#fff", "stroke-width": 1.5 }, svg);
    S("circle", { cx: X(x), cy: Y(earned(x)), r: 5.5, fill: C.green, stroke: "#fff", "stroke-width": 1.5 }, svg);
    txt(svg, X(5) - 24, Y(cost(5)) - 26, "Same amount (x=5)", { fill: "#9a5d00", "font-weight": 700, "font-size": 10.2 });

    txt(svg, 218, 22, "Green: Money earned   |   Red: Total cost", { fill: C.ink, "font-weight": 700, "font-size": 11.8 });

    const prof = earned(x) - cost(x);
    const status = prof > 0 ? `Profit +$${prof}` : prof === 0 ? "No gain or loss" : `Loss −$${Math.abs(prof)}`;
    const stCol = prof > 0 ? C.green : prof === 0 ? "#9a5d00" : C.red;
    note.innerHTML = "";
    const sp = H("span", { style: `font-weight:700;color:${stCol}` });
    sp.append(rich(`$x = ${x}$: Money earned $\\$${earned(x)}$ vs Total cost $\\$${cost(x)}$  →  ${status}`));
    note.append(sp);

    renderCard(card, {
      title: "Q29 — Mango Profit",
      accent: prof > 0 ? C.green : C.ink,
      lines: [
        { text: "(a) Money earned:", color: C.green, bold: true },
        { tex: "= 15x^2 - 14x - 65", color: C.green },
        { text: "Total cost:", color: C.red, bold: true },
        { tex: "= 15x^2 - 28x + 5", color: C.red },
        { text: "(b) Earned $=$ Cost:", bold: true, rule: true },
        { tex: "14x = 70 \\Rightarrow x = 5", color: "#9a5d00", bold: true },
        { text: "(c) 29 mangoes ($x=6$):", rule: true, bold: true },
        { text: "Earned $\\$391 >$ Cost $\\$377$", color: C.green, bold: true },
      ],
      badge: { tex: "\\text{(b) } x=5 \\quad \\text{(c) Yes } (+\\$14)", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q29, slide $x$ across the crossing point $x = 5$ to see when money earned equals total cost, and the profit at $x = 6$ ($29$ mangoes)!"), stage, note, bar, sld.el);
}

/* ======================================================================= Q30 */
function q30(root) {
  let x = 12;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sld = slider({ label: "Square side x (cm)", min: 4, max: 20, step: 1, value: 12, fmt: (v) => `${v} cm`, play: false }).on((v) => { x = v; draw(); });
  const bar = tools([
    ["Exact Square (x = 12 cm)", () => { x = 12; sld.set(12); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const sc = 8.8, bx = 211, by = 262;
    const B = [bx - 12 * sc, by], Cpt = [bx + 12 * sc, by], A = [bx, by - 24 * sc];
    const sqW = x * sc, sqH = x * sc;
    const Q = [bx - sqW / 2, by], M = [bx + sqW / 2, by], P = [bx - sqW / 2, by - sqH], N = [bx + sqW / 2, by - sqH];

    S("polygon", { points: `${B} ${Cpt} ${A}`, fill: "#ffffff", stroke: C.ink, "stroke-width": 1.8 }, svg);
    rect(svg, Q[0], P[1], sqW, sqH, { fill: C.blueSoft, stroke: C.blue, "stroke-width": 2 });
    S("polygon", { points: `${P} ${N} ${A}`, fill: C.amberSoft, stroke: C.amber, "stroke-width": 1.6 }, svg);
    S("polygon", { points: `${B} ${Q} ${P}`, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 }, svg);
    S("polygon", { points: `${M} ${Cpt} ${N}`, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 }, svg);

    const aTop = 12 * x - 0.5 * x * x;
    const aBot = 0.5 * (24 - x) * x;
    txt(svg, bx, A[1] - 14, "A  (BC = 24, AD = 24)", { fill: C.ink, "font-weight": 700, "font-size": 12 });
    txt(svg, bx, by + 20, `MNPQ = ${x * x} cm²  |  Top = ${fmt(aTop, 1)}  |  Left+Right = ${fmt(aBot, 1)}`, {
      fill: x === 12 ? C.green : C.ink, "font-weight": 700, "font-size": 11.2,
    });
    note.innerHTML = "";
    note.append(rich(`Total $= ${fmt(x * x + aTop + aBot, 1)}\\text{ cm}^2$  (target $\\triangle ABC = 288\\text{ cm}^2$)`));

    renderCard(card, {
      title: "Q30 — Square in △ABC",
      accent: x === 12 ? C.green : C.ink,
      lines: [
        { text: "(a) Area of $\\triangle APN$:", bold: true, color: "#9a5d00" },
        { tex: "= \\frac{1}{2}x(24 - x) = 12x - \\frac{1}{2}x^2" },
        { text: "$\\triangle PBQ + \\triangle NMC$:", bold: true, color: C.green, rule: true },
        { tex: "= \\frac{1}{2}(24 - x)x = 12x - \\frac{1}{2}x^2" },
        { tex: "\\text{(b) } 2\\!\\left(12x - \\frac{1}{2}x^2\\right) + x^2 = 288", rule: true, size: 11.8 },
        { tex: "24x = 288 \\Rightarrow x = 12\\text{ cm}", color: C.green, bold: true, big: true },
      ],
      badge: { tex: "x = 12\\text{ cm}", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q30, slide $x$ to see why $\\triangle APN$ (amber) always equals $\\triangle PBQ + \\triangle NMC$ (green) and fits the exact inscribed square at $x = 12\\text{ cm}$!"), stage, note, bar, sld.el);
}

/* ======================================================================= Q31 */
function q31(root) {
  let x = 0.5, fold = 1;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const note = H("div", { class: "jm10c-bar-math" });
  const sX = slider({ label: "Parameter x", min: 0.5, max: 2.5, step: 0.5, value: 0.5, fmt: (v) => String(v), play: false }).on((v) => { x = v; draw(); });
  const sF = slider({ label: "Fold △DCE along DE", min: 0, max: 100, step: 5, value: 100, fmt: (v) => `${v}%`, play: true }).on((v) => { fold = v / 100; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const L = 6 * x + 7, Hh = 2 * x + 1, EC = 2 * x + 4;
    const sc = Math.min(280 / L, 150 / Hh);
    const ox = 211 - (L * sc) / 2, oy = 148 - (Hh * sc) / 2;
    const rw = L * sc, rh = Hh * sc, ec = EC * sc;
    const D = [ox + rw, oy], E = [ox + rw - ec, oy + rh], C0 = [ox + rw, oy + rh];

    rect(svg, ox, oy, rw, rh, { fill: "#d7dbe2", stroke: C.ink, "stroke-width": 1.8 });
    S("polygon", { points: `${D} ${E} ${C0}`, fill: "#ffffff", stroke: "#9aa3b2", "stroke-width": 1.2, "stroke-dasharray": "4 3" }, svg);

    const dx = E[0] - D[0], dy = E[1] - D[1], d2 = dx * dx + dy * dy;
    const t = ((C0[0] - D[0]) * dx + (C0[1] - D[1]) * dy) / d2;
    const projX = D[0] + t * dx, projY = D[1] + t * dy;
    const Cr = [2 * projX - C0[0], 2 * projY - C0[1]];
    const Cf = [C0[0] + (Cr[0] - C0[0]) * fold, C0[1] + (Cr[1] - C0[1]) * fold];
    S("polygon", { points: `${D} ${E} ${Cf}`, fill: "#ffffff", stroke: C.red, "stroke-width": 1.8, opacity: 0.96 }, svg);

    const aRect = L * Hh, aTri = 0.5 * Hh * EC, aShad = aRect - 2 * aTri;
    txt(svg, ox + rw - ec / 2 + 12, oy + rh + 16, `EC = ${EC} cm`, { fill: C.red, "font-weight": 700, "font-size": 11 });
    txt(svg, ox + rw / 2, oy - 14, `BC = ${L} cm,  AB = ${Hh} cm`, { fill: C.ink, "font-weight": 700, "font-size": 11.8 });
    txt(svg, 211, 276, `ABCD = ${fmt(aRect, 1)} cm²   |   Shaded ABECD = ${fmt(aShad, 1)} cm²`, { fill: C.green, "font-weight": 700, "font-size": 12.2 });

    note.innerHTML = "";
    if (x === 0.5) {
      const sp = H("span", { style: `font-weight:700;color:${C.green}` });
      sp.append(rich("At $x = \\frac{1}{2}$: $10 = \\frac{1}{2} \\times 20 \\Rightarrow$ YES, exactly half!"));
      note.append(sp);
    } else {
      note.append(rich(`Ratio $= \\frac{${fmt(aShad, 1)}}{${fmt(aRect, 1)}} = ${fmt((aShad / aRect) * 100, 1)}\\%$ of $ABCD$`));
    }

    renderCard(card, {
      title: "Q31 — Challenge Fold",
      accent: C.green,
      lines: [
        { tex: "\\text{(a) } ABCD = (6x+7)(2x+1)", bold: true },
        { tex: "= 12x^2 + 20x + 7", color: C.blue },
        { tex: "\\text{(b) } \\triangle DCE = \\frac{1}{2}(2x+1)(2x+4)", rule: true, size: 11.6 },
        { tex: "ABECD = ABCD - 2\\triangle DCE", size: 11.8 },
        { tex: "= 8x^2 + 10x + 3", color: C.green, bold: true, big: true },
        { tex: "\\text{(c) } x = \\frac{1}{2}:\\; 10 = \\frac{1}{2}(20) \\Rightarrow \\text{Yes}", color: C.green, bold: true, rule: true },
      ],
      badge: { text: "✓ Yes, half of $ABCD$", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q31 (Challenge), press ▶ to fold $\\triangle DCE$ over $DE$ and see why the shaded area is $ABCD - 2\\triangle DCE = 8x^2 + 10x + 3$!"), stage, note, sF.el, sX.el);
  return () => sF.stop();
}

/* ======================================================================= Q32 */
function q32(root) {
  let a = 3, b = 1, bonus = true;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg);
  const sA = slider({ label: "a", min: 1, max: 5, step: 1, value: 3, fmt: (v) => String(v), play: false }).on((v) => { a = v; draw(); });
  const sB = slider({ label: "b", min: 0, max: 4, step: 1, value: 1, fmt: (v) => String(v), play: false }).on((v) => { b = v; draw(); });
  const bar = tools([
    ["Reset (a=3, b=1)", () => { a = 3; b = 1; sA.set(3); sB.set(1); }],
    ["Toggle Miss Lee +1 in C", () => { bonus = !bonus; draw(); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const rows = [
      { sec: "A", n: 3 * a, s: b + 1, col: C.blue, bg: C.blueSoft },
      { sec: "B", n: 2 * a - 1, s: 2 * b + 5, col: C.amber, bg: C.amberSoft },
      { sec: "C", n: a, s: b + 8, col: C.green, bg: C.greenSoft },
    ];
    const tot = rows.reduce((acc, r) => acc + r.n * r.s, 0);
    const inc = rows[2].s;
    const pct = (inc / tot) * 100;

    txt(svg, 211, 22, `3-Section Exam Scoreboard (a = ${a}, b = ${b})`, { fill: C.ink, "font-weight": 700, "font-size": 12.6 });

    rows.forEach((r, i) => {
      const y = 46 + i * 58;
      rect(svg, 27, y, 368, 48, { rx: 9, fill: "#ffffff", stroke: r.col, "stroke-width": 1.6 });
      rect(svg, 27, y, 52, 48, { rx: 9, fill: r.bg, stroke: "none" });
      txt(svg, 53, y + 24, r.sec, { fill: r.col, "font-weight": 700, "font-size": 17 });
      txt(svg, 165, y + 24, `${r.n} correct × ${r.s} marks`, { fill: C.ink, "font-weight": 700, "font-size": 13 });
      txt(svg, 343, y + 24, `= ${r.n * r.s}`, { fill: r.col, "font-weight": 700, "font-size": 16 });
    });

    rect(svg, 35, 228, 352, 58, { rx: 10, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 });
    txt(svg, 211, 248, `Total = ${tot} marks   |   B − A = ${rows[1].n * rows[1].s - rows[0].n * rows[0].s} marks`, { fill: C.ink, "font-weight": 700, "font-size": 12.5 });
    txt(svg, 211, 270, bonus ? `Miss Lee +1 in C (+${inc}): ${tot} → ${tot + inc} (+${fmt(pct, 2)}%)` : "Toggle Miss Lee's correction in Section C", {
      fill: C.green, "font-weight": 700, "font-size": 12.6,
    });

    renderCard(card, {
      title: "Q32 — Exam Adjustment",
      accent: C.green,
      lines: [
        { tex: "\\text{(a) } B - A = ab - 2b + 7a - 5", bold: true, color: C.blue, size: 11.6 },
        { text: "(b)(i) $a = 3, b = 1$:", bold: true, rule: true },
        { tex: "18 + 35 + 27 = 80\\text{ marks}", bold: true },
        { text: "(b)(ii) $+1$ correct in C:", bold: true, rule: true },
        { text: "Increase $= 1 + 8 = 9$ marks", color: C.green },
        { tex: "\\frac{9}{80} \\times 100\\% = 11.25\\%", color: C.green, bold: true, big: true },
      ],
      badge: { tex: "80\\text{ marks} \\;|\\; +11.25\\%", tone: "ok" },
    });
  }

  draw();
  root.append(question("In Q32 (Challenge), adjust $a$ and $b$ or toggle Miss Lee's correction in Section C to verify $B-A = ab-2b+7a-5$, total $80$, and $+11.25\\%$!"), stage, bar, sA.el, sB.el);
}

/* ================================================================ registry */
const WIDGETS = {
  q14: weekly, q22: sixths,
  q5, q8, q10, q13, q16, q18, q25, q28, q29, q30, q31, q32,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  return fn(root);
}
