import {solve} from '../progress/state.js'
export const weights=[64,32,16,8,4,2,1]
export function counterweight(s){
    return s.mass.reduce((sum,n)=>sum+n,0)
}
export function launch(s,key){
    if(!s.flags.tag) return 'Flooded. Prime the bilge pump before launch.'
    if(key==='launch'){
        if(!s.flags.scales) return 'Sign off on your weight at the crew scales to port.'
        if(counterweight(s)!==103) return 'Out of balance. Count the empty raft, yourself and Buoy.'
        solve(s,'raft')
        return 'The brake releases. You and Buoy slide into the sea.'
    }
    const n=Number(key)
    if(s.mass.includes(n)) s.mass=s.mass.filter(m=>m!==n)
    else s.mass.push(n)
}
