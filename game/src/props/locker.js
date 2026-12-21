import {group,box,sign,bolts,hot} from '../engine/shapes.js'
import {padlock} from './padlock.js'
import {enamel} from '../materials/enameledPlate.js'
export function signalLocker(p){
    const o=hot(group(p,-294,157,36),'locker','Clock locker',295)
    box(o,0,0,0,130,292,69,'blue',5)
    box(o,0,0,34,120,284,5,'rubber',3)
    for(const s of [-1,1]){
        box(o,50*s,-149,0,18,16,53,'iron')
        box(o,0,s*142,0,134,7,75,'green',2)
    }
    const door=group(o,-59,0,38)
    box(door,59,0,0,118,279,6,'green',3)
    for(const s of [-1,1]){
        box(door,2,90*s,3,9,32,7,'tin',1)
        for(let i=0;i<6;i++){
            box(door,59,s*93+i*6-15,4,79,3,3,'black')
            box(door,59,s*93+i*6-13,5,81,3,5,'blue',1)
        }
    }
    enamel(door,60,47,3.3,79,18,'LOCKER 01')
    sign(door,57,20,3.5,72,15,'H : M M','#293432','#f5dca1','Mono',true)
    box(door,95,-12,7,9,46,10,'iron',2)
    bolts(door,95,-12,13,5,37)
    const lock=padlock(door,87,-17,21)
    sign(door,52,-58,4,54,15,'M. VALE','#dac293','#433220','Hand')
    box(o,41,-6,36,23,7,3,'aged')
    const shackle=lock.children[0]
    return open=>{
        door.rotation.y=open?-.34:0
        lock.rotation.z=open?-.32:0
        lock.position.y=open?-30:-17
        lock.userData.turn(open?'320':'000')
        shackle.position.x=open?-8:0
        shackle.position.y=open?17:11
        shackle.rotation.y=open?.8:0
    }
}
