import {controls} from './controls.js';
import {m,t} from '../../engine/authoring.js';
export const lessons={};
const put=(k,q,...steps)=>lessons[typeof k==='number'?'q'+k:k]={q,steps};
put('p1a','2a^3b+10ab^2','2ab(a^2)+2ab(5b)','2ab(a^2+5b)');
put('p1b','2y^2-12y-5y+30','2y(y-6)-5(y-6)','(2y-5)(y-6)');
put('p1c','4b^2-9','(2b)^2-3^2','(2b+3)(2b-3)');
put('p1d','25s^2+30s+9','(5s)^2+2(5s)(3)+3^2','(5s+3)^2');
put('p1e','16a^2-56a+49','(4a)^2-2(4a)(7)+7^2','(4a-7)^2');
put(1,'9h^2-6hk+9h','3h(3h)-3h(2k)+3h(3)','3h(3h-2k+3)');
put(2,'3pq^2-15p^2q+24pq','3pq(q)-3pq(5p)+3pq(8)','3pq(q-5p+8)');
put(3,'21xz-28wx+3yz-4wy','(21xz-28wx)+(3yz-4wy)','7x(3z-4w)+y(3z-4w)','(7x+y)(3z-4w)');
put(4,'2a^2-45b+10a-9ab','(2a^2+10a)-(9ab+45b)','2a(a+5)-9b(a+5)','(2a-9b)(a+5)');
put(5,'49h^2-81k^2','(7h)^2-(9k)^2','(7h+9k)(7h-9k)');
put(6,'9x^2-121y^2','(3x)^2-(11y)^2','(3x+11y)(3x-11y)');
put(7,'4a^2+28ab+49b^2','(2a)^2+2(2a)(7b)+(7b)^2','(2a+7b)^2');
put(8,'25p^2-60pq+36q^2','(5p)^2-2(5p)(6q)+(6q)^2','(5p-6q)^2');
put(9,'32x^2-50y^2','2(16x^2-25y^2)','2[(4x)^2-(5y)^2]','2(4x+5y)(4x-5y)');
put(10,'147a^2-108b^2','3(49a^2-36b^2)','3[(7a)^2-(6b)^2]','3(7a+6b)(7a-6b)');
put(11,'-75x^2-120x-48','-3(25x^2+40x+16)','-3[(5x)^2+2(5x)(4)+4^2]','-3(5x+4)^2');
put(12,'-72a^2+168a-98','-2(36a^2-84a+49)','-2[(6a)^2-2(6a)(7)+7^2]','-2(6a-7)^2');
export const term=(n,v='',plus=false)=>(n<0?'-':plus?'+':'')+(Math.abs(n)===1&&v?'':Math.abs(n))+v;
const pre=n=>term(n,'@').slice(0,-1);
function cross(k,vars,a,b,c,d,g=1,original){
 const [x,y='']=vars, X=x+'^2',Y=y?y+'^2':'',z=x+y;
 const f=(u,v)=>'('+term(u,x)+term(v,y,true)+')';
 const poly=term(a*c,X)+term(a*d+b*c,z,true)+term(b*d,Y,true);
 const split=term(a*c,X)+term(a*d,z,true)+term(b*c,z,true)+term(b*d,Y,true);
 const grouped=term(a,x)+f(c,d)+term(b,y,true)+f(c,d);
 const wrap=s=>g===1?s:pre(g)+'['+s+']';
 const steps=[];
 if(g!==1||original)steps.push(g===1?poly:pre(g)+'('+poly+')');
 steps.push(wrap(split),wrap(grouped),pre(g)+f(a,b)+f(c,d));
 put(k,original||poly,...steps);
 lessons[typeof k==='number'?'q'+k:k].cross={a,b,c,d,x,y,g,poly};
}
cross('p2a','m',1,1,1,2);cross('p2b','y',1,2,1,-4);
cross('p3a','x',1,2,2,1);cross('p3b','b',1,-1,5,7);
cross('p4a','bc',1,2,1,3);cross('p4b','hk',1,3,3,-2);
[['b',1,-1,1,-7],['r',1,1,1,-2],['x',1,3,1,4],['x',1,-2,1,-5],['w',1,-5,1,6],['m',1,-8,1,6],
['d',1,1,5,2],['a',1,-1,3,-1],['d',1,-1,7,5],['c',1,2,4,1],['p',1,3,3,4],['m',1,-3,3,-5],['t',3,-1,6,-7],['y',2,-3,4,-5],['p',3,2,3,8],
['xy',1,1,1,2],['mn',1,-3,1,-6],['fg',1,4,5,4],['pq',3,-1,4,-3],['ab',1,-5,11,4],['uv',3,-4,4,3]].forEach((args,i)=>cross(i+13,...args));
put(34,'2x(x+5)+8x^2','2x[(x+5)+4x]','2x(5x+5)','10x(x+1)');
put(35,'12a^2(a-3)-3a^3','3a^2[4(a-3)-a]','3a^2(3a-12)','9a^2(a-4)');
put(36,'5(c-3)+(3-c)^2','5(c-3)+[-(c-3)]^2','5(c-3)+(c-3)^2','(c-3)[5+(c-3)]','(c-3)(c+2)');
put(37,'7a(4-9b)-6b(9b-4)','7a(4-9b)-6b[-(4-9b)]','7a(4-9b)+6b(4-9b)','(4-9b)(7a+6b)');
put(38,'30x-9y+45xy-6','3[(10x-2)+(15xy-3y)]','3[2(5x-1)+3y(5x-1)]','3(5x-1)(2+3y)');
put(39,'9qr-60+12r-45q','3[(3qr+4r)-(15q+20)]','3[r(3q+4)-5(3q+4)]','3(3q+4)(r-5)');
put(40,'-60b^2-72+24b+20b^3','4[(5b^3-15b^2)+(6b-18)]','4[5b^2(b-3)+6(b-3)]','4(b-3)(5b^2+6)');
put(41,'324z^2-4(2x-5y)^2','4[(9z)^2-(2x-5y)^2]','4[9z+(2x-5y)][9z-(2x-5y)]','4(9z+2x-5y)(9z-2x+5y)');
put(42,'k(a+6)^2-16k(a-5)^2','k[(a+6)^2-[4(a-5)]^2]','k[a+6+4(a-5)][a+6-4(a-5)]','k(5a-14)(26-3a)');
put(43,'16y^2(4-x^2)+9(x^2-4)','16y^2(4-x^2)-9(4-x^2)','(4-x^2)(16y^2-9)','(2+x)(2-x)(4y+3)(4y-3)');
put(44,'36v^2(81-u^2)+49(u^2-81)','36v^2(81-u^2)-49(81-u^2)','(81-u^2)(36v^2-49)','(9+u)(9-u)(6v+7)(6v-7)');
put(45,'(a-b)^2+4(a-b)+4','(a-b)^2+2(a-b)(2)+2^2','(a-b+2)^2');
put(46,'25(3-z)^2+80(3-z)+64','[5(3-z)]^2+2[5(3-z)](8)+8^2','[5(3-z)+8]^2','(23-5z)^2');
put(47,'a^2-6ab+9b^2-36','[a^2-2(a)(3b)+(3b)^2]-36','(a-3b)^2-6^2','(a-3b+6)(a-3b-6)');
put(48,'49-h^2+8hk-16k^2','49-(h^2-8hk+16k^2)','7^2-(h-4k)^2','[7+(h-4k)][7-(h-4k)]','(7+h-4k)(7-h+4k)');
put(49,'49x^2+21x-16y^2+12y','(49x^2-16y^2)+(21x+12y)','(7x+4y)(7x-4y)+3(7x+4y)','(7x+4y)(7x-4y+3)');
[['b',1,-4,1,-44],['d',1,-8,1,25],['z',1,-4,3,-1,1,'-13z+4+3z^2'],['b',1,-4,7,2,1,'7b^2-8-26b'],['n',3,4,4,-3,-1,'12-12n^2-7n'],['r',4,-3,7,-5,-1,'-28r^2-15+41r'],['b',2,-1,2,5,4,'32b-20+16b^2'],['c',3,2,4,-3,5,'-5c+60c^2-30'],['w',1,1,4,-5,-6,'-24w^2+6w+30'],['x',3,2,5,-3,-2,'-30x^2-2x+12'],['m',1,-2,2,7,-7,'-21m-14m^2+98'],['x',2,-9,3,7,-3,'189+39x-18x^2'],
['cd',1,3,2,-1,1,'5cd+2c^2-3d^2'],['hk',3,-2,4,7,1,'12h^2-14k^2+13hk'],['st',1,-2,1,-9,-1,'11st-s^2-18t^2'],['mn',2,3,4,5,-1,'-8m^2-15n^2-22mn'],['xy',1,-2,1,8,2,'2x^2+12xy-32y^2'],['cd',2,-5,3,-2,4,'24c^2-76cd+40d^2'],['ab',1,4,1,8,3,'3a^2+96b^2+36ab'],['st',4,-1,5,2,4,'12st+80s^2-8t^2'],['xy',3,-2,4,-3,-3,'51xy-36x^2-18y^2']].forEach((args,i)=>cross(i+50,...args));
put(71,'6y^2-47y-34','6y^2+4y-51y-34','2y(3y+2)-17(3y+2)','(2y-17)(3y+2)','!Since $y$ is positive, $3y+2\\ge5$. A prime has only two positive factors.','@2y-17=1\\implies y=9','@y=9:\\quad 1\\times29=29\\text{ (prime)}');
put(72,'28a^2-93a-45','28a^2+12a-105a-45','4a(7a+3)-15(7a+3)','(4a-15)(7a+3)','!Since $a$ is positive, $7a+3\\ge10$. The other factor must be one.','@4a-15=1\\implies a=4','@a=4:\\quad 1\\times31=31\\text{ (prime)}');
put(73,'6-pq(1+12pq)','6-pq-12p^2q^2','-(12p^2q^2+9pq-8pq-6)','-[3pq(4pq+3)-2(4pq+3)]','(4pq+3)(2-3pq)');
put(74,'(x+1)(x+2)(x+3)(x+4)+1','@\\text{(a)}\\quad (u+4)(u+6)+1=u^2+10u+24+1','@\\phantom{(a)}\\quad =u^2+2(5)u+5^2=(u+5)^2','@\\text{(b)}\\quad [(x+1)(x+4)][(x+2)(x+3)]+1','(x^2+5x+4)(x^2+5x+6)+1','!Use part (a) with $u=x^2+5x$.','(x^2+5x+5)^2');
put(75,'n^3-n','n(n^2-1)','(n-1)n(n+1)','!Among three consecutive integers, at least one is even and exactly one is a multiple of $3$.','!Since $2$ and $3$ are coprime, their product divides $n^3-n$.','@6\\mid(n^3-n)');
export const SOLUTIONS=Object.entries(lessons).map(([id,{steps}])=>({id,...controls[id],boxes:[{bare:true,steps:steps.map((s,i)=>s[0]==='!'?t(s.slice(1)):m((s[0]==='@'?'':'=')+(i===steps.length-1?'\\underline{\\underline{'+s.replace(/^@/,'')+'}}':s.replace(/^@/,''))))}]}));

