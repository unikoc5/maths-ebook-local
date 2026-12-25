/**
 * Worked solutions for S2 JM19 (D) Applications.
 * 23 questions (q1–q23).
 * Source ANS fixes:
 * - Q13(a): swapped "new length" / "new width" descriptions corrected (new length = 1.5x, new width = 0.8y).
 * - Q19: printed ANS had typo "b = 11 - 5 = 6"; corrected to b = 9 - 5 = 4 (4 set B and 5 set C).
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        t(`According to the problem:`),
        m(`\\begin{cases} x + y = 30 \\\\ y - x = 10 \\end{cases}`),
        t(`(or any other equivalent simultaneous equations)`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        t(`According to the problem:`),
        m(`\\begin{cases} 3a + 2b = 1860 \\\\ 5a + 7b = 4860 \\end{cases}`),
        t(`(or any other equivalent simultaneous equations)`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} x = y + 8 & \\cdots(1) \\\\ 2x + 5y = 58 & \\cdots(2) \\end{cases}`),
        t(`Substitute $(1)$ into $(2)$:`),
        m(`2(y + 8) + 5y = 58`),
        m(`7y = 42 \\implies y = ${uu(`6`)}`),
        t(`Substitute $y = 6$ into $(1)$:`),
        m(`x = 6 + 8 = ${uu(`14`)}`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        t(`Let \\$$x$ and \\$$y$ be the prices of a bread and a carton of milk respectively.`),
        m(`\\begin{cases} x + y = 20 & \\cdots(1) \\\\ 5x + 3y = 84 & \\cdots(2) \\end{cases}`),
        m(`\\text{From }(1),\\; x = 20 - y \\quad \\cdots(3)`),
        t(`Substitute $(3)$ into $(2)$:`),
        m(`5(20 - y) + 3y = 84 \\implies -2y = -16 \\implies y = 8`),
        m(`x = 20 - 8 = 12`),
        t(`$\\therefore$ The prices of a bread and a carton of milk are **\\$12** and **\\$8** respectively.`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ cm}$ and $y\\text{ cm}$ be the length and width respectively.`),
        m(`\\begin{cases} 2(x + y) = 158 & \\cdots(1) \\\\ x = 3y + 7 & \\cdots(2) \\end{cases}`),
        t(`Substitute $(2)$ into $(1)$:`),
        m(`2(3y + 7 + y) = 158 \\implies 4y + 7 = 79 \\implies 4y = 72 \\implies y = 18`),
        m(`x = 3(18) + 7 = 61`),
        t(`$\\therefore$ The length of the rectangle is $${uu(`61\\text{ cm}`)}$.`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q6",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 4y - x = 3x - y & \\cdots(1) \\\\ (4y - x) + (3x - y) + 8 = 30 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; 5y = 4x \\implies y = \\frac{4}{5}x \\quad \\cdots(3)`),
          m(`\\text{From }(2),\\; 2x + 3y = 22 \\quad \\cdots(4)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(4)$:`),
          m(`2x + 3\\left(\\frac{4}{5}x\\right) = 22 \\implies \\frac{22}{5}x = 22 \\implies x = ${uu(`5`)}`),
          m(`y = \\frac{4}{5}(5) = ${uu(`4`)}`),
        ],
      },
    ],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x$ and $y$ be the present ages of Judy and her younger brother respectively.`),
        m(`\\begin{cases} x = 2y & \\cdots(1) \\\\ (x + 5) + (y + 5) = 22 & \\cdots(2) \\end{cases}`),
        t(`Substitute $(1)$ into $(2)$:`),
        m(`(2y + 5) + (y + 5) = 22 \\implies 3y = 12 \\implies y = 4`),
        m(`x = 2(4) = 8`),
        t(`$\\therefore$ Judy is **8 years old** and her younger brother is **4 years old** now.`),
      ],
    }],
  },
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ and $y$ be the numbers of ducks and cows respectively.`),
          m(`\\begin{cases} x + y = 30 & \\cdots(1) \\\\ 2x + 4y = 78 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; x = 30 - y \\quad \\cdots(3)`),
          m(`2(30 - y) + 4y = 78 \\implies 2y = 18 \\implies y = 9`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = 9$ into $(3)$:`),
          m(`x = 30 - 9 = 21`),
          t(`$\\therefore$ There are **21 ducks** and **9 cows** in the farm.`),
        ],
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let \\$$x$ and \\$$y$ be the prices of a spoon and a fork respectively.`),
        m(`\\begin{cases} 3x + 4y = 52 & \\cdots(1) \\\\ 6x + 5y = 83 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 2:\\quad 6x + 8y = 104 \\quad \\cdots(3)`),
        m(`(3) - (2):\\quad 3y = 21 \\implies y = 7`),
        t(`Substitute $y = 7$ into $(1)$: $3x + 4(7) = 52 \\implies x = 8$`),
        m(`\\text{Total price} = \\$(2 \\times 8 + 7) = ${uu(`\\$23`)}`),
      ]),
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let \\$$x$ and \\$$y$ be the prices of a notebook and a folder respectively.`),
        m(`\\begin{cases} 5x + 4y = 107 & \\cdots(1) \\\\ 2x + 8y = 94 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 2:\\quad 10x + 8y = 214 \\quad \\cdots(3)`),
        m(`(3) - (2):\\quad 8x = 120 \\implies x = 15`),
        t(`Substitute $x = 15$ into $(1)$: $5(15) + 4y = 107 \\implies 4y = 32 \\implies y = 8$`),
        m(`\\text{Total price} = \\$(3 \\times 15 + 2 \\times 8) = \\$61 > \\$60`),
        t(`$\\therefore$ **Disagree**. Ben does not have enough money.`),
      ]),
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q11",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 10m - 10n = 20 & \\cdots(1) \\\\ 15m - 5n = 60 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; m - n = 2 \\implies m = n + 2 \\quad \\cdots(3)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(2)$:`),
          m(`15(n + 2) - 5n = 60 \\implies 10n = 30 \\implies n = ${uu(`3`)}`),
          m(`m = 3 + 2 = ${uu(`5`)}`),
        ],
      },
    ],
  },
  {
    id: "q12",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`$\\because$ Area $= 25\\text{ cm}^2$, side length $= 5\\text{ cm}$.`),
          m(`\\begin{cases} \\frac{2x + 9y}{4} = 5 & \\cdots(1) \\\\ x + 2y = 5 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; x = 5 - 2y \\quad \\cdots(3)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(1)$:`),
          m(`2(5 - 2y) + 9y = 20 \\implies 5y = 10 \\implies y = ${uu(`2`)}`),
          m(`x = 5 - 2(2) = ${uu(`1`)}`),
        ],
      },
    ],
  },
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let $x\\text{ cm}$ and $y\\text{ cm}$ be the original length and width.`),
          t(`New length $= 1.5x\\text{ cm}$, new width $= 0.8y\\text{ cm}$.`),
          m(`\\begin{cases} 2(x + y) = 88 & \\cdots(1) \\\\ 2(1.5x + 0.8y) = 88 + 16 & \\cdots(2) \\end{cases}`),
          m(`(1) \\implies x = 44 - y \\;(3),\\quad (2) \\implies 1.5x + 0.8y = 52 \\;(4)`),
          m(`1.5(44 - y) + 0.8y = 52 \\implies -0.7y = -14 \\implies y = 20`),
          m(`x = 44 - 20 = 24`),
          t(`$\\therefore$ Original length $= ${uu(`24\\text{ cm}`)}$, width $= ${uu(`20\\text{ cm}`)}$.`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Original area} = 24 \\times 20\\text{ cm}^2`),
          m(`= ${uu(`480\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 2(x + y) = 128 \\\\ xy = (x + 2)(y - 4) \\end{cases} \\implies \\begin{cases} x + y = 64 & \\cdots(1) \\\\ xy = xy - 4x + 2y - 8 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; 4x - 2y = -8 \\implies 2x - y = -4 \\quad \\cdots(3)`),
          m(`(1) + (3):\\quad 3x = 60 \\implies x = 20`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`Substitute $x = 20$ into $(1)$:`),
          m(`20 + y = 64 \\implies y = 44`),
          m(`\\text{Original area} = 20 \\times 44\\text{ cm}^2`),
          m(`= ${uu(`880\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },
  {
    id: "q15",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ and $y$ be the original numbers of marbles of David and Tim.`),
          m(`\\begin{cases} \\frac{x}{y} = \\frac{2}{5} & \\cdots(1) \\\\ x + 18 = y - 18 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; x = y - 36 \\quad \\cdots(3)`),
          m(`\\frac{y - 36}{y} = \\frac{2}{5} \\implies 5y - 180 = 2y \\implies 3y = 180 \\implies y = 60`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = 60$ into $(3)$:`),
          m(`x = 60 - 36 = 24`),
          m(`\\text{Total} = 24 + 60 = ${uu(`84`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q16",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let $x$ and $y$ be the numbers of questions in Section A and B.`),
          t(`Scores: Section A $= 3 \\times 80\\% \\times x = 2.4x$; Section B $= 5 \\times 60\\% \\times y = 3y$.`),
          m(`\\begin{cases} x + y = 60 & \\cdots(1) \\\\ 2.4x + 3y = 156 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; x = 60 - y \\quad \\cdots(3)`),
          m(`2.4(60 - y) + 3y = 156 \\implies 0.6y = 12 \\implies y = 20`),
          m(`x = 60 - 20 = 40`),
          t(`$\\therefore$ Section A has **40** questions and Section B has **20** questions.`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Full score} = 40 \\times 3 + 20 \\times 5`),
          m(`= ${uu(`220`)}`),
        ]),
      },
    ],
  },
  {
    id: "q17",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x\\text{ mL}$ of drink A and $y\\text{ mL}$ of drink B be needed.`),
          m(`\\begin{cases} x + y = 250 & \\cdots(1) \\\\ 0.15x + 0.05y = 0.08 \\times 250 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; x = 250 - y \\quad \\cdots(3)`),
          m(`0.15(250 - y) + 0.05y = 20 \\implies -0.1y = -17.5 \\implies y = 175`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = 175$ into $(3)$:`),
          m(`x = 250 - 175 = 75`),
          t(`$\\therefore$ Steve needs **75 mL** of drink A and **175 mL** of drink B.`),
        ],
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q18",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let $x\\%$ and $y\\%$ be the alcohol concentrations in liquid A and B.`),
          m(`\\begin{cases} \\frac{2x + 3y}{5} = 30.8 & \\cdots(1) \\\\ \\frac{3x + 5y}{8} = 30.25 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 15:\\; 6x + 9y = 462 \\;(3),\\quad (2) \\times 16:\\; 6x + 10y = 484 \\;(4)`),
          m(`(4) - (3):\\quad y = 22`),
          t(`Sub $y = 22$ into $(4)$: $6x + 220 = 484 \\implies 6x = 264 \\implies x = 44$`),
          t(`$\\therefore$ Liquid A: **44%**, Liquid B: **22%**.`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Required concentration} = 15\\% \\times 44\\% + 85\\% \\times 22\\%`),
          m(`= ${uu(`25.3\\%`)}`),
        ]),
      },
    ],
  },
  {
    id: "q19",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $b$ and $c$ be the numbers of set B and set C.`),
          t(`Price of set B $= \\$22$; price of set C $= \\$22 \\times 1.5 = \\$33$.`),
          m(`\\begin{cases} 3 + b + c = 12 \\\\ 30(3) + 22b + 33c = 343 \\end{cases} \\implies \\begin{cases} b + c = 9 & \\cdots(1) \\\\ 22b + 33c = 253 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; b = 9 - c \\quad \\cdots(3)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(2)$:`),
          m(`22(9 - c) + 33c = 253 \\implies 11c = 55 \\implies c = 5`),
          m(`b = 9 - 5 = 4`),
          t(`$\\therefore$ Alex buys **4** set B and **5** set C.`),
        ],
      },
    ],
  },

  /* ── PAGE 9 ── */
  {
    id: "q20",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x\\text{ km/h}$ and $y\\text{ km/h}$ be the speeds of car A and car B.`),
          m(`\\begin{cases} \\frac{8}{60}(x + y) = 10 & \\cdots(1) \\\\ \\frac{40}{60}(x - y) = 10 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; x + y = 75 \\implies x = 75 - y \\quad \\cdots(3)`),
          m(`\\frac{2}{3}(75 - 2y) = 10 \\implies 75 - 2y = 15 \\implies y = 30`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = 30$ into $(3)$:`),
          m(`x = 75 - 30 = 45`),
          t(`$\\therefore$ Speeds of car A and car B are **45 km/h** and **30 km/h**.`),
        ],
      },
    ],
  },
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 40x + 60y = 1800 & \\cdots(1) \\\\ 50(x + y - 2) = 1800 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; x + y - 2 = 36 \\implies x = 38 - y \\quad \\cdots(3)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(1)$:`),
          m(`40(38 - y) + 60y = 1800 \\implies 20y = 280 \\implies y = ${uu(`14`)}`),
          m(`x = 38 - 14 = ${uu(`24`)}`),
        ],
      },
    ],
  },
  {
    id: "q22",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ and $y$ be the hundreds digit and units digit.`),
          m(`\\begin{cases} x + y = 11 & \\cdots(1) \\\\ 100y + 70 + x = 100x + 70 + y + 693 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; 99y = 99x + 693 \\implies y = x + 7 \\quad \\cdots(3)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(1)$:`),
          m(`x + (x + 7) = 11 \\implies 2x = 4 \\implies x = 2`),
          m(`y = 2 + 7 = 9`),
          t(`$\\therefore$ The original number is $${uu(`279`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let \\$$a$, \\$$b$ and \\$$c$ be the shares of Ann, Bonnie and Cindy.`),
          m(`a : b = 2 : 3 = 8 : 12,\\quad b : c = 4 : 7 = 12 : 21`),
          m(`\\therefore\\; a : b : c = ${uu(`8 : 12 : 21`)}`),
          h("(b)(i)"),
          m(`\\begin{cases} \\frac{a}{b} = \\frac{2}{3} & \\cdots(1) \\\\ b = 1.5a & \\cdots(2) \\end{cases}`),
          t(`From $(1)$, $3a = 2b \\implies b = 1.5a$, which is identical to $(2)$.`),
          t(`$\\therefore$ **No**, there are infinitely many solutions for $a$ and $b$.`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)(ii)"),
          m(`\\begin{cases} \\frac{a}{b} = \\frac{2}{3} & \\cdots(4) \\\\ a + 200 = b - 200 & \\cdots(5) \\end{cases}`),
          m(`\\text{From }(5),\\; a = b - 400 \\quad \\cdots(6)`),
          m(`\\frac{b - 400}{b} = \\frac{2}{3} \\implies 3b - 1200 = 2b \\implies b = 1200`),
          m(`a = 1200 - 400 = 800`),
          m(`\\frac{1200}{c} = \\frac{4}{7} \\implies c = 2100`),
          m(`\\text{Sum of money} = \\$(800 + 1200 + 2100) = ${uu(`\\$4100`)}`),
        ]),
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 496.9, 6, 0.72],
  q2: [41.3, 652.6, 4, 0.72],
  q3: [41.3, 80.6, 4, 0.72],
  q4: [41.3, 305.1, 6, 0.72],
  q5: [41.3, 574.4, 4, 0.72],
  q6: [41.3, 80.9, 4, 0.72],
  q7: [41.3, 379.2, 6, 0.72],
  q8: [41.3, 619.6, 4, 0.72],
  q9: [45.3, 80.5, 4, 0.72],
  q10: [45.3, 403.1, 4, 0.72],
  q11: [45.3, 111.1, 4, 0.72],
  q12: [45.3, 310.2, 4, 0.72],
  q13: [45.3, 493.5, 6, 0.72],
  q14: [45.3, 80.6, 4, 0.72],
  q15: [45.3, 405.0, 6, 0.72],
  q16: [45.3, 80.4, 4, 0.72],
  q17: [45.3, 548.8, 6, 0.72],
  q18: [45.3, 80.5, 4, 0.72],
  q19: [45.3, 569.2, 4, 0.72],
  q20: [45.3, 80.3, 6, 0.72],
  q21: [45.3, 355.0, 4, 0.72],
  q22: [45.3, 567.1, 6, 0.72],
  q23: [45.3, 80.9, 6, 0.72],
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
