import { makeLesson, activity } from "../../engine/viewer/jm-measures.js";
const chapter="22C";
const equations={
  "q1": [
    "\\text{(a)}\\quad  \\,\\text{Correct}",
    "\\text{(b)}\\quad  \\,\\text{Incorrect}",
    "\\text{(c)}\\quad  \\,\\text{Correct}"
  ],
  "q3": [
    "\\text{(a)}\\quad  \\sin 9^{\\circ}<\\sin 37^{\\circ}<\\sin 81^{\\circ}",
    "\\text{(b)}\\quad  \\cos 84^{\\circ}<\\cos 56^{\\circ}<\\cos 12^{\\circ}",
    "\\text{(c)}\\quad  \\tan 13^{\\circ}<\\tan 49^{\\circ}<\\tan 78^{\\circ}"
  ],
  "q7": [
    "\\text{(a)}\\quad  \\tan 56^{\\circ}-\\tan 31^{\\circ}>0",
    "\\,\\text{Incorrect}",
    "\\text{(b)}\\quad  \\cos 45^{\\circ}+\\sin 45^{\\circ}<1+1",
    "\\,\\text{Correct}"
  ],
  "q8": [
    "0<\\sin \\alpha <1",
    "0<\\sin ^{2}\\alpha <1",
    "1-\\sin ^{2}\\alpha >0 \\,\\text{Disagree}"
  ],
  "q10": [
    "\\text{(a)}\\quad  \\cos \\theta =\\frac{1}{\\sqrt{2}}",
    "\\theta =45^{\\circ}",
    "\\tan \\phi =\\sqrt{3}",
    "\\phi =60^{\\circ}",
    "\\text{(b)}\\quad  \\cos \\alpha <\\cos 45^{\\circ}, \\tan \\alpha <\\tan 60^{\\circ}",
    "45^{\\circ}<\\alpha <60^{\\circ}",
    "\\,\\text{For example,} 50^{\\circ},55^{\\circ}"
  ],
  "q11": [
    "\\sin 34^{\\circ}=\\frac{PQ}{7.5}",
    "PQ=7.5\\sin 34^{\\circ}",
    "\\approx 4.19\\,\\mathrm{m}"
  ],
  "q13": [
    "\\cos \\theta =\\frac{1.5}{3}",
    "=\\frac{1}{2}",
    "\\theta =60^{\\circ}"
  ],
  "q15": [
    "BC\\perp AC",
    "\\cos 46^{\\circ}=\\frac{AC}{4.2}",
    "AC=4.2\\cos 46^{\\circ}\\,\\mathrm{m}",
    "h=6-4.2\\cos 46^{\\circ}",
    "\\approx 3.08\\,\\mathrm{m}"
  ],
  "q17": [
    "PR=QR=30\\,\\mathrm{cm}",
    "RS=PR-PS",
    "=30-7=23\\,\\mathrm{cm}",
    "\\cos \\theta =\\frac{RS}{QR}",
    "=\\frac{23}{30}",
    "\\theta \\approx 39.9^{\\circ}"
  ],
  "q18": [
    "CD\\perp AB",
    "CB=AB=9\\,\\mathrm{cm}",
    "DB=9-1=8\\,\\mathrm{cm}",
    "\\cos \\theta =\\frac{DB}{CB}",
    "=\\frac{8}{9}",
    "\\theta \\approx 27^{\\circ}"
  ],
  "q20": [
    "\\text{(a)}\\quad  \\tan 40^{\\circ}=\\frac{35}{SR}",
    "SR=\\frac{35}{\\tan 40^{\\circ}}",
    "\\approx 41.7\\,\\mathrm{m}",
    "\\text{(b)}\\quad  \\tan 41^{\\circ}=\\frac{PR}{SR}",
    "PR=\\frac{35\\tan 41^{\\circ}}{\\tan 40^{\\circ}}\\,\\mathrm{m}",
    "PQ=PR-QR",
    "=\\frac{35\\tan 41^{\\circ}}{\\tan 40^{\\circ}}-35\\approx 1.26\\,\\mathrm{m}"
  ],
  "q22": [
    "\\text{(a)}\\quad  \\sin 35^{\\circ}=\\frac{BC}{10}",
    "BC=10\\sin 35^{\\circ}\\approx 5.74\\,\\mathrm{m}",
    "\\text{(b)}\\quad  h=10\\sin 35^{\\circ}+1\\,\\mathrm{m}",
    "\\sin \\theta =\\frac{10\\sin 35^{\\circ}+1}{10}",
    "\\theta \\approx 42.3^{\\circ}"
  ],
  "q25": [
    "\\text{(a)}\\quad  AE=20\\sin 30^{\\circ}\\,\\mathrm{m}",
    "CH=14\\tan 45^{\\circ}\\,\\mathrm{m}",
    "AF=AE+CH=24\\,\\mathrm{m}",
    "\\text{(b)}\\quad  EB=20\\cos 30^{\\circ}\\,\\mathrm{m}",
    "FD=EB+20+14\\approx 51.3205\\,\\mathrm{m}",
    "\\tan \\theta =\\frac{24}{FD}",
    "\\theta \\approx 25.1^{\\circ}"
  ],
  "q27": [
    "\\text{(a)}\\quad  \\cos 65^{\\circ}=\\frac{OS}{1.8}",
    "OS=1.8\\cos 65^{\\circ}\\,\\mathrm{m}",
    "PS=1.8-OS\\approx 1.04\\,\\mathrm{m}",
    "\\text{(b)}\\quad  OP=OQ",
    "2\\angle OPQ+65^{\\circ}=180^{\\circ}",
    "\\angle OPQ=57.5^{\\circ}",
    "\\text{(c)}\\quad  \\cos 57.5^{\\circ}=\\frac{PS}{PQ}",
    "PQ=\\frac{1.8-1.8\\cos 65^{\\circ}}{\\cos 57.5^{\\circ}}\\approx 1.93\\,\\mathrm{m}"
  ],
  "q28": [
    "PT\\perp RT",
    "PR=\\sqrt{30^{2}+65^{2}}=\\sqrt{5125}\\,\\mathrm{cm}",
    "\\tan \\angle PRS=\\frac{30}{65}",
    "\\angle PRS\\approx 24.7751^{\\circ}",
    "\\angle PRT=\\angle PRS+42^{\\circ}\\approx 66.7751^{\\circ}",
    "\\sin \\angle PRT=\\frac{PT}{PR}",
    "PT=\\sqrt{5125} \\sin \\angle PRT",
    "\\approx 65.8\\,\\mathrm{cm}"
  ],
  "q29": [
    "AB=a\\,\\mathrm{cm}",
    "\\cos 60^{\\circ}=\\frac{a}{AC}",
    "AC=2a\\,\\mathrm{cm}",
    "BC=a \\tan 60^{\\circ}\\,\\mathrm{cm}",
    "a+a \\tan 60^{\\circ}+2a=50",
    "a=\\frac{50}{3+\\tan 60^{\\circ}}",
    "AB\\approx 10.6\\,\\mathrm{cm}",
    "BC\\approx 18.3\\,\\mathrm{cm}",
    "AC\\approx 21.1\\,\\mathrm{cm}"
  ]
};
export function getS2Lesson(id) {
  return equations[id] && { makeScene: part => makeLesson(chapter+id.slice(1),equations[id],part) };
}
export function hasGraphic(id) { return !!equations[id]; }
export function mountGraphic(id, root) { activity(root,chapter+id.slice(1),equations[id]); }
