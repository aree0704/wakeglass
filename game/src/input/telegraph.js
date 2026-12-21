import {sound} from '../audio/mixer.js'
export function straightKey(getState,run){
    let contact=null
    function press(pointer){
        const s=getState()
        const lever=document.querySelector('.lever')
        if(contact||!lever||s?.target!=='radio') return
        s.held=true
        lever.classList.add('pressed')
        document.querySelector('.signal').classList.add('keyed')
        sound('contact')
        contact={s,pointer,time:performance.now(),marked:false}
        contact.timer=setTimeout(()=>{
            if(getState()!==s||s.target!=='radio') return
            contact.marked=true
            run('key','-')
        },240)
    }
    function release(pointer,cancel=false){
        if(!contact||contact.pointer!==pointer) return
        const {s,time,timer,marked}=contact
        clearTimeout(timer)
        contact=null
        s.held=false
        document.querySelector('.lever')?.classList.remove('pressed')
        document.querySelector('.signal')?.classList.remove('keyed')
        if(!cancel&&!marked&&getState()===s&&s.target==='radio')
            run('key',performance.now()-time<240?'.':'-')
    }
    window.addEventListener('keydown',event=>{
        if(event.code!=='Space'||getState()?.target!=='radio') return
        event.preventDefault()
        if(!event.repeat) press('space')
    })
    window.addEventListener('keyup',event=>{
        if(event.code==='Space') release('space')
    })
    window.addEventListener('pointerdown',event=>{
        if(event.target.closest('.lever')&&event.button===0){
            event.preventDefault()
            press(event.pointerId)
        }
    })
    window.addEventListener('pointerup',event=>release(event.pointerId))
    window.addEventListener('pointercancel',event=>release(event.pointerId,true))
    window.addEventListener('blur',()=>release(contact?.pointer,true))
}
