const math=s=>window.katex.renderToString(String(s).replaceAll('\\checkmark',''),{throwOnError:false,strict:false});
const frac=(n,d)=>'\\dfrac{'+n+'}{'+d+'}';
const color=t=>'\\textcolor{#b3470d}{'+t+'}';
const tile=(i,label,active,val)=>`<button type="button" class="al-tile" data-part="${i}" aria-pressed="${active}"><small>${label}</small><span>${math(val)}</span></button>`;
export function algebra(q){
 const root=document.createElement('div');root.className='teach al';
 const active=new Set();
 function paint(){
  const yes=i=>active.has(i);
  let title=q.title,lead='',head=q.exprTex||q.eqTex||'',cells=[],foot='';
  if(q.terms&&q.mode==='lcd'){
   title='Scale the two rows together';lead='Tap a fraction to multiply its top and bottom by the same factor. Tap again to undo.';
   cells=q.terms.map(([n,d,m],i)=>{
    const sign=/^[-+]/.test(n)?n[0]:'',v=n.replace(/^[-+]/,'');
    const factor=color(m);
    return tile(i,m==='1'?'Already aligned':'Scale fraction '+(i+1),yes(i),sign+(yes(i)?frac(v+'\\cdot '+factor,'('+d+')\\cdot '+factor):frac(v,d)))
   });
   foot='Common denominator  '+math(q.target);
   if(q.terms.every((t,i)=>yes(i)||t[2]==='1'))foot+='<div>'+math(q.steps[0])+'</div>';
  }else if(q.mode==='chain'){
   title='Balance both sides';lead='Select an operation to compare the two sides. Trace the highlighted variable before and after.';
   const mark=s=>s.replace(/\\[a-zA-Z]+|[a-zA-Z]/g,t=>t===q.target?color(t):t);
   const j=active.size?[...active].at(-1):-1;
   head='';cells=q.hints.map((h,i)=>`<button type="button" data-part="${i}" aria-pressed="${i===j}">${i+1}. ${h}</button>`);
   foot=[q.orig,...q.steps.slice(0,j+1)].map((s,i)=>'<div class="al-line '+(i===j+1?'now':'')+'">'+s.split('=').map((a,k)=>(k?'<b>=</b>':'')+'<span>'+math(mark(a))+'</span>').join('')+'</div>').join('');
  }else if(q.terms){
   lead='Tap each term to expose the same factor. What remains when a term equals the factor?';
   cells=q.terms.map(({orig,split,quotShow},i)=>tile(i,'Term '+(i+1),yes(i),yes(i)?color(q.correctHcf)+'\\cdot('+quotShow+')':orig));
   foot='Shared factor  '+math(color(q.correctHcf));
  }else if(q.groups){
   lead='Toggle either group to take out its factor. Compare the brackets and their signs.';
   cells=q.groups.map((g,i)=>tile(i,g.label,yes(i),yes(i)?g.factoredTex:g.raw));
   if(active.size===cells.length)foot='Shared bracket  '+math(color(q.sharedBracket));
  }else if(q.pairs){
   lead='Choose a power to compare its coefficients. A missing term has coefficient zero.';
   head=q.expandedSteps.at(-1);
   cells=q.pairs.map((g,i)=>tile(i,math(g.termLbl),yes(i),yes(i)?g.okTex:g.eq));
  }else if(q.missions){
   title='Make a factor zero';lead='Choose a substitution. Follow the term that disappears.';
   cells=q.missions.map((g,i)=>tile(i,g.goal.replace('Kill','Set to zero ·'),yes(i),g.choices.find(v=>v.ok).label));
   foot=[...active].map(i=>'<div>'+math(q.missions[i].resultTex.split('\\implies')[0])+'</div>').join('');
  }else if(q.middleCheckTex){
   const a=q.aChoices.find(x=>x.ok).label,b=q.bChoices.find(x=>x.ok).label;
   const cross=(q.isMinus?'-':'')+'('+a+')('+b+')';
   lead='Open the square and cross-product tiles. The two matching cross products form the middle term.';
   cells=[['First square','('+a+')^2'],['Cross product',cross],['Cross product',cross],['Second square','('+b+')^2']].map(([label,val],i)=>tile(i,label,yes(i),yes(i)?val:['A^2','AB','AB','B^2'][i]));
   if(yes(1)&&yes(2))foot=math(q.middleCheckTex);
  }else if(q.stages){
   lead='Open each transformation to compare the brackets. Keep the earlier forms in view.';
   cells=q.stages.map((g,i)=>tile(i,g.tag,yes(i),yes(i)?g.okTex:'\\downarrow'));
  }
  root.innerHTML=`<h2>${title}</h2><p>${lead}</p><div class="al-head">${head?math(head):''}</div><div class="t-row">${cells.join('')}</div><div class="t-info">${foot}</div>`;
 }
 root.onclick=e=>{const b=e.target.closest('[data-part]');if(!b)return;
 const i=+b.dataset.part;if(active.has(i))active.delete(i);else active.add(i);
 paint();root.querySelector('[data-part="'+i+'"]').animate([{opacity:.45},{opacity:1}],{duration:300})};
 paint();return root
}

