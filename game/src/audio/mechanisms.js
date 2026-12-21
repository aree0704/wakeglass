import {tone} from './tone.js'
import {noise} from './noise.js'
export function latch(ctx){
    noise(ctx,.22,2300,.35)
    tone(ctx,850,220,.08,.14,'triangle')
    tone(ctx,345,52,.32,.24,'triangle',.13)
}
export function click(ctx){
    noise(ctx,.056,2400,.15)
    tone(ctx,540,184,.07,.075,'triangle')
}
export function telegraph(ctx,mark){
    tone(ctx,680,680,mark==='.'?.15:.49,.16)
    click(ctx)
}
export function beep(ctx,n){
    tone(ctx,560+n*47,560+n*47,.15,.12)
}
