function short(t){
if(!V){
 if(t<6)scene(t)
 else if(t<8.4)scene(t+11)
 else if(t<13.85)scene(t+11.15)
 else if(t<16)scene(t+11.15)
 else if(t<19.8)scene(34+(t-16)*1.514)
 else if(t<21)scene(t+20)
 else scene(t+55)
 return
}
box(0,0,W,H,0,P)
function type(s,y,size=77,color=C,font='S'){txt(s,X,y,size,color,font,480,'center',952)}
function ring(y,r){layer(X,y,0,1,()=>orbit(t*.19,r,M,3))}
function panel(k,y,h,x,top,w){
 g.save();g.beginPath();g.roundRect(42,y,996,h,34);g.clip()
 let i=shots[k],r=996/w
 g.drawImage(i,42-x*r,y-top*r,1440*r,1440*r*i.height/i.width);g.restore()
}
if(t<6){
 logo(X,280,600,true);ring(1160,612)
 ;['Más sociedades.','Más información.','Más complejidad.'].forEach((s,i)=>layer(0,0,0,1,()=>type(s,562+i*121,95,i==2?M:C),ease((t+.42-i*1.72)/.6)))
 layer(X,1300,.045*sin(t),1,()=>g.drawImage(shots.antes,-421,-337,842,674))
}else if(t<21){
 logo(X,229,496,true)
 let e=ease((t-10)/3.8)
 if(t<13.85){
 type('Secretaría corporativa',438);type('digital.',538,92,M)
 panel('matriz',707,868,62,105+107*e,647-141*e)
 if(t>13.36)dot(262,1284,32*ease((t-13.36)/.42),'#82CCB8aa',P)
 }else if(t<16){
 type('Cada sociedad,',438);type('en una ficha.',543,84,M);panel('operadora',707,868,57,178+65*ease((t-14)/2),680)
 }else{
 type('Todo tu grupo,',438);type('a la vista.',543,88,M)
 panel('matriz',707,868,70+284*ease((t-16.5)/2.7),184,572)
 }
 type('Demostración con datos ficticios. Prototipo.',1665,34,C,'I')
}else{
 ring(300,780);ring(1810,770)
 logo(X,547,788,true)
 if(t<25.48){type('Tu universo corporativo,',898,79);type('en orden.',1017,109,M)}
 else{type('Desarrollado durante el',810,54,C,'I');type('Hackathon de',945,87,M);type('Lawgic 2026',1060,107,M)}
 box(278,1300,524,109,55,M);type('Explora la demo',1356,51,P,'I');type('orbix-prototipo.vercel.app',1498,53,C,'I')
}
}
