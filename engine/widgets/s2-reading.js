// The paper stays independent of the film timeline. No second copy of the answers.
import {actions,signals} from './s2-signals.js';
import {print} from './s2-print.js';
import {mountPaper} from './s1-classroom.js';
const clues={
 '12a':{28:'The bracket appears twice in the square. Keep one copy outside.',32:'Pair the first two terms and the last two. Compare the brackets after extraction.',49:'Read the minus sign before 3a as part of the factor. Match the two brackets.',50:'Group by m and n. Take out a negative factor if needed to make the brackets match.'},
 '12b':{30:'An identity holds for every x. Match the squared terms before the linear terms.',32:'Clear all three denominators, then compare the two sides term by term.',34:'Prove the identity first. Then match 303 with twice the input plus 3 and 603 with four times that input plus 3.',38:'Look for a value that makes a whole bracket zero. Its term disappears.'},
 '12c':{22:'The outer 4 multiplies every part of the square, including the middle term.',59:'The first two brackets are conjugates. Their product forms another difference of squares.',76:'Both coefficients are squares. Treat each bracket as a single quantity.',81:'The first three terms make one square. Compare it with the last square.'},
 '12d':{17:'The two odd factors sit either side of an even number. Write them as the centre plus and minus one.',18:'Four consecutive odd numbers have equal gaps. Pair the outer two, then the inner two.'},
 '14a':{3:'The base continues past C. Compare the exterior angle with the two remote angles.',7:'The marked angle is vertically opposite the angle at C. Transfer it to the inside of the triangle.',9:'The arc goes the long way round. Find the small angle before taking the rest of a full turn.',11:'At B, the exterior angle of the lower triangle is an interior angle of the upper one.',15:'The crossing gives equal vertically opposite angles. Carry one into the second triangle.',19:'The arrow marks are parallel. Follow one transversal between them.',22:'Look for the two parallel segments. Move a base angle to the smaller triangle.',24:'Find the angle at B in triangle ABE. It is also an exterior angle of triangle BCD.',27:'The two lines meet at E. Compare the vertically opposite angles there.',29:'The inward corner is reflex. The marked outside angle completes a full turn with it.',32:'The arrows indicate parallel lines. Extend the direction through the bend.',35:'To test for a right angle, first express the other two angles together.'},
 '14b':{3:'Matching ticks mean equal sides. Look across from each side to its opposite angle.',8:'The equal sides give equal base angles. Separate the narrow angle by the diagonal.',9:'The right-angle square fixes a quarter turn. Compare the two pieces cut by the segment.',11:'An equilateral triangle supplies three equal angles of 60°.',16:'Isosceles means two equal sides. Test for two equal angles first.',19:'Equilateral requires all three angles to be 60°. Test the angle next to the extension.',23:'Translate each equality of sides into equal opposite angles.',26:'Follow the parallel lines before using the marked equal lengths.',28:'A reflex angle uses the longer turn. Compare it with the small angle at the same vertex.',30:'AD and AE are equal. Use the 70° angle between them to find both base angles.',36:'Follow BF between the parallel lines. BD and HD then give equal base angles.'},
 '14c':{3:'Draw a diagonal to split the four-sided figure into two triangles.',7:'Use the parallel arrows to identify a pair of interior angles on one side.',10:'An interior angle sum counts triangles. Draw diagonals from a single vertex.',13:'The marked angles are exterior turns. Follow them in one direction around the polygon.',15:'The five exterior turns together make 360°. Compare their sizes after finding x.',17:'At the join, account for one angle from the square and one from the regular hexagon.',19:'Equal exterior turns must fit a whole number of times into one full turn.',20:'The interior angle and the turn at that vertex form a straight line.',23:'Separate the fixed sum of turns from the sum inside the polygon.',25:'At the hollow corner the interior angle is the larger turn.',27:'Read the fraction as a comparison of the two angle sums.',31:'The regular polygons meet at a vertex. Compare the angles they use there.',33:'The interior angle and exterior angle are supplementary. Use their stated difference.'},
 '15a':{9:'Trace the shared line of the two triangles before matching the vertices.',11:'For perimeter, count the exposed edges and arcs. Leave the joins out.',18:'Match corresponding sides in the stated order. Then check for two equal sides.',22:'Read ABGEF and DEHBC in order. Match the angle at B in the first pentagon with the angle at E in the second.'},
 '15b':{15:'The two 103° angles match. Both triangles also use the angle at C between the same two rays.',21:'DA and DG are equal. Use the base angles of ADG, then follow the straight lines through D.',23:'Equal perimeters mean equal totals. Compare the three lengths on each outline.',25:'AF and GE both contain GF. Add that common length to AG and FE, then locate the two right angles.'},
 '15c':{5:'The 60° and 30° angles fix the angle at D. Compare it with the square at B.',6:'The parallel marks let you transfer an angle along a transversal.',17:'AC bisects two angles. Mark both pairs of equal angles and the side between them.',21:'Walk around both quadrilaterals in corresponding order before comparing them.'},
 '15d':{4:'The equilateral triangle gives a 60° turn and a pair of equal lengths.',8:'Each square gives a right angle and equal sides. Identify the matching triangles first.',9:'Regular means equal sides and equal angles. Follow the diagonals from the same vertex.'},
 '1517':{a1:'PR belongs to both triangles. Identify the two matching angles at its ends.',a2:'The straight line puts adjacent angles together. Compare the two marked triangles.',a12:'Read the letters of the congruence in order. Match the requested angle by position.',b24:'The squares mark right angles at A and C. Each small triangle shares an acute angle with the large one.'},
 '16c':{1:'3 becomes 6. Double the apples too, then bundle them in fives to interpret b.',7:'The last number in the ratio belongs to c. Split 25 into its five equal parts.',10:'700 mL belongs to the seven apple portions. Find the volume of one carton.',38:'The two equations share y. Match the y column before joining the ratios.'},
 '17d':{1:'Both triangles use the angle at B. Compare the two sides around that angle.',2:'The squares at P and S mark right angles. Match those corners first.'},
 '19a':{2:'Each x gives one y. Enter the values in a table before drawing the line.',7:'C has x = 2. Follow that vertical line and compare the two heights.'},
 '20b':{1:'PR belongs to both triangles. Use the right angle at Q first, then the one at R.'},
 '20c':{1:'The longest side is 8. Compare its square with the two smaller squares before marking any right angle.'},
 '22b':{1:'At 42°, PQ is adjacent and PR is the hypotenuse. That pair calls for cosine.'}
};
export function instruction(book,id){
 const b=book.slice(2),n=+id.slice(1);
 if(print[book]?.heading)return print[book].heading(n);
 if(b==='12a')return 'Factorize.';
 if(b==='12b'&&n<32)return n===4?'Prove the identity.':n<=13?'Test whether the equation is an identity.':'Find the unknowns.';
 if(b==='12c')return n<23||n===50||n===59?'Expand and simplify.':'Factorize.';
 if(/^13[ab]/.test(b))return 'Simplify the algebraic expression.';
 if(b==='13c')return 'Make the letter in square brackets the subject of the formula.';
 if((b==='14a'&&n<27)||(b==='14c'&&[3,7,13].includes(n))||b==='14b'&&n===3)return 'Find the unknown angles.';
 if(b==='16a'&&n<=8)return 'Find the rate in the given units.';
 if(b==='16b'&&n<=9)return 'Simplify the ratio.';
 if(b==='20e'&&n>=10&&n<=85&&![25,57,58,60].includes(n))return n<=21?'Evaluate without using a calculator.':n===22||n===61||n===63?'Rationalize the denominator.':n<45?'Simplify.':'Simplify and rationalize the denominator if necessary.';
 if(b==='22a'&&n>=7&&n<=37&&n!==28)return n<19?'Evaluate the expression.':n<=21||n===37?'Find the angle to the nearest degree.':n<29?'Find the angle to 3 significant figures.':'Find the unknown length to 3 significant figures.';
 return '';
}
export function reading(card,id,book,image,guide,pause){
 const rects=print[book]?.[id];
 if(!rects)return;
 card.querySelector('.read-strip')?.remove();
 if(!document.querySelector('#lesson-skin')){
  const css=document.createElement('link');css.rel='stylesheet';css.id='lesson-skin';css.href=new URL('./s2-reading.css',import.meta.url);document.head.append(css);
 }
 card.classList.add('with-print');
 const bar=document.createElement('section');
 bar.className='read-strip';
 bar.innerHTML='<div class="read-buttons"><button data-focus>Enlarge</button><button data-clear>Clear marks</button></div><div class="read-page"><strong></strong><div class="s1-print" title="Drag to mark the question"></div></div><div class="read-clue"><button aria-expanded="false">Read the clues</button><p hidden></p></div>';
 card.querySelector('header').after(bar);
 const paper=bar.querySelector('.s1-print'),hint=bar.querySelector('p'),toggle=bar.querySelector('.read-clue button'),zoom=bar.querySelector('[data-focus]');
 bar.querySelector('strong').textContent=instruction(book,id);
 const ratio=mountPaper(paper,rects,image,book.toUpperCase()+' '+id.toUpperCase());
 paper.style.setProperty('--fit',ratio*18+'dvh');
 const starter=clues[book.slice(2)]?.[id.replace(/^q/,'')]||guide?.working?.[0]?.why;
 const part=book.startsWith('jm24')?card.querySelector('[data-do^="part:"][aria-pressed="true"]')?.dataset.do.split(':')[1]:null;
 const targets=signals[book+id+':'+part]||signals[book+id]||[];
 const cycle=document.createElement('button');
 cycle.className='clue-next';
 cycle.hidden=true;
 hint.before(cycle);
 let current='',index=0,manual=false;
 function locate(){
  bar.querySelector('.print-spot')?.remove();
  cycle.hidden=hint.hidden||targets.length<2;
  toggle.textContent=hint.hidden?'Read the clues':'Hide clues';
  if(hint.hidden||!targets.length)return;
  const [j,x,y,w,h,k]=targets[index];
  hint.textContent=actions[k];
  cycle.textContent='Next clue  '+(index+1)+' / '+targets.length;
  const spot=document.createElement('span');
  spot.className='print-spot';
  spot.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
  paper.children[j].append(spot);
 }
 cycle.onclick=()=>{pause();manual=true;index=(index+1)%targets.length;locate()};
 function update(i,cue){
  if(!manual&&targets.length>1&&book==='jm19d'&&(id==='q20'||id==='q17')){
   const next=Number(i>=(id==='q20'?2:1));
   if(next!==index){index=next;locate()}
  }
  if(!manual&&targets.length>1&&book.startsWith('jm24')){
   const next=Math.min(targets.length-1,Math.floor(i/2));
   if(index!==next){index=next;locate()}
  }
  current=guide?.working?.[i]?.why||cue||'';
  hint.textContent=targets.length?actions[targets[index][5]]:starter||current;
  toggle.hidden=!hint.textContent;
 }
 toggle.onclick=()=>{hint.hidden=!hint.hidden;toggle.setAttribute('aria-expanded',String(!hint.hidden));if(!hint.hidden)pause();locate()};
 zoom.onclick=()=>{const big=bar.classList.toggle('expanded');if(big)pause();zoom.textContent=big?'Back to film':'Enlarge'};
 paper.addEventListener('pointerdown',pause);
 bar.querySelector('[data-clear]').onclick=()=>paper.querySelectorAll('mark,.print-spot').forEach(e=>e.remove());
 const hide=document.createElement('button');hide.textContent='Hide question';hide.className='read-hide';
 card.querySelector('header .read-hide')?.remove();
 card.querySelector('header strong').after(hide);
 hide.onclick=()=>{bar.hidden=!bar.hidden;hide.textContent=bar.hidden?'Show question':'Hide question';if(bar.hidden&&bar.classList.contains('expanded'))zoom.click()};
 update(0);
 return update;
}

