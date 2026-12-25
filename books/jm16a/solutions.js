/**
 * Worked solutions for S2 JM16 (A) Rate.
 * 38 printed questions (q1–q38).
 * Source ANS fix: Q16(b) printed `3 km / 3 h = 11 km/h`; corrected to `33 km / 3 h = 11 km/h`.
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required rate} = \\dfrac{\\$296}{8\\text{ h}}`),
        m(`= ${uu(`\\$37\\text{/h}`)}`),
      ]),
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required rate} = \\dfrac{6600\\text{ g}}{12\\text{ packs}}`),
        m(`= ${uu(`550\\text{ g/pack}`)}`),
      ]),
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required rate} = \\dfrac{180\\text{ viewers}}{15\\text{ min}}`),
        m(`= ${uu(`12\\text{ viewers/min}`)}`),
      ]),
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required rate} = \\dfrac{\\$988}{5\\text{ people}}`),
        m(`= ${uu(`\\$197.6\\text{/person}`)}`),
      ]),
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required rate} = \\dfrac{847\\text{ boxes}}{7\\text{ days}}`),
        m(`= ${uu(`121\\text{ boxes/day}`)}`),
      ]),
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Required rate} = \\dfrac{63\\text{ L}}{\\frac{3500}{1000}\\text{ km}}`),
        m(`= ${uu(`18\\text{ L/km}`)}`),
      ]),
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Speed} = \\dfrac{240 \\times 1000\\text{ m}}{2 \\times 60 \\times 60\\text{ s}}`),
        m(`= ${uu(`33\\dfrac{1}{3}\\text{ m/s}`)}`),
      ]),
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Rate} = \\dfrac{46\\,200\\text{ visitors}}{30\\text{ days}}`),
        m(`= ${uu(`1540\\text{ visitors/day}`)}`),
      ]),
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Reading speed} = \\dfrac{30\\text{ pages}}{15\\text{ min}}`),
        m(`= ${uu(`2\\text{ pages/min}`)}`),
        m(`\\textbf{(b)}\\enspace \\text{Number of pages} = 2 \\times 40\\text{ pages}`),
        m(`= ${uu(`80\\text{ pages}`)}`),
      ]),
    }],
  },
  {
    id: "q10",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Speed} = \\dfrac{96\\text{ km}}{2\\text{ h}}`),
          m(`= ${uu(`48\\text{ km/h}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\text{Time} = \\dfrac{336}{48}\\text{ h}`),
          m(`= ${uu(`7\\text{ h}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Rent per month} = \\dfrac{\\$144\\,000}{1.5 \\times 12}`),
        m(`= \\$8000`),
        m(`\\text{Rent for 9 months} = \\$8000 \\times 9`),
        m(`= ${uu(`\\$72\\,000`)}`),
      ]),
    }],
  },
  {
    id: "q12",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Speed} = \\dfrac{15\\text{ stars}}{30\\text{ min}}`),
          m(`= 0.5\\text{ star/min}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Time} = \\dfrac{100}{0.5}\\text{ min} = 200\\text{ min}`),
          m(`= \\dfrac{200}{60}\\text{ h} = ${uu(`\\dfrac{10}{3}\\text{ h}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Rate} = \\dfrac{4\\text{ cm}^2}{1\\text{ min}}`),
          m(`= \\dfrac{4 \\times 10 \\times 10\\text{ mm}^2}{1\\text{ min}}`),
          m(`= ${uu(`400\\text{ mm}^2\\text{/min}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\text{Rate} = \\dfrac{\\$0.02}{1\\text{ cm}^3}`),
          m(`= \\dfrac{\\$0.02}{\\frac{1}{100 \\times 100 \\times 100}\\text{ m}^3}`),
          m(`= ${uu(`\\$20\\,000\\text{/m}^3`)}`),
        ]),
      },
    ],
  },
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`\\text{Amount in CNY} = \\text{CNY } 0.835 \\times 1600`),
          m(`= ${uu(`\\text{CNY } 1336`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Exchange rate} = \\dfrac{1}{0.835}\\text{ HKD/CNY}`),
          m(`\\text{Amount in HKD} = \\text{HKD } \\dfrac{1}{0.835} \\times 6680`),
          m(`= ${uu(`\\text{HKD } 8000`)}`),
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
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Rate} = \\dfrac{\\text{USD } 50}{\\text{HKD } 400} = ${uu(`0.125\\text{ USD/HKD}`)}`),
          m(`\\textbf{(b)}\\enspace \\text{Rate} = \\dfrac{\\text{EUR } 20}{\\text{HKD } 240} = ${uu(`\\dfrac{1}{12}\\text{ EUR/HKD}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(c)}\\enspace \\text{Rate} = \\dfrac{\\text{USD } 0.125}{\\text{EUR } \\frac{1}{12}}`),
          m(`= ${uu(`1.5\\text{ USD/EUR}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Average speed} = \\dfrac{9\\text{ km}}{1\\text{ h}} = ${uu(`9\\text{ km/h}`)}`),
        h("(b)"),
        m(`\\text{Time remained} = 3\\text{ h},\\quad \\text{Distance remained} = (42 - 9)\\text{ km} = 33\\text{ km}`),
        m(`\\therefore\\; \\text{Average speed in remaining time} = \\dfrac{33\\text{ km}}{3\\text{ h}} = 11\\text{ km/h}`),
        m(`\\text{Required increase} = (11 - 9)\\text{ km/h} = ${uu(`2\\text{ km/h}`)}`),
      ]),
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\enspace \\text{Hourly wage} = \\dfrac{\\$3600}{10 \\times 6\\text{ h}} = ${uu(`\\$60\\text{/h}`)}`),
        t(`**(b)** Let $\\$x\\text{/h}$ be Tom's new hourly wage.`),
        m(`x \\times 8 \\times 5 = 3600`),
        m(`40x = 3600`),
        m(`x = 90`),
        t(`$\\therefore$ Tom should get an hourly wage of $\\$90\\text{/h}$.`),
      ]),
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: align([
        h("(a)"),
        m(`\\text{Flour consumed} = (9700 - 1300)\\text{ g} = 8400\\text{ g}`),
        m(`\\text{Consumption rate} = \\dfrac{8400\\text{ g}}{35\\text{ pizzas}} = ${uu(`240\\text{ g/pizza}`)}`),
        h("(b)"),
        m(`\\text{Flour needed for 5 pizzas} = 5 \\times 240\\text{ g}`),
        m(`= 1200\\text{ g} < 1300\\text{ g}`),
        t(`$\\therefore$ The remaining flour is enough to make 5 more pizzas.`),
      ]),
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{David's typing speed} = \\dfrac{270\\text{ words}}{5\\text{ min}} = 54\\text{ words/min}`),
        m(`\\text{Time required} = \\dfrac{1647}{54}\\text{ min}`),
        m(`= 30.5\\text{ min} > 30\\text{ min}`),
        t(`$\\therefore$ David cannot type 1647 words in half an hour. (Disagree)`),
      ]),
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Sally's speed} = \\dfrac{141\\text{ words}}{3\\text{ min}} = 47\\text{ words/min}`),
        m(`\\text{Ann's speed} = \\dfrac{90\\text{ words}}{108\\text{ s}}`),
        m(`= \\dfrac{90\\text{ words}}{108 \\div 60\\text{ min}} = 50\\text{ words/min}`),
        t(`$\\therefore$ Ann types faster.`),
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
          t(`For almond,`),
          m(`\\text{iron rate} = \\dfrac{5.8\\text{ mg}}{200\\text{ g}}`),
          m(`= 0.029\\text{ mg/g}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`For hazelnut,`),
          m(`\\text{iron rate} = \\dfrac{144\\text{ mg}}{4500\\text{ g}} = 0.032\\text{ mg/g}`),
          t(`$\\therefore$ Hazelnut is richer in iron than almond.`),
        ]),
      },
    ],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)(i)}\\enspace \\text{Thailand} = \\dfrac{\\text{THB } 180}{2\\text{ kg}} = ${uu(`\\text{THB } 90\\text{/kg}`)}`),
        m(`\\textbf{(ii)}\\enspace \\text{Philippines} = \\dfrac{\\text{PHP } 300}{1.2\\text{ kg}} = ${uu(`\\text{PHP } 250\\text{/kg}`)}`),
        h("(b)"),
        m(`\\because\\; \\text{PHP } 1 = \\text{HKD } 0.16`),
        m(`\\therefore\\; \\text{PHP } 250 = \\text{HKD } 0.16 \\times 250 = \\text{HKD } 40`),
        t(`i.e. Price rate in the Philippines $= \\text{HKD } 40\\text{/kg}$`),
        m(`\\because\\; \\text{HKD } 1 = \\text{THB } 4.5 \\implies \\text{THB } 1 = \\text{HKD } \\dfrac{1}{4.5}`),
        m(`\\text{THB } 90 = \\text{HKD } \\dfrac{1}{4.5} \\times 90 = \\text{HKD } 20`),
        t(`i.e. Price rate in Thailand $= \\text{HKD } 20\\text{/kg}$`),
        t(`$\\therefore$ Terry bought dried mango at a lower price rate.`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\enspace \\text{Time} = \\dfrac{450\\text{ m}}{1.5\\text{ m/s}} = ${uu(`300\\text{ s}`)}`),
          m(`\\textbf{(b)}\\enspace \\text{Time} = \\dfrac{450\\text{ m}}{1.2\\text{ m/s}} = ${uu(`375\\text{ s}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(c)}\\enspace \\text{Avg. speed} = \\dfrac{450 \\times 2\\text{ m}}{(300 + 375)\\text{ s}}`),
          m(`= ${uu(`1\\dfrac{1}{3}\\text{ m/s}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Total distance} = (63 \\times 3 + 56 \\times 4)\\text{ km}`),
        m(`= 413\\text{ km}`),
        m(`\\text{Average speed} = \\dfrac{413\\text{ km}}{7\\text{ h}} = ${uu(`59\\text{ km/h}`)}`),
      ]),
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Price rate} = \\dfrac{\\$(40 \\times 3 + 38 \\times 7)}{(3 + 7)\\text{ kg}}`),
        m(`= \\dfrac{\\$386}{10\\text{ kg}} = ${uu(`\\$38.6\\text{/kg}`)}`),
      ]),
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\$x\\text{/kg}$ be the cost of coffee beans $Q$.`),
        m(`\\dfrac{320 \\times 5 + x \\times 3}{5 + 3} = 350`),
        m(`1600 + 3x = 2800`),
        m(`3x = 1200 \\implies x = 400`),
        t(`$\\therefore$ The cost of coffee beans $Q$ is $\\$400\\text{/kg}$.`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\$x\\text{/kg}$ be the price rate of brand $B$ cotton.`),
        m(`\\dfrac{55 \\times 5 + x \\times 2}{5 + 2} = 45`),
        m(`275 + 2x = 315`),
        m(`2x = 40 \\implies x = 20`),
        t(`$\\therefore$ The price rate of brand $B$ cotton is $\\$20\\text{/kg}$.`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Rate of } A = \\dfrac{60\\text{ bottles}}{30\\text{ min}} = 2\\text{ bottles/min}`),
        m(`\\text{Rate of } B = \\dfrac{100\\text{ bottles}}{40\\text{ min}} = 2.5\\text{ bottles/min}`),
        m(`\\text{Combined rate} = (2 + 2.5)\\text{ bottles/min} = 4.5\\text{ bottles/min}`),
        m(`\\text{Time taken} = \\dfrac{810}{4.5}\\text{ min} = 180\\text{ min} = ${uu(`3\\text{ h}`)}`),
      ]),
    }],
  },
  {
    id: "q29",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** Let $x\\text{ m}^2$ be the area of the ceiling.`),
          m(`\\dfrac{x}{4} + \\dfrac{x}{5} = 27`),
          m(`\\left(\\dfrac{x}{4} + \\dfrac{x}{5}\\right) \\times 20 = 27 \\times 20`),
          m(`5x + 4x = 540`),
          m(`9x = 540 \\implies x = 60`),
          t(`$\\therefore$ The area of the ceiling is $60\\text{ m}^2$.`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\enspace \\text{Time taken} = \\dfrac{60}{27}\\text{ h}`),
          m(`= 2\\dfrac{2}{9}\\text{ h} > 2\\text{ h}`),
          t(`$\\therefore$ Mr Chan's claim is disagreed.`),
        ]),
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q30",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $V$ units be the capacity of the tank.`),
          m(`\\text{Rate of pipe } A = \\dfrac{V}{30}\\text{ units/min}`),
          m(`\\text{Rate of pipe } B = \\dfrac{V}{42}\\text{ units/min}`),
          t(`When discharging together,`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Combined rate} = \\left(\\dfrac{V}{30} + \\dfrac{V}{42}\\right)\\text{ units/min}`),
          m(`= \\dfrac{7V + 5V}{210}\\text{ units/min} = \\dfrac{2V}{35}\\text{ units/min}`),
          m(`\\text{Time required} = \\dfrac{V}{\\frac{2V}{35}}\\text{ min} = ${uu(`17.5\\text{ min}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $t\\text{ h}$ be the walking time. Bus time $= \\left(\\dfrac{27}{60} - t\\right)\\text{ h}$.`),
        m(`8t + 70\\left(\\dfrac{27}{60} - t\\right) = 16`),
        m(`8t + 31.5 - 70t = 16`),
        m(`-62t = -15.5 \\implies t = 0.25`),
        t(`$\\therefore$ The boy takes $0.25\\text{ hours}$ (or $15\\text{ minutes}$) to walk.`),
      ],
    }],
  },
  {
    id: "q32",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $t\\text{ h}$ be the time from $X$ to $Y$. Time from $Y$ to $Z = \\left(\\dfrac{176}{60} - t\\right)\\text{ h}$.`),
        m(`60t + 84\\left(\\dfrac{176}{60} - t\\right) = 218`),
        m(`60t + 246.4 - 84t = 218`),
        m(`-24t = -28.4 \\implies t = \\dfrac{71}{60}`),
        t(`$\\therefore$ The vehicle takes $\\dfrac{71}{60}\\text{ hours}$ (or $71\\text{ minutes}$).`),
      ],
    }],
  },

  /* ── PAGE 9 ── */
  {
    id: "q33",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Let $x\\text{ min}$ be the cycling time. Kayaking time $= (1 - 20\\%)x = 0.8x\\text{ min}$.`),
        m(`\\text{Cycling speed} = 30\\text{ km/h} = \\dfrac{30\\,000\\text{ m}}{60\\text{ min}} = 500\\text{ m/min}`),
        m(`500x + 125(0.8x) = 24\\,000`),
        m(`600x = 24\\,000 \\implies x = 40`),
        m(`\\therefore\\; \\text{Cycling time} = ${uu(`40\\text{ min}`)},\\quad \\text{Kayaking time} = 0.8(40) = ${uu(`32\\text{ min}`)}`),
        h("(b)"),
        m(`\\text{Running time} = \\dfrac{5000\\text{ m}}{150\\text{ m/min}} = 33\\dfrac{1}{3}\\text{ min}`),
        m(`\\text{Total time} = \\left(22 + 40 + 32 + 33\\dfrac{1}{3}\\right)\\text{ min}`),
        m(`= 127\\dfrac{1}{3}\\text{ min} < 150\\text{ min} = 2.5\\text{ h}`),
        t(`$\\therefore$ William can finish the quadrathlon within $2.5\\text{ hours}$.`),
      ]),
    }],
  },

  /* ── PAGE 10 ── */
  {
    id: "q34",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ km/h}$ be Rachel's average speed from the park to the library.`),
        m(`4.5 \\times \\dfrac{10}{60} + x \\times \\dfrac{25}{60} = 6.6 \\times \\dfrac{10 + 25}{60}`),
        m(`0.75 + \\dfrac{5x}{12} = 3.85`),
        m(`\\dfrac{5x}{12} = 3.1 \\implies x = 7.44`),
        t(`$\\therefore$ The average speed from the park to the library is $7.44\\text{ km/h}$.`),
      ],
    }],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $x\\text{ km/h}$ be John's average speed from the MTR station to the supermarket.`),
        m(`x \\times \\dfrac{8}{60} + 5.7 \\times \\dfrac{16}{60} = 6.2 \\times \\dfrac{8 + 16}{60}`),
        m(`\\dfrac{2x}{15} + 1.52 = 2.48`),
        m(`\\dfrac{2x}{15} = 0.96 \\implies x = 7.2`),
        t(`$\\therefore$ The average speed from the MTR station to the supermarket is $7.2\\text{ km/h}$.`),
      ],
    }],
  },

  /* ── PAGE 11 ── */
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: align([
        h("(a)"),
        m(`\\text{Total distance} = 4 \\times 40\\text{ km} = 160\\text{ km}`),
        m(`\\text{Time for first } \\dfrac{2}{5} = \\dfrac{\\frac{2}{5} \\times 160\\text{ km}}{48\\text{ km/h}} = ${uu(`1\\dfrac{1}{3}\\text{ h}`)}`),
        h("(b)"),
        m(`\\text{Speed for remaining } \\dfrac{3}{5} = \\dfrac{\\frac{3}{5} \\times 160\\text{ km}}{\\left(4 - 1\\frac{1}{3}\\right)\\text{ h}}`),
        m(`= \\dfrac{96\\text{ km}}{2\\frac{2}{3}\\text{ h}} = ${uu(`36\\text{ km/h}`)}`),
      ]),
    }],
  },
  {
    id: "q37",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Total shirts} = 10x,\\quad \\text{New rate} = 10(1 + 20\\%) = 12\\text{ shirts/day}`),
        m(`\\dfrac{\\frac{3}{5} \\times 10x}{10} + \\dfrac{\\left(1 - \\frac{3}{5}\\right) \\times 10x}{12} = x - 2`),
        m(`\\dfrac{3x}{5} + \\dfrac{x}{3} = x - 2`),
        m(`\\dfrac{14x}{15} = x - 2 \\implies 14x = 15x - 30 \\implies x = 30`),
        m(`\\therefore\\; \\text{Number of shirts} = 10 \\times 30 = ${uu(`300`)}`),
      ]),
    }],
  },

  /* ── PAGE 12 ── */
  {
    id: "q38",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Let $t\\text{ h}$ be the time for Rita to complete $\\dfrac{2}{5}$ of the task alone.`),
          m(`\\text{Rita's rate} = \\dfrac{\\frac{2}{5}\\text{ task}}{t\\text{ h}} = \\dfrac{2}{5t}\\text{ task/h}`),
          m(`\\text{Kristy's rate} = \\dfrac{\\frac{1}{2}\\text{ task}}{t\\text{ h}} = \\dfrac{1}{2t}\\text{ task/h}`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Combined rate} = \\dfrac{\\frac{3}{5}\\text{ task}}{10\\text{ h}} = \\dfrac{3}{50}\\text{ task/h}`),
          m(`\\dfrac{2}{5t} + \\dfrac{1}{2t} = \\dfrac{3}{50} \\implies \\dfrac{9}{10t} = \\dfrac{3}{50}`),
          m(`450 = 30t \\implies t = 15`),
          m(`\\text{Time for Rita alone} = \\dfrac{15}{\\frac{2}{5}}\\text{ h} = ${uu(`37.5\\text{ h}`)}`),
        ]),
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [23.9, 619.7, 3, 0.68],
  q2: [294.4, 619.3, 3, 0.68],
  q3: [43.0, 729.0, 4, 0.65],
  q4: [313.5, 728.7, 4, 0.65],
  q5: [45.3, 103.7, 4, 0.72],
  q6: [294.3, 103.5, 3, 0.68],
  q7: [27.9, 224.5, 3, 0.68],
  q8: [311.7, 224.1, 4, 0.72],
  q9: [45.3, 352.4, 6, 0.72],
  q10: [47.0, 497.0, 4, 0.65],
  q11: [45.3, 602.6, 4, 0.72],
  q12: [27.9, 709.8, 3, 0.68],
  q13: [27.7, 117.3, 3, 0.68],
  q14: [45.1, 245.3, 4, 0.72],
  q15: [45.1, 439.0, 4, 0.72],
  q16: [45.1, 605.0, 6, 0.72],
  q17: [45.3, 81.5, 4, 0.72],
  q18: [45.3, 314.8, 6, 0.72],
  q19: [45.3, 603.1, 4, 0.72],
  q20: [45.3, 80.6, 4, 0.72],
  q21: [45.3, 260.9, 4, 0.72],
  q22: [45.3, 420.6, 4, 0.72],
  q23: [45.3, 81.6, 4, 0.72],
  q24: [45.3, 297.3, 6, 0.72],
  q25: [45.3, 476.2, 4, 0.72],
  q26: [45.3, 618.9, 6, 0.72],
  q27: [45.3, 81.8, 4, 0.72],
  q28: [45.3, 243.3, 6, 0.72],
  q29: [45.3, 495.8, 4, 0.72],
  q30: [45.3, 81.8, 4, 0.72],
  q31: [45.3, 343.6, 6, 0.72],
  q32: [45.3, 585.5, 4, 0.72],
  q33: [45.3, 80.2, 4, 0.72],
  q34: [45.3, 81.4, 6, 0.72],
  q35: [45.3, 459.2, 4, 0.72],
  q36: [45.3, 81.5, 4, 0.72],
  q37: [45.3, 441.9, 4, 0.72],
  q38: [45.0, 91.8, 4, 0.72],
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
