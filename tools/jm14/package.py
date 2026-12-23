from pathlib import Path
import json,zipfile,hashlib,subprocess,re,base64
files=[Path('jm14.html')]
for k in 'abc':
 d=Path('books/jm14'+k)
 b=json.loads((d/'book.json').read_text('utf8'))
 f=d/(d.name.upper()+'.html')
 s=f.read_text('utf8')
 files.extend([f,d/'pages/p01.jpg'])
 assert 'file:///' not in s and 'C:/Users/' not in s
 for page in sorted((d/'pages').glob('*.jpg')):
  assert base64.b64encode(page.read_bytes()).decode() in s
 for g in b['guides']:
  mp=d/g['src']
  dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(mp)]))
  assert 0<min(g['stops'])<max(g['stops'])<dur
  for key in ['src','poster']:assert base64.b64encode((d/g[key]).read_bytes()).decode() in s
 imports=json.loads(s.split('<script type="importmap">')[1].split('</script>')[0])["imports"];assert d.name in base64.b64decode(imports["jm/engine/book.js"].split(",")[1]).decode()
 print(d.name,'OK')
z=Path('JM14-ABC.zip')
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=5) as out:
 for f in files:out.write(f,f.as_posix())
with zipfile.ZipFile(z) as out:
 assert out.testzip()==None
 print(z.stat().st_size,out.namelist())

