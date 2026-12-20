"""JM13 worked transformations. Render a named scene with Manim CE, e.g. A25.
In the score each semicolon starts an atom or a fraction. Space separates factors.
After the expression come source indices for travelling copies and pairs to strike.
"""
from manim import *
import numpy as np
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
INK='#123056'
BLUE='#255BB2'
JADE='#007565'
CORAL='#CA4028'
LINE='#D5E1EC'
@lru_cache(maxsize=32)
def label_font(px):
 # Use a single font for the entire line, including punctuation and spaces.
 for family in ('segoeui.ttf', 'DejaVuSans.ttf', 'Arial.ttf'):
  try:
   return ImageFont.truetype(family, px)
  except OSError:
   continue
 raise OSError('JM13 needs Segoe UI, DejaVu Sans or Arial')

def label_image(text, px, colour, available):
 # Keep fractional advances until the whole line has been laid out. Rounding
 # one glyph at a time makes the spacing uneven at classroom video sizes.
 oversample=6
 font=label_font(round(px*oversample))
 l,t,r,b=font.getbbox(text)
 pad=2*oversample
 layer=Image.new('RGBA',(r-l+2*pad,b-t+2*pad))
 ImageDraw.Draw(layer).text((pad-l,pad-t),text,font=font,fill=colour)
 scale=min(1/oversample,available/layer.width)
 return layer.resize((round(layer.width*scale),round(layer.height*scale)),Image.Resampling.LANCZOS)

class Algebra(Scene):
 def glyph(self,s,col):
  if 'JM13_PICS' not in os.environ:return MathTex(s,color=col,font_size=34)
  a=np.array(Image.open(Path(os.environ['JM13_PICS'])/f'{formulas.index(s)}.png'))
  a[:,:,:3]=np.array(list(bytes.fromhex(col[1:])))
  m=ImageMobject(a)
  m.height=a.shape[0]*.0078
  return m
 def words(self,s,px,col,x,y,w):
  ppu=config.pixel_width/config.frame_width
  line=label_image(s,px*config.pixel_width/1280,col,w*ppu)
  t=ImageMobject(np.asarray(line))
  t.width=line.width/ppu
  return t.move_to([(round((x+config.frame_width/2)*ppu)+line.width/2)/ppu-config.frame_width/2,
                    (round(y*ppu-line.height/2)+line.height/2)/ppu,0])
 def expression(self,eq,clr):
  factors=[];rules=[];pieces=Group()
  for part in eq.split(';'):
   rows=[]
   for line in part.split('|'):
    terms=[self.glyph(s,clr) for s in line.split()]
    factors.extend(terms)
    rows.append(Group(*terms).arrange(RIGHT,buff=.092))
   if len(rows)==1:pieces.add(rows[0])
   else:
    rule=Line(LEFT,RIGHT,stroke_width=2.6,color=clr).set_width(max(t.width for t in rows)+.16)
    rules.append(rule)
    rows[0].next_to(rule,UP,buff=.093);rows[1].next_to(rule,DOWN,buff=.093)
    pieces.add(Group(rule,*rows))
  return pieces.arrange(RIGHT,buff=.143),factors,rules
 def construct(self):
  self.stops=[]
  self.camera.background_color='#FBFDFF'
  self.add(self.words('JM13  /  '+self.__class__.__name__,23,JADE,-6.6,3.44,2.2),
           self.words(self.nameplate,36,INK,-3.86,3.44,10.36),
           Line([-6.6,2.96,0],[6.6,2.96,0],color=LINE,stroke_width=2))
  score=self.score
  dy=6.52/len(score)
  prev=[]
  for j,entry in enumerate(score):
   label,eq,*extra=entry.split(' :: ')
   y=2.95-dy*(j+.5)
   col=JADE if j==len(score)-1 else INK if j==0 else BLUE
   group,atoms,bars=self.expression(eq,col)
   group.scale(min(1,9.15/group.width,(dy-.32)/group.height)).move_to([1.97,y,0])
   mark=Circle(radius=.17,color=col,fill_opacity=1,stroke_width=0).move_to([-6.39,y,0])
   num=self.words(str(j+1),18,'#FFFFFF',0,0,.30).move_to(mark)
   caption=self.words(label,22,col,-6.05,y,3.22)
   if j:self.add(Line([-6.56,y+dy/2,0],[6.56,y+dy/2,0],color=LINE,stroke_width=1.4))
   self.play(FadeIn(Group(mark,num,caption)),run_time=.36)
   if not extra:
    self.play(FadeIn(group,shift=.12*DOWN),run_time=.68)
   else:
    source=extra[0].split()
    moving=[];reveals=[]
    for k,(f,t) in enumerate(zip(source,atoms,strict=True)):
     if f=='-':reveals.append(FadeIn(t,shift=.12*DOWN));continue
     obj=prev[int(f)]
     angle=.36 if obj.get_x()<t.get_x() else -.36
     traveller=obj.copy()
     moving.append(Transform(traveller,traveller.copy().move_to(t).scale(min(1.0,t.width/traveller.width)),path_arc=angle))
     reveals.extend([FadeOut(traveller),FadeIn(t)])
    self.play(*[Create(b) for b in bars],*moving,run_time=1.17)
    if reveals:self.play(*reveals,run_time=.42)
   prev=atoms
   if len(extra)>1:
    self.wait(.45)
    for pair in extra[1].split():
     a,b=[atoms[int(i)] for i in pair.split(',')]
     focus=[SurroundingRectangle(t,color='#E2952B',corner_radius=.056,buff=.05,stroke_width=2.7) for t in (a,b)]
     strikes=[Line(t.get_corner(DL)+[-.036,-.05,0],t.get_corner(UR)+[.036,.05,0],color=CORAL,stroke_width=3.6) for t in (a,b)]
     self.play(*[Create(r) for r in focus],run_time=.38)
     self.wait(.21)
     self.play(*[Create(r) for r in strikes],*[FadeOut(r) for r in focus],run_time=.41)
     self.wait(.27)
   self.wait(.73);self.stops.append(round(float(self.time),3));self.wait(.54)
  self.wait(.86)
for section in Path(__file__).with_name('jm13_story.txt').read_text(encoding='utf8').strip().split('\n\n'):
 title,*score=section.splitlines()
 tag,caption=title[1:].split(' ',1)
 globals()[tag]=type(tag,(Algebra,),dict(nameplate=caption,score=score,__module__=__name__))
