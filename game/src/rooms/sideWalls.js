import {bulkheadDoor} from '../props/hatch.js'
import {aneroid} from '../props/gauge.js'
import {sign,box} from '../engine/shapes.js'
import {shelf} from '../props/shelf.js'
import {cableRun,conduit} from '../props/conduits.js'
import {beacon} from '../props/lamp.js'
import {barometer} from '../props/barometer.js'
import {shipBell} from '../props/shipBell.js'
import {flareCase} from '../props/flareCase.js'
import {firstAid} from '../props/firstAid.js'
import {galleyKettle} from '../props/galleyKettle.js'
import {stowawayNote} from '../props/stowawayNote.js'
export function fitSides([front,right,back,left],index){
    bulkheadDoor(back,124,['CHART ROOM','CARGO HOLD','ENGINE ROOM'][index])
    aneroid(back,-134,198,17)
    for(const [wall,name] of [[right,'STARBOARD'],[left,'PORT'],[back,'AFT']]){
        sign(wall,0,301,9,149,27,name)
        cableRun(wall,-332,338,20,231,57)
        conduit(wall,0,28,22,797,7,false,'iron')
        conduit(wall,0,53,24,800,9,false,'aged')
        box(wall,-131,86,17,81,30,29,'blue',3)
        sign(wall,-131,86,32,72,22,'FUSE')
    }
    if(index===0){
        shelf(right,-140,178,26)
        shelf(left,138,169,23)
        barometer(right)
    }else if(index===1){
        shipBell(right)
        flareCase(left)
    }else{
        firstAid(right)
        galleyKettle(left)
        stowawayNote(left)
    }
    beacon(left,-142,182,31)
}
