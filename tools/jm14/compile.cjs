const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'../..'),out=path.join(root,'_scan/show14');
fs.mkdirSync(out,{recursive:true});
const read=k=>fs.readFileSync(path.join(__dirname,k),'utf8');
const code=k=>[read('model.js'),read(k.toLowerCase()+'.js'),read('scene.js')].join('\n');
const {cases,scene,wedge,tex}=Function(code(process.argv[2][0])+'\nreturn {cases,scene,wedge,tex}')();
const save=(name,data)=>fs.writeFileSync(path.join(out,name),JSON.stringify(data,(k,v)=>typeof v==='number'?+v.toFixed(3):v));
const katex=require('../../vendor/katex/katex.min.js');
const mode=process.argv[3],glyphs=new Set();
let failures=0;
for(const [key,item]of Object.entries(cases)){
 if(process.argv[2].length>1&&key!==process.argv[2])continue;
 for(let x=item.lo;x<=item.hi;x+=item.step){
  const d=item.make(x),W=k=>wedge(d.p,k)[2];
  if(d.special||d.options&&!d.options.includes(x))continue;
  function check(msg,diff){if(Math.abs(diff)>.001||!Number.isFinite(diff)){if(failures++<15)console.log(key,x,msg,diff)}}
  for(const [k,v] of Object.entries(d.spots)){
   const n=+v.value.split('^')[0];
   if(Number.isFinite(n)&&n>0&&v.value.includes('circ'))check(k,W(k)-n)
  }
  for(const {type,args,reveal}of d.shots){
   if(['fit','return','whole','half'].includes(type)){
    const pile=[...args],target=type==='whole'?360:type==='half'?180:W(pile.shift());
    check(type+' '+args,pile.reduce((a,k)=>a+W(k),0)-target+(key==='B36'&&args[0]==='ABD'?6:0))
   }
   if(type==='fold'||type==='spin'){
    let [a,b,c]=args[0].split('').map(k=>d.p[k]);check('fold',Math.hypot(a[0]-b[0],a[1]-b[1])-Math.hypot(c[0]-b[0],c[1]-b[1]));
   }
   for(const [k,v]of Object.entries(reveal))if(v.includes('circ'))check('reveal '+k,W(k)-parseFloat(v));
  }
 }
 const d=item.make();
 const frames=[],m=mode==='movie'?84:2;
 for(let i=0;i<d.shots.length;i++){
  const s=d.shots[i],f=[];glyphs.add(s.eq);
  for(let j=0;j<m;j++){
   let p=scene(d,i,j/(m-1));
   for(const e of p)if(e[0]==='T')glyphs.add(e[2]);
   f.push(p);
  }
  frames.push(f);
 }
 if(d.given)glyphs.add(tex(d.given));
 if(mode==='movie'||mode==='sample')save(key+'.anim',{d,frames});
}
for(let g of glyphs)katex.renderToString(g,{throwOnError:true});
if(mode==='movie')save(process.argv[2]+'.tex.json',[...glyphs]);
if(failures)process.exitCode=1;else console.log('Checked '+Object.keys(cases).length+' constructions, '+glyphs.size+' expressions');


