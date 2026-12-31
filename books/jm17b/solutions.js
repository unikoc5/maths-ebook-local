/**
 * Worked solutions for S2 JM17 (B) Conditions for Similar Triangles.
 * 22 questions (q1–q22).
 */

import { m, t, h, align, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [
      {
        bare: true,
        steps: [
          pin(82, 567, 215, 583, `3 sides prop.`),
          pin(285, 569, 365, 583, `AAA`),
          pin(506, 496, 586, 518, `3 sides prop.`),
          pin(75, 675, 225, 688, `ratio of 2 sides, inc. $\\angle$`),
          pin(242, 672, 392, 688, `ratio of 2 sides, inc. $\\angle$`),
          pin(515, 662, 578, 684, `AAA`),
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
          pin(235, 780, 295, 802, `No.`),
          pin(345, 781, 558, 804, `$\\triangle UVW \\sim \\triangle XZY$ (3 sides prop.)`),
        ],
      },
    ],
  },

  /* ── PAGE 2 ── */
  {
    id: "q2c",
    boxes: [
      {
        bare: true,
        steps: [
          pin(85, 149, 294, 168, `$\\triangle PQR \\sim \\triangle MNL$ (ratio of 2 sides, inc. $\\angle$)`),
          pin(508, 108, 575, 132, `No.`),
          pin(120, 236, 238, 268, `$\\begin{array}{c}\\triangle ABC \\sim \\triangle ZXY \\\\[-2pt] \\text{(ratio of 2 sides, inc. }\\angle\\text{)}\\end{array}$`),
          pin(372, 241, 515, 265, `$\\triangle DEF \\sim \\triangle SUT$ (AAA)`),
        ],
      },
    ],
  },
  {
    id: "q3",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle EFD$,`),
          m(`\\angle A = \\angle E,\\; \\angle B = \\angle F`, `given`),
          m(`\\angle C = \\angle D`, `given`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EFD`, `AAA`),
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
          t(`In $\\triangle EFG$ and $\\triangle LMN$: $\\tfrac{EF}{LM} = \\tfrac{9}{3} = 3 = \\tfrac{12}{4} = \\tfrac{EG}{LN}$,`),
          m(`\\angle E = \\angle L`, `given`),
          m(`\\therefore\\; \\triangle EFG \\sim \\triangle LMN`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
    ],
  },

  /* ── PAGE 2 (BOTTOM) ── */
  {
    id: "q5",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle XYZ$,`),
          m(`\\dfrac{AB}{XY} = \\dfrac{3}{4.5} = \\dfrac{2}{3},\\; \\dfrac{AC}{XZ} = \\dfrac{6}{9} = \\dfrac{2}{3}`),
          m(`\\dfrac{BC}{YZ} = \\dfrac{5}{7.5} = \\dfrac{2}{3}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\therefore\\; \\dfrac{AB}{XY} = \\dfrac{AC}{XZ} = \\dfrac{BC}{YZ}`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle XYZ`, `3 sides prop.`),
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
          t(`In $\\triangle EFG$ and $\\triangle NKM$,`),
          m(`\\angle G = \\angle M = 80^\\circ`, `given`),
          m(`\\angle E = 180^\\circ - 35^\\circ - 80^\\circ = 65^\\circ = \\angle N`, `$\\angle$ sum of $\\triangle$`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\angle K = 180^\\circ - 80^\\circ - 65^\\circ = 35^\\circ = \\angle F`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle EFG \\sim \\triangle NKM`, `AAA`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q7",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle XYZ$ and $\\triangle ABC$,`),
          m(`\\because\\; XY = XZ \\text{ and } AB = AC`, `given`),
          m(`\\therefore\\; \\dfrac{XY}{AB} = \\dfrac{XZ}{AC}`),
          m(`\\angle X = \\angle A`, `given`),
          m(`\\therefore\\; \\triangle XYZ \\sim \\triangle ABC`, `ratio of 2 sides, inc. $\\angle$`),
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
          t(`In $\\triangle ABC$ and $\\triangle FED$,`),
          m(`\\dfrac{AB}{FE} = \\dfrac{5}{6},\\; \\dfrac{BC}{ED} = \\dfrac{7.5}{9} = \\dfrac{5}{6}`),
          m(`\\dfrac{AC}{FD} = \\dfrac{6}{7.2} = \\dfrac{5}{6}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\therefore\\; \\dfrac{AB}{FE} = \\dfrac{BC}{ED} = \\dfrac{AC}{FD}`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle FED`, `3 sides prop.`),
        ],
      },
    ],
  },
  {
    id: "q9",
    flow: "col",
    boxes: [
      {
        bare: true,
        offsetY: 0,
        steps: [
          t(`In $\\triangle PQR$ and $\\triangle YXZ$,`),
          m(`\\tfrac{4.8}{12} = \\tfrac{4}{10} = \\tfrac{3}{7.5} = \\tfrac{2}{5}`),
          m(`\\therefore\\; \\tfrac{PQ}{YX} = \\tfrac{QR}{XZ} = \\tfrac{PR}{YZ}`),
          m(`\\therefore\\; \\triangle PQR \\sim \\triangle YXZ`, `3 sides prop.`),
        ],
      },
      {
        bare: true,
        offsetY: 144,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle GIH$,`),
          m(`\\angle A = \\angle G = 60^\\circ,\\; \\angle B = \\angle I = 58^\\circ`),
          m(`\\angle C = \\angle H = 62^\\circ`, `given`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle GIH`, `AAA`),
        ],
      },
      {
        bare: true,
        offsetY: 288,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle XZY$,`),
          m(`\\tfrac{AB}{XZ} = \\tfrac{6}{4} = \\tfrac{3}{2} = \\tfrac{9}{6} = \\tfrac{AC}{XY}`),
          m(`\\angle A = \\angle X = 80^\\circ`, `given`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle XZY`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q9d",
    flow: "col",
    boxes: [
      {
        bare: true,
        offsetY: 0,
        steps: [
          t(`In $\\triangle PQR$ and $\\triangle YXZ$,`),
          m(`\\angle R = \\angle Z = 52^\\circ`, `given`),
          m(`\\angle P = 180^\\circ - 78^\\circ - 52^\\circ = 50^\\circ = \\angle Y`),
          m(`\\angle Q = 78^\\circ = \\angle X`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle PQR \\sim \\triangle YXZ`, `AAA`),
        ],
      },
      {
        bare: true,
        offsetY: 144,
        steps: [
          t(`In $\\triangle ACB$ and $\\triangle PQR$,`),
          m(`\\tfrac{12}{15} = \\tfrac{6}{7.5} = \\tfrac{16}{20} = \\tfrac{4}{5}`),
          m(`\\therefore\\; \\tfrac{AC}{PQ} = \\tfrac{CB}{QR} = \\tfrac{AB}{PR}`),
          m(`\\therefore\\; \\triangle ACB \\sim \\triangle PQR`, `3 sides prop.`),
        ],
      },
      {
        bare: true,
        offsetY: 288,
        steps: [
          t(`In $\\triangle PQR$ and $\\triangle YZX$,`),
          m(`\\tfrac{PQ}{YZ} = \\tfrac{7.5}{5} = \\tfrac{3}{2} = \\tfrac{10.5}{7} = \\tfrac{PR}{YX}`),
          m(`\\angle P = \\angle Y = 60^\\circ`, `given`),
          m(`\\therefore\\; \\triangle PQR \\sim \\triangle YZX`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q10",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle QRP$,`),
          m(`\\angle A = \\angle Q,\\; \\angle C = \\angle P`, `given`),
          m(`\\angle B = 180^\\circ - 60^\\circ - 90^\\circ = 30^\\circ = \\angle R`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle QRP`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`In $\\triangle DEF$ and $\\triangle QRP$,`),
          m(`\\dfrac{DF}{QP} = \\dfrac{5}{10} = \\dfrac{1}{2},\\; \\dfrac{DE}{QR} = \\dfrac{10}{20} = \\dfrac{1}{2}`),
          m(`\\angle D = \\angle Q`, `given`),
          m(`\\therefore\\; \\triangle DEF \\sim \\triangle QRP`, `ratio of 2 sides, inc. $\\angle$`),
          t(`$\\therefore\\; \\triangle ABC$, $\\triangle DEF$ and $\\triangle QRP$ are similar.`),
        ],
      },
    ],
  },
  {
    id: "q11",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle AED$,`),
          m(`\\angle ABC + 45^\\circ + 65^\\circ = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`\\angle ABC = 70^\\circ = \\angle AED`),
          m(`\\angle ADE + 70^\\circ + 65^\\circ = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\angle ADE = 45^\\circ = \\angle ACB`),
          m(`\\angle BAC = \\angle EAD`, `common $\\angle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle AED`, `AAA`),
        ],
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q12",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle DAC$,`),
          m(`\\because\\; \\dfrac{AB}{DA} = \\dfrac{6\\text{ cm}}{15\\text{ cm}} = \\dfrac{2}{5},\\; \\dfrac{BC}{AC} = \\dfrac{2\\text{ cm}}{5\\text{ cm}} = \\dfrac{2}{5},\\; \\dfrac{AC}{DC} = \\dfrac{5\\text{ cm}}{12.5\\text{ cm}} = \\dfrac{2}{5}`),
          m(`\\therefore\\; \\dfrac{AB}{DA} = \\dfrac{BC}{AC} = \\dfrac{AC}{DC}`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle DAC`, `3 sides prop.`),
        ],
      },
    ],
  },
  {
    id: "q13",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle DEC$,`),
          m(`\\angle ACB = \\angle DCE`, `vert. opp. $\\angle$s`),
          m(`\\dfrac{AC}{DC} = \\dfrac{8}{6} = \\dfrac{4}{3},\\quad \\dfrac{BC}{EC} = \\dfrac{12}{9} = \\dfrac{4}{3}`),
          m(`\\therefore\\; \\dfrac{AC}{DC} = \\dfrac{BC}{EC}`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle DEC`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
    ],
  },

  /* ── PAGE 9 ── */
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle CBD$,`),
          m(`\\angle ABC = \\angle CBD`, `given`),
          m(`\\angle ACB = \\angle CDB = 90^\\circ`, `given`),
          m(`\\angle BAC = \\angle BCD`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle CBD`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\dfrac{BA}{BC} = \\dfrac{BC}{BD}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{BA}{10\\text{ cm}} = \\dfrac{10\\text{ cm}}{8\\text{ cm}}`),
          m(`BA = ${uu(`12.5\\text{ cm}`)}`),
        ],
      },
    ],
  },
  {
    id: "q15",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle DBA$,`),
          m(`\\because\\; \\dfrac{AB}{DB} = \\dfrac{4\\text{ cm}}{(2 + 6)\\text{ cm}} = \\dfrac{1}{2},\\quad \\dfrac{BC}{BA} = \\dfrac{2\\text{ cm}}{4\\text{ cm}} = \\dfrac{1}{2}`),
          m(`\\therefore\\; \\dfrac{AB}{DB} = \\dfrac{BC}{BA}`),
          m(`\\angle ABC = \\angle DBA`, `common $\\angle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle DBA`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q16",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABD$ and $\\triangle ACB$,`),
          m(`\\angle BAD = \\angle CAB`, `common $\\angle$`),
          m(`\\angle ABD = \\angle ACB`, `given`),
          m(`\\angle BDA = 180^\\circ - \\angle BAD - \\angle ABD = \\angle CBA`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABD \\sim \\triangle ACB`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABD \\sim \\triangle ACB`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{AC}{AB} = \\dfrac{AB}{AD}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{DC + 2\\text{ cm}}{4\\text{ cm}} = \\dfrac{4\\text{ cm}}{2\\text{ cm}}`),
          m(`DC + 2\\text{ cm} = 8\\text{ cm} \\implies DC = ${uu(`6\\text{ cm}`)}`),
        ],
      },
    ],
  },
  {
    id: "q17",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$,`),
          m(`(\\angle DBE + 62^\\circ) + 26^\\circ + 46^\\circ = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`\\angle DBE = 46^\\circ`),
          t(`In $\\triangle BED$,`),
          m(`\\angle BED + 46^\\circ + 26^\\circ = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`\\angle BED = 108^\\circ`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`In $\\triangle ABC$ and $\\triangle DEB$,`),
          m(`\\angle ABC = 62^\\circ + 46^\\circ = 108^\\circ = \\angle DEB`),
          m(`\\angle BAC = \\angle EDB`, `given`),
          m(`\\angle ACB = \\angle DBE`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle DEB`, `AAA`),
        ],
      },
    ],
  },

  /* ── PAGE 11 ── */
  {
    id: "q18",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle FDE$,`),
          m(`\\dfrac{AB}{FD} = \\dfrac{20\\text{ cm}}{15\\text{ cm}} = \\dfrac{4}{3},\\quad \\dfrac{BC}{DE} = \\dfrac{8\\text{ cm}}{6\\text{ cm}} = \\dfrac{4}{3}`),
          m(`\\therefore\\; \\dfrac{AB}{FD} = \\dfrac{BC}{DE}`),
          m(`\\angle ABC = \\angle FDE`, `given`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle FDE`, `ratio of 2 sides, inc. $\\angle$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle FDE`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{AC}{FE} = \\dfrac{BC}{DE}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{EC + 21\\text{ cm}}{EC + 15\\text{ cm}} = \\dfrac{4}{3}`),
          m(`3(EC + 21\\text{ cm}) = 4(EC + 15\\text{ cm})`),
          m(`3EC + 63\\text{ cm} = 4EC + 60\\text{ cm} \\implies EC = ${uu(`3\\text{ cm}`)}`),
        ],
      },
    ],
  },
  {
    id: "q19",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ACE$ and $\\triangle DCB$,`),
          m(`\\angle ACE = \\angle DCB`, `common $\\angle$`),
          m(`\\angle AEC = \\angle DBC`, `given`),
          m(`\\angle EAC = 180^\\circ - \\angle ACE - \\angle AEC = \\angle BDC`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ACE \\sim \\triangle DCB`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle ACE \\sim \\triangle DCB`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{CE}{CB} = \\dfrac{AC}{DC}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{5 + DE}{12} = \\dfrac{3 + 12}{5} = 3 \\implies DE = 31\\text{ cm}`),
          m(`\\text{Area of } ABDE = \\text{area of } \\triangle ACE - \\text{area of } \\triangle DCB`),
          m(`= \\left[\\dfrac{1}{2}(5 + 31)(3 + 12) - \\dfrac{1}{2}(5)(12)\\right]\\text{ cm}^2`),
          m(`= ${uu(`240\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 12 ── */
  {
    id: "q20",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABE$ and $\\triangle CDE$,`),
          m(`\\angle ABE = \\angle CDE = 90^\\circ`, `given`),
          m(`\\angle AEB = \\angle CED`, `common $\\angle$`),
          m(`\\angle BAE = \\angle DCE`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABE \\sim \\triangle CDE`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`Let $DE = x\\text{ m}$, so $BE = (4 + x)\\text{ m}$.`),
          m(`\\dfrac{4 + x}{x} = \\dfrac{9}{1.5} = 6`, `corr. sides, $\\sim\\triangle$s`),
          m(`4 + x = 6x \\implies DE = ${uu(`0.8\\text{ m}`)}`),
        ],
      },
    ],
  },
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle DBA$: $\\angle ACB = \\angle DAB = 90^\\circ$ (given),`),
          t(`$\\angle ABC = \\angle DBA$ (common $\\angle$), $\\angle BAC = \\angle BDA$ ($\\angle$ sum of $\\triangle$).`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle DBA`, `AAA`),
          t(`Similarly, $\\angle ACD = \\angle BAD = 90^\\circ$, $\\angle ADC = \\angle BDA$, $\\angle CAD = \\angle ABD$.`),
          m(`\\therefore\\; \\triangle DAC \\sim \\triangle DBA \\sim \\triangle ABC`, `AAA`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle DAC \\sim \\triangle ABC`),
          m(`\\dfrac{DA}{AB} = \\dfrac{AC}{BC}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{DA}{13} = \\dfrac{12}{5} \\implies DA = ${uu(`31.2\\text{ cm}`)}`),
          m(`\\dfrac{CD}{12} = \\dfrac{12}{5} \\implies CD = ${uu(`28.8\\text{ cm}`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 13 ── */
  {
    id: "q22",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`In $\\triangle ABC$ and $\\triangle EDC$,`),
          m(`\\angle ACB = \\angle ECD`, `common $\\angle$`),
          m(`\\angle ABC = \\angle EDC`, `given`),
          m(`\\angle BAC = 180^\\circ - \\angle ACB - \\angle ABC = \\angle CED`, `$\\angle$ sum of $\\triangle$`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EDC`, `AAA`),
          t(`Similarly, in $\\triangle ABC$ and $\\triangle GFC$: $\\angle ACB = \\angle GCF$ (common $\\angle$), $\\angle ABC = \\angle GFC$ (given), $\\angle BAC = \\angle FGC$ ($\\angle$ sum of $\\triangle$).`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle GFC`, `AAA`),
          m(`\\therefore\\; \\triangle ABC \\sim \\triangle EDC \\sim \\triangle GFC`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle GFC`, `proved in (a)`),
          m(`\\therefore\\; \\dfrac{GF}{AB} = \\dfrac{CF}{CB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{GF}{5.4\\text{ m}} = \\dfrac{4\\text{ m}}{(4 + 8)\\text{ m}} \\implies GF = 1.8\\text{ m}`),
          t(`$\\therefore$ The height of the man is $${uu(`1.8\\text{ m}`)}$.`),
          h("(c)"),
          m(`ED = (2 \\times 1.8 + 0.225)\\text{ m} = 3.825\\text{ m}`),
          m(`\\dfrac{CD}{CB} = \\dfrac{ED}{AB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{CD}{12\\text{ m}} = \\dfrac{3.825\\text{ m}}{5.4\\text{ m}} = \\dfrac{17}{24} \\implies CD = 8.5\\text{ m}`),
          m(`DB = CB - CD = (12 - 8.5)\\text{ m} = 3.5\\text{ m}`),
          t(`$\\therefore$ Distance between house and tree is $${uu(`3.5\\text{ m}`)}$.`),
        ],
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [38.3, 494.1, 4, 0.72],
  q2: [20.9, 708.1, 3, 0.68],
  q2c: [38.3, 98.7, 4, 0.72],
  q3: [38.3, 440.6, 4, 0.72],
  q4: [297.0, 440.6, 4, 0.72],
  q5: [38.3, 620.6, 4, 0.72],
  q6: [297.0, 620.6, 4, 0.72],
  q7: [38.3, 98.4, 4, 0.72],
  q8: [297.0, 98.8, 4, 0.72],
  q9: [38.3, 384.7, 6, 0.72],
  q9d: [26.7, 96.0, 2, 0.68],
  q10: [44.1, 581.8, 6, 0.72],
  q11: [44.1, 113.9, 4, 0.72],
  q12: [44.1, 257.9, 4, 0.72],
  q13: [44.1, 437.9, 4, 0.72],
  q14: [44.1, 600.4, 6, 0.72],
  q15: [44.1, 96.4, 4, 0.72],
  q16: [44.1, 257.9, 4, 0.72],
  q17: [44.1, 440.3, 4, 0.72],
  q18: [44.1, 603.0, 4, 0.72],
  q19: [44.1, 96.4, 4, 0.72],
  q20: [44.1, 366.2, 6, 0.72],
  q21: [44.1, 567.0, 4, 0.72],
  q22: [44.1, 96.4, 4, 0.72],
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
