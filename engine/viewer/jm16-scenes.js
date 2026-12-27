// Deterministic SVG scenes. A seek, a replay and a paused step use the same clock.
const ink="#172f50",red="#bc1747",blue="#2856bf",orange="#ba5008",violet="#7040ab",gold="#ffc440";
const colors=[red,blue,orange,violet],pale=["#ffebef","#e3edff","#fff0ce","#f1e8ff"];
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join("");
const group=(art,x=0,y=0,k=1,a=1)=>a<=0?"":`<g transform="translate(${x} ${y}) scale(${k})" opacity="${a}">${art}</g>`;
const text=(x,y,v,c=ink,size=21,anchor="middle")=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" font-weight="650">${v}</text>`;
const box=(x,y,w,h,c,r=6,line="none",sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${line}" stroke-width="${sw}"/>`;
const path=(d,c,w=2,fill="none")=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const title=v=>text(260,27,v,ink,v.length>29?21:25);
const badge=(v,c=blue)=>box(32,346,456,46,"white",12)+text(260,368,v,c,v.length>29?18:22);
const rate=(i,f,s)=>i>s?1:i<s?0:f;
const stagger=(t,j,n)=>ease((t-.74*j/n)/.26);
const fruit=(kind)=>{
  const apple=kind===0,c=["#df3151","#ff8a16","#ffbf22"][kind];
  return (apple?path("M0 -9C-15 -19 -20 5 -9 13Q-5 16 0 13Q6 16 10 11C20 -6 11 -16 0 -9Z","#be193f",1.3,c):kind===1?dot(0,1,14,c):path("M-9 -9Q4 -19 13 -4Q18 15 -7 14Q-17 9 -9 -9Z","#ef9207",1.4,c))
    +path("M0 -9L-2 -16","#753f20",2.5)+path("M0 -11Q0 -20 12 -18Q9 -10 0 -11Z","#247146",1,"#489958")+path("M-9 0Q-9 -4 -6 -5","#fff3cc",2.7);
};
function carton(kind){
  const c=["#cf224d","#f87b16","#e6a009"][kind];
  return path("M-14 -19L-8 -29H12L17 -19Z",c,1,c)+box(-9,-32,21,4,c,1)
    +box(-14,-19,27,43,"#fffdf3",1,c)+path("M13 -19H18V20L13 24Z",c,1,c)
    +box(-13,14,25,9,c,0)+group(fruit(kind),0,-2,.72)+path("M-13 -14H12",c,2);
}
function orchard(i,f){
  const a=rate(i,f,0),b=rate(i,f,1),c=rate(i,f,2),d=rate(i,f,3);
  let art=title("One batch and a double batch")+box(10,59,240,271,"white",15)+box(270,59,240,271,"white",15);
  for(let side=0;side<2;side++){
    const x=130+side*260,t=side?b:a;
    art+=text(x,85,side?"6 oranges":"3 oranges",orange);
    art+=many(side?6:3,j=>group(fruit(1),x+(j-(side?2.5:1))*34,123,1,stagger(t,j,side?6:3)));
    const count=side?40:20;
    art+=text(x,161,side?(c===1?"40 apples":"How many apples?"):"20 apples",red,19);
    if(side)art+=many(8,j=>{
      const v=stagger(d,j,8);
      return group(path("M-53 0H53L48 14H-48Z","#915025",1.5,"#d89b56")+box(-54,-2,108,5,"#8e4920",2),x+(j%2?55:-55),197+Math.floor(j/2)*35+9*(1-v),1,v);
    });
    art+=many(count,j=>{
      const v=stagger(side?c:a,j,count);
      return group(fruit(0),x+(j%10-4.5)*21+(side?(j%10<5?-2:2):0),192+Math.floor(j/10)*35-6*(1-v)-(side?9*Math.sin(Math.PI*stagger(d,Math.floor(j/5),8)):0),.65,v);
    });
  }
  return art+badge(i===3?Math.floor(d*8)+" baskets of 5":i===2?"Double the apples too":i===1?"3 oranges × 2":"One basket holds 5 apples",red);
}
function juice(i,f){
  let art=title("Fruit punch")+text(260,62,i?"1 carton represents 100 mL":"Each carton holds the same amount",blue,19);
  ["Apple","Orange","Mango"].forEach((name,k)=>{
    const n=[7,10,3][k],y=94+k*85,t=rate(i,f,[0,2,3][k]);
    art+=text(25,y,name,colors[k],20,"start")+text(493,y,k===0?"700 mL":t===1?n*100+" mL":n+" parts",ink,20,"end");
    art+=many(n,j=>{
      const x=54+j*45,a=stagger(t,j,n);
      return box(x-14,y+19,29,38,"#fff",3,"#cbd4e1",1.6)+group(carton(k),x,y+41+6*(1-a),.84,a);
    });
    if(i===1&&k===0)art+=group(box(32,y+8,46,61,"none",8,blue,3),0,0,1,ease(f*2));
  });
  return art+badge(["7 equal cartons · 700 mL","700 mL shared equally among 7","10 cartons of 100 mL","3 cartons of 100 mL"][i]);
}
function shares(i,f,parts,labels,unit,order,unitName=""){
  const max=Math.max(...parts),w=Math.min(52,348/max);
  let art=title("How much is one part?");
  parts.forEach((n,k)=>{
    const y=92+k*88,s=order.indexOf(k),t=rate(i,f,s===0?0:s+1);
    art+=text(18,y-23,labels[k],colors[k],21,"start")+text(496,y-23,s===0||t===1?n*unit+unitName:"?",colors[k],21,"end");
    art+=many(n,j=>{
      const x=22+j*w,v=stagger(t,j,n),known=rate(i,f,s===0?1:s+1);
      return box(x,y,w-3,41,"white",5,"#bdcddd",1)+box(x,y+41*(1-v),w-3,41*v,colors[k],4)+group(text(x+(w-3)/2,y+20,unit,"white",18),0,0,1,Math.min(v,stagger(known,j,n)));
    });
  });
  return art+badge(i===0?parts[order[0]]+" parts = "+parts[order[0]]*unit+unitName:"1 part = "+unit+unitName);
}
function ratioTable(i,f,names,rows,join,phase){
  const common=rows.map(row=>row[join]),gcd=(a,b)=>b?gcd(b,a%b):a;
  const lcm=common[0]*common[1]/gcd(...common),factors=common.map(v=>lcm/v);
  const [second,focus,scaleA,scaleB,finish]=phase;
  const start=rate(i,f,focus),end=rate(i,f,finish);
  let art=title("Match the "+names[join]+" column")+box(22,60,476,258,"white",14);
  const X=k=>183+k*119;
  art+=group(box(X(join)-50,65,100,180,"#fff2cc",10,"#d67a00",3),0,0,1,ease(start*3));
  names.forEach((s,k)=>art+=text(X(k),91,s,colors[k],26));
  const result=[0,0,0];
  rows.forEach((row,j)=>{
    let v=text(81,148+j*67,row.map((a,k)=>a?names[k]:"").filter(Boolean).join(" : "),ink,20);
    const scale=rate(i,f,j?scaleB:scaleA),k=factors[j];
    row.forEach((a,col)=>{
      if(!a)return;
      result[col]=a*k;
      const t=k===1?0:ease(scale),x=X(col),y=148+j*67;
      v+=group(text(x,y-17*t,a,colors[col],28),0,0,1,1-t)+group(text(x,y+17*(1-t),a*k,colors[col],28),0,0,1,t);
    });
    art+=group(v,0,0,1,ease(rate(i,f,j?second:0)*3));
  });
  art+=group(path("M39 250H480","#bacadd")+text(80,283,names.join(":"),ink,18)+result.map((a,k)=>group(text(X(k),283,a,colors[k],28),0,0,1,stagger(end,k,3))).join(""),0,0,1,ease(end*4));
  if(i===focus&&focus!==finish&&finish>1){
    const multiples=common.map(n=>Array.from({length:lcm/n},(_,k)=>(k+1)*n).join(", "));
    art+=group(text(260,280,multiples.join("    •    "),blue,18),0,0,1,ease((f-.18)*2));
  }
  const msg=i>=finish?result.join(" : "):i<focus?"Keep each letter in its own column":i===focus?"LCM of "+common.join(" and ")+" = "+lcm:i===scaleA&&factors[0]!==1?"Top row × "+factors[0]:"Bottom row × "+factors[1];
  return art+badge(msg);
}

// Aligned columns keep earlier ratios in place when the common term changes.
const tables={
 C38:[["x","y","z"],[[7,3,0],[0,4,1]],1,[1,2,3,4,5]],
 C42:[["x","y","z"],[[5,2,0],[0,4,15]],1,[2,3,4,4,5]],
 C44:[["x","y","z"],[[5,12,0],[0,3,10]],1,[1,2,3,3,4]],
 B34:[["a","b","c"],[[1,4,0],[3,0,5]],0,[1,2,3,3,4]],
 B37:[["a","b","c"],[[5,4,0],[0,3,7]],1,[1,2,3,4,5]],
 B53:[["A","B","C"],[[3,0,5],[0,2,1]],2,[1,2,3,3,4]]
};
const raw=String.raw;
const steps={
 C1:[raw`3:20=6:5b`,raw`6\div3=2`,raw`5b=2(20)=40`,raw`b=@40/5@=8`],
 C7:[raw`5u=25`,raw`u=@25/5@=5`,raw`a=3(5)=15`,raw`b=8(5)=40`],
 C10:[raw`7u=700\,\text{mL}`,raw`u=@700/7@=100\,\text{mL}`,raw`10u=1000\,\text{mL}`,raw`3u=300\,\text{mL}`],
 C38:[raw`7y=3x\Rightarrow x:y=7:3`,raw`4z=y\Rightarrow y:z=4:1`,raw`\operatorname{lcm}(3,4)=12`,raw`x:y=7:3=28:12`,raw`y:z=4:1=12:3`,raw`x:y:z=28:12:3`],
 B34:["a:b=1:4","a:c=3:5",raw`\operatorname{lcm}(1,3)=3`,"a:b=3:12","a:b:c=3:12:5"],
 B37:["a:b=5:4","b:c=3:7",raw`\operatorname{lcm}(4,3)=12`,"a:b=15:12","b:c=12:28","a:b:c=15:12:28"],
 B53:["A:C=3:5","B:C=2:1",raw`\operatorname{lcm}(5,1)=5`,"B:C=10:5","A:B:C=3:10:5",raw`90\div18=5`,"A=15,\\ B=50",raw`50-15=35\ne40`],
 C44:["x:y=5:12","y:z=3:10",raw`\operatorname{lcm}(12,3)=12`,"y:z=12:40","x:y:z=5:12:40",raw`@40-12/2(5)+12@`,"@28/22@=@14/11@"]
};
const prompts={
 C1:["Count 3 oranges and 20 apples. Each basket will hold 5 apples.","Copy the oranges to make a second batch.","Each batch needs its own 20 apples. Count both batches.","Pack the 40 apples in groups of five. Count the baskets."],
 C7:["Look at c first. Five equal parts together make 25.","Share 25 equally among those five boxes.","Give a three boxes worth 5 each.","Give b eight boxes of the same size."],
 C10:["Represent 700 mL of apple juice with seven equal cartons.","How much juice fills just one carton?","Fill ten orange juice cartons to the same level.","Count three more cartons for the mango juice."],
 C38:["Three copies of x equal seven copies of y. So x is the larger share.","One y is four copies of z. Put y in the middle again.","The two y entries must match. Find the smallest multiple of both.","Multiply both entries in the first row by 4.","Multiply both entries in the second row by 3.","Read across once. The shared y counts only once."]
};
function grid(x,y,n,cols,w,h,c,t=1,draw){
  return many(n,j=>{
    const u=stagger(t,j,n);
    return group(draw?draw(j):box(0,0,w-3,h-3,c,3),x+j%cols*w,y+Math.floor(j/cols)*h+(1-u)*6,1,u);
  });
}
function tableScene(id,i,f){
  if(id==="B33"){
    const r=Math.floor(i/2);
    return ratioTable(i%2,f,["a","b","c"],[[[1,2,0],[0,2,7]],[[4,0,5],[0,1,5]],[[2,0,9],[0,4,9]]][r],r===0?1:2,[0,0,0,0,1]);
  }
  const [names,rows,col,phase]=tables[id];
  if(i>phase[4]){
    if(id==="B53")return i===5?title("18 equal shares")+grid(43,100,18,6,74,59,blue,f,j=>box(0,0,68,52,colors[j<3?0:j<13?1:2])+text(34,26,5,"white"))+badge("90 shared among 18 parts"):strips(i-6,f,"Compare A and B",[[["A",15,3],["B",50,10]],[["A",15,3],["Extra",35,7],["B",50,10]]],["5 in each part","The gap is 35, not 40"]);
    if(id==="C42")return strips(0,f,"Order by length",[[["y",4],["x",10],["z",15]]],["Smallest to largest"]);
    return strips(i-5,f,"Use the combined ratio",[[["z",40],["y",12],["2x + y",22]],[["z − y",28,14],["2x + y",22,11]]],["Remove 12 from 40","Group both lengths in twos"]);
  }
  if(id==="C42"&&i===0)return title("Equal fractions")+["x","5y","z"].map((v,k)=>group(box(0,0,120,138,pale[k])+text(60,40,[2,4,3][k],colors[k],29)+path("M28 70H92",ink)+text(60,98,v,colors[k],28),28+k*172,121,1,stagger(f,k,3))).join("")+text(174,190,"=")+text(346,190,"=")+badge("Compare adjacent fractions");
  return ratioTable(i,f,names,rows,col,phase);
}
// Each row uses the same scale within a frame. Cells are actual equal parts.
function strips(i,f,heading,frames,cues){
  const data=frames[i],max=Math.max(...data.map(a=>a[1])),prev=frames[i-1]||[];
  return title(heading)+data.map(([label,v,n,display],k)=>{
    const y=62+(k+.5)*264/data.length,old=prev.find(a=>a[0]===label),t=ease(f*1.5);
    const w=456*v/max,from=old?456*old[1]/Math.max(...prev.map(a=>a[1])):0;
    const c=colors[k];
    return text(32,y-25,label,ink,20,"start")+box(32,y,456,32,"#dbe4ee",5)
      +box(32,y,from+(w-from)*t,32,c,5)+group(box(32,y,w,32,"none",5,c,3),0,0,1,Math.sin(f*Math.PI))
      +many(Math.min(39,(n||1)-1),j=>group(path(`M${32+w*(j+1)/n} ${y}v32`,"white",2.5),0,0,1,ease((f-.32)*2.3)))
      +group(text(486,y-25,display??v,c,21,"end"),0,0,1,t);
  }).join("")+badge(cues[i]);
}
function distance(i,f,heading,labels,segments,cues){
  const max=segments.reduce((a,b)=>a+b,0);
  let art=title(heading),x=32;
  segments.forEach((v,k)=>{
    const w=456*v/max,t=rate(i,f,k);
    art+=box(x,147,w,44,"#dce4ee",1)+box(x,147,w*t,44,colors[k],1)
      +path("M"+x+" 139v60",ink,2)+group(text(x+w/2,81,labels[k],colors[k],w<77?15:20),0,0,1,ease(t*3));
    if(i===k||k===segments.length-1&&i>k){
      const dx=x+w*t;
      art+=group(box(-26,-33,52,25,blue,5)+box(-18,-29,13,10,"white",2)+box(0,-29,16,10,"white",2)+dot(-14,-7,6,ink)+dot(14,-7,6,ink),dx,146,.88);
    }
    x+=w;
  });
  return art+text(32,216,"Start",ink,17,"start")+text(488,216,"Finish",ink,17,"end")+group(text(260,279,cues[i],blue,22),0,0,1,ease(f*2))+badge(i<segments.length?"Trace each section":"Use the whole journey",ink);
}
function magnify(id,i,f){
  const bug=id==="C16",k=bug?200:7;
  const body=path("M27 -44L50 0 27 44M70 -48L85 0 70 48M117 -45L110 0 117 45M145 0L169 -30M145 0L171 29",ink,5)
    +box(0,bug?-31:-9,136,bug?62:18,blue,30)+dot(140,0,19,ink)+path("M157 0H179",ink,3)
    +(bug?many(4,j=>dot(33+39*(j%2),j<2?-15:15,7,"#9cc8ff")):path("M101 -4Q25 -84 27 -35Q35 -9 101 -4M101 4Q25 84 27 35Q35 9 101 4",ink,2,"#bce3fe"));
  const v=rate(i,f,1),w=395*(1+(k-1)*v)/k;
  return title(bug?"Beetle under a lens":"Mosquito drawing")+group(body,58,191,w/180)
    +path("M58 301H453",ink,3)+many(11,j=>path(`M${58+39.5*j} 301v11`,ink))
    +text(260, 70,bug?"0.9 mm in real life":"0.4 cm in real life",ink,19)
    +badge(i===0?"Start at actual size":i===1?"Magnification × "+k:bug?"180 mm on paper":"2.8 cm on paper");
}
function room(big,i,f){
  const [w,h]=big&&i<2?[294,252]:[320,240],x=(520-w)/2,y=205-h/2;
  const j=i-(big?2:0),real=j>=0;
  let art=title(big?"From floor plan to carpet":"Scale the room")+box(x,y,w,h,"white",1,ink,3);
  if(j>=2&&(!big?j===3:true))art+=grid(x,y,48,8,40,40,"#a2b9fb",j===(big?2:3)?f:1);
  art+=path("M"+x+" "+y+"h"+(w*(j<=0&&i===0?f:1)),red,6)
    +path("M"+x+" "+y+"v"+(h*(j===1?f:1)),blue,6)
    +text(260,y-18,real?(big?"8 m":"3.2 m"):"10.5 cm",red,19)+text(x-43,198,real?(j===0?"3 cm":big?"6 m":"2.4 m"):"9 cm",blue,18);
  if(!big&&j===2||big&&i===0)art+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${violet}" stroke-width="7" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-f}"/>`;
  if(j>=2)art+=group(box(142,170,236,60,"white",10)+text(260,200,i===5?"$15,600":big?"48 m²":j===2?"11.2 m":"7.68 m²",ink,26),0,0,1,ease((f-.5)*2));
  return art+badge(big?["Trace all four walls","1 cm represents 2 m","4 cm on the plan","3 cm on the plan","Each tile covers 1 m²","$325 for each tile"][i]:["4 cm × 80","3 cm × 80","Measure around the walls","Multiply length by width"][i]);
}

const icon={
 coin:dot(0,0,15,"#ec961a")+dot(0,-2,13,gold)+text(0,-2,"$","#783607",17),
 hour:dot(0,0,15,blue)+dot(0,0,12,"white")+path("M0 -8V0L7 3",ink,2.6),
 pack:box(-17,-12,34,24,"#ffd7a3",4,orange)+box(-7,-7,14,14,"#fff")+path("M-3 0H3M0 -3V3",orange),
 book:path("M0 -10Q-8 -15 -16 -10V12Q-8 7 0 12Q8 7 16 12V-10Q8 -15 0 -10Z",blue,2,"white")+path("M0 -10V12",blue),
 star:path("M0 -16L5 -5 16 -4 8 4 10 15 0 9 -10 15 -8 4 -16 -4 -5 -5Z","#d98200",1.5,gold),
 pizza:dot(0,0,16,"#cb6322")+dot(0,0,13,gold)+dot(6,-3,4,red)+dot(-5,-5,3,red)+dot(-4,6,4,red),
 bean:path("M-14 -6C-9 -23 24 -5 12 9S3 -5 -6 3Q-16 6 -14 -6Z","#812845",2,"#c94050"),
 bottle:box(-5,-17,10,11,blue,1)+box(-10,-10,20,27,"white",5,blue)+box(-9,-3,18,12,"#93cafe",1),
 person:dot(0,-10,6,orange)+box(-9,-2,18,18,blue,5),
 phone:box(-10,-17,20,34,ink,4)+box(-8,-14,16,25,"#9dc6ff",2)+dot(0,14,1.5,"white"),
 balloon:dot(0,-5,12,red)+path("M0 6Q-5 11 1 17",ink,1.4)+dot(-4,-10,3,"#ffb5cc"),
 bike:dot(-11,7,8,ink)+dot(-11,7,6,"white")+dot(11,7,8,ink)+dot(11,7,6,"white")+path("M11 7L5 -11H11M-11 7L-4 -5H6L0 7H-11M0 7L-6 -9H-10",red,2),
 duck:dot(4,-7,8,gold)+box(-14,-2,25,13,gold,6)+box(10,-8,7,4,orange,2)+dot(5,-9,2,ink),
 hen:dot(4,-12,6,red)+dot(4,-6,8,"white")+box(-14,-3,25,15,"white",7,orange)+box(11,-6,6,4,orange,2)+dot(5,-7,2,ink),
 peach:fruit(0),jar:box(-13,-13,26,29,"#f4deac",4,orange)+box(-12,-17,24,6,orange,2)+text(0,2,"g",ink,14)
};
// Two shelves: one object may represent a labelled bundle.
const shelves={
 A1:["Sally’s pay",["hour:8:8 hours","coin:8:$296"],["hour:1:1 hour","coin:1:One equal share"],["hour:1:1 hour","coin:1:$37"]],
 A2:["Chicken wing packs",["pack:12:12 packs","jar:12:6,600 g"],["pack:1:One pack","jar:1:One of 12 shares"],["pack:1:1 pack","jar:1:550 g"]],
 A9:["Reading time",["hour:15:15 minutes","book:15:30 pages"],["hour:1:1 minute","book:2:2 pages"],["hour:4:4 lots of 10 minutes","book:4:4 lots of 20 pages"],["hour:4:40 minutes","book:4:80 pages"]],
 A12:["Paper stars",["star:15:15 stars","hour:15:30 minutes"],["star:1:1 star","hour:1:2 minutes"],["star:10:10 bundles of 10 stars","hour:10:10 lots of 20 minutes"],["hour:3:3 full hours","hour:1:20 minutes left"]],
 A18:["Pizza kitchen",["jar:1:9,700 g to start","jar:1:1,300 g left"],["pizza:35:35 pizzas use 8,400 g","jar:1:240 g per pizza"],["pizza:5:5 more pizzas","jar:5:5 portions of 240 g"],["jar:1:1,300 g available","jar:1:100 g left"]],
 A26:["Coffee beans",["bean:8:8 kg in the blend","coin:8:$350 per kg on average"],["bean:5:5 kg at $320","coin:5:$1,600"],["bean:3:3 kg still to price","coin:3:$1,200 remaining"],["bean:1:1 kg","coin:1:$400"]],
 A28:["Milk bottling lines",["bottle:6:A · 60 bottles in 30 min","bottle:2:2 per minute"],["bottle:10:B · 100 bottles in 40 min","bottle:5:5 every 2 minutes"],["bottle:4:A · 4 every 2 min","bottle:5:B · 5 every 2 min"],["bottle:9:9 batches of 90 bottles","hour:9:9 lots of 20 min"],["bottle:9:810 bottles","hour:3:3 hours"]],
 B58:["Ticket bundles",["person:4:4 adults","coin:4:4 tickets at $300"],["person:7:7 children","coin:7:7 tickets at $210"],["person:11:One group of 11","coin:1:$2,670 per group"],["coin:5:5 groups pay $13,350","person:5:5 groups of 11"],["person:20:20 adults","person:35:35 children"]],
 B60:["Bike rentals",["bike:10:10 at $90","bike:10:7 at $80 and 3 at $150"],["bike:20:One fleet of 20","coin:1:$1,910 per fleet"],["coin:6:6 payments of $1,910","bike:6:6 fleets"],["bike:6:6 fleets of 20","coin:6:120 rentals in all"]],
 C3:["At the pond",["hen:35:35 hens","hen:5:5 equal groups"],["hen:7:7 hens in one group","duck:7:7 ducks in one group"],["duck:77:11 groups of 7 ducks"]],
 D4:["Red beans",["bean:10:100 g in ten 10 g scoops","coin:1:$15"],["bean:1:One gram","coin:1:15 cents"],["bean:36:36 scoops of 10 g","coin:1:$54"]],
 D17:["Phone factory",["person:20:20 workers","phone:9:9 batches of 100 phones"],["person:20:Original team","person:16:16 new workers"],["person:36:36 workers","phone:36:45 phones per worker"],["phone:16:16 batches of 100 ordered","phone:20:20 phones to spare"]],
 D24:["Balloon team",["person:10:10 extra helpers","balloon:10:10 bunches of 10 balloons"],["person:1:One helper","balloon:10:10 balloons in half an hour"],["balloon:20:20 bunches of 10","person:20:One helper per bunch"],["person:20:20 original helpers","balloon:20:200 balloons in half an hour"]],
 D25:["Peach stall",["peach:24:24 at the old price","peach:20:20 at the new price"],["peach:20:20 peaches in both baskets","coin:20:20 extra payments of $2"],["peach:4:4 peaches given up","coin:4:$40 in total"],["peach:1:One peach","coin:1:$10 at the old price"]]
};
function shelf(id,i,f){
  const [heading,...frames]=shelves[id],rows=frames[i];
  return title(heading)+rows.map((row,k)=>{
    const [kind,count,label]=row.split(":"),n=+count,cols=n===77?11:n===35?7:n===36?12:Math.min(12,n),r=Math.ceil(n/cols);
    const y=63+k*162,h=rows.length===1?303:147,cell=Math.min(64,445/cols,(h-40)/r);
    return box(18,y,484,h,"white",12)+text(260,y+23,label,colors[k],20)
     +grid(260-cell*(cols-1)/2,y+38+(h-38-cell*(r-1))/2,n,cols,cell,cell,"",f,()=>group(icon[kind],0,0,cell/45));
  }).join("");
}
function angleFan(i,f){
  let art=title("Divide a straight angle");
  const pt=(j,r)=>[260-r*Math.cos(j*Math.PI/20),280-r*Math.sin(j*Math.PI/20)].join(" ");
  art+=many(20,j=>group(path("M260 280L"+pt(j,195)+"A195 195 0 0 1 "+pt(j+1,195)+"Z","white",1.4,i===2&&j<17?"#b7c5dc":colors[j<6?0:j<17?1:2]),0,0,1,i?1:stagger(f,j,20)));
  return art+path("M40 280H480",ink,3)+text(260,309,"6 parts     •     11 parts     •     3 parts")+badge(["20 equal turns","Each turn measures 9°","Smallest angle · 3 turns"][i]);
}
function glasses(id,i,f){
  const bottle=id==="D12",n=bottle?(i?32:6):3,cols=n===32?8:n,w=n===32?32:n===6?53:86,h=n===32?43:139;
  let art=title(bottle?"Share 4,800 mL":"Pour 250 mL"),t=ease(f*1.4);
  const values=bottle?Array(n).fill(i?150:800):[[150,100,0],[150,100,0],[150,100-25*t,25*t],[150,75,25]][i];
  values.forEach((v,j)=>{
    const x=260+(j%cols-(cols-1)/2)*(w+19),y=(n===32?122:252)+Math.floor(j/cols)*61;
    const fill=v/(bottle?(i?200:900):170)*h*(bottle&&i!==2||!i?stagger(f,j,n):1);
    art+=box(x-w/2,y-h,w,h,"white",6,ink)+box(x-w/2+3,y-fill-2,w-6,fill,["#f2a920","#ed7720","#e5ad27"][j%3],3);
    if(!bottle)art+=text(x,y+28,"ABC"[j]+" · "+Math.round(v),ink,18);
  });
  return art+badge(bottle?["6 glasses of 800 mL","32 equal portions","150 mL per child"][i]:["5 equal lots of 50 mL","3 lots in A and 2 in B","Move 25 mL from B to C","Count in units of 25 mL"][i]);
}
function tileArea(id,i,f){
  const [a,b,caption]=({
   D8:[[2,40,"80 equal tiles"],[2,40,"Keep all 80 tiles"],[4,20,"4 rows of 20"],[16,5,"16 rows of 5"]],
   D11:[[12,60,"720 equal tiles"],[30,24,"30 rows of 24"],[4,180,"4 rows of 180"]],
   D19:[[36,8,"288 machine-hours"],[32,8,"4 machines stop"],[32,9,"Redistribute all 288 hours"],[32,9,"One more hour per machine"]],
   D28:[[10,6,"60 worker-days"],[12,14,"168 worker-days"],[12,14,"2.8 times the work"],[12,14,"11.2 tonnes"]]
  })[id][i];
  const n=a*b,cols=b>80?45:b,rows=n/cols,w=Math.min(420/cols,27),h=Math.min(225/rows,32);
  const header=id==="D19"?"Machines × hours":id==="D28"?"Workers × days":"Rows × columns";
  return title(header)+text(260,70,a+" × "+b+(b>80?"  ·  each row wraps four times":""),ink,18)
    +grid(260-cols*w/2,100,n,cols,w,h,blue,f,j=>box(0,0,w-1,h-1,colors[Math.floor(j/b)%2],1))
    +badge(caption);
}

const comparisons={
 B3:["Measure in tenths",["First","Second"],[[.5,.8],[5,8],[5,8]],["Shade tenths","Count filled tenths","Five against eight"]],
 B5:["Quarter tiles",["Half","Three quarters"],[[.5,.75],[2,3],[2,3]],["Use equal wholes","Replace one half with two quarters","Count only the shaded quarters"]],
 B8:["Compare the masses",["First · g","Second · g"],[[6000,900],[6000,900],[6000,900],[20,3]],["One kilogram is 1,000 g","Both readings are in grams","Mark every 300 g","Count the equal groups"]],
 B10:["The dress sale",["Marked","Sale"],[[200,140],[200,140],[10,7]],["Compare both price tags","One block is $20","Count the $20 blocks"]],
 B14:["Ben is the reference",["May","Ben","Tom"],[[40,46,46],[40,46,54],[40,46,54],[20,23,27]],["May weighs 6 kg less","Tom weighs 8 kg more","Read May first, then Tom","Count 2 kg units · May to Tom"]],
 B18:["Cut a 40 m wire",["Short","Long"],[[5,11],[5,11],[12.5,27.5],[12.5,27.5]],["16 parts along the wire","2.5 m in one part","5 parts in the short piece","11 parts in the long piece"]],
 B20:["Combine both shares",["Smaller","Larger"],[[7,9],[7,9],[7,9],[595,765]],["9 parts are worth $765","One part is worth $85","Bring all 16 parts together","$1,360 altogether"]],
 B23:["Make equal bundles",["A","B","C"],[[20,12,36],[5,3,9],[7,28,21],[1,4,3]],["Group in fours","Count bundles of four","Now group in sevens","Count bundles of seven"]],
 B25:["One common unit",["A","B","C"],[[.2,1,5/6],[6,30,25],[4/3,.375,.25],[32,9,6]],["Divide a whole into 30","Count thirtieths","Divide a whole into 24","Count twenty-fourths"]],
 B31:["Inside a sandwich",["Bread","Ham","Tomato"],[[3,4,2],[3,4,2],[3,4,2],[3,4,2]],["3 bread parts weigh 80 g","Count all 9 parts","Regroup into 3 sets of 3","Three sets of 80 g"]],
 B43:["Use like units",["A","B"],[[300,5000],[3,50],[60,72],[5,6]],["Scale both dimensions by 100","Compare hundreds of cm²","Both speeds are now in km/h","One block means 12 km/h"]],
 B46:["Two pumps",["Pump A","Pump B"],[[520,480],[208,480],[208,240],[13,15]],["Litres pumped in different times","A · 208 litres per hour","B · 240 litres per hour","Bundle 16 L per hour"]],
 B49:["School census",["Teachers","Boys","Girls"],[[140,1120,0],[140,640,480],[140,640,480],[140,640,480],[7,32,24]],["One teacher part, eight student parts","Students split into 4 and 3 parts","480 students are girls","140 are teachers","Teachers to girls · 7 to 24"]],
 B56:["Share the fund",["Abby","Boris","Cindy"],[[4,3,5],[4,3,5],[4,3,5],[4,3,5],[4,3,5],[800,600,1000]],["Use twelfths","Five parts remain","Count all three shares","Two extra parts are worth $400","One part is worth $200","12 parts are worth $2,400"]],
 C12:["One common multiplier",["a","b"],[[8,10],[8,10],[8,10],[4,5]],["Count groups of k","Each block has the same value","Ignore the common multiplier","Pair up the blocks"]],
 C34:["Compare price tags",["Book","Dictionary"],[[3,7],[3,7],[3,7],[120,280]],["The gap spans four parts","The four extra parts cost $160","Each part costs $40","Count seven $40 parts"]],
 C37:["Measure three lengths",["Short","Middle","Long"],[[6,7,11],[6,7,11],[6,7,11],[18,21,33],[18,21,33]],["Compare the longest and shortest","5 extra parts span 15 cm","One part spans 3 cm","The shortest has 6 parts","The middle length has 7 parts"]],
 C47:["Sum and difference",["a","b"],[[3.5,1.5],[7,3],[7,3],[7,3]],["Sum 5 · gap 2","Add the gap to get two copies of a","Subtract it to get two copies of b","Halving both preserves the ratio"]],
 D1:["Equal batches",["Input","Output"],[[6,10],[3,5],[9,15],[30,50]],["Compare two identical batches","One batch · 3 in and 5 out","Build three batches","Build ten batches"]]
};
function compareScene(id,i,f){
  const [head,labels,values,cues]=comparisons[id];
  const parts={B1:[1,16],B3:[5,8],B5:[2,3],B8:[20,3],B10:[10,7],B14:[20,23,27],B18:[5,11],B20:[7,9],B31:[3,4,2],B56:[4,3,5],C34:[3,7],C37:[6,7,11],C54:values[i],C47:[7,3]};
  const frames=values.map((vs,j)=>vs.map((v,k)=>{
    let n=parts[id]?.[k]??(v<=36&&Number.isInteger(v)?v:1),label=labels[k],display=v;
    if(id==="B49"&&!j&&k===1)label="Students";
    if(id==="C54")n=values[Math.min(2,j)][k];
    if(id==="C51")n=[0,3,4].includes(j)?[4,7][k]:[7,12][k];
    if(id==="B25")n=values[j|1][k];
    if(id==="D1")n=[2,1,3,10][j];
    if(id==="B14"&&!j&&k===2)display="?",n=23;
    if(id==="C37"&&j===3&&k!==0)display="?";
    
    if(id==="B25"&&j%2===0)display=[["⅕","1","⅚"],["1⅓","⅜","¼"]][j/2][k];
    if(id==="C47"&&!j)display=k?"b":"a";
    if(id==="C51"&&j===0)display=k?"7 groups":"4 groups";
    return [label,v,n,display];
  }));
  if(id==="B49")frames[0].pop();
  return strips(i,f,head,frames,cues);
}
// One signed tile pile for each term. Split or cancel a pile before reading a ratio.
const algebra={
 C14:["5q -4p|6p 1q","5q -1q|6p 4p","4q|10p","4q|10p","2q|5p"],
 C23:["15|5","15b -15|10b 5","15b -15|10b 5","15b -10b|5 15","5b|20","1b|4"],
 C25:["11|4","22a -11b|12a 4b","10a|15b","10a|15b","2a|3b"],
 C29:["5|6","5x 10y|18x -24y","10y 24y|18x -5x","34y|13x","34y|13x"],
 C31:["15x -10y|4x 10y","11x|20y","11x|20y","20k|11k","66 -20|80 -33","46|47"],
 C32:["3|4","9x -6y|8x 12y","1x|18y","18y -5y|36y 1y","13y|37y"],
 C49:["720|525","720 -620|620 -525","100x|95y","20x|19y"]
};
function tiles(id,i,f){
  if(id==="C23"&&i<2){
    const first=box(22,84,476,214,"white",12)+path("M58 188H181M339 188H462",ink,3)
      +text(120,135,"15",red,28)+text(400,135,"5",blue,28)+text(120,242,"2b + 1",blue,26)+text(400,242,"b − 1",red,26)+text(260,190,"=",ink,26);
    const a=ease(f*1.6),b=ease((f-.35)*1.6);
    return title("Pair across the fractions")+first+(i?path("M147 143L"+(147+208*a)+" "+(143+88*a),red,4)+path("M375 143L"+(375-207*b)+" "+(143+88*b),blue,4):"")+badge(i?"Multiply along each diagonal":"Keep each denominator together");
  }
  const row=algebra[id][i],groups=row.split("|"),cost=id==="C49"&&i<2;
  const label=cost?"Compare with $620 per kg":i===0&&["C23","C25","C29","C32"].includes(id)?"Count the multipliers":"Group like tiles";
  return title(label)+groups.map((side,k)=>{
    const x=14+251*k;
    return box(x, 60,240,263,"white",14)+side.split(" ").map((term,j)=>{
      const a=parseInt(term),v=term.slice(String(a).length),n=Math.abs(a),cols=cost?1:Math.min(10,n),y=108+j*128;
      const c=a<0?red:["x","a","p"].includes(v)?blue:v?violet:orange;
      const w=Math.min(32,212/cols),h=Math.min(27,74/Math.ceil(n/cols));
      return text(x+120,y-24,(a<0?"−":j?"+":"")+(n===1&&v?"":n)+v,c,22)
       +(cost?box(x+16,y,205*n/720*ease(f*2),33,c):grid(x+120-cols*w/2,y,n,cols,w,h,c,f,()=>box(0,0,w-2,h-1,c,2)));
    }).join("");
  }).join("")+badge(cost?"One blend · two prices":row.includes("-")?"Red tiles are subtracted":"Count the tiles in each pile");
}

function dimensions(i,f){
  const cube=i>=2;
  let a=title(cube?"Build a cubic metre":"Measure a square centimetre");
  if(!cube){
    const n=i===0?1:4;
    a+=many(n,k=>group(grid(0,0,100,10,12,12,blue,stagger(f,k,n)),i===0?200:133+k%2*130,i===0?130:64+Math.floor(k/2)*130));
  }else{
    a+=many(10,k=>group(grid(0,0,100,10,17,17,blue,1,()=>box(0,0,16,16,k===9?blue:"#a8bbed",1)),108+11*k,150-10*k,1,stagger(f,k,10)));
  }
  return a+badge(["10 mm along each edge","Four grids of 100 mm²","100 cm along each of 3 axes","One million cubic centimetres","Each cm³ costs $0.02"][i]);
}
const roads={
 A16:["Run 42 km",["9 km","33 km"],[9,33],["9 km in hour 1","33 km still to run","3 hours remain","11 km in each remaining hour","2 km/h faster"]],
 A24:["Two driving speeds",["189 km","224 km"],[189,224],["3 hours at 63 km/h","4 hours at 56 km/h","413 km in 7 hours","59 km per hour on average"]],
 A34:["Via the park",["0.75 km","3.10 km"],[.75,3.10],["3.85 km in 35 minutes","Walk 750 m in 10 minutes","3.10 km beyond the park","25 min at 7.44 km/h"]]
};

function units(id,i,f){
  const fuel=id==="A6",length=fuel?7:12;
  let art=title(fuel?"Fuel along a 3,500 m road":"Two hours on the train");
  const w=448/length;
  art+=box(36,120,448,45,ink,5)+many(length,j=>box(38+w*j,122,w-4,41,j<(fuel?2:6)?blue:"#556781",3));
  const t=rate(i,f,0),x=36+448*t;
  art+=path("M36 143H"+x,"#fff",3)+group(box(-30,-28,60,26,orange,5)+box(-22,-24,17,11,"#fff")+box(0,-24,17,11,"#fff")+dot(-16,-3,6,ink)+dot(16,-3,6,ink),x,122,.9);
  if(fuel){
    art+=text(260,65,i?"Each section is half a kilometre":"Seven sections of 500 m",ink,20);
    art+=many(7,j=>group(box(48+64*j,196,40,69,"white",5,ink)+box(51+64*j,211,34,51,j<2?blue:"#899ab0",3)+text(68+64*j,236,"9 L","white",15),0,0,1,stagger(rate(i,f,2),j,7)));
    if(i<2)art+=group(text(260,230,"63 L across the whole trip",orange),0,0,1,ease(f*2));
    if(i>=2)art+=group(box(34,184,131,94,"none",10,red,4)+text(99,304,"1 km",red),0,0,1,ease(f*1.8));
    return art+badge(["Two sections make 1 km","3 full kilometres and a half","Share 63 L among 7 sections","Two sections use 18 L"][i]);
  }
  art+=text(260,65,"12 sections of 20 km",ink,20);
  if(i<2)art+=many(2,j=>group(group(icon.hour,148+224*j,221,1.6)+text(148+224*j,274,i?"3,600 seconds":"120 km"),0,0,1,stagger(f,j,2)));
  else art+=many(3,j=>group(box(38+149*j,206,143,62,blue)+text(110+149*j,237,"1 second","white",19),0,0,1,stagger(f,j,3)))+text(260,301,"100 metres",ink);
  return art+badge(["240,000 m in all","7,200 seconds in all","Zoom in on three seconds","One second covers 33⅓ m"][i]);
}
function bus(i,f){
  const t=ease(f*1.4),walk=i<2?0:i<4?0.25:i===4?t:1;
  let art=title("Replace bus time with walking");
  art+=text(30,74,"27 minutes",ink,21,"start");
  art+=many(27,j=>group(box(30+17*j,101,15,35,j<Math.round(15*walk)?red:blue,3),0,0,1,i?1:stagger(f,j,27)));
  art+=text(30,162,i===5?"15 min on foot":"On foot",red,18,"start")+text(488,162,i===5?"12 min on board":"On board",blue,18,"end");
  art+=text(30,214,"School · 16 km",ink,18,"start")+text(488,214,"31.5 km",blue,18,"end");
  const d=i<4?0:i===4?t:1;
  art+=box(30,246,456,30,"#ced8e6")+box(30,246,456*(1-15.5*d/31.5)*(i===1?t:i?1:0),30,blue)+box(30,246,456*2*d/31.5,30,red)
     +path("M261.62 234v55",ink,3);
  if(i===2||i===3)art+=group(path("M262 287v10h224v-10",orange,3)+text(374,316,"15.5 km too far",orange,18),0,0,1,t);
  return art+badge(["60 minutes make one hour","Try all 27 minutes on the bus","We must shorten the trip","Each hour swapped saves 62 km","Replace a quarter of an hour","Walk 2 km and ride 14 km"][i]);
}
function groupCounters(i,f){
  let art=title("Bundle four at a time");
  const t=rate(i,f,1),s=rate(i,f,2);
  art+=many(17,j=>{
    const x=j?185+(j-1)%4*82:67,y=j?91+Math.floor((j-1)/4)*69:192;
    return group(group(box(-30,-27,60,54,"white",9,j?blue:red,3),0,0,1,stagger(t,j,17))+many(4,k=>dot(k%2*21-10,Math.floor(k/2)*20-10,8,j?blue:red)),x,y,1,stagger(rate(i,f,0),j,17));
  });
  art+=group(path("M128 66V327","#8898ab",2),0,0,1,t);
  return art+badge(i===0?"4 counters beside 64 counters":s?"1 packet beside 16 packets":"Each packet has four counters");
}
function transfer(i,f){
  const t=rate(i,f,1);
  let art=title("Wong pays Chan");
  ["Chan","Wong","Lee"].forEach((name,k)=>{
    const y=108+k*94;
    art+=text(20,y-29,name,ink,20,"start")+text(488,y-29,i===3?["$42,000","$35,000","$63,000"][k]:[5+Math.round(t),6-Math.round(t),9][k]+" shares",colors[k],20,"end")
     +many([5,5,9][k],j=>group(box(0,0,46,38,colors[k])+text(23,19,"$","white"),23+53*j,y-6,1,stagger(rate(i,f,0),j,9)));
  });
  art+=group(box(0,0,46,38,t===1?red:blue)+text(23,19,"$","white"),288+60*Math.sin(Math.PI*t),196-94*t,1,rate(i,f,0));
  return art+badge(["Before the payment","Move one share to Chan","One share is worth $7,000","20 shares · $140,000"][i]);
}
function volunteer(i,f){
  const t=rate(i,f,1);
  let art=title("Who stayed?");
  [4,7].forEach((n,k)=>{
    const x=25,y=112+k*142;
    art+=text(x,y-36,k?"Women":"Men",ink,21,"start")+text(495,y-36,i<3?(k?"6 leave":"3 leave"):(k?"42 originally":"24 originally"),colors[k],19,"end");
    if(i<3){
      art+=many(n,j=>box(x+62*j,y-10,55,57,colors[k],7)+text(x+62*j+27,y+17,"k","white",21));
      art+=many(k?6:3,j=>group(dot(0,0,10,red)+text(0,0,"−","white",17),x+11+j*27,y+70,1,t));
    }else art+=many(n,j=>group(box(0,0,56,65,pale[k])+grid(12,19,6,3,16,26,blue,1,()=>group(icon.person,0,0,.6)),x+j*63,y-15,1,stagger(f,j,n)));
  });
  return art+badge(["Start with 4 and 7 equal groups","Subtract 3 men and 6 women","The remaining ratio is 7 to 12","Six volunteers per group","All 11 groups make 66"][i]);
}
function pumps(i,f){
  const left=[520,208,208,13][i],right=[480,480,240,15][i];
  let art=title("Water pumped in one hour");
  [left,right].forEach((v,j)=>{
    const x=60+j*225,u=ease(f*1.45);
    const initial=i===1&&!j?520:i===2&&j?480:v;
    const cut=i===1&&!j||i===2&&j;
    const height=i===3?10*v:160*(initial+(v-initial)*u)/520;
    art+=text(x+85,75,["Pump A","Pump B"][j],colors[j])
      +box(x,105,170,170,"white",7,ink)+box(x+3,272-height,164,height,colors[j],4)
      +text(x+85,304,i===3?v+" units":v+" L",colors[j],21);
    if(i===3)art+=many(v-1,k=>path("M"+x+" "+(262-k*10)+"h170","white",2));
    if(cut)art+=group(text(x+85,132,j?"÷ 2":"÷ 2.5",ink),0,0,1,u);
  });
  return art+badge(["Compare 2½ hours with 2 hours","A in one hour · B in two hours","Now both run for one hour","One unit is 16 litres"][i]);
}
function paint(id,i,f){
  if(id==="B46")return pumps(i,f);
  if(id==="A6"||id==="A7")return units(id,i,f);
  if(id==="A31")return bus(i,f);
  if(id==="B1")return groupCounters(i,f);
  if(id==="C54")return transfer(i,f);
  if(id==="C51")return volunteer(i,f);
  if(id==="C1")return orchard(i,f);
  if(id==="C10")return juice(i,f);
  if(id==="C7")return shares(i,f,[3,8,5],["a","b","c"],5,[2,0,1]);
  if(id==="C8")return shares(i,f,[15,7,6],["x","Middle","y"],2,[1,0,2]);
  if(id==="C16"||id==="C18")return magnify(id,i,f);
  if(id==="C57"||id==="C59")return room(id==="C59",i,f);
  if(id==="B30")return angleFan(i,f);
  if(id==="B52"||id==="D12")return glasses(id,i,f);
  if(["D8","D11","D19","D28"].includes(id))return tileArea(id,i,f);
  if(id==="A13")return dimensions(i,f);
  if(id in roads)return distance(i,f,...roads[id]);
  if(id in shelves)return shelf(id,i,f);
  if(id in comparisons)return compareScene(id,i,f);
  if(id in algebra)return tiles(id,i,f);
  if(id in tables||id==="B33")return tableScene(id,i,f);
  throw Error("Missing JM16 scene "+id);
}
export function lesson16(m){
  if(!/^16[A-D]/.test(m.id))return null;
  const id=m.id.slice(2),eq=steps[id]||m.eq.slice();
  if(id==="C42")eq.splice(3,0,raw`\operatorname{lcm}(2,4)=4`,raw`x:y=10:4`);
  return {...m,eq,note:({C38:"The two ratios describe the same y. How can both rows use the same number of parts?",C7:"Use c to find the value of one equal part.",C1:"One basket contains five apples. How many baskets go with six oranges?",C10:"Use one carton for each part of the ratio 7 : 10 : 3."})[id]||m.note,
    duration:i=>id==="C1"||id==="C10"?2850:2300,
    describe:i=>prompts[id]?.[i]||shelves[id]?.[i+1]?.map(x=>x.split(":")[2]).join("   •   ")||m.note,
    paint(i,f){
      const draw=(step,t)=>paint(id,step,t);
      const a=i?ease(f*5):ease(f*6);
      let art=i&&a<1?group(draw(i-1,1),0,0,1,1-a):"";
      art+=group(draw(i,f),0,0,1,a);
      return `<svg class="j20-art jm17-art" viewBox="0 0 520 404" font-family="Segoe UI,Arial,sans-serif" role="img" aria-label="${m.title}">${art}</svg>`;
    }
  };
}
