import {discover} from "./discovery.js"
import {cargoAction} from "../puzzles/cargoActions.js"
import {chartAction} from "../puzzles/chartActions.js"
import {collect} from '../inventory/collect.js'
import {combine} from '../inventory/combine.js'
import {radioAction} from '../puzzles/radioActions.js'
import {exposeInk} from '../puzzles/invisibleInk.js'
import {stationAction} from '../puzzles/stations.js'
import {logAction} from '../journal/record.js'
export function act(s,action,value){
    const result=applyAction(s,action,value)
    logAction(s,action,value)
    return result
}
function applyAction(s,action,value){
    if(action==='station') return stationAction(s,value)
    if(action==='back'){
        if(s.pair) s.pair=false
        else if(s.note) s.note=''
        else s.target=''
        return
    }
    if(action==='left'||action==='right'){
        if(s.target) return 'Step back first.'
        s.wall+=action==='right'?1:-1
        s.note=''
        s.pair=false
        return
    }
    if(action==='item'){
        if(s.pair) return combine(s,s.note,value)
        s.note=s.note===value?'':value
        return
    }
    if(action==='combine'){
        s.pair=!s.pair
        return s.pair?'Select a second inventory item.':''
    }
    if(action==='look'){
        s.note=''
        s.pair=false
        s.reveal=false
        if(['log','card','sheet'].includes(value)) return collect(s,value)
        if(s.solved.includes(value)) return 'Already unlocked.'
        discover(s,value)
        s.target=value
        s.code=value==='locker'?'000':''
        return
    }
    if(action==='uv') return exposeInk(s)
    if(action==='key') return [radioAction,chartAction,cargoAction][s.room](s,value)
}
