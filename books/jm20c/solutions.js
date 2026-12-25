/**
 * Worked solutions for S2 JM20 (C) Converse of Pythagoras' Theorem.
 * 20 printed questions (q1–q20).
 */

import { m, t, h, align, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: align([
        m(`AC^2 + BC^2 = 7^2 + 6^2`),
        m(`= 49 + 36 = 85`),
        m(`AB^2 = 8^2 = 64`),
        m(`\\because\\; AC^2 + BC^2 \\neq AB^2`),
        t(`$\\therefore\\; \\triangle ABC$ is not a right-angled triangle.`),
      ]),
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: align([
        m(`EF^2 + FD^2 = (\\sqrt{48})^2 + 4^2 = 48 + 16 = 64`),
        m(`DE^2 = 8^2 = 64`),
        m(`\\because\\; EF^2 + FD^2 = DE^2`),
        t(`$\\therefore\\; \\triangle DEF$ is a right-angled triangle, where $\\angle F = 90^\\circ$.`, `(converse of Pyth. theorem)`),
      ]),
    }],
  },
  {
    id: "q3",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`14^2 + 48^2 = 196 + 2304 = 2500`),
          m(`50^2 = 2500`),
          m(`\\because\\; 14^2 + 48^2 = 50^2`),
          t(`$\\therefore$ It is a right-angled triangle.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`17^2 + 62^2 = 289 + 3844 = 4133`),
          m(`65^2 = 4225`),
          m(`\\because\\; 17^2 + 62^2 \\neq 65^2`),
          t(`$\\therefore$ It is not a right-angled triangle.`),
        ]),
      },
    ],
  },

  /* ── PAGE 2 ── */
  {
    id: "q4",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`PQ^2 + QR^2 = (8x)^2 + (15x)^2 = 289x^2`),
          m(`PR^2 = (17x)^2 = 289x^2`),
          m(`\\because\\; PQ^2 + QR^2 = PR^2`),
          t(`$\\therefore\\; \\triangle PQR$ is a right-angled triangle.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Area of } \\triangle PQR = \\frac{1}{2} \\times PQ \\times QR`),
          m(`= \\frac{1}{2} \\times 8x \\times 15x\\text{ sq. units}`),
          m(`= ${uu(`60x^2\\text{ sq. units}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q5",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`AB^2 + AC^2 = [(35x)^2 + (12x)^2]\\text{ cm}^2 = 1369x^2\\text{ cm}^2`),
          m(`BC^2 = (37x)^2\\text{ cm}^2 = 1369x^2\\text{ cm}^2`),
          m(`\\because\\; AB^2 + AC^2 = BC^2`),
          t(`$\\therefore\\; \\triangle ABC$ is a right-angled triangle.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\frac{1}{2} \\times 35x \\times 12x = 52.5`),
          m(`210x^2 = 52.5`),
          m(`x^2 = 0.25`),
          m(`x = ${uu(`0.5`)}`),
        ]),
      },
    ],
  },
  {
    id: "q6",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ACD$,`),
          m(`AC^2 + AD^2 = CD^2`, `(Pyth. theorem)`),
          m(`AC = \\sqrt{34^2 - 30^2} = \\sqrt{256} = ${uu(`16`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`In $\\triangle ABC$,`),
          m(`AC^2 + BC^2 = 16^2 + 12^2 = 400`),
          m(`AB^2 = 20^2 = 400`),
          m(`\\because\\; AC^2 + BC^2 = AB^2`),
          t(`$\\therefore\\; \\triangle ABC$ is a right-angled triangle.`, `(converse of Pyth. theorem)`),
        ]),
      },
    ],
  },
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ABC$,`),
          m(`AC^2 + BC^2 = AB^2`, `(Pyth. theorem)`),
          m(`AC = \\sqrt{37^2 - 35^2} = \\sqrt{144} = ${uu(`12`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`In $\\triangle ADE$,`),
          m(`AD^2 + DE^2 = (12 + 8)^2 + 21^2 = 841`),
          m(`AE^2 = 29^2 = 841`),
          m(`\\because\\; AD^2 + DE^2 = AE^2`),
          t(`$\\therefore\\; \\triangle ADE$ is a right-angled triangle.`, `(converse of Pyth. theorem)`),
        ]),
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ABC$,`),
          m(`AB^2 + BC^2 = 30^2 + 16^2 = 1156`),
          m(`AC^2 = 34^2 = 1156`),
          m(`\\because\\; AB^2 + BC^2 = AC^2`),
          t(`$\\therefore\\; \\triangle ABC$ is a right-angled triangle.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`In $\\triangle ABD$,`),
          m(`AB^2 + BD^2 = AD^2`, `(Pyth. theorem)`),
          m(`BD = \\sqrt{50^2 - 30^2} = \\sqrt{1600} = 40`),
          m(`\\therefore\\; x = BD - BC = 40 - 16 = ${uu(`24`)}`),
        ]),
      },
    ],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: align([
        h("(a)"),
        t(`In $\\triangle ACD$,`),
        m(`AC^2 + AD^2 = (3 + 15)^2 + (6 + 6)^2 = 324 + 144 = 468`),
        m(`CD^2 = (\\sqrt{468})^2 = 468`),
        m(`\\because\\; AC^2 + AD^2 = CD^2`),
        t(`$\\therefore\\; \\triangle ACD$ is a right-angled triangle, where $\\angle CAD = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        h("(b)"),
        t(`In $\\triangle ABE$,`),
        m(`BE^2 = AB^2 + AE^2`, `(Pyth. theorem)`),
        m(`x = \\sqrt{3^2 + 6^2} = \\sqrt{45} = ${uu(`6.7`)} \\text{ (cor. to 1 d.p.)}`),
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
          h("(a)"),
          t(`In $\\triangle PQS$,`),
          m(`PS^2 + QS^2 = (40^2 + 42^2)\\text{ cm}^2 = 3364\\text{ cm}^2`),
          m(`PQ^2 = 58^2\\text{ cm}^2 = 3364\\text{ cm}^2`),
          m(`\\because\\; PS^2 + QS^2 = PQ^2`),
          t(`$\\therefore\\; \\triangle PQS$ is right-angled, where $\\angle PSQ = 90^\\circ$.`, `(converse of Pyth. theorem)`),
          m(`\\angle PSR = 180^\\circ - 90^\\circ = 90^\\circ`, `(adj. ∠s on st. line)`),
          t(`$\\therefore\\; \\triangle PRS$ is also a right-angled triangle.`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`In $\\triangle PRS$,`),
          m(`RS = \\sqrt{41^2 - 40^2}\\text{ cm} = 9\\text{ cm}`, `(Pyth. theorem)`),
          m(`QR = (42 + 9)\\text{ cm} = 51\\text{ cm}`),
          m(`\\text{Area of } \\triangle PQR = \\frac{1}{2} \\times 51 \\times 40\\text{ cm}^2`),
          m(`= ${uu(`1020\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q11",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)(i)"),
          t(`In $\\triangle ADC$,`),
          m(`AD^2 + DC^2 = (8^2 + 15^2)\\text{ cm}^2 = 289\\text{ cm}^2`),
          m(`AC^2 = 17^2\\text{ cm}^2 = 289\\text{ cm}^2`),
          m(`\\because\\; AD^2 + DC^2 = AC^2`),
          t(`$\\therefore\\; \\angle ADC = 90^\\circ$.`, `(converse of Pyth. theorem)`),
          h("(a)(ii)"),
          m(`\\frac{1}{2}(BD + 15) \\times 8 = 84 \\implies BD + 15 = 21`),
          m(`BD = ${uu(`6\\text{ cm}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\angle ADB + \\angle ADC = 180^\\circ \\implies \\angle ADB = 90^\\circ`, `(adj. ∠s on st. line)`),
          t(`In $\\triangle ABD$,`),
          m(`AB^2 = AD^2 + BD^2`, `(Pyth. theorem)`),
          m(`AB = \\sqrt{8^2 + 6^2}\\text{ cm}`),
          m(`= \\sqrt{100}\\text{ cm}`),
          m(`= ${uu(`10\\text{ cm}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q12",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)(i)"),
          m(`AB = \\frac{17}{40}k\\text{ cm},\\; BC = \\frac{3}{8}k\\text{ cm},\\; AC = \\frac{1}{5}k\\text{ cm}`),
          h("(a)(ii)"),
          m(`AC^2 + BC^2 = \\left[\\left(\\frac{1}{5}k\\right)^2 + \\left(\\frac{3}{8}k\\right)^2\\right]\\text{cm}^2 = \\frac{289}{1600}k^2\\text{ cm}^2`),
          m(`AB^2 = \\left(\\frac{17}{40}k\\right)^2\\text{cm}^2 = \\frac{289}{1600}k^2\\text{ cm}^2`),
          t(`$\\because\\; AC^2 + BC^2 = AB^2$, $\\therefore\\; \\angle BCA = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`BC = \\frac{3}{8}(20)\\text{ cm} = 7.5\\text{ cm}`),
          m(`AC = \\frac{1}{5}(20)\\text{ cm} = 4\\text{ cm}`),
          m(`\\text{Area of } \\triangle ABC = \\frac{1}{2} \\times 7.5 \\times 4\\text{ cm}^2`),
          m(`= ${uu(`15\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`Let $AB = 7k$, $BC = 24k$, $AC = 25k$ ($k > 0$).`),
          m(`AB^2 + BC^2 = (7k)^2 + (24k)^2 = 625k^2`),
          m(`AC^2 = (25k)^2 = 625k^2`),
          m(`\\because\\; AB^2 + BC^2 = AC^2`),
          t(`$\\therefore\\; \\triangle ABC$ is right-angled, where $\\angle ABC = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\frac{1}{2} \\times 7k \\times 24k = 21 \\implies 84k^2 = 21`),
          m(`k^2 = \\frac{1}{4} \\implies k = \\frac{1}{2}`),
          m(`\\text{Perimeter} = (7k + 24k + 25k)\\text{ cm} = 56\\left(\\frac{1}{2}\\right)\\text{ cm}`),
          m(`= ${uu(`28\\text{ cm}`)}`),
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
          m(`MN = PR = 12\\text{ cm},\\; MR = NP = 8\\text{ cm}`),
          t(`In $\\triangle MNO$, $OM = \\sqrt{12^2 + 6^2} = \\sqrt{180}\\text{ cm}$ (Pyth. theorem).`),
          t(`In $\\triangle MRQ$, $MQ = \\sqrt{8^2 + 9^2} = \\sqrt{145}\\text{ cm}$ (Pyth. theorem).`),
          t(`In $\\triangle OPQ$, $OQ = \\sqrt{(8-6)^2 + (12-9)^2} = \\sqrt{13}\\text{ cm}$ (Pyth. theorem).`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle MOQ$,`),
          m(`MQ^2 + OQ^2 = (145 + 13)\\text{ cm}^2 = 158\\text{ cm}^2`),
          m(`OM^2 = 180\\text{ cm}^2`),
          m(`\\because\\; MQ^2 + OQ^2 \\neq OM^2`),
          t(`$\\therefore\\; \\triangle MOQ$ is not a right-angled triangle.`),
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
          t(`Join $BD$. In $\\triangle BCD$,`),
          m(`BD = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5`, `(Pyth. theorem)`),
          t(`In $\\triangle ABD$,`),
          m(`BD^2 + AB^2 = 5^2 + 12^2 = 169`),
          m(`AD^2 = 13^2 = 169`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\because\\; BD^2 + AB^2 = AD^2`),
          t(`$\\therefore\\; \\angle ABD = 90^\\circ$.`, `(converse of Pyth. theorem)`),
          m(`\\text{Area of } ABCD = \\text{area of } \\triangle ABD - \\text{area of } \\triangle BCD`),
          m(`= \\left(\\frac{1}{2} \\times 12 \\times 5 - \\frac{1}{2} \\times 3 \\times 4\\right)\\text{ sq. units}`),
          m(`= ${uu(`24\\text{ sq. units}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q16",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`In $\\triangle BDF$,`),
          m(`BD = \\sqrt{5^2 + (\\sqrt{28})^2} = \\sqrt{53}`, `(Pyth. theorem)`),
          t(`In $\\triangle BCD$,`),
          m(`BC^2 + CD^2 = 2^2 + 7^2 = 53 = BD^2`),
          t(`$\\therefore\\; \\angle BCD = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ACE$,`),
          m(`AE^2 = AC^2 + CE^2`, `(Pyth. theorem)`),
          m(`AE = \\sqrt{(5 + 2)^2 + (7 + 6)^2}`),
          m(`= \\sqrt{7^2 + 13^2}`),
          m(`= ${uu(`\\sqrt{218}`)}`),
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
        steps: align([
          h("(a)"),
          t(`In $\\triangle PRQ$ and $\\triangle TSQ$,`),
          m(`\\angle PRQ = \\angle TSQ`, `(given)`),
          m(`\\angle PQR = \\angle TQS`, `(common ∠)`),
          m(`\\angle QPR = 180^\\circ - \\angle PRQ - \\angle PQR = \\angle QTS`, `(∠ sum of △)`),
          m(`\\therefore\\; \\triangle PRQ \\sim \\triangle TSQ`, `(AAA)`),
          h("(b)(i)"),
          m(`PR^2 + QR^2 = 33^2 + 56^2 = 4225 = 65^2 = PQ^2`),
          t(`$\\therefore\\; \\triangle PRQ$ is a right-angled triangle, where $\\angle PRQ = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)(ii)"),
          m(`\\frac{QS}{QR} = \\frac{ST}{RP} \\implies \\frac{QS}{56} = \\frac{13.2}{33}`, `(corr. sides, ~ △s)`),
          m(`QS = 22.4\\text{ cm}`),
          m(`\\angle TSQ = \\angle PRQ = 90^\\circ`, `(corr. ∠s, ~ △s)`),
          m(`\\text{Area of } \\triangle QST = \\frac{1}{2} \\times 22.4 \\times 13.2\\text{ cm}^2`),
          m(`= ${uu(`147.84\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q18",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`AB^2 + AC^2 = 9^2 + 40^2 = 1681 = 41^2 = BC^2`),
          t(`$\\therefore\\; \\angle BAC = 90^\\circ = \\angle BCD$.`, `(converse of Pyth. theorem)`),
          t(`In $\\triangle ABC$ and $\\triangle CBD$, $\\angle ACB = \\angle CDB$ (given), $\\angle BAC = \\angle BCD$,`),
          m(`\\angle ABC = \\angle CBD`, `(∠ sum of △)`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle CBD`, `(AAA)`),
          h("(b)"),
          m(`\\frac{CD}{40} = \\frac{41}{9} \\implies CD = ${uu(`\\frac{1640}{9}\\text{ cm}`)}`, `(corr. sides, ~ △s)`),
          h("(c)"),
          m(`\\text{Area of } \\triangle CBD = \\frac{1}{2} \\times 41 \\times \\frac{1640}{9} = ${uu(`\\frac{33\\,620}{9}\\text{ cm}^2`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(d)"),
          t(`Let $CE \\perp BD$ at $E$.`),
          m(`\\frac{BD}{41} = \\frac{41}{9} \\implies BD = \\frac{1681}{9}\\text{ cm}`, `(corr. sides, ~ △s)`),
          m(`\\frac{1}{2} \\times \\frac{1681}{9} \\times CE = \\frac{33\\,620}{9}`),
          m(`CE = 40\\text{ cm}`),
          t(`$\\therefore$ The shortest distance between $C$ and $BD$ is $40\\text{ cm}$.`),
        ]),
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q19",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ABD$,`),
          m(`AB^2 + AD^2 = 48^2 + 55^2 = 5329 = 73^2 = BD^2`),
          t(`$\\therefore\\; \\triangle ABD$ is right-angled, where $\\angle BAD = 90^\\circ$.`, `(converse of Pyth. theorem)`),
          m(`\\text{Area of } ABCD = \\frac{1}{2}(55 + 30) \\times 48\\text{ cm}^2 = ${uu(`2040\\text{ cm}^2`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`Let $CE = x\\text{ cm}$.`),
          m(`\\text{Area of } \\triangle ABD + \\text{area of } \\triangle BCD = 2040`),
          m(`\\frac{1}{2} \\times 48 \\times 55 + \\frac{1}{2} \\times 73 \\times x = 2040`),
          m(`\\frac{73}{2}x = 720 \\implies x = 19.7 \\text{ (cor. to 3 sig. fig.)}`),
          m(`\\therefore\\; CE = ${uu(`19.7\\text{ cm}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q20",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle BCD$,`),
          m(`BC^2 + BD^2 = 12^2 + 18^2 = 468 = (6\\sqrt{13})^2 = CD^2`),
          t(`$\\therefore\\; \\angle DBC = 90^\\circ$.`, `(converse of Pyth. theorem)`),
          t(`In $\\triangle BCE$ and $\\triangle DBE$,`),
          m(`\\angle BEC = \\angle DEB = 90^\\circ`, `(given)`),
          m(`\\angle BCE = 90^\\circ - \\angle EBC = \\angle DBE`, `(∠ sum of △)`),
          m(`\\angle CBE = \\angle BDE`, `(∠ sum of △)`),
          m(`\\therefore\\; \\triangle BCE \\sim \\triangle DBE`, `(AAA)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\frac{CE}{BE} = \\frac{BE}{DE} = \\frac{BC}{DB} = \\frac{12}{18} = \\frac{2}{3}`, `(corr. sides, ~ △s)`),
          m(`CE = \\frac{2}{3}BE,\\quad DE = \\frac{3}{2}BE`),
          m(`\\frac{\\text{Area of } \\triangle BCE}{\\text{Area of } \\triangle DBE} = \\frac{\\frac{1}{2} \\times CE \\times BE}{\\frac{1}{2} \\times DE \\times BE} = \\frac{CE}{DE}`),
          m(`= \\frac{\\frac{2}{3}BE}{\\frac{3}{2}BE} = ${uu(`\\frac{4}{9}`)}`),
        ]),
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [23.9, 346.8, 3, 0.68],
  q2: [23.9, 480.8, 3, 0.68],
  q3: [41.3, 606.7, 4, 0.72],
  q4: [41.4, 80.6, 6, 0.72],
  q5: [41.4, 262.7, 4, 0.72],
  q6: [41.4, 457.6, 6, 0.72],
  q7: [41.4, 647.9, 4, 0.72],
  q8: [45.3, 115.1, 6, 0.72],
  q9: [45.3, 305.1, 4, 0.72],
  q10: [45.3, 566.8, 6, 0.72],
  q11: [45.3, 81.2, 4, 0.72],
  q12: [45.3, 432.3, 6, 0.72],
  q13: [45.3, 81.2, 4, 0.72],
  q14: [45.3, 332.7, 4, 0.72],
  q15: [45.3, 603.4, 6, 0.72],
  q16: [45.3, 81.0, 4, 0.72],
  q17: [45.3, 350.7, 6, 0.72],
  q18: [45.3, 81.2, 6, 0.72],
  q19: [45.3, 80.4, 4, 0.72],
  q20: [45.3, 429.9, 6, 0.72],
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
