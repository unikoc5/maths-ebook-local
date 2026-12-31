import { S, T, H, tex, scene, clear, slider } from "../../engine/widgets/kit.js";
import { shell, stat } from "../../engine/widgets/studio.js";
import {box,range,row,unit,button,tabs,note,formula,groups,model} from "../../engine/widgets/jm00-model.js";

const SW=660;
const mkSlider=(label,min,max,value,step=1,unit="")=>slider({label,min,max,value,step,fmt:v=>v+unit,play:false});
const board=(...kids)=>box('j0-board',...kids);
function q1(){
 const values=[[7,6],[8,1],[17,7],[7,1],[1,3],[2,1]];
 const names=['\\frac76','8','2\\frac37','7','\\frac13','2'];
 let index=0,div=2;
 return model('How many wholes?','Choose a number. Inspect each strip as one whole, or arrange the whole numbers into equal rows.',draw=>{
  const [n,d]=values[index],whole=d===1;
  const picture=whole?[note('Group size'),tabs(range(n).map(j=>String(j+1)),div-1,k=>{div=k+1;draw()}),groups(n,div),note(n%div?n%div+' left over.':'Each row is full. '+div+' is a factor of '+n+'.')]:
    [...range(Math.ceil(n/d)).map(j=>row(...range(d).map(k=>unit(k+j*d<n?tex('\\frac1{'+d+'}'):'·',k+j*d<n?'':'off')))),
    note('Each strip has '+d+' equal parts. Grey parts are empty.')];
  return [tabs(names.map(v=>tex(v)),index,k=>{index=k;div=2;draw()}),
   board(...picture,note(whole?'Try rows of two for evenness. A prime has just two factors, 1 and itself.':index===2?'Two complete strips and part of another make a mixed number.':n>d?'The numerator counts more parts than one whole.':'The shaded parts fill less than one whole.'))];
 });
}
function q3(){
 let part=0,count=0;
 return model('Find the next numbers','Switch between counting numbers and primes. For primes, cross out the multiples of 2 and 3 in turn.',draw=>{
  const nums=range(part?10:6).map(i=>i+(part?11:1));
  return [tabs(['(a) Counting from 1','(b) Primes after 10'],part,j=>{part=j;count=0;draw()}),
   board(row(...nums.map(n=>{
    const removed=part&&((count>=1&&n%2===0)||(count>=2&&n%3===0));
    const highlight=part?count>=3&&[11,13,17].includes(n):n<=count;
    const tile=unit(n,removed?'off':highlight?'hot':'');
    if(removed)tile.style.textDecoration='line-through 3px #bc2852';
    return tile;
   })),note(part?'For 11 through 20, every composite number has 2 or 3 as a factor.':'The orange tiles show how far the count has reached.'),
    ...nums.filter(v=>part?count>=3&&[11,13,17].includes(v):v<=count).map(v=>row(String(v),groups(v,v)))),
   tabs(part?['Start','Remove multiples of 2','Remove multiples of 3','Group the first three']:['Start','One','Two','Three'],count,k=>{count=k;draw()})];
 });
}
function q12(){
 let children=10;
 return model('Share the exercise books','Each blue packet is one round of handing out a book to every child. Compare the orange leftovers with the question.',draw=>{
  const slider=mkSlider('Children',9,22,children);
  slider.on(v=>{children=v;render()});
  const display=board();
  function render(){
   display.replaceChildren(...[[50,8],[57,1]].flatMap(([n,target])=>[
    H('strong',{},[n+' books · '+Math.floor(n/children)+' rounds']),groups(n,children),
    note('Left over '+n%children+'   ·   Looking for '+target)]));
  }
  render();return [display,slider.el,note('Eight books remain in the first case, so there must be more than eight children.')];
 });
}
function factorPicker(common){
 let part=0,selected=0;
 const sets=common?[[54,90,126],[72,96,144]]:[[10,20,25],[27,45,54]];
 return model(common?'Which copies do all three share?':'How many copies cover all three?',common?
 'Choose a prime. Follow the columns that are filled in every row.':'Choose a prime. Follow the longest row so every number has enough copies.',draw=>{
  const ns=sets[part],primes=[2,3,5,7].filter(p=>ns.some(n=>n%p===0)),p=primes[selected];
  const powers=ns.map(n=>{let k=0;while(n%p===0){n/=p;k++}return k});
  const keep=(common?Math.min:Math.max)(...powers),max=Math.max(...powers);
  const table=box('j0-matrix');
  table.style.gridTemplateColumns='50px repeat('+max+',minmax(32px,52px)) 65px';
  ns.forEach((n,j)=>{
    table.append(H('strong',{},[n]),...range(max).map(k=>unit(k<powers[j]?p:'–',k>=powers[j]?'off':k<keep?'':'hot')),tex('\\times '+n/p**powers[j]));
  });
  return [tabs(sets.map((ns,i)=>(i?'(b) ':'(a) ')+ns.join(', ')),part,k=>{part=k;selected=0;draw()}),
   tabs(primes.map(v=>'Factor '+v),selected,k=>{selected=k;draw()}),
   board(table,note('The last column is the factor left after all copies of '+p+' are removed.'),
    row(common?'In every row':'Longest row',...range(keep).map(()=>unit(p)),keep===0?'No shared copy':''),
    note(common?'An orange tile has no partner in at least one row.':'Shorter rows use only some of these copies.'))];
 });
}
const q19=()=>factorPicker(true),q20=()=>factorPicker(false);
function q24(){
 return model('Pack identical boxes','Change the number of boxes. Each row shows one box and any items that could not be shared.',()=>{
  const boxes=mkSlider('Boxes',1,18,6),pens=mkSlider('Pens per box',0,12,0);
  const picture=board();
  function render(){
   const b=boxes.get(),p=pens.get(),totals=[36,84,108],fits=totals.every(n=>n%b===0);
   pens.el.hidden=!fits;pens.el.style.display=fits?'':'none';
   const count=totals.reduce((s,n)=>s+Math.floor(n/b),0);
   picture.replaceChildren(...totals.map((n,i)=>{
    const name=['Erasers','Pencils','Rulers'][i],per=Math.floor(n/b);
    const items=box('j0-bar',...range(per).map(()=>H('span',{style:'width:11px;height:'+[14,26,34][i]+'px;background:'+['#244cb1','#b95109','#7448af'][i]+';border-radius:3px'})));
    return box('',note(name+' · '+per+' per box · '+n%b+' left over'),items);
   }));
   if(fits)picture.append(row(...range(p).map(()=>unit('✎','hot'))),note((count+p)+' of 25 spaces used per box · '+b+' boxes to fill'));
   else picture.append(note('Set aside the leftovers before adding pens.'));
  }
  boxes.on(()=>pens.set(0));pens.on(render);render();return [boxes.el,picture,pens.el];
 });
}


function q11() {
  const { root, stage } = shell("🌳 Fence Spacing", "cut", [
    "Slide interval ", tex("d"), " to plant trees around the ", tex("108\\text{ m} \\times 144\\text{ m}"),
    " garden. Hunt for the ", H("b", {}, ["widest equal interval"]), " (least trees)!",
  ]);
  const svg = scene(SW, 250);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const dSl = mkSlider("Spacing d", 6, 48, 12, 1, " m");
  const presets = H("div", { class: "x2-row" });
  for (const v of [6, 12, 18, 24, 36, 48]) {
    const b = H("button", { class: "x2-btn sm", type: "button" }, [`${v} m`]);
    b.onclick = () => dSl.set(v);
    presets.append(b);
  }
  const statsSlot = H("div", { class: "x2-stats" });
  stage.append(canvas, H("div", { class: "x2-between" }, [dSl.el, presets]), statsSlot);

  function render() {
    clear(svg);
    const d = dSl.get();
    const okW = 108 % d === 0, okL = 144 % d === 0, ok = okW && okL, best = d === 36;
    const x0 = 210, y0 = 42, rw = 240, rh = 180;
    S("rect", { x: x0, y: y0, width: rw, height: rh, rx: 8, fill: best ? "#e1e9ff" : ok ? "#f5f7fe" : "#fff7ed", stroke: ok ? "#7545b2" : "#d97706", "stroke-width": best ? 4 : 2.6 }, svg);
    T(svg, x0 + rw / 2, y0 - 14, "Width = 144 m", { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    T(svg, x0 - 14, y0 + rh / 2 + 5, "108 m", { "text-anchor": "end", "font-size": 14, "font-weight": 800, fill: "#0f172a" });
    const drawSide = (sx, sy, ex, ey, total, fits) => {
      const steps = Math.floor(total / d);
      for (let i = 0; i <= steps; i++) {
        const f = Math.min(1, (i * d) / total);
        const px = sx + (ex - sx) * f, py = sy + (ey - sy) * f;
        S("circle", { cx: px, cy: py, r: Math.min(d*.72,8), fill: fits ? "#7545b2" : "#d97706", stroke: "#fff", "stroke-width": 2 }, svg);
      }
      if (!fits) {
        const rem = total % d;
        S("line", { x1: ex - ((ex - sx) * rem) / total, y1: ey - ((ey - sy) * rem) / total, x2: ex, y2: ey, stroke: "#e11d48", "stroke-width": 6, "stroke-linecap": "round" }, svg);
      }
    };
    drawSide(x0, y0, x0 + rw, y0, 144, okL);
    drawSide(x0 + rw, y0, x0 + rw, y0 + rh, 108, okW);
    drawSide(x0 + rw, y0 + rh, x0, y0 + rh, 144, okL);
    drawSide(x0, y0 + rh, x0, y0, 108, okW);
    const trees = ok ? 2 * (108 / d + 144 / d) : null;
    T(svg, x0 + rw / 2, y0 + rh / 2 - 4, ok ? `${trees} trees planted!` : "⚠ Uneven gap!", { "text-anchor": "middle", "font-size": 21, "font-weight": 800, fill: ok ? "#2547aa" : "#be123c" });
    T(svg, x0 + rw / 2, y0 + rh / 2 + 20, ok ? `${144 / d} × ${108 / d} gaps (interval ${d} m)` : `Leftover red gaps: ${108 % d} m & ${144 % d} m`, { "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: "#475569" });
    statsSlot.replaceChildren(
      stat("108 ÷ " + d, okW ? `${108 / d} gaps ✓` : `${Math.floor(108 / d)}...${108 % d} ✗`, okW ? "em" : "coral"),
      stat("144 ÷ " + d, okL ? `${144 / d} gaps ✓` : `${Math.floor(144 / d)}...${144 % d} ✗`, okL ? "em" : "coral"),

    );
  }
  dSl.on(render); render();
  return root;
}

function q21() {
  const { root, stage } = shell("🚆 Train Timeline", "match", [
    "Trains arrive every ", tex("12"), ", ", tex("30"), " & ", tex("36\\text{ min}"),
    " from ", H("b", {}, ["8:00 a.m."]), ". Play or scrub to watch all 3 locomotives line up!",
  ]);
  const svg = scene(SW, 224);
  svg.classList.add("x2-svg");
  const canvas = H("div", { class: "x2-canvas" }, [svg]);
  const tSl = mkSlider("Minutes after 8:00", 0, 216, 0, 6, " min");
  const playB = H("button", { class: "x2-btn primary sm" }, ["▶ Play"]);
  const nextB = H("button", { class: "x2-btn amb sm" }, ["+6 min"]);
  const jumpB = H("button", { class: "x2-btn em sm" }, ["Restart at 8:00"]);
  const statsSlot = H("div", { class: "x2-stats" });
  stage.append(canvas, H("div", { class: "x2-between" }, [tSl.el, H("div", { class: "x2-row" }, [playB, nextB, jumpB])]), statsSlot);

  let timer = null;
  const stop = () => { if (timer) { clearInterval(timer); timer = null; playB.textContent = "▶ Play"; } };
  playB.onclick = () => {
    if (timer) return stop();
    playB.textContent = "❚❚ Pause";
    timer = setInterval(() => {
      if (!svg.isConnected) return stop();
      const nxt = tSl.get() + 6;
      if (nxt > 216) return stop();
      tSl.set(nxt);
      if (nxt === 180) stop();
    }, 400);
  };
  nextB.onclick = () => tSl.set(Math.min(216, tSl.get() + 6));
  jumpB.onclick = () => { stop(); tSl.set(0); };
  const fmtTime = (m) => `${8 + Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} a.m.`;

  function render() {
    clear(svg);
    const t = tSl.get(), x0 = 96, x1 = SW - 34, w = x1 - x0;
    const allHit = t > 0 && t % 12 === 0 && t % 30 === 0 && t % 36 === 0;
    const curX = x0 + (t / 216) * w;
    if (allHit) S("rect", { x: curX - 18, y: 36, width: 36, height: 162, rx: 12, fill: "#e1e9ff", opacity: 0.85 }, svg);
    T(svg, SW / 2, 24, `Station Clock: ${fmtTime(t)}  (+${t} min)`, { "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: allHit ? "#2547aa" : "#0f172a" });
    S("line", { x1: curX, y1: 36, x2: curX, y2: 196, stroke: allHit ? "#7545b2" : "#e11d48", "stroke-width": 2.6, "stroke-dasharray": "5,4" }, svg);
    for (const [lbl, step, y, col] of [["Plat A", 12, 62, "#2563eb"], ["Plat B", 30, 118, "#d97706"], ["Plat C", 36, 174, "#7545b2"]]) {
      T(svg, x0 - 14, y + 4, lbl, { "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: "#0f172a" });
      T(svg, x0 - 14, y + 18, `every ${step}m`, { "text-anchor": "end", "font-size": 10.5, "font-weight": 700, fill: "#64748b" });
      S("line", { x1: x0, y1: y, x2: x1, y2: y, stroke: "#cbd5e1", "stroke-width": 4, "stroke-linecap": "round" }, svg);
      // Progress ribbon
      S("line", { x1: x0, y1: y, x2: curX, y2: y, stroke: col, "stroke-width": 5, "stroke-linecap": "round", opacity: 0.45 }, svg);
      for (let m = 0; m <= 216; m += step) {
        const mx = x0 + (m / 216) * w, hit = m === t;
        S("circle", { cx: mx, cy: y, r: hit ? 10 : 5, fill: hit ? col : (m < t ? col : "#fff"), stroke: col, "stroke-width": hit ? 3 : 2 }, svg);
        if (hit) T(svg, mx, y - 14, "🚆", { "text-anchor": "middle", "font-size": 15 });
      }
    }
    for (let m = 0; m <= 216; m += 60) {
      T(svg, x0 + (m / 216) * w, 214, fmtTime(m).replace(" a.m.", ""), { "text-anchor": "middle", "font-size": 11.5, "font-weight": 700, fill: "#475569" });
    }
    statsSlot.replaceChildren(
      stat("Plat A (12m)", t % 12 === 0 ? "ARRIVED ✓" : `in ${12 - (t % 12)}m`, t % 12 === 0 ? "em" : "blue"),
      stat("Plat B (30m)", t % 30 === 0 ? "ARRIVED ✓" : `in ${30 - (t % 30)}m`, t % 30 === 0 ? "em" : ""),
      stat("Plat C (36m)", t % 36 === 0 ? "ARRIVED ✓" : `in ${36 - (t % 36)}m`, t % 36 === 0 ? "em" : "teal"),
    );
  }
  tSl.on(render); render();
  root.stopClock=stop;
  return root;
}

function q25(){
  const stages = [
    { tex: "\\dfrac{1}{1 + \\dfrac{1}{1 + \\dfrac{1}{\\color{#be4700}{1 + \\tfrac{1}{2}}}}}", want: "add", noteTex: "1 + \\tfrac{1}{2} = \\tfrac{3}{2}" },
    { tex: "\\dfrac{1}{1 + \\dfrac{1}{1 + \\color{#be4700}{\\dfrac{1}{\\tfrac{3}{2}}}}}", want: "flip", noteTex: "1 \\div \\tfrac{3}{2} = \\tfrac{2}{3}" },
    { tex: "\\dfrac{1}{1 + \\dfrac{1}{\\color{#be4700}{1 + \\tfrac{2}{3}}}}", want: "add", noteTex: "1 + \\tfrac{2}{3} = \\tfrac{5}{3}" },
    { tex: "\\dfrac{1}{1 + \\color{#be4700}{\\dfrac{1}{\\tfrac{5}{3}}}}", want: "flip", noteTex: "1 \\div \\tfrac{5}{3} = \\tfrac{3}{5}" },
    { tex: "\\dfrac{1}{\\color{#be4700}{1 + \\tfrac{3}{5}}}", want: "add", noteTex: "1 + \\tfrac{3}{5} = \\tfrac{8}{5}" },
    { tex: "\\color{#be4700}{\\dfrac{1}{\\tfrac{8}{5}}}", want: "flip", noteTex: "1 \\div \\tfrac{8}{5} = \\tfrac{5}{8}" },
    { tex: "\\color{#2549ab}{\\dfrac{5}{8}}", want: "done", noteTex: "\\tfrac{5}{8}" },
  ];
 let index=0;
 return model('Work from the inside out','Follow the orange part of the fraction. Add one whole or swap numerator and denominator as the outside operation changes.',draw=>{
  const stage=stages[index],previous=stages[index-1];
  const pair=[[1,2],[3,2],[2,3],[5,3],[3,5],[8,5],[5,8]][index];
  return [board(formula(stage.tex),previous?formula(previous.noteTex):note('Begin with one half.'),
   row('Numerator',...range(pair[0]).map(()=>unit('•','hot'))),row('Denominator',...range(pair[1]).map(()=>unit('•')))),
   row(button('Back',()=>{index--;draw()},undefined,index===0),
   button(stage.want==='flip'?'Take the reciprocal':stage.want==='add'?'Add one whole':'Start again',()=>{index=(index+1)%stages.length;draw()},true))];
 });
}
export const WIDGETS={q1,q3,q11,q12,q19,q20,q21,q24,q25};
export const hasGraphic=id=>Object.hasOwn(WIDGETS,id);
export function mountGraphic(id,root) {
 if(!hasGraphic(id))return;
 const el=WIDGETS[id]();root.append(el);
 return el.stopClock;
}
