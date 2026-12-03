/**
 * Worked solutions for JM07 (A) Areas and Volumes I, following the teacher's ANS.
 * Field reference: docs/02-book-format.md. House style: docs/03-authoring-style.md.
 * Scattered answers sit in the teacher's red boxes (pins). Column answers flow in the blank beside the figure.
 */

import { m, t, h, pin } from "../../engine/authoring.js";

const cm = "\\text{ cm}^2";
const m2 = "\\text{ m}^2";

export const SOLUTIONS = [
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        // (a) red box 74.5,557.9–190.7,622.7. No underline on 204.
        pin(78, 560, 188, 580, "Area", { left: true }),
        pin(78, 580, 188, 600, "$= 5 \\times 7 + 13 \\times 13$", { left: true }),
        pin(78, 600, 188, 620, "$= 204$ cm$^2$", { left: true }),
        // (b) red box 339.3,536.8–451.1,615.4. Figure (b) starts at x=458, so this line is scriptstyle. Double line under 45 only.
        pin(330, 540, 456, 576, "$={\\scriptstyle[\\frac{1}{2}\\times(4+6)\\times 3+5\\times 6]\\,\\text{m}^2}$", { left: true }),
        pin(342, 576, 450, 596, "$=(15+30)$ m$^2$", { left: true }),
        pin(342, 594, 450, 618, "$=\\underline{\\underline{45}}$ m$^2$", { left: true }),
        // (c) red box 78.5,695.6–183.3,773.2. The figure starts at x=197. Double line under 54 only.
        pin(78, 698, 194, 732, "$={\\scriptstyle(8\\times 6+\\frac{1}{2}\\times 4\\times 3)\\,\\text{cm}^2}$", { left: true }),
        pin(80, 732, 182, 752, "$=(48+6)$ cm$^2$", { left: true }),
        pin(80, 752, 182, 772, "$=\\underline{\\underline{54}}$ cm$^2$", { left: true }),
        // (d) red box 356.1,718.2–462.2,768.2, blank underneath. No underline on 120.
        pin(358, 718, 540, 734, "Area", { left: true }),
        pin(358, 734, 540, 766, "$=\\dfrac{5\\times 12}{2}+\\dfrac{(13+7)\\times 9}{2}$", { left: true }),
        pin(358, 766, 540, 786, "$=120$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        // (a) 91.5,96–326,166. Figure starts at x=442. Double line under 166.
        pin(98, 100, 360, 124, "Area of the figure = area of $ABCF$ + area of $CDEF$", { left: true }),
        pin(98, 122, 360, 150, "$=\\left[8\\times 7+\\dfrac{1}{2}\\times(8+12)\\times 11\\right]$ cm$^2$", { left: true }),
        pin(98, 148, 220, 166, "$=\\underline{\\underline{166}}$ cm$^2$", { left: true }),
        // (b) 94,185–256,272. Figure starts at x=452. Double line under 144.
        pin(98, 188, 280, 210, "Area of the figure", { left: true }),
        pin(98, 208, 360, 230, "= area of $FABE$ + area of $CDEB$", { left: true }),
        pin(98, 228, 420, 256, "$=\\left[\\dfrac{1}{2}\\times(6+15)\\times 8+\\dfrac{1}{2}\\times(15+9)\\times 5\\right]$ cm$^2$", { left: true }),
        pin(98, 254, 230, 272, "$=\\underline{\\underline{144}}$ cm$^2$", { left: true }),
        // (c) three columns in 94,300–436,358. Figure starts at x=459.
        pin(98, 303, 210, 321, "$\\scriptstyle\\text{Area of rectangle }ABCD$", { left: true }),
        pin(98, 319, 210, 339, "$=2\\times 7$ cm$^2$", { left: true }),
        pin(98, 337, 210, 356, "$=14$ cm$^2$", { left: true }),
        pin(214, 303, 330, 321, "$\\scriptstyle\\text{Area of trapezium }DEFG$", { left: true }),
        pin(214, 320, 330, 348, "$={\\scriptstyle\\dfrac{1}{2}(2+4)\\times 5\\,\\text{cm}^2}$", { left: true }),
        pin(214, 346, 330, 364, "$=15$ cm$^2$", { left: true }),
        pin(334, 303, 452, 321, "$\\scriptstyle\\text{Area of polygon }ABCDEFG$", { left: true }),
        pin(334, 319, 452, 339, "$=(14+15)$ cm$^2$", { left: true }),
        pin(334, 337, 452, 356, "$=\\underline{29}$ cm$^2$", { left: true }),
        // (d) two columns in 98,389–440,461. Figure starts at x=459.
        pin(98, 392, 272, 414, "$\\tiny\\text{Area of }\\triangle ABC=\\dfrac{1}{2}\\times 4\\times 10\\,\\text{cm}^2$", { left: true }),
        pin(98, 412, 200, 428, "$=20$ cm$^2$", { left: true }),
        pin(276, 392, 456, 414, "$\\tiny\\text{Area of }\\triangle DEF=\\dfrac{1}{2}\\times 8\\times 6\\,\\text{cm}^2$", { left: true }),
        pin(276, 412, 400, 428, "$=24$ cm$^2$", { left: true }),
        pin(98, 428, 272, 450, "$\\tiny\\text{Area of trapezium }ACDF=\\dfrac{1}{2}\\times(6+10)\\times 4\\,\\text{cm}^2$", { left: true }),
        pin(98, 448, 200, 466, "$=32$ cm$^2$", { left: true }),
        pin(276, 428, 456, 450, "$\\tiny\\therefore\\ \\text{Area of quadrilateral }ABEF=(20+32+24)\\,\\text{cm}^2$", { left: true }),
        pin(276, 448, 400, 466, "$=\\underline{\\underline{76}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        // (a) 90,563–192,613. The figure ends at y=580, so the fraction line sits below it.
        pin(92, 566, 190, 584, "Area", { left: true }),
        pin(92, 582, 250, 618, "$={\\scriptstyle\\dfrac{(12+20)\\times 8}{2}-\\dfrac{4\\times 8}{2}}$", { left: true }),
        pin(92, 616, 190, 636, "$=112$ cm$^2$", { left: true }),
        // (b) 348,531–455,610. Figure starts at x=460.
        pin(350, 536, 450, 556, "Area", { left: true }),
        pin(350, 554, 450, 584, "$={\\scriptstyle 7\\times 10-\\dfrac{5\\times 4}{2}}$", { left: true }),
        pin(350, 582, 450, 606, "$=60$ cm$^2$", { left: true }),
        // (c) 93,690–202,752. Figure starts at x=211.
        pin(96, 694, 200, 714, "Area", { left: true }),
        pin(96, 710, 206, 744, "$={\\scriptstyle 18\\times 10-\\dfrac{7\\times 12}{2}}$", { left: true }),
        pin(96, 742, 200, 760, "$=138$ cm$^2$", { left: true }),
        // (d) 360,692–460,752. Figure starts at x=470.
        pin(362, 694, 456, 714, "Area", { left: true }),
        pin(362, 710, 458, 744, "$={\\scriptstyle\\dfrac{20\\times 13}{2}-8\\times 6}$", { left: true }),
        pin(362, 742, 456, 760, "$=82$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        // (a) three columns, 102,114–393,169. Figure starts at x=455.
        pin(104, 116, 210, 134, "$\\scriptstyle\\text{Area of }\\triangle ABD$", { left: true }),
        pin(104, 132, 210, 152, "$={\\scriptstyle\\frac{1}{2}\\times(11+3)\\times 8\\,\\text{cm}^2}$", { left: true }),
        pin(104, 150, 210, 168, "$=56$ cm$^2$", { left: true }),
        pin(214, 116, 310, 134, "$\\scriptstyle\\text{Area of }\\triangle CDE$", { left: true }),
        pin(214, 132, 310, 152, "$={\\scriptstyle\\frac{1}{2}\\times 3\\times 4\\,\\text{cm}^2}$", { left: true }),
        pin(214, 150, 310, 168, "$=6$ cm$^2$", { left: true }),
        pin(314, 116, 448, 134, "$\\scriptstyle\\text{Area of the shaded region}$", { left: true }),
        pin(314, 132, 448, 152, "$=(56-6)$ cm$^2$", { left: true }),
        pin(314, 150, 448, 168, "$=\\underline{\\underline{50}}$ cm$^2$", { left: true }),
        // (b) 102,197–434,272. Figure starts at x=465.
        pin(104, 200, 300, 222, "$\\scriptstyle\\text{Area of trapezium }ABCD=\\frac{1}{2}\\times(6+13)\\times 10\\,\\text{cm}^2$", { left: true }),
        pin(104, 220, 220, 238, "$=95$ cm$^2$", { left: true }),
        pin(104, 238, 308, 260, "$\\scriptstyle\\text{Area of trapezium }EFGH=\\frac{1}{2}\\times(5+9)\\times(10-1-1)\\,\\text{cm}^2$", { left: true }),
        pin(104, 258, 220, 276, "$=56$ cm$^2$", { left: true }),
        pin(312, 228, 458, 252, "$\\scriptstyle\\therefore\\ \\text{Area of the shaded region}=(95-56)\\,\\text{cm}^2$", { left: true }),
        pin(312, 250, 430, 272, "$=\\underline{\\underline{39}}$ cm$^2$", { left: true }),
        // (c) 102,290–428,366. Figure starts at x=466.
        pin(104, 294, 300, 316, "$\\scriptstyle\\text{Area of trapezium }ABDE=\\frac{1}{2}\\times(5+13)\\times(6+6)\\,\\text{cm}^2$", { left: true }),
        pin(104, 314, 220, 332, "$=108$ cm$^2$", { left: true }),
        pin(104, 332, 300, 354, "$\\scriptstyle\\text{Area of }\\triangle CDE=\\frac{1}{2}\\times 6\\times 13\\,\\text{cm}^2$", { left: true }),
        pin(104, 352, 220, 370, "$=39$ cm$^2$", { left: true }),
        pin(312, 324, 460, 348, "$\\scriptstyle\\therefore\\ \\text{Area of the shaded region}=(108-39)\\,\\text{cm}^2$", { left: true }),
        pin(312, 346, 430, 368, "$=\\underline{\\underline{69}}$ cm$^2$", { left: true }),
        // (d) 98,390–448,467. Figure starts at x=457.
        pin(100, 392, 248, 414, "$\\scriptstyle\\text{Area of rectangle }ABCD=18\\times 24\\,\\text{cm}^2$", { left: true }),
        pin(100, 412, 200, 430, "$=432$ cm$^2$", { left: true }),
        pin(252, 392, 448, 414, "$\\scriptstyle\\text{Area of }\\triangle ABE=\\frac{1}{2}\\times 24\\times(18-10)\\,\\text{cm}^2$", { left: true }),
        pin(252, 412, 360, 430, "$=96$ cm$^2$", { left: true }),
        pin(100, 430, 248, 452, "$\\scriptstyle\\text{Area of }\\triangle CDE=\\frac{1}{2}\\times 24\\times 10\\,\\text{cm}^2$", { left: true }),
        pin(100, 450, 200, 468, "$=120$ cm$^2$", { left: true }),
        pin(252, 430, 448, 452, "$\\scriptstyle\\therefore\\ \\text{Area of the shaded region}=(432-120-96)\\,\\text{cm}^2$", { left: true }),
        pin(252, 450, 380, 468, "$=\\underline{\\underline{216}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        // 66,549–243,638. Figure starts at x=413, so the lines stop short of it.
        pin(70, 552, 400, 574, "(a) Area of parallelogram $PQRS = 4 \\times 2.7$ cm$^2$", { left: true }),
        pin(200, 572, 390, 594, "$=\\underline{\\underline{10.8}}$ cm$^2$", { left: true }),
        pin(70, 596, 400, 616, "(b) $\\therefore$ Area of parallelogram $PQRS = 10.8$ cm$^2$", { left: true }),
        pin(200, 614, 360, 632, "$\\therefore\\ 3h = 10.8$", { left: true }),
        pin(220, 630, 340, 650, "$h = \\underline{\\underline{3.6}}$", { left: true }),
      ],
    }],
  },

  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        // 253,653–413,775. Figure starts at x=430.
        pin(256, 656, 424, 680, "$\\scriptstyle\\text{(a) Area of }\\triangle ABC=\\frac{1}{2}\\times 10\\times 4.8\\,\\text{cm}^2$", { left: true }),
        pin(300, 678, 420, 698, "$=\\underline{\\underline{24}}$ cm$^2$", { left: true }),
        pin(256, 700, 424, 720, "$\\scriptstyle\\text{(b) }\\therefore\\ \\text{Area of }\\triangle ABC=24\\,\\text{cm}^2$", { left: true }),
        pin(300, 718, 424, 740, "$\\scriptstyle\\therefore\\ \\frac{1}{2}\\times 8\\times x=24$", { left: true }),
        pin(320, 738, 400, 758, "$x=\\underline{\\underline{6}}$", { left: true }),
      ],
    }],
  },

  {
    id: "q7",
    boxes: [{
      steps: [
        t("Trapezium $ABFG = \\dfrac{1}{2}[6 + (3 + 4 + 3)] \\times 4 = 32$ cm$^2$"),
        t("$\\triangle CDE = \\dfrac{1}{2} \\times 4 \\times z = 2z$ cm$^2$"),
        t("Polygon $ABCDEFG = 38$ cm$^2$, so $32 + 2z = 38$"),
        t("$z = \\underline{\\underline{3}}$"),
      ],
    }],
  },

  {
    id: "q8",
    boxes: [{
      steps: [
        t("Trapezium $ABCF = \\dfrac{1}{2}(5 + 9) \\times 2 = 14$ cm$^2$"),
        t("Rectangle $CDEF = 9y$ cm$^2$, shaded $= 86$ cm$^2$"),
        t("$14 + 9y = 86$, so $y = \\underline{\\underline{8}}$"),
      ],
    }],
  },

  {
    id: "q9",
    boxes: [
      {
        w: 175,
        steps: [
          t("Area of rectangle $AECB$"),
          m(`= 9 \\times 6${cm}`),
          m(`= 54${cm}`),
          t("Area of $\\triangle CDE$"),
          m(`= \\dfrac{1}{2} \\times 9 \\times x${cm}`),
          m(`= 4.5x${cm}`),
        ],
      },
      {
        w: 160,
        steps: [
          t("Area of polygon $ABCDE = 45$ cm$^2$"),
          m("54 - 4.5x = 45"),
          m("9 = 4.5x"),
          m("x = \\underline{\\underline{2}}"),
        ],
      },
    ],
  },

  {
    id: "q10",
    boxes: [{
      steps: [
        t("Trapezium $ABCH = \\dfrac{1}{2}[3 + (2 + 2 + 3)](3 + h) = 15 + 5h$ cm$^2$"),
        t("Parallelogram $DEFG = 2h$ cm$^2$, shaded $= 24$ cm$^2$"),
        t("$15 + 5h - 2h = 24$, so $h = \\underline{\\underline{3}}$"),
      ],
    }],
  },

  {
    id: "q11",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Common height $h$ cm. $\\triangle ACD = 5$ cm$^2$, so $\\dfrac{1}{2}xh = 5$ and $xh = 10$."),
          t(`$\\triangle ABC = \\dfrac{1}{2} \\times 3x \\times h = \\dfrac{1}{2} \\times 3 \\times 10 = \\underline{\\underline{15}}$ cm$^2$`),
        ],
      },
      {
        steps: [
          h("(b)"),
          t(`$\\triangle ABD = 5 + 15 = \\underline{\\underline{20}}$ cm$^2$`),
        ],
      },
    ],
  },

  {
    id: "q12",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Rectangle $ABGF = 9 \\times 6 = 54$ m$^2$"),
          t("Trapezium $EGCD = \\dfrac{1}{2}(5 + 7) \\times 4 = 24$ m$^2$"),
          t(`Lawn $= 54 + 24 = \\underline{\\underline{78}}$ m$^2$`),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("Total cost $= \\$15 \\times 78 = \\underline{\\underline{\\$1\\,170}}$"),
        ],
      },
    ],
  },

  {
    id: "q13",
    boxes: [
      {
        w: 210,
        steps: [
          h("(a)"),
          t("Area of parallelogram $ABCD$"),
          m(`= 22 \\times 20${m2}`),
          m(`= 440${m2}`),
          t("Area of parallelogram $PRSQ$"),
          m(`= 7 \\times 5${m2}`),
          m(`= 35${m2}`),
          t("Area of the office"),
          m(`= (440 + 35)${m2}`),
          m(`= \\underline{\\underline{475${m2}}}`),
        ],
      },
      {
        w: 190,
        steps: [
          h("(b)"),
          t("Area of the office"),
          m(`= 475${m2}`),
          m("= 475 \\times 10\\,000\\text{ cm}^2"),
          m("= 4\\,750\\,000\\text{ cm}^2"),
          t("The required total cost"),
          m("= \\$\\dfrac{0.3}{10} \\times 4\\,750\\,000"),
          m("= \\underline{\\underline{\\$142\\,500}}"),
        ],
      },
    ],
  },

  {
    id: "q14",
    boxes: [
      {
        w: 180,
        steps: [
          t("Area of the courtyard"),
          m(`= \\left[\\dfrac{1}{2}(4 + 6) \\times 5 + 10 \\times 3\\right]${m2}`),
          m(`= (25 + 30)${m2}`),
          m(`= 55${m2}`),
          t("Area of the garage"),
          m(`= \\left[6 \\times 4 + \\dfrac{1}{2}(3 + 2) \\times 2\\right]${m2}`),
          m(`= (24 + 5)${m2}`),
          m(`= 29${m2}`),
        ],
      },
      {
        w: 175,
        steps: [
          t("Total area of the two places"),
          m(`= (55 + 29)${m2}`),
          m(`= 84${m2}`),
          m("\\therefore\\ \\text{Total cost} = \\$(320 \\times 84)"),
          m("= \\$26\\,880"),
          m("< \\$28\\,000"),
          t("$\\therefore$ He has enough money to cover the floors of these places with cement."),
        ],
      },
    ],
  },

  {
    id: "q15",
    boxes: [{
      steps: [
        t("Rectangle $ABCD = 300$ cm$^2$. $\\triangle ABG = 90$, $\\triangle BCP = 50$, $\\triangle DPQ = 40$ cm$^2$"),
        t(`$\\triangle BPQ = 300 - 90 - 50 - 40 = \\underline{\\underline{120}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q16",
    boxes: [{
      steps: [
        t("Trapezium $ABCD = 91$ cm$^2$, $ABFE = 36$ cm$^2$, $EFCD = 28$ cm$^2$"),
        t(`Shaded $= 91 - 36 - 28 = \\underline{\\underline{27}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q17",
    boxes: [{
      steps: [
        t("Square $ABCG = 81$ cm$^2$, rectangle $CDEF = 280$ cm$^2$"),
        t("$\\triangle ABD = 103.5$ cm$^2$, $\\triangle DEF = 140$ cm$^2$"),
        t(`Shaded $= 81 + 280 - 103.5 - 140 = \\underline{\\underline{117.5}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q18",
    boxes: [
      {
        w: 170,
        steps: [
          h("(a)"),
          t("$AB = HG = 6$ m"),
          t("$BC = FE = DE = 8$ m"),
          t("$AC = 6 + 8 = \\underline{\\underline{14}}$ m"),
        ],
      },
      {
        w: 185,
        steps: [
          h("(b)"),
          t("Square $36$ + rectangle $128$"),
          t("$-$ $\\triangle ACD\\,56$ $-$ $\\triangle DEF\\,32$"),
          t(`Polygon $= \\underline{\\underline{76}}$ m$^2$`),
        ],
      },
    ],
  },

  {
    id: "q19",
    boxes: [
      {
        w: 200,
        steps: [
          h("(a)"),
          t("Trapezium $ABCG = \\dfrac{1}{2}(2 + y) \\times 8 = (8 + 4y)$ cm$^2$"),
          t("Parallelogram $BCDE = 12y$ cm$^2$, $\\triangle BCF = 3y$ cm$^2$"),
        ],
      },
      {
        w: 175,
        steps: [
          h("(b)"),
          t("$(8 + 4y) + 12y - 3y = 99$"),
          t("$8 + 13y = 99$, so $y = \\underline{\\underline{7}}$"),
        ],
      },
    ],
  },

  {
    id: "q20",
    boxes: [{
      steps: [
        t("$\\triangle ABC = 27$ cm$^2$, $\\triangle ABE = 21$ cm$^2$, $\\triangle ABD = 9$ cm$^2$"),
        t(`Shaded $= 27 + 21 - 9 = \\underline{\\underline{39}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q21",
    boxes: [{
      steps: [
        t("$\\triangle ABF = 77$ cm$^2$, $\\triangle DEH = 91$ cm$^2$, $\\triangle CFH = 6$ cm$^2$"),
        t(`Shaded $= 77 + 91 - 6 = \\underline{\\underline{162}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q22",
    boxes: [{
      steps: [
        t("Trapezium $ABEF = 33$ cm$^2$. $\\triangle ABH = \\triangle ABC = 24$ cm$^2$, $\\triangle ABD = \\triangle ABG = 16$ cm$^2$"),
        t("$\\triangle AGH = 8$ cm$^2$ and $\\triangle BCD = 8$ cm$^2$"),
        t(`Shaded $= 33 + 8 + 8 = \\underline{\\underline{49}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q23",
    boxes: [{
      steps: [
        t("Let $QR = x$ cm, so $RS = (100 - x)$ cm."),
        t("$\\triangle PUT = \\dfrac{1}{2}(108 - 33) \\times 100 = 3750$ cm$^2$"),
        t("Trapezium $PQRU = 60x$ cm$^2$, trapezium $URST = (2250 - 22.5x)$ cm$^2$"),
        t("Trapezium $PQST = \\dfrac{1}{2}(108 + 33) \\times 100 = 7050$ cm$^2$"),
        t("$3750 + 60x + (2250 - 22.5x) = 7050$"),
        t("$37.5x = 1050$, so $x = 28$"),
        t("$QR = \\underline{\\underline{28}}$ cm, $RS = \\underline{\\underline{72}}$ cm"),
      ],
    }],
  },

  {
    id: "q24",
    boxes: [
      {
        steps: [
          t("$\\triangle PMW$: $3x + 3y + 8 = 50$"),
          t("$\\triangle PQR$: $x + 2y + 8 = 32$"),
          t("$(1) \\times 2 - (2) \\times 3$"),
          m("3x = 12"),
          t("$\\therefore$ The shaded area is $3x = \\underline{\\underline{12}}$ cm$^2$."),
        ],
      },
      {
        steps: [
          t("Another way:"),
          m("\\text{Area} = 2 \\times \\triangle PMW - (\\triangle PQR + \\triangle LMN + \\triangle UVW) + \\triangle ABC"),
          m("= 2(50) - 3(32) + 8"),
          m(`= \\underline{\\underline{12${cm}}}`),
        ],
      },
    ],
  },
];

const UNDER = {
  q1: [8, 456],
  q2: [8, 96],
  q3: [8, 492],
  q4: [8, 96],
  q5: [8, 514],
  q6: [8, 674],
  q7: [8, 86],
  q8: [8, 224],
  q9: [8, 350],
  q10: [8, 508],
  q11: [542, 608],
  q12: [8, 86],
  q13: [8, 266],
  q14: [8, 548],
  q15: [8, 112],
  q16: [8, 278],
  q17: [8, 440],
  q18: [8, 636],
  q19: [8, 98],
  q20: [8, 320],
  q21: [8, 476],
  q22: [8, 610],
  q23: [8, 122],
  q24: [8, 446],
};
const GRAPHIC = new Set(["q2", "q4", "q6", "q19", "q23", "q24"]);
const PACK = new Set(["q2", "q4", "q7", "q9", "q11", "q12", "q13", "q14", "q15", "q17", "q18", "q19", "q23", "q24"]);
const SCALE = { q2: 0.86, q4: 0.78, q6: 0.94, q9: 0.94, q10: 0.9, q12: 0.84 };

for (const s of SOLUTIONS) {
  s.ctlAt = UNDER[s.id];
  // One column. A graphic button is the fifth button, still under the play button.
  s.ctlRows = GRAPHIC.has(s.id) ? 5 : 4;
  if (PACK.has(s.id)) s.pack = true;
  if (SCALE[s.id]) s.scale = SCALE[s.id];
}
