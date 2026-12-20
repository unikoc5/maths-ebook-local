/**
 * Worked solutions for S2 JM12 (B) Identities and Factorization.
 * Verified against QUE + ANS PDFs (all 38 questions).
 * Source ANS typo fixed: Q6 pasted Q5's LHS -> corrected to 2(4x-3)+2 = 8x-6+2 = 8x-4.
 * Diamonds (15): q4, q10, q12, q13, q18, q20, q23, q25, q27, q30, q32, q34, q35, q37, q38.
 * Manim guides (4): q30, q32, q34, q38.
 */

import { m, t } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;

export const SOLUTIONS = [
  /* ── PAGE 1: Prove Identities ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 3(x + 2) = 3x + 6`),
        m(`\\text{R.H.S.} = 3x + 6`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`3(x + 2) \\equiv 3x + 6`)}`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 3x(x - 5) = 3x^2 - 15x`),
        m(`\\text{R.H.S.} = 3x^2 - 15x`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`3x(x - 5) \\equiv 3x^2 - 15x`)}`),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 2x - 8`),
        m(`\\text{R.H.S.} = 2(x - 4) = 2x - 8`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`2x - 8 \\equiv 2(x - 4)`)}`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = -5(7 - x) + 3 = -35 + 5x + 3 = 5x - 32`),
        m(`\\text{R.H.S.} = 5x - 32`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`-5(7 - x) + 3 \\equiv 5x - 32`)}`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 2(3x - 2) - 3(x - 1) = 6x - 4 - 3x + 3 = 3x - 1`),
        m(`\\text{R.H.S.} = 3x - 1`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`2(3x - 2) - 3(x - 1) \\equiv 3x - 1`)}`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 2(4x - 3) + 2 = 8x - 6 + 2 = 8x - 4`),
        m(`\\text{R.H.S.} = 8x - 4`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`2(4x - 3) + 2 \\equiv 8x - 4`)}`),
      ],
    }],
  },

  /* ── PAGE 2: Determine Identities ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 2(x^2 - 4x + 2x - 8) = 2x^2 - 4x - 16`),
        m(`\\text{R.H.S.} = 2x^2 - 2x - 16`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ It is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = x^2 + 7x - 6`),
        m(`\\text{R.H.S.} = (x - 3)(x + 2) = x^2 - x - 6`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ It is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = (x^2 - 4y^2) - x^2 = -4y^2`),
        m(`\\text{R.H.S.} = -4y^2`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        t(`$\\therefore$ It **is** an identity.`),
      ],
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 6x^2 + 8xy - 9xy - 12y^2 = 6x^2 - xy - 12y^2`),
        m(`\\text{R.H.S.} = 6x^2 + xy - 12y^2`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ It is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 6x + 2 + 5 = 6x + 7`),
        m(`\\text{R.H.S.} = 3x + 6 - 4 + x = 4x + 2`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ It is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 6x + 12 + 24 - 4x = 2x + 36`),
        m(`\\text{R.H.S.} = 2(x + 18) = 2x + 36`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        t(`$\\therefore$ It **is** an identity.`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = x^2 - (x^2 + 2x - 3) = -2x + 3`),
        m(`\\text{R.H.S.} = 3 + 9x - 4x - 4 = 5x - 1`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ It is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = xy - xz + yz - y^2`),
        m(`\\text{R.H.S.} = xy - xz - y^2 + yz = xy - xz + yz - y^2`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        t(`$\\therefore$ It **is** an identity.`),
      ],
    }],
  },

  /* ── PAGE 3: Find A and B ── */
  { id: "q15", boxes: [{ bare: true, steps: [m(`${uu(`A = 6,\\; B = 12`)}`)] }] },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`x - 12 \\equiv Ax + B`),
        m(`${uu(`A = 1,\\; B = -12`)}`),
      ],
    }],
  },
  { id: "q17", boxes: [{ bare: true, steps: [m(`${uu(`A = 12,\\; B = -8`)}`)] }] },
  { id: "q18", boxes: [{ bare: true, steps: [m(`${uu(`A = -8,\\; B = -3`)}`)] }] },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 2x + 10 \\equiv Ax + B`),
        m(`${uu(`A = 2,\\; B = 10`)}`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 3x + 4 - 6x + 3 = -3x + 7`),
        m(`\\therefore\\; -3x + 7 \\equiv Ax + B`),
        m(`${uu(`A = -3,\\; B = 7`)}`),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 8x^2 - 4x + x = 8x^2 - 3x`),
        m(`\\therefore\\; 8x^2 - 3x \\equiv Ax^2 + Bx`),
        m(`${uu(`A = 8,\\; B = -3`)}`),
      ],
    }],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        m(`= 6x^2 - 24x + 2x - 8`),
        m(`= 6x^2 - 22x - 8 \\equiv 6x^2 + Bx + A`),
        m(`${uu(`A = -8,\\; B = -22`)}`),
      ],
    }],
  },

  /* ── PAGE 4: Find the Unknowns ── */
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 6x^2 - 9x + 10x - 15 = 6x^2 + x - 15`),
        m(`\\therefore\\; 6x^2 + x - 15 \\equiv Ax^2 + Bx + C`),
        m(`${uu(`A = 6,\\; B = 1,\\; C = -15`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 4x^2 - 9 = 4x^2 + 0x - 9`),
        m(`\\therefore\\; 4x^2 + 0x - 9 \\equiv Ax^2 + Bx + C`),
        m(`${uu(`A = 4,\\; B = 0,\\; C = -9`)}`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 8x - 6 + 2 = 0x^2 + 8x - 4`),
        m(`\\therefore\\; 0x^2 + 8x - 4 \\equiv Ax^2 + Bx + C`),
        m(`${uu(`A = 0,\\; B = 8,\\; C = -4`)}`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 4x^2 - 4Ax - x + A = 4x^2 - (4A + 1)x + A`),
        m(`\\text{Comparing: } A = -3,\\; B = -(4A + 1) = -[4(-3) + 1] = 11`),
        m(`${uu(`A = -3,\\; B = 11`)}`),
      ],
    }],
  },
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = x^2 - 2x + Ax - A + 1 = x^2 + (A - 2)x + (1 - A)`),
        m(`\\text{Comparing: } A - 2 = 0 \\implies A = 2`),
        m(`B = 1 - A = 1 - 2 = -1`),
        m(`${uu(`A = 2,\\; B = -1`)}`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = x^2 + Dx - 5x - 5D = x^2 + (D - 5)x - 5D`),
        m(`\\text{Comparing: } -5D = -30 \\implies D = 6`),
        m(`E = D - 5 = 6 - 5 = 1`),
        m(`${uu(`D = 6,\\; E = 1`)}`),
      ],
    }],
  },
  {
    id: "q29",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = Ax^2 + (3A - 2)x - 6`),
        m(`\\text{Comparing: } A = 2,\\; B = 3(2) - 2 = 4`),
        m(`${uu(`A = 2,\\; B = 4`)}`),
      ],
    }],
  },
  {
    id: "q30",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 3x^2 - 3 + Ax + 15 = 3x^2 + Ax + 12`),
        m(`\\text{R.H.S.} = -Cx^2 + (BC + 2)x - 2B`),
        m(`\\text{Comparing: } -C = 3 \\implies C = -3,\\quad -2B = 12 \\implies B = -6`),
        m(`A = BC + 2 = (-6)(-3) + 2 = 20`),
        m(`${uu(`A = 20,\\; B = -6,\\; C = -3`)}`),
      ],
    }],
  },

  /* ── PAGE 5: Level 2 Fractional Identities ── */
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = \\dfrac{x - 8}{8} + \\dfrac{8(x + 1)}{8} = \\dfrac{x - 8 + 8x + 8}{8} = \\dfrac{9x}{8}`),
        m(`\\text{R.H.S.} = \\dfrac{5x}{8}`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ $\\dfrac{x - 8}{8} + x + 1 = \\dfrac{5x}{8}$ is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q32",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = \\dfrac{3(m + 2)}{18} - \\dfrac{2(4m + 1)}{18} = \\dfrac{3m + 6 - 8m - 2}{18} = \\dfrac{-5m + 4}{18}`),
        m(`\\text{R.H.S.} = \\dfrac{5m - 4}{18}`),
        m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
        t(`$\\therefore$ $\\dfrac{m + 2}{6} - \\dfrac{4m + 1}{9} = \\dfrac{5m - 4}{18}$ is **not** an identity.`),
      ],
    }],
  },
  {
    id: "q33",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = \\dfrac{12r - (5r - 10)}{6} = \\dfrac{7r + 10}{6}`),
        m(`\\text{R.H.S.} = \\dfrac{2(8r - 1) + 3(4 - 3r)}{6} = \\dfrac{16r - 2 + 12 - 9r}{6} = \\dfrac{7r + 10}{6}`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
        m(`\\therefore\\; ${uu(`2r - \\dfrac{5r - 10}{6} \\equiv \\dfrac{8r - 1}{3} + \\dfrac{4 - 3r}{2}`)}`),
      ],
    }],
  },

  /* ── PAGE 6: Level 2 Applications ── */
  {
    id: "q34",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{L.H.S.} = (2u + 3)^2 - u(4u + 3)`),
        m(`= (4u^2 + 12u + 9) - (4u^2 + 3u) = 9u + 9`),
        m(`\\text{R.H.S.} = 9u + 9`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.},\\quad \\therefore\\; (2u + 3)^2 - u(4u + 3) \\equiv 9u + 9`),
        m(`${P("(b)")}303^2 - 150 \\times 603 = (2 \\times 150 + 3)^2 - 150(4 \\times 150 + 3)`),
        m(`= 9(150) + 9 = 1350 + 9 = ${uu(`1359`)}`),
      ],
    }],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = 3(x^2 + 2kx + k^2) - 1 = 3x^2 + 6kx + 3k^2 - 1`),
        m(`\\text{R.H.S.} = mx^2 + 3x + n`),
        m(`\\text{Comparing like terms:}`),
        m(`x^2:\\; m = 3`),
        m(`x:\\; 6k = 3 \\implies k = \\dfrac{1}{2}`),
        m(`\\text{const: } n = 3k^2 - 1 = 3\\left(\\dfrac{1}{2}\\right)^2 - 1 = \\dfrac{3}{4} - 1 = -\\dfrac{1}{4}`),
        m(`${uu(`k = \\dfrac{1}{2},\\; m = 3,\\; n = -\\dfrac{1}{4}`)}`),
      ],
    }],
  },

  /* ── PAGE 7: Integer Inequality Identity ── */
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{L.H.S.} = x^2 - 3cx + 3a`),
        m(`\\text{R.H.S.} = x^2 - 4bx + 3b`),
        m(`\\text{Comparing: } 3a = 3b \\implies a = b`),
        m(`-3c = -4b \\implies c = \\dfrac{4b}{3}`),
        t(`Since $b$ and $c$ are positive integers, $b$ must be a multiple of $3$.`),
        t(`Smallest positive values: $b = 3,\\; a = 3,\\; c = 4$.`),
        m(`\\therefore\\; \\text{Least } (a + b + c) = 3 + 3 + 4 = ${uu(`10`)}`),
      ],
    }],
  },

  /* ── PAGE 8: Challenge — Substitution Method ── */
  {
    id: "q37",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Put } x = 3:\\; 2(3)^2 - p(3)(0) = q(3)(7) - 22(3)`),
        m(`18 = 21q - 66 \\implies 21q = 84 \\implies q = 4`),
        m(`\\text{Put } x = -4:\\; 2(-4)^2 - p(-4)(-7) = q(-4)(0) - 22(-4)`),
        m(`32 - 28p = 88 \\implies 28p = -56 \\implies p = -2`),
        m(`${uu(`p = -2,\\; q = 4`)}`),
      ],
    }],
  },
  {
    id: "q38",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Put } (x, y) = (2, 3):\\; P(22)^2 + Q(0)^2 = 363(2)^2 + R(3)(0)`),
        m(`484P = 1452 \\implies P = 3`),
        m(`\\text{Put } (x, y) = (1, 0):\\; 3(5)^2 + Q(3)^2 = 363(1)^2 + 0`),
        m(`75 + 9Q = 363 \\implies 9Q = 288 \\implies Q = 32`),
        m(`\\text{Put } (x, y) = (0, 1):\\; 3(4)^2 + 32(-2)^2 = 0 + R(1)(-2)`),
        m(`48 + 128 = -2R \\implies R = -88`),
        m(`${uu(`P = 3,\\; Q = 32,\\; R = -88`)}`),
      ],
    }],
  },
];

/* ── Left-aligned button strip under each question number ── */
const UNDER = {
  q1: [51.4, 350.2, 4, 0.72],
  q2: [310.0, 350.0, 4, 0.72],
  q3: [50.8, 503.7, 4, 0.72],
  q4: [312.9, 502.3, 5, 0.72],
  q5: [50.8, 648.9, 4, 0.72],
  q6: [311.1, 642.9, 4, 0.72],
  q7: [31.8, 105.5, 4, 0.72],
  q8: [316.9, 105.7, 4, 0.72],
  q9: [32.3, 277.9, 4, 0.72],
  q10: [316.4, 277.7, 5, 0.72],
  q11: [31.8, 461.8, 4, 0.72],
  q12: [316.5, 461.3, 5, 0.72],
  q13: [32.0, 647.9, 5, 0.72],
  q14: [316.5, 647.7, 4, 0.72],
  q15: [24.5, 439.9, 2, 0.72],
  q16: [296.8, 439.2, 2, 0.72],
  q17: [24.5, 518.3, 2, 0.72],
  q18: [296.8, 517.9, 3, 0.72],
  q19: [43.4, 586.9, 4, 0.72],
  q20: [297.1, 583.2, 3, 0.72],
  q21: [43.4, 704.6, 4, 0.72],
  q22: [317.5, 702.7, 4, 0.72],
  q23: [43.4, 105.2, 5, 0.72],
  q24: [317.6, 105.5, 4, 0.72],
  q25: [43.4, 259.7, 5, 0.72],
  q26: [315.8, 260.7, 4, 0.72],
  q27: [43.4, 437.8, 5, 0.72],
  q28: [315.8, 438.5, 4, 0.72],
  q29: [43.4, 615.5, 4, 0.72],
  q30: [316.3, 615.5, 6, 0.72],
  q31: [43.4, 113.1, 4, 0.72],
  q32: [43.4, 354.6, 6, 0.72],
  q33: [43.4, 605.1, 4, 0.72],
  q34: [43.4, 80.0, 6, 0.72],
  q35: [43.4, 386.1, 5, 0.72],
  q36: [43.4, 80.0, 4, 0.72],
  q37: [43.4, 80.0, 5, 0.72],
  q38: [43.4, 440.1, 6, 0.72]
};

for (const s of SOLUTIONS) {
  const u = UNDER[s.id];
  if (u) {
    s.ctlAt = [u[0], u[1]];
    s.ctlRows = u[2];
    s.ctlScale = u[3];
    s.pack = true;
  }
}
