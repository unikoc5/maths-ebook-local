const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   35.32,
   423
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
         137.6,
         262.6
        ],
        "ys": [
         433.6,
         450.0
        ]
       },
       "rows": [
        [
         "$38^{\\circ}+90^{\\circ}+2x=180^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         137.6,
         280.6
        ],
        "ys": [
         454.0,
         470.4
        ]
       },
       "rows": [
        [
         "$2x=52^{\\circ}\\quad\\text{(triangle sum)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         137.6,
         180.6
        ],
        "ys": [
         474.4,
         490.8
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
  "id": "q2",
  "ctlAt": [
   294,
   423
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
         334.4,
         454.4
        ],
        "ys": [
         519.2,
         535.6
        ]
       },
       "rows": [
        [
         "$2x+3x=180^{\\circ}-75^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334.4,
         480.4
        ],
        "ys": [
         539.6,
         556.0
        ]
       },
       "rows": [
        [
         "$5x=105^{\\circ}\\quad \\Rightarrow\\quad  x=21^{\\circ}$"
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
   603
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
         246.0
        ],
        "ys": [
         693.6,
         710.0
        ]
       },
       "rows": [
        [
         "$y+2y=105^{\\circ}\\quad\\text{(exterior angle)}$"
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
         124.0
        ],
        "ys": [
         714.0,
         730.4
        ]
       },
       "rows": [
        [
         "$3y=105^{\\circ}$"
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
         734.4,
         750.8
        ]
       },
       "rows": [
        [
         "$y=35^{\\circ}$"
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
   294,
   603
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
         512.0
        ],
        "ys": [
         693.6,
         710.0
        ]
       },
       "rows": [
        [
         "$5x=3x+22^{\\circ}\\quad\\text{(exterior angle)}$"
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
         714.0,
         730.4
        ]
       },
       "rows": [
        [
         "$2x=22^{\\circ}$"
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
         734.4,
         750.8
        ]
       },
       "rows": [
        [
         "$x=11^{\\circ}$"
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
         222.0
        ],
        "ys": [
         186.4,
         202.8
        ]
       },
       "rows": [
        [
         "$2x+3x+(x+12^{\\circ})=180^{\\circ}$"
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
         124.0
        ],
        "ys": [
         206.8,
         223.2
        ]
       },
       "rows": [
        [
         "$6x=168^{\\circ}$"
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
         227.2,
         243.6
        ]
       },
       "rows": [
        [
         "$x=28^{\\circ}$"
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
   294,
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
         332.0,
         467.0
        ],
        "ys": [
         188.0,
         204.4
        ]
       },
       "rows": [
        [
         "$2y+3y+9^{\\circ}=6y-10^{\\circ}$"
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
         438.0
        ],
        "ys": [
         208.4,
         224.8
        ]
       },
       "rows": [
        [
         "$6y-5y=9^{\\circ}+10^{\\circ}$"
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
         228.8,
         245.2
        ]
       },
       "rows": [
        [
         "$y=19^{\\circ}$"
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
         269.0
        ],
        "ys": [
         381.6,
         398.0
        ]
       },
       "rows": [
        [
         "$\\angle ACB=68^{\\circ}\\quad\\text{(vertically opposite)}$"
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
         193.0
        ],
        "ys": [
         402.0,
         418.4
        ]
       },
       "rows": [
        [
         "$2x+22^{\\circ}+68^{\\circ}=180^{\\circ}$"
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
         422.4,
         438.8
        ]
       },
       "rows": [
        [
         "$2x=90^{\\circ}$"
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
         442.8,
         459.2
        ]
       },
       "rows": [
        [
         "$x=45^{\\circ}$"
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
   294,
   296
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
         491.0
        ],
        "ys": [
         384.8,
         401.2
        ]
       },
       "rows": [
        [
         "$\\angle BAC=360^{\\circ}-337^{\\circ}=23^{\\circ}$"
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
         450.0
        ],
        "ys": [
         405.2,
         421.6
        ]
       },
       "rows": [
        [
         "$x+87^{\\circ}+23^{\\circ}=180^{\\circ}$"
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
         423.0
        ],
        "ys": [
         425.6,
         442.0
        ]
       },
       "rows": [
        [
         "$x=180^{\\circ}-110^{\\circ}$"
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
         446.0,
         462.4
        ]
       },
       "rows": [
        [
         "$x=70^{\\circ}$"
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
   548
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
         286.0
        ],
        "ys": [
         655.2,
         671.6
        ]
       },
       "rows": [
        [
         "$\\angle BDC+63^{\\circ}=112^{\\circ}\\quad\\text{(exterior angle)}$"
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
         145.0
        ],
        "ys": [
         675.6,
         692.0
        ]
       },
       "rows": [
        [
         "$\\angle BDC=49^{\\circ}$"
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
         696.0,
         712.4
        ]
       },
       "rows": [
        [
         "$x+49^{\\circ}=360^{\\circ}\\quad\\text{(full turn)}$"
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
         716.4,
         732.8
        ]
       },
       "rows": [
        [
         "$x=311^{\\circ}$"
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
   299.32,
   548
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
         492.0
        ],
        "ys": [
         653.6,
         670.0
        ]
       },
       "rows": [
        [
         "$\\angle BDC=180^{\\circ}-139^{\\circ}=41^{\\circ}$"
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
         439.0
        ],
        "ys": [
         674.0,
         690.4
        ]
       },
       "rows": [
        [
         "$4x=2x+7^{\\circ}+41^{\\circ}$"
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
         694.4,
         710.8
        ]
       },
       "rows": [
        [
         "$2x=48^{\\circ}$"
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
         714.8,
         731.2
        ]
       },
       "rows": [
        [
         "$x=24^{\\circ}$"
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
         186.0
        ],
        "ys": [
         186.4,
         202.8
        ]
       },
       "rows": [
        [
         "$x+70^{\\circ}+24^{\\circ}=180^{\\circ}$"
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
         206.8,
         223.2
        ]
       },
       "rows": [
        [
         "$x=86^{\\circ}$"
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
         227.2,
         243.6
        ]
       },
       "rows": [
        [
         "$y+66^{\\circ}=x\\quad\\text{(exterior angle)}$"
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
         247.6,
         264.0
        ]
       },
       "rows": [
        [
         "$y=86^{\\circ}-66^{\\circ}=20^{\\circ}$"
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
   294,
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
         486.0
        ],
        "ys": [
         195.2,
         211.6
        ]
       },
       "rows": [
        [
         "$x=180^{\\circ}-73^{\\circ}-42^{\\circ}=65^{\\circ}$"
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
         498.0
        ],
        "ys": [
         215.6,
         232.0
        ]
       },
       "rows": [
        [
         "$x+y=97^{\\circ}\\quad\\text{(exterior angle)}$"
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
         445.0
        ],
        "ys": [
         236.0,
         252.4
        ]
       },
       "rows": [
        [
         "$y=97^{\\circ}-65^{\\circ}=32^{\\circ}$"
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
   329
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
         230.0
        ],
        "ys": [
         428.8,
         445.2
        ]
       },
       "rows": [
        [
         "$x+65^{\\circ}+(35^{\\circ}+45^{\\circ})=180^{\\circ}$"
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
         449.2,
         465.6
        ]
       },
       "rows": [
        [
         "$x=180^{\\circ}-145^{\\circ}=35^{\\circ}$"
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
         469.6,
         486.0
        ]
       },
       "rows": [
        [
         "$y=45^{\\circ}+65^{\\circ}\\quad\\text{(exterior angle)}$"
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
         490.0,
         506.4
        ]
       },
       "rows": [
        [
         "$y=110^{\\circ}$"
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
   294,
   329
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
         504.0
        ],
        "ys": [
         429.6,
         446.0
        ]
       },
       "rows": [
        [
         "$y+48^{\\circ}=3y\\quad\\text{(exterior angle)}$"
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
         470.0
        ],
        "ys": [
         450.0,
         466.4
        ]
       },
       "rows": [
        [
         "$2y=48^{\\circ}\\quad \\Rightarrow\\quad y=24^{\\circ}$"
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
         473.0
        ],
        "ys": [
         470.4,
         486.8
        ]
       },
       "rows": [
        [
         "$2x+3(24^{\\circ})+64^{\\circ}=180^{\\circ}$"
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
         471.0
        ],
        "ys": [
         490.8,
         507.2
        ]
       },
       "rows": [
        [
         "$2x=44^{\\circ}\\quad \\Rightarrow\\quad x=22^{\\circ}$"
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
   581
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
         277.0
        ],
        "ys": [
         675.2,
         691.6
        ]
       },
       "rows": [
        [
         "$\\angle ACE=68^{\\circ}+55^{\\circ}\\quad\\text{(exterior angle)}$"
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
         149.0
        ],
        "ys": [
         695.6,
         712.0
        ]
       },
       "rows": [
        [
         "$\\angle ACE=123^{\\circ}$"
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
         716.0,
         732.4
        ]
       },
       "rows": [
        [
         "$x+36^{\\circ}=123^{\\circ}\\quad\\text{(exterior angle)}$"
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
         736.4,
         752.8
        ]
       },
       "rows": [
        [
         "$x=87^{\\circ}$"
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
   299.32,
   581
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
         439.0
        ],
        "ys": [
         675.2,
         691.6
        ]
       },
       "rows": [
        [
         "$4x+15^{\\circ}=x+90^{\\circ}$"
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
         471.0
        ],
        "ys": [
         695.6,
         712.0
        ]
       },
       "rows": [
        [
         "$3x=75^{\\circ}\\quad \\Rightarrow\\quad x=25^{\\circ}$"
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
         473.0
        ],
        "ys": [
         716.0,
         732.4
        ]
       },
       "rows": [
        [
         "$x+y+32^{\\circ}+90^{\\circ}=180^{\\circ}$"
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
         445.0
        ],
        "ys": [
         736.4,
         752.8
        ]
       },
       "rows": [
        [
         "$y=58^{\\circ}-25^{\\circ}=33^{\\circ}$"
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
         251.0
        ],
        "ys": [
         324.0,
         340.4
        ]
       },
       "rows": [
        [
         "$x=78^{\\circ}\\quad\\text{(corresponding angles)}$"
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
         344.4,
         360.8
        ]
       },
       "rows": [
        [
         "$y=x+70^{\\circ}\\quad\\text{(exterior angle)}$"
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
         364.8,
         381.2
        ]
       },
       "rows": [
        [
         "$y=78^{\\circ}+70^{\\circ}=148^{\\circ}$"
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
   299.32,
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
         332.0,
         548.0
        ],
        "ys": [
         324.0,
         340.4
        ]
       },
       "rows": [
        [
         "$\\angle DCE=62^{\\circ}\\quad\\text{(corresponding angles)}$"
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
         450.0
        ],
        "ys": [
         344.4,
         360.8
        ]
       },
       "rows": [
        [
         "$x+62^{\\circ}+32^{\\circ}=180^{\\circ}$"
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
         364.8,
         381.2
        ]
       },
       "rows": [
        [
         "$x=86^{\\circ}$"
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
   440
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
         223.0
        ],
        "ys": [
         540.8,
         557.2
        ]
       },
       "rows": [
        [
         "$x=44^{\\circ}\\quad\\text{(alternate angles)}$"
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
         561.2,
         577.6
        ]
       },
       "rows": [
        [
         "$y=x+68^{\\circ}\\quad\\text{(exterior angle)}$"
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
         581.6,
         598.0
        ]
       },
       "rows": [
        [
         "$y=44^{\\circ}+68^{\\circ}=112^{\\circ}$"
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
   299.32,
   440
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
         521.0
        ],
        "ys": [
         536.8,
         553.2
        ]
       },
       "rows": [
        [
         "$\\angle CDE=78^{\\circ}\\quad\\text{(alternate angles)}$"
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
         467.0
        ],
        "ys": [
         557.2,
         573.6
        ]
       },
       "rows": [
        [
         "$78^{\\circ}+2x-6^{\\circ}=5x+6^{\\circ}$"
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
         471.0
        ],
        "ys": [
         577.6,
         594.0
        ]
       },
       "rows": [
        [
         "$3x=66^{\\circ}\\quad \\Rightarrow\\quad x=22^{\\circ}$"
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
   656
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
         157.6,
         282.6
        ],
        "ys": [
         675.2,
         691.6
        ]
       },
       "rows": [
        [
         "$123^{\\circ}+17^{\\circ}+x=180^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         157.6,
         200.6
        ],
        "ys": [
         695.6,
         712.0
        ]
       },
       "rows": [
        [
         "$x=40^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         157.6,
         265.6
        ],
        "ys": [
         716.0,
         732.4
        ]
       },
       "rows": [
        [
         "$y=x+60^{\\circ}=100^{\\circ}$"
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
   299.32,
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
         450.4,
         574.4
        ],
        "ys": [
         664.0,
         680.4
        ]
       },
       "rows": [
        [
         "$\\angle BCD=180^{\\circ}-104^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         450.4,
         527.4
        ],
        "ys": [
         684.4,
         700.8
        ]
       },
       "rows": [
        [
         "$\\angle BCD=76^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         450.4,
         528.4
        ],
        "ys": [
         704.8,
         721.2
        ]
       },
       "rows": [
        [
         "$x=50^{\\circ}+76^{\\circ}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         450.4,
         500.4
        ],
        "ys": [
         725.2,
         741.6
        ]
       },
       "rows": [
        [
         "$x=126^{\\circ}$"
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
   30,
   133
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
         235.0
        ],
        "ys": [
         226.4,
         242.8
        ]
       },
       "rows": [
        [
         "$x+41^{\\circ}=63^{\\circ}\\quad \\Rightarrow\\quad x=22^{\\circ}$"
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
         246.8,
         263.2
        ]
       },
       "rows": [
        [
         "$\\angle AFE=41^{\\circ}\\quad\\text{(vertically opposite)}$"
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
         267.2,
         283.6
        ]
       },
       "rows": [
        [
         "$y=57^{\\circ}+41^{\\circ}\\quad\\text{(exterior angle)}$"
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
         287.6,
         304.0
        ]
       },
       "rows": [
        [
         "$y=98^{\\circ}$"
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
   299.32,
   133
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
         541.0
        ],
        "ys": [
         226.4,
         242.8
        ]
       },
       "rows": [
        [
         "$\\angle DFE=38^{\\circ}+80^{\\circ}\\quad\\text{(exterior angle)}$"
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
         414.0
        ],
        "ys": [
         246.8,
         263.2
        ]
       },
       "rows": [
        [
         "$\\angle DFE=118^{\\circ}$"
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
         516.0
        ],
        "ys": [
         267.2,
         283.6
        ]
       },
       "rows": [
        [
         "$x=33^{\\circ}+118^{\\circ}\\quad\\text{(exterior angle)}$"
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
         287.6,
         304.0
        ]
       },
       "rows": [
        [
         "$x=151^{\\circ}$"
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
   30,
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
         278.0
        ],
        "ys": [
         441.6,
         458.0
        ]
       },
       "rows": [
        [
         "$\\angle CDB=105^{\\circ}\\quad\\text{(vertically opposite)}$"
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
         462.0,
         478.4
        ]
       },
       "rows": [
        [
         "$r+2r+105^{\\circ}=180^{\\circ}$"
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
         205.0
        ],
        "ys": [
         482.4,
         498.8
        ]
       },
       "rows": [
        [
         "$3r=75^{\\circ}\\quad \\Rightarrow\\quad r=25^{\\circ}$"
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
         502.8,
         519.2
        ]
       },
       "rows": [
        [
         "$3s-8^{\\circ}+2s+3^{\\circ}=105^{\\circ}$"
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
         523.2,
         539.6
        ]
       },
       "rows": [
        [
         "$5s=110^{\\circ}\\quad \\Rightarrow\\quad s=22^{\\circ}$"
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
   289,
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
         332.0,
         485.0
        ],
        "ys": [
         441.6,
         458.0
        ]
       },
       "rows": [
        [
         "$42^{\\circ}+5a-33^{\\circ}+4a=180^{\\circ}$"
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
         477.0
        ],
        "ys": [
         462.0,
         478.4
        ]
       },
       "rows": [
        [
         "$9a=171^{\\circ}\\quad \\Rightarrow\\quad a=19^{\\circ}$"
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
         455.0
        ],
        "ys": [
         482.4,
         498.8
        ]
       },
       "rows": [
        [
         "$62^{\\circ}+2b+18^{\\circ}=180^{\\circ}$"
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
         474.0
        ],
        "ys": [
         502.8,
         519.2
        ]
       },
       "rows": [
        [
         "$2b=100^{\\circ}\\quad \\Rightarrow\\quad b=50^{\\circ}$"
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
         471.0
        ],
        "ys": [
         523.2,
         539.6
        ]
       },
       "rows": [
        [
         "$50^{\\circ}+2c+4(19^{\\circ})=180^{\\circ}$"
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
         543.6,
         560.0
        ]
       },
       "rows": [
        [
         "$2c=54^{\\circ}\\quad \\Rightarrow\\quad c=27^{\\circ}$"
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
         213.0
        ],
        "ys": [
         665.6,
         682.0
        ]
       },
       "rows": [
        [
         "$\\text{Let }t=\\angle BAE=\\angle EBC.$"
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
         312.0
        ],
        "ys": [
         686.0,
         702.4
        ]
       },
       "rows": [
        [
         "$t+(65^{\\circ}+t)+45^{\\circ}=180^{\\circ}\\quad\\text{(triangle ABC)}$"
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
         706.4,
         722.8
        ]
       },
       "rows": [
        [
         "$2t=70^{\\circ}\\quad \\Rightarrow\\quad t=35^{\\circ}$"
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
         329.0
        ],
        "ys": [
         726.8,
         743.2
        ]
       },
       "rows": [
        [
         "$35^{\\circ}+(45^{\\circ}+55^{\\circ})+x=180^{\\circ}\\quad\\text{(triangle BCD)}$"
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
         747.2,
         763.6
        ]
       },
       "rows": [
        [
         "$x=45^{\\circ}$"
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
         303.0
        ],
        "ys": [
         104.0,
         120.4
        ]
       },
       "rows": [
        [
         "$48^{\\circ}+2x=100^{\\circ}\\quad\\text{(exterior angle of BDE)}$"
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
         124.4,
         140.8
        ]
       },
       "rows": [
        [
         "$2x=52^{\\circ}\\quad \\Rightarrow\\quad x=26^{\\circ}$"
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
         363.0
        ],
        "ys": [
         144.8,
         161.2
        ]
       },
       "rows": [
        [
         "$(x+4^{\\circ})+(y+2x)=104^{\\circ}\\quad\\text{(exterior angle of ABC)}$"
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
         165.2,
         181.6
        ]
       },
       "rows": [
        [
         "$30^{\\circ}+y+52^{\\circ}=104^{\\circ}$"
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
         185.6,
         202.0
        ]
       },
       "rows": [
        [
         "$y=22^{\\circ}$"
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
   332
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
         234.0
        ],
        "ys": [
         433.6,
         450.0
        ]
       },
       "rows": [
        [
         "$\\text{Extend }AD\\text{ to meet }CB\\text{ at }E.$"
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
         185.0
        ],
        "ys": [
         454.0,
         470.4
        ]
       },
       "rows": [
        [
         "$\\angle DEC+20^{\\circ}=116^{\\circ}$"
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
         144.0
        ],
        "ys": [
         474.4,
         490.8
        ]
       },
       "rows": [
        [
         "$\\angle DEC=96^{\\circ}$"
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
         494.8,
         511.2
        ]
       },
       "rows": [
        [
         "$x+2x=\\angle AEC\\quad\\text{(exterior angle)}$"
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
         515.2,
         531.6
        ]
       },
       "rows": [
        [
         "$3x=96^{\\circ}\\quad \\Rightarrow\\quad x=32^{\\circ}$"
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
   299.32,
   332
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
         498.0
        ],
        "ys": [
         444.8,
         461.2
        ]
       },
       "rows": [
        [
         "$\\text{Extend }AD\\text{ to meet }BC\\text{ at }E.$"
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
         477.0
        ],
        "ys": [
         465.2,
         481.6
        ]
       },
       "rows": [
        [
         "$\\angle AEC=38^{\\circ}+44^{\\circ}=82^{\\circ}$"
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
         485.0
        ],
        "ys": [
         485.6,
         502.0
        ]
       },
       "rows": [
        [
         "$\\angle ADC=82^{\\circ}+32^{\\circ}=114^{\\circ}$"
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
         465.0
        ],
        "ys": [
         506.0,
         522.4
        ]
       },
       "rows": [
        [
         "$x=360^{\\circ}-114^{\\circ}=246^{\\circ}$"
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
   637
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
         253.0
        ],
        "ys": [
         648.0,
         664.4
        ]
       },
       "rows": [
        [
         "$\\text{Draw }CG\\parallel AB\\parallel DF\\text{ to the left.}$"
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
         668.4,
         684.8
        ]
       },
       "rows": [
        [
         "$\\angle BCG=180^{\\circ}-74^{\\circ}=106^{\\circ}$"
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
         228.0
        ],
        "ys": [
         688.8,
         705.2
        ]
       },
       "rows": [
        [
         "$\\angle CDF=106^{\\circ}+28^{\\circ}=134^{\\circ}$"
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
         709.2,
         725.6
        ]
       },
       "rows": [
        [
         "$x+90^{\\circ}=134^{\\circ}\\quad\\text{(exterior angle)}$"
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
         729.6,
         746.0
        ]
       },
       "rows": [
        [
         "$x=44^{\\circ}$"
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
   98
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
         235.0
        ],
        "ys": [
         107.2,
         123.6
        ]
       },
       "rows": [
        [
         "$\\text{Extend }AC\\text{ to meet }DE\\text{ at }G.$"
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
         127.6,
         144.0
        ]
       },
       "rows": [
        [
         "$\\angle BCG=(x+5^{\\circ})+115^{\\circ}=x+120^{\\circ}$"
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
         148.0,
         164.4
        ]
       },
       "rows": [
        [
         "$\\angle CGE=82^{\\circ}\\quad\\text{(alternate angles)}$"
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
         168.4,
         184.8
        ]
       },
       "rows": [
        [
         "$\\angle CGD=180^{\\circ}-82^{\\circ}=98^{\\circ}$"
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
         188.8,
         205.2
        ]
       },
       "rows": [
        [
         "$x+120^{\\circ}=30^{\\circ}+98^{\\circ}\\quad\\text{(exterior angle)}$"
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
         105.0
        ],
        "ys": [
         209.2,
         225.6
        ]
       },
       "rows": [
        [
         "$x=8^{\\circ}$"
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
   350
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
         235.0
        ],
        "ys": [
         364.8,
         381.2
        ]
       },
       "rows": [
        [
         "$\\text{Extend }ED\\text{ to meet }BC\\text{ at }F.$"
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
         385.2,
         401.6
        ]
       },
       "rows": [
        [
         "$\\angle DFC+43^{\\circ}=159^{\\circ}\\quad\\text{(exterior angle)}$"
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
         150.0
        ],
        "ys": [
         405.6,
         422.0
        ]
       },
       "rows": [
        [
         "$\\angle DFC=116^{\\circ}$"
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
         426.0,
         442.4
        ]
       },
       "rows": [
        [
         "$\\angle ABC=\\angle DFC=116^{\\circ}\\quad\\text{(corresponding)}$"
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
         281.0
        ],
        "ys": [
         446.4,
         462.8
        ]
       },
       "rows": [
        [
         "$x+116^{\\circ}=180^{\\circ}\\quad\\text{(same-side interior)}$"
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
         466.8,
         483.2
        ]
       },
       "rows": [
        [
         "$x=64^{\\circ}$"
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
   599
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
         286.0
        ],
        "ys": [
         635.2,
         651.6
        ]
       },
       "rows": [
        [
         "$\\text{For the diagram (see Q37 for the text):}$"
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
         235.0
        ],
        "ys": [
         655.6,
         672.0
        ]
       },
       "rows": [
        [
         "$\\text{Extend }DE\\text{ to meet }AC\\text{ at }G.$"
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
         223.0
        ],
        "ys": [
         676.0,
         692.4
        ]
       },
       "rows": [
        [
         "$\\angle AGD=60^{\\circ}\\quad (BF\\parallel GD)$"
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
         212.0
        ],
        "ys": [
         696.4,
         712.8
        ]
       },
       "rows": [
        [
         "$\\angle CDE=x\\quad (CD\\parallel EF)$"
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
         716.8,
         733.2
        ]
       },
       "rows": [
        [
         "$x+27^{\\circ}=60^{\\circ}\\quad\\text{(exterior angle)}$"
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
         737.2,
         753.6
        ]
       },
       "rows": [
        [
         "$x=33^{\\circ}$"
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
         283.0
        ],
        "ys": [
         144.0,
         160.4
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\text{Draw }CF\\parallel AB\\parallel DE\\text{ to the left.}$"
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
         164.4,
         180.8
        ]
       },
       "rows": [
        [
         "$\\angle BCF=180^{\\circ}-2x,\\quad \\angle FCE=180^{\\circ}-y$"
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
         184.8,
         201.2
        ]
       },
       "rows": [
        [
         "$(180^{\\circ}-2x)+(180^{\\circ}-y)+120^{\\circ}=360^{\\circ}$"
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
         205.2,
         221.6
        ]
       },
       "rows": [
        [
         "$2x+y=120^{\\circ},\\quad x+2y=150^{\\circ}$"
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
         225.6,
         242.0
        ]
       },
       "rows": [
        [
         "$3(x+y)=270^{\\circ}\\quad \\Rightarrow\\quad x+y=90^{\\circ}$"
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
         276.0,
         292.4
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\angle DCE=180^{\\circ}-(x+y)=90^{\\circ}$"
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
         296.4,
         312.8
        ]
       },
       "rows": [
        [
         "$\\therefore\\quad \\triangle CDE\\text{ is right-angled at }C.$"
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
   404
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
         344.0
        ],
        "ys": [
         436.0,
         452.4
        ]
       },
       "rows": [
        [
         "$\\text{Let }x=\\angle ABE=\\angle EBC,\\ y=\\angle ACE=\\angle ECD.$"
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
         456.4,
         472.8
        ]
       },
       "rows": [
        [
         "$2y=80^{\\circ}+2x\\quad\\text{(exterior angle of ABC)}$"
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
         134.0
        ],
        "ys": [
         476.8,
         493.2
        ]
       },
       "rows": [
        [
         "$y-x=40^{\\circ}$"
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
         299.0
        ],
        "ys": [
         497.2,
         513.6
        ]
       },
       "rows": [
        [
         "$x+\\angle BEC=y\\quad\\text{(exterior angle of BCE)}$"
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
         517.6,
         534.0
        ]
       },
       "rows": [
        [
         "$\\angle BEC=y-x=40^{\\circ}$"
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
   602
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
         234.0
        ],
        "ys": [
         631.2,
         647.6
        ]
       },
       "rows": [
        [
         "$\\text{Let }x=\\angle ABD,\\ y=\\angle ACD.$"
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
         651.6,
         668.0
        ]
       },
       "rows": [
        [
         "$\\angle DBE=2x,\\quad \\angle DCE=2y$"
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
         672.0,
         688.4
        ]
       },
       "rows": [
        [
         "$\\angle BDC+y=x\\quad\\text{(exterior angle of BCD)}$"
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
         157.0
        ],
        "ys": [
         692.4,
         708.8
        ]
       },
       "rows": [
        [
         "$\\angle BDC=x-y$"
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
         312.0
        ],
        "ys": [
         712.8,
         729.2
        ]
       },
       "rows": [
        [
         "$\\angle BEC+3y=3x\\quad\\text{(exterior angle of BCE)}$"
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
         733.2,
         749.6
        ]
       },
       "rows": [
        [
         "$\\angle BEC=3(x-y)=3\\angle BDC.\\quad \\text{Yes.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
