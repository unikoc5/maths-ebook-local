"""Vector proofs. The Manim animation follows the exact same constructions as the live board."""
import json,os,sys,subprocess,shutil
from pathlib import Path
from functools import lru_cache
from manim import *
from PIL import Image as PImage,ImageDraw,ImageFont
import numpy as np
HERE=Path(__file__).resolve().parents[2]
WORK=HERE/'_scan/show14'
WHITE1='#F1F7FF';TEAL='#54E4C0';FAINT='#A1BACA';INK='#0C1D30';GOLD1='#FFCA68';EDGE='#2A4257'
px=1/101.25
def pos(x,y):return np.array([(x-720)*px,(405-y)*px,0])
@lru_cache(maxsize=48)
def font(n,b):return ImageFont.truetype('segoeuib.ttf' if b else 'segoeui.ttf',n)
@lru_cache(maxsize=64)
def glyphfiles(k):return json.loads((WORK/(k+'.tex.json')).read_text('utf8'))
@lru_cache(maxsize=320)
def imageLabel(text,col,h,maxw,bold,formula):
 if formula:
  name=formula+'-'+str(glyphfiles(formula).index(text))+'.png'
  pic=PImage.open(WORK/name).convert('RGBA')
  pic.load()
  alpha=pic.getchannel('A')
  pic=PImage.new('RGBA',pic.size,col);pic.putalpha(alpha)
  f=min(maxw/pic.width,h/66.66)
 else:
  ft=font(round(h*3),bold)
  l,t,r,b=ft.getbbox(text)
  pic=PImage.new('RGBA',(r-l+6,b-t+6))
  ImageDraw.Draw(pic).text((3-l,3-t),text,fill=col,font=ft)
  f=min(maxw/pic.width,1/3)
 pic=pic.resize((max(1,round(f*pic.width)),max(1,round(f*pic.height))),PImage.Resampling.LANCZOS)
 return np.array(pic)
def words(text,x,y,col=WHITE1,h=25,maxw=575,bold=False,formula='',align='left'):
 ar=imageLabel(text,col,h,maxw,bold,formula)
 m=ImageMobject(ar)
 m.width=ar.shape[1]*px
 return m.move_to(pos(round(x if align=='left' else x-ar.shape[1]/2)+ar.shape[1]/2,round(y-ar.shape[0]/2)+ar.shape[0]/2))
def seg(x,y,x1,y1,c,w=2):return Line(pos(x,y),pos(x1,y1),color=c,stroke_width=w)
class Euclid(Animation):
 def __init__(self,board,frames,**kw):
  self.frames=frames
  super().__init__(board,rate_func=linear,**kw)
 def interpolate_mobject(self,alpha):
  self.mobject.draw(self.frames[round(alpha*(len(self.frames)-1))])
import cairo
@lru_cache(maxsize=256)
def rgb(code):return tuple(c/255 for c in bytes.fromhex(code[1:]))
class Board(ImageMobject):
 """A Cairo surface for the animated construction. One upload per Manim frame."""
 def __init__(self,key,data,**kw):
  self.key=key
  self.bg=PImage.new('RGBA',(812,570),INK)
  pen=ImageDraw.Draw(self.bg)
  for x in range(33,800,28):
   for y in range(24,569,28):pen.ellipse((x-1,y-1,x+1,y+1),fill='#1F384D')
  self.bg=np.array(self.bg)
  super().__init__(self.bg.copy(),**kw)
  self.width=812*px
  self.move_to(pos(425,400))
  self.draw(data)
 def draw(self,commands):
  buf=self.bg.copy();surface=cairo.ImageSurface.create_for_data(buf,cairo.FORMAT_ARGB32,812,570)
  ctx=cairo.Context(surface);ctx.translate(406,285);ctx.scale(1.052,-1.052);ctx.translate(-380,-265)
  ctx.set_line_join(cairo.LINE_JOIN_ROUND);ctx.set_line_cap(cairo.LINE_CAP_ROUND)
  labels=[]
  for cm in commands:
   if cm[0]=='T':
    _,(x,y),label,c,h,opacity=cm
    ar=imageLabel(label,c,round(h*1.21),215,False,self.key)
    labels.append((ar,round(406+(x-380)*1.052-ar.shape[1]/2),round(285-(y-265)*1.052-ar.shape[0]/2),opacity))
   elif cm[0]=='C':
    _,(x,y),r,c,opacity=cm
    ctx.arc(x,y,r,0,6.284);ctx.set_source_rgba(*rgb(c)[::-1],opacity);ctx.fill()
   else:
    _,pts,c,w,o,f=cm;ctx.move_to(*pts[0])
    for q in pts[1:]:ctx.line_to(*q)
    if f:
     ctx.set_source_rgba(*rgb(c)[::-1],f);ctx.fill_preserve()
    ctx.set_source_rgba(*rgb(c)[::-1],o);ctx.set_line_width(w);ctx.stroke()
  surface.flush()
  for ar,x,y,opacity in labels:
   h,w=ar.shape[:2]
   if not (0<=x<=812-w and 0<=y<=570-h):raise ValueError((x,y,w,h))
   margin=2
   background=buf[y-margin:y+h+margin,x-margin:x+w+margin,:3]
   background[:]=(background*.19+np.array([12,29,48])*.81).astype('uint8')
   patch=buf[y:y+h,x:x+w,:3]
   alpha=ar[:,:,3:4].astype('float32')*(opacity/255)
   patch[:]=patch+alpha*(ar[:,:,:3].astype('float32')-patch)
  self.pixel_array=buf

class AngleFilm(Scene):
 def construct(self):
  code=self.__class__.__name__
  data=json.loads((WORK/(code+'.anim')).read_text('utf8'))
  d,tracks=data['d'],data['frames'];self.stops=[]
  k=code[0]
  self.camera.background_color=INK
  bg=PImage.new('RGB',(1440,810),INK)
  pen=ImageDraw.Draw(bg)
  pen.rounded_rectangle((844,32,1407,779),radius=26,fill='#122940',outline=EDGE,width=2)
  for x in range(52,808,28):
   for y in range(139,680,28):pen.ellipse((x-1,y-1,x+1,y+1),fill='#1F384D')
  pen.line((46,111,800,111),fill=EDGE,width=2)
  pen.line((46,693,800,693),fill=EDGE,width=2)
  back=ImageMobject(np.asarray(bg));back.width=1440*px
  self.add(back,words('JM14   /   '+k+'   •   Q'+code[1:],49,40,TEAL,20,270,True),
    words(d['title'],48,81,WHITE1,36,768,True),
    words('THE PROOF',883,81,TEAL,20,300,True),seg(883,114,1365,114,EDGE))
  if d.get('given'):
   self.add(words(d['given'].replace(';',r'\,').replace('°',r'^{\circ}'),780-232,43,GOLD1,27,232,False,k))
  board=Board(k,tracks[0][0])
  self.add(board)
  self.wait(.65)
  count=len(tracks);gap=606/count
  for i,(track,shot) in enumerate(zip(tracks,d['shots'])):
   y=141+i*gap+gap*.2
   col=[TEAL,GOLD1,'#78BCFF','#FF9E9E','#C4A0FF'][i%5]
   chip=Circle(radius=17*px,stroke_width=1.8,color=col,fill_color=col,fill_opacity=.08).move_to(pos(900,y))
   title=Group(chip,words(str(i+1),900,y,col,19,30,True,'','center'),words(shot['caption'],934,y,WHITE1,24,434,True))
   if i:title.add(seg(882,y-gap*.24,1366,y-gap*.24,EDGE,1.3))
   eq=words(shot['eq'],934,y+min(gap*.42,60),col,34,425,False,k)
   if eq.height>gap*.50*px:eq.scale(gap*.50*px/eq.height)
   explanation=shot['how']
   lines=['']
   for t in explanation.split():
    if font(23,False).getlength(lines[-1]+' '+t)>735:lines.append(t)
    else:lines[-1]+=(' ' if lines[-1] else '')+t
   caption=Group(*[words(s,425,744+(j-(len(lines)-1)/2)*31,'#C1D6E8',23,742,False,'','center') for j,s in enumerate(lines)])
   self.bring_to_front(board)
   if i:
    self.play(FadeOut(prev),run_time=.29)
    # Return from a comparison to the original construction in between moves.
    if not d.get('special') and d['shots'][i-1]['type'] in ('whole','half','split','pairs','compare','collect','count','fold','fan','slide','fit','spin','sweep') and (shot['type']!='return' or d['shots'][i-1]['type']=='split'):
     self.play(Euclid(board,tracks[i-1][::-1]),run_time=1.04)
   self.play(FadeIn(title,shift=.06*UP),FadeIn(caption),run_time=.48)
   self.bring_to_front(board)
   self.play(Euclid(board,track),run_time=3.45)
   self.play(FadeIn(eq,shift=.085*UP),run_time=.54)
   self.wait(.91);self.stops.append(round(float(self.time),3));self.wait(.4)
   prev=caption
  self.wait(1.2)
for group in 'ABC':
 for f in WORK.glob(group+'*.anim'):
  if f.stem[1:].isdigit():globals()[f.stem]=type(f.stem,(AngleFilm,),{'__module__':__name__})


