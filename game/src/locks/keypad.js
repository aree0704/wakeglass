import {solve} from '../progress/state.js'
export function tryRelay(s){
    if(s.code!=='4726') return 'Relay rejected. Check the tide columns.'
    if(!s.flags.watch) return 'The watch log holds the relay fuse.'
    solve(s,'cabinet','cell')
    return 'Power restored. A dry cell rolled out.'
}
