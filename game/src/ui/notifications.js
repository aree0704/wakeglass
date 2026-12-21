let timer
export function notify(message,voice=false){
    clearTimeout(timer)
    const el=document.querySelector('#toast')
    el.classList.toggle('voice',voice)
    el.textContent=message||''
    if(message) timer=setTimeout(()=>el.textContent='',voice?10500:6500)
}
export function tooltip(event,target,scale){
    const tip=document.querySelector('#tip')
    tip.textContent=target?.userData.target.label||''
    document.querySelector('#deck').style.cursor=target?'pointer':'default'
    if(!event) return
    const bounds=document.querySelector('main').getBoundingClientRect()
    tip.style.left=Math.min(1020,(event.clientX-bounds.left)/scale)+'px'
    tip.style.top=Math.max(40,(event.clientY-bounds.top)/scale)+'px'
}
