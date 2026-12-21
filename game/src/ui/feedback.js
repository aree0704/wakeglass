export function feedback(old,s){
    if(s.items.length<=old) return
    const tray=document.querySelector('.belt')
    for(const slot of Array.from(tray.children).slice(old)){
        slot.animate([
            {opacity:0,transform:'translateY(-36px) rotate(7deg)'},
            {opacity:1,transform:'translateY(3px)'},
            {opacity:1,transform:'translateY(0)'}
        ],{duration:360,easing:'ease-out'})
    }
}
export function keyMotion(s,key,before){
    if(s.target==='radio'){
        if(before!==s.freq){
            const a=before-2182
            const b=s.freq-2182
            for(const [selector,factor] of [['.needle',2.5],['.knob',5.73]]){
                const frames=[a,b+(b-a)*.65,b-(b-a)*.15,b]
                document.querySelector(selector)?.animate(frames.map(n=>({
                    transform:'rotate('+n*factor+'deg)'
                })),{duration:230,easing:'ease-out'})
            }
        }else if(key==='.'||key==='-'||key==='next'){
            const duration=key==='-'?230:135
            document.querySelector('.signal')?.animate([
                {translate:'-5px 0',filter:'brightness(1.15)'},{translate:'0 0'}
            ],{duration})
            if(key!=='next') document.querySelector('.arm')?.animate([
                {transform:'rotate(3deg)'},{transform:'rotate(3deg)'},{transform:'rotate(-5deg)'}
            ],{duration})
        }
    }
    if(s.target==='locker'&&/^[+-][012]$/.test(key)){
        const digit=document.querySelectorAll('.wheels strong')[Number(key[1])]
        const direction=key[0]==='+'?1:-1
        digit?.animate([
            {transform:'rotateX('+direction*80+'deg)',filter:'brightness(.48)'},
            {transform:'rotateX('+direction*(-13)+'deg)'},
            {transform:'rotateX(0deg)'}
        ],{duration:190,easing:'ease-out'})
    }
    if(['open','enter','set','send','prime','launch'].includes(key)){
        document.querySelector('.work')?.animate([
            {translate:'0 0'},{translate:'-7px 0'},{translate:'6px 0'},
            {translate:'-3px 0'},{translate:'0 0'}
        ],{duration:220})
    }
}
