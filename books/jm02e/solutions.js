/**
 * Worked solutions for S1 JM02 (E) Algebraic Equations.
 * Verified against QUE + ANS PDFs (all 20 questions).
 * ANS PDF note: Q18(c) typo "-2.5 / -0.4" -> corrected to "-25 / -0.4 = 62.5".
 * Diamonds (10): q3, q5, q7, q8, q11, q13, q14, q17, q19, q20.
 * Manim guides (4): q5, q13, q17, q20.
 */

import { m } from "../../engine/authoring.js";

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
        m(`\\text{Let } n \\text{ be biscuits in the bag: } \\dfrac{n}{12} - \\dfrac{n}{15} = 2`),
        m(`\\times 60:\\; 5n - 4n = 120 \\implies n = 120`),
        m(`\\therefore\\; ${uu(`\\text{There are } 120 \\text{ biscuits in the bag.}`)}`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ m be the distance: } \\dfrac{x}{1} - \\dfrac{x}{1.5} = 200`),
        m(`x - \\dfrac{2}{3}x = 200 \\implies \\dfrac{1}{3}x = 200 \\implies x = 600`),
        m(`\\therefore\\; ${uu(`\\text{The distance is } 600\\text{ m.}`)}`),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be the larger multiple of } 3;\\text{ smaller} = x - 24.`),
        m(`\\dfrac{x}{3} + \\dfrac{x - 24}{3} = 26 \\implies 2x - 24 = 78`),
        m(`2x = 102 \\implies x = 51`),
        m(`\\therefore\\; ${uu(`\\text{The larger multiple of } 3 \\text{ is } 51.`)}`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let Frank have } x \\text{ pens; Ethan has } 5x.`),
        m(`5x - 14 = x + 14 \\implies 4x = 28 \\implies x = 7`),
        m(`\\text{Total} = 7 + 5(7) = ${uu(`42`)}`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be tens digit; units digit} = 10 - x.`),
        m(`[10x + (10 - x)] + 18 = 10(10 - x) + x`),
        m(`9x + 28 = 100 - 9x \\implies 18x = 72 \\implies x = 4`),
        m(`\\text{Units digit} = 10 - 4 = 6 \\implies ${uu(`\\text{The number is } 46.`)}`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } \\$x \\text{ be price of } P;\\; Q = \\$(x - 740).`),
        m(`50(x - 740) = \\dfrac{3}{4}(50x + 3000) \\implies 200x - 148\\,000 = 150x + 9000`),
        m(`50x = 157\\,000 \\implies x = 3140`),
        m(`\\text{Total money} = 50(3140) + 3000 = ${uu(`\\$160\\,000`)}`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Alice} = ${uu(`\\$(x + 400)`)},\\qquad \\text{Carman} = ${uu(`\\$\\left(\\dfrac{1}{3}x + 1200\\right)`)}`),
        m(`${P("(b)")} x + \\left(\\dfrac{1}{3}x + 1200\\right) = 1.5(x + 400)`),
        m(`${Ph("(b)")}\\times 6:\\; 6x + 2x + 7200 = 9x + 3600 \\implies x = 3600`),
        m(`${Ph("(b)")}\\text{Total} = 3600 + 4000 + 2400 = ${uu(`\\$10\\,000`)}`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Let father's 2019 age} = n;\\text{ Mary} = \\dfrac{n}{6}.`),
        m(`${Ph("(a)")} \\dfrac{n}{6} - 1 = \\dfrac{1}{7}(n - 1) \\implies 7n - 42 = 6n - 6 \\implies n = 36`),
        m(`${Ph("(a)")}\\therefore\\; ${uu(`\\text{Mary: } 6,\\; \\text{Father: } 36`)} \\text{ (in 2019)}`),
        m(`${P("(b)")} 6 + k = \\dfrac{1}{4}(36 + k) \\implies 24 + 4k = 36 + k \\implies k = 4 \\implies \\text{Year} = ${uu(`2023`)}`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Rates: } A = \\dfrac{10}{4} = \\dfrac{5}{2}\\text{ cm/min},\\quad B = \\dfrac{10}{3}\\text{ cm/min}`),
        m(`10 - \\dfrac{5}{2}x = 2\\left(10 - \\dfrac{10}{3}x\\right) \\implies \\left(\\dfrac{20}{3} - \\dfrac{5}{2}\\right)x = 10`),
        m(`\\dfrac{25}{6}x = 10 \\implies x = 2.4 \\implies ${uu(`\\text{After } 2.4\\text{ minutes}`)}`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 6\\left(\\dfrac{5}{7}p\\right) + 5p = 39 \\implies 30p + 35p = 273 \\implies p = ${uu(`\\$4.2`)}`),
        m(`${P("(b)")}\\text{Pear} = 4.2 + 0.8 = \\$5;\\quad \\dfrac{100 - 39}{5} = 12.2 \\implies ${uu(`12\\text{ extra pears}`)}`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 6m - 320 = 4m + 184 \\implies 2m = 504 \\implies m = ${uu(`\\$252`)}`),
        m(`${P("(b)")}\\text{Macy} = \\text{Leo} = 6(252) - 320 = \\$1192`),
        m(`${Ph("(b)")}\\text{Total} = 1192 + 1192 + 252 = \\$2636 > \\$2500 \\implies ${uu(`\\text{Yes}`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 5k + 3 = 63 \\implies k = 12 \\implies ${uu(`\\text{Yes (12th figure)}`)}`),
        m(`${P("(b)")} 5m + 3 = 82 \\implies m = 15.8 \\notin \\mathbb{Z}^+ \\implies ${uu(`\\text{No}`)}`),
      ],
    }],
  },

  /* ── PAGE 5 (Level 2) ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Area}(A) = 8x,\\; \\text{Area}(C) = \\text{Area}(D) = \\dfrac{5(x - 6)}{2}`),
        m(`${Ph("(a)")} 5 \\cdot \\dfrac{5(x - 6)}{2} + 3 = 8x \\implies 9x = 144 \\implies x = ${uu(`16`)}`),
        m(`${P("(b)")} 16(8) = \\dfrac{1}{2}[6 + (16 - y)](8) + 2(25) + \\dfrac{3y}{2}`),
        m(`${Ph("(b)")} 256 = 176 - 8y + 100 + 3y \\implies 5y = 20 \\implies y = ${uu(`4`)}`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let small square side} = x\\text{ cm};\\; \\text{large square side} = \\dfrac{3x}{2}\\text{ cm}.`),
        m(`\\text{Total perimeters} = 3(4x) + 2\\left(4 \\cdot \\dfrac{3x}{2}\\right) = 24x`),
        m(`\\text{Outer perimeter} = 2\\left[3x + \\left(x + \\dfrac{3x}{2}\\right)\\right] = 11x`),
        m(`24x = 11x + 52 \\implies 13x = 52 \\implies x = 4`),
        m(`\\text{Dimensions: } 3(4) \\times \\left(4 + 6\\right) = ${uu(`12\\text{ cm} \\times 10\\text{ cm}`)}`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{4}{3}\\left\\{\\dfrac{1}{2}\\left[\\dfrac{2}{3}x + 6\\right] + 12\\right\\} = x`),
        m(`\\dfrac{4}{3}\\left(\\dfrac{1}{3}x + 15\\right) = x \\implies \\dfrac{4}{9}x + 20 = x`),
        m(`\\dfrac{5}{9}x = 20 \\implies x = 36 \\implies ${uu(`\\text{36 staff originally}`)}`),
      ],
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 5x - 2 - 3(18 - x) = 80 \\implies 8x = 136 \\implies x = ${uu(`17`)}`),
        m(`${P("(b)")} 5y - 3(20 - y) = 0 \\implies 8y = 60 \\implies y = 7.5 \\notin \\mathbb{Z}`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{No, it is impossible.}`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} (x + y) + (y + z) + (x + z) = 83 + 121 + 138 = 342`),
        m(`${Ph("(a)")} 2(x + y + z) = 342 \\implies x + y + z = ${uu(`171`)}`),
        m(`${P("(b)")} z = 171 - 83 = ${uu(`88`)},\\quad x = 138 - 88 = ${uu(`50`)},\\quad y = 121 - 88 = ${uu(`33`)}`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 50(1.5) + (72 - 50)(2) = 75 + 44 = ${uu(`\\$119`)}`),
        m(`${P("(b)")} 75 + 2(x - 50) = 200 \\implies 2x = 225 \\implies x = ${uu(`114.5\\text{ units}`)}`),
        m(`${P("(c)")} 1.6y = 75 + 2(y - 50) \\implies -0.4y = -25 \\implies y = \\dfrac{-25}{-0.4} = ${uu(`62.5\\text{ units}`)}`),
      ],
    }],
  },

  /* ── PAGE 8 (Challenging) ── */
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let Michelle} = \\$x,\\; \\text{Paul} = \\$\\left(\\dfrac{5}{6}x + 80\\right).`),
        m(`\\dfrac{4}{5}(x - 300) = \\dfrac{2}{3}\\left(\\dfrac{5}{6}x + 80\\right)`),
        m(`\\times 45:\\; 36x - 10\\,800 = 25x + 2400 \\implies 11x = 13\\,200 \\implies x = 1200`),
        m(`\\text{Paul} = \\dfrac{5}{6}(1200) + 80 = \\$1080 < \\$1200 \\implies ${uu(`\\text{Michelle received more.}`)}`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } d\\text{ km be the distance between } X \\text{ and } Y.`),
        m(`\\dfrac{2d}{10} - \\left(\\dfrac{d}{9} + \\dfrac{d}{12}\\right) = \\dfrac{15}{60}`),
        m(`\\dfrac{d}{5} - \\dfrac{d}{9} - \\dfrac{d}{12} = \\dfrac{1}{4}`),
        m(`\\dfrac{36d - 20d - 15d}{180} = \\dfrac{1}{4} \\implies \\dfrac{d}{180} = \\dfrac{1}{4}`),
        m(`d = ${uu(`45\\text{ km}`)}`),
      ],
    }],
  },
];

const UNDER = {
  // p1
  q1: [20, 240, 4, 0.72], q2: [20, 464, 4, 0.72], q3: [20, 646, 5, 0.72],
  // p2
  q4: [20, 80, 4, 0.72], q5: [16, 290, 6, 0.72], q6: [20, 546, 4, 0.72],
  // p3
  q7: [20, 94, 5, 0.72], q8: [20, 400, 5, 0.72], q9: [20, 604, 4, 0.72],
  // p4
  q10: [20, 88, 4, 0.72], q11: [20, 358, 5, 0.72], q12: [20, 602, 4, 0.72],
  // p5
  q13: [16, 124, 6, 0.72], q14: [20, 494, 5, 0.72],
  // p6
  q15: [20, 80, 4, 0.72], q16: [20, 438, 4, 0.72],
  // p7
  q17: [16, 92, 6, 0.72], q18: [20, 366, 4, 0.72],
  // p8
  q19: [20, 102, 5, 0.72], q20: [16, 534, 6, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
