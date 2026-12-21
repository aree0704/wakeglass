import {group,box,sign,hot,bolts} from '../engine/shapes.js'
export function firstAid(wall){
    const tin=hot(group(wall,-141,178,31),'aid','First-aid box',155)
    box(tin,0,0,0,105,91,41,'ivory',6)
    bolts(tin,0,0,21,90,76)
    box(tin,0,11,22,15,46,3,'red')
    box(tin,0,11,22,46,15,3,'red')
    sign(tin,0,-24,22,86,15,'FIRST AID')
}
