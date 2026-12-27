// JM17A. A single transform generates the moving copy and the final diagram.
// A reflected copy turns over about the bisector of its two rays at the fixed vertex.
const ink="#153650",green="#00776b",blue="#305dc1",gold="#b84a12",purple="#7743ad";
const accents=[green,blue,gold,purple],rad=Math.PI/180;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const add=([x,y],[a,b])=>[x+a,y+b], sub=([x,y],[a,b])=>[x-a,y-b];
const scale=([x,y],k)=>[x*k,y*k],mix=(a,b,t)=>add(a,scale(sub(b,a),t));
const polar=(d,degrees)=>[d*Math.cos(degrees*rad),d*Math.sin(degrees*rad)];
const turn=([x,y],a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
const centre=p=>scale(p.reduce(add,[0,0]),1/p.length);
const xy=p=>p.map(n=>+n.toFixed(3)).join(",");
function shape(from,to,points,ratio,degrees,destination,pivot=centre(points),axis=null,lift=0){
  function copy(t){
    const at=add(mix(pivot,destination,t),[0,-4*t*(1-t)*lift]);
    return points.map(p=>{
      let v=sub(p,pivot);
      if(axis!==null){
        v=turn(v,-axis*rad);
        v=turn([v[0],v[1]*Math.cos(Math.PI*t)],axis*rad);
      }
      return add(at,scale(turn(v,degrees*rad*t),1+(ratio-1)*t));
    });
  }
  const target=copy(1);
  const pts=Object.fromEntries([...from].map((k,i)=>[k,points[i]]));
  [...to].forEach((k,i)=>{
    if(pts[k]&&Math.hypot(...sub(pts[k],target[i]))>.01)throw Error("Mismatched vertex "+k);
    pts[k]=target[i];
  });
  return {from,to,points,target,copy,pts};
}
function geometry(q,part){
  if(q===2){
    const [a,b,k,r]=[["ABC","XYZ",.77,-57],["DEF","BAC",1.22,126],["PQR","YZX",.86,176]][part];
    const p=part===1?[[40,234],[88,116],[188,234]]:[[35,251],[82,85],[218,251]];
    return shape(a,b,p,k,r,[357,169]);
  }
  if(q===6){
    const C=[177,42],k=Math.sin(45*rad)/Math.sin(62*rad);
    return shape("ABC","BDC",[add(C,polar(268,102)),add(C,polar(268*k,29)),C],k,0,C,C,65.5);
  }
  if(q===13){
    const C=[311,295],B=[116,295],D=add(C,polar(260,-76));
    return shape("ABCD","FECB",[add(B,sub(D,C)),B,C,D],.75,0,C,C,-128);
  }
  if(q===16){
    const B=[32,221],A=add(B,polar(266*Math.sin(18*rad)/Math.sin(122*rad),-40));
    return shape("ABC","PQR",[A,B,[298,221]],3/7,-76,[393,177]);
  }
  if(q===18){
    const P=[165,39],S=[60,294],T=[438,294];
    return shape("PQR","PST",[P,mix(P,S,1/3),mix(P,T,1/3)],3,0,P,P);
  }
  return shape("ABC","CDE",[[46,113],[46,293],[286,293]],.8,-90,[382,229],undefined,null,55);
}
const note={
  2:["Shrink and turn a copy of ABC to form XYZ.","Enlarge and turn DEF. The first vertex now lands on B.","Turn and shrink PQR. Read Y, Z, X in that order."],
  6:["Flip a smaller copy of ABC about the angle bisector at C. A lands on B and B lands on D.",
    "The 45° angle at A moves to B in the smaller triangle.","The three angles inside BDC sum to 180°.","Subtract the two known angles to find x at C."],
  13:["Flip and shrink ABCD around C. The copy covers the lower parallelogram FECB.",
    "EC matches BC, and CB matches CD. Use the same scale for both pairs.","Substitute BC = 9 cm and DC = 12 cm.",
    "Multiply 9 by the scale factor to find EC.","Subtract EC from the entire side DC."],
  16:["Shrink the copy to three sevenths of its size, then rotate it into position.",
    "Divide both sides by 7 to express PQ in terms of AB.","QR and BC have the same scale factor as PQ and AB.",
    "Scale the length 28 by three sevenths.","The turn preserves the 122° angle at P. Its partner is A.",
    "Use the two known angles of ABC.","The remaining angle at B is 40°."],
  18:["Keep P fixed. Enlarge the small triangle until QR lands on ST.",
    "Compare the whole side PT with PR.","The base grows from 5 to 15. Every length triples.",
    "The whole side PT contains three copies of PR.","Remove the first copy, PR, from PT.","Two copies remain. The claim is true."],
  24:["Shrink ABC and turn it a quarter turn anticlockwise. B lands on D.",
    "The angles at B and D match. AB and DE are parallel.","The two equal angles on the same side of BD sum to 180°.",
    "Both angles are right angles, so AB is perpendicular to BD.","AB matches CD, while BC matches DE.",
    "Use the parallel sides AB and DE and the distance BD to find the trapezium area.",
    "Remove the two end triangles. Only ACE remains.","The central triangle has area 62.5 square centimetres."]
};
function pairs(g,sides){
  const {from:a,to:b}=g;
  return [...a].map((x,i)=>{
    const j=(i+1)%a.length;
    return sides?[x+a[j],b[i]+b[j]]:[x,b[i]];
  });
}
function pairTex(g,sides,angles=false){
  const parts=pairs(g,sides).map(([a,b])=>sides||!angles?a+"\\leftrightarrow "+b:"\\angle "+a+"=\\angle "+b);
  if(parts.length===4)return "\\begin{gathered}"+parts.slice(0,2).join(",\\quad ")+"\\\\ "+parts.slice(2).join(",\\quad ")+"\\end{gathered}";
  return parts.join(",\\; ");
}
const polygon=(p,c,o,w=2.8)=>`<polygon points="${p.map(xy).join(" ")}" fill="${c}" fill-opacity="${o}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const line=(a,b,c,w=3,opacity=1)=>`<path d="M${xy(a)}L${xy(b)}" fill="none" stroke-linecap="round" stroke="${c}" stroke-width="${w}" opacity="${opacity}"/>`;
const dot=([x,y],r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const text=([x,y],v,c=ink,size=21)=>`<text x="${x}" y="${y}" font-family="Segoe UI,Arial,sans-serif" font-weight="650" font-size="${size}" fill="${c}" stroke="#f7fbfc" stroke-width="4" paint-order="stroke" text-anchor="middle" dominant-baseline="central">${v}</text>`;
const group=(s,a)=>`<g opacity="${a}">${s}</g>`;
const fixedLabels={
  6:{A:[-9,20],B:[21,0],C:[0,-20],D:[-21,0]},
  13:{A:[-9,-19],B:[-17,14],C:[15,14],D:[15,-14],E:[-24,19],F:[-20,0]},
  16:{A:[0,-20],B:[-10,20],C:[10,20],P:[-20,0],Q:[-3,21],R:[12,-16]},
  18:{P:[0,-19],Q:[-18,-3],R:[17,-6],S:[-13,17],T:[14,16]},
  24:{A:[-10,-20],B:[-12,17],C:[0,21],D:[12,17],E:[11,-18]}
};
const angle=(a,b,c,r)=>{let x=Math.atan2(a[1]-b[1],a[0]-b[0]),y=Math.atan2(c[1]-b[1],c[0]-b[0]);
  let d=Math.atan2(Math.sin(y-x),Math.cos(y-x));
  return `<path d="M${xy(b)}L${xy(add(b,polar(r,x/rad)))}A${r} ${r} 0 0 ${d>0?1:0} ${xy(add(b,polar(r,(x+d)/rad)))}Z" fill="${gold}" fill-opacity=".16" stroke="${gold}" stroke-width="1.8"/>`;
};
function draw(g,q,n,f,part){
  const {pts,from,to,points,target}=g;
  const {A,B,C,D,E,P,Q,R,S,T}=pts;
  const t=n?1:ease((f-.07)/.8),progress=i=>n>i?1:n<i?0:ease(f*1.7);
  const copy=g.copy(t),show=ease((t-.64)/.36);
  let bg="",front="",marks="",key="";
  if(q===24)bg+=line(A,E,ink);
  if(q===24&&n>=8)bg+=group(polygon([A,C,E],green,.18),progress(8));
  if(q===13||q===6||q===18)bg+=polygon(target,ink,.015,2);
  if(q===24)bg+=polygon(target,ink,.025,2);
  const fade=q===24?1-.7*progress(8):1;
  bg+=group(polygon(points,green,.095),fade);
  const a=n?1:ease(f*6);
  bg+=group(polygon(copy,blue,.17,3.6)+copy.map(p=>dot(p,4.8,blue)).join(""),a*fade);
  if(n===0){
    const strength=ease(f*7)*(1-ease((f-.77)*5));
    points.forEach((p,i)=>{
      front+=group(dot(p,5.5,accents[i])+dot(copy[i],8,"white")+dot(copy[i],6,accents[i]),strength);
    });
  }
  const edge=(s,c,w=6)=>line(pts[s[0]],pts[s[1]],c,w);
  function mark(i,content){if(n>=i)marks+=group(content,progress(i))}
  if(q===6){
    marks+=angle(B,A,C,34)+text(add(A,[29,-45]),"45°",ink,17);
    marks+=angle(C,D,B,28)+text(add(D,[34,-30]),"62°",ink,17);
    marks+=angle(D,C,B,29)+group(text(add(C,[18,44]),"x",gold,19),1-progress(5))+group(text(add(C,[18,44]),"73°",gold,19),progress(5));
    mark(3,angle(C,B,D,34)+text(add(B,[-61,-10]),"45°",gold,18));
  }
  if(q===13){
    marks+=text([212,317],"9 cm",ink,18)+text([415,178],"12 cm",ink,18);
    marks+=line([394,51],[334,295],ink,1.7)+line([387,49],[401,53],ink,2)+line([327,293],[341,297],ink,2);
    mark(3,edge("EC",gold)+edge("BC",blue));
    mark(5,text([259,254],"6.75",gold,18));
    mark(6,edge("DE",purple)+text([299,94],"5.25",purple,18));
  }
  if(q===16){
    marks+=text([165,242],"28",ink,18)+line([246,193],[246,209],ink,1.3)+text([246,181],"18°",ink,17);
    marks+=group(text(add(P,[-31,-24]),"122°",ink,17),show);
    mark(3,edge("AB",green)+edge("PQ",blue));
    mark(4,edge("BC",green)+edge("QR",blue));
    mark(5,text(add(mix(Q,R,.5),[26,0]),"12",blue,18));
    mark(6,angle(B,A,C,19)+text(add(A,[7,32]),"122°",gold,17));
    mark(8,angle(A,B,C,22)+line(add(B,[25,-22]),add(B,[16,-37]),gold,1.5)+text(add(B,[16,-49]),"40°",gold,18));
  }
  if(q===18){
    marks+=text(add(mix(Q,R,.5),[0,18]),"5",ink,18)+text([249,315],"15",ink,18);
    mark(3,edge("PT",blue,8)+edge("PR",green,5));
    if(n===4)mark(4,edge("QR",gold)+edge("ST",gold));
    for(let i=0;i<3;i++){
      const u=mix(P,T,i/3),v=mix(P,T,(i+1)/3);
      const z=n===5?ease(f*3.6-i):n>5?1:0;
      if(z)marks+=group(line(u,mix(u,v,z),i===0?green:blue,7)+dot(u,5,ink)+text(add(mix(u,v,.5),[28,-8]),"PR",i===0?green:blue,16),z);
    }
    mark(6,edge("RT",gold,7)+dot(mix(P,T,2/3),5,ink));
  }
  if(q===24){
    marks+=text([166,315],"10 cm",ink,18)+text([357,315],"6 cm",ink,18)+text([455,196],"8 cm",ink,16);
    for(const x of [46,430])marks+=`<path d="M${x-6} 212l6 -10 6 10" stroke="${ink}" stroke-width="3" fill="none"/>`;
    if(n===3||n===4)mark(3,angle(A,B,C,30)+angle(C,D,E,30)+text([84,257],"x")+text([391,257],"x"));
    mark(5,`<path d="M46 276h17v17M430 276h-17v17" stroke="${ink}" stroke-width="2.5" fill="none"/>`);
    mark(6,text([96,193],"7.5 cm",green,18));
    mark(9,text([267,147],"62.5 cm²",green,20));
  }
  const labelTint={};
  if(n===1||n===2){
    const sides=n===2,rows=pairs(g,sides),width=472/rows.length;
    rows.forEach(([left,right],i)=>{
      const phase=f*rows.length-i;
      const reveal=ease(phase*4);
      const pulse=Math.sin(Math.PI*Math.max(0,Math.min(1,phase)));
      const col=accents[i];
      const cx=4+width*(i+.5);
      key+=group(`<rect x="${cx-width/2+3}" y="345" width="${width-6}" height="42" rx="10" fill="${col}" fill-opacity="${.09+.13*pulse}" stroke="${col}" stroke-width="${1+2*pulse}"/>`+text([cx,366],left+" ↔ "+right,col,rows.length===4?17:19),reveal);
      if(!reveal)return;
      for(const k of new Set([left,right])){
        if(sides){
          const v=group(edge(k,col,5+3*pulse),reveal*(.58+.42*pulse));
          if(pulse)front+=v;else marks+=v;
        }else{
          const p=pts[k];
          if(pulse||!labelTint[k])labelTint[k]=col;
          marks+=group(dot(p,10+10*pulse,col,.13+.17*pulse)+dot(p,5+2*pulse,col),reveal);
          if(pulse)front+=dot(p,5+3*pulse,col)+`<circle cx="${p[0]}" cy="${p[1]}" r="${9+8*pulse}" fill="none" stroke="${col}" stroke-width="3" opacity="${pulse}"/>`;
        }
      }
    });
  }
  for(const [k,p] of Object.entries(pts)){
    const visible=from.includes(k)||[6,13,18,24].includes(q)?1:show;
    const dir=sub(p,centre(from.includes(k)?points:target));
    const offset=fixedLabels[q]?.[k]||scale(dir,21/Math.hypot(...dir));
    const tint=labelTint[k]||ink;
    front+=group((labelTint[k]?"":dot(p,3.6,ink))+text(add(p,offset),k,tint),visible);
  }
  if(n===0&&q===2)key+=text([240,363],"("+"abc"[part]+")   "+from+"  →  "+to,blue);
  if(n>2)key+=group(text([240,364],from+"   ∼   "+to,ink,19),n===3?ease(f*4):1);
  return bg+marks+front+key;
}

export function lesson17(m){
  if(!/^17A(2|6|13|16|18|24)$/.test(m.id))return null;
  const q=Number(m.id.slice(3)),frames=[],eq=[];
  for(let part=0;part<(q===2?3:1);part++){
    const g=geometry(q,part);
    const symbol=g.from.length===3?"\\triangle ":"";
    const intro=(q===2?"\\text{("+("abc"[part])+")}\\quad ":"")+symbol+g.from+"\\sim "+symbol+g.to;
    eq.push(intro,pairTex(g,false,q===2),pairTex(g,true));
    frames.push([g,0,note[q][q===2?part:0],part],[g,1,"Watch the matching vertices light up together.",part],[g,2,"Match each side by its two endpoints.",part]);
    if(q!==2){
      const rest=q===6?m.eq.slice(1):m.eq;
      rest.forEach((s,i)=>{eq.push(s);frames.push([g,i+3,note[q][i+1],0])});
    }
  }
  return {...m,eq,describe:i=>frames[i][2],
    pairRow(i,math){
      const [g,n]=frames[i];
      if(n!==1&&n!==2)return "";
      const list=pairs(g,n===2),cols=list.length===4?2:3;
      const items=list.map(([a,b],j)=>{
        const formula=n===1&&q===2?"\\angle "+a+"=\\angle "+b:a+"\\leftrightarrow "+b;
        return `<span data-match="${j}" style="min-width:0;color:${accents[j]};border-radius:7px">${math(formula)}</span>`;
      });
      return `<span style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:4px">${items.join("")}</span>`;
    },
    highlight(row,f){
      const items=row.querySelectorAll("[data-match]");
      items.forEach((el,j)=>{
        const phase=items.length*f-j;
        const pulse=Math.sin(Math.PI*Math.max(0,Math.min(1,phase)));
        el.style.opacity=String(ease(phase*4));
        el.style.backgroundColor=accents[j]+Math.round(36*pulse).toString(16).padStart(2,"0");
      });
    },
    duration:i=>[1450,740*frames[i][0].from.length,790*frames[i][0].from.length][frames[i][1]]||2180,
    paint(i,f){
      const [g,n,cue,part]=frames[i];
      let inside=draw(g,q,n,f,part);
      if(i&&f<.16){
        const [old,j,,p]=frames[i-1],a=ease(f/.16);
        inside=group(draw(old,q,j,1,p),1-a)+group(inside,a);
      }
      return `<svg class="j20-art" viewBox="0 0 480 396" role="img" aria-label="${cue}">${inside}</svg>`;
    }
  };
}
