/**
 * Worked solutions for S2 JM15 (B) Conditions for Congruent Triangles.
 * All 26 printed questions verified against QUE + ANS PDFs.
 * Source ANS fix: Q21 only asks to prove △AHE ≅ △GHC; stray (b) box omitted.
 * Printed diamonds (7): q1, q2, q13, q15, q21, q23, q25.
 * Manim guides (4): q15, q21, q23, q25.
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
        pin(110, 655, 152, 676, `$\\text{RHS}$`),
        pin(228, 650, 270, 672, `$\\text{SSS}$`),
        pin(348, 650, 390, 672, `$\\text{AAS}$`),
        pin(474, 650, 516, 672, `$\\text{ASA}$`),
        pin(106, 774, 148, 795, `$\\text{ASA}$`),
        pin(226, 768, 268, 790, `$\\text{SAS}$`),
        pin(354, 766, 396, 788, `$\\text{AAS}$`),
        pin(478, 766, 520, 788, `$\\text{SAS}$`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        pin(96, 169, 250, 190, `$\\triangle ABC \\cong \\triangle DEF\\;(\\text{SSS})$`),
        pin(338, 174, 512, 196, `$\\triangle ABC \\cong \\triangle FED\\;(\\text{AAS})$`),
        pin(92, 279, 254, 297, `$\\triangle ABC \\cong \\triangle EDF\\;(\\text{ASA})$`),
        pin(340, 276, 512, 295, `$\\triangle DEF \\cong \\triangle RPQ\\;(\\text{AAS})$`),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle PQR$ and $\\triangle ACB$,`),
        m(`PQ = AC,\\quad PR = AB,\\quad QR = CB`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle PQR \\cong \\triangle ACB`)}`, `SSS`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`\\angle A = \\angle E,\\; AB = EF,\\; \\angle B = \\angle F`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle EFD`)}`, `ASA`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle FED$,`),
        m(`\\angle A = \\angle F,\\quad AC = FD,\\quad \\angle C = \\angle D`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle FED`)}`, `ASA`),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`\\angle P = \\angle U,\\; \\angle Q = \\angle V,\\; QR = VT`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle PQR \\cong \\triangle UVT`)}`, `AAS`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle CDE$ and $\\triangle HJI$,`),
        m(`\\angle E = \\angle I = 90^\\circ`, `given`),
        m(`CD = HJ`, `given`),
        m(`DE = JI`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle CDE \\cong \\triangle HJI`)}`, `RHS`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle PQR$ and $\\triangle XYZ$,`),
        m(`QR = YZ`, `given`),
        m(`\\angle RQP = \\angle ZYX`, `given`),
        m(`QP = YX`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle PQR \\cong \\triangle XYZ`)}`, `SAS`),
      ],
    }],
  },
  {
    id: "q9",
    flow: "col",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** In $\\triangle ABC$ and $\\triangle YZX$,`),
          m(`AC = YX,\\; BC = ZX,\\; \\angle A = \\angle Y = 90^\\circ`, `given`),
          m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle YZX`)}`, `RHS`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** In $\\triangle IJK$ and $\\triangle NML$,`),
          m(`IJ = NM,\\; IK = NL,\\; \\angle I = \\angle N = 90^\\circ`, `given`),
          m(`\\therefore\\; ${uu(`\\triangle IJK \\cong \\triangle NML`)}`, `SAS`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(c)** In $\\triangle PQR$ and $\\triangle YZX$,`),
          m(`\\angle P = \\angle Y,\\; PR = YX,\\; \\angle R = \\angle X`, `given`),
          m(`\\therefore\\; ${uu(`\\triangle PQR \\cong \\triangle YZX`)}`, `ASA`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(d)** In $\\triangle PQR$ and $\\triangle ZYX$,`),
          m(`\\angle P = \\angle Z,\\; \\angle Q = \\angle Y,\\; RQ = XY`, `given`),
          m(`\\therefore\\; ${uu(`\\triangle PQR \\cong \\triangle ZYX`)}`, `AAS`),
        ],
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle RPQ$,`),
        m(`\\angle B = \\angle P,\\; \\angle A = \\angle R,\\; AC = RQ`, `given`),
        m(`\\therefore\\; \\triangle ABC \\cong \\triangle RPQ`, `AAS`),
        t(`In $\\triangle EDF$ and $\\triangle RPQ$,`),
        m(`\\angle D = \\angle P,\\; ED = RP,\\; \\angle E = \\angle R`, `given`),
        m(`\\therefore\\; \\triangle EDF \\cong \\triangle RPQ`, `ASA`),
        t(`$\\therefore\\; ${uu(`\\triangle ABC,\\; \\triangle EDF \\text{ and } \\triangle RPQ \\text{ are congruent.}`)}$`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle PQR$,`),
        m(`\\angle C = \\angle R = 90^\\circ,\\; AB = PQ,\\; BC = QR`, `given`),
        m(`\\therefore\\; \\triangle ABC \\cong \\triangle PQR`, `RHS`),
        t(`In $\\triangle PQR$ and $\\triangle XZY$,`),
        m(`\\angle P = \\angle X,\\; \\angle R = \\angle Y,\\; QR = ZY`, `given`),
        m(`\\therefore\\; \\triangle PQR \\cong \\triangle XZY`, `AAS`),
        t(`$\\therefore\\; ${uu(`\\triangle ABC,\\; \\triangle PQR \\text{ and } \\triangle XZY \\text{ are congruent.}`)}$`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle DFE$,`),
        m(`AB = DF,\\; AC = DE,\\; BC = FE`, `given`),
        m(`\\therefore\\; \\triangle ABC \\cong \\triangle DFE`, `SSS`),
        t(`In $\\triangle DFE$ and $\\triangle QPR$,`),
        m(`DE = QR,\\; \\angle D = \\angle Q,\\; DF = QP`, `given`),
        m(`\\therefore\\; \\triangle DFE \\cong \\triangle QPR`, `SAS`),
        t(`$\\therefore\\; ${uu(`\\triangle ABC,\\; \\triangle DFE \\text{ and } \\triangle QPR \\text{ are congruent.}`)}$`),
      ],
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle KLN$ and $\\triangle MLN$,`),
        m(`KL = ML`, `given`),
        m(`KN = MN`, `given`),
        m(`LN = LN`, `common side`),
        m(`\\therefore\\; ${uu(`\\triangle KLN \\cong \\triangle MLN`)}`, `SSS`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle CDA$,`),
        m(`\\angle ABC = \\angle CDA = 90^\\circ`, `given`),
        m(`AC = AC`, `common side`),
        m(`AB = CD`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle CDA`)}`, `RHS`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ACD$ and $\\triangle ECB$,`),
        m(`\\angle ADC = \\angle EBC = 103^\\circ`, `given`),
        m(`\\angle ACD = \\angle ECB`, `common angle`),
        m(`AC = EC = 10\\text{ cm}`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ACD \\cong \\triangle ECB`)}`, `AAS`),
      ],
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABD$ and $\\triangle ACE$,`),
        m(`\\angle ADB = \\angle AEC = 90^\\circ`, `given`),
        m(`\\angle BAD = \\angle CAE`, `common angle`),
        m(`AB = AC`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ABD \\cong \\triangle ACE`)}`, `AAS`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ZYX$, $\\angle Z = 180^\\circ - 50^\\circ - 30^\\circ = 100^\\circ$`, `∠ sum of △`),
        t(`In $\\triangle ABC$ and $\\triangle ZYX$:`),
        m(`\\angle A = \\angle Z,\\; AB = ZY = 8,\\; \\angle B = \\angle Y`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle ZYX`)}`, `ASA`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** In $\\triangle ABC$ and $\\triangle EDC$,`),
        m(`AC = EC,\\quad \\angle ABC = \\angle EDC`, `given`),
        m(`\\angle ACB = \\angle ECD`, `vert. opp. ∠s`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle EDC`)}`, `AAS`),
        m(`\\textbf{(b)}\\; ED = AB = ${uu(`8`)}`, `corr. sides, ≅△s`),
      ],
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        t(`Let $\\angle A = x$, $\\angle B = y$. Then $\\angle ACE = \\angle CDE = y$.`),
        m(`\\angle ACD = x + y \\implies y + \\angle DCE = x + y`, `ext. ∠ of △`),
        m(`\\therefore\\; \\angle DCE = x = \\angle BAC`),
        m(`\\angle B = \\angle D,\\; \\angle BAC = \\angle DCE,\\; AC = CE`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle CDE`)}`, `AAS`),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; \\angle BAD = \\angle DCB,\\; \\angle ABD = \\angle CDB,\\; BD = DB`),
        m(`\\therefore\\; ${uu(`\\triangle ABD \\cong \\triangle CDB`)}`, `AAS`),
        t(`**(b)** $\\angle ADB = \\angle CBD$ $\\implies \\underline{\\underline{\\text{Yes, } AD // BC}}$ (alt. ∠s equal).`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle AHE$ and $\\triangle GHC$,`),
        m(`\\angle AEH = \\angle GCH`, `given`),
        m(`\\because\\; DA = DG \\implies \\angle EAH = \\angle CGH`, `base ∠s, isos. △`),
        m(`AH = GH`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle AHE \\cong \\triangle GHC`)}`, `AAS`),
      ],
    }],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** In $\\triangle EFH$ and $\\triangle EGH$,`),
        m(`\\angle EHF = \\angle EHG = 90^\\circ`, `EH ⊥ FG`),
        m(`EH = EH,\\quad \\angle EFH = \\angle EGH`, `common side; given`),
        m(`\\therefore\\; ${uu(`\\triangle EFH \\cong \\triangle EGH`)}`, `AAS`),
        m(`\\textbf{(b)}\\; \\angle FEH = \\angle GEH \\implies 2\\angle FEH = 46^\\circ \\implies \\angle FEH = ${uu(`23^\\circ`)}`),
      ]),
    }],
  },
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Perimeter of $\\triangle ABC =$ perimeter of $\\triangle FED$`),
        m(`(15 - y) + 18 + (3y + 1) = (3y - 3) + 22 + (y + 1)`),
        m(`2y + 34 = 4y + 20 \\implies 2y = 14 \\implies y = ${uu(`7`)}`),
        t(`**(b)** In $\\triangle ABC$ and $\\triangle FED$,`),
        m(`AB = 15 - 7 = 8\\text{ cm} = 7 + 1 = FE`),
        m(`BC = 18\\text{ cm} = 3(7) - 3 = ED`),
        m(`CA = 3(7) + 1 = 22\\text{ cm} = DF`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle FED`)}`, `SSS`),
      ]),
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; AO = BO,\\; \\angle AOC = \\angle DOA + \\angle COD = \\angle COB + \\angle COD = \\angle BOD`),
        m(`OC = OD \\implies ${uu(`\\triangle AOC \\cong \\triangle BOD`)}`, `SAS`),
        m(`\\textbf{(b)}\\; AC = BD`, `corr. sides, ≅△s`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: align([
        m(`AF = AG + GF = FE + GF = GE`, `given`),
        t(`In $\\triangle ABF$ and $\\triangle GCE$,`),
        m(`\\angle AFB = \\angle GEC = 90^\\circ`, `given`),
        m(`AB = GC`, `given`),
        m(`AF = GE`, `proved`),
        m(`\\therefore\\; ${uu(`\\triangle ABF \\cong \\triangle GCE`)}`, `RHS`),
      ]),
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: align([
        t(`$\\because\\; \\triangle BDE$ is equilateral, $BD = DE = EB$ and`),
        m(`\\angle DBE = \\angle BDE = \\angle BED = 60^\\circ`, `prop. of equil. △`),
        m(`\\angle BDC = 180^\\circ - 60^\\circ = 120^\\circ = 180^\\circ - \\angle DBE = \\angle EBA`),
        t(`In $\\triangle BCD$ and $\\triangle EAB$,`),
        m(`\\angle CBD = \\angle AEB`, `given`),
        m(`BD = EB`, `proved`),
        m(`\\angle BDC = \\angle EBA = 120^\\circ`, `proved`),
        m(`\\therefore\\; ${uu(`\\triangle BCD \\cong \\triangle EAB`)}`, `ASA`),
      ]),
    }],
  },
];

/* ── Left-margin control buttons: UNDER [x, y, rows, scale] ── */
const UNDER = {
  q1: [24.0, 581.0, 5, 0.72],
  q2: [24.0, 97.0, 5, 0.72],
  q3: [24.0, 456.0, 4, 0.72],
  q4: [284.0, 456.0, 4, 0.68],
  q5: [24.0, 636.0, 4, 0.72],
  q6: [284.0, 636.0, 4, 0.68],
  q7: [24.0, 97.0, 4, 0.72],
  q8: [284.0, 97.0, 4, 0.68],
  q9: [24.0, 347.0, 4, 0.72],
  q10: [24.0, 97.0, 4, 0.72],
  q11: [24.0, 348.0, 4, 0.72],
  q12: [24.0, 583.0, 4, 0.72],
  q13: [24.0, 275.0, 5, 0.72],
  q14: [24.0, 400.0, 4, 0.72],
  q15: [24.0, 527.0, 6, 0.70],
  q16: [24.0, 671.0, 4, 0.72],
  q17: [24.0, 113.0, 4, 0.72],
  q18: [24.0, 275.0, 4, 0.72],
  q19: [24.0, 455.0, 4, 0.72],
  q20: [24.0, 653.0, 4, 0.72],
  q21: [24.0, 95.0, 6, 0.72],
  q22: [24.0, 347.0, 4, 0.72],
  q23: [24.0, 527.0, 6, 0.72],
  q24: [24.0, 95.0, 4, 0.72],
  q25: [24.0, 329.0, 6, 0.72],
  q26: [24.0, 509.0, 4, 0.72],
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
