const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   38.84,
   81
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         64,
         163
        ],
        "ys": [
         122,
         140
        ]
       },
       "rows": [
        [
         "$(a)\\quad 6=3(3+c)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         64,
         146
        ],
        "ys": [
         148,
         166
        ]
       },
       "rows": [
        [
         "$\\phantom{(a)}\\quad 2=3+c$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         64,
         134
        ],
        "ys": [
         174,
         192
        ]
       },
       "rows": [
        [
         "$\\phantom{(a)}\\quad c=-1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         64,
         162
        ],
        "ys": [
         204,
         222
        ]
       },
       "rows": [
        [
         "$(b)\\quad 8=3(5+c)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         64,
         185
        ],
        "ys": [
         230,
         265
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad c=\\dfrac{8}{3}-5=-\\dfrac{7}{3}$"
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
   310.84,
   83
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         336,
         393
        ],
        "ys": [
         107,
         125
        ]
       },
       "rows": [
        [
         "$110=10I$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         336,
         383
        ],
        "ys": [
         133,
         165
        ]
       },
       "rows": [
        [
         "$I=\\dfrac{110}{10}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         336,
         374
        ],
        "ys": [
         173,
         191
        ]
       },
       "rows": [
        [
         "$I=11$"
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
   40.84,
   341
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         66,
         120
        ],
        "ys": [
         374,
         409
        ]
       },
       "rows": [
        [
         "$A=\\dfrac{2(3)}{2}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         66,
         100
        ],
        "ys": [
         417,
         435
        ]
       },
       "rows": [
        [
         "$A=3$"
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
   311.84,
   338
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         337,
         404
        ],
        "ys": [
         362,
         380
        ]
       },
       "rows": [
        [
         "$10=3y+1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         337,
         375
        ],
        "ys": [
         388,
         406
        ]
       },
       "rows": [
        [
         "$3y=9$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         337,
         368
        ],
        "ys": [
         414,
         432
        ]
       },
       "rows": [
        [
         "$y=3$"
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
   41.84,
   507
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         67,
         168
        ],
        "ys": [
         531,
         549
        ]
       },
       "rows": [
        [
         "$30+b+90=210$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         67,
         145
        ],
        "ys": [
         557,
         575
        ]
       },
       "rows": [
        [
         "$b=210-120$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         67,
         103
        ],
        "ys": [
         583,
         601
        ]
       },
       "rows": [
        [
         "$b=90$"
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
   293.16,
   505
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         341,
         413
        ],
        "ys": [
         536,
         571
        ]
       },
       "rows": [
        [
         "$4=\\dfrac{3(8-b)}{2(3)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         341,
         393
        ],
        "ys": [
         579,
         597
        ]
       },
       "rows": [
        [
         "$8=8-b$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         341,
         371
        ],
        "ys": [
         605,
         623
        ]
       },
       "rows": [
        [
         "$b=0$"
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
   45.84,
   660
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         71,
         144
        ],
        "ys": [
         691,
         726
        ]
       },
       "rows": [
        [
         "$y=\\dfrac{2+5}{2(5)-3}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         71,
         129
        ],
        "ys": [
         734,
         766
        ]
       },
       "rows": [
        [
         "$y=\\dfrac{7}{7}=1$"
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
   321.84,
   654
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         347,
         458
        ],
        "ys": [
         704,
         727
        ]
       },
       "rows": [
        [
         "$9=3u+\\tfrac{1}{2}(-8)(3^2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         347,
         414
        ],
        "ys": [
         735,
         753
        ]
       },
       "rows": [
        [
         "$9=3u-36$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         347,
         419
        ],
        "ys": [
         761,
         793
        ]
       },
       "rows": [
        [
         "$u=\\dfrac{45}{3}=15$"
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
   32.84,
   90
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         58,
         121
        ],
        "ys": [
         121,
         153
        ]
       },
       "rows": [
        [
         "$4=\\dfrac{14}{b}-3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         58,
         177
        ],
        "ys": [
         161,
         179
        ]
       },
       "rows": [
        [
         "$7b=14\\quad\\Rightarrow\\quad b=2$"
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
   307.84,
   88
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         333,
         412
        ],
        "ys": [
         120,
         152
        ]
       },
       "rows": [
        [
         "$0=\\dfrac{3}{d-2}-1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         333,
         463
        ],
        "ys": [
         160,
         178
        ]
       },
       "rows": [
        [
         "$d-2=3\\quad\\Rightarrow\\quad d=5$"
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
   28.84,
   223
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         180
        ],
        "ys": [
         307,
         342
        ]
       },
       "rows": [
        [
         "$(a)\\quad V=\\dfrac{2^2\\times 6}{2}=12$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         136
        ],
        "ys": [
         354,
         389
        ]
       },
       "rows": [
        [
         "$(b)\\quad 24=\\dfrac{3^2h}{2}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         158
        ],
        "ys": [
         397,
         432
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad h=\\dfrac{48}{9}=\\dfrac{16}{3}$"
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
   308.84,
   221
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334,
         489
        ],
        "ys": [
         308,
         343
        ]
       },
       "rows": [
        [
         "$(a)\\quad S=\\dfrac{15}{2}(4+28)=240$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334,
         452
        ],
        "ys": [
         355,
         373
        ]
       },
       "rows": [
        [
         "$(b)\\quad 390=6(a+60)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334,
         453
        ],
        "ys": [
         381,
         399
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad a=65-60=5$"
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
   31.84,
   486
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         150
        ],
        "ys": [
         517,
         535
        ]
       },
       "rows": [
        [
         "$3(10-m)=2m$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         140
        ],
        "ys": [
         543,
         561
        ]
       },
       "rows": [
        [
         "$30-3m=2m$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         106
        ],
        "ys": [
         569,
         587
        ]
       },
       "rows": [
        [
         "$30=5m$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         93
        ],
        "ys": [
         595,
         613
        ]
       },
       "rows": [
        [
         "$m=6$"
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
   308.84,
   486
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334,
         409
        ],
        "ys": [
         517,
         535
        ]
       },
       "rows": [
        [
         "$24h=h-23$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334,
         395
        ],
        "ys": [
         543,
         561
        ]
       },
       "rows": [
        [
         "$23h=-23$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         334,
         376
        ],
        "ys": [
         569,
         587
        ]
       },
       "rows": [
        [
         "$h=-1$"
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
   30.84,
   644
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         145
        ],
        "ys": [
         676,
         694
        ]
       },
       "rows": [
        [
         "$3y+1=4y-1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         145
        ],
        "ys": [
         702,
         720
        ]
       },
       "rows": [
        [
         "$4y-3y=1+1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         87
        ],
        "ys": [
         728,
         746
        ]
       },
       "rows": [
        [
         "$y=2$"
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
   307.84,
   643
  ],
  "ctlRows": 4,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         333,
         396
        ],
        "ys": [
         676,
         708
        ]
       },
       "rows": [
        [
         "$1=\\dfrac{1-2q}{3q-4}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         333,
         421
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$3q-4=1-2q$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         333,
         370
        ],
        "ys": [
         742,
         760
        ]
       },
       "rows": [
        [
         "$5q=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         333,
         364
        ],
        "ys": [
         768,
         786
        ]
       },
       "rows": [
        [
         "$q=1$"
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
   6.16,
   78
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         296
        ],
        "ys": [
         171,
         192
        ]
       },
       "rows": [
        [
         "$(a)\\quad F=\\tfrac{M}{3.28}\\quad\\text{using the printed rule only.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         322
        ],
        "ys": [
         197,
         214
        ]
       },
       "rows": [
        [
         "$(b)(i)\\quad 3.28(10)=32.80\\,\\mathrm m,\\quad3.28(8)=26.24\\,\\mathrm m$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         249
        ],
        "ys": [
         219,
         236
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}(ii)\\quad 32.80\\times 26.24\\approx860.67\\,\\mathrm m^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         54,
         411
        ],
        "ys": [
         241,
         258
        ]
       },
       "rows": [
        [
         "$\\text{Actual conversion}\\quad 1\\,\\mathrm{ft}=0.3048\\,\\mathrm m\\ \\Rightarrow\\ 3.05\\,\\mathrm m,\\ 2.44\\,\\mathrm m,\\ 7.43\\,\\mathrm m^2$"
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
   9.16,
   286
  ],
  "ctlRows": 2,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         198
        ],
        "ys": [
         333,
         354
        ]
       },
       "rows": [
        [
         "$(a)\\quad S_{50}=\\tfrac{50(51)}{2}=1275$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         354
        ],
        "ys": [
         357,
         378
        ]
       },
       "rows": [
        [
         "$(b)\\quad S_{60}-S_{50}=\\tfrac{60(61)}{2}-1275=1830-1275=555$"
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
   10.16,
   401
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         58,
         302
        ],
        "ys": [
         519,
         549
        ]
       },
       "rows": [
        [
         "$(a)\\quad \\dfrac{T}{50}=\\dfrac{2(50)+100}{5(50)}=\\$0.80\\ \\text{per minute}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         58,
         384
        ],
        "ys": [
         554,
         575
        ]
       },
       "rows": [
        [
         "$(b)\\quad \\text{Yes. When }m=0,\\ T=\\tfrac{100}{5}=\\$20\\ \\text{even without calls.}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         58,
         318
        ],
        "ys": [
         580,
         611
        ]
       },
       "rows": [
        [
         "$(c)(i)\\quad 5T=2m+100\\quad\\Rightarrow\\quad m=\\dfrac{5T-100}{2}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         58,
         246
        ],
        "ys": [
         616,
         638
        ]
       },
       "rows": [
        [
         "$\\phantom{(c)}(ii)\\quad m=\\tfrac{5(200)-100}{2}=450\\ \\text{min}$"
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
   7.16,
   667
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         55,
         235
        ],
        "ys": [
         727,
         745
        ]
       },
       "rows": [
        [
         "$(a)\\quad S=350(50)=17\\,500\\ \\text{flags}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         55,
         365
        ],
        "ys": [
         757,
         792
        ]
       },
       "rows": [
        [
         "$(b)\\quad 14\\,000=350n\\quad\\Rightarrow\\quad n=\\dfrac{14\\,000}{350}=40\\ \\text{volunteers}$"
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
   8.16,
   86
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         193
        ],
        "ys": [
         164,
         182
        ]
       },
       "rows": [
        [
         "$(a)\\quad M=10(5)+20(2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         190
        ],
        "ys": [
         190,
         208
        ]
       },
       "rows": [
        [
         "$\\phantom{(a)}\\quad M=50+40=90$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         187
        ],
        "ys": [
         220,
         238
        ]
       },
       "rows": [
        [
         "$(b)\\quad 110=10(3)+20y$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         135
        ],
        "ys": [
         246,
         264
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad 20y=80$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         56,
         225
        ],
        "ys": [
         272,
         290
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad y=4\\ \\text{level two questions}$"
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
   9.16,
   336
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         227
        ],
        "ys": [
         438,
         459
        ]
       },
       "rows": [
        [
         "$(a)\\quad V=\\tfrac{1}{3}(3)(4)(6)=24\\,\\mathrm{cm}^3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         231
        ],
        "ys": [
         462,
         478
        ]
       },
       "rows": [
        [
         "$(b)\\quad V_{\\rm total}=40(24)=960\\,\\mathrm{cm}^3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         269
        ],
        "ys": [
         481,
         502
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad \\tfrac{1}{3}(12^2)h=960\\quad\\Rightarrow\\quad h=20\\,\\mathrm{cm}$"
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
   9.16,
   530
  ],
  "ctlRows": 3,
  "ctlScale": 0.84,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         203
        ],
        "ys": [
         608,
         643
        ]
       },
       "rows": [
        [
         "$(a)\\quad t=\\dfrac{3}{45}\\times 60=4\\ \\text{min}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         280
        ],
        "ys": [
         651,
         669
        ]
       },
       "rows": [
        [
         "$\\phantom{(a)}\\quad F=15+1.4(3)+0.5(4)=\\$21.20$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         304
        ],
        "ys": [
         681,
         699
        ]
       },
       "rows": [
        [
         "$(b)\\quad t=15\\ \\text{min},\\quad26=15+1.4n+0.5(15)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         57,
         243
        ],
        "ys": [
         707,
         742
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}\\quad n=\\dfrac{26-15-7.5}{1.4}=2.5\\,\\mathrm{km}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
