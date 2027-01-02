import {openS2Film} from './s2-studio.js?v=proof1';
import {decks,coinBoard} from './coin-board.js';
// Ordered points of attention in the printed concept panels.
// Coordinates are percentages of the original artwork, so the diagram does
// not reflow when the focus moves from a given to its consequence.
const rows=[[0,0,100,32],[0,32,100,35],[0,67,100,33]],grid=[[0,0,50,50],[50,0,50,50],[0,50,50,50],[50,50,50,50]];
const topics={
 ParallelogramProperties:['Parallelogram properties',rows,
  ['AD=BC,\\quad AB=DC','Compare the matching ticks on opposite sides.'],
  ['\\angle A=\\angle C,\\quad\\angle B=\\angle D','Compare one pair of opposite angles at a time.'],
  ['AE=CE,\\quad BE=DE','The diagonals cut each other in half at E.']],
 ToShowParallelogram:['Four tests for a parallelogram',grid,
  ['AB=DC,\\quad AD=BC','One complete test is enough. Here both pairs of opposite sides are equal.'],
  ['\\angle A=\\angle C,\\quad\\angle B=\\angle D','Alternatively, compare both pairs of opposite angles.'],
  ['AE=CE,\\quad BE=DE','Check that each diagonal bisects the other.'],
  ['AD=BC,\\quad AD\\parallel BC','Only one pair is needed if the same pair is both equal and parallel.']],
 Trapezium:['Trapezium',[[63,0,37,46],[0,0,64,52],[37,48,63,52]],
  ['a\\parallel b,\\qquad h\\perp b','Identify the parallel bases and measure their perpendicular separation.'],
  ['A=\\dfrac{a+b}{2}\\times h','Multiply the mean of the two base lengths by the height.'],
  ['AD=BC\\implies AC=BD','In the isosceles case, the base angles match and the diagonals are equal.']],
 Rhombus:['Rhombus',[[0,0,100,100],[64,0,36,100],[0,0,67,100]],
  ['AB=BC=CD=DA','Follow the four equal sides.'],
  ['AC\\perp BD','The diagonals cross at a right angle.'],
  ['\\angle BAC=\\angle CAD','A diagonal also bisects the angles at its endpoints.']],
 Rectangle:['Rectangle',[[0,0,100,100],[64,0,36,100],[0,0,67,100]],
  ['\\angle A=\\angle B=\\angle C=\\angle D=90^\\circ','Check the four right angles.'],
  ['AC=BD','Compare the full lengths of the two diagonals.'],
  ['OA=OB=OC=OD','Call their intersection O. Each half has the same length.']],
 Square:['Square',[[0,0,100,100],[64,0,36,100],[65,0,22,52]],
  ['AB=BC=CD=DA','A square has four equal sides and four right angles.'],
  ['AC=BD,\\quad AC\\perp BD','The diagonals are equal and perpendicular.'],
  ['\\angle BAC=90^\\circ\\div 2=45^\\circ','A diagonal halves the right angle at the vertex.']],
 QuadrilateralFamily:['Classifying quadrilaterals',[[0,15,58,73],[43,0,40,58],[43,42,40,58],[73,0,27,100]],
  ['AB\\parallel CD,\\quad AD\\parallel BC','Two pairs of parallel sides make a parallelogram.'],
  ['\\text{Parallelogram}+90^\\circ\\to\\text{rectangle}','A right angle makes all four angles right angles.'],
  ['\\text{Parallelogram}+4\\text{ equal sides}\\to\\text{rhombus}','Follow the lower branch for four equal sides.'],
  ['\\text{Rectangle}\\cap\\text{Rhombus}=\\text{Square}','A square has both sets of properties.']],
 MidPointTheorem:['Mid-point theorem',[[0,0,65,92],[0,26,62,58],[0,45,100,54]],
  ['AM=MB,\\quad AN=NC','Match the two halves of each sloping side.'],
  ['MN\\parallel BC','Join the two midpoints. Compare the directions of the two horizontal lines.'],
  ['MN=\\dfrac12 BC','The segment between the midpoints has half the length of the third side.']],
 InterceptTheorem:['Intercept theorem',[[0,0,49,100],[26,0,23,88],[50,0,50,100]],
  ['AE=EB,\\quad EF\\parallel BC','Start at the midpoint of AB and draw the parallel line.'],
  ['AF=FC','The parallel line cuts the other side into equal halves.'],
  ['L_1\\parallel L_2\\parallel L_3,\\quad AB=BC\\implies DE=EF','The same reasoning works on two transversals.']],
 SpecialLines:['Four special lines in a triangle',[[0,0,24,100],[25,0,24,100],[50,0,24,100],[75,0,25,100]],
  ['\\text{Altitude}\\perp\\text{base}','Draw the perpendicular from the opposite vertex.'],
  ['BM=MC','A median runs from a vertex to the midpoint of the opposite side.'],
  ['\\angle BAD=\\angle DAC','An angle bisector splits the angle equally.'],
  ['BM=MC,\\quad \\ell\\perp BC','The perpendicular bisector goes through the midpoint. It need not pass through the vertex.']],
 BasicProbability:['Equally likely outcomes',rows,
  ['P(E)=\\dfrac{\\text{favourable outcomes}}{\\text{possible outcomes}}','Check first that the individual outcomes are equally likely.'],
  ['P(\\text{p in apple})=\\dfrac25','Choose a position at random. Both positions containing p count.'],
  ['P(\\text{even})=\\dfrac36=\\dfrac12','The favourable faces of a fair die are two, four and six.']],
 ExperimentalProbability:['Relative frequency',rows,
  ['P(E)\\approx\\dfrac{\\text{observed frequency}}{\\text{number of trials}}','Use observations to estimate the probability.'],
  ['n=100,\\quad f=78','Read the total number of tosses, then the number of tails.'],
  ['P(T)\\approx\\dfrac{78}{100}=\\dfrac{39}{50}','Divide the observed frequency by the total.']],
 RemoveImpossible:['Without replacement',[[0,0,100,26],[0,28,44,57],[40,30,60,45],[0,70,100,30]],
  ['\\{R_1,R_2,B\\}','Label the two red balls separately.'],
  ['3\\times 3=9','List all ordered pairs before excluding repeats.'],
  ['9-3=6','The same ball cannot be drawn twice. Cross out the diagonal.'],
  ['P(RR)=\\dfrac26=\\dfrac13','Both orders of the two different red balls count.']],
 ExpectedNumber:['Expected number',rows,
  ['E=N\\times p','Multiply the number of trials by the chance of one success.'],
  ['N=315,\\quad P(2)=\\dfrac16','One face of the fair die shows two.'],
  ['E=315\\times\\dfrac16=52.5','An average across many experiments may be a non-integer.']],
 ExpectedValue:['Expected value',[[0,0,100,31],[9,32,58,34],[0,65,100,19],[30,81,70,19]],
  ['E(X)=\\sum_i x_i p_i','Weight each possible value by its probability.'],
  ['\\dfrac12+\\dfrac13+\\dfrac16=1','Check that all three probabilities add to one.'],
  ['E(X)=0\\times\\dfrac12+10\\times\\dfrac13+100\\times\\dfrac16','Multiply down each column, then add the products.'],
  ['E(X)=\\dfrac{10}{3}+\\dfrac{50}{3}=\\$20','Compare the mean prize with the price of a game.']],
 ProfitLossFormulas:['Profit and loss',[[0,0,100,38],[0,36,100,32],[0,68,100,32]],
  ['\\text{Profit}=S-C,\\quad \\text{profit rate}=\\dfrac{S-C}{C}','If the selling price exceeds cost, measure the gain against cost.'],
  ['\\text{Loss}=C-S,\\quad \\text{loss rate}=\\dfrac{C-S}{C}','Reverse the subtraction for a loss. The denominator is still cost.'],
  ['S=C(1+r)\\quad\\text{or}\\quad S=C(1-r)','Use a decimal rate. Add for a gain and subtract for a loss.']],
 CostMarkedSelling:['Three different prices',[[0,28,33,66],[34,28,34,66],[68,28,32,66],[0,0,100,100]],
  ['C=80','Suppose the shop pays 80 dollars. This is the cost.'],
  ['M=120','The price tag shows 120 dollars.'],
  ['S=120(1-0.20)=96','A 20% discount is measured against the marked price.'],
  ['\\dfrac{96-80}{80}\\times100\\%=20\\%','The shop still makes a profit. Measure it against cost.']],
 PercentageChange:['Percentage change',rows,
  ['\\dfrac{|\\text{new}-\\text{original}|}{\\text{original}}\\times100\\%','Use the original quantity as the base.'],
  ['80(1+0.25)=100','A quarter of 80 is 20. Add it for an increase.'],
  ['100(1-0.20)=80','Returning to 80 takes a different percentage because the base changed.']],
 ProfitLossPercent:['Measure against cost',rows,
  ['\\dfrac{|S-C|}{C}\\times100\\%','Compare selling price S with cost C.'],
  ['80(1+0.25)=100','A 25% profit adds a quarter of the cost.'],
  ['80(1-0.25)=60','A 25% loss removes a quarter of the same cost.']],
 DiscountPercent:['Discount',[[0,0,100,53],[0,0,100,53],[0,52,100,48]],
  ['\\text{Discount}=M-S','Subtract selling price from marked price.'],
  ['\\dfrac{120-90}{120}\\times100\\%=25\\%','For a discount, the denominator is the marked price.'],
  ['S=120(1-0.25)=90','The customer pays the remaining 75%.']],
 IncreaseAtConstantRate:['Repeated growth',null,
  ['P=100,\\quad r=10\\%','Begin with 100. Each increase is one tenth of the current amount.'],
  ['100(1+0.1)=110','The first increase adds 10.'],
  ['110(1+0.1)=121','The second increase adds 11 because the base has changed.'],
  ['121(1+0.1)=133.1','The third increase adds 12.1.'],
  ['A=P(1+r)^n','Each period contributes one more copy of the same multiplier.']]
};
function growth(i,f){
 const values=[100,110,121,133.1];
 return '<svg viewBox="0 0 430 300" class="s2s-viz">'+values.map((v,j)=>{
  const t=Math.min(1,Math.max(0,2*(i+f-j))),base=values[Math.max(0,j-1)]*2;
  return '<g transform="translate(30 '+(35+j*72)+')" opacity="'+t+'"><rect width="'+base+'" height="36" rx="5" fill="#d0e8fd"/><rect x="'+base+'" width="'+(v*2-base)*t+'" height="36" fill="#17a181"/><text x="'+(2*v+12)+'" y="26" fill="#173759" font-size="24">'+v+'</text></g>';
 }).join('')+'</svg>';
}
export function panelScene(name,poster){
 const coins=({TreeDiagram:'tree',TreeVsTable:'table'})[name];
 const data=coins?[coins==='tree'?'Tree diagram':'Tree and table',null,...decks[coins].map(([label,m,c])=>[m,c])]:topics[name];
 if(!data)return;
 const [title,areas,...steps]=data;
 return {title,id:'concept-'+name,note:'',eq:steps.map(t=>t[0]),describe:i=>steps[i][1],duration:()=>5850,
  paint(i,f){
   if(coins)return coinBoard(coins,i,f);
   if(!areas)return growth(i,f);
   const t=Math.min(1,f*1.65),p=t*t*(3-2*t);
   const [x,y,w,h]=areas[i].map((a,j)=>a*p+(areas[i-1]||[0,0,100,100])[j]*(1-p));
   return '<div class="concept-art"><img alt="'+title+'" src="'+poster+'"><span style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%"></span></div>';
  }};
}
export function teachPanel(item,dir){
 const scene=panelScene(item.scene?.split(':').pop(),dir+item.poster);
 if(!scene)return false;
 openS2Film(scene.id,scene.title,{makeScene:()=>scene});return true;
}
