import {M as render,row,tile,times,note,bar,table,dim} from './stage.js';
import {bits,placesOf,divisions} from './binary.js';
const cache=new Map();
function M(s){if(!cache.has(s))cache.set(s,render(s));return cache.get(s)}
const T=(s,c=0)=>tile(M(s),c);
const clamp=x=>Math.max(0,Math.min(1,x));
const step=(x,i)=>clamp((x-i)*1.45);
const fade=(html,t)=>'<div style="opacity:'+clamp(t)+';transform:translateY('+3*(1-clamp(t))+'px)">'+html+'</div>';
const stripe=(n,t,c=0,v='b')=>times(n,i=>dim(tile(v,c),t*n-i));
const stroke=(v,x)=>'<span style="display:inline-flex;position:relative">'+v+'<i style="position:absolute;left:0;top:50%;height:3px;background:#ba3709;width:'+100*clamp(x)+'%;transform:rotate(-35deg)"></i></span>';
const ruled=(top,bottom)=>'<div style="display:grid;justify-content:center"><div style="border-bottom:2px solid #183654">'+row(top)+'</div>'+row(bottom)+'</div>';
const stories={};
function story(key,title,note,lines,paint){
 stories[key]={title,note,lines,paint};
}
story('a10','Cancel before cubing','A quotient is a fraction. A power of three copies the entire quotient.',[
 ['(b^4\\div b^9)^3=\\left(\\frac{b^4}{b^9}\\right)^3','Count four factors above the bar and nine below it.'],
 ['\\frac{b^4}{b^9}=\\frac{1}{b^{9-4}}','Cancel one top factor with one bottom factor. Each pair divides to one.'],
 ['\\left(\\frac1{b^5}\\right)^3','Five factors remain below. Copy that group three times.'],
 ['\\frac{1}{b^{5+5+5}}=\\frac{1}{b^{15}}','The three groups form a single denominator.']
],x=>{
 const cells=n=>times(n,i=>dim(stroke(tile('b',i<4?0:1),i<4?step(x,1)*4-i:0),step(x,0)*n-i));
 return x<2?ruled(cells(4),cells(9)):ruled(T('1'),'<div class="jcopies">'+times(3,i=>fade(row(stripe(5,1,i)),i?step(x,2)*2-i+1:1))+'</div>')+fade(note('3 groups of 5'),step(x,3))
});
story('a41','Which factors change sides?','Use the sign of each index and its position relative to the fraction bar.',[
 ['\\frac{x^{-3}y^4}{7x^2y^{-5}}=\\frac{y^4 y^5}{7x^2x^3}','Move the two factors with negative indices across the bar. Their indices become positive.'],
 ['\\frac{y^{4+5}}{7x^{2+3}}=\\frac{y^9}{7x^5}','Collect equal bases on each side.'],
 ['\\left(\\frac{y^9}{7x^5}\\right)^{-3}=\\left(\\frac{7x^5}{y^9}\\right)^3','The outside minus inverts the entire fraction once.'],
 ['\\frac{7^3(x^5)^3}{(y^9)^3}','Cube the 7 and both variable factors.'],
 ['\\frac{343x^{15}}{y^{27}}','Each row contains three copies of the same group.']
],x=>{
 const f=step(x,2),g=step(x,0),n=step(x,3);
 if(x<1)return ruled(T('y^4',1)+dim(T('x^{-3}'),1-g)+dim(T('y^5',1),g),T('7',2)+T('x^2')+dim(T('y^{-5}',1),1-g)+dim(T('x^3'),g));
 const group=(s,c,d)=>'<div style="transform:translateY('+d+'%);height:3em;display:flex;align-items:center;justify-content:center;gap:5px">'+T(s,c)+dim(T(s,c),2*n)+dim(T(s,c),2*n-1)+'</div>';
 return group(x<1.45?'y^4 y^5':'y^9',1,100*f)+'<div style="height:2px;background:#173154"></div>'+group(x<1.45?'7x^2 x^3':'7x^5',0,-100*f)+fade(note('One reciprocal, then three copies'),f)
});
story('a63','The plus sign changes the rule','Count equal addends before using a law of multiplication.',[
 ['8^n=(2^3)^n=2^{3n}','Replace 8 with three factors of 2.'],
 ['2^{3n}+2^{3n}=2\\times2^{3n}','The two blocks are identical. Adding them gives two copies.'],
 ['2\\times2^{3n}=2^{1+3n}','The leading 2 contributes one more factor.'],
 ['\\frac{2^{1+3n}}{2^{2n}}=2^{1+3n-2n}=2^{n+1}','Each denominator group removes one matching group.']
],x=>row(T('8^n'),'=',times(3,j=>dim(T('2^n'),step(x,0)*3-j)))+fade(row(T('2^{3n}'),'+',T('2^{3n}')),step(x,1))+fade(ruled(T('2',1)+times(3,j=>stroke(T('2^n'),j<2?step(x,3):0)),times(2,()=>stroke(T('2^n'),step(x,3)))),step(x,2)));
story('a71','A difference of five factors','The fraction puts powers of two below the bar. Compare the counts.',[
 ['8=2^3,\\quad 4=2^2','Replace each 8 by three twos and each 4 by two twos.'],
 ['\\frac{(2^2)^{2020}}{(2^3)^{1345}}=\\frac{2^{4040}}{2^{4035}}','The two bars almost coincide. Their lengths count factors, not values.'],
 ['\\frac{2^{4035}\\cdot2^5}{2^{4035}}=2^5','Remove the common section. Magnify the five factors left over.'],
 ['2^5=32','Multiply the remaining twos.']
],x=>row(T('4'),'=',stripe(2,step(x,0),0,'2'))+row(T('8',1),'=',stripe(3,step(x,0),1,'2'))+fade(bar('Above',100*(1-step(x,2)*4035/4040),4040-Math.round(4035*step(x,2)))+bar('Below',100*4035/4040*(1-step(x,2)),4035-Math.round(4035*step(x,2)),1),step(x,1))+row(stripe(5,step(x,2),2,'2')));
story('a79','Cancel whole brackets','Extract the lowest power in each sum. A single term cannot cancel across a plus sign.',[
 ['\\frac{x(1+x^2+x^4)}{x^{-5}(x^4+x^2+1)}','For the first fraction, subtract 1 from the top indices and subtract −5 below.'],
 ['\\frac{x}{x^{-5}}=x^6','Reorder the lower bracket. The complete brackets now agree.'],
 ['\\frac{x^{-3}(x^4+1+x^8)}{x^{-5}(x^4+x^8+1)}','In the second fraction use −3 above and −5 below.'],
 ['\\frac{x^{-3}}{x^{-5}}=x^2','Again cancel the entire repeated sum.'],
 ['x^6\\times x^2=x^8','Combine the two surviving powers.']
],x=>times(2,i=>fade(ruled(T(i?'x^{-3}':'x')+stroke(T(i?'1+x^4+x^8':'1+x^2+x^4',i+1),step(x,2*i+1)),T('x^{-5}')+stroke(T(i?'1+x^4+x^8':'1+x^2+x^4',i+1),step(x,2*i+1))),step(x,2*i)))+fade(row(T('x^6'),'×',T('x^2')),step(x,4)));
story('a79b','Track one base at a time','Rewrite 81 and 27 as powers of 3. Turn the divisor over before combining indices.',[
 ['(3^4 y^5 z^3)^{-8}','Dividing by z to the power −3 supplies three factors of z above.'],
 ['3^{-32} y^{-40}z^{-24}','Apply the outer power to every factor.'],
 ['\\div\\frac{5z^5}{[27(y^2z)^2]^{10}}=\\times\\frac{3^{30}y^{40}z^{20}}{5z^5}','The old denominator now contributes positive indices.'],
 ['\\frac{3^{-2}y^0z^{-9}}{5}','Add the contributions in each column. The powers of y cancel.'],
 ['\\frac{1}{45z^9}','The two remaining negative powers move below.']
],x=>table(['Factor','3','y','z'],[['Base',4,5,3],['Power −8',-32,-40,-24],['Divisor',30,40,15],['Net',-2,0,-9]].map((a,j)=>a.map((v,i)=>dim(i?tile(v,i-1):v,step(x,j)))))+fade(note('The 5 stays below the bar.'),step(x,2)));
story('b22','Multiply in two groups','Keep the coefficients separate from the powers of ten.',[
 ['(4\\times5.5)(10^4\\times10^8)','Pair the two coefficients and pair the powers of ten.'],
 ['22\\times10^{4+8}=22\\times10^{12}','Multiplication joins four factors of ten to eight more.'],
 ['22=2.2\\times10','22 is outside the scientific notation range. Move the point left once.'],
 ['2.2\\times10^{12+1}=2.2\\times10^{13}','Transfer that factor of ten to the exponent.']
],x=>row(T('4'),'×',T('5.5'),dim(T('=22'),step(x,0)))+row(stripe(4,step(x,1),1,'10'),stripe(8,step(x,1),2,'10'))+fade(row(T('2.2'),T('10',1),'×',T('10^{12}',2)),step(x,2))+fade(note('One extra factor of ten'),step(x,3)));
story('b26','Match the unit before adding','Make a place-value column for each power of ten.',[
 ['4.23\\times10^{-13}+1.62\\times10^{-12}','Read the powers first. The second unit is ten times as large.'],
 ['4.23\\times10^{-13}=0.423\\times10^{-12}','Move the first point left. Raise its exponent by one to preserve the amount.'],
 ['(0.423+1.620)\\times10^{-12}','Write a trailing zero. Now the decimal points line up.'],
 ['2.043\\times10^{-12}','Add the columns and keep the common unit.']
],x=>{
 const u=step(x,1),dot='<b style="position:absolute;left:'+(2-u)+'em;bottom:'+(-.32*Math.sin(u*Math.PI))+'em;transform:translateX(-50%);color:#b73908">.</b>';
 const moving='<span style="position:relative;display:inline-flex;color:#244bbe;font:bold 1.5em/1.32 system-ui">'+
  [...'0423'].map((d,i)=>'<span style="width:1em;opacity:'+(i?1:u)+'">'+d+'</span>').join('')+dot+'</span>';
 const unit='<span style="display:grid">'+[-13,-12].map((p,i)=>'<span style="grid-area:1/1;opacity:'+(i?u:1-u)+'">'+T('10^{'+p+'}',1)+'</span>').join('')+'</span>';
 return row('A',moving,'×',unit)+
  (x<2?row('B',T('1.62'),'×',T('10^{-12}',1))+fade(note('Coefficient ÷ 10   ·   Unit × 10'),u):
   fade(table(['','Units','Tenths','100ths','1000ths'],[['A',0,4,2,3],['B',1,6,2,0],['A + B',2,0,4,3]].map((a,j)=>a.map((v,i)=>dim(i?tile(v,j):v,j===2?step(x,3)*5-4+i:1)))),step(x,2)));
});
story('b36','Simplify above and below','Compare quantities in thousands above the fraction bar and billions below.',[
 ['1000=1\\times10^3','One thousand is one of the two thousands above the bar.'],
 ['2\\times10^3-10^3=10^3','Cross out one thousand. One remains.'],
 ['(1.2+8.8)10^9=10\\times10^9','Join the two pieces below to make ten billions.'],
 ['10\\times10^9=10^{10}','Ten copies add one to the exponent.'],
 ['10^3\\div10^{10}=10^{-7}','Subtract the lower exponent from the upper.']
],x=>ruled(T('1000')+stroke(T('1000'),step(x,1)),T('(1.2',1)+'+'+T('8.8)',2)+T('\\times10^9',3))+fade('<div style="display:flex;height:24px;border-radius:6px;overflow:hidden"><i style="width:12%;background:#bd490d"></i><i style="width:'+88*step(x,2)+'%;background:#7144b2"></i></div>',step(x,2))+fade(row(stripe(10,step(x,3),2,'10')),step(x,3)));
story('b49','Count zeros in blocks','A positive integer power of ten has one trailing zero for each factor of ten.',[
 ['(10^{10})^{10^4}','One block is a 1 followed by ten zeros.'],
 ['10\\times10^4=100\\,000','There are ten thousand copies of that block. Each adds ten zeros.'],
 ['10^{100\\,000}','Read the index as the number of trailing zeros.']
],x=>row('1',stripe(10,step(x,0),0,'0'))+fade(bar('Blocks',step(x,1)*100,Math.round(step(x,1)*10000))+bar('Zeros',step(x,1)*100,10*Math.round(step(x,1)*10000),1),step(x,1)));
story('b49b','Build tens in pairs','Each 5 needs one 2 to make a trailing zero.',[
 ['25^{1024}=(5^2)^{1024}=5^{2048}','Every copy of 25 gives two fives.'],
 ['8^{683}=(2^3)^{683}=2^{2049}','Every copy of 8 gives three twos.'],
 ['(5\\times2)^{2048}\\times2','Pair the factors. One extra two is left.'],
 ['2\\times10^{2048}','The spare two changes the leading digit, not the number of zeros.']
],x=>bar('Fives',100*step(x,0),2048)+bar('Twos',100*step(x,1),2049,1)+fade(row(times(3,()=>tile('5 × 2',2)),'…',tile('2',1))+note('2 048 tens and one spare 2'),step(x,2)));
const div=divisions(19);
story('c22','Pair and record','A remainder is the bit for the current place. Pass only the pairs to the next place.',[
 ...div.map(([n,v,r],i)=>[n+'=2\\times'+v+'+'+r,'Group '+n+' into pairs. Record '+r+' in the column for '+(2**i)+'.']),
 ['19_{10}=10011_2','Read the remainders from the last division back to the first.']
],x=>{
 const k=Math.min(Math.floor(x),4),v=div[k][0],t=step(x,k);
 return row(times(Math.floor(v/2),i=>dim(tile('••'),t*10-i)),v%2?tile('•',1):'')+table(['Start','Pairs','Bit'],div.map((r,j)=>r.map((n,i)=>dim(i===2?tile(n,1):n,step(x,j)))))+row(...div.slice().reverse().map(([,,b],j)=>dim(tile(b),step(x,5)*5-j)))
});
for(const [key,high,entries,desc] of [
 ['c43',8,[['4^2=(2^2)^2=2^4',[4]],['4^3=2^6',[6]],['4^4=2^8',[8]]],'Each factor of four shifts the 1 two columns to the left.'],
 ['c51',9,[['13=8+4+1',[3,2,0]],['2^5+2^6',[5,6]],['2^9',[9]]],'Break 13 into three powers of two before placing the other terms.'],
 ['c53',11,[['5\\cdot2^9=(4+1)2^9=2^{11}+2^9',[11,9]],['8\\cdot2^7=2^{10}',[10]],['(5-1)2^5=2^7',[7]]],'A binary digit can only be 0 or 1. Split each coefficient into powers of two.']
]){
 const seq=entries.map(([eq,cols])=>[eq,'Mark '+cols.map(i=>'the '+2**i+'s column').join(' and ')+'. Keep the previous marks.']);
 const value=entries.flatMap(t=>t[1]).reduce((a,i)=>a+2**i,0);
 seq.push([value.toString(2)+'_2','Read from the highest power to the units. Every empty column needs a zero.']);
 story(key,'Build the number by place',desc,seq,x=>{
  const cells=times(high+1,i=>{
   const j=high-i,k=entries.findIndex(t=>t[1].includes(j));
   return '<span><small>2<sup>'+j+'</sup></small>'+dim(tile(k<0?'0':'1',k<0?3:k),step(x,k<0?3:k))+'</span>'
  });
  return '<div class="jbits long">'+cells+'</div>'+entries.map(([,cols],j)=>fade(row(...cols.map(i=>T('2^{'+i+'}',j))),step(x,j))).join('');
 });
}
for(const [id,n] of [['c54',42],['c54ii',245]]){
 const cols=Object.keys(placesOf(n)).reverse().filter(i=>placesOf(n)[i]);
 story(id,'Read the occupied places','Each 1 selects a power of two. Skip the zeros but retain their places.',[
 [n.toString(2)+'_2','Start at the units column on the right.'],
 [cols.map(i=>2**i).join('+'),'Read the weight of each occupied column.'],
 [n+'_{10}','Combine those weights to obtain the denary value.']
 ],x=>bits(n.toString(2).length-1,0,placesOf(n))+row(...cols.map((j,i)=>dim(tile(2**j),step(x,1)*cols.length-i)))+fade(note('Total   '+n),step(x,2)));
}
story('c54b','Shift the two rows','A factor of 16 is four binary places. Align the units before adding.',[
 ['16=2^4,\\quad16^2=2^8','Start with the two binary numbers from part (a).'],
 ['245\\times16^2=245\\times2^8','Shift 245 eight columns left. The last eight places become zero.'],
 ['42\\times16=42\\times2^4','Shift 42 left by four places only.'],
 ['1111011110100000_2','No column contains two ones. Combine the occupied places.']
],x=>note('245  ·  shift by '+Math.round(8*step(x,1)))+bits(15,0,placesOf(245<<Math.round(8*step(x,1))))+note('42  ·  shift by '+Math.round(4*step(x,2)))+bits(15,0,placesOf(42<<Math.round(4*step(x,2))))+fade(bits(15,0,placesOf(63392)),step(x,3)));
const parts={a79:['a79','a79b'],b49:['b49','b49b'],c54:['c54','c54ii','c54b']};
export function film(key){
 if(!stories[key])return null;
 return {id:'24'+key.toUpperCase(),makeScene(j){
  const group=parts[key],scene=stories[group?group[j]:key];
  let last=-1,before='';
  return {id:'24'+key.toUpperCase(),title:scene.title,note:scene.note,parts:group?(group.length===3?['(a)(i)','(a)(ii)','(b)']:['(a)','(b)']):null,
   eq:scene.lines.map(v=>v[0]),describe:i=>scene.lines[i][1],duration:()=>2650,
   paint(i,f){
    const x=i+Math.min(.999,i?f:Math.max(.12,f)),html=scene.paint(x);
    if(last!==i){last=i;before=i?scene.paint(i-.001):''}
    const t=i===0?1:clamp(f*5);
    return '<div class="jf24" data-scene="'+(group?group[j]:key)+'" style="display:grid">'+(before&&t<1?'<div style="grid-area:1/1;align-self:center;opacity:'+(1-t)+'">'+before+'</div>':'')+'<div style="grid-area:1/1;align-self:center;opacity:'+t+'">'+html+'</div></div>'
   }};
 }}
}
export const spots={
 a10:[[25,23,25,54,'The division puts four factors of b above nine.'],[51,20,5,39,'This cube applies to the whole quotient.']],
 a41:[[28,7,20,82,'Look for the two negative indices inside the fraction. They change sides.'],[51,0,9,33,'The outer minus turns the fraction over before cubing.']],
 a63:[[30,0,28,45,'Replace 8 by a power of 2. Read the plus sign as two copies of the same group.']],
 a71:[[17,0,33,23,'Write the reciprocal of 8 below the bar, then compare counts of twos.']],
 a79:[[11,33,15,30,'Find the lowest exponent in each sum of the first fraction.'],[28,33,14,30,'The second numerator has a negative index. Extract that power first.']],
 'a79:1':[[11,63,10,34,'The outside power applies to the entire first fraction.'],[24,65,12,31,'The division sign reverses this entire fraction.']],
 b22:[[16,17,19,63,'Four is a coefficient. The small 4 counts factors of ten.'],[39,17,23,63,'Multiply the two coefficients separately from the powers.']],
 b26:[[15,16,55,66,'The indices differ by one. Shift the first decimal point one place to the left.']],
 b36:[[40,0,12,43,'Read 1000 as one thousand.'],[16,46,42,46,'Both lower terms count billions. Add their coefficients.']],
 b49:[[11,41,11,50,'Each factor of ten contributes one trailing zero. Count how many copies of the block you need.']],
 'b49:1':[[45,41,14,50,'Both bases are perfect powers. Pair a 2 with a 5 to make each ten.']],
 c22:[[30,13,17,68,'The subscript 10 tells you the starting base. Divide by the target base 2.']],
 c43:[[29,15,45,65,'Four is two squared. Each factor of four accounts for two binary places.']],
 c51:[[42,0,5,20,'Begin with 13. It occupies more than one column.'],[48,0,19,20,'Each of these powers switches on one further column.']],
 c53:[[37,0,19,22,'Split 5 into 4 and 1. Rewrite 8 as a power of two.'],[56,0,17,22,'Combine the two terms with the same power before placing them.']],
 c54:[[15,25,10,31,'Read 101010 from the right. The first occupied place is worth two.']],
 'c54:1':[[45,25,11,31,'Read 11110101 from the right. This time the units place is occupied.']],
 'c54:2':[[11,53,24,32,'Hence means reuse the binary forms. Two factors of 16 shift eight places.'],[34,53,12,32,'The second term has only one factor of 16. Shift four places.']]
};
