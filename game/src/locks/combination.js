import {solve} from '../progress/state.js'
export function tryClock(s){
    if(!s.flags.pin) return 'Retaining pin engaged. Get the watch tag aft, then tap the barometer.'
    if(s.code!=='320') return 'Jammed. Read the stopped hour, then both minutes.'
    solve(s,'locker','torch')
    if(!s.flags.scrap) return 'The padlock drops. Open the scupper to float the page out.'
    return 'The padlock drops at 3:20. A UV torch rolls out of the locker.'
}
