import {wordScene} from "../widgets/s2-context.js";
import {reading} from "../widgets/s2-reading.js";
import { lesson16 } from "./jm16-scenes.js";
import { lesson17 } from "./jm17-match.js";
import { lesson20, lab20 } from "./jm20-studio.js";
import { buildPlot, drawLesson, mountPlotGame } from "./jm19-plot.js";
/**
 * S2 Classroom Visual Proofs (film) and Interactive Labs (lab),
 * integrated natively into maths-ebook-local's reader.html.
 */

let cssLoaded = false;
function ensureCss() {
  if (cssLoaded) return;
  cssLoaded = true;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("./s2-studio.css?v=s2v18", import.meta.url).href;
  document.head.appendChild(link);
}

const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const latex = (s) => String(s).replace(/@([^@/]+)\/([^@]+)@/g, "\\frac{$1}{$2}");

const math = (s) => {
  if (window.katex) {
    return window.katex.renderToString(latex(s), {
      throwOnError: false,
      displayMode: false,
      strict: false,
      trust: false,
    });
  }
  return esc(s);
};

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const fmt = (x) => (Number.isInteger(x) ? x : String(+x.toFixed(3)));
const lerp = (x, y, t) => (Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], t)) : x + (y - x) * t);
const sample = (a, t) => {
  const u = clamp(t) * (a.length - 1);
  const i = Math.floor(u);
  return lerp(a[i], a[Math.min(i + 1, a.length - 1)], u - i);
};
const ease = (t) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
function shuffle(ar) {
  ar = [...ar];
  for (let i = ar.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ar[i], ar[j]] = [ar[j], ar[i]];
  }
  return ar;
}

const PATHS = {
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  lab: "M7 3h10M9 3v7L3 20h18L15 10V3M7 14h10",
  film: "M3 4h18v16H3ZM10 8l6 4-6 4Z",
  close: "M5 5l14 14M5 19 19 5",
  full: "M4 9V4h5M15 4h5v5m0 6v5h-5M9 20H4v-5",
  reset: "M5 8a9 9 0 1 1-1 6M5 3v6h6",
  play: "M6 3v18l15-9Z",
  pause: "M8 4v16M16 4v16",
};
const icon = (n) => {
  if (n === "lab") {
    return `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16h14M5 13l4-5 3 3 4-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (n === "film") {
    return `<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="4" width="16" height="12" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.2 7.3v5.4l4.6-2.7z" fill="currentColor" stroke="none"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
};
const btn = (act, label, ic = "", extra = "") =>
  `<button type="button" data-do="${act}" title="${esc(label)}" aria-label="${esc(label)}" ${extra}>${ic ? icon(ic) : esc(label)}</button>`;

const ACCENTS = { 16: "#00736b", 17: "#504bb1", 19: "#22599c", 20: "#a74024" };
const accentFor = (m) => ACCENTS[String(m?.id || "").slice(0, 2)] || "#096862";

const colors = ["#057a78", "#4264c7", "#bb551c", "#913b89"];
const inkBlue = "#17374e";
const C = (a, x, y, t = "middle", f = 17, c = inkBlue) =>
  `<text x="${x}" y="${y}" text-anchor="${t}" font-size="${f}" font-weight="620" fill="${c}">${esc(a)}</text>`;
const L = (a, b, c = "#7e9bae", w = 1.6, d = "") =>
  `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`;
const P = (pts, col, f = ".16", w = 2) =>
  `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" stroke="${col}" fill="${col}" fill-opacity="${f}" stroke-width="${w}" stroke-linejoin="round"/>`;
const dot = (p, c, r = 5) =>
  `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" stroke="white" stroke-width="1.6"/>`;
const rec = (x, y, w, h, c, f = 0.17, r = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity="${f}" stroke="${c}" stroke-width="1.4" rx="${r}"/>`;
const tee = (x, y, t, c) => dot([x, y], c, 16) + C(t, x, y + 5, "middle", 16, "white");
const svg = (s) => `<svg class="s2s-viz" viewBox="0 0 380 340" role="img" aria-label="Mathematical model">${s}</svg>`;

const appear = (content, u) => {
  const alpha = ease(u);
  return `<g opacity="${alpha}" transform="translate(0 ${(1-alpha)*5})">${content}</g>`;
};
function drawing(m, t, play = null) {
  const { type: k, v, motion: z } = m;
  let s = "";
  const goal = Boolean(play);
  const st = play || {};
  if (k === "square") {
    const [a, b, c] = v;
    const r = (276 * a) / (a + b);
    const u = 276 - r;
    const coef = goal ? st.shift : clamp((t - 0.19) * 1.7);
    s += `<g transform="translate(52 32)">` + rec(0, 0, 276, 276, inkBlue, 0.025, 1);
    // Keep each label attached to its region throughout the rearrangement.
    const centre = 1 - ease(coef / .26);
    const corners = ease((coef - .73) / .27);
    s += `<g opacity="${centre}">` +
      P([[r, 0], [276, r], [u, 276], [0, u]], colors[2], .22) +
      C("c²", 138, 149, "middle", 30, colors[2]) + "</g>";
    s += `<g opacity="${corners}">` +
      rec(0, 0, r, r, colors[0], .18, 0) +
      rec(r, r, u, u, colors[1], .2, 0) +
      appear(C("a²", r / 2, r / 2 + 9, "middle", Math.min(r * .5, 28), colors[0]), (coef-.76)/.20) +
      appear(C("b²", r + u / 2, r + u / 2 + 9, "middle", Math.min(u * .5, 28), colors[1]), (coef-.81)/.19) + "</g>";
    for (const i of [1, 0, 2, 3]) {
      const f = ease((coef - [0.02, 0, 0.02, 0.43][i]) / 0.55);
      s += P(sample(z[i], f), inkBlue, i === 1 ? 0.075 : 0.15);
    }
    s += C("a", r / 2, -9, "middle", 18, colors[0]) + C("b", r + u / 2, -9, "middle", 18, colors[1]) + "</g>";
    const test = c && Math.abs(a * a + b * b - c * c) > 0.001;
    if (test) s += C("Compare with the proposed side separately", 190, 331, "middle", 15);
    else {
      const note = text => C(text, 190, 331, "middle", 15);
      s += appear(note("One central square"), (.32-coef)/.21);
      s += appear(note("Rearrange the four triangles"), Math.min((coef-.32)/.12, (.73-coef)/.12));
      s += appear(note("Two corner squares"), (coef-.73)/.22);
    }
  } else if (k === "graph") {
    const B = z.B;
    const point = ([x, y]) => [190 + (x * 139) / B, 166 - (y * 139) / B];
    const step = B > 14 ? Math.ceil(B / 6) : B > 8 ? 2 : 1;
    const maxTick = Math.floor(B / step) * step;
    const maxChars = String(-maxTick).length;
    const tickFs = maxChars >= 5 ? 11 : maxChars >= 4 ? 12 : 13;
    const pxStep = (step * 139) / B;
    const xLabelEvery = Math.max(1, Math.ceil((maxChars * tickFs * 0.65 + 8) / pxStep));
    for (let i = -maxTick; i <= B; i += step) {
      const x = point([i, i]);
      s += L([x[0], 27], [x[0], 305], i ? "#d5e2e5" : inkBlue, i ? 1 : 1.5) + L([51, x[1]], [329, x[1]], i ? "#d5e2e5" : inkBlue, i ? 1 : 1.5);
      if (i && (B >= 8 || i % 2 === 0)) {
        const idx = Math.round(i / step);
        if (idx % xLabelEvery === 0) s += C(i, x[0], 322, "middle", tickFs);
        s += C(i, 42, x[1] + 4, "end", tickFs);
      }
    }
    const vars = /19C(14|15|26)$/.test(m.id) ? ["a", "b"] : ["x", "y"];
    s += C(vars[0], 348, 171) + C(vars[1], 190, 18);
    z.L.forEach((arr, i) => {
      const f = goal ? 1 : ease((t - 0.18 * i) * 3.2);
      if (f > 0) s += L(point(arr[0]), point(sample(arr, f)), colors[i], 3.3, i === 1 && !z.P.length ? "7 5" : "");
    });
    let marks = goal ? (z.L.length > 1 && !z.P.length ? [] : [st.point]) : z.P.length ? z.P : z.trace;
    if (!goal && z.trace.length) {
      const den = m.eq.length;
      let first = den - z.trace.length;
      if (m.id === "19A11") first = 2;
      if (["19A6", "19A7", "19A8", "19A14", "19A17"].includes(m.id)) first = 1;
      const gap = Math.max(1, (den - first) / z.trace.length);
      marks = z.trace.filter((_, i) => t * den >= first + gap * i + 0.18);
    }
    marks.forEach((pt, i) => {
      const progress = goal || !z.P.length ? 1 : clamp((t - .58 - i * .112) / .16);
      if (!progress) return;
      const h = point(pt);
      const travel = ease(progress * 1.8);
      const radius = goal ? 8 : 6 * ease((progress - .4) * 3.4);
      s += L([h[0], 166], lerp([h[0], 166], h, travel), colors[2], 1.7, "4 4")
         + L([190, h[1]], lerp([190, h[1]], h, travel), colors[2], 1.7, "4 4");
      if (radius) s += dot(h, colors[2], radius);
      if (!goal && (!z.trace.length || i === marks.length - 1)) {
        const xx = clamp(h[0], 110, 272);
        const yy = h[1] - 14;
        const txt = "(" + pt.map(fmt).join(", ") + ")";
        const w = txt.length * 8 + 14;
        s += appear(rec(xx - w / 2, yy - 16, w, 21, "#fff", 0.93) + C(txt, xx, yy, "middle", 15, colors[2]), (progress - .56) / .44);
      }
    });
    if (z.L.length > 1 && !z.P.length && !goal && t > 0.7)
      s += appear(C(Math.abs(v[0] * v[5] - v[3] * v[2]) < 1e-7 ? "Same line" : "Parallel lines", 190, 338, "middle", 14), (t - .7) * 9);
  } else if (k === "shape") {
    const f = goal ? 1 : ease((t - 0.1) * 1.52);
    const names = v;
    const base = z[0];
    const moved = sample(z, f);
    const disprove = m.id === "17C18";
    const left = base.map(([x, y]) => [100 + x * 0.76, 152 + y * 0.76]);
    const right = moved.map(([x, y], i) => [100 + 180 * f + x * (0.76 + 0.21 * f) + (disprove && i === 1 ? 14 * f : 0), 152 + y * (0.76 + 0.21 * f)]);
    s += C(disprove ? "Test a proposed pairing" : "Correspondence sketch", 190, 25, "middle", 16);
    // Trace each pair in order. The moving end stays on the matching vertex.
    const match = i => clamp((t - .31 - i * .54 / names[0].length) / (.51 / names[0].length));
    if (!goal) left.forEach((pt,i) => {
      const u = match(i);
      const end = lerp(pt, right[i], ease(u * 1.5));
      s += `<g opacity="${ease(u*5)}">` + L(pt, end, colors[i], 1.5, "4 6") +
        `<circle cx="${end[0]}" cy="${end[1]}" r="${3.6*(1-ease((u-.62)*4))}" fill="${colors[i]}"/></g>`;
    });
    for (const j of [0, 1]) {
      const alpha = goal || !j ? 1 : ease((t-.11)/.16);
      s += `<g opacity="${alpha}">`;
      const arr = j ? right : left;
      s += P(arr, colors[j], 0.1, 2.2);
      const cx = arr.reduce((x, p) => x + p[0], 0) / arr.length;
      const cy = arr.reduce((x, p) => x + p[1], 0) / arr.length;
      arr.forEach(([x, y], i) => {
        const col = goal && j && !st.done?.includes(i) ? inkBlue : colors[i];
        const focus = goal && j === 0 && st.pick === i;
        const x1 = x + ((x - cx) * 16) / (Math.hypot(x - cx, y - cy) || 1);
        const y1 = y + ((y - cy) * 16) / (Math.hypot(x - cx, y - cy) || 1);
        if (focus) s += dot([x, y], "#ffc342", 11);
        if (!goal && j) s += `<g opacity="${ease((f-.24)/.19)}">`;
        s += `<g ${j && goal ? 'data-v="' + i + '" style="cursor:pointer"' : ""}>${dot([x, y], col, 5)}${C(names[j][i], clamp(x1, 13, 367), y1 + 6, "middle", 19, col)}<circle cx="${x}" cy="${y}" r="21" fill="transparent"/></g>`;
        if (!goal && j) s += "</g>";
      });
      s += "</g>";
    }
    s += range(v[0].length, (i) => {
      const X = 190 + (i - (v[0].length - 1) / 2) * 84;
      const name = value => C(v[0][i] + " ↔ " + value, X, 299, "middle", 17, colors[i]);
      if (goal) return name(st.done?.includes(i) ? v[1][i] : "?");
      const u = (match(i) - .36) / .64;
      return appear(name("?"), 1 - u*2) + appear(name(v[1][i]), u*2 - 1);
    });
    s += C("Vertex order only · not to scale", 190, 330, "middle", 13);
  } else if (k === "unit") {
    const total = v.reduce((a, b) => a + b);
    const parts = goal ? st.parts : v;
    s += C("Equal units", 190, 29, "middle", 18);
    v.forEach((u, i) => {
      const y = 70 + i * 78;
      const w = z[i][1][0];
      const show = goal ? parts[i] / u : ease(t * (v.length + 0.85) - i * 0.8);
      s += C(String.fromCharCode(65 + i), 31, y + 22, "middle", 18, colors[i]) + rec(52, y, w, 33, colors[i], 0.04);
      if (show > 0) s += rec(52, y, Math.min(290, w * show), 33, colors[i], 0.39);
      for (let j = 1; j < u; j++) if (w / u >= 4) s += L([52 + (j * w) / u, y], [52 + (j * w) / u, y + 33], colors[i], 1);
      s += C(goal ? parts[i] : Math.round(u * show), 345, y + 22, "middle", 18, colors[i]);
    });
    const sum = goal ? parts.reduce((a, b) => a + b) : total;
    if (goal || t > 0.65) s += appear(C(sum + " / " + total + " parts", 190, 315, "middle", 20), goal ? 1 : (t - .65)*9);
  } else if (k === "inverse" || k === "direct") {
    const [a, b] = v;
    const [x] = goal ? [st.x] : sample(z, ease((t - 0.12) * 1.45));
    const y = k === "inverse" ? (a * b) / x : (x * b) / a;
    const ext = goal ? (a * 2 === z.at(-1)[0] ? a / 2 : a * 2) : a;
    const X = (252 * x) / Math.max(a, ext, z.at(-1)[0]);
    const Y = (189 * y) / Math.max(b, (a * b) / ext, z.at(-1)[1]);
    s += C(k === "inverse" ? "Fixed product" : "Fixed rate", 190, 30, "middle", 18);
    if (k === "inverse") {
      s += rec(62, 251 - Y, X, Y, colors[0], 0.2) + C(fmt(x), 62 + X / 2, 274) + C(fmt(y), 51, 257 - Y / 2, "end", 15, colors[1]);
      s += C(fmt(x) + " × " + fmt(y) + " = " + fmt(a * b), 190, 316, "middle", 18);
    } else {
      const full = Math.max(a, ext, z.at(-1)[0]);
      const n1 = (260 * a) / full;
      const n2 = (260 * x) / full;
      s += C("Input", 60, 77, "start", 15) + C("Output", 308, 77, "end", 15);
      for (const [i, n, u, w] of [[0, n1, a, b], [1, n2, x, y]]) {
        const r = 112 + i * 111;
        s +=
          rec(60, r, 260, 17, colors[i], 0.03) +
          rec(60, r, n, 17, colors[i], 0.5) +
          dot([60 + n, r + 8], colors[i], 6) +
          C(fmt(u), 60, r - 11, "start", 18, colors[i]) +
          C(fmt(w), 320, r - 11, "end", 18, colors[i]);
      }
      s += C("× " + fmt(x / a), 190, 175, "middle", 20) + C("Output ÷ input = " + fmt(b / a), 190, 304, "middle", 18);
    }
  } else if (k === "number") {
    s += C("Between consecutive tenths", 190, 30);
    for (let i = 0; i < 2; i++) {
      const u = v[i];
      const l = Math.floor(u * 10) / 10;
      const y = 113 + i * 146;
      const active = goal && st.round === i;
      const local = clamp(2*t - i);
      const f = goal ? (i < st.round ? 1 : 0) : ease((local-.12)/.76);
      s += C("Value " + (i + 1), 190, y - 55, "middle", 16, colors[i]) + L([40, y], [340, y], inkBlue, 2);
      for (let j = 0; j <= 10; j++) s += L([40 + 30 * j, y - 6], [40 + 30 * j, y + 6], inkBlue, 1.4);
      s += C(fmt(l), 40, y + 26) + C(fmt(l + 0.1), 340, y + 26);
      if (active || f > 0 || (!goal && local > 0)) {
        const x = active ? 40 + st.shift * 300 : sample(z[i], f)[0];
        const alpha = goal ? 1 : ease(local/.16);
        const label = C(fmt(l + (x - 40) / 3000), clamp(x, 42, 338), y - 20, "middle", 18, colors[i]);
        s += `<g opacity="${alpha}">` + L([40, y], [x, y], colors[i], 4) +
          dot([x, y], colors[i], 8 * alpha) + appear(label, goal ? 1 : local/.2) + "</g>";
      }
    }
  } else if (k === "root") {
    const [r, n, groups] = v;
    const tags = groups.flatMap((g, i) => g.map((u) => [u, i, g.length]));
    s += C("Groups of " + r + "   ·   " + n, 190, 27);
    if (goal) {
      const cards = st.cards;
      cards.forEach(({ a, i }, j) => {
        const X = 190 + ((j % 5) - (Math.min(5, cards.length - Math.floor(j / 5) * 5) - 1) / 2) * 62;
        const Y = 83 + Math.floor(j / 5) * 64;
        const selected = st.sel.includes(i);
        const taken = st.taken.includes(i);
        s += `<g data-factor="${i}" style="cursor:pointer;opacity:${taken ? 0.18 : 1}">${rec(X - 26, Y - 25, 52, 50, selected ? colors[2] : colors[0], selected ? 0.4 : 0.1, 10)}${C(a, X, Y + 6)}</g>`;
      });
      s += C("Extracted factor", 190, 246, "middle", 15) + C(st.product, 190, 286, "middle", 29, colors[0]);
    } else {
      const f = ease((t - 0.14) * 1.65);
      tags.forEach(([a, _j, l], i) => {
        const [x, y] = sample(z[i], f);
        const alpha = ease((t - .06*i/tags.length)/.08);
        s += `<g opacity="${alpha}" transform="translate(${x} ${y}) scale(${.78+.22*alpha})">` +
          tee(0, 0, a, l === 1 ? colors[1] : colors[0]) + "</g>";
      });
      if (t > 0.72) {
        const out = groups.reduce((a, g) => a * (g.length === r ? g[0] : 1), 1);
        const left = n / out ** r;
        s += appear(C("Outside  " + out + "     ·     Inside  " + left, 190, 311, "middle", 17, colors[0]), (t-.72)*10);
      } else s += appear(C("Match equal prime factors", 190, 315, "middle", 16), (.72-t)*12);
    }
  }
  return svg(s);
}

function caption(m) {
  switch (m.type) {
    case "number":
      return "Each short interval is one hundredth. Read the scale from left to right, including negative values.";
    case "unit":
      return "A bar counts equal parts. Compare the ends and the number of divisions.";
    case "shape":
      return m.id === "17C18"
        ? "Compare corresponding sides before accepting the match."
        : "Follow each coloured vertex through the rotation. The order fixes its partner.";
    case "square":
      return "The four triangles keep their areas. Compare the white space before and after the move.";
    case "graph":
      return "Trace the plotted line" + (m.v.length > 3 ? "s. A common point satisfies both equations." : ". Read the coordinates together.");
    case "inverse":
      return "Double the width and the height must halve. The area stays fixed.";
    case "direct":
      return "A change in the input scales the output by the same factor.";
    default:
      return "A complete group leaves the radical as one factor. Unpaired factors stay inside.";
  }
}

function fitFormulas(container) {
  container.querySelectorAll(".s2s-formula .katex").forEach((k) => {
    k.style.fontSize = "";
    const w = k.parentElement?.clientWidth || 0;
    if (w && k.scrollWidth > w) {
      k.style.fontSize = Math.floor((parseFloat(getComputedStyle(k).fontSize) * (w - 3)) / k.scrollWidth) + "px";
    }
  });
}

/* ── FILM MODAL (Solution Guide / Visual Proof) ── */
let filmDialog = null;
let filmTimer = 0;
let filmKeyHandler = null;
let proofObserver;
let filmSpeed = 1;

function closeFilm() {
  if (filmKeyHandler) window.removeEventListener("keydown", filmKeyHandler, true);
  filmKeyHandler = null;
  proofObserver?.disconnect();
  cancelAnimationFrame(filmTimer);
  if (filmDialog && filmDialog.open) filmDialog.close();
  if (filmDialog) filmDialog.replaceChildren();
}

// One playhead drives the whole expression, including pause and slow replay.
// KaTeX bases keep fractions, radicals and text runs intact.
function enterEquation(line, steps) {
  const formula = line.querySelector(".s2s-formula");
  const groups = [...formula.querySelectorAll(".katex-html > .base")];
  if (!groups.length) groups.push(formula);
  const start = steps.scrollTop;
  const end = Math.max(0, steps.scrollHeight - steps.clientHeight);
  const span = Math.min(.34, .115 * (groups.length - 1));
  let done = false;
  return (f) => {
    if (done) return;
    const alpha = ease(f/.19);
    line.style.opacity = String(alpha);
    line.style.transform = `translateY(${(1-alpha)*12}px)`;
    if (end !== start && f < .32) steps.scrollTop = lerp(start,end,ease(f/.25));
    groups.forEach((el,i) => {
      const delay = .055 + span*i/Math.max(1,groups.length-1);
      const a = ease((f-delay)/.21);
      el.style.opacity = String(a);
    });
    if (f >= .61) {
      done = true;
      line.style.removeProperty("opacity");
      line.style.removeProperty("transform");
      groups.forEach(el=>el.style.removeProperty("opacity"));
    }
  };
}

export function openS2Film(qId, label, source, prime = false, section = 0) {
  const scene = source.makeScene?.(section) || wordScene(source) || lesson16(source) || lesson17(source, section) || lesson20(source, prime, math);
  const m = scene || source;
  if (!scene?.duration && filmSpeed > 1) filmSpeed = 1;
  ensureCss();
  if (!filmDialog) {
    filmDialog = document.createElement("dialog");
    filmDialog.className = "s2s-dialog";
    filmDialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeFilm();
    });
    filmDialog.addEventListener("click", (e) => {
      if (e.target === filmDialog) closeFilm();
    });
    for (const type of ["pointerdown", "pointermove", "pointerup", "wheel", "touchstart", "touchmove"]) {
      filmDialog.addEventListener(type, (event) => event.stopPropagation(), { passive: true });
    }
    document.body.appendChild(filmDialog);
  }
  closeFilm();
  filmDialog.style.setProperty("--s2-accent", accentFor(m));

  const formulasOnly = !scene && /^16[A-D]\d+$/.test(m.id);
  filmDialog.classList.toggle("s2s-math-only", formulasOnly);
  const plot = /^19[AB]/.test(m.id) ? buildPlot(m, math) : null;
  filmDialog.classList.toggle("j20-film", Boolean(scene));
  const aim = plot ? plot.steps.length : m.eq.length;
  let now = 0;
  let playing = false;
  let frameIndex = -1;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rowMotion = null;
  let auto = localStorage.getItem("guide-step")==="off";
  let last = 0;
  let stop = 0;

  filmDialog.innerHTML = `<div class="s2s-panel">
    <header>
      <strong>${esc(m.parts ? "Q"+qId.replace(/^q/,"")+" "+m.parts[section] : label)}: solution guide</strong>
      ${btn("auto",auto?"Continuous":"Pause each slide","",'aria-pressed="'+!auto+'"')}
      ${btn("full","Full screen")}
      ${btn("restart","Replay ↻")}
      ${btn("close","Close ×")}
    </header>
    <div class="s2s-studio">
      ${formulasOnly ? "" : `<div class="s2s-stage">
        ${scene?.parts ? `<nav aria-label="Question parts" style="display:flex;gap:4px;flex:none;justify-content:center;flex-wrap:wrap;margin-bottom:4px">${scene.parts.map((part,i)=>`<button type="button" data-do="part:${i}" aria-pressed="${i===section}" style="padding:4px 8px;min-width:38px;min-height:33px;font-size:15px;${i===section?"background:#504bb1;color:white":""}">${esc(part)}</button>`).join("")}</nav>` : ""}
        <div class="s2s-visual"></div>
        <p class="s2s-caption">${scene ? esc(scene.describe(0)) : caption(m)}</p>
        ${m.id==="20A4" ? btn("prime", prime ? "Back to the shortcut" : "Why does prime factorisation work?") : ""}
      </div>`}
      <div class="s2s-proof">
        ${formulasOnly ? "" : `<div class="s2s-note"><b>${esc(m.title)}</b><p>${esc(m.note)}</p></div>`}
        <div class="s2s-steps"></div>
      </div>
    </div>
    <footer>
      ${btn("before", "Previous step", "prev")}
      ${btn("run", "Play", "play")}
      ${btn("after", "Next step", "next")}
      <input type="range" class="s2s-seek" min="0" max="${aim}" step=".001" value="0" aria-label="Lesson position">
      ${btn("speed", filmSpeed + "×")}
      <span class="s2s-clock"></span><time></time>
    </footer>
  </div>`;

  const $ = (sel) => filmDialog.querySelector(sel);
  if (plot) {
    const studio = $(".s2s-studio");
    studio.className = "j19-film";
    studio.replaceChildren();
  }
  const pause = () => {
    playing = false;
    cancelAnimationFrame(filmTimer);
    const runBtn = $('[data-do="run"]');
    if (runBtn) {
      runBtn.innerHTML = icon("play");
      runBtn.setAttribute("aria-label", "Play");
    }
  };

  const book=new URLSearchParams(location.search).get("book");
  const follow=reading($(".s2s-panel"),qId,book,n=>"books/"+book+"/pages/p"+String(n).padStart(2,"0")+".jpg",null,pause);
  const times=[0];
  for(let i=0;i<aim;i++)times.push(times[i]+(scene?.duration?scene.duration(i):plot?2800:3500+Math.min(2200,m.eq[i].length*31)));
  const clock=ms=>Math.floor(ms/60000)+":"+String(Math.floor(ms/1000)%60).padStart(2,"0");
  const plotHelp={rule:"Read the coefficients first. Isolate the vertical coordinate.",fill:"Use the x in this column. Substitute it before marking the height.",plot:"Trace across to x and then vertically to y.",extend:"The same equation holds between the crosses. Extend through them.",hit:"A common point must satisfy both equations.",point:"Use the printed coordinates to check whether the point is on the line."};
  const update = (jump = false) => {
    const cur = clamp(Math.ceil(now - 1e-6) - 1, 0, aim - 1);
    const f = clamp(now - cur);
    $(".s2s-seek").value = now;
    $(".s2s-clock").textContent = "Slide "+(cur+1)+" / "+aim;
    $("time").textContent=clock(lerp(times[cur],times[cur+1],f))+" / "+clock(times[aim]);
    if(frameIndex!==cur||jump)follow?.(cur,plot?plotHelp[plot.steps[cur].kind]||m.note:scene?.describe(cur)||m.note);
    if (plot) {
      frameIndex = cur;
      drawLesson($(".j19-film"), plot, cur, f, jump);
      return;
    }
    if (!formulasOnly) {
      const visual = $(".s2s-visual");
      if (scene) {
        visual.innerHTML = scene.paint(cur, f);
        if (cur !== frameIndex || jump) {
          const cue = $(".s2s-caption");
          cue.textContent = scene.describe(cur);
          if (!jump && !reduceMotion) cue.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:430,easing:"ease-out"});
        }
      } else visual.innerHTML = drawing(m, now / aim);
      visual.style.opacity = reduceMotion ? "1" : String(ease(now / .22));
    }
    if (frameIndex !== cur || jump) {
      rowMotion?.(1);
      if (scene?.highlight) for (const row of $(".s2s-steps").children) scene.highlight(row,1);
      rowMotion = null;
      const steps = $(".s2s-steps");
      const next = cur === frameIndex + 1;
      frameIndex = cur;
      for (const el of [...steps.children]) if (+el.dataset.row > cur) el.remove();
      for (let i = steps.children.length; i <= cur; i++) {
        steps.insertAdjacentHTML(
          "beforeend",
          `<button type="button" data-row="${i}" data-do="row:${i}" class="s2s-equation"><span>${i + 1}</span><div class="s2s-formula">${scene?.pairRow?.(i,math) || math(m.eq[i])}</div></button>`
        );
      }
      for (const x of steps.children) x.classList.toggle("s2s-current", +x.dataset.row === cur);
      fitFormulas(filmDialog);
      if (!reduceMotion && (next || jump)) {
        if (jump) steps.scrollTop = steps.scrollHeight;
        rowMotion = enterEquation(steps.lastElementChild, steps);
      } else {
        steps.scrollTop = steps.scrollHeight;
      }
    }
    if (rowMotion) {
      rowMotion(f);
      if (f >= .61) rowMotion = null;
    }
    const lastChild = $(".s2s-steps").lastElementChild;
    if (lastChild && scene?.highlight) scene.highlight(lastChild, reduceMotion ? 1 : f);
    if (lastChild) lastChild.style.setProperty("--pct", ease(f * 1.3) * 100 + "%");
  };

  function tick(time) {
    if (!playing || !filmDialog.open) return;
    if (last) now = Math.min(stop, now + (clamp(time - last, 0, 90) * filmSpeed) / (scene?.duration ? scene.duration(frameIndex) : plot ? 2800 : 3500 + Math.min(2200, m.eq[frameIndex].length * 31)));
    last = time;
    update();
    if (now >= stop) {
      pause();
      return;
    }
    filmTimer = requestAnimationFrame(tick);
  }

  function run(force = false) {
    if (playing) {
      pause();
      return;
    }
    if (now >= aim - 0.0002) {
      now = 0;
      frameIndex = -1;
    }
    stop = auto && !force ? aim : Math.min(aim, Math.floor(now + 0.0001) + 1);
    playing = true;
    last = 0;
    const runBtn = $('[data-do="run"]');
    runBtn.innerHTML = icon("pause");
    runBtn.setAttribute("aria-label", "Pause");
    filmTimer = requestAnimationFrame(tick);
  }

  function repeat(n) {
    pause();
    frameIndex = n - 1;
    now = n + 0.0005;
    update();
    run(true);
  }

  $(".s2s-seek").oninput = (e) => {
    pause();
    now = Number(e.target.value);
    update(true);
  };

  filmDialog.onclick = (e) => {
    if (e.target === filmDialog) {
      closeFilm();
      return;
    }
    const el = e.target.closest("[data-do]");
    if (!el) return;
    const [a, b] = el.dataset.do.split(":");
    if (a === "part") return openS2Film(qId,label,source,prime,+b);
    if (a === "prime") return openS2Film(qId,label,source,!prime);
    if (a === "close") return closeFilm();
    if (a === "full") {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else filmDialog.requestFullscreen?.().catch(() => {});
      return;
    }
    if (a === "restart") {pause();now=0;frameIndex=-1;update(true);return run();}
    if (a === "run") return run();
    if (a === "before") {
      pause();
      now = Math.max(0, Math.ceil(now - 0.0001) - 1);
      return update(true);
    }
    if (a === "after") {
      if (playing) pause();
      else if (now < aim) run(true);
      return;
    }
    if (a === "row" || a === "repeat") return repeat(a === "row" ? +b : frameIndex);
    if (a === "speed") {
      filmSpeed = scene?.duration ? ({1:1.5,1.5:2,2:0.75,0.75:0.5}[filmSpeed] || 1) : filmSpeed === 1 ? 0.75 : filmSpeed === 0.75 ? 0.5 : 1;
      el.textContent = filmSpeed + "×";
      return;
    }
    if (a === "auto") {
      auto = !auto;
      el.textContent = auto ? "Continuous" : "Pause each slide";
      localStorage.setItem("guide-step",auto?"off":"on");
      el.setAttribute("aria-pressed",String(!auto));
      el.classList.toggle("s2s-live", !auto);
      if (playing) stop = auto ? aim : Math.ceil(now + 0.0001);
      return;
    }
    if (a === "try-lab") {
      closeFilm();
      const gBtn = document.querySelector(`button[data-act="graphic"][data-q="${qId}"]`);
      if (gBtn) gBtn.click();
    }
  };

  const onKey = (e) => {
    if (!filmDialog.open) {
      window.removeEventListener("keydown", onKey, true);
      return;
    }
    if(e.target.matches("input,select")||e.key===" "&&e.target.closest("button"))return;
    if(e.key.toLowerCase()==="f"){e.preventDefault();$('[data-do="full"]').click();return;}
    if (e.key === " ") {
      e.preventDefault();
      run();
    } else if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      if (playing) pause();
      else if (now < aim) run(true);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      pause();
      now = Math.max(0, Math.ceil(now - 0.0001) - 1);
      update(true);
    }
  };
  filmKeyHandler = onKey;
  window.addEventListener("keydown", onKey, true);

  filmDialog.showModal();
  if (!reduceMotion) $(".s2s-panel").animate(
    [{opacity:.4,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],
    {duration:260,easing:"ease-out"}
  );
  if (!plot) {
    proofObserver = new ResizeObserver(() => fitFormulas(filmDialog));
    proofObserver.observe($(".s2s-steps"));
    document.fonts.ready.then(() => {
      if (filmDialog.open && filmDialog.classList.contains("s2s-math-only")) fitFormulas(filmDialog);
    });
  }
  update(reduceMotion || Boolean(plot));
  if (!reduceMotion) run();else {now=1;update(true);}
}

/* ── INTERACTIVE LAB (mounted inside reader.html #graphic-body) ── */
export function mountS2Lab(root, qId, label, m) {
  ensureCss();
  if (lab20(root,m,math,()=>{
    document.getElementById("graphic-close")?.click();
    openS2Film(qId,label,m);
  })) return;
  if (/^19[A-D]/.test(m.id)) return mountPlotGame(root, m, math, () => {
    document.getElementById("graphic-close")?.click();
    openS2Film(qId, label, m);
  });
  root.replaceChildren();
  const wrap = document.createElement("div");
  wrap.className = "s2s-root";
  wrap.style.setProperty("--s2-accent", accentFor(m));
  root.appendChild(wrap);

  const v = m.v;
  const k = m.type;
  const z = m.motion;
  const g = {
    parts: v.map(() => 0),
    done: [],
    pick: 0,
    shift: 0,
    sel: [],
    taken: [],
    product: 1,
    point: [0, 0],
    x: v[0],
    order: shuffle(Array.from({ length: v[0].length || 0 }, (_, i) => i)),
    round: 0,
    won: false,
  };
  g.pick = g.order[0];

  const $ = (sel) => wrap.querySelector(sel);
  const $$ = (sel) => [...wrap.querySelectorAll(sel)];
  const opt = (ar) => `<div class="s2s-options">${ar.map((s, i) => btn("choose:" + i, String(s))).join("")}</div>`;

  let title = "";
  let task = "";
  let ui = "";
  let act = () => {};
  let after = () => {};

  function say(s, ok = false) {
    const el = $(".s2s-feedback");
    if (!el) return;
    el.textContent = s;
    el.classList.toggle("s2s-success", ok);
  }
  function win(s) {
    g.won = true;
    say("✓  " + s, true);
    $(".s2s-gameui").innerHTML = `<div class="s2s-victory">Model complete</div>${btn("again", "Play again")} ${btn("open-film", "See visual proof", "film")}`;
    $(".s2s-visual").innerHTML = drawing(m, 1, g);
  }
  function redraw() {
    $(".s2s-visual").innerHTML = drawing(m, 1, g);
    after();
  }

  if (k === "unit") {
    title = "Rebuild the share";
    const total = v.reduce((a, b) => a + b);
    task = ("Distribute " + total + " equal pieces. Fill the three outlines in proportion.").replace("three", v.length === 2 ? "two" : "three");
    const add = [1, ...(total > 15 ? [5] : [])];
    ui =
      range(
        v.length,
        (i) =>
          `<div class="s2s-bank"><b>${String.fromCharCode(65 + i)}</b>${btn("pile:" + i + ":-1", "−1")}${add.map((a) => btn("pile:" + i + ":" + a, "+" + a)).join("")}<strong id="s2pile${i}">0</strong></div>`
      ) +
      `<div class="s2s-remaining"></div>` +
      btn("test", "Check distribution");
    after = () => {
      g.parts.forEach((p, i) => {
        const el = $("#s2pile" + i);
        if (el) el.textContent = p;
      });
      const rem = $(".s2s-remaining");
      if (rem) rem.textContent = total - g.parts.reduce((x, y) => x + y) + " unplaced";
    };
    act = (a, b, c) => {
      if (a === "pile") {
        const n = +c;
        if (g.parts[b] + n < 0 || g.parts.reduce((x, y) => x + y) + n > total) return say("Move a piece back to the pool first.");
        g.parts[b] += n;
        redraw();
        say("");
      }
      if (a === "test") {
        if (g.parts.every((x, i) => x === v[i])) win("The full ratio is " + v.join(" : ") + ".");
        else {
          const i = g.parts.findIndex((x, j) => x !== v[j]);
          say("Bar " + String.fromCharCode(65 + i) + (g.parts[i] > v[i] ? " goes past its target." : " still has empty cells."));
        }
      }
    };
  } else if (k === "direct" || k === "inverse") {
    title = k === "direct" ? "Calibrate the scale" : "Hold the area";
    const start = v[0];
    const target = z.at(-1)[0];
    const lo = Math.min(start, target);
    const hi = Math.max(start, target);
    const targets = [target, start * 2 === target ? start / 2 : start * 2];
    g.x = start;
    const ask = () => {
      const y = targets[g.round];
      return "Move the input to " + fmt(y) + ". Predict the new output before uncovering it. Enter a decimal or a fraction.";
    };
    task = ask();
    ui = `<label>Input &nbsp; <output class="s2s-xx">${start}</output><input class="s2s-slider" type="range" min="${Math.min(lo, ...targets)}" max="${Math.max(hi, ...targets)}" step="any" value="${start}"></label>${btn("magnet", "Snap to target")}<div class="s2s-bank"><input class="s2s-guess" placeholder="Output" aria-label="Predicted output" inputmode="decimal">${btn("test", "Test")}</div>`;
    after = () => {
      if (g.won) return;
      const t = $$(".s2s-visual text");
      for (const i of k === "direct" ? [6, 8] : [2, 3]) {
        if (t[i]) t[i].textContent = i === (k === "direct" ? 6 : 2) ? "?" : "";
      }
      const xx = $(".s2s-xx");
      if (xx) xx.textContent = fmt(g.x);
    };
    act = (a) => {
      const x = targets[g.round];
      const y = k === "direct" ? (v[1] * x) / start : (v[1] * start) / x;
      if (a === "magnet") {
        g.x = x;
        $(".s2s-slider").value = x;
        redraw();
      }
      if (a === "test") {
        if (Math.abs(g.x - x) > 0.01) return say("Set the requested input first.");
        const s = $(".s2s-guess").value.trim().split("/");
        const n = s.length === 2 ? +s[0] / +s[1] : +s[0];
        if (!s[0] || !Number.isFinite(n) || Math.abs(y - n) > Math.max(0.0002, Math.abs(y) * 0.001))
          return say(k === "direct" ? "Use the original output ÷ input as the rate." : "The product must stay at " + fmt(v[0] * v[1]) + ".");
        if (++g.round === 2) return win("Both trials match. The last output is " + fmt(y) + ".");
        say("Correct. The first output is " + fmt(y) + ". Try another input.", true);
        $(".s2s-task").textContent = ask();
        $(".s2s-guess").value = "";
      }
    };
  } else if (k === "shape") {
    title = "Find the matching vertices";
    const ask = () => `Which vertex in ${v[1]} corresponds to ${v[0][g.pick]} in ${v[0]}? Match every vertex, then transfer a side.`;
    task = ask();
    const letters = shuffle([...v[1]]);
    ui = opt(letters);
    const choices = shuffle([...v[1]].map((c, i) => c + v[1][(i + 1) % v[1].length]));
    act = (a, b) => {
      if (g.round === 1) {
        if (a === "choose" && choices[b] === v[1].slice(0, 2)) win(v[0].slice(0, 2) + " matches " + choices[b] + ". Both endpoints match.");
        else say("Map the endpoints separately before joining them.");
        return;
      }
      if (!["choose", "vertex"].includes(a)) return;
      const i = a === "vertex" ? +b : v[1].indexOf(letters[b]);
      if (i !== g.pick) return say("Read the same position in both names. Rotation does not change the order.");
      g.done.push(i);
      g.pick = g.order[g.done.length];
      redraw();
      if (g.done.length === v[0].length) {
        g.round = 1;
        $(".s2s-gameui").innerHTML = opt(choices);
        $(".s2s-task").textContent = "Which side corresponds to " + v[0].slice(0, 2) + "?";
      } else $(".s2s-task").textContent = ask();
      say("Matched " + v[0][i] + " with " + v[1][i] + ".", true);
    };
  } else if (k === "square") {
    title = "Rearrange the four tiles";
    task = "Slide the four congruent triangles until the central square becomes two corner squares. Which area stays fixed?";
    const [a, b, c] = v;
    const area = a * a + b * b;
    ui = `<input type="range" class="s2s-slider" min="0" max="100" value="0" aria-label="Move triangle tiles">` + opt(["The uncovered area", "The largest triangle grows", "The outside edge shrinks"]);
    const amounts = shuffle([...new Set([area, (a + b) ** 2, Math.abs(a * a - b * b), a * b].map((x) => String(+x.toFixed(3))))]);
    act = (a0, b0) => {
      if (a0 !== "choose") return;
      if (g.round === 0) {
        if (g.shift < 0.99) return say("Move the tiles all the way to the right to see both squares.");
        if (+b0 !== 0) return say("The frame is fixed. No triangle is stretched or removed.");
        g.round = 1;
        $(".s2s-task").textContent = `Use a = ${fmt(a)}, b = ${fmt(b)}. Which number is closest to the combined area of the two squares?`;
        $(".s2s-gameui").innerHTML = opt(amounts);
        say("The same space has been divided into two squares.", true);
      } else if (g.round === 1) {
        if (Math.abs(+amounts[b0] - area) > 0.0006) return say("Square each length before adding. The outer frame includes the four tiles.");
        if (c) {
          g.round = 2;
          $(".s2s-task").textContent = "Test the proposed longest side " + fmt(c) + ". Does its square match " + fmt(area) + "?";
          $(".s2s-gameui").innerHTML = opt(["Yes", "No"]);
          say("Compare the two areas.", true);
        } else win("The two areas total " + fmt(area) + ". The diagonal is about " + fmt(Math.sqrt(area)) + ".");
      } else {
        const yes = Math.abs(area - c * c) < 0.001;
        if ((+b0 === 0) === yes) win(yes ? "The converse confirms a right angle." : "The squares differ. This triangle is not right-angled.");
        else say("The proposed square has area " + fmt(c * c) + ". Compare it with " + fmt(area) + ".");
      }
    };
  } else if (k === "number") {
    title = "Pin the decimal";
    const expressions = { "20E1": ["9.825", "0.\\dot4"], "20E8": ["-@18/7@", "1.\\dot8"], "20A10": ["-\\sqrt[4]{0.8}", "\\sqrt[5]{-@3/7@}"] }[m.id];
    const ask = () => `Move marker ${g.round + 1} to ${math(expressions[g.round])}. Aim for the nearest thousandth.`;
    task = ask();
    ui = '<input class="s2s-slider" type="range" min="0" max="100" value="0" aria-label="Move marker">' + btn("test", "Check position");
    act = (a) => {
      if (a !== "test") return;
      const y = v[g.round];
      const fraction = y * 10 - Math.floor(y * 10);
      const diff = g.shift - fraction;
      if (Math.abs(diff) > 0.00501) return say("Move a little to the " + (diff > 0 ? "left." : "right."));
      if (++g.round === 2) return win("Both markers are within half a thousandth of their values.");
      g.shift = 0;
      $(".s2s-slider").value = 0;
      $(".s2s-task").innerHTML = ask();
      redraw();
      say("First position locked. Now locate the second number.", true);
    };
  } else if (k === "root") {
    title = "Factor workshop";
    const [r, n, groups] = v;
    task = `Select ${r} identical factors to take one outside the radical. Repeat until no complete group remains.`;
    g.cards = shuffle(groups.flat().map((a, i) => ({ a, i })));
    ui = btn("extract", "Extract group") + " " + btn("finish", "No more groups");
    act = (a, i) => {
      if (a === "tile" && !g.round && !g.taken.includes(+i)) {
        if (g.sel.includes(+i)) g.sel = g.sel.filter((x) => x !== +i);
        else if (g.sel.length < r) g.sel.push(+i);
        redraw();
      }
      if (a === "extract") {
        if (g.sel.length !== r) return say("Choose exactly " + r + " factors on the board.");
        const ns = g.cards.filter((o) => g.sel.includes(o.i)).map((o) => o.a);
        if (new Set(ns).size !== 1) {
          g.sel = [];
          redraw();
          return say("The factors in one group must be equal.");
        }
        g.product *= ns[0];
        g.taken.push(...g.sel);
        g.sel = [];
        redraw();
        say("One " + ns[0] + " comes outside. Find any remaining groups.", true);
      }
      if (a === "finish") {
        const remaining = g.cards.filter((o) => !g.taken.includes(o.i));
        const left = remaining.reduce((a0, o) => a0 * o.a, 1);
        if (remaining.some((o) => remaining.filter((x) => x.a === o.a).length >= r)) return say("There is still a complete group to extract.");
        g.left = left;
        g.round = 1;
        g.sel = [];
        redraw();
        const radical = (a0, b0) => math((a0 === 1 && b0 !== 1 ? "" : a0.toString()) + (b0 === 1 ? "" : "\\sqrt" + (r === 2 ? "" : "[" + r + "]") + "{" + b0 + "}"));
        g.choices = shuffle([[g.product, left], [g.product + 1, left], [g.product, left + 1]]);
        $(".s2s-task").innerHTML = "Which expression equals " + radical(1, n) + " after extraction?";
        $(".s2s-gameui").innerHTML = opt(g.choices.map(() => ""));
        $(".s2s-gameui").querySelectorAll("[data-do]").forEach((button, j) => {
          button.innerHTML = radical(...g.choices[j]);
          button.removeAttribute("aria-label");
          button.removeAttribute("title");
        });
        say("Each complete group contributes one outside factor.", true);
      }
      if (a === "choose" && g.round === 1) {
        if (g.choices[i][0] !== g.product || g.choices[i][1] !== g.left)
          return say("Raise the outside number to the index and multiply by the inside number.");
        win("The extracted factor is " + g.product + ". The factor left inside is " + g.left + ".");
        $(".s2s-feedback").innerHTML = "✓ &nbsp; " + math(n + "=" + g.product + "^{" + r + "}\\times " + g.left);
      }
    };
  } else {
    title = "Coordinate hunt";
    const { B, L: lines, P: cross } = z;
    const parallel = lines.length > 1 && !cross.length;
    const equal = parallel && Math.abs(v[0] * v[5] - v[3] * v[2]) < 1e-6;
    const single = lines.length === 1;
    const pair = () => (cross.length > 1 ? ["teal and blue", "teal and orange", "blue and orange"][g.round] : "two");
    const ask = () =>
      single
        ? `Place the marker on the line at x = ${fmt(z.trace[g.round][0])}.`
        : `Move the marker to the crossing of the ${pair()} lines. Refine the coordinates if needed.`;
    task = parallel ? "Compare the two traces. How many points do they share?" : ask();
    ui = parallel
      ? opt(["None", "Exactly one", "Infinitely many"])
      : `<div class="s2s-bank"><label>x <input class="s2s-gx" type="number" step="any" value="0"></label><label>y <input class="s2s-gy" type="number" step="any" value="0"></label>${btn("test", "Lock")}</div><div class="s2s-res"></div>`;
    after = () => {
      if (g.won || parallel) return;
      const [x, y] = g.point;
      const res = $(".s2s-res");
      if (res)
        res.innerHTML = range(lines.length, (i) => `<div style="color:${colors[i]}">Line ${i + 1} &nbsp; · &nbsp; LHS − RHS = ${fmt(v[3 * i] * x + v[3 * i + 1] * y - v[3 * i + 2])}</div>`);
    };
    act = (a, b) => {
      if (parallel && a === "choose")
        return +b === (equal ? 2 : 0) ? win(equal ? "The equations trace the same line." : "The lines are parallel and distinct.") : say("Compare both the slope and the intercept.");
      if (a !== "test") return;
      const point = single ? z.trace[g.round] : cross[g.round];
      if (Math.hypot(g.point[0] - point[0], g.point[1] - point[1]) > Math.max(0.075, B / 70))
        return say("Move towards the target. At a solution the relevant differences are zero.");
      g.point = point;
      redraw();
      if (++g.round === (single ? z.trace : cross).length) return win("Locked at (" + point.map(fmt).join(", ") + ").");
      $(".s2s-task").textContent = ask();
      say(single ? "Point recorded. Find the next point on this line." : "Crossing recorded. Now change the line pair.", true);
    };
  }

  wrap.innerHTML = `<div class="s2s-studio">
    <div class="s2s-stage">
      <div class="s2s-visual"></div>
      <p class="s2s-caption">${caption(m)}</p>
    </div>
    <div class="s2s-proof s2s-puzzle">
      <b class="s2s-eyebrow">PRACTICE &nbsp; / &nbsp; ${esc(m.title)}</b>
      <h2>${esc(title)}</h2>
      <p class="s2s-task">${task}</p>
      <div class="s2s-gameui">${ui}</div>
      <p class="s2s-feedback" aria-live="polite"></p>
    </div>
  </div>
  <div class="s2s-lab-foot">${btn("again", "Restart", "reset")} ${btn("open-film", "Visual proof", "film")}</div>`;

  if (k === "direct" || k === "inverse") {
    $(".s2s-task").textContent = "Reference pair (" + v[0] + ", " + v[1] + "). " + task;
    $(".s2s-caption").textContent = "Reference pair (" + v[0] + ", " + v[1] + "). Keep the " + (k === "direct" ? "rate" : "product") + " unchanged.";
  }
  if (k === "root") $(".s2s-task").textContent = "Factor practice for " + v[1] + ". " + task;
  if (k === "graph") {
    $(".s2s-caption").innerHTML = range(v.length / 3, (i) => {
      const [a, b, c] = v.slice(3 * i, 3 * i + 3);
      const names = /19C(14|15|26)$/.test(m.id) ? "ab" : "xy";
      return `<span style="color:${colors[i]}">${math((a === 1 ? "" : a === -1 ? "-" : a) + names[0] + (b >= 0 ? "+" : "") + (b === 1 ? "" : b === -1 ? "-" : b) + names[1] + "=" + c)}</span> `;
    });
  }

  wrap.onclick = (e) => {
    const el = e.target.closest("[data-do]");
    if (el) {
      const [a, b, c] = el.dataset.do.split(":");
      if (a === "again") return mountS2Lab(root, qId, label, m);
      if (a === "open-film") {
        document.getElementById("graphic-close")?.click();
        return openS2Film(qId, label, m);
      }
      if (!g.won) act(a, b, c);
      return;
    }
    if (g.won) return;
    const va = e.target.closest("[data-v]");
    const fb = e.target.closest("[data-factor]");
    if (va) act("vertex", va.dataset.v);
    if (fb) act("tile", fb.dataset.factor);
  };

  const vis = $(".s2s-visual");
  if (k === "graph" && $(".s2s-gx")) {
    const xy = () => {
      if (g.won) return;
      g.point = [+$(".s2s-gx").value, +$(".s2s-gy").value].map((x) => clamp(x, -z.B, z.B));
      redraw();
    };
    $(".s2s-gx").oninput = $(".s2s-gy").oninput = xy;
    function move(e) {
      if (g.won) return;
      const box = $(".s2s-visual svg").getBoundingClientRect();
      const w = Math.min(box.width / 380, box.height / 340);
      const x = (e.clientX - box.left - box.width / 2) / w;
      const y = (box.top + box.height / 2 - e.clientY) / w - 4;
      g.point = [x, y].map((u) => Math.round(clamp(u / 139, -1, 1) * z.B * 10) / 10);
      $(".s2s-gx").value = g.point[0];
      $(".s2s-gy").value = g.point[1];
      redraw();
    }
    vis.onpointerdown = (e) => {
      vis.setPointerCapture(e.pointerId);
      move(e);
    };
    vis.onpointermove = (e) => {
      if (vis.hasPointerCapture(e.pointerId)) move(e);
    };
  }
  const sl = $(".s2s-slider");
  if (sl) {
    sl.oninput = (e) => {
      if (k === "square" || k === "number") g.shift = +e.target.value / 100;
      else g.x = +e.target.value;
      redraw();
    };
  }
  redraw();
}
