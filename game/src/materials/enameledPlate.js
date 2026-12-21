import {panel} from '../engine/shapes.js'
import {paint,ink} from './canvas.js'
export function enamel(p,x,y,z,w,h,label){
    const map=paint(512,110,(c,width,height)=>{
        c.fillStyle='#233231'
        c.fillRect(0,0,width,height)
        c.strokeStyle='#b69d76'
        c.lineWidth=5
        c.strokeRect(5,5,502,100)
        ink(c,label,256,61,58,'#e4c996')
        for(let i=0;i<350;i++){
            const t=i*35.1
            const u=256+255*Math.sin(t*1.473)
            const v=55+55*Math.cos(t)
            c.fillStyle=i%3===0?'#804b2388':'#e3d4b344'
            c.fillRect(u,v,i%9+1,i%4+1)
        }
        for(const x of [24,488]){
            c.fillStyle='#968771'
            c.beginPath()
            c.arc(x,55,8,0,2*Math.PI)
            c.fill()
        }
    })
    return panel(p,x,y,z,w,h,map)
}
