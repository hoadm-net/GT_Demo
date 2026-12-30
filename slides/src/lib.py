# Bộ sinh slide cho artifact Slides: mỗi deck là một thư mục <root>/project/{deck.json,deck.css,slides/*.html}
import math, json, os, html
INK='#16233A'; SOFT='#46536A'; BG='#F8F7F3'; BLUE='#1864AB'; ORANGE='#C2410C'; GREEN='#2B8A3E'; EDGE='#7A8699'
FILL={'':('#E7F1FB',BLUE),'g':('#E3F4E7',GREEN),'o':('#FDEBDD',ORANGE),'n':('#FFFFFF','#7A8699'),'d':('#22344F','#74C0FC')}
ECOL={'':(EDGE,4),'o':(ORANGE,6),'g':(GREEN,6),'b':(BLUE,6),'x':('#B6BFCC',3),'d':('#5B7396',4)}

CSS = '''
body { font-family: 'Inter', Arial, sans-serif; }
section { padding: 128px 128px 160px; background: #F8F7F3; color: #46536A; font-size: 34px; line-height: 1.4; counter-increment: page; }
p, h1, h2, h3, ul, ol { margin: 0; }
h1, h2, h3 { font-family: 'Be Vietnam Pro', Arial, sans-serif; color: #16233A; }
h1 { font-size: 104px; font-weight: 700; line-height: 1.1; }
h2 { font-size: 60px; font-weight: 700; line-height: 1.1; margin: 8px 0 40px; }
h3 { font-size: 44px; font-weight: 600; line-height: 1.2; }
.eyebrow { font-size: 24px; font-weight: 600; color: #1864AB; letter-spacing: 2px; }
.lead { font-size: 44px; line-height: 1.3; color: #16233A; }
.row { display: flex; gap: 64px; align-items: flex-start; }
.col { flex: 1; display: flex; flex-direction: column; gap: 24px; }
.stack { display: flex; flex-direction: column; gap: 24px; }
.center { align-items: center; }
.card { background: #FFFEFB; border: 2px solid #DDE3EA; border-radius: 20px; padding: 28px 32px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; }
.card .note { font-size: 26px; color: #46536A; }
.num { font-family: 'Be Vietnam Pro', Arial, sans-serif; font-size: 44px; font-weight: 700; color: #1864AB; }
.formula { font-family: 'Be Vietnam Pro', Arial, sans-serif; font-size: 44px; font-weight: 600; color: #16233A; }
.big { font-family: 'Be Vietnam Pro', Arial, sans-serif; font-size: 104px; font-weight: 700; line-height: 1.1; color: #F8F7F3; }
.cap { font-size: 26px; color: #46536A; text-align: center; }
.small { font-size: 26px; }
.list { padding-left: 40px; display: flex; flex-direction: column; gap: 14px; }
.ink { color: #16233A; }
.blue { color: #1864AB; } .orange { color: #C2410C; } .green { color: #2B8A3E; }
table { font-size: 34px; color: #46536A; }
.roomy td, .roomy th { padding: 22px 24px; }
th { background: #E6ECF3; color: #16233A; font-weight: 600; }
.foot { position: absolute; left: 128px; bottom: 64px; width: 900px; font-size: 24px; color: #5F6B7E; }
.pg { position: absolute; right: 128px; bottom: 64px; width: 120px; text-align: right; font-size: 24px; color: #5F6B7E; }
.pg::after { content: counter(page); }
.graph { position: relative; flex: none; }
.graph .v { position: absolute; width: 72px; height: 72px; line-height: 72px; text-align: center; font-size: 34px; font-weight: 600; color: #16233A; white-space: nowrap; }
.graph .w { position: absolute; width: 52px; height: 40px; line-height: 40px; text-align: center; font-size: 26px; font-weight: 600; color: #16233A; background: #F8F7F3; border-radius: 8px; white-space: nowrap; }
.fig { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.dark { background: #16233A; color: #B9C6D8; }
.dark h1, .dark h2, .dark h3 { color: #F8F7F3; }
.dark .eyebrow { color: #74C0FC; }
.dark .lead { color: #B9C6D8; }
.dark .v { color: #F8F7F3; }
.accent { background: #1864AB; color: #E4EEF8; }
.accent h2, .accent h3, .accent .lead { color: #F8F7F3; }
.accent .eyebrow { color: #D0E4F7; }
.accent .foot, .accent .pg, .dark .foot, .dark .pg { color: #C9D6E6; }
.qa { display: flex; gap: 32px; align-items: baseline; }
.qa .q { flex: 1; }
.qa .a { width: 330px; font-weight: 600; color: #C2410C; }
.fragment { opacity: 0; }
.fragment.visible { opacity: 1; }
'''

def graph(nodes, edges, W, H, directed=False, label='Đồ thị', kinds=None, r=36, weights=True, dark=False, z=1.0):
    """nodes: {tên: (x, y)}; edges: (u, v[, opts]) với opts: w=trọng số, k=kiểu màu, bend=độ cong, loop=True"""
    kinds = kinds or {}
    nodes={k:(round(x*z),round(y*z)) for k,(x,y) in nodes.items()}; W=round(W*z); H=round(H*z)
    s=[f'<svg aria-label="{html.escape(label)}" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="position:absolute;left:0;top:0">']
    labels=[]
    pairs={(e[0],e[1]) for e in edges}
    for e in edges:
        u,v=e[0],e[1]; o=e[2] if len(e)>2 else {}
        col,wd=ECOL[o.get('k','d' if dark else '')]
        (x1,y1)=nodes[u]
        if o.get('loop'):
            s.append(f'<circle cx="{x1}" cy="{y1-r-16}" r="28" fill="none" stroke="{col}" stroke-width="{wd}"/>'); continue
        (x2,y2)=nodes[v]; L=math.hypot(x2-x1,y2-y1); ux,uy=(x2-x1)/L,(y2-y1)/L; nx,ny=-uy,ux
        off=o.get('off', 9 if directed and (v,u) in pairs else 0)
        bend=o.get('bend',0)*z
        ax,ay=x1+ux*r+nx*off, y1+uy*r+ny*off
        end=r+(14 if directed else 0)
        bx,by=x2-ux*end+nx*off, y2-uy*end+ny*off
        if bend:
            cx,cy=(x1+x2)/2+nx*bend,(y1+y2)/2+ny*bend
            s.append(f'<path d="M{x1:.1f} {y1:.1f} Q{cx:.1f} {cy:.1f} {x2:.1f} {y2:.1f}" fill="none" stroke="{col}" stroke-width="{wd}"/>')
            mx,my=(x1+2*cx+x2)/4,(y1+2*cy+y2)/4
        else:
            s.append(f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke="{col}" stroke-width="{wd}"/>')
            mx,my=(ax+bx)/2,(ay+by)/2
            if directed:
                tx,ty=x2-ux*r+nx*off, y2-uy*r+ny*off; hw=9
                s.append(f'<polygon points="{tx:.1f},{ty:.1f} {bx+nx*hw-ux*4:.1f},{by+ny*hw-uy*4:.1f} {bx-nx*hw-ux*4:.1f},{by-ny*hw-uy*4:.1f}" fill="{col}"/>')
        if 'w' in o:
            t=o.get('t',0.5); px,py=(ax+(bx-ax)*t,ay+(by-ay)*t) if not bend else (mx,my)
            labels.append(f'<p class="w" style="left:{px-26:.0f}px;top:{py-20:.0f}px">{o["w"]}</p>')
    for n,(x,y) in nodes.items():
        f,st=FILL[kinds.get(n,'d' if dark else '')]
        s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{st}" stroke-width="4"/>')
        labels.append(f'<p class="v" style="left:{x-36}px;top:{y-36}px">{n}</p>')
    s.append('</svg>')
    return f'<div class="graph" style="width:{W}px;height:{H}px">'+''.join(s)+''.join(labels)+'</div>'

def ring(labels, cx, cy, rad, start=-90):
    n=len(labels); return {l:(round(cx+rad*math.cos(math.radians(start+360*i/n))),round(cy+rad*math.sin(math.radians(start+360*i/n)))) for i,l in enumerate(labels)}

class Deck:
    def __init__(self, root, title, foot, now):
        self.root=root; self.title=title; self.foot=foot; self.now=now; self.order=[]; self.sections={}; self.files={}
    def slide(self, id, body, notes='', cls='', section=None, footer=True, eyebrow=None, title=None):
        head=''
        if eyebrow: head+=f'<p class="eyebrow">{eyebrow}</p>\n'
        if title: head+=f'<h2>{title}</h2>\n'
        ft=f'<p class="foot">{self.foot}</p>\n<div class="pg"></div>\n' if footer else ''
        c=f' class="{cls}"' if cls else ''
        self.files[f'project/slides/{id}.html']=f'<section id="{id}" lang="vi"{c}>\n{head}{body.strip()}\n{ft}<aside>{html.escape(notes.strip())}</aside>\n</section>\n'
        self.order.append(id)
        if section: self.sections[f's{len(self.sections)+1}']={'description':section,'start':id}
    def write(self):
        idx={"v":5,"createdOnFiles":{"v":1,"at":self.now},"lists":"css","format":{"v":1,"shared":["project/deck.css"]},"title":self.title,"order":self.order,"cover":self.order[0],"sections":self.sections,
             "faces":{"be-vietnam-pro":{"family":"Be Vietnam Pro","href":"https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700&display=swap"},
                      "inter":{"family":"Inter","href":"https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"}},"designSystems":[]}
        self.files['project/deck.json']=json.dumps(idx,ensure_ascii=False,indent=1)
        self.files['project/deck.css']=CSS.strip()+'\n'
        for p,t in self.files.items():
            f=os.path.join(self.root,p); os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'w').write(t)
        # trang xem trước: mọi slide thu nhỏ, 3 cột
        pv='''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700&family=Inter:wght@400;600&display=swap">
<style>* { margin: 0 } body { font: 32px/1.2 sans-serif; zoom: %s; display: grid; grid-template-columns: repeat(%s, 1920px); gap: 24px; background: #888 }
body > section { width: 1920px !important; height: 1080px !important; overflow: hidden !important; box-sizing: border-box !important; position: relative; isolation: isolate }
aside { display: none !important } h1 { font-size: 96px; font-weight: 600 } h2 { font-size: 64px; font-weight: 600 } h3 { font-size: 44px; font-weight: 600 }
p, li, h1, h2, h3, td, th { overflow-wrap: break-word; text-wrap: pretty }
table { width: 100%%; border-collapse: separate; border-spacing: 0; border: solid #0003; border-width: 2px 0 0 2px }
th, td { padding: .35em .6em; text-align: left; border: solid #0003; border-width: 0 2px 2px 0 }
.fragment { opacity: 1 !important }
</style><style>%s</style>'''
        self._pv=pv
        def page(ids,zoom,cols): return pv%(zoom,cols,CSS)+''.join(self.files[f'project/slides/{i}.html'] for i in ids)
        self.page=page
        return self

    def export(self, path):
        """Ghi cả bộ slide thành một file HTML tự chạy: mở bằng trình duyệt, bấm phím mũi tên để chuyển slide."""
        body=''.join(self.files[f'project/slides/{i}.html'] for i in self.order)
        open(path,'w').write(VIEWER.replace('%TITLE%',html.escape(self.title)).replace('%CSS%',CSS.strip()).replace('%SLIDES%',body))

    def preview(self, outdir, per=6, chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'):
        """Chụp ảnh thu nhỏ, 6 slide một ảnh, để rà bố cục."""
        import subprocess
        os.makedirs(outdir,exist_ok=True)
        for k in range(0,len(self.order),per):
            f=os.path.join(outdir,f'pv{k//per}')
            open(f+'.html','w').write(self.page(self.order[k:k+per],0.33,2))
            subprocess.run([chrome,'--headless=new','--disable-gpu','--no-first-run','--window-size=1290,1100','--virtual-time-budget=6000',f'--screenshot={f}.png','file://'+os.path.abspath(f+'.html')],capture_output=True,timeout=120)

VIEWER = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%TITLE%</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700&family=Inter:wght@400;600&display=swap">
<style>
* { margin: 0; }
html, body { height: 100%; }
body { background: #0E1626; overflow: hidden; }
body > section { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; box-sizing: border-box; overflow: hidden; isolation: isolate; transform-origin: 0 0; visibility: hidden; }
body > section.on { visibility: visible; }
aside { display: none; }
p, li, h1, h2, h3, td, th { overflow-wrap: break-word; text-wrap: pretty; }
table { width: 100%; border-collapse: separate; border-spacing: 0; border: solid #0003; border-width: 2px 0 0 2px; }
th, td { padding: .35em .6em; text-align: left; border: solid #0003; border-width: 0 2px 2px 0; }
#notes { position: fixed; left: 0; right: 0; bottom: 0; padding: 16px 24px; background: #0E1626EE; color: #F8F7F3; font: 20px/1.5 Inter, Arial, sans-serif; display: none; z-index: 10; }
#notes.on { display: block; }
#help { position: fixed; right: 12px; top: 8px; color: #B9C6D8; font: 13px Inter, Arial, sans-serif; opacity: .7; z-index: 10; }
@media print {
  @page { size: 1920px 1080px; margin: 0; }
  body { overflow: visible; background: none; }
  body > section { position: relative; visibility: visible; transform: none !important; page-break-after: always; }
  .fragment { opacity: 1 !important; }
  #notes, #help { display: none !important; }
}
%CSS%
</style>
</head>
<body>
%SLIDES%
<div id="notes"></div>
<div id="help">← → chuyển slide · N ghi chú · F toàn màn hình</div>
<script>
const slides = [...document.querySelectorAll('body > section')];
const notes = document.getElementById('notes');
let cur = 0;

function fit() {
  const k = Math.min(innerWidth / 1920, innerHeight / 1080);
  const x = (innerWidth - 1920 * k) / 2, y = (innerHeight - 1080 * k) / 2;
  for (const s of slides) s.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
}
const steps = s => [...s.querySelectorAll('.fragment')];

// Mở slide i; all = true thì hiện sẵn mọi bước bấm (khi lùi về slide trước)
function show(i, all = false) {
  cur = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, k) => s.classList.toggle('on', k === cur));
  steps(slides[cur]).forEach(f => f.classList.toggle('visible', all));
  const a = slides[cur].querySelector('aside');
  notes.textContent = a ? a.textContent.trim() : '';
  history.replaceState(null, '', '#' + (cur + 1));
}
function next() {
  const f = steps(slides[cur]).find(x => !x.classList.contains('visible'));
  if (f) f.classList.add('visible'); else if (cur < slides.length - 1) show(cur + 1);
}
function prev() {
  const f = steps(slides[cur]).filter(x => x.classList.contains('visible')).pop();
  if (f) f.classList.remove('visible'); else if (cur > 0) show(cur - 1, true);
}
addEventListener('keydown', e => {
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') show(0);
  else if (e.key === 'End') show(slides.length - 1);
  else if (e.key === 'n' || e.key === 'N') notes.classList.toggle('on');
  else if (e.key === 'f' || e.key === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
});
addEventListener('click', e => (e.clientX < innerWidth / 4 ? prev() : next()));
addEventListener('resize', fit);
setTimeout(() => document.getElementById('help').remove(), 6000);
fit();
show((parseInt(location.hash.slice(1)) || 1) - 1);
</script>
</body>
</html>
'''
