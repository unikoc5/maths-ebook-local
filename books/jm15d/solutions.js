/**
 * Worked solutions for S2 JM15 (D) Extra Exercises (Congruence).
 * All 9 printed questions verified against QUE + ANS PDFs.
 * Source ANS fix: Q8 was completely blank in the ANS PDF -> complete Pythagoras proof authored
 *   with vertex-order note (△AHD ≅ △CFB, printed question swaps B and C).
 * Flagship labs (3): q4, q8, q9 (both interactive tools & Manim guides).
 */

import { m, t, align, note } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** In $\\triangle ABC$ and $\\triangle ADC$: $AB = AD$, $CB = CD$, $AC = AC$.`),
        m(`\\therefore\\; \\triangle ABC \\cong \\triangle ADC \\implies ${uu(`\\angle BCA = \\angle DCA`)}`, `SSS; corr. ∠s, ≅ △s`),
        t(`**(b)** In $\\triangle BCE$ and $\\triangle DCE$: $CB = CD$, $\\angle BCE = \\angle DCE$, $CE = CE$.`),
        m(`\\therefore\\; \\triangle BCE \\cong \\triangle DCE \\implies ${uu(`BE = DE`)}`, `SAS; corr. sides, ≅ △s`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\because\\; ABFGH \\cong EFBCD \\implies \\angle AHG = \\angle EDC = 140^\\circ`, `corr. ∠s, ≅ figures`),
        t(`Construct $GJ$ with $J$ on $AB$ such that $HA // GJ // FB$.`),
        m(`\\angle AHG + \\angle JGH = 180^\\circ \\implies \\angle JGH = 40^\\circ`, `int. ∠s, HA // GJ`),
        m(`\\angle JGF = 140^\\circ - 40^\\circ = 100^\\circ`),
        m(`\\angle JGF + \\angle BFG = 180^\\circ \\implies \\angle BFG = ${uu(`80^\\circ`)}`, `int. ∠s,  GJ // FB`),
      ]),
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** In $\\triangle BCE$ and $\\triangle DCE$: $BC = DC$, $\\angle BCE = \\angle DCE = 90^\\circ$, $CE = CE$.`),
        m(`\\therefore\\; \\triangle BCE \\cong \\triangle DCE`, `SAS`),
        m(`\\therefore\\; BE = DE \\quad\\text{and}\\quad \\angle BEC = \\angle DEC`, `corr. sides & ∠s, ≅ △s`),
        m(`\\angle AEB = 180^\\circ - \\angle BEC = 180^\\circ - \\angle DEC = \\angle AED`, `adj. ∠s on st. line`),
        t(`In $\\triangle ABE$ and $\\triangle ADE$: $BE = DE$, $\\angle AEB = \\angle AED$, $AE = AE$.`),
        m(`\\therefore\\; ${uu(`\\triangle ABE \\cong \\triangle ADE`)}`, `SAS`),
        t(`**(b)** From (a), $AB = AD$ and $\\angle ABG = \\angle ADF$ (corr. sides & $\\angle$s, $\\cong\\triangle$s).`),
        t(`In $\\triangle ABG$ and $\\triangle ADF$: $\\angle ABG = \\angle ADF$, $AB = AD$, $\\angle BAG = \\angle DAF$ (common angle).`),
        m(`\\therefore\\; ${uu(`\\triangle ABG \\cong \\triangle ADF`)}`, `ASA`),
      ]),
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** $\\triangle ACD$ and $\\triangle BCE$ are equilateral $\\implies AC = DC,\\; BC = EC$, $\\angle ACD = \\angle BCE = 60^\\circ$.`),
        m(`\\angle ACB = \\angle BCE - \\angle ACE = 60^\\circ - \\angle ACE`),
        m(`\\angle DCE = \\angle ACD - \\angle ACE = 60^\\circ - \\angle ACE`),
        m(`\\therefore\\; \\angle ACB = \\angle DCE`),
        t(`In $\\triangle ABC$ and $\\triangle DEC$: $AC = DC$, $\\angle ACB = \\angle DCE$, $BC = EC$.`),
        m(`\\therefore\\; ${uu(`\\triangle ABC \\cong \\triangle DEC`)}`, `SAS`),
        t(`**(b)** $\\angle BEC = \\angle CBE = 60^\\circ$ (prop. of equil. $\\triangle$).`),
        m(`198^\\circ + 60^\\circ + \\angle CED = 360^\\circ \\implies \\angle CED = 102^\\circ`, `∠s at a pt.`),
        m(`\\angle CBA = \\angle CED = 102^\\circ`, `corr. ∠s, ≅△s`),
        m(`\\angle ABE = \\angle CBA - \\angle CBE = 102^\\circ - 60^\\circ = ${uu(`42^\\circ`)}`),
      ]),
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** In right $\\triangle ABE$ and $\\triangle ACF$:`),
        m(`\\angle ABE = 90^\\circ - \\angle BAE = \\angle ACF \\implies \\angle ABD = \\angle GCA`),
        t(`In $\\triangle ABD$ and $\\triangle GCA$: $AB = GC$, $\\angle ABD = \\angle GCA$, $BD = CA$.`),
        m(`\\therefore\\; ${uu(`\\triangle ABD \\cong \\triangle GCA`)}`, `SAS`),
        t(`**(b)(i)** From (a), $AD = GA$ (corr. sides, $\\cong\\triangle$s). $\\therefore\\; ${uu(`\\triangle AGD \\text{ is isosceles.}`)}$`),
        t(`**(b)(ii)** Let $\\angle AGD = x$. Then $\\angle ADG = x$ (base $\\angle$s, isos. $\\triangle$) and $\\angle BAD = \\angle CGA = x$ (corr. $\\angle$s, $\\cong\\triangle$s).`),
        m(`\\text{In } \\triangle AFD,\\; 90^\\circ + x + x = 180^\\circ \\implies 2x = 90^\\circ \\implies \\angle AGD = ${uu(`45^\\circ`)}`),
      ]),
    }],
  },

  /* ── PAGE 5 ── */
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Equilateral $\\implies AB = AC$, $AD = AE$, $\\angle BAC = \\angle DAE = 60^\\circ$.`),
        m(`\\angle BAD = 60^\\circ - \\angle DAC = \\angle CAE`),
        t(`In $\\triangle ABD$ and $\\triangle ACE$: $AB = AC$, $\\angle BAD = \\angle CAE$, $AD = AE$.`),
        m(`\\therefore\\; ${uu(`\\triangle ABD \\cong \\triangle ACE`)}`, `SAS`),
        t(`**(b)** $\\angle ACE = \\angle ABD = 60^\\circ = \\angle ACB$ $\\implies ${uu(`AC \\text{ bisects } \\angle BCE.`)}$`),
        t(`**(c)** $\\angle ADB = \\angle AEC = 88^\\circ$ (corr. $\\angle$s, $\\cong\\triangle$s).`),
        m(`\\angle CAD + 60^\\circ = 88^\\circ \\implies \\angle CAD = ${uu(`28^\\circ`)}`, `ext. ∠ of △ ACD`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: align([
        t(`**(a)** Since $ABCD \\cong BAEF$: $AD = BF$, $AE = BC$, $\\angle DAB = \\angle FBA$, $\\angle ABC = \\angle BAE$.`),
        m(`\\angle DAE = 360^\\circ - \\angle DAB - \\angle BAE = 360^\\circ - \\angle FBA - \\angle ABC = \\angle FBC`),
        t(`In $\\triangle ADE$ and $\\triangle BFC$: $AD = BF$, $\\angle DAE = \\angle FBC$, $AE = BC$.`),
        m(`\\therefore\\; ${uu(`\\triangle ADE \\cong \\triangle BFC`)}`, `SAS`),
        t(`**(b)** From (a), $DE = FC$. Also $CD = EF$ (corr. sides, $ABCD \\cong BAEF$) and $CE = EC$.`),
        m(`\\therefore\\; \\triangle CDE \\cong \\triangle EFC`, `SSS`),
        m(`\\therefore\\; \\angle DCE = \\angle FEC \\implies CD // FE`, `alt. ∠s equal`),
        t(`$\\therefore\\; ${uu(`\\text{Yes, the claim is agreed.}`)}$`),
      ]),
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: align([
        note(`Vertex correspondence note: in the figure, A↔C, H↔F, D↔B, so the exact statement is △AHD ≅ △CFB (the printed question swaps B and C).`),
        t(`**(a)** In squares $ABCD$ and $EFGH$, $AD = CB$. Since $DHG$ and $BFE$ are straight lines,`),
        m(`\\angle AHD = 180^\\circ - \\angle EHG = 90^\\circ = 180^\\circ - \\angle EFG = \\angle CFB`, `adj. ∠s on st. line`),
        t(`Let $\\angle HAD = \\theta$. At $A$, $\\angle BAE = 90^\\circ - \\theta$; in right $\\triangle AEB$, $\\angle ABE = \\theta$.`),
        t(`Since $BFE$ is straight, $\\angle ABF = \\theta \\implies \\angle CBF = 90^\\circ - \\theta \\implies \\angle FCB = \\theta = \\angle HAD$.`),
        t(`In $\\triangle AHD$ and $\\triangle CFB$: $\\angle AHD = \\angle CFB = 90^\\circ$, $\\angle HAD = \\angle FCB$, $AD = CB$.`),
        m(`\\therefore\\; ${uu(`\\triangle AHD \\cong \\triangle CFB`)}`, `AAS`),
        t(`**(b)** Similarly, all four right triangles are congruent with legs $a, b$ and hypotenuse $c$.`),
        t(`Hence $AE = DH = b$, so the inner square has side $EH = |a - b|$.`),
        m(`\\text{Area}(ABCD) = 4\\left(\\tfrac{1}{2}ab\\right) + (a - b)^2 = 2ab + a^2 - 2ab + b^2`),
        m(`\\therefore\\; ${uu(`a^2 + b^2 = c^2`)}`),
      ]),
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\text{Interior angle of regular pentagon } ABCDE = 180^\\circ - \\tfrac{360^\\circ}{5} = 108^\\circ`),
        t(`In isosceles $\\triangle ABC$ and $\\triangle ABE$:`),
        m(`\\angle BAC = \\angle BCA = \\angle ABE = \\tfrac{180^\\circ - 108^\\circ}{2} = 36^\\circ`),
        t(`**I:** $\\angle CFB = 36^\\circ + 36^\\circ = 72^\\circ = 108^\\circ - 36^\\circ = \\angle CBF$ (ext. $\\angle$ of $\\triangle ABF$).`),
        m(`\\therefore\\; CF = CB = CD \\quad (\\text{sides opp. equal }\\angle\\text{s}) \\implies \\textbf{I is true.}`),
        t(`**II:** By symmetry, $EF = ED$. So $CF = CD = ED = EF$ and $DF = FD$ (common side).`),
        m(`\\therefore\\; \\triangle CDF \\cong \\triangle EFD \\;(\\text{SSS}) \\implies \\textbf{II is true.}`),
        t(`**III:** From II, $\\angle CFD = \\angle EFD$. On straight line $BFE$, $72^\\circ + 2\\angle CFD = 180^\\circ \\implies \\angle CFD = 54^\\circ$.`),
        m(`\\angle CFD + \\angle BCF = 54^\\circ + 36^\\circ = 90^\\circ \\implies \\textbf{III is true.}`),
        m(`\\therefore\\; ${uu(`\\text{Answer: D (I, II and III)}`)}`),
      ]),
    }],
  },
];

/* ── Left-margin control buttons: UNDER [x, y, rows, scale] ── */
const UNDER = {
  q1: [24.0, 224.0, 4, 0.72],
  q2: [24.0, 491.0, 4, 0.72],
  q3: [24.0, 95.0, 4, 0.72],
  q4: [24.0, 95.0, 6, 0.72],
  q5: [24.0, 95.0, 4, 0.72],
  q6: [24.0, 95.0, 4, 0.72],
  q7: [24.0, 95.0, 4, 0.72],
  q8: [24.0, 95.0, 6, 0.72],
  q9: [24.0, 95.0, 6, 0.72],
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
