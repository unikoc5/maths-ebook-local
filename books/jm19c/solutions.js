/**
 * Worked solutions for S2 JM19 (C) Algebraic Methods.
 * 31 questions (q1–q31).
 */

import { m, t, h, align, pin, table } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} y = x + 5 & \\cdots(1) \\\\ -2x + y = 8 & \\cdots(2) \\end{cases}`),
        t(`Substitute $(1)$ into $(2)$:`),
        m(`-2x + (x + 5) = 8`),
        m(`-x = 3 \\implies x = -3`),
        t(`Substitute $x = -3$ into $(1)$:`),
        m(`y = -3 + 5 = 2`),
        t(`$\\therefore$ The solution is $${uu(`x = -3,\\; y = 2`)}$.`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} x - y + 5 = 0 & \\cdots(1) \\\\ x + y = 3 & \\cdots(2) \\end{cases}`),
        m(`\\text{From }(1),\\; x = y - 5 \\quad \\cdots(3)`),
        t(`Substitute $(3)$ into $(2)$:`),
        m(`(y - 5) + y = 3 \\implies 2y = 8 \\implies y = 4`),
        t(`Substitute $y = 4$ into $(3)$:`),
        m(`x = 4 - 5 = -1`),
        t(`$\\therefore$ The solution is $${uu(`x = -1,\\; y = 4`)}$.`),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 2x + y - 5 = 0 & \\cdots(1) \\\\ 3x + 4y - 5 = 0 & \\cdots(2) \\end{cases}`),
        m(`\\text{From }(1),\\; y = 5 - 2x \\quad \\cdots(3)`),
        t(`Substitute $(3)$ into $(2)$:`),
        m(`3x + 4(5 - 2x) - 5 = 0`),
        m(`3x + 20 - 8x - 5 = 0 \\implies -5x = -15 \\implies x = 3`),
        t(`Substitute $x = 3$ into $(3)$:`),
        m(`y = 5 - 2(3) = -1`),
        t(`$\\therefore$ The solution is $${uu(`x = 3,\\; y = -1`)}$.`),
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
          m(`\\begin{cases} 4x + 2y - 9 = 0 & \\cdots(1) \\\\ 3x - y + 2 = 0 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; y = 3x + 2 \\quad \\cdots(3)`),
          t(`Substitute $(3)$ into $(1)$:`),
          m(`4x + 2(3x + 2) - 9 = 0`),
          m(`10x - 5 = 0 \\implies x = \\frac{1}{2}`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`Substitute $x = \\tfrac{1}{2}$ into $(3)$:`),
          m(`y = 3\\left(\\frac{1}{2}\\right) + 2`),
          m(`= \\frac{7}{2}`),
          t(`$\\therefore$ The solution is $${uu(`x = \\frac{1}{2},\\; y = \\frac{7}{2}`)}$.`),
        ]),
      },
    ],
  },

  /* ── PAGE 3 ── */
  {
    id: "q5",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 5x - 6y = 4 & \\cdots(1) \\\\ 4x + 3y = 11 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; 3y = 11 - 4x \\implies y = \\frac{11 - 4x}{3} \\quad \\cdots(3)`),
          t(`Substitute $(3)$ into $(1)$:`),
          m(`5x - 6\\left(\\frac{11 - 4x}{3}\\right) = 4`),
          m(`5x - 2(11 - 4x) = 4`),
          m(`13x = 26 \\implies x = 2`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`Substitute $x = 2$ into $(3)$:`),
          m(`y = \\frac{11 - 4(2)}{3}`),
          m(`= 1`),
          t(`$\\therefore$ The solution is $${uu(`x = 2,\\; y = 1`)}$.`),
        ]),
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
          m(`\\begin{cases} 5x - 4y - 8 = 0 & \\cdots(1) \\\\ 3x - 5y + 3 = 0 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(2),\\; 3x = 5y - 3 \\implies x = \\frac{5y - 3}{3} \\quad \\cdots(3)`),
          t(`Substitute $(3)$ into $(1)$:`),
          m(`5\\left(\\frac{5y - 3}{3}\\right) - 4y - 8 = 0`),
          m(`5(5y - 3) = 3(4y + 8)`),
          m(`25y - 15 = 12y + 24 \\implies 13y = 39 \\implies y = 3`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`Substitute $y = 3$ into $(3)$:`),
          m(`x = \\frac{5(3) - 3}{3}`),
          m(`= 4`),
          t(`$\\therefore$ The solution is $${uu(`x = 4,\\; y = 3`)}$.`),
        ]),
      },
    ],
  },

  /* ── PAGE 4 ── */
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 5x + 4y = 13 & \\cdots(1) \\\\ 5x + y = 7 & \\cdots(2) \\end{cases}`),
          m(`(1) - (2):\\quad (5x + 4y) - (5x + y) = 13 - 7`),
          m(`3y = 6 \\implies y = 2`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = 2$ into $(2)$:`),
          m(`5x + 2 = 7 \\implies 5x = 5 \\implies x = 1`),
          t(`$\\therefore$ The solution is $${uu(`x = 1,\\; y = 2`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q8",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 4x - 3y = -9 & \\cdots(1) \\\\ 2x + 3y = -9 & \\cdots(2) \\end{cases}`),
          m(`(1) + (2):\\quad (4x - 3y) + (2x + 3y) = -9 + (-9)`),
          m(`6x = -18 \\implies x = -3`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $x = -3$ into $(2)$:`),
          m(`2(-3) + 3y = -9 \\implies 3y = -3 \\implies y = -1`),
          t(`$\\therefore$ The solution is $${uu(`x = -3,\\; y = -1`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q9",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} x + 2y = 7 & \\cdots(1) \\\\ 3x - 5y = -1 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 3:\\quad 3x + 6y = 21 \\quad \\cdots(3)`),
          m(`(3) - (2):\\quad 11y = 22 \\implies y = 2`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = 2$ into $(1)$:`),
          m(`x + 2(2) = 7 \\implies x = 3`),
          t(`$\\therefore$ The solution is $${uu(`x = 3,\\; y = 2`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 3x + y = 2 & \\cdots(1) \\\\ 5x - 4y = 9 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 4:\\quad 12x + 4y = 8 \\quad \\cdots(3)`),
        m(`(2) + (3):\\quad (5x - 4y) + (12x + 4y) = 9 + 8`),
        m(`17x = 17 \\implies x = 1`),
        t(`Substitute $x = 1$ into $(1)$:`),
        m(`3(1) + y = 2 \\implies y = -1`),
        t(`$\\therefore$ The solution is $${uu(`x = 1,\\; y = -1`)}$.`),
      ],
    }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 3x - 2y = 5 & \\cdots(1) \\\\ 2x + 3y = 12 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 2:\\quad 6x - 4y = 10 \\quad \\cdots(3)`),
        m(`(2) \\times 3:\\quad 6x + 9y = 36 \\quad \\cdots(4)`),
        m(`(4) - (3):\\quad 13y = 26 \\implies y = 2`),
        t(`Substitute $y = 2$ into $(1)$:`),
        m(`3x - 2(2) = 5 \\implies 3x = 9 \\implies x = 3`),
        t(`$\\therefore$ The solution is $${uu(`x = 3,\\; y = 2`)}$.`),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 7x - 6y - 13 = 0 & \\cdots(1) \\\\ 8x + 9y + 1 = 0 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 3:\\quad 21x - 18y - 39 = 0 \\quad \\cdots(3)`),
        m(`(2) \\times 2:\\quad 16x + 18y + 2 = 0 \\quad \\cdots(4)`),
        m(`(3) + (4):\\quad 37x - 37 = 0 \\implies x = 1`),
        t(`Substitute $x = 1$ into $(1)$:`),
        m(`7(1) - 6y - 13 = 0 \\implies -6y = 6 \\implies y = -1`),
        t(`$\\therefore$ The solution is $${uu(`x = 1,\\; y = -1`)}$.`),
      ],
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 3x - y = 14 & \\cdots(1) \\\\ 3x - 2y = 10 & \\cdots(2) \\end{cases}`),
        m(`(1) - (2):\\quad (3x - y) - (3x - 2y) = 14 - 10 \\implies y = 4`),
        t(`$\\because$ Substituting $y = 4$ into $(1)$ gives a unique value of $x$.`),
        t(`$\\therefore$ The simultaneous equations have $${uu(`\\text{only one solution}`)}$.`),
      ],
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} a + b = 22 & \\cdots(1) \\\\ a + b = -22 & \\cdots(2) \\end{cases}`),
        m(`(1) - (2):\\quad (a + b) - (a + b) = 22 - (-22)`),
        t(`$0 = 44$, which is false.`),
        t(`$\\therefore$ The simultaneous equations have $${uu(`\\text{no solutions}`)}$.`),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} a - b = 8 & \\cdots(1) \\\\ a = 8 + b & \\cdots(2) \\end{cases}`),
        m(`\\text{From }(1),\\; a = 8 + b \\quad \\cdots(3)`),
        t(`$\\because\\; (3)$ is identical to $(2)$.`),
        t(`$\\therefore$ The simultaneous equations have $${uu(`\\text{infinitely many solutions}`)}$.`),
      ],
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q16",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} \\frac{x}{3} + \\frac{y}{4} = 0 & \\cdots(1) \\\\ 2x + 3y + 12 = 0 & \\cdots(2) \\end{cases}`),
          m(`\\text{From }(1),\\; x = -\\frac{3y}{4} \\quad \\cdots(3)`),
          t(`Substitute $(3)$ into $(2)$:`),
          m(`2\\left(-\\frac{3y}{4}\\right) + 3y + 12 = 0`),
          m(`-\\frac{3y}{2} + 3y = -12 \\implies \\frac{3y}{2} = -12 \\implies y = -8`),
        ],
      },
      {
        bare: true,
        steps: align([
          t(`Substitute $y = -8$ into $(3)$:`),
          m(`x = -\\frac{3(-8)}{4}`),
          m(`= 6`),
          t(`$\\therefore$ The solution is $${uu(`x = 6,\\; y = -8`)}$.`),
        ]),
      },
    ],
  },
  {
    id: "q17",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 2x + 3y = 18 & \\cdots(1) \\\\ \\frac{x + 3}{2} = \\frac{y + 5}{3} & \\cdots(2) \\end{cases}`),
          t(`From $(2)$: $3(x + 3) = 2(y + 5) \\implies 3x - 2y = 1$`),
          m(`\\implies 6x - 4y = 2 \\quad \\cdots(3)`),
          m(`(1) \\times 3:\\quad 6x + 9y = 54 \\quad \\cdots(4)`),
        ],
      },
      {
        bare: true,
        steps: [
          m(`(4) - (3):\\quad 13y = 52 \\implies y = 4`),
          t(`Substitute $y = 4$ into $(1)$:`),
          m(`2x + 3(4) = 18 \\implies 2x = 6 \\implies x = 3`),
          t(`$\\therefore$ The solution is $${uu(`x = 3,\\; y = 4`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q18",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} \\frac{x}{3} + \\frac{y}{2} = \\frac{3}{2} & \\cdots(1) \\\\ \\frac{x}{6} + \\frac{11y}{20} = \\frac{3}{2} & \\cdots(2) \\end{cases}`),
          m(`(2) \\times 2:\\quad \\frac{x}{3} + \\frac{22y}{20} = 3 \\quad \\cdots(3)`),
          m(`(3) - (1):\\quad \\frac{12y}{20} = \\frac{3}{2} \\implies y = \\frac{5}{2}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = \\tfrac{5}{2}$ into $(1)$:`),
          m(`\\frac{x}{3} + \\frac{5}{4} = \\frac{3}{2}`),
          m(`\\frac{x}{3} = \\frac{1}{4} \\implies x = \\frac{3}{4}`),
          t(`$\\therefore$ The solution is $${uu(`x = \\frac{3}{4},\\; y = \\frac{5}{2}`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 8 ── */
  {
    id: "q19",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} \\frac{x}{3} - \\frac{y}{4} = 8 & \\cdots(1) \\\\ \\frac{x}{5} + \\frac{2y}{3} = -5 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 12:\\quad 4x - 3y = 96 \\implies y = \\frac{4x - 96}{3} \\;\\cdots(3)`),
          m(`(2) \\times 15:\\quad 3x + 10y = -75 \\quad \\cdots(4)`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $(3)$ into $(4)$:`),
          m(`3x + 10\\left(\\frac{4x - 96}{3}\\right) = -75`),
          m(`9x + 40x - 960 = -225 \\implies 49x = 735 \\implies x = 15`),
          m(`y = \\frac{4(15) - 96}{3} = -12`),
          t(`$\\therefore$ The solution is $${uu(`x = 15,\\; y = -12`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 0.3x + 0.2y + 4 = 0 & \\cdots(1) \\\\ 0.5x - 0.8y + 1 = 0 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 4:\\quad 1.2x + 0.8y + 16 = 0 \\quad \\cdots(3)`),
        m(`(2) + (3):\\quad 1.7x + 17 = 0 \\implies x = -10`),
        t(`Substitute $x = -10$ into $(1)$:`),
        m(`0.3(-10) + 0.2y + 4 = 0 \\implies 0.2y = -1 \\implies y = -5`),
        t(`$\\therefore$ The solution is $${uu(`x = -10,\\; y = -5`)}$.`),
      ],
    }],
  },
  {
    id: "q21",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 0.8x - 0.3y + 1 = 0 & \\cdots(1) \\\\ 0.7x + 0.4y + 2.2 = 0 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 4:\\quad 3.2x - 1.2y + 4 = 0 \\quad \\cdots(3)`),
          m(`(2) \\times 3:\\quad 2.1x + 1.2y + 6.6 = 0 \\quad \\cdots(4)`),
          m(`(3) + (4):\\quad 5.3x + 10.6 = 0 \\implies x = -2`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $x = -2$ into $(1)$:`),
          m(`0.8(-2) - 0.3y + 1 = 0`),
          m(`-0.3y = 0.6 \\implies y = -2`),
          t(`$\\therefore$ The solution is $${uu(`x = -2,\\; y = -2`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 9 ── */
  {
    id: "q22",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 0.2x - 0.3y = -1 & \\cdots(1) \\\\ -\\frac{x}{4} + 5y = -8 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 5:\\quad x - 1.5y = -5 \\quad \\cdots(3)`),
          m(`(2) \\times 4:\\quad -x + 20y = -32 \\quad \\cdots(4)`),
          m(`(3) + (4):\\quad 18.5y = -37 \\implies y = -2`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = -2$ into $(3)$:`),
          m(`x - 1.5(-2) = -5`),
          m(`x + 3 = -5 \\implies x = -8`),
          t(`$\\therefore$ The solution is $${uu(`x = -8,\\; y = -2`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q23",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          m(`\\begin{cases} 2x + 2 = 3y + 3 \\\\ -5x - 5y = y + 2 \\end{cases} \\implies \\begin{cases} 2x - 3y = 1 & \\cdots(1) \\\\ -5x - 6y = 2 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 5:\\quad 10x - 15y = 5 \\quad \\cdots(3)`),
          m(`(2) \\times 2:\\quad -10x - 12y = 4 \\quad \\cdots(4)`),
          m(`(3) + (4):\\quad -27y = 9 \\implies y = -\\frac{1}{3}`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`Substitute $y = -\\tfrac{1}{3}$ into $(1)$:`),
          m(`2x - 3\\left(-\\frac{1}{3}\\right) = 1`),
          m(`2x = 0 \\implies x = 0`),
          t(`$\\therefore$ The solution is $${uu(`x = 0,\\; y = -\\frac{1}{3}`)}$.`),
        ],
      },
    ],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        t(`Comparing like terms:`),
        m(`\\begin{cases} a - 15 = -2b & \\cdots(1) \\\\ b = 3(a - 1) & \\cdots(2) \\end{cases}`),
        t(`Substitute $(2)$ into $(1)$:`),
        m(`a - 15 = -2[3(a - 1)]`),
        m(`a - 15 = -6a + 6 \\implies 7a = 21 \\implies a = ${uu(`3`)}`),
        t(`Substitute $a = 3$ into $(2)$:`),
        m(`b = 3(3 - 1) = ${uu(`6`)}`),
      ],
    }],
  },

  /* ── PAGE 10 ── */
  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        t(`Substitute $x = 2,\\; y = k$ into both equations:`),
        m(`\\begin{cases} 16 + 2k + b = 0 & \\cdots(1) \\\\ 2 - k + 2b - 1 = 0 & \\cdots(2) \\end{cases}`),
        m(`\\text{From }(2),\\; k = 2b + 1 \\quad \\cdots(3)`),
        t(`Substitute $(3)$ into $(1)$:`),
        m(`16 + 2(2b + 1) + b = 0`),
        m(`5b = -18 \\implies b = ${uu(`-\\frac{18}{5}`)}`),
        t(`Substitute $b = -\\tfrac{18}{5}$ into $(3)$:`),
        m(`k = 2\\left(-\\frac{18}{5}\\right) + 1 = ${uu(`-\\frac{31}{5}`)}`),
      ],
    }],
  },
  {
    id: "q26",
    boxes: [{
      bare: true,
      steps: [
        t(`Substitute $x = -3,\\; y = 1$ into both equations:`),
        m(`\\begin{cases} -3a + b = 5 & \\cdots(1) \\\\ -3b - a = -7 & \\cdots(2) \\end{cases}`),
        m(`\\text{From }(2),\\; a = -3b + 7 \\quad \\cdots(3)`),
        t(`Substitute $(3)$ into $(1)$:`),
        m(`-3(-3b + 7) + b = 5`),
        m(`10b = 26 \\implies b = ${uu(`\\frac{13}{5}`)}`),
        t(`Substitute $b = \\tfrac{13}{5}$ into $(1)$:`),
        m(`-3a + \\frac{13}{5} = 5 \\implies -3a = \\frac{12}{5} \\implies a = ${uu(`-\\frac{4}{5}`)}`),
      ],
    }],
  },

  /* ── PAGE 11 ── */
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 7x - 2y = 3 & \\cdots(1) \\\\ 6y - 21x = -b & \\cdots(2) \\end{cases}`),
        m(`(1) \\times (-3):\\quad 6y - 21x = -9 \\quad \\cdots(3)`),
        t(`For infinitely many solutions, $(3)$ must be identical to $(2)$:`),
        m(`-b = -9 \\implies b = ${uu(`9`)}`),
      ],
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: [
        m(`\\begin{cases} 3x - 2y = 18 & \\cdots(1) \\\\ 5dx - 10y = 64 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 5:\\quad 15x - 10y = 90 \\quad \\cdots(3)`),
        t(`For no solutions, the coefficients of $x$ in $(3)$ and $(2)$ must be equal:`),
        m(`5d = 15 \\implies d = ${uu(`3`)}`),
      ],
    }],
  },
  {
    id: "q29",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\begin{cases} x + 2y = 2 & \\cdots(1) \\\\ 3x - 4y = 1 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 2:\\quad 2x + 4y = 4 \\quad \\cdots(3)`),
          m(`(2) + (3):\\quad 5x = 5 \\implies x = 1`),
          t(`Sub $x = 1$ into $(1)$: $1 + 2y = 2 \\implies y = \\tfrac{1}{2}$`),
          t(`$\\therefore\\; ${uu(`x = 1,\\; y = \\frac{1}{2}`)}$`),
        ],
      },
      {
        bare: true,
        steps: [
          h("(b)"),
          t(`Let $x = \\tfrac{1}{m}$ and $y = \\tfrac{1}{n}$.`),
          t(`By (a), $x = 1$ and $y = \\tfrac{1}{2}$:`),
          m(`\\frac{1}{m} = 1,\\quad \\frac{1}{n} = \\frac{1}{2}`),
          t(`$\\therefore$ The solution is $${uu(`m = 1,\\; n = 2`)}$.`),
        ],
      },
    ],
  },

  /* ── PAGE 12 ── */
  {
    id: "q30",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          h("(a)"),
          m(`\\begin{cases} 4x - 3y = 5 & \\cdots(1) \\\\ 6y - 5x = -6 & \\cdots(2) \\end{cases}`),
          m(`(1) \\times 2:\\quad 8x - 6y = 10 \\quad \\cdots(3)`),
          m(`(2) + (3):\\quad 3x = 4 \\implies x = \\frac{4}{3}`),
          t(`Sub into $(1)$: $4\\left(\\tfrac{4}{3}\\right) - 3y = 5 \\implies y = \\tfrac{1}{9}$`),
          t(`$\\therefore\\; ${uu(`x = \\frac{4}{3},\\; y = \\frac{1}{9}`)}$`),
        ],
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          t(`Let $x = \\tfrac{p}{q}$ and $y = \\tfrac{r}{q}$. By (a):`),
          m(`\\frac{p}{q} = \\frac{4}{3},\\; \\frac{r}{q} = \\frac{1}{9} \\implies p = \\frac{4q}{3},\\; r = \\frac{q}{9}`),
          m(`\\frac{2p - q}{r} = \\frac{2\\left(\\frac{4q}{3}\\right) - q}{\\frac{q}{9}}`),
          m(`= \\left(\\frac{5q}{3}\\right)\\left(\\frac{9}{q}\\right) = ${uu(`15`)}`),
        ]),
      },
    ],
  },
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: [
        h("(a)"),
        m(`\\begin{cases} 2x + 3y = 7 & \\cdots(1) \\\\ 6x + (k - 1)y = h + 3 & \\cdots(2) \\end{cases}`),
        m(`(1) \\times 3:\\quad 6x + 9y = 21 \\quad \\cdots(3)`),
        m(`(2) - (3):\\quad (k - 10)y = h - 18 \\quad \\cdots(4)`),
        t(`For infinitely many solutions, $(4)$ is always true: $${uu(`k = 10,\\; h = 18`)}$.`),
        h("(b)"),
        t(`For no solutions, $(4)$ is always false: $${uu(`k = 10,\\; h \\neq 18`)}$.`),
      ],
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [41.3, 570.8, 4, 0.72],
  q2: [23.9, 89.6, 3, 0.68],
  q3: [41.3, 348.8, 4, 0.72],
  q4: [41.3, 600.8, 4, 0.72],
  q5: [41.3, 89.8, 4, 0.72],
  q6: [23.9, 338.2, 3, 0.68],
  q7: [12.3, 361.4, 3, 0.68],
  q8: [41.7, 523.1, 6, 0.72],
  q9: [41.7, 688.3, 4, 0.72],
  q10: [45.3, 89.9, 4, 0.72],
  q11: [11.6, 342.5, 3, 0.68],
  q12: [11.6, 596.3, 3, 0.68],
  q13: [11.6, 295.1, 2, 0.68],
  q14: [11.6, 474.8, 3, 0.68],
  q15: [11.6, 636.7, 3, 0.68],
  q16: [11.6, 129.6, 2, 0.68],
  q17: [45.3, 384.5, 4, 0.72],
  q18: [45.3, 604.0, 6, 0.72],
  q19: [11.6, 104.8, 2, 0.68],
  q20: [45.3, 357.5, 4, 0.72],
  q21: [11.6, 593.6, 3, 0.68],
  q22: [11.6, 99.4, 3, 0.68],
  q23: [45.3, 291.8, 4, 0.72],
  q24: [45.3, 551.1, 4, 0.72],
  q25: [45.3, 79.8, 4, 0.72],
  q26: [45.3, 459.3, 6, 0.72],
  q27: [11.6, 102.3, 3, 0.68],
  q28: [11.6, 297.5, 3, 0.68],
  q29: [11.6, 482.7, 3, 0.68],
  q30: [45.3, 89.5, 4, 0.72],
  q31: [11.6, 470.0, 2, 0.68],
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
