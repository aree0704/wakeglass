import {answer} from "./answer.js"
import {tone} from './tone.js'
import {rain,hull,thunder} from './storm.js'
import {latch,click,telegraph,beep} from './mechanisms.js'
let ctx
export function sound(action,value,opened,chapter=-1){
    if(!ctx){
        ctx=new AudioContext()
        rain(ctx)
    }
    if(action==='mute'){
        if(ctx.state==='suspended') ctx.resume()
        else ctx.suspend()
        return
    }
    if(chapter>=0) answer(ctx,chapter)
    if(action==='station'&&value==='ring'){
        tone(ctx,694,691,1.6,.13)
        tone(ctx,1511,1506,.95,.075)
    }else if(opened||action==='combine') latch(ctx)
    else if(action==='key'&&['.','-'].includes(value)) telegraph(ctx,value)
    else if(action==='key'&&/^\d$/.test(value)) beep(ctx,Number(value))
    else click(ctx)
}
export function ambience(t,last){
    if(!ctx||ctx.state!=='running') return
    if(t%14<last%14) hull(ctx)
    if((t-.7)%11<(last-.7)%11) thunder(ctx)
}
