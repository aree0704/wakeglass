export function button(action,text,cls='',extra=''){
    return `<button class="${cls}" data-action="${action}" ${extra}>${text}</button>`
}
export function key(value,text=value,cls=''){
    return button('key',text,cls,`data-value="${value}"`)
}
export function sweep(s){
    return button('uv','✧ Sweep with UV','uv',s.flags.uv?'':'disabled')
}
