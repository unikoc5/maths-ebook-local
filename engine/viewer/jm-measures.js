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

// JM22: an ordered triple is (reference vertex, right angle, remaining vertex).
// Side roles, square corners, ratio slots and the workshop use this one order.
const adj="#164bc5",opp="#bf1855",hyp="#7130bc",refInk="#b73d05",night="#142e52";
const roles22={a:["adjacent",adj],o:["opposite",opp],h:["hypotenuse",hyp]};
const rules22={sin:"oh",cos:"ah",tan:"oa"};
const dist22=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const dir22=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/deg;
const field22=(c,s)=>"\\mathord{\\textcolor{"+c+"}{"+s+"}}";
const frac22=(a,b)=>"\\frac{"+a+"}{"+b+"}";
const toTex=s=>String(s).replace(/°/g,"^{\\circ}").replace(/θ|φ|α|β|ℓ|∠|△|≈|√|×|⊥|π|≠|÷|⇒|⁄/g,x=>({
 "θ":"\\theta ","φ":"\\phi ","α":"\\alpha ","β":"\\beta ","ℓ":"\\ell ","∠":"\\angle ","△":"\\triangle ","≈":"\\approx ","√":"\\sqrt","×":"\\times ","⊥":"\\perp ","π":"\\pi ","≠":"\\ne ","÷":"\\div ","⇒":"\\Rightarrow ","⁄":"/"
})[x]).replace(/(^|[^a-z\\])(sin|cos|tan)/g,"$1\\$2 ").replace(/(\d+)\/(\d+)/g,"\\frac{$1}{$2}").replaceAll("§","\\");
const rev22=s=>s[1]+s[0], key22=s=>s[0]<s[1]?s:rev22(s);
function label22([x,y],s,c=night,size=19,source=""){
 const hit=/^(\d+)\/(\d+)$/.exec(String(s));
 if(hit)return txt(x,y-10,hit[1],c,16)+ln([x-12,y],[x+12,y],c,1.7)+txt(x,y+10,hit[2],c,16);
 return group(txt(x,y,s,c,size),1,source?'data-origin="'+source+'"':"");
}
function square22(a,v,b,c,size=16,t=1){
 const u=pt(...v,size,dir22(v,a)),w=pt(...v,size,dir22(v,b)),k=[u[0]+w[0]-v[0],u[1]+w[1]-v[1]];
 return poly([v,u,k,w],"none","#fff3cd",0)+ln(u,k,c,3.5,2*t)+ln(k,w,c,3.5,2*t-1);
}
function wedge22(a,v,b,r,t,c=refInk){
 const d=dir22(v,a),delta=(dir22(v,b)-d+540)%360-180;
 return group(sector(...v,r,d,d+delta*t,"#ffe0ac",c)+arc(...v,r,d,d+delta*t,c,3),t);
}
// Fly copies of the actual typeset tokens to their slots, using current screen
// coordinates. Seeking changes the same interpolation as normal playback.
function sync22(row,f){
 const panel=row.closest(".s2s-panel"),visual=panel.querySelector(".s2s-visual");
 // Refit previously revealed lines after rotating a tablet or entering full screen.
 if(!panel.dataset.trigFit){
  panel.dataset.trigFit="1";
  panel.style.setProperty("--s2-accent","#4540a4");
  const wrap=panel.querySelector(".s2s-steps");
  const resize=new ResizeObserver(()=>{
   if(!panel.isConnected){resize.disconnect();return}
   for(const el of wrap.querySelectorAll(".s2s-formula .katex")){
    el.style.fontSize="";
    const width=el.parentElement.clientWidth;
    if(width>0&&el.scrollWidth>width-4)el.style.fontSize=Math.floor(parseFloat(getComputedStyle(el).fontSize)*(width-4)/el.scrollWidth)+"px";
   }
  });
  resize.observe(wrap);
 }
 const reset=()=>{for(const n of row.querySelectorAll("[data-inflight]")){n.style.opacity="";delete n.dataset.inflight}};
 if(f>=.99||!row.classList.contains("s2s-current")){
  reset();panel.querySelector(".flight22")?.remove();return;
 }
 const tags=[refInk,opp,adj,hyp];
 let layer=panel.querySelector(".flight22");
 if(!layer){
  layer=document.createElement("div");layer.className="flight22";layer.setAttribute("aria-hidden","true");
  layer.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:10";
  panel.appendChild(layer);
 }
 const offset=layer.getBoundingClientRect(),pieces=[];
 const tokens=[...row.querySelectorAll(".katex-html [style*='color:']")];
 let count=0;
 for(const c of tags){
  const source=visual.querySelector('[data-origin="'+c+'"]');
  if(!source)continue;
  const rgb=c.slice(1).match(/../g).map(v=>parseInt(v,16)).join(", ");
  const targets=tokens.filter(n=>n.style.color==="rgb("+rgb+")"&&!n.parentElement.closest("[style*='color:']")?.classList.contains("mord"));
  if(!targets.length)continue;
  // Only move tokens that occur in this row. In a definition, a length
  // must never turn into an unrelated word or an intermediate value.
  const normalize=s=>s.replaceAll("∘","°").replace(/\s/g,"").toLowerCase();
  const printed=normalize(targets.map(n=>n.textContent).join(""));
  const token=normalize(source.textContent);
  if(!printed.includes(token))continue;
  const to=targets.at(-1),b=to.getBoundingClientRect(),a=source.getBoundingClientRect();
  const t=ease((f-(c===refInk ? .18 : .20)-count++*.107)/.43);
  if(!b.width||!a.width)continue;
  for(const n of targets){n.dataset.inflight="";n.style.opacity=ease((t-.76)/.24)}
  if(t<=0||t>=1)continue;
  const x=mix(a.left+a.width/2,b.left+b.width/2,t)-offset.left;
  const y=mix(a.top+a.height/2,b.top+b.height/2,t)-offset.top-35*Math.sin(Math.PI*t);
  const node=document.createElement("div");
  node.className="katex";
  node.textContent=source.textContent;
  node.style.cssText="position:absolute;white-space:nowrap;padding:1px 7px;border-radius:7px;font:650 "+Math.min(27,Math.max(17,b.height*.78))+"px 'Segoe UI',sans-serif;color:"+c+";background:white;box-shadow:0 1px 8px #17255424;transform:translate(-50%,-50%);left:"+x+"px;top:"+y+"px;opacity:"+Math.min(1,t*7,(1-t)*5);
  pieces.push(node);
 }
 layer.replaceChildren(...pieces);
}
function screen22(m){
 return {id:m.id,title:m.title,note:m.note,parts:m.parts,eq:m.eq,describe:i=>m.cues[i],
  duration:i=>m.time[i]||2150,highlight:sync22,
  paint:(i,f)=>svg(group(m.draw(i,f),i?1:ease(f*4))).replace("jm17-art","jm17-art trig22")};
}
// Place labels on clear parts of the figure, including rotated triangles.
// A single diagram coordinate space is used for both projections and hit tests.
function board22(id,title,coords,lines,givens={},opt={}){
 const pts=Object.values(coords),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
 const scale=Math.min((opt.width||370)/(Math.max(...xs)-Math.min(...xs)),(opt.height||213)/(Math.max(...ys)-Math.min(...ys)));
 const fit=([x,y])=>[250+(x-cx)*scale+(opt.dx||0),148+(y-cy)*scale+(opt.dy||0)];
 const P=Object.fromEntries(Object.entries(coords).map(([s,p])=>[s,fit(p)]));
 const get=s=>[...s].map(v=>P[v]);
 const edges=lines.split(" ").flatMap(s=>[...s.slice(1)].map((_,i)=>s.slice(i,i+2)));
 const bare=!!opt.bare, names={...opt.names}, nm=e=>bare?"":names[key22(e)]||key22(e);
 const phases=[],trials=[],corners=new Map();
 const put=(expr,cue,focus={},ms=2150)=>phases.push({expr:toTex(expr),cue,ms,...focus});
 const last=()=>phases.at(-1);
 const addCorner=s=>{
  const [a,v,b]=get(s);
  if(Math.abs(Math.cos((dir22(v,a)-dir22(v,b))*deg))>.001)throw Error(id+" invalid right angle "+s);
  corners.set(s[1]+[s[0],s[2]].sort().join(""),s);
 };
 (opt.corners||[]).forEach(addCorner);
 function mark(expr,cue,sides="",angles="",fill="",effect=""){
  const bars=sides?sides.split(" ").map((e,i)=>[e,[adj,hyp,opp][i%3]]):[];
  const arcs=angles?angles.split(" ").map(e=>e.split(":")):[];
  const code=expr.replace(/~([^~]+)~/g,(_,s)=>field22(refInk,s)).replace(/\[([^\]]+)\]/g,(_,s)=>field22(adj,s)).replace(/\{!([^!]+)!\}/g,(_,s)=>field22(hyp,s));
  put(code,cue,{bars,arcs,fill,effect});
 }
 function trig(tri,ang,fn,n,d,why,opts={}){
  addCorner(tri);
  const [v,r,b]=tri,edge={a:v+r,o:r+b,h:v+b},[up,down]=rules22[fn];
  const [nu,de]=[up,down].map((k,i)=>({role:roles22[k][0],color:roles22[k][1],edge:edge[k],value:String(i?d:n)}));
  for(const side of [nu,de]){
   if(/^[A-Z]{2}$/.test(side.value)&&key22(side.value)===key22(side.edge))names[key22(side.edge)]=side.value;
  }
  const readable=ang.startsWith("∠")?ang:ang+(bare?"":" at "+v);
  const aTex=field22(refInk,ang);
  const context={tri,ang,fn,edge,nu,de,arcs:[[r+v+b,ang]],fill:tri};
  const L="\\"+fn+" "+aTex;
  const F=(x,y)=>frac22(field22(nu.color,x),field22(de.color,y));
  const line=bare?"\\text{Right angle}=90°":(ang.includes("°")?"":"△"+tri+"\\quad ")+"∠"+v+r+b+"=90°";
  put(line+(ang.startsWith("∠")||bare||!/°/.test(ang)?"":"\\quad ∠"+r+v+b+"="+aTex),why||("Find the square at "+r+". Use "+readable+" as the reference angle."),{...context,stage:0},2000);
  const call=e=>nm(e.edge)||"The side of length "+e.value;
  const whyRatio=opts.why||call(nu)+" is "+nu.role+". "+call(de)+" is "+(down==="h"?"the ":"")+de.role+". Use "+({sin:"sine",cos:"cosine",tan:"tangent"})[fn]+".";
  put(L+"="+F("\\text{"+nu.role+"}","\\text{"+de.role+"}"),whyRatio,{...context,stage:1},2650);
  const labels=F(n,d);
  const named=!bare&&(nm(nu.edge)!==String(n)||nm(de.edge)!==String(d))&&!opts.short;
  const symbol=key=>nm(key.edge);
  put(L+"="+(named?F(symbol(nu),symbol(de))+"=":"")+labels,
   opts.sub||(id==="A37"?"Divide the opposite length by the adjacent length. Both are fractions.":"Put "+n+" above the bar and "+d+" below it. Keep the same reference angle."),{...context,stage:2},2500);
  trials.push({...context,reason:whyRatio,equation:last().expr,step:phases.length-1});
 }
 function solve(expr,why,update={}){
  const {tri,ang,fn,edge,nu,de,arcs,fill}=last();
  // Preserve side colours after rearranging. Match whole quantities only,
  // so e.g. the 9 from a length never highlights the 9 in 90 degrees.
  const palette=new Map([[nu.value,nu.color],[de.value,de.color],[ang,refInk]]);
  const base=expr.replace(/∠[A-Z]+|[A-Z]{2,3}|[αβθφℓ]|[a-z]+|\d+(?:\.\d+)?°?/g,(s,offset)=>{
   if(["$","[","~","^"].includes(expr[offset-1])||!palette.has(s))return s;
   return field22(palette.get(s),s);
  });
  const latex=base.replaceAll("$A",field22(refInk,ang)).replaceAll("$N",field22(nu.color,nu.value)).replaceAll("$D",field22(de.color,de.value)).replace(/~([^~]+)~/g,(_,s)=>field22(nu.color,s)).replace(/\[([^\]]+)\]/g,(_,s)=>field22(de.color,s));
  const answer=expr.match(/^([A-Z]{2}|x|θ|∠[A-Z]{1,3}).*≈([\d.]+°?)/);
  const solved=answer&&id!=="B1"?[answer[1],answer[2]]:null;
  put(latex,why,{tri,ang,fn,edge,nu,de,arcs,fill,stage:3,update,solved});
 }
 function draw(i,f,quiz){
  const cur=phases[i],before=phases[i-1],a=ease(f*2.5);
  const visible=quiz==null?cur.stage===0?0:2:quiz;
  const same=cur.tri&&cur.tri===before?.tri;
  const tags=[],used=[],segments=edges.map(get);
  function label(point,str,color,size,src=""){
   const len=String(str).length;
   const w=(len*.61+.32)*size,h=size*1.2;
   const p=[Math.max(w/2+2,Math.min(498-w/2,point[0])),Math.max(h/2+1,Math.min(288-h/2,point[1]))];
   used.push([...p,w,h]);tags.push(label22(p,str,color,size,src));
  }
  const choice=(candidates,str,size)=>{
   const w=(String(str).length*.61+.32)*size,h=size*1.20;
   const cost=([x,y],j)=>{
    let n=j*.22+(x<w/2+2||x>498-w/2||y<h/2||y>289-h/2?300:0);
    for(const [u,v,W,H] of used)if(Math.abs(u-x)<(w+W)/2+2&&Math.abs(v-y)<(h+H)/2+1)n+=1000;
    for(const [p,q] of segments){
     const dx=(q[0]-p[0])/w,dy=(q[1]-p[1])/h,tx=(x-p[0])/w,ty=(y-p[1])/h;
     const k=clamp((dx*tx+dy*ty)/(dx*dx+dy*dy||1));
     if(Math.hypot(tx-k*dx,ty-k*dy)<.68)n+=50;
    }
    return n;
   };
   return candidates.map((p,j)=>[cost(p,j),p]).sort((a,b)=>a[0]-b[0])[0][1];
  };
  const at=(s,c,w,t=1)=>ln(...get(s),c,w,t);
  const show=(state,t)=>state?.fill?state.fill.split(" ").map(tr=>group(poly(get(tr),"none","#cedffa",0),t*.78)).join(""):"";
  let g=opt.back?.(P,cur,i,f,fit,quiz)||"";
  g+=same?show(cur,1):show(before,1-a)+show(cur,a);
  const hidden=opt.build||{};
  const birth=s=>hidden[s]==null?1:quiz!=null?1:ease((i+f-hidden[s])*1.55);
  for(const edge of edges){
   const t=birth(edge);
   if(hidden[edge]!=null||opt.dash?.includes(edge))g+=group(dash(P[edge[0]],mid(...get(edge),t),night),t);
   else g+=at(edge,night,2.8);
  }
  if(cur.tri){
   const [v,r,b]=cur.tri;
   for(const e of [v+r,r+b,b+v])g+=group(at(e,night,3.2,same?1:f*2),same?1:a);
  }
  const active=[];
  function stroke(e,c,t,role){
   if(!t)return;
   const halo=at(e,c,14,t);
   g+=group(halo,.14)+at(e,c,6.5,t);
   active.push({edge:e,color:c,t,role});
  }
  if(before&&quiz==null&&(!same||cur.stage===0)){
   const prior=before.bars||(!before.stage?[]:[[before.nu.edge,before.nu.color],[before.de.edge,before.de.color]]);
   for(const [s,c]of prior)g+=group(at(s,c,6),1-a);
   if(before.arcs)for(const [s] of before.arcs)g+=group(wedge22(...get(s),31,1),1-a);
  }
  if(id==="B1"&&i===5&&quiz==null){
   const shift=ease(f*1.6);
   g+=at("PR",hyp,6)+at("RP",opp,7,shift);
  }
  if(cur.tri){
   if(visible>0)stroke(cur.nu.edge,cur.nu.color,quiz!=null||cur.stage>1?1:ease(f*2.4),cur.nu);
   if(visible>1)stroke(cur.de.edge,cur.de.color,quiz!=null||cur.stage>1?1:ease((f-.31)*2.5),cur.de);
  }else (cur.bars||[]).forEach(([e,c],j)=>stroke(e,c,ease((f-j*.12)*2)));
  for(const s of corners.values()){
   if(opt.cornerAfter?.[s]>i&&quiz==null)continue;
   const [p,v,b]=get(s),hit=cur.tri===s||cur.fill===s;
   const l=Math.min(17,dist22(p,v)*.32,dist22(v,b)*.32);
   const t=hit&&!same?ease(f*2.4):1;
   g+=square22(p,v,b,hit?refInk:night,l,t);
   const u=pt(...v,l*.7,dir22(v,p)),w=pt(...v,l*.7,dir22(v,b));
   used.push([u[0]+w[0]-v[0],u[1]+w[1]-v[1],l,l]);
  }
  const arcs=[];
  for(const [s,tag]of opt.fixedAngles||[]){
   if((cur.arcs||[]).some(([p])=>p[1]===s[1]))continue;
   const [p,v,b]=get(s);
   g+=group(wedge22(p,v,b,25,1,"#526178"),.58);
   const start=dir22(v,p),sweep=(dir22(v,b)-start+540)%360-180;
   label(pt(...v,51,start+sweep/2),tag,"#59677d",17);
  }
  for(const [s,name] of cur.arcs||[]){
   const [p,v,b]=get(s),start=dir22(v,p),sweep=(dir22(v,b)-start+540)%360-180;
   const radius=Math.min(36,.37*dist22(p,v),.37*dist22(v,b));
   const progress=same||quiz!=null?1:ease((f-.20)*1.65);
   g+=wedge22(p,v,b,radius,progress);
   if(name)arcs.push({s,name,v,ray:start+sweep/2,radius,progress});
  }
  const centre=[250+(opt.dx||0),148+(opt.dy||0)];
  for(const [v,p] of Object.entries(P)){
   if(opt.hide?.includes(v)||bare||quiz==null&&opt.reveal?.[v]>i)continue;
   const d=dir22(centre,p);
   const cand=[0,33,-33,65,-65,95,-95,130,-130,180].map(t=>pt(...p,21,d+t));
   const pos=opt.pos?.[v]?mid(p,[p[0]+opt.pos[v][0],p[1]+opt.pos[v][1]],1):choice(cand,v,18);
   g+=dot(...p,3.6,night);
   label(pos,v,night,18);
  }
  for(const {s,name,v,ray,radius,progress} of arcs){
   const positions=[radius+19,radius+34,radius+52,radius+76,radius+97].flatMap(d=>[0,8,-8].map(a=>pt(...v,d,ray+a)));
   const visibleName=name.startsWith("∠")?s[1]:name;
   if(visibleName===s[1])continue;
   const p=choice(positions,visibleName,19);
   if(dist22(v,p)>radius+57)g+=group(dash(pt(...v,radius,ray),p,refInk),progress);
   label(p,visibleName,refInk,19,refInk);
   tags.push(group(tags.pop(),progress));
  }
  const vals=new Map();
  for(const [s,v] of Object.entries(givens))vals.set(key22(s),v);
  for(const b of active)if(b.role)vals.set(key22(b.edge),b.role.value);
  for(const [s,val] of Object.entries(cur.update||{}))vals.set(key22(s),val);
  for(const [s,val] of vals){
   if(quiz==null&&opt.labelAfter?.[s]>i)continue;
   if(!val||(!bare&&nm(s)===val&&id==="B38"))continue;
   const hit=active.find(z=>key22(z.edge)===s);
   const [u,v]=get(s),dir=dir22(u,v),c=mid(u,v);
   const large=dist22(centre,pt(...c,22,dir+90))>dist22(centre,pt(...c,22,dir-90))?90:-90;
   const list=[.5,.35,.65,.25,.75].flatMap(t=>[large,-large].flatMap(d=>[22,31,43].map(h=>pt(...mid(u,v,t),h,dir+d))));
   const font=String(val).length>5?16:19;
   const pos=opt.place?.[s]||choice(list,val,font);
   const color=hit?hit.color:night;
   label(pos,val,color,font,hit?.role?color:"");
   if(hit)tags.push(group(tags.pop(),.4+.6*hit.t));
  }
  g+=tags.join("");
  if(id==="B1"&&quiz==null){
   if(i>=4){
    const t=i===4?ease((f-.52)*2.2):1;
    g+=group(rect(180,88,138,38,white,i===4?hyp:opp,12)+txt(249,107,"PR ≈ 12.1",i===4?hyp:opp,19),t);
   }
   if(i===9)g+=group(txt(427,166,"θ ≈ 38.9°",refInk,20),ease((f-.47)*2.2));
  }
  if(cur.tri){
   const [v,r,b]=cur.tri;
   if(!visible&&!(id==="B1"&&i===5&&quiz==null)){
    const name=bare?"Right triangle":"△"+cur.tri;
    g+=group(marker(121,331,name,night)+marker(375,331,bare?"90°":"∠"+r+" = 90°",refInk),a);
   }else if(visible)for(const [k,e] of [cur.nu,cur.de].entries()){
    const t=active.find(h=>h.role===e)?.t||0,x=6+247*k;
    const val=cur.update?.[e.edge]||cur.update?.[rev22(e.edge)]||e.value;
    const cap=String(val).includes("/")?nm(e.edge):bare?val:nm(e.edge)+(nm(e.edge)===val?"":" = "+val);
    const answer=cur.solved?.[0]===e.value?cur.solved[1]:null;
    const z=answer?ease((f-.45)*2.2):0;
    g+=group(rect(x,298,241,63,"white",e.color,12)+txt(x+120,315,e.role.toUpperCase(),e.color,14)+group(txt(x+120,343,cap,e.color,21),1-z)+
      (answer?group(txt(x+120,343,cap+" ≈ "+answer,e.color,19),z):""),t);
   }
  }else if(cur.effect)g+=group(txt(250,332,cur.effect,night,18),a);
  else if(cur.bars?.length)cur.bars.forEach(([e,c],j)=>{g+=group(marker((j+.5)*500/cur.bars.length,332,e,c),a)});
  if(id==="B1"&&i===5&&quiz==null){
   g+=rect(4,298,492,66,white,"#a5b6dd",12)+txt(106,331,"PR  ·  hypotenuse",hyp,18)+ln([208,331],[286,331],night,2.5,f*1.5)+group(path("M275 323L286 331L275 339",night,2.5)+txt(392,331,"PR  ·  opposite",opp,18),ease((f-.38)*2.3));
  }
  return g;
 }
 function finish(){
  return {id,title,note:opt.note||"Find the right angle first. The hypotenuse faces it. The other two sides depend on the angle you choose.",
   eq:phases.map(p=>p.expr),cues:phases.map(p=>p.cue),time:phases.map(p=>p.ms),draw,trials,bare,nm,P};
 }
 return {trig,solve,mark,finish};
}


function basic22(id){
 // vertex order, angle, ratio, numerator, denominator, coordinates, extra steps
 const specs={
 A1:[["XYZ","θ","sin",5,9,{X:[Math.sqrt(56),0],Y:[0,0],Z:[0,-5]}],
 ["RPQ","θ","sin",3,7,{Q:[0,0],R:[7,0],P:[9/7,-3*Math.sqrt(40)/7]}],
 ["RQP","θ","sin",7,25,{R:[24,0],Q:[0,0],P:[0,-7]},[],25]],
 A2:[["QRP","θ","sin",16,34,{Q:[0,0],R:[30,0],P:[30,-16]},["sin$A=8/17"]],
 ["PRQ","φ","sin",30,34,{Q:[0,0],R:[30,0],P:[30,-16]},["sin$A=15/17"]]],
 A3:[["XYZ","θ","cos",4,7,{X:[4,0],Y:[0,0],Z:[0,-Math.sqrt(33)]}],
 ["XYZ","θ","cos",9,15,{X:[0,-9],Y:[0,0],Z:[12,0]},["cos$A=3/5"]],
 ["YXZ","θ","cos",33,65,{Z:[0,0],Y:[65,0],X:[3136/65,1848/65]}]],
 A4:["QPR","RPQ"].map((s,j)=>[s,"∠"+s[0],"cos",20+j,29,{Q:[0,0],P:[400/29,-420/29],R:[29,0]}]),
 A5:[["XYZ","θ","tan",3,8,{X:[0,0],Y:[8,0],Z:[8,-3]}],
 ["NMV","θ","tan",8,1.8,{N:[0,1.8],M:[0,0],V:[8,0]},["tan$A=80/18=40/9"]],
 ["BCA","θ","tan",24,10,{A:[0,0],B:[26,0],C:[576/26,-240/26]},["tan$A=12/5"]]],
 A6:["CBA","ABC"].map((s,j)=>[s,j?"φ":"θ","tan",j?63:60,j?60:63,{A:[0,-60],B:[0,0],C:[63,0]},[j?"tan$A=21/20":"tan$A=20/21"]]),
 A29:[["QRP","48°","sin","x",7,{P:[0,0],Q:[7,0],R:[7*sn(48)**2,-7*cs(48)*sn(48)]},["x=7sin$A≈5.20"]]],
 A31:[["PQR","53°","cos","x",10,{P:[0,0],Q:[0,10*cs(53)],R:[10*sn(53),10*cs(53)]},["x=10cos$A≈6.02"],-14]],
 A33:[["QRP","25.2°","tan","x",6,{Q:[0,0],R:[6,0],P:[6,-6*tan(25.2)]},["x=6tan$A≈2.82"],-9]],
 A37:[["YZX","θ","tan","15/2","10/3",{Y:[0,0],Z:[0,10/3],X:[7.5,10/3]},["tan$A=15/2÷10/3","tan$A=15/2×3/10=9/4","θ=tan^{-1}(9/4)≈66°"],14]],
 C11:[["RQP","34°","sin","PQ",7.5,{Q:[0,0],P:[0,-7.5*sn(34)],R:[7.5*cs(34),0]},["PQ=7.5sin$A","PQ≈4.19§,§mathrm{m}"]]],
 C13:[["CBA","θ","cos",1.5,3,{C:[0,0],B:[1.5,0],A:[1.5,-Math.sqrt(6.75)]},["cos$A=1/2","θ=cos^{-1}(1/2)=60°"]]]
 };
 return specs[id]?.map(([tri,ang,fn,n,d,p,more=[],rot=0],j)=>{
  const [v,r,b]=tri,[u,w]=rules22[fn],edge={a:v+r,o:r+b,h:v+b};
  const bare=tri==="XYZ",given={[edge[u]]:n,[edge[w]]:d,...({A2:{PR:16,QR:30},A4:{QP:20,PR:21},A6:{AB:60,BC:63}})[id]};
  if(id==="A1"&&j===2)given.QR=24;
  if(id==="A3"&&j===2)given.ZX=56;
  if(id==="A5"&&j===2)given.AB=26;
  const opt={bare,names:{MN:"MN",MV:"MV"},height:202};
  if(id==="C11")opt.back=({P,Q,R})=>poly([Q,[Q[0]-52,Q[1]],mid(P,[Q[0]-96,Q[1]],.6),P,mid(P,[Q[0]+74,Q[1]],.6),[Q[0]+36,Q[1]]],grey,"#d4dce9")+ln([Q[0]-74,Q[1]],[R[0]+30,Q[1]],grey,3);
  if(id==="C13")opt.back=({A,B,C})=>rect(B[0],A[1]-23,36,B[1]-A[1]+23,"#d1dbed",grey,0)+ln([C[0]-52,C[1]],[B[0]+55,B[1]],grey)+Array.from({length:9},(_,k)=>{let [x,y]=mid(A,C,(k+1)/10);return ln([x-7,y-4],[x+7,y+4],grey,3)}).join("");
  const data=Object.fromEntries(Object.entries(p).map(([s,[x,y]])=>[s,[x*cs(rot)-y*sn(rot),x*sn(rot)+y*cs(rot)]]));
  const q=board22(id,({C11:"Measure the stone",C13:"The ladder and the wall",A37:"Divide two fractional lengths"})[id]||"Read the sides from "+ang,data,tri+v,given,opt);
  q.trig(tri,ang,fn,n,d,bare?"Find the small square. The longest side lies directly across from it.":id==="A6"?"Use the two perpendicular legs. The third length is not needed for tangent.":"Find the square at "+r+". Look from "+v+" to decide which side is opposite.",{short:id==="A37"});
  more.forEach((expr,k)=>q.solve(expr,expr.includes("^{-1}")?"Use the inverse function in degree mode to find the angle.":id==="A37"?k?"Multiply by the reciprocal. Cancel common factors.":"The fraction bar divides the two lengths.":expr.includes("≈")&&!expr.includes("sin")&&!expr.includes("cos")&&id==="C11"?"Round the height to three significant figures.":String(n)==="x"||id==="C11"?"Multiply both sides by "+d+" to isolate the unknown length.":"Divide the top and bottom by the same factor."));
  return q.finish();
 });
}


function compound22(id){
 let q,T,S,M;
 const start=(...args)=>{q=board22(id,...args);T=q.trig;S=q.solve;M=q.mark};
 const cm="§,§mathrm{cm}",m="§,§mathrm{m}",mc=l=>"§quad§text{("+l+")}";
 const inv="Use the inverse function in degree mode. Round only the final answer.";
 switch(id){
 case "A38":
  start("Look from both ends",{B:[0,0],C:[28,0],A:[28,-21]},"ABCA",{AB:35,BC:28});
  T("ACB","φ","sin",28,35);S("sin$A=4/5","Divide both numbers by 7.");
  M("[AC]^2=35^2-28^2=441","The missing leg is opposite θ. Subtract the squares to find its length.","AC AB BC","","ACB");
  M("[AC]=21"+cm,"Take the positive square root of 441.","AC");
  T("BCA","θ","sin",21,35,"Move to B. AC is now opposite. AB is still the hypotenuse.");
  S("sin$A=3/5","Divide both numbers by 7.");
  M("sinθ+sinφ=3/5+4/5=7/5","The two fractions have the same denominator.","AC BC","ABC:θ BAC:φ","ACB");break;
 case "A46":
  start("Use the height twice",{Q:[0,0],S:[9*cs(40),0],R:[9*cs(40)+9*sn(40)/tan(60),0],P:[9*cs(40),-9*sn(40)]},"QPRQ PS",{PQ:9});
  T("QSP","40°","sin","PS",9);S("PS=9sin$A≈5.79"+cm,"Multiply by 9. Save the exact expression for the next part.");
  T("RSP","60°","sin","PS","PR","The height PS faces both 40° and 60°. Move to R.");
  S("PR=§frac{9sin40°}{sin$A}≈6.68"+cm,"Multiply by PR and divide by sin 60°.");break;
 case "A49":
  start("Compare two sight lines",{A:[0,-16],B:[0,0],C:[Math.sqrt(68),0],D:[16/tan(23),0]},"ABD ACD DA",{AB:16,AC:18,AD:"x"});
  T("CBA","θ","sin",16,18);S("θ=sin^{-1}(16/18)≈62.7°",inv);
  T("DBA","23°","sin",16,"x","Move from C to D. The opposite side stays 16 cm, but the hypotenuse is longer.");
  S("x=§frac{$N}{sin$A}≈40.9","Multiply by x, then divide by sin 23°.");break;
 case "A51":{
  const h=16*tan(40);
  start("Join the vertical lengths",{P:[0,0],Q:[16,0],T:[16,-h],S:[16,-h-4],R:[25,-h-4]},"PQTSRQ PT",{PQ:16,ST:4,SR:9});
  T("PQT","40°","tan","QT",16);S("QT=16tan$A≈13.4","Multiply the 16 cm run by the tangent.");
  M("SQ=[QT]+{!4!}","Add the short top section to the height you just found.","QT ST");
  T("RSQ","∠QRS","tan","SQ",9,"At R use the full opposite side SQ, including the extra 4 cm.");
  S("tan$A=§frac{16tan40°+4}{$D}","Substitute the full height without rounding.");
  S("∠QRS≈62.7°",inv);break}
 case "A53":{
  const h=15*sn(27);
  start("From half the height to the full angle",{B:[0,0],D:[0,-h],A:[0,-2*h],C:[15*cs(27),0]},"ABCA DC",{BD:"x",DC:15,AC:19},{back:({B,D,A})=>[mid(B,D),mid(D,A)].map(([x,y])=>ln([x-6,y],[x+6,y])).join("")});
  T("CBD","27°","sin","x",15);S("x=15sin$A≈6.81","BD is the lower half of AB.");
  M("[AB]=2BD=30sin27°","The tick marks give AD = DB. Double the height.","AB");
  T("CBA","∠ACB","sin","AB",19,"Use the full height in the outer triangle. Its hypotenuse is 19 cm.");
  S("∠ACB=sin^{-1}(§frac{30sin27°}{19})≈45.7931°","Find the whole angle before removing the lower part.");
  M("~θ~=∠ACB-27°≈18.8°","The small wedge between CA and CD is what remains.","","ACD:θ","ACD");break}
 case "A56":{
  const w=Math.sqrt(57),a=[0,-8],d=[w,0];
  start("Project onto the slope",{A:a,B:[0,0],C:[w-4,0],D:d,E:mid(d,a,4*w/121)},"ABDA CE",{AB:8,AD:11,CD:4});
  T("ABD","∠BAD","cos",8,11);S("∠BAD=cos^{-1}(8/11)≈43.3°",inv);
  M("~∠D~=90°-∠BAD≈46.6582°","The two acute angles in ABD add to 90°. Use the unrounded value.","","ADB","ABD");
  T("DEC","∠D","cos","ED",4,"In the smaller triangle the right angle is at E. CD is its hypotenuse.");
  S("ED=4cos$A","Project CD onto the sloping side.");
  M("[AE]=11-{!ED!}≈8.25"+cm,"Subtract the short section ED from AD.","AE ED");break}
 case "A59":{
  start("Does the bisector halve the side?",{A:[0,-14/tan(26)],B:[0,-14*tan(32)],C:[0,0],D:[14,0]},"ACDA BD",{CD:14});
  M("∠ADC=90°-26°=64°","First find the full angle at D.","","ADC:64°","ACD");
  M("∠ADB=∠BDC=64°÷2=32°","BD halves the angle at D.","","ADB BDC:32°");
  T("DCB","32°","tan","BC",14);S("BC=14tan$A≈8.75"+cm,"Use the small right triangle for BC.");
  T("ACD","26°","tan",14,"AC","Look from A in the full triangle to find the whole height.");
  S("AC=§frac{14}{tan$A}","AC is below the fraction bar. Divide 14 by the tangent.");
  M("[AB]=AC-{!BC!}≈19.96"+cm,"Remove the lower section from AC.","AB BC");
  M("[AB]≠{!BC!}§quad§text{B is not the midpoint}","Equal angles at D do not make the two vertical lengths equal.","AB BC");break}
 case "A61":{
  const w=5*cs(30);
  start("Drop an outside altitude",{A:[w,-2.5],B:[0,0],C:[w-2.5/tan(70),0],D:[w,0]},"ABCA CD AD",{AB:5},{dash:["CD","AD"],build:{CD:0,AD:0}});
  T("BDA","30°","sin","AD",5,"Extend BC to D and drop AD at right angles to the extension.");
  S("AD=5sin$A=2.5"+cm,"This height also works for triangle ABC.");
  T("BDA","30°","cos","BD",5,"The horizontal projection of BA is BD. Now use cosine.");
  S("BD=5cos$A","Keep this exact length for the subtraction.");
  M("~∠ACD~=180°-110°=70°","Adjacent angles on a straight line add to 180°.","","ACD:70°");
  T("CDA","70°","tan",2.5,"CD");S("CD=§frac{2.5}{tan$A}","Find the part outside the original base.");
  M("BC=[BD]-{!CD!}≈3.4"+cm,"Take the extension away. Keep the full value for area.","BD CD");
  M("A=1/2×[BC]×{!AD!}≈4.3"+cm+"^2","Use the original base with its perpendicular height.","BC AD","","ABC");break}


 case "B1":{
  const w=9*tan(42);
  start("One diagonal, two different roles",{P:[0,-9],Q:[0,0],R:[w,0],S:[w+15*cs(42),-15*sn(42)]},"PQRSP PR",{PQ:9,PR:"x",RS:15},{fixedAngles:[["QPR","42°"],["RSP","θ"]],note:"First find PR in △PQR. Then use the same length in △PRS to find θ.",pos:{P:[-14,-17],S:[17,-11],Q:[-16,15],R:[0,21]}});
  T("PQR","42°","cos",9,"x","Start in △PQR. The square at Q tells us that PR is the hypotenuse.",{why:"PQ is the leg touching 42°. PR faces the right angle. Adjacent over hypotenuse gives cosine.",sub:"At 42°, PQ is the adjacent leg. Put 9 above the bar and x below it."});
  S("$D cos$A=$N","Multiply both sides by x. The denominator cancels.");
  S("$D=§frac{$N}{cos$A}≈12.1","Divide by cos 42°. Keep the full value of x for the next triangle.");
  T("SRP","θ","tan","x",15,"Switch to △PRS. Its right angle is at R. From S, the same PR is now opposite θ.",{why:"PR faces θ. RS is the leg touching θ. Opposite over adjacent gives tangent.",sub:"PR is still x. RS is the adjacent leg, so divide x by 15."});
  S("tan$A=§frac{9}{[15]cos42°}","Replace x with the exact length from the first triangle.");
  S("$A=tan^{-1}§left(§frac{9}{[15]cos42°}§right)≈38.9°","Inverse tangent turns this ratio back into an angle.");break}
 case "B4":
  start("Share the vertical height",{P:[0,-19*sn(31)],Q:[0,0],R:[9,0],S:[19*cs(31),0]},"PQSP PR",{QR:9,PS:19});
  T("SQP","31°","sin","PQ",19,"Look from S along the whole base. The side opposite 31° is PQ.");
  S("PQ=19sin$A","Multiply by the long hypotenuse.");
  T("RQP","θ","tan","PQ",9,"Now stand at R. Keep PQ and use only the 9 cm run.");
  S("tan$A=§frac{19sin31°}{9}","Substitute the height from the first triangle.");S("θ≈47.4°",inv);break;
 case "B12":
  start("Carry the altitude across",{A:[0,0],B:[6,0],C:[10,0],D:[6,-5]},"ACDA DB",{AB:"ℓ"},{names:{BD:"DB",CD:"DC"}});
  T("ABD","α","tan","DB","ℓ");S("DB=ℓtan$A","The left base is ℓ. Multiply it by tan α.");
  T("CBD","β","sin","DB","DC","Move to C. The same height is opposite β.");
  S("DC=§frac{ℓtanα}{sin$A}"+mc("B"),"Use DB from the first triangle and divide by sin β.");break;
 case "B13":{
  const D=[10,0];
  start("Eliminate the common side",{A:[0,-6],B:[0,0],C:[7.5,Math.sqrt(18.75)],D},"ABCDA BD");
  T("DCB","y","sin","BC","BD","Start at D in the lower triangle. Its right angle is at C.");
  S("BC=BD sin$A","Multiply by BD to write BC in terms of the shared side.");
  T("ABD","x","tan","BD","AB","From A, BD is opposite and AB is adjacent.");
  S("AB=§frac{BD}{tan$A}","Isolate AB by dividing by tan x.");
  M("§frac{[BC]}{{!AB!}}=§frac{BD sin y}{§frac{BD}{tan x}}","Substitute both lengths. Each contains the same factor BD.","BC AB");
  M("§frac{BC}{AB}=tan x sin y"+mc("A"),"Cancel BD. Dividing by the reciprocal multiplies by tan x.","BD");break}
 case "B14":
  start("Join two projections",{P:[0,0],Q:[6,5],S:[6,0],R:[10,0]},"PQRP QS");
  T("QSP","θ","sin","PS","PQ");S("PS=PQ sin$A","Project the left slope onto PS.");
  T("RSQ","φ","cos","RS","QR");S("RS=QR cos$A","Project the right slope onto RS.");
  M("PR=[PS]+{!RS!}","S lies between P and R. Join the two pieces.","PS RS");
  M("PR=[PQ sinθ]+{!QR cosφ!}"+mc("C"),"Replace both pieces by their projections.","PS RS");break;
 case "B15":
  start("Use equal sides of the square",{P:[0,0],Q:[0,6],R:[6,6],S:[6,0],T:[1.7,6],U:[6,3.5]},"PQRSP PT PU");
  T("TQP","θ","sin","PQ","PT");S("PT=§frac{PQ}{sin$A}","Solve for the left hypotenuse.");
  T("PSU","φ","tan","SU","PS");S("SU=PS tan$A","Use the side of the square as the adjacent leg.");
  M("[PS]={!PQ!}","Both are sides of the same square.","PS PQ");
  M("§frac{SU}{PT}=§frac{PS tanφ}{§frac{PQ}{sinθ}}","Put the two expressions into the requested fraction.","SU PT");
  M("§frac{SU}{PT}=sinθ tanφ"+mc("A"),"Cancel the equal side lengths. Divide by the reciprocal.","PS PQ");break;
 case "B16":
  start("Project both slopes onto AD",{A:[0,0],B:[0,6],C:[5,4.4],D:[8,0],E:[0,4.4],F:[5,0]},"ABCDA EC CF",{},{build:{EC:0,CF:0},corners:["BAD"]});
  M("[CE]⊥AB,§quad{!CF!}⊥AD","Construct the two perpendiculars through C.","CE CF");
  T("BEC","θ","sin","EC","BC");S("EC=BC sin$A","EC is the horizontal part of BC.");
  M("[AF]={!EC!}","Opposite sides of rectangle AECF have equal length.","AF EC","","AECF");
  T("DFC","φ","cos","FD","CD");S("FD=CD cos$A","FD is the horizontal part of CD.");
  M("AD=[AF]+{!FD!}","Join the horizontal lengths.","AF FD");
  M("AD=[BC sinθ]+{!CD cosφ!}"+mc("C"),"Replace AF with EC and insert both projections.","AF FD");break;
 case "B18":
  start("Test the three statements",{P:[0,0],Q:[10,0],R:[10,-4],S:[10,-10],T:[7,-10]},"PQRP QS ST TQ",{},{names:{QS:"QS"}});
  T("PQR","θ","cos","PQ","PR","Test I. Find PQ using the lower triangle.");
  S("PQ=PR cos$A","Multiply by PR.");
  T("TSQ","φ","sin","QS","QT","In the upper triangle QS is opposite φ.");S("QS=QT sin$A","Multiply by QT.");
  M("PR cosθ=[PQ]={!QS!}=QT sinφ","I holds because PQ = QS is given.","PQ QS");
  T("PQR","θ","sin","QR","PR","For II, look for the vertical leg QR.");S("QR=PR sin$A","Multiply by PR.");
  T("TSQ","φ","cos","ST","QT","The adjacent leg at T is ST.");S("ST=QT cos$A","II would require QR = ST. No such equality is given.");
  T("PQR","θ","tan","QR","PQ","For III, compare the perpendicular legs at Q.");
  T("TSQ","φ","tan","QS","ST","Write the second tangent from T.");
  M("tanθ tanφ=§frac{QR}{[PQ]}×§frac{{!QS!}}{ST}","Cancel the equal factors PQ and QS.","PQ QS");
  M("tanθ tanφ=§frac{QR}{ST}"+mc("B"),"Only statements I and III must be true.","QR ST");break;
 case "B19":
  start("Use the two equal runs",{P:[0,-5],Q:[0,0],T:[3,0],U:[6,0],R:[9,0],S:[9,-3]},"PQRSP PU ST",{},{back:P=>["QT","TU","UR"].map(e=>{const [x,y]=mid(P[e[0]],P[e[1]]);return ln([x,y-6],[x,y+6])}).join("")});
  T("PQU","θ","sin","QU","PU","For I, project PU onto the base.");S("QU=PU sin$A","QU spans two thirds of QR.");
  T("TRS","φ","cos","RT","ST","Look from T to find the other two thirds.");S("RT=ST cos$A","RT also spans two thirds of QR.");
  M("PU sinθ=QU=RT=ST cosφ","I holds. Both horizontal runs cover two equal intervals.","QU RT");
  T("PQU","θ","tan","QU","PQ","For II, use tangent in the left triangle.");S("QU=PQ tan$A","Multiply by PQ.");
  T("TRS","φ","tan","RS","RT","For the right triangle, RT is the adjacent leg.");S("RT=§frac{RS}{tan$A}","Divide by tan φ.");
  M("PQ tanθ=§frac{RS}{tanφ}","Use QU = RT again.","QU RT");
  M("PQ tanφ=§frac{RS}{tanθ}","Multiply by tan φ, then divide by tan θ. II holds.","PQ RS");
  M("PU cosθ=[PQ],§quad ST sinφ={!RS!}","III compares the vertical sides. They need not be equal.","PQ RS","","","I and II only");
  M("§text{I and II only}"+mc("A"),"The equal thirds constrain the horizontal runs only.","QU RT");break;
 case "B23":{
  const h=42*sn(34),w=Math.sqrt(26**2-h*h);
  start("Split the unknown base",{A:[-w,0],B:[0,h],C:[42*cs(34),0],D:[0,0]},"ABCA BD",{AB:26,BC:42},{build:{BD:0},corners:["ADB"]});
  M("[BD]⊥AC","Drop a perpendicular from B to AC.","BD");
  T("CDB","34°","cos","DC",42);S("DC=42cos$A","Find the longer part of the base.");
  T("CDB","34°","sin","DB",42,"Keep the same angle and hypotenuse. Find the height this time.");S("DB=42sin$A","Use this height in the left triangle.");
  M("AD=√{26^2-{!DB!}^2}≈11.1536"+cm,"Use Pythagoras with hypotenuse 26.","AB DB","","ADB");
  M("AC=[AD]+{!DC!}≈46.0"+cm,"Add the two parts of the base and round to three significant figures.","AD DC");break}
 case "B26":{
  const w=5*sn(64),h=5*cs(64);
  start("Subtract the triangle from the sector",{A:[-w,-h],B:[w,-h],D:[0,-h],O:[0,0]},"AOBA OD",{OA:5,OB:5},{height:146,dy:49,build:{OD:0},corners:["BDO"],back:({O,A},state,i,f)=>sector(...O,dist22(A,O),-154,-26,sky,adj)+group(poly([A,O,[500-A[0],A[1]]],night,white),i>=13?ease((i+f-13)*1.6):0)});
  M("[OD]⊥AB","Drop the radius line perpendicular to chord AB.","OD");
  M("△AOD≅△BOD§quad§text{RHS}","Equal radii and a shared leg give two congruent right triangles.","OA OB","","ADO BDO");
  M("∠AOD=128°÷2=64°","The perpendicular bisects the central angle.","","AOD:64° DOB","ADO");
  T("ODA","64°","sin","AD",5);S("AD=5sin$A","Half the chord is opposite 64°.");
  T("ODA","64°","cos","OD",5,"Now take the adjacent leg to get the height.");S("OD=5cos$A","The height and half-chord give the whole triangle area.");
  M("A_{AOB}=1/2×2[AD]×{!OD!}","The full base is twice AD.","AD OD","","AOB");
  M("A_{AOB}=25sin64°cos64°≈9.85"+cm+"^2","Multiply the two projections.","AD OD","","AOB");
  M("A=§frac{128}{360}π(5^2)-A_{AOB}","Remove triangle AOB. The curved cap remains.","AB");
  M("A≈18.1"+cm+"^2","Round the segment area to three significant figures.","AB");break}
 case "B29":{
  const x=14*sn(65),h=19-14*cs(65);
  start("Transfer the horizontal level",{P:[0,-19],Q:[0,0],R:[x+Math.sqrt(225-h*h),0],S:[x,-h],T:[0,-h],U:[x,0]},"PQRSP ST SU",{PS:14,PQ:19,RS:15},{build:{ST:0,SU:0},corners:["PQR"]});
  M("[ST]⊥PQ,§quad{!SU!}⊥QR","Complete rectangle TQUS with a horizontal and a vertical.","ST SU");
  T("PTS","65°","cos","PT",14);S("PT=14cos$A","This is the vertical drop from P to T.");
  M("[SU]=TQ=19-{!PT!}","Subtract PT, then transfer the remaining height across the rectangle.","SU PT","","TQUS");
  T("RUS","θ","sin","SU",15);S("sin$A=§frac{19-14cos65°}{15}","Insert the exact vertical height.");S("θ≈60.7°",inv);break}
 case "B33":{
  const p={A:[0,0],C:[1,0],D:[1,tan(20)],B:[1,tan(40)]};
  start("Compare bases with a shared height",Object.fromEntries(Object.entries(p).map(([k,[x,y]])=>[k,[x*cs(16)+y*sn(16),y*cs(16)-x*sn(16)]])),"ACBA AD");
  T("ACD","20°","tan","CD","AC");S("CD=AC tan$A","Use the smaller angle for the short base.");
  M("~∠CAB~=20°+20°=40°","The whole angle consists of two 20° wedges.","","CAD:20° DAB:20°");
  T("ACB","40°","tan","BC","AC");S("BC=AC tan$A","Use the entire angle to find BC.");
  M("§frac{A_{ABD}}{A_{ADC}}=§frac{[BD]}{{!CD!}}","Both heights equal AC. Only the two bases differ.","BD CD","","ABD");
  M("§frac{BC-CD}{CD}=§frac{tan40°-tan20°}{tan20°}","Replace BD by BC minus CD and cancel AC.","BC CD");
  M("A_{ABD}:A_{ADC}≈1.31:1","Express the result as n to 1.","BD CD");break}
 case "B34":{
  const h=8*sn(60);
  start("Find both parallel sides",{A:[4,-h],B:[0,0],C:[8,0],D:[20,0],E:[8,-h],F:[4,0]},"BAEDB AC EC AF",{AB:8},{build:{AF:0},corners:["AFC"]});
  M("[AF]⊥BC","Drop the height of the equilateral triangle.","AF");
  M("△ABF≅△ACF§quad§text{RHS}","Both right triangles share AF and have equal hypotenuses.","AB AC","","ABF ACF");
  M("AE=FC=BF=8÷2=4"+cm,"F bisects BC. FC and AE are opposite sides of a rectangle.","FC AE","","AFCE");
  T("BFA","60°","sin","AF",8,"Each angle of the equilateral triangle is 60°.");
  S("EC=AF=8sin$A","Carry this height across to EC.");
  T("DCE","30°","tan","EC","CD","Find the last horizontal run from the angle at D.");
  S("CD=§frac{8sin60°}{tan$A}=12","Divide the height by tan 30°.");
  M("A=1/2([4]+{!8+12!})×EC","Average the parallel sides, then multiply by the height.","AE BD EC","","BAED");
  M("A≈83.1"+cm+"^2","Use the exact height before rounding.","AE BD EC","","BAED");break}
 case "B38":{
  start("Use the crossing of the diagonals",{A:[0,0],E:[0,3],C:[0,4],D:[1,3],B:[1,4],H:[.75,3],K:[1,8/3]},"ACBD AB CK ED",{},{height:244,corners:["AEH","BDH"],pos:{H:[-17,-14],D:[19,6],K:[19,-7],E:[-16,0]},back:(P,s,i,f,fit)=>[[0,0],[0,1],[0,2],[0,3],[-1,1],[1,1]].map(a=>rect(...fit(a),61,61,white,grey,0)).join("")});
  M("∠AEH=∠BDH=90°","The corners of the squares give two right angles.","","","AEH BDH");
  M("∠AHE=∠BHD","The two lines cross at H. Vertically opposite angles are equal.","","AHE BHD");
  M("∠EAH=∠DBH","AE and DB are parallel. These are alternate angles.","","EAH DBH");
  M("△AEH§sim△BDH§quad§text{AAA}","Match A with B, E with D and H with H.","AE BD","","AEH BDH");
  M("§frac{EH}{HD}=§frac{[AE]}{{!BD!}}=§frac{3x}{x}=3","Count three square sides on the left and one on the right.","AE BD");
  M("EH:HD=3:1","Divide ED into four equal parts. EH gets three and HD gets one.","EH HD");
  T("CEH","∠ECH","tan","EH","EC");S("tan$A=3/4","EH is three quarters of a square side. EC is one whole side.");S("∠ECH≈36.9°",inv);
  T("BDH","∠DBH","tan","HD","DB");S("tan$A=1/4","HD is one quarter of DB.");S("∠DBH≈14.0°",inv);break}


 case "C15":{
  const h=4.2*cs(46),x=4.2*sn(46);
  start("Find the roof level",{A:[0,0],B:[x,h],C:[0,h],D:[0,6]},"AD AB BC",{AB:4.2,AD:6},{dx:-68,dash:["AB","BC"],pos:{B:[15,-17]},back:({B:[x,y],D:[u,v]})=>rect(x,y,168,v-y-11,"#ffbd63",night,12)+[10,63,116].map(o=>rect(x+o,y+10,42,36,white,night,5)).join("")+[32,133].map(o=>dot(x+o,v-11,12)).join("")+ln([u-35,v],[x+172,v],grey)});
  T("ACB","46°","cos","AC",4.2,"Draw a horizontal from the roof to C. The angle is measured from the vertical post.");
  S("AC=4.2cos$A"+m,"This gives the drop to the roof, not the height of the bus.");
  M("h=6-[AC]≈3.08"+m,"Subtract the drop from the 6 m post. CD is the roof height.","AC CD");break}
 case "C17":case "C18":case "C27":{
  const met=id==="C18",sw=id==="C27",l=met?9:sw?1.8:30,sign=met?-1:1;
  const turn=sw?65:Math.acos((l-(met?1:7))/l)/deg;
  const [v,h,b,r]=met?"BDCA":sw?"OSQP":"RSQP",pos=t=>[l*sn(t)*(sw?1:-1),sign*l*cs(t)];
  const B=pos(turn),p={[v]:[0,0],[r]:pos(0),[b]:B,[h]:[0,B[1]]};
  const unit=sw?m:cm;
  start(met?"Follow the metronome tip":sw?"Measure the swing":"Follow the pendulum",p,v+r+" "+v+b+" "+h+b+(sw?" PQ":""),{[v+b]:l,...(!sw?{[h+r]:met?1:7}:{})},
   {labelAfter:{[key22(h+r)]:1},dash:[h+b],build:{[v+b]:.78,[h+b]:1,...(sw?{PQ:5}:{})},reveal:{[b]:1,[h]:1},cornerAfter:{[v+h+b]:1,...(sw?{PSQ:5}:{})},back:(P,state,i,f,fit,quiz)=>{
    const z=quiz!=null?1:ease(i+f),u=P[v],w=fit(pos(turn*z));
    return arc(...u,dist22(u,P[r]),sign*90,sign*90+turn*z*(sw?-1:sign),grey,2)+ln(u,w,night,4)+dot(...w,8,hyp)+dot(...P[r],6,white,grey,2);
   }});
  M(v+r+"="+v+b+"="+l+unit,"Watch the tip sweep an arc. The distance from the pivot stays fixed.","","","","Fixed length  ·  "+l+(sw?" m":" cm"));
  if(!sw)M("["+v+h+"]="+l+"-"+(met?"1=8":"7=23")+cm,"Draw the horizontal from the moving tip. Subtract the vertical change from the full length.",v+h+" "+h+r);
  T(v+h+b,sw?"65°":"θ","cos",sw?"OS":met?8:23,l,"The vertical projection touches the angle. The moving arm is the hypotenuse.");
  if(!sw){S(met?"θ=cos^{-1}(8/9)≈27°":"θ=cos^{-1}(23/30)≈39.9°",inv);break}
  S("OS=1.8cos65°","Project the chain onto the starting vertical.");
  M("PS=1.8-[OS]≈1.04"+m,"The vertical rise is the part of OP left below S.","OS PS");
  M("[OP]={!OQ!}","Join the two positions. The two equal chain lengths make an isosceles triangle.","OP OQ","","OPQ");
  M("∠OPQ=§frac{180°-65°}{2}=57.5°","Subtract the angle at O and share the rest equally.","","OPQ:57.5° OQP","OPQ");
  T("PSQ","57.5°","cos","PS","PQ","Now look from P. PQ faces the right angle at S.");
  S("PQ=§frac{1.8-1.8cos65°}{cos57.5°}≈1.93"+m,"Use the exact rise from the first part.");break}
 case "C20":{
  const w=35/tan(40),h=w*tan(41);
  start("Isolate the lightning conductor",{S:[0,0],R:[w,0],Q:[w,-35],P:[w,-h]},"SRP SQ SP",{RQ:35},{dx:-30,width:307,pos:{Q:[21,14],P:[0,-23]},back:({Q:[x,y],R:[u,v]})=>rect(x,y,79,v-y,"#dce6f6",grey,0)+Array.from({length:18},(_,i)=>rect(x+12+i%3*21,y+29+Math.floor(i/3)*27,11,16,white,grey,1)).join("")});
  T("SRQ","40°","tan",35,"SR","Sight the roof at Q. Ignore the conductor above it for now.");
  S("SR=§frac{35}{tan40°}≈41.7"+m,"Save the exact horizontal distance.");
  T("SRP","41°","tan","PR","SR","Raise the line of sight by just 1°. The distance SR stays fixed.");
  S("PR=§frac{35tan41°}{tan40°}"+m,"Multiply the same run by tan 41°.");
  M("PQ=[PR]-{!35!}≈1.26"+m,"The tiny part above the roof is the difference in heights.","PR QR","","","Conductor  ·  1.26 m");break}
 case "C22":{
  const a=Math.asin(sn(35)+.1)/deg,tip=d=>[10*cs(d),-10*sn(d)],B=tip(35),D=tip(a);
  start("Raise the balloon by one metre",{A:[0,0],B,C:[B[0],0],D,E:[D[0],0]},"AC AB BC AD DE",{},{height:183,dy:19,build:{AD:3.6,DE:3.6},reveal:{D:4,E:4},cornerAfter:{ADE:4},pos:{D:[-20,-4],B:[18,9],E:[-12,20],C:[12,20]},back:(P,state,i,f,fit,quiz)=>{
   const z=quiz!=null&&i>3?1:ease(i+f-3),q=fit(tip(35+(a-35)*z));
   return ln([38,P.A[1]],[461,P.A[1]],grey)+ellipse(q[0],q[1]-20,16,20,red,"#ffc386")+ln(P.A,q,night);
  }});
  T("ACB","35°","sin","BC",10,"The taut rope is the hypotenuse. Drop a vertical from B.");
  S("BC=10sin35°≈5.74"+m,"Keep the exact height before raising the balloon.");
  M("h=10sin35°+1","The rope stays 10 m long. Its upper end rises by 1 m and moves towards A.","","","","Same rope  ·  higher balloon");
  T("AED","θ","sin","h",10,"D is the new position. Its vertical height DE is h.");
  S("sinθ=§frac{10sin35°+1}{10}","Replace h with the new height.");S("θ≈42.3°",inv);break}
 case "C25":{
  const w=20*cs(30),x=w+20;
  start("Resolve the two slopes",{A:[0,-24],E:[0,-14],F:[0,0],B:[w,-14],G:[w,0],C:[x,-14],H:[x,0],D:[x+14,0]},"ABCDFA EB BG CH AD",{AB:20,BC:20,HD:14},{dash:["EB","BG","CH","AD"],back:P=>poly([P.A,P.B,P.C,P.D,P.F],"none","#e0e8f4",0),build:{AD:14},corners:["BGH"]});
  T("BEA","30°","sin","AE",20);S("AE=20sin30°=10"+m,"Find the vertical drop along the first slope.");
  T("DHC","45°","tan","CH",14);S("CH=14tan45°=14"+m,"The rise equals the run at 45°.");
  M("AF=[AE]+{!CH!}=24"+m,"The flat section adds no height.","AE CH");
  T("BEA","30°","cos","EB",20,"Now project the first slope horizontally.");S("EB=20cos30°"+m,"This equals the horizontal distance FG.");
  M("FD=20cos30°+20+14≈51.32"+m,"Join the three horizontal runs.","FG GH HD");
  T("DFA","θ","tan",24,"FD","Join D to A. Use the complete height and the full ground distance.");S("θ≈25.1°",inv);break}
 case "C28":{
  const corner=[65*cs(42),-65*sn(42)],Q=[-30*sn(42),-30*cs(42)],P=Q.map((v,j)=>v+corner[j]);
  start("Project the box diagonal",{R:[0,0],S:corner,Q,P,T:[P[0],0],U:[corner[0]+6,0]},"RSPQR RU PR PT",{RS:65,SP:30},{dash:["PR","PT"],build:{PT:0,PR:1},hide:"U",corners:["RQP"]});
  M("[PT]⊥RT","Project P onto the ground. The bottom edge makes 42° with the ground.","PT","SRU:42°");
  M("PR=√{30^2+65^2}=√{5125}"+cm,"Draw the diagonal and use Pythagoras inside the rectangle.","PS SR","","RSP");
  T("RSP","∠PRS","tan",30,65,"Use the angle between the diagonal and the long edge.");S("∠PRS≈24.7751°","Take inverse tangent and keep the full angle.");
  M("∠PRT=∠PRS+42°≈66.7751°","Add the tilt of the box to the angle inside the box.","","PRS SRU:42°");
  T("RTP","∠PRT","sin","PT","PR","PT is opposite the full angle. PR is now the hypotenuse.");
  S("PT=√{5125}sin$A≈65.8"+cm,"Multiply the diagonal length by the sine of the full angle.");break}
 case "C29":
  start("Cut the 50 cm splint",{A:[0,0],B:[1,0],C:[1,-Math.sqrt(3)]},"ABCA",{AB:"a"});
  M("[AB]=a"+cm,"Call the shortest piece a. The three lengths must total 50 cm.","AB","BAC:60° ACB:30°");
  T("ABC","60°","cos","a","AC");S("AC=§frac{a}{cos60°}=2a","The hypotenuse is twice the short leg.");
  T("ABC","60°","tan","BC","a","Use the same angle. Now find the remaining leg.");S("BC=a tan60°","Multiply the short leg by tan 60°.");
  M("[a]+{!a tan60°!}+2a=50","Lay the three pieces end to end.","AB BC AC");
  M("a=§frac{50}{3+tan60°}≈10.6"+cm,"Collect the three multiples of a and divide.","AB");
  M("BC≈18.3"+cm+",§quad AC≈21.1"+cm,"Substitute the unrounded value of a. Check the three lengths total 50 cm.","BC AC");break;
 default:return;
 }
 return [q.finish()];
}


function projection22(id,eq){
 const asin=v=>Math.asin(v)/deg,acos=v=>Math.acos(v)/deg,atan=v=>Math.atan(v)/deg;
 const sets={
 A7:[["sin",70]],A11:[["cos",81]],A15:[["tan",72]],A16:[["sin",55]],
 A19:[["sin",asin(.9)]],A24:[["tan",atan(11/5)]],A25:[["sin",asin(Math.sqrt(7)/3)]],
 A28:[["sin",asin(6*cs(84))],["cos",acos(4*sn(12))]],
 A40:[["sin",22,75],["sin",11]],A44:[["cos",77,23,acos(5*cs(77)-cs(23))],["cos",38,52,acos(Math.sqrt(3)/2/cs(38)-cs(52))]],
 C1:[["sin",30],["cos",60,80,89],["tan",45,80,atan(100)]],
 C3:[["sin",9,37,81],["cos",84,56,12],["tan",13,49,78]],
 C7:[["tan",31,56],["cos",45]],C8:[["sin",20,40,70]],C10:[["cos",45],["tan",60],["cos",45,50,55,60]]
 };
 return sets[id]?.map(([fn,...angles],j)=>{
  const [num,den]=rules22[fn], [name,nc]=roles22[num],[base,dc]=roles22[den];
  const fun={sin:sn,cos:cs,tan}[fn],goal=angles.at(-1);
  const inverse=["A19","A24","A25","A28"].includes(id),vertical=fn!=="cos";
  const title=({sin:"Watch the height",cos:"Watch the horizontal length",tan:"Watch the rise per unit run"})[fn];
  const note="Keep the "+base+" at 1. As the angle grows, the "+name+(vertical?" length grows.":" length shrinks.");
  const rows=[],cues=[],values=[],time=[];
  function push(expr,cue,v=values.at(-1)||30,ms=2100){
   rows.push(toTex(expr));cues.push(cue);values.push(v);time.push(ms);
  }
  const F=field22;
  push(fn+F(refInk,"θ")+"="+frac22(F(nc,"§text{"+name+"}"),F(dc,"§text{"+base+"}")),"Start with a right triangle. Fix the "+base+" at one unit and trace the "+name+" side.",30);
  if(inverse){
   const target={A19:"sinθ=0.9",A24:"tanθ=11/5",A25:"3sinθ=√7",A28:j?"cosθ=4sin12°":"sinθ=6cos84°"}[id];
   push(target,"Find the ratio first. Then turn the ray until its "+name+" length matches.");
   if(id==="A25")push("sinθ=§frac{√7}{3}","Divide both sides by 3.");
   if(id==="A28")push(fn+"θ≈"+fun(goal).toFixed(5),"Evaluate the right side in degree mode. Keep the full calculator value.");
  }
  for(const [k,v] of angles.entries()){
   if(id==="A44"&&k===2)push(eq[j*2],"Use both measurements to calculate the cosine of the unknown angle.");
   const precise=inverse||id==="A44"&&k===2;
   const val=+v.toFixed(3),r=+fun(v).toFixed(5);
   const formula=precise?"θ="+fn+"^{-1}("+ (id==="A25"?"§frac{√7}{3}":id==="A24"?"11/5":r)+")":fn+F(refInk,val+"°")+"≈"+F(nc,r);
   push(precise?formula.replace("θ=",id==="A44"||id==="A28"?"θ≈":"θ="):formula,precise?"Use inverse "+fn+" in degree mode to recover the angle.":id==="C1"&&j===1?"The horizontal leg shrinks towards zero. It stays positive for every acute angle.":id==="C1"&&j===2?"Keep the run at 1. As the ray approaches vertical, the rise has no upper limit.":(k?"Turn the ray again. ":"")+"At "+val+"°, the "+name+" length is about "+r+".",v,2300);
  }
  const end=(expr,cue)=>push(expr,cue);
  if(id==="C1"){
   end(["sin30°=1/2","0°<θ<90°⇒cosθ>0","θ=tan^{-1}(100)≈89.427°"][j],["One example is enough. Half a unit is possible.","A horizontal length of zero requires 90°. That is not an acute angle.","The run can be 1 and the rise 100. This angle is still less than 90°."][j]);
   end(eq[j],"Check the claim against the measured triangle.");
  }else if(id==="C3")end(eq[j],"Read the three measured values in increasing order.");
  else if(id==="C7"){
   if(!j){end("tan56°-tan31°>0","The larger angle gives a larger rise at the same run.");end("§text{Incorrect}","The question claims the difference is negative.")}
   else{end("sin45°=cos45°<1","The equal legs are both shorter than the hypotenuse.");end("cos45°+sin45°<2§quad§text{Correct}","Each term is less than 1.");}
  }else if(id==="C8"){
   end("0<sinα<1","The opposite leg is positive and shorter than the hypotenuse for every acute angle.");
   end("0<sin^2α<1","Squaring a positive fraction below 1 keeps it below 1.");
   end("1-sin^2α>0§quad§text{Disagree}","Subtracting less than one from one leaves a positive result.");
  }else if(id==="C10"){
   if(j===0)end("cosθ=§frac{1}{√2}⇒θ=45°","The horizontal projection matches the given cosine.");
   if(j===1)end("tanφ=√3⇒φ=60°","A rise of √3 for a unit run gives 60°.");
   if(j===2){
    end("cosα<cos45°⇒α>45°","Cosine decreases as the angle increases.");
    end("tanα<tan60°⇒α<60°","Tangent increases as the angle increases. Stop before 60°.");
    push("45°<α<60°","Keep the angle inside the shaded interval.",50);
    push("α=50°§quad§text{or}§quad55°","Both examples lie strictly between the two limits.",55);
   }
  }else{
   const finalIndex=({A28:2*j+1,A40:j,A44:2*j+1})[id]??eq.length-1;
   if(id==="A11")end("7/5×cos81°","Multiply the measured horizontal length by seven fifths.");
   if(id==="A15")end("5÷(3×tan72°)","Multiply the rise by 3 before dividing 5 by the product.");
   if(id==="A16")end("sin55°+2","Add two whole units to the height.");
   if(id==="A40")end(j?"8+2sin11°":"§frac{4-sin22°}{sin75°}",j?"Double the height and add eight.":"Subtract the first height from four, then divide by the second height.");
   const out=eq[finalIndex].replace(/^\\text\{\([ab]\)\}\\quad\s*/,"");
   end((out.startsWith("\\approx")?"θ":"")+out,"Round only the final result to the accuracy requested.");
  }
  function draw(i,f,x){
   const a=x??mix(values[i-1]??24,values[i],ease(f*1.32)),t=ease((i+f)*2.2);
   const rise=fn==="tan"?tan(a):sn(a),run=fn==="tan"?1:cs(a);
   const k=fn==="tan"?Math.min(215,205/rise):207;
   const A=[114,250],B=[114+k*run,250],C=[B[0],250-k*rise],E={o:[B,C],a:[A,B],h:[A,C]};
   let g=arc(...A,207,0,-90,"#b8c7e2",2)+ln(A,[417,250],grey,2)+ln(A,[114,29],grey,2);
   if(id==="C10"&&j===2)g+=sector(...A,206,-60,-45,"#f7cede",opp);
   g+=poly([A,B,C],night,"#e3ebfc",2.4);
   for(const [e,c] of [[den,dc],[num,nc]])g+=ln(...E[e],c,6,t);
   g+=square22(A,B,C,night,Math.min(15,dist22(A,B)*.48,dist22(B,C)*.48))+wedge22(B,A,C,34,1);
   g+=label22([65,244],(+a.toFixed(3))+"°",refInk,18,refInk);
   const length=+fun(a).toFixed(5);
   if(!(id==="C7"&&j===1&&i>=2&&x==null))g+=label22(vertical?[B[0]+54,(B[1]+C[1])/2]:[Math.max(154,mid(A,B)[0]),275],length,nc,19,nc);
   g+=label22(den==="a"?[Math.max(128,mid(A,B)[0]),275]:[mid(A,C)[0]-18,mid(A,C)[1]-16],"1",dc,20,dc);
   if(id==="C7"&&j===1&&x==null){
    const z=ease(i+f-2);
    g+=group(ln(B,C,opp,6,z)+txt(322,176,"sin 45°",opp,17)+txt(186,276,"cos 45°",adj,17),z);
   }
   if(id==="C8"&&x==null){
    const z=ease(i+f-4);
    g+=group(rect(371,68,106,106,"#edf3ff",adj,0)+rect(371,174-106*rise,106*rise,106*rise,"#fad2de",opp,0)+txt(424,46,"Area = 1",adj,16)+txt(416,123,"sin² α",opp,17)+txt(424,195,"Remainder",adj,16)+txt(424,218,+(1-rise**2).toFixed(4),adj,17),z);
   }
   if(run*k<28||rise*k<15){
    const z=Math.max(ease((28-run*k)/14),ease((15-rise*k)/12));
    g+=group(rect(307,89,156,129,white,"#ced9ed",12)+txt(385,110,"Corner detail",night,16)+ln([335,190],[430,190],fn==="tan"?dc:nc,5)+ln([430,190],[430,132],fn==="tan"?nc:night,5)+square22([335,190],[430,190],[430,132],night,17),z);
   }
   if(x==null&&angles.length>1){
    angles.forEach((v,r)=>{
     const pos=(r+.5)*500/angles.length,idx=values.indexOf(v,1);
     g+=group(txt(pos,314,(+v.toFixed(2))+"°",refInk,17)+txt(pos,342,+fun(v).toFixed(4),nc,19),ease((i+f-idx-.36)*2));
    });
   }else g+=marker(128,329,name+" = "+length,nc)+marker(377,329,base+" = 1",dc);
   return g;
  }
  return {id,title,note,eq:rows,cues,time,draw,tab:id==="C10"?["(a) θ","(a) φ","(b)"][j]:null,
   game:{type:"dial",min:.1,max:89.999,step:.001,target:goal,prompt:"Adjust the angle until "+fn+" is about "+(+fun(goal).toFixed(4))+".",unit:"°",draw:x=>draw(0,1,x)}};
 });
}
function chapter22(id,eq){
 const key=id.slice(2);
 return basic22(key)||compound22(key)||projection22(key,eq);
}


// Students build the ratio directly on the same diagram as the film.
function practice22(root,id,eq){
 const items=chapter22(id,eq);
 root.innerHTML='<style>'+labCSS+'.mlab .history .katex span{padding:0;background:none;color:inherit;font:inherit}.mlab .saved22{font-size:19px;color:#17334f}.mlab .saved22 .katex{font-size:1.05em}.mlab .choices button.act{color:#fff}</style><div class="mlab"></div>';
 const lab=root.querySelector(".mlab"),math=s=>window.katex.renderToString(s,{throwOnError:false});
 let part=0,k=0,levels=[],m;
 function init(j){
  m=selectPart(items,j);part=j;k=0;
  levels=m.trials.flatMap((t,round)=>{
   const edges=Object.values(t.edge);
   const name=e=>m.nm(e)||String(e===t.nu.edge?t.nu.value:e===t.de.edge?t.de.value:"Unlabelled side");
   const options=edges.map(e=>[e,name(e)]).sort((a,b)=>a[1].localeCompare(b[1]));
   return [t.nu,t.de,null].map((side,phase)=>({t,round,phase,side,options:side?options:["sin","cos","tan"].map(x=>[x,x]),target:side?side.edge:t.fn}));
  });
  draw();
 }
 function draw(message="",motion=false){

  const end=k===levels.length,{t,round,phase,side,options}=levels[Math.min(k,levels.length-1)];
  const origin=t.ang+(m.bare||t.ang.startsWith("∠")?"":" at "+t.tri[0]);
  const prompt=end?"All ratios built":side?"From "+origin+", select the "+side.role+" side.":"Which ratio uses these two sides in this order?";
  const log=m.trials.slice(0,Math.floor(k/3)).map(u=>'<div>'+math(u.equation)+'</div>').join("");
  const ratio=phase&&!end?frac22(field22(t.nu.color,t.nu.value),phase===1?"?":field22(t.de.color,t.de.value)):"";
  lab.innerHTML='<div class="mtop"><strong>'+m.title+'</strong>'+(m.parts||[]).map((v,i)=>button("tab"+i,v,part===i?"act":"")).join("")+'</div><div class="mwrap"><div class="board"></div><div class="work"><div class="badge">TRIANGLE '+(round+1)+' OF '+m.trials.length+'</div><div class="saved22">'+log+(ratio?math(ratio):"")+'</div><div class="problem">'+prompt+'</div><div class="choices">'+(end?(part+1<items.length?button("tab"+(part+1),"Next part","act"):""):options.map(([key,label])=>button("side"+key,label.includes("/")?math(toTex(label)):label)).join(""))+'</div><div class="info" aria-live="polite"></div></div></div><div class="controls">'+button("undo","Undo")+button("restart","Start again")+(!end?button("help","Hint"):"")+'</div>';
  lab.querySelector('[data-m="undo"]').disabled=!k;
  lab.querySelector(".info").textContent=message||(end?"Replay the animation to use these ratios.":side?"Tap a side in the shaded triangle or choose its label.":"Read the coloured lengths from top to bottom.");
  const art=m.draw(t.step,1,end?2:phase);
  const targets=side&&!end?options.map(([s])=>group(ln(m.P[s[0]],m.P[s[1]],"transparent",27),1,'data-hit="'+s+'"')).join(""):"";
  const board=lab.querySelector(".board");board.innerHTML=svg(art+targets);
  if(motion)board.animate([{opacity:.4},{opacity:1}],{duration:340});
 }
 lab.onclick=e=>{
  const b=e.target.closest("[data-m],[data-hit]");if(!b)return;
  const cmd=b.dataset.m||"side"+b.dataset.hit;
  if(cmd.startsWith("tab"))return init(+cmd.slice(3));
  if(cmd==="restart")return init(part);
  if(cmd==="undo"){if(k){k--;draw()}return}
  if(k===levels.length)return;
  const {target,side,t,options}=levels[k],val=cmd.slice(4),v=t.tri;
  const hint=side?({adjacent:"Choose the leg joining the reference angle to the square.",opposite:"Look for the only side that does not touch the reference angle.",hypotenuse:"Look across from the right-angle square."})[side.role]:"Sine uses opposite over hypotenuse. Cosine uses adjacent over hypotenuse. Tangent uses opposite over adjacent.";
  if(cmd==="help")return draw(hint);
  if(val!==target){
   const role=Object.keys(t.edge).find(k=>t.edge[k]===val);
   const explain=role?"That is the "+roles22[role][0]+" side. ":val+" uses "+roles22[rules22[val][0]][0]+" over "+roles22[rules22[val][1]][0]+". ";
   return draw(explain+hint);
  }
  k++;
  draw(side?"Correct. You found the "+side.role+" side.":t.reason,true);
 };
 init(0);
}

function dialLesson(title,note,rows,cues,paint,value,unit,prompt,min=0,max=90,step=1,format=x=>String(+x.toFixed(2))){
 const target=+value.toFixed(3);
 const game={type:"dial",min,max,step,target,prompt,unit,format,draw:x=>paint(rows.length-1,1,x)};
 return lesson(title,note,rows,cues,paint,game);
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
 if(id.startsWith("22"))return chapter22(id,eq);
 if(id.startsWith("23C"))return solids(id,eq);
 if(/^23A(7|23|32|34)$/.test(id))return motion(id,eq);
 return circleLab(id,eq)||[regions(id,eq)];
}
export function makeLesson(id,eq,j=0){
 const m=selectPart(scenes(id,eq),j);
 if(id.startsWith("22"))return screen22(m);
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
 if(id.startsWith("22") && !projection22(id.slice(2),eq))return practice22(root,id,eq);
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
