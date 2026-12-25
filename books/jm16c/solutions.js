/**
 * Worked solutions for S2 JM16 (C) Applications of Ratio.
 * 61 printed questions (q1–q61).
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
        m(`3 : 20 = 6 : 5b`),
        m(`\\dfrac{3}{20} = \\dfrac{6}{5b}`),
        m(`3 \\times 5b = 6 \\times 20`),
        m(`15b = 120 \\implies b = ${uu(`8`)}`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        m(`18 : 5a = 9 : 2`),
        m(`\\dfrac{18}{5a} = \\dfrac{9}{2}`),
        m(`18 \\times 2 = 9 \\times 5a`),
        m(`36 = 45a \\implies a = ${uu(`\\dfrac{4}{5}`)}`),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x$ be the number of ducks on the farm.`),
        m(`35 : x = 5 : 11 \\implies \\dfrac{35}{x} = \\dfrac{5}{11}`),
        m(`385 = 5x \\implies x = 77`),
        t(`$\\therefore$ The number of ducks on the farm is $77$.`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x$ be the number of boys in the class.`),
        m(`x : 21 = 8 : 7 \\implies \\dfrac{x}{21} = \\dfrac{8}{7}`),
        m(`x = \\dfrac{8}{7} \\times 21 = 24`),
        t(`$\\therefore$ The number of boys in the class is $24$.`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ g}$ be the weight of copper in the statue.`),
        m(`36 : (x + 36) = 3 : 25 \\implies \\dfrac{36}{x + 36} = \\dfrac{3}{25}`),
        m(`900 = 3(x + 36) = 3x + 108`),
        m(`3x = 792 \\implies x = 264`),
        t(`$\\therefore$ The weight of copper in the statue is $264\\text{ g}$.`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ m}^2$ be the area of the dining space.`),
        m(`15 : (15 + x) = 5 : 9 \\implies \\dfrac{15}{15 + x} = \\dfrac{5}{9}`),
        m(`135 = 5(15 + x) = 75 + 5x`),
        m(`60 = 5x \\implies x = 12`),
        t(`$\\therefore$ The area of the dining space is $12\\text{ m}^2$.`),
      ],
    }],
  },
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`a : 25 = 3 : 5`),
          m(`\\dfrac{a}{25} = \\dfrac{3}{5}`),
          m(`a = \\dfrac{3}{5} \\times 25 = ${uu(`15`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`b : 25 = 8 : 5`),
          m(`\\dfrac{b}{25} = \\dfrac{8}{5}`),
          m(`b = \\dfrac{8}{5} \\times 25 = ${uu(`40`)}`),
        ],
      },
    ],
  },
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`15 : 7 = x : 14`),
          m(`\\dfrac{15}{7} = \\dfrac{x}{14}`),
          m(`x = \\dfrac{15}{7} \\times 14 = ${uu(`30`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`7 : 6 = 14 : y`),
          m(`\\dfrac{7}{6} = \\dfrac{14}{y}`),
          m(`7y = 84 \\implies y = ${uu(`12`)}`),
        ],
      },
    ],
  },
  {
    id: "q9",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`16 : a = 12 : 3`),
          m(`\\dfrac{16}{a} = 4`),
          m(`16 = 4a \\implies a = ${uu(`4`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`8 : 16 = b : 12`),
          m(`\\dfrac{1}{2} = \\dfrac{b}{12}`),
          m(`b = \\dfrac{1}{2} \\times 12 = ${uu(`6`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q10",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x\\text{ mL}$ and $y\\text{ mL}$ be the amounts of orange juice and mango juice.`),
          m(`700 : x = 7 : 10 \\implies \\dfrac{700}{x} = \\dfrac{7}{10}`),
          m(`7x = 7000 \\implies x = 1000`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`700 : y = 7 : 3 \\implies \\dfrac{700}{y} = \\dfrac{7}{3}`),
          m(`7y = 2100 \\implies y = 300`),
          t(`$\\therefore$ Orange juice: $1000\\text{ mL}$; mango juice: $300\\text{ mL}$.`),
        ],
      },
    ],
  },
  {
    id: "q11",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ and $y$ be the numbers of roses and daisies.`),
          m(`6 : 2 = x : 10 \\implies 3 = \\dfrac{x}{10} \\implies x = 30`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`2 : 3 = 10 : y \\implies \\dfrac{2}{3} = \\dfrac{10}{y} \\implies y = 15`),
          m(`\\therefore\\; \\text{Total} = 30 + 15 = ${uu(`45`)}`),
        ],
      },
    ],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{a}{8} = \\dfrac{b}{10} \\implies \\dfrac{a}{b} = \\dfrac{8}{10} = \\dfrac{4}{5}`),
        m(`\\therefore\\; a : b = ${uu(`4 : 5`)}`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`2x - 7y = 0 \\implies 2x = 7y`),
        m(`\\dfrac{x}{y} = \\dfrac{7}{2} \\implies x : y = ${uu(`7 : 2`)}`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`5q - 4p = 6p + q \\implies 4q = 10p`),
        m(`\\dfrac{p}{q} = \\dfrac{4}{10} = \\dfrac{2}{5} \\implies p : q = ${uu(`2 : 5`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`2x + 7y = 9y - 4x \\implies 6x = 2y`),
        m(`\\dfrac{x}{y} = \\dfrac{2}{6} = \\dfrac{1}{3} \\implies x : y = ${uu(`1 : 3`)}`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Scale} = \\dfrac{18\\text{ cm}}{0.9\\text{ mm}} = \\dfrac{180\\text{ mm}}{0.9\\text{ mm}}`),
        m(`= \\dfrac{200}{1} = ${uu(`200 : 1`)}`),
      ]),
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Scale} = \\dfrac{4\\text{ cm}}{8\\text{ km}} = \\dfrac{4\\text{ cm}}{800\\,000\\text{ cm}}`),
        m(`= \\dfrac{1}{200\\,000} = ${uu(`1 : 200\\,000`)}`),
      ]),
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ cm}$ be the length on the drawing.`),
        m(`x : 0.4 = 7 : 1 \\implies \\dfrac{x}{0.4} = \\dfrac{7}{1}`),
        m(`x = 7 \\times 0.4 = 2.8`),
        t(`$\\therefore$ The length on the drawing is $2.8\\text{ cm}$.`),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\dfrac{4\\text{ cm}}{\\text{Actual length}} = \\dfrac{1}{200\\,000}`),
        m(`\\text{Actual length} = 4 \\times 200\\,000\\text{ cm} = 800\\,000\\text{ cm} = ${uu(`8\\text{ km}`)}`),
      ]),
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Difference in actual height} = 1.5 \\times 12\\text{ cm} = 18\\text{ cm}`),
        m(`\\text{Actual height of shorter chair} = (80 - 18)\\text{ cm} = ${uu(`62\\text{ cm}`)}`),
      ]),
    }],
  },
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Scale} = \\dfrac{3\\text{ cm}}{1800\\text{ m}} = \\dfrac{3\\text{ cm}}{180\\,000\\text{ cm}}`),
          m(`= \\dfrac{1}{60\\,000} = ${uu(`1 : 60\\,000`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\dfrac{7.5\\text{ cm}}{\\text{Actual length}} = \\dfrac{1}{60\\,000}`),
          m(`\\text{Actual length} = 7.5 \\times 60\\,000\\text{ cm}`),
          m(`= 450\\,000\\text{ cm} = ${uu(`4.5\\text{ km}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Scale} = \\dfrac{5\\text{ cm}}{2.5\\text{ mm}} = \\dfrac{50\\text{ mm}}{2.5\\text{ mm}} = \\dfrac{20}{1} = ${uu(`20 : 1`)}`),
        m(`\\textbf{(b)}\\enspace \\dfrac{4\\text{ mm}}{\\text{Actual width}} = \\dfrac{20}{1}`),
        m(`\\text{Actual width} = \\dfrac{4}{20}\\text{ mm} = ${uu(`0.2\\text{ mm}`)}`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{15}{2b + 1} = \\dfrac{5}{b - 1}`),
        m(`15(b - 1) = 5(2b + 1)`),
        m(`15b - 15 = 10b + 5`),
        m(`5b = 20 \\implies b = ${uu(`4`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{8}{10h - 2} = \\dfrac{2}{h + 4}`),
        m(`8(h + 4) = 2(10h - 2)`),
        m(`8h + 32 = 20h - 4`),
        m(`36 = 12h \\implies h = ${uu(`3`)}`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{2a - b}{3a + b} = \\dfrac{4}{11}`),
        m(`11(2a - b) = 4(3a + b)`),
        m(`22a - 11b = 12a + 4b \\implies 10a = 15b`),
        m(`\\dfrac{a}{b} = \\dfrac{15}{10} = \\dfrac{3}{2} \\implies a : b = ${uu(`3 : 2`)}`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{a + 4b}{2a - b} = \\dfrac{7}{5}`),
        m(`5(a + 4b) = 7(2a - b)`),
        m(`5a + 20b = 14a - 7b \\implies 27b = 9a`),
        m(`\\dfrac{a}{b} = \\dfrac{27}{9} = \\dfrac{3}{1} \\implies a : b = ${uu(`3 : 1`)}`),
      ],
    }],
  },
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        m(`\\dfrac{3m - n}{2m + 6n} = \\dfrac{3}{4}`),
        m(`4(3m - n) = 3(2m + 6n)`),
        m(`12m - 4n = 6m + 18n \\implies 6m = 22n`),
        m(`\\dfrac{m}{n} = \\dfrac{22}{6} = \\dfrac{11}{3} \\implies m : n = ${uu(`11 : 3`)}`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: [
        m(`3(2x - y) = 5(3y + x)`),
        m(`6x - 3y = 15y + 5x \\implies x = 18y`),
        m(`\\dfrac{x}{y} = \\dfrac{18}{1} \\implies x : y = ${uu(`18 : 1`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q29",
    boxes: [{
      bare: true,
      steps: [
        m(`5(x + 2y) = 6(3x - 4y)`),
        m(`5x + 10y = 18x - 24y \\implies 34y = 13x`),
        m(`\\dfrac{x}{y} = \\dfrac{34}{13} \\implies x : y = ${uu(`34 : 13`)}`),
      ],
    }],
  },
  {
    id: "q30",
    boxes: [{
      bare: true,
      steps: [
        m(`6x - 7y = 6(5y - 2x)`),
        m(`6x - 7y = 30y - 12x \\implies 18x = 37y`),
        m(`\\dfrac{x}{y} = \\dfrac{37}{18} \\implies x : y = ${uu(`37 : 18`)}`),
      ],
    }],
  },
  {
    id: "q31",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\textbf{(a)}\\enspace 5(3x - 2y) = 2(2x + 5y)`),
          m(`15x - 10y = 4x + 10y \\implies 11x = 20y`),
          m(`\\dfrac{x}{y} = \\dfrac{20}{11} \\implies x : y = ${uu(`20 : 11`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`**(b)** Let $x = 20k$ and $y = 11k$ ($k \\neq 0$).`),
          m(`(6y - x) : (4x - 3y) = (66k - 20k) : (80k - 33k)`),
          m(`= 46k : 47k = ${uu(`46 : 47`)}`),
        ]),
      },
    ],
  },
  {
    id: "q32",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`3(3x - 2y) = 4(2x + 3y)`),
          m(`9x - 6y = 8x + 12y \\implies x = 18y`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\dfrac{x - 5y}{2x + y} = \\dfrac{18y - 5y}{2(18y) + y}`),
          m(`= \\dfrac{13y}{37y} = ${uu(`\\dfrac{13}{37}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q33",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`7(10x - 3y) = 5(6x + y)`),
          m(`70x - 21y = 30x + 5y \\implies 40x = 26y`),
          m(`\\dfrac{x}{y} = \\dfrac{13}{20} \\implies x : y = 13 : 20`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`Let $x = 13k$ and $y = 20k$ ($k \\neq 0$).`),
          m(`\\dfrac{3x - y}{x + 2y} = \\dfrac{3(13k) - 20k}{13k + 2(20k)} = \\dfrac{19k}{53k} = ${uu(`\\dfrac{19}{53}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q34",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $\\$x$ be the price of the dictionary. Book $= \\$(x - 160)$.`),
          m(`\\dfrac{x - 160}{x} = \\dfrac{3}{7} \\implies 7(x - 160) = 3x`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`7x - 1120 = 3x \\implies 4x = 1120 \\implies x = 280`),
          t(`$\\therefore$ The price of the dictionary is $\\$280$.`),
        ],
      },
    ],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $11k$ and $9k$ be the original numbers of red and blue balls ($k \\neq 0$).`),
        m(`11k - 3 = 9k + 5 \\implies 2k = 8 \\implies k = 4`),
        m(`\\therefore\\; \\text{Original number of blue balls} = 9(4) = ${uu(`36`)}`),
      ],
    }],
  },
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x$ be the number of silver badges. Gold badges $= 3x$.`),
        m(`(3x - 7) : (3x - 7 + x) = 5 : 9 \\implies \\dfrac{3x - 7}{4x - 7} = \\dfrac{5}{9}`),
        m(`9(3x - 7) = 5(4x - 7) \\implies 27x - 63 = 20x - 35`),
        m(`7x = 28 \\implies x = 4`),
        t(`$\\therefore$ The number of silver badges is $4$.`),
      ],
    }],
  },
  {
    id: "q37",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $x\\text{ cm}$ be the shortest part. Longest $= (x + 15)\\text{ cm}$.`),
          m(`\\dfrac{x + 15}{x} = \\dfrac{11}{6} \\implies 6x + 90 = 11x \\implies x = 18`),
          t(`$\\therefore$ The shortest part is $18\\text{ cm}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** Let $y\\text{ cm}$ be the second longest part.`),
          m(`\\dfrac{y}{18} = \\dfrac{7}{6} \\implies y = \\dfrac{7}{6} \\times 18 = 21`),
          t(`$\\therefore$ The second longest part is $21\\text{ cm}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 9 ── */
  {
    id: "q38",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`7y = 3x \\implies \\dfrac{x}{y} = \\dfrac{7}{3} \\implies x : y = 7 : 3`),
          m(`4z = y \\implies \\dfrac{y}{z} = \\dfrac{4}{1} \\implies y : z = 4 : 1`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`x : y = 7 \\times 4 : 3 \\times 4 = 28 : 12`),
          m(`y : z = 4 \\times 3 : 1 \\times 3 = 12 : 3`),
          m(`\\therefore\\; x : y : z = ${uu(`28 : 12 : 3`)}`),
        ],
      },
    ],
  },
  {
    id: "q39",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`7p = 8q \\implies p : q = 8 : 7`),
          m(`8q = 21r \\implies q : r = 21 : 8`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`p : q = 8 \\times 3 : 7 \\times 3 = 24 : 21`),
          m(`q : r = 21 : 8`),
          m(`\\therefore\\; p : q : r = ${uu(`24 : 21 : 8`)}`),
        ],
      },
    ],
  },
  {
    id: "q40",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\dfrac{1}{a} : \\dfrac{1}{b} = b : a = 3 : 8`),
          m(`2b = 3c \\implies \\dfrac{c}{b} = \\dfrac{2}{3} \\implies \\dfrac{1}{b} : \\dfrac{1}{c} = c : b = 2 : 3`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{1}{a} : \\dfrac{1}{b} = 3 : 8,\\quad \\dfrac{1}{b} : \\dfrac{1}{c} = 8 : 12`),
          m(`\\therefore\\; \\dfrac{1}{a} : \\dfrac{1}{b} : \\dfrac{1}{c} = ${uu(`3 : 8 : 12`)}`),
        ],
      },
    ],
  },
  {
    id: "q41",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`a : b = \\dfrac{1}{2} : \\dfrac{1}{5} = 5 : 2 \\implies \\dfrac{1}{a} : \\dfrac{1}{b} = b : a = 2 : 5`),
          m(`4b = 3c \\implies \\dfrac{c}{b} = \\dfrac{4}{3} \\implies \\dfrac{1}{b} : \\dfrac{1}{c} = c : b = 4 : 3`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{1}{a} : \\dfrac{1}{b} = 8 : 20,\\quad \\dfrac{1}{b} : \\dfrac{1}{c} = 20 : 15`),
          m(`\\therefore\\; \\dfrac{1}{a} : \\dfrac{1}{b} : \\dfrac{1}{c} = ${uu(`8 : 20 : 15`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q42",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\dfrac{2}{x} = \\dfrac{4}{5y} \\implies x : y = 5 : 2 = 10 : 4`),
          m(`\\dfrac{4}{5y} = \\dfrac{3}{z} \\implies y : z = 4 : 15`),
          m(`\\therefore\\; x : y : z = 10 : 4 : 15 \\implies ${uu(`y < x < z`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative:** Let $\\dfrac{x}{2} = \\dfrac{y}{0.8} = \\dfrac{z}{3} = k$ ($k > 0$).`),
          m(`x = 2k,\\; y = 0.8k,\\; z = 3k`),
          m(`\\because\\; 0.8k < 2k < 3k \\implies ${uu(`y < x < z`)}`),
        ],
      },
    ],
  },
  {
    id: "q43",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\dfrac{3}{4x} = \\dfrac{2}{y} \\implies x : y = 3 : 8 = 15 : 40`),
          m(`\\dfrac{2}{y} = \\dfrac{6}{5z} \\implies y : z = 5 : 3 = 40 : 24`),
          m(`\\therefore\\; x : y : z = 15 : 40 : 24 \\implies ${uu(`y > z > x`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative:** Let $\\dfrac{x}{0.75} = \\dfrac{y}{2} = \\dfrac{z}{1.2} = k$ ($k > 0$).`),
          m(`x = 0.75k,\\; y = 2k,\\; z = 1.2k`),
          m(`\\because\\; 2k > 1.2k > 0.75k \\implies ${uu(`y > z > x`)}`),
        ],
      },
    ],
  },
  {
    id: "q44",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`x : y = 5 : 12,\\quad y : z = 3 : 10 = 12 : 40`),
          m(`\\therefore\\; x : y : z = 5 : 12 : 40`),
          t(`Let $x = 5k, y = 12k, z = 40k$ ($k \\neq 0$).`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\dfrac{z - y}{2x + y} = \\dfrac{40k - 12k}{2(5k) + 12k}`),
          m(`= \\dfrac{28k}{22k} = ${uu(`\\dfrac{14}{11}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q45",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`x : y = 2 : 5 = 8 : 20,\\quad x : z = 8 : 3`),
          m(`\\therefore\\; x : y : z = 8 : 20 : 3`),
          t(`Let $x = 8k, y = 20k, z = 3k$ ($k \\neq 0$).`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`(4x + 5y) : (5x - 4z) = (32k + 100k) : (40k - 12k)`),
          m(`= 132k : 28k = ${uu(`33 : 7`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 11 ── */
  {
    id: "q46",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`x : y = 3 : 2 = 18 : 12,\\quad y : z = 12 : 7`),
          m(`\\therefore\\; x : y : z = 18 : 12 : 7`),
          t(`Let $x = 18k, y = 12k, z = 7k$ ($k \\neq 0$).`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\dfrac{x + 3z}{2x + 5y} = \\dfrac{18k + 3(7k)}{2(18k) + 5(12k)}`),
          m(`= \\dfrac{39k}{96k} = ${uu(`\\dfrac{13}{32}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q47",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x$ and $y$ be the larger and smaller numbers respectively.`),
        m(`(x + y) : (x - y) = 5 : 2 \\implies \\dfrac{x + y}{x - y} = \\dfrac{5}{2}`),
        m(`2(x + y) = 5(x - y) \\implies 2x + 2y = 5x - 5y`),
        m(`7y = 3x \\implies \\dfrac{x}{y} = \\dfrac{7}{3} \\implies x : y = ${uu(`7 : 3`)}`),
      ],
    }],
  },
  {
    id: "q48",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $3k$ and $7k$ be the two numbers ($k \\neq 0$).`),
          m(`\\dfrac{3k - 6}{7k - 6} = \\dfrac{1}{3} \\implies 9k - 18 = 7k - 6`),
          m(`2k = 12 \\implies k = 6`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`The two numbers are $18$ and $42$.`),
          m(`\\text{Required ratio} = (18 + 6) : (42 + 6)`),
          m(`= 24 : 48 = ${uu(`1 : 2`)}`),
        ]),
      },
    ],
  },
  {
    id: "q49",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\dfrac{720x + 525y}{x + y} = 620`),
          m(`720x + 525y = 620x + 620y`),
          m(`100x = 95y`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{x}{y} = \\dfrac{95}{100} = \\dfrac{19}{20}`),
          m(`\\therefore\\; x : y = ${uu(`19 : 20`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 12 ── */
  {
    id: "q50",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ kg}$ of $A$ and $y\\text{ kg}$ of $B$ be mixed.`),
        m(`\\dfrac{16x + 20y}{x + y} = 17 \\implies 16x + 20y = 17x + 17y`),
        m(`3y = x \\implies \\dfrac{x}{y} = \\dfrac{3}{1} \\implies x : y = ${uu(`3 : 1`)}`),
      ],
    }],
  },
  {
    id: "q51",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $4k$ and $7k$ be the original numbers of male and female participants ($k \\neq 0$).`),
        m(`\\dfrac{4k - 3}{7k - 6} = \\dfrac{7}{12} \\implies 12(4k - 3) = 7(7k - 6)`),
        m(`48k - 36 = 49k - 42 \\implies k = 6`),
        m(`\\therefore\\; \\text{Original participants} = 4k + 7k = 11(6) = ${uu(`66`)}`),
      ],
    }],
  },
  {
    id: "q52",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $9k$ and $5k$ be the original numbers of boys and girls ($k \\neq 0$).`),
        m(`\\dfrac{9k - 8}{5k + 12} = \\dfrac{16}{13} \\implies 13(9k - 8) = 16(5k + 12)`),
        m(`117k - 104 = 80k + 192 \\implies 37k = 296 \\implies k = 8`),
        m(`\\therefore\\; \\text{Original children} = 9k + 5k = 14(8) = ${uu(`112`)}`),
      ],
    }],
  },

  /* ── PAGE 13 ── */
  {
    id: "q53",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $7k$ and $6k$ be the numbers of Chinese and English books this year ($k \\neq 0$).`),
        m(`\\dfrac{7k - 100}{6k - 200} = \\dfrac{5}{4} \\implies 4(7k - 100) = 5(6k - 200)`),
        m(`28k - 400 = 30k - 1000 \\implies 2k = 600 \\implies k = 300`),
        m(`\\therefore\\; \\text{Total books this year} = 7k + 6k = 13(300) = ${uu(`3900`)}`),
      ],
    }],
  },
  {
    id: "q54",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\$5k, \\$6k, \\$9k$ be the original profits of Mr Chan, Mr Wong and Mr Lee ($k \\neq 0$).`),
        m(`\\dfrac{5k + 7000}{6k - 7000} = \\dfrac{6}{5} \\implies 5(5k + 7000) = 6(6k - 7000)`),
        m(`25k + 35\\,000 = 36k - 42\\,000 \\implies 11k = 77\\,000 \\implies k = 7000`),
        m(`\\therefore\\; \\text{Sum of profits} = \\$(5k + 6k + 9k) = \\$20(7000) = ${uu(`\\$140\\,000`)}`),
      ],
    }],
  },
  {
    id: "q55",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ be the number of sheep each farm sold to $R$.`),
          m(`\\dfrac{40 - x}{2x} = \\dfrac{9}{2} \\implies 2(40 - x) = 18x`),
          m(`80 = 20x \\implies x = 4`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`P : Q : R = (28 - 4) : (40 - 4) : 2(4)`),
          m(`= 24 : 36 : 8 = ${uu(`6 : 9 : 2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 14 ── */
  {
    id: "q56",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`**(a)** Let $\\$18k, \\$16k, \\$25k$ be the total values ($k \\neq 0$).`),
          m(`A : B : C = \\dfrac{18k}{12} : \\dfrac{16k}{16} : \\dfrac{25k}{20}`),
          m(`= \\dfrac{3k}{2} : k : \\dfrac{5k}{4} = ${uu(`6 : 4 : 5`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\enspace 18k + 16k + 25k = 4720`),
          m(`59k = 4720 \\implies k = 80`),
          m(`\\text{Postcard } B = \\dfrac{16k}{16} = k = ${uu(`80`)}`),
        ],
      },
    ],
  },
  {
    id: "q57",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Actual length} = 4 \\times 80\\text{ cm} = 320\\text{ cm} = 3.2\\text{ m}`),
        m(`\\text{Actual width} = 3 \\times 80\\text{ cm} = 240\\text{ cm} = 2.4\\text{ m}`),
        m(`\\text{Actual perimeter} = (3.2 + 2.4) \\times 2\\text{ m} = ${uu(`11.2\\text{ m}`)}`),
        m(`\\text{Actual area} = 3.2 \\times 2.4\\text{ m}^2 = ${uu(`7.68\\text{ m}^2`)}`),
      ]),
    }],
  },
  {
    id: "q58",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\dfrac{5\\text{ cm}}{\\text{Actual distance}} = \\dfrac{1}{4000}`),
          m(`\\text{Actual distance} = 5 \\times 4000\\text{ cm}`),
          m(`= 20\\,000\\text{ cm} = ${uu(`200\\text{ m}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\text{Actual side} = \\sqrt{1600}\\text{ m} = 40\\text{ m}`),
          m(`\\text{Side on map} = \\dfrac{40\\text{ m}}{4000} = 0.01\\text{ m} = 1\\text{ cm}`),
          m(`\\text{Area on map} = 1 \\times 1\\text{ cm}^2 = ${uu(`1\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 15 ── */
  {
    id: "q59",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Perimeter on plan} = 2(10.5 + 9)\\text{ cm} = 39\\text{ cm}`),
        m(`\\text{Scale} = \\dfrac{39\\text{ cm}}{78\\text{ m}} = \\dfrac{39\\text{ cm}}{7800\\text{ cm}} = \\dfrac{1}{200} = ${uu(`1 : 200`)}`),
        m(`\\textbf{(b)}\\enspace \\text{Actual area} = (4 \\times 200)(3 \\times 200)\\text{ cm}^2 = 8 \\times 6\\text{ m}^2 = ${uu(`48\\text{ m}^2`)}`),
        m(`\\textbf{(c)}\\enspace \\text{Cost} = \\$325 \\times 48 = ${uu(`\\$15\\,600`)}`),
      ]),
    }],
  },
  {
    id: "q60",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Scale of new map} = \\dfrac{\\frac{3}{4} \\times \\text{original length}}{\\text{actual length}}`),
        m(`= \\dfrac{3}{4} \\times \\dfrac{1}{24\\,000} = \\dfrac{1}{32\\,000} = ${uu(`1 : 32\\,000`)}`),
        m(`\\textbf{(b)}\\enspace \\dfrac{\\text{Length on new map}}{100\\,000\\text{ cm}} = \\dfrac{1}{32\\,000}`),
        m(`\\text{Length on new map} = \\dfrac{100\\,000}{32\\,000}\\text{ cm} = ${uu(`3.125\\text{ cm}`)}`),
      ]),
    }],
  },

  /* ── PAGE 16 ── */
  {
    id: "q61",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Let $x\\text{ cm}$ be the original length. New length $= (x + 8)\\text{ cm}$.`),
        m(`\\text{Original width} = \\dfrac{9x}{16}\\text{ cm},\\quad \\text{New width} = \\dfrac{9(x + 8)}{16}\\text{ cm}`),
        m(`\\text{Change in width} = \\dfrac{9(x + 8) - 9x}{16}\\text{ cm} = \\dfrac{72}{16}\\text{ cm} = ${uu(`4.5\\text{ cm}`)}`),
        t(`**(b)** Let $L\\text{ cm}$ and $W\\text{ cm}$ be the actual length and width.`),
        m(`\\dfrac{6.4}{L} = \\dfrac{1}{10} \\implies L = 64`),
        m(`\\dfrac{64}{W} = \\dfrac{16}{9} \\implies 16W = 576 \\implies W = 36`),
        t(`$\\therefore$ The actual dimensions are $64\\text{ cm} \\times 36\\text{ cm}$.`),
      ]),
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [23.9, 436.0, 3, 0.68],
  q2: [324.2, 435.3, 4, 0.72],
  q3: [23.9, 563.9, 3, 0.68],
  q4: [41.3, 700.8, 4, 0.72],
  q5: [41.3, 81.4, 4, 0.72],
  q6: [41.3, 246.1, 4, 0.72],
  q7: [23.9, 408.9, 3, 0.68],
  q8: [23.9, 543.7, 3, 0.68],
  q9: [41.3, 665.9, 4, 0.72],
  q10: [45.3, 81.1, 6, 0.72],
  q11: [45.3, 279.4, 4, 0.72],
  q12: [45.3, 477.3, 6, 0.72],
  q13: [328.2, 477.9, 4, 0.72],
  q14: [45.3, 640.3, 6, 0.72],
  q15: [328.2, 639.9, 4, 0.72],
  q16: [45.3, 302.0, 6, 0.72],
  q17: [45.3, 475.4, 4, 0.72],
  q18: [45.3, 651.7, 6, 0.72],
  q19: [45.3, 81.2, 4, 0.72],
  q20: [45.3, 219.1, 4, 0.72],
  q21: [45.3, 388.1, 4, 0.72],
  q22: [45.3, 577.6, 4, 0.72],
  q23: [45.3, 117.5, 6, 0.72],
  q24: [328.3, 117.6, 4, 0.72],
  q25: [45.3, 297.3, 6, 0.72],
  q26: [328.3, 297.0, 4, 0.72],
  q27: [45.3, 565.0, 4, 0.72],
  q28: [328.3, 564.8, 4, 0.72],
  q29: [45.3, 81.7, 6, 0.72],
  q30: [328.5, 81.6, 4, 0.72],
  q31: [45.3, 280.8, 6, 0.72],
  q32: [11.6, 523.0, 3, 0.68],
  q33: [45.3, 681.3, 4, 0.72],
  q34: [45.3, 81.4, 6, 0.72],
  q35: [45.3, 243.7, 4, 0.72],
  q36: [45.3, 422.7, 4, 0.72],
  q37: [45.3, 621.7, 6, 0.72],
  q38: [45.3, 80.9, 6, 0.72],
  q39: [45.3, 235.6, 4, 0.72],
  q40: [45.3, 396.3, 4, 0.72],
  q41: [45.3, 612.3, 4, 0.72],
  q42: [11.6, 88.9, 3, 0.68],
  q43: [45.3, 290.0, 4, 0.72],
  q44: [11.6, 481.3, 3, 0.68],
  q45: [45.3, 660.0, 4, 0.72],
  q46: [45.3, 89.4, 4, 0.72],
  q47: [45.3, 270.4, 6, 0.72],
  q48: [45.3, 470.9, 4, 0.72],
  q49: [45.3, 686.4, 6, 0.72],
  q50: [45.3, 81.2, 4, 0.72],
  q51: [45.3, 290.0, 6, 0.72],
  q52: [45.3, 568.0, 4, 0.72],
  q53: [45.3, 80.9, 4, 0.72],
  q54: [45.3, 348.9, 6, 0.72],
  q55: [45.3, 585.7, 4, 0.72],
  q56: [45.3, 81.2, 4, 0.72],
  q57: [45.3, 395.0, 6, 0.72],
  q58: [45.3, 584.9, 4, 0.72],
  q59: [45.3, 80.9, 6, 0.72],
  q60: [45.3, 438.8, 4, 0.72],
  q61: [45.0, 81.4, 4, 0.72],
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
