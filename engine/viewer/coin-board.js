// The same sample space, first drawn as paths, then as a table.
const blue='#215ab2',gold='#aa4d0b',green='#00765c',ink='#203b57';
const ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
export const decks={
 formula:[
  ['One fair coin','P(E)=\\dfrac{\\text{favourable outcomes}}{\\text{possible outcomes}}','Count equally likely outcomes.'],
  ['Two possible results','\\{H,T\\}','Heads and tails have the same chance.'],
  ['Choose tails','\\text{Favourable outcomes}=1','Only one face is a tail.'],
  ['Compare the counts','P(T)=\\dfrac{1}{2}','One of the two outcomes is a tail.']
 ],
 tree:[
  ['First toss','\\{H,T\\}','Start with two branches.'],
  ['Second toss after heads','H\\to HH,\\ HT','Follow the top branch first.'],
  ['Second toss after tails','T\\to TH,\\ TT','The second toss has both options again.'],
  ['Count the paths','2\\times2=4','Each complete path is one outcome.'],
  ['One head and one tail','P=\\dfrac{2}{4}=\\dfrac12','HT and TH are two different orders.']
 ],
 table:[
  ['First and second toss','\\text{Rows}\\times\\text{columns}','Rows give the first toss. Columns give the second.'],
  ['Read across each row','2\\times2=4','Pair the row label with each column label.'],
  ['One head and one tail','\\{HT,TH\\}','Look for the two cells with different letters.'],
  ['Compare the counts','P=\\dfrac{2}{4}=\\dfrac12','Two of the four cells satisfy the condition.']
 ]
};
export function coinBoard(type,i,f){
 const show=(n,delay=0)=>ease((i+f-n-delay)*2.6);
 let svg='';
 const word=(x,y,s,c=ink,a=1,size=25)=>svg+='<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" font-weight="600" opacity="'+a+'" text-anchor="middle" dominant-baseline="central">'+s+'</text>';
 function connect(x,y,u,v,c,a){
  svg+='<path d="M'+x+' '+y+' L'+(x+(u-x)*a)+' '+(y+(v-y)*a)+'" stroke="'+c+'" fill="none" stroke-width="3" stroke-linecap="round"/>';
 }
 const cell=(x,y,s,c,a,h)=>{
  svg+='<rect x="'+(x-44)+'" y="'+(y-28)+'" rx="7" width="88" height="56" fill="'+(h?'#d1f5e7':'#f4f8fc')+'" stroke="'+(h?green:'#d6e2ef')+'" stroke-width="2" opacity="'+a+'"/>';
  word(x,y,s,h?green:c,a);
 };
 if(type==='formula'){
  for(let j=0;j<2;j++){
   const c=j?gold:blue,x=130+160*j,a=show(0,j*.3);
   svg+='<circle cx="'+x+'" cy="140" r="'+58*a+'" stroke="'+c+'" stroke-width="4" fill="'+(j&&i>=2?'#ffe7c8':'#f3f8fd')+'"/>';
   word(x,140,j?'T':'H',c,a,46);word(x,238,j?'Tails':'Heads',c,show(1,j*.23));
  }
  connect(250,268,330,268,gold,show(2));word(210,305,'1 of 2',green,show(3));
 }else if(type==='tree'){
  word(130,23,'First',ink,1,18);word(250,23,'Second',ink,1,18);word(360,23,'Pair',ink,1,18);
  for(let j=0;j<2;j++){
   const y=108+144*j,c=j?gold:blue,a=show(0,j*.28),label=j?'T':'H';
   connect(22,180,110,y,c,a);word(130,y,label,c,a);
   for(let k=0;k<2;k++){
    const v=y-36+72*k,d=show(j+1,k*.31),h=k!==j&&show(4,.17*j)>.4;
    connect(150,y,234,v,k?gold:blue,d);word(250,v,k?'T':'H',k?gold:blue,d);
    cell(360,v,label+(k?'T':'H'),ink,show(3,(j*2+k)*.17),h);
   }
  }
 }else{
  word(242,25,'Second toss',ink,1,20);word(48,143,'First',ink,1,18);word(48,166,'toss',ink,1,18);
  for(let j=0;j<2;j++){
   const label=j?'T':'H',c=j?gold:blue;
   word(118,157+j*72,label,c,show(0,j*.25));word(204+j*100,85,label,c,show(0,j*.25));
   for(let k=0;k<2;k++)cell(204+k*100,157+j*72,label+(k?'T':'H'),ink,show(1,(j*2+k)*.16),j!==k&&show(2,j*.3)>.5);
  }
  word(224,308,'2 of 4',green,show(3));
 }
 return '<svg style="display:block;width:100%;height:100%" viewBox="0 0 420 340">'+svg+'</svg>';
}
export function mountCoins(item,overlay){
 const key=item.key,slides=decks[key];
 const root=document.createElement('div');root.className='concept';
 root.innerHTML='<div style="display:flex;flex:1;min-height:0;background:white;color:#143858;align-items:center"><div data-board style="width:52%;height:100%"></div><div style="width:46%;padding:8px;box-sizing:border-box"><strong style="font-size:18px"></strong><div data-formula style="display:flex;align-items:center;min-height:95px;font-size:17px"></div><div data-why style="font:500 16px/1.4 system-ui;min-height:70px"></div></div></div><div class="concept-bar"><button title="Previous step">‹</button><button class="concept-play" title="Play">▶</button><button title="Next step">›</button><span></span></div>';
 overlay.append(root);
 const $=s=>root.querySelector(s),[prev,play,next]=root.querySelectorAll('button');
 let i=0,f=0,playing=false,last=0,raf,previous=-1;
 function render(){
  const [title,tex,why]=slides[i];
  if(i!==previous){
   previous=i;$('strong').textContent=title;
   $('.concept-bar span').textContent=item.label+'  ·  '+(i+1)+' / '+slides.length;
   $('[data-formula]').innerHTML=window.katex.renderToString(tex,{throwOnError:false});
   $('[data-why]').textContent=why;
   const k=$('.katex'),w=$('[data-formula]').clientWidth;
   const natural=Math.max(k.scrollWidth,k.getBoundingClientRect().width/(root.getBoundingClientRect().width/(root.offsetWidth||1)||1));
   if(w&&natural>w)k.style.fontSize=19*w/natural+'px';
  }
  $('[data-board]').innerHTML=coinBoard(key,i,ease(f/.57));
  $('[data-formula]').style.opacity=ease((f-.49)*4.4);
  $('[data-why]').style.opacity=ease((f-.7)*5);
 }
 function pause(){playing=false;cancelAnimationFrame(raf);play.textContent='▶';play.title='Play'}
 function tick(t){
  if(!playing||!root.isConnected){pause();return}
  if(last)f=Math.min(1,f+Math.min(100,t-last)/5100);
  last=t;render();
  if(f>=1){
   if(i===slides.length-1||localStorage.getItem('guide-step')!=='off')return pause();
   i++;f=0;
  }
  raf=requestAnimationFrame(tick);
 }
 async function run(){
  if(playing)return;
  if(f>=1){i=(i+1)%slides.length;f=0}
  playing=true;last=0;play.textContent='❚❚';play.title='Pause';raf=requestAnimationFrame(tick);
 }
 play.onclick=()=>playing?pause():run();
 prev.onclick=()=>{pause();i=Math.max(0,i-1);f=0;run()};
 next.onclick=()=>{pause();i=Math.min(slides.length-1,i+1);f=0;run()};
 render();return {play:run,pause};
}
