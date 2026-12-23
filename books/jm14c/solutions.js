const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   35.32,
   385
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         476.8,
         493.2
        ]
       },
       "rows": [
        [
         "$90^{\\circ}+x+85^{\\circ}+70^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         201.0
        ],
        "ys": [
         497.2,
         513.6
        ]
       },
       "rows": [
        [
         "$x=360^{\\circ}-245^{\\circ}=115^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q2",
  "ctlAt": [
   299.32,
   385
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         538.0
        ],
        "ys": [
         476.8,
         493.2
        ]
       },
       "rows": [
        [
         "$90^{\\circ}+140^{\\circ}+x+150^{\\circ}+115^{\\circ}=540^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         458.0
        ],
        "ys": [
         497.2,
         513.6
        ]
       },
       "rows": [
        [
         "$x=540^{\\circ}-495^{\\circ}=45^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q3",
  "ctlAt": [
   35.32,
   583
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         289.0
        ],
        "ys": [
         678.4,
         694.8
        ]
       },
       "rows": [
        [
         "$3x+2x+(2x+4^{\\circ})+(4x-7^{\\circ})=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         159.0
        ],
        "ys": [
         698.8,
         715.2
        ]
       },
       "rows": [
        [
         "$11x-3^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         719.2,
         735.6
        ]
       },
       "rows": [
        [
         "$11x=363^{\\circ}\\quad \\Rightarrow\\quad x=33^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q4",
  "ctlAt": [
   299.32,
   583
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         565.0
        ],
        "ys": [
         676.8,
         693.2
        ]
       },
       "rows": [
        [
         "$\\angle AED+92^{\\circ}+100^{\\circ}+95^{\\circ}+115^{\\circ}=540^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         415.0
        ],
        "ys": [
         697.2,
         713.6
        ]
       },
       "rows": [
        [
         "$\\angle AED=138^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         458.0
        ],
        "ys": [
         717.6,
         734.0
        ]
       },
       "rows": [
        [
         "$x=180^{\\circ}-138^{\\circ}=42^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q5",
  "ctlAt": [
   35.32,
   95
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         277.0
        ],
        "ys": [
         174.4,
         190.8
        ]
       },
       "rows": [
        [
         "$\\angle ADC=125^{\\circ}\\quad\\text{(vertically opposite)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         227.0
        ],
        "ys": [
         194.8,
         211.2
        ]
       },
       "rows": [
        [
         "$x+37^{\\circ}+125^{\\circ}+90^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         118.0
        ],
        "ys": [
         215.2,
         231.6
        ]
       },
       "rows": [
        [
         "$x=108^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q6",
  "ctlAt": [
   299.32,
   95
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         495.0
        ],
        "ys": [
         178.4,
         194.8
        ]
       },
       "rows": [
        [
         "$\\angle AFE=360^{\\circ}-246^{\\circ}=114^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         578.0
        ],
        "ys": [
         198.8,
         215.2
        ]
       },
       "rows": [
        [
         "$120^{\\circ}+128^{\\circ}+148^{\\circ}+90^{\\circ}+114^{\\circ}+x=720^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         382.0
        ],
        "ys": [
         219.2,
         235.6
        ]
       },
       "rows": [
        [
         "$x=120^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q7",
  "ctlAt": [
   35.32,
   293
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         281.0
        ],
        "ys": [
         371.2,
         387.6
        ]
       },
       "rows": [
        [
         "$x+108^{\\circ}=180^{\\circ}\\quad\\text{(same-side interior)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         111.0
        ],
        "ys": [
         391.6,
         408.0
        ]
       },
       "rows": [
        [
         "$x=72^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         273.0
        ],
        "ys": [
         412.0,
         428.4
        ]
       },
       "rows": [
        [
         "$104^{\\circ}+y+108^{\\circ}+72^{\\circ}+127^{\\circ}=540^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         117.0
        ],
        "ys": [
         432.4,
         448.8
        ]
       },
       "rows": [
        [
         "$y=129^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q8",
  "ctlAt": [
   299.32,
   293
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         456.0
        ],
        "ys": [
         371.2,
         387.6
        ]
       },
       "rows": [
        [
         "$2x+(2x+4^{\\circ})=180^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         478.0
        ],
        "ys": [
         391.6,
         408.0
        ]
       },
       "rows": [
        [
         "$4x=176^{\\circ}\\quad \\Rightarrow\\quad x=44^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         452.0
        ],
        "ys": [
         412.0,
         428.4
        ]
       },
       "rows": [
        [
         "$y+8x+244^{\\circ}=720^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         505.0
        ],
        "ys": [
         432.4,
         448.8
        ]
       },
       "rows": [
        [
         "$y=720^{\\circ}-352^{\\circ}-244^{\\circ}=124^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q9",
  "ctlAt": [
   35.32,
   490
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         304.0
        ],
        "ys": [
         533.6,
         550.0
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle CBD=60^{\\circ}\\quad\\text{(equilateral triangle)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         219.0
        ],
        "ys": [
         554.0,
         570.4
        ]
       },
       "rows": [
        [
         "$\\angle ABC=50^{\\circ}+60^{\\circ}=110^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         289.0
        ],
        "ys": [
         585.6,
         602.0
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle BCE=60^{\\circ}\\quad (C,D,E\\text{ collinear})$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         301.0
        ],
        "ys": [
         606.0,
         622.4
        ]
       },
       "rows": [
        [
         "$\\angle BAE=360^{\\circ}-110^{\\circ}-60^{\\circ}-73^{\\circ}=117^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q10",
  "ctlAt": [
   35.32,
   671
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         228.0
        ],
        "ys": [
         704.0,
         720.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad (n-2)\\times180^{\\circ}=1260^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         123.0
        ],
        "ys": [
         724.4,
         740.8
        ]
       },
       "rows": [
        [
         "$n-2=7$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         130.0
        ],
        "ys": [
         744.8,
         761.2
        ]
       },
       "rows": [
        [
         "$n=9\\text{ sides}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         284.0,
         443.0
        ],
        "ys": [
         704.0,
         720.4
        ]
       },
       "rows": [
        [
         "$(b)\\quad (n-2)\\times180^{\\circ}=3240^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         284.0,
         345.0
        ],
        "ys": [
         724.4,
         740.8
        ]
       },
       "rows": [
        [
         "$n-2=18$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         284.0,
         353.0
        ],
        "ys": [
         744.8,
         761.2
        ]
       },
       "rows": [
        [
         "$n=20\\text{ sides}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q11",
  "ctlAt": [
   30,
   260
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         252.0
        ],
        "ys": [
         332.8,
         349.2
        ]
       },
       "rows": [
        [
         "$2x+(4x+10^{\\circ})+x+3x=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         353.2,
         369.6
        ]
       },
       "rows": [
        [
         "$10x=350^{\\circ}\\quad \\Rightarrow\\quad x=35^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q12",
  "ctlAt": [
   299.32,
   260
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         458.0
        ],
        "ys": [
         354.4,
         370.8
        ]
       },
       "rows": [
        [
         "$x=180^{\\circ}-80^{\\circ}=100^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         490.0
        ],
        "ys": [
         374.8,
         391.2
        ]
       },
       "rows": [
        [
         "$y+80^{\\circ}+102^{\\circ}+85^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         375.0
        ],
        "ys": [
         395.2,
         411.6
        ]
       },
       "rows": [
        [
         "$y=93^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q13",
  "ctlAt": [
   35.32,
   458
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         290.0
        ],
        "ys": [
         553.6,
         570.0
        ]
       },
       "rows": [
        [
         "$x+90^{\\circ}+2x+82^{\\circ}+(3x-10^{\\circ})=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         214.0
        ],
        "ys": [
         574.0,
         590.4
        ]
       },
       "rows": [
        [
         "$6x=198^{\\circ}\\quad \\Rightarrow\\quad x=33^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         254.0
        ],
        "ys": [
         594.4,
         610.8
        ]
       },
       "rows": [
        [
         "$y=180^{\\circ}-(3\\times33^{\\circ}-10^{\\circ})=91^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q14",
  "ctlAt": [
   299.32,
   458
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         548.0
        ],
        "ys": [
         553.6,
         570.0
        ]
       },
       "rows": [
        [
         "$\\angle APT+95^{\\circ}+45^{\\circ}+65^{\\circ}+70^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         405.0
        ],
        "ys": [
         574.0,
         590.4
        ]
       },
       "rows": [
        [
         "$\\angle APT=85^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         332.0,
         451.0
        ],
        "ys": [
         594.4,
         610.8
        ]
       },
       "rows": [
        [
         "$y=180^{\\circ}-85^{\\circ}=95^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q15",
  "ctlAt": [
   35.32,
   656
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         338.0
        ],
        "ys": [
         681.6,
         698.0
        ]
       },
       "rows": [
        [
         "$68^{\\circ}+(2x-18^{\\circ})+(x+33^{\\circ})+40^{\\circ}+60^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         254.0
        ],
        "ys": [
         702.0,
         718.4
        ]
       },
       "rows": [
        [
         "$3x+183^{\\circ}=360^{\\circ}\\quad \\Rightarrow\\quad x=59^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         254.0
        ],
        "ys": [
         722.4,
         738.8
        ]
       },
       "rows": [
        [
         "$2x-18^{\\circ}=100^{\\circ},\\quad x+33^{\\circ}=92^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         255.0
        ],
        "ys": [
         742.8,
         759.2
        ]
       },
       "rows": [
        [
         "$\\text{The largest exterior angle is }100^{\\circ}.$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q16",
  "ctlAt": [
   35.32,
   223
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         209.0
        ],
        "ys": [
         275.2,
         309.2
        ]
       },
       "rows": [
        [
         "$(a)\\quad 180^{\\circ}-\\dfrac{360^{\\circ}}{18}=160^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         307.2,
         447.2
        ],
        "ys": [
         275.2,
         309.2
        ]
       },
       "rows": [
        [
         "$(b)\\quad 180^{\\circ}-\\dfrac{360^{\\circ}}{24}=165^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q17",
  "ctlAt": [
   13.18,
   349
  ],
  "ctlRows": 3,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         264.0
        ],
        "ys": [
         398.4,
         432.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle AFE=180^{\\circ}-\\dfrac{360^{\\circ}}{6}=120^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         294.0
        ],
        "ys": [
         439.2,
         455.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle AFG=360^{\\circ}-120^{\\circ}-90^{\\circ}=150^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q18",
  "ctlAt": [
   35.32,
   494
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         313.0
        ],
        "ys": [
         509.6,
         526.0
        ]
       },
       "rows": [
        [
         "$e=180^{\\circ}-157.5^{\\circ}=22.5^{\\circ}\\quad\\text{(exterior angle)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         156.0
        ],
        "ys": [
         530.0,
         564.0
        ]
       },
       "rows": [
        [
         "$n=\\dfrac{360^{\\circ}}{22.5^{\\circ}}=16$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         326.0
        ],
        "ys": [
         568.0,
         584.4
        ]
       },
       "rows": [
        [
         "$\\text{Yes, a regular 16-sided polygon has this angle.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q19",
  "ctlAt": [
   35.32,
   656
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         292.0
        ],
        "ys": [
         677.6,
         694.0
        ]
       },
       "rows": [
        [
         "$e=180^{\\circ}-115^{\\circ}=65^{\\circ}\\quad\\text{(exterior angle)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         155.0
        ],
        "ys": [
         698.0,
         732.0
        ]
       },
       "rows": [
        [
         "$n=\\dfrac{360^{\\circ}}{65^{\\circ}}=\\dfrac{72}{13}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         344.0
        ],
        "ys": [
         736.0,
         752.4
        ]
       },
       "rows": [
        [
         "$\\text{No, the number of sides must be a whole number.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q20",
  "ctlAt": [
   13.18,
   224
  ],
  "ctlRows": 3,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         223.0
        ],
        "ys": [
         275.2,
         291.6
        ]
       },
       "rows": [
        [
         "$(a)\\quad e=180^{\\circ}-165^{\\circ}=15^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         211.0
        ],
        "ys": [
         304.8,
         338.8
        ]
       },
       "rows": [
        [
         "$(b)\\quad n=\\dfrac{360^{\\circ}}{15^{\\circ}}=24\\text{ sides}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q21",
  "ctlAt": [
   35.32,
   367
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         185.0
        ],
        "ys": [
         418.4,
         452.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad e=\\dfrac{360^{\\circ}}{9}=40^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         456.8,
         473.2
        ]
       },
       "rows": [
        [
         "$(b)\\quad i=180^{\\circ}-40^{\\circ}=140^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q22",
  "ctlAt": [
   35.32,
   512
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         185.0
        ],
        "ys": [
         561.6,
         595.6
        ]
       },
       "rows": [
        [
         "$(a)\\quad e=\\dfrac{360^{\\circ}}{10}=36^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         309.6,
         425.6
        ],
        "ys": [
         561.6,
         595.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad e=\\dfrac{360^{\\circ}}{20}=18^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q23",
  "ctlAt": [
   35.32,
   656
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         201.0
        ],
        "ys": [
         688.8,
         722.8
        ]
       },
       "rows": [
        [
         "$\\dfrac{2}{3}(n-2)\\times180^{\\circ}=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         269.0
        ],
        "ys": [
         726.8,
         743.2
        ]
       },
       "rows": [
        [
         "$(n-2)\\times120^{\\circ}=360^{\\circ}\\quad \\Rightarrow\\quad n=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         155.0
        ],
        "ys": [
         747.2,
         781.2
        ]
       },
       "rows": [
        [
         "$e=\\dfrac{360^{\\circ}}{5}=72^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q24",
  "ctlAt": [
   35.32,
   115
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         330.0
        ],
        "ys": [
         162.4,
         178.8
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle AEC=360^{\\circ}-122^{\\circ}-87^{\\circ}-116^{\\circ}=35^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         341.0
        ],
        "ys": [
         197.6,
         214.0
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle DCE=\\angle AEC=35^{\\circ}\\quad\\text{(alternate angles)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         273.0
        ],
        "ys": [
         218.0,
         234.4
        ]
       },
       "rows": [
        [
         "$CD=DE\\quad \\Rightarrow\\quad \\angle DEC=\\angle DCE$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         244.0
        ],
        "ys": [
         238.4,
         254.8
        ]
       },
       "rows": [
        [
         "$\\angle CDE=180^{\\circ}-2(35^{\\circ})=110^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q25",
  "ctlAt": [
   35.32,
   314
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         297.0
        ],
        "ys": [
         360.8,
         377.2
        ]
       },
       "rows": [
        [
         "$(a)\\quad AB=AF\\quad \\Rightarrow\\quad \\angle ABF=\\angle AFB$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         252.0
        ],
        "ys": [
         381.2,
         397.6
        ]
       },
       "rows": [
        [
         "$\\angle ABF=(180^{\\circ}-78^{\\circ})\\div2=51^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         219.0
        ],
        "ys": [
         401.6,
         418.0
        ]
       },
       "rows": [
        [
         "$\\angle ABC=69^{\\circ}+51^{\\circ}=120^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         306.0
        ],
        "ys": [
         422.0,
         438.4
        ]
       },
       "rows": [
        [
         "$\\angle BCD=180^{\\circ}-120^{\\circ}=60^{\\circ}\\quad (BA\\parallel CD)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         247.0
        ],
        "ys": [
         452.8,
         469.2
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle AFE=90^{\\circ}+51^{\\circ}=141^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         425.0
        ],
        "ys": [
         473.2,
         489.6
        ]
       },
       "rows": [
        [
         "$\\text{Reflex }\\angle DEF=720^{\\circ}-(120^{\\circ}+60^{\\circ}+88^{\\circ}+141^{\\circ}+78^{\\circ})=233^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q26",
  "ctlAt": [
   13.18,
   548
  ],
  "ctlRows": 2,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         253.0
        ],
        "ys": [
         557.6,
         574.0
        ]
       },
       "rows": [
        [
         "$(n-2)\\times180^{\\circ}=2(8-2)\\times180^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         213.0
        ],
        "ys": [
         578.0,
         594.4
        ]
       },
       "rows": [
        [
         "$n-2=12\\quad \\Rightarrow\\quad n=14$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q27",
  "ctlAt": [
   35.32,
   648
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         219.0
        ],
        "ys": [
         701.6,
         735.6
        ]
       },
       "rows": [
        [
         "$(a)\\quad n-2=\\dfrac{3}{7}(9-2)=3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         100.0
        ],
        "ys": [
         739.6,
         756.0
        ]
       },
       "rows": [
        [
         "$n=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         288.8,
         431.8
        ],
        "ys": [
         701.6,
         735.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad i=\\dfrac{3\\times180^{\\circ}}{5}=108^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q28",
  "ctlAt": [
   35.32,
   95
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         264.0
        ],
        "ys": [
         108.8,
         125.2
        ]
       },
       "rows": [
        [
         "$\\angle B=160^{\\circ}-x,\\quad \\angle C=160^{\\circ}-2x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         271.0
        ],
        "ys": [
         129.2,
         145.6
        ]
       },
       "rows": [
        [
         "$\\angle D=160^{\\circ}-3x,\\quad \\angle E=160^{\\circ}-4x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         259.0
        ],
        "ys": [
         149.6,
         166.0
        ]
       },
       "rows": [
        [
         "$5(160^{\\circ})-(1+2+3+4)x=540^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         170.0,
         186.4
        ]
       },
       "rows": [
        [
         "$10x=260^{\\circ}\\quad \\Rightarrow\\quad x=26^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q29",
  "ctlAt": [
   35.32,
   275
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         229.0
        ],
        "ys": [
         291.2,
         307.6
        ]
       },
       "rows": [
        [
         "$\\angle DCH=180^{\\circ}-112^{\\circ}=68^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         225.0
        ],
        "ys": [
         311.6,
         328.0
        ]
       },
       "rows": [
        [
         "$\\angle BFE=180^{\\circ}-126^{\\circ}=54^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         247.0
        ],
        "ys": [
         332.0,
         348.4
        ]
       },
       "rows": [
        [
         "$BE=BF\\quad \\Rightarrow\\quad \\angle BEF=54^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         359.0
        ],
        "ys": [
         352.4,
         368.8
        ]
       },
       "rows": [
        [
         "$x+54^{\\circ}+54^{\\circ}+68^{\\circ}+68^{\\circ}=360^{\\circ}\\quad\\text{(exterior angles)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         201.0
        ],
        "ys": [
         372.8,
         389.2
        ]
       },
       "rows": [
        [
         "$x=360^{\\circ}-244^{\\circ}=116^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q30",
  "ctlAt": [
   35.32,
   493
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         231.0
        ],
        "ys": [
         535.2,
         569.2
        ]
       },
       "rows": [
        [
         "$(a)\\quad i=180^{\\circ}-\\dfrac{360^{\\circ}}{6}=120^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         327.0
        ],
        "ys": [
         588.8,
         605.2
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\mathrm{(i)}\\quad EF=ED\\quad \\Rightarrow\\quad \\angle EFD=\\angle EDF$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         260.0
        ],
        "ys": [
         609.2,
         625.6
        ]
       },
       "rows": [
        [
         "$\\angle EDF=(180^{\\circ}-120^{\\circ})\\div2=30^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         335.0
        ],
        "ys": [
         659.2,
         675.6
        ]
       },
       "rows": [
        [
         "$\\mathrm{(ii)}\\quad \\angle DCF=180^{\\circ}-120^{\\circ}=60^{\\circ}\\quad (CF\\parallel DE)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         219.0
        ],
        "ys": [
         679.6,
         696.0
        ]
       },
       "rows": [
        [
         "$\\angle BCF=120^{\\circ}-60^{\\circ}=60^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q31",
  "ctlAt": [
   35.32,
   97
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         267.0
        ],
        "ys": [
         170.4,
         204.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle CDE=180^{\\circ}-\\dfrac{360^{\\circ}}{6}=120^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         206.0
        ],
        "ys": [
         208.4,
         224.8
        ]
       },
       "rows": [
        [
         "$\\angle CDH=90^{\\circ}\\quad\\text{(square)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         269.0
        ],
        "ys": [
         228.8,
         245.2
        ]
       },
       "rows": [
        [
         "$\\angle HDE=360^{\\circ}-120^{\\circ}-90^{\\circ}=150^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         441.0
        ],
        "ys": [
         267.2,
         283.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\mathrm{(i)}\\quad DH=CD\\text{ in the square, and }CD=DE\\text{ in the hexagon.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         191.0
        ],
        "ys": [
         287.6,
         304.0
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad DH=DE.\\quad \\text{Yes.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         287.0
        ],
        "ys": [
         333.6,
         350.0
        ]
       },
       "rows": [
        [
         "$\\mathrm{(ii)}\\quad \\angle DHE=\\angle DEH\\quad\\text{(base angles)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         262.0
        ],
        "ys": [
         354.0,
         370.4
        ]
       },
       "rows": [
        [
         "$\\angle DHE=(180^{\\circ}-150^{\\circ})\\div2=15^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q32",
  "ctlAt": [
   35.32,
   439
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         266.0
        ],
        "ys": [
         497.6,
         531.6
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle BAF=180^{\\circ}-\\dfrac{360^{\\circ}}{6}=120^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         267.0
        ],
        "ys": [
         535.6,
         552.0
        ]
       },
       "rows": [
        [
         "$AB=AF\\quad \\Rightarrow\\quad \\angle ABF=\\angle AFB$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         258.0
        ],
        "ys": [
         556.0,
         572.4
        ]
       },
       "rows": [
        [
         "$\\angle ABF=(180^{\\circ}-120^{\\circ})\\div2=30^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         338.0
        ],
        "ys": [
         601.6,
         618.0
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle CBD=30^{\\circ}\\quad\\text{(similarly in triangle BCD)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         254.0
        ],
        "ys": [
         622.0,
         638.4
        ]
       },
       "rows": [
        [
         "$\\angle FBD=120^{\\circ}-30^{\\circ}-30^{\\circ}=60^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         289.0
        ],
        "ys": [
         642.4,
         658.8
        ]
       },
       "rows": [
        [
         "$\\text{By symmetry, }\\angle BDF=\\angle BFD=60^{\\circ}.$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         218.0
        ],
        "ys": [
         662.8,
         679.2
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle BDF\\text{ is equilateral.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q33",
  "ctlAt": [
   35.32,
   95
  ],
  "ctlRows": 6,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         326.0
        ],
        "ys": [
         124.0,
         140.4
        ]
       },
       "rows": [
        [
         "$\\text{Let }e\\text{ be the exterior angle. Then }i=3e+20^{\\circ}.$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         189.0
        ],
        "ys": [
         144.4,
         160.8
        ]
       },
       "rows": [
        [
         "$e+(3e+20^{\\circ})=180^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         211.0
        ],
        "ys": [
         164.8,
         181.2
        ]
       },
       "rows": [
        [
         "$4e=160^{\\circ}\\quad \\Rightarrow\\quad e=40^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         176.0
        ],
        "ys": [
         185.2,
         219.2
        ]
       },
       "rows": [
        [
         "$n=\\dfrac{360^{\\circ}}{40^{\\circ}}=9\\text{ sides}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q34",
  "ctlAt": [
   35.32,
   311
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         231.0
        ],
        "ys": [
         382.4,
         416.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad i=180^{\\circ}-\\dfrac{360^{\\circ}}{5}=108^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         297.0
        ],
        "ys": [
         420.4,
         436.8
        ]
       },
       "rows": [
        [
         "$CD=DE\\quad \\Rightarrow\\quad \\angle DCE=\\angle DEC=x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         227.0
        ],
        "ys": [
         440.8,
         457.2
        ]
       },
       "rows": [
        [
         "$x=(180^{\\circ}-108^{\\circ})\\div2=36^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         250.0
        ],
        "ys": [
         461.2,
         477.6
        ]
       },
       "rows": [
        [
         "$BC=CD\\quad \\Rightarrow\\quad \\angle CDB=36^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         187.0
        ],
        "ys": [
         481.6,
         498.0
        ]
       },
       "rows": [
        [
         "$y=108^{\\circ}-36^{\\circ}=72^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         309.0
        ],
        "ys": [
         502.0,
         518.4
        ]
       },
       "rows": [
        [
         "$z=x+y=108^{\\circ}\\quad\\text{(exterior angle of DEF)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         274.0
        ],
        "ys": [
         559.2,
         575.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\mathrm{(i)}\\quad \\angle AEF=108^{\\circ}-36^{\\circ}=72^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         310.0
        ],
        "ys": [
         613.6,
         630.0
        ]
       },
       "rows": [
        [
         "$\\mathrm{(ii)}\\quad \\angle AEF+\\angle BFE=72^{\\circ}+108^{\\circ}=180^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         343.0
        ],
        "ys": [
         634.0,
         650.4
        ]
       },
       "rows": [
        [
         "$\\text{The same-side interior angles are supplementary.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         183.0
        ],
        "ys": [
         654.4,
         670.8
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad AE\\parallel BF.\\quad \\text{Yes.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q35",
  "ctlAt": [
   35.32,
   97
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         262.0
        ],
        "ys": [
         132.0,
         148.4
        ]
       },
       "rows": [
        [
         "$\\angle BAD=\\angle CDA=90^{\\circ}\\quad\\text{(square)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         261.0
        ],
        "ys": [
         152.4,
         168.8
        ]
       },
       "rows": [
        [
         "$\\angle DAE=\\angle ADE=\\angle AED=60^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         172.8,
         189.2
        ]
       },
       "rows": [
        [
         "$\\angle BAE=90^{\\circ}+60^{\\circ}=150^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         221.0
        ],
        "ys": [
         229.6,
         246.0
        ]
       },
       "rows": [
        [
         "$\\angle CDE=90^{\\circ}+60^{\\circ}=150^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         273.0
        ],
        "ys": [
         250.0,
         266.4
        ]
       },
       "rows": [
        [
         "$CD=DE\\quad \\Rightarrow\\quad \\angle DCE=\\angle DEC$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         260.0
        ],
        "ys": [
         270.4,
         286.8
        ]
       },
       "rows": [
        [
         "$\\angle DEC=(180^{\\circ}-150^{\\circ})\\div2=15^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         216.0
        ],
        "ys": [
         290.8,
         307.2
        ]
       },
       "rows": [
        [
         "$\\angle AEM=60^{\\circ}-15^{\\circ}=45^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         272.0
        ],
        "ys": [
         355.2,
         371.6
        ]
       },
       "rows": [
        [
         "$AB=AD\\quad \\Rightarrow\\quad \\angle ABD=\\angle ADB$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         256.0
        ],
        "ys": [
         375.6,
         392.0
        ]
       },
       "rows": [
        [
         "$\\angle ABM=(180^{\\circ}-90^{\\circ})\\div2=45^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         326.0
        ],
        "ys": [
         439.2,
         455.6
        ]
       },
       "rows": [
        [
         "$\\angle BME=360^{\\circ}-\\angle BAE-\\angle ABM-\\angle AEM$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         304.0
        ],
        "ys": [
         459.6,
         476.0
        ]
       },
       "rows": [
        [
         "$\\angle BME=360^{\\circ}-150^{\\circ}-45^{\\circ}-45^{\\circ}=120^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q36",
  "ctlAt": [
   35.32,
   98
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         264.0
        ],
        "ys": [
         162.4,
         196.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle EFG=180^{\\circ}-\\dfrac{360^{\\circ}}{8}=135^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         291.0
        ],
        "ys": [
         235.2,
         251.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad FG=FE\\quad \\Rightarrow\\quad \\angle FGE=\\angle FEG$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         267.0
        ],
        "ys": [
         255.6,
         272.0
        ]
       },
       "rows": [
        [
         "$\\angle FEG=(180^{\\circ}-135^{\\circ})\\div2=22.5^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         247.0
        ],
        "ys": [
         276.0,
         292.4
        ]
       },
       "rows": [
        [
         "$\\angle DEG=135^{\\circ}-22.5^{\\circ}=112.5^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         249.0
        ],
        "ys": [
         351.2,
         367.6
        ]
       },
       "rows": [
        [
         "$(c)\\quad GC\\text{ is an axis of symmetry.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         220.0
        ],
        "ys": [
         371.6,
         388.0
        ]
       },
       "rows": [
        [
         "$\\angle HGC=135^{\\circ}\\div2=67.5^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         276.0
        ],
        "ys": [
         392.0,
         408.4
        ]
       },
       "rows": [
        [
         "$HA=HG\\quad \\Rightarrow\\quad \\angle HGA=\\angle HAG$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         270.0
        ],
        "ys": [
         412.4,
         428.8
        ]
       },
       "rows": [
        [
         "$\\angle HGA=(180^{\\circ}-135^{\\circ})\\div2=22.5^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         233.0
        ],
        "ys": [
         432.8,
         449.2
        ]
       },
       "rows": [
        [
         "$\\angle AGC=67.5^{\\circ}-22.5^{\\circ}=45^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q37",
  "ctlAt": [
   35.32,
   95
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         323.0
        ],
        "ys": [
         108.8,
         125.2
        ]
       },
       "rows": [
        [
         "$\\text{Join }CD.\\quad \\angle FHD=f+g\\quad\\text{(exterior angle)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         276.0
        ],
        "ys": [
         129.2,
         145.6
        ]
       },
       "rows": [
        [
         "$\\angle HCD+\\angle CDH=\\angle FHD=f+g$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         194.0
        ],
        "ys": [
         149.6,
         166.0
        ]
       },
       "rows": [
        [
         "$\\text{In pentagon }ABCDE,$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         342.0
        ],
        "ys": [
         170.0,
         186.4
        ]
       },
       "rows": [
        [
         "$a+b+(c+\\angle HCD)+(d+\\angle CDH)+e=540^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         271.0
        ],
        "ys": [
         190.4,
         206.8
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad a+b+c+d+e+f+g=540^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q38",
  "ctlAt": [
   35.32,
   314
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         295.0
        ],
        "ys": [
         332.8,
         349.2
        ]
       },
       "rows": [
        [
         "$\\angle OST=c+d\\quad\\text{(exterior angle of OUS)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         303.0
        ],
        "ys": [
         353.2,
         369.6
        ]
       },
       "rows": [
        [
         "$\\angle MNS=e+f\\quad\\text{(exterior angle of NQR)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         204.0
        ],
        "ys": [
         373.6,
         390.0
        ]
       },
       "rows": [
        [
         "$\\text{In quadrilateral }MNST,$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         249.0
        ],
        "ys": [
         394.0,
         410.4
        ]
       },
       "rows": [
        [
         "$a+b+\\angle MNS+\\angle NST=360^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         249.0
        ],
        "ys": [
         414.4,
         430.8
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad a+b+c+d+e+f=360^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q39",
  "ctlAt": [
   35.32,
   527
  ],
  "ctlRows": 4,
  "ctlScale": 0.82,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         276.0
        ],
        "ys": [
         544.8,
         561.2
        ]
       },
       "rows": [
        [
         "$\\text{Let }P\\text{ be the crossing above the base.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         253.0
        ],
        "ys": [
         565.2,
         581.6
        ]
       },
       "rows": [
        [
         "$\\text{Let }Q\\text{ be the crossing to its right.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         247.0
        ],
        "ys": [
         585.6,
         602.0
        ]
       },
       "rows": [
        [
         "$\\text{The exterior angle at }Q\\text{ is }a+e.$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         255.0
        ],
        "ys": [
         606.0,
         622.4
        ]
       },
       "rows": [
        [
         "$\\text{The lower angle at }P\\text{ is }a+e+b.$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         326.0
        ],
        "ys": [
         626.4,
         642.8
        ]
       },
       "rows": [
        [
         "$(a+e+b)+d+c=180^{\\circ}\\quad\\text{(bottom triangle)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         68.0,
         225.0
        ],
        "ys": [
         646.8,
         663.2
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad a+b+c+d+e=180^{\\circ}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
