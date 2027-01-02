import {M,row,btn,tile,times,note,bar,table} from './stage.js?v=point2';
const fmt=n=>Number(n.toPrecision(12));
const ten=e=>M('10^{'+e+'}');
// Keep the original digits at the same coordinates, even beyond the target.
// Strings preserve every place (including the printed zeros) in both directions.
const convert={1:['6780000000',0],3:['-0.000000123',0],5:['325',8],9:['0.0246',-5],11:['9.8',3],14:['2.3',-3],17:['927483015',0],19:['-0.000013829',-7]};
const slots=18;
function decimal(q,s){
 const [original,p]=convert[q],negative=original.startsWith('-');
 const [whole,fraction='']=original.replace('-','').split('.');
 const digits=whole+fraction,offset=Math.floor((slots-digits.length)/2);
 const start=offset+whole.length,first=offset+digits.search(/[1-9]/);
 const last=offset+digits.replace(/0+$/,'').length-1;
 const ordinary=q===11||q===14;
 const strip=digits.padStart(offset+digits.length,'0').padEnd(slots,'0');
 const visual='<div class="jdecimal">'+
  '<div class="jd-track" aria-hidden="true">'+
   (negative?'<span class="jd-minus">−</span>':'')+
   times(slots,i=>'<span class="jd-cell">'+strip[i]+'</span>')+
   '<span class="jd-origin"></span><span class="jd-point"></span><span class="jd-extra"></span>'+
  '</div>'+
  '<div class="jd-value" aria-live="polite" aria-atomic="true"><span class="jd-coef"></span><span>×</span><span class="jd-power"></span></div>'+
  '<div class="jd-hint"></div></div>';
 function paint(panel){
  const k=s.k||0,point=start+k,e=p-k;
  const pos=Math.max(1,Math.min(slots,point));
  const extra=Math.abs(pos-point);
  const rail=panel.querySelector('.jd-track');
  rail.style.setProperty('--point',pos);
  rail.style.setProperty('--origin',start);
  // Only redundant leading/trailing zeros are dimmed. Keep a units digit.
  const left=Math.min(first,pos-1),right=Math.max(last,pos-1);
  rail.querySelectorAll('.jd-cell').forEach((cell,i)=>{
   cell.classList.toggle('jd-pad',i<left||i>right);
  });
  const overflow=rail.querySelector('.jd-extra');
  overflow.textContent=extra?'+'+extra+(extra===1?' zero':' zeros'):'';
  overflow.style.textAlign=point<1?'left':'right';
  const zeros=extra<=24?'0'.repeat(extra):'0\\ldots0';
  const integer=strip.slice(left,pos)+(point>slots?zeros:'');
  const decimals=(point<1?zeros:'')+strip.slice(pos,right+1);
  const coefficient=(negative?'-':'')+integer+(decimals?'.'+decimals:'');
  const coef=panel.querySelector('.jd-coef');
  coef.innerHTML=M(coefficient);
  coef.scrollLeft=point<1?coef.scrollWidth:0;
  panel.querySelector('.jd-power').innerHTML=ten(e);
  const reached=ordinary?e===0:point===first+1;
  const hint=panel.querySelector('.jd-hint');
  hint.classList.toggle('jd-match',reached);
  hint.textContent=reached
   ?ordinary?'The power is zero. Read the coefficient.':q>16?'For 3 significant figures, check the fourth digit: '+strip[first+3]+'.':'The coefficient is in range.'
   :k===0?'Move one place at a time. The value stays the same.'
   :Math.abs(k)+(Math.abs(k)===1?' place':' places')+(k<0?' left':' right')+' from the start. Exponent: '+p+' → '+e+'.';
 }
 return {title:'Move the point, keep the value',
  lead:ordinary?'Move the point until the exponent is zero.':'Make the coefficient’s magnitude at least 1 and less than 10.',
  visual,paint,
  controls:row(btn('left','← Move left'),btn('undo','↶ Undo'),btn('right','Move right →')),
  change:key=>{s.k=(s.k||0)+(key==='left'?-1:1)}
 };
}
const ops={20:[[3,-3],[2.5,7]],22:[[4,4],[5.5,8]],24:[[8.7,-4],[3.4,-4]],26:[[4.23,-13],[1.62,-12]],30:[[8.46,-7],[5.24,-4]],31:[[3.8,-6],[4,-20]],34:[[6.4,4],[2,6],[3.2,8]],36:[[2,3],[1,3],[1.2,9],[8.8,9]],40:[[5.7,13],[3.29,11],[2.6,-15]],41:[[6.4,-24],[3.75,15],[8.5,14]],42:[[8.1,-3],[2.7,2]]};
function operation(q,s){
 const data=ops[q],signs={20:'×',22:'×',24:'+',26:'+',30:'÷',31:'÷',34:'×÷',36:'−÷+',40:'+÷',41:'÷−',42:'÷'}[q];
 const j=q===41?1:0,add=/[+−]/.test(signs),shift=s.shifts||data.map(()=>0);
 const rows=data.map(([a,p],i)=>[fmt(a*10**shift[i]),p-shift[i]]);
 const blocks=rows.map(([a,p],i)=>[i?signs[i-1]:'',btn('l:'+i,'←'),tile(String(a)),tile(ten(p),1),btn('r:'+i,'→')]);
 let content='',intro=add?'Use the arrows to change a row’s unit. The coefficient changes with it. Combine only rows with matching powers.':'Move a point in either row. Compare the coefficient calculation with the exponent calculation.';
 const same=rows[j][1]===rows[j+1][1]&&(q!==36||rows[2][1]===rows[3][1]);
 if(add){
  const pair=i=>{const [a,p]=rows[i],[b,t]=rows[i+1];return row(tile(a+' '+signs[i]+' '+b+' = '+fmt(a+(signs[i]==='+'?b:-b))),tile(ten(p),1))};
  content=same?pair(j)+(q===36?pair(2):''):note('The powers differ. Use the same orange unit in each sum or difference.');
 }else{
  const factors=rows.map(([a,p],i)=>i?signs[i-1]+' '+a:a).join(' ');
  const exps=rows.map(([a,p],i)=>(i?(signs[i-1]==='×'?' + ':' − '):'')+(p<0?'('+p+')':p)).join('');
  content=row(s.coef?tile(factors):'',s.exp?tile('Exponent   '+exps,1):'');
 }
 if(q===42)content+=row(times(s.copy?3:1,()=>tile(M('\\left(\\dfrac{'+rows[0][0]+'}{'+rows[1][0]+'}\\times 10^{'+(rows[0][1]-rows[1][1])+'}\\right)'),2)));
 const target={40:'The sum is the entire numerator.',41:'The difference forms the entire divisor.',36:'Rows 1–2 form the numerator. Rows 3–4 form the denominator.',34:'The first two rows multiply. The last row divides their product.',42:'The outer cube applies to the entire quotient.'}[q]||'';
 return {title:add?'Give both terms the same unit':'Separate numbers and powers',lead:target+' '+intro,
 visual:table(['','Point','Coefficient','Unit','Point'],blocks)+content,
 controls:row(add?btn('align','Match the units'):btn('c','Trace coefficients',s.coef)+btn('e','Trace powers',s.exp),q===42?btn('p','Show three copies',s.copy):''),
 change:(k,i)=>{if(k==='c')s.coef=!s.coef;else if(k==='e')s.exp=!s.exp;else if(k==='p')s.copy=!s.copy;else if(k==='align'){s.shifts=data.map(()=>0);s.shifts[j]=data[j][1]-data[j+1][1]}else{shift[i]=Math.max(-3,Math.min(3,shift[i]+(k==='l'?-1:1)));s.shifts=shift}}}
}
function zeros(s){
 const n=s.n||0;
 return {title:'Build a trailing zero',parts:['(a) Powers of ten','(b) Pair 2 with 5'],lead:s.part?'Each matched pair gives one ten. Track the unused factors separately.':'One copy of ten to the tenth has ten zeros. Multiplying by another copy appends ten more.',
 visual:s.part?row(tile((2048-n)+' fives'),tile((2049-n)+' twos',1))+row(times(Math.min(n,5),()=>tile('5 × 2',2)),n>5?'…':'')+bar('Paired',100*n/2048,n+' tens',2):row(times(Math.min(n,3),()=>tile('10 000 000 000')),n>3?'…':'')+bar('Copies',n/100,n+' of 10 000')+note((10*n).toLocaleString('en-US')+' trailing zeros so far'),
 controls:row(...[1,10,100,s.part?2048:10000].map(k=>btn('add:'+k,'+ '+k+(s.part?' pairs':' copies')))),change:(k,i)=>s.n=Math.min(s.part?2048:10000,n+i)}
}
function alignList(s){
 const items=[[243000,-2],[.367,7],[.00675,5],[1853,3]],on=s.on||{};
 const data=items.map(([a,b],i)=>{const k=Math.floor(Math.log10(a));return [i,fmt(a*10**(on[i]?-k:0)),b+(on[i]?k:0),a*10**b]});
 if(s.order)data.sort((a,b)=>a[3]-b[3]);
 return {title:'Compare the same four quantities',lead:'Select each row to put its coefficient in range. Compare exponents first, then the coefficients for tied exponents.',visual:table(['Original row','Number','Power'],data.map(([i,a,b])=>[btn('pick:'+i,'ABCD'[i],on[i]),tile(a),tile(ten(b),1)])),controls:row(btn('sort',s.order?'Original order':'Line up by size',s.order)),change:(k,i)=>k==='sort'?s.order=!s.order:s.on={...on,[i]:!on[i]}}
}
// Keep the reference level fixed as the teacher changes the supply or the time.
function reservoir(q,n){
 const hk=q===46,limit=hk?1033.81:3.99,used=hk?n*.374:n*.342;
 const width=v=>Math.min(300,v/limit*265),right=width(used),units=hk?'million m³':'km³';
 const label=hk?'Hong Kong uses 1 033.81 million m³':'Supply from X and Y   ·   3.99 km³';
 const legend=hk?'Each section holds 100 reservoirs.':'Each section represents one year of use.';
 const count=hk?n/100:n;
 const marks=times(Math.max(0,count-1),i=>'<path d="M'+(10+(i+1)*right/count)+' 51v26" stroke="white" stroke-width="1.5"/>');
 return '<svg viewBox="0 0 330 112" style="max-width:min(610px,61vh);width:100%" role="img" aria-label="'+label+'">'+
 '<text x="10" y="15" fill="#183250" font-size="12">'+label+'</text>'+
 '<rect x="10" y="22" width="265" height="18" rx="3" fill="#3253be"/>'+
 (hk?'':'<rect x="10" y="22" width="'+width(1.52)+'" height="18" fill="#743fa6"/><g fill="white" font-size="12"><text x="38" y="35">X  1.52</text><text x="168" y="35">Y  2.47</text></g>')+
 '<rect x="10" y="51" width="300" height="26" rx="2" fill="#e8edf8"/><rect x="10" y="51" width="'+right+'" height="26" rx="2" fill="#c55512"/>'+marks+
 '<path d="M275 19v67" stroke="#182f51" stroke-width="1.5" stroke-dasharray="4 2"/>'+
 '<text x="10" y="100" fill="#973c07" font-size="12">'+n+(hk?' reservoirs':n===1?' year':' years')+'   ·   '+fmt(used)+' '+units+'</text></svg>'+note(legend);
}
function route(name,progress){
 const x=23+Math.min(1,progress)*274;
 return '<svg viewBox="0 0 320 78" style="max-width:550px;width:100%" role="img" aria-label="Earth to '+name+'">'+
 '<path d="M23 30H297" stroke="#c5cfe2" stroke-dasharray="4 4" stroke-width="2"/><path d="M23 30H'+x+'" stroke="#3958ba" stroke-width="3"/>'+
 '<circle cx="23" cy="30" r="15" fill="#3958ba"/><path d="M14 21l8-4 4 6-6 4-1 8-7-5ZM27 29l8 1-4 8-4-2Z" fill="#c0ddff"/>'+
 '<circle cx="297" cy="30" r="11" fill="'+(name==='Mars'?'#d05622':'#8895b1')+'"/><circle cx="294" cy="27" r="4" fill="#fff" opacity=".35"/>'+
 '<g transform="translate('+x+' 30)" stroke="white" stroke-width="1"><path d="M-10-10L13 0-10 10-5 0Z" fill="#b13e0b"/></g>'+
 '<g font-size="12" fill="#183250" text-anchor="middle"><text x="23" y="63">Earth</text><text x="297" y="63">'+name+'</text></g></svg>';
}
function scale(q,s){
 const part=s.part;
 const [title,lead,label,start,max,step,paint,parts]={
 32:['From Earth to the Sun','Bundle metres into groups of ten. One thousand metres make a kilometre.','Grouping',0,3,1,n=>row(tile((149000000000/10**n).toLocaleString('en-US')),'×',tile(ten(n)+' m',1))+row(times(n,()=>tile('× 10',1)))+note(n===3?'Each group now measures 1 km.':'Each grouping reduces the count by a factor of ten.')],
 46:['How many reservoirs?','Compare the combined capacity with one year of water use.','Reservoirs',2400,3000,100,n=>reservoir(q,n)],
 47:['From kilograms to a single atom','Use the same mass unit for both samples. Follow the powers of ten as you divide the sample.','Unit',0,3,1,n=>row(tile(M('2.3\\times10^{'+(-2+n)+'}')),tile(ten(3-n)+' g',1))+row(M('\\div'),tile(M('6.023\\times10^{23}'),2))+note('Move three places to count grams instead of kilograms.'),['(a) Units','(b) Sample size']],
 50:['How long does the water last?','Each year removes the same volume from the two cities’ combined supply. Compare demand with supply at year 11.','Years',1,13,1,n=>reservoir(q,n)],
 51:['One route, two speeds','Vary the time and compare distances at the given constant speeds.','Hours',0,72,6,()=>'',['(a) Lunar year','(b)(i) Moon','(b)(ii) Mars','(c) Shuttle']]
 }[q];
 const n=s.n??start;
 let visual=paint(n),help=lead,controls='';
 const range=(name,lo,hi,tick,val)=>row(btn('set:'+Math.max(lo,val-tick),'− '+tick),tile(name+'  '+val,2),btn('set:'+Math.min(hi,val+tick),'+ '+tick));
 controls=range(label,0,max,step,n);
 if(q===46||q===50){
  visual+=(q===46?row(tile('1 reservoir'),M('='),tile('0.374 million m³',1)):row(tile('7.5 million people'),'×',tile('45 600 L',1),'→',tile('0.342 km³ per year',2)));
  controls=row(controls,q===46?btn('set:2700','Test 2 700 reservoirs'):btn('set:11','After 11 years')+btn('set:12','After 12 years'));
 }
 if(q===47&&part){
  const k=s.n??0;
  visual=bar('Original',100,M('6.023\\times10^{23}'))+bar('Test',1.204/6.023*10**(k-1),M('1.204\\times10^{'+(20+k)+'}'),1)+note('Compare the mass with 0.023 g, one thousandth of the original mass.');
  help='A thousand times the smaller sample would have to exceed the original for the claim to hold. Scale the smaller sample by ten at a time.';
  controls=range('Powers of ten',0,3,1,k);
 }
 if(q===51){
  if(!part){
   const k=s.n??1;visual=bar('Lunar year',100*k/354,k+(k===1?' day':' days'))+row(tile(k+(k===1?' day':' days')),'× 24',tile(k*24+' h',1),'× 60',tile(k*1440+' min',2));
   help='Follow the same time interval as it changes from days to hours to minutes.';controls=row(...[1,30,354].map(i=>btn('set:'+i,i+(i===1?' day':' days'),i===k)));
  }else if(part===2){
   const k=s.n??90;help='The rocket covers 14.8 km each second. Compare its progress with the full Mars distance and a 354-day year.';
   visual=route('Mars',k*86400*14.8/225e6)+bar('Mars',100,'225 million km')+bar('Rocket',100*k*86400*14.8/225e6,fmt(k*86400*14.8/1e6)+' million km',1)+note(k+' days out of 354');
   controls=range('Days',0,176,1,k)+row(...[90,175,176].map(i=>btn('set:'+i,i+' days')));
  }else if(part===3){
   const k=s.n??100000;help='At 12 km per second, compare the shuttle distance after 200 000 seconds with the Moon route.';
   visual=route('Moon',k/319680)+bar('Moon',100,'3 836 160 km')+bar('Shuttle',100*k/319680,12*k+' km',1);controls=range('Seconds',0,319680,50000,k)+row(btn('set:200000','At 200 000 s'),btn('set:319680','At arrival'));
  }else{
   help='The rocket moves 14.8 km each second. Increase the time to trace its three-day journey.';
   visual=route('Moon',n/72)+row(tile(n+' h'),'× 3 600',tile(n*3600+' s',1),'× 14.8',tile(fmt(n*3600*14.8)+' km',2));
   controls=range('Hours',0,72,6,n)+row(btn('set:24','One day'),btn('set:72','Three days'));
  }
 }
 return {title,lead:help,parts,visual,controls,change:(k,i)=>s.n=i}
}
export function science(q,s){return convert[q]?decimal(q,s):ops[q]?operation(q,s):q===44?alignList(s):q===49?zeros(s):scale(q,s)}

