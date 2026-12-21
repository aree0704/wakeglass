import {advanceTime} from '../progress/clock.js'
import {requestHint} from '../hints/nudge.js'
export function passage(s,seconds,hint=false){
    if(hint){
        advanceTime(s,92)
        requestHint(s)
        seconds-=92
    }
    advanceTime(s,seconds)
}
