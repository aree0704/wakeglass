import {ring,disc,face,group,box} from '../engine/shapes.js'
import {paint,ink,stroke} from '../materials/canvas.js'
export function aneroid(p,x,y,z){
    const o=group(p,x,y,z)
    disc(o,0,0,0,38,12,'wood',64)
    ring(o,0,0,7,33,4,'brass')
    face(o,0,0,8,30,paint(300,300,(c,w,h)=>{
        c.fillStyle='#f2daae'
        c.fillRect(0,0,w,h)
        ink(c,'STORM',80,106,22,'#aa1908')
        ink(c,'FAIR',215,106,21)
        ink(c,'PRESSURE',150,214,19)
        for(let i=-24;i<25;i++){
            c.save()
            c.translate(150,150)
            c.rotate(i*.096)
            stroke(c,0,-140,0,i%4?-129:-114,i<0?'#aa2e0d':'#0a1517')
            c.restore()
        }
    }))
    box(o,-9,6,10,2,25,2,'black').rotation.z=.98
    disc(o,0,0,12,3,3,'brass')
    return o
}
