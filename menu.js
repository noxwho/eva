const allDishes=new Map(),storage='eva-table-2'
let saved=new Set(),shown=''
try{saved=new Set(JSON.parse(localStorage.getItem(storage)||'[]'))}catch{}
const currency=value=>value.toLocaleString('ru')+' ₽'
const images=[['meze',[0,1,2,3,14,4,5,6,7,11,8,9,10,12,13]],null,['dipy',[0,1,2,3,4]],['salaty',[0,1,2]],null,['gril',[0,1,8,2,3,4,5,6,7]]]
const lists=menu.map(([label,defaultImage,items],i)=>items.split('|').map((s,j)=>{
 const match=s.match(/^(.+) (\d+)$/)
 if(!match)return s
 const id=i+'-'+j,idx=images[i]?.[1][j]
 const item={id,name:match[1],price:Number(match[2]),photo:idx!=null?'f'+images[i][0]+idx:null}
 allDishes.set(id,item)
 return item
}))
saved=new Set([...saved].filter(id=>allDishes.has(id)))
function refresh(){
 $('#saved span').textContent=saved.size
 $('#saved').classList.toggle('filled',saved.size>0)
 all('[data-item]').forEach(b=>b.setAttribute('aria-pressed',saved.has(b.dataset.item)))
 try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{}
}
function picture(src,name){
 if(!src||src===shown)return
 shown=src
 $('#food').src=src+'.webp';$('#food').alt=$('#legend').textContent=name
 motion($('#food'),[{opacity:.64,transform:'scale(.978)'},{opacity:1,transform:'none'}],350)
}
function row(item,table){
 const el=document.createElement(typeof item==='string'?'h3':'div')
 if(typeof item==='string'){el.textContent=item;return el}
 el.className='row'
 el.innerHTML='<span>'+item.name+'</span><span>'+currency(item.price)+'</span><button aria-label="'+(table?'Убрать со стола. ':'Мой стол. ')+item.name+'" data-item="'+item.id+'"><svg><use href="#'+(table?'cross':'heart')+'"/></svg></button>'
 const btn=el.querySelector('button')
 btn.onclick=()=>{
 if(saved.has(item.id))saved.delete(item.id);else saved.add(item.id)
 if(table)tableItems()
 refresh()
 motion(btn,[{transform:'scale(.7)'},{transform:'scale(1.34)'},{transform:'none'}],420)
 }
 if(!table&&item.photo){
 el.onmouseenter=btn.onfocus=()=>picture(item.photo,item.name)
 }
 return el
}
function tableItems(){
 $('#chosen').replaceChildren()
 let sum=0
 saved.forEach(id=>{const item=allDishes.get(id);sum+=item.price;$('#chosen').append(row(item,true))})
 if(!saved.size)$('#chosen').textContent='Отметьте блюда сердечком, чтобы собрать свой стол и узнать общую сумму.'
 $('#total').innerHTML=sum?'<span>Итого</span><strong>'+currency(sum)+'</strong>':''
}
$('#saved').onclick=()=>{tableItems();$('#table').showModal()}
$('#table .reserve').addEventListener('click',()=>$('#table').close())
function section(n){
 const [name,photo]=menu[n]
 picture(photo,lists[n].find(item=>item.photo===photo)?.name||name)
 $('#pdf').href=n===1?'Breakfast.pdf':'Menu.pdf'
 $('#pdf').textContent=n===1?'Завтраки · PDF':'Всё меню · PDF'
 $('#hours').hidden=n!==1
 all('#tabs button').forEach((el,i)=>{
 el.classList.toggle('active',n===i)
 el.setAttribute('aria-pressed',n===i)
 })
 $('#rows').replaceChildren(...lists[n].map(item=>row(item,false)))
 refresh()
 all('#rows .row').slice(0,12).forEach((el,i)=>motion(el,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],300+40*i))
}
menu.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.textContent=name
 b.onclick=()=>{
 section(i)
 try{history.replaceState(null,'','?section='+i)}catch{}
 }
 $('#tabs').append(b)
})
const startSection=Number(new URLSearchParams(location.search).get('section'))
section(menu[startSection]?startSection:0)
