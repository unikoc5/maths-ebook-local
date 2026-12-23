/**
 * Worked solutions for S2 JM15 (A) Properties of Congruence.
 * 22 printed questions (Q12 appears in the ANS PDF but is omitted in the QUE PDF).
 * Source ANS fix: Q13(c) stopped at ∠CBD = 18°; completed to ∠ABC = 36°.
 * Printed diamonds (6): q2, q9, q11, q15, q18, q22.
 * Manim guides (4): q9, q11, q18, q22.
 */

import { m, t, align, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        pin(76, 650, 214, 678, `$\\triangle DEF \\cong \\triangle NQP$`),
        pin(248, 654, 378, 680, `$\\triangle DEF \\cong \\triangle RPQ$`),
        pin(422, 663, 550, 686, `$\\triangle ABC \\cong \\triangle EDC$`),
      ],
    }],
  },
  {
    id: "q2",
    flow: "row",
    boxes: [
      {
        bare: true,
        left: 68,
        w: 154,
        steps: [
          m(`\\angle A = \\angle X,\\; AB = XY`),
          m(`\\angle B = \\angle Y,\\; BC = YZ`),
          m(`\\angle C = \\angle Z,\\; AC = XZ`),
        ],
      },
      {
        bare: true,
        left: 236,
        w: 154,
        steps: [
          m(`\\angle D = \\angle B,\\; DE = BA`),
          m(`\\angle E = \\angle A,\\; EF = AC`),
          m(`\\angle F = \\angle C,\\; DF = BC`),
        ],
      },
      {
        bare: true,
        left: 404,
        w: 154,
        steps: [
          m(`\\angle P = \\angle Y,\\; PQ = YZ`),
          m(`\\angle Q = \\angle Z,\\; QR = ZX`),
          m(`\\angle R = \\angle X,\\; PR = YX`),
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
        left: 68,
        w: 154,
        steps: [
          m(`\\because\\; \\triangle PQR \\cong \\triangle ACB`),
          m(`QR = CB \\implies x = ${uu(`7`)}`),
          m(`PR = AB \\implies y = ${uu(`4`)}`),
          m(`PQ = AC \\implies z = ${uu(`8`)}`),
          t(`(corr. sides)`),
        ],
      },
      {
        bare: true,
        left: 236,
        w: 154,
        steps: [
          m(`\\because\\; \\triangle DEF \\cong \\triangle QPR`),
          m(`\\angle E = \\angle P \\implies x = ${uu(`36^\\circ`)}`),
          m(`\\angle F = \\angle R \\implies y = ${uu(`67^\\circ`)}`),
          t(`(corr. ∠s)`),
        ],
      },
      {
        bare: true,
        left: 404,
        w: 154,
        steps: [
          m(`\\because\\; \\triangle ABC \\cong \\triangle RPQ`),
          m(`3z + 2 = 29 \\implies z = ${uu(`9`)}`),
          m(`2y = 36^\\circ \\implies y = ${uu(`18^\\circ`)}`),
          m(`\\angle Q = 180^\\circ - 36^\\circ - 57^\\circ`),
          m(`\\phantom{\\angle Q} = 87^\\circ`),
          m(`x = \\angle C = \\angle Q = ${uu(`87^\\circ`)}`),
        ],
      },
    ],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; \\angle Q = \\angle A = 110^\\circ`, `corr. ∠s, ≅ △s`),
        m(`2a + 110^\\circ + 5a = 180^\\circ \\implies 7a = 70^\\circ \\implies a = ${uu(`10^\\circ`)}`),
        m(`\\textbf{(b)}\\; \\angle B = \\angle R = 5(10^\\circ) = ${uu(`50^\\circ`)},\\; \\angle C = \\angle P = 2(10^\\circ) = ${uu(`20^\\circ`)}`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; \\triangle ABC \\cong \\triangle FDE`),
        m(`\\therefore\\; DE = BC = 5,\\quad AC = FE = 6`, `corr. sides, ≅ △s`),
        m(`DE = DC + CE \\implies 5 = DC + 2 \\implies DC = 3`),
        m(`AC = AD + DC \\implies 6 = y + 3`),
        m(`y = ${uu(`3`)}`),
      ]),
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; \\triangle ABC \\cong \\triangle EDC`),
        m(`\\therefore\\; DC = BC = 6\\text{ cm},\\quad EC = AC = 8\\text{ cm}`, `corr. sides, ≅ △s`),
        m(`AD = AC - DC = (8 - 6)\\text{ cm} = ${uu(`2\\text{ cm}`)}`),
        m(`BE = BC + EC = (6 + 8)\\text{ cm} = ${uu(`14\\text{ cm}`)}`),
      ]),
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; \\angle BCD = 180^\\circ - 30^\\circ - 30^\\circ = 120^\\circ`, `∠ sum of △`),
        m(`x = \\angle DAB = \\angle BCD = ${uu(`120^\\circ`)}`, `corr. ∠s, ≅ △s`),
        m(`\\textbf{(b)}\\; DA = BC = 4,\\; CD = AB = 4 \\implies P = 4\\times 4 = ${uu(`16`)}`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; \\triangle ABC \\cong \\triangle DEB`),
        m(`\\therefore\\; BC = EB = EF + BF = (4 + 8)\\text{ cm} = 12\\text{ cm}`),
        m(`BD = CA = CF + AF = (8 + 7)\\text{ cm} = 15\\text{ cm}`),
        m(`BC + CD = BD \\implies 12 + CD = 15`),
        m(`CD = ${uu(`3\\text{ cm}`)}`),
      ]),
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; \\triangle PQN \\cong \\triangle PRN`, `given`),
        m(`\\therefore\\; \\angle PQN = \\angle PRN,\\; \\angle NPR = \\angle NPQ = 30^\\circ`, `corr. ∠s, ≅ △s`),
        m(`\\angle QPR = \\angle NPQ + \\angle NPR = 30^\\circ + 30^\\circ = 60^\\circ`),
        t(`In $\\triangle PQN$, $\\angle PNR = \\angle NPQ + \\angle PQN$`, `ext. ∠ of △`),
        m(`90^\\circ = 30^\\circ + \\angle PQN \\implies \\angle PQN = 60^\\circ`),
        m(`\\therefore\\; \\angle PRN = \\angle PQN = \\angle QPR = 60^\\circ`),
        t(`$\\therefore\\; \\underline{\\underline{\\text{Yes, } \\triangle PQR \\text{ is an equilateral triangle.}}}$`),
      ]),
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; ABCDH \\cong EFGHD`, `given`),
        m(`\\therefore\\; HG = DC \\implies x = ${uu(`13`)}`, `corr. sides, ≅ figures`),
        m(`EF = AB \\implies y = ${uu(`3`)}`),
        m(`DE = HA \\implies z = ${uu(`9`)}`),
      ]),
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`CD = AE = RS = 5\\text{ cm},\\quad DE = AC = ST = 12\\text{ cm}`, `corr. sides, ≅ figures`),
        m(`\\text{Perimeter} = 5 + 12 + 5 + \\tfrac{1}{2}\\pi(12) = ${uu(`(22 + 6\\pi)\\text{ cm}`)}`),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; 7x - 24^\\circ = 3x + 16^\\circ \\implies 4x = 40^\\circ \\implies x = 10^\\circ`),
        m(`\\angle DCB = 3(10^\\circ) + 16^\\circ = ${uu(`46^\\circ`)}`),
        m(`\\textbf{(b)}\\; 2\\angle CDB = 232^\\circ \\implies \\angle CDB = ${uu(`116^\\circ`)}`, `corr. ∠s`),
        m(`\\textbf{(c)}\\; \\angle CBD = 180^\\circ - 116^\\circ - 46^\\circ = 18^\\circ`, `∠ sum of △`),
        m(`\\angle ABC = 2\\angle CBD = 2(18^\\circ) = ${uu(`36^\\circ`)}`, `corr. ∠s`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; FG = AB = ${uu(`10\\text{ cm}`)}`),
        m(`\\textbf{(b)}\\; GH = BC = ${uu(`8\\text{ cm}`)}`),
        m(`\\textbf{(c)}\\; HF = CA = ${uu(`12\\text{ cm}`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\; \\because\\; \\triangle ABC \\cong \\triangle DEF \\implies \\angle B = \\angle E = ${uu(`15^\\circ`)}`, `corr. ∠s, ≅ △s`),
        m(`\\textbf{(b)}\\; \\text{In } \\triangle ABC,\\; 39^\\circ + 15^\\circ + \\angle C = 180^\\circ`, `∠ sum of △`),
        m(`\\angle C = 126^\\circ \\implies \\angle F = \\angle C = ${uu(`126^\\circ`)}`, `corr. ∠s, ≅ △s`),
      ]),
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; \\triangle PQR \\cong \\triangle NOM`, `given`),
        m(`\\therefore\\; \\angle N = \\angle P = 42^\\circ,\\quad OM = QR = 7.3\\text{ cm}`, `corr. ∠s & sides, ≅ △s`),
        m(`\\because\\; NO = OM = 7.3\\text{ cm} \\implies \\angle M = \\angle N = 42^\\circ`, `base ∠s, isos. △`),
        m(`\\text{In } \\triangle NOM,\\; 42^\\circ + \\angle O + 42^\\circ = 180^\\circ`, `∠ sum of △`),
        m(`\\angle O = ${uu(`96^\\circ`)}`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\; \\angle CHI = \\angle AGD = 101^\\circ`, `corr. ∠s, FA // HI`),
        m(`\\because\\; \\triangle AEF \\cong \\triangle CHI \\implies \\angle AEF = \\angle CHI = ${uu(`101^\\circ`)}`, `corr. ∠s, ≅ △s`),
        m(`\\textbf{(b)}\\; \\angle CIH = \\angle AFE = 52^\\circ`, `corr. ∠s, ≅ △s`),
        m(`\\angle CIH + \\angle IJG = 180^\\circ`, `int. ∠s, FA // HI`),
        m(`52^\\circ + \\angle IJG = 180^\\circ \\implies \\angle IJG = ${uu(`128^\\circ`)}`),
      ]),
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; AD = CB = 5,\\; AB = ED = 8 \\implies AC = 5 + 3 = 8 = AB`),
        t(`$\\therefore\\; \\underline{\\underline{\\text{Yes, } \\triangle ABC \\text{ is isosceles.}}}$`),
        m(`\\textbf{(b)}\\; \\angle BAC = \\angle DEA = 36^\\circ,\\quad \\angle DAE = \\angle BCA = 72^\\circ`),
        m(`\\angle NAC = \\tfrac{1}{2}(36^\\circ) = 18^\\circ \\implies \\angle NAE = 18^\\circ + 72^\\circ = 90^\\circ`),
        t(`$\\therefore\\; \\underline{\\underline{\\text{Yes, } AN \\perp AE.}}$`),
      ],
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: align([
        m(`PQ = PE + EQ = (6 + 9)\\text{ cm} = 15\\text{ cm}`),
        m(`\\text{Area of square } PQRS = 15 \\times 15 = 225\\text{ cm}^2`),
        m(`\\text{Area of trapezium } PAFE = \\tfrac{1}{6} \\times 225\\text{ cm}^2 = ${uu(`37.5\\text{ cm}^2`)}`),
      ]),
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\; \\text{In } \\triangle EFG,\\; \\angle FEG + \\angle EGF + 90^\\circ = 180^\\circ`, `∠ sum of △`),
        m(`\\angle FEG + \\angle EGF = 90^\\circ`),
        m(`\\because\\; \\triangle EFG \\cong \\triangle GHD \\implies \\angle HGD = \\angle FEG`),
        m(`\\angle FGD = \\angle HGD + \\angle EGF = \\angle FEG + \\angle EGF = 90^\\circ`),
        t(`$\\therefore\\; \\underline{\\underline{\\text{Yes, } FG \\perp DG.}}$`),
        m(`\\textbf{(b)}\\; FG = HD = 12\\text{ cm},\\quad EF = GH = x\\text{ cm}`, `corr. sides, ≅ △s`),
        m(`\\text{Area of trapezium } DEFG = \\tfrac{1}{2}[x + (x + 6)] \\times 12 = 144`),
        m(`2x + 6 = 24 \\implies 2x = 18 \\implies x = ${uu(`9`)}`),
      ]),
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\; \\because\\; \\triangle CFD \\cong \\triangle EDH \\implies DF = HD = 20\\text{ cm}`),
        m(`DE + 8 = 20 \\implies DE = ${uu(`12\\text{ cm}`)}`),
        m(`\\textbf{(b)}\\; \\angle DHE = \\angle FDC = 36^\\circ`, `corr. ∠s, ≅ △s`),
        m(`\\text{In } \\triangle DHE,\\; \\angle DEH + 36^\\circ + (36^\\circ + 18^\\circ) = 180^\\circ`, `∠ sum of △`),
        m(`\\angle DEH = ${uu(`90^\\circ`)}`),
        m(`\\textbf{(c)}\\; EH = CD = 1 + 15 = 16\\text{ cm} \\implies EG = 16 - 7 = 9\\text{ cm}`),
        m(`\\text{Area} = 2\\left(\\tfrac{1}{2} \\times 12 \\times 16\\right) - \\tfrac{1}{2} \\times 12 \\times 9 = 192 - 54 = ${uu(`138\\text{ cm}^2`)}`),
      ]),
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\textbf{(a)}\\; \\because\\; ABGEF \\cong DEHBC \\implies \\angle ABG = \\angle DEH = 115^\\circ`),
        m(`\\angle ABH = \\angle ABG - \\angle GBF = 115^\\circ - 65^\\circ = ${uu(`50^\\circ`)}`),
        m(`\\textbf{(b)}\\; \\angle BAF = \\angle EDC = 130^\\circ`, `corr. ∠s, ≅ figures`),
        m(`\\angle ABH + \\angle BAF = 50^\\circ + 130^\\circ = 180^\\circ`),
        t(`$\\therefore\\; \\underline{\\underline{\\text{Yes, } AF // BH}}$ (int. $\\angle$s supp.).`),
      ]),
    }],
  },
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: align([
        t(`**I:** No restriction on quadrilateral $ABCD$, so $AB$ and $DC$ may not be parallel. (I may not be true.)`),
        t(`**II:** $ABCD \\cong FEDC \\implies \\angle ADC = \\angle FCD \\implies AD // CF$ (alt. $\\angle$s equal). **True.**`),
        t(`**III:** $ABCD \\cong FEDC \\implies \\angle BCD = \\angle EDC \\implies BC // DE$ (alt. $\\angle$s equal). **True.**`),
        t(`**IV:** Join $BE$. From III, $\\angle CBE = \\angle DEB$ (alt. $\\angle$s, $BC // DE$).`),
        m(`\\angle ABC = \\angle FED \\implies \\angle ABE = \\angle FEB`, `corr. ∠s, ≅ figures`),
        t(`$\\therefore\\; AB // EF$ (alt. $\\angle$s equal). **True.**`),
        t(`$\\therefore\\; \\underline{\\underline{\\text{II, III and IV must be true.}}}$`),
      ]),
    }],
  },
];

/* ── Left-margin control buttons: UNDER [x, y, rows, scale] ── */
const UNDER = {
  q1: [24.0, 563.0, 4, 0.72],
  q2: [24.0, 710.0, 5, 0.68],
  q3: [24.0, 96.0, 4, 0.72],
  q4: [24.0, 419.0, 4, 0.72],
  q5: [24.0, 617.0, 4, 0.72],
  q6: [24.0, 96.0, 4, 0.72],
  q7: [24.0, 257.0, 4, 0.72],
  q8: [24.0, 456.0, 4, 0.72],
  q9: [24.0, 618.0, 6, 0.72],
  q10: [24.0, 276.0, 4, 0.72],
  q11: [24.0, 437.0, 6, 0.72],
  q13: [24.0, 113.0, 4, 0.72],
  q14: [24.0, 408.0, 4, 0.64],
  q15: [24.0, 509.0, 5, 0.68],
  q16: [24.0, 636.0, 4, 0.72],
  q17: [24.0, 96.0, 4, 0.72],
  q18: [24.0, 365.0, 6, 0.72],
  q19: [24.0, 600.0, 4, 0.72],
  q20: [24.0, 96.0, 4, 0.72],
  q21: [24.0, 420.0, 4, 0.72],
  q22: [24.0, 96.0, 6, 0.72],
  q23: [24.0, 312.0, 4, 0.72],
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
