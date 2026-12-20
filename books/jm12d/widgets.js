/**
 * Interactive tools for S2 JM12 (D) Identities and Factorization (Challenge).
 * 2 diamond questions: q17, q18.
 *   - Q17: Telescoping Alternating Product Sum Lab
 *       Rewrite (2k-1)(2k+1) = (2k)^2 - 1^2, tap to collide -1^2 + 1^2 pairs,
 *       factor -2 from every (a^2 - b^2) pair, slide n to watch Gauss sum hit -5100!
 *   - Q18: 4 Consecutive Odd Numbers + 16 = Perfect Square Lab
 *       Continuous 3-part lab: (a) collide p^2 & q^2 -> 4pq, (b) live (x,b,c) verifier,
 *       (c) even-center slider u showing (u-3)(u-1)(u+1)(u+3) + 16 = (u^2 - 5)^2!
 * 100% English, 100% LaTeX (tex()), zero jump-cuts.
 */

import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:9px 12px;display:flex;flex-direction:column;gap:7px";
const rowStyle = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center";
const stepTag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

/* ── Q17: Telescoping Alternating Product Sum Lab ── */
function q17() {
  const { root, stage } = shell("Telescope Lab", "cut", [
    "Rewrite each product as ", tex("(2k)^2 - 1^2"), ", collide the ", tex("\\pm 1^2"),
    " terms, pull out ", tex("-2"), ", and slide ", tex("n"), " up to ", tex("100"), "!",
  ]);

  const flow = H("div", { style: "display:flex;flex-direction:column;gap:9px" });
  const bannerSlot = H("div");
  stage.append(flow, bannerSlot);

  // Stage 1: Rewrite (2k-1)(2k+1)
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Stage 1 · Rewrite Using a² − b²", "#2563eb", "#eff6ff"),
    H("div", { style: "text-align:center;font-size:14.5px" }, [tex("(1)(3) - (3)(5) + (5)(7) - (7)(9) + \\cdots - (99)(101)")]),
  ]);
  const b1 = H("button", { class: "x2-btn amb", style: "align-self:center" }, ["Transform to (2k)² − 1² Form"]);
  s1.append(b1);
  flow.append(s1);

  let st = 0;
  b1.addEventListener("click", () => {
    if (st >= 1) return;
    st = 1;
    b1.className = "x2-btn em";
    b1.disabled = true;
    b1.textContent = "Transformed! ✓";
    s1.append(H("div", { style: "text-align:center;font-size:14.5px;color:#1d4ed8" }, [
      tex("= (2^2 - 1^2) - (4^2 - 1^2) + (6^2 - 1^2) - (8^2 - 1^2) + \\cdots + (98^2 - 1^2) - (100^2 - 1^2)"),
    ]));
    showStage2();
  });

  function showStage2() {
    const s2 = H("div", { style: cardStyle }, [
      stepTag("Stage 2 · Collide & Cancel All ±1²", "#e11d48", "#fff1f2"),
      H("div", { style: "text-align:center;font-size:13.5px;color:#334155" }, ["Tap the cancel button — every pair of −1² and +1² shatters to 0!"]),
    ]);
    const svg = scene(SW, 78); svg.classList.add("x2-svg");
    const cv = H("div", { class: "x2-canvas", style: "padding:6px" }, [svg]);
    const drawTokens = (gone) => {
      clear(svg);
      const toks = [
        { t: "2²", c: "#1d4ed8", bg: "#eff6ff", kill: false },
        { t: "−1²", c: "#be123c", bg: "#fff1f2", kill: true },
        { t: "−4²", c: "#1d4ed8", bg: "#eff6ff", kill: false },
        { t: "+1²", c: "#be123c", bg: "#fff1f2", kill: true },
        { t: "+6²", c: "#1d4ed8", bg: "#eff6ff", kill: false },
        { t: "−1²", c: "#be123c", bg: "#fff1f2", kill: true },
        { t: "−8²", c: "#1d4ed8", bg: "#eff6ff", kill: false },
        { t: "+1²", c: "#be123c", bg: "#fff1f2", kill: true },
      ];
      const w = 68, gap = 10, ox = (SW - (toks.length * w + (toks.length - 1) * gap)) / 2;
      toks.forEach((tk, i) => {
        const x = ox + i * (w + gap);
        const dead = gone && tk.kill;
        S("rect", { x, y: 18, width: w, height: 40, rx: 9, fill: dead ? "#f1f5f9" : tk.bg, stroke: dead ? "#cbd5e1" : tk.c, "stroke-width": 2, opacity: dead ? 0.45 : 1 }, svg);
        T(svg, x + w / 2, 43, tk.t, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: dead ? "#94a3b8" : tk.c });
        if (dead) {
          S("line", { x1: x + 12, y1: 50, x2: x + w - 12, y2: 26, stroke: "#e11d48", "stroke-width": 3.2, "stroke-linecap": "round" }, svg);
        }
      });
    };
    drawTokens(false);
    const b2 = H("button", { class: "x2-btn coral", style: "align-self:center" }, ["Cancel All −1² & +1² Pairs"]);
    b2.addEventListener("click", () => {
      if (st >= 2) return;
      st = 2;
      drawTokens(true);
      b2.className = "x2-btn em";
      b2.disabled = true;
      b2.textContent = "All 25 pairs of ±1² cancelled! ✓";
      s2.append(H("div", { style: "text-align:center;font-size:14.5px;color:#047857" }, [
        tex("= (2^2 - 4^2) + (6^2 - 8^2) + \\cdots + (98^2 - 100^2)"),
      ]));
      showStage3();
    });
    s2.append(cv, b2);
    flow.append(s2);
    bannerSlot.replaceChildren(banner("wait", "Tap to cancel every matching −1² and +1² pair!", null, null));
  }

  function showStage3() {
    const s3 = H("div", { style: cardStyle }, [
      stepTag("Stage 3 · Pull Out −2 & Slide Even Limit n", "#0f766e", "#f0fdfa"),
      H("div", { style: "text-align:center;font-size:14px" }, [
        tex("(2+4)(2-4) + (6+8)(6-8) + \\cdots = -2(2 + 4 + 6 + \\cdots + n)"),
      ]),
    ]);
    const nSl = slider({ label: "Last even number n", min: 4, max: 100, step: 4, value: 8, fmt: (v) => `n = ${v}`, play: false });
    const stats = H("div", { class: "x2-stats" });
    s3.append(nSl.el, stats);
    flow.append(s3);

    const upd = () => {
      const n = nSl.get();
      const k = n / 2;
      const gSum = k * (k + 1);
      const ans = -2 * gSum;
      const ok = n === 100;
      stats.replaceChildren(
        stat("Pairs / Sum 2 + … + n", tex(`${k}(${k + 1}) = ${gSum}`), "blue"),
        stat("Multiply by −2", tex(`-2 \\times ${gSum} = ${ans}`), ok ? "em" : "coral"),
      );
      bannerSlot.replaceChildren(ok
        ? banner("done", "Target n = 100 reached! Full alternating sum = −5100!", [
            tex("-2\\left[\\dfrac{100}{2}\\left(\\dfrac{100}{2}+1\\right)\\right] = -2(50 \\times 51) = -5100"),
          ], "−5100")
        : banner("wait", `Slide n to 100 to evaluate the full question! (At n = ${n}: ${ans})`, null, null));
    };
    nSl.on(upd); upd();
  }

  bannerSlot.replaceChildren(banner("wait", "Start Stage 1 by rewriting each product as a difference of squares!", null, null));
  return root;
}

/* ── Q18: 4 Consecutive Odd Numbers + 16 = Perfect Square Lab ── */
function q18() {
  const { root, stage } = shell("Square Proof Lab", "vio", [
    "Complete Parts ", H("b", {}, ["(a) → (b) → (c)"]), " to discover why the product of ",
    H("b", {}, ["4 consecutive odd numbers + 16"]), " is ALWAYS a perfect square!",
  ]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:9px" });
  const bannerSlot = H("div");
  stage.append(flow, bannerSlot);

  // Part (a)
  const sa = H("div", { style: cardStyle }, [
    stepTag("Part (a) · Collide Squares in (p+q)² − (p−q)²", "#2563eb", "#eff6ff"),
    H("div", { style: "text-align:center;font-size:14.5px" }, [tex("(p^2 + 2pq + q^2) - (p^2 - 2pq + q^2)")]),
  ]);
  const ba = H("button", { class: "x2-btn amb", style: "align-self:center" }, ["Cancel p² ↔ −p²  &  q² ↔ −q²"]);
  sa.append(ba);
  flow.append(sa);

  let doneA = false;
  ba.addEventListener("click", () => {
    if (doneA) return;
    doneA = true;
    ba.className = "x2-btn em";
    ba.disabled = true;
    ba.textContent = "Result: 2pq − (−2pq) = 4pq ✓";
    showPartB();
  });

  function showPartB() {
    const sb = H("div", { style: cardStyle }, [
      stepTag("Part (b) · Verify Identity with Live (x, b, c) Sliders", "#0f766e", "#f0fdfa"),
      H("div", { style: "text-align:center;font-size:13.5px" }, [
        tex("(x^2 + b)(x^2 + c) \\equiv \\left(x^2 + \\dfrac{b+c}{2}\\right)^2 - \\left(\\dfrac{b-c}{2}\\right)^2"),
      ]),
    ]);
    const xSl = slider({ label: "x", min: 1, max: 8, step: 1, value: 4, fmt: (v) => `x = ${v}`, play: false });
    const bSl = slider({ label: "b", min: -9, max: 5, step: 2, value: -9, fmt: (v) => `b = ${v}`, play: false });
    const cSl = slider({ label: "c", min: -9, max: 5, step: 2, value: -1, fmt: (v) => `c = ${v}`, play: false });
    const stats = H("div", { class: "x2-stats" });
    const btnC = H("button", { class: "x2-btn primary", style: "align-self:center" }, ["Use b = −9, c = −1 in Part (c) →"]);
    sb.append(xSl.el, bSl.el, cSl.el, stats, btnC);
    flow.append(sb);

    const upd = () => {
      const x = xSl.get(), b = bSl.get(), c = cSl.get();
      const lhs = (x * x + b) * (x * x + c);
      const mid = (b + c) / 2, diff = (b - c) / 2;
      const rhs = (x * x + mid) ** 2 - diff ** 2;
      stats.replaceChildren(
        stat("L.H.S.", tex(`(${x * x}+${b})(${x * x}+${c}) = ${lhs}`), "blue"),
        stat("R.H.S.", tex(`(${x * x + mid})^2 - (${diff})^2 = ${rhs}`), "em"),
      );
    };
    xSl.on(upd); bSl.on(upd); cSl.on(upd); upd();

    let doneB = false;
    btnC.addEventListener("click", () => {
      if (doneB) return;
      doneB = true;
      btnC.className = "x2-btn em";
      btnC.disabled = true;
      showPartC();
    });
    bannerSlot.replaceChildren(banner("wait", "Test any (x, b, c) — then launch Part (c) with b = −9, c = −1!", null, null));
  }

  function showPartC() {
    const sc = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
      stepTag("Part (c) · Live 4-Consecutive-Odd Square Explorer!", "#047857", "#d1fae5"),
      H("div", { style: "text-align:center;font-size:13.5px" }, [
        tex("(u-3)(u-1)(u+1)(u+3) + 16 = (u^2-9)(u^2-1) + 16 = (u^2-5)^2 - 16 + 16 = (u^2-5)^2"),
      ]),
    ]);
    const uSl = slider({ label: "Even center u", min: 4, max: 14, step: 2, value: 4, fmt: (v) => `u = ${v}`, play: false });
    const stats = H("div", { class: "x2-stats" });
    sc.append(uSl.el, stats);
    flow.append(sc);

    const upd = () => {
      const u = uSl.get();
      const n1 = u - 3, n2 = u - 1, n3 = u + 1, n4 = u + 3;
      const prod = n1 * n2 * n3 * n4 + 16;
      const rootVal = u * u - 5;
      stats.replaceChildren(
        stat("Odd Numbers + 16", tex(`${n1}\\cdot${n2}\\cdot${n3}\\cdot${n4}+16 = ${prod}`), "blue"),
        stat("Perfect Square!", tex(`(${u}^2 - 5)^2 = ${rootVal}^2 = ${rootVal * rootVal}`), "em"),
      );
      bannerSlot.replaceChildren(banner("done",
        `Verified for ${n1}, ${n2}, ${n3}, ${n4}! −16 and +16 cancel, leaving ${rootVal}²!`,
        [tex("(u^2 - 5)^2 \\text{ is ALWAYS a perfect square!}")],
        tex("(u^2 - 5)^2")));
    };
    uSl.on(upd); upd();
  }

  bannerSlot.replaceChildren(banner("wait", "Start Part (a) by cancelling the matching p² and q² terms!", null, null));
  return root;
}

export const WIDGETS = { q17, q18 };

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
