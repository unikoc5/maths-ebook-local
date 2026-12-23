from pathlib import Path
import sys,os
os.chdir(Path(__file__).resolve().parents[2]/'_scan/show14')
from matplotlib import mathtext,rcParams
rcParams['mathtext.fontset']='cm'
rcParams['text.color']='#153664'

import json
from PIL import Image
import numpy as np
for i,s in enumerate(json.loads(Path(sys.argv[1]+'.tex.json').read_text('utf8'))):
 f=f'{sys.argv[1]}-{i}.png'
 mathtext.math_to_image('$'+s+'$',f,dpi=480,color='black')
 im=Image.open(f).convert('RGBA')
 mask=np.array(im)
 mask[:,:,3]=np.minimum(255-mask[:,:,0],mask[:,:,3])
 mask[:,:,:3]=255
 im=Image.fromarray(mask)
 im.crop(im.getbbox()).save(f)
print('typeset',i+1)

