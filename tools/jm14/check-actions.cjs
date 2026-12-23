const fs=require('fs'),assert=require('assert'),files=fs.readFileSync('JM14-Angle-Studio.html','utf8');
const script=files.split('<script type="module">').at(-1).split('</script>')[0];
const captures=new Map(),queue=new Map();let ticks=0;
global.requestAnimationFrame=fn=>{queue.set(++ticks,fn);return ticks};
global.cancelAnimationFrame=k=>queue.delete(k);
global.window={katex:require('../../vendor/katex/katex.min.js'),addEventListener(){},matchMedia(){return {matches:false}}};
global.MutationObserver=class {observe(){} disconnect(){}};
global.DOMPoint=class{constructor(x,y){this.x=x;this.y=y}matrixTransform(){return this}};
global.location={hash:''};
class El{
 constructor(){this.map=new Map();this.isConnected=true;this.dataset={};this.style={setProperty(){}};this.classList={contains(){return true}};this.children=[];this.options=[];this.offsetTop=0;this.offsetHeight=50;this.clientHeight=800;this.scrollTop=0}
 set innerHTML(v){
 assert(!/undefined|NaN|Infinity/.test(v),v.slice(0,120));this.html=v;
 if(v.includes('<select class="lesson"'))this.querySelector('.lesson').options=Array.from(v.matchAll(/<option value="(\w+)">/g),m=>({value:m[1]}));
 }
 get innerHTML(){return this.html}
 closest(){return this}
 querySelector(sel){if(this.children.length&&sel==='.lesson')return this.children[0].querySelector(sel);
 if(!this.map.has(sel))this.map.set(sel,new El());return this.map.get(sel)}
 querySelectorAll(){return []}
 setAttribute(k,v){this[k]=v}
 removeAttribute(k){delete this[k]}
 replaceChildren(...v){this.children=v}
 append(c){this.children.push(c)}
 focus(){}
 setPointerCapture(){}
 getScreenCTM(){return {inverse(){return {}}}}
 dispatchEvent(){this.onchange({target:this})}
}
const doc=new El();global.document={getElementById:s=>doc.querySelector(s),createElement:()=>new El(),querySelector(){return null}};
const {body14,cases,change14,menu,boardPoints,GUIDE_BY_ID}=Function(script+'\nreturn {body14,cases,change14,menu,boardPoints,GUIDE_BY_ID}')();
const view=body14.children[0],el=s=>view.querySelector(s),svg=el('.stage svg'),btn=name=>el('[data-do="'+name+'"]'),press=k=>view.onclick({target:{closest(){return{dataset:typeof k==='string'?{do:k}:{step:k}}}}});
function advance(ms=5000){for(let [key,fn] of [...queue]){queue.delete(key);fn(performance.now()+ms)}}
assert.equal(el('.lesson').options.length,36);assert.equal(el('.lesson').value,'A3');assert.equal(menu.querySelector('section').children.length,3);
advance();
const drag=(p,t)=>{let ev=([x,y])=>({clientX:x,clientY:530-y,button:0,pointerId:1,preventDefault(){}});
 svg.onpointerdown(ev(p));svg.onpointermove(ev(t));svg.onpointerup(ev(t));advance()};
const {A,B,C}=boardPoints(cases.A3.make());
drag(A,boardPoints(cases.A3.make(120)).A);assert.equal(el('output').textContent,'120\u00b0');
press('reset');press('chalk');const before=svg.html;drag([380,210],[500,265]);assert(!btn('undo').disabled);assert(svg.html!==before);press('undo');assert(btn('undo').disabled);press('chalk');
drag(B,C);assert.equal(el('.scrub').value,1000);assert(btn('play').html.includes('Next move'));
drag(A,C);assert.equal(el('.count').textContent,'2 / 4');assert.equal(el('.scrub').value,1000);assert(el('.walk').html.includes('katex'));
press('play');advance(1500);assert(el('.scrub').value>200&&el('.scrub').value<700);press('play');assert(btn('play').html.includes('Continue'));press('play');advance();assert.equal(el('.scrub').value,1000);
console.log('A3 change apex, write, undo, drag both corners, split, pause, resume OK');
let shots=0;
for(const [id,item] of Object.entries(cases)){
 change14(id);press('reset');advance();assert.equal(el('.lesson').value,id);
 const d=item.make();press('measure');drag([380,265],[270,230]);press('measure');press('eye');press('pin');press('plus');press('minus');press('pin');press('reset');
 assert.equal(d.shots.length,GUIDE_BY_ID[id].stops.length+1);
 const bytes=Buffer.from(files.split('id="clip'+id+'">')[1].split('</script>')[0],'base64');
 assert(bytes.equals(fs.readFileSync('books/jm14'+id[0].toLowerCase()+'/media/guide-q'+id.slice(1)+'-studio.mp4')));
 for(let i=0;i<d.shots.length;i++){
  press(i);press('play');advance(2000);advance();
  assert.equal(el('.scrub').value,1000,id+' '+i);
  assert.equal(el('.count').textContent,(i+1)+' / '+d.shots.length);
  assert.equal((el('.walk').html.match(/class="eq"/g)||[]).length,i+1);
  el('.scrub').value=430;el('.scrub').oninput();press('replay');advance();
  assert(btn('play').html.includes(i===d.shots.length-1?'Start over':'Next move'));shots++
 }
 if(id==='B19'){press('minus');assert(el('.walk').html.includes('Exactly equilateral'))}
 if(id==='C19'){for(let n=0;n<5;n++)press('plus');assert(el('.walk').html.includes('A regular polygon closes'))}
 press('back');press('reset');assert.equal(el('.scrub').value,0)
}
console.log(Object.keys(cases).length,'menus and embedded movies,',shots,'steps checked; B19 and C19 exact closure passed.')
