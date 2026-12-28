// Native film and workshop renderers for JM22 and JM23.
// Each construction has its own measurements and checkpoints. All SVG frames
// are pure functions of time so pause, replay and reverse seeking agree.
const ink="#17334f",blue="#2657ce",red="#bc4316",purple="#723ec0",sky="#dbeaff",sun="#ffe0bf",iris="#eee5ff",white="#fff",grey="#8193a8";
const deg=Math.PI/180, sn=a=>Math.sin(a*deg), cs=a=>Math.cos(a*deg), tan=a=>Math.tan(a*deg);
const clamp=x=>Math.min(1,Math.max(x,0)), ease=x=>clamp(x)**2*(3-2*clamp(x)), mix=(a,b,t)=>a+(b-a)*t;
const pt=(x,y,r,a)=>[x+r*cs(a),y+r*sn(a)], mid=(a,b,t=.5)=>a.map((v,j)=>mix(v,b[j],t));
const group=(g,a=1,ex="")=>' <g opacity="'+clamp(a)+'" '+ex+'>'+g+'</g>';
const path=(d,c=ink,w=3,fill="none",ext="")=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+fill+'" stroke-linecap="round" stroke-linejoin="round" '+ext+'/>';
const ln=(a,b,c=ink,w=3,t=1)=>path('M'+a+'L'+mid(a,b,ease(t)),c,w);
const poly=(ps,c=ink,f=sky,w=3)=>path('M'+ps.join('L')+'Z',c,w,f);
const dot=(x,y,r=5,c=ink,b="none",w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>';
const ellipse=(x,y,r,h,c=ink,f=sky,w=2.6)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" stroke="'+c+'" fill="'+f+'" stroke-width="'+w+'"/>';
const rect=(x,y,w,h,f=white,c=ink,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+c+'" stroke-width="2"/>';
const txt=(x,y,s,c=ink,size=20,anchor="middle")=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" dominant-baseline="central" font-size="'+size+'" font-weight="650" stroke="white" paint-order="stroke" stroke-width="4" fill="'+c+'">'+s+'</text>';
const dash=(a,b,c=grey)=>path("M"+a+"L"+b,c,2,"none",'stroke-dasharray="6 6"');
function arcD(x,y,r,a,b){
 const d=b-a, n=Math.max(1,Math.ceil(Math.abs(d)/175));
 let s="M"+pt(x,y,r,a);
 for(let i=1;i<=n;i++)s+="A"+r+" "+r+" 0 0 "+(d>0?1:0)+" "+pt(x,y,r,a+d*i/n);
 return s;
}
const arc=(x,y,r,a,b,c=blue,w=6)=>path(arcD(x,y,r,a,b),c,w);
const sector=(x,y,r,a,b,f=sky,c=blue)=>path(arcD(x,y,r,a,b)+"L"+[x,y]+"Z",c,2.7,f);
const svg=g=>'<svg class="j20-art jm17-art" viewBox="0 0 500 366" role="img" aria-label="Worked construction" xmlns="http://www.w3.org/2000/svg">'+g+'</svg>';
const colors=[blue,red,purple,blue,red,purple];
const serial=(i,f,k)=>ease((i+f-k)*1.35);
const pairs=(s)=>s.split("|");
function lesson(title,note,eq,cues,draw,game){
 return {title,note,eq,cues,draw,game};
}
function selectPart(list,j){
 const m=list[j]||list[0];
 if(list.length>1)m.parts=list.map((u,i)=>u.tab||"("+String.fromCharCode(97+i)+")");
 return m;
}
function marker(x,y,text,c=blue){
 const w=Math.max(64,text.length*10.7+28);
 return rect(x-w/2,y-17,w,34,white,c,17)+txt(x,y,text,c,17);
}
// An angle has two local directions. Shading the wedge never recolours the rays.
function angle(a,v,b,t=1,c=red){
 const bearing=p=>Math.atan2(p[1]-v[1],p[0]-v[0])/deg;
 const start=bearing(a),delta=((bearing(b)-start+540)%360)-180;
 const r=Math.min(42,Math.hypot(a[0]-v[0],a[1]-v[1])*.43,Math.hypot(b[0]-v[0],b[1]-v[1])*.43);
 if(Math.abs(Math.abs(delta)-90)<1.2){
  const u=pt(...v,r*.6,start),w=pt(...v,r*.6,start+delta);
  return group(poly([v,u,[u[0]+w[0]-v[0],u[1]+w[1]-v[1]],w],c,sun),t);
 }
 return group(sector(...v,r,start,start+delta*t,sun,c),t);
}
function triangles(id,eq){
 // Opposite, adjacent and hypotenuse, with the printed angle at the origin.
 const sets={
 "22A1":[["sin",5,"",9,"θ"],["sin",3,"",7,"θ","RPQ"],["sin",7,24,25,"θ","RQP"]],
 "22A2":[["sin",16,30,34,"θ","QRP"],["sin",30,16,34,"φ","PRQ"]],
 "22A3":[["cos","",4,7,"θ"],["cos","",9,15,"θ"],["cos",56,33,65,"θ","YXZ"]],
 "22A4":[["cos",21,20,29,"Q","QPR"],["cos",20,21,29,"R","RPQ"]],
 "22A5":[["tan",3,8,"","θ"],["tan",8,1.8,"","θ","NMV"],["tan",24,10,26,"θ","BCA"]],
 "22A6":[["tan",60,63,"","θ","CBA"],["tan",63,60,"","φ","ABC"]],
 "22A29":[["sin","x","",7,"48°","QRP",48]],
 "22A31":[["cos","","x",10,"53°","PQR",53]],
 "22A33":[["tan","x",6,"","25.2°","QRP",25.2]],
 "22A37":[["tan","15⁄2","10⁄3","","θ","YZX",66.04]],
 "22C11":[["sin","PQ","",7.5,"34°","RQP",34]],
 "22C13":[["cos","",1.5,3,"θ","CBA",60]],
 "22C29":[["tan","BC","a","AC","60°","ABC",60]]
 };
 if(!sets[id])return;
 return sets[id].map(([fn,o,a,h,ref,names="",d],j)=>{
  const v=d||(o&&a?Math.atan(o/a):o?Math.asin(o/h):Math.acos(a/h))/deg;
  const k=Math.min(316/cs(v),215/sn(v)),w=k*cs(v),ht=k*sn(v);
  const sign=["22A1","22A3","22A29","22C11"].includes(id)?-1:1;
  const A=[250-sign*w/2,168+ht/2],B=[250+sign*w/2,A[1]],C=[B[0],A[1]-ht];
  const sides=[[B,C],[A,B],[A,C]],values=[o,a,h],roles=["opposite","adjacent","hypotenuse"],num=fn==="cos"?1:0,den=fn==="tan"?1:2;
  const sideNames=names?[names[1]+names[2],names[0]+names[1],names[0]+names[2]]:roles;
  const out=sets[id].length===1?eq: [eq[(id==="22A1"||id==="22A3")?j:2*j+(id==="22A5"&&j===0?0:id==="22A5"?0:1)]];
  if(out[0]?.startsWith("="))out[0]=eq[eq.indexOf(out[0])-1]+out[0];
  const m=/^[A-Z]$/.test(ref)?"\\angle "+ref:"\\mathrm{"+ref.replace("°","^{\\circ}").replace("φ","\\phi").replace("θ","\\theta")+"}";
  const ratio="\\"+fn+" "+m+"=\\frac{\\text{"+roles[num]+"}}{\\text{"+roles[den]+"}}";
  const question=id==="22C11"?"Lean the board against the stone":id==="22C13"?"Lean the ladder against the wall":id==="22C29"?"Cut the 50 cm splint":"Read the triangle from "+ref;
  const cues=["Stand at "+ref+". The square marks the right angle.","Trace the "+roles[num]+" side first. It goes above the fraction bar.","Use the "+roles[den]+" below the bar. Keep the order.",...out.map((_,i)=>id==="22C29"?"The three pieces must total 50 cm.":i===out.length-1?"Use the marked lengths and simplify.":"Substitute the lengths without rounding.")];
  const positions=sides.map(([u,v],s)=>{const [x,y]=mid(u,v);return [x+[sign*38,0,-sign*32][s],y+[0,26,-24][s]]});
  function draw(i,f,select=false){
   let g="";
   if(id==="22C11")g+=poly([B,[B[0]-68,B[1]],[B[0]-78,B[1]-ht*.6],[C[0]-39,C[1]],C],grey,"#dce4eb");
   if(id==="22C13")for(let z=1;z<10;z++)g+=ln(mid(A,C,z/10),mid(A,C,z/10+.046),red,11);
   g+=poly([A,B,C],ink,"#f4f8ff")+angle(A,B,C,1,ink)+angle(B,A,C,select?1:serial(i,f,0));
   if(!select){for(const [step,s,c]of [[1,num,blue],[2,den,purple]]){
    const t=serial(i,f,step);g+=group(ln(...sides[s],c,7,t),t);
   }}
   sides.forEach(([u,v],s)=>{
    let c=select?ink:i>=1&&s===num?blue:i>=2&&s===den?purple:ink;
    let label=String(values[s]||"");
    if(select)label=names?sideNames[s]:String(values[s]||"?");
    if(label)g+=txt(...positions[s],label,c,21);
   });
   [A,B,C].forEach(([x,y],n)=>{if(names)g+=txt(x+[-sign*18,sign*17,0][n],y+[12,12,-23][n],names[n],ink,18)});
   if(!names||!names.includes(ref))g+=txt(...pt(...A,Math.min(74,k*.39),sign<0?180+v/2:-v/2),ref,red,18);
   if(!select)g+=group(marker(138,337,roles[num],blue),serial(i,f,1))+group(marker(362,337,roles[den],purple),serial(i,f,2));
   return g;
  }
  const game={type:"pick",prompts:["From "+ref+", pick the numerator for "+fn+".","Now pick the denominator for "+fn+"."],targets:[num,den],options:sides.map(([u,v],s)=>[names?sideNames[s]:String(values[s]||"?"),ln(u,v,blue,9),ln(u,v,"transparent",36)]),base:()=>draw(0,1,true),why:["The side across from the angle is opposite.","The short side touching the angle is adjacent.","The longest side faces the right angle."]};
  return lesson(question,"Read the sides relative to the marked angle.",[(names?"\\angle "+names[1]:"\\text{Right angle}")+"=90^{\\circ}","\\text{Numerator}\\quad\\text{"+roles[num]+"}",ratio,...out],cues,draw,game);
 });
}
// Hinged triangles, lengths transferred through a shared side, and auxiliary lines.
// The named edges and construction order also define the student's tracing challenge.
const plans={
"22A38":["Two views of the same triangle","B90,263 C386,263 A386,41","ABC","AC:21 BC:28 AB:35","BAC BC AC ABC AC","Start at A for φ.|The side across from φ is BC.|Subtract the two squares to recover AC.|Switch to B for θ.|Both ratios use AB. Add the two numerators."],
"22A46":["Pass the height from Q to R","Q65,268 S314,268 R435,268 P314,59","QPR QS SR PS","QP:9","PQS PS PR PRS","Mark 40° at Q.|Use the sine to build the shared height.|Find the hypotenuse in the smaller triangle.|Keep PS fixed and use the 60° angle at R."],
"22A49":["Two triangles on one upright","A82,86 B82,270 C177,270 D451,270","ABC ACD BD","AB:16 AC:18 AD:x","ACB AB ADB AD","Identify θ at C.|AB is opposite θ. Divide by AC.|At D the same height faces 23°.|Solve for the longer hypotenuse."],
"22A51":["Build the whole vertical","P63,275 Q329,275 T329,92 S329,37 R451,37","PQT TS SR RQ PT","PQ:16 ST:4 SR:9","QPT QT ST SQ QRS","Use the angle of elevation at P.|Find the vertical rise to T.|The extra 4 cm belongs above T.|Combine the two pieces before using tangent.|Read the angle at R from the complete triangle."],
"22A53":["Double the half-height","B123,268 D123,160 A123,52 C335,268","ABC CD","CD:15 CA:19","BCD BD AB AC ACB DCB","Locate the smaller 27° angle.|Its sine gives the half-height x.|D is the midpoint. Double BD.|The 19 cm side belongs to the outer triangle.|Find the entire angle at C.|Subtract the lower angle to leave θ."],
"22A56":["Find the leftover length","B126,269 A126,45 C225,269 D337,269 E284.3,213.1","ABD BC CD CE","AB:8 AD:11 CD:4","BAD ADB CD ED AE","Use the 8 cm side and the 11 cm hypotenuse.|The other acute angle is complementary.|CD is the small hypotenuse.|Project CD onto the sloping line.|Remove ED from the whole 11 cm."],
"22A59":["Bisect the angle, then test the midpoint","A139,40 B139,200 C139,275 D405,275","ACD BD AB BC","CD:14","ADB BDC BC AC AB","The bisector divides the angle at D evenly.|Subtract 26° from 90° and halve the result.|Use the smaller triangle to get BC.|Find the full height with the 26° angle.|Subtract BC. Equal angles do not force equal lengths."],
"22A61":["Drop the altitude outside the base","B52,258 C326,258 D418,258 A418,47","ABC CD AD BD","BA:5","ABD AD BD ACD CD BC","Use the 30° angle at B.|Drop AD beyond C.|Project the 5 cm side onto BD.|The exterior angle at C is 70°.|Use the short right triangle to get CD.|Subtract to get BC, then use AD as its height."],
"22B1":["Carry the diagonal across","Q67,254 P67,90 R215,254 S438,53","PQR PRS","PQ:9 PR:x RS:15","QPR PQ PR PSR RS","Mark the 42° angle.|PQ is adjacent. PR is the hypotenuse.|Use the unrounded PR in the next triangle.|At S, PR has changed roles. It is opposite θ.|Divide by the 15 cm adjacent side and invert tangent."],
"22B4":["One height, two sight lines","Q59,270 R252,270 S446,270 P59,42","QPS QR RS RP","QR:9 PS:19","PSQ PQ QR PRQ","Use the wide triangle first.|Build its height using 19 and sin 31°.|Use the shorter 9 cm run.|Take the inverse tangent at R."],
"22B12":["Transfer the altitude","A60,261 B273,261 C442,261 D273,54","ABD BCD","AB:ℓ","DAB BD BCD CD","Start at α on the left.|Tangent converts the given base into BD.|At β the altitude is opposite.|Divide by sin β to recover the hypotenuse."],
"22B13":["Cancel the shared side","A96,47 B96,193 D405,193 C335,291","ABD BCD","","BDC BC BD BAD AB","Use y in the lower triangle.|Project BD to get BC.|BD links both right triangles.|Use x to recover the upper vertical.|Divide by AB. The common BD cancels."],
"22B14":["Stitch two projections","P50,76 S293,76 R447,76 Q293,274","PQRS PS SQ","","PQS PS QRS SR PR","Start at θ beside the vertical.|Project PQ onto the left part of PR.|Use φ at R.|Project QR onto the right part.|Join the two lengths along the straight line."],
"22B15":["Cancel a side of the square","P118,43 Q118,277 R352,277 S352,43 T192,277 U352,182","PQRSP PT PU QT SU","","PTQ PT SPU SU PS","Choose the triangle containing θ.|Use sine to recover PT.|Move to the angle φ.|Project the rise SU using tangent.|PS and PQ are equal, so the side length cancels."],
"22B16":["Split the top edge","A71,71 B71,273 C293,215 D415,71 E71,215 F293,71","ABCD AD CE CF AF FD","","CE CF EC AF FD AD","Draw a horizontal through C.|Raise a perpendicular to the top edge.|Project BC horizontally using sin θ.|Slide that width up to AF.|Project CD using cos φ.|Join AF and FD to make AD."],
"22B18":["Which lengths must agree?","P67,267 Q388,267 R388,175 S388,40 T294,40","PQR QS ST TQ PR QR","","PQ QS QR ST QT","Read the projection on PQ.|The given equality transfers it to QS.|The second statement compares QR with ST.|There is no equal-length condition for these two.|Multiply the tangents. The equal sides cancel."],
"22B19":["Find the overlapping thirds","P55,65 Q55,265 T185,265 U315,265 R445,265 S445,143","PQRSP PU ST QT TU UR QU RT","","QU RT PQ RS","QU spans two equal intervals.|RT spans two intervals too. The projections agree.|Transfer the common run through tangent.|The two upright sides can differ. Only I and II hold."],
"22B23":["Split the 42 cm slope","A64,76 D156,76 C439,76 B156,268","ABC AD DC BD","","BD DC BC DB AD AC","Drop a perpendicular from B.|Project the 42 cm side onto DC.|Use the same slope with sine.|This is the common height.|Pythagoras gives the missing short run.|Join AD and DC."],
"22B26":["Cut off a circular segment","A69,129 D250,129 B431,129 O250,217","AOB AB OD AD","","OD AOD AD OD AB","Bisect the chord with a perpendicular.|Each central angle is half of 128°.|Find half the chord using sine.|Use cosine for the perpendicular height.|Remove the triangle from the sector."],
"22B29":["Carry the level across","P80,42 T80,113 Q80,277 U315,277 S315,113 R446,277","PQRS SP ST SU PT TQ","","ST PT TQ SU SR SRU","Draw a horizontal through S.|Project the 14 cm slope onto the vertical.|Subtract PT from the 19 cm height.|Transfer TQ across to SU.|Use the 15 cm hypotenuse.|Take inverse sine for the angle at R."],
"22B33":["Cancel the common altitude","A62,161 C425,161 D425,226 B425,309","ACB AD CD DB","","CAD CD CAB CB DB","Use 20° for the narrow triangle.|Get CD as a multiple of AC.|The entire angle is 40°.|Get the whole BC in the same units.|Subtract CD. Both areas have height AC, so compare bases."],
"22B34":["Slice the trapezium","B56,264 F145,264 C234,264 D433,264 A145,109 E234,109","BAEDC CB AF EC AC FC","","AF BF FC AE EC CD BD","Drop the altitude in the equilateral triangle.|It bisects BC.|The other half has the same length.|Slide FC up to get AE.|Use the 60° triangle for the height.|Use the 30° triangle for CD.|Combine the parallel sides and halve their product with the height."],
"22B38":["Use the crossing to scale","A205,30 E205,237 C205,306 D274,237 B274,306 H256.75,237 K274,214","AE EC CB BD AB CK EH HD","","AEH AHE EAH AE BD ECH DBH","Mark the two right angles.|Use the vertically opposite angles at H.|The parallel edges give equal alternate angles.|AE spans three squares. Compare it with BD.|BD spans one square. The matching widths are in the same 3 to 1 ratio.|EH spans three quarters of a square. Use EC as the adjacent side.|HD spans one quarter of a square. Use DB as the adjacent side."],
"22C15":["Measure the minibus","A138,44 C138,161 B259,161 D138,284","ACB AB CD","AB:4.2","CAB AC CD","The 46° angle is measured from vertical.|The cosine gives the drop to the roof.|Subtract that drop from the 6 m post."],
"22C20":["Separate the lightning rod","S139,285 R388,285 Q388,76 P388,69","SRQ QS PS QP","RQ:35","QSR SR PSR PR PQ","Aim at the roof at 40°.|Find the horizontal distance once.|Raise the sight line by one degree.|Use the same run for the complete height.|Subtract the building height to isolate the rod."],
"22C25":["Trace the water slide","A42,53 E42,135 F42,279 B179,135 C319,135 H319,279 D463,279","ABCD DFE EA EB CH AD AF","AB:20 BC:20 HD:14","AE CH AF EB FD ADF","Resolve the first slope vertically.|The 45° slope rises as far as its run.|Stack both drops to get AF.|Project the first slope horizontally.|Add the three horizontal runs.|Compare total height with total run."],
"22C28":["Tilt the box against the wall","R155,281 S339,115 P265,33 Q81,199 T265,281","RSPQR PR PT RT","RS:65 SP:30","PT PR PRS SRT PRT","Project the upper corner onto the ground.|Use the two box dimensions to get its diagonal.|Find the angle within the box.|Add the tilt of the lower edge.|Project the diagonal vertically to obtain the height."]
};


const graphExtras={
 "22C15":()=>rect(259,161,198,111,"#f49039",ink,16)+[282,341,400].map(x=>rect(x,179,43,34,white,ink)).join("")+dot(303,274,17)+dot(424,274,17)+txt(365,240,"MINIBUS",ink,16)+txt(54,165,"6 m"),
 "22C20":()=>rect(388,76,72,209,"#d4dfef",ink,0)+Array.from({length:18},(_,i)=>rect(399+i%3*19,91+Math.floor(i/3)*30,12,17,white,grey,1)).join("")+ln([388,69],[388,76],ink,4),
 "22C25":()=>poly([[42,53],[179,135],[319,135],[463,279],[42,279]],grey,sky),
 "22B26":(i,f)=>sector(250,217,201,-154,-26,sky)+group(poly([[69,129],[250,217],[431,129]],red,sun),serial(i,f,4)),
 "22B23":()=>txt(68,160,"26 cm")+txt(342,178,"42 cm"),
 "22B38":()=>[0,1,2,3].map(k=>rect(205,30+k*69,69,69,white,grey,0)).join("")+rect(136,99,69,69,white,grey,0)+rect(274,99,69,69,white,grey,0)+txt(113,136,"3x")+txt(311,271,"x")
};
function graph(id,eq){
 const [title,coord,outline,values,order,notes]=plans[id];
 const P=Object.fromEntries(coord.split(" ").map(s=>[s[0],s.slice(1).split(",").map(Number)]));
 const focus=order.split(" "),cues=pairs(notes),edges=new Set();
 outline.split(" ").forEach(s=>{for(let i=1;i<s.length;i++)edges.add(s.slice(i-1,i+1))});
 const measure=values?Object.fromEntries(values.split(" ").map(s=>s.split(":"))):{};
 const edge=(s,c=ink,w=3,t=1)=>ln(P[s[0]],P[s[1]],c,w,t);
 function draw(i,f,quiz=false){
  let g=graphExtras[id]?.(i,f)||"";
  for(const ab of edges){
   const added=({"22B23":"BD","22B16":"CE CF","22B26":"OD","22B29":"ST SU","22B34":"AF","22C28":"PT","22A61":"AD"})[id]?.split(" ").includes(ab);
   if(added)g+=group(dash(P[ab[0]],P[ab[1]]),quiz?.7:serial(i,f,Math.max(0,focus.indexOf(ab))));
   else g+=edge(ab);
  }
  const current=focus[i];
  if(!quiz){
   const mark=(s,t,c)=>s.length===3?angle(...s.split("").map(x=>P[x]),t,c):edge(s,c,8,t);
   if(i)g+=group(mark(focus[i-1],1,colors[(i-1)%3]),1-ease(f*3));
   if(id==="22B38"&&!i)g+=group(mark("BDH",ease(f*1.65),red),ease(f*4));
   g+=group(mark(current,ease(f*1.65),current.length===3?red:colors[i%3]),ease(f*4));
  }
  for(let [s,val] of Object.entries(measure)){
   let a=P[s[0]],b=P[s[1]], [x,y]=mid(a,b),D=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(a[1]-b[1])/D,ny=(b[0]-a[0])/D;
   const sign=(x-250)*nx+(y-160)*ny>0?1:-1;
   g+=txt(Math.max(25,Math.min(475,x+nx*sign*27)),Math.max(17,y+ny*sign*24),val,!quiz&&(current===s||current===s[1]+s[0])?colors[i%3]:ink,18)
  }
  for(const [s,[x,y]] of Object.entries(P)){
   let dx=x<200?-15:x>300?15:0,dy=y<140?-17:y>227?20:0;
   if(!dx&&!dy)dy=-19;
   if(id==="22B38")[dx,dy]=({A:[-16,0],E:[-16,0],H:[-20,-12],K:[15,-6],D:[16,4],B:[16,0],C:[-16,0]})[s];
   if(id==="22C20"&&s==="Q")[dx,dy]=[-18,17];
   if(id==="22C20"&&s==="P")[dx,dy]=[10,-18];
   if(id==="22C15"&&s==="B")[dx,dy]=[13,-15];
   g+=dot(x,y,4)+txt(Math.max(13,x+dx),Math.max(13,y+dy),s,ink,18);
  }
  if(!quiz)g+=group(marker(250,342,(current.length===3?"∠":"")+current,current.length===3?red:colors[i%3]),ease(f*3));
  return g;
 }
 // Follow actual edges with a two-endpoint construction. Reversed order is accepted.
 const targets=[...new Set(focus.filter(s=>s.length===2))];
 const ix=targets.map(s=>focus.indexOf(s));
 const game={type:"connect",P,base:()=>draw(0,1,true),targets, prompts:ix.map((r,i)=>cues[r]+" Which segment do you need?")};
 const ranges={
 "22A38":[0,0,2,3,6],"22A46":[0,1,3,5],"22A49":[0,1,2,3],"22A51":[0,2,3,4,5],"22A53":[0,1,2,4,5,6],"22A56":[0,3,4,5,6],"22A59":[0,1,3,6,7],"22A61":[0,1,2,3,4,5],
 "22B1":[0,1,2,3,5],"22B4":[0,1,2,4],"22B12":[0,1,2,3],"22B13":[0,0,1,1,2],"22B14":[0,0,1,1,3],"22B15":[0,1,2,3,5],"22B16":[0,0,1,2,3,5],"22B18":[0,1,2,3,5],"22B19":[0,1,4,5],"22B23":[0,2,3,3,5,6],"22B26":[0,2,3,4,7],"22B29":[0,2,3,4,4,5],"22B33":[0,0,1,1,5],"22B34":[0,2,2,3,5,6,8],"22B38":[0,1,2,4,5,6,8],
 "22C15":[0,2,3],"22C20":[0,1,3,4,5],"22C25":[0,1,2,3,4,6],"22C28":[0,1,2,4,5]
 };
 const rows=[],stages=[],notesForRows=[];
 // Keep every algebra line between consecutive geometric checkpoints.
 const offsets=ranges[id];
 focus.forEach((s,j)=>{
  const a=offsets[j],b=offsets[j+1]??eq.length;
  const add=expr=>{rows.push(expr);stages.push(j);notesForRows.push(cues[j])};
  if(a===b)add(s.length===3?"\\angle "+s:"\\overline{"+s+"}");
  for(let n=a;n<b;n++){
   if(/^\\,\\text\{[A-D]\}$/.test(eq[n])&&rows.length)rows[rows.length-1]+="\\quad"+eq[n];
   else add(eq[n]);
  }
 });
 return lesson(title,cues[0],rows,notesForRows,(i,f)=>draw(stages[i],i&&stages[i]===stages[i-1]?1:f),game);
}
function dialLesson(title,note,rows,cues,paint,value,unit,prompt,min=0,max=90,step=1,format=x=>String(+x.toFixed(2))){
 const target=+value.toFixed(3);
 const game={type:"dial",min,max,step,target,prompt,unit,format,draw:x=>paint(rows.length-1,1,x)};
 return lesson(title,note,rows,cues,paint,game);
}
function swing(id,eq){
 const [title,len,loss,up,ang]=({
 "22C17":["Lift the pendulum",30,7,1,Math.acos(23/30)/deg],
 "22C18":["Tilt the metronome",9,1,-1,Math.acos(8/9)/deg],
 "22C27":["Swing through 65°",1.8,1.8*(1-cs(65)),1,65],
 "22C22":["Raise the balloon",10,1,-1,Math.asin(sn(35)+.1)/deg]
 })[id];
 const balloon=id==="22C22",swing=id==="22C27",u=balloon||swing?" m":" cm",L=225,p=[balloon?96:swing?128:354,up===1?56:287];
 const cues=balloon?["Keep the 10 m rope taut.","Project the first height at 35°.","Lift the balloon by 1 m along the circular path.","Divide the new height by 10.","Read the new angle."]:swing?["The chain turns about O.","Project the chain onto the vertical.","Subtract to measure the rise.","Both positions are one chain length from O.","Split the two equal base angles.","Join P and Q to form the chord.","Use the vertical rise and the base angle."]:["Keep the pivot fixed. The length stays constant.","Mark the change in vertical height.","Subtract the change from the full length.","Compare the vertical projection with the fixed length.","Use inverse cosine to recover the turn."];
 const target=ang;
 function draw(i,f,x){
  let a=x??(balloon?35*serial(i,f,0)+(ang-35)*serial(i,f,2):ang*serial(i,f,0));
  const base=balloon?0:up*90,turn=balloon?-a:(swing?-a:up*a);
  const A=pt(...p,L,base),B=pt(...p,L,base+turn),H=balloon?[B[0],p[1]]:[p[0],B[1]];
  let g=arc(...p,L,base,base+turn,grey,2)+dash(p,A)+ln(p,B,ink,5)+angle(A,p,B,1,red);
  if(balloon)g+=ln([52,287],[441,287])+ellipse(B[0],B[1]-18,15,20,red,"#ffae83")+dot(...p);
  else g+=dot(...p,7)+dot(...B,12,purple)+dot(...A,9,white,grey);
  const at=x!=null?1:serial(i,f,1);
  const height=balloon?len*sn(a):len*(1-cs(a));
  g+=group(dash(B,H)+ln(H,balloon?B:A,red,6,at)+(!balloon?ln(p,H,blue,5,at):""),at);
  g+=txt(...mid(p,B,.53).map((v,j)=>v+(j?-19:0)),len+u,ink,18);
  if(!balloon)g+=group(txt(H[0]+(swing?-19:19),H[1],swing||up===1?"S":"D",blue,17),at);
  if(swing)g+=group(ln(A,B,purple,5,serial(i,f,4)),serial(i,f,4));
  if(!balloon)g+=txt(p[0]+(swing?-25:25),p[1]-13,up<0?"B":swing?"O":"R")+txt(B[0]-18,B[1]-17,up<0?"C":"Q")+txt(A[0]-18,A[1]+up*18,up<0?"A":"P");
  return g+marker(134,339,(balloon?"Height ":"Change ")+height.toFixed(2)+u,red)+marker(374,339,a.toFixed(1)+"°",blue)
 }
 const rows=eq.slice();
 if(swing)cues.splice(4,0,"Subtract the turn at O from 180°.");
 if(!swing&&!balloon)cues.splice(4,0,"Substitute the two lengths into the ratio.");
 return dialLesson(title,"A fixed length sweeps a circular arc. Read its vertical projection.",rows,cues,draw,target,"°",balloon?"Raise the initial 5.74 m height by 1 m.":swing?"Swing the chain through 65° and read the rise.":"Turn the arm until the vertical change is "+loss+u+".",0,85,.1);
}
function wheel(id,eq){
 const maps={
 "22A7":[["sin",70]],"22A11":[["cos",81]],"22A15":[["tan",72]],"22A16":[["sin",55]],
 "22A19":[["sin",64.158]],"22A24":[["tan",65.556]],"22A25":[["sin",61.874]],
 "22A28":[["sin",Math.asin(6*cs(84))/deg],["cos",Math.acos(4*sn(12))/deg]],"22A40":[["sin",22,75],["sin",11]],
 "22A44":[["cos",77,23],["cos",38,52]],
 "22C1":[["sin",30],["cos",89],["tan",89.42706]],"22C3":[["sin",9,37,81],["cos",84,56,12],["tan",13,49,78]],
 "22C7":[["tan",31,56],["cos",45]],"22C8":[["sin",40]],"22C10":[["cos",45],["tan",60],["cos",52]]
 };
 return maps[id].map(([fn,...vals],j)=>{
  const fun={sin:sn,cos:cs,tan}[fn], name={sin:"Vertical projection",cos:"Horizontal projection",tan:"Rise per unit run"}[fn];
  const inverse=["22A19","22A24","22A25","22A28"].includes(id);
  const goal=vals.at(-1),parts=maps[id].length;
  let last=eq[Math.ceil((j+1)*eq.length/parts)-1];
  if(id==="22C1")last=eq[j];
  if(id==="22C7")last=j?"\\cos45^\\circ+\\sin45^\\circ<2":"\\tan56^\\circ-\\tan31^\\circ>0";
  if(id==="22C10")last=["\\theta=45^\\circ","\\phi=60^\\circ","45^\\circ<\\alpha<60^\\circ"][j];
  const rows=vals.map(a=>"\\"+fn+" "+(+a.toFixed(2))+"^\\circ\\approx"+fun(a).toFixed(4));
  const cues=vals.map(a=>"Turn to "+(+a.toFixed(2))+"°. Read the "+name.toLowerCase()+".");
  if(inverse){rows.unshift(eq[parts===1?0:2*j]);cues.unshift("Start from the given ratio. Rotate until the projection matches it.")}
  if(id==="22A44"){rows.push(eq[2*j]);cues.push("Substitute both projections before taking inverse cosine.")}
  if(id==="22C8"){rows.push("1-\\sin^2\\alpha=\\cos^2\\alpha");cues.push("The remaining square has positive area for an acute angle.")}
  rows.push(last);cues.push(id==="22C3"?"Compare the recorded values from left to right.":id==="22C1"&&j===1?"Zero requires 90°. That endpoint is excluded.":id==="22C10"&&j===2?"Choose any two angles strictly between the two limits.":id==="22C8"?"The expression cannot be negative.":inverse?"Read the angle, then round as requested.":"Keep the unrounded ratio for the final calculation.");
  function draw(i,f,x){
   const index=i-(inverse?1:0),a=x??(index<0?0:index>=vals.length?goal:mix(vals[index-1]||0,vals[index],ease(f*1.3)));
   const S=fn==="tan"?Math.min(209,212/Math.max(1,...vals.map(fun),fun(a))):211;
   const p=[115,267],q=[115+S*(fn==="tan"?1:cs(a)),267-S*(fn==="tan"?tan(a):sn(a))],h=[q[0],267];
   let g=arc(...p,211,0,-90,"#a4b7cf",2)+ln([82,267],[414,267],grey,2)+ln([115,31],[115,280],grey,2);
   g+=poly([p,h,q],ink,sky)+angle(h,p,q,1,red)+ln(...(fn==="cos"?[p,h]:[h,q]),blue,7)+dot(...q,6,blue);
   if(id==="22C8")g+=group(rect(350,85,113*cs(a),113*cs(a),iris,purple,1)+txt(395,64,"cos² α",purple),x!=null?1:serial(i,f,1));
   g+=txt(258,20,name,blue,19)+marker(250,302,(+a.toFixed(2))+"°    "+fn+" = "+fun(a).toFixed(4));
   if(x==null&&vals.length>1)vals.forEach((v,l)=>g+=group(txt(250+(l-(vals.length-1)/2)*157,342,v+"°  "+fun(v).toFixed(3),colors[l],16),serial(index,f,l)));
   return g;
  }
  return dialLesson(name,"Measure in degrees. Keep the reference length fixed.",rows,cues,draw,goal,"°","Find the acute angle where "+fn+" is about "+fun(goal).toFixed(3)+".",.1,89.99,.01);
 });
}


// Circular measurements. The generated traces use the same radius for the arc
// and its straightened strip. Areas use filled regions rather than outlines.
function circleLab(id,eq){
 const data={
 "23A1":[[5,360,"cm"],[6,360,"cm","diameter"]],
 "23A2":[[7,360,"cm","radius"]],"23A4":[[6,360,"mm"],[5.5,360,"cm","diameter"],[29,360,"m","radius"]],
 "23A9":[[11,180,"m","wire"]],"23A12":[[5,42,"cm"]],"23A13":[[3,295,"cm","reflex"]],"23A14":[[27,100,"cm","radius"]],
 "23A16":[[9,260,"mm"],[18,40,"cm","radius"],[24,120,"m","angle"]],
 "23A22":[[32/(Math.PI+2),180,"cm","wire"]],
 "23A28":[[10,120,"","scale"]],"23A38":[[4,45*(2.5*Math.PI-3)/Math.PI,"cm","wire"]],
 "23B1":[[9,360,"m"],[8,360,"mm","diameter"]],"23B3":[[17,360,"cm"],[49,360,"cm","radius"]],
 "23B9":[[14,71,"cm"],[7,299,"cm","reflex"]],"23B12":[[18,60,"mm"],[20,108,"cm","angle"],[40,306,"m","radius"]],
 "23B22":[[10,360,"","scale"]],"23B31":[[5,72,"cm","wire"]],"23B32":[[24,80,"cm","wire"]],
 "23B34":[[10,125,"","scale"]]
 };
 if(!data[id])return;
 return data[id].map(([r,a,u,mode],j)=>{
  const area=id[2]==="B",diam=mode==="diameter",wire=mode==="wire",scale=mode==="scale",reflex=mode==="reflex";
  const unit=u?"\\,\\mathrm{"+u+"}":"",n=x=>+x.toFixed(3),rad=mode==="radius";
  const name=scale?"Rescale the "+(area?"area":"arc"):wire?"Trace every exposed edge":reflex?"Keep the major sector":area?"Sweep out the area":"Unroll the arc";
  const frac=a===360?"":"\\frac{"+n(a)+"}{360}";
  const build=frac+(area?"\\pi("+n(r)+")^2":"\\times 2\\pi("+n(r)+")").replace(/^\\times /,frac?"\\times ":"");
  const res=({"23A4":[1,2,4],"23A16":[0,1,2],"23B3":[2,5],"23B12":[0,1,2]})[id];
  let rows=[diam?"r=\\frac{"+2*r+"}{2}="+r+unit:"r="+n(r)+unit,reflex?"360^\\circ-"+(360-a)+"^\\circ="+a+"^\\circ":n(a)+"^\\circ\\div360^\\circ",build,eq[res?res[j]:data[id].length>1?j:eq.length-1]];
  let cues=[diam?"Halve the marked diameter to get the radius.":"Start with one radius.",reflex?"Leave the small gap empty. Follow the longer way round.":"Turn through the marked fraction of one revolution.",area?"Sweep the radius to cover the sector.":"Straighten the curved length without stretching it.",wire?"Include both straight edges as well as the arc.":area?"The covered region is measured in square units.":"A length uses ordinary units."];
  if(rad||mode==="angle"||id==="23A22"||id==="23A38"||id==="23B32"||id==="23B31"){
   const known={
   "23A2":"2\\pi r=14\\pi","23A4":"2\\pi r=58\\pi","23A14":"\\frac{100}{360}2\\pi r=15\\pi","23A16":j===1?"\\frac{40}{360}2\\pi r=4\\pi":"\\frac{\\theta}{360^\\circ}2\\pi(24)=16\\pi",
   "23A22":"\\pi r+2r=32","23A38":"2.5\\pi+5=8+\\frac{\\theta}{360^\\circ}8\\pi",
   "23B3":"2\\pi r=98\\pi","23B12":j===1?"\\frac{\\theta}{360^\\circ}\\pi(20)^2=120\\pi":"\\frac{306}{360}\\pi r^2=1360\\pi","23B32":"\\frac{\\theta}{360^\\circ}\\pi(24)^2=128\\pi","23B31":"\\frac{72}{360}\\pi r^2=5\\pi"
   }[id];
   rows=[known,(rad||id==="23A22"||id==="23B31"?"r="+n(r)+unit:"\\theta="+n(a)+"^\\circ"),build,rows.at(-1)];
   cues[0]=wire&&!area?"Keep the full length of the wire fixed.":"Use the given measure to recover the missing dimension.";
   cues[1]=rad?"Solve for the radius before drawing to scale.":"Use the fraction of a full turn to recover the missing measure.";
   if(id==="23B31")rows=["\\angle OPQ=\\frac{180^\\circ-72^\\circ}{2}=54^\\circ",known,"r=5\\,\\mathrm{cm}","P=2\\pi+10\\quad\\text{I and II only}"];
   if(id==="23B32")rows=[known,eq[1],eq[2],eq[3]];
   if(id==="23A38")rows=[eq[0],eq[1],eq[2],eq[3]];
  }
  const factor=id==="23A28"?.75:.8;
  if(scale){
   rows=id==="23B22"?["C'=0.8C","r'=0.8r","A'=0.8^2A=0.64A","1-0.64=36\\%"]:["\\theta'=k\\theta","r'="+factor+"r",area?"k(0.8)^2=0.8":"k(0.75)=0.9",area?"k=1.25,\\quad x=25":"k=1.2,\\quad x=20"];
   cues=["Use the original shape as a reference.","Shorten the radius. Keep the old outline visible.",area?"The radius enters twice in the area formula.":"Arc length scales once with the radius.",id==="23B22"?"The missing ring accounts for 36% of the old area.":"Increase the angle to compensate for the smaller radius."];
  }
  const useRadius=rad||a===360||id==="23A22";
  const goal=scale?(id==="23B22"?80:a-100):useRadius?r:a;
  const render=(i,f,x)=>{
   const u0=serial(i,f,0),t=serial(i,f,1),s=serial(i,f,2),last=serial(i,f,3);
   let R=105,A=a*(.0001+.9999*t),rr=r;
   if(scale){R=105*(x!=null&&id==="23B22"?x/100:mix(1,factor,t));A=a===360?360:x!=null?100+x:mix(100,a,s)}
   else if(x!=null){if(useRadius){R=105*x/r;rr=x}else A=x}
   let g=dot(250,146,105,white,"#b6c7d7",2);
   if(scale)g+=a===360?dot(250,146,105,sun,red):area?sector(250,146,105,0,-100,sun,red):arc(250,146,105,0,-100,red,4);
   if(diam)g+=group(ln([250-R,146],[250+R,146],purple,4,u0),1-.7*t);
   const p=[250,146],q=[250+R,146],b=pt(...p,R,-A);
   if(area&&A>.01)g+=group(sector(...p,R,0,-A,sky,blue),scale?1:s);
   if(!area)g+=arc(...p,R,0,-A,blue,6);
   if(wire&&area)g+=group(arc(...p,R,0,-A,blue,6),last);
   g+=ln(p,q,red,4,u0)+group(ln(p,b,wire?red:purple,wire?5:3),t)+dot(...p,4);
   if(id==="23B31")g+=dash(q,b,ink);
   if(reflex)g+=group(arc(...p,39,0,360-a,red,4)+txt(302,186,360-a+"°",red,16),1-.6*t);
   const measure=(area?Math.PI*rr*rr:2*Math.PI*rr)*A/360+(wire&&!area?2*rr:0);
   g+=txt(250,16,scale?"New radius   "+(R/105*100).toFixed(0)+"%":"r = "+n(rr)+" "+u,red,20);
   if(scale)g+=txt(250,280,"New "+(area?"area":"arc")+"   "+((R/105)**(area?2:1)*A/(a===360?360:100)*100).toFixed(1)+"%",purple);
   else if(!area){
    const w=wire?346*A/(A+360/Math.PI):340*A/360;
    g+=group(ln([77,292],[77+w,292],blue,8,s)+txt(77+w/2,271,"Arc",blue,16),s);
    if(wire)g+=group(ln([77+w,292],[423,292],red,8,last)+txt(250+w/2,271,"2r",red,16),last);
   }
   g+=marker(250,339,scale?(id==="23B22"?"Radius":"Angle")+" scale   "+(a===360?R/105*100:A).toFixed(1)+"%":x!=null?n(A)+"°   "+(wire&&!area?"P":area?"A":"L")+" = "+measure.toFixed(2)+" "+u+(area?"²":""):n(A)+"°  of  360°");
   return g;
  };
  const target=(area?Math.PI*r*r:2*Math.PI*r)*a/360+(wire&&!area?2*r:0);
  const prompt=scale?(id==="23B22"?"Shrink the circumference to 80%. Measure the lost area.":"Adjust the angle increase until the new "+(area?"area is 80%":"arc is 90%")+" of the original."):"Rebuild the "+(wire&&!area?"perimeter":area?"area":"arc length")+" of "+target.toFixed(2)+" "+u+(area?"²":"")+". Change the "+(useRadius?"radius":"angle")+".";
  const m=dialLesson(name,cues[0],rows,cues,render,goal,scale?"%":useRadius?u:"°",prompt,scale&&id==="23B22"?40:0,scale?(id==="23B22"?100:60):useRadius?+(r*1.2).toFixed(2):360,useRadius&&!scale?.01:.1);
  if(id==="23B22"){m.game.initial=100;m.game.verify=["What percentage of the original area is lost?",36,"Subtract the remaining area from 100%."]}
  if(res)m.tab="Row "+(j+1);
  return m;
 });
}
function motion(id,eq){
 const clock=id==="23A32",wheel=id==="23A23",tri=id==="23A34";
 return (clock?[0,1]:[0]).map(j=>{
 const goal=clock?j?36:48:wheel?30:tri?150:30;
 function draw(i,f,x){
  let t=x==null?(i+ease(f))/3:x/goal,g="";
  if(clock||tri){
   const a=goal*t*(clock?j?6:30:1),p=[250,171],r=119,start=tri?-120:-90,h=pt(...p,r,start+a);
   g=dot(...p,r,white,grey,2);
   if(clock)for(let l=1;l<=12;l++)g+=txt(...pt(...p,r-18,l*30-90),l,ink,15);
   if(tri)g+=group(poly([p,pt(...p,r,start),pt(...p,r,start-60)],grey,iris),.55)+poly([p,h,pt(...p,r,start+a-60)],purple,iris);
   g+=arc(...p,r,start,start+a,blue,6)+ln(p,h,red,5)+dot(...h,7,red)+dot(...p);
   g+=txt(250,22,tri?"R stays fixed":j?"Minute hand  ·  12 cm":"Hour hand  ·  8 cm",purple,19);
   g+=marker(250,332,+a.toFixed(1)+"°     "+(a*deg*(tri?6:j?12:8)).toFixed(2)+" cm");
  }else{
   const N=goal*t;
   for(const [row,r,n,c]of (wheel?[[87,40,N*1.2,blue],[224,48,N,red]]:[[161,64,N,blue]])){
    const x=92+300*t;
    g+=ln([41,row+r],[462,row+r],grey,2)+ln([92,row+r],[x,row+r],c,6)+dot(x,row,r,white,c,4)+ln([x,row],pt(x,row,r,90+n*360),c,5)+dot(x,row,6,c)+txt(250,row-r-20,(wheel?r===40?"Front  ·  50 cm":"Rear  ·  60 cm":"Radius 11 mm")+"    "+n.toFixed(1)+" turns",c,18)
   }
   g+=marker(250,332,"Travel   "+(N*Math.PI*(wheel?60:2.2)).toFixed(1)+" cm");
  }
  return g;
 }
 const rows=clock?j?eq.slice(2):["2\\text{ days}=48\\text{ h}",eq[0],eq[1]]:tri?[eq[0],"r=RP=6\\,\\mathrm{cm}",eq[1]]:wheel?["D=50\\pi\\times36",...eq]:["C=22\\pi\\,\\mathrm{mm}",...eq];
 const cues=clock?["Track the tip, keeping the hand length fixed.","Convert time to the fraction of a revolution.","Multiply the number of turns by the circumference."]:tri?["Keep R fixed.","P traces an arc of radius 6 cm.","Measure only 150° of a full turn."]:wheel?["Mark a point on each tyre.","Both wheels travel the same distance.","The larger wheel makes fewer turns."]:["Mark the point in contact with the ground.","Each turn lays down one circumference.","Convert the distance from millimetres to centimetres."];
 return dialLesson(clock?"Follow the clock hand":tri?"Rotate about R":wheel?"Synchronise the wheels":"Roll the coin",cues[0],rows,cues,draw,goal,clock?j?" min":" h":tri?"°":" turns",clock?j?"Move the minute hand from 3:00 to 3:36.":"Advance the hour hand by two days.":tri?"Make the triangle turn clockwise by 150°.":wheel?"Make the front wheel complete 36 turns by adjusting the rear wheel.":"Roll the coin through 30 turns. Read the distance.",0,goal*1.2,1);
 });
}
// Composite regions are rebuilt piece by piece. Each layer has its own
// motion and is selectable independently on the construction bench.
function pieces(title,rows,steps,base="",unit=""){
 const game={type:"parts",targets:steps.map((_,i)=>i),prompts:steps.map(s=>s[1]),options:steps.map(([name,,draw])=>[name,draw(1)]),base:()=>base};
 const draw=(i,f)=>{
  let g=base;steps.forEach(([name,cue,render],j)=>{const t=serial(i,f,j);if(t)g+=group(render(t),ease(t*3))});
  return g+group(marker(250,340,steps[i][0]+unit,colors[i%3]),ease(f*3));
 };
 return lesson(title,steps[0][1],rows,steps.map(s=>s[1]),draw,game);
}
function regions(id,e){
 const r=110,p=[250,165],ring=(R,from,to,c)=>t=>arc(...p,R,from,mix(from,to,t),c,8);
 const full=(R,a,c,fill)=>t=>sector(...p,R,0,-a*t,fill,c);
 const ray=(a,b,c)=>t=>ln(a,b,c,7,t);
 const frame=dot(...p,110,white,grey);
 if(id==="23A18"||id==="23A43"){
  const minor=id==="23A18",ang=minor?140:320,start=minor?-160:-70,stop=start+(minor?ang:ang);
  const inner=minor?55:48;
  return pieces("Follow the closed boundary",[minor?"R=72,\\ r=36":"R=r,\\ OP=r-6",minor?"L_1=56\\pi":"L_1=\\frac{320}{360}2\\pi r",minor?"L_2=28\\pi":"L_2=\\frac{40}{360}2\\pi(r-6)",e.at(-1)],[
   ["Two links",minor?"Each straight link is 36 cm.":"Start with the two 6 cm links.",t=>ray(pt(...p,inner,start),pt(...p,r,start),red)(t)+ray(pt(...p,inner,stop),pt(...p,r,stop),red)(t)],
   ["Outer arc",minor?"Trace 140° at radius 72.":"Take the long way round, leaving a 40° gap.",ring(r,start,stop,blue)],
   ["Inner arc",minor?"Trace the same angle at half the radius.":"Bridge the gap at the smaller radius.",ring(inner,stop,minor?start:start+360,purple)],
   ["Closed path",minor?"Add both curves and both links.":"Set the complete boundary equal to 75 cm.",t=>group(txt(250,26,minor?"140°":"320° + 40°",blue),t)]
  ],dot(...p)+dash(p,pt(...p,r,start))+dash(p,pt(...p,r,stop)));
 }
 if(id==="23A19"||id==="23A20"){
  const yin=id==="23A20",y=163;
  return pieces("Trace only the outside",[yin?"L_1=7\\pi":"L_1=6\\pi",yin?"L_2=3.5\\pi":"L_2=3\\pi",yin?"L_3=3.5\\pi":"12-6=6",e.at(-1)],[
   ["Large semicircle","Start with the full diameter of "+(yin?14:12)+" cm.",t=>arc(250,y,125,yin?-90:0,(yin?-90:0)+180*t,blue,7)],
   ["Small semicircle",yin?"Follow the upper bulge. Its diameter is 7 cm.":"Follow the raised arc of diameter 6 cm.",t=>yin?arc(250,y-62.5,62.5,-90,-90-180*t,red,7):arc(250,y,62.5,-180,-180+180*t,red,7)],
   [yin?"Inward arc":"Straight gaps",yin?"The indentation is part of the boundary.":"Include both exposed straight pieces.",t=>yin?arc(250,y+62.5,62.5,-90,-90+180*t,purple,7):ln([125,y],[187.5,y],purple,7,t)+ln([375,y],[312.5,y],purple,7,t)],
   ["Complete rim","Ignore the dashed diameter inside the figure.",t=>group(txt(250,310,yin?"14 cm":"12 cm"),t)]
  ],yin?dash([250,38],[250,288]):dash([125,y],[375,y]));
 }
 if(id==="23A40")return pieces("Replace part of the radius",e,[
 ["45° arc","The outer radius is 4 + 4 cm.",t=>arc(408,269,300,180,180+45*t,blue)],
 ["Inner semicircle","Trace the cut-out of diameter 4 cm.",t=>arc(333,269,75,180,180+180*t,red)],
 ["Straight sides","Keep AM and the entire sloping radius BD.",t=>ln([108,269],[258,269],purple,6,t)+ln([408,269],[196,57],purple,6,t)],
 ["Full perimeter","Add only the exposed edges.",t=>group(txt(184,295,"4 cm")+txt(319,140,"8 cm"),t)]
 ],dash([108,269],[408,269]));
 if(id==="23A44")return pieces("Cut a corner from a rectangle",[e[0],e[1],e[3],e[4],e.at(-1)],[
 ["4 to 3 rectangle","Use four horizontal units and three vertical units.",t=>rect(115,55,256*t,192,sky,blue,0)],
 ["25 cm diagonal","The diagonal is five units long.",ray([115,55],[371,247],purple)],
 ["20 cm width","One unit is 5 cm. Scale the four units.",ray([115,55],[371,55],blue)],
 ["15 cm radius","The radius matches the shorter side.",ray([371,247],[371,55],red)],
 ["Quarter cut","Replace two 15 cm edges by a quarter arc.",t=>sector(371,247,192,270,270-90*t,white,red)]
 ]);
 if(id==="23B39")return pieces("Walk the dog around the corner",["r_1=2\\,\\mathrm m","r_2=2-1=1\\,\\mathrm m",e[2],e[3]],[
 ["First quarter","Sweep the two-metre lead from the tether to the wall.",t=>sector(246,205,152,180,180+90*t,sky,blue)],
 ["New pivot","The lead uses one metre to reach the upper corner.",ray([246,205],[246,129],red)],
 ["Second quarter","Sweep the remaining metre above the block.",t=>sector(246,129,76,270,270+90*t,iris,purple)],
 ["Reachable ground","Add the two quarters. Do not count the building.",t=>group(dot(246+76*cs(270+90*t),129+76*sn(270+90*t),9,red)+txt(161,234,"2 m")+txt(282,167,"1 m"),t)]
 ],poly([[94,205],[246,205],[246,129],[398,129],[398,273],[94,273]],ink,"#b9c8d8")+dot(246,205));
 if(["23B7","23B13","23B18","23B36"].includes(id)){
  const [R,h,a]=({"23B7":[5,2,360],"23B13":[16,12,72],"23B18":[5,4,180],"23B36":[30,18,50]})[id],y=a===180?232:a<100?224:162,x=a<100?156:250,S=a<100?181:122;
  let steps=[["Outer sector","Cover the outer radius of "+R+" cm.",t=>sector(x,y,S,0,-a*t,sky,blue)],["Inner cut","Remove the sector of radius "+h+" cm.",t=>sector(x,y,S*h/R,0,-a*t,white,red)]];
  const rows=["\\frac{"+a+"}{360}\\pi("+R+")^2","-\\frac{"+a+"}{360}\\pi("+h+")^2"];
  if(id==="23B18"){steps.push(["Centre semicircle","Restore the inner semicircle of radius 3 cm.",t=>sector(x,y,S*.6,0,-180*t,iris,purple)]);rows.push("+\\frac12\\pi(3)^2")}
  if(id==="23B36"){rows.splice(0,2,e[0],e[1]);steps.push(["Check area","Check statement II with the full outer sector.",t=>group(arc(x,y,S,0,-a*t,blue),t)]);rows.push(e[3]);steps.push(["Check perimeter","The inner perimeter includes two radii too.",t=>arc(x,y,S*h/R,0,-a*t,red)+ln([x,y],[x+S*h/R,y],red,6,t)+ln([x,y],pt(x,y,S*h/R,-a),red,6,t)]);rows.push(e[5])}
  rows.push(e.at(-1));steps.push(["Result","Compare the retained region with the original.",t=>group(txt(250,29,"R = "+R+"   ·   r = "+h+"   ·   "+a+"°"),t)]);
  return pieces("Remove the inner region",rows,steps);
 }
 if(id==="23B25"||id==="23B26"){
  const sq=id==="23B26",l=r/Math.sqrt(2),a=[250-l,165-l],b=[250-l,165+l],c=[250+l,165+l],d=[250+l,165-l];
  return pieces(sq?"Cut out the inscribed square":"Use the intersection of the diameters",sq?[e[0],e[1],e[3],e.at(-1)]:[e[0],e[1],"\\angle PMQ=90^\\circ",e.at(-1)],[
   ["Diameter",sq?"PR passes through the centre, so it spans 28 cm.":"PR passes through M, so halve its 8 cm length.",ray(a,c,blue)],
   [sq?"Equal legs":"Second radius",sq?"The sides of the square are equal legs.":"The other diameter is perpendicular to PR.",t=>sq?ln(a,b,red,6,t)+ln(b,c,red,6,t):ln(b,d,red,5,t)],
   ["Right triangle","Use the right angle to relate the two legs.",t=>group(poly(sq?[a,b,c]:[a,p,b],purple,iris)+angle(a,sq?b:p,sq?c:b,t),t)],
   [sq?"Four segments":"Triangle area",sq?"Remove the square from the disc.":"Multiply the two radii and halve.",t=>group(sq?dot(...p,r,sky,blue)+poly([a,b,c,d],ink,white):poly([a,p,b],purple,iris),t)]
  ],frame+txt(a[0]-16,a[1]-13,"P")+txt(b[0]-15,b[1]+12,"Q")+txt(c[0]+16,c[1]+12,"R")+txt(d[0]+16,d[1]-13,"S")+dot(...p));
 }
 if(id==="23B47"){
  const o=[393,266],a=pt(...o,245,-112),c=pt(...o,245,-168),b=pt(...o,245,-140),d=mid(a,c);
  return pieces("Reflect across OD",[e[0],e[2],e[3],e[4],e[6],e.at(-1)],[
   ["Equal radii","Draw OA and OC from the centre.",t=>ln(o,a,blue,6,t)+ln(o,c,blue,6,t)],
   ["Shared side","Join O to the midpoint D. SSS gives congruence.",ray(o,d,purple)],
   ["Right angles","Equal adjacent angles on AC must be right angles.",t=>angle(a,d,o,t)+angle(o,d,c,t)],
   ["Base angle","Subtract 14° from 90° to get 76°.",t=>angle(a,b,o,t)],
   ["Central angle","The two matching halves each contribute 28°.",t=>angle(a,o,b,t)+angle(b,o,c,t,purple)],
   ["56° sector","Sweep through both halves at radius 15 cm.",t=>group(sector(...o,245,-112,-112-56*t,sky,blue),.55)]
  ],poly([o,a,b,c],grey,white)+ln(a,c)+ln(o,b)+txt(a[0],a[1]-16,"A")+txt(b[0]-17,b[1]-12,"B")+txt(c[0]-16,c[1],"C")+txt(413,266,"O")+txt(d[0]+20,d[1]+13,"D"));
 }
 const cres=id==="23A46",small=id==="23B42",o=cres?[187,163]:small?[246,261]:[117,241],R=cres?106:small?171:214;
 const start=cres?-60:small?-90:-75,end=cres?60:small?-30:-15,A=pt(...o,R,start),B=pt(...o,R,end),M=mid(A,B);
 const bg=cres?dot(...o,R,white,grey)+dot(o[0]+R,o[1],R,"none",grey):small?arc(...o,R,180,360,grey,3)+ln([75,261],[417,261]):"";
 return pieces(cres?"Find the exposed major arc":"Remove the triangle from the sector",cres?[e[0],e[2],e[3],e[4],e.at(-1)]:[small?e[0]:"OA=OB=AB=4","\\theta=60^\\circ",e[3],small?"A_{\\triangle}=\\sqrt3":"A_{\\triangle}=2\\sqrt{12}",e.at(-1)],[
  ["Equal sides",cres?"Join the two centres. Three equal radii form an equilateral triangle.":"Join the centre to both ends of the chord. All three sides agree.",t=>group(poly([A,o,cres?[o[0]+R,o[1]]:B],blue,sky),t)],
  ["60° angle","Each angle in the equilateral triangle is 60°.",t=>angle(A,o,cres?[o[0]+R,o[1]]:B,t)],
  [cres?"Lower triangle":"Perpendicular",cres?"Reflect the triangle to obtain 120° at O.":"Halve the chord. Use Pythagoras to obtain the height.",t=>cres?group(poly([B,o,[o[0]+R,o[1]]],purple,iris),t):ln(o,M,purple,6,t)],
  [cres?"240° arc":"Triangle area",cres?"Trace the major arc rather than the overlap.":"Take half the product of chord and height.",t=>cres?arc(...o,R,start,start-240*t,blue,7):group(poly([o,A,B],red,sun),t)],
  [cres?"Closed rim":"Shaded segment",cres?"Add the two radii to the major arc.":"Subtract the triangle, leaving only the circular segment.",t=>cres?ln(o,A,red,7,t)+ln(o,B,red,7,t):group(path(arcD(...o,R,start,end)+"Z",blue,3,sky)+poly([o,A,B],grey,white,1),t)]
 ],bg+dot(...o)+txt(o[0]-12,o[1]+17,"O"));
}


// Cylinders. The end ellipses and all side faces share a common axial scale.
function drum(x,y,r,h,c=blue,fill=sky){
 const v=r*.24;
 return path("M"+[x-r,y-h]+"v"+h+"a"+r+" "+v+" 0 0 0 "+(2*r)+" 0v"+(-h)+"Z",c,2.5,fill)+ellipse(x,y-h,r,v,c,white)+ln([x,y-h],[x+r,y-h],c,3)+dot(x,y-h,3,c);
}
function water(id,e){
 const stone=id==="23C6",rod=id==="23C35",R=stone?3:rod?10:5,a=stone?133/(Math.PI*9):rod?12:280/(25*Math.PI),change=rod?-1.08:stone?a:8-a;
 const H=rod?12:stone?4:a,scale=rod?14:20,title=stone?"Submerge the stone":rod?"Withdraw the rod":"Submerge the apple";
 const cues=[rod?"Start with a ring of water around the rod.":stone?"Record the level before lowering the stone.":"Find the original depth from 280 cubic centimetres.",rod?"Lift the rod out. The water spreads into the central gap.":"Lower the object. Displaced water fills the layer above the original mark.",rod?"The amount of water is unchanged.":"Multiply the rise by the base area to recover the displaced volume.","Compare the two levels using their difference."];
 const rows=stone?["A=9\\pi","V_{\\text{stone}}=133",...e]:e;
 const paint=(i,f,x)=>{
  const t=x==null?serial(i,f,1):x/100;
  const y=288,h=H*scale,l=h+change*scale*t,top=y-l;
  const itemY=mix(37,rod?-45:244,t);
  let g=ellipse(237,62,106,24,grey,white)+ln([131,62],[131,y],grey)+ln([343,62],[343,y],grey)+ellipse(237,y,106,24,grey,white);
  if(rod)g+=drum(237,288-224*t,31.8,254,purple,iris);
  else if(stone)g+=poly([[202,itemY+7],[216,itemY-25],[244,itemY-29],[272,itemY-3],[257,itemY+26],[220,itemY+29]],ink,"#a4b8c9");
  else g+=dot(223,itemY,29,"#da5329")+dot(249,itemY,29,"#d64429")+ln([236,itemY-20],[241,itemY-39],ink,5)+ellipse(252,itemY-33,10,5,purple,iris);
  g+=group(drum(237,y,106,l,blue,"#77bcfb"),.48)+dash([99,y-h],[409,y-h],ink)+ln([361,y-h],[361,top],red,6);
  g+=txt(389,top-20,stone?"Rise":"Depth",blue,16)+txt(402,top+14,(stone?change*t:l/scale).toFixed(2)+" cm",red,17);
  return g+marker(250,343,"Base radius   "+R+" cm");
 };
 const m=dialLesson(title,cues[0],rows,cues,paint,100,"% ",rod?"Withdraw the rod. Find the final water depth.":"Lower the object fully and record the new level.",0,100,1);
 m.game.verify=[rod?"How far did the water fall (cm)?":stone?"How far did the water rise (cm)?":"What volume did the apple displace (cm³)?",rod?1.08:stone?4.7:348,rod?"Subtract the new depth from 12.":stone?"Read the difference between the two marks.":"Multiply the base area by the increase in depth."];
 return m;
}
function solids(id,e){
 if(["23C6","23C26","23C35"].includes(id))return [water(id,e)];
 const table={
 "23C1":[[4,9,"cm"],[7,16,"mm"]],
 "23C4":[[3,3,"mm"],[9,5,"cm"],[10,7,"m"]],
 "23C9":[[9,4,"cm"]],"23C12":[[3,5,"mm"],[7,12,"cm"],[8,30,"m"]],
 "23C16":[[8,12,"cm"]]
 };
 if(table[id])return table[id].map(([r,h,u],j)=>{
  const net=["23C9","23C12","23C16"].includes(id),R=Math.min(94,169*r/h),H=R*h/r;
  const measures="r="+r+"\\,\\mathrm{"+u+"},\\quad h="+h+"\\,\\mathrm{"+u+"}";
  const rows=net?[measures,"C=2\\pi("+r+")="+2*r+"\\pi","A_c="+2*r+"\\pi\\times"+h,"A_t="+2*r*h+"\\pi+2\\pi("+r+")^2",id==="23C9"?e[1]:"A_t="+(2*r*h+2*r*r)+"\\pi\\,\\mathrm{"+u+"}^2"]:[measures,"A=\\pi("+r+")^2="+r*r+"\\pi","V="+r*r+"\\pi\\times"+h,e[j]];
  const cues=net?["Separate the curved wall from the circular ends.","Cut the wall once along its height.","Flatten the wall. Its width is the circumference.","Add one circular end at each edge.","Combine all three exposed surfaces."]:["Read the radius of one end.","Cover the circular base once.","Stack identical layers through the height.","The volume is base area times height."];
  if(id==="23C16"){rows.splice(0,5,e[0],e[2],e[3],e[4],e[5]);cues.splice(0,5,"Remove the wall area from the total to isolate two caps.","Halve their area and recover the radius.","The wall width is the circumference.","Divide its area by that width to recover the height.","Rebuild the cylinder and fill it to the top.")}
  if(id==="23C4"&&j>0){rows.splice(0,4,j===1?"81\\pi h=405\\pi":"7\\pi r^2=700\\pi",j===1?"h=405\\div81":"r^2=700\\div7",e[j]);cues.splice(0,4,"Read the known volume.","Divide out the known factor.","Check the missing dimension in the model.")}
  if(id==="23C12"&&j>0){rows[0]=j===1?"14\\pi h=168\\pi":"2\\pi r(30)=480\\pi";rows[1]=e[2*j];cues[0]="Use the curved area as a rectangle.";cues[1]="Divide by the known dimension to recover the other one."}
  const paint=(i,f,x)=>{
   const t=x==null?serial(i,f,2):x/100;
   const h0=net?H:Math.max(.01,t*H),y=165+H/2;
   const body=drum(246,y,R,h0);
   let g=group(body,net?1-t:1);
   if(!net){
    g+=group(ellipse(246,y-H,R,R*.24,grey,"none")+dash([246-R,y],[246-R,y-H])+dash([246+R,y],[246+R,y-H]),1-t);
    for(let z=1;z<Math.min(h,12);z++){const s=z/Math.min(h,12);g+=group(arcEllipse(246,y-H*s,R),ease((t-s)*14)*.78)}
    g+=txt(246,y-h0-41,"r = "+r+" "+u,blue)+txt(246+R+60,166,"h = "+h,red,17);
   }else{
    const w=Math.min(337,292/(h/(2*Math.PI*r)+2/Math.PI)),b=w/(2*Math.PI)*h/r,top=162-b/2,cap=x==null?serial(i,f,3):ease((t-.72)/.28);
    const nw=mix(2*R,w,t);
    g+=group(rect(250-nw/2,top,nw,b,sky,blue,0)+txt(250,162,2*r+"π × "+h,blue,19)+txt(454,162,h+" "+u,red,17),t);
    const capR=w/(2*Math.PI),cy=top-capR-4;
    for(let s of [-1,1]){
     const yy=s===-1?cy:324-cy;
     g+=group(ellipse(250,mix(162,yy,cap),capR,capR*(.25+.75*cap),red,sun)+txt(250,mix(162,yy,cap),r+" "+u,red,17),cap);
    }
    if(id==="23C16"&&i===4&&x==null)g=group(g,1-ease(f))+group(drum(246,y,R,H,blue,sky),ease(f));
   }
   return g+marker(250,342,net?"Wall   "+(100*t).toFixed(0)+"% open":"Height   "+(t*h).toFixed(1)+" "+u,blue);
  };
  const m=dialLesson(net?"Unwrap the curved face":"Stack the circular layers",cues[0],rows,cues,paint,100,"%",net?"Open the wall completely. Identify the rectangle dimensions.":"Fill the cylinder to a height of "+h+" "+u+".",0,100,1);
  m.game.verify=net?["What multiplies π in the curved area?",2*r*h,"Use the rectangle width 2πr and height h."]:["What multiplies π in the volume?",r*r*h,"Multiply the squared radius by the height."];
  if(id==="23C4"||id==="23C12")m.tab="Row "+(j+1);
  return m;
 });
 if(id==="23C18"||id==="23C19"){
  const volume=id==="23C18",a=volume?110:300,R=95,o=[168,210],p=[332,117],z=volume?9:4,L=volume?30:12;
  const end=(q,t,c,f)=>sector(...q,R,-176,-176+a*t,f,c);
  const walls=t=>[0,a].map(v=>poly([o,pt(...o,R,v-176),pt(...mid(o,p,t),R,v-176),mid(o,p,t)],purple,iris)).join("");
  const sweep=t=>Array.from({length:32},(_,n)=>group(end(mid(o,p,t*(1-n/31)),1,blue,sky),.24)).join("");
  return [pieces(volume?"Extrude a 110° sector":"Open the 300° solid",volume?["\\theta=110^\\circ","A=\\frac{110}{360}\\pi(9)^2","h=30\\,\\mathrm{cm}",e[0]]:["A_1=\\frac{300}{360}\\pi(4)^2","L=\\frac{300}{360}2\\pi(4)","A_{\\text{flat}}=2(4)(12)",e[0],e[1]],[
   ["Sector end","Keep "+a+"° of the circle with radius "+z+" cm.",t=>end(o,t,blue,sky)],
   ["Curved edge","Trace the arc subtended at the centre.",t=>arc(...o,R,-176,-176+a*t,red)],
   [volume?"30 cm length":"Two flat faces",volume?"Carry the cross-section 30 cm along the axis.":"Each radial cut produces one 4 by 12 rectangle.",volume?sweep:walls],
   ["Second end",volume?"Multiply the cross-section by the length.":"Include the matching end as well.",t=>end(mid(o,p,t),1,purple,iris)],
   ...volume?[]:[["Curved wall","Add the curved wall of length 12 cm.",t=>sweep(t)+end(o,1,blue,sky)]]
  ],dash(o,p)+txt(254,25,a+"°    ·    "+L+" cm"))];
 }
 if(id==="23C22"||id==="23C23"){
  const cube=id==="23C22",n=cube?6:5,draw=(i,f,x)=>{
   const t=x==null?serial(i,f,1):x/n;
   const h=123*(1-t),y=213;
   let g=cube?rect(42,y-h,123,h,sky,blue,0)+poly([[42,y-h],[86,y-h-31],[209,y-h-31],[165,y-h]],blue,"#b9d5ff")+poly([[165,y-h],[209,y-h-31],[209,y-31],[165,y]],blue,"#99bcfc"):drum(107,y,68,h);
   for(let j=0;j<n;j++){const k=clamp(t*n-j),cx=275+(j%3)*73,cy=148+Math.floor(j/3)*132;g+=drum(cx,cy,28,78*k,purple,iris)+txt(cx,cy+28,j+1,purple,17)}
   return g+txt(106,255,cube?"15³ cm³":"8 cm high",blue,18)+marker(250,339,"Metal transferred   "+(t*100).toFixed(0)+"%");
  };
  const m=dialLesson("Recast the metal","Track the same volume of metal through every mould.",cube?e:[e[0],e[2],e[3],e[5]],["Measure the original solid.","Divide its volume equally among "+n+" moulds.","Use the circular base area of one mould.","Recover the missing dimension."],draw,n," moulds","Fill all "+n+" identical moulds without losing metal.",0,n,1);
  m.game.verify=cube?["How many cubic centimetres per rod?",562.5,"Divide 15³ by six."]:["What is the new height in cm?",6.4,"Four base areas times 8, shared between five moulds."];
  return [m];
 }
 const jar=id==="23C30",block=id==="23C29";
 if(block||jar){
  const base=block?rect(158,87,184,190,sky,blue,0)+poly([[158,87],[219,40],[403,40],[342,87]],blue,"#c3dbff")+poly([[342,87],[403,40],[403,230],[342,277]],blue,"#b0cdf8"):drum(250,275,66,228);
  const x=block?281:250,r=block?74:55,h=block?190:218,top=block?64:47;
  return [pieces(jar?"Leave a base under the jar":"Drill through the wooden block",block?[e[0],"V=20^2\\times40",e[1],e[2]]:["R=10+2=12","H=45+2=47",e[0],e[1],e[2]],[
   [jar?"Outer wall":"Hole radius",jar?"Add 2 cm on both sides of the opening.":"Leave 2 cm at each edge before halving.",t=>ln([x,top],[x+(jar?66:74),top],red,7,t)],
   [jar?"Outer height":"Whole block",jar?"Add the bottom thickness only once.":"Measure the full 20 by 20 by 40 block.",t=>ln([119,top],[119,top+(jar?228:190)],blue,6,t)+txt(85,163,jar?"47 cm":"40 cm")],
   [jar?"Inner capacity":"Drilled core",jar?"Lower the inner cylinder to 45 cm, short of the bottom.":"Remove a radius 8 cm cylinder all the way through.",t=>group(drum(x,top+h*t,r,h*t,purple,white),.85)],
   ["Material left","Subtract the inner volume from the total.",t=>group(ellipse(x,top,r,r*.24,purple,white)+txt(250,306,jar?"2 cm base":"Through hole"),t)],
   ...jar?[["Both walls","Add inner and outer curved areas separately.",t=>ln([184,47],[184,275],red,5,t)+ln([305,47],[305,265],purple,5,t)]]:[]
  ],base)];
 }
 return [pieces("Join the cylinders",[e[0],e[1],e[2],e[3],e[5]],[
 ["Lower cylinder","Halve 20 cm to get the lower radius.",t=>drum(250,282,118,71*t)],
 ["Upper cylinder","Stack the 8 cm diameter cylinder on top.",t=>drum(250,211,47,106*t,purple,iris)],
 ["Upper wall","Measure the exposed wall using the 8 cm diameter.",t=>ln([297,105],[297,211],red,6,t)],
 ["Lower wall","The lower wall has a different circumference.",t=>ln([368,211],[368,282],red,6,t)],
 ["Visible ends","The small top and the annulus together form one large disc.",t=>group(ellipse(250,211,118,28,purple,iris)+ellipse(250,211,47,11,red,sun),t)]
 ])];
}
const arcEllipse=(x,y,r)=>path("M"+[x-r,y]+"a"+r+" "+r*.24+" 0 0 0 "+2*r+" 0",blue,1.6);
function scenes(id,eq){
 if(plans[id])return [graph(id,eq)];
 if(/^22C(17|18|22|27)$/.test(id))return [swing(id,eq)];
 if(id.startsWith("22"))return triangles(id,eq)||wheel(id,eq);
 if(id.startsWith("23C"))return solids(id,eq);
 if(/^23A(7|23|32|34)$/.test(id))return motion(id,eq);
 return circleLab(id,eq)||[regions(id,eq)];
}
export function makeLesson(id,eq,j=0){
 const m=selectPart(scenes(id,eq),j);
 return {id,title:m.title,note:m.note,parts:m.parts,eq:m.eq,describe:i=>m.cues[i]||m.cues.at(-1),duration:i=>i===0?1850:2300,
 paint:(i,f)=>svg(group(m.draw(i,f),i?1:ease(f*4)))};
}


// Workshop mode uses the same geometry, with student-controlled construction
// and a reversible history instead of a linear playback timeline.
const labCSS=`
.mlab{font-family:system-ui,sans-serif;color:#17334f;container-type:inline-size;width:100%;max-width:1200px;margin:auto}
.mlab *{box-sizing:border-box}.mlab button,.mlab input{font:inherit;color:inherit}
.mlab button{padding:9px 14px;background:white;min-height:42px;border:1px solid #b9c9df;border-radius:11px;font-weight:650;cursor:pointer}
.mlab button:hover,.mlab button:focus-visible{border-color:#2648bd;background:#edf3ff}
.mlab button:disabled{cursor:default;opacity:.42}
.mlab .act{background:#314db5;color:white;border-color:#314db5}
.mlab .mtop,.mlab .choices,.mlab .controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mlab .mtop{padding:0 0 12px}.mlab .mtop strong{font-size:clamp(18px,3cqw,26px);margin-right:auto}
.mlab .mwrap{display:grid;grid-template-columns:1.22fr 1fr;border:1px solid #cedaea;border-radius:15px;overflow:hidden}
.mlab .board{display:grid;place-items:center;padding:10px;background:radial-gradient(#a6bfde55 1px,transparent 1px) 0 0/18px 18px,#f3f7ff}
.mlab .board svg{width:100%;height:auto;max-height:49vh;overflow:visible;touch-action:manipulation}
.mlab [data-hit]{cursor:pointer}.mlab [data-hit]:hover{filter:drop-shadow(0 0 4px #4276ff)}
.mlab .work{display:flex;flex-direction:column;gap:14px;justify-content:center;padding:clamp(13px,3cqw,28px);background:#fff}
.mlab .badge{font-size:13px;letter-spacing:.09em;font-weight:750;color:#5144b7}
.mlab .problem{font-size:clamp(16px,2.4cqw,22px);line-height:1.34;font-weight:650}
.mlab .info{font-size:16px;line-height:1.45;color:#41526b;min-height:2.7em}
.mlab .info.error{color:#96340d}.mlab .controls{padding-top:12px}
.mlab .n{max-width:110px;border-radius:8px;border:1px solid #95a6bf;font-size:19px;padding:7px}
.mlab [type=range]{width:100%;accent-color:#354db6;height:35px;cursor:ew-resize}
.mlab .piece{padding:6px;display:grid;gap:3px;justify-items:center;font-size:14px;flex:1 1 76px}
.mlab .piece svg{width:80px;height:55px}
.mlab .history{display:flex;gap:5px;flex-wrap:wrap;min-height:10px}
.mlab .history span{padding:4px 8px;border-radius:6px;background:#edf0ff;color:#36348e;font-size:14px;font-weight:600}
@container(max-width:680px){.mlab .mwrap{grid-template-columns:1fr}.mlab .board svg{max-height:34vh}.mlab .work{gap:8px}.mlab .piece svg{height:36px}.mlab .info{min-height:1.4em}}
`;
const button=(act,label,cls="")=>'<button type="button" data-m="'+act+'" class="'+cls+'">'+label+'</button>';
export function activity(root,id,eq){
 const all=scenes(id,eq);
 let part=0,g,m,k,first,value,history,request,order;
 root.innerHTML='<style>'+labCSS+'</style><div class="mlab"></div>';
 const lab=root.querySelector(".mlab"),get=s=>lab.querySelector(s);
 function reset(j=0){
   cancelAnimationFrame(request);part=j;m=selectPart(all,part);g=m.game;k=0;first=null;history=[];value=g.initial??g.min??0;
   if(g.type==="parts")order=g.options.map((_,i)=>i).sort((a,b)=>((a*7+5)%11)-((b*7+5)%11));
   lab.innerHTML='<div class="mtop"><strong>'+m.title+'</strong>'+(m.parts||[]).map((s,i)=>button("tab"+i,s,i===part?"act":"")).join("")+'</div><div class="mwrap"><div class="board"></div><div class="work"><div class="badge"></div><div class="problem"></div><div class="history"></div><div class="choices"></div><div class="info" aria-live="polite"></div></div></div><div class="controls">'+button("undo","Undo")+button("restart","Start again")+button("help","Hint")+'</div>';
   update();
 }
 const tell=(s,err=false)=>{get(".info").textContent=s;get(".info").classList.toggle("error",err)};
 function render(t=1){
   let art="";
   if(g.type==="dial")art=g.draw(value);
   else if(g.type==="parts"){art=k?m.draw(k-1,t):g.base();if(!k&&!art)art=group(g.options.map(x=>x[1]).join(""),.24)+marker(250,340,"Build the model")}
   else if(g.type==="connect"){
    art=g.base();history.forEach((s,j)=>art+=ln(g.P[s[0]],g.P[s[1]],colors[j%3],6,j===k-1?t:1));
    Object.entries(g.P).forEach(([s,p])=>art+=group(dot(...p,first===s?13:8,first===s?red:blue,white,3)+dot(...p,21,"transparent"),1,'data-hit="'+s+'"'));
   }else{
    art=g.base();history.forEach((s,j)=>art+=group(g.options[s][1],j===k-1?t:1));
    g.options.forEach((o,j)=>art+=group(o[2],1,'data-hit="'+j+'"'));
   }
   get(".board").innerHTML=svg(art);
 }
 function move(){
  const start=performance.now();cancelAnimationFrame(request);
  function frame(now){const a=clamp((now-start)/720);render(a);if(a<1)request=requestAnimationFrame(frame)}
  request=requestAnimationFrame(frame)
 }
 const count=()=>g.type==="dial"?(g.verify?2:1):g.targets.length;
 function update(msg=""){
   cancelAnimationFrame(request);
   render();const end=k===count(),dial=g.type==="dial";
   get(".badge").textContent=end?"CONSTRUCTION COMPLETE":"TASK "+(k+1)+" OF "+count();
   get(".history").innerHTML=history.map(x=>'<span>'+(g.type==='pick'?g.options[x][0]:x)+'</span>').join("");
   get(".problem").textContent=end?m.title+"  ✓":dial?k?g.verify[0]:g.prompt:g.prompts[k];
   get('[data-m="undo"]').disabled=!k&&first===null;
   const area=get(".choices");
   if(end){
    area.innerHTML=window.katex.renderToString(m.eq.at(-1),{throwOnError:false})+(all.length>part+1?button("tab"+(part+1),"Next part","act"):"");
    tell(m.cues.at(-1));return;
   }
   if(dial){
    area.innerHTML=(!k?'<input type="range" aria-label="Change the model" min="'+g.min+'" max="'+g.max+'" step="'+g.step+'" value="'+value+'">':"")+'<input class="n" type="number" aria-label="Measurement" step="any" value="'+(k?"":value)+'">'+(k?"":g.unit)+button("check",k?"Check":"Test model","act");
    tell(msg||(k?"Use your measurement to calculate the result.":"Slide to explore. Type a value for an exact setting."));return;
   }
   if(g.type==="parts")area.innerHTML=order.filter(i=>!history.includes(g.options[i][0])).map(i=>button("pick"+i,svg(g.options[i][1])+g.options[i][0],"piece")).join("");
   else area.innerHTML=(g.type==="connect"?Object.keys(g.P):g.options.map((o,j)=>j)).map(i=>button("pick"+i,g.type==="connect"?i:g.options[i][0],first===i?"act":"")).join("");
   tell(msg||(g.type==="connect"?"Select two points on the diagram or use the letters.":g.type==="parts"?"Choose a piece to add it to the drawing.":"Tap a side on the diagram or choose its label."));
 }
 function choose(s){
  if(k>=count())return;
  let name;
  if(g.type==="connect"){
   if(!first){first=s;update("Start point "+s+". Now choose the other endpoint.");return}
   const ab=first+s;first=null;
   if(ab!==g.targets[k]&&s+ab[0]!==g.targets[k]){update();tell("That would draw "+ab+". Check which two endpoints give the required length.",true);return}
   name=g.targets[k];
  }else{
   if(+s!==g.targets[k]){tell(g.why?.[+s]||"That piece represents "+g.options[s][0].toLowerCase()+". Look at the part described above.",true);return}
   name=g.type==="pick"?+s:g.options[s][0];
  }
  history.push(name);k++;update();move()
 }
 lab.oninput=event=>{
  if(k||g.type!=="dial")return;
  const input=event.target;value=Math.min(g.max,Math.max(g.min,+input.value));
  get(input.type==="range"?".n":"[type=range]").value=value;render();
 };
 lab.onkeydown=event=>{if(event.key==="Enter"&&event.target.matches(".n"))get('[data-m=check]').click()};
 lab.onclick=event=>{
  let hit=event.target.closest("[data-hit]");if(hit)return choose(hit.dataset.hit);
  const key=event.target.closest("[data-m]")?.dataset.m;if(!key)return;
  if(key.startsWith("tab"))return reset(+key.slice(3));
  if(key==="restart")return reset(part);
  if(key==="undo"){if(first!==null)first=null;else if(k){k--;history.pop()}update();return}
  if(k>=count())return;
  if(key.startsWith("pick"))return choose(key.slice(4));
  if(key==="help")return tell(g.type==="dial"?k?g.verify[2]:m.cues[Math.min(1,m.cues.length-1)]:g.type==="pick"?g.why[g.targets[k]]:g.type==="connect"?"Trace "+g.targets[k]+" in either direction.":"Look for "+g.options[k][0].toLowerCase()+".");
  if(key==="check"){
   const x=get(".n").valueAsNumber,target=k?g.verify[1]:g.target;
   if(!Number.isFinite(x))return tell("Enter a measurement.",true);
   if(Math.abs(x-target)>(k?.015:g.step>=1?.49:Math.max(.055,Math.abs(target)*.002)))return tell((x<target?"Increase":"Decrease")+" the value. "+(k?g.verify[2]:"Read the measurement on the diagram."),true);
   if(!k)value=target;history.push(x+(k?"":g.unit));k++;update();
  }
 };
 reset();
}
