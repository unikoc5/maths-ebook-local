// Staged investigations for the S1 books. Each step requests a mathematical
// decision. No timer, random answer bank or pixel-perfect dragging.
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
const css = '<style>'+
'.s1w{color:#182f52;font:16px/1.42 system-ui,sans-serif;text-align:left;margin:auto;max-width:750px;--accent:#394abe}.s1w *{box-sizing:border-box}.s1w .katex{font-size:1.12em}'+
'.s1w .s1-top,.s1w .s1-row,.s1w .s1-inputs{display:flex;align-items:center;gap:7px;flex-wrap:wrap}.s1w .s1-top{justify-content:space-between;margin-bottom:8px}.s1w h3{font-size:clamp(17px,2vw,21px);margin:0;line-height:1.15}.s1w .s1-given{margin:4px 0 10px}'+
'.s1w button,.s1w input{cursor:pointer;background:white;border:1.5px solid #b0c1d5;color:#182f52;border-radius:9px;padding:7px 13px;font:600 16px/1.2 system-ui;min-height:40px;box-shadow:none}.s1w input{cursor:text;width:6.5em;text-align:center;font-size:18px}.s1w button:hover,.s1w button:focus-visible{background:#eef2ff;border-color:var(--accent)}.s1w button[aria-pressed=true],.s1w button.primary{background:var(--accent);color:white;border-color:var(--accent)}.s1w button:disabled{opacity:.4;cursor:default}.s1w .s1-nav button{font-size:14px;min-height:34px;padding:6px 11px}'+
'.s1w .s1-picture{border:1px solid #cad6eb;border-radius:14px;background:linear-gradient(135deg,#fbfcff,#f1f5fe);padding:4px;position:relative}.s1w .s1-fig{display:block;width:100%;max-height:clamp(225px,37vh,410px);user-select:none}.s1w .s1-grid{max-height:clamp(270px,44vh,510px)}.s1w [data-hit]{cursor:pointer;touch-action:manipulation}.s1w [data-hit]:hover,.s1w [data-hit]:focus-visible{filter:drop-shadow(0 1px 3px #5865b482)}'+
'.s1w .s1-instruction{font-weight:650;font-size:17px;margin:10px 0 8px}.s1w .s1-count{color:var(--accent);font-size:14px;margin-right:9px;white-space:nowrap}.s1w .s1-feedback{color:#90400c;margin-top:6px;font-size:15px}.s1w .s1-log{display:grid;gap:4px;margin-top:9px}.s1w .s1-note{padding:7px 10px;background:#f3f5fb;border-left:3px solid #cfd5eb;border-radius:0 7px 7px 0;overflow-wrap:anywhere}.s1w .s1-note:last-child{border-color:#394abe;background:#ecf0ff}.s1w .s1-note .katex{white-space:normal}'+
'.s1w .s1-in{animation:s1-enter .36s ease both}.s1w .s1-trace{stroke-dasharray:1;animation:s1-line .63s ease both}@keyframes s1-enter{from{opacity:.1;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}@keyframes s1-line{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}'+
'@media(max-width:540px){.s1w{font-size:15px}.s1w .s1-inputs{gap:4px}.s1w input{width:4.8em}.s1w button{padding:6px 10px}.s1w .s1-note .katex{font-size:1em}}@media(prefers-reduced-motion:reduce){.s1w .s1-in,.s1w .s1-trace{animation:none}}</style>';
const button=(k,t,c='')=>'<button type="button" data-do="'+k+'" class="'+c+'">'+typeset(t)+'</button>';
const parse=s=>s.trim().replace(/[−–]/g,'-').replace(/°|%/g,'');
const same=(a,b)=>a===b||(/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(a)&&Number(a)===Number(b));
export function run(root,parts){
 if(!Array.isArray(parts))parts=[parts];
 const state=parts.map(()=>({i:0,history:[],chosen:[]}));
 let index=0;
 root.innerHTML=css+'<div class="s1w"></div>';
 const el=root.lastElementChild, $=s=>el.querySelector(s);
 function render(focusNext=false){
  const {title,given,steps,paint,summary}=parts[index],s=state[index],i=s.i,t=steps[i];
  const tabs=parts.length>1?parts.map((p,k)=>'<button type="button" data-do="tab'+k+'" aria-pressed="'+(index===k)+'">'+(p.tab||'('+String.fromCharCode(97+k)+')')+'</button>').join(''):'';
  el.innerHTML='<div class="s1-top"><h3>'+title+'</h3><div class="s1-row s1-nav">'+tabs+button('undo','Back')+button('reset','Reset')+'</div></div>'+
   (given?'<div class="s1-given">'+typeset(given)+'</div>':'')+'<div class="s1-picture"></div>'+
   '<div class="s1-instruction" aria-live="polite"><span class="s1-count">'+(t?(i+1)+' / '+steps.length:'✓')+'</span>'+typeset(t?t.ask:summary)+'</div>'+
   '<form class="s1-row" autocomplete="off"></form><div class="s1-feedback" role="status"></div>'+
   '<div class="s1-log">'+s.history.map((entry,j)=>'<div class="s1-note '+(j===i-1?'s1-in':'')+'">'+typeset(entry)+'</div>').join('')+'</div>';
  $('[data-do=undo]').disabled=!i;
  const form=$('form');
  if(t){
   if(t.choices)form.innerHTML=t.choices.map((c,k)=>button('pick'+k,c)).join('');
   else if(t.onDiagram)form.innerHTML='<span class="s1-count">'+(t.answer.includes(',')?'Select '+t.answer.split(',').length+' on the diagram':'Tap the diagram')+'</span>';
   else {
    const xy=t.answer.includes(',');
    const field=name=>'<input inputmode="text" spellcheck="false" aria-label="'+name+'" placeholder="'+name+'" required>';
    form.innerHTML='<div class="s1-inputs">'+(t.prefix?typeset(t.prefix):'')+(xy?'( '+field('x')+' , '+field('y')+' )':field(t.placeholder||'Value'))+(t.unit?typeset(t.unit):'')+'</div><button class="primary" type="submit">Check</button>';
   }
   form.innerHTML+=button('hint','Hint');
  }else if(index+1<parts.length)form.innerHTML=button('tab'+(index+1),'Next part','primary');
  else form.innerHTML=button('reset','Try again');
  const draw=()=>{$('.s1-picture').innerHTML=paint(i,s.chosen,s.history)};
  draw();
  if(focusNext&&document.activeElement===document.body&&matchMedia('(pointer:fine)').matches){
   $('input')?.focus({preventScroll:true});
  }
  const feedback=text=>$('.s1-feedback').innerHTML=typeset(text);
  function submit(v){
   const valid=t.accept?t.accept(v):same(v,t.answer);
   if(!valid){feedback((t.why?.[v]||t.hint));$('input')?.select();return}
   s.history.push(typeof t.work==='function'?t.work(v):t.work);
   s.i++;s.chosen=[];render(true);
  }
  form.onsubmit=e=>{
   e.preventDefault();const inputs=[...form.querySelectorAll('input')];
   if(!inputs.length)return;
   const values=inputs.map(a=>parse(a.value)),expected=t.answer.split(',');
   if(!t.accept&&values.length===2){
    const matches=values.map((v,k)=>same(v,expected[k]));
    if(!matches.every(Boolean)){feedback((matches[0]?'The horizontal position is right. Check the height. ':matches[1]?'The height is right. Check the horizontal position. ':'')+t.hint);inputs[matches[0]?1:0].select();return}
    submit(t.answer);
   }else submit(values.join(','));
  };
  el.onkeydown=e=>{if(e.target.closest('[data-hit]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
  el.onclick=e=>{
   const action=e.target.closest('[data-do]')?.dataset.do;
   if(action==='reset'){state[index]={i:0,history:[],chosen:[]};render()}
   else if(action==='undo'&&i){s.i--;s.history.pop();s.chosen=[];render()}
   else if(action?.startsWith('tab')){index=Number(action.slice(3));render()}
   else if(action==='hint')feedback(t.hint);
   else if(action?.startsWith('pick'))submit(t.choices[Number(action.slice(4))]);
   else if(t?.onDiagram){
    const hit=e.target.closest('[data-hit]')?.dataset.hit;
    if(!hit)return;
    const goals=t.answer.split(',');
    if(!goals.includes(hit)){feedback(t.hint);return}
    if(s.chosen.includes(hit)){s.chosen=s.chosen.filter(k=>k!==hit);feedback(t.ask);draw();return}
    s.chosen.push(hit);
    if(s.chosen.length===goals.length)submit(t.answer);
    else{feedback('That fits. Find '+(goals.length-s.chosen.length)+' more.');draw()}
   }
  };
 }
 render();
}
