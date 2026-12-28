import { makeLesson, activity } from "../../engine/viewer/jm-measures.js";
const chapter="22A";
const equations={
  "q1": [
    "\\sin \\theta =\\frac{5}{9}",
    "\\sin \\theta =\\frac{PQ}{QR}=\\frac{3}{7}",
    "\\sin \\theta =\\frac{PQ}{PR}=\\frac{7}{25}"
  ],
  "q2": [
    "\\text{(a)}\\quad  \\sin \\theta =\\frac{PR}{PQ}",
    "=\\frac{16}{34}=\\frac{8}{17}",
    "\\text{(b)}\\quad  \\sin \\phi =\\frac{QR}{PQ}",
    "=\\frac{30}{34}=\\frac{15}{17}"
  ],
  "q3": [
    "\\cos \\theta =\\frac{4}{7}",
    "\\cos \\theta =\\frac{9}{15}=\\frac{3}{5}",
    "\\cos \\theta =\\frac{XY}{XZ}=\\frac{33}{65}"
  ],
  "q4": [
    "\\cos \\angle Q=\\frac{PQ}{QR}",
    "=\\frac{20}{29}",
    "\\cos \\angle R=\\frac{PR}{QR}",
    "=\\frac{21}{29}"
  ],
  "q5": [
    "\\tan \\theta =\\frac{3}{8}",
    "\\tan \\theta =\\frac{MV}{MN}",
    "=\\frac{8}{1.8}=\\frac{40}{9}",
    "\\tan \\theta =\\frac{AC}{BC}",
    "=\\frac{24}{10}=\\frac{12}{5}"
  ],
  "q6": [
    "\\text{(a)}\\quad  \\tan \\theta =\\frac{AB}{BC}",
    "=\\frac{60}{63}=\\frac{20}{21}",
    "\\text{(b)}\\quad  \\tan \\phi =\\frac{BC}{AB}",
    "=\\frac{63}{60}=\\frac{21}{20}"
  ],
  "q7": [
    "\\sin 70^{\\circ}\\approx 0.940"
  ],
  "q11": [
    "\\frac{7}{5}\\cos 81^{\\circ}\\approx 0.219"
  ],
  "q15": [
    "\\frac{5}{3\\tan 72^{\\circ}}\\approx 0.542"
  ],
  "q16": [
    "\\sin 55^{\\circ}+2\\approx 2.82"
  ],
  "q19": [
    "\\theta =\\sin ^{-1}(0.9)",
    "\\approx 64^{\\circ}"
  ],
  "q24": [
    "\\theta =\\tan ^{-1}(\\frac{11}{5})",
    "\\approx 65.6^{\\circ}"
  ],
  "q25": [
    "\\sin \\theta =\\frac{\\sqrt{7}}{3}",
    "\\theta \\approx 61.9^{\\circ}"
  ],
  "q28": [
    "\\text{(a)}\\quad  \\sin \\theta =6\\cos 84^{\\circ}",
    "\\theta \\approx 38.8^{\\circ}",
    "\\text{(b)}\\quad  \\cos \\theta =4\\sin 12^{\\circ}",
    "\\theta \\approx 33.7^{\\circ}"
  ],
  "q29": [
    "\\sin 48^{\\circ}=\\frac{PR}{PQ}=\\frac{x}{7}",
    "x=7\\sin 48^{\\circ}\\approx 5.20"
  ],
  "q31": [
    "\\cos 53^{\\circ}=\\frac{PQ}{PR}=\\frac{x}{10}",
    "x=10\\cos 53^{\\circ}\\approx 6.02"
  ],
  "q33": [
    "\\tan 25.2^{\\circ}=\\frac{x}{6}",
    "x=6\\tan 25.2^{\\circ}\\approx 2.82"
  ],
  "q37": [
    "\\tan \\theta =\\frac{15}{2}\\div \\frac{10}{3}",
    "=\\frac{9}{4}",
    "\\theta \\approx 66^{\\circ}"
  ],
  "q38": [
    "\\sin \\phi =\\frac{28}{35}=\\frac{4}{5}",
    "AC^{2}=35^{2}-28^{2}",
    "AC=21\\,\\mathrm{cm}",
    "\\sin \\theta =\\frac{21}{35}=\\frac{3}{5}",
    "\\sin \\theta +\\sin \\phi",
    "=\\frac{3}{5}+\\frac{4}{5}",
    "=\\frac{7}{5}"
  ],
  "q40": [
    "\\text{(a)}\\quad  \\frac{4-\\sin 22^{\\circ}}{\\sin 75^{\\circ}}\\approx 3.75",
    "\\text{(b)}\\quad  8+2\\sin 11^{\\circ}\\approx 8.38"
  ],
  "q44": [
    "\\text{(a)}\\quad  \\cos \\theta =5\\cos 77^{\\circ}-\\cos 23^{\\circ}",
    "\\theta \\approx 78.2^{\\circ}",
    "\\text{(b)}\\quad  \\cos \\theta =\\frac{\\sqrt{3}}{2\\cos 38^{\\circ}}-\\cos 52^{\\circ}",
    "\\theta \\approx 61.1^{\\circ}"
  ],
  "q46": [
    "\\text{(a)}\\quad  \\sin 40^{\\circ}=\\frac{PS}{9}",
    "PS=9\\sin 40^{\\circ}",
    "\\approx 5.79\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  \\sin 60^{\\circ}=\\frac{PS}{PR}",
    "PR=\\frac{9\\sin 40^{\\circ}}{\\sin 60^{\\circ}}",
    "\\approx 6.68\\,\\mathrm{cm}"
  ],
  "q49": [
    "\\text{(a)}\\quad  \\sin \\theta =\\frac{16}{18}",
    "\\theta \\approx 62.7^{\\circ}",
    "\\text{(b)}\\quad  \\sin 23^{\\circ}=\\frac{16}{x}",
    "x=\\frac{16}{\\sin 23^{\\circ}}\\approx 40.9"
  ],
  "q51": [
    "\\text{(a)}\\quad  \\tan 40^{\\circ}=\\frac{QT}{16}",
    "QT=16\\tan 40^{\\circ}",
    "\\approx 13.4",
    "\\text{(b)}\\quad  SQ=QT+4",
    "\\tan \\angle QRS=\\frac{16\\tan 40^{\\circ}+4}{9}",
    "\\angle QRS\\approx 62.7^{\\circ}"
  ],
  "q53": [
    "\\sin 27^{\\circ}=\\frac{x}{15}",
    "x=15\\sin 27^{\\circ}\\approx 6.81",
    "AB=2BD",
    "=30\\sin 27^{\\circ}\\,\\mathrm{cm}",
    "\\sin \\angle ACB=\\frac{30\\sin 27^{\\circ}}{19}",
    "\\angle ACB\\approx 45.7931^{\\circ}",
    "\\theta =\\angle ACB-27^{\\circ}",
    "\\approx 18.8^{\\circ}"
  ],
  "q56": [
    "\\text{(a)}\\quad  \\cos \\angle BAD=\\frac{8}{11}",
    "\\angle BAD\\approx 43.3418^{\\circ}",
    "\\approx 43.3^{\\circ}",
    "\\text{(b)}\\quad  \\angle D=90^{\\circ}-\\angle BAD\\approx 46.6582^{\\circ}",
    "\\cos \\angle D=\\frac{ED}{4}",
    "ED=4\\cos \\angle D",
    "AE=11-4\\cos \\angle D",
    "\\approx 8.25\\,\\mathrm{cm}"
  ],
  "q59": [
    "\\text{(a)}\\quad  \\angle ADB=\\angle BDC",
    "2\\angle BDC+90^{\\circ}+26^{\\circ}=180^{\\circ}",
    "\\angle BDC=32^{\\circ}",
    "\\text{(b)}\\quad  \\tan 32^{\\circ}=\\frac{BC}{14}",
    "BC=14\\tan 32^{\\circ}",
    "\\approx 8.75\\,\\mathrm{cm}",
    "AC=\\frac{14}{\\tan 26^{\\circ}}",
    "AB=AC-BC",
    "\\approx 19.96\\,\\mathrm{cm}",
    "AB\\ne BC",
    "\\,\\text{B is not the midpoint.}"
  ],
  "q61": [
    "\\text{(a)}\\quad  \\sin 30^{\\circ}=\\frac{AD}{5}",
    "AD=5\\sin 30^{\\circ}=2.5\\,\\mathrm{cm}",
    "\\text{(b)}\\quad  BD=5\\cos 30^{\\circ}\\,\\mathrm{cm}",
    "\\angle ACD=180^{\\circ}-110^{\\circ}=70^{\\circ}",
    "CD=\\frac{2.5}{\\tan 70^{\\circ}}\\,\\mathrm{cm}",
    "BC=BD-CD",
    "\\approx 3.4202\\,\\mathrm{cm}\\approx 3.4\\,\\mathrm{cm}",
    "\\text{(c)}\\quad  A=\\frac{1}{2}\\times BC\\times AD",
    "\\approx 4.3\\,\\mathrm{cm}^{2}"
  ]
};
export function getS2Lesson(id) {
  return equations[id] && { makeScene: part => makeLesson(chapter+id.slice(1),equations[id],part) };
}
export function hasGraphic(id) { return !!equations[id]; }
export function mountGraphic(id, root) { activity(root,chapter+id.slice(1),equations[id]); }
