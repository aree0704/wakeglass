import {passage} from "../shot-mode/timing.js"
import {rescue} from "../shot-mode/rescue.js"
import {startChapter} from './state.js'
import {record} from './records.js'
import {replay} from '../shot-mode/solver.js'
import {steer} from '../shot-mode/pilot.js'
export function stageShot(shot,list){
    let s=startChapter()
    if(shot==="opening") return s
    replay(s,shot)
    if(s.solved.length<3) return s
    passage(s,282)
    record(s,list)
    s=startChapter(1,s)
    if(shot==="board") passage(s,92,true)
    steer(s,shot)
    if(s.solved.length<3) return s
    passage(s,320)
    record(s,list)
    s=startChapter(2,s)
    if(shot==="hold") return s
    rescue(s)
    passage(s,389)
    record(s,list)
    return s
}
