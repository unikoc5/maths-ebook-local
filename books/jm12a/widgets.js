/**
 * Interactive tools for S2 JM12 (A) Identities and Factorization.
 * 18 diamond questions: q4, q11, q12, q13, q17, q19, q22, q25, q28,
 *                       q32, q33, q36, q38, q42, q43, q48, q49, q50.
 * Varied hands-on mechanics:
 *   - HCF Extractor (click term cards to divide out shared factor, continuous downward chain)
 *   - Common-Bracket Puller (highlight & merge matching binomials + implicit coeff 1 / -1)
 *   - Sign-Flip Detector (toggle negative extraction to flip signs inside brackets)
 *   - Grouping Pair-Matcher (select terms to form pairs, extract group HCF, merge bracket, check hidden factor)
 * 100% English, 100% LaTeX (tex()), zero jump-cuts.
 */

import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, banner, stat } from "../../engine/widgets/studio.js";

const SW = 660;
const cardStyle = "background:#fff;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:6px";
const rowStyle = "display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center";
const stepTag = (txt, col = "#1d4ed8", bg = "#eff6ff") =>
  H("span", { style: `font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:${col};background:${bg};border:1px solid ${col}44;padding:2px 8px;border-radius:999px;align-self:flex-start` }, [txt]);

/* ── Engine 1: Interactive HCF Extractor (pick HCF + tap every term to divide) ── */
function hcfExtractor({ title, exprTex, hcfChoices, correctHcf, terms, finalTex, noteTex = null, isNeg = false }) {
  const { root, stage } = shell(title, isNeg ? "cut" : "match", [
    isNeg ? "Pick the negative HCF, then tap every term to flip its sign & divide!" : "Pick the HCF, then tap every term card to pull it out!",
  ]);

  // Step 1 row (stays visible)
  const s1 = H("div", { style: cardStyle }, [
    stepTag(isNeg ? "Step 1 · Choose Negative HCF" : "Step 1 · Choose HCF", isNeg ? "#be123c" : "#1d4ed8", isNeg ? "#fff1f2" : "#eff6ff"),
    H("div", { style: "text-align:center;font-size:16px" }, [tex(exprTex)]),
  ]);
  const choiceRow = H("div", { style: rowStyle });
  s1.append(choiceRow);
  const s1Hint = H("div", { style: "text-align:center;font-size:12px;color:#475569;min-height:16px" }, []);
  s1.append(s1Hint);

  const flowSlot = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flowSlot, bannerSlot);

  let picked = false;
  const done = terms.map(() => false);
  let termBtns = [];
  let s2 = null;
  let resultLine = null;

  function renderBanner() {
    if (!picked) {
      bannerSlot.replaceChildren(banner("wait", isNeg ? "Choose the greatest negative common factor first!" : "Choose the highest common factor (HCF) first!", null, null));
      return;
    }
    const cnt = done.filter(Boolean).length;
    if (cnt < terms.length) {
      bannerSlot.replaceChildren(banner("wait", `Pulled out ${cnt} / ${terms.length} terms — keep tapping the remaining term cards!`, null, null));
      return;
    }
    const chain = [tex(`${exprTex} = ${finalTex}`)];
    if (noteTex) chain.push(H("span", { style: "margin-left:6px" }, [tex(noteTex)]));
    bannerSlot.replaceChildren(banner("done", isNeg ? "Signs flipped & fully factorized!" : "All terms extracted — check by expanding back!", chain, tex(finalTex)));
  }

  function updateResultLine() {
    if (!resultLine) return;
    const inner = terms.map((tm, i) => {
      if (!done[i]) return "\\square";
      return (i > 0 && !tm.quotShow.startsWith("-")) ? `+ ${tm.quotShow}` : tm.quotShow;
    }).join(" ");
    resultLine.replaceChildren(tex(`${correctHcf}\\bigl(${inner}\\bigr)`));
  }

  function buildStep2() {
    s2 = H("div", { style: cardStyle }, [
      stepTag(isNeg ? "Step 2 · Divide & Flip Signs" : "Step 2 · Divide Each Term", "#0f766e", "#f0fdfa"),
    ]);
    const tRow = H("div", { style: rowStyle });
    termBtns = terms.map((tm, i) => {
      const b = H("button", { class: "x2-btn amb", style: "display:flex;flex-direction:column;align-items:center;gap:3px;min-width:110px" }, [
        tex(tm.orig),
        H("span", { style: "font-size:10.5px;opacity:.85" }, ["Tap to divide"]),
      ]);
      b.addEventListener("click", () => {
        if (done[i]) return;
        done[i] = true;
        b.className = "x2-btn em";
        b.replaceChildren(
          tex(tm.split),
          H("span", { style: "font-size:10.5px" }, [tex(`\\to\\; ${tm.quotShow}`)]),
        );
        updateResultLine();
        if (done.every(Boolean)) {
          const s3 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
            stepTag("Step 3 · Final Factored Form", "#047857", "#d1fae5"),
            H("div", { style: "text-align:center;font-size:15.5px" }, [tex(`${exprTex} = ${finalTex}`)]),
          ]);
          if (noteTex) s3.append(H("div", { style: "text-align:center;font-size:12.5px;color:#065f46" }, [tex(noteTex)]));
          flowSlot.append(s3);
        }
        renderBanner();
      });
      return b;
    });
    tRow.append(...termBtns);
    resultLine = H("div", { style: "text-align:center;font-size:15px;padding:6px 8px;background:#f8fafc;border-radius:8px;border:1px dashed #94a3b8" }, []);
    s2.append(tRow, resultLine);
    flowSlot.append(s2);
    updateResultLine();
  }

  hcfChoices.forEach((c) => {
    const btn = H("button", { class: "x2-btn" }, [tex(c.label)]);
    btn.addEventListener("click", () => {
      if (picked) return;
      if (c.ok) {
        picked = true;
        btn.className = "x2-btn em";
        s1Hint.style.color = "#047857";
        s1Hint.replaceChildren(tex(`\\text{Correct! HCF} = ${correctHcf}`));
        choiceRow.querySelectorAll("button").forEach((el) => { if (el !== btn) el.disabled = true; });
        buildStep2();
      } else {
        btn.className = "x2-btn coral";
        s1Hint.style.color = "#be123c";
        s1Hint.textContent = c.hint || "Check both the number and variable powers!";
      }
      renderBanner();
    });
    choiceRow.append(btn);
  });

  renderBanner();
  return root;
}

/* ── Engine 2: Common-Bracket Merger + Optional Hidden Factor Extractor ── */
function bracketMerger({ title, exprTex, bracketTex, termCards, mergedTex, simplifySteps = [], extraFactor = null, finalTex }) {
  const { root, stage } = shell(title, "lab", [
    "Tap the matching ", tex(bracketTex), " brackets to pull them together, then simplify inside!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Step 1 · Spot the Common Bracket", "#1d4ed8", "#eff6ff"),
    H("div", { style: "text-align:center;font-size:15.5px" }, [tex(exprTex)]),
  ]);
  const row1 = H("div", { style: rowStyle });
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  const clicked = termCards.map(() => false);
  let stageDone = 1;

  function renderBanner(kind = "wait", msg = "Tap each term card to highlight & extract the shared bracket!") {
    if (kind === "done") {
      bannerSlot.replaceChildren(banner("done", msg, [tex(`${exprTex} = ${finalTex}`)], tex(finalTex)));
    } else {
      bannerSlot.replaceChildren(banner(kind, msg, null, null));
    }
  }

  termCards.forEach((tc, idx) => {
    const b = H("button", { class: "x2-btn amb", style: "display:flex;flex-direction:column;gap:3px;min-width:165px;align-items:center" }, [
      tex(tc.raw),
      H("span", { style: "font-size:10.5px;opacity:.85" }, ["Tap to extract bracket"]),
    ]);
    b.addEventListener("click", () => {
      if (clicked[idx]) return;
      clicked[idx] = true;
      b.className = "x2-btn em";
      b.replaceChildren(tex(tc.split), H("span", { style: "font-size:10.5px" }, [tex(`\\text{leftover: } ${tc.leftover}`)]));
      if (clicked.every(Boolean) && stageDone === 1) {
        stageDone = 2;
        showMerged();
      } else {
        renderBanner("wait", `Extracted ${clicked.filter(Boolean).length} / ${termCards.length} terms — tap the other term!`);
      }
    });
    row1.append(b);
  });
  s1.append(row1);

  function showMerged() {
    const s2 = H("div", { style: cardStyle }, [
      stepTag("Step 2 · Pull Out Common Bracket", "#0f766e", "#f0fdfa"),
      H("div", { style: "text-align:center;font-size:15.5px" }, [tex(`= ${mergedTex}`)]),
    ]);
    if (simplifySteps.length === 0 && !extraFactor) {
      s2.style.borderColor = "#10b981";
      s2.style.background = "#ecfdf5";
      flow.append(s2);
      renderBanner("done", "Common bracket merged cleanly!");
      return;
    }
    const choices = simplifySteps.map((sc) => H("button", { class: "x2-btn" }, [tex(sc.label)]));
    const hint = H("div", { style: "text-align:center;font-size:12px;color:#475569;min-height:16px" }, []);
    choices.forEach((btn, i) => {
      const sc = simplifySteps[i];
      btn.addEventListener("click", () => {
        if (stageDone >= 3) return;
        if (sc.ok) {
          stageDone = 3;
          btn.className = "x2-btn em";
          choices.forEach((el) => { if (el !== btn) el.disabled = true; });
          hint.style.color = "#047857";
          hint.replaceChildren(tex(`\\text{Simplified: } ${sc.resTex}`));
          if (extraFactor) {
            showExtra();
          } else {
            const s3 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
              stepTag("Step 3 · Fully Factored", "#047857", "#d1fae5"),
              H("div", { style: "text-align:center;font-size:15.5px" }, [tex(`${exprTex} = ${finalTex}`)]),
            ]);
            flow.append(s3);
            renderBanner("done", "Bracket simplified & completely factorized!");
          }
        } else {
          btn.className = "x2-btn coral";
          hint.style.color = "#be123c";
          hint.textContent = sc.hint || "Collect like terms carefully inside the square bracket!";
        }
      });
    });
    s2.append(H("div", { style: "text-align:center;font-size:12px;font-weight:700;color:#334155" }, ["Pick the simplified square bracket:"]), H("div", { style: rowStyle }, choices), hint);
    flow.append(s2);
    renderBanner("wait", "Now simplify the square bracket!");
  }

  function showExtra() {
    const s3 = H("div", { style: cardStyle + ";border-color:#f59e0b;background:#fffbeb" }, [
      stepTag("Step 3 · Hidden Factor Check!", "#b45309", "#fef3c7"),
      H("div", { style: "text-align:center;font-size:15px" }, [tex(extraFactor.promptTex)]),
    ]);
    const row = H("div", { style: rowStyle });
    const hint = H("div", { style: "text-align:center;font-size:12px;color:#475569;min-height:16px" }, []);
    extraFactor.choices.forEach((c) => {
      const btn = H("button", { class: "x2-btn" }, [tex(c.label)]);
      btn.addEventListener("click", () => {
        if (stageDone >= 4) return;
        if (c.ok) {
          stageDone = 4;
          btn.className = "x2-btn em";
          row.querySelectorAll("button").forEach((el) => { if (el !== btn) el.disabled = true; });
          hint.style.color = "#047857";
          hint.replaceChildren(tex(extraFactor.afterTex));
          const s4 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
            stepTag("Final Answer", "#047857", "#d1fae5"),
            H("div", { style: "text-align:center;font-size:16px" }, [tex(`${exprTex} = ${finalTex}`)]),
          ]);
          flow.append(s4);
          renderBanner("done", "Hidden common factor extracted — fully factorized!");
        } else {
          btn.className = "x2-btn coral";
          hint.style.color = "#be123c";
          hint.textContent = c.hint || "Check if the numbers inside share a factor!";
        }
      });
      row.append(btn);
    });
    s3.append(row, hint);
    flow.append(s3);
    renderBanner("wait", "Wait! Can we pull out ONE more common factor?");
  }

  renderBanner();
  return root;
}

/* ── Engine 3: Grouping Pair-Matcher (2+2 or 3+3 grouping + sign flip) ── */
function groupingLab({ title, exprTex, groups, sharedBracket, groupStepTex, finalTex, extraStep = null, signFlipNote = null }) {
  const { root, stage } = shell(title, "vio", [
    "Pull the common factor out of each group, check the brackets match, then merge!",
  ]);
  const s1 = H("div", { style: cardStyle }, [
    stepTag("Step 1 · Grouped Expression", "#6d28d9", "#f5f3ff"),
    H("div", { style: "text-align:center;font-size:15px" }, [tex(exprTex)]),
    H("div", { style: "text-align:center;font-size:14.5px;color:#334155" }, [tex(`= ${groups.map((g, i) => (i > 0 ? `+ (${g.raw})` : `(${g.raw})`)).join(" ")}`)]),
  ]);
  const flow = H("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const bannerSlot = H("div");
  stage.append(s1, flow, bannerSlot);

  const solved = groups.map(() => false);
  const s2 = H("div", { style: cardStyle }, [
    stepTag("Step 2 · Factor Each Group", "#1d4ed8", "#eff6ff"),
  ]);
  const gGrid = H("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px" });

  function renderBanner(kind = "wait", msg = "Choose the right common factor for each group!") {
    if (kind === "done") {
      bannerSlot.replaceChildren(banner("done", msg, [tex(`${exprTex} = ${finalTex}`)], tex(finalTex)));
    } else {
      bannerSlot.replaceChildren(banner(kind, msg, null, null));
    }
  }

  groups.forEach((g, gi) => {
    const box = H("div", { style: `border:1.5px solid ${g.color}55;background:${g.bg};border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;align-items:center` }, [
      H("div", { style: `font-size:11px;font-weight:800;color:${g.color}` }, [g.label]),
      tex(g.raw),
    ]);
    const brow = H("div", { style: rowStyle });
    const out = H("div", { style: "font-size:12.5px;min-height:18px;text-align:center;color:#475569" }, ["Pick factor to extract"]);
    g.choices.forEach((c) => {
      const b = H("button", { class: "x2-btn sm" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (solved[gi]) return;
        if (c.ok) {
          solved[gi] = true;
          b.className = "x2-btn em sm";
          brow.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          out.style.color = "#047857";
          out.replaceChildren(tex(g.factoredTex));
          if (solved.every(Boolean)) showMerge();
          else renderBanner("wait", "Great! Now factor the other group!");
        } else {
          b.className = "x2-btn coral sm";
          out.style.color = "#be123c";
          out.textContent = c.hint || "Check the sign so both brackets match!";
        }
      });
      brow.append(b);
    });
    box.append(brow, out);
    gGrid.append(box);
  });
  s2.append(gGrid);
  flow.append(s2);

  function showMerge() {
    const s3 = H("div", { style: cardStyle }, [
      stepTag("Step 3 · Merge Matching Bracket", "#0f766e", "#f0fdfa"),
      H("div", { style: "text-align:center;font-size:15px" }, [tex(`= ${groupStepTex}`)]),
    ]);
    if (signFlipNote) {
      s3.append(H("div", { style: "text-align:center;font-size:12px;color:#b45309;font-weight:700" }, [tex(signFlipNote)]));
    }
    const mBtn = H("button", { class: "x2-btn primary", style: "align-self:center" }, [tex(`\\text{Factor out } ${sharedBracket}`)]);
    mBtn.addEventListener("click", () => {
      mBtn.disabled = true;
      mBtn.className = "x2-btn em";
      if (extraStep) {
        showExtra(extraStep);
      } else {
        const s4 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
          stepTag("Final Answer", "#047857", "#d1fae5"),
          H("div", { style: "text-align:center;font-size:16px" }, [tex(`${exprTex} = ${finalTex}`)]),
        ]);
        flow.append(s4);
        renderBanner("done", "Groups factored & merged cleanly!");
      }
    });
    s3.append(mBtn);
    flow.append(s3);
    renderBanner("wait", `Both groups now share ${sharedBracket} — click to merge!`);
  }

  function showExtra(ex) {
    const s4 = H("div", { style: cardStyle + ";border-color:#f59e0b;background:#fffbeb" }, [
      stepTag("Step 4 · Hidden Common Factor!", "#b45309", "#fef3c7"),
      H("div", { style: "text-align:center;font-size:15px" }, [tex(ex.promptTex)]),
    ]);
    const row = H("div", { style: rowStyle });
    const hint = H("div", { style: "font-size:12px;text-align:center;min-height:16px" }, []);
    let okDone = false;
    ex.choices.forEach((c) => {
      const b = H("button", { class: "x2-btn sm" }, [tex(c.label)]);
      b.addEventListener("click", () => {
        if (okDone) return;
        if (c.ok) {
          okDone = true;
          b.className = "x2-btn em sm";
          row.querySelectorAll("button").forEach((el) => { if (el !== b) el.disabled = true; });
          const s5 = H("div", { style: cardStyle + ";border-color:#10b981;background:#ecfdf5" }, [
            stepTag("Final Answer", "#047857", "#d1fae5"),
            H("div", { style: "text-align:center;font-size:16px" }, [tex(`${exprTex} = ${finalTex}`)]),
          ]);
          flow.append(s5);
          renderBanner("done", "Extra common factor pulled out — done!");
        } else {
          b.className = "x2-btn coral sm";
          hint.style.color = "#be123c";
          hint.textContent = c.hint || "Look closely at the coefficients inside the second bracket!";
        }
      });
      row.append(b);
    });
    s4.append(row, hint);
    flow.append(s4);
    renderBanner("wait", "One more factor is hiding inside the bracket!");
  }

  renderBanner();
  return root;
}

/* ── Live Expand-Check Bar (visual SVG rectangle area model for q4) ── */
function q4() {
  const { root, stage } = shell("Area Factoring", "lab", [
    "Slide ", tex("x"), " and toggle ", H("b", {}, ["Split / Merge"]), " to see how ",
    tex("x^2 + 5x"), " forms one rectangle of width ", tex("x"), " and length ", tex("x + 5"), "!",
  ]);
  const svg = scene(SW, 200); svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const xSl = slider({ label: "Side x", min: 2, max: 7, step: 1, value: 4, fmt: (v) => `x = ${v}`, play: false });
  const mergeBtn = H("button", { class: "x2-btn primary" }, ["Merge into x(x + 5)"]);
  let merged = false;
  const stats = H("div", { class: "x2-stats" });
  const bannerSlot = H("div");
  stage.append(canvas, xSl.el, H("div", { style: rowStyle }, [mergeBtn]), stats, bannerSlot);

  function render() {
    clear(svg);
    const x = xSl.get();
    const sc = 30;
    const h = x * sc;
    const w1 = x * sc;
    const w2 = 5 * sc;
    const gap = merged ? 0 : 28;
    const totalW = w1 + gap + w2;
    const ox = (SW - totalW) / 2;
    const oy = 32;
    const scale = Math.min(1, 130 / h);
    const hh = h * scale, ww1 = w1 * scale, ww2 = w2 * scale;
    const ox2 = (SW - (ww1 + gap + ww2)) / 2;

    S("rect", { x: ox2, y: oy, width: ww1, height: hh, rx: merged ? 2 : 6, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 2.2 }, svg);
    T(svg, ox2 + ww1 / 2, oy + hh / 2 + 5, `x² = ${x * x}`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#1d4ed8" });

    S("rect", { x: ox2 + ww1 + gap, y: oy, width: ww2, height: hh, rx: merged ? 2 : 6, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 2.2 }, svg);
    T(svg, ox2 + ww1 + gap + ww2 / 2, oy + hh / 2 + 5, `5x = ${5 * x}`, { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#b45309" });

    if (!merged) {
      T(svg, ox2 + ww1 + gap / 2, oy + hh / 2 + 6, "+", { "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: "#475569" });
    }
    T(svg, ox2 - 14, oy + hh / 2 + 5, `x = ${x}`, { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#0f172a" });
    T(svg, ox2 + ww1 / 2, oy - 9, `x = ${x}`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: "#1d4ed8" });
    T(svg, ox2 + ww1 + gap + ww2 / 2, oy - 9, "5", { "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: "#b45309" });

    if (merged) {
      S("line", { x1: ox2, y1: oy + hh + 12, x2: ox2 + ww1 + ww2, y2: oy + hh + 12, stroke: "#059669", "stroke-width": 2.4 }, svg);
      T(svg, ox2 + (ww1 + ww2) / 2, oy + hh + 29, `Total width = x + 5 = ${x + 5}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: "#047857" });
    }

    stats.replaceChildren(
      stat("x² + 5x", tex(`${x * x} + ${5 * x} = ${x * x + 5 * x}`), "blue"),
      stat("x(x + 5)", tex(`${x} \\times ${x + 5} = ${x * (x + 5)}`), "em"),
    );
    stats.querySelectorAll(".k").forEach((el) => { el.style.textTransform = "none"; });
    bannerSlot.replaceChildren(merged
      ? banner("done", "Same height x pulled out — total area stays identical!", [tex(`x^2 + 5x = x(x + 5)`)], tex(`x(x + 5)`))
      : banner("wait", "Click Merge to slide the two rectangles together!", null, null));
  }
  mergeBtn.addEventListener("click", () => {
    merged = !merged;
    mergeBtn.textContent = merged ? "Split Back to x² + 5x" : "Merge into x(x + 5)";
    mergeBtn.className = merged ? "x2-btn em" : "x2-btn primary";
    render();
  });
  xSl.on(render); render();
  return root;
}

const q11 = () => hcfExtractor({
  title: "Power HCF Extractor",
  exprTex: "7x^3 - x^2",
  hcfChoices: [
    { label: "x", ok: false, hint: "You can pull out a higher power of x!" },
    { label: "x^2", ok: true },
    { label: "7x^2", ok: false, hint: "The second term has coefficient −1, not divisible by 7." },
    { label: "x^3", ok: false, hint: "x^2 only has power 2, so x^3 is too big." },
  ],
  correctHcf: "x^2",
  terms: [
    { orig: "7x^3", split: "x^2 \\cdot 7x", quotShow: "7x" },
    { orig: "-x^2", split: "x^2 \\cdot (-1)", quotShow: "-1" },
  ],
  finalTex: "x^2(7x - 1)",
  noteTex: "\\text{Watch out: } -x^2 \\div x^2 = -1 \\text{ (never drop the } 1\\text{!)}",
});

const q12 = () => hcfExtractor({
  title: "Two-Variable HCF",
  exprTex: "a^2b - ab^2",
  hcfChoices: [
    { label: "a", ok: false, hint: "Both terms also share b!" },
    { label: "b", ok: false, hint: "Both terms also share a!" },
    { label: "ab", ok: true },
    { label: "a^2b^2", ok: false, hint: "Take the SMALLER power of each variable." },
  ],
  correctHcf: "ab",
  terms: [
    { orig: "a^2b", split: "ab \\cdot a", quotShow: "a" },
    { orig: "-ab^2", split: "ab \\cdot (-b)", quotShow: "-b" },
  ],
  finalTex: "ab(a - b)",
});

const q13 = () => hcfExtractor({
  title: "Keep the Placeholder 1!",
  exprTex: "x + x^2 + x^3",
  hcfChoices: [
    { label: "x", ok: true },
    { label: "x^2", ok: false, hint: "The first term is only x^1!" },
    { label: "x^3", ok: false, hint: "Take the smallest exponent: 1." },
    { label: "3x", ok: false, hint: "All coefficients are 1." },
  ],
  correctHcf: "x",
  terms: [
    { orig: "x", split: "x \\cdot 1", quotShow: "1" },
    { orig: "+x^2", split: "x \\cdot x", quotShow: "x" },
    { orig: "+x^3", split: "x \\cdot x^2", quotShow: "x^2" },
  ],
  finalTex: "x(1 + x + x^2)",
  noteTex: "\\text{Remember: } x \\div x = 1 \\text{!}",
});

const q17 = () => bracketMerger({
  title: "Common Bracket",
  exprTex: "5(x - 3) + x(x - 3)",
  bracketTex: "(x - 3)",
  termCards: [
    { raw: "5(x - 3)", split: "5 \\cdot (x - 3)", leftover: "5" },
    { raw: "+x(x - 3)", split: "+x \\cdot (x - 3)", leftover: "+x" },
  ],
  mergedTex: "(x - 3)(5 + x)",
  finalTex: "(x - 3)(5 + x)",
});

const q19 = () => bracketMerger({
  title: "Hidden +1 Bracket",
  exprTex: "x(x + 4) + (x + 4)",
  bracketTex: "(x + 4)",
  termCards: [
    { raw: "x(x + 4)", split: "x \\cdot (x + 4)", leftover: "x" },
    { raw: "+(x + 4)", split: "+1 \\cdot (x + 4)", leftover: "+1" },
  ],
  mergedTex: "(x + 4)(x + 1)",
  finalTex: "(x + 4)(x + 1)",
});

const q22 = () => bracketMerger({
  title: "Hidden −1 Bracket",
  exprTex: "x(y + z) - (y + z)",
  bracketTex: "(y + z)",
  termCards: [
    { raw: "x(y + z)", split: "x \\cdot (y + z)", leftover: "x" },
    { raw: "-(y + z)", split: "-1 \\cdot (y + z)", leftover: "-1" },
  ],
  mergedTex: "(y + z)(x - 1)",
  finalTex: "(y + z)(x - 1)",
});

const q25 = () => bracketMerger({
  title: "Merge & Simplify",
  exprTex: "7(x + 3) + (x + 3)(x - 2)",
  bracketTex: "(x + 3)",
  termCards: [
    { raw: "7(x + 3)", split: "7 \\cdot (x + 3)", leftover: "7" },
    { raw: "+(x + 3)(x - 2)", split: "+(x - 2) \\cdot (x + 3)", leftover: "+(x - 2)" },
  ],
  mergedTex: "(x + 3)[7 + (x - 2)]",
  simplifySteps: [
    { label: "x + 9", ok: false, hint: "7 + (−2) = +5, not +9!" },
    { label: "x + 5", ok: true, resTex: "(x + 3)(x + 5)" },
    { label: "x - 5", ok: false, hint: "7 − 2 is positive +5!" },
  ],
  finalTex: "(x + 3)(x + 5)",
});

const q28 = () => bracketMerger({
  title: "Hidden Extra Factor!",
  exprTex: "(a + 3)^2 + (a + 7)(a + 3)",
  bracketTex: "(a + 3)",
  termCards: [
    { raw: "(a + 3)^2", split: "(a + 3)(a + 3)", leftover: "(a + 3)" },
    { raw: "+(a + 7)(a + 3)", split: "+(a + 7)(a + 3)", leftover: "+(a + 7)" },
  ],
  mergedTex: "(a + 3)[(a + 3) + (a + 7)]",
  simplifySteps: [
    { label: "2a + 10", ok: true, resTex: "(a + 3)(2a + 10)" },
    { label: "a + 10", ok: false, hint: "a + a = 2a!" },
    { label: "2a + 21", ok: false, hint: "Add 3 + 7 = 10, do not multiply!" },
  ],
  extraFactor: {
    promptTex: "(a + 3)(2a + 10) \\quad \\text{— pull out HCF of } (2a + 10)\\text{!}",
    choices: [
      { label: "2", ok: true },
      { label: "5", ok: false, hint: "2 is not divisible by 5." },
      { label: "10", ok: false, hint: "2 is not divisible by 10." },
    ],
    afterTex: "2a + 10 = 2(a + 5) \\implies 2(a + 3)(a + 5)",
  },
  finalTex: "2(a + 3)(a + 5)",
});

const q32 = () => groupingLab({
  title: "2 + 2 Grouping",
  exprTex: "uv^3 - u^2v^2 + 2mv - 2mu",
  groups: [
    {
      label: "GROUP 1", color: "#2563eb", bg: "#eff6ff", raw: "uv^3 - u^2v^2",
      choices: [
        { label: "uv^2", ok: true },
        { label: "u^2v", ok: false, hint: "Smallest power of u is 1; of v is 2!" },
        { label: "uv", ok: false, hint: "You can also pull out another v!" },
      ],
      factoredTex: "uv^2(v - u)",
    },
    {
      label: "GROUP 2", color: "#d97706", bg: "#fffbeb", raw: "2mv - 2mu",
      choices: [
        { label: "2m", ok: true },
        { label: "-2m", ok: false, hint: "Use +2m so the bracket matches (v − u)!" },
        { label: "m", ok: false, hint: "Don't forget the 2!" },
      ],
      factoredTex: "+2m(v - u)",
    },
  ],
  sharedBracket: "(v - u)",
  groupStepTex: "uv^2(v - u) + 2m(v - u)",
  finalTex: "(v - u)(uv^2 + 2m)",
});

const q33 = () => groupingLab({
  title: "Group + Extra 2",
  exprTex: "4u^3 + 2u^2 + 16u + 8",
  groups: [
    {
      label: "GROUP 1", color: "#2563eb", bg: "#eff6ff", raw: "4u^3 + 2u^2",
      choices: [
        { label: "2u^2", ok: true },
        { label: "4u^2", ok: false, hint: "2 is not divisible by 4!" },
        { label: "2u", ok: false, hint: "Pull out u^2!" },
      ],
      factoredTex: "2u^2(2u + 1)",
    },
    {
      label: "GROUP 2", color: "#d97706", bg: "#fffbeb", raw: "16u + 8",
      choices: [
        { label: "8", ok: true },
        { label: "4", ok: false, hint: "Pull out 8 so bracket is (2u + 1)!" },
        { label: "16", ok: false, hint: "8 is not divisible by 16!" },
      ],
      factoredTex: "+8(2u + 1)",
    },
  ],
  sharedBracket: "(2u + 1)",
  groupStepTex: "2u^2(2u + 1) + 8(2u + 1)",
  extraStep: {
    promptTex: "(2u + 1)(2u^2 + 8) \\quad \\text{— pull out HCF of } (2u^2 + 8)\\text{!}",
    choices: [
      { label: "2", ok: true },
      { label: "4", ok: false, hint: "2u^2 is only divisible by 2!" },
      { label: "2u", ok: false, hint: "8 has no u!" },
    ],
  },
  finalTex: "2(2u + 1)(u^2 + 4)",
});

const q36 = () => groupingLab({
  title: "3 + 3 Grouping",
  exprTex: "(2ax - 3ay + 6az) + (4bx - 6by + 12bz)",
  groups: [
    {
      label: "FIRST 3 TERMS", color: "#2563eb", bg: "#eff6ff", raw: "2ax - 3ay + 6az",
      choices: [
        { label: "a", ok: true },
        { label: "2a", ok: false, hint: "−3 is not divisible by 2!" },
        { label: "ax", ok: false, hint: "Not every term has x!" },
      ],
      factoredTex: "a(2x - 3y + 6z)",
    },
    {
      label: "LAST 3 TERMS", color: "#d97706", bg: "#fffbeb", raw: "4bx - 6by + 12bz",
      choices: [
        { label: "2b", ok: true },
        { label: "b", ok: false, hint: "Pull out 2b to match (2x − 3y + 6z)!" },
        { label: "4b", ok: false, hint: "−6 is not divisible by 4!" },
      ],
      factoredTex: "+2b(2x - 3y + 6z)",
    },
  ],
  sharedBracket: "(2x - 3y + 6z)",
  groupStepTex: "a(2x - 3y + 6z) + 2b(2x - 3y + 6z)",
  finalTex: "(2x - 3y + 6z)(a + 2b)",
});

const q38 = () => hcfExtractor({
  title: "Negative HCF Flip",
  isNeg: true,
  exprTex: "-7 - 7x",
  hcfChoices: [
    { label: "-7", ok: true },
    { label: "7", ok: false, hint: "Pull out the negative sign too: −7!" },
    { label: "-7x", ok: false, hint: "The first term −7 has no x." },
  ],
  correctHcf: "-7",
  terms: [
    { orig: "-7", split: "(-7) \\cdot 1", quotShow: "1" },
    { orig: "-7x", split: "(-7) \\cdot x", quotShow: "x" },
  ],
  finalTex: "-7(1 + x)",
  noteTex: "\\text{Both signs flip from } - \\text{ to } + \\text{ inside!}",
});

const q42 = () => hcfExtractor({
  title: "Negative HCF Flip",
  isNeg: true,
  exprTex: "-8c^2 - 6cd",
  hcfChoices: [
    { label: "-2c", ok: true },
    { label: "-2", ok: false, hint: "Both terms share c!" },
    { label: "-4c", ok: false, hint: "−6 is not divisible by 4." },
  ],
  correctHcf: "-2c",
  terms: [
    { orig: "-8c^2", split: "(-2c)(4c)", quotShow: "4c" },
    { orig: "-6cd", split: "(-2c)(3d)", quotShow: "3d" },
  ],
  finalTex: "-2c(4c + 3d)",
});

const q43 = () => hcfExtractor({
  title: "Negative HCF Flip",
  isNeg: true,
  exprTex: "-22e^2 - 33e",
  hcfChoices: [
    { label: "-11e", ok: true },
    { label: "-11", ok: false, hint: "Both terms share e!" },
    { label: "-22e", ok: false, hint: "−33 is not divisible by 22." },
  ],
  correctHcf: "-11e",
  terms: [
    { orig: "-22e^2", split: "(-11e)(2e)", quotShow: "2e" },
    { orig: "-33e", split: "(-11e)(3)", quotShow: "3" },
  ],
  finalTex: "-11e(2e + 3)",
});

const q48 = () => groupingLab({
  title: "Sign-Flip 3 + 3",
  exprTex: "(ap + bp - cp) + (-aq - bq + cq)",
  groups: [
    {
      label: "GROUP 1", color: "#2563eb", bg: "#eff6ff", raw: "ap + bp - cp",
      choices: [
        { label: "p", ok: true },
        { label: "-p", ok: false, hint: "Keep +p so bracket starts with +a!" },
      ],
      factoredTex: "p(a + b - c)",
    },
    {
      label: "GROUP 2", color: "#e11d48", bg: "#fff1f2", raw: "-aq - bq + cq",
      choices: [
        { label: "+q", ok: false, hint: "That gives (−a−b+c), opposite signs!" },
        { label: "-q", ok: true },
      ],
      factoredTex: "-q(a + b - c)",
    },
  ],
  sharedBracket: "(a + b - c)",
  groupStepTex: "p(a + b - c) - q(a + b - c)",
  signFlipNote: "\\text{Pulling } -q \\text{ flips } (-a - b + c) \\text{ into } (a + b - c)!",
  finalTex: "(a + b - c)(p - q)",
});

const q49 = () => groupingLab({
  title: "Sign-Flip Trap",
  exprTex: "2a^2 - 2ac - 3a + 3c",
  groups: [
    {
      label: "GROUP 1", color: "#2563eb", bg: "#eff6ff", raw: "2a^2 - 2ac",
      choices: [
        { label: "2a", ok: true },
        { label: "a", ok: false, hint: "Both terms share 2 as well!" },
      ],
      factoredTex: "2a(a - c)",
    },
    {
      label: "GROUP 2", color: "#e11d48", bg: "#fff1f2", raw: "-3a + 3c",
      choices: [
        { label: "+3", ok: false, hint: "That gives (−a + c), opposite to (a − c)!" },
        { label: "-3", ok: true },
      ],
      factoredTex: "-3(a - c)",
    },
  ],
  sharedBracket: "(a - c)",
  groupStepTex: "2a(a - c) - 3(a - c)",
  signFlipNote: "\\text{Watch the trap: } +3c = (-3)(-c)!",
  finalTex: "(a - c)(2a - 3)",
});

const q50 = () => groupingLab({
  title: "6-Term Sign-Flip",
  exprTex: "3mx - 4my + 5mz - 3nx + 4ny - 5nz",
  groups: [
    {
      label: "FIRST 3 TERMS", color: "#2563eb", bg: "#eff6ff", raw: "3mx - 4my + 5mz",
      choices: [
        { label: "m", ok: true },
        { label: "-m", ok: false, hint: "Keep +m for (3x − 4y + 5z)." },
      ],
      factoredTex: "m(3x - 4y + 5z)",
    },
    {
      label: "LAST 3 TERMS", color: "#e11d48", bg: "#fff1f2", raw: "-3nx + 4ny - 5nz",
      choices: [
        { label: "+n", ok: false, hint: "That leaves opposite signs inside!" },
        { label: "-n", ok: true },
      ],
      factoredTex: "-n(3x - 4y + 5z)",
    },
  ],
  sharedBracket: "(3x - 4y + 5z)",
  groupStepTex: "m(3x - 4y + 5z) - n(3x - 4y + 5z)",
  signFlipNote: "\\text{Every sign flips: } -3x+4y-5z = -(3x-4y+5z)",
  finalTex: "(3x - 4y + 5z)(m - n)",
});

export const WIDGETS = {
  q4, q11, q12, q13, q17, q19, q22, q25, q28,
  q32, q33, q36, q38, q42, q43, q48, q49, q50,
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
