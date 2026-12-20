/**
 * Worked solutions for S1 JM02 (B) Algebraic Expressions.
 * Verified against QUE + ANS PDFs (all 24 questions).
 * ANS PDF note:
 *   - Q20(b) asks for 5 terms of b_n (ANS printed 6, including 140) -> fixed to 5 terms.
 *   - Q20(c) asks for 4 terms of c_n (ANS printed 5, including 38) -> fixed to 4 terms.
 * Diamonds (10): q2, q7, q9, q10, q13, q14, q18, q19, q23, q24.
 * Manim guides (4): q7, q18, q23, q24.
 */

import { m, t, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $2, 4, 6, 8, 10, \\dots$ — Sequence of even numbers.`),
        t(`**(b)** $1, 3, 5, 7, 9, \\dots$ — Sequence of odd numbers.`),
        t(`**(c)** $3, 9, 27, 81, 243, \\dots$ — Sequence of powers of $3$.`),
        t(`**(d)** $1, 4, 9, 16, 25, \\dots$ — Sequence of square numbers.`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        pin(60, 562, 275, 586, `$${P("(a)")}\\text{Each term} = \\text{prev} - 4$`, { left: true }),
        pin(82, 588, 285, 616, `$T_5 = 8 - 4 = ${uu(`4`)},\\quad T_6 = 4 - 4 = ${uu(`0`)}$`, { left: true }),
        pin(310, 562, 545, 586, `$${P("(b)")}\\text{Each term} = \\text{prev} \\times 3$`, { left: true }),
        pin(332, 588, 545, 616, `$T_5 = ${uu(`162`)},\\quad T_6 = ${uu(`486`)}$`, { left: true }),
        pin(60, 672, 285, 702, `$${P("(c)")}\\text{Each term} = \\text{prev} + \\dfrac{3}{11}$`, { left: true }),
        pin(82, 706, 285, 742, `$T_5 = ${uu(`\\dfrac{14}{11}`)},\\quad T_6 = ${uu(`\\dfrac{17}{11}`)}$`, { left: true }),
        pin(310, 672, 545, 696, `$${P("(d)")}\\text{Each term} = \\text{prev} \\div 3$`, { left: true }),
        pin(332, 700, 545, 738, `$T_5 = ${uu(`1`)},\\quad T_6 = ${uu(`\\dfrac{1}{3}`)}$`, { left: true }),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        pin(60, 108, 280, 136, `$${P("(a)")} T_6 = ${uu(`7`)},\\quad T_7 = ${uu(`8`)}$`, { left: true }),
        pin(315, 108, 545, 136, `$${P("(b)")} T_6 = ${uu(`-64`)},\\quad T_7 = ${uu(`-128`)}$`, { left: true }),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Dots in 17th figure} = 3(17) = ${uu(`51`)}`),
        m(`${P("(b)")}\\text{No. The dots are multiples of } 3,\\text{ but } 37 \\text{ is not a multiple of } 3.`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Dots in 31st figure} = 2(31) - 1 = ${uu(`61`)}`),
        m(`${P("(b)")}\\text{Yes. } 2n - 1 = 97 \\implies n = 49 \\text{ (the 49th figure has } 97 \\text{ dots).}`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Sequence: } 3,\\; 6,\\; 10,\\; \\dots \\quad (+3,\\; +4,\\; +5)`),
        m(`\\text{4th term} = 10 + 5 = ${uu(`15`)}`),
      ],
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Sequence: } 5,\\; 11,\\; 18,\\; \\dots \\quad (+6,\\; +7,\\; +8,\\; +9,\\; +10)`),
        m(`T_4 = 18 + 8 = 26,\\quad T_5 = 26 + 9 = 35`),
        m(`T_6 = 35 + 10 = ${uu(`45`)}`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`T_6 = \\dfrac{6 - 2}{6 + 3} = ${uu(`\\dfrac{4}{9}`)},\\qquad T_8 = \\dfrac{8 - 2}{8 + 3} = ${uu(`\\dfrac{6}{11}`)}`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} T_1 = \\dfrac{1}{3(1)-1} = \\dfrac{1}{2},\\quad T_2 = \\dfrac{1}{3(2)-1} = \\dfrac{1}{5},\\quad T_3 = \\dfrac{1}{3(3)-1} = \\dfrac{1}{8}`),
        m(`${P("(b)")} T_1 + T_2 + T_3 = \\dfrac{1}{2} + \\dfrac{1}{5} + \\dfrac{1}{8} = \\dfrac{20 + 8 + 5}{40} = \\dfrac{33}{40}`),
        m(`${Ph("(b)")}\\because\\; \\dfrac{33}{40} > \\dfrac{32}{40} = \\dfrac{4}{5},\\quad \\therefore\\; ${uu(`\\text{Agree with Peter.}`)}`),
      ],
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Dots in 10th figure} = 5(10) + 1 = ${uu(`51`)}`),
        m(`${P("(b)")}\\text{Dots in 12th figure} = 5(12) + 1 = 61 > 60`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{Disagree with Amy.}`)}`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{When } n = 300, d = 20,\\quad m = 27(300)(20) = ${uu(`162\\,000`)}`),
        m(`${P("(b)")}\\text{When } n = 400, d = 15,\\quad m = 27(400)(15) = 162\\,000 \\implies ${uu(`\\text{Agree with Simon.}`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} S = 7000 + 550(15) = ${uu(`\\$15\\,250`)}`),
        m(`${P("(b)")}\\text{Basic} = 7000 + 550(32) = \\$24\\,600,\\quad \\text{Bonus} = 300(32 - 20) = \\$3600`),
        m(`${Ph("(b)")}\\text{Total} = \\$24\\,600 + \\$3600 = \\$28\\,200 < \\$30\\,000 \\implies ${uu(`\\text{Disagree.}`)}`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} ${uu(`P = 5.5x + 5y`)}`),
        m(`${P("(b)")}\\text{When } x = 12, y = 7,\\quad P = 5.5(12) + 5(7) = 66 + 35 = 101 > 100`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{No, John does not have enough money.}`)}`),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} ${uu(`S = 100 + 20c - 10w`)}`),
        m(`${P("(b)")}\\text{Amy: } 100 + 20(10) - 10(6) = 240`),
        m(`${Ph("(b)")}\\text{Fred: } 100 + 20(8) - 10(1) = 250 > 240 \\implies ${uu(`\\text{Fred got a higher score.}`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} a_5 \\times a_6 = \\left(1 + \\dfrac{1}{5}\\right)\\left(1 + \\dfrac{1}{6}\\right) = \\dfrac{6}{5} \\times \\dfrac{7}{6} = ${uu(`\\dfrac{7}{5}`)}`),
        m(`${P("(b)")} a_n = \\dfrac{n+1}{n} \\implies \\dfrac{2}{1} \\times \\dfrac{3}{2} \\times \\dfrac{4}{3} \\times \\dots \\times \\dfrac{11}{10} = ${uu(`11`)}`),
      ],
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} n = 10:\\quad S_{10} = \\dfrac{1}{3}(10)[4(10^2) - 1] = \\dfrac{1}{3}(10)(399) = ${uu(`1330`)}`),
        m(`${P("(b)")} n = 20:\\quad S_{20} = \\dfrac{1}{3}(20)[4(20^2) - 1] = \\dfrac{1}{3}(20)(1599) = 10\\,660`),
        m(`${Ph("(b)")} 21^2 + 23^2 + \\dots + 39^2 = 10\\,660 - 1330 = ${uu(`9330`)}`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Divide by } 3:\\quad ${uu(`1 + 2 + 3 + \\dots + n = \\dfrac{n(n+1)}{2}`)}`),
        m(`${P("(b)")}\\text{(i) } \\dfrac{200(201)}{2} - \\dfrac{100(101)}{2} = 20\\,100 - 5050 = ${uu(`15\\,050`)}`),
        m(`${Ph("(b)")}\\text{(ii) } 5(101 + 102 + \\dots + 200) = 5 \\times 15\\,050 = ${uu(`75\\,250`)}`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{2nd term} = ${uu(`a + d`)},\\qquad \\text{3rd term} = ${uu(`a + 2d`)}`),
        m(`${P("(b)")}\\text{(i) } S = \\dfrac{10}{2}[2(-5) + 9(4)] = 5(26) = ${uu(`130`)}`),
        m(`${Ph("(b)")}\\text{(ii) } S = \\dfrac{10}{2}[2(3) + 9(-2)] = 5(-12) = ${uu(`-60`)}`),
        m(`${P("(c)")}\\text{Even numbers } 2,4,6,\\dots \\text{ have } a=2, d=2:`),
        m(`${Ph("(c)")} E = \\dfrac{n}{2}[2(2) + (n - 1)(2)] = \\dfrac{n}{2}(2n + 2) = ${uu(`n(n + 1)`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} ${uu(`a_n = n`)}`),
        m(`${P("(b)")} b_n = 1 + 6(n - 1) = ${uu(`6n - 5`)}`),
        m(`${P("(c)")} c_n = a_n \\times b_n = ${uu(`n(6n - 5)`)}`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} a_n: ${uu(`2,\\; 12,\\; 36,\\; 80,\\; 150,\\; 252,\\; 392`)}`),
        m(`${P("(b)")} b_n\\;\\text{(first 5)}: ${uu(`10,\\; 24,\\; 44,\\; 70,\\; 102`)}`),
        m(`${P("(c)")} c_n\\;\\text{(first 4)}: ${uu(`14,\\; 20,\\; 26,\\; 32`)}`),
        m(`${P("(d)")} d_n\\;\\text{(first 3)}: ${uu(`6,\\; 6,\\; 6`)}`),
        t(`**(e)** After 3 successive differences, the sequence becomes a constant ($6$).`),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        m(`f_n: ${uu(`0,\\; 1,\\; 1,\\; 2,\\; 3,\\; 5,\\; \\dots`)}`),
        t(`The sequence $f_n$ keeps the same Fibonacci recurrence relation $f_{n+2} = f_{n+1} + f_n$.`),
      ],
    }],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} a_n: ${uu(`1,\\; 5,\\; 7,\\; 17,\\; 31,\\; 65,\\; 127,\\; 257,\\; 511,\\; 1025`)}`),
        m(`${P("(b)")} b_n: ${uu(`1,\\; 5,\\; 7,\\; 17,\\; 31,\\; 65,\\; 127,\\; 257,\\; 511,\\; 1025`)}`),
        m(`${P("(b)")}\\text{The first 10 terms match, so } a_n \\text{ and } b_n \\text{ are likely the same sequence.}`),
      ],
    }],
  },

  /* ── PAGE 8 (Challenge) ── */
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`T_n = -\\dfrac{n + 1}{n}`),
        m(`T_1 \\times T_2 \\times T_3 \\times \\dots \\times T_{1999}`),
        m(`= (-2) \\times \\left(-\\dfrac{3}{2}\\right) \\times \\left(-\\dfrac{4}{3}\\right) \\times \\dots \\times \\left(-\\dfrac{2000}{1999}\\right)`),
        m(`\\text{There are } 1999 \\text{ (odd) negative factors, so the sign is } (-).`),
        m(`= -\\dfrac{\\cancel{2} \\cdot \\cancel{3} \\cdots \\cancel{1999} \\cdot 2000}{1 \\cdot \\cancel{2} \\cdot \\cancel{3} \\cdots \\cancel{1999}} = ${uu(`-2000`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Differences: } +7,\\; +10,\\; +13,\\; \\dots \\implies \\text{add } (3n + 4) \\text{ to the } n\\text{th figure.}`),
        m(`${Ph("(a)")}\\text{5th figure} = 34 + [3(4) + 4] = 34 + 16 = ${uu(`50`)}`),
        m(`${P("(b)")}\\text{6th figure} = 50 + [3(5) + 4] = 50 + 19 = 69\\text{ (odd)}`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{Agree with the student.}`)}`),
      ],
    }],
  },
];

const UNDER = {
  // p1
  q1: [20, 410, 4, 0.72], q2: [20, 538, 5, 0.72],
  // p2
  q3: [20, 82, 4, 0.72], q4: [20, 200, 4, 0.72],
  q5: [20, 364, 4, 0.72], q6: [20, 542, 4, 0.72],
  q7: [16, 662, 6, 0.72],
  // p3
  q8: [20, 98, 4, 0.72], q9: [20, 268, 5, 0.72],
  q10: [20, 502, 5, 0.72],
  // p4
  q11: [20, 132, 4, 0.72], q12: [20, 384, 4, 0.72],
  q13: [20, 612, 5, 0.72],
  // p5
  q14: [20, 86, 5, 0.72], q15: [20, 344, 4, 0.72],
  q16: [20, 562, 4, 0.72],
  // p6
  q17: [20, 90, 4, 0.72], q18: [16, 368, 6, 0.72],
  // p7
  q19: [20, 90, 5, 0.72], q20: [20, 286, 4, 0.72],
  q21: [20, 524, 4, 0.72], q22: [20, 668, 4, 0.72],
  // p8
  q23: [16, 104, 6, 0.72], q24: [16, 356, 6, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
