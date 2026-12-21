import {group,box,ring,disc,panel} from '../engine/shapes.js'
import {paint,ink} from '../materials/canvas.js'
export function padlock(p,x,y,z){
    const o=group(p,x,y,z)
    ring(o,0,11,0,11,3.6,'tin')
    box(o,0,0,0,37,28,13,'brass',3)
    box(o,0,0,6,32,16,2,'rubber')
    for(let i=-1;i<=1;i++) disc(o,i*10,0,8,5,3,'black')
    const faces=['000','320'].map(code=>panel(o,0,0,10,31,14,paint(310,140,c=>{
        c.fillStyle='#121718'
        c.fillRect(0,0,310,140)
        for(let i=0;i<3;i++) ink(c,code[i],55+i*100,72,119,'#fff3bf','Mono')
    }),true))
    o.userData.turn=code=>{
        faces[0].visible=code==='000'
        faces[1].visible=!faces[0].visible
    }
    return o
}
