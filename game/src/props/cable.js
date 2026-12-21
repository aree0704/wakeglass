import {pipe} from '../engine/shapes.js'
export function curledLead(p){
    const pts=[]
    for(let i=0;i<144;i++){
        const angle=i*Math.PI/4
        pts.push([114+Math.cos(angle)*3,150-i*.41,98+Math.sin(angle)*4])
    }
    pipe(p,pts,1.05,'rubber',290)
    pipe(p,[[114,91,98],[114,68,127],[91,80,134],[94,99,117],[62,99,111]],1.5,'rubber')
}
