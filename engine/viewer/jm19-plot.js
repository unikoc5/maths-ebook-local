// Coordinate lessons share the equations and exact intersections from the workbook.
const samples = {
  "19A2":[[-2,2,6,10]], "19A6":[[-2,0,2]], "19A7":[[0,-1,2]],
  "19A8":[[4,-1,2]], "19A11":[[-7,-4,-1]], "19A14":[[3,-3,0]], "19A17":[[-3,0,2]],
  "19B1":[[-2,0,4],[0,1,3]], "19B6":[[-2,4,7],[-3,-1,3]],
  "19B8":[[1,4,6],[-7,-2,3],[-3,-1,1]], "19B9":[[-4,1,6],[-7,0,7]],
  "19B12":[[-2,0,2],[-2,0,2]], "19B13":[[-6,-3,0],[0,2,3]]
};
const inks = ["#bd4b0c","#345ac0","#9145ab"];
const ease = t => { t = Math.min(1, Math.max(0,t)); return t*t*(3-2*t); };
const clean = n => +n.toFixed(8);
export function num(n) {
  if (Number.isInteger(clean(n))) return String(clean(n));
  for (let d=2; d<=100; d++) {
    if (Math.abs(Math.round(n*d)-n*d)<1e-7) return (n<0?"-":"")+"@"+Math.round(Math.abs(n)*d)+"/"+d+"@";
  }
  return String(clean(n));
}
const coeff = n => n===1?"":n===-1?"-":String(n);
const plus = n => n>0?"+":"";
const pair = ([x,y]) => `\\left(${num(x)},\\,${num(y)}\\right)`;
const times = (n,x) => coeff(n)+"("+num(x)+")";
function makeLine([a,b,c],xs,names,center) {
  const [u,v]=names, calc=x=>(c-a*x)/b;
  if (!xs) {
    // Prefer integer points on both sides of the crossing for the modelling exercises.
    const stride=Math.max(1,Math.round(Math.max(...center.map(Math.abs))/6/Math.abs(b)))*Math.abs(b);
    let x=Math.round(center[0]);
    for(let j=0;j<Math.abs(b);j++) if(Number.isInteger(calc(x+j))) {x+=j;break;}
    xs=[x-stride,x+stride,x+2*stride];
  }
  const s=Math.sign(b), d=Math.abs(b), k=-s*a, h=s*c;
  const rhs=t=> h===0?coeff(k)+t:k>0?coeff(k)+t+plus(h)+h:h+coeff(k)+t;
  const divide=t=>d===1?t:"@"+t+"/"+d+"@";
  const eq=coeff(a)+u+plus(b)+coeff(b)+v+"="+c;
  const rule=v+"="+divide(rhs(u));
  const working=x=>v+"="+divide(rhs("("+x+")"))+(d>1?"="+divide(String(h+k*x)):"");
  return {eq,rule,working,calc,a,b,c,isolated:coeff(b)+v+"="+c+plus(-a)+coeff(-a)+u,points:xs.map(x=>[x,calc(x)])};
}
export function buildPlot(m,math) {
  const id=m.id, hits=m.motion.P, names=/^19C(14|15|26)$/.test(id)?"ab":"xy";
  const lines=Array.from({length:m.v.length/3},(_,i)=>makeLine(m.v.slice(3*i,3*i+3),samples[id]?.[i],names,hits[0]||[0,0]));
  const warm=id==="19A2"?[1,2,3].map(x=>[x,lines[0].calc(x)]):[];
  const steps=[];
  const add=(kind,i,j=0)=>steps.push({kind,i,j});
  const proof=(i,start,end)=>{for(let j=start;j<end;j++)add("proof",i,j);};
  if(id==="19A17"||id==="19B13")proof(-1,0,id==="19A17"?5:3);
  lines.forEach((l,i)=>{
    add("rule",i);
    warm.forEach((_,j)=>add("warm",i,j));
    warm.forEach((_,j)=>add("sample",i,j));
    if(warm.length)add("preview",i);
    l.points.forEach((_,j)=>add("fill",i,j));
    l.points.forEach((_,j)=>add("plot",i,j));
    add(warm.length?"confirm":"extend",i);
  });
  const last=lines.length-1;
  hits.forEach((_,j)=>{add("hit",last,j);add("check",last,j);});
  if(id==="19A7"||id==="19A8"){
    const count=id==="19A7"?7:5;
    for(let j=0;j<count;j++)add("point",last,j);
  }
  if(["19A11","19A14","19B13"].includes(id))proof(last,id==="19B13"?3:0,m.eq.length);
  const display=t=>math("\\displaystyle "+t);
  return {id,lines,hits,warm,names,math:display,steps,eq:m.eq,grid:makeGrid([...lines.flatMap(l=>l.points),...warm,...hits,[0,0]],names)};
}

function makeGrid(points,names) {
  const range=k=>{const z=points.map(p=>p[k]);return [Math.min(...z),Math.max(...z)];};
  const [x0,x1]=range(0),[y0,y1]=range(1);
  const span=Math.max(x1-x0,y1-y0,4);
  const step=[1,2,5,10,20,50,100,200,500,1000].find(n=>span<=n*11);
  const size=Math.ceil(span/step)+2;
  const start=(lo,hi)=>Math.floor(((hi+lo)/step-size)/2)*step;
  const left=start(x0,x1),bottom=start(y0,y1),right=left+size*step,top=bottom+size*step;
  const scale=366/(step*size);
  const X=x=>52+(x-left)*scale,Y=y=>23+(top-y)*scale;
  let grid="",labels="";
  for(let i=0;i<=size;i++){
    const x=left+i*step,y=bottom+i*step;
    grid+=`<path d="M${X(x)} 23v366 M52 ${Y(y)}h366"/>`;
    if (step<100||i%2===0) labels+=`<text x="${X(x)}" y="411">${x}</text><text x="44" y="${Y(y)+5}" text-anchor="end">${y}</text>`;
  }
  let minor="";
  if(step===2||points.some(q=>q.some(n=>!Number.isInteger(n)))){
    const parts=step===2?4:2;
    for(let j=1;j<size*parts;j++)if(j%parts)
      minor+=["M",X(left+j*step/parts)," 23v366 M52 ",Y(bottom+j*step/parts),"h366"].join("");
  }
  const bg=`<rect x="52" y="23" width="366" height="366" fill="#fff"/>
    <path d="${minor}" stroke="#e5eef2" stroke-width=".75"/>
    <g stroke="#cddfe6">${grid}</g>
    <path d="M52 ${Y(0)}H424 M${X(0)} 389V17" stroke="#26445b" stroke-width="1.9"/>
    <path d="M426 ${Y(0)}l-8 -4v8z M${X(0)} 15l-4 8h8z" fill="#26445b"/>
    <g text-anchor="middle" fill="#304e64" font-size="15">${labels}
    <g font-size="19" font-weight="700"><text x="437" y="${Y(0)+6}">${names[0]}</text><text x="${X(0)+16}" y="18">${names[1]}</text></g></g>`;
  return {left,right,top,bottom,X,Y,bg};
}
const lerp=(a,b,t)=>a+(b-a)*t;
// Read the given point and the graph at the same abscissa. The test point
// stays in place while a separate guide travels to the calculated height.
function pointOverlay(p,j,t) {
  const {X,Y}=p.grid, seven=p.id==="19A7";
  const [x,y]=seven?[2,0]:[4,3], target=p.lines[0].calc(x);
  const ink=inks[0], orange="#b44310";
  const phase=(n,start=0,len=1)=>j<n?0:j>n?1:ease((t-start)/len);
  const tag=(u,v,label,color,alpha,left=false,dy=0)=>{
    const w=label.length*8.5+18;
    const px=X(u)+(left?-w-13:13),py=Y(v)-13+dy;
    return `<g opacity="${alpha}" transform="translate(${px} ${py+(1-alpha)*5})">
      <rect width="${w}" height="26" rx="6" fill="white" stroke="${color}"/>
      <text x="${w/2}" y="18" text-anchor="middle" font-size="16" font-weight="650" fill="${color}">${label}</text></g>`;
  };
  const ring=(u,v,k)=>`<circle cx="${X(u)}" cy="${Y(v)}" r="${12*k}" stroke="${ink}" stroke-width="2" fill="none" opacity="${k}"/>`;
  let out="";
  if(seven){
    out+=tag(0,2,"A (0, 2)",ink,phase(0,.35,.4),true);
    out+=tag(-1,-2,"B (−1, −2)",ink,phase(2,.35,.4),true);
  }else{
    out+=ring(-1,-8,phase(3,.18,.5))+tag(-1,-8,"B (−1, −8)",ink,phase(3,.48,.42),true);
  }
  const n=seven?3:0, travel=phase(n,.08,seven?.55:.32), rise=phase(n,.4,.3);
  const cx=X(x*travel),cy=Y(y*rise);
  const up=phase(n+1,.08,.6),end=Y(lerp(y,target,up));
  out+=`<g opacity="${phase(n,0,.14)}">
    <path d="M${X(0)} ${Y(0)} H${cx} V${cy}" fill="none" stroke="${orange}" stroke-width="2.5" opacity="${1-phase(n,.68,.3)}"/>
    <path d="M${X(x)} ${Y(y)}V${end}" fill="none" stroke="${orange}" stroke-width="2.4" stroke-dasharray="5 4" opacity="${phase(n+1,0,.1)}"/>
    <circle cx="${X(x)}" cy="${end}" r="4" fill="${orange}" opacity="${up>0?1-phase(n+1,.65,.15):0}"/>
    <circle cx="${cx}" cy="${cy}" r="6.5" fill="${orange}" stroke="white" stroke-width="2.2"/>
    </g>`;
  out+=tag(x,y,seven?"C (2, 0)":"A (4, 3)",orange,phase(n,.69,.29),false,seven?19:0);
  out+=ring(x,target,phase(n+1,.59,.29))+tag(x,target,`(${x}, ${target})`,ink,phase(n+1,.66,.3));
  if(seven)out+=tag(x,5,"10 units",orange,phase(5,.12,.42));
  return out;
}

function pointNotes(p,j,stage) {
  const {math,eq}=p;
  const line=t=>formula(math(t));
  const answer=t=>`<div class="j19-answer">${t}</div>`;
  if(p.id==="19A8"){
    let html=cap("Test each point")+line(eq[0])+line("A(4,3)");
    if(j>=1)html+=line("y=3(4)-5=7")+line(eq[1]);
    if(j>=2)html+=answer(math(eq[2])+" &mdash; The line is 4 units above A.");
    if(j>=3)html+=line("B(-1,-8)")+line(eq[3]);
    if(j>=4)html+=answer(math(eq[4])+" &mdash; B lies on the line.");
    return html;
  }
  let html=cap("Read A and B from the line")+line(eq[0])+line(eq[1]);
  if(j>=1)html+=line(eq[2]);
  if(j>=2)html+=line(eq[3]);
  if(j<3)return html+"<p>"+(j===0?"A lies on the vertical axis. Read its height.":j===1?"At B, the height is −2. Which x gives this height?":"Read one unit left of the origin for B.")+"</p>";
  html+=cap("Test C at the same x")+`<div class="j19-given">${math("C(2,0)")}</div>`;
  if(j===3)return html+"<p>Move 2 units right from the origin. Stay on the x-axis.</p>";
  html+=line("y=4(2)+2"+(j>4||stage>0?"=10":""));
  if(j===4)return html+"<p>From C, trace straight up to the line.</p>";
  html+=line("10-0=10");
  if(j===5)return html+"<p>The line is 10 units above C.</p>";
  return html+answer(math("C\\notin\\ell")+" &mdash; "+math("(2,0)")+" is not a solution.");
}

export function graph(p,counts,drawn,marked,moving,progress,samplesShown=0,pointStep=0) {
  const {left,right,top,bottom,X,Y,bg}=p.grid;
  let rays="",marks="",guides="";
  function locate([x,y],color,t) {
    const a=lerp(X(0),X(x),ease(t*3)),b=lerp(Y(0),Y(y),ease(t*3-1));
    guides=`<g fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="5 4">
      <path d="M${a} ${Y(0)}V${b}H${lerp(a,X(0),ease(t*4-2.6))}"/></g>
      <circle cx="${a}" cy="${b}" r="4" fill="${color}" opacity="${1-ease(t*4-2.6)}"/>`;
  }
  p.lines.forEach((l,i)=>{
    const color=inks[l.inkIndex??i];
    const preview=samplesShown>0&&samplesShown===p.warm.length&&["preview","fill","plot"].includes(moving);
    if(i<drawn||preview){
      const ends=(preview?p.warm:l.points).map(q=>q[0]),edge=y=>(l.c-l.b*y)/l.a;
      const low=Math.max(left,Math.min(edge(top),edge(bottom))),high=Math.min(right,Math.max(edge(top),edge(bottom)));
      const t=moving==="preview"||moving==="extend"&&i===drawn-1?progress:1;
      const mid=(Math.min(...ends)+Math.max(...ends))/2;
      const end=(x,v)=>lerp(lerp(mid,x,ease(t*2.3)),v,ease((t-.44)*2.1));
      const x=end(Math.min(...ends),low),z=end(Math.max(...ends),high);
      rays+=`<path stroke="${color}" stroke-width="3.3" ${i&&p.hits.length===0?'stroke-dasharray="8 6"':""} d="M${X(x)} ${Y(l.calc(x))}L${X(z)} ${Y(l.calc(z))}"/>`;
    }
    const extra=p.warm.slice(0,samplesShown).filter(a=>!l.points.slice(0,counts[i]).some(b=>b[0]===a[0]));
    [...l.points.slice(0,counts[i]),...extra].forEach(([x,y],j)=>{
      const active=moving==="sample"&&j===samplesShown-1||moving==="plot"&&i===drawn&&j===counts[i]-1;
      if(active)locate([x,y],color,progress);
      const r=active?ease(progress*4-2.65):1;
      const d="M-6 -6L6 6M-6 6L6 -6";
      marks+=`<g transform="translate(${X(x)} ${Y(y)}) scale(${r})" stroke-linecap="round">
        <path d="${d}" stroke="white" stroke-width="6"/><path d="${d}" stroke="${color}" stroke-width="3.3"/></g>`;
    });
  });
  p.hits.slice(0,marked).forEach(([x,y],j)=>{
    const t=moving==="hit"&&j===marked-1?progress:1;
    if(j===marked-1)locate([x,y],"#bc5208",t);
    marks+=`<g transform="translate(${X(x)} ${Y(y)}) scale(${ease(t*4-2.5)})"><circle r="12" fill="#fff4dd" stroke="#bc5208" stroke-width="2"/><circle r="5" fill="#bc5208"/></g>`;
  });
  if(moving==="point")marks+=pointOverlay(p,pointStep,progress);
  return `<svg viewBox="0 0 450 425" role="img" aria-label="Coordinate plane with ${drawn} completed lines and ${marked} marked intersections">${bg}${rays}<g class="j19-guides">${guides}</g>${marks}</svg>`;
}

function table(p,pts,count,focus=-1) {
  const row=k=>`<tr><th>${p.math(p.names[k])}</th>${pts.map((q,j)=>
    `<td class="${j===focus?"hot":""}">${k===0||j<count?p.math(num(q[k])):j===focus?"?":"·"}</td>`).join("")}</tr>`;
  return `<table aria-label="Table of values"><tbody>${row(0)}${row(1)}</tbody></table>`;
}
const cap=t=>`<div class="j19-cap">${t}</div>`;
const formula=t=>`<div class="j19-formula">${t}</div>`;
function checkHit(p,j) {
  const q=p.hits[j];
  const lines=p.lines.filter(l=>Math.abs(l.calc(q[0])-q[1])<1e-6);
  const shown=p.id==="19B9"?"(x,y)\\approx(1.8,1.5)":pair(q);
  const check=lines.map(l=>formula(p.math(times(l.a,q[0])+plus(l.b)+times(l.b,q[1])+"="+l.c))).join("");
  return cap("Check both equations")+check+`<div class="j19-answer">${p.math(shown)} ${p.id==="19B9"?"(1 d.p.)":""}</div>`;
}
function lessonNotes(p,s,stage) {
  const {i,j,kind}=s,{math,warm,lines}=p, l=lines[i];
  if(kind==="point")return pointNotes(p,j,stage);
  if(kind==="proof"){
    const start=i<0?0:p.id==="19B13"?3:0;
    return cap(i<0?"Find the missing constant":"Apply it to the question")+p.eq.slice(start,j+1).map(t=>formula(math(t))).join("");
  }
  let html=lines.slice(0,i).map((a,k)=>`<div class="j19-key" style="color:${inks[k]}">${math(a.eq)}</div>`).join("");
  const packet=kind==="rule"&&warm.length||kind==="warm"||kind==="sample"||kind==="preview", pts=packet?warm:l.points;
  const reveal=kind==="fill"||kind==="warm";
  const show=reveal||kind==="plot"||kind==="sample";
  const title=({rule:"Make y the subject",warm:"Try three values of x",sample:"Plot the sample points",fill:"Complete the table",plot:"Plot each ordered pair",preview:"Join the crosses and extend",confirm:"Check the workbook points",extend:"Join the crosses and extend",hit:"Read the intersection",check:"Verify the solution"})[kind];
  html+=cap((lines.length>1&&!["hit","check"].includes(kind)?`Line ${i+1} of ${lines.length} · `:"")+title);
  if(kind==="rule"){
    html+=formula(math(l.eq));
    if(stage>=1)html+=formula(math(l.isolated));
    if(stage===2&&l.b!==1)html+=formula(math(l.rule));
    const cue=stage===0?"Start with the equation of the line.":stage===1?
      "Move the x term by performing the same operation on both sides.":
      (l.b===1?"Use this rule":"Divide both sides by "+math(String(l.b)))+" to find "+math("y")+" for each "+math("x")+".";
    return html+"<p>"+cue+"</p>"+table(p,pts,0);
  }
  html+=`<div class="j19-rule">${math(l.eq)}<span>→</span>${math(l.rule)}</div>`;
  if(kind==="hit"||kind==="check"){
    const q=p.hits[j];
    if(kind==="hit"&&stage===0)return html+"<p>Follow the guides to the place where the two lines cross.</p>";
    const both=lines.map((a,k)=>Math.abs(a.calc(q[0])-q[1])<1e-6?k+1:0).filter(Boolean).join(" and ");
    html+=`<p>Lines ${both} meet here. The point satisfies both equations, so it is their solution.</p>`;
    if(p.id==="19B9"&&kind==="hit")return html+formula(math(String.raw`(x,y)\approx(1.8,1.5)`))+"<p>Read both coordinates to one decimal place.</p>";
    html+=p.hits.slice(0,j+1).map((h,k)=>`<div class="j19-key" style="color:#a44b09">${math("P"+(lines.length>2?"_{"+(k+1)+"}":"")+"="+pair(h))}</div>`).join("");
    return html+(kind==="check"?checkHit(p,j):"");
  }
  if(warm.length&&!packet&&kind!=="rule")html+=`<div class="j19-samples">Practice ${warm.map(q=>math(pair(q))).join(" &nbsp; ")}</div>`;
  html+=table(p,pts,reveal?j+(stage===2):kind==="rule"?0:pts.length,show?j:-1);
  if(reveal){
    const [x,y]=pts[j];
    return html+`<p>Substitute ${math("x="+x)}${warm.length&&!packet?" from the workbook":""}.</p>`+
      formula(math(l.working(x).split("=").slice(0,stage===0?2:3).join("=")))+
      (stage===2?`<div class="j19-answer">${math("y="+num(y)+"\\quad\\Rightarrow\\quad "+pair(pts[j]))}</div>`:"");
  }
  if(show){
    const [x,y]=pts[j],move=(n,pos,neg)=>n===0?"stay in place":"move "+math(num(Math.abs(n)))+" "+(n>0?pos:neg);
    return html+formula(math(pair(pts[j])))+`<p>From the origin, ${move(x,"right","left")}. Then ${move(y,"up","down")}. Mark a cross.</p>`;
  }
  if(kind==="confirm")return html+"<p>All four workbook points lie on the same line as the three practice points.</p>";
  return html+`<p>Draw a straight line through the points. Extend both ends. Every point on this line satisfies ${math(l.eq)}.</p>`;
}

// Match whole typeset rows between frames. The player clock, including pause,
// speed and replay, drives every reveal and the movement of existing rows.
function changeNotes(root,html,motion,points) {
  const notes=root.lastElementChild;
  root.finishNotes?.();
  const old=[...notes.children].map(el=>({el,rect:el.getBoundingClientRect()}));
  const transitions=[];
  const add=(el,from,to,at=0,len=.17)=>{
    const a=el.animate([from,to],{duration:1000,fill:"both"});
    a.pause();
    transitions.push({a,at,len});
  };
  root.classList.toggle("j19-points",points);
  notes.innerHTML=html;
  notes.scrollTop=notes.scrollHeight;
  if(!motion)return;
  let count=0;
  for(const el of notes.children){
    const isTable=el.tagName==="TABLE";
    const k=old.findIndex(({el:before})=>isTable?
      before.tagName==="TABLE"&&before.rows[0].textContent===el.rows[0].textContent:
      before.outerHTML===el.outerHTML);
    if(k<0){
      const formula=el.matches(".j19-formula,.j19-answer,.j19-given");
      const from={opacity:0,transform:"translateY(9px)"};
      const to={opacity:1,transform:"translateY(0)"};
      if(formula){from.clipPath="inset(0 97% 0 0)";to.clipPath="inset(0 0% 0 0)";}
      add(el,from,to,.052+.024*count++,formula ? .19 : .14);
      continue;
    }
    const {el:before,rect}=old.splice(k,1)[0];
    const delta=rect.top-el.getBoundingClientRect().top;
    if(Math.abs(delta)>.5)add(el,{transform:`translateY(${delta}px)`},{transform:"translateY(0)"});
    if(isTable){
      const cells=before.querySelectorAll("td");
      el.querySelectorAll("td").forEach((cell,n)=>{
        const prior=cells[n];
        if(!prior)return;
        if(prior.className!==cell.className){
          const tint=e=>e.classList.contains("hot")?"#fff2cd":"#ffffff";
          add(cell,{backgroundColor:tint(prior)},{backgroundColor:tint(cell)});
        }
        if(prior.innerHTML!==cell.innerHTML){
          const value=document.createElement("span");
          value.style.display="inline-block";
          value.append(...cell.childNodes);
          cell.append(value);
          add(value,{opacity:0,transform:"translateY(-9px)"},{opacity:1,transform:"translateY(0)"},.045,.18);
        }
      });
    }
  }
  const box=notes.getBoundingClientRect();
  const ghosts=[];
  for(const {el,rect} of old){
    if(rect.bottom<box.top||rect.top>box.bottom)continue;
    el.setAttribute("aria-hidden","true");
    Object.assign(el.style,{position:"absolute",pointerEvents:"none",boxSizing:"border-box",margin:0,
      top:rect.top-box.top+notes.scrollTop+"px",left:rect.left-box.left+"px",width:rect.width+"px"});
    notes.appendChild(el);
    ghosts.push(el);
    add(el,{opacity:1},{opacity:0},0,.067);
  }
  root.finishNotes=()=>{
    for(const {a} of transitions)a.cancel();
    ghosts.forEach(el=>el.remove());
    root.finishNotes=root.advanceNotes=null;
  };
  root.advanceNotes=t=>{
    if(t>=.34)return root.finishNotes();
    for(const {a,at,len} of transitions)a.currentTime=1000*ease((t-at)/len);
  };
}

export function drawLesson(root,p,index,t,jump=false) {
  const s=p.steps[index],{kind,i,j}=s;
  const finished=kind==="point"||kind==="hit"||kind==="check"||kind==="proof"&&i>=0;
  const drawn=finished?p.lines.length:Math.max(0,i+((kind==="extend"||kind==="confirm")));
  const counts=p.lines.map((l,k)=>k<drawn?l.points.length:k===i&&kind==="plot"?j+1:0);
  const marked=finished?(kind==="proof"?p.hits.length:j+1):0;
  const stages=["rule","warm","fill"].includes(kind)?[0,.35,.68]:
    kind==="point"&&p.id==="19A7"&&j===4?[0,.57]:
    kind==="hit"?[0,.56]:[0];
  const stage=stages.filter(a=>a<=t).length-1;
  const motion=!jump&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!root.firstChild)root.innerHTML='<div class="j19-plane"></div><div class="j19-notes"></div>';
  if(root.dataset.frame!==index+"-"+stage){
    root.dataset.frame=index+"-"+stage;
    root.style.setProperty("--ink",inks[Math.max(0,i)]);
    changeNotes(root,lessonNotes(p,s,stage),motion,kind==="point");
  }
  if(jump)root.finishNotes?.();
  root.advanceNotes?.(t-stages[stage]);
  const progress=kind==="point"?t:["preview","extend","hit","plot","sample"].includes(kind)?Math.min(1,t*1.2):1;
  const state=index+"-"+progress;
  const plane=root.firstElementChild;
  if(root.chartIndex!==index){
    root.oldGuide=motion&&root.chartIndex===index-1?plane.querySelector(".j19-guides")?.innerHTML:"";
    root.chartIndex=index;
  }
  if(root.dataset.chart!==state||root.oldGuide){
    root.dataset.chart=state;
    plane.innerHTML=graph(p,counts,drawn,marked,kind,progress,
      kind==="sample"?j+1:["preview","fill","plot","confirm"].includes(kind)?p.warm.length:0,j);
    if(jump||t>=.16)root.oldGuide="";
    if(root.oldGuide&&kind!=="check"){
      plane.firstChild.insertAdjacentHTML("beforeend",`<g opacity="${1-ease(t/.16)}">${root.oldGuide}</g>`);
    }
  }
}

function shuffled(items) {
  const a=[...new Set(items)];
  for(let k=a.length-1;k>0;k--){
    const j=Math.floor(Math.random()*(k+1));
    [a[j],a[k]]=[a[k],a[j]];
  }
  return a;
}

export function mountPlotGame(root,m,math,film) {
  const p=buildPlot(m,math),{lines,hits,names}=p;
  math=p.math;
  const wrap=document.createElement("div");
  wrap.className="s2s-root j19-game";
  wrap.innerHTML=`<div class="j19-bar"><strong>Plot by pairs</strong><button data-action="reset">Restart</button><button data-action="film">Watch solution</button></div>
    <div class="j19-plane"></div><div class="j19-play"></div><div class="j19-feedback" role="status"></div>`;
  root.replaceChildren(wrap);
  const plane=wrap.querySelector(".j19-plane"),play=wrap.querySelector(".j19-play"),msg=wrap.lastElementChild;
  let i=0,j=0,marked=0,answer,choices,explain,raf;
  const special=hits.length===0&&lines.length>1;
  const parallel=special&&lines[0].calc(0)!==lines[1].calc(0);
  const relation=parallel?"No solutions":"Infinitely many solutions";
  function options(correct,others,hint) {
    answer=correct;
    choices=shuffled([answer,...others]);
    explain=hint;
    return `<div class="j19-picks">${choices.map((v,n)=>`<button data-action="pick" data-n="${n}">${special&&i===lines.length?v:math(v)}</button>`).join("")}</div>`;
  }
  function render(move="",feedback="") {
    cancelAnimationFrame(raf);
    const color=inks[Math.min(i,lines.length-1)];
    wrap.style.setProperty("--ink",color);
    const counts=lines.map((l,k)=>k<i?l.points.length:k===i?j:0);
    const start=performance.now();
    function paint(now) {
      const t=move?Math.min(1,(now-start)/650):1;
      plane.innerHTML=graph(p,counts,i,marked,move,t);
      if(t<1&&wrap.isConnected)raf=requestAnimationFrame(paint);
    }
    paint(start);
    const keys=lines.slice(0,i).map((l,k)=>`<span style="color:${inks[k]}">${math(l.eq)}</span>`).join(" ");
    let html=keys?`<div class="j19-keys">${keys}</div>`:"";
    if (i<lines.length) {
      const l=lines[i],q=l.points[j];
      html+=cap(`Line ${i+1} of ${lines.length} · ${j} / ${l.points.length} points`)+
        `<div class="j19-rule">${math(l.eq)}<span>→</span>${math(l.rule)}</div>`+table(p,l.points,j,j);
      if(q){
        const [x,y]=q;
        const distractors=shuffled(l.points.filter(a=>a!==q).map(a=>num(a[1]))).slice(0,2);
        html+=`<p>Choose ${math(names[1])} when ${math(names[0]+"="+x)}. Each match plots a cross.</p>`+
          options(num(y),distractors,`Substitute ${math(names[0]+"="+x)} first. ${math(l.working(x).split("=").slice(0,2).join("="))}`);
      }else{
        html+=`<button class="s2s-live" data-action="draw">Draw the line through these crosses</button>`;
      }
    }else if(special&&!marked){
      html+="<p>How many points do the two lines share?</p>"+options(relation,["One solution",parallel?"Infinitely many solutions":"No solutions"],"Compare the two values at zero. The slopes are equal.");
    }else if(marked<hits.length){
      const q=hits[marked];
      const both=lines.map((l,k)=>Math.abs(l.calc(q[0])-q[1])<1e-6?k:-1).filter(k=>k>=0);
      const others=both.map(k=>pair(lines[k].points.find(a=>Math.abs(a[0]-q[0])>1e-6)));
      html+=`<p>Which point lies on both lines ${both[0]+1} and ${both[1]+1}?</p>`+
        options(pair(q),others,"Check the same pair in both equations. A point on just one line will not work.");
    }else{
      html+=`<div class="j19-answer">${special?relation:hits.length?hits.map(q=>math(pair(q))).join(" &nbsp; "):"Line complete"}</div>`;
      html+=special?`<p>${parallel?"The lines are parallel and never cross.":"Both equations describe the same line. Every point is shared."}</p>`:
        hits.length?`<p>Each crossing solves the corresponding pair of equations.</p>`:
        table(p,lines[0].points,lines[0].points.length)+"<p>Every cross satisfies the equation.</p>";
    }
    play.innerHTML=html;
    msg.innerHTML=feedback;
    msg.classList.remove("retry");
  }
  wrap.onclick=e=>{
    const b=e.target.closest("button");
    if(!b)return;
    switch(b.dataset.action) {
      case "reset":i=j=marked=0;render();break;
      case "film":cancelAnimationFrame(raf);film();break;
      case "draw":i++;j=0;render("extend");break;
      case "pick":
        if(choices[+b.dataset.n]!==answer){
          b.disabled=true;msg.classList.add("retry");msg.innerHTML=explain;return;
        }
        if(i<lines.length) {
          const q=lines[i].points[j++];
          render("plot","✓ Plotted "+math(pair(q)));
        }else{
          marked++;
          render("hit",special?"":"✓ Shared point "+math(answer));
        }
    }
  };
  render();
}
