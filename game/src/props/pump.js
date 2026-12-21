import {group,cylinder,box,sign,hot} from '../engine/shapes.js'
import {handwheel,conduit} from './conduits.js'
import {glow} from '../materials/palette.js'
export function bilgePump(p){
    const o=hot(group(p,-279,130,57),'pump','Bilge pump',252)
    box(o,0,0,0,144,214,87,'green',6)
    box(o,0,0,45,132,195,8,'black',4)
    for(let i=0;i<2;i++){
        const x=i?32:-32
        cylinder(o,x,16,54,19,i?66:110,'tin')
        for(let j=0;j<(i?3:5);j++)
            box(o,x,60-j*21,74,31,15,5,glow('#67c9b9'),1)
        sign(o,x,-51,54,40,17,i?'3 L':'5 L')
    }
    conduit(o,0,-78,61,114,6,false)
    sign(o,0,86,54,107,20,'02 / PUMP')
    const wheel=handwheel(o,0,-78,79,'orange')
    return s=>wheel.rotation.z=(s.water[0]+s.water[1])*.5
}
