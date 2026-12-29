import { predict } from "../../engine/widgets/s1-predict.js";
/**
 * Interactive graphics for S1 JM01 (C) — Directed Numbers (Real-World Applications).
 * Covers ALL 7 diamond-marked questions: Q3, Q6, Q10, Q11, Q13, Q16, Q17.
 */

import { S, T, C, fmt, scene, clear, slider, question } from "../../engine/widgets/kit.js";
import { seg, tools } from "../../engine/widgets/story.js";
import { canvasBg, modeBar } from "../../engine/widgets/angles.js";

const W = 680;
const HH = 316;

function rect(svg, x, y, w, h, attrs = {}) {
  return S("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), ...attrs }, svg);
}

function txt(svg, x, y, s, attrs = {}) {
  return T(svg, x, y, s, { "text-anchor": "middle", "dominant-baseline": "central", "font-size": 13, fill: C.line, ...attrs });
}

/* ======================================================================== Q3 */
function q3(root) {
  let day = "mon"; // "mon" | "tue"
  let monTokyo = -7;
  const svg = scene(W, HH);

  const modes = modeBar([
    { id: "mon", label: "Monday (13°C apart)" },
    { id: "tue", label: "Tuesday (+5°C / −2°C)" },
  ], day, (m) => { day = m; draw(); });

  const sld = slider({ label: "Monday Tokyo temp", min: -14, max: 4, step: 1, value: -7, fmt: (v) => `${v > 0 ? "+" : ""}${v}°C`, play: false })
    .on((v) => { monTokyo = v; draw(); });

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const monHK = monTokyo + 13;
    const tueTokyo = monTokyo + 5;
    const tueHK = monHK - 2;
    const tTok = day === "mon" ? monTokyo : tueTokyo;
    const tHK = day === "mon" ? monHK : tueHK;
    const gap = tHK - tTok;

    // Thermometer vertical axis: -16°C .. +18°C mapped to y = 256 .. 44
    const Y = (deg) => 256 - ((deg + 16) / 34) * 212;
    const y0 = Y(0);

    // 0°C freezing line
    seg(svg, [36, y0], [392, y0], { stroke: "#8aa0bd", "stroke-width": 1.6, "stroke-dasharray": "5 4" });
    txt(svg, 46, y0 - 11, "0°C", { fill: "#5b6474", "font-weight": 700, "font-size": 11 });

    // Helper to draw a thermometer column
    function thermo(cx, name, val, col, soft) {
      const yv = Y(val);
      rect(svg, cx - 18, 42, 36, 216, { rx: 18, fill: "#ece6da", stroke: "#b7afa0", "stroke-width": 1.6 });
      rect(svg, cx - 14, yv, 28, 258 - yv, { rx: 14, fill: soft, stroke: col, "stroke-width": 2 });
      S("circle", { cx, cy: 258, r: 19, fill: col, stroke: "#fff", "stroke-width": 2 }, svg);
      txt(svg, cx, 258, `${val > 0 ? "+" : ""}${val}°`, { fill: "#fff", "font-weight": 700, "font-size": 11.5 });
      txt(svg, cx, 290, name, { fill: C.ink, "font-weight": 700, "font-size": 13 });
      txt(svg, cx, yv - 14, `${val > 0 ? "+" : ""}${val}°C`, {
        fill: col, "font-weight": 700, "font-size": 13.5,
        "paint-order": "stroke", stroke: C.paper, "stroke-width": 4,
      });
    }

    thermo(118, "Tokyo", tTok, C.blue, C.blueSoft);
    thermo(308, "Hong Kong", tHK, C.red, C.redSoft);

    // Gap bracket between Tokyo level and HK level!
    const yT = Y(tTok), yH = Y(tHK);
    seg(svg, [146, yT], [280, yT], { stroke: C.blue, "stroke-width": 1.3, "stroke-dasharray": "4 3" });
    seg(svg, [146, yH], [280, yH], { stroke: C.red, "stroke-width": 1.3, "stroke-dasharray": "4 3" });
    seg(svg, [213, yH], [213, yT], { stroke: C.green, "stroke-width": 2.6 });
    rect(svg, 173, (yH + yT) / 2 - 14, 80, 28, { rx: 8, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 });
    txt(svg, 213, (yH + yT) / 2, `Gap = ${gap}°C`, { fill: C.green, "font-weight": 700, "font-size": 12.5 });

    txt(svg, 213, 22, day === "mon" ? "Monday: HK is 13°C warmer than Tokyo" : "Tuesday: Tokyo +5°C, HK −2°C (gap shrinks by 7°C!)", {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });

    const exact = monTokyo === -7;
    predict(svg, "Did Tokyo and Hong Kong warm by the same amount?", {
      title: "Q3 — Tokyo vs HK",
      accent: exact ? C.green : C.ink,
      lines: [
        { text: `(a) Monday (Tokyo = ${monTokyo}°C):`, bold: true, color: C.ink, size: 12.2 },
        { text: `HK = ${monTokyo} + 13 = ${monHK > 0 ? "+" : ""}${monHK}°C`, color: C.red, bold: true },
        { text: "(b) Tuesday changes:", bold: true, rule: true, size: 12.2 },
        { text: `Tokyo: ${monTokyo} + 5 = ${tueTokyo}°C`, color: C.blue },
        { text: `HK: ${monHK} − 2 = ${tueHK > 0 ? "+" : ""}${tueHK}°C`, color: C.red },
        { text: `Diff = ${tueHK} − (${tueTokyo}) = ${tueHK - tueTokyo}°C`, color: C.green, bold: true, rule: true, size: 12.6 },
        { text: "Notice: Tuesday gap is ALWAYS 6°C!", sub: true },
      ],
      badge: exact
        ? { text: "✓ (a) +6°C   (b) 6°C difference", tone: "ok" }
        : { text: `Mon HK: ${monHK}°C | Tue gap: 6°C`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("On Monday Tokyo is $13^\\circ$ colder than Hong Kong. Compare the two readings on each day. How does the gap change?"),
    svg, modes.el, sld.el,
  );
}

/* ======================================================================== Q6 */
function q6(root) {
  let t = 0; // seconds (at Jason = 2 m/s, Jenny = 1 m/s -> Jason reaches 0 at t=15!)
  const svg = scene(W, HH);
  const sld = slider({ label: "Walk time t", min: 0, max: 30, step: 1, value: 0, fmt: (v) => `${v} s`, play: true })
    .on((v) => { t = v; draw(); });
  const bar = tools([
    ["Start (t = 0)", () => { t = 0; sld.set(0); }],
    ["First arrival", () => { t = 15; sld.set(15); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    // Jason starts at -30 m, speed 2 m/s North (+2) -> arrives at 0 at t = 15!
    // Jenny starts at +50 m, speed 1 m/s South (-1) -> at t=15 is at +35 m!
    const posJason = Math.min(0, -30 + 2 * t);
    const posJenny = Math.max(0, 50 - 1 * t);
    const jasonDone = posJason === 0;

    // Vertical North (+) / South (−) road axis (x = 164, y = 42..282 maps +55m .. -35m)
    const ax = 164;
    const Y = (m) => 44 + ((55 - m) / 90) * 238;
    const yShop = Y(0);

    txt(svg, ax, 22, "NORTH (+)", { fill: C.green, "font-weight": 700, "font-size": 12.5 });
    txt(svg, ax, 298, "SOUTH (−)", { fill: C.red, "font-weight": 700, "font-size": 12.5 });
    seg(svg, [ax, 36], [ax, 284], { stroke: C.ink, "stroke-width": 2.4 });

    for (const m of [50, 35, 20, 0, -15, -30]) {
      const ym = Y(m);
      seg(svg, [ax - 6, ym], [ax + 6, ym], { stroke: C.ink, "stroke-width": 1.4 });
      txt(svg, ax - 30, ym, `${m > 0 ? "+" : ""}${m} m`, {
        "font-size": 11, fill: m === 0 ? C.ink : "#5b6474", "font-weight": m === 0 || m === 35 ? 700 : 500,
      });
    }

    // Food shop marker at 0 m
    rect(svg, ax + 12, yShop - 14, 90, 28, { rx: 8, fill: C.amberSoft, stroke: C.amber, "stroke-width": 2 });
    txt(svg, ax + 57, yShop, "Shop (0 m)", { fill: "#8a5200", "font-weight": 700, "font-size": 11.8 });

    // Trails from start positions
    seg(svg, [ax, Y(50)], [ax, Y(posJenny)], { stroke: C.pink, "stroke-width": 5, opacity: 0.4 });
    seg(svg, [ax, Y(-30)], [ax, Y(posJason)], { stroke: C.blue, "stroke-width": 5, opacity: 0.4 });

    // Jenny dot & label (left side)
    S("circle", { cx: ax, cy: Y(posJenny), r: 8.5, fill: C.pink, stroke: "#fff", "stroke-width": 2.2 }, svg);
    rect(svg, 14, Y(posJenny) - 14, 108, 28, { rx: 8, fill: C.pinkSoft, stroke: C.pink, "stroke-width": 1.6 });
    txt(svg, 68, Y(posJenny), `Jenny: +${posJenny} m`, { fill: C.pink, "font-weight": 700, "font-size": 11.8 });

    // Jason dot & label (right side, well clear of Shop pill)
    S("circle", { cx: ax, cy: Y(posJason), r: 8.5, fill: C.blue, stroke: "#fff", "stroke-width": 2.2 }, svg);
    rect(svg, 276, Y(posJason) - 14, 134, 28, { rx: 8, fill: C.blueSoft, stroke: C.blue, "stroke-width": 1.6 });
    txt(svg, 343, Y(posJason), jasonDone ? "Jason: ARRIVED (0)" : `Jason: ${posJason} m`, {
      fill: C.ink, "font-weight": 700, "font-size": 11.6,
    });

    // Speed ratio pill top-right
    rect(svg, 260, 44, 146, 46, { rx: 9, fill: "#ffffff", stroke: "#dfd7c8" });
    txt(svg, 333, 59, "Speed Ratio 2 : 1", { fill: C.ink, "font-weight": 700, "font-size": 12 });
    txt(svg, 333, 77, `Walked: J=${Math.min(30, 2 * t)}m, Je=${Math.min(50, t)}m`, { fill: "#5b6474", "font-size": 11.2 });

    predict(svg, "Who arrives first? Where is the other walker at that instant?", {
      title: "Q6 — North–South Walk",
      accent: t === 15 ? C.green : C.ink,
      lines: [
        { text: "(a) Starting locations:", bold: true, color: C.ink },
        { text: "Jenny: +50 m,  Jason: −30 m", color: C.ink, size: 12.2 },
        { text: "(b)(i) Who arrives first?", bold: true, rule: true },
        { text: "Jason is closer (30m < 50m)", color: C.blue, size: 12 },
        { text: "AND twice as fast ⇒ Jason!", color: C.green, bold: true, size: 12.2 },
        { text: "(b)(ii) When Jason walks 30 m:", bold: true, rule: true, size: 12 },
        { text: "Jenny walks 30 ÷ 2 = 15 m", color: C.pink },
        { text: "Jenny = +50 − 15 = +35 m", color: C.green, bold: true, size: 13.2 },
      ],
      badge: { text: "✓ Jason first | Jenny at +35 m", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("Jenny starts at $+50$ m and Jason at $-30$ m. Jason walks twice as fast. Start both walkers and pause at the first arrival."),
    svg, bar, sld.el,
  );
  return () => sld.stop();
}

/* ======================================================================== Q10 */
function q10(root) {
  let att = 12;
  let cor = 6;
  const svg = scene(W, HH);
  const sldA = slider({ label: "Attempted (of 15)", min: 6, max: 15, step: 1, value: 12, fmt: (v) => String(v), play: false })
    .on((v) => { att = v; if (cor > att) { cor = att; sldC.set(cor); } draw(); });
  const sldC = slider({ label: "Correct answers", min: 0, max: 15, step: 1, value: 6, fmt: (v) => String(v), play: false })
    .on((v) => { cor = Math.min(v, att); if (v > att) sldC.set(cor); draw(); });
  const bar = tools([
    ["Reset John (12 attempted, 6 correct)", () => { att = 12; cor = 6; sldA.set(12); sldC.set(6); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const wrg = att - cor;
    const blk = 15 - att;
    const score = 5 * cor - 3 * wrg - 2 * blk;
    const exact = att === 12 && cor === 6;

    txt(svg, 212, 24, "15-Question Marking Board (+5 Correct / −3 Wrong / −2 Blank)", {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });

    // 5 x 3 Grid of 15 MC tiles
    const gx = 32, gy = 48, cw = 72, ch = 46;
    for (let i = 0; i < 15; i++) {
      const r = Math.floor(i / 5), c = i % 5;
      const isCor = i < cor;
      const isWrg = i >= cor && i < att;
      rect(svg, gx + c * cw, gy + r * ch, cw - 6, ch - 6, {
        rx: 7,
        fill: isCor ? C.greenSoft : isWrg ? C.redSoft : "#ece8df",
        stroke: isCor ? C.green : isWrg ? C.red : "#9aa3b2",
        "stroke-width": 1.8,
      });
      txt(svg, gx + c * cw + (cw - 6) / 2, gy + r * ch + 13, `Q${i + 1}`, {
        fill: "#5b6474", "font-size": 10.5, "font-weight": 600,
      });
      txt(svg, gx + c * cw + (cw - 6) / 2, gy + r * ch + 28, isCor ? "+5" : isWrg ? "−3" : "−2", {
        fill: isCor ? C.green : isWrg ? C.red : "#525866",
        "font-weight": 700, "font-size": 14,
      });
    }

    // Score tug-of-war balance bar at bottom
    const by = 216, cx = 212;
    rect(svg, 28, by, 368, 30, { rx: 8, fill: "#ffffff", stroke: "#dfd7c8" });
    const pW = Math.min(176, (cor * 5 / 75) * 176);
    const nW = Math.min(176, ((wrg * 3 + blk * 2) / 75) * 176);
    rect(svg, cx, by + 4, pW, 22, { rx: 4, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.5 });
    rect(svg, cx - nW, by + 4, nW, 22, { rx: 4, fill: C.redSoft, stroke: C.red, "stroke-width": 1.5 });
    seg(svg, [cx, by - 4], [cx, by + 34], { stroke: C.ink, "stroke-width": 2 });
    txt(svg, cx + 88, by + 46, `Gained: +${cor * 5}`, { fill: C.green, "font-weight": 700, "font-size": 12.5 });
    txt(svg, cx - 88, by + 46, `Deducted: −${wrg * 3 + blk * 2}`, { fill: C.red, "font-weight": 700, "font-size": 12.5 });
    txt(svg, cx, 288, `Final Score = +${cor * 5} − ${wrg * 3} − ${blk * 2} = ${score}`, {
      fill: score >= 0 ? C.green : C.red, "font-weight": 700, "font-size": 14,
    });

    predict(svg, "Which costs more marks, a wrong answer or a blank?", {
      title: "Q10 — 3-Category Marks",
      accent: exact ? C.green : C.ink,
      lines: [
        { text: `Correct: ${cor} × (+5) = ${cor ? "+" + cor * 5 : "0"}`, color: C.green, bold: true },
        { text: `Wrong: ${wrg} × (−3) = ${wrg ? "−" + wrg * 3 : "0"}`, color: C.red, bold: true },
        { text: `No ans: ${blk} × (−2) = ${blk ? "−" + blk * 2 : "0"}`, color: "#5b6474", bold: true },
        { text: "Check count: " + `${cor} + ${wrg} + ${blk} = 15`, sub: true, gap: 2 },
        { text: "Final Score:", bold: true, rule: true },
        { text: `${cor * 5} − ${wrg * 3} − ${blk * 2} = ${score}`, color: score >= 0 ? C.green : C.red, bold: true, size: 15 },
      ],
      badge: exact ? { text: "✓ Textbook: John gets 6 marks", tone: "ok" } : { text: `Live final score = ${score}`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("In Q10, a 15-question test gives $+5$ (correct), $-3$ (wrong), and $-2$ (blank). Adjust John's attempted and correct counts to see all three directed-number totals balance!"),
    svg, bar, sldA.el, sldC.el,
  );
}

/* ======================================================================== Q11 */
function q11(root) {
  const TIMES = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "1:00", "1:30", "2:00"];
  const DELTAS = [0, -0.3, -0.5, -0.7, -0.3, -0.2, 0.5, 0.7, 0.9];
  const TEMPS = [];
  let c = 39.7;
  for (const d of DELTAS) { c = Math.round((c + d) * 10) / 10; TEMPS.push(c); }
  // [39.7, 39.4, 38.9, 38.2, 37.9, 37.7, 38.2, 38.9, 39.8]

  let idx = 0;
  const svg = scene(W, HH);
  const sld = slider({ label: "Check time", min: 0, max: 8, step: 1, value: 0, fmt: (v) => TIMES[v], play: true })
    .on((v) => { idx = v; draw(); });
  const bar = tools([
    ["11:30 a.m.", () => { idx = 3; sld.set(3); }],
    ["12:30 p.m.", () => { idx = 5; sld.set(5); }],
    ["2 p.m.", () => { idx = 8; sld.set(8); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const gx = 52, gy = 34, gw = 344, gh = 212;
    const X = (i) => gx + (i / 8) * gw;
    const Y = (t) => gy + ((40.2 - t) / 4.2) * gh; // 36.0 .. 40.2°C

    // 3 Clinical Fever Zones!
    rect(svg, gx, Y(40.2), gw, Y(38.35) - Y(40.2), { fill: "#fdeae8" }); // Common fever 38.4-39.7+
    rect(svg, gx, Y(38.35), gw, Y(37.25) - Y(38.35), { fill: "#fff4d9" }); // Low-grade 37.3-38.3
    rect(svg, gx, Y(37.25), gw, Y(36.0) - Y(37.25), { fill: "#e6f6ec" }); // Normal 36.0-37.2

    txt(svg, gx + 124, Y(39.92), "Common fever (38.4–39.7+)", { fill: C.red, "font-weight": 700, "font-size": 10 });
    txt(svg, gx + 48, Y(37.55), "Low-grade", { fill: "#9a5d00", "font-weight": 700, "font-size": 10 });
    txt(svg, gx + 60, Y(36.55), "Normal (36–37.2)", { fill: C.green, "font-weight": 700, "font-size": 10 });

    for (const tv of [36, 37, 38, 39, 40]) {
      seg(svg, [gx, Y(tv)], [gx + gw, Y(tv)], { stroke: "#d6cebe", "stroke-width": 0.9 });
      txt(svg, gx - 20, Y(tv), `${tv}°`, { "font-size": 10.5, fill: "#5b6474" });
    }
    seg(svg, [gx, gy], [gx, gy + gh], { stroke: C.ink, "stroke-width": 1.6 });
    seg(svg, [gx, gy + gh], [gx + gw, gy + gh], { stroke: C.ink, "stroke-width": 1.6 });

    // Full path + active curve
    let full = "", curP = "";
    for (let i = 0; i <= 8; i++) {
      const cmd = i === 0 ? "M" : "L";
      full += `${cmd}${X(i).toFixed(1)},${Y(TEMPS[i]).toFixed(1)} `;
      if (i <= idx) curP += `${cmd}${X(i).toFixed(1)},${Y(TEMPS[i]).toFixed(1)} `;
    }
    S("path", { d: full, fill: "none", stroke: "#b9c4d4", "stroke-width": 2, "stroke-dasharray": "4 3" }, svg);
    S("path", { d: curP, fill: "none", stroke: C.ink, "stroke-width": 2.8 }, svg);

    for (let i = 0; i <= 8; i++) {
      const act = i === idx;
      S("circle", {
        cx: X(i), cy: Y(TEMPS[i]), r: act ? 6.5 : 3.8,
        fill: act ? C.amber : TEMPS[i] <= 38.3 ? "#d97706" : C.red,
        stroke: "#fff", "stroke-width": act ? 2.2 : 1.1,
      }, svg);
      if (i % 2 === 0 || act) {
        txt(svg, X(i), gy + gh + 14, TIMES[i], { "font-size": 10, fill: act ? C.ink : "#5b6474", "font-weight": act ? 700 : 500 });
      }
    }

    const ct = TEMPS[idx];
    const zone = ct <= 37.2 ? "Normal" : ct <= 38.3 ? "Low-grade fever" : "Common fever";
    const dStr = idx === 0 ? "Start" : `${DELTAS[idx] > 0 ? "+" : ""}${DELTAS[idx]}°C`;
    const callText = `${TIMES[idx]}: ${ct}°C (${dStr})`;
    const pillW = Math.max(114, callText.length * 6.5 + 14);
    const callX = idx <= 4 ? Math.min(gx + gw - pillW / 2 - 4, X(idx) + pillW / 2 + 12)
      : idx === 5 ? X(idx)
      : Math.max(gx + pillW / 2 + 4, X(idx) - pillW / 2 - 12);
    const callY = idx === 5 ? Y(ct) - 20 : ct >= 39.4 ? Y(ct) + 18 : Y(ct) - 16;
    rect(svg, callX - pillW / 2, callY - 10, pillW, 20, { rx: 6, fill: "#ffffff", stroke: "#dfd7c8", "stroke-width": 1.2 });
    txt(svg, callX, callY, callText, {
      fill: C.ink, "font-weight": 700, "font-size": 11.2,
    });
    txt(svg, 224, 286, "Compare this reading with the normal band.", {
      fill: C.red, "font-weight": 700, "font-size": 11.8,
    });

    predict(svg, "Does the temperature ever reach the normal range?", {
      title: "Q11 — Fever Zone Monitor",
      accent: C.red,
      lines: [
        { text: `${TIMES[idx]}: ${ct}°C (${zone})`, bold: true, color: ct <= 38.3 ? "#9a5d00" : C.red, size: 12 },
        { text: "(a) First enters low-grade:", bold: true, rule: true, size: 12 },
        { text: "11:30 a.m. (38.2°C ≤ 38.3°C)", color: "#9a5d00", bold: true, size: 11.8 },
        { text: "(b) Min & Max (10am–2pm):", bold: true, rule: true, size: 12 },
        { text: "Lowest = 37.7°C (12:30 p.m.)", color: C.ink, size: 11.8 },
        { text: "Highest = 39.8°C (2:00 p.m.)", color: C.red, bold: true, size: 11.8 },
        { text: "(c) Never normal & rose >39.7°", color: C.red, bold: true, rule: true, size: 11.8 },
      ],
      badge: { text: "✗ Medicine was NOT effective", tone: "bad" },
    });
  }

  draw();
  root.append(
    question("Move along the temperature chart from 10 a.m. Compare each reading with the normal band before deciding whether the medicine worked."),
    svg, bar, sld.el,
  );
  return () => sld.stop();
}

/* ======================================================================== Q13 */
function q13(root) {
  let c1 = 11; // Attempt 1 correct (out of 20)
  let c2 = 4;  // Attempt 2 correct (out of 20 - c1)
  const svg = scene(W, HH);
  const sld1 = slider({ label: "1st attempt correct", min: 4, max: 18, step: 1, value: 11, fmt: (v) => String(v), play: false })
    .on((v) => { c1 = v; const max2 = 20 - c1; if (c2 > max2) { c2 = max2; sld2.set(c2); } draw(); });
  const sld2 = slider({ label: "2nd attempt correct", min: 0, max: 16, step: 1, value: 4, fmt: (v) => String(v), play: false })
    .on((v) => { const max2 = 20 - c1; c2 = Math.min(v, max2); if (v > max2) sld2.set(c2); draw(); });
  const bar = tools([
    ["Reset Maggie (11 & 4)", () => { c1 = 11; c2 = 4; sld1.set(11); sld2.set(4); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const w1 = 20 - c1;
    const w2 = w1 - c2;
    const m1 = 10 * c1 - 5 * w1;
    const m2 = 7 * c2 - 5 * w2;
    const tot = m1 + m2;
    const exact = c1 === 11 && c2 === 4;

    txt(svg, 212, 22, "Two-Attempt Quiz Funnel (Only WRONG Qs go to Attempt 2!)", {
      fill: C.ink, "font-weight": 700, "font-size": 12,
    });

    // Attempt 1 Box (top)
    rect(svg, 24, 42, 376, 94, { rx: 10, fill: "#ffffff", stroke: C.blue, "stroke-width": 2 });
    txt(svg, 212, 59, `Attempt 1 (All 20 questions):   +10 correct, −5 wrong`, { fill: C.ink, "font-weight": 700, "font-size": 12 });
    const barW = 340, wC1 = (c1 / 20) * barW, wW1 = barW - wC1;
    rect(svg, 42, 74, wC1, 30, { rx: 5, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 });
    rect(svg, 42 + wC1, 74, wW1, 30, { rx: 5, fill: C.redSoft, stroke: C.red, "stroke-width": 1.6 });
    if (wC1 > 55) txt(svg, 42 + wC1 / 2, 89, `${c1} Right (+${c1 * 10})`, { fill: C.green, "font-weight": 700, "font-size": 11.5 });
    if (wW1 > 55) txt(svg, 42 + wC1 + wW1 / 2, 89, `${w1} Wrong (−${w1 * 5})`, { fill: C.red, "font-weight": 700, "font-size": 11.5 });
    txt(svg, 212, 121, `Attempt 1 Subtotal = ${c1 * 10} − ${w1 * 5} = ${m1} marks`, { fill: C.ink, "font-weight": 700, "font-size": 12.2 });

    // Funnel arrow from red wrong segment down to Attempt 2!
    const fx = 42 + wC1 + wW1 / 2;
    seg(svg, [fx, 136], [fx, 158], { stroke: C.red, "stroke-width": 2.4 });
    const onLeft = fx > 210;
    txt(svg, onLeft ? fx - 72 : fx + 72, 149, `↓ ${w1} wrong Qs retaken`, {
      fill: C.red, "font-weight": 700, "font-size": 11.2,
    });

    // Attempt 2 Box (bottom)
    rect(svg, 24, 162, 376, 94, { rx: 10, fill: "#ffffff", stroke: C.amber, "stroke-width": 2 });
    txt(svg, 212, 179, `Attempt 2 (${w1} retaken Qs):   +7 correct, −5 wrong`, { fill: "#9a5d00", "font-weight": 700, "font-size": 12 });
    const wC2 = w1 ? (c2 / w1) * barW : 0, wW2 = barW - wC2;
    rect(svg, 42, 194, wC2, 30, { rx: 5, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.6 });
    rect(svg, 42 + wC2, 194, wW2, 30, { rx: 5, fill: C.redSoft, stroke: C.red, "stroke-width": 1.6 });
    if (wC2 > 55) txt(svg, 42 + wC2 / 2, 209, `${c2} Right (+${c2 * 7})`, { fill: C.green, "font-weight": 700, "font-size": 11.5 });
    if (wW2 > 55) txt(svg, 42 + wC2 + wW2 / 2, 209, `${w2} Wrong (−${w2 * 5})`, { fill: C.red, "font-weight": 700, "font-size": 11.5 });
    txt(svg, 212, 241, `Attempt 2 Subtotal = ${c2 * 7} − ${w2 * 5} = ${m2 > 0 ? "+" : ""}${m2} marks`, { fill: "#9a5d00", "font-weight": 700, "font-size": 12.2 });

    // Grand total banner
    rect(svg, 48, 268, 328, 34, { rx: 9, fill: C.greenSoft, stroke: C.green, "stroke-width": 1.8 });
    txt(svg, 212, 285, `Overall Total = ${m1} + (${m2}) = ${tot} marks`, { fill: C.green, "font-weight": 700, "font-size": 14 });

    predict(svg, "How many questions can Maggie try again?", {
      title: "Q13 — 2-Attempt Quiz",
      accent: exact ? C.green : C.ink,
      lines: [
        { text: "Attempt 1 (20 Qs):", bold: true, color: C.ink },
        { text: `${c1}×10 + ${w1}×(−5) = ${m1}`, color: C.ink },
        { text: `Attempt 2 (${w1} wrong Qs):`, bold: true, rule: true, color: "#9a5d00" },
        { text: `${c2}×7 + ${w2}×(−5) = ${m2}`, color: "#9a5d00" },
        { text: "Grand Total:", bold: true, rule: true },
        { text: `${m1} + (${m2}) = ${tot}`, color: C.green, bold: true, size: 15.5 },
      ],
      badge: exact ? { text: "✓ Textbook: 65 + 3 = 68 marks", tone: "ok" } : { text: `Live total = ${tot} marks`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("Maggie can retry only the questions she missed. Adjust her first score, then check the size of the second set."),
    svg, bar, sld1.el, sld2.el,
  );
}

/* ======================================================================== Q16 */
function q16(root) {
  let k = 1; // number of [+2] pairs shown (1..24)
  const svg = scene(W, HH);
  const sld = slider({ label: "Bracket pairs counted", min: 1, max: 24, step: 1, value: 1, fmt: (v) => `${v} / 24`, play: true })
    .on((v) => { k = v; draw(); });
  const bar = tools([
    ["All 24 pairs", () => { k = 24; sld.set(24); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    const pairSum = 2 * k;
    const total = -2 + pairSum - 100;

    txt(svg, 212, 22, "Every Pair [ (−4n) − (−4n−2) ] Collapses to +2 !", {
      fill: C.ink, "font-weight": 700, "font-size": 12.5,
    });

    // Top pattern spotlight
    rect(svg, 22, 42, 380, 56, { rx: 10, fill: "#ffffff", stroke: "#dfd7c8" });
    txt(svg, 212, 58, "(−4) − (−6) = −4 + 6 = +2    |    (−8) − (−10) = +2", { fill: C.green, "font-weight": 700, "font-size": 12 });
    txt(svg, 212, 80, "How many pairs from 4 to 96 (step 4)?   96 ÷ 4 = 24 pairs!", { fill: C.ink, "font-weight": 700, "font-size": 12.2 });

    // 6 x 4 Grid of the 24 (+2) bracket tiles!
    const gx = 32, gy = 112, cw = 60, ch = 30;
    for (let i = 0; i < 24; i++) {
      const r = Math.floor(i / 6), c = i % 6;
      const active = i < k;
      const n = (i + 1) * 4;
      rect(svg, gx + c * cw, gy + r * ch, cw - 5, ch - 5, {
        rx: 5,
        fill: active ? C.greenSoft : "#efeae0",
        stroke: active ? C.green : "#cfc7b8",
        "stroke-width": active ? 1.7 : 1,
      });
      txt(svg, gx + c * cw + (cw - 5) / 2, gy + r * ch + (ch - 5) / 2, active ? "+2" : `−${n}`, {
        fill: active ? C.green : "#7a8291", "font-weight": 700, "font-size": 12,
      });
    }

    // Sandwich equation bar: (−2) + [24 × +2] + (−100)
    rect(svg, 22, 246, 380, 52, { rx: 10, fill: "#fff8e8", stroke: "#efc884", "stroke-width": 1.5 });
    txt(svg, 212, 264, `Sandwich:  (−2)  +  [${k} × (+2)]  +  (−100)`, { fill: C.ink, "font-weight": 700, "font-size": 12.8 });
    txt(svg, 212, 284, `= −2 + ${pairSum} − 100 = ${total}`, {
      fill: k === 24 ? C.green : "#9a5d00", "font-weight": 700, "font-size": 14,
    });

    predict(svg, "What does one pair add? Which numbers have no partner?", {
      title: "Q16 — Pair Telescoping",
      accent: k === 24 ? C.green : C.ink,
      lines: [
        { text: "(a) Each bracket difference:", bold: true, color: C.ink, size: 12.2 },
        { text: "(−4) − (−6) = −4 + 6 = +2", color: C.green, bold: true },
        { text: "(b) Count brackets (4..96):", bold: true, rule: true, size: 12.2 },
        { text: "96 ÷ 4 = 24 brackets of (+2)", color: C.ink, size: 12 },
        { text: `Partial (${k} pairs): +${pairSum}`, color: "#9a5d00", bold: true },
        { text: "Full sum:", bold: true, rule: true },
        { text: "−2 + 24×(+2) − 100 = −54", color: C.green, bold: true, size: 13.5 },
      ],
      badge: k === 24 ? { text: "✓ (a) +2   (b) −54", tone: "ok" } : { text: `Counted ${k}/24 pairs (+${pairSum})`, tone: "info" },
    });
  }

  draw();
  root.append(
    question("Group the terms from $(-4)-(-6)$ onwards into pairs. Compare the first and last pairs before adding the unpaired terms."),
    svg, bar, sld.el,
  );
  return () => sld.stop();
}

/* ======================================================================== Q17 */
function q17(root) {
  let t = 0; // seconds (Jack arrives at 1000s, Tommy arrives at 1500s!)
  const svg = scene(W, HH);
  const sld = slider({ label: "Walk time t", min: 0, max: 1500, step: 25, value: 0, fmt: (v) => `${v} s`, play: true })
    .on((v) => { t = v; draw(); });
  const bar = tools([
    ["Start (0 s)", () => { t = 0; sld.set(0); }],
    ["Near the library", () => { t = 350; sld.set(350); }],
    ["First arrival", () => { t = 1000; sld.set(1000); }],
    ["Both have arrived", () => { t = 1500; sld.set(1500); }],
  ]);

  function draw() {
    clear(svg);
    canvasBg(svg, W, HH);
    // East (+) / West (−) number line: -500 .. +700 mapped to x = 36 .. 388
    const X = (m) => 36 + ((m + 500) / 1200) * 352;
    const yAxis = 156;

    // Jack: starts +300, walks West 500m to Library (-200) at 1.4 m/s (takes 500/1.4 ≈ 357.14s),
    // then East 900m to Cinema (+700) (total 1400m -> arrives at 1000s!)
    const dJack = Math.min(1400, 1.4 * t);
    const posJack = dJack <= 500 ? 300 - dJack : -200 + (dJack - 500);
    // Tommy: starts -500, walks East directly 1200m to Cinema (+700) at 0.8 m/s (arrives at 1500s!)
    const dTommy = Math.min(1200, 0.8 * t);
    const posTommy = -500 + dTommy;
    const tomGap = Math.round(700 - posTommy);

    txt(svg, 212, 22, "WEST (−)  ←————  School (0)  ————→  EAST (+)", { fill: C.ink, "font-weight": 700, "font-size": 12 });

    // Main road line
    seg(svg, [24, yAxis], [400, yAxis], { stroke: C.ink, "stroke-width": 2.4 });
    const places = [
      { m: -500, name: "Tommy", dy: 28 },
      { m: -200, name: "Library", dy: 28 },
      { m: 0, name: "School", dy: -26 },
      { m: 300, name: "Jack", dy: 28 },
      { m: 700, name: "Cinema", dy: -26 },
    ];
    for (const p of places) {
      const xp = X(p.m);
      seg(svg, [xp, yAxis - 7], [xp, yAxis + 7], { stroke: C.ink, "stroke-width": 1.6 });
      txt(svg, xp, yAxis + p.dy, p.name, { fill: C.ink, "font-weight": 700, "font-size": 10.8 });
      txt(svg, xp, yAxis + p.dy + (p.dy > 0 ? 14 : -14), `${p.m > 0 ? "+" : ""}${p.m}`, { fill: "#5b6474", "font-size": 10 });
    }

    // Jack lane (above road, y = 84)
    const yJ = 86;
    seg(svg, [X(300), yJ - 6], [X(-200), yJ - 6], { stroke: C.blue, "stroke-width": 2, "stroke-dasharray": "4 3" });
    seg(svg, [X(-200), yJ + 6], [X(700), yJ + 6], { stroke: C.blue, "stroke-width": 2, "stroke-dasharray": "4 3" });
    S("circle", { cx: X(posJack), cy: yJ, r: 9, fill: C.blue, stroke: "#fff", "stroke-width": 2.2 }, svg);
    txt(svg, X(posJack), yJ, "J", { fill: "#fff", "font-weight": 700, "font-size": 10.5 });
    txt(svg, 212, 56, `Jack (1.4 m/s): walked ${Math.round(dJack)} / 1400 m  ${dJack >= 1400 ? "— ARRIVED!" : ""}`, {
      fill: C.blue, "font-weight": 700, "font-size": 12,
    });

    // Tommy lane (below road, y = 228)
    const yT = 228;
    seg(svg, [X(-500), yT], [X(posTommy), yT], { stroke: C.pink, "stroke-width": 4, opacity: 0.45 });
    if (tomGap > 0) {
      seg(svg, [X(posTommy), yT], [X(700), yT], { stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "5 4" });
      txt(svg, (X(posTommy) + X(700)) / 2, yT - 13, `${tomGap} m left`, { fill: C.red, "font-weight": 700, "font-size": 11.5 });
    }
    S("circle", { cx: X(posTommy), cy: yT, r: 9, fill: C.pink, stroke: "#fff", "stroke-width": 2.2 }, svg);
    txt(svg, X(posTommy), yT, "T", { fill: "#fff", "font-weight": 700, "font-size": 10.5 });
    txt(svg, 212, 260, `Tommy (0.8 m/s): walked ${Math.round(dTommy)} / 1200 m  (pos ${Math.round(posTommy) > 0 ? "+" : ""}${Math.round(posTommy)} m)`, {
      fill: C.pink, "font-weight": 700, "font-size": 12,
    });
    txt(svg, 212, 286, t === 1000 ? "At t = 1000 s: Jack arrives at Cinema, Tommy is 400 m away!" : `Clock: t = ${t} s`, {
      fill: t === 1000 ? C.green : C.ink, "font-weight": 700, "font-size": 12,
    });

    predict(svg, "Who reaches the cinema first? How far behind is the other?", {
      title: "Q17 — Cinema Walk Race",
      accent: t === 1000 ? C.green : C.ink,
      lines: [
        { text: "(a) Total distances:", bold: true, color: C.ink },
        { text: "Jack: 500 + 900 = 1400 m", color: C.blue, bold: true },
        { text: "Tommy: 700 − (−500) = 1200 m", color: C.pink, bold: true, size: 12 },
        { text: "(b)(i) Arrival times:", bold: true, rule: true },
        { text: "Jack = 1400 ÷ 1.4 = 1000 s", color: C.blue, bold: true },
        { text: "Tommy = 1200 ÷ 0.8 = 1500 s", color: C.pink },
        { text: "(b)(ii) Gap at t = 1000 s:", bold: true, rule: true },
        { text: "0.8 × (1500 − 1000) = 400 m", color: C.green, bold: true, size: 12.2 },
      ],
      badge: { text: "✓ Jack first | Tommy 400 m away", tone: "ok" },
    });
  }

  draw();
  root.append(
    question("In Q17, Jack walks from $+300\\text{ m}$ to the Library ($-200\\text{ m}$) then Cinema ($+700\\text{ m}$) at $1.4\\text{ m/s}$, while Tommy walks directly from $-500\\text{ m}$ at $0.8\\text{ m/s}$. Press ▶ to race!"),
    svg, bar, sld.el,
  );
  return () => sld.stop();
}

/* ================================================================ registry */
const WIDGETS = {
  q3, q6, q10, q11, q13, q16, q17,
};

export function hasGraphic(id) {
  return id in WIDGETS;
}

export function mountGraphic(id, root) {
  const fn = WIDGETS[id];
  return fn ? fn(root) : null;
}
