lesson('C3','Cut once, count twice','How many triangle sums are hidden inside four corners?','Subtracted at D',7,7,51,11,t=>{
 const x=(356+t)/11,A=[0,1],B=O,C=at(B,90-2*x,1.45),D=X(A,3*x-90,C,266-4*x);
 return [{A,B,C,D},'ABCDA','DAB:3x ABC:2x BCD:2x+4° CDA:4x-'+t+'°',[
 s('Cut across the quadrilateral','S=2*180°=360°','Draw AC. Each corner split by the diagonal is counted once across the two triangles.','cut AC'),
 s('Rebuild the two triangles','3x+2x+(2x+4°)+(4x-'+t+'°)=360°','Sweep each triangular region in turn. The two pieces cover the original shape.','fan ABCD'),
 s('Gather the eleven parts','11x='+(356+t)+'°~x='+x+'°','Measure the four corners. Their sum stays fixed when the expression at D changes.','whole ABC BCD CDA DAB','ABC:'+2*x+'° BCD:'+(2*x+4)+'° CDA:'+(4*x-t)+'° DAB:'+3*x+'°')
 ],'',{pin:'C'}]
});
lesson('C7','The angle that stays put','Move the right edge. Can the bottom left corner stay fixed?','Lower right',90,108,124,1,t=>{
 const D=O,C=U,B=at(C,180-t,.94),A=add(B,[-1,0]),E=X(D,129,A,233);
 return [{A,B,C,D,E},'ABCDEA','EAB:127° ABC:x BCD:'+t+'° CDE:y DEA:104°',[
 s('Trace the parallel edges','AB'+par+'DC','Slide the top edge along the sloping side until the two lines coincide.','slide AB DC BC'),
 s('Complete a straight angle','x=180°-'+t+'°='+(180-t)+'°','The right pair always uses exactly half a turn, even when BC tilts.','half ABC BCD','ABC:'+(180-t)+'°'),
 s('Make three triangles','S=3*180°=540°','Draw the diagonals from A. Count the triangular pieces.','fan ABCDE'),
 s('Remove the fixed sums','y=540°-180°-127°-104°=129°','The two moving angles cancel as a pair. The corner at D cannot change.','sweep CDE','CDE:129°')
 ],'>AB >DC',{pin:'B'}]
});
lesson('C13','Five turns, one lap','Can you carry every outside corner to the same centre?','Right exterior',64,82,100,6,t=>{
 const x=(280-t)/6,A=O,B=U,C=at(B,10-3*x,1.25),D=at(C,10-3*x-t,1.04),E=X(A,180+x,D,10-5*x-t);
 const ext=(q,r)=>at(r,ang(q,r),.45),F=ext(B,A),G=ext(C,B),H=ext(D,C),I=ext(C,D),J=ext(A,E);
 return [{A,B,C,D,E,F,G,H,I,J},'ABCDEA AF BG CH DI EJ','FAE:x ABG:3x-10° BCH:'+t+'° EDI:2x DEJ:90° ABC:y:2',[
 s('Collect the exterior turns','x+(3x-10°)+'+t+'°+2x+90°=360°','Each change of direction contributes one sector. Assemble them around a single point.','whole FAE ABG BCH EDI DEJ'),
 s('Combine the variable parts','6x='+(280-t)+'°~x='+x+'°','The three variable pieces contain six copies of x in total.','focus FAE ABG EDI','FAE:'+x+'° ABG:'+(3*x-10)+'° EDI:'+2*x+'°'),
 s('Turn back inside','y=180°-'+(3*x-10)+'°='+(190-3*x)+'°','The outside turn and the inside corner share a straight line.','half ABG ABC','ABC:'+(190-3*x)+'°')
 ],':DEJ',{pin:'C',unlabel:'FGHIJ'}]
});
lesson('C15','Which turn is largest?','Rebuild the full circle, then compare the two unknown turns.','First exterior',47,68,95,3,t=>{
 const x=(245-t)/3,turns=[t,2*x-18,x+33,40,60],p={},a=[90];
 turns.forEach(v=>a.push(a.at(-1)-v));
 const q=Array.from({length:5},(_,j)=>at(O,a[j]-turns[j]/2,1/cos(turns[j]/2)));
 Object.assign(p,names(q));q.forEach((v,j)=>p['FGHIJ'[j]]=at(v,ang(q[(j+4)%5],v),.62));
 return [p,'ABCDEA AF BG CH DI EJ','FAB:'+t+'° GBC:2x-18° HCD:x+33° IDE:40° JEA:60°',[
 s('Build the outside ring',t+'°+40°+60°+(2x-18°)+(x+33°)=360°','Move the three known turns first. The remaining pair fills the gap.','whole FAB IDE JEA GBC HCD'),
 s('Find one unit','3x='+(245-t)+'°~x='+x+'°','Remove the known angles and the net extra fifteen degrees.','focus GBC HCD','GBC:'+turns[1]+'° HCD:'+turns[2]+'°'),
 s('Compare the five turns','\\max('+turns.join(',')+')='+Math.max(...turns)+'°','The bars use the same scale. Watch the longest one change as you adjust the first turn.','compare '+turns.join(' '))
 ],'',{unlabel:'FGHIJ',pin:'A'}]
});
function neighbour(n,right){
 const a=360/n,pts=regular(n,right?-90-a/2:45+2*a),letters='CDEFGHIJKLMNOPQRSTUV'.slice(0,n),p={};
 if(right){
  const tags='CDE'+('IJKLMNOPQRSTUV').slice(0,n-6)+'FAB';
  pts.forEach((pt,j)=>p[tags[j]]=pt);
  p.G=add(p.C,[0,-dist(p.C,p.D)]);p.H=add(p.D,[0,-dist(p.C,p.D)]);
  return [p,tags+'C CGHD EH'];
 }else{
  const tags='FE'+('IJKLMNOPQRSTUV').slice(0,n-6)+'DCBA';
  const pp=regular(n,90+a/2).map(([x,y])=>[-x,y]);
  pp.forEach((pt,j)=>p[tags[j]]=pt);
  p.G=at(p.F,ang(p.F,p.E)+90,dist(p.F,p.E));p.H=add(p.G,sub(p.E,p.F));
  return [p,tags+'F FGHE'];
 }
}
lesson('C17','A square meets a hexagon','How much space remains between the two shapes? Change the number of sides.','Polygon sides',6,6,12,1,t=>{
 const [p,l]=neighbour(t,false),u=fmt(180-360/t),v=fmt(90+360/t);
 return [p,l,'AFE:? EFG:90° AFG:?:3',[
 s('Take one regular corner','@AFE=180°-'+fraction('360°',t)+(360%t?'\\approx':'=')+u+'°','A regular polygon shares one complete outside turn equally among its vertices.','sweep AFE','AFE:'+u+'°'),
 s('Fit the square','@EFG=90°','A quarter-turn belongs to the attached square. Follow its two sides.','focus FG FE'),
 s('Find the uncovered part','@AFG=360°-'+u+'°-90°='+v+'°','The three regions meet at F. Complete the circle with the last sector.','whole AFE EFG AFG','AFG:'+v+'°')
 ],':EFG',{unit:'sides',pin:'G',options:[6,8,9,10,12]}]
});
lesson('C25','Turn into the hollow','Which side of the bend at E belongs inside the hexagon?','Angle at D',74,88,104,1,t=>{
 const A=U,B=O,F=at(A,258),C=at(B,240,2.25),D=add(C,[1.53,0]),E=X(D,180-t,F,219);
 return [{A,B,C,D,E,F},'ABCDEFA BF','BAF:78° CBF:69° BFE:90° CDE:'+t+'° !DEF:r',[
 s('Fold the small triangle','@ABF=@AFB='+fraction('180°-78°','2')+'=51°','Bring the two equal sides together. The unmarked portions of B and F match.','fold BAF','ABF:51° AFB:51°'),
 s('Use the complete corner at B','@BCD=180°-69°-51°=60°','The two pieces at B and the corner at C lie between parallel edges.','half CBF ABF BCD','BCD:60°'),
 s('Combine the parts at F','@AFE=90°+51°=141°','At F the right angle and the small base angle are both inside the polygon.','fit AFE BFE AFB'),
 s('Sweep inside the bend','r=720°-'+(399+t)+'°='+(321-t)+'°','Follow the shaded interior, past the straight angle. The exterior notch stays empty.','sweep !DEF','!DEF:'+(321-t)+'°')
 ],'=AB =AF >BA >CD :BFE',{pin:'E',face:'ABCDEF'}]
});
lesson('C31','The tiny angle below','Why is the gap at H so small? Try another regular polygon.','Polygon sides',6,6,12,1,t=>{
 const [p,l]=neighbour(t,true),u=180-360/t,v=270-u;
 return [p,l,'CDE:?:0 CDH:90° HDE:?:2 DHE:?:3',[
 s('Combine the two shapes','@HDE=360°-'+u+'°-90°='+v+'°','Take the interior of the regular polygon and the right angle out of a full turn.','whole CDE CDH HDE','CDE:'+u+'° HDE:'+v+'°'),
 s('Follow the common side','DH=CD=DE','Compare the square side and the polygon side against CD. They have the same length.','focus CD DH DE'),
 s('Fold about the angle bisector','@DHE='+fraction('180°-'+v+'°','2')+'='+(180-v)/2+'°','The thin triangle is isosceles. Its two tips share the remaining angle.','fold HDE DHE','DHE:'+(180-v)/2+'°')
 ],'=CD =DH =DE :CDH',{unit:'sides',pin:'E',options:[6,8,9,10,12]}]
});



// Polygon experiments. Shared perimeter walker and movable triangulation fan.
const spec=(shots,meta)=>[{O},'','',shots,'',{special:true,...meta}];
lesson('C10','A fan of triangles','How many more sides than triangles are there in a complete fan?','Interior sum',540,1260,3240,180,t=>{
 const n=t/180+2;
 return spec([
 s('Cut from a single vertex','S=(n-2)*180°','Leave out the two sides that touch the starting vertex. Every other edge supports one triangle.','fan '+n),
 s('Count the pieces',t+'°\\div180°='+(n-2),'Swing each triangle into the counting row. Every triangle contributes a half-turn.','tiles '+n),
 s('Restore both end sides','n='+(n-2)+'+2='+n,'Count the two gold edges as well. These were the sides touching the starting vertex.','ends '+n),
 s('Repeat for the second sum','3240°\\div180°+2=20','Grow the fan to eighteen pieces. The new boundary has twenty sides.','expand 20')
 ],{n,unit:'°',pin:'O'})
});
lesson('C19','Will the walk close?','Can equal steps with this turning angle return to the start?','Interior angle',106,115,133,1,t=>{
 const e=180-t,n=Math.floor(360/e),g=360-n*e;
 return spec([
 s('Find a single turn','e=180°-'+t+'°='+e+'°','At each corner, keep moving forward before turning. The change of direction is the exterior angle.','corner'),
 s('Walk equal lengths',n+'*'+e+'°='+n*e+'°','Each new edge has exactly the same length and turns through the same angle.','walk '+n),
 s(g?'Measure the missing turn':'Check the last vertex','360°-'+n*e+'°='+g+'°',g?'The heading has yet to return to its start. The gap is smaller than one full step.':'The heading and position both return to their start. The polygon closes.','wheel '+n),
 s(g?'One more step overshoots':'A regular polygon closes',g?(n+1)+'*'+e+'°='+(n+1)*e+'°>360°':'n='+n,g?'The red edge overshoots the start. A regular polygon is impossible. Try an interior angle of 120 degrees.':'An exact number of equal turns fits. Move one degree away and try again.','walk '+(n+!!g))
 ],{e,n,pin:'O'})
});
lesson('C20','Turn by fifteen degrees','How many equal turns make a complete circuit?','Interior angle',120,165,171,1,t=>{
 const e=180-t,n=Math.round(360/e);
 return spec([
 s('Turn at one vertex','e=180°-'+t+'°='+e+'°','The exterior is the small turn away from a straight continuation.','corner'),
 s('Collect equal turns',n+'*'+e+'°=360°','Add successive copies until the direction has made exactly one full turn.','wheel '+n),
 s('Walk the perimeter','n='+fraction('360°',e+'°')+'='+n,'Place one step per turn. The last edge returns to the first vertex.','walk '+n)
 ],{e,n,pin:'O',options:[120,135,140,144,150,156,160,162,165,168,170,171]})
});
lesson('C23','Trade turns for triangles','If two shares make a complete turn, how many triangles fill the polygon?','Interior shares',3,3,9,1,t=>{
 const n=t+2;
 return spec([
 s('Split the outside sum',fraction(2,t)+'S=360°','Two equal shares fill a circle. Separate them into two half-turns.','shares 2'),
 s('Build the interior sum','S='+t+'*180°='+t*180+'°','Give every interior share a triangle. Each one contributes exactly a half-turn.','tiles '+n),
 s('Recover the polygon','n='+t+'+2='+n,'Reassemble the fan and restore the two sides beside the hinge.','ends '+n),
 s('Divide the outside turns','e='+fraction('360°',n)+(360%n?'\\approx':'=')+fmt(360/n)+'°','Carry the exterior turns into the circle. Each vertex contributes the same amount.','wheel '+n)
 ],{e:360/n,n,unit:'shares',pin:'O',given:fraction(2,t)+'S=360°'})
});
lesson('C27','Three of seven triangles','How do seven equal angle sums become the sum of a pentagon?','Triangles kept',1,3,7,1,t=>{
 const n=t+2;
 return spec([
 s('Open the nonagon','S_9=7*180°=1260°','Sweep a fan from one vertex to divide the nonagon into seven triangles.','fan 9'),
 s('Keep the selected fraction','S='+fraction(t,7)+'*1260°='+180*t+'°','Keep the coloured triangular pieces. Only their angle sums matter.','keep '+t),
 s('Build a regular polygon','n='+t+'+2='+n,'Redistribute the vertices evenly. The end edges remain part of the new perimeter.','reform '+n),
 s('Share the interior sum','i='+fraction(t*180+'°',n)+(360%n?'\\approx':'=')+fmt(t*180/n)+'°','All corners in the new polygon have the same size. Compare a single angle with a straight line.','inside '+n)
 ],{n,e:360/n,unit:'pieces',pin:'O',given:fraction(t,7)+'S_9'})
});
lesson('C33','Find the hidden turn','How can four identical turns and a small extra sector make a straight line?','Extra sector',0,20,100,1,t=>{
 const e=(180-t)/4,n=360/e;
 return spec([
 s('Reserve the extra sector','i=3e+'+t+'°','Place the extra angle at the end of a straight line. The remainder contains four equal turns.','reserve'),
 s('Fit four equal pieces','4e=180°-'+t+'°='+(180-t)+'°','Separate the three outside turns inside the interior angle and the fourth beside it.','four'),
 s('Take one piece','e='+fraction((180-t)+'°',4)+'='+e+'°','Keep one turn and repeat it around the centre.','wheel '+n),
 s('Close the polygon','n='+fraction('360°',e+'°')+'='+n,'Each new edge rotates by the same angle. The perimeter closes exactly.','walk '+n)
 ],{n,e,pin:'O',options:[0,20,36,60,84,90,100]})
});
function drawSpecial(d,i,t,{line,dot,word,dash,sector,arrow,time}){
 const {args,type}=d.shots[Math.max(0,i)],n=+args[0]||d.n,e=d.e,u=i<0?0:time(.04,.91),C=[370,271],label=(p,val,c=WHITE,size=27)=>word(p,tex(val),c,size);
 const frame=(o,r,start,sweep)=>{
  line(arc(o,r,start,sweep),RULE,2);
  for(let j=0;j<=sweep;j+=10)line([at(o,start+j,r+4),at(o,start+j,r+(j%30===0?15:9))],MUTE,1.45,.7)
 };
 const path=(n,o,r,angle=90)=>Array.from({length:n},(_,j)=>at(o,angle+j*360/n,r));
 function polygon(v,c=WHITE,w=2.5,op=1){line([...v,v[0]],c,w,op,0)}
 function fan(v,prog,keep=v.length-2){
  const count=v.length-2;
  polygon(v,MUTE,2.6);
  for(let j=0;j<count;j++){
   const r=ease(prog*count-j),a=v[0],b=v[j+1],f=mid(b,v[j+2],r),col=j<keep?palette[j%5]:RULE;
   if(r)line([a,b,f,a],col,2.2,j<keep?.87:.27,j<keep?.27:.06);
   if(r>.92&&j<keep&&count<10)label(mul(add(add(b,f),a),1/3),j+1,WHITE,20);
  }
  dot(v[0],7,MINT)
 }
 function bar(n,m,prog){
  const w=Math.min(99,600/n),base=[380-w*n/2,85];
  for(let j=0;j<n;j++){
   let k=ease(prog*n-j),a=add(base,[w*j+3,0]),b=add(a,[(w-6)*k,0]);
   line([a,b],j<m?palette[j%5]:RULE,10,.88);
  }
 }
 if(['corner','reserve','four'].includes(type)){
  const o=[375,182],a=type==='corner'?e:d.x;
  frame(o,194,0,180);line([[91,182],[662,182]],WHITE,3);arrow(o,[657,182],WHITE);
  if(type==='corner'){
   const b=at(o,a,235);line([o,b],WHITE,3);sector(o,163,a,180-a,SKY);
   sector(o,192,0,a*u,GOLD);
   label(at(o,90+a/2,100),d.x+'°',SKY,31);
   if(u>.7)label(at(o,a/2,226),a+'°',GOLD,27);
  }else{
   if(a)sector(o,189,180-a,a*(type==='reserve'?u:1),PINK);
   if(a)label(at(o,180-a/2,240),a+'°',PINK);
   if(type==='four')for(let j=0;j<4;j++){
    const z=ease(u*4-j);
    sector(o,190,e*j,e*z,j===0?MINT:GOLD);
    if(z>.84)label(at(o,e*(j+.5),149),'e',WHITE,27)
   }
   else line([o,at(o,180-a,221)],PINK,3,u)
  }
  dot(o,5,WHITE);label([375,102],type==='corner'?'180°':'e+i=180°')
 }else if(type==='walk'||type==='wheel'){
  const q=type==='walk',N=n,side=151,centre=[204,268],dial=[557,268];
  const fig=Array.from({length:N+1},(_,j)=>at(centre,-90-e/2+j*e,side));
  line(arc(centre,side,0,360),RULE,1.8);frame(dial,132,0,360);
  const start=d.id==='C19'&&i===3?d.n:0,progress=start+(N-start)*u;
  for(let j=0;j<N;j++){
   const z=clamp(progress-j),a=fig[j],b=fig[j+1],b2=mid(a,b,z),col=(j+1)*e>360.001?PINK:palette[j%5];
   if(z>0){
    line([a,b2],col,3.3);dot(a,N<14?5:3.3,col);
    sector(dial,129,j*e,z*e,col,.99);
    if(!q&&z<1){const r=ang(a,b);sector(mid(a,dial,z),blend(28,129,z),blend(r-e,j*e,z),e,col,.94)}
   }
  }
  let p=mid(fig[Math.min(N-1,Math.floor(progress))],fig[Math.min(N,Math.floor(progress)+1)],progress>=N?1:progress%1);
  dot(fig[0],8,WHITE);dot(p,7,GOLD);line([dial,at(dial,e*progress,151)],GOLD,2.8);
  if(i>0||u>0){label([204,49],Math.floor(progress+.0001)+';'+(Math.floor(progress+.0001)===1?'\\mathrm{edge}':'\\mathrm{edges}'),MINT);
  label([557,49],Math.floor(progress+.0001)+'*'+fmt(e)+'°',GOLD)}
  if(d.id==='C19'&&u>.96&&N*e<360){
   dash(fig[0],p,PINK,2.4);label(at(dial,N*e/2+180,91),(360-e*N)+'°',PINK,22)
  }
 }else if(type==='shares'){
  for(let j=0;j<2;j++){
   const o=[380+(j?1:-1)*158*u,255+(j?70:-70)*u];
   sector(o,138,j*180,180,palette[j]);label(at(o,j*180+90,73),'180°')
  }
 }else if(type==='inside'){
  const v=path(n,[220,259],165),p=v[0],a=ang(p,v[1]),b=[546,190];
  fan(v,1);frame(b,126,0,180);
  sector(p,52,a,180-e,GOLD);
  sector(mid(p,b,u),blend(52,126,u),blend(a,0,u),180-e,GOLD);
  sector(b,126,180-e,e,MINT,u);
  if(u>.9)label([545,116],fmt(180-e)+'°',GOLD);
 }else if(type==='keep'||type==='reform'){
  const count=type==='keep'?n:n-2,base=path(9,[380,284],181);
  if(type==='keep'){
   fan(base,1,7-Math.round((7-count)*u));bar(7,7-Math.round((7-count)*u),1)
  }else{
   polygon(base,RULE,2,1-u);
   const v=path(n,[380,284],181).map((p,j)=>mid(base[j],p,u));
   fan(v,1);bar(count,count,1)
  }
 }else{
  const N=type==='expand'?Math.round(blend(d.n,20,u)):n,v=path(N,[380,301],177);
  if(type==='tiles'){
   polygon(v,MUTE);let count=N-2,w=Math.min(82,663/count);
   for(let j=0;j<count;j++){
    const a=v[0],b=v[j+1],c=v[j+2],r=ease((u-.53*j/count)/.44),l=380-count*w/2+j*w;
    line([a,b,c,a],palette[j%5],2,.7,.17);
    polygon([mid(a,[l+w*.5,108],r),mid(b,[l+4,58],r),mid(c,[l+w-4,58],r)],palette[j%5],2);
   }
  }else{
   fan(v,type==='fan'?u:1);
   if(type==='ends'){
    for(const q of [v[1],v.at(-1)])line([v[0],mid(v[0],q,u)],GOLD,6);
   }
   bar(N-2,N-2,type==='fan'?u:1);
   if(u>.96)label([380,33],(N-2)+'+2='+N,MINT,23)
  }
 }
}
