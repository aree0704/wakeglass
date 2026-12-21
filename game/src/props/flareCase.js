import {group,box,bolts,sign,hot} from '../engine/shapes.js'
export function flareCase(wall){
    const o=hot(group(wall,141,180,27),'flare','Flare pistol case',152)
    box(o,0,0,0,120,76,43,'orange',5)
    box(o,0,0,21,114,68,5,'red',2)
    bolts(o,0,0,24,104,58)
    sign(o,0,8,24,90,20,'FLARE PISTOL')
    sign(o,0,-13,24,70,12,'DISTRESS')
    box(o,0,-33,24,23,12,7,'brass',1)
}
