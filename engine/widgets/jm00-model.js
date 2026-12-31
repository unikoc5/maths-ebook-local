// Small, independently resettable models for the opening chapter.
import {H,tex} from './kit.js';
const style=`
.j0{color:#193354;font:17px/1.45 system-ui;text-align:center}
.j0 h3{font-size:clamp(19px,2vw,25px);margin:8px auto}
.j0 p{margin:10px auto;max-width:62ch}
.j0-board{padding:clamp(8px,1.5vw,20px);background:#fff;border:1px solid #ccd8ea;border-radius:14px;margin:12px auto}
.j0-row{display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap;margin:9px 0}
.j0 button{font:600 16px/1.3 system-ui;color:#203a67;background:white;border:1px solid #a3b7d5;border-radius:9px;min-width:39px;min-height:42px;padding:8px 11px;cursor:pointer;box-shadow:none}
.j0 button:hover{border-color:#2446b8}
.j0 button[aria-pressed=true]{color:white;background:#2449b5;border-color:#2449b5}
.j0 button:disabled{opacity:.42;cursor:default}
.j0 .j0-unit{display:inline-grid;place-content:center;box-sizing:border-box;border:1.5px solid #a5b8de;border-radius:7px;background:#edf3ff;color:#19439f;min-width:35px;min-height:40px;font:650 21px system-ui;padding:4px 8px}
.j0 .hot{background:#fff0d7;border-color:#d8792e;color:#9c3500}
.j0 .off{color:#596a84;background:#f4f6fa;border-color:#d6deec}
.j0 .j0-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;margin:14px auto}
.j0 .j0-group{display:flex;align-items:center;padding:5px;gap:4px;background:#e2eaff;border-radius:6px}
.j0 .j0-dot{display:block;width:12px;height:15px;background:#3154ba;border-radius:3px}
.j0 .rest{background:#ffead0}.j0 .rest .j0-dot{background:#c5540b}
.j0 .j0-read{font-size:clamp(18px,2vw,25px);padding:10px 0}
.j0 .j0-line{height:13px;border-radius:6px;background:#3154ba;transition:width .28s ease}
.j0 .j0-track{width:100%;background:#edf2fa;border-radius:6px;margin:6px auto 12px}
.j0 .j0-muted{font-size:15px;color:#485e80}
.j0 .j0-matrix{display:grid;gap:6px;align-items:center;justify-content:center;margin:15px auto}
.j0 .j0-matrix .j0-unit{min-width:0}
@media(max-width:540px){.j0{font-size:15px}.j0 .j0-row{gap:4px}.j0 button{min-width:30px;padding:6px 8px;font-size:15px}.j0 .j0-unit{min-width:28px;font-size:18px;padding:4px}.j0 .j0-dot{width:8px}}
`;
export const range=n=>Array.from({length:n},(_,j)=>j);
export const box=(cls,...kids)=>H('div',{class:cls},kids);
export const row=(...kids)=>box('j0-row',...kids);
export const unit=(value,tone='')=>H('span',{class:'j0-unit '+tone},[value]);
export const note=text=>H('p',{class:'j0-muted'},[text]);
export const formula=s=>box('j0-read',tex(s));
export function button(text,act,on,disabled=false){
 const b=H('button',{type:'button'},[text]);
 if(on!==undefined)b.setAttribute('aria-pressed',String(on));
 b.disabled=disabled;b.onclick=act;return b;
}
export const tabs=(names,i,select)=>row(...names.map((name,k)=>button(name,()=>select(k),k===i)));
export function groups(n,size){
 const bar=box('j0-bar');
 for(let j=0;j<n;j+=size){
  const m=Math.min(size,n-j);
  bar.append(box('j0-group'+(m<size?' rest':''),...range(m).map(()=>box('j0-dot'))));
 }
 return bar;
}
export function model(title,instruction,paint){
 const root=box('j0',H('style',{},[style]),H('h3',{},[title]),H('p',{},[instruction]));
 const display=box('j0-display');root.append(display);
 function draw(){
  const before=[...display.querySelectorAll('button')].indexOf(document.activeElement);
  display.replaceChildren(...paint(draw));
  if(before>=0)display.querySelectorAll('button')[before]?.focus({preventScroll:true});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
   display.querySelectorAll('.j0-board').forEach(b=>b.animate([{opacity:.6},{opacity:1}],{duration:180}));
 }
 draw();return root;
}
