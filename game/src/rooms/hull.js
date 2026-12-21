import {bulkhead} from './bulkhead.js'
import {box} from '../engine/shapes.js'
export function ferryHull(scene){
    const walls=[0,1,2,3].map(i=>bulkhead(scene,-i*Math.PI/2,i%2?410:475,i%2?950:820,i))
    box(scene,0,-6,475,822,12,952,'deck')
    box(scene,0,380,475,822,20,952,'wall')
    for(let j=0;j<8;j++){
        box(scene,0,360,52+120*j,822,20,13,'blue')
        box(scene,0,350,52+120*j,822,4,24,'iron')
    }
    return walls
}
