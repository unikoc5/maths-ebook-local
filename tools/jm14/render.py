import sys,json,subprocess,shutil,time
from pathlib import Path
from manim import tempconfig
sys.path.insert(0,str(Path('tools/manim').resolve()))
import jm14_guides as g
D=g.WORK
ids=[]
for stem in sys.argv[1:]:
 if stem in ['A','B','C']:ids.extend(sorted(f.stem for f in D.glob(stem+'*.anim') if f.stem[1:].isdigit()))
 else:ids.append(stem)
if not ids:raise SystemExit('Generate frames with compile.cjs first, then pass A, B, C or individual lesson IDs.')
for code in ids:
 start=time.time()
 with tempconfig(dict(media_dir=str(D/'films'),pixel_width=1440,pixel_height=810,frame_rate=24,verbosity='ERROR',progress_bar='none',disable_caching=True,output_file=code)):
  scene=getattr(g,code)()
  scene.render()
  f=D/(code+'.mp4')
  shutil.copyfile(scene.renderer.file_writer.movie_file_path,f)
  subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(scene.stops[0]),'-i',str(f),'-frames:v','1',str(f.with_suffix('.jpg'))],check=True)
  (D/(code+'.stops')).write_text(json.dumps(scene.stops[:-1]))
  print(code,round(time.time()-start,1),f.stat().st_size,flush=True)
