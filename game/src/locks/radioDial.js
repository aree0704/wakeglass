export function turnDial(s,delta){
    s.freq=Math.max(2158,Math.min(2206,s.freq+delta))
    if(s.freq===2182&&s.flags.dispatch){
        s.flags.tuned=true
        return s.flags.mayday?'Carrier found. Key the boat name.':'Carrier found. Key MAYDAY first.'
    }
    return s.flags.dispatch?'Static. Match the frequency in the last order.':'Look for the last order under UV.'
}
