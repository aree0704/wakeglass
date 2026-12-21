import {solve} from '../progress/state.js'
export function flagLock(s,key){
    if(key==='clear') s.code=''
    else if(key==='set'){
        if(!s.flags.flags) return 'No signed pilot order. Set the depths.'
        if(!s.flags.halyard) return 'Missing line. Check the bell and the flare case.'
        if(s.code!=='RGB') return 'No answer. Check the flag dictionary aft.'
        solve(s,'hoist','brass')
        return 'The launch turns. A brass key drops from the hoist.'
    }else if(s.code.length<3) s.code+=key
}
