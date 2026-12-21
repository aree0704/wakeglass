import {radioSteps} from './radio.js'
import {chartSteps} from './chart.js'
import {cargoSteps} from './cargo.js'
import {shorted,stageOf} from '../sea/stages.js'
export const routes=[radioSteps,chartSteps,cargoSteps]
export function requestHint(s){
    if(s.stalled<90) return
    const steps=routes[s.room]
    const last=steps.findLastIndex(([id])=>s.solved.includes(id))
    const from=s.room===0&&!s.flags.torch?0:last+1
    const step=steps.slice(from).find(([id])=>!s.journal.includes(id))||steps.at(-1)
    const id=step[0]
    const level=Math.min(3,(s.hintsByStep[id]||0)+1)
    s.hintsByStep[id]=level
    s.stalled=0
    s.hints++
    let prefix=shorted(s)?'Lower relay shorted. Use the upper circuit. ':''
    if(id==='cabinet'&&stageOf(s)>=2) prefix+='The lamp shows E → W beside the porthole. '
    const tip=id==='watch'&&!s.flags.scrap?'Open the scupper beside the water gauge to free the page.':step[level]
    return prefix+['','Nudge','Pointer','Answer'][level]+' • '+tip
}
