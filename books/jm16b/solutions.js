/**
 * Worked solutions for S2 JM16 (B) Ratio.
 * 62 printed questions (q1–q62; page 1 has concept notes only).
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 2 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: align([
        m(`4 : 64 = \\dfrac{4}{4} : \\dfrac{64}{4}`),
        m(`= ${uu(`1 : 16`)}`),
      ]),
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: align([
        m(`75 : 15 = \\dfrac{75}{15} : \\dfrac{15}{15}`),
        m(`= ${uu(`5 : 1`)}`),
      ]),
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: align([
        m(`0.5 : 0.8 = 0.5 \\times 10 : 0.8 \\times 10`),
        m(`= ${uu(`5 : 8`)}`),
      ]),
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: align([
        m(`0.24 : 0.52 = 24 : 52`),
        m(`= \\dfrac{24}{4} : \\dfrac{52}{4} = ${uu(`6 : 13`)}`),
      ]),
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\dfrac{1}{2} : \\dfrac{3}{4} = \\dfrac{1}{2} \\times 4 : \\dfrac{3}{4} \\times 4`),
        m(`= ${uu(`2 : 3`)}`),
      ]),
    }],
  },
  {
    id: "q6",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`\\dfrac{5}{6} : \\dfrac{10}{3}`),
        m(`= \\dfrac{5}{6} \\times 6 : \\dfrac{10}{3} \\times 6`),
        m(`= 5 : 20`),
        m(`= \\dfrac{5}{5} : \\dfrac{20}{5} = ${uu(`1 : 4`)}`),
      ]),
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: align([
        m(`14\\% : 56\\% = 14 : 56`),
        m(`= \\dfrac{14}{14} : \\dfrac{56}{14} = ${uu(`1 : 4`)}`),
      ]),
    }],
  },
  {
    id: "q8",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`6\\text{ kg} : 900\\text{ g}`),
        m(`= 6000\\text{ g} : 900\\text{ g}`),
        m(`= \\dfrac{6000}{300} : \\dfrac{900}{300} = ${uu(`20 : 3`)}`),
      ]),
    }],
  },
  {
    id: "q9",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`5\\text{ km} : 600\\text{ m}`),
        m(`= 5000\\text{ m} : 600\\text{ m}`),
        m(`= \\dfrac{5000}{200} : \\dfrac{600}{200} = ${uu(`25 : 3`)}`),
      ]),
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Marked price} : \\text{selling price} = \\$200 : \\$140`),
        m(`= 200 : 140 = \\dfrac{200}{20} : \\dfrac{140}{20} = ${uu(`10 : 7`)}`),
      ]),
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required ratio} = 8 : 4`),
        m(`= \\dfrac{8}{4} : \\dfrac{4}{4} = ${uu(`2 : 1`)}`),
      ]),
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Number of boys} = 20 - 8 = 12`),
        m(`\\text{Boys} : \\text{girls} = 12 : 8 = \\dfrac{12}{4} : \\dfrac{8}{4} = ${uu(`3 : 2`)}`),
      ]),
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Black} : \\text{blue} = 6 : 12`),
          m(`= \\dfrac{6}{6} : \\dfrac{12}{6} = ${uu(`1 : 2`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\text{Total pens} = 6 + 12 = 18`),
          m(`\\text{Blue} : \\text{total} = 12 : 18 = \\dfrac{12}{6} : \\dfrac{18}{6} = ${uu(`2 : 3`)}`),
        ]),
      },
    ],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{May} : \\text{Tom} = (46 - 6)\\text{ kg} : (46 + 8)\\text{ kg}`),
        m(`= 40 : 54 = \\dfrac{40}{2} : \\dfrac{54}{2} = ${uu(`20 : 27`)}`),
      ]),
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Chinese books} = 40 + 12 = 52,\\quad \\text{Total} = 40 + 52 = 92`),
        m(`\\text{Chinese} : \\text{total} = 52 : 92 = \\dfrac{52}{4} : \\dfrac{92}{4} = ${uu(`13 : 23`)}`),
      ]),
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{TV} : \\text{football} = 1\\text{ h } 15\\text{ min} : 2\\text{ h}`),
        m(`= 75\\text{ min} : 120\\text{ min} = \\dfrac{75}{15} : \\dfrac{120}{15} = ${uu(`5 : 8`)}`),
      ]),
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Juice} : \\text{soda} = 0.4\\text{ L} : 320\\text{ mL} = 400\\text{ mL} : 320\\text{ mL}`),
        m(`= \\dfrac{400}{80} : \\dfrac{320}{80} = ${uu(`5 : 4`)}`),
        m(`\\textbf{(b)}\\enspace \\text{Juice} : \\text{drink} = 0.4\\text{ L} : (0.4\\text{ L} + 320\\text{ mL}) = 400\\text{ mL} : 720\\text{ mL}`),
        m(`= \\dfrac{400}{80} : \\dfrac{720}{80} = ${uu(`5 : 9`)}`),
      ]),
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q18",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Smaller square} = 40 \\times \\dfrac{5}{5 + 11}\\text{ m}`),
          m(`= 40 \\times \\dfrac{5}{16}\\text{ m} = ${uu(`12.5\\text{ m}`)}`),
          m(`\\text{Larger square} = (40 - 12.5)\\text{ m} = ${uu(`27.5\\text{ m}`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $5k\\text{ m}$ and $11k\\text{ m}$ be the perimeters ($k \\neq 0$).`),
          m(`5k + 11k = 40 \\implies 16k = 40 \\implies k = 2.5`),
          m(`\\text{Smaller} = 5(2.5) = ${uu(`12.5\\text{ m}`)},\\quad \\text{Larger} = 11(2.5) = ${uu(`27.5\\text{ m}`)}`),
        ],
      },
    ],
  },
  {
    id: "q19",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Paved part} = 6 \\times \\dfrac{5}{5 + 7}\\text{ km} = ${uu(`2.5\\text{ km}`)}`),
          m(`\\text{Unpaved part} = (6 - 2.5)\\text{ km} = ${uu(`3.5\\text{ km}`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $5k\\text{ km}$ and $7k\\text{ km}$ be the lengths ($k \\neq 0$).`),
          m(`5k + 7k = 6 \\implies 12k = 6 \\implies k = 0.5`),
          m(`\\text{Paved} = 5(0.5) = ${uu(`2.5\\text{ km}`)},\\quad \\text{Unpaved} = 7(0.5) = ${uu(`3.5\\text{ km}`)}`),
        ],
      },
    ],
  },
  {
    id: "q20",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $\\$S$ be the total amount.`),
          m(`S \\times \\dfrac{9}{7 + 9} = 765`),
          m(`S \\times \\dfrac{9}{16} = 765 \\implies S = 1360`),
          t(`$\\therefore$ The total amount is $\\$1360$.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $\\$7k$ and $\\$9k$ be donations $A$ and $B$ ($k \\neq 0$).`),
          m(`9k = 765 \\implies k = 85`),
          m(`\\text{Total} = \\$(7k + 9k) = \\$16(85) = ${uu(`\\$1360`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ marks be the full marks.`),
          m(`x \\times \\dfrac{3}{7 + 3} = 15`),
          m(`x \\times \\dfrac{3}{10} = 15 \\implies x = 50`),
          t(`$\\therefore$ The full marks are $50$ marks.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $7k$ and $3k$ be the marks for $A$ and $B$ ($k \\neq 0$).`),
          m(`3k = 15 \\implies k = 5`),
          m(`\\text{Full marks} = 7k + 3k = 10(5) = ${uu(`50\\text{ marks}`)}`),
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
          t(`Let $p\\text{ cm}$ be the perimeter. Length $+$ width $= \\dfrac{p}{2}\\text{ cm}$.`),
          m(`\\dfrac{p}{2} \\times \\dfrac{6}{6 + 5} = 18 \\implies \\dfrac{3p}{11} = 18`),
          m(`3p = 198 \\implies p = 66`),
          t(`$\\therefore$ The perimeter is $66\\text{ cm}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $6k\\text{ cm}$ and $5k\\text{ cm}$ be the length and width ($k \\neq 0$).`),
          m(`6k = 18 \\implies k = 3`),
          m(`\\text{Perimeter} = 2(6k + 5k) = 22(3) = ${uu(`66\\text{ cm}`)}`),
        ],
      },
    ],
  },
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace 20 : 12 : 36 = \\dfrac{20}{4} : \\dfrac{12}{4} : \\dfrac{36}{4}`),
          m(`= ${uu(`5 : 3 : 9`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace 7 : 28 : 21 = \\dfrac{7}{7} : \\dfrac{28}{7} : \\dfrac{21}{7}`),
          m(`= ${uu(`1 : 4 : 3`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q24",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace 0.4 : 0.7 : 0.1 = 0.4 \\times 10 : 0.7 \\times 10 : 0.1 \\times 10`),
          m(`= ${uu(`4 : 7 : 1`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace 2 : 0.8 : 0.45 = 200 : 80 : 45`),
          m(`= \\dfrac{200}{5} : \\dfrac{80}{5} : \\dfrac{45}{5} = ${uu(`40 : 16 : 9`)}`),
        ]),
      },
    ],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\dfrac{1}{5} : 1 : \\dfrac{5}{6} = \\dfrac{1}{5} \\times 30 : 1 \\times 30 : \\dfrac{5}{6} \\times 30 = ${uu(`6 : 30 : 25`)}`),
        m(`\\textbf{(b)}\\enspace \\dfrac{4}{3} : \\dfrac{3}{8} : \\dfrac{1}{4} = \\dfrac{4}{3} \\times 24 : \\dfrac{3}{8} \\times 24 : \\dfrac{1}{4} \\times 24 = ${uu(`32 : 9 : 6`)}`),
      ]),
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace 80\\text{ g} : 4\\text{ kg} : 180\\text{ g} = 80\\text{ g} : 4000\\text{ g} : 180\\text{ g}`),
        m(`= \\dfrac{80}{20} : \\dfrac{4000}{20} : \\dfrac{180}{20} = ${uu(`4 : 200 : 9`)}`),
        m(`\\textbf{(b)}\\enspace 2\\text{ km} : 6000\\text{ cm} : 800\\text{ m} = 2000\\text{ m} : 60\\text{ m} : 800\\text{ m}`),
        m(`= \\dfrac{2000}{20} : \\dfrac{60}{20} : \\dfrac{800}{20} = ${uu(`100 : 3 : 40`)}`),
      ]),
    }],
  },
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Chocolate} : \\text{butter} : \\text{matcha} = 8 : 20 : (60 - 8 - 20)`),
        m(`= 8 : 20 : 32 = \\dfrac{8}{4} : \\dfrac{20}{4} : \\dfrac{32}{4} = ${uu(`2 : 5 : 8`)}`),
      ]),
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{May} : \\text{John} : \\text{Jane} = 40\\text{ min} : 1\\text{ h} : 1\\text{ h } 20\\text{ min}`),
        m(`= 40\\text{ min} : 60\\text{ min} : 80\\text{ min}`),
        m(`= \\dfrac{40}{20} : \\dfrac{60}{20} : \\dfrac{80}{20} = ${uu(`2 : 3 : 4`)}`),
      ]),
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q29",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Games lost} = 102 \\times \\dfrac{8}{6 + 3 + 8}`),
          m(`= 102 \\times \\dfrac{8}{17} = ${uu(`48`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $6k, 3k, 8k$ be the games ($k \\neq 0$).`),
          m(`6k + 3k + 8k = 102 \\implies 17k = 102 \\implies k = 6`),
          m(`\\text{Games lost} = 8(6) = ${uu(`48`)}`),
        ],
      },
    ],
  },
  {
    id: "q30",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Sum of angles} = 180^\\circ`),
          m(`\\text{Smallest angle} = 180^\\circ \\times \\dfrac{3}{6 + 11 + 3}`),
          m(`= 180^\\circ \\times \\dfrac{3}{20} = ${uu(`27^\\circ`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $6k, 11k, 3k$ be the angles ($k \\neq 0^\\circ$).`),
          m(`6k + 11k + 3k = 180^\\circ \\; (\\angle\\text{ sum of } \\triangle)`),
          m(`20k = 180^\\circ \\implies k = 9^\\circ`),
          m(`\\text{Smallest angle} = 3(9^\\circ) = ${uu(`27^\\circ`)}`),
        ],
      },
    ],
  },
  {
    id: "q31",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x\\text{ g}$ be the weight of the sandwich.`),
          m(`x \\times \\dfrac{3}{3 + 4 + 2} = 80 \\implies x \\times \\dfrac{3}{9} = 80`),
          m(`x = 240`),
          t(`$\\therefore$ The weight of the sandwich is $240\\text{ g}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $3k, 4k, 2k$ g be the weights ($k \\neq 0$).`),
          m(`3k = 80 \\implies k = \\dfrac{80}{3}`),
          m(`\\text{Total} = (3k + 4k + 2k)\\text{ g} = 9 \\times \\dfrac{80}{3}\\text{ g} = ${uu(`240\\text{ g}`)}`),
        ],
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
          t(`Let $x\\text{ cm}$ be the total length of the wire.`),
          m(`x \\times \\dfrac{2}{4 + 5 + 2} = 4 \\times 4 \\implies x \\times \\dfrac{2}{11} = 16`),
          m(`x = 88`),
          t(`$\\therefore$ The total length of the wire is $88\\text{ cm}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**Alternative ($k$-method):** Let $4k, 5k, 2k$ cm be the lengths ($k \\neq 0$).`),
          m(`2k = 4 \\times 4 \\implies k = 8`),
          m(`\\text{Total} = (4k + 5k + 2k)\\text{ cm} = 11(8)\\text{ cm} = ${uu(`88\\text{ cm}`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q33",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\textbf{(a)}\\enspace a : b = 1 : 2,\\; b : c = 2 : 7`),
          m(`\\therefore\\; a : b : c = ${uu(`1 : 2 : 7`)}`),
          m(`\\textbf{(c)}\\enspace a : c = 2 : 9,\\; b : c = 4 : 9`),
          m(`\\therefore\\; a : b : c = ${uu(`2 : 4 : 9`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\enspace a : c = 4 : 5,\\; b : c = 1 : 5`),
          m(`\\therefore\\; a : b : c = ${uu(`4 : 1 : 5`)}`),
        ],
      },
    ],
  },
  {
    id: "q34",
    boxes: [{
      bare: true,
      steps: [
        m(`a : b = 1 \\times 3 : 4 \\times 3 = 3 : 12`),
        m(`a : c = 3 : 5`),
        m(`\\therefore\\; a : b : c = ${uu(`3 : 12 : 5`)}`),
      ],
    }],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: [
        m(`p : q = 2 \\times 2 : 3 \\times 2 = 4 : 6`),
        m(`q : r = 6 : 7`),
        m(`\\therefore\\; p : q : r = ${uu(`4 : 6 : 7`)}`),
      ],
    }],
  },
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: [
        m(`p : r = 3 : 22`),
        m(`q : r = 6 \\times 2 : 11 \\times 2 = 12 : 22`),
        m(`\\therefore\\; p : q : r = ${uu(`3 : 12 : 22`)}`),
      ],
    }],
  },
  {
    id: "q37",
    boxes: [{
      bare: true,
      steps: [
        m(`a : b = 5 \\times 3 : 4 \\times 3 = 15 : 12`),
        m(`b : c = 3 \\times 4 : 7 \\times 4 = 12 : 28`),
        m(`\\therefore\\; a : b : c = ${uu(`15 : 12 : 28`)}`),
      ],
    }],
  },

  /* ── PAGE 9 ── */
  {
    id: "q38",
    boxes: [{
      bare: true,
      steps: [
        m(`a : c = 9 : 2 = 9 \\times 2 : 2 \\times 2 = 18 : 4`),
        m(`a : b = 2 : 9 = 2 \\times 9 : 9 \\times 9 = 18 : 81`),
        m(`\\therefore\\; a : b : c = ${uu(`18 : 81 : 4`)}`),
      ],
    }],
  },
  {
    id: "q39",
    boxes: [{
      bare: true,
      steps: [
        m(`x : z = 9 : 10 = 9 \\times 3 : 10 \\times 3 = 27 : 30`),
        m(`y : z = 4 : 15 = 4 \\times 2 : 15 \\times 2 = 8 : 30`),
        m(`\\therefore\\; x : y : z = ${uu(`27 : 8 : 30`)}`),
      ],
    }],
  },
  {
    id: "q40",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: [
        m(`a : c = \\dfrac{1}{6} \\times 30 : \\dfrac{1}{5} \\times 30`),
          m(`= 5 : 6 = 20 : 24`),
        m(`b : c = \\dfrac{1}{4} \\times 12 : \\dfrac{2}{3} \\times 12`),
          m(`= 3 : 8 = 9 : 24`),
        m(`\\therefore\\; a : b : c = ${uu(`20 : 9 : 24`)}`),
      ],
    }],
  },
  {
    id: "q41",
    boxes: [{
      bare: true,
      steps: [
        m(`x : y = \\dfrac{3}{4} \\times 20 : \\dfrac{2}{5} \\times 20 = 15 : 8 = 45 : 24`),
        m(`y : z = \\dfrac{3}{7} \\times 56 : \\dfrac{1}{8} \\times 56 = 24 : 7`),
        m(`\\therefore\\; x : y : z = ${uu(`45 : 24 : 7`)}`),
      ],
    }],
  },
  {
    id: "q42",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\dfrac{12}{5} : 3.4 = \\dfrac{12}{5} : \\dfrac{34}{10}`),
          m(`= \\dfrac{12}{5} : \\dfrac{17}{5} = ${uu(`12 : 17`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace 0.45 : \\dfrac{1}{3} = \\dfrac{9}{20} : \\dfrac{1}{3}`),
          m(`= \\dfrac{9}{20} \\times 60 : \\dfrac{1}{3} \\times 60 = ${uu(`27 : 20`)}`),
        ]),
      },
    ],
  },
  {
    id: "q43",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace 300\\text{ cm}^2 : 0.5\\text{ m}^2 = 300\\text{ cm}^2 : 5000\\text{ cm}^2`),
          m(`= \\dfrac{300}{100} : \\dfrac{5000}{100} = ${uu(`3 : 50`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace 60\\text{ km/h} : 20\\text{ m/s} = \\dfrac{60 \\times 1000}{3600}\\text{ m/s} : 20\\text{ m/s}`),
          m(`= \\dfrac{50}{3} : 20 = 50 : 60 = ${uu(`5 : 6`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q44",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace 0.44 : 1\\dfrac{3}{5} : 4.5 = \\dfrac{11}{25} : \\dfrac{8}{5} : \\dfrac{9}{2}`),
          m(`= \\dfrac{11}{25} \\times 50 : \\dfrac{8}{5} \\times 50 : \\dfrac{9}{2} \\times 50`),
          m(`= ${uu(`22 : 80 : 225`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace 2.4 : 5.6 : 1\\dfrac{1}{7} = \\dfrac{12}{5} : \\dfrac{28}{5} : \\dfrac{8}{7}`),
          m(`= 84 : 196 : 40`),
          m(`= \\dfrac{84}{4} : \\dfrac{196}{4} : \\dfrac{40}{4} = ${uu(`21 : 49 : 10`)}`),
        ]),
      },
    ],
  },
  {
    id: "q45",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace 100\\text{ mm}^2 : 10\\text{ cm}^2 : 0.01\\text{ m}^2`),
        m(`= 100 : 1000 : 10\\,000`),
        m(`= ${uu(`1 : 10 : 100`)}`),
        m(`\\textbf{(b)}\\enspace 0.006\\text{ m}^3 : 40\\text{ cm}^3 : 960\\text{ mm}^3`),
        m(`= 6\\,000\\,000 : 40\\,000 : 960`),
        m(`= \\dfrac{6\\,000\\,000}{320} : \\dfrac{40\\,000}{320} : \\dfrac{960}{320} = ${uu(`18\\,750 : 125 : 3`)}`),
      ]),
    }],
  },
  {
    id: "q46",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Rate of } A = \\dfrac{520\\,000\\text{ mL}}{2.5\\text{ h}} = \\dfrac{520\\text{ L}}{2.5\\text{ h}} = 208\\text{ L/h}`),
          m(`\\text{Rate of } B = \\dfrac{480\\text{ L}}{2\\text{ h}} = 240\\text{ L/h}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\therefore\\; \\text{Rate of } A : \\text{rate of } B = 208 : 240`),
          m(`= \\dfrac{208}{16} : \\dfrac{240}{16} = ${uu(`13 : 15`)}`),
        ]),
      },
    ],
  },
  {
    id: "q47",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Shop } A = \\dfrac{\\$200}{5\\text{ kg}} = \\$40\\text{/kg}`),
          m(`\\text{Shop } B = \\dfrac{\\$36}{0.8\\text{ kg}} = \\$45\\text{/kg}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\therefore\\; \\text{Shop } A : \\text{shop } B = 40 : 45`),
          m(`= \\dfrac{40}{5} : \\dfrac{45}{5} = ${uu(`8 : 9`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 11 ── */
  {
    id: "q48",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let $4k$ and $5k$ be the times taken by Christopher and Andrew ($k \\neq 0$).`),
        m(`\\text{Christopher's speed} : \\text{Andrew's speed} = \\dfrac{4000}{4k} : \\dfrac{4000}{5k}`),
        m(`= 1000 : 800 = \\dfrac{1000}{200} : \\dfrac{800}{200} = ${uu(`5 : 4`)}`),
      ]),
    }],
  },
  {
    id: "q49",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Students} = 1260 \\times \\dfrac{8}{1 + 8} = 1120`),
          m(`\\text{Male students} = 1120 \\times \\dfrac{4}{4 + 3} = ${uu(`640`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\text{Teachers} = 1260 - 1120 = 140`),
          m(`\\text{Female students} = 1120 - 640 = 480`),
          m(`\\text{Teachers} : \\text{female} = 140 : 480 = ${uu(`7 : 24`)}`),
        ]),
      },
    ],
  },
  {
    id: "q50",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x$ be the total number of students.`),
          m(`\\text{Boys} = x \\times \\dfrac{7}{7 + 5} = \\dfrac{7x}{12}`),
          m(`\\text{Girls} = x \\times \\dfrac{5}{7 + 5} = \\dfrac{5x}{12}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{7x}{12} - \\dfrac{5x}{12} = 6`),
          m(`\\dfrac{2x}{12} = 6 \\implies x = 36`),
          t(`$\\therefore$ There are $36$ students in the class.`),
        ],
      },
    ],
  },
  {
    id: "q51",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\text{Sleeping} = 24 \\times \\dfrac{3}{8} = 9\\text{ h}`),
          m(`\\text{Working} = 24 \\times 50\\% = 12\\text{ h}`),
          m(`\\text{Other} = 24 - 9 - 12 = 3\\text{ h}`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Required ratio} = 9 : 12 : 3`),
          m(`= \\dfrac{9}{3} : \\dfrac{12}{3} : \\dfrac{3}{3} = ${uu(`3 : 4 : 1`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 12 ── */
  {
    id: "q52",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Cup } A = 250 \\times \\dfrac{3}{3 + 2}\\text{ mL} = 150\\text{ mL}`),
        m(`\\text{Original cup } B = (250 - 150)\\text{ mL} = 100\\text{ mL}`),
        m(`\\text{New cup } B = (100 - 25)\\text{ mL} = 75\\text{ mL}`),
        m(`\\therefore\\; \\text{Cup } A : \\text{cup } B : \\text{cup } C = 150 : 75 : 25`),
        m(`= \\dfrac{150}{25} : \\dfrac{75}{25} : \\dfrac{25}{25} = ${uu(`6 : 3 : 1`)}`),
      ]),
    }],
  },
  {
    id: "q53",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Let $a, b, c$ be Annie's, Bella's and Cathy's shares.`),
        m(`a : c = 3 : 5,\\quad b : c = 2 : 1 = 10 : 5`),
        m(`\\therefore\\; \\text{Annie} : \\text{Bella} : \\text{Cathy} = ${uu(`3 : 10 : 5`)}`),
        h("(b)"),
        m(`\\text{Annie's share} = 90 \\times \\dfrac{3}{3 + 10 + 5} = 90 \\times \\dfrac{3}{18} = 15`),
        m(`\\text{Bella's share} = 90 \\times \\dfrac{10}{3 + 10 + 5} = 90 \\times \\dfrac{10}{18} = 50`),
        t(`$\\therefore$ Bella has $50 - 15 = 35$ more pieces than Annie ($\\neq 40$).`),
        t(`$\\therefore$ Bella's claim is disagreed.`),
      ]),
    }],
  },

  /* ── PAGE 13 ── */
  {
    id: "q54",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\text{City } A : \\text{city } C = 4 : 1`),
          m(`\\text{City } A : \\text{city } B = 2 : 1 = 4 : 2`),
          m(`\\therefore\\; A : B : C = 4 : 2 : 1`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\text{City } A = 2100 \\times \\dfrac{4}{4 + 2 + 1} = ${uu(`1200\\text{ km}^2`)}`),
          m(`\\text{City } B = 2100 \\times \\dfrac{2}{7} = ${uu(`600\\text{ km}^2`)}`),
          m(`\\text{City } C = 2100 - 1200 - 600 = ${uu(`300\\text{ km}^2`)}`),
        ]),
      },
    ],
  },
  {
    id: "q55",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`x^\\circ + y^\\circ + z^\\circ = 360^\\circ \\; (\\angle\\text{s at a pt.})`),
          m(`x = 360 \\times \\dfrac{6}{6 + 5 + 7} = 120`),
          m(`y = 360 \\times \\dfrac{5}{6 + 5 + 7} = 100`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`z = 360 - 120 - 100 = 140`),
          m(`2x - y + 3z = 2(120) - 100 + 3(140)`),
          m(`= ${uu(`560`)}`),
        ]),
      },
    ],
  },
  {
    id: "q56",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Abby} : \\text{Boris} : \\text{Cindy} = \\dfrac{1}{3} : \\dfrac{1}{4} : \\left(1 - \\dfrac{1}{3} - \\dfrac{1}{4}\\right)`),
          m(`= \\dfrac{1}{3} : \\dfrac{1}{4} : \\dfrac{5}{12} = ${uu(`4 : 3 : 5`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          t(`**(b)** Let $\\$x$ be the sum of money.`),
          m(`\\dfrac{5x}{12} - \\dfrac{3x}{12} = 400 \\implies \\dfrac{2x}{12} = 400 \\implies x = 2400`),
          t(`$\\therefore$ The sum of money is $\\$2400$.`),
        ],
      },
    ],
  },

  /* ── PAGE 14 ── */
  {
    id: "q57",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $n$ be the total number of coins.`),
          m(`\\$1\\text{ coins} = n \\times \\dfrac{5}{10} = \\dfrac{n}{2}`),
          m(`\\$2\\text{ coins} = n \\times \\dfrac{2}{10} = \\dfrac{n}{5}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`1 \\times \\dfrac{n}{2} - 2 \\times \\dfrac{n}{5} = 30`),
          m(`\\dfrac{n}{2} - \\dfrac{2n}{5} = 30 \\implies \\dfrac{n}{10} = 30 \\implies n = 300`),
          t(`$\\therefore$ Fiona has $300$ coins altogether.`),
        ],
      },
    ],
  },
  {
    id: "q58",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $n$ be the total number of members.`),
          m(`\\text{Adults} = \\dfrac{4n}{11},\\quad \\text{Children} = \\dfrac{7n}{11}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`300 \\times \\dfrac{4n}{11} + 210 \\times \\dfrac{7n}{11} = 13\\,350`),
          m(`\\dfrac{2670n}{11} = 13\\,350 \\implies n = 55`),
          t(`$\\therefore$ There are $55$ members in the tour group.`),
        ],
      },
    ],
  },
  {
    id: "q59",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $n$ be the total number of chickens and sheep.`),
          m(`\\text{Chickens} = \\dfrac{125n}{127},\\quad \\text{Sheep} = \\dfrac{2n}{127}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`2 \\times \\dfrac{125n}{127} + 4 \\times \\dfrac{2n}{127} = 1548`),
          m(`\\dfrac{258n}{127} = 1548 \\implies n = 762`),
          m(`\\text{Chickens} = \\dfrac{125(762)}{127} = ${uu(`750`)},\\quad \\text{Sheep} = 762 - 750 = ${uu(`12`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 15 ── */
  {
    id: "q60",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $n$ be the total number of bikes.`),
          m(`\\text{Regular} = \\dfrac{10n}{20} = \\dfrac{n}{2},\\quad \\text{Kids} = \\dfrac{7n}{20},\\quad \\text{Road} = \\dfrac{3n}{20}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`90 \\times \\dfrac{n}{2} + 80 \\times \\dfrac{7n}{20} + 150 \\times \\dfrac{3n}{20} = 11\\,460`),
          m(`45n + 28n + \\dfrac{45n}{2} = 11\\,460 \\implies \\dfrac{191n}{2} = 11\\,460 \\implies n = 120`),
          t(`$\\therefore$ The total number of bikes is $120$.`),
        ],
      },
    ],
  },
  {
    id: "q61",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $x, y, z$ be the original numbers of milk bread, raisin bread and cheese sticks.`),
          m(`x : y = 7 : 6,\\quad y : z = 3 : 1 = 6 : 2 \\implies x : y : z = 7 : 6 : 2`),
          t(`Let $n$ be the total number of bags.`),
          m(`\\text{Milk} = \\dfrac{7n}{15},\\quad \\text{Raisin} = \\dfrac{2n}{5},\\quad \\text{Cheese} = \\dfrac{2n}{15}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`18\\left(\\dfrac{7n}{15} - 6\\right) + 24\\left(\\dfrac{2n}{5}\\right) + 8\\left(\\dfrac{2n}{15} - 3\\right) = 6446`),
          m(`\\dfrac{42n}{5} - 108 + \\dfrac{48n}{5} + \\dfrac{16n}{15} - 24 = 6446`),
          m(`\\dfrac{286n}{15} = 6578 \\implies n = 345`),
          m(`\\text{Milk} = ${uu(`161`)},\\quad \\text{Raisin} = ${uu(`138`)},\\quad \\text{Cheese} = ${uu(`46`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 16 ── */
  {
    id: "q62",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Area of } \\triangle AEB : \\text{area of } \\triangle DEB = \\dfrac{1}{2} AE \\cdot BE : \\dfrac{1}{2} ED \\cdot BE`),
          m(`= AE : ED = ${uu(`1 : 4`)}`),
          t(`**(b)** Let $F$ be a point on $AC$ such that $DF \\perp AC$.`),
          m(`\\text{Area of } \\triangle ABD : \\text{area of } \\triangle BCD = \\dfrac{1}{2} AB \\cdot DF : \\dfrac{1}{2} BC \\cdot DF`),
          m(`= AB : BC = ${uu(`1 : 3`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`**(c)** Let $x$ sq. units be the area of $\\triangle AEB$.`),
          m(`\\dfrac{\\text{Area of } \\triangle AEB}{\\text{Area of } \\triangle DEB} = \\dfrac{1}{4} \\implies \\text{Area of } \\triangle DEB = 4x`),
          m(`\\dfrac{\\text{Area of } \\triangle ABD}{\\text{Area of } \\triangle BCD} = \\dfrac{1}{3} \\implies \\dfrac{x + 4x}{\\text{Area of } \\triangle BCD} = \\dfrac{1}{3}`),
          m(`\\text{Area of } \\triangle BCD = 15x`),
          m(`\\therefore\\; \\text{Area of } \\triangle AEB : \\text{area of } \\triangle BCD = x : 15x = ${uu(`1 : 15`)}`),
        ]),
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [27.9, 107.2, 3, 0.68],
  q2: [207.5, 106.3, 2, 0.68],
  q3: [389.9, 106.1, 3, 0.68],
  q4: [45.3, 197.2, 4, 0.72],
  q5: [207.5, 197.2, 3, 0.68],
  q6: [407.3, 197.3, 4, 0.72],
  q7: [45.3, 337.8, 4, 0.72],
  q8: [207.5, 338.0, 3, 0.68],
  q9: [407.3, 338.0, 4, 0.72],
  q10: [27.9, 473.8, 3, 0.68],
  q11: [45.3, 592.6, 4, 0.72],
  q12: [45.3, 715.7, 4, 0.72],
  q13: [45.3, 80.9, 4, 0.72],
  q14: [27.9, 231.5, 3, 0.68],
  q15: [45.3, 351.3, 4, 0.72],
  q16: [45.3, 510.7, 4, 0.72],
  q17: [45.3, 640.7, 4, 0.72],
  q18: [45.3, 333.2, 6, 0.72],
  q19: [45.3, 495.2, 4, 0.72],
  q20: [45.3, 657.3, 6, 0.72],
  q21: [45.3, 81.6, 4, 0.72],
  q22: [45.3, 261.3, 4, 0.72],
  q23: [27.9, 720.1, 3, 0.68],
  q24: [45.3, 81.7, 4, 0.72],
  q25: [27.9, 209.7, 3, 0.68],
  q26: [45.3, 348.6, 4, 0.72],
  q27: [45.3, 517.0, 4, 0.72],
  q28: [45.3, 682.5, 4, 0.72],
  q29: [45.3, 82.1, 4, 0.72],
  q30: [45.3, 246.3, 6, 0.72],
  q31: [45.3, 423.4, 6, 0.72],
  q32: [45.3, 621.7, 4, 0.72],
  q33: [27.9, 368.6, 3, 0.68],
  q34: [45.3, 511.3, 6, 0.72],
  q35: [328.3, 510.8, 4, 0.72],
  q36: [45.3, 665.7, 4, 0.72],
  q37: [328.3, 665.9, 6, 0.72],
  q38: [45.3, 81.6, 4, 0.72],
  q39: [328.3, 81.6, 4, 0.72],
  q40: [45.3, 265.1, 4, 0.72],
  q41: [328.3, 265.8, 4, 0.72],
  q42: [45.3, 532.9, 4, 0.72],
  q43: [45.3, 649.3, 6, 0.72],
  q44: [45.3, 81.8, 4, 0.72],
  q45: [45.3, 237.3, 4, 0.72],
  q46: [45.3, 439.4, 6, 0.72],
  q47: [45.3, 654.9, 4, 0.72],
  q48: [45.3, 81.7, 4, 0.72],
  q49: [45.3, 240.3, 6, 0.72],
  q50: [45.3, 465.4, 4, 0.72],
  q51: [45.3, 648.0, 4, 0.72],
  q52: [45.3, 81.6, 6, 0.72],
  q53: [45.3, 387.2, 6, 0.72],
  q54: [45.3, 81.8, 4, 0.72],
  q55: [45.3, 352.1, 4, 0.72],
  q56: [45.3, 549.9, 6, 0.72],
  q57: [45.3, 80.4, 4, 0.72],
  q58: [45.3, 261.0, 6, 0.72],
  q59: [45.3, 477.4, 4, 0.72],
  q60: [45.3, 81.5, 6, 0.72],
  q61: [45.3, 350.4, 4, 0.72],
  q62: [45.3, 81.8, 4, 0.72],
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
