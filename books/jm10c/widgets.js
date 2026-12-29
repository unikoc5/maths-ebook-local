import {workingPanel} from "../../engine/widgets/s1-predict.js";
import * as stall from "../../engine/widgets/s1-workbench.js";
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
 *   q29 — Sort the mangoes, expand the sale and compare with cost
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

function makeStage(svg, cue) {
  ensureCss();
  const card = H("div", { class: "jm10c-card" });
  const stage = H("div", { class: "jm10c-stage" }, [svg, cue ? workingPanel(card, cue) : card]);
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
  const { stage, card } = makeStage(svg, "When the strips reach the edges, which lengths are left?");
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
  root.append(question("Slide the white strips to the edges. Read the two remaining lengths before expanding the shaded area."), stage, note, sS.el, sA.el, sB.el, sX.el);
  return () => sS.stop();
}

/* ======================================================================= Q13 */
function q13(root) {
  let x = 9, y = 6;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Where do your two rectangles overlap? How many times have you counted the corner?");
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
  root.append(question("Resize the room. Split the uncovered floor into two rectangles and account for their shared corner."), stage, note, sX.el, sY.el);
}

/* ======================================================================= Q16 */
function q16(root) {
  let p = 20;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "How much does the wallet lose when one large coin is exchanged?");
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
  root.append(question("Keep 50 coins in the wallet. Replace one larger coin with a 50-cent coin. What happens to the total value?"), headerBar, stage, bar, sld.el);
}

/* ======================================================================= Q18 */
function q18(root) {
  let x = 1.5;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "How many border widths do you remove from each dimension?");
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
  const { stage, card } = makeStage(svg, "What happens to the signs of the powers when you use a negative value?");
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
  const { stage, card } = makeStage(svg, "Which rectangle must be subtracted to leave only the frame?");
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
  root.append(question("Change $x$ to resize the frame. Subtract the inner rectangle from the outer one and collect like terms."), stage, note, sld.el);
}

/* ======================================================================= Q29 */
function q29(root) {
  const {run, pick, step, select, svg, label, panel, hot, math, ink, blue, violet, orange, red} = stall;
  const formula=(x,y,t,c=ink,w=180)=>'<foreignObject x="'+(x-w/2)+'" y="'+(y-24)+'" width="'+w+'" height="48"><div xmlns="http://www.w3.org/1999/xhtml" style="display:grid;place-items:center;height:100%;color:'+c+';font-size:18px">'+math(t)+'</div></foreignObject>';
  function fruit(x,y,bad=false){
    return '<g transform="translate('+x+' '+y+') rotate(18)"><path d="M-1 -12 Q-10 -16 -13 -10 Q-5 -8 -1 -12" fill="#84522c"/><path d="M0 -11 C12 -13 16 8 4 12 C-15 17 -12 -8 0 -11Z" stroke="'+(bad?'#74615a':'#b46411')+'" stroke-width="1.5" fill="'+(bad?'#cabbb1':'#ffbf49')+'"/><path d="M-5 -4 Q-4 -7 0 -7" stroke="white" fill="none" stroke-width="2.2"/>'+
     (bad?'<path d="M-7 -5 L8 7 M-5 8 L7 -6" stroke="#9d2346" stroke-linecap="round" stroke-width="3.5"/>':'')+'</g>';
  }
  function crate(x,y,key,title,value,c,active) {
    const body=panel(x,y,222,91,active?'#e1e7ff':'#fff',10,'stroke="'+c+'" stroke-width="'+(active?3:1.6)+'"')+label(x+111,y+24,title,c,16)+formula(x+111,y+59,value,c);
    return key?hot(key,body,title):body;
  }
  run(root,[
   {title:'What can the hawker sell?',given:'Separate the rotten mangoes from the stock. Each good mango sells for $5x-13$ dollars.',
    steps:[
     pick('Which expression counts the mangoes left for sale?',['$(5x-1)+(2x-6)$','$(5x-1)-(2x-6)$','$(5x-1)-2x-6$'],'$(5x-1)-(2x-6)$','Remove the whole rotten batch. Keep both terms inside the bracket.','$5x-1-(2x-6)=5x-1-2x+6=3x+5$ mangoes.'),
     select('Tap the two cards to multiply for the money earned.','sold,price','Use the quantity actually sold and the selling price. Do not use the buying price.','$\\text{Money earned}=(3x+5)(5x-13)$.'),
     step('The two middle products both contain $x$. What is their combined coefficient?',-14,'Add the signed coefficients of the two orange terms.','$-39x+25x=-14x$.'),
     step('Find the constant term in the expansion.',-65,'Multiply the two numbers without an x. Keep the negative sign.','$5(-13)=-65$. Money earned is $15x^2-14x-65$ dollars.')
    ],paint(i,sel){
      if(i<2)return svg([['bought','Bought','5x-1',blue],['bad','Rotten','2x-6',red],['sold','Sold',i?'3x+5':'?',violet],['price','Selling price','5x-13',orange]].map(([k,title,v,c],j)=>crate(27+j%2*244,21+Math.floor(j/2)*111,i?k:null,title,v,c,sel.includes(k))).join('')+
         label(260,249,i?'Quantity sold × selling price':'Bought − rotten = sold',ink,18),278);
      let out=formula(216,30,'5x',blue)+formula(388,30,'-13',blue)+formula(80,93,'3x',violet,116)+formula(80,177,'5',violet,116);
      ['15x^2','-39x','25x',i<4?'5(-13)':'-65'].forEach((v,j)=>{
        const x=216+j%2*172,y=j<2?93:177,c=j===0?blue:j===3?violet:orange;
        out+=panel(x-82,y-39,164,78,j===3&&i>=3?'#f1eaff':j===1||j===2?'#fff0df':'#edf2ff',6)+formula(x,y,v,c);
      });
      return svg(out+formula(260,255,['','',String.raw`-39x+25x`,'15x^2-14x+5(-13)','15x^2-14x-65'][i],i===2?orange:ink,460),289);
    },summary:'Only the good mangoes earn money. Read each cell as a product.'},
   {title:'Break even',given:'The hawker paid $3x-5$ dollars per mango. At break-even, the money earned equals the full cost.',
    steps:[
     pick('Which batch must the hawker pay for?',['Sold only','All bought','Rotten only'],'All bought','He discovered the rotten fruit after paying for it.','$\\text{Cost}=(5x-1)(3x-5)=15x^2-28x+5$.'),
     select('Tap the equal terms that cancel when you subtract cost from earnings.','r0,c0','Look for identical terms, including their signs, one in each row.','$15x^2-15x^2=0$.'),
     step('Subtract the cost row. What is the coefficient of $x$ in the difference?',14,'Subtract a negative number. The coefficient is $-14-(-28)$.','$-14x-(-28x)=14x$.'),
     step('Subtract the constants. What is left?',-70,'Start at minus 65 and take away 5.','$-65-5=-70$. The profit is $14x-70$ dollars.'),
     step('When there is no profit or loss, what is $x$?',5,'Set the difference to zero. Add 70 to both sides, then divide by 14.','$14x-70=0\\Rightarrow 14x=70\\Rightarrow x=5$.')
    ],paint(i,sel){
     if(!i)return svg(crate(27,38,null,'Bought','5x-1',blue)+crate(271,38,null,'Sold','3x+5',violet)+formula(260,183,'\\text{Cost} = {?}\\times(3x-5)',ink,455),237);
     let s='';
     [['15x^2','-14x','-65'],['15x^2','-28x','+5']].forEach((row,j)=>{
       s+=label(63,56+77*j,j?'Cost':'Earned',j?red:blue,17);
       row.forEach((v,k)=>{
        const key=(j?'c':'r')+k,x=172+130*k,y=56+77*j,hit=sel.includes(key);
        const cell=panel(x-57,y-31,114,62,hit?'#ffdebc':j?'#ffedef':'#e6ecff')+formula(x,y,v,j?red:blue,114);
        s+=i===1?hot(key,cell,(j?'Cost ':'Earned ')+v):cell;
        if(!k&&i>=2)s+='<path class="s1-trace" pathLength="1" d="M'+(x-41)+' '+(y+19)+' l82 -38" stroke="'+ink+'" stroke-width="3"/>';
       });
     });
     if(i>=2)s+=formula(260,217,['','','-14x-(-28x)','14x+(-65-5)','14x-70=0','14(5)-70=0'][i],violet,438);
     return svg(s,265);
    },summary:'At $x=5$, both totals are 240 dollars.'},
   {title:'The delivery of 29',given:'The delivery has 29 mangoes. Count the saleable fruit, then compare money earned with money spent.',
    steps:[
     step('The number bought is $5x-1$. What is $x$ for this delivery?',6,'Add one to 29, then divide by five.','$5x-1=29\\Rightarrow x=6$.'),
     step('How many mangoes are rotten?',6,'Put 6 into $2x-6$.','$2(6)-6=6$ rotten mangoes.'),
     step('How many can he sell?',23,'Remove the six crossed mangoes from the delivery.','$29-6=23$ good mangoes.'),
     step('How many dollars does he earn from the sale?',391,'Find the selling price $5(6)-13$ and multiply by the number sold.','$23\\times17=391$ dollars earned.'),
     step('How many dollars did he spend on the delivery?',377,'Use the original 29 and the buying price $3(6)-5$.','$29\\times13=377$ dollars spent.'),
     step('Enter the profit in dollars. Use a negative number for a loss.',14,'Subtract the full purchase cost from the money earned.','$391-377=14$. Yes, he makes a profit.')
    ],paint(i){
     let s='';
     for(let j=0;j<29;j++)s+='<g '+(i===2&&j>=23?'class="s1-in"':'')+'>'+fruit(57+45*(j%10),37+40*Math.floor(j/10),j>=23&&i>=2)+'</g>';
     s+=label(260,158,i<2?'29 mangoes delivered':i===2?'Crossed fruit cannot be sold':'23 to sell · 6 discarded',ink,17);
     if(i>=3)s+=formula(260,200,i>3?'23\\times17=391':'23\\times(5\\cdot6-13)',blue,450);
     if(i>=4)s+=formula(260,241,i>4?'29\\times13=377':'29\\times(3\\cdot6-5)',red,450);
     if(i===6)s+=formula(260,282,'391-377=14',violet,450);
     return svg(s,313);
    },summary:'He paid for all 29 but sold only 23. His profit is 14 dollars.'}
  ]);
}

/* ======================================================================= Q30 */
function q30(root) {
  // The cross section stays on AB and AC even when the trial rectangle
  // is not a square. In (a) slide the altitude while holding the square fixed.
  let proof = true, foot = 16, trial = 7;
  const svg = scene(W,HH);
  const {stage,card} = makeStage(svg,"When D moves, which two small bases change? Compare their sum with the height above PN.");
  const note=H('div',{class:'jm10c-bar-math'});
  const text=H('div',{});
  const tilt=slider({label:'Position of D from B (cm)',min:9,max:18,step:1,value:foot,play:false}).on(v=>{foot=v;draw()});
  const height=slider({label:'Trial height (cm)',min:5,max:19,step:1,value:trial,play:false}).on(v=>{trial=v;draw()});
  const modes=modeBar([{id:'a',label:'(a) Compare areas'},{id:'b',label:'(b) Fit the square'}],'a',m=>{proof=m==='a';draw()});
  function draw(){
    tilt.el.style.display=proof?'':'none';
    height.el.style.display=proof?'none':'';
    text.replaceChildren(question(proof?
      'Move the foot $D$ of the altitude along $BC$. Watch the two base triangles change. Does their combined area change?':
      'Slide the horizontal cut up or down. Stop when the height of the rectangle equals its width.'));
    clear(svg);canvasBg(svg,W,HH);
    const h=proof?12:trial,w=24-h,d=proof?foot:16;
    // Use identical unit lengths on both axes.
    const X=(a,b)=>[93+9.8*a,270-9.8*b];
    const A=X(d,24),B=X(0,0),C1=X(24,0),D=X(d,0);
    const l=d*h/24,r=l+w,P=X(l,h),N=X(r,h),Q=X(l,0),M=X(r,0);
    const corner=(a,b,c,fill,stroke)=>S('polygon',{points:[a,b,c].join(' '),fill,stroke,'stroke-width':1.8},svg);
    corner(A,P,N,'#ffead4',stall.orange);
    corner(B,Q,P,'#ece4ff',stall.violet);
    corner(C1,N,M,'#ece4ff',stall.violet);
    rect(svg,Q[0],P[1],w*9.8,h*9.8,{fill:'#e8efff',stroke:stall.blue,'stroke-width':2});
    seg(svg,A,D,{stroke:stall.ink,'stroke-width':1.6,'stroke-dasharray':'5 4'});
    const z=Math.min(11,(M[0]-D[0])*.65);
    S('path',{d:'M'+[D[0],D[1]-z]+' h'+z+' v'+z,stroke:stall.ink,fill:'none','stroke-width':1.7},svg);
    function mark(a,name,dx,dy,c=stall.ink){
      txt(svg,a[0]+dx,a[1]+dy,name,{fill:c,'font-weight':700,'font-size':14,stroke:'#fff','stroke-width':3,'paint-order':'stroke'});
    }
    mark(A,'A',0,-13);mark(B,'B',-14,3);mark(C1,'C',13,3);mark(D,'D',0,16);
    mark(P,'P',-15,-6);mark(N,'N',15,-4);mark(Q,'Q',0,16);mark(M,'M',4,16);
    mark([24,46],'AD = 24',24,0);mark([24,69],'BC = 24',24,0);
    if(proof){
      mark(P,'x',-13,9.8*h/2,stall.blue);mark(P,'x',w*4.9,13,stall.blue);
      note.replaceChildren(rich('Top height $=24-x$ cm. Combined base $BQ+MC=24-x$ cm.'));
    }else{
      mark(P,String(h),-15,h*4.9,stall.blue);mark(P,String(w),w*4.9,14,stall.blue);
      note.replaceChildren(rich('Height $='+h+'$ cm, width $='+w+'$ cm. '+(h===w?'All four sides match.':h<w?'Too wide. Move the cut up.':'Too tall. Move the cut down.')));
    }
    renderCard(card,proof?{
      title:'Two equal areas',accent:stall.violet,lines:[
        {text:'Top triangle',color:stall.orange,bold:true},
        {tex:'\\frac12 x(24-x)'},
        {text:'Two base triangles',color:stall.violet,bold:true,rule:true},
        {tex:'\\frac12 x(BQ+MC)'},
        {tex:'=\\frac12 x(24-x)'}]
    }:{
      title:'Fit the square',accent:stall.blue,lines:[
       {text:'The whole triangle has area'},
       {tex:'\\tfrac12(24)(24)=288'},
       {text:'Square and three triangles',rule:true},
       {tex:'x^2+2\\cdot\\tfrac12 x(24-x)'},
       {tex:'=24x=288'},
       {tex:'x=12\\text{ cm}',bold:true,color:stall.blue}]
    });
    stage.querySelector('.jm10c-card>div:first-child').textContent=proof?'As D moves, which two small bases change? Compare their sum with the height above PN.':'What equation makes the width and height equal?';
  }
  draw();
  root.append(modes.el,text,stage,note,tilt.el,height.el);
  return ()=>{tilt.stop();height.stop()};
}

/* ======================================================================= Q31 */
function q31(root) {
  let x = 0.5, fold = 0, scale = false, frame = 0;
  const flip = H('button',{type:'button',class:'g-btn',style:'padding:9px 18px;font-weight:650;color:white;background:#344798;border:0;border-radius:8px;cursor:pointer'},['Fold corner']);
  function cancel(){cancelAnimationFrame(frame);frame=0}
  flip.onclick=()=>{
    if(frame){cancel();flip.textContent='Continue fold';return}
    const from=sF.get(),end=from>=100?0:100;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){sF.set(end);return}
    const start=performance.now();
    function move(now){
      const u=Math.min(1,Math.max(0,now-start)/1050);
      frame=u<1?requestAnimationFrame(move):0;
      sF.set(Math.round(from+(end-from)*u));
    }
    frame=requestAnimationFrame(move);
  };
  const mode=modeBar([{id:'book',label:'Textbook sketch'},{id:'scale',label:'Actual proportions'}],'book',v=>{scale=v==='scale';draw()});
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Compare the folded triangle with the gap it leaves. How much area is unshaded?");
  const note = H("div", { class: "jm10c-bar-math" });
  const sX = slider({ label: "Parameter x", min: 0.5, max: 2.5, step: 0.5, value: 0.5, fmt: (v) => String(v), play: false }).on((v) => { x = v; draw(); });
  const sF = slider({ label: "Fold △DCE along DE", min: 0, max: 100, step: 1, value: 0, fmt: (v) => `${v}%`, play: false }).on((v) => { fold = (1 - Math.cos(Math.PI * v / 100)) / 2; draw(); });

  sF.el.addEventListener("pointerdown",cancel);
  sF.el.addEventListener("keydown",cancel);
  function draw() {
    flip.textContent=frame?"Pause":fold===1?"Unfold corner":fold===0?"Fold corner":"Continue fold";
    clear(svg);
    canvasBg(svg, W, HH);
    const L = 6 * x + 7, Hh = 2 * x + 1, EC = 2 * x + 4;
    // EC exceeds AB for every stated x. A true reflection reaches past
    // AD, whereas the printed area argument assumes the flap is contained.
    const rw = 268, rh = scale ? rw*Hh/L : 158, ec = scale ? rw*EC/L : 73;
    const ox = 77, oy = scale ? 153 : 54;
    const D = [ox + rw, oy], E = [ox + rw - ec, oy + rh], C0 = [ox + rw, oy + rh];

    rect(svg, ox, oy, rw, rh, { fill: "#dce6ff", stroke: C.ink, "stroke-width": 1.8 });
    S("polygon", { points: `${D} ${E} ${C0}`, fill: "#ffffff", stroke: "#9aa3b2", "stroke-width": 1.2, "stroke-dasharray": "4 3" }, svg);

    const dx = E[0] - D[0], dy = E[1] - D[1], d2 = dx * dx + dy * dy;
    const t = ((C0[0] - D[0]) * dx + (C0[1] - D[1]) * dy) / d2;
    const projX = D[0] + t * dx, projY = D[1] + t * dy;
    const Cr = [2 * projX - C0[0], 2 * projY - C0[1]];
    const Cf = [C0[0] + (Cr[0] - C0[0]) * fold, C0[1] + (Cr[1] - C0[1]) * fold];
    S("polygon", { points: `${D} ${E} ${Cf}`, fill: "#ffe5bc", stroke: stall.orange, "stroke-width": 1.8, opacity: 0.96 }, svg);

    const aRect = L * Hh, aTri = 0.5 * Hh * EC, aShad = aRect - 2 * aTri;
    seg(svg,D,E,{stroke:stall.ink,'stroke-width':1.7,'stroke-dasharray':'6 4'});
    function name(x,y,v,c=stall.ink){
      txt(svg,x,y,v,{fill:c,'font-weight':700,'font-size':14,stroke:'white','stroke-width':3,'paint-order':'stroke'});
    }
    name(ox-12,oy,'A');name(ox-12,oy+rh,'B');name(D[0]+13,D[1],'D');name(E[0]-6,E[1]+18,'E');
    name(Cf[0]+(fold>.5?-14:14),Cf[1]+(fold>.5?-6:3),'C',stall.orange);
    if(fold===0||fold===1){
      const U=[(D[0]-Cf[0])*10/rh,(D[1]-Cf[1])*10/rh],V=[(E[0]-Cf[0])*10/ec,(E[1]-Cf[1])*10/ec];
      S('path',{d:'M'+[Cf[0]+U[0],Cf[1]+U[1]]+' l'+V+' l'+[-U[0],-U[1]],stroke:stall.orange,fill:'none','stroke-width':2},svg);
    }
    name(211,22,scale?'Actual proportions':'Textbook sketch · not to scale');
    name(211,264,'AB = '+Hh+' cm     BC = '+L+' cm     EC = '+EC+' cm');
    name(211,292,fold===1?(scale?'The corner extends beyond AD.':'Two equal triangles are unshaded.'):fold===0?'Fold the orange corner about DE.':'The crease DE stays fixed.',stall.violet);
    note.innerHTML = "";
    if(scale){
      note.append(rich('$EC=2x+4$ is longer than $AB=2x+1$. The folded corner passes beyond the paper. The textbook uses the sketch.'));
    }else if(fold===1){
      note.append(rich('Using the sketch, $'+fmt(aRect,1)+' - 2\\times '+fmt(aTri,1)+' = '+fmt(aShad,1)+'\\text{ cm}^2$.'));
    }else{
      note.append(rich('Follow $C$ across the crease. Compare the uncovered corner and the folded triangle.'));
    }

    if(scale){
      renderCard(card,{title:"Check the dimensions", accent:stall.violet,lines:[
        {tex:"EC=2x+4"},
        {tex:"AB=2x+1"},
        {tex:"EC-AB=3\\text{ cm}"},
        {text:"The flap extends beyond AD. Use the sketch for the intended area calculation."}
      ]});
      return;
    }
    renderCard(card, {
      title: "Textbook area model",
      accent: stall.violet,
      lines: [
        { tex: "\\text{(a) } ABCD = (6x+7)(2x+1)", bold: true },
        { tex: "= 12x^2 + 20x + 7", color: C.blue },
        { tex: "\\text{(b) } \\triangle DCE = \\frac{1}{2}(2x+1)(2x+4)", rule: true, size: 11.6 },
        { tex: "ABECD = ABCD - 2\\triangle DCE", size: 11.8 },
        { tex: "= 8x^2 + 10x + 3", color: stall.violet, bold: true, big: true },
        { tex: "\\text{(c) } x = \\frac{1}{2}:\\; 10 = \\frac{1}{2}(20) \\Rightarrow \\text{Yes}", color: stall.violet, bold: true, rule: true },
      ],
      badge: { text: "✓ Yes, half of $ABCD$", tone: "ok" },
    });
  }

  draw();
  root.append(question("Fold $\\triangle DCE$ along $DE$. Which parts of the original rectangle must be removed to find the shaded area?"), mode.el, stage, note, flip, sF.el, sX.el);
  return () => {cancel();sF.stop()};
}

/* ======================================================================= Q32 */
function q32(root) {
  let a = 3, b = 1, bonus = true;
  const svg = scene(W, HH);
  const { stage, card } = makeStage(svg, "Which score disappears when a wrong answer becomes correct?");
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
  root.append(question("Compare the two marking schemes. Set $a=3$ and $b=1$, then apply the correction in Section C. Which terms change?"), stage, bar, sA.el, sB.el);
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
