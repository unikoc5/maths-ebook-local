/**
 * Worked solutions for S2 JM12 (D) Identities and Factorization.
 * Verified against QUE + ANS PDFs (all 18 questions).
 * Source ANS omission fixed: Q10(c) added (Area of EFGH when a = 8 -> 286).
 * Diamonds (2): q17, q18.
 * Manim guides (2): q17, q18.
 */

import { m, t } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(4n - 5m)(4n + 5m) = (4n)^2 - (5m)^2 = ${uu(`16n^2 - 25m^2`)}`),
        m(`${P("(b)")}-6[(3q)^2 - (2p)^2] = -6(9q^2 - 4p^2) = ${uu(`-54q^2 + 24p^2`)}`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}4[(-5)^2 - (pq)^2] = 4(25 - p^2q^2) = ${uu(`100 - 4p^2q^2`)}`),
        m(`${P("(b)")}(7a - 8b)\\left(\\dfrac{7a + 8b}{3}\\right) = \\dfrac{(7a)^2 - (8b)^2}{3}`),
        m(`= \\dfrac{49a^2 - 64b^2}{3} = ${uu(`\\dfrac{49a^2}{3} - \\dfrac{64b^2}{3}`)}`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}503 \\times 497 = (500 + 3)(500 - 3) = ${uu(`500^2 - 3^2`)}`),
        m(`${P("(b)")}501^2 - 503 \\times 497 = 501^2 - (500^2 - 3^2)`),
        m(`= (501 + 500)(501 - 500) + 9 = 1001(1) + 9 = ${uu(`1010`)}`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(x - 3)^2 = ${uu(`x^2 - 6x + 9`)}`),
        m(`${P("(b)")}(y + z)^2 = ${uu(`y^2 + 2yz + z^2`)}`),
        m(`${P("(c)")}[(x - 3) + (y + z)][(x - 3) - (y + z)] = (x - 3)^2 - (y + z)^2`),
        m(`= (x^2 - 6x + 9) - (y^2 + 2yz + z^2) = ${uu(`x^2 - y^2 - z^2 - 6x - 2yz + 9`)}`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(-4r)^2 - 2(-4r)(5s) + (5s)^2 = ${uu(`16r^2 + 40rs + 25s^2`)}`),
        m(`${P("(b)")}5[t^2 - 2(t)(6u) + (6u)^2] = 5(t^2 - 12tu + 36u^2) = ${uu(`5t^2 - 60tu + 180u^2`)}`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(a + 2)^2 = ${uu(`a^2 + 4a + 4`)}`),
        m(`${P("(b)")}[(a + 2) - b]^2 = (a + 2)^2 - 2(a + 2)b + b^2`),
        m(`= (a^2 + 4a + 4) - 2ab - 4b + b^2 = ${uu(`a^2 + b^2 - 2ab + 4a - 4b + 4`)}`),
      ],
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(5u)^2 - 2(5u)(6v) + (6v)^2 = ${uu(`25u^2 - 60uv + 36v^2`)}`),
        m(`${P("(b)")}\\left(\\dfrac{5u - 6v}{5}\\right)\\left(\\dfrac{5u - 6v}{6}\\right) = \\dfrac{(5u - 6v)^2}{30}`),
        m(`= \\dfrac{25u^2 - 60uv + 36v^2}{30} = ${uu(`\\dfrac{5}{6}u^2 - 2uv + \\dfrac{6}{5}v^2`)}`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(5x)^2 + 2(5x)(3) + 3^2 = ${uu(`25x^2 + 30x + 9`)}`),
        m(`${P("(b)")}503^2 = [5(100) + 3]^2 = 25(100)^2 + 30(100) + 9`),
        m(`= 250\\,000 + 3\\,000 + 9 = ${uu(`253\\,009`)}`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\left(\\dfrac{x^2}{4} + \\dfrac{xy}{3} + \\dfrac{y^2}{9}\\right) + \\left(\\dfrac{x^2}{4} - \\dfrac{xy}{3} + \\dfrac{y^2}{9}\\right) = ${uu(`\\dfrac{x^2}{2} + \\dfrac{2y^2}{9}`)}`),
        m(`${P("(b)")}18\\left(\\dfrac{x^2}{2} + \\dfrac{2y^2}{9}\\right)^2 = 18\\left(\\dfrac{x^4}{4} + \\dfrac{2x^2y^2}{9} + \\dfrac{4y^4}{81}\\right)`),
        m(`= ${uu(`\\dfrac{9x^4}{2} + 4x^2y^2 + \\dfrac{8y^4}{9}`)}`),
      ],
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Area of } ABCD = [(2a + 5) + (a - 3)][(a + 3) + (2a - 5)] = (3a + 2)(3a - 2) = ${uu(`9a^2 - 4`)}`),
        m(`${P("(b)")}\\text{Area of } EFGH = (9a^2 - 4) - 2 \\cdot \\dfrac{1}{2}(2a + 5)(2a - 5) - 2 \\cdot \\dfrac{1}{2}(a + 3)(a - 3)`),
        m(`= 9a^2 - 4 - (4a^2 - 25) - (a^2 - 9) = ${uu(`4a^2 + 30`)}`),
        m(`${P("(c)")}\\text{When } a = 8,\\; \\text{Area of } EFGH = 4(8)^2 + 30 = 256 + 30 = ${uu(`286`)}`),
      ],
    }],
  },

  /* ── PAGE 5: Level 2 ── */
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`= [(a - b) + (c + d)][(a - b) - (c + d)]`),
        m(`= (a - b)^2 - (c + d)^2 = (a^2 - 2ab + b^2) - (c^2 + 2cd + d^2)`),
        m(`= ${uu(`a^2 + b^2 - c^2 - d^2 - 2ab - 2cd`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`= (8766 + 10)(8766 - 10) - 1234^2 = (8766^2 - 1234^2) - 100`),
        m(`= (8766 + 1234)(8766 - 1234) - 100`),
        m(`= (10\\,000)(7532) - 100 = 75\\,320\\,000 - 100 = ${uu(`75\\,319\\,900`)}`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\left(m + \\dfrac{1}{m}\\right)^2 = 4^2 \\implies m^2 + 2 + \\dfrac{1}{m^2} = 16 \\implies m^2 + \\dfrac{1}{m^2} = ${uu(`14`)}`),
        m(`${P("(b)")}\\left(m^2 + \\dfrac{1}{m^2}\\right)^2 = 14^2 \\implies m^4 + 2 + \\dfrac{1}{m^4} = 196 \\implies m^4 + \\dfrac{1}{m^4} = ${uu(`194`)}`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(x - y)^2 = 3^2 \\implies x^2 - 2xy + y^2 = 9`),
        m(`x^2 - 2(5) + y^2 = 9 \\implies x^2 + y^2 = ${uu(`19`)}`),
        m(`${P("(b)")}(x + y)^2 = x^2 + y^2 + 2xy = 19 + 2(5) = ${uu(`29`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}[(u + v)(u - v)]^2 = (u^2 - v^2)^2 = ${uu(`u^4 - 2u^2v^2 + v^4`)}`),
        m(`${P("(b)")}(u + v)^2 = u^2 + v^2 + 2uv = 10 + 6 = 16`),
        m(`(u - v)^2 = u^2 + v^2 - 2uv = 10 - 6 = 4`),
        m(`\\therefore\\; u^4 - 2u^2v^2 + v^4 = (u + v)^2(u - v)^2 = 16 \\times 4 = ${uu(`64`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(x^2 + 4)(x^2 - 4) = (x^2)^2 - 4^2 = ${uu(`x^4 - 16`)}`),
        m(`${P("(b)")}104 \\times 12 \\times 8 = (10^2 + 4)(10 + 2)(10 - 2)`),
        m(`= 10^4 - 16 = 10\\,000 - 16 = ${uu(`9984`)}`),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`= (2 - 1)(2 + 1) - (4 - 1)(4 + 1) + (6 - 1)(6 + 1) - (8 - 1)(8 + 1) + \\cdots + (98 - 1)(98 + 1) - (100 - 1)(100 + 1)`),
        m(`= (2^2 - 1^2) - (4^2 - 1^2) + (6^2 - 1^2) - (8^2 - 1^2) + \\cdots + (98^2 - 1^2) - (100^2 - 1^2)`),
        m(`= (2^2 - 4^2) + (6^2 - 8^2) + \\cdots + (98^2 - 100^2)`),
        m(`= (2 + 4)(2 - 4) + (6 + 8)(6 - 8) + \\cdots + (98 + 100)(98 - 100)`),
        m(`= -2(2 + 4 + 6 + 8 + \\cdots + 98 + 100)`),
        m(`= -2\\left[\\dfrac{100}{2}\\left(\\dfrac{100}{2} + 1\\right)\\right] = -2(50 \\times 51) = ${uu(`-5100`)}`),
      ],
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}(p^2 + 2pq + q^2) - (p^2 - 2pq + q^2) = ${uu(`4pq`)}`),
        m(`${P("(b)")}\\text{L.H.S.} = (x^2 + b)(x^2 + c) = x^4 + (b + c)x^2 + bc`),
        m(`\\text{R.H.S.} = x^4 + (b + c)x^2 + \\left(\\dfrac{b}{2} + \\dfrac{c}{2}\\right)^2 - \\left(\\dfrac{b}{2} - \\dfrac{c}{2}\\right)^2 = x^4 + (b + c)x^2 + 4\\left(\\dfrac{b}{2}\\right)\\left(\\dfrac{c}{2}\\right) = x^4 + (b + c)x^2 + bc`),
        m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.},\\quad \\therefore\\; (x^2 + b)(x^2 + c) \\equiv \\left(x^2 + \\dfrac{b + c}{2}\\right)^2 - \\left(\\dfrac{b - c}{2}\\right)^2`),
        t(`**(c)** Let the four positive consecutive odd numbers be $u - 3,\\; u - 1,\\; u + 1,\\; u + 3$ (even $u > 3$).`),
        m(`(u - 3)(u - 1)(u + 1)(u + 3) + 16 = (u^2 - 9)(u^2 - 1) + 16`),
        m(`= \\left[u^2 + \\dfrac{-9 + (-1)}{2}\\right]^2 - \\left[\\dfrac{-9 - (-1)}{2}\\right]^2 + 16`),
        m(`= (u^2 - 5)^2 - (-4)^2 + 16 = (u^2 - 5)^2 - 16 + 16 = ${uu(`(u^2 - 5)^2`)}`),
        t(`Since $u$ is an integer, $(u^2 - 5)^2$ is a perfect square.`),
      ],
    }],
  },
];

/* ── Left-aligned button strip under each question number ── */
const UNDER = {
  q1: [43.4, 259.9, 4, 0.72],
  q2: [43.4, 489.8, 4, 0.72],
  q3: [43.4, 97.0, 4, 0.72],
  q4: [43.4, 338.9, 4, 0.72],
  q5: [43.4, 594.7, 4, 0.72],
  q6: [43.4, 90.1, 4, 0.72],
  q7: [43.4, 294.9, 4, 0.72],
  q8: [43.4, 582.8, 4, 0.72],
  q9: [43.4, 89.0, 4, 0.72],
  q10: [43.4, 410.1, 4, 0.72],
  q11: [43.4, 114.6, 4, 0.72],
  q12: [43.4, 276.9, 4, 0.72],
  q13: [43.4, 474.1, 4, 0.72],
  q14: [43.4, 97.0, 4, 0.72],
  q15: [43.4, 438.8, 4, 0.72],
  q16: [43.4, 96.7, 4, 0.72],
  q17: [43.4, 375.8, 6, 0.72],
  q18: [43.4, 87.8, 6, 0.72]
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
