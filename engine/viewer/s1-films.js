// Use the reader's standard pause / seek controls. All drawing is a pure
// function of the playhead, including reverse seeks and repeated slides.
import {math,svg,label,panel,line,blue,ink,violet,orange,red} from '../widgets/s1-workbench.js';
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>{const a=clamp(x);return a*a*(3-2*a)};
const art=s=>svg(s,348).replace('s1-fig','j20-art s1-native');
const theme=document.createElement('style');
theme.textContent='.s2s-dialog:has(.s1-native){--s2-accent:#334cba!important}.s2s-dialog:has(.s1-native) [data-do="try-lab"]{display:none}';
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
function angleLesson(id,part){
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
export const getAngle=id=>['q6','q11'].includes(id)?{makeScene:part=>angleLesson(id,part)}:null;
