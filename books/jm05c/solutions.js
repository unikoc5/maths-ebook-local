/**
 * Worked solutions for JM05 (C) Intro. to Geometry, following the teacher's ANS.
 * Field reference: docs/02-book-format.md. House style: docs/03-authoring-style.md.
 * Grid sketches in the ANS are described in words. MC letters are the ones marked on ANS pp. 7–8.
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const sum = "∠ sum of △";
const VEF = (x0, x1, v, e, f) => table({ pin: "left", at: { xs: [x0, x1], ys: [102, 124, 146, 168] }, rows: [[`$V = ${v}$ ,`], [`$E = ${e}$ ,`], [`$F = ${f}$`]] });

export const SOLUTIONS = [
  {
    // ANS draws the prism on the two grids. Same solid as Q15.
    id: "q1",
    boxes: [{
      steps: [
        h("(a)"),
        t("Right triangular prism on the isometric grid."),
        t("Right angle at $A$: $AB = 2$ along one axis, height $5$ vertical ($DE$), length $6$ along the other axis."),
        t("Solid edges: both triangular ends and the long edges you can see."),
        t("Dashed: the hidden edges that meet at $F$ ($DF$ and the base edge through $F$)."),
        h("(b)"),
        t("The same prism on the oblique grid."),
        t("Front edge $AB = 2$, height $5$ at $DE$, length $6$ along the long base."),
        t("Dashed: $DF$ and $FE$."),
      ],
    }],
  },

  {
    id: "q2",
    boxes: [
      {
        w: 158,
        steps: [
          h("(a)"),
          t("Cuboid, $4$ by $2$ by $3$."),
          t("Length $4$, depth $2$, height $3$, one axis each."),
          t("Dashed: the three hidden edges at the back."),
        ],
      },
      {
        w: 158,
        steps: [
          h("(b)"),
          t("Wedge. Base $5$ by $4$, right-angled at the front corner."),
          t("Tall end height $4$, low end height $2$, top sloping between them."),
          t("Depth $4$. Hidden edges dashed."),
        ],
      },
      {
        w: 158,
        steps: [
          h("(c)"),
          t("Depth $4$, base $6$."),
          t("Left side vertical $4$, then a slope down onto a step."),
          t("The lower block is height $2$, top length $3$."),
          t("Hidden edges dashed."),
        ],
      },
      {
        w: 158,
        steps: [
          h("(d)"),
          t("The same unit-cube solid, all edges solid."),
          t("Front row of three cubes."),
          t("One cube on the left-hand cube, and a column of two at the right."),
          t("One cube behind the middle, and one on the upper level beside the right column."),
        ],
      },
    ],
  },

  {
    id: "q3",
    boxes: [{
      steps: [
        h("(a)"),
        t("There are $8$ triangles in the figure."),
        h("(b)"),
        t("(i) $\\triangle ABC$, $\\triangle ABF$, $\\triangle AFC$, $\\triangle BCD$"),
        t("(ii) $\\triangle ABD$"),
        t("(iii) $\\triangle ABE$, $\\triangle ADE$, $\\triangle BEF$"),
      ],
    }],
  },

  {
    id: "q4",
    boxes: [{
      steps: [
        m("\\angle A + \\angle B + \\angle C = 180^\\circ"),
        m("\\angle C + \\angle C = 180^\\circ", "∠A + ∠B = ∠C"),
        m("2\\angle C = 180^\\circ"),
        m("\\angle C = 90^\\circ"),
        t("$\\therefore$ $\\underline{\\triangle ABC\\text{ is a right-angled triangle.}}$"),
      ],
    }],
  },

  {
    id: "q5",
    boxes: [
      {
        w: 230,
        steps: [
          h("(a)"),
          t("$\\because$ Both $AC$ and $BD$ pass through the centre of the circle."),
          t("$\\therefore$ $AC$ and $BD$ are diameters of the circle."),
          t("$\\therefore$ The lengths of $AC$ and $BD$ are the same."),
        ],
      },
      {
        w: 240,
        steps: [
          h("(b)"),
          t("$\\because$ $OA$, $OB$, $OC$ and $OD$ are radii of the circle."),
          t("$\\therefore$ $OA = OB = OC = OD = 4$ cm"),
          m("\\text{Area of square } ABCD"),
          m("= 4 \\times \\text{area of } \\triangle AOD"),
          m("= 4 \\times \\dfrac{4 \\times 4}{2}\\text{ cm}^2"),
          m("= 4 \\times 8\\text{ cm}^2"),
          m("= \\underline{\\underline{32\\text{ cm}^2}}"),
        ],
      },
    ],
  },

  {
    id: "q6",
    boxes: [{
      steps: [
        h("(a)"),
        t("$AQRSBP$ is called a hexagon."),
        t("It is a concave polygon."),
        h("(b)"),
        t("$\\because$ $PQRS$ is a square."),
        t("$\\therefore$ $PQ = PS = SR = QR = 6$ cm"),
        t("$\\because$ $\\triangle APQ$ and $\\triangle BPS$ are equilateral triangles."),
        t("$\\therefore$ $AQ = AP = PQ = 6$ cm and $BP = BS = PS = 6$ cm"),
        m("\\text{Perimeter of the figure}"),
        m("= AQ + AP + BP + BS + SR + QR"),
        m("= 6 \\times 6\\text{ cm}"),
        m("= \\underline{\\underline{36\\text{ cm}}}"),
      ],
    }],
  },

  {
    id: "q7",
    boxes: [
      {
        w: 165,
        steps: [
          ...align([
            m("\\angle AEB = 360^\\circ - \\text{reflex }\\angle AEB"),
            m("= 360^\\circ - 312^\\circ"),
            m("= 48^\\circ"),
          ]),
          t("In $\\triangle AEB$,"),
          m("\\angle BAE + \\angle ABE + \\angle AEB = 180^\\circ", sum),
          m("(60^\\circ + 2x) + x + 48^\\circ = 180^\\circ"),
          m("3x + 108^\\circ = 180^\\circ"),
          m("3x = 180^\\circ - 108^\\circ"),
          m("x = \\dfrac{72^\\circ}{3}"),
          m("x = \\underline{\\underline{24^\\circ}}"),
        ],
      },
      {
        w: 165,
        steps: [
          t("In $\\triangle ABC$,"),
          m("\\angle BAC + \\angle ABC + \\angle ACB = 180^\\circ", sum),
          m("60^\\circ + (24^\\circ + \\angle DBC) + 50^\\circ = 180^\\circ"),
          m("\\angle DBC = 180^\\circ - 60^\\circ - 24^\\circ - 50^\\circ"),
          m("\\angle DBC = 46^\\circ"),
          t("In $\\triangle DBC$,"),
          m("\\angle BDC + \\angle DBC + \\angle DCB = 180^\\circ", sum),
          m("y + 46^\\circ + 50^\\circ = 180^\\circ"),
          m("y = 180^\\circ - 46^\\circ - 50^\\circ"),
          m("y = \\underline{\\underline{84^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q8",
    boxes: [
      {
        steps: [
          t("In $\\triangle ABD$,"),
          m("\\angle BAD + \\angle ABD + \\angle ADB = 180^\\circ", sum),
          m("(85^\\circ + 30^\\circ) + (x - 20^\\circ) + (x - 35^\\circ) = 180^\\circ"),
          m("2x + 60^\\circ = 180^\\circ"),
          m("2x = 180^\\circ - 60^\\circ"),
          m("x = \\dfrac{120^\\circ}{2}"),
          m("x = \\underline{\\underline{60^\\circ}}"),
        ],
      },
      {
        steps: [
          t("In $\\triangle ACD$,"),
          m("\\angle CAD + \\angle ACD + \\angle ADC = 180^\\circ", sum),
          m("30^\\circ + (y + 60^\\circ) + (60^\\circ - 35^\\circ) = 180^\\circ"),
          m("y + 115^\\circ = 180^\\circ", "simplify"),
          m("y = 180^\\circ - 115^\\circ"),
          m("y = \\underline{\\underline{65^\\circ}}"),
          t("In $\\triangle ECD$,"),
          m("\\angle CED + \\angle ECD + \\angle EDC = 180^\\circ", sum),
          m("60^\\circ + 60^\\circ + (z + 60^\\circ - 35^\\circ) = 180^\\circ"),
          m("z + 145^\\circ = 180^\\circ", "simplify"),
          m("z = 180^\\circ - 145^\\circ"),
          m("z = \\underline{\\underline{35^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q9",
    boxes: [{
      steps: [
        t("In $\\triangle ABC$,"),
        m("\\angle BAC + \\angle ABC + \\angle ACB = 180^\\circ", sum),
        m("42^\\circ + 2\\angle PBC + 2\\angle PCB = 180^\\circ"),
        m("2\\angle PBC + 2\\angle PCB = 180^\\circ - 42^\\circ"),
        m("2\\angle PBC + 2\\angle PCB = 138^\\circ"),
        m("(2\\angle PBC + 2\\angle PCB) \\times \\dfrac{1}{2} = 138^\\circ \\times \\dfrac{1}{2}"),
        m("\\angle PBC + \\angle PCB = 69^\\circ"),
        t("In $\\triangle BPC$,"),
        m("\\angle BPC + \\angle PBC + \\angle PCB = 180^\\circ", sum),
        m("\\angle BPC + 69^\\circ = 180^\\circ"),
        m("\\angle BPC = \\underline{\\underline{111^\\circ}}"),
      ],
    }],
  },

  {
    id: "q10",
    boxes: [
      {
        w: 230,
        steps: [
          h("(a)"),
          t("In $\\triangle ABC$,"),
          m("\\angle BCA + \\angle BAC + \\angle ABC = 180^\\circ", sum),
          m("\\angle BCA + \\angle BCA + 30^\\circ = 180^\\circ"),
          m("2\\angle BCA = 180^\\circ - 30^\\circ"),
          m("\\angle BCA = \\dfrac{150^\\circ}{2}"),
          m("\\angle BCA = 75^\\circ"),
          t("In $\\triangle BCE$,"),
          m("\\angle BCE + \\angle BEC + \\angle CBE = 180^\\circ", sum),
          m("75^\\circ + 90^\\circ + \\angle CBE = 180^\\circ"),
          m("\\angle CBE = 15^\\circ"),
          m("\\therefore \\angle CBD = \\underline{\\underline{15^\\circ}}"),
        ],
      },
      {
        w: 230,
        steps: [
          h("(b)"),
          t("In $\\triangle BCD$,"),
          m("\\angle BDC + \\angle BCD + \\angle CBD = 180^\\circ", sum),
          m("\\angle BDC + (75^\\circ + 75^\\circ) + 15^\\circ = 180^\\circ"),
          m("\\angle BDC = 15^\\circ"),
          m("\\therefore \\angle EDC = 15^\\circ"),
          m("\\because \\angle BAC + \\angle EDC = 75^\\circ + 15^\\circ"),
          m("= 90^\\circ"),
          t("$\\therefore$ $\\angle BAC$ and $\\angle EDC$ are complementary angles."),
        ],
      },
    ],
  },

  {
    id: "q11",
    boxes: [
      {
        w: 165,
        steps: [
          ...align([
            m("\\angle BAC = \\angle BAE - \\angle CAE"),
            m("= 90^\\circ - 58^\\circ"),
            m("= 32^\\circ"),
          ]),
          ...align([
            m("\\angle CAD = \\angle BAD - \\angle BAC"),
            m("= 58^\\circ - 32^\\circ"),
            m("= \\underline{\\underline{26^\\circ}}"),
          ]),
          t("In $\\triangle ABD$,"),
          m("\\angle ADB + \\angle ABD + \\angle BAD = 180^\\circ", sum),
          m("\\angle ADB + 48^\\circ + 58^\\circ = 180^\\circ"),
          m("\\angle ADB = 74^\\circ"),
          m("\\therefore \\angle ADC = 74^\\circ"),
        ],
      },
      {
        w: 165,
        steps: [
          t("In $\\triangle ACD$,"),
          m("\\angle ACD + \\angle ADC + \\angle CAD = 180^\\circ", sum),
          m("\\angle ACD + 74^\\circ + 26^\\circ = 180^\\circ"),
          m("\\angle ACD = 180^\\circ - 74^\\circ - 26^\\circ"),
          m("\\angle ACD = \\underline{\\underline{80^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q12",
    boxes: [
      {
        w: 168,
        steps: [
          h("(a)"),
          t("$\\therefore$ Both $PS$ and $QR$ are radii."),
          t("$\\therefore$ $PS = 3$ cm and $QR = 3$ cm"),
          ...align([
            m("PR = PS - RS"),
            m("= 3\\text{ cm} - RS"),
          ]),
          ...align([
            m("SQ = QR - RS"),
            m("= 3\\text{ cm} - RS"),
          ]),
          t("$\\therefore$ $PR + RS + SQ = 4$ cm"),
          t("$\\therefore$ $(3\\text{ cm} - RS) + RS + (3\\text{ cm} - RS) = 4$ cm"),
          m("6\\text{ cm} - RS = 4\\text{ cm}"),
          m("RS = \\underline{\\underline{2\\text{ cm}}}"),
        ],
      },
      {
        w: 168,
        steps: [
          h("(b)"),
          t("The ANS sketch shows the circles meeting at $A$ and $B$."),
          t("$\\therefore$ Both $AP$ and $AQ$ are radii."),
          t("$\\therefore$ $AP = 3$ cm and $AQ = 3$ cm"),
          t("i.e. $AP = AQ$"),
          t("$\\therefore$ $\\triangle APQ$ is an isosceles triangle."),
          t("Similarly, $BP = BQ$"),
          t("$\\therefore$ $\\triangle BPQ$ is an isosceles triangle."),
        ],
      },
    ],
  },

  {
    // As on the ANS: each answer just right of its own solid.
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        VEF(198, 290, 6, 9, 5),
        VEF(462, 554, 5, 8, 5),
      ],
    }],
  },

  {
    // As on the ANS: (i) and (ii) just right of each solid. ANS sketches the sections; named here.
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        pin(200, 300, 324, 320, "(a) (i) yes", { left: true }),
        pin(200, 326, 324, 346, "(ii) yes, a C shape", { left: true }),
        pin(462, 300, 566, 320, "(b) (i) no", { left: true }),
        pin(462, 326, 566, 346, "(ii) yes, a circle", { left: true }),
        pin(200, 418, 324, 438, "(c) (i) no", { left: true }),
        pin(200, 444, 324, 464, "(ii) no", { left: true }),
        pin(472, 418, 568, 438, "(d) (i) yes", { left: true }),
        pin(472, 444, 568, 464, "(ii) yes, a hexagon", { left: true }),
      ],
    }],
  },

  {
    id: "q15",
    boxes: [{
      steps: [
        h("(a)"),
        t("Right triangular prism on the isometric grid."),
        t("Right angle at $A$: $AB = 2$, height $5$ ($DE$), length $6$."),
        t("Dashed: the hidden edges through $F$."),
        h("(b)"),
        t("The same prism on the oblique grid."),
        t("$AB = 2$, height $5$ at $DE$, length $6$ along the base."),
        t("Dashed: $DF$ and $FE$."),
      ],
    }],
  },

  {
    id: "q16",
    letter: "C",
    boxes: [{
      steps: [
        t("An equilateral triangle has three $60^\\circ$ angles."),
        t("It cannot contain a right angle."),
        t("Acute isosceles, right-angled isosceles and obtuse scalene all exist."),
        t("$\\therefore$ The answer is C."),
      ],
    }],
  },

  {
    id: "q17",
    letter: "D",
    boxes: [{
      steps: [
        t("The outline turns inward, so the polygon is concave, not convex."),
        t("Every side has the same marks, so it is equilateral."),
        t("The angles are not all equal, so it is not equiangular."),
        t("II and IV only."),
        t("$\\therefore$ The answer is D."),
      ],
    }],
  },

  {
    id: "q18",
    letter: "B",
    boxes: [{
      steps: [
        t("Number of diagonals of an $n$-gon $= \\dfrac{n(n - 3)}{2}$."),
        m("\\dfrac{6(6 - 3)}{2} = \\dfrac{6 \\times 3}{2} = 9"),
        t("$\\therefore$ The answer is B."),
      ],
    }],
  },

  {
    id: "q19",
    letter: "B",
    boxes: [{
      steps: [
        t("A cuboid: $F = 6$, $V = 8$."),
        t("B square pyramid: $F = 5$, $V = 5$."),
        t("C triangular prism: $F = 5$, $V = 6$."),
        t("D hexagonal prism: $F = 8$, $V = 12$."),
        t("Only B has $F = V$."),
        t("$\\therefore$ The answer is B."),
      ],
    }],
  },

  {
    id: "q20",
    letter: "C",
    boxes: [{
      steps: [
        t("Hexagonal prism: $V = 12$, $E = 18$, $F = 8$."),
        t("A. A prism is a polyhedron. True."),
        t("B. A regular hexagon is convex. True."),
        t("C. $12$ is not more than $18$. Not true."),
        t("D. A prism has uniform cross-sections. True."),
        t("$\\therefore$ The answer is C."),
      ],
    }],
  },

  {
    id: "q21",
    letter: "D",
    boxes: [{
      steps: [
        t("A triangular prism: $F = 5$, $V = 6$, $E = 9$."),
        t("B square pyramid: $F = 5$, $V = 5$, $E = 8$."),
        t("Both have $5$ faces, so both are pentahedra."),
        t("A has more vertices ($6 > 5$) and more edges ($9 > 8$)."),
        t("A prism has a uniform cross-section; a pyramid does not."),
        t("$\\therefore$ The answer is D."),
      ],
    }],
  },

  {
    id: "q22",
    letter: "D",
    boxes: [{
      steps: [
        t("A. $PQ$ lies on a vertical grid line, so $PQ$ is vertical. True."),
        t("B. $QT$ and $RS$ follow the same grid direction, so $QT \\parallel RS$. True."),
        t("C. $PQ$ is vertical and $QR$ lies on the other axis, so $\\angle PQR = 90^\\circ$ in the solid. True."),
        t("D. $PQ$ and $RS$ are the same length on the grid, so $PQ > RS$ is false."),
        t("$\\therefore$ The answer is D."),
      ],
    }],
  },

  {
    id: "q23",
    letter: "A",
    boxes: [{
      steps: [
        t("I. A hexahedron has $6$ faces, by definition. True."),
        t("II. A cube has $12$ edges; a pentagonal pyramid has $10$. Not all the same. False."),
        t("III. A triangular bipyramid has $6$ faces and only $5$ vertices. False."),
        t("I only."),
        t("$\\therefore$ The answer is A."),
      ],
    }],
  },
];

// Short answers: one vertical stack under the question number, clear of the figure.
const UNDER = {
  q1: [32, 656],
  q2: [32, 112],
  q3: [32, 136],
  q7: [32, 326],
  q13: [32, 108],
  q14: [32, 300],
  q15: [32, 718],
};
// A fixed clear spot when the gutter under the number would cover options or a figure.
const SIDE = {
  q4: [492, 384],
  q5: [32, 616],
  q6: [436, 248],
  q8: [20, 506],
  q9: [430, 774],
  q10: [32, 184],
  q11: [408, 500],
  q12: [416, 746],
  q16: [420, 108],
  q17: [422, 314],
  q18: [400, 500],
  q19: [32, 762],
  q20: [508, 168],
  q21: [448, 300],
  q22: [422, 516],
  q23: [500, 756],
};
const ROWS2 = new Set(["q4", "q6", "q9", "q11", "q12", "q16", "q17", "q18", "q19", "q22", "q23"]);
const PACK = new Set(["q4", "q5", "q6", "q7", "q8", "q9", "q10", "q11", "q12", "q15", "q16", "q17", "q21", "q22"]);
const SCALE = { q6: 0.9, q8: 0.84, q9: 0.9, q11: 0.92 };

for (const s of SOLUTIONS) {
  if (UNDER[s.id]) {
    s.ctlAt = UNDER[s.id];
    s.ctlRows = 4;
  } else if (SIDE[s.id]) {
    s.ctlAt = SIDE[s.id];
    s.ctlRows = ROWS2.has(s.id) ? 2 : 4;
  } else {
    s.ctlAt ??= "auto";
  }
  if (PACK.has(s.id)) s.pack = true;
  if (SCALE[s.id]) s.scale = SCALE[s.id];
}

// --- JM05 uniform left-side button stacks ---
const _CTL = {
  "q1": [8, 787, 2, 0.75],
  "q2": [8, 100, 4, 0.75],
  "q3": [8, 220, 4, 0.75],
  "q4": [8, 372, 4, 0.75],
  "q5": [8, 604, 4, 0.75],
  "q6": [8, 128, 4, 0.75],
  "q7": [182, 318, 4, 0.75],
  "q8": [8, 512, 4, 0.75],
  "q9": [8, 662, 4, 0.75],
  "q10": [8, 172, 4, 0.75],
  "q11": [8, 400, 4, 0.75],
  "q12": [8, 672, 4, 0.75],
  "q13": [8, 96, 4, 0.75],
  "q14": [8, 294, 4, 0.75],
  "q15": [8, 708, 4, 0.75],
  "q16": [8, 94, 4, 0.75],
  "q17": [8, 312, 4, 0.75],
  "q18": [8, 492, 4, 0.75],
  "q19": [8, 608, 4, 0.75],
  "q20": [198, 164, 4, 0.75],
  "q21": [8, 294, 4, 0.75],
  "q22": [8, 528, 4, 0.75],
  "q23": [8, 744, 2, 0.75],
};
for (const s of SOLUTIONS) {
  const c = _CTL[s.id];
  if (!c) continue;
  s.ctlAt = [c[0], c[1]];
  s.ctlRows = c[2];
  s.ctlScale = c[3];
  if (["q4", "q15", "q16", "q18", "q19", "q20", "q21", "q22"].includes(s.id)) s.pack = true;
}
