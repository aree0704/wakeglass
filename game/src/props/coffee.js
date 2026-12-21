import {cylinder,ring,group} from '../engine/shapes.js'
export function mug(p,x,y,z){
    const o=group(p,x,y,z)
    cylinder(o,0,10,0,9,20,'ivory',10)
    cylinder(o,0,20,0,10.3,1,'black')
    ring(o,10,11,0,6,1.7,'ivory')
    return o
}
