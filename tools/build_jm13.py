from pathlib import Path
import re,json,base64,posixpath
import argparse
parser=argparse.ArgumentParser(description='Package one JM13 classroom edition as offline HTML')
parser.add_argument('book',choices=['jm13a','jm13b','jm13c','jm13d'])
book=parser.parse_args().book
V=Path('books')/book
D=Path(__file__).parent
def read(p):return Path(p).read_text(encoding='utf8')
def data(t,b):return 'data:'+t+';base64,'+base64.b64encode(b).decode()
def file(p):return data({'.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.jpg':'image/jpeg','.js':'text/javascript'}[p.suffix],p.read_bytes())
def css(p):return re.sub(r'url\(["\']?([^"\'\)]+)["\']?\)',lambda m:"url("+file(Path(p).parent/m[1])+")",read(p))
mods={}
def pack(path):
 if path in mods:return
 mods[path]=''
 code=read(path)
 if path=='engine/book.js':
  code='export const BOOK_ID="'+V.name+'" , BOOK_DIR="", BOOK='+read(V/'book.json')+';\n'+code[code.index('/** Prefix'):]
  code=code.replace('new URL("solutions.js", moduleDir).href','"book-solutions"').replace('new URL("widgets.js?v=drag", moduleDir).href','"book-widgets"')
  code=code[:code.index('export function pageImage')]+'export function pageImage(n){return window.JM13.pages[n-1]}'
 if path=='engine/viewer/app.js':
  code=re.sub('state.layout = await fetch.*','state.layout = window.JM13.layout;',code).replace('location.protocol.startsWith("http")','false')
 if path=='engine/viewer/guide.js':
  code=code.replace('BOOK_DIR + guide.poster','window.JM13.media[guide.poster]').replace('BOOK_DIR + guide.src','window.JM13.media[guide.src]')
 if path.endswith('infographic.js'):code=re.sub('const css = .*?document.head.append\\(css\\);','',code,flags=re.S)
 def spec(m):
  f=posixpath.normpath(posixpath.join(posixpath.dirname(path),m[2]))
  pack(f)
  return m[1]+'"jm/'+f+'"'
 if not path.startswith('vendor/'):code=re.sub(r'(\bfrom\s+|\bimport\()["\'](\.\.?/[^"\'?]+)(?:\?[^"\']*)?["\']',spec,code)
 mods[path]=data('text/javascript',code.encode())
pack('engine/viewer/app.js')
for name in ['solutions','widgets']:pack(V.as_posix()+'/'+name+'.js')
imports={'jm/'+p:v for p,v in mods.items()}
for name in ['solutions','widgets']:imports['book-'+name]=imports.pop('jm/'+V.as_posix()+'/'+name+'.js')
html=re.sub('<link .*?>','',read('reader.html'))
html=html.replace('href="./" title="Back to the library"','href="#p1" title="First page"')
html=html.replace('</head>','<style>'+css('vendor/katex/katex.min.css')+css('engine/styles.css')+'</style></head>')
html=html[:html.index('<script src="vendor/katex')]
html+='<script src="'+file(Path('vendor/katex/katex.min.js'))+'"></script>\n'
html+='<script>window.JM13={layout:'+read(V/'layout.json')+',pages:'+json.dumps([file(f) for f in sorted((V/'pages').glob('*.jpg'))])+'}</script>\n'
media={'media/'+p.name:data('video/mp4' if p.suffix=='.mp4' else 'image/jpeg',p.read_bytes()) for p in (V/'media').glob('guide-q*')}
html+='<script>window.JM13.media='+json.dumps(media)+""";
// Decode a film only on first playback. Reuse its seekable URL on later visits.
for (const [key,src] of Object.entries(window.JM13.media)) {
  if (!key.endsWith(".mp4")) continue;
  Object.defineProperty(window.JM13.media,key,{configurable:true,get(){
    const b=atob(src.split(",")[1]), bytes=new Uint8Array(b.length);
    for(let i=0;i<b.length;i++) bytes[i]=b.charCodeAt(i);
    const url=URL.createObjectURL(new Blob([bytes],{type:"video/mp4"}));
    Object.defineProperty(this,key,{value:url});
    return url;
  }});
}
</script>"""
html+='<script type="importmap">'+json.dumps({'imports':imports})+'</script><script type="module">import "jm/engine/viewer/app.js"</script>\n'
(V/(book.upper()+'.html')).write_text(html+'</body></html>',encoding='utf8')
