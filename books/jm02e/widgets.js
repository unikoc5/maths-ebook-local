/**
 * Interactive tools for S1 JM02 (E) Harder Equations — v3 Visual Studio Edition.
 * Zero generic CSS progress bars — every widget has a bespoke SVG diagram:
 * triple-split bar, place-value jump line, tilting balance scale, quarter-split age timeline,
 * aligned tape-block cutter, dimensioned 4-piece dissection, clickable interior cuts,
 * click-the-edge triangle puzzle, split-wallet comparator, and dual-cyclist round-trip race.
 * Diamonds (10): q3, q5, q7, q8, q11, q13, q14, q17, q19, q20.
 */

import { S, T, H, tex, scene, clear, slider, fmt } from "../../engine/widgets/kit.js";
import { shell, banner, progressDots, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const mkSlider = (label, min, max, value, step = 1, unit = "") =>
  slider({ label, min, max, step, value, fmt: (v) => `${v}${unit}`, play: false });

function addArrowDef(svg, id, color) {
  let defs = svg.querySelector("defs");
  if (!defs) defs = S("defs", {}, svg);
  const m = S("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" }, defs);
  S("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: color }, m);
}

/* ── Q3: SVG Triple-Split Bar & 24-Bridge Diagram (x/3 + (x−24)/3 = 26 → x = 51) ── */
function q3() {
  const { root, stage } = shell("✂️ Thirds Splitter", "lab", [
    "Both multiples of 3 are cut into ", H("b", {}, ["3 equal thirds"]),
    "! Slide ", tex("x"), " until the two highlighted thirds sum to ", tex("26"), "!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Larger x", 30, 66, 42, 3, "");
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), sm = x - 24, t1 = sm / 3, t2 = x / 3, sum = t1 + t2, ok = sum === 26;
    const ox = 114, maxW = 460, sc = maxW / 66;

    T(svg, SW / 2, 24, ok
      ? "EXACT MATCH!  9 + 17 = 26  ⇒  Larger multiple x = 51 ✓"
      : `Smaller/3 (${t1})  +  Larger/3 (${t2})  =  ${sum}   (target: 26)`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Smaller bar (x - 24) split into 3 thirds + dashed +24 bridge!
    T(svg, ox - 12, 70, "x − 24", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#b45309" });
    const sw1 = (sm * sc) / 3;
    for (let i = 0; i < 3; i++) {
      S("rect", { x: ox + i * sw1, y: 46, width: sw1 - 2, height: 38, rx: 6, fill: i === 0 ? (ok ? "#10b981" : "#f59e0b") : "#fef3c7", stroke: i === 0 ? (ok ? "#047857" : "#b45309") : "#fcd34d", "stroke-width": 1.8 }, svg);
      T(svg, ox + i * sw1 + sw1 / 2 - 1, 70, String(t1), { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: i === 0 ? "#fff" : "#92400e" });
    }
    const bw = 24 * sc;
    S("rect", { x: ox + sm * sc + 1, y: 46, width: bw - 2, height: 38, rx: 6, fill: "#fff1f2", stroke: "#e11d48", "stroke-width": 1.8, "stroke-dasharray": "4,3" }, svg);
    T(svg, ox + sm * sc + bw / 2, 70, "+24", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#be123c" });

    // Larger bar (x) split into 3 thirds
    T(svg, ox - 12, 124, "x", { "text-anchor": "end", "font-size": 14, "font-weight": 800, fill: "#1d4ed8" });
    const sw2 = (x * sc) / 3;
    for (let i = 0; i < 3; i++) {
      S("rect", { x: ox + i * sw2, y: 100, width: sw2 - 2, height: 38, rx: 6, fill: i === 0 ? (ok ? "#059669" : "#2563eb") : "#dbeafe", stroke: i === 0 ? "#047857" : "#93c5fd", "stroke-width": 1.8 }, svg);
      T(svg, ox + i * sw2 + sw2 / 2 - 1, 124, String(t2), { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: i === 0 ? "#fff" : "#1d4ed8" });
    }

    // Stacked comparison bar: (x-24)/3 + x/3 vs Target 26
    const tx0 = ox, tw = 460, scT = tw / 36;
    T(svg, tx0 - 12, 184, "Sum", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#334155" });
    S("rect", { x: tx0, y: 162, width: tw, height: 34, rx: 8, fill: "#f1f5f9", stroke: "#cbd5e1", "stroke-width": 1.4 }, svg);
    S("rect", { x: tx0, y: 162, width: t1 * scT, height: 34, rx: 6, fill: ok ? "#10b981" : "#f59e0b" }, svg);
    S("rect", { x: tx0 + t1 * scT + 2, y: 162, width: t2 * scT, height: 34, rx: 6, fill: ok ? "#059669" : "#2563eb" }, svg);
    T(svg, tx0 + (t1 * scT) / 2, 184, String(t1), { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#fff" });
    T(svg, tx0 + t1 * scT + 2 + (t2 * scT) / 2, 184, String(t2), { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#fff" });

    // Target 26 vertical marker
    const tgtX = tx0 + 26 * scT;
    S("line", { x1: tgtX, y1: 152, x2: tgtX, y2: 204, stroke: ok ? "#059669" : "#e11d48", "stroke-width": 3, "stroke-dasharray": "4,3" }, svg);
    T(svg, tgtX, 218, "Target: 26", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: ok ? "#047857" : "#be123c" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Exact match! 27 ÷ 3 + 51 ÷ 3 = 9 + 17 = 26!", [
          tex("\\dfrac{x}{3} + \\dfrac{x-24}{3} = 26 \\implies 2x - 24 = 78 \\implies x = 51"),
        ], "x = 51")
      : banner("wait", "Slide x until the combined amber + blue thirds hit the red 26 line!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q5: SVG Place-Value Card Flipper + Number-Line Jump (rev − orig = +18 → 46) ── */
function q5() {
  const { root, stage } = shell("🃏 Digit Flip", "vio", [
    "Slide tens digit ", tex("x"), " and tap ", H("b", {}, ["Reverse Digits!"]),
    " to watch the jump arrow from ", tex("10x+u"), " to ", tex("10u+x"), " hit ", tex("+18"), "!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Tens digit x", 1, 9, 2, 1, "");
  let rev = false;
  const fBtn = H("button", { class: "x2-btn amb", type: "button" }, ["⇄ Reverse Digits!"]);
  fBtn.onclick = () => { rev = !rev; fBtn.classList.toggle("on", rev); render(); };
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, fBtn]), bannerSlot);

  function render() {
    clear(svg);
    addArrowDef(svg, "q5e-arr", rev ? "#059669" : "#2563eb");
    const x = xSl.get(), u = 10 - x, orig = 10 * x + u, rNum = 10 * u + x, diff = rNum - orig, ok = diff === 18;

    // Big place-value cards on top
    const drawPair = (cx, d1, d2, title, active, col) => {
      T(svg, cx, 26, title, { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: active ? col : "#64748b" });
      S("rect", { x: cx - 64, y: 36, width: 58, height: 68, rx: 12, fill: active ? (ok ? "#d1fae5" : "#dbeafe") : "#f8fafc", stroke: active ? col : "#cbd5e1", "stroke-width": 2.6 }, svg);
      T(svg, cx - 35, 76, String(d1), { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: active ? col : "#475569" });
      T(svg, cx - 35, 96, `×10=${d1 * 10}`, { "text-anchor": "middle", "font-size": 9.5, "font-weight": 800, fill: "#64748b" });

      S("rect", { x: cx + 6, y: 36, width: 58, height: 68, rx: 12, fill: active ? (ok ? "#d1fae5" : "#dbeafe") : "#f8fafc", stroke: active ? col : "#cbd5e1", "stroke-width": 2.6 }, svg);
      T(svg, cx + 35, 76, String(d2), { "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: active ? col : "#475569" });
      T(svg, cx + 35, 96, `×1=${d2}`, { "text-anchor": "middle", "font-size": 9.5, "font-weight": 800, fill: "#64748b" });
    };
    drawPair(182, x, u, "ORIGINAL (10x + u)", !rev, ok ? "#059669" : "#2563eb");
    T(svg, SW / 2, 78, "⇄", { "text-anchor": "middle", "font-size": 28, "font-weight": 800, fill: "#d97706" });
    drawPair(478, u, x, "REVERSED (10u + x)", rev, ok ? "#059669" : "#d97706");

    // Mini number line (0..100) showing jump arrow from orig -> rev!
    const lx0 = 56, lx1 = SW - 56, ny = 178;
    const X = (v) => lx0 + (v / 100) * (lx1 - lx0);
    S("line", { x1: lx0, y1: ny, x2: lx1, y2: ny, stroke: "#475569", "stroke-width": 2.6 }, svg);
    for (let t = 0; t <= 100; t += 20) {
      S("line", { x1: X(t), y1: ny - 6, x2: X(t), y2: ny + 6, stroke: "#64748b", "stroke-width": 1.6 }, svg);
      T(svg, X(t), ny + 22, String(t), { "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#64748b" });
    }
    const ox = X(orig), rx = X(rNum);
    if (orig !== rNum) {
      const mx = (ox + rx) / 2;
      S("path", { d: `M ${ox} ${ny - 8} Q ${mx} ${ny - 48} ${rx} ${ny - 8}`, fill: "none", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 3, "marker-end": "url(#q5e-arr)" }, svg);
      S("rect", { x: mx - 38, y: ny - 54, width: 76, height: 22, rx: 11, fill: ok ? "#d1fae5" : "#dbeafe", stroke: ok ? "#059669" : "#2563eb", "stroke-width": 1.6 }, svg);
      T(svg, mx, ny - 39, `${diff >= 0 ? "+" : ""}${diff}`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: ok ? "#065f46" : "#1d4ed8" });
    }
    S("circle", { cx: ox, cy: ny, r: 8, fill: "#2563eb", stroke: "#fff", "stroke-width": 2 }, svg);
    T(svg, ox, ny + 36, `Original ${orig}`, { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#1d4ed8" });
    S("circle", { cx: rx, cy: ny, r: 8, fill: ok ? "#059669" : "#d97706", stroke: "#fff", "stroke-width": 2 }, svg);
    T(svg, rx, ny - 14, `Reversed ${rNum}`, { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "64 − 46 = +18! The original two-digit number is 46:", [
          tex("[10x+(10-x)]+18 = 10(10-x)+x \\implies 18x = 72 \\implies x = 4"),
        ], "46")
      : banner("wait", `Current jump = ${diff >= 0 ? "+" : ""}${diff} — notice digit sum always stays 10! Slide to hit +18.`, null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q7: SVG Tilting Balance Scale with Stacked Money Blocks (B+C = 1.5A → x=3600, Total $10,000) ── */
function q7() {
  const { root, stage } = shell("⚖️ Share Scale", "match", [
    "Slide Benson's share ", tex("x"), " until the stacked money blocks ",
    H("b", {}, ["Benson + Carman"]), " balance ", tex("1.5 \\times \\text{Alice}"), "!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Benson $x", 1800, 4800, 2700, 300, "");
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), A = x + 400, Cm = x / 3 + 1200, lhs = x + Cm, rhs = 1.5 * A, diff = lhs - rhs, ok = Math.abs(diff) < 1;
    const tilt = Math.max(-14, Math.min(14, diff / 45));
    const cx = SW / 2, cy = 148;

    T(svg, cx, 26, ok ? "BALANCED AT $6000 = $6000!  Total = $4000 + $3600 + $2400 = $10,000!" : `Gap: (B + C) − 1.5A = ${diff > 0 ? "+" : ""}$${fmt(diff, 0)}`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#047857" : "#be123c",
    });

    S("rect", { x: cx - 72, y: cy + 56, width: 144, height: 10, rx: 5, fill: "#cbd5e1" }, svg);
    S("polygon", { points: `${cx - 24},${cy + 56} ${cx + 24},${cy + 56} ${cx},${cy}`, fill: ok ? "#10b981" : "#64748b" }, svg);

    const g = S("g", { transform: `rotate(${tilt}, ${cx}, ${cy})`, style: "transition:transform .2s ease" }, svg);
    S("line", { x1: 86, y1: cy, x2: SW - 86, y2: cy, stroke: "#0f172a", "stroke-width": 7, "stroke-linecap": "round" }, g);

    // Left pan: Benson (bottom) + Carman (top)
    const bH = Math.max(24, (x / 5200) * 52), cH = Math.max(22, (Cm / 5200) * 52);
    S("rect", { x: 86, y: cy - 12 - bH, width: 170, height: bH, rx: 8, fill: "#2563eb", stroke: "#1e3a8a", "stroke-width": 2 }, g);
    T(g, 171, cy - 12 - bH / 2 + 5, `Benson: $${x}`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#fff" });
    S("rect", { x: 96, y: cy - 14 - bH - cH, width: 150, height: cH, rx: 8, fill: "#0d9488", stroke: "#115e59", "stroke-width": 2 }, g);
    T(g, 171, cy - 14 - bH - cH / 2 + 5, `Carman: $${fmt(Cm, 0)}`, { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#fff" });
    T(g, 171, cy + 20, `B + C = $${fmt(lhs, 0)}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: ok ? "#047857" : "#1d4ed8" });

    // Right pan: 1.5 × Alice
    const rH = Math.max(36, (rhs / 8600) * 98);
    S("rect", { x: SW - 256, y: cy - 12 - rH, width: 170, height: rH, rx: 8, fill: ok ? "#10b981" : "#f59e0b", stroke: ok ? "#047857" : "#b45309", "stroke-width": 2 }, g);
    T(g, SW - 171, cy - 12 - rH / 2 + 5, `1.5 × $${A}`, { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#fff" });
    T(g, SW - 171, cy + 20, `1.5A = $${fmt(rhs, 0)}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });

    statsSlot.replaceChildren(
      stat("Alice (x+400)", `$${A}`, ok ? "em" : ""),
      stat("Benson (x)", `$${x}`, ok ? "em" : "blue"),
      stat("Carman", `$${fmt(Cm, 0)}`, ok ? "em" : "teal"),
    );
    bannerSlot.replaceChildren(ok
      ? banner("done", "Balance solved! Total shared = $4000 + $3600 + $2400 = $10,000!", [
          tex("x + \\left(\\tfrac{1}{3}x + 1200\\right) = 1.5(x+400) \\implies x = 3600"),
        ], "\\$10\\,000")
      : banner("wait", "Slide Benson's share $x until the balance beam levels green!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q8: SVG Quarter-Splitter Age Timeline (2018 → 2025, 2023 hits 1/4!) ── */
function q8() {
  const { root, stage } = shell("📅 Quarter Timeline", "vio", [
    "Play or scrub ", H("b", {}, ["2018 → 2025"]),
    " to watch Mary's bar lock onto ", H("b", {}, ["exactly 1 of Father's 4 quarters"]), "!",
  ]);
  const svg = scene(SW, 200); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const ySl = slider({ label: "Year", min: 2018, max: 2025, step: 1, value: 2019, fmt: (v) => `${v}`, play: true });
  const bannerSlot = H("div");
  stage.append(canvas, ySl.el, bannerSlot);

  function render() {
    clear(svg);
    const yr = ySl.get(), m = 6 + (yr - 2019), f = 36 + (yr - 2019), ok = yr === 2023;
    const ox = 112, maxAge = 46, sc = 470 / maxAge;

    T(svg, SW / 2, 24, ok ? `YEAR 2023:  Mary (10) = 1 quarter of Father (40) ✓` : `Year ${yr}:  Mary = ${m}, Father = ${f}   (ratio = ${fmt(m / f, 3)})`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Father bar split into 4 equal quarters!
    T(svg, ox - 12, 76, "Father", { "text-anchor": "end", "font-size": 13.5, "font-weight": 800, fill: "#b45309" });
    const qW = (f / 4) * sc;
    for (let i = 0; i < 4; i++) {
      S("rect", { x: ox + i * qW, y: 50, width: qW - 2, height: 42, rx: 7, fill: ok && i === 0 ? "#10b981" : "#f59e0b", stroke: "#b45309", "stroke-width": 1.6 }, svg);
      T(svg, ox + i * qW + qW / 2 - 1, 76, fmt(f / 4, 2).replace(/\.00$/, ""), { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#fff" });
    }
    T(svg, ox + f * sc + 8, 76, `${f}`, { "font-size": 14, "font-weight": 800, fill: "#b45309" });

    // Vertical quarter guide line!
    S("line", { x1: ox + qW, y1: 42, x2: ox + qW, y2: 162, stroke: ok ? "#059669" : "#94a3b8", "stroke-width": 2.4, "stroke-dasharray": "4,3" }, svg);
    T(svg, ox + qW, 180, `1 quarter = ${fmt(f / 4, 2).replace(/\.00$/, "")}`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: ok ? "#047857" : "#64748b" });

    // Mary bar
    T(svg, ox - 12, 134, "Mary", { "text-anchor": "end", "font-size": 13.5, "font-weight": 800, fill: ok ? "#047857" : "#1d4ed8" });
    S("rect", { x: ox, y: 108, width: m * sc, height: 42, rx: 8, fill: ok ? "#059669" : "#2563eb", stroke: ok ? "#047857" : "#1d4ed8", "stroke-width": 2 }, svg);
    T(svg, ox + (m * sc) / 2, 134, String(m), { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#fff" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "In 2023: Mary (10) hits exactly one quarter of Father (40)!", [
          tex("6 + k = \\dfrac{1}{4}(36 + k) \\implies k = 4 \\implies 2019 + 4 = 2023"),
        ], "2023")
      : banner("wait", "Advance the year until Mary's blue bar aligns right onto Father's quarter dotted line!", null, null));
  }
  ySl.on(render); render();
  return root;
}

/* ── Q11: SVG Aligned Tape-Block Cutting Model (6m−320 = 4m+184 → m = 252, Total $2636) ── */
function q11() {
  const { root, stage } = shell("🎁 Tape-Block Cut", "match", [
    "Compare Macy (", tex("6m - 320"), ") & Leo (", tex("4m + 184"),
    "). Toggle ", H("b", {}, ["Highlight 2m Match"]), " to see ", tex("2m = 320 + 184 = 504"), "!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const mSl = mkSlider("Daisy $m", 180, 320, 216, 6, "");
  let hi = false;
  const hBtn = H("button", { class: "x2-btn amb sm", type: "button" }, ["🔍 Highlight 2m = 504"]);
  hBtn.onclick = () => { hi = !hi; hBtn.classList.toggle("on", hi); render(); };
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [mSl.el, hBtn]), bannerSlot);

  function render() {
    clear(svg);
    const m = mSl.get(), macy = 6 * m - 320, leo = 4 * m + 184, tot = macy + leo + m, ok = m === 252;
    const ox = 112, bw = 68;

    T(svg, SW / 2, 24, ok
      ? `MATCH!  Macy = Leo = $1192   |   Total = $2636 > $2500 ✓`
      : `Macy = $${macy}   vs   Leo = $${leo}   (gap: $${macy - leo})   |   Total = $${tot}`, {
      "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Macy row: 6 blue m-blocks with dashed red −320 cut at right
    T(svg, ox - 12, 72, "Macy (6m−320)", { "text-anchor": "end", "font-size": 11.5, "font-weight": 800, fill: "#1d4ed8" });
    for (let i = 0; i < 6; i++) {
      const cut = i >= 4 && hi;
      S("rect", { x: ox + i * bw, y: 46, width: bw - 3, height: 40, rx: 7, fill: ok ? "#10b981" : cut ? "#d97706" : "#2563eb", stroke: cut ? "#92400e" : "#1e3a8a", "stroke-width": 1.6 }, svg);
      if (i < 5) {
        T(svg, ox + i * bw + bw / 2 - 1, 71, `m`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#fff" });
      } else {
        T(svg, ox + i * bw + 11, 71, `m`, { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#fff" });
      }
    }
    // Red −320 bite overlaid on right edge of Macy's 6th block
    S("rect", { x: ox + 6 * bw - 45, y: 46, width: 42, height: 40, rx: 6, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2, "stroke-dasharray": "4,2" }, svg);
    T(svg, ox + 6 * bw - 24, 70, "−320", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#be123c" });

    // Leo row: 4 blue m-blocks + green +184 extension
    T(svg, ox - 12, 130, "Leo (4m+184)", { "text-anchor": "end", "font-size": 11.5, "font-weight": 800, fill: "#0f766e" });
    for (let i = 0; i < 4; i++) {
      S("rect", { x: ox + i * bw, y: 104, width: bw - 3, height: 40, rx: 7, fill: ok ? "#059669" : "#2563eb", stroke: "#1e3a8a", "stroke-width": 1.6 }, svg);
      T(svg, ox + i * bw + bw / 2 - 1, 129, `m`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#fff" });
    }
    S("rect", { x: ox + 4 * bw, y: 104, width: 88, height: 40, rx: 7, fill: "#d1fae5", stroke: "#059669", "stroke-width": 2.2 }, svg);
    T(svg, ox + 4 * bw + 44, 129, "+184", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#065f46" });

    // Highlight bracket explaining 2m = 184 + 320 = 504!
    if (hi) {
      const bx0 = ox + 4 * bw, bx1 = ox + 6 * bw - 3;
      S("path", { d: `M ${bx0} 152 L ${bx0} 162 L ${bx1} 162 L ${bx1} 152`, fill: "none", stroke: "#d97706", "stroke-width": 2.4 }, svg);
      T(svg, (bx0 + bx1) / 2, 178, "2m = 184 + 320 = 504 ⇒ m = 252!", { "text-anchor": "middle", "font-size": 12.2, "font-weight": 800, fill: "#92400e" });
    }

    // Bottom $2500 budget check bar inside SVG
    const bx0 = 112, tw = 460;
    T(svg, bx0 - 12, 206, "Total vs", { "text-anchor": "end", "font-size": 11, "font-weight": 800, fill: "#475569" });
    S("rect", { x: bx0, y: 192, width: tw, height: 22, rx: 8, fill: "#f1f5f9", stroke: "#cbd5e1", "stroke-width": 1.3 }, svg);
    S("rect", { x: bx0, y: 192, width: Math.min(tw, (tot / 3500) * tw), height: 22, rx: 8, fill: tot > 2500 ? "#059669" : "#2563eb" }, svg);
    const mark = bx0 + (2500 / 3500) * tw;
    S("line", { x1: mark, y1: 186, x2: mark, y2: 220, stroke: "#e11d48", "stroke-width": 2.6, "stroke-dasharray": "3,2" }, svg);
    T(svg, mark + 6, 207, "$2500", { "font-size": 10.5, "font-weight": 800, fill: tot > 2500 ? "#fff" : "#be123c" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Macy = Leo = $1192! Total = $2636 > $2500 → Yes!", [
          tex("6m - 320 = 4m + 184 \\implies m = \\$252 \\implies \\text{Total} = \\$2636"),
        ], "\\$2636 > \\$2500")
      : banner("wait", "Slide Daisy's share $m until Macy = Leo (try clicking Highlight 2m = 504!).", null, null));
  }
  mSl.on(render); render();
  return root;
}

/* ── Q13: Dimensioned 4-Piece Rectangle Dissection (B, C, D, E → x = 16, y = 4) ── */
function q13() {
  const { root, stage } = shell("✂️ 4-Piece Cut", "cut", [
    "Adjust ", tex("x"), " until ", tex("\\text{Area}(A) = 5\\cdot\\text{Area}(C)+3"),
    ", then tune ", tex("y"), " so all 4 pieces sum to ", tex("8x"), "!",
  ]);
  const svg = scene(SW, 266); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Length x", 10, 20, 14, 1, " cm");
  const ySl = mkSlider("Base y of E", 2, 8, 4, 1, " cm");
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [xSl.el, ySl.el]), bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), y = ySl.get();
    const areaA = 8 * x, areaC = 2.5 * (x - 6), rhs = 5 * areaC + 3;
    const areaB = 0.5 * (6 + (x - y)) * 8, areaE = 1.5 * y;
    const okX = x === 16, okAll = okX && y === 4;
    const sc = 18.5, ox = (SW - x * sc) / 2, oy = 48, rw = x * sc, rh = 8 * sc;

    T(svg, SW / 2, 22, okX ? `x = 16 cm ✓  (Area A = 128 = 5 × 25 + 3)` : `Area A = ${areaA}   vs   5·C + 3 = ${fmt(rhs, 1)}`, {
      "text-anchor": "middle", "font-size": 14.5, "font-weight": 800, fill: okX ? "#047857" : "#0f172a",
    });

    // 4 colored polygons
    S("polygon", { points: `${ox},${oy} ${ox + 6 * sc},${oy} ${ox + (x - y) * sc},${oy + rh} ${ox},${oy + rh}`, fill: "#e2e8f0", stroke: "#0f172a", "stroke-width": 2 }, svg);
    S("polygon", { points: `${ox + 6 * sc},${oy} ${ox + rw},${oy + 5 * sc} ${ox + (x - y) * sc},${oy + rh}`, fill: okX ? "#d1fae5" : "#fef3c7", stroke: okX ? "#059669" : "#d97706", "stroke-width": 2.4 }, svg);
    S("polygon", { points: `${ox + 6 * sc},${oy} ${ox + rw},${oy} ${ox + rw},${oy + 5 * sc}`, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2 }, svg);
    S("polygon", { points: `${ox + rw},${oy + 5 * sc} ${ox + rw},${oy + rh} ${ox + (x - y) * sc},${oy + rh}`, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2 }, svg);

    // Piece labels with live areas
    T(svg, ox + 2.6 * sc, oy + rh / 2 + 4, `B (${fmt(areaB, 0)})`, { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#0f172a" });
    T(svg, ox + (x - 3.6) * sc, oy + 4.9 * sc, `C (${fmt(areaC, 1)})`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: okX ? "#047857" : "#b45309" });
    T(svg, ox + (x - 2.3) * sc, oy + 1.8 * sc, `D (${fmt(areaC, 1)})`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox + (x - y * 0.4) * sc, oy + 7.2 * sc, `E`, { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#be123c" });

    // Edge dimension labels
    T(svg, ox - 8, oy + rh / 2 + 4, "8", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: "#334155" });
    T(svg, ox + 3 * sc, oy - 7, "6", { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#334155" });
    T(svg, ox + (6 + (x - 6) / 2) * sc, oy - 7, `x−6 = ${x - 6}`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox + rw + 8, oy + 2.5 * sc + 4, "5", { "font-size": 12, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox + rw + 8, oy + 6.5 * sc + 4, "3", { "font-size": 12, "font-weight": 800, fill: "#be123c" });
    T(svg, ox + (x - y) * sc / 2 + ox / 2 - ox / 2, oy + rh + 16, `x−y = ${x - y}`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#334155" });
    T(svg, ox + (x - y / 2) * sc, oy + rh + 16, `y=${y}`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#be123c" });

    // Sum strip inside SVG (clear below edge labels at y = oy+rh+16 = 212)
    S("rect", { x: 48, y: 230, width: SW - 96, height: 26, rx: 7, fill: okAll ? "#d1fae5" : "#f1f5f9" }, svg);
    T(svg, SW / 2, 247, `B(${fmt(areaB,0)}) + C(${fmt(areaC,1)}) + D(${fmt(areaC,1)}) + E(${fmt(areaE,1)}) = ${fmt(areaB + 2 * areaC + areaE, 1)}  (Area A = ${areaA})`, {
      "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: okAll ? "#065f46" : "#334155",
    });

    bannerSlot.replaceChildren(okAll
      ? banner("done", "Exact dimensions! x = 16 cm, y = 4 cm:", [
          tex("x = 16,\\; y = 4 \\implies \\text{Area}(E) = 6\\text{ cm}^2"),
        ], "x=16,\\; y=4")
      : banner("wait", "Slide x to 16 so Area A = 5·Area C + 3, then set y = 4!", null, null));
  }
  xSl.on(render); ySl.on(render); render();
  return root;
}

/* ── Q14: Clickable 4 Interior Cuts Highlighter (13x = 52 → 12 × 10 cm) ── */
function q14() {
  const { root, stage } = shell("✨ Inner Cuts Glow", "lab", [
    "Click each of the ", H("b", {}, ["4 interior shared cuts"]),
    " to see why total square perimeter exceeds outer perimeter by ", tex("13x = 52"), "!",
  ]);
  const svg = scene(SW, 228); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const on = new Set();
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, btnSlot, bannerSlot);

  function render() {
    clear(svg);
    btnSlot.replaceChildren();
    const s = 60, L = 90, ox = (SW - 3 * s) / 2, oy = 32;

    ["A", "B", "C"].forEach((lbl, i) => {
      S("rect", { x: ox + i * s, y: oy, width: s, height: s, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2 }, svg);
      T(svg, ox + (i + 0.5) * s, oy + s / 2 + 6, lbl, { "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: "#1d4ed8" });
    });
    ["D", "E"].forEach((lbl, i) => {
      S("rect", { x: ox + i * L, y: oy + s, width: L, height: L, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2 }, svg);
      T(svg, ox + (i + 0.5) * L, oy + s + L / 2 + 6, lbl, { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#b45309" });
    });

    // Outer dimensions
    T(svg, ox + 1.5 * s, oy - 10, "3x = 12 cm (when x=4)", { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#334155" });
    T(svg, ox - 10, oy + s / 2 + 4, "x", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox - 10, oy + s + L / 2 + 4, "1.5x", { "text-anchor": "end", "font-size": 12.5, "font-weight": 800, fill: "#b45309" });

    // 4 clickable interior cuts (each counts TWICE!)
    const cuts = [
      { id: "ab", lbl: "A|B (+2x)", w: 2, x1: ox + s, y1: oy, x2: ox + s, y2: oy + s, col: "#e11d48" },
      { id: "bc", lbl: "B|C (+2x)", w: 2, x1: ox + 2 * s, y1: oy, x2: ox + 2 * s, y2: oy + s, col: "#7c3aed" },
      { id: "mid", lbl: "ABC|DE (+6x)", w: 6, x1: ox, y1: oy + s, x2: ox + 3 * s, y2: oy + s, col: "#059669" },
      { id: "de", lbl: "D|E (+3x)", w: 3, x1: ox + L, y1: oy + s, x2: ox + L, y2: oy + s + L, col: "#ea580c" },
    ];
    cuts.forEach((c) => {
      const lit = on.has(c.id);
      const hitLine = S("line", { x1: c.x1, y1: c.y1, x2: c.x2, y2: c.y2, stroke: lit ? c.col : "#0f172a", "stroke-width": lit ? 8 : 14, "stroke-linecap": "round", opacity: lit ? 1 : 0.08, style: "cursor:pointer" }, svg);
      if (lit) S("line", { x1: c.x1, y1: c.y1, x2: c.x2, y2: c.y2, stroke: c.col, "stroke-width": 7, "stroke-linecap": "round" }, svg);
      hitLine.addEventListener("click", () => { if (on.has(c.id)) on.delete(c.id); else on.add(c.id); render(); });
    });

    const sumX = cuts.filter((c) => on.has(c.id)).reduce((a, c) => a + c.w, 0);
    const done = on.size === 4;
    S("rect", { x: 48, y: 194, width: SW - 96, height: 28, rx: 8, fill: done ? "#d1fae5" : "#f1f5f9", stroke: done ? "#059669" : "#cbd5e1", "stroke-width": 1.4 }, svg);
    T(svg, SW / 2, 213, done
      ? "Shared cuts (×2 each):  2x + 2x + 6x + 3x  =  13x  =  52   ⇒   x = 4 cm!"
      : `Accumulated interior cut contribution: ${sumX}x  /  13x  (tap all 4 cuts!)`, {
      "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: done ? "#065f46" : "#334155",
    });

    cuts.forEach((c) => {
      const lit = on.has(c.id);
      const b = H("button", { class: "x2-btn sm " + (lit ? "em" : ""), type: "button", style: lit ? `background:${c.col};border-color:${c.col};color:#fff` : "" }, [lit ? `✓ ${c.lbl}` : c.lbl]);
      b.onclick = () => { if (on.has(c.id)) on.delete(c.id); else on.add(c.id); render(); };
      btnSlot.append(b);
    });
    const allB = H("button", { class: "x2-btn sm amb", type: "button" }, [done ? "↺ Reset" : "✨ Glow All 4 Cuts"]);
    allB.onclick = () => { if (done) on.clear(); else cuts.forEach((c) => on.add(c.id)); render(); };
    btnSlot.append(allB);

    bannerSlot.replaceChildren(done
      ? banner("done", "Every shared edge counts TWICE! x = 4 cm → Outer rectangle:", [
          tex("24x - 11x = 13x = 52 \\implies x = 4 \\implies 3x=12,\\; 2.5x=10"),
        ], "12 \\times 10\\text{ cm}")
      : banner("wait", "Tap each cut (button or directly on the rectangle!) to total 13x!", null, null, progressDots(on.size, 4)));
  }
  render();
  return root;
}

/* ── Q17: Click-the-Edge Triangle Sum Puzzle (x+y=83, y+z=121, x+z=138 → 50, 33, 88) ── */
function q17() {
  const { root, stage } = shell("🔺 Edge-Sum Puzzle", "vio", [
    "Phase 1: Click all ", H("b", {}, ["3 triangle edges"]), " to sum ", tex("2(x+y+z) = 342"),
    ". Phase 2: Click each edge to ", H("b", {}, ["subtract from 171"]), " and unlock its opposite vertex!",
  ]);
  const svg = scene(SW, 232); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const btnSlot = H("div", { class: "x2-row" });
  const bannerSlot = H("div");
  stage.append(canvas, btnSlot, bannerSlot);

  const added = new Set();
  let halved = false;
  const unlocked = new Set(); // "x", "y", "z"

  const edges = [
    { id: "xy", a: "x", b: "y", v: 83, opp: "z", oppVal: 88, lbl: "x+y = 83" },
    { id: "yz", a: "y", b: "z", v: 121, opp: "x", oppVal: 50, lbl: "y+z = 121" },
    { id: "xz", a: "x", b: "z", v: 138, opp: "y", oppVal: 33, lbl: "x+z = 138" },
  ];

  function render() {
    clear(svg);
    btnSlot.replaceChildren();

    const pt = { x: [230, 50], y: [108, 192], z: [352, 192] };
    // Draw triangle edges (clickable!)
    edges.forEach((e) => {
      const [x1, y1] = pt[e.a], [x2, y2] = pt[e.b];
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const isAct = halved ? unlocked.has(e.opp) : added.has(e.id);
      const g = S("g", { style: "cursor:pointer" }, svg);
      S("line", { x1, y1, x2, y2, stroke: isAct ? "#059669" : "#2563eb", "stroke-width": isAct ? 4.5 : 3.2 }, g);
      S("rect", { x: mx - 30, y: my - 15, width: 60, height: 30, rx: 9, fill: isAct ? "#d1fae5" : "#fff", stroke: isAct ? "#059669" : "#2563eb", "stroke-width": 2.2 }, g);
      T(g, mx, my + 5, String(e.v), { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: isAct ? "#065f46" : "#1d4ed8" });
      g.addEventListener("click", () => {
        if (!halved) added.add(e.id);
        else unlocked.add(e.opp);
        render();
      });
    });

    // Draw vertices
    [["x", 50], ["y", 33], ["z", 88]].forEach(([k, v]) => {
      const [cx, cy] = pt[k];
      const open = unlocked.has(k);
      S("circle", { cx, cy, r: 28, fill: open ? "#d1fae5" : "#eff6ff", stroke: open ? "#059669" : "#2563eb", "stroke-width": 2.6 }, svg);
      T(svg, cx, cy + 6, open ? `${k}=${v}` : k, { "text-anchor": "middle", "font-size": open ? 13.5 : 20, "font-weight": 800, fill: open ? "#065f46" : "#1d4ed8" });
      if (added.size === 3 && !halved) {
        S("circle", { cx: cx + 22, cy: cy - 22, r: 12, fill: "#d97706" }, svg);
        T(svg, cx + 22, cy - 18, "×2", { "text-anchor": "middle", "font-size": 9.5, "font-weight": 800, fill: "#fff" });
      }
    });

    // Right: Continuous Phase 1 + Phase 2 Dashboard inside SVG
    S("rect", { x: 404, y: 18, width: 234, height: 196, rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.8 }, svg);
    T(svg, 521, 38, "PHASE 1: ADD ALL 3 EDGES", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#475569" });
    const curSum = edges.filter((e) => added.has(e.id)).reduce((s, e) => s + e.v, 0);
    T(svg, 521, 58, edges.map((e) => (added.has(e.id) ? e.v : "?")).join(" + ") + ` = ${curSum}`, {
      "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: added.size === 3 ? "#1d4ed8" : "#64748b",
    });
    if (halved) {
      T(svg, 521, 78, "2(x+y+z) = 342 ⇒ x+y+z = 171", { "text-anchor": "middle", "font-size": 11.2, "font-weight": 800, fill: "#047857" });
      S("line", { x1: 422, y1: 90, x2: 620, y2: 90, stroke: "#cbd5e1", "stroke-width": 1.4 }, svg);
      T(svg, 521, 108, "PHASE 2: SUBTRACT FROM 171", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#475569" });
      edges.forEach((e, i) => {
        const y = 132 + i * 28;
        const ok = unlocked.has(e.opp);
        T(svg, 521, y, ok ? `${e.opp} = 171 − ${e.v} = ${e.oppVal} ✓` : `Tap edge ${e.v} → unlock ${e.opp}`, {
          "text-anchor": "middle", "font-size": 12.2, "font-weight": 800, fill: ok ? "#065f46" : "#64748b",
        });
      });
    } else {
      T(svg, 521, 96, added.size === 3 ? "2(x + y + z) = 342!" : "Tap all 3 blue edges", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: added.size === 3 ? "#047857" : "#64748b" });
      T(svg, 521, 126, added.size === 3 ? "Now tap '÷ 2' below!" : "Every vertex counts TWICE!", { "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#d97706" });
    }

    if (!halved) {
      if (added.size === 3) {
        const bh = H("button", { class: "x2-btn amb", type: "button" }, ["÷ 2  →  Find x + y + z = 171"]);
        bh.onclick = () => { halved = true; render(); };
        btnSlot.append(bh);
      }
    } else if (unlocked.size === 3) {
      const rst = H("button", { class: "x2-btn sm", type: "button" }, ["↺ Reset Puzzle"]);
      rst.onclick = () => { added.clear(); halved = false; unlocked.clear(); render(); };
      btnSlot.append(rst);
    }

    const done = unlocked.size === 3;
    bannerSlot.replaceChildren(done
      ? banner("done", "All 3 vertices unlocked! (Check: 50+33=83, 33+88=121, 50+88=138 ✓)", [
          tex("x=50,\\quad y=33,\\quad z=88"),
        ], "50,\\; 33,\\; 88")
      : banner("wait", halved ? "Click any triangle edge (83, 121, or 138) to unlock its opposite corner!" : "Click all 3 triangle edge boxes on the left!", null, null,
        progressDots(added.size + (halved ? 1 : 0) + unlocked.size, 7)));
  }
  render();
  return root;
}

/* ── Q19 (◇ Challenge): SVG Split-Wallet Spending Breakdown (Michelle $1200 vs Paul $1080 → $720 left) ── */
function q19() {
  const { root, stage } = shell("🧧 Split Wallets ◇", "match", [
    "Slide Michelle's red packet ", tex("x"), " until BOTH ",
    H("b", {}, ["remaining green bars"]), " hit the exact same dollar level!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = mkSlider("Michelle $x", 600, 1800, 960, 60, "");
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get(), p = (5 * x) / 6 + 80;
    const mAfter300 = x - 300, mSpent20 = 0.2 * mAfter300, mLeft = 0.8 * mAfter300;
    const pSpent = p / 3, pLeft = (2 * p) / 3;
    const gap = Math.abs(mLeft - pLeft), ok = gap < 0.5;
    const ox = 112, maxMoney = 1850, sc = 470 / maxMoney;

    T(svg, SW / 2, 24, ok
      ? "BOTH LEFT WITH $720!  Michelle ($1200) > Paul ($1080) ✓"
      : `Michelle left: $${fmt(mLeft, 0)}   vs   Paul left: $${fmt(pLeft, 0)}   (gap: $${fmt(gap, 0)})`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    // Michelle row: [ LEFT (80% of x-300) | -20% | -$300 ]
    T(svg, ox - 10, 74, "Michelle", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox - 10, 90, `($${x})`, { "text-anchor": "end", "font-size": 11, "font-weight": 700, fill: "#64748b" });
    const mlW = Math.max(8, mLeft * sc), msW = Math.max(8, mSpent20 * sc), m3W = 300 * sc;
    S("rect", { x: ox, y: 50, width: mlW, height: 42, rx: 7, fill: ok ? "#059669" : "#2563eb" }, svg);
    T(svg, ox + mlW / 2, 76, `Left $${fmt(mLeft, 0)}`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    S("rect", { x: ox + mlW + 2, y: 50, width: msW, height: 42, rx: 6, fill: "#f59e0b" }, svg);
    if (msW > 38) T(svg, ox + mlW + 2 + msW / 2, 76, `−20%`, { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#fff" });
    S("rect", { x: ox + mlW + msW + 4, y: 50, width: m3W, height: 42, rx: 6, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 1.8, "stroke-dasharray": "4,2" }, svg);
    T(svg, ox + mlW + msW + 4 + m3W / 2, 76, "−$300", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#be123c" });

    // Paul row: [ LEFT (2/3 of p) | -1/3 ]
    T(svg, ox - 10, 142, "Paul", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#b45309" });
    T(svg, ox - 10, 158, `($${fmt(p, 0)})`, { "text-anchor": "end", "font-size": 11, "font-weight": 700, fill: "#64748b" });
    const plW = Math.max(8, pLeft * sc), psW = Math.max(8, pSpent * sc);
    S("rect", { x: ox, y: 118, width: plW, height: 42, rx: 7, fill: ok ? "#10b981" : "#0d9488" }, svg);
    T(svg, ox + plW / 2, 144, `Left $${fmt(pLeft, 0)}`, { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#fff" });
    S("rect", { x: ox + plW + 2, y: 118, width: psW, height: 42, rx: 6, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 1.8, "stroke-dasharray": "4,2" }, svg);
    T(svg, ox + plW + 2 + psW / 2, 136, "−1", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#92400e" });
    S("line", { x1: ox + plW + psW / 2 - 5, y1: 140, x2: ox + plW + psW / 2 + 9, y2: 140, stroke: "#92400e", "stroke-width": 1.6 }, svg);
    T(svg, ox + plW + 2 + psW / 2 + 2, 152, "3", { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#92400e" });

    // Vertical equality comparison guide connecting the end of both "Left" bars!
    S("line", { x1: ox + mlW, y1: 42, x2: ox + mlW, y2: 170, stroke: ok ? "#059669" : "#2563eb", "stroke-width": 2.4, "stroke-dasharray": "4,3" }, svg);
    S("line", { x1: ox + plW, y1: 110, x2: ox + plW, y2: 178, stroke: ok ? "#059669" : "#0d9488", "stroke-width": 2.4, "stroke-dasharray": "4,3" }, svg);
    T(svg, SW / 2, 206, ok ? "Leftover bars line up EXACTLY at $720! Michelle got $120 more." : "Keep sliding x until the two vertical dashed lines snap together!", {
      "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: ok ? "#047857" : "#475569",
    });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Both left with $720! Michelle ($1200) received more than Paul ($1080)!", [
          tex("0.8(x-300) = \\tfrac{2}{3}(\\tfrac{5}{6}x+80) \\implies x = 1200"),
        ], "\\text{Michelle } (\\$1200)")
      : banner("wait", "Slide Michelle's red packet until both 'Left' bars match exactly!", null, null));
  }
  xSl.on(render); render();
  return root;
}

/* ── Q20 (◇ Challenge): Animated Dual-Cyclist Out-and-Back SVG Race (d = 45 km, saves 15 min) ── */
function q20() {
  const { root, stage } = shell("🚴 Out & Back Race ◇", "cut", [
    "Slide one-way distance ", tex("d"), " until ", H("b", {}, ["9 out + 12 back"]),
    " beats constant ", tex("10\\text{ km/h}"), " by ", H("b", {}, ["15 minutes"]), " — press ▶ Ride!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const dSl = mkSlider("One-way d", 15, 60, 30, 5, " km");
  const tSl = slider({ label: "Ride clock", min: 0, max: 12, step: 0.25, value: 4.5, fmt: (v) => `${fmt(v, 2)} h`, play: true });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [dSl.el, tSl.el]), bannerSlot);

  function render() {
    clear(svg);
    const d = dSl.get(), clk = tSl.get();
    const t1 = (2 * d) / 10, t2Out = d / 9, t2 = t2Out + d / 12, saved = (t1 - t2) * 60;
    const ok = Math.abs(saved - 15) < 0.05;

    T(svg, SW / 2, 24, ok
      ? "EXACT 15 MIN SAVED AT d = 45 km!  (9.00 h vs 8.75 h = 15 min) ✓"
      : `d = ${d} km   |   Constant 10: ${fmt(t1, 2)} h   vs   9/12: ${fmt(t2, 2)} h   (saved: ${fmt(saved, 1)} min)`, {
      "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: ok ? "#047857" : "#0f172a",
    });

    const ox = 86, tw = 488;
    const pos = (distTravelled) => {
      if (distTravelled <= d) return { x: ox + (distTravelled / d) * tw, dir: "OUT →" };
      const back = Math.min(d, distTravelled - d);
      return { x: ox + tw - (back / d) * tw, dir: back >= d ? "DONE ✓" : "← BACK" };
    };

    const r1 = pos(Math.min(2 * d, clk * 10));
    const r2Dist = clk <= t2Out ? clk * 9 : Math.min(2 * d, d + (clk - t2Out) * 12);
    const r2 = pos(r2Dist);

    // Town X and Town Y posts
    S("line", { x1: ox, y1: 50, x2: ox, y2: 186, stroke: "#475569", "stroke-width": 2.4, "stroke-dasharray": "4,3" }, svg);
    S("line", { x1: ox + tw, y1: 50, x2: ox + tw, y2: 186, stroke: "#d97706", "stroke-width": 2.4, "stroke-dasharray": "4,3" }, svg);
    T(svg, ox, 204, "Town X (Start/Finish)", { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#334155" });
    T(svg, ox + tw, 204, `Town Y (${d} km)`, { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#b45309" });

    // Lane 1: Constant 10 km/h
    S("rect", { x: ox, y: 74, width: tw, height: 18, rx: 9, fill: "#dbeafe" }, svg);
    T(svg, ox - 16, 87, "10 km/h", { "text-anchor": "end", "font-size": 11.5, "font-weight": 800, fill: "#1d4ed8" });
    S("circle", { cx: r1.x, cy: 83, r: 10, fill: "#2563eb", stroke: "#fff", "stroke-width": 2.4 }, svg);
    T(svg, r1.x, 66, `${r1.dir} (${fmt(t1, 2)}h)`, { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: "#1d4ed8" });

    // Lane 2: 9 out + 12 back
    S("rect", { x: ox, y: 142, width: tw, height: 18, rx: 9, fill: ok ? "#d1fae5" : "#fef3c7" }, svg);
    T(svg, ox - 16, 155, "9 → / 12 ←", { "text-anchor": "end", "font-size": 10.5, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });
    S("circle", { cx: r2.x, cy: 151, r: 10, fill: ok ? "#059669" : "#d97706", stroke: "#fff", "stroke-width": 2.4 }, svg);
    T(svg, r2.x, 134, `${r2.dir} (${fmt(t2, 2)}h)`, { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: ok ? "#047857" : "#b45309" });

    bannerSlot.replaceChildren(ok
      ? banner("done", "Exact 15 min saved at d = 45 km! (5 h out + 3.75 h back = 8.75 h vs 9 h)", [
          tex("\\dfrac{2d}{10} - \\left(\\dfrac{d}{9} + \\dfrac{d}{12}\\right) = \\dfrac{1}{4} \\implies \\dfrac{d}{180} = \\dfrac{1}{4} \\implies d = 45"),
        ], "45\\text{ km}")
      : banner("wait", "Slide one-way distance d until the time saved hits 15.0 min!", null, null));
  }
  dSl.on(render); tSl.on(render); render();
  return root;
}

export const WIDGETS = { q3, q5, q7, q8, q11, q13, q14, q17, q19, q20 };
export const hasGraphic = (id) => id in WIDGETS;
export function mountGraphic(id, root) {
  const fn = WIDGETS[id]; if (!fn) return null;
  const el = fn(); if (el && root) root.append(el); return el;
}
