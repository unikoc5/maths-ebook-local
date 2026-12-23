
// Classroom controls. A live construction and a reversible proof share the same state.
const BOOK14='__VOLUME__';
const glyph={
 chalk:'<path d="M4 15L16 3l5 5L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
 erase:'<path d="M4 16 15 4l6 6-10 11H8zM8 12l6 6M11 21h10"/>',
 undo:'<path d="M9 6 3 12l6 6M3 12h11a6 6 0 0 1 6 6"/>',
 mark:'<path d="M2 20h20L15 3z" fill="#b3f0d7"/><path d="M4 20 15 3l7 17M12 20a8 8 0 0 0-4-7M19 20a6 6 0 0 0-3-5"/>',
 reset:'<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',pause:'<path d="M7 5h3v14H7zM15 5h3v14h-3z" fill="currentColor"/>',
 next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',
 measure:'<path d="M2 18a10 10 0 0 1 20 0zM12 18l5-8M5 11l2 2M12 8v3M12 18v-2"/>',
 pin:'<circle cx="8" cy="12" r="6"/><circle cx="16" cy="12" r="6" stroke-dasharray="3 3"/>',
 eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 hand:'<path d="M8 12V4a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v4-3a1.5 1.5 0 0 1 3 0v4-2a1.5 1.5 0 0 1 3 0v6l-3 5H9l-6-7c-1-2 1-3 2-2l3 2z"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9v6l5-3z" fill="currentColor"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${glyph[k]}</svg>`;
const htmlCache=new Map();
function typeset(t){
 if(!htmlCache.has(t))htmlCache.set(t,window.katex.renderToString(t,{throwOnError:true,trust:false,output:'html'}));
 return htmlCache.get(t)
}
const num=n=>Math.round(n*100)/100;
function svgArt(commands){
 let g='';
 for(const a of commands){
  if(a[0]==='C'){
   const [_,[x,y],r,c,alpha]=a;
   g+=`<circle cx="${num(x)}" cy="${num(530-y)}" r="${r}" fill="${c}" opacity="${alpha}"/>`;
  }else if(a[0]==='T'){
   const [_,[x,y],v,c,h,alpha]=a;
   g+=`<foreignObject pointer-events="none" x="${num(x-105)}" y="${num(530-y-36)}" width="210" height="72" opacity="${alpha}"><div xmlns="http://www.w3.org/1999/xhtml" class="label" style="font-size:${num(h*1.07)}px;color:${c}">${typeset(v)}</div></foreignObject>`;
  }else{
   const [_,pts,c,w,o,f]=a;
   g+=`<polyline points="${pts.map(([x,y])=>num(x)+','+num(530-y)).join(' ')}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${c}" fill-opacity="${f}"/>`;
  }
 }
 return g
}
function rulerArt(r){
 const {o,a,b}=r,P=(deg,l)=>at(o,deg,l),items=[],ray=(u,v,c,w=1.4,opacity=.96)=>items.push(['L',[u,v],c,w,opacity,0]);
 items.push(['L',arc(o,91,0,360),SKY,1,.46,.09]);
 for(let t=0;t<360;t+=5)ray(P(t+a,90),P(t+a,t%30===0?76:84),t%30===0?WHITE:MUTE,1.35,.76);
 const turn=wrap(b-a);
 items.push(['L',[o,...arc(o,67,a,turn),o],GOLD,1,.9,.2]);
 for(let [d,c] of [[a,MINT],[b,GOLD]]){
  ray(o,P(d,130),c,2.8);items.push(['C',P(d,130),11,NIGHT,1],['C',P(d,130),7,c,1])
 }
 items.push(['C',o,13,WHITE,.93],['C',o,8,NIGHT,1],['C',o,3,WHITE,1]);
 return svgArt(items)
}
function button(id,k,name,title=name,short=false){
 return `<button type="button" data-do="${id}" aria-label="${title}" title="${title}">${icon(k)}${short?'':'<span>'+name+'</span>'}</button>`
}
const cue={cut:'Pull the dotted line outward to extend the construction.',fold:'Drag from one side of the triangle to the other to fold it.',fit:'Carry a coloured corner to the outlined angle. Tap a corner to send it.',move:'Drag the mint corner at B onto C. Watch the gap above it.',return:'Move the pieces back to their original corners.',half:'Slide across the figure to assemble a straight angle.',whole:'Slide across the figure to collect a complete turn.',split:'Slide right to separate the equal parts.',spin:'Drag across the board to turn the triangle.',fan:'Sweep right to open the fan, one triangle at a time.',walk:'Trace a finger across the board to walk the perimeter.',wheel:'Drag across the board to gather each outside turn.',slide:'Slide across the board to move one parallel onto the other.',pairs:'Drag across the board to rearrange the coloured lengths.',keep:'Slide to keep the first group of triangles.',reform:'Drag to make the new sides equal.',compare:'Pull right to compare all angles on the same scale.',sweep:'Slide to sweep the marked angle.'};
let dispose14;
export function hasGraphic(id){return !!cases[BOOK14+id.slice(1)]}
export function mountGraphic(id,root){
 dispose14?.();
 let item=cases[BOOK14+id.slice(1)];
 if(!item)return;
 const view=document.createElement('div');view.className='j14studio';view.tabIndex=-1;
 const q=sel=>view.querySelector(sel),op=k=>q('[data-do="'+k+'"]');
 let rail=null,pen=false,ink14=[],inkColor=PINK;
 let d,index=0,f=0,timer=0,gesture=null,reference=null,meter=null,exact=false,stopped=false,revision=0;
 const drawer=root.closest('#graphic'),abort=new AbortController();
 view.innerHTML=`<style>__STUDIO_STYLES__</style>
 <div class="nav"><div class="logo">${icon('mark')}<span>Angle Studio</span></div>
 <select class="lesson" aria-label="Choose a demonstration">${Object.values(cases).sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true})).map(e=>'<option value="'+e.id+'">'+e.id+' · '+e.title+'</option>').join('')}</select>
 <div class="navbits">${button('film','film','Manim','Play the Manim film')}${button('reset','reset','Reset','Reset to the printed question')}${button('expand','expand','','Full screen',true)}${button('close','close','','Return to the book',true)}</div></div>
 <div class="work"><div class="board"><div class="tools"><span class="way"></span><div class="lineup">${button('eye','eye','Values','Toggle angle measurements')}${button('pin','pin','Compare','Keep the current outline for comparison')}${button('measure','measure','Protractor','Place a movable protractor')}${button('chalk','chalk','Pen','Annotate the board')}</div></div>
 <div class="stage"><svg viewBox="0 0 760 530" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dynamic geometric construction"></svg><div class="extra"></div>
 <div class="tray" hidden>${[PINK,GOLD,MINT,WHITE].map((c,j)=>'<button type="button" data-do="tone'+j+'" aria-label="Use '+['coral','gold','mint','white'][j]+' chalk" style="--tone:'+c+'"></button>').join('')}${button('undo','undo','','Undo the last stroke',true)}${button('erase','erase','','Clear all strokes',true)}</div></div>
 <div class="gest" aria-live="polite"></div>
 <div class="control"><span class="name"><span></span><output></output></span><div class="lineup"><button data-do="minus" aria-label="Decrease parameter">−</button><input class="variable" type="range" step="1" min="0"><button data-do="plus" aria-label="Increase parameter">+</button></div></div></div>
 <div class="notes"><div class="pad"><div class="eyebrow"></div><h2></h2><p class="prompt"></p><div class="walk"></div></div>
 <div class="bottom"><div class="fine"><span>Motion</span><input class="scrub" aria-label="Scrub the current construction" type="range" min="0" max="1000" value="0" step="1"><span class="count"></span></div>
 <div class="lineup">${button('back','back','','Previous construction',true)}<button class="primary" data-do="play"></button>${button('replay','reset','','Replay this construction',true)}${button('next','next','','Next construction',true)}</div></div></div></div>`;
 root.replaceChildren(view);root.scrollTop=0;
 const svg=q('.stage svg'),variable=q('.variable'),scrub=q('.scrub'),steps=q('.walk');
 let values=[],solved=false,reported='';
 function moving(){return timer!==0}
 function stop(){if(timer)cancelAnimationFrame(timer);timer=0;revision++}
 function percent(el){el.style.setProperty('--at',100*el.value/(+el.max||1)+'%')}
 function cleanHands(){d.locked={};d.drag=null}
 function header(){
  q('.way').textContent='JM14   /   '+item.id+(d.x===d.v?'   ·   ORIGINAL':'   ·   VARIATION');
  q('.eyebrow').textContent='JM14  '+item.id[0]+'    /    QUESTION '+item.id.slice(1);
  op('film').title=d.x===d.v?'Play the Manim film':'Play the Manim film with the original values';
  q('h2').textContent=d.id==='C20'&&d.x!==d.v?'From one turn to a polygon':d.id==='C17'&&d.x!==6?'A square meets a polygon':d.title;
  if(d.id==='C27'&&d.x!==3)q('h2').textContent=d.x+' of seven triangles';
  q('.prompt').textContent=d.id==='C27'&&d.x!==3?'How many sides can you make with the chosen number of triangles?':d.challenge;
  q('.name span').textContent=d.control;
  let unit=d.unit??'°';
  q('output').textContent=num(d.x)+(unit==='°'?unit:unit==='shares'||unit==='pieces'||unit==='sides'?'':' '+unit);
  variable.value=values.indexOf(d.x);variable.setAttribute('aria-valuetext',q('output').textContent);
  op('plus').disabled=d.x===values.at(-1);op('minus').disabled=d.x===values[0];
  op('eye').hidden=!!d.special;op('eye').style.display=d.special?'none':'';
  percent(variable)
 }
 function fitMath(){
  for(const el of steps.querySelectorAll('.eq')){
   const math=el.querySelector('.katex');
   if(!math || !el.clientWidth)continue;
   math.style.fontSize='';
   if(math.scrollWidth>el.clientWidth)math.style.fontSize=(el.clientWidth/math.scrollWidth*1.07)+'em'
  }
 }
 function note(){
  const current=d.shots[index],end=f>=.9999;
  q('.count').textContent=(index+1)+' / '+d.shots.length;
  const next=op('next');
  next.title=end?'Prepare the next construction without playing it':'Finish this construction';
  next.setAttribute('aria-label',next.title);
  op('back').disabled=!index&&f===0;op('next').disabled=index===d.shots.length-1&&end;
  for(const [k,v] of Object.entries({pin:!!reference,eye:exact,measure:!!meter}))op(k).setAttribute('aria-pressed',String(v));
  q('.tray').hidden=!pen;
  op('undo').disabled=op('erase').disabled=!ink14.length;
  op('chalk').setAttribute('aria-pressed',String(pen));
  [PINK,GOLD,MINT,WHITE].forEach((col,j)=>op('tone'+j).setAttribute('aria-pressed',String(inkColor===col)));
  const msg=pen?'Write on the board. Select Pen again to move the geometry.':meter?'Drag the centre to a vertex. Turn both coloured handles to measure.':reference?'The dashed outline stays fixed. Change the value below to compare.':end?(d.id==='A3'&&index===0?'Now drag the gold corner to C. Will it fill the gap?':index===d.shots.length-1?'Change the value below to test the same relationship.':'Choose a step to try it yourself, or use Next move for a demonstration.'):cue[current.type]||'Drag across the diagram to run this construction forward or backward.';
  q('.gest').innerHTML=icon(pen?'chalk':meter?'measure':'hand')+'<span>'+msg+'</span>';
  op('play').innerHTML=moving()?icon('pause')+'Pause':end?(index+1===d.shots.length?icon('reset')+'Start over':icon('next')+'Next move'):icon('play')+(f>0?'Continue':'Show motion');
  if(solved!==end||reported!==index+'#'+d.x){
   solved=end;reported=index+'#'+d.x;
   steps.innerHTML=d.shots.map((s,j)=>{
    const open=j===index,past=j<index,seen=past||open&&end;
    return `<button type="button" data-step="${j}" class="${open?'active':past?'past':''}" ${open?'aria-current="step"':''}><span class="num">${past?'✓':j+1}</span><span>${s.caption}</span>${open?'<span class="detail">'+s.how+'</span>':''}${seen?'<div class="eq">'+typeset(s.eq)+'</div>':''}</button>`
   }).join('');
   fitMath();const pad=q('.pad'),active=q('.active');
   if(active.offsetTop+active.offsetHeight>pad.scrollTop+pad.clientHeight+pad.offsetTop)pad.scrollTop=active.offsetTop+active.offsetHeight-pad.offsetTop-pad.clientHeight+8;
   if(active.offsetTop<pad.scrollTop+pad.offsetTop)pad.scrollTop=active.offsetTop-pad.offsetTop
  }
 }
 function draw(){
  d.moves=[];
  const shapes=scene(d,index,f,exact);
  let behind=reference?'<g stroke-dasharray="7 6" opacity=".62">'+reference+'</g>':'';
  let tip='';
  if(!pen&&!meter&&f<.01&&!timer&&d.moves.length&&['move','fit'].includes(d.shots[index].type)){
   const p=d.moves.find(a=>d.locked[a.k]!==1&&!(d.id==='A3'&&index===1&&a.k==='ABC'));
   if(p){
    const r=at(p.from,p.angle+p.v/2,Math.max(10,p.rad*.65));
    tip=svgArt([['C',r,10,p.col,.25],['C',r,5,p.col,1]]);
   }
  }
  if(!pen&&!meter&&f===0&&!timer&&rail&&!gesture?.m){
   const a=rail.path[values.indexOf(d.x)];
   if(!d.moves.some(m=>dist(m.from,a)<18)){
    if(gesture?.change)tip+=svgArt([['L',rail.path,GOLD,2,.55,0],...rail.path.map(p=>['C',p,2,GOLD,.68])]);
    tip+='<circle cx="'+num(a[0])+'" cy="'+num(530-a[1])+'" r="11" stroke="'+GOLD+'" fill="none" stroke-width="2" stroke-dasharray="3 3"/>';
   }
  }
  const marks=svgArt(ink14.map(({pts,c})=>pts.length>1?['L',pts,c,4,.96,0]:['C',pts[0],2.1,c,1]));
  svg.innerHTML=behind+svgArt(shapes)+tip+(meter?rulerArt(meter):'')+marks;
  q('.extra').innerHTML=meter?typeset(tex(num(wrap(meter.b-meter.a))+'°')):d.given?typeset(tex(d.given)):'';
  scrub.value=Math.round(f*1000);percent(scrub)
 }
 function refresh(){header();draw();note()}
 function parameterRail(){
  if(d.special||!d.pin)return null;
  const pins=values.map(x=>boardPoints(item.make(x)));
  const choices=Object.keys(d.p).filter(k=>!(d.hidden||'').includes(k)&&!(d.unlabel||'').includes(k)&&pins.every(p=>p[k])).map(k=>{
   const path=pins.map(p=>p[k]),span=dist(path[0],path.at(-1));
   return {path,k,span,priority:span+(d.pin===k&&span>66?500:0)}
  }).filter(a=>a.span>48);
  return choices.sort((a,b)=>b.priority-a.priority)[0]||null
 }
 function init(entry){
  stop();item=entry;d=item.make();index=0;f=0;gesture=reference=meter=null;exact=false;reported='';cleanHands();
  q('.lesson').value=item.id;values=d.options??Array.from({length:Math.round((item.hi-item.lo)/item.step)+1},(_,j)=>item.lo+j*item.step);
  pen=false;ink14=[];rail=parameterRail();variable.max=values.length-1;variable.setAttribute('aria-label',item.control);q('.pad').scrollTop=0;
  refresh()
 }
 function vary(j){
  const x=values[clamp(j,0,values.length-1)];if(x===d.x)return;
  stop();d=item.make(x);cleanHands();refresh()
 }
 function run(duration,fn,finish){
  stop();const key=revision,started=performance.now();
  const tick=now=>{
   if(key!==revision||!view.isConnected||stopped)return;
   const r=clamp((now-started)/duration);
   fn(r);
   if(r===1){timer=0;finish?.();draw();note()}
   else {draw();timer=requestAnimationFrame(tick)}
  };
  timer=requestAnimationFrame(tick);note()
 }
 function prepare(n,auto=false){
  if(n===index){setStep(n);if(auto)play();return}
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const merge=f===1&&n===index+1&&d.id==='A3'&&index===0;
  if(reduce||merge){setStep(n);if(auto)play();return}
  const out=svg.innerHTML;
  setStep(n);
  if(svg.animate){
   const layer=svg.cloneNode(false);layer.innerHTML=out;layer.setAttribute('aria-hidden','true');layer.style.pointerEvents='none';svg.after(layer);
   layer.animate([{opacity:1},{opacity:0}],{duration:280,fill:'forwards'}).onfinish=()=>layer.remove();
   svg.animate([{opacity:0},{opacity:1}],{duration:285})
  }
  if(auto)play()
 }
 function play(){
  if(moving()){stop();note();return}
  if(f>=.9999){
   if(index+1===d.shots.length){setStep(0);return}
   prepare(index+1)
  }
  const start=f;d.drag=null;for(const k of Object.keys(d.locked))if(d.locked[k]<1)delete d.locked[k];
  run(3550*(1-start),v=>f=blend(start,1,v),()=>f=1)
 }
 function setStep(n,t=0){
  stop();cleanHands();index=clamp(n,0,d.shots.length-1);f=t;draw();note()
 }
 function screenPoint(e){
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  return [clamp(pt.x,0,760),clamp(530-pt.y,0,530)]
 }
 function nearest(list,p){return list.reduce((r,a)=>dist(p,a)<dist(p,r)?a:r,list[0])}
 function meterMove(p,k){
  if(k==='o'){
   const pts=scene(d,index,f).filter(a=>a[0]==='C'&&(a[3]===WHITE||a[3]===MINT)).map(a=>a[1]);
   const pt=pts.length?nearest(pts,p):null;
   meter.o=pt&&dist(pt,p)<29?pt:[clamp(p[0],54,706),clamp(p[1],54,476)]
  }else{
   let theta=ang(meter.o,p);
   const lines=scene(d,index,f).filter(a=>a[0]==='L'&&a[1].length<=6).flatMap(a=>a[1]).filter(q=>dist(q,meter.o)>25);
   const angles=lines.map(q=>ang(meter.o,q)).sort((a,b)=>Math.abs(diff(a-theta))-Math.abs(diff(b-theta)));
   meter[k]=angles.length&&Math.abs(diff(angles[0]-theta))<3.8?angles[0]:Math.round(theta)
  }
  draw()
 }
 function pack(k,from=0){
  run(Math.max(240,(1-from)*1250),r=>d.locked[k]=blend(from,1,ease(r)),()=>{
   d.locked[k]=1;
   if(d.moves.every(m=>d.locked[m.k]===1||d.id==='A3'&&index===1&&m.k==='ABC'))f=1
  })
 }
 function locate(p){
  if(f===1||!['move','fit','return'].includes(d.shots[index].type))return null;
  return d.moves.filter(m=>d.locked[m.k]!==1&&!(index===1&&d.id==='A3'&&m.k==='ABC')).map(m=>{
   const a=at(m.from,m.angle+m.v/2,m.rad*.62);
   return {...m,score:dist(p,a)}
  }).sort((a,b)=>a.score-b.score).find(m=>m.score<Math.max(42,m.rad*.95))
 }
 svg.onpointerdown=e=>{
  if(e.button!==0||gesture)return;e.preventDefault();stop();svg.setPointerCapture(e.pointerId);
  const p=screenPoint(e);
  if(pen){
   ink14.push({pts:[p],c:inkColor});gesture={pen:true,id:e.pointerId};draw();note();return
  }
  if(meter){
   const k=['a','b'].find(s=>dist(p,at(meter.o,meter[s],130))<34)||'o';
   gesture={p,k,id:e.pointerId};meterMove(p,k);return
  }
  if(d.id==='A3'&&index===0&&f===1&&dist(p,boardPoints(d).A)<78)prepare(1);
  const m=locate(p);
  gesture={p,m,id:e.pointerId,init:f,v:+variable.value,change:false};
  if(!m&&rail&&f===0&&dist(p,rail.path[gesture.v])<27){
   gesture.change=true;draw()
  }
  note()
 };
 svg.onpointermove=e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const p=screenPoint(e);
  if(g.pen){const a=ink14.at(-1)?.pts;if(a&&dist(a.at(-1),p)>1.5){a.push(p);draw()}return}
  if(meter){meterMove(p,g.k);return}
  if(dist(p,g.p)>5)g.moved=true;
  if(!g.moved)return;
  if(g.change){
   const target=add(rail.path[g.v],sub(p,g.p));
   vary(rail.path.indexOf(nearest(rail.path,target)));return
  }
  if(g.m){
   const m=g.m,a=add(m.from,sub(p,g.p)),remain=dist(a,m.to);
   let u=clamp(1-remain/Math.max(dist(m.from,m.to),44));
   if(dist(m.to,m.from)<20)u=clamp(dist(g.p,p)/85);
   if(remain<43&&dist(m.to,m.from)>20){u=1}
   d.drag={k:m.k,at:u===1?m.to:a,u};g.snap=u>=.89||dist(p,m.to)<51;
  }else{
   cleanHands();
   const dx=p[0]-g.p[0],dy=p[1]-g.p[1],v=Math.abs(dx)>Math.abs(dy)?dx:dy;
   f=clamp(g.init+(g.init===0?Math.abs(v):g.init===1?-Math.abs(v):v)/335);
   if(f>.98)f=1;if(f<.02)f=0;
  }
  draw();if(solved!==(f===1))note()
 };
 svg.onpointerup=e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;gesture=null;
  if(g.change){draw();return}if(meter||g.pen)return;
  if(g.m){
   const k=g.m.k;d.drag=null;
   if(!g.moved||g.snap)pack(k,g.moved?1:0);else {draw();q('.gest span').textContent='Move the corner closer to the outline. You can also tap it to see the path.'}
  }else if(!g.moved){if(f<1)play();else {setStep(index);play()}}
  else note()
 };
 svg.onpointercancel=()=>{gesture=null;d.drag=null;draw();note()};
 variable.oninput=()=>vary(+variable.value);
 scrub.oninput=()=>{stop();cleanHands();f=+scrub.value/1000;draw();note()};
 q('.lesson').onchange=e=>init(cases[e.target.value]);
 const exit=()=>{if(document.fullscreenElement===view)document.exitFullscreen()?.catch(()=>{});document.getElementById('graphic-close')?.click()};
 function execute(k){
  switch(k){
   case 'play':play();break;
   case 'replay':setStep(index);play();break;
   case 'next':if(f<1)setStep(index,1);else if(index+1<d.shots.length)prepare(index+1);break;
   case 'back':setStep(Math.max(index-1,0),index===0?0:1);break;
   case 'reset':init(item);break;
   case 'eye':exact=!exact;draw();note();break;
   case 'chalk':stop();pen=!pen;meter=null;draw();note();break;
   case 'undo':ink14.pop();draw();note();break;
   case 'erase':ink14=[];draw();note();break;
   case 'tone0':case 'tone1':case 'tone2':case 'tone3':inkColor=[PINK,GOLD,MINT,WHITE][+k.slice(-1)];note();break;
   case 'measure':stop();pen=false;meter=meter?null:{o:[380,265],a:0,b:65};draw();note();break;
   case 'pin':reference=reference?null:svgArt(scene(d,index,f).filter(a=>a[0]==='L').map(a=>['L',a[1],GOLD,2.2,.83,0]));draw();note();break;
   case 'minus':vary(+variable.value-1);break;
   case 'plus':vary(+variable.value+1);break;
   case 'close':exit();break;
   case 'film':stop();note();if(document.fullscreenElement===view)document.exitFullscreen()?.catch(()=>{});document.querySelector('[data-act="guide"][data-q="q'+item.id.slice(1)+'"]')?.click();break;
   case 'expand':if(document.fullscreenElement)document.exitFullscreen();else view.requestFullscreen?.().catch(()=>{});break
  }
 }
 view.onclick=e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.dataset.step!=null)prepare(+el.dataset.step);
  else execute(el.dataset.do)
 };
 const keys=e=>{
  if(!drawer?.classList.contains('open')||e.target.matches('select')||document.querySelector('.gd-modal:not([hidden])'))return;
  const k=e.key.toLowerCase();
  if(e.target.matches('button')&&k===' ')return;
  if(e.target.matches('input')&&k.startsWith('arrow')){e.stopPropagation();return}
  const cmd={p:'chalk',arrowleft:'back',arrowright:'play',pagedown:'play',pageup:'back',' ':'play',escape:'close',f:'expand',r:'replay'}[k];
  if(cmd){e.preventDefault();e.stopPropagation();if(!e.repeat)execute(cmd)}
 };
 window.addEventListener('keydown',keys,{capture:true,signal:abort.signal});
 const sizeWatcher=typeof ResizeObserver==='function'?new ResizeObserver(fitMath):null;
 sizeWatcher?.observe(q('.pad'));
 const watch=new MutationObserver(()=>{if(drawer&&!drawer.classList.contains('open'))dispose14?.()});
 if(drawer)watch.observe(drawer,{attributes:true,attributeFilter:['class']});
 dispose14=()=>{stop();stopped=true;sizeWatcher?.disconnect();watch.disconnect();abort.abort();dispose14=null};
 init(item);requestAnimationFrame(()=>{if(!stopped){fitMath();view.focus({preventScroll:true})}})
}
// Lesson links open the matching reader control after layout is ready.
if(typeof location!=='undefined'&&typeof MutationObserver!=='undefined'){
 const args14=new URLSearchParams(location.search),v=args14.get('demo')||args14.get('film');
 if(v&&hasGraphic('q'+v)){
  const open14=()=>{
   const b=document.querySelector('[data-q="q'+Number(v)+'"][data-act="'+(args14.has('demo')?'graphic':'guide')+'"]');
   if(b){monitor14.disconnect();requestAnimationFrame(()=>b.click())}
  };
  const monitor14=new MutationObserver(open14);monitor14.observe(document.body,{subtree:true,childList:true});open14()
 }
}
