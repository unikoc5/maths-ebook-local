import { makeLesson, activity } from "../../engine/viewer/jm-measures.js";
const chapter="22B";
const equations={
  "q1": [
    "\\cos 42^{\\circ}=\\frac{9}{x}",
    "x=\\frac{9}{\\cos 42^{\\circ}}",
    "\\approx 12.1",
    "\\tan \\theta =\\frac{PR}{RS}",
    "=\\frac{x}{15}",
    "\\theta \\approx 38.9^{\\circ}"
  ],
  "q4": [
    "\\sin 31^{\\circ}=\\frac{PQ}{19}",
    "PQ=19\\sin 31^{\\circ}",
    "\\tan \\theta =\\frac{PQ}{9}",
    "=\\frac{19\\sin 31^{\\circ}}{9}",
    "\\theta \\approx 47.4^{\\circ}"
  ],
  "q12": [
    "\\tan \\alpha =\\frac{DB}{\\ell }",
    "DB=\\ell \\tan \\alpha",
    "\\sin \\beta =\\frac{DB}{DC}",
    "DC=\\frac{\\ell \\tan \\alpha }{\\sin \\beta }",
    "\\,\\text{B}"
  ],
  "q13": [
    "BC=BD \\sin  y",
    "AB=\\frac{BD}{\\tan  x}",
    "\\frac{BC}{AB}=\\tan  x \\sin  y",
    "\\,\\text{A}"
  ],
  "q14": [
    "PS=PQ \\sin \\theta",
    "RS=QR \\cos \\phi",
    "PR=PS+RS",
    "=PQ \\sin \\theta +QR \\cos \\phi",
    "\\,\\text{C}"
  ],
  "q15": [
    "\\sin \\theta =\\frac{PQ}{PT}",
    "PT=\\frac{PQ}{\\sin \\theta }",
    "\\tan \\phi =\\frac{SU}{PS}",
    "SU=PS \\tan \\phi",
    "PS=PQ",
    "\\frac{SU}{PT}=\\sin \\theta \\tan \\phi",
    "\\,\\text{A}"
  ],
  "q16": [
    "CE\\perp AB, CF\\perp AD",
    "EC=BC \\sin \\theta",
    "AF=EC",
    "FD=CD \\cos \\phi",
    "AD=AF+FD",
    "=BC \\sin \\theta +CD \\cos \\phi",
    "\\,\\text{C}"
  ],
  "q18": [
    "\\,\\text{I} PR \\cos \\theta =PQ",
    "=QS=QT \\sin \\phi",
    "\\,\\text{II} PR \\sin \\theta =QR",
    "QT \\cos \\phi =ST",
    "\\text{QR, ST may differ}",
    "\\,\\text{III} \\tan \\theta =\\frac{QR}{PQ}",
    "\\tan \\phi =\\frac{QS}{ST}",
    "\\tan \\theta \\tan \\phi =\\frac{QR}{ST}",
    "\\,\\text{B}"
  ],
  "q19": [
    "\\,\\text{I} QU=PU \\sin \\theta",
    "RT=ST \\cos \\phi",
    "QU=RT",
    "PU \\sin \\theta =ST \\cos \\phi",
    "\\,\\text{II} QU=PQ \\tan \\theta",
    "RT=\\frac{RS}{\\tan \\phi }",
    "PQ \\tan \\theta =\\frac{RS}{\\tan \\phi }",
    "PQ \\tan \\phi =\\frac{RS}{\\tan \\theta }",
    "\\,\\text{III} PU \\cos \\theta =PQ, ST \\sin \\phi =RS",
    "\\,\\text{PQ and RS may differ. A}"
  ],
  "q23": [
    "BD\\perp AC",
    "\\cos 34^{\\circ}=\\frac{DC}{42}",
    "DC=42\\cos 34^{\\circ}\\,\\mathrm{cm}",
    "DB=42\\sin 34^{\\circ}\\,\\mathrm{cm}",
    "AD=\\sqrt{26^{2}-DB^{2}}",
    "\\approx 11.1536\\,\\mathrm{cm}",
    "AC=AD+DC\\approx 46.0\\,\\mathrm{cm}"
  ],
  "q26": [
    "\\text{(a)}\\quad  OD\\perp AB",
    "\\triangle AOD\\cong \\triangle BOD \\,\\text{RHS}",
    "\\angle AOD=\\frac{128^{\\circ}}{2}=64^{\\circ}",
    "AD=5\\sin 64^{\\circ}\\,\\mathrm{cm}",
    "OD=5\\cos 64^{\\circ}\\,\\mathrm{cm}",
    "A_{AOB}=AD\\times OD",
    "=25\\sin 64^{\\circ}\\cos 64^{\\circ}\\approx 9.85\\,\\mathrm{cm}^{2}",
    "\\text{(b)}\\quad  A=\\frac{128}{360}\\pi (5^{2})-A_{AOB}",
    "\\approx 18.1\\,\\mathrm{cm}^{2}"
  ],
  "q29": [
    "ST\\perp PQ, SU\\perp QR",
    "\\cos 65^{\\circ}=\\frac{PT}{14}",
    "PT=14\\cos 65^{\\circ}\\,\\mathrm{cm}",
    "SU=19-14\\cos 65^{\\circ}\\,\\mathrm{cm}",
    "\\sin \\theta =\\frac{SU}{15}",
    "\\theta \\approx 60.7^{\\circ}"
  ],
  "q33": [
    "CD=AC \\tan 20^{\\circ}",
    "BC=AC \\tan 40^{\\circ}",
    "\\frac{A_{ABD}}{A_{ADC}}=\\frac{BD}{CD}",
    "=\\frac{BC-CD}{CD}",
    "=\\frac{\\tan 40^{\\circ}-\\tan 20^{\\circ}}{\\tan 20^{\\circ}}",
    "A_{ABD}:A_{ADC}\\approx 1.31:1"
  ],
  "q34": [
    "\\text{(a)}\\quad  AF\\perp BC",
    "\\triangle ABF\\cong \\triangle ACF \\,\\text{RHS}",
    "BF=FC",
    "AE=FC=\\frac{8}{2}=4\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  \\angle ABF=60^{\\circ}",
    "EC=AF=8\\sin 60^{\\circ}\\,\\mathrm{cm}",
    "CD=\\frac{8\\sin 60^{\\circ}}{\\tan 30^{\\circ}}\\,\\mathrm{cm}",
    "A=\\frac{1}{2}(4+8+CD)\\times EC",
    "\\approx 83.1\\,\\mathrm{cm}^{2}"
  ],
  "q38": [
    "\\text{(a)}\\quad  \\angle AEH=\\angle BDH=90^{\\circ}",
    "\\angle AHE=\\angle BHD \\,\\text{vert. opp.}",
    "\\angle EAH=\\angle DBH \\,\\text{alt.}",
    "\\triangle AEH\\sim \\triangle BDH \\,\\text{AAA}",
    "\\text{(b)}\\quad  (i) \\frac{EH}{HD}=\\frac{AE}{BD}=\\frac{3x}{x}=3",
    "EH:HD=3:1",
    "(ii) \\tan \\angle ECH=\\frac{EH}{EC}=\\frac{3}{4}",
    "\\angle ECH\\approx 36.9^{\\circ}",
    "\\tan \\angle DBH=\\frac{HD}{DB}=\\frac{1}{4}",
    "\\angle DBH\\approx 14.0^{\\circ}"
  ]
};
export function getS2Lesson(id) {
  return equations[id] && { makeScene: part => makeLesson(chapter+id.slice(1),equations[id],part) };
}
export function hasGraphic(id) { return !!equations[id]; }
export function mountGraphic(id, root) { activity(root,chapter+id.slice(1),equations[id]); }
