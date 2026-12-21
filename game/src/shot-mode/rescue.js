import {act} from '../progress/actions.js'
export function rescue(s){
    const key=k=>act(s,'key',k)
    const look=id=>act(s,'look',id)
    act(s,'right')
    act(s,'right')
    look('waybill')
    act(s,'back')
    act(s,'left')
    act(s,'left')
    look('kennel')
    key('FOG')
    for(const clue of ["dog","handle"]){
        act(s,"item",clue)
        act(s,"back")
    }
    look('pump')
    for(const tap of ['fill5','to3','drain3','to3','fill5','to3','prime']) key(tap)
    act(s,'left')
    act(s,"item","tag")
    act(s,"back")
    look('weights')
    act(s,'back')
    act(s,'right')
    look('raft')
    for(const weight of [64,32,4,2,1]) key(weight)
    key('launch')
    if(!s.solved.includes('raft')) throw Error('Launch failed')
}
