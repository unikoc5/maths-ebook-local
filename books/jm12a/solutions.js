/**
 * Worked solutions for S2 JM12 (A) Identities and Factorization.
 * Verified against QUE + ANS PDFs (all 51 questions).
 * Source ANS typo fixed: Q2 printed 7(b+4) for 7d+28 -> corrected to 7(d+4).
 * Diamonds (18): q4, q11, q12, q13, q17, q19, q22, q25, q28, q32, q33, q36, q38, q42, q43, q48, q49, q50.
 * Manim guides (4): q28, q32, q49, q50.
 */

import { m } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1: Common Factors ── */
  { id: "q1", boxes: [{ bare: true, steps: [m(`= ${uu(`2(x - 2)`)}`)] }] },
  { id: "q2", boxes: [{ bare: true, steps: [m(`= ${uu(`7(d + 4)`)}`)] }] },
  { id: "q3", boxes: [{ bare: true, steps: [m(`= ${uu(`9(x - 3)`)}`)] }] },
  { id: "q4", boxes: [{ bare: true, steps: [m(`= ${uu(`x(x + 5)`)}`)] }] },
  { id: "q5", boxes: [{ bare: true, steps: [m(`= ${uu(`5x(x + 3)`)}`)] }] },
  { id: "q6", boxes: [{ bare: true, steps: [m(`= ${uu(`2x(7 - x)`)}`)] }] },
  { id: "q7", boxes: [{ bare: true, steps: [m(`= ${uu(`4x(1 - 4x)`)}`)] }] },
  { id: "q8", boxes: [{ bare: true, steps: [m(`= ${uu(`4x(2x + 3)`)}`)] }] },
  { id: "q9", boxes: [{ bare: true, steps: [m(`= ${uu(`x^2(x + 2)`)}`)] }] },
  { id: "q10", boxes: [{ bare: true, steps: [m(`= ${uu(`x(x^2 + 3)`)}`)] }] },
  { id: "q11", boxes: [{ bare: true, steps: [m(`= ${uu(`x^2(7x - 1)`)}`)] }] },
  { id: "q12", boxes: [{ bare: true, steps: [m(`= ${uu(`ab(a - b)`)}`)] }] },
  { id: "q13", boxes: [{ bare: true, steps: [m(`= ${uu(`x(1 + x + x^2)`)}`)] }] },
  { id: "q14", boxes: [{ bare: true, steps: [m(`= ${uu(`5(x^2 - 2x + 3)`)}`)] }] },
  { id: "q15", boxes: [{ bare: true, steps: [m(`= ${uu(`2x(x - 4 - 2x^2)`)}`)] }] },

  /* ── PAGE 2: Common Brackets ── */
  { id: "q16", boxes: [{ bare: true, steps: [m(`= ${uu(`(x + 1)(4 + x)`)}`)] }] },
  { id: "q17", boxes: [{ bare: true, steps: [m(`= ${uu(`(x - 3)(5 + x)`)}`)] }] },
  { id: "q18", boxes: [{ bare: true, steps: [m(`= ${uu(`(x + 7)(3 - x)`)}`)] }] },
  { id: "q19", boxes: [{ bare: true, steps: [m(`= ${uu(`(x + 4)(x + 1)`)}`)] }] },
  { id: "q20", boxes: [{ bare: true, steps: [m(`= ${uu(`(c - 1)(a - b)`)}`)] }] },
  { id: "q21", boxes: [{ bare: true, steps: [m(`= ${uu(`(2 + x)(a - b)`)}`)] }] },
  { id: "q22", boxes: [{ bare: true, steps: [m(`= ${uu(`(y + z)(x - 1)`)}`)] }] },
  { id: "q23", boxes: [{ bare: true, steps: [m(`= ${uu(`(x - 2)(x + 1)`)}`)] }] },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`= (x + 1)[(x + 5) + 2]`),
        m(`= ${uu(`(x + 1)(x + 7)`)}`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`= (x + 3)[7 + (x - 2)]`),
        m(`= ${uu(`(x + 3)(x + 5)`)}`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        m(`= (x + 2)[(x - 5) - 7]`),
        m(`= ${uu(`(x + 2)(x - 12)`)}`),
      ],
    }],
  },
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        m(`= (x - 9)[(x - 9) + 3]`),
        m(`= ${uu(`(x - 9)(x - 6)`)}`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: [
        m(`= (a + 3)[(a + 3) + (a + 7)]`),
        m(`= (a + 3)(2a + 10)`),
        m(`= ${uu(`2(a + 3)(a + 5)`)}`),
      ],
    }],
  },
  {
    id: "q29",
    boxes: [{
      bare: true,
      steps: [
        m(`= (b - 1)[(a - b) - 3]`),
        m(`= ${uu(`(b - 1)(a - b - 3)`)}`),
      ],
    }],
  },

  /* ── PAGE 3: Grouping & Negative Factors ── */
  {
    id: "q30",
    boxes: [{
      bare: true,
      steps: [
        m(`= (r^3 + pr^2) + (qr + pq)`),
        m(`= r^2(r + p) + q(r + p)`),
        m(`= ${uu(`(r + p)(r^2 + q)`)}`),
      ],
    }],
  },
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: [
        m(`= v^2(v + 3) + 2(v + 3)`),
        m(`= ${uu(`(v + 3)(v^2 + 2)`)}`),
      ],
    }],
  },
  {
    id: "q32",
    boxes: [{
      bare: true,
      steps: [
        m(`= (uv^3 - u^2v^2) + (2mv - 2mu)`),
        m(`= uv^2(v - u) + 2m(v - u)`),
        m(`= ${uu(`(v - u)(uv^2 + 2m)`)}`),
      ],
    }],
  },
  {
    id: "q33",
    boxes: [{
      bare: true,
      steps: [
        m(`= 2u^2(2u + 1) + 8(2u + 1)`),
        m(`= (2u + 1)(2u^2 + 8)`),
        m(`= ${uu(`2(2u + 1)(u^2 + 4)`)}`),
      ],
    }],
  },
  {
    id: "q34",
    boxes: [{
      bare: true,
      steps: [
        m(`= 4b(4ac - 2ab + 6c^2 - 3bc)`),
        m(`= 4b[2a(2c - b) + 3c(2c - b)]`),
        m(`= ${uu(`4b(2c - b)(2a + 3c)`)}`),
      ],
    }],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: [
        m(`= 4(4x^2y - 64x^2z + y^3 - 16y^2z)`),
        m(`= 4[4x^2(y - 16z) + y^2(y - 16z)]`),
        m(`= ${uu(`4(y - 16z)(4x^2 + y^2)`)}`),
      ],
    }],
  },
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: [
        m(`= a(2x - 3y + 6z) + 2b(2x - 3y + 6z)`),
        m(`= ${uu(`(2x - 3y + 6z)(a + 2b)`)}`),
      ],
    }],
  },
  { id: "q37", boxes: [{ bare: true, steps: [m(`= ${uu(`-8(x + 4)`)}`)] }] },
  { id: "q38", boxes: [{ bare: true, steps: [m(`= ${uu(`-7(1 + x)`)}`)] }] },
  { id: "q39", boxes: [{ bare: true, steps: [m(`= ${uu(`-3(x + y)`)}`)] }] },
  { id: "q40", boxes: [{ bare: true, steps: [m(`= ${uu(`-5a(1 + 3a)`)}`)] }] },
  { id: "q41", boxes: [{ bare: true, steps: [m(`= ${uu(`-6b(2b + 1)`)}`)] }] },
  { id: "q42", boxes: [{ bare: true, steps: [m(`= ${uu(`-2c(4c + 3d)`)}`)] }] },
  { id: "q43", boxes: [{ bare: true, steps: [m(`= ${uu(`-11e(2e + 3)`)}`)] }] },

  /* ── PAGE 4: Level 2 ── */
  {
    id: "q44",
    boxes: [{
      bare: true,
      steps: [
        m(`= (6m + 18n) + (-5m^2 - 15mn)`),
        m(`= 6(m + 3n) - 5m(m + 3n)`),
        m(`= ${uu(`(m + 3n)(6 - 5m)`)}`),
      ],
    }],
  },
  {
    id: "q45",
    boxes: [{
      bare: true,
      steps: [
        m(`= c(a^2 - b^3) - 2(a^2 - b^3)`),
        m(`= ${uu(`(a^2 - b^3)(c - 2)`)}`),
      ],
    }],
  },
  {
    id: "q46",
    boxes: [{
      bare: true,
      steps: [
        m(`= 5(a + 3ab - 5c - 15bc)`),
        m(`= 5[a(1 + 3b) - 5c(1 + 3b)]`),
        m(`= ${uu(`5(1 + 3b)(a - 5c)`)}`),
      ],
    }],
  },
  {
    id: "q47",
    boxes: [{
      bare: true,
      steps: [
        m(`= (3xy + 3y) + (-6xz - 6z)`),
        m(`= 3y(x + 1) - 6z(x + 1)`),
        m(`= ${uu(`3(x + 1)(y - 2z)`)}`),
      ],
    }],
  },
  {
    id: "q48",
    boxes: [{
      bare: true,
      steps: [
        m(`= p(a + b - c) - q(a + b - c)`),
        m(`= ${uu(`(a + b - c)(p - q)`)}`),
      ],
    }],
  },
  {
    id: "q49",
    boxes: [{
      bare: true,
      steps: [
        m(`= (2a^2 - 2ac) + (-3a + 3c)`),
        m(`= 2a(a - c) - 3(a - c)`),
        m(`= ${uu(`(a - c)(2a - 3)`)}`),
      ],
    }],
  },
  {
    id: "q50",
    boxes: [{
      bare: true,
      steps: [
        m(`= (3mx - 4my + 5mz) + (-3nx + 4ny - 5nz)`),
        m(`= m(3x - 4y + 5z) - n(3x - 4y + 5z)`),
        m(`= ${uu(`(3x - 4y + 5z)(m - n)`)}`),
      ],
    }],
  },
  {
    id: "q51",
    boxes: [{
      bare: true,
      steps: [
        m(`= 3x(4y - 3xy + 16z - 12xz)`),
        m(`= 3x[4(y + 4z) - 3x(y + 4z)]`),
        m(`= ${uu(`3x(y + 4z)(4 - 3x)`)}`),
      ],
    }],
  },
];

/* ── Left-aligned button strip under each question number ── */
const UNDER = {
  q1: [50.4, 277.1, 4, 0.72],
  q2: [235.0, 276.6, 4, 0.72],
  q3: [424.0, 276.5, 4, 0.72],
  q4: [31.1, 385.0, 3, 0.72],
  q5: [214.8, 384.6, 2, 0.72],
  q6: [406.6, 385.0, 2, 0.72],
  q7: [30.5, 488.5, 2, 0.72],
  q8: [215.8, 486.9, 2, 0.72],
  q9: [408.4, 488.5, 2, 0.72],
  q10: [45.0, 597.1, 4, 0.72],
  q11: [231.4, 595.5, 5, 0.72],
  q12: [422.2, 592.3, 5, 0.72],
  q13: [24.0, 726.8, 3, 0.72],
  q14: [209.0, 725.7, 2, 0.72],
  q15: [397.0, 726.8, 2, 0.72],
  q16: [24.5, 275.5, 2, 0.72],
  q17: [223.2, 275.6, 3, 0.72],
  q18: [402.4, 275.5, 2, 0.72],
  q19: [24.5, 361.1, 3, 0.72],
  q20: [223.2, 360.5, 2, 0.72],
  q21: [404.8, 361.1, 2, 0.72],
  q22: [24.5, 455.5, 3, 0.72],
  q23: [223.0, 455.6, 2, 0.72],
  q24: [24.2, 559.8, 2, 0.72],
  q25: [296.4, 559.2, 3, 0.72],
  q26: [24.5, 654.9, 2, 0.72],
  q27: [296.8, 655.3, 2, 0.72],
  q28: [24.0, 743.5, 3, 0.72],
  q29: [295.0, 743.7, 2, 0.72],
  q30: [314.5, 82.2, 4, 0.72],
  q31: [24.6, 251.5, 2, 0.72],
  q32: [296.1, 251.6, 3, 0.72],
  q33: [24.5, 358.7, 3, 0.72],
  q34: [313.5, 356.9, 4, 0.72],
  q35: [43.4, 481.9, 4, 0.72],
  q36: [312.4, 478.9, 5, 0.72],
  q37: [223.0, 619.0, 2, 0.72],
  q38: [392.0, 616.0, 2, 0.64],
  q39: [223.0, 683.5, 2, 0.72],
  q40: [397.0, 682.5, 2, 0.72],
  q41: [29.0, 750.0, 2, 0.72],
  q42: [223.0, 748.2, 3, 0.72],
  q43: [397.0, 745.7, 3, 0.72],
  q44: [43.4, 287.8, 4, 0.72],
  q45: [344.5, 285.0, 4, 0.72],
  q46: [43.4, 408.2, 4, 0.72],
  q47: [344.5, 407.5, 4, 0.72],
  q48: [43.4, 537.5, 5, 0.72],
  q49: [325.0, 537.7, 3, 0.72],
  q50: [43.4, 680.5, 6, 0.72],
  q51: [344.5, 681.3, 4, 0.72]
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
