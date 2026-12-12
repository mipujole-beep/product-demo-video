from pathlib import Path
import json
p=Path('orbix.cjs').read_text()
code=p[p.index('const images='):p.index('async function run()')].replace("const copy=require('./textos.json')","")
html="""<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orbix · Taller de titulares</title><style>
@font-face{font-family:I;src:url(I.ttf)}@font-face{font-family:B;src:url(B.ttf)}
*{box-sizing:border-box}body{background:#f9f5ee;color:#29213b;font:17px I,sans-serif;margin:0}main{max-width:1300px;margin:auto;display:grid;grid-template-columns:1fr 400px;gap:38px;padding:36px}h1{font:38px B;letter-spacing:-1.6px;margin:8px 0 18px}header{display:flex;justify-content:space-between;align-items:center}header img{width:150px}button,input,select{font:inherit;border:1px solid #29213b30;border-radius:9px;background:white;color:inherit;padding:11px 14px}input[type=text],select{width:100%;margin:4px 0 9px}label{color:#276458;font-size:14px;display:block}button{background:#29213b;color:white;cursor:pointer}button:hover{background:#17624e}input[type=range]{accent-color:#17624e;padding:0;min-width:40px;flex:1}.tools{display:flex;align-items:center;gap:10px;margin:15px 0}#stage{background:#eae4db;border-radius:20px;display:grid;place-items:center;height:70vh;padding:13px}canvas{max-height:calc(70vh - 26px);max-width:100%;border-radius:8px}small{line-height:1.5;color:#50475d}#save{background:#82ccb8;color:#29213b}#reset{background:none;color:#29213b}#fields{margin-top:16px}@media(max-width:800px){main{grid-template-columns:1fr;padding:15px;gap:7px}#stage{height:45vh}canvas{max-height:calc(45vh - 26px)}}
</style><main><section><div id="stage"><canvas></canvas></div><div class="tools"><button id="play">Ver</button><input type="range" id="bar" min="0" max="30" step=".01" value="2.9"><output></output></div></section>
<section><header><img src="assets/logo2.png" alt="Orbix"><button id="reset">Restaurar</button></header><h1>Taller de titulares</h1>
<select id="mode"><option value="v">Vertical · 30 s</option><option value="h">Horizontal · 30 s</option><option value="l">Principal · 85 s</option></select><select id="part"></select><div id="fields"></div><div class="tools"><button id="save">Guardar textos</button><button id="photo">Imagen PNG</button></div><small>Vista previa sin sonido. Edita el texto y descarga el archivo para conservar los cambios. Los ajustes se aplican a los tres formatos.</small></section></main><script>
const original=DATA,copy=structuredClone(original),q=id=>document.querySelector(id),c=q('canvas'),g=c.getContext('2d'),P='#29213B',C='#F9F5EE',M='#82CCB8',A='#F8A86C',pi=Math.PI,tau=2*pi,{sin,cos}=Math
let V=true,D=30,W,H,X,Y,ready=false
CODE
const groups=[['Versiones',2.9,'open','files'],['Pregunta',4.4,'question'],['Alerta',8,'group','alert'],['Firma',13,'profile','person'],['Vencimiento',18,'date','answer'],['Cierre',23,'close','cta'],['Recorrido largo',23,'sections']]
let run=false,prev=0;const bar=q('#bar'),part=q('#part'),mode=q('#mode')
function paintFrame(){if(!ready)return;draw(+bar.value);q('output').value=(+bar.value).toFixed(1)+' s'}
function pause(){run=false;q('#play').textContent='Ver'}
function tick(now){if(!run)return;bar.value=Math.min(D,+bar.value+(now-prev)/1000);prev=now;paintFrame();if(+bar.value>=D)pause();else requestAnimationFrame(tick)}
q('#play').onclick=()=>{if(run)return pause();if(+bar.value>=D)bar.value=0;run=true;prev=performance.now();q('#play').textContent='Pausa';requestAnimationFrame(tick)}
bar.oninput=()=>{pause();paintFrame()}
function edit(){
 pause();let [name,at,...keys]=groups[+part.value];bar.value=D===85&&at===23&&part.value==='5'?78:at
 let fields=q('#fields');fields.replaceChildren()
 for(let k of keys){let arr=Array.isArray(copy[k]);(arr?copy[k]:[copy[k]]).forEach((s,j)=>{
 let l=document.createElement('label'),i=document.createElement('input');i.type='text';i.value=s;l.textContent=({files:'Archivo',sections:'Capítulo',cta:'Botón',person:'Respuesta',answer:'Respuesta',alert:'Respuesta'}[k]||'Línea')+(arr?' '+(j+1):'')
 i.oninput=()=>{pause();if(arr)copy[k][j]=i.value;else copy[k]=i.value;paintFrame()}
 if(k==='sections')i.onfocus=()=>{bar.value=[22,26,36,43,54,65,73][j];paintFrame()}
 l.append(i);fields.append(l)})}paintFrame()}
part.onchange=edit;mode.onchange=()=>{let n=part.value||0;V=mode.value==='v';D=mode.value==='l'?85:30;W=c.width=V?1080:1920;H=c.height=V?1920:1080;X=W/2;Y=H/2;bar.max=D;part.replaceChildren();groups.slice(0,D===85?7:6).forEach(([s],i)=>part.add(new Option(s,i)));part.value=Math.min(+n,part.length-1);edit()}
q('#reset').onclick=()=>{Object.assign(copy,structuredClone(original));edit()}
function download(name,blob){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
q('#save').onclick=()=>download('textos.json',new Blob([JSON.stringify(copy,null,2)],{type:'application/json'}))
q('#photo').onclick=()=>c.toBlob(b=>download('Orbix.png',b))
async function boot(){await Promise.all('matriz operadora chart bc chain poderes vence lector ejemplo propuesta cita logo0 logo2'.split(' ').map(async k=>{let i=new Image;i.src='assets/'+k+'.png';await i.decode();shots[k]=i}));images.push(shots.logo0,shots.logo2);await Promise.all(['I','B'].map(f=>document.fonts.load('50px '+f)));ready=true;mode.onchange()}
boot()</script></html>"""
Path('Editor.html').write_text(html.replace('DATA',Path('textos.json').read_text().strip()).replace('CODE',code.replace('const X=W/2,Y=H/2','')))
import base64
def embed(path,mime):
 return 'data:'+mime+';base64,'+base64.b64encode(Path(path).read_bytes()).decode()
f=Path('Editor.html')
s=f.read_text()
for n in 'IB':s=s.replace('url('+n+'.ttf)','url('+embed(n+'.ttf','font/ttf')+')')
d={k.stem:embed(k,'image/png') for k in Path('assets').glob('*.png') if k.stem not in ['antes','orden']}
s=s.replace('async function boot(){','async function boot(){const resources='+json.dumps(d)+';').replace("i.src='assets/'+k+'.png'","i.src=resources[k]").replace('src="assets/logo2.png"','src="'+d['logo2']+'"')
f.write_text(s)
ss=f.read_text().replace('<button id="reset">Restaurar</button>','<button id="load">Abrir textos</button><input type="file" id="file" accept=".json" hidden><button id="reset">Restaurar</button>')
ss=ss.replace('boot()</script>',"""q('#load').onclick=()=>q('#file').click()
q('#file').onchange=async e=>{
 try{const obj=JSON.parse(await e.target.files[0].text())
 for(const [key,value] of Object.entries(original)){
 const v=obj[key]
 if(Array.isArray(value)?(!Array.isArray(v)||v.length!==value.length||v.some(x=>typeof x!=='string')):typeof v!=='string')throw Error()
 }
 for(let key of Object.keys(original))copy[key]=obj[key]
 edit()
 }catch{alert('Selecciona un archivo textos.json exportado desde este editor.')}
 e.target.value=''
}
boot()</script>""")
f.write_text(ss)
