export function straightKey(getState,run){
    let pressed=null
    window.addEventListener('keydown',event=>{
        if(event.code!=='Space'||getState()?.target!=='radio') return
        event.preventDefault()
        if(event.repeat) return
        pressed=performance.now()
        document.querySelector('.signal')?.classList.add('keyed')
    })
    window.addEventListener('keyup',event=>{
        if(event.code!=='Space'||pressed===null) return
        const duration=performance.now()-pressed
        pressed=null
        if(getState()?.target==='radio') run('key',duration<240?'.':'-')
    })
    window.addEventListener('blur',()=>{
        pressed=null
        document.querySelector('.signal')?.classList.remove('keyed')
    })
}
