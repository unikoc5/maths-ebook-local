import {M,row,btn,tile,times,note,bar,table} from './stage.js';
// Signed powers are kept separate until the teacher cancels them.
// A negative copy count takes the reciprocal of the entire group.
const groups={
1:[['6w^9',2,'6:1 w:9']],3:[['3u^3v^2',2,'3:1 u:3 v:2']],5:[['m/n^6',7,'m:1 n:-6']],
7:[['-3/(a^5 b^2)',3,'3:1 a:-5 b:-2',1]],
11:[['-2q^4',5,'2:1 q:4',1],['-q^3',1,'q:3',1]],15:[['7x^4x^7',2,'7:1 x:4 x:7']],
19:[['5',2,'5:1'],['-13',0,'13:1',1]],21:[['8/5',-2,'8:1 5:-1']],23:[['-3',-3,'3:1',1],['1/(9^{-2})',1,'3:4']],
25:[['1/t^3',-4,'t:-3']],29:[['15y^4',1,'3:1 5:1 y:4'],['2y^{-2}',1,'2:1 y:-2'],['3y^{-7}',-1,'3:1 y:-7']],
31:[['3p^2',-2,'3:1 p:2']],33:[['u^{-4}/v^3',4,'u:-4 v:-3']],37:[['x^8y^{13}',1,'x:8 y:13'],['xy^3',-4,'x:1 y:3']],
39:[['p^2 q^5',-2,'p:2 q:5'],['-p^{-4}q^{-1}',-1,'p:-4 q:-1',1]],
41:[['x^{-3}y^4/(7x^2y^{-5})',-3,'x:-3 y:4 7:-1 x:-2 y:5']],
43:[['h^3 k^{-2}',-4,'h:3 k:-2'],['h^6 k',1,'h:6 k:1']],
47:[['2a^6/b^2',3,'2:1 a:6 b:-2'],['-b^2/a^3',5,'b:2 a:-3',1]],
49:[['10u^2/v^{-3}',-2,'2:1 5:1 u:2 v:3'],['u^4/(8v^{-5})',-1,'u:4 2:-3 v:5']],
64:[['125^3',-2,'5:9'],['-25^{-2}',-5,'5:-4',1]],
77:[['M',2,'a:5 b:-3',1],['N',3,'a:4 2:-1 b:-2']],
};
const cues={
1:'The minus is outside the brackets. Copy only the 6 and the nine w factors.',
7:'The minus belongs to the numerator. Every copy contributes a negative sign.',
11:'Each bracket contributes its own signs. Count the negatives before multiplying.',
15:'The square copies both groups of x and the coefficient 7.',
19:'Follow the powers down by one. Dividing a non-zero number by itself leaves one.',
23:'Division by the reciprocal of 9 squared puts four factors of 3 upstairs.',
29:'The divisor turns over as a whole. Split 15 into 3 and 5 to see a common factor.',
39:'The minus belongs to the divisor. It survives the reciprocal.',
41:'In the original fraction the two groups of x belong below, both groups of y above. Flip the whole fraction before making three copies.',
47:'Count the signs in the second bracket separately from the powers of a and b.',
49:'Split 10 into 2 and 5 and 8 into three twos. Compare the twos across the bar.',
64:'Use 125 = 5³ and 25 = 5². Dividing by the second power reverses its exponent. Its minus sign remains.',
3:'Make a second copy. Each copy contributes one 3, three u factors and two v factors.',
5:'Each copy has one m above the bar and six n factors below. Follow the count as you add copies.',
21:'The minus tells us to exchange 8 and 5 first. The 2 then tells us how many copies to make.',
25:'Turning this fraction over moves all three t factors together. Now make four copies.',
31:'The minus moves both 3 and the pair of p factors below the bar. The square copies the group.',
33:'The negative power of u belongs below the bar with the v factors. Compare one copy with four.',
37:'The denominator contributes four copies of x and three y factors per copy. Match equal bases across the bar.',
43:'Flip the first bracket only. Compare its factors with the six h factors and one k in the second bracket.',
77:'M contributes five a factors above and three b factors below. N adds a factor of 2 below for each copy.'
};
const pow=(v,n)=>v+(n===1?'':'^{'+n+'}');
// Keep cancellation inside the bracket visible when the teacher repeats the reduced copy.
function quotient(q,s){
 const [base,up,down,power]=q===9?['m',7,2,4]:['b',4,9,3];
 const pairs=Math.min(up,down),k=s.k||0,reps=s.reps||1;
 const strip=n=>row(times(n,i=>'<span class="'+(i<k?'jout':'')+'">'+tile(M(base),i<pairs?0:1)+'</span>'));
 const reduced=n=>n===pairs?row(tile('1',3)):times(reps,j=>row(times(n-pairs,()=>tile(M(base),j%3))));
 const fraction=(a,b)=>'<div style="display:grid;justify-content:center"><div style="border-bottom:2px solid #16375c">'+a+'</div>'+b+'</div>';
 const lesson=k<pairs?'Choose a matching pair across the bar. Dividing a non-zero factor by itself gives one.':
  reps===1?'The crossed-out pairs each give one. The outside power tells us how many copies of the remaining group to make.':
  'Count the coloured rows. Each copy keeps its five factors '+(up>down?'above':'below')+' the bar.';
 return {title:'Cancel inside the bracket first',lead:lesson,
  visual:row(fraction(strip(up),strip(down)),k===pairs?'→':'',k===pairs?fraction(reduced(up),reduced(down)):'')+
   note(k<pairs?k+' of '+pairs+' pairs removed':reps+' of '+power+' copies   ·   '+(reps*5)+' factors of '+base),
  controls:row(k<pairs?btn('pair','Cancel one pair')+btn('clear','Cancel all pairs'):
   reps<power?btn('copy','Add one copy')+btn('all','Make '+power+' copies'):btn('one','Back to one copy')),
  change:key=>{if(key==='clear'||key==='pair')s.k=key==='clear'?pairs:k+1;else s.reps=key==='one'?1:key==='copy'?reps+1:power}
 }
}
function factor(q,s){
 const g=groups[q],exp=s.exp??0,flip=s.flip??false;
 if(q===19){
  const n=s.n??2;
  return {title:'Walk down one power',lead:cues[q],visual:row(tile(M('5^2'),2),'×',tile(M('(-13)^{'+n+'}')))+table(['Power','Value','Change'],[2,1,0,-1].filter(i=>i>=n).map(i=>[M('(-13)^{'+i+'}'),M(i<0?'-\\frac1{13}':String((-13)**i)),i<2?'÷ (−13)':'Start'])),controls:row(n>-1?btn('less','Divide by −13'):'',n<2?btn('more','Multiply by −13'):''),change:k=>s.n=n+(k==='less'?-1:1)}
 }
 if(q===77&&s.part)return sample(q,s);
 const negative=g.some(a=>a[1]<0),ready=!negative||flip;
 const total=Math.max(...g.map(a=>Math.abs(a[1]))),turns=exp||1;
 const counts={},signs=[];
 const formula=g.map(([name,n,data,minus],idx)=>{
  const reps=Math.min(turns,Math.abs(n)),rev=flip&&n<0;
  const symbols=data.split(' ').map(t=>{
   const [v,k]=t.split(':'),val=+k*(rev?-1:1);
   (counts[v]??=[0,0])[+(val<0)]+=Math.abs(val)*reps;
   return [v,val]
  });
  if(minus)signs.push(...Array(reps).fill('−'));
  const line=side=>symbols.filter(t=>side*t[1]>0).map(([v,k])=>pow(v,Math.abs(k))).join('\\cdot ')||'1';
  const one=(minus?'-':'')+(line(-1)==='1'?line(1):'\\dfrac{'+line(1)+'}{'+line(-1)+'}');
  return row(tile(M(pow('('+name+')',n)),idx),'→',times(reps,()=>tile(M(one),idx)),reps<Math.abs(n)?'…':'');
 }).join('');
 const cuts=s.cuts||{};
 const keys=Object.keys(counts);
 const band=side=>keys.map((v,i)=>{
  const n=counts[v][side],c=cuts[v]||0;
  if(!n)return '';
  return '<div class="jband">'+(n>12?tile(M(pow(v,n-c)),i%3):times(n,j=>'<span class="'+(j<c?'jout':'')+'">'+tile(M(v),i%3)+'</span>'))+'</div>';
 }).join('')||'1';
 const cancellable=keys.filter(v=>Math.min(...counts[v])>(cuts[v]||0));
 const side=j=>keys.map(v=>{const n=counts[v][j]-(cuts[v]||0);return n?pow(v,n):''}).filter(Boolean).join('\\cdot ')||'1';
 const plus=q===1?1:0;
 return {title:q===1?'Which part is squared?':q===41?'Turn over the whole group':q===77?'Build M² and N³':'Inside each power',parts:q===77?['(a) Factors','(b) Values']:[],
 lead:cues[q]||'Start with one copy of the base. The outer power tells you how many copies to make.',
 visual:formula+(ready?row((signs.length||plus)?tile((plus?'Outer −   ':'')+signs.join(' ')+'  →  '+((signs.length+plus)%2?'−':'+'),1):'',M('\\dfrac{'+side(0)+'}{'+side(1)+'}'))+
 '<div style="border-bottom:2px solid #244371">'+row(band(0))+'</div>'+row(band(1)):'')+
 note(!ready?'The tiles show one base before the reciprocal. Turn it over to apply the negative power.':turns<total?'Showing up to '+turns+' of '+total+' copies. Add another copy to compare the factor counts.':cancellable.length?'Strike matching pairs on opposite sides. Each pair has value one.':'Compare the factors above and below the bar. A missing product has value one.'),
 controls:row(!ready?btn('flip','Take the reciprocal'):turns<total?btn('more','Add a copy')+btn('all','Show all copies'):cancellable.map(v=>btn('pair:'+keys.indexOf(v),'Cancel a pair of '+v+'s')+ (Math.min(...counts[v])>1?btn('clear:'+keys.indexOf(v),'Cancel all '+v+' pairs'):'')).join('')),change:(k,i)=>{
 if(k==='flip')s.flip=true;else if(k==='more'||k==='all')s.exp=k==='more'?turns+1:total;else{const v=keys[i];s.cuts={...cuts,[v]:k==='clear'?Math.min(...counts[v]):(cuts[v]||0)+1}}
 }}
}
const bases={
53:[['3^n','3',1,0],['4^n','4',1,0]],55:[['4^{3n}','4',3,0],['16^n','4',2,0]],57:[['8^{n+1}','2',3,3],['4','2',0,-2]],59:[['3^{n+4}','3',1,4],['9^{n-1}','3',2,-2],['27^{n+1}','3',-3,-3]],
63:[['8^n','2',3,0],['2^{3n}','2',3,0],['2^{2n}','2',-2,0]],
67:[['36^{200}','6',0,400],['(6^{101})^2','6',0,202]],
69:[['3^{300}','3',0,300],['8^{100}','2',0,300]],
71:[['(1/8)^{1345}','2',0,-4035],['4^{2020}','2',0,4040]],
73:[['3^{30}','3',0,30],['9^{20}','3',0,40],['81^8','3',0,32]],
77:[['a^{22}','2',0,44],['2^3','2',0,-3],['b^{12}','2',0,-36]],
78:[['(4/9)^{n+2}','2/3',2,4],['(3/2)^{n-1}','2/3',-1,1]]
};
function sample(q,s){
 const n=s.n??(q===78?1:2),a=bases[q],v=a.map(([,b,m,h])=>m*n+h),top=Math.max(1,...v.map(Math.abs)),param=a.some(t=>t[2]);
 const expanded=s.exp||{},pair=q===53||q===69;
 let art=a.map(([name,b,m,h],j)=>row(btn('open:'+j,M(name),expanded[j]),expanded[j]?'→ '+tile(M(pow('('+b+')',Math.abs(v[j]))),j):'',q===78?['Left','Right'][j]:q===63&&j===1?'Add':[55,67,73].includes(q)||pair?'':v[j]<0?'Below':'Above')).join('');
 if(q===78)art=a.map(([name,b],j)=>row(tile(M(name),j),'=',tile(M(pow('('+b+')',v[j])),j))).join('');
 else if(pair)art+=row(times(Math.min(6,v[0]),()=>tile('3')+tile(a[1][1],1)),v[0]>6?'…':'')+note('Pair one factor of each colour at a time. There are '+v[0]+' such pairs.');
 else if(q===63)art+=row(tile('One group of '+2**(3*n)),'+',tile('One group of '+2**(3*n),1))+note('Two equal groups. Change n to see why the sum doubles the group size.');
 if(!pair&&q!==63)art+=a.map(([name],j)=>bar(M(name),Math.abs(v[j])*100/top,expanded[j]||q===78?(q===78?v[j]:Math.abs(v[j]))+(q===78?' index':' factors'):'?',j)).join('');
 if(q===57&&s.double)art+=row(times(2,()=>tile(M('2^{'+v[0]+'}\\div 2^2'))))+note('Each copy loses two factors of 2. The outer square repeats the whole group.');
 if(q===59&&s.balance)art+=row(tile((v[0]+v[1])+' above'),tile(-v[2]+' below',1))+note('Cancel one matching pair at a time. Which side keeps a factor as n changes?');
 if(q===71&&s.cancel)art+=row(tile('4 035 pairs removed',3),times(5,()=>tile('2',1)));
 const hint={55:'Open 16 to see two factors of 4. Increase n and compare the two counts of fours.',67:'Rewrite 36 as two sixes. The second bracket doubles the count of 101 sixes.',57:'The bars show one bracket. The outside square duplicates the entire bracket.',59:'Change n to see whether the difference between the top two counts and the bottom count changes.',71:'The bars look almost equal. Cancel the common part to magnify the gap.',73:'Compare exponents after rewriting every base as 3. Read the longest bar first.',77:'For a = 4 and b = 8, count powers of 2 from the top and bottom separately.',78:'Vary n. The two sides agree when the signed exponents agree.'};
 return {title:pair?'Pair factors across bases':q===63?'Two groups or a product?':q===78?'Balance the exponents':'Count the powers',parts:q===77?['(a) Factors','(b) Values']:[],lead:hint[q]||'Tap a term to reveal its base and factor count. Compare how the counts change together.',
 visual:(param?row(tile('n = '+n,2)):'')+art,
 controls:row(param?btn('dec','Lower n')+btn('inc','Raise n'):'',q!==78?btn('all','Rewrite all terms'):'',q===57?btn('double','Duplicate the bracket',s.double):q===59?btn('balance','Compare totals',s.balance):q===71?btn('gap','Magnify difference',s.cancel):''),
 change:(k,i)=>{if(k==='inc'||k==='dec')s.n=Math.min(6,Math.max(q===78?-5:1,n+(k==='inc'?1:-1)));else if(k==='double'||k==='balance')s[k]=!s[k];else if(k==='gap')s.cancel=!s.cancel;else s.exp=k==='all'?{0:true,1:true,2:true}:{...expanded,[i]:!expanded[i]}}}
}
function challenge(q,s){
 if(q===80){
  const vals=['p','q','k'].map((a,i)=>s[a]??1),w=[2*vals[0],-vals[1],3*vals[2]],slope=w.reduce((a,b)=>a+b);
  return {title:'Make the exponent balance',lead:'Use 2/5 as the base. The reciprocal 2.5 moves the exponent in the opposite direction. Try to make the total zero.',
   visual:table(['Power','Adjust','Contribution'],['p','q','k'].map((v,i)=>[M(['(4/25)^p','2.5^q','(8/125)^k'][i]),row(btn('down:'+i,'−'),v+' = '+vals[i],btn('up:'+i,'+')),tile(w[i],i)]))+row(M('(2/5)^{'+slope+'}'),slope===0?'= 1':'')+row(...(s.saved||[]).map(a=>tile(a,2))),
   controls:row(!slope?btn('save','Keep these values'):''),change:(k,i)=>{const v='pqk'[i];if(k==='save')s.saved=[...new Set([...(s.saved||[]),'(p, q, k) = '+vals.join(', ')])];else s[v]=vals[i]+(k==='up'?1:-1)}}
 }
 const rows=s.part?[[4,-8,30], [5,-8,40],[3,-8,15]]:[[1,3,5],[-1,-3,-5],[1,-3,5],[-1,3,-5]];
 const on=s.on||{};
 return {title:s.part?'Trace the exponent of each base':'Find matching brackets',parts:['(a)','(b)'],lead:s.part?'Open each row. The reciprocal changes the signs of all exponents in the divisor.':'Remove the lowest power from each sum. Compare the remaining powers in ascending order.',
 visual:s.part?table(['Base','First group','Inverted divisor','Net index'],rows.map(([a,b,c],i)=>[btn('open:'+i,['3','y','z'][i],on[i]),M(a+'('+b+')'),c,on[i]?tile(a*b+c,i):'–']))+note('The factor 5 stays below the bar. For z the inverted divisor contributes 20 − 5.'):
 rows.map((r,i)=>{const m=Math.min(...r);return row(btn('open:'+i,['I · Top','I · Bottom','II · Top','II · Bottom'][i],on[i]),on[i]?tile(M(pow('x',m)),2):'',tile(M((on[i]?'(':'')+r.map(x=>x-(on[i]?m:0)).sort((a,b)=>on[i]?a-b:0).map(k=>k?pow('x',k):'1').join('+')+(on[i]?')':'')),Math.floor(i/2)))}).join(''),
 change:(k,i)=>s.on={...on,[i]:!on[i]}}
}
export function indices(q,s){return q===9||q===10?quotient(q,s):groups[q]?factor(q,s):bases[q]?sample(q,s):q===79||q===80?challenge(q,s):null}

