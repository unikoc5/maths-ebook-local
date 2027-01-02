export const M=s=>window.katex.renderToString(String(s),{throwOnError:false,strict:false});
export const row=(...s)=>'<div class="jrow">'+s.join('')+'</div>';
export const note=s=>'<div class="jnote">'+s+'</div>';
export const tile=(v,c=0)=>'<span class="jt t'+c+'">'+v+'</span>';
export const btn=(id,v,on=false)=>'<button type="button" data-j24="'+id+'" aria-pressed="'+!!on+'">'+v+'</button>';
export const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export const dim=(s,t)=>'<span style="display:inline-block;opacity:'+Math.min(1,Math.max(0,t))+'">'+s+'</span>';
export const bar=(label,percent,value,c=0)=>'<div class="jbar t'+c+'"><b>'+label+'</b><span><i style="width:'+Math.min(100,percent)+'%"></i></span><strong>'+value+'</strong></div>';
export const table=(headers,rows)=>'<table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
export function mount(root,model,q){
 root.innerHTML='<section class="j24"><h2></h2><p></p><nav></nav><div class="jpanel"></div><div class="jfooter"></div></section>';
 const get=x=>root.querySelector(x);
 const state={part:0},history=[];
 const panel=get('.jpanel'),footer=get('.jfooter');
 let apply,paint;
 function refresh(){
  paint(panel);
  get('[data-j24="undo"]').disabled=!history.length;
 }
 function draw(anim){
  // Fixed displays keep their DOM across moves, undo and rapid clicks.
  if(paint)return refresh();
  const view=model(q,state);
  const {title,lead,parts=[],controls='',visual,change}=view;
  get('h2').textContent=title;get('p').innerHTML=lead;
  get('nav').innerHTML=row(...parts.map((p,i)=>btn('tab:'+i,p,state.part===i)),history.length?btn('undo','↶ Undo'):'');
  panel.innerHTML=visual;
  footer.innerHTML=controls;
  apply=change;
  if(view.paint){
   paint=view.paint;
   return refresh();
  }
  if(anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate([{opacity:.56,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:260})
 }
 function restore(s){for(const k of Object.keys(state))delete state[k];Object.assign(state,s)}
 root.onclick=e=>{
  const b=e.target.closest('[data-j24]');if(!b)return;
  const [key,n]=b.dataset.j24.split(':');
  if(key==='undo'){if(!history.length)return;restore(history.pop())}
  else{history.push(structuredClone(state));if(key==='tab')restore({part:+n});else apply(key,+n)}
  draw(true);
  Array.from(root.querySelectorAll('[data-j24]')).find(x=>x.dataset.j24===b.dataset.j24)?.focus({preventScroll:true})
 };
 draw(false)
}
