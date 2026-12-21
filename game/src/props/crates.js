import {group,box,sign,hot,bolts} from '../engine/shapes.js'
export function packingCase(p,x,y,z,name){
    const o=group(p,x,y,z)
    box(o,0,0,0,103,91,78,'wood',3)
    for(let i=0;i<6;i++)
        box(o,-41+i*16.4,0,40,15,88,6,'wood')
    for(const s of [-1,1]){
        box(o,45*s,0,44,9,96,8,'aged')
        box(o,0,42*s,44,102,9,8,'wood')
    }
    box(o,0,0,46,110,11,5,'wood').rotation.z=.69
    bolts(o,0,0,50,90,84,2)
    sign(o,0,0,50,60,25,name,'#eed897','#261b10')
    return o
}
export function kennelBank(p){
    const o=hot(group(p,0,65,73),'kennel','Live cargo • use key',317)
    box(o,0,-55,0,345,20,95,'iron')
    const boxes=['SUN','FOG','SALT'].map((name,i)=>packingCase(o,(i-1)*112,0,0,name))
    sign(o,0,58,48,115,19,'01 / CARGO')
    return open=>boxes[1].position.z=open?21:0
}
