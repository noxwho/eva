document.querySelectorAll('dialog').forEach(el=>{
 el.querySelector('.close').onclick=()=>el.close()
 el.onclick=e=>{if(e.target===el&&!el.matches(':hover'))el.close()}
})
const date=$('input'),time=$('select'),people=$('[name=people]')
const moscow=()=>new Date(Date.now()+10800000).toISOString()
const pad=n=>String(n).padStart(2,'0')
for(let i=1;i<=20;i++)people.add(new Option(i,i))
people.value='2'
function slots(){
 const now=moscow(),today=now.slice(0,10)
 date.min=today
 if(!date.value||date.value<today)date.value=today
 time.innerHTML=''
 for(let i=16;i<46;i++){
 const val=pad(Math.floor(i/2))+':'+(i%2?'30':'00')
 if(date.value>today||val>now.slice(11,16))time.add(new Option(val,val))
 }
 if(!time.length){date.stepUp();slots();return}
 if([...time.options].some(o=>o.value==='19:00'))time.value='19:00'
}
date.onchange=slots
document.querySelectorAll('.reserve').forEach(btn=>btn.onclick=()=>{slots();$('#book').showModal()})
$('form').onsubmit=e=>{
 e.preventDefault()
 if(date.value+'T'+time.value<=moscow().slice(0,16)){slots();alert('Выберите будущее время.');return}
 const text='Здравствуйте! Можно забронировать столик в EVA на Большой Грузинской на '+date.value.split('-').reverse().join('.')+' в '+time.value+'? Количество гостей — '+people.value+'.'
 window.open('https://t.me/eva_gruzinskaya?text='+encodeURIComponent(text),'_blank','noopener')
}
