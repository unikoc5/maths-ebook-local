/**
 * Worked solutions for S1 JM02 (C) Algebraic Equations.
 * Verified against QUE + ANS PDFs (all 41 questions).
 * ANS PDF error corrected:
 *   - Q40: ANS accidentally added an extra "- 2" outside "{}" -> x = 204.
 *          Solving the actual QUE equation (1/2){(1/2)[(1/2)((1/2)x - 2) - 2] - 2} = 9
 *          gives x = 172.
 * Diamonds (14): q5, q11, q13, q17, q20, q26, q27, q28, q30, q31, q34, q39, q40, q41.
 * Manim guides (4): q20, q30, q34, q40.
 */

import { m } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  { id: "q1", boxes: [{ bare: true, steps: [m(`3x = 24`), m(`x = ${uu(`8`)}`)] }] },
  { id: "q2", boxes: [{ bare: true, steps: [m(`3x = 12`), m(`x = ${uu(`4`)}`)] }] },
  { id: "q3", boxes: [{ bare: true, steps: [m(`4x - 3x = 2 + 3`), m(`x = ${uu(`5`)}`)] }] },
  { id: "q4", boxes: [{ bare: true, steps: [m(`6x - 8x = -15 + 7`), m(`-2x = -8 \\implies x = ${uu(`4`)}`)] }] },
  { id: "q5", boxes: [{ bare: true, steps: [m(`3m = -6`), m(`m = ${uu(`-2`)}`)] }] },
  { id: "q6", boxes: [{ bare: true, steps: [m(`5m + 4m = 9 - 3`), m(`9m = 6 \\implies m = ${uu(`\\dfrac{2}{3}`)}`)] }] },

  /* ── PAGE 2 ── */
  { id: "q7", boxes: [{ bare: true, steps: [m(`8a - 8 = 7a + 2`), m(`a = ${uu(`10`)}`)] }] },
  { id: "q8", boxes: [{ bare: true, steps: [m(`35 + 15q + 12 = 2`), m(`15q = -45 \\implies q = ${uu(`-3`)}`)] }] },
  { id: "q9", boxes: [{ bare: true, steps: [m(`2x + 12 - 5x + 10 = 13`), m(`-3x = -9 \\implies x = ${uu(`3`)}`)] }] },
  { id: "q10", boxes: [{ bare: true, steps: [m(`49 - 7q = 4q + 12 + 4`), m(`-11q = -33 \\implies q = ${uu(`3`)}`)] }] },
  { id: "q11", boxes: [{ bare: true, steps: [m(`3x - 1.5 - 2x + 9 = 7`), m(`x + 7.5 = 7 \\implies x = ${uu(`-0.5`)}`)] }] },
  { id: "q12", boxes: [{ bare: true, steps: [m(`28y = 32 - 8(1 - y)`), m(`28y = 32 - 8 + 8y`), m(`20y = 24 \\implies y = ${uu(`\\dfrac{6}{5}`)}`)] }] },
  { id: "q13", boxes: [{ bare: true, steps: [m(`9 + 2a - 1 = 3(4 + 8a - 5) - 11a`), m(`2a + 8 = 13a - 3`), m(`11a = 11 \\implies a = ${uu(`1`)}`)] }] },
  { id: "q14", boxes: [{ bare: true, steps: [m(`2(p - 2p - 2) - 1 = 8p + 25`), m(`-2p - 5 = 8p + 25`), m(`-10p = 30 \\implies p = ${uu(`-3`)}`)] }] },

  /* ── PAGE 3 ── */
  { id: "q15", boxes: [{ bare: true, steps: [m(`7f = 5(f - 6)`), m(`7f = 5f - 30`), m(`2f = -30 \\implies f = ${uu(`-15`)}`)] }] },
  { id: "q16", boxes: [{ bare: true, steps: [m(`12\\left(\\dfrac{h - 5}{3}\\right) = 12\\left(\\dfrac{3h + 5}{4}\\right)`), m(`4h - 20 = 9h + 15`), m(`-5h = 35 \\implies h = ${uu(`-7`)}`)] }] },
  { id: "q17", boxes: [{ bare: true, steps: [m(`10\\left(\\dfrac{g}{2}\\right) = 10\\left(\\dfrac{-2g}{5} + 9\\right)`), m(`5g = -4g + 90`), m(`9g = 90 \\implies g = ${uu(`10`)}`)] }] },
  { id: "q18", boxes: [{ bare: true, steps: [m(`12\\left(\\dfrac{D}{4} + 1\\right) = 12\\left(4 - \\dfrac{5D}{6}\\right)`), m(`3D + 12 = 48 - 10D`), m(`13D = 36 \\implies D = ${uu(`\\dfrac{36}{13}`)}`)] }] },

  /* ── PAGE 4 ── */
  { id: "q19", boxes: [{ bare: true, steps: [m(`15\\left(4 + \\dfrac{k-10}{3}\\right) = 15\\left(6 + \\dfrac{2-4k}{5}\\right)`), m(`60 + 5k - 50 = 90 + 6 - 12k`), m(`17k = 86 \\implies k = ${uu(`\\dfrac{86}{17}`)}`)] }] },
  { id: "q20", boxes: [{ bare: true, steps: [m(`21\\left(3Q - \\dfrac{11-4Q}{7}\\right) = 21\\left(4 + \\dfrac{5Q+4}{3}\\right)`), m(`63Q - 33 + 12Q = 84 + 35Q + 28`), m(`40Q = 145 \\implies Q = ${uu(`\\dfrac{29}{8}`)}`)] }] },
  { id: "q21", boxes: [{ bare: true, steps: [m(`91 - 13F = 6(4 - 5F) - 18`), m(`91 - 13F = 6 - 30F`), m(`17F = -85 \\implies F = ${uu(`-5`)}`)] }] },
  { id: "q22", boxes: [{ bare: true, steps: [m(`50 - 12(3 - 2j) - 90 = 12j - 40`), m(`24j - 76 = 12j - 40`), m(`12j = 36 \\implies j = ${uu(`3`)}`)] }] },
  { id: "q23", boxes: [{ bare: true, steps: [m(`25(x - 2) + 39 = 21x + 15x`), m(`25x - 11 = 36x`), m(`11x = -11 \\implies x = ${uu(`-1`)}`)] }] },
  { id: "q24", boxes: [{ bare: true, steps: [m(`2\\left[b - \\dfrac{3(b+2)}{2}\\right] = -3b`), m(`2b - 3b - 6 = -3b`), m(`2b = 6 \\implies b = ${uu(`3`)}`)] }] },
  { id: "q25", boxes: [{ bare: true, steps: [m(`3[4(G+11) - 7] = 7(G - 2)`), m(`12G + 111 = 7G - 14`), m(`5G = -125 \\implies G = ${uu(`-25`)}`)] }] },
  { id: "q26", boxes: [{ bare: true, steps: [m(`\\dfrac{3}{9t - 12} = \\dfrac{4}{7t + 35}`), m(`3(7t + 35) = 4(9t - 12)`), m(`15t = 153 \\implies t = ${uu(`\\dfrac{51}{5}`)}`)] }] },

  /* ── PAGE 5 ── */
  { id: "q27", boxes: [{ bare: true, steps: [m(`24k + 9(k - 7) = -20(k + 4)`), m(`33k - 63 = -20k - 80`), m(`53k = -17 \\implies k = ${uu(`-\\dfrac{17}{53}`)}`)] }] },
  { id: "q28", boxes: [{ bare: true, steps: [m(`21 + 5x = 3x`), m(`2x = -21 \\implies x = ${uu(`-\\dfrac{21}{2}`)}`)] }] },
  { id: "q29", boxes: [{ bare: true, steps: [m(`42(2 - y) - 8y = 48 - 96(1 - 2y)`), m(`84 - 50y = -48 + 192y`), m(`242y = 132 \\implies y = ${uu(`\\dfrac{6}{11}`)}`)] }] },
  { id: "q30", boxes: [{ bare: true, steps: [m(`\\dfrac{45m - 18}{8} = \\dfrac{m - 3}{6} - \\dfrac{2m - 9}{2}`), m(`3(45m - 18) = 4(m - 3) - 12(2m - 9)`), m(`135m - 54 = -20m + 96`), m(`155m = 150 \\implies m = ${uu(`\\dfrac{30}{31}`)}`)] }] },
  { id: "q31", boxes: [{ bare: true, steps: [m(`7x^2 - 56x + 4x - 32 = 7x^2 - 35x + 2`), m(`-52x - 32 = -35x + 2`), m(`-17x = 34 \\implies x = ${uu(`-2`)}`)] }] },
  { id: "q32", boxes: [{ bare: true, steps: [m(`9 = 7(z + 4) - 9(3z - 9)`), m(`9 = 7z + 28 - 27z + 81`), m(`20z = 100 \\implies z = ${uu(`5`)}`)] }] },

  /* ── PAGE 6 ── */
  { id: "q33", boxes: [{ bare: true, steps: [m(`8x + 2x + 2 - 12x + 8 + 1 = 10x + 5`), m(`-2x + 11 = 10x + 5`), m(`12x = 6 \\implies x = ${uu(`\\dfrac{1}{2}`)}`)] }] },
  { id: "q34", boxes: [{ bare: true, steps: [m(`\\dfrac{2}{3}\\left[\\dfrac{x}{2} - (3 - 3x + 4x)\\right] = \\dfrac{x}{6} - 5`), m(`\\dfrac{2}{3}\\left[\\dfrac{x}{2} - 3 - x\\right] = \\dfrac{x}{6} - 5`), m(`4\\left[\\dfrac{x}{2} - 3 - x\\right] = x - 30`), m(`-2x - 12 = x - 30 \\implies 3x = 18 \\implies x = ${uu(`6`)}`)] }] },
  { id: "q35", boxes: [{ bare: true, steps: [m(`${P("(a)")} 6x + 12 = 4x + 4 \\implies 2x = -8 \\implies x = ${uu(`-4`)}`), m(`${P("(b)")}\\text{By (a), } -y = -4 \\implies y = ${uu(`4`)}`)] }] },
  { id: "q36", boxes: [{ bare: true, steps: [m(`${P("(a)")} 2x + 6 = -3 + 3x \\implies x = ${uu(`9`)}`), m(`${P("(b)")}\\text{By (a), } \\dfrac{1}{y} = 9 \\implies y = ${uu(`\\dfrac{1}{9}`)}`)] }] },

  /* ── PAGE 7 ── */
  { id: "q37", boxes: [{ bare: true, steps: [m(`${P("(a)")} 3(x + 1) + 2(x - 1) = 36 \\implies 5x = 35 \\implies x = ${uu(`7`)}`), m(`${P("(b)")}\\text{By (a), } y - 5 = 7 \\implies y = ${uu(`12`)}`)] }] },
  { id: "q38", boxes: [{ bare: true, steps: [m(`${P("(a)")} \\dfrac{3x + 1}{2} = 5 \\implies 3x + 1 = 10 \\implies x = ${uu(`3`)}`), m(`${P("(b)")}\\text{By (a), } 10 - y = 3 \\implies y = ${uu(`7`)}`)] }] },
  { id: "q39", boxes: [{ bare: true, steps: [m(`${P("(a)")} 10(x - 9) = 55 + 5(x - 9) \\implies 5(x - 9) = 55`), m(`${Ph("(a)")} x - 9 = 11 \\implies x = ${uu(`20`)}`), m(`${P("(b)")}\\text{Put } x - 9 = 1 - \\dfrac{y}{2}:\\quad 1 - \\dfrac{y}{2} = 11`), m(`${Ph("(b)")} -\\dfrac{y}{2} = 10 \\implies y = ${uu(`-20`)}`)] }] },

  /* ── PAGE 8 (Challenge) ── */
  {
    id: "q40",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{1}{2}\\left[\\dfrac{1}{2}\\left(\\dfrac{1}{2}x - 2\\right) - 2\\right] - 2 = 18`),
        m(`\\dfrac{1}{2}\\left[\\dfrac{1}{2}\\left(\\dfrac{1}{2}x - 2\\right) - 2\\right] = 20`),
        m(`\\dfrac{1}{2}\\left(\\dfrac{1}{2}x - 2\\right) - 2 = 40 \\implies \\dfrac{1}{2}\\left(\\dfrac{1}{2}x - 2\\right) = 42`),
        m(`\\dfrac{1}{2}x - 2 = 84 \\implies \\dfrac{1}{2}x = 86`),
        m(`x = ${uu(`172`)}`),
      ],
    }],
  },
  {
    id: "q41",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")}\\times 12:\\; 6(y - 1) + 8(y + 2) + 9(y - 3) = 10`),
        m(`${Ph("(a)")} 23y - 17 = 10 \\implies 23y = 27 \\implies y = ${uu(`\\dfrac{27}{23}`)}`),
        m(`${P("(b)")}\\times (-1):\\; \\dfrac{1}{2}\\left(-\\dfrac{x+1}{2} - 1\\right) + \\dfrac{2}{3}\\left(-\\dfrac{x+1}{2} + 2\\right) + \\dfrac{3}{4}\\left(-\\dfrac{x+1}{2} - 3\\right) = \\dfrac{5}{6}`),
        m(`${Ph("(b)")}\\text{By (a), } -\\dfrac{x + 1}{2} = \\dfrac{27}{23} \\implies x + 1 = -\\dfrac{54}{23}`),
        m(`${Ph("(b)")} x = ${uu(`-\\dfrac{77}{23}`)}`),
      ],
    }],
  },
];

const UNDER = {
  // p1 (2-col)
  q1: [16, 522, 2, 0.72], q2: [310, 520, 2, 0.72],
  q3: [16, 608, 2, 0.72], q4: [310, 606, 2, 0.72],
  q5: [16, 706, 3, 0.72], q6: [310, 704, 2, 0.72],
  // p2 (2-col)
  q7: [16, 342, 2, 0.72], q8: [310, 340, 2, 0.72],
  q9: [16, 432, 2, 0.72], q10: [310, 430, 2, 0.72],
  q11: [16, 558, 3, 0.72], q12: [310, 556, 2, 0.72],
  q13: [16, 684, 3, 0.72], q14: [310, 682, 2, 0.72],
  // p3 (2-col)
  q15: [16, 460, 2, 0.72], q16: [310, 458, 2, 0.72],
  q17: [16, 622, 3, 0.72], q18: [310, 620, 2, 0.72],
  // p4 (2-col)
  q19: [16, 100, 2, 0.72], q20: [306, 98, 3, 0.72],
  q21: [16, 324, 2, 0.72], q22: [310, 322, 2, 0.72],
  q23: [16, 496, 2, 0.72], q24: [310, 494, 2, 0.72],
  q25: [16, 676, 2, 0.72], q26: [310, 674, 3, 0.72],
  // p5 (2-col)
  q27: [16, 100, 3, 0.72], q28: [310, 98, 3, 0.72],
  q29: [16, 298, 2, 0.72], q30: [306, 296, 3, 0.72],
  q31: [16, 576, 3, 0.72], q32: [310, 582, 2, 0.72],
  // p6
  q33: [16, 100, 2, 0.72], q34: [312, 98, 3, 0.72],
  q35: [20, 380, 4, 0.72], q36: [20, 598, 4, 0.72],
  // p7
  q37: [20, 90, 4, 0.72], q38: [20, 304, 4, 0.72],
  q39: [20, 530, 5, 0.72],
  // p8
  q40: [16, 122, 6, 0.72], q41: [20, 380, 5, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
