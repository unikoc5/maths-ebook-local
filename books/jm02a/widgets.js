/**
 * Interactive tools for S1 JM02 (A) Algebraic Expressions — v2 Bold Studio Redesign.
 * Signature high-contrast classroom style:
 *   - Clean white stage, deep slate/indigo/teal/coral/emerald color language
 *   - True SVG drag/click Line Match (line-matching) with live rubber-band wire on Q10 & Q15
 *   - Real unfolded 2D room net SVG on Q40
 *   - Unmistakable completion / "What happens next?" step-by-step Answer Reveal Banner on every tool
 *   - Zero spoilers before interaction, zero overlap, all math in KaTeX.
 *
 * Diamonds (11): q10, q11, q15, q18, q20, q21, q23, q29, q33, q36, q40.
 */

import { S, T, H, tex, scene, clear, slider, fmt } from "../../engine/widgets/kit.js";

const SW = 660;

function ensureCss() {
  if (document.getElementById("jm02a-v2-css")) return;
  document.getElementById("jm02a-css")?.remove();
  const st = document.createElement("style");
  st.id = "jm02a-v2-css";
  st.textContent = `
.x2{--bg:#f1f5f9;--surf:#ffffff;--ink:#0f172a;--muted:#475569;--line:#e2e8f0;
  --blue:#2563eb;--blue-s:#eff6ff;--coral:#e11d48;--coral-s:#fff1f2;
  --teal:#0d9488;--teal-s:#f0fdfa;--em:#059669;--em-s:#ecfdf5;
  --amb:#d97706;--amb-s:#fffbeb;--vio:#7c3aed;--vio-s:#f5f3ff;
  font-family:var(--font-ui,-apple-system,"Segoe UI",system-ui,sans-serif);
  color:var(--ink);display:flex;flex-direction:column;gap:8px;margin:4px 0 6px}

.x2-head{display:flex;align-items:center;gap:10px;padding:9px 13px;background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%);
  color:#fff;border-radius:12px;box-shadow:0 3px 10px rgba(15,23,42,.12)}
.x2-badge{flex:0 0 auto;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.03em;
  background:#fbbf24;color:#0f172a;text-transform:uppercase;white-space:nowrap}
.x2-badge.match{background:#34d399;color:#064e3b}
.x2-badge.cut{background:#fb7185;color:#fff}
.x2-badge.lab{background:#38bdf8;color:#0c4a6e}
.x2-mission{font-size:13px;line-height:1.35;font-weight:500;color:#f8fafc}
.x2-mission .katex{color:#fef08a;font-size:1.05em}

.x2-stage{background:var(--bg);border:1.5px solid var(--line);border-radius:14px;padding:10px;
  display:flex;flex-direction:column;gap:10px;box-shadow:inset 0 1px 3px rgba(15,23,42,.04)}
.x2-canvas{background:var(--surf);border:1.5px solid var(--line);border-radius:12px;padding:10px;
  box-shadow:0 2px 10px rgba(15,23,42,.05);position:relative;overflow:hidden}
.x2-svg{width:100%;height:auto;display:block;touch-action:none;user-select:none}

.x2-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}
.x2-between{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}

.x2-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
.x2-stat{background:var(--surf);border:1.5px solid var(--line);border-radius:10px;padding:7px 10px;
  display:flex;flex-direction:column;gap:2px;box-shadow:0 1px 3px rgba(15,23,42,.04)}
.x2-stat .k{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.x2-stat .v{font-size:14.5px;font-weight:800;color:var(--ink)}
.x2-stat.blue{border-color:#93c5fd;background:var(--blue-s)}.x2-stat.blue .v{color:#1d4ed8}
.x2-stat.coral{border-color:#fda4af;background:var(--coral-s)}.x2-stat.coral .v{color:#be123c}
.x2-stat.teal{border-color:#5eead4;background:var(--teal-s)}.x2-stat.teal .v{color:#0f766e}
.x2-stat.em{border-color:#6ee7b7;background:var(--em-s)}.x2-stat.em .v{color:#047857}

.x2-btn{padding:8px 14px;border-radius:10px;border:2px solid var(--ink);background:#fff;color:var(--ink);
  font-weight:800;font-size:12.5px;cursor:pointer;transition:transform .1s,background .12s,box-shadow .12s;
  box-shadow:0 2px 0 rgba(15,23,42,.15)}
.x2-btn:hover{background:#f8fafc;transform:translateY(-1px)}
.x2-btn:active{transform:translateY(1px);box-shadow:none}
.x2-btn.primary{background:var(--blue);border-color:#1d4ed8;color:#fff;box-shadow:0 2px 0 #1e40af}
.x2-btn.primary:hover{background:#1d4ed8}
.x2-btn.amb{background:var(--amb-s);border-color:var(--amb);color:#92400e;box-shadow:0 2px 0 #b45309}
.x2-btn.amb.on{background:var(--amb);color:#fff}
.x2-btn.em{background:var(--em);border-color:#047857;color:#fff;box-shadow:0 2px 0 #065f46}
.x2-btn.coral{background:var(--coral-s);border-color:var(--coral);color:#9f1239}
.x2-btn.on{background:var(--ink);color:#fff}
.x2-btn.sm{padding:5px 10px;font-size:11.8px;border-width:1.6px}

.x2-segs{display:flex;gap:4px;background:#e2e8f0;padding:4px;border-radius:10px;justify-content:center}
.x2-seg{flex:1;padding:6px 10px;border-radius:7px;border:none;background:transparent;color:#334155;
  font-weight:700;font-size:12.2px;cursor:pointer;transition:.12s}
.x2-seg.on{background:#fff;color:var(--ink);box-shadow:0 1px 4px rgba(15,23,42,.12)}

.x2-banner{border-radius:12px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;
  border:2px solid var(--line);background:#fff;transition:all .2s}
.x2-banner.wait{border-color:#cbd5e1;background:#fff}
.x2-banner.err{border-color:var(--coral);background:var(--coral-s);color:#9f1239;animation:x2shake .28s ease}
.x2-banner.done{border-color:var(--em);background:linear-gradient(135deg,#ecfdf5 0%,#d1fae5 100%);
  box-shadow:0 4px 14px rgba(5,150,105,.18);animation:x2pop .28s ease}
.x2-banner .msg{display:flex;flex-direction:column;gap:3px;min-width:0}
.x2-banner .title{font-size:12.5px;font-weight:800;letter-spacing:.01em;color:var(--ink)}
.x2-banner.done .title{color:#065f46}
.x2-banner.err .title{color:#be123c}
.x2-banner .chain{font-size:13.5px;color:#0f172a;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.x2-banner .ans-pill{flex:0 0 auto;padding:7px 14px;border-radius:10px;background:var(--em);color:#fff;
  font-size:15px;font-weight:800;box-shadow:0 2px 6px rgba(5,150,105,.3);white-space:nowrap}
.x2-banner .ans-pill .katex{color:#fff}
.x2-prog{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted)}
.x2-dot{width:10px;height:10px;border-radius:50%;background:#cbd5e1;transition:.2s}
.x2-dot.on{background:var(--em);transform:scale(1.15)}

/* Line-matcher (Line Match) */
.x2-match-wrap{position:relative;display:grid;grid-template-columns:1fr 120px 1fr;gap:0;align-items:stretch;padding:8px 4px;min-height:210px}
.x2-col{display:flex;flex-direction:column;justify-content:space-around;gap:10px;z-index:2}
.x2-node{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;min-height:48px;
  padding:8px 14px;border-radius:12px;border:2.2px solid #cbd5e1;background:#fff;
  font-size:15px;font-weight:700;cursor:pointer;transition:transform .12s,border-color .15s,background .15s,box-shadow .15s;
  user-select:none;box-shadow:0 2px 5px rgba(15,23,42,.06)}
.x2-node:hover{transform:scale(1.02);border-color:var(--blue)}
.x2-node.sel{border-color:var(--amb);background:var(--amb-s);box-shadow:0 0 0 4px rgba(217,119,6,.22);transform:scale(1.03)}
.x2-node.ok{border-color:var(--em);background:var(--em-s);color:#065f46}
.x2-node.bad{border-color:var(--coral);background:var(--coral-s);animation:x2shake .28s ease}
.x2-node .sub{font-size:11px;font-weight:700;color:var(--muted);display:block}
.x2-pin{position:absolute;top:50%;width:16px;height:16px;border-radius:50%;border:2.5px solid #94a3b8;
  background:#fff;transform:translateY(-50%);transition:.15s;z-index:3}
.x2-left .x2-pin{right:-9px}
.x2-right .x2-pin{left:-9px}
.x2-node.sel .x2-pin{border-color:var(--amb);background:var(--amb);box-shadow:0 0 0 4px rgba(217,119,6,.25)}
.x2-node.ok .x2-pin{border-color:var(--em);background:var(--em)}
.x2-wires{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible}

/* Flip gates for Q11 */
.x2-gate{padding:12px 16px;border-radius:12px;border:2.4px solid var(--amb);background:var(--amb-s);
  color:#92400e;font-weight:800;font-size:15px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;
  min-width:118px;transition:transform .18s,background .2s,border-color .2s;box-shadow:0 3px 0 #d97706}
.x2-gate:hover{transform:translateY(-2px)}
.x2-gate.flipped{border-color:var(--em);background:var(--em-s);color:#065f46;box-shadow:0 3px 0 #059669;animation:x2flip .3s ease}
.x2-gate .tag{font-size:10px;text-transform:uppercase;letter-spacing:.05em;padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.75)}

/* MC Bubbles for Q29 */
.x2-bub{height:40px;border-radius:10px;border:2px solid #cbd5e1;font-weight:800;font-size:12.5px;cursor:pointer;
  display:flex;align-items:center;justify-content:center;gap:3px;transition:.12s}
.x2-bub.ok{background:var(--teal-s);border-color:var(--teal);color:#0f766e}
.x2-bub.bad{background:var(--coral-s);border-color:var(--coral);color:#be123c}
.x2-bub:hover{transform:scale(1.06)}

.x2 .g-slider{background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:6px 10px;margin:0}

@keyframes x2shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes x2pop{0%{transform:scale(.96);opacity:.6}100%{transform:scale(1);opacity:1}}
@keyframes x2flip{0%{transform:rotateX(90deg);opacity:.4}100%{transform:rotateX(0);opacity:1}}
@media(max-width:600px){
  .x2-match-wrap{grid-template-columns:1fr 64px 1fr}
  .x2-node{padding:6px 8px;font-size:13px}
  .x2-banner{flex-direction:column;align-items:stretch;text-align:center}
  .x2-banner .ans-pill{text-align:center}
}
`;
  document.head.appendChild(st);
}

function shell(badgeText, badgeCls, missionNodes) {
  ensureCss();
  const root = H("div", { class: "x2" });
  const head = H("div", { class: "x2-head" }, [
    H("span", { class: "x2-badge " + badgeCls }, [badgeText]),
    H("div", { class: "x2-mission" }, missionNodes),
  ]);
  const stage = H("div", { class: "x2-stage" });
  root.append(head, stage);
  return { root, stage };
}

function banner(state, title, chainNodes, ansTex = null, extra = null) {
  const b = H("div", { class: "x2-banner " + state });
  const msg = H("div", { class: "msg" }, [
    H("div", { class: "title" }, [title]),
    chainNodes ? H("div", { class: "chain" }, chainNodes) : null,
  ]);
  b.append(msg);
  if (ansTex) {
    b.append(H("div", { class: "ans-pill" }, [typeof ansTex === "string" ? tex(ansTex) : ansTex]));
  } else if (extra) {
    b.append(extra);
  }
  return b;
}

function progressDots(done, total) {
  const w = H("div", { class: "x2-prog" });
  for (let i = 0; i < total; i++) w.append(H("span", { class: "x2-dot" + (i < done ? " on" : "") }));
  w.append(H("span", {}, [`${done} / ${total}`]));
  return w;
}

function stat(label, value, cls = "") {
  return H("div", { class: "x2-stat " + cls }, [
    H("span", { class: "k" }, [label]),
    H("span", { class: "v" }, [value]),
  ]);
}

/**
 * Reusable interactive Line Match (click OR drag SVG Bézier line matcher).
 * leftItems:  [{ id, tex, raw?, target, color? }]
 * rightItems: [{ id, tex, label?, color? }]
 * onUpdate(links, lastEvent) -> updates banner/reveal
 */
function lineMatcher({ leftItems, rightItems, onUpdate, wrongHint }) {
  const wrap = H("div", { class: "x2-match-wrap" });
  const wires = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  wires.setAttribute("class", "x2-wires");
  const leftCol = H("div", { class: "x2-col x2-left" });
  const midGap = H("div");
  const rightCol = H("div", { class: "x2-col x2-right" });
  wrap.append(wires, leftCol, midGap, rightCol);

  const links = new Map(); // leftId -> rightId
  const leftEls = new Map();
  const rightEls = new Map();
  let selLeft = null;
  let dragFrom = null;
  let badPair = null;
  let pointerPos = null;

  function relCenter(el, side) {
    const wr = wrap.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = side === "left" ? r.right - wr.left : r.left - wr.left;
    const y = r.top + r.height / 2 - wr.top;
    return [x, y];
  }

  function bezierPath(x1, y1, x2, y2) {
    const dx = Math.max(36, Math.abs(x2 - x1) * 0.5);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  }

  function drawWires() {
    const wr = wrap.getBoundingClientRect();
    if (!wr.width) return;
    wires.setAttribute("viewBox", `0 0 ${wr.width} ${wr.height}`);
    wires.replaceChildren();
    for (const [lid, rid] of links) {
      const lEl = leftEls.get(lid), rEl = rightEls.get(rid);
      if (!lEl || !rEl) continue;
      const item = leftItems.find((x) => x.id === lid);
      const col = item?.color || "#059669";
      const [x1, y1] = relCenter(lEl, "left");
      const [x2, y2] = relCenter(rEl, "right");
      const d = bezierPath(x1, y1, x2, y2);
      S("path", { d, fill: "none", stroke: col, "stroke-width": 7, opacity: 0.16, "stroke-linecap": "round" }, wires);
      S("path", { d, fill: "none", stroke: col, "stroke-width": 3.2, "stroke-linecap": "round" }, wires);
      S("circle", { cx: x1, cy: y1, r: 4.5, fill: col }, wires);
      S("circle", { cx: x2, cy: y2, r: 4.5, fill: col }, wires);
    }
    const active = dragFrom || selLeft;
    if (active && pointerPos && !links.has(active)) {
      const lEl = leftEls.get(active);
      if (lEl) {
        const [x1, y1] = relCenter(lEl, "left");
        S("path", {
          d: bezierPath(x1, y1, pointerPos[0], pointerPos[1]),
          fill: "none", stroke: "#d97706", "stroke-width": 3, "stroke-dasharray": "6,5", "stroke-linecap": "round",
        }, wires);
      }
    }
  }

  function syncClasses() {
    for (const [lid, el] of leftEls) {
      const ok = links.has(lid);
      el.classList.toggle("ok", ok);
      el.classList.toggle("sel", !ok && (selLeft === lid || dragFrom === lid));
      el.classList.toggle("bad", badPair?.left === lid);
      const item = leftItems.find((x) => x.id === lid);
      if (item?.color && ok) {
        el.style.borderColor = item.color;
        el.style.background = item.bg || "#ecfdf5";
        el.querySelector(".x2-pin").style.background = item.color;
        el.querySelector(".x2-pin").style.borderColor = item.color;
      } else {
        el.style.borderColor = "";
        el.style.background = "";
        el.querySelector(".x2-pin").style.background = "";
        el.querySelector(".x2-pin").style.borderColor = "";
      }
      if (item?.afterTex && ok) {
        const lbl = el.querySelector(".x2-lbl");
        if (lbl && !lbl.dataset.done) {
          lbl.dataset.done = "1";
          lbl.replaceChildren(tex(item.afterTex));
        }
      }
    }
    for (const [rid, el] of rightEls) {
      const linkedItems = [...links.entries()].filter(([, r]) => r === rid).map(([l]) => leftItems.find((x) => x.id === l));
      const full = leftItems.filter((x) => x.target === rid).every((x) => links.has(x.id));
      el.classList.toggle("ok", full);
      el.classList.toggle("bad", badPair?.right === rid);
      const cnt = el.querySelector(".sub");
      if (cnt) {
        const need = leftItems.filter((x) => x.target === rid).length;
        cnt.textContent = `${linkedItems.length} / ${need} linked`;
      }
    }
    requestAnimationFrame(drawWires);
  }

  function tryConnect(lid, rid) {
    if (!lid || links.has(lid)) return;
    const item = leftItems.find((x) => x.id === lid);
    if (!item) return;
    if (item.target === rid) {
      links.set(lid, rid);
      selLeft = null;
      badPair = null;
      syncClasses();
      onUpdate(links, { ok: true, item });
    } else {
      badPair = { left: lid, right: rid };
      selLeft = lid;
      syncClasses();
      onUpdate(links, { ok: false, item, msg: wrongHint ? wrongHint(item, rid) : "Not a match — check again!" });
      setTimeout(() => { badPair = null; syncClasses(); }, 450);
    }
  }

  for (const it of leftItems) {
    const lbl = H("span", { class: "x2-lbl" }, [tex(it.tex)]);
    const pin = H("span", { class: "x2-pin" });
    const el = H("button", { class: "x2-node", type: "button" }, [lbl, pin]);
    el.addEventListener("pointerdown", (e) => {
      if (links.has(it.id)) return;
      e.preventDefault();
      selLeft = it.id;
      dragFrom = it.id;
      const wr = wrap.getBoundingClientRect();
      pointerPos = [e.clientX - wr.left, e.clientY - wr.top];
      syncClasses();
    });
    el.addEventListener("click", () => {
      if (links.has(it.id)) return;
      selLeft = selLeft === it.id ? null : it.id;
      syncClasses();
    });
    leftEls.set(it.id, el);
    leftCol.append(el);
  }

  for (const rt of rightItems) {
    const pin = H("span", { class: "x2-pin" });
    const body = H("div", { style: "text-align:center" }, [
      H("div", {}, [tex(rt.tex)]),
      H("span", { class: "sub" }, [`0 / ${leftItems.filter((x) => x.target === rt.id).length} linked`]),
    ]);
    const el = H("button", { class: "x2-node", type: "button" }, [pin, body]);
    el.addEventListener("click", () => {
      if (selLeft) tryConnect(selLeft, rt.id);
    });
    rightEls.set(rt.id, el);
    rightCol.append(el);
  }

  wrap.addEventListener("pointermove", (e) => {
    if (!dragFrom) return;
    const wr = wrap.getBoundingClientRect();
    pointerPos = [e.clientX - wr.left, e.clientY - wr.top];
    drawWires();
  });
  wrap.addEventListener("pointerup", (e) => {
    if (!dragFrom) return;
    const from = dragFrom;
    dragFrom = null;
    pointerPos = null;
    const targetEl = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".x2-right .x2-node");
    if (targetEl) {
      const rid = [...rightEls.entries()].find(([, el]) => el === targetEl)?.[0];
      if (rid) tryConnect(from, rid);
      return;
    }
    drawWires();
  });
  wrap.addEventListener("pointerleave", () => {
    if (dragFrom) { dragFrom = null; pointerPos = null; drawWires(); }
  });

  function reset() {
    links.clear();
    selLeft = null;
    dragFrom = null;
    badPair = null;
    for (const it of leftItems) {
      const lbl = leftEls.get(it.id)?.querySelector(".x2-lbl");
      if (lbl && lbl.dataset.done) {
        delete lbl.dataset.done;
        lbl.replaceChildren(tex(it.tex));
      }
    }
    syncClasses();
    onUpdate(links, { reset: true });
  }

  new ResizeObserver(() => drawWires()).observe(wrap);
  setTimeout(drawWires, 60);
  return { el: wrap, reset, links };
}

/* ── Q10: Line Match Factor Grouping (3b × 2b × b² × 3) ── */
function q10() {
  const { root, stage } = shell("🔗 Line Match", "match", [
    "Drag or click lines to group ", tex("3b \\times 2b \\times b^2 \\times 3"),
    " into ", H("b", {}, ["Numbers (×)"]), " vs ", H("b", {}, ["Powers of b (+)"]), "!",
  ]);
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  const statsSlot = H("div", { class: "x2-stats" });

  const leftItems = [
    { id: "n1", tex: "3", target: "num", color: "#e11d48", bg: "#fff1f2" },
    { id: "b1", tex: "b", afterTex: "b^1", target: "var", color: "#2563eb", bg: "#eff6ff" },
    { id: "n2", tex: "2", target: "num", color: "#e11d48", bg: "#fff1f2" },
    { id: "b2", tex: "b", afterTex: "b^1", target: "var", color: "#2563eb", bg: "#eff6ff" },
    { id: "b3", tex: "b^2", target: "var", color: "#2563eb", bg: "#eff6ff" },
    { id: "n3", tex: "3", target: "num", color: "#e11d48", bg: "#fff1f2" },
  ];
  const rightItems = [
    { id: "num", tex: "\\text{Numbers (}\\times\\text{)}" },
    { id: "var", tex: "\\text{Powers of } b\\text{ (add exp)}" },
  ];

  const matcher = lineMatcher({
    leftItems,
    rightItems,
    wrongHint: (item) => item.target === "num"
      ? `${item.tex} is a plain number — connect it to Numbers (×)!`
      : `${item.tex} is a power of b — connect it to Powers of b!`,
    onUpdate: (links, ev) => {
      const done = links.size;
      const nCount = [...links.entries()].filter(([, r]) => r === "num").length;
      const vCount = [...links.entries()].filter(([, r]) => r === "var").length;
      statsSlot.replaceChildren(
        stat("Number Product", nCount === 3 ? tex("3 \\times 2 \\times 3 = 18") : `${nCount} / 3 numbers linked`, "coral"),
        stat("b Exponent Sum", vCount === 3 ? tex("b^{1+1+2} = b^4") : `${vCount} / 3 powers linked`, "blue"),
      );
      if (done === leftItems.length) {
        bannerSlot.replaceChildren(banner(
          "done",
          "All 6 connected! Now multiply the two groups together:",
          [tex("18"), H("span", {}, ["×"]), tex("b^4"), H("span", {}, ["="]), tex("18b^4")],
          "18b^4",
        ));
      } else if (ev?.ok === false) {
        bannerSlot.replaceChildren(banner("err", ev.msg, null, null, progressDots(done, 6)));
      } else {
        bannerSlot.replaceChildren(banner(
          "wait",
          "Drag from any left card (or click left → click right) to connect!",
          null, null, progressDots(done, 6),
        ));
      }
    },
  });

  const rst = H("button", { class: "x2-btn sm" }, ["↺ Reset Lines"]);
  rst.onclick = () => matcher.reset();
  canvas.append(
    H("div", { class: "x2-between", style: "margin-bottom:4px" }, [
      H("span", { style: "font-size:12px;font-weight:700;color:#475569" }, ["Original: ", tex("3b \\times 2b \\times b^2 \\times 3")]),
      rst,
    ]),
    matcher.el,
  );
  stage.append(canvas, statsSlot, bannerSlot);
  matcher.reset();
  return root;
}

/* ── Q11: Reciprocal Flip Gates (a ÷ b ÷ 1/c) ── */
function q11() {
  const { root, stage } = shell("🔄 Flip Gates", "lab", [
    "Tap both orange ", tex("\\div"), " gates to flip them into ", tex("\\times"),
    " reciprocals, then watch terms drop into the fraction!",
  ]);
  const canvas = H("div", { class: "x2-canvas" });
  const bannerSlot = H("div");
  let f1 = false, f2 = false;

  function render() {
    canvas.replaceChildren();
    const both = f1 && f2;
    const row = H("div", { class: "x2-row", style: "gap:12px;padding:12px 0" });
    row.append(H("div", {
      style: "padding:12px 18px;border-radius:12px;background:#eff6ff;border:2.2px solid #2563eb;font-size:19px;font-weight:800;color:#1d4ed8",
    }, [tex("a")]));

    const g1 = H("button", { class: "x2-gate" + (f1 ? " flipped" : ""), type: "button" }, [
      H("span", { class: "tag" }, [f1 ? "✓ Flipped" : "Tap to flip"]),
      tex(f1 ? "\\times \\dfrac{1}{b}" : "\\div b"),
    ]);
    g1.onclick = () => { f1 = !f1; render(); };

    const g2 = H("button", { class: "x2-gate" + (f2 ? " flipped" : ""), type: "button" }, [
      H("span", { class: "tag" }, [f2 ? "✓ Flipped" : "Tap to flip"]),
      tex(f2 ? "\\times c" : "\\div \\dfrac{1}{c}"),
    ]);
    g2.onclick = () => { f2 = !f2; render(); };

    row.append(g1, g2);

    // Visual arrow -> Fraction assembly
    const arrow = H("div", { style: "text-align:center;font-size:20px;font-weight:800;color:" + (both ? "#059669" : "#94a3b8") }, ["↓"]);
    const fracBox = H("div", {
      style: `margin:4px auto;max-width:260px;padding:12px 18px;border-radius:14px;border:2px solid ${both ? "#059669" : "#e2e8f0"};background:${both ? "#ecfdf5" : "#f8fafc"};display:flex;flex-direction:column;align-items:center;gap:6px`,
    });
    const topStr = `a${f2 ? " \\times c" : ""}`;
    const botStr = f1 ? "b" : "?";
    fracBox.append(
      H("div", { style: "font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;letter-spacing:.04em" }, ["Assembled Fraction"]),
      H("div", { style: "font-size:20px;color:#1d4ed8;font-weight:800" }, [tex(topStr)]),
      H("div", { style: "width:140px;height:3.5px;border-radius:2px;background:#0f172a" }),
      H("div", { style: "font-size:20px;color:#be123c;font-weight:800" }, [tex(botStr)]),
    );
    canvas.append(row, arrow, fracBox);

    if (both) {
      bannerSlot.replaceChildren(banner(
        "done",
        "Both divisions converted left-to-right!",
        [tex("a \\times \\dfrac{1}{b} \\times c = \\dfrac{a \\cdot 1 \\cdot c}{b}")],
        "\\dfrac{ac}{b}",
      ));
    } else {
      bannerSlot.replaceChildren(banner(
        "wait",
        "Remember: ÷ b means × 1/b, and ÷ 1/c means × c!",
        null, null, progressDots((f1 ? 1 : 0) + (f2 ? 1 : 0), 2),
      ));
    }
  }
  stage.append(canvas, bannerSlot);
  render();
  return root;
}

/* ── Q15: TRUE Line Match Like-Term Matcher (2uw² − 7u²w + 6uw²) ── */
function q15() {
  const { root, stage } = shell("🔗 Line Match", "match", [
    "Connect each expression to its ", H("b", {}, ["like-term family"]),
    " (watch ", tex("u"), " and ", tex("w"), " exponents!). Watch them merge at the bottom!",
  ]);
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");

  const leftItems = [
    { id: "t1", tex: "2u \\times w^2", afterTex: "+2uw^2", target: "uw2", color: "#2563eb", bg: "#eff6ff" },
    { id: "t2", tex: "-7u \\times uw", afterTex: "-7u^2w", target: "u2w", color: "#e11d48", bg: "#fff1f2" },
    { id: "t3", tex: "+6uw \\times w", afterTex: "+6uw^2", target: "uw2", color: "#2563eb", bg: "#eff6ff" },
  ];
  const rightItems = [
    { id: "uw2", tex: "uw^2\\text{ family}" },
    { id: "u2w", tex: "u^2w\\text{ family}" },
  ];

  const matcher = lineMatcher({
    leftItems,
    rightItems,
    wrongHint: (item) => item.target === "uw2"
      ? `${item.afterTex} has u¹ and w² — link it to the uw² family!`
      : `${item.afterTex} has u² and w¹ — link it to the u²w family!`,
    onUpdate: (links, ev) => {
      const done = links.size;
      const g1 = [...links.entries()].filter(([, r]) => r === "uw2").length;
      const g2 = [...links.entries()].filter(([, r]) => r === "u2w").length;
      statsSlot.replaceChildren(
        stat("uw² Family", g1 === 2 ? tex("2uw^2 + 6uw^2 = 8uw^2") : g1 === 1 ? "1 term matched — find the other!" : "Not matched yet", "blue"),
        stat("u²w Family", g2 === 1 ? tex("-7u^2w\\text{ (alone)}") : "Not matched yet", "coral"),
      );
      if (done === 3) {
        bannerSlot.replaceChildren(banner(
          "done",
          "Matched! Now combine coefficients inside each family:",
          [tex("(2 + 6)uw^2 - 7u^2w"), H("span", {}, ["="]), tex("8uw^2 - 7u^2w")],
          "8uw^2 - 7u^2w",
        ));
      } else if (ev?.ok === false) {
        bannerSlot.replaceChildren(banner("err", ev.msg, null, null, progressDots(done, 3)));
      } else {
        bannerSlot.replaceChildren(banner(
          "wait",
          "Drag a wire (or click left → right) to link all 3 terms! Each card simplifies on snap.",
          null, null, progressDots(done, 3),
        ));
      }
    },
  });

  const rst = H("button", { class: "x2-btn sm" }, ["↺ Reset Lines"]);
  rst.onclick = () => matcher.reset();
  canvas.append(
    H("div", { class: "x2-between", style: "margin-bottom:4px" }, [
      H("span", { style: "font-size:12px;font-weight:700;color:#475569" }, ["Simplify & link: ", tex("2u\\cdot w^2 - 7u\\cdot uw + 6uw\\cdot w")]),
      rst,
    ]),
    matcher.el,
  );
  stage.append(canvas, statsSlot, bannerSlot);
  matcher.reset();
  return root;
}

/* ── Q18: Rectangle Area Split Explorer (w × (3w − 2)) ── */
function q18() {
  const { root, stage } = shell("✂️ Area Cut", "cut", [
    "Slide width ", tex("w"), " and toggle ", H("b", {}, ["Show 3w² − 2w Cut"]),
    " to see how the rectangle splits into 3 squares minus a strip!",
  ]);
  const svg = scene(SW, 250);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const wSl = slider({ label: "Width w (cm)", min: 2, max: 8, step: 1, value: 4, fmt: (v) => `${v} cm`, play: false });
  let showCut = false;
  const cutBtn = H("button", { class: "x2-btn amb" }, ["✂️ Show (3w − 2) Cut"]);
  cutBtn.onclick = () => { showCut = !showCut; cutBtn.classList.toggle("on", showCut); render(); };
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [wSl.el, cutBtn]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const w = wSl.get(), len = 3 * w - 2, area = w * len;
    const sc = Math.min(480 / (3 * w), 145 / w);
    const ox = (SW - 3 * w * sc) / 2, oy = 52;
    const rw = len * sc, rh = w * sc;
    if (showCut) {
      for (let i = 0; i < 3; i++) {
        S("rect", { x: ox + i * w * sc, y: oy, width: w * sc, height: rh, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.4 }, svg);
        // Inner subtle unit grid so dragging w visibly changes squares count!
        for (let g = 1; g < w; g++) {
          S("line", { x1: ox + i * w * sc + g * sc, y1: oy, x2: ox + i * w * sc + g * sc, y2: oy + rh, stroke: "#93c5fd", "stroke-width": 0.7, opacity: 0.7 }, svg);
          S("line", { x1: ox + i * w * sc, y1: oy + g * sc, x2: ox + (i + 1) * w * sc, y2: oy + g * sc, stroke: "#93c5fd", "stroke-width": 0.7, opacity: 0.7 }, svg);
        }
        const lx = i === 2 ? ox + 2 * w * sc + Math.max(18, (w - 2) * sc * 0.5) : ox + (i + 0.5) * w * sc;
        T(svg, lx, oy + rh / 2 + 6, "w²", { "text-anchor": "middle", "font-size": i === 2 && w <= 4 ? 14 : 17, "font-weight": 800, fill: "#1d4ed8" });
      }
      // Visually peel the −2w coral strip 12px to the right!
      const peel = 12;
      S("rect", { x: ox + rw + peel, y: oy, width: 2 * sc, height: rh, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2.5, "stroke-dasharray": "6,4" }, svg);
      for (let g = 1; g < w; g++) {
        S("line", { x1: ox + rw + peel, y1: oy + g * sc, x2: ox + rw + peel + 2 * sc, y2: oy + g * sc, stroke: "#fda4af", "stroke-width": 0.8 }, svg);
      }
      S("line", { x1: ox + rw + 2, y1: oy + rh / 2, x2: ox + rw + peel - 2, y2: oy + rh / 2, stroke: "#e11d48", "stroke-width": 2, "stroke-dasharray": "2,2" }, svg);
      T(svg, ox + rw + peel + sc, oy - 12, "−2 cm", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#e11d48" });
      T(svg, ox + rw + peel + sc, oy + rh / 2 + 5, "−2w", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#be123c" });
    } else {
      S("rect", { x: ox, y: oy, width: rw, height: rh, rx: 4, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.6 }, svg);
      // Unit grid showing exact cm² squares growing/shrinking as you drag w!
      for (let gx = 1; gx < len; gx++) S("line", { x1: ox + gx * sc, y1: oy, x2: ox + gx * sc, y2: oy + rh, stroke: "#93c5fd", "stroke-width": 0.8, opacity: 0.7 }, svg);
      for (let gy = 1; gy < w; gy++) S("line", { x1: ox, y1: oy + gy * sc, x2: ox + rw, y2: oy + gy * sc, stroke: "#93c5fd", "stroke-width": 0.8, opacity: 0.7 }, svg);
      S("rect", { x: ox + rw / 2 - 78, y: oy + rh / 2 - 16, width: 156, height: 32, rx: 8, fill: "rgba(255,255,255,.9)", stroke: "#93c5fd", "stroke-width": 1.4 }, svg);
      T(svg, ox + rw / 2, oy + rh / 2 + 6, `${w} × ${len} = ${area} cm²`, { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#1d4ed8" });
    }
    T(svg, ox - 14, oy + rh / 2 + 5, `w = ${w}`, { "text-anchor": "end", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    T(svg, ox + rw / 2, oy + rh + 24, `Length = 3w − 2 = ${len} cm`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    statsSlot.replaceChildren(
      stat("3 Squares", tex(`3(${w}^2) = ${3 * w * w}\\text{ cm}^2`), "blue"),
      stat("Removed Strip", tex(`-2(${w}) = -${2 * w}\\text{ cm}^2`), "coral"),
      stat("Actual Area", tex(`${area}\\text{ cm}^2`), "em"),
    );
    bannerSlot.replaceChildren(showCut
      ? banner("done", "Algebraic expansion visible!", [tex(`w(3w - 2) = 3w^2 - 2w = ${area}\\text{ cm}^2`)], "(3w^2 - 2w)\\text{ cm}^2")
      : banner("wait", "Tap \"Show (3w − 2) Cut\" to reveal the 3 squares − strip!", null, null));
  }
  wSl.on(render); render();
  return root;
}

/* ── Q20: Two-Leg Journey Timeline (P -> Q -> R, total 3h) ── */
function q20() {
  const { root, stage } = shell("🚗 Trip Split", "lab", [
    "Adjust speed ", tex("x"), " and leg QR time ", tex("y"),
    ". The total 3-hour bar splits live between ", H("b", {}, ["P → Q"]), " and ", H("b", {}, ["Q → R"]), "!",
  ]);
  const svg = scene(SW, 220);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = slider({ label: "Speed P→Q (x)", min: 20, max: 100, step: 4, value: 56, fmt: (v) => `${v} km/h`, play: false });
  const ySl = slider({ label: "Time Q→R (y)", min: 0.5, max: 2.5, step: 0.25, value: 1.5, fmt: (v) => `${v} h`, play: false });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, ySl.el]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), y = ySl.get(), t1 = 3 - y, d1 = x * t1, d2 = 64 * y;
    const bx = 54, bw = SW - 108, by = 78;
    const w1 = (t1 / 3) * bw, w2 = (y / 3) * bw;
    // Row 1: TIME SPLIT (always sums to 3h)
    T(svg, bx, by - 30, "TIME SPLIT (always 3.0 h)", { "font-size": 11, "font-weight": 800, fill: "#64748b" });
    S("rect", { x: bx, y: by, width: w1, height: 34, rx: 8, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.2 }, svg);
    S("rect", { x: bx + w1, y: by, width: w2, height: 34, rx: 8, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.2 }, svg);
    T(svg, bx + w1 / 2, by - 10, `t₁=${fmt(t1, 1)}h (${x} km/h)`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#1e40af" });
    T(svg, bx + w1 + w2 / 2, by - 10, `t₂=${fmt(y, 1)}h (64 km/h)`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#92400e" });
    for (const [cx, lbl] of [[bx, "P"], [bx + w1, "Q"], [bx + bw, "R"]]) {
      S("circle", { cx, cy: by + 17, r: 11, fill: "#0f172a", stroke: "#fff", "stroke-width": 2.5 }, svg);
      T(svg, cx, by + 22, lbl, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    }
    // Row 2: ACTUAL DISTANCE BAR (grows/shrinks dramatically when speed x or time y changes!)
    const dy = 152, maxDist = 410;
    const dw1 = Math.max(12, (d1 / maxDist) * bw), dw2 = Math.max(12, (d2 / maxDist) * bw);
    T(svg, bx, dy - 12, "DISTANCE BAR (stretches with speed × time!)", { "font-size": 11, "font-weight": 800, fill: "#059669" });
    S("rect", { x: bx, y: dy, width: bw, height: 38, rx: 8, fill: "#f1f5f9", stroke: "#cbd5e1", "stroke-width": 1.4, "stroke-dasharray": "4,3" }, svg);
    S("rect", { x: bx, y: dy, width: dw1, height: 38, rx: 8, fill: "#3b82f6", stroke: "#1d4ed8", "stroke-width": 2 }, svg);
    S("rect", { x: bx + dw1, y: dy, width: dw2, height: 38, rx: 8, fill: "#f59e0b", stroke: "#b45309", "stroke-width": 2 }, svg);
    if (dw1 > 56) T(svg, bx + dw1 / 2, dy + 24, `${fmt(d1, 0)} km`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#fff" });
    if (dw2 > 56) T(svg, bx + dw1 + dw2 / 2, dy + 24, `${fmt(d2, 0)} km`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#fff" });
    // Finish marker cleanly below right edge of distance bar
    T(svg, bx + Math.min(bw, dw1 + dw2), dy + 56, `🏁 ${fmt(d1 + d2, 1)} km`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#047857" });
    T(svg, SW / 2, 26, "Drag x or y — watch the Time bar vs Distance bar transform!", { "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: "#0f172a" });
    statsSlot.replaceChildren(
      stat("Leg P→Q", tex(`x(3 - y) = ${fmt(d1, 1)}\\text{ km}`), "blue"),
      stat("Leg Q→R", tex(`64y = ${fmt(d2, 1)}\\text{ km}`), ""),
      stat("Total P→R", tex(`${fmt(d1 + d2, 1)}\\text{ km}`), "em"),
    );
    bannerSlot.replaceChildren(banner("done", "Distance = Speed × Time for each leg:", [tex(`d = x(3 - y) + 64y = ${fmt(d1 + d2, 1)}\\text{ km}`)], "[x(3-y)+64y]\\text{ km}"));
  }
  xSl.on(render); ySl.on(render); render();
  return root;
}

/* ── Q21: Trapezium Doubler (Clone & Flip 180°) ── */
function q21() {
  const { root, stage } = shell("🔁 Clone & Flip", "cut", [
    "Tap ", H("b", {}, ["Clone & Flip 180°"]), " to turn one trapezium into a full parallelogram with base ",
    tex("x + 3x = 4x"), "!",
  ]);
  const svg = scene(SW, 240);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = slider({ label: "Top base x", min: 2, max: 6, step: 1, value: 3, fmt: (v) => `${v}`, play: false });
  const ySl = slider({ label: "Height y", min: 2, max: 6, step: 1, value: 4, fmt: (v) => `${v}`, play: false });
  let doubled = false;
  const flipBtn = H("button", { class: "x2-btn amb" }, ["🔁 Clone & Flip 180°"]);
  flipBtn.onclick = () => { doubled = !doubled; flipBtn.classList.toggle("on", doubled); flipBtn.textContent = doubled ? "↺ Single Trapezium" : "🔁 Clone & Flip 180°"; render(); };
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, ySl.el, flipBtn]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), y = ySl.get();
    const u = Math.min(34, 460 / (4 * x)), h = Math.min(130, y * 24);
    const ox = doubled ? (SW - 4 * x * u) / 2 : (SW - 3 * x * u) / 2, oy = 54;
    const top = x * u, bot = 3 * x * u, off = x * u;
    S("polygon", { points: `${ox + off},${oy} ${ox + off + top},${oy} ${ox + bot},${oy + h} ${ox},${oy + h}`, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.4 }, svg);
    S("line", { x1: ox + off, y1: oy, x2: ox + off, y2: oy + h, stroke: "#e11d48", "stroke-width": 2, "stroke-dasharray": "5,4" }, svg);
    T(svg, ox + off - 10, oy + h / 2 + 5, `y=${y}`, { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#e11d48" });
    T(svg, ox + off + top / 2, oy - 10, `x`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox + bot / 2, oy + h + 20, `3x`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#1d4ed8" });
    if (doubled) {
      const px = ox + off + top, qx = ox + bot;
      S("polygon", { points: `${px},${oy} ${px + bot},${oy} ${qx + top},${oy + h} ${qx},${oy + h}`, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.4, "stroke-dasharray": "6,4" }, svg);
      T(svg, px + bot / 2, oy - 10, `3x`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#b45309" });
      T(svg, qx + top / 2, oy + h + 20, `x`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#b45309" });
    }
    T(svg, SW / 2, 26, doubled ? "2 copies = Parallelogram of base 4x × height y = 4xy" : "Single trapezium (bases x and 3x)", { "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: "#0f172a" });
    statsSlot.replaceChildren(
      stat("Sum of Bases", tex("x + 3x = 4x"), "blue"),
      stat("Parallelogram", tex(`4xy = ${4 * x * y}`), doubled ? "teal" : ""),
      stat("1 Trapezium", doubled ? tex(`\\frac{4xy}{2} = ${2 * x * y}`) : "Flip to prove!", doubled ? "em" : ""),
    );
    bannerSlot.replaceChildren(doubled
      ? banner("done", "Half of the parallelogram gives the area!", [tex("\\dfrac{(x + 3x)y}{2} = \\dfrac{4xy}{2} = 2xy")], "2xy")
      : banner("wait", "Click \"Clone & Flip 180°\" to derive the formula visually!", null, null));
  }
  xSl.on(render); ySl.on(render); render();
  return root;
}

/* ── Q23: Equilateral Triangle Perimeter & Area Lab ── */
function q23() {
  const { root, stage } = shell("📐 Formula Lab", "lab", [
    "Switch between ", H("b", {}, ["Perimeter"]), " and ", H("b", {}, ["Area"]),
    " and adjust ", tex("a, h"), " to verify both formulae!",
  ]);
  const svg = scene(SW, 240);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const aSl = slider({ label: "Side a (cm)", min: 2, max: 12, step: 1, value: 6, fmt: (v) => `${v} cm`, play: false });
  const hSl = slider({ label: "Height h (cm)", min: 2, max: 10, step: 1, value: 5, fmt: (v) => `${v} cm`, play: false });
  let mode = "p";
  const segs = H("div", { class: "x2-segs" });
  const bP = H("button", { class: "x2-seg on", type: "button" }, ["(a) Perimeter = 3a"]);
  const bA = H("button", { class: "x2-seg", type: "button" }, ["(b) Area = ", tex("\\tfrac{1}{2}ah")]);
  bP.onclick = () => { mode = "p"; bP.classList.add("on"); bA.classList.remove("on"); render(); };
  bA.onclick = () => { mode = "a"; bA.classList.add("on"); bP.classList.remove("on"); render(); };
  segs.append(bP, bA);
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(segs, canvas, H("div", { class: "x2-between" }, [aSl.el, hSl.el]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const a = aSl.get(), h = hSl.get();
    const bw = 120 + a * 18, bh = 80 + h * 11;
    const cx = SW / 2, by = 204, ty = by - bh;
    if (mode === "a") {
      S("rect", { x: cx - bw / 2, y: ty, width: bw, height: bh, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2, "stroke-dasharray": "6,4", opacity: 0.45 }, svg);
    }
    S("polygon", {
      points: `${cx},${ty} ${cx - bw / 2},${by} ${cx + bw / 2},${by}`,
      fill: mode === "a" ? "#dbeafe" : "#f8fafc", stroke: mode === "p" ? "#059669" : "#2563eb", "stroke-width": mode === "p" ? 4.5 : 2.6,
    }, svg);
    if (mode === "a") {
      S("line", { x1: cx, y1: ty, x2: cx, y2: by, stroke: "#e11d48", "stroke-width": 2.4, "stroke-dasharray": "5,4" }, svg);
      T(svg, cx + 10, (ty + by) / 2, `h = ${h} cm`, { "font-size": 13.5, "font-weight": 800, fill: "#e11d48" });
      T(svg, SW / 2, 24, "Shaded triangle = half of the bounding rectangle (a × h)", { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    } else {
      T(svg, SW / 2, 24, "All 3 equal sides lit in emerald: a + a + a = 3a", { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#047857" });
    }
    T(svg, cx - bw / 4 - 16, (ty + by) / 2, `a=${a}`, { "text-anchor": "end", "font-size": 13.5, "font-weight": 800, fill: "#0f172a" });
    T(svg, cx + bw / 4 + 16, (ty + by) / 2, `a=${a}`, { "text-anchor": "start", "font-size": 13.5, "font-weight": 800, fill: "#0f172a" });
    T(svg, cx, by + 22, `Base a = ${a} cm`, { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#0f172a" });
    statsSlot.replaceChildren(
      stat("Perimeter (a)", tex(`3(${a}) = ${3 * a}\\text{ cm}`), mode === "p" ? "em" : ""),
      stat("Area (b)", tex(`\\tfrac{1}{2}(${a})(${h}) = ${0.5 * a * h}\\text{ cm}^2`), mode === "a" ? "blue" : ""),
    );
    bannerSlot.replaceChildren(banner(
      "done",
      mode === "p" ? "Perimeter formula verified!" : "Area formula verified!",
      [mode === "p" ? tex(`P = a + a + a = 3a`) : tex(`A = \\dfrac{1}{2} \\times a \\times h = \\dfrac{1}{2}ah`)],
      mode === "p" ? "P = 3a" : "A = \\dfrac{1}{2}ah",
    ));
  }
  aSl.on(render); hSl.on(render); render();
  return root;
}

/* ── Q29: 15-Bubble MC Exam Score Simulator ── */
function q29() {
  const { root, stage } = shell("🎯 Scoreboard", "match", [
    "Tap the 15 bubbles (", H("b", {}, ["✓ = +3"]), " vs ", H("b", {}, ["✗ = −1"]),
    "). Hit ", H("b", {}, ["Shirley's 9 correct answers"]), " to unlock the full formula!",
  ]);
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  const correct = Array.from({ length: 15 }, (_, i) => i < 7);

  function render() {
    canvas.replaceChildren();
    const x = correct.filter(Boolean).length, w = 15 - x, score = 3 * x - w;
    const grid = H("div", { style: "display:grid;grid-template-columns:repeat(5,1fr);gap:8px;max-width:560px;margin:4px auto" });
    correct.forEach((ok, i) => {
      const b = H("button", { class: "x2-bub " + (ok ? "ok" : "bad"), style: "white-space:nowrap;padding:0 6px", type: "button" }, [
        `Q${i + 1} `, ok ? "✓ +3" : "✗ −1",
      ]);
      b.onclick = () => { correct[i] = !correct[i]; render(); };
      grid.append(b);
    });
    const bS = H("button", { class: "x2-btn amb sm" }, ["Set Shirley (x = 9)"]);
    bS.onclick = () => { for (let i = 0; i < 15; i++) correct[i] = i < 9; render(); };
    const b0 = H("button", { class: "x2-btn sm" }, ["All Wrong"]);
    b0.onclick = () => { correct.fill(false); render(); };
    canvas.append(grid, H("div", { class: "x2-row", style: "margin-top:8px" }, [bS, b0]));
    statsSlot.replaceChildren(
      stat("Correct (x)", `${x} → +${3 * x} marks`, "teal"),
      stat("Wrong (15 − x)", `${w} → −${w} marks`, "coral"),
      stat("Total Score (y)", `${score} marks`, x === 9 ? "em" : "blue"),
    );
    bannerSlot.replaceChildren(x === 9
      ? banner("done", "🎉 Shirley's exact score reached!", [tex("y = 3x - (15 - x) = 4x - 15,\\; 4(9) - 15 = 21")], "21\\text{ marks}")
      : banner("wait", "Keep tapping bubbles to reach x = 9 correct answers!", [tex(`3(${x}) - 1(${w}) = ${score}`)], null));
  }
  stage.append(canvas, statsSlot, bannerSlot);
  render();
  return root;
}

/* ── Q33: Semi-Circle Perimeter Unroller ── */
function q33() {
  const { root, stage } = shell("📏 Unroll Arc", "lab", [
    "Drag ", H("b", {}, ["Unroll progress"]), " to flatten the curved arc next to diameter ",
    tex("2r"), ". See why ", tex("P = (\\pi + 2)r"), "!",
  ]);
  const svg = scene(SW, 230);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const uSl = slider({ label: "Unroll %", min: 0, max: 100, step: 5, value: 0, fmt: (v) => `${v}%`, play: true });
  const rSl = slider({ label: "Radius r", min: 2, max: 7, step: 1, value: 4, fmt: (v) => `${v} cm`, play: false });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [uSl.el, rSl.el]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const u = uSl.get() / 100, r = rSl.get();
    const P = (Math.PI + 2) * r, A = 0.5 * Math.PI * r * r;
    // Scale radius visually when dragging r!
    const rad = 28 + r * 6.5;
    const cx = 190, cy = 128;
    // Remaining curved arc visibly shrinks as it unrolls into the straight coral line!
    const remainAng = Math.PI * (1 - u);
    S("line", { x1: cx - rad, y1: cy, x2: cx + rad, y2: cy, stroke: "#0f172a", "stroke-width": 5, "stroke-linecap": "round" }, svg);
    if (remainAng > 0.04) {
      const ex = cx - rad * Math.cos(remainAng);
      const ey = cy - rad * Math.sin(remainAng);
      S("path", { d: `M ${cx - rad} ${cy} A ${rad} ${rad} 0 0 1 ${ex} ${ey}`, fill: "none", stroke: "#e11d48", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      S("circle", { cx: ex, cy: ey, r: 6, fill: "#e11d48", stroke: "#fff", "stroke-width": 2 }, svg);
    }
    // Ghost outline showing original semicircle
    S("path", { d: `M ${cx - rad} ${cy} A ${rad} ${rad} 0 0 1 ${cx + rad} ${cy}`, fill: "#eff6ff", stroke: "#cbd5e1", "stroke-width": 1.6, "stroke-dasharray": "4,4", opacity: 0.6 }, svg);
    T(svg, cx, cy + 20, `2r = ${2 * r}`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#0f172a" });
    // Right-side growing straight unrolled bar (conserves EXACT length!)
    const yBar = 188, dLen = 2 * rad, fullArc = Math.PI * rad;
    const aLen = fullArc * u;
    const ox = 88;
    S("line", { x1: ox, y1: yBar, x2: ox + dLen, y2: yBar, stroke: "#0f172a", "stroke-width": 9, "stroke-linecap": "round" }, svg);
    if (aLen > 2) {
      S("line", { x1: ox + dLen + 4, y1: yBar, x2: ox + dLen + 4 + aLen, y2: yBar, stroke: "#e11d48", "stroke-width": 9, "stroke-linecap": "round" }, svg);
    }
    T(svg, ox + dLen / 2, yBar + 23, `2r = ${2 * r} cm`, { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#0f172a" });
    if (u > 0.12) T(svg, ox + dLen + 4 + aLen / 2, yBar + 23, `πr ≈ ${fmt(Math.PI * r * u, 1)}`, { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#e11d48" });
    T(svg, SW / 2, 24, `Unrolling arc (${Math.round(u * 100)}%) — curved arc literally becomes straight!`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    statsSlot.replaceChildren(
      stat("Solve for r", tex("r = \\dfrac{P}{\\pi + 2}"), "blue"),
      stat(`P at r=${r}`, `${fmt(P, 2)} cm`, "coral"),
      stat(`Area at r=${r}`, `${fmt(A, 2)} cm²`, "em"),
    );
    bannerSlot.replaceChildren(u >= 0.8
      ? banner("done", "Arc fully unrolled! Substitute r into the semicircle area formula:", [tex("A = \\dfrac{1}{2}\\pi\\left(\\dfrac{P}{\\pi+2}\\right)^2")], "\\dfrac{\\pi P^2}{2(\\pi+2)^2}")
      : banner("wait", "Drag Unroll % past 80% (or hit ▶ Play) to watch the arc flatten!", null, null));
  }
  uSl.on(render); rSl.on(render); render();
  return root;
}

/* ── Q36: Concentric Square Cutter (x² − 16) ── */
function q36() {
  const { root, stage } = shell("✂️ Cutout Area", "cut", [
    "Slide outer side ", tex("x"), " and tap ", H("b", {}, ["Punch Out 4×4"]),
    " to remove the inner ", tex("16\\text{ cm}^2"), " square!",
  ]);
  const svg = scene(SW, 246);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = slider({ label: "Outer side x", min: 5, max: 12, step: 1, value: 8, fmt: (v) => `${v} cm`, play: false });
  let cut = false;
  const cutBtn = H("button", { class: "x2-btn amb" }, ["✂️ Punch Out 4×4 Square"]);
  cutBtn.onclick = () => { cut = !cut; cutBtn.classList.toggle("on", cut); cutBtn.textContent = cut ? "↺ Restore Center" : "✂️ Punch Out 4×4 Square"; render(); };
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, cutBtn]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), s = 13.5, cx = SW / 2, cy = 144, os = x * s, ins = 4 * s;
    S("rect", { x: cx - os / 2, y: cy - os / 2, width: os, height: os, rx: 4, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.6 }, svg);
    // Live unit grid showing exact cm² squares growing around the 4×4 hole!
    for (let g = 1; g < x; g++) {
      S("line", { x1: cx - os / 2 + g * s, y1: cy - os / 2, x2: cx - os / 2 + g * s, y2: cy + os / 2, stroke: "#93c5fd", "stroke-width": 0.7 }, svg);
      S("line", { x1: cx - os / 2, y1: cy - os / 2 + g * s, x2: cx + os / 2, y2: cy - os / 2 + g * s, stroke: "#93c5fd", "stroke-width": 0.7 }, svg);
    }
    S("rect", { x: cx - ins / 2, y: cy - ins / 2, width: ins, height: ins, rx: 2, fill: cut ? "#ffffff" : "#ffe4e6", stroke: "#e11d48", "stroke-width": 2.6, "stroke-dasharray": cut ? "none" : "5,4" }, svg);
    if (!cut) {
      S("line", { x1: cx - ins / 2, y1: cy - ins / 2, x2: cx + ins / 2, y2: cy + ins / 2, stroke: "#fda4af", "stroke-width": 1.2 }, svg);
      S("line", { x1: cx + ins / 2, y1: cy - ins / 2, x2: cx - ins / 2, y2: cy + ins / 2, stroke: "#fda4af", "stroke-width": 1.2 }, svg);
    }
    T(svg, cx, cy - os / 2 - 10, `Outer side x = ${x} cm`, { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#0f172a" });
    T(svg, cx, cy + 6, cut ? "−16" : "4 × 4", { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#be123c" });
    T(svg, SW / 2, 24, `Shaded Area = x² − 16 = ${x * x} − 16 = ${x * x - 16} cm²`, { "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: cut ? "#047857" : "#0f172a" });
    statsSlot.replaceChildren(
      stat("Outer x²", `${x * x} cm²`, "blue"),
      stat("Cutout 4²", `−16 cm²`, "coral"),
      stat("Shaded A", `${x * x - 16} cm²`, x === 8 && cut ? "em" : ""),
    );
    bannerSlot.replaceChildren(cut && x === 8
      ? banner("done", "Exact answer at x = 8!", [tex("A = 8^2 - 16 = 64 - 16 = 48\\text{ cm}^2")], "48\\text{ cm}^2")
      : banner("wait", "Tap \"Punch Out 4×4\" and test x = 8 cm!", [tex("A = x^2 - 16")], null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q40: REAL Unfolded 2D Room Net SVG Painter (Kevin's Budget) ── */
function q40() {
  const { root, stage } = shell("🎨 Room Net", "match", [
    "Tap the ", H("b", {}, ["Ceiling + 4 Walls"]), " to paint them teal, then tap the ",
    H("b", {}, ["Window & Door"]), " to subtract them!",
  ]);
  const svg = scene(SW, 282);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const aSl = slider({ label: "Scale factor a", min: 1, max: 3, step: 0.5, value: 2, fmt: (v) => `a = ${v}`, play: false });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  const faces = { ceil: false, w1: false, w2: false, w3: false, w4: false, win: false, door: false };

  function drawFace(x, y, w, h, id, lbl, expr, isCut = false, lx = null) {
    const on = faces[id];
    const tx = lx ?? (x + w / 2);
    const g = S("g", { style: "cursor:pointer" }, svg);
    S("rect", {
      x, y, width: w, height: h, rx: isCut ? 3 : 6,
      fill: on ? (isCut ? "#fff1f2" : "#ccfbf1") : (isCut ? "#ffe4e6" : "#f8fafc"),
      stroke: on ? (isCut ? "#e11d48" : "#0d9488") : (isCut ? "#fb7185" : "#94a3b8"),
      "stroke-width": on ? 2.8 : 1.8, "stroke-dasharray": on ? "none" : (isCut ? "4,3" : "5,3"),
    }, g);
    T(g, tx, y + h / 2 - (isCut ? 4 : 6), lbl, { "text-anchor": "middle", "font-size": isCut ? 10.5 : 12, "font-weight": 800, fill: on ? (isCut ? "#be123c" : "#0f766e") : "#334155" });
    T(g, tx, y + h / 2 + (isCut ? 10 : 12), on ? `✓ ${expr}` : expr, { "text-anchor": "middle", "font-size": isCut ? 10 : 12, "font-weight": 800, fill: on ? (isCut ? "#e11d48" : "#0d9488") : "#64748b" });
    g.addEventListener("click", (e) => { e.stopPropagation(); faces[id] = !faces[id]; render(); });
  }

  function render() {
    clear(svg);
    const a = aSl.get();
    const vals = { ceil: 12 * a * a, w1: 12 * a, w2: 12 * a, w3: 9 * a, w4: 9 * a, win: -0.5 * a, door: -3.5 * a };
    const area = Object.entries(faces).reduce((s, [k, on]) => s + (on ? vals[k] : 0), 0);
    const cost = area * 50;
    const cnt = Object.values(faces).filter(Boolean).length;
    const allOn = cnt === 7;

    // Cross-shaped unfolded room net — SCALES VISUALLY with slider `a`!
    const sc = 0.72 + (a - 1) * 0.16; // 0.72 at a=1, 0.88 at a=2, 1.04 at a=3
    const cw = 180 * sc, ch = 84 * sc, wh1 = 64 * sc, wh2 = 70 * sc, ww = 122 * sc;
    const cx = (SW - cw) / 2, cy = 134 - ch / 2;
    drawFace(cx, cy - wh1 - 6, cw, wh1, "w1", "Wall 1 (4a×3)", "12a", false, cx + cw * 0.7);
    drawFace(cx, cy, cw, ch, "ceil", "Ceiling (4a×3a)", "12a²");
    drawFace(cx, cy + ch + 6, cw, wh2, "w2", "Wall 2 (4a×3)", "12a", false, cx + cw * 0.28);
    drawFace(cx - ww - 6, cy, ww, ch, "w3", "Wall 3 (3a×3)", "9a");
    drawFace(cx + cw + 6, cy, ww, ch, "w4", "Wall 4 (3a×3)", "9a");
    // Punch-out openings inside walls
    drawFace(cx + 10 * sc, cy - wh1 + 4, 54 * sc, wh1 - 16, "win", "Win", "−a/2", true);
    drawFace(cx + cw - 66 * sc, cy + ch + 14, 56 * sc, wh2 - 16, "door", "Door", "−7a/2", true);
    T(svg, SW / 2, 272, "Click every dashed panel & cutout directly on the room net!", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 700, fill: "#64748b" });

    // Budget bar inside stats
    statsSlot.replaceChildren(
      stat("Painted Area", `${fmt(area, 1)} m²`, "teal"),
      stat("Cost ($50/m²)", `$${fmt(cost, 0)}`, cost <= 6500 ? "em" : "coral"),
      stat("Panels Done", `${cnt} / 7`, allOn ? "em" : "blue"),
    );

    const pct = Math.min(100, (cost / 6500) * 100);
    const barWrap = H("div", { style: "background:#fff;border:1.5px solid #e2e8f0;border-radius:10px;padding:7px 12px" }, [
      H("div", { class: "x2-between", style: "font-size:11.5px;font-weight:700;margin-bottom:4px" }, [
        H("span", {}, [`Budget Meter: $${fmt(cost, 0)} / $6,500`]),
        H("span", { style: `color:${cost <= 6500 ? "#059669" : "#e11d48"}` }, [cost <= 6500 ? "Within budget ✓" : "Over budget!"]),
      ]),
      H("div", { style: "height:12px;border-radius:99px;background:#e2e8f0;overflow:hidden" }, [
        H("div", { style: `height:100%;width:${pct}%;background:${cost <= 6500 ? "#059669" : "#e11d48"};transition:width .2s` }),
      ]),
    ]);

    bannerSlot.replaceChildren(
      barWrap,
      allOn
        ? banner(
          "done",
          a === 2 ? "YES! Kevin can paint within $6,500!" : `Area formula complete! At a = ${a}:`,
          [tex(`12a^2 + 38a = ${fmt(area, 1)}\\text{ m}^2 \\implies \\$${fmt(cost, 0)} ${cost <= 6500 ? "\\le" : ">"} \\$6500`)],
          "12a^2 + 38a",
        )
        : banner("wait", "Tap all 5 room panels & 2 openings on the net!", null, null, progressDots(cnt, 7)),
    );
  }
  stage.append(canvas, aSl.el, statsSlot, bannerSlot);
  aSl.on(render); render();
  return root;
}

export const WIDGETS = { q10, q11, q15, q18, q20, q21, q23, q29, q33, q36, q40 };

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  if (!fn) return null;
  const el = fn();
  if (el && root) root.append(el);
  return el;
}
