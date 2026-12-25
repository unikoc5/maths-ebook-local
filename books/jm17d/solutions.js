/**
 * Worked solutions for S2 JM17 (D) Advanced Similarity Problems.
 * 11 questions (q1–q11).
 */

import { m, t, h, align } from "../../engine/authoring.js";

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
          h("(a)"),
          t(`In $\\triangle ABD$ and $\\triangle CBA$,`),
          m(`\\dfrac{AB}{CB} = \\dfrac{6}{3} = 2,\\quad \\dfrac{BD}{BA} = \\dfrac{12}{6} = 2`),
          m(`\\therefore\\; \\dfrac{AB}{CB} = \\dfrac{BD}{BA}`),
          m(`\\angle ABD = \\angle CBA`, `common $\\angle$`),
          m(`\\therefore\\; \\triangle ABD \\sim \\triangle CBA`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle ABD \\sim \\triangle CBA`, `proved in (a)`),
          m(`\\therefore\\; \\angle CAB = \\angle ADB = 30^\\circ`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          t(`In $\\triangle ABC$,`),
          m(`\\angle ACD = \\angle ABD + \\angle CAB`, `ext. $\\angle$ of $\\triangle$`),
          m(`= 60^\\circ + 30^\\circ = ${uu(`90^\\circ`)}`),
        ]),
      },
    ],
  },
  {
    id: "q2",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle PQR$ and $\\triangle STR$,`),
          m(`\\angle PQR = \\angle STR = 90^\\circ`, `given`),
          m(`\\angle PRQ = \\angle SRT`, `common $\\angle$`),
          m(`\\angle QPR = 180^\\circ - 90^\\circ - \\angle PRQ = \\angle TSR`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle PQR \\sim \\triangle STR`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle PQR \\sim \\triangle STR`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{PQ}{ST} = \\dfrac{PR}{SR}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{10}{6} = \\dfrac{8 + SR}{SR}`),
          m(`10SR = 48 + 6SR \\implies 4SR = 48 \\implies SR = ${uu(`12`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 2 ── */
  {
    id: "q3",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\text{Radius of larger semi-circle of logo } X = \\dfrac{7 + 8 + 7}{2}\\text{ cm} = 11\\text{ cm}`),
          m(`\\text{Perimeter of logo } X = \\left(\\dfrac{1}{2} \\times 2\\pi \\times 11 + \\dfrac{1}{2} \\times 8\\pi + 7 + 7\\right)\\text{ cm}`),
          m(`= (15\\pi + 14)\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\dfrac{\\text{Perimeter of logo } Y}{\\text{Perimeter of logo } X} = \\dfrac{66}{11} = 6`),
          m(`\\text{Perimeter of logo } Y = 6(15\\pi + 14)\\text{ cm}`),
          m(`= ${uu(`(90\\pi + 84)\\text{ cm}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q4",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle PQT$ and $\\triangle PRS$,`),
          m(`\\angle QTP = \\angle RSP`, `given`),
          m(`\\angle QPT = \\angle RPS`, `common $\\angle$`),
          m(`\\angle PQT = 180^\\circ - \\angle QTP - \\angle QPT = \\angle PRS`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle PQT \\sim \\triangle PRS`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\dfrac{PS}{PT} = \\dfrac{PR}{PQ}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{PS}{3\\text{ cm}} = \\dfrac{(4 + 2)\\text{ cm}}{4\\text{ cm}} \\implies PS = 4.5\\text{ cm}`),
          m(`TS = PS - PT = (4.5 - 3)\\text{ cm} = ${uu(`1.5\\text{ cm}`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(c)"),
          m(`\\dfrac{A_{PQT}}{A_{PRS}} = \\dfrac{\\frac{1}{2} \\times PT \\times PQ}{\\frac{1}{2} \\times PS \\times PR} = \\dfrac{PT}{PS} \\times \\dfrac{PQ}{PR}`),
          m(`= \\dfrac{PQ}{PR} \\times \\dfrac{PQ}{PR} = \\left(\\dfrac{PQ}{PR}\\right)^2`),
        ]),
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q5",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle PRS$,`),
          m(`\\angle RPS + 127^\\circ + 16^\\circ = 180^\\circ \\implies \\angle RPS = 37^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`\\because\\; \\triangle PRS \\sim \\triangle QPS \\implies \\angle QPS = \\angle PRS = 127^\\circ`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\angle QPR + \\angle RPS = \\angle QPS \\implies \\angle QPR + 37^\\circ = 127^\\circ`),
          m(`\\angle QPR = 90^\\circ`),
          t(`$\\therefore$ **Yes, $\\triangle PQR$ is a right-angled triangle.**`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle PRS \\sim \\triangle QPS \\implies \\dfrac{PR}{QP} = \\dfrac{RS}{PS}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{PR}{28\\text{ cm}} = \\dfrac{45}{60} \\implies PR = 21\\text{ cm}`),
          m(`\\text{Area of } \\triangle PQR = \\dfrac{1}{2} \\times PR \\times PQ`),
          m(`= \\dfrac{1}{2} \\times 21 \\times 28\\text{ cm}^2 = ${uu(`294\\text{ cm}^2`)}`),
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
        steps: [
          t(`In $\\triangle QST$ and $\\triangle RTP$,`),
          m(`\\angle SQT = \\angle TRP = 60^\\circ`, `prop. of equil. $\\triangle$`),
          m(`\\angle SQT + \\angle QST = \\angle STR`, `ext. $\\angle$ of $\\triangle$`),
          m(`60^\\circ + \\angle QST = 60^\\circ + \\angle RTP \\implies \\angle QST = \\angle RTP`),
          m(`\\angle QTS = 180^\\circ - \\angle SQT - \\angle QST = \\angle RPT`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle QST \\sim \\triangle RTP`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\therefore\\; \\dfrac{QS}{RT} = \\dfrac{QT}{RP}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{QS}{21\\text{ cm}} = \\dfrac{(63 - 21)\\text{ cm}}{63\\text{ cm}} \\implies QS = \\dfrac{42}{63} \\times 21\\text{ cm} = 14\\text{ cm}`),
          m(`PS = PQ - QS`),
          m(`= (63 - 14)\\text{ cm} = ${uu(`49\\text{ cm}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; AFEN \\sim BCDN \\implies \\dfrac{AN}{BN} = \\dfrac{FE}{CD}`),
          m(`\\because\\; \\dfrac{CD}{BN} = \\dfrac{2}{3} \\implies AN = \\dfrac{3}{2} \\times 5\\text{ m} = 7.5\\text{ m}`),
          m(`BN = 7.5 - 1.5 = 6\\text{ m},\\quad CD = \\dfrac{2}{3} \\times 6 = 4\\text{ m}`),
          m(`DN : EN = 6 : 7.5 = 4 : 5`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`DN = 7.2 \\times \\dfrac{4}{9} = 3.2\\text{ m},\\quad EN = 4\\text{ m}`),
          m(`\\text{Area of } ABCDEF = \\dfrac{1}{2}(4 + 6)(3.2) + \\dfrac{1}{2}(5 + 7.5)(4)`),
          m(`= 16 + 25 = ${uu(`41\\text{ m}^2`)}`),
        ]),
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
          t(`Let the strings cross at $E$ and $EF \\perp BD$ ($AB // EF // CD$).`),
          t(`In $\\triangle ABE$ and $\\triangle DCE$: $\\angle ABE = \\angle DCE$, $\\angle BAE = \\angle CDE$ (alt. $\\angle$s, $AB // CD$), $\\angle AEB = \\angle DEC$ (vert. opp. $\\angle$s).`),
          m(`\\therefore\\; \\triangle ABE \\sim \\triangle DCE`, `AAA`),
          m(`\\dfrac{BE}{CE} = \\dfrac{AB}{DC} = \\dfrac{2\\text{ m}}{1\\text{ m}} = 2 \\implies BE = 2CE`, `corr. sides, $\\sim\\triangle$s`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle BEF$ and $\\triangle BCD$: $\\angle BEF = \\angle BCD$, $\\angle BFE = \\angle BDC$ (corr. $\\angle$s, $EF // CD$), $\\angle EBF = \\angle CBD$ (common $\\angle$).`),
          m(`\\therefore\\; \\triangle BEF \\sim \\triangle BCD`, `AAA`),
          m(`\\dfrac{EF}{CD} = \\dfrac{BE}{BC} = \\dfrac{2CE}{2CE + CE} = \\dfrac{2}{3}`, `corr. sides, $\\sim\\triangle$s`),
          m(`EF = \\dfrac{2}{3} \\times 1\\text{ m} = ${uu(`\\dfrac{2}{3}\\text{ m}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q9",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; QR // ST // UV \\implies \\triangle PQR \\sim \\triangle PST \\sim \\triangle PUV`, `AAA`),
          m(`\\dfrac{PQ}{PU} = \\dfrac{QR}{UV} = \\dfrac{4}{9} \\implies PQ : QU = 4 : 5 = 32 : 40`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{QS}{SU} = \\dfrac{RT}{TV} = \\dfrac{5}{3} = \\dfrac{25}{15}`),
          m(`\\therefore\\; PQ : QS = ${uu(`32 : 25`)} \\quad \\text{(Answer: } ${uu(`\\text{C}`)} \\text{)}`),
        ],
      },
    ],
  },
  {
    id: "q10",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Join $BD$. In $\\triangle AEF$ and $\\triangle ABD$: $\\dfrac{AE}{AB} = \\dfrac{AF}{AD} = \\dfrac{3}{5}$, $\\angle EAF = \\angle BAD$ (common $\\angle$).`),
          m(`\\therefore\\; \\triangle AEF \\sim \\triangle ABD`, `ratio of 2 sides, inc. $\\angle$`),
          m(`\\dfrac{EF}{BD} = \\dfrac{3}{5} \\implies \\dfrac{9\\text{ cm}}{BD} = \\dfrac{3}{5} \\implies BD = 15\\text{ cm}`, `corr. sides, $\\sim\\triangle$s`),
          t(`Similarly, $\\triangle CGH \\sim \\triangle CBD$ (ratio of 2 sides, inc. $\\angle$) with $\\dfrac{CG}{CB} = \\dfrac{CH}{CD} = \\dfrac{1}{3}$.`),
          m(`\\therefore\\; GH = \\dfrac{1}{3} BD = \\dfrac{1}{3}(15\\text{ cm}) = ${uu(`5\\text{ cm}`)} \\quad \\text{(Answer: } ${uu(`\\text{B}`)} \\text{)}`),
        ],
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q11",
    boxes: [
      {
        bare: true,
        steps: [
          t(`Since $DE // BC$ and $\\triangle ABC$ is equilateral, $\\triangle ADE$ is also equilateral.`),
          t(`Let $AD = AE = DE = x$ and $DB = EC = y$. Then $BC = x + y$.`),
          m(`\\text{Perimeter of } \\triangle ADE = \\text{perimeter of trapezium } BCED`),
          m(`3x = x + y + (x + y) + y`),
          m(`3x = 2x + 3y \\implies x = 3y`),
          m(`\\therefore\\; AD : DB = x : y = ${uu(`3 : 1`)} \\quad \\text{(Answer: } ${uu(`\\text{D}`)} \\text{)}`),
        ],
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 77.5, 6, 0.72],
  q2: [41.3, 458.5, 6, 0.72],
  q3: [41.3, 77.5, 6, 0.72],
  q4: [41.3, 458.5, 6, 0.72],
  q5: [41.3, 77.5, 6, 0.72],
  q6: [41.3, 458.5, 6, 0.72],
  q7: [41.3, 77.5, 6, 0.72],
  q8: [41.3, 458.5, 6, 0.72],
  q9: [45.7, 77.5, 6, 0.72],
  q10: [45.7, 458.5, 6, 0.72],
  q11: [45.7, 77.5, 6, 0.72],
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
