import {group,box,cylinder,hot,pipe} from '../engine/shapes.js'
export function morseKey(p,x,y,z){
    const o=hot(group(p,x,y,z),'radio','Morse transmitter',164)
    box(o,0,3,0,56,6,24,'wood',2)
    box(o,0,7,0,48,2,20,'brass',1)
    for(let i=-1;i<=1;i++){
        cylinder(o,i*14,12,0,3,9,'black')
        cylinder(o,i*14,17,0,4,3,'brass')
    }
    const pivot=group(o,0,18,0)
    box(pivot,4,0,0,49,3,4,'tin')
    cylinder(pivot,24,4,0,8,5,'black')
    pipe(o,[[-20,6,0],[-42,3,-6],[-63,2,-30],[-55,8,-48]],1,'rubber')
    return held=>pivot.rotation.z=held?-.048:.14
}
