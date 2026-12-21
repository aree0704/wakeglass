import {interval,surge,stageOf} from '../sea/stages.js'
export function advanceTime(s,dt){
    const pending=s.stalled<90
    const was=stageOf(s)
    const before=Math.floor(s.elapsed/interval)
    s.elapsed+=dt
    s.stalled+=dt
    const after=Math.floor(s.elapsed/interval)
    for(let i=before;i<after&&stageOf(s)<3;i++) s.response=surge(s)
    return stageOf(s)!==was||pending&&s.stalled>=90
}
