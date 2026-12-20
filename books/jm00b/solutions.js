/**
 * Worked solutions for S1 JM00 (B) Basic Computation — Divisibility Tests.
 * Verified against QUE + ANS PDFs (all 34 questions).
 * Tables Q1 & Q2 pin exact ✓ / ✗ marks inside every cell.
 * Multiple Choice Q26–Q34 draw red letters directly inside each MC square box.
 * Diamonds (11): q3, q4, q10, q11, q12, q16, q19, q22, q25, q32, q34.
 * Manim guides (4): q11, q16, q22, q25.
 */

import { m, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;
const YES = `$\\textcolor{#15803d}{\\checkmark}$`;
const NO = `$\\textcolor{#c62828}{\\times}$`;

function tablePins(xs, ys, grid) {
  const out = [];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      out.push(pin(xs[c], ys[r], xs[c + 1], ys[r + 1], grid[r][c] ? YES : NO));
    }
  }
  return out;
}

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: tablePins(
        [173.9, 254.4, 335.0, 415.5, 495.8],
        [650.2, 670.3, 690.5, 710.5, 730.7, 751.7, 771.0],
        [
          [0, 0, 1, 0], // 415:  2, 3, 5, 10
          [1, 1, 0, 0], // 564
          [0, 0, 0, 0], // 733
          [1, 0, 1, 1], // 1030
          [0, 1, 0, 0], // 6813
          [1, 0, 1, 1], // 51650
        ]
      ),
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: tablePins(
        [175.2, 257.1, 338.8, 420.7, 501.9],
        [180.6, 200.8, 221.1, 241.2, 259.7, 280.8, 300.2],
        [
          [0, 1, 0, 0], // 618:   4, 6, 8, 9
          [1, 1, 1, 0], // 984
          [1, 1, 1, 1], // 1656
          [1, 0, 1, 0], // 4984
          [0, 0, 0, 1], // 5661
          [0, 1, 0, 0], // 26886
        ]
      ),
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 186:\\; \\text{even, } 1{+}8{+}6=15 \\;(\\div 3) \\;\\checkmark`),
        m(`${Ph("(a)")} 270:\\; \\text{even, } 2{+}7{+}0=9 \\;(\\div 3) \\;\\checkmark`),
        m(`${Ph("(a)")} 4555:\\; \\text{odd} \\;\\times \\implies ${uu(`186 \\text{ and } 270`)}`),
        m(`${P("(b)")} \\text{Sums: } 15\\;(\\times),\\; 9\\;(\\checkmark),\\; 19\\;(\\times) \\implies ${uu(`270`)}`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Last 2 digits: } 64,\\; 48,\\; 08 \\text{ (all } \\div 4\\text{)}`),
        m(`${Ph("(a)")}\\therefore\\; ${uu(`4564,\\; 8048 \\text{ and } 15\\,208`)}`),
        m(`${P("(b)")}\\text{Last 3 digits: } 564\\;(\\times),\\; 048\\;(\\checkmark),\\; 208\\;(\\checkmark)`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`8048 \\text{ and } 15\\,208`)}`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        m(`1 + 2 + 8 + 2 + \\blacklozenge = 13 + \\blacklozenge \\text{ is divisible by } 9`),
        m(`13 + \\blacklozenge = 18 \\implies \\blacklozenge = ${uu(`5`)}`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Last 3 digits } 24\\blacksquare \\text{ must be divisible by } 8.`),
        m(`\\text{Between } 240 \\text{ and } 249,\\text{ only } 240 \\text{ and } 248 \\text{ are divisible by } 8.`),
        m(`\\therefore\\; \\text{Possible values of } \\blacksquare = ${uu(`0 \\text{ and } 8`)}`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Last 3 digits } 28\\blacklozenge \\text{ must be divisible by } 8.`),
        m(`\\text{From } 280 \\text{ to } 289,\\text{ only } 280 \\text{ and } 288 \\text{ are divisible by } 8.`),
        m(`\\therefore\\; \\blacklozenge = ${uu(`0 \\text{ and } 8`)}`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Last 2 digits } 3\\square \\text{ must be divisible by } 4.`),
        m(`\\text{From } 30 \\text{ to } 39,\\text{ only } 32 \\text{ and } 36 \\text{ are divisible by } 4.`),
        m(`\\therefore\\; \\text{Required digit} = ${uu(`2 \\text{ or } 6`)}`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`364\\bullet \\text{ divisible by } 6 \\implies \\text{even AND } 3+6+4+\\bullet = 13+\\bullet \\text{ is div. by } 3.`),
        m(`\\therefore\\; \\bullet \\in \\{0,2,4,6,8\\} \\text{ gives } 13+\\bullet = 15, 21 \\implies \\bullet = ${uu(`2 \\text{ and } 8`)}`),
      ],
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`6 + 1 + \\lozenge + 8 + 3 = 18 + \\lozenge \\text{ is divisible by } 9.`),
        m(`18 + \\lozenge = 18 \\text{ or } 27 \\implies \\lozenge = ${uu(`0 \\text{ and } 9`)}`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`9999 \\div 6 = 1666\\text{ R } 3`),
        m(`\\therefore\\; \\text{Largest 4-digit number} = 1666 \\times 6 = ${uu(`9996`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`100\\,000 \\div 3 = 33\\,333\\text{ R } 1`),
        m(`\\therefore\\; \\text{Smallest 6-digit number} = 100\\,000 + 2 = ${uu(`100\\,002`)}`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`57 \\div 4 = 14\\text{ R } 1`),
        m(`\\therefore\\; \\text{Required number} = 885\\,457 - 1 = ${uu(`885\\,456`)}`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`823 \\div 8 = 102\\text{ R } 7`),
        m(`\\therefore\\; \\text{Required number} = 96\\,823 + 1 = ${uu(`96\\,824`)}`),
      ],
    }],
  },

  /* ── PAGE 4 (Level 2) ── */
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Digit sum} = 1 + 4 + 6 + 7 = 18 \\text{ (divisible by 3 for any order).}`),
        m(`\\text{To be divisible by } 6,\\text{ the number must be even (ends in } 4 \\text{ or } 6\\text{).}`),
        m(`\\therefore\\; \\text{Largest 4-digit number} = ${uu(`7614`)}`),
      ],
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let } x \\text{ be the last digit. Sum} = 5 + 8 + 6 + 0 + x = 19 + x.`),
        m(`\\text{Div. by } 3 \\text{ not } 9: \\; 19 + x = 21 \\text{ or } 24 \\;(\\text{reject } 27).`),
        m(`\\therefore\\; x = ${uu(`2 \\text{ or } 5`)}`),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Last 3 digits } 36\\square \\text{ div. by } 8 \\implies \\square = 0 \\text{ or } 8.`),
        m(`\\square = 0:\\; 2{+}5{+}3{+}6{+}0 = 16 \\;(\\text{not div. by } 3).`),
        m(`\\square = 8:\\; 2{+}5{+}3{+}6{+}8 = 24 \\;(\\text{div. by } 3) \\implies \\square = ${uu(`8`)}`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{All digits even } \\{0,2,4,6,8\\}; \\text{ sum must be } 18, 36, \\dots`),
        m(`\\text{No 2 even digits sum to } 18 \\;(8+8=16 < 18),\\text{ so need 3 digits.}`),
        m(`\\text{Smallest hundreds digit } = 2 \\implies 2 + 8 + 8 = 18 \\implies ${uu(`288`)}`),
      ],
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        m(`4 \\text{ is a factor of } 3552\\blacktriangle \\iff 4 \\text{ is a factor of } 2\\blacktriangle.`),
        m(`\\text{Multiples of } 4 \\text{ from } 20 \\text{ to } 29:\\; 20,\\; 24,\\; 28.`),
        m(`\\therefore\\; \\blacktriangle = ${uu(`0,\\; 4 \\text{ and } 8`)}`),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Sum of all 5 cards} = 1 + 2 + 3 + 4 + 8 = 18.`),
        m(`\\text{Drop 1 card so remaining sum is div. by } 3:\\; \\text{drop } 3 \\implies 18 - 3 = 15.`),
        m(`\\text{Remaining cards: } 1, 2, 4, 8 \\text{ (even ending available).}`),
        m(`\\therefore\\; \\text{Largest number divisible by } 6 = ${uu(`8412`)}`),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\text{Total sum} = 2 + 4 + 5 + 6 + 8 = 25.`),
        m(`${Ph("(a)")}\\text{Drop } 2, 4, 5, 6, 8 \\implies \\text{sums } 23, 21\\;(\\checkmark), 20, 19, 17.`),
        m(`${Ph("(a)")}\\text{Use } 2, 5, 6, 8 \\implies \\text{smallest even} = ${uu(`2568`)}`),
        m(`${P("(b)")}\\text{None of } 23, 21, 20, 19, 17 \\text{ is divisible by } 9.`),
        m(`${Ph("(b)")}\\therefore\\; ${uu(`\\text{No, it is not possible.}`)}`),
      ],
    }],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Let stained card} = \\star.\\quad \\{2,3,5,6\\}:\\; \\text{sum } 16 \\;(\\times).`),
        m(`\\{2,3,5,\\star\\}:\\; 10+\\star=18 \\Rightarrow \\star=8 \\Rightarrow 8532.`),
        m(`\\{2,3,6,\\star\\}:\\; 11+\\star=18 \\Rightarrow \\star=7 \\Rightarrow 7632.`),
        m(`\\{2,5,6,\\star\\}:\\; 13+\\star=18 \\Rightarrow \\star=5 \\Rightarrow 6552;\\quad \\{3,5,6,\\star\\}:\\; \\star=4 \\Rightarrow 6543.`),
        m(`\\therefore\\; \\text{Largest possible 4-digit number} = ${uu(`8532`)}`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`31\\blacklozenge 32 \\text{ is even (div. by 2), so we only need divisibility by } 3.`),
        m(`\\text{Digit sum} = 3 + 1 + \\blacklozenge + 3 + 2 = 9 + \\blacklozenge.`),
        m(`9 + \\blacklozenge \\in \\{9, 12, 15, 18\\} \\implies \\blacklozenge = ${uu(`0,\\; 3,\\; 6 \\text{ and } 9`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Sum of digits} = 1 + 3 + 4 + 7 + 8 + 9 = 32.`),
        m(`\\text{Since } 32 \\text{ is not divisible by } 9,\\; ${uu(`\\text{No, it cannot.}`)}`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Div. by } 4 \\implies \\blacksquare 6 \\text{ div. by } 4 \\implies \\blacksquare \\in \\{1, 3, 5, 7, 9\\}.`),
        m(`\\text{Div. by } 9 \\implies 1 + 8 + \\star + \\blacksquare + 6 = 15 + \\star + \\blacksquare \\text{ div. by } 9.`),
        m(`\\blacksquare = 1 \\Rightarrow \\star = 2;\\quad \\blacksquare = 3 \\Rightarrow \\star = 0 \\text{ or } 9;`),
        m(`\\blacksquare = 5 \\Rightarrow \\star = 7;\\quad \\blacksquare = 7 \\Rightarrow \\star = 5;\\quad \\blacksquare = 9 \\Rightarrow \\star = 3.`),
        m(`\\therefore\\; (\\blacksquare, \\star) = ${uu(`(1,2),\\;(3,0),\\;(3,9),\\;(5,7),\\;(7,5),\\;(9,3)`)}`),
      ],
    }],
  },

  /* ── PAGE 7 (Multiple Choice) ── */
  {
    id: "q26",
    letter: "B",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{I: } P\\times Q \\text{ div. by } 2\\times 5=10 \\;(\\checkmark)`),
        m(`\\text{II: e.g. } P=4,\\,Q=10 \\Rightarrow P{+}Q=14 \\;(\\times)`),
        m(`\\text{III: } 4\\times Q \\text{ div. by } 4\\times 5=20 \\;(\\checkmark)`),
        m(`\\therefore\\; \\text{Answer: } ${uu(`\\mathbf{B}`)}`),
      ],
    }],
  },
  {
    id: "q27",
    letter: "B",
    boxes: [{
      bare: true,
      steps: [
        m(`4 + \\blacksquare + 1 + 1 = 6 + \\blacksquare = 9`),
        m(`\\implies \\blacksquare = ${uu(`3`)} \\;(\\mathbf{B})`),
      ],
    }],
  },
  {
    id: "q28",
    letter: "D",
    boxes: [{
      bare: true,
      steps: [
        m(`32\\ast \\text{ div. by } 8 \\implies \\ast = 0 \\text{ or } 8`),
        m(`\\therefore\\; \\text{Option } ${uu(`\\mathbf{D}`)} \\;(8)`),
      ],
    }],
  },
  {
    id: "q29",
    letter: "B",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Even} \\implies \\blacklozenge \\in \\{4, 8\\}`),
        m(`7+4+9+4=24 \\;(\\div 3) \\implies \\blacklozenge = ${uu(`4`)} \\;(\\mathbf{B})`),
      ],
    }],
  },
  {
    id: "q30",
    letter: "C",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{I: } 012 \\div 8 \\;(\\times)`),
        m(`\\text{II: } 328 = 8 \\times 41 \\;(\\checkmark)`),
        m(`\\text{III: } 520 = 8 \\times 65 \\;(\\checkmark)`),
        m(`\\therefore\\; \\text{Answer: } ${uu(`\\mathbf{C}`)}`),
      ],
    }],
  },

  /* ── PAGE 8 (Multiple Choice) ── */
  {
    id: "q31",
    letter: "B",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{I: } 10 = 2 \\times 5 \\;(\\checkmark)`),
        m(`\\text{II: e.g. } 30 \\text{ not div. by } 4 \\;(\\times)`),
        m(`\\text{III: } 10 = 5 \\times 2 \\;(\\checkmark) \\implies ${uu(`\\mathbf{B}`)}`),
      ],
    }],
  },
  {
    id: "q32",
    letter: "C",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{I: } A=3,\\,B=5 \\Rightarrow 75 \\;(\\times)`),
        m(`\\text{II: } 15A \\text{ div. by } 45 \\;(\\checkmark)`),
        m(`\\text{III: } 18B \\text{ div. by } 45 \\;(\\checkmark) \\implies ${uu(`\\mathbf{C}`)}`),
      ],
    }],
  },
  {
    id: "q33",
    letter: "D",
    boxes: [{
      bare: true,
      steps: [
        m(`32\\blacksquare \\text{ div. by } 8 \\implies \\blacksquare = 0 \\text{ or } 8`),
        m(`\\blacksquare = 0 \\Rightarrow 370 \\;(\\div 5:\\; \\text{II } \\checkmark)`),
        m(`\\blacksquare = 8 \\Rightarrow 378 \\;(\\div 3, 9:\\; \\text{I, III } \\checkmark) \\implies ${uu(`\\mathbf{D}`)}`),
      ],
    }],
  },
  {
    id: "q34",
    letter: "D",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{I: } 180 = 2^2 \\times 3^2 \\times 5 \\;(\\checkmark)\\qquad 270 = 2 \\times 3^3 \\times 5`),
        m(`\\text{II: } \\text{H.C.F.} = 2 \\times 3^2 \\times 5 = 90 \\text{ (div. by 9) } (\\checkmark)`),
        m(`\\text{III: } \\text{L.C.M.} = 2^2 \\times 3^3 \\times 5 = 540 \\;(\\checkmark) \\implies \\text{Answer: } ${uu(`\\mathbf{D}`)}`),
      ],
    }],
  },
];

// Clean left-side button stacks below each question number (ctlScale 0.72).
// [x, y, rows, scale]
const UNDER = {
  // p1
  q1: [16, 580, 4, 0.72],
  // p2
  q2: [16, 110, 4, 0.72],
  q3: [16, 348, 5, 0.72],
  q4: [16, 478, 5, 0.72],
  q5: [16, 622, 4, 0.72],
  q6: [16, 710, 4, 0.72],
  // p3
  q7: [16, 102, 4, 0.72],
  q8: [16, 210, 4, 0.72],
  q9: [16, 310, 4, 0.72],
  q10: [16, 412, 5, 0.72],
  q11: [16, 496, 6, 0.72],
  q12: [16, 582, 5, 0.72],
  q13: [16, 662, 4, 0.72],
  q14: [16, 742, 4, 0.72],
  // p4
  q15: [16, 134, 4, 0.72],
  q16: [16, 354, 6, 0.72],
  q17: [16, 462, 4, 0.72],
  q18: [16, 574, 4, 0.72],
  q19: [16, 710, 5, 0.72],
  // p5
  q20: [16, 102, 4, 0.72],
  q21: [16, 314, 4, 0.72],
  q22: [16, 600, 6, 0.72],
  // p6
  q23: [16, 110, 4, 0.72],
  q24: [16, 232, 4, 0.72],
  q25: [16, 338, 6, 0.72],
  // p7
  q26: [16, 140, 4, 0.72],
  q27: [16, 300, 4, 0.72],
  q28: [16, 392, 4, 0.72],
  q29: [16, 488, 4, 0.72],
  q30: [16, 590, 4, 0.72],
  // p8
  q31: [16, 90, 4, 0.72],
  q32: [16, 240, 5, 0.72],
  q33: [16, 412, 4, 0.72],
  q34: [16, 584, 5, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
