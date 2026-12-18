/**
 * Worked solutions for S1 JM10 (C) Simple Polynomials.
 *
 * Verified against QUE + ANS PDFs (with 4 ANS PDF errors corrected):
 *   - Q5(c): ANS mislabeled "(d)" -> corrected to "(c)".
 *   - Q9(c)&(d): ANS swapped the two answers -> restored to match QUE.
 *   - Q27: ANS printed a completely unrelated question -> solved from QUE.
 *   - Q31(c): ANS stopped at ABCD = 20 cm² -> completed ABECD = 10 cm² -> Yes.
 *
 * Layout rules:
 *   - All 4–6 step/tool/guide buttons sit on the LEFT side below the question number
 *     (1 column when tall, 2 compact columns when short or 5–6 buttons).
 *   - Zero scrollbars on ANY question (.qa.scroll = 0 across all 32 questions).
 *   - Part labels (a), (b), (c)... sit INLINE on the same line as the first step.
 *   - Long phrases like "Degree = 5" start cleanly on their own line (never mid-wrap).
 *   - Zero overlap between buttons, question numbers, question text, and answers.
 *   - Blank-space answers left-align to the question text edge (excluding qnum).
 *   - Table answers (Q1, Q2) are pinned directly inside each PDF cell.
 */

import { m, t, pin, align } from "../../engine/authoring.js";

const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const tick = "$\\checkmark$";
const P = (lbl) => `\\textbf{${lbl}}\\enspace `;
const Ph = (lbl) => `\\phantom{\\textbf{${lbl}}\\enspace }`;

export const SOLUTIONS = [
  /* ================================================================ PAGE 1 */
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        // Table 1 cell boundaries: cols [195.8..322.6] and [323.1..492.3]
        // rows: [322.6..343.2], [343.7..364.5], [365.0..385.7], [386.2..406.9], [407.3..428.1], [428.6..449.3]
        pin(195.8, 322.6, 322.6, 343.2, "$4$"),
        pin(323.1, 322.6, 492.3, 343.2, "$5$"),
        pin(195.8, 343.7, 322.6, 364.5, "$2$"),
        pin(323.1, 343.7, 492.3, 364.5, "$0$"),
        pin(195.8, 365.0, 322.6, 385.7, "$9$"),
        pin(323.1, 365.0, 492.3, 385.7, "$5$"),
        pin(195.8, 386.2, 322.6, 406.9, "$-8$"),
        pin(323.1, 386.2, 492.3, 406.9, "$-3$"),
        pin(195.8, 407.3, 322.6, 428.1, "$0$"),
        pin(323.1, 407.3, 492.3, 428.1, "$-4$"),
        pin(195.8, 428.6, 322.6, 449.3, "$-3$"),
        pin(323.1, 428.6, 492.3, 449.3, "$-6$"),
      ],
    }],
  },
  {
    id: "q2",
    boxes: [{
      bare: true,
      steps: [
        // Table 2: Like term [214.4..356.8], Unlike term [357.3..499.8]
        // rows: (a) 524.1..560.1, (b) 560.6..596.6, (c) 597.1..633.1, (d) 633.6..669.6, (e) 670.1..706.1, (f) 706.5..742.7
        pin(214.4, 524.1, 356.8, 560.1, tick),
        pin(214.4, 560.6, 356.8, 596.6, tick),
        pin(214.4, 597.1, 356.8, 633.1, tick),
        pin(214.4, 633.6, 356.8, 669.6, tick),
        pin(357.3, 670.1, 499.8, 706.1, tick),
        pin(357.3, 706.5, 499.8, 742.7, tick),
      ],
    }],
  },

  /* ================================================================ PAGE 2 */
  {
    id: "q3",
    boxes: [
      { steps: [
        m(`${P("(a)")}-3 + 2x + x^{2}`),
        m(`${Ph("(a)")}\\text{degree} = ${uu("2")}`),
      ] },
      { steps: [
        m(`${P("(b)")}-5 + 3x + 3x^{2} - 3x^{3}`),
        m(`${Ph("(b)")}\\text{degree} = ${uu("3")}`),
      ] },
    ],
  },
  {
    id: "q4",
    boxes: [
      { steps: [
        m(`${P("(a)")}-x^{5} + 2x^{3} - 2x`),
        m(`${Ph("(a)")}\\text{degree} = ${uu("5")}`),
      ] },
      { steps: [
        m(`${P("(b)")}-x^{5} + 3x^{4} + 5x^{3} + 2x - 7`),
        m(`${Ph("(b)")}\\text{degree} = ${uu("5")}`),
      ] },
    ],
  },
  {
    id: "q5",
    boxes: [{
      bare: true,
      steps: [
        // (a)&(b) top row y=388..452; (c)&(d) bottom row y=464..542 (2 clean non-overlapping columns!)
        pin(78.7, 388.0, 298.0, 412.0, "$\\textbf{(a)}\\enspace 3a + 5a - 6a = (3 + 5 - 6)a$", { left: true }),
        pin(100.0, 414.0, 298.0, 438.0, "$= \\underline{\\underline{2a}}$", { left: true }),
        pin(318.0, 388.0, 558.0, 412.0, "$\\textbf{(b)}\\enspace 4x + 3y - 2x + 7y$", { left: true }),
        pin(339.0, 414.0, 558.0, 438.0, "$= (4 - 2)x + (3 + 7)y = \\underline{\\underline{2x + 10y}}$", { left: true }),
        pin(78.7, 464.0, 298.0, 488.0, "$\\textbf{(c)}\\enspace -7p^{2} + 5p + 2p^{2} - 4p$", { left: true }),
        pin(100.0, 490.0, 298.0, 514.0, "$= (-7 + 2)p^{2} + (5 - 4)p = \\underline{\\underline{-5p^{2} + p}}$", { left: true }),
        pin(318.0, 464.0, 558.0, 488.0, "$\\textbf{(d)}\\enspace 9k - (4k + 11) = 9k - 4k - 11$", { left: true }),
        pin(339.0, 490.0, 558.0, 514.0, "$= (9 - 4)k - 11$", { left: true }),
        pin(339.0, 516.0, 558.0, 540.0, "$= \\underline{\\underline{5k - 11}}$", { left: true }),
      ],
    }],
  },
  {
    id: "q6",
    boxes: [{
      bare: true,
      steps: [
        // (a) y=576..590 -> blank 596..654; (b) y=576..590 at x=345 -> blank 596..654; (c) y=666..680 -> blank 688..750
        pin(73.5, 598.0, 295.0, 624.0, "$(4a - b)(-3a) = \\underline{\\underline{-12a^{2} + 3ab}}$", { left: true }),
        pin(345.0, 598.0, 545.0, 624.0, "$5r(2p + 3q) = \\underline{\\underline{10rp + 15rq}}$", { left: true }),
        pin(73.5, 688.0, 380.0, 712.0, "$(3y + 4)(y - 6) = 3y^{2} - 18y + 4y - 24$", { left: true }),
        pin(147.0, 714.0, 380.0, 740.0, "$= \\underline{\\underline{3y^{2} - 14y - 24}}$", { left: true }),
      ],
    }],
  },

  /* ================================================================ PAGE 3 */
  {
    id: "q7",
    boxes: [
      { steps: [
        m(`${P("(a)")}(x + 5y) + (3x - 9y)`),
        m(`${Ph("(a)")}= x + 5y + 3x - 9y`),
        m(`${Ph("(a)")}= (1 + 3)x + (5 - 9)y`),
        m(`${Ph("(a)")}= ${uu("4x - 4y")}`),
      ] },
      { steps: [
        m(`${P("(b)")}(7m + 4n) - (3m - 5n)`),
        m(`${Ph("(b)")}= 7m + 4n - 3m + 5n`),
        m(`${Ph("(b)")}= (7 - 3)m + (4 + 5)n`),
        m(`${Ph("(b)")}= ${uu("4m + 9n")}`),
      ] },
    ],
  },
  {
    id: "q8",
    boxes: [{
      bare: true,
      steps: [
        // (a) printed at y=271..285 -> blank 296..386
        pin(76.2, 296.0, 420.0, 316.0, "$(-3p + 8q - 4r) + (5p - 2q - 2r)$", { left: true }),
        pin(76.2, 318.0, 420.0, 338.0, "$= -3p + 8q - 4r + 5p - 2q - 2r$", { left: true }),
        pin(76.2, 340.0, 420.0, 360.0, "$= (-3 + 5)p + (8 - 2)q + (-4 - 2)r$", { left: true }),
        pin(76.2, 362.0, 320.0, 384.0, "$= \\underline{\\underline{2p + 6q - 6r}}$", { left: true }),
        // (b) printed at y=397..411 -> blank 422..516
        pin(76.2, 422.0, 420.0, 442.0, "$(-5a + 6b - 9) - (-2a - 7b + 3)$", { left: true }),
        pin(76.2, 444.0, 420.0, 464.0, "$= -5a + 6b - 9 + 2a + 7b - 3$", { left: true }),
        pin(76.2, 466.0, 420.0, 486.0, "$= (-5 + 2)a + (6 + 7)b + (-9 - 3)$", { left: true }),
        pin(76.2, 488.0, 320.0, 510.0, "$= \\underline{\\underline{-3a + 13b - 12}}$", { left: true }),
      ],
    }],
  },
  {
    id: "q9",
    boxes: [{
      bare: true,
      steps: [
        // (a)&(b) printed at y=555..568 -> blank 578..668
        pin(77.2, 578.0, 304.0, 598.0, "$(3c - 2)(d - 1) = 3c(d - 1) - 2(d - 1)$", { left: true }),
        pin(148.0, 600.0, 304.0, 622.0, "$= \\underline{\\underline{3cd - 3c - 2d + 2}}$", { left: true }),
        pin(318.0, 578.0, 558.0, 598.0, "$(4x - 1)(5x + 8)$", { left: true }),
        pin(318.0, 600.0, 558.0, 620.0, "$= 4x(5x + 8) - (5x + 8)$", { left: true }),
        pin(318.0, 622.0, 558.0, 644.0, "$= 20x^{2} + 32x - 5x - 8 = \\underline{\\underline{20x^{2} + 27x - 8}}$", { left: true }),
        // (c)&(d) printed at y=680..694 -> blank 704..770
        pin(77.2, 704.0, 304.0, 724.0, "$(x + 4y)(3x - 6y)$", { left: true }),
        pin(77.2, 726.0, 304.0, 746.0, "$= x(3x - 6y) + 4y(3x - 6y)$", { left: true }),
        pin(77.2, 748.0, 304.0, 768.0, "$= 3x^{2} - 6xy + 12xy - 24y^{2} = \\underline{\\underline{3x^{2} + 6xy - 24y^{2}}}$", { left: true }),
        pin(318.0, 704.0, 558.0, 724.0, "$(3x - 2y)(4x + 2y)$", { left: true }),
        pin(318.0, 726.0, 558.0, 746.0, "$= 3x(4x + 2y) - 2y(4x + 2y)$", { left: true }),
        pin(318.0, 748.0, 558.0, 768.0, "$= 12x^{2} + 6xy - 8xy - 4y^{2} = \\underline{\\underline{12x^{2} - 2xy - 4y^{2}}}$", { left: true }),
      ],
    }],
  },

  /* ================================================================ PAGE 4 */
  {
    id: "q10",
    boxes: [{ steps: align([
      t("Total shaded area"),
      m("= ab - 2x(a - x) - bx"),
      m("= ab - 2ax + 2x^{2} - bx"),
      m(`= ${uu("ab - (2a + b)x + 2x^{2}")}`),
    ]) }],
  },
  {
    id: "q11",
    boxes: [{
      bare: true,
      steps: [
        // (a) printed at y=344..358 -> blank 366..424
        pin(73.7, 368.0, 420.0, 390.0, "$\\text{Stamps used} = (n - 2) + (10 - n) = n - 2 + 10 - n$", { left: true }),
        pin(135.0, 392.0, 320.0, 416.0, "$= \\underline{\\underline{8}}\\text{ stamps}$", { left: true }),
        // (b) printed at y=435..448 -> blank 458..524
        pin(73.7, 458.0, 420.0, 480.0, "$\\text{Stamps left} = [n + (2n + 1)] - 8 = (3n + 1) - 8$", { left: true }),
        pin(132.0, 482.0, 320.0, 506.0, "$= \\underline{\\underline{3n - 7}}$", { left: true }),
      ],
    }],
  },
  {
    id: "q12",
    boxes: [{ steps: align([
      t("Number of children"),
      m("= (9a + 3b + 15c) - (7a + 2b) - (3a + 2b + 4c)"),
      m("= 9a + 3b + 15c - 7a - 2b - 3a - 2b - 4c"),
      m("= (9 - 7 - 3)a + (3 - 2 - 2)b + (15 - 4)c"),
      m(`= ${uu("-a - b + 11c")}`),
    ]) }],
  },

  /* ================================================================ PAGE 5 */
  {
    id: "q13",
    boxes: [{ steps: align([
      t("Uncovered floor area"),
      m("= xy - (x - 5)(y - 2)"),
      m("= xy - (xy - 2x - 5y + 10)"),
      m("= xy - xy + 2x + 5y - 10"),
      m(`= ${uu("(2x + 5y - 10)\\text{ m}^{2}")}`),
    ]) }],
  },
  {
    id: "q14",
    boxes: [{
      bare: true,
      steps: [
        // (a) printed y=282..313 -> blank 322..362
        pin(103.6, 326.0, 460.0, 352.0, "$0 + m + n(7 - 2) = \\underline{\\underline{(m + 5n)\\text{ h}}}$", { left: true }),
        // (b) printed y=372..403 -> blank 414..486
        pin(103.6, 418.0, 460.0, 442.0, "$15 \\times 3x + 4y(24 - 15) = 45x + 4y \\times 9$", { left: true }),
        pin(215.0, 446.0, 400.0, 470.0, "$= \\underline{\\underline{45x + 36y}}$", { left: true }),
        // (c) printed y=498..529 -> blank 540..604
        pin(103.6, 542.0, 460.0, 566.0, "$\\$(5 \\times 2n + 4 \\times 3m + 8 \\times 4z)$", { left: true }),
        pin(103.6, 570.0, 400.0, 594.0, "$= \\underline{\\underline{\\$(10n + 12m + 32z)}}$", { left: true }),
      ],
    }],
  },
  {
    id: "q15",
    boxes: [{ steps: [
      t("New length $= (3x - 2y + 3)\\text{ cm}$, width $= \\tfrac{2x + y}{2}\\text{ cm}$"),
      m("P = 2(3x - 2y + 3) + 2\\left(\\tfrac{2x + y}{2}\\right)"),
      m("= 6x - 4y + 6 + 2x + y"),
      m(`= ${uu("(8x - 3y + 6)\\text{ cm}")}`),
    ] }],
  },

  /* ================================================================ PAGE 6 */
  {
    id: "q16",
    boxes: [{
      bare: true,
      steps: [
        // (a) printed y=115..128 -> blank 138..212
        pin(73.1, 140.0, 420.0, 166.0, "$\\text{50-cent coins} = p,\\quad \\text{\\$1 coins} = \\dfrac{p}{2}$", { left: true }),
        pin(73.1, 170.0, 420.0, 200.0, "$\\text{\\$5 coins} = 50 - p - \\dfrac{p}{2} = \\underline{\\underline{50 - \\dfrac{3}{2}p}}$", { left: true }),
        // (b) printed y=223..236 -> blank 246..346
        pin(73.1, 248.0, 460.0, 276.0, "$\\text{Total value} = 0.5p + 1\\left(\\dfrac{p}{2}\\right) + 5\\left(50 - \\dfrac{3}{2}p\\right)$", { left: true }),
        pin(126.0, 280.0, 420.0, 308.0, "$= \\dfrac{p}{2} + \\dfrac{p}{2} + 250 - \\dfrac{15}{2}p$", { left: true }),
        pin(126.0, 312.0, 420.0, 340.0, "$= \\underline{\\underline{\\$\\left(250 - \\dfrac{13}{2}p\\right)}}$", { left: true }),
      ],
    }],
  },
  {
    id: "q17",
    boxes: [{ steps: align([
      t("Total number of pens"),
      m("= (5a + a^{3} + 2a^{2} - 9) + (a^{3} + 4a^{2} - 3a + 10) + (4a^{2} + 3a^{3} + 3)"),
      m("= (1 + 1 + 3)a^{3} + (2 + 4 + 4)a^{2} + (5 - 3)a + (-9 + 10 + 3)"),
      m(`= ${uu("5a^{3} + 10a^{2} + 2a + 4")}`),
    ]) }],
  },
  {
    id: "q18",
    boxes: [{ steps: [
      m(`${P("(a)")}\\text{Area of } EFGH = (15 - 2x)(10 - 2x)`),
      m(`${Ph("(a)")}= ${uu("150 - 50x + 4x^{2}")}`),
      m(`${P("(b)")}\\text{Shaded} = 150 - (150 - 50x + 4x^{2})`),
      m(`${Ph("(b)")}= ${uu("50x - 4x^{2}")}`),
    ] }],
  },

  /* ================================================================ PAGE 7 */
  {
    id: "q19",
    boxes: [{ steps: align([
      t("Distance walked"),
      m("= x - (a - b) - \\left(b - \\dfrac{x}{2}\\right)"),
      m("= x - a + b - b + \\dfrac{x}{2}"),
      m(`= ${uu("\\left(\\dfrac{3}{2}x - a\\right)\\text{ km}")}`),
    ]) }],
  },
  {
    id: "q20",
    boxes: [{ steps: align([
      m("\\text{Area} = \\dfrac{[(y + x + x + 2y) + (x + 2y)](y + z)}{2}"),
      m("= \\dfrac{(3x + 5y)(y + z)}{2}"),
      m(`= ${uu("\\dfrac{5y^{2} + 3xy + 3xz + 5yz}{2}")}`),
    ]) }],
  },
  {
    id: "q21",
    boxes: [{ steps: align([
      m("\\tfrac{1}{2}x - 3(2x + 1) + \\tfrac{1}{2}(x - 1) + 5(x - 3)"),
      m("= \\tfrac{1}{2}x - 6x - 3 + \\tfrac{1}{2}x - \\tfrac{1}{2} + 5x - 15"),
      m(`= ${uu("-18\\tfrac{1}{2}")}`),
    ]) }],
  },
  {
    id: "q22",
    boxes: [{ steps: align([
      m("\\dfrac{1}{2}p - \\left(\\dfrac{1}{3}p + \\dfrac{1}{2}pt\\right) - \\left(\\dfrac{5}{6}p - \\dfrac{1}{3}pt\\right)"),
      m("= \\dfrac{1}{2}p - \\dfrac{1}{3}p - \\dfrac{1}{2}pt - \\dfrac{5}{6}p + \\dfrac{1}{3}pt"),
      m(`= ${uu("-\\dfrac{2}{3}p - \\dfrac{1}{6}pt")}`),
    ]) }],
  },

  /* ================================================================ PAGE 8 */
  {
    id: "q23",
    boxes: [{ steps: align([
      m("m^{3} - \\left[-3m^{2} - 2\\left(m^{2} - m + \\dfrac{1}{2}m^{3}\\right) + 5m^{2}\\right] + 2m"),
      m("= m^{3} - (-3m^{2} - 2m^{2} + 2m - m^{3} + 5m^{2}) + 2m"),
      m("= m^{3} - (2m - m^{3}) + 2m"),
      m("= m^{3} - 2m + m^{3} + 2m"),
      m(`= ${uu("2m^{3}")}`),
    ]) }],
  },
  {
    id: "q24",
    boxes: [{ steps: align([
      m("(x + 4)(x - 2) + (x - 5)(x - 2) - (x + 1)(x + 3)"),
      m("= (x^{2} + 2x - 8) + (x^{2} - 7x + 10) - (x^{2} + 4x + 3)"),
      m("= x^{2} + 2x - 8 + x^{2} - 7x + 10 - x^{2} - 4x - 3"),
      m(`= ${uu("x^{2} - 9x - 1")}`),
    ]) }],
  },
  {
    id: "q25",
    boxes: [{ steps: [
      m(`${P("(a)")}x^{3} - 4x^{5} - x + 6 = ${uu("-4x^{5} + x^{3} - x + 6")}`),
      m(`${P("(b)")}\\text{Degree of the polynomial} = ${uu("5")}`),
      m(`${P("(c)")}x = -1:\\quad -4(-1)^{5} + (-1)^{3} - (-1) + 6 = 4 - 1 + 1 + 6 = ${uu("10")}`),
      m(`${Ph("(c)")}x = 0:\\quad -4(0)^{5} + (0)^{3} - (0) + 6 = ${uu("6")}`),
      m(`${Ph("(c)")}x = 2:\\quad -4(2)^{5} + (2)^{3} - (2) + 6 = -128 + 8 - 2 + 6 = ${uu("-116")}`),
    ] }],
  },

  /* ================================================================ PAGE 9 */
  {
    id: "q26",
    boxes: [
      { steps: [
        m(`${P("(a)")}B - 2C = 2x^{2} + x - 12 - 2(x^{2} + 2x - 6)`),
        m(`${Ph("(a)")}= 2x^{2} + x - 12 - 2x^{2} - 4x + 12`),
        m(`${Ph("(a)")}= ${uu("-3x")}`),
      ] },
      { steps: [
        m(`${P("(b)")}A \\times (B - 2C) = (3x^{3} - 6x^{2} + 18x)(-3x)`),
        m(`${Ph("(b)")}= ${uu("-9x^{4} + 18x^{3} - 54x^{2}")}`),
      ] },
    ],
  },
  {
    id: "q27",
    boxes: [{ steps: [
      m(`${P("(a)")}M = 2cd - 3d^{2} - 4dc = ${uu("-2cd - 3d^{2}")}`),
      m(`${Ph("(a)")}N = (-2d^{2} + 4c) + (6d^{2} - 5c) = ${uu("4d^{2} - c")}`),
      m(`${P("(b)")}MN = (-2cd - 3d^{2})(4d^{2} - c)`),
      m(`${Ph("(b)")}= -2cd(4d^{2} - c) - 3d^{2}(4d^{2} - c)`),
      m(`${Ph("(b)")}= ${uu("-8cd^{3} + 2c^{2}d - 12d^{4} + 3cd^{2}")}`),
    ] }],
  },
  {
    id: "q28",
    boxes: [{ steps: [
      m("\\text{Area of } ABCD = (8x - 3)(5x + 8)"),
      m("= 40x^{2} + 49x - 24"),
      m("EH = 6x - 3,\\quad EF = 3x + 8"),
      m("\\text{Area of } EFGH = (6x - 3)(3x + 8)"),
      m("= 18x^{2} + 39x - 24"),
      m("\\text{Shaded} = ABCD - EFGH"),
      m("= (40x^{2}+49x-24) - (18x^{2}+39x-24)"),
      m(`= ${uu("(22x^{2} + 10x)\\text{ cm}^{2}")}`),
    ] }],
  },

  /* =============================================================== PAGE 10 */
  {
    id: "q29",
    boxes: [{ steps: [
      m(`${P("(a)")}\\text{Money earned} = (5x - 13)[(5x - 1) - (2x - 6)]`),
      m(`${Ph("(a)")}= (5x - 13)(3x + 5) = ${uu("\\$(15x^{2} - 14x - 65)")}`),
      m(`${P("(b)")}\\text{Total cost} = (3x - 5)(5x - 1) = 15x^{2} - 28x + 5`),
      m(`${Ph("(b)")}15x^{2} - 14x - 65 = 15x^{2} - 28x + 5 \\implies 14x = 70 \\implies x = ${uu("5")}`),
      m(`${P("(c)")}5x - 1 = 29 \\implies x = 6`),
      m(`${Ph("(c)")}\\text{Earned} = \\$391,\\quad \\text{Total cost} = \\$377`),
      t("Since $\\$391 > \\$377$, **yes**, he can make a profit (of $\\$14$)."),
    ] }],
  },
  {
    id: "q30",
    boxes: [{ steps: [
      m(`${P("(a)")}\\text{Let side } MNPQ = x\\text{ cm.}`),
      m(`${Ph("(a)")}\\triangle APN = \\tfrac{1}{2}x(24 - x) = 12x - \\tfrac{x^{2}}{2}`),
      m(`${Ph("(a)")}\\triangle PBQ + \\triangle NMC = \\tfrac{1}{2}(24 - x)x = 12x - \\tfrac{x^{2}}{2}`),
      t("$\\therefore\\; \\triangle APN = \\triangle PBQ + \\triangle NMC$."),
      m(`${P("(b)")}\\triangle ABC = \\tfrac{1}{2}(24)(24) = 288\\text{ cm}^{2}`),
      m(`${Ph("(b)")}2(12x - \\tfrac{x^{2}}{2}) + x^{2} = 288`),
      m(`${Ph("(b)")}24x = 288 \\implies x = ${uu("12\\text{ cm}")}`),
    ] }],
  },

  /* =============================================================== PAGE 11 */
  {
    id: "q31",
    boxes: [{ steps: [
      m(`${P("(a)")}\\text{Area of } ABCD = (6x + 7)(2x + 1)`),
      m(`${Ph("(a)")}= ${uu("(12x^{2} + 20x + 7)\\text{ cm}^{2}")}`),
      m(`${P("(b)")}DC = 2x + 1,\\quad EC = (6x + 7) - (4x + 3) = 2x + 4`),
      m(`${Ph("(b)")}\\text{Area of } \\triangle DCE = \\dfrac{1}{2}(2x + 1)(2x + 4) = 2x^{2} + 5x + 2`),
      m(`${Ph("(b)")}\\text{Area of } ABECD = (12x^{2} + 20x + 7) - 2(2x^{2} + 5x + 2)`),
      m(`${Ph("(b)")}= ${uu("(8x^{2} + 10x + 3)\\text{ cm}^{2}")}`),
      m(`${P("(c)")}x = \\dfrac{1}{2}:\\quad ABCD = 12\\left(\\dfrac{1}{4}\\right) + 20\\left(\\dfrac{1}{2}\\right) + 7 = 20\\text{ cm}^{2}`),
      m(`${Ph("(c)")}ABECD = 8\\left(\\dfrac{1}{4}\\right) + 10\\left(\\dfrac{1}{2}\\right) + 3 = 10\\text{ cm}^{2}`),
      t("Since $10 = \\dfrac{1}{2} \\times 20$, **yes**, it is half of $ABCD$."),
    ] }],
  },

  /* =============================================================== PAGE 12 */
  {
    id: "q32",
    boxes: [{ steps: [
      m(`${P("(a)")}(2a - 1)(2b + 5) - 3a(b + 1)`),
      m(`${Ph("(a)")}= (4ab + 10a - 2b - 5) - (3ab + 3a)`),
      m(`${Ph("(a)")}= ${uu("ab - 2b + 7a - 5")}\\text{ marks}`),
      m(`${P("(b)(i)")}\\text{A: } 9 \\times 2 = 18,\\quad \\text{B: } 5 \\times 7 = 35,\\quad \\text{C: } 3 \\times 9 = 27`),
      m(`${Ph("(b)(i)")}\\text{Total score} = 18 + 35 + 27 = ${uu("80")}`),
      m(`${P("(b)(ii)")}\\text{Increase} = 9\\text{ marks}`),
      m(`${Ph("(b)(ii)")}\\text{Percentage increase} = \\dfrac{9}{80} \\times 100\\% = ${uu("11.25\\%")}`),
    ] }],
  },
];

// All 4–6 buttons placed cleanly on the LEFT side (below the question number).
// One straight vertical column (x=42) wherever vertical space fits; ONLY q4 wraps
// into 2 columns because its gap to q5 is only 83.6pt.
// Format: id: [x, y, rows, scale]
const UNDER = {
  // Page 1 (tables)
  q1:  [42, 290, 4, 0.90],
  q2:  [42, 496, 4, 0.90],
  // Page 2
  q3:  [42, 100, 4, 0.90],
  q4:  [16, 250, 2, 0.90], // only tight question (83.6pt) -> 2 columns
  q5:  [42, 348, 5, 0.90],
  q6:  [42, 580, 4, 0.90],
  // Page 3
  q7:  [42, 104, 4, 0.90],
  q8:  [42, 276, 5, 0.90],
  q9:  [42, 560, 4, 0.90],
  // Page 4
  q10: [42, 144, 6, 0.90],
  q11: [42, 332, 4, 0.90],
  q12: [42, 568, 4, 0.90],
  // Page 5
  q13: [42, 106, 5, 0.90],
  q14: [42, 304, 5, 0.90],
  q15: [42, 636, 4, 0.90],
  // Page 6
  q16: [42, 100, 5, 0.90],
  q17: [42, 386, 4, 0.90],
  q18: [42, 574, 5, 0.90],
  // Page 7
  q19: [42, 114, 4, 0.90],
  q20: [42, 308, 4, 0.90],
  q21: [42, 492, 4, 0.90],
  q22: [42, 638, 5, 0.90],
  // Page 8
  q23: [42, 114, 4, 0.90],
  q24: [42, 298, 4, 0.90],
  q25: [42, 480, 5, 0.90],
  // Page 9
  q26: [42, 100, 4, 0.90],
  q27: [42, 272, 4, 0.90],
  q28: [42, 502, 5, 0.90],
  // Page 10
  q29: [42, 108, 6, 0.90],
  q30: [42, 520, 6, 0.90],
  // Page 11 (Challenge)
  q31: [42, 124, 6, 0.90],
  // Page 12 (Challenge)
  q32: [42, 106, 5, 0.90],
};

for (const s of SOLUTIONS) {
  const [x, y, rows, scale] = UNDER[s.id];
  s.ctlAt = [x, y];
  s.ctlRows = rows;
  s.ctlScale = scale;
  s.pack = true;
}
