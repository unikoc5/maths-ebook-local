/**
 * Worked solutions for S1 JM02 (D) Algebraic Equations.
 * Verified against QUE + ANS PDFs (all 24 questions).
 * Diamonds (10): q6, q7, q9, q11, q12, q16, q17, q19, q23, q24.
 * Manim guides (4): q11, q16, q17, q24.
 */

import { m } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  { id: "q1", boxes: [{ bare: true, steps: [m(`6y + 2 = 14`), m(`6y = 12 \\implies y = ${uu(`2`)}`)] }] },
  { id: "q2", boxes: [{ bare: true, steps: [m(`25 - x = 12`), m(`-x = -13 \\implies x = ${uu(`13`)}`)] }] },

  /* ── PAGE 2 ── */
  { id: "q3", boxes: [{ bare: true, steps: [m(`5 + (5 + n) = 12`), m(`10 + n = 12 \\implies n = ${uu(`2`)}`)] }] },
  { id: "q4", boxes: [{ bare: true, steps: [m(`k + 4k = 60`), m(`5k = 60 \\implies k = ${uu(`12`)}`)] }] },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be the number of } \\$20 \\text{ notes; then } (x - 8) \\text{ } \\$50 \\text{ notes.}`),
        m(`20x + 50(x - 8) = 650`),
        m(`70x = 1050 \\implies x = 15`),
        m(`\\therefore\\; ${uu(`\\text{There are } 15 \\text{ } \\$20 \\text{ notes.}`)}`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be the smallest integer; others are } x + 1, x + 2.`),
        m(`x + (x + 1) + (x + 2) = -99`),
        m(`3x = -102 \\implies x = -34`),
        m(`\\therefore\\; ${uu(`\\text{The smallest integer is } -34.`)}`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be the largest even number; others are } x - 2, x - 4.`),
        m(`x + (x - 2) + (x - 4) = 84`),
        m(`3x = 90 \\implies x = 30`),
        m(`\\therefore\\; ${uu(`\\text{The largest number is } 30.`)}`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{1}{2}\\left[\\dfrac{x}{2} + (x - 3)\\right](8) = 108`),
        m(`\\dfrac{x}{2} + x - 3 = 27 \\implies \\dfrac{3x}{2} = 30`),
        m(`x = 20`),
        m(`\\therefore\\; \\text{Upper base} = \\dfrac{20}{2} = ${uu(`10\\text{ cm}`)}`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`2[(x - 4) + 3x] = 32`),
        m(`2(4x - 4) = 32 \\implies 4x - 4 = 16`),
        m(`4x = 20 \\implies x = 5`),
        m(`\\text{Area} = (5 - 4) \\times 3(5) = 1 \\times 15 = ${uu(`15\\text{ cm}^2`)}`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ cm be the side of the smaller square.}`),
        m(`4(x + 3) = 3(4x) \\implies 4x + 12 = 12x`),
        m(`8x = 12 \\implies x = 1.5`),
        m(`\\text{Area of larger square} = (1.5 + 3)^2 = 4.5^2 = ${uu(`20.25\\text{ cm}^2`)}`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ cm be width of } DEFG; \\text{ length} = x + 1, \\text{ side of } \\triangle ABC = x + 2.`),
        m(`2[x + (x + 1)] = 3(x + 2)`),
        m(`4x + 2 = 3x + 6 \\implies x = 4`),
        m(`\\text{Area of } DEFG = 4 \\times (4 + 1) = ${uu(`20\\text{ cm}^2`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Box A} = ${uu(`\\dfrac{5}{6}n`)},\\qquad \\text{Box C} = ${uu(`n - 4`)}`),
        m(`${P("(b)")} (n - 4) - \\dfrac{5}{6}n = 12`),
        m(`${Ph("(b)")}\\times 6:\\; 6n - 24 - 5n = 72 \\implies n = 96`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{There are } 96 \\text{ chocolates in box B.}`)}`),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ km be part B; then } A = \\dfrac{5}{8}x,\\; C = \\dfrac{5}{6}x + 8.`),
        m(`\\dfrac{5}{8}x + x + \\dfrac{5}{6}x + 8 = 67`),
        m(`\\times 24:\\; 15x + 24x + 20x + 192 = 1608 \\implies 59x = 1416 \\implies x = 24`),
        m(`\\therefore\\; A = ${uu(`15\\text{ km}`)},\\; B = ${uu(`24\\text{ km}`)},\\; C = ${uu(`28\\text{ km}`)}`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} \\dfrac{725a}{2} - 200(3a - 10) = 100`),
        m(`${Ph("(a)")} 725a - 1200a + 4000 = 200 \\implies -475a = -3800 \\implies a = ${uu(`8`)}`),
        m(`${P("(b)")}\\text{Original tea} = \\dfrac{725(8)}{2} = ${uu(`2900\\text{ mL}`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Let } x \\text{ cm be each fence: } 16x + 66 = 21x - 99`),
        m(`${Ph("(a)")} 5x = 165 \\implies x = 33 \\implies ${uu(`\\text{33 cm}`)}`),
        m(`${P("(b)")}\\text{Border} = 16(33) + 66 = ${uu(`594\\text{ cm}`)}`),
      ],
    }],
  },

  /* ── PAGE 6 (Level 2) ── */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ km/h be Carol's speed; Peter's speed} = (x + 8)\\text{ km/h.}`),
        m(`\\text{Peter drives } 2\\text{ h},\\; \\text{Carol drives } 1.5\\text{ h}:\\quad 2(x + 8) + 1.5x = 268`),
        m(`3.5x + 16 = 268 \\implies 3.5x = 252 \\implies x = 72`),
        m(`\\therefore\\; ${uu(`\\text{Carol's speed is } 72\\text{ km/h.}`)}`),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ km be the distance from } A \\text{ to } B.`),
        m(`\\dfrac{x}{50} - \\dfrac{x}{60} = \\dfrac{48}{60}`),
        m(`\\times 300:\\; 6x - 5x = 240 \\implies x = 240`),
        m(`\\text{Time at } 80\\text{ km/h} = \\dfrac{240}{80} = ${uu(`3\\text{ hours}`)}`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } n \\text{ be candies in each box: } \\dfrac{n}{18} + \\dfrac{n}{15} = 11`),
        m(`\\times 90:\\; 5n + 6n = 990 \\implies 11n = 990 \\implies n = 90`),
        m(`\\therefore\\; ${uu(`\\text{Each box has } 90 \\text{ candies.}`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be Tina's age now. Four years ago: } x - 4 \\text{ and } 42.`),
        m(`6(x - 4) + 4 = 46 \\implies 6(x - 4) = 42`),
        m(`x - 4 = 7 \\implies x = 11`),
        m(`\\therefore\\; ${uu(`\\text{Tina is } 11 \\text{ years old now.}`)}`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let Ken have } x \\text{ cards; Tom has } (x + 80).`),
        m(`(x + 80) - 100 = 0.6(x + 100)`),
        m(`x - 20 = 0.6x + 60 \\implies 0.4x = 80 \\implies x = 200`),
        m(`\\text{Total} = 200 + 280 = ${uu(`480`)}`),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} V = 2x + 3(x - 5) + 5(x + 4) = ${uu(`10x + 5`)}`),
        m(`${P("(b)")} 10x + 5 = 45 \\implies x = 4`),
        m(`${Ph("(b)")}\\text{Then } \\$3 \\text{ stamps} = 4 - 5 = -1 < 0 \\text{ (impossible).}`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{No, it is not possible.}`)}`),
      ],
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } B = 28 - A:\\quad \\dfrac{1}{2}A + \\dfrac{1}{4}(28 - A) = -2`),
        m(`\\times 4:\\; 2A + 28 - A = -8 \\implies A = -36`),
        m(`B = 28 - (-36) = 64 \\implies ${uu(`A = -36,\\; B = 64`)}`),
      ],
    }],
  },
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 3(30) - 2 = ${uu(`88`)}`),
        m(`${P("(b)")} 3k - 2 = 70 \\implies 3k = 72 \\implies k = 24 \\text{ (24th figure)}`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{Agree with Alvin.}`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{(i) Silver} = ${uu(`\\tfrac{a}{3}`)},\\qquad \\text{(ii) Gold} = 6(\\tfrac{a}{3}) - 5 = ${uu(`2a - 5`)}`),
        m(`${P("(b)")} 5a + 6(\\tfrac{a}{3}) + 7(2a - 5) = 280 \\implies 21a = 315 \\implies a = 15`),
        m(`${Ph("(b)")}\\text{Gold} = 2(15) - 5 = 25,\\; 25 \\times 7 = 175\\text{ g} > 170\\text{ g} \\implies ${uu(`\\text{Yes}`)}`),
      ],
    }],
  },
];

const UNDER = {
  // p1
  q1: [20, 562, 4, 0.72], q2: [20, 686, 4, 0.72],
  // p2
  q3: [20, 80, 4, 0.72], q4: [20, 240, 4, 0.72],
  q5: [20, 414, 4, 0.72], q6: [20, 646, 5, 0.72],
  // p3
  q7: [20, 82, 5, 0.72], q8: [20, 294, 4, 0.72],
  q9: [20, 538, 5, 0.72],
  // p4
  q10: [20, 82, 4, 0.72], q11: [16, 350, 6, 0.72],
  q12: [20, 558, 5, 0.72],
  // p5
  q13: [20, 90, 4, 0.72], q14: [20, 356, 4, 0.72],
  q15: [20, 586, 4, 0.72],
  // p6
  q16: [16, 122, 6, 0.72], q17: [16, 362, 6, 0.72],
  q18: [20, 598, 4, 0.72],
  // p7
  q19: [20, 80, 5, 0.72], q20: [20, 326, 4, 0.72],
  q21: [20, 552, 4, 0.72],
  // p8
  q22: [20, 90, 4, 0.72], q23: [20, 260, 5, 0.72],
  q24: [16, 530, 6, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
