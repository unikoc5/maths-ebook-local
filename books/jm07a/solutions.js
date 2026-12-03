/**
 * Worked solutions for JM07 (A) Areas and Volumes I, following the teacher's ANS.
 * Field reference: docs/02-book-format.md. House style: docs/03-authoring-style.md.
 * Scattered answers sit in the teacher's red boxes (pins). Column answers flow in the blank beside the figure.
 */

import { pin } from "../../engine/authoring.js";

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
        // Printed vertices: parallelogram ABEF (8 by 7) and trapezium BCDE (parallel sides 8 and 12, width 11).
        pin(98, 100, 400, 124, "Area of the figure = area of $ABEF$ + area of $BCDE$", { left: true }),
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
        pin(350, 534, 450, 550, "Area", { left: true }),
        pin(350, 550, 452, 584, "$={\\scriptstyle 7\\times 10-\\dfrac{5\\times 4}{2}}$", { left: true }),
        pin(350, 584, 450, 606, "$=60$ cm$^2$", { left: true }),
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
        // (a) has no vertex letters on the question. Same filling: whole triangle minus the corner.
        pin(104, 116, 210, 136, "$\\scriptstyle\\text{Whole }=\\frac{1}{2}(11+3)\\times 8$", { left: true }),
        pin(104, 136, 210, 154, "$=56$ cm$^2$", { left: true }),
        pin(218, 116, 328, 136, "$\\scriptstyle\\text{Corner }=\\frac{1}{2}\\times 3\\times 4$", { left: true }),
        pin(218, 136, 328, 154, "$=6$ cm$^2$", { left: true }),
        pin(336, 116, 448, 136, "$\\scriptstyle\\text{Shaded }=56-6$", { left: true }),
        pin(336, 136, 448, 154, "$=\\underline{\\underline{50}}$ cm$^2$", { left: true }),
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
        pin(70, 552, 400, 570, "(a) Area of parallelogram $PQRS = 4 \\times 2.7$ cm$^2$", { left: true }),
        pin(200, 568, 390, 586, "$=\\underline{\\underline{10.8}}$ cm$^2$", { left: true }),
        pin(70, 586, 400, 604, "(b) $\\because$ Area of parallelogram $PQRS = 10.8$ cm$^2$", { left: true }),
        pin(200, 602, 360, 620, "$\\therefore\\ 3h = 10.8$", { left: true }),
        pin(220, 618, 340, 636, "$h = \\underline{\\underline{3.6}}$", { left: true }),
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
        pin(256, 700, 424, 720, "$\\scriptstyle\\text{(b) }\\because\\ \\text{Area of }\\triangle ABC=24\\,\\text{cm}^2$", { left: true }),
        pin(300, 718, 424, 740, "$\\scriptstyle\\therefore\\ \\frac{1}{2}\\times 8\\times x=24$", { left: true }),
        pin(320, 738, 400, 758, "$x=\\underline{\\underline{6}}$", { left: true }),
      ],
    }],
  },

  {
    id: "q7",
    links: [
      { key: "z", color: "amber", note: "shaded area is 38 cm²", q: ["the area of the shaded region is 38 cm2"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(68, 100, 188, 118, "Trapezium $ABFG$", { left: true }),
        pin(68, 118, 188, 142, "$\\scriptstyle=\\dfrac{1}{2}[6+(3+4+3)]\\times 4$", { left: true }),
        pin(68, 142, 188, 160, "$=32$ cm$^2$", { left: true }),
        pin(68, 160, 188, 184, "$\\scriptstyle\\triangle CDE=2z$ cm$^2$", { left: true }),
        pin(196, 100, 390, 118, "Polygon $ABCDEFG=38$ cm$^2$", { left: true }),
        pin(200, 118, 360, 136, "$32+2z=38$", { left: true }),
        pin(200, 136, 320, 154, "$2z=6$", { left: true }),
        pin(200, 154, 320, 174, "$z=$ [[z|$\\underline{\\underline{3}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q8",
    links: [
      { key: "y", color: "amber", note: "shaded area is 86 cm²", q: ["the area of the shaded region is 86 cm2"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(68, 226, 430, 250, "Trapezium $ABCF=\\tfrac{1}{2}(5+9)\\times 2=14$ cm$^2$", { left: true }),
        pin(68, 264, 280, 284, "Area of rectangle $CDEF=9y$ cm$^2$", { left: true }),
        pin(68, 284, 280, 304, "Shaded region $=86$ cm$^2$", { left: true }),
        pin(68, 304, 190, 322, "$14+9y=86$", { left: true }),
        pin(200, 304, 320, 322, "$9y=72$", { left: true }),
        pin(68, 322, 200, 340, "$y=$ [[y|$\\underline{\\underline{8}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q9",
    links: [
      { key: "x", color: "amber", note: "shaded area is 45 cm²", q: ["the area of the shaded region is 45 cm2"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(62, 368, 230, 386, "Area of rectangle $AECB$", { left: true }),
        pin(62, 386, 230, 404, "$=9\\times 6=54$ cm$^2$", { left: true }),
        pin(62, 404, 250, 424, "Area of $\\triangle CDE=\\dfrac{1}{2}\\times 9\\times x$", { left: true }),
        pin(62, 424, 220, 442, "$=4.5x$ cm$^2$", { left: true }),
        pin(250, 368, 430, 386, "Area of polygon $ABCDE=45$ cm$^2$", { left: true }),
        pin(250, 386, 420, 406, "$54-4.5x=45$", { left: true }),
        pin(250, 406, 380, 424, "$9=4.5x$", { left: true }),
        pin(250, 424, 380, 444, "$x=$ [[x|$\\underline{\\underline{2}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q10",
    links: [
      { key: "h", color: "amber", note: "shaded area is 24 cm²", q: ["the area of the shaded region is 24 cm2"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(66, 508, 230, 526, "Area of trapezium $ABCH$", { left: true }),
        pin(66, 526, 250, 548, "$=\\dfrac{1}{2}[3+(2+2+3)](3+h)$", { left: true }),
        pin(66, 548, 220, 564, "$=5(3+h)=(15+5h)$ cm$^2$", { left: true }),
        pin(250, 508, 450, 526, "Parallelogram $DEFG=2h$ cm$^2$", { left: true }),
        pin(250, 526, 450, 544, "Shaded region $=24$ cm$^2$", { left: true }),
        pin(250, 544, 450, 562, "$15+5h-2h=24$", { left: true }),
        pin(250, 562, 400, 578, "$3h=9$, so $h=$ [[h|$\\underline{\\underline{3}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q11",
    links: [
      { key: "acd", color: "pink", note: "$\\triangle ACD=5$ cm²", q: ["the area of", "is 5 cm2"] },
      { key: "bc", color: "blue", note: "$BC=3x$ cm", q: ["BC= 3x cm"] },
      { key: "cd", color: "green", note: "$CD=x$ cm", q: ["CD= x cm"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(98, 676, 260, 694, "(a) Common height $h$.", { left: true }),
        pin(98, 694, 260, 712, "Let $h$ cm be that height.", { left: true }),
        pin(98, 712, 270, 730, "Area of $\\triangle ACD=$ [[acd|$5$]] cm$^2$", { left: true }),
        pin(98, 730, 270, 750, "$\\frac{1}{2}\\times$ [[cd|$x$]] $\\times h=5$, so $xh=10$", { left: true }),
        pin(280, 676, 470, 696, "Area of $\\triangle ABC=\\frac{1}{2}\\times$ [[bc|$3x$]] $\\times h$", { left: true }),
        pin(280, 696, 450, 716, "$=\\frac{1}{2}\\times 3\\times 10=\\underline{\\underline{15}}$ cm$^2$", { left: true }),
        pin(280, 730, 470, 750, "(b) $\\triangle ABD=\\triangle ACD+\\triangle ABC$", { left: true }),
        pin(280, 750, 440, 770, "$=(5+15)=\\underline{\\underline{20}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q12",
    links: [
      { key: "lawn", color: "pink", note: "area of the lawn", q: ["Find the area of the lawn"] },
      { key: "cost", color: "amber", note: "\\$15 for each m²", q: ["mowing each m2 of the lawn is $15"] },
      { key: "tot", color: "blue", note: "total cost to mow", q: ["the total cost required to mow the lawn"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(78, 140, 300, 158, "(a) Rectangle $=9\\times 6=54$ m$^2$", { left: true }),
        pin(78, 158, 340, 176, "Right-hand piece: sides $(9-4)=5$ m and $7$ m", { left: true }),
        pin(78, 176, 300, 194, "width $(10-6)=4$ m", { left: true }),
        pin(78, 194, 320, 214, "$=\\dfrac{1}{2}(5+7)\\times 4=24$ m$^2$", { left: true }),
        pin(78, 214, 400, 232, "Area of the lawn $=(54+24)=$ [[lawn|$\\underline{\\underline{78}}$]] m$^2$", { left: true }),
        pin(78, 232, 430, 252, "(b) Total cost = [[cost|\\$15]] $\\times 78=$ [[tot|$\\underline{\\underline{1\\,170}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q13",
    links: [
      { key: "off", color: "pink", note: "area of the office", q: ["Find the area of the office"] },
      { key: "paint", color: "amber", note: "\\$0.3 per 10 cm²", q: ["costs $0.3 to paint each area of 10 cm2"] },
      { key: "bill", color: "blue", note: "total cost of painting", q: ["total cost of painting the floor of the office"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(78, 326, 430, 344, "(a) Parallelogram $ABCD=22\\times 20=440$ m$^2$", { left: true }),
        pin(78, 344, 400, 362, "Parallelogram $PRSQ=7\\times 5=35$ m$^2$", { left: true }),
        pin(78, 362, 420, 382, "Office $=ABCD+PRSQ$", { left: true }),
        pin(78, 382, 300, 400, "$=(440+35)=$ [[off|$\\underline{\\underline{475}}$]] m$^2$", { left: true }),
        pin(200, 408, 400, 426, "(b) Area of the office $=475$ m$^2$", { left: true }),
        pin(200, 426, 400, 444, "$=475\\times 10\\,000=4\\,750\\,000$ cm$^2$", { left: true }),
        pin(200, 444, 450, 464, "Total cost = [[paint|\\$0.3]] $/10\\times 4\\,750\\,000$", { left: true }),
        pin(200, 464, 420, 484, "= [[bill|$\\underline{\\underline{\\$142\\,500}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q14",
    links: [
      { key: "rate", color: "amber", note: "\\$320 per m²", q: ["each m2 of the floors with cement is $320"] },
      { key: "has", color: "blue", note: "he has \\$28 000", q: ["Brian has $28 000"] },
      { key: "ask", color: "pink", note: "enough money?", q: ["enough money to cover"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(58, 590, 230, 608, "Area of the courtyard", { left: true }),
        pin(58, 608, 240, 630, "$=\\left[\\dfrac{1}{2}(4+6)\\times 5+10\\times 3\\right]$ m$^2$", { left: true }),
        pin(58, 630, 210, 648, "$5=8-3$, $6=10-4$", { left: true }),
        pin(58, 648, 210, 666, "$=(25+30)=55$ m$^2$", { left: true }),
        pin(58, 666, 230, 684, "Area of the garage", { left: true }),
        pin(58, 684, 240, 706, "$=\\left[6\\times 4+\\dfrac{1}{2}(3+2)\\times 2\\right]$ m$^2$", { left: true }),
        pin(58, 706, 210, 724, "$=(24+5)=29$ m$^2$", { left: true }),
        pin(248, 590, 440, 608, "Total area $=(55+29)=84$ m$^2$", { left: true }),
        pin(248, 608, 450, 628, "Cost = [[rate|\\$320]] $\\times 84=$ \\$26\\,880", { left: true }),
        pin(248, 628, 400, 646, "$<$ [[has|\\$28\\,000]]", { left: true }),
        pin(248, 646, 440, 682, "$\\therefore$ He has [[ask|enough money]].", { left: true }),
      ],
    }],
  },

  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        pin(68, 124, 210, 144, "Area of rectangle $ABCD$", { left: true }),
        pin(68, 144, 210, 162, "$=15\\times 20=300$ cm$^2$", { left: true }),
        pin(68, 162, 220, 182, "Area of $\\triangle ABQ$", { left: true }),
        pin(68, 182, 220, 202, "$=\\dfrac{1}{2}\\times 12\\times 15=90$ cm$^2$", { left: true }),
        pin(220, 124, 400, 144, "Area of $\\triangle BCP$", { left: true }),
        pin(220, 144, 400, 164, "$=\\dfrac{1}{2}\\times 20\\times(15-10)=50$ cm$^2$", { left: true }),
        pin(220, 164, 400, 184, "Area of $\\triangle DPQ$", { left: true }),
        pin(220, 184, 400, 204, "$=\\dfrac{1}{2}\\times(20-12)\\times 10=40$ cm$^2$", { left: true }),
        pin(68, 204, 400, 224, "$\\therefore$ Area of $\\triangle BPQ=(300-90-50-40)=\\underline{\\underline{120}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        pin(68, 284, 250, 304, "Area of trapezium $ABCD$", { left: true }),
        pin(68, 304, 260, 324, "$=\\dfrac{1}{2}(5+9)(6+7)=91$ cm$^2$", { left: true }),
        pin(68, 324, 248, 342, "Trapezium $ABFE$", { left: true }),
        pin(68, 342, 248, 360, "$=\\dfrac{1}{2}(9+3)\\times 6=36$ cm$^2$", { left: true }),
        pin(260, 284, 450, 304, "Area of trapezium $EFCD$", { left: true }),
        pin(260, 304, 450, 324, "$=\\dfrac{1}{2}(3+5)\\times 7=28$ cm$^2$", { left: true }),
        pin(260, 324, 450, 348, "Shaded $=(91-36-28)=\\underline{\\underline{27}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        pin(112, 442, 310, 460, "Square $ABCG=9\\times 9=81$ cm$^2$", { left: true }),
        pin(112, 460, 330, 478, "Rectangle $CDEF=14\\times 20=280$ cm$^2$", { left: true }),
        pin(112, 478, 340, 498, "$\\triangle ABD=\\dfrac{1}{2}(14+9)\\times 9=103.5$ cm$^2$", { left: true }),
        pin(112, 498, 330, 516, "$\\triangle DEF=\\dfrac{1}{2}\\times 14\\times 20=140$ cm$^2$", { left: true }),
        pin(112, 520, 340, 538, "Shaded $=81+280-103.5-140$", { left: true }),
        pin(112, 538, 300, 556, "$=\\underline{\\underline{117.5}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        pin(68, 632, 250, 650, "(a) $AB=HG=6$ m", { left: true }),
        pin(68, 650, 270, 670, "$BC=FE=DE=\\dfrac{1}{2}\\times 16=8$ m", { left: true }),
        pin(68, 670, 260, 690, "$AC=AB+BC=(6+8)=\\underline{\\underline{14}}$ m", { left: true }),
        pin(270, 632, 450, 650, "(b) Square $ABGH=36$ m$^2$", { left: true }),
        pin(270, 650, 450, 668, "Rectangle $BCEF=128$ m$^2$", { left: true }),
        pin(270, 668, 450, 686, "$\\triangle ACD=56$ m$^2$", { left: true }),
        pin(270, 686, 450, 704, "$\\triangle DEF=32$ m$^2$", { left: true }),
        pin(270, 708, 450, 726, "Polygon $=36+128-56-32$", { left: true }),
        pin(270, 726, 400, 744, "$=\\underline{\\underline{76}}$ m$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q19",
    links: [
      { key: "poly", color: "amber", note: "polygon is 99 cm²", q: ["the area of the polygon ABCDEFG is 99 cm2"] },
      { key: "terms", color: "blue", note: "express in $y$", q: ["in terms of y"] },
      { key: "yv", color: "pink", note: "find $y$", q: ["Find the value of y"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(74, 158, 280, 176, "(a) Area of trapezium $ABCG$", { left: true }),
        pin(74, 176, 300, 198, "$=\\dfrac{1}{2}(2+y)\\times 8=$ [[terms|$8+4y$]] cm$^2$", { left: true }),
        pin(74, 198, 300, 216, "Parallelogram $BCDE=12y$ cm$^2$", { left: true }),
        pin(74, 216, 240, 236, "$\\triangle BCF=3y$ cm$^2$", { left: true }),
        pin(250, 224, 440, 244, "(b) Polygon $ABCDEFG=$ [[poly|$99$]] cm$^2$", { left: true }),
        pin(250, 244, 420, 262, "$(8+4y)+12y-3y=99$", { left: true }),
        pin(250, 262, 400, 280, "$8+13y=99$", { left: true }),
        pin(250, 280, 420, 298, "$13y=91$, so $y=$ [[yv|$\\underline{\\underline{7}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        pin(74, 332, 230, 352, "Area of $\\triangle ABC$", { left: true }),
        pin(74, 352, 240, 372, "$=\\dfrac{1}{2}\\times 6\\times(3+6)=27$ cm$^2$", { left: true }),
        pin(74, 372, 240, 392, "Area of $\\triangle ABE$", { left: true }),
        pin(74, 392, 230, 412, "$=\\dfrac{1}{2}\\times 6\\times 7=21$ cm$^2$", { left: true }),
        pin(74, 412, 236, 432, "$\\scriptstyle\\triangle ABD=\\tfrac{1}{2}\\times 6\\times 3=9$ cm$^2$", { left: true }),
        pin(248, 364, 450, 386, "Shaded region", { left: true }),
        pin(248, 386, 450, 408, "$=\\triangle ABC+\\triangle ABE-\\triangle ABD$", { left: true }),
        pin(240, 408, 430, 428, "$=(27+21-9)=\\underline{\\underline{39}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        pin(74, 480, 250, 500, "Area of $\\triangle ABF$", { left: true }),
        pin(74, 500, 260, 520, "$=\\dfrac{1}{2}\\times(10+4)\\times 11=77$ cm$^2$", { left: true }),
        pin(74, 520, 260, 540, "Area of $\\triangle DEH$", { left: true }),
        pin(74, 540, 242, 560, "$=\\dfrac{1}{2}(4+9)\\times 14=91$ cm$^2$", { left: true }),
        pin(74, 560, 240, 580, "$\\scriptstyle\\triangle CFH=\\tfrac{1}{2}\\times 4\\times 3=6$ cm$^2$", { left: true }),
        pin(252, 544, 450, 566, "Shaded $=\\triangle ABF+\\triangle DEH-\\triangle CFH$", { left: true }),
        pin(250, 566, 430, 588, "$=(77+91-6)=\\underline{\\underline{162}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        pin(74, 620, 242, 638, "Trapezium $ABEF$", { left: true }),
        pin(74, 638, 242, 658, "$=\\dfrac{1}{2}(3+8)(4+2)=33$ cm$^2$", { left: true }),
        pin(74, 658, 242, 678, "$\\triangle ABC-\\triangle ABH$", { left: true }),
        pin(74, 678, 242, 698, "$=\\dfrac{1}{2}\\times 8\\times 6-\\dfrac{1}{2}\\times 8\\times 4$", { left: true }),
        pin(74, 698, 242, 716, "$=24-16=8$ cm$^2$ ($\\triangle AGH$)", { left: true }),
        pin(252, 632, 450, 652, "$\\triangle ABC-\\triangle ABD$", { left: true }),
        pin(250, 652, 450, 672, "$=24-16=8$ cm$^2$ ($\\triangle BCD$)", { left: true }),
        pin(110, 732, 450, 752, "Shaded $=ABEF+\\triangle AGH+\\triangle BCD$", { left: true }),
        pin(110, 752, 380, 772, "$=(33+8+8)=\\underline{\\underline{49}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q23",
    links: [
      { key: "ask", color: "purple", note: "find $QR$ and $RS$", q: ["of QR and RS"] },
      { key: "fold", color: "blue", note: "$UR\\perp QS$", q: ["UR⊥QS"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(50, 156, 300, 174, "Let $x$ cm be $QR$, with [[fold|$UR\\perp QS$]].", { left: true }),
        pin(50, 174, 270, 192, "Then the length of $RS$ is $(100-x)$ cm.", { left: true }),
        pin(50, 192, 280, 214, "Area of $\\triangle PUT=\\dfrac{1}{2}\\times(108-33)\\times 100$", { left: true }),
        pin(50, 214, 230, 232, "$=3750$ cm$^2$", { left: true }),
        pin(50, 232, 280, 254, "Area of trapezium $PQRU=\\dfrac{1}{2}(12+108)\\times x$", { left: true }),
        pin(50, 254, 200, 272, "$=60x$ cm$^2$", { left: true }),
        pin(50, 272, 200, 294, "Trapezium $URST$", { left: true }),
        pin(50, 294, 200, 314, "$\\scriptstyle=\\dfrac{1}{2}(12+33)(100-x)$", { left: true }),
        pin(50, 314, 200, 332, "$=(2250-22.5x)$ cm$^2$", { left: true }),
        pin(210, 262, 430, 282, "Area of trapezium $PQST$", { left: true }),
        pin(210, 282, 430, 304, "$=\\dfrac{1}{2}(108+33)\\times 100=7050$ cm$^2$", { left: true }),
        pin(210, 304, 430, 322, "$3750+60x+(2250-22.5x)=7050$", { left: true }),
        pin(210, 322, 400, 340, "$6000+37.5x=7050$", { left: true }),
        pin(210, 340, 380, 358, "$37.5x=1050$", { left: true }),
        pin(210, 358, 360, 376, "$x=28$", { left: true }),
        pin(210, 376, 430, 396, "The length of $QR=$ [[ask|$\\underline{\\underline{28}}$]] cm", { left: true }),
        pin(210, 396, 420, 414, "The length of $RS=(100-28)=\\underline{\\underline{72}}$ cm", { left: true }),
      ],
    }],
  },

  {
    id: "q24",
    links: [
      { key: "each", color: "blue", note: "each small triangle is 32 cm²", q: ["32 cm2 each"] },
      { key: "pmw", color: "pink", note: "$\\triangle PMW=50$ cm²", q: ["50 cm2"] },
      { key: "abc", color: "green", note: "$\\triangle ABC=8$ cm²", q: ["8 cm2"] },
      { key: "sh", color: "amber", note: "total shaded area", q: ["shaded regions"] },
    ],
    boxes: [{
      bare: true,
      steps: [
        pin(98, 512, 420, 532, "Let $x$ cm$^2$ be one shaded piece and $y$ cm$^2$ one white piece.", { left: true }),
        pin(98, 532, 430, 552, "$\\triangle PMW$: $3x+3y+$ [[abc|$8$]] = [[pmw|$50$]] $(1)$", { left: true }),
        pin(98, 552, 420, 572, "$\\triangle PQR$: $x+2y+8=$ [[each|$32$]] $(2)$", { left: true }),
        pin(98, 572, 300, 592, "$(1)\\times 2-(2)\\times 3$", { left: true }),
        pin(98, 592, 260, 612, "$3x=12$", { left: true }),
        pin(98, 612, 420, 632, "$\\therefore$ The shaded area is $3x=$ [[sh|$\\underline{\\underline{12}}$]] cm$^2$.", { left: true }),
        pin(114, 684, 450, 704, "Another way: $2(\\triangle PMW)-3(32)+\\triangle ABC$", { left: true }),
        pin(114, 704, 360, 724, "$=2(50)-3(32)+8$", { left: true }),
        pin(114, 724, 320, 744, "$=\\underline{\\underline{12}}$ cm$^2$", { left: true }),
      ],
    }],
  },
];

const UNDER = {
  q1: [8, 456],
  q2: [8, 96],
  q3: [8, 492],
  q4: [8, 96],
  q5: [8, 514],
  q6: [8, 674],
  q7: [8, 100],
  q8: [8, 226],
  q9: [8, 368],
  q10: [8, 508],
  q11: [8, 690],
  q12: [8, 140],
  q13: [8, 326],
  q14: [8, 600],
  q15: [8, 124],
  q16: [8, 284],
  q17: [8, 442],
  q18: [8, 632],
  q19: [8, 158],
  q20: [8, 332],
  q21: [8, 480],
  q22: [8, 620],
  q23: [8, 156],
  q24: [8, 500],
};
const GRAPHIC = new Set(["q2", "q4", "q6", "q11", "q14", "q17", "q18", "q19", "q23", "q24"]);
const GUIDE = new Set(["q19", "q23", "q24"]);
const SCALE = { q2: 0.86, q4: 0.78, q6: 0.94 };

for (const s of SOLUTIONS) {
  s.ctlAt = UNDER[s.id];
  // One column: 4 step buttons, plus graphic, plus a guide when the question has one.
  s.ctlRows = 4 + (GRAPHIC.has(s.id) ? 1 : 0) + (GUIDE.has(s.id) ? 1 : 0);
  s.pack = true;
  if (SCALE[s.id]) s.scale = SCALE[s.id];
}
