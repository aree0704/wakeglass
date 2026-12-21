import {group,cylinder,panel} from '../engine/shapes.js'
import {roughDraft} from '../materials/notepaper.js'
export function papers(p){
    const stack=group(p,-49,96,105)
    for(let i=0;i<3;i++){
        const page=panel(stack,0,i*.36,0,57,35,roughDraft())
        page.rotation.order='YXZ'
        page.rotation.x=-Math.PI/2
        page.rotation.y=[-.18,.15,.02][i]
    }
    const pencil=group(stack,12,2,7)
    pencil.rotation.z=1.571
    pencil.rotation.x=-.4
    cylinder(pencil,0,0,0,1.4,31,'orange',1.4,6)
    cylinder(pencil,0,17,0,1.4,3,'ivory',.1,6)
    cylinder(pencil,0,-15,0,1.6,4,'tin')
}
