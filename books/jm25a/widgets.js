import {lessons,term} from './solutions.js';
import {tex} from '../../engine/widgets/kit.js';
const square={p1c:['2b','3'],q5:['7h','9k'],q6:['3x','11y'],q9:['4x','5y','2'],q10:['7a','6b','3'],q41:['9z','(2x-5y)','4'],q42:['(a+6)','4(a-5)','k'],q47:['(a-3b)','6'],q48:['7','(h-4k)']};
const perfect={p1d:['5s','3','30s'],p1e:['4a','7','-56a'],q7:['2a','7b','28ab'],q8:['5p','6q','-60pq'],q11:['5x','4','40x','-3'],q12:['6a','7','-84a','-2'],q45:['(a-b)','2','4(a-b)'],q46:['5(3-z)','8','80(3-z)']};
const groups={p1a:['2ab','a^2','+5b'],p1b:['y-6','2y','-5'],
 q1:['3h','3h','-2k','+3'],q2:['3pq','q','-5p','+8'],q3:['3z-4w','7x','+y'],q4:['a+5','2a','-9b'],q34:['2x','(x+5)','+4x'],q35:['3a^2','4(a-3)','-a'],q36:['c-3','5','+(c-3)'],q37:['4-9b','7a','+6b'],q38:['5x-1','6','+9y'],q39:['3q+4','3r','-15'],q40:['b-3','20b^2','+24'],q43:['4-x^2','16y^2','-9'],q44:['81-u^2','36v^2','-49'],q49:['7x+4y','(7x-4y)','+3']};
export function hasGraphic(id){return !!(lessons[id]?.cross||perfect[id]||id==='q73'||square[id]||groups[id]||['q71','q72','q74','q75'].includes(id))}
export function mountGraphic(id,root){
 const {q,cross,steps}=lessons[id],n=+id.slice(1);
 const add=(p,tag,cls,str)=>{const e=document.createElement(tag);e.className=cls;e.textContent=str||'';p.append(e);return e};
 const box=add(root,'section','fac');
 add(box,'style','',".fac{font:16px/1.5 system-ui;color:#16334c;max-width:640px;margin:auto;--blue:#2655b5;--rust:#b13d21}.fac header{display:block;background:#f1f6fd;padding:15px;border-radius:14px;border:0}.fac small{display:block;font:bold 12px system-ui;letter-spacing:1px;text-transform:uppercase;color:#365879;margin:6px 0}.fac .math{font-size:clamp(15px,2vw,22px);padding:8px 2px;text-align:center;overflow:auto}.fac .controls{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin:15px auto}.fac button{font:600 14px system-ui;min-height:42px;border:1px solid #c8d5e6;background:white;color:#224466;padding:9px 14px;border-radius:10px;cursor:pointer}.fac button.active{background:#174b78;color:white}.fac .grid{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:12px 0}.fac .tile,.fac .blue,.fac .red,.fac .green{border-radius:10px;padding:9px 4px;background:#f1f4f7}.fac .blue{background:#e6efff;color:var(--blue)}.fac .red{background:#fff0e9;color:var(--rust)}.fac .green{background:#ddf6ee;color:#006c56}.fac .board{border:1px solid #dbe4ec;padding:14px;border-radius:16px;margin:12px 0;background:white}.fac .row{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}.fac .note{margin:13px 0;font-size:15px}.fac input{width:100%;accent-color:#147c72}.fac .katex{font-size:1.03em}.fac svg{display:block;margin:auto;max-width:100%}.fac button:focus-visible{outline:3px solid #dd9721}.fac .muted{opacity:.45}");
 const math=(p,s,c='')=>{let el=add(p,'div','math '+c);el.append(tex(s));return el};
 const h=add(box,'header','');
 add(h,'small','', 'JM25 A   /   '+id.toUpperCase()+'   •   '+(n===75?'Prove divisibility by 6 for integers n ≥ 2':n===71||n===72?'Find the positive integer':'Factorize'));
 if(n===71||n===72)add(h,'div','note','Find the positive integer that makes this expression prime.');if(n===74)math(h,'(u+4)(u+6)+1');
 math(h,q+(n===71||n===72?'\\ \\text{is prime}':''));
 const note=(p,s)=>add(p,'div','note',s),buttons=p=>add(p,'div','controls'),btn=(p,s,fn,on=false)=>{let e=add(p,'button',on?'active':'',s);e.type='button';e.onclick=fn;return e};
 const stage=add(box,'div',''),board=()=>add(stage,'div','board');
 function redraw(){stage.replaceChildren();draw();stage.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:290})}
 let draw;
 if(cross){
 const {a,b,c,d,x,y,g,poly}=cross,z=x+y,target=a*d+b*c;
 function pairs(num){let out=[];for(let i=1;i<=Math.sqrt(Math.abs(num));i++)if(num%i===0)out.push([i,Math.abs(num)/i]);return out}
 const L=pairs(a*c),R=pairs(b*d);let li=0,ri=0,flip=false,sign=false;
 const vars=(u,v)=>'('+term(u,x)+term(v,y,true)+')';
 draw=()=>{
 let [A,C]=L[li],[B,D]=R[ri];if(flip)[B,D]=[D,B];B*=Math.sign(b)*(sign?-1:1);D*=Math.sign(d)*(sign?-1:1);
 const t1=A*D,t2=B*C,ok=t1+t2===target;
 if(g!==1||poly!==q)math(stage,(g===1?'':g===-1?'-':g)+'('+poly+')');
 const p=board();add(p,'small','','Choose factors for the first and last terms');
 const choose=(pairs,i,set)=>{let line=buttons(p);pairs.forEach(([u,v],j)=>btn(line,u+' × '+v,()=>{set(j);redraw()},i===j))};
 choose(L,li,i=>li=i);choose(R,ri,i=>ri=i);
 let row=buttons(p);
 if(Math.abs(B)!==Math.abs(D)||B*D<0)btn(row,'Swap right column',()=>{if(B*D<0)sign=!sign;flip=!flip;redraw()});
 btn(row,'Reverse both signs',()=>{sign=!sign;redraw()});
 const grid=add(p,'div','grid');grid.style.cssText='position:relative;column-gap:28%;row-gap:30px';
 [term(A,x),term(B,y,true),term(C,x),term(D,y,true)].forEach((s,j)=>math(grid,s,j===0||j===3?'blue':'red'));
 const arrows=add(grid,'div','');arrows.style='position:absolute;inset:16% 35%;pointer-events:none';
 arrows.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%"><path d="M4 5 L96 95" fill="none" stroke="#2655b5" stroke-width="3"/><path d="M4 95 L96 5" fill="none" stroke="#b13d21" stroke-width="3"/></svg>';
 const rr=add(p,'div','row');math(rr,term(t1,z),'blue');math(rr,'+');math(rr,t2<0?'('+term(t2,z)+')':term(t2,z),'red');math(rr,'='+(t1+t2===0?'0':term(t1+t2,z)));
 math(p,(t1+t2===0?'0':term(t1+t2,z))+(ok?'=':'\\ne ')+term(target,z),ok?'green':'tile');
 note(p,ok?'The diagonals give the required middle term. Read each row as a bracket.':'The outside terms already match. Change the pairing to match the middle term.');
 math(p,(g===1?'':g===-1?'-':g)+vars(A,B)+vars(C,D),ok?'green':'');
 btn(buttons(p),'Show matching arrangement',()=>{li=L.findIndex(r=>r[0]===Math.min(a,c));ri=R.findIndex(r=>r[0]===Math.min(Math.abs(b),Math.abs(d)));let first=a<=c?b:d;flip=Math.abs(first)>Math.abs(a<=c?d:b);sign=Math.sign(first)!==Math.sign(b);redraw()});
 };
 }else if(perfect[id]){
 const [a,b,mid,g='']=perfect[id];let negative=false;
 draw=()=>{note(stage,'The two off-diagonal cells produce the middle term. Change the sign on both sides and compare their sum.');
 const p=board();if(g)math(p,steps[0]);
 const row=buttons(p);for(let flag of [false,true])btn(row,flag?'Use a difference':'Use a sum',()=>{negative=flag;redraw()},negative===flag);
 const sign=negative?'-':'+',ok=negative===mid.startsWith('-');
 math(p,g+'('+a+sign+b+')('+a+sign+b+')');
 let grid=add(p,'div','grid');for(let s of ['('+a+')^2',sign+'('+a+')('+b+')',sign+'('+b+')('+a+')','('+b+')^2'])math(grid,s,s.startsWith(sign)?'blue':'tile');
 const actual=(negative?'-':'')+mid.replace('-','');
 math(p,'2('+a+')('+(negative?'-':'')+b+')='+actual);
 if(ok) math(p,steps.at(-1),'green');else math(p,actual+'\\ne '+mid,'red');
 };
 }else if(n===73){
 let use=false,flip=false;
 draw=()=>{note(stage,'Treat every occurrence of pq as one variable. Expand the product before you choose the factor order.');
 const row=buttons(stage);btn(row,use?'Restore pq':'Replace pq with t',()=>{use=!use;redraw()},use);
 const u=use?'t':'pq',sq=use?'t^2':'p^2q^2',p=board();
 math(p,'6-'+u+'(1+12'+u+')');math(p,'6-'+u+'-12'+sq);
 math(p,'(4'+u+'+3)('+(flip?'2-3'+u:'3'+u+'-2')+')');
 const g=add(p,'div','grid');for(let s of (flip?['8'+u,'-12'+sq,'6','-9'+u]:['12'+sq,'-8'+u,'9'+u,'-6']))math(g,s,s.includes(sq)||s.endsWith('6')?'tile':'blue');
 math(p,flip?'6-'+u+'-12'+sq:'12'+sq+'+'+u+'-6',flip?'green':'red');
 btn(buttons(p),'Reverse the second difference',()=>{flip=!flip;redraw()});if(flip)math(p,steps.at(-1),'green')};
 }else if(square[id]){
 let [u,v,g='']=square[id],cut=false;
 draw=()=>{
 note(stage,'Read each square as one whole term. Change the sign in the second bracket and watch the middle terms.');
 const p=board();math(p,g+'[('+u+')^2-('+v+')^2]');
 const row=buttons(p);btn(row,'Same signs',()=>{cut=false;redraw()},!cut);btn(row,'Opposite signs',()=>{cut=true;redraw()},cut);
 math(p,g+'('+u+'+'+v+')('+u+(cut?'-':'+')+v+')');
 const grid=add(p,'div','grid');let uv='('+u+')('+v+')';
 math(grid,'('+u+')^2','tile');math(grid,(cut?'-':'+')+uv,'red');math(grid,'+'+uv,'blue');math(grid,(cut?'-':'+')+'('+v+')^2','tile');
 if(cut){math(p,uv+'-'+uv+'=0','green');math(p,steps.at(-1))}
 else note(p,'The two mixed products add. Which sign will make them cancel?');
 };
 }else if(groups[id]){
 const [common,...rest]=groups[id];let active=rest.map(()=>false);
 draw=()=>{note(stage,'Select a term to pull out its shared factor. The two sides of each row still have the same product.');
 const p=board();math(p,steps[0]);
 if([36,37,43,44].includes(n))math(p,steps[1]);
 rest.forEach((r,j)=>{let line=add(p,'div','row');let bt=btn(line,'',()=>{active[j]=!active[j];redraw()},active[j]);bt.append(tex(r.replace(/^\+/,'')+'\\cdot('+common+')'));if(active[j]){math(line,'\\to');math(line,common,'blue');math(line,r.replace(/^\+/,''),'red')}});
 if(active.every(Boolean)){math(p,'('+common+')('+rest.join('')+')','green');math(p,steps.at(-1))}
 else {add(p,'small','','Terms left inside the bracket');math(p,active.map((v,j)=>v?rest[j]:'\\square').join('\\; '))}
 };
 }else if(n===74){
 let pair=0;draw=()=>{note(stage,'Pair the four brackets so both products have the same coefficient of x.');const p=board(),row=buttons(p);
 [2,3,4].forEach((j,i)=>btn(row,'1 with '+j,()=>{pair=i;redraw()},pair===i));
 const k=pair+2,[l,r]=[2,3,4].filter(x=>x!==k);
 for(const [a,b] of [[1,k],[l,r]])math(p,'(x+'+a+')(x+'+b+')=x^2+'+(a+b)+'x+'+a*b,a===1?'blue':'red');
 if(k===4){math(p,'u=x^2+5x');math(p,'(u+4)(u+6)+1=(u+5)^2','green');math(p,'(x^2+5x+5)^2')}else note(p,'The coefficients differ. Both brackets need the same u to use part (a).')};
 }else{
 let v=n===75?5:n===71?8:3;const controls=add(box,'div','controls');const slider=add(controls,'input','');slider.type='range';slider.min=n===75?2:1;slider.max=20;slider.value=v;slider.setAttribute('aria-label','Positive integer');slider.oninput=()=>{v=+slider.value;redraw()};
 for(let delta of [-1,1])btn(controls,delta<0?'− 1':'+ 1',()=>{slider.value=v+delta;slider.oninput()});
 draw=()=>{let p=board();if(n===75){math(p,'n='+v+'\\qquad n^3-n=(n-1)n(n+1)');for(let j of [2,3]){add(p,'small','','Multiples of '+j);let line=add(p,'div','row');for(let a of [v-1,v,v+1]){let e=math(line,String(a),a%j?'tile':j===2?'blue':'red');e.style.minWidth='23%'}}math(p,v**3-v+'=6\\times '+((v**3-v)/6),'green');note(p,'Every run of three integers includes a multiple of 3 and at least one even number. They may be the same number.');return}
 const a=n===71?2*v-17:4*v-15,b=n===71?3*v+2:7*v+3;
 math(p,(n===71?'y':'a')+'='+v);math(p,steps[2]);let line=add(p,'div','row');math(line,String(a),'blue');math(line,'\\times');math(line,String(b),'red');math(line,'='+a*b,a===1?'green':'tile');
 note(p,a<1?'The product is not positive. Increase the integer.':a===1?'The first factor is one. The remaining factor is prime, so this value works.':'Both factors exceed one. Their product is composite.');
 math(p,n===71?'3y+2\\ge5':'7a+3\\ge10','red');note(p,'The second factor can never be one. Where does the first factor equal one?')};
 }
 redraw();
}


