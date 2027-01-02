// One fraction per group. Spaces are products. A leading colon marks a divisor.
// Keep sums intact until a valid factorisation is selected.
export const questions={
 a1:'4 a^2 b/20 a b^3',a2:'15 x^2 y/40 x y^4',
 a3:'p^2/q^2 * q/p^3',a4:'3 b/5 a^2 * a/b',a5:'6 x^2/5 y^4 * 20 y^3/3 x',
 a6:'20 x y^3/8 x^3 y * 12 y/15 x^2',a7:'3 a^2 b/18 a b^3 c * 8 b c^2/5 a^2',
 a8:'5/20 y : -1 3 x/9 x y',a9:'15 y/2 x : 5 y^3/-1 x',
 a10:'4 x^2/6 y^3 : 12 x/2 y^2',a11:'-1 4 x^3/3 y : 7 x^4/6 y^2',
 a12:'a b/c d * b d/a c : a d/b c',a13:'2 x^3/7 y^2 * 6 x^2 y/4 x y : 10 x/y^3',
 a14:'3 a/5 b^2 : 9 a^2 c/2 a b * 12 b^2/3 a^3',
 a15:'x^2+3x/x',a16:'4x^2-8x/4 x',a17:'3x^2+9x/x+3',a18:'5x^2-10x/x-2',
 a19:'4x^2-12x/x^2-3x',a20:'7x^2+14x/2x^2+4x',a21:'5ab+15ac/5 a c',
 a22:'8m^2-2mn/4m-n',a23:'7h^2k+7hk^2/ghk^2+gh^2k',a24:'a^2-a/b * b^2+b/a-1',
 a25:'2a-4b/3a+6b * 10b+5a/3a-6b',a26:'2x-x^2/3 y : 2-x/5y^2-2y',
 a27:'x^2-y^2/x+y',a28:'m^2-n^2/n-m',a29:'4a-b/16a^2-b^2',
 a30:'x^2-1/(x-1)^2 : 1/x-1 : x+1/1',
 a31:'x^2-1/x-1 * x^2-1/x+1 : 2+x/4-x^2',
 a32:'x^2-1/3x+3 * x^2-16/x+4 : x^2-y^2/xy-y^2',
 a33:'x^2-9/x+1 : x+3/5-5x^2 * 3x-9/1-x',
 a34:'x^2-y^2/(x+y)^2 * x^2-y^2/y^2-yx',
 a35:'1-r/r^2-r * xr^2-r/2-2xr',a36:'am+an/2n-2m : m+n/m-n : (am-n)^2/1',
 a37:'(3k+2)^2/4-k : 15k+10/1 * 5/(k-4)^2',
 b21:'15/12 x',b35:'-1 6/2 x-2 x-4',b39:'2 x 2/x x+2',
 b41:'x^2-1/x+3 x+4 * 3x+9/x+1',b42:'a^2-a-1/a-1 : a^2-a-1/(a-1)^2',
 b43:'2x+y/x-y : y/2y-2x',b44:'-1 x+23/x+3 x-1 : 6/x-1',
 b45:'1-x/x+1 * 3x+3/x^2-x',b46:'3/2x+4 : x/x+2'
};
// The parts across an addition or subtraction stay outside the working fraction.
export const apart={b41:['','-\\dfrac5{x+4}'],b42:['1-',''],b43:['','-1'],b45:['','-\\dfrac1{3x^2}'],b46:['2+','']};
export const before={
 b21:['Use 12x as the common denominator.','\\dfrac{6+9}{12x}=\\dfrac{15}{12x}'],
 b35:['Subtract the whole second numerator.','\\dfrac{3(x-4)-3(x-2)}{2(x-2)(x-4)}=\\dfrac{-6}{2(x-2)(x-4)}'],
 b39:['Combine the fractions inside the brackets first.','2x\\cdot\\dfrac{(x+2)-x}{x(x+2)}=2x\\cdot\\dfrac{2}{x(x+2)}'],
 b42:['Put the bracket over a single denominator.','a-\\dfrac{1}{a-1}=\\dfrac{a(a-1)-1}{a-1}'],
 b44:['Combine each bracket separately. Reversing 1 − x changes the sign.',
 '\\dfrac{5(x-1)-6(x+3)}{(x+3)(x-1)}\\div\\dfrac{8-2}{x-1}']
};
export const cue={
 a1:'Can 20 be split to match the 4 above?',a2:'Find a factor shared by 15 and 40. There is more than one way to split 40.',
 a15:'The x below divides both terms. Make the whole top a product first.',
 a16:'Find a factor in both terms above. Which part of 4x can you take out first?',
 a21:'The c in the second term is not a factor of the whole sum.',
 a23:'Factor both sums. The order of two addends can be reversed.',
 a25:'Factor the four blocks. Watch the order of the terms in the brackets.',
 a27:'Look for a difference of squares above the bar.',a28:'The order in a difference matters. Look for a factor of −1.',
 a29:'Read 16a² as the square of 4a.',a34:'Look closely at the order of x and y in the last denominator.',
 a35:'Two differences appear in reverse order. Keep both minus signs.',
 b41:'Work on the product first. The last fraction is a separate term.',
 b45:'Keep the last fraction separate. Compare 1 − x with x − 1.'
};
const rules={
 'x^2+3x':['x x+3'],'4x^2-8x':['4 x x-2','4 x^2-2x','x 4x-8'],
 'x^2-2x':['x x-2'],'4x-8':['4 x-2'],'3x^2+9x':['3 x x+3','3 x^2+3x','x 3x+9'],
 '5x^2-10x':['5 x x-2','5 x^2-2x','x 5x-10'],'5x-10':['5 x-2'],
 '4x^2-12x':['4 x x-3','4 x^2-3x','x 4x-12'],'4x-12':['4 x-3'],'x^2-3x':['x x-3'],
 '7x^2+14x':['7 x x+2','7 x^2+2x','x 7x+14'],'2x^2+4x':['2 x x+2','2 x^2+2x','x 2x+4'],
 'x^2+2x':['x x+2'],'7x+14':['7 x+2'],'2x+4':['2 x+2'],
 '5ab+15ac':['5 a b+3c','5 ab+3ac','a 5b+15c'],'ab+3ac':['a b+3c'],'5b+15c':['5 b+3c'],
 '8m^2-2mn':['2 m 4m-n','2 4m^2-mn','m 8m-2n'],'4m^2-mn':['m 4m-n'],'8m-2n':['2 4m-n'],
 '7h^2k+7hk^2':['7 h k h+k','7 h^2k+hk^2'],'h^2k+hk^2':['h k h+k'],
 'ghk^2+gh^2k':['g h k k+h','g hk^2+h^2k'],'hk^2+h^2k':['h k k+h'],
 'a^2-a':['a a-1'],'b^2+b':['b b+1'],'2a-4b':['2 a-2b'],'3a+6b':['3 a+2b'],
 '10b+5a':['5 2b+a'],'3a-6b':['3 a-2b'],'2x-x^2':['x 2-x'],'5y^2-2y':['y 5y-2'],
 'x^2-y^2':['x+y x-y'],'m^2-n^2':['m+n m-n'],'16a^2-b^2':['4a+b 4a-b'],
 'x^2-1':['x+1 x-1'],'4-x^2':['2+x 2-x'],'3x+3':['3 x+1'],'x^2-16':['x+4 x-4'],
 'xy-y^2':['y x-y'],'x^2-9':['x+3 x-3'],'5-5x^2':['5 1-x^2'],'1-x^2':['1+x 1-x'],
 '3x-9':['3 x-3'],'y^2-yx':['y y-x'],'r^2-r':['r r-1'],'xr^2-r':['r xr-1'],
 '2-2xr':['2 1-xr'],'am+an':['a m+n'],'2n-2m':['2 n-m'],'15k+10':['5 3k+2'],
 '3x+9':['3 x+3'],'2y-2x':['2 y-x'],'x^2-x':['x x-1']
};
const reverse={'n-m':'m-n','4-k':'k-4','1-r':'r-1','1-xr':'xr-1','y-x':'x-y','1-x':'x-1'};
const reorder={'k+h':'h+k','2b+a':'a+2b','1+x':'x+1'};
export function splits(v){
 if(rules[v])return rules[v].map(s=>s.split(' '));
 if(reverse[v])return [['-1',reverse[v]]];
 if(reorder[v])return [[reorder[v]]];
 const out=[];
 if(/^\d+$/.test(v))for(let a=2;a*a<=+v;a++)if(+v%a===0)out.push([String(a),String(+v/a)]);
 const m=v.match(/^([a-z]|\(.+\))\^(\d)$/);
 if(m){
  const unit=m[1].replace(/^\((.*)\)$/,'$1'),power=k=>k===1?unit:m[1]+'^'+k;
  for(let a=1;a<=+m[2]/2;a++)out.push([power(a),power(+m[2]-a)]);
  if(+m[2]>2)out.push(Array(+m[2]).fill(unit));
 }
 return out
}
export function createBoard(key){
 let division=false;
 return questions[key].split(' ').reduce((list,v)=>{
  if(v===':'||v==='*'){division=v===':';list.push({division,rows:[[],[]],side:0})}
  else{
   const f=list.at(-1),[a,b]=v.split('/');
   if(a!=='1')f.rows[f.side].push(a);
   if(b){f.side=1;if(b!=='1')f.rows[1].push(b)}
  }
  return list;
 },[{division:false,rows:[[],[]],side:0}])
}

