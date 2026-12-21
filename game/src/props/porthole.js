import {disc,ring,group,box,face} from '../engine/shapes.js'
import {squall} from '../materials/storm.js'
export function porthole(p,x,y,index,scale=1){
    const o=group(p,x,y,5)
    o.scale.setScalar(scale)
    disc(o,0,0,2,71,9,'black',72)
    disc(o,0,0,7,68,9,'aged',72)
    ring(o,0,0,12,65,2,'brass')
    ring(o,0,0,13,56,5,'iron')
    ring(o,0,0,15,54,2,'tin')
    const sky=face(o,0,0,14,53,squall(index,false),true)
    const normal=sky.material.map
    const flash=squall(index,true)
    for(let i=0;i<12;i++){
        const a=i*Math.PI/6
        disc(o,61*Math.sin(a),61*Math.cos(a),13,2.6,4,'tin',6)
    }
    for(let s of [-1,1]){
        box(o,69*s,0,13,11,26,14,'aged',2)
        box(o,69*s,0,21,6,34,6,'tin',2)
    }
    return on=>sky.material.map=on?flash:normal
}
