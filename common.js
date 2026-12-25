const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const motion=(el,frames,ms=550)=>{if(!reduce.matches)el.animate(frames,{duration:ms,easing:'cubic-bezier(.18,.78,.26,1)'})}
function toggle(force){
 const open=$('nav').classList.toggle('open',force)
 $('#burger').setAttribute('aria-expanded',open)
}
$('#burger').onclick=()=>toggle()
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function gestures(el,fn){
 let start=null,dragged=false
 el.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY];dragged=false})
 el.addEventListener('pointerup',e=>{
 if(!start)return
 const dx=start[0]-e.clientX
 if(Math.abs(dx)>Math.max(34,Math.abs(start[1]-e.clientY))){fn(Math.sign(dx));dragged=true}
 start=null
 })
 el.addEventListener('pointercancel',()=>start=null)
 el.addEventListener('click',e=>{if(dragged){e.stopPropagation();e.preventDefault();dragged=false}},true)
}
function arrows(el,fn){
 el.querySelector('.prev').onclick=()=>fn(-1)
 el.querySelector('.next').onclick=()=>fn(1)
 el.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){fn(e.key==='ArrowRight'?1:-1);e.stopPropagation()}})
}
if(!reduce.matches&&CSS.supports('animation-timeline: view()')===false)all('.reveal').forEach(el=>el.classList.remove('reveal'))
