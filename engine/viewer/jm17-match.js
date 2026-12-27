// JM17A. A single transform generates the moving copy and the final diagram.
// A reflected copy turns over about the bisector of its two rays at the fixed vertex.
const ink="#153650",rose="#bb1552",blue="#305dc1",gold="#b84a12",purple="#7743ad";
const accents=[rose,blue,gold,purple],rad=Math.PI/180;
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
  const arc=`M${xy(add(b,polar(r,x/rad)))}A${r} ${r} 0 0 ${d>0?1:0} ${xy(add(b,polar(r,(x+d)/rad)))}`;
  return `<path d="${arc}L${xy(b)}Z" fill="${gold}" fill-opacity=".16"/><path d="${arc}" fill="none" stroke="${gold}" stroke-width="2"/>`;
};
// Test all side ratios before drawing any conclusion about similarity.
function testSides(g,n,f){
  const {pts,points,target}=g;
  const tests=[["FG","LK",12,6],["FH","LM",10,5],["GH","KM",14,8]];
  let out=polygon(points,ink,.035)+polygon(target,ink,.035);
  for(const [k,p] of Object.entries(pts))out+=dot(p,3.5,ink)+text(add(p,g.offset[k]),k);
  tests.forEach(([a,b,x,y],j)=>{
    const phase=n?1:3*f-j;
    const pulse=Math.sin(Math.PI*Math.max(0,Math.min(1,phase)));
    const reveal=ease(phase*4),color=accents[j];
    for(const [k,v,dir] of [[a,x,1],[b,y,-1]]){
      const [p,r]=g.p(k);
      const mid=mix(p,r,.5),d=turn(sub(r,p),Math.PI/2);
      const normal=scale(d,dir*(j===1?-1:1)*22/Math.hypot(...d));
      const pos=add(mid,normal);
      out+=group(line(p,r,color,4+5*pulse),reveal);
      out+=dot(pos,15+4*pulse,color,.2*pulse)+text(pos,v,reveal?color:ink,19+5*pulse);
    }
    if(!n)out+=group(text([88+151*j,298],x+" → "+y,color,21+3*pulse),reveal);
  });
  if(n){
    let bars=text([88,272],"Half of GH",blue,17)+text([88,306],"Actual KM",ink,17);
    for(let i=0;i<8;i++){
      const x=164+i*29;
      if(i<7)bars+=line([x,272],[x+18,272],blue,8);
      bars+=line([x,306],[x+18,306],i===7?gold:ink,8);
    }
    bars+=text([420,272],"7",blue)+text([420,306],"8",gold);
    out+=group(bars,n===1?ease(f*2):1);
    out+=group(text([240,362],n===1?"14 × ½ = 7 ≠ 8":n===2?"K and L align. M′ misses M.":"Not similar",gold,21),ease(f*2));
  }
  if(n>=2){
    const t=n===2?ease((f-.05)/.72):1;
    const [l,k,h]=g.copy(t),u=ease((t-.74)*4);
    out+=group(`<polygon points="${[l,k,h].map(xy).join(" ")}" fill="${blue}" fill-opacity=".08" stroke="${blue}" stroke-width="3" stroke-dasharray="6 4"/>`+dot(h,5,blue),ease(t*7));
    out+=group(line(k,l,rose,5)+line(h,add(h,[15,-34]),blue,1.7)+text(add(h,[15,-48]),"M′",blue,18),u);
  }
  return out;
}
function draw(g,q,n,f,part,fitShown){
  if(g.from==="FGH")return testSides(g,n,f);
  const {pts,from,to,points,target}=g;
  const {A,B,C,D,E,P,Q,R,S,T}=pts;
  const t=n?1:ease((f-.07)/.8),progress=i=>n>i?1:n<i?0:ease(f*1.7);
  const copy=fitShown?g.copy(t):target,show=1;
  let bg="",front="",marks="",key="";
  const extra=g.id?extras(g,n,f):null;
  if(extra)bg+=extra.base;
  bg+=polygon(target,ink,.02,2);
  if(q===24)bg+=line(A,E,ink);
  if(q===24&&n>=8)bg+=group(polygon([A,C,E],rose,.18),progress(8));
  const fade=q===24?1-.7*progress(8):1;
  bg+=group(polygon(points,ink,.045),fade);
  const a=n?1:ease(f*6);
  if(fitShown&&g.fail!==undefined){
    bg+=group(`<polygon points="${copy.map(xy).join(" ")}" fill="${blue}" fill-opacity=".08" stroke="${blue}" stroke-width="3" stroke-dasharray="6 4"/>`,a);
    copy.forEach((p,i)=>{if(Math.hypot(...sub(p,target[i]))>1)front+=group(dot(p,5,blue)+line(p,target[i],gold,3),ease((t-.8)*5))});
  }else if(fitShown&&(!n||!g.details?.[n]?.keys.some(k=>k.startsWith("<"))))
    bg+=group(polygon(copy,blue,.13,3)+copy.map(p=>dot(p,4,blue)).join(""),a*fade);
  if(g.id==="C18"&&fitShown){
    const u=ease((t-.64)*3);
    const predicted=copy[0];
    front+=group(line(predicted,[171,55],blue,1.8)+dot(predicted,5,blue)+text([202,43],"DA′ = 4.2",blue,18)
      +line(E,[141,174],gold,1.8)+dot(E,4,gold)+text([160,188],"DE = 4",gold,18),u);
  }
  if(n===0){
    const strength=ease(f*7)*(1-ease((f-.77)*5));
    points.forEach((p,i)=>{
      front+=group(dot(p,5.5,accents[i])+dot(copy[i],8,"white")+dot(copy[i],6,accents[i]),strength);
    });
  }
  const edge=(s,c,w=6)=>line(pts[s[0]],pts[s[1]],c,w);
  function mark(i,content){if(n>=i)marks+=group(content,progress(i))}
  if(q===6){
    marks+=angle(B,A,C,34)+measureLabel(g,n,f,"A",add(A,[29,-45]),"45°",17,true);
    marks+=angle(C,D,B,28)+measureLabel(g,n,f,"D",add(D,[34,-30]),"62°",17,true);
    marks+=angle(D,C,B,29)+group(text(add(C,[18,44]),"x",gold,19),1-progress(5))+group(text(add(C,[18,44]),"73°",gold,19),progress(5));
    mark(3,angle(C,B,D,34)+text(add(B,[-61,-10]),"45°",gold,18));
  }
  if(q===13){
    marks+=measureLabel(g,n,f,"BC",[212,317],"9 cm",18,false)+measureLabel(g,n,f,"DC",[415,178],"12 cm",18,false);
    marks+=line([394,51],[334,295],ink,1.7)+line([387,49],[401,53],ink,2)+line([327,293],[341,297],ink,2);
    mark(3,edge("EC",gold)+edge("BC",blue));
    mark(5,text([259,254],"6.75",gold,18));
    mark(6,edge("DE",purple)+text([299,94],"5.25",purple,18));
  }
  if(q===16){
    marks+=measureLabel(g,n,f,"BC",[165,242],"28",18,false)+line([246,193],[246,209],ink,1.3)+measureLabel(g,n,f,"C",[246,181],"18°",17,true);
    marks+=group(measureLabel(g,n,f,"P",add(P,[-31,-24]),"122°",17,true),show);
    if(n===3)mark(3,edge("AB",rose)+edge("PQ",blue));
    if(n===4)mark(4,edge("BC",rose)+edge("QR",blue));
    mark(5,text(add(mix(Q,R,.5),[26,0]),"12",blue,18));
    mark(6,angle(B,A,C,19)+text(add(A,[7,32]),"122°",gold,17));
    mark(8,angle(A,B,C,22)+line(add(B,[25,-22]),add(B,[16,-37]),gold,1.5)+text(add(B,[16,-49]),"40°",gold,18));
  }
  if(q===18){
    marks+=measureLabel(g,n,f,"QR",add(mix(Q,R,.5),[0,18]),"5",18,false)+measureLabel(g,n,f,"ST",[249,315],"15",18,false);
    mark(3,edge("PT",blue,8)+edge("PR",rose,5));
    if(n===4)mark(4,edge("QR",gold)+edge("ST",gold));
    for(let i=0;i<3;i++){
      const u=mix(P,T,i/3),v=mix(P,T,(i+1)/3);
      const z=n===5?ease(f*3.6-i):n>5?1:0;
      if(z)marks+=group(line(u,mix(u,v,z),i===0?rose:blue,7)+dot(u,5,ink)+text(add(mix(u,v,.5),[28,-8]),"PR",i===0?rose:blue,16),z);
    }
    mark(6,edge("RT",gold,7)+dot(mix(P,T,2/3),5,ink));
  }
  if(q===24){
    marks+=measureLabel(g,n,f,"BC",[166,315],"10 cm",18,false)+measureLabel(g,n,f,"CD",[357,315],"6 cm",18,false)+measureLabel(g,n,f,"DE",[455,196],"8 cm",16,false);
    for(const x of [46,430])marks+=`<path d="M${x-6} 212l6 -10 6 10" stroke="${ink}" stroke-width="3" fill="none"/>`;
    if(n===3||n===4)mark(3,text([84,257],"x")+text([391,257],"x"));
    mark(5,`<path d="M46 276h17v17M430 276h-17v17" stroke="${ink}" stroke-width="2.5" fill="none"/>`);
    mark(6,text([96,193],"7.5 cm",rose,18));
    mark(9,text([267,147],"62.5 cm²",rose,20));
  }
  if(extra)marks+=extra.s;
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
    const visible=g.id||from.includes(k)||[6,13,18,24].includes(q)?1:show;
    const dir=sub(p,centre(from.includes(k)?points:target));
    const offset=g.offset?.[k]||fixedLabels[q]?.[k]||scale(dir,21/Math.hypot(...dir));
    const tint=labelTint[k]||ink;
    front+=group((labelTint[k]?"":dot(p,3.6,ink))+text(add(p,offset),k,tint),visible);
  }
  if(n===0&&q===2)key+=text([240,363],"("+"abc"[part]+")   "+from+"  →  "+to,blue);
  if(n>2&&!g.id)key+=group(text([240,364],from+"   ∼   "+to,ink,19),n===3?ease(f*4):1);
  if(extra&&n!==1&&n!==2)key=extra.footer||text([240,366],from+"   →   "+to,ink,20);
  const detail=g.details?.[n];
  if(detail){
    const {art,caption}=markProof(g,detail,f);
    bg+=art;
    key=caption;
  }
  return bg+marks+front+key;
}

// Geometry, givens and worked comparisons for the printed JM17 diagrams.
const r=String.raw;

function triangle(a,b,c){
  const x=(a*a+c*c-b*b)/(2*a);
  return [[0,0],[a,0],[x,Math.sqrt(c*c-x*x)]];
}
function angles(A,B){
  const leg=Math.sin(B*rad)/Math.sin((A+B)*rad);
  return triangle(1,Math.sin(A*rad)/Math.sin((A+B)*rad),leg);
}
function sas(a,b,C){return triangle(a,b,Math.sqrt(a*a+b*b-2*a*b*Math.cos(C*rad)))}
function pose(p,d,flip){
  const x=Math.cos(d*rad),y=Math.sin(d*rad);
  return p.map(([a,b])=>[a*x-b*y*flip,a*y+b*x*flip]);
}
function ext(p,i){const a=p.map(x=>x[i]);return [Math.min(...a),Math.max(...a)]}
function move(p,x,k){
  const [l,h]=ext(p,0),[u,v]=ext(p,1);
  return p.map(([a,b])=>[x+k*(a-(l+h)/2),164+k*(b-(u+v)/2)]);
}
function spread(p,s,d,e,flip=1,other=p){
  const hand=p[1][0]===0&&p[1][1]===0?1:-1;
  const left=pose(p,d,hand),right=pose(other,e,hand*flip);
  const size=q=>Math.min(...[0,1].map(i=>{const [a,b]=ext(q,i);return (i?210:172)/(b-a)}));
  const k=Math.min(size(left),size(right)/s);
  return [...move(left,117,k),...move(right,361,k*s)];
}
function compare(id,j){
  const choice=(from,to,pts,measure,eq,note,labels="",extra={})=>({from,to,pts,measure,eq,note,labels,...extra});
  if(id==="B2")switch(j){
    case 0:return choice("FGH","LKM",spread(triangle(12,14,10),.5,180-Math.acos(5/7)/rad,-180+Math.acos(75/96)/rad,-1,triangle(12,16,10)),[[12,6],[14,8],[10,5]],
      [r`@LK/FG@=@ML/HF@=@1/2@`,r`@KM/GH@=@8/14@=@4/7@`,r`\triangle FGH\not\sim\triangle LKM`],
      "Try half size. The predicted base is 7, but KM measures 8.","",{fail:1,k:"@1/2@"});
    case 1:return choice("UVW","XZY",spread(triangle(15,9,18),2/3,31,0,-1),[[15,10],[9,6],[18,12]],
      [r`@10/15@=@6/9@=@12/18@=@2/3@`,r`\triangle UVW\sim\triangle XZY`],
      "All three sides shrink to two thirds of their original lengths.","",{k:"@2/3@"});
    case 2:return choice("PQR","MNL",spread(triangle(4,3,5),2,90,0),[[4,8],[3,6],[5,10]],
      [r`\angle Q=\angle N=90^\circ`,r`\triangle PQR\sim\triangle MNL`],
      "The legs double and the included right angle is unchanged. The hypotenuses follow by Pythagoras.","",{k:"2",right:"PQR MNL"});
    case 3:return choice("PQR","SUT",spread(angles(50,55),1,125,60,-1,angles(60,55)),[],
      [r`\angle P=180^\circ-55^\circ-75^\circ=50^\circ`,r`\angle T=180^\circ-60^\circ-55^\circ=65^\circ`,r`\triangle PQR\not\sim\triangle SUT`],
      "Only the 55° angles agree. No turn or enlargement can change the other angles.","",{fail:0,angleValues:["50°","55°","75°","60°","55°","65°"]});
    case 4:return choice("ABC","ZXY",spread(sas(4,6,110),.75,180,-15,-1),[[4,3],[6,4.5]],
      [r`@3/4@=@4.5/6@`,r`\angle B=\angle X=110^\circ`,r`\triangle ABC\sim\triangle ZXY`],
      "Both sides around the 110° angle shrink by the same factor.","",{k:"@3/4@"});
    case 5:return choice("DEF","SUT",spread(angles(95,40),1,128,66,-1),[],
      [r`\angle D=180^\circ-40^\circ-45^\circ=95^\circ`,r`\angle U=180^\circ-95^\circ-45^\circ=40^\circ`,r`\triangle DEF\sim\triangle SUT`],
      "The angles prove similarity. No lengths are given, so the scale remains unknown.","",{angleValues:["95°","40°","45°","95°","40°","45°"]});
  }
  if(id==="B9")switch(j){
    case 0:return choice("PQR","YXZ",spread(triangle(4.8,4,3),2.5,0,0),[[4.8,12],[4,10],[3,7.5]],
      [r`@12/4.8@=@10/4@=@7.5/3@=2.5`,r`\triangle PQR\sim\triangle YXZ`],
      "Compare PQR with YXZ. The other triangle has base 9 instead of the 9.6 needed at twice the size.","",{k:"2.5"});
    case 1:return choice("ABC","GIH",spread(angles(60,58),1.08,122,58,-1),[],
      [r`\angle A=\angle G=60^\circ`,r`\angle B=\angle I=58^\circ`,r`\angle C=\angle H=62^\circ`,r`\triangle ABC\sim\triangle GIH`],
      "Use the angles to pair ABC with GIH. DEF has a 68° angle.","",{angleValues:["60°","58°","62°","60°","58°","62°"]});
    case 2:return choice("ABC","XZY",spread(sas(6,9,80).map((_,i,p)=>p[[1,0,2][i]]),2/3,306,232,-1),[[6,4],null,[9,6]],
      [r`@XZ/AB@=@XY/AC@=@2/3@`,r`\angle A=\angle X=80^\circ`,r`\triangle ABC\sim\triangle XZY`],
      "Compare the sides around 80°. The pair 9 and 12 in PQR has a different ratio.","",{k:"@2/3@"});
    case 3:return choice("PQR","YXZ",spread(angles(50,78),1,102,-50,-1),[],
      [r`\angle P=180^\circ-78^\circ-52^\circ=50^\circ`,r`\angle X=180^\circ-50^\circ-52^\circ=78^\circ`,r`\triangle PQR\sim\triangle YXZ`],
      "The third angles complete the match. STU contains 60° instead.","",{angleValues:["50°","78°","52°","50°","78°","52°"]});
    case 4:return choice("ACB","PQR",spread(triangle(12,6,16),1.25,-163,51,-1),[[12,15],[6,7.5],[16,20]],
      [r`@15/12@=@7.5/6@=@20/16@=@5/4@`,r`\triangle ACB\sim\triangle PQR`],
      "All three lengths increase by a quarter. The sides 4, 8 and 10 do not share this pattern.","",{k:"@5/4@"});
    case 5:return choice("PQR","YZX",spread(sas(7.5,10.5,60).map((_,i,p)=>p[[1,0,2][i]]),2/3,237,118,1),[[7.5,5],null,[10.5,7]],
      [r`@5/7.5@=@7/10.5@=@2/3@`,r`\angle P=\angle Y=60^\circ`,r`\triangle PQR\sim\triangle YZX`],
      "Only PQR and YZX have proportional sides around 60°.","",{k:"@2/3@"});
  }
  if(id==="B10"){
    if(j===0)return choice("ABC","QRP",spread(angles(60,30),1.25,150,-30),[],
      [r`\angle B=180^\circ-60^\circ-90^\circ=30^\circ`,r`\triangle ABC\sim\triangle QRP`],
      "ABC has no stated lengths. Use the three corresponding angles.","",{angleValues:["60°","30°","90°","60°","30°","90°"]});
    return choice("DEF","QRP",spread(triangle(10,Math.sqrt(75),5),2,60,-30),[[10,20],null,[5,10]],
      [r`@QR/DE@=@QP/DF@=2`,r`\angle D=\angle Q=60^\circ`,r`\triangle ABC\sim\triangle DEF\sim\triangle QRP`],
      "The two known sides double around the same 60° angle. Both triangles match QRP.","",{k:"2"});
  }
}

// A side key at each proof line controls highlighting. Prefix a value with
// its proof line to withhold a derived measurement until that calculation.
const diagrams={
 B14:["ABC CBD","A150.5,46 B77,298 C245,172 D245,298","BC=10@184,266 BD=8@179,318 7:AB=12.5@70,142",
 "BC AC,AC CD,ABC CBD,AB BC BD,BC BD,AB,AB","ACB CDB"],
 B20:["ABE CDE","A150,31 B150,301 E294,301 C270,256 D270,301","AB=9m@110,160 CD=1.5m@352,254 BD=4m@207,320 DE=x@284,327",
 "AB CD,AE CE,ABE CDE,BE DE,BD DE,DE,DE","ABE CDE"],
 C5:["ADB DBC","A79,27 B79,201 D311,201 C227.48,312.36","AB=6@54,132 AD=10@210,109 BD=8@195,178 BC=6.4@134,293",
 "AD DB,BD CB,AD BC,ADB DBC,ADB DBC","ABD"],
 C8:["PQR NPR","P169,87 Q57,271 R425,271 N154.9130434783,271","",
 "QP PN,PR QR,PQR NPR,PR NR QR,PR,QR NR",""],
 C17:["ABCD PBQR","A131,57 B68,281 C299,281 D439,57 P104,153 Q200,281 R280,153","AD=28@286,34 PR=16@192,130 BQ=12@135,305 4:QC=9@252,305",
 "BQ BC PR AD,PR AD,BC,QC,QR CD,QR CD",""],
 C18:["ABCD EFGD","A145,82.115427 B445,82.115427 C355,238 D55,238 E115,134.076952 F325,134.076952 G265,238","AE=2@99,100 ED=4@56,173 DG=7@178,263 GC=3@333,263",
 "ED AD,GD CD,ED GD,AD CD,FG BC",""],
 C21:["ABC CDE","A54,33 B54,313 C229,313 D429,313 E429,188","AB=11.2@100,175 BC=7@141,334 CD=8@328,334 DE=5@453,250",
 "AB CD,BC DE,AB DE,ABC CDE,AC CE,AC CE,AC CE","ABC CDE"],
 D1:["ABD CBA","A126,109.723122 B30,276 D414,276 C126,276","AB=6@62,157 BC=3@78,300 CD=9@270,300",
 "AB CB,BD BA,AB BD,ABD CBA,CA AD,AC CD",""],
 D2:["PQR STR","P49,62 Q49,252 R429,62 S201,62 T201,176","PQ=10@25,153 ST=6@176,123 PS=8@126,40 7:SR=12@312,39",
 "PQ ST,QR TR,PQR STR,PR SR,SR,SR,SR","QPR TSR"],
 D4:["PQT PRS","P139,297 Q139,125 R139,39 S332.5,297 T268,297","PQ=4@111,211 QR=2@111,80 PT=3@205,320 5:TS=1.5@305,320",
 "QT RS,PQT PRS,PR,PS PT,TS,PQT PRS,PQT PRS","RPS"],
 D5:["PRS QPS","Q36,246 R214.5,246 S444,246 P150.24,160.32","QP=28@77,179 QR=35@120,270 RS=45@327,270 PS=60@315,178 5:PR=21@211,188",
 "PR PS,PR PS,QP PS,QP PR,PR QP,PQR",""],
 D6:["QST RTP","P240,36.192379 Q90,296 R390,296 S123.333333,238.264973 T290,296","RT=21@345,317 1:QT=42@187,317 5:QS=14@73,252 6:PS=49@145,134",
 "QT,ST TP,QS RT,QST RTP,QS RT,QS,PS",""],
 D7:["AFEN BCDN","A230,39 F366,124 E366,294 N230,294 B230,90 C121.2,158 D121.2,294","AB=1.5@188,64 FE=5@390,211 DE=7.2@247,318 4:DN=3.2@173,271 5:EN=4@305,271",
 "AN BN FE CD,AN,BN,DN,EN,CD,AFEN BCDN,AFEN BCDN","CDN FEN"],
 D8:["ABE DCE","A67,45 B67,291 C409,168 D409,291 E295,209 H295,291","AB=2m@33,168 CD=1m@445,226 EH=h@317,260",
 "ABE DCE,BE CE,BE,BC,BE BC,EH","EHD","BD EH"],
 D9:["ABE CGD","A74,48 B74,280 C406,280 D406,48 E212,280 F160.76796398967997,193.87078004062138 G304.0662018993248,108.63303507712575","",
 "AE CG,ABE CGD,AB AE CG,ABE DFA,AB DF,AE DF,AE DF","ABE AFD CGD","AD DC BE EC DF"],
 D10:["PQR PUV","P302,43 U54,294 V398,294 Q191.777778,154.555556 R344.666667,154.555556 S105.666667,241.708333 T378,241.708333","",
 "PR PV,PR RV,RT TV,RT,QS RT,PQ QS","","ST"],
 D11:["AEF ABD","A47,160 B210,262 D164,61 E144.8,221.2 F117.2,100.6 C435,121 G360,168 H344.666667,101","EF=9@108,168 3:BD=15@219,164 6:GH=5@387,132",
 "AE AB AF AD,AEF ABD,BD,CG CB CH CD,CGH CBD,GH","","DC CB GH"],
 D12:["ADE ABC","A81,298 B397,298 C239,24.33597 D318,298 E199.5,92.75198","AE=x@117,190 AD=x@194,322 DB=y@362,322 EC=y@192,52",
 "ADE,DB EC,BC,ADE BCED,DE BC,AD DB,AD DB",""]
};


const words=s=>s?s.split(" "):[];
function build(m,id,j){
  let spec=compare(id,j);
  if(!spec){
    const [pair,coords,labels,focus,right,lines]=diagrams[id];
    const [from,to]=pair.split(" ");
    const pts=Object.fromEntries(words(coords).map(k=>[k[0],k.slice(1).split(",").map(Number)]));
    spec={from,to,pts,labels,focus:focus.split(","),right,lines,eq:m.eq,note:m.note};
    if(id==="C18")spec.fail=2;
    if(id==="B14")Object.assign(spec,{measure:[null,[10,8]],k:"@4/5@",more:r`BA\cdot@4/5@=10\Rightarrow BA=12.5`});
    if(id==="B20")Object.assign(spec,{measure:[[9,1.5]],k:"@1/6@",more:r`BE\cdot@1/6@=DE`});
    if(id==="D2")spec.eq=[r`\angle QPR=\angle TSR=90^\circ`,...m.eq.slice(1)];
    if(id==="D5")spec.eq=[r`\angle RPS=180^\circ-127^\circ-16^\circ`,r`\angle RPS=37^\circ`,...m.eq.slice(2)];
  }
  if(id==="D11"&&j===1)Object.assign(spec,{from:"CBD",to:"CGH",lines:"AB AD EF"});
  if(id==="D9"&&j===1)Object.assign(spec,{to:"DFA",lines:"AD DC EC DF CG"});
  const {from,to}=spec;
  const pts=Array.isArray(spec.pts)?Object.fromEntries([...from+to].map((c,i)=>[c,spec.pts[i]])):spec.pts;
  const p=s=>[...s].map(k=>pts[k]);
  const points=p(from),target=p(to);
  const anchor=[...from].find((x,i)=>x===to[i]);
  const left=anchor?pts[anchor]:spec.fail!==undefined?points[1]:centre(points);
  const right=anchor?left:spec.fail!==undefined?target[1]:centre(target);
  const v=sub(points[1],points[0]),w=sub(target[1],target[0]);
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
  const flip=cross(v,sub(points[2],points[0]))*cross(w,sub(target[2],target[0]))<0;
  const alpha=Math.atan2(v[1],v[0]),beta=Math.atan2(w[1],w[0]);
  const theta=Math.atan2(Math.sin(beta-alpha),Math.cos(beta-alpha));
  const k=Math.hypot(...w)/Math.hypot(...v);
  function copy(t){
    const at=mix(left,right,t);
    const a=points.map(pt=>{
      let d=sub(pt,left);
      if(flip){
        const axis=(alpha+beta)/2;
        d=turn(d,-axis);d[1]*=Math.cos(t*Math.PI);d=turn(d,axis);
      }else d=turn(d,theta*t);
      return add(at,scale(d,1+t*(k-1)));
    });
    // Keep the moving copy in the drawing area during an outward half-turn.
    const shift=[0,1].map(i=>Math.max(0,10-Math.min(...a.map(v=>v[i])))+Math.min(0,(i?328:470)-Math.max(...a.map(v=>v[i]))));
    return a.map(x=>add(x,shift));
  }
  const g={...spec,pts,p,points,target,copy,id,flip};
  if(spec.fail===undefined&&copy(1).some((v,i)=>Math.hypot(...sub(v,target[i]))>.05))throw Error(id+" inconsistent geometry");
  const lines=[from+from[0],to+to[0],...words(g.lines)];
  const avoid=words(spec.labels).map(l=>l.split("@")[1].split(",").map(Number));
  const used=[...avoid,...Object.values(pts)];
  g.offset={};
  for(const [name,pos] of Object.entries(pts)){
    let best=Infinity;
    for(let a=0;a<360;a+=15){
      const d=polar(21,a),[x,y]=add(pos,d);
      if(x<10||x>470||y<12||y>332)continue;
      let cost=0;
      for(const [u,v] of used)cost+=Math.max(0,25-Math.hypot(x-u,y-v))*12;
      for(const s of lines)for(let i=1;i<s.length;i++){
        const u=pts[s[i-1]],v=pts[s[i]],ab=sub(v,u),ap=sub([x,y],u);
        const t=Math.max(0,Math.min(1,(ap[0]*ab[0]+ap[1]*ab[1])/(ab[0]**2+ab[1]**2)));
        cost+=Math.max(0,16-Math.hypot(...sub([x,y],mix(u,v,t))))*6;
      }
      const away=sub(pos,centre(Object.values(pts)));
      cost-=Math.cos(a*rad-Math.atan2(away[1],away[0]));
      if(cost<best){best=cost;g.offset[name]=d}
    }
    used.push(add(pos,g.offset[name]));
  }
  if(id==="B9"&&from==="PQR"&&spec.measure?.[1]){g.offset.R=[0,-21];g.offset.Q=[19,11];}
  if(from==="FGH")Object.assign(g.offset,{K:[-18,-10],L:[0,21],G:[-10,18],H:[10,18],F:[0,-20]});
  if(id==="B10"&&from==="DEF")g.offset.F=[20,-4];

  return g;
}
// Each entry uses the original proof line number, even in a split question.
// <ABC marks the angle at B, #ABC shades a region, AB traces a side.
const proofMarks={
 A6:["<CBD <CAB|Corresponding angles","<BCD <BDC <CBD|Triangle angle sum","<BCD|Remaining angle"],
 A13:["EC BC DC|Corresponding sides","EC BC DC|Substitute the lengths","EC|Scale factor","DE DC EC|Subtract the overlap"],
 A16:["AB PQ|Given ratio","QR BC PQ AB|Corresponding sides","QR BC|Scale factor","<BAC <QPR|Corresponding angles","<ABC <BAC <ACB|Triangle angle sum","<ABC|Remaining angle"],
 A18:["PT PR ST QR|Corresponding sides","ST QR|Scale factor","PT PR|Three equal lengths","RT PT PR|Subtract PR","RT|Two copies of PR"],
 A24:["<ABC <CDE|Corresponding angles","<ABC <CDE|Co-interior angles","<ABC|Perpendicular lines","AB CD BC DE|Corresponding sides","#ABDE|Trapezium area","#ABC #CDE|Subtract both triangles","#ACE|Remaining area"],
 B14:["<ABC <CBD|Angle bisector","<ACB <CDB|Right angles","|AA","BA BC BD|Corresponding sides","BC BD|Substitute the lengths","BA|Cross multiply","BA|Divide by 8"],
 B20:["<ABE <CDE|Right angles","<AEB|Common ∠ at E","|AA","BE DE AB CD|Corresponding sides","BE DE|Multiply by x","BD DE|Subtract x","DE|Divide by 5"],
 C5:["AD DB|First side ratio","BD CB|Second side ratio","AD BC|Parallel sides","<ADB <DBC|Alternate angles","|SAS"],
 C8:["<RQP <RPN|Given equal angles","<PRQ|Common ∠ at R","|AA","PR NR QR|Corresponding sides","PR QR NR|Cross multiply","PR QR NR|Equal products"],
 C17:["BQ BC PR AD|Corresponding sides","PR AD BQ|Substitute the lengths","BC|Cross multiply","QC BC BQ|Subtract BQ","<BQR <BCD|Corresponding angles","RQ DC|Equal corresponding angles"],
 C18:["ED AD|First scale factor","GD CD|Second scale factor","ED GD|Cross products","ED GD|Unequal ratios","|No common scale factor"],
 C21:["AB CD|First side ratio","BC DE|Second side ratio","<ABC <CDE|Right angles","|SAS","<BAC <DCE|Corresponding angles","<BAC <ABC <ACE <DCE|Exterior angle theorem","<ACE|Subtract equal angles"],
 D1:[null,null,null,null,"<CAB <ADB|Corresponding angles","<ACD <ABC <CAB|Exterior angle theorem"],
 D2:[null,null,null,"PR SR PQ ST|Corresponding sides","PS SR|Cross multiply","SR|Subtract 6SR","SR|Divide by 4"],
 D4:["<QTP <RSP <QPT|Equal angles and common ∠ P","|AA","PQ QR|Add adjacent lengths","PS PT PR PQ|Corresponding sides","TS PS PT|Subtract PT","#PQT #PRS|Compare base and height","PQ PR|Square the length ratio"],
 D5:["<RPS <PRS <PSR|Triangle angle sum","<RPS|Remaining angle","<QPS <PRS|Corresponding angles","<QPR|Subtract the adjacent angle","PR QP RS PS|Corresponding sides","#PQR|Half the base times height"],
 D6:["QT QR RT|Subtract RT","<QST <RTP|Exterior angle theorem","<SQT <TRP|Equilateral triangle","|AA","QS RT QT RP|Corresponding sides","QS|Scale factor","PS PQ QS|Subtract QS"],
 D7:["AN BN FE CD|Corresponding sides","AN|Scale factor","BN|Subtract AB","DN|Divide in proportion","EN|Subtract DN","CD FE|Corresponding sides","#BCDN #AFEN|Add the two trapezia","#BCDN #AFEN|Total area"],
 D8:["<BAE <CDE <AEB <DEC|Alternate and opposite angles","BE CE AB DC|Corresponding sides","BE CE|Scale factor","BC BE CE|Add the two parts","BE BC|Part to whole","EH DC|Corresponding heights"],
 D9:["<AFD <FGC|Perpendicular to the same line","<ABE <CGD <BAE <GCD|Right and corresponding angles","AB CG AE CD|Corresponding sides","<ABE <DFA <BAE <FDA|Pairs of perpendicular lines","AB DF AE DA|Corresponding sides","AB DA AE DF|Cross multiply","#ABCD|Rectangle area"],
 D10:["PR PV|Corresponding sides","PR RV|Subtract the upper part","RT TV|Given ratio","RT RV|Five of eight parts","PQ QS PR RT|Proportional segments","PQ QS|Substitute the ratio"],
 D11:["AE AB AF AD|Two equal side ratios","<EAF|Common ∠ at A","EF BD|Corresponding sides","CG CB CH CD|Two equal side ratios","<GCH|Common ∠ at C","GH BD|Corresponding sides"],
 D12:["#ADE|Equilateral triangle","DB EC|Equal remainders","BC|Equal outer sides","#ADE #BCED|Equal perimeters","DE BC|Collect like terms","AD DB|Subtract twice x","AD DB|Simplify the ratio"]
};
const proofTests={
 B2:["","SSS","SAS","","SAS","AA"], B9:["SSS","AA","SAS","AA","SSS","SAS"], B10:["AA","SAS"],
 B14:"AA",B20:"AA",C5:"SAS",C8:"AA",C21:"SAS",D4:"AA",D6:"AA",D8:"AA",D9:"AA",D11:"SAS"
};

function proofDetail(g,id,j,n,formula){
  let row=proofMarks[id]?.[n-3];
  if(["B2","B9","B10"].includes(id)){
    const letters=Array.from(formula.matchAll(/\\angle ([A-Z])/g),m=>m[1]);
    if(letters.length){
      const corners=letters.map(v=>{
        const tri=g.from.includes(v)?g.from:g.to,k=tri.indexOf(v);
        return "<"+tri[(k+2)%3]+v+tri[(k+1)%3];
      });
      row=corners.join(" ")+"|"+(letters.length===1?"Triangle angle sum":formula.includes("90^")?"Right angles":"Equal angles");
    }else if(!formula.includes("\\sim")){
      row=pairs(g,true).filter((_,i)=>g.measure?.[i]).flatMap(x=>x.reverse()).join(" ")+"|Compare corresponding sides";
    }
  }
  const [keys="",reason=""]=(row||"").split("|");
  return {keys:words(keys),reason};
}
function markProof(g,detail,f){
  const {keys,reason}=detail;
  let art="";
  keys.forEach((key,i)=>{
    const col=accents[i%4],u=ease((f-i*.44/keys.length)*2.25);
    if(!u)return;
    const pts=[...key.replace(/^[<#]/,"")].map(k=>g.pts[k]);
    if(key[0]==="#"){
      art+=group(polygon(pts,col,.24,4),u);
    }else if(key[0]==="<"){
      const [a,b,c]=pts,dist=p=>Math.hypot(...sub(p,b));
      const x=Math.atan2(a[1]-b[1],a[0]-b[0]),y=Math.atan2(c[1]-b[1],c[0]-b[0]);
      const d=Math.atan2(Math.sin(y-x),Math.cos(y-x));
      const right=Math.abs(Math.abs(d)-Math.PI/2)<.002;
      const r=Math.min(Math.min(dist(a),dist(c))*.34,right?22:Math.min(60,32/Math.abs(d)+12));
      const v=polar(r,x/rad),w=polar(r,(x+d*(right?1:u))/rad);
      const p=add(b,v),q=add(b,w);
      const path="M"+xy(p)+(right?"L"+xy(add(p,w))+"L":"A"+r+" "+r+" 0 0 "+(d>0?1:0)+" ")+xy(q);
      art+=group('<path d="'+path+'L'+xy(b)+'Z" fill="'+col+'" fill-opacity=".32"/><path d="'+path+'" stroke="white" stroke-width="9" fill="none"/><path d="'+path+'" stroke="'+col+'" stroke-width="5.5" fill="none"/>',u);
    }else{
      const [a,b]=pts,end=mix(a,b,u);
      const w=keys.length>2?9-i*.85:8-i*2;
      art+=group(line(a,end,col,w+8,.17)+line(a,end,"white",w+3)+line(a,end,col,w),u);
    }
  });
  return {art,caption:group(text([240,362],reason,ink,reason.length>30?17:21),ease(f*5))};
}
function explainProof(id,n,detail,fallback){
  const lines={
    A6:["A in ABC matches B in BDC. Transfer the 45° angle.","The three angles in BDC add to 180°.","Subtract 107° from 180° to find x."],
    A24:["B and D occupy the same position in the two similar triangles.","AB and DE are parallel, so the two interior angles add to 180°.","Each angle is half of 180°."],
    B14:["BC bisects angle ABD, giving two equal angles at B.","AC is perpendicular to BC, and CD is perpendicular to BD."],
    B20:["Both vertical heights meet the base at 90°.","From E, the rays to C and A coincide, as do the rays to D and B."],
    C5:["Compare AD with DB.","Compare BD with CB. The ratio is again 5 to 4.","AD and BC run parallel.","DB cuts the parallel lines AD and BC, making alternate angles equal."],
    C8:["The question gives equal angles at Q and P.","From R, both Q and N lie on the same ray."],
    C17:[null,null,null,null,"The similarity pairs Q with C.","Equal corresponding angles on line BC show that RQ and DC are parallel."],
    C18:["Divide ED by the whole length AD.","Now divide GD by the whole length CD.","Compare 2 times 10 with 3 times 7.","The cross products differ, so the fractions cannot be equal.","The two sides require different scale factors."],
    C21:[null,null,"AB meets BC at 90°, and CD meets DE at 90°.",null,"A in ABC corresponds to C in CDE.","The exterior angle ACD equals the two remote interior angles added together.","Remove the equal angles BAC and DCE from both sides."],
    D1:[null,null,null,null,"A in CBA corresponds to D in ABD.","The exterior angle ACD equals the sum of the two remote interior angles."],
    D4:["The angles at T and S match. Both triangles share the right angle at P."],
    D5:["Subtract the two known angles in PRS from 180°.","The remaining angle at P is 37°.","P in QPS corresponds to R in PRS.","Remove angle RPS from the larger angle QPS."],
    D6:["Subtract RT from the full base QR.","Compare the angle at S with the exterior angle at T.","The two base angles of the equilateral triangle are each 60°."],
    D9:["AE and GC are perpendicular to the same line FD, so they are parallel."],
    D11:["AE and AF are three fifths of AB and AD.",null,"Scale EF up by five thirds to obtain BD.","CG and CH are one third of CB and CD.",null,"Scale BD down by one third to obtain GH."]
  };
  const direct=lines[id]?.[n-3];
  if(direct)return direct;
  const {keys,reason}=detail;
  if(reason==="Triangle angle sum")return "Subtract the other two angles from 180° to find the angle at "+keys[0][2]+".";
  if(reason==="Equal angles"||reason==="Right angles")return "Compare the angles at "+keys[0][2]+" and "+keys[1][2]+".";
  if(reason==="Corresponding sides"&&keys.length>=2)return "Match "+keys[0]+" with "+keys[1]+" and use the same scale factor.";
  if(reason==="Compare corresponding sides")return "Read each pair in the same order. Check whether every ratio agrees.";
  if(reason==="Cross multiply")return "Multiply both sides by the denominators to remove the fractions.";
  if(reason==="Scale factor")return "Use the known ratio to calculate "+keys[0]+".";
  if(reason==="Substitute the lengths")return "Replace the labelled sides with their known lengths.";
  if(reason==="Add the two trapezia")return "Use the average of the parallel sides times the height for each trapezium.";
  return fallback;
}
function proofStyle(g,n,key,f){
  const keys=g.details?.[n]?.keys;
  if(!keys)return;
  const i=keys.findIndex(k=>k===key||k===[...key].reverse().join("")||k[0]==="<"&&k[2]===key);
  if(i<0)return;
  const u=ease((f-i*.44/keys.length)*2.25);
  return {col:accents[i%4],u};
}
function tintFormula(formula,keys){
  const tint=(s,i)=>i<0?s:"\\textcolor{"+accents[i%4]+"}{"+s+"}";
  return formula.replace(/\\angle ([A-Z]{1,3})\b|\b[A-Z]{2}\b/g,(s,a)=>{
    const i=keys.findIndex(k=>a?k==="<"+a||k[0]==="<"&&k[2]===a:k===s||k===s[1]+s[0]);
    return tint(s,i);
  });
}

function measureLabel(g,n,f,k,pos,v,size=17,angleMode=false){
  const focus=proofStyle(g,n,k,f);
  if(focus)return text(pos,v,focus.u>.2?focus.col:ink,size+focus.u*4);
  const sides=!angleMode;
  if(n!==(sides?2:1))return text(pos,v,ink,size);
  const matches=pairs(g,sides);
  let val=text(pos,v,ink,size);
  matches.forEach((pair,i)=>{
    if(!pair.some(a=>a===k||a===[...k].reverse().join("")))return;
    const phase=f*matches.length-i;
    if(phase<=0)return;
    const pulse=Math.sin(Math.PI*Math.min(1,phase));
    val=dot(pos,size+4*pulse,accents[i],.18*pulse)+text(pos,v,accents[i],size+4*pulse);
  });
  return val;
}
// Q1 uses the same rays at B in both triangles. Keep the included angle
// visible through the fit, and draw each length in its fraction colour.
function includedAngle(g,n,f){
  const {A,B,C,D}=g.pts;
  const top="#bb1552",bottom="#274bcc",amber="#b84a00";
  const sweep=(a,b,c,u)=>{
    const t=ease(u*2),end=mix(a,b,t);
    return group(line(a,end,c,19,.17)+line(a,end,"white",12)+line(a,end,c,8+3*Math.sin(Math.PI*t)),t);
  };
  const sector=(a,b,c,r,u)=>{
    const t=ease(u*2),p=add(b,scale(sub(a,b),r/Math.hypot(...sub(a,b))));
    const x=Math.atan2(a[1]-b[1],a[0]-b[0]),y=Math.atan2(c[1]-b[1],c[0]-b[0]);
    const d=t*Math.atan2(Math.sin(y-x),Math.cos(y-x)),q=add(b,polar(r,(x+d)/rad));
    const arc="M"+xy(p)+"A"+r+" "+r+" 0 0 "+(d>0?1:0)+" "+xy(q);
    return group('<path d="'+arc+'L'+xy(b)+'Z" fill="#ffb11a" fill-opacity=".58"/><path d="'+arc+'" fill="none" stroke="'+amber+'" stroke-width="6" stroke-linecap="round"/>',t);
  };
  let s="",footer="";
  if(n===3||n===4){
    const first=n===3,ab=first?top:bottom,base=first?bottom:top;
    s=sweep(B,A,ab,first?f:f-.23)+sweep(B,first?C:D,base,first?f-.23:f);
    s+=group(text([62,157],"6",ab,24),ease(6*f));
    if(first)s+=group(text([78,303],"3",bottom,24),ease((f-.23)*6));
    else footer=group(line([30,327],[414,327],top,3)+line([30,318],[30,336],top,3)+line([414,318],[414,336],top,3)+text([222,357],"BD = 3 + 9 = 12",top,23),ease((f-.2)*4));
  }else if(n===5||n===0){
    const t=n===5?f:1;
    s=sector(A,B,C,55,(t-.12)*1.55);
    footer=group(text([240,356],"Common ∠ at B",amber,23),ease((t-.25)*5));
  }else if(n===7){
    s=sector(C,A,B,48,f)+sector(A,D,B,62,f-.23);
  }else if(n===8){
    s=sector(A,C,D,43,f);
  }
  return {s,footer};
}
function extras(g,n,f){
  const {pts,p,id}=g,step=n-2;
  const t=ease(f*1.6);
  let s="",base="",footer="";
  const stroke=(k,col,w=5)=>k.length>2?polygon(p(k),col,.13,w/2):line(...p(k),col,w);
  for(const k of words(g.lines))base+=stroke(k,ink,2.4);
  for(const k of words(g.right)){
    if(id==='D2'&&(step===1||n===0))continue;
    const [a,b,c]=p(k),unit=x=>scale(sub(x,b),10/Math.hypot(...sub(x,b)));
    const l=add(b,unit(a)),r=add(b,unit(c)),u=add(l,unit(c));
    s+=line(l,u,ink,1.7)+line(u,r,ink,1.7);
  }
  for(const part of words(g.labels)){
    const [key,xy]=part.split("@"),[src,v]=key.split("="),i=src.includes(":")?+src.split(":")[0]:0;
    if(!i||step>=i||n===0&&i<=g.knownStep)s+=group(i?text(xy.split(",").map(Number),v,blue,17):measureLabel(g,n,f,src,xy.split(",").map(Number),v),i&&step===i?t:1);
  }
  if(id==="B20"){
    base+=line([150,301],[150,32],ink,7)+dot([150,30],11,gold)+dot([270,260],5,ink)+line([270,267],[270,284],ink,6);
  }
  if(g.fail!==undefined){
    if(g.from!=="FGH")base+=polygon(g.target,gold,.06,3);
    if(n!==1&&n!==2)footer=text([240,363],id==="B2"&&g.angleValues?"50° ≠ 60°":id==="C18"?"Two different scale factors":"Half of 14 is 7, not 8",gold,19);
  }
  if(id==="B9"&&g.from==="ABC"&&g.measure?.length){
    s+=angle(pts.B,pts.A,pts.C,17)+angle(pts.Z,pts.X,pts.Y,15);
  }
  if(id==="B14"&&step<1){
    s+=angle(pts.A,pts.B,pts.C,30)+angle(pts.C,pts.B,pts.D,30);
  }
  if(id==="D6")base+=stroke("PS",ink,2.5);

  if(id==="C18"&&step>0){
    const z=step===1?"4 : 6":step===2?"7 : 10":"20 ≠ 21";
    s+=group(text([240,306],z,gold,23),t);
  }
  if(id==="B20"&&step===7)s+=group(text([357,297],"0.8 m",blue,18),t);
  if(g.measure&&!g.labels){
    const rows=pairs(g,true);
    g.measure.forEach((pair,j)=>{
      if(!pair)return;
      rows[j].forEach((edge,i)=>{
        const [a,b]=p(edge),mid=mix(a,b,.5),dir=sub(mid,centre(i?g.target:g.points));
        let normal=turn(sub(b,a),Math.PI/2);
        if(normal[0]*dir[0]+normal[1]*dir[1]<0)normal=scale(normal,-1);
        const pos=add(mid,scale(normal,18/Math.hypot(...normal)));
        s+=measureLabel(g,n,f,edge,pos,pair[i]);
      });
    });
  }
  if(g.angleValues)Object.values(pts).forEach((v,i)=>{
    const d=sub(centre(i<3?g.points:g.target),v);
    s+=measureLabel(g,n,f,Object.keys(pts)[i],add(v,scale(d,Math.min(.56,41/Math.hypot(...d)))),g.angleValues[i],15,true);
  });
  if(id==="D2"&&(step===1||step===2||n===0)){
    const {P,S,R}=pts;
    const both=step===1||n===0;
    // The square belongs inside the wedge, never along the full leg.
    if(both){
      [P,S].forEach(([x,y],i)=>{
        const u=step===1?ease((f-.18*i)*2.5):1;
        const c=i?blue:rose;
        const side=29*(.6+.4*u);
        s+=group(`<rect x="${x}" y="${y}" width="${side}" height="${side}" fill="${c}" fill-opacity=".23"/>
          <path d="M${x},${y+side}h${side}v${-side}" fill="none" stroke="white" stroke-width="10"/>
          <path d="M${x},${y+side}h${side}v${-side}" fill="none" stroke="${c}" stroke-width="6"/>`
          +text([x+61,y+33],"90°",c,22),u);
      });
    }
    if(step===2||n===0){
      const u=n===0?1:ease(f*2);
      const [x,y]=R,theta=Math.atan2(pts.T[1]-y,x-pts.T[0])*u;
      const end=add(R,[-74*Math.cos(theta),74*Math.sin(theta)]);
      s+=group(`<path d="M${xy(R)}h-74 A74 74 0 0 0 ${xy(end)}Z" fill="#ffaf16" fill-opacity=".53"/>
        <path d="M${x-74},${y} A74 74 0 0 0 ${xy(end)}" fill="none" stroke="${gold}" stroke-width="6"/>`,u);
    }
    footer=group(text([240,345],step===1?"Right angles at P and S":step===2?"Common ∠ at R":"Two equal angle pairs (AA)",ink,21),ease(f*4));
  }else if(id==="D1"&&(n>=3||n===0)){
    const detail=includedAngle(g,n,f);
    s+=detail.s;footer=detail.footer;
  }else if(n>=3&&!g.details?.[n]){
    const key=g.focus?.[step-1]||"";
    words(key).forEach((k,i)=>{s+=group(stroke(k,accents[i%4]),t)});
    if(id==="D8"&&step===6)s+=group(stroke("EH",gold),t);
    if(id==="D5"&&step>=4)s+=group(angle(pts.Q,pts.P,pts.R,18),step===4?t:1);
    if(id==="C21"&&step===7)s+=group(angle(pts.A,pts.C,pts.E,20),t);
  }
  if(n===-1){
    const list=pairs(g,true).map((row,i)=>[row,g.measure[i]]).filter(x=>x[1]);
    const phase=Math.min(list.length-.0001,f*list.length),j=Math.floor(phase);
    const [[a,b],[v,w]]=list[j],u=ease((phase-j)*1.6);
    s+=group(stroke(a,rose,6)+group(stroke(b,g.fail===j?gold:blue,6),u),ease((phase-j)*6));
    const k=Math.max(...list.flatMap(x=>x[1]));
    footer=text([52,353],a+"  "+v,rose,16)+line([102,353],[102+248*v/k,353],rose,7)
      +text([52,380],b+"  "+w,blue,16)+line([102,380],[102+248*(v+(w-v)*u)/k,380],blue,7)
      +text([413,366],g.fail===j?"≠ k":"× k",g.fail===j?gold:blue,20);
  }
  if(n===-1)footer=group(footer,ease(f*9));
  return {s,base,footer};
}


function logo(m){
  const cues=["The outer diameter includes both straight sections and the opening.","Trace the outer arc, the inner arc and the two straight sections.","Add the two arcs before adding the straight lengths.","Enlarge a copy until the outer radius reaches 66 cm.","Every piece of the boundary grows sixfold.","Distribute the scale factor to both terms."];
  return {...m,duration:()=>1900,describe:i=>cues[i],paint(i,f){
    const u=i<3?0:i===3?ease(f*1.3):1;
    function emblem(x,y,k,a){
      const pieces=["M-110 0 A110 110 0 0 0 110 0","M-40 0 A40 40 0 0 0 40 0","M-110 0H-40","M40 0H110"];
      return group(`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-110 0 A110 110 0 0 0 110 0 H40 A40 40 0 0 1 -40 0Z" fill="#d7e7f3" stroke="${ink}" stroke-width="2" vector-effect="non-scaling-stroke"/>`+pieces.map((d,j)=>`<path d="${d}" pathLength="1" fill="none" stroke="${[rose,blue,gold,gold][j]}" stroke-width="4" vector-effect="non-scaling-stroke" stroke-dasharray="1" stroke-dashoffset="${i===0?1:i===1?1-ease(f*4-j):0}"/>`).join("")+"</g>",a);
    }
    const big=i<3?1.55:1.55-(1.55-1.57/6)*u;
    let s=emblem(240-181*u,127,big,1);
    if(i<3)s+=["7","8","7"].map((v,j)=>{const u=i===0?Math.sin(Math.PI*Math.max(0,Math.min(1,f*3-j))):0,x=240+116*(j-1);return line([x-53,127],[x+53,127],accents[j],6,u)+text([x,100],v,i===0?accents[j]:ink,21+5*u)}).join("");
    else s+=emblem(240+48*u,127,1.55+.02*u,u);
    s+=text([240,351],i<3?"7 + 8 + 7 = 22 cm":"Radius   11 cm   →   66 cm",ink,20);
    if(i>=3)s+=group(text([59,95],"X",rose)+text([288,95],"Y",blue)+text([240,56],"× 6",gold,24),u);
    return `<svg class="j20-art jm17-art" viewBox="0 0 480 396" role="img" aria-label="Scale the perimeter of the logo">${s}</svg>`;
  }};
}
function deck(m,id,j){
  const g=build(m,id,j),frames=[],eq=[];
  if(g.from==="FGH"){
    const cues=["Compare the sides in order. Do all three lengths halve?","If the scale were one half, KM would be 7. It is 8.","Align FG with LK at half size. The image of H misses M.","The third ratio differs, so no single scale factor works."];
    return {frames:cues.map((c,i)=>[g,i,c,j]),parts:["(a)","(b)","(c)","(d)","(e)","(f)"],
      note:"Check whether one scale factor works for all three pairs of sides.",
      eq:[r`@6/12@=@5/10@\ne@8/14@`,r`14\times@1/2@=7\ne8`,r`KM^{\prime}=7\ne KM`,r`\triangle FGH\not\sim\triangle LKM`]};
  }
  const tri=g.from.length===3?"\\triangle ":"";
  const start=tri+g.from+"\\longrightarrow "+tri+g.to;
  const caption=id==="C18"?"Keep D fixed. CD shrinks to GD, but A misses E.":g.fail!==undefined?"Test a scaled copy against the orange outline.":g.flip?"Flip and scale the copy to align the matching vertices.":"Move the copy into position. Keep its shape unchanged.";
  function frame(n,s,c){frames.push([g,n,c,j]);eq.push(s)}
  const trial=id==="C18"?r`6\times@7/10@=4.2\ne 4`:g.fail!==undefined?r`\angle P=50^\circ\ne60^\circ=\angle S`:start;
  frame(0,trial,caption);
  frame(1,pairTex(g,false),g.fail!==undefined?"Test the proposed vertex pairing.":"Match the highlighted vertices in order.");
  frame(2,pairTex(g,true),g.fail!==undefined?"Compare the proposed pairs. Look for the mismatch.":"Follow the matching sides, one pair at a time.");
  if(g.measure?.length&&!(id==="B14"&&j===0)){
    const list=g.measure.map((pair,i)=>pair&&[pairs(g,true)[i],pair]).filter(Boolean);
    const [[a,b],[x,y]]=list[0];
    g.scaleRows=list.map(([[src,dest],[v,w]])=>`${src}:\\;${v}\\times ${g.k}${Math.abs(w/v-y/x)>.00001?"=7\\ne 8":"="+w}`);
    frame(-1,"k="+`@${b}/${a}@=@${y}/${x}@=`+g.k,g.fail!==undefined?"Test the proposed factor on every pair.":"Watch each original length change by the same factor.");
  }
  const proof=g.eq||m.eq;
  proof.forEach((s,i)=>{
    let cue=g.note;
    if(g.focus){
      const edges=words(g.focus[i]).filter(k=>k.length===2);
      if(i<proof.length-1&&edges.length)cue="Follow "+edges.join(" and ")+" in the highlighted calculation.";
    }

    if(id==="D9"&&j===1)cue="Match the perpendicular DF with AB. Multiply across to recover the rectangle area.";
    if(id==="D11"&&i===3){
      const other=build(m,id,1);
      other.knownStep=4;
      frames.push([other,0,"Now shrink CBD about C to the smaller triangle CGH.",j]);
      eq.push(r`\triangle CBD\longrightarrow\triangle CGH`);
    }
    if(id==="D11"&&i>=3){frames.push([frames.at(-1)[0],i+3,cue,j]);eq.push(s)}
    else frame(i+3,s,cue);
  });
  const parts=id==="B2"||id==="B9"?["(a)","(b)","(c)","(d)","(e)","(f)"]:id==="B10"?["ABC → QRP","DEF → QRP"]:null;
  return {frames,eq,parts,note:g.note};
}

export function lesson17(m,selected=0){
  if(!/^17[ABCD]/.test(m.id))return null;
  // The earlier edition omitted the rectangle question, shifting D9–D11.
  const legacy={"D9:PQR":"D10","D10:AEF":"D11","D11:ADE":"D12"};
  const id=legacy[m.id.slice(2)+":"+m.v?.[0]]||m.id.slice(2);
  if(id==="D3")return logo(m);
  if(id[0]!=="A"){
    if(!diagrams[id]&&!["B2","B9","B10"].includes(id))return null;
    const d=deck(m,id,selected);
    return player({...m,id:'17'+id,parts:d.parts,note:d.note},0,d.frames,d.eq,selected);
  }
  const q=Number(m.id.slice(3)),frames=[],eq=[];
  {
    const part=q===2?selected:0;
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
  return player({...m,parts:q===2?["(a)","(b)","(c)"]:null},q,frames,eq,selected);
}
function player(m,q,frames,eq,selected){
  // Separate the proof and its applications. Each section retains its own
  // geometry indices, so jumping to (b) does not replay the proof of (a).
  const cuts={A16:[3],A24:[3],B14:[3],C8:[3],C17:[4],C21:[4],D1:[4],D2:[3],D4:[2,5],D5:[4],D9:[3]}[m.id.slice(2)];
  if(cuts){
    const lo=selected?cuts[selected-1]:0,hi=cuts[selected]??Infinity;
    m.parts=["(a)","(b)","(c)"].slice(0,cuts.length+1);
    const keep=([,n])=>n<3||n-3>=lo&&n-3<hi;
    eq=eq.filter((_,i)=>keep(frames[i]));
    frames=frames.filter(keep);
  }
  // Compare first. Check the fit immediately before the inference or application.
  if(frames[0][0].from!=="FGH"){
    const g=frames[0][0];
    const order=frames.map((_,i)=>i).slice(1);
    if(!g.angleValues&&q!==6) [order[0],order[1]]=[order[1],order[0]];
    // In a proof, test the fit after the evidence. For a given similarity,
    // show the fit before applying it to the unknown lengths or angles.
    let at=order.findIndex(i=>frames[i][1]>=3&&eq[i].includes("\\sim"));
    if(at<0)at=order.findIndex(i=>frames[i][1]>=3);
    if(at<0)at=order.length;
    g.knownStep=Math.max(0,...order.slice(0,at).map(i=>frames[i][1]-2));
    order.splice(at,0,0);
    // D11 compares a second, smaller triangle using a new pair of ratios.
    const second=order.findIndex(i=>i!==0&&frames[i][1]===0);
    if(second>0 && g.id==="D11") [order[second],order[second+1]]=[order[second+1],order[second]];
    frames=order.map(i=>frames[i]);
    eq=order.map(i=>eq[i]);
  }
  if(m.id==="17D2"&&!selected){
    const g=frames[0][0];
    frames.splice(2,frames.length-2,
      [g,3,"The squares mark right angles at P and S.",0],
      [g,4,"Both triangles share the angle at R.",0],
      [g,0,"Two pairs of equal angles prove similarity. Shrink the copy about R.",0]);
    eq.splice(2,eq.length-2,
      r`\textcolor{#bb1552}{\angle QPR}=\textcolor{#305dc1}{\angle TSR}=90^\circ`,
      r`\angle PRQ=\angle SRT\quad\text{(common }\angle\text{)}`,
      r`\triangle PQR\sim\triangle STR\quad\text{(AA)}`);
    m.note="Compare the two marked right angles, then look at R.";
  }
  if(m.id==="17D1"&&!selected){
    const g=frames[0][0];
    const proof=[
      [3,r`@\textcolor{#bb1552}{AB}/\textcolor{#274bcc}{CB}@=@\textcolor{#bb1552}{6}/\textcolor{#274bcc}{3}@=2`,"AB is twice CB."],
      [4,r`@\textcolor{#bb1552}{BD}/\textcolor{#274bcc}{BA}@=@\textcolor{#bb1552}{12}/\textcolor{#274bcc}{6}@=2`,"Add BC and CD. BD is twice BA."],
      [5,r`\angle ABD=\angle CBA\quad\text{(common }\angle\text{)}`,"BC and BD point along the same ray. Both angles use BA."],
      [0,r`\triangle ABD\sim\triangle CBA\quad\text{(SAS)}`,"Both ratios are 2 and the included angle is shared. Flip and halve the copy."]
    ];
    frames.splice(2,frames.length-2,...proof.map(([n,,cue])=>[g,n,cue,0]));
    eq.splice(2,eq.length-2,...proof.map(([,v])=>v));
    m.note="Compare the two pairs of sides meeting at B and the angle between them.";
  }

  // Fold the overlay into its conclusion or first application. A failed
  // comparison retains its own numerical prediction before the verdict.
  const id=m.id.slice(2);
  if(frames[0][0].from!=="FGH" && !(["D1","D2"].includes(id)&&!selected)){
    for(let i=frames.length-2;i>=0;i--){
      const [g,n]=frames[i];
      if(n!==0||g.fail!==undefined||frames[i+1][0]!==g)continue;
      frames[i+1][4]=true;
      frames.splice(i,1);eq.splice(i,1);
    }
    frames.forEach(([g,n,_,j],i)=>{
      if(n<3)return;
      const detail=proofDetail(g,id,j,n,eq[i]);
      const test=proofTests[id],reason=Array.isArray(test)?test[j]:test;
      if(reason&&eq[i].includes("\\sim")){
        eq[i]=eq[i].split("\\quad")[0]+"\\quad\\text{("+reason+")}";
        frames[i][2]=({AA:"Two pairs of equal angles establish similarity.",SSS:"All three pairs of sides have the same ratio.",SAS:"Two proportional sides enclose equal angles."})[reason];
        if(!detail.reason)detail.reason=reason;
      }else if(detail.reason){
        frames[i][2]=explainProof(id,n,detail,frames[i][2]);
      }
      if(detail.reason.startsWith("Common ∠")&&!eq[i].includes("common")&&!eq[i].includes("\\sim"))
        eq[i]+="\\quad\\text{(common }\\angle\\text{)}";
      if(detail.reason){
        (g.details??={})[n]=detail;
        eq[i]=tintFormula(eq[i],detail.keys);
      }
    });
  }
  function renderFrame(i,f){
    const [g,n,,part,fit]=frames[i];
    const fitShown=frames.slice(0,i+1).some(([shape,step,,,merged])=>shape===g&&(step===0||merged));
    if(!fit)return draw(g,q,n,f,part,fitShown);
    const t=Math.min(1,f/.56),u=Math.max(0,(f-.49)/.51);
    if(!u)return draw(g,q,0,t,part,true);
    const result=draw(g,q,n,u,part,true);
    const blend=ease(u*4);
    return blend===1?result:group(draw(g,q,0,t,part,true),1-blend)+group(result,blend);
  }
  return {...m,eq,describe:i=>frames[i][2],
    pairRow(i,math){
      const [g,n]=frames[i];
      if(g.from==="FGH"){
        if(n)return "";
        const rows=[r`@LK/FG@=@6/12@=@1/2@`,r`@LM/FH@=@5/10@=@1/2@`,r`@KM/GH@=@8/14@=@4/7@`];
        return '<span style="display:grid;gap:8px">'+rows.map((v,j)=>`<span data-match="${j}" style="color:${accents[j]};border-radius:8px;padding:5px">${math(v)}</span>`).join("")+"</span>";
      }
      if(n===-1)return `<span style="display:grid;gap:5px"><span>${math(eq[i])}</span>${g.scaleRows.map((v,j)=>`<span data-match="${j}" style="min-width:0;border-radius:8px">${math(v)}</span>`).join("")}</span>`;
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
    duration:i=>frames[i][4]?3000:m.id==="17D1"&&!selected&&i===5?2300:frames[i][0].from==="FGH"?(i===2?2200:i?1850:3150):frames[i][1]===-1?Math.max(1450,frames[i][0].measure.filter(Boolean).length*950):[1450,740*frames[i][0].from.length,790*frames[i][0].from.length][frames[i][1]]||2100,
    paint(i,f){
      const [g,n,cue,part]=frames[i];
      let inside=renderFrame(i,f);
      if(i&&f<.16){
        const [old,j,,p]=frames[i-1],a=ease(f/.16);
        inside=group(renderFrame(i-1,1),1-a)+group(inside,a);
      }
      return `<svg class="j20-art jm17-art" viewBox="0 0 480 396" role="img" aria-label="${cue}">${inside}</svg>`;
    }
  };
}
