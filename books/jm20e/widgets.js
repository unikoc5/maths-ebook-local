// JM20E · The reader's graphic drawer is the only entry point.
// Every move is reversible. A square can leave a root as a single unit.
const css = `
.je {container-type:inline-size;max-width:920px;margin:auto;color:#142e4d;font:16px/1.42 system-ui,sans-serif}
.je *{box-sizing:border-box}.je p,.je h2{margin:0}.je .head,.je .row,.je .ch,.je .work,.je .tools{display:flex;flex-wrap:wrap;gap:9px;align-items:center}
.je .head{justify-content:space-between;padding:2px 0 15px}.je .head strong,.je .label{font-size:12px;letter-spacing:.11em;text-transform:uppercase;font-weight:760;color:#4e56a2}
.je h2{font-size:clamp(19px,3.7cqw,26px);letter-spacing:-.025em}.je button,.je input{font:inherit;color:inherit;background:white;border:1.5px solid #bacbe1;border-radius:11px;padding:9px 15px;min-height:44px;cursor:pointer}
.je button{font-weight:590;transition:background .18s,border-color .18s,transform .18s}.je button:hover,.je button:focus-visible{background:#edf2ff;border-color:#3a57c0}.je button:active{transform:scale(.97)}
.je button:disabled{opacity:.4;cursor:default}.je .primary,.je button.on{background:#2946aa;color:white;border-color:#2946aa}.je .tools{margin-left:auto}.je .tools button{padding:7px 11px;font-size:14px}
.je .given{background:#152e50;color:white;padding:15px 12px;text-align:center;border-radius:15px 15px 0 0;font-size:clamp(17px,3.4cqw,23px)}
.je .canvas{background:radial-gradient(#3b5b901a .9px,transparent .9px) 0 0/17px 17px,#f4f7ff;border:1px solid #cfdaeb;border-radius:0 0 15px 15px;padding:17px 13px;display:grid;gap:14px;justify-items:center;align-items:center;min-height:140px;position:relative}
.je .work{justify-content:center;font-size:clamp(17px,3.2cqw,22px);gap:12px}.je .work>button{min-width:55px;border:2px solid #5169c9;color:#203eaa;background:#fff;box-shadow:0 3px 0 #dbe3ff}
.je .work>button.on,.je .work>button:hover{background:#e1e8ff;border-color:#263db2}.je .work>button.warm{color:#a93c0e;border-color:#d57840}
.je .prompt{padding:16px 0 12px;font-weight:650;font-size:clamp(17px,3.1cqw,21px)}
.je .ch{align-items:stretch}.je .ch button{min-width:70px}.je .status{color:#415471;min-height:32px;padding:12px 0 5px;font-size:15px}.je .bad{color:#ad370d;font-weight:600}
.je .trail{display:grid;gap:7px}.je .past{display:flex;align-items:center;flex-wrap:wrap;gap:11px;padding:8px 12px;background:#f2f5fb;border-radius:9px;font-size:16px}
.je .past .katex{color:#243d7e}.je .past small{color:#475775;font-size:14px}.je .past i{font-style:normal;font-weight:700;color:#45578c}
.je .ch .katex,.je .work .katex{pointer-events:none}.je .label{display:block;margin:9px 0}.je .measure{width:100%;display:block;max-height:210px}
.je .answer{font-size:clamp(19px,3.6cqw,26px);font-weight:700;color:#243f9c;text-align:center}
.je form{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.je input{width:110px;cursor:text}
.je .map{display:grid;grid-template-columns:repeat(3,auto);align-items:center;gap:8px;text-align:center}
.je .cell,.je .fixed{background:#e1e9ff;padding:8px 11px;border-radius:9px;color:#243d9d;font-size:17px}.je .fixed{background:#efe5ff;color:#64359a}
.je .units{display:grid;gap:2px;padding:3px;width:min(165px,46cqw);aspect-ratio:1;border:2px solid #2946aa;border-radius:5px}.je .units b{background:#4667cc;border-radius:2px}.je .units b.off{background:#d6dff3}
.je .loose{display:grid;grid-template-columns:repeat(6,13px);gap:3px}.je .loose b{background:#d76930;width:13px;aspect-ratio:1;border-radius:2px}
.je .bars{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.je .bars>span{padding:5px 10px;background:#dfe8ff;color:#253f99;border-radius:7px}.je .bars>span.neg{color:#993709;background:#ffdfca}
.je .fifths{display:grid;gap:5px;grid-template-columns:repeat(5,1fr);width:min(300px,100%)}.je .fifths>span{display:grid;place-items:center;border:1px solid #a8b6e4;color:#183b9b;padding:6px 2px;border-radius:6px;background:#e2ecff}.je .fifths>span.cut{color:#962a0c;background:#ffedef;border:1px dashed #b64731;position:relative}.je .cut:after{content:"";position:absolute;width:86%;height:2px;transform:rotate(-35deg);background:#b64731}.je .cancel{text-decoration:line-through 3px #bf4817;opacity:.57}.je .enter,.je .past:last-child{animation:jeIn .42s ease-out both}
@keyframes jeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@container(max-width:470px){.je .ch button{padding:8px 10px}.je .tools{margin:0}.je .work{gap:6px}.je .canvas{padding:12px 5px}.je .map{gap:4px}.je .map>*{padding:6px}.je .past{font-size:14px}.je .given{font-size:16px}}

.je .root-task{display:grid;justify-items:center;gap:12px;width:100%}
.je .root-task .focus{color:#23429a;font-size:clamp(21px,4.4cqw,29px)}
.je .root-task .focus small{display:block;text-align:center;letter-spacing:.1em;text-transform:uppercase;font:700 12px system-ui;color:#4e56a2;margin:0 0 8px}
.je .root-task .method{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.je .root-task .method button{background:white;border-color:#647bbf;box-shadow:0 2px 0 #e0e7f8}
.je .root-task .method button:hover{background:#e3eaff}
.je .route{font-size:clamp(17px,3.5cqw,22px);display:grid;gap:11px;justify-items:center;width:100%}
.je .route>div{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;text-align:center}
.je .route .reason{font-size:15px;color:#405579;line-height:1.35}
.je .route>div:last-child{padding:6px 18px;background:#e1e9ff;color:#193d9b;border-radius:12px}
.je .route .katex{font-size:1.12em}
.je .route>div{animation:jeIn .4s ease-out both;animation-delay:var(--wait)}
.je .instruction{font-weight:650;text-align:center;font-size:clamp(16px,3cqw,19px);line-height:1.35}
.je .ch:has(.primary[data-j=apply]){padding-top:14px}
.je .given .live{display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:16px}
.je .given .live .active-root{background:#ffe3a6;color:#172e52;padding:1px 4px;border-radius:4px}
.je .inline-action{border:none;background:none;color:#2946aa;text-decoration:underline;font-size:15px}
.je .root-task input{width:84px}
.je .root-task form{justify-content:center}
.je .trail .past>.katex{max-width:100%}
@container(max-width:470px){.je .given .live{gap:7px}.je .route .reason{font-size:14px}.je .root-task .method button{padding:8px 10px}.je .given:has(.live){padding:10px 5px}}

.je .primary:hover,.je .primary:focus-visible{background:#183185;color:#fff}
.je .canvas+.ch:not(:empty){padding-top:14px}
.je .given:has(.live) .katex,.je .given>.katex{font-size:1.18em}
.je .root-task .echo{font-weight:600;min-width:18px}
.je .answer>.katex{font-size:1.28em}
.je .route>div{column-gap:14px}
.je .route .reason{max-width:30ch}
.je .canvas:has(.root-task) .enter{animation-duration:.25s}
.je .trail .katex>.katex-html{line-height:1.55}
.je .ch .inline-action:hover{color:#162d7b}

@media(prefers-reduced-motion:reduce){.je *{animation:none!important;transition:none!important}}
`;
const math=s=>window.katex.renderToString(String(s).replace(/r(\d+)/g,"\\sqrt{$1}").replace(/@([^@/]+)\/([^@]+)@/g,"\\frac{$1}{$2}").replaceAll("×","\\times ").replaceAll("÷","\\div ").replaceAll("π","\\pi "),{throwOnError:true,strict:false});
const tex=s=>s.startsWith("#")?s.slice(1):math(s);
const btn=(id,label,cls="")=>'<button type="button" data-j="'+id+'" class="'+cls+'">'+label+'</button>';
const work=body=>'<div class="work">'+body+'</div>';
const tile=(id,s,cls="")=>btn(id,math(s),cls);
const tag=s=>'<span class="cell">'+math(s)+'</span>';
const clean=(a,n)=>(a===-1&&n>1?"-":a===1&&n>1?"":String(a))+(n===1?"":"r"+n);
const kind=(q,doc,steps,answer,note)=>({title:q,given:doc,steps,answer,note});
const split=n=>({mode:"split",n});
const gather=(...terms)=>({mode:"gather",terms});
const need=(prompt,expr,value,hint,after,unit="")=>({mode:"number",prompt,expr,value,hint,after,unit});
const pair=(num,den,mult,options,after)=>({mode:"pair",num,den,mult,options,after});
const grid=(a,b,answers)=>({mode:"grid",a,b,answers});
const choose=(prompt,expr,options,ans,hint,after)=>({mode:"choose",prompt,expr,options,ans,hint,after});
const test=(value,isRat,why)=>choose("Can you write this number as a fraction of two integers?",value,["#Rational","#Irrational"],isRat?0:1,why,isRat?"#Rational":"#Irrational");
const sq=(a,b,s)=>({mode:"square",a,b,s});
const line=(n,label)=>({mode:"line",n,label});
const rootpair=(a,b,n,answer)=>pair(a,b,"r"+n,[String(n),"r"+n,"1"],answer);
const actual={
1:kind("(a) Move the decimal point","9.825",[need("Multiply by 10 until there are no decimal places. How many places must the point move?","9.825",3,"Read the three digits to the right of the point.","9.825=@9825/1000@","places"),need("Divide both parts by 25. What is the new numerator?","@9825\\div25/1000\\div25@",393,"Split 9825 into 9800 and 25.","@393/40@")],"9.825=@393/40@","A terminating decimal is rational."),
3:[kind("Build a square","r7",[sq(7,2,"r7"),test("r7",false,"Seven lies between two consecutive perfect squares.")],"#Irrational","No whole-number square has area 7."),kind("Keep the minus sign","-r169",[sq(169,10,"r169"),test("-13",true,"Every integer is a fraction with denominator 1.")],"-r169=-13","The minus sign is outside the square root.")],
4:[kind("Can ten tiles make a square?","r10",[sq(10,2,"r10"),test("3<r10<4",false,"10 is a whole number but not a perfect square.")],"#Irrational","The square root of a positive whole number that is not a perfect square is irrational."),kind("Undo the multiplication","4π",[choose("Suppose the whole strip is a fraction. How could you recover one piece?","π+π+π+π",["-4","÷4","×4"],1,"The strip contains four equal pieces.","@4π/4@=π"),test("4π",false,"A fraction divided by 4 is still a fraction. But π cannot be a fraction.")],"#Irrational","If 4π were a fraction, dividing by 4 would make π a fraction too.")],
8:[kind("Locate the negative fraction","-@18/7@",[line(-18/7,"-@18/7@")],"-@18/7@=-2.571428\\ldots","The point is just right of −2.6."),kind("Locate the recurring decimal","1.\\dot8",[line(17/9,"1.\\dot8")],"1.\\dot8=@17/9@","The dot means that the 8 repeats. This is just left of 1.9.")],
10:kind("Take out two squares","\\sqrt{2^2×8^2}",[split(256)],"2×8=16","Here the written factors already give two squares."),
12:kind("Choose your own split","r441",[split(441)],"r441=21","You can also recognise 21 squared immediately."),
14:kind("Make whole squares","\\sqrt{0.49}",[need("How many hundredths are shaded?","@\\square/100@",49,"Count four full rows and nine more.","0.49=@49/100@"),split(49),split(100)],"@7/10@=0.7","Take the square root of both parts of the fraction."),
18:kind("Find the square root of a fraction","\\sqrt{@1.44/2.89@}",[need("Multiply the top and bottom by the same power of ten. What is the smallest one that clears both decimals?","@1.44×k/2.89×k@",100,"Move each decimal point two places.","@144/289@"),split(144),split(289)],"@12/17@","Both numbers are perfect squares."),
22:kind("Make the bottom a whole number","@1/r11@",[rootpair("1","r11",11,"@r11/11@")],"@r11/11@","Equal factors above and below multiply the original fraction by 1."),
25:[kind("Make a square below","@1/r5@",[rootpair("1","r5",5,"@r5/5@")],"@r5/5@","The equal roots in the denominator multiply to 5."),kind("Use the given estimate","r5\\approx2.2361",[need("Use part (a). Divide the estimate by 5.","@2.2361/5@",.44722,"Keep all five decimal places.","@1/r5@\\approx0.44722")],"0.44722","The estimate for the root fixes the precision of the answer.")],
27:kind("Find a square inside 24","r24",[split(24)],"2r6","The 4 leaves as 2. No square larger than 1 divides 6."),
29:kind("Keep the negative outside","-r275",[split(275)],"-5r11","Only the radicand was split. Restore the leading minus sign."),
31:kind("Simplify above and below","\\sqrt{@63/5@}",[split(63),rootpair("3r7","r5",5,"@3r35/5@")],"@3r35/5@","Multiply the remaining roots inside one radical."),
33:kind("Combine equal units","2r2+3r2",[gather([2,2],[3,2])],"5r2","Count copies of the same root."),
35:kind("Pair opposite terms","r3-r7+3r7",[gather([1,3],[-1,7],[3,7])],"r3+2r7","Only the two terms containing the same root can combine."),
37:kind("Expose a matching root","r2+r8",[split(8),gather([1,2],[2,2])],"3r2","All three units have size √2."),
41:kind("Keep the outside factor","5r3-2r2+3r12",[split(12),need("The last term contains three copies. How many copies of the smaller root is that?","3(2r3)",6,"Multiply the two numbers outside the root.","3r12=6r3"),gather([5,3],[-2,2],[6,3])],"11r3-2r2","The negative term has a different root."),
43:kind("Sort the two families","r75+r3-4r2+r8",[split(75),split(8),gather([5,3],[1,3],[-4,2],[2,2])],"6r3-2r2","Group like roots in either order."),
45:kind("Join the roots","r14×r7",[need("Put both factors under one root. What goes inside?","\\sqrt{14×7}",98,"Multiply 14 by 7.","r98"),split(98)],"7r2","A square factor of 49 gives seven copies."),
47:kind("Two multiplication lanes","2r2×3r3",[need("Multiply the outside numbers first.","(2×3)\\sqrt{2×3}",6,"Use only the two numbers outside.","6\\sqrt{2×3}"),need("What stays inside the root?","6\\sqrt{2×3}",6,"Now use only the two numbers beneath the root.","6r6")],"6r6","Six has no square factor greater than one."),
49:kind("Look for one large square","r12×r75",[need("What number do the two roots make under one bar?","\\sqrt{12×75}",900,"12 times 75 is 3 times 300.","r900"),split(900)],"30","Recognising the product as one square saves work."),
54:kind("Cancel before taking roots","@r20/r12@",[need("What is the largest whole number dividing both 20 and 12?","\\sqrt{@20/12@}",4,"Look for a common factor.","\\sqrt{@5/3@}"),rootpair("r5","r3",3,"@r15/3@")],"@r15/3@","Cancel common factors before rationalising."),
55:kind("Cancel a matching factor","r7×@4/r14@",[choose("Which split lets the top and bottom share a root?","@4r7/r14@",["r7+r7","r7×r2","r7×7"],1,"The product under the root must equal 14.","@4r7/r7×r2@=@4/r2@"),rootpair("4","r2",2,"@4r2/2@")],"2r2","Divide the outside coefficient by 2.")
};

Object.assign(actual,{
58:[kind("Undo the addition","π+@3/4@",[choose("If the total were a fraction, which move would leave π?","x=π+@3/4@",["×4","-@3/4@","+@3/4@"],1,"Reverse the addition.","x-@3/4@=π"),test("π+@3/4@",false,"Subtracting a fraction from a fraction gives a fraction, but π is irrational.")],"#Irrational","Adding a fraction cannot turn π into a fraction."),kind("Undo the percentage","30\\%×π",[choose("Which factor changes three tenths back into one whole?","@3/10@π",["@3/10@","10","@10/3@"],2,"Swap the numerator and denominator.","@10/3@×@3/10@π=π"),test("30\\%×π",false,"A fraction multiplied by ten thirds would still be a fraction.")],"#Irrational","Multiplying by a non-zero fraction keeps π irrational.")],
60:[kind("Check the root first","@r9+1/3@",[split(9),test("@3+1/3@",true,"Both the numerator and denominator are integers.")],"@4/3@","A fraction of integers with a non-zero denominator is rational."),kind("Work backwards","@2-r7/5@",[choose("If x is the quotient, recover the square root.","5x=2-r7",["5x-2","2-5x","2+5x"],1,"Add the root to both sides, then subtract 5x.","r7=2-5x"),test("@2-r7/5@",false,"If x were a fraction, 2 − 5x would be a fraction. Seven is not a perfect square.")],"#Irrational","The original fraction contains an irrational numerator.")],
61:kind("Cancel the middle products","@1/r2+r5@",[pair("1","r2+r5","r2-r5",["r2+r5","r2-r5","r5"],"@r2-r5/2-5@"),grid(["r2","r5"],["r2","-r5"],["2","-r10","r10","-5"]),need("The two middle products cancel. What is the denominator?","2-r10+r10-5",-3,"Subtract 5 from 2.","@r2-r5/-3@")],"@r5-r2/3@","Reverse the subtraction above to leave a positive denominator."),
63:kind("Square the whole term","@8/r7+2r3@",[pair("8","r7+2r3","r7-2r3",["r7-2r3","r7-r3","r7+2r3"],"@8(r7-2r3)/7-(2r3)^2@"),need("What is the square of the second term?","(2r3)^2",12,"Square both 2 and the square root.","7-12=-5")],"@8(2r3-r7)/5@","The opposite middle products cancel. Reverse the difference to remove the minus sign below."),
64:kind("Choose a pair to combine","\\sqrt{5×45×64}",[choose("Which two factors already multiply to a perfect square?","5\\quad45\\quad64",["5×64","45×64","5×45"],2,"Try 15 squared.","\\sqrt{225×64}"),split(225),split(64)],"15×8=120","Two whole squares are enough."),
66:kind("Measure in fifths","@r45/3@-@r5/5@+r20",[split(45),split(20),need("Count in fifths of the same root. How many fifths remain?","@5r5/5@-@r5/5@+@10r5/5@",14,"Count 5 minus 1 plus 10.","(5-1+10)×@r5/5@")],"@14r5/5@","Five fifths and ten fifths, less one fifth."),
68:kind("Keep track of the sign","r10×r32×(-r20)",[split(32),split(20),need("Multiply only the signed outside factors.","r10×4r2×(-2r5)",-8,"A positive times a negative is negative.","-8\\sqrt{10×2×5}"),split(100)],"-8×10=-80","Use 100 as a single square."),
70:kind("Find matching roots","@r50×r32/r196@",[split(50),split(32),split(196),need("What is the numerator after the two matching roots multiply?","@5r2×4r2/14@",40,"Each pair of identical square roots gives the number under one root.","@40/14@")],"@20/7@","Divide the top and bottom by 2."),
72:kind("Combine the two divisors","r98÷(-r28)÷r63",[choose("Keep one minus sign. Where do both divisors go?","r98÷(-r28)÷r63",["-@r98×r63/r28@","-@r98/r28×r63@"],1,"Dividing twice puts both factors below the bar.","-@r98/r28×r63@"),split(98),split(28),split(63),need("What is the whole denominator?","-@7r2/2r7×3r7@",42,"Multiply 2, 3 and 7.","-@7r2/42@")],"-@r2/6@","Divide both parts by 7."),
76:kind("Build the product grid","(r6+r7)(r18-r21)",[grid(["r6","r7"],["r18","-r21"],["r108","-r126","r126","-r147"]),gather([1,108],[-1,126],[1,126],[-1,147]),split(108),split(147),gather([6,3],[-7,3])],"-r3","Cancel the two opposite terms before simplifying the others."),
78:kind("Find both cross products","(4r14-5r7)^2",[grid(["4r14","-5r7"],["4r14","-5r7"],["224","-20r98","-20r98","175"]),split(98),need("Two identical negative cross products remain. What is their combined coefficient?","224-20(7r2)-20(7r2)+175",-280,"Each product contributes minus 140 copies.","224+175-280r2")],"399-280r2","Squaring the difference gives two negative cross products."),
79:kind("Make half a root","r50+@3/r18@",[split(50),split(18),rootpair("1","r2",2,"@3/3r2@=@r2/2@"),need("Count all the half units.","5r2+@r2/2@",11,"Each whole contains two halves.","@10r2/2@+@r2/2@")],"@11r2/2@","Five and a half copies of √2 remain."),
81:kind("Distribute across both terms","@9+r2/r6@",[rootpair("9+r2","r6",6,"@(9+r2)r6/6@"),choose("Which numerator includes both products?","(9+r2)r6",["9+r12","9r6+r12","9r6+r2"],1,"The root multiplies both terms inside the brackets.","9r6+r12"),split(12)],"@9r6+2r3/6@","Keep the complete numerator above 6."),
83:kind("Build a common denominator","@7/r2@+@5/r32@",[split(32),need("Multiply both parts of the first fraction by 4. What goes above the bar?","@7/r2@=@\\square/4r2@",28,"Multiply the 7 by the same factor.","@28/4r2@+@5/4r2@=@33/4r2@"),rootpair("33","4r2",2,"@33r2/8@")],"@33r2/8@","Combine the fractions before rationalising."),
85:kind("Subtract the entire fraction","r80-r8-@2+r10/r2@",[split(80),split(8),choose("Split the fraction. Which pair keeps the minus sign on both terms?","-@2+r10/r2@",["-r2+r5","r2-r5","-r2-r5"],2,"Both terms are being subtracted.","-@2/r2@-@r10/r2@=-r2-r5"),gather([4,5],[-2,2],[-1,2],[-1,5])],"3r5-3r2","Subtract one copy from each family."),
86:kind("Multiply the fractions","@r27-r15/r2@×@r3/r10@",[choose("Multiply the entire top by the second root. Pick both products.","(r27-r15)r3",["r81-r45","r27-r45","r81+r45"],0,"Use 27 times 3 and 15 times 3.","@9-r45/r20@"),split(45),split(20),rootpair("9-3r5","2r5",5,"@(9-3r5)r5/10@"),need("What whole number do the two roots in the second product give, including the coefficient and sign?","-3r5×r5",-15,"Multiply minus 3 by 5.","9r5-15")],"@9r5-15/10@","Both terms in the numerator have been multiplied."),
91:[kind("Make the product equal one","(\\sqrt{x+1}+\\sqrt{x})(\\sqrt{x+1}-\\sqrt{x})",[choose("The middle products cancel. Which difference remains?","(a+b)(a-b)",["a^2+b^2","a^2-b^2","a-b"],1,"Multiply the first terms and the last terms.","(x+1)-x=1"),pair("1","\\sqrt{x+1}+\\sqrt{x}","\\sqrt{x+1}-\\sqrt{x}",["\\sqrt{x+1}-\\sqrt{x}","\\sqrt{x+1}+\\sqrt{x}"],"\\sqrt{x+1}-\\sqrt{x}")],"\\sqrt{x+1}-\\sqrt{x}","The denominator becomes exactly 1."),kind("Cancel neighbouring roots","@1/r2+1@+@1/r3+r2@+\\cdots+@1/r50+r49@",[{mode:"chain"},split(50)],"5r2-1","Every middle root appears once with each sign. Only the two ends remain.")]
});

export const hasGraphic=id=>Object.hasOwn(actual,id.slice(1));
const square=n=>Number.isInteger(Math.sqrt(n));
const divisors=n=>Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).filter(d=>n%d===0);
const reducible=n=>divisors(n).some(x=>n%(x*x)===0);
const bars=(n,unit)=>'<div class="bars">'+Array.from({length:n},()=>'<span>'+math(unit)+'</span>').join("")+'</div>';
const blocks=(count,side)=>'<div class="units" style="grid-template-columns:repeat('+side+',1fr)">'+Array.from({length:side*side},(_,i)=>'<b class="'+(i>=count?"off":"")+'"></b>').join('')+'</div>';
// Tiles retain the same area on both sides, even if the trial square changes.
function squareBoard(n,side){
 const max=Math.ceil(Math.sqrt(n))+1,unit=Math.min(43,190/max);
 let art='<svg class="measure" viewBox="0 0 450 210" role="img" aria-label="'+n+' tiles, '+side+' by '+side+' trial square">';
 const cols=Math.floor(190/unit),span=side*unit;
 for(let i=0;i<Math.max(n,side*side);i++){
  const bank=i>=side*side,j=bank?i-side*side:i;
  const x=bank?242+(j%cols)*unit:110-span/2+(j%side)*unit;
  const y=bank?10+Math.floor(j/cols)*unit:105-span/2+Math.floor(j/side)*unit;
  art+='<rect data-brick="'+i+'" x="'+x+'" y="'+y+'" width="'+(unit-2)+'" height="'+(unit-2)+'" rx="'+Math.min(4,unit/7)+'" stroke="'+(bank?'#a8451e':'#27499c')+'" fill="'+(bank?'#ed9159':i<n?'#4264cb':'#e2e9fb')+'"/>';
 }
 return art+'</svg>';
}
function axis(l,r,value,digits){
 const X=v=>35+430*(v-l)/(r-l),size=digits?16:18;
 let t='<svg class="measure" viewBox="0 0 500 116" role="img" aria-label="Number line from '+l+' to '+r+'"><path d="M22 60H478" fill="none" stroke="#23395a" stroke-width="2"/>';
 for(let i=0;i<=10;i++){
  let x=X(l+(r-l)*i/10);
  t+='<path d="M'+x+' 53v14" stroke="#23395a" stroke-width="2"/><text x="'+x+'" y="90" font-size="'+size+'" fill="#193260" text-anchor="middle">'+(l+(r-l)*i/10).toFixed(digits)+'</text>';
 }
 if(value!=null){
  const x=X(value);
  t+='<path d="M'+(x-7)+' 53l14 14m0-14l-14 14" stroke-width="4" stroke="#b63d12" stroke-linecap="round"/><text x="'+Math.max(61,Math.min(439,x))+'" y="33" text-anchor="middle" font-size="18" font-weight="650" fill="#b63d12">'+value.toFixed(5)+'…</text>';
 }
 return t+'</svg>';
}
// Keep the chosen factors in the explanation. Equal factors form a square
// immediately, even if neither factor is a square on its own.
function takeSquare(n){
 let k=Math.floor(Math.sqrt(n));
 while(n%(k*k))k--;
 return [k,n/(k*k)];
}
function explainSplit(n,a){
 const b=n/a,rows=[],root=x=>"\\sqrt{"+x+"}";
 const [out,rem]=takeSquare(n);
 const value=clean(out,rem);
 const add=(line,why)=>rows.push([line,why]);
 add(root(n)+"="+root(a+"×"+b),a===b?"The two factors are equal.":"Keep both factors under the root.");
 if(a===b){
  add(root(a+"^2")+"="+a,"The square root gives one copy of "+a+".");
 }else if(square(a)&&square(b)){
  add(root(a)+"×"+root(b)+"="+Math.sqrt(a)+"×"+Math.sqrt(b),"Take the square root of each factor.");
  add(Math.sqrt(a)+"×"+Math.sqrt(b)+"="+value,"Multiply the two results.");
 }else{
  const gcd=(x,y)=>y?gcd(y,x%y):x;
  const g=square(a)||square(b)?1:gcd(a,b),u=a/g,v=b/g,t=u*v;
  const fmt=(x,y)=>y===1?String(x):x+"×"+y;
  if(g>1){
   add(root(fmt(g,u)+"×"+fmt(g,v)), "Both factors contain "+g+".");
   add(root(g+"^2×"+t)+"="+g+root(t),"Pair the two copies of "+g+" and keep "+t+" inside.");
  }
  if(g===1||reducible(t)){
   const [k,r]=takeSquare(t),prefix=g>1?g+"×":"";
   const outside=k*k;
   if(g===1&&a!==outside&&b!==outside){
    const [ka,ra]=takeSquare(a),[kb,rb]=takeSquare(b);
    const pieces=(p,q)=>p===1?String(q):fmt(p*p,q);
    add(root(pieces(ka,ra)+"×"+pieces(kb,rb)),"Look for a square inside each factor.");
   }
   const grouped=fmt(outside,r);
   if(g>1?r>1:a!==outside&&b!==outside)add(prefix+root(grouped),"Group the square factor "+outside+" together.");
   const rest=r===1?"":"×"+root(r);
   add(prefix+root(outside)+rest+"="+(g>1?g+"×":"")+k+rest,"The square root of "+outside+" is "+k+".");
  }
  add(root(n)+"="+value,rem===1?"The whole square has come out.":"No square greater than 1 divides "+rem+".");
 }
 return {rows,value};
}
function fractionFocus(id,k){
 const [a,b]=id==="q18"?[144,289]:[49,100];
 const hl=s=>"{\\color{#ffda83}\\boldsymbol{"+s+"}}";
 if(k===3)return "\\sqrt{@"+a+"/"+b+"@}=@"+Math.sqrt(a)+"/"+Math.sqrt(b)+"@";
 return "\\sqrt{@"+a+"/"+b+"@}=@"+(k===1?hl("r"+a):Math.sqrt(a))+"/"+(k===2?hl("r"+b):"r"+b)+"@";
}

export function mountGraphic(id,root){
 if(!hasGraphic(id))return;
 const data=actual[id.slice(1)],parts=Array.isArray(data)?data:[data];
 let part=0,doc,state,undo,events;
 root.innerHTML='<style>'+css+'</style><div class="je"></div>';
 const host=root.querySelector('.je'),get=s=>host.querySelector(s);
 function start(j){
  part=j;doc=parts[j];state={k:0,trail:[],local:{}};undo=[];paint();
 }
 function back(){if(undo.length){state=undo.pop();paint()}}
 function say(s,bad=false){get('.status').textContent=s;get('.status').classList.toggle('bad',bad)}
 function paint(){
  events={};let art="",prompt="",choices="",hint="",note="";
  const l=state.local,step=doc.steps[state.k],done=!step;
  let given=math(doc.given);
  function move(change){
   undo.push(structuredClone(state));change();paint()
  }
  function record(expr,caption){state.trail.push([expr,caption])}
  function advance(expr,caption){record(expr,caption);state.k++;state.local={}}
  function finish(expr,caption){move(()=>advance(expr,caption))}
  const put=(key,label,action,cls="")=>{events[key]=action;return btn(key,label,cls)};
  const opt=(key,label,action,cls="")=>{choices+=put(key,tex(label),action,cls)};
  const wrong=s=>say(s,true);
  if(done){
   if(id==="q18"||id==="q14")given=math(doc.given+"="+fractionFocus(id,3));
   const next=part+1<parts.length;
   art='<div class="answer">'+((id==='q18'||id==='q14')?math('\\displaystyle '+doc.answer):tex(doc.answer))+'</div>';
   prompt=doc.note;
   opt("next",next?"#Try part (b)":"#Try again",()=>start(next?part+1:part),"primary");
  }else if(step.mode==="split"){
   const n=step.n,whole=square(n),fraction=id==="q18"||id==="q14";
   const place=fraction?(state.k===1?"Numerator":"Denominator"):"Square root";
   if(fraction)given='<div class="live">'+math(doc.given)+math("="+fractionFocus(id,state.k))+'</div>';
   const focus='<div class="focus"><small>'+place+'</small>'+math("r"+n)+'</div>';
   const show=(a,direct=false)=>move(()=>{l.pair=a;l.direct=direct});
   if(l.pair){
    const {rows,value}=explainSplit(n,l.pair);
    const replay=()=>move(()=>{state.local={pairs:true}});
    art='<div class="root-task"><span class="label">'+place+'</span><div class="route">'+
     rows.map(([s,r],i)=>'<div style="--wait:'+(i*.48)+'s">'+math(s)+'<span class="reason">'+r+'</span></div>').join("")+'</div></div>';
    const next=doc.steps[state.k+1];
    const action=fraction?(state.k===1?"Use "+value+" in the numerator":"Finish the fraction"):
     !next?"Show final answer":next.mode==="split"?"Next root":"Use this result";
    opt("apply","#"+action,()=>move(()=>{
     record(rows[0][0],place+" • "+(l.direct?"Checked by squaring.":"Your factor pair."));
     for(const [line] of rows.slice(1,-1))record(line,"");
     advance(rows.at(-1)[0],place+" simplified.");
    }),"primary");
    opt("other","#Try a different split",replay,"inline-action");
    if(fraction)note=state.k===1?"Next, find the square root in the denominator.":"Keep the numerator. Put this value below it.";
    else if(next?.mode==="split")note="Next, simplify the square root of "+next.n+".";
   }else{
    const showPairs=l.pairs||!whole;
    const instruction=showPairs?(whole?"Choose two equal factors or two perfect squares.":"Choose a factor pair. Look for a perfect square."):"Which positive number times itself makes "+n+"?";
    art='<div class="root-task">'+focus+'<p class="instruction">'+instruction+'</p>';
    if(showPairs){
     art+='<div class="method">'+divisors(n).map(a=>put("split"+a,math(a+"×"+n/a),()=>show(a))).join("")+'</div>';
     if(whole)opt("direct","#Enter the root instead",()=>move(()=>{l.pairs=false}),"inline-action");
     const [d]=takeSquare(n);
     hint=whole?"Find a pair with the same number on both sides.":"Try "+d*d+" as a factor. It is "+d+" squared.";
     note="Choose one pair to see how it simplifies. You can try another afterwards.";
    }else{
     art+='<form><input type="number" min="1" step="1" inputmode="numeric" aria-label="Positive square root" placeholder="?" required>'+math("\\times")+'<span class="echo">?</span>'+math("="+n)+
      '<button class="primary" type="submit">Check</button></form>';
     events.submit=()=>{
      const x=get("input").valueAsNumber;
      if(x>0&&x*x===n)show(x,true);
      else wrong(x+" × "+x+" = "+x*x+". Try a "+(x*x<n?"larger":"smaller")+" number, or choose a factor pair.");
     };
     opt("pairs","#Choose a factor pair",()=>move(()=>{l.pairs=true}));
     note="Enter a number above, or open the factor pairs for help.";
    }
    art+='</div>';
   }
  }else if(step.mode==="gather"){
   const a=l.terms||step.terms,u=l.chosen;
   prompt=u==null?"Select a term that has a matching root.":"Choose its partner. Keep each sign with its term.";
   hint="Combine only identical roots. Add their signed coefficients.";
   art=work(a.map(([c,n],i)=>put("term"+i,math((i&&c>0?"+":"")+clean(c,n)),()=>{
    if(u==null||i===u)return move(()=>{l.chosen=u==null?i:null});
    if(a[u][1]!==n)return wrong("The roots are different. Match the number under each radical.");
    const sum=a[u][0]+c;
    const next=a.flatMap((p,j)=>j===u?(sum?[[sum,n]]:[]):j===i?[]:[p]);
    const r="("+a[u][0]+(c>0?"+":"")+c+")r"+n+"="+(sum?clean(sum,n):"0");
    move(()=>{if(next.some((p,j)=>next.some((q,h)=>h!==j&&q[1]===p[1]))){record(r,"One group combined.");l.terms=next;l.chosen=null}
    else advance(r,sum?"Add the coefficients.":"The opposite terms cancel.")});
   },u===i?"on":c<0?"warm":"")).join(""));
   if(u!=null)art+=bars(Math.abs(a[u][0]),(a[u][0]<0?"-":"")+"r"+a[u][1]);
   note="Tap a selected term again to put it back.";
  }else if(step.mode==="square"){
   const side=l.side??step.b,diff=step.a-side**2;
   art=squareBoard(step.a,side);
   art+=work(tag(side+"^2="+side*side)+'<span>'+(diff>0?diff+" left over":diff<0?-diff+" missing":"Exact fit")+'</span>');
   const whole=square(step.a),next=side+1;
   prompt=whole?"Make a square using all "+step.a+" tiles.":"Find the largest square you can build with "+step.a+" tiles.";
   hint=whole?"Find the side whose square equals the tile count.":"The next larger square must need too many tiles.";
   if(side>1)opt("less","#− 1 row & column",()=>move(()=>l.side=side-1));
   if(side<Math.ceil(Math.sqrt(step.a))+1)opt("more","#+ 1 row & column",()=>move(()=>l.side=side+1));
   opt("fit","#Test square",()=>side===Math.floor(Math.sqrt(step.a))?finish(whole?step.s+"="+side:side+"^2<"+step.a+"<"+next+"^2",whole?"All tiles fit.":"Between consecutive squares."):wrong(diff<0?"There are empty places. Reduce the side.":"You have enough tiles for another row and column."),"primary")
  }else if(step.mode==="line"){
   const a=step.n,b=Math.floor(a),close=l.zoom;
   art=axis(close?b:-5,close?b+1:5,close&&l.point?a:null,close?1:0);
   prompt=l.point?"Check the cross against both neighbouring ticks.":close?"Choose the two tenths surrounding the number.":"Which two integers surround this number?";
   hint="Your calculator gives "+a.toFixed(6)+" to six decimal places. Read from left to right.";
   if(l.point)opt("place","#Keep this mark",()=>finish(step.label+"\\approx "+a.toFixed(5),"Placed on the scale."),"primary");
   else{
    const d=close?10:1,correct=Math.floor(a*d);
    for(const j of (close?[correct-1,correct,correct+1].filter(v=>v>=b*10&&v<(b+1)*10):[-3,-2,-1,0,1,2])){
     opt("interval"+j,"#"+(j/d).toFixed(close?1:0)+" to "+((j+1)/d).toFixed(close?1:0),()=>j===correct?move(()=>{if(close)l.point=true;else{l.zoom=true;record(b+"<"+step.label+"<"+(b+1),"Magnify this interval.")}}):wrong(j<correct?"Move to the right.":"Move to the left."))
    }
   }
   note="Use the calculator value. The cross will snap to the exact position.";
  }else if(step.mode==="pair"){
   const a=step.num,b=step.den,m=step.mult;
   prompt=l.top?"Keep the value unchanged. Choose the matching top factor.":"Choose a factor that clears the root below the bar.";
   hint=b.includes("+")?"Reverse the sign between the two terms so the cross products cancel.":"The same root twice gives a whole number.";
   art=work(math("@"+a+"/"+b+"@×")+tag("@\\square/"+(l.top||"\\square")+"@"));
   if(l.top)art+=work(math("("+b+")("+m+")"));
   for(const [j,v] of step.options.entries())opt("factor"+j,v,()=>{
    if(v!==m)return wrong(l.top?"Use exactly the same expression above and below.":hint);
    move(()=>{if(!l.top)l.top=v;else{record("@"+v+"/"+v+"@=1","Multiply by one.");advance(step.after,"Simplify the denominator.")}})
   });
  }else if(step.mode==="grid"){
   const cells=l.cells||[],p=cells.length;
   const heading='<span>×</span>'+step.b.map(tag).join("");
   art='<div class="map">'+heading+step.a.map((a,i)=>tag(a)+step.b.map((b,j)=>{const h=2*i+j;return h<p?tag(cells[h]):'<span class="'+(h===p?'fixed':'')+'">'+(h===p?"?":"·")+'</span>'}).join("")).join("")+'</div>';
   art+=work(math("("+step.a[Math.floor(p/2)]+")("+step.b[p%2]+")"));
   prompt="Fill the highlighted product. Match its row and column.";
   hint="Multiply outside numbers separately. Multiply the numbers inside the roots, keeping the sign.";
   for(const [i,a]of [...new Set(step.answers)].sort().entries())opt("product"+i,a,()=>{
    if(a!==step.answers[p])return wrong("Check the signs and both factors in the highlighted cell.");
    move(()=>{l.cells=cells.concat(a);if(p===3)advance(l.cells.map((x,i)=>(i&&x[0]!=="-"?"+":"")+x).join(""),"All four products.")})
   });
  }else if(step.mode==="chain"){
   let n=l.n||2;
   prompt="Tap the two opposite terms at the join.";
   hint="Match the positive root in the first pair with the negative root in the next.";
   art=work(math("(")+tile("keep1","r"+(n+1))+tile("minus","-r"+n,l.minus?"on":"")+math(")+(")+tile("plus","r"+n,l.plus?"on":"")+tile("keep2","-1")+math(")"));
   events.keep1=events.keep2=()=>wrong("This is an end term. Look for two equal roots with opposite signs.");
   for(const key of ["minus","plus"])events[key]=()=>move(()=>{n=l.n||2;
    l[key]=!l[key];if(l.plus&&l.minus){
     record("r"+n+"-r"+n+"=0","The middle pair cancels.");
     if(n===49)advance("r50-1","Only the ends remain.");
     else state.local={n:n+1};
    }
   });
   if(n>=4&&n<49){
     
     art+='<div style="width:95%"><input style="width:100%;padding:0" type="range" aria-label="Choose a join" min="4" max="49" value="'+n+'"></div>';
     opt("jump","#Go to the last pair",()=>move(()=>{record("r"+l.n+"-1,\\ \\ldots,\\ r49-1","The same pair cancels at each join.");state.local={n:49}}));
     note="Slide along the remaining pairs. The first and last terms survive each cancellation.";
   }else note=n===49?"The same cancellation continues through the intervening pairs. Here is the last join.":"After each cancellation, keep the two outside terms.";
  }else{
   prompt=step.prompt;hint=step.hint;
   art=work(math(step.expr));
   if(id==="q4"&&part===1)art=bars(4,"π")+(step.mode==="choose"?"":art);
   if(id==="q14")art=blocks(49,10)+art;
   if(id==="q66")art='<div class="fifths">'+Array.from({length:15},(_,i)=>'<span class="'+(i===4?'cut':'')+'">'+math("@r5/5@")+'</span>').join("")+'</div>'+art;
   if(step.mode==="choose"){
    step.options.forEach((v,i)=>opt("c"+i,v,()=>i===step.ans?finish(step.after,"Checked."):wrong(hint)));
   }else{
    choices='<form><input aria-label="Your value" required type="number" step="any" inputmode="decimal"><span>'+step.unit+'</span><button class="primary" type="submit">Check</button></form>';
    events.submit=()=>{const v=get('input').valueAsNumber;if(Math.abs(v-step.value)<1e-8)finish(step.after,id==="q18"?"Multiply both parts by 100.":"Checked.");else wrong(hint)};
   }
  }
  const tail=state.trail.map(([r,label],i)=>'<div class="past"><i>'+(i+1)+'</i>'+tex(r)+'<small>'+label+'</small></div>').join("");
  const body='<div class="head"><div><strong>Q'+id.slice(1)+' &nbsp; / &nbsp; '+(done?'Complete':'Task '+(state.k+1)+' of '+doc.steps.length)+'</strong><h2>'+doc.title+'</h2></div><div class="tools">'+(parts.length>1?parts.map((_,i)=>btn("tab"+i,"("+String.fromCharCode(97+i)+")",part===i?"on":"")).join(""):"")+btn("undo","Undo")+btn("reset","Reset")+'</div></div>'+
   '<div class="given">'+given+'</div><div class="canvas"><div class="enter" style="display:grid;justify-items:center;gap:12px;width:100%">'+art+'</div></div>'+
   (prompt?'<p class="prompt">'+prompt+'</p>':"")+'<div class="ch">'+choices+(hint&&!done?btn("hint","Hint"):"")+'</div><div class="status" aria-live="polite"></div>'+
   (tail?'<span class="label">Your working</span><div class="trail">'+tail+'</div>':"");
  const previous=[...host.querySelectorAll("[data-brick]")].map(e=>[+e.getAttribute("x"),+e.getAttribute("y")]);
  host.innerHTML=body;
  if(previous.length&&step?.mode==="square"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
   get(".enter").style.animation="none";
   host.querySelectorAll("[data-brick]").forEach((e,i)=>{
    if(!previous[i])return;
    const [x,y]=previous[i],dx=x-e.getAttribute("x"),dy=y-e.getAttribute("y");
    e.animate([{transform:"translate("+dx+"px,"+dy+"px)"},{transform:"translate(0px,0px)"}],{duration:460,delay:i%9*14,easing:"ease-in-out",fill:"backwards"});
   });
  }
  get('[data-j=undo]').disabled=!undo.length;say(note);
  events.undo=back;events.reset=()=>start(part);events.hint=()=>say(hint);
  parts.forEach((_,i)=>events["tab"+i]=()=>{if(i!==part)start(i)});
 }
 host.oninput=e=>{
  if(get('.echo'))get('.echo').textContent=e.target.value||'?';if(e.target.type==="range"&&doc.steps[state.k]?.mode==="chain"){
   const n=+e.target.value;state.local.n=n;state.local.plus=state.local.minus=false;
   for(const [key,s] of [["keep1","r"+(n+1)],["plus","r"+n],["minus","-r"+n]]){
     const b=get('[data-j="'+key+'"]');b.innerHTML=math(s);b.classList.remove('on');
   }
   get('[data-j="jump"]').hidden=n===49;
   say("Join "+n+" of 49. The matching roots cancel.");
 }};
 host.onclick=e=>{const b=e.target.closest('[data-j]');if(b)events[b.dataset.j]?.()};
 host.onsubmit=e=>{e.preventDefault();events.submit?.()};
 start(0);
}


// JM20E recurring decimals. The same time parameter drives the place-value
// columns, equation rows and captions, including when scrubbing backwards.
const repeats={
 q1:{part:"b",whole:0,block:"4",notation:"0.\\dot{4}"},
 q2:{part:"a",whole:1,block:"325",notation:"1.\\dot{3}2\\dot{5}"},
 q57:{part:"b",whole:2,block:"8",notation:"2.\\dot{8}"}
};
export function getS2Lesson(id){
 return repeats[id]?{makeScene:()=>decimalScene(id)}:null;
}
function decimalScene(id){
 const {part,whole,block,notation}=repeats[id];
 const k=block.length,base=10**k,top=Number(String(whole)+block),num=top-whole,den=base-1;
 const tail=block.repeat(6/k),digits=String(whole)+tail+block;
 const fraction="\\frac{"+num+"}{"+den+"}";
 const eq=[],cues=[],times=[];
 const add=(line,why,ms=2250)=>{eq.push(line);cues.push(why);times.push(ms)};
 add("x="+notation+"="+whole+"."+tail+"\\ldots",k===1?"The dot tells us that "+block+" repeats forever.":"The dots mark the first and last digits of the repeating block, 325.",2350);
 add("10^{"+k+"}="+base,k===1?"One digit repeats. Make a copy and shift it one place by multiplying by 10.":"One block has three digits. Move a copy three places, multiplying by 10 at each move.",2250);
 for(let j=1;j<=k;j++){
  const m=10**j;
  const v=Number(digits.slice(0,j+1))+"."+digits.slice(j+1,j+7);
  add(m+"x="+v+"\\ldots",j===k?"The digits after the decimal points now match forever. Subtract the original row.":"The top row starts with ."+digits.slice(j+1,j+4)+"… and the bottom with .325… Move one more place.",j===k?2850:2100);
 }
 const subtract=eq.length;
 add(base+"x-x="+top+"-"+whole,"Each matching pair gives zero. The dots stand for more identical pairs, so the entire decimal part cancels.",3350);
 add(den+"x="+num,"Subtract the whole numbers and the coefficients. "+base+" copies of x minus one copy leave "+den+" copies.",2100);
 add("x="+fraction,"Divide both sides by "+den+". We have written the recurring decimal as a fraction.",2550);
 if(id==="q57"){
  add("x-50\\%="+fraction+"-\\frac{1}{2}","The question subtracts 50%. Replace it with one half.");
  add("=\\frac{52}{18}-\\frac{9}{18}=\\frac{43}{18}","Use 18 as a common denominator. The difference is rational.",2750);
 }else add(notation+"="+fraction+"\\quad\\text{Rational}","A fraction of two integers with a non-zero denominator is a rational number.",1900);
 const navy="#122e50",blue="#234fbb",rust="#b33616",plum="#663ba5";
 const smooth=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
 const g=(a,s)=>'<g opacity="'+a+'">'+s+'</g>';
 const rect=(x,y,w,h,c,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const txt=(x,y,s,size=28,c=navy,align="middle",weight=600)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+c+'">'+s+'</text>';
 const line=(x,y,X,Y,c,w=2)=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const frac=(x,y,a,b,c)=>txt(x,y-7,a,24,c)+line(x-30,y,x+30,y,c)+txt(x,y+25,b,24,c);
 function paint(i,f){
  const t=i+f,at=(start,d=.65)=>smooth((t-start)/d);
  const copy=at(1.13),cancel=at(subtract+.12),sub=at(subtract+1.07),divide=at(subtract+2),finish=at(subtract+3),diff=at(subtract+4);
  let s=rect(3,3,534,356,"#ffffff",18);
  const cy=194,topY=cy-copy*78,px=305,dx=29;
  const X=j=>px+dx*(j-.5);
  const dp=y=>'<circle cx="'+px+'" cy="'+(y-3)+'" r="3.1" fill="'+navy+'"/>';
  let shift=0;
  for(let j=0;j<k;j++)shift+=at(2+j+.08,.52);
  const columns=at(2+k-1+.61,.32),marked=at(.05,.46);
  const explain=(opacity,label,color=navy)=>g(smooth(2*opacity-1),txt(270,37,label,21,color));
  s+=explain(1-at(1,.26),k===1?"One digit repeats":"Three digits repeat");
  s+=explain(at(1,.26)*(1-at(2,.25)),k===1?"1 place    × 10":"3 places    × 10 × 10 × 10",blue);
  for(let j=1;j<=k;j++){
   const time=j+1;
   s+=explain(at(time,.25)*(1-at(time+1,.25)),"× "+10**j+"     ·     "+(j===k?"Matching decimals":"Still different"),j===k?blue:rust);
  }
  s+=explain(at(subtract,.25)*(1-at(subtract+1,.25)),"Subtract matching digits",rust);
  s+=explain(at(subtract+1,.25)*(1-at(subtract+2,.25)),"Only whole numbers remain");
  s+=explain(at(subtract+2,.25)*(1-at(subtract+3,.25)),"Divide both sides by "+den,blue);
  s+=explain(at(subtract+3,.25),id==="q57"?"Subtract one half":"The decimal is rational",plum);

  // Leave the original in its own row. Lift a copy and slide its digits
  // past a fixed decimal point, just as on a place-value chart.
  s+=g(copy*(1-sub),line(px,71,px,207,"#c4cfdf",1.6));
  const startBlock=1-at(subtract,.45);
  for(let j=1;j<=6;j+=k){
   const active=at((j-1)*.07,.39);
   s+=g(active*startBlock,rect(X(j)-13,163,dx*k-3,42,((j-1)/k)%2?"#ece5fc":"#dce9ff"));
  }
  s+=g(copy*(1-sub),rect(47,topY-31,87,41,"#e6efff"));
  const badge=(m,y,c)=>txt(126,y,(m===1?"":m)+'<tspan font-family="Georgia,serif" font-style="italic">x</tspan>',27,c,"end")+txt(155,y,"=",26,navy);
  s+=g(marked,badge(1,cy,navy)+txt(X(0),cy,whole,31)+dp(cy));
  for(let j=1;j<=6;j++)s+=g(at((j-1)*.07,.36),txt(X(j),cy,digits[j],30,Math.floor((j-1)/k)%2?plum:blue));
  s+=g(at(.55,.25),txt(506,cy,"…",29,blue));
  for(let j=0;j<=k;j++)s+=g(copy*Math.max(0,1-Math.abs(shift-j)),badge(10**j,topY,blue));
  // Fade the leading zero only when it has moved out of the units column.
  for(let j=0;j<digits.length;j++){
   const place=j-shift,x=X(place);
   let v=copy*smooth(7-place);
   if(!j&&!whole)v*=1-smooth(shift);
   if(Math.abs(place-.5)<.5)v*=.52+Math.abs(place-.5)*.96;
   if(v)s+=g(v,txt(x,topY,digits[j],30,place<.5?navy:blue));
  }
  s+=g(copy,dp(topY)+txt(506,topY,"…",29,blue));
  for(let j=1;j<=k;j++){
   const move=at(j+1,.3)*(1-at(j+1+.68,.3));
   const x=X(1)-shift*dx+dx*(j-1);
   s+=g(move,line(x+11,68,x-10,68,blue,3)+line(x-10,68,x-4,62,blue,3)+line(x-10,68,x-4,74,blue,3));
   const fade=at(j+1+.60,.25)*(1-at(j+2,.22));
   if(j!==k)s+=g(fade,rect(317,130,79,28,"#ffebde")+txt(357,151,"≠",23,rust));
  }
  for(let j=1;j<=7;j++){
   const x=j===7?506:X(j);
   const cut=at(subtract+.09+.086*(j-1),.17);
   s+=g(columns*(1-cut),line(x,127,x,155,"#6a8ed5",2));
   for(const y of [116,cy])s+=g(cut,line(x-10,y+3,x-10+21*cut,y+3-29*cut,rust,3.2));
   s+=g(cut*(1-divide),txt(x,261,j===7?"…":"0",27,rust));
  }
  s+=g(cancel,txt(26,cy,"−",32,rust)+line(19,219,19+500*cancel,219,navy,2.5));
  s+=g(at(subtract+.17,.26)*(1-divide),dp(261));
  s+=g(sub,badge(den,261,blue)+txt(301,261,num,29,blue,"end"));
  s+=g(at(subtract+.55,.22)*(1-at(subtract+1,.12)),txt(164,261,"Matching digits cancel",18,rust));
  const result=rect(47,280,446,70,"#edf1ff",13);
  const val=txt(219,324,'<tspan font-family="Georgia,serif" font-style="italic">x</tspan> =',27,navy)+frac(289,313,num,den,blue);
  s+=g(divide,result);
  if(id==="q57"){
   s+=g(divide*(1-finish),val);
   s+=g(finish*(1-diff),frac(102,313,num,den,blue)+txt(152,322,"−",25)+txt(210,322,"50%",24)+txt(272,322,"=",25)+frac(330,313,num,den,blue)+txt(383,322,"−",25)+frac(436,313,1,2,plum));
   s+=g(diff,frac(127,313,52,18,blue)+txt(182,322,"−",26)+frac(237,313,9,18,plum)+txt(293,322,"=",26)+frac(353,313,43,18,navy)+txt(441,320,"Rational",18,blue));
  }else{
   s+=g(divide*(1-finish),val);
   s+=g(finish,txt(159,322,whole+"."+tail+"…",23)+txt(254,322,"=",24)+frac(310,313,num,den,blue)+txt(426,320,"Rational",19,plum));
  }
  return '<svg class="j20-art" viewBox="0 0 540 362" role="img" aria-label="'+cues[i]+'">'+s+'</svg>';
 }
 return {id:"20E"+id.slice(1),title:"("+part+")   Why multiply by "+base+"?",note:"Shift one full repeating block so the decimal parts match. Then subtract.",eq,describe:i=>cues[i],duration:i=>times[i],paint};
}
