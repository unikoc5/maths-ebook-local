/**
 * Shared Bold Studio UI Kit for interactive math widgets (v2).
 * High-contrast modern classroom style:
 *   - Deep navy mission header + gameplay badge
 *   - Crisp pure-white interactive stage (no dull beige boxes)
 *   - Consistent semantic colors: Blue (vars/geometry), Coral (subtract/error/coeff),
 *     Teal (secondary/check), Amber (action target), Emerald (completed/final answer)
 *   - Reusable TRUE SVG drag/click Line Match line-matcher with live rubber-band wire
 *   - Unmistakable Emerald Reveal Banner answering "What happens after I finish?"
 */

import { S, H, tex } from "./kit.js";

export function ensureStudioCss() {
  if (document.getElementById("studio-v2-css")) return;
  const st = document.createElement("style");
  st.id = "studio-v2-css";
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
  background:#fbbf24;color:#0f172a;white-space:nowrap}
.x2-badge.match{background:#34d399;color:#064e3b}
.x2-badge.cut{background:#fb7185;color:#fff}
.x2-badge.lab{background:#38bdf8;color:#0c4a6e}
.x2-badge.vio{background:#c4b5fd;color:#3b0764}
.x2-mission{font-size:13px;line-height:1.35;font-weight:500;color:#f8fafc}
.x2-mission .katex{color:#fef08a;font-size:1.05em}
.x2-stage{background:var(--bg);border:1.5px solid var(--line);border-radius:14px;padding:10px;
  display:flex;flex-direction:column;gap:9px;box-shadow:inset 0 1px 3px rgba(15,23,42,.04)}
.x2-canvas{background:var(--surf);border:1.5px solid var(--line);border-radius:12px;padding:10px;
  box-shadow:0 2px 10px rgba(15,23,42,.05);position:relative;overflow:hidden}
.x2-svg{width:100%;height:auto;display:block;touch-action:none;user-select:none}
.x2-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}
.x2-between{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}
.x2-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
.x2-stat{background:var(--surf);border:1.5px solid var(--line);border-radius:10px;padding:7px 10px;
  display:flex;flex-direction:column;gap:2px;box-shadow:0 1px 3px rgba(15,23,42,.04);transition:transform .15s,border-color .15s}
.x2-stat .k{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.x2-stat .v{font-size:14.2px;font-weight:800;color:var(--ink)}
.x2-stat.blue{border-color:#93c5fd;background:var(--blue-s)}.x2-stat.blue .v{color:#1d4ed8}
.x2-stat.coral{border-color:#fda4af;background:var(--coral-s)}.x2-stat.coral .v{color:#be123c}
.x2-stat.teal{border-color:#5eead4;background:var(--teal-s)}.x2-stat.teal .v{color:#0f766e}
.x2-stat.em{border-color:#6ee7b7;background:var(--em-s)}.x2-stat.em .v{color:#047857}
.x2-stat.vio{border-color:#c4b5fd;background:var(--vio-s)}.x2-stat.vio .v{color:#6d28d9}
.x2-btn{padding:7px 13px;border-radius:10px;border:2px solid var(--ink);background:#fff;color:var(--ink);
  font-weight:800;font-size:12.5px;cursor:pointer;transition:transform .1s,background .12s,box-shadow .12s;
  box-shadow:0 2px 0 rgba(15,23,42,.15)}
.x2-btn:hover{background:#f8fafc;transform:translateY(-1px)}
.x2-btn:active{transform:translateY(1px);box-shadow:none}
.x2-btn.primary{background:var(--blue);border-color:#1d4ed8;color:#fff;box-shadow:0 2px 0 #1e40af}
.x2-btn.amb{background:var(--amb-s);border-color:var(--amb);color:#92400e;box-shadow:0 2px 0 #b45309}
.x2-btn.amb.on{background:var(--amb);color:#fff}
.x2-btn.em{background:var(--em);border-color:#047857;color:#fff;box-shadow:0 2px 0 #065f46}
.x2-btn.coral{background:var(--coral-s);border-color:var(--coral);color:#9f1239}
.x2-btn.on{background:var(--ink);color:#fff}
.x2-btn.sm{padding:5px 10px;font-size:11.8px;border-width:1.6px}
.x2-btn.spot{box-shadow:0 0 0 3px #0f172a,0 4px 12px rgba(15,23,42,.22);transform:translateY(-1px)}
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
.x2-banner .title{font-size:12.5px;font-weight:800;color:var(--ink)}
.x2-banner.done .title{color:#065f46}
.x2-banner.err .title{color:#be123c}
.x2-banner .chain{font-size:13.2px;color:#0f172a;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.x2-banner .ans-pill{flex:0 0 auto;padding:7px 14px;border-radius:10px;background:var(--em);color:#fff;
  font-size:14.5px;font-weight:800;box-shadow:0 2px 6px rgba(5,150,105,.3);white-space:nowrap}
.x2-banner .ans-pill .katex{color:#fff}
.x2-prog{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted)}
.x2-dot{width:10px;height:10px;border-radius:50%;background:#cbd5e1;transition:.2s}
.x2-dot.on{background:var(--em);transform:scale(1.15)}
.x2-match-wrap{position:relative;display:grid;grid-template-columns:1fr 110px 1fr;gap:0;align-items:stretch;padding:6px 4px;min-height:190px}
.x2-col{display:flex;flex-direction:column;justify-content:space-around;gap:9px;z-index:2}
.x2-node{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;
  padding:7px 12px;border-radius:11px;border:2.2px solid #cbd5e1;background:#fff;
  font-size:14px;font-weight:700;cursor:pointer;transition:transform .12s,border-color .15s,background .15s,box-shadow .15s;
  user-select:none;box-shadow:0 2px 5px rgba(15,23,42,.06)}
.x2-node:hover{transform:scale(1.02);border-color:var(--blue)}
.x2-node.sel{border-color:var(--amb);background:var(--amb-s);box-shadow:0 0 0 4px rgba(217,119,6,.22);transform:scale(1.03)}
.x2-node.ok{border-color:var(--em);background:var(--em-s);color:#065f46}
.x2-node.bad{border-color:var(--coral);background:var(--coral-s);animation:x2shake .28s ease}
.x2-node .sub{font-size:10.5px;font-weight:700;color:var(--muted);display:block}
.x2-pin{position:absolute;top:50%;width:15px;height:15px;border-radius:50%;border:2.5px solid #94a3b8;
  background:#fff;transform:translateY(-50%);transition:.15s;z-index:3}
.x2-left .x2-pin{right:-8px}.x2-right .x2-pin{left:-8px}
.x2-node.sel .x2-pin{border-color:var(--amb);background:var(--amb)}
.x2-node.ok .x2-pin{border-color:var(--em);background:var(--em)}
.x2-wires{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible}
.x2-gate{padding:11px 14px;border-radius:12px;border:2.4px solid var(--amb);background:var(--amb-s);
  color:#92400e;font-weight:800;font-size:14.5px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;
  min-width:108px;transition:transform .16s,background .2s,border-color .2s;box-shadow:0 3px 0 #d97706}
.x2-gate.flipped{border-color:var(--em);background:var(--em-s);color:#065f46;box-shadow:0 3px 0 #059669;animation:x2flip .28s ease}
.x2-tile{padding:7px 11px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;color:var(--ink);
  font-weight:800;font-size:14px;cursor:pointer;transition:.12s;min-width:38px;text-align:center}
.x2-tile.ok{border-color:var(--em);background:var(--em-s);color:#065f46}
.x2-tile.bad{border-color:var(--coral);background:var(--coral-s);color:#be123c}
.x2-tile.sel{border-color:var(--amb);background:var(--amb-s);color:#92400e;transform:scale(1.06)}
.x2-tile.dim{opacity:.32}
.x2-tile.drop{opacity:.35;text-decoration:line-through;border-style:dashed}
.x2 .g-slider{background:#fff;border:1.5px solid var(--line);border-radius:10px;padding:6px 10px;margin:0;flex:1 1 220px}
.x2-bar-track{height:16px;border-radius:99px;background:#e2e8f0;overflow:hidden;position:relative}
.x2-bar-fill{height:100%;border-radius:99px;transition:width .18s ease,background .18s ease}
.x2-hit{cursor:pointer}
.x2-hit:hover{filter:drop-shadow(0 0 4px rgba(217,119,6,.55))}
.x2-pulse{animation:x2pulse 1.5s ease-in-out infinite}
@keyframes x2pulse{0%,100%{stroke-opacity:1}50%{stroke-opacity:.35}}
@keyframes x2shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes x2pop{0%{transform:scale(.96);opacity:.6}100%{transform:scale(1);opacity:1}}
@keyframes x2flip{0%{transform:rotateX(90deg);opacity:.4}100%{transform:rotateX(0);opacity:1}}
@media(max-width:600px){
  .x2-match-wrap{grid-template-columns:1fr 56px 1fr}
  .x2-banner{flex-direction:column;align-items:stretch;text-align:center}
  .x2-banner .ans-pill{text-align:center}
}
`;
  document.head.appendChild(st);
}

export function shell(badgeText, badgeCls, missionNodes) {
  ensureStudioCss();
  const root = H("div", { class: "x2" });
  const head = H("div", { class: "x2-head" }, [
    H("span", { class: "x2-badge " + badgeCls }, [badgeText]),
    H("div", { class: "x2-mission" }, missionNodes),
  ]);
  const stage = H("div", { class: "x2-stage" });
  root.append(head, stage);
  return { root, stage };
}

export function banner(state, title, chainNodes, ansTex = null, extra = null) {
  const b = H("div", { class: "x2-banner " + state });
  b.append(H("div", { class: "msg" }, [
    H("div", { class: "title" }, [title]),
    chainNodes ? H("div", { class: "chain" }, chainNodes) : null,
  ]));
  if (ansTex) b.append(H("div", { class: "ans-pill" }, [typeof ansTex === "string" ? tex(ansTex) : ansTex]));
  else if (extra) b.append(extra);
  return b;
}

export function progressDots(done, total) {
  const w = H("div", { class: "x2-prog" });
  for (let i = 0; i < total; i++) w.append(H("span", { class: "x2-dot" + (i < done ? " on" : "") }));
  w.append(H("span", {}, [`${done} / ${total}`]));
  return w;
}

export function stat(label, value, cls = "") {
  return H("div", { class: "x2-stat " + cls }, [
    H("span", { class: "k" }, [label]),
    H("span", { class: "v" }, [value]),
  ]);
}

export function segBar(options, initial, onChange) {
  const bar = H("div", { class: "x2-segs" });
  const btns = [];
  for (const [val, lbl] of options) {
    const b = H("button", { class: "x2-seg" + (val === initial ? " on" : ""), type: "button" }, [lbl]);
    b.onclick = () => {
      btns.forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      onChange(val);
    };
    btns.push(b);
    bar.append(b);
  }
  return bar;
}

/** TRUE interactive Line Match (click-to-connect OR drag with live rubber-band Bézier wire). */
export function lineMatcher({ leftItems, rightItems, onUpdate, wrongHint }) {
  const wrap = H("div", { class: "x2-match-wrap" });
  const wires = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  wires.setAttribute("class", "x2-wires");
  const leftCol = H("div", { class: "x2-col x2-left" });
  const rightCol = H("div", { class: "x2-col x2-right" });
  wrap.append(wires, leftCol, H("div"), rightCol);

  const links = new Map();
  const leftEls = new Map();
  const rightEls = new Map();
  let selLeft = null, dragFrom = null, badPair = null, pointerPos = null;

  const relCenter = (el, side) => {
    const wr = wrap.getBoundingClientRect(), r = el.getBoundingClientRect();
    return [side === "left" ? r.right - wr.left : r.left - wr.left, r.top + r.height / 2 - wr.top];
  };
  const bezier = (x1, y1, x2, y2) => {
    const dx = Math.max(32, Math.abs(x2 - x1) * 0.5);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  };

  function drawWires() {
    const wr = wrap.getBoundingClientRect();
    if (!wr.width) return;
    wires.setAttribute("viewBox", `0 0 ${wr.width} ${wr.height}`);
    wires.replaceChildren();
    for (const [lid, rid] of links) {
      const lEl = leftEls.get(lid), rEl = rightEls.get(rid);
      if (!lEl || !rEl) continue;
      const col = leftItems.find((x) => x.id === lid)?.color || "#059669";
      const [x1, y1] = relCenter(lEl, "left"), [x2, y2] = relCenter(rEl, "right");
      const d = bezier(x1, y1, x2, y2);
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
        S("path", { d: bezier(x1, y1, pointerPos[0], pointerPos[1]), fill: "none", stroke: "#d97706", "stroke-width": 3, "stroke-dasharray": "6,5", "stroke-linecap": "round" }, wires);
      }
    }
  }

  function sync() {
    for (const [lid, el] of leftEls) {
      const ok = links.has(lid);
      const it = leftItems.find((x) => x.id === lid);
      el.classList.toggle("ok", ok);
      el.classList.toggle("sel", !ok && (selLeft === lid || dragFrom === lid));
      el.classList.toggle("bad", badPair?.left === lid);
      const pin = el.querySelector(".x2-pin");
      if (it?.color && ok) {
        el.style.borderColor = it.color; el.style.background = it.bg || "#ecfdf5";
        pin.style.background = it.color; pin.style.borderColor = it.color;
      } else {
        el.style.borderColor = ""; el.style.background = "";
        pin.style.background = ""; pin.style.borderColor = "";
      }
      if (it?.afterTex && ok) {
        const lbl = el.querySelector(".x2-lbl");
        if (lbl && !lbl.dataset.done) { lbl.dataset.done = "1"; lbl.replaceChildren(tex(it.afterTex)); }
      }
    }
    for (const [rid, el] of rightEls) {
      const need = leftItems.filter((x) => x.target === rid).length;
      const got = [...links.values()].filter((v) => v === rid).length;
      el.classList.toggle("ok", got === need && need > 0);
      el.classList.toggle("bad", badPair?.right === rid);
      const sub = el.querySelector(".sub");
      if (sub) sub.textContent = `${got} / ${need} linked`;
    }
    requestAnimationFrame(drawWires);
  }

  function tryConnect(lid, rid) {
    if (!lid || links.has(lid)) return;
    const it = leftItems.find((x) => x.id === lid);
    if (!it) return;
    if (it.target === rid) {
      links.set(lid, rid); selLeft = null; badPair = null; sync();
      onUpdate(links, { ok: true, item: it });
    } else {
      badPair = { left: lid, right: rid }; selLeft = lid; sync();
      onUpdate(links, { ok: false, item: it, msg: wrongHint ? wrongHint(it, rid) : "Not a match — check again!" });
      setTimeout(() => { badPair = null; sync(); }, 420);
    }
  }

  for (const it of leftItems) {
    const lbl = H("span", { class: "x2-lbl" }, [it.plain ? it.plain : tex(it.tex)]);
    const el = H("button", { class: "x2-node", type: "button" }, [lbl, H("span", { class: "x2-pin" })]);
    el.addEventListener("pointerdown", (e) => {
      if (links.has(it.id)) return;
      e.preventDefault(); selLeft = it.id; dragFrom = it.id;
      const wr = wrap.getBoundingClientRect();
      pointerPos = [e.clientX - wr.left, e.clientY - wr.top]; sync();
    });
    el.addEventListener("click", () => { if (!links.has(it.id)) { selLeft = selLeft === it.id ? null : it.id; sync(); } });
    leftEls.set(it.id, el); leftCol.append(el);
  }
  for (const rt of rightItems) {
    const need = leftItems.filter((x) => x.target === rt.id).length;
    const el = H("button", { class: "x2-node", type: "button" }, [
      H("span", { class: "x2-pin" }),
      H("div", { style: "text-align:center" }, [
        H("div", {}, [rt.plain ? rt.plain : tex(rt.tex)]),
        H("span", { class: "sub" }, [`0 / ${need} linked`]),
      ]),
    ]);
    el.addEventListener("click", () => { if (selLeft) tryConnect(selLeft, rt.id); });
    rightEls.set(rt.id, el); rightCol.append(el);
  }
  wrap.addEventListener("pointermove", (e) => {
    if (!dragFrom) return;
    const wr = wrap.getBoundingClientRect();
    pointerPos = [e.clientX - wr.left, e.clientY - wr.top]; drawWires();
  });
  wrap.addEventListener("pointerup", (e) => {
    if (!dragFrom) return;
    const from = dragFrom; dragFrom = null; pointerPos = null;
    const targetEl = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".x2-right .x2-node");
    if (targetEl) {
      const rid = [...rightEls.entries()].find(([, el]) => el === targetEl)?.[0];
      if (rid) tryConnect(from, rid);
      return;
    }
    drawWires();
  });
  wrap.addEventListener("pointerleave", () => { if (dragFrom) { dragFrom = null; pointerPos = null; drawWires(); } });

  function reset() {
    links.clear(); selLeft = null; dragFrom = null; badPair = null;
    for (const it of leftItems) {
      const lbl = leftEls.get(it.id)?.querySelector(".x2-lbl");
      if (lbl && lbl.dataset.done) { delete lbl.dataset.done; lbl.replaceChildren(it.plain ? it.plain : tex(it.tex)); }
    }
    sync(); onUpdate(links, { reset: true });
  }
  new ResizeObserver(() => drawWires()).observe(wrap);
  setTimeout(drawWires, 60);
  return { el: wrap, reset, links };
}
