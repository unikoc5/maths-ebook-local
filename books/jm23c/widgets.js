import { makeLesson, activity } from "../../engine/viewer/jm-measures.js";
const chapter="23C";
const equations={
  "q1": [
    "V=\\pi \\times 4^{2}\\times 9=144\\pi \\,\\mathrm{cm}^{3}",
    "V=\\pi \\times 7^{2}\\times 16=784\\pi \\,\\mathrm{mm}^{3}"
  ],
  "q4": [
    "27\\pi \\,\\mathrm{mm}^{3}",
    "5\\,\\mathrm{cm}",
    "10\\,\\mathrm{m}"
  ],
  "q6": [
    "\\pi \\times 3^{2}\\times h=133",
    "h=\\frac{133}{9\\pi }\\approx 4.70\\,\\mathrm{cm}"
  ],
  "q9": [
    "A_c=2\\pi \\times 9\\times 4=72\\pi \\approx 226\\,\\mathrm{cm}^{2}",
    "A_t=72\\pi +2\\pi \\times 9^{2}\\approx 735\\,\\mathrm{cm}^{2}"
  ],
  "q12": [
    "30\\pi \\,\\mathrm{mm}^{2}",
    "48\\pi \\,\\mathrm{mm}^{2}",
    "12\\,\\mathrm{cm}",
    "266\\pi \\,\\mathrm{cm}^{2}",
    "8\\,\\mathrm{m}",
    "608\\pi \\,\\mathrm{m}^{2}"
  ],
  "q16": [
    "\\text{(a)}\\quad  192\\pi +2\\pi  r^{2}=320\\pi",
    "r^{2}=64",
    "r=8\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  2\\pi \\times 8h=192\\pi",
    "h=12\\,\\mathrm{cm}",
    "\\text{(c)}\\quad  V=\\pi \\times 8^{2}\\times 12=768\\pi \\,\\mathrm{cm}^{3}"
  ],
  "q18": [
    "V=\\frac{110}{360}\\pi \\times 9^{2}\\times 30\\approx 2330\\,\\mathrm{cm}^{3}"
  ],
  "q19": [
    "A=(\\frac{300}{360}\\times 8\\pi +8)\\times 12+2\\times \\frac{300}{360}\\pi \\times 4^{2}",
    "\\approx 431\\,\\mathrm{cm}^{2}"
  ],
  "q22": [
    "6\\pi (\\frac{d}{2})^{2}\\times 12=15^{3}",
    "18\\pi  d^{2}=3375",
    "d^{2}=\\frac{3375}{18\\pi }",
    "d\\approx 7.73\\,\\mathrm{cm}"
  ],
  "q23": [
    "\\text{(a)}\\quad  \\pi  R^{2}=4\\pi  r^{2}",
    "\\frac{R^{2}}{r^{2}}=4",
    "R:r=2:1",
    "\\text{(b)}\\quad  \\pi  R^{2}\\times 8=5\\pi  r^{2}h",
    "h=\\frac{R^{2}}{r^{2}}\\times \\frac{8}{5}",
    "=\\frac{32}{5}\\,\\mathrm{cm}"
  ],
  "q26": [
    "\\text{(a)}\\quad  \\pi \\times 5^{2}\\times d=280",
    "d=\\frac{56}{5\\pi }\\approx 3.57\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  V=\\pi \\times 5^{2}\\times 8-280",
    "\\approx 348\\,\\mathrm{cm}^{3}"
  ],
  "q29": [
    "r=\\frac{20-2-2}{2}=8\\,\\mathrm{cm}",
    "V=40\\times 20^{2}-\\pi \\times 8^{2}\\times 40",
    "=16000-2560\\pi \\approx 7957.5\\,\\mathrm{cm}^{3}"
  ],
  "q30": [
    "\\text{(a)}\\quad  V_i=\\pi \\times 10^{2}\\times 45=4500\\pi \\,\\mathrm{cm}^{3}",
    "V=\\pi \\times 12^{2}\\times 47-4500\\pi =2268\\pi \\,\\mathrm{cm}^{3}",
    "\\text{(b)}\\quad  A_c=24\\pi \\times 47+20\\pi \\times 45=2028\\pi \\,\\mathrm{cm}^{2}"
  ],
  "q33": [
    "\\text{(a)}\\quad  V=\\pi \\times 4^{2}\\times 9+\\pi \\times 10^{2}\\times 6",
    "=744\\pi \\,\\mathrm{cm}^{3}",
    "\\text{(b)}\\quad  A_1=8\\pi \\times 9=72\\pi \\,\\mathrm{cm}^{2}",
    "A_2=20\\pi \\times 6=120\\pi \\,\\mathrm{cm}^{2}",
    "A_t=A_1+A_2+2\\pi \\times 10^{2}",
    "=392\\pi \\,\\mathrm{cm}^{2}"
  ],
  "q35": [
    "V=\\pi (10^{2}-3^{2})\\times 12=1092\\pi \\,\\mathrm{cm}^{3}",
    "\\pi \\times 10^{2}(12-h)=1092\\pi",
    "1200-100h=1092",
    "h=1.08\\,\\mathrm{cm}"
  ]
};
export function getS2Lesson(id) {
  return equations[id] && { makeScene: part => makeLesson(chapter+id.slice(1),equations[id],part) };
}
export function hasGraphic(id) { return !!equations[id]; }
export function mountGraphic(id, root) { activity(root,chapter+id.slice(1),equations[id]); }
