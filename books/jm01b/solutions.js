/**
 * Worked solutions for JM01 (B) Directed Numbers, following the teacher's ANS.
 * Basic step buttons only: one column under the question number.
 */

import { t, pin } from "../../engine/authoring.js";

export const SOLUTIONS = [
  {
    id: "q1",
    boxes: [
      { steps: [
        t("$(+2)\\times(+4)$"),
        t("$= (+)(2\\times 4)$"),
        t("$= \\underline{8}$"),
      ] },
    ],
  },
  {
    id: "q2",
    boxes: [
      { steps: [
        t("$(-4)\\times(+5)$"),
        t("$= (-)(4\\times 5)$"),
        t("$= \\underline{-20}$"),
      ] },
    ],
  },
  {
    id: "q3",
    boxes: [
      { steps: [
        t("$(-18)\\times(+7)$"),
        t("$= (-)(18\\times 7)$"),
        t("$= \\underline{-126}$"),
      ] },
    ],
  },
  {
    id: "q4",
    boxes: [
      { steps: [
        t("$(-3)\\times(-3)$"),
        t("$= (+)(3\\times 3)$"),
        t("$= \\underline{9}$"),
      ] },
    ],
  },
  {
    id: "q5",
    boxes: [
      { steps: [
        t("$(-16)\\div(+4)$"),
        t("$= (-)(16\\div 4)$"),
        t("$= \\underline{-4}$"),
      ] },
    ],
  },
  {
    id: "q6",
    boxes: [
      { steps: [
        t("$(+126)\\div(-6)$"),
        t("$= (-)(126\\div 6)$"),
        t("$= \\underline{-21}$"),
      ] },
    ],
  },
  {
    id: "q7",
    boxes: [
      { steps: [
        t("$504 \\div (-14)$"),
        t("$= (-)(504\\div 14)$"),
        t("$= \\underline{-36}$"),
      ] },
    ],
  },
  {
    id: "q8",
    boxes: [
      { steps: [
        t("$(-924)\\div(-11)$"),
        t("$= (+)(924\\div 11)$"),
        t("$= \\underline{84}$"),
      ] },
    ],
  },
  {
    id: "q10",
    boxes: [
      { steps: [
        t("$32 \\div (-2) \\div 8$"),
        t("$= (-)(32\\div 2\\div 8)$"),
        t("$= \\underline{-2}$"),
      ] },
    ],
  },
  {
    id: "q9",
    boxes: [
      { steps: [
        t("$(-12)\\times(-4)\\times 2$"),
        t("$= (+)(12\\times 4\\times 2)$"),
        t("$= \\underline{96}$"),
      ] },
    ],
  },
  {
    id: "q11",
    boxes: [
      { steps: [
        t("$(-96)\\div(-4)\\div(-8)$"),
        t("$= (-)(96\\div 4\\div 8)$"),
        t("$= \\underline{-3}$"),
      ] },
    ],
  },
  {
    id: "q12",
    boxes: [
      { steps: [
        t("$546 \\div 7 \\div (-3)$"),
        t("$= (-)(546\\div 7\\div 3)$"),
        t("$= \\underline{-26}$"),
      ] },
    ],
  },
  {
    id: "q14",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{19}{8}\\times\\frac{20}{6}\\right)$"),
        t("$= -\\frac{95}{12}$"),
        t("$= \\underline{-7\\frac{11}{12}}$"),
      ] },
    ],
  },
  {
    id: "q13",
    boxes: [
      { steps: [
        t("$= (+)\\left(\\frac{2}{3}\\times\\frac{1}{6}\\right)$"),
        t("$= \\underline{\\frac{1}{9}}$"),
      ] },
    ],
  },
  {
    id: "q16",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{20}{3}\\div\\frac{56}{27}\\right)$"),
        t("$= (-)\\left(\\frac{20}{3}\\times\\frac{27}{56}\\right)$"),
        t("$= -\\frac{45}{14}$"),
        t("$= \\underline{-3\\frac{3}{14}}$"),
      ] },
    ],
  },
  {
    id: "q15",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{2}{3}\\div\\frac{5}{6}\\right)$"),
        t("$= (-)\\left(\\frac{2}{3}\\times\\frac{6}{5}\\right)$"),
        t("$= \\underline{-\\frac{4}{5}}$"),
      ] },
    ],
  },
  {
    id: "q17",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{6}{7}\\times\\frac{1}{3}\\div\\frac{1}{2}\\right)$"),
        t("$= (-)\\left(\\frac{2}{7}\\times 2\\right)$"),
        t("$= \\underline{-\\frac{4}{7}}$"),
      ] },
    ],
  },
  {
    id: "q18",
    boxes: [
      { steps: [
        t("$= (-)\\left[\\frac{9}{2}\\div\\left(\\frac{1}{4}\\times\\frac{29}{10}\\right)\\right]$"),
        t("$= (-)\\left(\\frac{9}{2}\\times\\frac{40}{29}\\right)$"),
        t("$= -\\frac{180}{29}$"),
        t("$= \\underline{-6\\frac{6}{29}}$"),
      ] },
    ],
  },
  {
    id: "q19",
    boxes: [
      { steps: [
        t("$= (-)(18.4 \\div 2.3 \\times 2.5)$"),
        t("$= \\underline{-20}$"),
      ] },
    ],
  },
  {
    id: "q20",
    boxes: [
      { steps: [
        t("$= (+)(0.8 \\times 33.3 \\div 2.4)$"),
        t("$= \\underline{11.1}$"),
      ] },
    ],
  },
  {
    id: "q22",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{33}{10}\\div\\frac{3}{8}\\right)$"),
        t("$= (-)\\left(\\frac{33}{10}\\times\\frac{8}{3}\\right)$"),
        t("$= -\\frac{44}{5}$"),
        t("$= \\underline{-8\\frac{4}{5}}$"),
      ] },
    ],
  },
  {
    id: "q21",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{1}{3}\\times\\frac{39}{10}\\right)$"),
        t("$= -\\frac{13}{10}$"),
        t("$= \\underline{-1\\frac{3}{10}}$"),
      ] },
    ],
  },
  {
    id: "q23",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{7}{10}\\times\\frac{2}{7}\\div\\frac{20}{49}\\right)$"),
        t("$= (-)\\left(\\frac{1}{5}\\times\\frac{49}{20}\\right)$"),
        t("$= \\underline{-\\frac{49}{100}}$"),
      ] },
    ],
  },
  {
    id: "q24",
    boxes: [
      { steps: [
        t("$= (+)\\left(\\frac{5}{6}\\div\\frac{2}{3}\\times\\frac{48}{100}\\right)$"),
        t("$= (+)\\left(\\frac{5}{6}\\times\\frac{3}{2}\\times\\frac{12}{25}\\right)$"),
        t("$= \\underline{\\frac{3}{5}}$"),
      ] },
    ],
  },
  {
    id: "q26",
    boxes: [
      { steps: [
        t("$= (-)\\left(6\\frac{7}{9} \\div 1.35 \\times 1\\frac{1}{8}\\right)$"),
        t("$= (-)\\left(\\frac{61}{9}\\times\\frac{20}{27}\\times\\frac{9}{8}\\right)$"),
        t("$= -\\frac{305}{54}$"),
        t("$= \\underline{-5\\frac{35}{54}}$"),
      ] },
    ],
  },
  {
    id: "q25",
    boxes: [
      { steps: [
        t("$= (-)\\left(3.3 \\div 1\\frac{3}{8} \\times 1.4\\right)$"),
        t("$= (-)\\left(\\frac{33}{10}\\times\\frac{8}{11}\\times\\frac{7}{5}\\right)$"),
        t("$= -\\frac{84}{25}$"),
        t("$= \\underline{-3\\frac{9}{25}}$"),
      ] },
    ],
  },
  {
    id: "q27",
    boxes: [
      { steps: [
        t("$(+4)\\times 22 + (-1.5)\\times 45$"),
        t("$= 88 + (-67.5)$"),
        t("$= 20.5$"),
        t("He earned $\\underline{\\$20.5}$."),
      ] },
    ],
  },
  {
    id: "q28",
    boxes: [
      { left: 40, w: 230, steps: [
          t("(a) Alfred"),
          t("$= (+5)\\times 6 + (+2)\\times 2 + (-1)\\times 2$"),
          t("$= 30 + 4 - 2$"),
          t("$= \\underline{32}$"),
        ] },
      { left: 300, w: 230, steps: [
          t("(b) Becky"),
          t("$= (+5)\\times 4 + (+2)\\times 5 + (-1)\\times 1$"),
          t("$= 20 + 10 - 1$"),
          t("$= 29$"),
          t("$32 > 29$, so Alfred gets a higher total."),
        ] },
    ],
  },
  {
    id: "q29",
    boxes: [
      { left: 41, w: 242, steps: [
          t("(a) Blank or wrong $= 25 - 18$"),
          t("$= 7$"),
          t("Marks $= 3\\times 18 + (-2)\\times 7$"),
          t("$= 54 - 14$"),
          t("$= \\underline{40}$"),
        ] },
      { left: 288, w: 290, steps: [
          t("(b) One more correct: $3\\times 19 + (-2)\\times 6$"),
          t("$= 57 - 12$"),
          t("$= 45$"),
          t("Joan's claim is agreed."),
        ] },
    ],
  },
  {
    id: "q31",
    boxes: [
      { steps: [
        t("$= 3 - [(-2)\\times(-5)] + (-1)$"),
        t("$= 3 - 10 - 1$"),
        t("$= \\underline{-8}$"),
      ] },
    ],
  },
  {
    id: "q30",
    boxes: [
      { steps: [
        t("$= [1 - (2 - 3)] \\times (-4) - 5$"),
        t("$= (1 - (-1)) \\times (-4) - 5$"),
        t("$= (-)(2 \\times 4) - 5 = \\underline{-13}$"),
      ] },
    ],
  },
  {
    id: "q33",
    boxes: [
      { steps: [
        t("$= (+)(121 \\div 11)$"),
        t("$+ (-)(7.5 \\div 5)$"),
        t("$= 11 - 1.5$"),
        t("$= \\underline{9.5}$"),
      ] },
    ],
  },
  {
    id: "q32",
    boxes: [
      { steps: [
        t("$= (+)(5 \\times 3) - (-)(9 \\times 2)$"),
        t("$= 15 + 18$"),
        t("$= \\underline{33}$"),
      ] },
    ],
  },
  {
    id: "q35",
    boxes: [
      { steps: [
        t("Numerator $= -24 + (-16) - (-8)$"),
        t("$= -32$"),
        t("Denominator $= (-2)(+4) - (-16)$"),
        t("$= 8$"),
        t("$= \\frac{-32}{8} = \\underline{-4}$"),
      ] },
    ],
  },
  {
    id: "q34",
    boxes: [
      { steps: [
        t("$= \\frac{75 - (-5)}{(-18) - (+2)}$"),
        t("$= \\frac{80}{-20}$"),
        t("$= \\underline{-4}$"),
      ] },
    ],
  },
  {
    id: "q36",
    boxes: [
      { steps: [
        t("$= [-3.2 + (-2.4)\\div 6] \\times [(-2.5)\\times 2]$"),
        t("$= (-3.6) \\times (-5)$"),
        t("$= \\underline{18}$"),
      ] },
    ],
  },
  {
    id: "q37",
    boxes: [
      { steps: [
        t("$= (+)(1.5 \\times 4) \\div [-6.6 - (-5.4)]$"),
        t("$= 6 \\div (-1.2)$"),
        t("$= \\underline{-5}$"),
      ] },
    ],
  },
  {
    id: "q39",
    boxes: [
      { steps: [
        t("$= \\left(\\frac{1}{2} + \\frac{1}{3} - \\frac{4}{5}\\right) \\times (-4)$"),
        t("$= \\left(-\\frac{1}{30}\\right) \\times (-4)$"),
        t("$= \\underline{\\frac{2}{15}}$"),
      ] },
    ],
  },
  {
    id: "q38",
    boxes: [
      { steps: [
        t("$= \\left(2\\frac{1}{6} + \\left(-2\\frac{1}{4}\\right)\\right) \\div \\left(-\\frac{1}{3}\\right)$"),
        t("$= \\left(\\frac{13}{6} - \\frac{9}{4}\\right) \\div \\left(-\\frac{1}{3}\\right)$"),
        t("$= \\left(-\\frac{1}{12}\\right) \\div \\left(-\\frac{1}{3}\\right)$"),
        t("$= \\underline{\\frac{1}{4}}$"),
      ] },
    ],
  },
  {
    id: "q41",
    boxes: [
      { steps: [
        t("$= -\\frac{3}{10} \\div \\left(-\\frac{1}{2} + \\frac{1}{4} - \\frac{11}{4}\\right)$"),
        t("$= -\\frac{3}{10} \\div (-3)$"),
        t("$= \\underline{\\frac{1}{10}}$"),
      ] },
    ],
  },
  {
    id: "q40",
    boxes: [
      { steps: [
        t("$= (-)\\left(\\frac{7}{4}\\times\\frac{2}{3}\\right) + (-)\\left(\\frac{13}{24}\\times\\frac{8}{39}\\right)$"),
        t("$= -\\frac{14}{12} - \\frac{1}{9}$"),
        t("$= \\underline{-1\\frac{5}{18}}$"),
      ] },
    ],
  },
  {
    id: "q43",
    boxes: [
      { steps: [
        t("$= \\frac{(+)(2\\times 4) + (-)(3\\times 9) - (-5)}{(-2)(-2)(-1)}$"),
        t("$= \\frac{8 - 27 + 5}{-4}$"),
        t("$= \\underline{\\frac{7}{2}}$"),
      ] },
    ],
  },
  {
    id: "q42",
    boxes: [
      { steps: [
        t("$= \\frac{(+)(2\\times 3) + (+)(3\\times 5) - (-)(3\\times 2)}{-8 - 29 + 10}$"),
        t("$= \\frac{6 + 15 + 6}{-27}$"),
        t("$= \\underline{-1}$"),
      ] },
    ],
  },
  {
    id: "q45",
    boxes: [
      { steps: [
        t("$3\\frac{1}{6} - 2\\frac{1}{3} \\div \\left(-1\\frac{2}{5}\\right)$"),
        t("$= \\frac{19}{6} - \\left(-\\frac{5}{3}\\right)$"),
        t("$= \\frac{19}{6} + \\frac{10}{6}$"),
        t("$= \\underline{\\frac{29}{6}}$"),
      ] },
    ],
  },
  {
    id: "q44",
    boxes: [
      { steps: [
        t("$8\\frac{1}{3} + 6\\frac{1}{4} - 4\\frac{1}{6} \\div 2\\frac{1}{12}$"),
        t("$= 8\\frac{4}{12} + 6\\frac{3}{12} - 2$"),
        t("$= 14\\frac{7}{12} - 2$"),
        t("$= \\underline{12\\frac{7}{12}}$"),
      ] },
    ],
  },
  {
    id: "q46",
    boxes: [{
      bare: true,
      steps: [
        pin(68, 208, 148, 228, "(a)(i) $5{:}00$ p.m."),
        pin(68, 230, 272, 252, "$27 + 1 + 3 + 2 + 0 + (-1) = 32^\\circ\\text{C}$"),
        pin(68, 254, 122, 274, "$8{:}00$ p.m."),
        pin(68, 276, 315, 298, "$27 + 1 + 3 + 2 + 0 - 1 - 2 - 3 - 3 = 24^\\circ\\text{C}$"),
        pin(68, 300, 230, 330, "(ii) Highest $\\underline{33^\\circ\\text{C}}$, lowest $\\underline{19^\\circ\\text{C}}$."),
        pin(68, 388, 246, 420, "(b) $\\left[\\frac{5}{12} - \\left(-\\frac{1}{3}\\right)\\right] \\times \\left(-\\frac{1}{2} + \\frac{1}{4}\\right)$"),
        pin(68, 422, 230, 450, "$= \\frac{3}{4} \\times \\left(-\\frac{1}{4}\\right)$"),
        pin(68, 454, 168, 482, "$= \\underline{-\\frac{3}{16}}$"),
      ],
    }],
  },
  {
    id: "q47",
    boxes: [{
      bare: true,
      steps: [
        pin(62, 700, 200, 720, "(a)(i) At $3{:}00$ p.m., $38.5^\\circ\\text{C}$."),
        pin(62, 722, 190, 742, "(ii) At $7{:}00$ p.m., $38.7^\\circ\\text{C}$."),
        pin(62, 744, 234, 764, "(b) Highest $40.7^\\circ\\text{C}$, lowest $37^\\circ\\text{C}$."),
        pin(62, 766, 220, 784, "(c) Difference $= 40.7 - 37.5$"),
        pin(62, 786, 118, 814, "$= \\underline{3.2^\\circ\\text{C}}$."),
      ],
    }],
  },
  {
    id: "q48",
    boxes: [
      { left: 40, w: 210, steps: [
          t("(a) $\\frac{(-2-7)+(3-10)}{2-(-2)^2}$"),
          t("$= \\frac{-9 + (-7)}{2 - 4}$"),
          t("$= \\frac{-16}{-2}$"),
          t("$= \\underline{8}$"),
        ] },
      { left: 248, w: 330, steps: [
          t("(b) $[(-2)^3 - (-6)(+3)] \\div [(-3)^2 + (+2)(-5) - 1]$"),
          t("$= [-8 - (-18)] \\div [9 - 10 - 1]$"),
          t("$= 10 \\div (-2)$"),
          t("$= \\underline{-5}$"),
        ] },
    ],
  },
  {
    id: "q49",
    boxes: [
      { steps: [
        t("(a) $\\left(-\\frac{1}{21}\\right) \\div \\left(-\\frac{5}{28}\\right) - \\left[2 \\div \\left(-\\frac{30}{7}\\right)\\right]$"),
        t("$= \\frac{4}{15} - \\left(-\\frac{7}{15}\\right)$"),
        t("$= \\underline{\\frac{11}{15}}$"),
        t("(b) $(-1)\\left[\\left(-\\frac{5}{14}\\right)\\div\\left(-\\frac{25}{6}\\right) + \\left(-\\frac{6}{7}\\right)\\right]$"),
        t("$= (-1)\\left(\\frac{3}{35} - \\frac{6}{7}\\right)$"),
        t("$= \\underline{\\frac{27}{35}}$"),
      ] },
    ],
  }
];

const UNDER = {
  "q1": [6, 537, 0.83],
  "q2": [274, 538, 0.82],
  "q3": [6, 635, 0.79],
  "q4": [271, 636, 0.8],
  "q5": [6, 730, 1],
  "q6": [266, 732, 1],
  "q7": [6, 75, 0.94],
  "q8": [262, 94, 0.93],
  "q10": [252, 204, 0.94],
  "q9": [6, 203, 0.95],
  "q11": [6, 315, 1],
  "q12": [254, 315, 1],
  "q14": [255, 432, 1],
  "q13": [6, 432, 1],
  "q16": [249, 591, 1],
  "q15": [6, 592, 1],
  "q17": [6, 96, 1],
  "q18": [264, 100, 1],
  "q19": [6, 247, 0.94],
  "q20": [262, 249, 0.89],
  "q22": [259, 354, 1],
  "q21": [6, 357, 1],
  "q23": [6, 510, 1],
  "q24": [266, 518, 1],
  "q26": [272, 678, 1],
  "q25": [6, 678, 1],
  "q27": [6, 105, 1],
  "q28": [6, 267, 1],
  "q29": [6, 586, 1],
  "q31": [288, 138, 0.91],
  "q30": [6, 139, 0.91],
  "q33": [288, 246, 1],
  "q32": [6, 247, 1],
  "q35": [288, 379, 1],
  "q34": [6, 382, 1],
  "q36": [6, 517, 1],
  "q37": [288, 517, 1],
  "q39": [288, 650, 1],
  "q38": [6, 651, 1],
  "q41": [288, 110, 1],
  "q40": [6, 112, 1],
  "q43": [288, 325, 1],
  "q42": [6, 327, 1],
  "q45": [283, 552, 1],
  "q44": [6, 557, 1],
  "q46": [6, 104, 1],
  "q47": [6, 531, 1],
  "q48": [6, 88, 1],
  "q49": [6, 398, 1]
};

const JM01B_CTL = {
  q9: [3, 0.72],
  q11: [3, 0.72],
  q17: [6, 0.72],
  q23: [6, 0.72],
  q25: [6, 0.72],
  q28: [5, 0.78],
  q29: [6, 0.78],
  q30: [3, 0.72],
  q38: [6, 0.78],
  q44: [6, 0.78],
  q46: [6, 0.78],
  q49: [6, 0.78],
};

for (const s of SOLUTIONS) {
  const spec = UNDER[s.id];
  s.ctlAt = [spec[0], spec[1]];
  if (JM01B_CTL[s.id]) {
    s.ctlRows = JM01B_CTL[s.id][0];
    s.ctlScale = JM01B_CTL[s.id][1];
  } else {
    s.ctlRows = 4;
    if (spec[2] && spec[2] < 1) s.ctlScale = spec[2];
  }
  if (!s.boxes[0].bare) s.pack = true;
  if (s.id === "q1" || s.id === "q2" || s.id === "q3" || s.id === "q4" || s.id === "q7" || s.id === "q8" || s.id === "q10" || s.id === "q9" || s.id === "q11" || s.id === "q12" || s.id === "q14" || s.id === "q13" || s.id === "q16" || s.id === "q15" || s.id === "q17" || s.id === "q18" || s.id === "q19" || s.id === "q20" || s.id === "q22" || s.id === "q21" || s.id === "q23" || s.id === "q24" || s.id === "q26" || s.id === "q25" || s.id === "q31" || s.id === "q30" || s.id === "q33" || s.id === "q32" || s.id === "q35" || s.id === "q34" || s.id === "q36" || s.id === "q37" || s.id === "q39" || s.id === "q38" || s.id === "q41" || s.id === "q40" || s.id === "q43" || s.id === "q42" || s.id === "q45" || s.id === "q44") s.spread = true;
  if (s.id === "q42" || s.id === "q43") s.scale = 1.25;
  if (s.id === "q49") s.spread = true;
}
