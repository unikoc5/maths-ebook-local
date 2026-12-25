/**
 * Worked solutions for S2 JM16 (D) Proportion.
 * 33 printed questions (q1–q33).
 * Source ANS fix: Q6(b) introduced variable `t` then switched to `x`; kept `t` consistently.
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          pin(158.8, 705.2, 198.6, 722.7, `$15$`),
          pin(201.4, 705.2, 241.0, 722.7, `$50$`),
        ],
      },
      {
        bare: true,
        left: 264,
        steps: [
          t(`When $x = 9$,`),
          m(`y : 10 = 9 : 6`),
          m(`y = \\frac{9}{6} \\times 10 = ${uu(`15`)}`),
        ],
      },
      {
        bare: true,
        left: 408,
        steps: [
          t(`When $x = 30$,`),
          m(`y : 10 = 30 : 6`),
          m(`y = \\frac{30}{6} \\times 10 = ${uu(`50`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 2 ── */
  {
    id: "q2",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          pin(116.2, 106.2, 155.9, 123.7, `$4$`),
          pin(201.4, 85.8, 241.0, 103.3, `$100$`),
        ],
      },
      {
        bare: true,
        left: 264,
        steps: [
          t(`When $x = 10$,`),
          m(`y : 16 = 10 : 40`),
          m(`y = \\frac{10}{40} \\times 16 = ${uu(`4`)}`),
        ],
      },
      {
        bare: true,
        left: 408,
        steps: [
          t(`When $y = 40$,`),
          m(`x : 40 = 40 : 16`),
          m(`x = \\frac{40}{16} \\times 40 = ${uu(`100`)}`),
        ],
      },
    ],
  },
  {
    id: "q3",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** When $B = 60$,`),
          m(`A : 30 = 60 : 90`),
          m(`A = \\dfrac{60}{90} \\times 30 = ${uu(`20`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** When $A = 54$,`),
          m(`B : 90 = 54 : 30`),
          m(`B = \\dfrac{54}{30} \\times 90 = ${uu(`162`)}`),
        ],
      },
    ],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\$x$ be the cost of $360\\text{ g}$ of red beans.`),
        m(`x : 15 = 360 : 100 \\implies \\dfrac{x}{15} = \\dfrac{360}{100}`),
        m(`x = \\dfrac{360}{100} \\times 15 = 54`),
        t(`$\\therefore$ The cost of $360\\text{ g}$ of red beans is $\\$54$.`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $t\\text{ h}$ be the time taken.`),
        m(`t : 7.5 = 7 : 15 \\implies \\dfrac{t}{7.5} = \\dfrac{7}{15}`),
        m(`t = \\dfrac{7}{15} \\times 7.5 = 3.5`),
        t(`$\\therefore$ It takes $3.5\\text{ h}$ to travel $7\\text{ km}$.`),
      ],
    }],
  },
  {
    id: "q6",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $x$ be the number of pages printed in $15\\text{ min}$.`),
          m(`x : 60 = 15 : 3 \\implies x = \\dfrac{15}{3} \\times 60 = 300`),
          t(`$\\therefore$ The printer can print $300$ pages.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** Let $t\\text{ min}$ be the time taken to print $40$ pages.`),
          m(`t : 3 = 40 : 60 \\implies t = \\dfrac{40}{60} \\times 3 = 2`),
          t(`$\\therefore$ The printer takes $2\\text{ minutes}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $x$ be the turns of the large gear.`),
          m(`x : 4 = 72 : 9 \\implies x = \\dfrac{72}{9} \\times 4 = 32`),
          t(`$\\therefore$ The large gear makes $32$ complete turns.`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\enspace k : 4 = (k + 60) : 9`),
          m(`\\dfrac{k}{4} = \\dfrac{k + 60}{9} \\implies 9k = 4(k + 60)`),
          m(`5k = 240 \\implies k = ${uu(`48`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          pin(158.8, 105.0, 198.6, 122.5, `$20$`),
          pin(201.4, 105.0, 241.0, 122.5, `$5$`),
        ],
      },
      {
        bare: true,
        left: 264,
        steps: [
          t(`When $x = 4$,`),
          m(`y : 40 = 2 : 4`),
          m(`y = \\frac{2}{4} \\times 40 = ${uu(`20`)}`),
        ],
      },
      {
        bare: true,
        left: 408,
        steps: [
          t(`When $x = 16$,`),
          m(`y : 40 = 2 : 16`),
          m(`y = \\frac{2}{16} \\times 40 = ${uu(`5`)}`),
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
          pin(116.2, 220.8, 155.9, 238.1, `$9$`),
          pin(201.4, 241.0, 241.0, 258.5, `$6$`),
        ],
      },
      {
        bare: true,
        left: 264,
        steps: [
          t(`When $y = 16$,`),
          m(`x : 18 = 8 : 16`),
          m(`x = \\frac{8}{16} \\times 18 = ${uu(`9`)}`),
        ],
      },
      {
        bare: true,
        left: 408,
        steps: [
          t(`When $x = 24$,`),
          m(`y : 8 = 18 : 24`),
          m(`y = \\frac{18}{24} \\times 8 = ${uu(`6`)}`),
        ],
      },
    ],
  },
  {
    id: "q10",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\textbf{(a)}\\enspace a : 72 = 90 : 40`),
          m(`a = \\dfrac{90}{40} \\times 72 = ${uu(`162`)}`),
          m(`b : 40 = 108 : 72`),
          m(`b = \\dfrac{108}{72} \\times 40 = ${uu(`60`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\enspace a : 72 = 40 : 90`),
          m(`a = \\dfrac{40}{90} \\times 72 = ${uu(`32`)}`),
          m(`b : 40 = 72 : 108`),
          m(`b = \\dfrac{72}{108} \\times 40 = ${uu(`\\dfrac{80}{3}`)}`),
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
          t(`**(a)** When $N = 24$,`),
          m(`M : 12 = 60 : 24`),
          m(`M = \\dfrac{60}{24} \\times 12 = ${uu(`30`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** When $M = 4$,`),
          m(`N : 60 = 12 : 4`),
          m(`N = \\dfrac{12}{4} \\times 60 = ${uu(`180`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ mL}$ be the volume each child gets.`),
        m(`x : 800 = 6 : 32 \\implies x = \\dfrac{6}{32} \\times 800 = 150`),
        t(`$\\therefore$ Each child gets $150\\text{ mL}$ of orange juice.`),
      ],
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x$ be the number of machines needed.`),
        m(`x : 8 = 20 : 6 \\implies x = \\dfrac{20}{6} \\times 8 = 26\\dfrac{2}{3}`),
        t(`$\\therefore$ At least $27$ machines are needed. The manager's claim is agreed.`),
      ],
    }],
  },
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $n$ be the number of small packs.`),
          m(`n : 15 = 260 : 300 \\implies n = \\dfrac{260}{300} \\times 15 = 13`),
          t(`$\\therefore$ $13$ small packs can be obtained.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** Let $x\\text{ g}$ be the weight of each pack.`),
          m(`x : 260 = 15 : 20 \\implies x = \\dfrac{15}{20} \\times 260 = 195`),
          t(`$\\therefore$ Each small pack weighs $195\\text{ g}$.`),
        ],
      },
    ],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\$x$ be the scholarship received by each student this year.`),
        m(`x : 500 = 20 : (20 + 5) \\implies x = \\dfrac{20}{25} \\times 500 = 400`),
        t(`$\\therefore$ Each student receives $\\$400$ this year.`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q16",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $x\\text{ cm}^3$ be the required volume.`),
          m(`x : 81 = 2000 : 405 \\implies x = \\dfrac{2000}{405} \\times 81 = 400`),
          t(`$\\therefore$ The required volume is $400\\text{ cm}^3$.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** $0.4\\text{ m} = 40\\text{ cm}$. Let $y\\text{ g}$ be the weight.`),
          m(`y : 405 = (40 \\times 40 \\times 40) : 81`),
          m(`y = \\dfrac{64\\,000}{81} \\times 405 = 320\\,000`),
          t(`$\\therefore$ The required weight is $320\\,000\\text{ g}$.`),
        ],
      },
    ],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $n$ be the number of mobile phones assembled in one day.`),
        m(`n : 900 = (20 + 16) : 20 \\implies n = \\dfrac{36}{20} \\times 900 = 1620 > 1600`),
        t(`$\\therefore$ All workers can assemble $1600$ mobile phones in one day.`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        t(`Suppose Peter needs $x\\text{ L}$ of water.`),
        m(`x : 15 = (500 + 700) : 500 \\implies x = \\dfrac{1200}{500} \\times 15 = 36 > 35`),
        t(`$\\therefore$ Peter cannot irrigate all the farmland by using $35\\text{ L}$ of water.`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        t(`Suppose it takes $t\\text{ h}$ more.`),
        m(`(8 + t) : 8 = 36 : (36 - 4) \\implies \\dfrac{8 + t}{8} = \\dfrac{36}{32}`),
        m(`8 + t = \\dfrac{36}{32} \\times 8 = 9 \\implies t = 1`),
        t(`$\\therefore$ It will take $1\\text{ h}$ more.`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $n$ be the number of workers needed.`),
        m(`n : 16 = 6 : 3.5 \\implies n = \\dfrac{6}{3.5} \\times 16 = 27\\dfrac{3}{7}`),
        t(`$\\therefore$ At least $28$ workers are needed.`),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** Let $x\\text{ h}$ be the time taken.`),
        m(`x : 3 = 6 : (6 - 2) \\implies x = \\dfrac{6}{4} \\times 3 = 4.5`),
        t(`$\\therefore$ It takes $4.5\\text{ h}$ to fill up the tank.`),
        t(`**(b)** Suppose $y\\text{ h}$ can be saved.`),
        m(`6 : (6 + 2) = (3 - y) : 3 \\implies 3 - y = \\dfrac{6}{8} \\times 3 = 2.25 \\implies y = 0.75`),
        t(`$\\therefore$ $0.75\\text{ h}$ can be saved.`),
      ],
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q22",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $n$ be the additional workers.`),
          m(`(8 + n) : 8 = 15 : (15 - 3)`),
          m(`8 + n = \\dfrac{15}{12} \\times 8 = 10 \\implies n = 2`),
          t(`$\\therefore$ $2$ additional workers are required.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** Let $x$ be the additional days.`),
          m(`(15 + x) : 15 = 8 : (8 - 2)`),
          m(`15 + x = \\dfrac{8}{6} \\times 15 = 20 \\implies x = 5`),
          t(`$\\therefore$ $5$ additional days are required.`),
        ],
      },
    ],
  },
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** Let $n$ be the number of workers who should be employed.`),
        m(`n : 12 = 8 : 6 \\implies n = \\dfrac{8}{6} \\times 12 = 16`),
        t(`$\\therefore$ $16$ workers should be employed.`),
        t(`**(b)** Let $\\$C$ be the total daily cost of lunch boxes for $16$ workers.`),
        m(`C : 540 = 16 : 12 \\implies C = \\dfrac{16}{12} \\times 540 = 720 > 700`),
        t(`$\\therefore$ The total cost will be more than $\\$700$ each day.`),
      ],
    }],
  },

  /* ── PAGE 9 ── */
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        t(`Suppose there are $n$ volunteers originally.`),
        m(`n : (n + 10) = 200 : (200 + 100) \\implies \\dfrac{n}{n + 10} = \\dfrac{2}{3}`),
        m(`3n = 2(n + 10) \\implies 3n = 2n + 20 \\implies n = 20`),
        t(`$\\therefore$ There are $20$ volunteers originally.`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\$x$ be the original price of a peach.`),
        m(`x : (x + 2) = 20 : 24 \\implies \\dfrac{x}{x + 2} = \\dfrac{5}{6}`),
        m(`6x = 5(x + 2) \\implies 6x = 5x + 10 \\implies x = 10`),
        t(`$\\therefore$ The original price of a peach is $\\$10$.`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $t$ be the original number of days.`),
        m(`(16 + 4) : 16 = t : (t - 5) \\implies \\dfrac{5}{4} = \\dfrac{t}{t - 5}`),
        m(`5(t - 5) = 4t \\implies 5t - 25 = 4t \\implies t = 25`),
        t(`$\\therefore$ The original number of days is $25$.`),
      ],
    }],
  },

  /* ── PAGE 10 ── */
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** Suppose $a$ cakes are made by $4$ patissiers in $8\\text{ h}$.`),
        m(`a : 3 = 8 : 1.5 \\implies a = \\dfrac{8}{1.5} \\times 3 = 16`),
        t(`$\\therefore$ $16$ birthday cakes can be made.`),
        t(`**(b)** Suppose $b$ cakes are made by $10$ patissiers in $8\\text{ h}$.`),
        m(`b : 16 = 10 : 4 \\implies b = \\dfrac{10}{4} \\times 16 = 40`),
        t(`$\\therefore$ $40$ birthday cakes can be made.`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: [
        t(`Suppose $a$ tonnes are processed by $12$ workers in $6$ days.`),
        m(`a : 4 = 12 : 10 \\implies a = \\dfrac{12}{10} \\times 4 = 4.8`),
        t(`Suppose $b$ tonnes are processed by $12$ workers in $2$ weeks ($14$ days).`),
        m(`b : 4.8 = 14 : 6 \\implies b = \\dfrac{14}{6} \\times 4.8 = 11.2`),
        t(`$\\therefore$ $11.2$ tonnes of waste paper can be processed.`),
      ],
    }],
  },

  /* ── PAGE 11 ── */
  {
    id: "q29",
    boxes: [{
      bare: true,
      steps: [
        t(`After $32$ days, remaining stock lasts $320$ employees for $100 - 32 = 68$ days.`),
        t(`Let $n$ be the number of days after $20$ employees join.`),
        m(`n : 68 = 320 : (320 + 20) \\implies n = \\dfrac{320}{340} \\times 68 = 64`),
        t(`$\\therefore$ The remaining stock can last for $64$ days.`),
      ],
    }],
  },
  {
    id: "q30",
    boxes: [{
      bare: true,
      steps: [
        t(`After $15$ days, remaining oil lasts $8$ members for $33 - 15 = 18$ days.`),
        t(`Suppose it lasts $t$ days after $2$ members move out.`),
        m(`t : 18 = 8 : (8 - 2) \\implies t = \\dfrac{8}{6} \\times 18 = 24`),
        t(`$\\therefore$ Total days from end of April $= 15 + 24 = 39$ days (May has $31$ days).`),
        t(`$\\therefore$ The family will run out of oil on $8\\text{th}$ June.`),
      ],
    }],
  },

  /* ── PAGE 12 ── */
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)(i)** Remaining time $= 6 - 2 - 2 = 2$ months (instead of $4$ months).`),
        m(`(6 + t) : 6 = 4 : 2 \\implies 6 + t = \\dfrac{4}{2} \\times 6 = 12 \\implies t = ${uu(`6`)}`),
        t(`**(ii)** Strategy $B$:`),
        m(`(100 + n) : 100 = 4 : 2 \\implies 100 + n = 200 \\implies n = ${uu(`100`)}`),
        h("(b)"),
        m(`\\text{Strategy } A = \\$(35\\,000 \\times 4 + 550 \\times 6 \\times 30 \\times 2) \\times 100`),
        m(`= \\$(140\\,000 + 198\\,000) \\times 100 = \\$33\\,800\\,000`),
        m(`\\text{Strategy } B = \\$(35\\,000 \\times 4 \\times 100 + 35\\,000 \\times 2 \\times 100) = \\$21\\,000\\,000`),
        m(`\\because\\; \\$21\\,000\\,000 < \\$33\\,800\\,000`),
        t(`$\\therefore$ The company should adopt strategy $B$.`),
      ]),
    }],
  },

  /* ── PAGE 13 ── */
  {
    id: "q32",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** Total pages $= 15 \\times 60 = 900$. Let $x\\text{ min}$ be the laser-jet time.`),
        m(`x : 25 = 900 : 625 \\implies x = \\dfrac{900}{625} \\times 25 = 36`),
        t(`$\\therefore$ It takes $36\\text{ min}$ using the laser-jet printer only.`),
        t(`**(b)** Let $y\\text{ min}$ be the time for ink-jet to print $\\dfrac{1}{3}$ of the pages ($300$ pages).`),
        m(`y : 38 = 300 : 456 \\implies y = \\dfrac{300}{456} \\times 38 = 25`),
        m(`\\text{Laser-jet time for } \\dfrac{2}{3} \\text{ of pages} = 36 \\times \\dfrac{2}{3} = 24\\text{ min}`),
        t(`$\\therefore$ Finishing time $= 25\\text{ min}$. Time saved $= 36 - 25 = 11\\text{ min} < 12\\text{ min}$.`),
        t(`$\\therefore$ The secretary's claim is disagreed.`),
      ],
    }],
  },

  /* ── PAGE 14 ── */
  {
    id: "q33",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)(i)** Let $x$ days be required for $100$ skilled workers.`),
        m(`x : 40 = 150 : 100 \\implies x = \\dfrac{150}{100} \\times 40 = ${uu(`60\\text{ days}`)}`),
        t(`**(ii)** Let $y$ days be required for $500$ semi-skilled workers.`),
        m(`y : 50 = 400 : 500 \\implies y = \\dfrac{400}{500} \\times 50 = ${uu(`40\\text{ days}`)}`),
        t(`**(iii)** Combined rate $= \\left(\\dfrac{1}{60} + \\dfrac{1}{40}\\right)\\text{ batch/day} = \\dfrac{1}{24}\\text{ batch/day}$.`),
        m(`\\text{Days required} = \\dfrac{1}{\\frac{1}{24}} = ${uu(`24\\text{ days}`)}`),
        h("(b)"),
        m(`\\text{(a)(i): } \\$800 \\times 100 \\times 60 = \\$4\\,800\\,000`),
        m(`\\text{(a)(ii): } \\$200 \\times 500 \\times 40 = \\$4\\,000\\,000`),
        m(`\\text{(a)(iii): } \\$(800 \\times 100 + 200 \\times 500) \\times 24 = \\$4\\,320\\,000`),
        t(`$\\therefore$ Employment scheme (a)(ii) has the least total labour cost.`),
      ]),
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 687.3, 6, 0.72],
  q2: [41.3, 82.2, 4, 0.72],
  q3: [41.3, 199.1, 4, 0.72],
  q4: [41.3, 364.4, 6, 0.72],
  q5: [41.3, 508.7, 4, 0.72],
  q6: [41.3, 646.7, 4, 0.72],
  q7: [41.3, 80.9, 4, 0.72],
  q8: [27.9, 81.0, 3, 0.68],
  q9: [45.3, 217.2, 4, 0.72],
  q10: [45.3, 348.9, 4, 0.72],
  q11: [45.3, 610.6, 6, 0.72],
  q12: [45.3, 81.5, 6, 0.72],
  q13: [45.3, 240.0, 4, 0.72],
  q14: [45.3, 434.0, 4, 0.72],
  q15: [45.3, 666.8, 4, 0.72],
  q16: [45.3, 117.3, 4, 0.72],
  q17: [45.3, 377.1, 6, 0.72],
  q18: [45.3, 599.1, 4, 0.72],
  q19: [45.3, 80.6, 6, 0.72],
  q20: [45.3, 264.3, 4, 0.72],
  q21: [45.3, 446.3, 4, 0.72],
  q22: [45.3, 80.8, 4, 0.72],
  q23: [45.3, 350.6, 4, 0.72],
  q24: [45.3, 80.5, 6, 0.72],
  q25: [45.3, 313.2, 6, 0.72],
  q26: [45.3, 494.7, 4, 0.72],
  q27: [45.1, 80.0, 4, 0.72],
  q28: [45.1, 422.7, 6, 0.72],
  q29: [45.1, 81.4, 4, 0.72],
  q30: [45.1, 422.6, 4, 0.72],
  q31: [45.3, 81.1, 4, 0.72],
  q32: [45.3, 80.6, 4, 0.72],
  q33: [45.0, 82.1, 4, 0.72],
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
