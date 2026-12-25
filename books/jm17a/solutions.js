/**
 * Worked solutions for S2 JM17 (A) Similar Triangles.
 * 25 questions (q1–q25).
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
          m(uu(`\\triangle ABC \\sim \\triangle DEF`)),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(uu(`\\triangle MNO \\sim \\triangle ZYX`)),
        ],
      },
      {
        bare: true,
        steps: [
          h("(c)"),
          m(uu(`\\triangle PQR \\sim \\triangle XYZ`)),
        ],
      },
    ],
  },

  /* ── PAGE 2 ── */
  {
    id: "q2",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\angle A = \\angle X,\\; AB \\leftrightarrow XY`),
          m(`\\angle B = \\angle Y,\\; BC \\leftrightarrow YZ`),
          m(`\\angle C = \\angle Z,\\; AC \\leftrightarrow XZ`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\angle D = \\angle B,\\; DE \\leftrightarrow BA`),
          m(`\\angle E = \\angle A,\\; EF \\leftrightarrow AC`),
          m(`\\angle F = \\angle C,\\; DF \\leftrightarrow BC`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(c)"),
          m(`\\angle P = \\angle Y,\\; PQ \\leftrightarrow YZ`),
          m(`\\angle Q = \\angle Z,\\; QR \\leftrightarrow ZX`),
          m(`\\angle R = \\angle X,\\; PR \\leftrightarrow YX`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q3",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\because\\; \\triangle RST \\sim \\triangle DEF`),
          m(`\\therefore\\; \\angle D = \\angle R`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`x = ${uu(`58^\\circ`)}`),
          m(`\\angle E = \\angle S`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`y = ${uu(`86^\\circ`)}`),
          m(`\\angle F = \\angle T`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`z = ${uu(`36^\\circ`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`In $\\triangle ABC$,`),
          m(`\\angle A + \\angle B + \\angle C = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`43^\\circ + \\angle B + 62^\\circ = 180^\\circ`),
          m(`\\angle B = 75^\\circ`),
          m(`\\because\\; \\triangle ABC \\sim \\triangle DEF`),
          m(`\\therefore\\; \\angle D = \\angle A \\implies d = ${uu(`43^\\circ`)}`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\angle E = \\angle B \\implies e = ${uu(`75^\\circ`)}`, `corr. $\\angle$s, $\\sim\\triangle$s`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(c)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle EFD`),
          m(`\\therefore\\; \\angle C = \\angle D \\implies s = ${uu(`65^\\circ`)}`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\angle F = \\angle B \\implies q = ${uu(`45^\\circ`)}`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          t(`In $\\triangle ABC$,`),
          m(`\\angle A + \\angle B + \\angle C = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`r + 45^\\circ + 65^\\circ = 180^\\circ \\implies r = ${uu(`70^\\circ`)}`),
          m(`\\angle E = \\angle A \\implies p = r = ${uu(`70^\\circ`)}`, `corr. $\\angle$s, $\\sim\\triangle$s`),
        ],
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q4",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle EDF`),
          m(`\\therefore\\; \\dfrac{AB}{ED} = \\dfrac{AC}{EF}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{x}{7.5} = \\dfrac{24}{15} \\implies x = ${uu(`12`)}`),
          m(`\\dfrac{BC}{DF} = \\dfrac{AC}{EF}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{16}{y} = \\dfrac{24}{15} \\implies y = ${uu(`10`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle FED`),
          m(`\\therefore\\; \\dfrac{AC}{FD} = \\dfrac{BC}{ED}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{x + 5}{25} = \\dfrac{12}{20} \\implies x + 5 = 15 \\implies x = ${uu(`10`)}`),
          m(`\\dfrac{AB}{FE} = \\dfrac{BC}{ED}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{13.5}{y} = \\dfrac{12}{20} \\implies y = ${uu(`22.5`)}`),
        ],
      },
    ],
  },
  {
    id: "q5",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle ABE \\sim \\triangle DBC`),
          m(`\\therefore\\; \\angle BDC = \\angle BAE`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`= 44^\\circ`),
          t(`In $\\triangle DBC$,`),
          m(`\\angle DBE = \\angle BCD + \\angle BDC`, `ext. $\\angle$ of $\\triangle$`),
          m(`= 63^\\circ + 44^\\circ`),
          m(`= ${uu(`107^\\circ`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q6",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle ABC \\sim \\triangle BDC`),
          m(`\\therefore\\; \\angle CBD = \\angle CAB`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`= 45^\\circ`),
          t(`In $\\triangle BCD$,`),
          m(`\\angle BCD + \\angle BDC + \\angle CBD = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`x + 62^\\circ + 45^\\circ = 180^\\circ`),
          m(`x = ${uu(`73^\\circ`)}`),
        ]),
      },
    ],
  },
  {
    id: "q7",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle ACD \\sim \\triangle ADB`),
          m(`\\therefore\\; \\angle ADB = \\angle ACD`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`= 48^\\circ`),
          t(`In $\\triangle ACD$,`),
          m(`\\angle CAD + (\\angle ADB + \\angle BDC) + \\angle ACD = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`51^\\circ + 48^\\circ + x + 48^\\circ = 180^\\circ`),
          m(`x = ${uu(`33^\\circ`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 6 ── */
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; \\triangle ACB \\sim \\triangle ECD`),
          m(`\\therefore\\; \\dfrac{CE}{CA} = \\dfrac{CD}{CB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{x}{4} = \\dfrac{6}{2}`),
          m(`x = ${uu(`12`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{DE}{BA} = \\dfrac{CD}{CB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{y}{5} = \\dfrac{6}{2}`),
          m(`y = ${uu(`15`)}`),
        ],
      },
    ],
  },
  {
    id: "q9",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; \\triangle ACE \\sim \\triangle BCD`),
          m(`\\therefore\\; \\dfrac{CD}{CE} = \\dfrac{BD}{AE}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{x}{x + 6} = \\dfrac{12}{16}`),
          m(`16x = 12(x + 6)`),
          m(`16x = 12x + 72`),
          m(`4x = 72 \\implies x = ${uu(`18`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q10",
    boxes: [
      {
        bare: true,
        steps: align([
          t(`$\\because$ The two hearts are similar.`),
          m(`\\therefore\\; \\dfrac{\\text{Perimeter of the smaller heart}}{\\text{Perimeter of the larger heart}} = \\dfrac{8\\text{ cm}}{12\\text{ cm}}`),
          m(`\\dfrac{\\text{Perimeter of the smaller heart}}{36\\text{ cm}} = \\dfrac{8}{12}`),
          m(`\\text{Perimeter of the smaller heart} = \\dfrac{8}{12} \\times 36\\text{ cm}`),
          m(`= ${uu(`24\\text{ cm}`)}`),
        ]),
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
          m(`\\because\\; ABCD \\sim PQRS`),
          m(`\\therefore\\; \\angle ADC = \\angle PSR`),
          m(`30^\\circ + x = 55^\\circ`),
          m(`x = ${uu(`25^\\circ`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\because\\; ABCD \\sim PQRS`),
          m(`\\therefore\\; \\dfrac{BC}{QR} = \\dfrac{AB}{PQ}`),
          m(`\\dfrac{y}{9} = \\dfrac{24}{18}`),
          m(`y = \\dfrac{24 \\times 9}{18}`),
          m(`= ${uu(`12`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q12",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\because\\; ABCDE \\sim PQRST`),
          m(`\\therefore\\; \\dfrac{BE}{QT} = \\dfrac{DE}{ST}`),
          m(`\\dfrac{x}{6} = \\dfrac{5}{3}`),
          m(`x = \\dfrac{5}{3} \\times 6`),
          m(`= ${uu(`10`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\dfrac{PT}{AE} = \\dfrac{ST}{DE}`),
          m(`\\dfrac{y}{10} = \\dfrac{3}{5}`),
          m(`y = \\dfrac{3}{5} \\times 10`),
          m(`= ${uu(`6`)}`),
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
        steps: [
          m(`\\because\\; ABCD \\sim FECB`),
          m(`\\therefore\\; \\dfrac{EC}{BC} = \\dfrac{BC}{DC}`),
          m(`\\dfrac{EC}{9\\text{ cm}} = \\dfrac{9\\text{ cm}}{12\\text{ cm}}`),
          m(`EC = 6.75\\text{ cm}`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`DE = DC - EC`),
          m(`= (12 - 6.75)\\text{ cm}`),
          m(`= ${uu(`5.25\\text{ cm}`)}`),
        ]),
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
          m(`\\because\\; \\triangle ABC \\sim \\triangle PQR`),
          m(`\\therefore\\; \\dfrac{PQ}{AB} = \\dfrac{QR}{BC}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{2x - 1}{6} = \\dfrac{x + 1}{4}`),
          m(`4(2x - 1) = 6(x + 1)`),
          m(`8x - 4 = 6x + 6 \\implies 2x = 10 \\implies x = ${uu(`5`)}`),
          m(`\\angle Q = \\angle B`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`2y + 35^\\circ = 125^\\circ \\implies 2y = 90^\\circ \\implies y = ${uu(`45^\\circ`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          m(`\\because\\; \\triangle CDE \\sim \\triangle XYZ`),
          m(`\\therefore\\; \\dfrac{CD}{XY} = \\dfrac{DE}{YZ}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{3p - 4}{12} = \\dfrac{p + 2}{9}`),
          m(`27p - 36 = 12p + 24 \\implies 15p = 60 \\implies p = ${uu(`4`)}`),
          m(`\\dfrac{CE}{XZ} = \\dfrac{DE}{YZ}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{q + 1}{6} = \\dfrac{4 + 2}{9} = \\dfrac{6}{9}`),
          m(`q + 1 = 4 \\implies q = ${uu(`3`)}`),
        ],
      },
    ],
  },
  {
    id: "q15",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle PQR`),
          m(`\\therefore\\; \\dfrac{AB}{PQ} = \\dfrac{BC}{QR}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{6}{PQ} = \\dfrac{10}{25}`),
          m(`PQ = \\dfrac{6 \\times 25}{10} = ${uu(`15`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle PQR`),
          m(`\\therefore\\; \\dfrac{CA}{RP} = \\dfrac{BC}{QR}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{CA}{30} = \\dfrac{10}{25}`),
          m(`CA = \\dfrac{10 \\times 30}{25}`),
          m(`= ${uu(`12`)}`),
        ]),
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
          m(`3AB = 7PQ \\implies \\dfrac{AB}{PQ} = \\dfrac{7}{3}`),
          m(`\\because\\; \\triangle ABC \\sim \\triangle PQR`),
          m(`\\therefore\\; \\dfrac{BC}{QR} = \\dfrac{AB}{PQ}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{28}{QR} = \\dfrac{7}{3}`),
          m(`QR = \\dfrac{28 \\times 3}{7} = ${uu(`12`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle PQR`),
          m(`\\therefore\\; \\angle A = \\angle P`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`= 122^\\circ`),
          t(`In $\\triangle ABC$,`),
          m(`\\angle A + \\angle B + \\angle C = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`122^\\circ + \\angle B + 18^\\circ = 180^\\circ`),
          m(`\\angle B = ${uu(`40^\\circ`)}`),
        ]),
      },
    ],
  },
  {
    id: "q17",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`\\because\\; \\triangle WXY \\sim \\triangle ZWY`),
          m(`\\therefore\\; \\dfrac{XY}{WY} = \\dfrac{YW}{YZ}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{7}{14} = \\dfrac{14}{YZ}`),
          m(`YZ = \\dfrac{14 \\times 14}{7}`),
          m(`= ${uu(`28`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle WXY \\sim \\triangle ZWY`),
          m(`\\therefore\\; \\angle YWZ = \\angle YXW`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`= 91^\\circ`),
          t(`In $\\triangle WYZ$,`),
          m(`\\angle YWZ + \\angle WYZ + 30^\\circ = 180^\\circ`, `$\\angle$ sum of $\\triangle$`),
          m(`91^\\circ + \\angle WYZ + 30^\\circ = 180^\\circ`),
          m(`\\angle WYZ = ${uu(`59^\\circ`)}`),
        ]),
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
        steps: align([
          m(`\\because\\; \\triangle PQR \\sim \\triangle PST`),
          m(`\\therefore\\; \\dfrac{PR}{PT} = \\dfrac{QR}{ST}`, `corr. sides, $\\sim\\triangle$s`),
          m(`= \\dfrac{5}{15}`),
          m(`= \\dfrac{1}{3}`),
        ]),
      },
      {
        bare: true,
        steps: [
          m(`\\therefore\\; PT = 3PR`),
          m(`PR + RT = 3PR`),
          m(`RT = 2PR`),
          t(`i.e. **It is true that $RT = 2PR$.**`),
        ],
      },
    ],
  },
  {
    id: "q19",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; \\triangle ABD \\sim \\triangle FCE`),
          m(`\\therefore\\; \\dfrac{BD}{CE} = \\dfrac{AB}{FC}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{20 + x}{x + 38} = \\dfrac{25}{32 + 8}`),
          m(`40(20 + x) = 25(x + 38)`),
          m(`800 + 40x = 25x + 950`),
          m(`15x = 150 \\implies x = ${uu(`10`)}`),
        ],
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
          m(`\\because\\; ABCDEF \\sim PQRSTU`),
          m(`\\therefore\\; \\dfrac{AF}{PU} = \\dfrac{BC}{QR}`),
          m(`\\dfrac{x}{8} = \\dfrac{y}{12}`),
          m(`\\dfrac{x}{y} = \\dfrac{2}{3}`),
          m(`\\therefore\\; x : y = ${uu(`2 : 3`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)(i)"),
          m(`\\because\\; \\dfrac{x}{y} = \\dfrac{2}{3} \\implies y = \\dfrac{3}{2}x`),
          m(`x + y = 35`),
          m(`x + \\dfrac{3}{2}x = 35 \\implies \\dfrac{5}{2}x = 35`),
          m(`x = ${uu(`14`)},\\quad y = \\dfrac{3}{2}(14) = ${uu(`21`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)(ii)"),
          m(`\\because\\; ABCDEF \\sim PQRSTU`),
          m(`\\therefore\\; \\dfrac{RS}{CD} = \\dfrac{PU}{AF}`),
          m(`\\dfrac{z}{28} = \\dfrac{8}{14}`),
          m(`z = ${uu(`16`)}`),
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
          t(`Let $x\\text{ cm}$ be the length of $DE$.`),
          m(`\\because\\; ABFG \\sim CDEF`),
          m(`\\therefore\\; \\dfrac{DE}{BF} = \\dfrac{EF}{FG}`),
          m(`\\dfrac{x}{x + 3} = \\dfrac{27.2 - 16}{16}`),
          m(`16x = 11.2(x + 3) = 11.2x + 33.6`),
          m(`4.8x = 33.6 \\implies x = 7`),
          t(`$\\therefore$ The length of $DE$ is $7\\text{ cm}$.`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\text{Perimeter of } ABCDEG = AB + BC + CD + DE + EG + AG`),
          m(`= [16 + 3 + (27.2 - 16) + 7 + 27.2 + (3 + 7)]\\text{ cm}`),
          m(`= ${uu(`74.4\\text{ cm}`)}`),
        ]),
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
          t(`Let $NO = x$, then $QO = 27 - x$.`),
          m(`\\because\\; \\triangle MNO \\sim \\triangle RQO`),
          m(`\\therefore\\; \\dfrac{MO}{RO} = \\dfrac{NO}{QO}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{20}{10 + 15} = \\dfrac{x}{27 - x}`),
          m(`25x = 20(27 - x) = 540 - 20x`),
          m(`45x = 540 \\implies x = 12`),
          m(`\\therefore\\; NO = ${uu(`12`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          m(`\\because\\; \\triangle MNO \\sim \\triangle SPO`),
          m(`\\therefore\\; \\dfrac{ON}{OP} = \\dfrac{MO}{SO}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{12}{OP} = \\dfrac{20}{15}`),
          m(`OP = \\dfrac{12 \\times 15}{20}`),
          m(`= ${uu(`9`)}`),
        ]),
      },
    ],
  },
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\because\\; \\triangle ABD \\sim \\triangle CBA`),
          m(`\\therefore\\; \\dfrac{BC}{BA} = \\dfrac{AB}{DB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{18 + (3h + 2)}{24} = \\dfrac{24}{18}`),
          m(`\\dfrac{3h + 20}{24} = \\dfrac{4}{3} \\implies 3h + 20 = 32`),
          m(`3h = 12 \\implies h = ${uu(`4`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\dfrac{AC}{DA} = \\dfrac{AB}{DB}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{5k + 10}{5k} = \\dfrac{24}{18} = \\dfrac{4}{3}`),
          m(`15k + 30 = 20k`),
          m(`30 = 5k \\implies k = ${uu(`6`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Perimeter of } \\triangle ADC = AC + AD + CD`),
          m(`= \\{[5(6) + 10] + 5(6) + [3(4) + 2]\\}\\text{ cm}`),
          m(`= ${uu(`84\\text{ cm}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 14 ── */
  {
    id: "q24",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let $\\angle ABC = x$.`),
          m(`\\because\\; \\triangle ABC \\sim \\triangle CDE`),
          m(`\\therefore\\; \\angle CDE = \\angle ABC = x`, `corr. $\\angle$s, $\\sim\\triangle$s`),
          m(`\\angle CDE + \\angle ABC = 180^\\circ`, `int. $\\angle$s, $AB // ED$`),
          m(`x + x = 180^\\circ \\implies 2x = 180^\\circ \\implies x = 90^\\circ`),
          t(`i.e. $\\angle ABC = 90^\\circ$. $\\therefore$ **Yes, $AB \\perp BD$.**`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\because\\; \\triangle ABC \\sim \\triangle CDE`),
          m(`\\therefore\\; \\dfrac{AB}{CD} = \\dfrac{BC}{DE}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\dfrac{AB}{6\\text{ cm}} = \\dfrac{10\\text{ cm}}{8\\text{ cm}}`),
          m(`AB = \\dfrac{10 \\times 6}{8}\\text{ cm} = 7.5\\text{ cm}`),
          m(`\\text{Area of } \\triangle ACE = \\text{area of trapezium } ABDE - \\text{area of } \\triangle ABC - \\text{area of } \\triangle CDE`),
          m(`= \\left[\\dfrac{1}{2}(7.5 + 8)(10 + 6) - \\dfrac{1}{2}(7.5)(10) - \\dfrac{1}{2}(6)(8)\\right]\\text{ cm}^2`),
          m(`= ${uu(`62.5\\text{ cm}^2`)}`),
        ]),
      },
    ],
  },
  {
    id: "q25",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\because\\; \\triangle ABC \\sim \\triangle FEC`),
          m(`\\therefore\\; \\dfrac{EC}{BC} = \\dfrac{FE}{AB} = \\dfrac{q}{p}`, `corr. sides, $\\sim\\triangle$s`),
          m(`\\because\\; \\triangle BCD \\sim \\triangle BEF`),
          m(`\\therefore\\; \\dfrac{BE}{BC} = \\dfrac{EF}{CD} = \\dfrac{q}{r}`, `corr. sides, $\\sim\\triangle$s`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\therefore\\; \\dfrac{EC}{BC} + \\dfrac{BE}{BC} = \\dfrac{q}{p} + \\dfrac{q}{r}`),
          m(`\\dfrac{EC + BE}{BC} = q\\left(\\dfrac{1}{p} + \\dfrac{1}{r}\\right)`),
          m(`\\dfrac{BC}{BC} = q\\left(\\dfrac{1}{p} + \\dfrac{1}{r}\\right)`),
          m(`1 = q\\left(\\dfrac{1}{p} + \\dfrac{1}{r}\\right)`),
          m(`\\therefore\\; ${uu(`\\dfrac{1}{p} + \\dfrac{1}{r} = \\dfrac{1}{q}`)}`),
        ],
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 77.5, 4, 0.72],
  q2: [41.3, 77.5, 6, 0.72],
  q3: [41.3, 77.5, 4, 0.72],
  q4: [41.3, 77.5, 4, 0.72],
  q5: [41.3, 458.5, 4, 0.72],
  q6: [41.3, 77.5, 6, 0.72],
  q7: [41.3, 458.5, 4, 0.72],
  q8: [41.3, 77.5, 4, 0.72],
  q9: [41.3, 458.5, 4, 0.72],
  q10: [45.7, 77.5, 4, 0.72],
  q11: [45.7, 458.5, 4, 0.72],
  q12: [45.7, 77.5, 4, 0.72],
  q13: [45.7, 458.5, 6, 0.72],
  q14: [45.7, 77.5, 4, 0.72],
  q15: [45.7, 458.5, 4, 0.72],
  q16: [45.7, 77.5, 6, 0.72],
  q17: [45.7, 458.5, 4, 0.72],
  q18: [45.7, 77.5, 6, 0.72],
  q19: [45.7, 458.5, 4, 0.72],
  q20: [45.7, 77.5, 4, 0.72],
  q21: [45.7, 458.5, 4, 0.72],
  q22: [45.7, 77.5, 4, 0.72],
  q23: [45.7, 458.5, 4, 0.72],
  q24: [45.7, 77.5, 6, 0.72],
  q25: [45.7, 458.5, 4, 0.72],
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
