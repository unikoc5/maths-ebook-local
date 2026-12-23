"""Build a self-contained teacher edition, including all 36 offline films."""
from pathlib import Path
import base64,json,os,re,subprocess
base=Path(__file__).resolve().parent
os.chdir(base.parents[1])
def read(f):return Path(f).read_text('utf8')
def data(f,mime):return 'data:'+mime+';base64,'+base64.b64encode(Path(f).read_bytes()).decode()
fonts=Path('vendor/katex')
def insert(m):
 p=fonts/m[1]
 return 'url('+data(p,'font/'+p.suffix[1:])+')'
css=re.sub(r'url\(["\']?([^"\')]+)["\']?\)',insert,read(fonts/'katex.min.css'))
html='''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Angle Studio · JM14 A, B &amp; C</title><style>'''+css+read('engine/styles.css')+'''
#catalog14{position:fixed;inset:0;background:#f2f6f9;color:#132e48;overflow:auto;padding:24px;z-index:56}
#catalog14 main{max-width:1350px;margin:12px auto}
#catalog14 header{display:flex;align-items:center;justify-content:space-between;gap:14px}
#catalog14 strong{font-size:14px;letter-spacing:2px;color:#006c5d}
#catalog14 h1{font-size:32px;margin:6px 0 8px;line-height:1.1}
#catalog14 h2{font-size:19px;margin:14px 0}
#catalog14 section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:24px}
#catalog14 button{display:flex;align-items:center;gap:12px;background:white;border:1px solid #dbe6eb;border-radius:10px;text-align:left;width:100%;padding:11px 13px;margin:6px 0;font-size:15px;font-weight:600;color:#18374e;cursor:pointer;white-space:normal;line-height:1.24}
#catalog14 button:hover{border-color:#007666;color:#046457}
#catalog14 header button{background:#006c5d;color:white;width:auto;padding:13px 17px}
#catalog14 button b{color:#006953;min-width:34px}
#catalog14 button[aria-current=true]{background:#dff6ee;border-color:#84c8b4}
#catalog14[hidden]{display:none}
.gd-modal{z-index:80;background:#071322e8}
.gd-card{width:min(1540px,100%,calc((100dvh - 125px)*var(--ar)))}
@media(max-width:650px){.gd-seek{width:40px}.gd-bar{gap:4px}.gd-slide{min-width:64px}.gd-card header{gap:3px;flex-wrap:wrap}.gd-time{display:none}}
@media(max-height:510px){.gd-card{width:min(100%,calc((100dvh - 102px)*var(--ar)))}.gd-card header{padding:3px}}
</style></head><body><div id="graphic" class="drawer open"><div id="graphic-body" class="drawer-body"></div></div>
<div id="catalog14" hidden><main><header><div><strong>ANGLE STUDIO &nbsp; / &nbsp; JM14</strong><h1>Choose a demonstration</h1></div><button id="resume14">Back</button></header><section></section></main></div>
<script src="'''+data(fonts/'katex.min.js','text/javascript')+'"></script>\n'
guides={}
for k in 'abc':
 book=Path('books/jm14'+k)
 for g in json.loads(read(book/'book.json'))['guides']:
  key=k.upper()+g['q'][1:]
  guides[key]={'stops':g['stops'],'src':key,'poster':data(book/g['poster'],'image/jpeg')}
  html+=f'<script type="application/octet-stream" id="clip{key}">'+base64.b64encode((book/g['src']).read_bytes()).decode()+'</script>\n'
assert len(guides)==36
guide=read('engine/viewer/guide.js').split('\n',1)[1].replace('export function','function')
guide=guide.replace('BOOK_DIR + guide.poster','guide.poster').replace('BOOK_DIR + guide.src','loadClip(guide.src)').replace('}: solution guide','} · Manim')
guide=guide.replace('localStorage.getItem(STEP_KEY)','preference').replace('localStorage.setItem(STEP_KEY, stepping() ? "off" : "on");','preference=stepping()?"off":"on";')
js="let preference='on',objectUrl=null;\nconst GUIDE_BY_ID="+json.dumps(guides)+";\n"+guide+'''
function loadClip(id){
 const raw=atob(document.getElementById('clip'+id).textContent);
 const bytes=new Uint8Array(raw.length);
 for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j);
 if(objectUrl)URL.revokeObjectURL(objectUrl);
 return objectUrl=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}))
}
'''
js+='\n'.join(read(base/f) for f in ['model.js','a.js','b.js','c.js','scene.js','studio.js']).split('// Lesson links')[0]
js=js.replace('__STUDIO_STYLES__',read(base/'studio.css')).replace('__VOLUME__','A').replace('export function','function')
js=js.replace("button('close','close','','Return to the book',true)","button('close','contents','Contents','Browse 36 demonstrations',true)")
js=js.replace("const glyph={","""const glyph={contents:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',""")
js=js.replace("case 'close':exit();break;","case 'close':stop();note();if(document.fullscreenElement===view)document.exitFullscreen()?.catch(()=>{});browse14(item.id);break;")
js=js.replace("""document.querySelector('[data-act="guide"][data-q="q'+item.id.slice(1)+'"]')?.click();""","openGuide(item.id,'JM14 '+item.id);")
js=js.replace("if(!drawer?.classList.contains('open')","if(!menu.hidden||!drawer?.classList.contains('open')")
js+="""
const menu=document.getElementById('catalog14'),body14=document.getElementById('graphic-body');
mountGraphic('q3',body14);
const pick14=body14.querySelector('.lesson');
function change14(id){
 if(id!==pick14.value&&cases[id]){pick14.value=id;pick14.dispatchEvent(new Event('change'))}
 menu.hidden=true;body14.removeAttribute('inert');body14.querySelector('.j14studio').focus({preventScroll:true})
}
function browse14(id){
 menu.hidden=false;body14.setAttribute('inert','');
 for(let b of menu.querySelectorAll('[data-jump]'))b.setAttribute('aria-current',String(b.dataset.jump===id));
 menu.querySelector('[aria-current=true]').focus()
}
for(const [k,name] of [['A','Angles in triangles'],['B','Equal sides and symmetry'],['C','Polygons and turns']]){
 const group=document.createElement('div');
 group.innerHTML='<h2>'+k+' &nbsp; '+name+'</h2>';
 for(const item of Array.from(pick14.options).filter(op=>op.value[0]===k)){
  const b=document.createElement('button');b.dataset.jump=item.value;
  b.innerHTML='<b>'+item.value+'</b>'+cases[item.value].title;b.onclick=()=>change14(item.value);group.append(b)
 }
 menu.querySelector('section').append(group)
}
document.getElementById('resume14').onclick=()=>change14(pick14.value);
menu.onkeydown=e=>{if(e.key==='Escape')change14(pick14.value)};
const param=location.hash.slice(1).toUpperCase();
if(cases[param])change14(param);
"""
assert 'openGuide(item.id' in js and '</script' not in js
subprocess.run(['node','--input-type=module','--check'],input=js.encode(),check=True)
out=Path('JM14-Angle-Studio.html')
out.write_text(html+'<script type="module">\n'+js+'</script></body></html>',encoding='utf8')
print(out,out.stat().st_size)
