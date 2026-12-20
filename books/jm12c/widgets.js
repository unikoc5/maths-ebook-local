/**
 * Interactive tools for S2 JM12 (C) Identities and Factorization.
 * 21 diamond questions: q2, q8, q14, q20, q22, q27, q32, q36, q40, q45, q48,
 *                       q50, q59, q66, q68, q70, q71, q76, q78, q81, q83.
 * Varied hands-on mechanics:
 *   - Interactive SVG (a + b)^2 / (a - b)^2 Area-Square Builder (click tiles + live sliders)
 *   - Fraction-Coefficient Expansion & Cancellation Verifier (q20, q22)
 *   - Perfect-Square Pattern Detector (identify a, b, verify middle term 2ab, factorize!)
 *   - SVG a^2 - b^2 Cut-and-Rearrange Lab (slice b^2 corner, slide strip into (a+b)(a-b))
 *   - Cascading Difference-of-Squares Chain (q59, q78)
 *   - Bracket Sign-Flip & Hidden Common-Factor Extractor (q71, q76)
 *   - 3+1 / 3+3 Grouping -> Perfect Square -> Difference of Squares Lab (q81, q83)
 * 100% English, 100% LaTeX (tex()), continuous downward extension.
 */

import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px";
const rowStyle = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center";
const stepTag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

/* ── Engine 1: Interactive SVG Perfect-Square Area Builder ── */
function psAreaBuilder({ title, exprTex, aTex, bTex, isMinus = false, a2Tex, midTex, b2Tex, finalTex }) {
  const { root, stage } = shell(title, "lab", [
    "Tap all ", H("b", {}, ["3 identity pieces"]), " (",
    tex("a^2"), ", ", tex(isMinus ? "-2ab" : "+2ab"), ", ", tex("b^2"), ") to build the expansion!",
  ]);
  const svg = scene(SW, 224); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const slots = H("div", { style: rowStyle });
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(H("div", { style: "text-align:center;font-size:15.5px" }, [tex(exprTex)]), canvas, slots, flow, bannerSlot);

  const built = { a2: false, ab: false, b2: false };

  function draw() {
    clear(svg);
    const ox = 225, oy = 26, sa = 112, sb = 58;
    const total = sa + sb;

    // Outer frame
    S("rect", { x: ox, y: oy, width: total, height: total, rx: 4, fill: "#f8fafc", stroke: "#94a3b8", "stroke-width": 1.6, "stroke-dasharray": "5,4" }, svg);

    // Top-left: a^2
    S("rect", { x: ox, y: oy, width: sa, height: sa, fill: built.a2 ? "#dbeafe" : "#f1f5f9", stroke: built.a2 ? "#2563eb" : "#cbd5e1", "stroke-width": 2 }, svg);
    T(svg, ox + sa / 2, oy + sa / 2 + 5, built.a2 ? "a²" : "?", { "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: built.a2 ? "#1d4ed8" : "#94a3b8" });

    // Top-right & Bottom-left: ab rectangles
    const abFill = built.ab ? (isMinus ? "#ffe4e6" : "#fef3c7") : "#f1f5f9";
    const abStroke = built.ab ? (isMinus ? "#e11d48" : "#d97706") : "#cbd5e1";
    const abTxt = built.ab ? (isMinus ? "−ab" : "+ab") : "?";
    const abCol = built.ab ? (isMinus ? "#be123c" : "#b45309") : "#94a3b8";

    S("rect", { x: ox + sa, y: oy, width: sb, height: sa, fill: abFill, stroke: abStroke, "stroke-width": 2 }, svg);
    T(svg, ox + sa + sb / 2, oy + sa / 2 + 5, abTxt, { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: abCol });

    S("rect", { x: ox, y: oy + sa, width: sa, height: sb, fill: abFill, stroke: abStroke, "stroke-width": 2 }, svg);
    T(svg, ox + sa / 2, oy + sa + sb / 2 + 5, abTxt, { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: abCol });

    // Bottom-right: b^2
    S("rect", { x: ox + sa, y: oy + sa, width: sb, height: sb, fill: built.b2 ? "#d1fae5" : "#f1f5f9", stroke: built.b2 ? "#059669" : "#cbd5e1", "stroke-width": 2 }, svg);
    T(svg, ox + sa + sb / 2, oy + sa + sb / 2 + 5, built.b2 ? (isMinus ? "+b²" : "b²") : "?", { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: built.b2 ? "#047857" : "#94a3b8" });

    // Dimension labels
    T(svg, ox + sa / 2, oy - 8, "a", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox + sa + sb / 2, oy - 8, "b", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#047857" });
    T(svg, ox - 12, oy + sa / 2 + 5, "a", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#1d4ed8" });
    T(svg, ox - 12, oy + sa + sb / 2 + 5, "b", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#047857" });

    T(svg, ox + total / 2, oy + total + 19, isMinus ? "(a − b)² = a² − 2ab + b²" : "(a + b)² = a² + 2ab + b²", {
      "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#334155",
    });
  }

  const pieces = [
    { key: "a2", label: `(${aTex})^2`, val: a2Tex, col: "blue" },
    { key: "ab", label: `${isMinus ? "-" : "+"}2(${aTex})(${bTex})`, val: midTex, col: isMinus ? "coral" : "amb" },
    { key: "b2", label: `+(${bTex})^2`, val: b2Tex, col: "em" },
  ];

  pieces.forEach((p) => {
    const b = H("button", { class: `x2-btn ${p.key === "ab" ? "amb" : ""}`, style: "display:flex;flex-direction:column;align-items:center;gap:2px;min-width:135px" }, [
      tex(p.label),
      H("span", { style: "font-size:10.5px;opacity:.85" }, ["Tap to compute"]),
    ]);
    b.addEventListener("click", () => {
      if (built[p.key]) return;
      built[p.key] = true;
      b.className = "x2-btn em";
      b.replaceChildren(tex(`${p.label} = ${p.val}`));
      draw();
      if (built.a2 && built.ab && built.b2) {
        const card = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
          stepTag("Combined Expansion", "#047857", "#d1fae5"),
          H("div", { style: "text-align:center;font-size:15.5px" }, [tex(`${exprTex} = ${finalTex}`)]),
        ]);
        flow.append(card);
        bannerSlot.replaceChildren(banner("done", "All 3 pieces assembled!", [tex(`${exprTex} = ${finalTex}`)], tex(finalTex)));
      } else {
        const left = 3 - Object.values(built).filter(Boolean).length;
        bannerSlot.replaceChildren(banner("wait", `${left} more piece${left > 1 ? "s" : ""} to place on the square!`, null, null));
      }
    });
    slots.append(b);
  });

  draw();
  bannerSlot.replaceChildren(banner("wait", "Tap each piece below to light up its region on the square!", null, null));
  return root;
}

/* ── Engine 2: Perfect-Square Reverse Detector (factor a^2 ± 2ab + b^2) ── */
function psFactorLab({ title, exprTex, aChoices, correctA, bChoices, correctB, isMinus = false, middleCheckTex, finalTex, rearrangedNote = null }) {
  const { root, stage } = shell(title, "vio", [
    "Identify ", tex("a"), " and ", tex("b"), " from the square terms, verify the middle term ",
    tex(isMinus ? "-2ab" : "+2ab"), ", and lock the bracket!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Step 1 · Spot the Two Perfect Squares", "#6d28d9", "#f5f3ff"),
    H("div", { style: "text-align:center;font-size:16px" }, [tex(exprTex)]),
  ]);
  if (rearrangedNote) {
    s1.append(H("div", { style: "text-align:center;font-size:12.5px;color:#b45309;font-weight:700" }, [tex(rearrangedNote)]));
  }
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  let aOk = false, bOk = false;
  const pickGrid = H("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px" });

  const mkCol = (lbl, choices, cb, color, bg) => {
    const col = H("div", { style: `border:1.5px solid ${color}55;background:${bg};border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;align-items:center` }, [
      H("div", { style: `font-size:11px;font-weight:800;color:${color}` }, [tex(lbl)]),
    ]);
    const row = H("div", { style: rowStyle });
    const fb = H("div", { style: "font-size:11.5px;min-height:15px" }, []);
    let done = false;
    choices.forEach((c) => {
      const b = H("button", { class: "x2-btn sm" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (done) return;
        if (c.ok) {
          done = true;
          b.className = "x2-btn em sm";
          row.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          fb.style.color = "#047857";
          fb.textContent = "Matched!";
          cb();
        } else {
          b.className = "x2-btn coral sm";
          fb.style.color = "#be123c";
          fb.textContent = c.hint || "Square that to check!";
        }
      });
      row.append(b);
    });
    col.append(row, fb);
    return col;
  };

  const checkBoth = () => {
    if (!(aOk && bOk)) {
      bannerSlot.replaceChildren(banner("wait", "Now find the other square root!", null, null));
      return;
    }
    const s2 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
      stepTag("Step 2 · Verify Middle Term & Factorize", "#047857", "#d1fae5"),
      H("div", { style: "text-align:center;font-size:15px" }, [tex(middleCheckTex)]),
      H("div", { style: "text-align:center;font-size:16px;font-weight:800" }, [tex(`${exprTex} = ${finalTex}`)]),
    ]);
    flow.append(s2);
    bannerSlot.replaceChildren(banner("done", "Perfect square identity confirmed!", [tex(middleCheckTex)], tex(finalTex)));
  };

  pickGrid.append(
    mkCol("First base  a", aChoices, () => { aOk = true; checkBoth(); }, "#2563eb", "#eff6ff"),
    mkCol("Second base  b", bChoices, () => { bOk = true; checkBoth(); }, "#d97706", "#fffbeb"),
  );
  s1.append(pickGrid);
  bannerSlot.replaceChildren(banner("wait", "Pick the correct a and b whose squares appear in the polynomial!", null, null));
  return root;
}

/* ── Engine 3: SVG Cut-and-Rearrange Lab for a^2 - b^2 ── */
function diffSqLab({ title, exprTex, aTex, bTex, mode = "factor", finalTex, extraSteps = [], noteTex = null }) {
  const { root, stage } = shell(title, "cut", [
    "Click ", H("b", {}, ["Cut & Slide"]), " to turn ", tex("a^2 - b^2"),
    " into an ", tex("(a + b) \\times (a - b)"), " rectangle, then apply it to this question!",
  ]);
  const svg = scene(SW, 184); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const cutBtn = H("button", { class: "x2-btn amb" }, ["Cut & Slide into (a + b)(a − b)"]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(H("div", { style: "text-align:center;font-size:15.5px" }, [tex(exprTex)]), canvas, H("div", { style: rowStyle }, [cutBtn]), flow, bannerSlot);

  let cut = false;
  function draw() {
    clear(svg);
    const a = 112, b = 40;
    if (!cut) {
      const ox = 250, oy = 32;
      S("rect", { x: ox, y: oy, width: a, height: a - b, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2 }, svg);
      S("rect", { x: ox, y: oy + a - b, width: a - b, height: b, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2 }, svg);
      S("rect", { x: ox + a - b, y: oy + a - b, width: b, height: b, fill: "#ffe4e6", stroke: "#e11d48", "stroke-width": 2, "stroke-dasharray": "4,3" }, svg);
      T(svg, ox + a / 2, oy + (a - b) / 2 + 5, "a(a−b)", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
      T(svg, ox + (a - b) / 2, oy + a - b / 2 + 5, "b(a−b)", { "text-anchor": "middle", "font-size": 11.5, "font-weight": 800, fill: "#b45309" });
      T(svg, ox + a - b / 2, oy + a - b / 2 + 5, "−b²", { "text-anchor": "middle", "font-size": 12, "font-weight": 800, fill: "#be123c" });
      T(svg, ox + a / 2, oy - 9, "a", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#0f172a" });
      T(svg, ox - 10, oy + a / 2 + 5, "a", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#0f172a" });
      T(svg, SW / 2, oy + a + 24, "Remove the red b² corner, then rotate the amber strip!", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: "#475569" });
    } else {
      const ox = 200, oy = 56;
      S("rect", { x: ox, y: oy, width: a, height: a - b, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2 }, svg);
      S("rect", { x: ox + a, y: oy, width: b, height: a - b, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2 }, svg);
      T(svg, ox + a / 2, oy + (a - b) / 2 + 5, "a(a−b)", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 800, fill: "#1d4ed8" });
      T(svg, ox + a + b / 2, oy + (a - b) / 2 + 5, "b(a−b)", { "text-anchor": "middle", "font-size": 11, "font-weight": 800, fill: "#b45309" });
      T(svg, ox + (a + b) / 2, oy - 10, "Length = a + b", { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#047857" });
      T(svg, ox - 10, oy + (a - b) / 2 + 5, "a − b", { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#0f172a" });
      T(svg, SW / 2, oy + a - b + 34, "Area = (a + b)(a − b)  =  a² − b² ✓", { "text-anchor": "middle", "font-size": 13.5, "font-weight": 800, fill: "#047857" });
    }
  }

  let applied = false;
  cutBtn.addEventListener("click", () => {
    cut = !cut;
    cutBtn.textContent = cut ? "Reset Square" : "Cut & Slide into (a + b)(a − b)";
    cutBtn.className = cut ? "x2-btn em" : "x2-btn amb";
    draw();
    if (!applied && cut) {
      applied = true;
      const card = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
        stepTag(mode === "expand" ? `Apply a = ${aTex}, b = ${bTex}` : `Factor with a = ${aTex}, b = ${bTex}`, "#047857", "#d1fae5"),
        ...extraSteps.map((s) => H("div", { style: "text-align:center;font-size:14.5px" }, [tex(s)])),
        H("div", { style: "text-align:center;font-size:16px" }, [tex(`${exprTex} = ${finalTex}`)]),
      ]);
      if (noteTex) card.append(H("div", { style: "text-align:center;font-size:12px;color:#065f46" }, [tex(noteTex)]));
      flow.append(card);
      bannerSlot.replaceChildren(banner("done", "Difference of two squares unlocked!", [tex(`${exprTex} = ${finalTex}`)], tex(finalTex)));
    }
  });
  draw();
  bannerSlot.replaceChildren(banner("wait", "Click Cut & Slide to reveal the geometric proof & apply it!", null, null));
  return root;
}

/* ── Engine 4: Multi-Stage Chain / Sign-Flip Lab (q22, q59, q71, q76, q78, q81, q83) ── */
function stageChain({ title, badge = "vio", mission, exprTex, stages, finalTex }) {
  const { root, stage } = shell(title, badge, mission);
  const s0 = H("div", { style: cardStyle }, [
    stepTag("Starting Expression", "#0f172a", "#f1f5f9"),
    H("div", { style: "text-align:center;font-size:15.5px" }, [tex(exprTex)]),
  ]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s0, flow, bannerSlot);

  let idx = 0;
  function renderStage(i) {
    const st = stages[i];
    const card = H("div", { style: cardStyle }, [
      stepTag(`Stage ${i + 1} · ${st.tag}`, st.color || "#1d4ed8", st.bg || "#eff6ff"),
      H("div", { style: "text-align:center;font-size:14.5px" }, [tex(st.promptTex)]),
    ]);
    const row = H("div", { style: rowStyle });
    const fb = H("div", { style: "text-align:center;font-size:12px;min-height:16px" }, []);
    let done = false;
    st.choices.forEach((c) => {
      const b = H("button", { class: "x2-btn sm" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (done) return;
        if (c.ok) {
          done = true;
          b.className = "x2-btn em sm";
          row.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          fb.style.color = "#047857";
          fb.replaceChildren(tex(st.okTex));
          idx++;
          if (idx < stages.length) {
            renderStage(idx);
            bannerSlot.replaceChildren(banner("wait", `Stage ${i + 1} cleared! Now complete Stage ${idx + 1}!`, null, null));
          } else {
            const end = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
              stepTag("Final Answer", "#047857", "#d1fae5"),
              H("div", { style: "text-align:center;font-size:16px" }, [tex(`${exprTex} = ${finalTex}`)]),
            ]);
            flow.append(end);
            bannerSlot.replaceChildren(banner("done", "All stages cleared!", [tex(`${exprTex} = ${finalTex}`)], tex(finalTex)));
          }
        } else {
          b.className = "x2-btn coral sm";
          fb.style.color = "#be123c";
          fb.textContent = c.hint || "Try again — check signs and powers carefully!";
        }
      });
      row.append(b);
    });
    card.append(row, fb);
    flow.append(card);
  }
  renderStage(0);
  bannerSlot.replaceChildren(banner("wait", "Solve Stage 1 to unlock the next transformation!", null, null));
  return root;
}

/* ── All 21 Diamonds ── */
const q2 = () => psAreaBuilder({
  title: "(a+b)² Area Square", exprTex: "(x + 9)^2", aTex: "x", bTex: "9",
  a2Tex: "x^2", midTex: "18x", b2Tex: "81", finalTex: "x^2 + 18x + 81",
});

const q8 = () => psAreaBuilder({
  title: "Power-of-Power Square", exprTex: "(6k^2 + 2e^5)^2", aTex: "6k^2", bTex: "2e^5",
  a2Tex: "36k^4", midTex: "24k^2e^5", b2Tex: "4e^{10}", finalTex: "36k^4 + 24k^2e^5 + 4e^{10}",
});

const q14 = () => psAreaBuilder({
  title: "(a−b)² Area Square", exprTex: "(3p - 5k)^2", aTex: "3p", bTex: "5k", isMinus: true,
  a2Tex: "9p^2", midTex: "-30pk", b2Tex: "25k^2", finalTex: "9p^2 - 30pk + 25k^2",
});

const q20 = () => psAreaBuilder({
  title: "Fraction Square", exprTex: "\\left(\\dfrac{k}{3} - \\dfrac{m}{7}\\right)^2",
  aTex: "\\dfrac{k}{3}", bTex: "\\dfrac{m}{7}", isMinus: true,
  a2Tex: "\\dfrac{k^2}{9}", midTex: "-\\dfrac{2}{21}km", b2Tex: "\\dfrac{m^2}{49}",
  finalTex: "\\dfrac{k^2}{9} - \\dfrac{2}{21}km + \\dfrac{m^2}{49}",
});

const q22 = () => stageChain({
  title: "Cancel & Distribute", badge: "cut",
  mission: ["Expand inside first, then multiply EVERY term by ", tex("4"), " and reduce fractions!"],
  exprTex: "4\\left(5n - \\dfrac{1}{6}\\right)^2",
  stages: [
    {
      tag: "Expand Inside (a−b)²", promptTex: "(5n)^2 - 2(5n)\\left(\\dfrac{1}{6}\\right) + \\left(\\dfrac{1}{6}\\right)^2 = \\mathbf{?}",
      choices: [
        { label: "25n^2 - \\dfrac{5}{3}n + \\dfrac{1}{36}", ok: true },
        { label: "25n^2 - \\dfrac{5}{6}n + \\dfrac{1}{36}", ok: false, hint: "Don't forget the factor 2 in −2ab!" },
        { label: "25n^2 - \\dfrac{5}{3}n + \\dfrac{1}{12}", ok: false, hint: "6 squared is 36, not 12!" },
      ],
      okTex: "4\\left(25n^2 - \\dfrac{5}{3}n + \\dfrac{1}{36}\\right)\\checkmark",
    },
    {
      tag: "Distribute 4 & Reduce", promptTex: "\\text{What is } 4 \\times \\dfrac{1}{36} \\text{?}",
      choices: [
        { label: "\\dfrac{1}{9}", ok: true },
        { label: "\\dfrac{1}{4}", ok: false, hint: "Divide 36 by 4 to get 9!" },
        { label: "\\dfrac{4}{9}", ok: false },
      ],
      okTex: "4(25n^2) = 100n^2,\\; 4\\left(-\\dfrac{5}{3}n\\right) = -\\dfrac{20}{3}n,\\; \\dfrac{4}{36} = \\dfrac{1}{9}\\checkmark",
    },
  ],
  finalTex: "100n^2 - \\dfrac{20}{3}n + \\dfrac{1}{9}",
});

const q27 = () => psFactorLab({
  title: "Square Detector", exprTex: "25d^2 + 20d + 4",
  aChoices: [{ label: "5d", ok: true }, { label: "25d", ok: false }, { label: "d", ok: false }],
  bChoices: [{ label: "2", ok: true }, { label: "4", ok: false }],
  middleCheckTex: "2(5d)(2) = 20d\\checkmark",
  finalTex: "(5d + 2)^2",
});

const q32 = () => psFactorLab({
  title: "Square Detector", exprTex: "9x^2 + 42xy + 49y^2",
  aChoices: [{ label: "3x", ok: true }, { label: "9x", ok: false }],
  bChoices: [{ label: "7y", ok: true }, { label: "49y", ok: false }],
  middleCheckTex: "2(3x)(7y) = 42xy\\checkmark",
  finalTex: "(3x + 7y)^2",
});

const q36 = () => psFactorLab({
  title: "Reorder & Spot!", exprTex: "81x^2 + 289y^2 + 306xy",
  rearrangedNote: "\\text{Reorder: } 81x^2 + 306xy + 289y^2",
  aChoices: [{ label: "9x", ok: true }, { label: "27x", ok: false }],
  bChoices: [{ label: "17y", ok: true }, { label: "13y", ok: false, hint: "17² = 289!" }, { label: "19y", ok: false }],
  middleCheckTex: "2(9x)(17y) = 306xy\\checkmark",
  finalTex: "(9x + 17y)^2",
});

const q40 = () => psFactorLab({
  title: "Minus Square", exprTex: "c^2 - 26c + 169", isMinus: true,
  aChoices: [{ label: "c", ok: true }, { label: "c^2", ok: false }],
  bChoices: [{ label: "13", ok: true }, { label: "16", ok: false, hint: "13² = 169!" }],
  middleCheckTex: "-2(c)(13) = -26c\\checkmark",
  finalTex: "(c - 13)^2",
});

const q45 = () => psFactorLab({
  title: "Minus Square", exprTex: "49a^2 - 140ab + 100b^2", isMinus: true,
  aChoices: [{ label: "7a", ok: true }, { label: "49a", ok: false }],
  bChoices: [{ label: "10b", ok: true }, { label: "5b", ok: false }],
  middleCheckTex: "-2(7a)(10b) = -140ab\\checkmark",
  finalTex: "(7a - 10b)^2",
});

const q48 = () => psFactorLab({
  title: "Order Trap!", exprTex: "-18ab + 81a^2 + b^2", isMinus: true,
  rearrangedNote: "\\text{Put the two squares at the ends: } 81a^2 - 18ab + b^2",
  aChoices: [{ label: "9a", ok: true }, { label: "3a", ok: false }],
  bChoices: [{ label: "b", ok: true }, { label: "2b", ok: false }],
  middleCheckTex: "-2(9a)(b) = -18ab\\checkmark",
  finalTex: "(9a - b)^2",
});

const q50 = () => diffSqLab({
  title: "Diff of Squares", exprTex: "(7x^2 - 1)(7x^2 + 1)", aTex: "7x^2", bTex: "1", mode: "expand",
  extraSteps: ["(7x^2)^2 - 1^2"], finalTex: "49x^4 - 1",
});

const q59 = () => stageChain({
  title: "Cascade Chain!", badge: "lab",
  mission: ["Apply ", tex("(a-b)(a+b)=a^2-b^2"), " ", H("b", {}, ["TWICE"]), " in a chain reaction!"],
  exprTex: "(x - 1)(x + 1)(x^2 + 1)",
  stages: [
    {
      tag: "Pair First Two Brackets", color: "#2563eb", bg: "#eff6ff",
      promptTex: "(x - 1)(x + 1) = \\mathbf{?}",
      choices: [{ label: "x^2 - 1", ok: true }, { label: "x^2 + 1", ok: false }, { label: "x^2 - 2x + 1", ok: false }],
      okTex: "(x^2 - 1)(x^2 + 1)\\checkmark",
    },
    {
      tag: "Apply Diff of Squares Again!", color: "#0f766e", bg: "#f0fdfa",
      promptTex: "(x^2 - 1)(x^2 + 1) = \\mathbf{?}",
      choices: [{ label: "x^4 - 1", ok: true }, { label: "x^2 - 1", ok: false, hint: "(x²)² = x⁴!" }, { label: "x^4 + 1", ok: false }],
      okTex: "(x^2)^2 - 1^2 = x^4 - 1\\checkmark",
    },
  ],
  finalTex: "x^4 - 1",
});

const q66 = () => diffSqLab({
  title: "Factor a² − b²", exprTex: "100a^2 - 121", aTex: "10a", bTex: "11",
  extraSteps: ["(10a)^2 - 11^2"], finalTex: "(10a + 11)(10a - 11)",
});

const q68 = () => diffSqLab({
  title: "Swap Order First", exprTex: "-16 + x^2y^2", aTex: "xy", bTex: "4",
  extraSteps: ["x^2y^2 - 16 = (xy)^2 - 4^2"], finalTex: "(xy + 4)(xy - 4)",
  noteTex: "\\text{Always rewrite } -b^2 + a^2 \\text{ as } a^2 - b^2 \\text{ first!}",
});

const q70 = () => stageChain({
  title: "HCF First, Then a²−b²", badge: "cut",
  mission: ["Always check for a ", H("b", {}, ["common factor"]), " BEFORE using difference of squares!"],
  exprTex: "x^2y^2 - y^4",
  stages: [
    {
      tag: "Pull Out Common Factor", promptTex: "\\text{What is the HCF of } x^2y^2 \\text{ and } y^4\\text{?}",
      choices: [{ label: "y^2", ok: true }, { label: "y", ok: false, hint: "Take the full y²!" }, { label: "x^2", ok: false }],
      okTex: "y^2(x^2 - y^2)\\checkmark",
    },
    {
      tag: "Factor the Bracket", promptTex: "x^2 - y^2 = \\mathbf{?}",
      choices: [{ label: "(x + y)(x - y)", ok: true }, { label: "(x - y)^2", ok: false }],
      okTex: "y^2(x + y)(x - y)\\checkmark",
    },
  ],
  finalTex: "y^2(x + y)(x - y)",
});

const q71 = () => stageChain({
  title: "Bracket Diff + HCF", badge: "cut",
  mission: ["Treat ", tex("(3x+2)"), " as one big block ", tex("B"), ", watch the minus sign, then pull out the extra factor!"],
  exprTex: "64 - (3x + 2)^2",
  stages: [
    {
      tag: "Split 8² − (3x+2)²", promptTex: "\\text{Expand the minus bracket: } 8 - (3x + 2) = \\mathbf{?}",
      choices: [
        { label: "6 - 3x", ok: true },
        { label: "6 + 3x", ok: false, hint: "Minus flips +3x to −3x!" },
        { label: "10 - 3x", ok: false, hint: "8 − 2 = 6!" },
      ],
      okTex: "(10 + 3x)(6 - 3x)\\checkmark",
    },
    {
      tag: "Pull Out Hidden Factor", promptTex: "\\text{What HCF hides inside } (6 - 3x)\\text{?}",
      choices: [{ label: "3", ok: true }, { label: "2", ok: false }],
      okTex: "6 - 3x = 3(2 - x)\\checkmark",
    },
  ],
  finalTex: "3(10 + 3x)(2 - x)",
});

const q76 = () => stageChain({
  title: "Big Brackets + Trap!", badge: "cut",
  mission: ["Rewrite as ", tex("A^2 - B^2"), ", flip the minus signs on ", tex("4(q-p)"), ", then extract the hidden factor!"],
  exprTex: "25(p + 2q)^2 - 16(q - p)^2",
  stages: [
    {
      tag: "Find A and B", color: "#2563eb", bg: "#eff6ff",
      promptTex: "A = 5(p+2q) = 5p+10q,\\quad B = 4(q-p) = 4q-4p.\\;\\; A + B = \\mathbf{?}",
      choices: [{ label: "p + 14q", ok: true }, { label: "9p + 14q", ok: false, hint: "5p − 4p = p!" }, { label: "p + 6q", ok: false }],
      okTex: "A + B = p + 14q\\checkmark",
    },
    {
      tag: "Sign-Flip A − B!", color: "#e11d48", bg: "#fff1f2",
      promptTex: "(5p + 10q) - (4q - 4p) = \\mathbf{?}",
      choices: [
        { label: "9p + 6q", ok: true },
        { label: "p + 6q", ok: false, hint: "−(−4p) = +4p, so 5p + 4p = 9p!" },
        { label: "9p + 14q", ok: false, hint: "10q − 4q = 6q!" },
      ],
      okTex: "(p + 14q)(9p + 6q)\\checkmark",
    },
    {
      tag: "Pull Out Hidden HCF 3", color: "#b45309", bg: "#fffbeb",
      promptTex: "9p + 6q = \\mathbf{?}",
      choices: [{ label: "3(3p + 2q)", ok: true }, { label: "6(p + q)", ok: false }],
      okTex: "3(p + 14q)(3p + 2q)\\checkmark",
    },
  ],
  finalTex: "3(p + 14q)(3p + 2q)",
});

const q78 = () => stageChain({
  title: "Factor Twice!", badge: "lab",
  mission: ["Never stop after the first split — check whether a factor splits ", H("b", {}, ["AGAIN"]), "!"],
  exprTex: "m^4 - 1",
  stages: [
    {
      tag: "First Split", promptTex: "(m^2)^2 - 1^2 = \\mathbf{?}",
      choices: [{ label: "(m^2 + 1)(m^2 - 1)", ok: true }, { label: "(m^2 - 1)^2", ok: false }],
      okTex: "(m^2 + 1)(m^2 - 1)\\checkmark",
    },
    {
      tag: "Which Bracket Splits Again?", promptTex: "\\text{Select the factor that is STILL } a^2 - b^2\\text{!}",
      choices: [
        { label: "m^2 - 1 = (m+1)(m-1)", ok: true },
        { label: "m^2 + 1", ok: false, hint: "Sum of squares does NOT factor over reals!" },
      ],
      okTex: "(m^2 + 1)(m + 1)(m - 1)\\checkmark",
    },
  ],
  finalTex: "(m^2 + 1)(m + 1)(m - 1)",
});

const q81 = () => stageChain({
  title: "3 + 1 → Diff of Sq", badge: "vio",
  mission: ["Group the ", H("b", {}, ["first 3 terms"]), " into a perfect square, then split with ", tex("-4z^2"), "!"],
  exprTex: "100y^2 - 60y + 9 - 4z^2",
  stages: [
    {
      tag: "Collapse First 3 Terms", color: "#2563eb", bg: "#eff6ff",
      promptTex: "100y^2 - 60y + 9 = \\mathbf{?}",
      choices: [{ label: "(10y - 3)^2", ok: true }, { label: "(10y + 3)^2", ok: false }, { label: "(10y - 9)^2", ok: false }],
      okTex: "(10y - 3)^2 - (2z)^2\\checkmark",
    },
    {
      tag: "Split A² − B²", color: "#0f766e", bg: "#f0fdfa",
      promptTex: "(10y - 3)^2 - (2z)^2 = \\mathbf{?}",
      choices: [
        { label: "(10y + 2z - 3)(10y - 2z - 3)", ok: true },
        { label: "(10y + 4z - 3)(10y - 4z - 3)", ok: false, hint: "Square root of 4z² is 2z!" },
      ],
      okTex: "(10y + 2z - 3)(10y - 2z - 3)\\checkmark",
    },
  ],
  finalTex: "(10y + 2z - 3)(10y - 2z - 3)",
});

const q83 = () => stageChain({
  title: "Square − Square!", badge: "vio",
  mission: ["Collapse ", H("b", {}, ["each trinomial"]), " into a square first, then use ", tex("A^2 - B^2"), "!"],
  exprTex: "(a^2 + 8a + 16) - (b^2 + 10b + 25)",
  stages: [
    {
      tag: "Collapse Both Trinomials", color: "#2563eb", bg: "#eff6ff",
      promptTex: "(a^2+8a+16) - (b^2+10b+25) = \\mathbf{?}",
      choices: [{ label: "(a + 4)^2 - (b + 5)^2", ok: true }, { label: "(a + 4)^2 - (b - 5)^2", ok: false }],
      okTex: "(a + 4)^2 - (b + 5)^2\\checkmark",
    },
    {
      tag: "Watch the Minus Sign!", color: "#e11d48", bg: "#fff1f2",
      promptTex: "(a + 4) - (b + 5) = \\mathbf{?}",
      choices: [
        { label: "a - b - 1", ok: true },
        { label: "a - b + 9", ok: false, hint: "4 − 5 = −1, NOT +9!" },
        { label: "a + b - 1", ok: false },
      ],
      okTex: "(a + b + 9)(a - b - 1)\\checkmark",
    },
  ],
  finalTex: "(a + b + 9)(a - b - 1)",
});

export const WIDGETS = {
  q2, q8, q14, q20, q22, q27, q32, q36, q40, q45, q48,
  q50, q59, q66, q68, q70, q71, q76, q78, q81, q83,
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
