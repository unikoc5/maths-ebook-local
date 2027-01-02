import {factorFilm} from './factor-film.js';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const plain=s=>String(s||'').replace(/\[\[[^|]+\|([\s\S]*?)\]\]/g,'$1').replace(/\*\*/g,'').replace(/\\\$/g,'$').trim();
function unwrap(s,pattern){
 let m;
 while((m=pattern.exec(s))){
  let i=m.index+m[0].length,n=1,j=i;
  for(;j<s.length&&n;j++){if(s[j]==='{')n++;if(s[j]==='}')n--}
  if(n)break;
  s=s.slice(0,m.index)+(m[0].startsWith('\\phantom')?'':s.slice(i,j-1))+s.slice(j);
 }
 return s;
}
const clean=s=>unwrap(String(s||''),/\\(?:htmlClass\{[^}]+\}|phantom|underline)\s*\{/).replace(/^(?:\\(?:qquad|quad|enspace)\s*)+/,'').trim();
function inline(t,math){
 let text=String(t).replace(/\\\$/g,'£').replace(/\[\[[^|]+\|([\s\S]*?)\]\]/g,'$1').replace(/\*\*/g,'');
 if((text.match(/\$/g)||[]).length%2)text=text.replace(/\$(?=\d+(?:\.| |$))/g,'£');
 return text.split('$').map((s,i)=>i%2?math(clean(s.replaceAll('£','\\$'))):esc(s.replaceAll('£','$'))).join('');
}
const clamp=x=>Math.min(1,Math.max(0,x));
function branches(children,prefix=[]){
 return children.flatMap(node=>Array.isArray(node)?branches(node[1],prefix.concat(node[0])):[prefix.concat(node)]);
}
function chart(table,tree){
 if(tree){
  const paths=branches(tree.kids);
  const labels=tree.cols||[];
  return {paths,lines:paths.map(p=>p.concat(p.join(''))),labels,head:false,tree:true};
 }
 return {lines:table.rows,head:!!(table.left||table.top||table.rows[0][0]===''&&!table.u),table};
}
function rule(key,t){
 const same=s=>s.replace(/[^A-Z]/g,'').slice(0,2);
 const cost=s=>Number(s.match(/\$(\d+)/)?.[1]);
 return ({
  'jm30b:q7b':s=>t===1?/^T[246]$/.test(s):/^H[12]$/.test(s),
  'jm30b:q8b':s=>s==='PB'||s==='BP','jm30b:q9b':s=>s==='GB'||s==='BG',
  'jm3031:q12':s=>s.startsWith('A,')||s.endsWith('C'),
  'jm3031:q11':s=>s[0]!==s[1],'jm3031:q16':s=>+s<9,'jm3031:q17':s=>+s>2,
  'jm3031:q18':s=>+s<48,'jm3031:q19':s=>+s===13,
  'jm3031:s8':s=>t>1?cost(s)<=10:cost(s)===15,'jm3031:s9':s=>+s>24,
  'jm3031:s10':s=>t>1?!/^(RR|YY)/.test(s)&&cost(s)<20:cost(s)>15,
  'jm30b:q10':s=>same(s)==='WW','jm30b:q13':s=>+s<88,
  'jm30b:q14':s=>t>1?s.includes('B'):same(s)[0]===same(s)[1],
  'jm30b:q17':s=>t>1?cost(s)<20:cost(s)>15
 })[key];
}
function paintChart(c,key,i,f,progress){
 const {lines,head,tree,labels}=c, start=Number(head);
 const n=lines.length-start,cols=lines[0].length;

 const j=c.events.filter(k=>k<=i).length;
 const secondPart=key==='jm3031:s10'&&i>=6;
 const check=!(secondPart&&j===1)&&j&&rule(key,j+(c.offset||0)),focus=clamp(i-c.events[j-1]+f);
 let html='';
 if(tree){
  const W=600,H=Math.max(290,lines.length*29+48),dx=(W-28)/cols,dy=(H-44)/lines.length;
  const tx=(x,y,s,size,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" dominant-baseline="central" fill="'+c+'">'+esc(plain(s))+'</text>';
  labels.forEach((s,k)=>html+=tx((k+.5)*dx+12,16,s,Math.min(17,dx*1.55/(s.length||1)),'#425c73'));
  function node(list,d,offset,fromX,fromY){
   const groups=new Map();
   for(let row of list){const k=row[d];if(!groups.has(k))groups.set(k,[]);groups.get(k).push(row)}
   for(const [s,group] of groups){
    const x=(d+.5)*dx+12,y=42+(offset+group.length/2)*dy,ink=d===cols-1?'#04765d':'#185bac';
    const p=clamp((progress*n-offset)*1.5-d*.16);
    html+='<g opacity="'+p+'"><line x1="'+fromX+'" y1="'+fromY+'" x2="'+(fromX+(x-24-fromX)*p)+'" y2="'+(fromY+(y-fromY)*p)+'" stroke="#7e97ac" stroke-width="1.8"/>'+tx(x,y,s,Math.min(23,dx*1.44/Math.max(1,String(s).length)),ink)+'</g>';
    if(d+1<cols)node(group,d+1,offset,x+23,y);
    offset+=group.length;
   }
  }
  node(lines,0,0,3,H/2+18);
  return '<svg class="s2s-viz" viewBox="0 0 600 '+H+'">'+html+'</svg>';
 }
 let count=0;
 for(let r=0;r<lines.length;r++)for(let k=0;k<cols;k++){
  const s=plain(lines[r][k]),h=head&&(!r||!k),a=h?1:clamp((progress*n-r+start)*1.7-k/cols*.6);
  const yes=!h&&s&&check&&check(s)&&focus*n>=r-start;
  if(yes)count++;
  const skip=!h&&(s===''||(secondPart&&/^(RR|YY)/.test(s)));
  html+='<div class="'+(h?'axis':skip?'ruled':yes?'hit':'')+'"><span style="opacity:'+a+'">'+esc(skip?'×':s)+'</span></div>';
 }
 return '<div class="sample-space"><div>'+esc([c.table.left,c.table.top].filter(Boolean).join('  ×  '))+'</div><div class="outcomes" style="--cols:'+cols+';--rows:'+lines.length+'">'+html+'</div><div>'+(check?'Matching outcomes &nbsp; <b>'+count+'</b>':'&nbsp;')+'</div></div>';
}
const special={
 'jm1517:a1':['\\angle QPR=\\angle SPR','\\angle QRP=\\angle SRP','PR=PR\\quad\\text{(common side)}','\\triangle PQR\\cong\\triangle PSR\\quad\\text{(ASA)}','\\text{Answer C}'],
 'jm12d:q17':['(2-1)(2+1)=2^2-1','(4-1)(4+1)=4^2-1','(2^2-1)-(4^2-1)=2^2-4^2','2^2-4^2=(2-4)(2+4)=-2(2+4)','6^2-8^2=-2(6+8)','98^2-100^2=-2(98+100)','= -2(2+4+6+8+\\cdots+98+100)','= -2\\times2(1+2+\\cdots+50)','= -4\\times\\dfrac{50\\times51}{2}=-5100'],
 'jm12c:q59':['(x-1)(x+1)=x^2-1','(x^2-1)(x^2+1)','= (x^2)^2-1^2','= x^4-1']
};
export function buildRows(book,q,guide,sol){
 const key=book+':'+q,rows=[],charts=[];
 if(guide.working?.length)return {rows:guide.working.map(w=>({m:clean(w.tex),cue:w.why,tag:w.label})),charts};
 if(special[key])return {rows:special[key].map(m=>({m})),charts};
 let part='';
 const add=(r)=>{
  if(!r.t&&!r.m)return;
  if(r.t&&/^\$[^$]+\$$/.test(r.t.trim())){r.m=clean(r.t.trim().slice(1,-1));delete r.t}
  if(part)r.part=part,part='';
  if(r.m||r.t)rows.push(r);
 };
 for(const s of sol?.boxes?.flatMap(b=>b.steps||[])||[]){
  if(s.h){part=plain(s.h);continue}
  if((s.table||s.tree)&&book.startsWith('jm30')){
   const c=chart(s.table,s.tree);c.offset=charts.length;c.first=rows.length;c.events=[];
   const from=Number(c.head),list=c.lines.slice(from);
   const solo=sol.boxes.flatMap(b=>b.steps||[]).length===1;
   const sets=solo?list.map(r=>[r]):c.tree?[...new Set(list.map(r=>r[0]))].map(x=>list.filter(r=>r[0]===x)):[list.slice(0,1),list.slice(1)].filter(t=>t.length);
   let total=0;
   c.ends=[0];
   sets.forEach((set,z)=>{
    const all=set.flatMap(r=>c.tree?[r.at(-1)]:r.slice(from).filter(Boolean));
    const num=all.length;total+=num;c.ends.push(c.ends.at(-1)+set.length);
    const cue=c.tree?'Follow each branch from left to right. Count each complete path once.':solo?'Keep the first choice fixed. Read the possible second choices across this row.':'Each cell pairs one row choice with one column choice. Exclude crossed cells.';
    add({m:solo?'\\text{Row '+(z+1)+'}\\quad '+all.map(s=>'\\mathrm{'+s+'}').join(',\\; '):'\\text{Outcomes}\\quad '+(z?(total-num)+'+'+num+'=':'')+total,cue,tag:c.tree?'Follow the branches':'Build the sample space'});
   });
   if(solo)add({m:'\\text{Total outcomes}='+total,cue:'Count the possible cells once each.'});
   c.beats=sets.length;charts.push(c);continue;
  }
  if(s.table){
   for(const row of s.table.rows||[]){
    const t=row.filter(Boolean).join('   ').trim();
    if(t)add({t,cue:plain(s.r)});
   }
   continue;
  }
  if(s.t){
   const c=charts.at(-1);
   if(c&&/in which|different letters|total is|total wrapping|are of the same|at least one|pays more/i.test(plain(s.t)))c.events.push(rows.length);
   add({t:s.t,cue:plain(s.r)});
  }
  if(s.m){
   const m=clean(s.m);
   const chunks=m.length>76&&!/\\(?:begin|left|right)/.test(m)?m.split(/\s*\\(?:qquad|implies)\s+/):[m];
   for(const z of chunks)add({m:z,cue:plain(s.r)});
  }
 }
 return {rows,charts};
}
export function makeProof(book,q,g,sol,url,math){
 if(book==='jm25a')return factorFilm(q,math);
 const {rows,charts}=buildRows(book,q,g,sol);
 if(book==='jm30b'&&/^q[789]b$/.test(q)){
  const data={q7b:['H1 H2 H3 H4 H5 H6','T1 T2 T3 T4 T5 T6'],q8b:['PP PB PO','BP BB BO','OP OB OO'],q9b:['- GY GB','YG - YB','BG BY -']}[q];
  const c=chart({u:true,rows:data.map(line=>line.split(' ').map(x=>x==='-'?'':x))});
  Object.assign(c,{first:0,beats:1,ends:[0,c.lines.length],events:q==='q7b'?[1,4]:[1]});
  charts.push(c);
 }
 if(!rows.length)return;
 const pure=/^jm1[23]/.test(book);
 const crop=book==='jm01a'||book==='jm05a'?[0,1]:book==='jm09a-v2'?[0,.488]:book==='jm05b'?[.38,1]:/^jm07/.test(book)?[.36,1]:/^jm(00|01|02|03|09|10|15[abcd])/.test(book)?[0,.579]:/^jm08/.test(book)?[0,.5]:/^jm14/.test(book)?[0,.575]:[0,1];
 const footage=!pure&&!charts.length&&g.src?{url,crop,stops:g.stops}:null;
 const title=charts.length?'Possible outcomes':pure?'Algebra':/^jm(05|07|08|09|14|15|28|29)/.test(book)?'Geometric reasoning':book.startsWith('jm30')?'Probability':'Working';
 const cue=i=>rows[i].cue||rows[i].tag||'';

 return {id:book+q,eq:rows.map(r=>r.m||r.t),title,note:'',pure,footage,
  duration:i=>Math.min(9800,4350+(rows[i].t?.length||0)*32+(rows[i].m?.length||0)*15+(charts.some(c=>i>=c.first&&i<c.first+c.beats)?1400:0)),
  describe:cue,label:i=>rows[i].tag||title,
  pairRow(i,math){
   const r=rows[i];
   return (r.part?'<b class="proof-part">'+esc(r.part)+'</b>':'')+(r.m?math(r.m):'<div class="proof-text">'+inline(r.t,math)+'</div>');
  },
  paint(i,f){
   const c=charts.findLast(c=>i>=c.first);
   if(!c)return '';
   const k=i-c.first, t=k>=c.beats?1:(c.ends[k]+f*(c.ends[k+1]-c.ends[k]))/c.ends.at(-1);
   return paintChart(c,book+':'+q,i,f,t);
  },charts
 };
}
