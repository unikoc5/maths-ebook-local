import {print} from '../s2-print.js';
import {signals,actions} from '../s2-signals.js';
import {sheets} from './paper.js';
import {indices} from './powers.js';
import {science} from './decimal.js?v=point2';
import {binary} from './binary.js';
import {film,spots} from './films.js';
import {mount} from './stage.js?v=point2';

function heading(b,n){
 if(b==='a'){
  if(n<=18||n>=25&&n<=49)return 'Simplify and express your answer with positive indices.';
  if(n<25||n===64)return 'Evaluate without a calculator. Leave your answer as a fraction if necessary.';
  if(n<=63)return 'Given that n is a positive integer, simplify using positive indices.';
  if(n===67)return 'Evaluate and leave your answer in index notation.';
 }
 if(b==='b'){
  if(n<=10)return 'Express in scientific notation without a calculator.';
  if(n<=16)return 'Write as an integer or decimal without a calculator.';
  if(n<=19)return 'Without a calculator, write in scientific notation to 3 significant figures.';
  if(n<=29||n===34||n===36)return 'Evaluate without a calculator. Express your answer in scientific notation.';
  if([30,31,40,41,42].includes(n))return 'Use a calculator. Give the answer in scientific notation to 3 significant figures if necessary.';
 }
 if(b==='c'){
  if(n===7||n===9)return 'Write the expression as a denary number.';
  if(n===19)return 'Convert the binary number into a denary number.';
  if(n===22||n===24)return 'Convert the denary number into a binary number.';
  if(n===26||n===28)return 'Give the place value of the underlined digit in index notation.';
  if(n===30||n===32)return 'Write the number in expanded form.';
  if([13,15,37,39,43,45].includes(n))return 'Write the expression as a binary number.';
 }
 return '';
}
export function workshop(book){
 const b=book.at(-1),models={a:indices,b:science,c:binary};
 print[book]={...sheets[book],heading:n=>heading(b,n)};
 for(const [id,list] of Object.entries(spots)){
  if(id[0]===b)signals[book+'q'+id.slice(1)]=list.map(([x,y,w,h,c])=>[0,x,y,w,h,actions.push(c)-1]);
 }
 if(!document.getElementById('jm24-skin')){
  const style=document.createElement('link');
  style.id='jm24-skin';style.rel='stylesheet';style.href=new URL('./style.css?v=point2',import.meta.url);document.head.append(style);
 }
 return {
  hasGraphic:id=>Object.hasOwn(sheets[book],id),
  mountGraphic:(id,root)=>mount(root,models[b],Number(id.slice(1))),
  getS2Lesson:id=>film(b+id.slice(1))
 };
}
