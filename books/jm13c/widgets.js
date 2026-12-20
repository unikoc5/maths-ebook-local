// JM13 • Question-specific algebra workshops. All math is typeset locally.
const cards = {
 "q2": {
  "mode": "chain",
  "target": "c",
  "orig": "a=-5c+2",
  "hints": [
   "Subtract 2 on both sides.",
   "Reverse both signs.",
   "Divide both sides by 5."
  ],
  "steps": [
   "a-2=-5c",
   "5c=2-a",
   "c=\\dfrac{2-a}{5}"
  ]
 },
 "q3": {
  "mode": "chain",
  "target": "p",
  "orig": "3p-3q+7=0",
  "hints": [
   "Keep the term in p on its own side.",
   "Divide by 3."
  ],
  "steps": [
   "3p=3q-7",
   "p=\\dfrac{3q-7}{3}"
  ]
 },
 "q5": {
  "mode": "chain",
  "target": "m",
  "orig": "A=mc-a",
  "hints": [
   "Add a on both sides.",
   "Divide by c."
  ],
  "steps": [
   "mc=A+a",
   "m=\\dfrac{A+a}{c}"
  ]
 },
 "q6": {
  "mode": "chain",
  "target": "p",
  "orig": "m=3n+2p",
  "hints": [
   "Subtract 3n from each side.",
   "Divide by 2."
  ],
  "steps": [
   "2p=m-3n",
   "p=\\dfrac{m-3n}{2}"
  ]
 },
 "q8": {
  "mode": "chain",
  "target": "c",
  "orig": "a=3c-4b^2",
  "hints": [
   "Add the squared term on both sides.",
   "Divide by 3."
  ],
  "steps": [
   "3c=a+4b^2",
   "c=\\dfrac{a+4b^2}{3}"
  ]
 },
 "q11": {
  "mode": "chain",
  "target": "t",
  "orig": "v=u^2-5t",
  "hints": [
   "Subtract the squared term from both sides.",
   "Change the sign on each side.",
   "Divide by 5."
  ],
  "steps": [
   "-5t=v-u^2",
   "5t=u^2-v",
   "t=\\dfrac{u^2-v}{5}"
  ]
 },
 "q13": {
  "mode": "chain",
  "target": "a",
  "orig": "d=\\dfrac{2ab}{c}",
  "hints": [
   "Clear the denominator by multiplying by c.",
   "Remove both factors multiplying a."
  ],
  "steps": [
   "dc=2ab",
   "a=\\dfrac{dc}{2b}"
  ]
 },
 "q15": {
  "mode": "chain",
  "target": "a",
  "orig": "D=\\dfrac{a+b}{f}",
  "hints": [
   "Multiply both sides by f.",
   "Remove b by subtraction."
  ],
  "steps": [
   "Df=a+b",
   "a=Df-b"
  ]
 },
 "q16": {
  "mode": "chain",
  "target": "h",
  "orig": "V=\\tfrac{1}{3}a^2h",
  "hints": [
   "Multiply both sides by 3.",
   "Divide by the square of a."
  ],
  "steps": [
   "3V=a^2h",
   "h=\\dfrac{3V}{a^2}"
  ]
 },
 "q18": {
  "mode": "chain",
  "target": "k",
  "orig": "h=-\\dfrac{1}{k+1}",
  "hints": [
   "Clear the bracket in the denominator.",
   "Expand, then remove the term in h without k.",
   "Divide by h."
  ],
  "steps": [
   "h(k+1)=-1",
   "hk=-1-h",
   "k=\\dfrac{-1-h}{h}"
  ]
 },
 "q19": {
  "mode": "chain",
  "target": "x",
  "orig": "\\dfrac{y}{5}=\\dfrac{3}{x}",
  "hints": [
   "Cross multiply and evaluate the constant product.",
   "Divide by y."
  ],
  "steps": [
   "xy=5\\times 3",
   "x=\\dfrac{15}{y}"
  ]
 },
 "q23": {
  "mode": "chain",
  "target": "b",
  "orig": "\\dfrac{2}{3b}=\\dfrac{a^2}{a+2}",
  "hints": [
   "Cross multiply. Keep the binomial in brackets.",
   "Expand the bracket and divide by the factor multiplying b."
  ],
  "steps": [
   "2(a+2)=3a^2b",
   "b=\\dfrac{2a+4}{3a^2}"
  ]
 },
 "q24": {
  "mode": "chain",
  "target": "x",
  "orig": "\\dfrac{2}{y+1}=\\dfrac{3}{2+x}",
  "hints": [
   "Cross multiply without expanding.",
   "Expand and collect the constant terms.",
   "Divide by 2."
  ],
  "steps": [
   "3(y+1)=2(2+x)",
   "2x=3y-1",
   "x=\\dfrac{3y-1}{2}"
  ]
 },
 "q25": {
  "mode": "chain",
  "target": "x",
  "orig": "\\dfrac{y}{5}-1=\\dfrac{3}{x}",
  "hints": [
   "Multiply every term by the common denominator.",
   "Take x outside the bracket.",
   "Divide by the entire bracket."
  ],
  "steps": [
   "xy-5x=15",
   "x(y-5)=15",
   "x=\\dfrac{15}{y-5}"
  ]
 },
 "q26": {
  "mode": "chain",
  "target": "k",
  "orig": "\\dfrac{2}{k}=\\dfrac{1}{h+1}+2",
  "hints": [
   "Multiply every term by both denominators.",
   "Expand both brackets.",
   "Factor k from all its terms.",
   "Divide by its coefficient."
  ],
  "steps": [
   "2(h+1)=k+2k(h+1)",
   "2h+2=k+2kh+2k",
   "k(2h+3)=2h+2",
   "k=\\dfrac{2h+2}{2h+3}"
  ]
 },
 "q27": {
  "mode": "chain",
  "target": "x",
  "orig": "\\dfrac{1}{y+2}-3=\\dfrac{3y}{x}",
  "hints": [
   "Clear both denominators without expanding.",
   "Expand the two products.",
   "Take x outside a single bracket.",
   "Divide by the bracket."
  ],
  "steps": [
   "x-3x(y+2)=3y(y+2)",
   "x-3xy-6x=3y^2+6y",
   "x(-3y-5)=3y^2+6y",
   "x=\\dfrac{3y^2+6y}{-3y-5}"
  ]
 },
 "q28": {
  "mode": "chain",
  "target": "x",
  "orig": "v=bx-cx",
  "hints": [
   "Factor x out of the difference.",
   "Divide by the bracket."
  ],
  "steps": [
   "v=x(b-c)",
   "x=\\dfrac{v}{b-c}"
  ]
 },
 "q30": {
  "mode": "chain",
  "target": "b",
  "orig": "R-fb=5b+cb",
  "hints": [
   "Add the product fb on both sides.",
   "Take b outside the bracket.",
   "Divide by the bracket."
  ],
  "steps": [
   "R=5b+cb+fb",
   "R=b(5+c+f)",
   "b=\\dfrac{R}{5+c+f}"
  ]
 },
 "q31": {
  "mode": "chain",
  "target": "x",
  "orig": "v-u^2x=bx-cx",
  "hints": [
   "Add the term containing the square of u to both sides.",
   "Factor x from three terms.",
   "Divide by the whole bracket."
  ],
  "steps": [
   "v=bx-cx+u^2x",
   "v=x(b-c+u^2)",
   "x=\\dfrac{v}{b-c+u^2}"
  ]
 },
 "q32": {
  "mode": "chain",
  "target": "b",
  "orig": "ab+bc=cd+bd",
  "hints": [
   "Move the term bd to the left.",
   "Take b outside the bracket.",
   "Divide by the bracket."
  ],
  "steps": [
   "ab+bc-bd=cd",
   "b(a+c-d)=cd",
   "b=\\dfrac{cd}{a+c-d}"
  ]
 },
 "q33": {
  "mode": "chain",
  "target": "y",
  "orig": "5y=a(c+y)",
  "hints": [
   "Distribute a over the sum.",
   "Collect both terms containing y.",
   "Factor out y.",
   "Divide by its coefficient."
  ],
  "steps": [
   "5y=ac+ay",
   "5y-ay=ac",
   "y(5-a)=ac",
   "y=\\dfrac{ac}{5-a}"
  ]
 },
 "q34": {
  "mode": "chain",
  "target": "b",
  "orig": "ab-bc=e(d+b)",
  "hints": [
   "Expand the bracket.",
   "Subtract the term eb from both sides.",
   "Take b outside a bracket.",
   "Divide by the bracket."
  ],
  "steps": [
   "ab-bc=ed+eb",
   "ab-bc-eb=ed",
   "b(a-c-e)=ed",
   "b=\\dfrac{ed}{a-c-e}"
  ]
 },
 "q36": {
  "mode": "chain",
  "target": "y",
  "orig": "a(x+y)=D(c+y)",
  "hints": [
   "Expand the two products.",
   "Collect the terms in y on the left.",
   "Take y outside the bracket.",
   "Divide by the difference of the coefficients."
  ],
  "steps": [
   "ax+ay=Dc+Dy",
   "ay-Dy=Dc-ax",
   "y(a-D)=Dc-ax",
   "y=\\dfrac{Dc-ax}{a-D}"
  ]
 },
 "q40": {
  "mode": "chain",
  "target": "y",
  "orig": "x=\\dfrac{3-y}{3+y}",
  "hints": [
   "Clear the denominator and expand the product.",
   "Put both terms in y on the left.",
   "Factor out y.",
   "Divide by the bracket."
  ],
  "steps": [
   "3x+xy=3-y",
   "xy+y=3-3x",
   "y(x+1)=3-3x",
   "y=\\dfrac{3-3x}{x+1}"
  ]
 },
 "q41": {
  "mode": "chain",
  "target": "a",
  "orig": "p=\\dfrac{ma}{m-a}",
  "hints": [
   "Clear the denominator and expand the product.",
   "Collect the terms in a.",
   "Factor out a.",
   "Divide by the bracket."
  ],
  "steps": [
   "pm-pa=ma",
   "ma+pa=pm",
   "a(m+p)=pm",
   "a=\\dfrac{pm}{m+p}"
  ]
 },
 "q42": {
  "mode": "chain",
  "target": "p",
  "orig": "t=\\dfrac{3-p}{5p}",
  "hints": [
   "Clear the denominator.",
   "Add p on both sides.",
   "Take p outside the bracket.",
   "Divide by its coefficient."
  ],
  "steps": [
   "5pt=3-p",
   "5pt+p=3",
   "p(5t+1)=3",
   "p=\\dfrac{3}{5t+1}"
  ]
 },
 "q43": {
  "mode": "chain",
  "target": "n",
  "orig": "m=\\dfrac{an}{bn+m}",
  "hints": [
   "Clear the denominator and distribute m.",
   "Collect the terms in n.",
   "Factor n out of the difference.",
   "Divide by the bracket."
  ],
  "steps": [
   "bmn+m^2=an",
   "an-bmn=m^2",
   "n(a-bm)=m^2",
   "n=\\dfrac{m^2}{a-bm}"
  ]
 },
 "q44": {
  "mode": "chain",
  "target": "n",
  "orig": "r=\\dfrac{2(b+n)}{n-a}",
  "hints": [
   "Clear the denominator and expand both products.",
   "Collect the terms in n on the left.",
   "Take n outside the bracket.",
   "Divide by its coefficient."
  ],
  "steps": [
   "rn-ra=2b+2n",
   "rn-2n=2b+ra",
   "n(r-2)=2b+ra",
   "n=\\dfrac{2b+ra}{r-2}"
  ]
 },
 "q45": {
  "mode": "chain",
  "target": "a",
  "orig": "G=\\dfrac{a}{x}+\\dfrac{a}{y}",
  "hints": [
   "Multiply all three terms by xy.",
   "Factor out a and put the product on the left.",
   "Divide by the bracket."
  ],
  "steps": [
   "Gxy=ay+ax",
   "a(x+y)=Gxy",
   "a=\\dfrac{Gxy}{x+y}"
  ]
 },
 "q48": {
  "mode": "chain",
  "target": "t",
  "orig": "\\dfrac{p}{t}+\\dfrac{q}{r}=1",
  "hints": [
   "Multiply each term by tr.",
   "Collect both terms containing t.",
   "Factor out t.",
   "Divide by the bracket."
  ],
  "steps": [
   "pr+qt=tr",
   "tr-qt=pr",
   "t(r-q)=pr",
   "t=\\dfrac{pr}{r-q}"
  ]
 },
 "q49": {
  "mode": "chain",
  "target": "b",
  "orig": "\\dfrac{3}{a}-\\dfrac{2}{b}=\\dfrac{1}{c}",
  "hints": [
   "Multiply every term by abc.",
   "Collect the terms containing b.",
   "Take b outside the bracket.",
   "Divide by its coefficient."
  ],
  "steps": [
   "3bc-2ac=ab",
   "3bc-ab=2ac",
   "b(3c-a)=2ac",
   "b=\\dfrac{2ac}{3c-a}"
  ]
 },
 "q50": {
  "mode": "chain",
  "target": "u",
  "orig": "\\dfrac{1}{u}-\\dfrac{1}{v}=\\dfrac{1}{f}",
  "hints": [
   "Multiply every term by uvf.",
   "Add the product uf to both sides.",
   "Take u outside the bracket.",
   "Divide by the bracket."
  ],
  "steps": [
   "fv-uf=uv",
   "fv=uf+uv",
   "u(f+v)=fv",
   "u=\\dfrac{fv}{f+v}"
  ]
 },
 "q51": {
  "mode": "chain",
  "target": "x",
  "orig": "y=\\dfrac{3}{x-y}-\\dfrac{4}{2(y-x)}",
  "hints": [
   "Use the opposite signs of the denominators and clear both fractions.",
   "Expand and add the constants.",
   "Divide by 2 and isolate the product xy.",
   "Divide by y."
  ],
  "steps": [
   "2y(x-y)=6+4",
   "2xy-2y^2=10",
   "xy=5+y^2",
   "x=\\dfrac{5+y^2}{y}"
  ]
 },
 "q52": {
  "mode": "chain",
  "target": "x",
  "orig": "y=\\dfrac{2x}{a-b}+\\dfrac{x}{2(b-a)}",
  "hints": [
   "Multiply through by twice the first denominator. Watch the minus sign.",
   "Combine the terms in x.",
   "Divide by 3."
  ],
  "steps": [
   "2y(a-b)=4x-x",
   "3x=2y(a-b)",
   "x=\\dfrac{2}{3}y(a-b)"
  ]
 }
};
const tex = s => window.katex.renderToString(s, {throwOnError:true, strict:'error'});
const frac=(a,b)=>'\\dfrac{'+a+'}{'+b+'}';
const product=xs=>xs.join('\\cdot ')||'1';
const canon=t=>t.replace('(2b+a)','(a+2b)').replace('(k+h)','(h+k)');
const shuffle=xs=>{
 const a=xs.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
};
const css=`
.j13{--o:#153354;--t:#006f65;--b:#2862ab;--rule:#d0dce5;color:var(--o);font:15px/1.44 "Segoe UI",sans-serif;max-width:650px;margin:auto;padding-top:4px}
.j13 *{box-sizing:border-box}
.j13 .bar,.j13 .tiles,.j13 .actions,.j13 .halves,.j13 .inputs{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}
.j13 .bar{justify-content:space-between;margin-bottom:12px}
.j13 .tag,.j13 .lab{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--t)}
.j13 h2{margin:2px 0;font:650 23px/1.2 "Segoe UI",sans-serif;color:var(--o)}
.j13 p{margin:10px 0}
.j13 .j13-surface,.j13 .prior,.j13 .proof{padding:13px 12px;border:1px solid var(--rule);border-radius:12px;background:#fff}
.j13 .prior{text-align:center;background:#eef4fb;color:#193d70;border:0;padding-block:16px;margin:10px 0;font-size:17px}
.j13 .prior small{display:block;margin:0 0 10px;font:600 13px "Segoe UI",sans-serif}
.j13 .katex{font-size:1.15em;color:inherit;white-space:normal}
.j13 .j13-surface .katex{white-space:nowrap}
.j13 button,.j13 input{font:600 14px "Segoe UI",sans-serif;min-height:38px;padding:8px 12px;border-radius:9px;border:1px solid #b8cadb;background:#fff;color:var(--o);height:auto;width:auto;box-shadow:none;touch-action:manipulation}
.j13 button:not(:disabled){cursor:pointer}
.j13 button:focus-visible,.j13 input:focus-visible{outline:3px solid #f0aa2d;outline-offset:2px}
.j13 button.tile,.j13 .socket{position:relative;min-width:42px;min-height:46px;font-size:16px;padding:8px 11px;background:#f4f8fd;border:1px solid #bbcfe5;border-bottom-width:3px;color:#153d76}
.j13 .tile.sel,.j13 .socket.sel{background:#fff1cd;border-color:#d38a11;color:#754606}
.j13 button.cut{opacity:1;color:#536273;background:#f5f6f7;border-color:#dae2e5}
.j13 .cut:after{content:"";position:absolute;top:50%;left:4%;width:92%;background:#cd4027;height:2px;transform:rotate(-28deg);animation:jm13cut .36s ease-out}
.j13 .slot,.j13 .socket{border:2px dashed #88a4c0;border-radius:8px;padding:10px;min-height:44px;min-width:70px;display:grid;place-items:center}
.j13 .slot{flex:1;color:var(--b)}
.j13 .well{padding:10px 0}
.j13 .well+.well{border-top:2px solid var(--o)}
.j13 .well .lab{text-align:left;margin-bottom:5px}
.j13 .cta,.j13 .done{background:var(--t);color:white;border-color:var(--t)}
.j13 .done{padding:11px 15px;border-radius:9px;margin-top:12px;text-align:center;font-weight:600}
.j13 .msg{background:#edf7f3;color:#0d6256;padding:10px 13px;border-radius:8px;margin:12px 0;min-height:43px}
.j13 .bad{background:#fff1e7;color:#91350e}
.j13 .proof{margin-top:16px;background:#fffcf6}
.j13 .entry{display:grid;align-items:center;grid-template-columns:22px 1fr;gap:10px;padding:10px 0;border-bottom:1px solid var(--rule);overflow-wrap:anywhere}
.j13 .entry:last-child{border:0;animation:jm13arrive .32s ease-out}
.j13 .entry i{color:white;background:var(--t);font:600 12px/22px "Segoe UI",sans-serif;border-radius:50%;text-align:center}
.j13 .entry .katex{font-size:1.09em}
.j13 .dot{color:#869bb4}
.j13 .track{width:100%;height:6px;border-radius:9px;background:#e1e7ee;overflow:hidden;margin-top:8px}
.j13 .track div{height:100%;background:var(--t);transition:width .36s}
.j13 .inputs label{display:grid;gap:5px;text-align:center}
.j13 input{width:104px;text-align:center;font-size:18px;padding:7px;color:#1a488a}
.j13 svg{width:100%;height:auto;max-height:176px;display:block}
.j13 svg text{font:600 13px "Segoe UI",sans-serif;fill:var(--o)}
.j13 .actions{padding-top:12px}
.j13 .actions button{min-height:36px;font-size:13px}
.j13 .actions button.cta{font-size:15px}
.j13 button:disabled:not(.cut){opacity:.55}
.j13 .socket.ok{border:1px solid #58a79b;background:#edf9f7;opacity:1;color:var(--t)}
.j13 .group{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px 0}
.j13 .group+.group{border-top:1px solid var(--rule)}
@keyframes jm13cut{from{transform:rotate(-28deg) scaleX(0)}}@keyframes jm13arrive{from{opacity:.1;transform:translateY(-6px)}}
@media(max-width:840px){body .drawer:has(.j13){width:min(100%,540px)}.j13 .prior{font-size:15px}.j13 button.tile{font-size:15px;padding:7px}.j13 .entry{font-size:14px}}
@media(prefers-reduced-motion:reduce){.j13 *,.j13 *:after{animation:none!important;transition:none!important}}
`;
const button=(act,label,cls='',off=false)=>`<button type="button" class="${cls}" data-j="${act}" ${off?'disabled':''}>${label}</button>`;
const tile=(act,val,cls='',off=false)=>button(act,tex(val),'tile '+cls,off);
const prior=(eq,caption='')=>`<div class="prior">${caption?'<small>'+caption+'</small>':''}${tex(eq)}</div>`;
const log=items=>items.length?`<div class="proof"><div class="lab">Your working</div>${items.map((s,i)=>`<div class="entry"><i>${i+1}</i><div>${s}</div></div>`).join('')}</div>`:'';
const feedback=(msg,bad)=>`<div role="status" aria-live="polite" class="msg ${bad?'bad':''}">${msg}</div>`;
function head(title,n,total){
 return `<div class="bar"><div><div class="tag">JM13 · Workshop</div><h2>${title}</h2></div><span class="tag">${n} of ${total}</span><div class="track"><div style="width:${100*n/total}%"></div></div></div>`;
}
function actions(main,undoable){
 return '<div class="actions">'+button('undo','Undo','',!undoable)+button('restart','Restart')+main+'</div>';
}
function advance(text,enabled=true){return button('next',text,'cta',!enabled)}
function stepSummary(q,num){return q.steps.slice(0,num).map(s=>tex('='+s))}
function workshop(q,id,root){
 let moves=[],history=[],error='',message='',chosen=null,pages=0,won=false;
 const pair=q.mode==='pair',lcd=q.mode==='lcd',chain=q.mode==='chain';
 const lanes=q.lanes||[],terms=q.terms||[],deck=[];
 const pairs=pair?lanes[0].reduce((a,x,i)=>a+(lanes[0].slice(0,i+1).filter(t=>canon(t)===canon(x)).length<=lanes[1].filter(t=>canon(t)===canon(x)).length?1:0),0):0;
 if(lcd)deck.push(...shuffle([...new Set([...terms.map(t=>t[2]),'1','2','3',q.target])]));
 const halves=chain?q.steps.map(s=>s.split('=')):[];
 const boards=halves.map(([a,b],i)=>{
  // Each full equation is rebuilt, including the side containing the subject.
  const opposite=t=>/[+-]/.test(t)?t.replace(/[+-]/,x=>x==='-'?'+':'-'):'-('+t+')';
  const other=[...new Set([a,b,opposite(a),opposite(b),...(i?[halves[i-1][0]]:[])])];
  return shuffle(other);
 });
 let pick=[],paused=false;
 const isUsed=(r,i)=>moves.some(p=>p[r]===i);
 const original=lcd?terms.map(([n,d])=>(/^[+-]/.test(n)?n[0]:'')+frac(n.replace(/^[+-]/,''),d)).join(''):q.orig;
 const total=pair?pairs:lcd?terms.length:halves.length;
 const sub=id==='q41'?' - '+frac('5','x+4'):' - '+frac('1','3x^2');
 const extra=pair&&q.steps.length===4&&['q41','q45'].includes(id);
 function remaining(){
  const parts=lanes.map((list,r)=>product(list.filter((_,i)=>!isUsed(r,i))));
  return frac(...parts)+(extra?sub:'');
 }
 function scaleTerm(i,mul){
  const [n,d]=terms[i],sign=n.startsWith('-')?'-':n.startsWith('+')?'+':'',a=n.replace(/^[+-]/,'');
  if(!mul)return sign+frac(a,d);
  return sign+frac(a,d)+'\\times '+frac(mul,mul);
 }
 function paint(){
  const n=moves.length, solved=n===total;
  let h=head(pair?'Factor pairs':lcd?'Common ground':'Balance builder',n,total);
  let prompt='',main='',info='',book=history.slice();
  if(pair){
   h+=prior(original+(extra?sub:''),extra?'Cancel inside the product first':'');
   prompt='Pair one complete factor above the bar with an equal one below. Keep the sign of each bracket.';
   if(original.includes('\\div'))prompt='The divisor has been inverted on the board. '+prompt;
   if(original.includes('n-m')||original.includes('y^2-yx')||original.includes('4-k'))prompt+=' A reversed difference contributes a factor of '+tex('-1')+'.';
   h+='<p>'+prompt+'</p><div class="j13-surface">'+lanes.map((arr,r)=>`<div class="well"><div class="lab">${r?'Denominator':'Numerator'}</div><div class="tiles">${arr.map((s,i)=>tile('pair:'+r+':'+i,s,isUsed(r,i)?'cut':chosen?.[0]===r&&chosen?.[1]===i?'sel':'',isUsed(r,i)||solved)).join('<span class="dot">·</span>')}</div></div>`).join('')+'</div>';
   info=chosen?'Now match a factor on the opposite side.':'An equal non-zero pair has quotient '+tex('1')+'.';
  }
  if(lcd){
   h+=prior(original);
   h+='<p>Build the denominator '+tex(q.target)+' in every row. Choose a multiplier, then place it in a socket. Each multiplier acts on both parts of the fraction.</p>';
   h+='<div class="j13-surface"><div class="tiles">'+deck.map((s,i)=>tile('mul:'+i,s,chosen===i?'sel':'',solved)).join('')+'</div>';
   terms.forEach((t,i)=>{
    let m=moves.find(v=>v[0]===i);
    h+='<div class="group">'+tex(scaleTerm(i))+'<span>×</span>'+button('place:'+i,m?tex(frac(m[1],m[1])):tex(frac('\\square','\\square')),'socket '+(m?'ok':''),!!m)+(m?tex('='+(t[0].startsWith('-')?'-':'')+frac(t[0].replace(/^[+-]/,'')+'\\cdot '+t[2],q.target)):'')+'</div>';
   }); h+='</div>';
   info='A multiplier can be reused. Keep every plus or minus sign.';
  }
  if(chain){
   h+=prior(original,'Make '+tex(q.target)+' the subject');
   if(n&&!solved)h+=prior(q.steps[n-1],'Current equation');
   if(paused&&!solved){
    main=advance('Build next line');
    info='Compare the new equation with the previous one. Continue when ready.';
   }else if(!solved){
    h+='<p>Use the move below. Pick the two halves of the new equation, then check your balance. Tap a selected tile again to return it.</p>';
    h+='<div class="j13-surface"><div class="lab">Move '+(n+1)+'</div><p>'+q.hints[n]+'</p><div class="halves">'+[0,1].map(i=>'<div class="slot">'+(pick[i]!=null?tex(boards[n][pick[i]]):'…')+'</div>').join(tex('='))+'</div>';
    h+='<div class="tiles" style="margin-top:12px">'+boards[n].map((x,i)=>tile('half:'+i,x,pick.includes(i)?'sel':'')).join('')+'</div></div>';
    main=button('check','Check balance','cta',pick.length!==2);
    info='Both sides must describe the same value.';
   }
  }
  if(solved&&!chain){
   const trail=extra?q.steps.slice(1):lcd?q.steps:[q.steps.at(-1)];
   const visible=trail.slice(0,pages);
   book.push(...visible.map(t=>tex('='+t)));
   if(!pages)info=pair?'All common factors are paired. Read what is left before simplifying.':'The denominators match. Keep the denominator and combine the signed numerators.';
   main=pages<trail.length?advance(!pages?(pair?'Simplify the rest':'Combine terms'):'Show next line'):'';
   won=pages===trail.length;
   if(pages&&!won)info='This line is saved below. Check the signs before you continue.';
  }
  if(solved&&chain)won=true;
  h+=won?'<div class="done">Solved · '+tex((chain?'':'=')+q.steps.at(-1))+'</div>':feedback(error||message||info,!!error);
  h+=actions(main,!!(n||pages||pick.length||chosen!=null))+log(book);
  root.innerHTML=h;
 }

 function go(cmd){
  let [act,r,i]=cmd.split(':'); r=+r;i=+i;message=error='';
  if(act==='restart'){paused=false;moves=[];history=[];pages=0;chosen=null;pick=[];won=false;}
  else if(act==='undo'){
   paused=false;
   if(pages)pages--;
   else if(pick.length)pick.pop();
   else if(chosen!=null)chosen=null;
   else{moves.pop();history.pop();}
   won=false;
  }else if(act==='next'){if(chain)paused=false;else pages++;}
  else if(act==='pair'){
   if(isUsed(r,i))return;
   if(!chosen||chosen[0]===r)chosen=chosen?.[1]===i?null:[r,i];
   else{
    const a=r?chosen[1]:i, b=r?i:chosen[1],x=lanes[0][a],y=lanes[1][b];
    if(canon(x)!==canon(y)){
     error=tex(x)+' and '+tex(y)+' are different factors. Check every term and sign before cancelling.';
    }else{
     moves.push([a,b]);chosen=null;
     history.push(tex(frac(x,y)+'=1')+'<div>'+tex('\\Rightarrow '+remaining())+'</div>');
     message=moves.length===total?'Every pair is marked. The remaining product is in your working.':(x===y?'The quotient is one. Other factors stay in place.':'Addition can be reordered. Both brackets have the same value.');
    }
   }
  }else if(act==='mul')chosen=chosen===r?null:r;
  else if(act==='place'){
   if(chosen==null)error='First pick a multiplier from the tray.';
   else if(terms[r][2]!==deck[chosen]){
    const d=terms[r][1],m=deck[chosen];
    error=tex('('+d+')\\cdot '+m+'\\ne '+q.target)+'. Look for the factor missing from this denominator.';
   }else{
    const m=deck[chosen];moves.push([r,m]);chosen=null;
    const [num,d]=terms[r];
    history.push(tex(scaleTerm(r,m)+'='+(num[0]==='-'?'-':'')+frac(num.replace(/^[+-]/,'')+'\\cdot '+m,q.target)));
    message=moves.length===total?'Equal denominators. The numerators are ready to combine.':'Matched. The multiplier is a fraction equal to one.';
   }
  }else if(act==='half'){
   if(pick.includes(r))pick=pick.filter(t=>t!==r);
   else if(pick.length<2)pick.push(r);
   else error='Return a selected tile before choosing a new one.';
  }else if(act==='check'&&pick.length===2){
   const n=moves.length,[a,b]=halves[n],[x,y]=pick.map(i=>boards[n][i]);
   if((x===a&&y===b)||(x===b&&y===a)){
    history.push('<small>'+q.hints[n]+'</small><div>'+tex(q.steps[n])+'</div>');
    moves.push([x,y]); pick=[];paused=true;message='Balanced. Compare the two equations before continuing.';
   }else error=(x===a||y===a||x===b||y===b?'One half fits. Recheck the other side. ':'Check the signs on both sides. ')+q.hints[n];
  }
  paint();
 }
 root.onclick=ev=>{const key=ev.target.closest('[data-j]');if(key&&!key.disabled)go(key.dataset.j);};
 paint();
}

// Modelling tasks use a measurable goal. Keep each tested model, including missed targets.
const round=x=>Number(x.toFixed(4));
const F=frac;
const modelData={
6:['Balance the formula','P='+F('3(8-b)','2(3)'),[
 ['Choose b to make the printed formula give 4.','b',3,4,v=>(8-v)/2,v=>F('3(8-('+v+'))','6'),''],
 ['Bonus. Keep a and c fixed. Which b would raise the result to 7?','b',1,7,v=>(8-v)/2,v=>F('3(8-('+v+'))','6'),'']]],
17:['Measure the room','M=3.28F',[
 ['Use only the printed rule. Combine both converted sides. Enter the area to two decimal places.','A',80,860.67,v=>v,v=>'A='+v,'m^2','(3.28\\cdot10)(3.28\\cdot8)'],
 ['Reality check. Use the actual length of one foot. Enter the area in square metres to two decimal places.','A',80,7.43,v=>v,v=>'A='+v,'m^2','(0.3048\\cdot10)(0.3048\\cdot8)']]],
19:['Phone plan','T='+F('2m+100','5'),[
 ['Can you make the bill exactly $20? Look for the minimum possible number of minutes.','m',50,20,v=>(2*v+100)/5,v=>F('2('+v+')+100','5'),'\\$'],
 ['Now spend exactly $200. Find the number of minutes.','m',50,200,v=>(2*v+100)/5,v=>F('2('+v+')+100','5'),'\\$']]],
20:['Flag collection','S=350n',[
 ['Pack exactly 14,000 flags. Choose the number of volunteers.','n',50,14000,v=>350*v,v=>'350('+v+')','\\text{flags}'],
 ['Bonus. A larger event has 21,000 flags. How many volunteers do you need?','n',40,21000,v=>350*v,v=>'350('+v+')','\\text{flags}']]],
21:['Quiz scoreboard','M=10x+20y',[
 ['Joyce earns 90 points with five level-one answers. Find her number of level-two answers.','y',1,90,v=>50+20*v,v=>'10(5)+20('+v+')','\\text{points}'],
 ['Mary earns 110 points with three level-one answers. How many level-two answers does she have?','y',2,110,v=>30+20*v,v=>'10(3)+20('+v+')','\\text{points}']]],
22:['Pyramid foundry','V='+F('abh','3'),[
 ['Make one pyramid with a rectangular base of 3 cm by 4 cm. Use the given height to calibrate the mould.','h',3,24,v=>4*v,v=>F('3\\cdot4\\cdot '+v,'3'),'\\mathrm{cm}^3'],
 ['Melt all 40 pyramids into a square mould with side 12 cm. Find a height that preserves the total volume.','h',6,960,v=>48*v,v=>F('12^2\\cdot '+v,'3'),'\\mathrm{cm}^3','40\\times24']]],
23:['Taxi meter','F=15+1.4n+0.5t',[
 ['The first ride covers 3 km at 45 km per hour. Set the trip time in minutes to match the fare.','t',1,21.2,v=>19.2+.5*v,v=>'15+1.4(3)+0.5('+v+')','\\$'],
 ['The journey from Kowloon Tong to Mong Kok takes 15 minutes. Enter the distance in kilometres to match the $26 fare.','n',1,26,v=>22.5+1.4*v,v=>'15+1.4('+v+')+0.5(15)','\\$']]]
};
function model(q,root){
 const [title,eq,rounds]=modelData[q.n];
 let stage=0,history=[],trials=[],passed=false,tip='',value=rounds[0][2];
 const money=(n,u)=>u==='\\$'?'\\$'+n.toFixed(2):n+'\\,'+u;
 function figure(v,goal,got){
  const base='<svg viewBox="0 0 420 145" aria-hidden="true">';
  let shape='';
  if(q.n===22){
   let h=94-Math.min(81,v*(stage?3.1:9)),w=stage?78:55;
   shape=`<path d="M${210-w} 94 L210 112 L${210+w} 94 L210 ${h} Z" fill="#d9e7f5" stroke="#335983" stroke-width="2"/><path d="M210 ${h} L210 112 L${210+w} 94 Z" fill="#98cfc1" stroke="#12645d"/><path d="M210 ${h} L210 94" stroke="#9f4218" stroke-width="2" stroke-dasharray="4 3"/><text x="225" y="${Math.max(21,h-3)}">${v} cm</text><text x="54" y="80">${stage?'12 × 12':'3 × 4'} cm</text>`;
  }else if(q.n===17){
   shape=`<rect x="151" y="25" width="118" height="86" fill="#e5f1fa" stroke="#39608b" stroke-width="2"/><text x="193" y="18">10 ft</text><text x="278" y="72">8 ft</text><text x="210" y="73" text-anchor="middle">${v} m²</text>`;
  }else if(q.n===6){
   const diff=Math.min(17,Math.max(-17,(got-goal)*4));
   shape=`<path d="M178 109L210 65L242 109Z" fill="#ccdbe9"/><g transform="rotate(${diff} 210 65)"><path d="M90 65H330" stroke="#163759" stroke-width="5"/><circle cx="210" cy="65" r="7" fill="#147563"/><circle cx="105" cy="48" r="16" fill="#aedbcf"/><circle cx="315" cy="48" r="16" fill="#b1cef3"/><text x="105" y="52" text-anchor="middle">${goal}</text><text x="315" y="52" text-anchor="middle">${got}</text></g>`;
  }else if(q.n===20||q.n===21){
   const total=q.n===20?Math.min(80,v):Math.min(40,v);
   shape=Array.from({length:total},(_,i)=>`<rect x="${17+19*(i%20)}" y="${25+21*Math.floor(i/20)}" rx="3" width="15" height="16" fill="${got<=goal?'#0e7f71':'#bc602a'}"/>`).join('');
   shape+=`<text x="210" y="16" text-anchor="middle">${q.n===20?'One tile per volunteer · up to 80 shown':'One tile per level-two answer · up to 40 shown'}</text>`;
  }else{
   const fixed=q.n===19?20:15,wide=Math.min(366,290*got/goal),left=290*fixed/goal;
   shape=`<text x="25" y="32">Fixed charge</text><text x="395" y="32" text-anchor="end">Usage charge</text><rect x="25" y="43" width="${left}" height="31" rx="4" fill="#c0d4ee"/><rect x="${25+left}" y="43" width="${Math.max(0,wide-left)}" height="31" fill="#79c8b6"/><text x="25" y="100">$${fixed.toFixed(2)}</text><text x="395" y="100" text-anchor="end">$${(got-fixed).toFixed(2)}</text>`;
  }
  if(q.n!==17)shape+=`<rect x="18" y="126" width="384" height="9" rx="4" fill="#e1e9f1"/><rect x="18" y="126" width="${Math.max(0,Math.min(384,300*got/goal))}" height="9" rx="4" fill="${got>goal?'#bf6532':'#047968'}"/><path d="M318 119v22" stroke="#123454" stroke-width="3"/>`;
  return base+shape+'</svg>';
 }
 function read(){
  const [prompt,x,start,goal,fn,expr,u,rule]=rounds[stage];
  const v=Number(value),got=round(fn(v));
  const valid=String(value).trim()!==''&&Number.isFinite(v)&&Math.abs(v)<100000&&(q.n===6||v>=0)&&(![20,21].includes(q.n)||Number.isInteger(v));
  return {prompt,x,goal,expr,u,rule,got,v,valid};
 }
 function display(){
  const {v,goal,got,valid,x,u,expr}=read();
  return valid?figure(v,goal,got)+'<div class="group">'+tex(expr(v)+(q.n===17?'\\,\\mathrm m^2':'='+money(got,u)))+'</div>':'Enter a valid '+([20,21].includes(q.n)?'whole ':'')+'number.';
 }
 function draw(){
  const {prompt,goal,x,u,rule}=read(),finish=passed&&stage===1;
  let h=head(title,stage+Number(passed),2)+prior(q.n===17&&stage?'1\\,\\mathrm{ft}=0.3048\\,\\mathrm m':eq,q.n===17&&!stage?'Printed rule only · unsuitable for real conversion':'');
  h+='<p>'+prompt+'</p><div class="j13-surface"><div class="group"><span class="lab">Target</span>'+tex(rule||money(goal,u))+'</div><div class="inputs"><label>'+tex(x)+'<input aria-label="Value of '+x+'" inputmode="decimal" type="number" step="any" min="'+(q.n===6?'-99999':'0')+'" max="99999" '+(passed?'disabled':'')+'></label>'+button('test','Test model','cta',passed)+'</div><div class="preview">'+display()+'</div></div>';
  h+=passed?'<div class="done">'+(finish?'Both challenges solved':'Target matched. Check your working before continuing.')+'</div>':feedback(tip||'Test a prediction. Your previous attempts stay below.',!!tip);
  h+=actions(passed&&!finish?advance('Next challenge'):'',trials.length>0)+log(history);
  root.innerHTML=h;
  const field=root.querySelector('input');field.value=value;
  field.oninput=()=>{value=field.value;root.querySelector('.preview').innerHTML=display();const el=root.querySelector('.msg');el.classList.remove('bad');el.textContent='Test this prediction to record it.';};
  field.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Enter'){ev.preventDefault();go('test');}};
 }
 function go(act){
  tip='';
  if(act==='test'&&!passed){
   const {valid,goal,got,v,expr,u,x}=read();
   if(!valid)tip='Use a valid number for this measurement.';
   else{
    trials.push({stage,value:v});passed=Math.abs(goal-got)<1e-6;
    let msg=passed?'Matched':got<goal?'Below target':'Above target';
    const form=q.n===17?(passed?rounds[stage][7]+'\\approx '+money(got,u):expr(v)+'\\,\\mathrm m^2'):x+'='+v+'\\quad '+expr(v)+'='+money(got,u);
    history.push('<small>Round '+(stage+1)+' · '+msg+'</small><div>'+tex(form)+'</div>');
    if(!passed)tip=msg+'. '+(q.n===17?'Convert both sides, then multiply. Round only at the end.':q.n===6?'Increasing b makes the numerator smaller.':q.n===22?'Height and volume change in the same ratio.':'Use the gap between your result and the target to revise the input.');
   }
  }else if(act==='next'&&passed&&stage===0){stage=1;value=rounds[1][2];passed=false;}
  else if(act==='restart'){stage=0;trials=[];history=[];value=rounds[0][2];passed=false;}
  else if(act==='undo'&&trials.length){let last=trials.pop();stage=last.stage;value=last.value;history.pop();passed=false;}
  draw();
 }
 root.onclick=e=>{let b=e.target.closest('[data-j]');if(b&&!b.disabled)go(b.dataset.j);};
 draw();
}
export function hasGraphic(id){return Object.hasOwn(cards,id);}
export function mountGraphic(id,root){
 if(!hasGraphic(id))return;
 root.innerHTML='<style>'+css+'</style><section class="j13" aria-label="Algebra workshop"></section>';
 const stage=root.querySelector('.j13');
 stage.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation();};
 if(cards[id].mode==='model')model(cards[id],stage);
 else workshop(cards[id],id,stage);
}
