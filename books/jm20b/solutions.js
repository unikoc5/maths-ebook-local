/**
 * Worked solutions for S2 JM20 (B) Pythagoras' Theorem.
 * 14 printed questions (q1–q14).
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
        steps: align([
          t(`In $\\triangle PQR$,`),
          m(`PR^2 = PQ^2 + QR^2`, `(Pyth. theorem)`),
          m(`PR = \\sqrt{12^2 + 16^2}\\text{ cm} = 20\\text{ cm}`),
          t(`In $\\triangle PRS$,`),
          m(`PR^2 + RS^2 = PS^2`, `(Pyth. theorem)`),
          m(`RS = \\sqrt{29^2 - 20^2}\\text{ cm} = 21\\text{ cm}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Area of } PQRS = \\text{area of } \\triangle PQR + \\text{area of } \\triangle PRS`),
          m(`= \\left(\\frac{1}{2} \\times 16 \\times 12 + \\frac{1}{2} \\times 21 \\times 20\\right)\\text{ cm}^2`),
          m(`= ${uu(`306\\text{ cm}^2`)}`),
          t(`$\\therefore$ Answer: **A**`),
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
        steps: align([
          t(`In $\\triangle ADE$, $DE = 24 - 9 = 15\\text{ cm}$.`),
          m(`AD = \\sqrt{17^2 - 15^2}\\text{ cm} = 8\\text{ cm}`, `(Pyth. theorem)`),
          t(`In $\\triangle CDF$,`),
          m(`CD = \\sqrt{25^2 - 24^2}\\text{ cm} = 7\\text{ cm}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle ABC$, $AC = 8 + 7 = 15\\text{ cm}$.`),
          m(`BC = \\sqrt{25^2 - 15^2}\\text{ cm} = 20\\text{ cm}`, `(Pyth. theorem)`),
          m(`\\text{Area of } \\triangle ABC = \\frac{1}{2} \\times 20 \\times 15\\text{ cm}^2 = ${uu(`150\\text{ cm}^2`)}`),
          t(`$\\therefore$ Answer: **C**`),
        ]),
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
          t(`In $\\triangle PQR$,`),
          m(`PR = \\sqrt{34^2 - 16^2}\\text{ cm} = 30\\text{ cm}`, `(Pyth. theorem)`),
          m(`\\angle RPS + \\angle PRQ = 180^\\circ`, `(int. ∠s, PS // QR)`),
          m(`\\angle RPS = 90^\\circ`),
          t(`In $\\triangle PRS$,`),
          m(`PS = \\sqrt{50^2 - 30^2}\\text{ cm} = 40\\text{ cm}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Area of } PQRS = \\frac{1}{2}(PS + QR) \\times PR`),
          m(`= \\frac{1}{2}(40 + 16) \\times 30\\text{ cm}^2`),
          m(`= ${uu(`840\\text{ cm}^2`)}`),
          t(`$\\therefore$ Answer: **B**`),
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
        steps: align([
          t(`Join $CE$. Then $ABCE$ is a rectangle and $CE = AB = 10\\text{ cm}$.`),
          t(`Let $CD = DE = x\\text{ cm}$. In $\\triangle CDE$,`),
          m(`x^2 + x^2 = 10^2`, `(Pyth. theorem)`),
          m(`2x^2 = 100 \\implies x^2 = 50 \\implies x = \\sqrt{50}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Area of } ABCDE = \\text{area of } ABCE - \\text{area of } \\triangle CDE`),
          m(`= \\left(10 \\times 14 - \\frac{1}{2} \\times \\sqrt{50} \\times \\sqrt{50}\\right)\\text{ cm}^2`),
          m(`= ${uu(`115\\text{ cm}^2`)}`),
          t(`$\\therefore$ Answer: **C**`),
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
          t(`Let $x\\text{ cm}$ be the base of the triangular cross-section.`),
          m(`x^2 + 20^2 = 29^2`, `(Pyth. theorem)`),
          m(`x = \\sqrt{29^2 - 20^2} = 21`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Volume} = \\frac{1}{2} \\times 21 \\times 20 \\times 32\\text{ cm}^3`),
          m(`= ${uu(`6720\\text{ cm}^3`)}`),
          t(`$\\therefore$ Answer: **B**`),
        ]),
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q6",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Drop a perpendicular from the top-left vertex of the trapezium to the base; let the cut-off base segment be $x\\text{ cm}$.`),
          m(`x^2 + 9^2 = 15^2`, `(Pyth. theorem)`),
          m(`x = \\sqrt{15^2 - 9^2} = 12`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Volume} = \\frac{1}{2}[5 + (12 + 5)] \\times 9 \\times 14\\text{ cm}^3`),
          m(`= \\frac{1}{2} \\times 22 \\times 9 \\times 14\\text{ cm}^3`),
          m(`= ${uu(`1386\\text{ cm}^3`)}`),
          t(`$\\therefore$ Answer: **C**`),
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
          t(`Let $RS = x\\text{ cm}$. Then $QS = (28 - x)\\text{ cm}$.`),
          m(`\\frac{1}{2} \\times x \\times 15 = \\frac{1}{2}(28 - x) \\times 15 + 90`),
          m(`15x = 300 \\implies x = 20`),
          t(`In $\\triangle PQS$, $QS = 8\\text{ cm}$.`),
          m(`PQ = \\sqrt{15^2 + 8^2}\\text{ cm} = 17\\text{ cm}`, `(Pyth. theorem)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle PSR$,`),
          m(`PR = \\sqrt{15^2 + 20^2}\\text{ cm} = 25\\text{ cm}`, `(Pyth. theorem)`),
          m(`\\text{Perimeter of } \\triangle PQR = (17 + 28 + 25)\\text{ cm}`),
          m(`= ${uu(`70\\text{ cm}`)}`),
          t(`$\\therefore$ Answer: **B**`),
        ]),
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
        steps: align([
          t(`Let $X$ be the point directly above $H$ at the level of $A$.`),
          m(`AX = 13 - 6 + 5 = 12`),
          m(`HX = 12 - 9 + 6 - 4 = 5`),
        ]),
      },
      {
        bare: true,
        steps: align([
          t(`In $\\triangle AHX$,`),
          m(`AH^2 = AX^2 + HX^2`, `(Pyth. theorem)`),
          m(`AH = \\sqrt{12^2 + 5^2} = ${uu(`13`)}`),
          t(`$\\therefore$ Answer: **D**`),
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
          t(`In $\\triangle RUT$,`),
          m(`RU = \\sqrt{29^2 - 21^2}\\text{ cm} = 20\\text{ cm}`, `(Pyth. theorem)`),
          t(`Let $PS = RS = x\\text{ cm}$. Then $SU = (x - 20)\\text{ cm}$.`),
          m(`\\triangle PSU \\sim \\triangle TRU`, `(AAA)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\frac{PS}{TR} = \\frac{SU}{RU} \\implies \\frac{x}{21} = \\frac{x - 20}{20}`, `(corr. sides, ~ △s)`),
          m(`20x = 21x - 420 \\implies x = 420`),
          m(`\\frac{PU}{TU} = \\frac{PS}{TR} \\implies PU = \\frac{420}{21} \\times 29\\text{ cm} = ${uu(`580\\text{ cm}`)}`),
          t(`$\\therefore$ Answer: **C**`),
        ]),
      },
    ],
  },
  {
    id: "q10",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`Let $ST = x\\text{ cm}$. Then $PT = 3x\\text{ cm}$, $PQ = PS = 4x\\text{ cm}$.`),
          t(`In $\\triangle PQT$, $QT = \\sqrt{(4x)^2 + (3x)^2} = 5x\\text{ cm}$ (Pyth. theorem).`),
          m(`\\triangle PQT \\sim \\triangle STU`, `(AAA)`),
          m(`\\frac{TU}{QT} = \\frac{ST}{PQ} \\implies TU = \\frac{5}{4}x\\text{ cm}`, `(corr. sides, ~ △s)`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\frac{1}{2}(5x)\\left(\\frac{5}{4}x\\right) = 75 \\implies \\frac{25}{8}x^2 = 75 \\implies x^2 = 24`),
          t(`In $\\triangle STU$, $SU = \\sqrt{(\\frac{5}{4}x)^2 - x^2} = \\frac{3}{4}x\\text{ cm}$ (Pyth. theorem).`),
          m(`RU = 4x - \\frac{3}{4}x = \\frac{13}{4}x\\text{ cm}`),
          m(`\\text{Area of } \\triangle QRU = \\frac{1}{2}(4x)\\left(\\frac{13}{4}x\\right) = \\frac{13}{2}(24) = ${uu(`156\\text{ cm}^2`)}`),
          t(`$\\therefore$ Answer: **C**`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q11",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle DBA$,`),
          m(`\\angle ABC = \\angle DBA`, `(common ∠)`),
          m(`\\angle BAC = \\angle BDA`, `(given)`),
          m(`\\angle ACB = 180^\\circ - \\angle ABC - \\angle BAC = \\angle DAB`, `(∠ sum of △)`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle DBA`, `(AAA)`),
          h("(b)(i)"),
          m(`\\frac{AB}{DB} = \\frac{BC}{BA}`, `(corr. sides, ~ △s)`),
          m(`AB = \\sqrt{10.5 \\times 42}\\text{ cm} = ${uu(`21\\text{ cm}`)}`),
          h("(b)(ii)"),
          m(`CD = BD - BC = (42 - 10.5)\\text{ cm} = 31.5\\text{ cm}`),
          m(`\\text{Area of } \\triangle ACD = \\frac{1}{2} \\times 31.5 \\times 21\\text{ cm}^2 = ${uu(`330.75\\text{ cm}^2`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)(iii)"),
          t(`In $\\triangle ABD$,`),
          m(`AD = \\sqrt{21^2 + 42^2}\\text{ cm} = \\sqrt{2205}\\text{ cm}`, `(Pyth. theorem)`),
          m(`\\frac{1}{2} \\times AD \\times CE = 330.75\\text{ cm}^2`),
          m(`\\frac{1}{2} \\times \\sqrt{2205} \\times CE = 330.75`),
          m(`CE \\approx 14.0872\\text{ cm} > 14\\text{ cm}`),
          t(`$\\therefore$ Kevin's claim is disagreed.`),
        ]),
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q12",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`In $\\triangle PST$ and $\\triangle QTR$,`),
          m(`\\angle TQR + \\angle SPT = 180^\\circ \\implies \\angle TQR = 90^\\circ = \\angle SPT`, `(int. ∠s, PS // QR)`),
          m(`\\angle PST + \\angle SPT = \\angle RTS + \\angle QTR`, `(ext. ∠ of △)`),
          m(`\\angle PST + 90^\\circ = 90^\\circ + \\angle QTR \\implies \\angle PST = \\angle QTR`),
          m(`\\angle PTS = 180^\\circ - \\angle SPT - \\angle PST = \\angle QRT`, `(∠ sum of △)`),
          m(`\\therefore\\; \\triangle PST \\sim \\triangle QTR`, `(AAA)`),
          h("(b)(i)"),
          m(`\\frac{QR}{PT} = \\frac{QT}{PS} \\implies \\frac{QR}{16} = \\frac{24}{12}`, `(corr. sides, ~ △s)`),
          m(`QR = ${uu(`32\\text{ cm}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)(ii)"),
          t(`In $\\triangle PST$, $ST = \\sqrt{12^2 + 16^2} = 20\\text{ cm}$ (Pyth. theorem).`),
          t(`In $\\triangle QRT$, $RT = \\sqrt{32^2 + 24^2} = 40\\text{ cm}$ (Pyth. theorem).`),
          m(`\\text{Area of } \\triangle RST = \\frac{1}{2} \\times 40 \\times 20\\text{ cm}^2 = ${uu(`400\\text{ cm}^2`)}`),
          h("(b)(iii)"),
          t(`In $\\triangle RST$, $RS = \\sqrt{40^2 + 20^2} = \\sqrt{2000}\\text{ cm}$ (Pyth. theorem).`),
          m(`\\frac{1}{2} \\times \\sqrt{2000} \\times TU = 400`),
          m(`TU \\approx 17.8885\\text{ cm} < 18\\text{ cm}`),
          t(`$\\therefore$ The distance between $T$ and $U$ is less than $18\\text{ cm}$.`),
        ]),
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`In $\\triangle AEB$,`),
          m(`x^2 + h^2 = 5.4^2 \\implies h^2 = 5.4^2 - x^2`, `(Pyth. theorem)`),
          t(`In $\\triangle DEB$, $AD = BC = 9.8\\text{ cm}$.`),
          m(`(x + 9.8)^2 + h^2 = 14^2`, `(Pyth. theorem)`),
          m(`x^2 + 19.6x + 9.8^2 + (5.4^2 - x^2) = 14^2`),
          m(`19.6x = 70.8`),
          m(`x = \\frac{70.8}{19.6} = \\frac{177}{49}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`x = ${uu(`3.61`)} \\text{ (cor. to 3 sig. fig.)}`),
          m(`\\therefore\\; h^2 = 5.4^2 - \\left(\\frac{177}{49}\\right)^2`),
          m(`h = \\sqrt{5.4^2 - \\left(\\frac{177}{49}\\right)^2}`),
          m(`= ${uu(`4.01`)} \\text{ (cor. to 3 sig. fig.)}`),
        ]),
      },
    ],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: align([
        t(`In $\\triangle PQS$, $PS = \\sqrt{12^2 - h^2}$ (Pyth. theorem).`),
        t(`In $\\triangle QSR$, $SR = \\sqrt{14^2 - h^2}$ (Pyth. theorem).`),
        m(`\\because\\; PS + SR = 20 \\implies \\sqrt{12^2 - h^2} + \\sqrt{14^2 - h^2} = 20`),
        m(`(12^2 - h^2) + (14^2 - h^2) + 2\\sqrt{(12^2 - h^2)(14^2 - h^2)} = 400`),
        m(`\\sqrt{(12^2 - h^2)(14^2 - h^2)} = 30 + h^2`),
        m(`(144 - h^2)(196 - h^2) = (30 + h^2)^2`),
        m(`28\\,224 - 340h^2 + h^4 = 900 + 60h^2 + h^4`),
        m(`400h^2 = 27\\,324 \\implies h^2 = 68.31`),
        m(`h = ${uu(`8.26`)} \\text{ (cor. to 3 sig. fig.)}`),
      ]),
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.5, 207.5, 6, 0.72],
  q2: [41.5, 432.0, 4, 0.72],
  q3: [41.5, 82.2, 4, 0.72],
  q4: [41.5, 367.0, 6, 0.72],
  q5: [41.5, 621.1, 4, 0.72],
  q6: [41.5, 80.5, 4, 0.72],
  q7: [41.5, 317.9, 4, 0.72],
  q8: [45.3, 122.2, 6, 0.72],
  q9: [45.3, 351.2, 6, 0.72],
  q10: [45.3, 557.7, 4, 0.72],
  q11: [45.3, 81.4, 6, 0.72],
  q12: [45.5, 81.7, 6, 0.72],
  q13: [45.3, 81.0, 6, 0.72],
  q14: [45.3, 375.9, 4, 0.72],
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
