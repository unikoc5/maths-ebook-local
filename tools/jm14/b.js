lesson('B3','Fold the equal sides','Where does the other copy of x fit in the exterior angle?','Outside turn',98,130,148,2,t=>{
 const C=O,A=at(C,16),B=at(C,196-t),D=at(C,196,.4);
 return [{A,B,C,D},'DA BC AB','BCD:'+t+'°:2 BAC:x:0',[
 s('Fold AC onto BC','AC=BC~\\Rightarrow~@ABC=x','Fold along the symmetry axis through C. The two base corners coincide.','fold ACB ABC','ABC:x'),
 s('Fit both base angles','2x='+t+'°','Carry the equal corners outside C. Together they fill the entire turn.','fit BCD BAC ABC'),
 s('Bisect the outside turn','x='+fraction(t+'°',2)+'='+t/2+'°','Each coloured piece has exactly half the exterior angle.','split BCD 2','BAC:'+t/2+'° ABC:'+t/2+'°')
 ],'=AC =BC',{pin:'B'}]
});
lesson('B8','The sliver below BD','Move D along AC. Which angle gets smaller as the angle at D grows?','Angle ADB',56,59,92,1,t=>{
 const B=O,C=U,A=X(B,52,C,128),D=X(B,t-52,C,A);
 return [{A,B,C,D},'ABC AC BD','ACB:52° ADB:'+t+'°:1',[
 s('Match the two base corners','@ABC=@ACB=52°','Fold the large triangle at A. The entire corner at B matches C.','fold BAC ABC','ABC:52°'),
 s('Measure the lower sliver','@CBD='+t+'°-52°='+(t-52)+'°','The exterior at D consists of the corner at C and a thin piece at B.','fit ADB ACB CBD','CBD:'+(t-52)+'°'),
 s('Separate the upper part','@ABD=52°-'+(t-52)+'°='+(104-t)+'°','Fit the two parts into the original base angle. Keep the part above BD.','fit ABC CBD ABD','ABD:'+(104-t)+'° ABC:')
 ],'=AB =AC',{pin:'D'}]
});
lesson('B9','A hinge on the hypotenuse','Why does the outside angle change twice as fast as the small one?','Angle at A',32,48,64,1,t=>{
 const B=O,C=U,A=[0,1/Math.tan(t*R)],D=mid(A,C),x=90-t;
 return [{A,B,C,D},'ABC AC BD','BAC:'+t+'° ABC:90°:1 ADB:x:2',[
 s('Complete the right triangle','@BCA=90°-'+t+'°='+x+'°','Two acute corners complement each other.','half ABC BAC BCA','BCA:'+x+'°'),
 s('Fold the equal sides','@DBC=@DCB='+x+'°','Fold BDC through D. The two sides with matching ticks line up.','fold BDC DBC','DBC:'+x+'°'),
 s('Double the base angle','x=2*'+x+'°='+2*x+'°','Both acute base angles now meet at D, outside triangle BDC.','fit ADB DBC BCA','ADB:'+2*x+'°')
 ],'=BD =CD :ABC',{pin:'A'}]
});
lesson('B11','Borrow a sixty-degree corner','What stays fixed when B moves along the extended base?','Angle at B',22,34,48,1,t=>{
 const C=O,D=U,A=at(C,60),B=X(A,180+t,C,0);
 return [{A,B,C,D},'BD BA AC AD','ABC:'+t+'° BAC:x:1',[
 s('Rotate the equal sides','AC=CD=DA','A third of a revolution permutes the three vertices of ACD.','spin ACD'),
 s('Share a straight angle','@ACD='+fraction('180°','3')+'=60°','All three corners are congruent. Together they form a half-turn.','half ACD CDA DAC','ACD:60°'),
 s('Fill the outside at C','x=60°-'+t+'°='+(60-t)+'°','The same sector is the exterior of ABC. Fit the two remote corners.','fit ACD ABC BAC','BAC:'+(60-t)+'°')
 ],'=AC =CD =DA',{pin:'B'}]
});
lesson('B16','A test for symmetry','If the two marked angles agree, which sides fold onto one another?','Angle at B',24,40,84,2,t=>{
 const B=O,C=U,A=at(B,t),u=(180-t)/2;
 return [{A,B,C},'ABCA','ABC:'+t+'° BCA:'+u+'°',[
 s('Find the last angle','@BAC=180°-'+t+'°-'+u+'°='+u+'°','Arrange all three corners along a line. Compare the two end pieces.','half BAC ABC BCA','BAC:'+u+'°'),
 s('Overlay the equal corners','@BAC=@BCA','Move the corner at A onto C. Their boundaries coincide.','fit BCA BAC'),
 s('Fold along the bisector','BA=BC','The sides opposite the matching angles meet exactly. ABC is isosceles.','fold ABC')
 ],'',{pin:'A'}]
});
lesson('B19','Nearly equilateral','How little must the outside angle change to make all three corners equal?','Exterior at C',110,122,134,2,t=>{
 const C=O,A=at(C,196),B=at(C,376-t),D=at(C,16,.48),u=t/2,v=180-t;
 return [{A,B,C,D},'AD ABC','BCD:'+t+'°:2 BAC:a:0 ABC:a:0',[
 s('Fold the matching corners','@BAC=@ABC=a','Reflect one marked corner onto the other along the axis through C.','fold ACB'),
 s('Share the exterior','2a='+t+'°~a='+u+'°','Tile the outside angle with the two identical base angles.','fit BCD BAC ABC','BAC:'+u+'° ABC:'+u+'°'),
 s('Check the third corner','@ACB=180°-'+t+'°='+v+'°','Complete the straight angle at C. A small difference matters here.','half BCD ACB','ACB:'+v+'°'),
 s(t===120?'Exactly equilateral':'Compare all three angles',u+'°'+(v===u?'=':neq)+v+'°',t===120?'All three angles are sixty degrees.':'Compare the tips. Set the exterior angle to 120 degrees to close the gap.','compare '+u+' '+u+' '+v)
 ],'',{pin:'B'}]
});
lesson('B23','When a triangle locks into place','What must the two angles on the left add up to for triangle BCD to be equilateral?','Each left angle',21,30,42,1,t=>{
 const A=[-1,0],B=O,C=U,D=at(B,2*t),v=90-t;
 return [{A,B,C,D},'AC ADC BD','BAD:'+t+'° ADB:'+t+'°:1',[
 s('Build the angle at B','@CBD='+t+'°+'+t+'°='+2*t+'°','Both corners on the left fill the angle to the right of BD.','fit CBD BAD ADB','CBD:'+2*t+'°'),
 s('Fold triangle BCD','BC=BD~\\Rightarrow~@BCD=@BDC','The equal sides match across the crease from B.','fold CBD'),
 s('Share the rest','@BDC='+fraction('180°-'+2*t+'°','2')+'='+v+'°','Split the remaining angle into the two equal base corners.','half CBD BDC BCD','BDC:'+v+'° BCD:'+v+'°'),
 s(t===30?'Rotate by one third':'Compare all three angles',v+'°'+(t===30?'=':neq)+2*t+'°',t===30?'All vertices line up again after a 120 degree turn. BCD is equilateral.':'Two angles still match. All three match only when each left angle is 30 degrees.',t===30?'spin BCD':'compare '+v+' '+v+' '+2*t)
 ],'=BC =BD',{pin:'D'}]
});
lesson('B26','Parallel sides and a fold','Can a parallel line tell us the angle at the far end of the base?','Angle CAB',13,23,39,2,t=>{
 const D=O,C=U,u=(125+t)/2,A=X(D,u,C,180-u),B=X(A,t-u,C,0),E=at(D,180+t-u,1.5);
 return [{A,B,C,D,E},'ED DB AB AD AC','EDA:55° CAB:'+t+'° ABC:x:3',[
 s('Carry the alternate angle','@DAB=55°','The arms of the angle at D turn onto AD and the parallel side AB.','fit DAB EDA','DAB:55°'),
 s('Separate the marked part','@DAC=55°-'+t+'°='+(55-t)+'°','Take the smaller corner away. This leaves the vertex angle of DAC.','fit DAB CAB DAC','DAC:'+(55-t)+'° DAB:'),
 s('Fold the equal sides','@ACD='+fraction('180°-'+(55-t)+'°','2')+'='+u+'°','Bring D to C. The base angles share the rest equally.','fold DAC ACD','ACD:'+u+'°'),
 s('Use the exterior at C','x='+u+'°-'+t+'°='+(u-t)+'°','Both remote corners of ABC fit into the base angle at C.','fit ACD CAB ABC','ABC:'+(u-t)+'°')
 ],'=AD =AC >DE >AB',{pin:'B'}]
});
lesson('B28','The reflex corner and the ruler','If the marked length changes, will both short sides still agree?','Length AD',2,4,6,.5,t=>{
 const C=O,D=at(C,60,t),A=[0,Math.sqrt(3)*t],B=at(A,210,Math.sqrt(3)*t);
 return [{A,B,C,D},'ABC AC ADC','!ADC:240°:3 BAC:2x ABC:y ACD:x:2',[
 s('Sweep the short turn','@ADC=360°-240°=120°','Sweep the remaining gap at D inside the small triangle.','whole !ADC ADC','ADC:120°'),
 s('Use the right angle','(90°-2x)+x+120°=180°','The two pieces at A form a right angle. Add the corners of ACD.','half CAD ACD ADC'),
 s('Fold the larger triangle','x=30°~y='+fraction('180°-60°','2')+'=60°','The angles opposite equal sides share 120 degrees.','fold BAC ABC','BAC:60° ABC:60° ACD:30° CAD:30°'),
 s('Bring AD onto CD','@CAD=@ACD~z='+t,'The two 30 degree corners match, so the opposite sides have equal length.','fold ADC')
 ],'=AB =AC :BAD',{pin:'D',dim:['AD',t,'DC'],given:'AD='+t+';\\mathrm{cm}',unit:'cm',view:6/t}]
});
lesson('B30','Through the crossing','How much of the turn at D is left below the crossing line?','Angle BAD',8,15,30,1,t=>{
 const B=O,C=U,A=at(B,60),D=X(A,240+t,B,C),E=at(A,310+t,dist(A,D)),F=X(A,C,D,E);
 return [{A,B,C,D,E,F},'ABCA AD AE DE','BAD:'+t+'° DAE:70°:1',[
 s('Fold the equal sides','@ADE='+fraction('180°-70°','2')+'=55°','Fold ADE along its axis. The ends of the equal sides meet.','fold DAE ADE','ADE:55°'),
 s('Split the equilateral corner','@DAC=60°-'+t+'°='+(60-t)+'°','Cut the top corner of the equilateral triangle into its two parts.','fit BAC BAD DAC','DAC:'+(60-t)+'°'),
 s('Move outside triangle ABD','@ADC=60°+'+t+'°='+(60+t)+'°','Move the angle at B and the narrow part at A into the turn at D.','fit ADC ABD BAD','ADC:'+(60+t)+'°'),
 s('Remove the known wedge','@CDF='+(60+t)+'°-55°='+(5+t)+'°','The angle between DC and DF is the last part left.','fit ADC CDF ADE','ADC: CDF:'+(5+t)+'°')
 ],'=AD =AE',{pin:'D'}]
});
lesson('B36','A six-degree difference','Does bisecting the vertex angle force the new line to be parallel?','Angle DHF',36,48,62,1,t=>{
 const H=O,B=at(H,84),A=add(B,[-1.12,0]),D=X(H,t,B,348-t),F=X(B,D,H,0),G=mid(B,H),E=[-.72,0],C=mid(D,G,3.3);
 const u=84-t,v=12+t,w=90-u,z=84+u+w;
 return [{A,B,C,D,E,F,G,H},'AB BF EF BH DH CD','ABH:84° DHF:'+t+'°:1',[
 s('Use the parallel lines','@BHD=84°-'+t+'°='+u+'°','Rotate the upper corner onto H and take away the outside piece.','fit BHF ABH','BHD:'+u+'°'),
 s('Fold the equal sides','@HBD=@BHD='+u+'°','The two base corners match when B folds onto H.','fold BDH','HBD:'+u+'°'),
 s('Complete triangle BHF','@BFH=180°-84°-'+u+'°='+v+'°','The complete angle at H is 84 degrees. The corner at B is the one just found.','half BHF HBD BFH','BFH:'+v+'°'),
 s('Bisect the angle at D','@BDG='+fraction('180°-2*'+u+'°','2')+'='+w+'°','The bisector passes through the midpoint of BH.','split BDH 2','BDG:'+w+'°'),
 s('Test for parallel lines',(84+u)+'°+'+w+'°='+z+'°\\ne180°','The same-side pair falls six degrees short of a straight angle. The claim fails.','half ABD BDG')
 ],'>AB >EF =BD =DH',{pin:'D'}]
});
