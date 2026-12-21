import {box,group,disc} from '../engine/shapes.js'
export function writingDesk(p){
    const o=group(p,0,0,62)
    box(o,0,89,0,381,12,124,'wood',3)
    box(o,0,79,0,364,9,114,'iron',1)
    for(const s of [-1,1]){
        box(o,s*136,39,0,80,78,103,'wood',2)
        for(let i=0;i<3;i++){
            const y=15+i*23
            box(o,s*136,y,53,73,21,7,'blue',1)
            box(o,s*136,y,58,24,6,4,'aged',1)
            disc(o,s*136,y,61,3,3,'brass')
        }
    }
}
