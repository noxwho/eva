let scheduled=false
function story(){
 scheduled=false
 if(reduce.matches)return
 const y=Math.min(scrollY,innerHeight)
 $('.arches img+img').style.transform='translateY('+(-y*.16)+'px) rotate('+(-8+y*.014)+'deg)'
}
addEventListener('scroll',()=>{if(!scheduled){requestAnimationFrame(story);scheduled=true}},{passive:true})
