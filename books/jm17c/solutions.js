/**
 * Worked solutions for S2 JM17 (C) Similar Polygons & Proofs.
 * 24 questions (q1–q24).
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
          t(`In $\\triangle ABC$ and $\\triangle EDC$,`),
          m(`\\angle ABC = \\angle EDC`, `given`),
          m(`\\angle ACB = \\angle ECD`, `vert. opp. $\\angle$s`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\angle BAC = \\angle DEC`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EDC`, `AAA`),
        ],
      },
    ],
  },
  {
    id: "q2",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABD$ and $\\triangle ECD$,`),
          m(`\\angle ABD = \\angle ECD`, `corr. $\\angle$s, $BA // CE$`),
          m(`\\angle ADB = \\angle EDC`, `common $\\angle$`),
          m(`\\angle BAD = \\angle CED`, `corr. $\\angle$s, $BA // CE$`),
          m(`\\therefore\\; \\triangle ABD \\sim \\triangle ECD`, `AAA`),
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
        steps: [
          t(`In $\\triangle ABE$ and $\\triangle DBC$,`),
          m(`90^\\circ + \\angle DBC = 180^\\circ`, `adj. $\\angle$s on st. line`),
          m(`\\therefore\\; \\angle DBC = 90^\\circ = \\angle ABE`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\angle BAE = \\angle BDC`, `given`),
          m(`\\angle AEB = \\angle DCB`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABE \\sim \\triangle DBC`, `AAA`),
        ],
      },
    ],
  },
  {
    id: "q4",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle ADE$,`),
          m(`\\dfrac{AB}{AD} = \\dfrac{2\\text{ cm}}{4\\text{ cm}} = \\dfrac{1}{2},\\quad \\dfrac{AC}{AE} = \\dfrac{2.5\\text{ cm}}{5\\text{ cm}} = \\dfrac{1}{2}`),
          m(`\\therefore\\; \\dfrac{AB}{AD} = \\dfrac{AC}{AE}`),
          m(`\\angle BAC = \\angle DAE`, `vert. opp. $\\angle$s`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle ADE`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q5",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ADB$ and $\\triangle DBC$,`),
          m(`\\dfrac{AD}{DB} = \\dfrac{10\\text{ cm}}{8\\text{ cm}} = \\dfrac{5}{4},\\quad \\dfrac{BD}{CB} = \\dfrac{8\\text{ cm}}{6.4\\text{ cm}} = \\dfrac{5}{4}`),
          m(`\\therefore\\; \\dfrac{AD}{DB} = \\dfrac{BD}{CB}`),
          m(`\\angle ADB = \\angle DBC`, `alt. $\\angle$s, $AD // BC$`),
          m(`\\therefore\\; \\triangle ADB \\sim \\triangle DBC`, `ratio of 2 sides, inc. $\\angle$`),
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
          t(`In $\\triangle PST$ and $\\triangle PRQ$,`),
          m(`\\tfrac{PS}{PR} = \\tfrac{9}{18} = \\tfrac{1}{2},\\; \\tfrac{PT}{PQ} = \\tfrac{6}{12} = \\tfrac{1}{2}`),
          m(`\\therefore\\; \\tfrac{PS}{PR} = \\tfrac{PT}{PQ},\\; \\angle SPT = \\angle RPQ`, `common $\\angle$`),
          m(`\\therefore\\; \\triangle PST \\sim \\triangle PRQ`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle PST \\sim \\triangle PRQ`),
          m(`\\therefore\\; \\angle PST = \\angle PRQ`, `corr. $\\angle$s, $\\sim\\triangle$s`),
        ],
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
          h("(a)"),
          t(`In $\\triangle QRS$ and $\\triangle PSQ$,`),
          m(`\\tfrac{QR}{PS} = \\tfrac{18}{14.4} = \\tfrac{5}{4},\\; \\tfrac{QS}{PQ} = \\tfrac{12}{9.6} = \\tfrac{5}{4}`),
          m(`\\tfrac{RS}{SQ} = \\tfrac{15}{12} = \\tfrac{5}{4} \\implies \\tfrac{QR}{PS} = \\tfrac{QS}{PQ} = \\tfrac{RS}{SQ}`),
          m(`\\therefore\\; \\triangle QRS \\sim \\triangle PSQ`, `3 sides prop.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle QRS \\sim \\triangle PSQ`),
          m(`\\therefore\\; \\angle QSR = \\angle PQS`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\therefore\\; QP // RS`, `alt. $\\angle$s equal`),
        ],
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
          h("(a)"),
          t(`In $\\triangle PQR$ and $\\triangle NPR$,`),
          m(`\\angle RPN = \\angle RQP`, `given`),
          m(`\\angle PRN = \\angle QRP`, `common $\\angle$`),
          m(`\\angle PNR = 180^\\circ - \\angle RPN - \\angle PRN = \\angle QPR`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle PQR \\sim \\triangle NPR`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle PQR \\sim \\triangle NPR`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{PR}{NR} = \\dfrac{QR}{PR}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\therefore\\; PR^2 = QR \\times NR`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q9",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle CDE$,`),
          m(`\\angle ABC = \\angle CDE = 90^\\circ`, `given`),
          m(`90^\\circ + \\angle BAC = 90^\\circ + \\angle DCE`, `ext. $\\angle$ of $\\triangle$`),
          m(`\\therefore\\; \\angle BAC = \\angle DCE,\\; \\angle ACB = \\angle CED`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle CDE`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\dfrac{DE}{BC} = \\dfrac{CD}{AB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{DE}{14.5 - 2.5} = \\dfrac{2.5}{5}`),
          m(`DE = ${uu(`6\\text{ cm}`)}`),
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
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle EDC$,`),
          m(`\\angle BAC = \\angle DEC`, `alt. $\\angle$s, $AB // DE$`),
          m(`\\angle CBA = \\angle CDE`, `alt. $\\angle$s, $AB // DE$`),
          m(`\\angle ACB = \\angle ECD`, `vert. opp. $\\angle$s`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EDC`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle EDC`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{DE}{BA} = \\dfrac{CE}{CA}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{DE}{12\\text{ cm}} = \\dfrac{6\\text{ cm}}{8\\text{ cm}}`),
          m(`DE = ${uu(`9\\text{ cm}`)}`),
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
          pin(432, 244, 578, 272, `$\\text{Plane figures }\\mathbf{B}\\text{ and }\\mathbf{D}\\text{ are similar.}$`, { left: true }),
          pin(432, 354, 578, 382, `$\\text{Plane figures }\\mathbf{C}\\text{ and }\\mathbf{D}\\text{ are similar.}$`, { left: true }),
        ],
      },
    ],
  },
  {
    id: "q12",
    boxes: [
      {
        bare: true,
        steps: [
          t(`$\\because$ None of the angles in $ABCD$ is $115^\\circ$, i.e. none of the angles in $ABCD$ corresponds to $\\angle R$.`),
          t(`$\\therefore\\; ABCD$ and $PQRS$ are **not similar**.`),
        ],
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q13",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In quadrilateral $ABCD$,`),
          m(`\\angle C + \\angle A + \\angle B + \\angle D = (4 - 2) \\times 180^\\circ`, `$\\angle$ sum of polygon`),
          m(`\\angle C + 120^\\circ + 100^\\circ + 70^\\circ = 360^\\circ \\implies \\angle C = 70^\\circ`),
          t(`$\\because$ None of the angles in $ABCD$ is $60^\\circ$, i.e. none corresponds to $\\angle W$.`),
          t(`$\\therefore\\; ABCD$ and $YXWZ$ are **not similar**.`),
        ],
      },
    ],
  },
  {
    id: "q14",
    boxes: [
      {
        bare: true,
        steps: [
          t(`$\\because\\; \\angle P = \\angle W$, but their opposite angles $\\angle R$ and $\\angle Y$ are not equal.`),
          t(`$\\therefore\\; PQRS$ and $WXYZ$ are **not similar**.`),
        ],
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q15",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; \\angle PSR = \\angle WSY = 90^\\circ,\\; \\angle SPQ = \\angle SWX = 90^\\circ`),
          m(`\\angle PQR = \\angle WXY \\text{ and } \\angle QRS = \\angle XYS`),
          t(`$\\therefore\\; P, Q, R, S$ correspond to $W, X, Y, S$ respectively.`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{WS}{PS} = \\dfrac{5\\text{ cm}}{(3 + 5)\\text{ cm}} = \\dfrac{5}{8},\\quad \\dfrac{YS}{RS} = \\dfrac{9\\text{ cm}}{(9 + 4)\\text{ cm}} = \\dfrac{9}{13}`),
          m(`\\therefore\\; \\dfrac{WS}{PS} \\neq \\dfrac{YS}{RS}`),
          t(`$\\therefore\\; PQRS$ and $WXYS$ are **not similar**.`),
        ],
      },
    ],
  },
  {
    id: "q16",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\because\\; PQTU \\sim QRST`),
          m(`\\therefore\\; \\dfrac{QR}{PQ} = \\dfrac{RS}{QT} \\implies \\dfrac{QR}{3\\text{ cm}} = \\dfrac{14\\text{ cm}}{6\\text{ cm}} \\implies QR = ${uu(`7\\text{ cm}`)}`),
          m(`\\dfrac{PU}{QT} = \\dfrac{QT}{RS} \\implies \\dfrac{PU}{6\\text{ cm}} = \\dfrac{6\\text{ cm}}{14\\text{ cm}} \\implies PU = ${uu(`\\dfrac{18}{7}\\text{ cm}`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; PQTU \\sim QRST`),
          m(`\\therefore\\; \\angle PQT = \\angle QRS`),
          m(`\\therefore\\; QT // RS`, `corr. $\\angle$s equal`),
          t(`**Yes, $QT // RS$.**`),
        ],
      },
    ],
  },

  /* ── PAGE 9 ── */
  {
    id: "q17",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`\\because\\; ABCD \\sim PBQR`),
          m(`\\therefore\\; \\dfrac{BQ}{BC} = \\dfrac{PR}{AD}`),
          m(`\\dfrac{12\\text{ cm}}{BC} = \\dfrac{16\\text{ cm}}{28\\text{ cm}} \\implies BC = 21\\text{ cm}`),
          m(`QC = (21 - 12)\\text{ cm} = ${uu(`9\\text{ cm}`)}`),
        ]),
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; ABCD \\sim PBQR`),
          m(`\\therefore\\; \\angle BQR = \\angle BCD`),
          m(`\\therefore\\; RQ // DC`, `corr. $\\angle$s equal`),
        ],
      },
    ],
  },
  {
    id: "q18",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\angle BAD = \\angle FED = 120^\\circ,\\; \\angle ABC = \\angle EFG = 60^\\circ`),
          m(`\\angle BCD = \\angle FGD = 120^\\circ,\\; \\angle ADC = \\angle EDG = 60^\\circ`),
          t(`Comparing longer/shorter sides: $A, B, C, D$ correspond to $E, F, G, D$ respectively.`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{ED}{AD} = \\dfrac{4\\text{ cm}}{(4 + 2)\\text{ cm}} = \\dfrac{2}{3},\\quad \\dfrac{GD}{CD} = \\dfrac{7\\text{ cm}}{(7 + 3)\\text{ cm}} = \\dfrac{7}{10}`),
          m(`\\therefore\\; \\dfrac{ED}{AD} \\neq \\dfrac{GD}{CD}`),
          t(`$\\therefore\\; ABCD$ and $EFGD$ are **not similar**.`),
        ],
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q19",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle AFB$ and $\\triangle CFD$,`),
          m(`\\tfrac{AF}{CF} = \\tfrac{24}{8} = 3 = \\tfrac{30}{10} = \\tfrac{BF}{DF}`),
          m(`\\angle AFB = \\angle CFD`, `common $\\angle$`),
          m(`\\therefore\\; \\triangle AFB \\sim \\triangle CFD`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\angle BAF = \\angle DCF`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\therefore\\; AB // CD`, `corr. $\\angle$s equal`),
          m(`\\therefore\\; \\angle ABC = \\angle BCD`, `alt. $\\angle$s, $AB // CD$`),
        ],
      },
    ],
  },
  {
    id: "q20",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\angle GHC + 70^\\circ = 180^\\circ`, `int. $\\angle$s, $HG // CD$`),
          m(`\\angle GHC = 110^\\circ`),
          m(`\\because\\; ABCDE \\sim DFGHC`),
          m(`\\therefore\\; \\angle CDE = \\angle GHC = ${uu(`110^\\circ`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\angle DCH + \\angle CDE = 70^\\circ + 110^\\circ = 180^\\circ \\implies CH // DE`, `int. $\\angle$s supp.`),
          m(`\\angle AED = \\angle DCH = 70^\\circ,\\; \\angle BAE = \\angle FDC = 110^\\circ`),
          m(`\\angle BAE + \\angle AED = 180^\\circ \\implies BA // DE`, `int. $\\angle$s supp.`),
          t(`$\\therefore$ **Yes, $BA // CH // DE$.**`),
        ],
      },
    ],
  },

  /* ── PAGE 11 ── */
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle CDE$,`),
          m(`\\dfrac{AB}{CD} = \\dfrac{11.2}{8} = \\dfrac{7}{5},\\quad \\dfrac{BC}{DE} = \\dfrac{7}{5} \\implies \\dfrac{AB}{CD} = \\dfrac{BC}{DE}`),
          m(`\\angle ABC + \\angle CDE = 180^\\circ`, `int. $\\angle$s, $BA // DE$`),
          m(`90^\\circ + \\angle CDE = 180^\\circ \\implies \\angle CDE = 90^\\circ = \\angle ABC`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle CDE`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle CDE`, `proved in (a)`),
          m(`\\therefore\\; \\angle BAC = \\angle DCE`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          t(`In $\\triangle ABC$,`),
          m(`\\angle BAC + \\angle ABC = \\angle ACD`, `ext. $\\angle$ of $\\triangle$`),
          m(`\\angle BAC + 90^\\circ = \\angle ACE + \\angle DCE \\implies \\angle ACE = 90^\\circ`),
          t(`$\\therefore$ **Yes, $AC \\perp CE$.**`),
        ],
      },
    ],
  },
  {
    id: "q22",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle EBA$,`),
          m(`\\dfrac{AB}{EB} = \\dfrac{2\\text{ cm}}{(1 + 1 + 2)\\text{ cm}} = \\dfrac{1}{2},\\quad \\dfrac{BC}{BA} = \\dfrac{1\\text{ cm}}{2\\text{ cm}} = \\dfrac{1}{2}`),
          m(`\\therefore\\; \\dfrac{AB}{EB} = \\dfrac{BC}{BA}`),
          m(`\\angle ABC = \\angle EBA`, `common $\\angle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EBA`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; BA = BD = (1 + 1)\\text{ cm} = 2\\text{ cm}`),
          m(`\\therefore\\; \\angle BDA = \\angle BAD`, `base $\\angle$s, isos. $\\triangle$`),
          m(`\\because\\; \\triangle EBA \\sim \\triangle ABC \\implies \\angle BEA = \\angle BAC`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          t(`In $\\triangle ADE$, $\\angle BDA = \\angle DAE + \\angle DEA$ ($\\text{ext. }\\angle\\text{ of }\\triangle$)`),
          m(`\\angle CAD + \\angle BAC = \\angle DAE + \\angle BAC \\implies \\angle CAD = \\angle DAE`),
          t(`$\\therefore\\; AD$ bisects $\\angle CAE$.`),
        ],
      },
    ],
  },

  /* ── PAGE 12 ── */
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let $AB = 4k$ ($k > 0$), so $BD = 6k$, $BE = 8k$, $CE = 5k$ and $BC = 3k$.`),
          m(`\\tfrac{AC}{ED} = \\tfrac{1}{2},\\quad \\tfrac{AB}{EB} = \\tfrac{4k}{8k} = \\tfrac{1}{2},\\quad \\tfrac{BC}{BD} = \\tfrac{3k}{6k} = \\tfrac{1}{2}`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EBD`, `3 sides prop.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle EBD`, `proved in (a)`),
          m(`\\therefore\\; \\angle ABC = \\angle EBD`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\angle ABC + \\angle EBD = 180^\\circ`, `adj. $\\angle$s on st. line`),
          m(`2\\angle ABC = 180^\\circ \\implies \\angle ABC = 90^\\circ`),
          t(`$\\therefore$ **Yes, $BE \\perp AD$.**`),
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
          t(`In $\\triangle PSN$ and $\\triangle QRN$,`),
          m(`\\angle PSN = \\angle QRN`, `given`),
          m(`\\angle PNS = \\angle QNR`, `vert. opp. $\\angle$s`),
          m(`\\angle SPN = 180^\\circ - \\angle PSN - \\angle PNS = \\angle RQN`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle PSN \\sim \\triangle QRN`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\therefore\\; \\dfrac{PN}{QN} = \\dfrac{SN}{RN} \\implies \\dfrac{PN}{SN} = \\dfrac{QN}{RN}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\angle PNQ = \\angle SNR`, `vert. opp. $\\angle$s`),
          m(`\\therefore\\; \\triangle PNQ \\sim \\triangle SNR`, `ratio of 2 sides, inc. $\\angle$`),
          m(`\\therefore\\; \\dfrac{PQ}{SR} = \\dfrac{NQ}{NR}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\text{i.e. } PQ \\times NR = NQ \\times SR`),
        ],
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [38.3, 456.1, 4, 0.72],
  q2: [38.3, 564.2, 4, 0.72],
  q3: [38.3, 690.2, 4, 0.72],
  q4: [38.3, 98.8, 4, 0.72],
  q5: [38.3, 260.2, 6, 0.72],
  q6: [38.3, 422.2, 4, 0.72],
  q7: [38.3, 620.8, 4, 0.72],
  q8: [44.2, 96.2, 6, 0.72],
  q9: [44.2, 350.6, 4, 0.72],
  q10: [44.2, 585.1, 4, 0.72],
  q11: [44.2, 204.0, 4, 0.72],
  q12: [44.2, 448.1, 4, 0.72],
  q13: [44.2, 561.7, 4, 0.72],
  q14: [44.2, 708.2, 4, 0.72],
  q15: [44.2, 98.8, 4, 0.72],
  q16: [44.2, 314.8, 4, 0.72],
  q17: [44.2, 582.0, 6, 0.72],
  q18: [44.2, 114.2, 6, 0.72],
  q19: [44.2, 366.3, 4, 0.72],
  q20: [44.2, 566.6, 4, 0.72],
  q21: [44.2, 96.4, 6, 0.72],
  q22: [44.2, 365.9, 4, 0.72],
  q23: [44.2, 96.4, 4, 0.72],
  q24: [44.2, 440.3, 4, 0.72],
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
