// Each object sits in a fixed position on the board. A beat can be scrubbed
// backwards, including half way through drawing either diagonal.
const blue="#1458bd", amber="#b44809", green="#007962", ink="#183453", plum="#7244b3";
const smooth=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));
const dye=(s,c)=>"\\textcolor{"+c+"}{"+s+"}";
const B=s=>dye(s,blue), A=s=>dye(s,amber), G=s=>dye(s,green), P=s=>dye(s,plum);
const cross=[
 ["Split the leading term", B("3t")+"\\times "+A("6t")+"=18t^2","Choose two terms whose product is the leading term."],
 ["Both signs matter", A("(-1)")+"\\times "+B("(-7)")+"=+7","A positive constant and a negative middle term call for two negative signs."],
 ["First diagonal",B("3t\\times(-7)=-21t"),"Follow the blue line from the top left to the bottom right."],
 ["Second diagonal",A("6t\\times(-1)=-6t"),"Multiply the other diagonal. Keep the first product in view."],
 ["Check the middle term",B("-21t")+A("-6t")+"="+G("-27t"),"Add the two cross products. Does the total match the middle term?"],
 ["Read across the rows",G("(3t-1)(6t-7)"),"Each horizontal pair now forms one factor."]
];
const groups=[
 ["Pair the terms",B("(21xz-28wx)")+"+"+A("(3yz-4wy)"),"Group the terms containing x, then the terms containing y."],
 ["First pair",B("21xz-28wx")+"="+B("7x")+"(3z-4w)","Take out the common factor from the blue pair."],
 ["Second pair",A("3yz-4wy")+"="+A("y")+"(3z-4w)","Divide both orange terms by y. Compare the two remainders."],
 ["Match the brackets",B("7x")+G("(3z-4w)")+"+"+A("y")+G("(3z-4w)"),"Both rows contain exactly the same bracket, including the minus sign."],
 ["Collect the copies","("+B("7x")+"+"+A("y")+")"+G("(3z-4w)"),"Add the two multipliers and keep just one copy of the bracket."]
];
const reverse=[
 ["Reverse the subtraction",A("3-c")+"=-"+B("(c-3)"),"Reverse the terms and put a minus sign outside."],
 ["Write the square twice","(3-c)^2="+A("[-(c-3)][-(c-3)]"),"The minus sign belongs to each copy."],
 ["Multiply the signs",A("(-1)(-1)")+"=+1","The two negative signs cancel in the product."],
 ["Expose the common factor","5"+B("(c-3)")+"+"+B("(c-3)")+"^2","One copy of the blue bracket can be removed from both terms."],
 ["Extract one copy",B("(c-3)")+"[5+(c-3)]","The square leaves one copy behind."],
 ["Combine the constants",B("(c-3)")+G("(c+2)"),"Inside the second bracket, five minus three gives two."]
];
const squares=[
 ["Factor out the minus sign","49-"+A("(h^2-8hk+16k^2)"),"Reverse all three signs inside the bracket."],
 ["Check the middle term","-2("+B("h")+")("+A("4k")+")=-8hk","Compare the two square roots. Their double product gives the middle term."],
 ["Complete the square","h^2-8hk+16k^2="+G("(h-4k)^2"),"The negative middle term tells us to subtract."],
 ["Two squares",B("7^2")+"-"+G("(h-4k)^2"),"Treat the entire green bracket as the second quantity."],
 ["Use conjugate factors","[7+"+G("(h-4k)")+"][7-"+G("(h-4k)")+"]","Put one sum and one difference side by side."],
 ["Distribute the minus","(7+h-4k)"+A("(7-h+4k)"),"In the second factor, the minus reverses both signs."]
];
const prime=[
 ["Split the middle term","6y^2"+B("+4y")+A("-51y")+"-34","The two cross products must add to the coefficient of y."],
 ["Factor each pair",B("2y")+G("(3y+2)")+A("-17")+G("(3y+2)"),"Both groups leave the same bracket."],
 ["Form the product",B("(2y-17)")+G("(3y+2)"),"A positive prime has only one pair of positive factors."],
 ["Which factor can be one?","y\\ge 1\\implies "+G("3y+2\\ge5"),"The green factor is greater than one. The product is positive, so the blue factor must also be positive."],
 ["Force the smaller factor",B("2y-17")+"=1\\implies 2y=18","Only the blue factor can equal one."],
 ["Find the integer","y=18\\div 2="+B("9"),"Substitute this value into both factors to check."],
 ["Check the product",B("1")+"\\times "+G("29")+"=29\\quad\\text{(prime)}","The second factor really is prime, so this value works."]
];
const pairs=[
 ["(a) Expand","(u+4)(u+6)+1=u^2+10u+24+1","Add the extra one to the constant term."],
 ["Recognise the square","u^2+2(5)u+5^2="+G("(u+5)^2"),"Keep this identity. We will use it in part (b)."],
 ["(b) Pair the outside factors",B("(x+1)(x+4)")+"="+P("x^2+5x")+"+4","One plus four is five. Look at the coefficient of x."],
 ["Pair the inside factors",A("(x+2)(x+3)")+"="+P("x^2+5x")+"+6","Two plus three is also five. Only the constants differ."],
 ["Name the repeated part","u="+P("x^2+5x"),"Treat the repeated expression as a single variable."],
 ["Use part (a)","("+P("u")+"+4)("+P("u")+"+6)+1="+G("(u+5)^2"),"The product and the extra one now match part (a)."],
 ["Restore the expression","("+P("x^2+5x")+"+5)^2","Replace u inside the square, keeping the brackets."]
];
export function factorFilm(q,math){
 const rows=({q3:groups,q25:cross,q36:reverse,q48:squares,q71:prime,q74:pairs})[q];
 if(!rows)return;
 const cache=new Map();
 const typeset=s=>{if(!cache.has(s))cache.set(s,math(s));return cache.get(s)};
 return {id:"25A"+q.slice(1),title:"Factorisation",note:rows[0][2],eq:rows.map(r=>r[1]),describe:i=>rows[i][2],label:i=>rows[i][0],duration:i=>rows===cross&&i<4?5300:6200,
 paint(i,f){
  let labels="",paths="";
  const show=(k,t=0,d=.55)=>smooth((i+f-k-t)/d);
  function put(x,y,s,k=0,c=ink,size=7,t=0,box=false){
   const a=show(k,t,.38);if(!a)return;
   labels+='<div class="proof-tile'+(box?' tile-box':'')+'" style="left:'+x+'%;top:'+y+'%;font-size:'+size+'cqw;color:'+c+';opacity:'+a+';transform:translate(-50%,'+(-50+(1-a)*20)+'%)">'+typeset(s)+'</div>';
  }
  function line(x,y,u,v,k,c,t=0){
   const a=show(k,t,.65);
   paths+='<path d="M'+x+' '+y+' L'+u+' '+v+'" pathLength="1" stroke="'+c+'" stroke-width=".86" stroke-linecap="round" stroke-dasharray="1 2" stroke-dashoffset="'+(1-a)+'" opacity="'+(a?1:0)+'" fill="none"/>';
  }
  if(rows===cross){
   put(50,10,"18t^2"+(i>=4?G("-27t"):"-27t")+"+7",0,ink,6);
   put(25,34,"3t",0,blue,7,.25,true);put(25,64,"6t",0,amber,7,.56,true);
   put(75,34,"-1",1,amber,7,0,true);put(75,64,"-7",1,blue,7,.32,true);
   line(34,38,65,60,2,blue);line(34,60,65,38,3,amber);
   put(27,86,"-21t",2,blue,6,.57);put(53,86,"-6t",3,amber,6,.57);
   put(79,86,"=-27t",4,green,5.3,.23);
   line(15,44,85,44,5,green);line(15,74,85,74,5,green,.27);
  }else if(rows===groups){
   put(50,12,B("21xz-28wx")+"+"+A("3yz-4wy"),0,ink,5.4);
   for(let r=0;r<2;r++){
    const y=36+r*23;
    put(23,y,r?"y":"7x",r+1,r?amber:blue,7,0,true);
    put(64,y,"(3z-4w)",r+1,i>=3?green:ink,7,.35,true);
   }
   line(43,70,86,70,3,green);put(50,87,rows[4][1],4,ink,6);
  }else if(rows===reverse){
   put(50,12,"5"+B("(c-3)")+"+"+A("(3-c)^2"),0,ink,6);
   put(50,34,rows[0][1],0,ink,6,.36);
   for(let r=0;r<2;r++){
    const x=26+48*r;
    put(x,56,A("-")+" "+B("(c-3)"),1,ink,5.9,r*.37,true);
    line(x-20,65,x-11,65,2,amber,r*.24);
   }
   put(50,79,i<3?"(-1)^2=1":i<4?"5a+a^2":i<5?"a(5+a)":"(c-3)(c+2)",2,green,6,.38);
   if(i===3||i===4)put(50,94,"a=c-3",3,blue,4.2);
  }else if(rows===squares){
   put(50,11,"49-(h^2-8hk+16k^2)",0,ink,5.6);
   put(23,34,"h",1,blue,7,0,true);put(77,34,"4k",1,amber,7,.18,true);
   line(31,34,66,34,1,green,.25);put(50,52,"-2(h)(4k)",1,green,5,.52);
   put(50,69,G("b=h-4k"),2,green,5.6);
   put(50,87,i<4?"7^2-b^2":i<5?"(7+b)(7-b)":"7-b=7-h+4k",3,ink,6);
  }else if(rows===prime){
   put(50,11,"6y^2-47y-34",0,ink,6);
   put(50,29,B("4y")+A("-51y")+"=-47y",0,ink,5.5,.44);
   put(25,51,"2y-17",1,blue,6,.04,true);put(75,51,"3y+2",1,green,6,.32,true);put(50,51,"\\times",2,ink,5);
   put(75,72,i===6?"29":"\\ge5",3,green,6);put(25,72,"1",4,blue,6);
   put(50,90,i===6?"1\\times29=29":"y=9",5,green,5.5);
  }else{
   put(50,12,"(u+4)(u+6)+1",0,ink,6);put(50,30,"=(u+5)^2",1,green,6);
   put(50,51,B("(x+1)")+A("(x+2)(x+3)")+B("(x+4)")+"+1",2,ink,3.9);
   line(11,58,81,58,2,blue,.18);line(30,44,63,44,3,amber);
   put(50,70,P("x^2+5x")+B("+4"),2,ink,5.8,.42);
   put(50,86,P("x^2+5x")+A("+6"),3,ink,5.8,.42);
   line(29,78,58,78,4,plum);
  }
  return '<div class="proof-board"><svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">'+paths+'</svg>'+labels+'</div>';
 }};
}
