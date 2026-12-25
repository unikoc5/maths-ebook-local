/**
 * Worked solutions for S2 JM19 (A) Linear Equations in Two Unknowns.
 * 17 questions (q1–q17).
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 2 ── */
  {
    id: "q1",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          table({
            rows: [
              ["$x$", "$-4$", "$2$", "$6$"],
              ["$y$", "$-1$", "$2$", "$4$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          t(`$\\therefore\\; (-4,\\,-1)$, $(2,\\,2)$ and $(6,\\,4)$ are three solutions.`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`\\text{When } x = -4,\\; y = \\tfrac{1}{2}(-4) + 1 = -1`),
          m(`\\text{When } x = 2,\\; y = \\tfrac{1}{2}(2) + 1 = 2`),
          m(`\\text{When } x = 6,\\; y = \\tfrac{1}{2}(6) + 1 = 4`),
        ],
      },
    ],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        pin(91.6, 326, 360, 346, `$3x + 2y = 2$`, { left: true }),
        pin(91.6, 347, 360, 367, `$2y = 2 - 3x$`, { left: true }),
        pin(91.6, 368, 360, 392, `$y = ${uu(`\\tfrac{2 - 3x}{2}`)}$`, { left: true }),
        pin(125.2, 431.4, 150.8, 447.1, `$4$`),
        pin(153.6, 431.4, 179.2, 447.1, `$-2$`),
        pin(182.1, 431.4, 207.4, 447.1, `$-8$`),
        pin(210.2, 431.4, 235.8, 447.1, `$-14$`),
        pin(91.6, 458, 310, 480, `$\\text{When } x = -2,\\; y = \\tfrac{2 - 3(-2)}{2} = 4$`, { left: true }),
        pin(320.0, 458, 550, 480, `$\\text{When } x = 2,\\; y = \\tfrac{2 - 3(2)}{2} = -2$`, { left: true }),
        pin(91.6, 484, 310, 506, `$\\text{When } x = 6,\\; y = \\tfrac{2 - 3(6)}{2} = -8$`, { left: true }),
        pin(320.0, 484, 550, 506, `$\\text{When } x = 10,\\; y = \\tfrac{2 - 3(10)}{2} = -14$`, { left: true }),
        pin(91.6, 514, 555, 536, `$\\therefore\\; (-2,\\,4),\\; (2,\\,-2),\\; (6,\\,-8) \\text{ and } (10,\\,-14) \\text{ are four solutions.}$`, { left: true }),
      ],
    }],
  },
  {
    id: "q3",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Substitute $x = 2,\\; y = -14$ into $y = 5x + 4$:`),
          m(`\\text{L.H.S.} = -14`),
          m(`\\text{R.H.S.} = 5(2) + 4 = 14`),
          m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
          t(`$\\therefore\\; (2,\\,-14)$ is **not** a solution.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`Substitute $x = -1,\\; y = -1$ into $y = 5x + 4$:`),
          m(`\\text{L.H.S.} = -1`),
          m(`\\text{R.H.S.} = 5(-1) + 4 = -1`),
          m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
          t(`$\\therefore\\; (-1,\\,-1)$ **is** a solution.`),
        ],
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q4",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          t(`Substitute $x = -2,\\; y = -7$ into $3x - y - 1 = 0$:`),
          m(`\\text{L.H.S.} = 3(-2) - (-7) - 1`),
          m(`= 0`),
          m(`\\text{R.H.S.} = 0`),
          m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
          t(`$\\therefore\\; (-2,\\,-7)$ **is** a solution of the equation.`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`Substitute $x = -\\tfrac{4}{3},\\; y = 3$ into $3x - y - 1 = 0$:`),
          m(`\\text{L.H.S.} = 3\\left(-\\frac{4}{3}\\right) - 3 - 1`),
          m(`= -8`),
          m(`\\text{R.H.S.} = 0`),
          m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
          t(`$\\therefore\\; \\left(-\\tfrac{4}{3},\\,3\\right)$ is **not** a solution of the equation.`),
        ]),
      },
    ],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        pin(128.1, 468.6, 153.6, 484.3, `$4$`),
        pin(156.4, 468.6, 181.9, 484.3, `$0$`),
        pin(184.8, 468.6, 210.4, 484.3, `$-4$`),
        pin(228.0, 452.0, 550.0, 470.0, `$\\text{When } x = -2,\\; y = -2(-2) = 4$`, { left: true }),
        pin(228.0, 472.0, 550.0, 490.0, `$\\text{When } x = 0,\\; y = -2(0) = 0$`, { left: true }),
        pin(228.0, 492.0, 550.0, 510.0, `$\\text{When } x = 2,\\; y = -2(2) = -4$`, { left: true }),
        pin(350.0, 590.0, 560.0, 612.0, `$\\textbf{(b)}\\; \\text{Plot } (-2,\\,4),\\; (0,\\,0),\\; (2,\\,-4)$`, { left: true }),
        pin(350.0, 616.0, 560.0, 638.0, `$\\text{Join with a straight line}$`, { left: true }),
        pin(350.0, 640.0, 560.0, 662.0, `$\\text{and label it } y = -2x.$`, { left: true }),
      ],
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        pin(127.9, 133.0, 153.2, 148.7, `$-1$`),
        pin(156.1, 133.0, 181.6, 148.7, `$-2$`),
        pin(184.4, 133.0, 209.9, 148.7, `$-3$`),
        pin(228.0, 116.0, 550.0, 136.0, `$\\text{When } x = -2,\\; y = -\\tfrac{1}{2}(-2) - 2 = -1$`, { left: true }),
        pin(228.0, 138.0, 550.0, 158.0, `$\\text{When } x = 0,\\; y = -\\tfrac{1}{2}(0) - 2 = -2$`, { left: true }),
        pin(228.0, 160.0, 550.0, 180.0, `$\\text{When } x = 2,\\; y = -\\tfrac{1}{2}(2) - 2 = -3$`, { left: true }),
        pin(340.0, 290.0, 560.0, 312.0, `$\\textbf{(b)}\\; \\text{Plot } (-2,\\,-1),\\; (0,\\,-2),\\; (2,\\,-3)$`, { left: true }),
        pin(340.0, 316.0, 560.0, 338.0, `$\\text{Join with a straight line}$`, { left: true }),
        pin(340.0, 340.0, 560.0, 362.0, `$\\text{and label it } y = -\\tfrac{1}{2}x - 2.$`, { left: true }),
      ],
    }],
  },
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`From the graph, when $x = 0$, $y = 2 \\implies a = ${uu(`2`)}$.`),
          t(`When $y = -2$, $x = -1 \\implies b = ${uu(`-1`)}$.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`$C(2,\\,0)$ does **not** lie on the graph.`),
          t(`$\\therefore\\; (2,\\,0)$ is **not** a solution of $y = 4x + 2$.`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`Substitute $x = 4,\\; y = 3$ into $3x - y = 5$:`),
          m(`\\text{L.H.S.} = 3(4) - 3 = 9,\\quad \\text{R.H.S.} = 5`),
          m(`\\because\\; \\text{L.H.S.} \\neq \\text{R.H.S.}`),
          t(`$\\therefore\\; A(4,\\,3)$ does **not** lie on the graph.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`Substitute $x = -1,\\; y = -8$ into $3x - y = 5$:`),
          m(`\\text{L.H.S.} = 3(-1) - (-8) = 5,\\quad \\text{R.H.S.} = 5`),
          m(`\\because\\; \\text{L.H.S.} = \\text{R.H.S.}`),
          t(`$\\therefore\\; B(-1,\\,-8)$ **lies** on the graph.`),
        ],
      },
    ],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: align([
        t(`When $x = 5$ and $y = k$:`),
        m(`k = 8(5) - 3`),
        m(`= ${uu(`37`)}`),
      ]),
    }],
  },
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        t(`When $x = p$ and $y = -5$:`),
        m(`2(-5) = 9p + 8`),
        m(`-18 = 9p`),
        m(`p = ${uu(`-2`)}`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        t(`$\\because\\; (v,\\,-8)$ lies on $4x - 3y = -4$, it is a solution.`),
        m(`4v - 3(-8) = -4`),
        m(`4v + 24 = -4`),
        m(`4v = -28`),
        m(`v = ${uu(`-7`)}`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q12",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`-x - y = 2(y + 3)`),
          m(`-x - y = 2y + 6`),
          m(`3y = -x - 6 \\implies y = \\frac{-x - 6}{3}`),
          table({
            rows: [
              ["$x$", "$-3$", "$0$", "$3$"],
              ["$y$", "$-1$", "$-2$", "$-3$"],
            ],
            head: 1,
            side: 1,
            u: true,
          }),
          t(`Plot $(-3,\\,-1)$, $(0,\\,-2)$, $(3,\\,-3)$ and draw the line.`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`$A(-2,\\,0)$ does **not** lie on the graph.`),
          t(`$\\therefore\\; (-2,\\,0)$ is **not** a solution.`),
          t(`$B(1.5,\\,-2.5)$ **lies** on the graph.`),
          t(`$\\therefore\\; (1.5,\\,-2.5)$ **is** a solution.`),
        ],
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
          t(`When $x = \\tfrac{1}{2}$ and $y = a$:`),
          m(`2\\left(\\frac{1}{2}\\right) - a + 1 = 0`),
          m(`2 - a = 0`),
          m(`a = ${uu(`2`)}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`When $x = b$ and $y = 0$:`),
          m(`2(b) - 0 + 1 = 0`),
          m(`2b = -1`),
          m(`b = ${uu(`-\\frac{1}{2}`)}`),
        ],
      },
    ],
  },

  /* ── PAGE 7 ── */
  {
    id: "q14",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          t(`$y$-coord. of $A$ is $2$. When $y = 2$:`),
          m(`x + 3(2) - 9 = 0 \\implies x = 3`),
          t(`$\\therefore\\; A = ${uu(`(3,\\,2)`)}$`),
          t(`$x$-coord. of $B$ is $-3$. When $x = -3$:`),
          m(`-3 + 3y - 9 = 0 \\implies 3y = 12 \\implies y = 4`),
          t(`$\\therefore\\; B = ${uu(`(-3,\\,4)`)}$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`Substitute $x = 0,\\; y = 3$ into $x + 3y - 9 = 0$:`),
          m(`\\text{L.H.S.} = 0 + 3(3) - 9 = 0 = \\text{R.H.S.}`),
          t(`$\\therefore\\; (0,\\,3)$ is a solution.`),
          t(`i.e. The graph cuts the $y$-axis at $C(0,\\,3)$.`),
        ],
      },
    ],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        t(`$P$ lies on the $x$-axis ($y = 0$):`),
        m(`5x - 4(0) + 10 = 0 \\implies 5x = -10 \\implies x = -2`),
        t(`$\\therefore\\; P = ${uu(`(-2,\\,0)`)}$`),
        t(`$Q$ lies on the $y$-axis ($x = 0$):`),
        m(`5(0) - 4y + 10 = 0 \\implies -4y = -10 \\implies y = \\frac{5}{2}`),
        t(`$\\therefore\\; Q = ${uu(`\\left(0,\\,\\frac{5}{2}\\right)`)}$`),
      ],
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        t(`Substitute $x = 0,\\; y = 6$ into $ax + y + c = 0$:`),
        m(`a(0) + 6 + c = 0 \\implies c = ${uu(`-6`)}`),
        t(`Substitute $c = -6,\\; x = -3,\\; y = 0$ into $ax + y + c = 0$:`),
        m(`a(-3) + 0 + (-6) = 0`),
        m(`-3a = 6 \\implies a = ${uu(`-2`)}`),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: [
        t(`The graph of $y = mx + c$ passes through $(0,\\,3)$ and $(-3,\\,0)$.`),
        t(`Substitute $x = 0,\\; y = 3$:`),
        m(`3 = m(0) + c \\implies c = ${uu(`3`)}`),
        t(`Substitute $c = 3,\\; x = -3,\\; y = 0$:`),
        m(`0 = m(-3) + 3 \\implies 3m = 3 \\implies m = ${uu(`1`)}`),
      ],
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 90.5, 4, 0.72],
  q2: [41.3, 307.4, 6, 0.72],
  q3: [41.3, 616.9, 4, 0.72],
  q4: [41.5, 80.9, 4, 0.72],
  q5: [41.5, 434.7, 4, 0.72],
  q6: [11.9, 89.3, 3, 0.68],
  q7: [41.3, 520.6, 6, 0.72],
  q8: [45.3, 80.9, 6, 0.72],
  q9: [45.3, 343.7, 4, 0.72],
  q10: [45.3, 453.5, 4, 0.72],
  q11: [45.3, 584.9, 6, 0.72],
  q12: [45.4, 115.6, 4, 0.72],
  q13: [45.4, 572.7, 4, 0.72],
  q14: [45.4, 78.8, 6, 0.72],
  q15: [45.4, 572.6, 4, 0.72],
  q16: [45.3, 80.6, 4, 0.72],
  q17: [45.3, 276.6, 6, 0.72],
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
