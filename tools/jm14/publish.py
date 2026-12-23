"""Publish only the three JM14 demonstration layers. Never regenerate solutions or page layouts."""
import json,shutil,re,sys,subprocess
from pathlib import Path
HERE=Path(__file__).resolve().parent
root=HERE.parents[1]
work=root/'_scan/show14'
backup=work/'old'
def read(p):return p.read_text('utf8')
def put(p,s):p.write_text(s,'utf8')
labs={}
for k in 'abc':
 book=root/('books/jm14'+k)
 prev=backup/k
 prev.mkdir(parents=True,exist_ok=True)
 for name in ['book.json','widgets.js']:
  if not (prev/name).exists():shutil.copy2(book/name,prev/name)
 info=json.loads(read(book/'book.json'))
 files=['model.js',k+'.js','scene.js','studio.js']
 js='\n'.join(read(HERE/f) for f in files).replace('__STUDIO_STYLES__',read(HERE/'studio.css')).replace('__VOLUME__',k.upper())
 subprocess.run(['node','--input-type=module','--check'],input=js.encode(),check=True)
 assert 'ROUND 1' not in js and 'data:image/' not in js
 put(book/'widgets.js',js)
 for g in info['guides']:
  key=k.upper()+g['q'][1:]
  stamp='media/guide-'+g['q']+'-studio'
  if 'ui' not in sys.argv:
   for fld,extension in [('src','.mp4'),('poster','.jpg')]:
    old=book/g[fld]
    dest=book/(stamp+extension)
    if old!=dest and old.exists():
     assert old.resolve().parent==(book/'media').resolve() and old.name=='guide-'+g['q']+extension
     assert not (prev/old.name).exists()
     old.replace(prev/old.name)
    src=work/(key+extension)
    if not dest.exists() or src.stat().st_mtime>dest.stat().st_mtime:shutil.copy2(src,dest)
    g[fld]=stamp+extension
   g['stops']=json.loads(read(work/(key+'.stops')))
  m=re.search("lesson\\('"+key+"','([^']+)'",js)
  assert m,key
  labs[key]=m[1]
 if 'ui' not in sys.argv:put(book/'book.json',json.dumps(info,indent=2,ensure_ascii=False))
 assert sum(1 for x in (book/'media').glob('guide-q*.mp4'))==len(info['guides'])
print(len(labs),'classroom demonstrations')
shelf=root/'jm14.html'
if not (backup/'jm14.html').exists():shutil.copy2(shelf,backup/'jm14.html')
old=read(shelf)
if '<section id="studio14">' in old:
 old=re.sub(r'\s*<style>\s*#studio14\{.*?</script>', '',old,count=1,flags=re.S)
if (HERE/'feature.html').exists():
 feature=read(HERE/'feature.html').replace('__LESSONS__',json.dumps(labs,ensure_ascii=False))
 new=old.replace('interactive challenges','interactive constructions').replace('<main>', '<main>\n'+feature)
 put(shelf,new)
