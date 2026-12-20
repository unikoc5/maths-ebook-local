/**
 * Worked solutions for S1 JM00 (A) Basic Computation.
 * Verified against QUE + ANS PDFs (all 25 questions).
 * ANS PDF fixes:
 *   - Q2: ANS mislabeled "(ii)" as "(b)" — corrected to "(ii)".
 *   - Q8(b): ANS line 2 wrote "15/22 × 25/11 × 9/8" (forgot to flip divisors) — corrected to "15/22 × 11/25 × 8/9 = 4/15".
 * Diamonds (9): q1, q3, q11, q12, q19, q20, q21, q24 (green ◆) + q25 (blue ◇ Challenge).
 * Manim guides (4): q11, q12, q21, q25.
 */

import { m, t, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;

export const SOLUTIONS = [
  /* ── PAGE 2 ── */
  {
    id: "q1",
    boxes: [
      {
        bare: true,
        at: [60, 218, 345, 336],
        steps: [
          m(`${P("(a)")}\\text{Proper fraction: } \\dfrac{1}{3}`),
          m(`${Ph("(a)")}\\text{Improper fraction: } \\dfrac{7}{6}`),
          m(`${Ph("(a)")}\\text{Mixed number: } 2\\dfrac{3}{7}`),
          m(`${Ph("(a)")}\\text{Whole numbers: } 2,\\; 7,\\; 8`),
        ],
      },
      {
        bare: true,
        at: [355, 218, 558, 310],
        steps: [
          m(`${P("(b)(i)")} ${uu(`2,\\; 7`)}`),
          m(`${P("(b)(ii)")} ${uu(`2,\\; 8`)}`),
        ],
      },
    ],
  },
  {
    id: "q2",
    boxes: [
      {
        bare: true,
        at: [60, 416, 300, 514],
        steps: [
          m(`${P("(i)")}\\text{L.C.M.}(3, 5, 7) = 3 \\times 5 \\times 7 = 105`),
          m(`\\dfrac{1}{3} = \\dfrac{35}{105},\\; \\dfrac{2}{5} = \\dfrac{42}{105},\\; \\dfrac{3}{7} = \\dfrac{45}{105}`),
          m(`\\therefore\\; ${uu(`\\dfrac{1}{3},\\; \\dfrac{2}{5},\\; \\dfrac{3}{7}`)}`),
        ],
      },
      {
        bare: true,
        at: [308, 416, 558, 514],
        steps: [
          m(`${P("(ii)")}\\text{L.C.M.}(2, 9, 17) = 2 \\times 9 \\times 17 = 306`),
          m(`\\dfrac{2}{17} = \\dfrac{36}{306},\\; \\dfrac{1}{2} = \\dfrac{153}{306},\\; \\dfrac{5}{9} = \\dfrac{170}{306}`),
          m(`\\therefore\\; ${uu(`\\dfrac{5}{9},\\; \\dfrac{1}{2},\\; \\dfrac{2}{17}`)}`),
        ],
      },
    ],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 1,\\; 2,\\; 3`),
        m(`${Ph("(a)")} 1 + 2 + 3 = ${uu(`6`)}`),
        m(`${P("(b)")} 11,\\; 13,\\; 17`),
        m(`${Ph("(b)")} 11 + 13 + 17 = ${uu(`41`)}`),
      ],
    }],
  },
  {
    id: "q4",
    boxes: [
      {
        bare: true,
        at: [60, 712, 326, 800],
        steps: [
          m(`${P("(a)")}\\text{Candy gets } 1 - \\dfrac{5}{12} - \\dfrac{1}{4}`),
          m(`= 1 - \\dfrac{5}{12} - \\dfrac{3}{12} = \\dfrac{4}{12} = ${uu(`\\dfrac{1}{3}`)}`),
        ],
      },
      {
        bare: true,
        at: [338, 712, 558, 800],
        steps: [
          m(`${P("(b)")}\\text{Tom: } \\$6000 \\times \\dfrac{5}{12} = ${uu(`\\$2500`)}`),
          m(`${Ph("(b)")}\\text{Jerry: } \\$6000 \\times \\dfrac{1}{4} = ${uu(`\\$1500`)}`),
          m(`${Ph("(b)")}\\text{Candy: } \\$6000 \\times \\dfrac{1}{3} = ${uu(`\\$2000`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        pin(378, 92, 514, 108, `$7 \\times 3 = 21$`, { left: true }),
        pin(378, 119, 514, 135, `$8 - 4 = 4$`, { left: true }),
        pin(378, 146, 514, 162, `$25 \\div 5 = 5$`, { left: true }),
        pin(378, 173, 514, 189, `$6 \\times 19 = 114$`, { left: true }),
        pin(378, 200, 514, 216, `$3 \\times 13 - 17 = 22$`, { left: true }),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 117 \\div 3 + 25 = 39 + 25 = ${uu(`64`)}`),
        m(`${P("(b)")} (20 - 16) \\times 2 = 4 \\times 2 = ${uu(`8`)}`),
      ],
    }],
  },
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Total amount} = \\$(7.6 \\times 15 + 3.5 \\times 9)`),
        m(`= \\$(114 + 31.5)`),
        m(`= ${uu(`\\$145.5`)}`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [
      {
        bare: true,
        at: [60, 672, 286, 796],
        steps: [
          m(`= \\dfrac{24}{20} - \\dfrac{9}{20} + \\dfrac{14}{20}`),
          m(`= \\dfrac{15}{20} + \\dfrac{14}{20}`),
          m(`= ${uu(`\\dfrac{29}{20}`)}`),
        ],
      },
      {
        bare: true,
        at: [318, 672, 558, 796],
        steps: [
          m(`= \\dfrac{15}{22} \\div \\dfrac{25}{11} \\div \\dfrac{9}{8}`),
          m(`= \\dfrac{15}{22} \\times \\dfrac{11}{25} \\times \\dfrac{8}{9}`),
          m(`= ${uu(`\\dfrac{4}{15}`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        pin(124, 160, 260, 177, `$2 \\times 5 \\times 5 = 2 \\times 5^2$`, { left: true }),
        pin(124, 187, 260, 204, `$3 \\times 5 \\times 5 = 3 \\times 5^2$`, { left: true }),
        pin(167, 214, 268, 231, `$5^2 = 25$`, { left: true }),
        pin(336, 157, 492, 174, `$2^3 \\times 3^2$`, { left: true }),
        pin(344, 184, 492, 201, `$2^2 \\times 3^3$`, { left: true }),
        pin(380, 211, 500, 228, `$2^2 \\times 3^2 = 36$`, { left: true }),
      ],
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        pin(104, 350, 224, 366, `$= 3 \\times 5$`, { left: true }),
        pin(104, 377, 224, 393, `$= 3 \\times 7$`, { left: true }),
        pin(168, 404, 286, 420, `$3 \\times 5 \\times 7 = 105$`, { left: true }),
        pin(333, 348, 480, 365, `$2 \\times 5 \\times 7$`, { left: true }),
        pin(341, 375, 480, 392, `$3 \\times 5 \\times 7$`, { left: true }),
        pin(382, 402, 534, 419, `$2 \\times 3 \\times 5 \\times 7 = 210$`, { left: true }),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 108 = 2^2 \\times 3^3,\\qquad 144 = 2^4 \\times 3^2`),
        m(`${Ph("(a)")}\\text{H.C.F.} = 2^2 \\times 3^2 = 36 \\implies \\text{interval} = ${uu(`36\\text{ m}`)}`),
        m(`${P("(b)")}\\text{Trees} = \\dfrac{2(108 + 144)}{36} = 2(3 + 4) = ${uu(`14`)}`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`\\text{Books evenly shared: } 50 - 8 = 42,\\quad 57 - 1 = 56`),
        m(`42 = 2 \\times 3 \\times 7,\\qquad 56 = 2^3 \\times 7`),
        m(`\\text{H.C.F.}(42, 56) = 2 \\times 7 = 14`),
        m(`\\therefore\\; \\text{Maximum number of children} = ${uu(`14`)}`),
      ],
    }],
  },

  /* ── PAGE 6 (Level 2) ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\left(2 - \\dfrac{3}{5}\\right) \\div \\left(1\\dfrac{3}{10} + 5\\right)`),
        m(`= 1\\dfrac{2}{5} \\div 6\\dfrac{3}{10}`),
        m(`= \\dfrac{7}{5} \\times \\dfrac{10}{63} = ${uu(`\\dfrac{2}{9}`)}`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\left(2\\dfrac{12}{15} - \\dfrac{4}{15}\\right) \\div 2\\dfrac{3}{8}`),
        m(`= 2\\dfrac{8}{15} \\div 2\\dfrac{3}{8}`),
        m(`= \\dfrac{38}{15} \\times \\dfrac{8}{19} = ${uu(`\\dfrac{16}{15}`)}`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\left(5 - 1\\dfrac{2}{3}\\right) \\div \\dfrac{3}{30}`),
        m(`= 3\\dfrac{1}{3} \\div \\dfrac{3}{30} = \\dfrac{10}{3} \\times \\dfrac{30}{3}`),
        m(`= \\dfrac{100}{3} = ${uu(`33\\dfrac{1}{3}`)}`),
      ],
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\left(2 + \\dfrac{11}{4} \\times \\dfrac{1}{3}\\right) \\div \\left(1 + \\dfrac{1}{3} \\times \\dfrac{32}{11}\\right)`),
        m(`= 2\\dfrac{11}{12} \\div 1\\dfrac{32}{33}`),
        m(`= \\dfrac{35}{12} \\times \\dfrac{33}{65} = \\dfrac{77}{52} = ${uu(`1\\dfrac{25}{52}`)}`),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        m(`= 1 \\div \\left(2 - \\dfrac{5}{10}\\right)`),
        m(`= 1 \\div 1\\dfrac{1}{2} = 1 \\times \\dfrac{2}{3}`),
        m(`= ${uu(`\\dfrac{2}{3}`)}`),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\left(\\dfrac{8}{9} + 1\\right) \\div \\left(3 - \\dfrac{1}{3}\\right) + 1`),
        m(`= \\dfrac{17}{9} \\div \\dfrac{8}{3} + 1 = \\dfrac{17}{9} \\times \\dfrac{3}{8} + 1`),
        m(`= \\dfrac{17}{24} + 1 = ${uu(`1\\dfrac{17}{24}`)}`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q19",
    boxes: [
      {
        bare: true,
        at: [60, 118, 290, 240],
        steps: [
          m(`${P("(a)")} 54 = 2 \\times 3^3`),
          m(`${Ph("(a)")} 90 = 2 \\times 3^2 \\times 5`),
          m(`${Ph("(a)")} 126 = 2 \\times 3^2 \\times 7`),
          m(`\\therefore\\; \\text{H.C.F.} = 2 \\times 3^2 = ${uu(`18`)}`),
        ],
      },
      {
        bare: true,
        at: [308, 118, 558, 240],
        steps: [
          m(`${P("(b)")} 72 = 2^3 \\times 3^2`),
          m(`${Ph("(b)")} 96 = 2^5 \\times 3`),
          m(`${Ph("(b)")} 144 = 2^4 \\times 3^2`),
          m(`\\therefore\\; \\text{H.C.F.} = 2^3 \\times 3 = ${uu(`24`)}`),
        ],
      },
    ],
  },
  {
    id: "q20",
    boxes: [
      {
        bare: true,
        at: [60, 308, 290, 434],
        steps: [
          m(`${P("(a)")} 10 = 2 \\times 5`),
          m(`${Ph("(a)")} 20 = 2^2 \\times 5`),
          m(`${Ph("(a)")} 25 = 5^2`),
          m(`\\therefore\\; \\text{L.C.M.} = 2^2 \\times 5^2 = ${uu(`100`)}`),
        ],
      },
      {
        bare: true,
        at: [308, 308, 558, 434],
        steps: [
          m(`${P("(b)")} 27 = 3^3`),
          m(`${Ph("(b)")} 45 = 3^2 \\times 5`),
          m(`${Ph("(b)")} 54 = 2 \\times 3^3`),
          m(`\\therefore\\; \\text{L.C.M.} = 2 \\times 3^3 \\times 5 = ${uu(`270`)}`),
        ],
      },
    ],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        m(`12 = 2^2 \\times 3,\\quad 30 = 2 \\times 3 \\times 5,\\quad 36 = 2^2 \\times 3^2`),
        m(`\\text{L.C.M.} = 2^2 \\times 3^2 \\times 5 = 180\\text{ min} = 3\\text{ hours}`),
        m(`\\therefore\\; \\text{Next together at } ${uu(`\\text{11:00 a.m.}`)}`),
      ],
    }],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        m(`135 = 3^3 \\times 5,\\qquad 75 = 3 \\times 5^2`),
        m(`\\text{H.C.F.} = 3 \\times 5 = 15\\text{ cm}`),
        m(`\\text{Minimum squares} = \\dfrac{135}{15} \\times \\dfrac{75}{15} = 9 \\times 5 = ${uu(`45`)}`),
      ],
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 72 = 2^3 \\times 3^2,\\qquad 132 = 2^2 \\times 3 \\times 11`),
        m(`${Ph("(a)")}\\text{H.C.F.} = 2^2 \\times 3 = 12 \\implies \\text{at most } ${uu(`12\\text{ bags}`)}`),
        m(`${P("(b)")}\\text{Red: } \\dfrac{72}{12} = ${uu(`6`)},\\qquad \\text{Blue: } \\dfrac{132}{12} = ${uu(`11`)}`),
      ],
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        m(`${P("(a)")} 36 = 2^2 \\times 3^2,\\quad 84 = 2^2 \\times 3 \\times 7,\\quad 108 = 2^2 \\times 3^3`),
        m(`${Ph("(a)")}\\text{H.C.F.} = 2^2 \\times 3 = 12 \\implies \\text{max } ${uu(`12\\text{ boxes}`)}`),
        m(`${P("(b)")}\\text{Items per box} = (36 + 84 + 108) \\div 12 = 228 \\div 12 = 19`),
        m(`${Ph("(b)")}\\text{Total pens} = (25 - 19) \\times 12 = 6 \\times 12 = ${uu(`72`)}`),
      ],
    }],
  },
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        m(`= \\dfrac{1}{1 + \\dfrac{1}{1 + \\dfrac{1}{\\tfrac{3}{2}}}} = \\dfrac{1}{1 + \\dfrac{1}{1 + \\tfrac{2}{3}}}`),
        m(`= \\dfrac{1}{1 + \\dfrac{1}{\\tfrac{5}{3}}} = \\dfrac{1}{1 + \\dfrac{3}{5}} = \\dfrac{1}{\\tfrac{8}{5}} = ${uu(`\\dfrac{5}{8}`)}`),
      ],
    }],
  },
];

// Clean left-side button stacks below each question number (ctlScale 0.72).
// [x, y, rows, scale]
const UNDER = {
  // p2
  q1: [16, 100, 6, 0.72],
  q2: [16, 368, 4, 0.72],
  q3: [16, 544, 4, 0.72],
  q4: [16, 650, 4, 0.72],
  // p3
  q5: [16, 86, 4, 0.72],
  q6: [16, 256, 4, 0.72],
  q7: [16, 446, 4, 0.72],
  q8: [16, 628, 4, 0.72],
  // p5
  q9: [16, 100, 4, 0.72],
  q10: [16, 288, 4, 0.72],
  q11: [16, 468, 6, 0.72],
  q12: [16, 646, 6, 0.72],
  // p6 (2-col)
  q13: [14, 152, 4, 0.72], q14: [284, 154, 4, 0.72],
  q15: [14, 372, 4, 0.72], q16: [284, 396, 4, 0.72],
  q17: [14, 582, 4, 0.72], q18: [284, 592, 4, 0.72],
  // p7
  q19: [16, 82, 5, 0.72],
  q20: [16, 274, 5, 0.72],
  q21: [16, 464, 6, 0.72],
  q22: [16, 644, 4, 0.72],
  // p8
  q23: [16, 84, 4, 0.72],
  q24: [16, 302, 5, 0.72],
  q25: [16, 692, 5, 0.72],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
