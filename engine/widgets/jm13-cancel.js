import {createBoard,splits,apart,before,cue} from './jm13-factors.js';

const tex=s=>window.katex.renderToString(s,{throwOnError:true,strict:false});
const factor=v=>v==='-1'?'(-1)':!v.startsWith('(')&&/[+-]/.test(v)?'('+v+')':v;
const product=vs=>vs.map(factor).join('\\cdot ')||'1';
const frac=(a,b)=>b==='1'?a:'\\dfrac{'+a+'}{'+b+'}';
const atoms=v=>splits(v)[0]?.flatMap(atoms)??[v];
const common=(a,b)=>a.some(v=>b.includes(v));
const btn=(cmd,label,cls='')=>'<button type="button" class="'+cls+'" data-ac="'+cmd+'">'+label+'</button>';
const address=p=>p.join(':');

// A tile stays on its original bar, even when cancelled across two fractions.
function tiles(groups){
 return groups.flatMap((f,j)=>f.rows.flatMap((row,r)=>row.map((t,i)=>({v:t.v,at:[j,r,i],r,cut:t.cut})).filter(t=>!t.cut)));
}
function pack(vs){
 let coefficient=1;
 const powers=new Map();
 for(const v of vs){
  if(/^-?\d+$/.test(v)){coefficient*=Number(v);continue}
  const m=v.match(/^([a-z]|\(.+\))\^(\d)$/);
  const base=m?m[1].replace(/^\((.*)\)$/,'$1'):v;
  powers.set(base,(powers.get(base)||0)+(m?Number(m[2]):1));
 }
 return [coefficient,[...powers].sort(([a],[b])=>a.length-b.length||(a.length===1?a.localeCompare(b):0)).map(([v,n])=>factor(v)+(n===1?'':'^{'+n+'}')).join('')]
}
function collected(ts){
 // Factor remaining sums and collect signs before combining repeated brackets.
 ts=ts.flatMap(t=>atoms(t.v).map(v=>({...t,v})));
 const [[a,x],[b,y]]=[0,1].map(r=>pack(ts.filter(t=>t.r===r).map(t=>t.v)));
 const write=(n,v)=>Math.abs(n)===1&&v?v.replace(/^\(([^()]+)\)$/,'$1'):Math.abs(n)+v;
 return (a*b<0?'-':'')+frac(a*b<0&&Math.abs(b)===1&&!y&&Math.abs(a)===1&&x?x:write(a,x),write(b,y))
}
function nextAction(ts){
 const top=ts.filter(t=>!t.r),bottom=ts.filter(t=>t.r);
 for(const a of top)for(const b of bottom)if(a.v===b.v)return [a,b];
 for(const a of top)for(const b of bottom)if(common(atoms(a.v),atoms(b.v)))return [splits(a.v).length?a:b];
 return []
}
const sign=v=>v==='-1'?1:0;
function combineSigns(ts){
 const n=ts.reduce((s,t)=>s+sign(t.v),0);
 return n>=2?tex('(-1)^{'+n+'}='+(n%2?'-1':'1')):''
}

export function cancelLab(key,root,lcd){
 if(!document.getElementById('ac13-style')){
  const link=document.createElement('link');link.id='ac13-style';link.rel='stylesheet';
  link.href=new URL('./jm13-cancel.css',import.meta.url);document.head.append(link);
 }
 const groups=createBoard(key);
 for(const f of groups)f.rows=f.rows.map(row=>row.map(v=>({v})));
 const [left,right]=apart[key]||['',''];
 const prep=before[key],history=[];
 let state={groups,opened:!prep,log:[],packed:false},chosen=null,menu=false,hint=[],message='',busy=false,showLCD=!!lcd;
 const board=document.createElement('section');
 board.className='ac13';board.setAttribute('aria-label','Factor workshop');root.replaceChildren(board);
 const clear=()=>{chosen=null;menu=false;hint=[];message=''};
 const remember=()=>{history.push(structuredClone(state));clear()};
 const get=([j,r,i])=>state.groups[j].rows[r][i];
 const record=(label,eq)=>state.log.push([label,eq]);
 const free=()=>tiles(state.groups);
 function printGroup(f){
  return frac(...f.rows.map(row=>product(row.filter(t=>!t.cut).map(t=>t.v))))
 }
 function draw(){
  const ts=free(),div=state.groups.findIndex(f=>f.division),locked=div!==-1;
  const plan=nextAction(ts),done=!locked&&!plan.length;
  const focus=chosen&&get(chosen),opts=focus?splits(focus.v):[];
  const topbar='<div class="ac-head"><h2>Factor workshop</h2><div>'+
   (lcd?btn('switch',showLCD?'Reduce the fraction':'Common denominator'):'')+
   (!showLCD&&state.opened&&!state.packed&&!done&&!locked?btn('hint','Show a move'):'')+
   (!showLCD&&history.length?btn('undo','↶ Undo'):'')+'</div></div>';
  if(showLCD){board.innerHTML=topbar;board.append(lcd);return}
  function line(row,j,r){
   const live=row.filter(t=>!t.cut);
   return '<div class="ac-line">'+row.map(({v,cut},i)=>{
    const id=address([j,r,i]),active=chosen&&address(chosen)===id;
    const hinted=hint.includes(id),split=splits(v).length;
    const name=row.length>1?factor(v):v;
    const inner=tex(name);
    if(cut)return '<span class="ac-block cut" title="Cancelled">'+inner+'</span>';
    return '<button class="ac-block'+(hinted?' hinted':'')+'" data-ac="tile:'+id+'" aria-pressed="'+!!active+'" aria-label="'+(r?'Denominator ':'Numerator ')+v+(split?', tap again to split':'')+'" '+(locked?'disabled':'')+'>'+inner+(split&&!locked?'<i aria-hidden="true"></i>':'')+'</button>'
   }).join('<span class="ac-times">·</span>')+(!live.length?'<b class="ac-one">'+tex('1')+'</b>':'')+'</div>'
  }
  const groups=state.groups.map((f,j)=>'<div class="ac-group">'+(j?'<span class="ac-op">'+(f.division?'÷':'×')+'</span>':'')+
    '<div class="ac-frac'+(j===div?' divisor':'')+'">'+line(f.rows[0],j,0)+line(f.rows[1],j,1)+'</div></div>').join('');
  let help=cue[key]||'Select a factor above and its equal below. Tap a marked block twice to choose a split.';
  let actions='';
  if(!state.opened){
   help=prep[0];actions=btn('open','Show the product','primary');
  }else if(locked){
   help='Turn over the outlined divisor. Keep every other fraction in place.';
   actions=btn('flip','Change ÷ to × and flip','primary');
  }else if(state.packed){
   help=apart[key]?'The separate term stays outside. Only factors in the product were cancelled.':'Each crossed pair was a non-zero factor divided by itself.';
   actions=btn('reopen','Show the factors');
  }else if(menu){
   const op=opts[0]?.length===1?'Reorder':opts[0]?.[0]==='-1'?'Reverse the difference':'Split';
   help=op==='Reorder'?'Swap the two addends. The sum stays the same.':op==='Reverse the difference'?'Keep the factor of −1 when you reverse the subtraction.':'Choose a product equal to the selected block.';
   actions=opts.map((v,i)=>btn('split:'+i,tex(product(v)),'option')).join('')+btn('back','Back');
  }else if(focus){
   const matches=ts.some(t=>t.r!==chosen[1]&&t.v===focus.v);
   help=matches?'Tap the same factor on the other side of the bar.':opts.length?'Tap this block again or use the button to see how it can change.':'No identical block is visible across the bar. Look for a factor you can split.';
   actions=(opts.length?btn('menu',opts[0].length===1?'Reorder terms':opts[0][0]==='-1'?'Factor out −1':'Split this block','primary'):'')+btn('back','Deselect');
  }else if(done){
   help='No common factor remains. Collect the uncrossed blocks.';actions=btn('pack','Collect remaining factors','primary');
  }else if(state.log.length){
   help=plan.length===2?'Select equal factors on opposite sides of the bar.':'The common factor is inside a block. Tap a marked block twice to split it.';
  }
  const eq=collected(ts);
  const result=state.packed?'<div class="ac-result">'+combineSigns(ts)+tex(left+(left.endsWith('-')?'\\left('+eq+'\\right)':eq)+right)+'</div>':'';
  const work=!state.opened?'<div class="ac-pre">'+tex(prep[1])+'</div>':'<div class="ac-board">'+
   (left?'<div class="ac-aside">'+tex(left)+'</div>':'')+'<div class="ac-product">'+groups+'</div>'+
   (right?'<div class="ac-aside">'+tex(right)+'</div>':'')+'</div>'+result;
  const log=state.log.map(([title,s])=>'<li><span>'+title+'</span>'+tex(s)+'</li>').reverse().join('');
  board.innerHTML=topbar+'<div class="ac-msg" aria-live="polite">'+(message||help)+'</div>'+
   work+'<div class="ac-actions">'+actions+'</div>'+
   (state.opened&&!locked&&!state.packed?'<div class="ac-key"><span></span> Tap twice to split or rewrite &nbsp; · &nbsp; Match across the bar to cancel</div>':'')+
   (log?'<ol aria-label="Working, latest first">'+log+'</ol>':'');
 }
 const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
 async function act(cmd){
  if(busy)return;
  const [op,...idx]=cmd.split(':'),p=idx.map(Number);
  message='';hint=[];
  if(op==='switch'){clear();showLCD=!showLCD}
  if(op==='undo'){clear();state=history.pop()}
  if(op==='back')clear();
  if(op==='open'){remember();state.opened=true;record('Prepare',prep[1])}
  if(op==='hint'){
   clear();const plan=nextAction(free());
   hint=plan.map(t=>address(t.at));
   message=hint.length===2?'These factors match. Tap one, then the other.':'Tap the outlined factor twice to expose a possible match.';
  }
  if(op==='menu')menu=true;
  if(op==='flip'){
   const f=state.groups.find(t=>t.division),a=printGroup(f);
   if(motion()){
    busy=true;
    const rows=[...board.querySelectorAll('.divisor .ac-line')];
    const centers=rows.map(el=>el.getBoundingClientRect().top+el.offsetHeight/2);
    await Promise.allSettled(rows.map((el,i)=>el.animate([{transform:'none'},{transform:'translateY('+(centers[1-i]-centers[i])+'px)'}],{duration:420,easing:'ease-in-out'}).finished));
    busy=false;
   }
   remember();f.rows.reverse();f.division=false;record('Reciprocal','\\div '+a+'\\quad\\longrightarrow\\quad\\times '+printGroup(f));
  }
  if(op==='split'){
   const [j,r,i]=chosen,v=get(chosen).v,parts=splits(v)[p[0]];
   remember();state.groups[j].rows[r].splice(i,1,...parts.map(v=>({v})));
   record(parts.length===1?'Reorder':parts[0]==='-1'?'Take out −1':'Split',v+'='+product(parts));
  }
  if(op==='tile'){
   const v=get(p).v;menu=false;
   if(chosen&&address(chosen)===address(p)){
    if(splits(v).length)menu=true;else clear()
   }else if(chosen&&chosen[1]!==p[1]){
    const u=get(chosen).v;
    if(u!==v){
     message=common(atoms(u),atoms(v))?'These blocks share a factor. Split or rewrite them until the whole blocks match.':
      'These whole factors differ. A term inside a sum cannot be cancelled on its own.';
     if(splits(v).length&&!splits(u).length)chosen=p;
    }else{
     const a=chosen;
     if(motion()){
      busy=true;
      await Promise.allSettled([a,p].map(k=>{
       const el=board.querySelector('[data-ac="tile:'+address(k)+'"]');el.classList.add('strike');
       return el.animate([{background:'#ffe6b2'},{background:'#fff0e4',offset:.7},{background:'#f5f6fa'}],{duration:520}).finished
      }));
      busy=false
     }
     remember();get(a).cut=get(p).cut=true;
     record('Cancel',frac(v,v)+'=1');
    }
   }else chosen=p;
  }
  if(op==='pack'){
   remember();
   for(const v of new Set(free().map(t=>t.v))){
    if(splits(v).length&&/[+-]/.test(v)&&!v.startsWith('('))record('Collect',v+'='+product(atoms(v)));
   }
   state.packed=true
  }
  if(op==='reopen'){state=history.pop()}
  draw();
  if(motion()&&['split','pack','open','undo'].includes(op)){
   board.querySelector('.ac-result,.ac-board,.ac-pre')?.animate([{opacity:.55},{opacity:1}],{duration:220});
  }
 }
 board.addEventListener('click',e=>{const b=e.target.closest('[data-ac]');if(b)act(b.dataset.ac)});
 board.onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation()};
 draw()
}

