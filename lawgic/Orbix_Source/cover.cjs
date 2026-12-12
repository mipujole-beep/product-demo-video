(async()=>{
let b=await require('puppeteer-core').launch({executablePath:process.env.HYPERFRAMES_BROWSER_PATH||'/usr/bin/chromium',args:['--no-sandbox']})
let p=await b.newPage();await p.goto("http://127.0.0.1:8433/index.html");await p.evaluate(()=>document.fonts.ready)
let d=await p.evaluate(()=>{
box(0,0,W,H,0,P)
layer(1535,503,0,1,()=>{orbit(.42,680,M);orbit(2,800,C,2,-.92,.52)})
logo(381,195,538,true)
txt('Tu universo',106,479,125,C,'S',480,'left')
txt('corporativo,',105,616,125,C,'S',480,'left')
txt('en orden.',102,750,136,M,'S',480,'left')
txt('Secretaría corporativa digital',107,939,43,C,'I',500,'left')
layer(1402,529,-.048,1,()=>{
g.beginPath();g.roundRect(-410,-343,820,686,29);g.clip();g.drawImage(shots.matriz,98,152,944,790,-410,-343,820,686)
})
return c.toDataURL().split(',')[1]});require('fs').writeFileSync('../Orbix_Thumbnail.png',Buffer.from(d,'base64'));await b.close()})()
