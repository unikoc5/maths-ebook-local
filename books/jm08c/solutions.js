const style = document.createElement("style");
style.textContent = ".qa .prog,.qa .qa-bar{display:none!important}\n.qa .tbo.pin.left .tc>span{outline:none;border:0;padding:0;background:transparent}\n.qa .tbo.pin .tc>span{font:13.5px/1.14 \"Times New Roman\",serif;color:#123e88;white-space:nowrap;max-width:none}\n.qa .tbo.pin .tc>span .katex{font-size:1em}\n.qa .tbo.pin:not(.left) .tc>span{outline:1px solid #d45b52;padding:1px 5px;color:#a32126;font-weight:600}\n.qa .ln.table.pin-step .tbo.pin:has(.tc:empty){pointer-events:none}\n.qa .ln.table.pin-step.hid .tbo.pin{visibility:hidden}\n.qa .ctl button{border-radius:4px}\n\n.qa .tbo.pin.left .tc>span{width:max-content;max-width:none!important;justify-self:start}.qa .tbo.pin.left .tc{display:flex;align-items:center;justify-content:flex-start}.qa .tbo.pin.left .tc>span{flex:none}.qa .tbo.pin .katex .base{white-space:nowrap}.qa .tbo.pin .tc{overflow:visible}.qa .ctl{z-index:6}\n\n/* Next step at the actual answer position. For diagrams the anchor is separate. */\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::before,\n.qa .abox.bare.stack-at .ln.table.pin-step.hid:not(.next)::after {display:none}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::before {\n right:auto; bottom:auto; pointer-events:auto; cursor:pointer; z-index:2;\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next::after {\n content:\"tap\"!important; right:auto; bottom:auto; pointer-events:none; z-index:3;\n width:21px; text-align:center; left:calc(var(--px0) - var(--qx) + var(--pw) - 23px);\n}\n.qa .abox.bare.stack-at .ln.table.pin-step.hid.next {cursor:pointer}\n.ln[data-q=\"q12\"][data-i=\"0\"]{--px0:320px!important;--py0:285px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q12\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMTc4LjAwLDI3MS43NSAyMzQuMTAsMTU5LjU1IiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjE3OC4wIiBjeT0iMjcxLjc1IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMTY3LjAiIHk9IjI4MC43NSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkE8L3RleHQ+PGNpcmNsZSBjeD0iMjM0LjEiIGN5PSIxNTkuNTUiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSIyMzkuMSIgeT0iMTU1LjU1IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QjwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q12\"][data-i=\"3\"]{--px0:320px!important;--py0:285px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q12\"][data-i=\"3\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMTIxLjkwLDE1MC4yMCAyODAuODUsMjI5LjY3IiBzdHJva2U9IiNhYTQyMWEiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjEyMS44OTk5OTk5OTk5OTk5OSIgY3k9IjE1MC4yIiByPSIyLjE1IiBmaWxsPSIjYWE0MjFhIi8+PGNpcmNsZSBjeD0iMjgwLjg0OTk5OTk5OTk5OTk3IiBjeT0iMjI5LjY3NDk5OTk5OTk5OTk4IiByPSIyLjE1IiBmaWxsPSIjYWE0MjFhIi8+PHRleHQgeD0iMjg1Ljg0OTk5OTk5OTk5OTk3IiB5PSIyMjUuNjc0OTk5OTk5OTk5OTgiIGZpbGw9IiNhYTQyMWEiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5MPC90ZXh0PjxjaXJjbGUgY3g9IjIxNS4zOTk5OTk5OTk5OTk5OCIgY3k9IjE5Ni45NSIgcj0iMi4xNSIgZmlsbD0iI2FhNDIxYSIvPjx0ZXh0IHg9IjIxOS4zOTk5OTk5OTk5OTk5OCIgeT0iMTkyLjk1IiBmaWxsPSIjYWE0MjFhIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+UDwvdGV4dD48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q20\"][data-i=\"0\"]{--px0:268px!important;--py0:640px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q20\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMzk3LjU1LDcyMS4zMCAzOTcuNTUsNjU1Ljg1IDQ4MS43MCw2ODMuOTAgNDM0Ljk1LDY5My4yNSAzOTcuNTUsNzIxLjMwIiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjM5Ny41NSIgY3k9IjcyMS4zMDAwMDAwMDAwMDAxIiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzg2LjU1IiB5PSI3MzIuMzAwMDAwMDAwMDAwMSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkU8L3RleHQ+PGNpcmNsZSBjeD0iMzk3LjU1IiBjeT0iNjU1Ljg1IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iMzg2LjU1IiB5PSI2NTIuODUiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5GPC90ZXh0PjxjaXJjbGUgY3g9IjQ4MS43MDAwMDAwMDAwMDAwNSIgY3k9IjY4My45IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNDg2LjcwMDAwMDAwMDAwMDA1IiB5PSI2ODUuOSIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkc8L3RleHQ+PGNpcmNsZSBjeD0iNDM0Ljk1MDAwMDAwMDAwMDA1IiBjeT0iNjkzLjI1IiByPSIyLjE1IiBmaWxsPSIjMDc1NGJkIi8+PHRleHQgeD0iNDM4Ljk1MDAwMDAwMDAwMDA1IiB5PSI2OTkuMjUiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5IPC90ZXh0Pjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q20\"][data-i=\"1\"]{--px0:268px!important;--py0:640px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q20\"][data-i=\"1\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMzk3LjU1LDY5My4yNSA0MzQuOTUsNjkzLjI1IiBzdHJva2U9IiNhYzQ4MTgiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxwb2x5bGluZSBwb2ludHM9IjM5Ny41NSw2ODMuOTAgNDgxLjcwLDY4My45MCIgc3Ryb2tlPSIjYWM0ODE4IiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48L3N2Zz4=) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q27\"][data-i=\"0\"]{--px0:89px!important;--py0:196px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q27\"][data-i=\"0\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMzI2LjU2LDMxMC4zNCAyOTguMjAsMjM5LjQ0IiBzdHJva2U9IiMwNzU0YmQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjMyNi41NiIgY3k9IjMxMC4zNDAwMDAwMDAwMDAwMyIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjMzMS41NiIgeT0iMzE5LjM0MDAwMDAwMDAwMDAzIiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QzwvdGV4dD48Y2lyY2xlIGN4PSIyOTguMiIgY3k9IjIzOS40NCIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjI4OC4yIiB5PSIyMzMuNDQiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5EPC90ZXh0Pjwvc3ZnPg==) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q27\"][data-i=\"1\"]{--px0:89px!important;--py0:196px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q27\"][data-i=\"1\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMjQxLjQ4LDMxMC4zNCAyNjkuODQsMjM5LjQ0IiBzdHJva2U9IiMwMDgxNmIiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjI0MS40OCIgY3k9IjMxMC4zNDAwMDAwMDAwMDAwMyIgcj0iMi4xNSIgZmlsbD0iIzAwODE2YiIvPjx0ZXh0IHg9IjIzMC40OCIgeT0iMzE4LjM0MDAwMDAwMDAwMDAzIiBmaWxsPSIjMDA4MTZiIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+RTwvdGV4dD48Y2lyY2xlIGN4PSIyNjkuODQiIGN5PSIyMzkuNDQiIHI9IjIuMTUiIGZpbGw9IiMwMDgxNmIiLz48dGV4dCB4PSIyNTkuODQiIHk9IjIzNC40NCIgZmlsbD0iIzAwODE2YiIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkY8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q27\"][data-i=\"2\"]{--px0:89px!important;--py0:196px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q27\"][data-i=\"2\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iMzU0LjkyLDMxMC4zNCAzMjYuNTYsMjM5LjQ0IiBzdHJva2U9IiNhZDQ1MWQiIHN0cm9rZS13aWR0aD0iMS41NSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjM1NC45MTk5OTk5OTk5OTk5NiIgY3k9IjMxMC4zNDAwMDAwMDAwMDAwMyIgcj0iMi4xNSIgZmlsbD0iI2FkNDUxZCIvPjx0ZXh0IHg9IjM1OS45MTk5OTk5OTk5OTk5NiIgeT0iMzE4LjM0MDAwMDAwMDAwMDAzIiBmaWxsPSIjYWQ0NTFkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+RzwvdGV4dD48Y2lyY2xlIGN4PSIzMjYuNTYiIGN5PSIyMzkuNDQiIHI9IjIuMTUiIGZpbGw9IiNhZDQ1MWQiLz48dGV4dCB4PSIzMzIuNTYiIHk9IjIzNC40NCIgZmlsbD0iI2FkNDUxZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkg8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q31\"][data-i=\"2\"]{--px0:359px!important;--py0:543px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q31\"][data-i=\"2\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNDQyLjkwLDQxNC4wMyA0MjcuOTksMzU0LjM5IDQ4Ny42MywzOTkuMTIgNDQyLjkwLDQxNC4wMyIgc3Ryb2tlPSIjMDc1NGJkIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSI0NDIuOSIgY3k9IjQxNC4wMzAwMDAwMDAwMDAwMyIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjQ0Ny45IiB5PSI0MjYuMDMwMDAwMDAwMDAwMDMiIGZpbGw9IiMwNzU0YmQiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5B4oKBPC90ZXh0PjxjaXJjbGUgY3g9IjQyNy45ODk5OTk5OTk5OTk5NSIgY3k9IjM1NC4zOSIgcj0iMi4xNSIgZmlsbD0iIzA3NTRiZCIvPjx0ZXh0IHg9IjQxNC45ODk5OTk5OTk5OTk5NSIgeT0iMzUwLjM5IiBmaWxsPSIjMDc1NGJkIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QuKCgTwvdGV4dD48Y2lyY2xlIGN4PSI0ODcuNjMiIGN5PSIzOTkuMTIiIHI9IjIuMTUiIGZpbGw9IiMwNzU0YmQiLz48dGV4dCB4PSI0OTEuNjMiIHk9IjQwMS4xMiIgZmlsbD0iIzA3NTRiZCIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkPigoE8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n.ln[data-q=\"q31\"][data-i=\"5\"]{--px0:359px!important;--py0:543px!important;--pw:44px!important;--ph:18px!important}\n.ln[data-q=\"q31\"][data-i=\"5\"] .tbo.pin{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1OTYiIGhlaWdodD0iODQyIiB2aWV3Qm94PSIwIDAgNTk2IDg0MiI+PHBvbHlsaW5lIHBvaW50cz0iNTE3LjQ1LDI5NC43NSA0NTcuODEsMjc5Ljg0IDUwMi41NCwzMzkuNDggNTE3LjQ1LDI5NC43NSIgc3Ryb2tlPSIjMDA4MTZiIiBzdHJva2Utd2lkdGg9IjEuNTUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSI1MTcuNDQ5OTk5OTk5OTk5OSIgY3k9IjI5NC43NSIgcj0iMi4xNSIgZmlsbD0iIzAwODE2YiIvPjx0ZXh0IHg9IjUyMi40NDk5OTk5OTk5OTk5IiB5PSIyOTcuNzUiIGZpbGw9IiMwMDgxNmIiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZm9udC1mYW1pbHk9IlRpbWVzIE5ldyBSb21hbiIgZm9udC1zaXplPSIxMiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBwYWludC1vcmRlcj0ic3Ryb2tlIj5B4oKCPC90ZXh0PjxjaXJjbGUgY3g9IjQ1Ny44MSIgY3k9IjI3OS44NDAwMDAwMDAwMDAwMyIgcj0iMi4xNSIgZmlsbD0iIzAwODE2YiIvPjx0ZXh0IHg9IjQ2Mi44MSIgeT0iMjc1Ljg0MDAwMDAwMDAwMDAzIiBmaWxsPSIjMDA4MTZiIiBmb250LXN0eWxlPSJpdGFsaWMiIGZvbnQtZmFtaWx5PSJUaW1lcyBOZXcgUm9tYW4iIGZvbnQtc2l6ZT0iMTIiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgcGFpbnQtb3JkZXI9InN0cm9rZSI+QuKCgjwvdGV4dD48Y2lyY2xlIGN4PSI1MDIuNTM5OTk5OTk5OTk5OTYiIGN5PSIzMzkuNDgiIHI9IjIuMTUiIGZpbGw9IiMwMDgxNmIiLz48dGV4dCB4PSI1MDYuNTM5OTk5OTk5OTk5OTYiIHk9IjM0OS40OCIgZmlsbD0iIzAwODE2YiIgZm9udC1zdHlsZT0iaXRhbGljIiBmb250LWZhbWlseT0iVGltZXMgTmV3IFJvbWFuIiBmb250LXNpemU9IjEyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHBhaW50LW9yZGVyPSJzdHJva2UiPkPigoI8L3RleHQ+PC9zdmc+) center/100% 100% no-repeat;pointer-events:none}\n";
document.head.append(style);
export const SOLUTIONS = [
 {
  "id": "q1",
  "ctlAt": [
   8,
   259
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         506.0,
         536.0
        ],
        "ys": [
         289.56,
         317.56
        ]
       },
       "rows": [
        [
         "$\\mathbf{C}$"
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
   357
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         507.9,
         537.9
        ],
        "ys": [
         403.40999999999997,
         431.40999999999997
        ]
       },
       "rows": [
        [
         "$\\mathbf{A}$"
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
   12.63,
   473
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         510.54999999999995,
         540.55
        ],
        "ys": [
         510.01,
         538.01
        ]
       },
       "rows": [
        [
         "$\\mathbf{B}$"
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
   12.63,
   574
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         513.25,
         543.25
        ],
        "ys": [
         615.06,
         643.06
        ]
       },
       "rows": [
        [
         "$\\mathbf{B}$"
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
   12.63,
   692
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         515.95,
         545.95
        ],
        "ys": [
         738.1600000000001,
         766.1600000000001
        ]
       },
       "rows": [
        [
         "$\\mathbf{C}$"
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
   11.63,
   83
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         517.65,
         547.65
        ],
        "ys": [
         120.56,
         148.56
        ]
       },
       "rows": [
        [
         "$\\mathbf{B}$"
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
   10.63,
   212
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         518.4,
         548.4
        ],
        "ys": [
         263.40999999999997,
         291.40999999999997
        ]
       },
       "rows": [
        [
         "$\\mathbf{B}$"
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
   335
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         518.5,
         548.5
        ],
        "ys": [
         392.65999999999997,
         420.65999999999997
        ]
       },
       "rows": [
        [
         "$\\mathbf{A}$"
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
   12.63,
   465
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         519.7,
         549.7
        ],
        "ys": [
         513.1600000000001,
         541.1600000000001
        ]
       },
       "rows": [
        [
         "$\\mathbf{D}$"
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
   8.63,
   586
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         519.75,
         549.75
        ],
        "ys": [
         641.3599999999999,
         669.3599999999999
        ]
       },
       "rows": [
        [
         "$\\mathbf{A}$"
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
   10.63,
   710
  ],
  "ctlRows": 2,
  "ctlScale": 0.87,
  "boxes": [
   {
    "bare": true,
    "steps": [
     {
      "table": {
       "pin": "center",
       "at": {
        "xs": [
         519.05,
         549.05
        ],
        "ys": [
         742.46,
         770.46
        ]
       },
       "rows": [
        [
         "$\\mathbf{C}$"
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
   10.63,
   81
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
         318,
         567
        ],
        "ys": [
         163,
         181
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{From } A \\text{ to } P,\\quad \\quad \\Delta y=5-(-3)=8.$"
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
         535
        ],
        "ys": [
         199,
         217
        ]
       },
       "rows": [
        [
         "$\\Delta x=\\tfrac{8}{2}=4,\\quad \\quad  k=-2+4=2$"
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
         318,
         503
        ],
        "ys": [
         250,
         268
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace P(2,5),\\quad \\quad  L:\\ y=6-\\tfrac{1}{2}x$"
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
   9.63,
   367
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
         254
        ],
        "ys": [
         446,
         464
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace PS=2,\\quad \\quad AD=3\\times 2=6$"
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
         196
        ],
        "ys": [
         480,
         498
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace P(0,2),\\quad R(2,-2)$"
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
         247
        ],
        "ys": [
         517,
         535
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace 4-6=-2,\\quad \\quad 3-6=-3$"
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
         263
        ],
        "ys": [
         546,
         564
        ]
       },
       "rows": [
        [
         "$A(-2,3),\\quad B(-2,-3),\\quad C(4,-3)$"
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
   34,
   626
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
         138
        ],
        "ys": [
         688,
         706
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace H(2,-1)$"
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
         257
        ],
        "ys": [
         717,
         735
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace AB=4,\\quad DC=11,\\quad h=4$"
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
         186
        ],
        "ys": [
         745,
         763
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}(4+11)\\times 4$"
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
         142
        ],
        "ys": [
         773,
         791
        ]
       },
       "rows": [
        [
         "$=30\\ \\text{sq. units}$"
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
   12.63,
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
         63,
         288
        ],
        "ys": [
         148,
         166
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace x_Q=2(-2)-(-7)=3,\\quad Q(3,6)$"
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
         231
        ],
        "ys": [
         178,
         196
        ]
       },
       "rows": [
        [
         "$y_R=2(3)-6=0,\\quad R(3,0)$"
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
         264
        ],
        "ys": [
         230,
         248
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Twice using the given mirrors.}$"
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
         234
        ],
        "ys": [
         261,
         279
        ]
       },
       "rows": [
        [
         "$R(3,0)\\xrightarrow{M}Q(3,6)\\xrightarrow{L}P(-7,6)$"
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
   36,
   329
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
         265
        ],
        "ys": [
         344,
         362
        ]
       },
       "rows": [
        [
         "$\\text{Enclosing rectangle}\\quad \\quad 4\\times 4=16$"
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
         197
        ],
        "ys": [
         377,
         395
        ]
       },
       "rows": [
        [
         "$\\text{Three outside triangles}$"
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
         246
        ],
        "ys": [
         410,
         428
        ]
       },
       "rows": [
        [
         "$\\tfrac{1}{2}\\times (4\\times 1+2\\times 3+2\\times 4)=9$"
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
         266
        ],
        "ys": [
         443,
         461
        ]
       },
       "rows": [
        [
         "$\\text{Shaded area}=16-9=7\\ \\text{sq. units}$"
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
   13.63,
   550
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
         257
        ],
        "ys": [
         587,
         605
        ]
       },
       "rows": [
        [
         "$\\text{Area of }\\triangle OCA=\\tfrac{1}{2}\\times 5\\times 4=10$"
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
         252
        ],
        "ys": [
         623,
         641
        ]
       },
       "rows": [
        [
         "$\\text{Area of }\\triangle ODA=\\tfrac{1}{2}\\times 5\\times 2=5$"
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
         209
        ],
        "ys": [
         659,
         677
        ]
       },
       "rows": [
        [
         "$\\text{Area of }\\triangle ACD=10-5$"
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
         138
        ],
        "ys": [
         695,
         713
        ]
       },
       "rows": [
        [
         "$=5\\ \\text{sq. units}$"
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
   14.63,
   132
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
         218
        ],
        "ys": [
         161,
         179
        ]
       },
       "rows": [
        [
         "$OQ=3p,\\quad \\quad  PQ=p+1$"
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
         198
        ],
        "ys": [
         193,
         211
        ]
       },
       "rows": [
        [
         "$3p+(p+1)+13=30$"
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
         111
        ],
        "ys": [
         225,
         243
        ]
       },
       "rows": [
        [
         "$4p=16$"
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
         97
        ],
        "ys": [
         257,
         275
        ]
       },
       "rows": [
        [
         "$p=4$"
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
   12.63,
   341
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
         258
        ],
        "ys": [
         354,
         372
        ]
       },
       "rows": [
        [
         "$AC=4-(-5)=9,\\quad \\quad BD=5$"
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
         125
        ],
        "ys": [
         389,
         407
        ]
       },
       "rows": [
        [
         "$AC\\perp BD$"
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
         194
        ],
        "ys": [
         424,
         442
        ]
       },
       "rows": [
        [
         "$\\text{Area}=\\tfrac{1}{2}\\times AC\\times BD$"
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
         227
        ],
        "ys": [
         459,
         477
        ]
       },
       "rows": [
        [
         "$=\\tfrac{1}{2}\\times 9\\times 5=22.5\\ \\text{sq. units}$"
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
   10.63,
   563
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
         255
        ],
        "ys": [
         631,
         649
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{Split at heights }y=1,\\ y=2.$"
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
         258
        ],
        "ys": [
         663,
         681
        ]
       },
       "rows": [
        [
         "$\\text{Top triangle}\\quad \\quad \\tfrac{1}{2}\\times 9\\times 3=13.5$"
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
         267
        ],
        "ys": [
         695,
         713
        ]
       },
       "rows": [
        [
         "$\\text{Middle strip}\\quad \\quad \\tfrac{1}{2}(4+9)\\times 1=6.5$"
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
         261
        ],
        "ys": [
         727,
         745
        ]
       },
       "rows": [
        [
         "$\\text{Bottom triangle}\\quad \\quad \\tfrac{1}{2}\\times 4\\times 3=6$"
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
         272
        ],
        "ys": [
         759,
         777
        ]
       },
       "rows": [
        [
         "$\\text{Area}=13.5+6.5+6=26\\ \\text{sq. units}$"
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
         454,
         530
        ],
        "ys": [
         158,
         176
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace C(2,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         454,
         496
        ],
        "ys": [
         188,
         206
        ]
       },
       "rows": [
        [
         "$D(0,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         454,
         516
        ],
        "ys": [
         218,
         236
        ]
       },
       "rows": [
        [
         "$E(-4,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         454,
         506
        ],
        "ys": [
         248,
         266
        ]
       },
       "rows": [
        [
         "$F(-2,2)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         454,
         506
        ],
        "ys": [
         278,
         296
        ]
       },
       "rows": [
        [
         "$G(4,-3)$"
        ]
       ]
      }
     },
     {
      "table": {
       "pin": "left",
       "at": {
        "xs": [
         454,
         497
        ],
        "ys": [
         308,
         326
        ]
       },
       "rows": [
        [
         "$H(2,2)$"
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
   375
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
         188
        ],
        "ys": [
         410,
         428
        ]
       },
       "rows": [
        [
         "$\\lvert (h-3)-(-6)\\rvert=10$"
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
         134
        ],
        "ys": [
         445,
         463
        ]
       },
       "rows": [
        [
         "$\\lvert h+3\\rvert=10$"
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
         480,
         498
        ]
       },
       "rows": [
        [
         "$h+3=10\\quad \\quad \\text{or}\\quad \\quad h+3=-10$"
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
         212
        ],
        "ys": [
         515,
         533
        ]
       },
       "rows": [
        [
         "$h=7\\quad \\quad \\text{or}\\quad \\quad h=-13$"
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
   33,
   592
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
         254
        ],
        "ys": [
         675,
         693
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace A_1=(-5+6,-3)=(1,-3)$"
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
         316
        ],
        "ys": [
         704,
         722
        ]
       },
       "rows": [
        [
         "$B_1=(1,3)\\quad \\quad \\text{by a clockwise quarter turn.}$"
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
         361
        ],
        "ys": [
         748,
         766
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace A_2=(1,3)=B_1.\\quad \\quad \\text{Yes, the points coincide.}$"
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
   12.63,
   81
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
         286
        ],
        "ys": [
         110,
         128
        ]
       },
       "rows": [
        [
         "$PQ=5-1=4,\\quad \\quad \\text{height}=\\lvert m-2\\rvert$"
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
         328
        ],
        "ys": [
         146,
         164
        ]
       },
       "rows": [
        [
         "$\\tfrac{1}{2}\\times 4\\times \\lvert m-2\\rvert=14\\quad \\quad \\Rightarrow\\quad \\quad \\lvert m-2\\rvert=7$"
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
         309
        ],
        "ys": [
         182,
         200
        ]
       },
       "rows": [
        [
         "$m=2-7=-5\\quad \\quad \\text{or}\\quad \\quad m=2+7=9$"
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
   11.63,
   279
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
         310
        ],
        "ys": [
         493,
         511
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace \\text{(i) } (x,y)\\mapsto (x,2-y)\\mapsto (x+5,2-y)$"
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
         306
        ],
        "ys": [
         525,
         543
        ]
       },
       "rows": [
        [
         "$A_1(0,-3),\\quad \\quad B_1(-1,1),\\quad \\quad C_1(3,-2)$"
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
         62,
         199
        ],
        "ys": [
         589,
         607
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace \\text{(i) } (x,y)\\mapsto (y,-x)$"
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
         275
        ],
        "ys": [
         621,
         639
        ]
       },
       "rows": [
        [
         "$A_2(5,5),\\quad \\quad B_2(1,6),\\quad \\quad C_2(4,2)$"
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
     }
    ]
   }
  ]
 },
 {
  "id": "q32",
  "ctlAt": [
   15.63,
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
         66,
         392
        ],
        "ys": [
         111,
         129
        ]
       },
       "rows": [
        [
         "$AB=1-(-4)=5,\\quad \\quad \\tfrac{1}{2}\\times 5h=15\\quad \\quad \\Rightarrow\\quad \\quad h=6$"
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
         325
        ],
        "ys": [
         147,
         165
        ]
       },
       "rows": [
        [
         "$y_C=2+6=8\\quad \\quad \\text{or}\\quad \\quad y_C=2-6=-4$"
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
         367
        ],
        "ys": [
         183,
         201
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant I}\\quad \\quad (1,8)\\quad \\quad \\quad \\text{Quadrant II}\\quad \\quad (-4,8)$"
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
         403
        ],
        "ys": [
         219,
         237
        ]
       },
       "rows": [
        [
         "$\\text{Quadrant III}\\quad \\quad (-7,-4)\\quad \\quad \\quad \\text{Quadrant IV}\\quad \\quad (6,-4)$"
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
   8.63,
   310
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
         342
        ],
        "ys": [
         491,
         509
        ]
       },
       "rows": [
        [
         "$\\text{(a)}\\enspace n+7=m,\\quad \\quad \\tfrac{m}{2}=4n\\quad \\quad \\Rightarrow\\quad \\quad m=8n$"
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
         301
        ],
        "ys": [
         521,
         539
        ]
       },
       "rows": [
        [
         "$n+7=8n\\quad \\quad \\Rightarrow\\quad \\quad n=1,\\quad \\quad m=8$"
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
         289
        ],
        "ys": [
         571,
         589
        ]
       },
       "rows": [
        [
         "$\\text{(b)}\\enspace A(16,8),\\quad \\quad B(4,8),\\quad \\quad C(4,-2)$"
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
         615,
         633
        ]
       },
       "rows": [
        [
         "$\\text{(c)}\\enspace \\text{(i) } D(16,-2)$"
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
         492
        ],
        "ys": [
         646,
         664
        ]
       },
       "rows": [
        [
         "$\\text{(ii) } \\text{Perimeter}=2(12+10)=44\\ \\text{units},\\quad \\quad \\text{area}=12\\times 10=120\\ \\text{sq. units}$"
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
         270
        ],
        "ys": [
         700,
         718
        ]
       },
       "rows": [
        [
         "$\\text{(d)}\\enspace \\text{(i) } E=(4-12,-2)=(-8,-2)$"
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
         320
        ],
        "ys": [
         731,
         749
        ]
       },
       "rows": [
        [
         "$\\text{(ii) } \\text{Area of }ABEC=12\\times 10=120\\ \\text{sq. units}$"
        ]
       ]
      }
     }
    ]
   }
  ]
 }
];
