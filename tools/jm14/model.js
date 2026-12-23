// Euclidean constructions, in degrees. Model space is right-handed.
const R=Math.PI/180, cos=a=>Math.cos(a*R), sin=a=>Math.sin(a*R);
const add=([x,y],[a,b])=>[x+a,y+b], sub=([x,y],[a,b])=>[x-a,y-b];
const mul=([x,y],s)=>[x*s,y*s],dist=(p,q)=>Math.hypot(...sub(q,p)),mid=(p,q,t=.5)=>add(p,mul(sub(q,p),t));
const clamp=(x,m=0,M=1)=>Math.max(m,Math.min(M,x)), ease=t=>(t=clamp(t),t*t*(3-2*t)), blend=(a,b,t)=>a+(b-a)*t;
const at=(p,a,l=1)=>add(p,[l*cos(a),l*sin(a)]),ang=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])/R;
const wrap=a=>(a%360+360)%360,diff=a=>wrap(a+180)-180,cross=([x,y],[u,v])=>x*v-u*y;
function X(p,a,q,b){
 const u=typeof a==='number'?at([0,0],a):sub(a,p),v=typeof b==='number'?at([0,0],b):sub(b,q);
 return add(p,mul(u,cross(sub(q,p),v)/cross(u,v)));
}
const O=[0,0],U=[1,0],regular=(n,a=90)=>Array.from({length:n},(_,i)=>at(O,a+360*i/n)),alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const names=(pts,n=alphabet)=>Object.fromEntries(pts.map((v,i)=>[n[i],v]));
const fmt=x=>Number(x.toFixed(2)), tex=s=>String(s).replace(/@/g,'\\angle ').replace(/°/g,'^{\\circ}').replace(/\*/g,'\\times ').replace(/~/g,'\\quad ').replace(/;/g,'\\,');
const cases={};
function lesson(id,title,challenge,control,lo,v,hi,step,fn){
 cases[id]={id,title,challenge,control,lo,v,hi,step,make(x=v){
 const [p,lines,raw,actions,marks='',extra={}]=fn(x), edges=lines.split(' '),keys=Object.keys(p);
 const spots=Object.fromEntries(raw.trim().split(/\s+/).filter(Boolean).map((s,i)=>{
  let [k,val='',c=i%5]=s.split(':');return [k,{value:tex(val),c:+c}]
 }));
 const shots=actions.map(([caption,equation,how,op,reveal=''])=>{
  const [type,...args]=op.split(' ');
  return {caption,eq:tex(equation),how,type,args,reveal:Object.fromEntries(reveal.split(' ').filter(Boolean).map(s=>{let [k,t]=s.split(':');return [k,tex(t)]}))};
 });
 return {id,title,challenge,control,x,lo,v,hi,step,p,edges,spots,shots,marks:marks.split(' ').filter(Boolean),...extra}
 }};
}
const s=(...v)=>v;
const fraction=(a,b)=>'\\frac{'+a+'}{'+b+'}';
const par='\\parallel ',neq='\\ne ';
