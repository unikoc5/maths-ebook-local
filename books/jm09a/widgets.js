import { run, step, pick, select, svg, line, label, ink, blue, orange, violet, hot, math } from '../../engine/widgets/s1-workbench.js';
const rad=a=>a*Math.PI/180;
const at=(a,r)=>[260+r*Math.cos(rad(a)),148-r*Math.sin(rad(a))];
const notation=(x,y,s,c)=>'<foreignObject x="'+(x-62)+'" y="'+(y-20)+'" width="124" height="40" pointer-events="none"><div xmlns="http://www.w3.org/1999/xhtml" style="display:grid;place-items:center;height:100%;font-size:15px;color:'+c+'">'+math(s)+'</div></foreignObject>';
// Directions in degrees, measured anticlockwise. A sector can cross 0°.
// A square marks a given right angle, never merely a near-right angle.
function fan(rays,wedges,focus=[],extra=''){
 return (i,chosen)=>{
  const names=Object.keys(rays);
  const active=focus[Math.min(i,focus.length-1)]||[];
  let areas='',edges='',terms='';
  for(const [a,b,t,known,from,details={}] of wedges){
   const key=a+b,start=rays[a],span=(rays[b]-start+360)%360,mid=start+span/2;
   const picked=chosen.includes(key),selected=picked||active.includes(key),color=picked?orange:selected?(active.indexOf(key)===1?orange:blue):ink;
   const r=details.r||61, right=t==='square';
   const p=at(start,r),q=at(start+span,r);
   const path=right?'M260,148 L'+at(start,26)+' L'+at(mid,26*Math.SQRT2)+' L'+at(start+span,26)+' Z':
    'M260,148 L'+p+' A'+r+','+r+' 0 '+(span>180?1:0)+' 0 '+q+' Z';
   const fill=selected?(color===orange?'#ffdebc':'#c6d8ff'):'#e6ebf6';
   const arc='M'+p+' A'+r+','+r+' 0 '+(span>180?1:0)+' 0 '+q;
   const shape='<path d="'+path+'" fill="'+fill+'" stroke="'+(right?color:'none')+'" stroke-width="2.3"/>'+
    (right?'':'<path d="'+arc+'" stroke="'+(selected?color:'#758aa7')+'" stroke-width="'+(selected?4:1.6)+'" fill="none"/>');
   const loc=at(mid+(details.shift||0),details.offset||85);
   areas+='<g class="'+(selected?'s1-in':'')+'">'+shape+'</g>';
   const text=known!=null&&i>=from?known+'^\\circ':t;
   if(text&&text!=='square')terms+=notation(...loc,text,color);
   {
    const end=at(start+span,115);
    terms+=hot(key,'<path d="M260 148 L'+at(start,115)+' A115 115 0 '+(span>180?1:0)+' 0 '+end+' Z" fill="transparent"/>','Sector '+a+' O '+b);
   }
  }
  for(const n of names){
   const length=extra&&n==='B'?114*Math.sin(rad(50))/Math.sin(rad(60)):114;
   edges+=line(at(0,0),at(rays[n],length),ink,2.1);
   if(!n.startsWith('_'))edges+=label(...at(rays[n],length+17),n,ink,17);
  }
  return svg(areas+edges+extra+label(260,148,'O',ink,14,'stroke="white" stroke-width="6" paint-order="stroke"')+terms,300);
 };
}
const val=(ask,v,h,w)=>step(ask,v,h,w,{unit:'°'});
const full=()=>pick('Which total covers all four sectors?',['$90^\\circ$','$180^\\circ$','$360^\\circ$'],'$360^\\circ$','Trace the four sectors until you reach the starting ray again.','One complete turn is $360^\\circ$.');
function lesson(title,given,paint,steps,summary){return {title,given,steps,paint,summary}}
const straight='Angles on a straight line total $180^\\circ$.';
const opposite='Vertically opposite angles are equal.';
const q2=[
 lesson('Split a straight angle','A, O and D lie on a straight line.',
 fan({A:180,B:135,C:90,D:0},[['D','C','square'],['C','B','x',45,3],['B','A','x',45,3]],[['tap'],['DC'],['CB','BA']]),[
  select('Tap the sector you can measure without finding x.','DC','Look for the small square.','The square marks $\\angle COD=90^\\circ$.'),
  val('How much of the straight angle is left for both equal sectors?',90,straight,'$180^\\circ-90^\\circ=90^\\circ$ remains.'),
  val('What is the size of one equal sector?',45,'Share the remaining angle equally.','$2x=90^\\circ$, so $x=45^\\circ$.')
 ],'Both equal sectors together fill the other right angle.'),
 lesson('Read the whole expression','A, O and D lie on a straight line.',
 fan({A:160,B:105,C:75,D:-20},[['B','A','55^\\circ'],['C','B','30^\\circ'],['D','C','x+15^\\circ',95,2]],[['tap'],['DC']]),[
  select('Tap the sector that includes the extra 15°.','DC','Read the expression between OC and OD.','$\\angle COD=x+15^\\circ$.'),
  val('Find the complete angle COD.',95,straight,'$180^\\circ-55^\\circ-30^\\circ=95^\\circ$.'),
  val('Now find x.',80,'Remove the extra 15° from the whole sector.','$x=95^\\circ-15^\\circ=80^\\circ$.')
 ],'The angle and the unknown have different values.')];
const q5=[
 [{_a:165,_b:105,_c:7,_d:-83},[['_b','_a','60^\\circ'],['_c','_b','x-14^\\circ',98,3],['_d','_c','square'],['_a','_d','x',112,3]],'x',112,210,'60^\\circ+90^\\circ','2x-14^\\circ','(210^\\circ+14^\\circ)\\div 2','_c_b','_a_d'],
 [{_a:140,_b:41,_c:8,_d:203},[['_b','_a','3c',99,3],['_c','_b','c',33,3],['_d','_c','5c',165,3],['_a','_d','2c-3^\\circ',63,3]],'c',33,363,'-3^\\circ','11c','363^\\circ\\div11','_a_d','_b_a','_c_b','_d_c'],
 [{_a:117,_b:17,_c:262,_d:187},[['_b','_a','100^\\circ'],['_a','_d','2x',70,3],['_d','_c','75^\\circ'],['_c','_b','3x+10^\\circ',115,3]],'x',35,175,'100^\\circ+75^\\circ+10^\\circ','5x','175^\\circ\\div5','_a_d','_c_b']
].map(([r,w,k,x,n,fixed,left,div,...keys],j)=>lesson('Complete a turn','Find $'+k+'$ using the labelled sectors.',
 fan(r,w,[[],keys,keys]),[full(),val(j===1?'Collect the terms in c. What is 11c?':j===2?'Set aside the known angles and the extra 10°. What is 5x?':'After the 60° sector and the right angle, what is left?',n,
 j===1?'The four coefficients add to 11. Add 3° to both sides.':'Subtract the fixed amounts from a full turn.',
 '$'+left+'=360^\\circ-('+fixed+')='+n+'^\\circ$.'),
 val('Find '+k+'.',x,j===0?'Add 14° before sharing between the two equal x terms.':'Divide by the coefficient of '+k+'.','$'+k+'='+div+'='+x+'^\\circ$.')
 ],'Check that the four labelled angles make a full turn.'));
const q7=[
 [{A:158,B:-22,C:198,D:18},[['A','C','y',40,3],['B','D','3y-80^\\circ',40,3]],'AC','BD','y','3y-80^\\circ','2y=80^\\circ',40,'Subtract y from both sides and add 80°.'],
 [{A:158,B:-22,C:262,D:82,E:56},[['A','C','4b',104,3],['B','E','78^\\circ'],['E','D','b',26,3]],'AC','BE,ED','4b','78^\\circ+b','3b=78^\\circ',26,'Remove one b from each side.'],
 [{A:116,B:-64,C:196,D:16,X:-10},[['A','C','2p-28^\\circ',80,3],['X','D','26^\\circ'],['B','X','p',54,3]],'AC','XD,BX','2p-28^\\circ','p+26^\\circ','p=26^\\circ+28^\\circ',54,'Remove p from both sides, then add 28°.']
].map(([r,w,l,rhs,a,b,simple,v,h],k)=>lesson('Across the intersection','AB and CD cross at O.',
 fan(r,w,[[l,'tap'],[l,...rhs.split(',')],[l,...rhs.split(',')]]),[
 select('Tap '+(k?'both pieces of ':'')+'the angle vertically opposite the blue sector.',rhs,'Follow AO and CO through O to the opposite rays.',opposite+' $\\angle AOC=\\angle BOD$.'),
 pick('How do the expressions compare?',['$=$','$+$ gives 180°','$+$ gives 360°'],'$=$',opposite,'$'+a+'='+b+'$.'),
 val('Solve for '+['y','b','p'][k]+'.',v,h,'$'+simple+'$, so $'+['y','b','p'][k]+'='+v+'^\\circ$.')
 ],'The two opposite angles have equal measures.'));
const q10=lesson('Divide the opposite angle','AB and CD intersect. $\\angle BOC=5\\angle AOE$.',
 fan({A:155,B:-25,C:210,D:30,E:130},[['B','D','55^\\circ'],['C','B','?',125,2],['E','A','',25,3],['D','E','',100,4]],[['tap'],['CB','BD'],['EA','CB'],['DE','EA'],['DE']]),[
 select('Tap the sector that completes a straight angle with 55° along CD.','CB','The two angles must share OB.','C, O and D are collinear.'),
 val('Find angle BOC.',125,straight,'$\\angle BOC=180^\\circ-55^\\circ=125^\\circ$.'),
 val('Angle AOE is one of five equal shares. Find its size.',25,'Divide angle BOC by five.','$\\angle AOE=125^\\circ\\div5=25^\\circ$.'),
 val('How much of angle AOD is left for DOE?',100,opposite+' Remove angle AOE.','$\\angle AOD=\\angle BOC$, so $\\angle DOE=125^\\circ-25^\\circ=100^\\circ$.')
 ],'The small sector and the remaining sector together match BOC.');
const q12=lesson('Compare two sweeps','$\\angle AOD=161^\\circ$, $\\angle AOC=138^\\circ$, $\\angle AOB=2\\angle COD$.',
 fan({A:161,B:115,C:23,D:0},[['C','B','',92,4],['B','A','',46,3],['D','C','',23,2]],[['tap'],['DC'],['BA','DC'],['CB']]),[
 select('Both sweeps start at OA. Tap the extra sector in AOD.','DC','The two end rays are OC and OD.','Only $\\angle COD$ is outside the shorter sweep.'),
 val('Find angle COD.',23,'Take the difference of the two sweeps.','$\\angle COD=161^\\circ-138^\\circ=23^\\circ$.'),
 val('Double that sector. How large is angle AOB?',46,'AOB is twice COD.','$\\angle AOB=2(23^\\circ)=46^\\circ$.'),
 val('Find the middle angle BOC.',92,'AOC contains AOB and BOC.','$\\angle BOC=138^\\circ-46^\\circ=92^\\circ$.')
 ],'All three sectors together give 161°.');
const q14=lesson('Find the overlap','AOD is straight. $\\angle AOC=123^\\circ$ and $\\angle BOD=135^\\circ$.',
 fan({A:180,B:135,C:57,D:0},[['B','A',''],['C','B','',78,3],['D','C','',57,2]],[['tap'],['DC'],['CB','DC'],['CB']]),[
 select('Tap the sector counted in both given angles.','CB','Look between the two inner rays.','Both sweeps include $\\angle BOC$.'),
 val('Find the sector outside AOC.',57,straight,'$\\angle COD=180^\\circ-123^\\circ=57^\\circ$.'),
 val('Remove COD from BOD. What is the overlap?',78,'BOD consists of BOC and COD.','$\\angle BOC=135^\\circ-57^\\circ=78^\\circ$.')
 ],'The overlap also equals the excess over 180°.');
const q18=lesson('Carry an angle across','AOB, COD and EOF are straight. $\\angle AOC=\\angle BOE$.',
 fan({A:180,B:0,C:142,D:-38,E:38,F:218},[['F','D','104^\\circ'],['E','C','',104,1],['C','A','x',38,3],['B','E','x',38,3]],[['tap','FD'],['EC'],['CA','BE']]),[
 select('Tap the angle vertically opposite 104°.','EC','Extend FO and DO past O.',opposite+' $\\angle COE=104^\\circ$.'),
 val('What remains over the straight line AB?',76,straight,'$180^\\circ-104^\\circ=76^\\circ$.'),
 val('How large is angle AOC?',38,'The two outer angles are equal.','$\\angle AOC=76^\\circ\\div2=38^\\circ$.')
 ],'The two equal angles flank the 104° sector.');
// Q23. Draw the two interior angles from the actual rays of triangle AOB.
function givenCorners(){
 const O=at(0,0),A=at(145,114),B=at(215,114*Math.sin(rad(50))/Math.sin(rad(60)));
 function corner(v,p,q,degrees){
  const unit=([x,y])=>{const dx=x-v[0],dy=y-v[1],d=Math.hypot(dx,dy);return [dx/d,dy/d]};
  const a=unit(p),b=unit(q);
  const end=u=>v.map((n,j)=>n+23*u[j]);
  const k=41/Math.hypot(a[0]+b[0],a[1]+b[1]);
  return '<path d="M'+end(a)+' A23 23 0 0 1 '+end(b)+'" fill="none" stroke="'+violet+'" stroke-width="2.5"/>'+
   notation(v[0]+k*(a[0]+b[0]),v[1]+k*(a[1]+b[1]),degrees+'^\\circ',violet);
 }
 return line(A,B)+corner(A,O,B,50)+corner(B,A,O,60);
}
const q23=lesson('Bisect the reflex angle','OC bisects reflex $\\angle AOB$. The triangle has angles $50^\\circ$ and $60^\\circ$ at A and B.',
 fan({A:145,B:215,C:0},[['A','B','',70,1,{offset:31,r:47}],['C','A','',145,3],['B','C','',145,3]],[['AB'],['CA','BC'],['CA','BC'],['CA']],
 givenCorners()),[
 val('Find the angle at O inside the triangle.',70,'Subtract the two known angles from 180°.','$\\angle AOB=180^\\circ-50^\\circ-60^\\circ=70^\\circ$.'),
 val('How large is the turn outside the triangle?',290,'Remove the inner angle from a complete turn.','Reflex $\\angle AOB=360^\\circ-70^\\circ=290^\\circ$.'),
 val('Find one half of this reflex angle.',145,'A bisector makes equal angles.','$\\angle AOC=290^\\circ\\div2=145^\\circ$.')
 ],'The two halves meet along OC, outside the triangle.');
const q27=lesson('Measure a turn in shares','$\\angle AOC=\\angle BOC$ and $\\angle AOB=\\frac{8}{11}\\angle AOC$.',
 fan({A:180,D:90,C:48,B:276},[['D','A','square'],['C','D','',42,4],['B','C','11\\,\\text{parts}',132,2],['A','B','8\\,\\text{parts}',96,3]],[['AB','BC'],['AB','BC'],['AB'],['CD','DA'],['CD']]),[
 step('Use 11 shares for each equal angle and 8 for AOB. How many shares fill a turn?',30,'Count two lots of 11 and one lot of 8.','$11+11+8=30$ shares.'),
 val('How large is one share?',12,'Share the full turn equally.','$360^\\circ\\div30=12^\\circ$.'),
 val('Find the angle with 8 shares.',96,'Multiply one share by 8.','$\\angle AOB=8(12^\\circ)=96^\\circ$.'),
 val('Remove the right angle from the 11 shares in AOC. Find COD.',42,'AOC includes AOD and COD.','$\\angle COD=11(12^\\circ)-90^\\circ=42^\\circ$.')
 ],'The right angle lies inside AOC.');
const q28=lesson('Test the bisector','AB and CD are straight lines. Look for the square at O.',
 fan({A:180,B:0,C:135,D:-45,E:202.5,F:45},[['F','C','square'],['C','A','y',45,2],['B','F','y',45,2],['D','B','',45,3],['E','D','\\tfrac{5y}{2}',112.5,3],['A','E','',22.5,3]],[['tap'],['CA','BF'],['AE','DB','ED'],['DB','ED'],['DB','ED']]),[
 select('Tap the marked right angle.','FC','Its arms point towards C and F.','$\\angle COF=90^\\circ$ (given).'),
 val('Find y on the upper side of AB.',45,straight,'$2y=180^\\circ-90^\\circ$, so $y=45^\\circ$.'),
 val('Find AOE below AB. BOD is vertically opposite AOC.',22.5,'Remove y and five halves of y from 180°.','$\\angle AOE=180^\\circ-45^\\circ-112.5^\\circ=22.5^\\circ$.'),
 val('Trace from B through D to E. How large is BOE?',157.5,'Add BOD and DOE.','$\\angle BOE=45^\\circ+112.5^\\circ=157.5^\\circ$.'),
 pick('Does OE bisect the reflex angle BOF?',['Yes','No'],'Yes','Compare twice BOE with a full turn less BOF.','$2(157.5^\\circ)=315^\\circ=360^\\circ-45^\\circ$.')
 ],'Yes. OE divides the reflex angle into two equal parts.');
const lessons={q2,q5,q7,q10,q12,q14,q18,q23,q27,q28};
export const hasGraphic=id=>!!lessons[id];
export const mountGraphic=(id,root)=>run(root,lessons[id]);
