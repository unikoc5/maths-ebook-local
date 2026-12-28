/**
 * Worked solutions for S2 JM20 (E) Rational and Irrational Numbers & Surds.
 * 91 printed questions (q1–q91).
 * Source ANS fix: Q28 asks for √117 (= 3√13); ANS PDF printed √243 = 9√3.
 */

import { m, t, h, align, pin } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;

export const SOLUTIONS = [
  /* ── PAGE 1 ── */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $9.825$ is a terminating decimal, which is a **rational number**.`),
        t(`**(b)** $0.\\dot{4}$ is a recurring decimal, which is a **rational number**.`),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $1.\\dot{3}2\\dot{5}$ is a recurring decimal, which is a **rational number**.`),
        t(`**(b)** $\\sqrt{16} = 4$, which is an integer, i.e. $\\sqrt{16}$ is a **rational number**.`),
      ],
    }],
  },
  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $\\sqrt{7}$ is a surd, which is an **irrational number**.`),
        t(`**(b)** $-\\sqrt{169} = -\\sqrt{13^2} = -13$, which is an integer, i.e. $-\\sqrt{169}$ is a **rational number**.`),
      ],
    }],
  },

  /* ── PAGE 2 ── */
  {
    id: "q4",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $3^2 < 10 < 4^2$. Since 10 is not a perfect square, $\\sqrt{10}$ is **irrational**.`),
        t(`**(b)** $4\\pi$ is **irrational**. If it were a fraction, dividing by 4 would make $\\pi$ a fraction too.`),
      ],
    }],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $\\sqrt[3]{36}$ is a surd, which is an **irrational number**.`),
        t(`**(b)** $\\sqrt[4]{16} = 2$, which is an integer, i.e. $\\sqrt[4]{16}$ is a **rational number**.`),
      ],
    }],
  },
  {
    id: "q6",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\; 1.8 = \\frac{18}{10}`),
          m(`= ${uu(`\\frac{9}{5}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\; 0.65 = \\frac{65}{100}`),
          m(`= ${uu(`\\frac{13}{20}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q7",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\; 4\\frac{4}{5}\\% = \\frac{24}{5} \\times \\frac{1}{100}`),
          m(`= \\frac{24}{500} = ${uu(`\\frac{6}{125}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\; 3\\frac{1}{3}\\% = \\frac{10}{3} \\times \\frac{1}{100}`),
          m(`= \\frac{10}{300} = ${uu(`\\frac{1}{30}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        m(`-\\frac{18}{7}=-2.571428\\ldots`),
        m(`1.\\dot{8}=1.888\\ldots=\\frac{17}{9}`),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        m(`-\\frac{\\sqrt{3}}{3}=-0.57735\\ldots`),
        m(`\\frac{2\\pi}{3}=2.09439\\ldots`),
      ],
    }],
  },

  /* ── PAGE 3 ── */
  {
    id: "q10",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{2^2 \\times 8^2} = \\sqrt{2^2} \\times \\sqrt{8^2}`),
        m(`= 2 \\times 8 = ${uu(`16`)}`),
      ]),
    }],
  },
  {
    id: "q11",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{0.4^2 \\times 0.3^2}`),
        m(`= \\sqrt{0.4^2} \\times \\sqrt{0.3^2}`),
        m(`= 0.4 \\times 0.3 = ${uu(`0.12`)}`),
      ]),
    }],
  },
  {
    id: "q12",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{441} = \\sqrt{9 \\times 49}`),
        m(`= 3 \\times 7 = ${uu(`21`)}`),
      ]),
    }],
  },
  {
    id: "q13",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{676} = \\sqrt{4 \\times 169}`),
        m(`= 2 \\times 13 = ${uu(`26`)}`),
      ]),
    }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{0.49} = \\sqrt{49 \\times 0.01}`),
        m(`= \\sqrt{7^2} \\times \\sqrt{0.1^2}`),
        m(`= 7 \\times 0.1 = ${uu(`0.7`)}`),
      ]),
    }],
  },
  {
    id: "q15",
    boxes: [{
      bare: true,
      steps: align([
        m(`-\\sqrt{4.84} = -\\sqrt{484 \\times 0.01}`),
        m(`= -\\sqrt{22^2} \\times \\sqrt{0.1^2}`),
        m(`= -22 \\times 0.1 = ${uu(`-2.2`)}`),
      ]),
    }],
  },
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{25}{81}} = \\frac{\\sqrt{25}}{\\sqrt{81}}`),
        m(`= \\frac{\\sqrt{5^2}}{\\sqrt{9^2}} = ${uu(`\\frac{5}{9}`)}`),
      ]),
    }],
  },
  {
    id: "q17",
    boxes: [{
      bare: true,
      steps: align([
        m(`-\\sqrt{5\\frac{4}{9}} = -\\sqrt{\\frac{49}{9}}`),
        m(`= -\\frac{\\sqrt{49}}{\\sqrt{9}} = ${uu(`-\\frac{7}{3}`)}`),
      ]),
    }],
  },
  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{1.44}{2.89}} = \\sqrt{\\frac{144}{289}}`),
        m(`= \\frac{\\sqrt{12^2}}{\\sqrt{17^2}} = ${uu(`\\frac{12}{17}`)}`),
      ]),
    }],
  },
  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{6.25}{10.24}} = \\sqrt{\\frac{625}{1024}}`),
        m(`= \\frac{\\sqrt{25^2}}{\\sqrt{32^2}} = ${uu(`\\frac{25}{32}`)}`),
      ]),
    }],
  },
  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{9}{4} \\times \\frac{25}{64}} = \\frac{\\sqrt{9}}{\\sqrt{4}} \\times \\frac{\\sqrt{25}}{\\sqrt{64}}`),
        m(`= \\frac{3}{2} \\times \\frac{5}{8} = ${uu(`\\frac{15}{16}`)}`),
      ]),
    }],
  },
  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: align([
        m(`= -\\frac{\\sqrt{81}}{\\sqrt{100}} \\times \\frac{\\sqrt{121}}{\\sqrt{196}}`),
        m(`= -\\frac{9}{10} \\times \\frac{11}{14}`),
        m(`= ${uu(`-\\frac{99}{140}`)}`),
      ]),
    }],
  },

  /* ── PAGE 4 ── */
  {
    id: "q22",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\frac{1}{\\sqrt{11}} = \\frac{1}{\\sqrt{11}} \\times \\frac{\\sqrt{11}}{\\sqrt{11}}`),
        m(`= ${uu(`\\frac{\\sqrt{11}}{11}`)}`),
      ]),
    }],
  },
  {
    id: "q23",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{8}{19}} = \\frac{\\sqrt{8}}{\\sqrt{19}} \\times \\frac{\\sqrt{19}}{\\sqrt{19}}`),
        m(`= \\frac{\\sqrt{8 \\times 19}}{19} = ${uu(`\\frac{\\sqrt{152}}{19}`)}`),
      ]),
    }],
  },
  {
    id: "q24",
    boxes: [{
      bare: true,
      steps: align([
        m(`-\\sqrt{2\\frac{2}{7}} = -\\sqrt{\\frac{16}{7}} = -\\frac{4}{\\sqrt{7}}`),
        m(`= -\\frac{4}{\\sqrt{7}} \\times \\frac{\\sqrt{7}}{\\sqrt{7}} = ${uu(`-\\frac{4\\sqrt{7}}{7}`)}`),
      ]),
    }],
  },
  {
    id: "q25",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`\\frac{1}{\\sqrt{5}} = \\frac{1}{\\sqrt{5}} \\times \\frac{\\sqrt{5}}{\\sqrt{5}} = ${uu(`\\frac{\\sqrt{5}}{5}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\frac{1}{\\sqrt{5}} = \\frac{\\sqrt{5}}{5} \\approx \\frac{2.2361}{5} = ${uu(`0.447\\,22`)}`),
        ]),
      },
    ],
  },
  {
    id: "q26",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          h("(a)"),
          m(`\\frac{20}{\\sqrt{10}} = \\frac{20}{\\sqrt{10}} \\times \\frac{\\sqrt{10}}{\\sqrt{10}} = ${uu(`2\\sqrt{10}`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          h("(b)"),
          m(`\\frac{20}{\\sqrt{10}} = 2\\sqrt{10} \\approx 2 \\times 3.1623 = ${uu(`6.3246`)}`),
        ]),
      },
    ],
  },

  /* ── PAGE 5 ── */
  {
    id: "q27",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{24} = \\sqrt{4 \\times 6}`),
        m(`= ${uu(`2\\sqrt{6}`)}`),
      ]),
    }],
  },
  {
    id: "q28",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{117} = \\sqrt{9 \\times 13}`),
        m(`= ${uu(`3\\sqrt{13}`)}`),
      ]),
    }],
  },
  {
    id: "q29",
    boxes: [{
      bare: true,
      steps: align([
        m(`-\\sqrt{275} = -\\sqrt{25 \\times 11}`),
        m(`= ${uu(`-5\\sqrt{11}`)}`),
      ]),
    }],
  },
  {
    id: "q30",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{75}{49}} = \\frac{\\sqrt{75}}{\\sqrt{49}}`),
        m(`= ${uu(`\\frac{5\\sqrt{3}}{7}`)}`),
      ]),
    }],
  },
  {
    id: "q31",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{\\frac{63}{5}} = \\frac{\\sqrt{63}}{\\sqrt{5}} \\times \\frac{\\sqrt{5}}{\\sqrt{5}}`),
        m(`= \\frac{3\\sqrt{7} \\times \\sqrt{5}}{5} = ${uu(`\\frac{3\\sqrt{35}}{5}`)}`),
      ]),
    }],
  },
  {
    id: "q32",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`-\\sqrt{\\frac{80}{11}}`),
        m(`= -\\frac{\\sqrt{80}}{\\sqrt{11}} \\times \\frac{\\sqrt{11}}{\\sqrt{11}}`),
        m(`= -\\frac{4\\sqrt{5} \\times \\sqrt{11}}{11}`),
        m(`= ${uu(`-\\frac{4\\sqrt{55}}{11}`)}`),
      ]),
    }],
  },

  /* ── PAGE 6 ── */
  {
    id: "q33",
    boxes: [{
      bare: true,
      steps: align([
        m(`2\\sqrt{2} + 3\\sqrt{2} = (2 + 3)\\sqrt{2}`),
        m(`= ${uu(`5\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q34",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\frac{\\sqrt{6}}{3} - \\frac{\\sqrt{6}}{5} = \\left(\\frac{1}{3} - \\frac{1}{5}\\right)\\sqrt{6}`),
        m(`= ${uu(`\\frac{2\\sqrt{6}}{15}`)}`),
      ]),
    }],
  },
  {
    id: "q35",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\sqrt{3} + (-1 + 3)\\sqrt{7}`),
        m(`= ${uu(`\\sqrt{3} + 2\\sqrt{7}`)}`),
      ]),
    }],
  },
  {
    id: "q36",
    boxes: [{
      bare: true,
      steps: align([
        m(`= (10 - 5)\\sqrt{7} + 3\\sqrt{6}`),
        m(`= ${uu(`5\\sqrt{7} + 3\\sqrt{6}`)}`),
      ]),
    }],
  },
  {
    id: "q37",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{2} + \\sqrt{8} = \\sqrt{2} + 2\\sqrt{2}`),
        m(`= ${uu(`3\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q38",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{75} + \\sqrt{48} = 5\\sqrt{3} + 4\\sqrt{3}`),
        m(`= ${uu(`9\\sqrt{3}`)}`),
      ]),
    }],
  },
  {
    id: "q39",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{12} - \\sqrt{3} - \\sqrt{48} = 2\\sqrt{3} - \\sqrt{3} - 4\\sqrt{3}`),
        m(`= (2 - 1 - 4)\\sqrt{3} = ${uu(`-3\\sqrt{3}`)}`),
      ]),
    }],
  },
  {
    id: "q40",
    boxes: [{
      bare: true,
      steps: align([
        m(`2\\sqrt{128} - 6\\sqrt{2} - 7\\sqrt{32} = 16\\sqrt{2} - 6\\sqrt{2} - 28\\sqrt{2}`),
        m(`= ${uu(`-18\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q41",
    boxes: [{
      bare: true,
      steps: align([
        m(`5\\sqrt{3} - 2\\sqrt{2} + 3\\sqrt{12} = 5\\sqrt{3} - 2\\sqrt{2} + 6\\sqrt{3}`),
        m(`= ${uu(`11\\sqrt{3} - 2\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q42",
    boxes: [{
      bare: true,
      steps: align([
        m(`4\\sqrt{54} - 7\\sqrt{24} - \\sqrt{99} = 12\\sqrt{6} - 14\\sqrt{6} - 3\\sqrt{11}`),
        m(`= ${uu(`-2\\sqrt{6} - 3\\sqrt{11}`)}`),
      ]),
    }],
  },
  {
    id: "q43",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{75} + \\sqrt{3} - 4\\sqrt{2} + \\sqrt{8} = 5\\sqrt{3} + \\sqrt{3} - 4\\sqrt{2} + 2\\sqrt{2}`),
        m(`= ${uu(`6\\sqrt{3} - 2\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q44",
    boxes: [{
      bare: true,
      steps: align([
        m(`2\\sqrt{45} - \\sqrt{28} + \\sqrt{20} - 3\\sqrt{63} = 6\\sqrt{5} - 2\\sqrt{7} + 2\\sqrt{5} - 9\\sqrt{7}`),
        m(`= ${uu(`8\\sqrt{5} - 11\\sqrt{7}`)}`),
      ]),
    }],
  },

  /* ── PAGE 7 ── */
  {
    id: "q45",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{14} \\times \\sqrt{7} = \\sqrt{49 \\times 2}`),
        m(`= ${uu(`7\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q46",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{26} \\times 2\\sqrt{13}`),
        m(`= 2\\sqrt{2 \\times 13^2}`),
        m(`= 2 \\times 13\\sqrt{2} = ${uu(`26\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q47",
    boxes: [{
      bare: true,
      steps: align([
        m(`2\\sqrt{2} \\times 3\\sqrt{3} = 2 \\times 3\\sqrt{2 \\times 3}`),
        m(`= ${uu(`6\\sqrt{6}`)}`),
      ]),
    }],
  },
  {
    id: "q48",
    boxes: [{
      bare: true,
      steps: align([
        m(`3\\sqrt{6} \\times 7\\sqrt{2} = 21\\sqrt{12}`),
        m(`= 21 \\times 2\\sqrt{3} = ${uu(`42\\sqrt{3}`)}`),
      ]),
    }],
  },
  {
    id: "q49",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{12} \\times \\sqrt{75} = \\sqrt{900}`),
        m(`= ${uu(`30`)}`),
      ]),
    }],
  },
  {
    id: "q50",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{48} \\times \\sqrt{63} = 4\\sqrt{3} \\times 3\\sqrt{7}`),
        m(`= ${uu(`12\\sqrt{21}`)}`),
      ]),
    }],
  },
  {
    id: "q51",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{8} \\times \\sqrt{\\frac{3}{2}} = \\sqrt{8 \\times \\frac{3}{2}}`),
        m(`= \\sqrt{12} = ${uu(`2\\sqrt{3}`)}`),
      ]),
    }],
  },
  {
    id: "q52",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\frac{\\sqrt{72}}{\\sqrt{2}} = \\sqrt{\\frac{72}{2}}`),
        m(`= \\sqrt{36} = ${uu(`6`)}`),
      ]),
    }],
  },
  {
    id: "q53",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\frac{\\sqrt{3}}{\\sqrt{75}} = \\sqrt{\\frac{3}{75}}`),
        m(`= \\sqrt{\\frac{1}{25}} = ${uu(`\\frac{1}{5}`)}`),
      ]),
    }],
  },
  {
    id: "q54",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\frac{\\sqrt{20}}{\\sqrt{12}} = \\sqrt{\\frac{5}{3}} = \\frac{\\sqrt{5}}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}}`),
        m(`= ${uu(`\\frac{\\sqrt{15}}{3}`)}`),
      ]),
    }],
  },
  {
    id: "q55",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{7} \\times \\frac{4}{\\sqrt{14}} = \\frac{4}{\\sqrt{2}} \\times \\frac{\\sqrt{2}}{\\sqrt{2}}`),
        m(`= \\frac{4\\sqrt{2}}{2} = ${uu(`2\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q56",
    boxes: [{
      bare: true,
      steps: align([
        m(`= 4\\sqrt{\\frac{25}{3}}`),
        m(`= \\frac{20}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}}`),
        m(`= ${uu(`\\frac{20\\sqrt{3}}{3}`)}`),
      ]),
    }],
  },

  /* ── PAGE 8 ── */
  {
    id: "q57",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $\\because\\; \\sqrt{4} = 2$ and $\\frac{1}{2}$ are rational, $\\therefore\\; \\sqrt{4} + \\frac{1}{2}$ is a **rational number**.`),
        t(`**(b)** $\\because\\; 2.\\dot{8}$ and $50\\% = \\frac{1}{2}$ are rational, $\\therefore\\; 2.\\dot{8} - 50\\%$ is a **rational number**.`),
      ],
    }],
  },
  {
    id: "q58",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $\\because\\; \\pi$ is irrational and $\\frac{3}{4}$ is rational, $\\therefore\\; \\pi + \\frac{3}{4}$ is an **irrational number**.`),
        t(`**(b)** $\\because\\; 30\\% = \\frac{3}{10}$ is rational and $\\pi$ is irrational, $\\therefore\\; 30\\% \\times \\pi$ is an **irrational number**.`),
      ],
    }],
  },
  {
    id: "q59",
    boxes: [{
      bare: true,
      steps: [
        t(`**(a)** $\\because\\; \\sqrt[3]{64} = 4$ and $2$ are rational, $\\therefore\\; \\sqrt[3]{64} + 2$ is a **rational number**.`),
        t(`**(b)** $\\because\\; \\sqrt[4]{36}$ is irrational and $1$ is rational, $\\therefore\\; \\sqrt[4]{36} - 1$ is an **irrational number**.`),
      ],
    }],
  },
  {
    id: "q60",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: [
          t(`**(a)** $\\frac{\\sqrt{9}+1}{3} = \\frac{4}{3}$, which is a **rational number**.`),
        ],
      },
      {
        bare: true,
        steps: [
          t(`**(b)** $\\because\\; \\sqrt{7}$ is irrational, $2 - \\sqrt{7}$ is irrational; $\\therefore\\; \\frac{2 - \\sqrt{7}}{5}$ is an **irrational number**.`),
        ],
      },
    ],
  },
  {
    id: "q61",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{1}{\\sqrt{2}+\\sqrt{5}} \\times \\frac{\\sqrt{2}-\\sqrt{5}}{\\sqrt{2}-\\sqrt{5}}`),
        m(`= \\frac{\\sqrt{2}-\\sqrt{5}}{2 - 5} = ${uu(`\\frac{\\sqrt{5}-\\sqrt{2}}{3}`)}`),
      ]),
    }],
  },
  {
    id: "q62",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{12}{\\sqrt{11}-\\sqrt{7}} \\times \\frac{\\sqrt{11}+\\sqrt{7}}{\\sqrt{11}+\\sqrt{7}}`),
        m(`= \\frac{12(\\sqrt{11}+\\sqrt{7})}{4} = ${uu(`3(\\sqrt{11}+\\sqrt{7})`)}`),
      ]),
    }],
  },
  {
    id: "q63",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{8}{\\sqrt{7}+2\\sqrt{3}} \\times \\frac{\\sqrt{7}-2\\sqrt{3}}{\\sqrt{7}-2\\sqrt{3}}`),
        m(`= \\frac{8(\\sqrt{7}-2\\sqrt{3})}{7 - 12} = ${uu(`\\frac{8(2\\sqrt{3}-\\sqrt{7})}{5}`)}`),
      ]),
    }],
  },

  /* ── PAGE 9 ── */
  {
    id: "q64",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{5 \\times 45 \\times 64} = \\sqrt{225 \\times 64}`),
        m(`= 15 \\times 8 = ${uu(`120`)}`),
      ]),
    }],
  },
  {
    id: "q65",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{2.5 \\times 32.4 \\times 0.01} = \\sqrt{0.25 \\times 3.24}`),
        m(`= 0.5 \\times 1.8 = ${uu(`0.9`)}`),
      ]),
    }],
  },
  {
    id: "q66",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\sqrt{5} - \\frac{\\sqrt{5}}{5} + 2\\sqrt{5}`),
        m(`= \\left(1 - \\frac{1}{5} + 2\\right)\\sqrt{5}`),
        m(`= ${uu(`\\frac{14\\sqrt{5}}{5}`)}`),
      ]),
    }],
  },
  {
    id: "q67",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{2\\sqrt{5}}{8} - \\frac{3\\sqrt{7}}{2} + \\frac{3\\sqrt{5}}{4}`),
        m(`= \\left(\\frac{1}{4} + \\frac{3}{4}\\right)\\sqrt{5} - \\frac{3\\sqrt{7}}{2}`),
        m(`= ${uu(`\\sqrt{5} - \\frac{3\\sqrt{7}}{2}`)}`),
      ]),
    }],
  },
  {
    id: "q68",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\sqrt{10} \\times 4\\sqrt{2} \\times (-2\\sqrt{5})`),
        m(`= -8\\sqrt{100} = ${uu(`-80`)}`),
      ]),
    }],
  },
  {
    id: "q69",
    boxes: [{
      bare: true,
      steps: align([
        m(`= 2\\sqrt{6} \\times 7\\sqrt{2} \\times 4\\sqrt{3}`),
        m(`= 56 \\times 6 = ${uu(`336`)}`),
      ]),
    }],
  },
  {
    id: "q70",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{5\\sqrt{2} \\times 4\\sqrt{2}}{14}`),
        m(`= \\frac{40}{14} = ${uu(`\\frac{20}{7}`)}`),
      ]),
    }],
  },
  {
    id: "q71",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{\\sqrt{50} \\times \\sqrt{7}}{\\sqrt{175}} = \\frac{5\\sqrt{2} \\times \\sqrt{7}}{5\\sqrt{7}}`),
        m(`= ${uu(`\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q72",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`= -\\frac{\\sqrt{98}}{\\sqrt{28} \\times \\sqrt{63}}`),
        m(`= -\\frac{7\\sqrt{2}}{2\\sqrt{7} \\times 3\\sqrt{7}}`),
        m(`= ${uu(`-\\frac{\\sqrt{2}}{6}`)}`),
      ]),
    }],
  },
  {
    id: "q73",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{2\\sqrt{3}\\sqrt{7}}{2\\sqrt{2}\\sqrt{3} \\times \\sqrt{5}\\sqrt{7}} = \\frac{1}{\\sqrt{10}}`),
        m(`= \\frac{1}{\\sqrt{10}} \\times \\frac{\\sqrt{10}}{\\sqrt{10}} = ${uu(`\\frac{\\sqrt{10}}{10}`)}`),
      ]),
    }],
  },
  {
    id: "q74",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\sqrt{28} - \\sqrt{98} + \\sqrt{84}`),
        m(`= ${uu(`2\\sqrt{7} - 7\\sqrt{2} + 2\\sqrt{21}`)}`),
      ]),
    }],
  },
  {
    id: "q75",
    // layout: shorter lines keep the working readable within this column.
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\sqrt{5}(3\\sqrt{3} + 4\\sqrt{3}) - 2\\sqrt{15}`),
        m(`= 7\\sqrt{15} - 2\\sqrt{15}`),
        m(`= ${uu(`5\\sqrt{15}`)}`),
      ]),
    }],
  },

  /* ── PAGE 10 ── */
  {
    id: "q76",
    boxes: [{
      bare: true,
      steps: align([
        m(`= (\\sqrt{6} + \\sqrt{7})(3\\sqrt{2} - \\sqrt{21})`),
        m(`= 3\\sqrt{12} + 3\\sqrt{14} - \\sqrt{126} - \\sqrt{147}`),
        m(`= 6\\sqrt{3} + 3\\sqrt{14} - 3\\sqrt{14} - 7\\sqrt{3} = ${uu(`-\\sqrt{3}`)}`),
      ]),
    }],
  },
  {
    id: "q77",
    boxes: [{
      bare: true,
      steps: align([
        m(`= (3\\sqrt{5})^2 + 2(3\\sqrt{5})(2\\sqrt{10}) + (2\\sqrt{10})^2`),
        m(`= 45 + 12(5\\sqrt{2}) + 40 = ${uu(`85 + 60\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q78",
    boxes: [{
      bare: true,
      steps: align([
        m(`= (4\\sqrt{14})^2 - 2(4\\sqrt{14})(5\\sqrt{7}) + (5\\sqrt{7})^2`),
        m(`= 224 - 40(7\\sqrt{2}) + 175 = ${uu(`399 - 280\\sqrt{2}`)}`),
      ]),
    }],
  },
  {
    id: "q79",
    boxes: [{
      bare: true,
      steps: align([
        m(`= 5\\sqrt{2} + \\frac{3}{3\\sqrt{2}} = 5\\sqrt{2} + \\frac{\\sqrt{2}}{2}`),
        m(`= ${uu(`\\frac{11\\sqrt{2}}{2}`)}`),
      ]),
    }],
  },
  {
    id: "q80",
    boxes: [{
      bare: true,
      steps: align([
        m(`= 4\\sqrt{5} - \\frac{9}{6\\sqrt{5}} = 4\\sqrt{5} - \\frac{3\\sqrt{5}}{10}`),
        m(`= ${uu(`\\frac{37\\sqrt{5}}{10}`)}`),
      ]),
    }],
  },
  {
    id: "q81",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{(9 + \\sqrt{2})\\sqrt{6}}{6} = \\frac{9\\sqrt{6} + \\sqrt{12}}{6}`),
        m(`= ${uu(`\\frac{9\\sqrt{6} + 2\\sqrt{3}}{6}`)}`),
      ]),
    }],
  },
  {
    id: "q82",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{(\\sqrt{14} - 2\\sqrt{2})\\sqrt{10}}{10} = \\frac{\\sqrt{140} - 2\\sqrt{20}}{10}`),
        m(`= \\frac{2\\sqrt{35} - 4\\sqrt{5}}{10} = ${uu(`\\frac{\\sqrt{35} - 2\\sqrt{5}}{5}`)}`),
      ]),
    }],
  },
  {
    id: "q83",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{7}{\\sqrt{2}} + \\frac{5}{4\\sqrt{2}} = \\frac{33}{4\\sqrt{2}}`),
        m(`= \\frac{33}{4\\sqrt{2}} \\times \\frac{\\sqrt{2}}{\\sqrt{2}} = ${uu(`\\frac{33\\sqrt{2}}{8}`)}`),
      ]),
    }],
  },
  {
    id: "q84",
    boxes: [{
      bare: true,
      steps: align([
        m(`= \\frac{1}{2\\sqrt{14}} - \\frac{\\sqrt{2}}{\\sqrt{7}} = \\frac{\\sqrt{14}}{28} - \\frac{\\sqrt{14}}{7}`),
        m(`= \\left(\\frac{1}{28} - \\frac{1}{7}\\right)\\sqrt{14} = ${uu(`-\\frac{3\\sqrt{14}}{28}`)}`),
      ]),
    }],
  },
  {
    id: "q85",
    boxes: [{
      bare: true,
      steps: align([
        m(`= 4\\sqrt{5} - 2\\sqrt{2} - \\frac{2}{\\sqrt{2}} - \\frac{\\sqrt{10}}{\\sqrt{2}}`),
        m(`= 4\\sqrt{5} - 2\\sqrt{2} - \\sqrt{2} - \\sqrt{5} = ${uu(`3\\sqrt{5} - 3\\sqrt{2}`)}`),
      ]),
    }],
  },

  /* ── PAGE 11 ── */
  {
    id: "q86",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\frac{\\sqrt{27} - \\sqrt{15}}{\\sqrt{2}} \\times \\frac{\\sqrt{3}}{\\sqrt{10}} = \\frac{(3\\sqrt{3} - \\sqrt{3}\\sqrt{5})\\sqrt{3}}{\\sqrt{2} \\times \\sqrt{2}\\sqrt{5}}`),
          m(`= \\frac{9 - 3\\sqrt{5}}{2\\sqrt{5}}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`= \\frac{9 - 3\\sqrt{5}}{2\\sqrt{5}} \\times \\frac{\\sqrt{5}}{\\sqrt{5}}`),
          m(`= ${uu(`\\frac{9\\sqrt{5} - 15}{10}`)}`),
        ]),
      },
    ],
  },
  {
    id: "q87",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\textbf{(a)}\\; \\sqrt{10} = \\sqrt{2} \\times \\sqrt{5} = ${uu(`pq`)}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\textbf{(b)}\\; \\sqrt{90} = 3\\sqrt{2} \\times \\sqrt{5} = ${uu(`3pq`)}`),
        ]),
      },
    ],
  },
  {
    id: "q88",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{18} - \\sqrt{12} = 3\\sqrt{2} - 2\\sqrt{3}`),
        m(`\\approx 3(1.4142) - 2(1.7321)`),
        m(`= 4.2426 - 3.4642 = ${uu(`0.7784`)}`),
      ]),
    }],
  },
  {
    id: "q89",
    flow: "row",
    boxes: [
      {
        bare: true,
        steps: align([
          m(`\\frac{\\sqrt{10}}{5} - \\frac{3}{\\sqrt{10}} = \\frac{\\sqrt{10}}{5} - \\frac{3\\sqrt{10}}{10}`),
          m(`= -\\frac{\\sqrt{10}}{10}`),
        ]),
      },
      {
        bare: true,
        steps: align([
          m(`\\approx -\\frac{3.1623}{10}`),
          m(`= ${uu(`-0.316\\,23`)}`),
        ]),
      },
    ],
  },
  {
    id: "q90",
    boxes: [{
      bare: true,
      steps: align([
        m(`\\sqrt{18} \\times \\sqrt{24} \\times \\sqrt{a} = 3\\sqrt{2} \\times 2\\sqrt{6} \\times \\sqrt{a}`),
        m(`= 12\\sqrt{3a}`),
        m(`\\therefore\\; a = ${uu(`3`)} \\text{ or } a = 3 \\times 3^2 = ${uu(`27`)} \\text{ (or any other reasonable answers)}`),
      ]),
    }],
  },

  /* ── PAGE 12 ── */
  {
    id: "q91",
    boxes: [{
      bare: true,
      steps: align([
        h("(a)(i)"),
        m(`(\\sqrt{x+1}+\\sqrt{x})(\\sqrt{x+1}-\\sqrt{x}) = (\\sqrt{x+1})^2 - (\\sqrt{x})^2`),
        m(`= x + 1 - x = ${uu(`1`)}`),
        h("(a)(ii)"),
        m(`\\frac{1}{\\sqrt{x+1}+\\sqrt{x}} = \\frac{1}{\\sqrt{x+1}+\\sqrt{x}} \\times \\frac{\\sqrt{x+1}-\\sqrt{x}}{\\sqrt{x+1}-\\sqrt{x}}`),
        m(`= \\frac{\\sqrt{x+1}-\\sqrt{x}}{1} = ${uu(`\\sqrt{x+1}-\\sqrt{x}`)}`, `(from (a)(i))`),
        h("(b)"),
        m(`\\frac{1}{\\sqrt{2}+\\sqrt{1}} + \\frac{1}{\\sqrt{3}+\\sqrt{2}} + \\cdots + \\frac{1}{\\sqrt{50}+\\sqrt{49}}`),
        m(`= (\\sqrt{2}-\\sqrt{1}) + (\\sqrt{3}-\\sqrt{2}) + \\cdots + (\\sqrt{50}-\\sqrt{49})`, `(from (a)(ii))`),
        m(`= \\sqrt{50} - \\sqrt{1} = ${uu(`5\\sqrt{2} - 1`)}`),
      ]),
    }],
  },
];

/* ── LEFT-MARGIN CONTROLS ── */
const UNDER = {
  q1: [23.9, 539.9, 3, 0.68],
  q2: [23.9, 626.3, 3, 0.68],
  q3: [23.9, 721.2, 3, 0.68],
  q4: [23.9, 80.9, 3, 0.68],
  q5: [23.9, 169.6, 2, 0.68],
  q6: [41.3, 254.7, 4, 0.72],
  q7: [41.3, 377.3, 4, 0.72],
  q8: [23.9, 535.4, 3, 0.68],
  q9: [41.3, 674.6, 4, 0.72],
  q10: [27.9, 270.4, 3, 0.68],
  q11: [212.7, 269.5, 2, 0.68],
  q12: [394.3, 268.9, 3, 0.68],
  q13: [45.3, 367.7, 4, 0.72],
  q14: [212.7, 366.9, 3, 0.68],
  q15: [411.7, 367.2, 4, 0.72],
  q16: [11.6, 505.9, 2, 0.68],
  q17: [230.1, 506.0, 4, 0.72],
  q18: [378.0, 505.7, 3, 0.68],
  q19: [45.3, 676.9, 4, 0.72],
  q20: [196.4, 676.8, 2, 0.68],
  q21: [411.7, 676.8, 4, 0.72],
  q22: [11.6, 339.3, 3, 0.68],
  q23: [231.8, 339.2, 4, 0.72],
  q24: [378.8, 339.5, 2, 0.68],
  q25: [45.3, 506.3, 6, 0.72],
  q26: [45.3, 657.2, 4, 0.72],
  q27: [45.3, 328.2, 6, 0.72],
  q28: [231.8, 328.6, 4, 0.72],
  q29: [412.5, 328.6, 6, 0.72],
  q30: [11.6, 531.7, 2, 0.68],
  q31: [198.1, 532.5, 3, 0.68],
  q32: [412.5, 532.3, 4, 0.72],
  q33: [27.9, 290.7, 3, 0.68],
  q34: [233.5, 290.7, 4, 0.65],
  q35: [395.1, 290.6, 3, 0.68],
  q36: [47.0, 396.8, 4, 0.65],
  q37: [214.4, 396.9, 3, 0.68],
  q38: [414.2, 396.8, 4, 0.65],
  q39: [45.3, 500.8, 4, 0.72],
  q40: [231.8, 501.1, 4, 0.72],
  q41: [412.5, 500.8, 6, 0.72],
  q42: [45.3, 677.4, 4, 0.72],
  q43: [231.8, 677.3, 6, 0.72],
  q44: [412.5, 677.3, 4, 0.72],
  q45: [27.9, 248.9, 3, 0.68],
  q46: [231.8, 248.8, 4, 0.72],
  q47: [395.1, 248.5, 3, 0.68],
  q48: [45.3, 381.6, 4, 0.72],
  q49: [214.4, 381.8, 3, 0.68],
  q50: [412.5, 381.9, 4, 0.72],
  q51: [45.3, 523.4, 4, 0.72],
  q52: [198.1, 522.5, 2, 0.68],
  q53: [412.5, 523.1, 4, 0.72],
  q54: [11.6, 649.6, 3, 0.68],
  q55: [231.8, 649.1, 6, 0.72],
  q56: [412.5, 649.1, 4, 0.72],
  q57: [23.9, 117.3, 3, 0.68],
  q58: [45.3, 246.6, 6, 0.72],
  q59: [45.3, 393.3, 4, 0.72],
  q60: [45.3, 516.3, 6, 0.72],
  q61: [11.6, 694.3, 3, 0.68],
  q62: [231.7, 694.5, 4, 0.72],
  q63: [378.8, 694.5, 3, 0.68],
  q64: [45.3, 110.1, 6, 0.72],
  q65: [231.8, 110.1, 4, 0.72],
  q66: [412.5, 110.2, 6, 0.72],
  q67: [45.3, 271.7, 4, 0.72],
  q68: [231.8, 271.9, 6, 0.72],
  q69: [412.5, 272.1, 4, 0.72],
  q70: [45.3, 436.4, 6, 0.72],
  q71: [231.8, 436.4, 4, 0.72],
  q72: [412.5, 436.5, 6, 0.72],
  q73: [45.3, 633.4, 4, 0.72],
  q74: [231.8, 633.4, 4, 0.72],
  q75: [412.5, 633.3, 4, 0.72],
  q76: [27.9, 105.1, 3, 0.68],
  q77: [315.3, 105.7, 4, 0.72],
  q78: [45.3, 229.9, 6, 0.72],
  q79: [198.1, 229.5, 3, 0.68],
  q80: [412.5, 229.5, 4, 0.72],
  q81: [11.6, 430.5, 3, 0.68],
  q82: [231.8, 430.2, 4, 0.72],
  q83: [378.8, 430.5, 3, 0.68],
  q84: [45.3, 657.4, 4, 0.72],
  q85: [281.6, 657.5, 3, 0.68],
  q86: [11.6, 92.2, 3, 0.68],
  q87: [47.0, 268.5, 4, 0.65],
  q88: [45.3, 371.8, 4, 0.72],
  q89: [45.3, 524.9, 4, 0.72],
  q90: [45.3, 669.5, 4, 0.72],
  q91: [45.3, 81.0, 6, 0.72],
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

// The photographed scale on page 2 has zero at pixel 699 and 88.6 pixels per unit.
// Match each mark to its own revealed row, with no hit target on the scale.
if(typeof document!=="undefined"){
  const style=document.createElement("style");
  const fraction=(top,bottom,minus=false)=>
    (minus?'<text x="9" y="15">−</text>':"")+
    '<text x="26" y="9">'+top+'</text><path d="M17 12H35" stroke="#153ea0"/><text x="26" y="22">'+bottom+'</text>';
  const marks=[
    [8,0,-18/7, fraction("18","7",true)],
    [8,1,17/9,'<text x="24" y="19" font-size="15">1.8</text><circle cx="29.7" cy="6" r="1.3"/>'],
    [9,0,-Math.sqrt(3)/3, fraction("√3","3",true)],
    [9,1,2*Math.PI/3,fraction("2π","3")]
  ];
  style.textContent=marks.map(([q,i,x,label])=>{
    const art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 34" text-anchor="middle" font-family="Times New Roman,serif" font-weight="bold" font-size="12" fill="#153ea0">'+label+'<path d="M20 25l8 8m0-8l-8 8" stroke="#c12d18" stroke-width="2.2" stroke-linecap="round"/></svg>';
    return 'body[data-book="jm20e"] .qa[data-q="q'+q+'"]:has(.ln[data-i="'+i+'"]:not(.hid))::'+(i?'after':'before')+
    '{content:"";position:absolute;pointer-events:none;z-index:1;width:48px;height:34px;left:calc('+((699+88.6*x)*595.32/1489-24)+'px - var(--qx));top:calc('+((q===8?1415:1762)*841.92/2105-29)+'px - var(--qy));background:url("data:image/svg+xml,'+encodeURIComponent(art)+'") center/contain no-repeat}';
  }).join("\n");
  style.textContent+='body[data-book="jm20e"] .s2s-dialog [data-do="try-lab"]{display:none}';
  document.head.append(style);
}
