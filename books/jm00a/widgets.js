/**
 * Interactive tools for S1 JM00 (A) Basic Computation — v2 Bold Studio Edition.
 * Uses shared engine/widgets/studio.js with true SVG drag/click Line Match, rich live drag visuals,
 * and unmistakable Emerald Answer Reveal Banners.
 * Diamonds (9): q1, q3, q11, q12, q19, q20, q21, q24 (◆) + q25 (◇ Challenge).
 */

import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner, progressDots, stat, segBar, lineMatcher } from "../../engine/widgets/studio.js";

const SW = 660;
const mkSlider = (label, min, max, value, step = 1, unit = "") =>
  slider({ label, min, max, step, value, fmt: (v) => `${v}${unit}`, play: false });

/* ── Q1: TRUE Line Match Number Classifier + Whole-Number Filter ── */
function q1() {
  const { root, stage } = shell("🔗 Line Match", "match", [
    "Drag or click lines to match all 6 numbers to their ", H("b", {}, ["number type"]),
    ", then filter the whole numbers for ", H("b", {}, ["prime"]), " & ", H("b", {}, ["divisible by 2"]), "!",
  ]);
  const canvas = H("div", { class: "x2-canvas" });
  const filterSlot = H("div");
  const bannerSlot = H("div");
  let filter = "all";

  const leftItems = [
    { id: "7/6", tex: "\\frac{7}{6}", target: "imp", color: "#e11d48", bg: "#fff1f2" },
    { id: "8", tex: "8", target: "whole", color: "#2563eb", bg: "#eff6ff" },
    { id: "2 3/7", tex: "2\\frac{3}{7}", target: "mix", color: "#7c3aed", bg: "#f5f3ff" },
    { id: "7", tex: "7", target: "whole", color: "#2563eb", bg: "#eff6ff" },
    { id: "1/3", tex: "\\frac{1}{3}", target: "prop", color: "#0d9488", bg: "#f0fdfa" },
    { id: "2", tex: "2", target: "whole", color: "#2563eb", bg: "#eff6ff" },
  ];
  const rightItems = [
    { id: "prop", plain: "Proper fraction" },
    { id: "imp", plain: "Improper fraction" },
    { id: "mix", plain: "Mixed number" },
    { id: "whole", plain: "Whole number" },
  ];

  function renderFilter(done) {
    filterSlot.replaceChildren();
    if (done < 6) return;
    const bar = segBar([["all", "All whole: 2, 7, 8"], ["prime", "(b)(i) Prime?"], ["even", "(b)(ii) Div. by 2?"]], filter, (v) => {
      filter = v; renderFilter(done);
    });
    const pills = H("div", { class: "x2-row", style: "margin-top:6px" });
    for (const [n, isP, isE] of [[2, true, true], [7, true, false], [8, false, true]]) {
      const lit = filter === "all" || (filter === "prime" && isP) || (filter === "even" && isE);
      pills.append(H("div", { class: "x2-tile " + (lit ? "ok" : "dim"), style: "font-size:18px;padding:8px 18px;cursor:default" }, [
        String(n), lit && filter !== "all" ? " ✓" : "",
      ]));
    }
    filterSlot.append(H("div", { class: "x2-canvas" }, [bar, pills]));
    if (filter === "prime") bannerSlot.replaceChildren(banner("done", "(b)(i) Prime whole numbers:", [tex("2 \\text{ and } 7 \\text{ (only factors 1 and itself)}")], "2,\\; 7"));
    else if (filter === "even") bannerSlot.replaceChildren(banner("done", "(b)(ii) Whole numbers divisible by 2:", [tex("2 \\text{ and } 8")], "2,\\; 8"));
    else bannerSlot.replaceChildren(banner("done", "All 6 classified! Now tap the filter buttons above for part (b):", [tex("\\text{Whole: } 2,\\; 7,\\; 8")], "6/6 ✓"));
  }

  const matcher = lineMatcher({
    leftItems, rightItems,
    wrongHint: (it) => `Check ${it.id} — compare numerator & denominator!`,
    onUpdate: (links, ev) => {
      const done = links.size;
      if (done === 6) { renderFilter(6); }
      else if (ev?.ok === false) { filterSlot.replaceChildren(); bannerSlot.replaceChildren(banner("err", ev.msg, null, null, progressDots(done, 6))); }
      else { filterSlot.replaceChildren(); bannerSlot.replaceChildren(banner("wait", "Drag a wire (or click left → right) to classify all 6 cards!", null, null, progressDots(done, 6))); }
    },
  });
  const rst = H("button", { class: "x2-btn sm" }, ["↺ Reset"]);
  rst.onclick = () => { filter = "all"; matcher.reset(); };
  canvas.append(H("div", { class: "x2-between", style: "margin-bottom:4px" }, [
    H("span", { style: "font-size:12px;font-weight:700;color:#475569" }, ["Match each number to its type:"]), rst,
  ]), matcher.el);
  stage.append(canvas, filterSlot, bannerSlot);
  matcher.reset();
  return root;
}

/* ── Q3: Natural vs Prime Sieve Board ── */
function q3() {
  const { root, stage } = shell("🎯 Prime Sieve", "lab", [
    "Switch between (a) and (b). Tap the exact ", H("b", {}, ["3 numbers"]),
    " that match — watch out: ", tex("0"), " is NOT natural and ", tex("15"), " is composite!",
  ]);
  let mode = "a";
  const pickA = new Set(), pickB = new Set();
  let lastNote = "Tap 3 tiles on the board.";
  const bar = segBar([["a", "(a) First 3 natural"], ["b", "(b) 3 primes after 10"]], "a", (v) => { mode = v; lastNote = "Tap 3 tiles on the board."; render(); });
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, statsSlot, bannerSlot);

  const isPrime = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d !== 0);
  const factors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);

  function render() {
    canvas.replaceChildren();
    const nums = mode === "a" ? [0,1,2,3,4,5,6,7,8,9] : [11,12,13,14,15,16,17,18,19,20];
    const target = mode === "a" ? [1,2,3] : [11,13,17];
    const picked = mode === "a" ? pickA : pickB;
    const grid = H("div", { style: "display:grid;grid-template-columns:repeat(5,1fr);gap:10px;max-width:480px;margin:8px auto" });
    for (const n of nums) {
      const ok = target.includes(n), isP = picked.has(n);
      const b = H("button", { class: "x2-tile" + (isP ? (ok ? " ok" : " bad") : ""), style: "height:50px;font-size:17px", type: "button" }, [
        String(n), isP ? (ok ? " ✓" : " ✗") : "",
      ]);
      b.onclick = () => {
        if (picked.has(n)) picked.delete(n); else picked.add(n);
        if (mode === "a") lastNote = n === 0 ? "0 is a whole number, NOT natural!" : ok ? `${n} ✓` : `${n} is natural, but not in the first 3.`;
        else lastNote = isPrime(n) ? `${n} is prime (factors: 1, ${n}) ✓` : `${n} is composite (factors: ${factors(n).join(", ")}) ✗`;
        render();
      };
      grid.append(b);
    }
    const clr = H("button", { class: "x2-btn sm" }, ["↺ Clear"]);
    clr.onclick = () => { picked.clear(); lastNote = "Tap 3 tiles."; render(); };
    canvas.append(grid, H("div", { class: "x2-row" }, [clr]));

    const solved = target.every((x) => picked.has(x)) && picked.size === 3;
    const sum = [...picked].reduce((a, b) => a + b, 0);
    statsSlot.replaceChildren(
      stat("Selected", [...picked].sort((a,b)=>a-b).join(", ") || "none", "blue"),
      stat("Running Sum", picked.size ? String(sum) : "?", solved ? "em" : ""),
      stat("Note", lastNote, ""),
    );
    bannerSlot.replaceChildren(solved
      ? banner("done", `Exact 3 found!`, [tex(`${target.join(" + ")} = ${sum}`)], `${sum}`)
      : banner("wait", mode === "a" ? "Pick the first 3 counting numbers!" : "Pick the 3 consecutive primes just after 10!", null, null, progressDots([...picked].filter((x) => target.includes(x)).length, 3)));
  }
  render();
  return root;
}

/* ── Q11: Garden Trees SVG (108 × 144 m) with glowing corner trees & remainder alert ── */
function q11() {
  const { root, stage } = shell("🌳 Fence Spacing", "cut", [
    "Slide interval ", tex("d"), " to plant trees around the ", tex("108\\text{ m} \\times 144\\text{ m}"),
    " garden. Hunt for the ", H("b", {}, ["widest equal interval"]), " (least trees)!",
  ]);
  const svg = scene(SW, 250);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const dSl = mkSlider("Spacing d", 6, 48, 12, 1, " m");
  const presets = H("div", { class: "x2-row" });
  for (const v of [6, 12, 18, 24, 36, 48]) {
    const b = H("button", { class: "x2-btn sm" + (v === 36 ? " amb" : ""), type: "button" }, [`${v} m`]);
    b.onclick = () => dSl.set(v);
    presets.append(b);
  }
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [dSl.el, presets]), statsSlot, bannerSlot);

  function render() {
    clear(svg);
    const d = dSl.get();
    const okW = 108 % d === 0, okL = 144 % d === 0, ok = okW && okL, best = d === 36;
    const x0 = 150, y0 = 42, rw = 360, rh = 180;
    S("rect", { x: x0, y: y0, width: rw, height: rh, rx: 8, fill: best ? "#d1fae5" : ok ? "#ecfdf5" : "#fff7ed", stroke: ok ? "#059669" : "#d97706", "stroke-width": best ? 4 : 2.6 }, svg);
    T(svg, x0 + rw / 2, y0 - 14, "Length = 144 m", { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    T(svg, x0 - 14, y0 + rh / 2 + 5, "108 m", { "text-anchor": "end", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    const drawSide = (sx, sy, ex, ey, total, fits) => {
      const steps = Math.floor(total / d);
      for (let i = 0; i <= steps; i++) {
        const f = Math.min(1, (i * d) / total);
        const px = sx + (ex - sx) * f, py = sy + (ey - sy) * f;
        S("circle", { cx: px, cy: py, r: best ? 9 : 6, fill: fits ? "#059669" : "#d97706", stroke: "#fff", "stroke-width": 2 }, svg);
      }
      if (!fits) {
        const rem = total % d;
        S("line", { x1: ex - ((ex - sx) * rem) / total, y1: ey - ((ey - sy) * rem) / total, x2: ex, y2: ey, stroke: "#e11d48", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      }
    };
    drawSide(x0, y0, x0 + rw, y0, 144, okL);
    drawSide(x0 + rw, y0, x0 + rw, y0 + rh, 108, okW);
    drawSide(x0 + rw, y0 + rh, x0, y0 + rh, 144, okL);
    drawSide(x0, y0 + rh, x0, y0, 108, okW);
    const trees = ok ? 2 * (108 / d + 144 / d) : null;
    T(svg, x0 + rw / 2, y0 + rh / 2 - 4, ok ? `${trees} trees planted!` : "⚠ Uneven gap!", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: ok ? "#047857" : "#be123c" });
    T(svg, x0 + rw / 2, y0 + rh / 2 + 20, ok ? `${144 / d} × ${108 / d} gaps (interval ${d} m)` : `Leftover red gaps: ${108 % d} m & ${144 % d} m`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: "#475569" });
    statsSlot.replaceChildren(
      stat("108 ÷ " + d, okW ? `${108 / d} gaps ✓` : `rem ${108 % d} ✗`, okW ? "em" : "coral"),
      stat("144 ÷ " + d, okL ? `${144 / d} gaps ✓` : `rem ${144 % d} ✗`, okL ? "em" : "coral"),
      stat("Total Trees", ok ? `${trees} trees` : "Invalid", best ? "em" : "blue"),
    );
    bannerSlot.replaceChildren(best
      ? banner("done", "🎉 Optimal! Widest equal spacing = HCF(108, 144) = 36 m:", [tex("2(3 + 4) = 14\\text{ trees}")], "36\\text{ m},\\; 14")
      : banner("wait", ok ? "Valid spacing! Try sliding wider to reduce tree count." : "Red gap shows remainder! Pick a common factor of 108 & 144.", null, null));
  }
  dSl.on(render); render();
  return root;
}

/* ── Q12: Book-Sharing Bundle Slicer (50 rem 8, 57 rem 1) ── */
function q12() {
  const { root, stage } = shell("📚 Remainder Bars", "lab", [
    "Slice ", tex("50"), " books (leave ", tex("8"), ") and ", tex("57"), " books (leave ", tex("1"),
    ") equally among ", tex("c"), " children. Find the ", H("b", {}, ["largest group c"]), "!",
  ]);
  const canvas = H("div", { class: "x2-canvas", style: "display:flex;flex-direction:column;gap:14px" });
  const cSl = mkSlider("Children c", 2, 20, 7, 1, " kids");
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, cSl.el, statsSlot, bannerSlot);

  function barRow(total, wantRem, c) {
    const q = Math.floor(total / c), r = total % c, match = r === wantRem;
    const track = H("div", { style: "display:flex;gap:3px;height:38px;border-radius:10px;background:#f1f5f9;padding:3px;border:1.5px solid #cbd5e1" });
    const show = Math.min(q, 14);
    for (let i = 0; i < show; i++) {
      track.append(H("div", { style: `flex:${c};border-radius:6px;background:${match ? "#10b981" : "#3b82f6"};color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;transition:flex .15s` }, [q <= 9 ? String(c) : ""]));
    }
    if (r > 0) {
      track.append(H("div", { style: `flex:${r};min-width:28px;border-radius:6px;background:${match ? "#f59e0b" : "#f43f5e"};color:#fff;font-size:11.5px;font-weight:800;display:flex;align-items:center;justify-content:center` }, [`+${r}`]));
    }
    return H("div", { style: "display:flex;flex-direction:column;gap:5px" }, [
      H("div", { class: "x2-between", style: "font-size:12.5px;font-weight:800" }, [
        H("span", {}, [`${total} books → ${q} groups of ${c}`]),
        H("span", { style: `color:${match ? "#059669" : "#e11d48"}` }, [`Remainder = ${r} (want ${wantRem}) ${match ? "✓" : "✗"}`]),
      ]),
      track,
    ]);
  }

  function render() {
    canvas.replaceChildren();
    const c = cSl.get();
    canvas.append(barRow(50, 8, c), barRow(57, 1, c));
    const ok = 50 % c === 8 && 57 % c === 1, best = c === 14;
    statsSlot.replaceChildren(
      stat("Shared (50−8)", "42 books", "blue"),
      stat("Shared (57−1)", "56 books", "blue"),
      stat("Testing c", `${c} kids`, best ? "em" : ok ? "teal" : "coral"),
    );
    bannerSlot.replaceChildren(best
      ? banner("done", "🎉 Maximum children = HCF(42, 56)!", [tex("42 = 2\\cdot 3\\cdot 7,\\; 56 = 2^3\\cdot 7 \\implies 2\\times 7 = 14")], "14\\text{ kids}")
      : banner("wait", ok ? `${c} works — can you slide higher? (Need c > 8)` : "Keep sliding c (> 8) so BOTH remainders turn gold ✓!", null, null));
  }
  cSl.on(render); render();
  return root;
}

/* ── Q19 & Q20: Exponent Column Picker (HCF MIN vs LCM MAX) ── */
function factorPicker(kind) {
  const isHcf = kind === "hcf";
  const sets = isHcf
    ? { a: { t: "(a) 54, 90, 126", rows: [["54",{2:1,3:3}],["90",{2:1,3:2,5:1}],["126",{2:1,3:2,7:1}]], primes:[2,3,5,7], ans:{2:1,3:2,5:0,7:0}, val:18 },
        b: { t: "(b) 72, 96, 144", rows: [["72",{2:3,3:2}],["96",{2:5,3:1}],["144",{2:4,3:2}]], primes:[2,3], ans:{2:3,3:1}, val:24 } }
    : { a: { t: "(a) 10, 20, 25", rows: [["10",{2:1,5:1}],["20",{2:2,5:1}],["25",{5:2}]], primes:[2,5], ans:{2:2,5:2}, val:100 },
        b: { t: "(b) 27, 45, 54", rows: [["27",{3:3}],["45",{3:2,5:1}],["54",{2:1,3:3}]], primes:[2,3,5], ans:{2:1,3:3,5:1}, val:270 } };
  const { root, stage } = shell(isHcf ? "⬇ Pick Min Power" : "⬆ Pick Max Power", isHcf ? "lab" : "vio", [
    "In each prime column, tap the ", H("b", {}, [isHcf ? "LOWEST shared power" : "HIGHEST power"]),
    " to build the ", H("b", {}, [isHcf ? "H.C.F." : "L.C.M."]), "!",
  ]);
  let part = "a";
  const picked = { a: {}, b: {} };
  const bar = segBar([["a", sets.a.t], ["b", sets.b.t]], "a", (v) => { part = v; render(); });
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, statsSlot, bannerSlot);

  function render() {
    canvas.replaceChildren();
    const s = sets[part], pk = picked[part];
    const grid = H("div", { style: `display:grid;grid-template-columns:repeat(${s.primes.length},1fr);gap:8px` });
    for (const p of s.primes) {
      const col = H("div", { style: "background:#f8fafc;border:1.6px solid #e2e8f0;border-radius:11px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px" }, [
        H("div", { style: "font-size:11px;font-weight:800;color:#475569;text-transform:uppercase" }, [`Prime ${p}`]),
        ...s.rows.map(([nm, mp]) => H("div", { style: "font-size:12.5px;display:flex;gap:6px" }, [
          H("b", {}, [`${nm}:`]), mp[p] ? tex(`${p}${mp[p] > 1 ? `^${mp[p]}` : ""}`) : H("span", { style: "color:#94a3b8" }, ["—"]),
        ])),
      ]);
      const maxE = Math.max(...s.rows.map(([, mp]) => mp[p] || 0));
      const opts = isHcf ? [0, ...Array.from({ length: maxE }, (_, i) => i + 1)] : Array.from({ length: maxE }, (_, i) => i + 1);
      const btns = H("div", { class: "x2-row", style: "gap:4px;margin-top:4px" });
      for (const e of opts) {
        const isSel = pk[p] === e, ok = e === s.ans[p];
        const b = H("button", { class: "x2-tile" + (isSel ? (ok ? " ok" : " bad") : ""), style: "padding:4px 8px;font-size:12px", type: "button" }, [e === 0 ? "skip" : tex(`${p}${e > 1 ? `^${e}` : ""}`)]);
        b.onclick = () => { pk[p] = e; render(); };
        btns.append(b);
      }
      col.append(btns); grid.append(col);
    }
    canvas.append(grid);
    const solved = s.primes.every((p) => pk[p] === s.ans[p]);
    const expr = s.primes.filter((p) => (pk[p] || 0) > 0).map((p) => `${p}${pk[p] > 1 ? `^${pk[p]}` : ""}`).join(" \\times ") || "1";
    const val = s.primes.reduce((acc, p) => acc * (p ** (pk[p] || 0)), 1);
    statsSlot.replaceChildren(
      stat("Rule", isHcf ? "Common, MIN power" : "All primes, MAX power", isHcf ? "blue" : "vio"),
      stat("Your Pick", Object.keys(pk).length ? tex(expr) : "—", solved ? "em" : ""),
    );
    bannerSlot.replaceChildren(solved
      ? banner("done", `🎉 Correct ${isHcf ? "H.C.F." : "L.C.M."}!`, [tex(`${expr} = ${s.val}`)], `${s.val}`)
      : banner("wait", "Tap one choice inside every prime column!", null, null, progressDots(s.primes.filter((p) => pk[p] === s.ans[p]).length, s.primes.length)));
  }
  render();
  return root;
}
const q19 = () => factorPicker("hcf");
const q20 = () => factorPicker("lcm");

/* ── Q21: Animated 3-Platform Train Timeline with moving train badges! ── */
function q21() {
  const { root, stage } = shell("🚆 Train Timeline", "match", [
    "Trains arrive every ", tex("12"), ", ", tex("30"), " & ", tex("36\\text{ min}"),
    " from ", H("b", {}, ["8:00 a.m."]), ". Play or scrub to watch all 3 locomotives line up!",
  ]);
  const svg = scene(SW, 224);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const tSl = mkSlider("Minutes after 8:00", 0, 216, 0, 6, " min");
  const playB = H("button", { class: "x2-btn primary sm" }, ["▶ Play"]);
  const nextB = H("button", { class: "x2-btn amb sm" }, ["+6 min"]);
  const jumpB = H("button", { class: "x2-btn em sm" }, ["⚡ Jump LCM"]);
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, H("div", { class: "x2-between" }, [tSl.el, H("div", { class: "x2-row" }, [playB, nextB, jumpB])]), statsSlot, bannerSlot);

  let timer = null;
  const stop = () => { if (timer) { clearInterval(timer); timer = null; playB.textContent = "▶ Play"; } };
  playB.onclick = () => {
    if (timer) return stop();
    playB.textContent = "❚❚ Pause";
    timer = setInterval(() => {
      if (!svg.isConnected) return stop();
      const nxt = tSl.get() + 6;
      if (nxt > 180) return stop();
      tSl.set(nxt);
      if (nxt === 180) stop();
    }, 140);
  };
  nextB.onclick = () => tSl.set(Math.min(216, tSl.get() + 6));
  jumpB.onclick = () => { stop(); tSl.set(180); };
  const fmtTime = (m) => `${8 + Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} a.m.`;

  function render() {
    clear(svg);
    const t = tSl.get(), x0 = 96, x1 = SW - 34, w = x1 - x0;
    const allHit = t > 0 && t % 12 === 0 && t % 30 === 0 && t % 36 === 0;
    const curX = x0 + (t / 216) * w;
    if (allHit) S("rect", { x: curX - 18, y: 36, width: 36, height: 162, rx: 12, fill: "#d1fae5", opacity: 0.85 }, svg);
    T(svg, SW / 2, 24, `Station Clock: ${fmtTime(t)}  (+${t} min)`, { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: allHit ? "#047857" : "#0f172a" });
    S("line", { x1: curX, y1: 36, x2: curX, y2: 196, stroke: allHit ? "#059669" : "#e11d48", "stroke-width": 2.6, "stroke-dasharray": "5,4" }, svg);
    for (const [lbl, step, y, col] of [["Plat A", 12, 62, "#2563eb"], ["Plat B", 30, 118, "#d97706"], ["Plat C", 36, 174, "#059669"]]) {
      T(svg, x0 - 14, y + 4, lbl, { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#0f172a" });
      T(svg, x0 - 14, y + 18, `every ${step}m`, { "text-anchor": "end", "font-size": 10.5, "font-weight": 700, fill: "#64748b" });
      S("line", { x1: x0, y1: y, x2: x1, y2: y, stroke: "#cbd5e1", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      // Progress ribbon
      S("line", { x1: x0, y1: y, x2: curX, y2: y, stroke: col, "stroke-width": 5, "stroke-linecap": "round", opacity: 0.45 }, svg);
      for (let m = 0; m <= 216; m += step) {
        const mx = x0 + (m / 216) * w, hit = m === t;
        S("circle", { cx: mx, cy: y, r: hit ? 10 : 5, fill: hit ? col : (m < t ? col : "#fff"), stroke: col, "stroke-width": hit ? 3 : 2 }, svg);
        if (hit) T(svg, mx, y - 14, "🚆", { "text-anchor": "middle", "font-size": 15 });
      }
    }
    for (let m = 0; m <= 216; m += 60) {
      T(svg, x0 + (m / 216) * w, 214, fmtTime(m).replace(" a.m.", ""), { "text-anchor": "middle", "font-size": 11.5, "font-weight": 700, fill: "#475569" });
    }
    statsSlot.replaceChildren(
      stat("Plat A (12m)", t % 12 === 0 ? "ARRIVED ✓" : `in ${12 - (t % 12)}m`, t % 12 === 0 ? "em" : "blue"),
      stat("Plat B (30m)", t % 30 === 0 ? "ARRIVED ✓" : `in ${30 - (t % 30)}m`, t % 30 === 0 ? "em" : ""),
      stat("Plat C (36m)", t % 36 === 0 ? "ARRIVED ✓" : `in ${36 - (t % 36)}m`, t % 36 === 0 ? "em" : "teal"),
    );
    bannerSlot.replaceChildren(allHit
      ? banner("done", "🎉 All 3 trains arrive together!", [tex("\\text{L.C.M.}(12, 30, 36) = 180\\text{ min} = 3\\text{ hours}")], "11{:}00\\text{ a.m.}")
      : banner("wait", "Press ▶ Play or scrub until all 3 platforms glow green simultaneously!", null, null));
  }
  tSl.on(render); render();
  return root;
}

/* ── Q24: Stationery Box Packer with visual item piles! ── */
function q24() {
  const { root, stage } = shell("📦 Gift Packer", "lab", [
    "Pack ", tex("36"), " erasers, ", tex("84"), " pencils & ", tex("108"),
    " rulers evenly into ", tex("b"), " boxes, then top up with pens to ", tex("25"), " items/box!",
  ]);
  let part = "a";
  const bSl = mkSlider("Boxes b", 1, 20, 6, 1, " boxes");
  const pSl = mkSlider("Pens per box", 0, 12, 0, 1, " pens");
  const bar = segBar([["a", "(a) Max boxes (HCF)"], ["b", "(b) Add pens to 25"]], "a", (v) => { part = v; render(); });
  const canvas = H("div", { class: "x2-canvas" });
  const statsSlot = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(bar, canvas, bSl.el, pSl.el, statsSlot, bannerSlot);

  function render() {
    canvas.replaceChildren();
    bSl.el.style.display = part === "a" ? "" : "none";
    pSl.el.style.display = part === "b" ? "" : "none";
    if (part === "a") {
      const b = bSl.get(), allOk = 36 % b === 0 && 84 % b === 0 && 108 % b === 0, best = b === 12;
      const rows = [["Erasers", 36, "#2563eb"], ["Pencils", 84, "#d97706"], ["Rulers", 108, "#059669"]];
      for (const [nm, n, col] of rows) {
        const rem = n % b, ok = rem === 0;
        const pct = ((n - rem) / n) * 100;
        canvas.append(H("div", { style: "margin-bottom:10px" }, [
          H("div", { class: "x2-between", style: "font-size:12.5px;font-weight:800;margin-bottom:4px" }, [
            H("span", { style: `color:${col}` }, [`${nm} (${n})`]),
            H("span", { style: `color:${ok ? "#059669" : "#e11d48"}` }, [ok ? `${n / b} / box ✓` : `${Math.floor(n / b)}/box, ${rem} left over ✗`]),
          ]),
          H("div", { class: "x2-bar-track" }, [H("div", { class: "x2-bar-fill", style: `width:${pct}%;background:${ok ? "#059669" : "#f43f5e"}` })]),
        ]));
      }
      statsSlot.replaceChildren(stat("Boxes b", `${b}`, best ? "em" : "blue"), stat("Leftover?", allOk ? "None ✓" : "Yes ✗", allOk ? "em" : "coral"));
      bannerSlot.replaceChildren(best
        ? banner("done", "🎉 Maximum boxes = HCF(36, 84, 108)!", [tex("2^2 \\times 3 = 12\\text{ boxes}")], "12\\text{ boxes}")
        : banner("wait", allOk ? "Works! Slide higher to find the MAXIMUM number of boxes." : "Some items left over — pick a common factor!", null, null));
    } else {
      const pp = pSl.get(), tot = 19 + pp, hit = tot === 25;
      const pct = Math.min(100, (tot / 25) * 100);
      canvas.append(
        H("div", { style: "text-align:center;font-weight:800;font-size:14px;margin-bottom:8px" }, [`Inside 1 of the 12 boxes: ${tot} / 25 items`]),
        H("div", { class: "x2-bar-track", style: "height:26px" }, [
          H("div", { class: "x2-bar-fill", style: `width:${pct}%;background:${hit ? "#059669" : tot > 25 ? "#e11d48" : "#2563eb"}` }),
        ]),
        H("div", { class: "x2-row", style: "margin-top:10px" }, [
          H("span", { class: "x2-tile", style: "cursor:default" }, ["3 erasers"]),
          H("span", { class: "x2-tile", style: "cursor:default" }, ["7 pencils"]),
          H("span", { class: "x2-tile", style: "cursor:default" }, ["9 rulers"]),
          H("span", { class: "x2-tile " + (hit ? "ok" : "sel"), style: "cursor:default" }, [`+${pp} pens`]),
        ]),
      );
      statsSlot.replaceChildren(stat("Per box", `${tot} / 25`, hit ? "em" : "blue"), stat("Total pens (×12)", `${pp * 12}`, hit ? "em" : ""));
      bannerSlot.replaceChildren(hit
        ? banner("done", "🎉 Exact match! 6 pens × 12 boxes:", [tex("(25 - 19) \\times 12 = 72\\text{ pens}")], "72\\text{ pens}")
        : banner("wait", tot < 25 ? `Add ${25 - tot} more pen(s) per box!` : "Over 25 — slide pens down!", null, null));
    }
  }
  bSl.on(render); pSl.on(render); render();
  return root;
}

/* ── Q25 ◇ Challenge: Bottom-Up Continued Fraction Tower ── */
function q25() {
  const { root, stage } = shell("🏗️ Fraction Tower ◇", "vio", [
    "Collapse the fraction from the ", H("b", {}, ["bottom rung UP"]),
    "! Choose ", H("b", {}, ["Add (1 + frac)"]), " or ", H("b", {}, ["Flip (1 ÷ frac)"]), " each step.",
  ]);
  const stages = [
    { tex: "\\dfrac{1}{1 + \\dfrac{1}{1 + \\dfrac{1}{\\color{#d97706}{1 + \\tfrac{1}{2}}}}}", want: "add", noteTex: "1 + \\tfrac{1}{2} = \\tfrac{3}{2}" },
    { tex: "\\dfrac{1}{1 + \\dfrac{1}{1 + \\color{#d97706}{\\dfrac{1}{\\tfrac{3}{2}}}}}", want: "flip", noteTex: "1 \\div \\tfrac{3}{2} = \\tfrac{2}{3}" },
    { tex: "\\dfrac{1}{1 + \\dfrac{1}{\\color{#d97706}{1 + \\tfrac{2}{3}}}}", want: "add", noteTex: "1 + \\tfrac{2}{3} = \\tfrac{5}{3}" },
    { tex: "\\dfrac{1}{1 + \\color{#d97706}{\\dfrac{1}{\\tfrac{5}{3}}}}", want: "flip", noteTex: "1 \\div \\tfrac{5}{3} = \\tfrac{3}{5}" },
    { tex: "\\dfrac{1}{\\color{#d97706}{1 + \\tfrac{3}{5}}}", want: "add", noteTex: "1 + \\tfrac{3}{5} = \\tfrac{8}{5}" },
    { tex: "\\color{#d97706}{\\dfrac{1}{\\tfrac{8}{5}}}", want: "flip", noteTex: "1 \\div \\tfrac{8}{5} = \\tfrac{5}{8}" },
    { tex: "\\color{#059669}{\\dfrac{5}{8}}", want: "done", noteTex: "\\tfrac{5}{8}" },
  ];
  let idx = 0, hint = "Watch the glowing amber rung!";
  const canvas = H("div", { class: "x2-canvas", style: "text-align:center" });
  const bannerSlot = H("div");
  stage.append(canvas, bannerSlot);

  const act = (kind) => {
    if (stages[idx].want === kind) { hint = `${stages[idx].want === "add" ? "Added" : "Flipped"} — keep collapsing bottom-up!`; idx++; render(true); }
    else { hint = kind === "add" ? "Flip the reciprocal first!" : "Combine (1 + fraction) first!"; render(false, true); }
  };

  function render(okStep = true, isErr = false) {
    canvas.replaceChildren();
    const cur = stages[idx], done = cur.want === "done";
    const stack = H("div", { style: "display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 0" });
    stages.slice(0, idx + 1).forEach((st, i) => {
      if (i > 0) {
        const prev = stages[i - 1];
        stack.append(H("div", {
          style: "font-size:12.5px;font-weight:800;color:#047857;background:#ecfdf5;border:1.4px solid #6ee7b7;border-radius:999px;padding:3px 12px;display:inline-flex;align-items:center;gap:6px",
        }, [`↓ ${prev.want === "add" ? "Add" : "Flip"}:`, tex(prev.noteTex)]));
      }
      const isCur = i === idx;
      stack.append(H("div", {
        style: `min-width:160px;padding:10px 18px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:${isCur ? 19 : 16}px;border:${isCur ? "2.4px solid " + (done ? "#059669" : "#d97706") : "1.5px solid #cbd5e1"};background:${done && isCur ? "#d1fae5" : isCur ? "#fffbeb" : "#f8fafc"};opacity:${isCur ? 1 : 0.92}`,
      }, [tex(st.tex)]));
    });
    canvas.append(
      stack,
      H("div", { class: "x2-row", style: "margin-top:10px" }, done
        ? [(() => { const r = H("button", { class: "x2-btn em" }, ["↺ Replay Tower"]); r.onclick = () => { idx = 0; hint = "Watch the glowing amber rung!"; render(); }; return r; })()]
        : [
          (() => { const b = H("button", { class: "x2-btn primary" }, ["+ Add (1 + frac)"]); b.onclick = () => act("add"); return b; })(),
          (() => { const b = H("button", { class: "x2-btn amb" }, ["⇅ Flip (1 ÷ frac)"]); b.onclick = () => act("flip"); return b; })(),
        ]),
    );
    bannerSlot.replaceChildren(done
      ? banner("done", "🎉 Challenge solved! Every collapse step stays visible above:", [tex("\\dfrac{1}{1+\\tfrac{1}{1+\\tfrac{1}{1+1/2}}} = \\dfrac{5}{8}")], "\\dfrac{5}{8}")
      : banner(isErr ? "err" : "wait", hint, null, null, progressDots(idx, 6)));
    void okStep;
  }
  render();
  return root;
}

export const WIDGETS = { q1, q3, q11, q12, q19, q20, q21, q24, q25 };
export const hasGraphic = (id) => id in WIDGETS;
export function mountGraphic(id, root) {
  const fn = WIDGETS[id]; if (!fn) return null;
  const el = fn(); if (el && root) root.append(el); return el;
}
