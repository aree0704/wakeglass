import {buoy} from "./mascot.js"
import {box,cylinder,group,sign,ring} from '../engine/shapes.js'
import {glow} from '../materials/palette.js'
import {itemName} from './catalog.js'
export function model(p,id){
    const o=group(p)
    if(id==="dog"){
        buoy(o)
        return o
    }
    if(id==="handle"){
        cylinder(o,0,0,0,3,37,"tin")
        cylinder(o,0,13,0,6,15,"red")
        o.rotation.z=1.2
        return o
    }
    if(id==='torch'||id==='uv'){
        cylinder(o,0,-6,0,6,28,'aged')
        cylinder(o,0,11,0,6,10,'black',11)
        cylinder(o,0,17,0,11,4,'brass')
        cylinder(o,0,19,0,10,1,id==='uv'?glow('#75fcff'):'tin')
        for(let i=0;i<3;i++) cylinder(o,0,-15+i*4,0,7,2,'rubber')
        o.rotation.z=-1.1
    }else if(id==='cell'){
        cylinder(o,0,0,0,8,34,'blue')
        cylinder(o,0,12,0,8.2,10,'brass')
        cylinder(o,0,18,0,3,2,'tin')
        o.rotation.z=.88
    }else if(id==='lens'){
        ring(o,0,4,0,13,2,'brass')
        box(o,0,-16,0,5,16,4,'black')
    }else if(id==='brass'){
        ring(o,-14,0,0,8,2,'brass')
        box(o,7,0,0,30,4,4,'brass')
        for(let i=0;i<2;i++) box(o,12+i*8,-4,0,4,7,4,'brass')
    }else{
        box(o,0,0,0,28,36,3,'paper',1)
        box(o,0,0,2,29,37,1,id==='log'||id==='watch'?'red':'ivory',.4)
        box(o,-13,0,1,3,36,4,'aged')
        sign(o,1,3,2.6,25,8,itemName(id))
    }
    return o
}
