const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   41.84,
   291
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
         131
        ],
        "ys": [
         303,
         335
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2x}{14}+\\dfrac{7x}{14}$"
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
         128
        ],
        "ys": [
         341,
         373
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2x+7x}{14}$"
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
         98
        ],
        "ys": [
         379,
         411
        ]
       },
       "rows": [
        [
         "$=\\dfrac{9x}{14}$"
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
   219.84,
   291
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
         245,
         308
        ],
        "ys": [
         303,
         335
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3y}{6}-\\dfrac{2y}{6}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         245,
         305
        ],
        "ys": [
         341,
         373
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3y-2y}{6}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         245,
         275
        ],
        "ys": [
         379,
         411
        ]
       },
       "rows": [
        [
         "$=\\dfrac{y}{6}$"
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
   393.84,
   291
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
         419,
         482
        ],
        "ys": [
         303,
         335
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4a}{10}+\\dfrac{3a}{10}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         419,
         479
        ],
        "ys": [
         341,
         373
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4a+3a}{10}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         419,
         450
        ],
        "ys": [
         379,
         411
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7a}{10}$"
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
   36.84,
   449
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
         62,
         131
        ],
        "ys": [
         461,
         493
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3p}{21}-\\dfrac{14p}{21}$"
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
         128
        ],
        "ys": [
         501,
         533
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3p-14p}{21}$"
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
         541,
         573
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{11p}{21}$"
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
   215.84,
   444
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
         241,
         305
        ],
        "ys": [
         456,
         488
        ]
       },
       "rows": [
        [
         "$=\\dfrac{8k}{12}+\\dfrac{9k}{12}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         241,
         302
        ],
        "ys": [
         496,
         528
        ]
       },
       "rows": [
        [
         "$=\\dfrac{8k+9k}{12}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         241,
         279
        ],
        "ys": [
         536,
         568
        ]
       },
       "rows": [
        [
         "$=\\dfrac{17k}{12}$"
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
   394.84,
   440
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
         420,
         482
        ],
        "ys": [
         452,
         484
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3s}{8}-\\dfrac{4s}{8}$"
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
         479
        ],
        "ys": [
         492,
         524
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3s-4s}{8}$"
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
         454
        ],
        "ys": [
         532,
         564
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{s}{8}$"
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
   35.84,
   610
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
         61,
         107
        ],
        "ys": [
         622,
         654
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2+3}{x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         61,
         91
        ],
        "ys": [
         662,
         694
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5}{x}$"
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
   215.84,
   606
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
         241,
         305
        ],
        "ys": [
         618,
         650
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2}{2x}+\\dfrac{3}{2x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         241,
         287
        ],
        "ys": [
         658,
         690
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2+3}{2x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         241,
         272
        ],
        "ys": [
         698,
         730
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5}{2x}$"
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
   393.84,
   605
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
         419,
         483
        ],
        "ys": [
         617,
         649
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x}{2x}+\\dfrac{2}{2x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         419,
         466
        ],
        "ys": [
         657,
         689
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x+2}{2x}$"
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
         131
        ],
        "ys": [
         100,
         132
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2}{2x}-\\dfrac{x}{2x}$"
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
         114
        ],
        "ys": [
         140,
         172
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2-x}{2x}$"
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
   88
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
         238,
         300
        ],
        "ys": [
         100,
         132
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5q}{pq}+\\dfrac{3p}{pq}$"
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
         297
        ],
        "ys": [
         140,
         172
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5q+3p}{pq}$"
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
   388.84,
   87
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
         414,
         476
        ],
        "ys": [
         99,
         131
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4q}{pq}+\\dfrac{3p}{pq}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         414,
         473
        ],
        "ys": [
         139,
         171
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4q+3p}{pq}$"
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
   232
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
         129
        ],
        "ys": [
         244,
         276
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4t}{2s}-\\dfrac{t}{2s}$"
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
         116
        ],
        "ys": [
         280,
         312
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4t-t}{2s}$"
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
         97
        ],
        "ys": [
         316,
         348
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3t}{2s}$"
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
   212.84,
   233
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
         300
        ],
        "ys": [
         245,
         277
        ]
       },
       "rows": [
        [
         "$=\\dfrac{10}{2b}-\\dfrac{1}{2b}$"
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
         291
        ],
        "ys": [
         280,
         312
        ]
       },
       "rows": [
        [
         "$=\\dfrac{10-1}{2b}$"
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
         268
        ],
        "ys": [
         315,
         347
        ]
       },
       "rows": [
        [
         "$=\\dfrac{9}{2b}$"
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
   392.84,
   233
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
         480
        ],
        "ys": [
         245,
         277
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3a}{3b}+\\dfrac{c}{3b}$"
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
         470
        ],
        "ys": [
         285,
         317
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3a+c}{3b}$"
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
   376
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
         129
        ],
        "ys": [
         388,
         423
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3a}{a^2}+\\dfrac{2}{a^2}$"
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
         120
        ],
        "ys": [
         431,
         466
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3a+2}{a^2}$"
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
   212.84,
   377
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
         296
        ],
        "ys": [
         389,
         424
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5}{b^2}-\\dfrac{b}{b^2}$"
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
         283
        ],
        "ys": [
         432,
         467
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5-b}{b^2}$"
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
   392.84,
   377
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
         480
        ],
        "ys": [
         389,
         424
        ]
       },
       "rows": [
        [
         "$=\\dfrac{6d}{d^2}-\\dfrac{1}{d^2}$"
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
         471
        ],
        "ys": [
         432,
         467
        ]
       },
       "rows": [
        [
         "$=\\dfrac{6d-1}{d^2}$"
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
   506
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
         151
        ],
        "ys": [
         518,
         553
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{1}{9y^2}+\\dfrac{6}{9y^2}$"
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
         123
        ],
        "ys": [
         556,
         591
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-1+6}{9y^2}$"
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
         594,
         629
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5}{9y^2}$"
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
   210.84,
   504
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
         236,
         314
        ],
        "ys": [
         516,
         548
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3}{6xy}-\\dfrac{4}{6xy}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         236,
         282
        ],
        "ys": [
         556,
         588
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3-4}{6xy}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         236,
         284
        ],
        "ys": [
         596,
         628
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{1}{6xy}$"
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
   392.84,
   501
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
         495
        ],
        "ys": [
         513,
         545
        ]
       },
       "rows": [
        [
         "$=\\dfrac{6}{12x}+\\dfrac{9}{12x}$"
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
         456
        ],
        "ys": [
         553,
         585
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15}{12x}$"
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
         449
        ],
        "ys": [
         593,
         625
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5}{4x}$"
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
   47.84,
   659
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
         73,
         190
        ],
        "ys": [
         671,
         703
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15}{30x}-\\dfrac{10}{30x}+\\dfrac{24}{30x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         73,
         161
        ],
        "ys": [
         711,
         743
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15-10+24}{30x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         73,
         111
        ],
        "ys": [
         751,
         783
        ]
       },
       "rows": [
        [
         "$=\\dfrac{29}{30x}$"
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
   216.84,
   657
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
         349
        ],
        "ys": [
         669,
         701
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{18}{6k}+\\dfrac{3}{6k}-\\dfrac{4}{6k}$"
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
         327
        ],
        "ys": [
         709,
         741
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-18+3-4}{6k}$"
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
         283
        ],
        "ys": [
         749,
         781
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{19}{6k}$"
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
   396.84,
   656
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
         537
        ],
        "ys": [
         668,
         700
        ]
       },
       "rows": [
        [
         "$=\\dfrac{36}{48a}-\\dfrac{40}{48a}+\\dfrac{11}{48a}$"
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
         510
        ],
        "ys": [
         708,
         740
        ]
       },
       "rows": [
        [
         "$=\\dfrac{36-40+11}{48a}$"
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
         459
        ],
        "ys": [
         748,
         780
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7}{48a}$"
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
   90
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
         195
        ],
        "ys": [
         102,
         137
        ]
       },
       "rows": [
        [
         "$=\\dfrac{10}{5(y-1)}+\\dfrac{3}{5(y-1)}$"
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
         130
        ],
        "ys": [
         140,
         175
        ]
       },
       "rows": [
        [
         "$=\\dfrac{10+3}{5(y-1)}$"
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
         130
        ],
        "ys": [
         178,
         213
        ]
       },
       "rows": [
        [
         "$=\\dfrac{13}{5(y-1)}$"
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
   225.84,
   90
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
         251,
         381
        ],
        "ys": [
         102,
         137
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15}{5(f+1)}-\\dfrac{4}{5(f+1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         251,
         315
        ],
        "ys": [
         140,
         175
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15-4}{5(f+1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         251,
         315
        ],
        "ys": [
         178,
         213
        ]
       },
       "rows": [
        [
         "$=\\dfrac{11}{5(f+1)}$"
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
   404.84,
   90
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
         430,
         571
        ],
        "ys": [
         102,
         137
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7}{21(d-1)}+\\dfrac{9}{21(d-1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         430,
         500
        ],
        "ys": [
         140,
         175
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7+9}{21(d-1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         430,
         500
        ],
        "ys": [
         178,
         213
        ]
       },
       "rows": [
        [
         "$=\\dfrac{16}{21(d-1)}$"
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
   41.84,
   242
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
         137
        ],
        "ys": [
         254,
         289
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3-5}{15(y-1)}$"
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
         147
        ],
        "ys": [
         297,
         332
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{2}{15(y-1)}$"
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
   228.84,
   242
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
         254,
         345
        ],
        "ys": [
         254,
         289
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5\\times 4-3\\times 3}{12(2y-1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         254,
         330
        ],
        "ys": [
         297,
         332
        ]
       },
       "rows": [
        [
         "$=\\dfrac{20-9}{12(2y-1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         254,
         330
        ],
        "ys": [
         340,
         375
        ]
       },
       "rows": [
        [
         "$=\\dfrac{11}{12(2y-1)}$"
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
   404.84,
   242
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
         430,
         567
        ],
        "ys": [
         254,
         289
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5c}{10(b-c)}+\\dfrac{2b}{10(b-c)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         430,
         498
        ],
        "ys": [
         297,
         332
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5c+2b}{10(b-c)}$"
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
   228.84,
   406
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
         254,
         348
        ],
        "ys": [
         418,
         453
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5x-4(x-2)}{x(x-2)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         254,
         338
        ],
        "ys": [
         456,
         491
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5x-4x+8}{x(x-2)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         254,
         319
        ],
        "ys": [
         494,
         529
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x+8}{x(x-2)}$"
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
   415.84,
   407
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
         441,
         527
        ],
        "ys": [
         419,
         454
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2a-(a+1)}{a(a+1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         441,
         517
        ],
        "ys": [
         457,
         492
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2a-a-1}{a(a+1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         441,
         505
        ],
        "ys": [
         495,
         530
        ]
       },
       "rows": [
        [
         "$=\\dfrac{a-1}{a(a+1)}$"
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
   41.84,
   562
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
         164
        ],
        "ys": [
         574,
         609
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2(1-2b)+4b}{b(1-2b)}$"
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
         147
        ],
        "ys": [
         612,
         647
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2-4b+4b}{b(1-2b)}$"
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
         135
        ],
        "ys": [
         650,
         685
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2}{b(1-2b)}$"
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
   227.84,
   559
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
         360
        ],
        "ys": [
         571,
         606
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3(4x+3)-12x}{2x(4x+3)}$"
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
         350
        ],
        "ys": [
         610,
         645
        ]
       },
       "rows": [
        [
         "$=\\dfrac{12x+9-12x}{2x(4x+3)}$"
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
         331
        ],
        "ys": [
         649,
         684
        ]
       },
       "rows": [
        [
         "$=\\dfrac{9}{2x(4x+3)}$"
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
   418.84,
   557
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
         444,
         570
        ],
        "ys": [
         569,
         604
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3(x-4)-3(x-2)}{2(x-2)(x-4)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         444,
         548
        ],
        "ys": [
         609,
         644
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-6}{2(x-2)(x-4)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         444,
         551
        ],
        "ys": [
         649,
         684
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{3}{(x-2)(x-4)}$"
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
   19.16,
   713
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
         193
        ],
        "ys": [
         725,
         760
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2(x-4)-5(x+3)}{10(x+3)(x-4)}$"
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
         177
        ],
        "ys": [
         768,
         803
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-3x-23}{10(x+3)(x-4)}$"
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
   213.84,
   713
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
         239,
         400
        ],
        "ys": [
         725,
         760
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+2)(x+4)+x(x+3)}{x(x+3)(x+2)(x+4)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         239,
         384
        ],
        "ys": [
         768,
         803
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2x^2+9x+8}{x(x+2)(x+3)(x+4)}$"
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
   401.84,
   713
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
         427,
         530
        ],
        "ys": [
         725,
         760
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4y-2(y-2)}{y(y-1)(y-2)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         427,
         530
        ],
        "ys": [
         768,
         803
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2(y+2)}{y(y-1)(y-2)}$"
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
   41.84,
   89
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
         164
        ],
        "ys": [
         101,
         136
        ]
       },
       "rows": [
        [
         "$=2x\\left(\\dfrac{x+2-x}{x(x+2)}\\right)$"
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
         132
        ],
        "ys": [
         144,
         179
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4x}{x(x+2)}$"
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
         114
        ],
        "ys": [
         187,
         219
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4}{x+2}$"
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
   338.84,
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
         364,
         484
        ],
        "ys": [
         100,
         132
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x}{x-1}-\\dfrac{1}{x+1}\\times x$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         492
        ],
        "ys": [
         140,
         175
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x(x+1)-x(x-1)}{(x-1)(x+1)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         461
        ],
        "ys": [
         183,
         218
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2x}{(x-1)(x+1)}$"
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
   41.84,
   251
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
         67,
         279
        ],
        "ys": [
         263,
         298
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+1)(x-1)}{(x+3)(x+4)}\\times \\dfrac{3(x+3)}{x+1}-\\dfrac{5}{x+4}$"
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
         180
        ],
        "ys": [
         301,
         336
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3(x-1)}{x+4}-\\dfrac{5}{x+4}$"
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
         143
        ],
        "ys": [
         339,
         371
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3x-3-5}{x+4}$"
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
         121
        ],
        "ys": [
         374,
         406
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3x-8}{x+4}$"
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
   338.84,
   250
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
         364,
         537
        ],
        "ys": [
         262,
         297
        ]
       },
       "rows": [
        [
         "$=1-\\dfrac{a^2-a-1}{a-1}\\times \\dfrac{(a-1)^2}{a^2-a-1}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         440
        ],
        "ys": [
         305,
         323
        ]
       },
       "rows": [
        [
         "$=1-(a-1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         407
        ],
        "ys": [
         331,
         349
        ]
       },
       "rows": [
        [
         "$=2-a$"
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
   41.84,
   429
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
         209
        ],
        "ys": [
         441,
         476
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2x+y}{x-y}\\times \\dfrac{2(y-x)}{y}-1$"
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
         170
        ],
        "ys": [
         484,
         519
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{2(2x+y)}{y}-1$"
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
         138
        ],
        "ys": [
         527,
         559
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{4x+3y}{y}$"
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
   338.84,
   431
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
         364,
         539
        ],
        "ys": [
         443,
         478
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5(x-1)-6(x+3)}{(x+3)(x-1)}\\div\\dfrac{8-2}{x-1}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         510
        ],
        "ys": [
         486,
         521
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-x-23}{(x+3)(x-1)}\\times \\dfrac{x-1}{6}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         428
        ],
        "ys": [
         529,
         564
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-x-23}{6(x+3)}$"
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
   41.84,
   613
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
         67,
         219
        ],
        "ys": [
         625,
         660
        ]
       },
       "rows": [
        [
         "$=\\dfrac{1-x}{x+1}\\times \\dfrac{3(x+1)}{x(x-1)}-\\dfrac{1}{3x^2}$"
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
         668,
         703
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{3}{x}-\\dfrac{1}{3x^2}$"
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
         131
        ],
        "ys": [
         711,
         746
        ]
       },
       "rows": [
        [
         "$=\\dfrac{-9x-1}{3x^2}$"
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
         131
        ],
        "ys": [
         754,
         789
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{9x+1}{3x^2}$"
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
   338.84,
   625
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
         364,
         499
        ],
        "ys": [
         637,
         672
        ]
       },
       "rows": [
        [
         "$=2+\\dfrac{3}{2(x+2)}\\times \\dfrac{x+2}{x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         418
        ],
        "ys": [
         680,
         712
        ]
       },
       "rows": [
        [
         "$=2+\\dfrac{3}{2x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         364,
         418
        ],
        "ys": [
         720,
         752
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4x+3}{2x}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
