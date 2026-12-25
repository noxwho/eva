let current=0
const deck=$('.deck'),zoom=$('#zoom')
function update(d){
 current=(current+d+photos.length)%photos.length
 for(const [i,b] of [...deck.children].entries()){
 let pos=(i-current+photos.length)%photos.length
 if(pos>photos.length/2)pos-=photos.length
 b.style.setProperty('--i',pos);b.style.setProperty('--a',Math.abs(pos))
 b.classList.toggle('far',Math.abs(pos)>2)
 b.tabIndex=pos===0?0:-1
 b.onclick=()=>pos?update(pos):zoom.showModal()
 }
 const [file,name]=photos[current]
 $('#desc').textContent=name
 $('#counter').textContent=(current+1)+' / '+photos.length
 $('#zoom img').src=file+'.webp'
 $('#zoom img').alt=name
 motion(zoom.open?$('#zoom img'):$('#desc'),[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}])
}
photos.forEach(([file,alt])=>{
 const b=document.createElement('button')
 b.innerHTML='<img src="'+file+'.webp" alt="'+alt+'">'
 deck.append(b)
})
update(0)
arrows($('.album'),update);arrows(zoom,update)
gestures(deck,update);gestures(zoom,update)
document.addEventListener('keydown',e=>{
 if($('dialog[open]'))return
 if(e.key==='ArrowRight')update(1)
 if(e.key==='ArrowLeft')update(-1)
})
