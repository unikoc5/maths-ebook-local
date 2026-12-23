from pathlib import Path
import re,json,subprocess
root=Path(__file__).resolve().parents[2]
s=(root/'JM14-Angle-Studio.html').read_text('utf8')
pre,script=s.split('<script type="module">')
pre=pre.split('<script type="application/octet-stream"')[0]
pre=re.sub('<script src="data:text/javascript;.*?</script>', '<script src="vendor/katex/katex.min.js"></script>',pre,flags=re.S)
pre=pre[:pre.index('<style>')]+'<link rel="stylesheet" href="vendor/katex/katex.min.css"><link rel="stylesheet" href="engine/styles.css"><style>'+pre[pre.index('#catalog14{'):]
script=script.split('</script>')[0]
guides={}
for k in 'abc':
 d=root/'books'/('jm14'+k)
 for g in json.loads((d/'book.json').read_text('utf8'))['guides']:
  key=k.upper()+g['q'][1:]
  guides[key]={'stops':g['stops']}
  for fld in ['src','poster']:
   f=d/g[fld]
   assert f.stat().st_size>100
   guides[key][fld]=f.relative_to(root).as_posix()
assert len(guides)==36
script=re.sub(r'const GUIDE_BY_ID=.*?;\n','const GUIDE_BY_ID='+json.dumps(guides)+';\n',script,count=1)
script=re.sub(r'function loadClip\(id\).*?\n\}', 'function loadClip(id){return id}',script,flags=re.S)
script='(()=>{\n'+script+'\n})();'
subprocess.run(['node','--check'],input=script.encode(),check=True)
assert 'data:video' not in pre and 'base64,' not in script
out=root/'Open-JM14.html'
out.write_text(pre+'<script>'+script+'</script></body></html>',encoding='utf8')
print(out.stat().st_size, len(guides))
for x in ('vendor/katex/katex.min.js','engine/styles.css','vendor/katex/katex.min.css','books/jm14a/JM14A.html','books/jm14b/JM14B.html','books/jm14c/JM14C.html'):
 assert (root/x).exists()
