import { makeLesson, activity } from "../../engine/viewer/jm-measures.js";
const chapter="23B";
const equations={
  "q1": [
    "A=\\pi \\times 9^{2}\\approx 254\\,\\mathrm{m}^{2}",
    "A=\\pi (\\frac{16}{2})^{2}\\approx 201\\,\\mathrm{mm}^{2}"
  ],
  "q3": [
    "34\\,\\mathrm{cm}",
    "34\\pi \\,\\mathrm{cm}",
    "289\\pi \\,\\mathrm{cm}^{2}",
    "49\\,\\mathrm{cm}",
    "98\\,\\mathrm{cm}",
    "2401\\pi \\,\\mathrm{cm}^{2}"
  ],
  "q7": [
    "A=\\pi (2+3)^{2}-\\pi \\times 2^{2}",
    "=21\\pi \\,\\mathrm{cm}^{2}"
  ],
  "q9": [
    "A=\\frac{71}{360}\\pi \\times 14^{2}\\approx 121\\,\\mathrm{cm}^{2}",
    "A=\\frac{360-61}{360}\\pi \\times 7^{2}\\approx 128\\,\\mathrm{cm}^{2}"
  ],
  "q12": [
    "54\\pi \\,\\mathrm{mm}^{2}",
    "108^{\\circ}",
    "40\\,\\mathrm{m}"
  ],
  "q13": [
    "R=12+4=16\\,\\mathrm{cm}",
    "A=\\frac{72}{360}\\pi (16^{2}-12^{2})",
    "=22.4\\pi \\,\\mathrm{cm}^{2}"
  ],
  "q18": [
    "A=\\frac{\\pi }{2}(5^{2}-4^{2}+3^{2})",
    "=\\frac{\\pi }{2}(25-16+9)=9\\pi \\,\\mathrm{cm}^{2}"
  ],
  "q22": [
    "r=\\frac{C}{2\\pi }",
    "C'=0.8C",
    "r'=0.8r",
    "A'=\\pi (0.8r)^{2}=0.64A",
    "1-0.64=0.36",
    "\\,\\text{Decrease of 36 percent. C}"
  ],
  "q25": [
    "\\,\\text{M is the centre.}",
    "PM=QM=\\frac{8}{2}=4\\,\\mathrm{cm}",
    "A=\\frac{1}{2}\\times 4\\times 4=8\\,\\mathrm{cm}^{2} \\,\\text{B}"
  ],
  "q26": [
    "\\text{(a)}\\quad  PQ=QR, PR=28\\,\\mathrm{cm}",
    "2PQ^{2}=28^{2}",
    "PQ^{2}=392",
    "PQ=14\\sqrt{2}\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  A=\\pi \\times 14^{2}-392",
    "\\approx 224\\,\\mathrm{cm}^{2}"
  ],
  "q31": [
    "\\,\\text{I} OP=OQ",
    "2\\angle OPQ=180^{\\circ}-72^{\\circ}",
    "\\angle OPQ=54^{\\circ}",
    "\\,\\text{II} \\frac{72}{360}\\pi  r^{2}=5\\pi",
    "r=5\\,\\mathrm{cm}",
    "\\,\\text{III} P=\\frac{72}{360}\\times 10\\pi +10",
    "=(2\\pi +10)\\,\\mathrm{cm}",
    "\\,\\text{I and II only. A}"
  ],
  "q32": [
    "\\text{(a)}\\quad  \\frac{\\theta }{360^{\\circ}}\\pi \\times 24^{2}=128\\pi",
    "\\theta =\\frac{128\\times 360^{\\circ}}{24^{2}}=80^{\\circ}",
    "\\text{(b)}\\quad  P=\\frac{80}{360}\\times 48\\pi +48",
    "=(\\frac{32\\pi }{3}+48)\\,\\mathrm{cm}"
  ],
  "q34": [
    "(1+\\frac{x}{100})\\times 0.8^{2}=0.8",
    "1+\\frac{x}{100}=1.25",
    "x=25 \\,\\text{C}"
  ],
  "q36": [
    "\\,\\text{I} \\frac{\\theta }{360^{\\circ}}\\pi (30^{2}-18^{2})=80\\pi",
    "\\theta =\\frac{80\\times 360^{\\circ}}{576}=50^{\\circ}",
    "\\,\\text{II} A=\\frac{50}{360}\\pi \\times 30^{2}",
    "=125\\pi \\,\\mathrm{cm}^{2}",
    "\\,\\text{III} P=\\frac{50}{360}\\times 36\\pi +36",
    "=(5\\pi +36)\\,\\mathrm{cm}",
    "\\,\\text{I and II only. C}"
  ],
  "q39": [
    "\\text{(a)}\\quad  \\,\\text{Two quarter circles}",
    "r_1=2\\,\\mathrm{m}, r_2=1\\,\\mathrm{m}",
    "\\text{(b)}\\quad  A=\\frac{\\pi }{4}(2^{2}+1^{2})",
    "=\\frac{5\\pi }{4}\\,\\mathrm{m}^{2}"
  ],
  "q41": [
    "\\text{(a)}\\quad  AM\\perp OB",
    "\\triangle AOM\\cong \\triangle ABM \\,\\text{RHS}",
    "OM=BM=2\\,\\mathrm{cm}",
    "AM=\\sqrt{4^{2}-2^{2}}=\\sqrt{12}\\,\\mathrm{cm}",
    "A_{AOB}=\\frac{1}{2}\\times 4\\times \\sqrt{12}",
    "\\approx 6.93\\,\\mathrm{cm}^{2}",
    "\\text{(b)}\\quad  OA=OB=AB, \\angle AOB=60^{\\circ}",
    "A=\\frac{60}{360}\\pi \\times 4^{2}-2\\sqrt{12}",
    "\\approx 1.45\\,\\mathrm{cm}^{2}"
  ],
  "q42": [
    "OC=OD=CD=2\\,\\mathrm{cm}",
    "\\angle COD=60^{\\circ}",
    "OM\\perp CD, CM=1\\,\\mathrm{cm}",
    "OM=\\sqrt{2^{2}-1^{2}}=\\sqrt{3}\\,\\mathrm{cm}",
    "A=\\frac{60}{360}\\pi \\times 2^{2}-\\frac{1}{2}\\times 2\\times \\sqrt{3}",
    "\\approx 0.36\\,\\mathrm{cm}^{2} \\,\\text{A}"
  ],
  "q47": [
    "\\text{(a)}\\quad  OA=OC, AD=CD \\,\\text{given}",
    "OD=OD \\,\\text{common}",
    "\\triangle OAD\\cong \\triangle OCD \\,\\text{SSS}",
    "\\text{(b)}\\quad  \\angle ODA=\\angle ODC=90^{\\circ}",
    "\\angle ABD=90^{\\circ}-14^{\\circ}=76^{\\circ}",
    "OA=OB, \\angle OAB=\\angle OBA=76^{\\circ}",
    "\\angle AOB=180^{\\circ}-2\\times 76^{\\circ}=28^{\\circ}",
    "\\angle COD=\\angle AOD=28^{\\circ}",
    "A=\\frac{28+28}{360}\\pi \\times 15^{2}",
    "=35\\pi \\,\\mathrm{cm}^{2}"
  ]
};
export function getS2Lesson(id) {
  return equations[id] && { makeScene: part => makeLesson(chapter+id.slice(1),equations[id],part) };
}
export function hasGraphic(id) { return !!equations[id]; }
export function mountGraphic(id, root) { activity(root,chapter+id.slice(1),equations[id]); }
