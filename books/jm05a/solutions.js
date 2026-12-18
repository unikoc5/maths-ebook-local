/**
 * Worked solutions for JM05 (A) Intro. to Geometry, following the teacher's ANS.
 * Field reference: docs/02-book-format.md. House style: docs/03-authoring-style.md.
 */

import { m, t, h, note, table, pin } from "../../engine/authoring.js";

export const SOLUTIONS = [
  {
    // Parts (a)(b)(c) are printed over the figures; avoid h("(a)") so boxes
    // stay in the blank strip under the figures instead of under the labels.
    id: "q1",
    boxes: [{
      steps: [
        t("(a) Line segments: $AB$, $AC$, $AD$, $AE$, $BC$, $CD$, $DE$."),
        t("Marked angles: $\\angle CAD$, $\\angle B$ (or $\\angle ABC$)."),
        t("(b) Line segments: $PQ$, $QR$, $QS$, $PS$, $RS$, $PR$."),
        t("Marked angles: $\\angle P$ (or $\\angle QPR$), $\\angle QSR$."),
        t("(c) Line segments: $AB$, $AC$, $AD$, $BC$, $BD$, $BE$, $EC$, $CD$."),
        t("Marked angles: $\\angle BEC$, $\\angle ECD$."),
      ],
    }],
  },

  {
    id: "q2",
    boxes: [{
      steps: [
        t("(a) Parallel: $AB // DC$, $AD // BC$, $AE // FC$. Perpendicular: $AE \\perp AD$, $AE \\perp BC$, $FC \\perp AD$, $FC \\perp BC$."),
        t("(b) $AD // BC$, $BA // CD$ and $EA // CF$"),
        t("(c) $AE \\perp BC$, $CF \\perp BC$, $AE \\perp AD$ and $CF \\perp AD$"),
      ],
    }],
  },

  {
    id: "q3",
    boxes: [{
      steps: [
        t("(a) Mark $AF // BE // CD$ and $BC // ED$."),
        t("(b) $AF // BE$, $BE // CD$, $AF // CD$ and $BC // ED$"),
      ],
    }],
  },

  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        pin(72, 118, 210, 134, "obtuse angle"),
        pin(265, 118, 403, 134, "reflex angle"),
        pin(72, 154, 210, 170, "right angle"),
        pin(265, 154, 403, 170, "acute angle"),
      ],
    }],
  },

  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        pin(85, 265, 397, 281, "Acute angle"),
        pin(85, 306, 397, 322, "Reflex angle or round angle"),
        pin(85, 347, 397, 363, "Acute angle, obtuse angle or right angle"),
        pin(85, 389, 397, 405, "Straight angle"),
        pin(85, 430, 397, 446, "Right angle or reflex angle"),
        pin(85, 472, 397, 488, "Obtuse angle"),
        pin(85, 513, 397, 529, "Reflex angle"),
      ],
    }],
  },

  {
    id: "q6",
    boxes: [{
      steps: [
        m("1\\dfrac{1}{5} \\times 90^\\circ = 108^\\circ"),
        m("\\dfrac{4}{15} \\times 360^\\circ = 96^\\circ"),
        m("\\dfrac{2}{3} \\times 180^\\circ = 120^\\circ"),
        t("$\\therefore$ $\\dfrac{4}{15}$ round angles $< 1\\dfrac{1}{5}$ right angles $< \\dfrac{2}{3}$ straight angles."),
      ],
    }],
  },

  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        pin(120, 716, 168, 730, "$\\tfrac{1}{4}$"),
        pin(127, 752, 175, 766, "$\\tfrac{7}{2}$"),
      ],
    }],
  },

  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        pin(207, 80, 357, 96, "$540^\\circ$"),
        pin(207, 110, 357, 126, "$630^\\circ$"),
      ],
    }],
  },

  {
    id: "q9",
    boxes: [{
      steps: [
        m("\\dfrac{3}{8}\\text{ of a round angle} = \\dfrac{3}{8} \\times 360^\\circ"),
        m("= \\underline{\\underline{135^\\circ}}"),
        t("It is an obtuse angle."),
      ],
    }],
  },

  {
    id: "q10",
    boxes: [{
      steps: [
        m("\\because \\dfrac{140^\\circ}{360^\\circ} = \\dfrac{7}{18}"),
        t("$\\therefore$ $140^\\circ$ is $\\dfrac{7}{18}$ of a round angle."),
      ],
    }],
  },

  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        table({ pin: true, at: { xs: [104.0, 223.5], ys: [384.5, 421.1, 457.5] }, rows: [["$180^\\circ$"], ["Straight angle"]] }),
        table({ pin: true, at: { xs: [223.5, 343.3], ys: [384.5, 421.1, 457.5] }, rows: [["$150^\\circ$"], ["Obtuse angle"]] }),
        table({ pin: true, at: { xs: [343.3, 463.2], ys: [384.5, 421.1, 457.5] }, rows: [["$90^\\circ$"], ["Right angle"]] }),
        table({ pin: true, at: { xs: [463.2, 583.0], ys: [384.5, 421.1, 457.5] }, rows: [["$270^\\circ$"], ["Reflex angle"]] }),
      ],
    }],
  },

  {
    id: "q12",
    boxes: [
      {
        steps: [
          h("(a)"),
          m("\\angle AOB + \\angle COD = 42^\\circ + 48^\\circ = 90^\\circ"),
          t("$\\therefore$ $\\angle AOB$ and $\\angle COD$ are complementary angles."),
        ],
      },
      {
        steps: [
          h("(b)"),
          m("\\angle AOE + \\angle COD = 180^\\circ"),
          m("\\angle AOE + 48^\\circ = 180^\\circ"),
          m("\\angle AOE = 180^\\circ - 48^\\circ = \\underline{132^\\circ}"),
        ],
      },
    ],
  },

  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        pin(69, 368, 189, 384, "acute angle"),
        pin(238, 368, 358, 384, "acute angle"),
        pin(69, 404, 189, 420, "obtuse angle"),
        pin(238, 404, 358, 420, "right angle"),
        pin(69, 440, 189, 456, "reflex angle"),
      ],
    }],
  },

  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        pin(80, 636, 200, 656, "$\\triangle EFG$"),
        pin(248, 636, 368, 656, "$\\triangle ABC$"),
        pin(416, 636, 536, 656, "$\\triangle IJK$"),
        pin(80, 690, 200, 710, "$\\triangle IJK$"),
        pin(248, 690, 368, 710, "$\\triangle ABC$"),
        pin(416, 690, 536, 710, "$\\triangle EFG$"),
      ],
    }],
  },

  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        pin(60, 258, 196, 274, "(a)(i) $\\triangle OPQ$", { left: true }),
        pin(199, 258, 316, 274, "(ii) $\\triangle LMN$, $\\triangle OPQ$", { left: true }),
        pin(319, 258, 470, 274, "(iii) $\\triangle ABC$, $\\triangle DEF$", { left: true }),
        pin(60, 282, 196, 298, "(b)(i) $\\triangle LMN$, $\\triangle OPQ$", { left: true }),
        pin(199, 282, 316, 298, "(ii) $\\triangle DEF$", { left: true }),
        pin(319, 282, 470, 298, "(iii) $\\triangle ABC$", { left: true }),
      ],
    }],
  },

  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        pin(347, 658, 479, 675, "B, C, D"),
        pin(347, 685, 479, 702, "A, E, F"),
      ],
    }],
  },

  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        pin(378, 165, 510, 181, "A, D"),
        pin(378, 192, 510, 208, "A, B, D"),
        pin(378, 219, 510, 235, "A, D"),
      ],
    }],
  },

  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        pin(182, 416, 284, 433, "I, III and IV"),
        pin(438, 416, 564, 433, "I, II and III"),
        pin(204, 443, 288, 460, "I, III and IV"),
        pin(422, 443, 542, 460, "I and III"),
      ],
    }],
  },

  {
    id: "q19",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("The polygon has 2 diagonals."),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("The polygon has 5 diagonals."),
        ],
      },
    ],
  },

  {
    id: "q20",
    ctlAt: [318, 698],
    ctlRows: 3,
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Draw diagonals $AC$ and $AD$ from vertex $A$."),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("$\\triangle ABC$, $\\triangle ACD$ and $\\triangle ADE$"),
        ],
      },
      {
        steps: [
          h("(c)"),
          t("$ABCD$, $ACDE$"),
        ],
      },
    ],
  },

  {
    id: "q21",
    boxes: [{
      steps: [
        m("\\text{The required angle} = 360^\\circ \\times \\dfrac{45}{60}"),
        m("= 270^\\circ"),
        t("$\\therefore$ The minute hand of the clock rotates $\\underline{270^\\circ}$."),
      ],
    }],
  },

  {
    id: "q22",
    boxes: [{
      steps: [
        m("\\text{The required angle} = 360^\\circ \\times \\dfrac{1}{12} \\times \\dfrac{30}{60}"),
        m("= \\underline{\\underline{15^\\circ}}"),
      ],
    }],
  },

  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        pin(253, 388, 385, 404, "$\\triangle ABE$, $\\triangle CDE$"),
        pin(253, 415, 385, 432, "$\\triangle BCE$, $\\triangle BCF$"),
        pin(253, 442, 385, 458, "$\\triangle BEF$"),
      ],
    }],
  },

  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        pin(196, 524, 386, 540, "$\\triangle ABC$, $\\triangle ACD$"),
        pin(196, 551, 386, 567, "$\\triangle ABC$, $\\triangle ACD$, $\\triangle CEF$"),
        pin(196, 578, 386, 594, "$\\triangle ACF$, $\\triangle ADF$, $\\triangle ACE$"),
      ],
    }],
  },

  {
    id: "q25",
    boxes: [
      {
        steps: [
          h("(a)"),
          m("\\angle AOB = \\text{reflex }\\angle AOC - \\angle BOC"),
          m("= 204^\\circ - 122^\\circ"),
          m("= \\underline{\\underline{82^\\circ}}"),
        ],
      },
      {
        steps: [
          h("(b)"),
          m("\\angle AOB + \\angle COD = 82^\\circ + 98^\\circ"),
          m("= 180^\\circ"),
          t("$\\therefore$ $\\angle AOB$ and $\\angle COD$ are supplementary angles."),
        ],
      },
    ],
  },

  {
    // Printed stem matches Q25, but the figure/ANS give a different working.
    // Solutions follow the teacher's red boxes on the figure.
    id: "q26",
    boxes: [
      {
        steps: [
          h("(a)"),
          m("\\angle COD = \\angle COE - \\angle DOE"),
          m("= 86^\\circ - 20^\\circ"),
          m("= \\underline{\\underline{66^\\circ}}"),
        ],
      },
      {
        steps: [
          h("(b)"),
          m("\\angle AOB + \\angle COD = 24^\\circ + 66^\\circ"),
          m("= 90^\\circ"),
          t("$\\therefore$ $\\angle AOB$ and $\\angle COD$ are complementary angles."),
        ],
      },
    ],
  },

  {
    id: "q27",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Let $n$ be the number of sides of the regular polygon."),
          t("$\\because$ All interior angles of a regular polygon are equal."),
          m("\\therefore n \\times 108^\\circ = 540^\\circ"),
          m("n = \\dfrac{540^\\circ}{108^\\circ} = 5"),
          t("$\\therefore$ The polygon is a pentagon (or 5-sided polygon)."),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("From (a), the polygon is a regular 5-sided polygon."),
          t("$\\because$ All sides of a regular polygon are equal."),
          m("\\therefore \\text{Perimeter of the polygon} = 5 \\times 7\\text{ cm}"),
          m("= \\underline{\\underline{35\\text{ cm}}}"),
        ],
      },
    ],
  },

  {
    id: "q28",
    boxes: [{
      steps: [
        m("\\text{Length of a side of the square }CDFG = \\dfrac{64}{4}\\text{ cm}"),
        m("= 16\\text{ cm}"),
        m("\\text{Perimeter of the pentagon }ABCDE = 16 \\times 5\\text{ cm}"),
        m("= \\underline{\\underline{80\\text{ cm}}}"),
      ],
    }],
  },

  {
    id: "q29",
    boxes: [{
      steps: [
        m("\\text{Length of a side of each square} = \\dfrac{48}{4}\\text{ cm}"),
        m("= 12\\text{ cm}"),
        m("\\text{Perimeter of the octagon} = 12 \\times 8\\text{ cm}"),
        m("= \\underline{\\underline{96\\text{ cm}}}"),
      ],
    }],
  },

  {
    id: "q30",
    boxes: [
      {
        steps: [
          h("(a)"),
          m("\\text{Length of a side of }STUVW = \\dfrac{120}{5}\\text{ cm} = 24\\text{ cm}"),
          m("\\text{Perimeter of }PQRSWX = 24 \\times 6\\text{ cm} = \\underline{144\\text{ cm}}"),
        ],
      },
      {
        steps: [
          h("(b)"),
          m("\\text{Size of each interior angle of }PQRSWX = \\dfrac{720^\\circ}{6} = 120^\\circ"),
          note("$\\angle RSW = 120^\\circ$"),
          m("\\text{Size of each interior angle of }STUVW = \\dfrac{540^\\circ}{5} = 108^\\circ"),
          note("$\\angle WST = 108^\\circ$"),
          m("\\text{Reflex }\\angle RST = \\angle RSW + \\angle WST"),
          m("= 120^\\circ + 108^\\circ = \\underline{228^\\circ}"),
        ],
      },
    ],
  },

  {
    id: "q31",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("$\\because$ $OA$, $OB$ and $OC$ are radii of the circle."),
          m("\\therefore OA = OB = OC"),
          t("In $\\triangle AOC$,"),
          t("$\\because$ $OA = AC = OC$,"),
          t("$\\therefore$ $\\triangle AOC$ is an equilateral triangle."),
          t("In $\\triangle OBC$,"),
          t("$\\because$ $OB = OC$,"),
          t("$\\therefore$ $\\triangle OBC$ is an isosceles triangle."),
          t("In $\\triangle ABC$,"),
          t("$\\therefore$ $\\triangle ABC$ is a scalene triangle."),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("$\\because$ $\\triangle AOC$ is an equilateral triangle,"),
          m("\\therefore OA = \\dfrac{12}{3}\\text{ cm} = 4\\text{ cm}"),
          m("\\text{Diameter} = 2 \\times 4\\text{ cm} = \\underline{8\\text{ cm}}"),
        ],
      },
    ],
  },

  {
    id: "q32",
    boxes: [
      {
        steps: [
          h("(a)(i)"),
          t("The minute hand of a clock turns $360^\\circ$ in 60 minutes."),
          m("\\therefore \\text{The minute hand turns }\\dfrac{360^\\circ}{60} = \\underline{6^\\circ}\\text{ in 1 minute.}"),
          h("(a)(ii)"),
          t("The hour hand of a clock turns $360^\\circ$ in 12 hours."),
          m("\\therefore \\text{The hour hand turns }\\dfrac{360^\\circ}{12} = 30^\\circ\\text{ in 1 hour.}"),
          m("\\therefore \\text{The hour hand turns }\\dfrac{30^\\circ}{60} = \\underline{0.5^\\circ}\\text{ in 1 minute.}"),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("At 11:00 a.m., the angle between the hour hand and the minute hand $= \\dfrac{360^\\circ}{12} = 30^\\circ$."),
          t("Case 1:"),
          m("90^\\circ - 30^\\circ = 6x - 0.5x"),
          m("60 = 5.5x"),
          m("x = \\dfrac{60}{5.5} = \\dfrac{120}{11}"),
          t("Case 2:"),
          m("270^\\circ - 30^\\circ = 6x - 0.5x"),
          m("240 = 5.5x"),
          m("x = \\dfrac{240}{5.5} = \\dfrac{480}{11}"),
          t("$\\therefore$ The two possible values of $x$ are $\\underline{\\dfrac{120}{11}}$ and $\\underline{\\dfrac{480}{11}}$."),
        ],
      },
    ],
  },
];

// Every answer's buttons go on the nearest blank paper.
for (const s of SOLUTIONS) s.ctlAt ??= "auto";

// --- JM05 uniform left-side button stacks ---
const _CTL = {
  "q1": [8, 680, 4, 0.75],
  "q2": [8, 206, 4, 0.75],
  "q3": [8, 333, 4, 0.75],
  "q4": [8, 116, 4, 0.75],
  "q5": [8, 263, 5, 0.75],
  "q6": [8, 600, 5, 0.75],
  "q7": [8, 712, 4, 0.75],
  "q8": [8, 78, 4, 0.75],
  "q9": [8, 194, 4, 0.75],
  "q10": [242, 258, 4, 0.75],
  "q11": [8, 384, 5, 0.75],
  "q12": [8, 548, 5, 0.75],
  "q13": [8, 366, 4, 0.75],
  "q14": [8, 634, 4, 0.75],
  "q15": [8, 256, 4, 0.75],
  "q16": [321, 656, 4, 0.75],
  "q17": [352, 163, 4, 0.75],
  "q18": [8, 414, 4, 0.75],
  "q19": [8, 605, 2, 0.75],
  "q20": [8, 729, 3, 0.75],
  "q21": [8, 137, 4, 0.75],
  "q22": [8, 263, 3, 0.75],
  "q23": [213, 386, 5, 0.75],
  "q24": [8, 522, 5, 0.75],
  "q25": [8, 695, 4, 0.75],
  "q26": [8, 146, 4, 0.75],
  "q27": [8, 348, 4, 0.75],
  "q28": [8, 516, 5, 0.75],
  "q29": [8, 676, 4, 0.75],
  "q30": [8, 154, 5, 0.75],
  "q31": [8, 334, 5, 0.75],
  "q32": [8, 569, 5, 0.75],
};
for (const s of SOLUTIONS) {
  const c = _CTL[s.id];
  if (!c) continue;
  s.ctlAt = [c[0], c[1]];
  s.ctlRows = c[2];
  s.ctlScale = c[3];
  if (["q25", "q27"].includes(s.id)) s.pack = true;
}
