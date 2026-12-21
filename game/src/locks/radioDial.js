export function turnDial(s,delta){
    s.freq=Math.max(2158,Math.min(2206,s.freq+delta))
    if(s.freq===2182&&s.flags.dispatch&&!s.flags.tuned){
        s.flags.tuned=true
        s.stalled=0
        return 'Carrier found. Send the boat’s four letters.'
    }
}
