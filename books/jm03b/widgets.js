import {run,step,select,pick,svg,panel,label,hot,blue,orange,ink,violet,red,line} from '../../engine/widgets/s1-workbench.js';
const calc=(ask,n,h,work,unit='')=>step(ask,n,h,'$'+work+'$',{unit});
function row(y,title,blocks,unit){
 let out=label(76,y+19,title,ink,16),x=147;
 for(const [amount,c,text] of blocks){
  const w=amount*unit;
  out+=panel(x,y,w,39,c,4,'stroke="white" stroke-width="2"')+label(x+w/2,y+20,text,'white',w>74?16:14);
  x+=w;
 }
 return out;
}
const prices=[['Shop A',4000,5520],['Shop B',3600,5040]];
const q9={title:'Which phone deal wins?',given:'Shop A pays 4,000 and sells for 5,520. Shop B pays 3,600 and sells for 5,040. All prices are in dollars.',
 steps:[
  calc('Find the profit from one phone at Shop A.',1520,'Take the cost away from the selling price.','5520-4000=1520'),
  calc('Now isolate the profit at Shop B.',1440,'Subtract the cost paid by Shop B.','5040-3600=1440'),
  pick('Which shop earns more dollars per phone?',['Shop A','Shop B'],'Shop A','Compare the orange amounts.','Shop A earns 80 dollars more.'),
  calc('Give each shop the same 100-dollar cost. What is A’s profit per 100?',38,'How many groups of 100 make up 4,000? Divide the profit by that many groups.','\\dfrac{1520}{4000}\\times100\\%=38\\%','%'),
  calc('What is B’s profit per 100 dollars of cost?',40,'Shop B spent 36 hundreds.','\\dfrac{1440}{3600}\\times100\\%=40\\%','%')
 ],paint(i){
 const norm=i>=3;
 let s=label(258,26,norm?'Same cost for comparison':'One phone at each shop')+label(183,61,'Cost',blue,16)+label(320,61,'Profit',orange,16);
 prices.forEach(([shop,c,v],j)=>{const a=norm?100:c,b=norm?(v-c)/c*100:v-c;
 s+=row(88+64*j,shop,[[a,blue,a],[b,orange,(norm?i>=4+j:i>j)?b:'?']],norm?2.52:.064)});
 return svg(s,218);
 },summary:'Shop A earns more per phone. Shop B earns more per dollar spent.'};
function cards(x,y,c){
 let s='';for(let j=0;j<3;j++)s+=panel(x+j*3,y-j*3,52,38,'white',4,'stroke="'+c+'" stroke-width="1.5"');
 return s+panel(x+12,y+1,40,23,'#e4ecff',1)+line([x+17,y+19],[x+31,y+7],c,4)+line([x+31,y+7],[x+42,y+19],c,4)+label(x+32,y+26,'12',ink,12);
}
const q11={title:'Follow the postcards',given:'Anson buys 60 cards for 240 dollars. He sells them to Boris at 60 dollars per dozen. Boris resells at 73.20 per dozen.',
 steps:[
 calc('How many complete dozens are in the delivery?',5,'One dozen is 12 cards.','60\\div12=5'),
 calc('What did one dozen cost Anson?',48,'Share the original cost equally between the packs.','240\\div5=48'),
 calc('What is Anson’s profit percentage?',25,'Use the cost of a dozen for Anson as the base.','\\dfrac{60-48}{48}\\times100\\%=25\\%','%'),
 calc('Boris buys from Anson. What is Boris’s profit percentage?',22,'Boris pays 60 per dozen. His profit is 13.20 per dozen.','\\dfrac{73.2-60}{60}\\times100\\%=22\\%','%')
 ],paint(i){
 let s=label(260,24,i?'One dozen in each pack':'60 postcards');
 if(!i){for(let j=0;j<60;j++)s+=panel(76+j%15*25,48+Math.floor(j/15)*14,20,11,blue,2)}
 else for(let j=0;j<5;j++)s+=cards(67+j*82,56,blue);
 return svg(s+row(128,'Anson',[[48,blue,i>=2?'48':'?'],[12,orange,i>=3?'12':'?']],4.45)+row(184,'Boris',[[60,blue,'60'],[13.2,orange,'13.20']],4.45)+label(260,251,'Blue = cost per dozen     •     Orange = profit',ink,15),275);
 },summary:'Anson earns a higher percentage even though Boris makes more per dozen.'};
function band(i,sel){
 let s=label(260,28,'Marked price  ·  100%');
 for(let j=0;j<10;j++){
 const hit=sel.includes(String(j))||i&&j<6;
 const c=hit?orange:i?blue:'#dae2fa';
 const cell=panel(31+46*j,66,42,75,c,5)+label(52+46*j,102,'10%',hit||i?'white':ink,14);
 s+=i?cell:hot(j,cell,'Ten per cent block '+(j+1));
 }
 return svg(s+label(164,173,i?'60% saved':sel.length*10+'% selected',orange,17)+label(400,173,i>1?'40% paid':'Paid amount',blue,17)+label(400,205,i>1?'$96':'',blue,23),232);
}
const q15={title:'Rebuild the price tag',given:'A pair of trousers costs 96 dollars after 60% off. Each block represents 10% of the marked price.',
 steps:[select('Shade the first six blocks from the left to show the discount.','0,1,2,3,4,5','Count six 10% blocks from the left. The blocks on the right are paid for.','The discount removes $6\\times10\\%=60\\%$.'),
 calc('What percentage do the blue blocks represent?',40,'Count the remaining blocks.','100\\%-60\\%=40\\%','%'),
 calc('The blue blocks together cost 96. How much is one block?',24,'Divide 96 by the number of blue blocks.','96\\div4=24'),
 calc('Use all ten blocks to recover the marked price.',240,'One block is one tenth of the original price.','10\\times24=240')],
 paint:band,summary:'Four blocks cost 96 dollars. All ten cost 240 dollars.'};
const q21=['Buy 2, get 1 free','Buy 5, get 2 free','Buy 1, get the next at half price'].map((offer,j)=>{
 const groups=[3,7,2][j],target=[[3,6,9],[6,7],[2,4,6,8,10]][j];
 return {title:'Pack ten cans',given:offer+'. Sam takes exactly ten cans. Read each bundle from left to right.',
 steps:[
 select('Tap each '+(j===2?'half-price':'free')+' can in the complete bundles.',target.join(','),['The third can in every full bundle is free. A single leftover can is paid for.','Only a complete bundle of seven qualifies. Mark the last two in that bundle.','In every pair, mark the second can.'][j],'There are '+target.length+(j===2?' half-price cans.':' free cans.')),
 calc('How many full can prices does Sam save?',j===2?2.5:target.length,j===2?'Two half-price savings make one whole can.':'Count just the free cans.',j===2?'5\\times\\tfrac12=2.5':String(target.length)),
 calc('What is the discount on all ten cans?',[30,20,25][j],'Divide the saving by the regular price of ten cans.','\\dfrac{'+[3,2,2.5][j]+'}{10}\\times100\\%='+[30,20,25][j]+'\\%','%')
 ],paint(i,sel){
 let s='';
 for(let n=1;n<=10;n++){
 const x=14+49*(n-1),cut=i?target.includes(n):sel.includes(String(n)),c=cut?orange:blue;
 const can=panel(x,62,42,87,c,8)+panel(x+3,59,36,6,'#99adc8',2)+panel(x+3,146,36,5,'#99adc8',2)+panel(x+4,72,4,60,'#ffffff44',2)+label(x+21,103,cut?(j===2?'½':'Free'):n,'white',cut?14:18);
 s+=i?can:hot(n,can,'Can '+n);
 if(n%groups===0){const a=x-(groups-1)*49;s+=panel(a,37,x-a+42,5,violet,2)}
 }
 return svg(s+label(260,190,'Purple lines mark complete bundles.',violet,16),220);
 },summary:'Compare the saving with the original price of all ten cans.'}
});
const q22={title:'Two percentages, two bases',given:'The necklace is marked at 2,400 dollars, 60% above cost. The shop takes 40% off the marked price.',
 steps:[
 calc('After the discount, how much does the customer pay?',1440,'The customer pays 60% of the marked price.','2400\\times0.6=1440'),
 calc('If cost is 100%, what percentage is the marked price?',160,'The markup adds 60% of cost.','100\\%+60\\%=160\\%','%'),
 calc('Recover the cost of the necklace.',1500,'Divide the marked price by 1.6.','2400\\div1.6=1500'),
 pick('Where does the sale end relative to cost?',['Gain','Loss','Break even'],'Loss','Compare the sale bar to the cost bar.','The sale falls short of cost by $1500-1440=60$ dollars.')
 ],paint(i){return svg(label(260,23,'One scale in dollars')+row(53,'Marked',[[2400,ink,'2,400']],.143)+row(110,'Sale',[[1440,blue,i?'1,440':'?'],[960,orange,'40% off']],.143)+(i>=2?row(167,'Cost',[[1500,violet,i>=3?'1,500':'100% of cost']],.143):'')+(i>=3?line([361.5,101],[361.5,216],red,2,'stroke-dasharray="4 3"'):''),235)},summary:'The 40% discount outweighs the 60% markup because they use different bases.'};
const q23={title:'Follow the camera',given:'A camera costs the shop 1,500 dollars. After 10% off, the shop earns 20%. Yannie later sells it to Winnie for 1,620.',
 steps:[
 calc('Find the price Yannie actually pays.',1800,'Add a fifth of the shop’s cost.','1500(1+20\\%)=1800'),
 calc('Restore the marked price before the discount.',2000,'Yannie pays nine tenths of the marked price.','1800\\div0.9=2000'),
 pick('Which amount is the cost for Yannie?',['1,500','1,620','1,800','2,000'],'1,800','Use the amount that changed hands when Yannie bought the camera.','The shop’s selling price is Yannie’s cost.'),
 calc('Find Yannie’s loss percentage.',10,'Divide the 180-dollar shortfall by her own cost.','\\dfrac{1800-1620}{1800}\\times100\\%=10\\%','%')
 ],paint(i){return svg(panel(210,19,100,58,ink,10)+panel(223,10,30,13,ink,3)+'<circle cx="260" cy="48" r="20" fill="#bdcafa" stroke="white" stroke-width="5"/>'+row(98,'Shop cost',[[1500,blue,'1,500'],[300,orange,'20%']],.172)+row(151,'Marked',[[1800,blue,i?'1,800':'?'],[200,orange,'']],.172)+(i>=2?row(204,'Resale',[[1620,violet,'1,620'],[180,red,'']],.172):'')+label(260,265,i>=2?'Red shows Yannie’s loss.':'Orange shows the profit above and the discount below.',ink,15),288)},summary:'The loss uses Yannie’s purchase price as the base.'};
const lessons={q9,q11,q15,q21,q22,q23};
export const hasGraphic=id=>!!lessons[id];
export const mountGraphic=(id,root)=>run(root,lessons[id]);
