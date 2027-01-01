// The teacher can change one condition while the others stay fixed.
const blue='#2154b5',orange='#b7480a',purple='#703eba',ink='#173353';
const fmt=n=>Number(n.toFixed(2));
const txt=(x,y,s,c=ink,size=21,anchor='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="650" text-anchor="${anchor}">${s}</text>`;
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const wrap=s=>`<svg viewBox="0 0 680 245" font-family="system-ui" role="img">${s}</svg>`;
const bar=(y,label,v,total,c,n=1,amount=v)=>{
 const len=410*v/total;
 return txt(102,y+23,label,ink,19,'end')+box(116,y,410,33,'#eef2fa')+box(116,y,len,33,c)+repeat(n-1,i=>box(115+len*(i+1)/n,y,2,33,'white',0))+txt(546,y+24,amount,c,21,'start')
};
const car=(x,y,c,dir)=>`<g transform="translate(${x},${y}) scale(${dir},1)"><path d="M-23 0V-15L-13-27H7L16-15L24-11V0Z" fill="${c}"/><path fill="white" d="M-14-15L-9-23H5L11-15Z"/>${circle(-14,0,5,ink)+circle(14,0,5,ink)}</g>`;
const settings={
 1:['Move candies between the two shares. Watch the gap while the total stays at 30.', ['Betty’s share',0,30,14,1]],
 4:['One loaf and one carton cost $20 together. Change the loaf price and compare the two baskets.', ['Price of one loaf ($)',1,19,10,1]],
 7:['Keep Judy twice her brother’s age today. Advance both ages by the same number of years.', ['Brother’s age today',1,10,3,1],['Years later',0,5,0,1]],
 13:['Keep the perimeter at 88 cm. Compare the original rectangle with the one after both changes.', ['Original length (cm)',22,38,28,1]],
 15:['Change the size of each part. Move marbles from Tim to David and watch both ends.', ['Marbles per part',6,20,10,1],['Marbles transferred',0,18,0,1]],
 17:['Change the blend without changing its volume. The dark part of each drink represents alcohol.', ['Drink A (mL)',0,250,125,5]],
 20:['Set both speeds. Compare the gap after 8 minutes towards each other and 40 minutes in the same direction.', ['Car A (km/h)',15,60,40,5],['Car B (km/h)',10,50,20,5],['Minutes',0,40,0,1]],
 22:['Keep the outer digits adding to 11. Swap their places while the tens digit stays fixed.', ['Hundreds digit',2,9,4,1]],
 23:['Match Bonnie’s share in both ratios. Vary the value of a part, then move money from Bonnie to Ann.', ['Dollars per part',20,150,40,5],['Dollars transferred',0,200,0,10]]
};
export function context(root,m,{board,range,row,button,math,tween,show}){
 if(m.id.startsWith('19C')){
  const q=+m.id.slice(3),special=q>20;
  const [ctrl,fig,below,info]=board(root,m.title,special?'Vary the parameter. Compare the coefficients and the two constants.':m.note);
  if(special){
   const b=q===27;
   below.innerHTML=range(-15,15,1,1,b?'Value of b':'Value of d');
   const input=below.querySelector('input');
   (input.oninput=()=>{
    const v=+input.value;
    below.querySelector('output').textContent=v;
    fig.innerHTML='<div>'+[b?'7x-2y=3':'3x-2y=18',b?'-21x+6y=-9':'15x-10y=90',b?'-21x+6y='+(-v):(5*v)+'x-10y=64'].map((s,i)=>'<p style="color:'+[ink,blue,orange][i]+'">'+math(s)+'</p>').join('')+'</div>';
    info.textContent=(b?'Scale the first row by −3. ':'Scale the first row by 5. ')+(b?v===9?'Both rows represent the same line.':'The same left side gives different totals.':v===3?'Matching coefficients with different totals give parallel lines.':'Different slopes give a single crossing.');
   })();return
  }
  const x=q===6,sym=x?'x':'y',expr=x?'@5y-3/3@':'x+5';
  let replace=false;
  const mark=a=>'\\color{#5935af}{'+a+'}';
  const render=()=>{
   ctrl.innerHTML=row(button('swap',replace?'Restore '+sym:'Replace '+sym+' in the other equation',replace));
   const term=mark(replace?'\\left('+expr+'\\right)':sym);
   show(fig,'<div style="font-size:1.3em"><p>'+math(m.eq[0])+'</p><p>'+math(mark(sym)+'='+mark(expr))+'</p><p>'+math(x?'5'+term+'-4y=8':'x+'+term+'=3')+'</p></div>');
   info.textContent=replace?'The bracket occupies exactly the place of '+sym+'. The rest of the equation stays fixed.':'The two purple quantities are equal. Locate '+sym+' in the last row.';
  };
  ctrl.onclick=()=>{replace=!replace;render()};render();return
 }
 const q=+m.id.slice(3),[prompt,...params]=settings[q];
 const [ctrl,fig,below,info]=board(root,m.title,prompt);
 below.innerHTML=params.map(([name,min,max,val,step])=>range(min,max,val,step,name)).join('');
 const sliders=[...below.querySelectorAll('input')];
 let same=false;
 const actions={7:['Today','5 years later'],15:['Before','Give 18'],20:['Towards','Same direction','8 min','40 min'],23:['Before','Give $200']}[q];
 function draw(){
  const [u,v,t]=sliders.map(el=>{el.nextElementSibling.textContent=el.value;return +el.value});
  if(actions)ctrl.innerHTML=row(...actions.map((name,i)=>button(i,name,q===20&&i<2?!!i===same:false)));
  let s='',explain='';
  if(q===1){
   const piles=(name,n,y,c)=>txt(10,y+15,name,c,20,'start')+repeat(n,i=>{const x=125+i%15*32,h=y+Math.floor(i/15)*31;return `<path d="M${x-14} ${h-7}l28 14v-14l-28 14Z" fill="${c}" opacity=".58"/>`+circle(x,h,9,c)})+txt(635,y+15,n,c,25);
   s=piles('Betty',u,35,blue)+piles('Tom',30-u,125,orange)+txt(340,220,'Total   30      ·      Tom − Betty   '+(30-2*u));
   explain='“10 more” compares Tom with Betty. Each candy moved changes the gap by two.';
  }else if(q===4){
   const basket=(y,n,k)=>repeat(n,i=>box(43+i*62,y,55,42,'#b9671a',12)+box(46+i*62,y+3,49,34,'#ffda97',9)+txt(70+i*62,y+27,'$'+u,ink,17))+repeat(k,i=>box(363+54*i,y-5,45,50,blue)+box(367+54*i,y-12,37,7,'#769ee7',1)+txt(385+i*54,y+26,'$'+(20-u),'white',17))+txt(605,y+28,'$'+(n*u+k*(20-u)),purple,26);
   s=txt(179,31,'Bread',orange)+txt(439,31,'Milk',blue)+basket(65,1,1)+basket(161,5,3);
   explain='Three copies of the first basket account for all the milk. Only two extra loaves remain.';
  }else if(q===7){
   const age=(name,y,n,c)=>bar(y,name,n,25,c,n)+box(116+410*n/25,y,v*410/25,33,purple,2)+box(530,y,100,33,'white')+txt(546,y+24,n+v,c,21,'start');
   s=age('Judy',35,2*u,blue)+age('Brother',112,u,orange)+txt(340,211,'Combined age   '+(3*u+2*v)+' years');
   explain='Each purple extension adds '+v+' years. The sum increases by '+2*v+' years.';
  }else if(q===13){
   const rect=(x,a,b,c,name)=>txt(x,28,name,c)+box(x-3.5*a,120-3.5*b,a*7,b*7,c,1)+txt(x,126,fmt(a)+' × '+fmt(b)+' cm','white',18)+txt(x,231,'P = '+fmt(2*a+2*b)+' cm',c);
   const b=44-u;
   s=rect(150,u,b,blue,'Original')+rect(470,1.5*u,.8*b,orange,'Length +50%  ·  Width −20%');
   explain='Change in perimeter   '+fmt(u-.4*b)+' cm. Both long edges and both short edges change.';
  }else if(q===15||q===23){
   const cash=q===23,a=(cash?8:2)*u,b=(cash?12:5)*u,max=(cash?21:5)*u;
   const val=n=>(cash?'$':'')+n;
   s=bar(20,cash?'Ann':'David',a+v,max,blue,1,val(a+v))+bar(91,cash?'Bonnie':'Tim',b-v,max,orange,1,val(b-v));
   if(cash)s+=bar(162,'Cindy',max,max,purple,21,val(max));
   s+=repeat(2,j=>box(115+410*(j?b:a)/max,15+j*71,3,43,ink,0));
   if(!cash)s+=txt(340,205,'Total   '+(a+b)+'      ·      Tim − David   '+(b-a-2*v));
   explain=(cash?'Bonnie has 12 parts in both 8 : 12 and 12 : 21. ':'')+'The ticks show the starting amounts. Giving '+val(v)+' closes the gap by '+val(2*v)+'.';
  }else if(q===17){
   const w=u*2.4,z=600-w,vol=.15*u+.05*(250-u);
   s=txt(185,30,'A   '+u+' mL  ·  15%',blue)+txt(495,30,'B   '+(250-u)+' mL  ·  5%',orange)+box(40,51,w,85,'#c9dbff',0)+box(40+w,51,z,85,'#ffe1bd',0)+box(40,51,w*.15,85,blue,0)+box(40+w,51,z*.05,85,orange,0)+txt(340,169,'Alcohol in the 250 mL blend   ·   '+fmt(vol)+' mL  ('+fmt(vol/2.5)+'%)')+box(40,193,600,22,'#eef2fa')+box(40,193,.15*w,22,blue,0)+box(40+.15*w,193,.05*z,22,orange,0)+box(87,184,3,40,ink,0)+txt(88,242,'8% target',ink,16);
   explain='Bring the two dark portions together. Only those portions count towards the 8% target.';
  }else if(q===20){
   const a=u*t/60,b=10+(same?1:-1)*v*t/60,left=Math.min(0,b),X=x=>57+(x-left)*559/(Math.max(a,10,b)-left);
   s=txt(X(0),32,'0 km')+txt(X(10),32,'10 km')+box(X(0)-1,44,2,125,ink)+box(X(10)-1,44,2,125,ink)+box(31,95,617,3,'#ced8ea')+box(31,164,617,3,'#ced8ea')+box(X(0),92,X(a)-X(0),5,blue)+box(X(Math.min(10,b)),161,Math.abs(X(b)-X(10)),5,orange)+car(X(a),89,blue,1)+car(X(b),158,orange,same?1:-1)+txt(340,216,(b<a?'A has passed B by ':'Gap   ')+fmt(Math.abs(a-b))+' km');
   explain=same?'Both move to the right. A gains only the difference in their speeds.':'The cars approach from opposite directions. Both distances close the gap.';
  }else if(q===22){
   const d=11-u;
   const digits=(y,swap)=>[swap?d:u,7,swap?u:d].map((n,i)=>box(83+213*i,y,88,52,i===1?purple:i===(swap?2:0)?blue:orange)+txt(127+213*i,y+37,n,'white',29)).join('');
   s=['Hundreds','Tens','Units'].map((label,j)=>txt(127+213*j,29,label)).join('')+digits(45,false)+digits(118,true)+txt(340,221,'Reversed − original   =   '+99*(d-u));
   explain='The 7 keeps its place. Each outer digit changes place value between 1 and 100.';
  }
  fig.innerHTML=wrap(s);info.textContent=explain;
 }
 below.oninput=()=>{cancelAnimationFrame(root.frame);draw()};
 ctrl.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const i=+b.dataset.t,slider=sliders.at(-1),start=+slider.value;
  if(q===20&&i<2){same=!!i;slider.value=0;cancelAnimationFrame(root.frame);draw();return}
  const end=q===20?i===2?8:40:i?+slider.max:0;
  tween(root,f=>{slider.value=start+f*(end-start);draw()});
 };
 draw()
}



// Film models use unknowns until the corresponding step has been justified.
const stories={
 1:['The two shares must fill one box of 30.', 'Start with a copy of Betty’s share. Extend Tom’s share by ten.', 'Cover the equal parts. Only the extra ten remain.', 'Both descriptions refer to the same two shares.'],
 4:['One loaf plus one carton makes a $20 basket.', 'Group three identical baskets. Two loaves remain.', 'Each of the three pairs costs $20. Set these pairs aside.', 'The remaining price belongs to two loaves.', 'Return to the first basket and replace just the loaf price.', 'The balance belongs to the carton.'],
 7:['One bar for the brother, two for Judy.', 'Each person gains five years. There are two extensions.', 'Remove both extensions to return to today.', 'The remaining bars have three equal parts.', 'One part represents the younger brother.', 'Judy has two such parts.'],
 13:['A perimeter counts two lengths and two widths. Use half of it.', 'Stretch the long side by half and keep four fifths of the width.', 'Scale the new half-perimeter to remove decimals.', 'Match the width coefficient using the original half-perimeter.', 'Subtract equal width terms to isolate length.', 'Go back to the original half-perimeter for the width.', 'Fill the original rectangle with square units.'],
 15:['Draw two parts for David and five for Tim.', 'Each small section has the same value.', 'Move 18 from Tim to David. Both ends move.', 'The original difference is twice the transfer.', 'The original gap spans three equal parts.', 'David owns two of the parts.', 'Tim owns five parts.', 'Combine both original shares. The transfer changes no totals.'],
 17:['Both drinks fill one 250 mL container.', 'Take 15% of A and 5% of B. Only these portions count as alcohol.', 'Combine the dark strips. They must occupy 8% of the full volume.', 'Scale the alcohol equation so the coefficient of y becomes one.', 'Subtract the total-volume equation to isolate x.', 'The rest of the 250 mL belongs to B.'],
 20:['Keep both speeds in kilometres per hour. Express the journey time in hours.', 'Both distances close the original gap. Add the speeds.', 'A must cover B’s distance as well as the gap. Subtract the speeds.', 'The opposite contributions from B cancel when the equations are added.', 'Check both journeys with the two speeds.'],
 22:['The outer digits add to eleven. Keep seven in the middle.', 'Exchange the outer digits. Only their place values change.', 'The two tens columns cancel. Each outer digit changes weight by 99.', 'Divide the difference by the change in place value.', 'Adding the digit sum and difference leaves two copies of the units digit.', 'Use the original digit sum to fill the first place.', 'Read the digits in their original order.'],
 23:['Use twelve parts for Bonnie in both comparisons.', 'Read the three shares on the same scale.', 'Changing the unit value preserves both ratios. The ratio alone cannot fix an amount.', 'The transfer adds $200 to Ann and removes $200 from Bonnie.', 'The two changes together close the original gap.', 'That gap covers four equal parts.', 'Count every part, including Cindy’s unchanged share.']
};
export function wordScene(m){
 if(!/^19D/.test(m.id))return;
 const q=+m.id.slice(3),cues=stories[q],eq=q===15?[...m.eq,'24+60=84']:m.eq;
 const opacity=(s,a)=>'<g opacity="'+a+'">'+s+'</g>';
 const tag=(x,y,w,c,v)=>box(x,y,w,44,c)+txt(x+w/2,y+30,v,'white',22);
 function paint(i,f){
  const at=n=>i>n?1:i<n?0:Math.min(1,f*1.75),t=at(1);
  let s='';
  if(q===1){
   s=txt(330,30,'One box  ·  30 candies')+txt(70,98,'Betty')+txt(70,179,'Tom')+opacity(tag(146,68,300,blue,'x')+tag(146,149,300,blue,i?'x':'y'),1-.66*at(2)+.66*at(3))+opacity(tag(450,149,146,orange,'10 more'),t);
  }else if(q===4){
   const pair=y=>tag(95,y,125,blue,i>=4?'$12':'Bread')+tag(225,y,125,orange,i===5?'$8':'Milk')+txt(400,y+30,'$20');
   s=opacity(pair(30)+opacity(pair(100)+pair(170),t-at(4)),1-.7*at(2)+.7*at(4))+opacity(tag(488,66,127,blue,i>=3?'$12':'Bread')+tag(488,121,127,blue,i>=3?'$12':'Bread'),t-at(4));
  }else if(q===7){
   const block=(x,y)=>tag(x,y,138,blue,i>=4?'4':'y');
   const ext=(x,y)=>opacity(tag(x,y,117,purple,'+ 5'),t-at(2));
   s=txt(81,80,'Judy')+block(170,50)+block(312,50)+ext(456,50)+txt(81,169,'Brother')+block(170,139)+ext(312,139);
  }else if(q===13){
   const r=(x,w,h,c,a,b)=>box(x,119-h/2,w,h,c,0)+txt(x+w/2,105-h/2,a,c)+txt(x+w+10,126,b,c,20,'start');
   s=r(17,185,154,blue,i>=4?'24 cm':'x',i>=5?'20 cm':'y')+opacity(r(297,185+92.5*t,154-30.8*t,orange,'1.5x','0.8y'),t)+opacity(txt(110,128,'480 cm²','white',23),at(6));
  }else if(q===15||q===23){
   const cash=q===23,unit=cash?20:78,a=cash?8:2,b=cash?12:5,move=at(cash?3:2)-at(5),d=(b-a)*unit/2;
   const strip=(label,y,n,c)=>txt(78,y+30,label)+repeat(n,j=>box(148+unit*j,y,unit-2,44,c,2));
   s=strip(cash?'Ann':'David',29,a,blue)+strip(cash?'Bonnie':'Tim',118,b,orange)+opacity(box(148+unit*b-d,118,d,44,'white',0)+tag(148+b*unit-d-d*move,118-89*move,d,purple,cash?'$200':'18'),at(cash?3:2))+(cash?opacity(strip('Cindy',190,21,'#6d819e'),t):'');
  }else if(q===17){
   const a=174,b=580-a;
   s=txt(50+a/2,44,i>=4?'75 mL':'x mL',blue)+txt(340+a/2,44,i>=5?'175 mL':'y mL',orange)+box(50,58,a,84,'#d3e1ff',0)+box(50+a,58,b,84,'#ffe0c4',0)+txt(50+a/2,109,'A  ·  15%',blue)+txt(340+a/2,109,'B  ·  5%',orange);
   s+=opacity(box(50,58+105*at(2),a*.15,84-63*at(2),blue,0)+box(50+a*(1-.85*at(2)),58+105*at(2),b*.05,84-63*at(2),orange,0),t)+txt(340,220,i>=2?'Alcohol target  ·  20 mL':'Total  ·  250 mL');
  }else if(q===20){
   const run=(y,dir,x,z,l)=>box(60,y,550,3,'#cddbed')+box(60,y-37,550,2,'#cddbed')+car(60+x,y-40,blue,1)+car(60+l+z,y-6,orange,dir)+txt(60,y+32,'A',blue)+txt(60+l,y+32,'B',orange)+txt(60+l/2,y+32,'10 km');
   s=run(78,-1,306*t,-204*t,510)+opacity(run(187,1,510*at(2),340*at(2),170),at(2));
  }else if(q===22){
   const r=1-at(6),x=tag(92+366*r*t,86-54*Math.sin(Math.PI*t),110,blue,i>=5?'2':'x'),y=tag(458-366*r*t,86+54*Math.sin(Math.PI*t),110,orange,i>=4?'9':'y');
   s=txt(147,28,'Hundreds')+txt(330,28,'Tens')+txt(513,28,'Units')+x+y+opacity(tag(275,86,110,purple,'7'),1-.7*at(2)+.7*at(6))+txt(330,214,i>0&&i<6?'Reversed order':'Original order');
  }
  return wrap(s);
 }
 return {...m,eq,paint,describe:i=>cues[i]};
}
