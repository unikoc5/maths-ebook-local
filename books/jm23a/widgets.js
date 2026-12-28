import { makeLesson, activity } from "../../engine/viewer/jm-measures.js";
const chapter="23A";
const equations={
  "q1": [
    "C=2\\pi \\times 5\\approx 31.4\\,\\mathrm{cm}",
    "C=\\pi \\times 12\\approx 37.7\\,\\mathrm{cm}"
  ],
  "q2": [
    "2\\pi  r=14\\pi",
    "r=7\\,\\mathrm{cm}"
  ],
  "q4": [
    "12\\,\\mathrm{mm}",
    "12\\pi \\,\\mathrm{mm}",
    "5.5\\,\\mathrm{cm}",
    "11\\pi \\,\\mathrm{cm}",
    "29\\,\\mathrm{m}",
    "58\\,\\mathrm{m}"
  ],
  "q7": [
    "D=30\\times 2\\pi \\times 11\\approx 2073\\,\\mathrm{mm}",
    "\\approx 207\\,\\mathrm{cm}"
  ],
  "q9": [
    "P=22+11\\pi \\approx 56.6\\,\\mathrm{m}"
  ],
  "q12": [
    "L=\\frac{42}{360}\\times 2\\pi \\times 5",
    "\\approx 3.67\\,\\mathrm{cm}"
  ],
  "q13": [
    "L=\\frac{360-65}{360}\\times 2\\pi \\times 3",
    "\\approx 15.4\\,\\mathrm{cm}"
  ],
  "q14": [
    "\\frac{100}{360}\\times 2\\pi  r=15\\pi",
    "r=\\frac{15\\times 360}{200}",
    "=27"
  ],
  "q16": [
    "13\\pi \\,\\mathrm{mm}",
    "18\\,\\mathrm{cm}",
    "120^{\\circ}"
  ],
  "q18": [
    "PR=QS=36\\,\\mathrm{cm}",
    "OR=OS=72-36=36\\,\\mathrm{cm}",
    "P=72+\\frac{140}{360}\\times 2\\pi (72+36)",
    "=(84\\pi +72)\\,\\mathrm{cm}"
  ],
  "q19": [
    "P=6\\pi +3\\pi +(12-6)",
    "\\approx 34.3\\,\\mathrm{cm}"
  ],
  "q20": [
    "P=7\\pi +2\\times 3.5\\pi",
    "\\approx 44.0\\,\\mathrm{cm}"
  ],
  "q22": [
    "\\pi  r+2r=32",
    "(\\pi +2)r=32",
    "r=\\frac{32}{\\pi +2}\\approx 6.22\\,\\mathrm{cm}"
  ],
  "q23": [
    "60\\pi  n=50\\pi \\times 36",
    "n=30 \\,\\text{revolutions}"
  ],
  "q28": [
    "(1+\\frac{x}{100})\\times 0.75=0.90",
    "1+\\frac{x}{100}=1.2",
    "x=20 \\,\\text{C}"
  ],
  "q32": [
    "\\text{(a)}\\quad  n=2\\times 2=4",
    "D=4\\times 2\\pi \\times 8\\approx 201.1\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  \\theta =\\frac{36}{60}\\times 360^{\\circ}=216^{\\circ}",
    "D=\\frac{216}{360}\\times 2\\pi \\times 12",
    "\\approx 45.2\\,\\mathrm{cm}"
  ],
  "q34": [
    "\\angle PRP'=150^{\\circ}",
    "D=\\frac{150}{360}\\times 2\\pi \\times 6\\approx 15.7\\,\\mathrm{cm}"
  ],
  "q38": [
    "P_1=2.5\\pi +5",
    "P_2=\\frac{\\theta }{360^{\\circ}}\\times 8\\pi +8",
    "\\frac{\\theta }{45^{\\circ}}\\pi +8=2.5\\pi +5",
    "\\theta =\\frac{45^{\\circ}(2.5\\pi -3)}{\\pi }\\approx 69.5^{\\circ}"
  ],
  "q40": [
    "L_1=\\frac{45}{360}\\times 2\\pi \\times 8=2\\pi \\,\\mathrm{cm}",
    "L_2=\\frac{1}{2}\\times 4\\pi =2\\pi \\,\\mathrm{cm}",
    "P=L_1+4+L_2+8",
    "=4\\pi +12\\approx 24.6\\,\\mathrm{cm}"
  ],
  "q43": [
    "r=OQ, OP=r-6",
    "12+\\frac{320}{360}\\times 2\\pi  r+\\frac{40}{360}\\times 2\\pi (r-6)=75",
    "2\\pi  r=63+\\frac{4\\pi }{3}",
    "r\\approx 10.7\\,\\mathrm{cm}"
  ],
  "q44": [
    "\\text{(a)}\\quad  PQ=4k, PS=3k",
    "(4k)^{2}+(3k)^{2}=25^{2}",
    "k=5",
    "PQ=20\\,\\mathrm{cm}",
    "PS=15\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  P=20+\\frac{1}{4}\\times 2\\pi \\times 15+5+15",
    "\\approx 63.6\\,\\mathrm{cm}"
  ],
  "q46": [
    "\\text{(a)}\\quad  OA=OC=AC",
    "\\,\\text{OAC is equilateral.}",
    "\\angle AOC=60^{\\circ}",
    "\\text{(b)}\\quad  \\angle AOB=60^{\\circ}+60^{\\circ}=120^{\\circ}",
    "\\theta =360^{\\circ}-120^{\\circ}=240^{\\circ}",
    "P=\\frac{240}{360}\\times 2\\pi \\times 8+2\\times 8",
    "\\approx 49.5\\,\\mathrm{cm}"
  ]
};
export function getS2Lesson(id) {
  return equations[id] && { makeScene: part => makeLesson(chapter+id.slice(1),equations[id],part) };
}
export function hasGraphic(id) { return !!equations[id]; }
export function mountGraphic(id, root) { activity(root,chapter+id.slice(1),equations[id]); }
