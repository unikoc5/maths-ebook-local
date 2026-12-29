import {run,step,select,pick,svg,label,panel,hot,blue,orange,ink,violet,line,red} from './s1-workbench.js';
function model(title,given,steps,paint,summary){return {title,given,steps,paint,summary}}
function deck(groups,i){
 const colors=[blue,orange,violet];
 return svg(groups.map(([n,name,unit],j)=>{
 const y=10+j*76,c=j<i?colors[j]:j===i?colors[j]:"#687894";
 const w=350/Math.max(...groups.map(g=>g[0]));
 let s=label(71,y+25,name,c,16);
 for(let k=0;k<n;k++)s+=panel(137+w*k,y,w-3,53,c,5)+label(137+w*(k+.5),y+27,unit,'white',Math.min(w*.53,16));
 return s;
 }).join(''),groups.length*76+12);
}
const schedule=model('Build the week','Sunday is free. Saturday takes $m$ hours. Each other day takes $n$ hours.',[
 select('Tap each day that contributes n hours.','Mon,Tue,Wed,Thu,Fri','Leave Saturday and Sunday out of this group.','Five identical days contribute $5n$ hours.'),
 pick('Include Saturday. Which expression counts the entire week?',['$6n$','$m+5n$','$5(m+n)$'],'$m+5n$','Count the Saturday shift just once.','$0+m+5n=m+5n$.')
],(i,sel)=>svg(['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((a,j)=>{
 const x=9+j*72,c=j===6?ink:j===5?orange:sel.includes(a)||i?blue:'#dae4f1';
 const t=panel(x,40,68,115,c,7)+label(x+34,70,a,c==='#dae4f1'?ink:'white',16)+label(x+34,114,j===6?'0':j===5?'m':'n',c==='#dae4f1'?ink:'white',22);
 return i?t:hot(a,t);
}).join(''),192),'Each day contributes exactly once.');
const classes=model('Sort the 24 forms','Each of 15 lower forms has $3x$ boys. Each upper form has $4y$ boys.',[
 step('How many forms are in the upper group?',9,'Subtract the 15 lower forms from 24.','$24-15=9$.'),
 step('Count the x terms in the lower group. Enter the coefficient.',45,'Each of the 15 blue boxes contains three x terms.','$15(3x)=45x$.'),
 step('Count the y terms in the upper group. Enter the coefficient.',36,'Each orange box contains four y terms.','$9(4y)=36y$.')
],i=>deck([[15,'Lower','3x'],[9,'Upper','4y']],i),'Total number of boys $=45x+36y$.');
const books=model('Build the book bill','Five books cost $2n$ each, four cost $3m$ each and eight cost $4z$ each.',[
 step('What is the coefficient of n?',10,'Multiply the price by the number of books in the first row.','$5(2n)=10n$.'),
 step('Now find the coefficient of m.',12,'Use the second row.','$4(3m)=12m$.'),
 step('Finally find the coefficient of z.',32,'Use the third row.','$8(4z)=32z$.')
],i=>deck([[5,'First set','2n'],[4,'Second set','3m'],[8,'Third set','4z']],i),'The total selling price is $10n+12m+32z$ dollars.');
export function weekly(root){run(root,[schedule,classes,books])}
export function sixths(root){
 run(root,model('Cancel in sixths','$\\tfrac12p-(\\tfrac13p+\\tfrac12pt)-(\\tfrac56p-\\tfrac13pt)$',[
 pick('Remove the second bracket. Which sign does its final term have?',['Positive','Negative'],'Positive','The minus outside changes both signs.','$-(-\\tfrac13pt)=+\\tfrac13pt$.'),
 step('Blue tiles are positive. Orange tiles are negative. After matching pairs in the p row, how many negative sixths remain?',4,'Remove one orange tile for each blue tile.','$\\tfrac36p-\\tfrac26p-\\tfrac56p=-\\tfrac46p$.'),
 step('How many negative sixths remain in the pt row?',1,'Match only tiles from this row.','$-\\tfrac36pt+\\tfrac26pt=-\\tfrac16pt$.'),
 pick('Reduce the coefficient of p. Which is the final expression?',['$-\\tfrac23p+\\tfrac16pt$','$-\\tfrac23p-\\tfrac16pt$'],'$-\\tfrac23p-\\tfrac16pt$','Both unmatched groups are orange.','$-\\tfrac46p=-\\tfrac23p$.')
 ],i=>{
  let s=label(260,22,i?'Each tile is one sixth of its row':'Follow the two minus signs',ink,17);
  if(!i)return svg(s+panel(63,75,167,72,'#e1e9fd')+panel(287,75,167,72,'#ffe6d4')+label(147,111,'− ( +   + )',blue,26)+label(371,111,'− ( +   − )',orange,26),204);
  for(const [j,plus,minus] of [[0,3,7],[1,2,3]]){
   const y=50+104*j;
   s+=label(49,y+39,j?'pt':'p',ink,21);
   for(let a=0;a<2;a++)for(let k=0;k<(a?minus:plus);k++){
    const x=83+59*k,h=y+a*41,dead=i>=j+2&&k<plus;
    s+=panel(x,h,51,36,dead?'#dde4ed':a?orange:blue)+label(x+25,h+18,a?'−':'+',dead?ink:'white',20);
    if(dead)s+=line([x+5,h+31],[x+46,h+4],red,2.4,'pathLength="1" class="s1-trace"');
   }
  }
  return svg(s,249);
 },'Both coefficients are negative. Only terms in the same row can cancel.'));
}
