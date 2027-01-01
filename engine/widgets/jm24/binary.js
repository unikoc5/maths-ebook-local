import {M,row,btn,tile,times,note,bar,table} from './stage.js';
export function bits(high,low,values,action='',selected=[]){
 return '<div class="jbits '+(high-low>9?'long':'')+'">'+times(high-low+1,i=>{
 const k=high-i,v=values[k]??0;
 return (k===-1?'<b>.</b>':'')+'<span><small>2<sup>'+k+'</sup></small>'+(action?btn(action+':'+k,v,selected.includes(k)):tile(v,v?0:3))+'</span>'
 })+'</div>'
}
const digits={1:['3187'],3:['8723','20694'],4:['1110'],6:['11000','100010'],7:['3912'],9:['800760'],13:['1111'],15:['100110'],19:['110'],26:['648.32'],28:['11000.01'],30:['17.061'],32:['11011.01'],34:['796.32'],37:['10.11'],39:['10010011'],45:['1001.001'],50:['1000000010101'],54:['101010','11110101']};
function places(q,s){
 const base=[1,3,7,9,26,30,34].includes(q)?10:2,group=digits[q],value=group[s.part],xs=value.replace('.',''),first=value.split('.')[0].length-1;
 const focus=q===26?-1:q===28?-2:null,build=[7,9,13,15,34,37,39,45].includes(q);
 const on=s.active||[],vals=[...xs].map((x,i)=>+x*base**(first-i));
 const opening=focus!==null?'Select the underlined digit. Move one column right and compare its weight with its neighbour.':build?'Select a term to place its digit in the chart. The skipped powers keep a zero.':'Select a digit to show its place value and its contribution. Select again to cover it.';
 const lead=({39:'Break 3 into 2 and 1. Use both final columns, then add the two high powers.',45:'16 halves make 8 units. Four quarters make one unit. Keep the eighth in its own column.',50:'Isolate the leading one. Then count the three smaller contributions.',9:'The gaps between the powers matter. Keep every unused decimal place at zero.'})[q]||opening;
 const terms={
  7:[['3\\times10^3',[0]],['9\\times10^2',[1]],['1\\times10',[2]],['2',[3]]],
  9:[['8\\times10^5',[0]],['7\\times10^2',[3]],['6\\times10',[4]]],
  13:[['2^3',[0]],['2^2',[1]],['2',[2]],['1',[3]]],
  15:[['2^5',[0]],['2^2',[3]],['2',[4]]],
  34:[['7\\times10^2',[0]],['9\\times10',[1]],['6',[2]],['3\\times10^{-1}',[3]],['2\\times10^{-2}',[4]]],
  37:[['2',[0]],['2^{-1}',[2]],['2^{-2}',[3]]],
  39:[['2^7',[0]],['2^4',[3]],['3=2+1',[6,7]]],
  45:[['16\\times2^{-1}=8',[0]],['4\\times2^{-2}=1',[3]],['2^{-3}',[6]]]
 }[q];
 const active=on.slice().sort((a,b)=>a-b);
 return {title:focus!==null?'Digit and place value':base===2?'Build a binary place-value chart':'Explore decimal places',lead,parts:q===54?['(a)(i)','(a)(ii)','(b) Shift and add']:group.length===2?['(a)','(b)']:[],
 visual:(terms?row(...terms.map(([eq,cols],i)=>btn('term:'+i,M(eq),cols.every(k=>on.includes(k))))):'')+'<div class="jbits '+(xs.length>9?'long':'')+'">'+times(xs.length,i=>{
  const k=first-i;
  return (k===-1?'<b>.</b>':'')+'<span><small>'+base+'<sup>'+k+'</sup></small>'+btn('column:'+i,build&&!on.includes(i)?'·':k===focus?'<u>'+xs[i]+'</u>':xs[i],on.includes(i))+'</span>'
 })+'</div>'+row(...active.map(i=>tile(M(xs[i]+'\\times '+base+'^{'+(first-i)+'}'),first-i===focus?1:0)))+(focus!==null?row(...active.map(i=>tile('Weight  '+base**(first-i),1))):note('Selected value   '+Number(active.reduce((a,i)=>a+vals[i],0).toFixed(9)))),
 controls:row(btn('all',build?'Place all digits':'Show all places'),xs.includes('0')?btn('zeros','Isolate zeros'):'',btn('empty','Clear selection')),
 change:(k,i)=>{
  if(k==='term'){
   const cols=terms[i][1];
   s.active=cols.every(j=>on.includes(j))?on.filter(j=>!cols.includes(j)):[...new Set([...on,...cols])];return
  }
  s.active=k==='column'?(on.includes(i)?on.filter(x=>x!==i):[...on,i]):k==='empty'?[]:vals.flatMap((v,j)=>k==='all'||v===0?[j]:[])} }
}
export function divisions(value){
 const out=[];
 while(value>0){out.push([value,Math.floor(value/2),value%2]);value=Math.floor(value/2)}
 return out
}
function ladder(q,s){
 const n=q===22?19:192,steps=divisions(n),k=s.k||0,rows=steps.slice(0,k),v=steps[k]?.[0]??0;
 return {title:'Pair objects and keep the remainder',lead:'Each pair becomes one object in the next row. The unpaired object records the bit for this column.',
 visual:row(tile('Current group   '+v),tile(Math.floor(v/2)+' pairs',2),tile(v%2+' left',1))+
 '<div class="jband">'+times(Math.min(12,Math.floor(v/2)),()=>tile('••'))+(v>=26?'…':'')+(v%2?tile('•',1):'')+'</div>'+
 (k?table(['Divide by 2','Quotient','Remainder'],rows.map(([a,b,c],i)=>[a,b,tile(c,1)+' × '+M('2^{'+i+'}')])):note('Start with '+n+' objects.'))+
 (s.read?row(...rows.slice().reverse().map(r=>tile(r[2],1))):''),
 controls:row(k<steps.length?btn('pair','Group into pairs'):btn('read','Read upwards',s.read),k?btn('all','See every division'):''),
 change:key=>{if(key==='read')s.read=!s.read;else s.k=key==='all'?steps.length:k+1}}
}
const forge={
43:[['4^2',[4]],['4^3',[6]],['4^4',[8]]],
51:[['13',[3,2,0]],['2^5',[5]],['2^6',[6]],['2^9',[9]]],
53:[['5\\times2^9',[11,9]],['8\\times2^7',[10]],['(5-1)\\times2^5',[7]]]
};
function powers(q,s){
 const items=forge[q],on=s.on||[],vis={};
 for(const i of on)for(const k of items[i][1])vis[k]=1;
 return {title:'Which columns light up?',lead:({43:'Four is two squared. Each extra factor of four moves a bit two columns left.',51:'Decompose 13 into powers of two. Select the other terms to add their columns.',53:'Split 5 into 4 and 1. Group the last two terms before switching on their bits.'})[q],
 visual:row(...items.map(([a],i)=>btn('toggle:'+i,M(a),on.includes(i))))+bits(items.at(-1)[1][0]===7?11:q===43?8:9,0,vis)+row(...on.map(i=>tile(M(items[i][0]+'='+items[i][1].map(k=>'2^{'+k+'}').join('+')),i%3))),
 controls:row(btn('all','Overlay all groups'),btn('clear','Clear board')),
 change:(k,i)=>s.on=k==='clear'?[]:k==='all'?items.map((_,j)=>j):on.includes(i)?on.filter(j=>j!==i):on.concat(i)}
}
export function placesOf(n){return Object.fromEntries([...n.toString(2)].reverse().map((c,i)=>[i,+c]))}
function shift(s){
 const a=s.a||0,b=s.b||0,u=245*16**a,v=42*16**b;
 return {title:'Shift four places per factor of 16',parts:['(a)(i)','(a)(ii)','(b) Shift and add'],lead:'Move each row in blocks of four columns. Check whether any column contains two ones before adding.',
 visual:row(tile('245 × 16'+['⁰','¹','²'][a]))+bits(15,0,placesOf(u))+row(tile('42 × 16'+['⁰','¹'][b],1))+bits(15,0,placesOf(v))+(s.add?note((u&v)?'A column with two ones carries to the left.':'The ones occupy different places. No carry is needed.')+bits(15,0,placesOf(u+v)):''),
 controls:row(btn('a',a===2?'Restore 245':'245  ←  4 places'),btn('b',b?'Restore 42':'42  ←  4 places'),btn('add','Combine rows',s.add)),
 change:k=>{if(k==='add')s.add=!s.add;else s[k]=(k==='a'?a+1:b+1)%(k==='a'?3:2)}}
}
function compare(q,s){
 if(q===47){
  const items=[['32_{10}',32],['100010_2',34],['11110_2',30]];
  return {title:'Measure on the same scale',lead:'Select each number to give it the same unit. Compare the right ends before ordering the bars.',
   visual:items.map(([a,n],i)=>row(btn('pick:'+i,M(a),s[i]))+(s[i]?bar('Units',100*n/36,n,i):'')).join(''),
   controls:row(btn('together','Show all three')),change:(k,i)=>{if(k==='pick')s[i]=!s[i];else s[0]=s[1]=s[2]=true}}
 }
 const n=s.n||1,total=2**n-1,m=Math.floor(total/9),r=total%9;
 return {title:'Share an all-ones total',lead:'Alice has one share and David has eight. Increase the number of binary ones until all nine shares are equal with no marbles left.',
 visual:row(times(n,()=>tile(1)))+row(tile(total+' marbles',2))+row(tile('Alice'),times(1,()=>tile(m)))+row(tile('David',1),times(8,()=>tile(m,1)))+note(r?'Left over   '+r:'All nine shares fit. Look back for an earlier fit.'),
 controls:row(n>1?btn('less','Remove a bit'):'',n<12?btn('more','Append a 1'):''),change:k=>s.n=n+(k==='less'?-1:1)}
}
export function binary(q,s){return q===54&&s.part===2?shift(s):digits[q]?places(q,s):q===22||q===24?ladder(q,s):forge[q]?powers(q,s):compare(q,s)}

