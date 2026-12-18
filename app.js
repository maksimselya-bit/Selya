const $=s=>document.querySelector(s)
if($('.tabs')){
 const tabs=[...document.querySelectorAll('.tabs button')], cards=[...document.querySelectorAll('.cmd')],q=$('input')
 const empty=document.createElement('div')
 empty.className='empty'
 empty.innerHTML='Команд не найдено. <button>Сбросить фильтры</button>'
 $('.grid').after(empty)
 let group=0,timer
 function filter(){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
  cards.forEach(b=>b.hidden=!!(group&&!b.classList.contains('tone'+(group-1)))||!b.textContent.toLowerCase().includes(q.value.toLowerCase().trim()))
  empty.hidden=cards.some(b=>!b.hidden)
 }
 tabs.forEach((b,i)=>b.onclick=()=>{group=i;filter()})
 q.type='search';q.oninput=filter
 empty.firstElementChild.onclick=()=>{group=0;q.value='';filter()}
 filter()
 const status=document.createElement('div')
 status.setAttribute('role','status');status.className='status';status.hidden=true;document.body.append(status)
 cards.forEach(b=>b.onclick=async()=>{
  const text=(b.querySelector('em')||b.querySelector('strong')).textContent
  try{await navigator.clipboard.writeText(text);status.textContent='Скопировано '+text;status.hidden=false;clearTimeout(timer);timer=setTimeout(()=>status.hidden=true,2200)}
  catch{prompt('Скопируй команду',text)}
 })
}
if($('.honor')&&$('article small')&&location.protocol!=='file:'){
 fetch('hall.txt',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.text()}).then(text=>{
  const rows=text.split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('#')).map(x=>x.split('|').map(v=>v.trim()))
  if(rows.some(x=>!x[0]||!x[1]))throw Error()
  const template=$('article')
  $('.grid').replaceChildren(...rows.map(([nick,what,date])=>{
   const card=template.cloneNode(true)
   card.querySelector('h2').textContent=nick
   card.querySelector('p').textContent=what
   card.querySelector('small').textContent=date||''
   return card
  }))
  if(!rows.length)$('.honor h2').textContent='Кто станет первой легендой?'
 }).catch(()=>console.warn('Используется сохранённая версия Зала славы'))
}
