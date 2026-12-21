import {solve} from '../progress/state.js'
export function tryClock(s){
    if(s.code!=='320') return 'Jammed. Read the stopped hour, then both minutes.'
    solve(s,'locker','torch','scrap')
    return 'Click. Found a UV torch and a torn page.'
}
