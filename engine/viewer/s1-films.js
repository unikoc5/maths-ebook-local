// Use the reader's standard pause / seek controls. All drawing is a pure
// function of the playhead, including reverse seeks and repeated slides.
import {math,svg,label,panel,line,blue,ink,violet,orange,red} from '../widgets/s1-workbench.js';
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>{const a=clamp(x);return a*a*(3-2*a)};
const art=s=>svg(s,348).replace('s1-fig','j20-art s1-native');
const theme=document.createElement('style');
theme.textContent='.s2s-dialog:has(.s1-native){--s2-accent:#334cba!important}.s2s-dialog:has(.s1-native) [data-do="try-lab"]{display:none}';
theme.textContent += `
.s2s-dialog:has(.s1-native) .s2s-equation.s2s-current{color:#243777;border-color:#384db6!important;background:#f1f4ff!important}
.s2s-dialog:has(.s1-native) .s2s-current>span,.s2s-dialog:has(.s1-native) .s2s-current::after{background:#384db6}
`;
document.head.appendChild(theme);
const group=(t,s)=>'<g opacity="'+clamp(t)+'">'+s+'</g>';
const tex=(x,y,s,c=ink,w=130,size=21)=>'<foreignObject x="'+(x-w/2)+'" y="'+(y-34)+'" width="'+w+'" height="68"><div xmlns="http://www.w3.org/1999/xhtml" style="height:100%;display:flex;align-items:center;justify-content:center;color:'+c+';font-size:'+size+'px">'+math(s)+'</div></foreignObject>';
const pin=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="'+c+'" stroke="white" stroke-width="2"/>';
const outline=(a,b,y,c,t)=>{
 const h=8*(a<b?1:-1),x=a+(b-a)*ease(t);
 return group(5*t,line([a,y],[x,y],c,4)+line([x-h,y-5],[x,y],c,3)+line([x-h,y+5],[x,y],c,3));
};
function film(id,title,note,eq,cues,draw,parts){
 return {id,title,note,eq,parts,describe:i=>cues[i],duration:i=>i?2750:2350,paint:(i,f)=>art(draw(i,ease(f*1.24)))};
}
const jumps={
 q21:['\\frac67-(-\\frac13)+\\frac12',[0,84,21],[36,50,71],['\\frac67','\\frac{50}{42}','\\frac{71}{42}'],['+\\frac{14}{42}','+\\frac{21}{42}'],['\\tfrac67=\\tfrac{36}{42}','-(-\\tfrac13)=+\\tfrac{14}{42}','\\tfrac{36}{42}+\\tfrac{14}{42}=\\tfrac{50}{42}','\\tfrac{50}{42}+\\tfrac{21}{42}=\\tfrac{71}{42}'],['Use forty-seconds as the common unit.','Subtracting a negative means moving right.','Count 14 units to the right.','Half a unit adds another 21 forty-seconds.'],42],
 q27:['6.8-(+3.3)+(-9.6)',[-80,80,20],[68,35,-61],['6.8','3.5','-6.1'],['-3.3','-9.6'],['6.8','-(+3.3)=-3.3','6.8-3.3=3.5','3.5-9.6=-6.1'],['Start on the positive side.','Subtracting a positive moves left.','Stop at 3.5 and keep that position.','Move left past zero. The remaining distance is 6.1.'],10],
 q33:['0.6-(-\\tfrac45)+(-1.2)',[0,8,1],[3,7,1],['0.6','1.4','0.2'],['+\\frac45','-1.2'],['0.6=\\tfrac35','-(-\\tfrac45)=+\\tfrac45','\\tfrac35+\\tfrac45=\\tfrac75=1.4','1.4-1.2=0.2'],['Each interval is one fifth.','The two minus signs reverse the direction.','Count four intervals right.','Adding a negative moves six intervals back.'],5],
 q35:['9.8-(+2\\tfrac23)+(-7.5)',[-60,300,60],[294,214,-11],['9.8','\\frac{214}{30}','-\\frac{11}{30}'],['-\\frac{80}{30}','-\\frac{225}{30}'],['9.8=\\tfrac{294}{30}','2\\tfrac23=\\tfrac{80}{30}','\\tfrac{294}{30}-\\tfrac{80}{30}=\\tfrac{214}{30}','\\tfrac{214}{30}-\\tfrac{225}{30}=-\\tfrac{11}{30}'],['Measure all three amounts in thirtieths.','Subtract the positive mixed number.','Keep the exact fraction for the next move.','The second move crosses zero by eleven thirtieths.'],30]
};
function jump(id){
 const [problem,[lo,hi,tick],values,vals,changes,eq,cues,den]=jumps[id],X=v=>49+422*(v-lo)/(hi-lo);
 const [a,b,c]=values.map(X);
 return film('01A'+id.slice(1),'Read the direction first','The sign of a change tells you which way to move. The arrow length shows how far.',eq,cues,(i,t)=>{
  let s=tex(260,31,problem,ink,490,23)+line([38,201],[483,201],ink,2);
  for(let u=lo;u<=hi;u+=tick)s+=line([X(u),195],[X(u),208],ink)+label(X(u),226,String(u/den).replace('-','−'),ink,15);
  const first=b>a?blue:orange,second=c>b?blue:orange;
  s+=pin(a,201,ink)+tex(Math.min(470,a),164,vals[0],ink,94,17);
  if(i>=1){
   const f=i===1?t*.4:i===2?.4+.6*t:1;
   s+=line([a,195],[a,106],ink,1,'stroke-dasharray="4 4"')+outline(a,b,106,first,f)+group(i===1?t:1,tex((a+b)/2,77,changes[0],first,130,18));
   if(i>=2)s+=group(i===2?3*t-2:1,pin(b,201,first)+line([b,106],[b,195],first,1,'stroke-dasharray="4 4"')+tex(b,145,vals[1],first,115,17));
  }
  if(i>=3)s+=outline(b,c,260,second,t)+tex((b+c)/2,299,changes[1],second,120,18)+group(t*4-3,pin(c,201,second)+tex(c,165,vals[2],second,95,18)+line([c,207],[c,260],second,1,'stroke-dasharray="4 4"'));
  return s;
 });
}
function gaps(part){
 const [vals,l,r,abc,d,eq]=[
 [['-2','-1','0','1','2','3'],2,4,[1,3,5],'1','(2-0)\\div2=1'],
 [['-10','-6','-2','2','6','10'],0,5,[1,3,4],'4','[10-(-10)]\\div5=4'],
 [['-2','-1.5','-1','-0.5','0','0.5'],0,1,[2,3,5],'0.5','-1.5-(-2)=0.5'],
 [['-\\frac34','-\\frac12','-\\frac14','0','\\frac14','\\frac12'],1,4,[0,2,5],'\\frac14','(\\tfrac14+\\tfrac12)\\div3=\\tfrac14']
 ][part];
 return film('01A2','How much is one gap worth?','Count the gaps between the two known numbers. Each gap has exactly the same value.',[String(r-l)+'\\text{ gap'+(r-l===1?'':'s')+'}',eq,...abc.map((j,k)=>'ABC'[k]+'='+vals[j])],['Count intervals, not tick marks.','Divide the change by the number of gaps.','Use the nearest known tick to locate A.','Follow the same spacing to B.','Continue on the same scale to C.'],(i,t)=>{
  const x=j=>50+j*84;let s=line([27,182],[494,182],ink);
  for(let j=0;j<6;j++){
   const k=abc.indexOf(j);
   s+=line([x(j),173],[x(j),192],ink);
   if(k>=0)s+=label(x(j),147,'ABC'[k],blue,21);
   s+=group(j===l||j===r?1:k<0?0:i>2+k?1:i===2+k?t:0,tex(x(j),230,vals[j],k<0?ink:blue,82,18));
  }
  for(let j=l;j<r;j++)s+=group(i?1:t*(r-l)-(j-l),line([x(j)+3,89],[x(j+1)-3,89],orange,5)+tex(x(j)+42,53,i?d:String(j-l+1),orange,76,17));
  return s+label(260,301,i?'Equal steps along the number line':'Count the gaps',ink,17);
 },['(a)','(b)','(c)','(d)']);
}
function weather(){
 const y=v=>184-6*v;
 return film('01A38','Across zero','Compare the endpoints on a common temperature scale. Split the distance at zero.',[
 '\\text{Chicago}\\quad -14^\\circ\\mathrm C','0-(-14)=14','21-0=21','21-(-14)=35^\\circ\\mathrm C'
 ],['Chicago is the lowest bar. Melbourne is the highest.','Climb from Chicago to zero.','Continue from zero to Melbourne.','Add the lengths of the two climbs.'],(i,t)=>{
  let s=line([24,184],[487,184],ink)+label(17,184,'0',ink,14);
  [16,21,-14,-5,-8].forEach((v,j)=>{
   const x=48+j*78,c=v<0?red:blue,f=i?1:t,z=y(f*v);
   s+=panel(x-18,Math.min(z,184),36,Math.abs(z-184),c)+group(f,label(x,z+(v<0?17:-16),String(v).replace('-','−')+'°',c,17))+label(x,317,['HKSAR','Melbourne','Chicago','Berlin','Zurich'][j],ink,13);
  });
  [[-14,0,red],[0,21,blue]].forEach(([v,w,c],j)=>{
   if(i<=j)return;const f=i===j+1?t:1;
   s+=group(f,line([j?126:204,y(j?21:-14)],[442,y(j?21:-14)],c,1.6,'stroke-dasharray="6 5"')+label(471,y((v+w)/2),w-v,c,19))+line([442,y(v)],[442,y(v+(w-v)*f)],c,5);
  });return s;
 });
}
export function getS2Lesson(id){
 if(!jumps[id]&&id!=='q2'&&id!=='q38')return null;
 return {makeScene:part=>id==='q2'?gaps(part):id==='q38'?weather():jump(id)};
}

function turn(x,y,base,count,total,progress,r,c){
 const pt=(a,l)=>[x+l*Math.cos(a*Math.PI/180),y-l*Math.sin(a*Math.PI/180)];
 const angle=count*base/total*progress;
 let s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="white" stroke="#cbd6e7" stroke-width="1.6"/>';
 for(let j=0;j<Math.max(count,total);j++)s+=line([x,y],pt(j*base/total,r),'#bccce3',1.1);
 if(angle>0)s+='<path d="M'+x+' '+y+' L'+pt(0,r)+' A'+r+' '+r+' 0 '+(angle>180?1:0)+' 0 '+pt(angle,r)+' Z" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-width="3"/>';
 if(Math.abs(angle-90)<.01)s+=line([x+12,y],[x+12,y-12],c,2)+line([x+12,y-12],[x,y-12],c,2);
 return s+pin(x,y,c);
}
// Each sub-question has its own construction. Keep the two endpoints of
// the range distinct, including the round angle and the open 180° boundary.
function kinds(part=0){
 const parts=['(a)','(b)','(c)','(d)','(e)','(f)','(g)'];
 const lesson=(title,note,rows,cues,draw)=>film('05A5',title,note,rows,cues,draw,parts);
 const point=([x,y],r,d)=>[x+r*Math.cos(d*Math.PI/180),y-r*Math.sin(d*Math.PI/180)];
 const ray=(o,r,d,c=ink,w=3,attr='')=>line(o,point(o,r,d),c,w,attr);
 const sweep=(o,r,start,span,c)=>{
  if(span<=0)return '';
  // Splitting the arc avoids the degenerate endpoint of a full turn.
  const arc=' A'+r+' '+r+' 0 0 0 ';
  return '<path d="M'+o+' L'+point(o,r,start)+arc+point(o,r,start+span/2)+arc+point(o,r,start+span)+' Z" fill="'+c+'" fill-opacity=".16" stroke="'+c+'" stroke-width="3" stroke-linejoin="round"/>';
 };
 const square=([x,y],c)=>'<path d="M'+x+' '+(y-19)+' h19 v19" stroke="'+c+'" stroke-width="3.5" fill="none"/>';
 const dashed='stroke-dasharray="5 6"', dim='#8b99b2';
 const stamp=(s,c,t)=>group(5*t-4,label(260,313,s,c,21));
 if(part===0)return lesson('Below the limit','A whole quarter turn measures 90°. Where does the limit of 20° fall?',[
  '0^\\circ<\\theta<20^\\circ','20^\\circ<90^\\circ','\\text{Acute angle}'
 ],['Trace the boundary at 20°. The chosen ray must stay below it.','Compare this narrow slice with a right angle.','Every possible positive angle in this slice is acute.'],(i,t)=>{
  const o=[137,254],a=i===0?20*t:20;
  let s=ray(o,265,0)+ray(o,265,a,orange,2.4,dashed)+sweep(o,186,0,a,orange)+group(i?1:t,tex(423,152,'20^\\circ',orange));
  if(i)s+=group(i===1?t:1,ray(o,200,90,blue)+square(o,blue)+tex(137,31,'90^\\circ',blue));
  if(i===2)s+=ray(o,253,15*t,blue,4)+stamp('Acute angle',blue,t);
  return s+pin(...o,ink);
 });
 if(part===1)return lesson('Beyond a straight angle','Consider all turns up to one complete revolution. Can the two rays coincide?',[
  '\\theta>180^\\circ','180^\\circ<\\theta<360^\\circ\\quad\\text{Reflex}','\\theta=360^\\circ\\quad\\text{Round}'
 ],['Start at a half turn. Exactly 180° is excluded.','Keep turning beyond the straight line. The angle is reflex.','The rays meet again after a full turn. This endpoint counts too.'],(i,t)=>{
  const o=[260,152],a=[180*t,180+90*t,270+90*t][i];
  return ray(o,134,180,dim,2,dashed)+sweep(o,102,0,a,blue)+ray(o,132,0)+ray(o,132,a,orange,4)+pin(...o,ink)+tex(260,106,Math.round(a)+'^\\circ',ink,110,20)+stamp(['Boundary only','Reflex angle','Round angle'][i],i?violet:ink,t);
 });
 if(part===2)return lesson('Join two acute angles','Keep the first angle at 40°. Change the second angle while keeping it below 90°.',[
  '40^\\circ+30^\\circ=70^\\circ','40^\\circ+50^\\circ=90^\\circ','40^\\circ+70^\\circ=110^\\circ','0^\\circ<\\text{sum}<180^\\circ'
 ],['Place the second angle next to the first. The turn stops short of 90°.','Use a larger second angle to reach a right angle exactly.','The second angle is still acute, but the sum passes 90°.','Both angles are less than 90°, so their sum cannot reach 180°.'],(i,t)=>{
  let s='';
  for(let j=0;j<=Math.min(i,2);j++){
   const o=[54+166*j,192],b=[30,50,70][j],u=i>j?1:t;
   s+=group(4*u,ray(o,102,90,dim,1.8,dashed)+ray(o,102,0)+sweep(o,88,0,40*clamp(u*3),blue)+sweep(o,88,40,b*clamp((u-.33)*1.8),orange)+pin(...o,ink));
   s+=group(7*u-6,(j===1?square(o,violet):'')+tex(o[0]+38,53,(40+b)+'^\\circ',ink)+label(o[0]+38,241,['Acute','Right','Obtuse'][j],ink,19));
  }
  return s+group(i===3?t:0,label(260,304,'All three sums are possible',violet,20));
 });
 if(part===3)return lesson('Halve a round angle','A round angle is one complete turn. Split it into two equal turns.',[
  '1\\ \\text{turn}=360^\\circ','360^\\circ\\div 2=180^\\circ','\\text{Straight angle}'
 ],['Sweep once around the centre.','Draw the diameter. The two halves have the same size.','Follow one half from right to left. Its rays point in opposite directions.'],(i,t)=>{
  const o=[260,151];
  return (i?group(i===1?1:.95-.82*t,sweep(o,109,180,180,orange))+sweep(o,109,0,180,blue):sweep(o,109,0,360*t,blue))+
    ray(o,136,0)+(i?ray(o,136*(i===1?t:1),180):'')+pin(...o,ink)+group(i?i===1?t:1:0,tex(260,99,'180^\\circ',blue))+(i===2?stamp('Straight angle',violet,t):'');
 });
 if(part===4)return lesson('Two turns at a corner','Keep the same two sides of the square. Trace the inside turn and the outside turn at the same vertex.',[
  '\\text{Inside}=90^\\circ','\\text{Outside}=360^\\circ-90^\\circ','270^\\circ\\quad\\text{Reflex angle}'
 ],['The square mark shows a right angle inside.','Start at the upright side. Turn around the outside to reach the other side.','The smaller and larger turns together make one revolution.'],(i,t)=>{
  const o=[218,183];
  return panel(218,49,134,134,'white',0,'stroke="'+ink+'" stroke-width="3"')+sweep(o,68,0,90*(i?1:t),blue)+group(i?1:5*t-4,square(o,blue)+tex(305,90,'90^\\circ',blue))+
   (i?sweep(o,90,90,270*(i===1?t:1),orange)+group(i===1?4*t-3:1,tex(92,196,'270^\\circ',orange)):'')+pin(...o,ink)+stamp(i?'Outside the square':'Inside the square',i?orange:blue,t);
 });
 if(part===5)return lesson('The hands at five','At 5 p.m. the minute hand points to 12. The hour hand points to 5.',[
  '360^\\circ\\div12=30^\\circ','5\\times30^\\circ=150^\\circ','90^\\circ<150^\\circ<180^\\circ'
 ],['One gap between adjacent numbers is one twelfth of a turn.','Count the five gaps clockwise from 12 to 5. Use the shorter turn.','The smaller angle is obtuse.'],(i,t)=>{
  const o=[260,149],n=i===0?t:i===1?1+4*t:5;
  let s='<circle cx="260" cy="149" r="129" stroke="'+ink+'" fill="white" stroke-width="2.6"/>';
  for(let j=1;j<=12;j++){
   s+=label(...point(o,110,90-j*30),j,ink,17);
   const a=30*clamp(n-j+1);
   if(a)s+=sweep(o,83,120-j*30-a,a,j%2?blue:violet);
  }
  return s+ray(o,95,90,ink,4)+ray(o,74,-60,ink,6)+pin(...o,orange)+stamp(['One gap','Five gaps','Obtuse angle'][i],blue,t);
 });
 return lesson('Just past a straight line','A difference of one hundredth of a degree is too small to see on the full diagram. Compare the values precisely.',[
  '180.01^\\circ-180^\\circ=0.01^\\circ','180^\\circ<180.01^\\circ<360^\\circ','\\text{Reflex angle}'
 ],['Find the extra turn beyond 180°.','Zoom in on the scale. Each small interval measures 0.01°.','Even this tiny positive excess makes the angle reflex.'],(i,t)=>{
  const o=[260,135],a=180+(i ? .01 : .01*t);
  let s=sweep(o,105,0,a,blue)+ray(o,136,0)+ray(o,136,a,orange)+pin(...o,ink)+tex(260,84,'180.01^\\circ',ink);
  if(i){
   const u=i===1?t:1;
   s+=group(3*u,label(260,181,'Magnified scale',ink,16)+line([54,224],[466,224],ink));
   for(let j=0;j<4;j++)s+=group(3*u,line([77+j*122,215],[77+j*122,233],ink)+tex(77+j*122,255,['179.99','180','180.01','180.02'][j]+'^\\circ',j===2?orange:ink,112,18));
   s+=outline(199,321,224,orange,u)+group(u,pin(199+122*u,224,orange));
  }
  return s+(i===2?stamp('Reflex angle',orange,t):'');
 });
}

function angleLesson(id,part){
 if(id==='q5')return kinds(part);
 if(id==='q6'){
  const rows=[[90,6,5,108,blue,'Right'],[360,4,15,96,orange,'Round'],[180,2,3,120,violet,'Straight']];
  return film('05A6','Compare the three turns','The fractions use different units. Measure each turn in degrees before comparing.',[
   '1\\tfrac15(90^\\circ)=108^\\circ','\\tfrac4{15}(360^\\circ)=96^\\circ','\\tfrac23(180^\\circ)=120^\\circ','96^\\circ<108^\\circ<120^\\circ'
  ],['Use five fifths for a right angle, then add one more fifth.','Split a full turn into 15 equal sectors. Sweep four.','Split a straight angle into thirds. Sweep two.','Read the three sweeps from smallest to largest.'],(i,t)=>rows.map(([b,n,d,a,c,title],j)=>{
   const x=92+j*167,progress=i>j?1:i===j?t:0;
   return label(x,47,title,c,17)+turn(x,157,b,n,d,progress,68,c)+group(3*progress-2,label(x,254,a+'°',c,22))+group(i===3?t:0,label(x,303,['2nd','1st','3rd'][j],ink,17));
  }).join(''));
 }
 const [b,n,d,frac,kind]=[[90,2,1,'2','Straight'],[90,5,3,'\\tfrac53','Obtuse'],[360,1,4,'\\tfrac14','Right'],[180,3,2,'1\\tfrac12','Reflex']][part],a=n*b/d;
 return film('05A11','Name the turn','Start from the size of one right, straight or round angle. Sweep the stated fraction from the horizontal ray.',[
 b+'^\\circ\\div'+d+'='+b/d+'^\\circ',frac+'\\times '+b+'^\\circ='+a+'^\\circ','\\text{'+kind+' angle}'
 ],['First measure one part of the given unit.','Continue until you have the required number of parts.','Compare the sweep with a quarter turn and a half turn.'],(i,t)=>{
  const f=i===0?t/n:i===1?(1+t*(n-1))/n:1;
  return turn(260,166,b,n,d,f,116,blue)+group(i===2?t:0,label(260,318,kind+' angle   ·   '+a+'°',violet,21));
 },['(a)','(b)','(c)','(d)']);
}
export const getAngle=id=>['q5','q6','q11'].includes(id)?{makeScene:part=>angleLesson(id,part)}:null;
