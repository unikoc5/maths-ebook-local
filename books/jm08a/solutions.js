const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13.5px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n.ln[data-q=\"q8\"][data-i=\"0\"]{--px0:300px!important;--py0:372px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q8\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PGNpcmNsZSBjeD0iNTEzLjA0IiBjeT0iMzk2LjkxOTk5OTk5OTk5OTk2IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNTE4LjA0IiB5PSI0MDYuOTE5OTk5OTk5OTk5OTYiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5BPC90ZXh0PjxjaXJjbGUgY3g9IjQ1Ni4zMiIgY3k9IjI4My40OCIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjQ0My4zMiIgeT0iMjgwLjQ4IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QjwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q8\"][data-i=\"1\"]{--px0:300px!important;--py0:372px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q8\"][data-i=\"1\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNTEzLjA0LDM5Ni45MiA0NTYuMzIsMjgzLjQ4IiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q9\"][data-i=\"0\"]{--px0:310px!important;--py0:525px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q9\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PGNpcmNsZSBjeD0iNDUwLjQ0IiBjeT0iNTY0LjU2MDAwMDAwMDAwMDEiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0MzcuNDQiIHk9IjU3Mi41NjAwMDAwMDAwMDAxIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QTwvdGV4dD48Y2lyY2xlIGN4PSI0NTAuNDQiIGN5PSI1MDcuODQwMDAwMDAwMDAwMDMiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0MzcuNDQiIHk9IjUwNC44NDAwMDAwMDAwMDAwMyIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkI8L3RleHQ+PGNpcmNsZSBjeD0iNDkyLjk4IiBjeT0iNTM2LjIiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0OTQuOTgiIHk9IjUzMS4yIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QzwvdGV4dD48Y2lyY2xlIGN4PSI1MzUuNTIiIGN5PSI1MDcuODQwMDAwMDAwMDAwMDMiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI1MzkuNTIiIHk9IjUwMy44NDAwMDAwMDAwMDAwMyIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkQ8L3RleHQ+PGNpcmNsZSBjeD0iNTM1LjUyIiBjeT0iNTY0LjU2MDAwMDAwMDAwMDEiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI1MzkuNTIiIHk9IjU3Mi41NjAwMDAwMDAwMDAxIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+RTwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q9\"][data-i=\"1\"]{--px0:310px!important;--py0:525px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q9\"][data-i=\"1\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDUwLjQ0LDU2NC41NiA0NTAuNDQsNTA3Ljg0IDQ5Mi45OCw1MzYuMjAgNTM1LjUyLDUwNy44NCA1MzUuNTIsNTY0LjU2IiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q10\"][data-i=\"0\"]{--px0:299px!important;--py0:722px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q10\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDI0LjE0LDc0NC44NiA1MDkuMjIsNjg4LjE0IiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxwb2x5bGluZSBwb2ludHM9IjUwOS4yMiw2ODguMTQgNTA5LjIyLDc3My4yMiIgc3Ryb2tlPSIjMDc1NGJkIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48cG9seWxpbmUgcG9pbnRzPSI0MjQuMTQsNzQ0Ljg2IDQyNC4xNCw2NzMuOTYiIHN0cm9rZT0iIzA3NTRiZCIgc3Ryb2tlLXdpZHRoPSIxLjU1IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBmaWxsPSJub25lIi8+PHBvbHlsaW5lIHBvaW50cz0iNDI0LjE0LDc0NC44NiA1MzcuNTgsNzQ0Ljg2IiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxwb2x5bGluZSBwb2ludHM9IjUwOS4yMiw3NzMuMjIgNTM3LjU4LDc0NC44NiIgc3Ryb2tlPSIjMDc1NGJkIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q11\"][data-i=\"0\"]{--px0:300px!important;--py0:164px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q11\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PGNpcmNsZSBjeD0iNDI3Ljk4IiBjeT0iNzMuOSIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjQzMS45OCIgeT0iNjkuOSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPlA8L3RleHQ+PGNpcmNsZSBjeD0iNDQyLjE1OTk5OTk5OTk5OTk3IiBjeT0iMTczLjE2MDAwMDAwMDAwMDAzIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNDI5LjE1OTk5OTk5OTk5OTk3IiB5PSIxODIuMTYwMDAwMDAwMDAwMDMiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5RPC90ZXh0PjxjaXJjbGUgY3g9IjUyNy4yNCIgY3k9IjE3My4xNjAwMDAwMDAwMDAwMyIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjUzMi4yNCIgeT0iMTc5LjE2MDAwMDAwMDAwMDAzIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+UjwvdGV4dD48Y2lyY2xlIGN4PSI0OTguODgiIGN5PSIyMTUuNzAwMDAwMDAwMDAwMDIiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI1MDMuODgiIHk9IjIyMy43MDAwMDAwMDAwMDAwMiIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPlM8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q11\"][data-i=\"1\"]{--px0:300px!important;--py0:164px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q11\"][data-i=\"1\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDI3Ljk4LDczLjkwIDQ0Mi4xNiwxNzMuMTYgNTI3LjI0LDE3My4xNiA0OTguODgsMjE1LjcwIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q23\"][data-i=\"0\"]{--px0:257px!important;--py0:742px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q23\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDE3LjQ1LDcwMy4xNSA0NzUuMzUsNzQxLjc1IDUxMy45NSw2NTQuOTAgNDE3LjQ1LDcwMy4xNSIgc3Ryb2tlPSIjMDc1NGJkIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSI0MTcuNDUiIGN5PSI3MDMuMTUiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0MDUuNDUiIHk9IjY5OS4xNSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkE8L3RleHQ+PGNpcmNsZSBjeD0iNDc1LjM0OTk5OTk5OTk5OTk3IiBjeT0iNzQxLjc1IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNDgxLjM0OTk5OTk5OTk5OTk3IiB5PSI3NTAuNzUiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5CPC90ZXh0PjxjaXJjbGUgY3g9IjUxMy45NSIgY3k9IjY1NC45IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNTE4Ljk1IiB5PSI2NTAuOSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkM8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   15.26,
   498
  ],
  "ctlRows": 2,
  "ctlScale": 0.74,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         147.5,
         180.5
        ],
        "ys": [
         496.0,
         518.0
        ]
       },
       "rows": [
        [
         "$-2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         291.5,
         324.5
        ],
        "ys": [
         496.0,
         518.0
        ]
       },
       "rows": [
        [
         "$8$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         435.5,
         468.5
        ],
        "ys": [
         496.0,
         518.0
        ]
       },
       "rows": [
        [
         "$6$"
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
   14.26,
   555
  ],
  "ctlRows": 2,
  "ctlScale": 0.74,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         147.5,
         180.5
        ],
        "ys": [
         553.0,
         575.0
        ]
       },
       "rows": [
        [
         "$-2$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         291.5,
         324.5
        ],
        "ys": [
         553.0,
         575.0
        ]
       },
       "rows": [
        [
         "$3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         435.5,
         468.5
        ],
        "ys": [
         553.0,
         575.0
        ]
       },
       "rows": [
        [
         "$6$"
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
   9.63,
   611
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         230,
         271
        ],
        "ys": [
         641,
         659
        ]
       },
       "rows": [
        [
         "$A(6,4)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         230,
         282
        ],
        "ys": [
         666,
         684
        ]
       },
       "rows": [
        [
         "$B(0,-5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         230,
         282
        ],
        "ys": [
         691,
         709
        ]
       },
       "rows": [
        [
         "$C(-3,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         230,
         293
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$D(-2,-2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         230,
         282
        ],
        "ys": [
         741,
         759
        ]
       },
       "rows": [
        [
         "$E(3,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         230,
         271
        ],
        "ys": [
         766,
         784
        ]
       },
       "rows": [
        [
         "$F(0,0)$"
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
   298,
   612
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         506,
         558
        ],
        "ys": [
         641,
         659
        ]
       },
       "rows": [
        [
         "$P(-6,5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         506,
         568
        ],
        "ys": [
         666,
         684
        ]
       },
       "rows": [
        [
         "$Q(-3,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         506,
         557
        ],
        "ys": [
         691,
         709
        ]
       },
       "rows": [
        [
         "$R(6,-2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         506,
         556
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$S(2,-8)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         506,
         557
        ],
        "ys": [
         741,
         759
        ]
       },
       "rows": [
        [
         "$T(-4,0)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         506,
         547
        ],
        "ys": [
         766,
         784
        ]
       },
       "rows": [
        [
         "$U(5,6)$"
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
   9.63,
   385
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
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
         669,
         687
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace A(-2,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         83,
         135
        ],
        "ys": [
         697,
         715
        ]
       },
       "rows": [
        [
         "$B(4,-8)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         83,
         145
        ],
        "ys": [
         725,
         743
        ]
       },
       "rows": [
        [
         "$C(-7,-2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         83,
         125
        ],
        "ys": [
         753,
         771
        ]
       },
       "rows": [
        [
         "$D(6,5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         168,
         263
        ],
        "ys": [
         669,
         687
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Quadrant II}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         168,
         244
        ],
        "ys": [
         697,
         715
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant IV}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         168,
         244
        ],
        "ys": [
         725,
         743
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant III}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         168,
         234
        ],
        "ys": [
         753,
         771
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant I}$"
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
   282.63,
   387
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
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
         409
        ],
        "ys": [
         669,
         687
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace P(-4,5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         356,
         397
        ],
        "ys": [
         697,
         715
        ]
       },
       "rows": [
        [
         "$Q(1,3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         356,
         418
        ],
        "ys": [
         725,
         743
        ]
       },
       "rows": [
        [
         "$R(-6,-5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         356,
         406
        ],
        "ys": [
         753,
         771
        ]
       },
       "rows": [
        [
         "$S(5,-2)$"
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
         536
        ],
        "ys": [
         669,
         687
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Quadrant II}$"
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
         507
        ],
        "ys": [
         697,
         715
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant I}$"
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
         725,
         743
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant III}$"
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
         753,
         771
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant IV}$"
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
   11.63,
   88
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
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
         226
        ],
        "ys": [
         168,
         186
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace F,\\ I\\quad \\text{Both have } y=0.$"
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
         232
        ],
        "ys": [
         202,
         220
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace B,\\ D\\quad \\text{Both have } x=0.$"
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
   12.63,
   270
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         188
        ],
        "ys": [
         367,
         385
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{ (i)  } x\\text{-axis}\\quad (1,0)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         86,
         186
        ],
        "ys": [
         397,
         415
        ]
       },
       "rows": [
        [
         "$\\text{(ii)  } y\\text{-axis}\\quad (0,2)$"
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
   10.63,
   471
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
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
         164
        ],
        "ys": [
         524,
         542
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{The letter } \\mathrm{M}.$"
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
   7.63,
   650
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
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
         104
        ],
        "ys": [
         715,
         733
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace BE$"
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
         134
        ],
        "ys": [
         749,
         767
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace AD,\\ BC$"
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
   40,
   79
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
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
         215
        ],
        "ys": [
         159,
         177
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{(i) Yes.  }\\angle PQR>90^\\circ$"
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
         194
        ],
        "ys": [
         185,
         203
        ]
       },
       "rows": [
        [
         "$\\text{(ii) Yes.  }\\angle QRS<90^\\circ$"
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
   12.63,
   243
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         193
        ],
        "ys": [
         301,
         319
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace A \\text{ and } C\\quad (x=4)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         205
        ],
        "ys": [
         323,
         341
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace B \\text{ and } E\\quad (y=-5)$"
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
   12.63,
   680
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         248,
         294
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$AB=9$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         248,
         295
        ],
        "ys": [
         741,
         759
        ]
       },
       "rows": [
        [
         "$CD=7$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         503,
         556
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$AB=10$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         503,
         550
        ],
        "ys": [
         741,
         759
        ]
       },
       "rows": [
        [
         "$CD=6$"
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
   8.63,
   79
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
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
         162
        ],
        "ys": [
         126,
         144
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace AB=4\\ \\text{units}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         186,
         291
        ],
        "ys": [
         126,
         144
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace CD=7\\ \\text{units}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         313,
         415
        ],
        "ys": [
         126,
         144
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace EF=8\\ \\text{units}$"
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
         546
        ],
        "ys": [
         126,
         144
        ]
       },
       "rows": [
        [
         "$\\text{(d)}\\enspace GH=5\\ \\text{units}$"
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
   32,
   192
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         201,
         271
        ],
        "ys": [
         239,
         257
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace AB=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         201,
         247
        ],
        "ys": [
         262,
         280
        ]
       },
       "rows": [
        [
         "$BC=7$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         201,
         248
        ],
        "ys": [
         285,
         303
        ]
       },
       "rows": [
        [
         "$CD=7$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         201,
         249
        ],
        "ys": [
         308,
         326
        ]
       },
       "rows": [
        [
         "$DE=4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         185,
         299
        ],
        "ys": [
         345,
         363
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace DE \\text{ is shortest.}$"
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
   291,
   191
  ],
  "ctlRows": 5,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         442,
         561
        ],
        "ys": [
         253,
         271
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace AD=8-3=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         442,
         565
        ],
        "ys": [
         276,
         294
        ]
       },
       "rows": [
        [
         "$CD=8-(-2)=10$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         442,
         550
        ],
        "ys": [
         309,
         327
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace P=2(5+10)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         442,
         523
        ],
        "ys": [
         332,
         350
        ]
       },
       "rows": [
        [
         "$\\phantom{(b)}=30\\ \\text{units}$"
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
   8.63,
   403
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         192,
         287
        ],
        "ys": [
         467,
         485
        ]
       },
       "rows": [
        [
         "$\\text{From the figure,}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         192,
         244
        ],
        "ys": [
         493,
         511
        ]
       },
       "rows": [
        [
         "$Q(3,-2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         192,
         269
        ],
        "ys": [
         519,
         537
        ]
       },
       "rows": [
        [
         "$a-(-2)=6$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         192,
         224
        ],
        "ys": [
         545,
         563
        ]
       },
       "rows": [
        [
         "$a=4$"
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
   313,
   403
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         465,
         543
        ],
        "ys": [
         510,
         528
        ]
       },
       "rows": [
        [
         "$b+3+7=4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         465,
         526
        ],
        "ys": [
         535,
         553
        ]
       },
       "rows": [
        [
         "$b+10=4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         465,
         507
        ],
        "ys": [
         560,
         578
        ]
       },
       "rows": [
        [
         "$b=-6$"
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
   32,
   621
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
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
         136
        ],
        "ys": [
         685,
         703
        ]
       },
       "rows": [
        [
         "$a-(-2)=7$"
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
         115
        ],
        "ys": [
         715,
         733
        ]
       },
       "rows": [
        [
         "$a+2=7$"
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
         91
        ],
        "ys": [
         745,
         763
        ]
       },
       "rows": [
        [
         "$a=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         223,
         298
        ],
        "ys": [
         685,
         703
        ]
       },
       "rows": [
        [
         "$b-(-4)=6$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         223,
         277
        ],
        "ys": [
         715,
         733
        ]
       },
       "rows": [
        [
         "$b+4=6$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         223,
         254
        ],
        "ys": [
         745,
         763
        ]
       },
       "rows": [
        [
         "$b=2$"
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
   34,
   81
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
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
         242
        ],
        "ys": [
         145,
         163
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace XY \\text{ is vertical, so } m=-5.$"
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
         227
        ],
        "ys": [
         168,
         186
        ]
       },
       "rows": [
        [
         "$YZ \\text{ is horizontal, so } n=-3.$"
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
         344
        ],
        "ys": [
         202,
         220
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace XY=6-(-3)=9,\\quad YZ=6-(-5)=11$"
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
         138
        ],
        "ys": [
         224,
         242
        ]
       },
       "rows": [
        [
         "$YZ \\text{ is longer.}$"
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
   8.63,
   275
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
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
         295
        ],
        "ys": [
         332,
         350
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace a=4,\\quad  b=-4,\\quad  c=-4-5=-9$"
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
         370
        ],
        "ys": [
         357,
         375
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace AB=4-(-2)=6>AC=5.\\quad \\quad AB \\text{ is longer.}$"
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
   30,
   466
  ],
  "ctlRows": 4,
  "ctlScale": 0.87,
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
         382
        ],
        "ys": [
         559,
         577
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace B(1,1)\\ A(-4,3)\\,S(-3,3)\\ K(3,3)\\ E(-3,5)\\ T(-1,5)$"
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
         162
        ],
        "ys": [
         582,
         600
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{GREAT JOB}$"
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
   9.63,
   630
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         0,
         596
        ],
        "ys": [
         0,
         842
        ]
       },
       "rows": [
        [
         ""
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
         169
        ],
        "ys": [
         731,
         749
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace -1.5<k<0$"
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
         103
        ],
        "ys": [
         758,
         776
        ]
       },
       "rows": [
        [
         "$k=-1$"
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
   12.63,
   90
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         249
        ],
        "ys": [
         194,
         212
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace AB=6-(-20)=26\\ \\text{units}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         270
        ],
        "ys": [
         237,
         255
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace BC=\\tfrac{26}{2}=13,\\quad 10-13=-3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         203
        ],
        "ys": [
         267,
         285
        ]
       },
       "rows": [
        [
         "$C(6,-3),\\quad D(-20,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         205
        ],
        "ys": [
         315,
         333
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace CE=\\tfrac{3}{4}\\times 26=19.5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         201
        ],
        "ys": [
         346,
         364
        ]
       },
       "rows": [
        [
         "$x_E=6-19.5=-13.5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         143
        ],
        "ys": [
         377,
         395
        ]
       },
       "rows": [
        [
         "$E(-13.5,-3)$"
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
   12.63,
   454
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         262
        ],
        "ys": [
         522,
         540
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace 2p-1=p-4\\quad \\quad \\Rightarrow p=-3$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         143
        ],
        "ys": [
         552,
         570
        ]
       },
       "rows": [
        [
         "$q=8+p=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         160
        ],
        "ys": [
         582,
         600
        ]
       },
       "rows": [
        [
         "$r=2-2q=-8$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         209
        ],
        "ys": [
         636,
         654
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace AF=5-(-7)=12$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         183
        ],
        "ys": [
         665,
         683
        ]
       },
       "rows": [
        [
         "$FE=6-(-8)=14$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         213
        ],
        "ys": [
         694,
         712
        ]
       },
       "rows": [
        [
         "$\\text{Perimeter}=2(AF+FE)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         63,
         203
        ],
        "ys": [
         723,
         741
        ]
       },
       "rows": [
        [
         "$=2(12+14)=52\\ \\text{units}$"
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
   10.63,
   84
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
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
         259
        ],
        "ys": [
         147,
         165
        ]
       },
       "rows": [
        [
         "$AB+CD+EF=6-(-5)=11$"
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
         251
        ],
        "ys": [
         172,
         190
        ]
       },
       "rows": [
        [
         "$BC+DE+FG=5-(-3)=8$"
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
         256
        ],
        "ys": [
         197,
         215
        ]
       },
       "rows": [
        [
         "$\\text{Perimeter}=2(11+8)=38\\ \\text{units}$"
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
   8.63,
   275
  ],
  "ctlRows": 3,
  "ctlScale": 0.87,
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
         247
        ],
        "ys": [
         380,
         398
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace BC=(u+4)-(u-1)=5$"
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
         153
        ],
        "ys": [
         409,
         427
        ]
       },
       "rows": [
        [
         "$2(AB+5)=26$"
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
         193
        ],
        "ys": [
         438,
         456
        ]
       },
       "rows": [
        [
         "$AB=13-5=8\\ \\text{units}$"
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
         334
        ],
        "ys": [
         494,
         512
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\lvert 2u-(7-u)\\rvert=8\\quad \\quad \\Rightarrow\\quad \\quad \\lvert 3u-7\\rvert=8$"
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
         261
        ],
        "ys": [
         525,
         543
        ]
       },
       "rows": [
        [
         "$3u-7=8\\quad \\quad \\text{or}\\quad \\quad 3u-7=-8$"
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
         202
        ],
        "ys": [
         556,
         574
        ]
       },
       "rows": [
        [
         "$u=5\\quad \\quad \\text{or}\\quad \\quad u=-\\tfrac{1}{3}$"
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
         280
        ],
        "ys": [
         620,
         638
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace \\text{The only integer solution is } u=5.$"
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
         295
        ],
        "ys": [
         651,
         669
        ]
       },
       "rows": [
        [
         "$A(2,9),\\quad  B(10,9),\\quad  C(10,4),\\quad  D(2,4)$"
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
         213
        ],
        "ys": [
         682,
         700
        ]
       },
       "rows": [
        [
         "$2<x<10,\\quad \\quad 4<y<9$"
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
         410
        ],
        "ys": [
         713,
         731
        ]
       },
       "rows": [
        [
         "$\\text{Yes. Both coordinates are positive throughout the rectangle.}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
