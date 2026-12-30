import {run,step,select,pick,svg,ink,blue,violet,orange,red,line,label,hot} from './s1-workbench.js';
const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ', dashed='stroke-dasharray="6 5"', trace='class="s1-trace" pathLength="1"';
const all={}, pair=(title,p,a,h)=>step(title,p.join(','),h,'$'+a+'('+p.join(',')+')$');
function plane(n,points,names,i,sel,interact){
 const k=184/n,xy=([x,y])=>[229+x*k,214-y*k],seg=(p,q,c=blue,w=3,attr='')=>line(xy(p),xy(q),c,w,attr);
 let grid='',paths='',marks='',hasOrigin=false,jump=n<=7?1:n<=12?2:5;
 for(let j=-n;j<=n;j++){
  if(!j)continue;
  for(const dim of [0,1])grid+=dim?seg([-n,j],[n,j],'#d9e2f4',1):seg([j,-n],[j,n],'#d9e2f4',1);
  if(j%jump===0){
   grid+=label(xy([j,0])[0],422,j,ink,17)+label(21,xy([0,j])[1],j,ink,17);
  }
 }
 grid+=seg([-n,0],[n,0],ink,1.7)+seg([0,-n],[0,n],ink,1.7)+label(432,214,'x')+label(229,13,'y');
 function dot(p,name,c,offset=[12,-14],action=false){
  const [x,y]=xy(p);
  if(p[0]===0&&p[1]===0)hasOrigin=true;
  let content='<circle cx="'+x+'" cy="'+y+'" r="'+(action?10:6)+'" fill="'+c+'" stroke="white" stroke-width="2"/>';
  if(name)content+=label(x+offset[0],y+offset[1],name,c,19,'stroke="white" stroke-width="4" paint-order="stroke"');
  if(action)content+='<circle cx="'+x+'" cy="'+y+'" r="19" fill="transparent"/>';
  marks+=action?hot(name,content):content;
 }
 const path=(p,q,c=blue,attr=trace,w=3.6)=>{paths+=seg(p,q,c,w,attr)};
 const poly=(pp,c=blue,opacity=.14,close=true)=>{paths+='<'+(close?'polygon':'polyline')+' points="'+pp.map(xy).join(' ')+'" stroke="'+c+'" stroke-linejoin="round" stroke-width="2.6" fill="'+(close?c:'none')+'" fill-opacity="'+opacity+'"/>'};
 const guide=([x,y])=>{path([x,0],[x,y],orange,dashed,2.4);path([0,y],[x,y],orange,dashed,2.4)};
 const render=(shown=points.length,lit=[],off={})=>{
  points.slice(0,shown).forEach((p,j)=>{
   const a=names[j],hit=sel.includes(a)||lit.includes(a);
   dot(p,a,hit?orange:blue,off[a],interact);
  });
  return svg(grid+(hasOrigin?'':label(215,230,'0',ink,16))+paths+marks,436,458).replace('<svg ','<svg data-range="'+n+'" ').replace('s1-fig','s1-fig s1-grid');
 };
 const arc=(p,end,turn,active=true)=>{
  const r=Math.hypot(...p)*k;
  paths+='<path d="M'+xy(p)+' A'+r+' '+r+' 0 0 '+(turn<0?1:0)+' '+xy(end)+'" fill="none" stroke="'+(active?orange:'#8995b5')+'" stroke-width="2.6" '+(active?trace:dashed)+'/>';
 };
 return {render,poly,path,guide,dot,arc};
}
function create(title,given,n,points,names,steps,sketch,summary){
 return {title,given,steps,summary,paint:(i,sel,log)=>sketch(plane(n,points,names,i,sel,steps[i]?.onDiagram),i,points,log)};
}
const hint='Read horizontally from the origin first. Then count up or down. Use a minus sign for left or down.';
const read=(a,p,h=hint)=>pair('Read point '+a+'. Enter its coordinates.',p,a,h);
const find=(s,v,h,t)=>step(s,v,h,'$'+t+'$');
const touch=(s,v,h,t)=>select(s,v,h,'$'+t+'$');
const axes=[[-1,1],[0,3],[-3,3],[0,-1],[3,-2],[-3,0],[3,1],[-2,-3],[2,0],[2,-3]];
function readings(ps,q){
 const steps=ps.flatMap((p,j)=>q?[read(L[j],p),pick('Which quadrant contains '+L[j]+'?',['I','II','III','IV'],['II','IV','III','I'][j],'Start at the top right. Count anticlockwise.',L[j]+' lies in quadrant '+['II','IV','III','I'][j]+'.')]:[read(L[j],p)]);
 return create(q?'Check the signs':'Read all six points','Read the orange point. Grid lines are one unit apart.',q?9:7,ps,L,steps,({guide,render},i)=>{
  const j=Math.floor(i/(q?2:1));
  if(ps[j])guide(ps[j]);
  return render(ps.length,[L[j]],{F:[-14,-15]});
 },q?'The signs of the two coordinates determine the quadrant.':'A point on an axis has at least one zero coordinate.');
}
all.A3=readings([[6,4],[0,-5],[-3,2],[-2,-2],[3,-3],[0,0]],false);
all.A5=readings([[-2,2],[4,-8],[-7,-2],[6,5]],true);
all.A7=create('Which points lie on an axis?','Select the points themselves. You can choose either one first.',5,axes,L,[
 touch('Select the two points on the x-axis.','F,I','Look along the horizontal line through the origin.','F(-3,0),\\ I(2,0)'),
 find('What y-coordinate do they share?',0,'Neither point is above or below the origin.','y=0'),
 touch('Now select both points on the y-axis.','B,D','Look along the vertical line through the origin.','B(0,3),\\ D(0,-1)'),
 find('What x-coordinate do they share?',0,'Both points are directly above or below the origin.','x=0')
],({render,path},i)=>{if(i>0)path([-3,0],[2,0],orange);if(i>2)path([0,3],[0,-1],violet);return render(10,[],{B:[16,0],D:[17,1],J:[-14,13]})},'On each axis the other coordinate is zero.');
function plot(inter){
 const ps=inter?[[3,-4],[-1,4]]:[[-2,-2],[-2,2],[1,0],[4,2],[4,-2]];
 const steps=ps.map(([x,y],j)=>pair('Place '+L[j]+'. Start at O, move '+Math.abs(x)+(x<0?' left':' right')+(y?', then '+Math.abs(y)+(y<0?' down':' up'):' and stay on the x-axis')+'.',[x,y],L[j],hint));
 if(inter)steps.push(pair('Where does AB cross the x-axis?',[1,0],'','The height must be zero.'),pair('Where does it cross the y-axis?',[0,2],'','The horizontal coordinate must be zero.'));
 else steps.push(pick('Which letter have you drawn?',['W','N','M','V'],'M','Read the connected segments from left to right.','The four segments form M.'));
 return create(inter?'Plot and find intercepts':'Draw the mystery letter','Read across from the origin, then move vertically.',5,ps,L,steps,
 ({render,path,guide,dot},i)=>{
  for(let j=1;j<Math.min(i,ps.length);j++)path(ps[j-1],ps[j],blue,j===i-1?trace:'');
  if(i&&i<=ps.length)guide(ps[i-1]);
  if(inter&&i>2)dot([1,0],'',orange);
  if(inter&&i>3)dot([0,2],'',orange);
  return render(i);
 },inter?'The x-intercept and y-intercept have different zero coordinates.':'The order in which you join the points matters.');
}
all.A8=plot(true);all.A9=plot(false);
all.A10=create('Sort the segments','The five segments are AB, AD, BC, BE and DE.',7,[[4,2],[-2,-2],[-2,3],[4,-4],[6,-2]],L,[
 touch('Select the endpoints of the horizontal segment.','B,E','Find two points on the same horizontal grid line.','BE\\parallel x\\text{-axis}'),
 touch('Select both endpoints of the vertical segment on the left.','B,C','Look for equal negative x-coordinates.','BC:\\ x=-2'),
 touch('Select both endpoints of the other vertical segment.','A,D','A vertical segment has the same x at both ends.','AD:\\ x=4')
],({render,path},i,p)=>{[[0,1],[0,3],[1,2],[1,4],[3,4]].forEach(([a,b],j)=>path(p[a],p[b],[0,3,2,1,0][j]>0&&[0,3,2,1,0][j]<=i?orange:ink,'',3));return render()},'BE is horizontal. BC and AD are vertical.');
all.A12=create('Match equal coordinates','Align the pairs on the grid.',7,[[4,-3],[-2,-5],[4,0],[-5,2],[6,-5],[0,4]],L,[
 touch('Which two points share an x-coordinate?','A,C','Find two points directly above one another.','A(4,-3),\\ C(4,0)'),
 touch('Which two share a y-coordinate?','B,E','Compare the horizontal rows.','B(-2,-5),\\ E(6,-5)')
],({render,path},i,p)=>{if(i)path(p[0],p[2],orange);if(i>1)path(p[1],p[4],violet);return render()},'Equal x gives a vertical line. Equal y gives a horizontal line.');
all.A16=create('Walk the perimeter','$A(3,8),\\ C(8,-2),\\ D(8,8)$',10,[[3,8],[3,-2],[8,-2],[8,8]],L,[
 find('Trace AD. What is the horizontal distance?',5,'Subtract the two x-coordinates.','AD=8-3=5'),
 find('Trace CD across the x-axis. How long is it?',10,'Count 2 to the axis, then 8 more.','CD=8-(-2)=10'),
 find('How far is a complete walk around ABCD?',30,'Both lengths occur twice.','P=2(5+10)=30')
],({render,poly,path},i,p)=>{poly(p);if(i!==1)path(p[0],p[3],orange);if(i)path(p[3],p[2],violet);if(i>=2){path(p[1],p[2],orange);path(p[0],p[1],violet)}return render()},'Opposite sides are equal.');
all.A23=create('Inside, not on the edge','$D(0.5,k)$ lies inside the triangle. $k$ is a negative integer.',4,[[-2.5,.5],[.5,-1.5],[2.5,3],[.5,-1]],L,[
 find('Where does the vertical guide enter the triangle from below? Enter the y-value.',-1.5,'Read the height of B. Each grid square is one unit.','y_B=-1.5'),
 find('Which negative integer puts D strictly inside?',-1,'Stay above B and below zero.','-1.5<k<0\\implies k=-1')
],({render,poly,path},i,p)=>{poly(p.slice(0,3));path([.5,-3],[.5,3],orange,dashed,2);if(i)path(p[1],[.5,0],orange);return render(i>=2?4:3,['D'],{B:[-14,15],D:[18,-7]})},'Only one integer lies in the open interval.');
all.A24=create('Divide the lower edge','$A(-20,10),\\ B(6,10)$. The width is twice the height.',22,[[-20,10],[6,10],[6,-3],[-20,-3],[-13.5,-3]],L,[
 find('Measure the top edge AB.',26,'Count across zero.','AB=6-(-20)=26'),
 find('What is the height BC?',13,'The width is two heights.','BC=26\\div2=13'),
 pair('Go down from B to locate C.',[6,-3],'C','Keep x and subtract 13 from y.'),
 pair('Locate the bottom left vertex.',[-20,-3],'D','Use the x of A and the y of C.'),
 pair('Start at C. Move three quarters of the way to D. Where is E?',[-13.5,-3],'E','Move left by three lots of 6.5. Keep the height unchanged.')
],({render,poly,path},i,p)=>{path(p[0],p[1]);if(i>1)path(p[1],p[2],violet);if(i>=4){poly(p.slice(0,4));for(let j=0;j<4;j++)path([6-j*6.5,-3],[6-(j+1)*6.5,-3],j%2?violet:orange,'',6)}if(i>=5)path(p[2],p[4],red,trace,5);return render(Math.max(2,i),['E'],{D:[-11,15],E:[0,19]})},'The three equal jumps cover 19.5 units to the left.');

// Each motion leaves a ghost of its starting shape. Only verified images
// appear. Dotted perpendiculars, arcs and broken paths show different moves.
function transform(title,n,p,names,actions,summary,join=true){
 const steps=[],frames=[];
 for(const [task,mode,a,b,next,why] of actions){
  const dest=p.map(([x,y])=>mode==='v'?[2*a-x,y]:mode==='h'?[x,2*a-y]:mode==='turn'?(a===180?[-x,-y]:a<0?[y,-x]:[-y,x]):[x+a,y+b]);
  const start=steps.length;
  frames.push({start,p,names,dest,next,mode,a,b});
  dest.forEach((q,j)=>steps.push(pair('Locate '+next[j]+' from '+names[j]+'('+p[j].join(', ')+').',q,next[j],why)));
  p=dest;names=next;
 }
 const guide=i=>frames.filter(f=>f.start<=i).pop();
 const def=create(title,actions[0][0],n,[],[],steps,({path,poly,render,dot,arc},i)=>{
  frames.forEach((f,j)=>{
   if(i<f.start)return;
   const {a,b,mode,dest,names,p,start,next}=f,now=f===guide(i),count=i-start;
   if(j===0){if(join&&p.length>1)poly(p,blue,.08,p.length>2);p.forEach((pt,k)=>{if(!now||count!==k)dot(pt,names[k],blue,[12,-14])})}
   if(mode==='h')path([-n,a],[n,a],violet,dashed,2);
   if(mode==='v')path([a,-n],[a,n],violet,dashed,2);
   if(mode==='turn')dot([0,0],'O',ink,[-15,-14]);
   if(now&&p[count]){
    dot(p[count],j===0?names[count]:'',orange,[12,-14]);
    if(mode==='turn')path([0,0],p[count],orange,dashed,2);
   }
   const color=now?orange:violet;
   if(join&&dest.length>1&&count>=p.length)poly(dest,color,.14,dest.length>2);
   dest.slice(0,count).forEach((q,k)=>{
    const pt=p[k];
    // Keep earlier construction lines in place. Only the newest path draws.
    const latest=i===start+k+1;
    const pen=latest?orange:'#7587ad',style=latest?trace:dashed,width=latest?3:1.8;
    if(mode==='turn'){
     arc(pt,q,a,latest);
     if(latest||p.length===1){
      path([0,0],q,pen,dashed,2);path([0,0],pt,pen,dashed,2);
     }
    }else if(mode==='move'&&a&&b){
     path(pt,[q[0],pt[1]],pen,style,width);
     path([q[0],pt[1]],q,pen,latest?trace+' style="animation-delay:.36s"':dashed,width);
    }else if(pt.join()!==q.join()){
     path(pt,q,pen,style,width);
    }
    const offset=next[k]==='D′'&&mode==='move'&&a<0?[15,-14]:[-15,16];
    dot(q,next[k],color,offset);
   });
  });
  return render();
 },summary);
 steps.forEach((t,j)=>{t.ask=actions[frames.indexOf(guide(j))][0]+' '+t.ask});
 def.given='Follow the highlighted point. Each grid square is one unit.';
 return def;
}
const xAxis='Keep x. Reverse the sign of y.',yAxis='Keep y. Reverse the sign of x.',clockwise='A clockwise quarter-turn sends (x, y) to (y, −x).';
all.B11=transform('Move the trapezium',6,[[-2,4],[-2,1],[4,1],[2,4]],'ABCD',[['Go 3 left and 2 down.','move',-3,-2,['A′','B′','C′','D′'],'Subtract 3 from x and 2 from y.']],'Every vertex moved the same distance in the same direction.');
all.B12=transform('Move only horizontally',6,[[-4,3],[-3,5],[-1,3],[-3,1]],'ABCD',[['Move 6 units right.','move',6,0,['A′','B′','C′','D′'],'Add six to x. Keep the same y.']],'All four heights stayed fixed.');
all.B15=['x','y'].map((ax,j)=>({...transform('Choose the mirror',6,[[2,5],[1,1],[4,1],[5,5]],'EFGH',[['Reflect in the '+ax+'-axis.',j?'v':'h',0,0,['E′','F′','G′','H′'],j?yAxis:xAxis]],j?yAxis:xAxis),tab:ax+'-axis'}));
all.B18=transform('Turn the segment',6,[[-3,-2],[-3,-5]],'XY',[['Turn 90° clockwise about O.','turn',-90,0,['X₁','Y₁'],clockwise]],'The vertical segment is now horizontal. Its length is unchanged.');
all.B19=transform('Half a turn',7,[[4,4],[6,4],[1,1]],'XYZ',[['Turn 180° anticlockwise about O.','turn',180,0,['X₁','Y₁','Z₁'],'Reverse the signs of both coordinates.']],'The origin is halfway between each point and its image.');
all.B26=transform('Equal distances from the mirror',11,[[5,6],[10,-1]],'AB',[['Reflect in the line through (0, 3) parallel to the x-axis.','h',3,0,'CD','Keep x. Count the distance to y = 3 and continue that distance on the other side.']],'Each point and its image are equally far from the mirror.',false);
all.B28=transform('Reflect, then turn',9,[[7,-3]],'P',[['Reflect in y = 2.','h',2,0,'Q','P is five units below the mirror.'],['Turn Q 90° anticlockwise about O.','turn',90,0,'R','Map (x, y) to (−y, x).']],'PQ is shorter. The turn preserves OQ, not PQ.');
all.B28.steps.push(pick('Compare the lengths. Which is longer?',['PQ','QR','Equal'],'QR','Count vertically from P to Q and horizontally from Q to R.','$PQ=10$ and $QR=14$.'));
all.C15=transform('Two perpendicular mirrors',8,[[-7,6]],'P',[['Reflect in x = −2.','v',-2,0,'Q','Travel 5 units on each side of the vertical mirror.'],['Reflect Q in y = 3.','h',3,0,'R','Travel 3 units on each side of the horizontal mirror.']],'Reverse the reflections to return to P.');
all.C15.steps.push(find('Using these mirrors, how many reflections are needed to get back to P?',2,'You need to undo a change in both coordinates.','R\\to Q\\to P'));
all.C27=transform('Three successive reflections',8,[[2,7],[0,2]],'AB',[['Reflect in y = 2.','h',2,0,'CD','A point on the mirror stays fixed.'],['Reflect in x = −1.','v',-1,0,'EF','Compare the horizontal gaps to x = −1.'],['Reflect in the y-axis.','v',0,0,'GH',yAxis]],'Each segment is the same length as the first one.');
const abc=[[-5,5],[-6,1],[-2,4]];
all.C31=[transform('Reflect, then translate',7,abc,'ABC',[['Reflect in y = 1.','h',1,0,['A′','B′','C′'],'Keep x. Equal distances above and below the mirror.'],['Move the reflected point 5 right.','move',5,0,['A₁','B₁','C₁'],'Add five to the new x.']],'The translation begins at the reflected image.'),transform('Start from ABC again',7,abc,'ABC',[['Turn 90° clockwise about O.','turn',-90,0,['A₂','B₂','C₂'],clockwise]],'Both images preserve the original side lengths.')];
all.B4=[
 [[[-2,2],[-4,0],[3,0],[5,2]],7,2,'7\\times 2=14',14],
 [[[-6,4],[-3,0],[0,4]],6,4,'\\tfrac12(6)(4)=12',12],
 [[[4,3],[-3,-3],[1,-3]],4,6,'\\tfrac12(4)(6)=12',12],
 [[[1,3],[-2,-2],[6,-2],[3,3]],8,5,'\\tfrac12(8+2)(5)=25',25]
].map(([p,w,h,eq,v],j)=>create('Find the perpendicular height','Use the grid to measure the '+['parallelogram','triangle','triangle','trapezium'][j]+'.',7,p,L,[
 find('Measure the horizontal base '+(j===1?'AC':'BC')+'.',w,'Compare the x-coordinates of its endpoints.',(j===1?'AC':'BC')+'='+w),
 find('How far apart are the two horizontal levels?',h,'Count vertically. The sloping side is not the height.','h='+h),
 ...(j===3?[find('Measure the shorter parallel side AD.',2,'Read the top two x-coordinates.','AD=2')]:[]),
 find('Find the area in square units.',v,['Multiply the base by the height.','Halve the product of base and height.','The height can lie outside the triangle. Halve base times height.','Multiply the mean parallel length by the height.'][j],eq)
],({poly,path,render},i)=>{
 poly(p);const bottom=j===1?p[0]:p[1],tip=j===1?p[1]:p[0],base=[tip[0],bottom[1]];
 path(bottom,p[2],blue,'',4);
 if(i){path(tip,base,orange);if(j===2)path(p[2],base,ink,dashed,1.7);const x=base[0],y=base[1],dx=j===2?-.4:.4,dy=j===1?-.4:.4;path([x+dx,y],[x+dx,y+dy],ink,'',2);path([x+dx,y+dy],[x,y+dy],ink,'',2)}
 if(j===3&&i>=2)path(tip,p[3],violet);
 return render();
},'The height is perpendicular to the base, even on its extension.'));
all.B7=create('Separate the roof','Split the pentagon into a roof and a rectangular wall.',5,[[1,4],[3,1],[3,-3],[-3,-3],[-3,1]],L,[
 touch('Tap the two points that separate the roof from the wall.','B,E','Choose the two corners at height 1.','EB=3-(-3)=6'),
 find('What is the area of the roof?',9,'The apex is three units above EB.','\\tfrac12(6)(3)=9'),
 find('What is the area of the wall?',24,'The rectangle is four units tall.','6(4)=24'),
 find('Find the total area.',33,'Combine the two regions.','9+24=33')
],({poly,path,render},i,p)=>{poly(p);if(i){poly([p[0],p[1],p[4]],orange);path(p[1],p[4],orange);path(p[0],[1,1],orange,dashed,2)}if(i>=2)poly(p.slice(1),violet);return render()},'A shared edge allows the two areas to be added.');
all.B13=create('Build the quadrilateral','$A(0,2)$ and $B(3,0)$ move by different amounts.',9,[[0,2],[3,0],[8,2],[5,6]],L,[
 pair('Move A right 5 and up 4. Locate D.',[5,6],'D',hint),
 pair('Move B right 5 and up 2. Locate C.',[8,2],'C',hint),
 find('How long is the shared horizontal base AC?',8,'The endpoints have the same height.','AC=8-0=8'),
 find('Add the areas above and below AC.',24,'The heights are 4 and 2. Use the shared base twice.','\\tfrac12(8)(4+2)=24')
],({poly,path,render,dot},i,p)=>{if(i){path(p[0],[5,2],orange);path([5,2],p[3],orange);dot(p[3],'D',orange)}if(i>=2){poly(p);path(p[0],p[2],violet);dot(p[2],'C',orange)}if(i>=3){poly([p[0],p[1],p[2]],orange);path(p[1],[3,2],orange)}return render(2)},'Using AC makes both heights vertical.');
all.B27=create('Enclose EFGH','Use E as the starting point for both moves.',7,[[6,2],[6,0],[2,0],[-2,6]],'EFGH',[
 read('F',[6,0]),pair('Translate E 2 down and 4 left to G.',[2,0],'G',hint),pair('Rotate E 90° anticlockwise about O to H.',[-2,6],'H','Send (x, y) to (−y, x).'),
 find('What is the area of the enclosing rectangle?',48,'Read the full width and height.','8\\times6=48'),
 find('Subtract the two corner triangles to find the area of EFGH.',20,'Halve 8 × 4 and 4 × 6 to find the two areas to remove.','48-16-12=20')
],({poly,render,arc,path},i,p)=>{if(i>=2)path(p[1],p[2]);if(i===3)arc(p[0],p[3],90);if(i>=3){poly([[-2,0],[6,0],[6,6],p[3]],violet);poly(p)}if(i>=4){poly([p[0],[6,6],p[3]],orange);poly([p[3],[-2,0],p[2]],orange)}return render(Math.min(4,Math.max(2,i+1)))},'Only the blue quadrilateral remains after the two cuts.');

all.C12=create('Through the point P','Join $A(-2,-3)$ to $B(4,9)$. Point $P(k,5)$ is on AB.',10,[[-2,-3],[4,9],[2,5]],'ABP',[
 find('How many units must A rise to reach the level of P?',8,'Move vertically from −3 to 5.','5-(-3)=8'),
 find('AB rises two units for each unit right. Find k.',2,'Move four units right from x = −2.','k=-2+8\\div 2=2'),
 pair('Build a perpendicular through P. Move 2 right and 1 down. Where do you land?',[4,4],'T','Turn the step (1, 2) a quarter-turn clockwise.')
],({path,render,dot},i,p)=>{path(p[0],p[1]);path([-9,5],[9,5],violet,dashed,2);if(i)path(p[0],[-2,5],orange);if(i>=2)path([-2,5],p[2],orange);if(i>=3){path([-6,9],[10,1],orange);dot([4,4],'T',orange);path([2.5,6],[3.5,5.5],ink,'',2);path([3.5,5.5],[3,4.5],ink,'',2)}return render(i>=2?3:2,[],{P:[-16,-13]})},'The small square shows the right angle at P.');
all.C13=create('Grow a square around PQRS','$D(4,3),\\ Q(0,-2),\\ S(2,2)$. The side AD is three times PS.',5,[[0,2],[0,-2],[2,-2],[2,2],[-2,3],[-2,-3],[4,-3],[4,3]],'PQRSABCD',[
 find('Measure PS using the x-coordinates of Q and S.',2,'P lies directly above Q.','PS=2-0=2'),
 find('What length does each side of ABCD need?',6,'Fit three copies of PS.','AD=3(2)=6'),
 pair('Go left from D to A.',[-2,3],'A','Keep y and subtract the side length.'),
 pair('Go down from A to B.',[-2,-3],'B','Keep x and subtract the side length.'),
 pair('Complete the square at C.',[4,-3],'C','Use the x of D and y of B.')
],({poly,path,render,dot},i,p)=>{poly(p.slice(0,4));path(p[0],p[3],orange);dot(p[7],'D',violet);if(i>=2)for(let j=0;j<3;j++)path([4-2*j,3],[2-2*j,3],j===1?orange:violet);if(i>=4)path(p[4],p[5],violet);if(i>=5)poly(p.slice(4),violet);return render(Math.max(4,i+2),[],{S:[11,14]})},'All four sides measure six units.');
all.C17=create('Cut away the smaller triangle','O, D and C are collinear. Both triangles use base OA.',7,[[0,0],[5,0],[2,3],[6,4],[3,2]],'OABCD',[
 find('Measure the area of OCA using the height of C.',10,'Multiply half of OA by 4.','[OCA]=\\tfrac12(5)(4)=10'),
 find('What area lies below AD inside OCA?',5,'Use the same base with the height of D.','[ODA]=\\tfrac12(5)(2)=5'),
 find('What area is left for ACD?',5,'Take the smaller triangle away from the larger one.','[ACD]=10-5=5')
],({poly,path,render},i,p)=>{const [o,a,b,c,d]=p;poly([o,a,b],ink,.03);poly([o,c,a]);if(i<2)path(i?d:c,[i?3:6,0],orange,dashed,2);if(i===1)poly([o,d,a],orange,.39);if(i>=2)poly([a,c,d],violet,.42);return render(5,[],{O:[-14,14],D:[-14,15],B:[-15,-12]})},'The two triangles have equal bases. Their areas follow their heights.');
all.C19=create('Use both diagonals','Split ABCD into two triangles with a common base.',6,[[-5,3],[1,5],[4,3],[1,0]],L,[
 touch('Select the two ends of the horizontal diagonal.','A,C','Find opposite vertices with equal heights.','AC=4-(-5)=9'),
 touch('Select the ends of the perpendicular diagonal.','B,D','Look for two equal x-coordinates.','BD=5-0=5'),
 find('Add the two triangle areas.',22.5,'The heights above and below AC add to BD.','\\tfrac12(9)(2+3)=22.5')
],({poly,path,render},i,p)=>{poly(p);if(i)path(p[0],p[2],orange);if(i>=2){path(p[1],p[3],violet);path([1.4,3],[1.4,3.4],ink,'',2);path([1.4,3.4],[1,3.4],ink,'',2);poly([p[0],p[2],p[3]],orange)}return render()},'The diagonal BD measures both heights together.');
all.C20=create('Slice a concave shape','Cut EFGH horizontally at the levels of G and H.',7,[[-3,-2],[-3,5],[6,2],[1,1]],'EFGH',[
 find('Find the area of the triangle above G.',13.5,'The horizontal base has length 9 and the height is 3.','\\tfrac12(9)(3)=13.5'),
 find('What is the area of the middle strip?',6.5,'Its parallel sides are 9 and 4, one unit apart.','\\tfrac12(9+4)(1)=6.5'),
 find('Now measure the triangle below H.',6,'Its base is 4 and its height is 3.','\\tfrac12(4)(3)=6'),
 find('Combine the three areas.',26,'No piece is counted twice.','13.5+6.5+6=26')
],({poly,render},i,p)=>{const [e,f,g,h]=p,u=[-3,2],l=[-3,1];poly(p,ink,.02);[[u,f,g],[u,g,h,l],[l,h,e]].forEach((ps,j)=>{if(i>=j)poly(ps,[blue,orange,violet][j],j===i?.44:.15)});return render(4,[],{H:[14,13]})},'The cut at H follows the inward corner.');
all.C30=create('Two positions, one area','$P(2,5),\\ Q(2,1),\\ R(m,6)$. The area is 14 square units.',10,[[2,5],[2,1],[-5,6],[9,6]],['P','Q','R₁','R₂'],[
 find('Measure the vertical base PQ.',4,'Use the difference of the heights.','PQ=5-1=4'),
 find('What horizontal distance makes the area 14?',7,'Half the base times this distance is 14.','h=2(14)\\div4=7'),
 find('To the left of the base, what is m?',-5,'Move seven units left from x = 2.','m=2-7=-5'),
 find('Find the second value on the right.',9,'Move the same distance right from x = 2.','m=2+7=9')
],({poly,path,render},i,p)=>{path(p[0],p[1]);path([-10,6],[10,6],violet,dashed,2);path(p[0],[2,6],ink,dashed,2);for(let j=2;j<i;j++){poly([p[0],p[1],p[j]],j===2?orange:blue);path(p[j],[2,6],orange)}return render(Math.max(2,i),[],{P:[13,12]})},'The fixed height of R allows exactly two x-coordinates.');
all.C32=create('Same area in four quadrants','$A(-4,2),\\ B(1,2)$. Make four triangles of area 15, one in each quadrant.',10,[[-4,2],[1,2]],'AB',[
 find('Find the perpendicular height from C to AB.',6,'The base has length 5. Use twice the area divided by the base.','h=2(15)\\div5=6'),
 ...['I','II','III','IV'].map((q,j)=>step('Choose any point C in quadrant '+q+' on the highlighted level. Use an integer x from −9 to 9.','0,0','Move 6 units from y = 2. Then check the sign of x for quadrant '+q+'.',v=>'$C_{'+q+'}('+v+')$',{accept:v=>{let [x,y]=v.split(',').map(Number);return Number.isInteger(x)&&Math.abs(x)<=9&&x*([0,3].includes(j)?1:-1)>0&&y===(j<2?8:-4)}}))
],({render,path,poly,dot},i,p,log)=>{path(...p);if(i){for(const y of [8,-4])path([-10,y],[10,y],(i<=2)===(y>0)?orange:violet,dashed,2.6)}
 log.slice(1).forEach((v,j)=>{const q=v.match(/\(([^)]+)\)/)[1].split(',').map(Number),c=[orange,blue,violet,red][j];poly([...p,q],c,.07);dot(q,['I','II','III','IV'][j],c,[q[0]<0?-15:15,-16])});return render()},'You chose four possible vertices. Moving along the same level preserves the area.');
export const hasBoard=(book,id)=>!!all[book+id.slice(1)];
export const openBoard=(book,id,root)=>run(root,all[book+id.slice(1)]);
