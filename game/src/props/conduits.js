import {group,cylinder,box,ring,disc,pipe} from '../engine/shapes.js'
export function conduit(p,x,y,z,length,r,vertical=true,m='aged'){
    const o=group(p,x,y,z)
    if(!vertical) o.rotation.z=Math.PI/2
    cylinder(o,0,0,0,r,length,m)
    for(let i=-1;i<=1;i++){
        cylinder(o,0,length*.39*i,0,r*1.28,10,'iron')
        cylinder(o,0,length*.39*i+5,0,r*1.4,2,'tin')
    }
}
export function handwheel(p,x,y,z,m='red'){
    const o=group(p,x,y,z)
    disc(o,0,0,0,9,20,'tin')
    disc(o,0,0,10,5,9,'brass',6)
    ring(o,0,0,10,21,3,m)
    for(let i=0;i<3;i++) box(o,0,0,9,42,3,4,m,1).rotation.z=i*1.047
    return o
}
export function cableRun(p,x,y,z,w,depth){
    for(let i=0;i<3;i++)
        pipe(p,[[x,y,z],[x+w*.28,y-depth-i*9,z+4],[x+w*.76,y-depth*.8-i*6,z+5],[x+w,y,z]],1.9,'rubber')
}
