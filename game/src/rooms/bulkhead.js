import {group,box,bolts} from '../engine/shapes.js'
import {conduit,cableRun} from '../props/conduits.js'
export function bulkhead(p,angle,d,width,index){
    const pivot=group(p,0,0,475)
    pivot.rotation.y=angle
    const wall=group(pivot,0,0,-d)
    const size=width/6
    for(let j=0;j<6;j++){
        const x=(j-2.5)*size
        box(wall,x,248,-7,size-1,244,14,'wall')
        box(wall,x,63,-7,size-1,126,14,'blue')
        bolts(wall,x,242,0,size-14,208,2.2)
        for(let i=0;i<4;i++){
            box(wall,x-size/2+6,165+i*49,0,4,4,1,'iron')
        }
    }
    box(wall,0,125,2,width,7,5,'brass')
    box(wall,0,9,2,width,18,6,'iron')
    box(wall,0,355,5,width,28,10,'blue')
    for(let s of [-1,1]){
        conduit(wall,s*(width/2-28),183,16,366,9)
        conduit(wall,s*(width/2-50),183,10,366,5,true,'iron')
        cableRun(wall,s*205,348,19,s*160,37)
        box(wall,s*212,184,1,13,368,11,'blue',1)
        for(let i=0;i<13;i++)
            box(wall,s*212,13+28*i,7,4,4,2,'tin')
    }
    conduit(wall,0,352,17,width,5,false,'aged')
    return wall
}
