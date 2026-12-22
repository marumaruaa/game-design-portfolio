const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),art=document.querySelector('.art')
let day=false,t=0,px=0,py=0
const ink='#101124',mint='#88ffd3',snow='#faf8ff',shade='#878bb7'
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function disk(x,y,r,c){for(let j=-r;j<=r;j++){let k=Math.round(Math.sqrt(r*r-j*j));box(x-k,y+j,2*k+1,1,c)}}
function star(x,y,c){box(x-2,y,5,1,c);box(x,y-2,1,5,c)}
function sprite(x,y,rows,p,size=2){rows.forEach((row,i)=>[...row].forEach((a,j)=>{if(p[a])box(x+j*size,y+i*size,size,size,p[a])}))}
function draw(){
let seed=141
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
ctx.clearRect(0,0,264,196)
let grad=ctx.createLinearGradient(0,12,0,147)
;[day?['#3074a4','#86d9e4','#ffdfaa']:['#161833','#42357d','#bb8acb']][0].forEach((c,i)=>grad.addColorStop(i/2,c))
for(let j=0;j<132;j+=2){let r=Math.round(Math.sqrt(1-((j-99)/100)**2)*112/3)*3;box(137-r,9+j,r*2,2,grad)}
for(let i=0;i<82;i++){
 let x=rand()*225+22,y=rand()*96+4
 ctx.globalAlpha=.45+.38*Math.sin(t*2+i)
 if(!day||i%8===0)box(x,y,1,1,snow)
}
ctx.globalAlpha=1
for(const [x,y] of [[30,62],[70,28],[183,42],[233,63],[128,20],[56,94],[121,60]])star(x,y,day?'#ffedb5':'#eee1ff')
ctx.globalAlpha=.13;disk(155,47,25,'#fffcca');disk(155,47,20,'#fffcca');ctx.globalAlpha=1
disk(155,47,15,day?'#fff0ab':'#fcf1db')
if(!day){disk(161,42,13,'#37306b')}
for(let i=0;i<13;i++){let x=54+rand()*147,y=48+rand()*47;ctx.globalAlpha=day?.6:.27;box(x+3*Math.sin(t*.2+i),y,10+Math.floor(rand()*19),2,day?snow:'#e4b1ea');box(x+7,y-2,7,2,snow)}
ctx.globalAlpha=1
for(let layer=0;layer<3;layer++){
 let c=(day?['#658db1','#3b577d','#24304d']:['#534775','#323059','#21203d'])[layer]
 for(let x=24;x<248;){let w=6+Math.floor(rand()*16),h=8+Math.floor(rand()*35)+(2-layer)*9-Math.floor(Math.abs(x-130)/6)
 if(h>0){box(x,139-h,w,h,c);if(rand()>.45)box(x+3,135-h,5,4,c)
 for(let i=x+2;i<x+w-1;i+=4)for(let j=143-h;j<135;j+=6)if(rand()>.52)box(i,j,2,3,rand()>.5?'#baa3df':'#ffcc99')}
 x+=w+1}
}
box(47,157,172,5,'#141526');box(61,162,147,2,'#191a2b')
box(24,137,220,6,'#474665');box(24,137,220,2,'#b8a8d6');box(34,143,201,3,ink)
for(let x of [47,213]){box(x,143,7,16,'#302f4b');box(x,143,2,16,'#525475')}
// desk plant
for(let i=0;i<5;i++){let f=i-2;for(let j=0;j<12;j++)box(39+f*j*.42,129-j+Math.abs(f)*2,3,3,i%2?'#55a69a':'#71dfb7')}
box(33,129,14,8,'#b28b9c');box(31,127,18,3,'#ffdbbf')
// monitor
box(147,122,9,14,ink);box(138,134,27,3,'#9291b3')
box(119,77,65,50,ink);box(121,75,61,52,ink);box(122,77,59,46,'#7d779b');box(124,79,55,42,'#161c32')
for(let i=0;i<3;i++)box(127+i*4,82,2,2,['#fd938b','#fbeeaf',mint][i])
box(126,86,51,1,'#3f486a')
for(let i=0;i<8;i++){let l=8+Math.floor(rand()*27);box(128,90+i*4,2,1,'#7785a0');box(133+i%3*3,90+i*4,i===7?Math.floor(t*10)%22:l,2,[mint,'#b0b8ff','#feafc6','#fadf9b'][i%4])}
box(149,125,4,1,mint)
box(113,134,23,3,'#dbd7ee')
// chair
box(64,109,35,43,ink);box(66,107,28,42,'#575371');box(69,109,24,38,'#393852');box(72,147,49,7,'#464661');box(83,154,9,8,'#777899')
// developer
let blink=t%4.6>4.44
sprite(72,70,[
'.......kkkkkkkkk......',
'....kkkhhhhhhhhhkkk...',
'...khhhhhhllhhhhhllk..',
'..khhhllhhhhhhhhhhhhhK',
'.khhhhhhhhhhhhhhhhhhhk',
'.khhhhhhhhhhhkhhhhhhkk',
'khhhhhhhhhhhkskhhksssk',
'khhhhhhhhhhkskskkssssk',
'khhhhhhhhhkssssssssssk',
'.khhhsshhkssskkkssskkk',
'.khhsksshkskwsswkkwssk',
'.khhsssshkskwsswkkswsk',
'..khhsshhksskkkssskkkk',
'...khhhhhsppssssssssk.',
'....kkhhkssssssskkssk.',
'.....kkkppsssssssssk..',
'.......kppppkkkkkkk...',
'.....kkkssssk.........',
'...kkwwwwwwwwkk.......',
'..kwwwwwwwwwwwwk......',
'.klwwwwllllwwwlwk.....',
'.klwwwlwwwwlwllwk.....',
'.klwwlwwwwwwlllwwk....',
'.klwwlwwwwwwllwwwk....',
'.klwwlwwwwwwllwwwk....',
'.klwwlwwwwwwllwwwk....',
'.klwwllwwwwlllwwwk....',
'.kllwwkkkkkkllwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kllwwwwwwwwwwwwwk....',
'.kkkkkkkkkkkkkkkkk....'],{k:ink,K:ink,h:'#25233e',l:'#989abb',w:'#f5f3ff',s:'#ffd3b2',p:'#e59988'})
box(87,114,14,18,'#eeedff');box(85,126,23,10,ink);box(87,124,19,10,'#ececff')
box(106,129+Math.round(Math.sin(t*12)),12,5,'#ffcea8')
box(101,91,2,blink?1:4,ink);box(111,91,2,blink?1:4,ink)
box(71,143,47,6,'#292a43');box(108,147,11,13,'#3b3b5b');box(108,158,17,5,snow)
// floating companion
let x=200+Math.round(Math.sin(t)*2),y=76+Math.round(Math.sin(t*2)*3)
box(194,134,35,2,'#21233a')
for(let i=0;i<3;i++)box(x+6+i*7,y+45,2,3+Math.round(Math.sin(t*8+i)*2),mint)
box(x+12,y,3,9,ink);box(x+10,y-2,7,6,ink);box(x+11,y-2,5,4,mint)
box(x+2,y+22,24,19,ink);box(x+4,y+24,20,15,snow);box(x+7,y+38,14,5,ink);box(x+9,y+38,10,3,shade)
box(x+8,y+30,12,6,ink);box(x+10,y+32,8,2,mint)
for(let i of [-4,26]){box(x+i,y+27,7,11,ink);box(x+i+2,y+29,3,7,snow)}
box(x-3,y+10,34,15,ink);box(x,y+7,28,21,ink);box(x+2,y+9,24,17,snow);box(x-1,y+12,30,11,snow)
box(x+2,y+12,22,11,ink)
for(let i of [6,16])box(x+i+px,y+15+py,4,blink?1:6,mint)
box(x-13,y-23,30,17,snow);box(x-15,y-21,34,13,snow);box(x,y-6,4,4,snow)
ctx.font='bold 12px monospace';ctx.fillStyle=ink;ctx.fillText('</>',x-8,y-10)
}
const portrait=document.querySelector('#portrait'),tools=document.querySelector('#tools'),file=document.querySelector('#file')
art.onclick=()=>{
 const show=portrait.hidden
 portrait.hidden=tools.hidden=!show
 canvas.hidden=show
 const label=show?'작업실 보기':'증명사진 보기'
 art.setAttribute('aria-label',label)
 art.setAttribute('aria-pressed',show)
 document.querySelector('#time').textContent=label
}
document.querySelector('#choose').onclick=()=>file.click()
let photoURL
function setPhoto(url){if(photoURL)URL.revokeObjectURL(photoURL);photoURL=url;portrait.src=url||'portrait.jpg'}
file.onchange=async()=>{
 const f=file.files[0];if(!f)return
 file.value=''
 const url=URL.createObjectURL(f),img=new Image()
 img.src=url
 try{await img.decode();setPhoto(url)}catch{URL.revokeObjectURL(url);alert('이미지를 열 수 없습니다. JPG, PNG 또는 WebP 파일을 선택해 주세요.')}
}
document.querySelector('#reset').onclick=()=>setPhoto(null)
art.onpointermove=e=>{let r=art.getBoundingClientRect();px=Math.sign(e.clientX-r.left-r.width*.8);py=Math.sign(e.clientY-r.top-r.height*.5)}
draw()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden&&!canvas.hidden){t+=.067;draw()}},67)
