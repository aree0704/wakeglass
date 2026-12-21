import {radioHint} from './radio.js'
import {chartHint} from './chart.js'
import {cargoHint} from './cargo.js'
export function requestHint(s){
    if(s.stalled<90) return
    const text=[radioHint,chartHint,cargoHint][s.room](s)
    s.stalled=0
    s.hints++
    return text
}
