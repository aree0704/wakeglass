import {group,cylinder,pipe,disc,box} from '../engine/shapes.js'
import {glow} from '../materials/palette.js'
export function deskLamp(p,x,y,z){
    const o=group(p,x,y,z)
    cylinder(o,0,3,0,19,6,'black',15)
    cylinder(o,0,7,0,12,3,'brass')
    pipe(o,[[0,7,0],[-14,45,-5],[1,80,0],[14,82,0]],3,'brass')
    const shade=group(o,14,82,0)
    shade.rotation.z=.45
    cylinder(shade,0,-9,0,25,19,'green',8)
    cylinder(shade,0,-19,0,25,2,'brass')
    cylinder(shade,0,-21,0,23,2,glow('#fffcd1'))
    cylinder(shade,0,-23,0,8,8,glow('#fff6b2'))
}
export function pendant(p,x,y,z){
    const o=group(p,x,y,z)
    cylinder(o,0,-25,0,1.6,50,'rubber')
    cylinder(o,0,-49,0,8,14,'brass')
    cylinder(o,0,-61,0,33,14,'blue',10)
    cylinder(o,0,-69,0,33,3,'aged')
    cylinder(o,0,-71,0,31,2,glow('#fff7bb'))
    cylinder(o,0,-76,0,12,10,glow('#fffad0'),17)
    return o
}
export function beacon(p,x,y,z){
    const o=group(p,x,y,z)
    disc(o,0,0,-12,23,17,'iron')
    cylinder(o,0,-17,0,21,8,'black')
    cylinder(o,0,3,0,15,34,glow('#ff2009'))
    cylinder(o,0,21,0,16,4,'iron')
    for(let j=0;j<3;j++) cylinder(o,0,j*10-6,0,16,1.3,'iron')
    for(let i=0;i<8;i++){
        const a=i*Math.PI/4
        box(o,16*Math.sin(a),2,16*Math.cos(a),1.4,38,1.4,'iron')
    }
}
