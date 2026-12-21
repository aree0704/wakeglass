import {box,group,bolts,disc,sign} from '../engine/shapes.js'
import {handwheel} from './conduits.js'
export function bulkheadDoor(p,x,title){
    const door=group(p,x,123,10)
    box(door,0,0,0,142,246,19,'iron',8)
    box(door,0,0,8,133,235,17,'black',8)
    box(door,0,0,13,126,226,14,'green',6)
    bolts(door,0,0,21,108,209,3)
    for(const s of [-1,1]){
        box(door,64,66*s,21,18,37,8,'aged',2)
        box(door,-58,65*s,21,26,16,7,'iron',2)
        disc(door,-45,65*s,26,6,4,'brass')
    }
    handwheel(door,0,-12,31)
    sign(door,0,76,21,102,22,title)
    sign(door,0,-79,21,96,14,'WATERTIGHT','#901e16')
}
