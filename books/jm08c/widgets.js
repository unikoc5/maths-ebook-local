// JM08 teacher boards. Geometry is evaluated in Cartesian units.
const boards={
 A7:['Points on the axes','axes',[[-1,1],[0,3],[-3,3],[0,-1],[3,-2],[-3,0],[3,1],[-2,-3],[2,0],[2,-3]],5,'ABCDEFGHIJ'],
 A12:['Equal coordinates','equal',[[4,-3],[-2,-5],[4,0],[-5,2],[6,-5],[0,4]],7,'ABCDEF'],
 A16:['Perimeter of a rectangle','rect',[[3,8],[8,-2]],10,'AC'],
 A24:['A point on the lower side','ratio',[[-20,10],[6,10]],22,'AB',3],
 B4:['Area by base and height','areas',[[-2,2],[-4,0],[3,0],[5,2]],8,'ABCD',2],
 B7:['A rectangle and a roof','roof',[[1,4]],6,'A'],
 B13:['Two translations','quadmove',[[0,2],[3,0]],10,'AB',5,5],
 B19:['A half turn about the origin','half',[[4,4],[6,4],[1,1]],8,'XYZ'],
 C13:['A square around a rectangle','nested',[[4,3],[2,2]],8,'DS'],
 C17:['Subtract two triangles','slice',[[6,4]],8,'C'],

 A3:['Reading a point','point',[[6,4]],7,'A'],
 A5:['Which quadrant?','point',[[-2,2]],9,'A'],
 A8:['Intercepts','inter',[[3,-4],[-1,4]],6,'AB'],
 A9:['Join the points','join',[[-2,-2],[-2,2],[1,0],[4,2],[4,-2]],5,'ABCDE'],
 A10:['Parallel to an axis','parallel',[[4,2],[-2,-2],[-2,3],[4,-4],[6,-2]],7,'ABCDE'],
 A23:['Inside the triangle','inside',[[-2.5,.5],[.5,-1.5],[2.5,3],[.5,-1]],4,'ABCD'],
 B11:['Translate a trapezium','move',[[-2,4],[-2,1],[4,1],[2,4]],9,'ABCD',-3,-2],
 B12:['Horizontal translation','move',[[-4,3],[-3,5],[-1,3],[-3,1]],10,'ABCD',6,0],
 B15:['Reflect a parallelogram','flip',[[2,5],[1,1],[4,1],[5,5]],7,'EFGH'],
 B18:['Turn the line segment','rotate',[[-3,-2],[-3,-5]],7,'XY'],
 B26:['Reflection in a horizontal line','mirror',[[5,6],[10,-1]],12,'AB',3],
 B27:['Construct the quadrilateral','quad',[[6,2]],9,'E',-4,-2],
 B28:['Reflect and rotate','turn',[[7,-3]],11,'P',2],
 C12:['A perpendicular through P','normal',[[-2,-3],[4,9]],11,'AB',2],
 C15:['Two perpendicular mirrors','twice',[[-7,6]],11,'P',-2,3],
 C19:['Perpendicular diagonals','kite',[[-5,3],[1,5],[4,3],[1,0]],8,'ABCD'],
 C20:['Area by triangulation','split',[[-3,-2],[-3,5],[6,2],[1,1]],9,'EFGH'],
 C27:['Successive reflections','chain',[[2,7],[0,2]],9,'AB',2,-1],
 C30:['Same area on either side','base',[[2,5],[2,1],[-5,6]],10,'PQR'],
 C31:['Two images of a triangle','combo',[[-5,5],[-6,1],[-2,4]],9,'ABC',1,5],
 C32:['One base, many triangles','base',[[-4,2],[1,2],[1,8]],10,'ABC']
};
const key=id=>'C'+id.substring(1);
export function hasGraphic(id){return !!boards[key(id)]}
export function mountGraphic(id,root){
 let [title,mode,initial,limit,letters,u=0,v=0]=boards[key(id)];
 const blue='#2256ae',green='#047967',orange='#ba491c',ink='#19334c';
 let p,a,b,focus,alt,path,n=limit,variant=0;
 const cases4=[
  [initial,'ABCD',2],
  [[[-3,0],[-6,4],[0,4]],'BAC',4],
  [[[4,3],[-3,-3],[1,-3]],'ABC',6],
  [[[1,3],[-2,-2],[6,-2],[3,3]],'ABCD',5]
 ];
 function changeShape(i,h){
  variant=i;letters=cases4[i][1];a=h;focus=0;p=cases4[i][0].map(t=>t.slice());
  p[0][1]=p[1][1]+(i===1?-a:a);if(p[3])p[3][1]=p[0][1]
 }
 root.innerHTML='<div class="j8"><style>.j8{font:15px/1.4 system-ui;color:#163351;max-width:640px;margin:auto}.j8 .tools,.j8 .pair{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.j8 button,.j8 select{font:inherit;border:1px solid #bbccdc;background:white;color:#15365e;border-radius:7px;min-height:34px;padding:4px 10px;cursor:pointer}.j8 button[aria-pressed=true]{background:#125b91;color:white}.j8 .tools{justify-content:space-between}.j8 svg{display:block;width:100%;max-height:53vh;margin:8px auto;background:#f6faff;border:1px solid #dbe8f0;border-radius:12px;touch-action:none}.j8 label{flex:1;display:flex;gap:6px;align-items:center;min-width:115px}.j8 input{min-width:50px;width:100%;accent-color:#125b91}.j8 output{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 16px;margin:10px auto;padding:8px;color:#143964;background:#eaf2fa;border-radius:7px}.j8 small{display:block;margin:9px 0;color:#4a6278}.j8 .val{font-variant-numeric:tabular-nums;min-width:23px}</style><div class="tools"><strong>'+title+'</strong><button class="reset">Reset</button></div><svg viewBox="0 0 500 500" role="img" aria-label="Interactive coordinate plane"></svg><div class="pair options"></div><div class="pair controls"></div><output></output><small>Drag a blue point or use the sliders.</small></div>';
 const $=q=>root.querySelector('.j8 '+q),svg=$('svg'),step=mode==='inside'?.5:1;
 let scale=218/n;const X=x=>250+scale*x,Y=y=>250-scale*y,num=x=>+x.toFixed(2),coord=t=>'('+t.map(num).join(',')+')';
 const fmt=t=>window.katex.renderToString(t,{throwOnError:true});
 const add=s=>svg.insertAdjacentHTML('beforeend',s);
 function seg([x,y],[xx,yy],c=blue,d=0,w=2.7){
  add('<line x1="'+X(x)+'" y1="'+Y(y)+'" x2="'+X(xx)+'" y2="'+Y(yy)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d?'6 5':'none')+'"/>')
 }
 let labels=[];
 function point(t,l,c=green,index=-1){
  const x=X(t[0]),y=Y(t[1]);if(Math.max(Math.abs(t[0]),Math.abs(t[1]))>n+.15)return;
  add('<circle cx="'+x+'" cy="'+y+'" r="'+(index>=0?6:4.7)+'" fill="'+c+'" stroke="white" stroke-width="1.8"/>');
  if(index===focus)add('<circle cx="'+x+'" cy="'+y+'" r="10" fill="none" stroke="'+blue+'" stroke-width="1.5"/>');
  if(!l)return;
  let [dx,dy]=[[13,-11],[-16,-11],[14,21],[-16,21],[0,-24],[0,31]].find(([a,b])=>labels.every(([xx,yy])=>Math.abs(x+a-xx)>21||Math.abs(y+b-yy)>18))||[17,-11];
  labels.push([x+dx,y+dy]);
  add('<text x="'+(x+dx)+'" y="'+(y+dy)+'" text-anchor="middle" font-size="18" font-weight="600" style="paint-order:stroke;stroke:white;stroke-width:4px" fill="'+c+'">'+l+'</text>')
 }
 function poly(arr,c=blue,closed=true){
  add('<'+(closed?'polygon':'polyline')+' points="'+arr.map(([x,y])=>X(x)+','+Y(y)).join(' ')+'" fill="'+(closed?c:'none')+'" fill-opacity=".1" stroke="'+c+'" stroke-width="2.8" stroke-linejoin="round"/>')
 }
 function shape(q,l,c=green){
  if(q.length>1)poly(q,c,q.length>2);
  q.forEach((t,i)=>point(t,l[i],c));
 }
 const area=pts=>Math.abs(pts.reduce((s,[x,y],i)=>{let [w,z]=pts[(i+1)%pts.length];return s+x*z-y*w},0))/2;
 function reset(){
  p=initial.map(t=>t.slice());a=u;b=v;if(mode==='areas')changeShape(0,2);alt=false;focus=mode==='inside'||mode==='base'?p.length-1:0;path=true;draw();controls()
 }
 function draw(){
  
  const [A,B,C,D]=p,[x,y]=A,lines=[],res=(...t)=>lines.push(...t);
  const move=(dx,dy)=>p.map(([x,y])=>[x+dx,y+dy]);
  const flip=(pts,horizontal,k=0)=>pts.map(([x,y])=>horizontal?[x,2*k-y]:[2*k-x,y]);
  const show=(pts,l)=>pts.forEach((t,i)=>res(l[i]+'='+coord(t)));
  const outer=(pts)=>Math.max(...pts.flat().map(Math.abs));
  n=Math.max(limit,outer(p));
  if(mode==='move')n=Math.max(n,outer(move(a,b)));
  if(mode==='quad')n=Math.max(n,Math.abs(x+a),Math.abs(y+b));
  if(mode==='mirror'||mode==='turn')n=Math.max(n,outer(flip(p,true,a)));
  if(mode==='combo'&&!alt)n=Math.max(n,outer(flip(p,true,a).map(([x,y])=>[x+b,y])));
  if(mode==='chain')n=Math.max(n,outer(flip(flip(p,true,a),false,b)));
  if(mode==='twice')n=Math.max(n,Math.abs(2*a-x),Math.abs(2*b-y));
  if(mode==='ratio')n=Math.max(n,Math.abs(y-Math.abs(B[0]-x)/2));
  if(mode==='nested')n=Math.max(n,Math.abs(x-3*B[0]),Math.abs(y-3*B[0]));
  n=Math.ceil(n);scale=218/n;
  labels=[];svg.innerHTML='';
  for(let i=-n;i<=n;i++){
   let c=i?'#d8e6f1':'#526d8b',w=i?1:1.9;
   seg([i,-n],[i,n],c,0,w);seg([-n,i],[n,i],c,0,w);
   if(i&&!(i%(n>15?5:n>7?2:1)))add('<g fill="#4c6680" font-size="13"><text x="'+X(i)+'" y="267" text-anchor="middle">'+i+'</text><text x="241" text-anchor="end" y="'+(Y(i)+4)+'">'+i+'</text></g>')
  }
  add('<path d="M462 246L470 250L462 254M246 38L250 30L254 38" stroke="#526d8b" fill="none" stroke-width="2"/><g font-size="17" fill="#234766" font-style="italic"><text x="477" y="243">x</text><text x="260" y="24">y</text></g>');
  if(mode==='axes'||mode==='equal'){
   let j=alt?1:0,groups=new Map();
   p.forEach((t,i)=>{if(!groups.has(t[j]))groups.set(t[j],[]);groups.get(t[j]).push(letters[i])});
   for(let [v,names] of groups){
    if(mode==='axes'?v!==0:names.length<2)continue;
    seg(alt?[-n,v]:[v,-n],alt?[n,v]:[v,n],green,mode==='equal',3);
    res(names.join(',\\,')+'\\quad '+(alt?'y':'x')+'='+v)
   }
   res(letters[focus]+'='+coord(p[focus]));
  }else if(mode==='rect'){
   let [u,v]=B,w=Math.abs(x-u),h=Math.abs(y-v);
   poly([A,[x,v],B,[u,y]]);seg(A,[u,y],orange);seg([u,y],B,green);
   point([x,v],'B');point([u,y],'D',orange);
   res('AD='+w,'CD='+h,'P=2('+w+'+'+h+')='+2*(w+h))
  }else if(mode==='ratio'){
   let w=B[0]-x,h=Math.abs(w)/2,c=[B[0],y-h],d=[x,y-h],e=[c[0]-a*w/4,y-h];
   poly([A,B,c,d]);seg(c,e,orange,0,4);
   point(c,'C');point(d,'D');point(e,'E',orange);
   res('AB='+Math.abs(w),'BC='+h,'CE=\\frac{'+a+'}{4}CD','E='+coord(e))
  }else if(mode==='areas'){
   const dy=Math.abs(a),w=Math.abs(p[1][0]-p[2][0]),top=p.length===4?Math.abs(p[0][0]-p[3][0]):0;
   poly(p);let h=[x,B[1]];seg(A,h,orange,1);seg(B,C,green);
   if(D)seg(A,D,green);if(x<Math.min(B[0],C[0])||x>Math.max(B[0],C[0]))seg(h,B,green,1);
   res('h='+dy, (variant===0?'S='+w+'\\times '+dy:'S=\\frac{1}{2}'+(D?'('+top+'+'+w+')':w)+'\\times '+dy)+'='+area(p))
  }else if(mode==='roof'){
   let L=[-3,1],R=[3,1];poly([L,R,[3,-3],[-3,-3]],green);poly([L,A,R]);seg(A,[x,1],orange,1);
   [[R,'B'],[[3,-3],'C'],[[-3,-3],'D'],[L,'E']].forEach(([t,l])=>point(t,l));
   res('h='+(y-1),'S=6\\times4+\\frac{6\\times '+(y-1)+'}{2}='+(24+3*(y-1)))
  }else if(mode==='quadmove'){
   const d=[x+a,y+4],c=[B[0]+b,B[1]+2];poly([A,B,c,d]);point(c,'C');point(d,'D');seg(A,[x+a,y],orange,1);seg([x+a,y],d,orange,1);seg(B,[c[0],B[1]],green,1);seg([c[0],B[1]],c,green,1);
   res('D='+coord(d),'C='+coord(c),'S='+area([A,B,c,d]))
  }else if(mode==='half'){
   let r=p.map(([u,v])=>[-u,-v]);poly(p);shape(r,['X₁','Y₁','Z₁']);seg(p[focus],r[focus],orange,1);point([0,0],'O',orange);
   res('(x,y)\\mapsto(-x,-y)');show(r,['X_1','Y_1','Z_1'])
  }else if(mode==='nested'){
   let [u,v]=B,w=3*u,l=x-w,t=y-w;
   poly([[l,y],A,[x,t],[l,t]]);poly([[0,v],[0,-2],[u,-2],B],green);
   for(let [pt,lbl] of [[[l,y],'A'],[[l,t],'B'],[[x,t],'C'],[[0,v],'P'],[[0,-2],'Q'],[[u,-2],'R']])point(pt,lbl);
   res('PS='+u,'AD=3\\times '+u+'='+w,'A='+coord([l,y]),'C='+coord([x,t]))
  }else if(mode==='slice'){
   let o=[0,0],aa=[5,0],bb=[2,3],d=[5*x/(x+y),5*y/(x+y)];
   poly([o,aa,A]);poly([aa,A,d],green);seg(o,bb,blue);seg(bb,aa,orange);
   for(let [pt,lbl] of [[o,'O'],[aa,'A'],[bb,'B'],[d,'D']])point(pt,lbl);
   let part=z=>{let f=2*z*(x+y),g=2*(x+y),m=Math.round(f),n=g;while(n)[m,n]=[n,m%n];return g===m?''+Math.round(f/m):'\\frac{'+Math.round(f/m)+'}{'+g/m+'}'};
   res('D=('+part(d[0])+','+part(d[1])+')','S_{ACD}='+part(area([o,aa,A]))+'-'+part(area([o,aa,d]))+'='+part(area([aa,A,d])))
  }else if(mode==='point'){
   seg(A,[x,0],orange,1);seg(A,[0,y],green,1);res('A='+coord(A),!x&&!y?'O':!x?'x=0':!y?'y=0':'\\text{Quadrant '+(x>0?(y>0?'I':'IV'):(y>0?'II':'III'))+'}')
  }else if(mode==='inter'||mode==='normal'){
   const dx=B[0]-x,dy=B[1]-y;
   seg(A,B);
   if(dx||dy){
    if(mode==='inter'){
     if(dy){let t=[x-y*dx/dy,0];point(t,'',orange);res('y=0:\\ '+coord(t))}
     if(dx){let t=[0,y-x*dy/dx];point(t,'');res('x=0:\\ '+coord(t))}
    }else{
     let [r,s]=dx?[a,y+(a-x)*dy/dx]:[x,a];
     seg([r+dy*10,s-dx*10],[r-dy*10,s+dx*10],green);point([r,s],'P');res('P='+coord([r,s]),'AB\\perp L')
    }
   }else res('A=B')
  }else if(mode==='join'||mode==='parallel'){
   if(mode==='join'){if(path)poly(p,blue,false);res(letters[focus]+'='+coord(p[focus]))}
   else for(const [i,j] of [[0,1],[0,3],[1,2],[1,4],[3,4]]){
    let vert=p[i][0]===p[j][0],hor=p[i][1]===p[j][1];seg(p[i],p[j],hor?green:vert?orange:blue);
    if(hor!==vert)res(letters[i]+letters[j]+'\\parallel '+(hor?'x':'y'))
   }
  }else if(mode==='inside'){
   poly([A,B,C]);seg([D[0],-n],[D[0],n],green,1);
   let areas=[[A,B,D],[A,D,C],[B,C,D]].map(area);
   res('D='+coord(D),areas.every(t=>t>0)&&Math.abs(areas.reduce((s,t)=>s+t)-area([A,B,C]))<1e-6?'D\\in\\mathrm{int}(\\triangle ABC)':'D\\notin\\mathrm{int}(\\triangle ABC)')
  }else if(['move','flip','rotate','mirror','combo'].includes(mode)){
   if(mode!=='mirror')poly(p,blue,p.length>2);
   let t,rule;
   if(mode==='move'){t=move(a,b);rule='(\\Delta x,\\Delta y)='+coord([a,b])}
   if(mode==='mirror'){t=flip(p,true,a);rule='y='+a;seg([-n,a],[n,a],orange,1)}
   if(mode==='flip'){t=flip(p,!alt);rule=alt?'(x,y)\\mapsto(-x,y)':'(x,y)\\mapsto(x,-y)';seg(alt?[0,-n]:[-n,0],alt?[0,n]:[n,0],orange)}
   if(mode==='combo'&&!alt){seg([-n,a],[n,a],orange,1);let r=flip(p,true,a);poly(r,orange);t=r.map(([x,y])=>[x+b,y]);rule='L:\\ y='+a+',\\quad \\Delta x='+b}
   if(mode==='rotate'||(mode==='combo'&&alt)){
    let cw=mode==='combo'||!alt;
    t=p.map(([x,y])=>cw?[y,-x]:[-y,x]);rule=cw?'(x,y)\\mapsto(y,-x)':'(x,y)\\mapsto(-y,x)';
    let [x,y]=p[focus],r=Math.hypot(x,y)*scale;
    seg([0,0],p[focus],orange,1);seg([0,0],t[focus],orange,1);
    add('<path d="M'+X(x)+' '+Y(y)+' A'+r+' '+r+' 0 0 '+(cw?1:0)+' '+X(t[focus][0])+' '+Y(t[focus][1])+'" stroke="'+orange+'" fill="none" stroke-width="2"/>')
   }else p.forEach((v,i)=>{if(coord(v)!==coord(t[i]))seg(v,t[i],green,1,1.4)});
   let l=mode==='mirror'?['C','D']:letters.split('').map(l=>l+(mode==='combo'?(alt?'₂':'₁'):mode==='rotate'?'₁':'′'));
   shape(t,l);res(rule);show(t,l.map(s=>s.replace('₁','_1').replace('₂','_2').replace('′',"'")))
  }else if(mode==='quad'){
   let F=[x,0],G=[x+a,y+b],H=[-y,x];shape([A,F,G,H],['','F','G','H']);res('G='+coord(G),'H='+coord(H),'\\text{Area}='+area([A,F,G,H]))
  }else if(mode==='turn'||mode==='twice'){
   let Q=flip(p,mode==='turn',a)[0],T=mode==='turn'?[-Q[1],Q[0]]:[Q[0],2*b-Q[1]];
   if(mode==='turn'){seg([-n,a],[n,a],orange,1);seg([0,0],Q,ink,1);seg([0,0],T,ink,1)}
   else{seg([a,-n],[a,n],orange,1);seg([-n,b],[n,b],orange,1)}
   seg(A,Q);seg(Q,T,green);point(Q,'Q');point(T,'R',orange);
   res('Q='+coord(Q),'R='+coord(T),'PQ='+num(Math.hypot(x-Q[0],y-Q[1])),'QR='+num(Math.hypot(T[0]-Q[0],T[1]-Q[1])))
  }else if(mode==='chain'){
   let cd=flip(p,true,a),ef=flip(cd,false,b),gh=flip(ef,false);
   seg([-n,a],[n,a],orange,1);seg([b,-n],[b,n],orange,1);poly(p,blue,false);
   shape(cd,'CD');shape(ef,'EF',orange);shape(gh,'GH','#8153a5');show(cd,'CD');show(ef,'EF');show(gh,'GH')
  }else if(mode==='base'){
   let horiz=A[1]===B[1],i=horiz?1:0,L=Math.abs(A[1-i]-B[1-i]),h=Math.abs(C[i]-A[i]),f=C.slice();f[i]=A[i];
   poly(p);seg(C,f,orange,1);for(let k of [-1,1]){let z=A[i]+k*h;seg(horiz?[-n,z]:[z,-n],horiz?[n,z]:[z,n],green,1,1.6)}
   res(letters[2]+'='+coord(C),'h='+h,'\\text{Area}=\\frac{'+L+'\\times '+h+'}{2}='+area(p))
  }else{
   poly(p);if(path){seg(B,D,orange,1);if(mode==='kite')seg(A,C,green,1)}
   res(letters[focus]+'='+coord(p[focus]),'\\text{Area}='+area(p))
  }
  p.forEach((t,i)=>point(t,letters[i],blue,i));
  $('output').innerHTML=lines.map(fmt).join('');
 }
 function controls(){
  const box=$('.options'),sl=$('.controls');box.replaceChildren();sl.replaceChildren();
  const button=(name,active,fn)=>{let el=document.createElement('button');el.textContent=name;el.setAttribute('aria-pressed',active);el.onclick=()=>{fn();draw();controls()};box.append(el)};
  const slider=(l,val,set,inc=1,lo=-limit,hi=limit)=>{
   let wrap=document.createElement('label');wrap.innerHTML='<span>'+l+'</span><input type="range" aria-label="'+l+'" min="'+lo+'" max="'+hi+'" step="'+inc+'" value="'+val+'"><span class="val">'+val+'</span>';
   wrap.children[1].oninput=e=>{const bounded=Math.max(lo,Math.min(hi,Number(e.target.value)));set(bounded);wrap.lastChild.textContent=bounded;draw()};sl.append(wrap)
  };
  if(mode==='areas'){
   for(let i=0;i<4;i++)button('('+('abcd'[i])+')',variant===i,()=>changeShape(i,cases4[i][2]));
   slider('Height',a,h=>changeShape(variant,h),1,1,8);
   $('small').textContent='Choose a figure and vary its perpendicular height.';return
  }
  if(mode==='quadmove'){
   slider('A → D  Δx',a,z=>a=z,1,0,7);slider('B → C  Δx',b,z=>b=z,1,1,7);
   $('small').textContent='Vary the horizontal translations. The vertical moves stay fixed.';return
  }
  if(mode==='ratio'){slider('Quarters of CD',a,z=>a=z,1,0,4);$('small').textContent='Drag A or B to change the rectangle. The side ratio stays 2 to 1.';return}
  if(mode==='slice'){slider('x',p[0][0],z=>p[0][0]=z,1,6,8);slider('y',p[0][1],z=>p[0][1]=z,1,1,8);return}
  if(mode==='nested'){
   slider('PS',p[1][0],z=>p[1][0]=z,1,1,4);
   slider('Height of S',p[1][1],z=>p[1][1]=z,1,0,5);
   $('small').textContent='Move S to change the rectangle. The side AD is always three times PS.';return
  }
  if(mode==='roof'){slider('x',p[0][0],z=>p[0][0]=z,1,-3,3);slider('Height',p[0][1]-1,z=>p[0][1]=z+1,1,1,5);return}
  let toggles={axes:['On the y-axis','On the x-axis'],equal:['Same x','Same y'],flip:['x-axis','y-axis'],rotate:['Clockwise 90°','Anticlockwise 90°'],combo:['Reflect + translate','Clockwise 90°']}[mode];
  if(toggles)toggles.forEach((t,i)=>button(t,alt===!!i,()=>alt=!!i));
  if(['join','kite','split'].includes(mode))button(mode==='join'?'Segments':'Diagonals',path,()=>path=!path);
  if(['move','turn','twice','mirror','chain','normal','quad','combo'].includes(mode)&&!(mode==='combo'&&alt)){
   slider(({move:'Δx',quad:'Δx',turn:'y',mirror:'y',twice:'x',chain:'y',normal:'xP',combo:'y'})[mode],a,z=>a=z);
   if(['move','quad','twice','chain','combo'].includes(mode))slider(mode==='chain'?'x':mode==='twice'?'y':mode==='combo'?'Δx':'Δy',b,z=>b=z)
  }else{
   if(p.length>1&&mode!=='base')p.forEach((t,i)=>button(letters[i],focus===i,()=>focus=i));
   slider('x',p[focus][0],z=>shift(z,p[focus][1]),step);slider('y',p[focus][1],z=>shift(p[focus][0],z),step)
  }
 }
 function shift(x,y){
  if(mode==='ratio'){p[0][1]=p[1][1]=y;x=focus?Math.max(x,p[0][0]+1):Math.min(x,p[1][0]-1)}
  if(mode==='roof'){x=Math.max(-3,Math.min(3,x));y=Math.max(2,y)}
  if(mode==='slice'){x=Math.max(6,x);y=Math.max(1,y)}
  if(mode==='nested'){if(focus!==1)return;x=Math.max(1,Math.min(4,x));y=Math.max(0,Math.min(5,y))}
  if(mode==='kite'){let i=focus%2;p[(focus+2)%4][1-i]=[x,y][1-i]}
  p[focus]=[x,y]
 }
 let drag=null;
 function pos(e){let z=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [(z.x-250)/scale,(250-z.y)/scale]}
 svg.onpointerdown=e=>{
  if(mode==='areas'||mode==='quadmove')return;
  let [x,y]=pos(e),dist=p.map(([a,b])=>Math.hypot(a-x,b-y));
  let pick=mode==='base'?2:dist.indexOf(Math.min(...dist));if(dist[pick]*scale>28&&mode!=='point'&&mode!=='base')return;focus=pick;
  drag=e.pointerId;svg.setPointerCapture(drag);svg.onpointermove(e)
 };
 svg.onpointermove=e=>{if(e.pointerId!==drag)return;shift(...pos(e).map(t=>Math.min(limit,Math.max(-limit,Math.round(t/step)*step))));draw();controls()};
 svg.onpointercancel=svg.onlostpointercapture=svg.onpointerup=()=>drag=null;
 $('.reset').onclick=reset;reset()
}


