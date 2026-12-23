const fs=require('fs'),assert=require('assert');
global.window={katex:require('../../vendor/katex/katex.min.js')};
let count=0,states=0,frames=0,warnings=[];
for(let k of 'abc'){
 let dir='./books/jm14'+k+'/',book=JSON.parse(fs.readFileSync(dir+'book.json','utf8'));
 const {cases,scene,svgArt,rulerArt,typeset,tex}=Function(fs.readFileSync(dir+'widgets.js','utf8').replaceAll('export function','function')+'\n;return {cases,scene,svgArt,rulerArt,typeset,tex}')();
 assert.strictEqual(book.guides.length,Object.keys(cases).length);

 assert(!/NaN|undefined|Infinity/.test(rulerArt({o:[380,265],a:0,b:115})));
 for(let [id,item] of Object.entries(cases)){
  count++;
  for(let x of item.make().options??Array.from({length:Math.round((item.hi-item.lo)/item.step)+1},(_,j)=>item.lo+j*item.step)){
   const d=item.make(x);states++;
   if(d.given)typeset(tex(d.given));
   for(let [i,shot] of d.shots.entries()){
    typeset(shot.eq);
    for(let t of [0,.5,1])for(let exact of [false,true]){
     d.moves=[];const data=scene(d,i,t,exact);frames++;
     for(let [kind,pos,val] of data)if(kind==='T'&&(pos[0]<0||pos[1]<0||pos[0]>760||pos[1]>530))warnings.push({id,x,i,t,pos,val});
     assert(!/NaN|undefined|Infinity/.test(svgArt(data)),[id,x,i,t,exact].join(','));
    }
   }
  }
 }
 assert(!warnings.length);console.log(k,count,states,frames,'abnormal labels:',warnings.length, warnings.slice(-1));
}
