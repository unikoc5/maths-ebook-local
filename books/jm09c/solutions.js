/**
 * Worked solutions for JM09 (C) Angles related to Lines, following the ANS.
 * Step buttons stay inside each answer blank. No parked control column.
 */

import { m, t, h } from "../../engine/authoring.js";

const st = "adj. ∠s on st. line";
const at = "∠s at a pt.";
const vo = "vert. opp. ∠s";
const tri = "∠ sum of △";
const alt = (lines) => `alt. ∠s, ${lines}`;
const inn = (lines) => `int. ∠s, ${lines}`;
const corr = (lines) => `corr. ∠s, ${lines}`;
const uu = (tex) => `\\underline{\\underline{${tex}}}`;
const yes = (why) => m(`\\therefore ${uu("AB \\parallel CD")}`, why);
const no = () => t("∴ **AB is not parallel to CD.**");

function q(id, _y, boxes) {
  return { id, pack: true, boxes };
}

export const SOLUTIONS = [
  q("q1", 0, [
    { steps: [
      h("(a)"),
      m("\\angle EPB = \\angle PGD"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "corr. ∠s equal"),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle DRF = 41^\\circ + 58^\\circ = 99^\\circ"),
      m("\\angle BPR = \\angle DRF"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "corr. ∠s equal"),
    ] },
  ]),

  q("q2", 0, [
    { steps: [
      h("(a)"),
      m("\\angle CRF = 47^\\circ + 75^\\circ"),
      m("= 122^\\circ"),
      m("\\angle APR \\neq \\angle CRF"),
      t("∴ **AB is not parallel to CD.**"),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle DRE + 60^\\circ = 180^\\circ", st),
      m("\\angle DRE = 120^\\circ"),
      m("\\angle DRE = \\angle BPE"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "corr. ∠s equal"),
    ] },
  ]),

  q("q3", 0, [
    { steps: [
      h("(a)"),
      m("\\angle ABC = \\angle BCD"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "alt. ∠s equal"),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle ADC = 92^\\circ + 70^\\circ = 162^\\circ"),
      m("\\angle BAD = 134^\\circ + 30^\\circ = 164^\\circ"),
      m("\\angle ADC \\neq \\angle BAD"),
      no(),
    ] },
  ]),

  q("q4", 0, [
    { steps: [
      h("(a)"),
      m("\\angle CRE = 45^\\circ + 90^\\circ = 135^\\circ"),
      m("\\angle CRE = \\angle BPR"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "alt. ∠s equal"),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle ABC + 76^\\circ + 80^\\circ = 180^\\circ", st),
      m("\\angle ABC = 24^\\circ"),
      m("\\angle ABC = \\angle BCD"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "alt. ∠s equal"),
    ] },
  ]),

  q("q5", 0, [
    { steps: [
      h("(a)"),
      m("\\angle ABD + \\angle CDB = (46^\\circ + 22^\\circ) + 116^\\circ"),
      m("= 184^\\circ"),
      m("\\neq 180^\\circ"),
      no(),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle BDC + 275^\\circ = 360^\\circ", at),
      m("\\angle BDC = 85^\\circ"),
      m("\\angle ABD + \\angle BDC = 95^\\circ + 85^\\circ"),
      m("= 180^\\circ"),
      m(`\\therefore ${uu("AB \\parallel CD")}`, "int. ∠s supp."),
    ] },
  ]),

  q("q6", 0, [{ steps: [
    m("\\angle CRE = \\angle DRF", vo),
    m("= 92^\\circ"),
    m("\\angle CRE \\neq \\angle APE"),
    no(),
  ] }]),

  q("q7", 0, [{ steps: [
    m("\\angle DCF = \\angle ACB", vo),
    m("= 66^\\circ"),
    m("\\angle DCG = \\angle DCF + \\angle FCE"),
    m("= 66^\\circ + 82^\\circ"),
    m("= 148^\\circ"),
    m("\\angle DCG = \\angle FEG"),
    m(`\\therefore ${uu("BD \\parallel EF")}`, "corr. ∠s equal"),
  ] }]),

  q("q8", 0, [{ steps: [
    m("\\angle CFE + 82^\\circ + 48^\\circ = 180^\\circ", st),
    m("\\angle CFE = 180^\\circ - 82^\\circ - 48^\\circ"),
    m("= 50^\\circ"),
    m("\\angle CFE = \\angle AEG"),
    m(`\\therefore ${uu("AB \\parallel CD")}`, "corr. ∠s equal"),
  ] }]),

  q("q9", 0, [{ steps: [
    m("\\angle BEF + 90^\\circ + 39^\\circ = 180^\\circ", st),
    m("\\angle BEF = 180^\\circ - 90^\\circ - 39^\\circ"),
    m("= 51^\\circ"),
    m("\\angle BEF = \\angle CBE"),
    m(`\\therefore ${uu("CB \\parallel EF")}`, "alt. ∠s equal"),
  ] }]),

  q("q10", 0, [{ steps: [
    m("\\angle BCE + 327^\\circ = 360^\\circ", at),
    m("\\angle BCE = 33^\\circ"),
    m("\\angle BCE = \\angle ABC"),
    m(`\\therefore ${uu("AB \\parallel CE")}`, "alt. ∠s equal"),
    m("\\angle BCE + \\angle CED = 33^\\circ + 147^\\circ"),
    m("= 180^\\circ"),
    m(`\\therefore ${uu("BC \\parallel DE")}`, "int. ∠s supp."),
  ] }]),

  q("q11", 0, [{ steps: [
    m("\\angle CDE = \\angle DEF", alt("CD // EF")),
    m("\\angle CDB + 38^\\circ = 107^\\circ"),
    m("\\angle CDB = 69^\\circ"),
    m("\\angle ABD + \\angle CDB = 111^\\circ + 69^\\circ"),
    m("= 180^\\circ"),
    yes("int. ∠s supp."),
  ] }]),

  q("q12", 0, [{ steps: [
    m("\\angle BCD = \\angle ABC", alt("AB // CD")),
    m("= x"),
    m("\\angle BCD = \\angle CDE"),
    m(`\\therefore ${uu("BC \\parallel DE")}`, "alt. ∠s equal"),
  ] }]),

  q("q13", 0, [{ steps: [
    m("\\angle BDE + 95^\\circ + 147^\\circ = 360^\\circ", at),
    m("\\angle BDE = 118^\\circ"),
    t("In $\\triangle BCD$,"),
    m("\\angle BCD + \\angle BDC + \\angle CBD = 180^\\circ", tri),
    m("41^\\circ + 95^\\circ + \\angle CBD = 180^\\circ"),
    m("\\angle CBD = 44^\\circ"),
    m("\\angle ABD + \\angle CBD = 74^\\circ + 44^\\circ"),
    m("= 118^\\circ"),
    m("\\angle ABD + \\angle CBD = \\angle BDE"),
    m(`\\therefore ${uu("AB \\parallel DE")}`, "alt. ∠s equal"),
  ] }]),

  q("q14", 0, [
    { steps: [
      h("(a)"),
      m("4x + (90^\\circ + x) = 180^\\circ", inn("AB // CD")),
      m("5x + 90^\\circ = 180^\\circ"),
      m("5x = 90^\\circ"),
      m(`x = ${uu("18^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle BDC = 90^\\circ + x"),
      m("= 90^\\circ + 18^\\circ"),
      m("= 108^\\circ"),
      m("\\angle BDC = \\angle DCE"),
      m(`\\therefore ${uu("AE \\parallel BD")}`, "alt. ∠s equal"),
    ] },
  ]),

  q("q15", 0, [
    { steps: [
      h("(a)"),
      m("2x + \\angle ABD = 180^\\circ", inn("AB // CD")),
      m("2x + 132^\\circ = 180^\\circ"),
      m("2x = 48^\\circ"),
      m(`x = ${uu("24^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle ABE + \\angle ABD + (6x + 2^\\circ) = 360^\\circ", at),
      m("\\angle ABE + 132^\\circ + 6(24^\\circ) + 2^\\circ = 360^\\circ"),
      m("\\angle ABE + 278^\\circ = 360^\\circ"),
      m("\\angle ABE = 82^\\circ"),
      m("\\angle ABE = \\angle BEF"),
      m(`\\therefore ${uu("EF \\parallel AB")}`, "alt. ∠s equal"),
    ] },
  ]),

  q("q16", 0, [
    { steps: [
      h("(a)"),
      m("2x + 14^\\circ = 4x - 10^\\circ", alt("AB // CD")),
      m("-2x = -24^\\circ"),
      m(`x = ${uu("12^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle CDE = 6(12^\\circ)"),
      m("= 72^\\circ"),
      m("\\angle DEF = 7(12^\\circ) - 12^\\circ"),
      m("= 72^\\circ"),
      m("\\angle DEF = \\angle CDE"),
      m(`\\therefore ${uu("EF \\parallel CD")}`, "alt. ∠s equal"),
    ] },
  ]),

  q("q17", 0, [
    { steps: [
      h("(a)"),
      m("\\angle ADC = \\dfrac{1}{2}\\angle ADE"),
      m("= \\dfrac{1}{2} \\times 74^\\circ"),
      m("= 37^\\circ"),
      m("\\angle BFC + 143^\\circ = 180^\\circ", st),
      m("\\angle BFC = 37^\\circ"),
      m("\\angle ADC = \\angle BFC"),
      m(`\\therefore ${uu("AD \\parallel BE")}`, "corr. ∠s equal"),
    ] },
    { steps: [
      h("(b)"),
      m("\\angle DEB + 74^\\circ = 180^\\circ", inn("AD // BE")),
      m("\\angle DEB = 106^\\circ"),
      m("\\angle ABE + \\angle DEB = 78^\\circ + 106^\\circ"),
      m("= 184^\\circ"),
      m("\\neq 180^\\circ"),
      t("∴ **AC is not parallel to DE.**"),
    ] },
  ]),

  q("q18", 0, [
    { steps: [
      h("(a)"),
      m("\\angle BDF + \\angle AFD = 118^\\circ + 62^\\circ"),
      m("= 180^\\circ"),
      m(`\\therefore ${uu("BD \\parallel AF")}`, "int. ∠s supp."),
    ] },
    { steps: [
      h("(b) (i)"),
      m("\\angle BAF + 130^\\circ = 180^\\circ", inn("BD // AF")),
      m("\\angle BAF = 50^\\circ"),
      m("y = \\angle BAF", alt("AB // EF")),
      m(`= ${uu("50^\\circ")}`),
    ] },
    { steps: [
      h("(b) (ii)"),
      m("\\angle DFE + \\angle CEF = (62^\\circ + y) + 68^\\circ"),
      m("= 62^\\circ + 50^\\circ + 68^\\circ"),
      m("= 180^\\circ"),
      m(`\\therefore ${uu("DF \\parallel CE")}`, "int. ∠s supp."),
    ] },
  ]),

  q("q19", 0, [{ steps: [
    t("Draw a straight line $EF$ such that $AB \\parallel EF$."),
    m("111^\\circ + \\angle AEF = 180^\\circ", inn("AB // EF")),
    m("\\angle AEF = 69^\\circ"),
    m("\\angle AEF + \\angle DEF = 126^\\circ"),
    m("69^\\circ + \\angle DEF = 126^\\circ"),
    m("\\angle DEF = 57^\\circ"),
    m("\\angle DEF = \\angle CDE"),
    m("\\therefore CD \\parallel EF", "alt. ∠s equal"),
    t("∴ $AB \\parallel EF$ and $CD \\parallel EF$."),
    m(`\\therefore ${uu("AB \\parallel CD")}`),
  ] }]),

  q("q20", 0, [{ steps: [
    t("Produce $RQ$ to meet $TS$ at $A$."),
    t("In $\\triangle ARS$,"),
    m("\\angle ARS + \\angle ASR + \\angle RAS = 180^\\circ", tri),
    m("14^\\circ + 98^\\circ + \\angle RAS = 180^\\circ"),
    m("\\angle RAS = 68^\\circ"),
    m("\\angle PQA + 180^\\circ = 248^\\circ"),
    m("\\angle PQA = 68^\\circ"),
    m("\\angle RAS = \\angle PQA = 68^\\circ"),
    m(`\\therefore ${uu("PQ \\parallel TS")}`, "alt. ∠s equal"),
  ] }]),

  q("q21", 0, [{ steps: [
    t("Produce $EF$ to meet $CD$ at $P$."),
    m("\\angle CPF = \\angle CHG", corr("EP // GH")),
    m("= 118^\\circ"),
    m("\\angle AEP + \\angle CPE = 62^\\circ + 118^\\circ"),
    m("= 180^\\circ"),
    yes("int. ∠s supp."),
  ] }]),

  q("q22", 0, [{ steps: [
    t("Draw $GC$ and $DH$ such that $AB \\parallel GC \\parallel DH \\parallel EF$."),
    m("\\angle ABC + \\angle GCB = 180^\\circ", inn("AB // GC")),
    m("120^\\circ + \\angle GCB = 180^\\circ"),
    m("\\angle GCB = 60^\\circ"),
    m("\\angle DEF + \\angle EDH = 180^\\circ", inn("DH // EF")),
    m("120^\\circ + \\angle EDH = 180^\\circ"),
    m("\\angle EDH = 60^\\circ"),
    m("\\angle GCD = \\angle CDH", alt("GC // DH")),
    m("\\angle BCD = \\angle GCB + \\angle GCD"),
    m("= 60^\\circ + \\angle CDH"),
    m("= \\angle EDH + \\angle CDH"),
    m("= \\angle CDE"),
    m(`\\therefore ${uu("BC \\parallel DE")}`, "alt. ∠s equal"),
  ] }]),

  q("q23", 0, [{ steps: [
    t("Draw a straight line $AB$ such that $PQ \\parallel AB \\parallel ST$, with $B$ on $UT$."),
    m("\\angle BRQ = \\angle PQR", alt("PQ // AB")),
    m("\\angle RBU = \\angle STU", corr("AB // ST")),
    m("\\angle PQR + \\angle STU = 180^\\circ"),
    m("\\angle BRQ + \\angle RBU = 180^\\circ"),
    m(`\\therefore ${uu("QR \\parallel UT")}`, "int. ∠s supp."),
  ] }]),

  q("q24", 0, [{ steps: [
    t("Let $\\angle NMR = x$ and $\\angle MNR = y$."),
    m("\\angle AMN + \\angle AMQ + \\angle NMR = 180^\\circ", st),
    m("\\angle AMN + x + x = 180^\\circ"),
    m("\\angle AMN = 180^\\circ - 2x"),
    m("\\angle DNM + \\angle DNS + \\angle MNR = 180^\\circ", st),
    m("\\angle DNM + y + y = 180^\\circ"),
    m("\\angle DNM = 180^\\circ - 2y"),
    t("In $\\triangle MNR$,"),
    m("x + y + 90^\\circ = 180^\\circ", tri),
    m("x + y = 90^\\circ"),
    m("\\angle AMN + \\angle DNM = (180^\\circ - 2x) + (180^\\circ - 2y)"),
    m("= 360^\\circ - 2(x + y)"),
    m("= 360^\\circ - 2(90^\\circ)"),
    m("= 180^\\circ"),
    m(`\\therefore ${uu("AM \\parallel DN")}`, "int. ∠s supp."),
  ] }]),

  q("q25", 0, [
    { steps: [
      h("(a)"),
      m("\\angle HCG + 152^\\circ = 180^\\circ", inn("HI // CG")),
      m("\\angle HCG = 28^\\circ"),
      m("\\angle BCF = \\angle HCG + 56^\\circ"),
      m("= 28^\\circ + 56^\\circ"),
      m(`= ${uu("84^\\circ")}`),
    ] },
    { steps: [
      h("(b)"),
      t("Draw a straight line $JC$ such that $JC \\parallel AB$."),
      m("x + 132^\\circ = 180^\\circ", inn("JC // AB")),
      m("x = 48^\\circ"),
      m("x + y = \\angle BCF"),
      m("48^\\circ + y = 84^\\circ"),
      m("y = 36^\\circ"),
      m("\\angle JCF + \\angle CFE = y + 144^\\circ"),
      m("= 36^\\circ + 144^\\circ"),
      m("= 180^\\circ"),
      m("\\therefore JC \\parallel EF", "int. ∠s supp."),
      t("∴ $JC \\parallel AB$ and $JC \\parallel EF$."),
      m(`\\therefore ${uu("AB \\parallel EF")}`),
      t("The claim is disagreed."),
    ] },
  ]),
];
