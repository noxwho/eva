$('.postcard button').onclick=e=>{
 const inside=$('.flip').classList.toggle('reverse')
 e.currentTarget.textContent=inside?'Посмотреть фасад':'Заглянуть внутрь'
}
