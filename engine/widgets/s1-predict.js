import {S, T} from './kit.js';
import {calcCard} from './angles.js';

// The same SVG is redrawn while dragging. Keep the teacher's choice on
// that drawing, without carrying it to a different question or subpart.
const open = new WeakSet();
export function predict(svg, cue, options) {
  const {x=428, y=14, w=238, h=288} = options;
  const content = calcCard(svg, options);
  const control = S('g', {role:'button', tabindex:0, cursor:'pointer'}, svg);
  const front = S('g', {}, control);
  const middle = x + w/2;
  S('rect',{x,y,width:w,height:h,rx:12,fill:'#fff',stroke:'#cad6e8','stroke-width':1.4},front);
  const text = (x,y,t,size,c) => T(front,x,y,t,{'text-anchor':'middle','font-size':size,'font-weight':650,fill:c});
  text(middle,y+34,'PREDICT',12.5,'#4858a9');
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = '650 16px system-ui';
  let lines=[''];
  for(const word of cue.split(' ')){
    const i=lines.length-1, more=(lines[i]+' '+word).trim();
    if(ctx.measureText(more).width>w-32 && lines[i])lines.push(word);
    else lines[i]=more;
  }
  const spacing=Math.min(22,(h-118)/lines.length);
  lines.forEach((s,i)=>text(middle,y+h/2-5+(i-(lines.length-1)/2)*spacing,s,Math.min(16,spacing*.8),'#142e4c'));
  S('rect',{x:middle-86,y:y+h-64,width:172,height:42,rx:8,fill:'#304994'},front);
  text(middle,y+h-37,'Show working',15,'#fff');
  const back = S('g',{},control);
  S('rect',{x,y,width:w,height:h,rx:12,fill:'transparent'},back);
  T(back,x+w-15,y+21,'−',{'font-size':17,'font-weight':700,fill:'#344fa0','text-anchor':'middle','dominant-baseline':'central'});
  const update=()=>{
    const on=open.has(svg);
    front.style.display=on?'none':'';
    back.style.display=on?'':'none';
    content.style.display=on?'':'none';
    control.setAttribute('aria-expanded',String(on));
    control.setAttribute('aria-label',on?'Hide working':cue+' Show working');
  };
  const toggle=e=>{
    e.stopPropagation();
    if(open.has(svg))open.delete(svg);else open.add(svg);
    update();
    const visible=open.has(svg)?content:front;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      visible.animate?.([{opacity:.25},{opacity:1}],{duration:180});
  };
  control.addEventListener('click',toggle);
  control.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(e)}
  });
  update();
  return content;
}

export function workingPanel(card, cue){
  const panel=document.createElement('div');
  panel.className=card.className;
  const prompt=document.createElement('div');
  prompt.style.cssText='margin:auto;padding:18px 12px;text-align:center;font:600 16px/1.45 system-ui;color:#162e52';
  prompt.textContent=cue;
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.style.cssText='font:650 15px system-ui;background:#304994;color:white;padding:10px 16px;border:0;border-radius:8px;margin:10px auto;cursor:pointer';
  card.style.cssText='flex:auto;border:0;display:none';
  panel.append(prompt,card,toggle);
  function show(on){
    toggle.textContent=on?'Hide working':'Show working';
    toggle.setAttribute('aria-expanded',String(on));
    prompt.hidden=on;
    card.style.display=on?'flex':'none';
    if(on&&!matchMedia('(prefers-reduced-motion: reduce)').matches)card.animate?.([{opacity:.3},{opacity:1}],{duration:180});
  }
  toggle.onclick=()=>show(prompt.hidden===false);
  show(false);
  return panel;
}
