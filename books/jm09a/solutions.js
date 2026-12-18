/**
 * Worked solutions for JM09 (A) Angles related to Lines, following the ANS.
 * The step buttons stay inside each answer blank (the engine places them),
 * so they cannot sit on a question number or on the next question's buttons.
 */

import { m, t, h } from "../../engine/authoring.js";

const st = "adj. ∠s on st. line";
const at = "∠s at a pt.";
const vo = "vert. opp. ∠s";
const tri = "∠ sum of △";
const uu = (tex) => `\\underline{\\underline{${tex}}}`;

function q(id, _y, boxes) {
  return { id, pack: true, boxes };
}

export const SOLUTIONS = [
  q("q1", 500, [
    { steps: [h("(a)"), m("70^\\circ + x = 180^\\circ", st), m("x = 180^\\circ - 70^\\circ"), m(`= ${uu("110^\\circ")}`)] },
    { steps: [h("(b)"), m("130^\\circ + 2x = 180^\\circ", st), m("2x = 50^\\circ"), m(`x = ${uu("25^\\circ")}`)] },
  ]),
  q("q2", 690, [
    { steps: [h("(a)"), m("x + x + 90^\\circ = 180^\\circ", st), m("2x + 90^\\circ = 180^\\circ"), m("2x = 90^\\circ"), m(`x = ${uu("45^\\circ")}`)] },
    { steps: [h("(b)"), m("55^\\circ + 30^\\circ + (x + 15^\\circ) = 180^\\circ", st), m("x + 100^\\circ = 180^\\circ"), m(`x = ${uu("80^\\circ")}`)] },
  ]),
  q("q3", 185, [
    { steps: [h("(a)"), m("65^\\circ + 2z + (3z - 5^\\circ) = 180^\\circ", st), m("5z + 60^\\circ = 180^\\circ"), m("5z = 120^\\circ"), m(`z = ${uu("24^\\circ")}`)] },
    { steps: [h("(b)"), m("(8z + 36^\\circ) + (5z - 9^\\circ) + 4z = 180^\\circ", st), m("17z + 27^\\circ = 180^\\circ"), m("17z = 153^\\circ"), m(`z = ${uu("9^\\circ")}`)] },
  ]),
  q("q4", 580, [
    { steps: [h("(a)"), m("a + 115^\\circ = 360^\\circ", at), m("a = 360^\\circ - 115^\\circ"), m(`= ${uu("245^\\circ")}`)] },
    { steps: [h("(b)"), m("2x + 8x = 360^\\circ", at), m("10x = 360^\\circ"), m(`x = ${uu("36^\\circ")}`)] },
    { steps: [h("(c)"), m("3b + 90^\\circ + 2b = 360^\\circ", at), m("5b + 90^\\circ = 360^\\circ"), m("5b = 270^\\circ"), m(`b = ${uu("54^\\circ")}`)] },
  ]),
  q("q5", 745, [
    { steps: [t("(a)"), m("60^\\circ + x + 90^\\circ + (x - 14^\\circ) = 360^\\circ", at), m("2x + 136^\\circ = 360^\\circ"), m("2x = 224^\\circ"), m(`x = ${uu("112^\\circ")}`)] },
    { steps: [t("(b)"), m("3c + (2c - 3^\\circ) + 5c + c = 360^\\circ", at), m("11c - 3^\\circ = 360^\\circ"), m("11c = 363^\\circ"), m(`c = ${uu("33^\\circ")}`)] },
    { steps: [t("(c)"), m("2x + 75^\\circ + (3x + 10^\\circ) + 100^\\circ = 360^\\circ", at), m("5x + 185^\\circ = 360^\\circ"), m("5x = 175^\\circ"), m(`x = ${uu("35^\\circ")}`)] },
  ]),
  q("q6", 385, [
    { steps: [h("(a)"), m("2d = 80^\\circ", vo), m(`d = ${uu("40^\\circ")}`)] },
    { steps: [h("(b)"), m("120^\\circ - a = 50^\\circ", vo), m(`a = ${uu("70^\\circ")}`)] },
    { steps: [h("(c)"), m("9p + 50^\\circ = 113^\\circ", vo), m("9p = 63^\\circ"), m(`p = ${uu("7^\\circ")}`)] },
  ]),
  q("q7", 580, [
    { steps: [h("(a)"), m("y = 3y - 80^\\circ", vo), m("80^\\circ = 2y"), m(`y = ${uu("40^\\circ")}`)] },
    { steps: [h("(b)"), m("\\angle AOC = \\angle BOD", vo), m("4b = b + 78^\\circ"), m("3b = 78^\\circ"), m(`b = ${uu("26^\\circ")}`)] },
    { steps: [h("(c)"), m("\\angle AOC = \\angle BOD", vo), m("2p - 28^\\circ = p + 26^\\circ"), m(`p = ${uu("54^\\circ")}`)] },
  ]),
  q("q8", 710, [
    { steps: [
      h("(a)"),
      m("\\angle BOF = a", vo),
      m("3a + \\angle BOF + 64^\\circ = 180^\\circ", st),
      m("3a + a + 64^\\circ = 180^\\circ"),
      m("4a + 64^\\circ = 180^\\circ"),
      m("4a = 116^\\circ"),
      m(`a = ${uu("29^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle AOF + a = 180^\\circ", st),
      m("\\angle AOF + 29^\\circ = 180^\\circ"),
      m(`\\angle AOF = ${uu("151^\\circ")}`),
    ] },
  ]),
  q("q9", 100, [{ steps: [
    m("\\angle AOD + 76^\\circ = 180^\\circ", st),
    m("\\angle AOD = 104^\\circ"),
    m("\\angle BOE = \\dfrac{\\angle AOD}{4}"),
    m("= \\dfrac{104^\\circ}{4}"),
    m("= 26^\\circ"),
    m("\\angle BOC = \\angle AOD", vo),
    m("26^\\circ + \\angle COE = 104^\\circ"),
    m(`\\angle COE = ${uu("78^\\circ")}`),
  ] }]),
  q("q10", 310, [{ steps: [
    m("\\angle BOC + 55^\\circ = 180^\\circ", st),
    m("\\angle BOC = 125^\\circ"),
    m("\\angle AOE = \\dfrac{\\angle BOC}{5}"),
    m("= \\dfrac{125^\\circ}{5}"),
    m("= 25^\\circ"),
    m("\\angle AOD = \\angle BOC", vo),
    m("25^\\circ + \\angle DOE = 125^\\circ"),
    m(`\\angle DOE = ${uu("100^\\circ")}`),
  ] }]),
  q("q11", 530, [{ steps: [
    m("\\angle BOC = \\angle AOD - \\angle AOB - \\angle COD"),
    m("= 152^\\circ - 31^\\circ - 31^\\circ"),
    m(`= ${uu("90^\\circ")}`),
    t("$\\therefore$ $\\angle BOC$ is a right angle."),
  ] }]),
  q("q12", 680, [
    { steps: [h("(a)"), m("\\angle COD = \\angle AOD - \\angle AOC"), m("= 161^\\circ - 138^\\circ"), m(`= ${uu("23^\\circ")}`)] },
    { steps: [h("(b)"), m("\\angle BOC = \\angle AOC - \\angle AOB"), m("= \\angle AOC - 2\\angle COD"), m("= 138^\\circ - 2(23^\\circ)"), m("= 138^\\circ - 46^\\circ"), m(`= ${uu("92^\\circ")}`)] },
  ]),
  q("q13", 145, [{ steps: [
    m("\\angle BOC + 117^\\circ = 180^\\circ", st),
    m("\\angle BOC = 63^\\circ"),
    m("\\angle AOB + \\angle BOC = 90^\\circ"),
    m("\\angle AOB + 63^\\circ = 90^\\circ"),
    m(`\\angle AOB = ${uu("27^\\circ")}`),
  ] }]),
  q("q14", 270, [{ steps: [
    m("\\angle COD + 123^\\circ = 180^\\circ", st),
    m("\\angle COD = 57^\\circ"),
    m("\\angle BOC + \\angle COD = 135^\\circ"),
    m("\\angle BOC + 57^\\circ = 135^\\circ"),
    m(`\\angle BOC = ${uu("78^\\circ")}`),
  ] }]),
  q("q15", 400, [{ steps: [
    m(`a = ${uu("90^\\circ")}`, vo),
    m("40^\\circ + b + 90^\\circ = 180^\\circ", st),
    m(`b = ${uu("50^\\circ")}`),
  ] }]),
  q("q16", 550, [
    { steps: [
      h("(a)"),
      m("2x - 10^\\circ = 62^\\circ", vo),
      m("2x = 72^\\circ"),
      m(`x = ${uu("36^\\circ")}`),
      m("y = x - 8^\\circ", vo),
      m("= 36^\\circ - 8^\\circ"),
      m(`= ${uu("28^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle DOE + \\angle EOF = (x - 8^\\circ) + 62^\\circ"),
      m("= 36^\\circ - 8^\\circ + 62^\\circ"),
      m("= 90^\\circ"),
      t("$\\therefore$ $AD$ is perpendicular to $CF$."),
    ] },
  ]),
  q("q17", 740, [
    { steps: [h("(a)"), m("(4x + 24^\\circ) + (5x - 15^\\circ) = 180^\\circ", st), m("9x + 9^\\circ = 180^\\circ"), m("9x = 171^\\circ"), m(`x = ${uu("19^\\circ")}`)] },
    { steps: [h("(b)"), m("\\angle POS + 4x = 180^\\circ", st), m("\\angle POS + 4(19^\\circ) = 180^\\circ"), m(`\\angle POS = ${uu("104^\\circ")}`)] },
  ]),
  q("q18", 105, [{ steps: [
    m("\\angle COE = 104^\\circ", vo),
    m("\\angle AOC + \\angle COE + \\angle BOE = 180^\\circ", st),
    m("2\\angle AOC + 104^\\circ = 180^\\circ"),
    m("2\\angle AOC = 76^\\circ"),
    m(`\\angle AOC = ${uu("38^\\circ")}`),
  ] }]),
  q("q19", 270, [
    { steps: [h("(a)"), m("2x + 140^\\circ = 180^\\circ", st), m("2x = 40^\\circ"), m(`x = ${uu("20^\\circ")}`)] },
    { steps: [h("(b)"), m("\\angle AOC + \\angle COD = 2(20^\\circ) + [3(20^\\circ) - 10^\\circ]"), m("= 40^\\circ + 50^\\circ"), m("= 90^\\circ"), t("$\\therefore$ $\\angle AOC$ and $\\angle COD$ are complementary angles.")] },
  ]),
  q("q20", 475, [
    { steps: [h("(a)"), m("3x + 75^\\circ = 180^\\circ", st), m("3x = 105^\\circ"), m(`x = ${uu("35^\\circ")}`)] },
    { steps: [h("(b)"), m("\\angle AOD + \\angle BOC = [2(35^\\circ) + 5^\\circ] + 3(35^\\circ)"), m("= 75^\\circ + 105^\\circ"), m("= 180^\\circ"), t("$\\therefore$ $\\angle AOD$ and $\\angle BOC$ are supplementary angles.")] },
  ]),
  q("q21", 665, [
    { steps: [h("(a)"), m("\\angle AOD + \\angle COD = 180^\\circ", st), m("142^\\circ + (x + 20^\\circ) = 180^\\circ"), m("x + 162^\\circ = 180^\\circ"), m(`x = ${uu("18^\\circ")}`)] },
    { steps: [h("(b)"), m("\\angle AOB + \\angle BOC = 180^\\circ", st), m("\\angle AOB + (4x + 16^\\circ) = 180^\\circ"), m("\\angle AOB + 4(18^\\circ) + 16^\\circ = 180^\\circ"), m("\\angle AOB = 92^\\circ"), t("$\\therefore$ $\\angle AOB$ is not a right angle.")] },
  ]),
  q("q22", 100, [{ steps: [
    m("140^\\circ + y = (2y - 15^\\circ) + 90^\\circ + (y + 15^\\circ)", at),
    m("140^\\circ + y = 3y + 90^\\circ"),
    m("50^\\circ = 2y"),
    m(`y = ${uu("25^\\circ")}`),
  ] }]),
  q("q23", 230, [{ steps: [
    m("\\angle OAB + \\angle ABO + \\angle AOB = 180^\\circ", tri),
    m("50^\\circ + 60^\\circ + \\angle AOB = 180^\\circ"),
    m("\\angle AOB = 70^\\circ"),
    t("$\\therefore$ $OC$ bisects reflex $\\angle AOB$."),
    t("$\\therefore$ $\\angle AOC = \\angle BOC$."),
    m("\\angle AOB + \\angle AOC + \\angle BOC = 360^\\circ", at),
    m("70^\\circ + 2\\angle AOC = 360^\\circ"),
    m("2\\angle AOC = 290^\\circ"),
    m(`\\angle AOC = ${uu("145^\\circ")}`),
  ] }]),
  q("q24", 415, [{ steps: [
    m(`y = ${uu("40^\\circ")}`, vo),
    m("z + 120^\\circ = 180^\\circ", st),
    m(`z = ${uu("60^\\circ")}`),
    t("In $\\triangle AEF$,"),
    m("y + z + x = 180^\\circ", tri),
    m("40^\\circ + 60^\\circ + x = 180^\\circ"),
    m(`x = ${uu("80^\\circ")}`),
  ] }]),
  q("q25", 615, [{ steps: [
    m("y + 340^\\circ = 360^\\circ", at),
    m(`y = ${uu("20^\\circ")}`),
    m("\\angle BEC + 140^\\circ = 180^\\circ", st),
    m("\\angle BEC = 40^\\circ"),
    m("\\angle CBE = x", vo),
    t("In $\\triangle BEC$,"),
    m("y + 40^\\circ + x = 180^\\circ", tri),
    m("20^\\circ + 40^\\circ + x = 180^\\circ"),
    m(`x = ${uu("120^\\circ")}`),
  ] }]),
  q("q26", 110, [
    { steps: [
      m("\\angle ACB + 131^\\circ = 180^\\circ", st),
      m("\\angle ACB = 49^\\circ"),
      t("In $\\triangle ABC$,"),
      m("\\angle BAC + 90^\\circ + 49^\\circ = 180^\\circ", tri),
      m("\\angle BAC = 41^\\circ"),
    ] },
    { steps: [
      t("In $\\triangle ADE$,"),
      m("x + 67^\\circ + 41^\\circ = 180^\\circ", tri),
      m(`x = ${uu("72^\\circ")}`),
    ] },
  ]),
  q("q27", 290, [
    { steps: [
      m("\\angle AOB + \\angle BOC + \\angle AOC = 360^\\circ", at),
      m("\\dfrac{8}{11}\\angle AOC + \\angle AOC + \\angle AOC = 360^\\circ"),
      m("\\dfrac{30}{11}\\angle AOC = 360^\\circ"),
      m("\\angle AOC = 132^\\circ"),
    ] },
    { steps: [
      m("\\angle AOB = \\dfrac{8}{11}\\angle AOC"),
      m("= \\dfrac{8}{11} \\times 132^\\circ"),
      m(`= ${uu("96^\\circ")}`),
      m("\\angle COD = \\angle AOC - \\angle AOD"),
      m("= 132^\\circ - 90^\\circ"),
      m(`= ${uu("42^\\circ")}`),
    ] },
  ]),
  q("q28", 530, [
    { steps: [
      h("(a)"),
      m("\\angle BOD = \\angle AOC", vo),
      m("= y"),
      m("\\angle BOD + \\angle BOF = \\angle DOF"),
      m("y + y = 90^\\circ"),
      m("2y = 90^\\circ"),
      m(`y = ${uu("45^\\circ")}`),
      h("(b)"),
      m("y + \\angle AOE + \\dfrac{5y}{2} = 180^\\circ", st),
      m("\\angle AOE + \\dfrac{7y}{2} = 180^\\circ"),
      m("\\angle AOE + \\dfrac{7}{2} \\times 45^\\circ = 180^\\circ"),
      m("\\angle AOE + 157.5^\\circ = 180^\\circ"),
      m(`\\angle AOE = ${uu("22.5^\\circ")}`),
    ] },
    { steps: [
      h("(c)"),
      m("\\text{Reflex }\\angle BOF = 360^\\circ - y", at),
      m("= 360^\\circ - 45^\\circ"),
      m("= 315^\\circ"),
      m("\\angle BOE = \\angle BOD + \\angle DOE"),
      m("= y + \\dfrac{5y}{2}"),
      m("= \\dfrac{7y}{2}"),
      m("= \\dfrac{7}{2} \\times 45^\\circ"),
      m("= 157.5^\\circ"),
      m("= \\dfrac{1}{2}\\text{ reflex }\\angle BOF"),
      t("$\\therefore$ $OE$ bisects reflex $\\angle BOF$."),
    ] },
  ]),
];
