/**
 * Worked solutions for JM09 (B) Angles related to Lines, following the ANS.
 * Step buttons stay inside each answer blank. No parked control column.
 */

import { m, t, h } from "../../engine/authoring.js";

const st = "adj. ∠s on st. line";
const at = "∠s at a pt.";
const vo = "vert. opp. ∠s";
const tri = "∠ sum of △";
const corr = (lines) => `corr. ∠s, ${lines}`;
const alt = (lines) => `alt. ∠s, ${lines}`;
const inn = (lines) => `int. ∠s, ${lines}`;
const uu = (tex) => `\\underline{\\underline{${tex}}}`;

function q(id, _y, boxes) {
  return { id, pack: true, boxes };
}

export const SOLUTIONS = [
  q("q1", 0, [{ steps: [
    t("Corresponding angles:"),
    t(`$${uu("a")}$ and $${uu("e")}$, $${uu("b")}$ and $${uu("f")}$, $${uu("c")}$ and $${uu("g")}$`),
    t("Alternate angles:"),
    t(`$${uu("a")}$ and $${uu("g")}$, $${uu("b")}$ and $${uu("d")}$`),
    t("Interior angles on the same side of the transversal:"),
    t(`$${uu("a")}$ and $${uu("d")}$, $${uu("b")}$ and $${uu("g")}$`),
  ] }]),

  q("q2", 0, [{ steps: [
    h("(a)"),
    t("Group 1: $a,\\, c,\\, e,\\, g$"),
    t("Group 2: $b,\\, d,\\, f,\\, h$"),
    h("(b)"),
    m("a + b = 180^\\circ", st),
    t("Any angle in group 1 with any angle in group 2 are supplementary."),
  ] }]),

  q("q3", 0, [
    { steps: [h("(a)"), m(`x = ${uu("142^\\circ")}`, corr("AB // CD"))] },
    { steps: [h("(b)"), m("x + 4^\\circ = 56^\\circ", corr("AB // CD")), m(`x = ${uu("52^\\circ")}`)] },
    { steps: [h("(c)"), m("x = 85^\\circ + 42^\\circ", corr("AB // CD")), m(`= ${uu("127^\\circ")}`)] },
  ]),

  q("q4", 0, [
    { steps: [h("(a)"), m(`x = ${uu("133^\\circ")}`, alt("AB // CD"))] },
    { steps: [h("(b)"), m("x + 24^\\circ = 125^\\circ", alt("AB // CD")), m(`= ${uu("101^\\circ")}`)] },
    { steps: [h("(c)"), m("x + 90^\\circ = 128^\\circ", alt("AB // CD")), m(`x = ${uu("38^\\circ")}`)] },
  ]),

  q("q5", 0, [
    { steps: [h("(a)"), m("x + 70^\\circ = 180^\\circ", inn("AB // CD")), m(`x = ${uu("110^\\circ")}`)] },
    { steps: [h("(b)"), m("4x + 2x = 180^\\circ", inn("AB // CD")), m("6x = 180^\\circ"), m(`x = ${uu("30^\\circ")}`)] },
    { steps: [h("(c)"), m("(x + 57^\\circ) + 72^\\circ = 180^\\circ", inn("AB // CD")), m("x + 129^\\circ = 180^\\circ"), m(`x = ${uu("51^\\circ")}`)] },
  ]),

  q("q6", 0, [
    { steps: [
      h("(a)"),
      m("a + 65^\\circ = 180^\\circ", st),
      m(`a = ${uu("115^\\circ")}`),
      m("b = a", corr("AB // CD")),
      m(`= ${uu("115^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      m(`y = ${uu("110^\\circ")}`, alt("PQ // RS")),
      m("y + z = 180^\\circ", st),
      m("110^\\circ + z = 180^\\circ"),
      m(`z = ${uu("70^\\circ")}`),
    ] },
    { steps: [
      h("(c)"),
      m("\\angle NCD + 80^\\circ = 180^\\circ", inn("AB // CD")),
      m("\\angle NCD = 100^\\circ"),
      m("p + \\angle NCD = 360^\\circ", at),
      m("p + 100^\\circ = 360^\\circ"),
      m(`p = ${uu("260^\\circ")}`),
    ] },
  ]),

  q("q7", 0, [{ steps: [
    m("3x + 2x = 180^\\circ", inn("AB // EF")),
    m("5x = 180^\\circ"),
    m(`x = ${uu("36^\\circ")}`),
    m("y = 3x", corr("CD // EF")),
    m("= 3(36^\\circ)"),
    m(`= ${uu("108^\\circ")}`),
  ] }]),

  q("q8", 0, [{ steps: [
    m("\\angle AFE = x", alt("AB // EF")),
    m("\\angle AFE + 118^\\circ = 180^\\circ", st),
    m("x + 118^\\circ = 180^\\circ"),
    m(`x = ${uu("62^\\circ")}`),
    m("y = \\angle AFE", corr("CD // EF")),
    m("= x"),
    m(`= ${uu("62^\\circ")}`),
  ] }]),

  q("q9", 0, [{ steps: [
    m("\\angle ADC = 42^\\circ", alt("AD // CE")),
    m("x = \\angle ADC", alt("AB // CD")),
    m(`= ${uu("42^\\circ")}`),
  ] }]),

  q("q10", 0, [{ steps: [
    m("x = 112^\\circ", alt("BD // CF")),
    m("\\angle ABD + x = 180^\\circ", inn("AB // CD")),
    m("\\angle ABD + 112^\\circ = 180^\\circ"),
    m("\\angle ABD = 68^\\circ"),
    m("y + \\angle ABD = 180^\\circ", inn("AE // BD")),
    m("y + 68^\\circ = 180^\\circ"),
    m(`y = ${uu("112^\\circ")}`),
  ] }]),

  q("q11", 0, [{ steps: [
    m("x + 35^\\circ = 60^\\circ", corr("BE // CD")),
    m(`x = ${uu("25^\\circ")}`),
    m("y = x", alt("BE // CD")),
    m(`= ${uu("25^\\circ")}`),
  ] }]),

  q("q12", 0, [{ steps: [
    m("x = 59^\\circ", alt("AB // CD")),
    t("In $\\triangle CDE$,"),
    m("y + x + \\angle CED = 180^\\circ", tri),
    m("y + 59^\\circ + 92^\\circ = 180^\\circ"),
    m(`y = ${uu("29^\\circ")}`),
  ] }]),

  q("q13", 0, [{ steps: [
    m("x + 81^\\circ = 144^\\circ", alt("AB // CD")),
    m(`x = ${uu("63^\\circ")}`),
    m("(y + 47^\\circ) + 81^\\circ = 180^\\circ", inn("AB // CD")),
    m("y + 128^\\circ = 180^\\circ"),
    m(`y = ${uu("52^\\circ")}`),
  ] }]),

  q("q14", 0, [{ steps: [
    m("3x - 36^\\circ = 2x + 14^\\circ", alt("AB // EF")),
    m("3x - 2x = 14^\\circ + 36^\\circ"),
    m(`x = ${uu("50^\\circ")}`),
    m("2y + (2x + 14^\\circ) = 180^\\circ", inn("AB // CD")),
    m("y + x + 7^\\circ = 90^\\circ"),
    m("y = 90^\\circ - 50^\\circ - 7^\\circ"),
    m(`y = ${uu("33^\\circ")}`),
  ] }]),

  q("q15", 0, [{ steps: [
    m("\\angle DAF + \\angle BAF = \\angle CDG", alt("AB // CD")),
    m("\\angle DAF + 84^\\circ = 115^\\circ"),
    m("\\angle DAF = 31^\\circ"),
    m("\\angle EAG = \\angle DAF", vo),
    m(`= ${uu("31^\\circ")}`),
  ] }]),

  q("q16", 0, [{ steps: [
    m("x + 140^\\circ = 180^\\circ", inn("AB // DF")),
    m(`x = ${uu("40^\\circ")}`),
    t("In $\\triangle ABC$,"),
    m("x + 65^\\circ + \\angle ACB = 180^\\circ", tri),
    m("40^\\circ + 65^\\circ + \\angle ACB = 180^\\circ"),
    m("\\angle ACB = 75^\\circ"),
    m("y = \\angle ACB", vo),
    m(`= ${uu("75^\\circ")}`),
  ] }]),

  q("q17", 0, [{ steps: [
    m("\\angle BDE + 65^\\circ = 180^\\circ", inn("ED // CA")),
    m("\\angle BDE = 115^\\circ"),
    m("\\angle DEG = \\angle BDE", alt("EG // BD")),
    m("= 115^\\circ"),
    m("m = \\angle DEG", alt("HF // ED")),
    m(`= ${uu("115^\\circ")}`),
  ] }]),

  q("q18", 0, [{ steps: [
    m("\\angle CDE + 285^\\circ = 360^\\circ", at),
    m("\\angle CDE = 75^\\circ"),
    m("x = \\angle CDE"),
    m(`= ${uu("75^\\circ")}`),
    m("\\angle BEF = 60^\\circ"),
    m("x + y + \\angle BEF = 360^\\circ", at),
    m("75^\\circ + y + 60^\\circ = 360^\\circ"),
    m(`y = ${uu("225^\\circ")}`),
  ] }]),

  q("q19", 0, [{ steps: [
    m("\\angle BDC + 96^\\circ = 180^\\circ", inn("AB // CD")),
    m("\\angle BDC = 84^\\circ"),
    m("a = \\angle BDC", alt("CE // BF")),
    m(`= ${uu("84^\\circ")}`),
    t("In $\\triangle CED$,"),
    m("36^\\circ + a + b = 180^\\circ", tri),
    m("36^\\circ + 84^\\circ + b = 180^\\circ"),
    m(`b = ${uu("60^\\circ")}`),
  ] }]),

  q("q20", 0, [{ steps: [
    m("\\angle ABF + 150^\\circ = 180^\\circ", inn("AC // BF")),
    m("\\angle ABF = 30^\\circ"),
    m("\\angle BFD = \\angle ABF", alt("AB // CD")),
    m("= 30^\\circ"),
    m("\\angle EFD = \\angle CFG", vo),
    m("2a + \\angle BFD = 90^\\circ + a"),
    m("2a + 30^\\circ = 90^\\circ + a"),
    m(`a = ${uu("60^\\circ")}`),
  ] }]),

  q("q21", 0, [{ steps: [
    m("\\angle CGB + (2x + 10^\\circ) = 180^\\circ", inn("AB // CD")),
    m("\\angle CGB = 180^\\circ - 2x - 10^\\circ"),
    m("= 170^\\circ - 2x"),
    m("\\angle DGE + 113^\\circ = 180^\\circ", inn("EF // CD")),
    m("\\angle DGE = 67^\\circ"),
    m("\\angle CGB + x + \\angle DGE = 180^\\circ", st),
    m("(170^\\circ - 2x) + x + 67^\\circ = 180^\\circ"),
    m("-x + 237^\\circ = 180^\\circ"),
    m("-x = -57^\\circ"),
    m(`x = ${uu("57^\\circ")}`),
  ] }]),

  q("q22", 0, [{ steps: [
    t("Draw a straight line $EF$ such that $AB \\parallel EF$."),
    t("∴ $EF \\parallel CD$."),
    m("\\angle BEF = 42^\\circ", alt("AB // EF")),
    m("\\angle DEF = 28^\\circ", alt("EF // CD")),
    m("x = \\angle BEF + \\angle DEF"),
    m("= 42^\\circ + 28^\\circ"),
    m(`= ${uu("70^\\circ")}`),
  ] }]),

  q("q23", 0, [{ steps: [
    t("Draw a straight line $FE$ such that $AB \\parallel FE$."),
    t("∴ $FE \\parallel CD$."),
    m("\\angle BEF + 131^\\circ = 180^\\circ", inn("AB // FE")),
    m("\\angle BEF = 49^\\circ"),
    m("\\angle CEF + \\angle BEF = 82^\\circ"),
    m("\\angle CEF + 49^\\circ = 82^\\circ"),
    m("\\angle CEF = 33^\\circ"),
    m("x = \\angle CEF", alt("CD // EF")),
    m(`= ${uu("33^\\circ")}`),
  ] }]),

  q("q24", 0, [{ steps: [
    t("Draw a straight line $RU$ such that $RU \\parallel PQ \\parallel ST$."),
    m("\\angle SRU + 135^\\circ = 180^\\circ", inn("ST // RU")),
    m("\\angle SRU = 45^\\circ"),
    m("\\angle QRU = \\angle PQR", alt("PQ // RU")),
    m("= 60^\\circ"),
    m("\\angle QRS = \\angle QRU - \\angle SRU"),
    m("= 60^\\circ - 45^\\circ"),
    m(`= ${uu("15^\\circ")}`),
  ] }]),

  q("q25", 0, [{ steps: [
    t("Produce $BG$ to meet $DF$ at $P$."),
    m("\\angle BGH + 310^\\circ = 360^\\circ", at),
    m("\\angle BGH = 50^\\circ"),
    m("a = \\angle BGH", alt("BG // HE")),
    m(`= ${uu("50^\\circ")}`),
    m("\\angle BPE = \\angle ABG", alt("AC // DF")),
    m("= 68^\\circ"),
    m("b = \\angle BPE", corr("BP // HE")),
    m(`= ${uu("68^\\circ")}`),
  ] }]),

  q("q26", 0, [{ steps: [
    t("With the notations in the figure,"),
    m("x + 300^\\circ = 360^\\circ", at),
    m("x = 60^\\circ"),
    m("y = x", corr("ED // IH")),
    m("= 60^\\circ"),
    m("z = y", corr("FE // GH")),
    m("= 60^\\circ"),
    m("b + z = 180^\\circ", inn("ED // IH")),
    m("b + 60^\\circ = 180^\\circ"),
    m(`b = ${uu("120^\\circ")}`),
  ] }]),

  q("q27", 0, [{ steps: [
    t("Draw a straight line $GE$ such that $GE \\parallel AC \\parallel DF$."),
    t("Let $\\angle CEG = x_1$ and $\\angle DEG = x_2$."),
    m("\\angle ACE + 217^\\circ = 360^\\circ", at),
    m("\\angle ACE = 143^\\circ"),
    m("x_1 + \\angle ACE = 180^\\circ", inn("AC // GE")),
    m("x_1 + 143^\\circ = 180^\\circ"),
    m("x_1 = 37^\\circ"),
    m("x_2 = 49^\\circ", alt("GE // DF")),
    m("x = x_1 + x_2"),
    m("= 37^\\circ + 49^\\circ"),
    m(`= ${uu("86^\\circ")}`),
    m("\\angle BCE + x = 180^\\circ", inn("BC // DE")),
    m("\\angle BCE + 86^\\circ = 180^\\circ"),
    m("\\angle BCE = 94^\\circ"),
    m("y + \\angle BCE = \\angle ACE"),
    m("y + 94^\\circ = 143^\\circ"),
    m(`y = ${uu("49^\\circ")}`),
  ] }]),

  q("q28", 0, [{ steps: [
    t("Draw straight lines $CJ$ and $DH$ such that $CJ \\parallel DE$ and $DH \\parallel BC$."),
    m("\\angle CDE = 2\\angle BCD = 2x"),
    m("\\angle DCJ + \\angle CDE = 180^\\circ", inn("CJ // DE")),
    m("\\angle DCJ + 2x = 180^\\circ"),
    m("\\angle DCJ = 180^\\circ - 2x"),
    m("\\angle ABC = 2\\angle BCD = 2x"),
    m("\\angle ABC = \\angle BCJ", alt("AB // CJ")),
    m("2x = x + (180^\\circ - 2x)"),
    m("3x = 180^\\circ"),
    m("x = \\dfrac{180^\\circ}{3}"),
    m("= 60^\\circ"),
    m("\\angle CDH = \\angle BCD = x", alt("DH // BC")),
    m("\\angle EDH = \\angle CDE - \\angle CDH"),
    m("= 2x - x"),
    m("= x"),
    m("= 60^\\circ"),
    m("\\angle EFG = \\angle DEF = \\angle EDH", alt("DE // FG")),
    m(`= ${uu("60^\\circ")}`),
  ] }]),

  q("q29", 0, [{ steps: [
    t("Draw a straight line $FE$ such that $AB \\parallel FE \\parallel CD$."),
    m("x + \\angle BEF = 180^\\circ", inn("AB // FE")),
    m("\\angle BEF = 180^\\circ - x"),
    m("z + \\angle DEF = 180^\\circ", inn("CD // FE")),
    m("\\angle DEF = 180^\\circ - z"),
    m("y = \\angle BEF + \\angle DEF"),
    m("= (180^\\circ - x) + (180^\\circ - z)"),
    m("= 360^\\circ - x - z"),
    t("One possible set, all obtuse:"),
    m(`x = ${uu("100^\\circ")},\\; y = ${uu("110^\\circ")},\\; z = ${uu("150^\\circ")}`),
    t("Another: $x = 120^\\circ$, $y = 145^\\circ$, $z = 95^\\circ$."),
  ] }]),

  q("q30", 0, [{ steps: [
    m("\\angle BFD = a", alt("DG // AC")),
    m("\\angle BFC = c", corr("BF // AE")),
    m("\\angle BFD + \\angle BFC + \\angle CFG = 180^\\circ", st),
    m("a + c + b = 180^\\circ"),
    m(`a + b + c = ${uu("180^\\circ")}`),
  ] }]),

  q("q31", 0, [{ steps: [
    t("Draw straight lines $GC$ and $DH$ such that $GC \\parallel DH \\parallel AB$."),
    t("Since $AB \\parallel EF$, $GC \\parallel EF$."),
    m("w + p = 180^\\circ", inn("GC // AB")),
    m("z + s = 180^\\circ", inn("DH // EF")),
    m("q = r", alt("GC // DH")),
    m("w + p + q = z + s + r"),
    m("p + q = x,\\quad s + r = y"),
    m(`w + x = ${uu("y + z")}`),
  ] }]),
];
