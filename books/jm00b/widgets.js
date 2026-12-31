// JM00B · Divisibility. Change the actual digits and inspect the groups.
import {H,tex} from "../../engine/widgets/kit.js";
import {box,range,row,unit,button,tabs,note,formula,groups,model} from "../../engine/widgets/jm00-model.js";
const digits=range(10), board=(...kids)=>box('j0-board',...kids);
const sum=n=>[...String(n)].reduce((v,c)=>v+Number(c),0);
const labels=(n,k)=>row(...[...String(n)].map((v,i,a)=>unit(v,i>=a.length-k?'hot':'off')));
function grouping(n,d){
 const r=n%d;
 return [groups(n,d),note(Math.floor(n/d)+' complete groups of '+d+' · '+(r?r+' left over':'no remainder'))];
}
function q3(){
 let index=0,test=0;
 const values=[186,270,4555];
 return model('Two divisibility tests','Choose a number. Compare the last digit with the groups made from its digit sum.',draw=>{
  const n=values[index],d=test?9:3;
  return [tabs(values.map(String),index,k=>{index=k;draw()}),
   tabs(['(a) Divide by 6','(b) Divide by 9'],test,k=>{test=k;draw()}),
   board(labels(n,test?0:1),
    note(test?'For 9, only the digit sum matters.':'The last digit is '+(n%2?'odd. A multiple of 6 must be even.':'even. Now test for a multiple of 3.')),
    formula([...String(n)].join('+')+'='+sum(n)),...grouping(sum(n),d))];
 });
}
function q4(){
 let index=0,part=0;
 const values=[4564,8048,15208];
 return model('Where can we cut the number?','Switch between the two divisors. The orange digits determine the remainder.',draw=>{
  const n=values[index],d=part?8:4,place=part?1000:100,tail=n%place;
  return [tabs(values.map(String),index,k=>{index=k;draw()}),
   tabs(['(a) Last two digits','(b) Last three digits'],part,k=>{part=k;draw()}),
   board(labels(n,part+2),formula((n-tail)+'+{\\color{#af4208}'+tail+'}'),
   note('Every '+place+' contains '+(place/d)+' groups of '+d+'. The grey part leaves nothing over.'),
   ...grouping(tail,d))];
 });
}
function digitBoard(prefix,mark,rule){
 let digit=0;
 return model('Move the missing digit','Choose a value for '+mark+'. Watch how the same digits regroup.',draw=>{
  const n=Number(prefix.replace(mark,digit));
  const total=sum(n),value=rule===4?n%100:total;
  const groupSize=rule===4?4:rule===9?9:3;
  return [tabs(digits.map(String),digit,i=>{digit=i;draw()}),
   board(row(...[...prefix].map((c,j)=>unit(c===mark?String(digit):c,c===mark?'hot':rule===4&&j<3?'off':''))),
    rule===4?note('Only the last two digits matter. Each blue packet holds four.'):formula([...String(n)].join('+')+'='+total),
    ...grouping(value,groupSize),
    ...(rule===3?[note('Keep the same dots. Regroup them in nines.'),...grouping(value,9),note('Look for full groups of three with an incomplete group of nine.')]:[]))];
 });
}
const q10=()=>digitBoard('61◇83','◇',9);
const q16=()=>digitBoard('5860□','□',3);
const q19=()=>digitBoard('3552▲','▲',4);
function boundary(start,step,d){
 let position=0;
 const values=range(d+2).map(j=>start+j*step);
 return model(step<0?'Step down from the largest four-digit number':'Step up from the smallest six-digit number',
  'Start at the first number. Move one place at a time and watch the remainder empty.',draw=>{
   const n=values[position];
   return [board(row(...values.map((v,j)=>button(String(v),()=>{position=j;draw()},position===j))),
    note('Remainder after forming groups of '+d),row(...range(d).map(j=>unit(j<n%d?'●':'○',j<n%d?'hot':'off'))),
    formula(n+'='+Math.floor(n/d)+'\\times '+d+' + {\\color{#ae4007}'+n%d+'}'),
    note('The first empty row gives the nearest multiple within the allowed range.')),
    row(button('Back',()=>{position--;draw()},undefined,!position),button(step<0?'Subtract one':'Add one',()=>{position++;draw()},undefined,position===values.length-1))];
 });
}
const q11=()=>boundary(9999,-1,6);
const q12=()=>boundary(100000,1,3);
function q22(){
 let mystery=0,omit=4,sort=false;
 return model('The stained card','Set the hidden digit. Tap any card to leave it out, then rearrange the four remaining cards.',draw=>{
  const cards=[2,3,5,6,mystery],kept=cards.filter((v,i)=>i!==omit);
  if(sort)kept.sort((a,b)=>b-a);
  const total=kept.reduce((x,y)=>x+y,0);
  return [tabs(digits.map(String),mystery,j=>{mystery=j;draw()}),
   board(row(...cards.map((c,i)=>button((i===4?'? = ':'')+c+(i===omit?' ×':''),()=>{omit=i;draw()},i!==omit))),
    note('The crossed card is set aside.'),row(...kept.map(n=>unit(n,'hot'))),
    formula(kept.join('+')+'='+total),...grouping(total,9),
    note(kept[0]===0?'A four-digit number cannot start with zero.':'Reordering changes the number but leaves the digit sum fixed.')),
   row(button(sort?'Restore card order':'Largest digit first',()=>{sort=!sort;draw()},sort))];
 });
}
function q25(){
 let square=0,star=0;
 return model('One ending, two tests','Change the square first. Then vary the star and watch which test stays fixed.',draw=>{
  const tail=10*square+6,total=15+star+square;
  return [row('■',tabs(digits.map(String),square,k=>{square=k;draw()})),
   row('★',tabs(digits.map(String),star,k=>{star=k;draw()})),
   board(row(unit('1','off'),unit('8','off'),unit(star),unit(square,'hot'),unit(6,'hot')),
    note('Test the last two digits for groups of four.'),
    formula((square?'':'0')+tail+'='+Math.floor(tail/4)+'\\times4+'+tail%4),
    row(...range(4).map(j=>unit(j<tail%4?'●':'○',j<tail%4?'hot':'off'))),
    note('Now test all five digits for groups of nine.'),
    formula('1+8+{\\color{#264aba}'+star+'}+{\\color{#ae4007}'+square+'}+6='+total),...grouping(total,9))];
 });
}
function q32(){
 let a=0,b=0,part=0;
 const nums=[1,2,3,4,5,6,7,8,9];
 return model('Which factors are guaranteed?','Choose a statement. Change the multiples of 3 and 5 to see which factors are always available.',draw=>{
  const A=3*(a+1),B=5*(b+1),n=[5*A*B,15*A,18*B][part];
  const fixed=[[5,3,5],[3,5,3],[2,3,3,5]][part];
  const extra=part===0?[a+1,b+1]:part===1?[a+1]:[b+1];
  return [tabs(['I  ·  5 × A × B','II  ·  15 × A','III  ·  18 × B'],part,i=>{part=i;draw()}),
   ...(part!==2?[row('A',tabs(nums.map(i=>String(3*i)),a,i=>{a=i;draw()}))]:[]),
   ...(part!==1?[row('B',tabs(nums.map(i=>String(5*i)),b,i=>{b=i;draw()}))]:[]),
   board(note('To build 45 we need two threes and one five.'),row(unit(3),unit(3),unit(5)),
    note('Fixed factors in blue · adjustable factors in orange'),
    row(...fixed.map(v=>unit(v)),...extra.map(v=>unit(v,'hot'))),
    formula([...fixed,...extra].join('\\times ')+'='+n),
    note(n%45?'This example leaves '+n%45+' over after division by 45.':'This example fits. Check whether you needed a factor from an orange tile.'))];
 });
}
function q34(){
 let phase=0;
 return model('Compare 180 with 270','Switch views to line up the prime factors. Each column holds one copy of a prime.',draw=>{
  const lanes=[['180',2,2,3,3,null,5],['270',2,null,3,3,3,5]];
  const line=(v,j)=>v.map((x,i)=>i===0?H('strong',{},[x]):unit(x??'–',!x?'off':phase===1&&(!lanes[0][i]||!lanes[1][i])?'off':phase===2&&j===2?'hot':''));
  const merged=phase===1?['HCF',2,null,3,3,null,5]:['LCM',2,2,3,3,3,5];
  const table=box('j0-matrix',...lanes.flatMap(line),...(phase?line(merged,2):[]));
  table.style.gridTemplateColumns='56px repeat(6,minmax(24px,52px))';
  return [tabs(['I · Factor rows','II · Shared copies','III · All copies needed'],phase,i=>{phase=i;draw()}),
   board(table,note(['Count the copies of each prime in the first row.','Only columns filled in both rows survive. Find the pair of threes.','Keep one copy for each column filled in either row.'][phase]))];
 });
}

export const WIDGETS={q3,q4,q10,q11,q12,q16,q19,q22,q25,q32,q34};
export const hasGraphic=id=>Object.hasOwn(WIDGETS,id);
export function mountGraphic(id,root){
 if(hasGraphic(id))root.append(WIDGETS[id]());
}
