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
        pin(78.0, 560.0, 188.0, 580.0, "Area", { left: true }),
        pin(78.0, 582.5, 188.0, 602.5, "$= 5 \\times 7 + 13 \\times 13$", { left: true }),
        pin(78.0, 605.0, 188.0, 625.0, "$= 204$ cm$^2$", { left: true }),
        // (b) red box 339.3,536.8–451.1,615.4. Figure (b) starts at x=458, so this line is scriptstyle. Double line under 45 only.
        pin(330.0, 540.0, 456.0, 576.0, "$={\\scriptstyle[\\frac{1}{2}\\times(4+6)\\times 3+5\\times 6]\\,\\text{m}^2}$", { left: true }),
        pin(342.0, 578.5, 450.0, 598.5, "$=(15+30)$ m$^2$", { left: true }),
        pin(342.0, 601.0, 450.0, 625.0, "$=\\underline{\\underline{45}}$ m$^2$", { left: true }),
        // (c) red box 78.5,695.6–183.3,773.2. The figure starts at x=197. Double line under 54 only.
        pin(78.0, 698.0, 194.0, 732.0, "$={\\scriptstyle(8\\times 6+\\frac{1}{2}\\times 4\\times 3)\\,\\text{cm}^2}$", { left: true }),
        pin(80.0, 734.5, 182.0, 754.5, "$=(48+6)$ cm$^2$", { left: true }),
        pin(80.0, 757.0, 182.0, 777.0, "$=\\underline{\\underline{54}}$ cm$^2$", { left: true }),
        // (d) red box 356.1,718.2–462.2,768.2, blank underneath. No underline on 120.
        pin(358.0, 718.0, 540.0, 734.0, "Area", { left: true }),
        pin(358.0, 736.5, 540.0, 768.5, "$=\\tfrac{5\\times 12}{2}+\\tfrac{(13+7)\\times 9}{2}$", { left: true }),
        pin(358.0, 771.0, 540.0, 791.0, "$=120$ cm$^2$", { left: true }),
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
        pin(98.0, 100.0, 400.0, 124.0, "Area of the figure = area of $ABEF$ + area of $BCDE$", { left: true }),
        pin(98.0, 126.5, 360.0, 154.5, "$=\\left[8\\times 7+\\tfrac{1}{2}\\times(8+12)\\times 11\\right]$ cm$^2$", { left: true }),
        pin(98.0, 157.5, 220.0, 175.5, "$=\\underline{\\underline{166}}$ cm$^2$", { left: true }),
        // (b) 94,185–256,272. Figure starts at x=452. Double line under 144.
        pin(98.0, 188.0, 280.0, 210.0, "Area of the figure", { left: true }),
        pin(98.0, 212.5, 360.0, 234.5, "= area of $FABE$ + area of $CDEB$", { left: true }),
        pin(98.0, 237.0, 420.0, 265.0, "$=\\left[\\tfrac{1}{2}\\times(6+15)\\times 8+\\tfrac{1}{2}\\times(15+9)\\times 5\\right]$ cm$^2$", { left: true }),
        pin(98.0, 268.0, 230.0, 286.0, "$=\\underline{\\underline{144}}$ cm$^2$", { left: true }),
        // (c) three columns in 94,300–436,358. Figure starts at x=459.
        pin(98.0, 303.0, 210.0, 321.0, "$\\scriptstyle\\text{Area of rectangle }ABCD$", { left: true }),
        pin(98.0, 323.5, 210.0, 343.5, "$=2\\times 7$ cm$^2$", { left: true }),
        pin(98.0, 346.0, 210.0, 365.0, "$=14$ cm$^2$", { left: true }),
        pin(214.0, 303.0, 330.0, 321.0, "$\\scriptstyle\\text{Area of trapezium }DEFG$", { left: true }),
        pin(214.0, 323.5, 330.0, 351.5, "$={\\scriptstyle\\tfrac{1}{2}(2+4)\\times 5\\,\\text{cm}^2}$", { left: true }),
        pin(214.0, 354.0, 330.0, 372.0, "$=15$ cm$^2$", { left: true }),
        pin(334.0, 303.0, 452.0, 321.0, "$\\scriptstyle\\text{Area of polygon }ABCDEFG$", { left: true }),
        pin(334.0, 323.5, 452.0, 343.5, "$=(14+15)$ cm$^2$", { left: true }),
        pin(334.0, 346.0, 452.0, 365.0, "$=\\underline{29}$ cm$^2$", { left: true }),
        // (d) two columns in 98,389–440,461. Figure starts at x=459.
        pin(98.0, 392.0, 272.0, 414.0, "$\\tiny\\text{Area of }\\triangle ABC=\\tfrac{1}{2}\\times 4\\times 10\\,\\text{cm}^2$", { left: true }),
        pin(98.0, 416.5, 200.0, 432.5, "$=20$ cm$^2$", { left: true }),
        pin(276.0, 392.0, 456.0, 414.0, "$\\tiny\\text{Area of }\\triangle DEF=\\tfrac{1}{2}\\times 8\\times 6\\,\\text{cm}^2$", { left: true }),
        pin(276.0, 416.5, 400.0, 432.5, "$=24$ cm$^2$", { left: true }),
        pin(98.0, 435.0, 272.0, 457.0, "$\\tiny\\text{Area of trapezium }ACDF=\\tfrac{1}{2}\\times(6+10)\\times 4\\,\\text{cm}^2$", { left: true }),
        pin(98.0, 459.5, 200.0, 477.5, "$=32$ cm$^2$", { left: true }),
        pin(276.0, 435.0, 456.0, 457.0, "$\\tiny\\therefore\\ \\text{Area of quadrilateral }ABEF=(20+32+24)\\,\\text{cm}^2$", { left: true }),
        pin(276.0, 459.5, 400.0, 477.5, "$=\\underline{\\underline{76}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        // (a) 90,563–192,613. The figure ends at y=580, so the fraction line sits below it.
        pin(92.0, 566.0, 190.0, 584.0, "Area", { left: true }),
        pin(92.0, 586.5, 250.0, 622.5, "$={\\scriptstyle\\tfrac{(12+20)\\times 8}{2}-\\tfrac{4\\times 8}{2}}$", { left: true }),
        pin(92.0, 625.0, 190.0, 645.0, "$=112$ cm$^2$", { left: true }),
        // (b) 348,531–455,610. Figure starts at x=460.
        pin(350.0, 534.0, 450.0, 550.0, "Area", { left: true }),
        pin(350.0, 552.5, 452.0, 586.5, "$={\\scriptstyle 7\\times 10-\\tfrac{5\\times 4}{2}}$", { left: true }),
        pin(350.0, 589.0, 450.0, 611.0, "$=60$ cm$^2$", { left: true }),
        // (c) 93,690–202,752. Figure starts at x=211.
        pin(96.0, 694.0, 200.0, 714.0, "Area", { left: true }),
        pin(96.0, 716.5, 206.0, 750.5, "$={\\scriptstyle 18\\times 10-\\tfrac{7\\times 12}{2}}$", { left: true }),
        pin(96.0, 753.0, 200.0, 771.0, "$=138$ cm$^2$", { left: true }),
        // (d) 360,692–460,752. Figure starts at x=470.
        pin(362.0, 694.0, 456.0, 714.0, "Area", { left: true }),
        pin(362.0, 716.5, 458.0, 750.5, "$={\\scriptstyle\\tfrac{20\\times 13}{2}-8\\times 6}$", { left: true }),
        pin(362.0, 753.0, 456.0, 771.0, "$=82$ cm$^2$", { left: true }),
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
        pin(104.0, 116.0, 210.0, 136.0, "$\\scriptstyle\\text{Whole }=\\frac{1}{2}(11+3)\\times 8$", { left: true }),
        pin(104.0, 138.5, 210.0, 156.5, "$=56$ cm$^2$", { left: true }),
        pin(218.0, 116.0, 328.0, 136.0, "$\\scriptstyle\\text{Corner }=\\frac{1}{2}\\times 3\\times 4$", { left: true }),
        pin(218.0, 138.5, 328.0, 156.5, "$=6$ cm$^2$", { left: true }),
        pin(336.0, 116.0, 448.0, 136.0, "$\\scriptstyle\\text{Shaded }=56-6$", { left: true }),
        pin(336.0, 138.5, 448.0, 156.5, "$=\\underline{\\underline{50}}$ cm$^2$", { left: true }),
        // (b) 102,197–434,272. Figure starts at x=465.
        pin(104.0, 200.0, 300.0, 222.0, "$\\scriptstyle\\text{Area of trapezium }ABCD=\\frac{1}{2}\\times(6+13)\\times 10\\,\\text{cm}^2$", { left: true }),
        pin(104.0, 224.5, 220.0, 242.5, "$=95$ cm$^2$", { left: true }),
        pin(104.0, 245.0, 308.0, 267.0, "$\\scriptstyle\\text{Area of trapezium }EFGH=\\frac{1}{2}\\times(5+9)\\times(10-1-1)\\,\\text{cm}^2$", { left: true }),
        pin(104.0, 269.5, 220.0, 287.5, "$=56$ cm$^2$", { left: true }),
        pin(312.0, 228.0, 458.0, 252.0, "$\\scriptstyle\\therefore\\ \\text{Area of the shaded region}=(95-56)\\,\\text{cm}^2$", { left: true }),
        pin(312.0, 254.5, 430.0, 276.5, "$=\\underline{\\underline{39}}$ cm$^2$", { left: true }),
        // (c) 102,290–428,366. Figure starts at x=466.
        pin(104.0, 294.0, 300.0, 316.0, "$\\scriptstyle\\text{Area of trapezium }ABDE=\\frac{1}{2}\\times(5+13)\\times(6+6)\\,\\text{cm}^2$", { left: true }),
        pin(104.0, 318.5, 220.0, 336.5, "$=108$ cm$^2$", { left: true }),
        pin(104.0, 339.0, 300.0, 361.0, "$\\scriptstyle\\text{Area of }\\triangle CDE=\\frac{1}{2}\\times 6\\times 13\\,\\text{cm}^2$", { left: true }),
        pin(104.0, 363.5, 220.0, 381.5, "$=39$ cm$^2$", { left: true }),
        pin(312.0, 324.0, 460.0, 348.0, "$\\scriptstyle\\therefore\\ \\text{Area of the shaded region}=(108-39)\\,\\text{cm}^2$", { left: true }),
        pin(312.0, 350.5, 430.0, 372.5, "$=\\underline{\\underline{69}}$ cm$^2$", { left: true }),
        // (d) 98,390–448,467. Figure starts at x=457.
        pin(100.0, 392.0, 248.0, 414.0, "$\\scriptstyle\\text{Area of rectangle }ABCD=18\\times 24\\,\\text{cm}^2$", { left: true }),
        pin(100.0, 416.5, 200.0, 434.5, "$=432$ cm$^2$", { left: true }),
        pin(252.0, 392.0, 448.0, 414.0, "$\\scriptstyle\\text{Area of }\\triangle ABE=\\frac{1}{2}\\times 24\\times(18-10)\\,\\text{cm}^2$", { left: true }),
        pin(252.0, 416.5, 360.0, 434.5, "$=96$ cm$^2$", { left: true }),
        pin(100.0, 437.0, 248.0, 459.0, "$\\scriptstyle\\text{Area of }\\triangle CDE=\\frac{1}{2}\\times 24\\times 10\\,\\text{cm}^2$", { left: true }),
        pin(100.0, 461.5, 200.0, 479.5, "$=120$ cm$^2$", { left: true }),
        pin(252.0, 437.0, 448.0, 459.0, "$\\scriptstyle\\therefore\\ \\text{Area of the shaded region}=(432-120-96)\\,\\text{cm}^2$", { left: true }),
        pin(252.0, 461.5, 380.0, 479.5, "$=\\underline{\\underline{216}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        // 66,549–243,638. Figure starts at x=413, so the lines stop short of it.
        pin(70.0, 552.0, 400.0, 568.0, "(a) Area of parallelogram $PQRS = 4 \\times 2.7$ cm$^2$", { left: true }),
        pin(200.0, 572.0, 390.0, 588.0, "$=\\underline{\\underline{10.8}}$ cm$^2$", { left: true }),
        pin(70.0, 593.0, 400.0, 609.0, "(b) $\\because$ Area of parallelogram $PQRS = 10.8$ cm$^2$", { left: true }),
        pin(200.0, 613.0, 360.0, 629.0, "$\\therefore\\ 3h = 10.8$", { left: true }),
        pin(220.0, 633.0, 340.0, 649.0, "$h = \\underline{\\underline{3.6}}$", { left: true }),
      ],
    }],
  },

  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        // 253,653–413,775. Figure starts at x=430.
        pin(256.0, 656.0, 424.0, 680.0, "$\\scriptstyle\\text{(a) Area of }\\triangle ABC=\\frac{1}{2}\\times 10\\times 4.8\\,\\text{cm}^2$", { left: true }),
        pin(300.0, 682.5, 420.0, 702.5, "$=\\underline{\\underline{24}}$ cm$^2$", { left: true }),
        pin(256.0, 705.0, 424.0, 725.0, "$\\scriptstyle\\text{(b) }\\because\\ \\text{Area of }\\triangle ABC=24\\,\\text{cm}^2$", { left: true }),
        pin(300.0, 727.5, 424.0, 749.5, "$\\scriptstyle\\therefore\\ \\frac{1}{2}\\times 8\\times x=24$", { left: true }),
        pin(320.0, 752.0, 400.0, 772.0, "$x=\\underline{\\underline{6}}$", { left: true }),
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
        pin(68.0, 100.0, 188.0, 118.0, "Trapezium $ABFG$", { left: true }),
        pin(68.0, 120.5, 188.0, 144.5, "$\\scriptstyle=\\tfrac{1}{2}[6+(3+4+3)]\\times 4$", { left: true }),
        pin(68.0, 152.5, 188.0, 170.5, "$=32$ cm$^2$", { left: true }),
        pin(68.0, 172.5, 188.0, 196.5, "$\\scriptstyle\\triangle CDE=2z$ cm$^2$", { left: true }),
        pin(196.0, 100.0, 390.0, 118.0, "Polygon $ABCDEFG=38$ cm$^2$", { left: true }),
        pin(200.0, 120.5, 360.0, 138.5, "$32+2z=38$", { left: true }),
        pin(200.0, 141.0, 320.0, 159.0, "$2z=6$", { left: true }),
        pin(200.0, 161.5, 320.0, 181.5, "$z=$ [[z|$\\underline{\\underline{3}}$]]", { left: true }),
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
        pin(68.0, 226.0, 430.0, 250.0, "Trapezium $ABCF=\\tfrac{1}{2}(5+9)\\times 2=14$ cm$^2$", { left: true }),
        pin(68.0, 252.0, 280.0, 272.0, "Area of rectangle $CDEF=9y$ cm$^2$", { left: true }),
        pin(68.0, 272.0, 280.0, 292.0, "Shaded region $=86$ cm$^2$", { left: true }),
        pin(68.0, 292.0, 190.0, 310.0, "$14+9y=86$", { left: true }),
        pin(200.0, 292.0, 320.0, 310.0, "$9y=72$", { left: true }),
        pin(68.0, 312.0, 200.0, 330.0, "$y=$ [[y|$\\underline{\\underline{8}}$]]", { left: true }),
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
        pin(62.0, 368.0, 230.0, 386.0, "Area of rectangle $AECB$", { left: true }),
        pin(62.0, 388.5, 230.0, 406.5, "$=9\\times 6=54$ cm$^2$", { left: true }),
        pin(62.0, 409.0, 250.0, 429.0, "Area of $\\triangle CDE=\\tfrac{1}{2}\\times 9\\times x$", { left: true }),
        pin(62.0, 439.0, 220.0, 457.0, "$=4.5x$ cm$^2$", { left: true }),
        pin(250.0, 368.0, 430.0, 386.0, "Area of polygon $ABCDE=45$ cm$^2$", { left: true }),
        pin(250.0, 388.5, 420.0, 408.5, "$54-4.5x=45$", { left: true }),
        pin(250.0, 411.0, 380.0, 429.0, "$9=4.5x$", { left: true }),
        pin(250.0, 431.5, 380.0, 451.5, "$x=$ [[x|$\\underline{\\underline{2}}$]]", { left: true }),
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
        pin(66.0, 508.0, 230.0, 526.0, "Area of trapezium $ABCH$", { left: true }),
        pin(66.0, 528.5, 250.0, 550.5, "$=\\tfrac{1}{2}[3+(2+2+3)](3+h)$", { left: true }),
        pin(66.0, 558.5, 220.0, 574.5, "$=5(3+h)=(15+5h)$ cm$^2$", { left: true }),
        pin(250.0, 508.0, 450.0, 526.0, "Parallelogram $DEFG=2h$ cm$^2$", { left: true }),
        pin(250.0, 528.5, 450.0, 546.5, "Shaded region $=24$ cm$^2$", { left: true }),
        pin(250.0, 549.0, 450.0, 567.0, "$15+5h-2h=24$", { left: true }),
        pin(250.0, 569.5, 400.0, 585.5, "$3h=9$, so $h=$ [[h|$\\underline{\\underline{3}}$]]", { left: true }),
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
        pin(98.0, 676.0, 260.0, 694.0, "(a) Common height $h$.", { left: true }),
        pin(98.0, 696.5, 260.0, 714.5, "Let $h$ cm be that height.", { left: true }),
        pin(98.0, 717.0, 270.0, 735.0, "Area of $\\triangle ACD=$ [[acd|$5$]] cm$^2$", { left: true }),
        pin(98.0, 737.5, 270.0, 757.5, "$\\frac{1}{2}\\times$ [[cd|$x$]] $\\times h=5$, so $xh=10$", { left: true }),
        pin(280.0, 676.0, 470.0, 696.0, "Area of $\\triangle ABC=\\frac{1}{2}\\times$ [[bc|$3x$]] $\\times h$", { left: true }),
        pin(280.0, 698.5, 450.0, 718.5, "$=\\frac{1}{2}\\times 3\\times 10=\\underline{\\underline{15}}$ cm$^2$", { left: true }),
        pin(280.0, 730.0, 470.0, 750.0, "(b) $\\triangle ABD=\\triangle ACD+\\triangle ABC$", { left: true }),
        pin(280.0, 752.5, 440.0, 772.5, "$=(5+15)=\\underline{\\underline{20}}$ cm$^2$", { left: true }),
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
        pin(78.0, 132.0, 300.0, 150.0, "(a) Rectangle $=9\\times 6=54$ m$^2$", { left: true }),
        pin(78.0, 152.0, 340.0, 170.0, "Right-hand piece: sides $(9-4)=5$ m and $7$ m", { left: true }),
        pin(78.0, 172.0, 210.0, 190.0, "width $(10-6)=4$ m", { left: true }),
        pin(220.0, 172.0, 400.0, 198.0, "$=\\tfrac{1}{2}(5+7)\\times 4=24$ m$^2$", { left: true }),
        pin(78.0, 202.0, 400.0, 220.0, "Area of the lawn $=(54+24)=$ [[lawn|$\\underline{\\underline{78}}$]] m$^2$", { left: true }),
        pin(78.0, 223.0, 430.0, 241.0, "(b) Total cost = [[cost|\\$15]] $\\times 78=$ [[tot|$\\underline{\\underline{1\\,170}}$]]", { left: true }),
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
        pin(78.0, 326.0, 430.0, 344.0, "(a) Parallelogram $ABCD=22\\times 20=440$ m$^2$", { left: true }),
        pin(78.0, 346.5, 400.0, 364.5, "Parallelogram $PRSQ=7\\times 5=35$ m$^2$", { left: true }),
        pin(78.0, 367.0, 420.0, 387.0, "Office $=ABCD+PRSQ$", { left: true }),
        pin(78.0, 389.5, 300.0, 407.5, "$=(440+35)=$ [[off|$\\underline{\\underline{475}}$]] m$^2$", { left: true }),
        pin(200.0, 410.5, 400.0, 428.5, "(b) Area of the office $=475$ m$^2$", { left: true }),
        pin(200.0, 430.5, 400.0, 448.5, "$=475\\times 10\\,000=4\\,750\\,000$ cm$^2$", { left: true }),
        pin(200.0, 451.0, 450.0, 471.0, "Total cost = [[paint|\\$0.3]] $/10\\times 4\\,750\\,000$", { left: true }),
        pin(200.0, 473.5, 420.0, 493.5, "= [[bill|$\\underline{\\underline{\\$142\\,500}}$]]", { left: true }),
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
        pin(58.0, 590.0, 230.0, 608.0, "Area of the courtyard", { left: true }),
        pin(58.0, 610.5, 240.0, 632.5, "$=\\left[\\tfrac{1}{2}(4+6)\\times 5+10\\times 3\\right]$ m$^2$", { left: true }),
        pin(58.0, 645.5, 210.0, 663.5, "$5=8-3$, $6=10-4$", { left: true }),
        pin(58.0, 665.5, 210.0, 683.5, "$=(25+30)=55$ m$^2$", { left: true }),
        pin(58.0, 685.5, 230.0, 703.5, "Area of the garage", { left: true }),
        pin(58.0, 703.5, 240.0, 725.5, "$=\\left[6\\times 4+\\tfrac{1}{2}(3+2)\\times 2\\right]$ m$^2$", { left: true }),
        pin(58.0, 738.5, 210.0, 756.5, "$=(24+5)=29$ m$^2$", { left: true }),
        pin(248.0, 590.0, 440.0, 608.0, "Total area $=(55+29)=84$ m$^2$", { left: true }),
        pin(248.0, 610.5, 450.0, 630.5, "Cost = [[rate|\\$320]] $\\times 84=$ \\$26\\,880", { left: true }),
        pin(248.0, 633.0, 400.0, 651.0, "$<$ [[has|\\$28\\,000]]", { left: true }),
        pin(248.0, 653.5, 440.0, 689.5, "$\\therefore$ He has [[ask|enough money]].", { left: true }),
      ],
    }],
  },

  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        pin(68.0, 124.0, 210.0, 144.0, "Area of rectangle $ABCD$", { left: true }),
        pin(68.0, 146.5, 210.0, 164.5, "$=15\\times 20=300$ cm$^2$", { left: true }),
        pin(68.0, 167.0, 220.0, 187.0, "Area of $\\triangle ABQ$", { left: true }),
        pin(68.0, 189.5, 220.0, 209.5, "$=\\tfrac{1}{2}\\times 12\\times 15=90$ cm$^2$", { left: true }),
        pin(220.0, 124.0, 400.0, 144.0, "Area of $\\triangle BCP$", { left: true }),
        pin(220.0, 146.5, 400.0, 166.5, "$=\\tfrac{1}{2}\\times 20\\times(15-10)=50$ cm$^2$", { left: true }),
        pin(220.0, 176.5, 400.0, 196.5, "Area of $\\triangle DPQ$", { left: true }),
        pin(220.0, 196.5, 400.0, 216.5, "$=\\tfrac{1}{2}\\times(20-12)\\times 10=40$ cm$^2$", { left: true }),
        pin(68.0, 226.5, 400.0, 246.5, "$\\therefore$ Area of $\\triangle BPQ=(300-90-50-40)=\\underline{\\underline{120}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        pin(68.0, 284.0, 250.0, 304.0, "Area of trapezium $ABCD$", { left: true }),
        pin(68.0, 306.5, 260.0, 326.5, "$=\\tfrac{1}{2}(5+9)(6+7)=91$ cm$^2$", { left: true }),
        pin(68.0, 336.5, 248.0, 354.5, "Trapezium $ABFE$", { left: true }),
        pin(68.0, 356.5, 248.0, 374.5, "$=\\tfrac{1}{2}(9+3)\\times 6=36$ cm$^2$", { left: true }),
        pin(260.0, 284.0, 450.0, 304.0, "Area of trapezium $EFCD$", { left: true }),
        pin(260.0, 306.5, 450.0, 326.5, "$=\\tfrac{1}{2}(3+5)\\times 7=28$ cm$^2$", { left: true }),
        pin(260.0, 336.5, 450.0, 360.5, "Shaded $=(91-36-28)=\\underline{\\underline{27}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        pin(112.0, 437.0, 310.0, 455.0, "Square $ABCG=9\\times 9=81$ cm$^2$", { left: true }),
        pin(112.0, 456.2, 330.0, 474.2, "Rectangle $CDEF=14\\times 20=280$ cm$^2$", { left: true }),
        pin(112.0, 475.4, 340.0, 501.4, "$\\triangle ABD=\\tfrac{1}{2}(14+9)\\times 9=103.5$ cm$^2$", { left: true }),
        pin(112.0, 504.6, 330.0, 530.6, "$\\triangle DEF=\\tfrac{1}{2}\\times 14\\times 20=140$ cm$^2$", { left: true }),
        pin(112.0, 533.8, 340.0, 551.8, "Shaded $=81+280-103.5-140$", { left: true }),
        pin(112.0, 553.0, 300.0, 571.0, "$=\\underline{\\underline{117.5}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        pin(68.0, 632.0, 250.0, 650.0, "(a) $AB=HG=6$ m", { left: true }),
        pin(68.0, 652.5, 270.0, 672.5, "$BC=FE=DE=\\tfrac{1}{2}\\times 16=8$ m", { left: true }),
        pin(68.0, 682.5, 260.0, 702.5, "$AC=AB+BC=(6+8)=\\underline{\\underline{14}}$ m", { left: true }),
        pin(284.0, 632.0, 464.0, 650.0, "(b) Square $ABGH=36$ m$^2$", { left: true }),
        pin(284.0, 652.5, 464.0, 670.5, "Rectangle $BCEF=128$ m$^2$", { left: true }),
        pin(284.0, 682.0, 464.0, 700.0, "$\\triangle ACD=56$ m$^2$", { left: true }),
        pin(284.0, 702.0, 464.0, 720.0, "$\\triangle DEF=32$ m$^2$", { left: true }),
        pin(284.0, 722.0, 464.0, 740.0, "Polygon $=36+128-56-32$", { left: true }),
        pin(284.0, 742.0, 414.0, 760.0, "$=\\underline{\\underline{76}}$ m$^2$", { left: true }),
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
        pin(74.0, 158.0, 280.0, 176.0, "(a) Area of trapezium $ABCG$", { left: true }),
        pin(74.0, 178.5, 300.0, 200.5, "$=\\tfrac{1}{2}(2+y)\\times 8=$ [[terms|$8+4y$]] cm$^2$", { left: true }),
        pin(74.0, 208.5, 300.0, 226.5, "Parallelogram $BCDE=12y$ cm$^2$", { left: true }),
        pin(74.0, 228.5, 240.0, 248.5, "$\\triangle BCF=3y$ cm$^2$", { left: true }),
        pin(250.0, 229.0, 440.0, 249.0, "(b) Polygon $ABCDEFG=$ [[poly|$99$]] cm$^2$", { left: true }),
        pin(250.0, 249.0, 420.0, 267.0, "$(8+4y)+12y-3y=99$", { left: true }),
        pin(250.0, 269.0, 400.0, 287.0, "$8+13y=99$", { left: true }),
        pin(250.0, 289.0, 420.0, 307.0, "$13y=91$, so $y=$ [[yv|$\\underline{\\underline{7}}$]]", { left: true }),
      ],
    }],
  },

  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        pin(74.0, 332.0, 230.0, 352.0, "Area of $\\triangle ABC$", { left: true }),
        pin(74.0, 354.5, 240.0, 374.5, "$=\\tfrac{1}{2}\\times 6\\times(3+6)=27$ cm$^2$", { left: true }),
        pin(74.0, 384.5, 240.0, 404.5, "Area of $\\triangle ABE$", { left: true }),
        pin(74.0, 404.5, 230.0, 424.5, "$=\\tfrac{1}{2}\\times 6\\times 7=21$ cm$^2$", { left: true }),
        pin(74.0, 434.5, 236.0, 454.5, "$\\scriptstyle\\triangle ABD=\\tfrac{1}{2}\\times 6\\times 3=9$ cm$^2$", { left: true }),
        pin(248.0, 364.0, 450.0, 386.0, "Shaded region", { left: true }),
        pin(248.0, 388.5, 450.0, 410.5, "$=\\triangle ABC+\\triangle ABE-\\triangle ABD$", { left: true }),
        pin(240.0, 413.0, 430.0, 433.0, "$=(27+21-9)=\\underline{\\underline{39}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        pin(74.0, 480.0, 250.0, 500.0, "Area of $\\triangle ABF$", { left: true }),
        pin(74.0, 500.0, 260.0, 526.0, "$=\\tfrac{1}{2}\\times(10+4)\\times 11=77$ cm$^2$", { left: true }),
        pin(74.0, 530.0, 260.0, 548.0, "Area of $\\triangle DEH$", { left: true }),
        pin(74.0, 550.0, 242.0, 576.0, "$=\\tfrac{1}{2}(4+9)\\times 14=91$ cm$^2$", { left: true }),
        pin(74.0, 580.0, 240.0, 598.0, "$\\scriptstyle\\triangle CFH=\\tfrac{1}{2}\\times 4\\times 3=6$ cm$^2$", { left: true }),
        pin(252.0, 544.0, 450.0, 566.0, "Shaded $=\\triangle ABF+\\triangle DEH-\\triangle CFH$", { left: true }),
        pin(250.0, 568.5, 430.0, 590.5, "$=(77+91-6)=\\underline{\\underline{162}}$ cm$^2$", { left: true }),
      ],
    }],
  },

  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: [
        pin(74.0, 620.0, 242.0, 638.0, "Trapezium $ABEF$", { left: true }),
        pin(74.0, 640.5, 242.0, 660.5, "$=\\tfrac{1}{2}(3+8)(4+2)=33$ cm$^2$", { left: true }),
        pin(74.0, 670.5, 242.0, 690.5, "$\\triangle ABC-\\triangle ABH$", { left: true }),
        pin(74.0, 690.5, 242.0, 710.5, "$=\\tfrac{1}{2}\\times 8\\times 6-\\tfrac{1}{2}\\times 8\\times 4$", { left: true }),
        pin(74.0, 720.5, 242.0, 738.5, "$=24-16=8$ cm$^2$ ($\\triangle AGH$)", { left: true }),
        pin(252.0, 632.0, 450.0, 652.0, "$\\triangle ABC-\\triangle ABD$", { left: true }),
        pin(250.0, 654.5, 450.0, 674.5, "$=24-16=8$ cm$^2$ ($\\triangle BCD$)", { left: true }),
        pin(110.0, 740.5, 450.0, 760.5, "Shaded $=ABEF+\\triangle AGH+\\triangle BCD$", { left: true }),
        pin(110.0, 760.5, 380.0, 780.5, "$=(33+8+8)=\\underline{\\underline{49}}$ cm$^2$", { left: true }),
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
        pin(50.0, 156.0, 300.0, 174.0, "Let $x$ cm be $QR$, with [[fold|$UR\\perp QS$]].", { left: true }),
        pin(50.0, 176.0, 280.0, 194.0, "Then the length of $RS$ is $(100-x)$ cm.", { left: true }),
        pin(50.0, 196.0, 290.0, 222.0, "Area of $\\triangle PUT=\\tfrac{1}{2}\\times(108-33)\\times 100$", { left: true }),
        pin(50.0, 226.0, 200.0, 244.0, "$=3750$ cm$^2$", { left: true }),
        pin(50.0, 246.0, 220.0, 264.0, "Area of trapezium $PQRU$", { left: true }),
        pin(50.0, 266.0, 230.0, 292.0, "$=\\tfrac{1}{2}(12+108)\\times x$", { left: true }),
        pin(50.0, 296.0, 200.0, 314.0, "$=60x$ cm$^2$", { left: true }),
        pin(50.0, 316.0, 200.0, 334.0, "Trapezium $URST$", { left: true }),
        pin(50.0, 336.0, 220.0, 364.0, "$=\\tfrac{1}{2}(12+33)(100-x)$", { left: true }),
        pin(50.0, 368.0, 220.0, 386.0, "$=(2250-22.5x)$ cm$^2$", { left: true }),
        pin(250.0, 262.0, 450.0, 280.0, "Area of trapezium $PQST$", { left: true }),
        pin(250.0, 282.0, 480.0, 308.0, "$=\\tfrac{1}{2}(108+33)\\times 100=7050$ cm$^2$", { left: true }),
        pin(250.0, 312.0, 490.0, 330.0, "$3750+60x+(2250-22.5x)=7050$", { left: true }),
        pin(250.0, 332.0, 440.0, 350.0, "$6000+37.5x=7050$", { left: true }),
        pin(250.0, 352.0, 420.0, 370.0, "$37.5x=1050$", { left: true }),
        pin(250.0, 372.0, 400.0, 390.0, "$x=28$", { left: true }),
        pin(50.0, 394.0, 230.0, 412.0, "The length of $QR=$ [[ask|$\\underline{\\underline{28}}$]] cm", { left: true }),
        pin(250.0, 394.0, 490.0, 412.0, "The length of $RS=(100-28)=\\underline{\\underline{72}}$ cm", { left: true }),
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
        pin(98.0, 512.0, 420.0, 532.0, "Let $x$ cm$^2$ be one shaded piece and $y$ cm$^2$ one white piece.", { left: true }),
        pin(98.0, 534.5, 430.0, 554.5, "$\\triangle PMW$: $3x+3y+$ [[abc|$8$]] = [[pmw|$50$]] $(1)$", { left: true }),
        pin(98.0, 557.0, 420.0, 577.0, "$\\triangle PQR$: $x+2y+8=$ [[each|$32$]] $(2)$", { left: true }),
        pin(98.0, 579.5, 300.0, 599.5, "$(1)\\times 2-(2)\\times 3$", { left: true }),
        pin(98.0, 602.0, 260.0, 622.0, "$3x=12$", { left: true }),
        pin(98.0, 624.5, 420.0, 644.5, "$\\therefore$ The shaded area is $3x=$ [[sh|$\\underline{\\underline{12}}$]] cm$^2$.", { left: true }),
        pin(114.0, 684.0, 450.0, 704.0, "Another way: $2(\\triangle PMW)-3(32)+\\triangle ABC$", { left: true }),
        pin(114.0, 706.5, 360.0, 726.5, "$=2(50)-3(32)+8$", { left: true }),
        pin(114.0, 729.0, 320.0, 749.0, "$=\\underline{\\underline{12}}$ cm$^2$", { left: true }),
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
