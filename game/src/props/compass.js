import {group,box,disc,ring,sign,hot} from '../engine/shapes.js'
export function compass(p){
    const o=hot(group(p,-274,141,52),'course','Course recorder',220)
    box(o,0,-52,0,137,166,90,'wood',4)
    box(o,0,0,25,144,142,48,'blue',5)
    disc(o,0,0,51,59,9,'ivory',64)
    ring(o,0,0,56,55,5,'brass')
    for(let i=0;i<16;i++){
        const a=group(o,0,0,57)
        a.rotation.z=i*Math.PI/8
        box(a,0,27,0,i%2?1:3,13,2,'black')
    }
    for(let i=0;i<4;i++)
        sign(o,42*Math.sin(i*1.571),42*Math.cos(i*1.571),58,15,15,'NESW'[i])
    box(o,0,0,60,6,54,4,'red').rotation.z=.6
    disc(o,0,0,63,6,6,'brass')
    sign(o,0,-92,46,114,20,'01 / COURSE')
    return open=>o.children[0].position.z=open?15:0
}
