import {radioSteps} from './radio.js'
import {chartSteps} from './chart.js'
import {cargoSteps} from './cargo.js'
export const routes=[radioSteps,chartSteps,cargoSteps]
export function requestHint(s){
    if(s.stalled<90) return
    const steps=routes[s.room]
    const last=steps.findLastIndex(([id])=>s.solved.includes(id))
    const step=steps.slice(last+1).find(([id])=>!s.journal.includes(id))||steps.at(-1)
    const id=step[0]
    const level=Math.min(3,(s.hintsByStep[id]||0)+1)
    s.hintsByStep[id]=level
    s.stalled=0
    s.hints++
    return ['','Nudge','Pointer','Answer'][level]+' • '+step[level]
}
