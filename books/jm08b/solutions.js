const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13.5px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n.ln[data-q=\"q9\"][data-i=\"0\"]{--px0:296px!important;--py0:426px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q9\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PGNpcmNsZSBjeD0iNTExLjY0MDAwMDAwMDAwMDA0IiBjeT0iNDU2LjIxOTk5OTk5OTk5OTk3IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNTE2LjY0MDAwMDAwMDAwMDEiIHk9IjQ1Mi4yMTk5OTk5OTk5OTk5NyIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkHigoE8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q11\"][data-i=\"0\"]{--px0:274px!important;--py0:230px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q11\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iODYuMTUsMjIzLjIwIDg2LjE1LDI1NS43NSAxNTEuMjUsMjU1Ljc1IDEyOS41NSwyMjMuMjAgODYuMTUsMjIzLjIwIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9Ijg2LjE1IiBjeT0iMjIzLjIwMDAwMDAwMDAwMDAyIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNzEuMTUiIHk9IjIyMC4yMDAwMDAwMDAwMDAwMiIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkHigLI8L3RleHQ+PGNpcmNsZSBjeD0iODYuMTUiIGN5PSIyNTUuNzUiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI3Mi4xNSIgeT0iMjY1Ljc1IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QuKAsjwvdGV4dD48Y2lyY2xlIGN4PSIxNTEuMjUiIGN5PSIyNTUuNzUiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIxNTYuMjUiIHk9IjI2NS43NSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkPigLI8L3RleHQ+PGNpcmNsZSBjeD0iMTI5LjU1IiBjeT0iMjIzLjIwMDAwMDAwMDAwMDAyIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMTE4LjU1MDAwMDAwMDAwMDAxIiB5PSIyMTcuMjAwMDAwMDAwMDAwMDIiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5E4oCyPC90ZXh0Pjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q12\"][data-i=\"0\"]{--px0:380px!important;--py0:502px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q12\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMjQ3LjIwLDQ1Mi4zMCAyNjMuNzAsNDE5LjMwIDI5Ni43MCw0NTIuMzAgMjYzLjcwLDQ4NS4zMCAyNDcuMjAsNDUyLjMwIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjI0Ny4yIiBjeT0iNDUyLjMiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIyMzIuMiIgeT0iNDQ5LjMiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5B4oCyPC90ZXh0PjxjaXJjbGUgY3g9IjI2My43IiBjeT0iNDE5LjMiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIyNTguNyIgeT0iNDEzLjMiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5C4oCyPC90ZXh0PjxjaXJjbGUgY3g9IjI5Ni43IiBjeT0iNDUyLjMiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIzMDEuNyIgeT0iNDU0LjMiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5D4oCyPC90ZXh0PjxjaXJjbGUgY3g9IjI2My43IiBjeT0iNDg1LjMiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIyNjkuNyIgeT0iNDkwLjMiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5E4oCyPC90ZXh0Pjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q13\"][data-i=\"0\"]{--px0:239px!important;--py0:632px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q13\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBhdGggZD0iTTI5NC4yMDAwMDAwMDAwMDAwNSA3NDkuNUg0NzIuMGwtNCAtMm00IDJsLTQgMk0zMzIuMyA3ODcuNlY2MDkuOGwtMiA0bTIgLTRsMiA0IiBzdHJva2U9IiMxODM2NTgiIGZpbGw9Im5vbmUiLz48dGV4dCB0ZXh0LWFuY2hvcj0ibWlkZGxlIiB4PSIzMDYuOTAwMDAwMDAwMDAwMDMiIHk9Ijc1OS41IiBmb250LXNpemU9IjkiPi0yPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJtaWRkbGUiIHg9IjM1Ny43IiB5PSI3NTkuNSIgZm9udC1zaXplPSI5Ij4yPC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJtaWRkbGUiIHg9IjM4My4xIiB5PSI3NTkuNSIgZm9udC1zaXplPSI5Ij40PC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJtaWRkbGUiIHg9IjQwOC41IiB5PSI3NTkuNSIgZm9udC1zaXplPSI5Ij42PC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJtaWRkbGUiIHg9IjQzMy45IiB5PSI3NTkuNSIgZm9udC1zaXplPSI5Ij44PC90ZXh0Pjx0ZXh0IHRleHQtYW5jaG9yPSJtaWRkbGUiIHg9IjQ1OS4zIiB5PSI3NTkuNSIgZm9udC1zaXplPSI5Ij4xMDwvdGV4dD48dGV4dCB0ZXh0LWFuY2hvcj0iZW5kIiB4PSIzMjguMyIgeT0iNzc3LjkiIGZvbnQtc2l6ZT0iOSI+LTI8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9ImVuZCIgeD0iMzI4LjMiIHk9IjcyNy4xIiBmb250LXNpemU9IjkiPjI8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9ImVuZCIgeD0iMzI4LjMiIHk9IjcwMS43IiBmb250LXNpemU9IjkiPjQ8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9ImVuZCIgeD0iMzI4LjMiIHk9IjY3Ni4zIiBmb250LXNpemU9IjkiPjY8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9ImVuZCIgeD0iMzI4LjMiIHk9IjY1MC45IiBmb250LXNpemU9IjkiPjg8L3RleHQ+PHRleHQgdGV4dC1hbmNob3I9ImVuZCIgeD0iMzI4LjMiIHk9IjYyNS41IiBmb250LXNpemU9IjkiPjEwPC90ZXh0Pjx0ZXh0IGZvbnQtc2l6ZT0iMTAiIGZvbnQtc3R5bGU9Iml0YWxpYyIgeD0iNDY5LjAiIHk9Ijc0My41Ij54PC90ZXh0Pjx0ZXh0IGZvbnQtc2l6ZT0iMTAiIGZvbnQtc3R5bGU9Iml0YWxpYyIgeD0iMzM3LjMiIHk9IjYxNi44Ij55PC90ZXh0Pjx0ZXh0IGZvbnQtc2l6ZT0iMTAiIGZvbnQtc3R5bGU9Iml0YWxpYyIgeD0iMzIyLjMiIHk9Ijc1OS41Ij5PPC90ZXh0Pjxwb2x5bGluZSBwb2ludHM9IjMzMi4zMCw3MjQuMTAgMzcwLjQwLDc0OS41MCA0MzMuOTAsNzI0LjEwIDM5NS44MCw2NzMuMzAgMzMyLjMwLDcyNC4xMCIgc3Ryb2tlPSIjMDc1NGJkIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIzMzIuMyIgY3k9IjcyNC4xIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzE4LjMiIHk9IjcxOS4xIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QTwvdGV4dD48Y2lyY2xlIGN4PSIzNzAuNCIgY3k9Ijc0OS41IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzc1LjQiIHk9Ijc2Mi41IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QjwvdGV4dD48Y2lyY2xlIGN4PSI0MzMuOSIgY3k9IjcyNC4xIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNDM3LjkiIHk9IjcyMC4xIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QzwvdGV4dD48Y2lyY2xlIGN4PSIzOTUuOCIgY3k9IjY3My4zIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNDAwLjgiIHk9IjY2OS4zIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+RDwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q15\"][data-i=\"0\"]{--px0:56px!important;--py0:600px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q15\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMTgxLjI2LDYyMS41MCAxNzEuODgsNTgzLjk4IDIwMC4wMiw1ODMuOTggMjA5LjQwLDYyMS41MCAxODEuMjYsNjIxLjUwIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjE4MS4yNiIgY3k9IjYyMS41IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMTY4LjI2IiB5PSI2MTkuNSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkXigLI8L3RleHQ+PGNpcmNsZSBjeD0iMTcxLjg4IiBjeT0iNTgzLjk4IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMTU3Ljg4IiB5PSI1ODYuOTgiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5G4oCyPC90ZXh0PjxjaXJjbGUgY3g9IjIwMC4wMiIgY3k9IjU4My45OCIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjIwNS4wMiIgeT0iNTg3Ljk4IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+R+KAsjwvdGV4dD48Y2lyY2xlIGN4PSIyMDkuNCIgY3k9IjYyMS41IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMjEzLjQiIHk9IjYxOS41IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+SOKAsjwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q15\"][data-i=\"5\"]{--px0:263px!important;--py0:600px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q15\"][data-i=\"5\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMzc5Ljk0LDUyOS4xMCAzODkuMzIsNTY2LjYyIDM2MS4xOCw1NjYuNjIgMzUxLjgwLDUyOS4xMCAzNzkuOTQsNTI5LjEwIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjM3OS45NCIgY3k9IjUyOS4xIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzgzLjk0IiB5PSI1MjUuMSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkXigLI8L3RleHQ+PGNpcmNsZSBjeD0iMzg5LjMyIiBjeT0iNTY2LjYyIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzkzLjMyIiB5PSI1NjUuNjIiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5G4oCyPC90ZXh0PjxjaXJjbGUgY3g9IjM2MS4xOCIgY3k9IjU2Ni42MiIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjM0Ny4xOCIgeT0iNTY4LjYyIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+R+KAsjwvdGV4dD48Y2lyY2xlIGN4PSIzNTEuNzk5OTk5OTk5OTk5OTUiIGN5PSI1MjkuMSIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjMzNy43OTk5OTk5OTk5OTk5NSIgeT0iNTI2LjEiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5I4oCyPC90ZXh0Pjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q18\"][data-i=\"0\"]{--px0:255px!important;--py0:503px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q18\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDE5LjM0LDQ4MC4zMSAzODMuODUsNDgwLjMxIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjQxOS4zNCIgY3k9IjQ4MC4zMDk5OTk5OTk5OTk5NSIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjQyMy4zNCIgeT0iNDc2LjMwOTk5OTk5OTk5OTk1IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+WOKCgTwvdGV4dD48Y2lyY2xlIGN4PSIzODMuODUiIGN5PSI0ODAuMzA5OTk5OTk5OTk5OTUiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIzNzEuODUiIHk9IjQ3NS4zMDk5OTk5OTk5OTk5NSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPlnigoE8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q19\"][data-i=\"0\"]{--px0:261px!important;--py0:714px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q19\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDA1LjYyLDc2OS43OCAzODIuNDgsNzY5Ljc4IDQ0MC4zMyw3MzUuMDcgNDA1LjYyLDc2OS43OCIgc3Ryb2tlPSIjMDc1NGJkIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSI0MDUuNjIiIGN5PSI3NjkuNzgiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0MDYuNjIiIHk9Ijc4MS43OCIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPljigoE8L3RleHQ+PGNpcmNsZSBjeD0iMzgyLjQ3OTk5OTk5OTk5OTk2IiBjeT0iNzY5Ljc4IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzcxLjQ3OTk5OTk5OTk5OTk2IiB5PSI3NjUuNzgiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5Z4oKBPC90ZXh0PjxjaXJjbGUgY3g9IjQ0MC4zMyIgY3k9IjczNS4wNyIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjQyNy4zMyIgeT0iNzMyLjA3IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+WuKCgTwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q27\"][data-i=\"3\"]{--px0:302px!important;--py0:595px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q27\"][data-i=\"3\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNTE1LjQ0LDQ0OC4xMiA1MTUuNDQsNDc3LjYwIDQ1Ni40OCw0NzcuNjAgMzk3LjUyLDM4OS4xNiA1MTUuNDQsNDQ4LjEyIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjUxNS40NCIgY3k9IjQ0OC4xMiIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjxjaXJjbGUgY3g9IjUxNS40NCIgY3k9IjQ3Ny42IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PGNpcmNsZSBjeD0iNDU2LjQ4IiBjeT0iNDc3LjYiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0NTAuNDgiIHk9IjQ5MS42IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+RzwvdGV4dD48Y2lyY2xlIGN4PSIzOTcuNTIiIGN5PSIzODkuMTYiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIzODUuNTIiIHk9IjM4Ni4xNiIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkg8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q27\"][data-i=\"4\"]{--px0:302px!important;--py0:595px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q27\"][data-i=\"4\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMzk3LjUyLDM4OS4xNiA1MTUuNDQsMzg5LjE2IDUxNS40NCw0NzcuNjAgMzk3LjUyLDQ3Ny42MCAzOTcuNTIsMzg5LjE2IiBzdHJva2U9IiNhZDRiMjIiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   36,
   557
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
         63,
         235
        ],
        "ys": [
         609,
         627
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace AB=2-(-4)=6\\ \\text{units}$"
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
         161
        ],
        "ys": [
         659,
         677
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Area}=AB^2$"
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
         174
        ],
        "ys": [
         690,
         708
        ]
       },
       "rows": [
        [
         "$=6^2=36\\ \\text{sq. units}$"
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
   13.63,
   80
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
         64,
         193
        ],
        "ys": [
         88,
         106
        ]
       },
       "rows": [
        [
         "$DA=8-(-12)=20$"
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
         187
        ],
        "ys": [
         114,
         132
        ]
       },
       "rows": [
        [
         "$DC=4-(-6)=10$"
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
         265
        ],
        "ys": [
         140,
         158
        ]
       },
       "rows": [
        [
         "$\\text{Perimeter}=2(20+10)=60\\ \\text{units}$"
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
   35,
   201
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
         62,
         234
        ],
        "ys": [
         244,
         262
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace AB=3-(-2)=5\\ \\text{units}$"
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
         189
        ],
        "ys": [
         267,
         285
        ]
       },
       "rows": [
        [
         "$BC=7-1=6\\ \\text{units}$"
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
         272
        ],
        "ys": [
         303,
         321
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Area}=\\tfrac{1}{2}\\times 5\\times 6=15\\ \\text{sq. units}$"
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
   9.63,
   381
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
         234
        ],
        "ys": [
         506,
         524
        ]
       },
       "rows": [
        [
         "$\\text{Base}=3-(-4)=7,\\quad h=2$"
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
         220
        ],
        "ys": [
         536,
         554
        ]
       },
       "rows": [
        [
         "$\\text{Area}=7\\times 2=14\\ \\text{sq. units}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         322,
         489
        ],
        "ys": [
         515,
         533
        ]
       },
       "rows": [
        [
         "$AC=0-(-6)=6,\\quad h=4$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         322,
         507
        ],
        "ys": [
         545,
         563
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 6\\times 4=12\\ \\text{sq. units}$"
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
         175
        ],
        "ys": [
         723,
         741
        ]
       },
       "rows": [
        [
         "$BC=1-(-3)=4$"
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
         176
        ],
        "ys": [
         749,
         767
        ]
       },
       "rows": [
        [
         "$AD=3-(-3)=6$"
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
         245
        ],
        "ys": [
         775,
         793
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 4\\times 6=12\\ \\text{sq. units}$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         322,
         486
        ],
        "ys": [
         723,
         741
        ]
       },
       "rows": [
        [
         "$AD=2,\\quad BC=8,\\quad h=5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         322,
         441
        ],
        "ys": [
         749,
         767
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}(2+8)\\times 5$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         322,
         403
        ],
        "ys": [
         775,
         793
        ]
       },
       "rows": [
        [
         "$=25\\ \\text{sq. units}$"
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
   37,
   78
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
         64,
         139
        ],
        "ys": [
         125,
         143
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace A(-4,2)$"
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
         237
        ],
        "ys": [
         164,
         182
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace AB=2-(-2)=4\\ \\text{units}$"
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
         212
        ],
        "ys": [
         193,
         211
        ]
       },
       "rows": [
        [
         "$AC=5-(-4)=9\\ \\text{units}$"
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
         249
        ],
        "ys": [
         222,
         240
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 4\\times 9=18\\ \\text{sq. units}$"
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
   36,
   295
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
         63,
         149
        ],
        "ys": [
         340,
         358
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace B(-2,-5)$"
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
         338
        ],
        "ys": [
         380,
         398
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace AD=1-(-2)=3,\\quad BC=5-(-2)=7$"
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
         178
        ],
        "ys": [
         410,
         428
        ]
       },
       "rows": [
        [
         "$AB=1-(-5)=6$"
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
         265
        ],
        "ys": [
         440,
         458
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}(3+7)\\times 6=30\\ \\text{sq. units}$"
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
   519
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
         304
        ],
        "ys": [
         528,
         546
        ]
       },
       "rows": [
        [
         "$AF=4-1=3,\\quad \\quad EB=3-(-3)=6$"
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
         179
        ],
        "ys": [
         553,
         571
        ]
       },
       "rows": [
        [
         "$ED=1-(-3)=4$"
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
         249
        ],
        "ys": [
         578,
         596
        ]
       },
       "rows": [
        [
         "$\\text{Area of }\\triangle AEB=\\tfrac{1}{2}\\times 6\\times 3=9$"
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
         231
        ],
        "ys": [
         603,
         621
        ]
       },
       "rows": [
        [
         "$\\text{Area of } BCDE=6\\times 4=24$"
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
         261
        ],
        "ys": [
         628,
         646
        ]
       },
       "rows": [
        [
         "$\\text{Total area}=9+24=33\\ \\text{sq. units}$"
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
   8.63,
   684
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
         261
        ],
        "ys": [
         691,
         709
        ]
       },
       "rows": [
        [
         "$\\text{Enclosing rectangle}\\quad \\quad 6\\times 7=42$"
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
         325
        ],
        "ys": [
         717,
         735
        ]
       },
       "rows": [
        [
         "$\\text{Three corners}\\quad \\quad \\tfrac{1}{2}\\times (2\\times 6+1\\times 6+3\\times 4)$"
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
         159
        ],
        "ys": [
         743,
         761
        ]
       },
       "rows": [
        [
         "$=6+3+6=15$"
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
         233
        ],
        "ys": [
         769,
         787
        ]
       },
       "rows": [
        [
         "$\\text{Area}=42-15=27\\ \\text{sq. units}$"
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
   38,
   367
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
         65,
         229
        ],
        "ys": [
         418,
         436
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace A_1(2+1,1)=A_1(3,1)$"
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
   34,
   585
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
         137
        ],
        "ys": [
         707,
         725
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace (-2,-1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         215,
         270
        ],
        "ys": [
         707,
         725
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace (3,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         369,
         433
        ],
        "ys": [
         707,
         725
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace (-4,2)$"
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
         116
        ],
        "ys": [
         738,
         756
        ]
       },
       "rows": [
        [
         "$\\text{(d)}\\enspace (5,0)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         215,
         279
        ],
        "ys": [
         738,
         756
        ]
       },
       "rows": [
        [
         "$\\text{(e)}\\enspace (2,-1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         369,
         431
        ],
        "ys": [
         738,
         756
        ]
       },
       "rows": [
        [
         "$\\text{(f)}\\enspace (8,-1)$"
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
   7.63,
   79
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
         282,
         413
        ],
        "ys": [
         141,
         159
        ]
       },
       "rows": [
        [
         "$(x,y)\\mapsto(x-3,y-2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         282,
         421
        ],
        "ys": [
         174,
         192
        ]
       },
       "rows": [
        [
         "$A^\\prime(-5,2),\\quad B^\\prime(-5,-1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         282,
         412
        ],
        "ys": [
         207,
         225
        ]
       },
       "rows": [
        [
         "$C^\\prime(1,-1),\\quad D^\\prime(-1,2)$"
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
   329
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
         386,
         455
        ],
        "ys": [
         382,
         400
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace A^\\prime(2,3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         386,
         431
        ],
        "ys": [
         412,
         430
        ]
       },
       "rows": [
        [
         "$B^\\prime(3,5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         386,
         430
        ],
        "ys": [
         442,
         460
        ]
       },
       "rows": [
        [
         "$C^\\prime(5,3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         386,
         431
        ],
        "ys": [
         472,
         490
        ]
       },
       "rows": [
        [
         "$D^\\prime(3,1)$"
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
   13.63,
   566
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
         64,
         225
        ],
        "ys": [
         632,
         650
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace D(0+5,2+4)=(5,6)$"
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
         200
        ],
        "ys": [
         656,
         674
        ]
       },
       "rows": [
        [
         "$C(3+5,0+2)=(8,2)$"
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
         135
        ],
        "ys": [
         698,
         716
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace AC=8$"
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
         265
        ],
        "ys": [
         724,
         742
        ]
       },
       "rows": [
        [
         "$\\text{Heights}\\quad \\quad 6-2=4,\\quad 2-0=2$"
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
         199
        ],
        "ys": [
         750,
         768
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 8\\times (4+2)$"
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
         145
        ],
        "ys": [
         776,
         794
        ]
       },
       "rows": [
        [
         "$=24\\ \\text{sq. units}$"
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
   36,
   272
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
         302,
         367
        ],
        "ys": [
         292,
         310
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace (-4,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         302,
         378
        ],
        "ys": [
         318,
         336
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace (-1,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         302,
         366
        ],
        "ys": [
         344,
         362
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace (-3,4)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         302,
         368
        ],
        "ys": [
         370,
         388
        ]
       },
       "rows": [
        [
         "$\\text{(d)}\\enspace (2,-5)$"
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
   11.63,
   430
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
         254,
         309
        ],
        "ys": [
         490,
         508
        ]
       },
       "rows": [
        [
         "$E^\\prime(2,-5)$"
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
         309
        ],
        "ys": [
         520,
         538
        ]
       },
       "rows": [
        [
         "$F^\\prime(1,-1)$"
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
         309
        ],
        "ys": [
         550,
         568
        ]
       },
       "rows": [
        [
         "$G^\\prime(4,-1)$"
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
         311
        ],
        "ys": [
         580,
         598
        ]
       },
       "rows": [
        [
         "$H^\\prime(5,-5)$"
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
         500,
         555
        ],
        "ys": [
         490,
         508
        ]
       },
       "rows": [
        [
         "$E^\\prime(-2,5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         500,
         555
        ],
        "ys": [
         520,
         538
        ]
       },
       "rows": [
        [
         "$F^\\prime(-1,1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         500,
         555
        ],
        "ys": [
         550,
         568
        ]
       },
       "rows": [
        [
         "$G^\\prime(-4,1)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         500,
         557
        ],
        "ys": [
         580,
         598
        ]
       },
       "rows": [
        [
         "$H^\\prime(-5,5)$"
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
   34,
   656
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
         194
        ],
        "ys": [
         718,
         736
        ]
       },
       "rows": [
        [
         "$B(-3,-5),\\quad C(3,-5)$"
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
         193
        ],
        "ys": [
         745,
         763
        ]
       },
       "rows": [
        [
         "$AB=10,\\quad \\quad BC=6$"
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
         253
        ],
        "ys": [
         772,
         790
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 10\\times 6=30\\ \\text{sq. units}$"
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
   36,
   273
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
         399,
         454
        ],
        "ys": [
         287,
         305
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace (1,5)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         399,
         454
        ],
        "ys": [
         313,
         331
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace (4,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         363,
         534
        ],
        "ys": [
         340,
         358
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace (4,-3)\\quad \\text{if the turn is }90^\\circ$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         399,
         465
        ],
        "ys": [
         375,
         393
        ]
       },
       "rows": [
        [
         "$\\text{(d)}\\enspace (3,-1)$"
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
   10.63,
   431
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
         61,
         180
        ],
        "ys": [
         498,
         516
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace (x,y)\\mapsto(y,-x)$"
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
         122
        ],
        "ys": [
         527,
         545
        ]
       },
       "rows": [
        [
         "$X_1(-2,3)$"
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
         119
        ],
        "ys": [
         556,
         574
        ]
       },
       "rows": [
        [
         "$Y_1(-5,3)$"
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
   9.63,
   643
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
         156
        ],
        "ys": [
         709,
         727
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace X_1(-4,-4)$"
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
         735,
         753
        ]
       },
       "rows": [
        [
         "$Y_1(-6,-4)$"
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
         130
        ],
        "ys": [
         761,
         779
        ]
       },
       "rows": [
        [
         "$Z_1(-1,-1)$"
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
   37,
   114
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
         64,
         231
        ],
        "ys": [
         127,
         145
        ]
       },
       "rows": [
        [
         "$x=5,\\quad  AB=5-(-2)=7$"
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
         157,
         175
        ]
       },
       "rows": [
        [
         "$AC=4-y$"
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
         195
        ],
        "ys": [
         187,
         205
        ]
       },
       "rows": [
        [
         "$\\tfrac{1}{2}\\times 7\\times (4-y)=10.5$"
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
         226
        ],
        "ys": [
         217,
         235
        ]
       },
       "rows": [
        [
         "$4-y=3\\quad \\quad \\Rightarrow\\quad \\quad y=1$"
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
         105
        ],
        "ys": [
         247,
         265
        ]
       },
       "rows": [
        [
         "$C(5,1)$"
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
   30,
   311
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
         62,
         127
        ],
        "ys": [
         372,
         390
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace B(0,5)$"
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
         174
        ],
        "ys": [
         404,
         422
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Let } C=(x,0).$"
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
         204
        ],
        "ys": [
         428,
         446
        ]
       },
       "rows": [
        [
         "$\\tfrac{1}{2}\\times 5\\times 4+\\tfrac{1}{2}\\times 5x=30$"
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
         256
        ],
        "ys": [
         452,
         470
        ]
       },
       "rows": [
        [
         "$10+2.5x=30\\quad \\quad \\Rightarrow\\quad \\quad x=8$"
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
         103
        ],
        "ys": [
         476,
         494
        ]
       },
       "rows": [
        [
         "$C(8,0)$"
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
   8.63,
   529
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
         261
        ],
        "ys": [
         545,
         563
        ]
       },
       "rows": [
        [
         "$\\text{Enclosing rectangle}\\quad \\quad 6\\times 5=30$"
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
         225
        ],
        "ys": [
         579,
         597
        ]
       },
       "rows": [
        [
         "$\\text{Upper left}\\quad \\quad \\tfrac{1}{2}\\times 4\\times 4=8$"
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
         234
        ],
        "ys": [
         613,
         631
        ]
       },
       "rows": [
        [
         "$\\text{Upper right}\\quad \\quad \\tfrac{1}{2}\\times 2\\times 3=3$"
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
         235
        ],
        "ys": [
         647,
         665
        ]
       },
       "rows": [
        [
         "$\\text{Lower left}\\quad \\quad \\tfrac{1}{2}\\times 5\\times 1=2.5$"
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
         265
        ],
        "ys": [
         681,
         699
        ]
       },
       "rows": [
        [
         "$\\text{Area of } PQRST=30-8-3-2.5$"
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
         150
        ],
        "ys": [
         715,
         733
        ]
       },
       "rows": [
        [
         "$=16.5\\ \\text{sq. units}$"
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
   10.63,
   79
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
         311
        ],
        "ys": [
         128,
         146
        ]
       },
       "rows": [
        [
         "$a\\ \\text{sq. units}T=(5t+22)-(-12)=5t+34$"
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
         221
        ],
        "ys": [
         158,
         176
        ]
       },
       "rows": [
        [
         "$SU=4-(2t+1)=3-2t$"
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
         216
        ],
        "ys": [
         188,
         206
        ]
       },
       "rows": [
        [
         "$5t+34+3-2t+25=56$"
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
         224
        ],
        "ys": [
         218,
         236
        ]
       },
       "rows": [
        [
         "$3t=-6\\quad \\quad \\Rightarrow\\quad \\quad t=-2$"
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
         243
        ],
        "ys": [
         265,
         283
        ]
       },
       "rows": [
        [
         "$b\\ \\text{sq. units}T=5(-2)+34=24$"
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
         182
        ],
        "ys": [
         296,
         314
        ]
       },
       "rows": [
        [
         "$SU=3-2(-2)=7$"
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
         253
        ],
        "ys": [
         327,
         345
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 24\\times 7=84\\ \\text{sq. units}$"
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
   32,
   404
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
         241
        ],
        "ys": [
         448,
         466
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace B=(9,-5-6)=(9,-11)$"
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
         234
        ],
        "ys": [
         500,
         518
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace (9+12,-11)=(21,-11)$"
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
   33,
   581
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
         60,
         309
        ],
        "ys": [
         629,
         647
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace x=-12+8=-4,\\quad  y=-8+12=4$"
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
         111
        ],
        "ys": [
         655,
         673
        ]
       },
       "rows": [
        [
         "$A(-4,4)$"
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
         256
        ],
        "ys": [
         704,
         722
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace 6-(-4)=10,\\quad \\quad 7-4=3$"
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
         378
        ],
        "ys": [
         732,
         750
        ]
       },
       "rows": [
        [
         "$\\text{Translate 10 units right and 3 units up, in either order.}$"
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
   13.63,
   77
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
         64,
         141
        ],
        "ys": [
         125,
         143
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace \\ell:\\ y=3$"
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
         285
        ],
        "ys": [
         152,
         170
        ]
       },
       "rows": [
        [
         "$6-3=3\\quad \\quad \\Rightarrow\\quad \\quad y_C=3-3=0$"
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
         105
        ],
        "ys": [
         179,
         197
        ]
       },
       "rows": [
        [
         "$C(5,0)$"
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
         165
        ],
        "ys": [
         226,
         244
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace 3-(-1)=4$"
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
         156
        ],
        "ys": [
         253,
         271
        ]
       },
       "rows": [
        [
         "$y_D=3+4=7$"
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
         113
        ],
        "ys": [
         280,
         298
        ]
       },
       "rows": [
        [
         "$D(10,7)$"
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
   359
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
         124
        ],
        "ys": [
         588,
         606
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace F(6,0)$"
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
         219
        ],
        "ys": [
         617,
         635
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace G(6-4,2-2)=(2,0)$"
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
         136
        ],
        "ys": [
         646,
         664
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace H(-2,6)$"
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
         59,
         314
        ],
        "ys": [
         692,
         710
        ]
       },
       "rows": [
        [
         "$\\text{(d)}\\enspace \\text{Enclose the figure in an }8\\times6\\text{ rectangle.}$"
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
         257
        ],
        "ys": [
         719,
         737
        ]
       },
       "rows": [
        [
         "$\\text{Upper triangle}\\quad \\quad \\tfrac{1}{2}\\times 8\\times 4=16$"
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
         257
        ],
        "ys": [
         746,
         764
        ]
       },
       "rows": [
        [
         "$\\text{Lower triangle}\\quad \\quad \\tfrac{1}{2}\\times 4\\times 6=12$"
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
         322
        ],
        "ys": [
         773,
         791
        ]
       },
       "rows": [
        [
         "$\\text{Area of } EFGH=48-16-12=20\\ \\text{sq. units}$"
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
   12.63,
   80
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
         287
        ],
        "ys": [
         203,
         221
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace 2-(-3)=5,\\quad \\quad y_Q=2+5=7$"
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
         122
        ],
        "ys": [
         231,
         249
        ]
       },
       "rows": [
        [
         "$Q=(7,7)$"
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
         281
        ],
        "ys": [
         278,
         296
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{(i) } (7,7)\\mapsto(-7,7),\\quad \\quad  R(-7,7)$"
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
         359
        ],
        "ys": [
         309,
         327
        ]
       },
       "rows": [
        [
         "$\\text{(ii) } PQ=7-(-3)=10,\\quad \\quad  QR=7-(-7)=14$"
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
         168
        ],
        "ys": [
         340,
         358
        ]
       },
       "rows": [
        [
         "$\\text{No, since }10<14.$"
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
   10.63,
   434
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
         159
        ],
        "ys": [
         522,
         540
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace C(a+1,-b)$"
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
         366
        ],
        "ys": [
         566,
         584
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace BC=2b,\\quad \\quad \\text{height}=(a+1)-(-a)=2a+1$"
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
         264
        ],
        "ys": [
         598,
         616
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times 2b(2a+1)=(2a+1)b$"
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
         283
        ],
        "ys": [
         654,
         672
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace B^\\prime(-a-1,b),\\quad \\quad  C^\\prime(-a-1,-b)$"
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
         240
        ],
        "ys": [
         687,
         705
        ]
       },
       "rows": [
        [
         "$\\text{Height}=(-a)-(-a-1)=1$"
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
         266
        ],
        "ys": [
         720,
         738
        ]
       },
       "rows": [
        [
         "$\\tfrac{1}{2}\\times 2b\\times 1=10\\quad \\quad \\Rightarrow\\quad \\quad  b=10$"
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
   9,
   111
  ],
  "ctlRows": 3,
  "ctlScale": 0.79,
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
         222
        ],
        "ys": [
         183,
         201
        ]
       },
       "rows": [
        [
         "$\\text{Rectangle}\\quad \\quad 16\\times 8=128$"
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
         282
        ],
        "ys": [
         214,
         232
        ]
       },
       "rows": [
        [
         "$\\text{Each trapezium}\\quad \\quad \\tfrac{1}{2}(2+6)\\times 3=12$"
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
         222
        ],
        "ys": [
         246,
         264
        ]
       },
       "rows": [
        [
         "$\\text{Surface area}=128+2\\times 12$"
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
         146
        ],
        "ys": [
         278,
         296
        ]
       },
       "rows": [
        [
         "$=152\\ \\text{sq. units}$"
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
         283
        ],
        "ys": [
         353,
         371
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Volume}=12\\times 8=96\\ \\text{cubic units}$"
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
   9,
   478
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
         65,
         422
        ],
        "ys": [
         574,
         592
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace (-y_P,x_P)=(4,7)\\quad \\quad \\Rightarrow\\quad \\quad P(7,-4),\\quad \\quad R(-1,-4)$"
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
         288
        ],
        "ys": [
         620,
         638
        ]
       },
       "rows": [
        [
         "$b\\ \\text{sq. units}(-1,a)\\mapsto (a,1)\\mapsto T(a,-1)$"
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
         342
        ],
        "ys": [
         652,
         670
        ]
       },
       "rows": [
        [
         "$PR=8,\\quad \\quad \\text{height of }\\triangle PRT=-1-(-4)=3$"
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
         256
        ],
        "ys": [
         684,
         702
        ]
       },
       "rows": [
        [
         "$\\text{Area of }\\triangle PRT=\\tfrac{1}{2}\\times 8\\times 3=12$"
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
         350
        ],
        "ys": [
         716,
         734
        ]
       },
       "rows": [
        [
         "$\\tfrac{1}{2}\\times 8\\times \\lvert a+4\\rvert=4\\times 12\\quad \\quad \\Rightarrow\\quad \\quad \\lvert a+4\\rvert=12$"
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
         343
        ],
        "ys": [
         748,
         766
        ]
       },
       "rows": [
        [
         "$a=-4+12=8\\quad \\quad \\text{or}\\quad \\quad a=-4-12=-16$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
