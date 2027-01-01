/**
 * Worked solutions for S3 JM24 (B) Scientific Notation.
 * Verified against QUE + ANS PDFs (Practice 1-2 + Q1-Q51 = 57 items).
 * Source ANS typo fixed: Q3 (-0.000 000 123) printed 1.23×10^{-7} missing minus sign -> corrected to -1.23×10^{-7}.
 * Diamonds + Challenge interactive tools (26):
 *   q1, q3, q5, q9, q11, q14, q17, q19, q20, q22, q24, q26, q30, q31, q32,
 *   q34, q36, q40, q41, q42, q44, q46, q47, q49, q50, q51.
 * Manim guides (4): q22, q26, q36, q49.
 */

import { m, t } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const B = (steps, extra = {}) => ({ bare: true, ...extra, steps });
const Q = (id, steps, extra = {}) => ({ id, ...extra, boxes: [B(steps)] });
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;

export const SOLUTIONS = [
  /* ── PAGE 2: Practice 1 ── */
  Q("p1a", [m(`= ${uu(`7 \\times 10^4`)}`)]),
  Q("p1b", [m(`= ${uu(`6.8 \\times 10^6`)}`)]),
  Q("p1c", [m(`= ${uu(`3.2 \\times 10^{-3}`)}`)]),
  Q("p1d", [m(`= ${uu(`8.3 \\times 10^{-5}`)}`)]),

  /* ── PAGE 3: Practice 2 & Q1-Q16 ── */
  Q("p2a", [m(`= ${uu(`1.05 \\times 10^{-8}`)}`)]),
  Q("p2b", [m(`= ${uu(`2.592\\,96 \\times 10^{19}`)}`)]),
  Q("q1", [m(`${uu(`6.78 \\times 10^9`)}`)]),
  Q("q2", [m(`${uu(`-7.5086 \\times 10^5`)}`)]),
  Q("q3", [m(`${uu(`-1.23 \\times 10^{-7}`)}`)]),
  Q("q4", [m(`${uu(`1.234\\,56 \\times 10^{-2}`)}`)]),
  Q("q5", [m(`= (3.25 \\times 10^2) \\times 10^8`), m(`= 3.25 \\times 10^{2+8}`), m(`= ${uu(`3.25 \\times 10^{10}`)}`)]),
  Q("q6", [m(`= (4.8 \\times 10^{-3}) \\times 10^{10}`), m(`= 4.8 \\times 10^{-3+10}`), m(`= ${uu(`4.8 \\times 10^7`)}`)]),
  Q("q7", [m(`= (1.405 \\times 10^{-3}) \\times 10^7`), m(`= 1.405 \\times 10^{-3+7}`), m(`= ${uu(`1.405 \\times 10^4`)}`)]),
  Q("q8", [m(`= (1.3579 \\times 10^3) \\times 10^{-6}`), m(`= 1.3579 \\times 10^{3+(-6)}`), m(`= ${uu(`1.3579 \\times 10^{-3}`)}`)]),
  Q("q9", [m(`= (2.46 \\times 10^{-2}) \\times 10^{-5}`), m(`= 2.46 \\times 10^{-2+(-5)}`), m(`= ${uu(`2.46 \\times 10^{-7}`)}`)]),
  Q("q10", [m(`= (-2.490\\,87 \\times 10^3) \\times 10^{-8}`), m(`= -2.490\\,87 \\times 10^{3+(-8)}`), m(`= ${uu(`-2.490\\,87 \\times 10^{-5}`)}`)]),
  Q("q11", [m(`= 9.8 \\times 1000`), m(`= ${uu(`9800`)}`)]),
  Q("q12", [m(`= 7.43 \\times 1\\,000\\,000`), m(`= ${uu(`7\\,430\\,000`)}`)]),
  Q("q13", [m(`= -1.234 \\times 10\\,000\\,000`), m(`= ${uu(`-12\\,340\\,000`)}`)]),
  Q("q14", [m(`= 2.3 \\times 0.001`), m(`= ${uu(`0.0023`)}`)]),
  Q("q15", [m(`= 1.43 \\times 0.000\\,001`), m(`= ${uu(`0.000\\,001\\,43`)}`)]),
  Q("q16", [m(`= -2.047 \\times 0.000\\,000\\,1`), m(`= ${uu(`-0.000\\,000\\,204\\,7`)}`)]),

  /* ── PAGE 4: Q17-Q25 ── */
  Q("q17", [m(`= 9.274\\,830\\,15 \\times 10^8`), m(`= ${uu(`9.27 \\times 10^8`)}\\;(\\text{cor. to 3 sig. fig.})`)]),
  Q("q18", [m(`= (1.379\\,546 \\times 10^6) \\times 10^8`), m(`= 1.379\\,546 \\times 10^{6+8} = 1.379\\,546 \\times 10^{14}`), m(`= ${uu(`1.38 \\times 10^{14}`)}\\;(\\text{cor. to 3 sig. fig.})`)]),
  Q("q19", [m(`= (-1.3829 \\times 10^{-5}) \\times 10^{-7}`), m(`= -1.3829 \\times 10^{-5+(-7)} = -1.3829 \\times 10^{-12}`), m(`= ${uu(`-1.38 \\times 10^{-12}`)}\\;(\\text{cor. to 3 sig. fig.})`)]),
  Q("q20", [m(`= 3 \\times 2.5 \\times 10^{-3} \\times 10^7`), m(`= 7.5 \\times 10^{-3+7}`), m(`= ${uu(`7.5 \\times 10^4`)}`)]),
  Q("q21", [m(`= \\dfrac{8.4}{4} \\times 10^{6-(-2)}`), m(`= ${uu(`2.1 \\times 10^8`)}`)]),
  Q("q22", [m(`= 4 \\times 5.5 \\times 10^4 \\times 10^8`), m(`= 22 \\times 10^{4+8} = 22 \\times 10^{12}`), m(`= (2.2 \\times 10) \\times 10^{12}`), m(`= ${uu(`2.2 \\times 10^{13}`)}`)]),
  Q("q23", [m(`= (2.7 \\div 3) \\times 10^{-5-2}`), m(`= 0.9 \\times 10^{-7}`), m(`= (9 \\times 10^{-1}) \\times 10^{-7}`), m(`= ${uu(`9 \\times 10^{-8}`)}`)]),
  Q("q24", [m(`= (8.7 + 3.4) \\times 10^{-4}`), m(`= 12.1 \\times 10^{-4}`), m(`= (1.21 \\times 10) \\times 10^{-4}`), m(`= ${uu(`1.21 \\times 10^{-3}`)}`)]),
  Q("q25", [m(`= (3.5 - 3.8) \\times 10^5`), m(`= -0.3 \\times 10^5`), m(`= -(3 \\times 10^{-1}) \\times 10^5`), m(`= ${uu(`-3 \\times 10^4`)}`)]),

  /* ── PAGE 5: Q26-Q33 ── */
  Q("q26", [m(`= 0.423 \\times 10^{-12} + 1.62 \\times 10^{-12}`), m(`= (0.423 + 1.62) \\times 10^{-12}`), m(`= ${uu(`2.043 \\times 10^{-12}`)}`)]),
  Q("q27", [m(`= 0.84 \\times 10^7 - 5.6 \\times 10^7`), m(`= (0.84 - 5.6) \\times 10^7`), m(`= ${uu(`-4.76 \\times 10^7`)}`)]),
  Q("q28", [m(`= 3.5 \\times 10^{-7} + 6.1 \\times 10^{-6}`), m(`= 0.35 \\times 10^{-6} + 6.1 \\times 10^{-6}`), m(`= (0.35 + 6.1) \\times 10^{-6} = ${uu(`6.45 \\times 10^{-6}`)}`)]),
  Q("q29", [m(`= 1.4 \\times 10^{-10} - 6 \\times 10^{-11}`), m(`= 14 \\times 10^{-11} - 6 \\times 10^{-11}`), m(`= (14 - 6) \\times 10^{-11} = ${uu(`8 \\times 10^{-11}`)}`)]),
  Q("q30", [m(`= ${uu(`1.61 \\times 10^{-3}`)}\\;(\\text{cor. to 3 sig. fig.})`)]),
  Q("q31", [m(`= ${uu(`9.5 \\times 10^{13}`)}`)]),
  Q("q32", [
    m(`\\text{Distance} = 149\\,000\\,000\\,000\\text{ m} = 1.49 \\times 10^{11}\\text{ m}`),
    m(`= 1.49 \\times 10^{11} \\div 1000\\text{ km}`),
    m(`= ${uu(`1.49 \\times 10^8\\text{ km}`)}`),
  ]),
  Q("q33", [
    m(`\\text{In km: } 6400\\text{ km} = ${uu(`6.4 \\times 10^3\\text{ km}`)}`),
    m(`\\text{In m: } 6.4 \\times 10^3 \\times 1000\\text{ m} = 6.4 \\times 10^3 \\times 10^3\\text{ m} = ${uu(`6.4 \\times 10^6\\text{ m}`)}`),
    m(`\\text{In cm: } 6.4 \\times 10^6 \\times 100\\text{ cm} = 6.4 \\times 10^6 \\times 10^2\\text{ cm} = ${uu(`6.4 \\times 10^8\\text{ cm}`)}`),
  ]),

  /* ── PAGE 6: Q34-Q39 ── */
  Q("q34", [
    m(`= \\dfrac{6.4 \\times 10^4 \\times 2 \\times 10^6}{3.2 \\times 10^8}`),
    m(`= \\dfrac{6.4 \\times 2}{3.2} \\times 10^{4+6-8}`),
    m(`= ${uu(`4 \\times 10^2`)}`),
  ]),
  Q("q35", [
    m(`= \\dfrac{2.4 \\times 10^{-7}}{5 \\times 1.6 \\times 10^2 \\times 10^{-6}}`),
    m(`= \\dfrac{2.4}{5 \\times 1.6} \\times 10^{-7-2-(-6)}`),
    m(`= 0.3 \\times 10^{-3} = ${uu(`3 \\times 10^{-4}`)}`),
  ]),
  Q("q36", [
    m(`= \\dfrac{2 \\times 10^3 - 10^3}{(1.2 + 8.8) \\times 10^9}`),
    m(`= \\dfrac{(2 - 1) \\times 10^3}{10 \\times 10^9} = \\dfrac{10^3}{10^{10}}`),
    m(`= 10^{3-10} = ${uu(`1 \\times 10^{-7}`)}`),
  ]),
  Q("q37", [
    m(`= \\dfrac{7.68 \\times 10^7}{9.2 \\times 10^4 - 12.2 \\times 10^4}`),
    m(`= \\dfrac{7.68 \\times 10^7}{(9.2 - 12.2) \\times 10^4} = \\dfrac{7.68 \\times 10^7}{-3 \\times 10^4}`),
    m(`= \\dfrac{7.68}{-3} \\times 10^{7-4} = ${uu(`-2.56 \\times 10^3`)}`),
  ]),
  Q("q38", [
    m(`= \\left(\\dfrac{5.2}{1.3} \\times 10^{3-(-4)}\\right)^4`),
    m(`= (4 \\times 10^7)^4`),
    m(`= 4^4 \\times 10^{7\\times 4} = 256 \\times 10^{28}`),
    m(`= ${uu(`2.56 \\times 10^{30}`)}`),
  ]),
  Q("q39", [
    m(`= \\left(\\dfrac{2.7 \\times 10^{-4}}{8.1 \\times 10^7}\\right)^{-3} = \\left(\\dfrac{2.7}{8.1} \\times 10^{-4-7}\\right)^{-3}`),
    m(`= \\left(\\dfrac{1}{3} \\times 10^{-11}\\right)^{-3} = \\left(\\dfrac{1}{3}\\right)^{-3} \\times 10^{-11\\times(-3)}`),
    m(`= 27 \\times 10^{33}`),
    m(`= ${uu(`2.7 \\times 10^{34}`)}`),
  ]),

  /* ── PAGE 7: Q40-Q44 ── */
  Q("q40", [m(`= ${uu(`2.20 \\times 10^{28}`)}\\;(\\text{cor. to 3 sig. fig.})`)]),
  Q("q41", [m(`= ${uu(`2.21 \\times 10^{-39}`)}\\;(\\text{cor. to 3 sig. fig.})`)]),
  Q("q42", [m(`= ${uu(`2.7 \\times 10^{-14}`)}`)]),
  Q("q43", [m(`= ${uu(`1.6 \\times 10^{53}`)}`)]),
  {
    id: "q44",
    boxes: [
      B([
        m(`${P("(a)")} 243\\,000 \\times 10^{-2} = (2.43 \\times 10^5) \\times 10^{-2} = ${uu(`2.43 \\times 10^3`)}`),
        m(`0.367 \\times 10^7 = (3.67 \\times 10^{-1}) \\times 10^7 = ${uu(`3.67 \\times 10^6`)}`),
        m(`0.006\\,75 \\times 10^5 = (6.75 \\times 10^{-3}) \\times 10^5 = ${uu(`6.75 \\times 10^2`)}`),
        m(`1853 \\times 10^3 = (1.853 \\times 10^3) \\times 10^3 = ${uu(`1.853 \\times 10^6`)}`),
      ]),
      B([
        m(`${P("(b)")} \\because\\; 6.75 \\times 10^2 < 2.43 \\times 10^3 < 1.853 \\times 10^6 < 3.67 \\times 10^6`),
        m(`\\therefore\\; ${uu(`0.006\\,75 \\times 10^5 < 243\\,000 \\times 10^{-2} < 1853 \\times 10^3 < 0.367 \\times 10^7`)}`),
      ]),
    ],
  },

  /* ── PAGE 8: Q45-Q46 ── */
  {
    id: "q45",
    boxes: [
      B([
        m(`${P("(a)")} -0.000\\,000\\,61 \\times 10^6 = -(6.1 \\times 10^{-7}) \\times 10^6 = ${uu(`-6.1 \\times 10^{-1}`)}`),
        m(`-423\\,000 \\times 10^{-7} = -(4.23 \\times 10^5) \\times 10^{-7} = ${uu(`-4.23 \\times 10^{-2}`)}`),
        m(`-17\\,500\\,000 \\times 10^{-8} = -(1.75 \\times 10^7) \\times 10^{-8} = ${uu(`-1.75 \\times 10^{-1}`)}`),
        m(`-849 \\times 10^{-5} = -(8.49 \\times 10^2) \\times 10^{-5} = ${uu(`-8.49 \\times 10^{-3}`)}`),
      ]),
      B([
        m(`${P("(b)")} \\because\\; -8.49 \\times 10^{-3} > -4.23 \\times 10^{-2} > -1.75 \\times 10^{-1} > -6.1 \\times 10^{-1}`),
        m(`\\therefore\\; ${uu(`-849 \\times 10^{-5} > -423\\,000 \\times 10^{-7} > -17\\,500\\,000 \\times 10^{-8} > -0.000\\,000\\,61 \\times 10^6`)}`),
      ]),
    ],
  },
  Q("q46", [
    m(`\\text{Annual consumption} = 1033.81 \\times 10^6\\text{ m}^3 = 1.033\\,81 \\times 10^9\\text{ m}^3`),
    m(`2700 \\times 3.74 \\times 10^5\\text{ m}^3 = 1.0098 \\times 10^9\\text{ m}^3 < 1.033\\,81 \\times 10^9\\text{ m}^3`),
    t(`i.e. The annual consumption of fresh water is more than $2700$ times the capacity of Shek Lei Pui reservoir.`),
    t(`$\\therefore$ **Amy's claim is agreed.**`),
  ]),

  /* ── PAGE 9: Q47-Q48 ── */
  {
    id: "q47",
    boxes: [
      B([
        t(`**(a)** Weight of a sodium atom`),
        m(`= \\dfrac{2.3 \\times 10^{-2}}{6.023 \\times 10^{23}}\\text{ kg} = \\dfrac{2.3 \\times 10^{-2} \\times 10^3}{6.023 \\times 10^{23}}\\text{ g}`),
        m(`= \\dfrac{23}{6.023 \\times 10^{23}}\\text{ g}`),
        m(`= ${uu(`3.82 \\times 10^{-23}\\text{ g}`)}\\;(\\text{cor. to 3 sig. fig.})`),
      ]),
      B([
        t(`**(b)** Weight of $1.204 \\times 10^{20}$ sodium atoms`),
        m(`= 1.204 \\times 10^{20} \\times \\dfrac{23}{6.023 \\times 10^{23}}\\text{ g}`),
        m(`= \\dfrac{1.204 \\times 23}{6.023} \\times 10^{20-23}\\text{ g}`),
        m(`\\approx 4.60 \\times 10^{-3}\\text{ g} < 2.3 \\times 10^{-2}\\text{ g}`),
        t(`$\\therefore$ **Sally's claim is disagreed.**`),
      ], { left: 298 }),
    ],
  },
  Q("q48", [
    t(`Distance of the Andromeda galaxy from the Earth`),
    m(`= 299\\,792\\,458 \\times (2.537 \\times 10^6) \\times (365.25 \\times 24 \\times 60 \\times 60)\\text{ m}`),
    m(`\\approx 2.40 \\times 10^{22}\\text{ m}`),
    m(`= (2.40 \\times 10^{22}) \\div 10^3\\text{ km}`),
    m(`= ${uu(`2.40 \\times 10^{19}\\text{ km}`)}\\;(\\text{cor. to 3 sig. fig.})`),
  ]),

  /* ── PAGE 10: Q49-Q50 (Challenge Zone) ── */
  {
    id: "q49",
    boxes: [
      B([
        m(`${P("(a)")} (10^{10})^{10^4} = 10^{10 \\times 10^4}`),
        m(`= 10^{10^5} = 10^{100\\,000}`),
        t(`$\\therefore$ **There are $100\\,000$ zeros.**`),
      ]),
      B([
        m(`${P("(b)")} 25^{1024} \\times 8^{683} = (5^2)^{1024} \\times (2^3)^{683}`),
        m(`= 5^{2048} \\times 2^{2049} = 5^{2048} \\times 2^{2048} \\times 2`),
        m(`= (5 \\times 2)^{2048} \\times 2 = 10^{2048} \\times 2`),
        t(`$\\therefore$ **There are $2048$ zeros.**`),
      ], { left: 268 }),
    ],
  },
  Q("q50", [
    m(`\\text{11-year consumption} = (4.56 \\times 10^4)(7.5 \\times 10^6)(11)\\text{ L} = 376.2 \\times 10^{10}\\text{ L} = 3.762 \\times 10^{12}\\text{ L}`),
    m(`\\text{City } X = 1.52 \\times (10^3)^3\\text{ m}^3 = 1.52 \\times 10^9\\text{ m}^3`),
    m(`\\text{City } Y = (1.52 \\times 10^9 + 9.5 \\times 10^8)\\text{ m}^3 = (1.52 + 0.95) \\times 10^9\\text{ m}^3 = 2.47 \\times 10^9\\text{ m}^3`),
    m(`\\text{Total supply} = (1.52 + 2.47) \\times 10^9\\text{ m}^3 = 3.99 \\times 10^9 \\times 10^3\\text{ L} = 3.99 \\times 10^{12}\\text{ L}`),
    m(`\\because\\; 3.99 \\times 10^{12} > 3.762 \\times 10^{12}`),
    t(`$\\therefore$ **The claim is agreed.**`),
  ]),

  /* ── PAGE 11: Q51 (Challenge Zone) ── */
  {
    id: "q51",
    boxes: [
      B([
        t(`**(a)** Number of minutes in one lunar year`),
        m(`= 354 \\times 24 \\times 60\\text{ min} = ${uu(`5.0976 \\times 10^5\\text{ min}`)}`),
      ]),
      B([
        t(`**(b)(i)** Distance travelled by the rocket`),
        m(`= 1.48 \\times 10^4 \\times 3 \\times 24 \\times 60 \\times 60\\text{ m} = 3.836\\,16 \\times 10^9\\text{ m}`),
        m(`= 3.836\\,16 \\times 10^9 \\div 10^3\\text{ km} = ${uu(`3.836\\,16 \\times 10^6\\text{ km}`)}`),
        t(`**(b)(ii)** Time taken by the rocket`),
        m(`= \\dfrac{2.25 \\times 10^8 \\times 10^3}{1.48 \\times 10^4}\\text{ s} \\approx 1.5203 \\times 10^7\\text{ s}`),
        m(`= 1.5203 \\times 10^7 \\div (5.0976 \\times 10^5 \\times 60)\\text{ lunar years}`),
        m(`= ${uu(`0.497\\text{ lunar years}`)}\\;(\\text{cor. to 3 sig. fig.})`),
      ]),
      B([
        t(`**(c)** Time taken by the space shuttle`),
        m(`= \\dfrac{3.836\\,16 \\times 10^9}{1.2 \\times 10^4}\\text{ s} = 3.1968 \\times 10^5\\text{ s} > 2 \\times 10^5\\text{ s}`),
        t(`$\\therefore$ **It takes more than $2 \\times 10^5\\text{ s}$ for a single journey.**`),
      ]),
    ],
  },
];

const UNDER = {
  "p1a": [
    31.4,
    458.7,
    2,
    0.64
  ],
  "p1b": [
    166.4,
    458.7,
    2,
    0.58
  ],
  "p1c": [
    298.4,
    458.7,
    2,
    0.58
  ],
  "p1d": [
    418.4,
    458.7,
    2,
    0.58
  ],
  "p2a": [
    32.4,
    116.9,
    2,
    0.62
  ],
  "p2b": [
    272.4,
    116.9,
    2,
    0.62
  ],
  "q1": [
    17.2,
    210.6,
    2,
    0.6
  ],
  "q2": [
    171.9,
    210.9,
    2,
    0.59
  ],
  "q3": [
    290.8,
    211.1,
    2,
    0.58
  ],
  "q4": [
    442.4,
    210.9,
    2,
    0.58
  ],
  "q5": [
    42.5,
    279.9,
    5,
    0.74
  ],
  "q6": [
    226.4,
    280.2,
    4,
    0.74
  ],
  "q7": [
    408.7,
    280.2,
    4,
    0.74
  ],
  "q8": [
    42.5,
    418.5,
    4,
    0.74
  ],
  "q9": [
    226.4,
    418.5,
    5,
    0.74
  ],
  "q10": [
    408.7,
    418.5,
    4,
    0.74
  ],
  "q11": [
    26.3,
    599.8,
    3,
    0.74
  ],
  "q12": [
    226.4,
    599.3,
    4,
    0.66
  ],
  "q13": [
    408.2,
    599.0,
    4,
    0.66
  ],
  "q14": [
    42.5,
    706.8,
    5,
    0.66
  ],
  "q15": [
    226.4,
    706.8,
    4,
    0.74
  ],
  "q16": [
    408.7,
    707.0,
    4,
    0.74
  ],
  "q17": [
    42.5,
    120.9,
    5,
    0.66
  ],
  "q18": [
    316.4,
    121.9,
    4,
    0.74
  ],
  "q19": [
    42.8,
    249.2,
    5,
    0.74
  ],
  "q20": [
    42.5,
    423.5,
    5,
    0.66
  ],
  "q21": [
    316.4,
    424.2,
    4,
    0.74
  ],
  "q22": [
    42.5,
    545.0,
    6,
    0.74
  ],
  "q23": [
    316.4,
    545.2,
    4,
    0.74
  ],
  "q24": [
    42.3,
    699.5,
    5,
    0.74
  ],
  "q25": [
    316.4,
    699.3,
    4,
    0.74
  ],
  "q26": [
    26.3,
    80.9,
    3,
    0.74
  ],
  "q27": [
    317.6,
    80.4,
    4,
    0.74
  ],
  "q28": [
    42.5,
    193.6,
    4,
    0.74
  ],
  "q29": [
    317.6,
    194.1,
    4,
    0.74
  ],
  "q30": [
    15.6,
    370.7,
    2,
    0.62
  ],
  "q31": [
    294.8,
    372.2,
    2,
    0.58
  ],
  "q32": [
    42.5,
    446.5,
    5,
    0.74
  ],
  "q33": [
    42.5,
    619.0,
    4,
    0.74
  ],
  "q34": [
    42.5,
    130.1,
    5,
    0.74
  ],
  "q35": [
    316.4,
    130.4,
    4,
    0.74
  ],
  "q36": [
    42.5,
    324.2,
    6,
    0.74
  ],
  "q37": [
    316.4,
    324.2,
    4,
    0.74
  ],
  "q38": [
    42.0,
    579.5,
    4,
    0.74
  ],
  "q39": [
    316.4,
    579.8,
    4,
    0.74
  ],
  "q40": [
    14.1,
    135.9,
    2,
    0.64
  ],
  "q41": [
    294.8,
    135.9,
    2,
    0.58
  ],
  "q42": [
    42.5,
    224.2,
    5,
    0.66
  ],
  "q43": [
    317.9,
    223.9,
    4,
    0.74
  ],
  "q44": [
    42.5,
    351.7,
    5,
    0.74
  ],
  "q45": [
    42.5,
    81.4,
    4,
    0.74
  ],
  "q46": [
    42.5,
    489.5,
    5,
    0.74
  ],
  "q47": [
    42.5,
    81.9,
    5,
    0.74
  ],
  "q48": [
    42.5,
    484.2,
    4,
    0.74
  ],
  "q49": [
    42.5,
    117.6,
    6,
    0.74
  ],
  "q50": [
    42.5,
    351.9,
    5,
    0.74
  ],
  "q51": [
    42.5,
    81.9,
    5,
    0.74
  ]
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
