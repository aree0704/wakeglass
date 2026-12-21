import {kennelBank,packingCase} from '../props/crates.js'
import {bilgePump} from '../props/pump.js'
import {raftWinch} from '../props/davit.js'
import {lifering} from '../props/lifeRing.js'
import {risingWater} from '../props/flood.js'
import {pinboard} from '../props/pinboard.js'
import {holdBoards} from '../clues/cargo.js'
import {conduit} from '../props/conduits.js'
import {beacon} from '../props/lamp.js'
export function cargoHold([front,right,back,left]){
    const kennels=kennelBank(front)
    const pump=bilgePump(front)
    raftWinch(front)
    lifering(front,0,228,35)
    const flood=risingWater(front)
    for(const side of [-1,1]){
        conduit(front,side*130,185,34,367,12,true,'red')
        packingCase(back,side*182,55,74,'DECK')
        packingCase(left,side*188,55,70,'SPARE')
        packingCase(right,side*221,55,74,'MAIL')
    }
    beacon(front,172,290,28)
    for(const [wall,id] of [[left,'weights'],[back,'waybill'],[right,'salvage']]){
        const [title,...lines]=holdBoards[id]
        pinboard(wall,0,186,id,title,lines,151,138)
    }
    return (s,t)=>{
        kennels(s.flags.dog)
        pump(s)
        flood(s.flags.tag,t)
    }
}
