import {group,cylinder} from '../engine/shapes.js'
import {glow} from '../materials/palette.js'
export function inspectionTorch(front){
    const o=group(front,45,174,246)
    o.rotation.order='YXZ'
    o.rotation.x=-1.12
    o.rotation.y=-.2
    o.rotation.z=.49
    cylinder(o,0,-8,0,5,32,'black')
    cylinder(o,0,7,0,5,3,'brass')
    cylinder(o,0,13,0,5,9,'aged',9)
    cylinder(o,0,18,0,9,2,glow('#70fcff'))
    cylinder(o,0,20,0,9,2,'black')
    cylinder(o,0,21,0,8,1,glow('#acffff'))
    for(let i=0;i<5;i++) cylinder(o,0,2-i*4,0,5.4,1,'iron')
    return o
}
