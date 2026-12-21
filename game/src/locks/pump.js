import {solve} from '../progress/state.js'
export function measurePrimer(s,key){
    if(!s.flags.handle) return 'Missing pump lever. Something is scratching in the crates.'
    if(!s.flags.packed) return 'Leaking lever. Use gauze from starboard first aid.'
    let [a,b]=s.water
    switch(key){
        case 'fill5': a=5; break
        case 'fill3': b=3; break
        case 'drain5': a=0; break
        case 'drain3': b=0; break
        case 'to3': {
            const d=Math.min(a,3-b)
            a-=d
            b+=d
            break
        }
        case 'to5': {
            const d=Math.min(b,5-a)
            a+=d
            b-=d
            break
        }
        case 'prime':
            if(a!==4) return 'The pump needs exactly 4 L in the large cylinder.'
            solve(s,'pump','tag')
            if(s.seas) s.seas[s.room]=0
            return 'The hold drains. A raft plate glints in the grate.'
    }
    s.water=[a,b]
    return 'Primer level • '+a+' L in the large cylinder, '+b+' L in the small one.'
}
