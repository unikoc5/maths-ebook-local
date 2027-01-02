const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   257,
   355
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
         284,
         347
        ],
        "ys": [
         367,
         402
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4a^2b}{4ab\\cdot5b^2}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         284,
         319
        ],
        "ys": [
         410,
         445
        ]
       },
       "rows": [
        [
         "$=\\dfrac{a}{5b^2}$"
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
   436,
   356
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
         462,
         528
        ],
        "ys": [
         368,
         403
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5xy\\cdot3x}{5xy\\cdot8y^3}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         462,
         498
        ],
        "ys": [
         411,
         446
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3x}{8y^3}$"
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
   52.84,
   533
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
         78,
         119
        ],
        "ys": [
         545,
         580
        ]
       },
       "rows": [
        [
         "$=\\dfrac{p^2q}{q^2p^3}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         78,
         108
        ],
        "ys": [
         588,
         620
        ]
       },
       "rows": [
        [
         "$=\\dfrac{1}{pq}$"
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
   310.84,
   527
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
         336,
         378
        ],
        "ys": [
         539,
         574
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3ab}{5a^2b}$"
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
         367
        ],
        "ys": [
         582,
         614
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3}{5a}$"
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
   52.84,
   685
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
         78,
         140
        ],
        "ys": [
         697,
         732
        ]
       },
       "rows": [
        [
         "$=\\dfrac{120x^2y^3}{15xy^4}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         78,
         109
        ],
        "ys": [
         740,
         772
        ]
       },
       "rows": [
        [
         "$=\\dfrac{8x}{y}$"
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
   310.84,
   682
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
         336,
         392
        ],
        "ys": [
         694,
         729
        ]
       },
       "rows": [
        [
         "$=\\dfrac{240xy^4}{120x^5y}$"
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
         372
        ],
        "ys": [
         737,
         772
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2y^3}{x^4}$"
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
   41.84,
   92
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
         104,
         139
        ]
       },
       "rows": [
        [
         "$=\\dfrac{24a^2b^2c^2}{90a^3b^3c}$"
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
         110
        ],
        "ys": [
         147,
         179
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4c}{15ab}$"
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
   308.84,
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
         334,
         431
        ],
        "ys": [
         102,
         137
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5}{20y}\\times (-\\dfrac{9xy}{3x})$"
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
         389
        ],
        "ys": [
         143,
         175
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{45xy}{60xy}$"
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
         368
        ],
        "ys": [
         181,
         213
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{3}{4}$"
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
         162
        ],
        "ys": [
         254,
         289
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15y}{2x}\\times (-\\dfrac{x}{5y^3})$"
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
         127
        ],
        "ys": [
         297,
         332
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{15xy}{10xy^3}$"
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
         340,
         375
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{3}{2y^2}$"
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
   308.84,
   241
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
         410
        ],
        "ys": [
         253,
         288
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4x^2}{6y^3}\\times \\dfrac{2y^2}{12x}$"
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
         384
        ],
        "ys": [
         296,
         331
        ]
       },
       "rows": [
        [
         "$=\\dfrac{8x^2y^2}{72xy^3}$"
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
         365
        ],
        "ys": [
         339,
         371
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x}{9y}$"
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
   41.84,
   423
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
         152
        ],
        "ys": [
         435,
         470
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{4x^3}{3y}\\times \\dfrac{6y^2}{7x^4}$"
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
         478,
         513
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{24x^3y^2}{21x^4y}$"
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
         521,
         553
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{8y}{7x}$"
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
   423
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
         428
        ],
        "ys": [
         435,
         467
        ]
       },
       "rows": [
        [
         "$=\\dfrac{ab}{cd}\\times \\dfrac{bd}{ac}\\times \\dfrac{bc}{ad}$"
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
         386
        ],
        "ys": [
         475,
         510
        ]
       },
       "rows": [
        [
         "$=\\dfrac{ab^3cd}{a^2c^2d^2}$"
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
         371
        ],
        "ys": [
         518,
         553
        ]
       },
       "rows": [
        [
         "$=\\dfrac{b^3}{acd}$"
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
   607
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
         188
        ],
        "ys": [
         619,
         654
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2x^3}{7y^2}\\times \\dfrac{6x^2y}{4xy}\\times \\dfrac{y^3}{10x}$"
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
         129
        ],
        "ys": [
         662,
         697
        ]
       },
       "rows": [
        [
         "$=\\dfrac{12x^5y^4}{280x^2y^3}$"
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
         110
        ],
        "ys": [
         705,
         740
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3x^3y}{70}$"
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
   608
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
         455
        ],
        "ys": [
         620,
         655
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3a}{5b^2}\\times \\dfrac{2ab}{9a^2c}\\times \\dfrac{12b^2}{3a^3}$"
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
         399
        ],
        "ys": [
         663,
         698
        ]
       },
       "rows": [
        [
         "$=\\dfrac{72a^2b^3}{135a^5b^2c}$"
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
         382
        ],
        "ys": [
         706,
         741
        ]
       },
       "rows": [
        [
         "$=\\dfrac{8b}{15a^3c}$"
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
   16.16,
   229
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
         64,
         129
        ],
        "ys": [
         241,
         276
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x(x+3)}{x}$"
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
         108
        ],
        "ys": [
         284,
         302
        ]
       },
       "rows": [
        [
         "$=x+3$"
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
   186.16,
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
         234,
         305
        ],
        "ys": [
         239,
         274
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4x(x-2)}{4x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         234,
         278
        ],
        "ys": [
         282,
         300
        ]
       },
       "rows": [
        [
         "$=x-2$"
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
   361.16,
   230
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
         409,
         480
        ],
        "ys": [
         242,
         277
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3x(x+3)}{x+3}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         409,
         439
        ],
        "ys": [
         284,
         302
        ]
       },
       "rows": [
        [
         "$=3x$"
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
   38.84,
   329.5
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
         64,
         135
        ],
        "ys": [
         345,
         380
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5x(x-2)}{x-2}$"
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
         94
        ],
        "ys": [
         388,
         406
        ]
       },
       "rows": [
        [
         "$=5x$"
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
   208.84,
   329.5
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
         234,
         305
        ],
        "ys": [
         345,
         380
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4x(x-3)}{x(x-3)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         234,
         264
        ],
        "ys": [
         388,
         406
        ]
       },
       "rows": [
        [
         "$=4$"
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
   362.16,
   330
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
         410,
         481
        ],
        "ys": [
         342,
         377
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7x(x+2)}{2x(x+2)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         410,
         466
        ],
        "ys": [
         385,
         417
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7}{2}=3\\tfrac{1}{2}$"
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
   38.84,
   451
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
         64,
         139
        ],
        "ys": [
         463,
         498
        ]
       },
       "rows": [
        [
         "$=\\dfrac{5a(b+3c)}{5ac}$"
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
         115
        ],
        "ys": [
         506,
         538
        ]
       },
       "rows": [
        [
         "$=\\dfrac{b+3c}{c}$"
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
   208.84,
   452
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
         234,
         321
        ],
        "ys": [
         464,
         499
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2m(4m-n)}{4m-n}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         234,
         266
        ],
        "ys": [
         507,
         525
        ]
       },
       "rows": [
        [
         "$=2m$"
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
   385.84,
   451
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
         411,
         490
        ],
        "ys": [
         463,
         498
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7hk(h+k)}{ghk(k+h)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         411,
         441
        ],
        "ys": [
         506,
         538
        ]
       },
       "rows": [
        [
         "$=\\dfrac{7}{g}$"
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
   30.84,
   596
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
         56,
         183
        ],
        "ys": [
         608,
         643
        ]
       },
       "rows": [
        [
         "$=\\dfrac{a(a-1)}{b}\\times \\dfrac{b(b+1)}{a-1}$"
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
         115
        ],
        "ys": [
         651,
         669
        ]
       },
       "rows": [
        [
         "$=a(b+1)$"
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
   186.16,
   595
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
         234,
         356
        ],
        "ys": [
         607,
         642
        ]
       },
       "rows": [
        [
         "$=\\dfrac{2(a{-}2b)}{3(a{+}2b)}{\\times}\\dfrac{5(a{+}2b)}{3(a{-}2b)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         234,
         264
        ],
        "ys": [
         650,
         682
        ]
       },
       "rows": [
        [
         "$=\\dfrac{10}{9}$"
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
   361.16,
   595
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
         409,
         546
        ],
        "ys": [
         607,
         642
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x(2-x)}{3y}\\times \\dfrac{y(5y-2)}{2-x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         409,
         480
        ],
        "ys": [
         650,
         685
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x(5y-2)}{3}$"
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
   39.84,
   716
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
         65,
         163
        ],
        "ys": [
         728,
         763
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+y)(x-y)}{x+y}$"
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
         109
        ],
        "ys": [
         771,
         789
        ]
       },
       "rows": [
        [
         "$=x-y$"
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
   187.16,
   719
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
         235,
         343
        ],
        "ys": [
         731,
         766
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(m+n)(m-n)}{-(m-n)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         235,
         294
        ],
        "ys": [
         774,
         792
        ]
       },
       "rows": [
        [
         "$=-m-n$"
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
   383.84,
   721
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
         409,
         516
        ],
        "ys": [
         743,
         776
        ]
       },
       "rows": [
        [
         "$=\\dfrac{4a-b}{(4a+b)(4a-b)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         409,
         461
        ],
        "ys": [
         779,
         809
        ]
       },
       "rows": [
        [
         "$=\\dfrac{1}{4a+b}$"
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
         269
        ],
        "ys": [
         102,
         137
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+1)(x-1)}{(x-1)^2}\\times (x-1)\\times \\dfrac{1}{x+1}$"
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
         145,
         180
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+1)(x-1)^2}{(x-1)^2(x+1)}$"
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
         188,
         206
        ]
       },
       "rows": [
        [
         "$=1$"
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
   322.84,
   91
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
         348,
         509
        ],
        "ys": [
         103,
         138
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x^2-1}{x-1}\\times \\dfrac{x^2-1}{x+1}\\times \\dfrac{4-x^2}{2+x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         555
        ],
        "ys": [
         146,
         181
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+1)^2(x-1)^2}{(x-1)(x+1)}\\times \\dfrac{(2+x)(2-x)}{2+x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         482
        ],
        "ys": [
         189,
         207
        ]
       },
       "rows": [
        [
         "$=(x+1)(x-1)(2-x)$"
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
   41,
   268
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
         243
        ],
        "ys": [
         280,
         313
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x^2-1}{3x+3}\\times \\dfrac{x^2-16}{x+4}\\times \\dfrac{xy-y^2}{x^2-y^2}$"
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
         291
        ],
        "ys": [
         316,
         349
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+1)(x-1)(x+4)(x-4)y(x-y)}{3(x+1)(x+4)(x+y)(x-y)}$"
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
         219
        ],
        "ys": [
         352,
         385
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x-1}{3}\\times (x-4)\\times \\dfrac{y}{x+y}$"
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
         171
        ],
        "ys": [
         388,
         421
        ]
       },
       "rows": [
        [
         "$=\\dfrac{y(x-1)(x-4)}{3(x+y)}$"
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
   322.84,
   269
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
         348,
         517
        ],
        "ys": [
         281,
         316
        ]
       },
       "rows": [
        [
         "$=\\dfrac{x^2-9}{x+1}\\times \\dfrac{5-5x^2}{x+3}\\times \\dfrac{3x-9}{1-x}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         543
        ],
        "ys": [
         324,
         359
        ]
       },
       "rows": [
        [
         "$=\\dfrac{15(x+3)(x-3)^2(1-x)(1+x)}{(x+1)(x+3)(1-x)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         420
        ],
        "ys": [
         367,
         385
        ]
       },
       "rows": [
        [
         "$=15(x-3)^2$"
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
   41.84,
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
         67,
         265
        ],
        "ys": [
         461,
         496
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x+y)(x-y)}{(x+y)^2}\\times \\dfrac{(x+y)(x-y)}{y(y-x)}$"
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
         504,
         539
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(x-y)^2}{-y(x-y)}$"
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
         547,
         579
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{x-y}{y}$"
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
   322.84,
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
         348,
         482
        ],
        "ys": [
         461,
         496
        ]
       },
       "rows": [
        [
         "$=\\dfrac{1-r}{r(r-1)}\\times \\dfrac{r(xr-1)}{2(1-xr)}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         438
        ],
        "ys": [
         504,
         539
        ]
       },
       "rows": [
        [
         "$=(-\\dfrac{1}{r})\\times (-\\dfrac{r}{2})$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         378
        ],
        "ys": [
         547,
         579
        ]
       },
       "rows": [
        [
         "$=\\dfrac{1}{2}$"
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
   630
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
         267
        ],
        "ys": [
         642,
         677
        ]
       },
       "rows": [
        [
         "$=\\dfrac{a(m+n)}{2(n-m)}\\times \\dfrac{m-n}{m+n}\\times \\dfrac{1}{(am-n)^2}$"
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
         178
        ],
        "ys": [
         685,
         720
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{a}{2}\\times \\dfrac{1}{(am-n)^2}$"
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
         158
        ],
        "ys": [
         728,
         763
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{a}{2(am-n)^2}$"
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
   322.84,
   630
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
         348,
         553
        ],
        "ys": [
         642,
         677
        ]
       },
       "rows": [
        [
         "$=\\dfrac{(3k+2)^2}{4-k}\\times \\dfrac{1}{5(3k+2)}\\times \\dfrac{5}{(k-4)^2}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         450
        ],
        "ys": [
         685,
         720
        ]
       },
       "rows": [
        [
         "$=\\dfrac{3k+2}{(4-k)(k-4)^2}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         348,
         420
        ],
        "ys": [
         728,
         763
        ]
       },
       "rows": [
        [
         "$=-\\dfrac{3k+2}{(k-4)^3}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
