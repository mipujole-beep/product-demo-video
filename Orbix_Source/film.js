const c=document.getElementById('film'),g=c.getContext('2d'),W=c.width,H=c.height,P='#29213B',C='#F9F5EE',M='#82CCB8',A='#F8A86C',pi=Math.PI,tau=2*pi,{sin,cos}=Math;
const images=[0,2].map(n=>{let i=new Image;i.src='Orbix_Assets/logo'+n+'.png';return i})
function layer(x,y,r,s,fn,a=1){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.globalAlpha*=a;fn();g.restore()}
function box(x,y,w,h,r,f,b){g.beginPath();g.roundRect(x,y,w,h,r);paint(f,b)}
function paint(f,b){if(f){g.fillStyle=f;g.fill()}if(b){g.strokeStyle=b;g.lineWidth=2;g.stroke()}}
function dot(x,y,r,f,b){g.beginPath();g.arc(x,y,r,0,tau);paint(f,b)}
function line(x,y,a,b,col,l=3){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=col;g.lineWidth=l;g.stroke()}
function txt(t,x,y,n,f=P,font='I',weight=520,align='center',max=850){g.font=weight+' '+n+'px '+font;g.textAlign=align;g.textBaseline='middle';g.fillStyle=f;g.fillText(t,x,y,Math.min(max,g.measureText(t).width))}
function ease(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function logo(x,y,w,dark){let im=images[dark?0:1];if(im.naturalWidth)g.drawImage(im,x-w/2,y-w*.12583,w,w*.25166)}
function orbit(t,r,col,n=3,angle=-.42,ratio=.51){layer(0,0,angle,1,()=>{g.beginPath();g.ellipse(0,0,r,r*ratio,0,0,tau);paint(null,col+'88');for(let i=0;i<n;i++){let a=t+i*tau/n;dot(r*cos(a),r*ratio*sin(a),i?13:24,i?col:A)}})}
const shots={}
for(let key of 'antes orden matriz operadora chart bc chain poderes vence lector ejemplo propuesta cita'.split(' ')){let i=new Image;i.src='Orbix_Assets/'+key+'.png';shots[key]=i}
const X=W/2,Y=H/2
function scene(t){
let mid=(s,y,n,col=C,font='S')=>txt(s,X,y,n,col,font,500,'center',W*.92)
function rings(x,y,r){layer(x,y,0,1,()=>{orbit(.19*t,r,M,3);orbit(-.12*t,r*1.32,C,2,-.74,.52)})}
function label(s,y=82){let w=Math.min(W-84,s.length*20+96);box(X-w/2,y-37,w,74,37,P);dot(X-w/2+35,y,9,M);txt(s,X+15,y,35,C,'I',560,'center',w-90)}
function ui(k,a,b,x,y,w,u=x,v=y,z=w,click=null,mark=null){
 let e=ease((t-a)/(b-a)),r=W/(w+(z-w)*e),im=shots[k],h=1440*im.height/im.width,
 l=Math.min(0,Math.max(W-r*1440,X-(x+(u-x)*e)*r)),top=Math.min(0,Math.max(H-r*h,Y-(y+(v-y)*e)*r))
 if(h*r<H)top=(H-h*r)/2
 box(0,0,W,H,0,'#faf9f5')
 g.drawImage(im,l,top,r*1440,r*h)
 if(mark){let [i,j,m,n]=mark;layer(l+i*r,top+j*r,0,r,()=>{box(0,0,m,n,7,'#82CCB818','#20816d')},ease((t-a)*2))}
 if(click){let [i,j,at]=click,q=ease(1+(t-at)/.84),xx=l+i*r+120*(1-q),yy=top+j*r+75*(1-q)
 layer(xx,yy,0,1,()=>{if(t>at-.32)dot(0,0,10+ease((t-at+.32)*3)*31,'#82CCB873','#23775f');g.beginPath();g.moveTo(0,0);g.lineTo(6,43);g.lineTo(16,31);g.lineTo(26,48);g.lineTo(34,43);g.lineTo(24,26);g.lineTo(40,24);g.closePath();paint(P,'white')},ease((t-at+1.2)*3))}
}
if(t<6.7){
logo(264,125,340,true);txt('Secretaría corporativa digital',96,228,36,M,'I',520,'left')
rings(1440,515,443)
;['Más sociedades.','Más información.','Más complejidad.'].forEach((s,i)=>{let e=ease((t-i*1.8+.4)/.7);layer(95,425+i*124+35*(1-e),0,1,()=>txt(s,0,0,102,i===2?M:C,'S',450,'left',890),e)})
;['Grupo Ejemplo','Operadora','Actas','Poderes','Accionistas'].forEach((s,i)=>{let a=i*1.6+t*.09,e=ease((t-i*.94+.55)/.6),x=i?1440+300*cos(a):1440,y=i?515+330*sin(a):515
layer(0,0,0,1,()=>{line(1440,515,x,y,M+'88');box(x-122,y-37,244,74,37,i?C:M);txt(s,x,y,30,P,'I',620)},e)})
}else if(t<17){
let e=ease((t-12.6)/.85)
rings(1380,480,568)
;['antes','orden'].forEach((k,i)=>layer(1350,503,(1-e)*-.045,1+.04*sin(t),()=>g.drawImage(shots[k],-480,-384,960,768),i?e:1-e))
logo(255,153,328,true)
;['Información dispersa.','Decisiones más difíciles.','Secretaría corporativa','digital.'].forEach((s,i)=>layer(88,416+i%2*100,0,1,()=>txt(s,0,0,79,i%2?M:C,'S',450,'left',730),i<2?1-e:e))
}else if(t<19.5){rings(0,940,800);rings(W,140,710);logo(X,420,850+25*(t-17),true);mid('Secretaría corporativa digital.',660,76,M)}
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
rings(-235,860,700);rings(W+260,180,710)
let e=ease((t-80.1)/.6)
logo(X,375-151*e,870-360*e,true)
layer(0,0,0,1,()=>mid('Tu universo corporativo, en orden.',620,82,M),1-e)
layer(0,0,0,1,()=>{mid('Desarrollado durante el',401,52);mid('Hackathon de Lawgic 2026',526,102,M)},e)
box(X-194,728,388,82,41,M);mid('Explora la demo',769,38,P,'I');mid('orbix-prototipo.vercel.app',864,38,C,'I')
}
if(t>=19.5&&t<76.5){let s=t>=62&&t<71?'Simulación con reglas locales · Datos ficticios':'Demostración con datos ficticios. Prototipo.'
box(0,H-50,W,50,0,P);mid(s,H-25,26,C,'I')}
}
function draw(t){box(0,0,W,H,0,P);D===30?short(t):scene(t)}
const clock={t:0};window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});tl.to(clock,{t:D,duration:D,ease:'none',onUpdate:()=>draw(clock.t)});window.__timelines.orbix=tl;
Promise.all([...Object.values(shots).map(im=>im.decode()),...images.map(im=>im.decode()),document.fonts.load('500 50px I'),document.fonts.load('450 50px S')]).then(()=>draw(clock.t))
