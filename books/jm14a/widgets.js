// Euclidean constructions, in degrees. Model space is right-handed.
const R=Math.PI/180, cos=a=>Math.cos(a*R), sin=a=>Math.sin(a*R);
const add=([x,y],[a,b])=>[x+a,y+b], sub=([x,y],[a,b])=>[x-a,y-b];
const mul=([x,y],s)=>[x*s,y*s],dist=(p,q)=>Math.hypot(...sub(q,p)),mid=(p,q,t=.5)=>add(p,mul(sub(q,p),t));
const clamp=(x,m=0,M=1)=>Math.max(m,Math.min(M,x)), ease=t=>(t=clamp(t),t*t*(3-2*t)), blend=(a,b,t)=>a+(b-a)*t;
const at=(p,a,l=1)=>add(p,[l*cos(a),l*sin(a)]),ang=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])/R;
const wrap=a=>(a%360+360)%360,diff=a=>wrap(a+180)-180,cross=([x,y],[u,v])=>x*v-u*y;
function X(p,a,q,b){
 const u=typeof a==='number'?at([0,0],a):sub(a,p),v=typeof b==='number'?at([0,0],b):sub(b,q);
 return add(p,mul(u,cross(sub(q,p),v)/cross(u,v)));
}
const O=[0,0],U=[1,0],regular=(n,a=90)=>Array.from({length:n},(_,i)=>at(O,a+360*i/n)),alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const names=(pts,n=alphabet)=>Object.fromEntries(pts.map((v,i)=>[n[i],v]));
const fmt=x=>Number(x.toFixed(2)), tex=s=>String(s).replace(/@/g,'\\angle ').replace(/°/g,'^{\\circ}').replace(/\*/g,'\\times ').replace(/~/g,'\\quad ').replace(/;/g,'\\,');
const cases={};
function lesson(id,title,challenge,control,lo,v,hi,step,fn){
 cases[id]={id,title,challenge,control,lo,v,hi,step,make(x=v){
 const [p,lines,raw,actions,marks='',extra={}]=fn(x), edges=lines.split(' '),keys=Object.keys(p);
 const spots=Object.fromEntries(raw.trim().split(/\s+/).filter(Boolean).map((s,i)=>{
  let [k,val='',c=i%5]=s.split(':');return [k,{value:tex(val),c:+c}]
 }));
 const shots=actions.map(([caption,equation,how,op,reveal=''])=>{
  const [type,...args]=op.split(' ');
  return {caption,eq:tex(equation),how,type,args,reveal:Object.fromEntries(reveal.split(' ').filter(Boolean).map(s=>{let [k,t]=s.split(':');return [k,tex(t)]}))};
 });
 return {id,title,challenge,control,x,lo,v,hi,step,p,edges,spots,shots,marks:marks.split(' ').filter(Boolean),...extra}
 }};
}
const s=(...v)=>v;
const fraction=(a,b)=>'\\frac{'+a+'}{'+b+'}';
const par='\\parallel ',neq='\\ne ';

lesson('A3','Three pieces, one turn','Can the two distant corners fill the outside angle exactly?','Exterior angle',72,105,138,3,t=>{
 const y=t/3,B=O,C=U,A=X(B,y,C,t),D=[1.46,0];
 return [{A,B,C,D},'BAC BD','ABC:y BAC:2y ACD:'+t+'°:2',[
 s('Carry the small corner','@ABC=y','Slide the mint corner along the base. Its lower edge lies on CD.','move ACD ABC'),
 s('Close the gap','y+2y='+t+'°','Bring the gold corner to C. Its upper ray lands exactly on CA.','fit ACD ABC BAC'),
 s('Split the double angle','3y='+t+'°','Bisect the gold sector. All three sectors now have the same width.','split ACD 3'),
 s('Read one equal part','y='+fraction(t+'°',3)+'='+y+'°','Return one part to B and two to A. Change the outside angle to test the ratio.','return ACD ABC BAC','ABC:'+y+'° BAC:'+2*y+'°')
 ],'',{pin:'A',pan:'ACD'}]
});
lesson('A7','A half-turn at C','Which corner will the top angle land on after a half-turn?','Top angle',52,68,88,2,t=>{
 const A=O,B=U,C=X(A,158-t,B,158),D=mid(B,C,1.28),E=mid(A,C,1.62),x=(158-t)/2;
 return [{A,B,C,D,E},'AE DB','DCE:'+t+'° ABC:22° BAC:2x:2',[
 s('Rotate about C','@ACB='+t+'°','A half-turn swaps the opposite rays. The two corners coincide.','fit ACB DCE','ACB:'+t+'°'),
 s('Make a straight angle','2x+'+t+'°+22°=180°','Lift the three interior corners onto one straight line.','half BAC ACB ABC'),
 s('Halve the remaining corner','2x='+2*x+'°~x='+x+'°','Two equal sectors occupy the angle at A.','split BAC 2','BAC:'+2*x+'°')
 ],'',{pin:'C'}]
});
lesson('A9','Inside the reflex angle','What changes faster, the small corner or the reflex angle?','Exterior at B',94,112,134,1,t=>{
 const B=[0,.55],C=U,A=mid(C,B,1.33),D=X(B,ang(B,C)+180-t,C,ang(C,B)-63),u=t-63;
 return [{A,B,C,D},'AC BDC','ABD:'+t+'° BCD:63° !BDC:x:2',[
 s('Use the exterior at B','@BDC+63°='+t+'°','Fit both remote angles into the wedge outside B.','fit ABD BCD BDC'),
 s('Lift out the small angle','@BDC='+t+'°-63°='+u+'°','The part left after removing the gold corner belongs at D.','return ABD BCD BDC','BDC:'+u+'°'),
 s('Sweep the long way','x=360°-'+u+'°='+ (360-u)+'°','The small corner and the reflex turn together make a circle.','whole BDC !BDC','!BDC:'+(360-u)+'°')
 ],'',{pin:'D'}]
});
lesson('A11','One corner does two jobs','How can an inside corner become an exterior angle without moving?','Angle at A',60,70,78,1,t=>{
 const C=O,D=U,x=156-t,y=x-66,B=X(C,66,D,180-y),E=mid(B,D,.47),A=X(B,66,E,156-y);
 return [{A,B,C,D,E},'AC CD BD AE','BAE:'+t+'° AEB:24° ABE:x:2 BCD:66°:3 BDC:y:4',[
 s('Complete triangle ABE','x=180°-'+t+'°-24°='+x+'°','Place the upper triangle’s corners on a straight line.','half BAE AEB ABE','ABE:'+x+'°'),
 s('Change the triangle','66°+y='+x+'°','Keep the corner at B. The two remote angles of BCD fit inside it.','fit ABE BCD BDC'),
 s('Return the narrow tip','y='+x+'°-66°='+y+'°','Remove the corner at C. Follow the remaining sliver back to D.','return ABE BCD BDC','BDC:'+y+'°')
 ],'',{pin:'A'}]
});
lesson('A15','Two triangles, one bridge','Can both triangles fill the same outside angle at C?','Left base angle',40,55,68,1,t=>{
 const B=O,E=U,C=[.56,0],A=X(B,t,C,68+t),D=X(C,A,E,180+32+t),x=32+t;
 return [{A,B,C,D,E},'AD BE BA DE','BAC:68° ABC:'+t+'° CDE:36°:3 CED:x:4',[
 s('Build from the left','@ACE=68°+'+t+'°='+ (68+t)+'°','The two corners on the left meet above C.','fit ACE ABC BAC','ACE:'+(68+t)+'°'),
 s('Build from the right','x+36°='+ (68+t)+'°','Use the same exterior wedge with the opposite triangle.','fit ACE CED CDE'),
 s('Recover the corner at E','x='+ (68+t)+'°-36°='+x+'°','The leftover sector rotates back to E.','return ACE CED CDE','CED:'+x+'°')
 ],'',{pin:'A'}]
});
lesson('A19','Along the transversal','Follow the transversal to transfer the angle between the parallel lines.','Top angle',32,44,66,1,t=>{
 const C=O,D=U,F=X(C,t,D,t+68),A=mid(D,F,1.82),B=mid(C,F,1.82),E=[1.32,0];
 return [{A,B,C,D,E,F},'AB AD BC CE','ABC:'+t+'° CFD:68°:1 BCD:x:0 FDE:y:2',[
 s('Follow the parallel edges','AB'+par+'CD','Slide the upper edge onto the lower line along BC.','slide AB CD BC'),
 s('Rotate the alternate angle','x='+t+'°','The two opposite-facing wedges have parallel arms.','fit BCD ABC','BCD:'+t+'°'),
 s('Build the exit angle','y='+t+'°+68°='+(t+68)+'°','The two corners of CFD fill the angle beyond D.','fit FDE BCD CFD','FDE:'+(t+68)+'°')
 ],'>AB >CD',{pin:'B'}]
});
lesson('A22','From parallel lines to a peak','Which part of the lower turn travels up to the apex?','Angle at D',92,104,124,1,t=>{
 const B=O,C=U,A=X(B,50,C,t),E=mid(B,A,.4),D=mid(C,A,.4),F=mid(B,A,1.28);
 return [{A,B,C,D,E,F},'BF AC BC ED','EDC:'+t+'° ABC:50° FAC:x:2',[
 s('Slide down the transversal','ED'+par+'BC','Translate ED toward C. The straight edge through D continues through C.','slide ED BC DC'),
 s('Complete the straight angle','@BCD=180°-'+t+'°='+ (180-t)+'°','Same-side interior angles exactly fill a half-turn.','half EDC BCD','BCD:'+(180-t)+'°'),
 s('Combine at A','x=50°+'+(180-t)+'°='+(230-t)+'°','Move the two base corners to the outside of the peak.','fit FAC ABC BCD','FAC:'+(230-t)+'°')
 ],'>ED >BC',{pin:'D'}]
});
lesson('A24','A double exterior angle','How does a turn at F become part of the turn at D?','Angle at C',28,38,48,1,t=>{
 const C=O,A=at(C,77),F=X(C,77-t,A,-23),E=mid(A,F,1.6),D=X(C,F,E,190),B=X(C,A,E,D);
 return [{A,B,C,D,E,F},'CA AE CF BE','CAF:80° ACF:'+t+'° DEF:33°:3 BDF:x:2',[
 s('Fill the turn at F','@DFE='+t+'°+80°='+(t+80)+'°','Corners A and C fill the exterior of triangle ACF.','fit DFE CAF ACF','DFE:'+(t+80)+'°'),
 s('Pass that turn to D','x=@DFE+33°','The outside angle at F is an inside angle of DFE. Carry it over.','fit BDF DEF DFE'),
 s('Trace all three contributions','x=80°+'+t+'°+33°='+(113+t)+'°','All three original corners combine to make the final turn.','fit BDF DEF CAF ACF','BDF:'+(113+t)+'°')
 ],'',{pin:'F'}]
});
lesson('A27','Find the twins','Where do two identical angles hide inside triangle ABC?','Angle ABE',51,65,77,2,t=>{
 const B=O,C=U,u=(135-t)/2,A=X(B,t+u,C,135),D=X(B,u,C,80),E=X(B,D,A,C);
 return [{A,B,C,D,E},'AB BC CD AC BD','ABE:'+t+'° ACB:45° ACD:55°:3 BAE:t:2 EBC:t:2 BDC:x:4',[
 s('Superpose the matching arcs','@BAE=@EBC=t','Carry the marked angle at A onto its twin at B.','fit EBC BAE'),
 s('Share the remaining turn','2t=180°-'+t+'°-45°='+2*u+'°','Two equal wedges complete triangle ABC.','half ABE ACB BAE EBC','EBC:'+u+'° BAE:'+u+'°'),
 s('Switch to triangle BCD','x=180°-'+u+'°-100°='+ (80-u)+'°','Use the whole angle at C and one of the twins at B.','half EBC ACB ACD BDC','BDC:'+(80-u)+'°')
 ],'',{pin:'A'}]
});
lesson('A29','The side that is missing','Extend AD. What new angle is shared by the two triangles?','Angle at D',98,116,137,3,t=>{
 const x=(t-20)/3,B=O,C=at(B,90+x),E=mul(C,.53),A=X(B,90-x,E,90-2*x),D=X(E,A,C,x-70);
 return [{A,B,C,D,E},'BC CD DA AB','BCD:20° CDA:'+t+'° BAD:x:2 ABC:2x:3',[
 s('Extend AD until it meets CB','E=AD\\cap CB','The extension creates the small triangle CDE and the larger triangle ABE.','cut DE'),
 s('Fill the angle at D','@CED='+t+'°-20°='+3*x+'°','The angle at E is the missing part of the exterior angle at D.','fit CDA BCD CED','CED:'+3*x+'°'),
 s('Use the same corner at E','x+2x='+3*x+'°','Move both remote angles of ABE to the exterior at E.','fit CEA BAD ABC'),
 s('Separate three equal parts','x='+fraction(3*x+'°',3)+'='+x+'°','The double angle contributes two of the three equal pieces.','split CEA 3','BAD:'+x+'° ABC:'+2*x+'°')
 ],'',{pin:'C',hidden:'E'}]
});
lesson('A32','Extend the parallel','Can a new intersection link the two ends of this figure?','Angle at E',72,82,88,1,t=>{
 const a=95-t,A=O,B=U,C=X(A,a,B,65),G=at(C,a,.31),D=X(B,C,G,95),E=at(G,-85,.65),F=at(E,a,.58);
 return [{A,B,C,D,E,F,G},'AC AB BD DE EF','BAC:x+5° ABC:115° CDE:30°:3 DEF:'+t+'°:4',[
 s('Extend AC across DE','AC'+par+'EF','Call the new intersection G. The two parallels now share a transversal.','cut CG'),
 s('Move the alternate angle','@CGE='+t+'°','Turn the coloured angle onto the other side of EG.','fit CGE DEF','CGE:'+t+'°'),
 s('Take the supplement','@CGD=180°-'+t+'°='+(180-t)+'°','The two adjacent corners share one straight edge.','half CGE CGD','CGD:'+(180-t)+'°'),
 s('Fill the exterior at C','@BCG=30°+'+(180-t)+'°='+(210-t)+'°','The new small triangle supplies both remote angles.','fit BCG CDE CGD'),
 s('Match the other triangle','x+120°='+(210-t)+'°~x='+(90-t)+'°','Now fill the same turn from triangle ABC.','fit BCG BAC ABC','BAC:'+a+'°')
 ],'>AC >EF',{pin:'G',hidden:'G'}]
});
lesson('A35','A right angle in disguise','When does the triangle below contain a right angle?','Outside turn',102,120,144,3,t=>{
 const x=(2*t-150)/3,y=(300-t)/3,D=O,E=U,C=X(D,x,E,180-y),B=at(C,2*x,.44),A=at(B,180,.82),F=at(C,180,.84);
 return [{A,B,C,D,E,F},'ABC CDE EC','ABC:2x CDE:x:1 CED:y:3 BCE:'+t+'°:2',[
 s('Add a parallel through C','AB'+par+'FC'+par+'DE','Extend a horizontal ray to the left. Compare both sides of the bend.','cut CF'),
 s('Fill a whole turn','(180°-2x)+(180°-y)+'+t+'°=360°','Each same-side pair adds to a straight angle.','whole BCF FCE BCE'),
 s('Join the two equations','2x+y='+t+'°~x+2y=150°','The outside turn gives the first equation. The second is given.','fit BCE ABC CED'),
 s('Group three identical pairs','3(x+y)='+(t+150)+'°~x+y='+(x+y)+'°','Rearrange the terms into three pairs, each containing one x and one y.','pairs '+x+' '+y),
 s('Inspect the corner at C','@DCE=180°-'+(x+y)+'°='+(180-x-y)+'°','A right angle occurs precisely when the base angles total 90 degrees.','half CDE CED DCE','DCE:'+(180-x-y)+'°')
 ],'>AB >DE',{pin:'B',hidden:'F',given:'x+2y=150°'}]
});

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




// Classroom controls. A live construction and a reversible proof share the same state.
const BOOK14='A';
const glyph={
 chalk:'<path d="M4 15L16 3l5 5L9 20l-6 1zM14 5l5 5M4 15l5 5"/>',
 erase:'<path d="M4 16 15 4l6 6-10 11H8zM8 12l6 6M11 21h10"/>',
 undo:'<path d="M9 6 3 12l6 6M3 12h11a6 6 0 0 1 6 6"/>',
 mark:'<path d="M2 20h20L15 3z" fill="#b3f0d7"/><path d="M4 20 15 3l7 17M12 20a8 8 0 0 0-4-7M19 20a6 6 0 0 0-3-5"/>',
 reset:'<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',pause:'<path d="M7 5h3v14H7zM15 5h3v14h-3z" fill="currentColor"/>',
 next:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m15 5-7 7 7 7"/>',
 measure:'<path d="M2 18a10 10 0 0 1 20 0zM12 18l5-8M5 11l2 2M12 8v3M12 18v-2"/>',
 pin:'<circle cx="8" cy="12" r="6"/><circle cx="16" cy="12" r="6" stroke-dasharray="3 3"/>',
 eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 hand:'<path d="M8 12V4a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v4-3a1.5 1.5 0 0 1 3 0v4-2a1.5 1.5 0 0 1 3 0v6l-3 5H9l-6-7c-1-2 1-3 2-2l3 2z"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9v6l5-3z" fill="currentColor"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${glyph[k]}</svg>`;
const htmlCache=new Map();
function typeset(t){
 if(!htmlCache.has(t))htmlCache.set(t,window.katex.renderToString(t,{throwOnError:true,trust:false,output:'html'}));
 return htmlCache.get(t)
}
const num=n=>Math.round(n*100)/100;
function svgArt(commands){
 let g='';
 for(const a of commands){
  if(a[0]==='C'){
   const [_,[x,y],r,c,alpha]=a;
   g+=`<circle cx="${num(x)}" cy="${num(530-y)}" r="${r}" fill="${c}" opacity="${alpha}"/>`;
  }else if(a[0]==='T'){
   const [_,[x,y],v,c,h,alpha]=a;
   g+=`<foreignObject pointer-events="none" x="${num(x-105)}" y="${num(530-y-36)}" width="210" height="72" opacity="${alpha}"><div xmlns="http://www.w3.org/1999/xhtml" class="label" style="font-size:${num(h*1.07)}px;color:${c}">${typeset(v)}</div></foreignObject>`;
  }else{
   const [_,pts,c,w,o,f]=a;
   g+=`<polyline points="${pts.map(([x,y])=>num(x)+','+num(530-y)).join(' ')}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${c}" fill-opacity="${f}"/>`;
  }
 }
 return g
}
function rulerArt(r){
 const {o,a,b}=r,P=(deg,l)=>at(o,deg,l),items=[],ray=(u,v,c,w=1.4,opacity=.96)=>items.push(['L',[u,v],c,w,opacity,0]);
 items.push(['L',arc(o,91,0,360),SKY,1,.46,.09]);
 for(let t=0;t<360;t+=5)ray(P(t+a,90),P(t+a,t%30===0?76:84),t%30===0?WHITE:MUTE,1.35,.76);
 const turn=wrap(b-a);
 items.push(['L',[o,...arc(o,67,a,turn),o],GOLD,1,.9,.2]);
 for(let [d,c] of [[a,MINT],[b,GOLD]]){
  ray(o,P(d,130),c,2.8);items.push(['C',P(d,130),11,NIGHT,1],['C',P(d,130),7,c,1])
 }
 items.push(['C',o,13,WHITE,.93],['C',o,8,NIGHT,1],['C',o,3,WHITE,1]);
 return svgArt(items)
}
function button(id,k,name,title=name,short=false){
 return `<button type="button" data-do="${id}" aria-label="${title}" title="${title}">${icon(k)}${short?'':'<span>'+name+'</span>'}</button>`
}
const cue={cut:'Pull the dotted line outward to extend the construction.',fold:'Drag from one side of the triangle to the other to fold it.',fit:'Carry a coloured corner to the outlined angle. Tap a corner to send it.',move:'Drag the mint corner at B onto C. Watch the gap above it.',return:'Move the pieces back to their original corners.',half:'Slide across the figure to assemble a straight angle.',whole:'Slide across the figure to collect a complete turn.',split:'Slide right to separate the equal parts.',spin:'Drag across the board to turn the triangle.',fan:'Sweep right to open the fan, one triangle at a time.',walk:'Trace a finger across the board to walk the perimeter.',wheel:'Drag across the board to gather each outside turn.',slide:'Slide across the board to move one parallel onto the other.',pairs:'Drag across the board to rearrange the coloured lengths.',keep:'Slide to keep the first group of triangles.',reform:'Drag to make the new sides equal.',compare:'Pull right to compare all angles on the same scale.',sweep:'Slide to sweep the marked angle.'};
let dispose14;
export function hasGraphic(id){return !!cases[BOOK14+id.slice(1)]}
export function mountGraphic(id,root){
 dispose14?.();
 let item=cases[BOOK14+id.slice(1)];
 if(!item)return;
 const view=document.createElement('div');view.className='j14studio';view.tabIndex=-1;
 const q=sel=>view.querySelector(sel),op=k=>q('[data-do="'+k+'"]');
 let rail=null,pen=false,ink14=[],inkColor=PINK;
 let d,index=0,f=0,timer=0,gesture=null,reference=null,meter=null,exact=false,stopped=false,revision=0;
 const drawer=root.closest('#graphic'),abort=new AbortController();
 view.innerHTML=`<style>#graphic:has(.j14studio){position:fixed;inset:0;width:100%;height:100dvh;max-width:none;z-index:55;transform:none;display:none;border:0;background:#f3f6f7;overflow:hidden;box-shadow:none}
#graphic.open:has(.j14studio){display:flex}
#graphic:has(.j14studio)>header{display:none}
#graphic-body:has(.j14studio){padding:0;min-height:0;overflow:auto;overscroll-behavior:contain}
.j14studio{font:16px/1.4 "Segoe UI",system-ui,sans-serif;color:#112d42;--jade:#006d5e;--ink:#112d42;--line:#d6e1e5;background:#f1f5f6;display:flex;flex-direction:column;height:100%;min-height:535px;overflow:hidden;letter-spacing:normal;isolation:isolate}
.j14studio,.j14studio *{box-sizing:border-box}
.j14studio button,.j14studio select{font:600 14px/1.2 "Segoe UI",sans-serif;color:var(--ink);background:transparent;min-width:0;min-height:36px;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:7px 11px;border:1px solid transparent;border-radius:9px;cursor:pointer;touch-action:manipulation}
.j14studio button:hover,.j14studio select:hover{background:#e6efef}
.j14studio button:focus-visible,.j14studio select:focus-visible,.j14studio input:focus-visible{outline:3px solid #e9a33b;outline-offset:2px}
.j14studio button:disabled{opacity:.38;cursor:default}
.j14studio button svg,.j14studio .logo svg{width:20px;height:20px;pointer-events:none;flex-shrink:0}
.j14studio .nav,.j14studio .tools,.j14studio .lineup,.j14studio .navbits{display:flex;align-items:center;gap:8px}
.j14studio .nav{background:white;padding:10px clamp(12px,2vw,32px);border-bottom:1px solid var(--line);gap:16px}
.j14studio .logo{color:var(--jade);font-size:18px;font-weight:700;letter-spacing:-.4px;white-space:nowrap;display:flex;align-items:center;gap:9px}
.j14studio .logo svg{width:31px;height:31px}
.j14studio .lesson{height:38px;max-width:min(42vw,440px);border-color:var(--line);padding-right:6px}
.j14studio .navbits{margin-left:auto}
.j14studio .navbits button:last-child{background:#edf3f5}
.j14studio .work{width:min(100%,1840px);min-height:0;margin:0 auto;flex:auto;display:grid;grid-template-columns:minmax(0,1fr) clamp(353px,32vw,475px);padding:clamp(10px,1.35vw,25px);gap:clamp(10px,1.35vw,25px)}
.j14studio .board,.j14studio .notes{border-radius:19px;overflow:hidden;display:flex;flex-direction:column;min-height:0;position:relative;box-shadow:0 3px 10px #0a253007}
.j14studio .board{color:#f4faff;background:radial-gradient(ellipse at 45% 38%,#17334c,#0c1d30 76%);border:1px solid #132f46}
.j14studio .tools{justify-content:space-between;padding:11px 15px 8px;flex-wrap:wrap;gap:6px}
.j14studio .tools button{color:#d1e6f1;background:#172e43b0;border-color:#355064;font-size:13px;min-height:32px;padding:6px 9px}
.j14studio .tools button:hover{background:#27475e}
.j14studio .tools [aria-pressed=true]{color:#82f6d7;border-color:#56c7b2;background:#174746}
.j14studio .tools button svg{width:17px;height:17px}
.j14studio .way{font-size:12px;margin-left:6px;letter-spacing:1.25px;color:#7ce6cd;font-weight:700}
.j14studio .stage{flex:1 1 auto;position:relative;min-height:0;margin:0 6px;background-image:radial-gradient(#83abc528 .9px,transparent .95px);background-size:23px 23px;touch-action:none}
.j14studio .stage>svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible;touch-action:none;cursor:grab}
.j14studio .stage>svg:active{cursor:grabbing}
.j14studio .label{display:flex;width:100%;height:100%;align-items:center;justify-content:center;line-height:1.08;pointer-events:none;text-shadow:0 0 3px #0c1d30,0 1px 4px #0c1d30,0 0 6px #0c1d30}
.j14studio .label .katex{font-size:1em!important}
.j14studio .label .katex-html{white-space:nowrap}
.j14studio .gest{margin:0 14px 12px;text-align:center;font-size:14px;min-height:23px;color:#b9d4df;display:flex;align-items:center;justify-content:center;gap:9px}
.j14studio .gest svg{width:19px;height:19px;stroke:#6ee6c9;flex-shrink:0}
.j14studio .control{background:#10263a;padding:14px 22px 18px;border-top:1px solid #304558;display:grid;grid-template-columns:auto 1fr;gap:12px 20px;align-items:center}
.j14studio .control .name{font-size:14px;color:#b8ccd8}
.j14studio .control output{font-weight:650;font-size:22px;font-variant-numeric:tabular-nums;color:#79edcf;margin-left:10px}
.j14studio .control button{padding:0;border-radius:50%;width:32px;height:32px;min-height:32px;border:1px solid #547187;color:white;flex:none;font-size:18px}
.j14studio .control button:hover{background:#36506a}
.j14studio input[type=range]{margin:0;flex:1;width:100%;min-width:56px;height:32px;cursor:ew-resize;touch-action:none;-webkit-appearance:none;appearance:none;background:none;padding:0}
.j14studio input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(to right,var(--bar,#37d6b0) var(--at),var(--rail,#39566b) var(--at));height:5px;border-radius:8px}
.j14studio input[type=range]::-webkit-slider-thumb{appearance:none;width:19px;height:19px;border:3px solid var(--bar,#55eacc);border-radius:50%;background:white;margin-top:-7px;box-shadow:0 1px 6px #04141c42}
.j14studio .notes{background:#fff;border:1px solid var(--line)}
.j14studio .pad{padding:clamp(14px,1.65vw,30px) clamp(14px,1.6vw,27px) 8px;flex:1;overflow:auto;min-height:0;scrollbar-width:thin}
.j14studio .eyebrow{color:var(--jade);font-weight:700;font-size:12px;letter-spacing:1.4px}
.j14studio h2{font-weight:700;color:var(--ink);font-size:clamp(22px,2.0vw,32px);letter-spacing:-.75px;line-height:1.16;margin:6px 0 9px}
.j14studio p{font-size:clamp(14px,1.12vw,18px);color:#456074;line-height:1.42;margin:0}
.j14studio .walk{margin-top:16px}
.j14studio .walk button{font-size:15px;display:grid;grid-template-columns:26px minmax(0,1fr);width:100%;justify-content:start;justify-items:start;gap:6px 10px;text-align:left;padding:10px 10px;margin-bottom:4px;border-radius:11px;color:#60798b;line-height:1.3}
.j14studio .walk .num{background:#f2f5f6;width:25px;height:25px;font-size:13px;line-height:25px;text-align:center;border-radius:50%;font-weight:650}
.j14studio .walk .active{background:#eff9f6;border-color:#c1e8dc;color:#064e43}
.j14studio .walk .active .num{background:#067c6a;color:white}
.j14studio .walk .past .num{background:#dfefe9;color:#006f60}
.j14studio .walk .past{color:#143e4c}
.j14studio .detail,.j14studio .eq{grid-column:2;color:#456074;font-weight:400;font-size:14px;line-height:1.4}
.j14studio .eq{width:100%;font-size:16px;color:#0e6157;max-width:100%;line-height:1.52}
.j14studio .eq .katex{display:block;width:max-content;white-space:nowrap;font-size:1.1em}
.j14studio .walk .go{grid-column:2;color:#187561;font-weight:500;font-size:13px}
.j14studio .bottom{padding:12px 18px 16px;border-top:1px solid #e5ecec}
.j14studio .bottom .primary{flex:1;background:#006d5e;color:white;font-size:16px;min-height:44px}
.j14studio .bottom .primary:hover{background:#00564b}
.j14studio .bottom .icon{border-color:var(--line);min-height:44px}
.j14studio .bottom .fine{color:#587186;font-size:13px;font-weight:600;display:flex;align-items:center;gap:12px;margin-bottom:9px}
.j14studio .bottom input{--bar:#008978;--rail:#dae7ea}
.j14studio .extra{position:absolute;top:6px;right:18px;color:#ffcb69;text-shadow:0 1px #123}
@media(max-height:740px) and (min-width:851px){
.j14studio .nav{padding:6px 15px}.j14studio .pad{padding:15px}.j14studio .walk{margin-top:10px}.j14studio .walk button{margin-bottom:0;padding:6px 8px}.j14studio .bottom{padding:7px 14px 12px}.j14studio .control{padding:9px 17px}.j14studio .work{padding:10px;gap:10px}
}
@media(max-width:850px){
.j14studio .work{display:flex;flex-direction:column;gap:10px;overflow:auto}.j14studio .board{min-height:410px;height:56dvh;flex:none}.j14studio .notes{overflow:visible;min-height:0;flex:none}.j14studio .pad{overflow:visible}.j14studio .nav{padding:7px;gap:5px}.j14studio .logo span,.j14studio .navbits button span{display:none}.j14studio .navbits{gap:1px}.j14studio .navbits button{padding:7px}.j14studio .lesson{flex:1;max-width:100%;min-width:0}.j14studio .bottom{order:-1;padding:8px 13px;border-bottom:1px solid #d6e1e5}.j14studio .bottom .fine{margin:0 0 4px}.j14studio .control{padding:10px;gap:4px 10px}.j14studio .control .name{font-size:12px}.j14studio .control output{margin-left:5px;font-size:16px}.j14studio .gest{font-size:12px;margin-bottom:7px}.j14studio .tools{padding:9px}.j14studio .way{font-size:10px;letter-spacing:.7px}.j14studio .tools button{padding:5px 7px;font-size:12px}.j14studio .tools .lineup{gap:4px}
}
@media(max-width:540px){.j14studio .tools .way{display:none}.j14studio .tools .lineup{justify-content:center;margin:auto}.j14studio .control{display:block}.j14studio .control .name{display:block;text-align:center}.j14studio .board{min-height:390px}.j14studio .tools button svg{width:14px}.j14studio .navbits button[data-do="expand"]{display:none}}

.j14studio .tray{position:absolute;top:5px;left:12px;display:flex;align-items:center;gap:3px;background:#183550f8;border:1px solid #42627c;border-radius:11px;padding:3px}
.j14studio .tray[hidden]{display:none}
.j14studio .tray button{color:white;min-height:30px;min-width:30px;padding:4px}
.j14studio .tray button:hover{background:#33526c}
.j14studio .tray [style]::after{content:'';background:var(--tone);width:14px;height:14px;border-radius:50%}
.j14studio .tray [aria-pressed=true]{border-color:var(--tone)}
.j14studio .stage:has(.tray:not([hidden]))>svg{cursor:crosshair}
.j14studio .extra{pointer-events:none}
@media(max-width:1130px) and (min-width:851px){.j14studio .way{display:none}.j14studio .tools .lineup{margin:auto}}
@media(max-width:540px){.j14studio .tools .lineup{gap:3px}.j14studio .tools button{font-size:12px;padding:4px 6px;gap:4px}.j14studio .tools{padding:6px}.j14studio .tray{left:3px}.j14studio .tray button{min-height:27px;min-width:26px}}
@media(max-width:385px){.j14studio .tools button svg{display:none}}
</style>
 <div class="nav"><div class="logo">${icon('mark')}<span>Angle Studio</span></div>
 <select class="lesson" aria-label="Choose a demonstration">${Object.values(cases).sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true})).map(e=>'<option value="'+e.id+'">'+e.id+' · '+e.title+'</option>').join('')}</select>
 <div class="navbits">${button('film','film','Manim','Play the Manim film')}${button('reset','reset','Reset','Reset to the printed question')}${button('expand','expand','','Full screen',true)}${button('close','close','','Return to the book',true)}</div></div>
 <div class="work"><div class="board"><div class="tools"><span class="way"></span><div class="lineup">${button('eye','eye','Values','Toggle angle measurements')}${button('pin','pin','Compare','Keep the current outline for comparison')}${button('measure','measure','Protractor','Place a movable protractor')}${button('chalk','chalk','Pen','Annotate the board')}</div></div>
 <div class="stage"><svg viewBox="0 0 760 530" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Dynamic geometric construction"></svg><div class="extra"></div>
 <div class="tray" hidden>${[PINK,GOLD,MINT,WHITE].map((c,j)=>'<button type="button" data-do="tone'+j+'" aria-label="Use '+['coral','gold','mint','white'][j]+' chalk" style="--tone:'+c+'"></button>').join('')}${button('undo','undo','','Undo the last stroke',true)}${button('erase','erase','','Clear all strokes',true)}</div></div>
 <div class="gest" aria-live="polite"></div>
 <div class="control"><span class="name"><span></span><output></output></span><div class="lineup"><button data-do="minus" aria-label="Decrease parameter">−</button><input class="variable" type="range" step="1" min="0"><button data-do="plus" aria-label="Increase parameter">+</button></div></div></div>
 <div class="notes"><div class="pad"><div class="eyebrow"></div><h2></h2><p class="prompt"></p><div class="walk"></div></div>
 <div class="bottom"><div class="fine"><span>Motion</span><input class="scrub" aria-label="Scrub the current construction" type="range" min="0" max="1000" value="0" step="1"><span class="count"></span></div>
 <div class="lineup">${button('back','back','','Previous construction',true)}<button class="primary" data-do="play"></button>${button('replay','reset','','Replay this construction',true)}${button('next','next','','Next construction',true)}</div></div></div></div>`;
 root.replaceChildren(view);root.scrollTop=0;
 const svg=q('.stage svg'),variable=q('.variable'),scrub=q('.scrub'),steps=q('.walk');
 let values=[],solved=false,reported='';
 function moving(){return timer!==0}
 function stop(){if(timer)cancelAnimationFrame(timer);timer=0;revision++}
 function percent(el){el.style.setProperty('--at',100*el.value/(+el.max||1)+'%')}
 function cleanHands(){d.locked={};d.drag=null}
 function header(){
  q('.way').textContent='JM14   /   '+item.id+(d.x===d.v?'   ·   ORIGINAL':'   ·   VARIATION');
  q('.eyebrow').textContent='JM14  '+item.id[0]+'    /    QUESTION '+item.id.slice(1);
  op('film').title=d.x===d.v?'Play the Manim film':'Play the Manim film with the original values';
  q('h2').textContent=d.id==='C20'&&d.x!==d.v?'From one turn to a polygon':d.id==='C17'&&d.x!==6?'A square meets a polygon':d.title;
  if(d.id==='C27'&&d.x!==3)q('h2').textContent=d.x+' of seven triangles';
  q('.prompt').textContent=d.id==='C27'&&d.x!==3?'How many sides can you make with the chosen number of triangles?':d.challenge;
  q('.name span').textContent=d.control;
  let unit=d.unit??'°';
  q('output').textContent=num(d.x)+(unit==='°'?unit:unit==='shares'||unit==='pieces'||unit==='sides'?'':' '+unit);
  variable.value=values.indexOf(d.x);variable.setAttribute('aria-valuetext',q('output').textContent);
  op('plus').disabled=d.x===values.at(-1);op('minus').disabled=d.x===values[0];
  op('eye').hidden=!!d.special;op('eye').style.display=d.special?'none':'';
  percent(variable)
 }
 function fitMath(){
  for(const el of steps.querySelectorAll('.eq')){
   const math=el.querySelector('.katex');
   if(!math || !el.clientWidth)continue;
   math.style.fontSize='';
   if(math.scrollWidth>el.clientWidth)math.style.fontSize=(el.clientWidth/math.scrollWidth*1.07)+'em'
  }
 }
 function note(){
  const current=d.shots[index],end=f>=.9999;
  q('.count').textContent=(index+1)+' / '+d.shots.length;
  const next=op('next');
  next.title=end?'Prepare the next construction without playing it':'Finish this construction';
  next.setAttribute('aria-label',next.title);
  op('back').disabled=!index&&f===0;op('next').disabled=index===d.shots.length-1&&end;
  for(const [k,v] of Object.entries({pin:!!reference,eye:exact,measure:!!meter}))op(k).setAttribute('aria-pressed',String(v));
  q('.tray').hidden=!pen;
  op('undo').disabled=op('erase').disabled=!ink14.length;
  op('chalk').setAttribute('aria-pressed',String(pen));
  [PINK,GOLD,MINT,WHITE].forEach((col,j)=>op('tone'+j).setAttribute('aria-pressed',String(inkColor===col)));
  const msg=pen?'Write on the board. Select Pen again to move the geometry.':meter?'Drag the centre to a vertex. Turn both coloured handles to measure.':reference?'The dashed outline stays fixed. Change the value below to compare.':end?(d.id==='A3'&&index===0?'Now drag the gold corner to C. Will it fill the gap?':index===d.shots.length-1?'Change the value below to test the same relationship.':'Choose a step to try it yourself, or use Next move for a demonstration.'):cue[current.type]||'Drag across the diagram to run this construction forward or backward.';
  q('.gest').innerHTML=icon(pen?'chalk':meter?'measure':'hand')+'<span>'+msg+'</span>';
  op('play').innerHTML=moving()?icon('pause')+'Pause':end?(index+1===d.shots.length?icon('reset')+'Start over':icon('next')+'Next move'):icon('play')+(f>0?'Continue':'Show motion');
  if(solved!==end||reported!==index+'#'+d.x){
   solved=end;reported=index+'#'+d.x;
   steps.innerHTML=d.shots.map((s,j)=>{
    const open=j===index,past=j<index,seen=past||open&&end;
    return `<button type="button" data-step="${j}" class="${open?'active':past?'past':''}" ${open?'aria-current="step"':''}><span class="num">${past?'✓':j+1}</span><span>${s.caption}</span>${open?'<span class="detail">'+s.how+'</span>':''}${seen?'<div class="eq">'+typeset(s.eq)+'</div>':''}</button>`
   }).join('');
   fitMath();const pad=q('.pad'),active=q('.active');
   if(active.offsetTop+active.offsetHeight>pad.scrollTop+pad.clientHeight+pad.offsetTop)pad.scrollTop=active.offsetTop+active.offsetHeight-pad.offsetTop-pad.clientHeight+8;
   if(active.offsetTop<pad.scrollTop+pad.offsetTop)pad.scrollTop=active.offsetTop-pad.offsetTop
  }
 }
 function draw(){
  d.moves=[];
  const shapes=scene(d,index,f,exact);
  let behind=reference?'<g stroke-dasharray="7 6" opacity=".62">'+reference+'</g>':'';
  let tip='';
  if(!pen&&!meter&&f<.01&&!timer&&d.moves.length&&['move','fit'].includes(d.shots[index].type)){
   const p=d.moves.find(a=>d.locked[a.k]!==1&&!(d.id==='A3'&&index===1&&a.k==='ABC'));
   if(p){
    const r=at(p.from,p.angle+p.v/2,Math.max(10,p.rad*.65));
    tip=svgArt([['C',r,10,p.col,.25],['C',r,5,p.col,1]]);
   }
  }
  if(!pen&&!meter&&f===0&&!timer&&rail&&!gesture?.m){
   const a=rail.path[values.indexOf(d.x)];
   if(!d.moves.some(m=>dist(m.from,a)<18)){
    if(gesture?.change)tip+=svgArt([['L',rail.path,GOLD,2,.55,0],...rail.path.map(p=>['C',p,2,GOLD,.68])]);
    tip+='<circle cx="'+num(a[0])+'" cy="'+num(530-a[1])+'" r="11" stroke="'+GOLD+'" fill="none" stroke-width="2" stroke-dasharray="3 3"/>';
   }
  }
  const marks=svgArt(ink14.map(({pts,c})=>pts.length>1?['L',pts,c,4,.96,0]:['C',pts[0],2.1,c,1]));
  svg.innerHTML=behind+svgArt(shapes)+tip+(meter?rulerArt(meter):'')+marks;
  q('.extra').innerHTML=meter?typeset(tex(num(wrap(meter.b-meter.a))+'°')):d.given?typeset(tex(d.given)):'';
  scrub.value=Math.round(f*1000);percent(scrub)
 }
 function refresh(){header();draw();note()}
 function parameterRail(){
  if(d.special||!d.pin)return null;
  const pins=values.map(x=>boardPoints(item.make(x)));
  const choices=Object.keys(d.p).filter(k=>!(d.hidden||'').includes(k)&&!(d.unlabel||'').includes(k)&&pins.every(p=>p[k])).map(k=>{
   const path=pins.map(p=>p[k]),span=dist(path[0],path.at(-1));
   return {path,k,span,priority:span+(d.pin===k&&span>66?500:0)}
  }).filter(a=>a.span>48);
  return choices.sort((a,b)=>b.priority-a.priority)[0]||null
 }
 function init(entry){
  stop();item=entry;d=item.make();index=0;f=0;gesture=reference=meter=null;exact=false;reported='';cleanHands();
  q('.lesson').value=item.id;values=d.options??Array.from({length:Math.round((item.hi-item.lo)/item.step)+1},(_,j)=>item.lo+j*item.step);
  pen=false;ink14=[];rail=parameterRail();variable.max=values.length-1;variable.setAttribute('aria-label',item.control);q('.pad').scrollTop=0;
  refresh()
 }
 function vary(j){
  const x=values[clamp(j,0,values.length-1)];if(x===d.x)return;
  stop();d=item.make(x);cleanHands();refresh()
 }
 function run(duration,fn,finish){
  stop();const key=revision,started=performance.now();
  const tick=now=>{
   if(key!==revision||!view.isConnected||stopped)return;
   const r=clamp((now-started)/duration);
   fn(r);
   if(r===1){timer=0;finish?.();draw();note()}
   else {draw();timer=requestAnimationFrame(tick)}
  };
  timer=requestAnimationFrame(tick);note()
 }
 function prepare(n,auto=false){
  if(n===index){setStep(n);if(auto)play();return}
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const merge=f===1&&n===index+1&&d.id==='A3'&&index===0;
  if(reduce||merge){setStep(n);if(auto)play();return}
  const out=svg.innerHTML;
  setStep(n);
  if(svg.animate){
   const layer=svg.cloneNode(false);layer.innerHTML=out;layer.setAttribute('aria-hidden','true');layer.style.pointerEvents='none';svg.after(layer);
   layer.animate([{opacity:1},{opacity:0}],{duration:280,fill:'forwards'}).onfinish=()=>layer.remove();
   svg.animate([{opacity:0},{opacity:1}],{duration:285})
  }
  if(auto)play()
 }
 function play(){
  if(moving()){stop();note();return}
  if(f>=.9999){
   if(index+1===d.shots.length){setStep(0);return}
   prepare(index+1)
  }
  const start=f;d.drag=null;for(const k of Object.keys(d.locked))if(d.locked[k]<1)delete d.locked[k];
  run(3550*(1-start),v=>f=blend(start,1,v),()=>f=1)
 }
 function setStep(n,t=0){
  stop();cleanHands();index=clamp(n,0,d.shots.length-1);f=t;draw();note()
 }
 function screenPoint(e){
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  return [clamp(pt.x,0,760),clamp(530-pt.y,0,530)]
 }
 function nearest(list,p){return list.reduce((r,a)=>dist(p,a)<dist(p,r)?a:r,list[0])}
 function meterMove(p,k){
  if(k==='o'){
   const pts=scene(d,index,f).filter(a=>a[0]==='C'&&(a[3]===WHITE||a[3]===MINT)).map(a=>a[1]);
   const pt=pts.length?nearest(pts,p):null;
   meter.o=pt&&dist(pt,p)<29?pt:[clamp(p[0],54,706),clamp(p[1],54,476)]
  }else{
   let theta=ang(meter.o,p);
   const lines=scene(d,index,f).filter(a=>a[0]==='L'&&a[1].length<=6).flatMap(a=>a[1]).filter(q=>dist(q,meter.o)>25);
   const angles=lines.map(q=>ang(meter.o,q)).sort((a,b)=>Math.abs(diff(a-theta))-Math.abs(diff(b-theta)));
   meter[k]=angles.length&&Math.abs(diff(angles[0]-theta))<3.8?angles[0]:Math.round(theta)
  }
  draw()
 }
 function pack(k,from=0){
  run(Math.max(240,(1-from)*1250),r=>d.locked[k]=blend(from,1,ease(r)),()=>{
   d.locked[k]=1;
   if(d.moves.every(m=>d.locked[m.k]===1||d.id==='A3'&&index===1&&m.k==='ABC'))f=1
  })
 }
 function locate(p){
  if(f===1||!['move','fit','return'].includes(d.shots[index].type))return null;
  return d.moves.filter(m=>d.locked[m.k]!==1&&!(index===1&&d.id==='A3'&&m.k==='ABC')).map(m=>{
   const a=at(m.from,m.angle+m.v/2,m.rad*.62);
   return {...m,score:dist(p,a)}
  }).sort((a,b)=>a.score-b.score).find(m=>m.score<Math.max(42,m.rad*.95))
 }
 svg.onpointerdown=e=>{
  if(e.button!==0||gesture)return;e.preventDefault();stop();svg.setPointerCapture(e.pointerId);
  const p=screenPoint(e);
  if(pen){
   ink14.push({pts:[p],c:inkColor});gesture={pen:true,id:e.pointerId};draw();note();return
  }
  if(meter){
   const k=['a','b'].find(s=>dist(p,at(meter.o,meter[s],130))<34)||'o';
   gesture={p,k,id:e.pointerId};meterMove(p,k);return
  }
  if(d.id==='A3'&&index===0&&f===1&&dist(p,boardPoints(d).A)<78)prepare(1);
  const m=locate(p);
  gesture={p,m,id:e.pointerId,init:f,v:+variable.value,change:false};
  if(!m&&rail&&f===0&&dist(p,rail.path[gesture.v])<27){
   gesture.change=true;draw()
  }
  note()
 };
 svg.onpointermove=e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const p=screenPoint(e);
  if(g.pen){const a=ink14.at(-1)?.pts;if(a&&dist(a.at(-1),p)>1.5){a.push(p);draw()}return}
  if(meter){meterMove(p,g.k);return}
  if(dist(p,g.p)>5)g.moved=true;
  if(!g.moved)return;
  if(g.change){
   const target=add(rail.path[g.v],sub(p,g.p));
   vary(rail.path.indexOf(nearest(rail.path,target)));return
  }
  if(g.m){
   const m=g.m,a=add(m.from,sub(p,g.p)),remain=dist(a,m.to);
   let u=clamp(1-remain/Math.max(dist(m.from,m.to),44));
   if(dist(m.to,m.from)<20)u=clamp(dist(g.p,p)/85);
   if(remain<43&&dist(m.to,m.from)>20){u=1}
   d.drag={k:m.k,at:u===1?m.to:a,u};g.snap=u>=.89||dist(p,m.to)<51;
  }else{
   cleanHands();
   const dx=p[0]-g.p[0],dy=p[1]-g.p[1],v=Math.abs(dx)>Math.abs(dy)?dx:dy;
   f=clamp(g.init+(g.init===0?Math.abs(v):g.init===1?-Math.abs(v):v)/335);
   if(f>.98)f=1;if(f<.02)f=0;
  }
  draw();if(solved!==(f===1))note()
 };
 svg.onpointerup=e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;gesture=null;
  if(g.change){draw();return}if(meter||g.pen)return;
  if(g.m){
   const k=g.m.k;d.drag=null;
   if(!g.moved||g.snap)pack(k,g.moved?1:0);else {draw();q('.gest span').textContent='Move the corner closer to the outline. You can also tap it to see the path.'}
  }else if(!g.moved){if(f<1)play();else {setStep(index);play()}}
  else note()
 };
 svg.onpointercancel=()=>{gesture=null;d.drag=null;draw();note()};
 variable.oninput=()=>vary(+variable.value);
 scrub.oninput=()=>{stop();cleanHands();f=+scrub.value/1000;draw();note()};
 q('.lesson').onchange=e=>init(cases[e.target.value]);
 const exit=()=>{if(document.fullscreenElement===view)document.exitFullscreen()?.catch(()=>{});document.getElementById('graphic-close')?.click()};
 function execute(k){
  switch(k){
   case 'play':play();break;
   case 'replay':setStep(index);play();break;
   case 'next':if(f<1)setStep(index,1);else if(index+1<d.shots.length)prepare(index+1);break;
   case 'back':setStep(Math.max(index-1,0),index===0?0:1);break;
   case 'reset':init(item);break;
   case 'eye':exact=!exact;draw();note();break;
   case 'chalk':stop();pen=!pen;meter=null;draw();note();break;
   case 'undo':ink14.pop();draw();note();break;
   case 'erase':ink14=[];draw();note();break;
   case 'tone0':case 'tone1':case 'tone2':case 'tone3':inkColor=[PINK,GOLD,MINT,WHITE][+k.slice(-1)];note();break;
   case 'measure':stop();pen=false;meter=meter?null:{o:[380,265],a:0,b:65};draw();note();break;
   case 'pin':reference=reference?null:svgArt(scene(d,index,f).filter(a=>a[0]==='L').map(a=>['L',a[1],GOLD,2.2,.83,0]));draw();note();break;
   case 'minus':vary(+variable.value-1);break;
   case 'plus':vary(+variable.value+1);break;
   case 'close':exit();break;
   case 'film':stop();note();if(document.fullscreenElement===view)document.exitFullscreen()?.catch(()=>{});document.querySelector('[data-act="guide"][data-q="q'+item.id.slice(1)+'"]')?.click();break;
   case 'expand':if(document.fullscreenElement)document.exitFullscreen();else view.requestFullscreen?.().catch(()=>{});break
  }
 }
 view.onclick=e=>{
  const el=e.target.closest('button');if(!el)return;
  if(el.dataset.step!=null)prepare(+el.dataset.step);
  else execute(el.dataset.do)
 };
 const keys=e=>{
  if(!drawer?.classList.contains('open')||e.target.matches('select')||document.querySelector('.gd-modal:not([hidden])'))return;
  const k=e.key.toLowerCase();
  if(e.target.matches('button')&&k===' ')return;
  if(e.target.matches('input')&&k.startsWith('arrow')){e.stopPropagation();return}
  const cmd={p:'chalk',arrowleft:'back',arrowright:'play',pagedown:'play',pageup:'back',' ':'play',escape:'close',f:'expand',r:'replay'}[k];
  if(cmd){e.preventDefault();e.stopPropagation();if(!e.repeat)execute(cmd)}
 };
 window.addEventListener('keydown',keys,{capture:true,signal:abort.signal});
 const sizeWatcher=typeof ResizeObserver==='function'?new ResizeObserver(fitMath):null;
 sizeWatcher?.observe(q('.pad'));
 const watch=new MutationObserver(()=>{if(drawer&&!drawer.classList.contains('open'))dispose14?.()});
 if(drawer)watch.observe(drawer,{attributes:true,attributeFilter:['class']});
 dispose14=()=>{stop();stopped=true;sizeWatcher?.disconnect();watch.disconnect();abort.abort();dispose14=null};
 init(item);requestAnimationFrame(()=>{if(!stopped){fitMath();view.focus({preventScroll:true})}})
}
// Lesson links open the matching reader control after layout is ready.
if(typeof location!=='undefined'&&typeof MutationObserver!=='undefined'){
 const args14=new URLSearchParams(location.search),v=args14.get('demo')||args14.get('film');
 if(v&&hasGraphic('q'+v)){
  const open14=()=>{
   const b=document.querySelector('[data-q="q'+Number(v)+'"][data-act="'+(args14.has('demo')?'graphic':'guide')+'"]');
   if(b){monitor14.disconnect();requestAnimationFrame(()=>b.click())}
  };
  const monitor14=new MutationObserver(open14);monitor14.observe(document.body,{subtree:true,childList:true});open14()
 }
}
