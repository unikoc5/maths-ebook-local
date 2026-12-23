"""JM13, Manim CE. Build the typeset atlas first (tools/jm13/typeset.py).
A step has its own motion, a reading interval, and a separate end stop.
"""
from pathlib import Path
import sys
import numpy as np
from manim import Scene,ImageMobject,Animation,linear,config
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'jm13'))
from board import Board,BOOK,WORK
class Derive(Animation):
 def __init__(self,board,index,layer=None):
  self.board=board
  self.index=index
  self.seconds=board.timings[index][0]
  self.target=layer
  super().__init__(layer,rate_func=linear,run_time=self.seconds,suspend_mobject_updating=False)
 def interpolate_mobject(self,alpha):
  self.picture=self.board.frame(self.index,alpha*self.seconds)
  if self.target is not None:self.target.pixel_array=np.asarray(self.picture.convert('RGBA'))
class Algebra(Scene):
 def construct(self):
  board=Board(type(self).__name__)
  layer=ImageMobject(np.asarray(board.frame(0,0)))
  layer.width=config.frame_width
  self.add(layer);self.stops=[]
  for i,(duration,reading) in enumerate(board.timings):
   self.play(Derive(board,i,layer))
   self.wait(reading*.65)
   self.stops.append(round(float(self.time),3))
   self.wait(reading*.35)
for key in BOOK:
 globals()[key]=type(key,(Algebra,),{'__module__':__name__})
