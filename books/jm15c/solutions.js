/**
 * Worked solutions for S2 JM15 (C) Proofs Related to Congruent 2D-Figures.
 * All 22 printed questions verified against QUE + ANS PDFs.
 * Source ANS fix: Q21 said "none of the adjacent sides to EF" -> fixed to FG (the 10 cm side).
 * Printed diamonds (8): q1, q3, q5, q6, q11, q15, q17, q21.
 * Manim guides (4): q5, q6, q17, q21.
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
        t(`In $\\triangle ABE$ and $\\triangle CDE$,`),
        m(`\\angle BAE = \\angle DCE`, `given`),
        m(`AE = CE`, `given`),
        m(`\\angle AEB = \\angle CED`, `vert. opp. ∠s`),
        m(`\\therefore\\; ${uu(`\\triangle ABE \\cong \\triangle CDE`)}`, `ASA`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle FBD$,`),
        m(`\\angle ABC = \\angle FBD = 90^\\circ`, `vert. opp. ∠s`),
        m(`AC = FD`, `given`),
        m(`AB = FB`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle FBD`)}`, `RHS`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABE$ and $\\triangle ACE$,`),
        m(`\\angle BAE = \\angle CAE`, `given`),
        m(`AE = AE`, `common side`),
        m(`\\angle AEB = 180^\\circ - \\angle BEF = 180^\\circ - \\angle CEF = \\angle AEC`, `adj. ∠s on st. line`),
        m(`\\therefore\\; ${uu(`\\triangle ABE \\cong \\triangle ACE`)}`, `ASA`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        m(`\\angle ECD = 180^\\circ - 70^\\circ - 40^\\circ = 70^\\circ = \\angle ACB`, `adj. ∠s on st. line`),
        m(`AC = EC = 5\\text{ cm},\\quad \\angle ABC = \\angle EDC = 80^\\circ`, `given`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle EDC`)}`, `AAS`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** In $\\triangle ABE$ and $\\triangle ADE$,`),
        m(`\\angle ADE = \\angle DEC + \\angle DCE = 60^\\circ + 30^\\circ = 90^\\circ`, `ext. ∠ of △`),
        m(`\\angle ABE = \\angle ADE = 90^\\circ,\\quad AE = AE,\\quad AB = AD`),
        m(`\\therefore\\; ${uu(`\\triangle ABE \\cong \\triangle ADE`)}`, `RHS`),
        t(`**(b)** $\\angle BAE = \\angle DAE$ (corr. $\\angle$s, $\\cong\\triangle$s). In $\\triangle ABC$:`),
        m(`2\\angle DAE + 90^\\circ + 30^\\circ = 180^\\circ \\implies \\angle DAE = 30^\\circ = \\angle ACE`),
        t(`$\\therefore\\; ${uu(`\\text{Yes, } AE = CE`)} $ (sides opp. equal $\\angle$s).`),
      ]),
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle DCB$,`),
        m(`\\angle ABC = \\angle DCB = 90^\\circ`, `alt. ∠s, AB // CD`),
        m(`AC = DB`, `given`),
        m(`BC = CB`, `common side`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle DCB`)}`, `RHS`),
      ],
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; BD = BC + CD = DE + CD = CE`, `given`),
        t(`**(b)** In $\\triangle BAD$ and $\\triangle EFC$,`),
        m(`\\angle ADB = \\angle FCE`, `alt. ∠s, DA // FC`),
        m(`DA = CF`, `given`),
        m(`BD = CE`, `proved in (a)`),
        m(`\\therefore\\; ${uu(`\\triangle BAD \\cong \\triangle EFC`)}`, `SAS`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        t(`In $\\triangle ABC$ and $\\triangle AED$,`),
        m(`BC = ED`, `given`),
        m(`\\angle ACB = 180^\\circ - \\angle ACD = 180^\\circ - \\angle ADC = \\angle ADE`, `adj. ∠s on st. line`),
        m(`AC = AD`, `sides opp. equal ∠s`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle AED`)}`, `SAS`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`\\triangle FAB \\cong \\triangle FED \\implies \\angle CAD = \\angle CEB`, `corr. ∠s, ≅ △s`),
        m(`\\angle ACD = \\angle ECB,\\quad AD = EB`, `common angle; given`),
        m(`\\therefore\\; ${uu(`\\triangle ACD \\cong \\triangle ECB`)}`, `AAS`),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`\\textbf{(a)}\\; \\angle BPC = 180^\\circ - \\angle APB = 180^\\circ - \\angle APD = \\angle DPC`, `adj. ∠s on st. line`),
        t(`**(b)** In $\\triangle BCP$ and $\\triangle DCP$,`),
        m(`BP = DP`, `given`),
        m(`\\angle BPC = \\angle DPC`, `proved in (a)`),
        m(`PC = PC`, `common side`),
        m(`\\therefore\\; ${uu(`\\triangle BCP \\cong \\triangle DCP`)}`, `SAS`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; \\triangle PQN \\cong \\triangle PRN \\implies \\angle PQN = \\angle PRN,\\; \\angle NPR = \\angle NPQ = 30^\\circ`),
        m(`\\angle QPR = 30^\\circ + 30^\\circ = 60^\\circ`),
        t(`In $\\triangle PQN$, $\\angle PNR = \\angle NPQ + \\angle PQN$`, `ext. ∠ of △`),
        m(`90^\\circ = 30^\\circ + \\angle PQN \\implies \\angle PQN = \\angle PRN = 60^\\circ`),
        t(`$\\therefore\\; ${uu(`\\text{Yes, } \\triangle PQR \\text{ is an equilateral triangle.}`)}$`),
      ]),
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: align([
        t(`In $\\triangle ABC$, $40^\\circ + 60^\\circ + \\angle ACB = 180^\\circ \\implies \\angle ACB = 80^\\circ$`, `∠ sum of △`),
        t(`In $\\triangle ABC$ and $\\triangle DEF$,`),
        m(`\\angle ACB = \\angle DFE = 80^\\circ,\\; BC = EF = 5\\text{ cm},\\; \\angle ABC = \\angle DEF = 40^\\circ`),
        m(`\\therefore\\; \\triangle ABC \\cong \\triangle DEF`, `ASA`),
        m(`\\therefore\\; ${uu(`AB = DE`)}`, `corr. sides, ≅△s`),
      ]),
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        pin(166, 294, 198, 316, `$\\text{No}$`),
        pin(406, 296, 438, 318, `$\\text{Yes}$`),
        pin(168, 401, 200, 423, `$\\text{Yes}$`),
        pin(412, 403, 444, 425, `$\\text{Yes}$`),
        pin(166, 511, 198, 533, `$\\text{No}$`),
        pin(404, 511, 436, 533, `$\\text{Yes}$`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        t(`$\\angle ABC = 70^\\circ$ equals no angle of $EFGH$ ($120^\\circ, 60^\\circ$).`),
        t(`$\\therefore\\; ${uu(`\\text{Impossible to be congruent.}`)}$`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: align([
        t(`In $PQRS$, $PQ + 13 + 5 + 7 = 36 \\implies PQ = 11$.`),
        t(`The side lengths of $PQRS$ are $5, 7, 11, 13$.`),
        t(`$\\because\\; WX = 12$ does not equal any side of $PQRS$.`),
        t(`$\\therefore\\; ${uu(`\\text{Impossible for } PQRS \\text{ and } WXYZ \\text{ to be congruent.}`)}$`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Let $\\angle PSQ = x$. In $\\triangle PQS$, $\\angle SPQ = 90^\\circ - x$`, `∠ sum of △`),
        m(`\\angle TPR + \\angle SPQ = 90^\\circ \\implies \\angle TPR = x = \\angle PSQ`),
        t(`**(b)** In $\\triangle PQS$ and $\\triangle TRP$,`),
        m(`\\angle PQS = \\angle TRP = 90^\\circ,\\; \\angle PSQ = \\angle TPR,\\; PS = TP`),
        m(`\\therefore\\; \\triangle PQS \\cong \\triangle TRP`, `AAS`),
        m(`\\therefore\\; SQ = PR,\\; PQ = TR`, `corr. sides, ≅△s`),
        m(`\\therefore\\; SQ = QR + PQ = ${uu(`QR + TR`)}`),
      ]),
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** In $\\triangle ABC$ and $\\triangle ADC$,`),
        m(`\\angle BAC = \\angle DAC,\\; AC = AC,\\; \\angle BCA = \\angle DCA`, `given; common side`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle ADC`)}`, `ASA`),
        t(`**(b)** From (a), $AB = AD$ and $\\angle BAK = \\angle DAK$.`),
        t(`In $\\triangle ABK$ and $\\triangle ADK$: $AB = AD$, $\\angle BAK = \\angle DAK$, $AK = AK$.`),
        m(`\\therefore\\; \\triangle ABK \\cong \\triangle ADK`, `SAS`),
        m(`\\therefore\\; \\angle AKB = \\angle AKD \\implies 2\\angle AKB = 180^\\circ \\implies \\angle AKB = 90^\\circ`),
        m(`\\therefore\\; ${uu(`AC \\perp BD`)}`),
      ]),
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** In $\\triangle AND$ and $\\triangle CND$,`),
        m(`\\angle DAN = \\angle DCN = 90^\\circ,\\quad AD = CD,\\quad ND = ND`, `given; common side`),
        m(`\\therefore\\; \\triangle AND \\cong \\triangle CND`, `RHS`),
        m(`\\therefore\\; ${uu(`\\angle AND = \\angle CND`)}`, `corr. ∠s, ≅△s`),
        t(`**(b)** By ext. $\\angle$ of $\\triangle$:`),
        m(`\\angle BAN = \\angle AND - \\angle ABN`),
        m(`\\angle BCN = \\angle CND - \\angle CBN`),
        t(`Since $\\angle AND = \\angle CND$ and $\\angle ABN = \\angle CBN$, ${uu(`\\angle BAN = \\angle BCN`)}.`),
      ],
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Since $BG = EG$, $\\angle EBG = \\angle BEG = 70^\\circ$`, `base ∠s, isos. △`),
        m(`\\angle EGB = 180^\\circ - 70^\\circ - 70^\\circ = 40^\\circ`, `∠ sum of △`),
        m(`x = \\angle EGB + 60^\\circ = 40^\\circ + 60^\\circ = ${uu(`100^\\circ`)}`, `ext. ∠ of △`),
        t(`**(b)** In square $ABCD$: $AB = CB$ and $\\angle DAB = \\angle ABC = \\angle BCD = 90^\\circ$.`),
        m(`\\angle HBC = 100^\\circ - 90^\\circ = 10^\\circ`, `ext. ∠ of △ HBC`),
        m(`\\angle ABE = 90^\\circ - 70^\\circ - 10^\\circ = 10^\\circ = \\angle HBC`),
        m(`\\therefore\\; \\triangle EAB \\cong \\triangle HCB \\implies ${uu(`EA = HC`)}`, `ASA; corr. sides, ≅ △s`),
      ]),
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: align([
        t(`In $\\triangle ABC$ ($BA = BC$): $\\angle BAC = \\angle BCA = \\tfrac{180^\\circ - 116^\\circ}{2} = 32^\\circ$.`),
        t(`In $\\triangle CDA$: $\\angle ACD = 180^\\circ - 70^\\circ - 70^\\circ = 40^\\circ$.`),
        t(`Angles of $ABCD$: $\\angle A = 102^\\circ,\\; \\angle B = 116^\\circ,\\; \\angle C = 72^\\circ,\\; \\angle D = 70^\\circ$.`),
        t(`$\\because\\; \\angle FGH = 74^\\circ$ equals no angle of $ABCD$.`),
        t(`$\\therefore\\; ${uu(`\\text{Impossible for } ABCD \\text{ and } EFGH \\text{ to be congruent.}`)}$`),
      ]),
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        t(`$AB$ and $FG$ are the **only** sides measuring $10\\text{ cm}$ in $ABCD$ and $EFGH$, respectively.`),
        t(`In $ABCD$, one side adjacent to $AB$ is $9\\text{ cm}$ (the other is $14\\text{ cm}$).`),
        t(`In $EFGH$, the sides adjacent to $FG$ are $14\\text{ cm}$ and $11\\text{ cm}$ — **none** measures $9\\text{ cm}$.`),
        t(`$\\therefore\\; ${uu(`\\text{Impossible for } ABCD \\text{ and } EFGH \\text{ to be congruent.}`)}$`),
      ],
    }],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        t(`**I:** In $\\triangle ABF$ and $\\triangle EFB$: $AB = EF$, $\\angle ABF = \\angle EFB$ (alt. $\\angle$s, $AC // FD$), $BF = FB$.`),
        m(`\\therefore\\; \\triangle ABF \\cong \\triangle EFB`, `SAS`),
        t(`**II & III:** We only know $ACDF$ is a parallelogram; they need $\\angle A = 90^\\circ$ to hold.`),
        t(`$\\therefore\\; ${uu(`\\text{Only I must be true.}`)}$`),
      ],
    }],
  },
];

/* ── Left-margin control buttons: UNDER [x, y, rows, scale] ── */
const UNDER = {
  q1: [24.0, 527.0, 5, 0.72],
  q2: [24.0, 672.0, 4, 0.72],
  q3: [24.0, 95.0, 5, 0.72],
  q4: [24.0, 293.0, 4, 0.72],
  q5: [24.0, 473.0, 6, 0.72],
  q6: [24.0, 103.0, 6, 0.70],
  q7: [24.0, 240.0, 4, 0.72],
  q8: [24.0, 456.0, 4, 0.72],
  q9: [24.0, 653.0, 4, 0.72],
  q10: [24.0, 95.0, 4, 0.72],
  q11: [24.0, 366.0, 5, 0.72],
  q12: [24.0, 600.0, 4, 0.72],
  q13: [24.0, 222.0, 4, 0.72],
  q14: [24.0, 564.0, 4, 0.70],
  q15: [24.0, 672.0, 5, 0.70],
  q16: [24.0, 115.0, 4, 0.72],
  q17: [24.0, 437.0, 6, 0.72],
  q18: [24.0, 95.0, 4, 0.72],
  q19: [24.0, 438.0, 4, 0.72],
  q20: [24.0, 96.0, 4, 0.72],
  q21: [24.0, 348.0, 6, 0.72],
  q22: [24.0, 564.0, 4, 0.72],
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
