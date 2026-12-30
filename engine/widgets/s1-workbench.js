export const ink='#152f51', blue='#254dc1', violet='#7535b3', orange='#bb450b', red='#b6254b';
export const math = src => window.katex.renderToString(src,{throwOnError:true,output:'html',strict:'ignore'});
export const typeset = s => s.replace(/\$([^$]+)\$/g,(_,t)=>math(t));
export const svg=(body,h=290,w=520)=>'<svg viewBox="0 0 '+w+' '+h+'" class="s1-fig" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
export const line=([x,y],[a,b],c=ink,width=2,attr='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+width+'" stroke-linecap="round" '+attr+'/>';
export const label=(x,y,text,color=ink,size=18,extra='')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" dominant-baseline="central" font-weight="650" font-size="'+size+'" fill="'+color+'" '+extra+'>'+text+'</text>';
export const panel=(x,y,w,h,c,r=5,attr='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+attr+'/>';
export const hot=(k,content,desc=k)=>'<g data-hit="'+k+'" tabindex="0" role="button" aria-label="'+desc+'">'+content+'</g>';
export const step=(ask,answer,hint,work,opts={})=>({ask,answer:String(answer),hint,work,...opts});
export const pick=(ask,choices,answer,hint,work)=>step(ask,answer,hint,work,{choices});
export const select=(ask,answer,hint,work)=>step(ask,answer,hint,work,{onDiagram:true});
// Each control names a visible change in this particular question.
// The printed question and the answer reveal belong to the reader.
const scenes = {
  "02dq6": [[[0,"Start"],[1,"Transfer one unit"],[2,"Match the middle"],[3,"Restore the spacing"]]],
  "02dq7": [[[0,"Start"],[1,"Fill both gaps"],[2,"Match the tallest"],[3,"Compare equal heights"]]],
  "03bq9": [[[0,"Start"],[1,"Uncover A’s margin"],[2,"Uncover B’s margin"],[3,"Set both costs to $100"],[4,"Scale A"],[5,"Scale B"]]],
  "03bq11": [[[0,"Start"],[1,"Pack into dozens"],[2,"Split Anson’s cost"],[3,"Compare the margins"]]],
  "03bq15": [[[0,"Start"],[1,"Mark six blocks"],[2,"Show the paid share"]]],
  "03bq21": [[[0,"Start"],[1,"Apply the offer"]],[[0,"Start"],[1,"Apply the offer"]],[[0,"Start"],[1,"Apply the offer"]]],
  "03bq22": [[[0,"Start"],[1,"Take off the discount"],[2,"Line up the cost"],[3,"Compare lengths"]]],
  "03bq23": [[[0,"Start"],[1,"Show the price paid"],[2,"Add the resale"]]],
  "03cq1": [[[0,"Start"],[1,"Complete the staff total"],[2,"Separate the women"],[3,"Isolate train travel"]]],
  "03cq2": [[[0,"Start"],[1,"Add Baron’s extra"],[2,"Use Baron as the new base"]]],
  "03cq3": [[[0,"Start"],[1,"Show the car’s cost"],[2,"Show the doll’s cost"],[3,"Combine and discount"]]],
  "03cq4": [[[0,"Start"],[1,"Reduce the blue cars"],[2,"Reduce the orange cars"]]],
  "03cq5": [[[0,"Start"],[2,"Compare baked and sold"]]],
  "03cq6": [[[0,"Start"],[1,"Step back to February"],[2,"Step back to January"],[3,"Add 2,000 to all three"]]],
  "03cq7": [[[0,"Start"],[1,"Remove broken bulbs"],[2,"Spread the cost"],[3,"Compare the income"]]],
  "03cq8": [[[0,"Start"],[3,"Align the two discounts"],[4,"Restore the full tag"]]],
  "03cq9": [[[0,"Start"],[1,"Show the shirt gain"],[2,"Offset with dress losses"]]],
  "03cq10": [[[0,"Start"],[2,"Compare sales"],[3,"Return leftover toys"]]],
  "03cq11": [[[0,"Start"],[2,"Spend $480"],[3,"Separate the first $400"],[4,"Try $450"]]],
  "03cq12": [[[0,"Start"],[2,"Restore the package"],[3,"Separate the T-shirt"]]],
  "03cq13": [[[0,"Start"],[1,"Add the profit"],[2,"Undo the discount"]]],
  "03cq14": [[[0,"Start"],[1,"Price the orange juice"],[2,"Price the cranberry juice"],[4,"Apply the 13% changes"]]],
  "03cq15": [[[0,"Start"],[4,"Switch to category discounts"]]],
  "03cq16": [[[0,"Start"],[1,"Join cost and profit"]]],
  "08aq3": [[[6,"Start"],[0,"Read A"],[1,"Read B"],[2,"Read C"],[3,"Read D"],[4,"Read E"],[5,"Read F"]]],
  "08aq5": [[[8,"Start"],[0,"Read A"],[2,"Read B"],[4,"Read C"],[6,"Read D"]]],
  "08aq7": [[[0,"Start"],[1,"Trace the x-axis"],[3,"Trace the y-axis"]]],
  "08aq8": [[[0,"Start"],[1,"Plot A"],[2,"Plot B"],[3,"Trace the x-intercept"],[4,"Trace the y-intercept"]]],
  "08aq9": [[[0,"Start"],[1,"Plot A"],[2,"Add B"],[3,"Add C"],[4,"Add D"],[5,"Add E"]]],
  "08aq10": [[[0,"Start"],[1,"Trace horizontal"],[2,"Mark BC"],[3,"Mark AD"]]],
  "08aq12": [[[0,"Start"],[1,"Join equal x"],[2,"Join equal y"]]],
  "08aq16": [[[0,"Start"],[1,"Measure CD"],[2,"Trace the perimeter"]]],
  "08aq23": [[[0,"Start"],[1,"Find the boundary"],[2,"Place D inside"]]],
  "08aq24": [[[0,"Start"],[2,"Draw BC"],[3,"Locate D"],[4,"Divide the lower side"],[5,"Walk three parts"]]],
  "08bq4": [[[0,"Start"],[1,"Drop the height"]],[[0,"Start"],[1,"Drop the height"]],[[0,"Start"],[1,"Drop the height"]],[[0,"Start"],[1,"Drop the height"],[2,"Mark the shorter base"]]],
  "08bq7": [[[0,"Start"],[1,"Split off the roof"],[2,"Shade the wall"]]],
  "08bq11": [[[0,"Start"],[1,"Move A′"],[2,"Move B′"],[3,"Move C′"],[4,"Move D′"]]],
  "08bq12": [[[0,"Start"],[1,"Move 6 units right · A′"],[2,"Move 6 units right · B′"],[3,"Move 6 units right · C′"],[4,"Move 6 units right · D′"]]],
  "08bq13": [[[0,"Start"],[1,"Move A"],[2,"Move B"],[3,"Shade triangle ABC"]]],
  "08bq15": [[[0,"Start"],[1,"Reflect in the x-axis · E′"],[2,"Reflect in the x-axis · F′"],[3,"Reflect in the x-axis · G′"],[4,"Reflect in the x-axis · H′"]],[[0,"Start"],[1,"Reflect in the y-axis · E′"],[2,"Reflect in the y-axis · F′"],[3,"Reflect in the y-axis · G′"],[4,"Reflect in the y-axis · H′"]]],
  "08bq18": [[[0,"Start"],[1,"Turn 90° clockwise about O · X₁"],[2,"Turn 90° clockwise about O · Y₁"]]],
  "08bq19": [[[0,"Start"],[1,"Turn 180° anticlockwise about O · X₁"],[2,"Turn 180° anticlockwise about O · Y₁"],[3,"Turn 180° anticlockwise about O · Z₁"]]],
  "08bq26": [[[0,"Start"],[1,"Reflect A across y = 3"],[2,"Reflect B across y = 3"]]],
  "08bq27": [[[0,"Start"],[2,"Move E to G"],[3,"Rotate E to H"],[4,"Separate the corners"]]],
  "08bq28": [[[0,"Start"],[1,"Reflect P"],[2,"Turn Q"]]],
  "08cq12": [[[0,"Start"],[1,"Trace the rise"],[2,"Mark P"],[3,"Draw the perpendicular"]]],
  "08cq13": [[[0,"Start"],[2,"Extend to AD"],[3,"Place A"],[4,"Place B"],[5,"Complete ABCD"]]],
  "08cq15": [[[0,"Start"],[1,"Reflect P"],[2,"Reflect Q"]]],
  "08cq17": [[[0,"Start"],[1,"Mark the smaller triangle"],[2,"Keep the difference"]]],
  "08cq19": [[[0,"Start"],[1,"Trace across"],[2,"Drop the perpendicular"]]],
  "08cq20": [[[0,"Start"],[1,"Add the middle"],[2,"Add the lower triangle"],[3,"Compare all three"]]],
  "08cq27": [[[0,"Start"],[1,"Reflect in y = 2 · C"],[2,"Reflect in y = 2 · D"],[3,"Reflect in x = −1 · E"],[4,"Reflect in x = −1 · F"],[5,"Reflect in the y-axis · G"],[6,"Reflect in the y-axis · H"]]],
  "08cq30": [[[0,"Start"],[3,"Mark the left position"],[4,"Mark the right position"]]],
  "08cq31": [[[0,"Start"],[1,"Reflect in y = 1 · A′"],[2,"Reflect in y = 1 · B′"],[3,"Reflect in y = 1 · C′"],[4,"Move the reflected point 5 right · A₁"],[5,"Move the reflected point 5 right · B₁"],[6,"Move the reflected point 5 right · C₁"]],[[0,"Start"],[1,"Turn 90° clockwise about O · A₂"],[2,"Turn 90° clockwise about O · B₂"],[3,"Turn 90° clockwise about O · C₂"]]],
  "08cq32": [[[0,"Start"],[1,"Draw both levels"],[2,"Add I"],[3,"Add II"],[4,"Add III"],[5,"Add IV"]]],
  "09aq2": [[[0,"Start"],[1,"Mark the right angle"],[2,"Compare equal sectors"],[3,"Measure each"]],[[0,"Start"],[1,"Trace the expression"],[2,"Isolate the sector"]]],
  "09aq5": [[[0,"Start"],[1,"Trace the turn"],[3,"Compare the measures"]],[[0,"Start"],[1,"Trace the turn"],[3,"Compare the measures"]],[[0,"Start"],[1,"Trace the turn"],[3,"Compare the measures"]]],
  "09aq7": [[[0,"Start"],[1,"Match opposite sectors"],[3,"Compare the measures"]],[[0,"Start"],[1,"Match opposite sectors"],[3,"Compare the measures"]],[[0,"Start"],[1,"Match opposite sectors"],[3,"Compare the measures"]]],
  "09aq10": [[[0,"Start"],[1,"Complete the line"],[2,"Measure BOC"],[3,"Take one fifth"],[4,"Compare the remainder"]]],
  "09aq12": [[[0,"Start"],[1,"Compare both sweeps"],[2,"Mark COD"],[3,"Double the sector"],[4,"Fill the gap"]]],
  "09aq14": [[[0,"Start"],[1,"Trace both sweeps"],[2,"Mark the outside"],[3,"Isolate the overlap"]]],
  "09aq18": [[[0,"Start"],[1,"Transfer the opposite angle"],[2,"Mark the remainder"],[3,"Share it equally"]]],
  "09aq23": [[[0,"Start"],[1,"Mark the inside angle"],[3,"Bisect the outside"]]],
  "09aq27": [[[0,"Start"],[2,"Mark eleven shares"],[3,"Mark eight shares"],[4,"Remove the right angle"]]],
  "09aq28": [[[0,"Start"],[1,"Mark the square"],[2,"Split the angle"],[3,"Trace the opposite sectors"]]],
  "10cq14": [[[0,"Start"],[1,"Group the weekdays"]],[[0,"Start"],[1,"Separate the forms"]],[[0,"Start"],[1,"Highlight the second set"],[2,"Isolate the extra cost"]]],
  "10cq22": [[[0,"Start"],[1,"Open both brackets"],[2,"Cancel p pairs"],[3,"Cancel pt pairs"]]],
  "10cq29": [[[0,"Start"],[1,"Remove rotten stock"],[2,"Build the area grid"],[3,"Group the x terms"]],[[0,"Start"],[1,"Place the two rows"],[2,"Cancel matching squares"],[3,"Compare the x terms"],[4,"Compare constants"]],[[0,"Start"],[2,"Cross out rotten fruit"],[3,"Separate the batches"],[4,"Price the sale"],[5,"Show the purchase cost"]]],
};

const skin = `<style>
.s1w{color:#152f51;font:16px/1.42 system-ui,sans-serif;max-width:900px;margin:auto}
.s1w *{box-sizing:border-box}
.s1w h3{margin:0;font-size:clamp(19px,1.65vw,24px)}
.s1w .s1-top,.s1w .s1-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.s1w .s1-top {justify-content:space-between;margin:2px 0 11px}
.s1w button{background:white;color:#234374;cursor:pointer;border:1.3px solid #b6c7dd;border-radius:9px;font:600 15px/1.28 system-ui;min-height:40px;padding:7px 13px;box-shadow:none}
.s1w button:hover,.s1w button:focus-visible{border-color:#284db5;background:#e8efff}
.s1w button[aria-pressed=true]{background:#254bb5;color:#fff;border-color:#254bb5}
.s1w .s1-picture{position:relative;background:white;border:1px solid #d4def0;border-radius:13px;overflow:hidden}
.s1w .s1-fig{display:block;width:100%;max-height:48vh;user-select:none}
.s1w .s1-grid{max-height:55vh;touch-action:none;cursor:crosshair}
.s1w [data-hit],.s1w [data-measure]{cursor:pointer}
.s1w [data-hit]:hover,.s1w [data-measure]:hover{filter:drop-shadow(0 2px 3px #3448a870)}
.s1w .s1-choices{margin:12px 0 8px}
.s1w .s1-note{color:#354f70;min-height:1.45em;margin:6px 0;font-size:16px}
.s1w .s1-in{animation:s1-enter .28s ease both}
.s1w .s1-trace{stroke-dasharray:1;animation:s1-line .55s ease both}
.s1w .s1-read{display:flex;justify-content:center;gap:13px;padding:6px 12px 9px;min-height:42px;font-weight:600;font-size:17px}
@keyframes s1-enter{from{opacity:.12;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
@keyframes s1-line{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@media(max-width:650px){.s1w button{font-size:14px;min-height:37px;padding:7px 10px}.s1w .s1-grid{max-height:40vh}}
@media(prefers-reduced-motion:reduce){.s1w .s1-in,.s1w .s1-trace{animation:none}}
</style>`;

function guideGrid(fig,box,adjust){
 const n=Number(fig.dataset.range),unit=184/n;
 const track=document.createElementNS(fig.namespaceURI,'g');
 track.setAttribute('pointer-events','none');
 fig.append(track);
 const read=document.createElement('div');
 read.className='s1-read';box.append(read);
 let point;
 function show(x,y){
  const X=229+unit*x,Y=214-unit*y;
  point=[x,y];
  track.innerHTML=line([229,214],[X,214],blue,4)+line([X,214],[X,Y],orange,4)+
    line([229,Y],[X,Y],orange,2,'stroke-dasharray="4 5"')+
    '<circle cx="'+X+'" cy="'+Y+'" r="8" stroke="'+violet+'" stroke-width="3" fill="white" fill-opacity=".48"/>';
  read.innerHTML='<span style="color:'+blue+'">'+math('x='+x)+'</span><span style="color:'+orange+'">'+math('y='+y)+'</span><span>'+math('('+x+',\\,'+y+')')+'</span>';
 }
 function move(e){
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(fig.getScreenCTM().inverse());
  const limit=x=>Math.max(-n,Math.min(n,x));
  let x=limit(Math.round((p.x-229)/unit)),y=limit(Math.round((214-p.y)/unit));
  let nearest=13;
  for(const c of fig.querySelectorAll('circle:not([fill="transparent"])')){
   if(track.contains(c))continue;
   const {cx,cy}=c,dx=cx.baseVal.value,dy=cy.baseVal.value,d=Math.hypot(dx-p.x,dy-p.y);
   if(d<nearest){x=+((dx-229)/unit).toFixed(3);y=+((214-dy)/unit).toFixed(3);nearest=d}
  }
  show(x,y);
 }
 fig.tabIndex=0;
 fig.setAttribute('aria-label','Probe the grid with the pointer or arrow keys');
 fig.onpointerdown=e=>{if(e.isPrimary){fig.setPointerCapture(e.pointerId);move(e)}};
 fig.onpointermove=e=>{if(fig.hasPointerCapture(e.pointerId))move(e)};
 fig.onpointerup=e=>{if(point&&adjust)adjust(...point)};
 fig.onkeydown=e=>{
  const dir={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(!dir)return;
  e.preventDefault();e.stopPropagation();
  show(...dir.map((v,j)=>Math.max(-n,Math.min(n,(point?.[j]||0)+v))));
 };
 read.textContent=adjust?'Tap the upper or lower guide to move a vertex.':'Tap or drag on the grid to read both coordinates.';
}

function ruler(fig){
 const guide=document.createElementNS(fig.namespaceURI,'g');
 guide.setAttribute('pointer-events','none');
 fig.append(guide);
 let current;
 for(const r of fig.querySelectorAll('[data-measure]')){
  r.setAttribute('tabindex',0);r.setAttribute('role','button');
  r.setAttribute('aria-label','Align the ruler with '+r.dataset.measure);
  r.onclick=()=>{
   if(current===r){current=null;guide.replaceChildren();return}
   current=r;
   const x=r.x.baseVal.value+r.width.baseVal.value;
   guide.innerHTML=line([x,4],[x,232],ink,2.4,'class="s1-trace" pathLength="1"')+
    '<circle cx="'+x+'" cy="'+(r.y.baseVal.value+r.height.baseVal.value/2)+'" r="5" fill="'+ink+'" stroke="white" stroke-width="2"/>';
  };
 }
}
export function run(root,parts){
 if(!Array.isArray(parts))parts=[parts];
 const key=root.closest('[data-lesson]')?.dataset.lesson;
 const tabs=parts.map(()=>({index:0,chosen:[],vertices:[[3,8],[-3,8],[-4,-4],[4,-4]]}));
 let active=0;
 root.innerHTML=skin+'<div class="s1w"></div>';
 const el=root.lastElementChild, $=s=>el.querySelector(s);
 function options(items,on,attr){
  return items.map((v,j)=>'<button type="button" '+attr+'="'+j+'" aria-pressed="'+(j===on)+'">'+v+'</button>').join('');
 }
 function draw(move=false){
  const p=parts[active],state=tabs[active];
  const frames=scenes[key]?.[active]||[[0,'Start']];
  const i=frames[state.index][0];
  const labels=parts.length>1?parts.map((a,j)=>a.tab||'('+String.fromCharCode(97+j)+')'):[];
  const points=state.vertices;
  const log=['',...points.map(([x,y])=>'('+x+','+y+')')].slice(0,i);
  const body=p.paint(i,state.chosen,log);
  const fig=el.querySelector('.s1-fig');
  if(!fig||el.dataset.active!==String(active)){
   el.dataset.active=String(active);
   el.innerHTML='<div class="s1-top"><h3>'+p.title+'</h3><div class="s1-row">'+options(labels,active,'data-tab')+'</div></div>'+
    '<div class="s1-picture"></div><div class="s1-row s1-choices">'+options(frames.map(f=>f[1]),state.index,'data-scene')+'</div>'+
    '<p class="s1-note"></p>';
  }
  el.querySelectorAll('[data-scene]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===state.index)));
  const box=$('.s1-picture');
  box.innerHTML=body;
  const visual=$('.s1-fig');
  if(move&&!matchMedia('(prefers-reduced-motion: reduce)').matches)visual.animate([{opacity:.53},{opacity:1}],{duration:260});
  let cue='';
  if(visual.hasAttribute('data-range')){
   const adjust=key==='08cq32'&&i>=1?(x,y)=>{
    if(!x)return;
    const quadrant=y>=2?(x>0?0:1):(x>0?3:2);
    points[quadrant]=[Math.min(9,Math.max(-9,Math.round(x))),y>=2?8:-4];
    state.index=Math.max(state.index,quadrant+2);draw(true);
   }:null;
   guideGrid(visual,box,adjust);
   if(key==='08bq11')cue='Move each vertex three units left and two units down.';
  }else if(visual.querySelector('[data-measure]')){
   ruler(visual);cue='Tap a bar to line up its end with the other amounts. Tap again to remove the guide.';
   visual.querySelectorAll('text,line').forEach(e=>e.style.pointerEvents='none');
  }else if(key?.startsWith('09a')){
   cue='Tap any sector to colour it orange. Tap again to remove the colour.';
  }else if(key==='03bq21')cue=['Two paid cans earn one free can.','Five paid cans earn two free cans.','Every second can costs half price.'][active]+(i?'':' Tap a can to mark it.');
  else if(key==='03bq15')cue=i?'Orange marks the discount. Blue is the part still paid.':'Tap the blocks to mark the discount in tenths.';
  else if(key==='10cq29'&&active===2)cue='The purchase cost covers every mango, including the rotten ones.';
  else if(visual.querySelector('[data-hit]'))cue='Tap a piece to mark it for comparison. Tap again to release it.';
  else if(key?.startsWith('03')&&!['03cq14','03cq15'].includes(key))cue=p.given||'';
  $('.s1-note').innerHTML=typeset(cue);
 }
 el.onkeydown=e=>{
  if(e.target.closest('[data-hit],[data-measure]')&&['Enter',' '].includes(e.key)){
   e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  }
 };
 el.onclick=e=>{
  const btn=e.target.closest('button'),state=tabs[active];
  if(btn?.hasAttribute('data-tab')){active=+btn.dataset.tab;draw(true);return}
  if(btn?.hasAttribute('data-scene')){
   state.index=+btn.dataset.scene;state.chosen=[];draw(true);return;
  }
  const hit=e.target.closest('[data-hit]')?.dataset.hit;
  if(hit==null||e.target.closest('.s1-grid'))return;
  state.chosen=state.chosen.includes(hit)?state.chosen.filter(v=>v!==hit):[...state.chosen,hit];
  draw();
 };
 draw();
}
