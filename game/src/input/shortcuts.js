export function shortcut(event,s,run){
    const key=event.key.toLowerCase()
    if(key==='escape') return run('back')
    if(key==='a'||key==='arrowleft') return run('left')
    if(key==='d'||key==='arrowright') return run('right')
    if(key==='i'&&s.items.length){
        const n=s.items.indexOf(s.note)
        return run('item',s.items[(n+1)%s.items.length])
    }
    if(key==='h') return run('hint')
    if(s.target==='cabinet'){
        if(/^\d$/.test(key)) return run('key',key)
        if(key==='backspace') return run('key','clear')
        if(key==='enter') return run('key','enter')
    }
    if(s.target==='radio'){
        const radioKeys={
            arrowup:'up',arrowdown:'down','.':'.','-':'-',enter:'next',backspace:'clear'
        }
        if(radioKeys[key]) return run('key',radioKeys[key])
    }
}
