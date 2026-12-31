/**
 * Worked solutions for JM03 (A) Percentages I, following the teacher's ANS.
 * Basic step buttons only: one column under the question number.
 */

import { t, pin } from "../../engine/authoring.js";

export const SOLUTIONS = [
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        pin(100, 548, 130, 574, "$1$"),
        pin(236, 548, 286, 576, "$100\\%$"),
        pin(328, 548, 372, 576, "$0.33$"),
        pin(408, 544, 442, 584, "$\\dfrac{1}{3}$"),
        pin(96, 586, 132, 612, "$0.5$"),
        pin(238, 586, 286, 614, "$50\\%$"),
        pin(408, 580, 444, 622, "$\\dfrac{3}{8}$"),
        pin(472, 586, 528, 614, "$37.5\\%$"),
        pin(168, 616, 204, 658, "$\\dfrac{1}{4}$"),
        pin(238, 624, 286, 652, "$25\\%$"),
        pin(404, 616, 448, 660, "$\\dfrac{3}{20}$"),
        pin(476, 624, 524, 652, "$15\\%$"),
        pin(96, 662, 132, 688, "$0.6$"),
        pin(238, 662, 286, 690, "$60\\%$"),
        pin(328, 662, 374, 690, "$0.83$"),
        pin(470, 654, 530, 696, "$83\\dfrac{1}{3}\\%$"),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        pin(44, 786, 268, 806, "(a) $70\\% \\times 90 = 63$"),
        pin(286, 786, 540, 806, "(b) $75\\% \\times 640\\,\\text{g} = 480\\,\\text{g}$"),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [
      { steps: [
        t("(a) $\\frac{144}{360}\\times 100\\% = \\underline{40\\%}$"),
        t("(b) $\\frac{40\\,\\text{g}}{3.2\\,\\text{kg}}\\times 100\\% = \\frac{40}{3200}\\times 100\\% = \\underline{1.25\\%}$"),
      ] },
    ],
  },
  {
    id: "q4",
    boxes: [
      { left: 59, w: 230, steps: [
          t("(a) $x \\times 88\\% = 4.4$"),
          t("$x = 4.4 \\div 88\\%$"),
          t("$= 4.4 \\times \\frac{100}{88}$"),
          t("$= \\underline{5}$"),
        ] },
      { left: 307, w: 240, steps: [
          t("(b) $1\\,\\text{m}^2 = 10\\,000\\,\\text{cm}^2$"),
          t("$V \\times 15\\% = 0.45 \\times 10\\,000$"),
          t("$V = 4500 \\div 15\\%$"),
          t("$= 4500 \\times \\frac{100}{15}$"),
          t("$= \\underline{30\\,000}$"),
        ] },
    ],
  },
  {
    id: "q5",
    boxes: [
      { steps: [
        t("(a) Number of adults who have a child"),
        t("$= 450 \\times 84\\%$"),
        t("$= 450 \\times \\frac{84}{100}$"),
        t("$= \\underline{378}$"),
        t("(b) Number who do not have a child"),
        t("$= 450 - 378$"),
        t("$= \\underline{72}$"),
      ] },
    ],
  },
  {
    id: "q6",
    boxes: [
      { steps: [
        t("Amount spent $= \\$180 \\times 35\\% = \\$63$"),
        t("Amount left $= \\$(180 - 63) = \\underline{\\$117}$"),
        t("Alternative: left $= 100\\% - 35\\% = 65\\%$"),
        t("$= \\$180 \\times 65\\% = \\underline{\\$117}$"),
      ] },
    ],
  },
  {
    id: "q7",
    boxes: [
      { steps: [
        t("Number who went to school $= 720 - 18 = 702$"),
        t("Percentage $= \\frac{702}{720} \\times 100\\% = \\underline{97.5\\%}$"),
      ] },
    ],
  },
  {
    id: "q8",
    boxes: [
      { steps: [
        t("(a) French fries: $88 + 72 = 160$"),
        t("$\\frac{88}{160}\\times 100\\% = \\underline{55\\%}$"),
        t("(b) Girls: $48 + 24 + 72 = 144$"),
        t("$\\frac{48}{144}\\times 100\\% = \\underline{33\\frac{1}{3}\\%}$"),
        t("(c) Students: $86+42+88+48+24+72 = 360$"),
        t("Sausages: $42 + 24 = 66$"),
        t("$\\frac{66}{360}\\times 100\\% = \\underline{18\\frac{1}{3}\\%}$"),
      ] },
    ],
  },
  {
    id: "q9",
    boxes: [
      { steps: [
        t("Let $n\\,\\text{m}^2$ be the area of the flat."),
        t("$n \\times 8\\% = 2.8$"),
        t("$n = 2.8 \\div 8\\% = 2.8 \\times \\frac{100}{8} = 35$"),
        t("The area of the flat is $\\underline{35\\,\\text{m}^2}$."),
      ] },
    ],
  },
  {
    id: "q10",
    boxes: [
      { steps: [
        t("Let $n$ be the original number of apples."),
        t("$n(1 - 13\\%) = 609$"),
        t("$n = 609 \\div 87\\% = 609 \\times \\frac{100}{87} = 700$"),
        t("The original number of apples is $\\underline{700}$."),
      ] },
    ],
  },
  {
    id: "q11",
    boxes: [
      { left: 52, w: 246, steps: [
          t("(a) Let $\\$x$ be the monthly salary."),
          t("$x(1 - 32\\%) = 17\\,000$"),
          t("$x = 17\\,000 \\div 68\\% = 25\\,000$"),
          t("The monthly salary is $\\underline{\\$25\\,000}$."),
        ] },
      { left: 314, w: 230, steps: [
          t("(b) Rent $= \\$(25\\,000 - 17\\,000) = \\underline{\\$8\\,000}$"),
        ] },
    ],
  },
  {
    id: "q12",
    boxes: [
      { steps: [
        t("Price of the chair $= \\$1600 \\times (1 - 70\\%) = \\$1600 \\times 30\\% = \\$480$"),
        t("Total price $= \\$(480 + 1600) = \\underline{\\$2080}$"),
      ] },
    ],
  },
  {
    id: "q13",
    boxes: [
      { steps: [
        t("(a) Not wearing glasses"),
        t("$= 152 \\times (1 - 75\\%) = 152 \\times 25\\% = \\underline{38}$"),
        t("(b) $\\frac{38}{152 + 38} \\times 100\\% = \\frac{38}{190} \\times 100\\% = \\underline{20\\%}$"),
      ] },
    ],
  },
  {
    id: "q14",
    boxes: [
      { steps: [
        t("Let $n$ be the number infected in April."),
        t("$n(1 + 15\\%) = 1173$"),
        t("$n = 1173 \\div 115\\% = 1173 \\times \\frac{100}{115} = 1020$"),
        t("Let $m$ be the number infected in March."),
        t("$m(1 - 15\\%) = 1020$"),
        t("$m = 1020 \\div 85\\% = 1020 \\times \\frac{100}{85} = 1200$"),
        t("The number infected in March was $\\underline{1200}$."),
      ] },
    ],
  },
  {
    id: "q15",
    boxes: [
      { left: 59, w: 217, steps: [
          t("(a) Let $a\\,\\text{kg}$ be Cathy's weight."),
          t("$a \\times (1 + 10\\%) = 55$"),
          t("$a = 55 \\div 110\\% = 55 \\times \\frac{100}{110} = 50$"),
          t("Cathy's weight is $\\underline{50\\,\\text{kg}}$."),
        ] },
      { left: 285, w: 250, steps: [
          t("(b) Amanda $= 55 \\times (1 - 10\\%) = 55 \\times 90\\% = 49.5\\,\\text{kg}$"),
          t("Amanda's weight is the least."),
        ] },
    ],
  },
  {
    id: "q16",
    boxes: [
      { steps: [
        t("(a) Green apples"),
        t("$= 800 \\times (1 - 15\\%) = 800 \\times 85\\% = \\underline{680}$"),
        t("(b)(i) Red and green $= 800 + 680 = 1480$"),
        t("$\\frac{1036}{1480} \\times 100\\% = \\underline{70\\%}$"),
        t("(ii) Red from China $= 800 \\times 87\\% = 696$"),
        t("Green from China $= 1036 - 696 = 340$"),
        t("$\\frac{340}{680} \\times 100\\% = \\underline{50\\%}$"),
      ] },
    ],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        pin(240, 314, 424, 336, "(a) Decrease $= (225 \\times 88\\%)^\\circ\\text{C}$"),
        pin(240, 338, 384, 360, "$= 225 \\times 0.88 = \\underline{198^\\circ\\text{C}}$"),
        pin(240, 364, 410, 386, "(b) Decrease $= 340 \\times 65\\%\\,\\text{L}$"),
        pin(240, 388, 380, 408, "$= 340 \\times 0.65 = \\underline{221\\,\\text{L}}$"),
      ],
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        pin(262, 436, 515, 464, "(a) Percentage increase $= \\frac{4}{20} \\times 100\\% = \\underline{20\\%}$"),
        pin(262, 468, 393, 492, "(b) $= \\frac{128 - 50}{50} \\times 100\\%$"),
        pin(262, 496, 402, 516, "$= \\frac{78}{50} \\times 100\\% = \\underline{156\\%}$"),
      ],
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        pin(248, 536, 472, 558, "(a) New value $= 350 \\times (1 + 82\\%)\\,\\text{mm}$"),
        pin(248, 562, 401, 584, "$= 350 \\times 1.82 = \\underline{637\\,\\text{mm}}$"),
        pin(248, 588, 457, 610, "(b) New value $= 248 \\times (1 - 25\\%)\\,\\text{g}$"),
        pin(248, 614, 386, 634, "$= 248 \\times 0.75 = \\underline{186\\,\\text{g}}$"),
      ],
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        pin(84, 698, 178, 713, "190 km"),
        pin(416, 698, 512, 713, "$-30\\%$"),
        pin(196, 717, 288, 731, "\\$39"),
        pin(306, 717, 400, 731, "\\$26"),
        pin(84, 736, 178, 750, "95 m/s"),
        pin(306, 736, 400, 750, "$38$ m/s"),
        pin(84, 754, 178, 768, "120 g"),
        pin(196, 754, 288, 768, "18 g"),
      ],
    }],
  },
  {
    id: "q21",
    boxes: [
      { left: 72, w: 230, steps: [
          t("Passengers after the second stop"),
          t("$= 4 + 5 - 2 = 7$"),
        ] },
      { left: 310, w: 268, steps: [
          t("Percentage change $= \\frac{7 - 4}{4} \\times 100\\% = \\underline{+75\\%}$"),
        ] },
    ],
  },
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        pin(156, 220, 242, 238, "(a) Next year"),
        pin(156, 240, 473, 262, "$= \\$250\\,000 \\times (1 - 20\\%) = \\$250\\,000 \\times 0.8 = \\underline{\\$200\\,000}$"),
        pin(156, 264, 331, 282, "(b) Let $\\$y$ be the cost last year."),
        pin(156, 284, 298, 302, "$y(1 - 20\\%) = 250\\,000$"),
        pin(156, 304, 340, 322, "$y = 250\\,000 \\div 80\\% = 312\\,500$"),
        pin(156, 324, 341, 342, "The cost last year was $\\underline{\\$312\\,500}$."),
      ],
    }],
  },
  {
    id: "q23",
    boxes: [
      { steps: [
        t("Decrease $= 60 \\times 15\\% = 60 \\times 0.15 = 9$ hours"),
        t("$9 \\neq 10$"),
        t("Walton's claim is disagreed."),
      ] },
    ],
  },
  {
    id: "q24",
    boxes: [
      { steps: [
        t("Thomas's present height"),
        t("$= 95 \\times (1 + 20\\%) = 114\\,\\text{cm}$"),
        t("$114\\,\\text{cm} > 110\\,\\text{cm}$"),
        t("Yes, he can play the game now."),
      ] },
    ],
  },
  {
    id: "q25",
    boxes: [
      { steps: [
        t("Tutor A: $\\frac{272 - 200}{200} \\times 100\\% = 36\\%$"),
        t("Tutor B: $\\frac{486 - 360}{360} \\times 100\\% = 35\\%$"),
        t("Tutor A has the larger percentage increase."),
      ] },
    ],
  },
  {
    id: "q26",
    boxes: [
      { left: 72, w: 260, steps: [
          t("Let $n$ be the number of employees."),
          t("$n \\times 60\\% = 264$"),
          t("$n = 264 \\times \\frac{100}{60} = 440$"),
          t("Female employees $= 440 - 264 = 176$"),
        ] },
      { left: 332, w: 246, steps: [
          t("Married employees $= 440 \\times 25\\% = 110$"),
          t("Married female employees $= 110 - 44 = 66$"),
          t("$\\frac{66}{176} \\times 100\\% = \\underline{37.5\\%}$"),
        ] },
    ],
  },
  {
    id: "q27",
    boxes: [
      { steps: [
        t("(a) Green $= 100\\% - 45\\% - 27\\% = \\underline{28\\%}$"),
        t("(b) Let $n$ be the number of jackets."),
        t("$n \\times 28\\% = 84$"),
        t("$n = 84 \\times \\frac{100}{28} = 300$"),
        t("There are $\\underline{300}$ jackets."),
        t("(c) Red jackets $= 300 \\times 45\\% = 135$"),
        t("$\\frac{81}{135} \\times 100\\% = \\underline{60\\%}$"),
      ] },
    ],
  },
  {
    id: "q28",
    boxes: [
      { steps: [
        t("(a) Harry $= \\$(980 + 490) = \\$1470$"),
        t("$\\frac{490}{1470} \\times 100\\% = \\underline{33\\frac{1}{3}\\%}$"),
        t("(b) $\\frac{490}{980} \\times 100\\% = \\underline{50\\%}$"),
      ] },
    ],
  },
  {
    id: "q29",
    boxes: [
      { steps: [
        t("(a) $L \\times (1 - 25\\%) = 3$, so $L = 3 \\div 75\\% = 4$"),
        t("Original length is $\\underline{4\\,\\text{cm}}$."),
        t("$W \\times (1 + 10\\%) = 2.2$, so $W = 2.2 \\div 110\\% = 2$"),
        t("Original width is $\\underline{2\\,\\text{cm}}$."),
        t("(b) Original perimeter $= 2(4 + 2) = 12\\,\\text{cm}$"),
        t("New perimeter $= 2(3 + 2.2) = 10.4\\,\\text{cm}$"),
        t("$\\frac{10.4 - 12}{12} \\times 100\\% = \\underline{-13\\frac{1}{3}\\%}$"),
        t("(c) Original area $= 4 \\times 2 = 8\\,\\text{cm}^2$"),
        t("New area $= 3 \\times 2.2 = 6.6\\,\\text{cm}^2$"),
        t("$\\frac{6.6 - 8}{8} \\times 100\\% = \\underline{-17.5\\%}$"),
      ] },
    ],
  },
  {
    id: "q30",
    boxes: [
      { left: 72, w: 216, steps: [
          t("(a) Let $a$ be the number of male candidates."),
          t("$a \\times 30\\% = 66$, so $a = 66 \\times \\frac{100}{30} = 220$"),
          t("Let $n$ be the total number."),
          t("$n \\times 55\\% = 220$, so $n = 220 \\times \\frac{100}{55} = 400$"),
          t("There are $\\underline{400}$ candidates."),
        ] },
      { left: 291, w: 287, steps: [
          t("(b) Passed $= 400 \\times 76\\% = 304$"),
          t("Males who passed $= 220 - 66 = 154$"),
          t("Females who passed $= 304 - 154 = \\underline{150}$"),
        ] },
    ],
  },
  {
    id: "q31",
    boxes: [
      { steps: [
        t("(a) Let $n$ be the number of VIP members last year."),
        t("Ordinary members last year $= 4n$"),
        t("This year: ordinary $= 3.2n$, VIP $= 1.2n$"),
        t("$3.2n - 1.2n = 480$, so $2n = 480$, $n = 240$"),
        t("VIP members last year: $\\underline{240}$."),
        t("(b) This year $= 3.2 \\times 240 + 1.2 \\times 240 = 768 + 288 = \\underline{1056}$"),
        t("(c) Last year $= 240 + 4 \\times 240 = 1200$"),
        t("$\\frac{1056 - 1200}{1200} \\times 100\\% = \\underline{-12\\%}$"),
      ] },
    ],
  },
  {
    id: "q32",
    boxes: [
      { steps: [
        t("(a) Tea $= 100\\% - 40\\% = 60\\%$"),
        t("Number of bottles of tea $= 35 \\times 60\\% = \\underline{21}$"),
        t("(b) Suppose $x$ bottles of juice are added."),
        t("$\\frac{x}{35 + x} = 10\\%$"),
        t("$x = 0.1(35 + x)$, so $0.9x = 3.5$, $x = \\frac{3.5}{0.9} = 3.\\dot{8}$"),
        t("$x$ is not an integer."),
        t("It is not possible."),
      ] },
    ],
  },
  {
    id: "q33",
    boxes: [
      { steps: [
        t("Let $a$ be the original number of red balls."),
        t("White balls $= 180 - a$"),
        t("New white $= (180 - a) \\times 0.9 = 162 - 0.9a$"),
        t("New red $= 1.5a$"),
        t("$(162 - 0.9a) + 1.5a = 180$"),
        t("$0.6a = 18$, so $a = 30$"),
        t("The original number of red balls is $\\underline{30}$."),
        t("Alternative: $10\\%$ of white $= 50\\%$ of red,"),
        t("so white $= 5 \\times$ red."),
        t("White $+$ red $= 180$, so $6 \\times$ red $= 180$."),
        t("Red $= \\underline{30}$."),
      ] },
    ],
  },
  {
    id: "q34",
    boxes: [
      { steps: [
        t("Let $L\\,\\text{m}$ be the length of a lap."),
        t("Mary's new speed $= \\frac{L}{100}(1 + 25\\%) = \\frac{L}{80}\\,\\text{m/s}$"),
        t("Zoe's new speed $= \\frac{L}{105.3}(1 + 30\\%) = \\frac{L}{81}\\,\\text{m/s}$"),
        t("$\\frac{L}{80} > \\frac{L}{81}$, so Mary finishes first."),
        t("Alternative:"),
        t("Mary's new time $= \\frac{100}{1 + 25\\%} = 80\\,\\text{s}$"),
        t("Zoe's new time $= \\frac{105.3}{1 + 30\\%} = 81\\,\\text{s}$"),
        t("$80\\,\\text{s} < 81\\,\\text{s}$, so Mary finishes first."),
      ] },
    ],
  }
];

const UNDER = {
  "q1": [6, 526, 1],
  "q2": [6, 722, 1],
  "q3": [6, 75, 0.74],
  "q4": [6, 184, 1],
  "q5": [6, 329, 1],
  "q6": [6, 490, 1],
  "q7": [6, 652, 1],
  "q8": [6, 97, 1],
  "q9": [6, 393, 1],
  "q10": [6, 529, 1],
  "q11": [6, 687, 1],
  "q12": [6, 274, 1],
  "q13": [6, 418, 1],
  "q14": [6, 616, 1],
  "q15": [6, 94, 1],
  "q16": [6, 382, 1],
  "q17": [6, 310, 1],
  "q18": [6, 435, 0.86],
  "q19": [6, 536, 1],
  "q20": [6, 678, 1],
  "q21": [6, 94, 1],
  "q22": [6, 220, 1],
  "q23": [6, 364, 1],
  "q24": [6, 526, 1],
  "q25": [6, 652, 1],
  "q26": [6, 130, 1],
  "q27": [6, 354, 1],
  "q28": [6, 670, 1],
  "q29": [6, 94, 1],
  "q30": [6, 490, 1],
  "q31": [6, 94, 1],
  "q32": [6, 508, 1],
  "q33": [6, 112, 1],
  "q34": [6, 490, 1]
};

const JM03A_FIVE = new Set(["q4", "q8", "q10", "q16", "q28", "q31", "q34"]);
const JM03A_SIX = new Set(["q15", "q22", "q29", "q33"]);

for (const s of SOLUTIONS) {
  const spec = UNDER[s.id];
  s.ctlAt = [spec[0], spec[1]];
  if (JM03A_SIX.has(s.id)) {
    s.ctlRows = 6;
    s.ctlScale = 0.72;
  } else if (JM03A_FIVE.has(s.id)) {
    s.ctlRows = 5;
    s.ctlScale = 0.72;
  } else {
    s.ctlRows = 4;
    if (spec[2] && spec[2] < 1) s.ctlScale = spec[2];
  }
  if (!s.boxes[0].bare) s.pack = true;
  if (s.id === "q16" || s.id === "q21" || s.id === "q23" || s.id === "q25" || s.id === "q26" || s.id === "q27" || s.id === "q28" || s.id === "q29" || s.id === "q30" || s.id === "q31" || s.id === "q32" || s.id === "q33" || s.id === "q34") s.air = true;
}
