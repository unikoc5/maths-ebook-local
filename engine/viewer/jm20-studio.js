// JM20. Points in a 480 × 320 teaching canvas. Chains are named in workbook order.
// A leading number reveals an auxiliary line or a computed measurement at that step.
const pages = {};
function page(id, points, outline, labels, corners, frames, tasks, equations, title) {
  const pts = {};
  for(const pair of points.split(" ")) {
    const [x,y]=pair.slice(1).split(",").map(Number);
    pts[pair[0]]=[x,y];
  }
  const timelines=str=>str.split(" ").filter(Boolean).map(entry=>{
    const [head,body]=entry.split(":");
    return body===undefined?[0,head]:[+head,body];
  });
  pages["20"+id]={id,pts,outline:timelines(outline),labels:timelines(labels),corners:timelines(corners),
    frames:frames.map(row=>row.split("|")),tasks:tasks.map(row=>row.split("|")),equations,title};
}
const tex=String.raw;
// The diagonal has two different roles. Construct the two areas independently.
page("B1","P184,39 Q73,122 R184,270 S427,270","PQRSP PR",
 "PQ=12 QR=16 PS=29 3:PR=20 6:RS=21","PQR PRS",[
 "PQR PQ QR|Start at the right angle at Q. PQ and QR are the two legs.",
 "PQ QR PR|Add the squares of the legs to get the square on PR.",
 "PR|PR is the hypotenuse on the left. Carry its length into the right triangle.",
 "PRS PS|The hypotenuse is now PS. PR is a leg, so subtract its square.",
 "PS PR RS|Subtract 400 from 841 before taking the square root.",
 "RS|The other leg is 21 cm. We now know both perpendicular pairs.",
 "PQR|Use the two sides meeting at Q for the first area.",
 "PRS|Use the two sides meeting at R for the second area.",
 "PQR PRS|The triangles share an edge but no area. Add the two pieces."
],[
 "0|PR|PQ PR PS QR RS|Which side belongs to both triangles?|Look for the edge inside the quadrilateral.",
 "1|PQ QR|PQ QR PR PS|Select the two legs that determine PR.|They meet at the right-angle mark at Q.",
 "3|20|28;20;400|Find the length of PR to carry into the second triangle.|The two squares add up to 400. A length is the positive square root.",
 "4|PS|PR PS RS|PR is now a leg. Select the hypotenuse of the triangle on the right.|Look opposite the right angle at R.",
 "6|29^2-20^2|29^2+20^2;29^2-20^2;29-20|Build the square of the missing base RS.|Subtract the known leg squared from the hypotenuse squared.",
 "7|PQR|PQR PRS|Select the region whose area uses 12 and 16.|Look for the perpendicular pair 12 and 16.",
 "8|PR RS|PS RS PR PQ|Choose the perpendicular base and height of the other region.|Use the corner at R, not the sloping edge.",
 "9|96+210|210-96;96+210;20\\times21|Join the two regions. Which calculation gives the whole area?|The interiors do not overlap."
],["PR^2=PQ^2+QR^2","PR^2=12^2+16^2=400","PR=20","RS^2=PS^2-PR^2","RS^2=29^2-20^2=441","RS=21",
 `A_{PQR}=@1/2@(12)(16)=96`,`A_{PRS}=@1/2@(20)(21)=210`,`A_{PQRS}=96+210=306\\,\\mathrm{cm}^2`],"Two triangles, one shared side");

page("B4","A63,49 B63,269 C371,269 D261,159 E371,49","ABCDEA 1:-CE","AB=10 AE=14 BC=14 CD=x DE=x 1:CE=10","ABC BAE CDE",[
 "CE AB|Close the missing corner. The new side CE has the same length as AB.",
 "CDE CD DE|The missing triangle is right-isosceles. Its legs both have length x.",
 "CD DE|We only need the square of the leg for the area.",
 "ABCE CDE|Start with the rectangle. The gold triangle is the cut-out.",
 "ABCDE|Remove the 25 square centimetres of the notch."
],[
 "1|CE|AC CE BD|Which segment restores the rectangle?|Bridge the two tips of the notch.",
 "2|CD DE|CD DE CE BC|Select the equal legs of the notch.|They meet at D.",
 "3|50|100;50;25|Find the square of one leg.|Two equal squares add up to 100.",
 "5|140-25|140-50;140+25;140-25|Remove the missing piece.|A right triangle occupies half the square built on one of its equal legs."
]);

page("B8","A77,42 B77,282 C337,282 D337,102 E217,102 F217,222 G317,222 H317,142 X317,42",
 "ABCDEFGH 1:-AX 2:-XH 3:AH","AB=12 BC=13 CD=9 DE=6 EF=6 FG=5 GH=4 1:AX=12 2:XH=5 4:AH=13","3:AXH",[
 "BC DE FG AX|Follow the horizontal moves. Right 13, left 6, right 5.",
 "AB CD EF GH XH|Follow the vertical moves. Down 12, up 9, down 6, up 4.",
 "AXH AH|Join A to H. The displacement is the hypotenuse, not the route length.",
 "AH|The 5 and 12 unit components give a straight distance of 13."
],[
 "1|BC DE FG|AB BC CD DE EF FG GH|Collect all horizontal stretches of the path.|Include the stretch that goes back to the left.",
 "2|12-9+6-4|12+9+6+4;12-9+6-4;12-9-6+4|Count down as positive. What vertical distance remains?|Read the path from A to H.",
 "3|AH|AX XH AH|Connect the endpoints directly.|The short route has no turns.",
 "4|13|17;13;7|How long is the direct route?|Square the net distances before adding."
]);
page("B9","P92,35 Q92,271 R328,271 S328,35 U328,210.7 T409,271",
 "PQRSP RT PUT","RT=21 UT=29 PQ=x 1:RU=20 2:SU=x−20","URT PQT",[
 "RUT RU|Zoom in on the short extension. TU is the hypotenuse of triangle RUT.",
 "PSU URT|PS and RT are parallel. Compare the run and rise in these similar triangles.",
 "PS SU|The square has side x, so SU is x minus 20.",
 "PQ|The two ratios fix the side of the square at 420 cm.",
 "PU UT PS RT|Scale the sloping side by the same factor as the horizontal sides.",
 "PU|PU is twenty copies of UT. The small triangle is shown enlarged."
],[
 "1|RU|RU RT UT|Which part of the right side can be found from 29 and 21?|Locate the other leg at R.",
 "2|PS RT|PS SU RT UT|Select the corresponding horizontal sides in the two triangles.|One is on the square and one extends the base.",
 "4|21x-420|21x-20;21x+420;21x-420|Clear the denominators. Which expression equals 20x?|Multiply the whole difference x minus 20 by 21.",
 "5|20|21;20;29|How many times longer is PS than RT?|Divide the square side by 21.",
 "6|PU|PT PU UT|Select only the part of the sloping line inside the square.|Stop where the slope meets the right side."
]);
page("B11","A60,67 B60,247 C150,247 D420,247 E132,103",
 "ABCA CDEA 7:-CE","BC=10.5 BD=42 3:AB=21 4:CD=31.5","ABC 7:CED",[
 "ABC DBA|The right angles at B and the given equal angles give AA similarity.",
 "AB BD BC|AB corresponds to BD, and BC corresponds to AB.",
 "AB|AB is the geometric mean of 42 and 10.5.",
 "CD|Remove BC from BD. The remaining base is CD.",
 "ACD AB|AB is the perpendicular height to the extended base CD.",
 "ABD AD|Find AD using the two perpendicular legs AB and BD.",
 "ACD CE|Drop CE onto AD. The same area now gives the shortest distance.",
 "CE|The distance exceeds 14 cm, so the claim is false."
],[
 "1|ABC DBA|ABC ACD DBA|Find the two triangles that have a right angle at B.|One triangle lies inside the other.",
 "3|AB|AC AB CD|Which segment appears on both sides of the similarity ratio?|It is a short side of the larger triangle.",
 "4|CD|BD CD BC|Choose the part of the base under triangle ACD.|Exclude the first 10.5 cm.",
 "5|AB|AC AB AD|Which segment measures the perpendicular height above CD?|Extend CD to B.",
 "6|AD|AD AB AC|Switch bases. Choose the new base for the shortest distance from C.|The line must contain E.",
 "7|CE|CE AC CD|Construct the shortest path from C to AD.|The path must be perpendicular to AD.",
 "8|>14|<14;=14;>14|Is Kelvin’s claim correct? Compare CE with 14 cm.|Divide twice the area by the exact length of AD."
],[`\\triangle ABC\\sim\\triangle DBA\\; (\\mathrm{AA})`,"@AB/42@=@10.5/AB@","AB^2=441\\Rightarrow AB=21","CD=42-10.5=31.5","A_{ACD}=@1/2@(31.5)(21)=330.75","AD=\\sqrt{21^2+42^2}=\\sqrt{2205}","CE=@2A_{ACD}/AD@=@661.5/\\sqrt{2205}@","CE\\approx14.09>14"]);
page("B12","P95,29 Q95,289 R303,289 S173,29 T95,133 U199,81",
 "PQRUSP TS TR 7:-TU","PS=12 PT=16 QT=24 2:QR=32 3:ST=20 4:RT=40","SPQ TQR RTS 7:TUS",[
 "PST QTR|Match the right angles at P and Q. The remaining acute angles match too.",
 "PT QR PS QT|PS corresponds to QT. The second triangle is twice as large in length.",
 "PST ST|Find ST in the upper triangle.",
 "QTR RT|Find RT in the lower triangle.",
 "RST|ST and RT meet at a right angle. Use both as the legs of the middle triangle.",
 "RS|Find the hypotenuse of the middle triangle to use as the new base.",
 "TU|From T draw the perpendicular to RS. The area remains 400.",
 "TU|The exact height is below 18 cm. The claim is true."
],[
 "1|PST QTR|PST QTR RST|Pick the two outer triangles for the similarity proof.|Find the right angles at P and Q.",
 "2|QR|QR QT RT|Which segment corresponds to PT in the larger triangle?|Match PS with QT first.",
 "4|ST RT|PS ST RS RT|Build the middle triangle from its perpendicular legs.|Both selected segments must touch T.",
 "5|RST|RST PST QTR|Choose the region with area 400 square centimetres.|Use the two legs you just found.",
 "7|TU|TS TR TU|Choose the shortest distance to RS.|Drop a perpendicular from T.",
 "8|<18|>18;=18;<18|Compare the height with 18 cm.|Divide twice the area by the exact length of RS."
],[`\\triangle PST\\sim\\triangle QTR\\;(\\mathrm{AA})`,"@24/12@=@QR/16@\\Rightarrow QR=32","ST=\\sqrt{12^2+16^2}=20","RT=\\sqrt{24^2+32^2}=40","A_{RST}=@1/2@(20)(40)=400","RS=\\sqrt{20^2+40^2}=\\sqrt{2000}","TU=@2A_{RST}/RS@=@800/\\sqrt{2000}@","TU\\approx17.9<18"]);
page("B13","D45,236 A290,236 B380,136 C135,136 E380,236","DABCD DB -AE -BE",
 "BC=9.8 AB=5.4 DB=14 AE=x BE=h","AEB",[
 "AEB|Use the small triangle. The horizontal gap is x.",
 "DEB|Use the larger triangle. Its horizontal leg includes the whole 9.8 cm base.",
 "BE|Subtract the first equation from the second. Both contain the same height squared.",
 "AE|Move the constant to the other side.",
 "AE|Divide by 19.6. Keep the exact fraction for the next step.",
 "AEB BE|Return to the smaller triangle to recover the height."
],[
 "1|AE BE|AE BE AB|Choose the perpendicular legs under the sloping side AB.|Look for the right angle at E.",
 "2|9.8+x|9.8-x;9.8+x;14+x|Build the entire horizontal run from D to E.|DA equals BC.",
 "3|BE|DE BE AE|Which shared leg disappears when the two squared equations are subtracted?|Find the vertical side common to both triangles.",
 "5|@70.8/19.6@|@19.6/70.8@;@70.8/19.6@;@96.04/19.6@|Solve for the horizontal gap x.|Divide by the coefficient of x.",
 "6|AB|DB AE AB|Which hypotenuse pairs with x to recover h directly?|Return to the smaller right triangle."
]);

// The numbered cues below are tied to the corresponding line of maths.
// A selection may be a side, a region, or several pieces in any order.
function sketch(id,points,edges,labels,corners,cues,puzzles){
 const frames=[],tasks=[];
 for(const cue of cues.split("/")){
   const [n,focus,prompt,choices,hint]=cue.split("|");
   while(frames.length<+n)frames.push(focus+"|"+hint);
   if(prompt){
     const [answer,...rest]=choices.split(",");
     tasks.push([n,answer,rest.join(" "),prompt,hint].join("|"));
   }
 }
 page(id,points,edges,labels,corners,frames,tasks);
}
sketch("A13","A75,197 B171,253 C305,23","ABCA","AB=10 AC=26 BC=h","ABC",
"1|AC|Find the hypotenuse.|AC,AB,BC,AC|The longest side lies opposite the square mark./4|BC|Choose the unknown leg.|BC,AC,BC,AB|Remove the square of 10 from the square of 26.");
sketch("A14","A70,261 B350,261 C350,51","ABCA","AB=20 BC=15 AC=x","ABC",
"2|AB BC|Choose the perpendicular sides.|AB BC,BC,AC,AB|Add the squares of the base and height./3|AC|Which side is the square root of the sum?|AC,AB,BC,AC|The diagonal is opposite the right angle.");
sketch("A15","A55,185 B190,50 C370,230","ABCA","AB=3x BC=24 AC=5x","ABC",
"1|AC|Which expression belongs on the right of the theorem?|AC,AB,AC,BC|The hypotenuse measures 5x./3|AC AB|Which two sides contain x?|AC AB,AB,BC,AC|Square each entire product before collecting terms./5|BC|||The remaining square is 576. Take the positive value of x.");
sketch("A19","Q43,186 P151,42 R343,186 S320,265","QPRSQ QR","QP=15 PR=q QR=p QS=24 RS=7 2:QR=25 4:PR=20","QPR QSR",
"1|QSR|Start in the triangle with two known lengths.|QSR,QPR,QSR|Use 24 and 7 below the diagonal./2|QR|Transfer the common hypotenuse.|QR,QP,PR,QR|Both right angles face the same side p./4|QPR PR|Which side remains unknown above it?|PR,QR,PR,QP|Subtract the square of 15 from the square of p.");
sketch("A21","B50,235 C220,235 A220,65 D428,235","BDAB AC","AB=10 BC=x AC=x AD=y CD=√75","ACB",
"1|AC BC|Which legs have equal length?|AC BC,AC,BC,CD,AB|The left triangle has two equal legs./3|AC|Which length carries over to the right?|AC,AB,AC,CD|Keep its exact square of 50./5|ACD AD|Choose the side y.|AD,AC,AD,CD|Use 50 and 75 before rounding.");
sketch("A28","A91,51 D91,172 B91,249 C355,249","ABCA DC","AC=30 DC=25 DB=7 2:BC=24 4:AB=18 5:AD=11","ABC",
"2|DBC BC|Which triangle gives the horizontal base first?|DBC,ABC,DBC|Use the 7 cm vertical leg and 25 cm slope./4|ABC AB|Choose the entire vertical side.|AB,AD,AB,DB|Use the shared 24 cm base and the 30 cm slope./5|AD|Keep only the part above D.|AD,AB,DB,AD|Remove 7 cm from the full height.");
sketch("A30","S146,268 T238,268 U330,268 R238,25","SURS RT","RS=4 RU=4 SU=2√2 RT=g 1:ST=√2","3:RTS",
"1|ST TU|Select the equal halves of the base.|ST TU,ST,RT,TU|T is the midpoint of SU./3|RST RUT|Choose the side common to the congruent halves.|RT,ST,RT,RU|The two equal angles at T form a straight angle./5|RST RT|Choose the height g.|RT,RS,ST,RT|Subtract the square of half the base from 16.");
sketch("A31","A240,33 B115,268 C365,268 M240,268","ABCA 1:-AM","AB=34 AC=34 BC=32 1:BM=16 3:AM=30","1:AMB",
"1|AM BM|Draw the altitude that halves BC.|AM,AM,AC,AB|The two equal slopes put the apex above the midpoint./3|ABM AM|Choose the two lengths used to find the height.|AB BM,BM,AM,AB,BC|Use 16 in one half of the triangle./4|ABC|Which base gives the area of the full triangle?|BC,BC,BM,MC|Return to the full width of 32.");
sketch("A33","B78,32 C78,278 A406,278","BCAB","BC=17 CA=x AB=5x÷4","BCA",
"1|AB|Which side is five quarters of AC?|AB,BC,AB,AC|The sloping side is the longest./3|AB CA|Select both lengths that depend on x.|AB CA,CA,BC,AB|Subtract the square of x from the square of five quarters of x./5|CA|||The positive root gives AC. Round only at the end.");
sketch("A36","Q47,258 T175,258 R415,258 S415,18 P175,18","QRSPQ -PT","PQ=17 PS=15 SR=15 1:PT=15 3:QT=8 4:TR=15","PSR SRT PTQ",
"1|PTSR|Find the inner rectangle.|PTSR,PTSR,QTP|PT and RS are opposite sides./3|QTP QT|Choose the short base under the slope.|QT,PT,QT,TR|Use the 17 cm hypotenuse and the 15 cm height./5|QT TR|Assemble the bottom edge from two segments.|QT TR,QT,PS,TR,PT|Add the short base to the width of the rectangle.");
sketch("A38","P53,85 Q53,175 R173,175 S453,175","PQSP PR","PQ=9 PR=15 PS=41 2:QR=12 4:QS=40 5:RS=28","PQR",
"2|PQR QR|Choose the shorter horizontal run.|QR,QR,QS,RS|Use hypotenuse 15 and height 9./4|PQS QS|Which run reaches S from Q?|QS,QR,RS,QS|Use the same height with hypotenuse 41./5|RS|Remove the overlap. Which base remains?|RS,QS,RS,QR|Subtract QR from QS./6|PRS PQ|Choose the external height of the shaded triangle.|PQ,PQ,PR,PS|The perpendicular foot lies outside RS.");
sketch("A41","E64,268 F184,268 G424,268 D64,148 C184,148 B184,28 A424,28","EFBAGE EDCF DG EA","EF=6 FG=12 DE=6 AG=12 1:EG=18","DEF EGA",
"1|EF FG|Join the two square bases.|EF FG,EF,FG,DE,AG|The total width is 18 cm./3|DEG DG|Which diagonal uses the 6 cm height?|DG,DG,EA|Use the short square on the left./5|EGA EA|Which diagonal uses the 12 cm height?|EA,DG,EA|The base stays the same while the height doubles.");
sketch("A44","P54,87 S294,87 R414,87 Q234,191","PRQP QS","PR=9 PQ=√27 QS=y 1:SR=y 2:PS=9−y","PQS",
"1|SR SQ|Which sides face equal angles in triangle SQR?|SR SQ,SR,SQ,QR,PS|The base angles at R and Q are equal./2|PS|Which segment is 9 minus y?|PS,PR,PS,SR|Subtract SR from the entire top edge./4|PQS|Choose the hypotenuse of the left triangle.|PS,PQ,PS,QS|The right angle is at Q. Square the full difference./6|QS|||Cancel the common squared terms and solve for y.");
sketch("A46","R75,284 S195,284 Q405,284 P405,28 T279,182","RQPR SP 5:-QT","PR=73 PQ=48 RS=20 1:QR=55 2:SQ=35","PQR 5:QTS",
"1|PQR QR|Which side is the entire horizontal run?|QR,QR,QS,RS|Find QR with 73 and 48./3|PQS QS|Choose the remaining base after subtracting 20.|QS,RS,QS,QR|Compute the area using base QS and height PQ./4|PS|Select the new base opposite Q.|PS,PS,QS,PQ|Use both legs of triangle PQS to find PS./6|QT|Construct the height for this new base.|QT,PQ,QT,QS|Keep the area fixed while switching bases.");
sketch("A47","S50,222 Q202,222 P430,222 R50,136","SPRS RQ","PQ=24 PR=41 2:PS=40 3:QS=16 4:RS=9","PSR",
"2|PQ PS|Select the bases in the given area ratio.|PQ PS,PQ,PS,RS,RQ|The triangles share the same height, so compare their bases./3|QS|Which part of the full base remains?|QS,PS,PQ,QS|Subtract 24 from 40./4|RSP RS|Which leg is perpendicular to the base?|RS,RS,RQ,RP|Use hypotenuse 41 in the large triangle./5|QRS|||Half the product of 16 and 9 gives the smaller area.");
sketch("C1","B139,51 C90,250 A330,250","ABCA","AB=8 BC=6 CA=7","",
"2|BC CA|Which two shorter sides must be squared first?|BC CA,BC,CA,AB|Do not judge the angle by eye. Add the two smaller squares./3|AB|Select the longest side to test.|AB,CA,AB,BC|Compare its square with 85./5|ABC|||The two quantities differ. The triangle has no right angle.");
sketch("C2","E67,53 F253,239 D360,132","EFDE","EF=√48 FD=4 DE=8","4:EFD",
"2|EF FD|Choose the two shorter lengths.|EF FD,EF,FD,DE|Squaring the radical leaves 48./3|DE|Choose the side whose square is 64.|DE,EF,DE,FD|Compare the longest square with the sum./4|EFD|||Equality proves the angle opposite DE is a right angle.");
sketch("C4","P60,141 Q172,253 R382,43","PQRP","PQ=8x QR=15x RP=17x","4:PQR",
"2|PQ QR|Select the shorter sides with variable lengths.|PQ QR,PQ,PR,QR|Square each coefficient and keep the common factor x squared./4|PR|Which side is opposite the right angle you can now prove?|PR,PQ,QR,PR|The largest square equals the sum of the smaller squares./5|PQR|||Use the two perpendicular sides for the area.");
sketch("C6","A164,69 B68,197 C164,197 D404,69","ABCDA AC","AB=20 BC=12 AD=30 CD=34 2:AC=16","CAD 5:ACB",
"2|ACD AC|Which triangle has the given right angle?|ACD,ABC,ACD|Subtract the square of 30 from the square of 34./3|AC BC|Select the legs you want to test in ABC.|AC BC,AB,AC,BC,AD|Carry AC into the left triangle./5|ABC AB|Which side must face the new right angle?|AB,AB,AC,BC|The sum of the squares equals the square of 20.");
sketch("C8","A80,37 B80,277 C208,277 D400,277","ABDA AC","AB=30 BC=16 AC=34 AD=50 CD=x 4:BD=40","2:ABC",
"2|ABC|Choose the triangle whose three sides are known.|ABC,ABC,ACD,ABD|Prove the right angle at B before using it in the larger triangle./4|ABD BD|Find the base of the larger triangle.|BD,BC,BD,CD|The straight base extends through C./5|CD|Select the unknown remainder.|CD,CD,BC,BD|Remove the known 16 from the entire base.");
sketch("C10","P307,38 Q76,258 S307,258 R357,258","PQRP PS","PQ=58 QS=42 PS=40 PR=41 3:SR=9","2:PSQ",
"2|PQS|Which triangle fixes the right angle at S?|PQS,PQS,PRS|All three lengths on the left are given./3|PSR SR|Which segment is the missing part of the base?|SR,SR,QS,PS|Use 41 as the hypotenuse and 40 as a leg./4|QS SR|Combine the two collinear segments.|QS SR,QS,SR,PS|Q, S and R are on a straight line./5|PQR PS|||The whole triangle has height 40.");
sketch("C12","B162,30 C162,285 A298,285","ABCA","AB=17u BC=15u CA=8u","4:BCA",
"2|AB BC CA|Select the three lengths that add to the perimeter.|AB BC CA,AB,BC,CA|There are 40 parts in all./4|AB|Which side faces the right angle?|AB,AB,BC,CA|Test the three coefficients before substituting 20./6|BC CA|Select the perpendicular sides for the area.|BC CA,AB,CA,BC|Each part is half a centimetre.");
sketch("C15","A162,30 B162,270 C198,222 D262,270","ABCDA 1:-BD","AB=12 AD=13 BC=3 CD=4 2:BD=5","BCD 4:ABD",
"2|BCD BD|Close the notch to make the small right triangle.|BD,AC,BD,CD|Use 3 and 4 to obtain the missing side./4|ABD|Which triangle now has sides 5, 12 and 13?|ABD,BCD,ABD|The converse proves a right angle at B./5|ABD BCD|Which region must be removed from the larger triangle?|BCD,ABD,BCD|Subtract the small notch from the outer triangle./6|ABCD|||The remaining four-sided region has area 24.");
sketch("C17","Q47,259 R417,259 P417,41 S174,184 T218,259","QRPQ ST","PQ=65 PR=33 QR=56 ST=13.2 4:QS=22.4","3:PRQ 3:TSQ",
"1|PRQ TSQ|Which two regions share the angle at Q?|PRQ TSQ,PRQ,TSQ,PST|The two marked angles give a second match./3|PRQ|Which triangle can you test with 33, 56 and 65?|PRQ,PRQ,TSQ|The right angle transfers from R to S./4|QS QR|Choose the two sides corresponding to each other beside Q.|QS QR,QS,QR,ST,PR|ST corresponds to PR, so QS corresponds to QR./5|QST|||Use the two short perpendicular sides for the area.");
sketch("C18","A90,269 B155,269 C90,139 D350,9 E194,217","ABCDB AC 8:-CE","AB=9 AC=40 BC=41","BCD 2:BAC 8:CEB",
"2|ABC|Which triangle has three given lengths?|ABC,ABC,CBD|Verify the 9, 40, 41 triple first./4|ABC CBD|Select the hypotenuse of the larger triangle.|BD,BD,CB,CD|Match A with C, B with B, and C with D./5|AC CD|Which two sides correspond in the scale factor?|AC CD,AC,CD,AB,BD|The scale factor from small to large is 41 divided by 9./7|CBD|Which side is the new base for the last part?|BD,CD,BD,CB|Find the larger area and the length BD./8|CE|Drop the shortest segment from C to BD.|CE,CE,BC,CD|Use twice the area divided by BD.");
sketch("C20","C53,250 E164,250 D414,250 B164,83","CBDC BE","BC=12 BD=18 CD=6√13","BEC 2:DBC",
"2|BC BD|Select the two sides whose squares you add.|BC BD,BC,BD,CD|Test the outer triangle before comparing its parts./4|BCE DBE|Which two smaller triangles are similar?|BCE DBE,BCE,DBE,BCD|Both have a right angle at E and another matching angle./5|BC BD|Which pair of hypotenuses gives the length ratio?|BC BD,BC,BD,BE|Reduce 12 to 18 to obtain 2 to 3./6|BCE DBE|||Square the length ratio to get the area ratio.");
sketch("D1","A267,277 B267,42 C209,42","ABC 1:-AC","AB=9.4 BC=2.3 AC=d","ABC",
"1|AB BC|Recreate the north and west legs of the yacht’s journey.|AB BC,AB,BC,AC|North and west form a right angle./4|AC|Choose the direct distance back to the start.|AC,AB,AC,BC|Square the displacements, add, then take the square root.");
sketch("D2","A240,43 B66,159 D240,159 C414,159","ABCA -AD","BC=36 AD=12 1:BD=18","ADB",
"1|BD|Select half of the hanger base.|BD,BC,AD,BD|The altitude bisects the base./3|ABD AB|Which wire is the hypotenuse on the left?|AB,AB,AD,BD|Find one slope, then use symmetry./5|AB AC BC|Trace only the wire needed for the hanger.|AB AC BC,AB,AC,AD,BC|The altitude is a measurement, not a wire.");
sketch("D7","A117,53 B54,100 C117,184 D429,184","ABCDA 1:-AC","AB=3 BC=4 CD=12 AD=13 1:AC=5","ABC 3:ACD",
"1|ABC AC|Which diagonal splits the flowerbed?|AC,AC,BD,AD|Join the endpoints of the 3 m and 4 m path./3|ACD AD|Which side faces the new right angle?|AD,AC,AD,CD|Check the 5, 12, 13 triangle./5|ABC ACD|Select both plots that make the flowerbed.|ABC ACD,ABC,ACD,ABD|Add their separate areas.");
sketch("D8","O300,173 A263,72 B98,247 N300,26 W57,173 S300,293","AOB -NOS -WO 2:AB","OA=y OB=2y AB=70","2:AOB",
"2|OA OB|Select the two paths driven from O.|OA OB,OA,OB,AB|The two angles at the west ray are complementary./4|AB|Select the measured gap after one hour.|AB,OA,OB,AB|Use the 70 km gap as the hypotenuse./6|OB|Which driver travels twice as far?|OB,OA,OB|Double the positive root for the speed of B.");
sketch("D9","P240,49 Q53,166 R240,166 S427,166 T240,270","QPS -PRT -QS","PS=17 RT=8 1:PR=9","PRS",
"1|PT RT|Which lengths give the height above the chord by subtraction?|PT RT,PT,RT,RS|The string is 17 cm long at its lowest position too./3|PRS RS|Which half of the horizontal distance can you solve first?|RS,PS,RS,PR|Use the fixed string length and the height 9./4|QR RS|Join both halves of the swing.|QR RS,QR,RS,RT|The vertical line bisects the chord.");
sketch("D12","Q96,281 P96,225 R336,45 S336,101 T336,225","QPRS -QS 1:-PT 1:-ST","PQ=x RS=x PT=6 1:TR=4.5 3:PR=7.5","1:PTR",
"1|PQ RS|Select the equal pole heights that cancel.|PQ RS,PQ,PR,RS,PT|The difference in elevation stays 6 minus 1.5 km./3|PRT PR|Select the taut cable.|PR,PT,PR,QS|The cable spans the 6 km run and the 4.5 km rise./5|PR|Which length should you divide by the cable car speed?|PR,PR,PT,RT|Compare the resulting time with 30 minutes.");
sketch("D14","B56,246 C425,246 A138,93 H138,246","ABCA 3:-AH","AB=51.2 AC=96 BC=108.8 4:AH=45.2","2:BAC 3:AHC",
"2|AB AC|Which two roof edges meet at the top of the museum?|AB AC,AB,BC,AC|Compare the two squares with the square of the ground span./3|BC|Switch the base to the ground.|BC,AB,BC,AC|Keep the same triangular area./4|AH|Measure the vertical height above ground.|AH,AH,AB,AC|Divide twice the area by the full ground span.");
sketch("D16","P53,246 S188,246 R413,246 Q188,66","PQRP QS","PS=9k PR=24k 2:PQ=15k 3:QS=12k","QSP",
"2|PQ SR|Select the two equal sections.|PQ SR,PQ,SR,PS,QR|The remainder of the 24 parts after removing 9 equals PQ./3|PSQ QS|Which segment measures the height of the roof?|QS,QS,PQ,QR|Use the left triangle to get 12 parts./5|PR QS|Select the full base and its perpendicular height.|PR QS,PR,PS,QS,QR|Use the given area to determine k./7|QSR QR|Find the missing slope.|QR,PQ,QR,SR|Use the triangle on the right./8|PR|||Test the longest side to decide whether the roof is right-angled.");
sketch("D17","A110,39 D350,39 B230,39 E110,129 C374,231 F110,279 G350,279 H350,249","ADH -EFG EH EB EA BC HC","AD=16 AB=8 AE=x EF=16−x","EAB",
"1|EF EB|Which two lengths coincide after folding the bottom-left corner F to B?|EF EB,EF,EB,EA,AB|The fold preserves distance to E. B is the midpoint of AD./2|AEB EB|Select the hypotenuse of the folded triangle.|EB,AE,AB,EB|Its length is 16 minus x./4|AE|Which vertical length is x?|AE,AE,EF,EB|Cancel the two squared x terms./5|ABE|||Half the product of 8 and 6 gives the area.");
sketch("D20","A46,244 C240,244 D240,50 E46,50 B434,50 F434,244","ACDEACFBD 2:AB","AC=1 CF=1 FB=1","2:AFB",
"1|AC CF|Unfold the adjacent faces. Select the two edges forming the long side.|AC CF,AC,CF,FB,CD|Two unit squares form a two-by-one rectangle./2|AF FB|Pick the perpendicular sides of the unfolded route.|AF FB,AF,FB,CD,AB|Use the full width and one unit of height./4|AB|Trace the shortest straight route across both faces.|AB,AB,AD,DB|A straight line on the net folds back onto the surface.");

// A few calculations take a separate line for evaluating the square root.
for(const [key,step] of Object.entries({B9:1,A19:4,A47:4,C10:3,C17:4,C18:5,D7:1,D14:2,D16:3})){
  const p=pages["20"+key];
  p.frames.splice(step,0,p.frames[step-1]);
  for(const t of p.tasks)if(+t[0]>=step)t[0]=String(+t[0]+1);
  for(const [i,a] of [p.labels,p.corners,p.outline].entries()){
    for(const t of a)if(t[0]>step||(!i&&t[0]===step)||key==="D14"&&t[0]===2)t[0]++;
  }
}

// Finish the argument after the geometry has been constructed.
for(const [id,task] of Object.entries({
 A15:tex`6|36;6;18|Which positive x makes the two squared lengths balance?|Divide 576 by 16, then take the positive square root.`,
 A33:tex`@68/3@|@17/3@;@68/3@;68|What is the exact length of AC?|Both 16 and 9 are perfect squares. Multiply 17 by four thirds.`,
 A44:tex`3|6;9;3|What value of y keeps both sides equal?|Cancel the squared terms to leave 18 times y equal to 54.`,
 A47:tex`72|72;108;180|What is the area of RSQ in square metres?|Halve the product of QS and RS.`,
 C1:tex`85\ne64|85=64;85\ne64|Which comparison rules out a right angle at C?|Compare the sum for the two shorter sides with the square of AB.`,
 C2:tex`\angle F|\angle D;\angle E;\angle F|Which angle must be a right angle?|Look opposite DE after checking that the squares match.`,
 C4:tex`60x^2|120x^2;60x^2;60x|What area follows from the right angle at Q?|Halve the product of the two legs. Each contains a factor of x.`,
 C10:tex`1020|840;1020;2040|Find the whole area in square centimetres.|Use the entire 51 cm base with the perpendicular height of 40 cm.`,
 C15:tex`24|36;30;24|How much area is left after the notch is removed?|The outer triangle has area 30 and the notch has area 6.`,
 C17:tex`147.84|147.84;295.68;369.6|What is the area of triangle TSQ?|Use the two short sides meeting at S. Halve their product.`,
 C20:tex`@4/9@|@2/3@;@4/9@;@9/4@|Find the area of BCE as a fraction of the area of DBE.|The length scale applies to both base and height.`,
 D16:tex`1336.5>1296|1336.5=1296;1336.5>1296;1336.5<1296|Compare the sum of the two slope squares with the square on PR. Is the peak a right angle?|The ground span squared is 1296. Equality is required for a right angle.`,
 D17:tex`24|24;48;40|Find the area of triangle ABE in square centimetres.|The legs on the two edges of the sheet measure 6 and 8.`
})){
  const p=pages["20"+id];
  p.tasks.push([String(p.frames.length),...task.split("|")]);
}

const navy="#183852",teal="#00786d",blue="#335fbd",amber="#bd5412";
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;
const list=s=>s?s.split(" ").filter(Boolean):[];
const xy=([x,y])=>x+","+y;
const point=(p,k)=>[...k].map(a=>p.pts[a]);
function path(p,k){return "M"+point(p,k).map(xy).join("L")}
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const label=(x,y,t,c=navy,size=18)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="650" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const svg=(inside,desc)=>`<svg class="j20-art" viewBox="0 0 480 320" role="img" aria-label="${desc}">${inside}</svg>`;
const edgeId=k=>[...k].sort().join("");
function corner(p,k) {
  const [a,b,c]=point(p,k);
  function leg([x,y]){
    const r=11/Math.hypot(x-b[0],y-b[1]);
    return [(x-b[0])*r,(y-b[1])*r];
  }
  const u=leg(a),v=leg(c);
  return `<path d="M${b[0]+u[0]},${b[1]+u[1]}l${xy(v)}l${-u[0]},${-u[1]}" fill="none" stroke="${navy}" stroke-width="1.65"/>`;
}
function layout(p){
  const occupied=[],lines=[];
  for(const [,chain] of p.outline){
    const pts=point(p,chain.replace("-",""));
    pts.slice(1).forEach((q,i)=>lines.push([pts[i],q]));
  }
  const positions={};
  function place(key,options,w){
    let best,score=Infinity;
    for(const [x,y,base] of options){
      if(x-w<3||x+w>477||y<14||y>306)continue;
      let cost=base;
      for(const [a,b,h] of occupied){
        const dx=Math.max(0,w+h+4-Math.abs(a-x)),dy=Math.max(0,25-Math.abs(b-y));
        cost+=dx*dy*20;
      }
      for(const [a,b] of Object.values(p.pts))if(Math.abs(a-x)<w+5&&Math.abs(b-y)<16)cost+=2500;
      for(const [[x1,y1],[x2,y2]] of lines){
        const dx=x2-x1,dy=y2-y1;
        const t=Math.min(1,Math.max(0,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));
        const dist=Math.hypot(x-x1-t*dx,y-y1-t*dy);
        const reach=(Math.abs(dx)*12+Math.abs(dy)*w)/Math.hypot(dx,dy);
        cost+=Math.max(0,reach+1-dist)*7;
      }
      if(cost<score){best=[x,y];score=cost}
    }
    positions[key]=best;
    occupied.push([...best,w]);
  }
  const pts=Object.values(p.pts),cx=pts.reduce((s,a)=>s+a[0],0)/pts.length,cy=pts.reduce((s,a)=>s+a[1],0)/pts.length;
  for(const [k,[x,y]] of Object.entries(p.pts)){
    const options=[];
    for(const r of [20,26,32])for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      options.push([x+Math.cos(a)*r,y+Math.sin(a)*r,r-20-6*Math.cos(a-Math.atan2(y-cy,x-cx))]);
    }
    place(k,options,8);
  }
  const sizes={};
  for (const [,entry] of p.labels){
    const [key,val]=entry.split("=");
    sizes[key]=Math.max(sizes[key]||0,6+5.3*val.length);
  }
  for(const [key,w] of Object.entries(sizes)){
    const [[x,y],[a,b]]=point(p,key),l=Math.hypot(x-a,y-b),opts=[];
    for(let r of [19,25,33,42])for(let f of [.5,.4,.6,.3,.7])for(let d of [1,-1]){
      const u=mix(x,a,f)+(b-y)*r*d/l,v=mix(y,b,f)+(x-a)*r*d/l;
      opts.push([u,v,r-19+45*Math.abs(f-.5)-.035*Math.hypot(u-cx,v-cy)]);
    }
    place(key,opts,w);
  }
  // Distinguish a dimension spanning the full base from its partial lengths.
  if(p.id==="B1")positions.PR=[205,143];
  if(p.id==="A30")Object.assign(positions,{SU:[238,305],T:[238,283],ST:[192,283]});
  if(p.id==="A31")Object.assign(positions,{BC:[240,305],M:[240,283],BM:[177,283]});
  if(p.id==="D16")positions.PR=[233,295];
  if(p.id==="D2")positions.BC=[240,206];
  p.positions=positions;
}
function focusShape(p,key,c,t=1,opacity=.16){
  const region=key.length>2;
  return `<path d="${path(p,key)}${region?"Z":""}" stroke-linecap="round" stroke-linejoin="round" stroke="${c}" stroke-width="${region?3:5}" fill="${region?c:"none"}" fill-opacity="${opacity*ease(t)}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-t}" opacity="${ease(t*5)}"/>`;
}
function rig(p,step,f=1,selected=[],options=[],preview="",film=true){
  if(!p.positions)layout(p);
  const pos=p.positions;
  const progress=n=>n>step?0:n===step&&n>0?ease(f*1.65):1;
  const frame=n=>list(p.frames[n-1]?.[0]);
  const current=frame(step),before=frame(step-1);
  let bg="",ink="",text="",hit="";
  const chosen=selected.map(edgeId);
  if(p.id==="D9")bg+='<path d="M53 166 Q240 376 427 166" fill="none" stroke="#91a6b9" stroke-dasharray="5 5" stroke-width="2"/>';
  if(p.id==="D17")bg+='<path d="M110 129 L110 279 L350 279 L350 249 Z" fill="#dce6f1" stroke="#94aabd" stroke-dasharray="5 5"/>';
  if(p.id==="D20"){
    const u=film&&step===1?ease(f*1.3):step?1:0;
    const x=mix(299,434,u),y=mix(5,50,u);
    p.pts.B=[x,y];p.pts.F=[x,194+y];
    pos.B=[x+14,Math.max(16,y-14)];pos.F=[x+14,204+y];
    pos.CF=[(x+240)/2,(y+438)/2+24];
    bg+=`<path d="${path(p,"ACDE")}Z" fill="#c9eee6"/><path d="${path(p,"CFBD")}Z" fill="#dce9ff"/>`;
  }
  if(p.id==="D17"&&step===1){
    const t=ease(f*1.28);
    bg+=`<polygon points="110,129 ${mix(110,230,t)},${mix(279,39,t)} ${mix(350,374,t)},${mix(279,231,t)} 350,249" fill="#e5e2fa" stroke="#6a58aa" stroke-width="2" opacity="${1-.55*t}"/>`;
  }
  if(p.id==="B8"&&step>=1){
    const horizontal=step===1,route=horizontal?["BC","DE","FG"]:["AB","CD","EF","GH"];
    if(step<=2)route.forEach((k,j)=>{
      const [a,b]=point(p,k),t=ease(f*1.7-j*.19);
      const u=horizontal?0:317-a[0],v=horizontal?42-a[1]:0;
      bg+=`<path d="${path(p,k)}" transform="translate(${u*t} ${v*t})" fill="none" stroke="${[teal,amber,teal,amber][j]}" stroke-width="5" opacity="${.78*(1-ease((f-.79)/.21))}"/>`;
    });
  }
  const active=new Set();
  for(const [n,raw] of p.outline){
    const k=raw.replace("-",""),v=progress(n);
    if(!v)continue;
    for(const name of k)active.add(name);
    ink+=`<path d="${path(p,k)}" fill="none" stroke="${raw.startsWith("-")?"#69839d":navy}" opacity="${v}" stroke-width="2.6" stroke-linejoin="round" ${raw.startsWith("-")?'stroke-dasharray="6 5"':""}/>`;
  }
  if(step){
    const u=ease(f*2.1);
    if(film&&u<1)before.forEach((k,i)=>{if(!current.includes(k))ink+=`<g opacity="${1-u}">${focusShape(p,k,[teal,blue,amber][i%3])}</g>`});
    current.forEach((k,i)=>{
      const c=p.id==="B1"&&k==="PRS"?blue:i===1&&["B4","C15"].includes(p.id)?amber:[teal,blue,amber][i%3];
      ink+=focusShape(p,k,c,before.includes(k)?1:ease((f-.09*i)*1.5));
    });
  }
  for(const [n,k] of p.corners)if(progress(n))ink+=`<g opacity="${progress(n)}">${corner(p,k)}</g>`;
  for(const k of selected)ink+=focusShape(p,k,teal);
  if(preview)ink+=focusShape(p,preview,amber);
  for(const k of active){
    const [x,y]=p.pts[k],start=Math.min(...p.outline.filter(a=>a[1].includes(k)).map(a=>a[0]));
    const shown=p.id==="D20"?1:progress(start);
    text+=`<g opacity="${shown}"><circle cx="${x}" cy="${y}" r="3" fill="${navy}"/>${label(...pos[k],k)}</g>`;
  }
  const shown={};
  for(const [n,entry] of p.labels){
    if(n>step)continue;
    const [k,v]=entry.split("=");
    shown[k]=[n,v,shown[k]?.[1]];
  }
  for(const [k,[n,v,old]] of Object.entries(shown)){
    const [x,y]=pos[k],w=12+10.6*v.length;
    const u=progress(n);
    if(old&&u<1)text+=`<g opacity="${1-u}">${box(x-w/2,y-11,w,22,"white")}${label(x,y,old,navy,17)}</g>`;
    const c=chosen.includes(edgeId(k))?teal:n?blue:navy;
    text+=`<g opacity="${u}">${box(x-w/2,y-11,w,22,n?"#e2edff":"#fffefb")}${label(x,y,v,c,17)}</g>`;
  }
  if(p.id==="B1"&&!step&&chosen.includes("PR")){
    const t=ease(f*1.25);
    bg+=focusShape(p,"PQR",teal,t)+focusShape(p,"PRS",blue,t);
  }
  if(p.id==="B11"){
    // BAC and ADB are the given equal acute angles.
    ink+='<path d="M60 97 A30 30 0 0 0 73.42 93.83 M381 247 A39 39 0 0 1 385.12 229.56" stroke="#bd5412" stroke-width="3" fill="none"/>';
  }
  if(p.id==="B4"&&step===5){
    const t=ease(f*1.32);
    ink+=`<g opacity="${1-t}" transform="translate(${102*t} 0)">${focusShape(p,"CDE",amber,1,.32)}</g>`;
  }
  if(p.id==="B1"){
    // Keep each area attached to its triangle. Carry a copy into the total.
    const u=progress(9),total=ease((f-.5)*2);
    for(const [n,x,y,v,c,target] of [[7,125,127,"96",teal,268],[8,267,193,"210",blue,344]]){
      const a=progress(n);
      text+=`<g opacity="${a}" transform="translate(0 ${(1-a)*10})">${box(x-24,y-14,48,28,c,8)}${label(x,y,v,"white",18)}</g>`;
      if(step===9)text+=`<g opacity="${u}">${label(mix(x,target,u),mix(y,45,u),v,c,20)}</g>`;
    }
    if(step===9)text+=`<g opacity="${total}">${label(303,45,"+")}${label(424,45,"= 306 cm²",navy,20)}</g>`;
  }
  if(p.id==="B13"&&step>=2){
    const t=progress(3),reveal=step===3?ease((f-.55)*2.4):step>3?1:0;
    text+=`<g opacity="${progress(2)}">${label(131,56,"h²",teal,25)}${label(174,56,"−",navy,24)}${label(214,56,"h²",blue,25)}
      <path d="M114 72l33 -32M197 72l33 -32" pathLength="2" stroke-dasharray="1" stroke-dashoffset="${1-t}" stroke="${amber}" stroke-width="3" fill="none"/>
      <g opacity="${reveal}">${label(269,56,"= 0",navy,24)}</g></g>`;
  }
  if(p.id==="D8")text+=label(237,135,"70°",blue,16)+label(224,186,"x",teal,16);
  if(p.id==="D12")text+=label(47,279,"1.5 km",blue,15)+label(395,100,"6 km",blue,15);
  // Preview possible constructions before asking for a new auxiliary segment.
  for(const k of options){
    if(k.length!==2)continue;
    if(p.outline.some(([n,a])=>n<=step&&(a.includes(k)||a.includes(k[1]+k[0]))))continue;
    if(["B4","B8","B11","B12","A31","D20"].includes(p.id))
      bg+=`<path d="${path(p,k)}" stroke="#829db0" stroke-width="2.4" stroke-dasharray="6 5" fill="none"/>`;
  }
  // Give the smaller target priority when two regions overlap.
  const extent=k=>{const pts=point(p,k);return Math.max(...pts.flatMap(([x,y])=>pts.map(([a,b])=>Math.hypot(x-a,y-b))))};
  for(const k of [...options].sort((a,b)=>extent(b)-extent(a))){
    if(selected.includes(k))continue;
    const fill=k.length>2;
    hit+=`<path data-edge="${k}" d="${path(p,k)}${fill?"Z":""}" fill="${fill?"transparent":"none"}" stroke="transparent" stroke-width="${fill?4:24}" cursor="pointer"/>`;
  }
  if(p.id==="B9"||p.id==="C18")text+=label(240,307,"Schematic · not to scale","#546f84",14);
  return svg(bg+ink+text+hit,p.id+" · "+(p.frames[step-1]?.[1]||"Choose a part of the diagram"));
}


const cubeSteps=[
  ["(-9)^3=(-9)(-9)(-9)","Multiply the first two negative factors. Their product is positive."],
  ["81(-9)=-729","The last negative factor makes the cube negative."],
  ["729=9\\times9\\times9","Look at the magnitude first. Find three equal factors."],
  ["\\sqrt[3]{729}=9","The cube root gives the repeated factor, not the product of all three."],
  ["\\sqrt[3]{-729}=-9","Restore the negative sign. Check by cubing −9."]
];
const primeSteps=[
  ["729=9\\times9\\times9","Start with the same three equal factors."],
  ["9=3\\times3","Split each 9 into two factors of 3. Each pair keeps its colour."],
  ["729=3\\times3\\times3\\times3\\times3\\times3","There are six factors of 3. Their product has not changed."],
  ["729=3^3\\times3^3","Take one factor from each pair. The three remaining factors form a second cube."],
  ["\\sqrt[3]{729}=3\\times3=9","Each complete group of three contributes one 3 outside the cube root."],
  ["\\sqrt[3]{-729}=-9","Both methods agree. Three negative factors give a negative product."]
];
function cube(prime,step,f){
  const u=(n,delay=0,d=.78)=>step<n?0:step>n?1:ease((f-delay)/d);
  const number=(x,y,s,c=teal,a=1,w=68)=>`<g opacity="${a}" transform="translate(${x},${y})">${box(-w/2,-24,w,48,c,10)}${label(0,0,s,"white",23)}</g>`;
  const factors=(x,y,t)=>`<g opacity="${t}">${label(x,y,"×","#607a8a",21)}</g>`;
  let out="";
  if(!prime&&step<=2){
    const a=u(1,.33,.6),b=u(2,.16,.65);
    out+=label(240,44,"Cube the negative number");
    for(let i=0;i<3;i++)out+=number(110+i*130,106,"−9",i===2?amber:blue,u(1,i*.07,.25));
    out+=factors(175,106,u(1))+factors(305,106,u(1));
    out+=`<g opacity="${a}"><path d="M110 143v12H240v-12M175 155v23" stroke="${blue}" stroke-width="2" fill="none"/></g>`;
    out+=number(175,207,"81",blue,a)+factors(270,207,b)+number(370,207,"−9",amber,b);
    out+=`<g opacity="${b}">${label(240,276,"81 × (−9) = −729",amber,24)}</g>`;
  }else{
    const split=u(prime?1:3,.12,.66);
    const pair=prime?u(2,0,.83):0;
    const rearrange=prime?u(4,0,.85):0;
    const collapse=u(prime?5:4,.04,.75),sign=u(prime?6:5,.12,.52);
    const baseY=prime?122:161;
    out+=number(240,43,"729",navy,1,96);
    const hues=[teal,blue,"#7850b3"];
    for(let i=0;i<3;i++){
      const x=87+153*i;
      out+=`<path d="M240 70 L${mix(240,x,split)} ${mix(70,baseY-29,split)}" fill="none" stroke="${hues[i]}" stroke-width="2.5" opacity="${split*(1-pair)}"/>`;
      out+=number(x,baseY,9,hues[i],split*(1-pair));
      if(i<2)out+=factors(x+76.5,baseY,split*(1-pair));
    }
    if(prime){
      for(let i=0;i<6;i++){
        const j=Math.floor(i/2),side=i%2,x=87+j*153;
        const xx=mix(mix(x,x+(side?33:-33),pair),154+86*j,rearrange);
        const yy=mix(122,114+86*side,rearrange);
        out+=number(mix(xx,240,collapse),yy,3,hues[j],pair*(1-collapse),46);
        if(i<5)out+=factors((i%2?x+76.5:x),122,pair*(1-rearrange));
      }
      const ready=u(4,.62,.34)*(1-collapse);
      for(const y of [114,200]){
        out+=`<g opacity="${ready}"><rect x="117" y="${y-33}" width="246" height="66" rx="12" stroke="${teal}" stroke-width="2.4" fill="none"/>${label(197,y,"×")}${label(283,y,"×")}</g>`;
        out+=number(240,y,3,teal,collapse,54);
      }
      out+=factors(240,157,collapse);
      out+=`<g opacity="${u(3)*(1-rearrange)}">${label(240,211,"6 factors · 2 groups of 3",navy,20)}</g>`;
    }else{
      for(let i=0;i<3;i++)out+=number(mix(87+153*i,240,collapse),mix(baseY,257,collapse),9,teal,collapse*(1-sign));
    }
    out+=number(240,prime?273:257,prime?"3 × 3 = 9":"9",teal,collapse*(1-sign),prime?145:68);
    out+=number(240,prime?273:257,"−9",amber,sign,95);
  }
  if(!prime&&step===3&&f<.4){
    const prev=cube(false,2,1).replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"");
    const a=ease(f/.4);
    out=`<g opacity="${1-a}">${prev}</g><g opacity="${a}">${out}</g>`;
  }
  return svg(out,prime?"Regroup six threes into two cubes":"Find the cube root of negative 729");
}
const cubeLab=[
 ["1","81","-81;81;-18","Combine the first two factors of (−9)³.","Two negative factors give a positive product."],
 ["2","-729","729;-729;-243","Multiply by the remaining −9.","The third factor changes the sign."],
 ["3","9","3;9;27","Split 729 into three equal factors. Which number belongs in every box?","Multiply your choice by itself three times."],
 ["5","-9","-9;9;-27","Choose the single real cube root of −729.","Cubing your answer must give −729."]
];
// Each row describes an input, operation, result, question, alternatives and explanation.
const roots={};
function rootPage(q,story,rows,eq){
  const plan=rows.map(row=>row.split("|"));
  const tasks=plan.map(([, ,answer,prompt,choices,hint],i)=>[String(i+1),answer,choices,prompt,hint]);
  roots["20A"+q]={story,plan,tasks,eq};
}
rootPage(1,"Compare the solutions of x² = 25 with the principal square root of 25.",[
 tex`5|\text{square}|25|What is the square of 5?|10;25;5|Multiply 5 by itself.`,
 tex`-5|\text{square}|25|Now square negative 5. Where does it land?|-25;-10;25|The two negative signs cancel in the product.`,
 tex`x^2=25|\text{solve}|\pm5|Which set contains every solution?|\pm5;5;-5|Both starting numbers landed on 25.`,
 tex`\sqrt{25}|\text{evaluate}|5|What does the radical symbol alone return?|-5;5;\pm5|The principal square root is non-negative.`
]);
rootPage(2,"Compare the square root of 17² with the negative of the square root of 19².",[
 tex`\sqrt{17^2}|\text{root}|17|Evaluate the first radical.|289;17;\pm17|The square and square root give the magnitude of 17.`,
 tex`\sqrt{19^2}|\text{root}|19|Set aside the outside minus. Evaluate the radical.|19;-19;361|The radical covers the square of 19.`,
 tex`19|\text{negate}|-19|Apply the minus that was outside.|19;\pm19;-19|The final sign changes only after the square root is taken.`
]);
rootPage(3,"Find every real solution of x² = 36 and y² = 81.",[
 tex`36|\text{factor}|6\times6|Build 36 from two equal factors.|4\times9;6\times6;3\times12|Only one factor pair has identical entries.`,
 tex`x^2=36|\text{solve}|\pm6|Which values of x work?|\pm6;6;-6|A negative pair also multiplies to 36.`,
 tex`81|\text{factor}|9\times9|Build 81 as a perfect square.|3\times27;1\times81;9\times9|Find two equal factors again.`,
 tex`y^2=81|\text{solve}|\pm9|Give all values of y.|9;\pm9;-9|Both 9 and negative 9 square to 81.`
]);
rootPage(5,"Reverse the cubes of −4 and −11.",[
 tex`-4|\text{cube}|-64|What is the cube of negative 4?|64;-64;-12|The first two factors give 16. The third is negative.`,
 tex`-64|\text{cube root}|-4|Reverse the first arrow.|-4;4;\pm4|A real cube root keeps the negative sign.`,
 tex`-11|\text{cube}|-1331|Multiply three copies of negative 11.|121;1331;-1331|Multiply 121 by negative 11.`,
 tex`-1331|\text{cube root}|-11|Reverse the second cube. Which input survives?|\pm11;-11;11|There is just one real cube root.`
]);
rootPage(9,"Evaluate both square roots to three significant figures.",[
 tex`\sqrt{0.8}|\text{rewrite}|@\sqrt{80}/10@|Write 0.8 as 80 over 100. What is the square root?|@\sqrt{80}/10@;@\sqrt{80}/100@;@80/10@|The square root of 100 is 10.`,
 tex`80|\text{divide by }4|20|Test a perfect square directly. What is left after dividing 80 by 4?|4;16;20|A 2 by 2 block contains four cells. Count the blocks.`,
 tex`80|\text{divide by }16|5|Group four small squares into one larger square. How many 4 by 4 squares fit in 80 cells?|4;5;20|Two factors of 4 give a square factor of 16.`,
 tex`\sqrt{80}|\text{extract}|4\sqrt5|Which factor leaves the radical?|16\sqrt5;4\sqrt5;5\sqrt4|The square root of 16 is 4. The factor of 5 stays inside.`,
 tex`0.894427\ldots|\text{3 s.f.}|0.894|Round the result after dividing by 10.|0.894;0.895;0.89|The fourth significant digit is 4, so keep the 4 in third place.`,
 tex`-\sqrt{25.5}|\text{estimate}|-5.04975\ldots|Which value lies between negative 6 and negative 5?|-4.95;-5.04975\ldots;5.04975\ldots|The square root is slightly above 5. Apply the outside minus.`,
 tex`-5.04975\ldots|\text{3 s.f.}|-5.05|Round to three significant figures.|-5.04;-5.0;-5.05|The zero between 5 and 4 counts. The next digit is 9, so round the 4 up.`
],[tex`\sqrt{0.8}=@\sqrt{80}/10@`,tex`80=4\times20`,tex`80=4\times4\times5=16\times5`,tex`\sqrt{80}=4\sqrt5`,tex`@4\sqrt5/10@=0.894427\ldots\approx0.894`,tex`-\sqrt{25.5}=-5.04975\ldots`,tex`-\sqrt{25.5}\approx-5.05`]);
rootPage(10,"Track where the negative sign belongs. Round to three significant figures.",[
 tex`-\sqrt[4]{0.8}|\text{evaluate}|-0.94574\ldots|The minus is outside. Which estimate has the correct sign and size?|-0.94574\ldots;0.94574\ldots;-1.2|The fourth root of 0.8 is positive and less than one. Negate it.`,
 tex`-0.94574\ldots|\text{3 s.f.}|-0.946|Round the first value.|-0.945;-0.946;-0.94|The digit after 945 is 7. The magnitude rounds up.`,
 tex`\sqrt[5]{-@3/7@}|\text{odd root}|-\sqrt[5]{@3/7@}|Move the sign outside the fifth root. Which expression is equivalent?|\sqrt[5]{@3/7@};-\sqrt[5]{@7/3@};-\sqrt[5]{@3/7@}|Five negative factors give a negative result. Keep the fraction unchanged.`,
 tex`-0.84412\ldots|\text{3 s.f.}|-0.844|Round the second value.|-0.844;-0.845;0.844|The next digit after 844 is 1. Keep all three digits.`
]);
rootPage(24,"Solve both fourth-power equations over the real numbers.",[
 tex`256|\text{fourth root}|4|Which positive number gives 256 when raised to the fourth power?|16;4;8|Take two square roots, first 16 and then 4.`,
 tex`x^4=@1/256@|\text{solve}|\pm@1/4@|Restore the numerator and both possible signs.|@1/4@;\pm@1/16@;\pm@1/4@|Four negative factors give the same product as four positive ones.`,
 tex`625|\text{fourth root}|5|The fourth root of 16 is 2. What is the fourth root of 625?|5;25;125|The square root of 625 is 25. Take its square root again.`,
 tex`y^4=@16/625@|\text{solve}|\pm@2/5@|Combine the roots of numerator and denominator.|@2/5@;\pm@2/5@;\pm@4/25@|Check both signs by raising the fraction to the fourth power.`
]);
rootPage(27,"Add the first pair of radicals and subtract the second. Round only at the end.",[
 tex`\sqrt{@1/3@}+\sqrt{@5/7@}|\text{add}|1.42250\ldots|Which total comes from adding the two full calculator values?|1.42250\ldots;1.43;0.26780\ldots|Keep the full values of 0.57735… and 0.84515… before adding.`,
 tex`1.42250\ldots|\text{3 s.f.}|1.42|Round the sum to three significant figures.|1.43;1.422;1.42|Read the first three significant digits. The next digit is 2.`,
 tex`\sqrt{@3/2@}-\sqrt{@7/6@}|\text{subtract}|0.14462\ldots|Which positive difference comes from the full values?|0.14;0.14462\ldots;2.30486\ldots|Retain both calculator results. Early rounding changes this small difference.`,
 tex`0.14462\ldots|\text{3 s.f.}|0.145|Round the difference to three significant figures.|0.144;0.14;0.145|The leading zero does not count. The next digit after 144 is 6.`
],[tex`\sqrt{@1/3@}+\sqrt{@5/7@}=1.42250\ldots`,tex`1.42250\ldots\approx1.42`,tex`\sqrt{@3/2@}-\sqrt{@7/6@}=0.14462\ldots`,tex`0.14462\ldots\approx0.145`]);

function rootFlow(id,math,count,f,quiz=false){
  const rows=roots[id].plan;
  const value=(x,y,w,v,c=navy,a=1)=>`<foreignObject x="${x-w/2}" y="${y-42}" width="${w}" height="84" opacity="${a}"><div xmlns="http://www.w3.org/1999/xhtml" style="display:flex;align-items:center;justify-content:center;height:100%;color:${c};font-size:${v.length>20?17:20}px">${math(v)}</div></foreignObject>`;
  const top=quiz?count:count-1;
  let out="";
  function line(i,y,t,ask){
    const [from,op,to]=rows[i],u=ease(t*1.7),v=ease((t-.18)*1.9),a=ease((t-.62)*3);
    return `<g opacity="${u}" transform="translate(0 ${(1-u)*12})">
      ${box(4,y-35,161,70,"#fff")}${value(85,y,165,from)}
      ${value(240,y-23,160,op,blue)}
      <path d="M178 ${y+9}h${125*v}m-8 -7l8 7 -8 7" stroke="${blue}" stroke-width="2.8" fill="none" opacity="${v}"/>
      <g opacity="${ask?1:a}">${box(315,y-35,161,70,ask?"#fff3db":"#d7f1eb")}${value(395,y,163,ask?"?":to,ask?amber:teal)}</g></g>`;
  }
  const grid=id==="20A9"&&top>=1&&top<=3;
  const rounded=rows[top][1].includes("s.f.");
  const prev=top>0&&!grid&&!rounded;
  const t=quiz?1:f;
  if(prev)out+=line(top-1,70+109*(1-ease(t*2)),1,false);
  if(grid){
    const size=top===1?2:4,s=quiz&&top===2?2:size;
    for(let i=0;i<80;i++){
      const x=i%20,y=Math.floor(i/20),group=Math.floor(x/s)+Math.floor(y/s);
      const v=quiz?1:ease(t*2-x/21);
      const dx=14+x*21+Math.floor(x/4)*8,dy=27+y*21;
      out+=box(dx,dy,19,19,group%2?"#d8e7ff":"#b0ddd5",2);
      if(!quiz||top>1)out+=`<g opacity="${v}">${box(dx,dy,19,19,group%2?blue:teal,2)}</g>`;
    }
    out+=label(240,146,quiz?"80 cells":s===2?"20 squares of 2 × 2":"5 squares of 4 × 4");
  }
  if(rounded){
    let j=0;
    for(const [i,ch] of [...rows[top][0].split("\\")[0]].entries()){
      if(/\d/.test(ch)&&(j||ch!=="0"))j++;
      const x=41+i*50;
      const mark=j===4&&!quiz&&/\d/.test(ch),keep=j>0&&j<=3&&/\d/.test(ch);
      out+=`<g opacity="${ease(3*t-i*.16)}">${box(x-21,41,42,55,mark?"#ffddbe":keep?"#c6eee7":"#fff")}${label(x,68,ch==="-"?"−":ch,mark?amber:navy,25)}</g>`;
    }
    out+=label(240,137,quiz?"Read the next digit":"Green digits kept · orange digit decides",navy,17);
  }
  out+=line(top,prev?211:grid||rounded?228:179,t,quiz);
  if(!quiz&&count>1&&f<.27){
    const old=rootFlow(id,math,count-1,1).replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"");
    const a=ease(f/.27);
    out=`<g opacity="${1-a}">${old}</g><g opacity="${a}">${out}</g>`;
  }
  return svg(out,roots[id].story);
}
export function lesson20(m,prime=false,math=esc){
  const root=roots[m.id];
  if(root)return {...m,eq:root.eq||m.eq,describe:i=>root.plan[i][5],paint:(i,f)=>rootFlow(m.id,math,i+1,f)};
  if(m.id==="20A4"){
    const data=prime?primeSteps:cubeSteps;
    return {...m,prime,eq:data.map(t=>t[0]),title:prime?"Why prime factors work":"The cube and its sign",
      note:prime?"Regroup the same six factors without changing their product.":"First cube −9. Then reverse the operation.",
      describe:i=>data[i][1],paint:(i,f)=>cube(prime,i+1,f)};
  }
  const p=pages[m.id];
  if(!p)return null;
  return {...m,eq:p.equations||m.eq,title:p.title||m.title,
    describe:i=>p.frames[i][1],paint:(i,f)=>rig(p,i+1,f)};
}


const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
export function lab20(root,original,math,watch){
  const m=lesson20(original,false,math);if(!m)return false;
  const p=pages[m.id],tasks=p?p.tasks:roots[m.id]?.tasks||cubeLab;
  const wrap=document.createElement("div");
  wrap.className="s2s-root j20-lab";
  wrap.innerHTML=`<div class="j20-top"><strong>${esc(m.title)}</strong><button data-op="restart">Restart</button><button data-op="film">Watch</button></div>
    <div class="j20-story"></div><div class="j20-board"></div><div class="j20-puzzle"></div><div class="j20-log"></div>`;
  root.replaceChildren(wrap);
  const $=s=>wrap.querySelector(s);
  const board=$(".j20-board"), puzzle=$(".j20-puzzle"),log=$(".j20-log");
  const stories={B1:"Find the area of PQRS. All lengths are in cm.",B4:"Find the area of ABCDE. CD = DE. All lengths are in cm.",B8:"The path runs from A to H. Find the straight-line distance.",B9:"Find PU in the square and its extension. TU = 29 cm and RT = 21 cm.",B11:"Compare the two triangles. Is the distance from C to AD less than 14 cm?",B12:"Use PS ∥ QR and the right angle at T. Is TU less than 18 cm?",B13:"Find the horizontal gap x and the height h of the parallelogram."};
  $(".j20-story").textContent=p?(stories[p.id]||m.note):roots[m.id]?.story||"Cube −9, then work backwards from −729.";
  let index=0,done=false,selection=[],preview="",raf=0,wrong="",current=0;
  const task=()=>tasks[index];
  const choices=()=>task()[2].includes(";")?[]:list(task()[2]);
  function paint(f=1){
    if(roots[m.id]){
      board.innerHTML=rootFlow(m.id,math,done?current:index,f,!done);
      return;
    }
    if(!p){
      board.innerHTML=current?cube(false,current,f):svg(label(240,76,"Three factors",navy,20)+[110,240,370].map((x,i)=>box(x-39,117,78,64,i===2?amber:blue)+label(x,149,"−9","white",26)).join("")+label(175,149,"×")+label(305,149,"×")+label(240,241,"What is the sign of the first pair?"),"Three negative nines");
      return;
    }
    board.innerHTML=rig(p,current,f,selection,done?[]:choices(),preview,false);
  }
  function feedback(txt,ok=false){
    const fb=$(".j20-feedback");
    fb.classList.toggle("good",ok);
    fb.textContent=txt;
  }
  function render(){
    const [step,answer,options,prompt,hint]=task();
    const geometric=choices().length>0;
    const last=index===tasks.length-1;
    const items=geometric?choices():options.split(";");
    const count=geometric?list(answer).length:1;
    const previous=index?+tasks[index-1][0]:0;
    const working=(a,b)=>m.eq.slice(a,b).map(t=>`<div>${math(t)}</div>`).join("");
    const buttons=items.map((k,j)=>{
      const text=geometric?(k.length===3?"△":"")+k:math(k);
      return `<button data-choice="${j}" aria-pressed="${selection.includes(k)}">${text}</button>`;
    }).join("");
    puzzle.innerHTML=`<div class="j20-meter">${tasks.map((_,j)=>`<span class="${j<index||j===index&&done?"filled":j===index?"now":""}"></span>`).join("")}</div>
      <div class="j20-progress">${index+1} / ${tasks.length} · ${done?(last?"Solved":"Matched"):count>1?"Select "+count:geometric?"Select on the figure or below":"Choose the calculation or value"}</div>
      <h3>${esc(prompt)}</h3>
      ${done?`<div class="j20-result">${+step?working(previous,+step):"PR divides the shape into two right triangles."}</div>`:`<div class="j20-choices">${buttons}</div>`}
      <div class="j20-feedback" role="status"></div>
      <div class="j20-tools">${index||done?'<button data-op="back">Back</button>':""}
      ${done?`<button class="s2s-live" data-op="${last?"restart":"next"}">${last?"Try again":"Continue →"}</button>`:'<button data-op="hint">Hint</button>'}</div>`;
    if(done)feedback(hint,true);
    log.innerHTML=previous?`<div class="j20-progress">Your working</div>`+working(0,previous):"";
    paint();
  }
  function choose(key){
    if(done||!key)return;
    const [step,answer,options,,hint]=task();
    const geometric=choices().length>0;
    const targets=geometric?list(answer):[answer];
    if(!targets.includes(key)){
      feedback("Try again. "+hint);
      if(geometric){preview=key;paint();preview=""}
      return;
    }
    if(selection.includes(key))return;
    selection.push(key);
    if(selection.length<targets.length){
      paint();feedback("Keep "+key+". Find "+(targets.length-selection.length)+" more.",true);
      const btn=wrap.querySelectorAll("[data-choice]")[choices().indexOf(key)];
      btn?.setAttribute("aria-pressed","true");
      return;
    }
    const picked=selection.slice();
    current=+step;done=true;selection=[];preview="";
    if(!current)selection=picked;
    render();
    const start=performance.now();
    function animate(now){
      if(!wrap.isConnected)return;
      const t=Math.min(1,(now-start)/920);
      paint(t);
      if(t<1)raf=requestAnimationFrame(animate);
    }
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches)animate(start);
  }
  wrap.onclick=e=>{
    const el=e.target.closest("[data-edge],[data-choice],[data-op]");
    if(!el)return;
    if(el.dataset.edge)return choose(el.dataset.edge);
    if(el.dataset.choice!==undefined)return choose((choices().length?choices():task()[2].split(";"))[+el.dataset.choice]);
    if(el.dataset.op==="hint")return feedback(task()[4]);
    cancelAnimationFrame(raf);
    if(el.dataset.op==="film")return watch();
    if(el.dataset.op==="restart")index=0;
    if(el.dataset.op==="next")index++;
    if(el.dataset.op==="back"&&!done)index=Math.max(0,index-1);
    current=index?+tasks[index-1][0]:0;
    done=false;selection=[];preview="";
    render();
  };
  wrap.onpointerover=e=>{
    const key=e.target.closest("[data-choice]")?.dataset.choice;
    if(key!==undefined&&choices().length&&!done){preview=choices()[+key];paint();}
  };
  wrap.onpointerout=e=>{
    if(e.target.closest("[data-choice]")&&preview){preview="";paint();}
  };
  render();
  return true;
}
