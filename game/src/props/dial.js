import {group,disc,ring,face,box} from '../engine/shapes.js'
import {paint,stroke,ink} from '../materials/canvas.js'
export function frequencyWheel(p,x,y,z){
    const o=group(p,x,y,z)
    disc(o,0,0,0,39,8,'black',64)
    ring(o,0,0,4,36,2,'brass')
    face(o,0,0,5,34,paint(512,512,(c,w,h)=>{
        c.fillStyle='#ffce71'
        c.fillRect(0,0,w,h)
        for(let i=-24;i<=24;i++){
            c.save()
            c.translate(256,256)
            c.rotate(i*.1)
            stroke(c,0,-244,0,i%4?-218:-196,'#40261b',i%4?3:6)
            if(i%4===0) ink(c,(82+i)%100,0,-169,33)
            c.restore()
        }
        ink(c,'kHz',256,445,40)
    }),true)
    const knob=group(o,0,0,6)
    disc(knob,0,0,5,17,13,'black',48)
    ring(knob,0,0,12,14,1.2,'tin')
    disc(knob,0,0,12,11,2,'iron')
    box(knob,0,19,2,2,24,3,'#d0210c')
    return knob
}
