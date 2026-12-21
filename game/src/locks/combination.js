import {solve} from '../progress/state.js'
export function tryClock(s){
    if(!s.flags.pin) return 'Retaining pin engaged. Get the watch tag aft, then tap the barometer.'
    if(s.code!=='320') return 'Jammed. Read the stopped hour, then both minutes.'
    solve(s,'locker','torch','scrap')
    return 'Click. Found a UV torch and a torn page.'
}
