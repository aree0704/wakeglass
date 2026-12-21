import {readLetter} from '../clues/morse.js'
export function wrongSetting(s,action,key){
    if(action!=='key') return false
    switch(s.target){
        case 'locker': return key==='open'&&s.code!=='320'
        case 'cabinet': return key==='enter'&&s.code!=='4726'
        case 'radio':
            if(key==='next'&&!s.flags.mayday&&s.message.length===5){
                const last=readLetter(s.letter)
                return !!last&&s.message+last!=='MAYDAY'
            }
            return key==='send'&&!!s.flags.dispatch&&
                (!s.flags.mayday||s.freq!==2182||s.message!=='MOTH'||!!s.letter)
        case 'course': return key==='set'&&s.code!=='NES'
        case 'depth': return key==='set'&&s.levels.join('')!=='312'
        case 'hoist': return key==='set'&&s.code!=='RGB'
        case 'kennel': return key!=='FOG'
        case 'pump': return key==='prime'&&s.water[0]!==4
        case 'raft': return key==='launch'&&s.mass.reduce((sum,v)=>sum+v,0)!==103
        default: return false
    }
}
