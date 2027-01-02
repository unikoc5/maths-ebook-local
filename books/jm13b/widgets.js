import {cancelLab} from '../../engine/widgets/jm13-cancel.js';
import {questions} from '../../engine/widgets/jm13-factors.js';
const code=id=>'b'+id.slice(1);
import {algebra} from '../../engine/widgets/s2-algebra.js';
const cards = {
 "q1": {
  "mode": "lcd",
  "target": "14",
  "terms": [
   [
    "x",
    "7",
    "2"
   ],
   [
    "+x",
    "2",
    "7"
   ]
  ],
  "steps": [
   "\\dfrac{2x}{14}+\\dfrac{7x}{14}",
   "\\dfrac{2x+7x}{14}",
   "\\dfrac{9x}{14}"
  ]
 },
 "q2": {
  "mode": "lcd",
  "target": "6",
  "terms": [
   [
    "y",
    "2",
    "3"
   ],
   [
    "-y",
    "3",
    "2"
   ]
  ],
  "steps": [
   "\\dfrac{3y}{6}-\\dfrac{2y}{6}",
   "\\dfrac{3y-2y}{6}",
   "\\dfrac{y}{6}"
  ]
 },
 "q3": {
  "mode": "lcd",
  "target": "10",
  "terms": [
   [
    "2a",
    "5",
    "2"
   ],
   [
    "+3a",
    "10",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{4a}{10}+\\dfrac{3a}{10}",
   "\\dfrac{4a+3a}{10}",
   "\\dfrac{7a}{10}"
  ]
 },
 "q4": {
  "mode": "lcd",
  "target": "21",
  "terms": [
   [
    "p",
    "7",
    "3"
   ],
   [
    "-2p",
    "3",
    "7"
   ]
  ],
  "steps": [
   "\\dfrac{3p}{21}-\\dfrac{14p}{21}",
   "\\dfrac{3p-14p}{21}",
   "-\\dfrac{11p}{21}"
  ]
 },
 "q5": {
  "mode": "lcd",
  "target": "12",
  "terms": [
   [
    "2k",
    "3",
    "4"
   ],
   [
    "+3k",
    "4",
    "3"
   ]
  ],
  "steps": [
   "\\dfrac{8k}{12}+\\dfrac{9k}{12}",
   "\\dfrac{8k+9k}{12}",
   "\\dfrac{17k}{12}"
  ]
 },
 "q6": {
  "mode": "lcd",
  "target": "8",
  "terms": [
   [
    "3s",
    "8",
    "1"
   ],
   [
    "-s",
    "2",
    "4"
   ]
  ],
  "steps": [
   "\\dfrac{3s}{8}-\\dfrac{4s}{8}",
   "\\dfrac{3s-4s}{8}",
   "-\\dfrac{s}{8}"
  ]
 },
 "q8": {
  "mode": "lcd",
  "target": "2x",
  "terms": [
   [
    "1",
    "x",
    "2"
   ],
   [
    "+3",
    "2x",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{2}{2x}+\\dfrac{3}{2x}",
   "\\dfrac{2+3}{2x}",
   "\\dfrac{5}{2x}"
  ]
 },
 "q9": {
  "mode": "lcd",
  "target": "2x",
  "terms": [
   [
    "1",
    "2",
    "x"
   ],
   [
    "+1",
    "x",
    "2"
   ]
  ],
  "steps": [
   "\\dfrac{x}{2x}+\\dfrac{2}{2x}",
   "\\dfrac{x+2}{2x}"
  ]
 },
 "q10": {
  "mode": "lcd",
  "target": "2x",
  "terms": [
   [
    "1",
    "x",
    "2"
   ],
   [
    "-1",
    "2",
    "x"
   ]
  ],
  "steps": [
   "\\dfrac{2}{2x}-\\dfrac{x}{2x}",
   "\\dfrac{2-x}{2x}"
  ]
 },
 "q11": {
  "mode": "lcd",
  "target": "pq",
  "terms": [
   [
    "5",
    "p",
    "q"
   ],
   [
    "+3",
    "q",
    "p"
   ]
  ],
  "steps": [
   "\\dfrac{5q}{pq}+\\dfrac{3p}{pq}",
   "\\dfrac{5q+3p}{pq}"
  ]
 },
 "q12": {
  "mode": "lcd",
  "target": "pq",
  "terms": [
   [
    "4",
    "p",
    "q"
   ],
   [
    "+3",
    "q",
    "p"
   ]
  ],
  "steps": [
   "\\dfrac{4q}{pq}+\\dfrac{3p}{pq}",
   "\\dfrac{4q+3p}{pq}"
  ]
 },
 "q13": {
  "mode": "lcd",
  "target": "2s",
  "terms": [
   [
    "2t",
    "s",
    "2"
   ],
   [
    "-t",
    "2s",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{4t}{2s}-\\dfrac{t}{2s}",
   "\\dfrac{4t-t}{2s}",
   "\\dfrac{3t}{2s}"
  ]
 },
 "q14": {
  "mode": "lcd",
  "target": "2b",
  "terms": [
   [
    "5",
    "b",
    "2"
   ],
   [
    "-1",
    "2b",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{10}{2b}-\\dfrac{1}{2b}",
   "\\dfrac{10-1}{2b}",
   "\\dfrac{9}{2b}"
  ]
 },
 "q15": {
  "mode": "lcd",
  "target": "3b",
  "terms": [
   [
    "a",
    "b",
    "3"
   ],
   [
    "+c",
    "3b",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{3a}{3b}+\\dfrac{c}{3b}",
   "\\dfrac{3a+c}{3b}"
  ]
 },
 "q16": {
  "mode": "lcd",
  "target": "a^2",
  "terms": [
   [
    "3",
    "a",
    "a"
   ],
   [
    "+2",
    "a^2",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{3a}{a^2}+\\dfrac{2}{a^2}",
   "\\dfrac{3a+2}{a^2}"
  ]
 },
 "q17": {
  "mode": "lcd",
  "target": "b^2",
  "terms": [
   [
    "5",
    "b^2",
    "1"
   ],
   [
    "-1",
    "b",
    "b"
   ]
  ],
  "steps": [
   "\\dfrac{5}{b^2}-\\dfrac{b}{b^2}",
   "\\dfrac{5-b}{b^2}"
  ]
 },
 "q18": {
  "mode": "lcd",
  "target": "d^2",
  "terms": [
   [
    "6",
    "d",
    "d"
   ],
   [
    "-1",
    "d^2",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{6d}{d^2}-\\dfrac{1}{d^2}",
   "\\dfrac{6d-1}{d^2}"
  ]
 },
 "q19": {
  "mode": "lcd",
  "target": "9y^2",
  "terms": [
   [
    "-1",
    "9y^2",
    "1"
   ],
   [
    "+2",
    "3y^2",
    "3"
   ]
  ],
  "steps": [
   "-\\dfrac{1}{9y^2}+\\dfrac{6}{9y^2}",
   "\\dfrac{-1+6}{9y^2}",
   "\\dfrac{5}{9y^2}"
  ]
 },
 "q20": {
  "mode": "lcd",
  "target": "6xy",
  "terms": [
   [
    "1",
    "2xy",
    "3"
   ],
   [
    "-2",
    "3xy",
    "2"
   ]
  ],
  "steps": [
   "\\dfrac{3}{6xy}-\\dfrac{4}{6xy}",
   "\\dfrac{3-4}{6xy}",
   "-\\dfrac{1}{6xy}"
  ]
 },
 "q21": {
  "mode": "lcd",
  "target": "12x",
  "terms": [
   [
    "3",
    "6x",
    "2"
   ],
   [
    "+3",
    "4x",
    "3"
   ]
  ],
  "steps": [
   "\\dfrac{6}{12x}+\\dfrac{9}{12x}",
   "\\dfrac{15}{12x}",
   "\\dfrac{5}{4x}"
  ]
 },
 "q22": {
  "mode": "lcd",
  "target": "30x",
  "terms": [
   [
    "1",
    "2x",
    "15"
   ],
   [
    "-1",
    "3x",
    "10"
   ],
   [
    "+4",
    "5x",
    "6"
   ]
  ],
  "steps": [
   "\\dfrac{15}{30x}-\\dfrac{10}{30x}+\\dfrac{24}{30x}",
   "\\dfrac{15-10+24}{30x}",
   "\\dfrac{29}{30x}"
  ]
 },
 "q23": {
  "mode": "lcd",
  "target": "6k",
  "terms": [
   [
    "-3",
    "k",
    "6"
   ],
   [
    "+1",
    "2k",
    "3"
   ],
   [
    "-2",
    "3k",
    "2"
   ]
  ],
  "steps": [
   "-\\dfrac{18}{6k}+\\dfrac{3}{6k}-\\dfrac{4}{6k}",
   "\\dfrac{-18+3-4}{6k}",
   "-\\dfrac{19}{6k}"
  ]
 },
 "q24": {
  "mode": "lcd",
  "target": "48a",
  "terms": [
   [
    "3",
    "4a",
    "12"
   ],
   [
    "-5",
    "6a",
    "8"
   ],
   [
    "+11",
    "48a",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{36}{48a}-\\dfrac{40}{48a}+\\dfrac{11}{48a}",
   "\\dfrac{36-40+11}{48a}",
   "\\dfrac{7}{48a}"
  ]
 },
 "q25": {
  "mode": "lcd",
  "target": "5(y-1)",
  "terms": [
   [
    "2",
    "y-1",
    "5"
   ],
   [
    "+3",
    "5(y-1)",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{10}{5(y-1)}+\\dfrac{3}{5(y-1)}",
   "\\dfrac{10+3}{5(y-1)}",
   "\\dfrac{13}{5(y-1)}"
  ]
 },
 "q26": {
  "mode": "lcd",
  "target": "5(f+1)",
  "terms": [
   [
    "3",
    "f+1",
    "5"
   ],
   [
    "-4",
    "5(f+1)",
    "1"
   ]
  ],
  "steps": [
   "\\dfrac{15}{5(f+1)}-\\dfrac{4}{5(f+1)}",
   "\\dfrac{15-4}{5(f+1)}",
   "\\dfrac{11}{5(f+1)}"
  ]
 },
 "q27": {
  "mode": "lcd",
  "target": "21(d-1)",
  "terms": [
   [
    "1",
    "3(d-1)",
    "7"
   ],
   [
    "+3",
    "7(d-1)",
    "3"
   ]
  ],
  "steps": [
   "\\dfrac{7}{21(d-1)}+\\dfrac{9}{21(d-1)}",
   "\\dfrac{7+9}{21(d-1)}",
   "\\dfrac{16}{21(d-1)}"
  ]
 },
 "q28": {
  "mode": "lcd",
  "target": "15(y-1)",
  "terms": [
   [
    "1",
    "5(y-1)",
    "3"
   ],
   [
    "-1",
    "3(y-1)",
    "5"
   ]
  ],
  "steps": [
   "\\dfrac{3-5}{15(y-1)}",
   "-\\dfrac{2}{15(y-1)}"
  ]
 },
 "q29": {
  "mode": "lcd",
  "target": "12(2y-1)",
  "terms": [
   [
    "5",
    "3(2y-1)",
    "4"
   ],
   [
    "-3",
    "4(2y-1)",
    "3"
   ]
  ],
  "steps": [
   "\\dfrac{5\\times 4-3\\times 3}{12(2y-1)}",
   "\\dfrac{20-9}{12(2y-1)}",
   "\\dfrac{11}{12(2y-1)}"
  ]
 },
 "q30": {
  "mode": "lcd",
  "target": "10(b-c)",
  "terms": [
   [
    "c",
    "2(b-c)",
    "5"
   ],
   [
    "+b",
    "5(b-c)",
    "2"
   ]
  ],
  "steps": [
   "\\dfrac{5c}{10(b-c)}+\\dfrac{2b}{10(b-c)}",
   "\\dfrac{5c+2b}{10(b-c)}"
  ]
 },
 "q31": {
  "mode": "lcd",
  "target": "x(x-2)",
  "terms": [
   [
    "5",
    "x-2",
    "x"
   ],
   [
    "-4",
    "x",
    "(x-2)"
   ]
  ],
  "steps": [
   "\\dfrac{5x-4(x-2)}{x(x-2)}",
   "\\dfrac{5x-4x+8}{x(x-2)}",
   "\\dfrac{x+8}{x(x-2)}"
  ]
 },
 "q32": {
  "mode": "lcd",
  "target": "a(a+1)",
  "terms": [
   [
    "2",
    "a+1",
    "a"
   ],
   [
    "-1",
    "a",
    "(a+1)"
   ]
  ],
  "steps": [
   "\\dfrac{2a-(a+1)}{a(a+1)}",
   "\\dfrac{2a-a-1}{a(a+1)}",
   "\\dfrac{a-1}{a(a+1)}"
  ]
 },
 "q33": {
  "mode": "lcd",
  "target": "b(1-2b)",
  "terms": [
   [
    "2",
    "b",
    "(1-2b)"
   ],
   [
    "+4",
    "1-2b",
    "b"
   ]
  ],
  "steps": [
   "\\dfrac{2(1-2b)+4b}{b(1-2b)}",
   "\\dfrac{2-4b+4b}{b(1-2b)}",
   "\\dfrac{2}{b(1-2b)}"
  ]
 },
 "q34": {
  "mode": "lcd",
  "target": "2x(4x+3)",
  "terms": [
   [
    "3",
    "2x",
    "(4x+3)"
   ],
   [
    "-6",
    "4x+3",
    "2x"
   ]
  ],
  "steps": [
   "\\dfrac{3(4x+3)-12x}{2x(4x+3)}",
   "\\dfrac{12x+9-12x}{2x(4x+3)}",
   "\\dfrac{9}{2x(4x+3)}"
  ]
 },
 "q35": {
  "mode": "lcd",
  "target": "2(x-2)(x-4)",
  "terms": [
   [
    "3",
    "2(x-2)",
    "(x-4)"
   ],
   [
    "-3",
    "2(x-4)",
    "(x-2)"
   ]
  ],
  "steps": [
   "\\dfrac{3(x-4)-3(x-2)}{2(x-2)(x-4)}",
   "\\dfrac{-6}{2(x-2)(x-4)}",
   "-\\dfrac{3}{(x-2)(x-4)}"
  ]
 },
 "q36": {
  "mode": "lcd",
  "target": "10(x+3)(x-4)",
  "terms": [
   [
    "1",
    "5(x+3)",
    "2(x-4)"
   ],
   [
    "-1",
    "2(x-4)",
    "5(x+3)"
   ]
  ],
  "steps": [
   "\\dfrac{2(x-4)-5(x+3)}{10(x+3)(x-4)}",
   "\\dfrac{-3x-23}{10(x+3)(x-4)}"
  ]
 },
 "q38": {
  "mode": "lcd",
  "target": "y(y-1)(y-2)",
  "terms": [
   [
    "4",
    "(y-1)(y-2)",
    "y"
   ],
   [
    "-2",
    "y(y-1)",
    "(y-2)"
   ]
  ],
  "steps": [
   "\\dfrac{4y-2(y-2)}{y(y-1)(y-2)}",
   "\\dfrac{2(y+2)}{y(y-1)(y-2)}"
  ]
 }
};
export function hasGraphic(id){
 return Object.hasOwn(cards,id)||Object.hasOwn(questions,code(id))
}
export function mountGraphic(id,root){
 const common=cards[id]?algebra(cards[id]):null;
 if(Object.hasOwn(questions,code(id)))cancelLab(code(id),root,common);
 else if(common){
  root.replaceChildren(common);
  common.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation()};
 }
}
