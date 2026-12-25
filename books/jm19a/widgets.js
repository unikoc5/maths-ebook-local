/**
 * Interactive labs and visual proofs for S2 JM19 (A) Linear Equations in Two Unknowns.
 * Sourced from S2-Classroom asset library and mounted natively in reader.html.
 */
import { mountS2Lab } from "../../engine/viewer/s2-studio.js";

const LESSONS = {"q2": {"id": "19A2", "type": "graph", "v": [3.0, 2.0, 2.0], "title": "A line is a family of solutions", "note": "Isolate y. Each change of four in x lowers y by six.", "eq": ["3x+2y=2", "2y=2-3x", "y=@2-3x/2@", "x=-2\\Rightarrow y=4", "x=2\\Rightarrow y=-2", "x=6\\Rightarrow y=-8", "x=10\\Rightarrow y=-14"], "motion": {"B": 17, "P": [], "trace": [[-2, 4.0], [2, -2.0], [6, -8.0], [10, -14.0]], "L": [[[-10.667, 17.0], [-7.833, 12.75], [-5.0, 8.5], [-2.167, 4.25], [0.667, 0.0], [3.5, -4.25], [6.333, -8.5], [9.167, -12.75], [12.0, -17.0]]]}}, "q6": {"id": "19A6", "type": "graph", "v": [1.0, 2.0, -4.0], "title": "Plot a negative slope", "note": "Start at the vertical intercept. A move two units to the right drops one unit.", "eq": ["y=-@1/2@x-2", "x=-2\\Rightarrow y=1-2=-1", "x=0\\Rightarrow y=-2", "x=2\\Rightarrow y=-1-2=-3", "(-2,-1),(0,-2),(2,-3)"], "motion": {"B": 5, "P": [], "trace": [[-2, -1.0], [0, -2.0], [2, -3.0]], "L": [[[-5.0, 0.5], [-3.75, -0.125], [-2.5, -0.75], [-1.25, -1.375], [-0.0, -2.0], [1.25, -2.625], [2.5, -3.25], [3.75, -3.875], [5.0, -4.5]]]}}, "q7": {"id": "19A7", "type": "graph", "v": [-4.0, 1.0, 2.0], "title": "Decode a coordinate", "note": "Use the known coordinate to recover the missing one. Test C independently.", "eq": ["y=4x+2", "a=4(0)+2=2", "-2=4b+2", "4b=-4\\Rightarrow b=-1", "x=2\\Rightarrow y=10\\ne0", "C\\notin\\ell"], "motion": {"B": 12, "P": [], "trace": [[0, 2.0], [-1, -2.0], [2, 10.0]], "L": [[[-3.5, -12.0], [-2.75, -9.0], [-2.0, -6.0], [-1.25, -3.0], [-0.5, 0.0], [0.25, 3.0], [1.0, 6.0], [1.75, 9.0], [2.5, 12.0]]]}}, "q8": {"id": "19A8", "type": "graph", "v": [3.0, -1.0, 5.0], "title": "Test a point", "note": "A point belongs to the line only when substitution makes both sides equal.", "eq": ["3x-y=5", "3(4)-3=9\\ne5", "A\\notin\\ell", "3(-1)-(-8)=-3+8=5", "B\\in\\ell"], "motion": {"B": 10, "P": [], "trace": [[4, 7.0], [-1, -8.0]], "L": [[[-1.667, -10.0], [-0.833, -7.5], [-0.0, -5.0], [0.833, -2.5], [1.667, -0.0], [2.5, 2.5], [3.333, 5.0], [4.167, 7.5], [5.0, 10.0]]]}}, "q11": {"id": "19A11", "type": "graph", "v": [4.0, -3.0, -4.0], "title": "Follow a horizontal line", "note": "Use the fixed value of y. Multiplying two negative numbers gives a positive number.", "eq": ["4v-3(-8)=-4", "4v+24=-4", "4v=-28", "v=-7"], "motion": {"B": 10, "P": [], "trace": [[-7, -8.0]], "L": [[[-8.5, -10.0], [-6.625, -7.5], [-4.75, -5.0], [-2.875, -2.5], [-1.0, -0.0], [0.875, 2.5], [2.75, 5.0], [4.625, 7.5], [6.5, 10.0]]]}}, "q14": {"id": "19A14", "type": "graph", "v": [1.0, 3.0, 9.0], "title": "Read two projections", "note": "Fix one coordinate at a time. The vertical axis has x equal to zero.", "eq": ["x+3(2)=9", "x=3\\Rightarrow A(3,2)", "-3+3y=9", "3y=12\\Rightarrow B(-3,4)", "0+3(3)=9\\Rightarrow C(0,3)"], "motion": {"B": 5, "P": [], "trace": [[3, 2.0], [-3, 4.0], [0, 3.0]], "L": [[[-5.0, 4.667], [-3.75, 4.25], [-2.5, 3.833], [-1.25, 3.417], [-0.0, 3.0], [1.25, 2.583], [2.5, 2.167], [3.75, 1.75], [5.0, 1.333]]]}}, "q17": {"id": "19A17", "type": "graph", "v": [-1.0, 1.0, 3.0], "title": "Recover a line from two intercepts", "note": "Read the vertical intercept first. Then use the other point to determine the slope.", "eq": ["y=mx+c", "(0,3)\\Rightarrow c=3", "(-3,0)\\Rightarrow 0=-3m+3", "3m=3\\Rightarrow m=1", "y=x+3"], "motion": {"B": 5, "P": [], "trace": [[0, 3.0], [-3, 0.0]], "L": [[[-5.0, -2.0], [-4.125, -1.125], [-3.25, -0.25], [-2.375, 0.625], [-1.5, 1.5], [-0.625, 2.375], [0.25, 3.25], [1.125, 4.125], [2.0, 5.0]]]}}};

export function hasGraphic(id) {
  return Boolean(LESSONS[id]);
}

export function getS2Lesson(id) {
  return LESSONS[id] || null;
}

export function mountGraphic(id, root) {
  const m = LESSONS[id];
  if (!m) return;
  const label = 'Q' + id.replace(/^q/, '');
  mountS2Lab(root, id, label, m);
}
