import {paint,stroke,ink} from '../materials/canvas.js'
import {box,panel} from '../engine/shapes.js'
export function vuMeter(p,x,y,z){
    box(p,x,y,z,43,30,4,'black',3)
    panel(p,x,y,z+2.2,38,25,paint(300,200,(c,w,h)=>{
        c.fillStyle='#ffe2a0'
        c.fillRect(0,0,w,h)
        for(let i=-12;i<=12;i++){
            c.save()
            c.translate(150,210)
            c.rotate(i*.059)
            stroke(c,0,-163,0,i%3?-145:-132,i>5?'#ab2a14':'#303128',4)
            c.restore()
        }
        ink(c,'dB',150,112,33)
        stroke(c,150,205,x>0?210:115,38,'#9f2316',6)
    }),true)
}
