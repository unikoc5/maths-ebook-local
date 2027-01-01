import {mountClassroom as mount} from './s1-classroom.js';
import {print} from './s2-print.js';
import {instruction} from './s2-reading.js';
import {lesson17} from '../viewer/jm17-match.js';
import {lesson20} from '../viewer/jm20-studio.js';

import {context} from './s2-context.js';
import {buildPlot,graph,num} from '../viewer/jm19-plot.js';

const math=s=>window.katex.renderToString(String(s).replace(/@([^@/]+)\/([^@]+)@/g,'\\frac{$1}{$2}'),{throwOnError:false,strict:false});
const button=(key,name,on=false)=>`<button type="button" data-t="${key}" aria-pressed="${on}">${name}</button>`;
const row=(...items)=>'<div class="t-row">'+items.join('')+'</div>';
const range=(min,max,value,step,label)=>`<label class="t-range">${label}<input aria-label="${label}" type="range" min="${min}" max="${max}" value="${value}" step="${step}"><output></output></label>`;
function control(root,fn){root.onclick=e=>{let el=e.target.closest('button[data-t]');if(el)fn(...el.dataset.t.split(':'))}}
function tween(root,fn){
 cancelAnimationFrame(root.frame);
 const start=performance.now(),paint=now=>{
  if(!root.isConnected)return;
  const t=Math.min(1,(now-start)/550);
  fn(t);if(t<1)root.frame=requestAnimationFrame(paint)
 };
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)fn(1);
 else root.frame=requestAnimationFrame(paint)
}
function show(root,html){
 root.innerHTML=html;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)root.animate([{opacity:.46},{opacity:1}],{duration:220})
}
function board(root,title,note){
 root.innerHTML='<div class="teach"><h2></h2><div class="t-parts t-row"></div><p></p><div class="t-controls"></div><div class="t-fig"></div><div class="t-lower"></div><div class="t-info"></div></div>';
 const get=s=>root.querySelector(s);
 get('h2').textContent=title;get('p').textContent=note||'';
 return [get('.t-controls'),get('.t-fig'),get('.t-lower'),get('.t-info'),get('.t-parts')]
}
// Build squares on the actual sides. No right angle is assumed in this test.
function squareComparison(root){
 const [controls,fig,below,info]=board(root,'Build the squares on ABC','Select any side to unfold its square. Compare the two shorter sides with the longest.');
 const C=[0,0],A=[7,0],x=(49+36-64)/14,B=[x,-Math.sqrt(36-x*x)];
 const sides=[[C,A,7,'CA','#295cc2'],[B,C,6,'BC','#b8470a'],[A,B,8,'AB','#703eba']];
 const active=new Set(),amount=[0,0,0];
 const pts=p=>p.map(([x,y])=>x+','+y).join(' ');
 const label=([x,y],s,c,size=1.05)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" fill="'+c+'" font-size="'+size+'" font-weight="700" stroke="white" stroke-width=".24" paint-order="stroke">'+s+'</text>';
 const render=()=>{
  let shapes='',words='';
  sides.forEach(([[x,y],[u,v],n,name,c],j)=>{
   const t=amount[j],dx=u-x,dy=v-y;
   const p=(a,b)=>[x+a*dx-b*dy,y+a*dy+b*dx];
   const line=(a,b,w,opacity=1)=>'<polyline points="'+pts([a,b])+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+opacity+'"/>';
   shapes+='<polygon points="'+pts([p(0,0),p(1,0),p(1,t),p(0,t)])+'" fill="'+c+'" fill-opacity=".12" stroke="'+c+'" stroke-width=".08"/>';
   for(let i=1;i<n;i++){
    shapes+=line(p(i/n,0),p(i/n,t),.04,.48);
    if(t>i/n)shapes+=line(p(0,i/n),p(1,i/n),.04,.48)
   }
   shapes+=line(p(0,0),p(1,0),.19);
   words+=label(p(.5,-.12),n,c);
   if(t>.65)words+='<g opacity="'+((t-.65)/.35)+'">'+label(p(.5,.5),n+'² = '+n*n,c,1.06)+'</g>';
  });
  fig.innerHTML='<svg viewBox="-7.2 -14 22 22" role="img" aria-label="Triangle ABC with squares on selected sides">'+shapes+words+label([-.53,.44],'C','#182f49')+label([7.56,.43],'A','#182f49')+label([.64,-6.56],'B','#182f49')+'</svg>';
 };
 function buttons(){
  controls.innerHTML=row(...sides.map((s,i)=>button('edge:'+i,s[3]+' = '+s[2],active.has(i))),button('all','Compare areas'),button('clear','Fold all'));
  info.innerHTML=active.size===3?math('\\color{#295cc2}{7^2}+\\color{#b8470a}{6^2}\\quad\\text{vs.}\\quad\\color{#703eba}{8^2}'):'Each grid cell represents one square unit.';
 }
 control(root,(k,j)=>{
  if(k==='all')sides.forEach((_,i)=>active.add(i));
  else if(k==='clear')active.clear();
  else if(active.has(+j))active.delete(+j);else active.add(+j);
  buttons();
  const start=amount.slice();tween(root,t=>{start.forEach((v,i)=>amount[i]=v+(Number(active.has(i))-v)*t);render()})
 });
 buttons();render()
}


function geometry(root,src,code,idx=0){
 if(code==='20C1')return squareComparison(root);
 const measured=/^2[23]/.test(code);

 const m=measured?src.makeScene(idx):lesson17(src,idx)||lesson20(src,false,math);
 const dataset=m?.diagram;
 if(!m)throw Error('Missing diagram: '+code);
 const [controls,fig,below,info,parts]=board(root,m.title,m.note);
 parts.innerHTML=m.parts?.map((s,j)=>button('part:'+j,s,j===idx)).join('')||'';
 let action;
 control(root,(k,j)=>{if(k==='part')return geometry(root,src,code,+j);action(k,+j)});
 if(dataset?.trials?.length){
  let trial=0,mask=0;
  function display(){
   const list=dataset.trials,t=list[trial];
   controls.innerHTML=list.length<2?'':row(...list.map((u,i)=>button('triangle:'+i,'△'+u.tri+' · '+u.ang,i===trial)));
   below.innerHTML=row(button('angle','Angle '+t.ang,mask===0),button('nu',t.nu.role,!!(mask&1)),button('de',t.de.role,!!(mask&2)),button('both','Compare both',mask===3));
   const side=s=>'<b style="color:'+s.color+'">'+(dataset.nm(s.edge)||s.value)+' · '+s.role+'</b>';
   info.innerHTML=mask===3?t.reason+'<div>'+math(t.equation)+'</div>':mask?side(mask===1?t.nu:t.de):'Find the right-angle square. Then choose a side relative to '+t.ang+'.';
   show(fig,dataset.wrap(dataset.draw(t.step,1,mask===2?-1:mask===3?2:mask)));
  }
  action=(k,j)=>{if(k==='triangle'){trial=j;mask=0}else mask=k==='angle'?0:k==='both'?3:mask^(k==='nu'?1:2);display()};
  display();return
 }
 const game=dataset?.game;
 if(game?.type==='dial'){
  const base=game.target;
  below.innerHTML=range(game.min,game.max,base,game.step,'Vary the diagram')+row(button('min','Minimum'),button('base','Reference'),button('max','Maximum'));
  const slider=below.querySelector('input');
  const render=v=>{fig.innerHTML=dataset.wrap(game.draw(v));below.querySelector('output').textContent=Number(v.toFixed(4))+(game.unit||'')};
  slider.oninput=()=>{cancelAnimationFrame(root.frame);render(+slider.value)};
  action=k=>{const end=k==='base'?base:k==='min'?game.min:game.max,from=+slider.value;tween(root,t=>{slider.value=from+t*(end-from);render(t===1?end:+slider.value)})};
  info.textContent=dataset.cues.find(c=>c!==m.note)||m.note;render(base);return
 }
 if(game?.type==='parts'){
  const active=new Set();
  function display(){
   controls.innerHTML=row(...game.options.map(([label],i)=>button('piece:'+i,label,active.has(i))));
   show(fig,dataset.wrap(game.base()+game.options.map(([,part],i)=>active.has(i)?part:'').join('')));
   info.textContent=active.size?game.prompts[[...active].at(-1)]:'Select the pieces to trace. Select again to hide each one.';
  }
  action=(k,j)=>{if(active.has(j))active.delete(j);else active.add(j);display()};display();return
 }
 // A construction can be held at a fractional turn or compared to an earlier pose.
 let i=0,saved='',n=m.eq.length;
 below.innerHTML=range(0,100,100,1,'Move within the construction')+row(button('hold','Pin this view'),button('remove','Clear comparison'));
 const slider=below.querySelector('input');
 const view=f=>{slider.value=f*100;fig.innerHTML=(saved?'<div><small>Pinned</small>'+saved+'</div>':'')+'<div>'+(saved?'<small>Live</small>':'')+m.paint(i,f)+'</div>'};
 const draw=animate=>{
  const names=Array.from({length:n},(_,j)=>String(m.describe(j)||'').split(/[.!?]/)[0]);
  const short=(s,j)=>{
   if(/vertices|vertex pairing/i.test(s))return 'Match vertices';
   if(/matching sides|match each side|proposed pairs/i.test(s))return 'Compare sides';
   if(/squares mark|right angles at/i.test(s))return 'Right angles';
   if(/common angle|share the angle/i.test(s))return 'Shared angle';
   if(/same factor|proposed factor/i.test(s))return 'Scale lengths';
   if(/corresponding angles/i.test(s))return 'Compare angles';
   if(/same bracket/i.test(s))return 'Compare brackets';
   return s.length&&s.length<34&&names.indexOf(s)===j?s:'View '+(j+1);
  };
  controls.innerHTML=row(...names.map((s,j)=>button('view:'+j,short(s,j),i===j)));
  controls.querySelectorAll('button').forEach((el,j)=>el.title=m.describe(j)||'');
  info.textContent=m.describe(i)||m.note;
  if(animate)tween(root,view);else view(1)
 };
 slider.oninput=()=>{cancelAnimationFrame(root.frame);view(+slider.value/100)};
 action=(k,j)=>{if(k==='view'){i=j;draw(true)}else{saved=k==='hold'?m.paint(i,+slider.value/100):'';view(+slider.value/100)}};
 draw(false)
}
function plot(root,m){
 const p=buildPlot(m,math);
 const [controls,fig,below,info]=board(root,m.title,'Select a table entry to draw its cross. Extend each line or hide it to compare the equations.');
 const marked=p.lines.map(()=>new Set()),lines=new Set();
 let hits=false,point=false;

 function display(a=-1,b=-1){
  controls.innerHTML=p.lines.map((l,i)=>row(math(l.eq),...l.points.map(([x,y],j)=>button('point:'+i+':'+j,math('('+num(x)+','+num(y)+')'),marked[i].has(j))),button('line:'+i,lines.has(i)?'Hide line':'Extend',lines.has(i)))).join('');
  below.innerHTML=row(p.hits.length?button('hit','Mark intersections',hits):'',m.id==='19A7'?button('C','Compare C',point):'');
  if(a>=0){const l=p.lines[a];info.innerHTML=b>=0?math(l.working(l.points[b][0])+'='+num(l.points[b][1])):math(l.rule)}
  const paint=t=>{
   const ids=[...lines,...p.lines.map((_,j)=>j).filter(j=>!lines.has(j))];
   const list=ids.map(j=>({...p.lines[j],inkIndex:j,points:[...marked[j]].map(k=>p.lines[j].points[k])}));
   const active=a>=0&&b>=0&&marked[a].has(b);
   const pp={...p,lines:list.map((l,j)=>({...l,points:[...l.points,...p.lines[ids[j]].points.filter(q=>!l.points.includes(q))]}))};
   fig.innerHTML=graph(pp,list.map(l=>l.points.length),lines.size,hits?p.hits.length:0,point?'point':hits?'hit':a>=0&&b<0&&lines.has(a)?'extend':'',t,0,6);
   if(active){
    const [x,y]=p.lines[a].points[b],{X,Y}=p.grid;
    fig.firstChild.insertAdjacentHTML('beforeend',`<path d="M${X(0)} ${Y(0)}H${X(x)}V${Y(y)}H${X(0)}" fill="none" stroke="#da6511" stroke-width="2.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-t}"/><circle cx="${X(x)}" cy="${Y(y)}" r="10" stroke="#da6511" stroke-width="2" fill="none"/>`)
   }
  };
  tween(root,paint)
 }
 root.onclick=e=>{
  const cmd=e.target.closest('button')?.dataset.t;if(!cmd)return;
  const [k,u,v]=cmd.split(':'),i=+u,j=+v;const toggle=(s,j)=>s.has(j)?s.delete(j):s.add(j);
  if(k==='hit'){hits=!hits;point=false;if(hits)p.lines.forEach((_,j)=>lines.add(j));info.textContent='Read the two coordinates where the lines meet.';return display()}
  if(k==='C'){point=!point;lines.add(0);info.textContent='Compare the two heights at x = 2.';return display()}
  point=hits=false;
  if(k==='point'){toggle(marked[i],j);display(i,j)}
  else {toggle(lines,i);display(i)}
 };display()
}
function combine(root,m){
 const [controls,fig,below,info]=board(root,m.title,m.note);
 const first=m.v.slice(0,3),second=m.v.slice(3),names=/^19C(14|15|26)$/.test(m.id)?['a','b']:['x','y'];
 let a=1,b=1,join=false;
 const gcd=(u,v)=>v?gcd(v,u%v):Math.abs(u);
 const data=(r,c)=>r.map(x=>x*c);
 function draw(){
  controls.innerHTML=row(button('x','Eliminate '+names[0]),button('y','Eliminate '+names[1]),button('add','Combine rows',join));
  const x=data(first,a),y=data(second,b),sum=x.map((u,j)=>u+y[j]);
  const cells=r=>r.map((v,j)=>'<span class="'+(j<2&&join&&!sum[j]?'cancel':'')+'">'+math(j===2?'='+v:j===1&&v>=0?'+'+v+names[j]:v+names[j])+'</span>').join('');
  show(fig,'<div class="t-grid">'+[x,y].map((r,j)=>'<b>× '+(j?b:a)+'</b>'+cells(r)).join('')+(join?'<b>Sum</b>'+cells(sum):'')+'</div>');
  below.innerHTML=row(...[0,1].map((j)=>'<label>Row '+(j+1)+' × <input type="number" step="1" min="-50" max="50" value="'+(j?b:a)+'" data-i="'+j+'"></label>'));
  info.textContent=join?(!sum[0]&&!sum[1]?sum[2]?'The same left side cannot give two different totals.':'Both equations describe the same line.':!sum[0]||!sum[1]?'Equal and opposite terms cancel in this column.':'Compare the signs in each column.'):'Multiply every entry, including the constant, by the same non-zero number.';
 }
 control(root,k=>{if(k==='add')join=!join;else{let j=+(k==='y'),d=gcd(first[j],second[j]);a=Math.abs(second[j])/d;b=-Math.sign(second[j])*first[j]/d;join=true}draw()});
 below.onchange=e=>{let v=+e.target.value;if(v&&Number.isInteger(v)&&Math.abs(v)<=50){if(+e.target.dataset.i)b=v;else a=v}draw()};draw()
}
export function mountClassroom(book,id,root,part,widgets,image){
 if(!print[book]?.[id])return false;
 if(!document.querySelector('#teacher-model-style')){
  let style=document.createElement('link');style.rel='stylesheet';style.id='teacher-model-style';style.href=new URL('./s2-classroom.css',import.meta.url);document.head.append(style);
 }
 const code=book.slice(2).toUpperCase()+id.slice(1);
 const mountGraphic=(key,model)=>{
  const src=widgets.getS2Lesson?.(key);
  if(/^19D|^19C(2|6|27|28)$/.test(code))return context(model,src,{board,range,row,button,math,tween,show});
  if(/^19C/.test(code))return combine(model,src);
  if(/^19/.test(code))return plot(model,src);
  if(/^(17|20[A-D]|22|23)/.test(code))return geometry(model,src,code);
  const cleanup=widgets.mountGraphic(key,model,part);
  if(book.startsWith('jm14')){
   const select=model.querySelector('select.lesson');if(select)select.disabled=true;
  }
  return cleanup;
 };
 return mount(book,id,root,part,{mountGraphic},image,print,instruction(book,id))
}

