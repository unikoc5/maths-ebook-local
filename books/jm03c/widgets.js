import {run,step,pick,select,svg,label,line,panel,blue,orange,ink,violet,red,hot} from '../../engine/widgets/s1-workbench.js';
const lessons={};
const ask=(q,a,h,t)=>step(q,a,h,'$'+t+'$');
function investigate(number,title,given,steps,draw,summary){
 lessons['q'+number]={title,given,steps,summary,paint:i=>svg(draw(i),240)};
}
// The teacher can place a vertical guide at any bar endpoint.
function bars(rows,max,i){
 let s='';
 rows.forEach(([name,v,show,parts=1,c],k)=>{
  const w=319*v/max,y=10+k*220/rows.length,h=Math.min(42,185/rows.length);
  s+=label(67,y+h/2,name,ink,15)+panel(134,y,w,h,c||[blue,orange,violet,red,ink][k],4,'data-measure="'+name+'"');
  for(let j=1;j<parts;j++)s+=line([134+j*w/parts,y+2],[134+j*w/parts,y+h-2],'white',2);
  s+=label(483,y+h/2,i>=show?v:'?',ink,15);
 });
 return s;
}
// A two-way table makes the two reference groups explicit.
function staff(i){
 let s='';
 for(const [j,name] of ['Train','Other travel','All staff'].entries()){
  const x=179+j*133;
  s+=label(x,24,name,ink,15);
  for(const [k,amount] of [[93,i>=3?327:'?',420],[i>=3?117:'?',i>=3?63:'?',i>=2?180:'?'],[i>=3?210:'?',i>=3?390:'?',i>=1?600:'?']].entries()){
   const y=63+k*56,active=(i===0&&j===2)||(i===1&&j===2&&k===1)||(i===2&&j===0)||(i>=3&&k===1&&j!==1);
   s+=panel(x-63,y-23,126,47,active?j===0?orange:blue:'#e0e8f6',6)+label(x,y,amount[j],active?'white':ink,18);
   if(j===0)s+=label(53,y,['Men','Women','Total'][k],ink,15);
  }
 }
 return s+label(260,219,['Men make up 70% of the last column.','Subtract the men in the last column.','Train passengers make up 35% of all staff.','Compare women on the train with all women.'][Math.min(i,3)],ink,16);
}
function tarts(i){
 if(i<2)return bars([['Yesterday',200,5],['Today',320,5]],350,i)+panel(134+200*319/350,120,120*319/350,42,violet)+label(371,141,'+120','white',16)+label(260,208,'The extra tarts sell at the new price.',ink,17);
 let s=label(260,21,'One tart represents ten baked',ink,16);
 for(let j=0;j<2;j++){
  const y=j?141:56;
  s+=label(57,y+11,j?'Today':'Yesterday',ink,15);
  for(let k=0;k<(j?35:25);k++){
   const x=121+k%18*21,v=y+24*Math.floor(k/18),sold=k<(j?32:20);
   s+='<circle cx="'+x+'" cy="'+v+'" r="9" fill="'+(sold?'#a74718':'#8896aa')+'"/><circle cx="'+x+'" cy="'+v+'" r="6" fill="'+(sold?'#ffce66':'#e6eaf2')+'"/>';
  }
 }
 return s+label(260,215,'Gold = sold     Grey = baked but unsold',ink,16);
}
function bulbs(i){
 let s='';
 for(let j=0;j<80;j++){
  const x=38+(j%16)*29,y=22+Math.floor(j/16)*36,broken=j%4===3;
  s+=panel(x-5,y+7,10,8,ink,2)+'<circle cx="'+x+'" cy="'+y+'" r="10" stroke="'+(broken?red:'#9d590a')+'" stroke-width="1.6" fill="'+(broken?'#ffe7ed':'#ffce54')+'"/>';
  if(broken)s+='<path d="M'+x+' '+(y-9)+'l-4 8h7l-4 10" stroke="'+red+'" stroke-width="2.5" fill="none"/>';
 }
 return s+label(260,208,i===0?'One in every four is broken.':i===1?'Pay for 80 bulbs. Sell only 60.':i===2?'Spread the target income across 60 bulbs.':'Compare the income from 60 with the cost of 80.',ink,16);
}
function income(i){
 const plus=i>=3?2000:0,base=[12000,15000,18000],titles=['January','February','March'];
 let s='';
 base.forEach((v,k)=>{
  let y=15+65*k;
  s+=label(61,y+20,titles[k],ink,15);
  for(let j=0;j<v/3000;j++)s+=panel(118+j*47,y,45,40,[blue,violet,orange][k],4);
  if(plus)s+=panel(118+47*v/3000,y,30,40,ink,4,'class="s1-in"');
  s+=label(470,y+20,i>=2-k?v+plus:'?',ink,16);
 });
 return s+label(260,220,plus?'Same increase of 6,000. New base of 14,000.':'February = five equal blocks',ink,16);
}
function tiles(n,cols,color){
 let s='';
 for(let j=0;j<n;j++)s+=panel(36+(j%cols)*446/cols,20+Math.floor(j/cols)*161/Math.ceil(n/cols),446/cols-4,161/Math.ceil(n/cols)-4,color(j),4);
 return s;
}
investigate(1,'Who takes the train?','420 men make up 70% of the staff. 35% of all staff travel by train, including 93 men.',[
 ask('Find the whole staff.',600,'Seven of ten blocks contain 420 people.','420\\div0.7=600'),
 ask('How many women are on the staff?',180,'Remove the men from the total.','600-420=180'),
 ask('How many women take the train?',117,'Take 35% of the whole staff, then remove 93.','600(0.35)-93=117'),
 ask('What percentage of women take the train?',65,'Use all women as the denominator.','\\tfrac{117}{180}\\times100\\%=65\\%')
],staff,'Of the 180 women, 117 travel by train.');
investigate(2,'Two different starting amounts','Cathy has 200 candies. Baron has 10% more than Cathy. Amy has 30% more than Baron.',[
 ask('Build Baron’s pile.',220,'Give Baron ten equal parts and one extra.','200(1.1)=220'),
 ask('Now build Amy’s pile.',286,'Each of Amy’s parts is one tenth of Baron’s amount.','220(1.3)=286'),
 ask('By what percentage does Amy exceed Cathy?',43,'Use Cathy’s amount as the base.','\\tfrac{86}{200}\\times100\\%=43\\%'),
 ask('How many candies do they have together?',706,'Include all three piles.','200+220+286=706')
],i=>bars([['Cathy',200,0,10],['Baron',220,1,11],['Amy',286,2,13]],286,i),'Baron’s larger pile is the base for the second increase.');
investigate(3,'Two toys, one receipt','A car sells for 300 at 20% profit. A doll sells for 120 at 20% loss. Later the car is 10% off and the doll 5% off.',[
 ask('Recover the cost of the car.',250,'The first price is 120% of cost.','300\\div1.2=250'),
 ask('Recover the cost of the doll.',150,'The first price is 80% of cost.','120\\div0.8=150'),
 ask('How much do both toys sell for after the extra discounts?',384,'Apply each discount to its own selling price.','300(0.9)+120(0.95)=384'),
 ask('What is the final loss percentage?',4,'Compare the shortfall with the combined cost of 400.','\\tfrac{16}{400}\\times100\\%=4\\%')
],i=>i<=2?bars([['Car price',300,0],['Car cost',250,1],['Doll price',120,0],['Doll cost',150,2]],300,i):bars([['Cost',400,2],['Before',420,2],['After',384,3]],420,i),'The original 5% profit becomes a 4% loss.');
investigate(4,'Ten car price tags','Each car costs 100,000 and lists for 120,000. Eight get 2.5% off. The last two get 5% off.',[
 ask('Find the sale price of one blue car.',117000,'Keep 97.5% of the list price.','120000(0.975)=117000'),
 ask('Find the sale price of one orange car.',114000,'Keep 95% of the list price.','120000(0.95)=114000'),
 ask('How much profit do the ten cars earn in total?',164000,'Count eight profits of 17,000 and two of 14,000.','8(17000)+2(14000)=164000'),
 ask('Find the overall profit percentage.',16.4,'Compare the profit with the cost of all ten cars.','\\tfrac{164000}{1000000}\\times100\\%=16.4\\%')
],i=>Array.from({length:10},(_,j)=>{const x=19+j%5*98,y=25+Math.floor(j/5)*100,c=j<8?blue:orange;return panel(x+13,y,50,26,c,10)+panel(x,y+15,80,25,c,7)+panel(x+9,y+33,15,15,ink,7)+panel(x+56,y+33,15,15,ink,7)+label(x+40,y+64,i>(j<8?0:1)?(j<8?'117,000':'114,000'):(j<8?'2.5%':'5%'),c,15)}).join(''),'The larger group contributes eight times its profit per car.');
investigate(5,'Follow the extra tarts','Tarts drop from 8 to 6 each. Sales rise by 120 tarts and takings rise by 20%. Each tart baked costs 3.',[
 pick('If n is the number sold today, which expression is yesterday’s takings?',['$8n$','$8(n-120)$','$6(n+120)$'],'$8(n-120)$','Yesterday there were 120 fewer sales at the higher price.','$6n=1.2\\times8(n-120)$'),
 ask('How many tarts are sold today?',320,'Expand to get 6n = 9.6n − 1152.','n=1152\\div3.6=320'),
 ask('Yesterday 250 were baked. Today 350 were baked. Find today’s profit.',870,'Pay for every tart baked, even the unsold ones.','320(6)-350(3)=870'),
 ask('By what percentage did profit rise? Give 1 decimal place.',2.4,'Yesterday’s profit was 200 × 8 − 250 × 3.','\\tfrac{870-850}{850}\\times100\\%\\approx2.4\\%')
],tarts,'Takings count sales. Costs count every tart baked.');
investigate(6,'Restore the middle month','January is 20% below February. March is 20% above February and equals 18,000.',[
 ask('Six equal blocks represent March. What is February?',15000,'Find one block and take five.','18000\\div1.2=15000'),
 ask('What is January?',12000,'Keep four of those five blocks.','15000(0.8)=12000'),
 ask('Find the percentage rise from January to March.',50,'Use January as the base.','\\tfrac{6000}{12000}\\times100\\%=50\\%'),
 pick('Add 2,000 to each month. How does the percentage rise change?',['Smaller','Equal','Larger'],'Smaller','The rise stays 6,000. Its starting amount grows.','$\\tfrac{6000}{14000}<\\tfrac{6000}{12000}$')
],income,'The same increase is a smaller fraction of a larger starting amount.');
investigate(7,'The broken bulbs','80 bulbs cost 20 each. One quarter break before the sale.',[
 ask('How many bulbs can still be sold?',60,'One column of every four is lost.','80\\times\\tfrac34=60'),
 ask('How much money must come in for a 20% profit?',1920,'The cost includes all 80 bulbs.','80(20)(1.2)=1920'),
 ask('How much should each remaining bulb sell for?',32,'Share the required income among the usable bulbs.','1920\\div60=32'),
 ask('At 22 each instead, what is the loss percentage?',17.5,'Compare 60 times 22 to the original cost.','\\tfrac{1600-1320}{1600}\\times100\\%=17.5\\%')
],bulbs,'Every unsold bulb still contributes to the cost.');
investigate(8,'One item, two discounts','20% off gives 20% profit. At 60% off, the loss is 50.',[
 ask('Take the marked price as 100%. What percentage is paid in the first sale?',80,'Remove 20% from 100%.','100\\%-20\\%=80\\%'),
 ask('The second sale price is half the first. As a percentage of cost, what is the second price?',60,'The first sale brings in 120% of cost.','120\\%\\div2=60\\%'),
 ask('The gap from 60% to cost is 50 dollars. Find cost.',125,'That gap is 40% of the cost.','50\\div0.4=125'),
 ask('Restore the marked price.',187.5,'Apply the profit first, then reverse the discount.','125(1.2)\\div0.8=187.5')
],i=>bars([['Marked',187.5,4,5],['First sale',150,3,4],['Second sale',75,3,2],['Cost',125,3]],187.5,i),'The second selling price is half of the first selling price.');
investigate(9,'Offset the shirt profit','80 shirts cost 50 each and earn 30% profit. Dresses cost 200 each and lose 20%. The overall loss is 1,000.',[
 ask('What profit do all the shirts earn?',1200,'Take 30% of their total cost.','80(50)(0.3)=1200'),
 ask('How much must the dresses lose altogether?',2200,'First wipe out the shirt profit. Then lose another 1,000.','1200+1000=2200'),
 ask('How many dresses were sold?',55,'Each dress loses 40.','2200\\div40=55')
],i=>bars([['Shirts +',1200,1],['Dresses −',2200,2],['Net loss',1000,0]],2200,i),'The total loss on dresses must cover the profit as well.');
investigate(10,'Return or discard?','500 toys cost 32 each. Plans I, II and III mark up by 30%, 40% and 50%, selling 90%, 80% and 70% respectively.',[
 ask('In plan I, how many toys are sold?',450,'Count nine tenths of 500.','500(0.9)=450'),
 ask('Find plan I’s profit if leftovers are discarded.',2720,'Subtract the cost of all 500 toys from the income on 450.','450(41.6)-16000=2720'),
 pick('Compare the first three bars. Which plan wins with no returns?',['I','II','III'],'I','Read the largest profit.','Plan I has the highest sales income.'),
 pick('Add 18 per leftover toy. Which plan now wins?',['I','II','III'],'II','The orange extensions show the money recovered.','Plan II recovers $100(18)=1800$ and earns $1920+1800=3720$.')
],i=>i<2?tiles(50,10,j=>j<45?blue:orange)+label(260,202,'Plan I  ·  10 toys per tile  ·  orange = unsold',ink,16):[2720,1920,800].map((n,j)=>{const y=26+j*65;return label(44,y+16,['I','II','III'][j])+panel(84,y,n*.09,32,blue)+(i>=3?panel(84+n*.09,y,81*(j+1),32,orange):'')+label(470,y+16,n+(i>=3?900*(j+1):0),ink,16)}).join(''),'The return policy changes which plan earns the most.');
investigate(11,'Fill the discount bands','Save 10% on the first 200, 20% on the next 100, 30% on the next 100 and 40% on the rest.',[
 ask('For a purchase of 320, how much reaches the 30% band?',20,'Fill 200 and 100 first.','320-200-100=20'),
 ask('Find the total saving on 320.',46,'Add the three savings separately.','20+20+6=46'),
 ask('For a purchase of 480, find the total saving.',102,'The first 400 save 70. The extra 80 save 40%.','70+80(0.4)=102'),
 ask('Above 400, which purchase gives an overall 20% discount?',450,'For an extra amount x, solve 70 + 0.4x = 0.2(400 + x).','x=50,\\quad 400+50=450')
],i=>{const v=[320,320,480,400,450][i];let x=28;return [200,100,100,100].map((w,j)=>{const a=x;x+=w*.92;return panel(a,84,w*.92-3,67,'#dae3f7')+panel(a,84,Math.max(0,Math.min(w,v-[0,200,300,400][j])*.92-3),67,[blue,violet,orange,red][j])+label(a+w*.46,58,(j+1)*10+'%')+label(a+w*.46,178,j===3?'Rest':j===0?'First 200':'Next 100',ink,14)}).join('')+label(260,212,i===3?'The first 400 save 70. How much more is needed?':'Purchase = '+v,ink,16)},'Only the amount in each band receives that band’s discount.');
investigate(12,'The free T-shirt','Shop A charges 1,600 for a jacket and includes the T-shirt for free. The overall discount is 36%.',[
 ask('What percentage of the two marked prices is paid?',64,'The free shirt accounts for the entire discount.','100\\%-36\\%=64\\%'),
 ask('Find the full marked total.',2500,'Divide the jacket price by the fraction paid.','1600\\div0.64=2500'),
 ask('What is the marked price of the free shirt?',900,'Take away the jacket price.','2500-1600=900'),
 pick('Shop B charges 1,800 + 700 less 800. Where is the pair cheaper?',['A','B'],'A','Find the net amount at each shop.','$1600<1800+700-800=1700$.')
],i=>bars([['Both',2500,2],['Jacket',1600,0],['T-shirt',900,3]],2500,i),'The free item represents 36% of the original total.');
investigate(13,'Test the handbag claim','A handbag makes 50% profit at half the marked price. Use a cost of 100.',[
 ask('Find the half-price selling amount.',150,'Add half the cost to the cost.','100(1.5)=150'),
 ask('Undo the half-price sale.',300,'Double the discounted selling amount.','150(2)=300'),
 ask('What is the profit percentage at full price?',200,'Use the excess over cost, divided by cost.','\\tfrac{300-100}{100}\\times100\\%=200\\%')
],i=>bars([['Cost',100,0,2],['Half price',150,1,3],['Marked',300,2,6]],300,i),'Selling for three times the cost gives a 200% profit.');
investigate(14,'Price the juice blend','Mix 100 mL of orange juice at 0.04 per mL with 150 mL of cranberry juice. Sell for 32.50 at 150% profit.',[
 ask('Recover the cost of the whole drink.',13,'Cost plus 150% of cost gives 250% of cost.','32.5\\div2.5=13'),
 ask('How much did the cranberry juice cost in total?',9,'Remove the cost of 100 mL of orange juice.','13-100(0.04)=9'),
 ask('Find the cost per mL of cranberry juice.',0.06,'Share its cost over 150 mL.','9\\div150=0.06'),
 ask('Orange rises 13% and cranberry falls 13%. Find the new total cost.',12.35,'Apply the changes to 4 and 9 separately.','4(1.13)+9(0.87)=12.35')
],i=>Array.from({length:5},(_,j)=>{let x=39+j*90;return panel(x+12,27,46,18,ink)+panel(x,43,70,112,j<2?orange:red)+panel(x+6,71,58,46,'white')+label(x+35,94,'50 mL',ink,14)}).join('')+label(116,187,i===4?'Orange · 4.52':i?'Orange · 4':'Orange',orange)+label(346,187,i===4?'Cranberry · 7.83':i>1?'Cranberry · 9':'Cranberry',red)+label(260,218,i===4?'Orange rises 13%. Cranberry falls 13% on a larger cost.':'Each carton holds the same volume.',ink,15),'The larger ingredient cost receives the decrease.');
investigate(15,'Compare the two offers','Spend 1,000. Method 1 saves 10% on stationery and 5% on books. Method 2 saves 12 per complete 150. The savings match.',[
 ask('How many full groups of 150 are there?',6,'The final 100 cannot earn another voucher.','1000=6(150)+100'),
 ask('Find the value of the vouchers.',72,'Each group earns 12.','6(12)=72'),
 ask('At 5% on everything the saving is 50. How much extra comes from stationery?',22,'Subtract the basic saving from the voucher saving.','72-50=22'),
 ask('Recover the amount spent on stationery.',440,'Only the extra 5% comes from stationery.','22\\div0.05=440')
],i=>i===0?tiles(20,10,j=>j<18?[blue,violet][Math.floor(j/3)%2]:'#c4cce0')+label(260,204,'Each tile represents 50. Group three tiles per voucher.',ink,16):
  panel(40,48,440,53,blue)+panel(40,48,193.6,53,violet)+label(136,75,'Stationery', 'white',18)+label(358,75,'Books','white',18)+
  panel(40,122,440,29,'#e7eaff')+panel(40,122,193.6,29,orange)+label(260,185,'Both get 5% off. Only stationery gets the extra 5%.',ink,17),'The last two tiles leave a remainder of 100.');
investigate(16,'Change the base','A bracelet earns 150% profit. Express the gap as a percentage of its selling price. Use a cost of 100.',[
 ask('Find the selling price.',250,'Add the profit to the cost.','100+150=250'),
 pick('Cost is x% below selling price. Which amount is the denominator?',['100','150','250'],'250','The starting amount is the selling price.','Measure 150 against the full selling price.'),
 ask('Find x.',60,'Three blocks make up the gap out of five blocks altogether.','\\tfrac{150}{250}\\times100\\%=60\\%')
],i=>bars([['Cost',100,0,2],['Profit',150,0,3],['Sale',250,1,5]],250,i),'The profit and the discount use different denominators.');
export const hasGraphic=id=>!!lessons[id];
export const mountGraphic=(id,root)=>run(root,lessons[id]);
