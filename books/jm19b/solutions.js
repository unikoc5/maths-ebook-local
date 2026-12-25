/**
 * Worked solutions for S2 JM19 (B) Graphical Method.
 * 17 questions (q1–q15, q15b, q16).
 * Source ANS fixes: Q15(b) printed as "11. (b)"; Q16(c) "PQ" corrected to "RQ".
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 2 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        t(`$\\because$ The two straight lines intersect at $(2,\\,2)$.`),
        t(`$\\therefore$ The solution is $${uu(`x = 2,\\; y = 2`)}$.`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        t(`$\\because$ The two straight lines intersect at $(1.5,\\,-3)$.`),
        t(`$\\therefore$ The solution is $${uu(`x = 1.5,\\; y = -3`)}$.`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        t(`Produce (extend) the two straight lines until they meet.`),
        t(`$\\because$ The two straight lines intersect at $(1,\\,-2)$.`),
        t(`$\\therefore$ The solution is $${uu(`x = 1,\\; y = -2`)}$.`),
      ],
    }],
  },
  {
    id: "q4",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`x - y + 2 = 0 \\implies y = x + 2`),
          table({
            rows: [
              ["$x$", "$-4$", "$-2$", "$0$"],
              ["$y$", "$-2$", "$0$", "$2$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`2x + y + 7 = 0 \\implies y = -2x - 7`),
          table({
            rows: [
              ["$x$", "$-4$", "$-2$", "$-1$"],
              ["$y$", "$1$", "$-3$", "$-5$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`Plot $(-4,\\,-2),\\; (-2,\\,0),\\; (0,\\,2)$ and draw $x - y + 2 = 0$.`),
          t(`Plot $(-4,\\,1),\\; (-2,\\,-3),\\; (-1,\\,-5)$ and draw $2x + y + 7 = 0$.`),
          h("(c)"),
          t(`$\\because$ The two straight lines intersect at $(-3,\\,-1)$.`),
          t(`$\\therefore$ The solution is $${uu(`x = -3,\\; y = -1`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q5",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`x + 4y = 11 \\implies y = \\frac{11 - x}{4}`),
          table({
            rows: [
              ["$x$", "$-1$", "$3$", "$7$"],
              ["$y$", "$3$", "$2$", "$1$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Draw the vertical line $x = 3$.`),
          t(`Plot $(-1,\\,3),\\; (3,\\,2),\\; (7,\\,1)$ and draw $x + 4y = 11$.`),
          t(`$\\because$ The two straight lines intersect at $(3,\\,2)$.`),
          t(`$\\therefore$ The solution is $${uu(`x = 3,\\; y = 2`)}$.`),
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
          m(`x - 3y - 7 = 0 \\implies y = \\frac{x - 7}{3}`),
          table({
            rows: [
              ["$x$", "$-2$", "$4$", "$7$"],
              ["$y$", "$-3$", "$-1$", "$0$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`3x + 2y + 1 = 0 \\implies y = \\frac{-3x - 1}{2}`),
          table({
            rows: [
              ["$x$", "$-3$", "$-1$", "$3$"],
              ["$y$", "$4$", "$1$", "$-5$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Plot $(-2,\\,-3),\\; (4,\\,-1),\\; (7,\\,0)$ and draw $x - 3y - 7 = 0$.`),
          t(`Plot $(-3,\\,4),\\; (-1,\\,1),\\; (3,\\,-5)$ and draw $3x + 2y + 1 = 0$.`),
          t(`$\\because$ The two straight lines intersect at $(1,\\,-2)$.`),
          t(`$\\therefore$ The solution is $${uu(`x = 1,\\; y = -2`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q7",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $x + y = 4$ and $x - 8y = -5$ intersect at $(3,\\,1) \\implies ${uu(`x = 3,\\; y = 1`)}$.`),
        t(`**(b)** $x + y = 4$ and $4x - 5y = -20$ intersect at $(0,\\,4) \\implies ${uu(`x = 0,\\; y = 4`)}$.`),
        t(`**(c)** $x - 8y = -5$ and $4x - 5y = -20$ intersect at $(-5,\\,0) \\implies ${uu(`x = -5,\\; y = 0`)}$.`),
      ],
    }],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $x - y - 5 = 0$ and $x + 5y + 7 = 0$ intersect at $(3,\\,-2) \\implies ${uu(`x = 3,\\; y = -2`)}$.`),
        t(`**(b)** $x - y - 5 = 0$ and $2x + y + 5 = 0$ intersect at $(0,\\,-5) \\implies ${uu(`x = 0,\\; y = -5`)}$.`),
        t(`**(c)** $x + 5y + 7 = 0$ and $2x + y + 5 = 0$ intersect at $(-2,\\,-1) \\implies ${uu(`x = -2,\\; y = -1`)}$.`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        t(`$\\because$ The two straight lines intersect approximately at $(1.8,\\,1.5)$.`),
        t(`$\\therefore$ The solution is $${uu(`x = 1.8,\\; y = 1.5`)}$ (cor. to 1 d.p.).`),
      ],
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        t(`$\\because$ The two straight lines intersect approximately at $(3.2,\\,-1.4)$.`),
        t(`$\\therefore$ The solution is $${uu(`x = 3.2,\\; y = -1.4`)}$ (cor. to the nearest $0.2$).`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q11",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`y = -2x + 5`),
          table({
            rows: [
              ["$x$", "$0$", "$2$", "$4$"],
              ["$y$", "$5$", "$1$", "$-3$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`y = 4x - 6`),
          table({
            rows: [
              ["$x$", "$0$", "$1$", "$2$"],
              ["$y$", "$-6$", "$-2$", "$2$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Plot $(0,\\,5),\\; (2,\\,1),\\; (4,\\,-3)$ and draw $y = -2x + 5$.`),
          t(`Plot $(0,\\,-6),\\; (1,\\,-2),\\; (2,\\,2)$ and draw $y = 4x - 6$.`),
          t(`$\\because$ The two lines intersect approximately at $(1.8,\\,1.3)$.`),
          t(`$\\therefore$ The solution is $${uu(`x = 1.8,\\; y = 1.3`)}$ (cor. to 1 d.p.).`),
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
          m(`y = \\frac{x}{2} + 2`),
          table({
            rows: [
              ["$x$", "$-2$", "$0$", "$2$"],
              ["$y$", "$1$", "$2$", "$3$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`7x - 4y + 14 = 0 \\implies y = \\frac{7x + 14}{4}`),
          table({
            rows: [
              ["$x$", "$-2$", "$0$", "$2$"],
              ["$y$", "$0$", "$3.5$", "$7$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Plot $(-2,\\,1),\\; (0,\\,2),\\; (2,\\,3)$ and draw $y = \\tfrac{x}{2} + 2$.`),
          t(`Plot $(-2,\\,0),\\; (0,\\,3.5),\\; (2,\\,7)$ and draw $7x - 4y + 14 = 0$.`),
          t(`$\\because$ The two lines intersect approximately at $(-1.2,\\,1.4)$.`),
          t(`$\\therefore$ The solution is $${uu(`x = -1.2,\\; y = 1.4`)}$ (cor. to 1 d.p.).`),
        ],
      },
    ],
  },

  /* ── PAGE 9 ── */
  {
    id: "q13",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Let $C = (0,\\,c)$. Sub into $x + y + 6 = 0$:`),
          m(`0 + c + 6 = 0 \\implies c = -6`),
          t(`$\\therefore\\; C = (0,\\,-6)$. Sub into $2x - y + m = 0$:`),
          m(`2(0) - (-6) + m = 0 \\implies m = ${uu(`-6`)}`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`$A(a,\\,0)$ on $x + y + 6 = 0 \\implies a = -6 \\implies A(-6,\\,0)$.`),
          t(`$B(b,\\,0)$ on $2x - y - 6 = 0 \\implies 2b = 6 \\implies B(3,\\,0)$.`),
          m(`\\text{Area of } \\triangle ABC = \\frac{1}{2} \\times AB \\times CO`),
          m(`= \\frac{1}{2} \\times [3 - (-6)] \\times [0 - (-6)]`),
          m(`= ${uu(`27\\text{ sq. units}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\tfrac{1}{3}x + \\tfrac{1}{2}y + 1 = 0`),
          table({
            rows: [
              ["$x$", "$-3$", "$-1.5$", "$0$"],
              ["$y$", "$0$", "$-1$", "$-2$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`x - 2y + 3 = 0`),
          table({
            rows: [
              ["$x$", "$-3$", "$-2$", "$0$"],
              ["$y$", "$0$", "$0.5$", "$1.5$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          t(`Intersect at $C(-3,\\,0) \\implies ${uu(`x = -3,\\; y = 0`)}$.`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`$y$-intercepts: $A(0,\\,1.5)$ and $B(0,\\,-2)$; intersection $C(-3,\\,0)$.`),
          m(`\\text{Area} = \\frac{1}{2} \\times AB \\times CO`),
          m(`= \\frac{1}{2} \\times [1.5 - (-2)] \\times [0 - (-3)]`),
          m(`= ${uu(`5.25\\text{ sq. units}`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 10 ── */
  {
    id: "q15",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`y = 2x + 4`),
          table({
            rows: [
              ["$x$", "$-4$", "$-2$", "$2$"],
              ["$y$", "$-4$", "$0$", "$8$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`x - 3y - 18 = 0`),
          table({
            rows: [
              ["$x$", "$-3$", "$0$", "$3$"],
              ["$y$", "$-7$", "$-6$", "$-5$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          m(`4x + 3y - 12 = 0`),
          table({
            rows: [
              ["$x$", "$-3$", "$0$", "$3$"],
              ["$y$", "$8$", "$4$", "$0$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Plot the points and draw all three lines on the coordinate plane.`),
          t(`**(i)** Intersect at $P(-6,\\,-8) \\implies ${uu(`x = -6,\\; y = -8`)}$.`),
          t(`**(ii)** Intersect at $Q(0,\\,4) \\implies ${uu(`x = 0,\\; y = 4`)}$.`),
          t(`**(iii)** Intersect at $R(6,\\,-4) \\implies ${uu(`x = 6,\\; y = -4`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 11 ── */
  {
    id: "q15b",
    boxes: [{
      bare: true,
      steps: align([
        h("(b)"),
        t(`The triangle has vertices $P(-6,\\,-8)$, $Q(0,\\,4)$ and $R(6,\\,-4)$.`),
        t(`$x - 3y - 18 = 0$ cuts the $y$-axis at $S(0,\\,-6)$. Let $T(0,\\,-4)$ and $U(0,\\,-8)$.`),
        m(`QS = 4 - (-6) = 10\\text{ units}`),
        m(`PU = 0 - (-6) = 6\\text{ units},\\quad RT = 6 - 0 = 6\\text{ units}`),
        m(`\\text{Area of } \\triangle QSP = \\frac{1}{2} \\times 10 \\times 6 = 30\\text{ sq. units}`),
        m(`\\text{Area of } \\triangle QSR = \\frac{1}{2} \\times 10 \\times 6 = 30\\text{ sq. units}`),
        m(`\\therefore\\; \\text{Area of } \\triangle PQR = 30 + 30`),
        m(`= ${uu(`60\\text{ sq. units}`)}`),
      ]),
    }],
  },

  /* ── PAGE 12 ── */
  {
    id: "q16",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`$\\because\\; PR$ is vertical, $x$-coord. of $P$ is $-5$. Sub $x = -5$:`),
          m(`3(-5) + 5y - 30 = 0 \\implies 5y = 45 \\implies y = 9`),
          t(`$\\therefore\\; P = ${uu(`(-5,\\,9)`)}$`),
          t(`$\\because\\; RQ$ is horizontal, $y$-coord. of $Q$ is $-3$. Sub $y = -3$:`),
          m(`3x + 5(-3) - 30 = 0 \\implies 3x = 45 \\implies x = 15`),
          t(`$\\therefore\\; Q = ${uu(`(15,\\,-3)`)}$`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\text{Area of } \\triangle PQR = \\frac{PR \\times QR}{2}`),
          m(`= \\frac{[9 - (-3)] \\times [15 - (-5)]}{2}`),
          m(`= \\frac{12 \\times 20}{2} = ${uu(`120\\text{ sq. units}`)}`),
          h("(c)"),
          t(`Sub $y = 0$ into $3x + 5y - 30 = 0$:`),
          m(`3x + 5(0) - 30 = 0 \\implies x = 10`),
          t(`$x$-coord. of $T$ is $10 \\implies x$-coord. of $S$ is $10$.`),
          t(`$\\because\\; S$ lies on horizontal segment $RQ$, $y$-coord. of $S$ is $-3$.`),
          t(`$\\therefore\\; S = ${uu(`(10,\\,-3)`)}$`),
        ]),
      },
    ],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [12.0, 100.0, 3, 0.68],
  q2: [41.4, 393.4, 4, 0.72],
  q3: [24.0, 89.9, 2, 0.68],
  q4: [41.4, 366.7, 4, 0.72],
  q5: [41.4, 89.9, 4, 0.72],
  q6: [24.0, 437.5, 3, 0.68],
  q7: [40.7, 123.0, 4, 0.72],
  q8: [40.7, 477.6, 6, 0.72],
  q9: [27.8, 89.7, 3, 0.68],
  q10: [11.5, 485.8, 2, 0.68],
  q11: [45.2, 89.9, 4, 0.72],
  q12: [11.5, 99.5, 3, 0.68],
  q13: [45.4, 81.0, 6, 0.72],
  q14: [11.7, 490.8, 2, 0.68],
  q15: [45.4, 80.8, 4, 0.72],
  q15b: [25.7, 66.0, 4, 0.72],
  q16: [45.2, 82.6, 4, 0.72],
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
