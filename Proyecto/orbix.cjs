const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs')
const V=process.argv[2]=='v',D=process.argv[2]=='85'?85:30
const c=createCanvas(V?1080:1920,V?1920:1080),g=c.getContext('2d'),W=c.width,H=c.height,P='#29213B',C='#F9F5EE',M='#82CCB8',A='#F8A86C',pi=Math.PI,tau=2*pi,{sin,cos}=Math;
for(const n of ['I','B'])GlobalFonts.registerFromPath(n+'.ttf',n)
const images=[],shots={}
function txt(t,x,y,n,f=P,font='I',weight=520,align='center',max=850){
 const family=font=='S'||weight>=600?'B':'I'
 g.font=n+'px '+family
 let w=g.measureText(t).width
 if(w>max)g.font=(n*max/w)+'px '+family
 g.textAlign=align;g.textBaseline='middle';g.fillStyle=f;g.fillText(t,x,y)
}


function layer(x,y,r,s,fn,a=1){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.globalAlpha*=a;fn();g.restore()}
function box(x,y,w,h,r,f,b){g.beginPath();g.roundRect(x,y,w,h,r);paint(f,b)}
function paint(f,b){if(f){g.fillStyle=f;g.fill()}if(b){g.strokeStyle=b;g.lineWidth=2;g.stroke()}}
function dot(x,y,r,f,b){g.beginPath();g.arc(x,y,r,0,tau);paint(f,b)}
function line(x,y,a,b,col,l=3){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=col;g.lineWidth=l;g.stroke()}

function ease(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function logo(x,y,w,dark){let im=images[dark?0:1];if(im.naturalWidth)g.drawImage(im,x-w/2,y-w*.12583,w,w*.25166)}
function orbit(t,r,col,n=3,angle=-.42,ratio=.51){layer(0,0,angle,1,()=>{g.beginPath();g.ellipse(0,0,r,r*ratio,0,0,tau);paint(null,col+'88');for(let i=0;i<n;i++){let a=t+i*tau/n;dot(r*cos(a),r*ratio*sin(a),i?13:24,i?col:A)}})}


const X=W/2,Y=H/2
function scene(t){
let mid=(s,y,n,col=C,font='S')=>txt(s,X,y,n,col,font,500,'center',W*.92)
function rings(x,y,r){layer(x,y,0,1,()=>{orbit(.19*t,r,M,3);orbit(-.12*t,r*1.32,C,2,-.74,.52)})}
function label(){}
function ui(k,a,b,x,y,w,u=x,v=y,z=w,click=null,mark=null){
 let e=ease((t-a)/(b-a)),r=W/(w+(z-w)*e),im=shots[k],h=1440*im.height/im.width,
 l=Math.min(0,Math.max(W-r*1440,X-(x+(u-x)*e)*r)),top=Math.min(0,Math.max(H-r*h,Y-(y+(v-y)*e)*r))
 if(h*r<H)top=(H-h*r)/2
 box(0,0,W,H,0,'#faf9f5')
 g.save();g.translate(0,98);g.beginPath();g.rect(0,0,W,H-98);g.clip();g.translate(0,-49+48*(t<30.45?ease((t-28)/1.5):t<71?ease((t-67)/2.5):0));g.drawImage(im,l,top,r*1440,r*h)
 if(mark){let [i,j,m,n]=mark;layer(l+i*r,top+j*r,0,r,()=>{box(0,0,m,n,7,'#82CCB818','#20816d')},ease((t-a)*2))}
 if(click){let [i,j,at]=click,q=ease(1+(t-at)/.84),xx=l+i*r+120*(1-q),yy=top+j*r+75*(1-q)
 layer(xx,yy,0,1,()=>{if(t>at-.32)dot(0,0,10+ease((t-at+.32)*3)*31,'#82CCB873','#23775f');g.beginPath();g.moveTo(0,0);g.lineTo(6,43);g.lineTo(16,31);g.lineTo(26,48);g.lineTo(34,43);g.lineTo(24,26);g.lineTo(40,24);g.closePath();paint(P,'white')},ease((t-at+1.2)*3))}
g.restore()}
if(t<6.7){
logo(274,150,328,true);txt('Secretaría corporativa digital',110,245,34,M,'I',520,'left')
rings(1440,515,443)
;['Más sociedades.','Más información.','Más complejidad.'].forEach((s,i)=>{let e=ease((t-i*1.8+.4)/.7);layer(108,430+i*115+25*(1-e),0,1,()=>txt(s,0,0,97,i===2?M:C,'S',650,'left',919),e)})
;['Grupo Ejemplo','Operadora','Actas','Poderes','Accionistas'].forEach((s,i)=>{let a=i*1.6+t*.09,e=ease((t-i*.94+.55)/.6),x=i?1440+300*cos(a):1440,y=i?515+330*sin(a):515
layer(0,0,0,1,()=>{line(1440,515,x,y,M+'88');box(x-122,y-37,244,74,37,i?C:M);txt(s,x,y,30,P,'I',620)},e)})
}else if(t<17){
let e=ease((t-12.6)/.85)
rings(1380,480,568)
;['antes','orden'].forEach((k,i)=>layer(1350,503,(1-e)*-.045,1+.04*sin(t),()=>g.drawImage(shots[k],-480,-384,960,768),i?e:1-e))
logo(268,151,320,true)
;[['Información','dispersa.'],['Tu secretaría','corporativa digital.']].forEach((pair,i)=>layer(106,434+(i?1-e:-e)*36,0,1,()=>{pair.forEach((s,j)=>txt(s,0,j*(i?94:117),i?73:106,C,'B',650,'left',750));box(0,i?196:228,84,7,3,M);txt(i?'Todo el grupo en un solo lugar.':'Decidir se vuelve más difícil.',0,i?265:300,40,M,'I',500,'left',735)},i?e:1-e))
}else if(t<19.5){rings(-290,1060,710);rings(W+345,30,610);logo(X,399,730+15*(t-17),true);mid('Secretaría corporativa digital',613,69,C,'B')}
else if(t<25)ui('matriz',20,23.9,720,405,1440,371,438,697,[188,513,24.95])
else if(t<30.45){ui('operadora',26.4,29.7,538,344,1060,530,2692,970,[337,2789,30.4]);label('Cada sociedad, en una ficha.')}
else if(t<31.7)ui('lector',30.45,31.7,501,355,951,501,355,900,[230,294,31.65])
else if(t<34)ui('ejemplo',31.7,33.8,555,439,950,434,455,660)
else if(t<39.75){ui('matriz',35,38.8,720,405,1440,490,475,960,[603,514,39.7],[117,488,1186,57]);label('Todo tu grupo, a la vista.')}
else if(t<42)ui('operadora',39.75,41.7,606,698,1090,560,738,927,null,[94,763,1190,49])
else if(t<45.6){ui('chart',42,45.2,724,1002,1320,713,1214,786);label('Una estructura que puedes entender.')}
else if(t<47)ui('bc',45.6,47,485,522,915,464,543,803,[356,509,46.95])
else if(t<52){ui('chain',47,49.1,533,691,998,660,1136,1110,null,[175,1131,960,84]);if(t>49)label('40 % × 62.50 % × 99.99 % = 24.9975 %',745)}
else if(t<56.9){ui('poderes',52.4,55.7,720,405,1440,560,398,931,[380,260,56.85],[104,450,1221,100]);if(t<54.5)label('Poderes, facultades y vigencias.')}
else if(t<62){ui('vence',57,60.8,513,384,951,931,394,515,null,[888,355,165,99]);label('Por vencer   ·   15 de enero de 2027')}
else if(t<64.6)ui('ejemplo',62,64.2,720,405,1440,988,555,853,[1064,578,64.55])
else if(t<66)ui('propuesta',64.6,65.7,740,896,1290,652,878,964,[803,852,65.96])
else if(t<71){ui('cita',67.4,70.1,579,831,1004,987,1393,743,null,[680,804,300,106]);label('La IA propone. Tu equipo valida.')}
else if(t<76.5){ui('matriz',71,76,610,468,1030,720,405,1440);label('Claridad para decidir.')}
else{
rings(-340,850,650);rings(W+336,155,669)
let e=ease((t-80.1)/.6)
logo(X,375-151*e,870-360*e,true)
layer(0,0,0,1,()=>mid('Tu universo corporativo, en orden.',597,75,C,'B'),1-e)
layer(0,0,0,1,()=>{mid('Desarrollado durante el',396,41,C,'I');mid('Hackathon de Lawgic 2026',495,88,M,'B')},e)
box(X-175,690,350,74,37,M);mid('Explora la demo',726,36,P,'B');mid('orbix-prototipo.vercel.app',815,34,C,'I')
}
if(t>=19.5&&t<76.5){
const idx=[25,34,42,52,62,71,77].findIndex(v=>t<v)
const title=copy.sections[idx]
const note=idx===5?'Simulación con reglas locales   /   Datos ficticios':t>=49&&t<52?'40 % × 62.50 % × 99.99 % = 24.9975 %':t>=57&&t<62?'Vencimiento   /   15 de enero de 2027':'Demostración con datos ficticios. Prototipo.'
box(0,0,W,98,0,P);dot(61,49,8,M);txt(title,91,48,40,C,'B',650,'left');txt(note,W-55,49,idx===3||idx===4?31:27,M,'I',500,'right',905)
}
}
const copy=require('./textos.json')
const green='#135948',paper='#F9F5EE',ink=P
function pen(x,y,u,v,w,col){g.lineCap='round';line(x,y,u,v,col,w)}
function scribble(x,y,w,color,progress=1){
 g.save();g.beginPath();g.rect(x-8,y-40,(w+20)*progress,95);g.clip()
 g.lineCap='round';g.lineWidth=10;g.strokeStyle=color;g.beginPath();g.moveTo(x,y)
 g.bezierCurveTo(x+.29*w,y-19,x+.67*w,y-20,x+w,y-10);g.stroke()
 g.beginPath();g.moveTo(x+.24*w,y+12);g.quadraticCurveTo(x+w*.5,y-1,x+.84*w,y+3);g.lineWidth=5;g.stroke();g.restore()
}
function words(s,x,y,n,col,max,bold=true,align='left'){txt(s,x,y,n,col,bold?'B':'I',bold?650:510,align,max)}
function burst(x,y,t,col){layer(x,y,t*.19,.93+.07*sin(5*t),()=>{for(let j=0;j<6;j++){let a=j*pi/3;pen(0,0,42*cos(a),42*sin(a),12,col)}})}
function file(k,x,y,a,t,alpha){
 layer(x,y,a,1,()=>{
 box(-340,-62,680,142,23,'#19122844')
 box(-340,-72,680,140,22,C,P)
 box(-311,-45,87,87,16,k===1?M:A)
 words('PDF',-267,0,31,P,76,true,'center')
 words(copy.files[k],-190,-3,44,P,495)
 },alpha)
}
function folder(t,op){
 layer(0,0,-.046,1,()=>{
 box(-359,-148,738,410,47,'#160f29')
 box(-370,-243,306,170,40,'#489f8b')
 box(-370,-182,740,422,40,'#489f8b')
 for(let j=0;j<3;j++){
 let p=ease((t-.4-j*.78)/.45),y=-110-p*[392,221,54][j]+op*300
 file(j,[-43,31,-10][j]*(1-op),y,[-.075,.085,-.025][j]*(1-op),t,p*(1-op))
 }
 box(-370,-110,740,375,42,M)
 let blink=1-.93*Math.pow(Math.max(0,cos(4*t)),100)
 for(let j of [-1,1])layer(j*53,51,0,1,()=>{g.scale(1,blink);dot(0,0,52,C);dot(sin(4*t)*18,-13,25,P);dot(7+sin(4*t)*18,-22,7,C)})
 g.beginPath();g.moveTo(-36,157);g.quadraticCurveTo(0,119+op*90,36,157);g.lineWidth=11;g.strokeStyle=P;g.stroke()
 })
}
function opening(t){
 let p=ease((t-3.18)/.42),op=ease((t-4.94)/.78)
 box(0,0,W,H,0,P)
 logo(V?231:251,V?197:117,300,true)
 let u=V?83:105, y=V?425:364
 layer(u,y-50*p,0,1,()=>{
 words(copy.open[0],0,0,153,C,850)
 let h=ease((t-1.06)/.38)
 layer(0,165+36*(1-h),0,1,()=>words(copy.open[1],0,0,131,C,813),h)
 let k=ease((t-1.73)/.34)
 layer(4,355,-.063,.84+.16*k,()=>{box(0,-85,580,182,15,A);words(copy.open[2],26,0,152,P,532)},k)
 },1-p)
 layer(u,y+75+45*(1-p),0,1,()=>{
 words(copy.question[0],0,0,139,C,850)
 words(copy.question[1],0,170,181,M,825)
 scribble(4,291,650,A,ease((t-3.6)/.6))
 },p)
 layer(V?540:1430,(V?1436:668)+8*sin(3*t),0,V?.87:.95,()=>{folder(t,op);burst(368,-409,t,A)})
 if(t>5.52)dot(V?540:1430,V?1436:668,ease((t-5.52)/.48)*2210,M)
}
function crop(key,x,y,w,h,dx,dy,dw){g.drawImage(shots[key],x*3,y*3,w*3,h*3,dx,dy,dw,dw*h/w)}
function display(t,k){
 let [q,bg,accent]=[[copy.group,C,M],[copy.profile,M,A],[copy.date,A,M]][k]
 box(0,0,W,H,0,bg)
 logo(V?224:245,V?181:119,292,false)
 let y=V?423:397, x=V?82:100
 layer(x,y+28*(1-ease(t/.42)),0,1,()=>{
 words(q[0],0,0,V?132:140,P,V?874:783,false)
 words(q[1],-3,155,V?168:169,P,V?893:807)
 scribble(0,269,k===0?715:k===1?475:635,k===0?green:P,ease((t-.24)/.52))
 })
 let cx=V?540:1401,cy=V?1128:523
 layer(cx,cy+36*(1-ease(t/.4)),0,V?1:.95,()=>{
 box(-421,-276,874,617,34,P)
 box(-438,-294,874,617,34,paper,P)
 box(-438,-294,874,98,[32,32,0,0],P)
 for(let j=0;j<3;j++)dot(-385+33*j,-245,9,[A,M,C][j])
 words(['Matriz del grupo','Poderes','Poderes'][k],-254,-246,32,C,550)
 g.save();g.beginPath();g.rect(-431,-184,860,521);g.clip()
 if(!k){
 crop('matriz',43,81,318,94,-409,-181,815)
 crop('matriz',47,181,341,76,-405,55,812)
 let h=ease((t-.8)/.65)
 if(h>0)layer(0,0,0,1,()=>box(118,-86,239,115,12,'#F8A86C30',green),h)
 }else{
 crop('vence',44,80,405,68,-421,-166,839)
 if(k===1)crop('vence',235,155,153,69,-370,-13,672)
 else crop('vence',389,156,137,66,-355,-12,698)
 }
 g.restore()
 let z=ease((t-.65)/.35)
 layer(-18,338+35*(1-z),-.043,1,()=>{
 box(-367,-66,734,130,17,accent,P)
 words([copy.alert,copy.person,copy.answer][k],0,-3,58,P,675,true,'center')
 },z)
 burst(416,-301,t,k===1?A:k===2?M:A)
 })
 words('Demostración con datos ficticios. Prototipo.',x,V?1628:980,V?33:27,P,905,false)
}
function closing(t){
 box(0,0,W,H,0,P)
 layer(X,V?456:279,0,1,()=>{orbit(.2*t,V?608:1070,M,2,-.21,.45)})
 box(X-(V?380:421),V?317:144,V?760:842,269,100,P)
 logo(X,V?449:280,V?642:680,true)
 let p=ease((t-3.79)/.51)
 layer(X,V?879:531,0,1,()=>{
 layer(0,-p*50,0,1,()=>{words(copy.close[0],0,-64,V?78:86,C,V?925:1350,false,'center');words(copy.close[1],0,66,134,M,903,true,'center')},1-p)
 layer(0,55*(1-p),0,1,()=>{words('Desarrollado durante el',0,-76,V?53:48,C,850,false,'center');words('Hackathon de Lawgic 2026',0,34,V?76:96,M,V?945:1390,true,'center')},p)
 })
 let y=V?1310:835
 box(X-261,y-64,522,122,63,A)
 words(copy.cta,X-43,y-3,46,P,337,true,'center')
 pen(X+157,y+11,X+185,y-17,5,P);pen(X+185,y-17,X+185,y+10,5,P);pen(X+185,y-17,X+157,y-17,5,P)
 words('orbix-prototipo.vercel.app',X,y+126,V?45:37,C,845,false,'center')
}
function draw(t){
 if(t<6)return opening(t)
 if(D===85&&t>=19.5&&t<76.5){box(0,0,W,H,0,P);return scene(t)}
 let end=D===85?76.5:21
 if(t>=end)return closing(t-end)
 if(D===85){
 if(t<10.5)return display(t-6,0)
 if(t<14.9)return display(t-10.5,1)
 return display(t-14.9,2)
 }
 let i=t<10.8?0:t<15.9?1:2
 display(t-[6,10.8,15.9][i],i)
}
async function run(){
 for(let k of 'antes orden matriz operadora chart bc chain poderes vence lector ejemplo propuesta cita logo0 logo2'.split(' '))shots[k]=await loadImage('assets/'+k+'.png')
 images.push(shots.logo0,shots.logo2)
 if(process.argv[3]){for(let i of process.argv.slice(3)){draw(+i);fs.writeFileSync('/tmp/ed'+process.argv[2]+'-'+i+'.jpg',c.toBuffer('image/jpeg',95))}return}
 for(let i=0;i<D*30;i++){
 draw(i/30)
 if(!process.stdout.write(c.toBuffer('image/jpeg',96)))await new Promise(r=>process.stdout.once('drain',r))
 }
}
run()
