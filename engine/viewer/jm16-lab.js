// JM16 • Each construction is evaluated against the quantities on the question paper.
// All drawings share one coordinate system. No animation changes the student's step.
const ink='#172e52',teal='#00786c',blue='#365dcc',gold='#bc591b',mint='#d7f4e9',mist='#e2ebfc',sand='#ffe9c6'
const palette=[teal,blue,gold],light=[mint,mist,sand]
const fmt=x=>typeof x==='number'?String(+x.toFixed(3)):x
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const tex=x=>window.katex.renderToString(x,{throwOnError:true,strict:false})
const tx=(x,y,s,size=16,c=ink,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-weight="650" fill="${c}">${esc(s)}</text>`
const rect=(x,y,w,h,c=mist,r=5,stroke='none')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}"/>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(x,y,a,b,c=ink,w=2,d='')=>`<path d="M${x} ${y} L${a} ${b}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`
const path=(d,c,w=2,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const sum=a=>a.reduce((x,y)=>x+y,0),times=(a,k)=>a.map(x=>x*k)
const rat=a=>a.map(fmt).join(' : ')
const diff=(x,y,u='')=>Math.abs(x-y)<1e-6?'Exact match':fmt(Math.abs(x-y))+' '+u+(x>y?' over':' short')
function bars(labels,vs,unit='',parts=[],max=Math.max(...vs,1)){
 const h=135/vs.length
 return vs.map((v,i)=>{
  const y=18+i*h+h/2,w=v/max*288,p=parts[i],u=Array.isArray(unit)?unit[i]:unit
  return tx(17,y+6,labels[i],16,ink,'start')+rect(109,y-13,288,26,'#e3eaf1')+
    rect(109,y-13,w,26,palette[i%3])+ (p>1&&p<=36?repeat(p-1,k=>line(109+w*(k+1)/p,y-13,109+w*(k+1)/p,y+13,'white',1.8)):'')+
    tx(506,y+6,fmt(v)+u,17,palette[i%3],'end')
 }).join('')
}
const foot=s=>tx(260,181,s,16,ink)
function gauge(name,val,goal,unit='',head='Target',top=''){
 let k=436/Math.max(goal*1.22,val,1),x=42+k*goal
 return tx(42,34,name,17,ink,'start')+tx(478,35,fmt(val)+unit,24,teal,'end')+
 rect(42,70,436,32,'#dce6ef',9)+rect(42,70,k*val,32,val>goal?gold:teal,9)+
 line(x,52,x,116,ink,2,'5 3')+circle(x,52,4,ink)+tx(Math.max(108,Math.min(x,403)),139,head+' '+fmt(goal)+unit,16)+foot(top||diff(val,goal,unit.trim()))
}
function glasses(labels,vs,unit=' mL',cap=Math.max(...vs,1)){
 return vs.map((v,i)=>{
 const x=(i+.5)*520/vs.length,h=86*v/cap,c=palette[i]
 return tx(x,24,labels[i],16,c)+rect(x-47,36,94,94,'white',10,c)+rect(x-43,126-h,86,h,light[i],6)+
 (h?line(x-42,126-h,x+42,126-h,c,3):'')+repeat(8,k=>line(x-46,117-k*10,x-37,117-k*10,c,1.3))+tx(x,154,fmt(v)+unit,17,c)
 }).join('')
}
function balance(a,b,left,right,u=''){
 const d=Math.max(-23,Math.min(23,100*(b-a)/Math.max(1,a,b)))
 return path('M230 177L260 95L290 177Z',ink,2,mist)+line(112,97-d,408,97+d,ink,6)+circle(260,97,10,teal)+
 [a,b].map((v,i)=>{
 const x=i?408:112,y=97+(i?d:-d)
 return rect(x-90,y-58,180,52,light[i],9)+tx(x,y-39,i?right:left,14)+tx(x,y-14,fmt(v)+u,18,palette[i])+line(x-95,y,x+95,y,ink,5)
 }).join('')+tx(260,50,Math.abs(a-b)<1e-6?'=':a>b?'>':'<',28)
}
function track(distance,goal,start,label,end,extra=''){
 const scale=430/Math.max(({42:54,16:31.5,240:432,3.85:8.5})[goal]||goal*1.12,distance),x=36+distance*scale,f=36+goal*scale,b=36+start*scale
 return tx(28,29,label,17,ink,'start')+tx(492,29,fmt(distance)+' km',21,teal,'end')+
 rect(32,93,446,20,'#dae3ed',9)+rect(35,93,start*scale,20,blue,6)+rect(b,93,(distance-start)*scale,20,teal,5)+
 line(f,90,f,127,ink,2,'3 2')+path('M'+f+' 90l10-12h-20Z',gold,1,gold)+
 (label.startsWith('Bus')?rect(x-20,55,40,32,teal,6)+rect(x-16,60,32,11,'white',3)+circle(x-11,87,5,ink)+circle(x+11,87,5,ink):circle(x,56,7,teal)+path(`M${x} 66l-6 14 13 12m-13-12-15 9m18-20-14 0m14 0 10 9 8-6`,teal,4))+circle(b,103,4,'white')+
 tx(36,143,'0',14)+tx(Math.min(f,447),143,end,15)+foot(extra||diff(distance,goal,'km'))
}
const range=(label,min,max,step,init,unit='')=>({label,min,max,step,init,unit})
const pick=(label,options,init=0)=>({label,options,init})
const coins=(label,values,unit)=>({label,values,init:0,unit})
const stage=(en,zh,controls,goal,draw,hint,proof,bad)=>({en,zh,controls:[controls].flat(),goal:[goal].flat(),draw,hint,proof,bad})
const set=(title,story,...stages)=>({title,story,stages})
const scale=(en,zh,label,values,goal,draw,hint,proof)=>stage(en,zh,pick(label,values),values.indexOf(goal),i=>draw(values[i]),hint,proof)
const guided=(en,zh,label,lo,hi,step,start,target,unit,draw,hint,proof,bad)=>stage(en,zh,range(label,lo,hi,step,start,unit),target,draw,hint,proof,bad)
function grid(x,y,n,m,w,c){
 return rect(x,y,w,w,c,1)+repeat(n-1,i=>line(x+(i+1)*w/n,y,x+(i+1)*w/n,y+w,'white',1.2))+repeat(m-1,i=>line(x,y+(i+1)*w/m,x+w,y+(i+1)*w/m,'white',1.2))
}
function bookA(n){
 switch(n){
 case 1:return set('Sally’s payslip','Sally earned $296 in 8 hours. Every hour pays the same.',
 stage('Build one hour’s pay with the money tiles. Can all eight envelopes total $296?','點選鈔票和硬幣湊出一小時的工資，讓八份合共 $296。',coins('Add to each hour',[20,10,5,2,1],'$'),37,x=>
 repeat(8,i=>{let a=18+i%4*123,b=9+58*Math.floor(i/4);return rect(a,b,114,50,mint,6,teal)+path(`M${a} ${b}l57 27 57-27`,teal,1)+rect(a+28,b+10,58,30,'white')+tx(a+57,b+31,'$'+x,17,teal)})+tx(260,147,'8 hours  ·  $'+8*x+' of $296',21)+foot(diff(x*8,296,'dollars')),'A $1 increase adds $8 to the total.',String.raw`\frac{\$296}{8}=\$37\text{ per hour}`))
 case 2:return set('At the weighing counter','Twelve equal packs of chicken wings weigh 6,600 g.',
 stage('Stack weights on one pack until the whole batch balances.','在一包上加砝碼，使十二包的總重量達到 6600 克。',coins('One pack',[500,200,100,50,10],' g'),550,x=>balance(12*x,6600,'12 packs','Target',' g'),'Add 500 g first. How much is missing across twelve packs?',String.raw`6600\div12=550\text{ g per pack}`))
 case 6:return set('Fuel on the road','The car used 63 L on a 3,500 m trip.',
 scale('Pick the kilometre reading for this trip.','把里程錶的米數換成公里。','Kilometres',[3500,350,35,3.5,0.35],3.5,x=>gauge('Odometer',x*1000,3500,' m','Trip'),'One kilometre contains 1,000 metres.',String.raw`3500\div1000=3.5\text{ km}`),
 guided('Set the fuel used per kilometre. Empty exactly 63 L over the trip.','調整每公里耗油量，讓全程剛好用完 63 升。','Fuel rate',1,30,1,10,18,' L/km',x=>glasses(['Fuel available','For 3.5 km'],[63,x*3.5],' L')+foot(diff(x*3.5,63,'L')),'Multiply your rate by 3.5 to check the trip.',String.raw`\frac{63}{3.5}=18\text{ L/km}`))
 case 7:return set('Train speedometer','A train travels 240 km in 2 hours. Calibrate its display in metres per second.',
 stage('Switch both instruments to the requested units.','分別切換距離與時間，以米和秒顯示。',[pick('Distance',['km','m']),pick('Time',['h','min','s'])],[1,2],(x,y)=>rect(24,20,472,148,ink,18)+tx(260,56,'DISTANCE    ÷    TIME',16,'#a4ddd7')+tx(260,104,(x?'240 000 m':'240 km')+'  ÷  '+['2 h','120 min','7 200 s'][y],25,'white')+tx(260,143,'Display in '+['km','m'][x]+' per '+['hour','minute','second'][y],17,'#a4ddd7'),'One hour is 60 groups of 60 seconds.',String.raw`240\,000\text{ m}\div7200\text{ s}`),
 guided('Drive for 3 seconds. How far should the train go at the same speed?','調整三秒內的距離，讓兩小時的路程保持不變。','In 3 seconds',30,180,5,60,100,' m',x=>track(x*2.4,240,0,'2,400 three-second intervals','240 km'),'There are 2,400 groups of three seconds in this trip.',String.raw`\frac{240000}{7200}=\frac{100}{3}=33\frac13\text{ m/s}`))
 case 9:return set('Andrew’s bookmark','Andrew reads 30 pages in 15 minutes at a steady pace.',
 guided('Set the number of pages per minute to finish page 30 in 15 minutes.','調整每分鐘頁數，讓他在第 15 分鐘讀完 30 頁。','Reading rate',1,5,1,1,2,' pages/min',x=>gauge('After 15 minutes',x*15,30,' pages'),'Each minute adds the same number of pages.','30\\div15=2\\text{ pages/min}'),
 guided('Slide the bookmark to the page reached after 40 minutes.','移動書籤，找出讀了 40 分鐘後的頁數。','Bookmark',0,100,2,30,80,' pages',x=>rect(69,20,382,132,ink,8)+repeat(2,i=>rect(78+184*i,27,180,116,'white')+repeat(6,j=>line(95+184*i,48+j*14,237+184*i,48+j*14,mist)))+path(`M${82+3.47*x} 20h20v86l-10-10-10 10Z`,teal,1,teal)+foot('Page '+x+'   •   '+x/2+' minutes'),'Two pages take one minute.','40\\times2=80\\text{ pages}'))
 case 12:return set('The paper star workshop','Peter folds 15 stars in 30 minutes. His order is for 100 stars.',
 guided('Run the clock until there are exactly 100 stars. Use the number of stars you can make in half an hour.','依照每半小時的產量，調整時間摺出 100 顆星。','Workshop time',0,240,2,30,200,' min',x=>repeat(120,i=>tx(49+i%20*22,29+Math.floor(i/20)*23,'★',17,i<x/2?(i<100?teal:gold):'#d7dee7'))+foot(x/2+' stars   •   '+Math.floor(x/60)+' h '+x%60+' min'),'Count five rows of 20. Convert the minutes left over into part of an hour.',String.raw`100\times2=200\text{ min}=3\frac13\text{ h}`))
 case 13:return set('Inside a unit','A surface grows by 4 cm² per minute. A material costs $0.02 per cm³.',
 stage('Cut each 1 cm square into millimetre squares. Choose a division for each edge.','把每個正方形的長和闊都換成毫米。',[pick('Across',[1,5,10]),pick('Down',[1,5,10])],[2,2],(a,b)=>repeat(4,i=>grid(23+121*i,25,[1,5,10][a],[1,5,10][b],108,palette[i%2]))+foot('4 × '+[1,5,10][a]+' × '+[1,5,10][b]+' = '+4*[1,5,10][a]*[1,5,10][b]+' cells'),'Both edges of 1 cm need ten divisions.','4\\times10^2=400\\text{ mm}^2/\\text{min}'),
 guided('Convert the edges of a 1 m cube one dimension at a time. Stop at cm³.','每次轉換一個方向，直至三個方向都以厘米表示。','Converted edges',0,3,1,0,3,'',x=>path('M128 64l59-37h113l-59 37ZM241 64l59-37v96l-59 37Z',ink,2,mist)+rect(128,64,113,96,mint,1,ink)+tx(185,54,x?'100 cm':'1 m',15)+tx(84,118,x>=2?'100 cm':'1 m',15)+tx(342,42,x>=3?'100 cm':'1 m',15)+tx(394,109,'× '+(100**x).toLocaleString('en-US'),19,teal)+foot(x===3?'1,000,000 cubic centimetres':'Each converted edge adds a factor of 100'),'Volume uses length, width and height.','\\$0.02\\times100^3=\\$20\\,000/\\text{m}^3'))
 case 16:return set('Catch the finish line','Peter has run 9 km in the first hour. He must finish 42 km in 4 hours.',
 guided('Increase his pace for the last 3 hours. Land on the finish flag.','調整餘下三小時的加速幅度，剛好跑到終點。','Increase over 9 km/h',0,6,0.5,0,2,' km/h',x=>track(9+(9+x)*3,42,9,'Next 3 h at '+(9+x)+' km/h','42 km'),'Each extra 1 km/h adds 3 km over the remaining time.',String.raw`\frac{42-9}{4-1}-9=2\text{ km/h}`))
 case 18:return set('The last bag of flour','The shop started with 9.7 kg. After 35 pizzas, 1,300 g remains.',
 guided('Set the flour scoop so 35 pizzas leave 1,300 g.','調整每個薄餅的麵粉量，做完 35 個後須剩下 1300 克。','Scoop',100,270,5,200,240,' g',x=>gauge('Flour left',9700-35*x,1300,' g','Keep'),'Convert the starting flour to 9,700 g. Subtract what remains.','(9700-1300)\\div35=240\\text{ g}'),
 guided('Fill the oven with as many whole pizzas as the remaining bag allows. Can you make five?','用餘下的麵粉盡量做出完整薄餅。夠做五個嗎？','Bake',0,6,1,0,5,' pizzas',x=>repeat(6,i=>{const a=66+i%3*84,b=49+71*Math.floor(i/3);return circle(a,b,33,i<x?(i===5?gold:'#d48b32'):'#dae3ee')+circle(a,b,28,i<x?'#ffdb8e':'#f3f6fa')+(i<x?repeat(5,j=>circle(a+16*Math.sin(j*1.257),b+16*Math.cos(j*1.257),5,'#c14d33')):'')})+tx(390,77,Math.abs(1300-x*240)+' g',30,x>5?gold:teal)+tx(390,108,x>5?'missing':'left',19)+foot(x>5?'Not enough flour':x*240+' g used'),'Keep adding pizzas until another scoop would empty the bag.','1300-5(240)=100\\text{ g left}'))
 case 24:return set('One steady car','The car drives 3 h at 63 km/h, then 4 h at 56 km/h.',
 guided('Race the original car with a constant speed. Make both finish together after 7 hours.','設定另一輛車的固定速度，讓兩車在七小時後同時到達終點。','Steady speed',54,66,0.5,59.5,59,' km/h',x=>trip('16A24',7,[x],0),'The slower speed lasts longer. Match the total distance, not the midpoint.',String.raw`\frac{3(63)+4(56)}7=59\text{ km/h}`))
 case 26:return set('The coffee blender','Blend 5 kg of P at $320/kg with 3 kg of Q. The blend must cost $350/kg.',
 guided('Set the price of Q until the two sides of the bill balance.','調整 Q 每公斤的價格，讓混合成本與目標總價相等。','Q per kg',300,500,5,350,400,' $/kg',x=>balance(1600+3*x,2800,'5 P + 3 Q','8 kg × $350',' dollars'),'The 5 kg of P already cost $1,600.',String.raw`\frac{8(350)-5(320)}3=\$400/\text{kg}`))
 case 28:return set('Two milk lines','Line A fills 60 bottles in 30 min. Line B fills 100 in 40 min. Ship 810 bottles.',
 stage('Switch on both lines and set a shared stop time for the order.','開啟兩條生產線，設定同一個停機時間，剛好生產 810 瓶。',[pick('Line A',['Off','On'],1),pick('Line B',['Off','On']),range('Run for',0,240,2,30,' min')],[1,1,180],(a,b,x)=>bars(['Line A','Line B','Total'],[2*a*x,2.5*b*x,(2*a+2.5*b)*x],'',[],1080)+foot(diff((2*a+2.5*b)*x,810,'bottles')),'In two minutes A makes 4 bottles and B makes 5.',String.raw`810\div(2+2.5)=180\text{ min}=3\text{ h}`))
 case 31:return set('Move the bus stop','Home to school is 16 km in 27 min. Walk at 8 km/h, then ride at 70 km/h.',
 guided('Move the changeover time. The bus gets every minute left after walking.','移動上車時間，讓步行和乘車的路程合共 16 公里。','Walk first',0,27,1,6,15,' min',x=>trip('16A31',27,[x],0),'One more minute walking replaces one minute on the faster bus.',String.raw`\frac{31.5-16}{70-8}\times60=15\text{ min}`))
 case 34:return set('Via the park','Rachel averages 6.6 km/h for 35 min. She walks at 4.5 km/h for the first 10 min.',
 stage('Build the speed for the last 25 minutes. Reach the library at 3.85 km.','用速度卡組合出後段速度，讓總路程等於 3.85 公里。',coins('Park to library',[5,1,0.2,0.1,0.02,0.01],' km/h'),7.44,x=>track(.75+x*25/60,3.85,.75,'Home   →   park   →   library','3.85 km'),'The first leg covers 0.75 km. Divide the remaining distance by 25 minutes in hours.',String.raw`(3.85-0.75)\times\frac{60}{25}=7.44\text{ km/h}`))
 }
}

// A fixed unit is used for every row. Leftover material is shown separately.
function pack(values,labels,u,choices,g,proof){
 const grouping=scale('Find the largest pack size that leaves nothing over in any row.','選最大的共同包裝單位，使每一行都沒有剩餘。','Pack size'+(u?' ('+u+')':''),choices,g,size=>{
 const counts=values.map(v=>Math.floor(v/size)),cols=Math.min(Math.max(15,Math.ceil(Math.max(...counts)/2)),Math.max(...counts,1)),w=Math.min(27,325/cols),dh=152/values.length
 return values.map((v,i)=>{
  const y=12+i*dh,m=counts[i],rem=v%size,c=palette[i]
  return tx(13,y+18,labels[i],16,c,'start')+tx(505,y+18,m+' full',16,c,'end')+
  (Math.max(...counts)>64||values.length===3&&Math.max(...counts)>15?rect(104,y+2,315*m/Math.max(...counts),17,c):repeat(m,j=>rect(104+j%cols*w,y+2+Math.floor(j/cols)*19,w-3,16,c,3)))+
  tx(505,y+dh-10,rem?rem+' '+u+' left':'No remainder',14,rem?gold:teal,'end')+
  (rem?rect(104,y+dh-22,100,11,'white',3,gold)+rect(104,y+dh-22,100*rem/size,11,'#f3a65e',3)+tx(219,y+dh-12,'partial pack',13,gold,'start'):'')
 }).join('')+foot(values.every(v=>v%size===0)?(size===g?'Full packs     '+rat(counts):'Both fit. Is '+rat(counts)+' in simplest form?'):'Orange marks the amount that will not fill a pack.')
 },'All rows must divide exactly by the same number.',proof)
 grouping.bad=i=>{const k=choices[i],j=values.findIndex(v=>v%k);return j<0?'These packs fit. Can you find a larger pack that also fits every row?':labels[j]+' leaves '+values[j]%k+' '+u+'. Choose a size that divides every row exactly.'}
 return grouping
}
function join(labels,rows,common,keys,goal,proof){
 const j=labels.indexOf(common)
 const task=stage('Match both '+common+' entries at their smallest common value. Scale each pair together.','調整兩組的倍數，使共同項 '+common+' 變成相同且最小的數值。',rows.map((row,i)=>range(keys[i],1,Math.max(7,goal[i]+1),1,goal[i]===1?2:1,'×')),goal,(x,y)=>{
 const a=times(rows[0],x),b=times(rows[1],y),yes=a[j]===b[j]
 return labels.map((l,k)=>{
 const X=104+156*k
 return rect(X-68,11,136,139,k===j?(yes?mint:sand):'#ffffff',10)+tx(X,36,l,18)+tx(X,79,a[k]||'–',25,teal)+tx(X,131,b[k]||'–',25,blue)+line(X-56,97,X+56,97,mist)
 }).join('')+foot(yes?'Read across: '+rat(a.map((v,i)=>v||b[i])):common+' must have the same value in both rows.')
 },'Use the smallest common multiple. Both numbers in each pair change together.',proof)
 task.bad=(x,y)=>rows[0][j]*x===rows[1][j]*y?'The values match! Reduce both multipliers to the smallest pair.':'The two '+common+' entries still differ. Look for the first value in both times tables.'
 return task
}
function unitTarget(labels,parts,target,which,u,proof,zh){
 const k=Array.isArray(which)?parts[which[0]]-parts[which[1]]:which<0?sum(parts):parts[which]
 const unit=target/k
 return guided('Set the value of one section. Match '+(Array.isArray(which)?'the gap':which<0?'the total':labels[which])+' to '+target+u+'.',zh,'One section',0,2*unit,unit%1?0.5:unit>=100?10:1,0,unit,u,x=>bars(labels,times(parts,x),u,parts,2*unit*Math.max(...parts))+foot('One section × '+k+' = '+fmt(k*x)+u+'   •   Target '+target+u),'Count the equal sections represented by the known amount.',proof)
}
function bookB(n){
 switch(n){
 case 1:return set('Bundle the counters','Simplify 4 : 64 using equal groups.',pack([4,64],['4','64'],'',[1,2,3,4,8],4,'4:64=1:16'))
 case 3:return set('Zoom away the decimals','Write 0.5 : 0.8 in the smallest whole numbers.',
 scale('Zoom both strips together until the first whole-number ratio appears.','把兩行同時放大，找出最小的整數比。','Zoom',[1,2,5,10,20],10,x=>bars(['First','Second'],[.5*x,.8*x],'',[.5*x,.8*x].map(a=>Number.isInteger(a)?a:0))+foot('× '+x+'    →    '+rat([.5*x,.8*x])),'Five tenths and eight tenths use the same unit.','0.5:0.8=5:8'))
 case 5:return set('Cut matching slices','Compare half a cake with three quarters of the same size cake.',
 scale('Cut both cakes into the fewest equal slices that fit both shaded amounts.','用最少的等份切兩個餅，使兩邊的著色部分都是整份。','Slices per cake',[2,3,4,6,8],4,x=>[.5,.75].map((v,i)=>{
 let a=137+i*246
 return circle(a,79,62,'#dfe7ef')+path('M'+a+' 79v-62a62 62 0 '+i+' 1 '+(i?'-62 62':'0 124')+'Z',palette[i],1,palette[i])+repeat(x,j=>line(a,79,a+62*Math.sin(6.283*j/x),79-62*Math.cos(6.283*j/x),'white',2))+tx(a,173,fmt(v*x)+' slices',17)
 }).join(''),'The cut lines must reach both ends of each coloured region.',String.raw`\frac12:\frac34=\frac24:\frac34=2:3`))
 case 8:return set('Pack the two masses','6 kg : 900 g   ·   Find the simplest ratio without changing either mass.',
 scale('Change 6 kg into grams so both labels use the same unit.','先把 6 公斤換成克，讓兩邊使用相同單位。','Grams per kg',['?',10,100,1000],1000,x=>repeat(6,i=>{let a=23+i*80;return path(`M${a} 79l8-41 12-8-6-13h36l-6 13 12 8 8 41Z`,teal,1.8,mint)+tx(a+32,61,'1 kg',16,teal)})+
 tx(260,111,x==='?'?'6 kg  =  ? g':'Your trial:  6 × '+x+' g  =  '+6*x+' g',21,teal)+rect(120,130,280,43,mist,10)+tx(260,158,'Second mass    900 g',18,blue),'A kilogram contains one thousand grams. Only the first label needs changing.','6\\text{ kg}:900\\text{ g}=6000\\text{ g}:900\\text{ g}'),
 pack([6000,900],['6000 g','900 g'],'g',[100,200,300,450,600,900],300,'6000\\div300:900\\div300=20:3'))
 case 10:return set('The dress sale','Marked price $200. Selling price $140. Compare marked to selling.',pack([200,140],['Marked','Selling'],'$',[5,10,15,20,40,50],20,'200:140=10:7'))
 case 14:return set('Who weighs more?','Ben weighs 46 kg. May is 6 kg lighter and Tom is 8 kg heavier than Ben.',
 stage('Place May and Tom on the correct sides of Ben.','按體重差調整兩人的體重，以 Ben 為基準。',[range('May',34,58,1,46,' kg'),range('Tom',34,58,1,46,' kg')],[40,54],(a,b)=>bars(['May','Ben','Tom'],[a,46,b],' kg',[],58)+foot('May − Ben = '+(a-46)+' kg      Tom − Ben = '+(b-46)+' kg'),'Subtract 6 for May. Add 8 for Tom.','46-6=40,\\quad46+8=54'),
 pack([40,54],['May','Tom'],'kg',[1,2,4,6,8],2,'40:54=20:27'))
 case 18:return set('Cut and fold','Cut 40 m of wire in the ratio 5 : 11. Bend each piece into a square.',
 guided('Move the cut. Match the two perimeters to 5 and 11 equal sections.','移動切口，把鐵線分成 5 份和 11 份，再看兩個正方形的周界。','Cut at',2.5,37.5,.5,20,12.5,' m',x=>repeat(16,i=>rect(20+i*30,15,29,15,i<5?teal:blue,2))+line(20+x*12,7,20+x*12,43,gold,4)+[x,40-x].map((v,i)=>{let w=v*2.9;return rect(136+245*i-w/2,98-w/2,w,w,light[i],0,palette[i])+tx(136+i*245,178,fmt(v)+' m perimeter',16,palette[i])}).join(''),'There are 16 equal sections in 40 m. The cut must reach the colour change.',String.raw`40\div16=2.5,\quad 5(2.5)=12.5,\quad11(2.5)=27.5`))
 case 20:return set('Cherry’s two donations','Charities A and B receive 7 : 9. B receives $765.',unitTarget(['A','B'],[7,9],765,1,' $','765\\div9=85,\\quad16(85)=\\$1360','B 的九格合共 $765。調整每一格的金額。'))
 case 23:return set('Three-way packing','Simplify both ratios by grouping all three quantities.',pack([20,12,36],['20','12','36'],'',[2,3,4,6],4,'20:12:36=5:3:9'),pack([7,28,21],['7','28','21'],'',[1,3,7,14],7,'7:28:21=1:4:3'))
 case 25:return set('Clear every denominator','Scale all three fractions by the same number.',
 ...[[[1/5,1,5/6],['⅕','1','⅚'],[1,5,6,10,15,30],30,'\\frac15:1:\\frac56=6:30:25'],[[4/3,3/8,1/4],['4/3','⅜','¼'],[1,4,6,8,12,24],24,'\\frac43:\\frac38:\\frac14=32:9:6']].map(([vs,labels,ops,k,p])=>scale('Find the smallest multiplier that makes every row a whole number.','找出能把三項同時化成整數的最小倍數。','Multiplier',ops,k,x=>bars(labels,times(vs,x))+foot('Non-whole entries: '+vs.filter(v=>Math.abs(v*x-Math.round(v*x))>.00001).length),'Look for the least common multiple of the denominators.',p)))
 case 30:return set('Fold the triangle flat','The three angles are in the ratio 6 : 11 : 3. Together they make 180°.',
 guided('Rotate each one-part slice until all 20 slices make a straight angle. Read the orange angle.','轉動每一份，讓 20 份剛好組成平角。找出橙色的最小角。','Each part',1,10,.5,6,9,'°',x=>{
 let at=(i,r)=>[260-r*Math.cos(i*x*Math.PI/180),139-r*Math.sin(i*x*Math.PI/180)]
 return line(55,139,465,139,ink,2,'5 3')+repeat(20,i=>path('M260 139L'+at(i,115).join(' ')+' A115 115 0 0 1 '+at(i+1,115).join(' ')+' Z','white',1.3,i<6?teal:i<17?blue:gold))+tx(26,46,'6 parts',16,teal,'start')+tx(26,76,'11 parts',16,blue,'start')+tx(26,106,'3 parts',16,gold,'start')+tx(440,46,'Total '+20*x+'°',16)+tx(440,80,'3 × '+x+'°',17,gold)+tx(440,106,'= '+3*x+'°',18,gold)
 },'The three angles contain 6 + 11 + 3 equal slices.',String.raw`180^\circ\div20=9^\circ,\quad3(9^\circ)=27^\circ`))
 case 31:return set('Build a sandwich','Bread, ham and tomato weigh 3 : 4 : 2. Bread weighs 80 g.',
 guided('Set the number of 80 g portions that fit the whole sandwich.','每三格為 80 克。調整份數，使整個三文治剛好填滿。','80 g portions',0,4,1,1,3,'',x=>repeat(9,i=>{
 const y=15+15*i
 return rect(57,y,200,13,i<x*3?(i<3?'#dc9b44':i<7?'#ca6572':'#be4527'):'#e2e6ed',5)+
 (i===0||i===3||i===7?tx(284,y+14,['Bread × 3','','','Ham × 4','','','','Tomato × 2'][i],17,ink,'start'):'')
 })+foot(3*x+' of 9 parts   •   '+80*x+' g'),'The whole sandwich is nine parts, with three parts per portion.','(3+4+2)\\div3\\times80=240\\text{ g}'))
 case 33:case 34:case 37:case 53:return links(n)
 case 43:return set('Two changes of unit','Compare 300 cm² with 0.5 m², then 60 km/h with 20 m/s.',
 scale('Convert the second area. Apply the same length factor on each edge.','轉換第二個面積，長和闊各乘一次換算因子。','cm per m',[1,10,100,1000],100,x=>bars(['First','Second'],[300,.5*x*x],' cm²')+foot('0.5 × '+x+' × '+x+' square centimetres'),'One metre is 100 cm. Area needs both directions.','300:5000=3:50'),
 scale('Run the second vehicle for an hour. Select the number of seconds to simulate.','以每秒 20 米行駛一小時，選擇正確的秒數。','Seconds',[60,600,1800,3600],3600,x=>track(x*.02,72,0,'20 metres every second','1 hour',fmt(x/60)+' minutes elapsed'),'There are 60 seconds in each of 60 minutes.','20\\times3.6=72,\\quad60:72=5:6'))
 case 46:return set('The pump test','A pumps 520,000 mL in 2.5 h. B pumps 480 L in 2 h.',
 stage('Give each pump exactly one hour. Compare their outputs in litres.','把兩台水泵的運作時間都調到一小時，比較公升數。',[range('A',.5,2.5,.5,2.5,' h'),range('B',.5,2.5,.5,2,' h')],[1,1],(a,b)=>glasses(['Pump A','Pump B'],[208*a,240*b],' L',600)+foot('520,000 mL = 520 L'),'The original amounts cover different time intervals.','520\\div2.5=208,\\quad480\\div2=240'),
 pack([208,240],['Pump A','Pump B'],'L',[8,12,16,20,24],16,'208:240=13:15'))
 case 49:return set('The school census','1,260 people. Teachers to students is 1 : 8. Male to female students is 4 : 3.',
 unitTarget(['Teachers','Students'],[1,8],1260,-1,'','1260\\div9=140,\\quad8(140)=1120','先調整每一格人數，使師生合共 1260 人。'),
 unitTarget(['Male','Female'],[4,3],1120,-1,'','1120\\div7=160,\\quad4(160)=640,\\quad3(160)=480','只把 1120 名學生分成 7 份。'),
 pack([140,480],['Teachers','Female'],'',[10,20,30,40],20,'140:480=7:24'))
 case 52:return set('The juice transfer','Split 250 mL between A and B in the ratio 3 : 2. Then pour 25 mL from B to C.',
 guided('Pour into A. Leave two of the five equal portions in B.','倒入 A 杯，使 B 杯剩下五份中的兩份。','Into A',0,250,10,0,150,' mL',x=>glasses(['A','B'],[x,250-x],' mL',250)+foot('A : B = '+x+' : '+(250-x)),'Each portion holds 50 mL.','250\\div5=50,\\quad A=150,\\ B=100'),
 guided('Pour from B to C. Keep A fixed and transfer exactly 25 mL.','只從 B 倒 25 毫升到 C，A 杯不變。','B → C',0,100,5,0,25,' mL',x=>glasses(['A','B','C'],[150,100-x,x],' mL',150)+foot('Total   250 mL'),'Every millilitre gained by C is lost by B.','150:75:25=6:3:1'))
 case 56:return set('Share the fund','Abby takes one third, Boris takes one quarter, and Cindy receives the rest.',
 stage('Colour a strip of twelve shares. Leave Cindy’s share in orange.','把十二格分給 Abby 和 Boris，餘下橙色格子屬於 Cindy。',[range('Abby',0,6,1,1),range('Boris',0,6,1,1)],[4,3],(a,b)=>repeat(12,i=>rect(21+i*40,35,37,74,i<a?teal:i<a+b?blue:gold))+foot('Abby '+a+'     Boris '+b+'     Cindy '+(12-a-b)),'Divide 12 by 3 and by 4 separately.','12-4-3=5,\\quad A:B:C=4:3:5'),
 unitTarget(['Abby','Boris','Cindy'],[4,3,5],400,[2,1],' $','400\\div2=200,\\quad12(200)=\\$2400','Cindy 比 Boris 多 $400，調整每份金額。'))
 case 58:case 60:{
 const zoo=n===58,p=zoo?[4,7]:[10,7,3],v=zoo?[300,210]:[90,80,150],names=zoo?['Adults','Children']:['Regular','Kids','Road'],g=zoo?5:6,total=zoo?13350:11460
 return set(zoo?'Zoo ticket desk':'Bike hire desk',zoo?'4 adults at $300 and 7 children at $210 per group. The bill is $13,350.':'One fleet has 10 regular, 7 kids’ and 3 road bikes at $90, $80 and $150. Revenue is $11,460.',
 guided('Add whole groups until your receipt matches the bill. Read the total count.','保持每組比例，調整組數使收據金額吻合，再讀出總數。','Groups',1,10,1,1,g,'',x=>bars(names,times(p,x))+foot(sum(p)*x+(zoo?' visitors':' bikes')+'   •   $'+x*total/g+' of $'+total),'Work out the price of one complete group first.',zoo?'13350\\div2670=5,\\quad5(11)=55':'11460\\div1910=6,\\quad6(20)=120'))
 }
 }
}
function links(n){
 const abc=['a','b','c'],xyz=['x','y','z']
 if(n===33)return set('Read across the pairs','The shared letter already matches. Combine the other two entries in alphabetical order.',
 ...[[[1,2,0],[0,2,7]],[[4,0,5],[0,1,5]],[[2,0,9],[0,4,9]]].map(([a,b],i)=>{
 const goal=a.map((x,j)=>x||b[j])
 return stage(['a : b = 1 : 2 and b : c = 2 : 7','a : c = 4 : 5 and b : c = 1 : 5','c : a = 9 : 2 and c : b = 9 : 4'][i]+'. Set a, b and c.','把兩組資料放回 a、b、c 的正確位置。',abc.map(l=>range(l,0,9,1,0)),goal,(...v)=>bars(abc,v,'',v,9)+foot('a : b : c     '+rat(v)),'Write the shared letter only once.','a:b:c='+rat(goal))
 }))
 if(n===34)return set('Match a','a : b = 1 : 4   and   a : c = 3 : 5',join(abc,[[1,4,0],[3,0,5]],'a',['a : b','a : c'],[3,1],'a:b:c=3:12:5'))
 if(n===37)return set('Match b','a : b = 5 : 4   and   b : c = 3 : 7',join(abc,[[5,4,0],[0,3,7]],'b',['a : b','b : c'],[3,4],'a:b:c=15:12:28'))
 if(n===53)return set('Check Bella’s claim','Annie, Bella and Cathy split 90 cards. A : C = 3 : 5 and B : C = 2 : 1. Bella claims she gets 40 more than Annie.',
 join(['Annie','Bella','Cathy'],[[3,0,5],[0,2,1]],'Cathy',['A : C','B : C'],[1,5],'A:B:C=3:10:5'),
 guided('Share all 90 cards. Watch the gap between Bella and Annie.','分完 90 張卡，觀察 Bella 和 Annie 相差多少。','Cards per part',1,9,1,1,5,'',x=>bars(['Annie','Bella','Cathy'],times([3,10,5],x),'',[3,10,5],90)+foot(18*x+' of 90 cards     •     Gap = '+7*x),'There are 18 parts. Compare the gap with the claim.','90\\div18=5,\\quad(10-3)5=35\\ne40'))
 if(n===38)return set('Connect the equations','7y = 3x and 4z = y. Start with x : y = 7 : 3 and y : z = 4 : 1.',join(xyz,[[7,3,0],[0,4,1]],'y',['x : y','y : z'],[4,3],'x:y:z=28:12:3'))
 if(n===42)return set('Order the unknowns','2/x = 4/(5y) = 3/z. Compare the pairs x : y = 5 : 2 and y : z = 4 : 15.',
 join(xyz,[[5,2,0],[0,4,15]],'y',['x : y','y : z'],[2,1],'x:y:z=10:4:15'),
 scale('Pick the order that makes the bars climb from shortest to longest.','排列三個數，讓長條由短至長。','Order',['xyz','zyx','yxz','yzx','xzy','zxy'],'yxz',s=>bars([...s],[...s].map(x=>({x:10,y:4,z:15})[x])),'Start with the four-part bar.','y<x<z'))
 return set('Build a fraction','x : y = 5 : 12 and y : z = 3 : 10. Find the ratio of z − y to 2x + y.',
 join(xyz,[[5,12,0],[0,3,10]],'y',['x : y','y : z'],[1,4],'x:y:z=5:12:40'),
 pack([28,22],['z − y','2x + y'],'',[1,2,4,7],2,'\\frac{40-12}{2(5)+12}=\\frac{14}{11}'))
}
// Equation lab. Trial values are substituted on both pans before any transformation is revealed.
function equation(title,story,labels,goal,fn,names,proof,hint,extra){
 return set(title,story,stage('Balance the two sides. Use the smallest positive whole numbers that work.','調整未知數使天平平衡，使用最小的正整數解。',labels.map((l,i)=>range(l,title==='Cross products'?2:1,Math.max(8,goal[i]+6),1,title==='Cross products'?2:1)),goal,(...xs)=>balance(...fn(...xs),...names),hint,proof,(...xs)=>{
 let [a,b]=fn(...xs)
 return a===b?'Balanced. Divide the values by their common factor.':(a>b?'Left':'Right')+' is heavier by '+fmt(Math.abs(a-b))+'. '+hint
 }),...(extra?[extra]:[]))
}
function plan(big){
 const goal=big?200:80
 return set(big?'Carpet the conference room':'Read the bedroom plan',big?'A 10.5 cm × 9 cm plan represents an office of perimeter 78 m. The conference room measures 4 cm × 3 cm on the plan.':'A 4 cm × 3 cm plan uses a scale of 1 : 80. Find the actual perimeter and area.',
 guided(big?'Match the outer perimeter to 78 m. The shaded room uses the same scale.':'Enlarge the plan until each centimetre represents 80 cm.','調整比例尺，觀察平面圖的長、闊和周界。','1 cm represents',10,goal+40,10,40,goal,' cm',x=>{
 const w=(big?10.5:4)*x/100,h=(big?9:3)*x/100,k=big?6:30
 return rect(35,18,w*k,h*k,'white',1,ink)+rect(35,18,4*x*k/100,3*x*k/100,mint,0,teal)+tx(376,43,'Length   '+fmt(w)+' m',17)+tx(376,84,'Width   '+fmt(h)+' m',17)+tx(376,127,'Perimeter   '+fmt(2*(w+h))+' m',18,blue)+foot('Shaded floor   '+fmt(x*.04)+' m × '+fmt(x*.03)+' m')
 },'Change centimetres to metres by dividing by 100.',big?'7800\\div39=200,\\quad 1:200':'2(3.2+2.4)=11.2\\text{ m}'),
 guided('Lay strips across the shaded room. Cover the floor exactly.','逐行鋪滿著色區，不能超出房間。','Covered width',0,big?8:3,big?1:.2,0,big?6:2.4,' m',x=>rect(45,20,192,144,'white',0,ink)+rect(45,20,192,x*(big?24:60),teal,0)+repeat(big?6:12,i=>line(45,20+i*(big?24:12),237,20+i*(big?24:12),mist,1))+tx(374,70,fmt(x*(big?8:3.2))+' m²',27,teal)+tx(374,115,big?'$'+fmt(325*8*x):'Length 3.2 m',20),'Area is length times width.'+(big?' Carpet costs $325 per square metre.':''),big?'8(6)=48\\text{ m}^2,\\quad325(48)=\\$15600':'3.2(2.4)=7.68\\text{ m}^2'))
}
function bookC(n){
 const ratios={
 3:['Count the flock','Hens and ducks are in the ratio 5 : 11. There are 35 hens.',['Hens','Ducks'],[5,11],35,0,'','35\\div5=7,\\quad11(7)=77\\text{ ducks}'],
 7:['Find two missing values','a : b : c = 3 : 8 : 5, with c = 25.',['a','b','c'],[3,8,5],25,2,'','a=3(5)=15,\\quad b=8(5)=40'],
 8:['Enlarge the pattern','15 : 7 : 6 = x : 14 : y.',['x','Middle','y'],[15,7,6],14,1,'','x=15(2)=30,\\quad y=6(2)=12'],
 34:['Two price tags','Book to dictionary is 3 : 7. The dictionary costs $160 more.',['Book','Dictionary'],[3,7],160,[1,0],' $','160\\div4=40,\\quad7(40)=\\$280'],
 37:['Three rope lengths','Lengths are in the ratio 11 : 7 : 6. The extreme lengths differ by 15 cm.',['Longest','Middle','Shortest'],[11,7,6],15,[0,2],' cm','15\\div5=3,\\quad6(3)=18,\\quad7(3)=21']}
 if(ratios[n]){
 const [t,s,...rest]=ratios[n]
 return set(t,s,unitTarget(...rest,'調整每格代表的數值，用已知條件確定所有數量。'))
 }
 switch(n){
 case 1:return equation('Equal products','3 : 20 = 6 : 5b. Compare the two cross products.',['b'],[8],b=>[15*b,120],['3 × 5b','6 × 20'],'15b=120,\\quad b=8','The left side gains 15 per step.')
 case 10:return set('Mix the fruit punch','Apple, orange and mango juices are in the ratio 7 : 10 : 3. Apple juice is 700 mL.',
 stage('Fill the two missing jugs. One portion must be the same in all three.','調整橙汁和芒果汁，使每份的容量相同。',[range('Orange',0,1400,50,400,' mL'),range('Mango',0,700,50,500,' mL')],[1000,300],(a,b)=>glasses(['Apple × 7','Orange × 10','Mango × 3'],[700,a,b],' mL',1400)+foot('Per part    100   :   '+fmt(a/10)+'   :   '+fmt(b/3)+' mL'),'Divide 700 by 7 for one portion.','700\\div7=100,\\quad10(100)=1000,\\quad3(100)=300'))
 case 12:return set('Same multiplier','The quantities a and b are 8 and 10 times the same non-zero multiplier. Find a : b.',pack([8,10],['a','b'],'',[1,2,4,5],2,'8k:10k=4:5'))
 case 14:return equation('Move like terms','5q − 4p = 6p + q. Add 4p and subtract q on both sides.',['p','q'],[2,5],(p,q)=>[4*q,10*p],['4q','10p'],'4q=10p\\Rightarrow p:q=2:5','For every 2 units of p, try 5 of q.')
 case 16:case 18:{
 let beetle=n===16
 return set(beetle?'Magnify the beetle':'Draw the mosquito',beetle?'The real beetle is 0.9 mm long. The drawing measures 18 cm.':'The insect measures 0.4 cm in real life. Draw it at 7 : 1.',
 guided('Adjust the magnifier to match the drawing scale.','調整放大倍數，使圖像符合題目要求。','Magnification',1,beetle?300:12,1,1,beetle?200:7,'×',x=>{
 const w=x*(beetle?1.35:34)
 return `<g transform="translate(38 87) scale(${w/200})">`+repeat(3,i=>path(`M${54+i*39} -48l-20 48 20 48`,ink,4))+path('M170 0l28-22M170 0l28 22',ink,3)+rect(0,-31,138,62,teal,31)+line(4,0,130,0,mint)+circle(158,0,24,ink)+circle(166,-9,4,'white')+'</g>'+line(38,39,38+w,39,blue,2)+tx(260,24,'Drawing length   '+fmt((beetle?.9:.4)*x)+(beetle?' mm':' cm'),18)+foot(beetle?'Target    18 cm = 180 mm':'Target    7 times the original length')
 },'Drawing length equals real length times magnification.',beetle?'180:0.9=200:1':'0.4\\times7=2.8\\text{ cm}'))
 }
 case 23:return equation('Cross products','15 : (2b + 1) = 5 : (b − 1). Compare opposite products.',['b'],[4],b=>[15*(b-1),5*(2*b+1)],['15(b − 1)','5(2b + 1)'],'15b-15=10b+5\\Rightarrow b=4','The left side gains five more per step.')
 case 25:return equation('Two brackets','(2a − b) : (3a + b) = 4 : 11. Cross multiply and collect terms.',['a','b'],[3,2],(a,b)=>[10*a,15*b],['22a − 12a','11b + 4b'],'10a=15b\\Rightarrow a:b=3:2','Find a common multiple of 10 and 15.')
 case 29:return equation('Balance the coefficients','5(x + 2y) = 6(3x − 4y). Collect y on the left and x on the right.',['x','y'],[34,13],(x,y)=>[34*y,13*x],['10y + 24y','18x − 5x'],'34y=13x\\Rightarrow x:y=34:13','The first shared multiple is 34 × 13.')
 case 31:return equation('Reuse the balance','5(3x − 2y) = 2(2x + 5y). First match the collected terms.',['x','y'],[20,11],(x,y)=>[11*x,20*y],['15x − 4x','10y + 10y'],'11x=20y\\Rightarrow x:y=20:11','Try the first common multiple of 11 and 20.',stage('Use x = 20 and y = 11 to build the new pair.','代入剛才的比例，分別計算新比的兩項。',[range('6y − x',0,70,1,20),range('4x − 3y',0,80,1,11)],[46,47],(a,b)=>bars(['66 − 20','80 − 33'],[a,b],'',[],80)+foot(rat([a,b])),'Use six copies of y and four of x.','(66-20):(80-33)=46:47'))
 case 32:return equation('Remove the brackets','3(3x − 2y) = 4(2x + 3y). Balance the remaining terms.',['x','y'],[18,1],(x,y)=>[x,18*y],['9x − 8x','6y + 12y'],'x=18y','Set y to 1, then adjust x.',stage('Use x = 18 and y = 1 to set the numerator and denominator.','代入 x 和 y，分別組成分子及分母。',[range('x − 5y',0,20,1,0),range('2x + y',1,45,1,1)],[13,37],(a,b)=>bars(['18 − 5','36 + 1'],[a,b]),'Subtract five from eighteen and add one to twice eighteen.','\\frac{18-5}{36+1}=\\frac{13}{37}'))
 case 38:case 42:case 44:return links(n)
 case 47:return equation('Reconstruct two numbers','The sum to difference is 5 : 2. Match twice the sum to five times the difference.',['Larger','Smaller'],[7,3],(a,b)=>[2*(a+b),5*(a-b)],['2(a + b)','5(a − b)'],'3a=7b\\Rightarrow a:b=7:3','The sum and difference can be 10 and 4.')
 case 49:return equation('Blend two teas','A costs $720/kg, B costs $525/kg. Balance the excess and saving relative to $620/kg.',['A (kg)','B (kg)'],[19,20],(a,b)=>[100*a,95*b],['A excess ($)','B saving ($)'],'100x=95y\\Rightarrow x:y=19:20','Each kg of A adds $100. Each kg of B saves $95.')
 case 51:return set('Who stayed?','Male to female volunteers = 4 : 7. After 3 men and 6 women leave, the ratio becomes 7 : 12.',
 guided('Change the original group size until the remaining counts have equal cross products.','調整原來每份人數，直至餘下男女比例等於 7 比 12。','People per part',1,15,1,2,6,'',k=>bars(['Men left','Women left'],[4*k-3,7*k-6])+foot('12 × '+(4*k-3)+' = '+12*(4*k-3)+'     |     7 × '+(7*k-6)+' = '+7*(7*k-6)),'Subtract the withdrawals before comparing.','k=6,\\quad(4+7)6=66'))
 case 54:return set('Transfer the profit','Chan, Wong and Lee start at 5 : 6 : 9. Wong pays Chan $7,000. The new ratio is 6 : 5 : 9.',
 guided('Set one part so the transfer swaps the first two shares.','調整每份金額，使轉帳後首兩人的份額剛好互換。','One part',2000,12000,500,4000,7000,' $',x=>bars(['Chan','Wong','Lee'],[5*x+7000,6*x-7000,9*x],' $')+foot('After transfer   '+rat([5+7000/x,6-7000/x,9])),'Lee keeps nine parts. Chan gains exactly one.','20\\times\\$7000=\\$140000'))
 case 57:case 59:return plan(n===59)
 }
}

function chart(reverse){
 const pairs=reverse?[[2,40],[4,20],[16,5]]:[[6,10],[9,15],[30,50]]
 const f=x=>reverse?80/x:x*5/3
 return set(reverse?'Reshape the product':'Follow the rate',reverse?'Inverse proportion. The point (2, 40) is fixed. Keep the area xy unchanged.':'Direct proportion. Start with (6, 10). Every point must lie on the same ray from zero.',
 ...pairs.slice(1).map(([x,y],i)=>guided('Move the point on x = '+x+' until it fits the '+(reverse?'curve. Keep xy = 80.':'line through the known point.'),'沿著虛線移動圓點，讓它落在'+(reverse?'反比例曲線':'正比例直線')+'上。','y at x = '+x,1,60,1,30,y,'',v=>{
 const X=t=>34+t*(reverse?13:8),Y=t=>164-t*2.4
 return repeat(7,j=>line(34,Y(j*10),306,Y(j*10),'#c7d8e8',1)+tx(23,Y(j*10)+4,j*10,11))+line(34,12,34,164)+line(34,164,311,164)+
 (reverse?rect(34,Y(v),X(x)-34,164-Y(v),'#d9edf0',0):'')+
 path('M'+Array.from({length:161},(_,j)=>{const t=reverse?1.34+j*.12:j*.21;return [X(t),Y(f(t))].join(' ')}).join('L'),teal,3)+line(X(x),14,X(x),164,blue,2,'4 4')+
 pairs.slice(0,i+1).map(([a,b])=>circle(X(a),Y(b),5,teal)+tx(X(a),182,a,14)).join('')+circle(X(x),Y(v),8,blue)+tx(X(x),182,x,15,blue)+tx(413,53,'('+x+', '+v+')',24,blue)+tx(413,96,reverse?'x × y':'y ÷ x',17)+tx(413,132,fmt(reverse?x*v:v/x),24,teal)
 },reverse?'Keep the rectangle at 80 square units.':'Multiply x by five thirds.',reverse?'y=\\frac{80}{'+x+'}='+y:'y=\\frac{5}{3}('+x+')='+y)))
}
function bookD(n){
 switch(n){
 case 1:case 8:return chart(n===8)
 case 4:return set('Weigh the red beans','Red beans cost $15 per 100 g. Weigh out exactly 360 g and read the price.',stage('Build the order from the weight tiles. Each 10 g costs $1.50.','點選砝碼湊足 360 克，觀察總價。',coins('Weights',[200,100,50,20,10],' g'),360,x=>gauge('Red beans',x,360,' g','Order','Price   $'+fmt(.15*x)),'Three 100 g portions still leave 60 g.','360\\times\\frac{15}{100}=\\$54'))
 case 11:return set('Same area, new shape','M and N are inversely proportional. A 12 by 60 rectangle has area 720.',...[[24,30,'M'],[4,180,'N']].map(([a,b,l])=>guided('Adjust '+l+' until the rectangle has area 720. The other side is '+a+'.','調整長方形的邊長，保持面積為 720。',l,1,2*b,1,b/2,b,'',x=>rect(24,16,452,156,'#e2eaf3')+rect(24,172-a*6,x*450/(2*b),a*6,'#80d6c2',1)+tx(250,39,'Area   '+x*a+' / 720',18,ink)+tx(250,129,a+' × '+x,19,ink),'For a fixed area, a longer side needs a shorter partner.',l+'=720\\div'+a+'='+b)))
 case 12:return set('Share the bottle','Six children get 800 mL each. Share the same bottle equally among 32 children.',
 guided('Choose the pour for each child. Fill all 32 cups without any juice left.','調整每杯容量，讓 32 人剛好分完整瓶果汁。','Per cup',25,300,5,80,150,' mL',v=>repeat(32,i=>{let x=17+i%8*41,y=11+Math.floor(i/8)*37;return rect(x,y,31,32,'white',4,blue)+rect(x+2,y+30-v*.09,27,v*.09,i*v+v>4800?gold:teal,3)})+tx(432,68,32*v+' mL',22)+tx(432,100,'of 4,800 mL',16)+foot(diff(32*v,4800,'mL')),'The total stays at 6 × 800 mL.','4800\\div32=150\\text{ mL}'))
 case 17:return set('Can we ship today?','20 workers assemble 900 phones a day. Hire 16 more and compare output with an order for 1,600.',
 guided('Find the fewest extra workers needed for 1,600 phones. Will 16 be enough?','找出達到目標的最少新增人數，判斷多聘 16 人是否足夠。','Extra workers',0,24,1,0,16,'',x=>gauge((20+x)+' workers',45*(20+x),1600,' phones','Order'),'Each worker makes 45 phones a day.','36(45)=1620,\\quad1620-1600=20\\text{ spare}'))
 case 19:return set('Cover the breakdown','36 machines finish in 8 hours. Four machines stop working. Keep the workload at 288 machine-hours.',
 guided('Extend the shift for the remaining 32 machines until the full order is covered.','為餘下 32 部機器增加工時，完成同一批訂單。','Extra time',0,4,.25,0,1,' h',x=>gauge('32 machines × '+(8+x)+' h',32*(8+x),288,'','Workload'),'One extra hour restores 32 machine-hours.','288\\div32-8=1\\text{ extra hour}'))
 case 24:return set('Balloon team','10 extra volunteers make 100 extra balloons in half an hour. The original team made 200.',
 guided('Build the original team. Each cluster stands for one volunteer’s 10 balloons.','調整原有義工人數，每一束代表一名義工吹的十個氣球。','Original team',1,30,1,10,20,'',v=>repeat(30,i=>{let x=43+i%10*48,y=26+Math.floor(i/10)*48;return line(x,y,x,y+23,'#a0b3c6',1)+circle(x,y,16,i<v?palette[i%3]:'#dce4eb')+(i<v?tx(x,y+5,'10',14,'white'):'')})+foot(v*10+' of 200 balloons'),'Use the change in output to find one person’s rate.','200\\div(100\\div10)=20'))
 case 25:return equation('The peach stall','Peter can buy 24 peaches. At $2 more each he can buy only 20 with the same money.',['Original price ($)'],[10],p=>[24*p,20*(p+2)],['24 at old price','20 at new price'],'24p=20(p+2)\\Rightarrow p=\\$10','The saving on four peaches covers twenty $2 increases.')
 case 28:return set('Recycling shift','10 workers process 4 tonnes in 6 days. Plan the output for 12 workers over 2 full weeks.',
 stage('Schedule the new team. Each square represents one worker for one day.','設定新的人數和日數。每格代表一人工作一天。',[range('Workers',1,15,1,10),range('Days',1,16,1,6)],[12,14],(w,d)=>repeat(15,i=>repeat(16,j=>rect(17+17*j,10+i*10,15,8,i<w&&j<d?teal:'#dfe7f0',1)))+tx(400,50,w*d+' worker-days',17)+tx(400,96,fmt(w*d/15)+' t',28,blue)+foot('60 worker-days process 4 tonnes'),'Two seven-day weeks give 14 days.',String.raw`4\times\frac{12(14)}{10(6)}=11.2\text{ t}`))
 }
}
export function model(id){
 const b=id.slice(2,3),n=+id.slice(3)
 return {A:bookA,B:bookB,C:bookC,D:bookD}[b](n)
}

const why={
 '16A1':'每小時多一元，八小時就多八元。把總收入平均分成八份，就得到時薪。',
 '16A2':'天平左邊放的是十二包，所以每包加 50 克，左邊就增加 600 克。',
 '16A7':'三秒行 100 米，一秒就行三分之一的距離。保留分數可以避免過早取近似值。',
 '16A12':'200 分鐘是 3 小時另 20 分鐘。20 分鐘佔一小時的三分之一。',
 '16A16':'如果全程維持每小時 9 公里，四小時便少跑 6 公里。把差距平分到餘下三小時，每小時要多跑 2 公里。',
 '16A18':'做完五個還有 100 克，但第六個需要 240 克，所以最多能多做五個。',
 '16A24':'慢速路段多了一小時，所以全程平均速度應略低於兩個速度的中點 59.5。',
 '16A26':'P 每公斤比平均便宜 $30，五公斤合共省 $150。這筆錢平分給三公斤 Q，每公斤便可多花 $50。',
 '16A28':'兩條生產線同時運作，所以要把同一段時間內的產量相加。',
 '16A31':'每多走一分鐘，就少坐一分鐘巴士。調整上車時間時，改變的是兩段路程，總時間仍是 27 分鐘。',
 '16B5':'把半個餅切成兩個四分之一，就可以直接比較片數。',
 '16B8':'每包同樣重 300 克，第一堆裝了 20 包，第二堆裝了 3 包。兩邊都剛好裝完，所以重量比等於包數比。',
 '16B18':'把鐵線彎成正方形不會改變線的長度。每段線的長度就是正方形的周界。',
 '16B30':'三個內角合共 180°，分成 20 份。橙色只佔 3 份，所以是最小角。',
 '16B31':'三份麵包重 80 克，整個三文治有九份，剛好是麵包重量的三倍。',
 '16B37':'兩組數都包含 b。先把 4 份和 3 份都變成 12 份，才可以把兩組資料合起來。',
 '16B49':'第一組的八份是全體學生。第二組的七份只代表學生，不能把老師計算在內。',
 '16B52':'從 B 倒進 C 的 25 毫升只是換了位置。以每 25 毫升為一份，三杯分別有 6、3、1 份。',
 '16B53':'Bella 和 Annie 相差七份，每份五張，所以實際只差 35 張。',
 '16D8':'當橫邊變長，直邊要按相反倍數縮短，長方形面積才不變。'
}
function attempts(id,a,b){
 switch(id){
 case '16A1':return '$'+a+'/h → $'+8*a
 case '16A2':return a+' g × 12 → '+a*12+' g'
 case '16A16':return (9+a)+' km/h → '+fmt(36+3*a)+' km'
 case '16A24':return a+' km/h → '+fmt(a*7)+' km'
 case '16A31':return 'Walk '+a+' min → '+fmt(31.5-62*a/60)+' km'
 case '16B18':return a+' m + '+(40-a)+' m'
 case '16B37':return 'b = '+4*a+' and '+3*b
 case '16B8':{const k=[100,200,300,450,600,900][a];return k+' g → remainders '+6000%k+' g, '+900%k+' g'}
 default:return ''
 }
}
const style=`
.j16{font:16px/1.43 'Segoe UI',system-ui,sans-serif;color:#172e52;--green:#00786c;container-type:inline-size;max-width:720px;margin:auto;text-align:left;letter-spacing:normal}
.j16 *{box-sizing:border-box}
.j16 button,.j16 input{font:inherit;touch-action:manipulation;min-width:0;cursor:pointer}
.j16 button{color:#19395f;background:white;border:1px solid #c6d3df;border-radius:10px;font-weight:650;min-height:40px;padding:7px 13px;line-height:1.2}
.j16 button:hover{border-color:#008779;background:#effbf6}
.j16 button:focus-visible,.j16 input:focus-visible{outline:3px solid #ea9c45;outline-offset:1px}
.j16 .head,.j16 .actions,.j16 .row,.j16 .meter,.j16 .strip{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.j16 .head,.j16 .strip,.j16 .meter{justify-content:space-between}
.j16 .head{color:var(--green);font-size:13px;font-weight:750;letter-spacing:1.1px;text-transform:uppercase}
.j16 .link{font-size:14px;color:#425d7d;border:0;background:none;min-height:32px;padding:4px}
.j16 h2{font:700 clamp(21px,4.8cqw,29px)/1.17 'Segoe UI',sans-serif;letter-spacing:-.55px;margin:3px 0 7px}
.j16 p{margin:0}.j16 .story{font-size:clamp(15px,3.2cqw,18px)}
.j16 .task{border-left:4px solid var(--green);padding:7px 12px;margin:12px 0;background:#e9f5f0;border-radius:0 10px 10px 0;font-weight:650}
.j16 .replay{margin-top:7px;background:#e9eef7;border-radius:10px;padding:3px 9px 3px 4px}
.j16 .replay button{border:0;color:white;background:#284d92;padding:6px 10px;min-height:34px;font-size:14px}
.j16 .time{font-size:14px;font-variant-numeric:tabular-nums;min-width:68px;text-align:right}
.j16 .touchhelp{color:#3462a8;font-size:14px;margin:6px 0;font-weight:600}
.j16:has(.touchhelp) svg{touch-action:none;cursor:crosshair}
.j16 .task small[hidden]{display:none}.j16 .task small{display:block;font-size:14px;font-weight:500;color:#315d58;margin-top:4px}
.j16 .art{border-radius:14px;border:1px solid #d7e0e9;overflow:hidden;background-color:#f3f7fb;background-image:radial-gradient(#cbdae888 .8px,transparent .9px);background-size:15px 15px;position:relative}
.j16 svg{display:block;width:100%;height:auto;max-height:245px;font-family:'Segoe UI',system-ui,sans-serif;font-variant-numeric:tabular-nums}
.j16 .j16-control{padding:9px 0;border-bottom:1px solid #e2e7ec}
.j16 .meter{font-size:15px;font-weight:650;margin-bottom:4px}
.j16 output{color:var(--green);font-variant-numeric:tabular-nums;font-weight:750;font-size:18px}
.j16 input[type=range]{width:0;flex:1;min-width:72px;accent-color:var(--green);height:34px;margin:0;touch-action:none}
.j16 .nud{width:40px;padding:0;font-size:22px}
.j16 .on,.j16 .on:hover{background:#203f6b;color:white;border-color:#203f6b}
.j16 .coin{color:#874618;background:#ffefd3;border-color:#dfb974}
.j16 .actions{margin-top:9px;gap:6px}
.j16 .go,.j16 .go:hover{background:#00786c;color:white;padding:11px 17px;border:0;margin-left:auto}
.j16 .note{font-size:15px;color:#435977;margin-top:8px}
.j16 .note:empty{display:none}
.j16 .bad{background:#fff0db;color:#86460f;padding:9px;border-radius:9px}
.j16 .work{padding:9px 10px;background:#f2f6fe;margin-top:10px;border-radius:10px}
.j16 .math{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:6px 0;overflow-wrap:anywhere}
.j16 .math+.math{border-top:1px solid #d9e3ef}
.j16 .math b{font-size:14px;color:#275599}
.j16 .win{background:#dcf5e9;color:#005f53;padding:12px;border-radius:10px;margin-top:10px}
.j16 .katex{font-size:1.12em;white-space:normal}
.j16 .katex .base{white-space:nowrap}
.j16 .steps{display:flex;gap:3px;flex:1;max-width:94px}
.j16 .steps i{flex:1;height:5px;background:#dae3ec;border-radius:4px}
.j16 .steps i.past{background:#00786c}
.j16 .stamp{font-weight:700;letter-spacing:1px;font-size:12px;color:#356293;text-transform:uppercase}
.j16 .task .stamp{display:block;color:var(--green);margin-bottom:2px}
.j16 .stack{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.j16 button:disabled{cursor:default;opacity:.5}
@media(max-width:900px){#graphic.drawer:has(.j16){top:var(--top);height:auto}}
.j16 .lesson{margin-top:7px;font-size:15px;line-height:1.45;color:#17433f}
.j16 .attempt{font-size:14px;margin-top:7px;color:#665238}
.j16 .attempt:empty{display:none}
@container(max-width:420px){.j16 button{padding:7px 9px;font-size:14px}.j16 .actions{gap:4px}.j16 .go{padding:10px}.j16 .math{font-size:14px}.j16 .task{font-size:15px}.j16 .row{gap:5px}.j16 .head{letter-spacing:.5px}.j16 .steps{max-width:44px}}
@media(prefers-reduced-motion:no-preference){.j16 .win,.j16 .work .math:last-child{animation:j16rise .35s ease-out}}
@keyframes j16rise{from{opacity:.35;transform:translateY(6px)}}
`
export function mountGraphic16(root,m){
 if(!document.getElementById('jm16-style')){
 const sheet=document.createElement('style');sheet.id='jm16-style';sheet.textContent=style;document.head.append(sheet)
 }
 const wrap=document.createElement('section')
 wrap.className='j16'
 root.replaceChildren(wrap)
 const {title,story,stages}=model(m.id)
 const $=s=>wrap.querySelector(s), all=s=>[...wrap.querySelectorAll(s)]
 const button=(text,action,cl='',extra='')=>`<button type="button" data-do="${action}" class="${cl}" ${extra}>${esc(text)}</button>`
 let trials=[],at=0,values=[],done=0,history=[],timer,mode=false,zh=true
 const step=()=>stages[at]
 const exp=experiments[m.id]
 let raf=0,progress=1,live=false
 function duration(){
  return m.id==='16A12'?values[0]:m.id==='16A28'?values[2]:m.id==='16A9'&&!at?15:exp[0]
 }
 function stop(){
  cancelAnimationFrame(raf);raf=0
  if($('[data-do=play]'))$('[data-do=play]').textContent='▶ '+exp[2]
 }
 function play(){
  const running=!!raf
  stop()
  if(running)return
  if(progress>=1)progress=0
  live=true
  const start=performance.now()-progress*6400
  $('[data-do=play]').textContent='Ⅱ Pause'
  const tick=now=>{
   if(!wrap.isConnected||root.closest('[aria-hidden=true]')){stop();return}
   progress=Math.max(0,Math.min(1,(now-start)/6400))
   paint()
   if(progress<1)raf=requestAnimationFrame(tick)
   else stop()
  }
  raf=requestAnimationFrame(tick)
 }
 function clear(){clearInterval(timer);timer=null;stop()}
 function amount(x,u){return u==='$'?'$'+fmt(x):fmt(x)+(u||'')}
 function tool(c,i){
 const badge=`<output data-index="${i}"></output>`
 let part=''
 if(c.options)part=c.options.map((v,j)=>button(v,'pick:'+i+':'+j,'','aria-pressed="false"')).join('')
 else if(c.values)part=c.values.map(v=>button('+'+amount(v,c.unit),'add:'+i+':'+v,'coin')).join('')+button('Undo','undo')+button('Clear','clear')
 else part=button('−','delta:'+i+':-1','nud',`aria-label="Decrease ${esc(c.label)}"`)+`<input type="range" aria-label="${esc(c.label)}" data-slider="${i}" min="${c.min}" max="${c.max}" step="${c.step}" value="${values[i]}">`+button('+','delta:'+i+':1','nud',`aria-label="Increase ${esc(c.label)}"`)
 return `<div class="j16-control"><div class="meter"><span>${esc(c.label)}</span>${c.options?'':badge}</div><div class="row">${part}</div></div>`
 }
 const note=(text='',bad=false)=>{const el=$('.note');el.classList.toggle('bad',bad);el.textContent=text}
 function paint(){
 const s=step()
 const fig=$('svg')
 const end=exp?duration():0,t=+(end*progress).toFixed(2)
 if($('[data-clock]')){
  $('[data-clock]').value=progress*1000
  $('.time').textContent=m.id==='16B52'?Math.round(progress*100)+'%':fmt(t)+' '+exp[1]
 }
 fig.innerHTML=live?trip(m.id,t,values,at):s.draw(...values)
 fig.setAttribute('aria-label',[...fig.querySelectorAll('text')].map(t=>t.textContent).join(', '))
 all('output').forEach(el=>{const i=+el.dataset.index;el.textContent=amount(values[i],s.controls[i].unit)})
 all('[data-slider]').forEach(el=>el.value=values[+el.dataset.slider])
 all('[data-do^="pick:"]').forEach(b=>{const [,i,j]=b.dataset.do.split(':'),yes=values[i]===+j;b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes)})
 }
 function render(reset=true){
 clear();mode=false;live=false;progress=1
 const s=step(),complete=done>at,finished=complete&&done===stages.length
 if(reset){trials=[];root.scrollTop=0;values=complete?[...s.goal]:s.controls.map(c=>c.init);history=[]}
 wrap.innerHTML=`<div class="head"><span>JM16 ${m.id[2]} · Q${m.id.slice(3)}</span><span class="steps">${repeat(stages.length,i=>`<i class="${i<=at?'past':''}"></i>`)}</span><div class="stack">${button(zh?'中 / EN':'EN','lang','link')}${button('↺ Restart','reset','link')}</div></div>
 <h2>${esc(title)}</h2><p class="story">${esc(story)}</p>
 <div class="task"><span class="stamp">${complete?'✓ Matched':'Task '+(at+1)+' of '+stages.length}</span>${esc(s.en)}<small ${zh?'':'hidden'}>${esc(s.zh)}</small></div>
 <div class="art"><svg role="img" viewBox="0 0 520 194"></svg></div>
 ${exp&&!complete?'<div class="row replay">'+button('▶ '+exp[2],'play')+'<input aria-label="Replay position" type="range" min="0" max="1000" value="1000" data-clock><span class="time"></span></div>':''}
 ${!complete&&cutPoint(m.id,at,0,0,values)?'<div class="touchhelp">'+({'16B18':'Drag the cut along the wire','16B30':'Drag the last ray around the centre','16B52':'Slide up or down inside the receiving cup','16A9':'Slide the bookmark across the book','16A18':'Tap the last pizza to bake','16C10':'Set the level in either of the last two jugs','16D1':'Drag the blue point up or down','16D8':'Drag the blue point up or down'}[m.id]||'Drag down to lay strips')+'</div>':''}
 ${complete?'':s.controls.map(tool).join('')}
 <p class="attempt"></p><p class="note" role="status" aria-live="polite"></p>
 ${complete?`<div class="win"><b>${finished?'✓ Solved':'✓ Checkpoint reached'}</b><div class="math">${tex(s.proof)}</div>${finished&&why[m.id]?'<p class="lesson" '+(zh?'':'hidden')+'>'+why[m.id]+'</p>':''}</div>`:''}
 <div class="actions">${at?button('‹ Back','back'):''}${complete?button('Try again','retry'):button('Hint','hint')+button('Show me','demo')}${complete?(!finished?button('Next →','next','go'):button('Replay','reset','go')):button('Check','check','go')}</div>
 ${at?`<div class="work"><div class="stamp">Your working</div>${stages.slice(0,at).map((t,i)=>`<div class="math"><b>${i+1}</b>${tex(t.proof)}</div>`).join('')}</div>`:''}`
 if(trials.length)$('.attempt').textContent='Earlier   ·   '+trials.join('   |   ')
 paint()
 }
 function demo(){
 clear()
 const s=step()
 let frames=[]
 for(const [i,c] of s.controls.entries()){
 const end=s.goal[i]
 if(c.values){
 let x=0;frames.push([i,0])
 for(const v of c.values)while(x+v<=end+1e-7){x=+(x+v).toFixed(5);frames.push([i,x])}
 }else if(c.options){
 for(let j=0;j<=end;j++)frames.push([i,j])
 }else{
 const n=Math.min(10,Math.abs(Math.round((end-values[i])/c.step)))
 for(let j=1;j<=n;j++)frames.push([i,+(values[i]+Math.round((end-values[i])*j/(n*c.step))*c.step).toFixed(6)])
 }
 }
 history=[];mode=true;note(s.hint)
 $('.actions [data-do=demo]').textContent='Pause'
 timer=setInterval(()=>{
 if(!wrap.isConnected||root.closest('[aria-hidden=true]')){clear();return}
 const f=frames.shift()
 if(f){values[f[0]]=f[1];paint()}
 if(!frames.length){clear();mode=false;$('.actions [data-do=demo]').textContent='Show me';note('Now compare the diagram with the target. Press Check when ready.')}
 },Math.max(145,Math.min(650,3200/(frames.length||1))))
 }
 function interrupt(){
 clear();mode=false;note()
 if($('[data-do=demo]'))$('[data-do=demo]').textContent='Show me'
 }
 let drag=null
 function manipulate(e){
  const svg=$('svg'),pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  const change=cutPoint(m.id,at,pos.x,pos.y,values)
  if(!change)return
  const [i,v]=change,c=step().controls[i]
  interrupt();live=false;progress=1
  values[i]=Math.max(c.min,Math.min(c.max,+(c.min+Math.round((v-c.min)/c.step)*c.step).toFixed(5)))
  paint()
 }
 wrap.onpointerdown=e=>{
  if(done>at||!e.target.closest('svg')||!$('.touchhelp'))return
  drag=e.pointerId;wrap.setPointerCapture(drag);manipulate(e)
 }
 wrap.onpointermove=e=>{if(drag===e.pointerId)manipulate(e)}
 wrap.onlostpointercapture=()=>{drag=null}
 wrap.oninput=e=>{
 if(e.target.hasAttribute('data-clock')){interrupt();live=true;progress=e.target.value/1000;paint();return}
 if(e.target.dataset.slider!=null){interrupt();live=false;progress=1;values[+e.target.dataset.slider]=+e.target.value;paint()}}
 wrap.onclick=e=>{
 const btn=e.target.closest('button[data-do]');if(!btn)return
 const [op,a,b]=btn.dataset.do.split(':'),i=+a,s=step(),c=s.controls[i],playing=mode
 if(op==='play'){clearInterval(timer);mode=false;$('[data-do=demo]').textContent='Show me';play();return}
 interrupt()
 if(live&&op!=='lang'){live=false;progress=1;paint()}
 if(op==='lang'){zh=!zh;$('.task small').hidden=!zh;if($('.lesson'))$('.lesson').hidden=!zh;btn.textContent=zh?'中 / EN':'EN';return}
 if(op==='reset'){at=done=0;return render()}
 if(op==='next'){at++;render();return}
 if(op==='retry'){done=at;return render()}
 if(op==='back'){at--;done=at+1;return render()}
 if(op==='demo'){if(!playing)demo();return}
 if(op==='hint')return note(s.hint)
 if(op==='check'){
 if(s.goal.every((v,j)=>Math.abs(values[j]-v)<1e-6)){done=at+1;return render(false)}
 const j=values.findIndex((v,k)=>v!==s.goal[k]),d=s.controls[j]
 let msg=s.bad?s.bad(...values):d.options?s.hint: d.label+(values[j]>s.goal[j]?' is too high. ':' is too low. ')+s.hint
 const trial=m.id==='16B8'&&!at?'':attempts(m.id,...values)
 if(trial){trials=[...trials.filter(x=>x!==trial),trial].slice(-2);$('.attempt').textContent='Tried   ·   '+trials.join('   |   ')}
 return note(msg,true)
 }
 if(op==='pick')values[i]=+b
 if(op==='delta')values[i]=Math.max(c.min,Math.min(c.max,+(values[i]+b*c.step).toFixed(6)))
 if(op==='add'){if(values[i]+ +b>s.goal[i]*2.5)return note('Try Undo to remove a weight or tile first.',true);history.push(values[i]);values[i]=+(values[i]+ +b).toFixed(6)}
 if(op==='clear'){history=[];values[0]=0}
 if(op==='undo')values[0]=history.pop()??0
 paint()
 }
 render()
}

// Time is independent of the answer controls. Scrubbing never advances a task.
const experiments={
 '16A9':[40,'min','Read'], '16A12':[240,'min','Fold'], '16A16':[4,'h','Run'],
 '16A24':[7,'h','Race'], '16A28':[240,'min','Produce'], '16A31':[27,'min','Travel'],
 '16A34':[35,'min','Travel'], '16B52':[1,'','Pour']
}
function trip(id,t,values,at){
 const [a,b,c]=values
 if(id==='16B52'){
 const poured=a*t
 return glasses(['A','B','C'],at?[150,100-poured,poured]:[poured,250-poured,0],' mL',at?150:250)+foot('Transferred '+fmt(poured)+' mL   •   Total 250 mL')
 }
 if(id==='16A12')return bookA(12).stages[0].draw(2*Math.floor(t/2))
 if(id==='16A9')return gauge('After '+fmt(t)+' minutes',t*(at?2:a),at?a:30,' pages','Mark')
 if(id==='16A28')return bars(['Line A','Line B','Total'],[Math.floor(t*2*a),Math.floor(t*2.5*b),Math.floor(t*2*a)+Math.floor(t*2.5*b)],'',[],1080)+foot('Order   810 bottles')
 if(id==='16A24'){
 const d=63*Math.min(t,3)+Math.max(0,t-3)*56,e=t*a,k=400/462
 const car=(v,y,col)=>`<g transform="translate(${54+v*k},${y})">`+path('M-24 0v-10l8-3 6-11h19l9 11 7 2v11Z',col,1,col)+path('M-12 -13l5-8h13l6 8Z','white',1,'white')+circle(-13,0,6,ink)+circle(14,0,6,ink)+circle(-13,0,2,'white')+circle(14,0,2,'white')+'</g>'
 return repeat(2,i=>rect(21,56+76*i,476,17,'#dce5ef',7)+line(21,65+76*i,497,65+76*i,'white',2,'10 6'))+line(54+413*k,9,54+413*k,154,gold,2,'4 4')+car(d,54,blue)+car(e,130,teal)+tx(20,21,'Original   '+(t<3?63:56)+' km/h',16,blue,'start')+tx(355,21,fmt(d)+' km',16,blue)+tx(20,97,'Steady   '+a+' km/h',16,teal,'start')+tx(355,97,fmt(e)+' km',16,teal)+foot('Gap   '+fmt(Math.abs(d-e))+' km    •    Finish at 413 km')
 }
 if(id==='16A16')return track(9*Math.min(1,t)+Math.max(0,t-1)*(9+a),42,9*Math.min(1,t),t<1?'First hour   •   9 km/h':'New pace   •   '+(9+a)+' km/h','42 km')
 if(id==='16A31'){
 const walk=8*Math.min(t,a)/60
 return track(walk+70*Math.max(0,t-a)/60,16,walk,t<a||a===27?'Walking   •   8 km/h':'Bus   •   '+(27-a)+' min at 70 km/h','16 km')
 }
 const park=Math.min(10,t)*4.5/60
 return track(park+Math.max(0,t-10)*a/60,3.85,park,t<10?'To park   •   4.5 km/h':'To library   •   '+a+' km/h','3.85 km')
}
function cutPoint(id,at,x,y,vs){
 switch(id){
 case '16A9':return at?[0,(x-92)/3.47]:null
 case '16A18':return at?[0,Math.floor(y/89)*3+Math.min(3,Math.max(1,Math.round((x-66)/84)+1))]:null
 case '16B18':return [0,(x-20)/12]
 case '16B30':return [0,(y>139&&x<260?0:Math.max(0,180-Math.atan2(139-y,x-260)*180/Math.PI))/20]
 case '16B52':return [0,(126-y)/86*(at?150:250)]
 case '16C10':return x<174?null:[x<347?0:1,(126-y)/86*1400]
 case '16D1':case '16D8':return [0,(164-y)/2.4]
 case '16C57':case '16C59':return at?[0,(y-20)/(id==='16C57'?60:24)]:null
 }
 return null
}
