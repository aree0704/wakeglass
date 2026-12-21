import {solve} from '../progress/state.js'
export function depthLock(s,key){
    if(key!=='set'){
        s.levels[key]=s.levels[key]%3+1
        return
    }
    if(!s.flags.depths) return 'Fit the amber filter over the soundings first.'
    if(s.levels.join('')!=='312') return 'Wrong depth. Match the chart’s sailing order.'
    solve(s,'depth','flags')
    return 'The pilot’s sealed order slips out.'
}
