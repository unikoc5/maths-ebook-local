const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   30,
   403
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
         180.0
        ],
        "ys": [
         506.4,
         522.8
        ]
       },
       "rows": [
        [
         "$AB=AC=7\\quad \\mathrm{cm}$"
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
         526.8,
         543.2
        ]
       },
       "rows": [
        [
         "$x=\\angle ACB=56^{\\circ}\\quad\\text{(base angles)}$"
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
   403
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
         479.0
        ],
        "ys": [
         492.0,
         508.4
        ]
       },
       "rows": [
        [
         "$BA=BC\\quad \\Rightarrow\\quad z=56^{\\circ}$"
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
         468.0
        ],
        "ys": [
         512.4,
         528.8
        ]
       },
       "rows": [
        [
         "$y=180^{\\circ}-2(56^{\\circ})=68^{\\circ}$"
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
   565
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
         236.0
        ],
        "ys": [
         680.0,
         696.4
        ]
       },
       "rows": [
        [
         "$BC=AC\\quad \\Rightarrow\\quad \\angle ABC=x$"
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
         241.0
        ],
        "ys": [
         700.4,
         716.8
        ]
       },
       "rows": [
        [
         "$x+x=130^{\\circ}\\quad\\text{(exterior angle)}$"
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
         720.8,
         737.2
        ]
       },
       "rows": [
        [
         "$2x=130^{\\circ}\\quad \\Rightarrow\\quad x=65^{\\circ}$"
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
   565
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
         490.0
        ],
        "ys": [
         654.4,
         670.8
        ]
       },
       "rows": [
        [
         "$\\angle ACB=180^{\\circ}-126^{\\circ}=54^{\\circ}$"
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
         511.0
        ],
        "ys": [
         674.8,
         691.2
        ]
       },
       "rows": [
        [
         "$AB=AC\\quad \\Rightarrow\\quad \\angle ABC=54^{\\circ}$"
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
         468.0
        ],
        "ys": [
         695.2,
         711.6
        ]
       },
       "rows": [
        [
         "$x=180^{\\circ}-2(54^{\\circ})=72^{\\circ}$"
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
         236.0
        ],
        "ys": [
         104.8,
         121.2
        ]
       },
       "rows": [
        [
         "$CA=CB\\quad \\Rightarrow\\quad \\angle CAB=y$"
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
         224.0
        ],
        "ys": [
         125.2,
         141.6
        ]
       },
       "rows": [
        [
         "$2y=140^{\\circ}\\quad\\text{(exterior angle)}$"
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
         145.6,
         162.0
        ]
       },
       "rows": [
        [
         "$y=70^{\\circ},\\quad  z=180^{\\circ}-70^{\\circ}=110^{\\circ}$"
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
   35.32,
   239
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
         250.0
        ],
        "ys": [
         251.2,
         267.6
        ]
       },
       "rows": [
        [
         "$AB=AD\\quad \\Rightarrow\\quad \\angle ADB=58^{\\circ}$"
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
         245.0
        ],
        "ys": [
         271.6,
         288.0
        ]
       },
       "rows": [
        [
         "$y+25^{\\circ}=58^{\\circ}\\quad\\text{(exterior angle)}$"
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
         292.0,
         308.4
        ]
       },
       "rows": [
        [
         "$y=33^{\\circ}$"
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
   365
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
         250.0
        ],
        "ys": [
         377.6,
         394.0
        ]
       },
       "rows": [
        [
         "$AB=AD\\quad \\Rightarrow\\quad \\angle ADB=44^{\\circ}$"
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
         398.0,
         414.4
        ]
       },
       "rows": [
        [
         "$a+65^{\\circ}+44^{\\circ}+44^{\\circ}=180^{\\circ}$"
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
         418.4,
         434.8
        ]
       },
       "rows": [
        [
         "$a=27^{\\circ}$"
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
   35.32,
   509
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
         247.0
        ],
        "ys": [
         517.6,
         534.0
        ]
       },
       "rows": [
        [
         "$AB=AC\\quad \\Rightarrow\\quad \\angle ABC=52^{\\circ}$"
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
         278.0
        ],
        "ys": [
         538.0,
         554.4
        ]
       },
       "rows": [
        [
         "$\\angle CBD+52^{\\circ}=59^{\\circ}\\quad\\text{(exterior angle)}$"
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
         138.0
        ],
        "ys": [
         558.4,
         574.8
        ]
       },
       "rows": [
        [
         "$\\angle CBD=7^{\\circ}$"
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
         208.0
        ],
        "ys": [
         578.8,
         595.2
        ]
       },
       "rows": [
        [
         "$\\angle ABD=52^{\\circ}-7^{\\circ}=45^{\\circ}$"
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
         253.0
        ],
        "ys": [
         681.6,
         698.0
        ]
       },
       "rows": [
        [
         "$\\angle ACB=180^{\\circ}-90^{\\circ}-48^{\\circ}=42^{\\circ}$"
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
         251.0
        ],
        "ys": [
         702.0,
         718.4
        ]
       },
       "rows": [
        [
         "$BD=CD\\quad \\Rightarrow\\quad \\angle DBC=42^{\\circ}$"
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
         290.0
        ],
        "ys": [
         722.4,
         738.8
        ]
       },
       "rows": [
        [
         "$x=\\angle DBC+\\angle DCB\\quad\\text{(exterior angle)}$"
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
         181.0
        ],
        "ys": [
         742.8,
         759.2
        ]
       },
       "rows": [
        [
         "$x=42^{\\circ}+42^{\\circ}=84^{\\circ}$"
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
   242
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
         342.0
        ],
        "ys": [
         253.6,
         270.0
        ]
       },
       "rows": [
        [
         "$AB=BC=CA\\quad \\Rightarrow\\quad \\angle BAC=\\angle ABC=60^{\\circ}$"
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
         207.0
        ],
        "ys": [
         274.0,
         290.4
        ]
       },
       "rows": [
        [
         "$2x=60^{\\circ}\\quad \\Rightarrow\\quad x=30^{\\circ}$"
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
         294.4,
         310.8
        ]
       },
       "rows": [
        [
         "$3y=60^{\\circ}\\quad \\Rightarrow\\quad y=20^{\\circ}$"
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
         314.8,
         331.2
        ]
       },
       "rows": [
        [
         "$AC=BC=7\\quad \\mathrm{cm}\\quad \\Rightarrow\\quad z=7$"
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
   13.18,
   400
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
         274.0
        ],
        "ys": [
         416.0,
         432.4
        ]
       },
       "rows": [
        [
         "$\\angle ACD=60^{\\circ}\\quad\\text{(equilateral triangle)}$"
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
         245.0
        ],
        "ys": [
         436.4,
         452.8
        ]
       },
       "rows": [
        [
         "$x+34^{\\circ}=60^{\\circ}\\quad\\text{(exterior angle)}$"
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
         456.8,
         473.2
        ]
       },
       "rows": [
        [
         "$x=26^{\\circ}$"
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
   35.32,
   547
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
         331.0
        ],
        "ys": [
         559.2,
         575.6
        ]
       },
       "rows": [
        [
         "$\\angle ABC=\\angle DBC=60^{\\circ}\\quad\\text{(equilateral triangle)}$"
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
         186.0
        ],
        "ys": [
         579.6,
         596.0
        ]
       },
       "rows": [
        [
         "$x+60^{\\circ}+90^{\\circ}=180^{\\circ}$"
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
         600.0,
         616.4
        ]
       },
       "rows": [
        [
         "$x=30^{\\circ}$"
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
   688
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
         698.4,
         714.8
        ]
       },
       "rows": [
        [
         "$\\angle BAC=\\angle ABC=60^{\\circ}\\quad\\text{(equilateral triangle)}$"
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
         230.0
        ],
        "ys": [
         718.8,
         735.2
        ]
       },
       "rows": [
        [
         "$x+2x=60^{\\circ}\\quad \\Rightarrow\\quad x=20^{\\circ}$"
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
         739.2,
         755.6
        ]
       },
       "rows": [
        [
         "$y=x+60^{\\circ}=80^{\\circ}\\quad\\text{(exterior angle)}$"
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
   30,
   259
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
         340.8,
         357.2
        ]
       },
       "rows": [
        [
         "$x+51^{\\circ}=102^{\\circ}\\quad\\text{(exterior angle)}$"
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
         257.0
        ],
        "ys": [
         361.2,
         377.6
        ]
       },
       "rows": [
        [
         "$x=51^{\\circ}\\quad \\Rightarrow\\quad \\angle BCD=\\angle BDC$"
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
         381.6,
         398.0
        ]
       },
       "rows": [
        [
         "$BD=BC\\quad \\Rightarrow\\quad y=8$"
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
   299.32,
   259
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
         533.0
        ],
        "ys": [
         340.8,
         357.2
        ]
       },
       "rows": [
        [
         "$\\angle BAC=\\angle BCA\\quad \\Rightarrow\\quad BC=BA$"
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
         361.2,
         377.6
        ]
       },
       "rows": [
        [
         "$x=3\\quad \\Rightarrow\\quad AB=BC=CA$"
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
         504.0
        ],
        "ys": [
         381.6,
         398.0
        ]
       },
       "rows": [
        [
         "$y=60^{\\circ}\\quad\\text{(equilateral triangle)}$"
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
   29,
   476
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
         254.0
        ],
        "ys": [
         546.4,
         562.8
        ]
       },
       "rows": [
        [
         "$\\angle BAC=180^{\\circ}-40^{\\circ}-70^{\\circ}=70^{\\circ}$"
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
         566.8,
         583.2
        ]
       },
       "rows": [
        [
         "$\\angle BAC=\\angle BCA\\quad \\Rightarrow\\quad BA=BC$"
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
         203.0
        ],
        "ys": [
         587.2,
         603.6
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle ABC\\text{ is isosceles.}$"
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
   285,
   476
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
         483.0
        ],
        "ys": [
         566.4,
         582.8
        ]
       },
       "rows": [
        [
         "$\\angle BCA=105^{\\circ}-50^{\\circ}=55^{\\circ}$"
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
         545.0
        ],
        "ys": [
         586.8,
         603.2
        ]
       },
       "rows": [
        [
         "$\\angle ABC=75^{\\circ}\\quad \\Rightarrow\\quad \\text{all different. No.}$"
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
   655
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
         268.0
        ],
        "ys": [
         737.6,
         754.0
        ]
       },
       "rows": [
        [
         "$CA=CB\\quad \\Rightarrow\\quad \\angle CAB=\\angle CBA$"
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
         758.0,
         774.4
        ]
       },
       "rows": [
        [
         "$\\angle CAB=(180^{\\circ}-60^{\\circ})\\div2=60^{\\circ}$"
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
         226.0
        ],
        "ys": [
         778.4,
         794.8
        ]
       },
       "rows": [
        [
         "$\\text{Yes, all three angles are }60^{\\circ}.$"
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
   299.32,
   655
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
         332.0,
         521.0
        ],
        "ys": [
         724.8,
         741.2
        ]
       },
       "rows": [
        [
         "$2\\angle CAB=122^{\\circ}\\quad\\text{(exterior angle)}$"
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
         464.0
        ],
        "ys": [
         745.2,
         761.6
        ]
       },
       "rows": [
        [
         "$\\angle CAB=\\angle CBA=61^{\\circ}$"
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
         519.0
        ],
        "ys": [
         765.6,
         782.0
        ]
       },
       "rows": [
        [
         "$\\angle ACB=58^{\\circ}\\ne60^{\\circ}\\quad \\Rightarrow\\quad \\text{No.}$"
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
         252.0
        ],
        "ys": [
         121.6,
         138.0
        ]
       },
       "rows": [
        [
         "$\\angle PQR=180^{\\circ}-90^{\\circ}-30^{\\circ}=60^{\\circ}$"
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
         300.0
        ],
        "ys": [
         142.0,
         158.4
        ]
       },
       "rows": [
        [
         "$\\angle SQR=60^{\\circ}\\div2=30^{\\circ}\\quad\\text{(angle bisector)}$"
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
         162.4,
         178.8
        ]
       },
       "rows": [
        [
         "$\\angle SQR=\\angle SRQ\\quad \\Rightarrow\\quad SQ=SR$"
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
         202.0
        ],
        "ys": [
         182.8,
         199.2
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle QRS\\text{ is isosceles.}$"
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
   239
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
         311.0
        ],
        "ys": [
         269.6,
         286.0
        ]
       },
       "rows": [
        [
         "$\\angle PRQ=15^{\\circ}+42^{\\circ}=57^{\\circ}\\quad\\text{(exterior angle)}$"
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
         290.0,
         306.4
        ]
       },
       "rows": [
        [
         "$\\angle PQR=180^{\\circ}-66^{\\circ}-57^{\\circ}=57^{\\circ}$"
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
         310.4,
         326.8
        ]
       },
       "rows": [
        [
         "$\\angle PQR=\\angle PRQ\\quad \\Rightarrow\\quad PQ=PR$"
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
         330.8,
         347.2
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle PQR\\text{ is isosceles.}$"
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
   419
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
         350.0
        ],
        "ys": [
         465.6,
         482.0
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle ADC=84^{\\circ}+32^{\\circ}=116^{\\circ}\\quad\\text{(exterior angle)}$"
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
         499.2,
         515.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad DA=DC\\quad \\Rightarrow\\quad \\angle DAC=\\angle ACD$"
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
         519.6,
         536.0
        ]
       },
       "rows": [
        [
         "$\\angle ACD=(180^{\\circ}-116^{\\circ})\\div2=32^{\\circ}$"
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
         268.0
        ],
        "ys": [
         540.0,
         556.4
        ]
       },
       "rows": [
        [
         "$\\angle ABC=\\angle ACB\\quad \\Rightarrow\\quad AB=AC$"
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
         203.0
        ],
        "ys": [
         560.4,
         576.8
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle ABC\\text{ is isosceles.}$"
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
   637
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
         314.0
        ],
        "ys": [
         653.6,
         670.0
        ]
       },
       "rows": [
        [
         "$\\angle CBD=30^{\\circ}+30^{\\circ}=60^{\\circ}\\quad\\text{(exterior angle)}$"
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
         674.0,
         690.4
        ]
       },
       "rows": [
        [
         "$BC=BD\\quad \\Rightarrow\\quad \\angle BCD=\\angle BDC$"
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
         694.4,
         710.8
        ]
       },
       "rows": [
        [
         "$\\angle BCD=(180^{\\circ}-60^{\\circ})\\div2=60^{\\circ}$"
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
         238.0
        ],
        "ys": [
         714.8,
         731.2
        ]
       },
       "rows": [
        [
         "$\\text{Yes, all three angles equal }60^{\\circ}.$"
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
         247.0
        ],
        "ys": [
         130.4,
         146.8
        ]
       },
       "rows": [
        [
         "$AB=AC\\quad \\Rightarrow\\quad \\angle ABC=68^{\\circ}$"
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
         150.8,
         167.2
        ]
       },
       "rows": [
        [
         "$BC=BD\\quad \\Rightarrow\\quad \\angle BDC=\\angle BCD=68^{\\circ}$"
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
         237.0
        ],
        "ys": [
         171.2,
         187.6
        ]
       },
       "rows": [
        [
         "$\\angle CBD=180^{\\circ}-2(68^{\\circ})=44^{\\circ}$"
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
         191.6,
         208.0
        ]
       },
       "rows": [
        [
         "$x=\\angle ABC-\\angle CBD$"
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
         181.0
        ],
        "ys": [
         212.0,
         228.4
        ]
       },
       "rows": [
        [
         "$x=68^{\\circ}-44^{\\circ}=24^{\\circ}$"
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
   349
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
         257.0
        ],
        "ys": [
         367.2,
         383.6
        ]
       },
       "rows": [
        [
         "$\\angle ADB=38^{\\circ}\\quad\\text{(alternate angles)}$"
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
         387.6,
         404.0
        ]
       },
       "rows": [
        [
         "$AB=BD\\quad \\Rightarrow\\quad \\angle BAD=38^{\\circ}$"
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
         314.0
        ],
        "ys": [
         408.0,
         424.4
        ]
       },
       "rows": [
        [
         "$\\angle DBC=38^{\\circ}+38^{\\circ}=76^{\\circ}\\quad\\text{(exterior angle)}$"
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
         428.4,
         444.8
        ]
       },
       "rows": [
        [
         "$BD=BC\\quad \\Rightarrow\\quad \\angle BDC=\\angle BCD$"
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
         448.8,
         465.2
        ]
       },
       "rows": [
        [
         "$\\angle BCD=(180^{\\circ}-76^{\\circ})\\div2=52^{\\circ}$"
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
   35.32,
   563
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
         257.0
        ],
        "ys": [
         581.6,
         598.0
        ]
       },
       "rows": [
        [
         "$\\angle BAD=55^{\\circ}\\quad\\text{(alternate angles)}$"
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
         602.0,
         618.4
        ]
       },
       "rows": [
        [
         "$\\angle CAD=55^{\\circ}-23^{\\circ}=32^{\\circ}$"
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
         622.4,
         638.8
        ]
       },
       "rows": [
        [
         "$AC=AD\\quad \\Rightarrow\\quad \\angle ACD=\\angle ADC$"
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
         642.8,
         659.2
        ]
       },
       "rows": [
        [
         "$\\angle ACD=(180^{\\circ}-32^{\\circ})\\div2=74^{\\circ}$"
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
         245.0
        ],
        "ys": [
         663.2,
         679.6
        ]
       },
       "rows": [
        [
         "$x+23^{\\circ}=74^{\\circ}\\quad\\text{(exterior angle)}$"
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
         683.6,
         700.0
        ]
       },
       "rows": [
        [
         "$x=51^{\\circ}$"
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
         247.0
        ],
        "ys": [
         111.2,
         127.6
        ]
       },
       "rows": [
        [
         "$AB=AC\\quad \\Rightarrow\\quad \\angle ACB=65^{\\circ}$"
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
         283.0
        ],
        "ys": [
         131.6,
         148.0
        ]
       },
       "rows": [
        [
         "$AE\\perp BC\\quad \\Rightarrow\\quad b=90^{\\circ}-65^{\\circ}=25^{\\circ}$"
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
         288.0
        ],
        "ys": [
         152.0,
         168.4
        ]
       },
       "rows": [
        [
         "$AC=AD=CD\\quad \\Rightarrow\\quad \\angle ACD=60^{\\circ}$"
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
         275.0
        ],
        "ys": [
         172.4,
         188.8
        ]
       },
       "rows": [
        [
         "$65^{\\circ}+60^{\\circ}+c=180^{\\circ}\\quad\\text{(straight line)}$"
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
         110.0
        ],
        "ys": [
         192.8,
         209.2
        ]
       },
       "rows": [
        [
         "$c=55^{\\circ}$"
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
   296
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
         311.2,
         327.6
        ]
       },
       "rows": [
        [
         "$\\text{Use the diagram. Points }E,F\\text{ are absent.}$"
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
         331.6,
         348.0
        ]
       },
       "rows": [
        [
         "$\\angle BAD=90^{\\circ}\\quad \\Rightarrow\\quad \\angle CAD=90^{\\circ}-2x$"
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
         234.0
        ],
        "ys": [
         352.0,
         368.4
        ]
       },
       "rows": [
        [
         "$\\angle ADC=360^{\\circ}-240^{\\circ}=120^{\\circ}$"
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
         372.4,
         388.8
        ]
       },
       "rows": [
        [
         "$(90^{\\circ}-2x)+x+120^{\\circ}=180^{\\circ}$"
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
         234.0
        ],
        "ys": [
         392.8,
         409.2
        ]
       },
       "rows": [
        [
         "$x=30^{\\circ}\\quad \\Rightarrow\\quad \\angle CAD=30^{\\circ}$"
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
         278.0
        ],
        "ys": [
         413.2,
         429.6
        ]
       },
       "rows": [
        [
         "$AB=AC\\quad \\Rightarrow\\quad 2y+2(30^{\\circ})=180^{\\circ}$"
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
         433.6,
         450.0
        ]
       },
       "rows": [
        [
         "$y=60^{\\circ}$"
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
         454.0,
         470.4
        ]
       },
       "rows": [
        [
         "$\\angle ACD=\\angle CAD\\quad \\Rightarrow\\quad DC=DA=4\\quad \\mathrm{cm}$"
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
         99.0
        ],
        "ys": [
         474.4,
         490.8
        ]
       },
       "rows": [
        [
         "$z=4$"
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
   566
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
         285.0
        ],
        "ys": [
         636.8,
         653.2
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle EBC=25^{\\circ}\\quad\\text{(alternate angles)}$"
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
         313.0
        ],
        "ys": [
         657.2,
         673.6
        ]
       },
       "rows": [
        [
         "$\\angle BEA=25^{\\circ}+38^{\\circ}=63^{\\circ}\\quad\\text{(exterior angle)}$"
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
         305.0
        ],
        "ys": [
         677.6,
         694.0
        ]
       },
       "rows": [
        [
         "$AB=BE\\quad \\Rightarrow\\quad \\angle BAE=\\angle BEA=63^{\\circ}$"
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
         282.0
        ],
        "ys": [
         716.8,
         733.2
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle ABC=180^{\\circ}-63^{\\circ}-38^{\\circ}=79^{\\circ}$"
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
         737.2,
         753.6
        ]
       },
       "rows": [
        [
         "$\\text{No, the angles }63^{\\circ},79^{\\circ},38^{\\circ}\\text{ are all different.}$"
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
         302.0
        ],
        "ys": [
         179.2,
         195.6
        ]
       },
       "rows": [
        [
         "$(a)\\quad AD=AE\\quad \\Rightarrow\\quad \\angle ADE=\\angle AED$"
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
         199.6,
         216.0
        ]
       },
       "rows": [
        [
         "$\\angle ADE=(180^{\\circ}-70^{\\circ})\\div2=55^{\\circ}$"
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
         372.0
        ],
        "ys": [
         232.0,
         248.4
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle DAC=60^{\\circ}-15^{\\circ}=45^{\\circ}\\quad\\text{(equilateral triangle)}$"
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
         272.0,
         288.4
        ]
       },
       "rows": [
        [
         "$(c)\\quad \\angle ADC=60^{\\circ}+15^{\\circ}=75^{\\circ}\\quad\\text{(exterior angle)}$"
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
         215.0
        ],
        "ys": [
         292.4,
         308.8
        ]
       },
       "rows": [
        [
         "$\\angle CDF=75^{\\circ}-55^{\\circ}=20^{\\circ}$"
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
   364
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
         321.0
        ],
        "ys": [
         392.8,
         409.2
        ]
       },
       "rows": [
        [
         "$\\angle BDC=103^{\\circ}-43^{\\circ}=60^{\\circ}\\quad\\text{(exterior angle)}$"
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
         413.2,
         429.6
        ]
       },
       "rows": [
        [
         "$BD=CD\\quad \\Rightarrow\\quad \\angle DBC=\\angle DCB$"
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
         433.6,
         450.0
        ]
       },
       "rows": [
        [
         "$\\angle DCB=(180^{\\circ}-60^{\\circ})\\div2=60^{\\circ}$"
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
         226.0
        ],
        "ys": [
         454.0,
         470.4
        ]
       },
       "rows": [
        [
         "$\\text{Yes, all three angles are }60^{\\circ}.$"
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
   566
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
         336.0
        ],
        "ys": [
         612.0,
         628.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle BDE=180^{\\circ}-44^{\\circ}=136^{\\circ}\\quad (DE\\parallel BC)$"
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
         275.0
        ],
        "ys": [
         632.4,
         648.8
        ]
       },
       "rows": [
        [
         "$\\angle ADB=360^{\\circ}-136^{\\circ}-112^{\\circ}=112^{\\circ}$"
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
         652.8,
         669.2
        ]
       },
       "rows": [
        [
         "$AD=BD\\quad \\Rightarrow\\quad \\angle DAB=\\angle DBA$"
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
         318.0
        ],
        "ys": [
         673.2,
         689.6
        ]
       },
       "rows": [
        [
         "$\\angle DAE=\\angle DAB=(180^{\\circ}-112^{\\circ})\\div2=34^{\\circ}$"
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
         290.0
        ],
        "ys": [
         716.0,
         732.4
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle DEA=180^{\\circ}-112^{\\circ}-34^{\\circ}=34^{\\circ}$"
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
         736.4,
         752.8
        ]
       },
       "rows": [
        [
         "$\\angle DEA=\\angle DAE\\quad \\Rightarrow\\quad DA=DE$"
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
         756.8,
         773.2
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle ADE\\text{ is isosceles.}$"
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
         273.0
        ],
        "ys": [
         132.0,
         148.4
        ]
       },
       "rows": [
        [
         "$OD=OE\\quad \\Rightarrow\\quad \\angle ODE=\\angle OED$"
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
         265.0
        ],
        "ys": [
         152.4,
         168.8
        ]
       },
       "rows": [
        [
         "$\\angle FDE=180^{\\circ}-\\angle ODE-\\angle ADF$"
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
         172.8,
         189.2
        ]
       },
       "rows": [
        [
         "$\\angle FED=180^{\\circ}-\\angle OED-\\angle BEF$"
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
         193.2,
         209.6
        ]
       },
       "rows": [
        [
         "$\\angle ADF=\\angle BEF\\quad\\text{(given)}$"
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
         213.6,
         230.0
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad \\angle FDE=\\angle FED\\quad \\Rightarrow\\quad FD=FE$"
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
         234.0,
         250.4
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle FDE\\text{ is isosceles.}$"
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
   368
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
         354.0
        ],
        "ys": [
         434.4,
         450.8
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle ABD=\\angle BDE-\\angle BAD\\quad\\text{(exterior angle)}$"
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
         324.0
        ],
        "ys": [
         454.8,
         471.2
        ]
       },
       "rows": [
        [
         "$\\angle ACD=\\angle CDE-\\angle CAD\\quad\\text{(exterior angle)}$"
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
         286.0
        ],
        "ys": [
         475.2,
         491.6
        ]
       },
       "rows": [
        [
         "$\\angle BDE=\\angle CDE,\\quad \\angle BAD=\\angle CAD$"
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
         495.6,
         512.0
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad \\angle ABD=\\angle ACD$"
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
         268.0
        ],
        "ys": [
         516.0,
         532.4
        ]
       },
       "rows": [
        [
         "$AB=AC\\quad \\Rightarrow\\quad \\angle ABC=\\angle ACB$"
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
         222.0
        ],
        "ys": [
         536.4,
         552.8
        ]
       },
       "rows": [
        [
         "$\\angle DBC=\\angle ABC-\\angle ABD$"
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
         556.8,
         573.2
        ]
       },
       "rows": [
        [
         "$\\angle DCB=\\angle ACB-\\angle ACD$"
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
         293.0
        ],
        "ys": [
         577.2,
         593.6
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad \\angle DBC=\\angle DCB\\quad \\Rightarrow\\quad DB=DC$"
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
         597.6,
         614.0
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle DBC\\text{ is isosceles.}$"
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
         656.8,
         673.2
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle BAC=2(30^{\\circ})=60^{\\circ}$"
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
         308.0
        ],
        "ys": [
         677.2,
         693.6
        ]
       },
       "rows": [
        [
         "$\\angle ABC=\\angle ACB=(180^{\\circ}-60^{\\circ})\\div2=60^{\\circ}$"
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
         697.6,
         714.0
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle ABC\\text{ is equilateral.}$"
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
         256.0
        ],
        "ys": [
         133.6,
         150.0
        ]
       },
       "rows": [
        [
         "$\\text{Draw }CF\\parallel AB\\parallel DE\\text{ through }C.$"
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
         154.0,
         170.4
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
         266.0
        ],
        "ys": [
         174.4,
         190.8
        ]
       },
       "rows": [
        [
         "$\\angle ACB=180^{\\circ}-90^{\\circ}-x=90^{\\circ}-x$"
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
         300.0
        ],
        "ys": [
         194.8,
         211.2
        ]
       },
       "rows": [
        [
         "$\\angle FCE=\\angle DEC=x\\quad\\text{(alternate angles)}$"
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
         334.0
        ],
        "ys": [
         215.2,
         231.6
        ]
       },
       "rows": [
        [
         "$\\angle ABC=\\angle BCF=90^{\\circ}-x\\quad\\text{(alternate angles)}$"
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
         288.0
        ],
        "ys": [
         235.6,
         252.0
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad \\angle ABC=\\angle ACB\\quad \\Rightarrow\\quad AC=AB$"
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
         203.0
        ],
        "ys": [
         256.0,
         272.4
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle ABC\\text{ is isosceles.}$"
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
   391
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
         288.0
        ],
        "ys": [
         479.2,
         495.6
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle BHF=84^{\\circ}\\quad\\text{(alternate angles)}$"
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
         215.0
        ],
        "ys": [
         499.6,
         516.0
        ]
       },
       "rows": [
        [
         "$\\angle BHD=84^{\\circ}-48^{\\circ}=36^{\\circ}$"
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
         520.0,
         536.4
        ]
       },
       "rows": [
        [
         "$BD=HD\\quad \\Rightarrow\\quad \\angle HBD=36^{\\circ}$"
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
         540.4,
         556.8
        ]
       },
       "rows": [
        [
         "$\\angle BFH=180^{\\circ}-84^{\\circ}-36^{\\circ}=60^{\\circ}$"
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
         585.6,
         602.0
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle BDH=180^{\\circ}-2(36^{\\circ})=108^{\\circ}$"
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
         288.0
        ],
        "ys": [
         606.0,
         622.4
        ]
       },
       "rows": [
        [
         "$\\text{If }CD\\text{ bisects }\\angle BDH,\\quad \\angle BDG=54^{\\circ}.$"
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
         626.4,
         642.8
        ]
       },
       "rows": [
        [
         "$\\angle ABD=84^{\\circ}+36^{\\circ}=120^{\\circ}$"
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
         337.0
        ],
        "ys": [
         646.8,
         663.2
        ]
       },
       "rows": [
        [
         "$\\angle ABD+\\angle BDG=120^{\\circ}+54^{\\circ}=174^{\\circ}\\ne180^{\\circ}$"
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
         319.0
        ],
        "ys": [
         667.2,
         683.6
        ]
       },
       "rows": [
        [
         "$\\text{The same-side angles are not supplementary.}$"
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
         257.0
        ],
        "ys": [
         687.6,
         704.0
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad CD\\nparallel AB.\\quad\\text{The claim is false.}$"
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
   92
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
         362.0
        ],
        "ys": [
         184.8,
         201.2
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\angle ECD=\\angle EDC=60^{\\circ}\\quad\\text{(equilateral triangle)}$"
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
         205.2,
         221.6
        ]
       },
       "rows": [
        [
         "$\\angle ECB=\\angle ECD=60^{\\circ}\\quad\\text{(angle bisector)}$"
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
         151.0
        ],
        "ys": [
         225.6,
         242.0
        ]
       },
       "rows": [
        [
         "$\\angle BCD=120^{\\circ}$"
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
         246.0,
         262.4
        ]
       },
       "rows": [
        [
         "$BC=DC\\quad \\Rightarrow\\quad \\angle CBD=\\angle CDB$"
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
         266.4,
         282.8
        ]
       },
       "rows": [
        [
         "$\\angle CBD=(180^{\\circ}-120^{\\circ})\\div2=30^{\\circ}$"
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
         286.8,
         303.2
        ]
       },
       "rows": [
        [
         "$\\angle ABC=60^{\\circ}+30^{\\circ}=90^{\\circ}$"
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
         296.0
        ],
        "ys": [
         307.2,
         323.6
        ]
       },
       "rows": [
        [
         "$\\angle BAD=360^{\\circ}-90^{\\circ}-120^{\\circ}-60^{\\circ}=90^{\\circ}$"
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
         353.0
        ],
        "ys": [
         375.2,
         391.6
        ]
       },
       "rows": [
        [
         "$(b)\\quad MB\\perp BD\\quad \\Rightarrow\\quad \\angle MBC=90^{\\circ}-30^{\\circ}=60^{\\circ}$"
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
         360.0
        ],
        "ys": [
         395.6,
         412.0
        ]
       },
       "rows": [
        [
         "$\\angle MCB=\\angle CBD+\\angle CDB=60^{\\circ}\\quad\\text{(exterior angle)}$"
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
         416.0,
         432.4
        ]
       },
       "rows": [
        [
         "$\\angle BMC=180^{\\circ}-60^{\\circ}-60^{\\circ}=60^{\\circ}$"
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
         436.4,
         452.8
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle BMC\\text{ is equilateral.}$"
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
         372.0
        ],
        "ys": [
         174.4,
         190.8
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\text{Let }\\angle ACB=x.\\quad AB=AC\\quad \\Rightarrow\\quad \\angle ABC=x.$"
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
         292.0
        ],
        "ys": [
         194.8,
         211.2
        ]
       },
       "rows": [
        [
         "$AF=CF\\quad \\Rightarrow\\quad \\angle FAC=\\angle ACF=x$"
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
         215.2,
         231.6
        ]
       },
       "rows": [
        [
         "$\\angle AFD=\\angle FAC=x\\quad (DF\\parallel AC)$"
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
         235.6,
         252.0
        ]
       },
       "rows": [
        [
         "$\\angle EDF=\\angle AFD=x\\quad (DE\\parallel AF)$"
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
         256.0,
         272.4
        ]
       },
       "rows": [
        [
         "$\\angle DFE=\\angle ACB=x\\quad (DF\\parallel AC)$"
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
         354.0
        ],
        "ys": [
         276.4,
         292.8
        ]
       },
       "rows": [
        [
         "$\\angle BED=\\angle EDF+\\angle DFE=2x\\quad\\text{(exterior angle)}$"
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
         305.0
        ],
        "ys": [
         296.8,
         313.2
        ]
       },
       "rows": [
        [
         "$BD=BE\\quad \\Rightarrow\\quad \\angle BDE=\\angle BED=2x$"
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
         275.0
        ],
        "ys": [
         317.2,
         333.6
        ]
       },
       "rows": [
        [
         "$x+2x+2x=180^{\\circ}\\quad\\text{(triangle BDE)}$"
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
         168.0
        ],
        "ys": [
         337.6,
         354.0
        ]
       },
       "rows": [
        [
         "$\\angle ACB=x=36^{\\circ}$"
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
         362.0
        ],
        "ys": [
         421.6,
         438.0
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle DAF=\\angle BDE=2(36^{\\circ})=72^{\\circ}\\quad (DE\\parallel AF)$"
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
         442.0,
         458.4
        ]
       },
       "rows": [
        [
         "$\\angle ADF=180^{\\circ}-72^{\\circ}-36^{\\circ}=72^{\\circ}$"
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
         462.4,
         478.8
        ]
       },
       "rows": [
        [
         "$\\angle ADF=\\angle DAF\\quad \\Rightarrow\\quad AF=DF$"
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
         482.8,
         499.2
        ]
       },
       "rows": [
        [
         "$\\text{Yes, }\\triangle ADF\\text{ is isosceles.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
