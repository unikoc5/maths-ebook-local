const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   39.84,
   239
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
         65,
         126
        ],
        "ys": [
         244,
         262
        ]
       },
       "rows": [
        [
         "$x+90=y$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         65,
         126
        ],
        "ys": [
         270,
         288
        ]
       },
       "rows": [
        [
         "$y=x+90$"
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
   218.84,
   239
  ],
  "ctlRows": 5,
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
         244,
         313
        ],
        "ys": [
         244,
         262
        ]
       },
       "rows": [
        [
         "$a-2=-5c$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         244,
         303
        ],
        "ys": [
         270,
         288
        ]
       },
       "rows": [
        [
         "$5c=2-a$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         244,
         300
        ],
        "ys": [
         296,
         328
        ]
       },
       "rows": [
        [
         "$c=\\dfrac{2-a}{5}$"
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
   391.84,
   239
  ],
  "ctlRows": 5,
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
         417,
         483
        ],
        "ys": [
         244,
         262
        ]
       },
       "rows": [
        [
         "$3p=3q-7$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         417,
         480
        ],
        "ys": [
         270,
         302
        ]
       },
       "rows": [
        [
         "$p=\\dfrac{3q-7}{3}$"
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
   34.84,
   374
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
         60,
         135
        ],
        "ys": [
         379,
         397
        ]
       },
       "rows": [
        [
         "$m+2=-3a$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         60,
         132
        ],
        "ys": [
         405,
         437
        ]
       },
       "rows": [
        [
         "$a=\\dfrac{-m-2}{3}$"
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
   216.84,
   374
  ],
  "ctlRows": 5,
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
         242,
         309
        ],
        "ys": [
         379,
         397
        ]
       },
       "rows": [
        [
         "$mc=A+a$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         242,
         307
        ],
        "ys": [
         405,
         437
        ]
       },
       "rows": [
        [
         "$m=\\dfrac{A+a}{c}$"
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
   392.84,
   374
  ],
  "ctlRows": 5,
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
         418,
         490
        ],
        "ys": [
         379,
         397
        ]
       },
       "rows": [
        [
         "$2p=m-3n$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         418,
         487
        ],
        "ys": [
         405,
         437
        ]
       },
       "rows": [
        [
         "$p=\\dfrac{m-3n}{2}$"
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
   36.84,
   519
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
         62,
         116
        ],
        "ys": [
         524,
         542
        ]
       },
       "rows": [
        [
         "$mgh=P$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         62,
         109
        ],
        "ys": [
         550,
         582
        ]
       },
       "rows": [
        [
         "$h=\\dfrac{P}{mg}$"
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
   194.16,
   519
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
         242,
         312
        ],
        "ys": [
         524,
         542
        ]
       },
       "rows": [
        [
         "$3c=a+4b^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         242,
         309
        ],
        "ys": [
         550,
         585
        ]
       },
       "rows": [
        [
         "$c=\\dfrac{a+4b^2}{3}$"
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
   394.84,
   519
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
         420,
         491
        ],
        "ys": [
         524,
         542
        ]
       },
       "rows": [
        [
         "$2b=2a^2-p$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         420,
         488
        ],
        "ys": [
         550,
         585
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{2a^2-p}{2}$"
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
   33.84,
   637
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
         59,
         137
        ],
        "ys": [
         642,
         660
        ]
       },
       "rows": [
        [
         "$7t=u-30u^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         59,
         134
        ],
        "ys": [
         668,
         703
        ]
       },
       "rows": [
        [
         "$t=\\dfrac{u-30u^2}{7}$"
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
   212.84,
   639
  ],
  "ctlRows": 5,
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
         238,
         312
        ],
        "ys": [
         644,
         662
        ]
       },
       "rows": [
        [
         "$-5t=v-u^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         238,
         302
        ],
        "ys": [
         670,
         688
        ]
       },
       "rows": [
        [
         "$5t=u^2-v$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         238,
         299
        ],
        "ys": [
         696,
         731
        ]
       },
       "rows": [
        [
         "$t=\\dfrac{u^2-v}{5}$"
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
   391.84,
   639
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
         417,
         494
        ],
        "ys": [
         644,
         662
        ]
       },
       "rows": [
        [
         "$3c=f^2+4e^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         417,
         490
        ],
        "ys": [
         670,
         705
        ]
       },
       "rows": [
        [
         "$c=\\dfrac{f^2+4e^2}{3}$"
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
   41.84,
   88
  ],
  "ctlRows": 5,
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
         116
        ],
        "ys": [
         100,
         118
        ]
       },
       "rows": [
        [
         "$dc=2ab$"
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
         107
        ],
        "ys": [
         126,
         158
        ]
       },
       "rows": [
        [
         "$a=\\dfrac{dc}{2b}$"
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
   224.84,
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
         250,
         286
        ],
        "ys": [
         100,
         118
        ]
       },
       "rows": [
        [
         "$vt=d$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         250,
         283
        ],
        "ys": [
         126,
         158
        ]
       },
       "rows": [
        [
         "$t=\\dfrac{d}{v}$"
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
   384.16,
   88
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
         432,
         497
        ],
        "ys": [
         100,
         118
        ]
       },
       "rows": [
        [
         "$Df=a+b$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         432,
         497
        ],
        "ys": [
         126,
         144
        ]
       },
       "rows": [
        [
         "$a=Df-b$"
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
   41.84,
   237
  ],
  "ctlRows": 5,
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
         121
        ],
        "ys": [
         249,
         267
        ]
       },
       "rows": [
        [
         "$3V=a^2h$"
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
         113
        ],
        "ys": [
         275,
         310
        ]
       },
       "rows": [
        [
         "$h=\\dfrac{3V}{a^2}$"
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
   224.84,
   238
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
         250,
         325
        ],
        "ys": [
         250,
         268
        ]
       },
       "rows": [
        [
         "$Fr^2=GMm$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         250,
         307
        ],
        "ys": [
         276,
         311
        ]
       },
       "rows": [
        [
         "$G=\\dfrac{Fr^2}{Mm}$"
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
   406.84,
   237
  ],
  "ctlRows": 5,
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
         432,
         514
        ],
        "ys": [
         249,
         267
        ]
       },
       "rows": [
        [
         "$h(k+1)=-1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         432,
         505
        ],
        "ys": [
         275,
         293
        ]
       },
       "rows": [
        [
         "$hk=-1-h$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         432,
         500
        ],
        "ys": [
         301,
         333
        ]
       },
       "rows": [
        [
         "$k=\\dfrac{-1-h}{h}$"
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
   41.84,
   394
  ],
  "ctlRows": 5,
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
         128
        ],
        "ys": [
         406,
         424
        ]
       },
       "rows": [
        [
         "$xy=5\\times 3$"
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
         109
        ],
        "ys": [
         432,
         464
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{15}{y}$"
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
   224.84,
   394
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
         250,
         322
        ],
        "ys": [
         406,
         424
        ]
       },
       "rows": [
        [
         "$k=2(h+1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         250,
         311
        ],
        "ys": [
         432,
         450
        ]
       },
       "rows": [
        [
         "$k=2h+2$"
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
   406.84,
   393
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
         432,
         500
        ],
        "ys": [
         405,
         423
        ]
       },
       "rows": [
        [
         "$3y=2+2x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         432,
         496
        ],
        "ys": [
         431,
         463
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{3y-2}{2}$"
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
   41.84,
   530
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
         140
        ],
        "ys": [
         542,
         560
        ]
       },
       "rows": [
        [
         "$4-z=2xy^3$"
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
         140
        ],
        "ys": [
         568,
         586
        ]
       },
       "rows": [
        [
         "$z=4-2xy^3$"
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
   205.16,
   528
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
         253,
         341
        ],
        "ys": [
         540,
         558
        ]
       },
       "rows": [
        [
         "$2(a+2)=3a^2b$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         253,
         315
        ],
        "ys": [
         566,
         601
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{2a+4}{3a^2}$"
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
   386.16,
   528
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
         434,
         544
        ],
        "ys": [
         540,
         558
        ]
       },
       "rows": [
        [
         "$3(y+1)=2(2+x)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         434,
         502
        ],
        "ys": [
         565,
         583
        ]
       },
       "rows": [
        [
         "$2x=3y-1$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         434,
         498
        ],
        "ys": [
         590,
         622
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{3y-1}{2}$"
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
   41.84,
   653
  ],
  "ctlRows": 5,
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
         142
        ],
        "ys": [
         665,
         683
        ]
       },
       "rows": [
        [
         "$xy-5x=15$"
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
         691,
         709
        ]
       },
       "rows": [
        [
         "$x(y-5)=15$"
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
         125
        ],
        "ys": [
         717,
         749
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{15}{y-5}$"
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
   226.84,
   651
  ],
  "ctlRows": 5,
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
         252,
         393
        ],
        "ys": [
         663,
         681
        ]
       },
       "rows": [
        [
         "$2(h+1)=k+2k(h+1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         252,
         380
        ],
        "ys": [
         689,
         707
        ]
       },
       "rows": [
        [
         "$2h+2=k+2kh+2k$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         252,
         360
        ],
        "ys": [
         715,
         733
        ]
       },
       "rows": [
        [
         "$k(2h+3)=2h+2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         252,
         317
        ],
        "ys": [
         741,
         773
        ]
       },
       "rows": [
        [
         "$k=\\dfrac{2h+2}{2h+3}$"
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
   410.84,
   652
  ],
  "ctlRows": 5,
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
         436,
         583
        ],
        "ys": [
         664,
         682
        ]
       },
       "rows": [
        [
         "$x-3x(y+2)=3y(y+2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         436,
         576
        ],
        "ys": [
         690,
         708
        ]
       },
       "rows": [
        [
         "$x-3xy-6x=3y^2+6y$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         436,
         565
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$x(-3y-5)=3y^2+6y$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         436,
         512
        ],
        "ys": [
         742,
         777
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{3y^2+6y}{-3y-5}$"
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
   230.84,
   88
  ],
  "ctlRows": 5,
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
         256,
         325
        ],
        "ys": [
         93,
         111
        ]
       },
       "rows": [
        [
         "$v=x(b-c)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         256,
         312
        ],
        "ys": [
         119,
         151
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{v}{b-c}$"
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
   413.84,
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
         439,
         518
        ],
        "ys": [
         93,
         111
        ]
       },
       "rows": [
        [
         "$xy=a(p-k)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         439,
         497
        ],
        "ys": [
         119,
         151
        ]
       },
       "rows": [
        [
         "$a=\\dfrac{xy}{p-k}$"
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
   19.16,
   223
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
         67,
         163
        ],
        "ys": [
         228,
         246
        ]
       },
       "rows": [
        [
         "$R=5b+cb+fb$"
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
         162
        ],
        "ys": [
         254,
         272
        ]
       },
       "rows": [
        [
         "$R=b(5+c+f)$"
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
         280,
         312
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{R}{5+c+f}$"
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
   208.16,
   223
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
         256,
         359
        ],
        "ys": [
         228,
         246
        ]
       },
       "rows": [
        [
         "$v=bx-cx+u^2x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         256,
         354
        ],
        "ys": [
         254,
         272
        ]
       },
       "rows": [
        [
         "$v=x(b-c+u^2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         256,
         340
        ],
        "ys": [
         280,
         315
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{v}{b-c+u^2}$"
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
   391.16,
   223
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
         439,
         537
        ],
        "ys": [
         228,
         246
        ]
       },
       "rows": [
        [
         "$ab+bc-bd=cd$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         439,
         536
        ],
        "ys": [
         254,
         272
        ]
       },
       "rows": [
        [
         "$b(a+c-d)=cd$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         439,
         517
        ],
        "ys": [
         280,
         312
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{cd}{a+c-d}$"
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
   19.16,
   354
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
         67,
         140
        ],
        "ys": [
         359,
         377
        ]
       },
       "rows": [
        [
         "$5y=ac+ay$"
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
         140
        ],
        "ys": [
         380,
         398
        ]
       },
       "rows": [
        [
         "$5y-ay=ac$"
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
         144
        ],
        "ys": [
         401,
         419
        ]
       },
       "rows": [
        [
         "$y(5-a)=ac$"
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
         124
        ],
        "ys": [
         422,
         454
        ]
       },
       "rows": [
        [
         "$y=\\dfrac{ac}{5-a}$"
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
   207.16,
   354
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
         255,
         353
        ],
        "ys": [
         359,
         377
        ]
       },
       "rows": [
        [
         "$ab-bc=ed+eb$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         255,
         353
        ],
        "ys": [
         380,
         398
        ]
       },
       "rows": [
        [
         "$ab-bc-eb=ed$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         255,
         352
        ],
        "ys": [
         401,
         419
        ]
       },
       "rows": [
        [
         "$b(a-c-e)=ed$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         255,
         332
        ],
        "ys": [
         422,
         454
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{ed}{a-c-e}$"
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
   414.84,
   355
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
         440,
         542
        ],
        "ys": [
         360,
         378
        ]
       },
       "rows": [
        [
         "$ckx^2=u^5c-u^2d^4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         440,
         552
        ],
        "ys": [
         381,
         399
        ]
       },
       "rows": [
        [
         "$ckx^2-u^5c=-u^2d^4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         440,
         557
        ],
        "ys": [
         402,
         420
        ]
       },
       "rows": [
        [
         "$c(kx^2-u^5)=-u^2d^4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         440,
         525
        ],
        "ys": [
         423,
         458
        ]
       },
       "rows": [
        [
         "$c=-\\dfrac{u^2d^4}{kx^2-u^5}$"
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
   41.84,
   484
  ],
  "ctlRows": 5,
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
         179
        ],
        "ys": [
         489,
         507
        ]
       },
       "rows": [
        [
         "$ax+ay=Dc+Dy$"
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
         179
        ],
        "ys": [
         515,
         533
        ]
       },
       "rows": [
        [
         "$ay-Dy=Dc-ax$"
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
         182
        ],
        "ys": [
         541,
         559
        ]
       },
       "rows": [
        [
         "$y(a-D)=Dc-ax$"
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
         142
        ],
        "ys": [
         567,
         599
        ]
       },
       "rows": [
        [
         "$y=\\dfrac{Dc-ax}{a-D}$"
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
   335.84,
   484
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
         361,
         511
        ],
        "ys": [
         489,
         507
        ]
       },
       "rows": [
        [
         "$-7xa+7xd=Pxa-Pxg$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         361,
         501
        ],
        "ys": [
         515,
         533
        ]
       },
       "rows": [
        [
         "$Pxa+7xa=7xd+Pxg$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         361,
         499
        ],
        "ys": [
         541,
         559
        ]
       },
       "rows": [
        [
         "$ax(P+7)=x(7d+Pg)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         361,
         435
        ],
        "ys": [
         567,
         599
        ]
       },
       "rows": [
        [
         "$a=\\dfrac{7d+Pg}{P+7}$"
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
   41.84,
   632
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
         204
        ],
        "ys": [
         637,
         655
        ]
       },
       "rows": [
        [
         "$Qyx+Qyg=Kx+Kf$"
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
         204
        ],
        "ys": [
         663,
         681
        ]
       },
       "rows": [
        [
         "$Qyx-Kx=Kf-Qyg$"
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
         207
        ],
        "ys": [
         689,
         707
        ]
       },
       "rows": [
        [
         "$x(Qy-K)=Kf-Qyg$"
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
         155
        ],
        "ys": [
         715,
         747
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{Kf-Qyg}{Qy-K}$"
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
   341.84,
   636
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
         367,
         529
        ],
        "ys": [
         641,
         659
        ]
       },
       "rows": [
        [
         "$Ax^2f-Ax^2u=gy^2u-gy^2k$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         367,
         529
        ],
        "ys": [
         667,
         685
        ]
       },
       "rows": [
        [
         "$Ax^2f+gy^2k=gy^2u+Ax^2u$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         367,
         531
        ],
        "ys": [
         693,
         711
        ]
       },
       "rows": [
        [
         "$u(Ax^2+gy^2)=Ax^2f+gy^2k$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         367,
         467
        ],
        "ys": [
         719,
         754
        ]
       },
       "rows": [
        [
         "$u=\\dfrac{Ax^2f+gy^2k}{Ax^2+gy^2}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q40",
  "ctlAt": [
   217.84,
   94
  ],
  "ctlRows": 5,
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
         243,
         334
        ],
        "ys": [
         106,
         124
        ]
       },
       "rows": [
        [
         "$3x+xy=3-y$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         334
        ],
        "ys": [
         127,
         145
        ]
       },
       "rows": [
        [
         "$xy+y=3-3x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         344
        ],
        "ys": [
         148,
         166
        ]
       },
       "rows": [
        [
         "$y(x+1)=3-3x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         307
        ],
        "ys": [
         169,
         201
        ]
       },
       "rows": [
        [
         "$y=\\dfrac{3-3x}{x+1}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q41",
  "ctlAt": [
   396.84,
   93
  ],
  "ctlRows": 5,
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
         422,
         505
        ],
        "ys": [
         105,
         123
        ]
       },
       "rows": [
        [
         "$pm-pa=ma$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         505
        ],
        "ys": [
         126,
         144
        ]
       },
       "rows": [
        [
         "$ma+pa=pm$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         509
        ],
        "ys": [
         147,
         165
        ]
       },
       "rows": [
        [
         "$a(m+p)=pm$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         484
        ],
        "ys": [
         168,
         200
        ]
       },
       "rows": [
        [
         "$a=\\dfrac{pm}{m+p}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q42",
  "ctlAt": [
   7.16,
   224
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
         119
        ],
        "ys": [
         238,
         256
        ]
       },
       "rows": [
        [
         "$5pt=3-p$"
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
         119
        ],
        "ys": [
         259,
         277
        ]
       },
       "rows": [
        [
         "$5pt+p=3$"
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
         130
        ],
        "ys": [
         280,
         298
        ]
       },
       "rows": [
        [
         "$p(5t+1)=3$"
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
         116
        ],
        "ys": [
         301,
         333
        ]
       },
       "rows": [
        [
         "$p=\\dfrac{3}{5t+1}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q43",
  "ctlAt": [
   195.16,
   226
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
         243,
         333
        ],
        "ys": [
         238,
         256
        ]
       },
       "rows": [
        [
         "$bmn+m^2=an$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         333
        ],
        "ys": [
         259,
         277
        ]
       },
       "rows": [
        [
         "$an-bmn=m^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         335
        ],
        "ys": [
         280,
         298
        ]
       },
       "rows": [
        [
         "$n(a-bm)=m^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         312
        ],
        "ys": [
         301,
         336
        ]
       },
       "rows": [
        [
         "$n=\\dfrac{m^2}{a-bm}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q44",
  "ctlAt": [
   374.16,
   227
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
         422,
         525
        ],
        "ys": [
         239,
         257
        ]
       },
       "rows": [
        [
         "$rn-ra=2b+2n$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         525
        ],
        "ys": [
         260,
         278
        ]
       },
       "rows": [
        [
         "$rn-2n=2b+ra$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         527
        ],
        "ys": [
         281,
         299
        ]
       },
       "rows": [
        [
         "$n(r-2)=2b+ra$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         492
        ],
        "ys": [
         302,
         334
        ]
       },
       "rows": [
        [
         "$n=\\dfrac{2b+ra}{r-2}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q45",
  "ctlAt": [
   7.16,
   363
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
         141
        ],
        "ys": [
         375,
         393
        ]
       },
       "rows": [
        [
         "$Gxy=ay+ax$"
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
         144
        ],
        "ys": [
         401,
         419
        ]
       },
       "rows": [
        [
         "$a(x+y)=Gxy$"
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
         113
        ],
        "ys": [
         427,
         459
        ]
       },
       "rows": [
        [
         "$a=\\dfrac{Gxy}{x+y}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q46",
  "ctlAt": [
   217.84,
   363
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
         243,
         346
        ],
        "ys": [
         375,
         393
        ]
       },
       "rows": [
        [
         "$2x^2y^2=2cy+3cx$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         351
        ],
        "ys": [
         401,
         419
        ]
       },
       "rows": [
        [
         "$c(2y+3x)=2x^2y^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         243,
         313
        ],
        "ys": [
         427,
         462
        ]
       },
       "rows": [
        [
         "$c=\\dfrac{2x^2y^2}{2y+3x}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q47",
  "ctlAt": [
   396.84,
   364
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
         422,
         531
        ],
        "ys": [
         376,
         394
        ]
       },
       "rows": [
        [
         "$48x^3y^2=15b+2bx$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         536
        ],
        "ys": [
         402,
         420
        ]
       },
       "rows": [
        [
         "$b(15+2x)=48x^3y^2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         422,
         491
        ],
        "ys": [
         428,
         463
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{48x^3y^2}{15+2x}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q48",
  "ctlAt": [
   34.84,
   494
  ],
  "ctlRows": 6,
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
         60,
         128
        ],
        "ys": [
         506,
         524
        ]
       },
       "rows": [
        [
         "$pr+qt=tr$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         60,
         128
        ],
        "ys": [
         532,
         550
        ]
       },
       "rows": [
        [
         "$tr-qt=pr$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         60,
         134
        ],
        "ys": [
         558,
         576
        ]
       },
       "rows": [
        [
         "$t(r-q)=pr$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         60,
         114
        ],
        "ys": [
         584,
         616
        ]
       },
       "rows": [
        [
         "$t=\\dfrac{pr}{r-q}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q49",
  "ctlAt": [
   227.84,
   497
  ],
  "ctlRows": 5,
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
         253,
         336
        ],
        "ys": [
         509,
         527
        ]
       },
       "rows": [
        [
         "$3bc-2ac=ab$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         253,
         336
        ],
        "ys": [
         535,
         553
        ]
       },
       "rows": [
        [
         "$3bc-ab=2ac$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         253,
         340
        ],
        "ys": [
         561,
         579
        ]
       },
       "rows": [
        [
         "$b(3c-a)=2ac$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         253,
         315
        ],
        "ys": [
         587,
         619
        ]
       },
       "rows": [
        [
         "$b=\\dfrac{2ac}{3c-a}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q50",
  "ctlAt": [
   398.84,
   499
  ],
  "ctlRows": 5,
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
         424,
         502
        ],
        "ys": [
         511,
         529
        ]
       },
       "rows": [
        [
         "$fv-uf=uv$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         424,
         502
        ],
        "ys": [
         537,
         555
        ]
       },
       "rows": [
        [
         "$fv=uf+uv$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         424,
         504
        ],
        "ys": [
         563,
         581
        ]
       },
       "rows": [
        [
         "$u(f+v)=fv$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         424,
         483
        ],
        "ys": [
         589,
         621
        ]
       },
       "rows": [
        [
         "$u=\\dfrac{fv}{f+v}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q51",
  "ctlAt": [
   34.84,
   651
  ],
  "ctlRows": 6,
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
         166
        ],
        "ys": [
         663,
         681
        ]
       },
       "rows": [
        [
         "$2y(x-y)=6+4$"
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
         152
        ],
        "ys": [
         689,
         707
        ]
       },
       "rows": [
        [
         "$2xy-2y^2=10$"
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
         133
        ],
        "ys": [
         715,
         733
        ]
       },
       "rows": [
        [
         "$xy=5+y^2$"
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
         129
        ],
        "ys": [
         741,
         776
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{5+y^2}{y}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 },
 {
  "id": "q52",
  "ctlAt": [
   302.84,
   653
  ],
  "ctlRows": 5,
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
         441
        ],
        "ys": [
         665,
         683
        ]
       },
       "rows": [
        [
         "$2y(a-b)=4x-x$"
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
         418
        ],
        "ys": [
         691,
         709
        ]
       },
       "rows": [
        [
         "$3x=2y(a-b)$"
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
         414
        ],
        "ys": [
         717,
         752
        ]
       },
       "rows": [
        [
         "$x=\\dfrac{2}{3}y(a-b)$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
