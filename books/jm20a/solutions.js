/**
 * Worked solutions for S2 JM20 (A) Square Roots and Pythagoras' Theorem.
 * 47 printed questions (q1–q47).
 */

import { m, t, h, align, pin } from "../../engine/authoring.js";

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
          m(`\\textbf{(a)}\\; 5^2 = ${uu(`25`)}`),
          m(`\\phantom{\\textbf{(a)}\\; }(-5)^2 = ${uu(`25`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; \\because\\; 5^2 = 25 \\text{ and } (-5)^2 = 25`),
          t(`$\\therefore$ The square roots of $25$ are $${uu(`5`)}$ and $${uu(`-5`)}$.`),
        ],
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
          m(`\\textbf{(a)}\\; \\sqrt{17^2} = ${uu(`17`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; -\\sqrt{19^2} = ${uu(`-19`)}`),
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
          m(`\\textbf{(a)}\\; \\because\\; 6^2 = 36 \\text{ and } (-6)^2 = 36`),
          t(`$\\therefore$ The square roots of $36$ are $${uu(`6`)}$ and $${uu(`-6`)}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; \\because\\; 9^2 = 81 \\text{ and } (-9)^2 = 81`),
          t(`$\\therefore$ The square roots of $81$ are $${uu(`9`)}$ and $${uu(`-9`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; (-9)^3 = ${uu(`-729`)}`),
        m(`\\textbf{(b)}\\; \\because\\; (-9)^3 = -729`),
        t(`$\\therefore$ The cube root of $-729$ is $-9$.`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q5",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\textbf{(a)}\\; \\because\\; (-4)^3 = -64`),
          m(`\\therefore\\; \\sqrt[3]{-64} = ${uu(`-4`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; \\because\\; (-11)^3 = -1331`),
          m(`\\therefore\\; \\sqrt[3]{-1331} = ${uu(`-11`)}`),
        ],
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
          h("(a)"),
          m(`\\because\\; 5 < 6`),
          m(`\\therefore\\; \\sqrt{5} < \\sqrt{6}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\frac{1}{5} > \\frac{1}{6}`),
          m(`\\therefore\\; \\sqrt{\\frac{1}{5}} > \\sqrt{\\frac{1}{6}}`),
        ],
      },
    ],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\because\\; 6^2 < 45 < 7^2`),
        m(`\\therefore\\; 6 < \\sqrt{45} < 7`),
        t(`$\\therefore\\; \\sqrt{45}$ lies between $6$ and $7$.`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`\\because\\; 11^2 < 132 < 12^2`),
        m(`\\therefore\\; 11 < \\sqrt{132} < 12`),
        t(`$\\therefore$ The integral part of $\\sqrt{132}$ is $11$.`),
        t(`$\\therefore$ $11$ positive integers are less than $\\sqrt{132}$.`),
      ],
    }],
  },
  {
    id: "q9",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\textbf{(a)}\\; \\sqrt{0.8} = ${uu(`0.894`)} \\text{ (cor. to 3 sig. fig.)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; -\\sqrt{25.5} = ${uu(`-5.05`)} \\text{ (cor. to 3 sig. fig.)}`),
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
          m(`\\textbf{(a)}\\; -\\sqrt[4]{0.8} = ${uu(`-0.946`)} \\text{ (cor. to 3 sig. fig.)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; \\sqrt[5]{-\\frac{3}{7}} = ${uu(`-0.844`)} \\text{ (cor. to 3 sig. fig.)}`),
        ],
      },
    ],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let $x\\text{ cm}$ be the length of a side of the square.`),
        m(`x^2 = 256`),
        m(`x = \\sqrt{256}`),
        m(`= 16`),
        t(`$\\therefore$ The length of a side of the square is $16\\text{ cm}$.`),
      ]),
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: align([
        t(`Let $x\\text{ cm}$ be the length of a side of the cube.`),
        m(`x^3 = 729`),
        m(`x = \\sqrt[3]{729}`),
        m(`= 9`),
        t(`$\\therefore$ The length of a side of the cube is $9\\text{ cm}$.`),
      ]),
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: align([
        m(`10^2 + h^2 = 26^2`, `(Pyth. theorem)`),
        m(`h^2 = 26^2 - 10^2`),
        m(`h = \\sqrt{26^2 - 10^2}`),
        m(`= \\sqrt{576}`),
        m(`= ${uu(`24`)}`),
      ]),
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: align([
        m(`x^2 = 20^2 + 15^2`, `(Pyth. theorem)`),
        m(`x = \\sqrt{20^2 + 15^2}`),
        m(`= \\sqrt{625}`),
        m(`= ${uu(`25`)}`),
      ]),
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: align([
        m(`(3x)^2 + 24^2 = (5x)^2`, `(Pyth. theorem)`),
        m(`9x^2 + 576 = 25x^2`),
        m(`576 = 16x^2`),
        m(`x^2 = 36`),
        m(`x = \\sqrt{36}`),
        m(`= ${uu(`6`)}`),
      ]),
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        m(`DC = BC = 9\\text{ cm}`),
        t(`In $\\triangle BCD$,`),
        m(`BD^2 = BC^2 + CD^2`, `(Pyth. theorem)`),
        m(`x^2 = 9^2 + 9^2`),
        m(`x = \\sqrt{9^2 + 9^2}`),
        m(`= \\sqrt{162}`),
        m(`= ${uu(`12.7`)} \\text{ (cor. to 3 sig. fig.)}`),
      ]),
    }],
  },
  {
    id: "q17",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`BC = AD = 17\\text{ cm}`),
          m(`BM = (17 - 11)\\text{ cm}`),
          m(`= 6\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ABM$,`),
          m(`AB^2 = AM^2 + BM^2`, `(Pyth. theorem)`),
          m(`x^2 = 8^2 + 6^2`),
          m(`x = \\sqrt{8^2 + 6^2}`),
          m(`= \\sqrt{100}`),
          m(`= ${uu(`10`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q18",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\because\\; BD = CD`),
          m(`\\therefore\\; CD = \\frac{1}{2} \\times BC`),
          m(`= \\frac{1}{2} \\times 32\\text{ cm}`),
          m(`= 16\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ACD$,`),
          m(`AD^2 + CD^2 = AC^2`, `(Pyth. theorem)`),
          m(`m^2 + 16^2 = 24^2`),
          m(`m = \\sqrt{24^2 - 16^2}`),
          m(`= \\sqrt{320}`),
          m(`= ${uu(`17.9`)} \\text{ (cor. to 3 sig. fig.)}`),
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
          t(`In $\\triangle RSQ$,`),
          m(`QS^2 = QR^2 + RS^2`, `(Pyth. theorem)`),
          m(`p^2 = 24^2 + 7^2`),
          m(`p = \\sqrt{24^2 + 7^2}`),
          m(`= \\sqrt{625}`),
          m(`= ${uu(`25`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle PQS$,`),
          m(`PQ^2 + PS^2 = QS^2`, `(Pyth. theorem)`),
          m(`15^2 + q^2 = 25^2`),
          m(`q = \\sqrt{25^2 - 15^2}`),
          m(`= \\sqrt{400}`),
          m(`= ${uu(`20`)}`),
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
          t(`In $\\triangle ABC$,`),
          m(`AC^2 + BC^2 = AB^2`, `(Pyth. theorem)`),
          m(`x^2 + 9^2 = 15^2`),
          m(`x = \\sqrt{15^2 - 9^2}`),
          m(`= ${uu(`12`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ACD$,`),
          m(`AC^2 + CD^2 = AD^2`, `(Pyth. theorem)`),
          m(`12^2 + y^2 = 37^2`),
          m(`y = \\sqrt{37^2 - 12^2}`),
          m(`= ${uu(`35`)}`),
        ]),
      },
    ],
  },
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ABC$,`),
          m(`AC^2 + BC^2 = AB^2`, `(Pyth. theorem)`),
          m(`x^2 + x^2 = 10^2`),
          m(`2x^2 = 100`),
          m(`x^2 = 50`),
          m(`x = \\sqrt{50}`),
          m(`= ${uu(`7.07`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ACD$,`),
          m(`AD^2 = AC^2 + CD^2`, `(Pyth. theorem)`),
          m(`y^2 = (\\sqrt{50})^2 + (\\sqrt{75})^2`),
          m(`y = \\sqrt{(\\sqrt{50})^2 + (\\sqrt{75})^2}`),
          m(`= \\sqrt{125}`),
          m(`= ${uu(`11.2`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
    ],
  },
  {
    id: "q22",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ABC$,`),
          m(`AB^2 + BC^2 = AC^2`, `(Pyth. theorem)`),
          m(`x^2 + 9^2 = (2x)^2`),
          m(`x^2 + 81 = 4x^2`),
          m(`3x^2 = 81`),
          m(`x^2 = 27`),
          m(`x = \\sqrt{27}`),
          m(`= ${uu(`5.20`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ACD$,`),
          m(`AD^2 + CD^2 = AC^2`, `(Pyth. theorem)`),
          m(`y^2 + 8^2 = (2\\sqrt{27})^2`),
          m(`y^2 + 64 = 108`),
          m(`y^2 = 44`),
          m(`y = \\sqrt{44}`),
          m(`= ${uu(`6.63`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`2\\frac{93}{125} = \\frac{343}{125}`),
          m(`\\because\\; \\left(\\frac{7}{5}\\right)^3 = \\frac{343}{125}`),
          t(`$\\therefore$ The cube root of $2\\frac{93}{125}$ is $\\frac{7}{5}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`-1\\frac{217}{512} = -\\frac{729}{512}`),
          m(`\\because\\; \\left(-\\frac{9}{8}\\right)^3 = -\\frac{729}{512}`),
          t(`$\\therefore$ The cube root of $-1\\frac{217}{512}$ is $-\\frac{9}{8}$.`),
        ],
      },
    ],
  },
  {
    id: "q24",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\textbf{(a)}\\; \\left(\\tfrac{1}{4}\\right)^4 = \\left(-\\tfrac{1}{4}\\right)^4 = \\tfrac{1}{256}`),
          t(`$\\therefore$ The 4th roots are $\\tfrac{1}{4}$ and $-\\tfrac{1}{4}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\textbf{(b)}\\; \\left(\\tfrac{2}{5}\\right)^4 = \\left(-\\tfrac{2}{5}\\right)^4 = \\tfrac{16}{625}`),
          t(`$\\therefore$ The 4th roots are $\\tfrac{2}{5}$ and $-\\tfrac{2}{5}$.`),
        ],
      },
    ],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`\\because\\; 4^2 < 24.75 < 5^2`),
        m(`\\therefore\\; 4 < \\sqrt{24.75} < 5`),
        t(`$\\therefore$ The integral part of $\\sqrt{24.75}$ is $4$.`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        m(`\\because\\; 11^2 < 136.4 < 12^2`),
        m(`\\therefore\\; 11 < \\sqrt{136.4} < 12`),
        t(`$\\therefore$ The integral part of $\\sqrt{136.4}$ is $11$.`),
      ],
    }],
  },
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; \\sqrt{\\frac{1}{3}} + \\sqrt{\\frac{5}{7}} = ${uu(`1.42`)} \\text{ (cor. to 3 sig. fig.)}`),
        m(`\\textbf{(b)}\\; \\sqrt{\\frac{3}{2}} - \\sqrt{\\frac{7}{6}} = ${uu(`0.145`)} \\text{ (cor. to 3 sig. fig.)}`),
      ],
    }],
  },
  {
    id: "q28",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`In $\\triangle BCD$,`),
          m(`BC^2 + BD^2 = CD^2`, `(Pyth. theorem)`),
          m(`BC = \\sqrt{CD^2 - BD^2}`),
          m(`= \\sqrt{25^2 - 7^2}\\text{ cm}`),
          m(`= \\sqrt{576}\\text{ cm}`),
          m(`= 24\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ABC$,`),
          m(`AB^2 + BC^2 = AC^2`, `(Pyth. theorem)`),
          m(`AB = \\sqrt{AC^2 - BC^2}`),
          m(`= \\sqrt{30^2 - 24^2}\\text{ cm}`),
          m(`= \\sqrt{324}\\text{ cm} = 18\\text{ cm}`),
          m(`AD = AB - BD = (18 - 7)\\text{ cm} = ${uu(`11\\text{ cm}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q29",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`In $\\triangle PQR$,`),
          m(`PR^2 + QR^2 = PQ^2`, `(Pyth. theorem)`),
          m(`QR = \\sqrt{30^2 - 24^2}\\text{ cm}`),
          m(`= 18\\text{ cm}`),
          m(`RS = QS - QR = (28 - 18)\\text{ cm}`),
          m(`= 10\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle PRS$,`),
          m(`PS^2 = PR^2 + RS^2`, `(Pyth. theorem)`),
          m(`PS = \\sqrt{PR^2 + RS^2}`),
          m(`= \\sqrt{24^2 + 10^2}\\text{ cm}`),
          m(`= ${uu(`26\\text{ cm}`)}`),
        ]),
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
          m(`\\because\\; \\triangle RST \\cong \\triangle RUT`, `(SSS)`),
          m(`\\therefore\\; \\angle RTS = \\angle RTU`, `(corr. ∠s, ≅ △s)`),
          m(`\\angle RTS + \\angle RTU = 180^\\circ`, `(adj. ∠s on st. line)`),
          m(`2\\angle RTS = 180^\\circ \\implies \\angle RTS = 90^\\circ`),
          m(`ST = \\frac{1}{2} SU = \\frac{1}{2} \\times 2\\sqrt{2} = \\sqrt{2}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle RST$,`),
          m(`RT^2 + ST^2 = RS^2`, `(Pyth. theorem)`),
          m(`g^2 + (\\sqrt{2})^2 = 4^2`),
          m(`g^2 = 16 - 2 = 14`),
          m(`g = \\sqrt{14}`),
          m(`= ${uu(`3.74`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
    ],
  },
  {
    id: "q31",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`Let $D$ be a point on $BC$ such that $AD \\perp BC$.`),
          m(`\\because\\; \\triangle ABD \\cong \\triangle ACD`, `(RHS)`),
          m(`\\therefore\\; BD = CD = \\frac{32}{2}\\text{ cm} = 16\\text{ cm}`, `(corr. sides, ≅ △s)`),
          t(`In $\\triangle ABD$,`),
          m(`BD^2 + AD^2 = AB^2`, `(Pyth. theorem)`),
          m(`AD = \\sqrt{34^2 - 16^2}\\text{ cm} = \\sqrt{900}\\text{ cm} = 30\\text{ cm}`),
          t(`$\\therefore$ The height of $\\triangle ABC$ with base $BC$ is $30\\text{ cm}$.`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Area of } \\triangle ABC = \\frac{1}{2} \\times BC \\times AD`),
          m(`= \\frac{1}{2} \\times 32 \\times 30\\text{ cm}^2`),
          m(`= ${uu(`480\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q32",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Let $S$ be a point on $QR$ such that $PS \\perp QR$.`),
          m(`\\because\\; \\text{Area of } \\triangle PQR = 1680\\text{ cm}^2`),
          m(`\\therefore\\; \\frac{1}{2} \\times 48\\text{ cm} \\times PS = 1680\\text{ cm}^2`),
          m(`PS = 70\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle PQS \\cong \\triangle PRS`, `(RHS)`),
          m(`\\therefore\\; QS = RS = \\frac{1}{2} \\times 48\\text{ cm} = 24\\text{ cm}`, `(corr. sides, ≅ △s)`),
          t(`In $\\triangle PQS$,`),
          m(`PQ^2 = PS^2 + QS^2`, `(Pyth. theorem)`),
          m(`PQ = \\sqrt{70^2 + 24^2}\\text{ cm} = ${uu(`74\\text{ cm}`)}`),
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
        steps: align([
          t(`Let $x\\text{ cm}$ be the length of $AC$.`),
          t(`Then, $AB = \\frac{5}{4}AC = \\frac{5}{4}x\\text{ cm}$.`),
          m(`AB^2 = AC^2 + BC^2`, `(Pyth. theorem)`),
          m(`\\left(\\frac{5}{4}x\\right)^2 = x^2 + 17^2`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\frac{25}{16}x^2 - x^2 = 289`),
          m(`\\frac{9}{16}x^2 = 289`),
          m(`x = \\sqrt{\\frac{4624}{9}} = 22.7 \\text{ (cor. to 3 sig. fig.)}`),
          t(`$\\therefore$ The length of $AC$ is $22.7\\text{ cm}$.`),
        ]),
      },
    ],
  },
  {
    id: "q34",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`Let $x\\text{ cm}$ be the length of $BC$. Then $AB = \\frac{8}{15}x\\text{ cm}$.`),
          m(`\\frac{1}{2} \\times \\frac{8}{15}x \\times x = 240`),
          m(`\\frac{4}{15}x^2 = 240 \\implies x^2 = 900`),
          m(`x = \\sqrt{900} = 30`),
          t(`$\\therefore$ The length of $BC$ is $30\\text{ cm}$.`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`AB = \\frac{8}{15} \\times 30\\text{ cm} = 16\\text{ cm}`),
          m(`AC^2 = AB^2 + BC^2`, `(Pyth. theorem)`),
          m(`AC = \\sqrt{16^2 + 30^2}\\text{ cm} = \\sqrt{1156}\\text{ cm} = 34\\text{ cm}`),
          m(`\\text{Perimeter of } \\triangle ABC = (30 + 16 + 34)\\text{ cm}`),
          m(`= ${uu(`80\\text{ cm}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q35",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`BC : AC = 1 : 2 \\implies AC = 2y\\text{ cm}`),
          m(`AB^2 + BC^2 = AC^2`, `(Pyth. theorem)`),
          m(`x^2 + y^2 = (2y)^2`),
          m(`x^2 = 3y^2`),
          m(`\\frac{x}{y} = \\sqrt{3}`),
          m(`\\therefore\\; x : y = ${uu(`\\sqrt{3} : 1`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\frac{1}{2} \\times x \\times y = \\sqrt{12}`),
          m(`\\frac{1}{2} \\times \\sqrt{3}y \\times y = \\sqrt{12}`),
          m(`y^2 = \\frac{2\\sqrt{12}}{\\sqrt{3}} = 4`),
          m(`y = ${uu(`2`)}`),
          m(`x = \\sqrt{3}y = ${uu(`2\\sqrt{3}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q36",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`PT = RS = 15\\text{ cm}`),
          t(`In $\\triangle PQT$,`),
          m(`PT^2 + QT^2 = PQ^2`, `(Pyth. theorem)`),
          m(`QT = \\sqrt{17^2 - 15^2}\\text{ cm}`),
          m(`= ${uu(`8\\text{ cm}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`TR = PS = 15\\text{ cm}`),
          m(`QR = QT + TR`),
          m(`= (8 + 15)\\text{ cm}`),
          m(`= ${uu(`23\\text{ cm}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q37",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Let $E$ be a point on $BC$ such that $DE \\perp BC$.`),
          m(`EC = BC - AD = (25 - 9)\\text{ cm} = 16\\text{ cm}`),
          m(`DE = AB = 12\\text{ cm}`),
          t(`In $\\triangle DEC$,`),
          m(`CD^2 = DE^2 + EC^2`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`CD = \\sqrt{12^2 + 16^2}\\text{ cm}`),
          m(`= \\sqrt{400}\\text{ cm} = 20\\text{ cm}`),
          m(`\\text{Perimeter} = AB + BC + CD + AD`),
          m(`= (12 + 25 + 20 + 9)\\text{ cm}`),
          m(`= ${uu(`66\\text{ cm}`)}`),
        ]),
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
        steps: align([
          t(`In $\\triangle PQR$,`),
          m(`PQ^2 + QR^2 = PR^2`, `(Pyth. theorem)`),
          m(`QR = \\sqrt{15^2 - 9^2}\\text{ cm} = 12\\text{ cm}`),
          t(`In $\\triangle PQS$,`),
          m(`PQ^2 + QS^2 = PS^2`, `(Pyth. theorem)`),
          m(`QS = \\sqrt{41^2 - 9^2}\\text{ cm} = 40\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`RS = QS - QR`),
          m(`= (40 - 12)\\text{ cm} = 28\\text{ cm}`),
          m(`\\text{Area of } \\triangle PRS = \\frac{1}{2} \\times RS \\times PQ`),
          m(`= \\frac{1}{2} \\times 28 \\times 9\\text{ cm}^2`),
          m(`= ${uu(`126\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },
  {
    id: "q39",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\frac{1}{2} \\times AC \\times 28 = 336 \\implies AC = 24\\text{ cm}`),
          t(`In $\\triangle ABD$,`),
          m(`AD^2 + BD^2 = AB^2`, `(Pyth. theorem)`),
          m(`AD = \\sqrt{53^2 - 28^2}\\text{ cm}`),
          m(`= 45\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`CD = AD - AC = (45 - 24)\\text{ cm} = 21\\text{ cm}`),
          t(`In $\\triangle BCD$,`),
          m(`BC^2 = BD^2 + CD^2`, `(Pyth. theorem)`),
          m(`BC = \\sqrt{28^2 + 21^2}\\text{ cm}`),
          m(`= ${uu(`35\\text{ cm}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q40",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Join $QS$. In $\\triangle QRS$,`),
          m(`QS^2 = QR^2 + RS^2`, `(Pyth. theorem)`),
          m(`QS = \\sqrt{10.4^2 + 15.3^2}\\text{ cm} = 18.5\\text{ cm}`),
          t(`In $\\triangle PQS$,`),
          m(`PQ^2 + PS^2 = QS^2`, `(Pyth. theorem)`),
          m(`PQ = \\sqrt{18.5^2 - 17.5^2}\\text{ cm} = 6\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Perimeter} = (6 + 10.4 + 15.3 + 17.5)\\text{ cm}`),
          m(`= ${uu(`49.2\\text{ cm}`)}`),
          m(`\\text{Area} = \\text{area of } \\triangle PQS + \\text{area of } \\triangle QRS`),
          m(`= \\left(\\frac{1}{2} \\times 17.5 \\times 6 + \\frac{1}{2} \\times 15.3 \\times 10.4\\right)\\text{ cm}^2`),
          m(`= ${uu(`132.06\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q41",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle DEG$, $DE = 6\\text{ cm}$ and $EG = 18\\text{ cm}$.`),
          m(`DG^2 = DE^2 + EG^2`, `(Pyth. theorem)`),
          m(`DG = \\sqrt{6^2 + 18^2}\\text{ cm}`),
          m(`= \\sqrt{360}\\text{ cm}`),
          m(`= ${uu(`19.0\\text{ cm}`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`In $\\triangle AEG$, $AG = 12\\text{ cm}$.`),
          m(`AE^2 = AG^2 + EG^2`, `(Pyth. theorem)`),
          m(`AE = \\sqrt{12^2 + 18^2}\\text{ cm}`),
          m(`= \\sqrt{468}\\text{ cm}`),
          m(`= ${uu(`21.6\\text{ cm}`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
    ],
  },
  {
    id: "q42",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Produce $SR$ to meet $TU$ at $W$.`),
          m(`SR = \\sqrt{49}\\text{ cm} = 7\\text{ cm}`),
          m(`RW = QT = \\sqrt{529}\\text{ cm} = 23\\text{ cm}`),
          m(`WU = TU - QR = (23 - 7)\\text{ cm} = 16\\text{ cm}`),
          m(`SW = SR + RW = (7 + 23)\\text{ cm} = 30\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle SWU$,`),
          m(`SU^2 = SW^2 + WU^2`, `(Pyth. theorem)`),
          m(`SU = \\sqrt{30^2 + 16^2}\\text{ cm}`),
          m(`= \\sqrt{1156}\\text{ cm}`),
          m(`= ${uu(`34\\text{ cm}`)}`),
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
          t(`In $\\triangle PQR$,`),
          m(`PR = \\sqrt{(\\sqrt{7})^2 + (\\sqrt{2})^2} = \\sqrt{9} = 3`, `(Pyth. theorem)`),
          t(`In $\\triangle PRT$,`),
          m(`PT = \\sqrt{3^2 + (\\sqrt{3})^2} = \\sqrt{12}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle PQS$,`),
          m(`PS = \\sqrt{(\\sqrt{7})^2 + (\\sqrt{2} + \\sqrt{8})^2}`, `(Pyth. theorem)`),
          m(`= \\sqrt{25} = 5`),
          m(`\\therefore\\; x = PS - PT = 5 - \\sqrt{12}`),
          m(`= ${uu(`1.54`)} \\text{ (cor. to 2 d.p.)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 11 ── */
  {
    id: "q44",
    boxes: [{
      bare: true,
      steps: align([
        t(`In $\\triangle SQR$, $\\because\\; \\angle SQR = \\angle SRQ$`),
        m(`\\therefore\\; SR = SQ = y`, `(sides opp. equal ∠s)`),
        m(`PS = PR - SR = 9 - y`),
        t(`In $\\triangle PQS$,`),
        m(`PS^2 = PQ^2 + QS^2`, `(Pyth. theorem)`),
        m(`(9 - y)^2 = (\\sqrt{27})^2 + y^2`),
        m(`81 - 18y + y^2 = 27 + y^2`),
        m(`18y = 54 \\implies y = ${uu(`3`)}`),
      ]),
    }],
  },
  {
    id: "q45",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ABD$,`),
          m(`AB^2 + AD^2 = BD^2`, `(Pyth. theorem)`),
          m(`AB = \\sqrt{5^2 - 4^2}\\text{ cm} = 3\\text{ cm}`),
          t(`$\\therefore$ The height of trapezium $ABCD$ is $3\\text{ cm}$.`),
          h("(b)"),
          t(`Let $CD = BC = x\\text{ cm}$. Then $CE = (4 - x)\\text{ cm}$, $DE = 3\\text{ cm}$.`),
          m(`x^2 = (4 - x)^2 + 3^2`, `(Pyth. theorem)`),
          m(`x^2 = 16 - 8x + x^2 + 9 \\implies 8x = 25 \\implies x = 3.125`),
          m(`\\text{Perimeter} = (3 + 3.125 + 3.125 + 4)\\text{ cm} = ${uu(`13.25\\text{ cm}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(c)"),
          m(`\\text{Area of trapezium } ABCD = \\frac{1}{2}(BC + AD) \\times AB`),
          m(`= \\frac{1}{2}(3.125 + 4) \\times 3\\text{ cm}^2`),
          m(`= ${uu(`10.6875\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 12 ── */
  {
    id: "q46",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle PQR$,`),
          m(`PQ^2 + QR^2 = PR^2`, `(Pyth. theorem)`),
          m(`QR = \\sqrt{73^2 - 48^2}\\text{ cm} = 55\\text{ cm}`),
          m(`QS = QR - RS = (55 - 20)\\text{ cm} = ${uu(`35\\text{ cm}`)}`),
          h("(b)"),
          m(`\\text{Area of } \\triangle PQS = \\frac{1}{2} \\times 35 \\times 48\\text{ cm}^2 = ${uu(`840\\text{ cm}^2`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(c)"),
          t(`In $\\triangle PQS$,`),
          m(`PS = \\sqrt{48^2 + 35^2}\\text{ cm} = \\sqrt{3529}\\text{ cm}`, `(Pyth. theorem)`),
          m(`\\frac{1}{2} \\times PS \\times QT = 840\\text{ cm}^2`),
          m(`\\frac{1}{2} \\times \\sqrt{3529} \\times QT = 840`),
          m(`QT = ${uu(`28.3\\text{ cm}`)} \\text{ (cor. to 3 sig. fig.)}`),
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
          m(`\\frac{\\text{Area of } \\triangle PQR}{\\text{Area of } \\triangle PSR} = \\frac{3}{5}`),
          m(`\\frac{\\frac{1}{2} \\times PQ \\times RS}{\\frac{1}{2} \\times PS \\times RS} = \\frac{3}{5}`),
          m(`\\frac{24\\text{ m}}{PS} = \\frac{3}{5}`),
          m(`PS = 40\\text{ m}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`QS = PS - PQ = (40 - 24)\\text{ m} = 16\\text{ m}`),
          t(`In $\\triangle PRS$,`),
          m(`RS = \\sqrt{41^2 - 40^2}\\text{ m} = 9\\text{ m}`, `(Pyth. theorem)`),
          m(`\\text{Area of } \\triangle QRS = \\frac{1}{2} \\times 16 \\times 9\\text{ m}^2`),
          m(`= ${uu(`72\\text{ m}^2`)}`),
        ]),
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [23.9, 465.3, 3, 0.68],
  q2: [23.9, 551.2, 3, 0.68],
  q3: [23.9, 642.5, 3, 0.68],
  q4: [23.9, 737.3, 3, 0.68],
  q5: [27.9, 80.5, 3, 0.68],
  q6: [27.9, 177.7, 2, 0.68],
  q7: [27.9, 271.7, 2, 0.68],
  q8: [27.9, 342.8, 2, 0.68],
  q9: [27.9, 434.8, 3, 0.68],
  q10: [27.9, 540.7, 3, 0.68],
  q11: [27.9, 643.9, 2, 0.68],
  q12: [27.9, 737.9, 2, 0.68],
  q13: [27.9, 207.3, 3, 0.68],
  q14: [27.9, 327.9, 3, 0.68],
  q15: [27.9, 426.0, 3, 0.68],
  q16: [45.3, 553.7, 4, 0.72],
  q17: [45.3, 693.3, 4, 0.72],
  q18: [45.3, 80.9, 4, 0.72],
  q19: [27.9, 227.3, 3, 0.68],
  q20: [45.3, 365.7, 4, 0.72],
  q21: [45.3, 494.9, 6, 0.72],
  q22: [45.3, 673.2, 4, 0.72],
  q23: [45.3, 115.0, 4, 0.72],
  q24: [27.9, 235.7, 3, 0.68],
  q25: [27.9, 351.4, 2, 0.68],
  q26: [27.9, 433.8, 2, 0.68],
  q27: [27.9, 515.5, 3, 0.68],
  q28: [45.3, 650.3, 6, 0.72],
  q29: [45.3, 81.1, 4, 0.72],
  q30: [45.3, 278.9, 6, 0.72],
  q31: [45.3, 505.4, 6, 0.72],
  q32: [45.3, 80.6, 4, 0.72],
  q33: [45.3, 358.0, 6, 0.72],
  q34: [45.3, 559.1, 4, 0.72],
  q35: [45.3, 82.2, 4, 0.72],
  q36: [45.3, 373.5, 6, 0.72],
  q37: [45.3, 602.7, 4, 0.72],
  q38: [45.3, 80.6, 6, 0.72],
  q39: [45.3, 303.5, 4, 0.72],
  q40: [45.3, 539.9, 4, 0.72],
  q41: [45.3, 81.0, 6, 0.72],
  q42: [45.3, 350.6, 4, 0.72],
  q43: [45.3, 598.5, 4, 0.72],
  q44: [45.3, 80.8, 6, 0.72],
  q45: [45.3, 351.6, 4, 0.72],
  q46: [45.3, 81.2, 6, 0.72],
  q47: [45.3, 459.2, 6, 0.72],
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
