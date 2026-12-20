/**
 * Worked solutions for S2 JM12 (C) Identities and Factorization.
 * Verified against QUE + ANS PDFs (all 84 questions).
 * Source ANS typos fixed:
 *  - Q18: (4p^4-3y^3)^2 -> 16p^8 - 24p^4y^3 + 9y^6 (PDF had 16p^2)
 *  - Q54: (d^2-3c^2)(d^2+3c^2) -> d^4 - 9c^4 (PDF had d^2 - 9c^4)
 *  - Q55: (y-x^2)(y+x^2) line 1 -> y^2 - (x^2)^2 (PDF had y^2 - x^2)
 *  - Q58: 4(b-a/16)(b+a/16) -> 4b^2 - a^2/64 (PDF had 16b^2 - a^2/16)
 *  - Q72: y^2-(x+2)^2 -> (y+x+2)(y-x-2) (PDF pasted Q74)
 * Diamonds (21): q2, q8, q14, q20, q22, q27, q32, q36, q40, q45, q48, q50, q59, q66, q68, q70, q71, q76, q78, q81, q83.
 * Manim guides (4): q22, q59, q76, q81.
 */

import { m } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1: (a+b)^2 Expand ── */
  { id: "q1", boxes: [{ bare: true, steps: [m(`= (T)^2 + 2(T)(p) + (p)^2`), m(`= ${uu(`T^2 + 2Tp + p^2`)}`)] }] },
  { id: "q2", boxes: [{ bare: true, steps: [m(`= (x)^2 + 2(x)(9) + (9)^2`), m(`= ${uu(`x^2 + 18x + 81`)}`)] }] },
  { id: "q3", boxes: [{ bare: true, steps: [m(`= (x)^2 + 2(x)(2) + (2)^2`), m(`= ${uu(`x^2 + 4x + 4`)}`)] }] },
  { id: "q4", boxes: [{ bare: true, steps: [m(`= (k)^2 + 2(k)(14) + (14)^2`), m(`= ${uu(`k^2 + 28k + 196`)}`)] }] },
  { id: "q5", boxes: [{ bare: true, steps: [m(`= (5)^2 + 2(5)(p) + (p)^2`), m(`= ${uu(`25 + 10p + p^2`)}`)] }] },
  { id: "q6", boxes: [{ bare: true, steps: [m(`= (11)^2 + 2(11)(y) + (y)^2`), m(`= ${uu(`121 + 22y + y^2`)}`)] }] },
  { id: "q7", boxes: [{ bare: true, steps: [m(`= (2x^2)^2 + 2(2x^2)(5y^3) + (5y^3)^2`), m(`= ${uu(`4x^4 + 20x^2y^3 + 25y^6`)}`)] }] },
  { id: "q8", boxes: [{ bare: true, steps: [m(`= (6k^2)^2 + 2(6k^2)(2e^5) + (2e^5)^2`), m(`= ${uu(`36k^4 + 24k^2e^5 + 4e^{10}`)}`)] }] },
  { id: "q9", boxes: [{ bare: true, steps: [m(`= 2[(3x)^2 + 2(3x)(5y) + (5y)^2]`), m(`= ${uu(`18x^2 + 60xy + 50y^2`)}`)] }] },
  { id: "q10", boxes: [{ bare: true, steps: [m(`= (90x)^2 + 2(90x)\\left(\\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2}\\right)^2`), m(`= ${uu(`8100x^2 + 90x + \\dfrac{1}{4}`)}`)] }] },

  /* ── PAGE 2: (a-b)^2 Expand ── */
  { id: "q11", boxes: [{ bare: true, steps: [m(`= (4)^2 - 2(4)(2k) + (2k)^2`), m(`= ${uu(`16 - 16k + 4k^2`)}`)] }] },
  { id: "q12", boxes: [{ bare: true, steps: [m(`= (6)^2 - 2(6)(5y) + (5y)^2`), m(`= ${uu(`36 - 60y + 25y^2`)}`)] }] },
  { id: "q13", boxes: [{ bare: true, steps: [m(`= (2x)^2 - 2(2x)(3y) + (3y)^2`), m(`= ${uu(`4x^2 - 12xy + 9y^2`)}`)] }] },
  { id: "q14", boxes: [{ bare: true, steps: [m(`= (3p)^2 - 2(3p)(5k) + (5k)^2`), m(`= ${uu(`9p^2 - 30pk + 25k^2`)}`)] }] },
  { id: "q15", boxes: [{ bare: true, steps: [m(`= (5t)^2 - 2(5t)(5k) + (5k)^2`), m(`= ${uu(`25t^2 - 50tk + 25k^2`)}`)] }] },
  { id: "q16", boxes: [{ bare: true, steps: [m(`= (9y)^2 - 2(9y)(12x) + (12x)^2`), m(`= ${uu(`81y^2 - 216xy + 144x^2`)}`)] }] },
  { id: "q17", boxes: [{ bare: true, steps: [m(`= (x^3)^2 - 2(x^3)(5a^2) + (5a^2)^2`), m(`= ${uu(`x^6 - 10a^2x^3 + 25a^4`)}`)] }] },
  { id: "q18", boxes: [{ bare: true, steps: [m(`= (4p^4)^2 - 2(4p^4)(3y^3) + (3y^3)^2`), m(`= ${uu(`16p^8 - 24p^4y^3 + 9y^6`)}`)] }] },
  { id: "q19", boxes: [{ bare: true, steps: [m(`= 16t^2 - \\dfrac{40tm^3}{3} + \\dfrac{25m^6}{9}`)] }] },
  { id: "q20", boxes: [{ bare: true, steps: [m(`= \\dfrac{k^2}{9} - \\dfrac{2}{21}km + \\dfrac{m^2}{49}`)] }] },
  { id: "q21", boxes: [{ bare: true, steps: [m(`= 7[(6t)^2 - 2(6t)(7k^2) + (7k^2)^2]`), m(`= ${uu(`252t^2 - 588tk^2 + 343k^4`)}`)] }] },
  { id: "q22", boxes: [{ bare: true, steps: [m(`= 4\\left[(5n)^2 - 2(5n)\\left(\\dfrac{1}{6}\\right) + \\left(\\dfrac{1}{6}\\right)^2\\right]`), m(`= ${uu(`100n^2 - \\dfrac{20}{3}n + \\dfrac{1}{9}`)}`)] }] },

  /* ── PAGE 3: a^2 + 2ab + b^2 Factor ── */
  { id: "q23", boxes: [{ bare: true, steps: [m(`= (a)^2 + 2(a)(2) + (2)^2`), m(`= ${uu(`(a + 2)^2`)}`)] }] },
  { id: "q24", boxes: [{ bare: true, steps: [m(`= (m)^2 + 2(m)(5) + (5)^2`), m(`= ${uu(`(m + 5)^2`)}`)] }] },
  { id: "q25", boxes: [{ bare: true, steps: [m(`= (d)^2 + 2(d)(9) + (9)^2`), m(`= ${uu(`(d + 9)^2`)}`)] }] },
  { id: "q26", boxes: [{ bare: true, steps: [m(`= (f)^2 + 2(f)(11) + (11)^2`), m(`= ${uu(`(f + 11)^2`)}`)] }] },
  { id: "q27", boxes: [{ bare: true, steps: [m(`= (5d)^2 + 2(5d)(2) + (2)^2`), m(`= ${uu(`(5d + 2)^2`)}`)] }] },
  { id: "q28", boxes: [{ bare: true, steps: [m(`= (7d)^2 + 2(7d)(6) + (6)^2`), m(`= ${uu(`(7d + 6)^2`)}`)] }] },
  { id: "q29", boxes: [{ bare: true, steps: [m(`= (8e)^2 + 2(8e)(5) + (5)^2`), m(`= ${uu(`(8e + 5)^2`)}`)] }] },
  { id: "q30", boxes: [{ bare: true, steps: [m(`= (3g)^2 + 2(3g)(4) + (4)^2`), m(`= ${uu(`(3g + 4)^2`)}`)] }] },
  { id: "q31", boxes: [{ bare: true, steps: [m(`= (4m)^2 + 2(4m)(n) + (n)^2`), m(`= ${uu(`(4m + n)^2`)}`)] }] },
  { id: "q32", boxes: [{ bare: true, steps: [m(`= (3x)^2 + 2(3x)(7y) + (7y)^2`), m(`= ${uu(`(3x + 7y)^2`)}`)] }] },
  { id: "q33", boxes: [{ bare: true, steps: [m(`= (4x)^2 + 2(4x)(9y) + (9y)^2`), m(`= ${uu(`(4x + 9y)^2`)}`)] }] },
  { id: "q34", boxes: [{ bare: true, steps: [m(`= (12x)^2 + 2(12x)(13y) + (13y)^2`), m(`= ${uu(`(12x + 13y)^2`)}`)] }] },
  { id: "q35", boxes: [{ bare: true, steps: [m(`= (5x)^2 + 2(5x)(14y) + (14y)^2`), m(`= ${uu(`(5x + 14y)^2`)}`)] }] },
  { id: "q36", boxes: [{ bare: true, steps: [m(`= (9x)^2 + 2(9x)(17y) + (17y)^2`), m(`= ${uu(`(9x + 17y)^2`)}`)] }] },

  /* ── PAGE 4: a^2 - 2ab + b^2 Factor ── */
  { id: "q37", boxes: [{ bare: true, steps: [m(`= (a)^2 - 2(a)(3) + (3)^2`), m(`= ${uu(`(a - 3)^2`)}`)] }] },
  { id: "q38", boxes: [{ bare: true, steps: [m(`= (b)^2 - 2(b)(4) + (4)^2`), m(`= ${uu(`(b - 4)^2`)}`)] }] },
  { id: "q39", boxes: [{ bare: true, steps: [m(`= (c)^2 - 2(c)(7) + (7)^2`), m(`= ${uu(`(c - 7)^2`)}`)] }] },
  { id: "q40", boxes: [{ bare: true, steps: [m(`= (c)^2 - 2(c)(13) + (13)^2`), m(`= ${uu(`(c - 13)^2`)}`)] }] },
  { id: "q41", boxes: [{ bare: true, steps: [m(`= (2c)^2 - 2(2c)(3) + (3)^2`), m(`= ${uu(`(2c - 3)^2`)}`)] }] },
  { id: "q42", boxes: [{ bare: true, steps: [m(`= (3b)^2 - 2(3b)(1) + (1)^2`), m(`= ${uu(`(3b - 1)^2`)}`)] }] },
  { id: "q43", boxes: [{ bare: true, steps: [m(`= (p)^2 - 2(p)(5q) + (5q)^2`), m(`= ${uu(`(p - 5q)^2`)}`)] }] },
  { id: "q44", boxes: [{ bare: true, steps: [m(`= (5a)^2 - 2(5a)(8b) + (8b)^2`), m(`= ${uu(`(5a - 8b)^2`)}`)] }] },
  { id: "q45", boxes: [{ bare: true, steps: [m(`= (7a)^2 - 2(7a)(10b) + (10b)^2`), m(`= ${uu(`(7a - 10b)^2`)}`)] }] },
  { id: "q46", boxes: [{ bare: true, steps: [m(`= (13a)^2 - 2(13a)(15b) + (15b)^2`), m(`= ${uu(`(13a - 15b)^2`)}`)] }] },
  { id: "q47", boxes: [{ bare: true, steps: [m(`= (5a)^2 - 2(5a)(8b) + (8b)^2`), m(`= ${uu(`(5a - 8b)^2`)}`)] }] },
  { id: "q48", boxes: [{ bare: true, steps: [m(`= (9a)^2 - 2(9a)(b) + (b)^2`), m(`= ${uu(`(9a - b)^2`)}`)] }] },

  /* ── PAGE 5: Difference of Two Squares Expand ── */
  { id: "q49", boxes: [{ bare: true, steps: [m(`= a^2 - (2b)^2 = ${uu(`a^2 - 4b^2`)}`)] }] },
  { id: "q50", boxes: [{ bare: true, steps: [m(`= (7x^2)^2 - 1^2 = ${uu(`49x^4 - 1`)}`)] }] },
  { id: "q51", boxes: [{ bare: true, steps: [m(`= 10^2 - (3t)^2 = ${uu(`100 - 9t^2`)}`)] }] },
  { id: "q52", boxes: [{ bare: true, steps: [m(`= (7xy)^2 - (8u)^2 = ${uu(`49x^2y^2 - 64u^2`)}`)] }] },
  { id: "q53", boxes: [{ bare: true, steps: [m(`= a^2 - \\left(\\dfrac{x}{3}\\right)^2 = ${uu(`a^2 - \\dfrac{x^2}{9}`)}`)] }] },
  { id: "q54", boxes: [{ bare: true, steps: [m(`= (d^2)^2 - (3c^2)^2 = ${uu(`d^4 - 9c^4`)}`)] }] },
  { id: "q55", boxes: [{ bare: true, steps: [m(`= y^2 - (x^2)^2 = ${uu(`y^2 - x^4`)}`)] }] },
  { id: "q56", boxes: [{ bare: true, steps: [m(`= \\left(\\dfrac{1}{2}\\right)^2 - \\left(\\dfrac{u^2}{4}\\right)^2 = ${uu(`\\dfrac{1}{4} - \\dfrac{u^4}{16}`)}`)] }] },
  { id: "q57", boxes: [{ bare: true, steps: [m(`= 2[(2x^3)^2 - (3y^2)^2] = ${uu(`8x^6 - 18y^4`)}`)] }] },
  { id: "q58", boxes: [{ bare: true, steps: [m(`= 4\\left(b^2 - \\dfrac{a^2}{256}\\right) = ${uu(`4b^2 - \\dfrac{a^2}{64}`)}`)] }] },
  { id: "q59", boxes: [{ bare: true, steps: [m(`= (x^2 - 1)(x^2 + 1) = ${uu(`x^4 - 1`)}`)] }] },
  { id: "q60", boxes: [{ bare: true, steps: [m(`= x(x^2 - 1) = ${uu(`x^3 - x`)}`)] }] },

  /* ── PAGE 6: Difference of Two Squares Factor ── */
  { id: "q61", boxes: [{ bare: true, steps: [m(`= x^2 - 5^2`), m(`= ${uu(`(x + 5)(x - 5)`)}`)] }] },
  { id: "q62", boxes: [{ bare: true, steps: [m(`= 7^2 - y^2`), m(`= ${uu(`(7 + y)(7 - y)`)}`)] }] },
  { id: "q63", boxes: [{ bare: true, steps: [m(`= x^2 - 14^2`), m(`= ${uu(`(x + 14)(x - 14)`)}`)] }] },
  { id: "q64", boxes: [{ bare: true, steps: [m(`= m^2 - 15^2`), m(`= ${uu(`(m + 15)(m - 15)`)}`)] }] },
  { id: "q65", boxes: [{ bare: true, steps: [m(`= (4x)^2 - 9^2`), m(`= ${uu(`(4x + 9)(4x - 9)`)}`)] }] },
  { id: "q66", boxes: [{ bare: true, steps: [m(`= (10a)^2 - 11^2`), m(`= ${uu(`(10a + 11)(10a - 11)`)}`)] }] },
  { id: "q67", boxes: [{ bare: true, steps: [m(`= 5^2 - (6x)^2`), m(`= ${uu(`(5 + 6x)(5 - 6x)`)}`)] }] },
  { id: "q68", boxes: [{ bare: true, steps: [m(`= (xy)^2 - 4^2`), m(`= ${uu(`(xy + 4)(xy - 4)`)}`)] }] },
  { id: "q69", boxes: [{ bare: true, steps: [m(`= (xy)^2 - (8a)^2`), m(`= ${uu(`(xy + 8a)(xy - 8a)`)}`)] }] },
  { id: "q70", boxes: [{ bare: true, steps: [m(`= y^2(x^2 - y^2)`), m(`= ${uu(`y^2(x + y)(x - y)`)}`)] }] },

  /* ── PAGE 7: Bracket Difference of Two Squares ── */
  {
    id: "q71",
    boxes: [{
      bare: true,
      steps: [
        m(`= 8^2 - (3x + 2)^2`),
        m(`= [8 + (3x + 2)][8 - (3x + 2)]`),
        m(`= (10 + 3x)(6 - 3x)`),
        m(`= ${uu(`3(10 + 3x)(2 - x)`)}`),
      ],
    }],
  },
  {
    id: "q72",
    boxes: [{
      bare: true,
      steps: [
        m(`= [y + (x + 2)][y - (x + 2)]`),
        m(`= ${uu(`(y + x + 2)(y - x - 2)`)}`),
      ],
    }],
  },
  {
    id: "q73",
    boxes: [{
      bare: true,
      steps: [
        m(`= (2y)^2 - (x + y)^2`),
        m(`= [2y + (x + y)][2y - (x + y)]`),
        m(`= ${uu(`(3y + x)(y - x)`)}`),
      ],
    }],
  },
  {
    id: "q74",
    boxes: [{
      bare: true,
      steps: [
        m(`= r^2 - [3(p + 3q)]^2`),
        m(`= ${uu(`(r + 3p + 9q)(r - 3p - 9q)`)}`),
      ],
    }],
  },
  {
    id: "q75",
    boxes: [{
      bare: true,
      steps: [
        m(`= [(4a - b) + (2a + 3b)][(4a - b) - (2a + 3b)]`),
        m(`= (6a + 2b)(2a - 4b)`),
        m(`= ${uu(`4(3a + b)(a - 2b)`)}`),
      ],
    }],
  },
  {
    id: "q76",
    boxes: [{
      bare: true,
      steps: [
        m(`= [5(p + 2q)]^2 - [4(q - p)]^2`),
        m(`= [(5p + 10q) + (4q - 4p)]`),
        m(`\\quad \\times [(5p + 10q) - (4q - 4p)]`),
        m(`= (p + 14q)(9p + 6q)`),
        m(`= ${uu(`3(p + 14q)(3p + 2q)`)}`),
      ],
    }],
  },
  {
    id: "q77",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\left[\\left(y + \\dfrac{1}{y}\\right) + \\left(y - \\dfrac{1}{y}\\right)\\right]`),
        m(`\\quad \\times \\left[\\left(y + \\dfrac{1}{y}\\right) - \\left(y - \\dfrac{1}{y}\\right)\\right]`),
        m(`= (2y)\\left(\\dfrac{2}{y}\\right) = ${uu(`4`)}`),
      ],
    }],
  },
  {
    id: "q78",
    boxes: [{
      bare: true,
      steps: [
        m(`= (m^2)^2 - 1^2`),
        m(`= (m^2 + 1)(m^2 - 1)`),
        m(`= ${uu(`(m^2 + 1)(m + 1)(m - 1)`)}`),
      ],
    }],
  },

  /* ── PAGE 8: Level 2 Combined Identities ── */
  {
    id: "q79",
    boxes: [{
      bare: true,
      steps: [
        m(`= (x^2)^2 - 2(x^2)(1) + 1^2`),
        m(`= (x^2 - 1)^2 = [(x + 1)(x - 1)]^2`),
        m(`= ${uu(`(x + 1)^2(x - 1)^2`)}`),
      ],
    }],
  },
  {
    id: "q80",
    boxes: [{
      bare: true,
      steps: [
        m(`= [4(x - y)]^2 + 2[4(x - y)](x + y) + (x + y)^2`),
        m(`= [4(x - y) + (x + y)]^2`),
        m(`= ${uu(`(5x - 3y)^2`)}`),
      ],
    }],
  },
  {
    id: "q81",
    boxes: [{
      bare: true,
      steps: [
        m(`= [(10y)^2 - 2(10y)(3) + 3^2] - (2z)^2`),
        m(`= (10y - 3)^2 - (2z)^2`),
        m(`= ${uu(`(10y + 2z - 3)(10y - 2z - 3)`)}`),
      ],
    }],
  },
  {
    id: "q82",
    boxes: [{
      bare: true,
      steps: [
        m(`= [(c - 2d) - 1]^2 - (c + d)^2`),
        m(`= [(c - 2d - 1) + (c + d)][(c - 2d - 1) - (c + d)]`),
        m(`= (2c - d - 1)(-3d - 1) = ${uu(`-(2c - d - 1)(3d + 1)`)}`),
      ],
    }],
  },
  {
    id: "q83",
    boxes: [{
      bare: true,
      steps: [
        m(`= (a + 4)^2 - (b + 5)^2`),
        m(`= [(a + 4) + (b + 5)][(a + 4) - (b + 5)]`),
        m(`= ${uu(`(a + b + 9)(a - b - 1)`)}`),
      ],
    }],
  },
  {
    id: "q84",
    boxes: [{
      bare: true,
      steps: [
        m(`= (16b^2 - 8b + 1) - (4a^2 - 4a + 1)`),
        m(`= (4b - 1)^2 - (2a - 1)^2`),
        m(`= (4b - 1 + 2a - 1)(4b - 1 - 2a + 1)`),
        m(`= (2a + 4b - 2)(4b - 2a) = ${uu(`-4(a + 2b - 1)(a - 2b)`)}`),
      ],
    }],
  },
];

/* ── Left-aligned button strip under each question number ── */
const UNDER = {
  q1: [40.7, 227.5, 2, 0.72],
  q2: [295.7, 227.3, 3, 0.72],
  q3: [59.4, 331.7, 4, 0.72],
  q4: [315.7, 328.4, 4, 0.72],
  q5: [39.2, 439.8, 2, 0.72],
  q6: [296.7, 439.8, 2, 0.72],
  q7: [59.1, 547.8, 4, 0.72],
  q8: [295.1, 542.8, 3, 0.72],
  q9: [60.3, 655.9, 4, 0.72],
  q10: [312.1, 659.1, 4, 0.72],
  q11: [24.5, 184.7, 2, 0.72],
  q12: [303.3, 184.7, 2, 0.72],
  q13: [43.3, 276.4, 4, 0.72],
  q14: [303.1, 276.4, 3, 0.72],
  q15: [24.6, 386.9, 2, 0.72],
  q16: [302.8, 386.9, 2, 0.72],
  q17: [24.5, 491.4, 2, 0.72],
  q18: [303.3, 491.9, 2, 0.72],
  q19: [43.4, 593.7, 4, 0.72],
  q20: [302.0, 593.1, 3, 0.72],
  q21: [43.4, 709.9, 4, 0.72],
  q22: [302.0, 707.6, 3, 0.72],
  q23: [24.5, 179.3, 2, 0.72],
  q24: [288.6, 179.3, 2, 0.72],
  q25: [24.5, 265.5, 2, 0.72],
  q26: [288.6, 265.5, 2, 0.72],
  q27: [24.5, 351.1, 3, 0.72],
  q28: [288.5, 351.0, 2, 0.72],
  q29: [24.5, 433.9, 2, 0.72],
  q30: [288.8, 434.3, 2, 0.72],
  q31: [24.5, 529.0, 2, 0.72],
  q32: [288.9, 528.7, 3, 0.72],
  q33: [24.5, 629.2, 2, 0.72],
  q34: [288.8, 629.3, 2, 0.72],
  q35: [40.9, 716.5, 4, 0.72],
  q36: [289.0, 718.3, 3, 0.72],
  q37: [24.5, 180.6, 2, 0.72],
  q38: [286.1, 180.5, 2, 0.72],
  q39: [24.5, 273.4, 2, 0.72],
  q40: [285.9, 274.0, 3, 0.72],
  q41: [43.4, 376.9, 4, 0.72],
  q42: [305.3, 376.8, 4, 0.72],
  q43: [24.5, 487.8, 2, 0.72],
  q44: [286.0, 487.7, 2, 0.72],
  q45: [24.5, 593.5, 3, 0.72],
  q46: [285.9, 593.4, 2, 0.72],
  q47: [43.4, 700.7, 4, 0.72],
  q48: [305.2, 697.7, 5, 0.72],
  q49: [24.5, 187.8, 2, 0.72],
  q50: [305.8, 185.3, 3, 0.72],
  q51: [43.4, 284.6, 4, 0.72],
  q52: [325.4, 282.7, 4, 0.72],
  q53: [43.4, 394.4, 4, 0.72],
  q54: [325.6, 393.7, 4, 0.72],
  q55: [43.4, 510.7, 4, 0.72],
  q56: [326.5, 505.7, 4, 0.72],
  q57: [43.4, 618.7, 4, 0.72],
  q58: [325.8, 619.6, 4, 0.72],
  q59: [24.0, 733.7, 3, 0.72],
  q60: [307.0, 738.1, 2, 0.72],
  q61: [43.4, 195.5, 4, 0.72],
  q62: [308.6, 195.2, 4, 0.72],
  q63: [43.4, 312.7, 4, 0.72],
  q64: [308.0, 313.0, 4, 0.72],
  q65: [43.4, 438.4, 4, 0.72],
  q66: [311.7, 439.0, 5, 0.72],
  q67: [43.4, 564.7, 4, 0.72],
  q68: [309.3, 564.3, 3, 0.72],
  q69: [43.4, 686.6, 4, 0.72],
  q70: [312.7, 687.7, 5, 0.72],
  q71: [42.7, 180.5, 5, 0.72],
  q72: [309.8, 180.5, 4, 0.72],
  q73: [42.7, 312.5, 4, 0.72],
  q74: [309.8, 312.5, 4, 0.72],
  q75: [42.7, 457.2, 4, 0.72],
  q76: [309.8, 457.2, 6, 0.72],
  q77: [43.0, 632.0, 4, 0.72],
  q78: [309.8, 628.3, 5, 0.72],
  q79: [43.4, 225.5, 4, 0.72],
  q80: [322.5, 225.7, 4, 0.72],
  q81: [43.4, 413.6, 6, 0.72],
  q82: [322.5, 413.6, 4, 0.72],
  q83: [43.4, 604.9, 5, 0.72],
  q84: [322.5, 604.9, 4, 0.72]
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
