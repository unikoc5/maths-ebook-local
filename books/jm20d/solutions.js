/**
 * Worked solutions for S2 JM20 (D) Applications of Pythagoras' Theorem.
 * 21 printed questions (q1–q21).
 * Source ANS fixes: Q11 rounded to 3 sig. fig. (9.38 cm) per question; Q19(c) cites (proved in (b)).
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
        t(`Let $x\\text{ km}$ be the required distance.`),
        m(`x^2 = 9.4^2 + 2.3^2`, `(Pyth. theorem)`),
        m(`x = \\sqrt{9.4^2 + 2.3^2} = \\sqrt{93.65}`),
        m(`= ${uu(`9.68`)} \\text{ (cor. to 3 sig. fig.)}`),
        t(`$\\therefore$ The required distance is $9.68\\text{ km}$. Answer: **A**`),
      ]),
    }],
  },
  {
    id: "q2",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle ABD \\cong \\triangle ACD`, `(RHS)`),
          m(`\\therefore\\; BD = CD = \\frac{36}{2}\\text{ cm} = 18\\text{ cm}`, `(corr. sides, ≅ △s)`),
          t(`In $\\triangle ABD$,`),
          m(`AB = \\sqrt{12^2 + 18^2}\\text{ cm} = \\sqrt{468}\\text{ cm}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Required length} = (2\\sqrt{468} + 36)\\text{ cm}`),
          m(`= ${uu(`79.3\\text{ cm}`)} \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ Answer: **C**`),
        ]),
      },
    ],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let $x\\text{ cm}$ be the length of the diagonal of the paper.`),
        m(`x^2 = 10^2 + 12^2`, `(Pyth. theorem)`),
        m(`x = \\sqrt{100 + 144} = \\sqrt{244}`),
        m(`= 15.6 \\text{ (cor. to 3 sig. fig.)} < 18`),
        t(`$\\therefore$ The pen of length $18\\text{ cm}$ cannot be placed on the paper completely without crossing the border.`),
      ]),
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q4",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`AB = 4 \\times 2\\text{ km} = 8\\text{ km}`),
          m(`BC = 3 \\times 5\\text{ km} = 15\\text{ km}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ABC$,`),
          m(`AC^2 = AB^2 + BC^2`, `(Pyth. theorem)`),
          m(`AC = \\sqrt{8^2 + 15^2}\\text{ km} = \\sqrt{289}\\text{ km} = 17\\text{ km}`),
          t(`$\\therefore$ The distance between point $A$ and point $C$ is $17\\text{ km}$.`),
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
          m(`BC^2 = AB^2 + AC^2`, `(Pyth. theorem)`),
          m(`BC = \\sqrt{15^2 + 28^2}\\text{ km} = \\sqrt{1009}\\text{ km}`),
          m(`= 31.8\\text{ km} \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ The distance between piers $B$ and $C$ is $31.8\\text{ km}$.`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Time required} = \\frac{\\sqrt{1009}}{50}\\text{ h}`),
          m(`= \\frac{\\sqrt{1009}}{50} \\times 60\\text{ min}`),
          m(`= ${uu(`38.1\\text{ min}`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
    ],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: align([
        h("(a)"),
        t(`Let $x\\text{ m}$ be the width of the pool.`),
        m(`x^2 + 50^2 = 60^2`, `(Pyth. theorem)`),
        m(`x = \\sqrt{60^2 - 50^2} = \\sqrt{1100} = 33.2 \\text{ (cor. to 3 sig. fig.)}`),
        t(`$\\therefore$ The width of the pool is $33.2\\text{ m}$.`),
        h("(b)"),
        m(`\\text{Volume} = 50 \\times \\sqrt{1100} \\times 2\\text{ m}^3 = ${uu(`3320\\text{ m}^3`)} \\text{ (cor. to 3 sig. fig.)}`),
      ]),
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Join $AC$. In $\\triangle ABC$,`),
          m(`AC = \\sqrt{3^2 + 4^2}\\text{ m} = 5\\text{ m}`, `(Pyth. theorem)`),
          t(`In $\\triangle ACD$,`),
          m(`AC^2 + CD^2 = (5^2 + 12^2)\\text{ m}^2 = 169\\text{ m}^2`),
          m(`AD^2 = 13^2\\text{ m}^2 = 169\\text{ m}^2`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\because\\; AC^2 + CD^2 = AD^2`),
          t(`$\\therefore\\; \\angle ACD = 90^\\circ$.`, `(converse of Pyth. theorem)`),
          m(`\\text{Area} = \\left(\\frac{1}{2} \\times 3 \\times 4 + \\frac{1}{2} \\times 5 \\times 12\\right)\\text{ m}^2`),
          m(`= (6 + 30)\\text{ m}^2 = ${uu(`36\\text{ m}^2`)}`),
          t(`$\\therefore$ Answer: **B**`),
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
        steps: align([
          m(`\\angle AOB = 70^\\circ + (90^\\circ - 70^\\circ) = 90^\\circ`),
          t(`Let $y\\text{ km/h}$ be the speed of $A$; then speed of $B$ is $2y\\text{ km/h}$.`),
          m(`OA = y\\text{ km},\\quad OB = 2y\\text{ km}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`y^2 + (2y)^2 = 70^2`, `(Pyth. theorem)`),
          m(`5y^2 = 4900 \\implies y^2 = 980 \\implies y = \\sqrt{980}`),
          m(`\\text{Speed of } B = 2\\sqrt{980}\\text{ km/h} = ${uu(`62.6\\text{ km/h}`)} \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ Answer: **C**`),
        ]),
      },
    ],
  },
  {
    id: "q9",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`PT = PS = 17\\text{ cm}`),
          m(`PR = PT - RT = (17 - 8)\\text{ cm} = 9\\text{ cm}`),
          t(`In $\\triangle PRS$,`),
          m(`RS = \\sqrt{17^2 - 9^2}\\text{ cm} = \\sqrt{208}\\text{ cm}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle PQR \\cong \\triangle PSR`, `(RHS)`),
          m(`\\therefore\\; QR = SR`, `(corr. sides, ≅ △s)`),
          m(`QS = 2\\sqrt{208}\\text{ cm} = ${uu(`28.8\\text{ cm}`)} \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ The distance between $Q$ and $S$ is $28.8\\text{ cm}$.`),
        ]),
      },
    ],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: align([
        t(`Distance travelled by Peter $= 18x\\text{ km}$, by Jennifer $= 11.2x\\text{ km}$.`),
        m(`(18x)^2 + (11.2x)^2 = 53^2`, `(Pyth. theorem)`),
        m(`324x^2 + 125.44x^2 = 2809`),
        m(`449.44x^2 = 2809 \\implies x = \\sqrt{\\frac{2809}{449.44}} = ${uu(`2.5`)}`),
      ]),
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let $PB = x\\text{ cm}$. Then $AP = (25 - 5 - x)\\text{ cm} = (20 - x)\\text{ cm}$.`),
        t(`In $\\triangle APB$,`),
        m(`(20 - x)^2 = 5^2 + x^2`, `(Pyth. theorem)`),
        m(`400 - 40x + x^2 = 25 + x^2`),
        m(`40x = 375 \\implies x = 9.375`),
        m(`\\therefore\\; PB = ${uu(`9.38\\text{ cm}`)} \\text{ (cor. to 3 sig. fig.)}`),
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
          h("(a)"),
          t(`Let $A$ be the point on $RS$ at the same level as $P$.`),
          m(`PA = 6\\text{ km},\\quad RA = (6 - 1.5)\\text{ km} = 4.5\\text{ km}`),
          t(`In $\\triangle PAR$,`),
          m(`PR = \\sqrt{6^2 + 4.5^2}\\text{ km} = \\sqrt{56.25}\\text{ km} = 7.5\\text{ km}`, `(Pyth. theorem)`),
          t(`$\\therefore$ The cable is $7.5\\text{ km}$ long.`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Time taken} = \\frac{7.5}{0.3}\\text{ min} = 25\\text{ min}`),
          m(`\\because\\; 25\\text{ min} < 30\\text{ min}`),
          t(`$\\therefore$ Clement's claim is agreed.`),
        ]),
      },
    ],
  },
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`AB = CD = 2.9\\text{ m}`),
          t(`In $\\triangle ABE$,`),
          m(`BE = \\sqrt{2.9^2 - 2^2}\\text{ m} = \\sqrt{4.41}\\text{ m} = 2.1\\text{ m}`, `(Pyth. theorem)`),
          t(`In $\\triangle CED$, $CE = (2 - 0.3)\\text{ m} = 1.7\\text{ m}$.`),
          m(`DE = \\sqrt{2.9^2 - 1.7^2}\\text{ m} = \\sqrt{5.52}\\text{ m}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`BD = DE - BE`),
          m(`= (\\sqrt{5.52} - 2.1)\\text{ m}`),
          m(`= ${uu(`0.249\\text{ m}`)} \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ The lower end moves apart from the wall by $0.249\\text{ m}$.`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ABC$,`),
          m(`AB^2 + AC^2 = (51.2^2 + 96^2)\\text{ m}^2 = 11\\,837.44\\text{ m}^2`),
          m(`BC^2 = 108.8^2\\text{ m}^2 = 11\\,837.44\\text{ m}^2`),
          m(`\\because\\; AB^2 + AC^2 = BC^2`),
          t(`$\\therefore\\; \\angle BAC = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`Let $h\\text{ m}$ be the height of the museum.`),
          m(`\\frac{1}{2} \\times 108.8 \\times h = \\frac{1}{2} \\times 51.2 \\times 96`),
          m(`h = 45.2 \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ The height of the museum is $45.2\\text{ m}$.`),
        ]),
      },
    ],
  },
  {
    id: "q15",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`PR = 1.4 \\times 25\\text{ m} = 35\\text{ m}`),
        m(`QR = 1.4 \\times 60\\text{ m} = 84\\text{ m}`),
        t(`In $\\triangle PQR$,`),
        m(`PR^2 + QR^2 = (35^2 + 84^2)\\text{ m}^2`),
        m(`= 8281\\text{ m}^2 = 91^2\\text{ m}^2 = PQ^2`),
        t(`$\\therefore\\; \\angle PRQ = 90^\\circ$.`, `(converse of Pyth. theorem)`),
        t(`Let $RS \\perp PQ$ at $S$. The width is $RS$.`),
        m(`\\frac{1}{2} \\times 91 \\times RS = \\frac{1}{2} \\times 35 \\times 84`),
        m(`RS = ${uu(`32.3\\text{ m}`)} \\text{ (cor. to 3 sig. fig.)}`),
        t(`$\\therefore$ The width of the playground is $32.3\\text{ m}$.`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q16",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`Let $PS = 9k\\text{ cm}$, $PR = 24k\\text{ cm}$ ($k > 0$).`),
          m(`PQ = RS = (24k - 9k)\\text{ cm} = 15k\\text{ cm}`),
          t(`In $\\triangle PQS$, $QS = \\sqrt{(15k)^2 - (9k)^2} = 12k\\text{ cm}$ (Pyth. theorem).`),
          m(`\\frac{1}{2} \\times 24k \\times 12k = 324 \\implies 144k^2 = 324 \\implies k = \\frac{3}{2}`),
          m(`QS = 12\\left(\\frac{3}{2}\\right)\\text{ cm} = ${uu(`18\\text{ cm}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`PQ = 15\\left(\\frac{3}{2}\\right)\\text{ cm} = ${uu(`22.5\\text{ cm}`)},\\; PR = 24\\left(\\frac{3}{2}\\right)\\text{ cm} = ${uu(`36\\text{ cm}`)}`),
          t(`In $\\triangle QRS$, $RS = 22.5\\text{ cm}$.`),
          m(`QR = \\sqrt{18^2 + 22.5^2}\\text{ cm} = ${uu(`\\frac{\\sqrt{3321}}{2}\\text{ cm}`)}`, `(Pyth. theorem)`),
          h("(c)"),
          m(`PQ^2 + QR^2 = (506.25 + 830.25)\\text{ cm}^2 = 1336.5\\text{ cm}^2 \\neq 1296\\text{ cm}^2 = PR^2`),
          t(`$\\therefore\\; \\triangle PQR$ is not a right-angled triangle.`),
        ]),
      },
    ],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let $AE = x\\text{ cm}$. Then $BE = (16 - x)\\text{ cm}$ and $AB = \\frac{1}{2} \\times 16\\text{ cm} = 8\\text{ cm}$.`),
        t(`In $\\triangle ABE$,`),
        m(`(16 - x)^2 = 8^2 + x^2`, `(Pyth. theorem)`),
        m(`256 - 32x + x^2 = 64 + x^2`),
        m(`32x = 192 \\implies x = 6`),
        m(`\\text{Area of } \\triangle ABE = \\frac{1}{2} \\times 8 \\times 6\\text{ cm}^2 = ${uu(`24\\text{ cm}^2`)}`),
      ]),
    }],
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
          m(`AF = CF = ${uu(`x\\text{ cm}`)}`),
          m(`BF = BC - CF = ${uu(`(18 - x)\\text{ cm}`)}`),
          h("(b)"),
          t(`In $\\triangle ABF$,`),
          m(`12^2 + (18 - x)^2 = x^2`, `(Pyth. theorem)`),
          m(`144 + 324 - 36x + x^2 = x^2`),
          m(`36x = 468 \\implies x = ${uu(`13`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(c)"),
          t(`Let $EH \\perp BC$ at $H$. Then $EH = AB = 12\\text{ cm}$, $CH = DE = 4\\text{ cm}$.`),
          m(`FH = CF - CH = (13 - 4)\\text{ cm} = 9\\text{ cm}`),
          t(`In $\\triangle EFH$,`),
          m(`EF = \\sqrt{12^2 + 9^2}\\text{ cm} = ${uu(`15\\text{ cm}`)}`, `(Pyth. theorem)`),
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
        steps: align([
          h("(a)"),
          t(`In $\\triangle ADE$ and $\\triangle FDE$, $AD = FD$, $AE = FE$ (folded), $DE = DE$ (common side).`),
          m(`\\therefore\\; \\triangle ADE \\cong \\triangle FDE`, `(SSS)`),
          h("(b)"),
          t(`In $\\triangle BEF$ and $\\triangle CFD$, $\\angle EBF = \\angle FCD = 90^\\circ$, $\\angle DFE = \\angle DAE = 90^\\circ$.`),
          m(`90^\\circ + \\angle BEF = \\angle CFD + 90^\\circ \\implies \\angle BEF = \\angle CFD`, `(ext. ∠ of △)`),
          m(`\\angle BFE = \\angle CDF`, `(∠ sum of △)`),
          m(`\\therefore\\; \\triangle BEF \\sim \\triangle CFD`, `(AAA)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(c)"),
          t(`In $\\triangle CFD$, $DF = AD = 100\\text{ cm}$.`),
          m(`CF = \\sqrt{100^2 - 96^2}\\text{ cm} = 28\\text{ cm}`, `(Pyth. theorem)`),
          m(`BF = (100 - 28)\\text{ cm} = ${uu(`72\\text{ cm}`)}`),
          m(`\\frac{BE}{28} = \\frac{72}{96} \\implies BE = ${uu(`21\\text{ cm}`)}`, `(corr. sides, ~ △s)`),
          h("(d)"),
          m(`\\text{Area of } \\triangle CFD - \\text{area of } \\triangle BEF = \\left(\\frac{1}{2}(28)(96) - \\frac{1}{2}(72)(21)\\right)\\text{cm}^2`),
          m(`= 588\\text{ cm}^2 < 600\\text{ cm}^2`),
          t(`$\\therefore$ Terry's claim is disagreed.`),
        ]),
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: align([
        t(`Unfold the two adjacent faces of the cube into a $1\\text{ m} \\times 2\\text{ m}$ rectangle.`),
        m(`\\text{Shortest distance} = \\sqrt{1^2 + (1 + 1)^2}\\text{ m}`, `(Pyth. theorem)`),
        m(`= \\sqrt{5}\\text{ m}`),
        m(`= ${uu(`2.24\\text{ m}`)} \\text{ (cor. to 3 sig. fig.)}`),
      ]),
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: align([
        t(`Unfold the front and top faces into an $8\\text{ cm} \\times (4 + 5)\\text{ cm}$ rectangle.`),
        m(`\\text{Shortest distance} = \\sqrt{8^2 + (4 + 5)^2}\\text{ cm}`, `(Pyth. theorem)`),
        m(`= \\sqrt{145}\\text{ cm}`),
        m(`= ${uu(`12.0\\text{ cm}`)} \\text{ (cor. to the nearest 0.1 cm)}`),
      ]),
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 240.7, 6, 0.72],
  q2: [41.3, 411.5, 6, 0.72],
  q3: [41.3, 640.4, 4, 0.72],
  q4: [41.3, 81.4, 4, 0.72],
  q5: [41.3, 260.5, 4, 0.72],
  q6: [41.3, 526.9, 4, 0.72],
  q7: [45.3, 114.6, 6, 0.72],
  q8: [45.3, 282.1, 6, 0.72],
  q9: [45.3, 496.0, 6, 0.72],
  q10: [45.3, 710.5, 4, 0.72],
  q11: [45.3, 80.5, 4, 0.72],
  q12: [45.3, 261.1, 6, 0.72],
  q13: [45.3, 569.5, 4, 0.72],
  q14: [45.3, 80.2, 6, 0.72],
  q15: [45.3, 376.7, 4, 0.72],
  q16: [45.3, 81.0, 6, 0.72],
  q17: [45.3, 593.3, 6, 0.72],
  q18: [45.3, 81.8, 4, 0.72],
  q19: [45.3, 397.6, 4, 0.72],
  q20: [45.3, 80.6, 6, 0.72],
  q21: [45.3, 338.6, 4, 0.72],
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
