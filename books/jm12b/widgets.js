/**
 * Interactive tools for S2 JM12 (B) Identities and Factorization.
 * 15 diamond questions: q4, q10, q12, q13, q18, q20, q23, q25, q27, q30, q32, q34, q35, q37, q38.
 * Varied hands-on mechanics:
 *   - Live SVG Balance-Beam Identity Tester (slide x / y and watch tilt vs dead-level balance!)
 *   - Coefficient Slot Matcher (expand & match x^2, x, const terms to solve unknowns)
 *   - LCM Fraction Denominator Canceller (q32: pick LCM 18, tap terms to slash denominators + sign trap!)
 *   - Mental-Calc Identity Shortcut (q34: slide u -> 150 to collapse 303^2 - 150*603)
 *   - Zero-Out Sniper Lab (q37, q38: pick smart x / (x,y) to annihilate brackets & isolate unknowns!)
 * 100% English, 100% LaTeX (tex()), continuous downward extension.
 */

import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px";
const rowStyle = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center";
const stepTag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

/* ── Engine 1: Live SVG Balance-Beam Identity Tester ── */
function balanceLab({ title, eqTex, lhsTex, rhsTex, evalFn, isIdentity, verdictTex, xLabel = "x", xMin = -4, xMax = 6, xInit = 2, yFixed = null }) {
  const { root, stage } = shell(title, isIdentity ? "match" : "cut", [
    "Slide ", tex(xLabel), " across values — an identity stays ", H("b", {}, ["PERFECTLY LEVEL"]), " for EVERY value!",
  ]);
  const svg = scene(SW, 185); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = slider({ label: `Test ${xLabel}`, min: xMin, max: xMax, step: 1, value: xInit, fmt: (v) => `${xLabel} = ${v}`, play: false });
  const stats = H("div", { class: "x2-stats" });
  const verdictRow = H("div", { style: rowStyle });
  const bannerSlot = H("div");
  stage.append(H("div", { style: "text-align:center;font-size:15px;padding:4px 0" }, [tex(eqTex)]), canvas, xSl.el, stats, verdictRow, bannerSlot);

  let answered = false;

  function drawBeam(lhs, rhs) {
    clear(svg);
    const diff = lhs - rhs;
    const clamped = Math.max(-1, Math.min(1, diff / (Math.max(10, Math.abs(lhs), Math.abs(rhs)) * 0.6)));
    const deg = clamped * 16;
    const rad = (deg * Math.PI) / 180;
    const cx = SW / 2, cy = 112, half = 175;
    const lx = cx - Math.cos(rad) * half, ly = cy - Math.sin(rad) * half;
    const rx = cx + Math.cos(rad) * half, ry = cy + Math.sin(rad) * half;
    const eq = Math.abs(diff) < 1e-9;

    // Fulcrum & base
    S("polygon", { points: `${cx},118 ${cx - 24},158 ${cx + 24},158`, fill: eq ? "#059669" : "#e11d48", opacity: 0.9 }, svg);
    S("rect", { x: cx - 70, y: 158, width: 140, height: 10, rx: 5, fill: "#334155" }, svg);

    // Beam
    S("line", { x1: lx, y1: ly, x2: rx, y2: ry, stroke: eq ? "#059669" : "#0f172a", "stroke-width": 7, "stroke-linecap": "round" }, svg);
    S("circle", { cx, cy: 112, r: 7, fill: "#fff", stroke: "#0f172a", "stroke-width": 2.5 }, svg);

    // Pans
    const drawPan = (px, py, lbl, val, col, bg) => {
      S("line", { x1: px, y1: py, x2: px, y2: py - 24, stroke: "#64748b", "stroke-width": 2 }, svg);
      S("rect", { x: px - 58, y: py - 68, width: 116, height: 44, rx: 10, fill: bg, stroke: col, "stroke-width": 2.2 }, svg);
      T(svg, px, py - 50, lbl, { "text-anchor": "middle", "font-size": 10.5, "font-weight": 800, fill: col });
      T(svg, px, py - 32, String(val), { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: "#0f172a" });
    };
    drawPan(lx, ly, "L.H.S.", lhs, eq ? "#047857" : "#1d4ed8", eq ? "#ecfdf5" : "#eff6ff");
    drawPan(rx, ry, "R.H.S.", rhs, eq ? "#047857" : "#b45309", eq ? "#ecfdf5" : "#fffbeb");

    T(svg, cx, 24, eq ? "L.H.S. = R.H.S.  (Balanced!)" : `L.H.S. ≠ R.H.S.  (Difference = ${diff})`, {
      "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: eq ? "#047857" : "#be123c",
    });
  }

  function render() {
    const v = xSl.get();
    const { lhs, rhs } = evalFn(v);
    drawBeam(lhs, rhs);
    const subTag = yFixed !== null ? ` (${xLabel} = ${v}, y = ${yFixed})` : ` (${xLabel} = ${v})`;
    stats.replaceChildren(
      stat("L.H.S." + subTag, tex(String(lhs)), "blue"),
      stat("R.H.S." + subTag, tex(String(rhs)), lhs === rhs ? "em" : "coral"),
    );
    stats.querySelectorAll(".k").forEach((el) => { el.style.textTransform = "none"; });
    if (!answered) {
      bannerSlot.replaceChildren(banner("wait", "Try at least 2 values, then decide: Is it an identity?", null, null));
    }
  }

  const bYes = H("button", { class: "x2-btn em" }, ["YES — It IS an identity"]);
  const bNo = H("button", { class: "x2-btn coral" }, ["NO — NOT an identity"]);
  function pick(yes) {
    if (yes === isIdentity) {
      answered = true;
      (yes ? bYes : bNo).className = "x2-btn em";
      (yes ? bNo : bYes).disabled = true;
      bannerSlot.replaceChildren(banner("done",
        isIdentity ? "Verified! Both sides simplify to the exact same expression!" : "Caught! A single mismatch proves it is NOT an identity!",
        [tex(`\\text{L.H.S.} = ${lhsTex}`), tex(`\\text{R.H.S.} = ${rhsTex}`)],
        tex(verdictTex)));
    } else {
      bannerSlot.replaceChildren(banner("err", "Slide x to another value and check the balance beam again!", null, null));
    }
  }
  bYes.addEventListener("click", () => pick(true));
  bNo.addEventListener("click", () => pick(false));
  verdictRow.append(bYes, bNo);

  xSl.on(render); render();
  return root;
}

/* ── Engine 2: Expand & Compare Coefficient Matcher ── */
function coeffMatcher({ title, eqTex, expandedSteps, pairs, finalTex }) {
  const { root, stage } = shell(title, "vio", [
    "Expand, then match the ", H("b", {}, ["same powers of x"]), " to unlock every unknown!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Step 1 · Original Identity", "#6d28d9", "#f5f3ff"),
    H("div", { style: "text-align:center;font-size:15px" }, [tex(eqTex)]),
  ]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  const s2 = H("div", { style: cardStyle }, [
    stepTag("Step 2 · Expanded Both Sides", "#1d4ed8", "#eff6ff"),
    ...expandedSteps.map((st) => H("div", { style: "text-align:center;font-size:14.5px" }, [tex(st)])),
  ]);
  flow.append(s2);

  const s3 = H("div", { style: cardStyle }, [
    stepTag("Step 3 · Match Like Coefficients", "#0f766e", "#f0fdfa"),
  ]);
  const solved = pairs.map(() => false);
  const grid = H("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px" });

  pairs.forEach((p, idx) => {
    const colBox = H("div", { style: `border:1.5px solid ${p.color}55;background:${p.bg};border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;align-items:center` }, [
      H("div", { style: `font-size:11px;font-weight:800;color:${p.color}` }, [tex(p.termLbl)]),
      tex(p.eq),
    ]);
    const brow = H("div", { style: rowStyle });
    const fb = H("div", { style: "font-size:12px;min-height:16px;text-align:center" }, []);
    p.choices.forEach((c) => {
      const b = H("button", { class: "x2-btn sm" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (solved[idx]) return;
        if (c.ok) {
          solved[idx] = true;
          b.className = "x2-btn em sm";
          brow.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          fb.style.color = "#047857";
          fb.replaceChildren(tex(p.okTex));
          update();
        } else {
          b.className = "x2-btn coral sm";
          fb.style.color = "#be123c";
          fb.textContent = c.hint || "Check the sign carefully!";
        }
      });
      brow.append(b);
    });
    colBox.append(brow, fb);
    grid.append(colBox);
  });
  s3.append(grid);
  flow.append(s3);

  function update() {
    const cnt = solved.filter(Boolean).length;
    if (cnt === pairs.length) {
      const s4 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
        stepTag("Final Answer", "#047857", "#d1fae5"),
        H("div", { style: "text-align:center;font-size:16px" }, [tex(finalTex)]),
      ]);
      flow.append(s4);
      bannerSlot.replaceChildren(banner("done", "All coefficients matched!", [tex(eqTex)], tex(finalTex)));
    } else {
      bannerSlot.replaceChildren(banner("wait", `Solved ${cnt} / ${pairs.length} coefficient equations — keep going!`, null, null));
    }
  }
  update();
  return root;
}

/* ── Q32: LCM=18 Fraction Denominator Canceller + Sign Trap ── */
function q32() {
  const { root, stage } = shell("LCM Fraction Lab", "cut", [
    "Choose the ", H("b", {}, ["LCM"]), " of 6, 9, and 18, cancel the denominators, and catch the ", H("b", {}, ["minus sign trap"]), "!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Step 1 · Pick Common Denominator (LCM)", "#1d4ed8", "#eff6ff"),
    H("div", { style: "text-align:center;font-size:15.5px" }, [tex("\\dfrac{m+2}{6} - \\dfrac{4m+1}{9} \\;\\overset{?}{=}\\; \\dfrac{5m-4}{18}")]),
  ]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  const lcmRow = H("div", { style: rowStyle });
  const hint1 = H("div", { style: "text-align:center;font-size:12px;color:#475569" }, []);
  let lcmDone = false;

  [6, 9, 18, 36].forEach((val) => {
    const b = H("button", { class: "x2-btn" }, [tex(String(val))]);
    b.addEventListener("click", () => {
      if (lcmDone) return;
      if (val === 18) {
        lcmDone = true;
        b.className = "x2-btn em";
        lcmRow.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
        hint1.style.color = "#047857";
        hint1.replaceChildren(tex("\\text{LCM}(6, 9, 18) = 18\\checkmark"));
        showCancel();
      } else {
        b.className = "x2-btn coral";
        hint1.style.color = "#be123c";
        hint1.textContent = val === 36 ? "36 works, but 18 is the LEAST common multiple!" : `${val} is not divisible by both 6 and 9!`;
      }
    });
    lcmRow.append(b);
  });
  s1.append(lcmRow, hint1);

  function showCancel() {
    const s2 = H("div", { style: cardStyle }, [
      stepTag("Step 2 · Convert L.H.S. Over 18 (Tap Both Terms!)", "#0f766e", "#f0fdfa"),
    ]);
    const tDone = [false, false];
    const items = [
      { raw: "\\dfrac{m+2}{6}", res: "\\dfrac{3(m+2)}{18}", mult: "×3" },
      { raw: "-\\dfrac{4m+1}{9}", res: "-\\dfrac{2(4m+1)}{18}", mult: "×2" },
    ];
    const row = H("div", { style: rowStyle });
    items.forEach((it, i) => {
      const b = H("button", { class: "x2-btn amb", style: "min-width:170px;display:flex;flex-direction:column;align-items:center;gap:3px" }, [
        tex(it.raw), H("span", { style: "font-size:10.5px" }, [`Tap to multiply top & bottom (${it.mult})`]),
      ]);
      b.addEventListener("click", () => {
        if (tDone[i]) return;
        tDone[i] = true;
        b.className = "x2-btn em";
        b.replaceChildren(tex(`${it.raw} = ${it.res}`));
        if (tDone.every(Boolean)) showTrap();
      });
      row.append(b);
    });
    s2.append(row);
    flow.append(s2);
    bannerSlot.replaceChildren(banner("wait", "Tap both L.H.S. fractions to put them over 18!", null, null));
  }

  function showTrap() {
    const s3 = H("div", { style: cardStyle + ";border-color:#f59e0b;background:#fffbeb" }, [
      stepTag("Step 3 · Catch the Sign Trap!", "#b45309", "#fef3c7"),
      H("div", { style: "text-align:center;font-size:15px" }, [tex("3(m+2) - 2(4m+1) = 3m + 6 \\;\\;\\mathbf{?}")]),
    ]);
    const row = H("div", { style: rowStyle });
    const fb = H("div", { style: "text-align:center;font-size:12px" }, []);
    let done = false;
    [
      { label: "-8m + 2", ok: false, hint: "Careful! −2 × (+1) = −2, NOT +2!" },
      { label: "-8m - 2", ok: true },
      { label: "+8m - 2", ok: false, hint: "The minus sign applies to BOTH terms inside!" },
    ].forEach((c) => {
      const b = H("button", { class: "x2-btn" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (done) return;
        if (c.ok) {
          done = true;
          b.className = "x2-btn em";
          row.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          const s4 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
            stepTag("Step 4 · Compare L.H.S. vs R.H.S.", "#047857", "#d1fae5"),
            H("div", { style: "text-align:center;font-size:15px" }, [tex("\\text{L.H.S.} = \\dfrac{-5m + 4}{18} \\;\\neq\\; \\dfrac{5m - 4}{18} = \\text{R.H.S.}")]),
          ]);
          flow.append(s4);
          bannerSlot.replaceChildren(banner("done", "Opposite signs — definitely NOT an identity!", [tex("\\dfrac{-5m+4}{18} \\neq \\dfrac{5m-4}{18}")], "Not an identity"));
        } else {
          b.className = "x2-btn coral";
          fb.style.color = "#be123c";
          fb.textContent = c.hint;
        }
      });
      row.append(b);
    });
    s3.append(row, fb);
    flow.append(s3);
    bannerSlot.replaceChildren(banner("wait", "Expand −2(4m + 1) carefully!", null, null));
  }

  bannerSlot.replaceChildren(banner("wait", "Start by picking the LCM of 6, 9, and 18!", null, null));
  return root;
}

/* ── Q34: Identity Proof + Mental Calculation Slider (u = 150 -> 1359) ── */
function q34() {
  const { root, stage } = shell("Mental Shortcut", "lab", [
    "Prove ", tex("(2u+3)^2 - u(4u+3) \\equiv 9u+9"), ", then slide ", tex("u"), " to ", tex("150"), " to evaluate ", tex("303^2 - 150\\times 603"), " instantly!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Part (a) · Cancel the 4u² Terms", "#1d4ed8", "#eff6ff"),
    H("div", { style: "text-align:center;font-size:14.5px" }, [tex("(4u^2 + 12u + 9) - (4u^2 + 3u)")]),
  ]);
  const cancelBtn = H("button", { class: "x2-btn amb", style: "align-self:center" }, ["Cancel +4u² & −4u²"]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  let canceled = false;
  cancelBtn.addEventListener("click", () => {
    if (canceled) return;
    canceled = true;
    cancelBtn.className = "x2-btn em";
    cancelBtn.disabled = true;
    cancelBtn.textContent = "Cancelled! 12u − 3u + 9 = 9u + 9 ✓";
    const s2 = H("div", { style: cardStyle }, [
      stepTag("Part (b) · Slide u to Match 303² − 150 × 603", "#0f766e", "#f0fdfa"),
    ]);
    const uSl = slider({ label: "Choose u", min: 50, max: 200, step: 10, value: 100, fmt: (v) => `u = ${v}`, play: false });
    const stats = H("div", { class: "x2-stats" });
    s2.append(uSl.el, stats);
    flow.append(s2);

    const upd = () => {
      const u = uSl.get();
      const a = 2 * u + 3, b = 4 * u + 3, val = 9 * u + 9;
      const ok = u === 150;
      stats.replaceChildren(
        stat("Pattern (2u+3)² − u(4u+3)", tex(`${a}^2 - ${u}\\times ${b}`), ok ? "em" : "blue"),
        stat("Shortcut 9u + 9", tex(`9(${u}) + 9 = ${val}`), ok ? "em" : "vio"),
      );
      bannerSlot.replaceChildren(ok
        ? banner("done", "Exact match! u = 150 turns a huge subtraction into 9(150) + 9!", [tex("303^2 - 150 \\times 603 = 9(150) + 9 = 1359")], "1359")
        : banner("wait", `Slide u until (2u+3) hits 303 and (4u+3) hits 603! (Now: ${a}, ${b})`, null, null));
    };
    uSl.on(upd); upd();
  });
  s1.append(cancelBtn);
  bannerSlot.replaceChildren(banner("wait", "Tap to cancel the matching 4u² terms first!", null, null));
  return root;
}

/* ── Engine 3: Zero-Out Substitution Sniper Lab (Q37, Q38) ── */
function zeroSniper({ title, eqTex, missions, finalTex }) {
  const { root, stage } = shell(title, "cut", [
    "Choose the ", H("b", {}, ["magic substitution"]), " that kills the unwanted bracket to zero!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Identity", "#0f172a", "#f1f5f9"),
    H("div", { style: "text-align:center;font-size:15px" }, [tex(eqTex)]),
  ]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  let step = 0;
  function showMission(i) {
    const ms = missions[i];
    const card = H("div", { style: cardStyle }, [
      stepTag(`Shot ${i + 1} · ${ms.goal}`, ms.color, ms.bg),
      H("div", { style: "text-align:center;font-size:13.5px" }, [tex(ms.promptTex)]),
    ]);
    const row = H("div", { style: rowStyle });
    const fb = H("div", { style: "text-align:center;font-size:12.5px;min-height:18px" }, []);
    let solved = false;
    ms.choices.forEach((c) => {
      const b = H("button", { class: "x2-btn" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (solved) return;
        if (c.ok) {
          solved = true;
          b.className = "x2-btn em";
          row.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          fb.style.color = "#047857";
          fb.replaceChildren(tex(ms.resultTex));
          step++;
          if (step < missions.length) {
            showMission(step);
            bannerSlot.replaceChildren(banner("wait", `Direct hit! Now load Shot ${step + 1}!`, null, null));
          } else {
            const sEnd = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
              stepTag("All Unknowns Unlocked", "#047857", "#d1fae5"),
              H("div", { style: "text-align:center;font-size:16px" }, [tex(finalTex)]),
            ]);
            flow.append(sEnd);
            bannerSlot.replaceChildren(banner("done", "Every unknown isolated with zero messy expansion!", [tex(finalTex)], tex(finalTex)));
          }
        } else {
          b.className = "x2-btn coral";
          fb.style.color = "#be123c";
          fb.textContent = c.hint || "That does not zero out the target bracket!";
        }
      });
      row.append(b);
    });
    card.append(row, fb);
    flow.append(card);
  }
  showMission(0);
  bannerSlot.replaceChildren(banner("wait", "Pick the smart substitution for Shot 1!", null, null));
  return root;
}

const q4 = () => balanceLab({
  title: "Identity Balance",
  eqTex: "-5(7 - x) + 3 \\;\\overset{?}{=}\\; 5x - 32",
  lhsTex: "-35 + 5x + 3 = 5x - 32",
  rhsTex: "5x - 32",
  evalFn: (x) => ({ lhs: -5 * (7 - x) + 3, rhs: 5 * x - 32 }),
  isIdentity: true,
  verdictTex: "\\text{Identity!}",
});

const q10 = () => balanceLab({
  title: "Identity Balance",
  eqTex: "(2x-3y)(3x+4y) \\;\\overset{?}{=}\\; 6x^2+xy-12y^2 \\quad (y=1)",
  lhsTex: "6x^2 - xy - 12y^2",
  rhsTex: "6x^2 + xy - 12y^2",
  evalFn: (x) => ({ lhs: (2 * x - 3) * (3 * x + 4), rhs: 6 * x * x + x - 12 }),
  isIdentity: false,
  yFixed: 1,
  verdictTex: "\\text{Not an identity}",
});

const q12 = () => balanceLab({
  title: "Identity Balance",
  eqTex: "3(2x+4)+4(6-x) \\;\\overset{?}{=}\\; 2(x+18)",
  lhsTex: "6x + 12 + 24 - 4x = 2x + 36",
  rhsTex: "2x + 36",
  evalFn: (x) => ({ lhs: 3 * (2 * x + 4) + 4 * (6 - x), rhs: 2 * (x + 18) }),
  isIdentity: true,
  verdictTex: "\\text{Identity!}",
});

const q13 = () => balanceLab({
  title: "Identity Balance",
  eqTex: "x^2-(x-1)(x+3) \\;\\overset{?}{=}\\; 3(1+3x)-4(x+1)",
  lhsTex: "-2x + 3",
  rhsTex: "5x - 1",
  evalFn: (x) => ({ lhs: x * x - (x - 1) * (x + 3), rhs: 3 * (1 + 3 * x) - 4 * (x + 1) }),
  isIdentity: false,
  verdictTex: "\\text{Not an identity}",
});

const q18 = () => coeffMatcher({
  title: "Coeff Matcher",
  eqTex: "-8x^2 - 3x \\equiv Ax^2 + Bx",
  expandedSteps: ["-8x^2 - 3x \\equiv Ax^2 + Bx"],
  pairs: [
    { termLbl: "x^2 \\text{ term}", color: "#2563eb", bg: "#eff6ff", eq: "A = ?", choices: [{ label: "-8", ok: true }, { label: "8", ok: false }, { label: "-3", ok: false }], okTex: "A = -8\\checkmark" },
    { termLbl: "x \\text{ term}", color: "#d97706", bg: "#fffbeb", eq: "B = ?", choices: [{ label: "3", ok: false }, { label: "-3", ok: true }, { label: "-8", ok: false }], okTex: "B = -3\\checkmark" },
  ],
  finalTex: "A = -8,\\; B = -3",
});

const q20 = () => coeffMatcher({
  title: "Expand & Match",
  eqTex: "(3x + 4) - 3(2x - 1) \\equiv Ax + B",
  expandedSteps: ["\\text{L.H.S.} = 3x + 4 - 6x + 3 = -3x + 7"],
  pairs: [
    { termLbl: "x \\text{ term}", color: "#2563eb", bg: "#eff6ff", eq: "A = ?", choices: [{ label: "-3", ok: true }, { label: "3", ok: false }, { label: "9", ok: false }], okTex: "A = -3\\checkmark" },
    { termLbl: "\\text{constant}", color: "#d97706", bg: "#fffbeb", eq: "B = ?", choices: [{ label: "1", ok: false, hint: "−3 × (−1) = +3!" }, { label: "7", ok: true }, { label: "3", ok: false }], okTex: "B = 7\\checkmark" },
  ],
  finalTex: "A = -3,\\; B = 7",
});

const q23 = () => coeffMatcher({
  title: "FOIL & Match",
  eqTex: "(3x + 5)(2x - 3) \\equiv Ax^2 + Bx + C",
  expandedSteps: ["\\text{L.H.S.} = 6x^2 - 9x + 10x - 15 = 6x^2 + x - 15"],
  pairs: [
    { termLbl: "x^2", color: "#2563eb", bg: "#eff6ff", eq: "A = ?", choices: [{ label: "6", ok: true }, { label: "5", ok: false }], okTex: "A = 6\\checkmark" },
    { termLbl: "x", color: "#d97706", bg: "#fffbeb", eq: "B = ?", choices: [{ label: "-1", ok: false }, { label: "1", ok: true }, { label: "19", ok: false }], okTex: "B = 1\\checkmark" },
    { termLbl: "\\text{const}", color: "#7c3aed", bg: "#f5f3ff", eq: "C = ?", choices: [{ label: "-15", ok: true }, { label: "15", ok: false }], okTex: "C = -15\\checkmark" },
  ],
  finalTex: "A = 6,\\; B = 1,\\; C = -15",
});

const q25 = () => coeffMatcher({
  title: "Missing x² Term!",
  eqTex: "2(4x - 3) + 2 \\equiv Ax^2 + Bx + C",
  expandedSteps: ["\\text{L.H.S.} = 0x^2 + 8x - 4"],
  pairs: [
    { termLbl: "x^2", color: "#2563eb", bg: "#eff6ff", eq: "A = ?", choices: [{ label: "0", ok: true }, { label: "1", ok: false, hint: "No x² term means coeff 0!" }], okTex: "A = 0\\checkmark" },
    { termLbl: "x", color: "#d97706", bg: "#fffbeb", eq: "B = ?", choices: [{ label: "8", ok: true }, { label: "4", ok: false }], okTex: "B = 8\\checkmark" },
    { termLbl: "\\text{const}", color: "#7c3aed", bg: "#f5f3ff", eq: "C = ?", choices: [{ label: "-4", ok: true }, { label: "-6", ok: false, hint: "−6 + 2 = −4!" }], okTex: "C = -4\\checkmark" },
  ],
  finalTex: "A = 0,\\; B = 8,\\; C = -4",
});

const q27 = () => coeffMatcher({
  title: "Chain Solve A → B",
  eqTex: "x^2 - 2x + A(x - 1) + 1 \\equiv x^2 + B",
  expandedSteps: ["\\text{L.H.S.} = x^2 + (A - 2)x + (1 - A)"],
  pairs: [
    { termLbl: "x \\text{ term}", color: "#2563eb", bg: "#eff6ff", eq: "A - 2 = 0", choices: [{ label: "A = 2", ok: true }, { label: "A = -2", ok: false }], okTex: "A = 2\\checkmark" },
    { termLbl: "\\text{const}", color: "#d97706", bg: "#fffbeb", eq: "B = 1 - A", choices: [{ label: "B = -1", ok: true }, { label: "B = 3", ok: false, hint: "1 − 2 = −1!" }], okTex: "B = -1\\checkmark" },
  ],
  finalTex: "A = 2,\\; B = -1",
});

const q30 = () => coeffMatcher({
  title: "Two-Side Match",
  eqTex: "3(x^2 - 1) + Ax + 15 \\equiv (B - x)(Cx - 2)",
  expandedSteps: [
    "\\text{L.H.S.} = 3x^2 + Ax + 12",
    "\\text{R.H.S.} = -Cx^2 + (BC + 2)x - 2B",
  ],
  pairs: [
    { termLbl: "x^2", color: "#2563eb", bg: "#eff6ff", eq: "-C = 3", choices: [{ label: "C = -3", ok: true }, { label: "C = 3", ok: false }], okTex: "C = -3\\checkmark" },
    { termLbl: "\\text{const}", color: "#7c3aed", bg: "#f5f3ff", eq: "-2B = 12", choices: [{ label: "B = -6", ok: true }, { label: "B = 6", ok: false }], okTex: "B = -6\\checkmark" },
    { termLbl: "x", color: "#d97706", bg: "#fffbeb", eq: "A = BC + 2", choices: [{ label: "A = 20", ok: true }, { label: "A = -16", ok: false, hint: "(−6)(−3) = +18, + 2 = 20!" }], okTex: "A = 20\\checkmark" },
  ],
  finalTex: "A = 20,\\; B = -6,\\; C = -3",
});

const q35 = () => coeffMatcher({
  title: "Fraction Coeffs",
  eqTex: "3(x + k)^2 - 1 \\equiv (mx + 3)x + n",
  expandedSteps: [
    "\\text{L.H.S.} = 3x^2 + 6kx + (3k^2 - 1)",
    "\\text{R.H.S.} = mx^2 + 3x + n",
  ],
  pairs: [
    { termLbl: "x^2", color: "#2563eb", bg: "#eff6ff", eq: "m = ?", choices: [{ label: "m = 3", ok: true }, { label: "m = 1", ok: false }], okTex: "m = 3\\checkmark" },
    { termLbl: "x", color: "#d97706", bg: "#fffbeb", eq: "6k = 3", choices: [{ label: "k = \\dfrac{1}{2}", ok: true }, { label: "k = 2", ok: false }], okTex: "k = \\dfrac{1}{2}\\checkmark" },
    { termLbl: "\\text{const}", color: "#7c3aed", bg: "#f5f3ff", eq: "n = 3k^2 - 1", choices: [{ label: "n = -\\dfrac{1}{4}", ok: true }, { label: "n = \\dfrac{1}{4}", ok: false, hint: "Three quarters minus one is negative one quarter!" }], okTex: "n = -\\dfrac{1}{4}\\checkmark" },
  ],
  finalTex: "k = \\dfrac{1}{2},\\; m = 3,\\; n = -\\dfrac{1}{4}",
});

const q37 = () => zeroSniper({
  title: "Zero-Out Sniper",
  eqTex: "2x^2 - px(x - 3) \\equiv qx(x + 4) - 22x",
  missions: [
    {
      goal: "Eliminate p to find q",
      color: "#2563eb", bg: "#eff6ff",
      promptTex: "\\text{Which value makes } (x - 3) = 0\\text{?}",
      choices: [
        { label: "x = 3", ok: true },
        { label: "x = -3", ok: false, hint: "−3 − 3 = −6 ≠ 0!" },
        { label: "x = 4", ok: false },
      ],
      resultTex: "18 = 21q - 66 \\implies q = 4\\checkmark",
    },
    {
      goal: "Eliminate q to find p",
      color: "#d97706", bg: "#fffbeb",
      promptTex: "\\text{Which value makes } (x + 4) = 0\\text{?}",
      choices: [
        { label: "x = 4", ok: false, hint: "4 + 4 = 8 ≠ 0!" },
        { label: "x = -4", ok: true },
        { label: "x = 0", ok: false, hint: "x = 0 kills both p and q!" },
      ],
      resultTex: "32 - 28p = 88 \\implies p = -2\\checkmark",
    },
  ],
  finalTex: "p = -2,\\; q = 4",
});

const q38 = () => zeroSniper({
  title: "2-Var Zero Sniper",
  eqTex: "P(5x+4y)^2 + Q(3x-2y)^2 \\equiv 363x^2 + Ry(3x-2y)",
  missions: [
    {
      goal: "Kill (3x − 2y) to isolate P",
      color: "#2563eb", bg: "#eff6ff",
      promptTex: "\\text{Pick } (x, y) \\text{ so } 3x - 2y = 0\\text{!}",
      choices: [
        { label: "(2, 3)", ok: true },
        { label: "(3, 2)", ok: false, hint: "3(3) − 2(2) = 5 ≠ 0!" },
        { label: "(1, 1)", ok: false },
      ],
      resultTex: "P(22)^2 = 363(4) \\implies 484P = 1452 \\implies P = 3\\checkmark",
    },
    {
      goal: "Kill y to isolate Q",
      color: "#0f766e", bg: "#f0fdfa",
      promptTex: "\\text{Pick } (x, y) \\text{ so } y = 0 \\text{ (and } x \\neq 0\\text{)!}",
      choices: [
        { label: "(1, 0)", ok: true },
        { label: "(0, 1)", ok: false, hint: "That kills x, not y!" },
      ],
      resultTex: "3(5)^2 + Q(3)^2 = 363 \\implies 9Q = 288 \\implies Q = 32\\checkmark",
    },
    {
      goal: "Plug simple values to find R",
      color: "#d97706", bg: "#fffbeb",
      promptTex: "\\text{Pick } (x, y) \\text{ so } 363x^2 = 0\\text{!}",
      choices: [
        { label: "(0, 1)", ok: true },
        { label: "(2, 3)", ok: false, hint: "That also kills R!" },
      ],
      resultTex: "3(16) + 32(4) = R(1)(-2) \\implies 176 = -2R \\implies R = -88\\checkmark",
    },
  ],
  finalTex: "P = 3,\\; Q = 32,\\; R = -88",
});

export const WIDGETS = {
  q4, q10, q12, q13, q18, q20, q23, q25, q27, q30, q32, q34, q35, q37, q38,
};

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
