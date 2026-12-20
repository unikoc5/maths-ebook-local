/**
 * Worked solutions for S1 JM02 (A) Algebraic Expressions.
 * Verified against QUE + ANS PDFs (all 40 questions).
 * Diamonds (11): q10, q11, q15, q18, q20, q21, q23, q29, q33, q36, q40.
 * Manim guides (4): q11, q20, q33, q40.
 */

import { m, t, pin, align } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  { id: "q1", boxes: [{ bare: true, steps: [m(`7x + y^2`)] }] },
  { id: "q2", boxes: [{ bare: true, steps: [m(`3ab - 4`)] }] },
  { id: "q3", boxes: [{ bare: true, steps: [m(`\\dfrac{u - t}{v^3}`)] }] },
  { id: "q4", boxes: [{ bare: true, steps: [m(`\\dfrac{w}{y^x} + z`)] }] },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** Add $m$ to $8$.`),
        t(`**(b)** Multiply the square of $n$ by $23$.`),
        t(`**(c)** Divide $r$ by $2$, and then subtract $4$ from the quotient.`),
        t(`**(d)** Add $6$ to $s$, and then divide the sum by $11$.`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  { id: "q6", boxes: [{ bare: true, steps: [m(`= 5a`)] }] },
  { id: "q7", boxes: [{ bare: true, steps: [m(`= m + 3n`)] }] },
  { id: "q8", boxes: [{ bare: true, steps: [m(`= 9w^2 + 2w`)] }] },
  { id: "q9", boxes: [{ bare: true, steps: [m(`= 5u^2 - 8u`)] }] },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`= (3 \\times 2 \\times 3) \\times (b \\times b \\times b^2)`),
        m(`= ${uu(`18b^4`)}`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`= a \\times \\dfrac{1}{b} \\times c`),
        m(`= ${uu(`\\dfrac{ac}{b}`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`= 15x - 3 \\times 5x`),
        m(`= 15x - 15x = ${uu(`0`)}`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`= 4d^2 e + 5d^2 e`),
        m(`= ${uu(`9d^2 e`)}`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\dfrac{6q^9}{4q^3} = ${uu(`\\dfrac{3q^6}{2}`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`= 2uw^2 - 7u^2 w + 6uw^2`),
        m(`= ${uu(`8uw^2 - 7u^2 w`)}`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} ${uu(`(75 - 3y)\\text{ kg}`)}`),
        m(`${P("(b)")} 75 + (75 - 3y) = ${uu(`(150 - 3y)\\text{ kg}`)}`),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Weight of Janis} = \\left(\\dfrac{4x}{2} + t\\right)\\text{ kg} = ${uu(`(2x + t)\\text{ kg}`)}`),
        m(`${P("(b)")}\\text{Total weight} = [4x + (2x + t)]\\text{ kg} = ${uu(`(6x + t)\\text{ kg}`)}`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Length} = (3w - 2)\\text{ cm}`),
        m(`\\text{Area} = (3w - 2) \\times w = ${uu(`(3w^2 - 2w)\\text{ cm}^2`)}`),
      ],
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Distance walked} = (15x + 20y)\\text{ m}`),
        m(`\\text{Remaining distance} = ${uu(`(750 - 15x - 20y)\\text{ m}`)}`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Time from } P \\text{ to } Q = (3 - y)\\text{ hours}`),
        m(`\\text{Total distance} = ${uu(`[x(3 - y) + 64y]\\text{ km}`)}`),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Area} = \\dfrac{1}{2} \\times (x + 3x) \\times y`),
        m(`= \\dfrac{1}{2} \\times 4x \\times y = ${uu(`2xy`)}`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Perimeter} = 2 \\times (a + b)\\text{ cm} = ${uu(`2(a + b)\\text{ cm}`)}`),
        m(`${P("(b)")}\\text{The required formula is } ${uu(`P = 2(a + b)`)}.`),
      ],
    }],
  },
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Perimeter} = (a + a + a)\\text{ cm} = 3a\\text{ cm} \\implies ${uu(`P = 3a`)}`),
        m(`${P("(b)")}\\text{Area} = \\dfrac{1}{2} \\times a \\times h\\text{ cm}^2 = \\dfrac{1}{2}ah\\text{ cm}^2 \\implies ${uu(`A = \\dfrac{1}{2}ah`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        pin(62, 592, 285, 616, `$${P("(a)")}\\text{When } y = 6,$`, { left: true }),
        pin(86, 618, 285, 646, `$x = 2 + 3(6) = ${uu(`20`)}$`, { left: true }),
        pin(315, 592, 545, 616, `$${P("(b)")}\\text{When } r = 4,$`, { left: true }),
        pin(339, 618, 545, 650, `$V = \\dfrac{9}{2}(4)^2 = ${uu(`72`)}$`, { left: true }),
        pin(62, 694, 290, 718, `$${P("(c)")}\\text{When } C = 10, D = 1,$`, { left: true }),
        pin(86, 720, 285, 756, `$B = \\dfrac{10}{2} + 1 = ${uu(`6`)}$`, { left: true }),
        pin(315, 694, 545, 718, `$${P("(d)")}\\text{When } x = 8, y = 6,$`, { left: true }),
        pin(339, 720, 545, 756, `$z = \\dfrac{3(8)}{6} = ${uu(`4`)}$`, { left: true }),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}${uu(`P = 2(x + y)`)},\\quad ${uu(`A = xh`)}`),
        m(`${P("(b)")}\\text{Perimeter} = 2(6 + 5) = ${uu(`22\\text{ cm}`)},\\quad \\text{Area} = (6)(4) = ${uu(`24\\text{ cm}^2`)}`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Formula: } ${uu(`V = a^3`)}`),
        m(`\\text{When } a = 9,\\quad V = 9^3 = ${uu(`729\\text{ cm}^3`)}`),
      ],
    }],
  },
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{When } h = 24,\\quad P = 12 \\times 24 = 288`),
        m(`\\therefore\\; ${uu(`\\text{There are } 288 \\text{ chocolate balls.}`)}`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{When } m = 270,\\quad C = 20 + 0.2(270) = 20 + 54 = 74`),
        m(`\\therefore\\; ${uu(`\\text{The service charge is } \\$74.`)}`),
      ],
    }],
  },
  {
    id: "q29",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} y = 3x - (15 - x) \\implies ${uu(`y = 4x - 15`)}`),
        m(`${P("(b)")} \\text{When } x = 9,\\quad y = 4(9) - 15 = ${uu(`21\\text{ marks}`)}`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q30",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Price per kg} = ${uu(`\\$\\dfrac{56x + 48y}{x + y}`)}`),
      ],
    }],
  },
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Father's age} = 3 + 4(x - y) + y = ${uu(`4x - 3y + 3`)}`),
      ],
    }],
  },
  {
    id: "q32",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Length} = \\dfrac{P}{2} - x`),
        m(`\\text{Area} = ${uu(`x\\left(\\dfrac{P}{2} - x\\right)`)}`),
      ],
    }],
  },
  {
    id: "q33",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Radius } r = \\left(\\dfrac{P}{\\pi + 2}\\right)\\text{ cm}`),
        m(`\\text{Area} = \\dfrac{1}{2}\\pi r^2 = \\dfrac{1}{2}\\pi\\left(\\dfrac{P}{\\pi + 2}\\right)^2 = ${uu(`\\dfrac{\\pi P^2}{2(\\pi + 2)^2}\\text{ cm}^2`)}`),
      ],
    }],
  },
  {
    id: "q34",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{The 3rd (middle) integer} = \\dfrac{S}{5}`),
        m(`\\text{The largest integer} = ${uu(`\\dfrac{S}{5} + 2`)}`),
      ],
    }],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Area of square} = \\dfrac{1}{2} d \\times d = ${uu(`\\dfrac{d^2}{2}\\text{ cm}^2`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} ${uu(`A = x^2 - 16`)}`),
        m(`${P("(b)")} \\text{When } x = 8,\\quad A = 8^2 - 16 = ${uu(`48\\text{ cm}^2`)}`),
      ],
    }],
  },
  {
    id: "q37",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Plan A: } F = 50 + 2m,\\quad \\text{Plan B: } F = 100 + m,\\quad \\text{Plan C: } F = 150 + 0.8m`),
        m(`${P("(b)")}\\text{(i) } ${uu(`\\text{Plan A}`)}\\qquad\\text{(ii) } ${uu(`\\text{Plan C}`)} \\;(A: \\$490,\\; B: \\$270,\\; C: \\$246)`),
      ],
    }],
  },
  {
    id: "q38",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} C = (20000 + 900n) + 700n + 400n = ${uu(`20000 + 2000n`)}`),
        m(`${P("(b)")} \\text{Fee per student} = \\dfrac{20000 + 2000(80)}{80} = ${uu(`\\$2250`)}`),
      ],
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q39",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Position} = [5x + (-5y)]\\text{ km} = ${uu(`(5x - 5y)\\text{ km}`)}`),
        m(`${P("(b)")} y = 4 - 0.5 - 1.5 = 2 \\implies 5(1.5) - 5(2) = -2.5`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{Jenny was } 2.5\\text{ km to the north of her home.}`)}`),
      ],
    }],
  },
  {
    id: "q40",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Ceiling + 4 walls} = (4a \\times 3a + 4a \\times 3 \\times 2 + 3a \\times 3 \\times 2)\\text{ m}^2`),
        m(`${Ph("(a)")}= (12a^2 + 24a + 18a)\\text{ m}^2 = (12a^2 + 42a)\\text{ m}^2`),
        m(`${Ph("(a)")}\\text{Window + door} = \\left(\\dfrac{a}{2} + \\dfrac{7a}{2}\\right)\\text{ m}^2 = 4a\\text{ m}^2`),
        m(`${Ph("(a)")}\\text{Total painted area} = (12a^2 + 42a - 4a)\\text{ m}^2 = ${uu(`(12a^2 + 38a)\\text{ m}^2`)}`),
        m(`${P("(b)")}\\text{When } a = 2,\\quad \\text{area} = 12(2)^2 + 38(2) = 48 + 76 = 124\\text{ m}^2`),
        m(`${Ph("(b)")}\\text{Cost} = \\$50 \\times 124 = \\$6200 \\le \\$6500`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{Yes, Kevin can paint his bedroom for not more than } \\$6500.`)}`),
      ],
    }],
  },
];

// Clean left-side button stacks below each question number (ctlScale 0.72).
// [x, y, rows, scale]
const UNDER = {
  // p1 (2-col)
  q1: [10, 456, 2, 0.72], q2: [294, 459, 2, 0.72],
  q3: [10, 528, 2, 0.72], q4: [294, 531, 2, 0.72],
  q5: [12, 626, 4, 0.72],
  // p2 (2-col)
  q6: [12, 319, 2, 0.72], q7: [302, 323, 2, 0.72],
  q8: [12, 395, 2, 0.72], q9: [302, 398, 2, 0.72],
  q10: [12, 476, 3, 0.72], q11: [302, 475, 3, 0.72],
  q12: [12, 576, 2, 0.72], q13: [302, 580, 2, 0.72],
  q14: [12, 694, 2, 0.72], q15: [302, 696, 3, 0.72],
  // p3
  q16: [20, 105, 4, 0.72], q17: [20, 200, 4, 0.72],
  q18: [18, 330, 5, 0.72], q19: [20, 435, 4, 0.72],
  q20: [14, 546, 3, 0.72], q21: [18, 660, 5, 0.72],
  // p4
  q22: [20, 226, 4, 0.72], q23: [20, 368, 5, 0.72],
  q24: [20, 540, 4, 0.72],
  // p5
  q25: [22, 100, 4, 0.72], q26: [22, 224, 4, 0.72],
  q27: [22, 332, 4, 0.72], q28: [22, 440, 4, 0.72],
  q29: [20, 608, 5, 0.72],
  // p6
  q30: [20, 118, 4, 0.72], q31: [20, 228, 4, 0.72],
  q32: [20, 340, 4, 0.72], q33: [14, 458, 3, 0.72],
  q34: [20, 606, 4, 0.72], q35: [20, 726, 2, 0.72],
  // p7
  q36: [20, 100, 5, 0.72], q37: [20, 280, 4, 0.72],
  q38: [20, 592, 4, 0.72],
  // p8
  q39: [20, 98, 4, 0.72], q40: [16, 348, 6, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
