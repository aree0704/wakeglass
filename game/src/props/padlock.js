import {group,box,ring,disc,sign} from '../engine/shapes.js'
export function padlock(p,x,y,z){
    const o=group(p,x,y,z)
    ring(o,0,11,0,11,3.6,'tin')
    box(o,0,0,0,37,28,13,'brass',3)
    box(o,0,0,6,32,16,2,'rubber')
    for(let i=-1;i<=1;i++){
        disc(o,i*10,0,8,5,3,'black')
        sign(o,i*10,0,10,9,13,'0','#121718','#fff3bf','Mono',true)
    }
    return o
}
