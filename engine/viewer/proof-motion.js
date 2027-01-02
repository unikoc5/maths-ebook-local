import {clips,givens} from './film-paper.js';
import {print} from '../widgets/s2-print.js';
import {questions} from '../widgets/s1-questions.js';
import {sheets} from '../widgets/jm24/paper.js';
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>(x=clamp(x),x*x*(3-2*x));
const rect=e=>e.getBoundingClientRect();
const atoms='.katex-html > .base > :not(.strut,.mspace)';
const canonical=s=>s.replace(/[−–]/g,'-').replace(/\s+/g,'');
const transferable=s=>/^(?:\d+(?:\.\d+)?|[a-zA-Z]{1,3})$/.test(s)&&!['0','1','cm','kg','mL','km'].includes(s);
// The two rows of a fraction are separate destinations. KaTeX stores
// the denominator first, so traverse the visible rows in reading order.
function pieces(root){
 const list=[];
 for(const atom of root.querySelectorAll(atoms)){
  const frac=atom.querySelector(':scope > .mfrac');
  if(!frac){list.push(atom);continue}
  const parts=[...frac.querySelectorAll(':scope > .vlist-t > .vlist-r:first-child > .vlist > span')].reverse();
  if(parts.length!==3){list.push(atom);continue}
  for(const part of parts){
   const group=part.lastElementChild;
   if(!group)continue;
   const terms=[...group.children].filter(el=>!el.matches('.mspace'));
   if(terms.length&&group.matches('.mord')&&!group.matches('.text')&&!group.querySelector('.mfrac,.vlist'))list.push(...terms);
   else list.push(group);
  }
 }
 return list;
}
const values=root=>pieces(root).filter(el=>el.matches('.mord')&&!el.querySelector('.vlist,.mfrac,.sqrt,.text')&&transferable(canonical(el.textContent)));
export function paperFor(book,q){
 const r=clips[book+':'+q]||questions[book]?.[q]||sheets[book]?.[q];
 if(r){print[book]??={};print[book][q]??=r}
}
export function beatLength(m,scene,plot,i){
 if(plot)return ({plot:4250,fill:4800,hit:5300,extend:3900,point:4600,rule:5200})[plot.steps[i].kind]||4200;
 const eq=m.eq[i]||'',base=scene?.duration?.(i)||0;
 const complexity=(eq.match(/\\(?:d?frac|sqrt|times|implies|Rightarrow)|[+=@]/g)||[]).length;
 const read=(scene?.describe?.(i)||'').length;
 const cuts=scene?.footage?.stops;
 let filmTime=0;
 if(cuts?.length){
  const marks=[0,...cuts],pos=k=>{
   const q=k*cuts.length/m.eq.length,j=Math.min(cuts.length-1,Math.floor(q));
   return marks[j]+(marks[j+1]-marks[j])*(q-j);
  };
  filmTime=Math.min(15500, Math.max(0,pos(i+1)-pos(i))*1350);
 }
 return Math.round(Math.max(base,filmTime,Math.min(8700,4030+complexity*315+Math.min(1300,eq.length*14)+Math.min(1350,read*11)+(i===0?550:0))));
}
// Keep original geometry and construction footage as a layer. Each beat has
// an explicit end frame. Playback runs freely between corrections, never
// drifting into the next beat while paused or during a backwards seek.
export function artTrack(visual,film,n){
 const v=document.createElement('video');
 v.muted=true;v.playsInline=true;v.preload='auto';v.src=film.url;
 const [left,right]=film.crop;
 const box=document.createElement('div');box.className='art-crop';
 box.append(v);visual.replaceChildren(box);
 v.style.cssText='width:'+100/(right-left)+'%;left:'+(-100*left/(right-left))+'%;';
 let last,settled,active=false;
 function fit(){
  if(!v.videoWidth)return;
  const ratio=v.videoWidth*(right-left)/v.videoHeight;
  box.style.width=Math.min(visual.clientWidth,visual.clientHeight*ratio)+'px';
  box.style.aspectRatio=String(ratio);
 }
 const observer=new ResizeObserver(fit);observer.observe(visual);
 function sync(i,p,live,seconds,speed){
  last=[i,p,live,seconds,speed];
  if(!isFinite(v.duration)||!v.duration)return;
  const marks=[0,...(film.stops||[])];
  if(marks.length<2)marks.push(v.duration);
  marks[marks.length-1]=v.duration;
  const stamp=k=>{
   const q=k*(marks.length-1)/n,j=Math.min(marks.length-2,Math.floor(q));
   return marks[j]+(marks[j+1]-marks[j])*(q-j);
  };
  const a=stamp(i),b=stamp(i+1),t=Math.min(v.duration-.045,a+p*(b-a));
  const rate=Math.max(.25,Math.min(2,(b-a)/seconds*speed));
  const play=live&&p<1;
  if(!v.seeking&&Math.abs(v.currentTime-t)>(play?.23:.046))v.currentTime=Math.max(0,t);
  if(play){
   if(Math.abs(v.playbackRate-rate)>.025)v.playbackRate=rate;
   if(!active)v.play().catch(()=>{active=false});
  }else if(active)v.pause();
  active=play;
 }
 v.onloadedmetadata=()=>{fit();if(last)sync(...last)};
 v.onseeked=()=>{if(!active&&last&&v.readyState>=1&&last!==settled){settled=last;const pending=last;sync(...pending);settled=last}};
 v.onerror=()=>{visual.closest('.s2s-dialog')?.classList.add('s2s-math-only');visual.closest('.s2s-stage').hidden=true};
 return {sync,pause(){if(last)last[2]=false;v.pause();active=false},close(){observer.disconnect();v.onerror=v.onloadedmetadata=v.onseeked=null;v.pause();v.removeAttribute('src');v.load()}};
}
// Match only complete visible quantities. In particular a 3 must not fly
// out of 30 or out of the exponent of a square.
function sources(dialog,key,row,prev){
 const source=new Map(),stage=dialog.querySelector('.s2s-visual');
 const add=(s,r,c)=>{
  if(!r.width||!r.height||source.has(s)||!transferable(s))return;
  source.set(s,{x:r.left,y:r.top,w:r.width,h:r.height,c});
 };
 if(stage){
  for(const el of [...values(stage),...stage.querySelectorAll('svg text,.sample-space b')]){
   const s=canonical(el.textContent).replace(/[°%]$/,'');
   if(!transferable(s)||el.closest('defs,clipPath,[opacity="0"]'))continue;
   const css=getComputedStyle(el),color=el.matches('text')?css.fill:css.color;
   if(+css.opacity>.5)add(s,rect(el),color);
  }
 }
 if(stage?.querySelector('.sample-space')){
  const counts=stage.querySelectorAll('.outcomes>div:not(.axis,.ruled)');
  if(counts.length)add(String(counts.length),rect(stage.querySelector('.outcomes')),'#1761a8');
 }
 const fragments=dialog.querySelectorAll('.s1-fragment');
 for(const [s,j,x,y,w,h] of givens[key]||[]){
  const tile=fragments[j];if(!tile)continue;
  const r=rect(tile);
  add(s,{left:r.left+x*r.width/100,top:r.top+y*r.height/100,width:w*r.width/100,height:h*r.height/100},'#135bb6');
 }
 if(prev){
  const pane=rect(row.parentElement);
  for(const el of values(prev)){
   const r=rect(el);
   if(r.top>=pane.top-1&&r.bottom<=pane.bottom+1)add(canonical(el.textContent),r,getComputedStyle(el).color);
  }
 }
 return source;
}
function overlay(parent,name){
 const item=document.createElement('span');item.className=name;parent.append(item);return item;
}
function flights(dialog,key,row,prev,tiles){
 const options=sources(dialog,key,row,prev),dest=values(row),used=new Set(),pairs=[];
 const equals=tiles.findIndex(e=>e.matches('.mrel')&&e.textContent==='=');
 for(const el of dest){
  const s=canonical(el.textContent),a=options.get(s),idx=tiles.indexOf(el);
  if(!a||idx<0||used.has(s)||pairs.length>=3||equals>0&&idx>equals&&!el.closest('.mfrac'))continue;
  if(!/\d/.test(s)&&dest.some(x=>options.has(canonical(x.textContent))&&/\d/.test(x.textContent)))continue;
  used.add(s);pairs.push({a,el,idx});
 }
 return pairs.map(({a,el,idx},j)=>{
  const layer=dialog.querySelector('.proof-overlay'),spot=overlay(layer,'proof-spot'),copy=overlay(layer,'proof-copy');
  const css=getComputedStyle(el),c=el.style.color||(!/^(?:black|rgb\(0, 0, 0\)|none)$/.test(a.c)?a.c:null)||'#1466b8';
  copy.textContent=el.textContent;copy.style.font=css.font;copy.style.fontFamily=css.fontFamily;copy.style.fontSize=css.fontSize;
  copy.style.color=c;spot.style.color=c;
  const slot=overlay(layer,'proof-slot');
  const start=.03+j*.54/pairs.length,end=start+.62/pairs.length;
  return {el,idx,start,end,move(p){
   const r=rect(el),origin=rect(layer);
   const t=ease((p-start)/(end-start)),pulse=t===1?0:Math.sin(Math.PI*t);
   for(const z of [copy,spot,slot])z.style.opacity=String(Math.min(1,pulse*3.4));
   if(!pulse||p>=end)return;
   const x=a.x+a.w/2,y=a.y+a.h/2;
   const dx=r.left+r.width/2-x,dy=r.top+r.height/2-y;
   const at=(node,x,y,w,h)=>{Object.assign(node.style,{left:x-origin.left+'px',top:y-origin.top+'px',width:w+'px',height:h+'px'})};
   at(spot,a.x-3,a.y-2,a.w+6,a.h+4);
   at(slot,r.left-2,r.top-1,r.width+4,r.height+2);
   copy.style.transform='translate('+ (x+dx*t-origin.left)+'px,'+(y+dy*t-origin.top-pulse*Math.min(46,Math.abs(dx)*.14))+'px) translate(-50%,-50%) scale('+(1+pulse*.13)+')';
  }};
 });
}
export function writeLine(dialog,key,row,prev,reduce,scene){
 const layer=dialog.querySelector('.proof-overlay');layer.replaceChildren();
 const formula=row.querySelector('.s2s-formula'),text=formula.querySelector('.proof-text');
 const tiles=pieces(formula);
 const special=!!formula.querySelector('[data-match]'),fade=!!text||!tiles.length||special;
 const lastEq=tiles.findLastIndex(e=>e.matches('.mrel')&&e.textContent==='=');
 let moves;
 function paint(p){
  p=reduce?1:clamp(p);
  const finished=p>=1;
  row.style.opacity=finished?'':String(ease(p*10));
  if(fade){
   formula.style.opacity=finished?'':String(ease(p*2.5));
   if(special)scene?.highlight?.(row,p);
  }else{
   if(p>0&&p<.75&&!moves)moves=flights(dialog,key,row,prev,tiles);
   for(const m of moves||[])m.move(p);
   const last=lastEq>0?lastEq:tiles.length;
   tiles.forEach((el,i)=>{
    const link=moves?.find(x=>x.el===el);
    let when=.02+.41*i/Math.max(1,last);
    if(i===last)when=.53;
    if(i>last){
     const position=(i-last)/(tiles.length-last);
     when=el.closest('.mfrac') ? .53+.32*position : .705+.12*position;
    }
    if(link)when=link.end-.055;
    const alpha=ease((p-when)/.145);
    el.style.opacity=finished?'':String(alpha);
    if(i>last&&!el.style.color)el.style.backgroundColor=finished?'':'rgba(60,190,149,'+(.17*Math.sin(Math.PI*clamp((p-.69)/.31)))+')';
   });
  }
  if(finished){layer.replaceChildren();moves=null}
  row.style.setProperty('--pct',100*p+'%');
 }
 return paint;
}
