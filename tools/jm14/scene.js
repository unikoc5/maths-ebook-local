// Drawing commands shared by the vector board and the Manim scenes.
const MINT='#54E4C0',GOLD='#FFCA68',SKY='#78BCFF',PINK='#FF8790',LILA='#C4A0FF',WHITE='#F1F7FF',MUTE='#A1BACA',RULE='#385167',NIGHT='#0C1D30',palette=[MINT,GOLD,SKY,PINK,LILA];
const chars=q=>[...q.replace('!','')], arc=(p,r,a,size)=>Array.from({length:Math.ceil(Math.abs(size)/4)+2},(_,j,v)=>at(p,a+size*j/(Math.ceil(Math.abs(size)/4)+1),r));
function wedge(points,k){
 const [a,b,c]=chars(k).map(v=>points[v]);let r=ang(b,a),q=diff(ang(b,c)-r);
 if(k.startsWith('!'))q-=Math.sign(q)*360;
 return [b,q<0?r+q:r,Math.abs(q)]
}
function bounds(points){
 const z=Object.values(points),axis=i=>[Math.min(...z.map(p=>p[i])),Math.max(...z.map(p=>p[i]))],[[l,r],[b,t]]=[axis(0),axis(1)],m=Math.min(544/(r-l),330/(t-b));
 return Object.fromEntries(Object.entries(points).map(([k,[x,y]])=>[k,[380+m*(x-(l+r)/2),265+m*(y-(t+b)/2)]]))
}
function projection(p,a,b){const [x,y]=sub(b,a),[u,v]=sub(p,a);return (u*x+v*y)/(x*x+y*y||1)}
function decorate(d,i,small=false){
 const p=boardPoints(d);
 if(small)for(const k in p)p[k]=[225+(p[k][0]-380)*.615,265+(p[k][1]-265)*.615];
 const text={},cuts=[],taken=[],lines=[];
 for(const edge of d.edges){const pts=chars(edge);pts.slice(1).forEach((k,j)=>lines.push([p[pts[j]],p[k]]))}
 for(let j=0;j<=i;j++)if(d.shots[j]?.type==='cut'){cuts.push(...d.shots[j].args);for(const st of d.shots[j].args)lines.push(chars(st).map(k=>p[k]))}
 const hidden=(d.hidden||'').split('').filter(k=>!cuts.some(a=>a.includes(k)));
 const spots=Object.fromEntries(Object.entries(d.spots).map(([k,v])=>[k,{...v}]));
 for(let j=0;j<=i;j++)for(const [k,value] of Object.entries(d.shots[j]?.reveal||{}))spots[k]={value,c:spots[k]?.c??2};
 const occupied=q=>Object.values(p).map(x=>dist(q,x));
 function pick(anchor,w,h,options){
  let best,score=Infinity;
  for(const [q,pen] of options){
   const [x,y]=q; if(x<w/2+6||x>(small?427:754)-w/2||y<h/2+6||y>524-h/2)continue;
   let loss=pen;
   for(const [a,b,W,H] of taken){
    const X=(w+W)/2+5-Math.abs(x-a),Y=(h+H)/2+4-Math.abs(y-b);
    if(X>0&&Y>0)loss+=400+X*Y
   }
   for(const [a,b] of lines){
    const t=clamp(projection(q,a,b)),v=mid(a,b,t),D=dist(v,q);
    const projected=(w*Math.abs(v[0]-x)+h*Math.abs(v[1]-y))/(2*(D||1));
    if(D<projected+5)loss+=22+35*(projected+5-D);
   }
   for(const r of occupied(q))if(r<Math.min(w,26)/2+9)loss+=140;
   if(loss<score){best=q;score=loss}
  }
  const q=best||anchor;taken.push([...q,w,h]);return q;
 }
 if(!d.noLetters)for(const [k,b] of Object.entries(p)){
  if(hidden.includes(k)||d.unlabel?.includes(k))continue;
  const start=ang([small?225:380,265],b),opts=[];
  for(let r of [24,32,42])for(let a=0;a<360;a+=15)opts.push([at(b,a,r),Math.abs(diff(start-a))*.22+(r-24)*2.8]);
  text[k]=[pick(b,20,24,opts),k,WHITE,23]
 }
 const labels={};
 for(const [k,item] of Object.entries(spots)){
  if(!item.value)continue;
  const [b,a,v]=wedge(p,k),r0=radius(p,k),ang0=a+v/2;
  const width=13.4*item.value.replaceAll('^{\\circ}','o').replaceAll('\\,','').length+8;
  let opts=[];
  for(const r of [r0+31,r0+45,r0+60,r0+78,r0+104,r0+126])for(const tilt of [0,12,-12,24,-24,38,-38,68,-68,115,-115,160,-160,180]){
   const q=at(b,ang0+tilt,r);
   opts.push([q,(r-r0-20)*.8+Math.abs(tilt)*1.45+((Math.abs(tilt)>v/2)?75:0)])
  }
  const q=pick(b,width,25,opts),c=palette[item.c];
  labels[k]=[q,item.value,c,24,Math.abs(diff(ang(b,q)-ang0))>Math.min(30,v/2)||dist(q,b)>r0+68?at(b,ang0,r0*.83):null];
 }
 return {text,labels,cuts,hidden,spots};
}
function radius(p,k){
 const [a,b,c]=chars(k).map(l=>p[l]);
 return Math.max(15,Math.min(53,.36*dist(b,a),.36*dist(b,c)));
}
function scene(d,i,t,measure=false){
 const out=[],sc=d.shots[i]||{},kind=sc.type,args=sc.args||[];
 const line=(points,col=WHITE,w=2.6,alpha=1,fill=0)=>{if(alpha>.004||fill>.004)out.push(['L',points,col,w,alpha,fill])};
 const dot=(p,r,col,opacity=1)=>out.push(['C',p,r,col,opacity]);
 const word=(p,v,col=WHITE,h=24,alpha=1)=>{if(alpha>.01)out.push(['T',p,v,col,h,alpha])};
 const dash=(a,b,c=MUTE,w=1.6,alpha=1)=>{let n=Math.ceil(dist(a,b)/13);for(let j=0;j<n;j++)line([mid(a,b,j/n),mid(a,b,(j+.55)/n)],c,w,alpha)};
 function sector(b,r,a,v,c,opacity=1){
  if(v<.025||opacity<.01)return;
  let curve=arc(b,r,a,v);
  line([b,...curve,b],c,1.8,.85*opacity,.29*opacity);
  line(curve,c,3.5,opacity);
 }
 function arrow(a,b,c,alpha=1){
  const u=ang(a,b);line([at(b,u-153,10),b,at(b,u+153,10)],c,2,alpha)
 }
 const time=(a,b)=>ease((t-a)/(b-a));
 const compact=['half','whole','split','pairs','compare','collect','count'].includes(kind);
 const size=compact?time(0,.23):0, shrink=1-.385*size;
 const map=q=>[380-155*size+(q[0]-380)*shrink,265+(q[1]-265)*shrink];
 const bp=boardPoints(d),p=Object.fromEntries(Object.entries(bp).map(([k,v])=>[k,map(v)]));
 const special={line,dot,word,dash,sector,arrow,time,out};
 if(d.special){drawSpecial(d,i,t,special);return out}
 d.memo??={};
 const di=i<0?-1:t<.87?i-1:i,deck=d.memo[di]??=decorate(d,di),future=d.memo[i]??=decorate(d,i);
 const {text,labels,spots}=deck;
 const small=size?(d.memo['s'+di]??=decorate(d,di,true)):null;
 const dest=(k,q,isText)=>size?mid(q,(isText?small.text[k]:small.labels[k])[0],size):q;
 const W=k=>wedge(p,k),get=k=>chars(k).map(a=>p[a]);
 const color=k=>palette[future.spots[k]?.c??deck.spots[k]?.c??2];
 const base=(k,c=color(k),opacity=1)=>{let [b,a,v]=W(k);sector(b,radius(p,k),a,v,c,opacity)};
 const stroke=(k,c=WHITE,w=2.8,alpha=1)=>line(get(k),c,w,alpha);
 const poly=(k,c,alpha=1)=>line(get(k+k[0]),c,2,.7*alpha,.16*alpha);
 const labelsCol=[];
 // A shaded face shows which triangle is in use, without obscuring its construction.
 if(d.face)for(const f of d.face.split(' '))line(get(f+f[0]),SKY,1,.14,.055);
 for(const k of d.edges)stroke(k,'#D5E6F4',2.85);
 for(const k of future.cuts){
  const [a,b]=get(k),u=kind==='cut'&&args.includes(k)?time(.12,.78):1;
  dash(a,mid(a,b,u),GOLD,2.8);
  if(u<1)dot(mid(a,b,u),5,GOLD);
 }
 for(const z of d.marks){
  const [a,b,c]=get(z.slice(1)),g=mid(a,b),beta=ang(a,b);
  if(z[0]==='>')arrow(a,g,MINT);
  if(z[0]==='=')line([at(g,beta+65,8),at(g,beta-115,8)],MINT,2.9);
  if(z[0]===':'){
   const q=at(b,ang(b,a),14),r=at(b,ang(b,c),14);line([q,add(q,sub(r,b)),r],MUTE,2)
  }
 }
 for(const k in spots)base(k,color(k),.65);
 const fan=(letters,u)=>{
  const a=get(letters),n=a.length-2;
  for(let j=0;j<n;j++){
   let m=ease(u*n-j);
   if(m<=0)continue;
   let b=a[j+1],c=a[j+2],e=mid(b,c,m);
   line([a[0],b,e,a[0]],palette[j%5],2,.95,.23);
   if(n<=8&&m>.9)word(mul(add(add(a[0],b),c),1/3),''+(j+1),WHITE,18);
  }
 };
 const fromTo=(k,to,angle,u,col,rad)=>{
  let [a,start,v]=W(k);
  const rev=kind==='return';
  if(d.moves)d.moves.push({k,from:rev?to:a,to:rev?a:to,col,rad:rev?rad:radius(p,k),angle:rev?angle:start,v});
  if(d.locked?.[k]!==undefined)u=rev?1-d.locked[k]:d.locked[k];
  const drag=d.drag?.k===k?d.drag:null;
  if(drag)u=rev?1-drag.u:drag.u;
  let b=mid(a,to,u),r=blend(radius(p,k),rad,u);
  let dir=ang(a,to);
  b=at(b,dir+(a[0]<to[0]?90:-90),Math.sin(Math.PI*u)*Math.min(60,dist(a,to)*.18));
  if(drag){
    b=drag.at;
    line(arc(rev?a:to,(rev?radius(p,k):rad)+5,rev?start:angle,v),col,4,.9);
    dash(b,rev?a:to,col,1.5,.6);
  }
  sector(b,r,start+diff(angle-start)*u,v,col,.95);
  if(u>0&&u<1)dot(b,3.5,col);
 };
 if(kind==='fit'||kind==='move'||kind==='return'){
  const [target,...parts]=args,[b,a,v]=W(target),r=radius(p,target);
  line(arc(b,r+5,a,v),SKY,2.5,.86);
  let angle=a;
  parts.forEach((k,j)=>{
   const u=(d.id==='A3'&&i===1&&j===0)?1:time(.1+.28*j/parts.length,.73+.17*j/parts.length),c=(j&&color(k)===color(parts[j-1]))?GOLD:color(k);
   base(k,c,.93);
   fromTo(k,b,angle,kind==='return'?1-u:u,c,r);angle+=W(k)[2];
  });
 }
 if(['half','whole','split','collect'].includes(kind)){
  const half=kind==='half',unit=kind==='split',turn=unit?W(args[0])[2]:half?180:360;
  const b=[586,half?202:275],r=123,a=unit?(90-turn/2):0;
  line(arc(b,r,a,turn),RULE,2,size);
  if(half)line([[440,202],[732,202]],MUTE,2,size);
  for(let j=0;j<=turn;j+=10)line([at(b,a+j,r+5),at(b,a+j,r+(j%30?9:14))],MUTE,1.2,.6*size);
  let phi=a;
  if(unit){
   const [k,n]=args;
   fromTo(k,b,a,time(.17,.53),color(k),r);
   for(let j=0;j<n;j++){
    const u=time(.46+j/n*.3,.68+j/n*.3);
    sector(b,r,a+j*turn/n,turn/n,d.id==='A3'?(j===0?MINT:GOLD):palette[j%2],u);
    word(at(b,a+(j+.5)*turn/n,r*.72),d.id==='A3'?'y':d.id==='A7'||d.id==='B3'||d.id==='A29'?'x':tex(fmt(turn/n)+'°'),WHITE,21,u)
   }
  }else{
   for(const [j,k] of args.entries()){
    const u=time(.18+j/args.length*.44,.61+j/args.length*.37);
    fromTo(k,b,phi,u,((j&&color(k)===color(args[j-1]))?palette[(palette.indexOf(color(k))+j)%5]:color(k)),r);phi+=W(k)[2];
   }
  }
  if(half&&d.id==='B36'&&args[0]==='ABD'){
   sector(b,r+2,174,6,PINK,time(.76,.97));
   word([449,253],tex('6°'),PINK,21,time(.78,.96))
  }
  dot(b,4,WHITE,size);word([586,93],tex(fmt(turn)+'°'),WHITE,31,size);
 }
 if(kind==='fold'){
  const [a,b,c]=get(args[0]),m=mid(a,c),h=ang(b,m);
  dash(b,m,GOLD,2.4);const u=time(.12,.82),q=mid(a,c,(1-cos(u*180))/2);
  line([b,c,m,b],SKY,2,.75,.12);
  line([b,q,m,b],MINT,3,1,.38);
  line([b,q],MINT,4.2);dot(q,5,MINT);
  const n=at(b,h,dist(b,m)*.65);
  line(arc(n,Math.min(34,dist(m,c)*.4),h+90,180*u),GOLD,2.2,.82);
  if(args[1])base(args[1],GOLD,u)
 }
 if(kind==='slide'){
  const [a,b,c]=args,[p0,p1]=get(a),[q0,q1]=get(b),[g,h]=get(c),u=time(.1,.78);
  const shift=mul(sub(h,g),u);
  stroke(c,SKY,3);stroke(a,MINT,3);stroke(b,GOLD,3);
  line([add(p0,shift),add(p1,shift)],MINT,4.5);
  dot(add(g,shift),5,MINT)
 }
 if(kind==='spin'){
  const [A,B,C]=get(args[0]),o=mul(add(add(A,B),C),1/3),q=time(.06,.89);
  const pts=[A,B,C,A].map(k=>at(o,ang(o,k)+120*q,dist(o,k)));
  line(pts,MINT,3,1,.21);dot(o,4,GOLD);pts.slice(0,3).forEach((k,j)=>dot(k,6,palette[j]))
 }
 if(kind==='fan')fan(args[0],time(.06,.9));
 if(kind==='sweep'){
  const [k]=args,[b,a,v]=W(k),u=time(.1,.88);
  sector(b,radius(p,k)*1.35,a,v*u,color(k));dot(at(b,a+v*u,radius(p,k)*1.35),4.7,color(k))
 }
 if(kind==='bars'||kind==='pairs'||kind==='compare'){
  const vals=args.map(Number),u=time(.13,.85);
  if(kind==='pairs'){
   const [x,y]=vals,unit=1.65;
   [[0,0,0,0],[0,x,1,0],[0,2*x,0,x],[1,0,2,0],[1,x,1,x],[1,x+y,2,x]].forEach(([a,b,c,e],j)=>{
    const v=[0,1,3].includes(j)?x:y,h=355-72*blend(a,c,u),z=471+unit*blend(b,e,u);
    line([[z,h],[z+unit*v-2,h]],v===x&&[0,1,3].includes(j)?GOLD:PINK,30,size);
    word([z+unit*v/2,h],[0,1,3].includes(j)?'x':'y',NIGHT,20,size)
   })
  }else if(kind==='compare'){
   vals.forEach((v,j)=>{let a=[454,vals.length===5?440-80*j:350-79*j];line([a,at(a,0,v*(265/Math.max(...vals))*u)],palette[j],10,size);word([570,a[1]-29],tex(v+'°'),WHITE,22,size)})
  }
 }
 if(kind==='focus')args.forEach((k,j)=>{if(k.length===2)stroke(k,palette[j],4,time(.03,.62));else base(k,color(k),time(.05,.78))});
 if(d.dim){
  const [k,n,m]=d.dim;
  for(const seg of [k,m]){
   const [a,b]=get(seg),u=ang(a,b)+90,hint=seg===k||i===3&&t>.88?tex(n+';\\mathrm{cm}'):tex('z;\\mathrm{cm}');
   let r=mid(a,b);
   word(at(r,u,73),hint,MINT,22*(1-.15*size))
  }
 }
 for(const [k,q] of Object.entries(p))if(!future.hidden.includes(k)&&!d.unlabel?.includes(k))dot(q,3.4,WHITE,deck.hidden.includes(k)?time(.77,.94):1);
 for(const [k,[q,v,c,h]] of Object.entries(text))word(dest(k,q,true),v,c,h*(1-size*.14));
 for(let [k,[q,v,c,h,e]] of Object.entries(labels)){
  const g=dest(k,q,false),point=size>.5?small.labels[k][4]:(e?map(e):null);
  if(point)line([point,mid(point,g,.72)],c,1.35,.76);
  if(measure)v=tex(fmt(W(k)[2])+'°');
  word(g,v,c,h*(1-size*.18))
 }
 return out;
}

function boardPoints(d){
 const p=bounds(d.p);
 if(!d.view)return p;
 return Object.fromEntries(Object.entries(p).map(([k,v])=>[k,mid([380,265],v,1/d.view)]))
}


