lesson('A3','Three pieces, one turn','Can the two distant corners fill the outside angle exactly?','Exterior angle',72,105,138,3,t=>{
 const y=t/3,B=O,C=U,A=X(B,y,C,t),D=[1.46,0];
 return [{A,B,C,D},'BAC BD','ABC:y BAC:2y ACD:'+t+'°:2',[
 s('Carry the small corner','@ABC=y','Slide the mint corner along the base. Its lower edge lies on CD.','move ACD ABC'),
 s('Close the gap','y+2y='+t+'°','Bring the gold corner to C. Its upper ray lands exactly on CA.','fit ACD ABC BAC'),
 s('Split the double angle','3y='+t+'°','Bisect the gold sector. All three sectors now have the same width.','split ACD 3'),
 s('Read one equal part','y='+fraction(t+'°',3)+'='+y+'°','Return one part to B and two to A. Change the outside angle to test the ratio.','return ACD ABC BAC','ABC:'+y+'° BAC:'+2*y+'°')
 ],'',{pin:'A',pan:'ACD'}]
});
lesson('A7','A half-turn at C','Which corner will the top angle land on after a half-turn?','Top angle',52,68,88,2,t=>{
 const A=O,B=U,C=X(A,158-t,B,158),D=mid(B,C,1.28),E=mid(A,C,1.62),x=(158-t)/2;
 return [{A,B,C,D,E},'AE DB','DCE:'+t+'° ABC:22° BAC:2x:2',[
 s('Rotate about C','@ACB='+t+'°','A half-turn swaps the opposite rays. The two corners coincide.','fit ACB DCE','ACB:'+t+'°'),
 s('Make a straight angle','2x+'+t+'°+22°=180°','Lift the three interior corners onto one straight line.','half BAC ACB ABC'),
 s('Halve the remaining corner','2x='+2*x+'°~x='+x+'°','Two equal sectors occupy the angle at A.','split BAC 2','BAC:'+2*x+'°')
 ],'',{pin:'C'}]
});
lesson('A9','Inside the reflex angle','What changes faster, the small corner or the reflex angle?','Exterior at B',94,112,134,1,t=>{
 const B=[0,.55],C=U,A=mid(C,B,1.33),D=X(B,ang(B,C)+180-t,C,ang(C,B)-63),u=t-63;
 return [{A,B,C,D},'AC BDC','ABD:'+t+'° BCD:63° !BDC:x:2',[
 s('Use the exterior at B','@BDC+63°='+t+'°','Fit both remote angles into the wedge outside B.','fit ABD BCD BDC'),
 s('Lift out the small angle','@BDC='+t+'°-63°='+u+'°','The part left after removing the gold corner belongs at D.','return ABD BCD BDC','BDC:'+u+'°'),
 s('Sweep the long way','x=360°-'+u+'°='+ (360-u)+'°','The small corner and the reflex turn together make a circle.','whole BDC !BDC','!BDC:'+(360-u)+'°')
 ],'',{pin:'D'}]
});
lesson('A11','One corner does two jobs','How can an inside corner become an exterior angle without moving?','Angle at A',60,70,78,1,t=>{
 const C=O,D=U,x=156-t,y=x-66,B=X(C,66,D,180-y),E=mid(B,D,.47),A=X(B,66,E,156-y);
 return [{A,B,C,D,E},'AC CD BD AE','BAE:'+t+'° AEB:24° ABE:x:2 BCD:66°:3 BDC:y:4',[
 s('Complete triangle ABE','x=180°-'+t+'°-24°='+x+'°','Place the upper triangle’s corners on a straight line.','half BAE AEB ABE','ABE:'+x+'°'),
 s('Change the triangle','66°+y='+x+'°','Keep the corner at B. The two remote angles of BCD fit inside it.','fit ABE BCD BDC'),
 s('Return the narrow tip','y='+x+'°-66°='+y+'°','Remove the corner at C. Follow the remaining sliver back to D.','return ABE BCD BDC','BDC:'+y+'°')
 ],'',{pin:'A'}]
});
lesson('A15','Two triangles, one bridge','Can both triangles fill the same outside angle at C?','Left base angle',40,55,68,1,t=>{
 const B=O,E=U,C=[.56,0],A=X(B,t,C,68+t),D=X(C,A,E,180+32+t),x=32+t;
 return [{A,B,C,D,E},'AD BE BA DE','BAC:68° ABC:'+t+'° CDE:36°:3 CED:x:4',[
 s('Build from the left','@ACE=68°+'+t+'°='+ (68+t)+'°','The two corners on the left meet above C.','fit ACE ABC BAC','ACE:'+(68+t)+'°'),
 s('Build from the right','x+36°='+ (68+t)+'°','Use the same exterior wedge with the opposite triangle.','fit ACE CED CDE'),
 s('Recover the corner at E','x='+ (68+t)+'°-36°='+x+'°','The leftover sector rotates back to E.','return ACE CED CDE','CED:'+x+'°')
 ],'',{pin:'A'}]
});
lesson('A19','Along the transversal','Can a turn at the upper parallel predict the exit angle below?','Top angle',32,44,66,1,t=>{
 const C=O,D=U,F=X(C,t,D,t+68),A=mid(D,F,1.82),B=mid(C,F,1.82),E=[1.32,0];
 return [{A,B,C,D,E,F},'AB AD BC CE','ABC:'+t+'° CFD:68°:1 BCD:x:0 FDE:y:2',[
 s('Follow the parallel edges','AB'+par+'CD','Slide the upper edge onto the lower line along BC.','slide AB CD BC'),
 s('Rotate the alternate angle','x='+t+'°','The two opposite-facing wedges have parallel arms.','fit BCD ABC','BCD:'+t+'°'),
 s('Build the exit angle','y='+t+'°+68°='+(t+68)+'°','The two corners of CFD fill the angle beyond D.','fit FDE BCD CFD','FDE:'+(t+68)+'°')
 ],'>AB >CD',{pin:'B'}]
});
lesson('A22','From parallel lines to a peak','Which part of the lower turn travels up to the apex?','Angle at D',92,104,124,1,t=>{
 const B=O,C=U,A=X(B,50,C,t),E=mid(B,A,.4),D=mid(C,A,.4),F=mid(B,A,1.28);
 return [{A,B,C,D,E,F},'BF AC BC ED','EDC:'+t+'° ABC:50° FAC:x:2',[
 s('Slide down the transversal','ED'+par+'BC','Translate ED toward C. The straight edge through D continues through C.','slide ED BC DC'),
 s('Complete the straight angle','@BCD=180°-'+t+'°='+ (180-t)+'°','Same-side interior angles exactly fill a half-turn.','half EDC BCD','BCD:'+(180-t)+'°'),
 s('Combine at A','x=50°+'+(180-t)+'°='+(230-t)+'°','Move the two base corners to the outside of the peak.','fit FAC ABC BCD','FAC:'+(230-t)+'°')
 ],'>ED >BC',{pin:'D'}]
});
lesson('A24','A double exterior angle','How does a turn at F become part of the turn at D?','Angle at C',28,38,48,1,t=>{
 const C=O,A=at(C,77),F=X(C,77-t,A,-23),E=mid(A,F,1.6),D=X(C,F,E,190),B=X(C,A,E,D);
 return [{A,B,C,D,E,F},'CA AE CF BE','CAF:80° ACF:'+t+'° DEF:33°:3 BDF:x:2',[
 s('Fill the turn at F','@DFE='+t+'°+80°='+(t+80)+'°','Corners A and C fill the exterior of triangle ACF.','fit DFE CAF ACF','DFE:'+(t+80)+'°'),
 s('Pass that turn to D','x=@DFE+33°','The outside angle at F is an inside angle of DFE. Carry it over.','fit BDF DEF DFE'),
 s('Trace all three contributions','x=80°+'+t+'°+33°='+(113+t)+'°','All three original corners combine to make the final turn.','fit BDF DEF CAF ACF','BDF:'+(113+t)+'°')
 ],'',{pin:'F'}]
});
lesson('A27','Find the twins','Where do two identical angles hide inside triangle ABC?','Angle ABE',51,65,77,2,t=>{
 const B=O,C=U,u=(135-t)/2,A=X(B,t+u,C,135),D=X(B,u,C,80),E=X(B,D,A,C);
 return [{A,B,C,D,E},'AB BC CD AC BD','ABE:'+t+'° ACB:45° ACD:55°:3 BAE:t:2 EBC:t:2 BDC:x:4',[
 s('Superpose the matching arcs','@BAE=@EBC=t','Carry the marked angle at A onto its twin at B.','fit EBC BAE'),
 s('Share the remaining turn','2t=180°-'+t+'°-45°='+2*u+'°','Two equal wedges complete triangle ABC.','half ABE ACB BAE EBC','EBC:'+u+'° BAE:'+u+'°'),
 s('Switch to triangle BCD','x=180°-'+u+'°-100°='+ (80-u)+'°','Use the whole angle at C and one of the twins at B.','half EBC ACB ACD BDC','BDC:'+(80-u)+'°')
 ],'',{pin:'A'}]
});
lesson('A29','The side that is missing','Extend AD. What new angle is shared by the two triangles?','Angle at D',98,116,137,3,t=>{
 const x=(t-20)/3,B=O,C=at(B,90+x),E=mul(C,.53),A=X(B,90-x,E,90-2*x),D=X(E,A,C,x-70);
 return [{A,B,C,D,E},'BC CD DA AB','BCD:20° CDA:'+t+'° BAD:x:2 ABC:2x:3',[
 s('Extend AD until it meets CB','E=AD\\cap CB','The extension creates the small triangle CDE and the larger triangle ABE.','cut DE'),
 s('Fill the angle at D','@CED='+t+'°-20°='+3*x+'°','The angle at E is the missing part of the exterior angle at D.','fit CDA BCD CED','CED:'+3*x+'°'),
 s('Use the same corner at E','x+2x='+3*x+'°','Move both remote angles of ABE to the exterior at E.','fit CEA BAD ABC'),
 s('Separate three equal parts','x='+fraction(3*x+'°',3)+'='+x+'°','The double angle contributes two of the three equal pieces.','split CEA 3','BAD:'+x+'° ABC:'+2*x+'°')
 ],'',{pin:'C',hidden:'E'}]
});
lesson('A32','Extend the parallel','Can a new intersection link the two ends of this figure?','Angle at E',72,82,88,1,t=>{
 const a=95-t,A=O,B=U,C=X(A,a,B,65),G=at(C,a,.31),D=X(B,C,G,95),E=at(G,-85,.65),F=at(E,a,.58);
 return [{A,B,C,D,E,F,G},'AC AB BD DE EF','BAC:x+5° ABC:115° CDE:30°:3 DEF:'+t+'°:4',[
 s('Extend AC across DE','AC'+par+'EF','Call the new intersection G. The two parallels now share a transversal.','cut CG'),
 s('Move the alternate angle','@CGE='+t+'°','Turn the coloured angle onto the other side of EG.','fit CGE DEF','CGE:'+t+'°'),
 s('Take the supplement','@CGD=180°-'+t+'°='+(180-t)+'°','The two adjacent corners share one straight edge.','half CGE CGD','CGD:'+(180-t)+'°'),
 s('Fill the exterior at C','@BCG=30°+'+(180-t)+'°='+(210-t)+'°','The new small triangle supplies both remote angles.','fit BCG CDE CGD'),
 s('Match the other triangle','x+120°='+(210-t)+'°~x='+(90-t)+'°','Now fill the same turn from triangle ABC.','fit BCG BAC ABC','BAC:'+a+'°')
 ],'>AC >EF',{pin:'G',hidden:'G'}]
});
lesson('A35','A right angle in disguise','When does the triangle below contain a right angle?','Outside turn',102,120,144,3,t=>{
 const x=(2*t-150)/3,y=(300-t)/3,D=O,E=U,C=X(D,x,E,180-y),B=at(C,2*x,.44),A=at(B,180,.82),F=at(C,180,.84);
 return [{A,B,C,D,E,F},'ABC CDE EC','ABC:2x CDE:x:1 CED:y:3 BCE:'+t+'°:2',[
 s('Add a parallel through C','AB'+par+'FC'+par+'DE','Extend a horizontal ray to the left. Compare both sides of the bend.','cut CF'),
 s('Fill a whole turn','(180°-2x)+(180°-y)+'+t+'°=360°','Each same-side pair adds to a straight angle.','whole BCF FCE BCE'),
 s('Join the two equations','2x+y='+t+'°~x+2y=150°','The outside turn gives the first equation. The second is given.','fit BCE ABC CED'),
 s('Group three identical pairs','3(x+y)='+(t+150)+'°~x+y='+(x+y)+'°','Rearrange the terms into three pairs, each containing one x and one y.','pairs '+x+' '+y),
 s('Inspect the corner at C','@DCE=180°-'+(x+y)+'°='+(180-x-y)+'°','A right angle occurs precisely when the base angles total 90 degrees.','half CDE CED DCE','DCE:'+(180-x-y)+'°')
 ],'>AB >DE',{pin:'B',hidden:'F',given:'x+2y=150°'}]
});
