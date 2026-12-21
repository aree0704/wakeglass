import {group,ring,box,sign} from '../engine/shapes.js'
export function lifering(p,x,y,z){
    const o=group(p,x,y,z)
    ring(o,0,0,0,57,17,'orange')
    ring(o,0,0,-1,78,3,'aged')
    for(let i=0;i<4;i++){
        const a=group(o)
        a.rotation.z=i*Math.PI/2+.76
        box(a,0,56,0,22,34,36,'ivory',5)
    }
    sign(o,0,0,0,93,19,'BOAT DECK')
}
