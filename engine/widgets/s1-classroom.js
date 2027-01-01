import { questions } from './s1-questions.js';

// Use the same printed question as the page below the drawer. The two panes
// scroll independently so changing a model never scrolls the question away.
const css = `
#graphic.s1-class {inset:0;width:100%;height:100%;max-width:none;z-index:110;border:none;border-radius:0;background:#fff;color:#192f51;box-shadow:none}
#graphic.s1-class header {padding:8px 18px;background:#142e50;color:white;min-height:50px}
#graphic.s1-class header strong{margin-right:auto}
#graphic.s1-class header [data-reset]{background:#243f64;border-color:#557299;color:#fff}
#graphic.s1-class #graphic-title {font-size:clamp(16px,1.65vw,22px);letter-spacing:.015em}
#graphic.s1-class header button,.s1-tools button {border:1px solid #b8c8dc;background:white;color:#1f365e;border-radius:8px;font:600 15px/1.2 system-ui;min-height:37px;padding:7px 12px;box-shadow:none;cursor:pointer}
.s1-tools button:hover,.s1-tools button:focus-visible {background:#edf2ff}
.s1-tools button[aria-pressed=true] {background:#2949ae;color:white;border-color:#2949ae}
#graphic.s1-class #graphic-body {padding:0;display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);grid-template-rows:minmax(0,1fr);min-height:0;overflow:hidden;touch-action:auto}
#graphic.s1-class #graphic-body.s1-wide {grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
#graphic.s1-class .s1-sheet,#graphic.s1-class .s1-live {min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;position:relative}
#graphic.s1-class .s1-sheet {background:white;border:solid #d6dfed;border-width:0 1px 0 0}
.s1-tools {display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:flex-end;position:sticky;top:0;padding:9px 14px;background:inherit;z-index:3}
.s1-tools strong{margin-right:auto;color:#415474;font:700 13px/1.3 system-ui;letter-spacing:.11em;text-transform:uppercase}
.s1-print {position:relative;width:min(96%,var(--print-width));margin:clamp(10px,4vh,64px) auto 18px;cursor:crosshair;touch-action:none}
.s1-fragment {position:relative;overflow:hidden;background:white}
.s1-fragment+.s1-fragment {margin-top:1.4%}
.s1-fragment img {position:absolute;pointer-events:none;max-width:none;max-height:none;height:auto}
.s1-print mark {position:absolute;pointer-events:none;box-sizing:border-box;background:#ffbd3266;border:2px solid #c34903;border-radius:5px;mix-blend-mode:multiply}
.s1-details {margin:12px auto 18px;max-width:93%;text-align:center;font-size:14px;color:#536582}
.s1-live {background:#f4f7fd}
.s1-model {width:min(96%,900px);margin:14px auto 16px;color:#182f52}
.s1-model .g-q {background:none;padding:1px 0 6px;border:0;box-shadow:none;margin:0}
.s1-model .g-q p,.s1-model .g-q li,.s1-model .g-q .katex {color:#1a3258;font-size:clamp(16px,1.25vw,20px);line-height:1.4}
.s1-model .g-q ul{margin-top:4px}
.s1-model .g-svg:not(.x2-svg) {max-height:54vh}
.s1-model button {touch-action:manipulation}
.s1-model input[type=range] {cursor:pointer;touch-action:pan-y}
.s1-model .g-story-tools button {min-height:38px;font-size:15px}
.s1-model [class^=jm10][class$="-board"] {flex-basis:100%;min-height:244px}
.s1-model [class^=jm10][class$="-stage"] .g-svg {flex-basis:auto}
.s1-model [class^=jm10][class$="-chip"] {min-height:40px}
.s1-wide .s1-sheet {display:flex;align-items:center;max-height:29vh;border-width:0 0 1px!important}
.s1-wide .s1-sheet .s1-tools{flex-direction:column;align-items:stretch;min-width:118px;gap:5px;position:static;padding:8px 12px}
.s1-wide .s1-sheet .s1-tools strong {display:none}
.s1-wide .s1-details {display:none}
.s1-wide .s1-print {width:min(calc(100% - 148px),var(--print-width),var(--wide-limit));margin:10px auto}
.s1-wide .s1-model {width:min(95%,1000px)}
.s1-wide .s1-model .g-svg:not(.x2-svg){max-height:40vh}
#graphic.s1-class #graphic-body.s1-zoom {display:block}
.s1-zoom .s1-sheet {height:100%;max-height:none;display:block}
.s1-zoom .s1-sheet .s1-tools {flex-direction:row;position:sticky}
.s1-zoom .s1-print {width:min(95%,var(--zoom-width));margin:18px auto}
.s1-zoom .s1-live {display:none}
.s1-class .s1-model .x2-banner.done:not(:has(button,input)),.s1-class .s1-model .x2-banner .ans-pill,.s1-class .s1-model .x2-banner.done .chain {display:none}
.s1-class .s1-model .x2-banner {box-shadow:none}
.s1-class .s1-model .x2-svg {max-height:42vh}
.s1-class .s1-model .s1-note:empty {display:none}
.s1-wide .s1-model .s1-fig {max-height:39vh}
.s1-class .s1-model .x2-stage {gap:7px}
.s1-class .s1-model .x2-canvas {padding:6px}
.s1-class .s1-model .x2-btn {min-height:36px}
.s1-class .s1-model .s1-choices {margin:9px 0}
.s1-class .s1-model .g-svg {box-shadow:none}
.s1-model .s1-grid [data-hit]{pointer-events:none}
@media(max-width:940px) {
 #graphic.s1-class #graphic-body {grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
 #graphic.s1-class #graphic-body:not(.s1-zoom) .s1-sheet {display:block;max-height:32vh;border-width:0 0 1px}
 .s1-sheet .s1-tools,.s1-wide .s1-sheet .s1-tools {position:sticky;flex-direction:row;padding:5px 10px}
 .s1-details{display:none}
 .s1-sheet .s1-print {width:min(96%,var(--print-width));margin:4px auto 10px}
 .s1-live .s1-tools {padding:6px 10px}
 .s1-tools button {font-size:14px;min-height:34px;padding:5px 9px}
 .s1-model .g-svg:not(.x2-svg){max-height:40vh}
}
@media(max-width:540px), (min-width:941px) and (max-width:1080px) {
 #graphic.s1-class .s1-model .g-slider {display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;grid-template-rows:auto auto;gap:3px 7px;width:100%;min-width:0;box-sizing:border-box}
 #graphic.s1-class .s1-model .g-slider .g-lab {grid-area:1/1/2/3;width:auto;min-width:0;font-size:14px}
 #graphic.s1-class .s1-model .g-slider output {grid-area:1/3/2/5;max-width:110px;overflow-wrap:anywhere;font-size:14px}
 #graphic.s1-class .s1-model .g-slider input {grid-area:2/2/3/3;min-width:0;width:100%;margin:0}
 #graphic.s1-class .s1-model .g-slider button {grid-row:2}
}
@media(max-width:430px),(max-height:570px) {
 .s1-tools strong{font-size:11px}.s1-tools button{font-size:13px}
 #graphic.s1-class header{padding:4px 12px;min-height:40px}
 #graphic.s1-class header button{padding:6px 8px;font-size:13px}
 .s1-sheet .s1-tools strong{display:none}
}
@media(max-height:540px) and (min-width:600px) {
 #graphic.s1-class #graphic-body:not(.s1-zoom) {grid-template-columns:38% 62%;grid-template-rows:minmax(0,1fr)}
 #graphic.s1-class #graphic-body:not(.s1-zoom) .s1-sheet{display:block;max-height:none}
 .s1-wide .s1-sheet .s1-tools{flex-direction:row;flex-wrap:wrap;position:sticky}
 .s1-wide .s1-sheet .s1-print{width:95%}
}
`;

export function mountPaper(paper, rects, image, description) {
  const width = Math.max(...rects.map(([,l,,r]) => r-l));
  const height = rects.reduce((a,[,,t,,b]) => a+b-t, 0) + (rects.length-1)*width*.014;
  paper.style.setProperty('--print-width', width*2.12+'px');
  paper.style.setProperty('--zoom-width', width*3.7+'px');
  paper.style.setProperty('--wide-limit', 23*width/height+'vh');
  for (const [n,l,t,r,b] of rects) {
    const crop=document.createElement('div'), img=new Image();
    crop.className='s1-fragment';
    crop.style.width=100*(r-l)/width+'%';
    crop.style.aspectRatio=(r-l)+'/'+(b-t);
    if(rects.length>1) crop.style.marginLeft='auto', crop.style.marginRight='auto';
    img.src=image(n);
    img.alt=description+' · page '+n;
    img.draggable=false;
    img.style.cssText='width:'+59500/(r-l)+'%;left:'+(-100*l/(r-l))+'%;top:'+(-100*t/(b-t))+'%';
    crop.append(img); paper.append(crop);
  }
  // The focus box follows the print at any zoom, even on a rotated tablet.
  let start,mark;
  function point(e){
    const r=paper.getBoundingClientRect(),scale=(n,d)=>Math.min(100,Math.max(0,n*100/d));
    return [scale(e.clientX-r.left,r.width),scale(e.clientY-r.top,r.height)];
  }
  paper.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    paper.setPointerCapture(e.pointerId);
    start=point(e);mark=document.createElement('mark');paper.append(mark);
  };
  paper.onpointermove=e=>{
    if(!start||!paper.hasPointerCapture(e.pointerId))return;
    const [x,y]=point(e),[a,b]=start;
    mark.style.cssText='left:'+Math.min(x,a)+'%;top:'+Math.min(y,b)+'%;width:'+Math.abs(x-a)+'%;height:'+Math.abs(y-b)+'%';
  };
  paper.onlostpointercapture=()=>{
    if(mark&&(mark.offsetWidth<7||mark.offsetHeight<5))mark.remove();
    start=mark=null;
  };
  return width/height;
}

const sessions=new WeakMap();
export function mountClassroom(book,id,root,part,widgets,image,source=questions,heading="") {
  sessions.get(root)?.();
  const rects=source[book]?.[id], drawer=root.closest('#graphic');
  if (!rects?.length || !drawer) return false;
  drawer.classList.add('s1-class');
  const name=book.toUpperCase()+'  ·  '+id.toUpperCase();
  drawer.querySelector('#graphic-title').textContent=name;
  root.innerHTML='<style>'+css+'</style>'+
    '<section class="s1-sheet"><div class="s1-tools"><strong>Question</strong><button type="button" data-clear title="Clear the highlights">Clear marks</button><button type="button" aria-pressed="false" data-zoom>Enlarge</button></div>'+
    '<div class="s1-print" title="Drag over any detail to highlight it"></div><p class="s1-details">Drag over the question to highlight a number or a diagram.</p></section>'+
    '<section class="s1-live" aria-label="Demonstration"><div class="s1-mount"></div></section>';
  const paper=root.querySelector('.s1-print'), zoom=root.querySelector('[data-zoom]'), live=root.querySelector('.s1-live');
  if(heading){
    const title=document.createElement('strong');title.textContent=heading;
    title.style.cssText="display:block;text-align:center;margin:4px 0;font:600 16px/1.35 system-ui";
    paper.before(title);
    const wrap=document.createElement('div');wrap.className='stem';
    title.before(wrap);wrap.append(title,paper);
  }
  const resetButton=document.createElement('button');
  resetButton.type='button';resetButton.dataset.reset='';resetButton.textContent='Reset model';
  drawer.querySelector('header').insertBefore(resetButton,drawer.querySelector('#graphic-close'));
  const aspect=mountPaper(paper,rects,image,name);
  root.classList.toggle('s1-wide',aspect>=4.7||(rects[0][3]-rects[0][1]<255&&aspect>2.15));
  zoom.onclick=()=>{
    const expanded=root.classList.toggle('s1-zoom');
    zoom.textContent=expanded?'Back to model':'Enlarge';
    zoom.setAttribute('aria-pressed',String(expanded));
  };
  root.querySelector('[data-clear]').onclick=()=>paper.querySelectorAll('mark').forEach(m=>m.remove());
  let cleanup;
  function stopPlaying(){
    for(const button of live.querySelectorAll('button.g-play')){
      if(button.textContent.includes('❚'))button.click();
    }
  }
  function reset(){
    stopPlaying();
    if(typeof cleanup==='function')cleanup();
    const model=document.createElement('div');
    model.className='s1-model'; model.dataset.lesson=book.slice(2)+id;
    if(source!==questions)model.classList.add('upper-model');
    live.lastElementChild.replaceWith(model);
    cleanup=widgets.mountGraphic(id,model,part);
    live.scrollTop=0;
  }
  const watcher=new MutationObserver(()=>{
    if(drawer.getAttribute('aria-hidden')==='true')dispose();
  });
  function dispose(){
    watcher.disconnect();resetButton.remove();stopPlaying();
    if(typeof cleanup==='function')cleanup();
    sessions.delete(root);root.replaceChildren();root.classList.remove('s1-wide','s1-zoom');
  }
  sessions.set(root,dispose);
  watcher.observe(drawer,{attributes:true,attributeFilter:['aria-hidden']});
  resetButton.onclick=reset;
  reset();
  return true;
}
