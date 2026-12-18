"""Coordinate geometry classroom films. Use MathTex or pre-rendered CM math."""
from manim import *
import os
from pathlib import Path
import numpy as np
NAVY,BLUE,TEAL,RED='#15335A','#235CC5','#008473','#CF5029'
class Guide(Scene):
 def start(self,name,x,y,r):
  self.stops=[]
  self.camera.background_color=WHITE
  self.p=lambda a,b:np.array([-3.24+(a-x)*2.84/r,-.44+(b-y)*2.84/r,0])
  self.add(Text(name,font='Segoe UI',color=NAVY,font_size=33).move_to([0,3.32,0]),Line([-6.45,2.84,0],[6.45,2.84,0],color='#CBD9EC',stroke_width=2))
  for i in range(-r,r+1):
   for a,b,c,d,t in [(x+i,y-r,x+i,y+r,x+i),(x-r,y+i,x+r,y+i,y+i)]:
    self.add(Line(self.p(a,b),self.p(c,d),color=NAVY if t==0 else '#DBE5F2',stroke_width=2.4 if t==0 else 1.15))
   if i+x and i%2==0:self.num(i+x,self.p(i+x,0)+DOWN*.16)
   if i+y and i%2==0:self.num(i+y,self.p(0,i+y)+LEFT*.19)
  self.num('x',self.p(x+r,0)+RIGHT*.21);self.num('y',self.p(0,y+r)+UP*.19)
 def num(self,s,p):
  self.add(Text(str(s).replace('-','−'),font='Cambria',font_size=15,color=NAVY).move_to(p))
 def row(self,i,title,tex):
  h=2.08-1.55*i
  word=Text(title,font='Segoe UI',font_size=22,color=TEAL).move_to([3.13,h,0])
  if os.getenv('JM08_PICS'):
   from PIL import Image
   im=Image.open(Path(os.environ['JM08_PICS'])/(str(formulas.index(tex))+'.png')).convert('RGB')
   m=ImageMobject(np.array(im));m.height=im.height*.0076
  else:m=MathTex(tex,color=NAVY,font_size=38)
  if m.width>6.1:m.width=6.1
  self.play(FadeIn(word),FadeIn(m.move_to([3.13,h-.59,0])),run_time=.52)
  self.wait(.7);self.stops.append(round(float(self.time),3));self.wait(.48)
 def path(self,pts,col=BLUE):
  return Polygon(*[self.p(*a) for a in pts],color=col,stroke_width=4,fill_opacity=.13)
 def seg(self,a,b,col=TEAL):
  return Line(self.p(*a),self.p(*b),color=col,stroke_width=5)
 def dots(self,*pts,col=BLUE):
  self.play(*[FadeIn(Dot(self.p(*a),color=col,radius=.086).set_z_index(4)) for a in pts],run_time=.48)
class A8(Guide):
 def construct(self):
  self.start('Where does the line meet each axis?',0,0,5)
  a,b=(3,-4),(-1,4)
  self.dots(a,b);self.row(0,'Plot the two points',r'A(3,-4),\quad B(-1,4)')
  self.play(Create(self.seg(a,b,BLUE)));self.row(1,'Follow the line',r'y=-2x+2')
  self.dots((1,0),col=RED);self.row(2,'On the horizontal axis',r'y=0\quad\Rightarrow\quad (1,0)')
  self.dots((0,2),col=TEAL);self.row(3,'On the vertical axis',r'x=0\quad\Rightarrow\quad (0,2)')
class A23(Guide):
 def construct(self):
  self.start('Which points are inside the triangle?',0,0,4)
  self.play(Create(self.path([(-2.5,.5),(.5,-1.5),(2.5,3)])))
  self.row(0,'Draw the triangle',r'A(-2.5,0.5),\ B(0.5,-1.5),\ C(2.5,3)')
  self.play(Create(DashedLine(self.p(.5,-4),self.p(.5,4),color=TEAL)))
  self.row(1,'Fix the horizontal position',r'D=(0.5,k)')
  self.play(Create(self.seg((.5,-1.5),(.5,0),RED)))
  self.row(2,'Below the axis and above B',r'-1.5<k<0')
  self.dots((.5,-1),col=RED);self.row(3,'Only one negative integer fits',r'k=-1')
class B22(Guide):
 def construct(self):
  self.start('Find the area by subtraction',1,1,5)
  self.play(Create(self.path([(-2,0),(2,4),(4,1),(4,-1),(3,-1)])))
  self.play(Create(self.path([(-2,4),(4,4),(4,-1),(-2,-1)],TEAL)))
  self.row(0,'Enclose the pentagon',r'6\times5=30')
  self.play(Create(self.path([(-2,0),(-2,4),(2,4)],RED)))
  self.row(1,'Top left corner',r'\frac{1}{2}\times4\times4=8')
  self.play(Create(self.path([(2,4),(4,4),(4,1)],RED)),Create(self.path([(-2,0),(-2,-1),(3,-1)],RED)))
  self.row(2,'The two remaining corners',r'\frac{2\times3}{2}+\frac{5\times1}{2}=5.5')
  self.row(3,'Area in square units',r'30-8-5.5=16.5')
class B28(Guide):
 def construct(self):
  self.start('Reflect first, then turn',0,0,9)
  self.play(Create(self.seg((-9,2),(9,2),TEAL)));self.dots((7,-3))
  self.row(0,'Distance to the mirror',r'2-(-3)=5')
  self.play(Create(self.seg((7,-3),(7,7),BLUE)));self.dots((7,7))
  self.row(1,'Equal distance above the mirror',r'Q=(7,2+5)=(7,7)')
  arm=self.seg((0,0),(7,7),RED)
  self.add(arm);self.play(Rotate(arm,PI/2,about_point=self.p(0,0)),run_time=1.6);self.dots((-7,7),col=RED)
  self.row(2,'Quarter turn anticlockwise',r'R=(-7,7)')
  self.play(ReplacementTransform(arm,self.seg((7,7),(-7,7),RED)))
  self.row(3,'Compare the two lengths',r'PQ=10<14=QR')
class C30(Guide):
 def construct(self):
  self.start('Two heights for the same area',3,1,9)
  p,q=(2,5),(2,1)
  self.play(Create(self.seg(p,q,BLUE)));self.row(0,'Use the vertical base',r'PQ=5-1=4')
  self.play(Create(self.seg((2,3),(-5,3))));self.row(1,'The height is horizontal',r'h=\frac{2\times14}{4}=7')
  self.play(Create(self.path([p,q,(-5,6)])));self.row(2,'Seven units to the left',r'm=2-7=-5')
  self.play(Create(self.seg((2,3),(9,3),RED)),Create(self.path([p,q,(9,6)],RED)));self.row(3,'Seven units to the right',r'm=2+7=9')
class C32(Guide):
 def construct(self):
  self.start('One triangle in each quadrant',0,2,8)
  a,b=(-4,2),(1,2)
  self.play(Create(self.seg(a,b,BLUE)));self.row(0,'Use the horizontal base',r'AB=1-(-4)=5')
  self.play(Create(self.seg((1,2),(1,8),TEAL)));self.row(1,'Find the vertical height',r'h=\frac{2\times15}{5}=6')
  for i,(y,c) in enumerate([(8,TEAL),(-4,RED)]):
   self.play(Create(self.seg((-8,y),(8,y),c)))
   tri=self.path([a,b,(1,y)],c)
   self.play(Create(tri));self.play(Transform(tri,self.path([a,b,(-7,y)],c)),run_time=1.3)
   self.row(i+2,['Above the base','Below the base'][i],[r'y=2+6=8',r'y=2-6=-4'][i])


class Diagram(Guide):
 def board(self,title,x,y,r):
  self.stops=[]
  self.camera.background_color=WHITE
  self.p=lambda a,b:np.array([-3.37+(a-x)*2.74/r,-.42+(b-y)*2.74/r,0])
  self.add(Text(title,font='Segoe UI',color=NAVY,font_size=33).move_to([0,3.32,0]),
           Line([-6.45,2.84,0],[6.45,2.84,0],color='#CBD9EC',stroke_width=2))
  for i in range(-r,r+1):
   for v in [[(x+i,y-r),(x+i,y+r),x+i],[(x-r,y+i),(x+r,y+i),y+i]]:
    self.add(Line(self.p(*v[0]),self.p(*v[1]),color='#BACBDF' if v[2]==0 else '#E3EBF6',stroke_width=2.6 if v[2]==0 else 1))
 def tag(self,s,t,dx=0,dy=.25,c=NAVY):
  return Text(s,font='Cambria',font_size=21,color=c).move_to(self.p(*t)+np.array([dx,dy,0])).set_z_index(5)
 def put(self,*items):
  self.play(*[FadeIn(o) for o in items],run_time=.52)
 def lines(self,*ps,col=BLUE):
  ls=[self.seg(a,b,col) for a,b in zip(ps,ps[1:])]
  self.play(*[Create(l) for l in ls],run_time=.9)
  return VGroup(*ls)
 def shade(self,*ps,col=BLUE):
  obj=self.path(ps,col);self.play(Create(obj),run_time=.94);return obj
class A17(Diagram):
 def construct(self):
  self.board('A vertical distance of six units',2,1,5)
  q=(3,-2);p=(3,4)
  self.dots(q);self.put(self.tag('Q',q,.26,-.15))
  self.row(0,'Use Q as labelled in the diagram',r'Q=(3,-2)')
  self.lines(q,(3,0),col=TEAL);self.put(self.tag('2',(3,-1),-.27,0))
  self.row(1,'First reach the horizontal axis',r'0-(-2)=2')
  self.lines((3,0),p,col=RED);self.put(self.tag('4',(3,2),-.27,0),self.tag('P',p,.24,.13))
  self.row(2,'Continue above the axis',r'6-2=4')
  self.dots(p,col=RED);self.row(3,'The horizontal coordinate stays fixed',r'P=(3,4),\quad a=4')
class A21(Diagram):
 def construct(self):
  self.board('One shared coordinate at a time',1,-5,6)
  a,b,c=(4,-4),(-2,-4),(4,-9)
  self.lines(b,a);self.put(self.tag('B',b),self.tag('A',a))
  self.row(0,'AB is horizontal',r'y_B=y_A=-4,\quad b=-4')
  self.lines(a,c,col=TEAL);self.put(self.tag('C',c,.26,0))
  self.row(1,'AC is vertical',r'x_A=x_C=4,\quad a=4')
  self.row(2,'Move down five units from A',r'c=-4-5=-9')
  self.lines(b,a,col=RED);self.row(3,'Compare the lengths',r'AB=4-(-2)=6>5=AC')
class A25(Diagram):
 def construct(self):
  self.board('Follow the edges of the polygon',-1,-1,9)
  a,b,c,d,e,f=(-8,5),(-3,5),(-3,-3),(6,-3),(6,-7),(-8,-7)
  self.add(self.path([a,b,c,d,e,f]))
  for s,t,x,y in zip('ABCDEF',[a,b,c,d,e,f],[-.2,.18,.18,.19,.2,-.2],[.2,.2,.2,.2,-.2,-.2]):self.add(self.tag(s,t,x,y))
  self.lines(f,e,col=TEAL);self.row(0,'F and E have equal vertical coordinates',r'2p-1=p-4\quad\Rightarrow\quad p=-3')
  self.lines(a,b,col=TEAL);self.row(1,'A and B are level',r'q=8+p=5')
  self.lines(a,f,col=RED);self.row(2,'A and F are aligned vertically',r'r=2-2q=-8')
  self.lines(b,(6,5),d,col=RED);self.row(3,'Replace the notch by equal lengths',r'P=2(14+12)=52')
class A26(Diagram):
 def construct(self):
  self.board('Collect the horizontal and vertical lengths',1,1,7)
  a=(-5,-3);g=(6,5)
  for x,y,X,Y in [(-5,-3,-1,-1),(-1,-1,3,2),(3,2,6,5)]:
   self.add(self.path([(x,y),(X,y),(X,Y),(x,Y)]))
  self.put(self.tag('A',a,-.25,-.18),self.tag('G',g,.2,.2))
  self.row(0,'Mark opposite corners',r'A(-5,-3),\quad G(6,5)')
  h=VGroup(*[self.seg((x,y),(X,y)) for x,X,y in [(-5,-1,-3),(-1,3,-1),(3,6,2)]])
  self.put(h);self.play(*[l.animate.shift(DOWN*(l.get_center()[1]-self.p(0,-3)[1])) for l in h])
  self.row(1,'Combine the three horizontal runs',r'6-(-5)=11')
  v=VGroup(*[self.seg((x,y),(x,Y),RED) for x,y,Y in [(-1,-3,-1),(3,-1,2),(6,2,5)]])
  self.put(v);self.play(*[l.animate.shift(RIGHT*(self.p(6,0)[0]-l.get_center()[0])) for l in v])
  self.row(2,'Combine the three vertical rises',r'5-(-3)=8')
  self.lines(a,(-5,5),g,col=BLUE);self.row(3,'The return path has the same length',r'P=2(11+8)=38')
class A27(Diagram):
 def construct(self):
  self.board('Two possible orders for A and B',5,5,7)
  a,b,c,d=(2,9),(10,9),(10,4),(2,4)
  self.shade(a,b,c,d);self.lines(b,c,col=TEAL)
  self.row(0,'The vertical side is fixed',r'BC=(u+4)-(u-1)=5')
  self.lines(a,b,col=RED);self.row(1,'Use half the perimeter',r'AB=\frac{26}{2}-5=8')
  aa=self.tag('A',a);bb=self.tag('B',b);self.put(aa,bb)
  self.row(2,'A is on the left',r'2u-(7-u)=8\quad\Rightarrow\quad u=5')
  self.play(Swap(aa,bb,path_arc=.36))
  self.row(3,'A is on the right',r'7-u-2u=8\quad\Rightarrow\quad u=-\frac{1}{3}')
class B8(Diagram):
 def construct(self):
  self.board('A quadrilateral inside a rectangle',1,0,5)
  a,b,c,d=(2,4),(4,-2),(-2,-3),(-2,1)
  self.shade(a,b,c,d)
  self.lines(c,(-2,4),(4,4),(4,-3),c,col=TEAL)
  self.row(0,'Area of the enclosing rectangle',r'6\times7=42')
  self.shade(d,(-2,4),a,col=RED);self.row(1,'Remove the upper left corner',r'\frac{4\times3}{2}=6')
  self.shade(a,(4,4),b,col=RED);self.shade(b,(4,-3),c,col=RED)
  self.row(2,'Remove the other two corners',r'\frac{2\times6}{2}+\frac{6\times1}{2}=9')
  self.row(3,'Area in square units',r'42-6-9=27')
class B23(Diagram):
 def construct(self):
  self.board('Use the perimeter to find the legs',0,0,14)
  s,t,u=(-12,4),(12,4),(-12,-3)
  self.shade(s,t,u);self.put(self.tag('S',s),self.tag('T',t),self.tag('U',u,0,-.27))
  self.lines(t,u,col=RED);self.row(0,'Remove the known side',r'ST+SU=56-25=31')
  self.lines(t,s,u,col=TEAL);self.row(1,'Use coordinate differences',r'(5t+34)+(3-2t)=31')
  self.row(2,'Solve for the parameter',r'3t=-6\quad\Rightarrow\quad t=-2')
  self.put(self.tag('24',(0,4)),self.tag('7',(-12,.5),-.28,0))
  self.row(3,'Area in square units',r'\frac{1}{2}\times24\times7=84')
class B29(Diagram):
 def construct(self):
  self.board('Reflect the base, keep the vertex',0,0,6)
  a,b,c=(-2,0),(3,4),(3,-4)
  self.dots(a,b);self.put(self.tag('A',a,0,-.31),self.tag('B',b))
  self.lines(b,c,col=TEAL);self.put(self.tag('C',c,0,-.25))
  self.row(0,'Reflection in the horizontal axis',r'C=(a+1,-b),\quad BC=2b')
  t=self.shade(a,b,c);self.lines(a,(3,0),col=TEAL)
  self.row(1,'The horizontal height is the distance to BC',r'\frac{1}{2}(2b)(2a+1)=(2a+1)b')
  self.play(Transform(t,self.path([a,(-3,4),(-3,-4)],RED)),run_time=1.35)
  self.lines(a,(-3,0),col=RED);self.put(self.tag("B'",(-3,4)),self.tag("C'",(-3,-4),0,-.25))
  self.row(2,'The reflected base is one unit from A',r'(-a)-(-a-1)=1')
  self.row(3,'Use the new area',r'\frac{1}{2}(2b)(1)=10\quad\Rightarrow\quad b=10')
class B30(Diagram):
 def construct(self):
  self.board('Read the net of a prism',-4,2,10)
  self.shade((-12,-2),(-12,6),(4,6),(4,-2))
  for x in [-9,-3,2]:self.add(self.seg((x,-2),(x,6),BLUE))
  self.row(0,'The side faces form one rectangle',r'16\times8=128')
  self.shade((-9,6),(-9,9),(-7,9),(-3,6),col=RED)
  self.row(1,'Area of one trapezium',r'\frac{1}{2}(2+6)\times3=12')
  self.shade((-9,-2),(-9,-5),(-7,-5),(-3,-2),col=RED)
  self.row(2,'Total surface area in square units',r'128+2\times12=152')
  self.lines((-12,-2),(-12,6),col=TEAL);self.row(3,'Volume in cubic units',r'12\times8=96')
class B31(Diagram):
 def construct(self):
  self.board('Two possible positions for S',2,-4,14)
  p,r,t=(7,-4),(-1,-4),(8,-1)
  self.lines(r,p);self.put(self.tag('R',r,-.2,-.2),self.tag('P',p,.24,-.2))
  self.row(0,'Recover P, then translate left',r'P(7,-4),\quad R(-1,-4)')
  self.shade(p,r,t,col=TEAL);self.put(self.tag('T',t))
  self.row(1,'The vertical distance from T to PR',r'y_T=-1,\quad h_T=3')
  tri=self.shade(p,r,(-1,8),col=RED)
  self.row(2,'Same base, four times the height',r'h_S=4\times3=12')
  self.play(Transform(tri,self.path([p,r,(-1,-16)],RED)),run_time=1.2)
  self.row(3,'Above or below the base',r'a=-4\pm12=8\ \mathrm{or}\ -16')
class C18(Diagram):
 def construct(self):
  self.board('A perimeter with one unknown',6,3,8)
  o,p,q=(0,0),(12,5),(12,0)
  self.shade(o,p,q);self.put(self.tag('O',o,-.2,-.22),self.tag('P',p),self.tag('Q',q,0,-.25))
  self.lines(o,q,col=TEAL);self.row(0,'The horizontal distance',r'OQ=3p')
  self.lines(q,p,col=RED);self.row(1,'The vertical distance',r'PQ=p+1')
  self.put(self.tag('13',(6,2.5)));self.row(2,'Include all three sides',r'3p+(p+1)+13=30')
  self.row(3,'Check the perimeter',r'p=4,\quad12+5+13=30')
class C28(Diagram):
 def construct(self):
  self.board('Two points at the same distance',-6,-2,12)
  k=(-6,-2)
  self.lines((-18,-2),(6,-2));self.dots(k);self.put(self.tag('K',k))
  self.row(0,'Both points lie on the same horizontal line',r'K(-6,-2),\quad H(h-3,-2)')
  self.lines(k,(4,-2),col=TEAL);self.dots((4,-2),col=TEAL);self.put(self.tag('10',(-1,-2)))
  self.row(1,'Ten units to the right',r'h-3=-6+10=4')
  self.lines(k,(-16,-2),col=RED);self.dots((-16,-2),col=RED);self.put(self.tag('10',(-11,-2)))
  self.row(2,'Ten units to the left',r'h-3=-6-10=-16')
  self.row(3,'Add three to either coordinate',r'h=7\quad\mathrm{or}\quad h=-13')
class C33(Diagram):
 def construct(self):
  self.board('A rectangle and a parallelogram',4,3,14)
  a,b,c,d,e=(16,8),(4,8),(4,-2),(16,-2),(-8,-2)
  self.lines(a,b);self.put(self.tag('A',a),self.tag('B',b));self.row(0,'AB is horizontal',r'n+7=m')
  self.lines(b,c,col=TEAL);self.put(self.tag('C',c,0,-.29));self.row(1,'BC is vertical',r'\frac{m}{2}=4n\quad\Rightarrow\quad n=1,\ m=8')
  rect=self.shade(a,b,c,d);lbl=self.tag('D',d,0,-.3);self.put(lbl)
  self.row(2,'The rectangle has base 12 and height 10',r'D=(16,-2),\quad A=12\times10=120')
  self.play(Transform(rect,self.path([a,b,e,c],RED)),FadeOut(lbl),run_time=1.65)
  self.put(self.tag('E',e,0,-.3));self.row(3,'Slide the base left without changing height',r'E=(-8,-2),\quad A=120')
