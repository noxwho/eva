const sound=$('audio'),switches=all('.daylight button'),scenes=all('.land img')
let lighting=0,request=0
async function light(n){
 const id=++request
 const img=scenes[n]
 if(!img.src)img.src=img.dataset.src
 try{await img.decode()}catch{}
 if(id!==request)return
 scenes.forEach((s,i)=>s.classList.toggle('lit',i===n))
 switches.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 lighting=n
 try{sessionStorage.setItem('eva-sky',n)}catch{}
}
switches.forEach((btn,i)=>btn.onclick=()=>light(i))
try{const sky=Number(sessionStorage.getItem('eva-sky'));if(sky&&scenes[sky])light(sky)}catch{}
setTimeout(()=>scenes.slice(1).forEach(s=>{if(!s.src)s.src=s.dataset.src}),2200)
$('#sound').onclick=async()=>{
 if(!sound.paused){sound.pause();return}
 sound.volume=.45
 try{await sound.play()}catch{$('#sound span:last-child').textContent='Повторить'}
}
sound.onplay=sound.onpause=()=>$('#sound').setAttribute('aria-pressed',!sound.paused)
addEventListener('pagehide',()=>sound.pause())
const cards=all('.plates button'),sections=[3,2,0]
let active=0
function rotate(step){
 active=(active+step+3)%3
 cards.forEach((card,i)=>{
 const distance=(i-active+4)%3-1
 card.dataset.pos=distance
 card.onclick=()=>{if(distance)rotate(distance);else location.href=$('#caption').href}
 })
 $('#caption').textContent=cards[active].getAttribute('aria-label')
 $('#caption').href='menu.html?section='+sections[active]
 motion($('#caption'),[{opacity:0},{opacity:1}])
}
rotate(0)
arrows($('.carousel'),rotate)
gestures($('.plates'),rotate)
// The canvas is registered to the 1672 by 941 painted view, independently of the viewport.
const canvas=$('.land canvas'),ctx=canvas.getContext('2d')
function resize(){
 const k=Math.min(1.6,Math.max(1,devicePixelRatio))
 canvas.width=canvas.clientWidth*k;canvas.height=canvas.clientHeight*k
 ctx.setTransform(canvas.width/1672,0,0,canvas.height/941,0,0)
}
resize();addEventListener('resize',resize)
const tau=2*Math.PI
let seed=30242
const random=()=>((seed=seed*16807%2147483647)/2147483647)
const glints=Array.from({length:460},()=>{
 const v=random(),y=600+v*250
 return {x:810+(random()-.5)*(365+v*210),y,v,phase:random()*tau,speed:1.6+random()*1.8}
})
const stars=Array.from({length:90},()=>[410+random()*880,random()*420,tau*random()])
let rings=[]
function ripple(e){
 const r=canvas.getBoundingClientRect(),x=1672*(e.clientX-r.left)/r.width,y=941*(e.clientY-r.top)/r.height
 if(y>623&&y<810&&x>384&&x<981){
 rings.push({x,y,born:performance.now()/1000})
 if(rings.length>6)rings.shift()
 }
}
$('.hero').addEventListener('pointerdown',ripple)
$('.hero').addEventListener('pointermove',e=>{if(!rings.length||performance.now()/1000-rings.at(-1).born>.22)ripple(e)})
function wave(t){
 ctx.fillStyle=lighting===1?'#ffe786':'#fffbd9'
 for(const {x,y,v,phase,speed} of glints){
 const swell=Math.sin(.14*y-t*2+Math.cos(x*.033+t))+.5*Math.cos(t*speed+phase)
 const k=Math.max(0,swell-.44)
 if(!k)continue
 ctx.globalAlpha=Math.min(.91,.18+k*.7)
 const a=x+Math.sin(phase+t*.75)*(3+v*8),b=y+Math.cos(phase+t*1.6)*(1+v)
 const w=2+k*(7+v*17)
 ctx.beginPath();ctx.moveTo(a-w*.55,b);ctx.lineTo(a+w*.22,b-1.6*k);ctx.lineTo(a+w*.66,b+.1);ctx.lineTo(a,b+1.4*k);ctx.fill()
 }
 ctx.strokeStyle='#fff9ce'
 rings=rings.filter(r=>t-r.born<1.6)
 for(const r of rings){
 for(let j=0;j<3;j++){
 const age=t-r.born-j*.22
 if(age<=0)continue
 ctx.globalAlpha=.6*(1-age/1.6);ctx.lineWidth=1.6
 ctx.beginPath();ctx.ellipse(r.x,r.y,age*60,age*16,0,0,tau);ctx.stroke()
 }
 }
}
function gull(x,y,s,t,angle){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(s,s)
 ctx.fillStyle='#fffae7'
 const flap=Math.sin(t*3)*.52+.43
 for(const sign of [-1,1]){
 ctx.save();ctx.scale(sign,1)
 ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(8,-13*flap,23,-7*flap)
 ctx.quadraticCurveTo(10,-10*flap,0,5);ctx.closePath();ctx.fill();ctx.restore()
 }
 ctx.restore()
}
let last=0,onScreen=true
function paint(ms){
 if(ms-last>31){
 const t=ms/1000;last=ms
 ctx.clearRect(0,0,1672,941)
 wave(t)
 if(lighting===2){
 for(const [x,y,a] of stars){
 ctx.globalAlpha=.5+.46*Math.sin(t*1.5+a);ctx.fillStyle='#ffe298'
 ctx.fillRect(x-2,y,5,1.3);ctx.fillRect(x,y-2,1.3,5)
 }
 }else{
 const x=1170+Math.sin(t*.14)*126,y=265+Math.sin(t*.2)*26
 ctx.globalAlpha=.88
 gull(x,y,1,t,-.2)
 gull(x+71,y-36,.66,t+1,-.28)
 gull(x+85,y+30,.5,t+2,.16)
 }
 ctx.globalAlpha=1
 }
 if(onScreen&&!reduce.matches)requestAnimationFrame(paint)
}
function resume(){if(!onScreen)return;last=0;paint(performance.now())}
new IntersectionObserver(entries=>{
 const visible=entries[0].isIntersecting
 if(visible===onScreen)return
 onScreen=visible;resume()
}).observe(canvas)
reduce.addEventListener('change',resume)
resume()
